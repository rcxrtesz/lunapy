<?php
// API de Moonix: cuenta y sincronización del progreso entre dispositivos.
//
//   POST   index.php/registro       { email, contrasena }        → 202 { pendiente, email } (envía el correo de verificación)
//   POST   index.php/verificacion   { token }                    → { token, email } (activa la cuenta y envía la bienvenida)
//   POST   index.php/verificacion/reenviar { email }             → { ok }
//   POST   index.php/recuperar      { email }                    → { ok } (envía el enlace para cambiar la contraseña)
//   POST   index.php/restablecer    { token, contrasena }        → { token, email }
//   POST   index.php/sesion         { email, contrasena }        → { token, email } | 403 { sin_verificar }
//   DELETE index.php/sesion                                       → { ok }
//   GET    index.php/cuenta                                       → { email, token } (vale la cookie del dispositivo recordado)
//   POST   index.php/cuenta/borrar  { contrasena }               → { ok }
//   GET    index.php/estado?desde=N                               → { revision, datos? }
//   PUT    index.php/estado         { revision_base, datos, resumen? } → { revision } | 409 { revision, datos }
//   GET    index.php/asistente                                    → { disponible, restantes, maximo }
//   POST   index.php/asistente      { mensajes, contexto? }      → respuesta por partes (asistente.php)
//   … y las de la comunidad (perfiles públicos, seguir, ranking): ver social.php.
//
// Las rutas que tocan datos exigen la cabecera X-LunaPy-Token con el token de la sesión.
declare(strict_types=1);

require __DIR__ . '/lib.php';
require __DIR__ . '/asistente.php';
require __DIR__ . '/correo.php';
require __DIR__ . '/social.php';

$ruta = trim((string) ($_SERVER['PATH_INFO'] ?? ''), '/');
$metodo = $_SERVER['REQUEST_METHOD'] ?? 'GET';

try {
    ruta_social($metodo, $ruta);
    match ("$metodo $ruta") {
        'POST registro' => registro(),
        'POST verificacion' => verificar_cuenta(),
        'POST verificacion/reenviar' => reenviar_verificacion(),
        'POST recuperar' => recuperar_contrasena(),
        'POST restablecer' => restablecer_contrasena(),
        'POST sesion' => iniciar_sesion(),
        'DELETE sesion' => cerrar_sesion(),
        'GET cuenta' => cuenta(),
        'POST cuenta/borrar' => borrar_cuenta(),
        'GET estado' => leer_estado(),
        'PUT estado' => guardar_estado(),
        'GET asistente' => estado_asistente(),
        'POST asistente' => preguntar_asistente(),
        default => responder(404, ['error' => tr('Ruta no encontrada.', 'Route not found.')]),
    };
} catch (Throwable $e) {
    error_log('[Moonix] ' . $e);
    responder(500, ['error' => tr('Error interno del servidor. Inténtalo más tarde.', 'Internal server error. Try again later.')]);
}

// ---------- Cuenta ----------

