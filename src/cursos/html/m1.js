// HTML · Módulo 1 · Fundamentos: etiquetas, atributos y estructura del documento.
// Orden basado en MDN «Structuring content with HTML» (Basic HTML syntax → What's in the head?)
// y The Odin Project (Elements and tags → HTML boilerplate): primero la pieza mínima
// (el elemento), después cómo se configura (atributos) y por último el documento completo.

export const CONCEPTS_M1 = {
  'html-etiquetas': { name: 'Etiquetas y elementos', short: 'Etiquetas' },
  'html-anidar': { name: 'Anidar elementos correctamente', short: 'Anidar' },
  'html-espacios': { name: 'Espacios, saltos de línea y comentarios', short: 'Espacios' },
  'html-atributos': { name: 'Atributos: nombre y valor', short: 'Atributos' },
  'html-documento': { name: 'Estructura del documento (DOCTYPE, head, body)', short: 'Documento' },
  'html-head': { name: 'Metadatos en el head', short: 'Head' },
};

// ===================================================================== 1.1
const L_ETIQUETAS = {
  id: 'html-etiquetas', moduleId: 'html-m1', code: '1.1', title: 'Etiquetas, elementos y anidamiento', minutes: 25, bonusXp: 20,
  teaser: 'Una página web es texto con «etiquetas» que le dicen al navegador qué es cada cosa. Hoy aprenderás la pieza básica de todo HTML: el elemento.',
  celebration: 'Ya sabes escribir elementos, anidarlos sin cruzarlos y entiendes cómo trata el navegador los espacios.',
  objectives: [
    'Explicar qué hace HTML (y qué no hace)',
    'Distinguir etiqueta de apertura, de cierre y elemento',
    'Anidar elementos sin cruzarlos',
    'Predecir cómo trata el navegador los espacios y los saltos de línea',
  ],
  prerequisites: ['Ninguno'],
  steps: [
    {
      id: 'que-es', title: '¿Qué es HTML?', concepts: ['html-etiquetas'],
      blocks: [
        { type: 'p', text: 'Cuando abres una web, el navegador recibe un archivo de **texto**. Ese texto lleva unas marcas, las **etiquetas**, que le dicen qué es cada trozo: «esto es un título», «esto es un párrafo», «esto es importante».' },
        { type: 'p', text: 'Por eso HTML es un lenguaje de **marcado**, no de programación: no calcula ni toma decisiones. Su trabajo es dar **estructura y significado** al contenido. Del aspecto se encarga CSS y del comportamiento, JavaScript.' },
        { type: 'code', run: true, code: '<h1>Mi primera página</h1>\n<p>Hola, estoy aprendiendo HTML.</p>' },
        {
          type: 'five', items: {
            'Qué es': 'Un lenguaje para marcar qué es cada parte del contenido.',
            'Para qué sirve': 'Para que el navegador, los buscadores y los lectores de pantalla entiendan la página.',
            'Cómo funciona': 'Rodeas el contenido con una etiqueta de apertura y otra de cierre.',
            'Cuándo usarlo': 'Siempre que hay una página web: es su esqueleto.',
            'Errores típicos': 'Olvidar cerrar una etiqueta o cerrarlas en el orden equivocado.',
          },
        },
        {
          type: 'check', id: 'html-q-capas', concept: 'html-etiquetas', mode: 'choice',
          question: 'Quieres que un título se vea **en color morado**. ¿De qué se encarga HTML?',
          options: [
            { text: 'De decir que ese texto es un título', correct: true },
            { text: 'De pintarlo de morado', why: 'El aspecto (colores, tamaños, posiciones) es cosa de CSS. HTML solo dice **qué es** cada cosa.' },
            { text: 'De las dos cosas', why: 'Podría hacerse a la fuerza, pero la idea es separar: HTML el significado, CSS el aspecto.' },
          ],
        },
      ],
    },
    {
      id: 'elemento', title: 'Etiqueta y elemento', concepts: ['html-etiquetas'],
      blocks: [
        { type: 'p', text: 'Casi todas las etiquetas van por parejas: la de **apertura** `<p>` y la de **cierre** `</p>`, que lleva una barra. Todo junto (apertura + contenido + cierre) forma un **elemento**.' },
        { type: 'code', code: '<p>Me gusta el chocolate.</p>', caption: '<p> abre · «Me gusta el chocolate.» es el contenido · </p> cierra' },
        { type: 'p', text: 'Algunos elementos no tienen contenido: se llaman **elementos vacíos** y no se cierran. Por ejemplo, `<br>` hace un salto de línea.' },
        { type: 'code', run: true, code: '<p>Calle de la Luna, 3<br>Madrid</p>' },
        { type: 'callout', tone: 'info', title: 'Mayúsculas', text: 'Al navegador le da igual `<P>` que `<p>`, pero la costumbre (y lo que verás en todas partes) es escribir las etiquetas **en minúscula**.' },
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
      id: 'anidar', title: 'Anidar: cajas dentro de cajas', concepts: ['html-anidar'],
      blocks: [
        { type: 'p', text: 'Un elemento puede ir **dentro** de otro. Aquí, `<strong>` (texto importante) va dentro del párrafo:' },
        { type: 'code', run: true, code: '<p>No olvides la <strong>llave</strong> al salir.</p>' },
        { type: 'p', text: 'La regla es la de las muñecas rusas: **la última que abres es la primera que cierras**. Si las cajas se cruzan, el código está mal anidado.' },
        { type: 'code', code: '<p>Esto es <strong>muy</strong> importante</p>   ✓\n<p>Esto es <strong>muy</p> importante</strong>   ✗' },
        { type: 'p', text: 'Pulsa **Siguiente** para ver cómo el navegador va construyendo la página, caja a caja. A ese árbol de cajas se le llama **DOM**.' },
        { type: 'trace', code: '<h1>Recetas</h1>\n<p>Hoy toca <strong>tortilla</strong>.</p>' },
        { type: 'callout', tone: 'tip', title: 'El navegador perdona… pero no adivina', text: 'Si te equivocas, el navegador intenta arreglarlo a su manera y la página puede verse distinta de lo que esperas. La **Vista previa** de Moonix te avisa de las etiquetas sin cerrar.' },
        { type: 'code', run: true, title: 'Ejecuta y lee el aviso', code: '<p>Este párrafo tiene <strong>negrita sin cerrar</p>\n<p>¿Y este otro también sale en negrita?</p>' },
        {
          type: 'check', id: 'html-q-anidar', concept: 'html-anidar', mode: 'choice',
          question: '¿Cuál está bien anidado?',
          options: [
            { text: '`<p><strong>Hola</strong></p>`', correct: true },
            { text: '`<p><strong>Hola</p></strong>`', why: '`strong` se abrió dentro de `p`, así que tiene que cerrarse antes que `p`.' },
            { text: '`<strong><p>Hola</strong></p>`', why: 'Las cajas se cruzan: `p` está dentro de `strong` pero se cierra después.' },
          ],
        },
      ],
    },
    {
      id: 'espacios', title: 'Espacios, saltos de línea y comentarios', concepts: ['html-espacios'],
      blocks: [
        { type: 'p', text: 'Una sorpresa habitual: el navegador **junta todos los espacios y saltos de línea** seguidos en un único espacio. Pulsar Intro en el código no hace un salto de línea en la página.' },
        { type: 'code', run: true, code: '<p>Hola,\n\n      ¿qué      tal?</p>' },
        { type: 'p', text: 'Por eso las líneas y la sangría del código son para **ti**: te ayudan a leer qué está dentro de qué. Para separar cosas en la página se usan elementos: varios párrafos, `<br>`…' },
        { type: 'p', text: 'Los **comentarios** son notas para quien lee el código; el navegador los ignora. Se escriben entre `<!--` y `-->`.' },
        { type: 'code', run: true, code: '<!-- Esto no se ve en la página -->\n<p>Esto sí se ve.</p>' },
        {
          type: 'check', id: 'html-q-espacios', concept: 'html-espacios', mode: 'choice',
          question: '¿Cómo se verá `<p>uno      dos</p>`?',
          options: [
            { text: '«uno dos», con un solo espacio', correct: true },
            { text: '«uno      dos», con todos los espacios', why: 'El navegador junta los espacios seguidos en uno.' },
            { text: '«unodos», sin espacio', why: 'No los quita del todo: deja uno.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'html-predict' },
    { id: 'a2', activity: 'html-complete' },
    { id: 'a3', activity: 'html-fix' },
    { id: 'a4', activity: 'html-build-nota' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'HTML marca **qué es** cada parte del contenido; el aspecto es cosa de CSS.',
    'Elemento = etiqueta de apertura + contenido + etiqueta de cierre. Los elementos vacíos (`<br>`) no se cierran.',
    'Se anidan como cajas: la última que abres es la primera que cierras.',
    'Los espacios y saltos de línea seguidos se convierten en un solo espacio.',
    'Los comentarios `<!-- … -->` son notas que el navegador ignora.',
  ],
};

// ===================================================================== 1.2
const L_ATRIBUTOS = {
  id: 'html-atributos', moduleId: 'html-m1', code: '1.2', title: 'Atributos: información extra para un elemento', minutes: 20, bonusXp: 20,
  teaser: 'Los elementos pueden llevar datos extra: a dónde lleva un enlace, en qué idioma está un texto… Esos datos se escriben como atributos.',
  celebration: 'Ya sabes escribir atributos sin errores de sintaxis, y los necesitarás en casi todas las lecciones que vienen.',
  objectives: ['Escribir atributos con la forma nombre="valor"', 'Poner varios atributos en un elemento', 'Reconocer los errores de sintaxis más comunes'],
  prerequisites: ['Lección 1.1'],
  steps: [
    {
      id: 'que-son', title: '¿Qué es un atributo?', concepts: ['html-atributos'],
      blocks: [
        { type: 'p', text: 'Un **atributo** da información extra sobre un elemento. Se escribe **dentro de la etiqueta de apertura**, con la forma `nombre="valor"`.' },
        { type: 'code', code: '<p title="Nota del autor">Pasa el ratón por encima de este párrafo.</p>', caption: 'title es el nombre del atributo · "Nota del autor" es su valor' },
        { type: 'code', run: true, code: '<p title="Nota del autor">Pasa el ratón por encima de este párrafo.</p>' },
        { type: 'p', text: 'Algunos elementos **necesitan** atributos para funcionar. Un enlace `<a>` sin `href` no lleva a ningún sitio (los verás a fondo en el módulo 3):' },
        { type: 'code', run: true, code: '<p>Aprende más en <a href="https://developer.mozilla.org/es/">MDN</a>.</p>' },
        {
          type: 'check', id: 'html-q-donde', concept: 'html-atributos', mode: 'choice',
          question: '¿Dónde se escriben los atributos?',
          options: [
            { text: 'En la etiqueta de apertura', correct: true },
            { text: 'En la etiqueta de cierre', why: 'La de cierre nunca lleva atributos: solo `</p>`.' },
            { text: 'Entre las dos, junto al contenido', why: 'Lo que va entre las etiquetas es contenido visible, no atributos.' },
          ],
        },
      ],
    },
    {
      id: 'sintaxis', title: 'Reglas de escritura', concepts: ['html-atributos'],
      blocks: [
        { type: 'p', text: 'Las reglas son pocas pero estrictas: un **espacio** entre el nombre de la etiqueta y cada atributo, `=` sin espacios alrededor (por costumbre) y el valor **entre comillas**.' },
        { type: 'code', code: '<p lang="en" title="Saludo en inglés">Hello!</p>', caption: 'Dos atributos, separados por un espacio' },
        { type: 'more', summary: 'Atributos booleanos', items: ['Algunos atributos no necesitan valor: basta con escribirlos. Por ejemplo, `<input disabled>` crea un campo desactivado.', 'Si están, cuentan como «sí»; si no están, como «no».'] },
        {
          type: 'classify', id: 'html-q-sintaxis', concept: 'html-atributos', labels: ['Correcto', 'Incorrecto'],
          okText: 'Dominas la sintaxis de los atributos.', failText: 'Repasa las reglas: espacio antes de cada atributo, = y valor entre comillas.',
          question: '¿Está bien escrito el atributo?',
          items: [
            { text: '<p lang="es">', valid: true, why: 'Nombre, igual y valor entre comillas.' },
            { text: '<p lang=es">', valid: false, why: 'Falta la comilla de apertura.' },
            { text: '<plang="es">', valid: false, why: 'Falta el espacio: el navegador lee una etiqueta llamada `plang`.' },
            { text: '</p lang="es">', valid: false, why: 'La etiqueta de cierre no lleva atributos.' },
            { text: '<p title="Hola" lang="es">', valid: true, why: 'Dos atributos separados por un espacio.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'html-attr-complete' },
    { id: 'a2', activity: 'html-attr-fix' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Un atributo añade información a un elemento: `nombre="valor"`.',
    'Va en la etiqueta de **apertura**, separado por un espacio.',
    'Puede haber varios atributos; el orden da igual.',
    'Algunos elementos los necesitan para funcionar (como `href` en `<a>`).',
  ],
};

// ===================================================================== 1.3
const L_DOCUMENTO = {
  id: 'html-documento', moduleId: 'html-m1', code: '1.3', title: 'La estructura de un documento', minutes: 25, bonusXp: 25,
  teaser: 'Hasta ahora has escrito trozos de página. Una página completa tiene siempre el mismo esqueleto: hoy lo montarás pieza a pieza.',
  celebration: 'Ya sabes escribir de memoria el esqueleto de cualquier página y para qué sirve cada parte.',
  objectives: ['Escribir la estructura mínima de un documento HTML', 'Distinguir lo que va en `<head>` de lo que va en `<body>`', 'Explicar para qué sirven DOCTYPE, lang, charset, title y viewport'],
  prerequisites: ['Lecciones 1.1 y 1.2'],
  steps: [
    {
      id: 'esqueleto', title: 'El esqueleto', concepts: ['html-documento'],
      blocks: [
        { type: 'p', text: 'Todas las páginas comparten esta estructura. `<head>` guarda información **sobre** la página y `<body>` contiene **lo que se ve**.' },
        { type: 'code', run: true, code: '<!DOCTYPE html>\n<html lang="es">\n  <head>\n    <meta charset="utf-8">\n    <title>Mi página</title>\n  </head>\n  <body>\n    <h1>Bienvenida</h1>\n    <p>Esto sí se ve.</p>\n  </body>\n</html>' },
        { type: 'p', text: 'Recórrelo paso a paso: fíjate en que `<title>` está dentro de `<head>` y no aparece en la vista previa.' },
        { type: 'trace', code: '<!DOCTYPE html>\n<html lang="es">\n  <head>\n    <meta charset="utf-8">\n    <title>Mi página</title>\n  </head>\n  <body>\n    <h1>Bienvenida</h1>\n  </body>\n</html>' },
        {
          type: 'check', id: 'html-q-body', concept: 'html-documento', mode: 'choice',
          question: '¿Dónde va el texto que quieres que se vea en la página?',
          options: [
            { text: 'Dentro de `<body>`', correct: true },
            { text: 'Dentro de `<head>`', why: '`head` guarda información sobre la página, no el contenido visible.' },
            { text: 'Dentro de `<title>`', why: '`title` solo cambia el texto de la pestaña.' },
          ],
        },
      ],
    },
    {
      id: 'piezas', title: 'Para qué sirve cada pieza', concepts: ['html-head', 'html-documento'],
      blocks: [
        {
          type: 'more', summary: 'Las piezas, una a una', items: [
            '`<!DOCTYPE html>`: avisa al navegador de que es HTML moderno. Sin él, entra en un «modo de compatibilidad» antiguo y algunas cosas se ven raras.',
            '`<html lang="es">`: la raíz del documento. `lang` dice el idioma: los lectores de pantalla lo usan para pronunciar bien y los traductores, para saber de qué idioma partir.',
            '`<meta charset="utf-8">`: la codificación de caracteres. Sin ella, las tildes y la ñ pueden salir como símbolos raros.',
            '`<title>`: el texto de la pestaña, de los favoritos y de los resultados de los buscadores.',
            '`<meta name="viewport" content="width=device-width, initial-scale=1">`: hace que la página se adapte al ancho del móvil en lugar de verse diminuta.',
          ],
        },
        { type: 'callout', tone: 'tip', title: 'No hace falta memorizarlo hoy', text: 'Lo escribirás tantas veces que te saldrá solo. Lo importante ahora es entender **por qué** está cada pieza.' },
        {
          type: 'check', id: 'html-q-charset', concept: 'html-head', mode: 'choice',
          question: 'Tu página muestra «AdiÃ³s» en lugar de «Adiós». ¿Qué falta casi seguro?',
          options: [
            { text: '`<meta charset="utf-8">`', correct: true },
            { text: '`lang="es"`', why: '`lang` indica el idioma, pero no cómo se codifican los caracteres.' },
            { text: '`<!DOCTYPE html>`', why: 'El DOCTYPE afecta al modo de dibujo, no a las tildes.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'html-doc-predict' },
    { id: 'a2', activity: 'html-doc-order' },
    { id: 'a3', activity: 'html-doc-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Esqueleto: `<!DOCTYPE html>`, `<html lang>`, `<head>` y `<body>`.',
    '`<head>`: información sobre la página (charset, title, viewport). No se ve.',
    '`<body>`: todo lo visible.',
    '`<meta charset="utf-8">` evita problemas con tildes y eñes.',
  ],
};

export const LESSONS_M1 = [L_ETIQUETAS, L_ATRIBUTOS, L_DOCUMENTO];

// ===================================================================== actividades
const T = 'Fundamentos';
const ESQUELETO = (cuerpo, titulo = 'Mi página') => `<!DOCTYPE html>\n<html lang="es">\n  <head>\n    <meta charset="utf-8">\n    <title>${titulo}</title>\n  </head>\n  <body>\n${cuerpo}\n  </body>\n</html>`;

export const ACTIVITIES_M1 = {
  // ---- 1.1
  'html-predict': {
    id: 'html-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: T,
    title: 'El poema aplastado', difficulty: 1, xp: 10, concepts: ['html-espacios'],
    prompt: 'Alguien ha escrito un poema con saltos de línea en el código. **¿Cómo se verá en la página?**',
    code: '<p>Caminante,\nno hay camino,\nse hace camino al andar.</p>',
    options: [
      { text: 'Todo en una línea: «Caminante, no hay camino, se hace camino al andar.»', correct: true },
      { text: 'En tres líneas, como en el código', concept: 'html-espacios', why: 'Los saltos de línea del código se convierten en un espacio. Para partir líneas dentro de un párrafo hace falta `<br>`.' },
      { text: 'Tres párrafos separados', concept: 'html-etiquetas', why: 'Solo hay un elemento `<p>`: un único párrafo.' },
    ],
    explain: ['El navegador lee el texto del párrafo.', 'Cada salto de línea cuenta como un espacio.', 'Resultado: un único párrafo en una línea (o las que quepan en el ancho de la pantalla).'],
  },
  'html-complete': {
    id: 'html-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: T,
    title: 'La ficha del club', difficulty: 1, xp: 15, concepts: ['html-etiquetas'],
    statement: 'Sustituye cada `___` para que la página tenga un **título principal** «Club de lectura» y un **párrafo** «Nos vemos los jueves».',
    starter: '<___>Club de lectura</h1>\n<p>Nos vemos los jueves</___>',
    spec: {
      blanks: true,
      dom: [
        { label: 'Título h1', selector: 'h1', max: 1, text: 'Club de lectura', msg: 'Falta un `<h1>` con el texto exacto «Club de lectura».' },
        { label: 'Párrafo', selector: 'p', text: 'Nos vemos los jueves', msg: 'Falta un párrafo `<p>` con «Nos vemos los jueves».' },
        { label: 'El párrafo no está dentro del título', selector: 'h1 p', min: 0, max: 0, msg: 'El párrafo ha quedado dentro del h1: revisa que cada etiqueta se cierre con su pareja.' },
      ],
      must: [{ re: '</p>', msg: 'El navegador lo ha arreglado solo, pero escribe tú el cierre `</p>`: así el código dice exactamente lo que quieres.', title: 'Falta escribir un cierre', category: 'comprension' }],
    },
    hints: [
      { level: 'Orientación', text: 'Mira las parejas: el primer hueco abre lo que se cierra con `</h1>`; el segundo cierra lo que abre `<p>`.' },
      { level: 'Razonamiento', text: 'Una etiqueta de cierre es igual que la de apertura, pero con una barra: `<x>` … `</x>`.' },
      { level: 'Pseudocódigo', text: 'abrir h1 · texto · cerrar h1\nabrir p · texto · cerrar p', pre: true },
      { level: 'Ayuda técnica', text: 'Primer hueco: `h1`. Segundo hueco: `/p`.' },
    ],
    solution: { code: '<h1>Club de lectura</h1>\n<p>Nos vemos los jueves</p>', explanation: 'Cada etiqueta de apertura tiene su cierre con el mismo nombre y una barra.' },
    wrongs: [
      { code: '<h1>Club de lectura</h1>\n<p>Nos vemos los jueves', category: 'comprension' },
      { code: '<h2>Club de lectura</h2>\n<p>Nos vemos los jueves</p>', category: 'logica' },
    ],
  },
  'html-fix': {
    id: 'html-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: T,
    title: 'La lista de la compra', difficulty: 2, xp: 20, concepts: ['html-anidar'],
    statement: 'La palabra «leche» debería ir en **negrita** (`<strong>`) y **solo** ella. Pero hay un error de anidamiento y la negrita «se escapa» al resto de la página. Ejecuta, lee el aviso y corrígelo.',
    starter: '<h1>Lista de la compra</h1>\n<p>No te olvides de la <strong>leche</p>\n<p>Y compra pan si queda.</p>',
    spec: {
      dom: [
        { label: '«leche» en negrita', selector: 'p strong', text: 'leche', msg: '`<strong>` tiene que envolver solo la palabra «leche».' },
        { label: 'El segundo párrafo, sin negrita', selector: 'p:nth-of-type(2) strong, strong p', min: 0, max: 0, msg: 'La negrita sigue «escapándose» al segundo párrafo: cierra `</strong>` antes de `</p>`.' },
      ],
      must: [{ re: 'leche</strong>\\s*</p>', msg: 'Se ve bien porque el navegador lo arregla, pero las etiquetas siguen cruzadas: `</strong>` tiene que ir **antes** de `</p>`.', title: 'Cajas cruzadas', category: 'comprension' }],
    },
    hints: [
      { level: 'Orientación', text: 'Ejecuta: la Vista previa te dice qué etiqueta no se cierra.' },
      { level: 'Razonamiento', text: '¿Dónde termina la negrita? Si nunca la cierras, el navegador la alarga.' },
      { level: 'Pseudocódigo', text: '<p> … <strong>leche</strong></p>', pre: true },
      { level: 'Ayuda técnica', text: 'Añade `</strong>` justo después de «leche» y antes de `</p>`.' },
    ],
    solution: { code: '<h1>Lista de la compra</h1>\n<p>No te olvides de la <strong>leche</strong></p>\n<p>Y compra pan si queda.</p>', explanation: 'La última etiqueta que abres (`strong`) es la primera que cierras.' },
    wrongs: [{ code: '<h1>Lista de la compra</h1>\n<p>No te olvides de la <strong>leche</p></strong>\n<p>Y compra pan si queda.</p>', category: 'comprension' }],
  },
  'html-build-nota': {
    id: 'html-build-nota', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'La nota en la nevera', difficulty: 2, xp: 25, concepts: ['html-etiquetas', 'html-anidar', 'html-espacios'],
    statement: 'Escribe una nota con:\n\n- un título principal `<h1>` que diga **Recordatorio**;\n- un párrafo con el texto **Recoger el paquete** en el que la palabra **paquete** sea importante (`<strong>`);\n- un segundo párrafo que diga **Firmado: Luna**.',
    starter: '<!-- Escribe aquí tu nota -->\n',
    spec: {
      dom: [
        { label: 'Título «Recordatorio»', selector: 'h1', text: 'Recordatorio', msg: 'Falta el `<h1>` con el texto «Recordatorio».' },
        { label: 'Dos párrafos', selector: 'p', min: 2, max: 2, msg: 'Tiene que haber exactamente dos párrafos `<p>`.' },
        { label: 'Primer párrafo', selector: 'p:nth-of-type(1)', text: 'Recoger el paquete', msg: 'El primer párrafo tiene que decir «Recoger el paquete».' },
        { label: '«paquete» importante', selector: 'p strong', text: 'paquete', msg: 'Rodea solo la palabra «paquete» con `<strong>`.' },
        { label: 'Firma', selector: 'p:nth-of-type(2)', text: 'Firmado: Luna', msg: 'El segundo párrafo tiene que decir «Firmado: Luna».' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Son tres elementos uno detrás de otro, y uno de ellos lleva otro elemento dentro.' },
      { level: 'Razonamiento', text: 'La palabra importante va dentro del párrafo: `strong` se abre y se cierra **dentro** de `p`.' },
      { level: 'Pseudocódigo', text: 'h1: Recordatorio\np: Recoger el [strong: paquete]\np: Firmado: Luna', pre: true },
      { level: 'Ayuda técnica', text: '`<p>Recoger el <strong>paquete</strong></p>`' },
    ],
    solution: { code: '<h1>Recordatorio</h1>\n<p>Recoger el <strong>paquete</strong></p>\n<p>Firmado: Luna</p>', explanation: 'Tres elementos en orden; `strong` anidado dentro del primer párrafo.' },
    wrongs: [
      { code: '<h1>Recordatorio</h1>\n<p>Recoger el paquete\nFirmado: Luna</p>', category: 'logica' },
      { code: '<h1>Recordatorio</h1>\n<p>Recoger el paquete</p>\n<p>Firmado: Luna</p>', category: 'logica' },
    ],
  },

  // ---- 1.2
  'html-attr-complete': {
    id: 'html-attr-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: T,
    title: 'Un saludo en dos idiomas', difficulty: 1, xp: 15, concepts: ['html-atributos'],
    statement: 'El segundo párrafo está en inglés. Completa los `___` para darle el atributo `lang` con el valor `en`, y para que al pasar el ratón muestre «Traducción» (atributo `title`).',
    starter: '<p>¡Hola a todo el mundo!</p>\n<p ___="en" title=___>Hello, everybody!</p>',
    spec: {
      blanks: true,
      dom: [
        { label: 'lang="en"', selector: 'p:nth-of-type(2)', attr: 'lang', attrValue: 'en', msg: 'El segundo párrafo necesita el atributo `lang` con el valor `en`.' },
        { label: 'title="Traducción"', selector: 'p:nth-of-type(2)', attr: 'title', attrValue: 'Traducción', msg: 'El atributo `title` debe valer exactamente «Traducción».' },
        { label: 'El texto no cambia', selector: 'p:nth-of-type(2)', text: 'Hello, everybody!', msg: 'No cambies el texto del párrafo.' },
      ],
      must: [{ re: 'title="Traducción"', msg: 'Escribe el valor entre comillas: `title="Traducción"`. Sin comillas, un valor con espacios se rompería.', title: 'Comillas', category: 'comprension' }],
    },
    hints: [
      { level: 'Orientación', text: 'El primer hueco es un **nombre** de atributo; el segundo, un **valor**.' },
      { level: 'Razonamiento', text: '¿Qué atributo indica el idioma? ¿Cómo se escribe un valor?' },
      { level: 'Pseudocódigo', text: 'lang="en"   title="Traducción"', pre: true },
      { level: 'Ayuda técnica', text: 'Primer hueco: `lang`. Segundo hueco: `"Traducción"` (con comillas).' },
    ],
    solution: { code: '<p>¡Hola a todo el mundo!</p>\n<p lang="en" title="Traducción">Hello, everybody!</p>', explanation: 'Dos atributos en la etiqueta de apertura, cada uno con su valor entre comillas.' },
    wrongs: [
      { code: '<p>¡Hola a todo el mundo!</p>\n<p lang="en" title=Traducción>Hello, everybody!</p>', category: 'comprension' },
      { code: '<p>¡Hola a todo el mundo!</p>\n<p lang="es" title="Traducción">Hello, everybody!</p>', category: 'logica' },
    ],
  },
  'html-attr-fix': {
    id: 'html-attr-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: T,
    title: 'El enlace que no lleva a ningún sitio', difficulty: 2, xp: 20, concepts: ['html-atributos'],
    statement: 'Este enlace debería llevar a `https://developer.mozilla.org/es/` y mostrar «Consulta MDN» al pasar el ratón, pero tiene **dos** errores de sintaxis en los atributos. Encuéntralos.',
    starter: '<p>Más información en <a href="https://developer.mozilla.org/es/ title="Consulta MDN">MDN</a>.</p>',
    spec: {
      dom: [
        { label: 'href correcto', selector: 'a', attr: 'href', attrValue: 'https://developer.mozilla.org/es/', msg: 'El `href` del enlace no es exactamente `https://developer.mozilla.org/es/`. ¿Se cierran bien sus comillas?' },
        { label: 'title correcto', selector: 'a', attr: 'title', attrValue: 'Consulta MDN', msg: 'El enlace no tiene el atributo `title` con «Consulta MDN».' },
        { label: 'Texto del enlace', selector: 'a', text: 'MDN', msg: 'El texto del enlace tiene que ser «MDN».' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Cuenta las comillas del `href`: ¿cuántas hay?' },
      { level: 'Razonamiento', text: 'Sin la comilla de cierre, el valor de `href` se «come» todo lo que viene después, incluido el `title`.' },
      { level: 'Pseudocódigo', text: '<a href="…" title="…">', pre: true },
      { level: 'Ayuda técnica', text: 'Cierra las comillas de `href` justo después de `/es/` y deja un espacio antes de `title`.' },
    ],
    solution: { code: '<p>Más información en <a href="https://developer.mozilla.org/es/" title="Consulta MDN">MDN</a>.</p>', explanation: 'Cada valor entre sus comillas y un espacio entre atributos.' },
    wrongs: [{ code: '<p>Más información en <a href="https://developer.mozilla.org/es/"title="Consulta">MDN</a>.</p>', category: 'logica' }],
  },

  // ---- 1.3
  'html-doc-predict': {
    id: 'html-doc-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: T,
    title: '¿Qué se verá?', difficulty: 1, xp: 10, concepts: ['html-documento'],
    prompt: 'Lee el documento con calma. **¿Qué texto se verá en la página** (no en la pestaña)?',
    code: '<!DOCTYPE html>\n<html lang="es">\n  <head>\n    <title>Recetas</title>\n  </head>\n  <body>\n    <h1>Tortilla</h1>\n  </body>\n</html>',
    options: [
      { text: 'Solo «Tortilla»', correct: true },
      { text: '«Recetas» y «Tortilla»', concept: 'html-documento', why: '«Recetas» está en `<title>`, dentro de `<head>`: sale en la pestaña, no en la página.' },
      { text: 'Todo el código tal cual', concept: 'html-etiquetas', why: 'El navegador **interpreta** las etiquetas: no las muestra, las usa para construir la página.' },
    ],
    explain: ['`<head>` y todo lo que lleva dentro no se ve en la página.', '`<title>` pone «Recetas» en la pestaña del navegador.', '`<body>` contiene lo visible: un título `<h1>` con «Tortilla».'],
  },
  'html-doc-order': {
    id: 'html-doc-order', type: 'order', kindLabel: 'Ordena los pasos', topic: T,
    title: 'Monta el esqueleto', difficulty: 2, xp: 15, concepts: ['html-documento', 'html-head'],
    statement: 'Ordena las líneas para formar un documento HTML completo y válido. Piensa en **qué va dentro de qué**.',
    stages: [{
      title: 'Ordena las líneas del documento',
      code: true,
      items: [
        { id: 'd1', text: '<!DOCTYPE html>', after: [] },
        { id: 'd2', text: '<html lang="es">', after: ['d1'], why: 'El DOCTYPE va siempre en la primera línea, antes de `<html>`.' },
        { id: 'd3', text: '<head>', after: ['d2'], why: '`<head>` va dentro de `<html>`, así que `<html>` tiene que abrirse antes.' },
        { id: 'd4', text: '<meta charset="utf-8">', after: ['d3'], why: 'Los metadatos van dentro de `<head>`.' },
        { id: 'd5', text: '<title>Mi web</title>', after: ['d3'], why: '`<title>` va dentro de `<head>`.' },
        { id: 'd6', text: '</head>', after: ['d4', 'd5'], why: 'Antes de cerrar `<head>` tiene que estar todo lo que va dentro: charset y title.' },
        { id: 'd7', text: '<body>', after: ['d6'], why: '`<body>` empieza cuando ya se ha cerrado `<head>`.' },
        { id: 'd8', text: '<h1>Hola</h1>', after: ['d7'], why: 'El contenido visible va dentro de `<body>`.' },
        { id: 'd9', text: '</body>', after: ['d8'], why: 'Se cierra `<body>` después de su contenido.' },
        { id: 'd10', text: '</html>', after: ['d9'], why: '`</html>` es lo último: cierra la caja que lo contiene todo.' },
      ],
      success: 'Cajas dentro de cajas: `<html>` contiene `<head>` y `<body>`, y cada uno se cierra antes de abrir el siguiente.',
    }],
  },
  'html-doc-build': {
    id: 'html-doc-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'Tu primera página completa', difficulty: 2, xp: 25, concepts: ['html-documento', 'html-head'],
    statement: 'Escribe **desde cero** un documento completo:\n\n- con DOCTYPE y el idioma español (`lang="es"`);\n- con la codificación `utf-8`;\n- cuyo título de pestaña sea **Sobre mí**;\n- y que en la página muestre un `<h1>` con tu nombre (el que quieras) y un párrafo que te describa.',
    starter: '',
    spec: {
      dom: [
        { label: 'DOCTYPE', doctype: true, msg: 'Falta `<!DOCTYPE html>` en la primera línea: sin él, el navegador usa un modo antiguo.' },
        { label: 'lang="es"', selector: 'html', attr: 'lang', attrValue: 'es', msg: 'La etiqueta `<html>` necesita `lang="es"`.' },
        { label: 'charset utf-8', selector: 'head meta[charset]', msg: 'Falta `<meta charset="utf-8">` dentro de `<head>`.' },
        { label: 'Título «Sobre mí»', selector: 'head title', text: 'Sobre mí', msg: 'El `<title>` (dentro de `<head>`) tiene que ser «Sobre mí».' },
        { label: 'h1 con contenido', selector: 'body h1', textIncludes: '', msg: 'Falta un `<h1>` en el `<body>`.' },
        { label: 'Un párrafo', selector: 'body p', msg: 'Falta un párrafo `<p>` en el `<body>`.' },
      ],
      must: [
        { re: '<head[\\s>]', msg: 'Escribe tú las etiquetas `<head>` y `<body>`: el navegador las añade si faltan, pero tu documento debe tenerlas.', title: 'Falta el head', category: 'comprension' },
        { re: '<body[\\s>]', msg: 'Escribe tú la etiqueta `<body>` alrededor del contenido visible.', title: 'Falta el body', category: 'comprension' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Empieza por el esqueleto de la lección y después rellena las piezas.' },
      { level: 'Razonamiento', text: '¿Qué va en `<head>` (no se ve) y qué en `<body>` (se ve)?' },
      { level: 'Pseudocódigo', text: 'DOCTYPE\nhtml (lang es)\n  head: charset, title\n  body: h1, p', pre: true },
      { level: 'Ayuda técnica', text: 'Copia el esqueleto de la lección y cambia el título y el contenido.' },
    ],
    solution: { code: ESQUELETO('    <h1>Luna</h1>\n    <p>Estudio programación y me encantan las motos.</p>', 'Sobre mí'), explanation: 'El esqueleto completo, con los metadatos en `<head>` y el contenido en `<body>`.' },
    wrongs: [
      { code: '<html lang="es">\n<head><meta charset="utf-8"><title>Sobre mí</title></head>\n<body><h1>Luna</h1><p>Hola</p></body>\n</html>', category: 'logica' },
      { code: '<!DOCTYPE html>\n<html lang="es">\n<meta charset="utf-8">\n<title>Sobre mí</title>\n<h1>Luna</h1><p>Hola</p>\n</html>', category: 'comprension' },
    ],
  },
};

export const REVIEW_M1 = [
  { id: 'html-r-cierre', concept: 'html-etiquetas', mode: 'text', question: '¿Cómo se cierra la etiqueta `<em>`? (escribe la etiqueta)', answer: '</em>', explain: 'La de cierre es igual que la de apertura, con una barra.' },
  { id: 'html-r-anidar', concept: 'html-anidar', mode: 'choice', question: 'Si abres `<p>` y después `<em>`, ¿cuál cierras primero?', options: [{ text: '`</em>`', correct: true }, { text: '`</p>`' }], explain: 'La última que abres es la primera que cierras.' },
  { id: 'html-r-espacios', concept: 'html-espacios', mode: 'choice', question: '¿Qué hace un salto de línea dentro de un párrafo en el código?', options: [{ text: 'Se ve como un espacio', correct: true }, { text: 'Parte la línea en la página' }], explain: 'Para partir la línea hace falta `<br>`.' },
  { id: 'html-r-atributo', concept: 'html-atributos', mode: 'choice', question: '¿Dónde va un atributo?', options: [{ text: 'En la etiqueta de apertura', correct: true }, { text: 'En la de cierre' }], explain: '`<p lang="es">…</p>`' },
  { id: 'html-r-head', concept: 'html-documento', mode: 'choice', question: '¿Qué se ve en la página?', options: [{ text: 'Lo que hay en body', correct: true }, { text: 'Lo que hay en head' }], explain: '`head` es información sobre la página.' },
  { id: 'html-r-charset', concept: 'html-head', mode: 'text', question: 'Completa: `<meta charset="___">` (la codificación recomendada)', answer: 'utf-8', explain: 'UTF-8 representa tildes, eñes y emojis.' },
];
