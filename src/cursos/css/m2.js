// CSS · Módulo 2 · Más selectores.
// MDN: Attribute selectors → Pseudo-classes and pseudo-elements → Combinators. Se apoya en
// los selectores básicos (1.2) y en el árbol del documento (curso de HTML).
import { doc, conPaginas } from './comun.js';

export const CONCEPTS_M2 = {
  'css-pseudo': { name: 'Pseudoclases y pseudoelementos', short: 'Pseudoclases' },
  'css-combinadores': { name: 'Combinadores y selectores de atributo', short: 'Combinadores' },
};

const P_MENU = doc('<nav>\n  <a href="#">Inicio</a>\n  <a href="#">Recetas</a>\n  <a href="#">Contacto</a>\n</nav>\n<p>Pasa el ratón por los enlaces, o recórrelos con la tecla Tab.</p>');
const P_LISTA = doc('<h2>Clasificación</h2>\n<ol>\n  <li>Las Lunas</li>\n  <li>Los Cometas</li>\n  <li>Las Estrellas</li>\n  <li>Los Planetas</li>\n  <li>Las Galaxias</li>\n</ol>');
const P_ARTICULO = doc('<article>\n  <h2>El faro</h2>\n  <p>Había una vez un faro en lo alto de un acantilado.</p>\n  <p>Cada noche giraba su luz sobre el mar.</p>\n</article>\n<p>Este párrafo está fuera del artículo.</p>');
const P_TABLA = doc('<table>\n  <tr><th>Día</th><th>Actividad</th></tr>\n  <tr><td>Lunes</td><td>Natación</td></tr>\n  <tr><td>Martes</td><td>Ajedrez</td></tr>\n  <tr><td>Miércoles</td><td>Teatro</td></tr>\n  <tr><td>Jueves</td><td>Robótica</td></tr>\n</table>');
const P_NAV_ANIDADA = doc('<nav>\n  <ul>\n    <li><a href="#">Inicio</a></li>\n    <li><a href="#">Cursos</a>\n      <ul>\n        <li><a href="#">HTML</a></li>\n        <li><a href="#">CSS</a></li>\n      </ul>\n    </li>\n  </ul>\n</nav>');
const P_FORM = doc('<h2>Inscripción</h2>\n<p class="ayuda">Rellena todos los campos.</p>\n<label for="n">Nombre</label>\n<input id="n" type="text">\n<label for="c">Correo</label>\n<input id="c" type="email">\n<p>Gracias por apuntarte.</p>\n<a href="https://developer.mozilla.org/">MDN</a> · <a href="#normas">Normas</a>');