function registro(): never
{
    $datos = leer_json();
    $email = normalizar_email($datos['email'] ?? '');
    $contrasena = (string) ($datos['contrasena'] ?? '');

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        responder(400, ['error' => tr('Escribe un correo electrónico válido.', 'Enter a valid email address.')]);
    }
    $permitidos = array_map('normalizar_email', config()['emails_permitidos']);
    if (!in_array($email, $permitidos, true)) {
        if (!config()['registro_abierto']) {
            responder(403, ['error' => tr('Este servidor es privado: ese correo no está autorizado para crear una cuenta.', "This server is private: that email isn't allowed to create an account.")]);
        }
        // Registro abierto: solo correos de proveedores fiables (Gmail, Outlook…) con un servidor de correo real.
        $error = problema_dominio($email);
        if ($error !== null) {
            responder(403, ['error' => $error]);
        }
    }
    validar_contrasena($contrasena);

    try {
        db()->prepare('INSERT INTO usuarias (email, hash_contrasena, creada_en, verificada) VALUES (?, ?, ?, 0)')
            ->execute([$email, password_hash($contrasena, PASSWORD_DEFAULT), time()]);
        $id = (int) db()->lastInsertId();
    } catch (PDOException $e) {
        if (!es_duplicado($e)) {
            throw $e;
        }
        $st = db()->prepare('SELECT id, verificada FROM usuarias WHERE email = ?');
        $st->execute([$email]);
        $existente = $st->fetch();
        if ((int) $existente['verificada'] === 1) {
            responder(409, ['error' => tr('Ya existe una cuenta con ese correo. Inicia sesión.', 'An account with that email already exists. Sign in.')]);
        }
        $id = (int) $existente['id']; // registrada pero sin activar: se reenvía el correo
    }
    $token = crear_token_correo($id, 'verificar', VALIDEZ_VERIFICACION);
    if ($token !== null && !correo_verificacion($email, $token)) {
        responder(502, ['error' => tr('La cuenta se ha creado, pero no se ha podido enviar el correo de verificación. Prueba a reenviarlo en un momento.', "The account was created, but the verification email couldn't be sent. Try resending it in a moment."), 'pendiente' => true]);
    }
    responder(202, ['pendiente' => true, 'email' => $email]);
}

function validar_contrasena(string $contrasena): void
{
    if (mb_strlen($contrasena) < 8 || mb_strlen($contrasena) > 200) {
        responder(400, ['error' => tr('La contraseña debe tener al menos 8 caracteres.', 'The password must be at least 8 characters long.')]);
    }
}

function email_de(int $id): string
{
    $st = db()->prepare('SELECT email FROM usuarias WHERE id = ?');
    $st->execute([$id]);
    return (string) $st->fetchColumn();
}

/** Abre el enlace del correo de verificación: activa la cuenta, inicia sesión y envía la bienvenida. */
function verificar_cuenta(): never
{
    $id = usar_token_correo(leer_json()['token'] ?? null, 'verificar');
    if ($id === null) {
        responder(400, ['error' => tr('El enlace no es válido o ha caducado. Inicia sesión para recibir uno nuevo.', "The link isn't valid or has expired. Sign in to get a new one.")]);
    }
    db()->prepare('UPDATE usuarias SET verificada = 1 WHERE id = ?')->execute([$id]);
    $email = email_de($id);
    correo_bienvenida($email); // si falla, la cuenta sigue activa: no es imprescindible
    responder(200, ['token' => crear_sesion($id), 'email' => $email]);
}

function reenviar_verificacion(): never
{
    $email = normalizar_email(leer_json()['email'] ?? '');
    $st = db()->prepare('SELECT id FROM usuarias WHERE email = ? AND verificada = 0');
    $st->execute([$email]);
    $id = $st->fetchColumn();
    if ($id !== false) {
        $token = crear_token_correo((int) $id, 'verificar', VALIDEZ_VERIFICACION);
        if ($token === null) {
            responder(429, ['error' => tr('Acabamos de enviarte un correo. Espera un minuto antes de pedir otro.', 'We just sent you an email. Wait a minute before asking for another one.')]);
        }
        correo_verificacion($email, $token);
    }
    responder(200, ['ok' => true]);
}

/** Envía el enlace para cambiar la contraseña. Responde lo mismo exista o no la cuenta (no revela qué correos tienen cuenta). */
function recuperar_contrasena(): never
{
    $email = normalizar_email(leer_json()['email'] ?? '');
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        responder(400, ['error' => tr('Escribe un correo electrónico válido.', 'Enter a valid email address.')]);
    }
    $st = db()->prepare('SELECT id FROM usuarias WHERE email = ?');
    $st->execute([$email]);
    $id = $st->fetchColumn();
    if ($id !== false) {
        $token = crear_token_correo((int) $id, 'restablecer', VALIDEZ_RESTABLECER);
        if ($token !== null) {
            correo_restablecer($email, $token);
        }
    }
    responder(200, ['ok' => true]);
}

