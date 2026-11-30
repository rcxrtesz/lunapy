// HTML · Módulo 7 · Depuración y proyecto final.
// MDN «Debugging HTML» y, como cierre, un proyecto que reúne todo el curso (como el
// «Recipes» de The Odin Project): planificar → construir → revisar.

export const CONCEPTS_M7 = {
  'html-depurar': { name: 'Encontrar y corregir errores de HTML', short: 'Depurar' },
  'html-proyecto': { name: 'Planificar y construir una página completa', short: 'Proyecto' },
};

// ===================================================================== 7.1
const L_DEPURAR = {
  id: 'html-depurar', moduleId: 'html-m7', code: '7.2', title: 'Depurar HTML', minutes: 25, bonusXp: 25,
  teaser: 'El navegador nunca te dirá «error»: arregla lo que puede y sigue. Por eso los errores de HTML son silenciosos… y hay que saber buscarlos.',
  celebration: 'Ya tienes un método para encontrar errores de HTML aunque el navegador no los muestre.',
  objectives: ['Entender por qué el navegador «perdona» los errores', 'Usar los avisos del validador para encontrarlos', 'Seguir un método de revisión antes de dar una página por terminada'],
  prerequisites: ['Módulos 1–6'],
  steps: [
    {
      id: 'permisivo', title: 'Un lenguaje permisivo', concepts: ['html-depurar'],
      blocks: [
        { type: 'p', text: 'En Python, un error detiene el programa y te dice la línea. En HTML no: el navegador es **permisivo** y repara el código a su manera. La página «funciona»… pero quizá no como querías, y un lector de pantalla puede entenderla peor.' },
        { type: 'code', run: true, title: 'Ejecuta y lee los avisos', code: '<h1>Mi página</h2>\n<p>Un párrafo con <em>énfasis</p>\n<p id="intro">Hola</p>\n<p id="intro">Adiós</p>\n<img src="foto.jpg">' },
        { type: 'p', text: 'Herramientas para encontrarlos:' },
        {
          type: 'more', summary: 'Tu caja de herramientas', items: [
            'Los **avisos de la Vista previa** de Moonix: etiquetas sin cerrar o cruzadas, `id` repetidos, imágenes sin `alt`, bloques dentro de un párrafo.',
            'El **paso a paso**: muestra el árbol que ha construido el navegador. Si una caja no está donde esperabas, ahí está el error.',
            'El **validador del W3C** (validator.w3.org): revisa una página entera y explica cada error. Es la herramienta profesional de referencia.',
            'Las **herramientas de desarrollo** del navegador (F12 → Elementos): el árbol real de cualquier web.',
          ],
        },
      ],
    },
    {
      id: 'habituales', title: 'Los errores más habituales', concepts: ['html-depurar'],
      blocks: [
        {
          type: 'classify', id: 'html-q-errores', concept: 'html-depurar', labels: ['Correcto', 'Tiene un error'],
          okText: 'Tienes ojo de depuradora.', failText: 'Repasa: cierres, anidamiento, comillas, id únicos y alt.',
          question: '¿Este fragmento es correcto?',
          items: [
            { text: '<p>Hola <strong>mundo</p></strong>', valid: false, why: 'Cajas cruzadas: `strong` se cierra después de `p`.' },
            { text: '<img src="a.jpg" alt="">', valid: true, why: 'Imagen decorativa con `alt` vacío: correcto.' },
            { text: '<p><ul><li>Uno</li></ul></p>', valid: false, why: 'Un párrafo no puede contener una lista: el navegador cierra el `p` antes.' },
            { text: '<a href="#fin>Ir al final</a>', valid: false, why: 'Falta la comilla de cierre del `href`.' },
            { text: '<li><a href="/">Inicio</a></li>', valid: true, why: 'Enlace dentro de un elemento de lista: bien anidado.' },
          ],
        },
        {
          type: 'more', summary: 'Método de revisión antes de dar una página por terminada', items: [
            '1. ¿Hay **DOCTYPE**, `lang`, `charset` y `title`?',
            '2. ¿Los **títulos** forman una jerarquía sin saltos y hay un solo `h1`?',
            '3. ¿Cada **etiqueta** se cierra y no se cruza con otra? (avisos de la Vista previa)',
            '4. ¿Cada imagen tiene `alt`? ¿Cada campo, su `label`? ¿Cada enlace, un texto claro?',
            '5. ¿Las **zonas** (`header`, `nav`, `main`, `footer`) están bien elegidas?',
            '6. ¿Los `id` son únicos?',
          ],
        },
      ],
    },
    { id: 'a1', activity: 'html-dep-fix' },
    { id: 'a2', activity: 'html-dep-predict' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'El navegador repara el HTML sin avisar: los errores son silenciosos.',
    'Busca con los avisos de la Vista previa, el paso a paso, el validador del W3C y las herramientas del navegador.',
    'Revisa siempre: documento, títulos, cierres, accesibilidad, zonas e id.',
  ],
};

// ===================================================================== 7.2
const L_PROYECTO = {
  id: 'html-proyecto', moduleId: 'html-m7', code: '7.3', title: 'Proyecto final: tu página personal', minutes: 60, bonusXp: 60,
  teaser: 'Ha llegado el momento de juntarlo todo. Vas a planificar y construir una página completa, como lo haría una profesional.',
  celebration: '¡Has terminado el curso de HTML! Sabes estructurar cualquier contenido con significado. El siguiente paso natural es darle estilo con CSS.',
  objectives: ['Planificar una página antes de escribir código', 'Construir una página completa con todo lo aprendido', 'Revisarla con el método de depuración'],
  prerequisites: ['Lecciones 7.1 y 7.2'],
  steps: [
    {
      id: 'planificar', title: 'Primero se piensa', concepts: ['html-proyecto'],
      blocks: [
        { type: 'p', text: 'Antes de escribir una sola etiqueta: ¿qué **contenido** va a tener la página? ¿Cómo se **agrupa**? ¿Qué elemento corresponde a cada cosa? Un boceto en papel con cajas ahorra mucho tiempo.' },
        { type: 'code', code: '┌ header ─────────────────────┐\n│ h1 nombre · nav (índice)    │\n├ main ───────────────────────┤\n│ section «Sobre mí»: img, p  │\n│ section «Aficiones»: ul     │\n│ section «Horario»: table    │\n│ section «Contacto»: form    │\n├ footer ─────────────────────┤\n│ © y enlace mailto           │\n└─────────────────────────────┘', caption: 'Boceto de la página' },
        { type: 'callout', tone: 'tip', title: 'Ve por partes', text: 'Escribe el esqueleto, ejecuta, añade una sección, ejecuta… Si algo se rompe, sabrás que fue lo último que tocaste.' },
      ],
    },
    { id: 'a1', activity: 'html-proy-plan' },
    { id: 'a2', activity: 'html-proyecto-final' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Planifica el contenido y las cajas antes de escribir.',
    'Construye por partes y comprueba cada paso.',
    'Revisa con el método de depuración antes de darla por terminada.',
    'Siguiente paso: el curso de CSS, para darle estilo.',
  ],
};

export const LESSONS_M7 = [L_DEPURAR, L_PROYECTO];

// ===================================================================== actividades
const T = 'Proyecto';

export const ACTIVITIES_M7 = {
  'html-dep-fix': {
    id: 'html-dep-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: T,
    title: 'Cinco errores silenciosos', difficulty: 3, xp: 35, concepts: ['html-depurar'],
    statement: 'Esta página se ve casi bien, pero tiene **cinco** errores. Ejecuta, lee los avisos y usa el método de revisión. Pista: un cierre equivocado, una lista dentro de un párrafo, un `id` repetido, una imagen sin `alt` y una etiqueta sin cerrar.',
    starter: '<h1>Club de lectura</h2>\n<p>Este mes leemos:\n  <ul>\n    <li>La sombra del viento</li>\n    <li>Nada</li>\n  </ul>\n</p>\n<h2 id="lugar">Dónde</h2>\n<p id="lugar">En la biblioteca, sala <strong>3.</p>\n<img src="biblioteca.jpg">',
    spec: {
      dom: [
        { label: 'h1 bien cerrado', selector: 'h1', text: 'Club de lectura', msg: 'El `h1` se cierra con `</h2>`: ciérralo con `</h1>`.' },
        { label: 'Lista fuera del párrafo', selector: 'ul', msg: 'Falta la lista.' },
        { label: 'id único', selector: '#lugar', min: 1, max: 1, msg: 'El `id="lugar"` está repetido: quítaselo al párrafo (o cámbialo).' },
        { label: 'Imagen con alt', selector: 'img[alt]', msg: 'La imagen necesita `alt`.' },
        { label: 'strong solo en «3.»', selector: 'strong', text: '3.', msg: '`strong` debe cerrarse justo después de «3.».' },
      ],
      sinAvisos: true,
      must: [
        { re: '</h1>', msg: 'Escribe el cierre correcto `</h1>`.', title: 'Cierre equivocado', category: 'comprension' },
        { re: '3\\.</strong>\\s*</p>', msg: 'Cierra `</strong>` antes de `</p>`.', title: 'Etiqueta sin cerrar', category: 'comprension' },
        { re: '^(?![\\s\\S]*<p>[^<]*<ul)', msg: 'La lista sigue escrita dentro del párrafo: cierra el `<p>` antes de la lista (y quita el `</p>` sobrante del final).', title: 'Lista dentro de un párrafo', category: 'comprension' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Pulsa Ejecutar: los avisos de la Vista previa señalan casi todos los errores con su línea.' },
      { level: 'Razonamiento', text: 'Ve aviso por aviso. Para la lista: ¿puede un párrafo contener una lista?' },
      { level: 'Pseudocódigo', text: 'h1 … </h1>\np Este mes leemos: </p>\nul …\nh2#lugar\np (sin id) … <strong>3.</strong></p>\nimg alt', pre: true },
      { level: 'Ayuda técnica', text: 'Cierra el primer párrafo después de «leemos:» y borra el `</p>` que hay tras la lista.' },
    ],
    solution: { code: '<h1>Club de lectura</h1>\n<p>Este mes leemos:</p>\n<ul>\n  <li>La sombra del viento</li>\n  <li>Nada</li>\n</ul>\n<h2 id="lugar">Dónde</h2>\n<p>En la biblioteca, sala <strong>3.</strong></p>\n<img src="biblioteca.jpg" alt="Sala de lectura con estanterías y mesas largas">', explanation: 'Cada aviso corresponde a un error que el navegador reparaba en silencio.' },
  },
  'html-proy-plan': {
    id: 'html-proy-plan', type: 'order', kindLabel: 'Ordena los pasos', topic: T,
    title: 'El plan de trabajo', difficulty: 1, xp: 15, concepts: ['html-proyecto'],
    statement: 'Ordena el proceso para construir una página. Piensa en qué necesita cada paso de los anteriores.',
    stages: [{
      title: 'Ordena el proceso',
      items: [
        { id: 'p1', text: 'Decidir qué contenido tendrá la página', after: [] },
        { id: 'p2', text: 'Hacer un boceto con las zonas y secciones', after: ['p1'], why: 'Para agrupar el contenido en cajas, primero hay que saber qué contenido hay.' },
        { id: 'p3', text: 'Escribir el esqueleto del documento', after: ['p2'], why: 'El boceto dice qué zonas tendrá el esqueleto.' },
        { id: 'p4', text: 'Rellenar las secciones una a una, ejecutando cada vez', after: ['p3'], why: 'Las secciones van dentro del esqueleto.' },
        { id: 'p5', text: 'Revisar con el método de depuración', after: ['p4'], why: 'Solo se puede revisar lo que ya está escrito.' },
      ],
      success: 'Pensar → planificar → construir por partes → revisar: el mismo ciclo que en cualquier programa.',
    }],
  },
  'html-proyecto-final': {
    id: 'html-proyecto-final', type: 'code', variant: 'build', kindLabel: 'Proyecto final', topic: T,
    title: 'Tu página personal', difficulty: 3, xp: 100, concepts: ['html-proyecto', 'html-documento', 'html-semantica', 'html-tablas', 'html-form', 'html-imagenes', 'html-enlaces', 'html-listas'],
    statement: 'Construye tu página personal siguiendo el boceto de la lección. Requisitos:\n\n- **Documento** completo (DOCTYPE, `lang`, `charset`, `title`).\n- **header** con un `h1` y un **nav** con enlaces internos a las secciones.\n- **main** con al menos **cuatro** `section`, cada una con `id` y su `h2`:\n  - una con una **imagen** accesible (con `alt`, `width` y `height`) y un párrafo;\n  - una con una **lista**;\n  - una con una **tabla** con `caption` y encabezados con `scope`;\n  - una con un **formulario** con al menos dos campos etiquetados y un botón.\n- **footer** con un enlace `mailto:`.\n- Sin errores: la Vista previa no debe mostrar avisos.',
    starter: '',
    spec: {
      dom: [
        { label: 'Documento completo', doctype: true, msg: 'Empieza por el esqueleto completo con `<!DOCTYPE html>`.' },
        { label: 'lang, charset y title', selector: 'html[lang] head meta[charset] ~ title, html[lang] head title', msg: 'Faltan `lang`, `charset` o `title`.' },
        { label: 'header con h1', selector: 'header h1', min: 1, max: 1, msg: 'El `header` lleva el único `h1`.' },
        { label: 'nav con enlaces internos', selector: 'nav a[href^="#"]', min: 3, msg: 'El `nav` tiene al menos tres enlaces internos (`#…`).' },
        { label: 'Cuatro section con id y h2', selector: 'main section[id] > h2', min: 4, msg: 'Dentro de `main`, al menos cuatro `section` con `id` y su `h2`.' },
        { label: 'Imagen accesible', selector: 'main img[alt][width][height]', msg: 'Una imagen con `alt`, `width` y `height`.' },
        { label: 'Lista', selector: 'main section ul li, main section ol li', min: 2, msg: 'Una sección con una lista.' },
        { label: 'Tabla accesible', selector: 'main table > caption', msg: 'Una tabla con `caption` y `th` con `scope`.' },
        { label: 'th con scope', selector: 'main table th[scope]', min: 2, msg: 'Los encabezados de la tabla llevan `scope`.' },
        { label: 'Formulario etiquetado', selector: 'main form label', min: 2, msg: 'Un formulario con al menos dos campos etiquetados.' },
        { label: 'Botón del formulario', selector: 'main form button', msg: 'El formulario necesita un botón.' },
        { label: 'footer con mailto', selector: 'footer a[href^="mailto:"]', msg: 'El `footer` lleva un enlace `mailto:`.' },
        { label: 'Enlaces que llevan a algún sitio', selector: 'nav a[href^="#"]', msg: 'Comprueba que cada enlace del índice apunta a un `id` que existe.' },
      ],
      sinAvisos: true,
    },
    hints: [
      { level: 'Orientación', text: 'Sigue el boceto de la lección y construye por partes, ejecutando tras cada sección.' },
      { level: 'Razonamiento', text: 'Cada sección del índice es un enlace `#id` que apunta al `id` de una `section`.' },
      { level: 'Pseudocódigo', text: 'esqueleto\nheader: h1, nav(a#…)\nmain: section#sobre-mi, #aficiones, #horario, #contacto\nfooter: a mailto', pre: true },
      { level: 'Ayuda técnica', text: 'Reutiliza tus soluciones de los retos: presentación, tabla de planetas y formulario de opinión.' },
    ],
    solution: {
      code: '<!DOCTYPE html>\n<html lang="es">\n  <head>\n    <meta charset="utf-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1">\n    <title>Luna · Página personal</title>\n  </head>\n  <body>\n    <header>\n      <h1>Luna</h1>\n      <nav>\n        <ul>\n          <li><a href="#sobre-mi">Sobre mí</a></li>\n          <li><a href="#aficiones">Aficiones</a></li>\n          <li><a href="#horario">Horario</a></li>\n          <li><a href="#contacto">Contacto</a></li>\n        </ul>\n      </nav>\n    </header>\n    <main>\n      <section id="sobre-mi">\n        <h2>Sobre mí</h2>\n        <img src="yo.jpg" alt="Luna con su moto en la puerta del instituto" width="300" height="300">\n        <p>Estudio programación y me encantan las motos.</p>\n      </section>\n      <section id="aficiones">\n        <h2>Aficiones</h2>\n        <ul>\n          <li>Motos</li>\n          <li>Lectura</li>\n          <li>Programar</li>\n        </ul>\n      </section>\n      <section id="horario">\n        <h2>Horario</h2>\n        <table>\n          <caption>Mi semana</caption>\n          <thead>\n            <tr><th scope="col">Día</th><th scope="col">Actividad</th></tr>\n          </thead>\n          <tbody>\n            <tr><th scope="row">Lunes</th><td>Clase de HTML</td></tr>\n            <tr><th scope="row">Sábado</th><td>Ruta en moto</td></tr>\n          </tbody>\n        </table>\n      </section>\n      <section id="contacto">\n        <h2>Contacto</h2>\n        <form action="/contacto" method="post">\n          <p><label for="nombre">Nombre</label> <input id="nombre" name="nombre" required></p>\n          <p><label for="mensaje">Mensaje</label><br><textarea id="mensaje" name="mensaje" required></textarea></p>\n          <button>Enviar</button>\n        </form>\n      </section>\n    </main>\n    <footer>\n      <p>© 2026 Luna · <a href="mailto:hola@ejemplo.com">hola@ejemplo.com</a></p>\n    </footer>\n  </body>\n</html>',
      explanation: 'Todo el curso en una página: documento, zonas semánticas, secciones con índice, imagen, lista, tabla y formulario accesibles.',
    },
  },
  'html-dep-predict': {
    id: 'html-dep-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: T,
    title: '¿Qué repara el navegador?', difficulty: 3, xp: 15, concepts: ['html-depurar'],
    prompt: 'El navegador no da error. ¿Cuántos párrafos (`p`) hay en el árbol que construye?',
    code: '<p>Lista de la compra:\n<ul>\n  <li>Pan</li>\n  <li>Leche</li>\n</ul>\n</p>',
    options: [
      { text: '2: el primero, cerrado antes de la lista, y uno vacío creado por el </p> suelto', correct: true },
      { text: '1, con la lista dentro', concept: 'html-depurar', why: 'Un `p` no puede contener una lista: el navegador lo cierra justo antes del `ul`.' },
      { text: '0: la página no se muestra', concept: 'html-depurar', why: 'HTML es permisivo: siempre muestra algo, reparando a su manera.' },
    ],
    explain: ['Al llegar al `ul`, el navegador cierra el párrafo.', 'El `</p>` del final no tiene pareja: el navegador crea un `<p></p>` vacío.', 'Compruébalo con Paso a paso.'],
  },
};

export const REVIEW_M7 = [
  { id: 'html-r-permisivo', concept: 'html-depurar', mode: 'choice', question: 'Si olvidas cerrar un `<strong>`, ¿qué hace el navegador?', options: [{ text: 'Lo repara a su manera, sin avisar', correct: true }, { text: 'Muestra un error y no carga la página' }], explain: 'HTML es permisivo: los errores son silenciosos.' },
  { id: 'html-r-p-lista', concept: 'html-depurar', mode: 'choice', question: '¿Puede un `<p>` contener una `<ul>`?', options: [{ text: 'No', correct: true }, { text: 'Sí' }], explain: 'El navegador cierra el párrafo antes de la lista.' },
];
