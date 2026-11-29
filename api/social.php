<?php
// Comunidad de Moonix: perfiles públicos, seguir a otras personas y ranking semanal.
//
//   GET    index.php/perfil                                → { usuario, publico, seguidores, siguiendo }
//   PUT    index.php/perfil  { usuario?, publico?, resumen? } → igual | 409 (nombre de usuario ocupado)
//   GET    index.php/buscar?q=texto                        → { resultados: [tarjeta] }
//   GET    index.php/u/<usuario>                           → perfil ajeno | 404 (no existe, es privado o hay un bloqueo)
//   GET    index.php/u/<usuario>/ejercicios                → { ejercicios: [{ id, en, a_la_primera, codigo }] }
//   POST   index.php/seguir           { usuario }          → { ok }
//   POST   index.php/dejar-de-seguir  { usuario }          → { ok }
//   POST   index.php/quitar-seguidor  { usuario }          → { ok }
//   POST   index.php/bloquear         { usuario }          → { ok } (también deja de seguirse en los dos sentidos)
//   POST   index.php/desbloquear      { usuario }          → { ok }
//   GET    index.php/seguidores | siguiendo | bloqueadas   → { lista: [tarjeta] }
//   GET    index.php/ranking                               → { lista: [tarjeta + yo] (semana, seguidas), top: [tarjeta + yo] (top 5 histórico) }
//
// Privacidad: un perfil solo es visible si su dueña activó «Perfil público» y no hay un bloqueo
// entre las dos cuentas. Si no es visible, la respuesta es la misma que si no existiera.
// Nunca se muestran el correo, el cumpleaños ni el género: solo el «resumen» que envía la app.
declare(strict_types=1);

const PATRON_USUARIO = '/^[a-z0-9_]{3,20}$/';
const USUARIOS_RESERVADOS = ['admin', 'moonix', 'lunapy', 'lunadev', 'soporte', 'support', 'root', 'api'];
const MAX_LISTA = 200;

function crear_tablas_sociales(PDO $pdo, string $fin, string $texto): void
{
    foreach ([
        "CREATE TABLE IF NOT EXISTS perfiles (
            usuaria_id INT NOT NULL PRIMARY KEY,
            usuario VARCHAR(20) NOT NULL UNIQUE,
            publico INT NOT NULL DEFAULT 0,
            nombre VARCHAR(60) NOT NULL DEFAULT '',
            resumen $texto NULL,
            xp_semana INT NOT NULL DEFAULT 0,
            actualizado_en BIGINT NOT NULL
        )$fin",
        "CREATE TABLE IF NOT EXISTS seguimientos (
            seguidora_id INT NOT NULL,
            seguida_id INT NOT NULL,
            en BIGINT NOT NULL,
            PRIMARY KEY (seguidora_id, seguida_id)
        )$fin",
        "CREATE TABLE IF NOT EXISTS bloqueos (
            bloqueadora_id INT NOT NULL,
            bloqueada_id INT NOT NULL,
            en BIGINT NOT NULL,
            PRIMARY KEY (bloqueadora_id, bloqueada_id)
        )$fin",
    ] as $sql) {
        $pdo->exec($sql);
    }
    // Columna añadida después: XP total para el top histórico (se rellena con el resumen guardado).
    try {
        $pdo->query('SELECT xp_total FROM perfiles LIMIT 1');
    } catch (PDOException) {
        $pdo->exec('ALTER TABLE perfiles ADD COLUMN xp_total INT NOT NULL DEFAULT 0');
        $up = $pdo->prepare('UPDATE perfiles SET xp_total = ? WHERE usuaria_id = ?');
        foreach ($pdo->query('SELECT usuaria_id, resumen FROM perfiles')->fetchAll() as $f) {
            $r = $f['resumen'] !== null ? json_decode($f['resumen'], true) : null;
            $up->execute([max(0, (int) ($r['xp'] ?? 0)), $f['usuaria_id']]);
        }
    }
}

