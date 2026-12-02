// HTML · Módulo 3 · Enlaces, imágenes y multimedia.
// Orden de MDN: Creating links → HTML images → Video and audio → Challenge (splash page).
// Se apoya en los atributos (1.2): href, src y alt son atributos.

export const CONCEPTS_M3 = {
  'html-enlaces': { name: 'Enlaces: href y texto del enlace', short: 'Enlaces' },
  'html-rutas': { name: 'Rutas absolutas, relativas y anclas', short: 'Rutas' },
  'html-imagenes': { name: 'Imágenes y texto alternativo', short: 'Imágenes' },
  'html-multimedia': { name: 'Audio y vídeo', short: 'Multimedia' },
};

// ===================================================================== 3.1
const L_ENLACES = {
  id: 'html-enlaces', moduleId: 'html-m3', code: '3.1', title: 'Enlaces y rutas', minutes: 30, bonusXp: 25,
  teaser: 'Los enlaces son lo que convierte un montón de páginas en una «web». Hoy aprenderás a escribirlos bien y a decirle al navegador a dónde ir.',
  celebration: 'Ya sabes enlazar a otras webs, a otras páginas de la tuya y a un punto concreto de la misma página.',
  objectives: ['Escribir enlaces con `<a href>`', 'Distinguir rutas absolutas y relativas', 'Enlazar a una sección con `id` y `#`', 'Escribir textos de enlace claros'],
  prerequisites: ['Módulos 1 y 2'],
  steps: [
    {
      id: 'a-href', title: 'El elemento `<a>`', concepts: ['html-enlaces'],
      blocks: [
        { type: 'p', text: 'Un enlace se hace con `<a>` (de *anchor*, ancla). El atributo `href` dice **a dónde** lleva y el contenido es el **texto** en el que se hace clic.' },
        { type: 'code', run: true, code: '<p>Consulta la <a href="https://developer.mozilla.org/es/">documentación de MDN</a>.</p>' },
        { type: 'p', text: 'Un enlace puede ir dentro de un párrafo, de un elemento de lista, de un título… e incluso rodear una imagen.' },
        {
          type: 'more', summary: 'Abrir en otra pestaña (y por qué no siempre conviene)', items: [
            '`target="_blank"` abre el enlace en una pestaña nueva.',
            'Úsalo con moderación: quien navega pierde el botón «Atrás». Para enlaces de la propia web, casi nunca.',
            'Si lo usas con una web externa, añade `rel="noopener"` por seguridad.',
          ],
        },
        {
          type: 'check', id: 'html-q-href', concept: 'html-enlaces', mode: 'choice',
          question: 'En `<a href="contacto.html">Escríbenos</a>`, ¿qué ve la persona en la página?',
          options: [
            { text: '«Escríbenos», y al pulsarlo va a contacto.html', correct: true },
            { text: '«contacto.html»', why: 'El `href` no se ve: es el destino. Lo que se ve es el contenido del elemento.' },
            { text: 'Las dos cosas', why: 'Solo se ve el contenido; el destino aparece, como mucho, en la barra de estado al pasar el ratón.' },
          ],
        },
      ],
    },
    {
      id: 'rutas', title: 'Rutas absolutas y relativas', concepts: ['html-rutas'],
      blocks: [
        { type: 'p', text: 'Una ruta **absoluta** es la dirección completa, con `https://`: sirve para ir a **otra web**. Una ruta **relativa** se escribe desde el archivo en el que estás: sirve para ir a **otra página de tu web**.' },
        { type: 'code', code: 'mi-web/\n├── index.html\n├── contacto.html\n└── blog/\n    ├── viaje.html\n    └── fotos/\n        └── playa.jpg', caption: 'Una web pequeña: carpetas y archivos' },
        {
          type: 'more', summary: 'Las tres rutas relativas que necesitas', items: [
            'Mismo nivel: desde `index.html` a `contacto.html` → `href="contacto.html"`.',
            'Entrar en una carpeta: desde `index.html` a `viaje.html` → `href="blog/viaje.html"`.',
            'Salir de una carpeta: desde `blog/viaje.html` a `index.html` → `href="../index.html"` (`..` = «la carpeta de arriba»).',
          ],
        },
        { type: 'callout', tone: 'tip', title: '¿Por qué no usar siempre rutas absolutas?', text: 'Las relativas siguen funcionando si cambias de dominio o pruebas la web en tu ordenador. Además son más cortas.' },
        {
          type: 'check', id: 'html-q-ruta', concept: 'html-rutas', mode: 'choice',
          question: 'Estás en `blog/viaje.html` y quieres enlazar `contacto.html` (en la carpeta de arriba). ¿Qué `href`?',
          options: [
            { text: '`../contacto.html`', correct: true },
            { text: '`contacto.html`', why: 'Eso buscaría `blog/contacto.html`, que no existe: hay que subir un nivel.' },
            { text: '`blog/contacto.html`', why: 'Ya estás dentro de `blog`: eso buscaría `blog/blog/contacto.html`.' },
          ],
        },
      ],
    },
    {
      id: 'anclas', title: 'Enlaces dentro de la misma página', concepts: ['html-rutas'],
      blocks: [
        { type: 'p', text: 'Para saltar a una parte de la página, dale un `id` (un nombre único) al elemento de destino y enlázalo con `#` delante: `href="#nombre"`.' },
        { type: 'code', run: true, code: '<p><a href="#postres">Ir a los postres</a></p>\n<h2>Primeros</h2>\n<p>Lentejas, ensalada…</p>\n<p>(Imagina mucho texto aquí.)</p>\n<h2 id="postres">Postres</h2>\n<p>Flan, natillas…</p>' },
        { type: 'callout', tone: 'warn', title: 'Un id, un elemento', text: 'El valor de un `id` no se puede repetir en la misma página y no lleva espacios.' },
      ],
    },
    {
      id: 'texto', title: 'Un buen texto de enlace', concepts: ['html-enlaces'],
      blocks: [
        { type: 'p', text: 'Mucha gente (y los lectores de pantalla) recorre los enlaces de una página **sin leer lo de alrededor**. Por eso el texto del enlace tiene que tener sentido por sí solo.' },
        {
          type: 'classify', id: 'html-q-texto-enlace', concept: 'html-enlaces', labels: ['Claro', 'Poco claro'],
          okText: 'Escribes enlaces accesibles.', failText: 'Pregúntate: si solo leo el enlace, ¿sé a dónde lleva?',
          question: '¿El texto del enlace se entiende por sí solo?',
          items: [
            { text: 'Haz clic aquí', valid: false, why: '¿Aquí dónde? Fuera de la frase no dice nada.' },
            { text: 'Descarga el horario (PDF, 200 KB)', valid: true, why: 'Dice qué es, el formato y el tamaño.' },
            { text: 'https://www.ejemplo.com/a/b?x=1', valid: false, why: 'Una dirección larga es difícil de leer y de escuchar.' },
            { text: 'Normas de la biblioteca', valid: true, why: 'Describe el destino.' },
            { text: 'Más', valid: false, why: '¿Más qué?' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'html-enl-complete' },
    { id: 'a2', activity: 'html-enl-fix' },
    { id: 'a3', activity: 'html-enl-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`<a href="destino">texto</a>`: el `href` no se ve; el texto, sí.',
    'Ruta absoluta (`https://…`) para otras webs; relativa para tu web: `archivo.html`, `carpeta/archivo.html`, `../archivo.html`.',
    '`href="#id"` salta a un elemento con ese `id` en la misma página.',
    'El texto del enlace debe entenderse por sí solo: nada de «haz clic aquí».',
  ],
};

// ===================================================================== 3.2
const L_IMAGENES = {
  id: 'html-imagenes', moduleId: 'html-m3', code: '3.2', title: 'Imágenes y texto alternativo', minutes: 25, bonusXp: 25,
  teaser: 'Una imagen vale más que mil palabras… salvo para quien no puede verla. Hoy aprenderás a insertar imágenes y a describirlas bien.',
  celebration: 'Ya sabes insertar imágenes accesibles y añadirles un pie de foto.',
  objectives: ['Insertar imágenes con `<img src alt>`', 'Escribir un buen texto alternativo (y saber cuándo dejarlo vacío)', 'Indicar el tamaño con `width` y `height`', 'Agrupar imagen y pie con `<figure>`'],
  prerequisites: ['Lección 3.1'],
  steps: [
    {
      id: 'img', title: 'El elemento `<img>`', concepts: ['html-imagenes'],
      blocks: [
        { type: 'p', text: '`<img>` es un elemento **vacío** (no se cierra). Necesita dos atributos: `src`, la ruta de la imagen (absoluta o relativa, como en los enlaces), y `alt`, el texto alternativo.' },
        { type: 'code', run: true, code: '<img src="gato.jpg" alt="Un gato naranja durmiendo al sol en una ventana">\n<p>(Esta imagen no existe aquí: por eso ves su texto alternativo.)</p>' },
        { type: 'p', text: 'El `alt` se usa cuando la imagen no se puede ver: lo leen los **lectores de pantalla**, aparece si la imagen **no carga** y lo usan los **buscadores**.' },
        {
          type: 'more', summary: 'width y height', items: [
            '`width="300" height="200"` (en píxeles, sin «px») indica el tamaño de la imagen.',
            'Aunque luego cambies el tamaño con CSS, ponlos: el navegador reserva el hueco y la página no «salta» mientras la imagen carga.',
          ],
        },
      ],
    },
    {
      id: 'alt', title: 'Escribir un buen `alt`', concepts: ['html-imagenes'],
      blocks: [
        { type: 'p', text: 'Pregúntate: **¿qué información da esta imagen aquí?** El `alt` debe transmitir eso, no describir cada píxel. No empieces por «imagen de»: el lector de pantalla ya dice que es una imagen.' },
        { type: 'p', text: 'Si la imagen es **decorativa** (un adorno que no aporta información), escribe `alt=""` vacío: así el lector de pantalla la salta. Pero no quites el atributo: sin `alt`, algunos lectores leen el nombre del archivo.' },
        {
          type: 'classify', id: 'html-q-alt', concept: 'html-imagenes', labels: ['Buen alt', 'Mejorable'],
          okText: 'Escribes textos alternativos útiles.', failText: 'Piensa en qué información da la imagen en ese contexto.',
          question: 'En una tienda de bicis, la foto del producto «Bici urbana Azul 26»…',
          items: [
            { text: 'alt="Bici urbana azul con cesta delantera y guardabarros"', valid: true, why: 'Describe lo que importa para decidir la compra.' },
            { text: 'alt="imagen"', valid: false, why: 'No dice nada.' },
            { text: 'alt="IMG_2041.jpg"', valid: false, why: 'El nombre del archivo no informa.' },
            { text: 'alt="Imagen de una bici"', valid: false, why: '«Imagen de» sobra, y falta lo que la distingue.' },
          ],
        },
        {
          type: 'check', id: 'html-q-decorativa', concept: 'html-imagenes', mode: 'choice',
          question: 'Una línea de estrellitas que solo adorna el título. ¿Qué `alt`?',
          options: [
            { text: '`alt=""` (vacío)', correct: true },
            { text: 'Ninguno: se quita el atributo', why: 'Sin `alt`, algunos lectores leen el nombre del archivo. Vacío es la forma de decir «es decorativa».' },
            { text: '`alt="estrellitas decorativas"`', why: 'Obligaría a escuchar algo que no aporta nada.' },
          ],
        },
      ],
    },
    {
      id: 'figure', title: 'Imagen con pie de foto', concepts: ['html-imagenes'],
      blocks: [
        { type: 'p', text: '`<figure>` agrupa una imagen (o un gráfico, un trozo de código…) con su pie, `<figcaption>`. El pie se ve debajo y queda asociado a la imagen.' },
        { type: 'code', run: true, code: '<figure>\n  <img src="faro.jpg" alt="Faro blanco sobre un acantilado" width="300" height="200">\n  <figcaption>Faro de Cabo de Peñas, Asturias.</figcaption>\n</figure>' },
        { type: 'callout', tone: 'info', title: 'alt y figcaption no son lo mismo', text: 'El `alt` **sustituye** a la imagen cuando no se ve; el pie la **acompaña** siempre. No copies uno en el otro.' },
      ],
    },
    { id: 'a1', activity: 'html-img-fix' },
    { id: 'a2', activity: 'html-img-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`<img src="ruta" alt="descripción">`: vacío, sin cierre.',
    'El `alt` transmite la información de la imagen; sin «imagen de».',
    'Imágenes decorativas: `alt=""`, nunca sin el atributo.',
    '`width` y `height` evitan que la página salte al cargar.',
    '`<figure>` + `<figcaption>` para imagen con pie.',
  ],
};

// ===================================================================== 3.3
const L_MULTIMEDIA = {
  id: 'html-multimedia', moduleId: 'html-m3', code: '3.3', title: 'Audio y vídeo', minutes: 20, bonusXp: 20,
  teaser: 'Hoy cualquier web tiene vídeos o pódcast. HTML los inserta sin ningún complemento: basta con dos elementos.',
  celebration: 'Ya sabes insertar audio y vídeo con controles, varios formatos y subtítulos.',
  objectives: ['Insertar vídeo y audio con controles', 'Ofrecer varios formatos con `<source>`', 'Añadir subtítulos con `<track>`', 'Dar un contenido alternativo'],
  prerequisites: ['Lección 3.2'],
  steps: [
    {
      id: 'video', title: '`<video>` y `<audio>`', concepts: ['html-multimedia'],
      blocks: [
        { type: 'p', text: '`<video>` y `<audio>` funcionan igual. El atributo **booleano** `controls` (¿recuerdas los booleanos de 1.2?) muestra los botones de reproducir, volumen, etc. Sin él, no hay forma de darle al *play*.' },
        { type: 'code', run: true, code: '<video src="paseo.mp4" controls width="320">\n  Tu navegador no puede reproducir este vídeo.\n  <a href="paseo.mp4">Descárgalo aquí</a>.\n</video>\n<audio src="podcast.mp3" controls></audio>' },
        { type: 'p', text: 'El texto de dentro solo se ve si el navegador **no sabe** reproducir el elemento: es el contenido alternativo.' },
        {
          type: 'more', summary: 'Otros atributos', items: [
            '`autoplay`: empieza solo. Los navegadores lo bloquean si el vídeo tiene sonido; úsalo solo con `muted`.',
            '`loop`: vuelve a empezar al acabar.',
            '`muted`: empieza sin sonido.',
            '`poster="portada.jpg"`: imagen que se ve antes de reproducir.',
          ],
        },
      ],
    },
    {
      id: 'source-track', title: 'Varios formatos y subtítulos', concepts: ['html-multimedia'],
      blocks: [
        { type: 'p', text: 'No todos los navegadores leen todos los formatos. Con varios `<source>`, el navegador usa **el primero que entienda**. El `type` le ahorra descargar los que no sabe leer.' },
        { type: 'code', code: '<video controls width="320">\n  <source src="paseo.webm" type="video/webm">\n  <source src="paseo.mp4" type="video/mp4">\n  <track kind="subtitles" src="paseo-es.vtt" srclang="es" label="Español">\n  Tu navegador no puede reproducir este vídeo.\n</video>' },
        { type: 'p', text: '`<track>` añade subtítulos (archivos `.vtt`). Son imprescindibles para personas sordas, y muy útiles para cualquiera que vea el vídeo sin sonido.' },
        {
          type: 'check', id: 'html-q-controls', concept: 'html-multimedia', mode: 'choice',
          question: 'Pones `<video src="clase.mp4"></video>` y aparece la primera imagen del vídeo, pero no hay forma de reproducirlo. ¿Qué falta?',
          options: [
            { text: 'El atributo `controls`', correct: true },
            { text: 'Un `<source>`', why: 'Con `src` ya basta para un único formato.' },
            { text: 'Cerrar el elemento', why: 'Está cerrado: `<video>` no es un elemento vacío.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'html-media-build' },
    { id: 'a2', activity: 'html-media-fix' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`<video>` y `<audio>` con `controls` para mostrar los botones.',
    'Varios `<source>` con su `type`: el navegador usa el primero que entiende.',
    '`<track kind="subtitles">` para subtítulos.',
    'El texto de dentro es el contenido alternativo.',
  ],
};

export const LESSONS_M3 = [L_ENLACES, L_IMAGENES, L_MULTIMEDIA];

// ===================================================================== actividades
const T = 'Enlaces y multimedia';

export const ACTIVITIES_M3 = {
  // ---- 3.1
  'html-enl-complete': {
    id: 'html-enl-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: T,
    title: 'El menú del blog', difficulty: 2, xp: 15, concepts: ['html-rutas'],
    statement: 'Este código está en `blog/viaje.html` (mira el árbol de carpetas de la lección). Completa los `___`:\n\n- «Inicio» debe llevar a `index.html` (en la carpeta de arriba);\n- «Fotos de la playa» a `blog/fotos/playa.jpg`;\n- «MDN» a `https://developer.mozilla.org/`.',
    starter: '<ul>\n  <li><a href="___">Inicio</a></li>\n  <li><a href="___">Fotos de la playa</a></li>\n  <li><a href="___">MDN</a></li>\n</ul>',
    spec: {
      blanks: true,
      dom: [
        { label: 'Inicio → ../index.html', selector: 'li:nth-child(1) a', attr: 'href', attrValue: '../index.html', msg: 'Desde `blog/` hay que subir un nivel: `../index.html`.' },
        { label: 'Fotos → fotos/playa.jpg', selector: 'li:nth-child(2) a', attr: 'href', attrValue: 'fotos/playa.jpg', msg: 'Ya estás en `blog/`: solo hay que entrar en `fotos/`: `fotos/playa.jpg`.' },
        { label: 'MDN → ruta absoluta', selector: 'li:nth-child(3) a', attr: 'href', attrValue: 'https://developer.mozilla.org/', msg: 'Para otra web, la ruta absoluta completa: `https://developer.mozilla.org/`.' },
      ],
      misconceptions: [{ selector: 'a[href="blog/fotos/playa.jpg"]', title: 'Ya estás dentro de blog', msg: 'Las rutas relativas se escriben **desde** el archivo actual, que ya está en `blog/`. `blog/fotos/…` buscaría `blog/blog/fotos/…`.' }],
    },
    hints: [
      { level: 'Orientación', text: 'Sitúate en `blog/viaje.html`. Para cada destino: ¿hay que subir, bajar o es otra web?' },
      { level: 'Razonamiento', text: '`..` sube un nivel. Para entrar en una carpeta se escribe su nombre y `/`.' },
      { level: 'Pseudocódigo', text: 'subir → ../index.html\nbajar → fotos/playa.jpg\notra web → https://…', pre: true },
      { level: 'Ayuda técnica', text: '`../index.html`, `fotos/playa.jpg` y `https://developer.mozilla.org/`.' },
    ],
    solution: { code: '<ul>\n  <li><a href="../index.html">Inicio</a></li>\n  <li><a href="fotos/playa.jpg">Fotos de la playa</a></li>\n  <li><a href="https://developer.mozilla.org/">MDN</a></li>\n</ul>', explanation: 'Rutas relativas desde `blog/` para tu web y absoluta para la externa.' },
    wrongs: [
      { code: '<ul>\n  <li><a href="index.html">Inicio</a></li>\n  <li><a href="fotos/playa.jpg">Fotos de la playa</a></li>\n  <li><a href="https://developer.mozilla.org/">MDN</a></li>\n</ul>', category: 'logica' },
      { code: '<ul>\n  <li><a href="../index.html">Inicio</a></li>\n  <li><a href="blog/fotos/playa.jpg">Fotos de la playa</a></li>\n  <li><a href="https://developer.mozilla.org/">MDN</a></li>\n</ul>', category: 'comprension' },
    ],
  },
  'html-enl-fix': {
    id: 'html-enl-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: T,
    title: 'El índice que no salta', difficulty: 2, xp: 20, concepts: ['html-rutas'],
    statement: 'El índice debería saltar a cada sección, pero ningún enlace funciona. Hay **dos** errores: uno en los enlaces y otro en los destinos. Corrígelos sin cambiar los textos.',
    starter: '<ul>\n  <li><a href="normas">Normas</a></li>\n  <li><a href="horario">Horario</a></li>\n</ul>\n<h2 id="normas">Normas</h2>\n<p>Silencio en la sala.</p>\n<h2 id="Hora rio">Horario</h2>\n<p>De 9:00 a 20:00.</p>',
    spec: {
      dom: [
        { label: 'Enlace a #normas', selector: 'a[href="#normas"]', msg: 'Para saltar dentro de la página, el `href` lleva `#` delante: `#normas`.' },
        { label: 'Enlace a #horario', selector: 'a[href="#horario"]', msg: 'El segundo enlace debe ser `#horario`.' },
        { label: 'Destino «normas»', selector: 'h2#normas', msg: 'El título «Normas» necesita `id="normas"`.' },
        { label: 'Destino «horario»', selector: 'h2#horario', text: 'Horario', msg: 'El título «Horario» necesita `id="horario"`: sin espacios y con las mismas letras (las mayúsculas cuentan).' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Compara el `href` de cada enlace con el `id` de su destino, letra a letra.' },
      { level: 'Razonamiento', text: '¿Qué símbolo indica «en esta misma página»? ¿Puede un `id` tener espacios o mayúsculas distintas?' },
      { level: 'Pseudocódigo', text: 'href="#nombre"  ↔  id="nombre"', pre: true },
      { level: 'Ayuda técnica', text: 'Añade `#` a los dos `href` y cambia `id="Hora rio"` por `id="horario"`.' },
    ],
    solution: { code: '<ul>\n  <li><a href="#normas">Normas</a></li>\n  <li><a href="#horario">Horario</a></li>\n</ul>\n<h2 id="normas">Normas</h2>\n<p>Silencio en la sala.</p>\n<h2 id="horario">Horario</h2>\n<p>De 9:00 a 20:00.</p>', explanation: 'El `href` empieza por `#` y el `id` del destino coincide exactamente, sin espacios.' },
    wrongs: [{ code: '<ul>\n  <li><a href="#normas">Normas</a></li>\n  <li><a href="#horario">Horario</a></li>\n</ul>\n<h2 id="normas">Normas</h2>\n<p>Silencio en la sala.</p>\n<h2 id="Horario">Horario</h2>\n<p>De 9:00 a 20:00.</p>', category: 'logica' }],
  },
  'html-enl-build': {
    id: 'html-enl-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'Mis webs favoritas', difficulty: 2, xp: 25, concepts: ['html-enlaces', 'html-listas'],
    statement: 'Haz una lista **sin orden** con tres enlaces a webs que te gusten (rutas absolutas con `https://`). Cada texto de enlace debe describir el destino con **al menos dos palabras** (nada de «aquí» o «más»).',
    starter: '',
    spec: {
      dom: [
        { label: 'Lista con 3 elementos', selector: 'ul > li', min: 3, max: 3, msg: 'Una lista `<ul>` con tres `<li>`.' },
        { label: 'Un enlace en cada elemento', selector: 'ul > li > a', min: 3, msg: 'Cada `<li>` lleva dentro un `<a>`.' },
        { label: 'Rutas absolutas', selector: 'a:not([href^="https://"])', min: 0, max: 0, msg: 'Todos los enlaces deben empezar por `https://`.' },
      ],
      must: [{ re: '<a[^>]*>\\s*[^<\\s]+\\s+[^<]*\\S\\s*</a>(?:[\\s\\S]*<a[^>]*>\\s*[^<\\s]+\\s+[^<]*\\S\\s*</a>){2}', msg: 'Cada texto de enlace debe tener al menos dos palabras que describan el destino.', title: 'Textos de enlace poco claros', category: 'comprension' }],
    },
    hints: [
      { level: 'Orientación', text: 'Primero la lista con tres elementos; después, un enlace dentro de cada uno.' },
      { level: 'Razonamiento', text: 'Si leyeras solo el texto del enlace, ¿sabrías a dónde lleva?' },
      { level: 'Pseudocódigo', text: 'ul\n  li > a(href=https://…) Texto descriptivo\n  …', pre: true },
      { level: 'Ayuda técnica', text: '`<li><a href="https://es.wikipedia.org/">Wikipedia en español</a></li>`' },
    ],
    solution: { code: '<ul>\n  <li><a href="https://developer.mozilla.org/es/">Documentación de MDN</a></li>\n  <li><a href="https://es.wikipedia.org/">Wikipedia en español</a></li>\n  <li><a href="https://www.rae.es/">Diccionario de la RAE</a></li>\n</ul>', explanation: 'Lista sin orden, un enlace absoluto por elemento y textos que describen el destino.' },
    wrongs: [{ code: '<ul>\n  <li><a href="https://developer.mozilla.org/es/">Aquí</a></li>\n  <li><a href="https://es.wikipedia.org/">Wikipedia en español</a></li>\n  <li><a href="https://www.rae.es/">Diccionario de la RAE</a></li>\n</ul>', category: 'comprension' }],
  },

  // ---- 3.2
  'html-img-fix': {
    id: 'html-img-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: T,
    title: 'La galería inaccesible', difficulty: 2, xp: 20, concepts: ['html-imagenes'],
    statement: 'Esta galería tiene problemas de accesibilidad: una imagen **no tiene** `alt`, otra tiene un `alt` inútil («imagen») y el separador decorativo debería tener un `alt` **vacío**. Corrígelo (inventa descripciones razonables).',
    starter: '<h2>Excursión a la sierra</h2>\n<img src="separador.png" alt="separador de estrellas">\n<img src="cumbre.jpg">\n<img src="grupo.jpg" alt="imagen">',
    spec: {
      dom: [
        { label: 'Separador decorativo con alt vacío', selector: 'img[src="separador.png"][alt=""]', msg: 'El separador es decorativo: `alt=""` (vacío, pero presente).' },
        { label: 'Todas las imágenes con alt', selector: 'img:not([alt])', min: 0, max: 0, msg: 'Todas las imágenes deben tener el atributo `alt`.' },
        { label: 'cumbre.jpg descrita', selector: 'img[src="cumbre.jpg"]', attr: 'alt', msg: 'Describe `cumbre.jpg` en su `alt`.' },
        { label: 'grupo.jpg con un alt útil', selector: 'img[src="grupo.jpg"]:not([alt="imagen"]):not([alt=""])', msg: '«imagen» no informa: describe qué se ve en `grupo.jpg`.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Revisa las tres imágenes una a una: ¿informa o decora? ¿Su `alt` dice lo que aporta?' },
      { level: 'Razonamiento', text: 'Decorativa → `alt=""`. Informativa → describe lo importante, sin «imagen de».' },
      { level: 'Pseudocódigo', text: 'separador → alt=""\ncumbre → alt="…"\ngrupo → alt="…"', pre: true },
      { level: 'Ayuda técnica', text: '`<img src="cumbre.jpg" alt="Vista desde la cumbre con el valle nevado al fondo">`' },
    ],
    solution: { code: '<h2>Excursión a la sierra</h2>\n<img src="separador.png" alt="">\n<img src="cumbre.jpg" alt="Vista desde la cumbre con el valle nevado al fondo">\n<img src="grupo.jpg" alt="El grupo de excursionistas posando junto al refugio">', explanation: 'Decorativa con `alt` vacío; informativas con una descripción de lo que aportan.' },
    wrongs: [{ code: '<h2>Excursión a la sierra</h2>\n<img src="separador.png">\n<img src="cumbre.jpg" alt="Vista desde la cumbre">\n<img src="grupo.jpg" alt="El grupo">', category: 'logica' }],
  },
  'html-img-build': {
    id: 'html-img-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'La foto con pie', difficulty: 2, xp: 25, concepts: ['html-imagenes'],
    statement: 'Inserta la imagen `moto.jpg` (una moto roja aparcada en la playa), de **400 × 300** píxeles, con su texto alternativo y un pie de foto que diga **Mi primera moto, verano de 2025.** Agrupa imagen y pie como corresponde.',
    starter: '',
    spec: {
      dom: [
        { label: 'figure', selector: 'figure', msg: 'Agrupa imagen y pie dentro de `<figure>`.' },
        { label: 'img dentro de figure', selector: 'figure img[src="moto.jpg"]', msg: 'La imagen `moto.jpg` va dentro de `<figure>`.' },
        { label: 'alt descriptivo', selector: 'figure img:not([alt=""])[alt]', msg: 'La imagen necesita un `alt` que la describa.' },
        { label: 'Tamaño 400 × 300', selector: 'img[width="400"][height="300"]', msg: 'Indica `width="400"` y `height="300"`.' },
        { label: 'figcaption', selector: 'figure figcaption', text: 'Mi primera moto, verano de 2025.', msg: 'El pie va en `<figcaption>`, dentro de `<figure>`, con el texto exacto.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Tres piezas: la caja `figure`, la imagen y el pie.' },
      { level: 'Razonamiento', text: '¿Qué atributos necesita la imagen? Ruta, texto alternativo y tamaño.' },
      { level: 'Pseudocódigo', text: 'figure\n  img(src, alt, width, height)\n  figcaption', pre: true },
      { level: 'Ayuda técnica', text: '`<img src="moto.jpg" alt="…" width="400" height="300">`' },
    ],
    solution: { code: '<figure>\n  <img src="moto.jpg" alt="Moto roja aparcada en la arena de la playa" width="400" height="300">\n  <figcaption>Mi primera moto, verano de 2025.</figcaption>\n</figure>', explanation: 'El `alt` sustituye a la imagen; el pie la acompaña. `figure` los une.' },
  },

  // ---- 3.3
  'html-media-build': {
    id: 'html-media-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'El vídeo de la clase', difficulty: 3, xp: 30, concepts: ['html-multimedia'],
    statement: 'Inserta un vídeo con **controles** que ofrezca dos formatos: `clase.webm` (tipo `video/webm`) y `clase.mp4` (tipo `video/mp4`), con **subtítulos** en español (`clase-es.vtt`) y un texto alternativo para navegadores que no puedan reproducirlo.',
    starter: '',
    spec: {
      dom: [
        { label: 'video con controls', selector: 'video[controls]', msg: 'El `<video>` necesita el atributo `controls`.' },
        { label: 'Fuente webm', selector: 'video source[src="clase.webm"][type="video/webm"]', msg: 'Falta `<source src="clase.webm" type="video/webm">`.' },
        { label: 'Fuente mp4', selector: 'video source[src="clase.mp4"][type="video/mp4"]', msg: 'Falta `<source src="clase.mp4" type="video/mp4">`.' },
        { label: 'Subtítulos', selector: 'video track[kind="subtitles"][src="clase-es.vtt"][srclang="es"]', msg: 'Falta `<track kind="subtitles" src="clase-es.vtt" srclang="es">`.' },
        { label: 'Texto alternativo', selector: 'video', textoPropio: true, msg: 'Añade dentro de `<video>` un texto para quien no pueda reproducirlo (por ejemplo, un enlace para descargarlo).' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Dentro del vídeo van: las fuentes, la pista de subtítulos y el texto alternativo.' },
      { level: 'Razonamiento', text: 'Si hay varias fuentes, el `src` va en cada `<source>`, no en `<video>`.' },
      { level: 'Pseudocódigo', text: 'video controls\n  source webm\n  source mp4\n  track subtitles es\n  texto alternativo', pre: true },
      { level: 'Ayuda técnica', text: 'Mira el ejemplo de la lección: tiene exactamente esta estructura.' },
    ],
    solution: { code: '<video controls width="480">\n  <source src="clase.webm" type="video/webm">\n  <source src="clase.mp4" type="video/mp4">\n  <track kind="subtitles" src="clase-es.vtt" srclang="es" label="Español">\n  Tu navegador no puede reproducir el vídeo. <a href="clase.mp4">Descárgalo</a>.\n</video>', explanation: 'El navegador elige la primera fuente que entiende; los subtítulos van en `<track>`.' },
    wrongs: [{ code: '<video>\n  <source src="clase.webm" type="video/webm">\n  <source src="clase.mp4" type="video/mp4">\n  <track kind="subtitles" src="clase-es.vtt" srclang="es">\n  Sin vídeo.\n</video>', category: 'logica' }],
  },

  // ---- Reto del módulo
  'html-reto-presentacion': {
    id: 'html-reto-presentacion', type: 'code', variant: 'build', kindLabel: 'Reto del módulo', topic: T,
    title: 'Página de presentación', difficulty: 3, xp: 50, concepts: ['html-enlaces', 'html-rutas', 'html-imagenes', 'html-documento', 'html-titulos'],
    unlock: { any: ['html-enl-build', 'html-img-build', 'html-media-build'], count: 2, text: 'Supera al menos 2 actividades de «construye» del módulo 3' },
    statement: 'Crea una página de presentación completa (documento con DOCTYPE, idioma, charset y título) con:\n\n- un `<h1>` con tu nombre;\n- un índice (lista) con enlaces internos a dos secciones: **Sobre mí** y **Contacto**;\n- cada sección es un `<h2>` con su `id` (`sobre-mi` y `contacto`);\n- en «Sobre mí», una foto `yo.jpg` con `alt` y tamaño, y un párrafo;\n- en «Contacto», un enlace a tu correo con `mailto:` (por ejemplo `mailto:hola@ejemplo.com`).',
    starter: '',
    spec: {
      dom: [
        { label: 'Documento completo', doctype: true, msg: 'Empieza por el esqueleto completo con `<!DOCTYPE html>`.' },
        { label: 'lang y charset', selector: 'html[lang] head meta[charset]', msg: 'Faltan `lang` en `<html>` o `<meta charset>` en `<head>`.' },
        { label: 'title', selector: 'head title', msg: 'Falta el `<title>`.' },
        { label: 'h1', selector: 'body h1', min: 1, max: 1, msg: 'Un único `<h1>` con tu nombre.' },
        { label: 'Índice con enlaces internos', selector: 'li a[href="#sobre-mi"], li a[href="#contacto"]', min: 2, msg: 'El índice es una lista con enlaces a `#sobre-mi` y `#contacto`.' },
        { label: 'Secciones con id', selector: 'h2#sobre-mi, h2#contacto', min: 2, msg: 'Los dos `<h2>` necesitan `id="sobre-mi"` y `id="contacto"`.' },
        { label: 'Foto accesible', selector: 'img[src="yo.jpg"][alt]:not([alt=""])[width][height]', msg: 'La foto `yo.jpg` necesita `alt` descriptivo, `width` y `height`.' },
        { label: 'Enlace mailto', selector: 'a[href^="mailto:"]', msg: 'Falta un enlace con `href="mailto:…"`.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Haz primero el esqueleto y el índice; luego las secciones de una en una.' },
      { level: 'Razonamiento', text: 'Cada enlace del índice apunta (`#…`) a un `id` de un `<h2>`.' },
      { level: 'Pseudocódigo', text: 'esqueleto\nh1\nul > li > a(#sobre-mi), li > a(#contacto)\nh2#sobre-mi, img, p\nh2#contacto, p > a(mailto)', pre: true },
      { level: 'Ayuda técnica', text: '`<a href="mailto:hola@ejemplo.com">Escríbeme un correo</a>`' },
    ],
    solution: {
      code: '<!DOCTYPE html>\n<html lang="es">\n  <head>\n    <meta charset="utf-8">\n    <title>Luna · Presentación</title>\n  </head>\n  <body>\n    <h1>Luna</h1>\n    <ul>\n      <li><a href="#sobre-mi">Sobre mí</a></li>\n      <li><a href="#contacto">Contacto</a></li>\n    </ul>\n    <h2 id="sobre-mi">Sobre mí</h2>\n    <img src="yo.jpg" alt="Luna sonriendo con el casco de la moto en la mano" width="300" height="300">\n    <p>Estudio programación y me encantan las motos.</p>\n    <h2 id="contacto">Contacto</h2>\n    <p><a href="mailto:hola@ejemplo.com">Escríbeme un correo</a></p>\n  </body>\n</html>',
      explanation: 'Enlaces internos con `#` hacia los `id`, una imagen accesible y un enlace de correo con `mailto:`.',
    },
  },
  'html-media-fix': {
    id: 'html-media-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: T,
    title: 'El vídeo mudo', difficulty: 2, xp: 20, concepts: ['html-multimedia'],
    statement: 'Este vídeo tiene tres problemas: no se ven los botones para reproducirlo, los subtítulos no se cargan como subtítulos y no hay texto para los navegadores que no lo puedan mostrar. Corrígelos.',
    starter: '<video width="400">\n  <source src="ruta.webm" type="video/webm">\n  <source src="ruta.mp4" type="video/mp4">\n  <track src="ruta.vtt" srclang="es" label="Español">\n</video>',
    spec: {
      dom: [
        { label: 'Con controles', selector: 'video[controls]', msg: 'Sin `controls`, no hay botones: añádelo al `video`.' },
        { label: 'Subtítulos', selector: 'video track[kind="subtitles"][srclang="es"]', msg: 'El `track` necesita `kind="subtitles"`.' },
        { label: 'Texto alternativo', selector: 'video', textoPropio: true, msg: 'Escribe, dentro del `video` (después de los `source` y el `track`), un texto para quien no pueda verlo, con un enlace para descargarlo.' },
        { label: 'Dos formatos', selector: 'video source[type]', min: 2, msg: 'Mantén los dos `source`.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Un atributo en el `video`, otro en el `track` y un texto dentro del `video`.' },
      { level: 'Razonamiento', text: 'Sin `kind`, el navegador trata el `track` como subtítulos… pero conviene decirlo siempre; y sin `controls`, nadie puede darle al play.' },
      { level: 'Pseudocódigo', text: 'video controls\n  source ×2\n  track kind="subtitles"\n  texto + enlace de descarga', pre: true },
      { level: 'Ayuda técnica', text: 'Repasa el ejemplo de vídeo de la lección.' },
    ],
    solution: { code: '<video width="400" controls>\n  <source src="ruta.webm" type="video/webm">\n  <source src="ruta.mp4" type="video/mp4">\n  <track kind="subtitles" src="ruta.vtt" srclang="es" label="Español">\n  Tu navegador no puede mostrar el vídeo. <a href="ruta.mp4">Descárgalo</a>.\n</video>', explanation: 'Botones, subtítulos y una alternativa: el vídeo funciona para todo el mundo.' },
  },
};

export const REVIEW_M3 = [
  { id: 'html-r-ruta', concept: 'html-rutas', mode: 'text', question: '¿Qué dos caracteres significan «la carpeta de arriba» en una ruta?', answer: '..', explain: '`../index.html` sube un nivel.' },
  { id: 'html-r-ancla', concept: 'html-rutas', mode: 'choice', question: 'Para enlazar al elemento con `id="fin"` de la misma página:', options: [{ text: '`href="#fin"`', correct: true }, { text: '`href="fin"`' }, { text: '`href="id=fin"`' }], explain: 'El `#` indica un punto de la misma página.' },
  { id: 'html-r-alt', concept: 'html-imagenes', mode: 'choice', question: '¿Qué `alt` lleva una imagen puramente decorativa?', options: [{ text: '`alt=""`', correct: true }, { text: 'Ninguno' }, { text: '`alt="decoración"`' }], explain: 'Vacío pero presente.' },
  { id: 'html-r-enlace', concept: 'html-enlaces', mode: 'choice', question: '¿Cuál es mejor texto de enlace?', options: [{ text: '«Ver el calendario de exámenes»', correct: true }, { text: '«Pulsa aquí»' }], explain: 'Debe entenderse por sí solo.' },
  { id: 'html-r-controls', concept: 'html-multimedia', mode: 'text', question: '¿Qué atributo muestra los botones de reproducción de un `<video>`?', answer: 'controls', explain: 'Es un atributo booleano.' },
];
