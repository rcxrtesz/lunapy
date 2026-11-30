// Progreso separado por curso, para el filtro de «Mi progreso».
//
// El progreso se guarda todo junto (XP, racha, conceptos, actividades, lecciones), pero los
// identificadores de cada curso son propios (los de HTML empiezan por «html-», los de CSS por
// «css-»…; los de Python no llevan prefijo), así que se puede saber de qué curso es cada cosa
// sin cambiar cómo se guarda. El curso activo ya está cargado; los demás se cargan al pedirlos.
import { CURSO, CURSOS } from '../lib/curso.js';
import { CONCEPTS, MODULES, MODULES_ORIGINAL, CONCEPTS_PYTHON } from '../content/curriculum.js';
import { LESSONS, LESSON_ORDER, LESSONS_ORIGINAL } from '../content/lessons.js';
import { ACTIVITIES, ACTIVITIES_ORIGINAL } from '../content/activities.js';
import { conceptStatus, today } from './store.js';
import { ACHIEVEMENTS } from './gamification.js';
import { t } from '../lib/i18n.js';

/** Logros que no dependen de un curso (se muestran en «Todos los cursos»). */
export const LOGROS_GLOBALES = ['first-run', 'predictor', 'planner', 'streak-3', 'reviewer'];

const lista = (lecciones) => (Array.isArray(lecciones) ? lecciones : Object.values(lecciones));

function preparar(curso, { CONCEPTS: conceptos, MODULES: modulos, LESSONS: lecciones, ACTIVITIES: actividades }) {
  const arr = lista(lecciones);
  return {
    ...curso,
    conceptos,
    modulos,
    lecciones: Object.fromEntries(arr.map((l) => [l.id, l])),
    orden: arr.map((l) => l.id),
    actividades,
  };
}

const cache = new Map();

/** Datos (conceptos, módulos, lecciones, actividades) de un curso. */
export function datosCurso(id) {
  if (cache.has(id)) return cache.get(id);
  const curso = CURSOS.find((c) => c.id === id) || CURSO;
  let p;
  if (id === CURSO.id) {
    // El curso activo: lo que ya está cargado (y traducido, si la app está en inglés).
    p = Promise.resolve(preparar(curso, { CONCEPTS, MODULES, LESSONS: LESSON_ORDER.map((l) => LESSONS[l]), ACTIVITIES }));
  } else if (id === 'python') {
    p = Promise.resolve(preparar(curso, { CONCEPTS: CONCEPTS_PYTHON, MODULES: MODULES_ORIGINAL, LESSONS: LESSONS_ORIGINAL, ACTIVITIES: ACTIVITIES_ORIGINAL }));
  } else {
    p = import(`../cursos/${id}/index.js`).then((m) => preparar(curso, m));
  }
  cache.set(id, p);
  return p;
}

/** Datos de todos los cursos publicados. */
export const datosCursos = () => Promise.all(CURSOS.map((c) => datosCurso(c.id)));

/** Conceptos del curso con su estado (igual que conceptList, pero para cualquier curso). */
export function conceptosDe(d, s) {
  const hoy = today();
  return Object.entries(d.conceptos).map(([id, meta]) => {
    const c = s.concepts[id];
    return { id, ...meta, rec: c, status: conceptStatus(c, hoy), box: c?.box || 0, curso: d };
  });
}

export function puntosDebilesDe(conceptos) {
  return conceptos
    .filter((c) => c.rec && (c.status === 'repaso' || (c.rec.wrong || 0) >= 2))
    .map((c) => ({ ...c, topErrors: Object.entries(c.rec.errors || {}).sort((a, b) => b[1] - a[1]).slice(0, 3) }))
    .sort((a, b) => (b.rec.wrong || 0) - (a.rec.wrong || 0));
}

export const actividadesSuperadas = (d, s) => Object.keys(d.actividades).filter((id) => s.activities[id]?.completed);

/**
 * Logros de un curso, calculados con su contenido y el progreso real (no con el registro de
 * logros, que es común a todos los cursos). Los de módulo usan el nombre de cada módulo.
 */
export function logrosDe(d, s) {
  const acts = Object.values(d.actividades);
  const fix = acts.filter((a) => a.variant === 'fix' || a.id === 'm1p-fix' || a.id === 'var-fix').map((a) => a.id);
  const codigo = acts.filter((a) => a.type === 'code').map((a) => a.id);
  const hecha = (id) => !!s.activities[id]?.completed;
  const base = Object.fromEntries(ACHIEVEMENTS.map((a) => [a.id, a]));
  const comun = [
    { id: 'first-activity', icon: 'flag', ok: acts.some((a) => hecha(a.id)) },
    { id: 'debugger', icon: 'bug', ok: fix.some(hecha) },
    { id: 'no-hints', icon: 'star', ok: codigo.some((id) => s.activities[id]?.noHints) },
    { id: 'lesson', icon: 'trophy', ok: d.orden.some((id) => s.lessons[id]?.completed) },
  ].map((l) => ({ ...l, name: base[l.id].name, desc: base[l.id].desc }));
  const modulos = d.modulos.map((m, i) => {
    const lecciones = d.orden.filter((id) => d.lecciones[id].moduleId === m.id);
    const ok = lecciones.length > 0 && lecciones.every((id) => s.lessons[id]?.completed);
    // En Python los logros de módulo tienen nombre propio; en los demás, el título del módulo.
    const py = d.id === 'python' && base[`module-${i + 1}`];
    return {
      id: `module-${m.num || i + 1}`, icon: py ? py.icon : 'layers', ok,
      name: py ? py.name : `${t('Módulo', 'Module')} ${m.num || i + 1}`,
      desc: py ? py.desc : m.title,
    };
  });
  return [...comun, ...modulos];
}

/** Logros globales (racha, repaso…) con su estado según el registro de logros. */
export const logrosGlobales = (s) => ACHIEVEMENTS.filter((a) => LOGROS_GLOBALES.includes(a.id)).map((a) => ({ ...a, ok: !!s.achievements[a.id] }));

