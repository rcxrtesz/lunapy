// Curso de HTML (prototipo): temario completo y la lección 1.1 con actividades reales.
// Las actividades de código se comprueban inspeccionando la página (engine/web.js).

export const CONCEPTS = {
  'html-etiquetas': { name: 'Etiquetas y elementos', short: 'Etiquetas' },
  'html-estructura': { name: 'Estructura de un documento', short: 'Estructura' },
  'html-texto': { name: 'Títulos, párrafos y énfasis', short: 'Texto' },
  'html-enlaces': { name: 'Enlaces e imágenes', short: 'Enlaces' },
  'html-atributos': { name: 'Atributos', short: 'Atributos' },
};

export const MODULES = [
  {
    id: 'html-m1', num: 1, title: 'La estructura de una página web',
    book: ['MDN · Introducción a HTML'], cisco: '',
    objectives: ['Entender qué es una etiqueta y cómo se anidan', 'Escribir la estructura básica de un documento', 'Usar títulos, párrafos y énfasis con sentido'],
    prerequisites: ['Ninguno'],
    lessons: [
      { id: 'html-estructura', title: 'Etiquetas, elementos y estructura' },
      { title: 'Títulos y párrafos: la jerarquía del contenido' },
      { title: 'Listas ordenadas y sin ordenar' },
    ],
  },
  { id: 'html-m2', num: 2, title: 'Enlaces, imágenes y multimedia', book: ['MDN · Enlaces e imágenes'], cisco: '', objectives: ['Enlazar páginas', 'Insertar imágenes accesibles', 'Audio y vídeo'], prerequisites: ['Módulo 1'], lessons: [{ title: 'Enlaces: rutas relativas y absolutas' }, { title: 'Imágenes y texto alternativo' }, { title: 'Audio y vídeo' }] },
  { id: 'html-m3', num: 3, title: 'HTML semántico y accesibilidad', book: ['MDN · Semántica'], cisco: '', objectives: ['Elegir la etiqueta por su significado', 'Estructurar con header, main, nav, footer', 'Pensar en lectores de pantalla'], prerequisites: ['Módulo 2'], lessons: [{ title: 'Etiquetas semánticas' }, { title: 'Accesibilidad básica' }] },
  { id: 'html-m4', num: 4, title: 'Tablas', book: ['MDN · Tablas HTML'], cisco: '', objectives: ['Organizar datos en filas y columnas', 'Encabezados de tabla accesibles'], prerequisites: ['Módulo 3'], lessons: [{ title: 'Filas, celdas y encabezados' }] },
  { id: 'html-m5', num: 5, title: 'Formularios', book: ['MDN · Formularios web'], cisco: '', objectives: ['Recoger datos con input, select y textarea', 'Etiquetas y validación nativa'], prerequisites: ['Módulo 4'], lessons: [{ title: 'Campos y etiquetas' }, { title: 'Validación sin JavaScript' }] },
  { id: 'html-m6', num: 6, title: 'Proyecto: tu página personal', book: ['Proyecto integrador'], cisco: '', objectives: ['Planificar y construir una página completa'], prerequisites: ['Módulos 1–5'], lessons: [{ title: 'Proyecto final' }] },
];

