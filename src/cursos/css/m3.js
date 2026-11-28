// CSS · Módulo 3 · El modelo de caja y la cascada.
// MDN: The box model → Handling conflicts (cascade, specificity, inheritance) → Challenge:
// fixing blog page styles. Se apoya en los selectores (módulos 1 y 2): la especificidad
// solo se entiende cuando ya se conocen los tipos de selector.
import { doc, conPaginas } from './comun.js';

export const CONCEPTS_M3 = {
  'css-caja': { name: 'El modelo de caja (margin, border, padding)', short: 'Caja' },
  'css-box-sizing': { name: 'box-sizing y el tamaño real de una caja', short: 'box-sizing' },
  'css-cascada': { name: 'Cascada y especificidad', short: 'Cascada' },
  'css-herencia': { name: 'Herencia', short: 'Herencia' },
};

const P_TARJETA = doc('<div class="tarjeta">\n  <h2>Kuromi</h2>\n  <p>Le encantan las motos y la música punk.</p>\n</div>\n<p>Texto fuera de la tarjeta.</p>');
const P_CAJAS = doc('<div class="caja">Soy una caja</div>\n<div class="caja otra">Y yo, otra</div>');
const P_AVISOS = doc('<p>Párrafo normal.</p>\n<p class="aviso">Párrafo con clase aviso.</p>\n<p class="aviso" id="urgente">Párrafo con clase aviso e id urgente.</p>');
const P_HERENCIA = doc('<main class="contenido">\n  <h2>Título</h2>\n  <p>Un párrafo con un <a href="#">enlace</a> y texto <strong>importante</strong>.</p>\n</main>');

