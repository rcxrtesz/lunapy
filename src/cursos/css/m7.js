// CSS · Módulo 9 · Diseño adaptable, CSS moderno, organización, depuración y proyecto final
// (id interno css-m7: era el módulo 7 antes de añadir los de variables y patrones).
// MDN: Responsive design → Media queries → Challenge (mobile-first) · Debugging CSS.
// El proyecto final da estilo a la página personal del proyecto final del curso de HTML,
// para unir los dos cursos.
import { doc, conPaginas } from './comun.js';
import { ACTIVITIES_M7 as HTML_M7 } from '../html/m7.js';

export const CONCEPTS_M7 = {
  'css-adaptable': { name: 'Diseño adaptable y media queries', short: 'Adaptable' },
  'css-depurar': { name: 'Depurar CSS', short: 'Depurar' },
  'css-proyecto': { name: 'Dar estilo a una página completa', short: 'Proyecto' },
  'css-moderno': { name: 'CSS moderno: modo oscuro, :focus-visible, :has() y anidamiento', short: 'CSS moderno' },
  'css-organizar': { name: 'Organizar el CSS: reset, orden y nombres', short: 'Organizar' },
};

const P_TARJETAS = doc('<main class="tarjetas">\n  <article class="tarjeta"><h2>Rutas</h2><p>Las mejores carreteras.</p></article>\n  <article class="tarjeta"><h2>Talleres</h2><p>Mecánica básica.</p></article>\n  <article class="tarjeta"><h2>Quedadas</h2><p>Cada sábado.</p></article>\n</main>');
const PAGINA_PERSONAL = HTML_M7['html-proyecto-final'].solution.code;

