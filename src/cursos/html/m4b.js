// HTML · Módulo 4 (continuación) · Accesibilidad a fondo y elementos interactivos nativos.
// MDN «HTML: A good basis for accessibility» · «WAI-ARIA basics» (primera regla de ARIA) ·
// <details>, <dialog>, el atributo popover, <time>, <mark>, <progress> y <meter>.
// web.dev Learn HTML «Focus», «Details and summary», «Dialog». Llega tras las zonas
// semánticas: ya hay estructura; ahora, que se pueda usar con teclado y lector de pantalla, y
// que la página haga cosas sin JavaScript.

export const CONCEPTS_M4B = {
  'html-a11y': { name: 'Accesibilidad: teclado, foco y ARIA básico', short: 'Accesibilidad' },
  'html-interactivos': { name: 'Elementos interactivos: details, popover, dialog, time, progress', short: 'Interactivos' },
};

// ===================================================================== 4.3
const L_A11Y = {
  id: 'html-accesibilidad', moduleId: 'html-m4', code: '4.3', title: 'Accesibilidad: teclado, foco y ARIA', minutes: 35, bonusXp: 30,
  teaser: 'Mucha gente navega sin ratón: con el teclado, con un lector de pantalla, con la voz. Si tu HTML es bueno, casi todo funciona solo. Hoy verás qué lo rompe y cómo arreglarlo.',
  celebration: 'Ya sabes hacer páginas que se usan con el teclado y que un lector de pantalla entiende.',
  objectives: ['Elegir entre enlace y botón', 'Respetar el orden del teclado (y saber qué hace `tabindex`)', 'Añadir un enlace para saltar al contenido', 'Usar lo básico de ARIA: `aria-label`, `aria-hidden` y `aria-current`'],
  prerequisites: ['Lecciones 4.1 y 4.2'],
  steps: [
    {
      id: 'teclado', title: 'El teclado', concepts: ['html-a11y'],
      blocks: [
        { type: 'p', text: 'Con la tecla **Tab** se salta de un elemento interactivo al siguiente; con **Intro** o **Espacio** se activa. Solo reciben el foco los elementos interactivos de verdad: enlaces con `href`, botones y campos de formulario. Y el orden es **el del HTML**.' },
        { type: 'code', run: true, code: '<a href="#">Un enlace</a>\n<button>Un botón</button>\n<input type="text" placeholder="Un campo">\n\n<!-- Esto parece un botón, pero el teclado no llega -->\n<div class="boton">Falso botón</div>' },
        { type: 'p', text: 'Haz clic en la vista previa y pulsa Tab varias veces: el foco salta del enlace al botón y al campo, pero **nunca** llega al `div`. Para quien usa el teclado, ese «botón» no existe.' },
        {
          type: 'more', summary: '¿Enlace o botón?', items: [
            '**Enlace** (`<a href>`): te **lleva** a otro sitio (otra página, otra parte de esta).',
            '**Botón** (`<button>`): **hace algo** aquí (enviar, abrir un menú, reproducir).',
            'Nunca un `div` o un `span` con aspecto de botón: no reciben foco, no se activan con el teclado y el lector de pantalla no los anuncia como botón.',
          ],
        },
        {
          type: 'more', summary: '¿Y tabindex?', items: [
            '`tabindex="0"`: añade al orden del teclado un elemento que no lo estaba (casi nunca hace falta si usas el elemento correcto).',
            '`tabindex="-1"`: se puede enfocar por código, pero Tab se lo salta.',
            '`tabindex="1"` o más: **nunca**. Rompe el orden natural de toda la página.',
          ],
        },
        {
          type: 'check', id: 'html-q-boton-enlace', concept: 'html-a11y', mode: 'choice',
          question: '«Mostrar contraseña», que cambia el campo para ver lo escrito, ¿qué elemento es?',
          options: [
            { text: '`<button type="button">`', correct: true },
            { text: '`<a href="#">`', why: 'No te lleva a ningún sitio: hace algo aquí. Es un botón.' },
            { text: '`<span>` con estilo de botón', why: 'El teclado no llegaría a él.' },
          ],
        },
      ],
    },
    {
      id: 'saltar', title: 'Saltar al contenido', concepts: ['html-a11y'],
      blocks: [
        { type: 'p', text: 'Imagina pulsar Tab 25 veces en cada página para atravesar el menú. Por eso las webs accesibles empiezan con un enlace **«Saltar al contenido»** que lleva al `main` (con un `id`). Suele estar oculto con CSS hasta que recibe el foco.' },
        { type: 'code', run: true, code: '<body>\n  <a href="#contenido" class="saltar">Saltar al contenido</a>\n  <header>…</header>\n  <nav>… 25 enlaces …</nav>\n  <main id="contenido">\n    <h1>La página</h1>\n  </main>\n</body>' },
      ],
    },
    {
      id: 'aria', title: 'Lo básico de ARIA', concepts: ['html-a11y'],
      blocks: [
        { type: 'p', text: '**ARIA** son atributos que añaden información para las tecnologías de apoyo, sin cambiar nada de lo que se ve. Su **primera regla**: si existe un elemento HTML que ya hace lo que necesitas, úsalo en lugar de ARIA. Con eso dicho, tres atributos que usarás a menudo:' },
        { type: 'code', run: true, code: '<!-- Un botón que solo tiene un icono: ¿qué hace? -->\n<button aria-label="Cerrar">✕</button>\n\n<!-- Un emoji decorativo que el lector leería en voz alta -->\n<p><span aria-hidden="true">🏍️</span> Rutas del sábado</p>\n\n<!-- Dos menús: se distinguen por su nombre; y la página actual, marcada -->\n<nav aria-label="Principal">\n  <a href="/" aria-current="page">Inicio</a>\n  <a href="/rutas">Rutas</a>\n</nav>' },
        {
          type: 'more', summary: 'Qué hace cada uno', items: [
            '`aria-label`: el **nombre** de un elemento cuando no tiene texto visible (botones de icono). El lector dice «Cerrar, botón» en vez de «equis, botón».',
            '`aria-hidden="true"`: **esconde** algo al lector de pantalla (iconos, emojis decorativos). Nunca en algo que se pueda enfocar.',
            '`aria-current="page"`: marca en un menú el enlace de la página en la que estás.',
          ],
        },
        {
          type: 'classify', id: 'html-q-aria', concept: 'html-a11y', labels: ['Correcto', 'Mal uso'],
          okText: 'Usas ARIA con cabeza: solo cuando hace falta.', failText: 'Recuerda la primera regla: el elemento nativo antes que ARIA.',
          question: '¿Buen uso o mal uso?',
          items: [
            { text: '`<button aria-label="Buscar">🔍</button>`', valid: true, why: 'El botón solo tiene un icono: necesita un nombre.' },
            { text: '`<div role="button">Enviar</div>`', valid: false, why: 'Existe `<button>`, que ya es un botón y funciona con el teclado sin más.' },
            { text: '`<a href="/" aria-hidden="true">Inicio</a>`', valid: false, why: 'Se puede enfocar, pero el lector no lo anuncia: la persona llega a un sitio «vacío».' },
            { text: '`<button aria-label="Enviar">Enviar</button>`', valid: false, why: 'Sobra: el botón ya tiene texto visible.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'html-a11y-fix' },
    { id: 'a2', activity: 'html-a11y-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'El teclado (Tab) solo llega a enlaces, botones y campos, en el orden del HTML.',
    'Enlace = te lleva; botón = hace algo. Nunca un `div` con aspecto de botón.',
    '`tabindex`: `0` o `-1` si hace falta; nunca positivo.',
    'Enlace «Saltar al contenido» al principio, hacia `<main id="contenido">`.',
    'ARIA solo si no hay elemento nativo: `aria-label`, `aria-hidden`, `aria-current`.',
  ],
};

// ===================================================================== 4.4
const L_INTERACTIVOS = {
  id: 'html-interactivos', moduleId: 'html-m4', code: '4.4', title: 'Elementos que hacen cosas (sin JavaScript)', minutes: 30, bonusXp: 25,
  teaser: 'Preguntas frecuentes que se despliegan, una ventanita de ayuda, una barra de progreso… HTML trae elementos interactivos que funcionan solos, y además son accesibles.',
  celebration: 'Ya sabes hacer desplegables, ventanas emergentes y barras de progreso solo con HTML.',
  objectives: ['Hacer desplegables con `<details>` y `<summary>`', 'Mostrar una ventana emergente con `popover`', 'Conocer `<dialog>`', 'Marcar fechas, resaltados y progreso con `<time>`, `<mark>`, `<progress>` y `<meter>`'],
  prerequisites: ['Lección 4.3'],
  steps: [
    {
      id: 'details', title: 'Desplegables: details y summary', concepts: ['html-interactivos'],
      blocks: [
        { type: 'p', text: '`<details>` es un bloque plegable; su `<summary>` es el título que siempre se ve y que se pulsa para abrirlo. Con el atributo `open` empieza abierto. Si varios `<details>` comparten `name`, al abrir uno se cierran los demás (un **acordeón**).' },
        { type: 'code', run: true, code: '<h2>Preguntas frecuentes</h2>\n<details name="faq" open>\n  <summary>¿Necesito moto propia?</summary>\n  <p>No: algunas socias comparten la suya.</p>\n</details>\n<details name="faq">\n  <summary>¿Cuánto cuesta?</summary>\n  <p>La cuota es de 10 € al año.</p>\n</details>' },
        {
          type: 'check', id: 'html-q-details', concept: 'html-interactivos', mode: 'choice',
          question: '¿Qué parte de un `<details>` se ve cuando está cerrado?',
          options: [
            { text: 'Solo el `<summary>`', correct: true },
            { text: 'Nada', why: 'El `summary` siempre se ve: es lo que se pulsa.' },
            { text: 'Todo, pero en gris', why: 'El resto del contenido se oculta del todo.' },
          ],
        },
      ],
    },
    {
      id: 'popover', title: 'Ventanas emergentes: popover', concepts: ['html-interactivos'],
      blocks: [
        { type: 'p', text: 'El atributo `popover` convierte cualquier elemento en una **ventana emergente**, oculta al principio. Un botón con `popovertarget="id"` la abre y la cierra. Se cierra también con **Esc** o pulsando fuera. Sin una línea de JavaScript.' },
        { type: 'code', run: true, code: '<button popovertarget="ayuda">¿Qué es la cuota?</button>\n\n<div id="ayuda" popover>\n  <p>Lo que se paga al año para cubrir el seguro de las rutas.</p>\n</div>' },
        { type: 'p', text: '`<dialog>` es parecido pero pensado para **cuadros de diálogo** (confirmar, un formulario corto). Se abre con JavaScript (lo verás en el curso de JS), salvo que lleve `open`, que lo muestra desde el principio.' },
      ],
    },
    {
      id: 'datos', title: 'Fechas, resaltados y medidas', concepts: ['html-interactivos'],
      blocks: [
        { type: 'code', run: true, code: '<p>Próxima ruta: <time datetime="2026-12-12T09:00">sábado 12 a las 9:00</time>.</p>\n<p>Lleva <mark>casco homologado</mark>: es obligatorio.</p>\n\n<label for="subida">Subiendo fotos:</label>\n<progress id="subida" value="70" max="100">70 %</progress>\n\n<label for="deposito">Depósito:</label>\n<meter id="deposito" value="0.2" low="0.25" high="0.75" optimum="1">20 %</meter>' },
        {
          type: 'more', summary: 'Para qué sirve cada uno', items: [
            '`<time datetime="2026-12-12T09:00">`: una fecha que los programas (calendarios, buscadores) entienden; el texto de dentro es para las personas.',
            '`<mark>`: texto **resaltado** por relevancia (como un subrayador). No es lo mismo que `<strong>` (importancia).',
            '`<progress>`: el avance de una **tarea** (subir un archivo, completar un curso).',
            '`<meter>`: una **medida** dentro de un rango (batería, depósito, espacio en disco); con `low`, `high` y `optimum` el navegador la pinta en verde, amarillo o rojo.',
          ],
        },
      ],
    },
    { id: 'a1', activity: 'html-inter-predict' },
    { id: 'a2', activity: 'html-inter-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`<details>` + `<summary>`: desplegable; `open` lo abre; mismo `name` = acordeón.',
    '`popover` + `<button popovertarget>`: ventana emergente sin JavaScript.',
    '`<time datetime>`, `<mark>`, `<progress>` (avance) y `<meter>` (medida).',
  ],
};

export const LESSONS_M4B = [L_A11Y, L_INTERACTIVOS];

// ===================================================================== actividades
const T = 'Accesibilidad e interactivos';

export const ACTIVITIES_M4B = {
  'html-a11y-fix': {
    id: 'html-a11y-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: T,
    title: 'Cuatro barreras', difficulty: 3, xp: 35, concepts: ['html-a11y'],
    statement: 'Esta tarjeta tiene cuatro barreras de accesibilidad. Corrígelas:\n\n1. «Apuntarme» es un `div`: el teclado no llega. Debe ser un **botón**.\n2. El botón «✕» no dice qué hace: dale el nombre **Cerrar**.\n3. El emoji 🏍️ es decorativo: escóndelo al lector de pantalla.\n4. El enlace dice «aquí»: cambia su texto para que se entienda solo (que incluya **normas**).',
    starter: '<article class="tarjeta">\n  <button>✕</button>\n  <h2><span>🏍️</span> Ruta del sábado</h2>\n  <p>Lee las normas del club <a href="normas.html">aquí</a>.</p>\n  <div class="boton">Apuntarme</div>\n</article>',
    spec: {
      dom: [
        { label: '1. Apuntarme es un botón', selector: 'button', textIncludes: 'Apuntarme', msg: '«Apuntarme» debe ser un `<button>`, no un `div`.' },
        { label: '1. Sin falsos botones', selector: 'div.boton, div[role="button"]', min: 0, max: 0, msg: 'No dejes el `div` con aspecto de botón (ni lo arregles con `role`: usa `<button>`).' },
        { label: '2. Cerrar tiene nombre', selector: 'button[aria-label]', attr: 'aria-label', attrValue: 'Cerrar', msg: 'El botón «✕» necesita `aria-label="Cerrar"`.' },
        { label: '3. Emoji escondido', selector: 'h2 [aria-hidden="true"]', textIncludes: '🏍', msg: 'Pon `aria-hidden="true"` en el `span` del emoji.' },
        { label: '4. Enlace descriptivo', selector: 'a[href="normas.html"]', textIncludes: 'normas', msg: 'El texto del enlace debe entenderse solo: «Lee las normas del club», por ejemplo.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Una barrera por punto: elemento equivocado, nombre que falta, ruido para el lector y enlace sin contexto.' },
      { level: 'Razonamiento', text: 'Primera regla de ARIA: si hay un elemento nativo (`button`), úsalo antes que cualquier atributo.' },
      { level: 'Pseudocódigo', text: '<button aria-label="Cerrar">✕</button>\n<span aria-hidden="true">🏍️</span>\n<a href="normas.html">Lee las normas del club</a>\n<button>Apuntarme</button>', pre: true },
      { level: 'Ayuda técnica', text: 'El ejemplo de ARIA de la lección tiene los tres atributos.' },
    ],
    solution: { code: '<article class="tarjeta">\n  <button aria-label="Cerrar">✕</button>\n  <h2><span aria-hidden="true">🏍️</span> Ruta del sábado</h2>\n  <p><a href="normas.html">Lee las normas del club</a> antes de venir.</p>\n  <button>Apuntarme</button>\n</article>', explanation: 'Cada elemento hace lo que dice ser, y el lector de pantalla anuncia lo importante sin ruido.' },
    wrongs: [{ code: '<article class="tarjeta">\n  <button aria-label="Cerrar">✕</button>\n  <h2><span aria-hidden="true">🏍️</span> Ruta del sábado</h2>\n  <p><a href="normas.html">Lee las normas del club</a> antes de venir.</p>\n  <div class="boton" role="button" tabindex="0">Apuntarme</div>\n</article>', category: 'logica' }],
  },
  'html-a11y-build': {
    id: 'html-a11y-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'Una cabecera para todos', difficulty: 3, xp: 30, concepts: ['html-a11y', 'html-semantica'],
    statement: 'Escribe el principio de una página accesible:\n\n- como **primer elemento**, un enlace «Saltar al contenido» que lleve a `#contenido`;\n- un `header` con un `nav` llamado **Principal** (con `aria-label`) y tres enlaces: Inicio (`index.html`), Rutas (`rutas.html`) y Socias (`socias.html`);\n- estás en la página de Rutas: márcalo con `aria-current="page"`;\n- un `main` con `id="contenido"` y un `h1`.',
    starter: '',
    spec: {
      dom: [
        { label: 'Saltar al contenido, lo primero', selector: 'body > a:first-child[href="#contenido"]', msg: 'El primer elemento del `body` debe ser `<a href="#contenido">Saltar al contenido</a>`.' },
        { label: 'nav con nombre', selector: 'header nav', attr: 'aria-label', attrValue: 'Principal', msg: 'El `nav` (dentro del `header`) con `aria-label="Principal"`.' },
        { label: 'Tres enlaces', selector: 'nav a', min: 3, max: 3, msg: 'El menú tiene tres enlaces.' },
        { label: 'Página actual', selector: 'nav a[aria-current="page"]', min: 1, max: 1, msg: 'Marca un enlace (solo uno) con `aria-current="page"`.' },
        { label: 'La actual es Rutas', selector: 'nav a[aria-current="page"][href="rutas.html"]', msg: 'La página actual es Rutas.' },
        { label: 'Destino del salto', selector: 'main#contenido h1', msg: 'El `main` lleva `id="contenido"` y un `h1`.' },
      ],
      sinAvisos: true,
    },
    hints: [
      { level: 'Orientación', text: 'Orden: enlace de salto, cabecera con menú, contenido principal.' },
      { level: 'Razonamiento', text: 'El enlace de salto apunta a un `id`: el `main` debe tenerlo.' },
      { level: 'Pseudocódigo', text: 'a href="#contenido"\nheader > nav[aria-label] > a ×3 (uno con aria-current)\nmain#contenido > h1', pre: true },
      { level: 'Ayuda técnica', text: 'No escribas `<!DOCTYPE>` ni `<body>`: la comprobación mira el primer elemento del cuerpo.' },
    ],
    solution: { code: '<a href="#contenido">Saltar al contenido</a>\n<header>\n  <nav aria-label="Principal">\n    <a href="index.html">Inicio</a>\n    <a href="rutas.html" aria-current="page">Rutas</a>\n    <a href="socias.html">Socias</a>\n  </nav>\n</header>\n<main id="contenido">\n  <h1>Rutas</h1>\n</main>', explanation: 'Quien usa el teclado se salta el menú; quien usa lector sabe qué menú es y en qué página está.' },
    reference: ['<!DOCTYPE html>\n<html lang="es">\n  <head>\n    <meta charset="utf-8">\n    <title>Rutas</title>\n  </head>\n  <body>\n    <a href="#contenido">Saltar al contenido</a>\n    <header>\n      <nav aria-label="Principal">\n        <ul>\n          <li><a href="index.html">Inicio</a></li>\n          <li><a href="rutas.html" aria-current="page">Rutas</a></li>\n          <li><a href="socias.html">Socias</a></li>\n        </ul>\n      </nav>\n    </header>\n    <main id="contenido">\n      <h1>Rutas</h1>\n    </main>\n  </body>\n</html>'],
    wrongs: [{ code: '<header>\n  <nav aria-label="Principal">\n    <a href="index.html">Inicio</a>\n    <a href="rutas.html" aria-current="page">Rutas</a>\n    <a href="socias.html">Socias</a>\n  </nav>\n</header>\n<a href="#contenido">Saltar al contenido</a>\n<main id="contenido">\n  <h1>Rutas</h1>\n</main>', category: 'logica' }],
  },
  'html-inter-predict': {
    id: 'html-inter-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: T,
    title: '¿Qué se ve al abrir la página?', difficulty: 2, xp: 10, concepts: ['html-interactivos'],
    prompt: '¿Qué se ve al cargar la página, sin pulsar nada?',
    code: '<details>\n  <summary>Horario</summary>\n  <p>De 9:00 a 14:00.</p>\n</details>\n<button popovertarget="info">Info</button>\n<div id="info" popover>Abrimos en agosto.</div>',
    options: [
      { text: '«Horario» (con un triángulo) y el botón «Info»', correct: true },
      { text: 'Todo el texto', concept: 'html-interactivos', why: 'Sin `open`, el `details` empieza cerrado, y un `popover` empieza oculto.' },
      { text: 'Solo el botón «Info»', concept: 'html-interactivos', why: 'El `summary` siempre se ve: es lo que se pulsa para abrir.' },
    ],
    explain: ['`details` cerrado: solo su `summary`.', 'El `popover` está oculto hasta pulsar el botón.'],
  },
  'html-inter-build': {
    id: 'html-inter-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'Preguntas frecuentes', difficulty: 2, xp: 30, concepts: ['html-interactivos'],
    statement: 'Escribe la sección de preguntas frecuentes:\n\n- un `h2` **Preguntas frecuentes**;\n- **tres** `details` que formen un **acordeón** (mismo `name`), cada uno con su `summary` y un párrafo; el **primero**, abierto al cargar;\n- al final, un botón «Contacto» que abra una ventana emergente (`popover`) con `id="contacto"` y el correo del club.',
    starter: '',
    spec: {
      dom: [
        { label: 'Título', selector: 'h2', text: 'Preguntas frecuentes', msg: 'Falta el `h2` «Preguntas frecuentes».' },
        { label: 'Tres desplegables', selector: 'details', min: 3, max: 3, msg: 'Escribe tres `<details>`.' },
        { label: 'Cada uno con su summary', selector: 'details > summary', min: 3, msg: 'Cada `details` empieza con su `<summary>`.' },
        { label: 'Con respuesta', selector: 'details > p', min: 3, msg: 'Cada `details` lleva un párrafo con la respuesta.' },
        { label: 'Acordeón', selector: 'details[name]', min: 3, msg: 'Para que al abrir uno se cierren los demás, los tres llevan el mismo `name`.' },
        { label: 'El primero, abierto', selector: 'details:first-of-type[open]', msg: 'El primero empieza abierto: atributo `open`.' },
        { label: 'Solo el primero abierto', selector: 'details[open]', min: 1, max: 1, msg: 'Solo el primero debe empezar abierto.' },
        { label: 'Botón que abre', selector: 'button[popovertarget="contacto"]', text: 'Contacto', msg: '`<button popovertarget="contacto">Contacto</button>`.' },
        { label: 'Ventana emergente', selector: '#contacto[popover]', msg: 'La ventana: un elemento con `id="contacto"` y el atributo `popover`.' },
      ],
      sinAvisos: true,
    },
    hints: [
      { level: 'Orientación', text: 'Título, tres `details` iguales y, al final, botón + ventana.' },
      { level: 'Razonamiento', text: 'El acordeón se consigue con el mismo valor de `name` en los tres.' },
      { level: 'Pseudocódigo', text: 'h2\ndetails name="faq" open > summary + p\ndetails name="faq" > summary + p\ndetails name="faq" > summary + p\nbutton popovertarget="contacto"\ndiv#contacto popover', pre: true },
      { level: 'Ayuda técnica', text: 'Combina los ejemplos de `details` y de `popover` de la lección.' },
    ],
    solution: { code: '<h2>Preguntas frecuentes</h2>\n<details name="faq" open>\n  <summary>¿Necesito moto propia?</summary>\n  <p>No: algunas socias comparten la suya.</p>\n</details>\n<details name="faq">\n  <summary>¿Cuánto cuesta?</summary>\n  <p>La cuota es de 10 € al año.</p>\n</details>\n<details name="faq">\n  <summary>¿Hay que tener experiencia?</summary>\n  <p>No: hay rutas para empezar.</p>\n</details>\n<button popovertarget="contacto">Contacto</button>\n<div id="contacto" popover>\n  <p>Escríbenos a <a href="mailto:club@ejemplo.com">club@ejemplo.com</a>.</p>\n</div>', explanation: 'Un acordeón y una ventana emergente, sin una línea de JavaScript y accesibles con el teclado.' },
    wrongs: [{ code: '<h2>Preguntas frecuentes</h2>\n<details open>\n  <summary>¿Necesito moto propia?</summary>\n  <p>No.</p>\n</details>\n<details>\n  <summary>¿Cuánto cuesta?</summary>\n  <p>10 €.</p>\n</details>\n<details>\n  <summary>¿Experiencia?</summary>\n  <p>No.</p>\n</details>\n<button popovertarget="contacto">Contacto</button>\n<div id="contacto" popover><p>club@ejemplo.com</p></div>', category: 'logica' }],
  },
};

export const REVIEW_M4B = [
  { id: 'html-r-boton', concept: 'html-a11y', mode: 'choice', question: 'Un control que **te lleva** a otra página es…', options: [{ text: 'un enlace', correct: true }, { text: 'un botón' }], explain: 'Los botones hacen algo aquí.' },
  { id: 'html-r-tabindex', concept: 'html-a11y', mode: 'choice', question: '¿Qué valor de `tabindex` no deberías usar nunca?', options: [{ text: 'Uno positivo, como `tabindex="3"`', correct: true }, { text: '`0`' }, { text: '`-1`' }], explain: 'Rompe el orden natural del teclado.' },
  { id: 'html-r-arialabel', concept: 'html-a11y', mode: 'text', question: 'Completa para dar nombre a un botón de icono: `<button ___="Buscar">🔍</button>`', answer: 'aria-label', explain: 'El lector dirá «Buscar, botón».' },
  { id: 'html-r-details', concept: 'html-interactivos', mode: 'text', question: '¿Qué atributo hace que un `<details>` empiece abierto?', answer: 'open', explain: 'Sin él, empieza cerrado.' },
  { id: 'html-r-progress', concept: 'html-interactivos', mode: 'choice', question: 'Para mostrar cuánto falta para subir un archivo usas…', options: [{ text: '`<progress>`', correct: true }, { text: '`<meter>`' }], explain: '`meter` es para medidas en un rango (batería, depósito).' },
];