/** Cambia la contraseña con el enlace del correo: cierra las demás sesiones e inicia una nueva. */
function restablecer_contrasena(): never
{
    $datos = leer_json();
    $contrasena = (string) ($datos['contrasena'] ?? '');
    validar_contrasena($contrasena);
    $id = usar_token_correo($datos['token'] ?? null, 'restablecer');
    if ($id === null) {
        responder(400, ['error' => tr('El enlace no es válido o ha caducado. Pide uno nuevo desde «¿Has olvidado tu contraseña?».', "The link isn't valid or has expired. Ask for a new one from «Forgotten your password?».")]);
    }
    $pdo = db();
    // Abrir el enlace demuestra que el correo es suyo: la cuenta queda verificada.
    $pdo->prepare('UPDATE usuarias SET hash_contrasena = ?, verificada = 1 WHERE id = ?')
        ->execute([password_hash($contrasena, PASSWORD_DEFAULT), $id]);
    $pdo->prepare('DELETE FROM sesiones WHERE usuaria_id = ?')->execute([$id]);
    $email = email_de($id);
    borrar_intentos($email);
    responder(200, ['token' => crear_sesion($id), 'email' => $email]);
}

function iniciar_sesion(): never
{
    $datos = leer_json();
    $email = normalizar_email($datos['email'] ?? '');
    $contrasena = (string) ($datos['contrasena'] ?? '');
    comprobar_limite_intentos($email);

    $st = db()->prepare('SELECT id, hash_contrasena, verificada FROM usuarias WHERE email = ?');
    $st->execute([$email]);
    $usuaria = $st->fetch();
    // Se verifica siempre una contraseña (aunque la cuenta no exista) para que el tiempo
    // de respuesta no revele qué correos tienen cuenta.
    $hash = $usuaria['hash_contrasena'] ?? '$2y$12$h8/pdfb1qISIsboa9cWq8uvpjpPTmM64L4ZkIK0wKc8LjVn4prcem';
    if (!password_verify($contrasena, $hash) || !$usuaria) {
        registrar_intento_fallido($email);
        responder(401, ['error' => tr('Correo o contraseña incorrectos.', 'Incorrect email or password.')]);
    }
    borrar_intentos($email);
    if ((int) $usuaria['verificada'] !== 1) {
        responder(403, ['error' => tr('Aún no has activado tu cuenta: abre el enlace del correo que te enviamos.', "You haven't activated your account yet: open the link in the email we sent you."), 'sin_verificar' => true]);
    }
    if (password_needs_rehash($hash, PASSWORD_DEFAULT)) {
        db()->prepare('UPDATE usuarias SET hash_contrasena = ? WHERE id = ?')
            ->execute([password_hash($contrasena, PASSWORD_DEFAULT), $usuaria['id']]);
    }
    responder(200, ['token' => crear_sesion((int) $usuaria['id']), 'email' => $email]);
}

function cerrar_sesion(): never
{
    $token = token_de_la_peticion(true);
    if ($token !== '') {
        db()->prepare('DELETE FROM sesiones WHERE hash_token = ?')->execute([hash('sha256', $token)]);
    }
    cookie_sesion(null); // el dispositivo deja de estar recordado
    responder(200, ['ok' => true]);
}

/** Datos de la cuenta. También recupera la sesión de un dispositivo recordado (cookie) que perdió su almacenamiento. */
function cuenta(): never
{
    $id = usuaria_autenticada(true);
    $st = db()->prepare('SELECT email FROM usuarias WHERE id = ?');
    $st->execute([$id]);
    responder(200, ['email' => $st->fetchColumn(), 'token' => token_de_la_peticion(true)]);
}

