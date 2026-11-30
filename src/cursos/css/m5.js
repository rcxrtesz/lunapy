// CSS · Módulo 5 · Texto.
// MDN «CSS text styling»: Fundamental text and font styling → Styling lists → Styling links →
// Web fonts → Challenge (community school homepage). Usa unidades (4.1) y pseudoclases (2.1).
import { doc, conPaginas } from './comun.js';

export const CONCEPTS_M5 = {
  'css-tipografia': { name: 'Tipografía: fuentes, peso, interlineado', short: 'Tipografía' },
  'css-listas-enlaces': { name: 'Estilo de listas y enlaces', short: 'Listas y enlaces' },
};

const P_TEXTO = doc('<h1>Cuaderno de viaje</h1>\n<p class="intro">Tres días recorriendo la costa en moto.</p>\n<p>El primer día salimos temprano para evitar el calor. La carretera bordeaba el mar y cada curva descubría una cala nueva. Paramos a comer en un pueblo pequeño donde nos recomendaron el mejor arroz de la zona.</p>');
const P_MENU = doc('<nav>\n  <ul class="menu">\n    <li><a href="#">Inicio</a></li>\n    <li><a href="#">Cursos</a></li>\n    <li><a href="#">Contacto</a></li>\n  </ul>\n</nav>');
const P_COLEGIO = doc('<header>\n  <h1>Escuela de Barrio</h1>\n  <nav>\n    <ul class="menu">\n      <li><a href="#">Inicio</a></li>\n      <li><a href="#">Talleres</a></li>\n      <li><a href="#">Contacto</a></li>\n    </ul>\n  </nav>\n</header>\n<main>\n  <h2>Talleres de otoño</h2>\n  <p>Aprende algo nuevo cada semana con gente de tu barrio.</p>\n  <ul class="talleres">\n    <li>Fotografía con el móvil</li>\n    <li>Cocina de aprovechamiento</li>\n    <li>Programación para principiantes</li>\n  </ul>\n</main>', 'Escuela de Barrio');

