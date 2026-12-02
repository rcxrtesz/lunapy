// Curso de HTML. Cada módulo vive en su archivo (m1.js, m2.js…) y aquí se reúnen.
//
// Temario basado en el itinerario de MDN «Structuring content with HTML» (Learn web
// development · Core), completado con web.dev Learn HTML y The Odin Project (Foundations).
// Principio: cada lección usa solo lo aprendido antes. Primero la pieza mínima (elemento),
// después texto, enlaces y multimedia; la estructura semántica cuando ya hay contenido que
// organizar; y tablas y formularios al final, porque combinan todo lo anterior.
import { CONCEPTS_M1, LESSONS_M1, ACTIVITIES_M1, REVIEW_M1 } from './m1.js';
import { CONCEPTS_M2, LESSONS_M2, ACTIVITIES_M2, REVIEW_M2 } from './m2.js';
import { CONCEPTS_M3, LESSONS_M3, ACTIVITIES_M3, REVIEW_M3 } from './m3.js';
import { CONCEPTS_M4, LESSONS_M4, ACTIVITIES_M4, REVIEW_M4 } from './m4.js';
import { CONCEPTS_M5, LESSONS_M5, ACTIVITIES_M5, REVIEW_M5 } from './m5.js';
import { CONCEPTS_M6, LESSONS_M6, ACTIVITIES_M6, REVIEW_M6 } from './m6.js';
import { CONCEPTS_M7, LESSONS_M7, ACTIVITIES_M7, REVIEW_M7 } from './m7.js';
// Lecciones añadidas después (imágenes adaptables, iframe, accesibilidad, interactivos,
// formularios a fondo y el head completo): van en su archivo y se intercalan en su módulo.
import { CONCEPTS_M3B, LESSONS_M3B, ACTIVITIES_M3B, REVIEW_M3B } from './m3b.js';
import { CONCEPTS_M4B, LESSONS_M4B, ACTIVITIES_M4B, REVIEW_M4B } from './m4b.js';
import { CONCEPTS_M6B, LESSONS_M6B, ACTIVITIES_M6B, REVIEW_M6B } from './m6b.js';
import { CONCEPTS_M7B, LESSONS_M7B, ACTIVITIES_M7B, REVIEW_M7B } from './m7b.js';

export const CONCEPTS = { ...CONCEPTS_M1, ...CONCEPTS_M2, ...CONCEPTS_M3, ...CONCEPTS_M4, ...CONCEPTS_M5, ...CONCEPTS_M6, ...CONCEPTS_M7, ...CONCEPTS_M3B, ...CONCEPTS_M4B, ...CONCEPTS_M6B, ...CONCEPTS_M7B };