/** Al borrar la cuenta: su perfil, a quién sigue, quién la sigue y sus bloqueos. */
function borrar_datos_sociales(PDO $pdo, int $id): void
{
    foreach ([
        'DELETE FROM perfiles WHERE usuaria_id = ?',
        'DELETE FROM seguimientos WHERE seguidora_id = ? OR seguida_id = ?',
        'DELETE FROM bloqueos WHERE bloqueadora_id = ? OR bloqueada_id = ?',
    ] as $sql) {
        $pdo->prepare($sql)->execute(substr_count($sql, '?') === 2 ? [$id, $id] : [$id]);
    }
}

// ---------- Resumen público ----------

/**
 * Limpia el resumen que envía la app: solo pasan los campos conocidos, con tipos y tamaños acotados.
 * Lo calcula la app a partir del progreso (lo que se ve en la cabecera del Perfil).
 */
function limpiar_resumen(mixed $r): ?array
{
    if (!is_array($r)) {
        return null;
    }
    $entero = fn($v, int $max = 100000000) => is_int($v) ? max(0, min($v, $max)) : 0;
    $texto = fn($v, int $max) => is_string($v) ? mb_substr(trim($v), 0, $max) : '';
    $fecha = fn($v) => is_string($v) && preg_match('/^\d{4}-\d{2}-\d{2}$/', $v) ? $v : null;
    $avatar = is_string($r['avatar'] ?? null) && preg_match('/^[a-z0-9_-]{1,30}$/', $r['avatar']) ? $r['avatar'] : null;
    $logros = [];
    foreach (is_array($r['logros'] ?? null) ? array_slice($r['logros'], 0, 100) : [] as $l) {
        if (is_string($l) && preg_match('/^[a-z0-9_-]{1,40}$/', $l)) {
            $logros[] = $l;
        }
    }
    $cursos = [];
    foreach (is_array($r['cursos'] ?? null) ? array_slice($r['cursos'], 0, 10) : [] as $c) {
        if (is_array($c) && in_array($c['id'] ?? null, ['python', 'html', 'css', 'js', 'java'], true)) {
            $cursos[] = ['id' => $c['id'], 'lecciones' => $entero($c['lecciones'] ?? 0, 1000)];
        }
    }
    return [
        'nombre' => $texto($r['nombre'] ?? '', 30),
        'avatar' => $avatar,
        'bio' => $texto($r['bio'] ?? '', 160),
        'xp' => $entero($r['xp'] ?? 0),
        'nivel' => $entero($r['nivel'] ?? 1, 1000),
        'racha' => $entero($r['racha'] ?? 0, 100000),
        'racha_dia' => $fecha($r['racha_dia'] ?? null), // último día con actividad de la racha
        'logros' => $logros,
        'cursos' => $cursos,
        'semana' => $fecha($r['semana'] ?? null),        // lunes de la semana de xp_semana
        'xp_semana' => $entero($r['xp_semana'] ?? 0),
        'desde' => $entero($r['desde'] ?? 0, PHP_INT_MAX),
    ];
}

/** Guarda el resumen de la usuaria (si tiene perfil). La sincronización lo llama tras cada subida. */
function guardar_resumen(int $id, mixed $resumen): void
{
    $r = limpiar_resumen($resumen);
    if ($r === null) {
        return;
    }
    db()->prepare('UPDATE perfiles SET resumen = ?, nombre = ?, xp_semana = ?, xp_total = ?, actualizado_en = ? WHERE usuaria_id = ?')
        ->execute([json_encode($r, JSON_UNESCAPED_UNICODE), $r['nombre'], $r['xp_semana'], min($r['xp'], 2000000000), time(), $id]);
}

// ---------- Mi perfil ----------

function fila_perfil(int $id): array|false
{
    $st = db()->prepare('SELECT usuario, publico FROM perfiles WHERE usuaria_id = ?');
    $st->execute([$id]);
    return $st->fetch();
}

function responder_mi_perfil(int $id): never
{
    $p = fila_perfil($id);
    responder(200, [
        'usuario' => $p ? $p['usuario'] : null,
        'publico' => $p ? (int) $p['publico'] === 1 : false,
        'seguidores' => contar_visibles($id, 'seguidores'),
        'siguiendo' => contar_visibles($id, 'siguiendo'),
    ]);
}

function mi_perfil(): never
{
    responder_mi_perfil(usuaria_autenticada());
}

