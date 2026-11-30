// HTML · Módulo 5 · Tablas.
// MDN: HTML table basics → HTML table accessibility → Challenge: planet data table.

export const CONCEPTS_M5 = {
  'html-tablas': { name: 'Tablas: filas, celdas y encabezados', short: 'Tablas' },
  'html-tablas-a11y': { name: 'Tablas accesibles (caption, thead, scope)', short: 'Tablas accesibles' },
};

// ===================================================================== 5.1
const L_TABLAS = {
  id: 'html-tablas', moduleId: 'html-m5', code: '5.1', title: 'Filas, celdas y encabezados', minutes: 30, bonusXp: 25,
  teaser: 'Un horario, una clasificación, una tabla de precios… Cuando los datos tienen filas y columnas, HTML tiene un elemento para ellos.',
  celebration: 'Ya sabes construir tablas fila a fila, con sus encabezados y celdas que ocupan varias columnas o filas.',
  objectives: ['Saber cuándo usar una tabla (y cuándo no)', 'Construir una tabla con `table`, `tr`, `td` y `th`', 'Combinar celdas con `colspan` y `rowspan`'],
  prerequisites: ['Módulos 1–4'],
  steps: [
    {
      id: 'cuando', title: '¿Cuándo es una tabla?', concepts: ['html-tablas'],
      blocks: [
        { type: 'p', text: 'Una tabla sirve para **datos tabulares**: información que se lee cruzando una fila con una columna («¿qué toca el martes a segunda hora?»).' },
        { type: 'callout', tone: 'warn', title: 'Nunca para maquetar', text: 'Hace años se usaban tablas para colocar cosas en la página (menú a la izquierda, contenido a la derecha…). Hoy eso se hace con CSS. Una tabla de maquetación confunde a los lectores de pantalla, que la leen celda a celda como si fueran datos.' },
        {
          type: 'classify', id: 'html-q-tabla', concept: 'html-tablas', labels: ['Tabla', 'No es tabla'],
          okText: 'Sabes cuándo usar una tabla.', failText: 'Pregúntate: ¿se lee cruzando filas y columnas?',
          question: '¿Usarías una tabla?',
          items: [
            { text: 'El horario de clases de la semana', valid: true, why: 'Día × hora: datos tabulares.' },
            { text: 'Colocar el menú a la izquierda del contenido', valid: false, why: 'Eso es maquetación: CSS.' },
            { text: 'La clasificación de una liga', valid: true, why: 'Equipo × puntos, partidos…' },
            { text: 'Una lista de la compra', valid: false, why: 'Es una lista: `<ul>`.' },
          ],
        },
      ],
    },
    {
      id: 'construir', title: 'Fila a fila', concepts: ['html-tablas'],
      blocks: [
        { type: 'p', text: 'Una tabla se escribe **fila a fila**: `<table>` contiene filas `<tr>` (*table row*) y cada fila contiene celdas `<td>` (*table data*). Las celdas de encabezado se escriben con `<th>` (*table header*) y por defecto salen en negrita y centradas.' },
        { type: 'code', run: true, code: '<table>\n  <tr>\n    <th>Día</th>\n    <th>Actividad</th>\n  </tr>\n  <tr>\n    <td>Lunes</td>\n    <td>Natación</td>\n  </tr>\n  <tr>\n    <td>Martes</td>\n    <td>Ajedrez</td>\n  </tr>\n</table>' },
        { type: 'p', text: 'Recórrela paso a paso: fíjate en que el navegador añade por su cuenta un `<tbody>` (lo verás en la lección siguiente).' },
        { type: 'trace', code: '<table>\n  <tr>\n    <th>Día</th>\n    <th>Actividad</th>\n  </tr>\n  <tr>\n    <td>Lunes</td>\n    <td>Natación</td>\n  </tr>\n</table>' },
        { type: 'callout', tone: 'tip', title: 'Sin bordes', text: 'Sin CSS, la tabla no tiene líneas: es normal. Los bordes se ponen con CSS.' },
        {
          type: 'check', id: 'html-q-td', concept: 'html-tablas', mode: 'choice',
          question: 'Una tabla de 3 filas y 4 columnas, ¿cuántos `<tr>` tiene?',
          options: [
            { text: '3', correct: true },
            { text: '4', why: '`<tr>` es una **fila**; las columnas salen de las celdas que hay en cada fila.' },
            { text: '12', why: '12 son las celdas (`td`/`th`), no las filas.' },
          ],
        },
      ],
    },
    {
      id: 'span', title: 'Celdas que ocupan más de una', concepts: ['html-tablas'],
      blocks: [
        { type: 'p', text: '`colspan="2"` hace que una celda ocupe **dos columnas**; `rowspan="2"`, **dos filas**. Las celdas que «tapa» no se escriben.' },
        { type: 'code', run: true, code: '<table>\n  <tr>\n    <th>Hora</th>\n    <th>Lunes</th>\n    <th>Martes</th>\n  </tr>\n  <tr>\n    <td>9:00</td>\n    <td colspan="2">Excursión (dos días)</td>\n  </tr>\n  <tr>\n    <td>10:00</td>\n    <td>Mates</td>\n    <td>Lengua</td>\n  </tr>\n</table>' },
        {
          type: 'check', id: 'html-q-colspan', concept: 'html-tablas', mode: 'choice',
          question: 'En una tabla de 3 columnas, una fila tiene una celda con `colspan="2"`. ¿Cuántas celdas más escribes en esa fila?',
          options: [
            { text: '1', correct: true },
            { text: '2', why: 'La celda con `colspan="2"` ya ocupa dos de las tres columnas: falta una.' },
            { text: '0', why: 'Ocupa dos columnas, no tres.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'html-tab-complete' },
    { id: 'a2', activity: 'html-tab-fix' },
    { id: 'a3', activity: 'html-tab-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Tablas solo para datos que se leen cruzando filas y columnas; nunca para maquetar.',
    '`table` > `tr` (filas) > `td` (celdas) o `th` (encabezados).',
    '`colspan` y `rowspan` combinan celdas; las que tapan no se escriben.',
  ],
};

// ===================================================================== 5.2
const L_TABLAS_A11Y = {
  id: 'html-tablas-a11y', moduleId: 'html-m5', code: '5.2', title: 'Tablas accesibles', minutes: 20, bonusXp: 20,
  teaser: 'Con la vista, una tabla se entiende de un vistazo. Con un lector de pantalla, se recorre celda a celda: hay que darle pistas.',
  celebration: 'Ya sabes hacer tablas que se entienden también sin verlas.',
  objectives: ['Dar un título a la tabla con `caption`', 'Separar cabecera, cuerpo y pie con `thead`, `tbody` y `tfoot`', 'Indicar con `scope` si un encabezado es de fila o de columna'],
  prerequisites: ['Lección 5.1'],
  steps: [
    {
      id: 'caption', title: 'Título y partes de la tabla', concepts: ['html-tablas-a11y'],
      blocks: [
        { type: 'p', text: '`<caption>` es el título de la tabla: va **justo después** de `<table>`. Permite saber de qué trata antes de recorrerla.' },
        { type: 'p', text: '`<thead>`, `<tbody>` y `<tfoot>` agrupan las filas de encabezado, de datos y de totales. Ayudan a entender la estructura (y a darle estilo con CSS).' },
        { type: 'code', run: true, code: '<table>\n  <caption>Gastos del viaje</caption>\n  <thead>\n    <tr>\n      <th scope="col">Concepto</th>\n      <th scope="col">Euros</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <th scope="row">Tren</th>\n      <td>45</td>\n    </tr>\n    <tr>\n      <th scope="row">Hotel</th>\n      <td>120</td>\n    </tr>\n  </tbody>\n  <tfoot>\n    <tr>\n      <th scope="row">Total</th>\n      <td>165</td>\n    </tr>\n  </tfoot>\n</table>' },
      ],
    },
    {
      id: 'scope', title: 'Encabezados de fila y de columna', concepts: ['html-tablas-a11y'],
      blocks: [
        { type: 'p', text: 'Un `<th>` puede encabezar una **columna** («Euros») o una **fila** («Tren»). El atributo `scope="col"` o `scope="row"` lo dice explícitamente. Así, al llegar a la celda «45», el lector de pantalla puede anunciar «Tren, Euros: 45».' },
        {
          type: 'check', id: 'html-q-scope', concept: 'html-tablas-a11y', mode: 'choice',
          question: 'En la tabla de gastos, ¿qué `scope` lleva el `<th>` «Hotel»?',
          options: [
            { text: '`scope="row"`', correct: true },
            { text: '`scope="col"`', why: '«Hotel» encabeza su **fila** (Hotel → 120), no una columna.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'html-taba-build' },
    { id: 'a2', activity: 'html-taba-fix' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`<caption>`, justo después de `<table>`, da título a la tabla.',
    '`thead`, `tbody` y `tfoot` agrupan encabezado, datos y totales.',
    '`scope="col"` / `scope="row"` en cada `<th>` dice qué encabeza.',
  ],
};

export const LESSONS_M5 = [L_TABLAS, L_TABLAS_A11Y];

// ===================================================================== actividades
const T = 'Tablas';

export const ACTIVITIES_M5 = {
  'html-tab-complete': {
    id: 'html-tab-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: T,
    title: 'Precios del cine', difficulty: 1, xp: 15, concepts: ['html-tablas'],
    statement: 'Completa los `___`: la primera fila son **encabezados** y la segunda, **datos** (Entrada · 7 €).',
    starter: '<table>\n  <___>\n    <th>Producto</th>\n    <th>Precio</th>\n  </tr>\n  <tr>\n    <___>Entrada</td>\n    <td>7 €</td>\n  </tr>\n</table>',
    spec: {
      blanks: true,
      dom: [
        { label: 'Dos filas', selector: 'tr', min: 2, max: 2, msg: 'La tabla tiene dos filas `<tr>`.' },
        { label: 'Encabezados en la primera fila', selector: 'tr:first-child th', min: 2, msg: 'La primera fila tiene dos `<th>`.' },
        { label: 'Datos en la segunda', selector: 'tr:nth-child(2) td', min: 2, msg: 'La segunda fila tiene dos `<td>`.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'El primer hueco abre una fila; el segundo, una celda de datos.' },
      { level: 'Razonamiento', text: 'Fíjate en los cierres: `</tr>` y `</td>`.' },
      { level: 'Pseudocódigo', text: 'tr (th, th)\ntr (td, td)', pre: true },
      { level: 'Ayuda técnica', text: '`tr` y `td`.' },
    ],
    solution: { code: '<table>\n  <tr>\n    <th>Producto</th>\n    <th>Precio</th>\n  </tr>\n  <tr>\n    <td>Entrada</td>\n    <td>7 €</td>\n  </tr>\n</table>', explanation: 'Cada fila es un `tr`; los encabezados, `th`, y los datos, `td`.' },
  },
  'html-tab-fix': {
    id: 'html-tab-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: T,
    title: 'La fila descuadrada', difficulty: 2, xp: 20, concepts: ['html-tablas'],
    statement: 'La tabla tiene 3 columnas. En la segunda fila, «Excursión» ocupa los dos días, pero alguien ha escrito **demasiadas celdas** y la fila se sale. Corrígelo para que cada fila ocupe exactamente 3 columnas.',
    starter: '<table>\n  <tr>\n    <th>Hora</th>\n    <th>Lunes</th>\n    <th>Martes</th>\n  </tr>\n  <tr>\n    <td>9:00</td>\n    <td colspan="2">Excursión</td>\n    <td>Excursión</td>\n  </tr>\n</table>',
    spec: {
      dom: [
        { label: 'Celda con colspan="2"', selector: 'td[colspan="2"]', text: 'Excursión', msg: '«Excursión» ocupa dos columnas: `colspan="2"`.' },
        { label: 'Segunda fila: 2 celdas', selector: 'tr:nth-child(2) > td', min: 2, max: 2, msg: 'Con una celda de dos columnas, en la segunda fila solo quedan dos celdas: la hora y la excursión.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Cuenta las columnas que ocupa cada fila.' },
      { level: 'Razonamiento', text: '1 (hora) + 2 (excursión) = 3. ¿Qué celda sobra?' },
      { level: 'Pseudocódigo', text: 'tr: td 9:00 · td colspan=2 Excursión', pre: true },
      { level: 'Ayuda técnica', text: 'Borra la última `<td>Excursión</td>`.' },
    ],
    solution: { code: '<table>\n  <tr>\n    <th>Hora</th>\n    <th>Lunes</th>\n    <th>Martes</th>\n  </tr>\n  <tr>\n    <td>9:00</td>\n    <td colspan="2">Excursión</td>\n  </tr>\n</table>', explanation: 'Las celdas que tapa un `colspan` no se escriben.' },
    wrongs: [{ code: '<table>\n  <tr><th>Hora</th><th>Lunes</th><th>Martes</th></tr>\n  <tr><td>9:00</td><td>Excursión</td><td>Excursión</td></tr>\n</table>', category: 'logica' }],
  },
  'html-tab-build': {
    id: 'html-tab-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'La clasificación', difficulty: 2, xp: 25, concepts: ['html-tablas'],
    statement: 'Construye una tabla con la clasificación de una liga: una fila de encabezados (**Equipo**, **Puntos**) y **tres** filas de datos con equipos y puntos inventados.',
    starter: '',
    spec: {
      dom: [
        { label: 'Una tabla', selector: 'table', min: 1, max: 1, msg: 'Escribe una `<table>`.' },
        { label: 'Encabezados', selector: 'tr:first-child th', min: 2, max: 2, msg: 'La primera fila tiene dos `<th>`: Equipo y Puntos.' },
        { label: '«Equipo» y «Puntos»', selector: 'th', textIncludes: 'Puntos', msg: 'Los encabezados son «Equipo» y «Puntos».' },
        { label: 'Tres filas de datos', selector: 'tr:has(td)', min: 3, max: 3, msg: 'Debajo, tres filas con `<td>`.' },
        { label: 'Dos celdas por fila', selector: 'tr:has(td) > td:nth-child(3)', min: 0, max: 0, msg: 'Cada fila de datos tiene dos celdas, una por columna.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Cuatro filas en total: una de encabezados y tres de datos.' },
      { level: 'Razonamiento', text: 'Cada fila tiene tantas celdas como columnas.' },
      { level: 'Pseudocódigo', text: 'table\n  tr: th Equipo, th Puntos\n  tr: td, td ×3', pre: true },
      { level: 'Ayuda técnica', text: 'Copia la estructura del ejemplo de la lección y amplíala.' },
    ],
    solution: { code: '<table>\n  <tr>\n    <th>Equipo</th>\n    <th>Puntos</th>\n  </tr>\n  <tr>\n    <td>Las Lunas</td>\n    <td>21</td>\n  </tr>\n  <tr>\n    <td>Los Cometas</td>\n    <td>18</td>\n  </tr>\n  <tr>\n    <td>Las Estrellas</td>\n    <td>12</td>\n  </tr>\n</table>', explanation: 'Una fila de `th` y tres de `td`, dos celdas en cada una.' },
  },
  'html-taba-build': {
    id: 'html-taba-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'La tabla accesible', difficulty: 3, xp: 30, concepts: ['html-tablas-a11y'],
    statement: 'Haz accesible esta tabla: añade el título **Notas del trimestre**, separa encabezado y cuerpo con `thead` y `tbody`, y pon `scope` a todos los `th` (los de arriba son de columna; los nombres de asignatura, de fila).',
    starter: '<table>\n  <tr>\n    <th>Asignatura</th>\n    <th>Nota</th>\n  </tr>\n  <tr>\n    <th>Lengua</th>\n    <td>8</td>\n  </tr>\n  <tr>\n    <th>Historia</th>\n    <td>7</td>\n  </tr>\n</table>',
    spec: {
      dom: [
        { label: 'caption', selector: 'table > caption:first-child', text: 'Notas del trimestre', msg: 'Añade `<caption>Notas del trimestre</caption>` justo después de `<table>`.' },
        { label: 'thead con los encabezados', selector: 'thead th[scope="col"]', min: 2, max: 2, msg: 'La primera fila va en `<thead>` y sus dos `th` llevan `scope="col"`.' },
        { label: 'tbody con los datos', selector: 'tbody tr', min: 2, max: 2, msg: 'Las dos filas de notas van en `<tbody>`.' },
        { label: 'Encabezados de fila', selector: 'tbody th[scope="row"]', min: 2, max: 2, msg: 'Los nombres de asignatura llevan `scope="row"`.' },
        { label: 'Todos los th con scope', selector: 'th:not([scope])', min: 0, max: 0, msg: 'Todos los `th` necesitan `scope`.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Tres cambios: título, agrupar filas y `scope`.' },
      { level: 'Razonamiento', text: '«Asignatura» y «Nota» encabezan columnas; «Lengua» e «Historia», filas.' },
      { level: 'Pseudocódigo', text: 'table\n  caption\n  thead > tr > th(col) ×2\n  tbody > tr > th(row), td ×2', pre: true },
      { level: 'Ayuda técnica', text: 'Mira el ejemplo de los gastos del viaje: tiene exactamente esta forma.' },
    ],
    solution: { code: '<table>\n  <caption>Notas del trimestre</caption>\n  <thead>\n    <tr>\n      <th scope="col">Asignatura</th>\n      <th scope="col">Nota</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <th scope="row">Lengua</th>\n      <td>8</td>\n    </tr>\n    <tr>\n      <th scope="row">Historia</th>\n      <td>7</td>\n    </tr>\n  </tbody>\n</table>', explanation: 'Título, partes y alcance de cada encabezado: la tabla se entiende también sin verla.' },
    wrongs: [{ code: '<table>\n  <caption>Notas del trimestre</caption>\n  <thead><tr><th scope="col">Asignatura</th><th scope="col">Nota</th></tr></thead>\n  <tbody><tr><th>Lengua</th><td>8</td></tr><tr><th>Historia</th><td>7</td></tr></tbody>\n</table>', category: 'logica' }],
  },
  'html-reto-planetas': {
    id: 'html-reto-planetas', type: 'code', variant: 'build', kindLabel: 'Reto del módulo', topic: T,
    title: 'La tabla de los planetas', difficulty: 3, xp: 50, concepts: ['html-tablas', 'html-tablas-a11y'],
    unlock: { any: ['html-tab-build', 'html-taba-build', 'html-tab-fix'], count: 2, text: 'Supera al menos 2 actividades del módulo 5' },
    statement: 'Construye una tabla accesible con estos datos:\n\n| Tipo | Planeta | Lunas |\n| Rocoso | Mercurio | 0 |\n| Rocoso | Tierra | 1 |\n| Gigante gaseoso | Júpiter | 95 |\n\nRequisitos: título **Datos de algunos planetas**; `thead` y `tbody`; `scope` en todos los encabezados (los nombres de planeta son encabezados de fila); y la celda «Rocoso» debe ocupar **dos filas** (no la repitas).',
    starter: '',
    spec: {
      dom: [
        { label: 'caption', selector: 'table > caption', text: 'Datos de algunos planetas', msg: 'Falta el `caption` «Datos de algunos planetas».' },
        { label: 'thead con 3 encabezados de columna', selector: 'thead th[scope="col"]', min: 3, max: 3, msg: 'El `thead` tiene tres `th` con `scope="col"`.' },
        { label: 'tbody con 3 filas', selector: 'tbody tr', min: 3, max: 3, msg: 'El `tbody` tiene una fila por planeta.' },
        { label: 'Planetas como encabezado de fila', selector: 'tbody th[scope="row"]', min: 3, max: 3, msg: 'Los nombres de planeta son `<th scope="row">`.' },
        { label: '«Rocoso» ocupa dos filas', selector: '[rowspan="2"]', text: 'Rocoso', msg: '«Rocoso» se escribe una vez, con `rowspan="2"`.' },
        { label: '«Rocoso» no se repite', selector: 'tbody tr:nth-child(2) > :first-child', textIncludes: 'Tierra', msg: 'En la segunda fila de datos no se escribe «Rocoso»: la tapa el `rowspan`. Esa fila empieza por «Tierra».' },
        { label: 'Júpiter con 95 lunas', selector: 'tbody tr:nth-child(3) td', textIncludes: '95', msg: 'Comprueba los datos de Júpiter.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Dibuja la tabla en papel y marca qué celda ocupa dos filas.' },
      { level: 'Razonamiento', text: 'La fila de la Tierra empieza directamente por su nombre: la primera columna ya la ocupa «Rocoso» de la fila anterior.' },
      { level: 'Pseudocódigo', text: 'tbody\n  tr: td(rowspan 2) Rocoso · th(row) Mercurio · td 0\n  tr: th(row) Tierra · td 1\n  tr: td Gigante gaseoso · th(row) Júpiter · td 95', pre: true },
      { level: 'Ayuda técnica', text: '`<td rowspan="2">Rocoso</td>`' },
    ],
    solution: {
      code: '<table>\n  <caption>Datos de algunos planetas</caption>\n  <thead>\n    <tr>\n      <th scope="col">Tipo</th>\n      <th scope="col">Planeta</th>\n      <th scope="col">Lunas</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td rowspan="2">Rocoso</td>\n      <th scope="row">Mercurio</th>\n      <td>0</td>\n    </tr>\n    <tr>\n      <th scope="row">Tierra</th>\n      <td>1</td>\n    </tr>\n    <tr>\n      <td>Gigante gaseoso</td>\n      <th scope="row">Júpiter</th>\n      <td>95</td>\n    </tr>\n  </tbody>\n</table>',
      explanation: '«Rocoso» ocupa dos filas con `rowspan`, por eso la fila de la Tierra tiene una celda menos.',
    },
  },
  'html-taba-fix': {
    id: 'html-taba-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: T,
    title: 'La tabla que no se entiende', difficulty: 3, xp: 25, concepts: ['html-tablas'],
    statement: 'Un lector de pantalla no sabe qué es esta tabla ni qué celda es un encabezado. Corrígela:\n\n- añade un `caption` **Horario de la piscina**;\n- la primera fila, con `th` y `scope="col"`, dentro de un `thead`;\n- el primer dato de cada fila (el día) es el encabezado de esa fila: `th` con `scope="row"`;\n- el resto de filas, dentro de un `tbody`.',
    starter: '<table>\n  <tr>\n    <td>Día</td>\n    <td>Mañana</td>\n    <td>Tarde</td>\n  </tr>\n  <tr>\n    <td>Lunes</td>\n    <td>9–13</td>\n    <td>Cerrado</td>\n  </tr>\n  <tr>\n    <td>Sábado</td>\n    <td>10–14</td>\n    <td>16–20</td>\n  </tr>\n</table>',
    spec: {
      dom: [
        { label: 'caption', selector: 'table > caption', text: 'Horario de la piscina', msg: 'El primer hijo de la tabla: `<caption>Horario de la piscina</caption>`.' },
        { label: 'Encabezados de columna', selector: 'thead th[scope="col"]', min: 3, msg: 'La primera fila, en `thead`, con `<th scope="col">`.' },
        { label: 'Encabezados de fila', selector: 'tbody th[scope="row"]', min: 2, msg: 'Lunes y Sábado son encabezados de su fila: `<th scope="row">`.' },
        { label: 'Datos', selector: 'tbody td', min: 4, max: 4, msg: 'Las horas siguen siendo `td` (4 en total).' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Cuatro cambios: título, `thead`, `th` de fila y `tbody`.' },
      { level: 'Razonamiento', text: 'Una celda es encabezado si explica a las demás de su columna (`col`) o de su fila (`row`).' },
      { level: 'Pseudocódigo', text: 'table\n  caption\n  thead > tr > th scope=col ×3\n  tbody > tr > th scope=row + td ×2  (×2)', pre: true },
      { level: 'Ayuda técnica', text: 'Usa Paso a paso para comprobar que el `caption` es el primer hijo de `table`.' },
    ],
    solution: { code: '<table>\n  <caption>Horario de la piscina</caption>\n  <thead>\n    <tr>\n      <th scope="col">Día</th>\n      <th scope="col">Mañana</th>\n      <th scope="col">Tarde</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <th scope="row">Lunes</th>\n      <td>9–13</td>\n      <td>Cerrado</td>\n    </tr>\n    <tr>\n      <th scope="row">Sábado</th>\n      <td>10–14</td>\n      <td>16–20</td>\n    </tr>\n  </tbody>\n</table>', explanation: 'Con título y encabezados marcados, el lector dice «Sábado, Tarde: 16–20» en lugar de un número suelto.' },
    wrongs: [{ code: '<table>\n  <caption>Horario de la piscina</caption>\n  <thead>\n    <tr>\n      <th scope="col">Día</th>\n      <th scope="col">Mañana</th>\n      <th scope="col">Tarde</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td>Lunes</td>\n      <td>9–13</td>\n      <td>Cerrado</td>\n    </tr>\n    <tr>\n      <td>Sábado</td>\n      <td>10–14</td>\n      <td>16–20</td>\n    </tr>\n  </tbody>\n</table>', category: 'logica' }],
  },
};

export const REVIEW_M5 = [
  { id: 'html-r-tr', concept: 'html-tablas', mode: 'text', question: '¿Qué elemento es una fila de una tabla? (etiqueta de apertura)', answer: '<tr>', explain: '*table row*.' },
  { id: 'html-r-maquetar', concept: 'html-tablas', mode: 'choice', question: '¿Se usan tablas para colocar el menú al lado del contenido?', options: [{ text: 'No: eso es CSS', correct: true }, { text: 'Sí' }], explain: 'Las tablas son para datos.' },
  { id: 'html-r-caption', concept: 'html-tablas-a11y', mode: 'choice', question: '¿Dónde va `<caption>`?', options: [{ text: 'Justo después de `<table>`', correct: true }, { text: 'Al final de la tabla' }, { text: 'Fuera de la tabla' }], explain: 'Es lo primero dentro de `table`.' },
];
