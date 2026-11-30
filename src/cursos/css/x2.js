// CSS · Ampliación 2 · Componentes y arquitectura.
// MDN: CSS container queries · Subgrid · @layer (cascade layers) · :is() y :where().
// web.dev Learn CSS: Container queries, Cascade layers. Son las herramientas para escribir CSS
// de «componentes»: piezas que se adaptan al hueco donde las pones y no se pelean entre ellas.
import { doc, conPaginas } from './comun.js';

export const CONCEPTS_X2 = {
  'css-amp-container': { name: 'Container queries', short: 'Container queries' },
  'css-amp-subgrid': { name: 'Subgrid', short: 'Subgrid' },
  'css-amp-capas': { name: 'Capas de cascada (@layer), :is() y :where()', short: 'Capas' },
};

const TARJETA = (titulo) => `<article class="tarjeta">\n      <img src="img/kuromi_luna.png" alt="Kuromi y la luna">\n      <div class="texto">\n        <h2>${titulo}</h2>\n        <p>La misma tarjeta, en dos huecos de distinto ancho.</p>\n      </div>\n    </article>`;
const P_HUECOS = doc(`<div class="pagina">\n  <aside class="lateral">\n    ${TARJETA('En el lateral')}\n  </aside>\n  <main class="principal">\n    ${TARJETA('En el contenido')}\n  </main>\n</div>`);
const BASE_HUECOS = '.pagina {\n  display: flex;\n  gap: 1rem;\n}\n\n.lateral {\n  flex: 0 0 240px;\n}\n\n.principal {\n  flex: 1;\n}\n\n.tarjeta img {\n  width: 100%;\n  max-width: 160px;\n  aspect-ratio: 1;\n  object-fit: cover;\n}\n\n';
const P_SUB = doc('<div class="tarjetas">\n  <article class="tarjeta">\n    <h2>Rutas</h2>\n    <p>Carreteras de montaña.</p>\n    <a href="#">Ver</a>\n  </article>\n  <article class="tarjeta">\n    <h2>Talleres de mecánica básica para principiantes</h2>\n    <p>Aprende a cuidar tu moto.</p>\n    <a href="#">Ver</a>\n  </article>\n  <article class="tarjeta">\n    <h2>Quedadas</h2>\n    <p>Cada sábado, con desayuno incluido y mucha charla.</p>\n    <a href="#">Ver</a>\n  </article>\n</div>');
const P_CAPAS = doc('<nav id="menu">\n  <a href="#" class="enlace">Inicio</a>\n  <a href="#" class="enlace activo">Rutas</a>\n</nav>');