function guardar_mi_perfil(): never
{
    $id = usuaria_autenticada();
    $cuerpo = leer_json();
    $actual = fila_perfil($id);
    $pdo = db();

    if (array_key_exists('usuario', $cuerpo)) {
        $usuario = is_string($cuerpo['usuario']) ? strtolower(trim(ltrim(trim($cuerpo['usuario']), '@'))) : '';
        if (!preg_match(PATRON_USUARIO, $usuario)) {
            responder(400, ['error' => tr('El nombre de usuario debe tener de 3 a 20 caracteres: letras sin tildes, números o _.', 'The username must be 3 to 20 characters long: letters, numbers or _.')]);
        }
        if (in_array($usuario, USUARIOS_RESERVADOS, true)) {
            responder(409, ['error' => tr('Ese nombre de usuario no está disponible.', "That username isn't available.")]);
        }
        try {
            if ($actual) {
                $pdo->prepare('UPDATE perfiles SET usuario = ? WHERE usuaria_id = ?')->execute([$usuario, $id]);
            } else {
                $pdo->prepare('INSERT INTO perfiles (usuaria_id, usuario, publico, actualizado_en) VALUES (?, ?, 0, ?)')
                    ->execute([$id, $usuario, time()]);
            }
        } catch (PDOException $e) {
            if (!es_duplicado($e)) {
                throw $e;
            }
            responder(409, ['error' => tr('Ese nombre de usuario ya lo usa otra persona.', 'Someone else already uses that username.')]);
        }
        $actual = fila_perfil($id);
    }
    if (!$actual) {
        responder(400, ['error' => tr('Elige antes un nombre de usuario.', 'Choose a username first.')]);
    }
    if (array_key_exists('publico', $cuerpo)) {
        if (!is_bool($cuerpo['publico'])) {
            responder(400, ['error' => tr('Valor no válido.', 'Invalid value.')]);
        }
        $pdo->prepare('UPDATE perfiles SET publico = ? WHERE usuaria_id = ?')->execute([$cuerpo['publico'] ? 1 : 0, $id]);
    }
    if (array_key_exists('resumen', $cuerpo)) {
        guardar_resumen($id, $cuerpo['resumen']);
    }
    responder_mi_perfil($id);
}

// ---------- Visibilidad ----------

/**
 * Ejecuta una consulta con parámetros con nombre que pueden repetirse (:yo varias veces).
 * MySQL sin emulación no admite repetir un nombre, así que se convierten en «?» posicionales.
 */
function consulta(string $sql, array $params): PDOStatement
{
    $valores = [];
    $sql = preg_replace_callback('/:([a-z_]+)/', function ($m) use ($params, &$valores) {
        $valores[] = $params[$m[1]];
        return '?';
    }, $sql);
    $st = db()->prepare($sql);
    $st->execute($valores);
    return $st;
}

/** Condición SQL: el perfil p es visible para la usuaria ? (público, o es ella misma; y sin bloqueos). */
function sql_visible(string $p = 'p'): string
{
    return "(($p.publico = 1 OR $p.usuaria_id = :yo)
        AND NOT EXISTS (SELECT 1 FROM bloqueos b WHERE (b.bloqueadora_id = $p.usuaria_id AND b.bloqueada_id = :yo)
                                                 OR (b.bloqueadora_id = :yo AND b.bloqueada_id = $p.usuaria_id)))";
}

const CAMPOS_TARJETA = 'p.usuaria_id, p.usuario, p.resumen';

/** Lo que se muestra de cada perfil en las listas: @usuario y el resumen (nombre, avatar, nivel…). */
function tarjeta(array $fila): array
{
    $r = $fila['resumen'] !== null ? json_decode($fila['resumen'], true) : null;
    return ['usuario' => $fila['usuario'], 'resumen' => $r ?: limpiar_resumen([])];
}

/** Busca a otra usuaria por @usuario, visible o no (para bloquear, desbloquear o quitar). */
function id_por_usuario(mixed $usuario): ?int
{
    $usuario = is_string($usuario) ? strtolower(ltrim(trim($usuario), '@')) : '';
    if (!preg_match(PATRON_USUARIO, $usuario)) {
        return null;
    }
    $st = db()->prepare('SELECT usuaria_id FROM perfiles WHERE usuario = ?');
    $st->execute([$usuario]);
    $id = $st->fetchColumn();
    return $id === false ? null : (int) $id;
}