function borrar_cuenta(): never
{
    $id = usuaria_autenticada();
    $contrasena = (string) (leer_json()['contrasena'] ?? '');
    $st = db()->prepare('SELECT hash_contrasena FROM usuarias WHERE id = ?');
    $st->execute([$id]);
    if (!password_verify($contrasena, (string) $st->fetchColumn())) {
        responder(401, ['error' => tr('La contraseña no es correcta.', 'The password is incorrect.')]);
    }
    $pdo = db();
    $pdo->beginTransaction();
    borrar_datos_sociales($pdo, $id);
    foreach (['DELETE FROM estados WHERE usuaria_id = ?', 'DELETE FROM uso_asistente WHERE usuaria_id = ?', 'DELETE FROM sesiones WHERE usuaria_id = ?', 'DELETE FROM tokens_correo WHERE usuaria_id = ?', 'DELETE FROM usuarias WHERE id = ?'] as $sql) {
        $pdo->prepare($sql)->execute([$id]);
    }
    $pdo->commit();
    cookie_sesion(null);
    responder(200, ['ok' => true]);
}

// ---------- Estado (progreso) ----------

function leer_estado(): never
{
    $id = usuaria_autenticada();
    $st = db()->prepare('SELECT revision, datos FROM estados WHERE usuaria_id = ?');
    $st->execute([$id]);
    $fila = $st->fetch();
    if (!$fila) {
        responder(200, ['revision' => 0, 'datos' => null]);
    }
    $revision = (int) $fila['revision'];
    // Si el dispositivo ya tiene esta revisión, no hace falta reenviar los datos.
    if (isset($_GET['desde']) && (int) $_GET['desde'] === $revision) {
        responder(200, ['revision' => $revision]);
    }
    responder(200, ['revision' => $revision, 'datos' => json_decode($fila['datos'], true)]);
}

/**
 * Guarda el estado solo si el dispositivo partía de la última revisión (control optimista).
 * Si otro dispositivo guardó antes, responde 409 con lo que hay en el servidor: la app
 * fusiona ambos estados y vuelve a intentarlo.
 */
function guardar_estado(): never
{
    $id = usuaria_autenticada();
    $cuerpo = leer_json();
    $base = $cuerpo['revision_base'] ?? null;
    $datos = $cuerpo['datos'] ?? null;
    if (!is_int($base) || $base < 0 || !is_array($datos) || ($datos['version'] ?? null) !== 1) {
        responder(400, ['error' => tr('Datos de progreso no válidos.', 'Invalid progress data.')]);
    }
    $json = json_encode($datos, JSON_UNESCAPED_UNICODE);
    $ahora = time();
    $pdo = db();
    // Resumen público (nivel, racha…) para la comunidad: se guarda aunque la subida acabe en conflicto,
    // porque la app reintenta enseguida con el estado fusionado.
    if (isset($cuerpo['resumen'])) {
        guardar_resumen($id, $cuerpo['resumen']);
    }

    if ($base === 0) {
        try {
            $pdo->prepare('INSERT INTO estados (usuaria_id, revision, datos, actualizado_en) VALUES (?, 1, ?, ?)')
                ->execute([$id, $json, $ahora]);
            responder(200, ['revision' => 1]);
        } catch (PDOException $e) {
            if (!es_duplicado($e)) {
                throw $e;
            }
            conflicto($id); // ya había un estado guardado
        }
    }
    $st = $pdo->prepare('UPDATE estados SET revision = revision + 1, datos = ?, actualizado_en = ? WHERE usuaria_id = ? AND revision = ?');
    $st->execute([$json, $ahora, $id, $base]);
    if ($st->rowCount() === 1) {
        responder(200, ['revision' => $base + 1]);
    }
    conflicto($id);
}

function conflicto(int $id): never
{
    $st = db()->prepare('SELECT revision, datos FROM estados WHERE usuaria_id = ?');
    $st->execute([$id]);
    $fila = $st->fetch();
    responder(409, [
        'error' => tr('Otro dispositivo ha guardado cambios.', 'Another device has saved changes.'),
        'revision' => $fila ? (int) $fila['revision'] : 0,
        'datos' => $fila ? json_decode($fila['datos'], true) : null,
    ]);
}