// ===================================================================== 2.1
const L_PSEUDO = {
  id: 'css-pseudo', moduleId: 'css-m2', code: '2.1', title: 'Pseudoclases y pseudoelementos', minutes: 30, bonusXp: 25,
  teaser: 'Un enlace que cambia al pasar el ratón, filas de tabla alternas, una letra capital… Todo eso se consigue con selectores «especiales».',
  celebration: 'Ya sabes dar estilo según el estado y la posición de un elemento, y añadir decoración sin tocar el HTML.',
  objectives: ['Dar estilo a estados con `:hover` y `:focus`', 'Elegir por posición con `:first-child`, `:last-child` y `:nth-child()`', 'Usar `::first-letter`, `::before` y `::after`'],
  prerequisites: ['Módulo 1'],
  steps: [
    {
      id: 'estados', title: 'Estados: `:hover` y `:focus`', concepts: ['css-pseudo'],
      blocks: [
        { type: 'p', text: 'Una **pseudoclase** elige un elemento cuando está en un **estado** concreto. Se escribe con **dos puntos**: `a:hover` (el ratón está encima) o `a:focus` (tiene el foco del teclado).' },
        { type: 'code', run: true, pagina: P_MENU, code: 'a {\n  color: rebeccapurple;\n}\n\na:hover,\na:focus {\n  color: white;\n  background-color: rebeccapurple;\n}' },
        { type: 'callout', tone: 'info', title: 'No te olvides de `:focus`', text: 'Mucha gente navega con el **teclado** (Tab). Si solo das estilo a `:hover`, no verán dónde están. Por eso `:hover` y `:focus` suelen ir juntos.' },
        {
          type: 'check', id: 'css-q-hover', concept: 'css-pseudo', mode: 'choice',
          question: '¿Cuándo se aplica `button:focus`?',
          options: [
            { text: 'Cuando el botón tiene el foco (por ejemplo, al llegar a él con Tab)', correct: true },
            { text: 'Siempre que el botón esté en pantalla', why: 'Eso sería `button` a secas.' },
            { text: 'Solo al pasar el ratón por encima', why: 'Eso es `:hover`.' },
          ],
        },
      ],
    },
    {
      id: 'posicion', title: 'Posición: primero, último, pares…', concepts: ['css-pseudo'],
      blocks: [
        { type: 'p', text: '`:first-child` y `:last-child` eligen el primer y el último hijo de su padre. `:nth-child()` elige por número: `:nth-child(2)` (el segundo), `:nth-child(odd)` (impares), `:nth-child(even)` (pares) o una fórmula como `3n` (uno de cada tres).' },
        { type: 'code', run: true, pagina: P_LISTA, code: 'li:first-child {\n  font-weight: bold;\n  color: goldenrod;\n}\n\nli:nth-child(even) {\n  background-color: #f3e8ff;\n}\n\nli:last-child {\n  color: gray;\n}' },
        { type: 'p', text: 'Recórrelo paso a paso y fíjate en qué elementos marca cada regla.' },
        { type: 'trace', pagina: P_LISTA, code: 'li:first-child {\n  font-weight: bold;\n}\n\nli:nth-child(even) {\n  background-color: #f3e8ff;\n}' },
        {
          type: 'check', id: 'css-q-nth', concept: 'css-pseudo', mode: 'choice',
          question: 'En una lista de 5 elementos, ¿cuántos elige `li:nth-child(odd)`?',
          options: [
            { text: '3 (el 1.º, el 3.º y el 5.º)', correct: true },
            { text: '2', why: 'Eso serían los pares (2.º y 4.º).' },
            { text: '5', why: '`odd` son solo los impares.' },
          ],
        },
      ],
    },
    {
      id: 'pseudoelementos', title: 'Pseudoelementos', concepts: ['css-pseudo'],
      blocks: [
        { type: 'p', text: 'Un **pseudoelemento** elige una **parte** de un elemento, o crea una caja que no está en el HTML. Se escribe con **cuatro puntos** (`::`). `::first-letter` es la primera letra; `::before` y `::after` añaden contenido antes o después, con la propiedad `content`.' },
        { type: 'code', run: true, pagina: P_ARTICULO, code: 'article p:first-of-type::first-letter {\n  font-size: 2.5em;\n  color: darkred;\n}\n\nh2::before {\n  content: "★ ";\n  color: goldenrod;\n}' },
        { type: 'callout', tone: 'warn', title: 'Solo decoración', text: 'Lo que añades con `::before` y `::after` no forma parte del contenido: algunos lectores de pantalla no lo leen y no se puede seleccionar. Úsalo para adornos, nunca para información.' },
      ],
    },
    { id: 'a1', activity: 'css-pseudo-predict' },
    { id: 'a2', activity: 'css-pseudo-complete' },
    { id: 'a3', activity: 'css-pseudo-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Pseudoclase (`:`): estado o posición. `:hover`, `:focus` (siempre junto a `:hover`), `:first-child`, `:last-child`, `:nth-child()`.',
    'Pseudoelemento (`::`): una parte o una caja extra. `::first-letter`, `::before`, `::after` con `content`.',
    'Lo de `::before`/`::after` es decoración, no contenido.',
  ],
};

// ===================================================================== 2.2
const L_COMBINADORES = {
  id: 'css-combinadores', moduleId: 'css-m2', code: '2.2', title: 'Combinadores y selectores de atributo', minutes: 30, bonusXp: 25,
  teaser: '«Los enlaces que están dentro del menú», «el párrafo que va justo después de un título»… Los combinadores eligen elementos por su lugar en el árbol.',
  celebration: 'Ya sabes elegir elementos por su relación con otros y por sus atributos.',
  objectives: ['Usar el combinador descendiente (espacio) y el de hijo (`>`)', 'Usar los combinadores de hermanos (`+` y `~`)', 'Elegir por atributo: `[type="email"]`, `[href^="https"]`'],
  prerequisites: ['Lección 2.1'],
  steps: [
    {
      id: 'descendiente', title: 'Descendiente e hijo', concepts: ['css-combinadores'],
      blocks: [
        { type: 'p', text: 'Un **espacio** entre dos selectores significa «**dentro de**», a cualquier profundidad: `article p` elige los párrafos que están en un `article`. El signo `>` significa «**hijo directo**»: `nav > ul > li` solo elige los `li` de primer nivel.' },
        { type: 'code', run: true, pagina: P_ARTICULO, code: 'article p {\n  color: navy;\n}' },
        { type: 'p', text: 'Compara el descendiente con el hijo en este menú con una sublista. Recórrelo paso a paso:' },
        { type: 'trace', pagina: P_NAV_ANIDADA, code: 'nav li {\n  color: gray;\n}\n\nnav > ul > li {\n  font-weight: bold;\n}' },
        {
          type: 'check', id: 'css-q-desc', concept: 'css-combinadores', mode: 'choice',
          question: 'En el menú anterior, ¿qué `li` elige `nav > ul > li`?',
          options: [
            { text: 'Solo «Inicio» y «Cursos»', correct: true },
            { text: 'Los cuatro', why: 'Eso haría `nav li` (descendiente). Con `>` solo cuentan los hijos directos del primer `ul`.' },
            { text: 'Solo «HTML» y «CSS»', why: 'Esos están en el `ul` de dentro, que no es hijo directo de `nav`.' },
          ],
        },
      ],
    },
    {
      id: 'hermanos', title: 'Hermanos', concepts: ['css-combinadores'],
      blocks: [
        { type: 'p', text: '`h2 + p` elige el párrafo que va **justo después** de un `h2` (hermano adyacente). `h2 ~ p` elige **todos** los párrafos hermanos que vienen después.' },
        { type: 'code', run: true, pagina: P_ARTICULO, code: 'h2 + p {\n  font-size: 1.2em;\n  font-weight: bold;\n}' },
        {
          type: 'check', id: 'css-q-mas', concept: 'css-combinadores', mode: 'choice',
          question: '¿Por qué `h2 + p` no elige el segundo párrafo del artículo?',
          options: [
            { text: 'Porque no va justo después del `h2`: entre medias está el primer párrafo', correct: true },
            { text: 'Porque `+` solo funciona con clases', why: 'Funciona con cualquier selector.' },
            { text: 'Porque está fuera del artículo', why: 'Está dentro; el que está fuera es el tercero.' },
          ],
        },
      ],
    },
    {
      id: 'atributos', title: 'Selectores de atributo', concepts: ['css-combinadores'],
      blocks: [
        { type: 'p', text: 'Entre corchetes se elige por **atributo**: `[type="email"]` (valor exacto), `[href^="https"]` (empieza por), `[href$=".pdf"]` (termina en). Muy útil para formularios y enlaces.' },
        { type: 'code', run: true, pagina: P_FORM, code: 'input[type="email"] {\n  border: 2px solid rebeccapurple;\n}\n\na[href^="https"]::after {\n  content: " ↗";\n}' },
      ],
    },
    { id: 'a1', activity: 'css-comb-predict' },
    { id: 'a2', activity: 'css-comb-fix' },
    { id: 'a3', activity: 'css-comb-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`A B`: B dentro de A (a cualquier profundidad). `A > B`: B hijo directo de A.',
    '`A + B`: el B justo después de A. `A ~ B`: todos los B hermanos que vienen después.',
    '`[atributo="valor"]`, `[href^="…"]` (empieza), `[href$="…"]` (termina).',
  ],
};

export const LESSONS_M2 = [L_PSEUDO, L_COMBINADORES];

// ===================================================================== actividades
const T = 'Selectores';

export const ACTIVITIES_M2 = conPaginas({
  'css-pseudo-predict': {
    id: 'css-pseudo-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: T,
    title: 'Uno de cada tres', difficulty: 2, xp: 10, concepts: ['css-pseudo'],
    prompt: '¿Qué elementos de la lista se verán en rojo?',
    pagina: doc('<ul>\n  <li>A</li>\n  <li>B</li>\n  <li>C</li>\n  <li>D</li>\n  <li>E</li>\n  <li>F</li>\n</ul>'),
    code: 'li:nth-child(3n) {\n  color: red;\n}',
    options: [
      { text: 'C y F', correct: true },
      { text: 'A y D', concept: 'css-pseudo', why: '`3n` son los múltiplos de 3: el 3.º y el 6.º. A y D serían `3n + 1`.' },
      { text: 'Solo C', concept: 'css-pseudo', why: '`3n` no es «el tercero» (eso es `:nth-child(3)`): es uno de cada tres.' },
    ],
    explain: ['`3n` vale 3, 6, 9… al dar a n los valores 1, 2, 3…', 'El 3.º es C y el 6.º es F.'],
  },
  'css-pseudo-complete': {
    id: 'css-pseudo-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: T,
    title: 'La tabla de rayas', difficulty: 2, xp: 15, concepts: ['css-pseudo'],
    statement: 'Completa los `___` para que las filas **pares** de la tabla tengan fondo `#f3e8ff`, y para que la fila bajo el ratón tenga fondo `#ddd6fe`.',
    pagina: P_TABLA,
    starter: 'tr:nth-child(___) {\n  background-color: #f3e8ff;\n}\n\ntr:___ {\n  background-color: #ddd6fe;\n}',
    spec: {
      blanks: true,
      dom: [
        { label: 'Filas pares con fondo', selector: 'tr:nth-child(even)', min: 2, style: { 'background-color': '#f3e8ff' }, msg: 'Las filas pares deben tener fondo `#f3e8ff`: `nth-child(even)` (o `2n`).' },
        { label: 'Filas impares sin fondo', selector: 'tr:nth-child(odd)', style: { 'background-color': 'rgba(0, 0, 0, 0)' }, msg: 'Las impares no deben tener fondo: ¿has elegido `odd` en lugar de `even`?' },
        { label: 'Regla :hover', regla: { selector: 'tr:hover', prop: 'background-color' }, msg: 'Falta la regla `tr:hover` con su color de fondo.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'El primer hueco es la palabra para «pares»; el segundo, el estado «ratón encima».' },
      { level: 'Razonamiento', text: 'Pares en inglés: *even*; impares: *odd*.' },
      { level: 'Pseudocódigo', text: 'tr:nth-child(even)\ntr:hover', pre: true },
      { level: 'Ayuda técnica', text: 'Huecos: `even` y `hover`.' },
    ],
    solution: { code: 'tr:nth-child(even) {\n  background-color: #f3e8ff;\n}\n\ntr:hover {\n  background-color: #ddd6fe;\n}', explanation: '`even` elige las filas pares; `:hover`, la fila sobre la que está el ratón.' },
    wrongs: [{ code: 'tr:nth-child(odd) {\n  background-color: #f3e8ff;\n}\n\ntr:hover {\n  background-color: #ddd6fe;\n}', category: 'logica' }],
  },
  'css-pseudo-build': {
    id: 'css-pseudo-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'El menú accesible', difficulty: 2, xp: 25, concepts: ['css-pseudo'],
    statement: 'Dale estilo al menú:\n\n- enlaces de color `rebeccapurple`;\n- al pasar el ratón **o** llegar con el teclado, texto blanco y fondo `rebeccapurple`;\n- el **primer** enlace, en negrita.',
    pagina: P_MENU,
    starter: '',
    spec: {
      dom: [
        { label: 'Enlaces morados', selector: 'a:not(:first-child)', style: { color: 'rebeccapurple' }, msg: 'Los enlaces deben ser de color `rebeccapurple`.' },
        { label: 'Estilo al pasar el ratón', regla: { selector: 'a:hover', prop: 'background-color' }, msg: 'Falta `a:hover` con el fondo `rebeccapurple`.' },
        { label: 'Estilo con el teclado', regla: { selector: 'a:focus', prop: 'background-color' }, msg: 'Falta `a:focus`: quien navega con el teclado también necesita verlo.' },
        { label: 'Primer enlace en negrita', selector: 'a:first-child', style: { 'font-weight': 'bold' }, msg: 'El primer enlace (`a:first-child`) va en negrita.' },
        { label: 'Solo el primero en negrita', selector: 'a:not(:first-child)', style: { 'font-weight': 'normal' }, msg: 'Solo el primer enlace va en negrita.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Tres reglas: todos los enlaces, los estados (ratón y teclado) y el primero.' },
      { level: 'Razonamiento', text: 'Para aplicar lo mismo a `:hover` y `:focus`, agrúpalos con una coma.' },
      { level: 'Pseudocódigo', text: 'a { color }\na:hover, a:focus { color blanco; fondo }\na:first-child { negrita }', pre: true },
      { level: 'Ayuda técnica', text: '`a:hover, a:focus { color: white; background-color: rebeccapurple; }`' },
    ],
    solution: { code: 'a {\n  color: rebeccapurple;\n}\n\na:hover,\na:focus {\n  color: white;\n  background-color: rebeccapurple;\n}\n\na:first-child {\n  font-weight: bold;\n}', explanation: '`:hover` y `:focus` agrupados para que funcione con ratón y con teclado.' },
    wrongs: [{ code: 'a { color: rebeccapurple; }\na:hover { color: white; background-color: rebeccapurple; }\na:first-child { font-weight: bold; }', category: 'logica' }],
  },
  'css-comb-predict': {
    id: 'css-comb-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: T,
    title: 'Dentro y fuera', difficulty: 2, xp: 10, concepts: ['css-combinadores'],
    prompt: '¿Cuántos párrafos se verán en azul?',
    pagina: P_ARTICULO,
    code: 'article > p {\n  color: blue;\n}',
    options: [
      { text: '2', correct: true },
      { text: '3', concept: 'css-combinadores', why: 'El tercer párrafo está fuera del `article`: no es su hijo.' },
      { text: '1', concept: 'css-combinadores', why: 'Ese sería `h2 + p`. `article > p` elige todos los párrafos hijos directos del artículo.' },
    ],
    explain: ['Dentro del `article` hay dos párrafos, hijos directos.', 'El tercer párrafo es hijo de `body`, no del artículo.'],
  },
  'css-comb-fix': {
    id: 'css-comb-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: T,
    title: 'El submenú contagiado', difficulty: 2, xp: 20, concepts: ['css-combinadores'],
    statement: 'Queremos que **solo** las opciones de primer nivel del menú («Inicio» y «Cursos») vayan en mayúsculas, pero también salen en mayúsculas las del submenú. Cambia **solo el selector**.',
    pagina: P_NAV_ANIDADA,
    starter: 'nav li {\n  text-transform: uppercase;\n}',
    spec: {
      dom: [
        { label: 'Primer nivel en mayúsculas', selector: 'nav > ul > li > a', min: 2, style: { 'text-transform': 'uppercase' }, msg: 'Las opciones de primer nivel deben ir en mayúsculas.' },
        { label: 'Submenú sin mayúsculas', selector: 'li li a', min: 2, style: { 'text-transform': 'none' }, msg: 'El submenú sigue en mayúsculas: el selector elige todos los `li` descendientes. ¿Cómo se dice «hijo directo»?' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Recórrelo paso a paso: ¿cuántos `li` marca la regla?' },
      { level: 'Razonamiento', text: 'Ojo: `text-transform` se hereda. Si pones la regla en el `li` «Cursos», su sublista también lo hereda… salvo que elijas el texto del enlace.' },
      { level: 'Pseudocódigo', text: 'nav > ul > li > a { mayúsculas }', pre: true },
      { level: 'Ayuda técnica', text: 'Usa `nav > ul > li > a`: elige solo los enlaces de primer nivel, y la sublista no hereda nada.' },
    ],
    solution: { code: 'nav > ul > li > a {\n  text-transform: uppercase;\n}', explanation: 'Con `>` solo eliges el primer nivel. Y al aplicarlo al enlace (no al `li`), la sublista no lo hereda.' },
    wrongs: [{ code: 'nav > ul > li {\n  text-transform: uppercase;\n}', category: 'logica' }],
  },
  'css-comb-build': {
    id: 'css-comb-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'El formulario con pistas', difficulty: 3, xp: 30, concepts: ['css-combinadores'],
    statement: 'Con selectores de atributo y combinadores (sin añadir clases):\n\n- los campos de correo (`type="email"`) con borde `2px solid rebeccapurple`;\n- el párrafo que va **justo después** del `h2`, en cursiva;\n- los enlaces que empiezan por `https`, de color `darkgreen`.',
    pagina: P_FORM,
    starter: '',
    spec: {
      dom: [
        { label: 'Correo con borde', selector: 'input[type="email"]', style: { 'border-top-width': '2px', 'border-top-style': 'solid', 'border-top-color': 'rebeccapurple' }, msg: 'El campo de correo necesita `border: 2px solid rebeccapurple`.' },
        { label: 'Selector de atributo', regla: { selector: 'input[type="email"]', prop: 'border-top-color' }, msg: 'Solo el campo de correo cambia de borde: usa el selector de atributo `input[type="email"]`.' },
        { label: 'Párrafo tras el h2', selector: 'h2 + p', style: { 'font-style': 'italic' }, msg: 'El párrafo justo después del `h2` va en cursiva: `h2 + p`.' },
        { label: 'El último párrafo, normal', selector: 'p:not(.ayuda)', style: { 'font-style': 'normal' }, msg: 'Solo el párrafo justo después del título va en cursiva.' },
        { label: 'Enlace externo verde', selector: 'a[href^="https"]', style: { color: 'darkgreen' }, msg: 'Los enlaces que empiezan por `https` van en `darkgreen`.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Tres reglas, cada una con un selector distinto: atributo exacto, hermano adyacente y atributo que empieza por…' },
      { level: 'Razonamiento', text: '`[type="email"]`, `h2 + p`, `[href^="https"]`.' },
      { level: 'Pseudocódigo', text: 'input[type=email] { borde }\nh2 + p { cursiva }\na[href^=https] { verde }', pre: true },
      { level: 'Ayuda técnica', text: '`border: 2px solid rebeccapurple;` es una abreviatura: grosor, estilo y color.' },
    ],
    solution: { code: 'input[type="email"] {\n  border: 2px solid rebeccapurple;\n}\n\nh2 + p {\n  font-style: italic;\n}\n\na[href^="https"] {\n  color: darkgreen;\n}', explanation: 'Elegir por atributos y relaciones evita llenar el HTML de clases.' },
  },
});

export const REVIEW_M2 = [
  { id: 'css-r-focus', concept: 'css-pseudo', mode: 'choice', question: '¿Qué pseudoclase conviene poner siempre junto a `:hover`?', options: [{ text: '`:focus`', correct: true }, { text: '`:first-child`' }, { text: '`::before`' }], explain: 'Para quien navega con el teclado.' },
  { id: 'css-r-even', concept: 'css-pseudo', mode: 'text', question: 'Completa para elegir las filas pares: `tr:nth-child(___)`', answer: 'even', explain: '`even` = pares; `odd` = impares.' },
  { id: 'css-r-hijo', concept: 'css-combinadores', mode: 'choice', question: '¿Qué significa `ul > li`?', options: [{ text: '`li` hijos directos de `ul`', correct: true }, { text: '`li` en cualquier nivel dentro de `ul`' }, { text: '`li` justo después de `ul`' }], explain: '`>` = hijo directo; el espacio = descendiente.' },
  { id: 'css-r-attr', concept: 'css-combinadores', mode: 'choice', question: '¿Qué elige `a[href$=".pdf"]`?', options: [{ text: 'Enlaces cuyo href termina en .pdf', correct: true }, { text: 'Enlaces cuyo href empieza por .pdf' }], explain: '`$=` termina; `^=` empieza.' },
];