// ===================================================================== 3.1
const L_CAJA = {
  id: 'css-caja', moduleId: 'css-m3', code: '3.1', title: 'El modelo de caja', minutes: 30, bonusXp: 25,
  teaser: 'Para CSS, todo es una caja: un título, un párrafo, un enlace. Entender cómo se mide una caja es la base de cualquier diseño.',
  celebration: 'Ya sabes cómo está hecha una caja, cómo se mide y cómo controlar su tamaño real.',
  objectives: ['Identificar contenido, relleno (padding), borde (border) y margen (margin)', 'Escribir las abreviaturas de cuatro valores', 'Calcular el tamaño real de una caja', 'Usar `box-sizing: border-box`'],
  prerequisites: ['Módulos 1 y 2'],
  steps: [
    {
      id: 'capas', title: 'Las cuatro capas de una caja', concepts: ['css-caja'],
      blocks: [
        { type: 'p', text: 'Cada elemento es una caja con cuatro capas, de dentro hacia fuera: el **contenido**, el **relleno** (`padding`, espacio entre el contenido y el borde), el **borde** (`border`) y el **margen** (`margin`, espacio exterior que separa la caja de las demás).' },
        { type: 'code', code: '┌──────────── margin ────────────┐\n│ ┌────────── border ──────────┐ │\n│ │ ┌──────── padding ───────┐ │ │\n│ │ │       contenido        │ │ │\n│ │ └────────────────────────┘ │ │\n│ └────────────────────────────┘ │\n└────────────────────────────────┘' },
        { type: 'code', run: true, pagina: P_TARJETA, code: '.tarjeta {\n  padding: 20px;\n  border: 3px solid rebeccapurple;\n  margin: 30px;\n  background-color: #f3e8ff;\n}' },
        { type: 'p', text: 'Fíjate: el **fondo** llega hasta el borde (cubre contenido y relleno), pero no el margen, que siempre es transparente.' },
        {
          type: 'check', id: 'css-q-padding', concept: 'css-caja', mode: 'choice',
          question: 'Quieres separar el texto del borde de su propia caja, por dentro. ¿Qué propiedad usas?',
          options: [
            { text: '`padding`', correct: true },
            { text: '`margin`', why: '`margin` separa la caja de **las demás**, por fuera del borde.' },
            { text: '`border`', why: '`border` es la línea; no añade espacio entre ella y el texto.' },
          ],
        },
      ],
    },
    {
      id: 'abreviaturas', title: 'Uno, dos o cuatro valores', concepts: ['css-caja'],
      blocks: [
        {
          type: 'more', summary: 'Cómo se leen las abreviaturas', items: [
            '`padding: 10px` → los cuatro lados.',
            '`padding: 10px 20px` → arriba y abajo 10, derecha e izquierda 20.',
            '`padding: 5px 10px 15px 20px` → arriba, derecha, abajo, izquierda (en el sentido de las agujas del reloj).',
            'También por separado: `padding-top`, `margin-left`…',
            '`border: 2px solid gray` → grosor, estilo (solid, dashed, dotted…) y color.',
          ],
        },
        {
          type: 'check', id: 'css-q-reloj', concept: 'css-caja', mode: 'choice',
          question: 'Con `margin: 0 auto 40px 10px`, ¿cuál es el margen de la izquierda?',
          options: [
            { text: '10px', correct: true },
            { text: '0', why: 'El primero es el de arriba.' },
            { text: '40px', why: 'El tercero es el de abajo; el orden es arriba, derecha, abajo, izquierda.' },
          ],
        },
      ],
    },
    {
      id: 'tamano', title: '¿Cuánto mide de verdad?', concepts: ['css-box-sizing'],
      blocks: [
        { type: 'p', text: 'Sorpresa clásica: con `width: 200px`, la caja **no** mide 200px. Por defecto (`box-sizing: content-box`), `width` es solo el **contenido**: el relleno y el borde se **suman**.' },
        { type: 'code', run: true, pagina: P_CAJAS, code: '.caja {\n  width: 200px;\n  padding: 20px;\n  border: 5px solid rebeccapurple;\n  margin-bottom: 10px;\n}\n\n.otra {\n  box-sizing: border-box;\n}' },
        { type: 'p', text: 'La primera mide 200 + 20 + 20 + 5 + 5 = **250px**. La segunda, con `box-sizing: border-box`, mide **200px**: el relleno y el borde caben dentro. Por eso muchas hojas de estilo empiezan así:' },
        { type: 'code', code: '*,\n*::before,\n*::after {\n  box-sizing: border-box;\n}' },
        {
          type: 'check', id: 'css-q-ancho', concept: 'css-box-sizing', mode: 'text',
          question: 'Con `box-sizing: content-box`, `width: 100px`, `padding: 10px` y `border: 2px solid`, ¿cuántos píxeles mide la caja de ancho? (solo el número)',
          answer: '124',
          explain: '100 + 10 + 10 (relleno) + 2 + 2 (borde) = 124. El margen no cuenta: está fuera de la caja.',
        },
      ],
    },
    {
      id: 'bloque-linea', title: 'Cajas de bloque y en línea', concepts: ['css-caja'],
      blocks: [
        { type: 'p', text: 'Recuerda del curso de HTML: unas cajas son de **bloque** (empiezan en línea nueva) y otras **en línea**. A las de línea, `width`, `height` y el margen de arriba y abajo **no les afectan**. Con `display` se cambia el tipo de caja: `block`, `inline` o `inline-block` (en línea, pero respeta el tamaño).' },
        { type: 'code', run: true, pagina: doc('<p>Un texto con un <a href="#">enlace</a> en medio.</p>'), code: 'a {\n  display: inline-block;\n  padding: 10px 20px;\n  background-color: gold;\n}' },
      ],
    },
    { id: 'a1', activity: 'css-caja-predict' },
    { id: 'a2', activity: 'css-caja-complete' },
    { id: 'a3', activity: 'css-caja-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Capas: contenido → padding → border → margin.',
    'Abreviaturas: 1 valor (todos), 2 (vertical, horizontal), 4 (arriba, derecha, abajo, izquierda).',
    'Por defecto, `width` es el contenido: relleno y borde se suman. Con `box-sizing: border-box`, se incluyen.',
    '`display`: `block`, `inline` o `inline-block`.',
  ],
};

// ===================================================================== 3.2
const L_CASCADA = {
  id: 'css-cascada', moduleId: 'css-m3', code: '3.2', title: 'Cascada, especificidad y herencia', minutes: 35, bonusXp: 30,
  teaser: 'Dos reglas dicen colores distintos para el mismo párrafo: ¿cuál gana? Hoy aprenderás las reglas del juego, la «C» de CSS.',
  celebration: 'Ya sabes predecir qué regla gana en un conflicto y qué propiedades se heredan. Es lo que más cuesta de CSS: enhorabuena.',
  objectives: ['Aplicar el orden de la cascada', 'Comparar la especificidad de dos selectores', 'Distinguir propiedades que se heredan de las que no', 'Usar `inherit` e identificar por qué evitar `!important`'],
  prerequisites: ['Lección 3.1'],
  steps: [
    {
      id: 'orden', title: 'Si empatan, gana la última', concepts: ['css-cascada'],
      blocks: [
        { type: 'p', text: 'Cuando dos reglas con el **mismo** selector chocan, gana la que va **después**. Por eso se llama cascada: lo de abajo cae sobre lo de arriba.' },
        { type: 'code', run: true, pagina: P_AVISOS, code: 'p {\n  color: blue;\n}\n\np {\n  color: green;\n}' },
      ],
    },
    {
      id: 'especificidad', title: 'Especificidad: el selector más concreto gana', concepts: ['css-cascada'],
      blocks: [
        { type: 'p', text: 'Si los selectores son **distintos**, antes del orden cuenta la **especificidad**: cuanto más concreto es el selector, más pesa. De menos a más: **etiqueta** (`p`) < **clase** (`.aviso`, también pseudoclases y atributos) < **id** (`#urgente`).' },
        { type: 'code', run: true, pagina: P_AVISOS, code: '#urgente {\n  color: red;\n}\n\n.aviso {\n  color: orange;\n}\n\np {\n  color: gray;\n}' },
        { type: 'p', text: 'Aunque `p` va la última, cada párrafo se queda con el color de su selector **más específico**. Recórrelo paso a paso: verás que la regla `p` marca los tres, pero solo cambia el primero.' },
        { type: 'trace', pagina: P_AVISOS, code: '#urgente {\n  color: red;\n}\n\n.aviso {\n  color: orange;\n}\n\np {\n  color: gray;\n}' },
        {
          type: 'more', summary: 'Cómo se cuenta (para selectores combinados)', items: [
            'Se cuentan tres cifras: (ids, clases, etiquetas). `p` = (0,0,1); `.aviso` = (0,1,0); `#urgente` = (1,0,0).',
            '`nav a` = (0,0,2); `nav .activo` = (0,1,1); `#menu a:hover` = (1,1,1).',
            'Se compara cifra a cifra, de izquierda a derecha: un solo id gana a cualquier número de clases.',
            'El atributo `style` en el HTML gana a todo eso; `!important` lo gana todo… y por eso se evita: rompe la cascada y obliga a usar más `!important`.',
          ],
        },
        {
          type: 'check', id: 'css-q-especificidad', concept: 'css-cascada', mode: 'choice',
          question: '¿Qué selector es más específico?',
          options: [
            { text: '`.menu a`', correct: true },
            { text: '`nav ul li a`', why: '(0,0,4) frente a (0,1,1): una clase pesa más que cualquier número de etiquetas.' },
          ],
        },
      ],
    },
    {
      id: 'herencia', title: 'Herencia', concepts: ['css-herencia'],
      blocks: [
        { type: 'p', text: 'Algunas propiedades se **heredan**: si se las pones a un elemento, la reciben sus descendientes. Son, sobre todo, las del **texto**: `color`, `font-family`, `font-size`, `line-height`, `text-align`… Las de la **caja** **no** se heredan: `padding`, `margin`, `border`, `width`, `background`.' },
        { type: 'code', run: true, pagina: P_HERENCIA, code: '.contenido {\n  color: #334155;\n  font-family: Georgia, serif;\n  border: 2px solid gray;\n  padding: 10px;\n}' },
        { type: 'p', text: 'El texto de dentro hereda el color y la letra; el borde solo lo tiene `main`. Pero el **enlace** no hereda el color: el navegador le da su propio azul (y una regla propia gana a lo heredado). Para que lo herede: `a { color: inherit; }`.' },
        {
          type: 'classify', id: 'css-q-hereda', concept: 'css-herencia', labels: ['Se hereda', 'No se hereda'],
          okText: 'Sabes qué se hereda.', failText: 'Regla general: lo del texto se hereda; lo de la caja, no.',
          question: '¿Se hereda esta propiedad?',
          items: [
            { text: 'color', valid: true, why: 'Es del texto.' },
            { text: 'padding', valid: false, why: 'Es de la caja.' },
            { text: 'font-family', valid: true, why: 'Es del texto.' },
            { text: 'border', valid: false, why: 'Sería raro que todos los hijos tuvieran borde.' },
            { text: 'text-align', valid: true, why: 'Es del texto.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'css-casc-predict' },
    { id: 'a2', activity: 'css-casc-fix' },
    { id: 'a3', activity: 'css-casc-predict2' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Mismo selector: gana el que va después.',
    'Selectores distintos: gana el más específico. Etiqueta < clase < id.',
    'Se heredan las propiedades del texto; las de la caja, no. `inherit` fuerza la herencia.',
    'Evita `!important`: rompe la cascada.',
  ],
};

export const LESSONS_M3 = [L_CAJA, L_CASCADA];

// ===================================================================== actividades
const T = 'Caja y cascada';

export const ACTIVITIES_M3 = conPaginas({
  'css-caja-predict': {
    id: 'css-caja-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: T,
    title: 'El ancho que no cuadra', difficulty: 2, xp: 10, concepts: ['css-box-sizing'],
    prompt: '¿Cuántos píxeles de ancho ocupa la caja en la página?',
    pagina: doc('<div class="aviso">Aviso</div>'),
    code: '.aviso {\n  width: 300px;\n  padding: 0 15px;\n  border: 5px solid red;\n  margin: 0 50px;\n}',
    options: [
      { text: '340px', correct: true },
      { text: '300px', concept: 'css-box-sizing', why: 'Con `content-box` (el valor por defecto), el relleno y el borde se suman al `width`.' },
      { text: '440px', concept: 'css-caja', why: 'El margen está **fuera** de la caja: separa, pero no forma parte de su ancho.' },
      { text: '330px', concept: 'css-caja', why: 'Hay relleno y borde a **los dos** lados: 15 + 15 y 5 + 5.' },
    ],
    explain: ['Contenido: 300px.', 'Relleno: 15 a la izquierda + 15 a la derecha = 30.', 'Borde: 5 + 5 = 10.', 'Total: 340px. El margen (50 + 50) queda fuera.'],
  },
  'css-caja-complete': {
    id: 'css-caja-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: T,
    title: 'La tarjeta de 300', difficulty: 2, xp: 15, concepts: ['css-box-sizing', 'css-caja'],
    statement: 'La tarjeta debe medir **exactamente 300px** de ancho en total, con `20px` de relleno y un borde de `4px`. Completa los `___`.',
    pagina: P_TARJETA,
    starter: '.tarjeta {\n  width: 300px;\n  ___: 20px;\n  border: 4px solid rebeccapurple;\n  box-sizing: ___;\n}',
    spec: {
      blanks: true,
      dom: [
        { label: 'Relleno de 20px', selector: '.tarjeta', style: { 'padding-top': '20px', 'padding-left': '20px' }, msg: 'La tarjeta necesita `padding: 20px`.' },
        { label: '300px en total', selector: '.tarjeta', ancho: 300, msg: 'La tarjeta no mide 300px en total: el relleno y el borde se están sumando. ¿Qué valor de `box-sizing` los incluye?' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'El primer hueco es el espacio interior. El segundo decide si `width` incluye relleno y borde.' },
      { level: 'Razonamiento', text: 'Con el valor por defecto, mediría 300 + 40 + 8 = 348px.' },
      { level: 'Pseudocódigo', text: 'padding: 20px\nbox-sizing: border-box', pre: true },
      { level: 'Ayuda técnica', text: 'Huecos: `padding` y `border-box`.' },
    ],
    solution: { code: '.tarjeta {\n  width: 300px;\n  padding: 20px;\n  border: 4px solid rebeccapurple;\n  box-sizing: border-box;\n}', explanation: 'Con `border-box`, los 300px incluyen el relleno y el borde.' },
    wrongs: [{ code: '.tarjeta {\n  width: 300px;\n  padding: 20px;\n  border: 4px solid rebeccapurple;\n  box-sizing: content-box;\n}', category: 'logica' }],
  },
  'css-caja-build': {
    id: 'css-caja-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'El botón', difficulty: 2, xp: 25, concepts: ['css-caja'],
    statement: 'Convierte el enlace en un botón: `display: inline-block`; relleno de `10px` arriba y abajo y `24px` a los lados (en **una** declaración); fondo `rebeccapurple`; texto blanco y sin subrayado (`text-decoration: none`); y esquinas redondeadas de `8px` (`border-radius`).',
    pagina: doc('<p>¿Te apuntas?</p>\n<a class="boton" href="#">Inscribirme</a>'),
    starter: '.boton {\n  \n}',
    spec: {
      dom: [
        { label: 'inline-block', selector: '.boton', style: { display: 'inline-block' }, msg: 'El botón necesita `display: inline-block` para respetar el relleno de arriba y abajo.' },
        { label: 'Relleno 10px 24px', selector: '.boton', style: { 'padding-top': '10px', 'padding-bottom': '10px', 'padding-left': '24px', 'padding-right': '24px' }, msg: 'Relleno: `padding: 10px 24px`.' },
        { label: 'Fondo', selector: '.boton', style: { 'background-color': 'rebeccapurple' }, msg: 'Fondo `rebeccapurple`.' },
        { label: 'Texto blanco', selector: '.boton', style: { color: 'white' }, msg: 'Texto blanco.' },
        { label: 'Sin subrayado', selector: '.boton', style: { 'text-decoration-line': 'none' }, msg: 'Quita el subrayado con `text-decoration: none`.' },
        { label: 'Esquinas redondeadas', selector: '.boton', style: { 'border-top-left-radius': '8px' }, msg: '`border-radius: 8px`.' },
      ],
      must: [{ re: 'padding\\s*:\\s*10px\\s+24px', msg: 'Escribe el relleno en **una** declaración de dos valores: `padding: 10px 24px`.', title: 'Usa la abreviatura', category: 'comprension' }],
    },
    hints: [
      { level: 'Orientación', text: 'Seis declaraciones dentro de `.boton`.' },
      { level: 'Razonamiento', text: 'Con dos valores, el primero es arriba/abajo y el segundo, derecha/izquierda.' },
      { level: 'Pseudocódigo', text: 'display; padding (2 valores); background-color; color; text-decoration; border-radius', pre: true },
      { level: 'Ayuda técnica', text: '`padding: 10px 24px;`' },
    ],
    solution: { code: '.boton {\n  display: inline-block;\n  padding: 10px 24px;\n  background-color: rebeccapurple;\n  color: white;\n  text-decoration: none;\n  border-radius: 8px;\n}', explanation: 'Con `inline-block`, el enlace sigue en línea pero respeta todo el relleno.' },
    wrongs: [{ code: '.boton {\n  display: inline-block;\n  padding-top: 10px; padding-bottom: 10px; padding-left: 24px; padding-right: 24px;\n  background-color: rebeccapurple;\n  color: white;\n  text-decoration: none;\n  border-radius: 8px;\n}', category: 'comprension' }],
  },
  'css-casc-predict': {
    id: 'css-casc-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: T,
    title: '¿Quién gana?', difficulty: 2, xp: 10, concepts: ['css-cascada'],
    prompt: 'El párrafo es `<p class="nota" id="final">`. ¿De qué color se verá?',
    pagina: doc('<p class="nota" id="final">¿De qué color soy?</p>'),
    code: '#final {\n  color: red;\n}\n\n.nota {\n  color: green;\n}\n\np {\n  color: blue;\n}\n\n.nota {\n  color: orange;\n}',
    options: [
      { text: 'Rojo', correct: true },
      { text: 'Naranja', concept: 'css-cascada', why: 'El orden solo decide entre selectores igual de específicos. El id es más específico que la clase.' },
      { text: 'Azul', concept: 'css-cascada', why: '`p` es el menos específico de todos.' },
    ],
    explain: ['Tres selectores eligen el párrafo: un id, una clase (dos veces) y una etiqueta.', 'El id `#final` es el más específico: gana el rojo.', 'El orden (naranja después de verde) solo importaría entre las dos reglas `.nota`.'],
  },
  'css-casc-fix': {
    id: 'css-casc-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: T,
    title: 'El enlace activo que no se marca', difficulty: 3, xp: 25, concepts: ['css-cascada'],
    statement: 'El enlace de la página actual (clase `activo`) debería verse en `crimson`, pero sale morado como los demás. **No uses `!important`**: entiende por qué pierde y haz que su selector sea igual de específico (o más) que el que gana.',
    pagina: doc('<nav id="menu">\n  <a href="#">Inicio</a>\n  <a class="activo" href="#">Cursos</a>\n  <a href="#">Contacto</a>\n</nav>'),
    starter: '#menu a {\n  color: rebeccapurple;\n}\n\n.activo {\n  color: crimson;\n}',
    spec: {
      dom: [
        { label: 'Enlace activo en crimson', selector: 'a.activo', style: { color: 'crimson' }, msg: '`.activo` (0,1,0) pierde contra `#menu a` (1,0,1). Haz su selector más específico, por ejemplo `#menu .activo`.' },
        { label: 'El resto, morados', selector: 'a:not(.activo)', style: { color: 'rebeccapurple' }, msg: 'Los demás enlaces deben seguir en `rebeccapurple`.' },
      ],
      must: [{ re: '^(?![\\s\\S]*!important)', msg: 'Funciona, pero con `!important`. Resuélvelo con especificidad.', title: 'Sin !important', category: 'comprension' }],
    },
    hints: [
      { level: 'Orientación', text: 'Cuenta la especificidad de los dos selectores.' },
      { level: 'Razonamiento', text: '`#menu a` = (1,0,1). `.activo` = (0,1,0). ¿Cómo consigues un id en el segundo?' },
      { level: 'Pseudocódigo', text: '#menu .activo { crimson }   →  (1,1,0)', pre: true },
      { level: 'Ayuda técnica', text: 'Cambia `.activo` por `#menu .activo` (o `#menu a.activo`).' },
    ],
    solution: { code: '#menu a {\n  color: rebeccapurple;\n}\n\n#menu .activo {\n  color: crimson;\n}', explanation: '`#menu .activo` (1,1,0) es más específico que `#menu a` (1,0,1).' },
    wrongs: [{ code: '#menu a {\n  color: rebeccapurple;\n}\n\n.activo {\n  color: crimson !important;\n}', category: 'comprension' }],
  },
  'css-casc-predict2': {
    id: 'css-casc-predict2', type: 'predict', kindLabel: 'Predice el resultado', topic: T,
    title: 'Herencias', difficulty: 2, xp: 10, concepts: ['css-herencia'],
    prompt: '¿Qué le pasa a la palabra «importante» (que está en un `<strong>` dentro del párrafo)?',
    pagina: P_HERENCIA,
    code: 'main {\n  color: teal;\n  border: 2px solid teal;\n}',
    options: [
      { text: 'Sale en verde azulado (teal), sin borde propio', correct: true },
      { text: 'Sale en teal y con su propio borde', concept: 'css-herencia', why: '`border` no se hereda: solo `main` tiene borde.' },
      { text: 'Sale en negro', concept: 'css-herencia', why: '`color` sí se hereda: el `strong` recibe el de `main` a través del párrafo.' },
    ],
    explain: ['`color` se hereda: main → p → strong.', '`border` no se hereda: solo lo tiene `main`.'],
  },
  'css-reto-blog': {
    id: 'css-reto-blog', type: 'code', variant: 'fix', kindLabel: 'Reto del módulo', topic: T,
    title: 'Arregla los estilos del blog', difficulty: 3, xp: 50, concepts: ['css-caja', 'css-box-sizing', 'css-cascada', 'css-herencia'],
    unlock: { any: ['css-caja-build', 'css-casc-fix', 'css-caja-complete'], count: 2, text: 'Supera al menos 2 actividades del módulo 3' },
    statement: 'La diseñadora del blog dejó estas instrucciones, pero su CSS no las cumple. Encuentra y corrige los fallos **sin usar `!important`**:\n\n1. Los artículos miden **600px** de ancho en total, con 24px de relleno.\n2. Los títulos de los artículos son de color `#6d28d9`.\n3. El artículo destacado tiene fondo `#fef3c7`.\n4. Los enlaces dentro de los artículos usan el color del texto que los rodea (heredado), no el azul del navegador.',
    pagina: doc('<main id="blog">\n  <article>\n    <h2>Primera entrada</h2>\n    <p>Hoy empiezo un blog. <a href="#">Lee más</a>.</p>\n  </article>\n  <article class="destacado">\n    <h2>Entrada destacada</h2>\n    <p>Esta es la más leída. <a href="#">Lee más</a>.</p>\n  </article>\n</main>', 'Blog'),
    starter: '#blog article {\n  width: 600px;\n  padding: 24px;\n  margin-bottom: 20px;\n  color: #1f2937;\n  background-color: white;\n}\n\n#blog h2 {\n  color: #6d28d9\n}\n\n.destacado {\n  background-color: #fef3c7;\n}\n\na {\n  color: #1f2937;\n}',
    spec: {
      dom: [
        { label: '600px en total', selector: 'article', ancho: 600, msg: 'Los artículos miden 648px: el relleno se suma. Usa `box-sizing: border-box`.' },
        { label: 'Títulos morados', selector: 'h2', min: 2, style: { color: '#6d28d9' }, msg: 'Los títulos de los artículos deben ser `#6d28d9`.' },
        { label: 'Destacado con fondo', selector: 'article.destacado', style: { 'background-color': '#fef3c7' }, msg: '`.destacado` pierde contra `#blog article`. Hazlo más específico (sin `!important`).' },
        { label: 'Primer artículo blanco', selector: 'article:not(.destacado)', style: { 'background-color': 'white' }, msg: 'El artículo normal debe seguir con fondo blanco.' },
        { label: 'Enlaces que heredan', regla: { selector: ['#blog article a', '#blog a', 'article a', 'a', 'article p a', '#blog article p a'], prop: 'color', valor: 'inherit' }, msg: 'Los enlaces deben **heredar** el color: `color: inherit` (ahora tienen un color fijo, que no cambiaría si cambia el del texto).' },
      ],
      must: [{ re: '^(?![\\s\\S]*!important)', msg: 'Sin `!important`: usa la especificidad.', title: 'Sin !important', category: 'comprension' }],
      sinAvisos: true,
    },
    hints: [
      { level: 'Orientación', text: 'Revisa las cuatro instrucciones una a una. Ejecuta y lee los avisos.' },
      { level: 'Razonamiento', text: '1: ¿qué se suma al ancho? 2: ¿falla de verdad? Compruébalo en la Vista previa antes de tocar nada (el `;` de la última declaración es opcional). 3: compara especificidades. 4: un color fijo no es lo mismo que heredarlo.' },
      { level: 'Pseudocódigo', text: '1 box-sizing: border-box\n2 (ya se cumple)\n3 #blog .destacado\n4 a { color: inherit }', pre: true },
      { level: 'Ayuda técnica', text: 'Añade `box-sizing: border-box;` a `#blog article`; cambia `.destacado` por `#blog .destacado`; y en la regla de los enlaces pon `color: inherit;`.' },
    ],
    solution: { code: '#blog article {\n  width: 600px;\n  padding: 24px;\n  box-sizing: border-box;\n  margin-bottom: 20px;\n  color: #1f2937;\n  background-color: white;\n}\n\n#blog h2 {\n  color: #6d28d9;\n}\n\n#blog .destacado {\n  background-color: #fef3c7;\n}\n\n#blog article a {\n  color: inherit;\n}', explanation: '`border-box` para el ancho, especificidad para el destacado y `inherit` para que los enlaces tomen el color del texto.' },
  },
});

export const REVIEW_M3 = [
  { id: 'css-r-capas', concept: 'css-caja', mode: 'choice', question: '¿Qué capa separa una caja de las demás, por fuera del borde?', options: [{ text: 'margin', correct: true }, { text: 'padding' }], explain: 'padding es por dentro.' },
  { id: 'css-r-bb', concept: 'css-box-sizing', mode: 'text', question: '¿Qué valor de `box-sizing` hace que `width` incluya relleno y borde?', answer: 'border-box', explain: 'El valor por defecto es content-box.' },
  { id: 'css-r-espec', concept: 'css-cascada', mode: 'choice', question: '¿Qué gana: `#menu a` o `.activo`?', options: [{ text: '`#menu a`', correct: true }, { text: '`.activo`' }], explain: '(1,0,1) frente a (0,1,0).' },
  { id: 'css-r-hereda', concept: 'css-herencia', mode: 'choice', question: '¿Se hereda `padding`?', options: [{ text: 'No', correct: true }, { text: 'Sí' }], explain: 'Las propiedades de la caja no se heredan.' },
];