export const MODULES = [
  {
    id: 'html-m1', num: 1, title: 'Fundamentos: elementos, atributos y documento',
    book: ['MDN · Basic HTML syntax · What\'s in the head?'], cisco: '',
    objectives: ['Entender qué hace HTML y qué no', 'Escribir y anidar elementos', 'Usar atributos', 'Montar el esqueleto de una página'],
    prerequisites: ['Ninguno'],
    lessons: [
      { id: 'html-etiquetas', title: 'Etiquetas, elementos y anidamiento' },
      { id: 'html-atributos', title: 'Atributos: información extra para un elemento' },
      { id: 'html-documento', title: 'La estructura de un documento' },
    ],
  },
  {
    id: 'html-m2', num: 2, title: 'Texto con significado', book: ['MDN · Headings and paragraphs · Emphasis · Lists · Advanced text'], cisco: '',
    objectives: ['Organizar el texto con títulos y párrafos', 'Distinguir énfasis de importancia', 'Usar los tres tipos de lista', 'Marcar citas, código y abreviaturas'],
    prerequisites: ['Módulo 1'],
    lessons: [
      { id: 'html-titulos', title: 'Títulos y párrafos: la jerarquía' },
      { id: 'html-enfasis', title: 'Énfasis e importancia' },
      { id: 'html-listas', title: 'Listas' },
      { id: 'html-texto-avanzado', title: 'Citas, código y otros textos' },
      { title: 'Reto del módulo: marca una carta', challenge: 'html-reto-carta' },
    ],
  },
  {
    id: 'html-m3', num: 3, title: 'Enlaces, imágenes y multimedia', book: ['MDN · Creating links · HTML images · Video and audio · Responsive images · iframe'], cisco: '',
    objectives: ['Enlazar con rutas absolutas y relativas', 'Insertar imágenes accesibles', 'Añadir audio y vídeo', 'Servir la imagen adecuada a cada pantalla', 'Incrustar mapas y vídeos con iframe'],
    prerequisites: ['Módulo 2'],
    lessons: [
      { id: 'html-enlaces', title: 'Enlaces y rutas' },
      { id: 'html-imagenes', title: 'Imágenes y texto alternativo' },
      { id: 'html-multimedia', title: 'Audio y vídeo' },
      { id: 'html-img-adaptables', title: 'Imágenes adaptables' },
      { id: 'html-incrustar', title: 'Incrustar mapas y vídeos' },
      { title: 'Reto del módulo: página de presentación', challenge: 'html-reto-presentacion' },
    ],
  },
  {
    id: 'html-m4', num: 4, title: 'Estructura semántica y accesibilidad', book: ['MDN · Structuring documents · Accessibility · WAI-ARIA basics · details · popover'], cisco: '',
    objectives: ['Organizar una página en zonas con significado', 'Elegir entre elementos semánticos, div y span', 'Hacer páginas usables con teclado y lector de pantalla', 'Usar desplegables y ventanas emergentes nativas'],
    prerequisites: ['Módulo 3'],
    lessons: [
      { id: 'html-zonas', title: 'Las zonas de una página' },
      { id: 'html-div-span', title: 'div y span: cuándo sí y cuándo no' },
      { id: 'html-accesibilidad', title: 'Accesibilidad: teclado, foco y ARIA' },
      { id: 'html-interactivos', title: 'Elementos que hacen cosas (sin JavaScript)' },
      { title: 'Reto del módulo: estructura una página de contenido', challenge: 'html-reto-estructura' },
    ],
  },
  {
    id: 'html-m5', num: 5, title: 'Tablas', book: ['MDN · Table basics · Table accessibility'], cisco: '',
    objectives: ['Representar datos en filas y columnas', 'Hacer tablas accesibles'],
    prerequisites: ['Módulo 4'],
    lessons: [
      { id: 'html-tablas', title: 'Filas, celdas y encabezados' },
      { id: 'html-tablas-a11y', title: 'Tablas accesibles' },
      { title: 'Reto del módulo: la tabla de los planetas', challenge: 'html-reto-planetas' },
    ],
  },
  {
    id: 'html-m6', num: 6, title: 'Formularios', book: ['MDN · Forms and buttons'], cisco: '',
    objectives: ['Recoger datos con campos y etiquetas', 'Elegir el tipo de campo adecuado', 'Validar sin JavaScript', 'Hacer formularios que se rellenan solos y sacan el teclado adecuado'],
    prerequisites: ['Módulo 5'],
    lessons: [
      { id: 'html-formularios', title: 'Campos y etiquetas' },
      { id: 'html-campos', title: 'Tipos de campo y validación' },
      { id: 'html-form-pro', title: 'Formularios cómodos y bien validados' },
      { title: 'Reto del módulo: formulario de opinión', challenge: 'html-reto-opinion' },
    ],
  },
  {
    id: 'html-m7', num: 7, title: 'Publicar, depurar y proyecto final', book: ['MDN · What’s in the head? · Debugging HTML'], cisco: '',
    objectives: ['Preparar el head para buscadores y redes', 'Enlazar CSS y JavaScript', 'Encontrar y corregir errores de HTML', 'Planificar y construir una página completa'],
    prerequisites: ['Módulos 1–6'],
    lessons: [
      { id: 'html-head-pro', title: 'Una página lista para publicar: el head completo' },
      { id: 'html-depurar', title: 'Depurar HTML' },
      { id: 'html-proyecto', title: 'Proyecto final: tu página personal' },
    ],
  },
];

