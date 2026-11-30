// HTML · Módulo 7 (inicio) · Una página lista para publicar: el <head> completo.
// MDN «What's in the head? Web page metadata» (description, favicon, CSS y JS, Open Graph) ·
// web.dev Learn HTML «Document structure» y «Metadata». En el módulo 1 se vio el esqueleto
// mínimo; aquí, todo lo que lleva el head de una web real, y cómo se enlazan CSS y JavaScript,
// que es el puente con los cursos siguientes.

export const CONCEPTS_M7B = {
  'html-head-pro': { name: 'El head de una web real: descripción, icono, CSS, JS y redes sociales', short: 'Head completo' },
};

// ===================================================================== 7.1
const L_HEAD_PRO = {
  id: 'html-head-pro', moduleId: 'html-m7', code: '7.1', title: 'Una página lista para publicar: el head completo', minutes: 30, bonusXp: 25,
  teaser: 'Lo que pone Google debajo de tu título, el iconito de la pestaña, la tarjeta que sale al compartir el enlace por WhatsApp… Todo sale del <head>.',
  celebration: 'Ya sabes escribir el head de una web real y enlazar sus estilos y programas.',
  objectives: ['Escribir una buena descripción para los buscadores', 'Poner el icono de la pestaña (favicon)', 'Enlazar una hoja de estilos y un programa de JavaScript', 'Preparar la tarjeta que se ve al compartir el enlace'],
  prerequisites: ['Módulos 1–6'],
  steps: [
    {
      id: 'buscadores', title: 'Título y descripción', concepts: ['html-head-pro', 'html-head'],
      blocks: [
        { type: 'p', text: 'En los resultados de un buscador, el texto azul suele ser tu `<title>` y el gris de debajo, tu **descripción**: `<meta name="description" content="…">`. Que sea una frase que invite a entrar, de unos 150 caracteres. Y que cada página tenga **su propio** título y descripción.' },
        { type: 'code', code: '<title>Rutas en moto por Asturias · Moto Club</title>\n<meta name="description" content="Cada sábado salimos a recorrer las carreteras de montaña de Asturias. Rutas para todos los niveles, con paradas para comer.">' },
        {
          type: 'check', id: 'html-q-title-desc', concept: 'html-head-pro', mode: 'choice',
          question: '¿Cuál es el mejor `<title>` para la página de rutas de un club?',
          options: [
            { text: '«Rutas en moto por Asturias · Moto Club»', correct: true },
            { text: '«Inicio»', why: 'No dice nada: hay millones de páginas llamadas «Inicio».' },
            { text: '«Moto Club Moto Club rutas motos moto Asturias»', why: 'Repetir palabras no ayuda: los buscadores lo penalizan y las personas no lo entienden.' },
          ],
        },
      ],
    },
    {
      id: 'enlazar', title: 'Icono, CSS y JavaScript', concepts: ['html-head-pro'],
      blocks: [
        { type: 'p', text: 'El elemento `<link>` enlaza **otros archivos** con la página. Con `rel="icon"`, el icono de la pestaña (el *favicon*); con `rel="stylesheet"`, una hoja de estilos (el curso de CSS). Y `<script src="…">` carga un programa de JavaScript (el curso de JS); con `defer`, espera a que la página esté leída antes de ejecutarse, así que puede ir en el `head` sin frenar nada.' },
        { type: 'code', run: true, code: '<!DOCTYPE html>\n<html lang="es">\n  <head>\n    <meta charset="utf-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1">\n    <title>Rutas · Moto Club</title>\n    <meta name="description" content="Rutas en moto cada sábado.">\n    <link rel="icon" href="favicon.png">\n    <link rel="stylesheet" href="estilos.css">\n    <script src="app.js" defer></script>\n  </head>\n  <body>\n    <h1>Rutas</h1>\n  </body>\n</html>' },
        { type: 'p', text: 'La vista previa no cambia (los archivos no existen aquí), pero así es el `head` de casi cualquier web. Fíjate: `<link>` es **vacío** (sin cierre) y `<script>` **sí** se cierra, aunque esté vacío.' },
        {
          type: 'check', id: 'html-q-defer', concept: 'html-head-pro', mode: 'choice',
          question: '¿Para qué sirve `defer` en `<script src="app.js" defer>`?',
          options: [
            { text: 'Para que el programa espere a que se haya leído toda la página', correct: true },
            { text: 'Para que el programa no se ejecute nunca', why: 'Se ejecuta, pero más tarde: cuando la página ya está lista.' },
            { text: 'Para que se descargue más rápido', why: 'No cambia la velocidad de descarga; cambia **cuándo** se ejecuta.' },
          ],
        },
      ],
    },
    {
      id: 'compartir', title: 'La tarjeta al compartir', concepts: ['html-head-pro'],
      blocks: [
        { type: 'p', text: 'Cuando compartes un enlace en WhatsApp o en una red social, aparece una **tarjeta** con imagen, título y descripción. Sale de las etiquetas **Open Graph**, que son `meta` con `property` en vez de `name`:' },
        { type: 'code', code: '<meta property="og:title" content="Rutas en moto por Asturias">\n<meta property="og:description" content="Cada sábado, rutas para todos los niveles.">\n<meta property="og:image" content="https://motoclub.es/img/portada.jpg">\n<meta property="og:url" content="https://motoclub.es/rutas.html">' },
        { type: 'callout', tone: 'info', title: 'Rutas completas', text: 'En `og:image` y `og:url`, la dirección debe ser **absoluta** (con `https://`): la lee otra web, que no sabe dónde está tu página.' },
      ],
    },
    { id: 'a1', activity: 'html-head-order' },
    { id: 'a2', activity: 'html-head-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Un `<title>` y una `<meta name="description">` propios en cada página.',
    '`<link rel="icon">` (favicon) y `<link rel="stylesheet">` (CSS); `<link>` no se cierra.',
    '`<script src="…" defer></script>`: JavaScript que espera a la página.',
    'Open Graph (`og:title`, `og:description`, `og:image`) para la tarjeta al compartir.',
  ],
};

export const LESSONS_M7B = [L_HEAD_PRO];

// ===================================================================== actividades
const T = 'Publicar';

export const ACTIVITIES_M7B = {
  'html-head-order': {
    id: 'html-head-order', type: 'order', kindLabel: 'Ordena los pasos', topic: T,
    title: 'Un head en orden', difficulty: 2, xp: 15, concepts: ['html-head-pro', 'html-head'],
    statement: 'Ordena el `head`. La regla: primero lo que el navegador necesita **antes de leer nada más** (el juego de caracteres y el viewport), después lo que describe la página y al final lo que enlaza otros archivos.',
    stages: [{
      title: 'Ordena el contenido del head',
      code: true,
      items: [
        { id: 'h1', text: '<head>', after: [] },
        { id: 'h2', text: '<meta charset="utf-8">', after: ['h1'], why: 'El juego de caracteres va lo primero: el navegador lo necesita para leer bien todo lo demás (las tildes del título, por ejemplo).' },
        { id: 'h3', text: '<meta name="viewport" content="width=device-width, initial-scale=1">', after: ['h2'], why: 'El viewport va justo después: afecta a cómo se dibuja toda la página.' },
        { id: 'h4', text: '<title>Rutas · Moto Club</title>', after: ['h3'], why: 'Después, lo que describe la página: título…' },
        { id: 'h5', text: '<meta name="description" content="Rutas en moto cada sábado.">', after: ['h4'], why: '…y descripción.' },
        { id: 'h6', text: '<link rel="stylesheet" href="estilos.css">', after: ['h5'], why: 'Al final, los archivos enlazados: la hoja de estilos…' },
        { id: 'h7', text: '<script src="app.js" defer></script>', after: ['h6'], why: '…y el programa, que con `defer` espera a la página.' },
        { id: 'h8', text: '</head>', after: ['h7'], why: 'Se cierra el `head` cuando ya está todo dentro.' },
      ],
      success: 'charset y viewport primero, después la descripción de la página y al final los archivos enlazados.',
    }],
  },
  'html-head-build': {
    id: 'html-head-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'El head de la web del club', difficulty: 3, xp: 35, concepts: ['html-head-pro', 'html-documento'],
    statement: 'Escribe el documento completo de la página de rutas del club, con un `head` listo para publicar:\n\n- `charset`, `viewport` y un `title` que incluya **Rutas**;\n- una descripción (`meta name="description"`) de al menos una frase;\n- el favicon `favicon.png`, la hoja `estilos.css` y el programa `app.js` con `defer`;\n- las etiquetas Open Graph `og:title` y `og:image` (con una dirección que empiece por `https://`);\n- en el `body`, un `h1` **Rutas**.',
    starter: '',
    spec: {
      dom: [
        { label: 'Documento completo', doctype: true, msg: 'Empieza con el esqueleto completo (`<!DOCTYPE html>`…).' },
        { label: 'charset y viewport', selector: 'head meta[charset], head meta[name="viewport"]', min: 2, msg: 'Faltan `<meta charset="utf-8">` o el viewport.' },
        { label: 'Título', selector: 'head title', textIncludes: 'Rutas', msg: 'El `title` debe incluir «Rutas».' },
        { label: 'Descripción', selector: 'head meta[name="description"]', attr: 'content', msg: 'Añade `<meta name="description" content="…">` con una frase.' },
        { label: 'Favicon', selector: 'head link[rel="icon"][href="favicon.png"]', msg: '`<link rel="icon" href="favicon.png">`.' },
        { label: 'Hoja de estilos', selector: 'head link[rel="stylesheet"][href="estilos.css"]', msg: '`<link rel="stylesheet" href="estilos.css">`.' },
        { label: 'JavaScript con defer', selector: 'head script[src="app.js"][defer]', msg: '`<script src="app.js" defer></script>` en el `head`.' },
        { label: 'og:title', selector: 'head meta[property="og:title"]', attr: 'content', msg: 'Añade `<meta property="og:title" content="…">`.' },
        { label: 'og:image absoluta', selector: 'head meta[property="og:image"][content^="https://"]', msg: '`og:image` con una dirección completa que empiece por `https://`.' },
        { label: 'h1', selector: 'body h1', text: 'Rutas', msg: 'En el `body`, el `h1` «Rutas».' },
      ],
      sinAvisos: true,
    },
    hints: [
      { level: 'Orientación', text: 'Parte del esqueleto del módulo 1 y ve añadiendo al `head` en el orden de la actividad anterior.' },
      { level: 'Razonamiento', text: 'Open Graph usa `property`, no `name`.' },
      { level: 'Pseudocódigo', text: 'head: charset, viewport, title, description, link icon, link stylesheet, script defer, og:title, og:image\nbody: h1', pre: true },
      { level: 'Ayuda técnica', text: 'El ejemplo de «Icono, CSS y JavaScript» tiene casi todo; añade las dos `meta property`.' },
    ],
    solution: { code: '<!DOCTYPE html>\n<html lang="es">\n  <head>\n    <meta charset="utf-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1">\n    <title>Rutas en moto · Moto Club</title>\n    <meta name="description" content="Cada sábado salimos a recorrer carreteras de montaña. Rutas para todos los niveles.">\n    <link rel="icon" href="favicon.png">\n    <link rel="stylesheet" href="estilos.css">\n    <script src="app.js" defer></script>\n    <meta property="og:title" content="Rutas en moto · Moto Club">\n    <meta property="og:image" content="https://motoclub.es/img/portada.jpg">\n  </head>\n  <body>\n    <h1>Rutas</h1>\n  </body>\n</html>', explanation: 'Un head completo: lo que necesita el navegador, lo que leen buscadores y redes, y los archivos de estilo y programa.' },
    wrongs: [{ code: '<!DOCTYPE html>\n<html lang="es">\n  <head>\n    <meta charset="utf-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1">\n    <title>Rutas · Moto Club</title>\n    <meta name="description" content="Rutas cada sábado.">\n    <link rel="icon" href="favicon.png">\n    <link rel="stylesheet" href="estilos.css">\n    <script src="app.js" defer></script>\n    <meta name="og:title" content="Rutas">\n    <meta name="og:image" content="https://motoclub.es/img/portada.jpg">\n  </head>\n  <body>\n    <h1>Rutas</h1>\n  </body>\n</html>', category: 'logica' }],
  },
};

export const REVIEW_M7B = [
  { id: 'html-r-description', concept: 'html-head-pro', mode: 'choice', question: '¿De dónde sale el texto gris bajo el título en un buscador?', options: [{ text: 'De `<meta name="description">`', correct: true }, { text: 'Del primer párrafo, siempre' }, { text: 'Del `<h1>`' }], explain: 'Si no la pones, el buscador se inventa un trozo de la página.' },
  { id: 'html-r-stylesheet', concept: 'html-head-pro', mode: 'text', question: 'Completa para enlazar una hoja de estilos: `<link rel="___" href="estilos.css">`', answer: 'stylesheet', explain: 'Y `rel="icon"` para el favicon.' },
  { id: 'html-r-og', concept: 'html-head-pro', mode: 'choice', question: 'Las etiquetas Open Graph llevan…', options: [{ text: '`property="og:…"`', correct: true }, { text: '`name="og:…"`' }], explain: 'Son `meta` con `property`.' },
];
