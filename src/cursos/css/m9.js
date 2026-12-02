// CSS · Módulo 8 · Patrones de maquetación (id interno css-m9: se añadió después).
// MDN: Grid template areas · Common layout recipes («Holy grail», «Sticky footers», «Card»,
// «Media objects», «Center an element») · object-fit · aspect-ratio. web.dev Learn CSS:
// Layout, Grid. Con Flexbox y Grid aprendidos, aquí se practican las piezas que aparecen en
// casi todas las webs.
import { doc, conPaginas } from './comun.js';

export const CONCEPTS_M9 = {
  'css-areas': { name: 'Grid con áreas con nombre', short: 'Áreas' },
  'css-patrones': { name: 'Patrones de maquetación habituales', short: 'Patrones' },
  'css-imagenes': { name: 'Imágenes: object-fit y aspect-ratio', short: 'Imágenes' },
};

const P_PAGINA = doc('<header class="cabecera">Moto Club</header>\n<nav class="lateral">\n  <a href="#">Rutas</a>\n  <a href="#">Socios</a>\n</nav>\n<main class="principal">\n  <h1>Próximas rutas</h1>\n  <p>Cada sábado salimos a las 9:00.</p>\n</main>\n<footer class="pie">© 2026 Moto Club</footer>', 'Moto Club');
const P_CORTA = doc('<header class="cabecera">Moto Club</header>\n<main class="principal">\n  <p>Página con poco contenido.</p>\n</main>\n<footer class="pie">© 2026 Moto Club</footer>', 'Moto Club');
const P_TARJETAS = doc('<div class="tarjetas">\n  <article class="tarjeta">\n    <h2>Rutas</h2>\n    <p>Las mejores carreteras de montaña, con paradas para comer.</p>\n    <a class="boton" href="#">Ver rutas</a>\n  </article>\n  <article class="tarjeta">\n    <h2>Talleres</h2>\n    <p>Mecánica básica.</p>\n    <a class="boton" href="#">Apuntarme</a>\n  </article>\n  <article class="tarjeta">\n    <h2>Quedadas</h2>\n    <p>Cada sábado, en la puerta del parque.</p>\n    <a class="boton" href="#">Calendario</a>\n  </article>\n</div>');
const P_FICHA = doc('<article class="ficha">\n  <img class="foto" src="img/kuromi_motera.png" alt="Kuromi con su moto">\n  <div class="texto">\n    <h2>Kuromi</h2>\n    <p>Socia desde 2024. Le encantan las rutas de curvas y madrugar los sábados.</p>\n  </div>\n</article>');
const P_GALERIA = doc('<div class="galeria">\n  <img src="img/kuromi_motera.png" alt="Kuromi motera">\n  <img src="img/kuromi_vespa.png" alt="Kuromi en Vespa">\n  <img src="img/kuromi_luna.png" alt="Kuromi y la luna">\n  <img src="img/kuromi_kawasaki.png" alt="Kuromi en su Kawasaki">\n</div>');
const P_CENTRO = doc('<div class="escena">\n  <p class="mensaje">¡Centrado!</p>\n</div>');

