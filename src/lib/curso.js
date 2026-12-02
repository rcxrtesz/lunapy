// Curso activo: Python (el original), HTML, CSS, JavaScript, SQL o Java.
// Igual que el idioma, se decide UNA vez al cargar la app: cambiar de curso recarga la página,
// así el contenido, el motor y el editor se eligen con imports normales (sin estado reactivo).
// El progreso es común (XP, racha, nivel); las lecciones y actividades de cada curso tienen
// identificadores propios, así que no se mezclan.
import { t } from './i18n.js';

const TODOS = [
  { id: 'python', nombre: 'Python', corto: 'Py', motor: 'python', modo: 'python', archivo: 'solucion.py', comentario: '#', color: '#3776ab',
    lema: t('Aprende Python pensando', 'Learn Python by thinking'), desc: t('Programación desde cero con Python real.', 'Programming from scratch with real Python.') },
  { id: 'html', nombre: 'HTML', corto: 'HTML', motor: 'web', modo: 'luna-html', archivo: 'index.html', comentario: '<!--', color: '#e34f26',
    lema: t('Aprende HTML pensando', 'Learn HTML by thinking'), desc: t('La estructura de las páginas web.', 'The structure of web pages.') },
  { id: 'css', nombre: 'CSS', corto: 'CSS', motor: 'web', modo: 'luna-css', archivo: 'estilos.css', comentario: '/*', color: '#1572b6',
    lema: t('Aprende CSS pensando', 'Learn CSS by thinking'), desc: t('El diseño y el estilo de las páginas.', 'The design and style of pages.') },
  { id: 'js', nombre: 'JavaScript', corto: 'JS', motor: 'js', modo: 'luna-js', archivo: 'programa.js', comentario: '//', color: '#d4a017',
    lema: t('Aprende JavaScript pensando', 'Learn JavaScript by thinking'), desc: t('Programación con el lenguaje de la web.', 'Programming with the language of the web.') },
  { id: 'sql', nombre: 'SQL', corto: 'SQL', motor: 'sql', modo: 'luna-sql', archivo: 'consulta.sql', comentario: '--', color: '#0f6e8c',
    lema: t('Aprende SQL pensando', 'Learn SQL by thinking'), desc: t('Consultar y organizar datos con SQL (SQLite).', 'Querying and organising data with SQL (SQLite).') },
  { id: 'java', nombre: 'Java', corto: 'Java', motor: 'java', modo: 'luna-java', archivo: 'Main.java', comentario: '//', color: '#e76f00',
    lema: t('Aprende Java pensando', 'Learn Java by thinking'), desc: t('Programación orientada a objetos con Java 8.', 'Object-oriented programming with Java 8.'),
    // Java se ejecuta con CheerpJ, que se descarga de internet: es el único curso que no funciona sin conexión.
    conexion: t('Necesita conexión a internet', 'Needs an internet connection') },
];

// Cursos publicados (los que salen en el selector). Java y SQL están en preparación:
// solo se pueden abrir en local con ?curso=java o ?curso=sql (ver BACKLOG.md).
const EN_PREPARACION = new Set(['java', 'sql']);
const LOCAL = (() => { try { return ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname); } catch { return false; } })();
export const CURSOS = TODOS.filter((c) => !EN_PREPARACION.has(c.id));
const DISPONIBLES = LOCAL ? TODOS : CURSOS;

const CLAVE = 'lunapy.curso';

function detectar() {
  try {
    // Páginas que fijan su curso (tests.html → python), sin depender del que esté guardado.
    const fijo = document.documentElement.dataset.cursoFijo;
    if (fijo && TODOS.some((c) => c.id === fijo)) return fijo;
    const q = new URLSearchParams(location.search).get('curso');
    if (q && DISPONIBLES.some((c) => c.id === q)) { localStorage.setItem(CLAVE, q); return q; }
    const g = localStorage.getItem(CLAVE);
    if (DISPONIBLES.some((c) => c.id === g)) return g;
  } catch { /* sin almacenamiento */ }
  return 'python';
}

export const CURSO = TODOS.find((c) => c.id === detectar());
export const PYTHON = CURSO.id === 'python';
/** Quién ejecuta el código, para los textos: «Compruébalo en ${QUIEN}». */
export const QUIEN = { python: 'Python', html: t('el navegador', 'the browser'), css: t('el navegador', 'the browser'), js: 'JavaScript', sql: 'SQLite', java: 'Java' }[CURSO.id];
export const WEB = CURSO.motor === 'web';

/** Cambia de curso y recarga la app con el contenido y el motor del nuevo curso. */
export function cambiarCurso(id) {
  if (id === CURSO.id || !DISPONIBLES.some((c) => c.id === id)) return;
  try {
    localStorage.setItem(CLAVE, id);
    // Aviso para index.html: en vez de la pantalla de carga completa (la moto), una sencilla.
    sessionStorage.setItem('lunapy.cambio-curso', id);
  } catch { /* sin almacenamiento */ }
  const url = new URL(location.href);
  url.searchParams.delete('curso');
  url.hash = '#/';
  // Si la dirección solo cambia en el #, location.replace() NO recarga la página: se cambia
  // la dirección sin recargar y después se recarga a mano, para cargar el curso nuevo.
  history.replaceState(null, '', url.toString());
  location.reload();
}

/** Contenido del curso activo (null en Python: se usa el contenido original). */
export const PAQUETE_CURSO = PYTHON ? null : await import(`../cursos/${CURSO.id}/index.js`);

try { document.documentElement.dataset.curso = CURSO.id; } catch { /* sin DOM */ }
