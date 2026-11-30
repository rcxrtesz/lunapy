// HTML · Módulo 4 · Estructura semántica y accesibilidad.
// MDN «Structuring documents» + reto «Structuring a page of content». Llega después de
// texto, enlaces e imágenes: ahora ya hay contenido de sobra que organizar en zonas.

export const CONCEPTS_M4 = {
  'html-semantica': { name: 'Zonas semánticas (header, nav, main, footer…)', short: 'Semántica' },
  'html-div-span': { name: 'div, span y los atributos class e id', short: 'div y span' },
};

// ===================================================================== 4.1
const L_ZONAS = {
  id: 'html-zonas', moduleId: 'html-m4', code: '4.1', title: 'Las zonas de una página', minutes: 30, bonusXp: 25,
  teaser: 'Casi todas las webs tienen la misma forma: cabecera, menú, contenido principal, barra lateral y pie. HTML tiene un elemento para cada zona.',
  celebration: 'Ya sabes dividir una página en zonas con significado, y por qué eso ayuda a quien usa un lector de pantalla.',
  objectives: ['Reconocer las zonas típicas de una página', 'Usar `header`, `nav`, `main`, `aside` y `footer`', 'Distinguir `article` de `section`'],
  prerequisites: ['Módulos 1–3'],
  steps: [
    {
      id: 'zonas', title: 'Una página, cinco zonas', concepts: ['html-semantica'],
      blocks: [
        { type: 'p', text: 'Fíjate en cualquier web: arriba, la **cabecera** con el logo; un **menú** de navegación; el **contenido principal**; a veces una **barra lateral**; y abajo, el **pie** con datos de contacto o legales.' },
        { type: 'code', code: '<header>  logo y título\n<nav>     menú de navegación\n<main>    contenido principal (uno por página)\n<aside>   contenido complementario\n<footer>  pie' },
        { type: 'code', run: true, code: '<header>\n  <h1>Recetas de Luna</h1>\n</header>\n<nav>\n  <ul>\n    <li><a href="#">Inicio</a></li>\n    <li><a href="#">Postres</a></li>\n  </ul>\n</nav>\n<main>\n  <h2>Flan de huevo</h2>\n  <p>El postre de la abuela.</p>\n</main>\n<aside>\n  <p>¿Sabías que el flan viene de la antigua Roma?</p>\n</aside>\n<footer>\n  <p>© 2026 Recetas de Luna</p>\n</footer>' },
        { type: 'p', text: '¿Ves que no cambia **nada** en la vista previa? Estos elementos no tienen aspecto propio: el diseño se hará con CSS. Lo que aportan es **significado**.' },
        { type: 'callout', tone: 'info', title: '¿Para quién es ese significado?', text: 'Un lector de pantalla anuncia las zonas («navegación», «principal») y permite **saltar directamente** al contenido principal sin escuchar el menú en cada página. Los buscadores también saben qué parte es lo importante.' },
      ],
    },
    {
      id: 'reglas', title: 'Reglas de uso', concepts: ['html-semantica'],
      blocks: [
        {
          type: 'more', summary: 'Las reglas importantes', items: [
            '`<main>`: **uno solo** por página, con lo que es único de esa página (no el menú ni el pie, que se repiten).',
            '`<nav>`: para los **bloques principales** de navegación, no para cada enlace suelto.',
            '`<header>` y `<footer>` pueden ser de la página entera o de un `article` (la cabecera de una noticia, con su fecha).',
            '`<aside>`: contenido relacionado pero prescindible: una nota, enlaces relacionados, publicidad.',
          ],
        },
        {
          type: 'check', id: 'html-q-main', concept: 'html-semantica', mode: 'choice',
          question: '¿Dónde va el menú que se repite en todas las páginas de la web?',
          options: [
            { text: 'En `<nav>`, fuera de `<main>`', correct: true },
            { text: 'Dentro de `<main>`', why: '`main` es lo que es **único** de cada página; el menú se repite en todas.' },
            { text: 'En `<aside>`', why: '`aside` es contenido complementario; un menú es navegación.' },
          ],
        },
      ],
    },
    {
      id: 'article-section', title: '`article` y `section`', concepts: ['html-semantica'],
      blocks: [
        { type: 'p', text: '`<article>` es un contenido **independiente**: tendría sentido solo, fuera de la página (una noticia, una entrada de blog, un comentario, una receta). `<section>` agrupa una **parte temática** de algo más grande, normalmente con su título.' },
        { type: 'code', run: true, code: '<main>\n  <article>\n    <h2>Ruta por los Picos de Europa</h2>\n    <section>\n      <h3>Cómo llegar</h3>\n      <p>En coche hasta Fuente Dé.</p>\n    </section>\n    <section>\n      <h3>Qué llevar</h3>\n      <p>Agua, gorra y calzado de montaña.</p>\n    </section>\n  </article>\n</main>' },
        { type: 'p', text: 'Truco: si podrías publicarlo **tal cual en otra web** (o compartirlo por WhatsApp), es un `article`. Si es un capítulo de algo, `section`.' },
        {
          type: 'classify', id: 'html-q-article', concept: 'html-semantica', labels: ['article', 'section'],
          okText: 'Distingues bien article y section.', failText: 'Pregúntate: ¿tiene sentido solo, fuera de la página?',
          question: '¿Qué elemento le corresponde?',
          items: [
            { text: 'Una entrada de un blog', valid: true, why: 'Se entiende sola: `article`.' },
            { text: 'El apartado «Ingredientes» de una receta', valid: false, why: 'Es una parte de la receta: `section`.' },
            { text: 'Un comentario de un lector', valid: true, why: 'Es independiente: `article`.' },
            { text: 'El capítulo 2 de un manual', valid: false, why: 'Forma parte de algo mayor: `section`.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'html-sem-order' },
    { id: 'a2', activity: 'html-sem-fix' },
    { id: 'a3', activity: 'html-sem-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`header`, `nav`, `main`, `aside` y `footer` dividen la página en zonas con significado.',
    'No cambian el aspecto: ayudan a lectores de pantalla y buscadores.',
    'Un único `main`, con lo propio de esa página.',
    '`article`: contenido independiente. `section`: una parte temática con su título.',
  ],
};

// ===================================================================== 4.2
const L_DIV = {
  id: 'html-div-span', moduleId: 'html-m4', code: '4.2', title: 'div y span: cuándo sí y cuándo no', minutes: 20, bonusXp: 20,
  teaser: 'A veces necesitas agrupar cosas solo para darles estilo, sin que signifiquen nada. Para eso existen dos cajas genéricas.',
  celebration: 'Ya sabes cuándo usar una caja genérica y cuándo hay un elemento mejor, y cómo ponerles nombre con class e id.',
  objectives: ['Usar `div` (bloque) y `span` (en línea) solo cuando no hay un elemento con significado', 'Distinguir elementos de bloque y en línea', 'Nombrar elementos con `class` e `id`'],
  prerequisites: ['Lección 4.1'],
  steps: [
    {
      id: 'genericos', title: 'Las cajas sin significado', concepts: ['html-div-span'],
      blocks: [
        { type: 'p', text: '`<div>` es una caja genérica de **bloque**: empieza en una línea nueva y ocupa todo el ancho. `<span>` es una caja genérica **en línea**: va dentro del texto, sin cortar la línea. Ninguno de los dos significa nada.' },
        { type: 'code', run: true, code: '<div>Soy un div.</div>\n<div>Yo, otro: empiezo en una línea nueva.</div>\n<p>Esto es un párrafo con un <span>span</span> dentro, que no corta la línea.</p>' },
        { type: 'p', text: 'Lo mismo pasa con los elementos que ya conoces: `p`, `h1`, `ul`, `section`… son de **bloque**; `a`, `strong`, `em`, `img`, `code`… son **en línea**.' },
        { type: 'callout', tone: 'warn', title: 'El último recurso', text: 'Usa `div` y `span` solo cuando **ningún** elemento con significado encaja. Una página llena de `div` («divitis») es una página que el lector de pantalla no puede entender.' },
        {
          type: 'check', id: 'html-q-div', concept: 'html-div-span', mode: 'choice',
          question: 'Quieres agrupar el pie de la página (contacto y aviso legal). ¿Qué usas?',
          options: [
            { text: '`<footer>`', correct: true },
            { text: '`<div>`', why: 'Funcionaría, pero existe un elemento con significado para eso: `footer`.' },
            { text: '`<span>`', why: '`span` es en línea y además no significa nada.' },
          ],
        },
      ],
    },
    {
      id: 'class-id', title: 'Poner nombre: `class` e `id`', concepts: ['html-div-span'],
      blocks: [
        { type: 'p', text: 'Para que CSS (o JavaScript) encuentre un elemento, se le pone un nombre. `class` sirve para **grupos** (se puede repetir y un elemento puede tener varias clases separadas por espacios). `id` es **único** en la página (ya lo usaste para los enlaces internos).' },
        { type: 'code', run: true, code: '<p class="aviso">Hoy cerramos antes.</p>\n<p class="aviso importante">Mañana no hay clase.</p>\n<div id="carrito">Tu carrito está vacío.</div>' },
        { type: 'p', text: 'Ahora no cambian nada visible. En el curso de CSS verás que `.aviso` elige todos los de la clase aviso y `#carrito`, el elemento con ese id.' },
        { type: 'callout', tone: 'tip', title: 'Nombra por lo que es, no por cómo se ve', text: '`class="aviso"` sigue teniendo sentido si mañana el aviso pasa de rojo a naranja; `class="rojo"`, no.' },
      ],
    },
    { id: 'a1', activity: 'html-div-predict' },
    { id: 'a2', activity: 'html-div-fix' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`div` (bloque) y `span` (en línea) son cajas sin significado: último recurso.',
    'De bloque: empiezan en línea nueva (`p`, `h1`, `div`). En línea: van dentro del texto (`a`, `strong`, `span`).',
    '`class` agrupa (repetible, varias por elemento); `id` es único.',
    'Nombra por lo que es, no por cómo se ve.',
  ],
};

export const LESSONS_M4 = [L_ZONAS, L_DIV];

// ===================================================================== actividades
const T = 'Estructura';

export const ACTIVITIES_M4 = {
  'html-sem-order': {
    id: 'html-sem-order', type: 'order', kindLabel: 'Ordena los pasos', topic: T,
    title: 'De arriba abajo', difficulty: 1, xp: 15, concepts: ['html-semantica'],
    statement: 'Ordena las zonas como aparecen normalmente en una página, de arriba abajo.',
    stages: [{
      title: 'Ordena las zonas de la página',
      code: true,
      items: [
        { id: 'z1', text: '<header><h1>Mi web</h1></header>', after: [] },
        { id: 'z2', text: '<nav><a href="#">Inicio</a></nav>', after: ['z1'], why: 'La navegación suele ir justo debajo de la cabecera (o dentro de ella).' },
        { id: 'z3', text: '<main><p>Contenido de esta página</p></main>', after: ['z2'], why: 'El contenido principal llega después de la cabecera y el menú.' },
        { id: 'z4', text: '<footer><p>© 2026</p></footer>', after: ['z3'], why: 'El pie es lo último de la página.' },
      ],
      success: 'Cabecera, navegación, contenido principal y pie: el orden en que lo lee un lector de pantalla y en que lo encuentras visualmente.',
    }],
  },
  'html-sem-fix': {
    id: 'html-sem-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: T,
    title: 'La página de los div', difficulty: 2, xp: 25, concepts: ['html-semantica'],
    statement: 'Esta página funciona, pero está hecha **solo con `div`**: un lector de pantalla no sabe dónde está el menú ni el contenido. Cambia cada `div` por el elemento semántico que le corresponde (fíjate en su `class`).',
    starter: '<div class="cabecera">\n  <h1>Club de ajedrez</h1>\n</div>\n<div class="menu">\n  <a href="#">Inicio</a> · <a href="#">Torneos</a>\n</div>\n<div class="principal">\n  <h2>Próximo torneo</h2>\n  <p>El sábado a las 10:00.</p>\n</div>\n<div class="pie">\n  <p>Contacto: club@ejemplo.com</p>\n</div>',
    spec: {
      dom: [
        { label: 'header', selector: 'header h1', text: 'Club de ajedrez', msg: 'La cabecera (con el `h1`) debe ser un `<header>`.' },
        { label: 'nav', selector: 'nav a', min: 2, msg: 'El menú debe ser un `<nav>`.' },
        { label: 'main', selector: 'main h2', text: 'Próximo torneo', msg: 'El contenido principal debe ir en `<main>`.' },
        { label: 'footer', selector: 'footer p', msg: 'El pie debe ser un `<footer>`.' },
        { label: 'Sin div', selector: 'div', min: 0, max: 0, msg: 'No debería quedar ningún `<div>`: todos tienen un elemento con significado mejor.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Las clases te dicen qué es cada zona: cabecera, menú, principal, pie.' },
      { level: 'Razonamiento', text: 'Recuerda cambiar también la etiqueta de cierre de cada uno.' },
      { level: 'Pseudocódigo', text: 'cabecera → header\nmenu → nav\nprincipal → main\npie → footer', pre: true },
      { level: 'Ayuda técnica', text: '`<header class="cabecera">…</header>` (la clase puede quedarse o quitarse).' },
    ],
    solution: { code: '<header>\n  <h1>Club de ajedrez</h1>\n</header>\n<nav>\n  <a href="#">Inicio</a> · <a href="#">Torneos</a>\n</nav>\n<main>\n  <h2>Próximo torneo</h2>\n  <p>El sábado a las 10:00.</p>\n</main>\n<footer>\n  <p>Contacto: club@ejemplo.com</p>\n</footer>', explanation: 'Cada zona con su elemento: se ve igual, pero ahora la estructura tiene significado.' },
    wrongs: [{ code: '<header>\n  <h1>Club de ajedrez</h1>\n</header>\n<div class="menu">\n  <a href="#">Inicio</a> · <a href="#">Torneos</a>\n</div>\n<main>\n  <h2>Próximo torneo</h2>\n  <p>El sábado a las 10:00.</p>\n</main>\n<footer>\n  <p>Contacto</p>\n</footer>', category: 'logica' }],
  },
  'html-sem-build': {
    id: 'html-sem-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'La entrada del blog', difficulty: 3, xp: 30, concepts: ['html-semantica'],
    statement: 'Escribe la estructura de una página de blog:\n\n- `header` con el `h1` **Blog de viajes**;\n- `nav` con una lista de dos enlaces;\n- `main` con un `article` que tenga su `h2` y **dos** `section`, cada una con su `h3` y un párrafo;\n- `footer` con un párrafo.',
    starter: '',
    spec: {
      dom: [
        { label: 'header > h1', selector: 'header h1', text: 'Blog de viajes', msg: 'Falta el `<header>` con el `h1` «Blog de viajes».' },
        { label: 'nav con lista de 2 enlaces', selector: 'nav li a', min: 2, msg: 'El `<nav>` lleva una lista con dos enlaces.' },
        { label: 'Un único main', selector: 'main', min: 1, max: 1, msg: 'Tiene que haber un `<main>` (solo uno).' },
        { label: 'article con h2 dentro de main', selector: 'main article h2', msg: 'Dentro de `main`, un `<article>` con su `<h2>`.' },
        { label: 'Dos section con h3', selector: 'article section h3', min: 2, max: 2, msg: 'El artículo tiene dos `<section>`, cada una con su `<h3>`.' },
        { label: 'Párrafos en las secciones', selector: 'article section p', min: 2, msg: 'Cada sección lleva un párrafo.' },
        { label: 'footer', selector: 'footer p', msg: 'Falta el `<footer>` con un párrafo.' },
        { label: 'nav y footer fuera de main', selector: 'main nav, main footer, main header', min: 0, max: 0, msg: 'La cabecera, el menú y el pie de la página van **fuera** de `main`.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Dibuja primero las cajas: cuatro zonas, y dentro de `main`, el artículo con sus secciones.' },
      { level: 'Razonamiento', text: 'Lo que se repite en todas las páginas (cabecera, menú, pie) va fuera de `main`.' },
      { level: 'Pseudocódigo', text: 'header > h1\nnav > ul > li > a (×2)\nmain > article > h2, section(h3, p) ×2\nfooter > p', pre: true },
      { level: 'Ayuda técnica', text: 'Escribe las cuatro cajas vacías y rellénalas una a una; usa Paso a paso para comprobar el árbol.' },
    ],
    solution: { code: '<header>\n  <h1>Blog de viajes</h1>\n</header>\n<nav>\n  <ul>\n    <li><a href="#">Inicio</a></li>\n    <li><a href="#">Destinos</a></li>\n  </ul>\n</nav>\n<main>\n  <article>\n    <h2>Una semana en Lisboa</h2>\n    <section>\n      <h3>Dónde dormir</h3>\n      <p>En el barrio de Alfama.</p>\n    </section>\n    <section>\n      <h3>Qué comer</h3>\n      <p>Pastéis de nata, sin duda.</p>\n    </section>\n  </article>\n</main>\n<footer>\n  <p>© 2026 Blog de viajes</p>\n</footer>', explanation: 'Zonas de la página fuera de `main`; dentro, un artículo dividido en secciones con sus títulos.' },
    wrongs: [{ code: '<header><h1>Blog de viajes</h1></header>\n<main>\n<nav><ul><li><a href="#">a</a></li><li><a href="#">b</a></li></ul></nav>\n<article><h2>X</h2><section><h3>a</h3><p>a</p></section><section><h3>b</h3><p>b</p></section></article>\n</main>\n<footer><p>c</p></footer>', category: 'logica' }],
  },
  'html-div-predict': {
    id: 'html-div-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: T,
    title: '¿Cuántas líneas?', difficulty: 2, xp: 10, concepts: ['html-div-span'],
    prompt: 'Sin CSS, ¿en cuántas líneas se verá este código (si hay espacio de sobra a lo ancho)?',
    code: '<span>Uno</span>\n<span>Dos</span>\n<div>Tres</div>\n<span>Cuatro</span>\n<strong>Cinco</strong>',
    options: [
      { text: 'En 3 líneas: «Uno Dos» · «Tres» · «Cuatro Cinco»', correct: true },
      { text: 'En 5 líneas, una por elemento', concept: 'html-div-span', why: '`span` y `strong` son en línea: se colocan uno al lado del otro.' },
      { text: 'En 1 línea', concept: 'html-div-span', why: '`div` es de bloque: empieza en una línea nueva y obliga a lo siguiente a bajar.' },
    ],
    explain: ['«Uno» y «Dos» son en línea: comparten línea.', '`<div>` es de bloque: ocupa su propia línea.', '«Cuatro» y «Cinco» vuelven a ser en línea: comparten la línea siguiente.'],
  },
  'html-div-fix': {
    id: 'html-div-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: T,
    title: 'Nombres repetidos', difficulty: 2, xp: 20, concepts: ['html-div-span'],
    statement: 'Hay dos avisos que usan `id="aviso"`, y un `id` no se puede repetir. Además, una palabra importante está marcada con un `span` sin significado. Corrige las dos cosas: usa una **clase** `aviso` para los avisos y el elemento adecuado para «cerrado».',
    starter: '<p id="aviso">La biblioteca abre a las 9:00.</p>\n<p id="aviso">El domingo está <span>cerrado</span>.</p>',
    spec: {
      dom: [
        { label: 'Dos avisos con class="aviso"', selector: 'p.aviso', min: 2, max: 2, msg: 'Los dos párrafos deben llevar `class="aviso"`.' },
        { label: 'Sin id repetido', selector: '#aviso', min: 0, max: 1, msg: 'Un `id` solo puede aparecer una vez: usa la clase.' },
        { label: '«cerrado» importante', selector: 'p strong', text: 'cerrado', msg: '«cerrado» es una información importante: `<strong>`.' },
        { label: 'Sin span', selector: 'span', min: 0, max: 0, msg: 'Ya no hace falta el `span`.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Dos problemas: un nombre que se repite y una caja sin significado.' },
      { level: 'Razonamiento', text: '¿Qué atributo sirve para grupos? ¿Qué elemento marca algo importante?' },
      { level: 'Pseudocódigo', text: 'id="aviso" → class="aviso"\n<span> → <strong>', pre: true },
      { level: 'Ayuda técnica', text: '`<p class="aviso">El domingo está <strong>cerrado</strong>.</p>`' },
    ],
    solution: { code: '<p class="aviso">La biblioteca abre a las 9:00.</p>\n<p class="aviso">El domingo está <strong>cerrado</strong>.</p>', explanation: '`class` se puede repetir; `strong` da significado a lo importante.' },
  },
  'html-reto-estructura': {
    id: 'html-reto-estructura', type: 'code', variant: 'build', kindLabel: 'Reto del módulo', topic: T,
    title: 'Estructura una página de contenido', difficulty: 3, xp: 50, concepts: ['html-semantica', 'html-div-span', 'html-imagenes', 'html-enlaces'],
    unlock: { any: ['html-sem-build', 'html-sem-fix', 'html-div-fix'], count: 2, text: 'Supera al menos 2 actividades del módulo 4' },
    statement: 'Una web de observación de aves te pasa su contenido sin marcar. Escribe el documento completo con:\n\n- `header` con el `h1` **Aves de la Albufera** y, dentro, un `nav` con tres enlaces (Inicio, Especies, Contacto);\n- `main` con un `h2` **Especies del mes** y dos `article`, cada uno con su `h3`, una imagen accesible y un párrafo;\n- un `aside` (fuera de `main`) con un consejo para observar aves;\n- `footer` con un enlace `mailto:`.',
    starter: '',
    spec: {
      dom: [
        { label: 'Documento completo', doctype: true, msg: 'Empieza por el esqueleto completo.' },
        { label: 'header con h1 y nav', selector: 'header h1 ~ nav, header nav', msg: 'El `<header>` lleva el `h1` y, dentro, el `<nav>`.' },
        { label: 'h1', selector: 'header h1', text: 'Aves de la Albufera', msg: 'El `h1` debe ser «Aves de la Albufera».' },
        { label: 'nav con 3 enlaces', selector: 'nav a', min: 3, msg: 'El `nav` tiene tres enlaces.' },
        { label: 'main con h2', selector: 'main > h2', text: 'Especies del mes', msg: 'Dentro de `main`, el `h2` «Especies del mes».' },
        { label: 'Dos article con h3', selector: 'main article h3', min: 2, max: 2, msg: 'Dos `<article>` dentro de `main`, cada uno con su `h3`.' },
        { label: 'Imágenes accesibles', selector: 'main article img[alt]:not([alt=""])', min: 2, msg: 'Cada artículo lleva una imagen con `alt` descriptivo.' },
        { label: 'aside fuera de main', selector: 'body > aside, body aside:not(main aside)', msg: 'El `<aside>` va fuera de `main`.' },
        { label: 'footer con mailto', selector: 'footer a[href^="mailto:"]', msg: 'El `<footer>` lleva un enlace `mailto:`.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Esqueleto → zonas (header, main, aside, footer) → contenido de cada una.' },
      { level: 'Razonamiento', text: '¿Por qué el `nav` puede ir dentro del `header`? Porque forma parte de la cabecera de la página.' },
      { level: 'Pseudocódigo', text: 'header: h1, nav(3 a)\nmain: h2, article(h3, img, p) ×2\naside: p\nfooter: a mailto', pre: true },
      { level: 'Ayuda técnica', text: 'Comprueba el árbol con Paso a paso: `aside` y `footer` deben ser hermanos de `main`.' },
    ],
    solution: {
      code: '<!DOCTYPE html>\n<html lang="es">\n  <head>\n    <meta charset="utf-8">\n    <title>Aves de la Albufera</title>\n  </head>\n  <body>\n    <header>\n      <h1>Aves de la Albufera</h1>\n      <nav>\n        <ul>\n          <li><a href="#">Inicio</a></li>\n          <li><a href="#">Especies</a></li>\n          <li><a href="#">Contacto</a></li>\n        </ul>\n      </nav>\n    </header>\n    <main>\n      <h2>Especies del mes</h2>\n      <article>\n        <h3>Flamenco</h3>\n        <img src="flamenco.jpg" alt="Flamenco rosa sobre una pata en el agua" width="300" height="200">\n        <p>Se ve en invierno en las zonas poco profundas.</p>\n      </article>\n      <article>\n        <h3>Garza real</h3>\n        <img src="garza.jpg" alt="Garza gris esperando inmóvil en la orilla" width="300" height="200">\n        <p>Caza peces sin moverse durante minutos.</p>\n      </article>\n    </main>\n    <aside>\n      <p>Consejo: lleva prismáticos y habla en voz baja.</p>\n    </aside>\n    <footer>\n      <p><a href="mailto:aves@ejemplo.com">Escríbenos</a></p>\n    </footer>\n  </body>\n</html>',
      explanation: 'Zonas semánticas en el `body`, cada ficha de ave como `article` independiente y el consejo como contenido complementario.',
    },
  },
};

export const REVIEW_M4 = [
  { id: 'html-r-main', concept: 'html-semantica', mode: 'choice', question: '¿Cuántos `<main>` puede haber en una página?', options: [{ text: 'Uno', correct: true }, { text: 'Los que haga falta' }], explain: 'El contenido principal es único.' },
  { id: 'html-r-article', concept: 'html-semantica', mode: 'choice', question: 'Una noticia que podrías compartir sola:', options: [{ text: '`<article>`', correct: true }, { text: '`<section>`' }, { text: '`<aside>`' }], explain: 'Contenido independiente.' },
  { id: 'html-r-span', concept: 'html-div-span', mode: 'choice', question: '¿Cuál es en línea?', options: [{ text: '`<span>`', correct: true }, { text: '`<div>`' }, { text: '`<p>`' }], explain: '`span` no corta la línea.' },
  { id: 'html-r-class', concept: 'html-div-span', mode: 'choice', question: 'Para marcar varios elementos como «oferta», ¿class o id?', options: [{ text: '`class`', correct: true }, { text: '`id`' }], explain: 'El `id` es único.' },
];
