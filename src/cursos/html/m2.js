// HTML · Módulo 2 · Texto con significado.
// Orden de MDN: Headings and paragraphs → Emphasis and importance → Lists → Advanced text
// features → Challenge: Letter markup. Todo se apoya en el módulo 1 (elementos y atributos).

export const CONCEPTS_M2 = {
  'html-titulos': { name: 'Títulos y jerarquía (h1–h6)', short: 'Títulos' },
  'html-enfasis': { name: 'Énfasis e importancia (em, strong)', short: 'Énfasis' },
  'html-listas': { name: 'Listas ordenadas, sin orden y de descripción', short: 'Listas' },
  'html-texto-avanzado': { name: 'Citas, abreviaturas y código', short: 'Texto avanzado' },
};

// ===================================================================== 2.1
const L_TITULOS = {
  id: 'html-titulos', moduleId: 'html-m2', code: '2.1', title: 'Títulos y párrafos: la jerarquía', minutes: 20, bonusXp: 20,
  teaser: 'Un buen texto se puede «escanear»: con mirar los títulos sabes de qué va. En HTML esa estructura no es decoración: es información.',
  celebration: 'Ya sabes organizar un texto con una jerarquía de títulos que entienden las personas, los buscadores y los lectores de pantalla.',
  objectives: ['Usar `<h1>`…`<h6>` según su nivel, no según su tamaño', 'Construir una jerarquía sin saltarse niveles', 'Elegir entre título y párrafo'],
  prerequisites: ['Módulo 1'],
  steps: [
    {
      id: 'niveles', title: 'Seis niveles de título', concepts: ['html-titulos'],
      blocks: [
        { type: 'p', text: 'HTML tiene seis niveles de título: `<h1>` es el más importante y `<h6>`, el menos. Funcionan como el índice de un libro: capítulo, apartado, subapartado…' },
        { type: 'code', run: true, code: '<h1>Guía de motos</h1>\n<h2>Scooters</h2>\n<p>Ligeras y fáciles de llevar.</p>\n<h3>Vespa</h3>\n<p>El clásico italiano.</p>\n<h2>Deportivas</h2>\n<p>Más potencia y más peso.</p>' },
        { type: 'p', text: 'Recórrelo paso a paso y fíjate en el árbol: todos los títulos son hermanos dentro de `<body>`. La jerarquía la marca el **número**, no el anidamiento.' },
        { type: 'trace', code: '<h1>Guía de motos</h1>\n<h2>Scooters</h2>\n<p>Ligeras.</p>\n<h3>Vespa</h3>' },
        {
          type: 'check', id: 'html-q-h1', concept: 'html-titulos', mode: 'choice',
          question: '¿Cuántos `<h1>` conviene que tenga una página?',
          options: [
            { text: 'Uno: el título principal de la página', correct: true },
            { text: 'Uno por cada apartado', why: 'Los apartados van con `<h2>`. El `<h1>` es el título de toda la página, como el título de un libro.' },
            { text: 'Los que quieras: solo cambia el tamaño', why: 'El nivel no es un tamaño: es información sobre la estructura del texto.' },
          ],
        },
      ],
    },
    {
      id: 'no-tamano', title: 'Nivel, no tamaño', concepts: ['html-titulos'],
      blocks: [
        { type: 'p', text: 'Error clásico: usar `<h3>` porque «se ve más pequeño». El tamaño se cambia con CSS. El nivel dice **qué es** ese texto.' },
        { type: 'callout', tone: 'info', title: '¿A quién le importa?', text: 'Las personas que usan **lector de pantalla** saltan de título en título para orientarse, igual que tú echas un vistazo. Los **buscadores** también usan los títulos para entender de qué trata la página.' },
        { type: 'p', text: 'Otra regla: **no te saltes niveles**. Después de un `<h2>` puede venir otro `<h2>` o un `<h3>`, pero no un `<h4>`: sería como tener el apartado 2.1.1.1 sin un 2.1.1.' },
        {
          type: 'classify', id: 'html-q-jerarquia', concept: 'html-titulos', labels: ['Bien', 'Mal'],
          okText: 'Tienes clara la jerarquía.', failText: 'Recuerda: un único h1 y sin saltarse niveles.',
          question: '¿Es correcta esta secuencia de títulos?',
          items: [
            { text: 'h1 → h2 → h3 → h2', valid: true, why: 'Se baja de uno en uno y se puede volver a subir.' },
            { text: 'h1 → h3', valid: false, why: 'Se salta el nivel 2.' },
            { text: 'h2 → h3 (sin h1)', valid: false, why: 'Falta el título principal de la página.' },
            { text: 'h1 → h2 → h2 → h3', valid: true, why: 'Dos apartados del mismo nivel y un subapartado.' },
            { text: 'h1 → h1 → h2', valid: false, why: 'Una página, un `<h1>`.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'html-tit-fix' },
    { id: 'a2', activity: 'html-tit-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`<h1>`…`<h6>` marcan el nivel de importancia, como el índice de un libro.',
    'Un único `<h1>` por página; los apartados, con `<h2>`, `<h3>`…',
    'No te saltes niveles y no elijas el título por su tamaño: eso es cosa de CSS.',
    'Los títulos ayudan a quien usa lector de pantalla y a los buscadores.',
  ],
};

// ===================================================================== 2.2
const L_ENFASIS = {
  id: 'html-enfasis', moduleId: 'html-m2', code: '2.2', title: 'Énfasis e importancia', minutes: 20, bonusXp: 20,
  teaser: '«Yo no he dicho eso» cambia de sentido según la palabra que acentúes. HTML tiene elementos para marcar ese énfasis, y otros para lo importante.',
  celebration: 'Ya distingues énfasis de importancia y sabes cuándo usar cada elemento.',
  objectives: ['Usar `<em>` para el énfasis y `<strong>` para la importancia', 'Saber cuándo usar `<i>` y `<b>`', 'Separar líneas y bloques con `<br>`, `<p>` y `<hr>`'],
  prerequisites: ['Lección 2.1'],
  steps: [
    {
      id: 'em-strong', title: 'Énfasis e importancia', concepts: ['html-enfasis'],
      blocks: [
        { type: 'p', text: '`<em>` marca **énfasis**: la palabra que acentuarías al hablar. Cambia el matiz de la frase. Por defecto se ve en cursiva.' },
        { type: 'code', run: true, code: '<p><em>Yo</em> no he dicho eso.</p>\n<p>Yo no he dicho <em>eso</em>.</p>' },
        { type: 'p', text: '`<strong>` marca **importancia**: algo serio o urgente. No cambia el sentido de la frase, pero no conviene pasarlo por alto. Por defecto, en negrita.' },
        { type: 'code', run: true, code: '<p><strong>Atención:</strong> el suelo está mojado.</p>' },
        {
          type: 'check', id: 'html-q-em', concept: 'html-enfasis', mode: 'choice',
          question: 'En un manual: «Desenchufa el aparato **antes** de abrirlo; si no, puedes electrocutarte». ¿Qué elemento usarías para «antes»?',
          options: [
            { text: '`<strong>`: es una advertencia importante', correct: true },
            { text: '`<em>`', why: '`em` matiza el sentido al hablar; aquí no hay matiz, hay un aviso de seguridad.' },
            { text: '`<h3>`', why: 'Un título no va en mitad de una frase.' },
          ],
        },
      ],
    },
    {
      id: 'i-b', title: 'Y entonces, ¿para qué sirven `<i>` y `<b>`?', concepts: ['html-enfasis'],
      blocks: [
        { type: 'p', text: 'También existen `<i>` y `<b>`. Se ven igual que `<em>` y `<strong>`, pero **significan** otra cosa:' },
        {
          type: 'more', summary: 'Cuándo usar cada uno', items: [
            '`<i>`: texto que tradicionalmente va en cursiva **sin énfasis**: palabras de otro idioma (`<i lang="en">software</i>`), nombres científicos, títulos de obras, pensamientos.',
            '`<b>`: llamar la atención **sin** que sea importante: palabras clave de un resumen, el nombre de un producto en una reseña.',
            'Si dudas: ¿lo acentuarías al hablar? → `em`. ¿Es grave o urgente? → `strong`. ¿Ninguna de las dos? → `i` o `b`.',
          ],
        },
        { type: 'code', run: true, code: '<p>Me compré un <i lang="en">scooter</i> eléctrico.</p>\n<p>El <i>Felis catus</i> es el gato doméstico.</p>' },
        { type: 'p', text: 'Y para separar: `<br>` parte una línea **dentro** del mismo párrafo (una dirección, un poema). Un tema nuevo merece un `<p>` nuevo. `<hr>` marca un cambio de tema (una línea de separación).' },
        { type: 'code', run: true, code: '<p>Lucía Pérez<br>Calle Mayor, 7<br>Sevilla</p>\n<hr>\n<p>Otro tema distinto.</p>' },
        {
          type: 'check', id: 'html-q-i', concept: 'html-enfasis', mode: 'choice',
          question: '«Fuimos a ver *Las Meninas*». ¿Cómo marcas el título del cuadro?',
          options: [
            { text: '`<i>Las Meninas</i>`', correct: true },
            { text: '`<em>Las Meninas</em>`', why: 'No hay énfasis al hablar: es el título de una obra, que tradicionalmente va en cursiva.' },
            { text: '`<strong>Las Meninas</strong>`', why: 'No es algo importante ni urgente.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'html-enf-predict' },
    { id: 'a2', activity: 'html-enf-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`<em>`: énfasis que cambia el matiz de la frase (cursiva por defecto).',
    '`<strong>`: importancia, seriedad o urgencia (negrita por defecto).',
    '`<i>` y `<b>`: mismo aspecto, sin énfasis ni importancia (idiomas, títulos, palabras clave).',
    '`<br>` parte la línea dentro de un párrafo; `<hr>` marca un cambio de tema.',
  ],
};

// ===================================================================== 2.3
const L_LISTAS = {
  id: 'html-listas', moduleId: 'html-m2', code: '2.3', title: 'Listas', minutes: 25, bonusXp: 25,
  teaser: 'La lista de la compra, los pasos de una receta, un glosario… Hay tres tipos de lista en HTML y cada una dice algo distinto.',
  celebration: 'Ya sabes elegir el tipo de lista adecuado y anidar listas dentro de listas.',
  objectives: ['Elegir entre `<ul>` y `<ol>` según importe el orden', 'Anidar una lista dentro de un elemento de otra', 'Escribir una lista de descripción con `<dl>`'],
  prerequisites: ['Lecciones 2.1 y 2.2'],
  steps: [
    {
      id: 'ul-ol', title: 'Con orden y sin orden', concepts: ['html-listas'],
      blocks: [
        { type: 'p', text: '`<ul>` (*unordered list*) es una lista donde el orden **no importa**: la lista de la compra. `<ol>` (*ordered list*) es una lista donde el orden **sí importa**: los pasos de una receta. Cada elemento va en un `<li>`.' },
        { type: 'code', run: true, code: '<h2>Ingredientes</h2>\n<ul>\n  <li>Huevos</li>\n  <li>Patatas</li>\n</ul>\n<h2>Pasos</h2>\n<ol>\n  <li>Pelar las patatas</li>\n  <li>Freírlas</li>\n  <li>Mezclar con el huevo</li>\n</ol>' },
        { type: 'callout', tone: 'warn', title: 'Dentro de una lista solo van `<li>`', text: 'Los hijos directos de `<ul>` y `<ol>` son siempre `<li>`. El texto, los enlaces o lo que sea van **dentro** de cada `<li>`.' },
        { type: 'more', summary: 'Atributos útiles de `<ol>`', items: ['`start="5"`: empieza a contar en 5.', '`reversed`: cuenta hacia atrás (un top 10).', '`type="a"` o `type="I"`: letras o números romanos.'] },
        {
          type: 'check', id: 'html-q-ol', concept: 'html-listas', mode: 'choice',
          question: '¿Qué lista usarías para las instrucciones de montaje de un mueble?',
          options: [
            { text: '`<ol>`: el orden de los pasos importa', correct: true },
            { text: '`<ul>`', why: 'Si cambias el orden de los pasos, el mueble no se monta igual: el orden importa.' },
          ],
        },
      ],
    },
    {
      id: 'anidar', title: 'Listas dentro de listas', concepts: ['html-listas'],
      blocks: [
        { type: 'p', text: 'Una lista puede ir dentro de otra, pero **dentro de un `<li>`**, nunca suelta dentro de `<ul>`. Recórrelo paso a paso y mira el árbol:' },
        { type: 'trace', code: '<ul>\n  <li>Fruta\n    <ul>\n      <li>Manzanas</li>\n      <li>Peras</li>\n    </ul>\n  </li>\n  <li>Pan</li>\n</ul>' },
        {
          type: 'check', id: 'html-q-anidada', concept: 'html-listas', mode: 'choice',
          question: '¿Dónde va la sublista de «Fruta»?',
          options: [
            { text: 'Dentro del `<li>` de «Fruta», antes de su `</li>`', correct: true },
            { text: 'Después del `</li>` de «Fruta», dentro del `<ul>`', why: 'Así quedaría como hija directa de `<ul>`, y ahí solo pueden ir `<li>`.' },
          ],
        },
      ],
    },
    {
      id: 'dl', title: 'Listas de descripción', concepts: ['html-listas'],
      blocks: [
        { type: 'p', text: '`<dl>` sirve para pares **término → descripción**: un glosario, una ficha técnica. Cada término va en `<dt>` y su descripción en `<dd>`.' },
        { type: 'code', run: true, code: '<dl>\n  <dt>HTML</dt>\n  <dd>Lenguaje para estructurar el contenido.</dd>\n  <dt>CSS</dt>\n  <dd>Lenguaje para darle estilo.</dd>\n</dl>' },
      ],
    },
    { id: 'a1', activity: 'html-list-predict' },
    { id: 'a2', activity: 'html-list-fix' },
    { id: 'a3', activity: 'html-list-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`<ul>`: el orden no importa. `<ol>`: el orden importa. Cada elemento, en un `<li>`.',
    'Dentro de `<ul>`/`<ol>` solo van `<li>`.',
    'Una sublista va **dentro** de un `<li>`.',
    '`<dl>` con `<dt>` (término) y `<dd>` (descripción) para glosarios y fichas.',
  ],
};

// ===================================================================== 2.4
const L_AVANZADO = {
  id: 'html-texto-avanzado', moduleId: 'html-m2', code: '2.4', title: 'Citas, código y otros textos', minutes: 20, bonusXp: 20,
  teaser: 'Una cita, una abreviatura, un trozo de código, una fórmula… HTML tiene elementos con nombre propio para cada uno.',
  celebration: 'Ya sabes marcar citas, abreviaturas, código y fórmulas con el elemento que les corresponde.',
  objectives: ['Marcar citas largas y cortas', 'Explicar abreviaturas con `<abbr>`', 'Mostrar código con `<code>` y `<pre>`', 'Escribir subíndices y superíndices', 'Escribir caracteres especiales (`&lt;`, `&amp;`, `&nbsp;`)'],
  prerequisites: ['Lecciones 2.1–2.3'],
  steps: [
    {
      id: 'citas', title: 'Citas', concepts: ['html-texto-avanzado'],
      blocks: [
        { type: 'p', text: '`<blockquote>` es una cita **larga**, en bloque aparte. `<q>` es una cita **corta** dentro de una frase (el navegador añade las comillas). El atributo `cite` puede indicar de dónde sale.' },
        { type: 'code', run: true, code: '<blockquote cite="https://developer.mozilla.org/">\n  <p>La web es para todo el mundo.</p>\n</blockquote>\n<p>Como dice el refrán, <q>quien madruga, Dios le ayuda</q>.</p>' },
      ],
    },
    {
      id: 'abbr-code', title: 'Abreviaturas, código y fórmulas', concepts: ['html-texto-avanzado'],
      blocks: [
        { type: 'p', text: '`<abbr title="…">` explica una abreviatura: al pasar el ratón se ve el significado completo.' },
        { type: 'code', run: true, code: '<p>La <abbr title="Organización Mundial de la Salud">OMS</abbr> lo recomienda.</p>' },
        { type: 'p', text: '`<code>` marca un trozo de código dentro de una frase. Para un bloque de varias líneas se combina con `<pre>`, que **respeta los espacios y saltos de línea** (justo lo contrario de lo normal, ¿recuerdas?).' },
        { type: 'code', run: true, code: '<p>Para mostrar algo en Python usa <code>print()</code>.</p>\n<pre><code>for i in range(3):\n    print(i)</code></pre>' },
        { type: 'p', text: '`<sub>` y `<sup>` escriben subíndices y superíndices: fórmulas químicas, potencias, notas al pie.' },
        { type: 'code', run: true, code: '<p>El agua es H<sub>2</sub>O y 2<sup>3</sup> = 8.</p>' },
        {
          type: 'check', id: 'html-q-pre', concept: 'html-texto-avanzado', mode: 'choice',
          question: 'Quieres mostrar un poema **respetando** los saltos de línea tal como los escribes. ¿Qué elemento hace eso?',
          options: [
            { text: '`<pre>`', correct: true },
            { text: '`<code>`', why: '`<code>` dice que es código, pero no conserva los saltos de línea por sí solo.' },
            { text: '`<p>`', why: 'Un párrafo junta los saltos de línea en espacios.' },
          ],
        },
      ],
    },
    {
      id: 'entidades', title: 'Caracteres especiales', concepts: ['html-texto-avanzado'],
      blocks: [
        { type: 'p', text: '¿Cómo escribes `<p>` como **texto**, si el navegador lo toma por una etiqueta? Con **referencias de carácter** (entidades): empiezan por `&` y terminan en `;`. Las imprescindibles: `&lt;` (<), `&gt;` (>) y `&amp;` (el propio &). Otras útiles: `&nbsp;` (un espacio que no deja cortar la línea, como en «10&nbsp;km») y `&copy;` (©).' },
        { type: 'code', run: true, code: '<p>Un párrafo se escribe así: <code>&lt;p&gt;Hola&lt;/p&gt;</code></p>\n<p>Moto &amp; Club &copy; 2026 · Ruta de 120&nbsp;km</p>' },
        {
          type: 'check', id: 'html-q-entidad', concept: 'html-texto-avanzado', mode: 'choice',
          question: 'Quieres que se lea, tal cual, «a < b». ¿Qué escribes?',
          options: [
            { text: '`a &lt; b`', correct: true },
            { text: '`a < b`', why: 'A veces funciona, pero `<` seguido de una letra abre una etiqueta: es mejor escaparlo siempre.' },
            { text: '`a &amp;lt; b`', why: 'Eso mostraría literalmente «&lt;»: has escapado el `&`.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'html-txt-complete' },
    { id: 'a2', activity: 'html-txt-build' },
    { id: 'a3', activity: 'html-txt-entidades' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`<blockquote>` para citas largas y `<q>` para citas cortas en la frase.',
    '`<abbr title="…">` explica una abreviatura.',
    '`<code>` marca código; `<pre>` conserva espacios y saltos de línea.',
    '`<sub>` y `<sup>`: subíndices y superíndices.',
  ],
};

export const LESSONS_M2 = [L_TITULOS, L_ENFASIS, L_LISTAS, L_AVANZADO];

// ===================================================================== actividades
const T = 'Texto';

export const ACTIVITIES_M2 = {
  // ---- 2.1
  'html-tit-fix': {
    id: 'html-tit-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: T,
    title: 'Los títulos desordenados', difficulty: 2, xp: 20, concepts: ['html-titulos'],
    statement: 'Esta página se ve bien, pero su jerarquía está mal: tiene **dos** `<h1>` y se **salta** un nivel. Corrígela para que haya un único `<h1>` («Mi blog»), los apartados sean `<h2>` y el subapartado, `<h3>`. No cambies los textos.',
    starter: '<h1>Mi blog</h1>\n<h1>Viajes</h1>\n<p>Mis rutas favoritas.</p>\n<h4>Asturias</h4>\n<p>Verde y con lluvia.</p>\n<h1>Recetas</h1>\n<p>Lo que cocino los domingos.</p>',
    spec: {
      dom: [
        { label: 'Un único h1', selector: 'h1', min: 1, max: 1, text: 'Mi blog', msg: 'Solo puede quedar un `<h1>`: «Mi blog».' },
        { label: 'Apartados en h2', selector: 'h2', min: 2, max: 2, msg: '«Viajes» y «Recetas» son apartados: van en `<h2>`.' },
        { label: '«Viajes» es h2', selector: 'h2', text: 'Viajes', msg: '«Viajes» tiene que ser un `<h2>`.' },
        { label: '«Recetas» es h2', selector: 'h2', text: 'Recetas', msg: '«Recetas» tiene que ser un `<h2>`.' },
        { label: '«Asturias» es h3', selector: 'h3', text: 'Asturias', msg: '«Asturias» es un subapartado de «Viajes»: `<h3>`, sin saltarse niveles.' },
        { label: 'Sin h4', selector: 'h4, h5, h6', min: 0, max: 0, msg: 'Ya no debería quedar ningún `<h4>`: se saltaba el nivel 3.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Escribe el índice: ¿cuál es el título de la página, cuáles los apartados y cuál el subapartado?' },
      { level: 'Razonamiento', text: 'Página → h1. Apartado → h2. Dentro de un apartado → h3.' },
      { level: 'Pseudocódigo', text: 'h1 Mi blog\n  h2 Viajes\n    h3 Asturias\n  h2 Recetas', pre: true },
      { level: 'Ayuda técnica', text: 'Cambia los `<h1>` de «Viajes» y «Recetas» por `<h2>` (apertura y cierre) y el `<h4>` por `<h3>`.' },
    ],
    solution: { code: '<h1>Mi blog</h1>\n<h2>Viajes</h2>\n<p>Mis rutas favoritas.</p>\n<h3>Asturias</h3>\n<p>Verde y con lluvia.</p>\n<h2>Recetas</h2>\n<p>Lo que cocino los domingos.</p>', explanation: 'Un `<h1>` para la página, `<h2>` para cada apartado y `<h3>` para lo que está dentro de un apartado.' },
    wrongs: [{ code: '<h1>Mi blog</h1>\n<h2>Viajes</h2>\n<p>Mis rutas favoritas.</p>\n<h4>Asturias</h4>\n<p>Verde y con lluvia.</p>\n<h2>Recetas</h2>\n<p>Lo que cocino los domingos.</p>', category: 'logica' }],
  },
  'html-tit-build': {
    id: 'html-tit-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'La guía del instituto', difficulty: 2, xp: 25, concepts: ['html-titulos'],
    statement: 'Escribe la estructura de una pequeña guía:\n\n- título principal: **Guía del instituto**;\n- dos apartados: **Horarios** y **Actividades**, cada uno con un párrafo (el texto que quieras);\n- dentro de «Actividades», un subapartado **Club de robótica** con su párrafo.',
    starter: '',
    spec: {
      dom: [
        { label: 'h1', selector: 'h1', min: 1, max: 1, text: 'Guía del instituto', msg: 'Falta el `<h1>` «Guía del instituto» (uno solo).' },
        { label: 'Horarios (h2)', selector: 'h2', text: 'Horarios', msg: 'Falta el apartado `<h2>` «Horarios».' },
        { label: 'Actividades (h2)', selector: 'h2', text: 'Actividades', msg: 'Falta el apartado `<h2>` «Actividades».' },
        { label: 'Club de robótica (h3)', selector: 'h3', text: 'Club de robótica', msg: '«Club de robótica» es un subapartado: `<h3>`.' },
        { label: 'Al menos tres párrafos', selector: 'p', min: 3, msg: 'Cada apartado y el subapartado llevan su párrafo: al menos tres `<p>`.' },
        { label: 'El h3 va después de «Actividades»', selector: 'h2:nth-of-type(2) ~ h3', msg: 'El `<h3>` tiene que ir después del `<h2>` «Actividades», que es su apartado.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Primero escribe solo los títulos, en orden, como un índice. Después añade los párrafos.' },
      { level: 'Razonamiento', text: 'El subapartado pertenece a «Actividades»: tiene que aparecer después de ese título.' },
      { level: 'Pseudocódigo', text: 'h1 Guía\nh2 Horarios · p\nh2 Actividades · p\nh3 Club de robótica · p', pre: true },
      { level: 'Ayuda técnica', text: 'Los títulos y párrafos son hermanos, uno detrás de otro: no se anidan.' },
    ],
    solution: { code: '<h1>Guía del instituto</h1>\n<h2>Horarios</h2>\n<p>Las clases empiezan a las 8:30.</p>\n<h2>Actividades</h2>\n<p>Hay actividades por la tarde.</p>\n<h3>Club de robótica</h3>\n<p>Los martes en el aula 12.</p>', explanation: 'Los títulos marcan la jerarquía por su número; los elementos van uno detrás de otro.' },
    wrongs: [{ code: '<h1>Guía del instituto</h1>\n<h3>Club de robótica</h3>\n<p>a</p>\n<h2>Horarios</h2>\n<p>b</p>\n<h2>Actividades</h2>\n<p>c</p>', category: 'logica' }],
  },

  // ---- 2.2
  'html-enf-predict': {
    id: 'html-enf-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: T,
    title: 'Cursivas que no son iguales', difficulty: 2, xp: 10, concepts: ['html-enfasis'],
    prompt: 'Estos dos párrafos **se ven igual** en la pantalla. ¿Qué diferencia hay entre ellos?',
    code: '<p>Me encanta el <i lang="it">tiramisù</i>.</p>\n<p>Me encanta el <em>tiramisù</em>.</p>',
    options: [
      { text: 'El primero marca una palabra de otro idioma; el segundo, énfasis al hablar', correct: true },
      { text: 'Ninguna: `i` y `em` son lo mismo', concept: 'html-enfasis', why: 'Se ven igual, pero significan distinto. Un lector de pantalla puede leer el `em` con otra entonación y el `i lang="it"` con pronunciación italiana.' },
      { text: 'El segundo se ve en negrita', concept: 'html-enfasis', why: '`em` se ve en cursiva por defecto; la negrita es de `strong` y `b`.' },
    ],
    explain: ['`<i lang="it">` dice: «esta palabra está en italiano».', '`<em>` dice: «acentúa esta palabra»: el sentido cambia (me encanta el tiramisú, no otro postre).', 'El aspecto lo decide CSS; el significado, el elemento.'],
  },
  'html-enf-build': {
    id: 'html-enf-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'El aviso del gimnasio', difficulty: 2, xp: 20, concepts: ['html-enfasis'],
    statement: 'Escribe dos párrafos:\n\n1. **Importante:** las duchas cierran a las 22:00. → «Importante:» debe marcarse como **importante**.\n2. Trae tu propia toalla, no la del vecino. → «tu propia» lleva **énfasis**.\n\nUsa los elementos con significado (no `<b>` ni `<i>`).',
    starter: '',
    spec: {
      dom: [
        { label: '«Importante:» con strong', selector: 'p strong', text: 'Importante:', msg: 'Marca «Importante:» con `<strong>`: es un aviso.' },
        { label: '«tu propia» con em', selector: 'p em', text: 'tu propia', msg: 'Marca «tu propia» con `<em>`: es énfasis al hablar.' },
        { label: 'Sin b ni i', selector: 'b, i', min: 0, max: 0, msg: 'Aquí no toca `<b>` ni `<i>`: hay importancia y énfasis de verdad.' },
        { label: 'Dos párrafos', selector: 'p', min: 2, max: 2, msg: 'Escribe exactamente dos párrafos.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: '¿Cuál es una advertencia y cuál se acentuaría al hablar?' },
      { level: 'Razonamiento', text: 'Advertencia → importancia → `strong`. Acento al hablar → énfasis → `em`.' },
      { level: 'Pseudocódigo', text: 'p: [strong: Importante:] las duchas…\np: Trae [em: tu propia] toalla…', pre: true },
      { level: 'Ayuda técnica', text: '`<p><strong>Importante:</strong> las duchas cierran a las 22:00.</p>`' },
    ],
    solution: { code: '<p><strong>Importante:</strong> las duchas cierran a las 22:00.</p>\n<p>Trae <em>tu propia</em> toalla, no la del vecino.</p>', explanation: '`strong` para el aviso y `em` para el acento que cambia el sentido.' },
    wrongs: [{ code: '<p><b>Importante:</b> las duchas cierran a las 22:00.</p>\n<p>Trae <i>tu propia</i> toalla, no la del vecino.</p>', category: 'logica' }],
  },

  // ---- 2.3
  'html-list-predict': {
    id: 'html-list-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: T,
    title: 'El top 3', difficulty: 2, xp: 10, concepts: ['html-listas'],
    prompt: '¿Qué números aparecerán delante de cada elemento?',
    code: '<ol reversed>\n  <li>Bronce</li>\n  <li>Plata</li>\n  <li>Oro</li>\n</ol>',
    options: [
      { text: '3. Bronce · 2. Plata · 1. Oro', correct: true },
      { text: '1. Bronce · 2. Plata · 3. Oro', concept: 'html-listas', why: '`reversed` hace que la lista cuente **hacia atrás**.' },
      { text: '1. Oro · 2. Plata · 3. Bronce', concept: 'html-listas', why: '`reversed` no reordena los elementos: solo cambia los números.' },
    ],
    explain: ['Hay 3 elementos, así que con `reversed` se empieza en 3.', 'Cada `li` siguiente resta uno.', 'Los elementos siguen en el orden en que están escritos.'],
  },
  'html-list-fix': {
    id: 'html-list-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: T,
    title: 'La sublista perdida', difficulty: 2, xp: 20, concepts: ['html-listas'],
    statement: 'La lista se ve más o menos bien, pero está mal construida: la sublista de «Verdura» es hija directa del `<ul>` principal. Muévela **dentro** del `<li>` de «Verdura».',
    starter: '<ul>\n  <li>Verdura</li>\n  <ul>\n    <li>Tomates</li>\n    <li>Lechuga</li>\n  </ul>\n  <li>Leche</li>\n</ul>',
    spec: {
      dom: [
        { label: 'Sublista dentro de un li', selector: 'ul > li > ul', msg: 'La sublista tiene que estar **dentro** de un `<li>`.' },
        { label: 'Ningún ul suelto dentro de ul', selector: 'ul > ul', min: 0, max: 0, msg: 'Sigue habiendo un `<ul>` como hijo directo de otro `<ul>`: dentro de una lista solo van `<li>`.' },
        { label: 'Tomates y lechuga bajo «Verdura»', selector: 'ul > li:first-child > ul > li', min: 2, max: 2, msg: 'Los dos elementos de la sublista tienen que quedar dentro del primer `<li>`, el de «Verdura».' },
        { label: '«Leche» sigue en la lista principal', selector: 'body > ul > li', min: 2, max: 2, msg: 'La lista principal tiene dos elementos: «Verdura» (con su sublista) y «Leche».' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Recórrelo con **Paso a paso** y mira el árbol: ¿de quién es hija la sublista?' },
      { level: 'Razonamiento', text: 'El `</li>` de «Verdura» se cierra demasiado pronto.' },
      { level: 'Pseudocódigo', text: '<li>Verdura\n  <ul>…</ul>\n</li>', pre: true },
      { level: 'Ayuda técnica', text: 'Borra el `</li>` que va justo después de «Verdura» y escríbelo después del `</ul>` de la sublista.' },
    ],
    solution: { code: '<ul>\n  <li>Verdura\n    <ul>\n      <li>Tomates</li>\n      <li>Lechuga</li>\n    </ul>\n  </li>\n  <li>Leche</li>\n</ul>', explanation: 'La sublista forma parte del elemento «Verdura», así que va dentro de su `<li>`.' },
  },
  'html-list-build': {
    id: 'html-list-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'La receta completa', difficulty: 3, xp: 30, concepts: ['html-listas', 'html-titulos'],
    statement: 'Escribe la receta de un batido:\n\n- un `<h1>` **Batido de plátano**;\n- un `<h2>` **Ingredientes** seguido de una lista **sin orden** con plátano, leche y miel;\n- un `<h2>` **Preparación** seguido de una lista **ordenada** con al menos tres pasos.',
    starter: '',
    spec: {
      dom: [
        { label: 'h1', selector: 'h1', text: 'Batido de plátano', msg: 'Falta el `<h1>` «Batido de plátano».' },
        { label: 'Ingredientes y Preparación (h2)', selector: 'h2', min: 2, msg: 'Faltan los dos `<h2>`: «Ingredientes» y «Preparación».' },
        { label: 'Lista sin orden con 3 ingredientes', selector: 'ul > li', min: 3, max: 3, msg: 'Los ingredientes van en un `<ul>` con tres `<li>`.' },
        { label: 'Plátano', selector: 'ul > li', textIncludes: 'plátano', msg: 'Falta el plátano en los ingredientes.' },
        { label: 'Lista ordenada con 3 pasos o más', selector: 'ol > li', min: 3, msg: 'Los pasos van en un `<ol>` con al menos tres `<li>`.' },
        { label: 'Ingredientes antes que la preparación', selector: 'ul ~ ol', msg: 'Primero los ingredientes (`ul`) y después la preparación (`ol`).' },
      ],
    },
    hints: [
      { level: 'Orientación', text: '¿En cuál de las dos listas importa el orden?' },
      { level: 'Razonamiento', text: 'Puedes echar los ingredientes en cualquier orden a la lista de la compra; los pasos, no.' },
      { level: 'Pseudocódigo', text: 'h1\nh2 Ingredientes → ul (3 li)\nh2 Preparación → ol (3+ li)', pre: true },
      { level: 'Ayuda técnica', text: 'Recuerda: dentro de `<ul>` y `<ol>` solo van `<li>`.' },
    ],
    solution: { code: '<h1>Batido de plátano</h1>\n<h2>Ingredientes</h2>\n<ul>\n  <li>Un plátano</li>\n  <li>Un vaso de leche</li>\n  <li>Una cucharada de miel</li>\n</ul>\n<h2>Preparación</h2>\n<ol>\n  <li>Pela y trocea el plátano.</li>\n  <li>Échalo en la batidora con la leche y la miel.</li>\n  <li>Bate un minuto y sirve.</li>\n</ol>', explanation: 'Ingredientes sin orden (`ul`) y pasos con orden (`ol`), cada uno tras su título.' },
    wrongs: [{ code: '<h1>Batido de plátano</h1>\n<h2>Ingredientes</h2>\n<ol><li>plátano</li><li>leche</li><li>miel</li></ol>\n<h2>Preparación</h2>\n<ul><li>a</li><li>b</li><li>c</li></ul>', category: 'logica' }],
  },

  // ---- 2.4
  'html-txt-complete': {
    id: 'html-txt-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: T,
    title: 'La clase de química', difficulty: 2, xp: 15, concepts: ['html-texto-avanzado'],
    statement: 'Completa los `___` para que el **2** de CO<sub>2</sub> sea un subíndice y para que la abreviatura **ONU** muestre «Organización de las Naciones Unidas» al pasar el ratón.',
    starter: '<p>El CO<___>2</___> es un gas de efecto invernadero.</p>\n<p>La <abbr ___="Organización de las Naciones Unidas">ONU</abbr> lo estudia.</p>',
    spec: {
      blanks: true,
      dom: [
        { label: 'Subíndice', selector: 'p sub', text: '2', msg: 'El 2 tiene que ir dentro de `<sub>`.' },
        { label: 'abbr con title', selector: 'abbr', attr: 'title', attrValue: 'Organización de las Naciones Unidas', msg: 'La abreviatura necesita el atributo `title` con el nombre completo.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Subíndice: el número «baja». ¿Cómo se llama ese elemento?' },
      { level: 'Razonamiento', text: '`sub` = abajo, `sup` = arriba. El texto que aparece al pasar el ratón va en el atributo… (lo viste en 1.2).' },
      { level: 'Pseudocódigo', text: 'CO<sub>2</sub>\n<abbr title="…">', pre: true },
      { level: 'Ayuda técnica', text: 'Huecos: `sub`, `/sub` y `title`.' },
    ],
    solution: { code: '<p>El CO<sub>2</sub> es un gas de efecto invernadero.</p>\n<p>La <abbr title="Organización de las Naciones Unidas">ONU</abbr> lo estudia.</p>', explanation: '`<sub>` para el subíndice y `title` en `<abbr>` para el significado.' },
    wrongs: [{ code: '<p>El CO<sup>2</sup> es un gas de efecto invernadero.</p>\n<p>La <abbr title="Organización de las Naciones Unidas">ONU</abbr> lo estudia.</p>', category: 'logica' }],
  },
  'html-txt-build': {
    id: 'html-txt-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'El apunte de programación', difficulty: 3, xp: 25, concepts: ['html-texto-avanzado'],
    statement: 'Escribe un apunte con:\n\n- un párrafo que diga que la función `print()` muestra texto, con **print()** marcado como código;\n- debajo, un bloque de código de **dos líneas** que conserve los saltos de línea (usa `<pre>` y `<code>`), por ejemplo:\n\n`print("Hola")`\n`print("Adiós")`',
    starter: '',
    spec: {
      dom: [
        { label: 'print() como código en un párrafo', selector: 'p code', textIncludes: 'print()', msg: 'Dentro del párrafo, marca `print()` con `<code>`.' },
        { label: 'Bloque pre > code', selector: 'pre code', msg: 'El bloque necesita `<pre>` con `<code>` dentro.' },
        { label: 'Dos líneas en el bloque', selector: 'pre', textIncludes: '\n', msg: 'El bloque debe tener las dos instrucciones en líneas distintas.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Son dos cosas: código **dentro** de una frase y un **bloque** de código.' },
      { level: 'Razonamiento', text: '¿Qué elemento respeta los saltos de línea?' },
      { level: 'Pseudocódigo', text: 'p: La función [code: print()] muestra texto.\npre > code: dos líneas', pre: true },
      { level: 'Ayuda técnica', text: '`<pre><code>línea 1\nlínea 2</code></pre>`' },
    ],
    solution: { code: '<p>La función <code>print()</code> muestra texto.</p>\n<pre><code>print("Hola")\nprint("Adiós")</code></pre>', explanation: '`code` en línea para el nombre y `pre` + `code` para el bloque, que conserva el salto de línea.' },
    wrongs: [{ code: '<p>La función <code>print()</code> muestra texto.</p>\n<code>print("Hola")\nprint("Adiós")</code>', category: 'logica' }],
  },

  // ---- Reto del módulo
  'html-reto-carta': {
    id: 'html-reto-carta', type: 'code', variant: 'build', kindLabel: 'Reto del módulo', topic: T,
    title: 'Marca una carta', difficulty: 3, xp: 50, concepts: ['html-titulos', 'html-enfasis', 'html-listas', 'html-texto-avanzado', 'html-documento'],
    unlock: { any: ['html-tit-build', 'html-enf-build', 'html-list-build', 'html-txt-build'], count: 3, text: 'Supera al menos 3 actividades de «construye» del módulo 2' },
    statement: 'Convierte esta carta de texto plano en un documento HTML completo y bien marcado. El texto ya está escrito: tu trabajo es **elegir los elementos**.\n\n- Documento completo (DOCTYPE, `lang="es"`, charset y título de pestaña **Carta de admisión**).\n- La dirección de quien escribe, en un párrafo con saltos de línea.\n- El asunto como título principal.\n- «Enhorabuena» con **importancia**.\n- La lista de documentos (el orden no importa) como lista.\n- **CV** como abreviatura de «currículum vítae».',
    starter: 'Escuela LunaDev\nCalle de la Luna, 3\nMadrid\n\nAdmisión en el curso de programación\n\nEnhorabuena: has sido admitida en el curso.\n\nPara formalizar la matrícula, trae estos documentos:\nDNI\nUna foto\nTu CV\n\nUn saludo,\nLa dirección',
    spec: {
      dom: [
        { label: 'DOCTYPE', doctype: true, msg: 'Falta `<!DOCTYPE html>` al principio.' },
        { label: 'lang="es"', selector: 'html', attr: 'lang', attrValue: 'es', msg: 'Falta `lang="es"` en `<html>`.' },
        { label: 'charset', selector: 'head meta[charset]', msg: 'Falta `<meta charset="utf-8">`.' },
        { label: 'Título de pestaña', selector: 'head title', text: 'Carta de admisión', msg: 'El `<title>` debe ser «Carta de admisión».' },
        { label: 'Dirección con <br>', selector: 'p br', min: 2, msg: 'La dirección va en un párrafo con `<br>` entre sus líneas.' },
        { label: 'Asunto como h1', selector: 'h1', text: 'Admisión en el curso de programación', msg: 'El asunto es el título principal: `<h1>`.' },
        { label: '«Enhorabuena» importante', selector: 'strong', textIncludes: 'Enhorabuena', msg: 'Marca «Enhorabuena» con `<strong>`.' },
        { label: 'Lista sin orden de 3 documentos', selector: 'ul > li', min: 3, max: 3, msg: 'Los documentos van en una lista **sin orden** de tres elementos.' },
        { label: 'CV como abreviatura', selector: 'abbr[title]', textIncludes: 'CV', msg: 'Marca «CV» con `<abbr title="currículum vítae">`.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Ve frase a frase preguntándote: ¿qué es esto? ¿Un título, un párrafo, una lista, algo importante?' },
      { level: 'Razonamiento', text: 'Empieza por el esqueleto del documento; después marca el contenido de arriba abajo.' },
      { level: 'Pseudocódigo', text: 'esqueleto\np dirección (con br)\nh1 asunto\np [strong Enhorabuena]…\np Para formalizar…\nul (3 li, con abbr en CV)\np despedida', pre: true },
      { level: 'Ayuda técnica', text: '`<li>Tu <abbr title="currículum vítae">CV</abbr></li>`' },
    ],
    solution: {
      code: '<!DOCTYPE html>\n<html lang="es">\n  <head>\n    <meta charset="utf-8">\n    <title>Carta de admisión</title>\n  </head>\n  <body>\n    <p>Escuela LunaDev<br>Calle de la Luna, 3<br>Madrid</p>\n    <h1>Admisión en el curso de programación</h1>\n    <p><strong>Enhorabuena</strong>: has sido admitida en el curso.</p>\n    <p>Para formalizar la matrícula, trae estos documentos:</p>\n    <ul>\n      <li>DNI</li>\n      <li>Una foto</li>\n      <li>Tu <abbr title="currículum vítae">CV</abbr></li>\n    </ul>\n    <p>Un saludo,<br>La dirección</p>\n  </body>\n</html>',
      explanation: 'Cada trozo de texto tiene el elemento que dice qué es: la dirección es un párrafo con saltos de línea, el asunto el título principal y los documentos, una lista sin orden.',
    },
    wrongs: [{ code: '<!DOCTYPE html>\n<html lang="es"><head><meta charset="utf-8"><title>Carta de admisión</title></head><body>\n<p>Escuela LunaDev Calle de la Luna, 3 Madrid</p>\n<h1>Admisión en el curso de programación</h1>\n<p><strong>Enhorabuena</strong>: has sido admitida.</p>\n<ol><li>DNI</li><li>Una foto</li><li>Tu <abbr title="currículum vítae">CV</abbr></li></ol>\n</body></html>', category: 'logica' }],
  },
  'html-txt-entidades': {
    id: 'html-txt-entidades', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: T,
    title: 'La chuleta que se rompe', difficulty: 2, xp: 20, concepts: ['html-texto-avanzado'],
    statement: 'Esta chuleta de HTML debería **mostrar** las etiquetas como texto, pero el navegador las interpreta: la lista sale vacía o con elementos raros. Escapa los `<` y `>` dentro de los `code` y el `&` de «Moto & Club».',
    starter: '<h2>Chuleta de Moto & Club</h2>\n<ul>\n  <li><code><p></code>: un párrafo</li>\n  <li><code><strong></code>: importante</li>\n  <li><code><br></code>: salto de línea</li>\n</ul>',
    spec: {
      dom: [
        { label: 'Se ve <p>', selector: 'li code', text: '<p>', msg: 'El primer `code` debe mostrar el texto «<p>»: escribe `&lt;p&gt;`.' },
        { label: 'Se ve <strong>', selector: 'li code', text: '<strong>', msg: 'El segundo debe mostrar «<strong>».' },
        { label: 'Se ve <br>', selector: 'li code', text: '<br>', msg: 'El tercero debe mostrar «<br>».' },
        { label: 'Sin etiquetas de verdad dentro', selector: 'code p, code strong, code br, li p', min: 0, max: 0, msg: 'Dentro de los `code` no debe quedar ninguna etiqueta real.' },
        { label: 'Título', selector: 'h2', text: 'Chuleta de Moto & Club', msg: 'El título debe seguir diciendo «Chuleta de Moto & Club».' },
      ],
      must: [{ re: 'Moto &amp; Club', msg: 'Escapa también el `&` del título: `&amp;`.', title: 'El &, también', category: 'comprension' }],
      sinAvisos: true,
    },
    hints: [
      { level: 'Orientación', text: 'Cada `<` que deba verse como texto pasa a `&lt;`, y cada `>`, a `&gt;`.' },
      { level: 'Razonamiento', text: 'El navegador no distingue «quiero mostrar una etiqueta» de «quiero usarla»: hay que decírselo.' },
      { level: 'Pseudocódigo', text: '<code>&lt;p&gt;</code>\nMoto &amp; Club', pre: true },
      { level: 'Ayuda técnica', text: 'Usa Paso a paso: verás que el navegador crea un párrafo y un `strong` de verdad dentro de la lista.' },
    ],
    solution: { code: '<h2>Chuleta de Moto &amp; Club</h2>\n<ul>\n  <li><code>&lt;p&gt;</code>: un párrafo</li>\n  <li><code>&lt;strong&gt;</code>: importante</li>\n  <li><code>&lt;br&gt;</code>: salto de línea</li>\n</ul>', explanation: 'Con las referencias de carácter, el navegador muestra los símbolos en lugar de interpretarlos.' },
    wrongs: [{ code: '<h2>Chuleta de Moto &amp; Club</h2>\n<ul>\n  <li><code>&lt;p></code>: un párrafo</li>\n  <li><code><strong></code>: importante</li>\n  <li><code>&lt;br&gt;</code>: salto de línea</li>\n</ul>', category: 'logica' }],
  },
};

export const REVIEW_M2 = [
  { id: 'html-r-h1', concept: 'html-titulos', mode: 'choice', question: 'Después de un `<h2>`, ¿qué título NO debería venir?', options: [{ text: '`<h4>`', correct: true }, { text: '`<h3>`' }, { text: 'Otro `<h2>`' }], explain: 'Saltaría el nivel 3.' },
  { id: 'html-r-strong', concept: 'html-enfasis', mode: 'choice', question: '«**Peligro**: alta tensión». ¿Qué elemento para «Peligro»?', options: [{ text: '`<strong>`', correct: true }, { text: '`<em>`' }, { text: '`<i>`' }], explain: 'Es una advertencia importante.' },
  { id: 'html-r-li', concept: 'html-listas', mode: 'text', question: '¿Qué elemento va siempre como hijo directo de `<ul>`? (escribe la etiqueta de apertura)', answer: '<li>', explain: 'Dentro de una lista solo van `<li>`.' },
  { id: 'html-r-ol', concept: 'html-listas', mode: 'choice', question: 'Los pasos para instalar un programa: ¿qué lista?', options: [{ text: '`<ol>`', correct: true }, { text: '`<ul>`' }], explain: 'El orden importa.' },
  { id: 'html-r-pre', concept: 'html-texto-avanzado', mode: 'choice', question: '¿Qué elemento conserva los saltos de línea del código?', options: [{ text: '`<pre>`', correct: true }, { text: '`<code>`' }, { text: '`<p>`' }], explain: '`pre` = preformateado.' },
  { id: 'html-r-entidad', concept: 'html-texto-avanzado', mode: 'text', question: '¿Qué escribes para que se vea el símbolo «<» como texto?', answer: '&lt;', explain: 'Y `&amp;` para el propio &.' },
];