// ===================================================================== 8.1
const L_AREAS = {
  id: 'css-areas', moduleId: 'css-m9', code: '8.1', title: 'Grid con áreas: el esqueleto de la página', minutes: 35, bonusXp: 30,
  teaser: 'Cabecera arriba, menú a un lado, contenido en el centro y pie abajo. Con Grid puedes «dibujar» esa forma con palabras.',
  celebration: 'Ya sabes maquetar una página entera con áreas de Grid y reorganizarla para el móvil cambiando un solo dibujo.',
  objectives: ['Poner nombre a las zonas con `grid-area`', 'Dibujar la rejilla con `grid-template-areas`', 'Cambiar el dibujo en una media query'],
  prerequisites: ['Módulos 1–7'],
  steps: [
    {
      id: 'dibujar', title: 'Dibujar la página', concepts: ['css-areas'],
      blocks: [
        { type: 'p', text: 'Primero, cada zona recibe un **nombre** con `grid-area` (el que quieras). Después, en el contenedor, `grid-template-areas` **dibuja** la rejilla: cada texto entre comillas es una **fila**, y cada palabra, una **celda**. Si repites un nombre, esa zona ocupa varias celdas.' },
        { type: 'code', run: true, pagina: P_PAGINA, code: 'body {\n  display: grid;\n  grid-template-columns: 150px 1fr;\n  grid-template-areas:\n    "cabecera cabecera"\n    "lateral  principal"\n    "pie      pie";\n  gap: 0.5rem;\n  margin: 0;\n}\n\n.cabecera { grid-area: cabecera; }\n.lateral { grid-area: lateral; }\n.principal { grid-area: principal; }\n.pie { grid-area: pie; }\n\n.cabecera, .lateral, .principal, .pie {\n  padding: 1rem;\n  background-color: #ede9fe;\n}' },
        { type: 'p', text: 'Lee el dibujo como un mapa: la cabecera ocupa las dos columnas de arriba, debajo el lateral y el contenido, y el pie, toda la fila de abajo. Los espacios de más dentro de las comillas solo sirven para que se lea bien.' },
        {
          type: 'check', id: 'css-q-areas', concept: 'css-areas', mode: 'choice',
          question: 'Con `"a a b"` como única fila, ¿qué pasa?',
          options: [
            { text: 'Hay 3 columnas: `a` ocupa las dos primeras y `b` la tercera', correct: true },
            { text: 'Hay 3 filas', why: 'Cada texto entre comillas es una fila; las palabras de dentro son las columnas.' },
            { text: 'Es un error porque `a` se repite', why: 'Repetir un nombre es justo la forma de que ocupe varias celdas.' },
          ],
        },
        { type: 'callout', tone: 'warn', title: 'Las áreas deben ser rectángulos', text: 'Un nombre repetido tiene que formar un rectángulo: `"a b" "b a"` no vale y el navegador ignora todo el dibujo. Un punto (`.`) deja una celda vacía.' },
      ],
    },
    {
      id: 'movil', title: 'Otro dibujo para el móvil', concepts: ['css-areas', 'css-adaptable'],
      blocks: [
        { type: 'p', text: 'Lo mejor de las áreas: para el móvil solo hay que **cambiar el dibujo**. Primero el móvil (una columna) y, a partir de cierto ancho, el dibujo con lateral.' },
        { type: 'code', run: true, pagina: P_PAGINA, code: 'body {\n  display: grid;\n  grid-template-areas:\n    "cabecera"\n    "lateral"\n    "principal"\n    "pie";\n  gap: 0.5rem;\n  margin: 0;\n}\n\n@media (min-width: 700px) {\n  body {\n    grid-template-columns: 150px 1fr;\n    grid-template-areas:\n      "cabecera cabecera"\n      "lateral  principal"\n      "pie      pie";\n  }\n}\n\n.cabecera { grid-area: cabecera; }\n.lateral { grid-area: lateral; }\n.principal { grid-area: principal; }\n.pie { grid-area: pie; }\n\n.cabecera, .lateral, .principal, .pie {\n  padding: 1rem;\n  background-color: #ede9fe;\n}' },
        { type: 'p', text: 'Usa el botón **📱 Móvil** para ver las dos versiones. Las reglas `grid-area` no cambian: solo el dibujo.' },
      ],
    },
    { id: 'a1', activity: 'css-areas-complete' },
    { id: 'a2', activity: 'css-areas-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`grid-area: nombre` pone nombre a una zona.',
    '`grid-template-areas`: cada texto entre comillas es una fila; cada palabra, una celda.',
    'Repetir un nombre lo extiende; las áreas deben ser rectángulos; `.` es una celda vacía.',
    'Para el móvil, basta con cambiar el dibujo en una media query.',
  ],
};

// ===================================================================== 8.2
const L_PATRONES = {
  id: 'css-patrones', moduleId: 'css-m9', code: '8.2', title: 'Patrones que verás en todas las webs', minutes: 40, bonusXp: 30,
  teaser: 'Centrar algo, que el pie se quede abajo aunque haya poco texto, que los botones de las tarjetas queden alineados… Son problemas de siempre, y tienen soluciones de pocas líneas.',
  celebration: 'Ya tienes un recetario de patrones: centrar, pie abajo, tarjetas iguales y menús que se adaptan.',
  objectives: ['Centrar en los dos ejes', 'Dejar el pie abajo en páginas cortas', 'Igualar tarjetas y alinear sus botones', 'Hacer menús que bajan de línea si no caben'],
  prerequisites: ['Lección 8.1'],
  steps: [
    {
      id: 'centrar', title: 'Centrar (por fin)', concepts: ['css-patrones'],
      blocks: [
        { type: 'p', text: 'Centrar en horizontal **y** en vertical fue durante años una broma entre quienes hacían webs. Hoy son dos líneas: un contenedor `grid` con `place-items: center` (o `flex` con `justify-content` y `align-items` a `center`). El contenedor necesita **altura** para que se note el centrado vertical.' },
        { type: 'code', run: true, pagina: P_CENTRO, code: '.escena {\n  display: grid;\n  place-items: center;\n  min-height: 300px;\n  background-color: #1f1235;\n}\n\n.mensaje {\n  padding: 1rem 2rem;\n  border-radius: 12px;\n  background-color: #f5f3ff;\n}' },
        {
          type: 'check', id: 'css-q-centrar', concept: 'css-patrones', mode: 'choice',
          question: 'Pones `display: grid; place-items: center;` en un contenedor **sin altura**. ¿Qué ves?',
          options: [
            { text: 'Centrado en horizontal, pero no se nota en vertical: el contenedor mide lo mismo que su contenido', correct: true },
            { text: 'Centrado en la mitad de la ventana', why: 'Se centra dentro del **contenedor**, no de la ventana.' },
            { text: 'Nada cambia', why: 'En horizontal sí se centra: el contenedor ocupa todo el ancho.' },
          ],
        },
      ],
    },
    {
      id: 'pie', title: 'El pie, siempre abajo', concepts: ['css-patrones'],
      blocks: [
        { type: 'p', text: 'En una página con poco contenido, el pie sube y se queda a media pantalla. La receta: que el `body` mida **al menos toda la ventana** (`min-height: 100vh`, o mejor `100dvh`, que en el móvil descuenta las barras del navegador) y que el contenido principal **se estire**: con Grid, filas `auto 1fr auto`.' },
        { type: 'code', run: true, pagina: P_CORTA, code: 'body {\n  display: grid;\n  grid-template-rows: auto 1fr auto;\n  min-height: 100vh;\n  margin: 0;\n}\n\n.cabecera, .pie {\n  padding: 1rem;\n  background-color: #4c1d95;\n  color: white;\n}\n\n.principal {\n  padding: 1rem;\n}' },
        { type: 'p', text: '`auto` = lo que mida la cabecera; `1fr` = **todo lo que sobra** para el contenido; `auto` = lo que mida el pie. Ojo al `margin: 0`: con el margen de 8px del `body`, la página mediría 100vh + 16px y aparecería una barra de desplazamiento.' },
      ],
    },
    {
      id: 'tarjetas', title: 'Tarjetas iguales, botones alineados', concepts: ['css-patrones', 'css-flex'],
      blocks: [
        { type: 'p', text: 'En una fila de tarjetas con textos de distinta longitud, Grid (o Flexbox) ya las hace **igual de altas**. Pero los botones quedan a distintas alturas. Solución: cada tarjeta es un contenedor flex en **columna**, y el botón lleva `margin-top: auto`, que se come todo el espacio libre de encima y lo empuja al fondo.' },
        { type: 'code', run: true, pagina: P_TARJETAS, code: '.tarjetas {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 1rem;\n}\n\n.tarjeta {\n  display: flex;\n  flex-direction: column;\n  padding: 1rem;\n  border: 1px solid #c4b5fd;\n  border-radius: 12px;\n}\n\n.boton {\n  margin-top: auto;\n  padding: 0.5rem;\n  text-align: center;\n  background-color: #7c3aed;\n  color: white;\n}' },
        { type: 'p', text: 'Borra `margin-top: auto` y ejecuta: los botones se quedan pegados a su texto, cada uno a una altura.' },
      ],
    },
    {
      id: 'menu', title: 'Menús que se adaptan solos', concepts: ['css-patrones', 'css-flex'],
      blocks: [
        { type: 'p', text: 'Un menú en fila con `flex-wrap: wrap` y `gap` baja a una segunda línea cuando no cabe, en lugar de salirse de la pantalla. Y la rejilla `repeat(auto-fit, minmax(200px, 1fr))` que ya conoces pone tantas tarjetas por fila como quepan. Dos patrones que funcionan en el móvil **sin media queries**.' },
        { type: 'code', run: true, pagina: doc('<nav class="menu">\n  <a href="#">Inicio</a>\n  <a href="#">Rutas de montaña</a>\n  <a href="#">Talleres</a>\n  <a href="#">Socios</a>\n  <a href="#">Contacto</a>\n</nav>'), code: '.menu {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.5rem 1rem;\n}\n\n.menu a {\n  padding: 0.25rem 0.75rem;\n  border-radius: 999px;\n  background-color: #ede9fe;\n}' },
      ],
    },
    { id: 'a1', activity: 'css-pat-predict' },
    { id: 'a2', activity: 'css-pat-pie' },
    { id: 'a3', activity: 'css-pat-tarjetas' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Centrar: `display: grid; place-items: center;` (con altura en el contenedor).',
    'Pie abajo: `body { min-height: 100vh; display: grid; grid-template-rows: auto 1fr auto; margin: 0 }`.',
    'Botones alineados: tarjeta flex en columna y `margin-top: auto` en el botón.',
    'Menús y rejillas que se adaptan solos: `flex-wrap: wrap` y `auto-fit` + `minmax()`.',
  ],
};

// ===================================================================== 8.3
const L_IMAGENES = {
  id: 'css-imagenes', moduleId: 'css-m9', code: '8.3', title: 'Imágenes que encajan', minutes: 30, bonusXp: 25,
  teaser: 'Fotos verticales, horizontales, cuadradas… y una galería donde todas deben medir lo mismo sin deformarse. Para eso están object-fit y aspect-ratio.',
  celebration: 'Ya sabes encajar cualquier imagen en cualquier caja sin deformarla.',
  objectives: ['Fijar la proporción de una caja con `aspect-ratio`', 'Recortar sin deformar con `object-fit: cover`', 'Elegir qué parte se ve con `object-position`'],
  prerequisites: ['Lección 8.2'],
  steps: [
    {
      id: 'deformar', title: 'El problema: imágenes deformadas', concepts: ['css-imagenes'],
      blocks: [
        { type: 'p', text: 'Si a una imagen le das ancho **y** alto que no respetan su proporción, se **estira**. `object-fit` decide cómo se coloca la imagen dentro de su caja: `fill` (estira, el valor por defecto), `contain` (cabe entera, dejando huecos) o `cover` (llena la caja **recortando** lo que sobra).' },
        { type: 'code', run: true, pagina: P_GALERIA, code: '.galeria {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 0.5rem;\n}\n\n.galeria img {\n  width: 100%;\n  height: 150px;\n  object-fit: cover;\n  border-radius: 8px;\n}' },
        { type: 'p', text: 'Cambia `cover` por `fill` y luego por `contain`, y compara. Con `cover` puedes elegir qué parte se queda con `object-position` (por ejemplo `top`, para no cortar caras).' },
      ],
    },
    {
      id: 'proporcion', title: 'aspect-ratio', concepts: ['css-imagenes'],
      blocks: [
        { type: 'p', text: 'En lugar de una altura fija, `aspect-ratio` fija la **proporción**: `aspect-ratio: 1` (cuadrado), `16 / 9` (vídeo), `4 / 3`. El alto se calcula solo a partir del ancho, así que la caja se adapta a cualquier pantalla.' },
        { type: 'code', run: true, pagina: P_GALERIA, code: '.galeria {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));\n  gap: 0.5rem;\n}\n\n.galeria img {\n  width: 100%;\n  aspect-ratio: 1;\n  object-fit: cover;\n  object-position: top;\n  border-radius: 50%;\n}' },
        {
          type: 'check', id: 'css-q-aspect', concept: 'css-imagenes', mode: 'text',
          question: 'Una caja de `320px` de ancho tiene `aspect-ratio: 16 / 9`. ¿Cuántos píxeles mide de alto? (solo el número)',
          answer: '180',
          explain: '320 × 9 / 16 = 180.',
        },
        {
          type: 'check', id: 'css-q-cover', concept: 'css-imagenes', mode: 'choice',
          question: 'Quieres fotos de perfil redondas y sin deformar, venga la foto que venga. ¿Qué combinación usas?',
          options: [
            { text: '`aspect-ratio: 1; object-fit: cover; border-radius: 50%;`', correct: true },
            { text: '`width: 100px; height: 100px; border-radius: 50%;`', why: 'Si la foto no es cuadrada, se deformará: falta `object-fit: cover`.' },
            { text: '`object-fit: contain; border-radius: 50%;`', why: '`contain` deja huecos: la foto no llenaría el círculo.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'css-img-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Ancho y alto que no respetan la proporción deforman la imagen.',
    '`object-fit: cover` llena la caja recortando; `contain` la mete entera.',
    '`object-position` elige qué parte se ve.',
    '`aspect-ratio` fija la proporción y calcula el alto solo.',
  ],
};

export const LESSONS_M9 = [L_AREAS, L_PATRONES, L_IMAGENES];

// ===================================================================== actividades
const T = 'Patrones de maquetación';
const CAJAS = '.cabecera, .lateral, .principal, .pie {\n  padding: 1rem;\n  background-color: #ede9fe;\n}\n\n';

export const ACTIVITIES_M9 = conPaginas({
  'css-areas-complete': {
    id: 'css-areas-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: T,
    title: 'Completa el dibujo', difficulty: 2, xp: 20, concepts: ['css-areas'],
    statement: 'Completa el dibujo de la rejilla: la cabecera arriba ocupando las dos columnas, el lateral y el contenido en medio, y el pie abajo ocupando las dos columnas.',
    pagina: P_PAGINA,
    starter: CAJAS + 'body {\n  display: grid;\n  grid-template-columns: 150px 1fr;\n  grid-template-areas:\n    "___ ___"\n    "lateral principal"\n    "___ ___";\n  margin: 0;\n}\n\n.cabecera { grid-area: cabecera; }\n.lateral { grid-area: lateral; }\n.principal { grid-area: principal; }\n.pie { grid-area: pie; }',
    spec: {
      blanks: true,
      dom: [
        { label: 'Cabecera a todo el ancho', selector: '.cabecera', ancho: 800, msg: 'La cabecera debe ocupar las dos columnas: `"cabecera cabecera"`.' },
        { label: 'Lateral y contenido en fila', selector: '.lateral, .principal', enFila: true, msg: 'El lateral y el contenido, uno al lado del otro.' },
        { label: 'Pie a todo el ancho', selector: '.pie', ancho: 800, msg: 'El pie debe ocupar las dos columnas: `"pie pie"`.' },
        { label: 'Orden de arriba abajo', selector: '.cabecera, .principal, .pie', enColumna: true, msg: 'Cabecera arriba, contenido en medio y pie abajo.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Cada fila tiene dos palabras, una por columna.' },
      { level: 'Razonamiento', text: 'Para que una zona ocupe las dos columnas, su nombre se repite.' },
      { level: 'Pseudocódigo', text: '"cabecera cabecera"\n"lateral principal"\n"pie pie"', pre: true },
      { level: 'Ayuda técnica', text: 'Usa los nombres de las reglas `grid-area`: `cabecera` y `pie`.' },
    ],
    solution: { code: CAJAS + 'body {\n  display: grid;\n  grid-template-columns: 150px 1fr;\n  grid-template-areas:\n    "cabecera cabecera"\n    "lateral principal"\n    "pie pie";\n  margin: 0;\n}\n\n.cabecera { grid-area: cabecera; }\n.lateral { grid-area: lateral; }\n.principal { grid-area: principal; }\n.pie { grid-area: pie; }', explanation: 'Repitiendo el nombre, la cabecera y el pie ocupan las dos columnas.' },
    wrongs: [{ code: CAJAS + 'body {\n  display: grid;\n  grid-template-columns: 150px 1fr;\n  grid-template-areas:\n    "cabecera ."\n    "lateral principal"\n    "pie .";\n  margin: 0;\n}\n\n.cabecera { grid-area: cabecera; }\n.lateral { grid-area: lateral; }\n.principal { grid-area: principal; }\n.pie { grid-area: pie; }', category: 'logica' }],
  },
  'css-areas-build': {
    id: 'css-areas-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'El esqueleto adaptable', difficulty: 3, xp: 35, concepts: ['css-areas', 'css-adaptable'],
    statement: 'Maqueta la página con áreas, **primero para el móvil**:\n\n- pon nombre a las cuatro zonas con `grid-area` (`cabecera`, `lateral`, `principal`, `pie`);\n- en el móvil, todo en **una columna** en ese orden;\n- a partir de `700px`, el lateral (de `200px`) a la **derecha** del contenido, con cabecera y pie a todo el ancho;\n- `body` sin margen y `1rem` de separación entre zonas.',
    pagina: P_PAGINA,
    starter: CAJAS,
    spec: {
      dom: [
        { label: 'Ordenador: contenido y lateral a la misma altura', selector: '.principal, .lateral', alineados: 'top', msg: 'A 800px, el contenido y el lateral deben ir en la misma fila (el contenido primero).' },
        { label: 'Lateral de 200px', selector: '.lateral', ancho: 200, msg: 'El lateral mide 200px: `grid-template-columns: 1fr 200px`.' },
        { label: 'Cabecera y pie a todo el ancho', selector: '.cabecera, .pie', ancho: 800, msg: 'Cabecera y pie ocupan las dos columnas (y el `body` no tiene margen).' },
        { label: 'Separación', selector: 'body', style: { 'row-gap': '16px' }, msg: '`gap: 1rem` en el `body`.' },
      ],
      domMovil: [
        { label: 'Móvil: una columna', selector: '.cabecera, .lateral, .principal, .pie', enColumna: true, msg: 'En el móvil, las cuatro zonas una debajo de otra, en el orden cabecera, lateral, principal y pie.' },
      ],
      must: [
        { re: 'grid-template-areas', msg: 'Dibuja la rejilla con `grid-template-areas`.', title: 'Usa áreas', category: 'comprension' },
        { re: '@media\\s*\\(\\s*min-width\\s*:\\s*700px\\s*\\)', msg: 'Usa `@media (min-width: 700px)` para el dibujo de pantallas grandes.', title: 'Primero el móvil', category: 'comprension' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Las reglas `grid-area` no cambian; el dibujo, sí: uno fuera de la media query y otro dentro.' },
      { level: 'Razonamiento', text: 'Si el lateral va a la derecha, en la fila del medio el nombre `principal` va primero.' },
      { level: 'Pseudocódigo', text: 'body { grid; áreas en 1 columna; gap; margin 0 }\n@media (min-width: 700px) {\n  body { columnas 1fr 200px; áreas en 2 columnas }\n}\n.cabecera { grid-area }  …', pre: true },
      { level: 'Ayuda técnica', text: 'Fila del medio en pantallas grandes: `"principal lateral"`.' },
    ],
    solution: { code: CAJAS + 'body {\n  display: grid;\n  grid-template-areas:\n    "cabecera"\n    "lateral"\n    "principal"\n    "pie";\n  gap: 1rem;\n  margin: 0;\n}\n\n@media (min-width: 700px) {\n  body {\n    grid-template-columns: 1fr 200px;\n    grid-template-areas:\n      "cabecera cabecera"\n      "principal lateral"\n      "pie pie";\n  }\n}\n\n.cabecera { grid-area: cabecera; }\n.lateral { grid-area: lateral; }\n.principal { grid-area: principal; }\n.pie { grid-area: pie; }', explanation: 'Un dibujo para el móvil y otro para pantallas grandes: el HTML y las reglas de cada zona no cambian.' },
    wrongs: [{ code: CAJAS + 'body {\n  display: grid;\n  grid-template-columns: 1fr 200px;\n  grid-template-areas:\n    "cabecera cabecera"\n    "principal lateral"\n    "pie pie";\n  gap: 1rem;\n  margin: 0;\n}\n\n.cabecera { grid-area: cabecera; }\n.lateral { grid-area: lateral; }\n.principal { grid-area: principal; }\n.pie { grid-area: pie; }', category: 'logica' }],
  },
  'css-pat-predict': {
    id: 'css-pat-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: T,
    title: '¿Dónde va el botón?', difficulty: 2, xp: 10, concepts: ['css-patrones'],
    prompt: 'La tarjeta mide 300px de alto y su texto es corto. ¿Dónde queda el botón?',
    pagina: doc('<article class="tarjeta">\n  <h2>Rutas</h2>\n  <a class="boton" href="#">Ver</a>\n</article>'),
    code: '.tarjeta {\n  display: flex;\n  flex-direction: column;\n  height: 300px;\n  border: 1px solid #c4b5fd;\n}\n\n.boton {\n  margin-top: auto;\n}',
    options: [
      { text: 'Abajo del todo de la tarjeta, a la izquierda… estirado a todo el ancho', correct: true },
      { text: 'Justo debajo del título', concept: 'css-patrones', why: '`margin-top: auto` se come todo el espacio libre de encima y empuja el botón al fondo.' },
      { text: 'En el centro de la tarjeta', concept: 'css-patrones', why: 'Para centrarlo haría falta `margin: auto 0` (auto arriba y abajo).' },
    ],
    explain: ['La tarjeta es flex en columna.', '`margin-top: auto` ocupa todo el espacio libre por encima del botón: el botón baja al fondo.', 'Y, como en columna `align-items` vale `stretch`, el enlace se estira a todo el ancho.'],
  },
  'css-pat-pie': {
    id: 'css-pat-pie', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'El pie que no sube', difficulty: 3, xp: 30, concepts: ['css-patrones'],
    statement: 'Esta página tiene poco contenido y el pie se queda a media pantalla. Haz que el pie quede **siempre abajo de la ventana**:\n\n- `body` sin margen, con al menos el alto de la ventana (`100vh`);\n- con Grid y filas `auto 1fr auto`;\n- cabecera y pie con relleno `1rem`, fondo `#4c1d95` y texto blanco.',
    pagina: P_CORTA,
    starter: '',
    spec: {
      dom: [
        { label: 'Pie abajo de la ventana', selector: '.pie', alFondo: true, msg: 'El pie debe acabar justo al final de la ventana: `min-height: 100vh` en el `body`, filas `auto 1fr auto` y `margin: 0`.' },
        { label: 'Sin margen', selector: 'body', style: { 'margin-top': '0px' }, msg: 'Quita el margen del `body` o la página medirá 100vh + 16px.' },
        { label: 'Cabecera arriba', selector: '.cabecera', pegado: 0, msg: 'La cabecera debe empezar arriba del todo.' },
        { label: 'Colores', selector: '.cabecera, .pie', style: { 'background-color': '#4c1d95', color: 'white', 'padding-top': '16px' }, msg: 'Cabecera y pie: fondo `#4c1d95`, texto blanco y relleno `1rem`.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Casi todo pasa en el `body`: altura mínima, Grid y filas.' },
      { level: 'Razonamiento', text: 'La fila del medio (`1fr`) se queda todo lo que sobra: así el pie baja.' },
      { level: 'Pseudocódigo', text: 'body { grid; filas auto 1fr auto; min-height 100vh; margin 0 }\n.cabecera, .pie { relleno; fondo; blanco }', pre: true },
      { level: 'Ayuda técnica', text: 'Es el ejemplo de la lección «El pie, siempre abajo».' },
    ],
    solution: { code: 'body {\n  display: grid;\n  grid-template-rows: auto 1fr auto;\n  min-height: 100vh;\n  margin: 0;\n}\n\n.cabecera,\n.pie {\n  padding: 1rem;\n  background-color: #4c1d95;\n  color: white;\n}', explanation: 'El contenido se estira (`1fr`) para ocupar lo que sobra, y el pie queda abajo.' },
    reference: ['body {\n  display: flex;\n  flex-direction: column;\n  min-height: 100vh;\n  margin: 0;\n}\n\n.principal {\n  flex: 1;\n}\n\n.cabecera,\n.pie {\n  padding: 1rem;\n  background-color: #4c1d95;\n  color: white;\n}'],
    wrongs: [{ code: 'body {\n  display: grid;\n  grid-template-rows: auto 1fr auto;\n  min-height: 100vh;\n}\n\n.cabecera,\n.pie {\n  padding: 1rem;\n  background-color: #4c1d95;\n  color: white;\n}', category: 'logica' }],
  },
  'css-pat-tarjetas': {
    id: 'css-pat-tarjetas', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'Tarjetas con los botones alineados', difficulty: 3, xp: 35, concepts: ['css-patrones', 'css-grid', 'css-flex'],
    statement: 'Coloca las tres tarjetas en una rejilla adaptable con `repeat(auto-fit, minmax(200px, 1fr))` y `1rem` de separación. Cada tarjeta, con relleno `1rem` y borde `1px solid #c4b5fd`. Los tres botones deben quedar **alineados abajo**, aunque los textos sean de distinta longitud.',
    pagina: P_TARJETAS,
    starter: '',
    spec: {
      dom: [
        { label: 'Tarjetas en fila', selector: '.tarjeta', enFila: true, msg: 'A 800px, las tres tarjetas en la misma fila: rejilla con `auto-fit` y `minmax(200px, 1fr)`.' },
        { label: 'Igual de altas', selector: '.tarjeta', alineados: 'bottom', msg: 'Las tarjetas deben acabar a la misma altura (Grid ya lo hace).' },
        { label: 'Botones alineados', selector: '.boton', alineados: 'bottom', msg: 'Los botones deben quedar a la misma altura: tarjeta flex en columna y `margin-top: auto` en el botón.' },
        { label: 'Separación', selector: '.tarjetas', style: { 'column-gap': '16px' }, msg: '`gap: 1rem`.' },
        { label: 'Tarjetas con relleno y borde', selector: '.tarjeta', style: { 'padding-top': '16px', 'border-top-color': '#c4b5fd' }, msg: 'Cada tarjeta: `padding: 1rem` y `border: 1px solid #c4b5fd`.' },
      ],
      domMovil: [
        { label: 'Móvil: una columna', selector: '.tarjeta', enColumna: true, msg: 'En el móvil no caben dos de 200px: `auto-fit` las pone en una columna.' },
      ],
      must: [{ re: 'auto-fit', msg: 'Usa `repeat(auto-fit, minmax(200px, 1fr))` para que la rejilla se adapte sola.', title: 'Rejilla adaptable', category: 'comprension' }],
    },
    hints: [
      { level: 'Orientación', text: 'Tres reglas: la rejilla, la tarjeta (flex en columna) y el botón.' },
      { level: 'Razonamiento', text: 'Dentro de una tarjeta flex en columna, un margen `auto` arriba del botón empuja el botón al fondo.' },
      { level: 'Pseudocódigo', text: '.tarjetas { grid; auto-fit minmax; gap }\n.tarjeta { flex columna; relleno; borde }\n.boton { margin-top: auto }', pre: true },
      { level: 'Ayuda técnica', text: 'Mira el ejemplo «Tarjetas iguales, botones alineados».' },
    ],
    solution: { code: '.tarjetas {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: 1rem;\n}\n\n.tarjeta {\n  display: flex;\n  flex-direction: column;\n  padding: 1rem;\n  border: 1px solid #c4b5fd;\n}\n\n.boton {\n  margin-top: auto;\n}', explanation: 'Grid iguala las alturas; flex en columna con `margin-top: auto` baja los botones.' },
    wrongs: [{ code: '.tarjetas {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: 1rem;\n}\n\n.tarjeta {\n  padding: 1rem;\n  border: 1px solid #c4b5fd;\n}', category: 'logica' }],
  },
  'css-img-build': {
    id: 'css-img-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'La ficha de socia', difficulty: 3, xp: 30, concepts: ['css-imagenes', 'css-flex'],
    statement: 'Maqueta la ficha:\n\n- la foto a la izquierda y el texto a la derecha (Flexbox), con `1rem` de separación y centrados en vertical;\n- la foto, **redonda**, de `120px` de ancho, **cuadrada** con `aspect-ratio` y sin deformarse (`object-fit`), mostrando la parte de **arriba**;\n- que la foto no encoja (`flex-shrink: 0`).',
    pagina: P_FICHA,
    starter: '',
    spec: {
      dom: [
        { label: 'Foto y texto en fila', selector: '.ficha > *', enFila: true, msg: 'La ficha es un contenedor flex: foto y texto en fila.' },
        { label: 'Centrados en vertical', selector: '.ficha', style: { 'align-items': 'center', 'column-gap': '16px' }, msg: '`align-items: center` y `gap: 1rem` en la ficha.' },
        { label: 'Foto de 120×120', selector: '.foto', ancho: 120, alto: 120, msg: 'La foto: `width: 120px` y `aspect-ratio: 1`.' },
        { label: 'Sin deformar', selector: '.foto', style: { 'object-fit': 'cover', 'object-position': '50% 0%' }, msg: '`object-fit: cover` y `object-position: top`.' },
        { label: 'Redonda', selector: '.foto', style: { 'border-top-left-radius': '50%' }, msg: '`border-radius: 50%`.' },
        { label: 'No encoge', selector: '.foto', style: { 'flex-shrink': '0' }, msg: '`flex-shrink: 0` en la foto.' },
      ],
      must: [{ re: 'aspect-ratio', msg: 'Haz la foto cuadrada con `aspect-ratio: 1` en lugar de escribir el alto.', title: 'Usa la proporción', category: 'comprension' }],
    },
    hints: [
      { level: 'Orientación', text: 'Dos reglas: la ficha (flex) y la foto.' },
      { level: 'Razonamiento', text: 'Una foto vertical en una caja cuadrada: `cover` recorta lo que sobra; `top` elige quedarse con la parte de arriba.' },
      { level: 'Pseudocódigo', text: '.ficha { flex; center; gap }\n.foto { 120px; aspect-ratio 1; cover; top; 50%; no encoge }', pre: true },
      { level: 'Ayuda técnica', text: 'Mira el segundo ejemplo de la lección (la galería redonda).' },
    ],
    solution: { code: '.ficha {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n}\n\n.foto {\n  width: 120px;\n  aspect-ratio: 1;\n  object-fit: cover;\n  object-position: top;\n  border-radius: 50%;\n  flex-shrink: 0;\n}', explanation: 'Un «media object»: imagen a un lado y texto al otro, con la imagen recortada sin deformarse.' },
    wrongs: [{ code: '.ficha {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n}\n\n.foto {\n  width: 120px;\n  aspect-ratio: 1;\n  object-position: top;\n  border-radius: 50%;\n  flex-shrink: 0;\n}', category: 'logica' }],
  },
  'css-reto-portal': {
    id: 'css-reto-portal', type: 'code', variant: 'build', kindLabel: 'Reto del módulo', topic: T,
    title: 'La web del club, completa', difficulty: 3, xp: 60, concepts: ['css-areas', 'css-patrones', 'css-imagenes'],
    unlock: { any: ['css-areas-build', 'css-pat-pie', 'css-pat-tarjetas', 'css-img-build'], count: 2, text: 'Supera al menos 2 actividades del módulo 8' },
    statement: 'Maqueta la página del club:\n\n- `body` sin margen, de al menos `100vh`, con áreas: `cabecera` arriba, `principal` en medio y `pie` abajo, con el pie **abajo de la ventana**;\n- las noticias (`.noticias`) en una rejilla `repeat(auto-fit, minmax(200px, 1fr))` con `1rem` de separación;\n- cada noticia, flex en columna con el enlace **alineado abajo**;\n- las fotos de las noticias, a todo el ancho, en proporción `16 / 9` y sin deformar.',
    pagina: doc('<header class="cabecera"><h1>Moto Club</h1></header>\n<main class="principal">\n  <div class="noticias">\n    <article class="noticia">\n      <img src="img/kuromi_motera.png" alt="Kuromi motera">\n      <h2>Ruta del sábado</h2>\n      <p>Salimos a las 9:00 desde el parque, con parada para almorzar.</p>\n      <a href="#">Leer más</a>\n    </article>\n    <article class="noticia">\n      <img src="img/kuromi_vespa.png" alt="Kuromi en Vespa">\n      <h2>Nueva socia</h2>\n      <p>¡Bienvenida!</p>\n      <a href="#">Leer más</a>\n    </article>\n    <article class="noticia">\n      <img src="img/kuromi_kawasaki.png" alt="Kuromi en su Kawasaki">\n      <h2>Taller</h2>\n      <p>Aprende a cambiar el aceite.</p>\n      <a href="#">Leer más</a>\n    </article>\n  </div>\n</main>\n<footer class="pie">© 2026 Moto Club</footer>', 'Moto Club'),
    starter: '',
    spec: {
      dom: [
        { label: 'Áreas con nombre', selector: '.cabecera', style: { 'grid-area': 'cabecera' }, msg: 'Pon nombre a las zonas con `grid-area` (cabecera, principal, pie).' },
        { label: 'Pie abajo', selector: '.pie', alFondo: true, msg: 'El pie debe quedar abajo de la ventana (aunque haya poco contenido): `min-height: 100vh`, la fila del contenido `1fr` y `margin: 0`.' },
        { label: 'Noticias en fila', selector: '.noticia', enFila: true, msg: 'A 800px, las tres noticias en fila: `repeat(auto-fit, minmax(200px, 1fr))`.' },
        { label: 'Separación', selector: '.noticias', style: { 'column-gap': '16px' }, msg: '`gap: 1rem` en `.noticias`.' },
        { label: 'Enlaces alineados abajo', selector: '.noticia a', alineados: 'bottom', msg: 'Los enlaces de las noticias, alineados abajo: noticia flex en columna y `margin-top: auto` en el enlace.' },
        { label: 'Fotos 16/9 sin deformar', selector: '.noticia img', style: { 'aspect-ratio': '16 / 9', 'object-fit': 'cover' }, msg: 'Las fotos: `width: 100%`, `aspect-ratio: 16 / 9` y `object-fit: cover`.' },
      ],
      must: [{ re: 'grid-template-areas', msg: 'Dibuja la página con `grid-template-areas`.', title: 'Usa áreas', category: 'comprension' }],
    },
    hints: [
      { level: 'Orientación', text: 'Tres patrones juntos: esqueleto con áreas y pie abajo, rejilla de tarjetas con botones alineados, e imágenes que encajan.' },
      { level: 'Razonamiento', text: 'Para el pie abajo, la fila del medio del `body` debe ser `1fr`: `grid-template-rows: auto 1fr auto`.' },
      { level: 'Pseudocódigo', text: 'body { grid; áreas; filas auto 1fr auto; min-height 100vh; margin 0 }\n.cabecera/.principal/.pie { grid-area }\n.noticias { grid auto-fit; gap }\n.noticia { flex columna } .noticia a { margin-top auto }\n.noticia img { 100%; 16/9; cover }', pre: true },
      { level: 'Ayuda técnica', text: 'Reúne tus soluciones de «El pie que no sube», «Tarjetas con los botones alineados» y «La ficha de socia».' },
    ],
    solution: { code: 'body {\n  display: grid;\n  grid-template-rows: auto 1fr auto;\n  grid-template-areas:\n    "cabecera"\n    "principal"\n    "pie";\n  min-height: 100vh;\n  margin: 0;\n}\n\n.cabecera { grid-area: cabecera; }\n.principal { grid-area: principal; padding: 1rem; }\n.pie { grid-area: pie; padding: 1rem; }\n\n.noticias {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: 1rem;\n}\n\n.noticia {\n  display: flex;\n  flex-direction: column;\n}\n\n.noticia a {\n  margin-top: auto;\n}\n\n.noticia img {\n  width: 100%;\n  aspect-ratio: 16 / 9;\n  object-fit: cover;\n}', explanation: 'Cada patrón resuelve una parte: áreas y `1fr` para el esqueleto, `auto-fit` y `margin-top: auto` para las noticias, y `aspect-ratio` con `cover` para las fotos.' },
  },
});

export const REVIEW_M9 = [
  { id: 'css-r-areas', concept: 'css-areas', mode: 'choice', question: 'En `grid-template-areas`, cada texto entre comillas es…', options: [{ text: 'una fila', correct: true }, { text: 'una columna' }, { text: 'una zona' }], explain: 'Y cada palabra, una celda.' },
  { id: 'css-r-area-vacia', concept: 'css-areas', mode: 'text', question: '¿Qué carácter deja una celda vacía en `grid-template-areas`?', answer: '.', explain: 'Un punto.' },
  { id: 'css-r-centrar', concept: 'css-patrones', mode: 'text', question: 'Completa para centrar en los dos ejes: `display: grid; place-items: ___;`', answer: 'center', explain: 'Recuerda dar altura al contenedor.' },
  { id: 'css-r-pie', concept: 'css-patrones', mode: 'choice', question: 'Para que el pie quede abajo con Grid, las filas del `body` son…', options: [{ text: '`auto 1fr auto`', correct: true }, { text: '`1fr 1fr 1fr`' }, { text: '`auto auto auto`' }], explain: 'El contenido se queda con lo que sobra.' },
  { id: 'css-r-cover', concept: 'css-imagenes', mode: 'choice', question: '¿Qué valor de `object-fit` llena la caja recortando la imagen?', options: [{ text: '`cover`', correct: true }, { text: '`contain`' }, { text: '`fill`' }], explain: '`contain` deja huecos; `fill` deforma.' },
];