// ===================================================================== 5.1
const L_TIPOGRAFIA = {
  id: 'css-tipografia', moduleId: 'css-m5', code: '5.1', title: 'Fuentes y texto', minutes: 30, bonusXp: 25,
  teaser: 'La mayor parte de una web es texto. Una buena tipografía hace que se lea sin esfuerzo; una mala, que se abandone.',
  celebration: 'Ya sabes ajustar la tipografía para que un texto se lea cómodamente.',
  objectives: ['Elegir pila de fuentes y peso', 'Ajustar el interlineado (`line-height`) y el espaciado', 'Transformar y decorar texto', 'Saber cómo se usan fuentes web'],
  prerequisites: ['Módulo 4'],
  steps: [
    {
      id: 'fuente', title: 'Fuente, peso y estilo', concepts: ['css-tipografia'],
      blocks: [
        { type: 'p', text: 'Ya conoces `font-family` y `font-size`. `font-weight` es el grosor: `normal` (400), `bold` (700) o números de 100 a 900. `font-style: italic` pone cursiva.' },
        { type: 'code', run: true, pagina: P_TEXTO, code: 'body {\n  font-family: system-ui, sans-serif;\n}\n\nh1 {\n  font-weight: 800;\n}\n\n.intro {\n  font-style: italic;\n  font-weight: 300;\n}' },
        { type: 'more', summary: 'Fuentes web', items: ['Con `@font-face` (o servicios como Google Fonts) la página descarga una fuente que el ordenador no tiene.', 'Tiene un coste: más descarga y, si el servicio es externo, la web avisa a ese servicio de cada visita. Por eso Moonix guarda sus fuentes en su propio servidor.', 'Siempre con una genérica de respaldo al final de la lista.'] },
      ],
    },
    {
      id: 'lectura', title: 'Texto cómodo de leer', concepts: ['css-tipografia'],
      blocks: [
        { type: 'p', text: '`line-height` es el interlineado: para texto corrido, entre `1.4` y `1.7` (sin unidad: se multiplica por el tamaño de letra). `letter-spacing` separa las letras, `text-transform: uppercase` pasa a mayúsculas y `text-decoration` añade o quita subrayados.' },
        { type: 'code', run: true, pagina: P_TEXTO, code: 'p {\n  line-height: 1.6;\n  max-width: 60ch;\n}\n\nh1 {\n  text-transform: uppercase;\n  letter-spacing: 0.1em;\n}' },
        { type: 'callout', tone: 'tip', title: 'La unidad `ch`', text: '`ch` es el ancho de un carácter «0». `max-width: 60ch` limita las líneas a unos 60 caracteres: la medida cómoda que viste en 4.2.' },
        {
          type: 'check', id: 'css-q-lh', concept: 'css-tipografia', mode: 'text',
          question: 'Un párrafo de `20px` con `line-height: 1.5`. ¿Cuántos píxeles mide cada línea? (solo el número)',
          answer: '30',
          explain: 'Sin unidad, se multiplica por el tamaño de letra: 1,5 × 20 = 30.',
        },
      ],
    },
    { id: 'a1', activity: 'css-tipo-build' },
    { id: 'a2', activity: 'css-tipo-predict' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`font-weight` (100–900), `font-style`.',
    '`line-height` sin unidad (1.4–1.7) y líneas de unos 60–75 caracteres (`max-width` en `ch`).',
    '`letter-spacing`, `text-transform`, `text-decoration`.',
    'Fuentes web con `@font-face`: siempre con genérica de respaldo.',
  ],
};

// ===================================================================== 5.2
const L_LISTAS = {
  id: 'css-listas-enlaces', moduleId: 'css-m5', code: '5.2', title: 'Listas y enlaces', minutes: 30, bonusXp: 25,
  teaser: 'Casi todos los menús de navegación son una lista de enlaces con estilo. Hoy construirás uno.',
  celebration: 'Ya sabes dar estilo a listas y a enlaces en todos sus estados, y construir un menú horizontal.',
  objectives: ['Cambiar o quitar las viñetas de una lista', 'Dar estilo a los estados de un enlace en el orden correcto', 'Convertir una lista de enlaces en un menú horizontal'],
  prerequisites: ['Lección 5.1'],
  steps: [
    {
      id: 'listas', title: 'Viñetas', concepts: ['css-listas-enlaces'],
      blocks: [
        { type: 'p', text: '`list-style-type` cambia la viñeta (`disc`, `circle`, `square`, `decimal`, `none`…). Con `::marker` puedes cambiar su color. Las listas tienen un relleno a la izquierda por defecto, que se quita con `padding-left: 0`.' },
        { type: 'code', run: true, pagina: P_COLEGIO, code: '.talleres {\n  list-style-type: square;\n}\n\n.talleres li::marker {\n  color: #db2777;\n}' },
      ],
    },
    {
      id: 'enlaces', title: 'Los estados de un enlace', concepts: ['css-listas-enlaces'],
      blocks: [
        { type: 'p', text: 'Un enlace tiene varios estados: `:link` (sin visitar), `:visited` (visitado), `:hover` (ratón encima), `:focus` (foco del teclado) y `:active` (mientras se pulsa). Como todos tienen la misma especificidad, el **orden importa**: se escriben en ese orden (truco: *LoVe HAte*).' },
        { type: 'code', run: true, pagina: P_MENU, code: 'a:link {\n  color: #6d28d9;\n}\n\na:visited {\n  color: #9333ea;\n}\n\na:hover,\na:focus {\n  text-decoration: none;\n  background-color: #ede9fe;\n}\n\na:active {\n  color: #db2777;\n}' },
        {
          type: 'check', id: 'css-q-lvha', concept: 'css-listas-enlaces', mode: 'choice',
          question: 'Si escribes `a:hover` **antes** que `a:visited`, ¿qué pasa al pasar el ratón por un enlace visitado?',
          options: [
            { text: 'No cambia de color: `a:visited` va después y gana', correct: true },
            { text: 'Funciona igual: el orden no importa', why: 'Tienen la misma especificidad, así que gana la que va después.' },
            { text: 'Da un error', why: 'CSS no da errores: simplemente gana la última regla.' },
          ],
        },
      ],
    },
    {
      id: 'menu', title: 'Un menú horizontal', concepts: ['css-listas-enlaces'],
      blocks: [
        { type: 'p', text: 'Receta clásica: quitar viñetas y relleno a la lista, poner los `li` en línea y convertir los enlaces en botones con `inline-block` y relleno (en el módulo 6 lo harás aún mejor con Flexbox).' },
        { type: 'code', run: true, pagina: P_MENU, code: '.menu {\n  list-style: none;\n  padding-left: 0;\n}\n\n.menu li {\n  display: inline;\n}\n\n.menu a {\n  display: inline-block;\n  padding: 0.5rem 1rem;\n  text-decoration: none;\n  color: #4c1d95;\n}\n\n.menu a:hover,\n.menu a:focus {\n  background-color: #ede9fe;\n}' },
        { type: 'trace', pagina: P_MENU, code: '.menu {\n  list-style: none;\n  padding-left: 0;\n}\n\n.menu li {\n  display: inline;\n}\n\n.menu a {\n  display: inline-block;\n  padding: 0.5rem 1rem;\n}' },
      ],
    },
    { id: 'a1', activity: 'css-enl-fix' },
    { id: 'a2', activity: 'css-menu-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`list-style-type` (o `list-style: none`) y `::marker` para las viñetas.',
    'Estados de un enlace en orden: `:link`, `:visited`, `:hover`, `:focus`, `:active`.',
    'Menú horizontal: lista sin viñetas ni relleno, `li` en línea, enlaces `inline-block` con relleno.',
  ],
};

export const LESSONS_M5 = [L_TIPOGRAFIA, L_LISTAS];

// ===================================================================== actividades
const T = 'Texto';

export const ACTIVITIES_M5 = conPaginas({
  'css-tipo-build': {
    id: 'css-tipo-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'El cuaderno de viaje', difficulty: 2, xp: 25, concepts: ['css-tipografia'],
    statement: 'Mejora la lectura del cuaderno:\n\n- página con letra `Georgia, serif`;\n- el título en mayúsculas, con `letter-spacing: 0.05em` y peso `700`;\n- la entradilla (`.intro`) en cursiva y de `1.25rem`;\n- los párrafos con interlineado `1.6` y líneas de como mucho `65ch`.',
    pagina: P_TEXTO,
    starter: '',
    spec: {
      dom: [
        { label: 'Letra Georgia', selector: 'body', style: { 'font-family': 'Georgia, serif' }, msg: 'La letra de `body`: `Georgia, serif`.' },
        { label: 'Título en mayúsculas', selector: 'h1', style: { 'text-transform': 'uppercase', 'font-weight': '700' }, msg: 'El `h1` en mayúsculas (`text-transform`) y peso `700`.' },
        { label: 'Espaciado del título', selector: 'h1', style: { 'letter-spacing': '1.6px' }, msg: 'El `h1` con `letter-spacing: 0.05em`.' },
        { label: 'Entradilla', selector: '.intro', style: { 'font-style': 'italic', 'font-size': '20px' }, msg: '`.intro` en cursiva y de `1.25rem`.' },
        { label: 'Interlineado', selector: 'p:not(.intro)', style: { 'line-height': '25.6px' }, msg: 'Los párrafos con `line-height: 1.6`.' },
        { label: 'Líneas cortas', selector: 'p:not(.intro)', style: { 'max-width': '65ch' }, msg: 'Limita las líneas con `max-width: 65ch`.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Cuatro reglas: `body`, `h1`, `.intro` y `p`.' },
      { level: 'Razonamiento', text: 'Ojo con la cascada: `.intro` también es un `p`; si le pones otro tamaño, que no lo pise la regla `p`.' },
      { level: 'Pseudocódigo', text: 'body { letra }\nh1 { mayúsculas; espaciado; peso }\np { interlineado; max-width }\n.intro { cursiva; tamaño }', pre: true },
      { level: 'Ayuda técnica', text: '`text-transform: uppercase; letter-spacing: 0.05em; font-weight: 700;`' },
    ],
    solution: { code: 'body {\n  font-family: Georgia, serif;\n}\n\nh1 {\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  font-weight: 700;\n}\n\np {\n  line-height: 1.6;\n  max-width: 65ch;\n}\n\n.intro {\n  font-style: italic;\n  font-size: 1.25rem;\n}', explanation: 'Interlineado generoso y líneas cortas hacen el texto cómodo; la entradilla se distingue por estilo y tamaño.' },
  },
  'css-enl-fix': {
    id: 'css-enl-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: T,
    title: 'El hover que no funciona', difficulty: 3, xp: 25, concepts: ['css-listas-enlaces', 'css-cascada'],
    statement: 'Al pasar el ratón por un enlace **ya visitado**, no se pone rosa. Las reglas están bien escritas, pero en un orden que hace perder a `:hover`. Reordénalas (sin cambiar ningún selector ni valor).',
    pagina: P_MENU,
    starter: 'a:hover {\n  color: deeppink;\n}\n\na:link {\n  color: #6d28d9;\n}\n\na:visited {\n  color: #9333ea;\n}',
    spec: {
      dom: [
        { label: 'Reglas de enlace presentes', regla: { selector: 'a:hover', prop: 'color', valor: 'deeppink' }, msg: 'No cambies la regla `a:hover`.' },
      ],
      must: [{ re: 'a:link[\\s\\S]*a:visited[\\s\\S]*a:hover', msg: 'Ordénalas como *LoVe HAte*: `:link`, `:visited` y después `:hover`.', title: 'Orden LVHA', category: 'logica' }],
    },
    hints: [
      { level: 'Orientación', text: 'Las tres reglas tienen la misma especificidad. ¿Qué decide entonces cuál gana?' },
      { level: 'Razonamiento', text: 'Un enlace visitado bajo el ratón cumple `:visited` **y** `:hover`: gana la que va después.' },
      { level: 'Pseudocódigo', text: 'a:link\na:visited\na:hover', pre: true },
      { level: 'Ayuda técnica', text: 'Mueve la regla `a:hover` al final.' },
    ],
    solution: { code: 'a:link {\n  color: #6d28d9;\n}\n\na:visited {\n  color: #9333ea;\n}\n\na:hover {\n  color: deeppink;\n}', explanation: 'Con la misma especificidad gana la última: `:hover` tiene que ir después de `:link` y `:visited`.' },
  },
  'css-menu-build': {
    id: 'css-menu-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'El menú horizontal', difficulty: 3, xp: 30, concepts: ['css-listas-enlaces'],
    statement: 'Convierte la lista en un menú horizontal:\n\n- sin viñetas ni relleno a la izquierda;\n- los elementos uno al lado del otro;\n- los enlaces como botones (`inline-block`) con relleno `0.5rem 1rem`, sin subrayado y de color `#4c1d95`;\n- al pasar el ratón o con el teclado, fondo `#ede9fe`.',
    pagina: P_MENU,
    starter: '',
    spec: {
      dom: [
        { label: 'Sin viñetas', selector: '.menu li', style: { 'list-style-type': 'none' }, msg: 'Quita las viñetas: `list-style: none` en `.menu`.' },
        { label: 'Sin relleno', selector: '.menu', style: { 'padding-left': '0px' }, msg: 'Quita el relleno de la lista: `padding-left: 0`.' },
        { label: 'En horizontal', selector: '.menu li', style: { display: 'inline' }, msg: 'Pon los `li` en línea: `display: inline` (o `inline-block`).' },
        { label: 'Enlaces como botones', selector: '.menu a', style: { display: 'inline-block', 'padding-top': '8px', 'padding-left': '16px' }, msg: 'Enlaces `inline-block` con `padding: 0.5rem 1rem`.' },
        { label: 'Sin subrayado y de color', selector: '.menu a', style: { 'text-decoration-line': 'none', color: '#4c1d95' }, msg: 'Enlaces sin subrayado y de color `#4c1d95`.' },
        { label: 'hover', regla: { selector: ['.menu a:hover', 'a:hover', 'nav a:hover', '.menu li a:hover'], prop: 'background-color' }, msg: 'Falta el fondo al pasar el ratón.' },
        { label: 'focus', regla: { selector: ['.menu a:focus', 'a:focus', 'nav a:focus', '.menu li a:focus'], prop: 'background-color' }, msg: 'Falta el mismo estilo con el teclado (`:focus`).' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Sigue la receta de la lección: lista, elementos, enlaces y estados.' },
      { level: 'Razonamiento', text: 'Si `display: inline` no te convence, prueba `inline-block` en los `li`… y compara.' },
      { level: 'Pseudocódigo', text: '.menu { sin viñetas; sin relleno }\n.menu li { en línea }\n.menu a { inline-block; relleno; sin subrayado; color }\n.menu a:hover, .menu a:focus { fondo }', pre: true },
      { level: 'Ayuda técnica', text: '`list-style: none;` quita las viñetas de todos los `li` (se hereda).' },
    ],
    solution: { code: '.menu {\n  list-style: none;\n  padding-left: 0;\n}\n\n.menu li {\n  display: inline;\n}\n\n.menu a {\n  display: inline-block;\n  padding: 0.5rem 1rem;\n  text-decoration: none;\n  color: #4c1d95;\n}\n\n.menu a:hover,\n.menu a:focus {\n  background-color: #ede9fe;\n}', explanation: 'La receta clásica del menú: lista sin estilo, elementos en línea y enlaces convertidos en botones.' },
  },
  'css-reto-colegio': {
    id: 'css-reto-colegio', type: 'code', variant: 'build', kindLabel: 'Reto del módulo', topic: T,
    title: 'La portada de la escuela', difficulty: 3, xp: 50, concepts: ['css-tipografia', 'css-listas-enlaces', 'css-decoracion'],
    unlock: { any: ['css-tipo-build', 'css-menu-build', 'css-enl-fix'], count: 2, text: 'Supera al menos 2 actividades del módulo 5' },
    statement: 'Dale estilo a la portada de la escuela:\n\n- texto general en `system-ui, sans-serif` con interlineado `1.5`;\n- la cabecera con fondo `#1e3a8a`, texto blanco y relleno de `1rem`;\n- el título en mayúsculas con `letter-spacing: 0.08em`;\n- el menú horizontal (sin viñetas ni relleno), con enlaces blancos, sin subrayado, con relleno `0.25rem 0.75rem` y subrayados al pasar el ratón o con el teclado;\n- la lista de talleres con viñetas cuadradas de color `#f59e0b`.',
    pagina: P_COLEGIO,
    starter: '',
    spec: {
      dom: [
        { label: 'Letra e interlineado', selector: 'main p', style: { 'font-family': 'system-ui, sans-serif', 'line-height': '24px' }, msg: 'En `body`: `font-family: system-ui, sans-serif` y `line-height: 1.5`.' },
        { label: 'Cabecera', selector: 'header', style: { 'background-color': '#1e3a8a', color: 'white', 'padding-top': '16px' }, msg: 'El `header`: fondo `#1e3a8a`, texto blanco y relleno `1rem`.' },
        { label: 'Título', selector: 'h1', style: { 'text-transform': 'uppercase', 'letter-spacing': '2.56px' }, msg: 'El `h1` en mayúsculas con `letter-spacing: 0.08em`.' },
        { label: 'Menú sin viñetas', selector: '.menu li', style: { 'list-style-type': 'none' }, msg: 'El menú sin viñetas.' },
        { label: 'Menú sin relleno', selector: '.menu', style: { 'padding-left': '0px' }, msg: 'El menú sin relleno a la izquierda.' },
        { label: 'Menú horizontal', selector: '.menu li', style: { display: 'inline' }, msg: 'Los `li` del menú en línea.' },
        { label: 'Enlaces del menú', selector: '.menu a', style: { color: 'white', 'text-decoration-line': 'none', 'padding-left': '12px' }, msg: 'Enlaces blancos, sin subrayado y con `padding: 0.25rem 0.75rem`.' },
        { label: 'Subrayado al pasar el ratón', regla: { selector: ['.menu a:hover', 'nav a:hover', 'a:hover', '.menu li a:hover', 'header a:hover'], prop: 'text-decoration-line' }, msg: 'Al pasar el ratón, `text-decoration: underline`.' },
        { label: 'Y con el teclado', regla: { selector: ['.menu a:focus', 'nav a:focus', 'a:focus', '.menu li a:focus', 'header a:focus'], prop: 'text-decoration-line' }, msg: 'Lo mismo con `:focus`.' },
        { label: 'Viñetas cuadradas', selector: '.talleres li', style: { 'list-style-type': 'square' }, msg: 'Viñetas cuadradas: `list-style-type: square`.' },
        { label: 'Color de las viñetas', pseudo: '::marker', selector: '.talleres li', style: { color: '#f59e0b' }, msg: 'Viñetas de color `#f59e0b` con `::marker`.' },
      ],
      sinAvisos: true,
    },
    hints: [
      { level: 'Orientación', text: 'Ve por zonas: general (body), cabecera, menú y lista de talleres.' },
      { level: 'Razonamiento', text: 'El texto blanco del `header` lo heredan el título… pero no los enlaces, que tienen su color propio.' },
      { level: 'Pseudocódigo', text: 'body · header · h1 · .menu · .menu li · .menu a · .menu a:hover, .menu a:focus · .talleres · .talleres li::marker', pre: true },
      { level: 'Ayuda técnica', text: 'Reutiliza tu menú horizontal de la actividad anterior y cambia los colores.' },
    ],
    solution: { code: 'body {\n  font-family: system-ui, sans-serif;\n  line-height: 1.5;\n}\n\nheader {\n  background-color: #1e3a8a;\n  color: white;\n  padding: 1rem;\n}\n\nh1 {\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n}\n\n.menu {\n  list-style: none;\n  padding-left: 0;\n}\n\n.menu li {\n  display: inline;\n}\n\n.menu a {\n  color: white;\n  text-decoration: none;\n  padding: 0.25rem 0.75rem;\n}\n\n.menu a:hover,\n.menu a:focus {\n  text-decoration: underline;\n}\n\n.talleres {\n  list-style-type: square;\n}\n\n.talleres li::marker {\n  color: #f59e0b;\n}', explanation: 'Tipografía en `body`, cabecera con contraste, menú horizontal accesible y viñetas con color.' },
  },
  'css-tipo-predict': {
    id: 'css-tipo-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: T,
    title: 'El interlineado', difficulty: 2, xp: 10, concepts: ['css-tipografia'],
    prompt: '¿Cuánto mide cada línea del párrafo `.intro` (su interlineado)?',
    pagina: P_TEXTO,
    code: 'body {\n  font-size: 16px;\n  line-height: 1.5;\n}\n\n.intro {\n  font-size: 20px;\n}',
    options: [
      { text: '30px', correct: true },
      { text: '24px', concept: 'css-tipografia', why: 'Un `line-height` **sin unidad** se hereda como multiplicador: se aplica al tamaño de letra de cada elemento (20 × 1,5).' },
      { text: '1.5px', concept: 'css-tipografia', why: 'Sin unidad no son píxeles: es «1,5 veces el tamaño de la letra».' },
    ],
    explain: ['`line-height: 1.5` sin unidad = 1,5 veces la letra del propio elemento.', '20px × 1,5 = 30px. Por eso se recomienda escribirlo sin unidad.'],
  },
});

export const REVIEW_M5 = [
  { id: 'css-r-lh', concept: 'css-tipografia', mode: 'choice', question: '¿Qué interlineado conviene para texto corrido?', options: [{ text: 'Entre 1.4 y 1.7', correct: true }, { text: '1', explain: '' }, { text: '3' }], explain: 'Ni apretado ni separado.' },
  { id: 'css-r-lvha', concept: 'css-listas-enlaces', mode: 'choice', question: '¿Cuál es el orden correcto?', options: [{ text: ':link, :visited, :hover, :active', correct: true }, { text: ':hover, :link, :visited, :active' }], explain: 'LoVe HAte.' },
  { id: 'css-r-vinetas', concept: 'css-listas-enlaces', mode: 'text', question: 'Completa para quitar las viñetas: `list-style: ___`', answer: 'none', explain: '`list-style: none`.' },
];
