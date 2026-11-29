<?php
// Reconstruye en el SERVIDOR los conceptos perdidos de una o varias cuentas (mismo método que
// tools/reconstruir-conceptos.js, que lo hace en el navegador de la propia alumna).
//
// Los datos de las cuentas no salen del servidor: solo se sube una tabla con el contenido de los
// cursos (qué conceptos practica cada actividad, pregunta y paso de lección), generada con
//   node tools/mapa-conceptos.mjs . > mapa-conceptos.json
//
// Uso (desde la carpeta de la app, ~/www/lunapy):
//   php ~/reconstruir-conceptos.php ~/mapa-conceptos.json 3 4            ← solo muestra qué haría
//   php ~/reconstruir-conceptos.php ~/mapa-conceptos.json 3 4 --aplicar  ← lo guarda
//
// - Actividades superadas: práctica de sus conceptos, en el orden y el día en que se superaron.
// - Preguntas respondidas y pasos de teoría vistos: marcan los conceptos como vistos.
// - Solo añade los conceptos que falten; no toca nada más del progreso.
// - Sube la revisión: la app de la alumna lo descarga y lo fusiona la próxima vez que se abra.
declare(strict_types=1);
date_default_timezone_set('Europe/Madrid');

$args = array_slice($argv, 1);
$aplicar = in_array('--aplicar', $args, true);
$args = array_values(array_filter($args, fn($a) => $a !== '--aplicar'));
$mapa = json_decode((string) file_get_contents($args[0] ?? ''), true);
$ids = array_map('intval', array_slice($args, 1));
if (!is_array($mapa) || !$ids) {
    fwrite(STDERR, "Uso: php reconstruir-conceptos.php mapa-conceptos.json ID [ID…] [--aplicar]\n");
    exit(1);
}
require getcwd() . '/api/lib.php';
require getcwd() . '/api/social.php'; // crear_tablas() la necesita

$dia = fn(int|float $ms) => date('Y-m-d', (int) (($ms ?: time() * 1000) / 1000));
$sumarDias = fn(string $d, int $n) => date('Y-m-d', strtotime("$d +$n day"));

function reconstruir(array $s, array $mapa, callable $dia, callable $sumarDias): array
{
    $nuevos = [];
    $rec = function (string $id) use (&$nuevos) {
        $nuevos[$id] ??= ['seen' => false, 'attempts' => 0, 'good' => 0, 'wrong' => 0, 'box' => 0, 'next' => null, 'lastPromoted' => null, 'history' => [], 'errors' => new stdClass()];
        return $id;
    };
    // 1. Actividades superadas, en orden cronológico.
    $eventos = [];
    foreach ($s['activities'] ?? [] as $id => $a) {
        if (empty($a['completed']) || !isset($mapa['actividades'][$id])) {
            continue;
        }
        $res = !empty($a['solutionViewed']) ? 'bad' : (!empty($a['firstTry']) && ($a['hintsMax'] ?? 0) <= 1 ? 'good' : 'partial');
        $eventos[] = ['t' => $a['completedAt'] ?? 0, 'conceptos' => $mapa['actividades'][$id], 'res' => $res, 'fallos' => (int) ($a['fails'] ?? 0)];
    }
    usort($eventos, fn($x, $y) => $x['t'] <=> $y['t']);
    foreach ($eventos as $e) {
        $d = $dia($e['t']);
        foreach ($e['conceptos'] as $cid) {
            $c = &$nuevos[$rec($cid)];
            $c['seen'] = true;
            $c['attempts']++;
            $c['wrong'] += $e['fallos'];
            if ($e['res'] === 'good') {
                if ($c['lastPromoted'] !== $d || $c['box'] < 2) {
                    $c['box'] = min(5, $c['box'] + 1);
                    $c['lastPromoted'] = $d;
                }
                $c['good']++;
            } elseif ($e['res'] === 'bad') {
                $c['box'] = 1;
            } else {
                $c['box'] = max(1, $c['box']);
            }
            $c['history'] = array_slice([...$c['history'], $e['res'] === 'good' ? 1 : 0], -10);
            $c['next'] = $sumarDias($d, $e['res'] === 'bad' ? 0 : $mapa['intervalos'][$c['box']]);
            unset($c);
        }
    }
    // 2. Teoría: pasos de lección vistos y preguntas respondidas.
    foreach ($s['lessons'] ?? [] as $lid => $l) {
        $pasos = $mapa['lecciones'][$lid] ?? [];
        $hasta = !empty($l['completed']) ? count($pasos) : (int) ($l['maxStep'] ?? 0);
        foreach (array_slice($pasos, 0, $hasta) as $conceptos) {
            foreach ($conceptos as $cid) {
                $nuevos[$rec($cid)]['seen'] = true;
            }
        }
    }
    foreach ($s['checks'] ?? [] as $qid => $ch) {
        $cid = $mapa['preguntas'][$qid] ?? null;
        if ($cid === null) {
            continue;
        }
        $nuevos[$rec($cid)]['seen'] = true;
        if (empty($ch['correct'])) {
            $nuevos[$cid]['wrong']++;
        }
    }
    // Solo los que faltan.
    $existentes = is_array($s['concepts'] ?? null) ? $s['concepts'] : [];
    return array_diff_key($nuevos, $existentes);
}

foreach ($ids as $id) {
    $st = db()->prepare('SELECT revision, datos FROM estados WHERE usuaria_id = ?');
    $st->execute([$id]);
    $fila = $st->fetch();
    if (!$fila) {
        echo "Cuenta $id: sin progreso guardado.\n";
        continue;
    }
    $s = json_decode($fila['datos'], true);
    $nuevos = reconstruir($s, $mapa, $dia, $sumarDias);
    $antes = count($s['concepts'] ?? []);
    printf("Cuenta %d (revisión %d): %d conceptos ahora, se añadirían %d: %s\n", $id, $fila['revision'], $antes, count($nuevos), implode(', ', array_keys($nuevos)));
    if (!$aplicar || !$nuevos) {
        continue;
    }
    $s['concepts'] = (is_array($s['concepts'] ?? null) ? $s['concepts'] : []) + $nuevos;
    $up = db()->prepare('UPDATE estados SET datos = ?, revision = revision + 1, actualizado_en = ? WHERE usuaria_id = ? AND revision = ?');
    $up->execute([json_encode($s, JSON_UNESCAPED_UNICODE), time(), $id, $fila['revision']]);
    echo $up->rowCount() === 1 ? "  → guardado (revisión " . ($fila['revision'] + 1) . ").\n" : "  → NO guardado: la cuenta ha cambiado mientras tanto; vuelve a ejecutarlo.\n";
}