// ===================================================================== A2.1
const L_CONTAINER = {
  id: 'css-amp-container', moduleId: 'css-x2', code: 'A2.1', title: 'Container queries', minutes: 40, bonusXp: 35,
  teaser: 'Las media queries preguntan por la pantalla. Pero una tarjeta no sabe si está en una barra lateral estrecha o en el centro de la página. Las container queries preguntan por el hueco donde está.',
  celebration: 'Ya sabes hacer componentes que se adaptan al espacio que les dan, estén donde estén.',
  objectives: ['Convertir un elemento en contenedor de consulta con `container-type`', 'Escribir `@container (min-width: …)`', 'Usar unidades de contenedor (`cqi`)', 'Elegir entre media query y container query'],
  prerequisites: ['Curso de CSS completo'],
  steps: [
    {
      id: 'problema', title: 'Dos huecos, una tarjeta', concepts: ['css-amp-container'],
      blocks: [
        { type: 'p', text: 'Con `@media (min-width: 700px)`, la tarjeta del lateral también se pondría en fila, aunque su hueco mida 240px. La solución: declarar los huecos como **contenedores** (`container-type: inline-size`, es decir, «se puede preguntar por mi ancho») y preguntar con `@container`.' },
        { type: 'code', run: true, pagina: P_HUECOS, code: BASE_HUECOS + '.lateral,\n.principal {\n  container-type: inline-size;\n}\n\n.tarjeta {\n  padding: 1rem;\n  border: 1px solid #c4b5fd;\n  border-radius: 12px;\n}\n\n/* Solo si el HUECO de la tarjeta mide 400px o más */\n@container (min-width: 400px) {\n  .tarjeta {\n    display: flex;\n    gap: 1rem;\n    align-items: center;\n  }\n}' },
        { type: 'p', text: 'La misma regla: en el contenido (ancho) la tarjeta va en fila, y en el lateral (estrecho), en columna. Pulsa **📱 Móvil**: en una pantalla estrecha, el contenido también es estrecho y su tarjeta pasa a columna.' },
        {
          type: 'check', id: 'css-q-container', concept: 'css-amp-container', mode: 'choice',
          question: '¿Por qué se pone `container-type` en `.lateral` y `.principal`, y no en `.tarjeta`?',
          options: [
            { text: 'Porque `@container` pregunta por el contenedor antepasado, y la tarjeta quiere saber el ancho de su hueco', correct: true },
            { text: 'Porque `container-type` no funciona en `article`', why: 'Funciona en cualquier caja; el motivo es a quién se pregunta.' },
            { text: 'Da igual dónde se ponga', why: 'Un elemento no puede consultarse a sí mismo: se consulta su contenedor más cercano.' },
          ],
        },
      ],
    },
    {
      id: 'unidades', title: 'Nombres y unidades de contenedor', concepts: ['css-amp-container'],
      blocks: [
        { type: 'p', text: 'Si hay contenedores anidados, puedes ponerles nombre (`container-name: tarjeta`) y preguntar por uno concreto: `@container tarjeta (min-width: 400px)`. Y existen unidades relativas al contenedor, como `vw` pero de su hueco: `cqi` es el 1 % del ancho del contenedor. Con `clamp()` dan tipografía que se adapta al componente.' },
        { type: 'code', code: '.principal {\n  container: contenido / inline-size;  /* atajo: nombre / tipo */\n}\n\n.tarjeta h2 {\n  font-size: clamp(1rem, 6cqi, 1.75rem);\n}' },
        { type: 'callout', tone: 'tip', title: '¿Media o container query?', text: 'Para la **maquetación de la página** (cuántas columnas, dónde va el menú), media queries. Para **componentes** que pueden aparecer en sitios distintos (tarjetas, widgets), container queries.' },
      ],
    },
    { id: 'a1', activity: 'css-amp-container-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`container-type: inline-size` en el hueco; `@container (min-width: …)` en el componente.',
    'Un elemento consulta a su contenedor antepasado más cercano (o al que nombres).',
    '`cqi`: 1 % del ancho del contenedor.',
    'Media queries para la página; container queries para los componentes.',
  ],
};

// ===================================================================== A2.2
const L_SUBGRID = {
  id: 'css-amp-subgrid', moduleId: 'css-x2', code: 'A2.2', title: 'Subgrid: alinear por dentro', minutes: 30, bonusXp: 30,
  teaser: 'Tres tarjetas en fila, con títulos de distinta longitud: los párrafos empiezan cada uno a una altura. Subgrid hace que las piezas de dentro compartan las filas de la rejilla de fuera.',
  celebration: 'Ya sabes alinear el interior de varias tarjetas entre sí con subgrid.',
  objectives: ['Hacer que un elemento ocupe varias filas de la rejilla', 'Heredar esas filas con `grid-template-rows: subgrid`', 'Saber cuándo merece la pena'],
  prerequisites: ['Lección A2.1'],
  steps: [
    {
      id: 'subgrid', title: 'Filas compartidas', concepts: ['css-amp-subgrid'],
      blocks: [
        { type: 'p', text: 'Cada tarjeta tiene tres piezas (título, texto y enlace). La idea: que cada tarjeta **ocupe tres filas** de la rejilla de fuera (`grid-row: span 3`) y que, en lugar de inventarse sus propias filas, **use esas** (`grid-template-rows: subgrid`). Así, la fila de los títulos mide lo que el título más largo, en todas las tarjetas.' },
        { type: 'code', run: true, pagina: P_SUB, code: '.tarjetas {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 1rem;\n}\n\n.tarjeta {\n  display: grid;\n  grid-row: span 3;\n  grid-template-rows: subgrid;\n  gap: 0.5rem;\n  padding: 1rem;\n  border: 1px solid #c4b5fd;\n  border-radius: 12px;\n}\n\n.tarjeta h2 {\n  margin: 0;\n  font-size: 1.1rem;\n}\n\n.tarjeta p {\n  margin: 0;\n}' },
        { type: 'p', text: 'Fíjate: los tres párrafos empiezan a la misma altura y los tres enlaces también. Quita `grid-template-rows: subgrid` y verás cómo se desalinean.' },
        {
          type: 'check', id: 'css-q-subgrid', concept: 'css-amp-subgrid', mode: 'choice',
          question: '¿Qué pasa si quitas `grid-row: span 3` pero dejas `grid-template-rows: subgrid`?',
          options: [
            { text: 'La tarjeta ocupa una sola fila de fuera, así que su subgrid tiene una fila y las piezas se amontonan', correct: true },
            { text: 'Nada, sigue igual', why: 'La subrejilla solo tiene las filas que la tarjeta ocupa fuera.' },
            { text: 'La tarjeta desaparece', why: 'Sigue ahí, pero sin las tres filas que necesitan sus piezas.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'css-amp-subgrid-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'El hijo ocupa varias filas de fuera (`grid-row: span 3`)…',
    '…y las usa como propias con `grid-template-rows: subgrid` (también existe para columnas).',
    'Resultado: las piezas de varias tarjetas quedan alineadas entre sí.',
  ],
};

// ===================================================================== A2.3
const L_CAPAS = {
  id: 'css-amp-capas', moduleId: 'css-x2', code: 'A2.3', title: 'Capas de cascada: @layer, :is() y :where()', minutes: 40, bonusXp: 35,
  teaser: 'Un id aquí, un !important allá… y la hoja de estilos se convierte en una guerra de especificidad. Las capas permiten decidir quién gana por el orden de las capas, no por lo largo del selector.',
  celebration: 'Ya sabes ordenar tu CSS en capas y controlar la especificidad con :is() y :where().',
  objectives: ['Declarar el orden de las capas con `@layer`', 'Saber que una capa posterior gana aunque su selector sea más débil', 'Saber que el CSS sin capa gana a cualquier capa', 'Usar `:where()` (especificidad cero) y `:is()`'],
  prerequisites: ['Lección A2.2'],
  steps: [
    {
      id: 'capas', title: '@layer', concepts: ['css-amp-capas'],
      blocks: [
        { type: 'p', text: 'Recuerda la cascada: gana la regla más específica y, si empatan, la última. Con **capas**, antes que la especificidad se mira **en qué capa está** cada regla: las capas declaradas **después ganan**, sea cual sea la especificidad de los selectores. El orden se declara al principio con `@layer reset, base, componentes;`.' },
        { type: 'code', run: true, pagina: P_CAPAS, code: '@layer base, componentes;\n\n@layer base {\n  #menu a {          /* id: muy específico */\n    color: gray;\n  }\n}\n\n@layer componentes {\n  .activo {          /* solo una clase… */\n    color: deeppink; /* …pero su capa va después: ¡gana! */\n  }\n}' },
        { type: 'p', text: 'Sin capas, `#menu a` ganaría siempre a `.activo`. Con capas, la especificidad **solo cuenta dentro de cada capa**.' },
        {
          type: 'more', summary: 'Las reglas de las capas', items: [
            'El orden lo marca la **primera vez** que aparece cada nombre (por eso se declara arriba, en una línea).',
            'El CSS **sin capa** gana a todas las capas: es como una última capa implícita.',
            'Con `!important`, el orden se invierte: un `!important` de una capa **anterior** gana. (Una razón más para no usarlo.)',
          ],
        },
        {
          type: 'check', id: 'css-q-capas', concept: 'css-amp-capas', mode: 'choice',
          question: 'Con `@layer a, b;`, una regla `#x p` en la capa `a` y una regla `p` en la capa `b`, ¿cuál gana?',
          options: [
            { text: 'La de la capa `b`', correct: true },
            { text: 'La de la capa `a`, porque tiene un id', why: 'Entre capas distintas, manda el orden de las capas, no la especificidad.' },
            { text: 'La que esté escrita después en el archivo', why: 'Lo que importa es el orden de las **capas**, declarado en `@layer a, b;`.' },
          ],
        },
      ],
    },
    {
      id: 'where', title: ':is() y :where()', concepts: ['css-amp-capas'],
      blocks: [
        { type: 'p', text: '`:is(h1, h2, h3) a` es un atajo de `h1 a, h2 a, h3 a`. Su especificidad es la del selector **más fuerte** de la lista. `:where()` hace lo mismo, pero su especificidad es **cero**: perfecto para estilos por defecto que cualquier clase pueda sobrescribir sin pelear.' },
        { type: 'code', run: true, pagina: P_CAPAS, code: '/* Especificidad 0: cualquier regla la sobrescribe */\n:where(#menu) a {\n  color: gray;\n  text-decoration: none;\n}\n\n.activo {\n  color: deeppink; /* gana sin necesidad de capas ni !important */\n}' },
        {
          type: 'check', id: 'css-q-where', concept: 'css-amp-capas', mode: 'choice',
          question: '¿Qué especificidad tiene `:is(#menu, .nav) a`?',
          options: [
            { text: 'La de `#menu a` (un id y una etiqueta): `:is()` toma la más alta de su lista', correct: true },
            { text: 'Cero', why: 'Esa es `:where()`. `:is()` toma la especificidad más alta de su lista.' },
            { text: 'La de `.nav a`', why: '`:is()` no mira cuál coincide: toma siempre la más alta de la lista.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'css-amp-capas-predict' },
    { id: 'a2', activity: 'css-amp-capas-fix' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`@layer reset, base, componentes;` declara el orden: las capas posteriores ganan.',
    'La especificidad solo cuenta dentro de una misma capa; el CSS sin capa gana a todas.',
    '`:is()` agrupa con la especificidad más alta de su lista; `:where()`, con especificidad cero.',
  ],
};

export const LESSONS_X2 = [L_CONTAINER, L_SUBGRID, L_CAPAS];

// ===================================================================== actividades
const T = 'Ampliación: componentes';

export const ACTIVITIES_X2 = conPaginas({
  'css-amp-container-build': {
    id: 'css-amp-container-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'Una tarjeta, dos huecos', difficulty: 3, xp: 40, concepts: ['css-amp-container'],
    statement: 'La página ya está maquetada (lateral de 240px y contenido). Haz que la tarjeta se adapte a **su hueco**, no a la pantalla:\n\n- el lateral y el contenido son contenedores de consulta por ancho;\n- la tarjeta: relleno `1rem` y borde `1px solid #c4b5fd`;\n- con `@container (min-width: 400px)`: imagen y texto en fila (Flexbox), con `1rem` de separación.\n\nNo uses media queries.',
    pagina: P_HUECOS,
    starter: BASE_HUECOS,
    spec: {
      dom: [
        { label: 'Contenedores', selector: '.lateral, .principal', style: { 'container-type': 'inline-size' }, msg: '`container-type: inline-size` en `.lateral` y `.principal`.' },
        { label: 'En el contenido: en fila', selector: '.principal .tarjeta > *', enFila: true, msg: 'En el contenido (ancho), imagen y texto en fila: `@container (min-width: 400px) { .tarjeta { display: flex; } }`.' },
        { label: 'En el lateral: en columna', selector: '.lateral .tarjeta > *', enColumna: true, msg: 'En el lateral (240px), la tarjeta debe seguir en columna. ¿Has usado `@media` en lugar de `@container`?' },
        { label: 'Separación', selector: '.principal .tarjeta', style: { 'column-gap': '16px' }, msg: '`gap: 1rem` dentro del `@container`.' },
        { label: 'Tarjeta con relleno y borde', selector: '.tarjeta', style: { 'padding-top': '16px', 'border-top-color': '#c4b5fd' }, msg: 'La tarjeta: `padding: 1rem` y `border: 1px solid #c4b5fd`.' },
      ],
      domMovil: [
        { label: 'Móvil: el contenido también en columna', selector: '.principal .tarjeta > *', enColumna: true, msg: 'En el móvil, el hueco del contenido mide menos de 400px: la tarjeta debe ir en columna.' },
      ],
      must: [{ re: '@container\\s*\\(\\s*min-width\\s*:\\s*400px\\s*\\)', msg: 'Usa `@container (min-width: 400px)`.', title: 'Pregunta al contenedor', category: 'comprension' }],
    },
    hints: [
      { level: 'Orientación', text: 'Tres reglas: los contenedores, la tarjeta y el `@container`.' },
      { level: 'Razonamiento', text: 'La tarjeta pregunta por el ancho de su antepasado contenedor: el lateral o el contenido.' },
      { level: 'Pseudocódigo', text: '.lateral, .principal { container-type: inline-size }\n.tarjeta { relleno; borde }\n@container (min-width: 400px) { .tarjeta { flex; gap } }', pre: true },
      { level: 'Ayuda técnica', text: 'Es el primer ejemplo de la lección.' },
    ],
    solution: { code: BASE_HUECOS + '.lateral,\n.principal {\n  container-type: inline-size;\n}\n\n.tarjeta {\n  padding: 1rem;\n  border: 1px solid #c4b5fd;\n}\n\n@container (min-width: 400px) {\n  .tarjeta {\n    display: flex;\n    gap: 1rem;\n  }\n}', explanation: 'La tarjeta mira el ancho de su hueco: en el contenido se pone en fila y en el lateral, no.' },
    wrongs: [{ code: BASE_HUECOS + '.tarjeta {\n  padding: 1rem;\n  border: 1px solid #c4b5fd;\n}\n\n@media (min-width: 400px) {\n  .tarjeta {\n    display: flex;\n    gap: 1rem;\n  }\n}', category: 'logica' }],
  },
  'css-amp-subgrid-build': {
    id: 'css-amp-subgrid-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'Tarjetas alineadas por dentro', difficulty: 3, xp: 40, concepts: ['css-amp-subgrid', 'css-grid'],
    statement: 'Coloca las tarjetas en una rejilla de **3 columnas** iguales con `1rem` de separación y haz que sus piezas queden alineadas entre tarjetas: los párrafos deben **empezar a la misma altura** y los enlaces también.\n\n- cada tarjeta ocupa **3 filas** de la rejilla y usa esas filas con `subgrid`;\n- títulos y párrafos sin margen; tarjetas con relleno `1rem` y borde `1px solid #c4b5fd`.',
    pagina: P_SUB,
    starter: '',
    spec: {
      dom: [
        { label: 'Tres columnas', selector: '.tarjetas', columnas: 3, msg: '`.tarjetas`: `display: grid; grid-template-columns: repeat(3, 1fr);`.' },
        { label: 'Tarjetas en fila', selector: '.tarjeta', enFila: true, msg: 'Las tres tarjetas en la misma fila.' },
        { label: 'Párrafos alineados', selector: '.tarjeta p', alineados: 'top', msg: 'Los párrafos deben empezar a la misma altura: cada tarjeta, `grid-row: span 3` y `grid-template-rows: subgrid`.' },
        { label: 'Enlaces alineados', selector: '.tarjeta a', alineados: 'top', msg: 'Los enlaces deben empezar a la misma altura.' },
        { label: 'Sin márgenes', selector: '.tarjeta h2, .tarjeta p', style: { 'margin-top': '0px' }, msg: 'Quita los márgenes de títulos y párrafos.' },
        { label: 'Tarjetas con relleno y borde', selector: '.tarjeta', style: { 'padding-top': '16px', 'border-top-color': '#c4b5fd' }, msg: 'Las tarjetas: `padding: 1rem` y `border: 1px solid #c4b5fd`.' },
      ],
      must: [{ re: 'subgrid', msg: 'Usa `grid-template-rows: subgrid` en las tarjetas.', title: 'Usa subgrid', category: 'comprension' }],
    },
    hints: [
      { level: 'Orientación', text: 'Dos rejillas: la de fuera (`.tarjetas`) y la de cada tarjeta, que hereda las filas.' },
      { level: 'Razonamiento', text: 'Cada tarjeta tiene tres piezas: necesita tres filas de fuera.' },
      { level: 'Pseudocódigo', text: '.tarjetas { grid; 3 columnas; gap }\n.tarjeta { grid; span 3 filas; filas subgrid; relleno; borde }\n.tarjeta h2, .tarjeta p { margin 0 }', pre: true },
      { level: 'Ayuda técnica', text: 'Es el ejemplo de la lección.' },
    ],
    solution: { code: '.tarjetas {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 1rem;\n}\n\n.tarjeta {\n  display: grid;\n  grid-row: span 3;\n  grid-template-rows: subgrid;\n  padding: 1rem;\n  border: 1px solid #c4b5fd;\n}\n\n.tarjeta h2,\n.tarjeta p {\n  margin: 0;\n}', explanation: 'Las tarjetas comparten las filas de la rejilla de fuera: cada fila mide lo que su pieza más alta.' },
    wrongs: [{ code: '.tarjetas {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 1rem;\n}\n\n.tarjeta {\n  display: grid;\n  padding: 1rem;\n  border: 1px solid #c4b5fd;\n}\n\n.tarjeta h2,\n.tarjeta p {\n  margin: 0;\n}', category: 'logica' }],
  },
  'css-amp-capas-predict': {
    id: 'css-amp-capas-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: T,
    title: '¿Quién gana?', difficulty: 3, xp: 15, concepts: ['css-amp-capas'],
    prompt: '¿De qué color se ve el enlace «Rutas» (que tiene las clases `enlace` y `activo`)?',
    pagina: P_CAPAS,
    code: '@layer base, componentes;\n\n.activo {\n  color: orange;\n}\n\n@layer componentes {\n  .enlace.activo {\n    color: deeppink;\n  }\n}\n\n@layer base {\n  #menu a {\n    color: gray;\n  }\n}',
    options: [
      { text: 'Naranja', correct: true },
      { text: 'Rosa', concept: 'css-amp-capas', why: '`.activo` no está en ninguna capa, y el CSS sin capa gana a todas las capas.' },
      { text: 'Gris', concept: 'css-amp-capas', why: '`base` es la primera capa: pierde contra `componentes` y contra el CSS sin capa, aunque tenga un id.' },
    ],
    explain: ['Capas en orden: base < componentes < (sin capa).', '`.activo` está fuera de las capas: gana, aunque su selector sea el más débil.'],
  },
  'css-amp-capas-fix': {
    id: 'css-amp-capas-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: T,
    title: 'Fin de la guerra de especificidad', difficulty: 3, xp: 40, concepts: ['css-amp-capas'],
    statement: 'El enlace activo debería ser rosa, pero `#menu a` le gana, y alguien ha intentado arreglarlo con `!important`. Quita el `!important` y organiza el CSS en dos capas, `base` y `componentes` (declaradas en ese orden en la primera línea), para que `.activo` gane **por estar en una capa posterior**.',
    pagina: P_CAPAS,
    starter: '#menu a {\n  color: gray;\n  text-decoration: none;\n}\n\n.activo {\n  color: deeppink !important;\n}',
    spec: {
      dom: [
        { label: 'Activo en rosa', selector: '#menu .activo', style: { color: 'deeppink' }, msg: 'El enlace activo debe verse rosa: mete `#menu a` en la capa `base` y `.activo` en `componentes`.' },
        { label: 'Los demás, grises', selector: '#menu a:not(.activo)', style: { color: 'gray', 'text-decoration-line': 'none' }, msg: 'Los demás enlaces siguen grises y sin subrayado.' },
      ],
      must: [
        { re: '^\\s*@layer\\s+base\\s*,\\s*componentes\\s*;', msg: 'Declara el orden en la primera línea: `@layer base, componentes;`.', title: 'Declara las capas', category: 'comprension' },
        { re: '^(?![\\s\\S]*!important)', msg: 'Quita el `!important`: con capas ya no hace falta.', title: 'Sin !important', category: 'comprension' },
        { re: '@layer\\s+componentes\\s*\\{[^}]*\\.activo', msg: 'Pon `.activo` dentro de `@layer componentes { … }`.', title: 'Cada regla en su capa', category: 'comprension' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Tres cambios: declarar las capas, repartir las reglas y quitar el `!important`.' },
      { level: 'Razonamiento', text: 'Entre capas, gana la posterior, aunque su selector sea más débil.' },
      { level: 'Pseudocódigo', text: '@layer base, componentes;\n@layer base { #menu a { … } }\n@layer componentes { .activo { … } }', pre: true },
      { level: 'Ayuda técnica', text: 'Mira el primer ejemplo de la lección.' },
    ],
    solution: { code: '@layer base, componentes;\n\n@layer base {\n  #menu a {\n    color: gray;\n    text-decoration: none;\n  }\n}\n\n@layer componentes {\n  .activo {\n    color: deeppink;\n  }\n}', explanation: 'La especificidad ya no decide entre capas: el orden de las capas sí. Adiós al `!important`.' },
    wrongs: [{ code: '@layer base, componentes;\n\n@layer componentes {\n  #menu a {\n    color: gray;\n    text-decoration: none;\n  }\n}\n\n@layer base {\n  .activo {\n    color: deeppink;\n  }\n}', category: 'logica' }],
  },
  'css-reto-componentes': {
    id: 'css-reto-componentes', type: 'code', variant: 'build', kindLabel: 'Reto de ampliación', topic: T,
    title: 'Un componente a prueba de todo', difficulty: 3, xp: 80, concepts: ['css-amp-container', 'css-amp-capas', 'css-variables'],
    unlock: { any: ['css-amp-container-build', 'css-amp-subgrid-build', 'css-amp-capas-fix'], count: 2, text: 'Supera al menos 2 actividades de esta ampliación' },
    statement: 'Escribe el CSS de la tarjeta como un componente profesional:\n\n- primera línea: `@layer base, componentes;`;\n- en `base`: la maquetación de la página que ya tienes en el editor (lateral de 240px y contenido);\n- en `componentes`: los huecos como contenedores; la tarjeta con relleno `1rem`, borde `1px solid var(--borde)` y `--borde: #c4b5fd` declarado **en la propia tarjeta**; con `@container (min-width: 400px)`, imagen y texto en fila con `1rem` de separación;\n- **fuera de las capas**: `.tarjeta h2 { color: #6b21a8; }`.',
    pagina: P_HUECOS,
    starter: BASE_HUECOS,
    spec: {
      dom: [
        { label: 'Contenedores', selector: '.lateral, .principal', style: { 'container-type': 'inline-size' }, msg: 'Los huecos: `container-type: inline-size`.' },
        { label: 'En el contenido: en fila', selector: '.principal .tarjeta > *', enFila: true, msg: 'En el contenido, imagen y texto en fila con `@container (min-width: 400px)`.' },
        { label: 'En el lateral: en columna', selector: '.lateral .tarjeta > *', enColumna: true, msg: 'En el lateral, la tarjeta sigue en columna.' },
        { label: 'Borde desde la variable', selector: '.tarjeta', style: { 'border-top-color': '#c4b5fd', 'padding-top': '16px' }, msg: 'La tarjeta: `--borde: #c4b5fd`, `border: 1px solid var(--borde)` y `padding: 1rem`.' },
        { label: 'Variable en la tarjeta', regla: { selector: '.tarjeta', prop: '--borde' }, msg: 'Declara `--borde` dentro de `.tarjeta`.' },
        { label: 'Títulos morados', selector: '.tarjeta h2', style: { color: '#6b21a8' }, msg: '`.tarjeta h2 { color: #6b21a8; }`, fuera de las capas.' },
      ],
      must: [
        { re: '^\\s*@layer\\s+base\\s*,\\s*componentes\\s*;', msg: 'La primera línea: `@layer base, componentes;`.', title: 'Declara las capas', category: 'comprension' },
        { re: '@layer\\s+componentes\\s*\\{[\\s\\S]*@container\\s*\\(\\s*min-width\\s*:\\s*400px\\s*\\)', msg: 'El `@container` va dentro de `@layer componentes`.', title: 'Cada cosa en su capa', category: 'comprension' },
        { re: '@layer\\s+base\\s*\\{[\\s\\S]*\\.pagina', msg: 'La maquetación de la página (`.pagina`, `.lateral`, `.principal`) va dentro de `@layer base`.', title: 'Cada cosa en su capa', category: 'comprension' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Mueve lo que ya hay a `@layer base { … }` y escribe el componente en `@layer componentes { … }`.' },
      { level: 'Razonamiento', text: '`@container` se puede escribir dentro de una capa, como cualquier regla.' },
      { level: 'Pseudocódigo', text: '@layer base, componentes;\n@layer base { lo que ya hay }\n@layer componentes {\n  .lateral, .principal { container-type }\n  .tarjeta { --borde; borde; relleno }\n  @container (min-width: 400px) { .tarjeta { flex; gap } }\n}\n.tarjeta h2 { color }', pre: true },
      { level: 'Ayuda técnica', text: 'Reúne «Una tarjeta, dos huecos» y «Fin de la guerra de especificidad».' },
    ],
    solution: { code: '@layer base, componentes;\n\n@layer base {\n  .pagina {\n    display: flex;\n    gap: 1rem;\n  }\n\n  .lateral {\n    flex: 0 0 240px;\n  }\n\n  .principal {\n    flex: 1;\n  }\n\n  .tarjeta img {\n    width: 100%;\n    max-width: 160px;\n    aspect-ratio: 1;\n    object-fit: cover;\n  }\n}\n\n@layer componentes {\n  .lateral,\n  .principal {\n    container-type: inline-size;\n  }\n\n  .tarjeta {\n    --borde: #c4b5fd;\n    padding: 1rem;\n    border: 1px solid var(--borde);\n  }\n\n  @container (min-width: 400px) {\n    .tarjeta {\n      display: flex;\n      gap: 1rem;\n    }\n  }\n}\n\n.tarjeta h2 {\n  color: #6b21a8;\n}', explanation: 'Capas para el orden, container queries para adaptarse al hueco y una variable propia del componente.' },
  },
});

export const REVIEW_X2 = [
  { id: 'css-r-container', concept: 'css-amp-container', mode: 'text', question: 'Completa para poder preguntar por el ancho de un hueco: `container-type: ___;`', answer: 'inline-size', explain: 'Después, `@container (min-width: …)`.' },
  { id: 'css-r-cqi', concept: 'css-amp-container', mode: 'choice', question: '`10cqi` es…', options: [{ text: 'el 10 % del ancho del contenedor', correct: true }, { text: 'el 10 % del ancho de la pantalla' }], explain: 'Para la pantalla sería `10vw`.' },
  { id: 'css-r-subgrid', concept: 'css-amp-subgrid', mode: 'text', question: 'Completa para que una tarjeta use las filas de la rejilla de fuera: `grid-template-rows: ___;`', answer: 'subgrid', explain: 'Y la tarjeta debe ocupar esas filas con `grid-row: span N`.' },
  { id: 'css-r-layer', concept: 'css-amp-capas', mode: 'choice', question: 'Entre dos capas distintas, ¿qué decide quién gana?', options: [{ text: 'El orden de las capas', correct: true }, { text: 'La especificidad' }], explain: 'La especificidad solo cuenta dentro de una capa.' },
  { id: 'css-r-where', concept: 'css-amp-capas', mode: 'choice', question: '¿Qué especificidad tiene `:where(.a, #b)`?', options: [{ text: 'Cero', correct: true }, { text: 'La de `#b`' }], explain: '`:where()` siempre vale cero; `:is()` toma la más alta.' },
];
