// Uso: node tools/mapa-conceptos.mjs . > mapa-conceptos.json   (lo usa tools/reconstruir-conceptos.php)
// Genera la tabla actividad/pregunta/paso → conceptos de todos los cursos publicados.
import { pathToFileURL } from 'node:url';
const raiz = pathToFileURL(process.argv[2] + '/').href;
const { datosCursos } = await import(raiz + 'src/state/progreso-cursos.js');
const cursos = await datosCursos();
const actividades = {}, preguntas = {}, lecciones = {};
const recorrer = (o, cb) => { if (Array.isArray(o)) o.forEach((x) => recorrer(x, cb)); else if (o && typeof o === 'object') { cb(o); Object.values(o).forEach((x) => recorrer(x, cb)); } };
for (const d of cursos) {
  for (const [id, def] of Object.entries(d.actividades)) if (Array.isArray(def.concepts)) actividades[id] = def.concepts;
  for (const [lid, l] of Object.entries(d.lecciones)) {
    recorrer(l, (o) => { if (o.type === 'check' && o.id && o.concept) preguntas[o.id] = o.concept; });
    lecciones[lid] = l.steps.map((p) => p.concepts || []);
  }
}
process.stdout.write(JSON.stringify({ intervalos: [0, 1, 2, 4, 8, 16], actividades, preguntas, lecciones }));
