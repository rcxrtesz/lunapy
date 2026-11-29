<?php
// Funciones comunes de la API de Moonix: configuración, base de datos, respuestas y sesiones.
// No se accede a este archivo directamente (el .htaccess lo bloquea); lo incluye index.php.
declare(strict_types=1);

const TAM_MAX_PETICION = 2 * 1024 * 1024; // 2 MB: el estado de una alumna ocupa mucho menos
const MAX_FALLOS_LOGIN = 5;               // intentos fallidos permitidos…
const VENTANA_FALLOS = 15 * 60;           // …en este intervalo (segundos)

/** Idioma de la petición (cabecera X-LunaPy-Lang de la app): 'en' o 'es' (por defecto). */
function idioma(): string
{
    return str_starts_with(strtolower((string) ($_SERVER['HTTP_X_LUNAPY_LANG'] ?? '')), 'en') ? 'en' : 'es';
}

/** Texto en el idioma de la petición: tr('Hola', 'Hello'). */
function tr(string $es, string $en): string
{
    return idioma() === 'en' ? $en : $es;
}

function config(): array
{
    static $cfg = null;
    if ($cfg === null) {
        // LUNAPY_CONFIG permite que las pruebas automáticas usen su propia configuración.
        $ruta = getenv('LUNAPY_CONFIG') ?: __DIR__ . '/config.php';
        if (!is_file($ruta)) {
            responder(500, ['error' => tr('Falta api/config.php: copia config.example.php y rellénalo.', 'api/config.php is missing: copy config.example.php and fill it in.')]);
        }
        $cfg = require $ruta;
        $cfg += ['dias_sesion' => 180, 'emails_permitidos' => [], 'registro_abierto' => false];
    }
    return $cfg;
}

function db(): PDO
{
    static $pdo = null;
    if ($pdo === null) {
        $c = config();
        $pdo = new PDO($c['dsn'], $c['usuario'] ?? null, $c['contrasena'] ?? null, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]);
        crear_tablas($pdo);
    }
    return $pdo;
}

/** Crea las tablas si no existen (MySQL en el servidor, SQLite en las pruebas locales). */
function crear_tablas(PDO $pdo): void
{
    $mysql = $pdo->getAttribute(PDO::ATTR_DRIVER_NAME) === 'mysql';
    $id = $mysql ? 'INT UNSIGNED AUTO_INCREMENT PRIMARY KEY' : 'INTEGER PRIMARY KEY AUTOINCREMENT';
    $fin = $mysql ? ' ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci' : '';
    $texto = $mysql ? 'MEDIUMTEXT' : 'TEXT';
    $sentencias = [
        "CREATE TABLE IF NOT EXISTS usuarias (
            id $id,
            email VARCHAR(254) NOT NULL UNIQUE,
            hash_contrasena VARCHAR(255) NOT NULL,
            creada_en BIGINT NOT NULL
        )$fin",
        "CREATE TABLE IF NOT EXISTS sesiones (
            hash_token CHAR(64) NOT NULL PRIMARY KEY,
            usuaria_id INT NOT NULL,
            creada_en BIGINT NOT NULL,
            caduca_en BIGINT NOT NULL
        )$fin",
        "CREATE TABLE IF NOT EXISTS estados (
            usuaria_id INT NOT NULL PRIMARY KEY,
            revision INT NOT NULL,
            datos $texto NOT NULL,
            actualizado_en BIGINT NOT NULL
        )$fin",
        "CREATE TABLE IF NOT EXISTS uso_asistente (
            usuaria_id INT NOT NULL,
            dia CHAR(10) NOT NULL,
            preguntas INT NOT NULL,
            tokens_entrada BIGINT NOT NULL,
            tokens_salida BIGINT NOT NULL,
            PRIMARY KEY (usuaria_id, dia)
        )$fin",
        "CREATE TABLE IF NOT EXISTS intentos_fallidos (
            id $id,
            clave CHAR(64) NOT NULL,
            en BIGINT NOT NULL
        )$fin",
        // Enlaces de un solo uso enviados por correo (verificar la cuenta, restablecer la contraseña).
        "CREATE TABLE IF NOT EXISTS tokens_correo (
            hash_token CHAR(64) NOT NULL PRIMARY KEY,
            usuaria_id INT NOT NULL,
            tipo VARCHAR(20) NOT NULL,
            creado_en BIGINT NOT NULL,
            caduca_en BIGINT NOT NULL
        )$fin",
    ];
    foreach ($sentencias as $sql) {
        $pdo->exec($sql);
    }
    crear_tablas_sociales($pdo, $fin, $texto); // social.php
    // Columna añadida después: las cuentas que ya existían quedan verificadas (DEFAULT 1);
    // las nuevas se crean con 0 hasta que abren el enlace del correo.
    try {
        $pdo->query('SELECT verificada FROM usuarias LIMIT 1');
    } catch (PDOException) {
        $pdo->exec('ALTER TABLE usuarias ADD COLUMN verificada INT NOT NULL DEFAULT 1');
    }
}

