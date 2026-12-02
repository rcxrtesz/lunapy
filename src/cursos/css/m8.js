// CSS · Módulo 7 · Variables, funciones y efectos (id interno css-m8: se añadió después).
// MDN: Using CSS custom properties · CSS values and units (calc, min, max, clamp) ·
// Using CSS transitions · Using CSS animations. web.dev Learn CSS: Custom properties,
// Functions, Transitions, Animations. Llega después de la maquetación: con las cajas ya
// colocadas, toca escribir CSS más fácil de mantener y darle movimiento.
import { doc, conPaginas } from './comun.js';

export const CONCEPTS_M8 = {
  'css-variables': { name: 'Variables CSS (propiedades personalizadas)', short: 'Variables' },
  'css-funciones': { name: 'Funciones de cálculo: calc, min, max y clamp', short: 'calc y clamp' },
  'css-transiciones': { name: 'Transformaciones y transiciones', short: 'Transiciones' },
  'css-animaciones': { name: 'Animaciones con @keyframes', short: 'Animaciones' },
};

const P_BOTONES = doc('<h1>Moto Club</h1>\n<p>Únete a las rutas de los sábados.</p>\n<button class="boton">Apuntarme</button>\n<button class="boton secundario">Más info</button>');
const P_TEMA = doc('<div class="tarjeta">\n  <h2>Tema claro</h2>\n  <p>Una tarjeta normal.</p>\n</div>\n<div class="tarjeta oscura">\n  <h2>Tema oscuro</h2>\n  <p>La misma tarjeta, con otras variables.</p>\n</div>');
const P_PORTADA = doc('<main class="portada">\n  <h1 class="titular">Aprende a programar pensando</h1>\n  <p>Cursos cortos, prácticos y en español.</p>\n</main>');
const P_TARJETA = doc('<article class="tarjeta">\n  <h2>Ruta del Cares</h2>\n  <p>12 km entre montañas.</p>\n</article>');
const P_AVISO = doc('<p class="aviso">🔔 Tienes un mensaje nuevo</p>\n<div class="cargando"></div>');