function id_visible(int $yo, mixed $usuario): ?int
{
    $id = id_por_usuario($usuario);
    if ($id === null) {
        return null;
    }
    $st = consulta('SELECT 1 FROM perfiles p WHERE p.usuaria_id = :id AND ' . sql_visible(), ['id' => $id, 'yo' => $yo]);
    return $st->fetchColumn() ? $id : null;
}

function no_disponible(): never
{
    responder(404, ['error' => tr('Este perfil no está disponible.', "This profile isn't available.")]);
}

/** Para seguir, buscar o ver perfiles hace falta tener nombre de usuario. */
function exigir_perfil(int $id): void
{
    if (!fila_perfil($id)) {
        responder(403, ['error' => tr('Elige un nombre de usuario en tu Perfil para usar la comunidad.', 'Choose a username in your Profile to use the community.'), 'sin_perfil' => true]);
    }
}

function contar_visibles(int $id, string $tipo, ?int $yo = null): int
{
    [$mia, $otra] = $tipo === 'seguidores' ? ['seguida_id', 'seguidora_id'] : ['seguidora_id', 'seguida_id'];
    $st = consulta("SELECT COUNT(*) FROM seguimientos s JOIN perfiles p ON p.usuaria_id = s.$otra WHERE s.$mia = :id AND " . sql_visible(), ['id' => $id, 'yo' => $yo ?? $id]);
    return (int) $st->fetchColumn();
}

function sigue(int $a, int $b): bool
{
    $st = db()->prepare('SELECT 1 FROM seguimientos WHERE seguidora_id = ? AND seguida_id = ?');
    $st->execute([$a, $b]);
    return (bool) $st->fetchColumn();
}

// ---------- Rutas ----------