// ===================================================================== 9.1
const L_ADAPTABLE = {
  id: 'css-adaptable', moduleId: 'css-m7', code: '9.1', title: 'Diseño adaptable y media queries', minutes: 35, bonusXp: 30,
  teaser: 'Más de la mitad de las visitas llegan desde un móvil. Una página adaptable se reorganiza sola según el ancho de la pantalla.',
  celebration: 'Ya sabes diseñar primero para el móvil y adaptar la página a pantallas grandes con media queries.',
  objectives: ['Recordar las bases: viewport, anchos fluidos e imágenes flexibles', 'Escribir media queries con `min-width`', 'Diseñar primero para el móvil (*mobile first*)'],
  prerequisites: ['Módulos 6–8'],
  steps: [
    {
      id: 'bases', title: 'Las bases que ya tienes', concepts: ['css-adaptable'],
      blocks: [
        { type: 'p', text: 'Ya conoces casi todo lo necesario: el `<meta name="viewport">` del curso de HTML (sin él, el móvil muestra la página encogida), `max-width` en lugar de anchos fijos, `img { max-width: 100%; }`, unidades relativas y rejillas con `auto-fit`. Lo que falta: **cambiar reglas según el ancho**.' },
      ],
    },
    {
      id: 'media', title: 'Media queries', concepts: ['css-adaptable'],
      blocks: [
        { type: 'p', text: 'Una **media query** aplica reglas solo si se cumple una condición sobre la pantalla. La más usada: `@media (min-width: 700px) { … }`, que significa «a partir de 700px de ancho».' },
        { type: 'p', text: '**Primero el móvil**: escribe los estilos base para pantallas pequeñas (una columna, que es lo más sencillo) y **añade** cambios para pantallas grandes con `min-width`. Usa el botón **📱 Móvil** de la vista previa para comparar.' },
        { type: 'code', run: true, pagina: P_TARJETAS, code: '.tarjeta {\n  padding: 1rem;\n  margin-bottom: 1rem;\n  background-color: #ede9fe;\n}\n\n/* A partir de 700px: tres columnas */\n@media (min-width: 700px) {\n  .tarjetas {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 1rem;\n  }\n\n  .tarjeta {\n    margin-bottom: 0;\n  }\n}' },
        { type: 'callout', tone: 'tip', title: '¿Dónde pongo el corte?', text: 'No pienses en «móvil, tablet, ordenador» (hay miles de tamaños). Estira la vista previa y pon el corte **donde tu diseño empiece a verse mal**.' },
        {
          type: 'check', id: 'css-q-minwidth', concept: 'css-adaptable', mode: 'choice',
          question: 'En una pantalla de 375px, ¿se aplican las reglas de `@media (min-width: 700px)`?',
          options: [
            { text: 'No: solo a partir de 700px', correct: true },
            { text: 'Sí, siempre', why: 'Solo se aplican cuando se cumple la condición.' },
            { text: 'Solo hasta 700px', why: 'Eso sería `max-width: 700px`.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'css-adapt-predict' },
    { id: 'a2', activity: 'css-adapt-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Bases: viewport, `max-width`, imágenes flexibles, unidades relativas.',
    '`@media (min-width: 700px) { … }`: reglas a partir de ese ancho.',
    'Primero el móvil (una columna) y después mejoras para pantallas grandes.',
    'El corte va donde el diseño se rompe, no en tamaños de dispositivos.',
  ],
};

// ===================================================================== 9.2
const P_TEMA_SISTEMA = doc('<header class="cabecera">\n  <h1>Moonix</h1>\n  <a href="#">Entrar</a>\n</header>\n<main>\n  <p>Esta página sigue el modo claro u oscuro de tu sistema.</p>\n  <button>Probar</button>\n</main>');
const P_HAS = doc('<article class="tarjeta">\n  <img src="img/kuromi_luna.png" alt="Kuromi y la luna" width="80">\n  <div>\n    <h2>Con foto</h2>\n    <p>Esta tarjeta tiene imagen.</p>\n  </div>\n</article>\n<article class="tarjeta">\n  <div>\n    <h2>Sin foto</h2>\n    <p>Esta, no.</p>\n  </div>\n</article>');

const L_MODERNO = {
  id: 'css-moderno', moduleId: 'css-m7', code: '9.2', title: 'CSS moderno: modo oscuro, :has() y anidamiento', minutes: 35, bonusXp: 30,
  teaser: 'En los últimos años CSS ha ganado superpoderes que ya funcionan en todos los navegadores: seguir el modo oscuro del sistema, elegir un elemento según lo que contiene y anidar reglas.',
  celebration: 'Ya usas el CSS de hoy: modo oscuro del sistema, foco visible solo con teclado, :has() y anidamiento.',
  objectives: ['Adaptar los colores al modo oscuro del sistema', 'Mostrar el foco solo a quien usa teclado con `:focus-visible`', 'Elegir elementos por lo que contienen con `:has()`', 'Anidar reglas con `&`'],
  prerequisites: ['Lección 9.1'],
  steps: [
    {
      id: 'oscuro', title: 'Modo oscuro del sistema', concepts: ['css-moderno', 'css-variables'],
      blocks: [
        { type: 'p', text: '`@media (prefers-color-scheme: dark)` se cumple cuando la persona ha elegido el **modo oscuro** en su sistema. Con variables es facilísimo: en la media query solo se **redefinen** los colores. `color-scheme: light dark` avisa al navegador para que también oscurezca lo suyo (barras de desplazamiento, campos de formulario).' },
        { type: 'code', run: true, pagina: P_TEMA_SISTEMA, code: ':root {\n  color-scheme: light dark;\n  --fondo: #faf5ff;\n  --texto: #1f2937;\n  --acento: #7c3aed;\n}\n\n@media (prefers-color-scheme: dark) {\n  :root {\n    --fondo: #1f1235;\n    --texto: #f5f3ff;\n    --acento: #c4b5fd;\n  }\n}\n\nbody {\n  background-color: var(--fondo);\n  color: var(--texto);\n}\n\na {\n  color: var(--acento);\n}' },
        { type: 'p', text: 'Si tu sistema está en modo oscuro, la vista previa ya sale oscura. Si no, cámbialo en los ajustes del sistema y vuelve a ejecutar.' },
      ],
    },
    {
      id: 'foco', title: ':focus-visible', concepts: ['css-moderno'],
      blocks: [
        { type: 'p', text: 'El contorno de foco es imprescindible para quien navega con el **teclado** (Tab), pero a mucha gente le molesta verlo al hacer clic con el ratón. `:focus-visible` se aplica **solo cuando el navegador cree que hace falta ver el foco** (normalmente, al usar el teclado). Así no hay excusa para quitarlo.' },
        { type: 'code', run: true, pagina: P_TEMA_SISTEMA, code: 'button,\na {\n  outline: none;\n}\n\nbutton:focus-visible,\na:focus-visible {\n  outline: 3px solid #a855f7;\n  outline-offset: 2px;\n}' },
        { type: 'callout', tone: 'warn', title: 'Nunca quites el foco sin reponerlo', text: '`outline: none` a secas deja a quien usa el teclado sin saber dónde está. Si lo quitas, da siempre un estilo con `:focus-visible`.' },
      ],
    },
    {
      id: 'has', title: ':has(): el selector «padre»', concepts: ['css-moderno'],
      blocks: [
        { type: 'p', text: 'Durante años, CSS solo podía elegir elementos según lo que tienen **por encima** (sus antepasados). `:has()` mira **hacia dentro**: `.tarjeta:has(img)` elige las tarjetas **que contienen** una imagen. Se le llamó durante años «el selector padre que nunca llegaría».' },
        { type: 'code', run: true, pagina: P_HAS, code: '.tarjeta {\n  margin-bottom: 1rem;\n  padding: 1rem;\n  border: 1px solid #c4b5fd;\n  border-radius: 12px;\n}\n\n/* Solo las tarjetas con imagen: foto y texto en fila */\n.tarjeta:has(img) {\n  display: flex;\n  gap: 1rem;\n  align-items: center;\n  background-color: #faf5ff;\n}' },
        { type: 'p', text: 'Otros usos: `form:has(:invalid)` (un formulario con algún campo mal), `label:has(input:checked)` (la etiqueta de la opción marcada), `body:has(dialog[open])` (cuando hay un diálogo abierto).' },
        {
          type: 'check', id: 'css-q-has', concept: 'css-moderno', mode: 'choice',
          question: '¿Qué elige `li:has(> a)`?',
          options: [
            { text: 'Los `li` que tienen un enlace como hijo directo', correct: true },
            { text: 'Los enlaces que están dentro de un `li`', why: 'Eso sería `li > a`. Con `:has()` se elige el `li`, no el enlace.' },
            { text: 'Todos los `li`', why: 'Solo los que cumplen la condición de dentro.' },
          ],
        },
      ],
    },
    {
      id: 'anidar', title: 'Anidamiento', concepts: ['css-moderno'],
      blocks: [
        { type: 'p', text: 'CSS ya permite **anidar** reglas, como hacían los preprocesadores (Sass): dentro de una regla escribes otras, y `&` representa el selector de fuera. Así todo lo de un componente queda en un solo bloque.' },
        { type: 'code', run: true, pagina: P_HAS, code: '.tarjeta {\n  margin-bottom: 1rem;\n  padding: 1rem;\n  border: 1px solid #c4b5fd;\n\n  & h2 {\n    margin-top: 0;\n    color: #6b21a8;\n  }\n\n  &:hover {\n    border-color: #7c3aed;\n  }\n}' },
        { type: 'p', text: '`& h2` equivale a `.tarjeta h2` y `&:hover` a `.tarjeta:hover`. Ojo: `&:hover` (sin espacio) es la propia tarjeta; `& :hover` (con espacio) serían sus descendientes.' },
        {
          type: 'check', id: 'css-q-anidar', concept: 'css-moderno', mode: 'choice',
          question: 'Dentro de `.menu { … }` escribes `&.abierto { … }`. ¿A qué equivale?',
          options: [
            { text: '`.menu.abierto`: el menú cuando además tiene la clase abierto', correct: true },
            { text: '`.menu .abierto`: un descendiente con clase abierto', why: 'Eso sería `& .abierto`, con espacio.' },
            { text: 'Es un error', why: 'Es correcto: `&` se sustituye por `.menu`.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'css-mod-predict' },
    { id: 'a2', activity: 'css-mod-oscuro' },
    { id: 'a3', activity: 'css-mod-has' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`@media (prefers-color-scheme: dark)` + variables = modo oscuro; `color-scheme: light dark`.',
    '`:focus-visible`: el foco solo cuando hace falta (teclado). Nunca quites el foco sin reponerlo.',
    '`:has()` elige un elemento según lo que contiene.',
    'Anidamiento: reglas dentro de reglas; `&` es el selector de fuera.',
  ],
};

// ===================================================================== 9.3
const L_ORGANIZAR = {
  id: 'css-organizar', moduleId: 'css-m7', code: '9.3', title: 'Organizar tu CSS', minutes: 25, bonusXp: 25,
  teaser: 'Con diez reglas, cualquier orden vale. Con quinientas, sin un orden no encuentras nada y cada cambio rompe otra cosa.',
  celebration: 'Ya sabes empezar un proyecto con un reset, ordenar tu hoja de estilos y nombrar las clases para que se entiendan.',
  objectives: ['Empezar con un pequeño reset', 'Ordenar la hoja de estilos por capas', 'Nombrar las clases con un sistema (BEM)', 'Evitar lo que hace el CSS difícil de cambiar'],
  prerequisites: ['Lección 9.2'],
  steps: [
    {
      id: 'reset', title: 'Un reset moderno', concepts: ['css-organizar'],
      blocks: [
        { type: 'p', text: 'Cada navegador trae sus propios estilos (márgenes, tamaños de letra de los botones…). Un **reset** son unas pocas reglas al principio que eliminan las sorpresas más habituales. No hace falta uno enorme: estas son las que casi todo el mundo usa.' },
        { type: 'code', run: true, pagina: P_TEMA_SISTEMA, code: '/* Reset */\n*,\n*::before,\n*::after {\n  box-sizing: border-box;\n}\n\nbody {\n  margin: 0;\n  line-height: 1.5;\n}\n\nimg,\nvideo {\n  display: block;\n  max-width: 100%;\n  height: auto;\n}\n\nbutton,\ninput,\nselect,\ntextarea {\n  font: inherit;\n}' },
        {
          type: 'more', summary: '¿Por qué cada regla?', items: [
            '`box-sizing: border-box`: el ancho incluye relleno y borde (módulo 3).',
            '`body { margin: 0 }`: quita el margen de 8px que añade el navegador.',
            '`img { display: block; max-width: 100% }`: las imágenes no se salen de su caja ni dejan un hueco extraño debajo.',
            '`font: inherit` en los controles: los botones y campos usan la misma letra que la página (por defecto llevan otra, más pequeña).',
          ],
        },
      ],
    },
    {
      id: 'orden', title: 'Un orden para la hoja de estilos', concepts: ['css-organizar'],
      blocks: [
        { type: 'p', text: 'Ordena de lo **general** a lo **concreto**, que es también como funciona la cascada: 1) variables, 2) reset, 3) estilos base de etiquetas (`body`, `h1`, `a`), 4) maquetación (cabecera, rejillas), 5) componentes (botones, tarjetas), 6) utilidades (clases pequeñas como `.oculto`). Separa cada parte con un comentario.' },
        {
          type: 'check', id: 'css-q-orden', concept: 'css-organizar', mode: 'choice',
          question: '¿Por qué los componentes van después de los estilos base?',
          options: [
            { text: 'Para que, a igual especificidad, ganen al ir después', correct: true },
            { text: 'Porque el navegador lee el CSS de abajo arriba', why: 'Lo lee de arriba abajo; por eso, a igualdad de especificidad, gana lo último.' },
            { text: 'Da igual el orden', why: 'Con especificidades iguales, el orden decide quién gana.' },
          ],
        },
      ],
    },
    {
      id: 'nombres', title: 'Nombres de clases: BEM', concepts: ['css-organizar'],
      blocks: [
        { type: 'p', text: '**BEM** (bloque, elemento, modificador) es un sistema de nombres muy usado: el **bloque** es el componente (`tarjeta`), un **elemento** es una pieza suya con dos guiones bajos (`tarjeta__titulo`) y un **modificador** es una variante con dos guiones (`tarjeta--destacada`).' },
        { type: 'code', run: true, pagina: doc('<article class="tarjeta tarjeta--destacada">\n  <h2 class="tarjeta__titulo">Ruta del Cares</h2>\n  <p class="tarjeta__texto">12 km entre montañas.</p>\n</article>'), code: '.tarjeta {\n  padding: 1rem;\n  border: 1px solid #c4b5fd;\n}\n\n.tarjeta__titulo {\n  margin-top: 0;\n}\n\n.tarjeta--destacada {\n  border-width: 3px;\n  background-color: #faf5ff;\n}' },
        { type: 'p', text: 'Ventaja: todas las reglas tienen **una sola clase** (la misma especificidad), así que no hay peleas en la cascada, y con leer el HTML sabes a qué componente pertenece cada pieza.' },
        {
          type: 'classify', id: 'css-q-buenas', concept: 'css-organizar', labels: ['Buena práctica', 'Mejor evitarlo'],
          okText: 'Tu CSS será fácil de mantener.', failText: 'Repasa: especificidad baja y nombres por lo que es, no por cómo se ve.',
          question: '¿Buena práctica o mejor evitarlo?',
          items: [
            { text: 'Dar estilo con `#cabecera` (un id)', valid: false, why: 'Un id tiene muchísima especificidad: luego cuesta sobrescribirlo. Mejor una clase.' },
            { text: 'Usar `!important` para que una regla gane', valid: false, why: 'Es un parche: la siguiente vez necesitarás otro `!important`. Arregla la especificidad o el orden.' },
            { text: 'Guardar los colores en variables', valid: true, why: 'Un único sitio para cada decisión.' },
            { text: 'Llamar `.rojo` al aviso de error', valid: false, why: 'Si mañana es naranja, el nombre miente. Mejor `.aviso--error`.' },
            { text: 'Separar la hoja por secciones con comentarios', valid: true, why: 'Encuentras las cosas en segundos.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'css-org-order' },
    { id: 'a2', activity: 'css-org-reset' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Empieza con un reset pequeño: `border-box`, `body { margin: 0 }`, imágenes flexibles y `font: inherit`.',
    'Ordena: variables → reset → base → maquetación → componentes → utilidades.',
    'BEM: `bloque`, `bloque__elemento`, `bloque--modificador`.',
    'Evita ids para dar estilo, `!important` y nombres por el aspecto.',
  ],
};

// ===================================================================== 9.4
const L_DEPURAR = {
  id: 'css-depurar', moduleId: 'css-m7', code: '9.4', title: 'Depurar CSS', minutes: 25, bonusXp: 25,
  teaser: '«He escrito la regla y no hace nada». Es la frase más repetida de quien aprende CSS. Hoy tendrás un método para resolverla siempre.',
  celebration: 'Ya tienes un método para averiguar por qué una regla de CSS no hace lo que esperas.',
  objectives: ['Usar las herramientas del navegador para ver los estilos aplicados', 'Seguir un método para encontrar por qué una regla no se aplica'],
  prerequisites: ['Lección 9.3'],
  steps: [
    {
      id: 'herramientas', title: 'Herramientas', concepts: ['css-depurar'],
      blocks: [
        {
          type: 'more', summary: 'Tu caja de herramientas', items: [
            '**Avisos de la Vista previa**: propiedades mal escritas, valores no válidos, llaves, punto y coma.',
            '**Paso a paso**: muestra qué elementos elige cada regla. Si una regla no marca nada, el selector no coincide.',
            '**Herramientas del navegador** (F12 → Elementos → Estilos): las declaraciones **tachadas** son las que pierden en la cascada, y la pestaña «Calculado» muestra el valor final y de qué regla sale.',
            '**Truco del contorno**: `* { outline: 1px solid red; }` dibuja todas las cajas sin cambiar su tamaño.',
          ],
        },
      ],
    },
    {
      id: 'metodo', title: 'El método: ¿por qué no se aplica?', concepts: ['css-depurar'],
      blocks: [
        {
          type: 'more', summary: 'Pregúntate, en este orden', items: [
            '1. ¿Está bien **escrita**? (avisos: propiedad, valor, `;`, llaves)',
            '2. ¿El **selector** elige el elemento? (paso a paso; ¿la clase está igual en el HTML, con mayúsculas incluidas?)',
            '3. ¿**Pierde** contra otra regla? (especificidad y orden; en el navegador sale tachada)',
            '4. ¿Depende de **otra propiedad**? (`width` en un elemento en línea, `top` sin `position`, `z-index` sin posicionar, `gap` sin flex o grid)',
            '5. ¿Es **heredada** y algo la corta? (enlaces con su color propio)',
          ],
        },
        {
          type: 'classify', id: 'css-q-depurar', concept: 'css-depurar', labels: ['Funciona', 'No hará nada'],
          okText: 'Tienes ojo de depuradora.', failText: 'Repasa el paso 4 del método: propiedades que dependen de otras.',
          question: '¿Esta declaración tendrá efecto?',
          items: [
            { text: 'span { width: 200px; }', valid: false, why: '`span` es en línea: `width` no le afecta (salvo con `display: inline-block`).' },
            { text: '.caja { top: 20px; } (sin position)', valid: false, why: '`top` solo funciona con `position` distinto de `static`.' },
            { text: '.fila { display: flex; gap: 1rem; }', valid: true, why: '`gap` funciona en flex y grid.' },
            { text: 'p { gap: 1rem; }', valid: false, why: '`gap` no hace nada fuera de flex o grid.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'css-dep-fix' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Herramientas: avisos, paso a paso, F12 (declaraciones tachadas, «Calculado») y el truco del contorno.',
    'Método: escritura → selector → cascada → dependencias → herencia.',
  ],
};

// ===================================================================== 9.5
const L_PROYECTO = {
  id: 'css-proyecto', moduleId: 'css-m7', code: '9.5', title: 'Proyecto final: dale estilo a tu página personal', minutes: 60, bonusXp: 60,
  teaser: '¿Recuerdas la página personal del curso de HTML? Ahora vas a convertirla en una web de verdad, que se vea bien en el móvil y en el ordenador.',
  celebration: '¡Has terminado el curso de CSS! Sabes dar estilo y maquetar cualquier página. Si quieres más, al final del mapa tienes la Ampliación; y el siguiente paso es darle vida con JavaScript.',
  objectives: ['Planificar los estilos de una página completa', 'Combinar tipografía, color, caja y maquetación', 'Hacer una página adaptable primero para el móvil'],
  prerequisites: ['Lecciones 9.1 a 9.4'],
  steps: [
    {
      id: 'plan', title: 'Antes de escribir', concepts: ['css-proyecto'],
      blocks: [
        { type: 'p', text: 'Decide primero: **dos o tres colores** (uno principal, uno de acento y el del texto), **una fuente** para títulos y otra para el texto (o la misma), y cómo se reorganiza la página en el móvil.' },
        { type: 'callout', tone: 'tip', title: 'Orden recomendado', text: '1. Estilos generales (`body`: letra, color, interlineado). 2. Cabecera y menú. 3. Secciones (ancho y centrado). 4. Componentes (tabla, formulario, imagen). 5. Media query para pantallas grandes. Ejecuta después de cada paso.' },
      ],
    },
    { id: 'a1', activity: 'css-proyecto-final' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Planifica colores, tipografía y comportamiento en el móvil antes de escribir.',
    'Construye por capas: general → zonas → componentes → adaptación.',
    'Siguiente paso: el curso de JavaScript.',
  ],
};

export const LESSONS_M7 = [L_ADAPTABLE, L_MODERNO, L_ORGANIZAR, L_DEPURAR, L_PROYECTO];

// ===================================================================== actividades
const T = 'Adaptable y proyecto';

export const ACTIVITIES_M7 = conPaginas({
  'css-adapt-predict': {
    id: 'css-adapt-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: T,
    title: 'Dos pantallas', difficulty: 2, xp: 10, concepts: ['css-adaptable'],
    prompt: '¿De qué color se ve el título en una pantalla de **500px** de ancho?',
    pagina: doc('<h1>Hola</h1>'),
    code: 'h1 {\n  color: green;\n}\n\n@media (min-width: 600px) {\n  h1 {\n    color: blue;\n  }\n}\n\n@media (min-width: 400px) {\n  h1 {\n    color: orange;\n  }\n}',
    options: [
      { text: 'Naranja', correct: true },
      { text: 'Azul', concept: 'css-adaptable', why: '500px no llega a 600px: esa media query no se aplica.' },
      { text: 'Verde', concept: 'css-adaptable', why: '500px sí supera los 400px: la última media query se aplica y, al ir después, gana.' },
    ],
    explain: ['Base: verde.', '`min-width: 600px`: 500 no llega → no se aplica.', '`min-width: 400px`: 500 sí llega → naranja, que gana por ir después.'],
  },
  'css-adapt-build': {
    id: 'css-adapt-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'Tarjetas adaptables', difficulty: 3, xp: 35, concepts: ['css-adaptable', 'css-grid'],
    statement: 'Diseña primero para el móvil:\n\n- en el móvil, las tarjetas una **debajo** de otra, con relleno `1rem` y fondo `#ede9fe`;\n- a partir de `700px` de ancho, en una rejilla de **3 columnas** con `1rem` de separación.\n\nLa comprobación prueba la página a 800px y a 375px. Usa el botón 📱 de la vista previa.',
    pagina: P_TARJETAS,
    starter: '',
    spec: {
      dom: [
        { label: 'Ordenador: 3 columnas', selector: '.tarjetas', columnas: 3, msg: 'A 800px debe haber una rejilla de 3 columnas.' },
        { label: 'Ordenador: en fila', selector: '.tarjeta', enFila: true, msg: 'A 800px, las tarjetas en la misma fila.' },
        { label: 'Tarjetas con relleno y fondo', selector: '.tarjeta', style: { 'padding-top': '16px', 'background-color': '#ede9fe' }, msg: 'Tarjetas con `padding: 1rem` y fondo `#ede9fe`.' },
      ],
      domMovil: [
        { label: 'Móvil: una debajo de otra', selector: '.tarjeta', enColumna: true, msg: 'A 375px, las tarjetas deben ir una debajo de otra. ¿Está la rejilla dentro de `@media (min-width: 700px)`?' },
      ],
      must: [{ re: '@media\\s*\\(\\s*min-width\\s*:\\s*700px\\s*\\)', msg: 'Usa `@media (min-width: 700px)` para la rejilla (primero el móvil).', title: 'Primero el móvil', category: 'comprension' }],
    },
    hints: [
      { level: 'Orientación', text: 'Fuera de la media query, lo del móvil; dentro, la rejilla.' },
      { level: 'Razonamiento', text: 'En el móvil no hace falta maquetar nada: el flujo normal ya pone una debajo de otra.' },
      { level: 'Pseudocódigo', text: '.tarjeta { relleno; fondo }\n@media (min-width: 700px) {\n  .tarjetas { grid; 3 columnas; gap }\n}', pre: true },
      { level: 'Ayuda técnica', text: 'Mira el ejemplo de la lección: es la misma idea.' },
    ],
    solution: { code: '.tarjeta {\n  padding: 1rem;\n  background-color: #ede9fe;\n  margin-bottom: 1rem;\n}\n\n@media (min-width: 700px) {\n  .tarjetas {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 1rem;\n  }\n\n  .tarjeta {\n    margin-bottom: 0;\n  }\n}', explanation: 'En el móvil, el flujo normal; a partir de 700px, la rejilla.' },
    wrongs: [{ code: '.tarjeta { padding: 1rem; background-color: #ede9fe; }\n.tarjetas { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }', category: 'logica' }],
  },
  'css-mod-predict': {
    id: 'css-mod-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: T,
    title: '¿Qué tarjetas cambian?', difficulty: 2, xp: 10, concepts: ['css-moderno'],
    prompt: '¿Cuántas tarjetas quedan con el borde **rosa**?',
    pagina: doc('<article class="tarjeta"><h2>Una</h2><p>Sin botón.</p></article>\n<article class="tarjeta"><h2>Dos</h2><button>Ver</button></article>\n<article class="tarjeta"><h2>Tres</h2><p>Con <a href="#">enlace</a> y <button>botón</button>.</p></article>'),
    code: '.tarjeta {\n  border: 2px solid gray;\n\n  &:has(button) {\n    border-color: hotpink;\n  }\n}',
    options: [
      { text: '2: la segunda y la tercera', correct: true },
      { text: '1: solo la segunda', concept: 'css-moderno', why: '`:has(button)` busca en todos los descendientes, no solo en los hijos directos: en la tercera, el botón está dentro del párrafo.' },
      { text: 'Las 3', concept: 'css-moderno', why: 'La primera no contiene ningún botón.' },
    ],
    explain: ['`&:has(button)` dentro de `.tarjeta` = `.tarjeta:has(button)`.', 'Elige las tarjetas con un botón en cualquier nivel: la segunda y la tercera.'],
  },
  'css-mod-oscuro': {
    id: 'css-mod-oscuro', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'Claro, oscuro y teclado', difficulty: 3, xp: 30, concepts: ['css-moderno', 'css-variables'],
    statement: 'Prepara la página para el modo oscuro y para el teclado:\n\n- en `:root`: `color-scheme: light dark`, `--fondo: white` y `--texto: #1f2937`;\n- dentro de `@media (prefers-color-scheme: dark)`, redefine en `:root` `--fondo: #1f1235` y `--texto: #f5f3ff`;\n- `body` usa las dos variables para su fondo y su color;\n- los botones y enlaces, con `outline: 3px solid #a855f7` **solo** con `:focus-visible`.',
    pagina: P_TEMA_SISTEMA,
    starter: '',
    spec: {
      dom: [
        { label: 'Fondo y texto desde variables', selector: 'body', regla: { selector: 'body', prop: 'background-color', valor: 'var(--fondo)' }, msg: 'En `body`: `background-color: var(--fondo)` y `color: var(--texto)`.' },
        { label: 'Color del texto', regla: { selector: 'body', prop: 'color', valor: 'var(--texto)' }, msg: 'En `body`: `color: var(--texto)`.' },
        { label: 'color-scheme', selector: 'html', style: { 'color-scheme': 'light dark' }, msg: 'En `:root`: `color-scheme: light dark`.' },
        { label: 'Variables claras', regla: { selector: [':root', 'html'], prop: '--fondo', valor: 'white' }, msg: 'En `:root`, `--fondo: white`.' },
        { label: 'Variables oscuras', regla: { selector: [':root', 'html'], prop: '--fondo', valor: '#1f1235' }, msg: 'Dentro de la media query, `:root { --fondo: #1f1235; … }`.' },
        { label: 'Foco del botón', regla: { selector: ['button:focus-visible'], prop: 'outline' }, msg: 'Falta `button:focus-visible` con el contorno.' },
        { label: 'Foco de los enlaces', regla: { selector: ['a:focus-visible'], prop: 'outline' }, msg: 'Falta `a:focus-visible` con el contorno.' },
      ],
      must: [
        { re: '@media\\s*\\(\\s*prefers-color-scheme\\s*:\\s*dark\\s*\\)', msg: 'Los colores oscuros van dentro de `@media (prefers-color-scheme: dark)`.', title: 'Modo oscuro del sistema', category: 'comprension' },
        { re: '^(?![\\s\\S]*(?:^|[\\s,{}])(?:a|button)\\s*:focus\\s*[,{])', msg: 'Usa `:focus-visible`, no `:focus`: así el contorno solo aparece con el teclado.', title: 'Foco visible', category: 'comprension' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Cuatro bloques: `:root`, la media query, `body` y el foco.' },
      { level: 'Razonamiento', text: 'En la media query solo cambian las variables; `body` no se repite.' },
      { level: 'Pseudocódigo', text: ':root { color-scheme; --fondo; --texto }\n@media (prefers-color-scheme: dark) { :root { --fondo; --texto } }\nbody { fondo var; color var }\nbutton:focus-visible, a:focus-visible { outline }', pre: true },
      { level: 'Ayuda técnica', text: 'Mira los dos primeros ejemplos de la lección.' },
    ],
    solution: { code: ':root {\n  color-scheme: light dark;\n  --fondo: white;\n  --texto: #1f2937;\n}\n\n@media (prefers-color-scheme: dark) {\n  :root {\n    --fondo: #1f1235;\n    --texto: #f5f3ff;\n  }\n}\n\nbody {\n  background-color: var(--fondo);\n  color: var(--texto);\n}\n\nbutton:focus-visible,\na:focus-visible {\n  outline: 3px solid #a855f7;\n}', explanation: 'Las reglas no cambian; en modo oscuro solo cambian las variables. Y el foco se ve cuando hace falta.' },
    wrongs: [{ code: ':root {\n  color-scheme: light dark;\n  --fondo: white;\n  --texto: #1f2937;\n}\n\n@media (prefers-color-scheme: dark) {\n  :root {\n    --fondo: #1f1235;\n    --texto: #f5f3ff;\n  }\n}\n\nbody {\n  background-color: var(--fondo);\n  color: var(--texto);\n}\n\nbutton:focus,\na:focus {\n  outline: 3px solid #a855f7;\n}', category: 'logica' }],
  },
  'css-mod-has': {
    id: 'css-mod-has', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'Tarjetas que se adaptan a su contenido', difficulty: 3, xp: 30, concepts: ['css-moderno'],
    statement: 'Escribe **una sola regla anidada** para `.tarjeta`:\n\n- todas las tarjetas: relleno `1rem` y borde `1px solid #c4b5fd`;\n- dentro, con `&`: el `h2` sin margen superior;\n- también dentro, con `&:has(img)`: las tarjetas **que tienen imagen** se ponen en fila (Flexbox), con `1rem` de separación y centradas en vertical.\n\nNo añadas clases al HTML.',
    pagina: P_HAS,
    starter: '',
    spec: {
      dom: [
        { label: 'Todas con relleno y borde', selector: '.tarjeta', min: 2, style: { 'padding-top': '16px', 'border-top-color': '#c4b5fd' }, msg: 'Todas las tarjetas: `padding: 1rem` y `border: 1px solid #c4b5fd`.' },
        { label: 'La de la foto, en fila', selector: '.tarjeta:has(img) > *', enFila: true, msg: 'En la tarjeta con imagen, foto y texto en fila: `&:has(img) { display: flex; }`.' },
        { label: 'Separación y centrado', selector: '.tarjeta:has(img)', style: { 'column-gap': '16px', 'align-items': 'center' }, msg: '`gap: 1rem` y `align-items: center` en la tarjeta con imagen.' },
        { label: 'La otra, sin flex', selector: '.tarjeta:not(:has(img))', style: { display: 'block' }, msg: 'La tarjeta sin imagen no cambia: usa `:has(img)` para elegir solo la de la foto.' },
        { label: 'Títulos sin margen', selector: '.tarjeta h2', style: { 'margin-top': '0px' }, msg: '`& h2 { margin-top: 0; }`.' },
      ],
      must: [
        { re: '&\\s*:has\\(\\s*img\\s*\\)', msg: 'Escribe la variante dentro de `.tarjeta` con `&:has(img)`.', title: 'Anida con &', category: 'comprension' },
        { re: '&\\s+h2', msg: 'Escribe el título dentro de `.tarjeta` con `& h2`.', title: 'Anida con &', category: 'comprension' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Una regla `.tarjeta { … }` con dos reglas dentro.' },
      { level: 'Razonamiento', text: '`&:has(img)` (sin espacio) es la propia tarjeta cuando contiene una imagen.' },
      { level: 'Pseudocódigo', text: '.tarjeta {\n  relleno; borde;\n  & h2 { margin-top: 0 }\n  &:has(img) { flex; gap; center }\n}', pre: true },
      { level: 'Ayuda técnica', text: 'Combina los ejemplos de `:has()` y de anidamiento de la lección.' },
    ],
    solution: { code: '.tarjeta {\n  margin-bottom: 1rem;\n  padding: 1rem;\n  border: 1px solid #c4b5fd;\n\n  & h2 {\n    margin-top: 0;\n  }\n\n  &:has(img) {\n    display: flex;\n    gap: 1rem;\n    align-items: center;\n  }\n}', explanation: 'Un solo bloque para el componente, y una variante que depende de lo que contiene, sin tocar el HTML.' },
    wrongs: [{ code: '.tarjeta {\n  margin-bottom: 1rem;\n  padding: 1rem;\n  border: 1px solid #c4b5fd;\n  display: flex;\n  gap: 1rem;\n  align-items: center;\n\n  & h2 {\n    margin-top: 0;\n  }\n}', category: 'logica' }],
  },
  'css-org-order': {
    id: 'css-org-order', type: 'order', kindLabel: 'Ordena los pasos', topic: T,
    title: 'Ordena la hoja de estilos', difficulty: 2, xp: 15, concepts: ['css-organizar'],
    statement: 'Ordena las secciones de una hoja de estilos, de lo más general a lo más concreto.',
    stages: [{
      title: 'Ordena las secciones',
      code: true,
      items: [
        { id: 'o1', text: '/* 1. Variables */  :root { --principal: #7c3aed; }', after: [] },
        { id: 'o2', text: '/* 2. Reset */  *, *::before, *::after { box-sizing: border-box; }', after: ['o1'], why: 'El reset va justo después de las variables: prepara el terreno para todo lo demás.' },
        { id: 'o3', text: '/* 3. Base */  body { font-family: system-ui; }', after: ['o2'], why: 'Los estilos de las etiquetas, antes que cualquier clase.' },
        { id: 'o4', text: '/* 4. Maquetación */  .cabecera { display: flex; }', after: ['o3'], why: 'La maquetación de la página llega cuando ya están los estilos base.' },
        { id: 'o5', text: '/* 5. Componentes */  .boton { padding: 0.5rem 1rem; }', after: ['o4'], why: 'Los componentes, después de la maquetación.' },
        { id: 'o6', text: '/* 6. Utilidades */  .oculto { display: none; }', after: ['o5'], why: 'Las utilidades, al final: deben ganar a todo lo anterior.' },
      ],
      success: 'De lo general a lo concreto: así, a igual especificidad, lo más concreto gana por ir después.',
    }],
  },
  'css-org-reset': {
    id: 'css-org-reset', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'Tu reset', difficulty: 2, xp: 25, concepts: ['css-organizar'],
    statement: 'Escribe un reset con estas cuatro reglas:\n\n- `box-sizing: border-box` para todos los elementos (y sus `::before` y `::after`);\n- `body` sin margen y con `line-height: 1.5`;\n- imágenes como bloque, con `max-width: 100%` y `height: auto`;\n- botones y campos (`button, input, select, textarea`) con `font: inherit`.',
    pagina: doc('<main>\n  <h1>Mi web</h1>\n  <img src="img/kuromi_kawasaki.png" alt="Kuromi en su Kawasaki">\n  <form>\n    <input type="text" placeholder="Tu nombre">\n    <button>Enviar</button>\n  </form>\n</main>'),
    starter: '',
    spec: {
      dom: [
        { label: 'border-box', selector: 'main, h1, img', style: { 'box-sizing': 'border-box' }, msg: '`*, *::before, *::after { box-sizing: border-box; }`.' },
        { label: 'Body sin margen', selector: 'body', style: { 'margin-top': '0px', 'margin-left': '0px' }, msg: '`body { margin: 0; }`.' },
        { label: 'Interlineado', selector: 'body', style: { 'line-height': '1.5' }, msg: '`line-height: 1.5` en el `body`.' },
        { label: 'Imagen flexible', selector: 'img', style: { display: 'block', 'max-width': '100%' }, msg: 'Las imágenes: `display: block; max-width: 100%; height: auto;`.' },
        { label: 'Botones con la letra de la página', selector: 'button, input', regla: { selector: ['button', 'input', 'select', 'textarea'], prop: 'font' }, msg: '`font: inherit` en botones y campos.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Cuatro reglas, una por punto del enunciado.' },
      { level: 'Razonamiento', text: '`*` elige todos los elementos; `::before` y `::after` hay que nombrarlos aparte.' },
      { level: 'Pseudocódigo', text: '*, *::before, *::after { border-box }\nbody { margin 0; line-height 1.5 }\nimg { block; max-width 100%; height auto }\nbutton, input, select, textarea { font: inherit }', pre: true },
      { level: 'Ayuda técnica', text: 'Es el ejemplo «Un reset moderno» de la lección.' },
    ],
    solution: { code: '*,\n*::before,\n*::after {\n  box-sizing: border-box;\n}\n\nbody {\n  margin: 0;\n  line-height: 1.5;\n}\n\nimg {\n  display: block;\n  max-width: 100%;\n  height: auto;\n}\n\nbutton,\ninput,\nselect,\ntextarea {\n  font: inherit;\n}', explanation: 'Cuatro reglas que evitan las sorpresas más habituales de los estilos del navegador.' },
  },
  'css-dep-fix': {
    id: 'css-dep-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: T,
    title: 'Cuatro reglas que no hacen nada', difficulty: 3, xp: 35, concepts: ['css-depurar'],
    statement: 'Cada una de estas reglas tiene un problema distinto y no hace lo que dice su comentario. Usa el método de la lección (y los avisos, y el paso a paso) para arreglarlas **todas**, sin cambiar el HTML.',
    pagina: doc('<nav id="menu">\n  <a href="#" class="Activo">Inicio</a>\n  <a href="#">Rutas</a>\n</nav>\n<p>Texto con una <span class="etiqueta">etiqueta</span>.</p>\n<div class="aviso">Aviso fijo</div>'),
    starter: '/* 1. El enlace activo, en rosa */\n.activo {\n  color: deeppink;\n}\n\n/* 2. Los enlaces del menú, sin subrayado */\n#menu a {\n  text-decoraton: none;\n}\n\n/* 3. La etiqueta, de 120px de ancho */\n.etiqueta {\n  width: 120px;\n  background-color: gold;\n}\n\n/* 4. El aviso, 20px más abajo de donde está */\n.aviso {\n  top: 20px;\n}',
    spec: {
      dom: [
        { label: '1. Activo en rosa', selector: '#menu a.Activo', style: { color: 'deeppink' }, msg: '1: el selector no coincide. Mira cómo está escrita la clase en el HTML (las mayúsculas cuentan).' },
        { label: '2. Sin subrayado', selector: '#menu a', style: { 'text-decoration-line': 'none' }, msg: '2: lee el aviso: ¿está bien escrita la propiedad?' },
        { label: '3. Etiqueta de 120px', selector: '.etiqueta', ancho: 120, msg: '3: un `span` es en línea y no acepta `width`. Cámbialo a `inline-block`.' },
        { label: '4. Aviso desplazado', selector: '.aviso', style: { position: 'relative', top: '20px' }, msg: '4: `top` no hace nada sin `position`. Usa `position: relative`.' },
      ],
      sinAvisos: true,
    },
    hints: [
      { level: 'Orientación', text: 'Ve regla a regla siguiendo el método: escritura, selector, cascada, dependencias.' },
      { level: 'Razonamiento', text: '1 es de selector, 2 de escritura, 3 y 4 de dependencias entre propiedades.' },
      { level: 'Pseudocódigo', text: '1 .Activo\n2 text-decoration\n3 display: inline-block\n4 position: relative', pre: true },
      { level: 'Ayuda técnica', text: 'Para el 1 también vale `#menu .Activo`, por si `#menu a` le quitara el color… ¡compruébalo!' },
    ],
    solution: { code: '/* 1. El enlace activo, en rosa */\n#menu .Activo {\n  color: deeppink;\n}\n\n/* 2. Los enlaces del menú, sin subrayado */\n#menu a {\n  text-decoration: none;\n}\n\n/* 3. La etiqueta, de 120px de ancho */\n.etiqueta {\n  display: inline-block;\n  width: 120px;\n  background-color: gold;\n}\n\n/* 4. El aviso, 20px más abajo de donde está */\n.aviso {\n  position: relative;\n  top: 20px;\n}', explanation: 'Un fallo de cada tipo: selector (mayúsculas), escritura, caja en línea y propiedad que necesita `position`.' },
  },
  'css-proyecto-final': {
    id: 'css-proyecto-final', type: 'code', variant: 'build', kindLabel: 'Proyecto final', topic: T,
    title: 'Tu página personal, con estilo', difficulty: 3, xp: 100, concepts: ['css-proyecto', 'css-adaptable', 'css-flex', 'css-tipografia', 'css-caja', 'css-decoracion'],
    statement: 'Esta es la página personal del proyecto final de HTML. Dale estilo (los colores y la letra, a tu gusto):\n\n- **General**: letra y color para `body`, interlineado entre 1.4 y 1.7, y `box-sizing: border-box` para todo.\n- **Cabecera**: el título y el menú; el menú, horizontal (con Flexbox), sin viñetas, enlaces sin subrayado y con `:hover` y `:focus`.\n- **Secciones**: como mucho `720px` de ancho, centradas, con relleno.\n- **Imagen**: que nunca se salga de su caja (`max-width: 100%`).\n- **Tabla**: bordes en las celdas (`border-collapse: collapse`) y relleno.\n- **Adaptable**: en el **móvil** los enlaces del menú van **uno debajo de otro**; a partir de `700px`, en fila.\n- Sin avisos en la Vista previa.',
    pagina: PAGINA_PERSONAL,
    starter: '/* 1. General */\n\n/* 2. Cabecera y menú */\n\n/* 3. Secciones */\n\n/* 4. Imagen, tabla y formulario */\n\n/* 5. Pantallas grandes */\n',
    spec: {
      dom: [
        { label: 'border-box para todo', selector: 'main section', style: { 'box-sizing': 'border-box' }, msg: 'Pon `box-sizing: border-box` a todo (`*, *::before, *::after`).' },
        { label: 'Interlineado cómodo', selector: 'main p', msg: 'Falta un párrafo en la página.' },
        { label: 'Menú sin viñetas', selector: 'nav li', style: { 'list-style-type': 'none' }, msg: 'El menú sin viñetas.' },
        { label: 'Enlaces sin subrayado', selector: 'nav a', style: { 'text-decoration-line': 'none' }, msg: 'Los enlaces del menú sin subrayado.' },
        { label: 'hover', regla: { selector: ['nav a:hover', 'header nav a:hover', 'nav li a:hover', 'header a:hover', 'a:hover'] }, msg: 'Falta el estilo `:hover` de los enlaces del menú.' },
        { label: 'focus', regla: { selector: ['nav a:focus', 'header nav a:focus', 'nav li a:focus', 'header a:focus', 'a:focus'] }, msg: 'Falta el estilo `:focus` de los enlaces del menú.' },
        { label: 'Ordenador: menú en fila', selector: 'nav li', enFila: true, msg: 'A partir de 700px, los enlaces del menú en fila (Flexbox en la lista del menú).' },
        { label: 'Secciones con ancho máximo', selector: 'main section', style: { 'max-width': '720px' }, msg: 'Las secciones: `max-width: 720px`.' },
        { label: 'Secciones centradas', selector: 'main section', centrado: true, msg: 'Centra las secciones con márgenes laterales automáticos (`margin: 0 auto`).' },
        { label: 'Imagen flexible', selector: 'main img', style: { 'max-width': '100%' }, msg: 'La imagen: `max-width: 100%` (y `height: auto`).' },
        { label: 'Tabla con bordes juntos', selector: 'table', style: { 'border-collapse': 'collapse' }, msg: 'La tabla: `border-collapse: collapse`.' },
        { label: 'Celdas con borde', selector: 'td', style: { 'border-top-style': 'solid' }, msg: 'Las celdas necesitan borde.' },
      ],
      domMovil: [
        { label: 'Móvil: menú en columna', selector: 'nav li', enColumna: true, msg: 'En el móvil (375px), los enlaces del menú van uno debajo de otro: pon el `display: flex` del menú dentro de `@media (min-width: 700px)`.' },
      ],
      must: [
        { re: 'line-height\\s*:\\s*1\\.[4-7]', msg: 'Pon un interlineado entre `1.4` y `1.7` (sin unidad).', title: 'Interlineado', category: 'comprension' },
        { re: '@media\\s*\\(\\s*min-width\\s*:\\s*700px\\s*\\)', msg: 'Usa `@media (min-width: 700px)` para lo de pantallas grandes.', title: 'Primero el móvil', category: 'comprension' },
      ],
      sinAvisos: true,
    },
    hints: [
      { level: 'Orientación', text: 'Sigue el orden de los comentarios del editor y ejecuta tras cada bloque. Usa el botón 📱 para ver el móvil.' },
      { level: 'Razonamiento', text: 'En el móvil, la lista del menú ya va en columna (flujo normal): solo tienes que quitar las viñetas. El `display: flex` va dentro de la media query.' },
      { level: 'Pseudocódigo', text: '*, *::before, *::after { border-box }\nbody { letra; color; line-height }\nnav ul { sin viñetas; sin relleno }\nnav a { sin subrayado } + :hover, :focus\nmain section { max-width; margin auto; padding }\nimg { max-width 100%; height auto }\ntable { collapse } td, th { borde; relleno }\n@media (min-width: 700px) { nav ul { flex; gap } }', pre: true },
      { level: 'Ayuda técnica', text: 'Reutiliza tus soluciones: menú (5.2), columna de lectura (4.2), tarjetas adaptables (9.1) y el reset (9.3).' },
    ],
    solution: { code: '/* 1. General */\n*,\n*::before,\n*::after {\n  box-sizing: border-box;\n}\n\nbody {\n  margin: 0;\n  font-family: system-ui, sans-serif;\n  color: #1f2937;\n  line-height: 1.6;\n}\n\n/* 2. Cabecera y menú */\nheader {\n  padding: 1rem;\n  background-color: #4c1d95;\n  color: white;\n}\n\nnav ul {\n  list-style: none;\n  padding-left: 0;\n}\n\nnav a {\n  color: white;\n  text-decoration: none;\n}\n\nnav a:hover,\nnav a:focus {\n  text-decoration: underline;\n}\n\n/* 3. Secciones */\nmain section {\n  max-width: 720px;\n  margin: 0 auto;\n  padding: 1rem;\n}\n\n/* 4. Imagen, tabla y formulario */\nimg {\n  max-width: 100%;\n  height: auto;\n  border-radius: 12px;\n}\n\ntable {\n  border-collapse: collapse;\n}\n\nth,\ntd {\n  border: 1px solid #c4b5fd;\n  padding: 0.5rem;\n}\n\n/* 5. Pantallas grandes */\n@media (min-width: 700px) {\n  nav ul {\n    display: flex;\n    gap: 1.5rem;\n  }\n}', explanation: 'Estilos base pensados para el móvil y una media query que coloca el menú en fila en pantallas grandes.' },
  },
});

export const REVIEW_M7 = [
  { id: 'css-r-media', concept: 'css-adaptable', mode: 'text', question: 'Completa para aplicar reglas a partir de 700px: `@media (___: 700px)`', answer: 'min-width', explain: 'Primero el móvil y después mejoras con min-width.' },
  { id: 'css-r-mobile', concept: 'css-adaptable', mode: 'choice', question: '¿Qué significa «primero el móvil»?', options: [{ text: 'Estilos base para pantallas pequeñas y mejoras con min-width', correct: true }, { text: 'Hacer solo la versión de móvil' }], explain: 'Se parte de lo más sencillo.' },
  { id: 'css-r-oscuro', concept: 'css-moderno', mode: 'text', question: 'Completa la media query del modo oscuro: `@media (prefers-color-scheme: ___)`', answer: 'dark', explain: 'Dentro, redefine las variables de color.' },
  { id: 'css-r-has', concept: 'css-moderno', mode: 'choice', question: '`.tarjeta:has(img)` elige…', options: [{ text: 'las tarjetas que contienen una imagen', correct: true }, { text: 'las imágenes que están en una tarjeta' }], explain: '`:has()` elige el elemento de fuera según lo que contiene.' },
  { id: 'css-r-focus-visible', concept: 'css-moderno', mode: 'choice', question: '¿Para qué sirve `:focus-visible`?', options: [{ text: 'Mostrar el foco solo cuando hace falta, normalmente con el teclado', correct: true }, { text: 'Hacer visible un elemento oculto' }], explain: 'Así no hay excusa para quitar el contorno de foco.' },
  { id: 'css-r-bem', concept: 'css-organizar', mode: 'choice', question: 'En BEM, ¿qué es `tarjeta__titulo`?', options: [{ text: 'Un elemento del bloque tarjeta', correct: true }, { text: 'Una variante de la tarjeta' }], explain: 'Las variantes (modificadores) llevan dos guiones: `tarjeta--destacada`.' },
  { id: 'css-r-tachado', concept: 'css-depurar', mode: 'choice', question: 'En las herramientas del navegador, una declaración tachada…', options: [{ text: 'pierde en la cascada', correct: true }, { text: 'tiene un error de escritura' }], explain: 'Las que no entiende salen con un aviso; las tachadas pierden contra otra regla.' },
];