export const LESSONS = [...LESSONS_M1, ...LESSONS_M2, ...LESSONS_M3, ...LESSONS_M3B, ...LESSONS_M4, ...LESSONS_M4B, ...LESSONS_M5, ...LESSONS_M6, ...LESSONS_M6B, ...LESSONS_M7B, ...LESSONS_M7];
export const ACTIVITIES = { ...ACTIVITIES_M1, ...ACTIVITIES_M2, ...ACTIVITIES_M3, ...ACTIVITIES_M4, ...ACTIVITIES_M5, ...ACTIVITIES_M6, ...ACTIVITIES_M7, ...ACTIVITIES_M3B, ...ACTIVITIES_M4B, ...ACTIVITIES_M6B, ...ACTIVITIES_M7B };
export const REVIEW_ITEMS = [...REVIEW_M1, ...REVIEW_M2, ...REVIEW_M3, ...REVIEW_M3B, ...REVIEW_M4, ...REVIEW_M4B, ...REVIEW_M5, ...REVIEW_M6, ...REVIEW_M6B, ...REVIEW_M7B, ...REVIEW_M7];

export const MAPA = {
  intro: 'Siete módulos para pasar de no saber qué es una etiqueta a construir tu propia página. Sigue el itinerario de HTML de MDN Web Docs, completado con web.dev y The Odin Project.',
  estado: 'Curso completo: 7 módulos, 24 lecciones, 5 retos y un proyecto final.',
};

export const LAB = {
  intro: 'Escribe HTML y pulsa Ejecutar para ver tu página en la vista previa, o Paso a paso para ver cómo la construye el navegador. Se muestra en un marco aislado, sin scripts. Tu código se guarda automáticamente.',
  ejemplos: [
    { name: 'Página mínima', code: '<!DOCTYPE html>\n<html lang="es">\n  <head>\n    <meta charset="utf-8">\n    <title>Laboratorio</title>\n  </head>\n  <body>\n    <h1>Hola</h1>\n    <p>Edita y pulsa Ejecutar.</p>\n  </body>\n</html>\n' },
    { name: 'Listas', code: '<h2>Ingredientes</h2>\n<ul>\n  <li>Huevos</li>\n  <li>Patatas</li>\n</ul>\n<h2>Pasos</h2>\n<ol>\n  <li>Pelar</li>\n  <li>Freír</li>\n</ol>\n' },
    { name: 'Enlace e imagen', code: '<p>Visita <a href="https://developer.mozilla.org/es/">MDN</a>.</p>\n<!-- La imagen no existe: fíjate en que se muestra su texto alternativo -->\n<img src="gato.jpg" alt="Un gato durmiendo al sol">\n' },
  ],
  chuleta: [
    ['<h1> … <h6>', 'títulos, de más a menos importante'],
    ['<p>', 'párrafo'],
    ['<strong> · <em>', 'importancia y énfasis'],
    ['<ul> / <ol> + <li>', 'listas sin orden y ordenadas'],
    ['<a href="…">', 'enlace'],
    ['<img src="…" alt="…">', 'imagen (no se cierra)'],
    ['&lt; · &amp; · &nbsp;', '< · & · espacio que no se corta'],
    ['<button> · <a href>', 'hace algo · te lleva'],
    ['<details><summary>', 'desplegable'],
    ['<link rel="stylesheet" href="…">', 'enlaza el CSS'],
    ['<!-- … -->', 'comentario (no se ve)'],
  ],
};