function buscar_perfiles(): never
{
    $yo = usuaria_autenticada();
    exigir_perfil($yo);
    $q = mb_strtolower(trim(ltrim(trim((string) ($_GET['q'] ?? '')), '@')));
    if (mb_strlen($q) < 2) {
        responder(200, ['resultados' => []]);
    }
    // «!» como carácter de escape del LIKE (la barra invertida se interpreta distinto en MySQL y SQLite).
    $patron = '%' . strtr(mb_substr($q, 0, 40), ['!' => '!!', '%' => '!%', '_' => '!_']) . '%';
    $st = consulta('SELECT ' . CAMPOS_TARJETA . " FROM perfiles p
        WHERE p.publico = 1 AND p.usuaria_id <> :yo AND (p.usuario LIKE :q ESCAPE '!' OR LOWER(p.nombre) LIKE :q ESCAPE '!')
          AND " . sql_visible() . ' ORDER BY (p.usuario = :exacto) DESC, p.usuario LIMIT 20', ['yo' => $yo, 'q' => $patron, 'exacto' => $q]);
    responder(200, ['resultados' => array_map('tarjeta', $st->fetchAll())]);
}

function ver_perfil(string $usuario): never
{
    $yo = usuaria_autenticada();
    exigir_perfil($yo);
    $id = id_visible($yo, $usuario);
    if ($id === null) {
        no_disponible();
    }
    $st = db()->prepare('SELECT ' . CAMPOS_TARJETA . ' FROM perfiles p WHERE p.usuaria_id = ?');
    $st->execute([$id]);
    responder(200, tarjeta($st->fetch()) + [
        'yo' => $id === $yo,
        'la_sigo' => sigue($yo, $id),
        'me_sigue' => sigue($id, $yo),
        'seguidores' => contar_visibles($id, 'seguidores', $yo),
        'siguiendo' => contar_visibles($id, 'siguiendo', $yo),
    ]);
}

/**
 * Ejercicios de código que ha superado una persona, con el código que escribió (su último
 * borrador guardado). Se leen de su progreso sincronizado; solo si su perfil es visible.
 * Los títulos los pone la app, que tiene el contenido de los cursos.
 */
function ejercicios_de(string $usuario): never
{
    $yo = usuaria_autenticada();
    exigir_perfil($yo);
    $id = id_visible($yo, $usuario);
    if ($id === null) {
        no_disponible();
    }
    $st = db()->prepare('SELECT datos FROM estados WHERE usuaria_id = ?');
    $st->execute([$id]);
    $d = json_decode((string) $st->fetchColumn(), true) ?: [];
    $borradores = is_array($d['drafts'] ?? null) ? $d['drafts'] : [];
    $lista = [];
    foreach (is_array($d['activities'] ?? null) ? $d['activities'] : [] as $aid => $a) {
        if (!is_array($a) || empty($a['completed']) || !is_string($borradores[$aid] ?? null) || trim($borradores[$aid]) === '') {
            continue;
        }
        $lista[] = [
            'id' => (string) $aid,
            'en' => is_numeric($a['completedAt'] ?? null) ? (int) $a['completedAt'] : 0,
            'a_la_primera' => !empty($a['firstTry']),
            'codigo' => mb_substr($borradores[$aid], 0, 20000),
        ];
    }
    usort($lista, fn($x, $y) => $y['en'] <=> $x['en']); // lo más reciente primero
    responder(200, ['ejercicios' => array_slice($lista, 0, 300)]);
}

function seguir(): never
{
    $yo = usuaria_autenticada();
    exigir_perfil($yo);
    $id = id_visible($yo, leer_json()['usuario'] ?? null);
    if ($id === null) {
        no_disponible();
    }
    if ($id === $yo) {
        responder(400, ['error' => tr('No puedes seguirte a ti misma.', "You can't follow yourself.")]);
    }
    if (!sigue($yo, $id)) {
        $st = db()->prepare('SELECT COUNT(*) FROM seguimientos WHERE seguidora_id = ?');
        $st->execute([$yo]);
        if ((int) $st->fetchColumn() >= MAX_LISTA) {
            responder(429, ['error' => tr('Ya sigues a ' . MAX_LISTA . ' personas: deja de seguir a alguien primero.', 'You already follow ' . MAX_LISTA . ' people: unfollow someone first.')]);
        }
        try {
            db()->prepare('INSERT INTO seguimientos (seguidora_id, seguida_id, en) VALUES (?, ?, ?)')->execute([$yo, $id, time()]);
        } catch (PDOException $e) {
            if (!es_duplicado($e)) {
                throw $e;
            }
        }
    }
    responder(200, ['ok' => true]);
}

function dejar_de_seguir(): never
{
    $yo = usuaria_autenticada();
    $id = id_por_usuario(leer_json()['usuario'] ?? null);
    if ($id !== null) {
        db()->prepare('DELETE FROM seguimientos WHERE seguidora_id = ? AND seguida_id = ?')->execute([$yo, $id]);
    }
    responder(200, ['ok' => true]);
}

function quitar_seguidor(): never
{
    $yo = usuaria_autenticada();
    $id = id_por_usuario(leer_json()['usuario'] ?? null);
    if ($id !== null) {
        db()->prepare('DELETE FROM seguimientos WHERE seguidora_id = ? AND seguida_id = ?')->execute([$id, $yo]);
    }
    responder(200, ['ok' => true]);
}

function bloquear(): never
{
    $yo = usuaria_autenticada();
    exigir_perfil($yo);
    $id = id_por_usuario(leer_json()['usuario'] ?? null);
    if ($id === null) {
        no_disponible();
    }
    if ($id === $yo) {
        responder(400, ['error' => tr('No puedes bloquearte a ti misma.', "You can't block yourself.")]);
    }
    $pdo = db();
    $pdo->beginTransaction();
    $pdo->prepare('DELETE FROM seguimientos WHERE (seguidora_id = ? AND seguida_id = ?) OR (seguidora_id = ? AND seguida_id = ?)')
        ->execute([$yo, $id, $id, $yo]);
    try {
        $pdo->prepare('INSERT INTO bloqueos (bloqueadora_id, bloqueada_id, en) VALUES (?, ?, ?)')->execute([$yo, $id, time()]);
    } catch (PDOException $e) {
        if (!es_duplicado($e)) {
            $pdo->rollBack();
            throw $e;
        }
    }
    $pdo->commit();
    responder(200, ['ok' => true]);
}

function desbloquear(): never
{
    $yo = usuaria_autenticada();
    $id = id_por_usuario(leer_json()['usuario'] ?? null);
    if ($id !== null) {
        db()->prepare('DELETE FROM bloqueos WHERE bloqueadora_id = ? AND bloqueada_id = ?')->execute([$yo, $id]);
    }
    responder(200, ['ok' => true]);
}

/** Mis seguidores, a quién sigo o a quién he bloqueado. */
function listar(string $tipo): never
{
    $yo = usuaria_autenticada();
    if ($tipo === 'bloqueadas') {
        // Solo el @usuario: es para poder desbloquear, no para ver el perfil.
        $st = db()->prepare('SELECT p.usuario FROM bloqueos b JOIN perfiles p ON p.usuaria_id = b.bloqueada_id WHERE b.bloqueadora_id = ? ORDER BY p.usuario');
        $st->execute([$yo]);
        responder(200, ['lista' => array_map(fn($u) => ['usuario' => $u, 'resumen' => null], $st->fetchAll(PDO::FETCH_COLUMN))]);
    }
    [$mia, $otra] = $tipo === 'seguidores' ? ['seguida_id', 'seguidora_id'] : ['seguidora_id', 'seguida_id'];
    $st = consulta('SELECT ' . CAMPOS_TARJETA . " FROM seguimientos s JOIN perfiles p ON p.usuaria_id = s.$otra
        WHERE s.$mia = :yo AND " . sql_visible() . ' ORDER BY s.en DESC LIMIT ' . MAX_LISTA, ['yo' => $yo]);
    responder(200, ['lista' => array_map('tarjeta', $st->fetchAll())]);
}

/**
 * Ranking de la semana: yo y las personas que sigo. Cada fila lleva la semana a la que
 * corresponde su XP; la app pone a 0 las que no son de la semana actual.
 */
function ranking(): never
{
    $yo = usuaria_autenticada();
    exigir_perfil($yo);
    $st = consulta('SELECT ' . CAMPOS_TARJETA . ' FROM perfiles p
        WHERE (p.usuaria_id = :yo OR p.usuaria_id IN (SELECT seguida_id FROM seguimientos WHERE seguidora_id = :yo))
          AND ' . sql_visible() . ' ORDER BY p.xp_semana DESC LIMIT ' . (MAX_LISTA + 1), ['yo' => $yo]);
    $marcar = fn($f) => tarjeta($f) + ['yo' => (int) $f['usuaria_id'] === $yo];
    $lista = array_map($marcar, $st->fetchAll());
    // Top 5 histórico de toda la comunidad: XP total de los perfiles públicos (y el propio).
    $top = consulta('SELECT ' . CAMPOS_TARJETA . ' FROM perfiles p WHERE ' . sql_visible() . ' ORDER BY p.xp_total DESC, p.usuario LIMIT 5', ['yo' => $yo]);
    responder(200, ['lista' => $lista, 'top' => array_map($marcar, $top->fetchAll())]);
}

/** Rutas de la comunidad. Devuelve false si la ruta no es de aquí. */
function ruta_social(string $metodo, string $ruta): bool
{
    if ($metodo === 'GET' && preg_match('#^u/([^/]+)$#', $ruta, $m)) {
        ver_perfil(rawurldecode($m[1]));
    }
    if ($metodo === 'GET' && preg_match('#^u/([^/]+)/ejercicios$#', $ruta, $m)) {
        ejercicios_de(rawurldecode($m[1]));
    }
    match ("$metodo $ruta") {
        'GET perfil' => mi_perfil(),
        'PUT perfil' => guardar_mi_perfil(),
        'GET buscar' => buscar_perfiles(),
        'POST seguir' => seguir(),
        'POST dejar-de-seguir' => dejar_de_seguir(),
        'POST quitar-seguidor' => quitar_seguidor(),
        'POST bloquear' => bloquear(),
        'POST desbloquear' => desbloquear(),
        'GET seguidores', 'GET siguiendo', 'GET bloqueadas' => listar($ruta),
        'GET ranking' => ranking(),
        default => null,
    };
    return false;
}
