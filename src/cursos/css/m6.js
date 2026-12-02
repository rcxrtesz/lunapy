// CSS · Módulo 6 · Maquetación.
// MDN «CSS layout»: Introduction (normal flow, display) → Floats (solo mención) → Positioning →
// Flexbox → Grid → Challenge. Aquí Flexbox y Grid van antes que el posicionamiento: son las
// herramientas principales hoy, y el posicionamiento se usa para casos concretos.
import { doc, conPaginas } from './comun.js';

export const CONCEPTS_M6 = {
  'css-flujo': { name: 'Flujo normal y display', short: 'Flujo' },
  'css-flex': { name: 'Flexbox', short: 'Flexbox' },
  'css-grid': { name: 'Grid', short: 'Grid' },
  'css-posicion': { name: 'Posicionamiento', short: 'Posición' },
};

const P_FILA = doc('<div class="fila">\n  <div class="item">Uno</div>\n  <div class="item">Dos</div>\n  <div class="item">Tres</div>\n</div>');
const P_CABECERA = doc('<header class="cabecera">\n  <div class="logo">Moto Club</div>\n  <nav class="menu">\n    <a href="#">Rutas</a>\n    <a href="#">Socios</a>\n    <a href="#">Contacto</a>\n  </nav>\n</header>');
const P_GALERIA = doc('<div class="galeria">\n  <div class="foto">1</div>\n  <div class="foto">2</div>\n  <div class="foto">3</div>\n  <div class="foto">4</div>\n  <div class="foto">5</div>\n  <div class="foto">6</div>\n</div>');
const P_INSIGNIA = doc('<div class="tarjeta">\n  <span class="insignia">Nuevo</span>\n  <h2>Taller de fotografía</h2>\n  <p>Aprende a sacar fotos con tu móvil.</p>\n</div>');
const P_LARGA = doc('<header class="barra">Mi web</header>\n<main>\n  <p>Desplázate hacia abajo…</p>\n  <p style="height: 600px">(mucho contenido)</p>\n  <p>Fin.</p>\n</main>');

const ESTILO_ITEMS = '.item, .foto {\n  padding: 1rem;\n  background-color: #ddd6fe;\n  border: 1px solid #a78bfa;\n}\n\n';