const L1 = {
  id: 'html-estructura', moduleId: 'html-m1', code: '1.1', title: 'Etiquetas, elementos y estructura', minutes: 20, bonusXp: 20,
  teaser: 'Una página web es un documento con estructura. Hoy aprenderás a «etiquetar» el contenido para que el navegador sepa qué es cada cosa.',
  celebration: 'Ya sabes escribir etiquetas, anidarlas bien y montar la estructura básica de una página.',
  objectives: ['Explicar qué es una etiqueta y un elemento', 'Anidar etiquetas correctamente', 'Escribir la estructura mínima de un documento HTML'],
  prerequisites: ['Ninguno'],
  steps: [
    {
      id: 'que-es', title: '¿Qué es HTML?', concepts: ['html-etiquetas'],
      blocks: [
        { type: 'p', text: 'HTML **no** es un lenguaje de programación: no calcula ni decide nada. Es un lenguaje de **marcado**: sirve para decir **qué es** cada parte del contenido (un título, un párrafo, una lista…).' },
        { type: 'p', text: 'Se marca con **etiquetas**. Casi todas van por parejas: una de apertura `<p>` y una de cierre `</p>`. Todo junto (apertura, contenido y cierre) es un **elemento**.' },
        { type: 'code', run: true, code: '<h1>Mi primera página</h1>\n<p>Hola, soy <strong>Luna</strong> y estoy aprendiendo HTML.</p>' },
        {
          type: 'five', items: {
            'Qué es': 'Un lenguaje para marcar la estructura y el significado del contenido.',
            'Para qué sirve': 'Para que el navegador (y los buscadores, y los lectores de pantalla) entiendan la página.',
            'Cómo funciona': 'Rodeas el contenido con una etiqueta de apertura y otra de cierre.',
            'Cuándo usarlo': 'Siempre que haya una página web: es su esqueleto.',
            'Errores típicos': 'Olvidar cerrar una etiqueta o cerrarlas en el orden equivocado.',
          },
        },
        {
          type: 'check', id: 'html-q-elemento', concept: 'html-etiquetas', mode: 'choice',
          question: 'En `<p>Hola</p>`, ¿qué es el elemento?',
          options: [
            { text: 'Todo: la apertura, el contenido y el cierre', correct: true },
            { text: 'Solo `<p>`', why: 'Eso es la etiqueta de apertura. El elemento incluye también el contenido y el cierre.' },
            { text: 'Solo «Hola»', why: '«Hola» es el contenido del elemento.' },
          ],
        },
      ],
    },
    {
      id: 'anidar', title: 'Anidar: cajas dentro de cajas', concepts: ['html-etiquetas'],
      blocks: [
        { type: 'p', text: 'Un elemento puede ir **dentro** de otro. La regla es la de las muñecas rusas: **la última que abres es la primera que cierras**.' },
        { type: 'code', code: '<p>Esto es <em>muy</em> importante</p>   ✓\n<p>Esto es <em>muy</p> importante</em>   ✗', caption: 'La segunda línea cierra p antes que em: las cajas se cruzan.' },
        { type: 'callout', tone: 'tip', title: 'El navegador perdona… pero no adivina', text: 'Si te equivocas, el navegador intenta arreglarlo a su manera y la página puede verse distinta de lo que esperas. En LunaPy, la **Vista previa** te avisa de las etiquetas sin cerrar.' },
        { type: 'code', run: true, title: 'Ejecuta y lee el aviso', code: '<p>Este párrafo tiene <strong>negrita sin cerrar</p>\n<p>Y este otro párrafo… ¿también sale en negrita?</p>' },
        {
          type: 'check', id: 'html-q-anidar', concept: 'html-etiquetas', mode: 'choice',
          question: '¿Cuál está bien anidado?',
          options: [
            { text: '`<p><strong>Hola</strong></p>`', correct: true },
            { text: '`<p><strong>Hola</p></strong>`', why: 'strong se abrió dentro de p, así que tiene que cerrarse antes que p.' },
            { text: '`<strong><p>Hola</strong></p>`', why: 'Las cajas se cruzan: p está dentro de strong pero se cierra después.' },
          ],
        },
      ],
    },
    {
      id: 'documento', title: 'La estructura de un documento', concepts: ['html-estructura'],
      blocks: [
        { type: 'p', text: 'Una página completa tiene siempre el mismo esqueleto. `<head>` guarda información **sobre** la página (el título de la pestaña, el idioma de los caracteres…) y `<body>` contiene **lo que se ve**.' },
        { type: 'code', run: true, code: '<!DOCTYPE html>\n<html lang="es">\n  <head>\n    <meta charset="utf-8">\n    <title>Mi página</title>\n  </head>\n  <body>\n    <h1>Bienvenida</h1>\n    <p>Esto sí se ve.</p>\n  </body>\n</html>' },
        { type: 'more', summary: 'Qué significa cada parte', items: ['`<!DOCTYPE html>`: avisa de que es HTML moderno.', '`<html lang="es">`: la raíz; `lang` ayuda a los lectores de pantalla a pronunciar bien.', '`<meta charset="utf-8">`: para que las tildes y la ñ se vean bien.', '`<title>`: el texto de la pestaña del navegador.'] },
        {
          type: 'check', id: 'html-q-head', concept: 'html-estructura', mode: 'choice',
          question: '¿Dónde va el texto que quieres que se vea en la página?',
          options: [
            { text: 'Dentro de `<body>`', correct: true },
            { text: 'Dentro de `<head>`', why: 'head guarda información sobre la página, no el contenido visible.' },
            { text: 'Dentro de `<title>`', why: 'title solo cambia el texto de la pestaña.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'html-predict' },
    { id: 'a2', activity: 'html-complete' },
    { id: 'a3', activity: 'html-fix' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'HTML marca **qué es** cada parte del contenido; no programa.',
    'Un elemento = etiqueta de apertura + contenido + etiqueta de cierre.',
    'Las etiquetas se anidan como cajas: la última que abres es la primera que cierras.',
    '`<head>` lleva información sobre la página y `<body>`, lo que se ve.',
  ],
};

export const LESSONS = [L1];

const TOPIC = 'Estructura';

export const ACTIVITIES = {
  'html-predict': {
    id: 'html-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: TOPIC,
    title: '¿Qué se verá?', difficulty: 1, xp: 10, concepts: ['html-estructura'],
    prompt: 'Lee el documento con calma. **¿Qué texto se verá en la página** (no en la pestaña)?',
    code: '<!DOCTYPE html>\n<html>\n  <head>\n    <title>Recetas</title>\n  </head>\n  <body>\n    <h1>Tortilla</h1>\n  </body>\n</html>',
    options: [
      { text: 'Solo «Tortilla»', correct: true },
      { text: '«Recetas» y «Tortilla»', concept: 'html-estructura', why: '«Recetas» está en `<title>`, dentro de `<head>`: sale en la pestaña, no en la página.' },
      { text: 'Todo el código tal cual', concept: 'html-etiquetas', why: 'El navegador **interpreta** las etiquetas: no las muestra, las usa para dar formato.' },
    ],
    explain: ['`<head>` y todo lo que lleva dentro no se ve en la página.', '`<title>` pone «Recetas» en la pestaña del navegador.', '`<body>` contiene lo visible: un título `<h1>` con «Tortilla».'],
  },
  'html-complete': {
    id: 'html-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: TOPIC,
    title: 'La ficha del club', difficulty: 1, xp: 15, concepts: ['html-etiquetas', 'html-texto'],
    statement: 'Sustituye cada `___` para que la página tenga un **título principal** «Club de lectura» y un **párrafo** que diga «Nos vemos los jueves».',
    starter: '<!DOCTYPE html>\n<html lang="es">\n  <head>\n    <meta charset="utf-8">\n    <title>Club</title>\n  </head>\n  <body>\n    <___>Club de lectura</h1>\n    <p>Nos vemos los jueves</___>\n  </body>\n</html>',
    spec: {
      blanks: true,
      dom: [
        { label: 'Título h1', selector: 'body h1', max: 1, text: 'Club de lectura', msg: 'Falta un `<h1>` con el texto exacto «Club de lectura».' },
        { label: 'Párrafo', selector: 'body p', text: 'Nos vemos los jueves', msg: 'Falta un párrafo `<p>` con «Nos vemos los jueves».' },
        { label: 'El párrafo no está dentro del título', selector: 'h1 p', min: 0, max: 0, msg: 'El párrafo ha quedado dentro del h1: revisa que cada etiqueta se cierre con su pareja.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Mira las parejas: el primer hueco abre lo que se cierra con `</h1>`; el segundo cierra lo que abre `<p>`.' },
      { level: 'Razonamiento', text: 'Una etiqueta de cierre es igual que la de apertura, pero con una barra: `<x>` … `</x>`.' },
      { level: 'Pseudocódigo', text: 'abrir h1 · texto · cerrar h1\nabrir p · texto · cerrar p', pre: true },
      { level: 'Ayuda técnica', text: 'Primer hueco: `h1`. Segundo hueco: `/p`.' },
    ],
    solution: {
      code: '<!DOCTYPE html>\n<html lang="es">\n  <head>\n    <meta charset="utf-8">\n    <title>Club</title>\n  </head>\n  <body>\n    <h1>Club de lectura</h1>\n    <p>Nos vemos los jueves</p>\n  </body>\n</html>',
      explanation: 'Cada etiqueta de apertura tiene su cierre con el mismo nombre y una barra.',
    },
  },
  'html-fix': {
    id: 'html-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: TOPIC,
    title: 'La lista de la compra', difficulty: 2, xp: 20, concepts: ['html-etiquetas'],
    statement: 'La palabra «leche» debería ir en **negrita** (`<strong>`) y **solo** ella. Pero hay un error de anidamiento y la negrita «se escapa» al resto de la página. Ejecuta, lee el aviso y corrígelo.',
    starter: '<h1>Lista de la compra</h1>\n<p>No te olvides de la <strong>leche</p>\n<p>Y compra pan si queda.</p>',
    spec: {
      dom: [
        { label: '«leche» en negrita', selector: 'p strong', text: 'leche', msg: '`<strong>` tiene que envolver solo la palabra «leche».' },
        { label: 'El segundo párrafo, sin negrita', selector: 'p:nth-of-type(2) strong, strong p', min: 0, max: 0, msg: 'La negrita sigue «escapándose» al segundo párrafo: cierra `</strong>` antes de `</p>`.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Ejecuta: la Vista previa te dice qué etiqueta no se cierra.' },
      { level: 'Razonamiento', text: '¿Dónde termina la negrita? Si nunca la cierras, el navegador la alarga.' },
      { level: 'Pseudocódigo', text: '<p> … <strong>leche</strong></p>', pre: true },
      { level: 'Ayuda técnica', text: 'Añade `</strong>` justo después de «leche» y antes de `</p>`.' },
    ],
    solution: { code: '<h1>Lista de la compra</h1>\n<p>No te olvides de la <strong>leche</strong></p>\n<p>Y compra pan si queda.</p>', explanation: 'La última etiqueta que abres (strong) es la primera que cierras.' },
  },
};

export const REVIEW_ITEMS = [
  { id: 'html-r-cierre', concept: 'html-etiquetas', mode: 'text', question: '¿Cómo se cierra la etiqueta `<em>`? (escribe la etiqueta)', answer: '</em>', explain: 'La de cierre es igual que la de apertura con una barra.' },
  { id: 'html-r-head', concept: 'html-estructura', mode: 'choice', question: '¿Qué se ve en la página?', options: [{ text: 'Lo que hay en body', correct: true }, { text: 'Lo que hay en head' }], explain: 'head es información sobre la página.' },
];

export const MAPA = {
  intro: 'Seis módulos para pasar de no saber qué es una etiqueta a construir tu propia página. Basado en la guía de HTML de MDN Web Docs.',
  estado: 'Prototipo: el módulo 1 tiene su primera lección completa; el resto del temario está planificado.',
};

export const LAB = {
  intro: 'Escribe HTML y pulsa Ejecutar para ver tu página en la vista previa. Se muestra en un marco aislado, sin scripts. Tu código se guarda automáticamente.',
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
  ],
};