// ===================================================================== 7.1
const L_VARIABLES = {
  id: 'css-variables', moduleId: 'css-m8', code: '7.1', title: 'Variables CSS', minutes: 30, bonusXp: 25,
  teaser: 'Tu web usa el mismo morado en 20 sitios. Mañana quieres cambiarlo… ¿en 20 sitios? Con una variable, lo cambias en uno.',
  celebration: 'Ya sabes guardar valores en variables CSS, usarlos con var() y redefinirlos para crear temas.',
  objectives: ['Declarar variables en `:root` y usarlas con `var()`', 'Dar un valor de reserva', 'Redefinir variables en una parte de la página (temas)'],
  prerequisites: ['Módulos 1–6'],
  steps: [
    {
      id: 'declarar', title: 'Declarar y usar', concepts: ['css-variables'],
      blocks: [
        { type: 'p', text: 'Una **variable CSS** (en MDN, *custom property*) es una propiedad que inventas tú: su nombre empieza por **dos guiones** (`--color-principal`) y se lee con `var(--color-principal)`. Se suelen declarar en `:root`, que es el elemento `html`: así todo el documento las hereda.' },
        { type: 'code', run: true, pagina: P_BOTONES, code: ':root {\n  --color-principal: #7c3aed;\n  --radio: 8px;\n}\n\nh1 {\n  color: var(--color-principal);\n}\n\n.boton {\n  padding: 0.5rem 1rem;\n  border: none;\n  border-radius: var(--radio);\n  background-color: var(--color-principal);\n  color: white;\n}' },
        { type: 'p', text: 'Cambia `#7c3aed` por `teal` y ejecuta: el título y los botones cambian a la vez. Esa es la gracia: **un único sitio** para cada decisión de diseño.' },
        { type: 'callout', tone: 'info', title: 'Se heredan', text: 'Las variables se heredan como `color`: si la declaras en `:root`, llega a todos los elementos; si la declaras en `.tarjeta`, solo a esa tarjeta y lo que tenga dentro.' },
        {
          type: 'check', id: 'css-q-var-nombre', concept: 'css-variables', mode: 'choice',
          question: '¿Cuál es una declaración de variable correcta?',
          options: [
            { text: '`--fondo: #faf5ff;`', correct: true },
            { text: '`$fondo: #faf5ff;`', why: 'El `$` es de Sass, un preprocesador. En CSS las variables empiezan por `--`.' },
            { text: '`var(--fondo): #faf5ff;`', why: '`var()` es para **leer** la variable; se declara con su nombre tal cual.' },
          ],
        },
      ],
    },
    {
      id: 'reserva', title: 'Valor de reserva y temas', concepts: ['css-variables'],
      blocks: [
        { type: 'p', text: '`var(--acento, hotpink)` usa `hotpink` si la variable no existe. Y lo más potente: puedes **redefinir** una variable en una clase. Todo lo que esté dentro usará el nuevo valor sin tocar ninguna otra regla. Así se hacen los **temas** (claro y oscuro).' },
        { type: 'code', run: true, pagina: P_TEMA, code: ':root {\n  --fondo: #faf5ff;\n  --texto: #1f2937;\n}\n\n.oscura {\n  --fondo: #1f1235;\n  --texto: #f5f3ff;\n}\n\n.tarjeta {\n  margin-bottom: 1rem;\n  padding: 1rem;\n  border-radius: 12px;\n  background-color: var(--fondo);\n  color: var(--texto);\n}' },
        { type: 'p', text: 'Fíjate: la regla `.tarjeta` es **una sola**. La tarjeta oscura se ve distinta porque, dentro de ella, las variables valen otra cosa.' },
        {
          type: 'check', id: 'css-q-var-tema', concept: 'css-variables', mode: 'choice',
          question: 'Con el código anterior, añades `<p>` dentro de la tarjeta oscura con `p { color: var(--texto); }`. ¿De qué color sale?',
          options: [
            { text: 'Claro (`#f5f3ff`): dentro de `.oscura`, `--texto` vale eso', correct: true },
            { text: 'Oscuro (`#1f2937`): es el valor de `:root`', why: 'La variable se hereda del antepasado más cercano que la define: `.oscura`.' },
            { text: 'Negro: las variables no funcionan en `p`', why: 'Funcionan en cualquier elemento.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'css-var-predict' },
    { id: 'a2', activity: 'css-var-complete' },
    { id: 'a3', activity: 'css-var-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Se declaran con `--nombre: valor;` (normalmente en `:root`) y se leen con `var(--nombre)`.',
    'Se heredan: una variable vale lo que diga su antepasado más cercano.',
    '`var(--x, reserva)` usa la reserva si `--x` no existe.',
    'Redefinir variables en una clase permite hacer temas con las mismas reglas.',
  ],
};

// ===================================================================== 7.2
const L_FUNCIONES = {
  id: 'css-funciones', moduleId: 'css-m8', code: '7.2', title: 'Calcular: calc, min, max y clamp', minutes: 30, bonusXp: 25,
  teaser: '«El ancho de la pantalla menos 2rem», «grande, pero nunca más de 3rem». CSS sabe hacer cuentas, y eso ahorra muchas media queries.',
  celebration: 'Ya sabes calcular tamaños con calc() y hacer tamaños fluidos con clamp(), sin una sola media query.',
  objectives: ['Mezclar unidades con `calc()`', 'Poner límites con `min()` y `max()`', 'Crear tamaños fluidos con `clamp()`'],
  prerequisites: ['Lección 7.1'],
  steps: [
    {
      id: 'calc', title: 'calc()', concepts: ['css-funciones'],
      blocks: [
        { type: 'p', text: '`calc()` hace cuentas con `+`, `-`, `*` y `/`, y puede **mezclar unidades**: `calc(100% - 2rem)` es «todo el ancho menos 32px». Los signos `+` y `-` necesitan **espacios** a los lados.' },
        { type: 'code', run: true, pagina: P_TARJETA, code: '.tarjeta {\n  width: calc(100% - 4rem);\n  margin: 0 auto;\n  padding: 1rem;\n  box-sizing: border-box;\n  background-color: #ede9fe;\n}' },
        { type: 'p', text: 'Combina muy bien con las variables: `calc(var(--espacio) * 2)` es «el doble del espacio».' },
        {
          type: 'check', id: 'css-q-calc', concept: 'css-funciones', mode: 'choice',
          question: '¿Cuál de estas declaraciones **no** funciona?',
          options: [
            { text: '`width: calc(100%-2rem);`', correct: true },
            { text: '`width: calc(100% - 2rem);`', why: 'Esta es la buena: con espacios alrededor del `-`.' },
            { text: '`padding: calc(1rem * 2);`', why: 'Funciona: con `*` y `/` los espacios no son obligatorios (aunque se recomiendan).' },
          ],
        },
      ],
    },
    {
      id: 'clamp', title: 'min(), max() y clamp()', concepts: ['css-funciones'],
      blocks: [
        { type: 'p', text: '`min(a, b)` elige el **menor**: `width: min(100%, 600px)` ocupa todo el ancho pero nunca más de 600px (igual que `width: 100%` + `max-width: 600px`, en una línea). `max(a, b)` elige el **mayor**.' },
        { type: 'p', text: '`clamp(mínimo, ideal, máximo)` usa el valor ideal, pero lo «sujeta» entre los dos límites. Con `vw` en el ideal, el tamaño **crece con la pantalla**: es la **tipografía fluida**.' },
        { type: 'code', run: true, pagina: P_PORTADA, code: '.portada {\n  width: min(100%, 600px);\n  margin: 0 auto;\n}\n\n.titular {\n  /* nunca menos de 1.5rem, nunca más de 3rem; en medio, el 5% del ancho */\n  font-size: clamp(1.5rem, 5vw, 3rem);\n}' },
        { type: 'p', text: 'Pulsa el botón **📱 Móvil** de la vista previa: el título se hace pequeño **sin media queries**.' },
        {
          type: 'check', id: 'css-q-clamp', concept: 'css-funciones', mode: 'text',
          question: 'Con `font-size: clamp(16px, 5vw, 32px)` en una pantalla de 1000px de ancho, ¿cuántos píxeles mide la letra? (solo el número)',
          answer: '32',
          explain: '5vw = 50px, que pasa del máximo: se queda en 32px.',
        },
      ],
    },
    { id: 'a1', activity: 'css-fun-predict' },
    { id: 'a2', activity: 'css-fun-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`calc()` hace cuentas y mezcla unidades; `+` y `-` con espacios.',
    '`min()` elige el menor y `max()` el mayor.',
    '`clamp(mín, ideal, máx)`: tamaños fluidos sin media queries.',
  ],
};

// ===================================================================== 7.3
const L_TRANSICIONES = {
  id: 'css-transiciones', moduleId: 'css-m8', code: '7.3', title: 'Transformaciones y transiciones', minutes: 35, bonusXp: 30,
  teaser: 'Un botón que crece un poco al pasar el ratón, una tarjeta que se eleva… Pequeños movimientos que hacen que una web se sienta viva.',
  celebration: 'Ya sabes mover, girar y escalar elementos con transform, y suavizar los cambios con transition.',
  objectives: ['Mover, escalar y girar con `transform`', 'Suavizar un cambio de estilo con `transition`', 'Elegir la duración y la curva de la transición'],
  prerequisites: ['Lección 7.2'],
  steps: [
    {
      id: 'transform', title: 'transform', concepts: ['css-transiciones'],
      blocks: [
        { type: 'p', text: '`transform` cambia cómo se **dibuja** un elemento sin mover a los demás (el hueco original se queda): `translate(x, y)` lo desplaza, `scale(1.1)` lo agranda un 10 %, `rotate(5deg)` lo gira. Se pueden encadenar: `transform: translateY(-4px) scale(1.05);`.' },
        { type: 'code', run: true, pagina: P_BOTONES, code: '.boton {\n  padding: 0.5rem 1rem;\n  border: none;\n  border-radius: 8px;\n  background-color: #7c3aed;\n  color: white;\n}\n\n.secundario {\n  transform: rotate(-4deg) translateX(10px);\n}' },
        {
          type: 'check', id: 'css-q-transform', concept: 'css-transiciones', mode: 'choice',
          question: 'Pones `transform: translateX(50px)` a un botón. ¿Qué pasa con el botón que tiene al lado?',
          options: [
            { text: 'Nada: sigue en su sitio, y el primero puede taparlo', correct: true },
            { text: 'Se desplaza también 50px', why: '`transform` no afecta al flujo: los demás no se enteran.' },
            { text: 'Baja a la línea siguiente', why: 'El hueco del primero se mantiene, así que nada se recoloca.' },
          ],
        },
      ],
    },
    {
      id: 'transition', title: 'transition', concepts: ['css-transiciones'],
      blocks: [
        { type: 'p', text: 'Sin transición, un cambio de estilo (por ejemplo al hacer `:hover`) es **instantáneo**. `transition` lo convierte en una animación suave: indica **qué** propiedad, **cuánto** dura y, opcionalmente, la **curva** (`ease`, `linear`, `ease-in-out`) y un **retraso**.' },
        { type: 'code', run: true, pagina: P_BOTONES, code: '.boton {\n  padding: 0.5rem 1rem;\n  border: none;\n  border-radius: 8px;\n  background-color: #7c3aed;\n  color: white;\n  transition: transform 0.2s ease, background-color 0.3s;\n}\n\n.boton:hover,\n.boton:focus-visible {\n  transform: translateY(-3px) scale(1.05);\n  background-color: #5b21b6;\n}' },
        { type: 'p', text: 'Pasa el ratón por los botones de la vista previa. La transición va en el estado **normal** (`.boton`), no en `:hover`: así se anima **al entrar y al salir**.' },
        { type: 'callout', tone: 'tip', title: 'Qué animar', text: '`transform` y `opacity` son las propiedades más baratas de animar: el navegador no tiene que recolocar la página. Evita animar `width`, `height` o `margin` si puedes conseguir lo mismo con `transform`.' },
        {
          type: 'check', id: 'css-q-transition', concept: 'css-transiciones', mode: 'choice',
          question: 'Pones `transition` solo en `.boton:hover`. ¿Qué pasa?',
          options: [
            { text: 'Se anima al entrar, pero al salir el cambio es instantáneo', correct: true },
            { text: 'Se anima igual en los dos sentidos', why: 'Al salir, la regla `:hover` (y su `transition`) ya no se aplica.' },
            { text: 'No se anima nunca', why: 'Al entrar sí: en ese momento la regla con la transición está activa.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'css-trans-complete' },
    { id: 'a2', activity: 'css-trans-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`transform`: `translate`, `scale`, `rotate`; no mueve a los demás.',
    '`transition: propiedad duración curva retraso;` suaviza los cambios.',
    'La transición va en el estado normal para que se anime en los dos sentidos.',
    'Anima `transform` y `opacity`: son las más fluidas.',
  ],
};

// ===================================================================== 7.4
const L_ANIMACIONES = {
  id: 'css-animaciones', moduleId: 'css-m8', code: '7.4', title: 'Animaciones con @keyframes', minutes: 30, bonusXp: 30,
  teaser: 'Una transición va de A a B cuando algo cambia. Una animación puede tener muchos pasos, repetirse y empezar sola.',
  celebration: 'Ya sabes describir una animación con @keyframes y controlarla con animation.',
  objectives: ['Describir los pasos de una animación con `@keyframes`', 'Aplicarla con `animation` (nombre, duración, repeticiones)', 'Respetar a quien prefiere menos movimiento'],
  prerequisites: ['Lección 7.3'],
  steps: [
    {
      id: 'keyframes', title: '@keyframes y animation', concepts: ['css-animaciones'],
      blocks: [
        { type: 'p', text: 'Una animación tiene dos partes. `@keyframes nombre { … }` describe **los pasos** (`from` y `to`, o porcentajes: `0%`, `50%`, `100%`). La propiedad `animation` la **aplica** a un elemento: nombre, duración y, si quieres, cuántas veces (`infinite`, para siempre) y en qué dirección (`alternate`, ida y vuelta).' },
        { type: 'code', run: true, pagina: P_AVISO, code: '@keyframes latido {\n  from {\n    transform: scale(1);\n  }\n  to {\n    transform: scale(1.08);\n  }\n}\n\n@keyframes girar {\n  to {\n    transform: rotate(360deg);\n  }\n}\n\n.aviso {\n  display: inline-block;\n  padding: 0.5rem 1rem;\n  background-color: #fef3c7;\n  animation: latido 0.6s ease-in-out infinite alternate;\n}\n\n.cargando {\n  width: 32px;\n  height: 32px;\n  margin-top: 1rem;\n  border: 4px solid #ddd6fe;\n  border-top-color: #7c3aed;\n  border-radius: 50%;\n  animation: girar 1s linear infinite;\n}' },
        { type: 'p', text: 'El segundo es el típico **indicador de carga**: un círculo con un borde de otro color, girando sin parar con velocidad constante (`linear`).' },
        {
          type: 'check', id: 'css-q-keyframes', concept: 'css-animaciones', mode: 'choice',
          question: '¿Qué diferencia hay entre `transition` y `animation`?',
          options: [
            { text: '`transition` anima un cambio de estado; `animation` puede empezar sola, tener varios pasos y repetirse', correct: true },
            { text: 'Ninguna, son sinónimos', why: 'La transición necesita que algo cambie (por ejemplo `:hover`); la animación no.' },
            { text: '`animation` solo sirve para girar', why: 'Puede animar casi cualquier propiedad.' },
          ],
        },
      ],
    },
    {
      id: 'movimiento', title: 'Menos movimiento', concepts: ['css-animaciones'],
      blocks: [
        { type: 'p', text: 'A algunas personas el movimiento en pantalla les produce mareo. El sistema operativo tiene una opción para pedir **menos movimiento**, y CSS la puede leer con `@media (prefers-reduced-motion: reduce)`.' },
        { type: 'code', run: true, pagina: P_AVISO, code: '@keyframes latido {\n  to {\n    transform: scale(1.08);\n  }\n}\n\n.aviso {\n  display: inline-block;\n  animation: latido 0.6s infinite alternate;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .aviso {\n    animation: none;\n  }\n}' },
        { type: 'callout', tone: 'warn', title: 'Con moderación', text: 'Una animación que no para distrae. Úsalas para **llamar la atención una vez** o para indicar que algo está pasando (cargando), no como decoración permanente.' },
      ],
    },
    { id: 'a1', activity: 'css-anim-predict' },
    { id: 'a2', activity: 'css-anim-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`@keyframes nombre { from {…} to {…} }` (o porcentajes) describe los pasos.',
    '`animation: nombre duración curva repeticiones dirección;` la aplica.',
    '`infinite` repite siempre; `alternate` va y vuelve.',
    'Respeta `prefers-reduced-motion: reduce`.',
  ],
};

export const LESSONS_M8 = [L_VARIABLES, L_FUNCIONES, L_TRANSICIONES, L_ANIMACIONES];

// ===================================================================== actividades
const T = 'Variables y efectos';

export const ACTIVITIES_M8 = conPaginas({
  'css-var-predict': {
    id: 'css-var-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: T,
    title: '¿Qué valor llega?', difficulty: 2, xp: 10, concepts: ['css-variables'],
    prompt: '¿De qué color se ve el texto del botón **dentro del aviso**?',
    pagina: doc('<button>Fuera</button>\n<div class="aviso">\n  <button>Dentro</button>\n</div>'),
    code: ':root {\n  --tinta: navy;\n}\n\n.aviso {\n  --tinta: crimson;\n}\n\nbutton {\n  color: var(--tinta, green);\n}',
    options: [
      { text: 'Carmesí (crimson)', correct: true },
      { text: 'Azul marino (navy)', concept: 'css-variables', why: 'Dentro de `.aviso`, la variable se redefine: gana el antepasado más cercano.' },
      { text: 'Verde', concept: 'css-variables', why: 'La reserva solo se usa si la variable no existe, y aquí existe.' },
    ],
    explain: ['`--tinta` vale `navy` en toda la página…', '…salvo dentro de `.aviso`, donde vale `crimson`.', 'El botón de dentro hereda la del aviso.'],
  },
  'css-var-complete': {
    id: 'css-var-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: T,
    title: 'Un color, muchos sitios', difficulty: 2, xp: 20, concepts: ['css-variables'],
    statement: 'Declara la variable `--marca` con el valor `#db2777` en `:root` y úsala para el color del título y el fondo de los botones. Completa los `___`.',
    pagina: P_BOTONES,
    starter: ':root {\n  ___: #db2777;\n}\n\nh1 {\n  color: ___;\n}\n\n.boton {\n  padding: 0.5rem 1rem;\n  border: none;\n  color: white;\n  background-color: ___;\n}',
    spec: {
      blanks: true,
      dom: [
        { label: 'Variable declarada', regla: { selector: [':root', 'html'], prop: '--marca' }, msg: 'Declara `--marca` dentro de `:root`.' },
        { label: 'Título del color de la marca', selector: 'h1', style: { color: '#db2777' }, msg: 'El `h1` debe usar `var(--marca)`.' },
        { label: 'Botones del color de la marca', selector: '.boton', style: { 'background-color': '#db2777' }, msg: 'El fondo de los botones: `var(--marca)`.' },
      ],
      must: [{ re: 'color\\s*:\\s*var\\(\\s*--marca\\s*\\)[\\s\\S]*background-color\\s*:\\s*var\\(\\s*--marca\\s*\\)', msg: 'Usa `var(--marca)` en las dos reglas, no el color escrito a mano.', title: 'Lee la variable', category: 'comprension' }],
    },
    hints: [
      { level: 'Orientación', text: 'Un hueco declara la variable y los otros dos la leen.' },
      { level: 'Razonamiento', text: 'El nombre de la variable empieza por dos guiones; para leerla se usa una función.' },
      { level: 'Pseudocódigo', text: ':root { --marca: … }\nh1 { color: var(--marca) }\n.boton { background-color: var(--marca) }', pre: true },
      { level: 'Ayuda técnica', text: 'Huecos: `--marca`, `var(--marca)` y `var(--marca)`.' },
    ],
    solution: { code: ':root {\n  --marca: #db2777;\n}\n\nh1 {\n  color: var(--marca);\n}\n\n.boton {\n  padding: 0.5rem 1rem;\n  border: none;\n  color: white;\n  background-color: var(--marca);\n}', explanation: 'Un único sitio para el color de la marca: cambiarlo es cambiar una línea.' },
    wrongs: [{ code: ':root {\n  --marca: #db2777;\n}\n\nh1 {\n  color: #db2777;\n}\n\n.boton {\n  padding: 0.5rem 1rem;\n  border: none;\n  color: white;\n  background-color: #db2777;\n}', category: 'comprension' }],
  },
  'css-var-build': {
    id: 'css-var-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'Tema claro y oscuro', difficulty: 3, xp: 30, concepts: ['css-variables'],
    statement: 'Escribe **una sola regla** `.tarjeta` que use dos variables, `--fondo` y `--texto`, para su fondo y su color (con relleno `1rem`).\n\n- En `:root`: `--fondo: #faf5ff` y `--texto: #1f2937`.\n- En `.oscura`: `--fondo: #1f1235` y `--texto: #f5f3ff`.\n\nNo escribas colores dentro de `.tarjeta`.',
    pagina: P_TEMA,
    starter: '',
    spec: {
      dom: [
        { label: 'Tarjeta clara', selector: '.tarjeta:not(.oscura)', style: { 'background-color': '#faf5ff', color: '#1f2937' }, msg: 'La tarjeta normal: fondo `#faf5ff` y texto `#1f2937` (desde las variables de `:root`).' },
        { label: 'Tarjeta oscura', selector: '.tarjeta.oscura', style: { 'background-color': '#1f1235', color: '#f5f3ff' }, msg: 'La tarjeta oscura: redefine `--fondo` y `--texto` en `.oscura`.' },
        { label: 'Relleno', selector: '.tarjeta', style: { 'padding-top': '16px' }, msg: '`padding: 1rem` en `.tarjeta`.' },
        { label: 'Variables en :root', regla: { selector: [':root', 'html'], prop: '--fondo' }, msg: 'Declara `--fondo` y `--texto` en `:root`.' },
        { label: 'Variables en .oscura', regla: { selector: ['.oscura', '.tarjeta.oscura'], prop: '--fondo' }, msg: 'Redefine las variables en `.oscura`.' },
      ],
      must: [{ re: 'background-color\\s*:\\s*var\\(\\s*--fondo', msg: 'En `.tarjeta`, el fondo debe salir de `var(--fondo)` (y el color de `var(--texto)`).', title: 'Usa las variables', category: 'comprension' }],
    },
    hints: [
      { level: 'Orientación', text: 'Tres reglas: `:root`, `.oscura` y `.tarjeta`.' },
      { level: 'Razonamiento', text: 'La regla `.tarjeta` es la misma para las dos: lo que cambia es el valor de las variables.' },
      { level: 'Pseudocódigo', text: ':root { --fondo; --texto }\n.oscura { --fondo; --texto }\n.tarjeta { fondo: var(--fondo); color: var(--texto); relleno }', pre: true },
      { level: 'Ayuda técnica', text: 'Mira el ejemplo «Valor de reserva y temas» de la lección.' },
    ],
    solution: { code: ':root {\n  --fondo: #faf5ff;\n  --texto: #1f2937;\n}\n\n.oscura {\n  --fondo: #1f1235;\n  --texto: #f5f3ff;\n}\n\n.tarjeta {\n  padding: 1rem;\n  background-color: var(--fondo);\n  color: var(--texto);\n}', explanation: 'Las mismas reglas, distintos valores: así funcionan los temas.' },
    wrongs: [{ code: ':root {\n  --fondo: #faf5ff;\n  --texto: #1f2937;\n}\n\n.tarjeta {\n  padding: 1rem;\n  background-color: var(--fondo);\n  color: var(--texto);\n}', category: 'logica' }],
  },
  'css-fun-predict': {
    id: 'css-fun-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: T,
    title: '¿Cuánto mide?', difficulty: 2, xp: 10, concepts: ['css-funciones'],
    prompt: 'La caja está dentro de un contenedor de **400px** de ancho. ¿Cuánto mide?',
    pagina: doc('<div style="width: 400px">\n  <div class="caja">Caja</div>\n</div>'),
    code: '.caja {\n  width: min(100%, 600px);\n  background-color: #ede9fe;\n}',
    options: [
      { text: '400px', correct: true },
      { text: '600px', concept: 'css-funciones', why: '`min()` elige el **menor**: el 100 % (400px) es menor que 600px.' },
      { text: '1000px', concept: 'css-funciones', why: '`min()` no suma: elige uno de los dos valores.' },
    ],
    explain: ['100 % del contenedor = 400px.', '`min(400px, 600px)` = 400px.'],
  },
  'css-fun-build': {
    id: 'css-fun-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'Una portada fluida', difficulty: 3, xp: 30, concepts: ['css-funciones'],
    statement: 'Sin media queries:\n\n- `.portada`: ancho `min(100%, 600px)`, centrada con `margin: 0 auto`;\n- `.titular`: tamaño de letra fluido `clamp(1.5rem, 5vw, 3rem)`.\n\nLa comprobación mira la página a 800px (título de 40px) y a 375px (título de 24px).',
    pagina: P_PORTADA,
    starter: '',
    spec: {
      dom: [
        { label: 'Portada de 600px', selector: '.portada', ancho: 600, msg: 'A 800px, la portada mide 600px: `width: min(100%, 600px)`.' },
        { label: 'Centrada', selector: '.portada', centrado: true, msg: 'Céntrala con `margin: 0 auto`.' },
        { label: 'Título de 40px a 800px', selector: '.titular', style: { 'font-size': '40px' }, msg: 'A 800px de ancho, 5vw son 40px: `font-size: clamp(1.5rem, 5vw, 3rem)`.' },
      ],
      domMovil: [
        { label: 'Título de 24px', selector: '.titular', style: { 'font-size': '24px' }, msg: 'En el móvil, 5vw serían 18,75px: `clamp` lo sube al mínimo, 1.5rem (24px).' },
        { label: 'Portada a todo el ancho', selector: '.portada', ancho: 359, msg: 'En el móvil, la portada ocupa todo el ancho disponible.' },
      ],
      must: [{ re: 'clamp\\s*\\(', msg: 'Usa `clamp()` para el tamaño del título.', title: 'Tipografía fluida', category: 'comprension' }],
    },
    hints: [
      { level: 'Orientación', text: 'Dos reglas: la portada (ancho y centrado) y el titular (tamaño).' },
      { level: 'Razonamiento', text: '`min()` evita escribir `width` y `max-width` por separado; `clamp()` sujeta el tamaño entre un mínimo y un máximo.' },
      { level: 'Pseudocódigo', text: '.portada { width: min(…); margin: 0 auto }\n.titular { font-size: clamp(mín, ideal, máx) }', pre: true },
      { level: 'Ayuda técnica', text: 'Es el ejemplo de la lección, sin cambios.' },
    ],
    solution: { code: '.portada {\n  width: min(100%, 600px);\n  margin: 0 auto;\n}\n\n.titular {\n  font-size: clamp(1.5rem, 5vw, 3rem);\n}', explanation: 'Un ancho con tope y un título que crece con la pantalla, sin media queries.' },
    reference: ['.portada {\n  width: 100%;\n  max-width: 600px;\n  margin: 0 auto;\n}\n\n.titular {\n  font-size: clamp(1.5rem, 5vw, 3rem);\n}'],
    wrongs: [{ code: '.portada {\n  width: min(100%, 600px);\n  margin: 0 auto;\n}\n\n.titular {\n  font-size: 5vw;\n}', category: 'logica' }],
  },
  'css-trans-complete': {
    id: 'css-trans-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: T,
    title: 'El botón que se eleva', difficulty: 2, xp: 20, concepts: ['css-transiciones'],
    statement: 'Al pasar el ratón (o con el foco), el botón debe subir `4px` con una transición de `0.2s` sobre `transform`. Completa los `___`.',
    pagina: P_BOTONES,
    starter: '.boton {\n  padding: 0.5rem 1rem;\n  border: none;\n  background-color: #7c3aed;\n  color: white;\n  transition: ___ 0.2s;\n}\n\n.boton:hover,\n.boton:focus-visible {\n  transform: ___(-4px);\n}',
    spec: {
      blanks: true,
      dom: [
        { label: 'Transición sobre transform', selector: '.boton', style: { 'transition-property': 'transform', 'transition-duration': '0.2s' }, msg: 'La transición: `transition: transform 0.2s`.' },
        { label: 'Sube al pasar el ratón', regla: { selector: ['.boton:hover', '.boton:focus-visible'], prop: 'transform', valor: 'translateY(-4px)' }, msg: 'En `:hover`, `transform: translateY(-4px)`.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'El primer hueco dice **qué** se anima; el segundo, **cómo** se mueve.' },
      { level: 'Razonamiento', text: 'Subir es moverse en el eje vertical, hacia valores negativos.' },
      { level: 'Pseudocódigo', text: 'transition: transform 0.2s\ntransform: translateY(-4px)', pre: true },
      { level: 'Ayuda técnica', text: 'Huecos: `transform` y `translateY`.' },
    ],
    solution: { code: '.boton {\n  padding: 0.5rem 1rem;\n  border: none;\n  background-color: #7c3aed;\n  color: white;\n  transition: transform 0.2s;\n}\n\n.boton:hover,\n.boton:focus-visible {\n  transform: translateY(-4px);\n}', explanation: 'La transición va en el estado normal y el cambio en `:hover`: se anima al entrar y al salir.' },
  },
  'css-trans-build': {
    id: 'css-trans-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'La tarjeta que flota', difficulty: 3, xp: 30, concepts: ['css-transiciones', 'css-decoracion'],
    statement: 'Haz que la tarjeta «flote» al pasar el ratón:\n\n- `.tarjeta` con relleno `1rem`, fondo `white`, borde redondeado `12px` y una sombra suave;\n- una transición de `0.3s` para `transform` y `box-shadow`, escrita en `.tarjeta` (no en `:hover`);\n- en `.tarjeta:hover`: `transform: translateY(-6px)` y una sombra más grande.',
    pagina: P_TARJETA,
    starter: '',
    spec: {
      dom: [
        { label: 'Tarjeta decorada', selector: '.tarjeta', style: { 'padding-top': '16px', 'background-color': 'white', 'border-top-left-radius': '12px' }, msg: 'La tarjeta: `padding: 1rem`, fondo blanco y `border-radius: 12px`.' },
        { label: 'Con sombra', selector: '.tarjeta', regla: { selector: '.tarjeta', prop: 'box-shadow' }, msg: 'Dale una sombra a `.tarjeta` con `box-shadow`.' },
        { label: 'Transición en el estado normal', regla: { selector: '.tarjeta', prop: 'transition-duration' }, msg: 'Escribe la transición en `.tarjeta` (no en `:hover`): `transition: transform 0.3s, box-shadow 0.3s`.' },
        { label: 'Anima transform', regla: { selector: '.tarjeta:hover', prop: 'transform', valor: 'translateY(-6px)' }, msg: 'En `.tarjeta:hover`: `transform: translateY(-6px)`.' },
        { label: 'Sombra al pasar', regla: { selector: '.tarjeta:hover', prop: 'box-shadow' }, msg: 'En `.tarjeta:hover`, una sombra más grande.' },
      ],
      must: [{ re: 'transition[^;]*0?\\.3s', msg: 'La transición dura `0.3s`.', title: 'Duración', category: 'logica' }, { re: 'transition[^;]*transform', msg: 'La transición debe incluir `transform` (o usar `all`, aunque es mejor nombrar las propiedades).', title: 'Qué se anima', category: 'comprension' }],
    },
    hints: [
      { level: 'Orientación', text: 'Dos reglas: el estado normal (con la transición) y el estado `:hover`.' },
      { level: 'Razonamiento', text: 'Para animar dos propiedades, sepáralas con comas: `transition: a 0.3s, b 0.3s`.' },
      { level: 'Pseudocódigo', text: '.tarjeta { relleno; fondo; radio; sombra; transition }\n.tarjeta:hover { translateY(-6px); sombra grande }', pre: true },
      { level: 'Ayuda técnica', text: '`box-shadow: 0 2px 6px rgb(0 0 0 / 0.1)` y, en hover, `0 10px 20px rgb(0 0 0 / 0.15)`.' },
    ],
    solution: { code: '.tarjeta {\n  max-width: 300px;\n  padding: 1rem;\n  background-color: white;\n  border-radius: 12px;\n  box-shadow: 0 2px 6px rgb(0 0 0 / 0.1);\n  transition: transform 0.3s, box-shadow 0.3s;\n}\n\n.tarjeta:hover {\n  transform: translateY(-6px);\n  box-shadow: 0 10px 20px rgb(0 0 0 / 0.15);\n}', explanation: 'La tarjeta sube y su sombra crece a la vez: parece que se despega del fondo.' },
    wrongs: [{ code: '.tarjeta {\n  padding: 1rem;\n  background-color: white;\n  border-radius: 12px;\n  box-shadow: 0 2px 6px rgb(0 0 0 / 0.1);\n}\n\n.tarjeta:hover {\n  transform: translateY(-6px);\n  box-shadow: 0 10px 20px rgb(0 0 0 / 0.15);\n  transition: transform 0.3s, box-shadow 0.3s;\n}', category: 'logica' }],
  },
  'css-anim-predict': {
    id: 'css-anim-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: T,
    title: '¿Cómo se mueve?', difficulty: 2, xp: 10, concepts: ['css-animaciones'],
    prompt: '¿Qué hace el cuadrado?',
    pagina: doc('<div class="cuadro"></div>'),
    code: '@keyframes ir {\n  from {\n    transform: translateX(0);\n  }\n  to {\n    transform: translateX(200px);\n  }\n}\n\n.cuadro {\n  width: 40px;\n  height: 40px;\n  background-color: #7c3aed;\n  animation: ir 1s 3 alternate;\n}',
    options: [
      { text: 'Va a la derecha, vuelve y vuelve a ir: 3 recorridos y se para a la derecha', correct: true },
      { text: 'Va a la derecha y vuelve, sin parar nunca', concept: 'css-animaciones', why: 'El `3` es el número de repeticiones: no es `infinite`.' },
      { text: 'Va 3 veces a la derecha, saltando al principio cada vez', concept: 'css-animaciones', why: 'Con `alternate`, las repeticiones pares van al revés: no salta.' },
    ],
    explain: ['`3` = tres repeticiones.', '`alternate`: ida, vuelta, ida.', 'Termina al final de la tercera (la ida)… y, al acabar, vuelve a su estilo normal (sin `transform`).'],
  },
  'css-anim-build': {
    id: 'css-anim-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'El indicador de carga', difficulty: 3, xp: 30, concepts: ['css-animaciones'],
    statement: 'Crea un indicador de carga:\n\n- `@keyframes girar` que lleve `transform` hasta `rotate(360deg)`;\n- `.cargando`: `40px` de ancho y alto, borde `4px solid #ddd6fe` con el borde superior de color `#7c3aed`, redondo (`border-radius: 50%`);\n- la animación `girar`, de `1s`, `linear` e `infinite`;\n- dentro de `@media (prefers-reduced-motion: reduce)`, la animación más lenta: `3s`.',
    pagina: P_AVISO,
    starter: '',
    spec: {
      dom: [
        { label: 'Tamaño', selector: '.cargando', ancho: 40, alto: 40, msg: 'Con el borde incluido, debe medir 40×40: usa `box-sizing: border-box` o `width: 32px` (32 + 4 + 4).' },
        { label: 'Redondo', selector: '.cargando', style: { 'border-top-left-radius': '50%' }, msg: '`border-radius: 50%`.' },
        { label: 'Bordes', selector: '.cargando', style: { 'border-left-color': '#ddd6fe', 'border-top-color': '#7c3aed', 'border-top-width': '4px' }, msg: 'Borde `4px solid #ddd6fe` y `border-top-color: #7c3aed`.' },
        { label: 'Animación girar', selector: '.cargando', style: { 'animation-name': 'girar', 'animation-duration': '1s', 'animation-iteration-count': 'infinite', 'animation-timing-function': 'linear' }, msg: '`animation: girar 1s linear infinite`.' },
        { label: 'Menos movimiento', regla: { selector: '.cargando', prop: 'animation-duration', valor: '3s' }, msg: 'Dentro de `@media (prefers-reduced-motion: reduce)`, `.cargando` con `animation-duration: 3s`.' },
      ],
      must: [
        { re: '@keyframes\\s+girar\\s*\\{[\\s\\S]*rotate\\(\\s*360deg\\s*\\)', msg: 'En `@keyframes girar`, el paso `to` con `transform: rotate(360deg)`.', title: 'Los pasos de la animación', category: 'logica' },
        { re: '@media\\s*\\(\\s*prefers-reduced-motion\\s*:\\s*reduce\\s*\\)', msg: 'Añade la media query `prefers-reduced-motion: reduce`.', title: 'Menos movimiento', category: 'comprension' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Tres bloques: `@keyframes`, la regla `.cargando` y la media query.' },
      { level: 'Razonamiento', text: 'Con borde de 4px, una caja de 32px mide 40px (o usa `box-sizing: border-box`).' },
      { level: 'Pseudocódigo', text: '@keyframes girar { to { rotate 360 } }\n.cargando { tamaño; borde; borde superior; radio; animation }\n@media (prefers-reduced-motion: reduce) { .cargando { animation-duration: 3s } }', pre: true },
      { level: 'Ayuda técnica', text: 'Mira el segundo ejemplo de la lección y añade la media query.' },
    ],
    solution: { code: '@keyframes girar {\n  to {\n    transform: rotate(360deg);\n  }\n}\n\n.cargando {\n  box-sizing: border-box;\n  width: 40px;\n  height: 40px;\n  border: 4px solid #ddd6fe;\n  border-top-color: #7c3aed;\n  border-radius: 50%;\n  animation: girar 1s linear infinite;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .cargando {\n    animation-duration: 3s;\n  }\n}', explanation: 'Un borde de otro color girando sin parar, más despacio si la persona pide menos movimiento.' },
    wrongs: [{ code: '@keyframes girar {\n  to {\n    transform: rotate(360deg);\n  }\n}\n\n.cargando {\n  box-sizing: border-box;\n  width: 40px;\n  height: 40px;\n  border: 4px solid #ddd6fe;\n  border-top-color: #7c3aed;\n  border-radius: 50%;\n  animation: girar 1s infinite;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .cargando {\n    animation-duration: 3s;\n  }\n}', category: 'logica' }],
  },
  'css-reto-efectos': {
    id: 'css-reto-efectos', type: 'code', variant: 'build', kindLabel: 'Reto del módulo', topic: T,
    title: 'El sistema de botones', difficulty: 3, xp: 60, concepts: ['css-variables', 'css-funciones', 'css-transiciones'],
    unlock: { any: ['css-var-build', 'css-fun-build', 'css-trans-build', 'css-anim-build'], count: 2, text: 'Supera al menos 2 actividades del módulo 7' },
    statement: 'Crea los estilos de los botones de la web con variables:\n\n- en `:root`: `--principal: #7c3aed`, `--principal-oscuro: #5b21b6` y `--espacio: 0.75rem`;\n- `.boton`: fondo `var(--principal)`, texto blanco, sin borde, radio `8px` y relleno `var(--espacio)` arriba y abajo y **el doble** a los lados (con `calc`);\n- `.secundario` **redefine** `--principal` a `#db2777` y `--principal-oscuro` a `#9d174d` (sin repetir el resto);\n- al pasar el ratón o con el foco (`:hover` y `:focus-visible`), el fondo pasa a `var(--principal-oscuro)` y el botón crece un 5 % (`scale(1.05)`), con una transición de `0.2s`.',
    pagina: P_BOTONES,
    starter: '',
    spec: {
      dom: [
        { label: 'Botón principal', selector: '.boton:not(.secundario)', style: { 'background-color': '#7c3aed', color: 'white', 'border-top-style': 'none' }, msg: 'El botón: fondo `var(--principal)`, texto blanco y `border: none`.' },
        { label: 'Botón secundario', selector: '.boton.secundario', style: { 'background-color': '#db2777' }, msg: '`.secundario` redefine `--principal` a `#db2777`.' },
        { label: 'Relleno con calc', selector: '.boton', style: { 'padding-top': '12px', 'padding-left': '24px' }, msg: 'Relleno: `var(--espacio) calc(var(--espacio) * 2)` (12px arriba y 24px a los lados).' },
        { label: 'Radio', selector: '.boton', style: { 'border-top-left-radius': '8px' }, msg: '`border-radius: 8px`.' },
        { label: 'Transición', regla: { selector: '.boton', prop: 'transition-duration' }, msg: 'Una transición de `0.2s` en `.boton`.' },
        { label: 'Hover: escala', regla: { selector: ['.boton:hover', '.boton:focus-visible'], prop: 'transform', valor: 'scale(1.05)' }, msg: 'En `:hover`, `transform: scale(1.05)`.' },
        { label: 'Hover: color oscuro', regla: { selector: ['.boton:hover', '.boton:focus-visible'], prop: 'background-color', valor: 'var(--principal-oscuro)' }, msg: 'En `:hover`, `background-color: var(--principal-oscuro)`.' },
        { label: 'Foco visible', regla: { selector: '.boton:focus-visible' }, msg: 'Aplica lo mismo con `.boton:focus-visible` (para quien usa el teclado).' },
        { label: 'Secundario redefine el oscuro', regla: { selector: ['.secundario', '.boton.secundario'], prop: '--principal-oscuro' }, msg: '`.secundario` también redefine `--principal-oscuro`.' },
      ],
      must: [
        { re: '\\.boton\\s*\\{[^}]*transition[^;]*0?\\.2s', msg: 'La transición de `.boton` dura `0.2s`.', title: 'Duración', category: 'logica' },
        { re: 'calc\\s*\\(\\s*var\\(\\s*--espacio\\s*\\)\\s*\\*\\s*2\\s*\\)', msg: 'El relleno lateral debe calcularse: `calc(var(--espacio) * 2)`.', title: 'Calcula el relleno', category: 'comprension' },
        { re: '\\.secundario\\s*\\{[^}]*--principal\\s*:', msg: 'En `.secundario`, redefine la variable `--principal` en lugar de escribir otro `background-color`.', title: 'Redefine la variable', category: 'comprension' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Cuatro reglas: `:root`, `.boton`, `.secundario` y los estados `:hover`/`:focus-visible`.' },
      { level: 'Razonamiento', text: 'Si el hover usa `var(--principal-oscuro)`, el secundario tendrá su propio oscuro sin escribir otro hover.' },
      { level: 'Pseudocódigo', text: ':root { --principal; --principal-oscuro; --espacio }\n.boton { fondo var; blanco; sin borde; radio; padding: var calc; transition }\n.secundario { --principal; --principal-oscuro }\n.boton:hover, .boton:focus-visible { fondo var oscuro; scale }', pre: true },
      { level: 'Ayuda técnica', text: '`padding: var(--espacio) calc(var(--espacio) * 2);`' },
    ],
    solution: { code: ':root {\n  --principal: #7c3aed;\n  --principal-oscuro: #5b21b6;\n  --espacio: 0.75rem;\n}\n\n.boton {\n  padding: var(--espacio) calc(var(--espacio) * 2);\n  border: none;\n  border-radius: 8px;\n  background-color: var(--principal);\n  color: white;\n  transition: transform 0.2s, background-color 0.2s;\n}\n\n.secundario {\n  --principal: #db2777;\n  --principal-oscuro: #9d174d;\n}\n\n.boton:hover,\n.boton:focus-visible {\n  background-color: var(--principal-oscuro);\n  transform: scale(1.05);\n}', explanation: 'Un sistema de botones: cada variante solo cambia sus variables, y todas comparten los mismos estados.' },
    wrongs: [{ code: ':root {\n  --principal: #7c3aed;\n  --principal-oscuro: #5b21b6;\n  --espacio: 0.75rem;\n}\n\n.boton {\n  padding: var(--espacio) calc(var(--espacio) * 2);\n  border: none;\n  border-radius: 8px;\n  background-color: var(--principal);\n  color: white;\n  transition: transform 0.2s, background-color 0.2s;\n}\n\n.secundario {\n  background-color: #db2777;\n  --principal-oscuro: #9d174d;\n}\n\n.boton:hover,\n.boton:focus-visible {\n  background-color: var(--principal-oscuro);\n  transform: scale(1.05);\n}', category: 'comprension' }],
  },
});

export const REVIEW_M8 = [
  { id: 'css-r-var', concept: 'css-variables', mode: 'text', question: 'Completa para leer la variable: `color: ___(--marca);`', answer: 'var', explain: 'Se declara con `--marca: …` y se lee con `var(--marca)`.' },
  { id: 'css-r-var-root', concept: 'css-variables', mode: 'choice', question: '¿Dónde se suelen declarar las variables globales?', options: [{ text: 'En `:root`', correct: true }, { text: 'En `body p`' }, { text: 'En un `@media`' }], explain: '`:root` es `html`: todo lo hereda.' },
  { id: 'css-r-clamp', concept: 'css-funciones', mode: 'choice', question: '`clamp(1rem, 4vw, 2rem)` significa…', options: [{ text: 'El 4 % del ancho, pero entre 1rem y 2rem', correct: true }, { text: 'La media de los tres valores' }], explain: 'Mínimo, ideal y máximo.' },
  { id: 'css-r-calc', concept: 'css-funciones', mode: 'choice', question: '¿Qué le falta a `calc(100%-1rem)`?', options: [{ text: 'Espacios alrededor del `-`', correct: true }, { text: 'Nada' }], explain: 'Sin espacios, el navegador lo lee como un número negativo y descarta la declaración.' },
  { id: 'css-r-transition', concept: 'css-transiciones', mode: 'choice', question: '¿Dónde va `transition` para que se anime al entrar y al salir del hover?', options: [{ text: 'En el estado normal', correct: true }, { text: 'En `:hover`' }], explain: 'Así está activa en los dos sentidos.' },
  { id: 'css-r-keyframes', concept: 'css-animaciones', mode: 'text', question: 'Completa para que una animación se repita sin parar: `animation: girar 1s linear ___;`', answer: 'infinite', explain: '`infinite` = siempre.' },
];