// ===================================================================== 6.1
const L_FLUJO = {
  id: 'css-flujo', moduleId: 'css-m6', code: '6.1', title: 'Flujo normal y display', minutes: 20, bonusXp: 20,
  teaser: 'Antes de colocar cajas a tu manera, hay que saber dónde las coloca el navegador solo. Ese orden se llama flujo normal.',
  celebration: 'Ya entiendes el flujo normal y cómo `display` cambia el comportamiento de una caja.',
  objectives: ['Explicar el flujo normal', 'Usar `display: none` para ocultar', 'Saber que existen las técnicas antiguas (float) y por qué hoy se usan Flexbox y Grid'],
  prerequisites: ['Módulos 1–5'],
  steps: [
    {
      id: 'flujo', title: 'El flujo normal', concepts: ['css-flujo'],
      blocks: [
        { type: 'p', text: 'Sin CSS de maquetación, el navegador coloca las cajas en el **flujo normal**: las de bloque, una **debajo** de otra, ocupando todo el ancho; las de línea, una **al lado** de otra dentro del texto, saltando de línea cuando no caben. Es el orden del HTML.' },
        { type: 'code', run: true, pagina: P_FILA, code: ESTILO_ITEMS + '/* Sin nada más: los div son de bloque, uno debajo de otro */' },
        { type: 'p', text: 'La propiedad `display` decide cómo se comporta una caja **y cómo coloca a sus hijos**: `block`, `inline`, `inline-block`, `none` (desaparece: no ocupa sitio ni se lee), y los dos sistemas de maquetación modernos: `flex` y `grid`.' },
        {
          type: 'more', summary: '¿Y float?', items: [
            'Antes de Flexbox y Grid, las columnas se hacían con `float: left`, pensado en realidad para que el texto rodee una imagen.',
            'Lo encontrarás en webs antiguas. Para maquetar, hoy se usan Flexbox y Grid; `float` queda para su uso original.',
          ],
        },
        {
          type: 'check', id: 'css-q-none', concept: 'css-flujo', mode: 'choice',
          question: '¿Qué pasa con un elemento con `display: none`?',
          options: [
            { text: 'Desaparece: no se ve, no ocupa sitio y los lectores de pantalla no lo leen', correct: true },
            { text: 'Se vuelve transparente pero ocupa su sitio', why: 'Eso hace `visibility: hidden` (o `opacity: 0`).' },
            { text: 'Se convierte en una caja en línea', why: 'Eso es `display: inline`.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'css-flujo-predict' },
    { id: 'a2', activity: 'css-flujo-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Flujo normal: bloques uno debajo de otro; elementos en línea, uno al lado de otro.',
    '`display` decide el tipo de caja y cómo coloca a sus hijos (`flex`, `grid`).',
    '`display: none` hace desaparecer un elemento.',
    '`float` es una técnica antigua de maquetación: hoy se usan Flexbox y Grid.',
  ],
};

// ===================================================================== 6.2
const L_FLEX = {
  id: 'css-flex', moduleId: 'css-m6', code: '6.2', title: 'Flexbox', minutes: 35, bonusXp: 30,
  teaser: 'Menús, barras de botones, tarjetas en fila… Flexbox coloca cajas en una dirección y reparte el espacio entre ellas.',
  celebration: 'Ya dominas Flexbox: colocar en fila o columna, alinear y repartir el espacio.',
  objectives: ['Activar Flexbox en un contenedor', 'Cambiar la dirección con `flex-direction`', 'Alinear con `justify-content` y `align-items`', 'Separar con `gap` y repartir con `flex`'],
  prerequisites: ['Lección 6.1'],
  steps: [
    {
      id: 'activar', title: 'Contenedor y elementos', concepts: ['css-flex'],
      blocks: [
        { type: 'p', text: 'Flexbox trabaja en **una dimensión**: una fila o una columna. Se activa en el **contenedor** con `display: flex`, y sus **hijos directos** se colocan en fila. `gap` deja espacio entre ellos.' },
        { type: 'code', run: true, pagina: P_FILA, code: ESTILO_ITEMS + '.fila {\n  display: flex;\n  gap: 1rem;\n}' },
        { type: 'p', text: 'Recórrelo paso a paso: hasta que llega la regla `.fila`, los elementos están uno debajo de otro.' },
        { type: 'trace', pagina: P_FILA, code: ESTILO_ITEMS + '.fila {\n  display: flex;\n  gap: 1rem;\n}' },
      ],
    },
    {
      id: 'alinear', title: 'Ejes y alineación', concepts: ['css-flex'],
      blocks: [
        { type: 'p', text: 'Flexbox tiene un **eje principal** (la dirección de la fila; con `flex-direction: column`, vertical) y un **eje cruzado** (el perpendicular). `justify-content` reparte en el eje principal (`flex-start`, `center`, `space-between`…) y `align-items` alinea en el cruzado (`stretch`, `center`…).' },
        { type: 'code', run: true, pagina: P_CABECERA, code: '.cabecera {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1rem;\n  background-color: #1e1b4b;\n  color: white;\n}\n\n.menu {\n  display: flex;\n  gap: 1rem;\n}\n\n.menu a {\n  color: white;\n}' },
        { type: 'p', text: 'La cabecera es un contenedor flex con dos hijos (logo y menú), separados a los extremos con `space-between`. ¡Y el menú es otro contenedor flex! Se pueden anidar.' },
        {
          type: 'check', id: 'css-q-justify', concept: 'css-flex', mode: 'choice',
          question: 'Con `flex-direction: column`, ¿qué propiedad centra los elementos **verticalmente**?',
          options: [
            { text: '`justify-content: center`', correct: true },
            { text: '`align-items: center`', why: 'En columna, el eje principal es vertical: `justify-content` trabaja en vertical y `align-items` en horizontal.' },
          ],
        },
      ],
    },
    {
      id: 'repartir', title: 'Crecer y encoger', concepts: ['css-flex'],
      blocks: [
        { type: 'p', text: '`flex: 1` en los elementos hace que **crezcan** para repartirse el espacio sobrante a partes iguales. `flex-wrap: wrap` permite que bajen a otra fila si no caben.' },
        { type: 'code', run: true, pagina: P_FILA, code: ESTILO_ITEMS + '.fila {\n  display: flex;\n  gap: 1rem;\n}\n\n.item {\n  flex: 1;\n}' },
      ],
    },
    { id: 'a1', activity: 'css-flex-predict' },
    { id: 'a2', activity: 'css-flex-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`display: flex` en el contenedor; los hijos directos se colocan en fila.',
    '`flex-direction` (row/column); `gap` para separar.',
    '`justify-content`: eje principal. `align-items`: eje cruzado.',
    '`flex: 1` reparte el espacio; `flex-wrap: wrap` permite varias filas.',
  ],
};

// ===================================================================== 6.3
const L_GRID = {
  id: 'css-grid', moduleId: 'css-m6', code: '6.3', title: 'Grid', minutes: 30, bonusXp: 30,
  teaser: 'Para filas y columnas a la vez (una galería, el esqueleto de una página), Grid es la herramienta: dibujas la rejilla y colocas las cajas.',
  celebration: 'Ya sabes diseñar rejillas con columnas flexibles y hacer que un elemento ocupe varias.',
  objectives: ['Crear una rejilla con `grid-template-columns`', 'Usar la unidad `fr` y `repeat()`', 'Hacer que un elemento ocupe varias columnas', 'Crear rejillas que se adaptan con `auto-fit` y `minmax()`'],
  prerequisites: ['Lección 6.2'],
  steps: [
    {
      id: 'rejilla', title: 'Dibujar la rejilla', concepts: ['css-grid'],
      blocks: [
        { type: 'p', text: 'Grid trabaja en **dos dimensiones**. Con `display: grid` y `grid-template-columns` defines las columnas; los hijos se colocan solos, celda a celda. La unidad `fr` es una **fracción** del espacio libre: `1fr 1fr 1fr` son tres columnas iguales, que también se escribe `repeat(3, 1fr)`.' },
        { type: 'code', run: true, pagina: P_GALERIA, code: ESTILO_ITEMS + '.galeria {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 0.5rem;\n}' },
        {
          type: 'check', id: 'css-q-fr', concept: 'css-grid', mode: 'choice',
          question: 'Con `grid-template-columns: 2fr 1fr` en un contenedor de 600px (sin huecos), ¿cuánto mide la primera columna?',
          options: [
            { text: '400px', correct: true },
            { text: '300px', why: 'Eso sería con `1fr 1fr`.' },
            { text: '200px', why: 'Es la que tiene 2 de las 3 partes: 600 × 2/3 = 400.' },
          ],
        },
      ],
    },
    {
      id: 'ocupar', title: 'Ocupar varias celdas', concepts: ['css-grid'],
      blocks: [
        { type: 'p', text: '`grid-column: span 2` hace que un elemento ocupe **dos columnas** (y `grid-row: span 2`, dos filas).' },
        { type: 'code', run: true, pagina: P_GALERIA, code: ESTILO_ITEMS + '.galeria {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 0.5rem;\n}\n\n.foto:first-child {\n  grid-column: span 2;\n}' },
        { type: 'more', summary: 'Una rejilla que se adapta sola', items: ['`grid-template-columns: repeat(auto-fit, minmax(150px, 1fr))` mete tantas columnas como quepan, de al menos 150px cada una.', 'En un móvil habrá una o dos; en una pantalla grande, muchas. Sin una sola media query.'] },
      ],
    },
    { id: 'a1', activity: 'css-grid-build' },
    { id: 'a2', activity: 'css-grid-predict' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`display: grid` + `grid-template-columns`.',
    '`fr` reparte el espacio libre; `repeat(3, 1fr)`.',
    '`grid-column: span 2` ocupa dos columnas.',
    '`repeat(auto-fit, minmax(150px, 1fr))`: rejilla adaptable.',
    'Flexbox para una dimensión; Grid para dos.',
  ],
};

// ===================================================================== 6.4
const L_POSICION = {
  id: 'css-posicion', moduleId: 'css-m6', code: '6.4', title: 'Posicionamiento', minutes: 25, bonusXp: 25,
  teaser: 'Una insignia en la esquina de una tarjeta, una cabecera que se queda pegada al desplazarte… Para esos casos concretos está `position`.',
  celebration: 'Ya sabes sacar un elemento del flujo para colocarlo exactamente donde quieres.',
  objectives: ['Usar `position: relative` y `absolute` juntos', 'Fijar elementos con `sticky` y `fixed`', 'Ordenar capas con `z-index`'],
  prerequisites: ['Lección 6.3'],
  steps: [
    {
      id: 'absolute', title: 'relative + absolute', concepts: ['css-posicion'],
      blocks: [
        { type: 'p', text: '`position: absolute` saca un elemento del flujo y lo coloca con `top`, `right`, `bottom` y `left`, medidos desde su **antepasado posicionado** más cercano. Por eso se combina con `position: relative` en el contenedor: así la referencia es él, no la página.' },
        { type: 'code', run: true, pagina: P_INSIGNIA, code: '.tarjeta {\n  position: relative;\n  max-width: 300px;\n  padding: 1rem;\n  border: 1px solid #c4b5fd;\n  border-radius: 12px;\n}\n\n.insignia {\n  position: absolute;\n  top: -10px;\n  right: 10px;\n  padding: 0.2rem 0.6rem;\n  background-color: #db2777;\n  color: white;\n  border-radius: 999px;\n}' },
        {
          type: 'check', id: 'css-q-relative', concept: 'css-posicion', mode: 'choice',
          question: 'Quitas `position: relative` de la tarjeta. ¿Dónde va la insignia?',
          options: [
            { text: 'A la esquina de la página (su referencia pasa a ser el documento)', correct: true },
            { text: 'Se queda en la tarjeta', why: 'Sin un antepasado posicionado, `absolute` se mide desde el documento.' },
            { text: 'Vuelve al flujo normal', why: 'Sigue siendo `absolute`: fuera del flujo, pero con otra referencia.' },
          ],
        },
      ],
    },
    {
      id: 'fijos', title: 'sticky, fixed y z-index', concepts: ['css-posicion'],
      blocks: [
        { type: 'p', text: '`position: sticky; top: 0` hace que un elemento se quede **pegado** arriba al desplazarte (dentro de su contenedor). `fixed` lo fija a la **ventana** siempre. Cuando se solapan cajas posicionadas, `z-index` decide cuál va delante (más alto = más delante).' },
        { type: 'code', run: true, pagina: P_LARGA, code: '.barra {\n  position: sticky;\n  top: 0;\n  padding: 0.75rem 1rem;\n  background-color: #4c1d95;\n  color: white;\n  z-index: 10;\n}' },
        { type: 'callout', tone: 'warn', title: 'Úsalo con moderación', text: 'Un elemento `fixed` tapa contenido, sobre todo en el móvil. Y maquetar una página entera con `absolute` la hace frágil: para colocar en general, Flexbox y Grid.' },
      ],
    },
    { id: 'a1', activity: 'css-pos-complete' },
    { id: 'a2', activity: 'css-pos-predict' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`absolute` se coloca respecto a su antepasado posicionado: pon `relative` al contenedor.',
    '`sticky` se queda pegado al desplazarte; `fixed`, fijo a la ventana.',
    '`z-index` ordena las capas.',
    'Para maquetar, Flexbox y Grid; `position` para casos concretos.',
  ],
};

export const LESSONS_M6 = [L_FLUJO, L_FLEX, L_GRID, L_POSICION];

// ===================================================================== actividades
const T = 'Maquetación';

export const ACTIVITIES_M6 = conPaginas({
  'css-flex-predict': {
    id: 'css-flex-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: T,
    title: '¿Dónde quedan?', difficulty: 2, xp: 10, concepts: ['css-flex'],
    prompt: 'Tres cajas en un contenedor de 600px de ancho. ¿Cómo quedan?',
    pagina: P_FILA,
    code: '.fila {\n  display: flex;\n  justify-content: space-between;\n}\n\n.item {\n  width: 100px;\n}',
    options: [
      { text: 'Una a la izquierda, otra en el centro y otra a la derecha, con el espacio repartido entre ellas', correct: true },
      { text: 'Las tres juntas a la izquierda', concept: 'css-flex', why: 'Eso sería `justify-content: flex-start` (el valor por defecto).' },
      { text: 'Una debajo de otra', concept: 'css-flex', why: 'Con `display: flex` (dirección `row` por defecto) se colocan en fila.' },
    ],
    explain: ['`display: flex` pone los hijos en fila.', '`space-between` deja la primera al principio, la última al final y reparte el espacio sobrante entre ellas.'],
  },
  'css-flex-build': {
    id: 'css-flex-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'La cabecera del club', difficulty: 3, xp: 30, concepts: ['css-flex'],
    statement: 'Maqueta la cabecera con Flexbox:\n\n- el logo a la izquierda y el menú a la derecha, centrados verticalmente;\n- los enlaces del menú en fila, separados `1.5rem` (con `gap`);\n- fondo `#1e1b4b`, texto y enlaces blancos y relleno `1rem`.',
    pagina: P_CABECERA,
    starter: '',
    spec: {
      dom: [
        { label: 'Cabecera flex', selector: '.cabecera', style: { display: 'flex' }, msg: 'La cabecera es el contenedor: `display: flex`.' },
        { label: 'Logo y menú en fila', selector: '.cabecera > *', enFila: true, msg: 'El logo y el menú deben quedar en la misma fila.' },
        { label: 'A los extremos', selector: '.cabecera', style: { 'justify-content': 'space-between' }, msg: 'Logo a un lado y menú al otro: `justify-content: space-between`.' },
        { label: 'Centrados en vertical', selector: '.cabecera', style: { 'align-items': 'center' }, msg: 'Centrados verticalmente: `align-items: center`.' },
        { label: 'Enlaces en fila', selector: '.menu a', enFila: true, msg: 'Los enlaces del menú en fila: el menú también es un contenedor flex.' },
        { label: 'Separación del menú', selector: '.menu', style: { 'column-gap': '24px' }, msg: '`gap: 1.5rem` en el menú.' },
        { label: 'Colores', selector: '.cabecera', style: { 'background-color': '#1e1b4b', color: 'white' }, msg: 'Fondo `#1e1b4b` y texto blanco.' },
        { label: 'Enlaces blancos', selector: '.menu a', style: { color: 'white' }, msg: 'Los enlaces no heredan el color: ponlos blancos.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Hay dos contenedores flex: la cabecera (logo + menú) y el menú (los enlaces).' },
      { level: 'Razonamiento', text: '¿Qué valor de `justify-content` lleva un hijo a cada extremo?' },
      { level: 'Pseudocódigo', text: '.cabecera { flex; space-between; center; colores; relleno }\n.menu { flex; gap }\n.menu a { blanco }', pre: true },
      { level: 'Ayuda técnica', text: 'Mira el ejemplo de la lección: es la misma estructura.' },
    ],
    solution: { code: '.cabecera {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1rem;\n  background-color: #1e1b4b;\n  color: white;\n}\n\n.menu {\n  display: flex;\n  gap: 1.5rem;\n}\n\n.menu a {\n  color: white;\n}', explanation: 'Dos contenedores flex anidados: la cabecera reparte logo y menú; el menú coloca sus enlaces.' },
    wrongs: [{ code: '.cabecera {\n  display: flex;\n  align-items: center;\n  padding: 1rem;\n  background-color: #1e1b4b;\n  color: white;\n}\n.menu { display: flex; gap: 1.5rem; }\n.menu a { color: white; }', category: 'logica' }],
  },
  'css-grid-build': {
    id: 'css-grid-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'La galería', difficulty: 3, xp: 30, concepts: ['css-grid'],
    statement: 'Coloca las seis fotos en una rejilla de **3 columnas iguales** con `0.5rem` de separación (usa `fr` y `repeat`). La primera foto debe ocupar **dos columnas**.',
    pagina: P_GALERIA,
    starter: ESTILO_ITEMS,
    spec: {
      dom: [
        { label: 'Rejilla', selector: '.galeria', style: { display: 'grid' }, msg: 'La galería necesita `display: grid`.' },
        { label: '3 columnas', selector: '.galeria', columnas: 3, msg: 'Debe haber 3 columnas: `grid-template-columns: repeat(3, 1fr)`.' },
        { label: 'Separación', selector: '.galeria', style: { 'row-gap': '8px', 'column-gap': '8px' }, msg: '`gap: 0.5rem`.' },
        { label: 'La primera ocupa dos', selector: '.foto:first-child', style: { 'grid-column-start': 'span 2' }, msg: 'La primera foto: `grid-column: span 2`.' },
        { label: 'Columnas iguales', selector: '.foto:nth-child(3), .foto:nth-child(4)', ancho: Math.round((784 - 16) / 3), msg: 'Las columnas deben ser iguales: `1fr` cada una.' },
      ],
      must: [{ re: 'repeat\\s*\\(\\s*3\\s*,\\s*1fr\\s*\\)', msg: 'Escribe las columnas con `repeat(3, 1fr)`.', title: 'Usa repeat y fr', category: 'comprension' }],
    },
    hints: [
      { level: 'Orientación', text: 'Dos reglas: el contenedor (`.galeria`) y la primera foto.' },
      { level: 'Razonamiento', text: '`repeat(3, 1fr)` = tres columnas de una fracción cada una.' },
      { level: 'Pseudocódigo', text: '.galeria { grid; 3 columnas; gap }\n.foto:first-child { ocupa 2 }', pre: true },
      { level: 'Ayuda técnica', text: '`grid-template-columns: repeat(3, 1fr);` y `grid-column: span 2;`' },
    ],
    solution: { code: ESTILO_ITEMS + '.galeria {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 0.5rem;\n}\n\n.foto:first-child {\n  grid-column: span 2;\n}', explanation: 'La rejilla coloca las fotos sola; la primera ocupa dos celdas y empuja a las demás.' },
    wrongs: [{ code: ESTILO_ITEMS + '.galeria {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: 0.5rem;\n}\n\n.foto:first-child {\n  grid-column: span 2;\n}', category: 'comprension' }],
  },
  'css-pos-complete': {
    id: 'css-pos-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: T,
    title: 'La insignia en su sitio', difficulty: 2, xp: 20, concepts: ['css-posicion'],
    statement: 'La insignia «Nuevo» debe quedar en la esquina superior derecha **de la tarjeta**. Completa los `___`.',
    pagina: P_INSIGNIA,
    starter: '.tarjeta {\n  position: ___;\n  max-width: 300px;\n  padding: 1rem;\n  border: 1px solid #c4b5fd;\n}\n\n.insignia {\n  position: ___;\n  top: 0;\n  right: 0;\n  background-color: #db2777;\n  color: white;\n}',
    spec: {
      blanks: true,
      dom: [
        { label: 'Tarjeta como referencia', selector: '.tarjeta', style: { position: 'relative' }, msg: 'La tarjeta debe ser la referencia: `position: relative`.' },
        { label: 'Insignia fuera del flujo', selector: '.insignia', style: { position: 'absolute' }, msg: 'La insignia: `position: absolute`.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Un hueco para el contenedor y otro para el elemento que se coloca.' },
      { level: 'Razonamiento', text: '¿Desde dónde se miden `top` y `right` de un elemento `absolute`?' },
      { level: 'Pseudocódigo', text: '.tarjeta → relative\n.insignia → absolute', pre: true },
      { level: 'Ayuda técnica', text: 'Huecos: `relative` y `absolute`.' },
    ],
    solution: { code: '.tarjeta {\n  position: relative;\n  max-width: 300px;\n  padding: 1rem;\n  border: 1px solid #c4b5fd;\n}\n\n.insignia {\n  position: absolute;\n  top: 0;\n  right: 0;\n  background-color: #db2777;\n  color: white;\n}', explanation: '`relative` en la tarjeta la convierte en la referencia de la insignia `absolute`.' },
  },
  'css-reto-maqueta': {
    id: 'css-reto-maqueta', type: 'code', variant: 'build', kindLabel: 'Reto del módulo', topic: T,
    title: 'Maqueta la página de talleres', difficulty: 3, xp: 60, concepts: ['css-flex', 'css-grid', 'css-posicion'],
    unlock: { any: ['css-flex-build', 'css-grid-build', 'css-pos-complete'], count: 2, text: 'Supera al menos 2 actividades del módulo 6' },
    statement: 'Maqueta la página:\n\n- la cabecera, **pegada arriba** al desplazarte, con el título a la izquierda y el menú a la derecha (Flexbox), centrados en vertical;\n- los talleres en una **rejilla de 3 columnas** iguales con `1rem` de separación;\n- cada taller con relleno `1rem`, borde `1px solid #c4b5fd` y la insignia «Nuevo» en su esquina superior derecha.',
    pagina: doc('<header class="cabecera">\n  <h1>Talleres</h1>\n  <nav class="menu">\n    <a href="#">Inicio</a>\n    <a href="#">Inscripción</a>\n  </nav>\n</header>\n<main class="talleres">\n  <article class="taller"><span class="insignia">Nuevo</span><h2>Fotografía</h2><p>Con el móvil.</p></article>\n  <article class="taller"><h2>Cocina</h2><p>De aprovechamiento.</p></article>\n  <article class="taller"><h2>Programación</h2><p>Desde cero.</p></article>\n</main>', 'Talleres'),
    starter: '',
    spec: {
      dom: [
        { label: 'Cabecera pegada', selector: '.cabecera', style: { position: 'sticky', top: '0px' }, msg: 'La cabecera: `position: sticky; top: 0`.' },
        { label: 'Cabecera flex', selector: '.cabecera', style: { display: 'flex', 'justify-content': 'space-between', 'align-items': 'center' }, msg: 'Cabecera con Flexbox: `space-between` y `align-items: center`.' },
        { label: 'Título y menú en fila', selector: '.cabecera > *', enFila: true, msg: 'Título y menú en la misma fila.' },
        { label: 'Rejilla de 3', selector: '.talleres', columnas: 3, msg: 'Los talleres: `display: grid` con 3 columnas.' },
        { label: 'Talleres en fila', selector: '.taller', enFila: true, msg: 'Los tres talleres deben quedar en la misma fila.' },
        { label: 'Separación', selector: '.talleres', style: { 'column-gap': '16px' }, msg: '`gap: 1rem`.' },
        { label: 'Talleres con relleno y borde', selector: '.taller', style: { 'padding-top': '16px', 'border-top-color': '#c4b5fd' }, msg: 'Cada taller: `padding: 1rem` y `border: 1px solid #c4b5fd`.' },
        { label: 'Taller como referencia', selector: '.taller', style: { position: 'relative' }, msg: 'Para colocar la insignia, el taller necesita `position: relative`.' },
        { label: 'Insignia', selector: '.insignia', style: { position: 'absolute', top: '0px', right: '0px' }, msg: 'La insignia: `position: absolute; top: 0; right: 0`.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Tres partes: cabecera (sticky + flex), rejilla de talleres (grid) y la insignia (relative + absolute).' },
      { level: 'Razonamiento', text: 'Cada técnica para lo suyo: Flexbox en una dimensión, Grid en la rejilla, `position` para la insignia.' },
      { level: 'Pseudocódigo', text: '.cabecera { sticky; top 0; flex; space-between; center }\n.menu { flex; gap }\n.talleres { grid; 3 columnas; gap }\n.taller { relleno; borde; relative }\n.insignia { absolute; top 0; right 0 }', pre: true },
      { level: 'Ayuda técnica', text: 'Reúne tus soluciones de la cabecera del club, la galería y la insignia.' },
    ],
    solution: { code: '.cabecera {\n  position: sticky;\n  top: 0;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 0 1rem;\n  background-color: white;\n}\n\n.menu {\n  display: flex;\n  gap: 1rem;\n}\n\n.talleres {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 1rem;\n}\n\n.taller {\n  position: relative;\n  padding: 1rem;\n  border: 1px solid #c4b5fd;\n}\n\n.insignia {\n  position: absolute;\n  top: 0;\n  right: 0;\n  padding: 0.2rem 0.5rem;\n  background-color: #db2777;\n  color: white;\n}', explanation: 'Cada herramienta para su caso: Flexbox para la cabecera, Grid para la rejilla y `position` para la insignia y la cabecera pegada.' },
  },
  'css-flujo-predict': {
    id: 'css-flujo-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: T,
    title: 'none o hidden', difficulty: 2, xp: 10, concepts: ['css-flujo'],
    prompt: '¿Qué se ve en la fila de la página?',
    pagina: P_FILA,
    code: '.item {\n  display: inline-block;\n  width: 100px;\n  background-color: #ddd6fe;\n}\n\n.item:nth-child(2) {\n  visibility: hidden;\n}',
    options: [
      { text: '«Uno», un hueco vacío del tamaño de una caja y «Tres», en la misma línea', correct: true },
      { text: '«Uno» y «Tres» juntas', concept: 'css-flujo', why: 'Eso pasaría con `display: none`: `visibility: hidden` oculta, pero **mantiene el sitio**.' },
      { text: 'Las tres cajas, una debajo de otra', concept: 'css-flujo', why: '`inline-block` las coloca una al lado de otra, como palabras.' },
    ],
    explain: ['`inline-block`: en línea, pero con ancho propio.', '`visibility: hidden` la hace invisible sin quitarle su espacio.'],
  },
  'css-flujo-build': {
    id: 'css-flujo-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'Sin Flexbox', difficulty: 2, xp: 20, concepts: ['css-flujo'],
    statement: 'Sin usar Flexbox ni Grid, coloca las cajas una al lado de otra con `display: inline-block`, de `120px` de ancho cada una, y haz **desaparecer** la segunda (que no ocupe sitio).',
    pagina: P_FILA,
    starter: ESTILO_ITEMS,
    spec: {
      dom: [
        { label: 'La segunda desaparece', selector: '.item:nth-child(2)', style: { display: 'none' }, msg: 'La segunda caja no debe ocupar sitio: `display: none`.' },
        { label: 'Las otras, en fila', selector: '.item:not(:nth-child(2))', enFila: true, msg: 'Las cajas, una al lado de otra: `display: inline-block`.' },
        { label: 'De 120px', selector: '.item:not(:nth-child(2))', style: { display: 'inline-block' }, ancho: 120, msg: '`width: 120px` con `box-sizing: border-box` (o el ancho que dé 120px en total).' },
      ],
      must: [{ re: '^(?![\\s\\S]*display\\s*:\\s*(flex|grid))', msg: 'Hazlo sin Flexbox ni Grid: con `inline-block`.', title: 'Sin Flexbox', category: 'comprension' }],
    },
    hints: [
      { level: 'Orientación', text: 'Dos reglas: todas las cajas y la segunda.' },
      { level: 'Razonamiento', text: '`inline-block` va en línea como una palabra, pero acepta `width`. Y la caja mide el ancho más relleno y borde.' },
      { level: 'Pseudocódigo', text: '.item { inline-block; border-box; width 120px }\n.item:nth-child(2) { display none }', pre: true },
      { level: 'Ayuda técnica', text: 'Para que mida 120px en total, añade `box-sizing: border-box`.' },
    ],
    solution: { code: ESTILO_ITEMS + '.item {\n  display: inline-block;\n  box-sizing: border-box;\n  width: 120px;\n}\n\n.item:nth-child(2) {\n  display: none;\n}', explanation: '`inline-block` coloca en línea con ancho propio; `display: none` quita la caja del todo.' },
    wrongs: [{ code: ESTILO_ITEMS + '.item {\n  display: inline-block;\n  box-sizing: border-box;\n  width: 120px;\n}\n\n.item:nth-child(2) {\n  visibility: hidden;\n}', category: 'logica' }],
  },

  'css-grid-predict': {
    id: 'css-grid-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: T,
    title: '¿Cuántas columnas caben?', difficulty: 3, xp: 15, concepts: ['css-grid'],
    prompt: 'El contenedor mide **500px** de ancho y no tiene huecos (`gap`). ¿Cuántas columnas tiene la rejilla?',
    pagina: P_GALERIA,
    code: '.galeria {\n  width: 500px;\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n}',
    options: [
      { text: '3 columnas, de unos 166px cada una', correct: true },
      { text: '6 columnas, una por foto', concept: 'css-grid', why: 'Cada columna mide **al menos** 150px: en 500px solo caben 3.' },
      { text: '3 columnas de 150px y un hueco de 50px', concept: 'css-grid', why: 'El máximo es `1fr`: las columnas crecen para repartirse el espacio sobrante.' },
    ],
    explain: ['Caben 3 columnas de 150px (450px); una cuarta no.', 'Con `1fr` como máximo, se reparten los 500px: unos 166px cada una.'],
  },

  'css-pos-predict': {
    id: 'css-pos-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: T,
    title: '¿Cuál va delante?', difficulty: 2, xp: 10, concepts: ['css-posicion'],
    prompt: 'Las tres cajas se solapan. ¿Cuál se ve **delante**?',
    pagina: P_FILA,
    code: '.fila {\n  position: relative;\n  height: 120px;\n}\n\n.item {\n  position: absolute;\n  width: 100px;\n  height: 60px;\n  background-color: #ddd6fe;\n  border: 1px solid #7c3aed;\n}\n\n.item:nth-child(1) { top: 0;    left: 0;    z-index: 3; }\n.item:nth-child(2) { top: 20px; left: 30px; z-index: 1; }\n.item:nth-child(3) { top: 40px; left: 60px; }',
    options: [
      { text: '«Uno»', correct: true },
      { text: '«Tres», porque está la última en el HTML', concept: 'css-posicion', why: 'El orden del HTML solo decide si **no** hay `z-index`. «Uno» tiene el más alto.' },
      { text: '«Dos»', concept: 'css-posicion', why: 'Tiene `z-index: 1`, menos que «Uno» (3).' },
    ],
    explain: ['Con `z-index`, el número más alto va delante: «Uno» (3).', '«Tres» no tiene `z-index` (vale `auto`): queda por debajo de las que sí tienen uno positivo.'],
  },
});

export const REVIEW_M6 = [
  { id: 'css-r-flex', concept: 'css-flex', mode: 'choice', question: '¿Dónde se escribe `display: flex`?', options: [{ text: 'En el contenedor', correct: true }, { text: 'En cada elemento hijo' }], explain: 'Los hijos directos se colocan solos.' },
  { id: 'css-r-justify', concept: 'css-flex', mode: 'choice', question: 'En una fila flex, ¿qué propiedad reparte el espacio horizontal?', options: [{ text: '`justify-content`', correct: true }, { text: '`align-items`' }], explain: 'Eje principal.' },
  { id: 'css-r-fr', concept: 'css-grid', mode: 'text', question: 'Completa para tres columnas iguales: `grid-template-columns: repeat(3, ___)`', answer: '1fr', explain: 'Una fracción cada una.' },
  { id: 'css-r-absolute', concept: 'css-posicion', mode: 'choice', question: 'Para colocar un elemento `absolute` dentro de su tarjeta, la tarjeta necesita…', options: [{ text: '`position: relative`', correct: true }, { text: '`display: flex`' }, { text: '`z-index`' }], explain: 'Así es la referencia.' },
];