/** Envía una respuesta JSON y termina. */
function responder(int $estado, array $cuerpo): never
{
    http_response_code($estado);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($cuerpo, JSON_UNESCAPED_UNICODE);
    exit;
}

/** Lee el cuerpo JSON de la petición (un objeto). */
function leer_json(): array
{
    $crudo = file_get_contents('php://input', false, null, 0, TAM_MAX_PETICION + 1);
    if ($crudo === false || strlen($crudo) > TAM_MAX_PETICION) {
        responder(413, ['error' => tr('La petición es demasiado grande.', 'The request is too large.')]);
    }
    $datos = json_decode($crudo, true);
    if (!is_array($datos)) {
        responder(400, ['error' => tr('El cuerpo debe ser un objeto JSON.', 'The body must be a JSON object.')]);
    }
    return $datos;
}

/** ¿La excepción es por una clave única repetida? (SQLSTATE 23000 en MySQL y en SQLite) */
function es_duplicado(PDOException $e): bool
{
    return $e->getCode() === '23000';
}

/** Proveedores de correo conocidos y fiables admitidos con el registro abierto (se pueden cambiar en config.php). */
const DOMINIOS_FIABLES = [
    'gmail.com', 'googlemail.com',
    'outlook.com', 'outlook.es', 'hotmail.com', 'hotmail.es', 'live.com', 'live.es', 'msn.com',
    'yahoo.com', 'yahoo.es', 'ymail.com',
    'icloud.com', 'me.com', 'mac.com',
    'proton.me', 'protonmail.com', 'pm.me',
    'gmx.com', 'gmx.es', 'aol.com', 'zoho.com',
];

/**
 * Con el registro abierto, ¿el correo es de un proveedor fiable? Devuelve el mensaje de error o null.
 * Se exige un dominio de la lista (así se descartan los correos desechables y los dominios
 * desconocidos) y que el dominio tenga servidor de correo (registro MX).
 */
function problema_dominio(string $email): ?string
{
    $dominio = substr(strrchr($email, '@') ?: '', 1);
    $fiables = array_map('strtolower', config()['dominios_fiables'] ?? DOMINIOS_FIABLES);
    if (!in_array($dominio, $fiables, true)) {
        return tr('Usa un correo de un proveedor conocido (Gmail, Outlook, Hotmail, Yahoo, iCloud, Proton…).', 'Use an email from a well-known provider (Gmail, Outlook, Hotmail, Yahoo, iCloud, Proton…).');
    }
    if ((config()['comprobar_mx'] ?? true) && function_exists('checkdnsrr') && !checkdnsrr($dominio, 'MX')) {
        return tr('No hemos podido comprobar el servidor de correo de ese dominio. Revisa que esté bien escrito.', "We couldn't verify that domain's mail server. Check that it's spelt correctly.");
    }
    return null;
}

function normalizar_email(mixed $email): string
{
    return is_string($email) ? strtolower(trim($email)) : '';
}

// ---------- Sesiones ----------

// La app guarda el token en el almacenamiento del navegador y lo envía en la cabecera
// X-LunaPy-Token. Además, el servidor deja el token en una cookie HttpOnly («dispositivo
// recordado»): algunos navegadores borran el almacenamiento de las webs (Safari, a los 7 días
// sin visitarlas), pero no las cookies que pone el servidor. Si la app arranca sin sesión,
// pide GET cuenta y, con la cookie, recupera el token sin volver a pedir la contraseña.
// La cookie SOLO sirve para esa ruta: el resto exige la cabecera (así no hay riesgo de CSRF).
const COOKIE_SESION = 'moonix_sesion';

