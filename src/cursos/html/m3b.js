// HTML · Módulo 3 (continuación) · Imágenes adaptables y contenido incrustado.
// MDN «Responsive images» (srcset, sizes, <picture>) · «From object to iframe — general
// embedding technologies» · web.dev Learn HTML «Images» (loading="lazy", width/height).
// Llega después de imágenes y multimedia: ya se sabe insertar una imagen; ahora, que pese
// lo justo en cada pantalla y meter contenido de otras webs (mapas, vídeos).

export const CONCEPTS_M3B = {
  'html-img-adaptables': { name: 'Imágenes adaptables: srcset, sizes, picture y carga diferida', short: 'Imágenes adaptables' },
  'html-incrustar': { name: 'Incrustar contenido de otras webs con iframe', short: 'iframe' },
};

// ===================================================================== 3.4
const L_IMG_ADAPT = {
  id: 'html-img-adaptables', moduleId: 'html-m3', code: '3.4', title: 'Imágenes adaptables', minutes: 35, bonusXp: 30,
  teaser: 'Una foto de 2000px se ve genial en un monitor grande… y en un móvil gasta datos para nada. HTML permite ofrecer varias versiones y que el navegador elija la mejor.',
  celebration: 'Ya sabes servir la imagen adecuada a cada pantalla y retrasar la carga de las que no se ven.',
  objectives: ['Ofrecer varias resoluciones con `srcset` y `sizes`', 'Cambiar de imagen según la pantalla con `<picture>`', 'Ofrecer formatos modernos con alternativa', 'Retrasar la carga con `loading="lazy"`'],
  prerequisites: ['Lecciones 3.2 y 3.3'],
  steps: [
    {
      id: 'srcset', title: 'Varias resoluciones: srcset', concepts: ['html-img-adaptables'],
      blocks: [
        { type: 'p', text: '`srcset` da al navegador una **lista de versiones** de la misma imagen con su ancho real en píxeles (`400w` = 400 píxeles de ancho). `sizes` le dice **cuánto ocupará** la imagen en la página. Con eso, el navegador calcula y descarga solo la versión que necesita (teniendo en cuenta incluso si la pantalla es de alta densidad).' },
        { type: 'code', code: '<img\n  src="playa-800.jpg"\n  srcset="playa-400.jpg 400w,\n          playa-800.jpg 800w,\n          playa-1600.jpg 1600w"\n  sizes="(min-width: 700px) 50vw, 100vw"\n  alt="Playa de arena blanca con el mar en calma"\n  width="800" height="533">' },
        { type: 'p', text: 'Léelo así: «en pantallas de 700px o más, la imagen ocupa la mitad del ancho (`50vw`); si no, todo el ancho (`100vw`)». `src` sigue siendo obligatorio: es la imagen para navegadores muy antiguos.' },
        {
          type: 'check', id: 'html-q-srcset', concept: 'html-img-adaptables', mode: 'choice',
          question: 'En un móvil de 400px de ancho (densidad normal) y con `sizes="100vw"`, ¿qué versión descargará?',
          options: [
            { text: '`playa-400.jpg`', correct: true },
            { text: '`playa-1600.jpg`, la mejor', why: 'Gastaría cuatro veces más datos para verse igual en una pantalla de 400px.' },
            { text: 'Las tres', why: 'Solo descarga una: la que mejor encaja.' },
          ],
        },
      ],
    },
    {
      id: 'picture', title: 'Otra imagen según la pantalla: picture', concepts: ['html-img-adaptables'],
      blocks: [
        { type: 'p', text: 'A veces no basta con cambiar el tamaño: en el móvil quieres un **recorte distinto** (la persona en primer plano, en vez de todo el paisaje). `<picture>` agrupa varios `<source>` con su condición (`media`); el navegador usa el **primero que cumple** y, si ninguno, el `<img>` del final, que es obligatorio y lleva el `alt`.' },
        { type: 'code', run: true, code: '<picture>\n  <source media="(min-width: 700px)" srcset="img/kuromi_kawasaki.png">\n  <img src="img/kuromi_motera.png" alt="Kuromi con su moto" width="178" height="256">\n</picture>' },
        { type: 'p', text: 'Ensancha y estrecha la vista previa (o pulsa **📱 Móvil**): cambia la imagen. El mismo truco sirve para **formatos modernos**: `<source type="image/avif" srcset="foto.avif">` antes del `<img>` con un JPG. Si el navegador entiende AVIF (más ligero), lo usa; si no, el JPG.' },
        {
          type: 'check', id: 'html-q-picture', concept: 'html-img-adaptables', mode: 'choice',
          question: 'En un `<picture>`, ¿dónde va el `alt`?',
          options: [
            { text: 'En el `<img>` del final', correct: true },
            { text: 'En cada `<source>`', why: 'Los `source` solo proponen archivos; el `img` es el que se muestra y lleva el texto alternativo.' },
            { text: 'En `<picture>`', why: '`picture` es solo el envoltorio.' },
          ],
        },
      ],
    },
    {
      id: 'lazy', title: 'Carga diferida', concepts: ['html-img-adaptables'],
      blocks: [
        { type: 'p', text: '`loading="lazy"` le dice al navegador: «no descargues esta imagen hasta que la persona se acerque a ella». En una página larga con muchas fotos, ahorra datos y hace que cargue antes. **No** la uses en la imagen principal de arriba del todo: esa debe cargar cuanto antes.' },
        { type: 'code', code: '<!-- Arriba del todo: carga normal -->\n<img src="portada.jpg" alt="…" width="1200" height="600">\n\n<!-- Más abajo: carga diferida -->\n<img src="galeria-1.jpg" alt="…" width="400" height="300" loading="lazy">' },
        { type: 'callout', tone: 'tip', title: 'width y height, siempre', text: 'Con la carga diferida es aún más importante poner `width` y `height`: así el navegador reserva el hueco y la página no salta cuando la imagen llega.' },
      ],
    },
    { id: 'a1', activity: 'html-imgad-complete' },
    { id: 'a2', activity: 'html-imgad-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`srcset` con anchos (`400w`, `800w`) + `sizes`: el navegador elige la versión.',
    '`<picture>` + `<source media>` para recortes distintos; `<source type>` para formatos modernos.',
    'El `<img>` final es obligatorio y lleva el `alt`.',
    '`loading="lazy"` para las imágenes que no se ven al principio; nunca en la principal.',
  ],
};

// ===================================================================== 3.5
const L_INCRUSTAR = {
  id: 'html-incrustar', moduleId: 'html-m3', code: '3.5', title: 'Incrustar mapas y vídeos', minutes: 25, bonusXp: 25,
  teaser: 'El mapa de Google o de OpenStreetMap, un vídeo de YouTube, un formulario de otra web… Todos se meten en tu página con el mismo elemento: iframe.',
  celebration: 'Ya sabes incrustar contenido de otras webs de forma accesible y sin frenar tu página.',
  objectives: ['Incrustar otra página con `<iframe>`', 'Hacerlo accesible con `title`', 'Retrasar su carga y limitar permisos'],
  prerequisites: ['Lección 3.4'],
  steps: [
    {
      id: 'iframe', title: 'Una ventana a otra web', concepts: ['html-incrustar'],
      blocks: [
        { type: 'p', text: '`<iframe>` es una **ventana** dentro de tu página que muestra otra página completa. Casi todas las webs que se pueden incrustar (mapas, vídeos) tienen un botón «Compartir → Insertar» que te da el código ya hecho. Tu trabajo: revisarlo y completarlo.' },
        { type: 'code', code: '<iframe\n  src="https://www.youtube-nocookie.com/embed/ID_DEL_VIDEO"\n  title="Vídeo: cómo cambiar el aceite de la moto"\n  width="560" height="315"\n  loading="lazy"\n  allowfullscreen>\n</iframe>' },
        {
          type: 'more', summary: 'Qué hace cada atributo', items: [
            '`src`: la dirección de la página que se muestra.',
            '`title`: **obligatorio para la accesibilidad**. Un lector de pantalla anuncia «marco: Vídeo: cómo cambiar el aceite». Sin él, solo dice «marco».',
            '`width` y `height`: el tamaño de la ventana (con CSS se puede hacer adaptable).',
            '`loading="lazy"`: como en las imágenes, no se carga hasta que te acercas. Un iframe pesa mucho: es casi una página entera.',
            '`allowfullscreen`: permite poner el vídeo a pantalla completa.',
          ],
        },
        { type: 'callout', tone: 'info', title: 'youtube-nocookie.com', text: 'YouTube tiene un dominio «sin cookies» para incrustar: no guarda datos de la visitante hasta que pulsa reproducir. Mejor para la privacidad.' },
        {
          type: 'check', id: 'html-q-iframe', concept: 'html-incrustar', mode: 'choice',
          question: '¿Qué atributo necesita un `<iframe>` para que un lector de pantalla sepa qué contiene?',
          options: [
            { text: '`title`', correct: true },
            { text: '`alt`', why: '`alt` es de las imágenes; los iframes usan `title`.' },
            { text: '`name`', why: '`name` sirve para dirigir enlaces al marco, no describe su contenido.' },
          ],
        },
      ],
    },
    {
      id: 'seguridad', title: 'Confiar, pero no demasiado', concepts: ['html-incrustar'],
      blocks: [
        { type: 'p', text: 'Lo que hay dentro de un iframe es **de otra web**. El atributo `sandbox` lo encierra: sin valor, el contenido no puede ejecutar programas, enviar formularios ni abrir ventanas. Puedes devolverle permisos uno a uno: `sandbox="allow-scripts"`. ¡La vista previa de Moonix es justo eso: un iframe con `sandbox`!' },
        { type: 'code', run: true, code: '<p>Este marco muestra una página escrita aquí mismo con <code>srcdoc</code>:</p>\n<iframe\n  title="Ejemplo de página incrustada"\n  srcdoc="<h1>Hola desde dentro</h1><p>Soy otra página.</p>"\n  sandbox\n  width="300" height="150">\n</iframe>' },
        { type: 'p', text: 'Y al revés: muchas webs (bancos, redes sociales) **prohíben** que las metan en un iframe, para que nadie pueda disfrazarlas. Si ves un marco vacío o con un error, no es tu código: es que esa web no se deja incrustar.' },
      ],
    },
    { id: 'a1', activity: 'html-iframe-fix' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`<iframe src="…" title="…">` muestra otra página dentro de la tuya.',
    '`title` es obligatorio para la accesibilidad.',
    '`loading="lazy"` y `width`/`height`, como en las imágenes.',
    '`sandbox` limita lo que puede hacer el contenido incrustado.',
  ],
};

export const LESSONS_M3B = [L_IMG_ADAPT, L_INCRUSTAR];

// ===================================================================== actividades
const T = 'Imágenes y contenido incrustado';

export const ACTIVITIES_M3B = {
  'html-imgad-complete': {
    id: 'html-imgad-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: T,
    title: 'Tres tamaños de la misma foto', difficulty: 2, xp: 20, concepts: ['html-img-adaptables'],
    statement: 'Completa los `___`: el atributo con la lista de versiones (`faro-400.jpg` de 400px de ancho y `faro-800.jpg` de 800px), el que dice cuánto ocupa (todo el ancho: `100vw`) y el que retrasa la carga.',
    starter: '<img\n  src="faro-800.jpg"\n  ___="faro-400.jpg 400w, faro-800.jpg 800w"\n  ___="100vw"\n  alt="Faro blanco sobre un acantilado"\n  width="800" height="533"\n  loading="___">',
    spec: {
      blanks: true,
      dom: [
        { label: 'srcset con dos versiones', selector: 'img[srcset*="400w"][srcset*="800w"]', msg: 'El primer hueco es `srcset`.' },
        { label: 'sizes', selector: 'img', attr: 'sizes', attrValue: '100vw', msg: 'El segundo hueco es `sizes`.' },
        { label: 'Carga diferida', selector: 'img', attr: 'loading', attrValue: 'lazy', msg: 'Para retrasar la carga: `loading="lazy"`.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Tres huecos: la lista, el tamaño que ocupa y la carga.' },
      { level: 'Razonamiento', text: 'Una lista de **fuentes** («source set»); unos **tamaños** («sizes»); una carga **perezosa** («lazy»).' },
      { level: 'Pseudocódigo', text: 'srcset="…"\nsizes="100vw"\nloading="lazy"', pre: true },
      { level: 'Ayuda técnica', text: 'Huecos: `srcset`, `sizes`, `lazy`.' },
    ],
    solution: { code: '<img\n  src="faro-800.jpg"\n  srcset="faro-400.jpg 400w, faro-800.jpg 800w"\n  sizes="100vw"\n  alt="Faro blanco sobre un acantilado"\n  width="800" height="533"\n  loading="lazy">', explanation: 'El navegador elige la versión según la pantalla y no la descarga hasta que hace falta.' },
  },
  'html-imgad-build': {
    id: 'html-imgad-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'La foto de portada', difficulty: 3, xp: 30, concepts: ['html-img-adaptables', 'html-imagenes'],
    statement: 'Escribe un `<picture>` para la portada de la web:\n\n- en pantallas de **700px o más**, `portada-ancha.jpg` (`<source>` con `media` y `srcset`);\n- antes, un `<source>` con `type="image/avif"` y `srcset="portada.avif"`;\n- el `<img>` final con `src="portada.jpg"`, un `alt` descriptivo y `width="800" height="450"`;\n- **sin** `loading="lazy"` (es la imagen principal).',
    starter: '',
    spec: {
      dom: [
        { label: 'picture', selector: 'picture', min: 1, max: 1, msg: 'Envuélvelo todo en un `<picture>`.' },
        { label: 'Fuente para pantallas anchas', selector: 'picture source[media*="700px"][srcset="portada-ancha.jpg"]', msg: 'Un `<source media="(min-width: 700px)" srcset="portada-ancha.jpg">`.' },
        { label: 'Fuente AVIF', selector: 'picture source[type="image/avif"][srcset="portada.avif"]', msg: 'Un `<source type="image/avif" srcset="portada.avif">`.' },
        { label: 'img al final, con alt', selector: 'picture > img:last-child[src="portada.jpg"][alt]:not([alt=""])', msg: 'El último elemento del `picture` es el `<img src="portada.jpg">` con un `alt` descriptivo.' },
        { label: 'Con tamaño', selector: 'picture img[width="800"][height="450"]', msg: 'El `img` lleva `width="800" height="450"`.' },
        { label: 'Sin carga diferida', selector: 'img[loading="lazy"]', min: 0, max: 0, msg: 'La imagen principal no debe llevar `loading="lazy"`.' },
      ],
      sinAvisos: true,
    },
    hints: [
      { level: 'Orientación', text: 'Un `picture` con dos `source` y un `img`.' },
      { level: 'Razonamiento', text: 'El navegador usa el primer `source` que puede: el orden importa, y el `img` siempre va el último.' },
      { level: 'Pseudocódigo', text: 'picture\n  source media srcset (ancha)\n  source type avif\n  img src alt width height', pre: true },
      { level: 'Ayuda técnica', text: 'Mira el ejemplo de `<picture>` de la lección y añade el `source` del formato.' },
    ],
    solution: { code: '<picture>\n  <source media="(min-width: 700px)" srcset="portada-ancha.jpg">\n  <source type="image/avif" srcset="portada.avif">\n  <img src="portada.jpg" alt="Grupo de motos aparcadas frente al mar al atardecer" width="800" height="450">\n</picture>', explanation: 'El navegador elige: la versión ancha si cabe, el AVIF si lo entiende, y si no, el JPG.' },
    wrongs: [{ code: '<picture>\n  <img src="portada.jpg" alt="Motos frente al mar" width="800" height="450">\n  <source media="(min-width: 700px)" srcset="portada-ancha.jpg">\n  <source type="image/avif" srcset="portada.avif">\n</picture>', category: 'logica' }],
  },
  'html-iframe-fix': {
    id: 'html-iframe-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: T,
    title: 'El mapa del club', difficulty: 2, xp: 25, concepts: ['html-incrustar'],
    statement: 'Copiaste el código del mapa desde la web de mapas, pero le faltan cosas. Corrígelo: añade un `title` que diga qué es (debe incluir la palabra **mapa**), que no se cargue hasta que haga falta y cierra bien el elemento.',
    starter: '<h2>Dónde estamos</h2>\n<iframe src="https://www.openstreetmap.org/export/embed.html?bbox=-3.71,40.41,-3.69,40.42" width="400" height="300">',
    spec: {
      dom: [
        { label: 'Con title', selector: 'iframe[title]', attr: 'title', msg: 'Añade un `title` al iframe.' },
        { label: 'El title dice qué es', selector: 'iframe[title*="mapa" i]', msg: 'El `title` debe describirlo: por ejemplo, «Mapa: sede del club».' },
        { label: 'Carga diferida', selector: 'iframe', attr: 'loading', attrValue: 'lazy', msg: '`loading="lazy"`.' },
        { label: 'Tamaño', selector: 'iframe[width="400"][height="300"]', msg: 'Mantén `width` y `height`.' },
      ],
      sinAvisos: true,
    },
    hints: [
      { level: 'Orientación', text: 'Tres cosas: un atributo para la accesibilidad, otro para la carga y la etiqueta de cierre.' },
      { level: 'Razonamiento', text: 'Mira los avisos de la Vista previa: `iframe` no es un elemento vacío.' },
      { level: 'Pseudocódigo', text: '<iframe src="…" title="Mapa: …" width height loading="lazy"></iframe>', pre: true },
      { level: 'Ayuda técnica', text: 'Cierra con `</iframe>`.' },
    ],
    solution: { code: '<h2>Dónde estamos</h2>\n<iframe\n  src="https://www.openstreetmap.org/export/embed.html?bbox=-3.71,40.41,-3.69,40.42"\n  title="Mapa: sede del Moto Club en Madrid"\n  width="400" height="300"\n  loading="lazy">\n</iframe>', explanation: 'Con `title`, un lector de pantalla anuncia qué hay en el marco; con `lazy`, no frena la carga de la página.' },
    wrongs: [{ code: '<h2>Dónde estamos</h2>\n<iframe src="https://www.openstreetmap.org/export/embed.html?bbox=-3.71,40.41,-3.69,40.42" title="iframe" width="400" height="300" loading="lazy"></iframe>', category: 'logica' }],
  },
};

export const REVIEW_M3B = [
  { id: 'html-r-srcset', concept: 'html-img-adaptables', mode: 'choice', question: 'En `srcset="foto-800.jpg 800w"`, ¿qué significa `800w`?', options: [{ text: 'Que el archivo mide 800 píxeles de ancho', correct: true }, { text: 'Que se use en pantallas de 800px' }, { text: 'Que la imagen pesa 800 KB' }], explain: 'El ancho real del archivo, para que el navegador elija.' },
  { id: 'html-r-picture', concept: 'html-img-adaptables', mode: 'choice', question: 'Para mostrar un **recorte distinto** de la foto en el móvil, usas…', options: [{ text: '`<picture>` con `<source media>`', correct: true }, { text: '`srcset` con varios tamaños' }], explain: '`srcset` es la misma imagen a distintas resoluciones; `picture`, imágenes distintas.' },
  { id: 'html-r-lazy', concept: 'html-img-adaptables', mode: 'choice', question: '¿A qué imagen **no** le pondrías `loading="lazy"`?', options: [{ text: 'A la portada, arriba del todo', correct: true }, { text: 'A la foto 20 de una galería' }], explain: 'La que se ve al abrir la página debe cargar cuanto antes.' },
  { id: 'html-r-iframe', concept: 'html-incrustar', mode: 'choice', question: '¿Qué atributo hace accesible un `<iframe>`?', options: [{ text: '`title`', correct: true }, { text: '`alt`' }], explain: 'Describe qué contiene el marco.' },
];