/** Crea una sesión y devuelve el token (solo se guarda su hash). También recuerda el dispositivo. */
function crear_sesion(int $usuariaId): string
{
    $token = bin2hex(random_bytes(32));
    $ahora = time();
    db()->prepare('INSERT INTO sesiones (hash_token, usuaria_id, creada_en, caduca_en) VALUES (?, ?, ?, ?)')
        ->execute([hash('sha256', $token), $usuariaId, $ahora, $ahora + config()['dias_sesion'] * 86400]);
    cookie_sesion($token);
    return $token;
}

/** Pone (o, con null, borra) la cookie del dispositivo recordado. Dura lo mismo que la sesión. */
function cookie_sesion(?string $token): void
{
    if (headers_sent()) {
        return;
    }
    $https = ($_SERVER['HTTPS'] ?? '') === 'on' || ($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https' || ($_SERVER['ENV_HTTPS'] ?? '') === 'on';
    setcookie(COOKIE_SESION, $token ?? '', [
        'expires' => $token === null ? 1 : time() + config()['dias_sesion'] * 86400,
        'path' => rtrim(str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'] ?? '/api/index.php')), '/') . '/', // solo la API
        'secure' => $https,
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
}

function token_de_la_peticion(bool $permitirCookie = false): string
{
    $token = (string) ($_SERVER['HTTP_X_LUNAPY_TOKEN'] ?? '');
    if ($token === '' && $permitirCookie) {
        $token = (string) ($_COOKIE[COOKIE_SESION] ?? '');
    }
    return $token;
}

/**
 * Devuelve el id de la usuaria de la sesión, o responde 401. Renueva la caducidad al usarse
 * (también la de la cookie). Con $permitirCookie vale la cookie del dispositivo recordado.
 */
function usuaria_autenticada(bool $permitirCookie = false): int
{
    $token = token_de_la_peticion($permitirCookie);
    if (!preg_match('/^[0-9a-f]{64}$/', $token)) {
        responder(401, ['error' => tr('Inicia sesión para sincronizar.', 'Sign in to sync.')]);
    }
    $hash = hash('sha256', $token);
    $st = db()->prepare('SELECT usuaria_id, caduca_en FROM sesiones WHERE hash_token = ?');
    $st->execute([$hash]);
    $sesion = $st->fetch();
    if (!$sesion || (int) $sesion['caduca_en'] < time()) {
        cookie_sesion(null);
        responder(401, ['error' => tr('La sesión ha caducado. Vuelve a iniciar sesión.', 'Your session has expired. Sign in again.')]);
    }
    db()->prepare('UPDATE sesiones SET caduca_en = ? WHERE hash_token = ?')
        ->execute([time() + config()['dias_sesion'] * 86400, $hash]);
    cookie_sesion($token);
    return (int) $sesion['usuaria_id'];
}

// ---------- Límite de intentos ----------

function clave_intentos(string $email): string
{
    return hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . '|' . $email);
}

function comprobar_limite_intentos(string $email): void
{
    $st = db()->prepare('SELECT COUNT(*) FROM intentos_fallidos WHERE clave = ? AND en > ?');
    $st->execute([clave_intentos($email), time() - VENTANA_FALLOS]);
    if ((int) $st->fetchColumn() >= MAX_FALLOS_LOGIN) {
        responder(429, ['error' => tr('Demasiados intentos fallidos. Espera unos minutos y vuelve a probar.', 'Too many failed attempts. Wait a few minutes and try again.')]);
    }
}

function registrar_intento_fallido(string $email): void
{
    $pdo = db();
    $pdo->prepare('INSERT INTO intentos_fallidos (clave, en) VALUES (?, ?)')->execute([clave_intentos($email), time()]);
    $pdo->prepare('DELETE FROM intentos_fallidos WHERE en < ?')->execute([time() - VENTANA_FALLOS]);
}

function borrar_intentos(string $email): void
{
    db()->prepare('DELETE FROM intentos_fallidos WHERE clave = ?')->execute([clave_intentos($email)]);
}
