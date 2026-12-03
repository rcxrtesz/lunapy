// SQL · Consultas · Módulo 5 · Agrupar y resumir.
// W3Schools: MIN and MAX · COUNT · SUM · AVG · GROUP BY · HAVING. Además: COUNT(DISTINCT),
// GROUP_CONCAT, WHERE frente a HAVING y el orden lógico completo de una consulta.
// Requisito: módulo 4.
import { conBase, OTROS_DATOS } from './comun.js';

export const CONCEPTS_M5 = {
  'sql-agregados': { name: 'Resumir con COUNT, SUM, AVG, MIN y MAX', short: 'Agregados' },
  'sql-group-by': { name: 'Agrupar filas con GROUP BY', short: 'GROUP BY' },
  'sql-having': { name: 'Filtrar grupos con HAVING', short: 'HAVING' },
};

// ===================================================================== 5.1
const L_AGREGADOS = {
  id: 'sql-agregados', moduleId: 'sql-m5', code: '5.1', title: 'Contar, sumar y hacer medias', minutes: 25, bonusXp: 25,
  teaser: '¿Cuántos clientes hay? ¿Cuántas unidades en el almacén? ¿Cuál es el precio medio? Las funciones de agregado resumen muchas filas en un solo valor.',
  celebration: 'Ya resumes tablas con COUNT, SUM, AVG, MIN y MAX, y sabes cómo tratan los NULL.',
  objectives: ['Contar filas con COUNT(*) y valores con COUNT(columna)', 'Sumar y hacer medias con SUM y AVG', 'Encontrar el mínimo y el máximo', 'Saber qué hacen las funciones de agregado con los NULL'],
  prerequisites: ['Módulo 4'],
  steps: [
    {
      id: 'resumir', title: 'Muchas filas, un resultado', concepts: ['sql-agregados'],
      blocks: [
        { type: 'p', text: 'Las **funciones de agregado** reciben **todas las filas** y devuelven **un único valor**. Por eso, sin agrupar, el resultado tiene una sola fila:' },
        { type: 'code', run: true, code: 'SELECT COUNT(*) AS productos,\n       SUM(stock) AS unidades,\n       AVG(precio) AS precio_medio,\n       MIN(precio) AS mas_barato,\n       MAX(precio) AS mas_caro\nFROM productos;', pagina: 'tienda' },
        {
          type: 'five', items: {
            'COUNT(*)': 'Cuántas filas hay.',
            'SUM(col)': 'La suma de los valores.',
            'AVG(col)': 'La media.',
            'MIN(col) y MAX(col)': 'El valor más pequeño y el más grande. También sirven con textos (el primero y el último alfabéticamente) y fechas.',
          },
        },
        { type: 'p', text: 'Con WHERE, se resume solo lo que pasa el filtro: el precio medio de la electrónica, redondeado.' },
        { type: 'code', run: true, code: "SELECT ROUND(AVG(precio), 2) AS precio_medio\nFROM productos\nWHERE categoria = 'Electrónica';", pagina: 'tienda' },
        {
          type: 'check', id: 'sql-q-count', concept: 'sql-agregados', mode: 'text',
          question: '¿Cuántas filas tiene el **resultado** de esta consulta?', code: 'SELECT COUNT(*) FROM clientes;', answer: '1',
          explain: 'Una sola fila, con un solo valor: 10. Las funciones de agregado resumen todas las filas en una.',
        },
      ],
    },
    {
      id: 'nulls', title: 'COUNT y los NULL', concepts: ['sql-agregados'],
      blocks: [
        { type: 'p', text: '`COUNT(*)` cuenta **filas**; `COUNT(columna)` cuenta los **valores que no son NULL** de esa columna, y `COUNT(DISTINCT columna)` los valores distintos (sin contar NULL):' },
        { type: 'code', run: true, code: 'SELECT COUNT(*) AS clientes,\n       COUNT(ciudad) AS con_ciudad,\n       COUNT(email) AS con_email,\n       COUNT(DISTINCT ciudad) AS ciudades\nFROM clientes;', pagina: 'tienda' },
        { type: 'p', text: 'SUM, AVG, MIN y MAX también **ignoran los NULL**. Y si no hay ninguna fila, COUNT da 0, pero SUM, AVG, MIN y MAX dan **NULL** (no hay nada que sumar):' },
        { type: 'code', run: true, code: 'SELECT COUNT(*) AS cuantos, SUM(precio) AS suma, MAX(precio) AS maximo\nFROM productos\nWHERE precio > 1000;', pagina: 'tienda' },
        { type: 'callout', tone: 'warn', title: 'Columnas sueltas junto a un agregado', text: '`SELECT nombre, MAX(precio) FROM productos` da error en casi todas las bases de datos: hay un MAX para toda la tabla, pero ¿qué `nombre` va al lado? MariaDB, con la configuración habitual, lo permite, pero pone el nombre de **una fila cualquiera** del grupo, que no tiene por qué ser la del más caro. Para eso lo correcto es ordenar y limitar (`ORDER BY precio DESC LIMIT 1`) o una subconsulta (módulo 7).' },
        {
          type: 'check', id: 'sql-q-countdistinct', concept: 'sql-agregados', mode: 'choice',
          question: '`SELECT DISTINCT ciudad FROM clientes` devuelve 6 filas (una de ellas NULL). ¿Cuánto da `COUNT(DISTINCT ciudad)`?',
          options: [
            { text: '5', correct: true },
            { text: '6', why: 'COUNT nunca cuenta los NULL: hay 5 ciudades distintas con valor.' },
            { text: '10', why: 'Eso sería COUNT(*): todas las filas.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'sql-agregados-predict' },
    { id: 'a2', activity: 'sql-agregados-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`COUNT(*)`, `SUM`, `AVG`, `MIN` y `MAX` resumen muchas filas en un valor.',
    '`COUNT(col)` no cuenta los NULL; `COUNT(DISTINCT col)`, los valores distintos.',
    'SUM, AVG, MIN y MAX ignoran los NULL; sin filas, dan NULL (COUNT da 0).',
    'No mezcles columnas sueltas con agregados (salvo las que agrupes en la lección siguiente).',
  ],
};

// ===================================================================== 5.2
const L_GROUP = {
  id: 'sql-group-by', moduleId: 'sql-m5', code: '5.2', title: 'Agrupar con GROUP BY', minutes: 30, bonusXp: 30,
  teaser: '¿Cuántos productos hay en cada categoría? ¿Cuánto suma cada pedido? GROUP BY hace montones de filas y resume cada uno por separado.',
  celebration: 'Ya agrupas por una o varias columnas y resumes cada grupo, también uniendo textos con GROUP_CONCAT.',
  objectives: ['Agrupar filas con GROUP BY y resumir cada grupo', 'Saber qué columnas pueden ir en el SELECT al agrupar', 'Agrupar por varias columnas o por un cálculo', 'Ordenar los grupos por su resumen'],
  prerequisites: ['Lección 5.1'],
  steps: [
    {
      id: 'grupos', title: 'Un resumen por grupo', concepts: ['sql-group-by'],
      blocks: [
        { type: 'p', text: '**GROUP BY columna** reparte las filas en grupos, uno por cada valor distinto de la columna, y las funciones de agregado se calculan **dentro de cada grupo**. Resultado: una fila por grupo.' },
        { type: 'code', run: true, code: 'SELECT categoria, COUNT(*) AS productos\nFROM productos\nGROUP BY categoria;', pagina: 'tienda' },
        { type: 'code', run: true, code: 'SELECT categoria,\n       COUNT(*) AS productos,\n       ROUND(AVG(precio), 2) AS precio_medio,\n       SUM(stock) AS unidades\nFROM productos\nGROUP BY categoria\nORDER BY productos DESC;', pagina: 'tienda' },
        { type: 'callout', tone: 'tip', title: 'La regla de oro', text: 'Al agrupar, en el SELECT solo pueden ir **las columnas del GROUP BY** y **funciones de agregado**. Cualquier otra columna tendría varios valores en el mismo grupo y no se sabría cuál mostrar.' },
        {
          type: 'check', id: 'sql-q-grupos', concept: 'sql-group-by', mode: 'text',
          question: 'Los pedidos tienen 4 estados distintos (entregado, enviado, pendiente y cancelado). ¿Cuántas filas devuelve esta consulta?', code: 'SELECT estado, COUNT(*) FROM pedidos GROUP BY estado;', answer: '4',
          explain: 'Una fila por grupo: un grupo por cada estado distinto.',
        },
      ],
    },
    {
      id: 'calculos', title: 'Sumar cálculos y agrupar por cálculos', concepts: ['sql-group-by'],
      blocks: [
        { type: 'p', text: 'Dentro de una función de agregado puede ir una operación. El total de cada pedido es la suma de `cantidad × precio_unidad` de sus líneas:' },
        { type: 'code', run: true, code: 'SELECT pedido_id,\n       SUM(cantidad * precio_unidad) AS total\nFROM lineas_pedido\nGROUP BY pedido_id\nORDER BY total DESC;', pagina: 'tienda' },
        { type: 'p', text: 'También se puede agrupar por un cálculo, por ejemplo el mes de cada pedido. Y con `GROUP_CONCAT` se unen los textos de un grupo en uno solo:' },
        { type: 'code', run: true, code: 'SELECT MONTH(fecha) AS mes, COUNT(*) AS pedidos\nFROM pedidos\nGROUP BY mes\nORDER BY mes;', pagina: 'tienda' },
        { type: 'code', run: true, code: "SELECT categoria, GROUP_CONCAT(nombre SEPARATOR ', ') AS productos\nFROM productos\nGROUP BY categoria;", pagina: 'tienda' },
        { type: 'p', text: 'Sin SEPARATOR, los textos se separan con una coma sin espacio. Dentro de GROUP_CONCAT también puedes ordenar: `GROUP_CONCAT(nombre ORDER BY precio DESC SEPARATOR \', \')`. Ojo: una coma normal **no** es el separador, sino que une más piezas en cada fila (`GROUP_CONCAT(nombre, \' \', precio)` da «Libro 12.5,Lápiz 1.2…»).' },
        { type: 'p', text: 'Si agrupas por **varias columnas**, se forma un grupo por cada combinación distinta. Los NULL forman su propio grupo:' },
        { type: 'code', run: true, code: 'SELECT ciudad, COUNT(*) AS clientes\nFROM clientes\nGROUP BY ciudad;', pagina: 'tienda' },
        {
          type: 'more', summary: 'En otras bases de datos', items: [
            "GROUP_CONCAT existe en MariaDB, MySQL y SQLite (en SQLite el separador va tras una coma: `GROUP_CONCAT(nombre, ', ')`). En PostgreSQL y SQL Server se llama `STRING_AGG(nombre, ', ')`.",
            'En el estándar no se puede agrupar por un alias del SELECT (`GROUP BY mes`): hay que repetir el cálculo. MariaDB, MySQL, PostgreSQL y SQLite lo permiten.',
          ],
        },
        {
          type: 'check', id: 'sql-q-regla', concept: 'sql-group-by', mode: 'choice',
          question: '¿Por qué `SELECT categoria, nombre, COUNT(*) FROM productos GROUP BY categoria` no tiene sentido?',
          options: [
            { text: 'Porque cada categoría tiene varios nombres y solo hay una fila por categoría', correct: true },
            { text: 'Porque COUNT(*) no se puede combinar con GROUP BY', why: 'Al contrario: GROUP BY se usa precisamente con funciones como COUNT.' },
            { text: 'Porque falta un ORDER BY', why: 'Ordenar es opcional. El problema es la columna `nombre`, que no está agrupada.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'sql-group-complete' },
    { id: 'a2', activity: 'sql-group-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`GROUP BY col` hace un grupo por cada valor distinto y resume cada uno: una fila por grupo.',
    'En el SELECT, solo las columnas agrupadas y funciones de agregado.',
    'Se puede agregar un cálculo (`SUM(cantidad * precio)`) y agrupar por un cálculo (el mes).',
    "`GROUP_CONCAT(col SEPARATOR ', ')` une los textos del grupo. Los NULL forman su propio grupo.",
  ],
};

// ===================================================================== 5.3
const L_HAVING = {
  id: 'sql-having', moduleId: 'sql-m5', code: '5.3', title: 'Filtrar grupos con HAVING', minutes: 25, bonusXp: 25,
  teaser: '¿Qué clientes han hecho al menos dos pedidos? ¿Qué pedidos pasan de 100 €? Para filtrar por un resumen no sirve WHERE: hace falta HAVING.',
  celebration: 'Ya distingues WHERE de HAVING y conoces el orden completo en que se ejecuta una consulta.',
  objectives: ['Filtrar grupos con HAVING', 'Distinguir cuándo usar WHERE y cuándo HAVING', 'Combinar WHERE, GROUP BY, HAVING y ORDER BY', 'Conocer el orden completo de ejecución de una consulta'],
  prerequisites: ['Lección 5.2'],
  steps: [
    {
      id: 'having', title: 'WHERE filtra filas, HAVING filtra grupos', concepts: ['sql-having'],
      blocks: [
        { type: 'p', text: 'WHERE actúa **antes** de agrupar, sobre cada fila. Para quedarte con los grupos según su resumen (cuántos tienen, cuánto suman…) usa **HAVING**, que va **después** de GROUP BY:' },
        { type: 'code', run: true, code: 'SELECT pedido_id, SUM(cantidad * precio_unidad) AS total\nFROM lineas_pedido\nGROUP BY pedido_id\nHAVING total > 100\nORDER BY total DESC;', pagina: 'tienda' },
        { type: 'p', text: 'Si intentas filtrar un agregado en WHERE, MariaDB protesta («Invalid use of group function»). Ejecuta y lee el error:' },
        { type: 'code', run: true, code: 'SELECT categoria, COUNT(*)\nFROM productos\nWHERE COUNT(*) > 2\nGROUP BY categoria;', pagina: 'tienda', error: true },
        { type: 'p', text: 'Los dos juntos: los clientes con **al menos dos pedidos**, sin contar los cancelados.' },
        { type: 'code', run: true, code: "SELECT cliente_id, COUNT(*) AS pedidos\nFROM pedidos\nWHERE estado <> 'cancelado'      -- filas: fuera los cancelados\nGROUP BY cliente_id\nHAVING COUNT(*) >= 2;           -- grupos: al menos dos", pagina: 'tienda' },
        {
          type: 'check', id: 'sql-q-where-having', concept: 'sql-having', mode: 'choice',
          question: 'Quieres las categorías cuyo precio **medio** supera 25 €. ¿Dónde va la condición?',
          options: [
            { text: 'En HAVING: `HAVING AVG(precio) > 25`', correct: true },
            { text: 'En WHERE: `WHERE AVG(precio) > 25`', why: 'WHERE va antes de agrupar y no puede usar agregados: da error.' },
            { text: 'En WHERE: `WHERE precio > 25`', why: 'Eso quitaría los productos baratos antes de agrupar y cambiaría la media: no es lo mismo.' },
          ],
        },
      ],
    },
    {
      id: 'orden', title: 'El orden completo', concepts: ['sql-having', 'sql-orden-logico'],
      blocks: [
        { type: 'p', text: 'Ya conoces todas las partes de una consulta de una tabla. Se escriben en este orden y se ejecutan en este otro:' },
        {
          type: 'five', items: {
            '1 · FROM': 'Qué tabla.',
            '2 · WHERE': 'Qué filas.',
            '3 · GROUP BY': 'Cómo se agrupan.',
            '4 · HAVING': 'Qué grupos.',
            '5 · SELECT': 'Qué columnas y cálculos (y los alias).',
            '6 · ORDER BY': 'En qué orden.',
            '7 · LIMIT': 'Cuántas filas.',
          },
        },
        { type: 'p', text: 'El informe de la tienda por categorías, con todo: solo productos con stock, categorías con al menos dos, de la de más unidades a la de menos.' },
        { type: 'code', run: true, code: 'SELECT categoria,\n       COUNT(*) AS productos,\n       SUM(stock) AS unidades\nFROM productos\nWHERE stock > 0\nGROUP BY categoria\nHAVING COUNT(*) >= 2\nORDER BY unidades DESC;', pagina: 'tienda' },
        {
          type: 'check', id: 'sql-q-orden-completo', concept: 'sql-orden-logico', mode: 'choice',
          question: '¿Qué se ejecuta antes, HAVING o SELECT?',
          options: [
            { text: 'HAVING', correct: true },
            { text: 'SELECT', why: 'SELECT se calcula cuando ya se sabe qué grupos quedan. Por eso, en el estándar, HAVING no puede usar los alias del SELECT (MariaDB y MySQL sí lo permiten).' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'sql-having-fix' },
    { id: 'a2', activity: 'sql-having-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'WHERE filtra **filas** antes de agrupar; HAVING filtra **grupos** después.',
    'Los agregados no pueden ir en WHERE: van en HAVING.',
    'Orden de ejecución: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT.',
  ],
};

export const LESSONS_M5 = [L_AGREGADOS, L_GROUP, L_HAVING];

export const ACTIVITIES_M5 = conBase({
  // ---------- 5.1
  'sql-agregados-predict': {
    id: 'sql-agregados-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'COUNT',
    title: 'Contar emails', difficulty: 2, xp: 15, concepts: ['sql-agregados', 'sql-null'], pagina: 'tienda',
    prompt: 'La tienda tiene 10 clientes; 2 de ellos no tienen email (NULL). **¿Qué devuelve** esta consulta?',
    code: 'SELECT COUNT(*), COUNT(email)\nFROM clientes;',
    options: [
      { text: '10 y 8', correct: true },
      { text: '10 y 10', concept: 'sql-agregados', why: 'COUNT(columna) no cuenta los NULL: los dos clientes sin email no suman.' },
      { text: '8 y 8', concept: 'sql-agregados', why: 'COUNT(*) cuenta filas, tengan lo que tengan: 10.' },
      { text: 'Dos filas: una por cada COUNT', concept: 'sql-agregados', why: 'Las funciones de agregado resumen todo en una sola fila, con dos columnas.' },
    ],
    explain: ['COUNT(*) cuenta las filas: 10.', 'COUNT(email) cuenta los emails que no son NULL: 8.', 'Todo en una sola fila.'],
  },
  'sql-agregados-build': {
    id: 'sql-agregados-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'Agregados',
    title: 'El resumen del club', difficulty: 2, xp: 25, concepts: ['sql-agregados'], pagina: 'motos',
    statement: 'Lunakiri quiere un resumen de las motos del club **de más de 125 cc**, en una sola fila con: cuántas son (`motos`), la cilindrada media **redondeada a entero** (`cc_media`) y el año de la más antigua (`mas_antigua`).',
    starter: '-- Escribe aquí tu consulta\n',
    spec: { solucion: 'SELECT COUNT(*) AS motos, ROUND(AVG(cc)) AS cc_media, MIN(anio) AS mas_antigua FROM motos WHERE cc > 125;', nombres: true, variantes: [OTROS_DATOS.motos] },
    hints: [
      { level: 'Orientación', text: 'Tres funciones de agregado sobre las filas que pasan un filtro.' },
      { level: 'Razonamiento', text: 'COUNT(*) cuenta, AVG hace la media (y ROUND la redondea) y MIN da el año más pequeño. El filtro de los cc va en WHERE.' },
      { level: 'Pseudocódigo', text: 'SELECT cuántas, media de cc redondeada, año mínimo\nFROM motos WHERE cc mayor que 125', pre: true },
      { level: 'Ayuda técnica', text: '`SELECT COUNT(*) AS motos, ROUND(AVG(cc)) AS cc_media, MIN(anio) AS mas_antigua FROM motos WHERE cc > 125;`' },
    ],
    solution: { code: 'SELECT COUNT(*) AS motos,\n       ROUND(AVG(cc)) AS cc_media,\n       MIN(anio) AS mas_antigua\nFROM motos\nWHERE cc > 125;', explanation: 'WHERE deja las motos de más de 125 cc y las tres funciones resumen esas filas en una.' },
    reference: ['SELECT COUNT(id) AS motos, ROUND(AVG(cc), 0) AS cc_media, MIN(anio) AS mas_antigua FROM motos WHERE NOT cc <= 125;'],
    wrongs: [
      { code: 'SELECT COUNT(*) AS motos, ROUND(AVG(cc)) AS cc_media, MIN(anio) AS mas_antigua FROM motos;', category: 'logica' },
      { code: 'SELECT COUNT(*) AS motos, ROUND(AVG(cc)) AS cc_media, MAX(anio) AS mas_antigua FROM motos WHERE cc > 125;', category: 'logica' },
    ],
  },

  // ---------- 5.2
  'sql-group-complete': {
    id: 'sql-group-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: 'GROUP BY',
    title: 'Libros por género', difficulty: 1, xp: 15, concepts: ['sql-group-by'], pagina: 'biblioteca',
    statement: 'Completa la consulta para que muestre **cuántos libros** hay de **cada género**.',
    starter: 'SELECT genero, ___(*) AS libros\nFROM libros\n___ ___ genero;',
    spec: { blanks: true, solucion: 'SELECT genero, COUNT(*) AS libros FROM libros GROUP BY genero;', variantes: [OTROS_DATOS.biblioteca] },
    hints: [
      { level: 'Orientación', text: 'Una función que cuenta y dos palabras clave para agrupar.' },
      { level: 'Razonamiento', text: 'Se cuenta dentro de cada grupo; el grupo lo marca la columna genero.' },
      { level: 'Pseudocódigo', text: 'SELECT genero, CONTAR(*) … AGRUPAR POR genero', pre: true },
      { level: 'Ayuda técnica', text: '`SELECT genero, COUNT(*) AS libros FROM libros GROUP BY genero;`' },
    ],
    solution: { code: 'SELECT genero, COUNT(*) AS libros\nFROM libros\nGROUP BY genero;', explanation: 'Un grupo por cada género y COUNT(*) cuenta las filas de cada uno.' },
    wrongs: [{ code: 'SELECT genero, COUNT(*) AS libros FROM libros GROUP BY autor_id;', category: 'logica' }],
  },
  'sql-group-build': {
    id: 'sql-group-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'GROUP BY',
    title: 'Lo que lleva cada socio', difficulty: 2, xp: 25, concepts: ['sql-group-by', 'sql-agregados'], pagina: 'biblioteca',
    statement: 'Para cada socio que ha sacado algún libro, muestra su `socio_id`, cuántos préstamos ha hecho (`prestamos`) y cuántos tiene **sin devolver** (`sin_devolver`). Ordénalos por `socio_id`.',
    starter: '-- Escribe aquí tu consulta\n',
    spec: { solucion: 'SELECT socio_id, COUNT(*) AS prestamos, COUNT(*) - COUNT(fecha_devolucion) AS sin_devolver FROM prestamos GROUP BY socio_id ORDER BY socio_id;', nombres: true, variantes: [OTROS_DATOS.biblioteca, { label: 'Con más préstamos', sql: "INSERT INTO prestamos VALUES (20, 2, 5, '2025-11-28', NULL), (21, 4, 5, '2025-11-29', '2025-11-30');" }] },
    hints: [
      { level: 'Orientación', text: 'Un grupo por socio. Para cada uno, dos recuentos distintos.' },
      { level: 'Razonamiento', text: 'COUNT(*) cuenta todos sus préstamos y COUNT(fecha_devolucion) solo los devueltos (no cuenta NULL). La resta da los que faltan. También vale `SUM(fecha_devolucion IS NULL)` o un CASE.' },
      { level: 'Pseudocódigo', text: 'SELECT socio_id, contar todo, contar todo − contar devoluciones\nGROUP BY socio_id ORDER BY socio_id', pre: true },
      { level: 'Ayuda técnica', text: '`SELECT socio_id, COUNT(*) AS prestamos, COUNT(*) - COUNT(fecha_devolucion) AS sin_devolver FROM prestamos GROUP BY socio_id ORDER BY socio_id;`' },
    ],
    solution: { code: 'SELECT socio_id,\n       COUNT(*) AS prestamos,\n       COUNT(*) - COUNT(fecha_devolucion) AS sin_devolver\nFROM prestamos\nGROUP BY socio_id\nORDER BY socio_id;', explanation: 'COUNT(fecha_devolucion) no cuenta los NULL, así que la resta da los préstamos sin devolver de cada socio.' },
    reference: [
      'SELECT socio_id, COUNT(*) AS prestamos, SUM(fecha_devolucion IS NULL) AS sin_devolver FROM prestamos GROUP BY socio_id ORDER BY socio_id;',
      'SELECT socio_id, COUNT(*) AS prestamos, SUM(CASE WHEN fecha_devolucion IS NULL THEN 1 ELSE 0 END) AS sin_devolver FROM prestamos GROUP BY socio_id ORDER BY socio_id;',
    ],
    wrongs: [{ code: 'SELECT socio_id, COUNT(*) AS prestamos, COUNT(fecha_devolucion) AS sin_devolver FROM prestamos GROUP BY socio_id ORDER BY socio_id;', category: 'logica' }],
  },

  // ---------- 5.3
  'sql-having-fix': {
    id: 'sql-having-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: 'HAVING',
    title: 'Autores con varios libros', difficulty: 2, xp: 20, concepts: ['sql-having'], pagina: 'biblioteca',
    statement: 'La consulta debería mostrar los `autor_id` que tienen **más de un libro**, con cuántos tienen (`libros`), pero da error. Corrígela.',
    starter: 'SELECT autor_id, COUNT(*) AS libros\nFROM libros\nWHERE COUNT(*) > 1\nGROUP BY autor_id;',
    spec: { solucion: 'SELECT autor_id, COUNT(*) AS libros FROM libros GROUP BY autor_id HAVING COUNT(*) > 1;', variantes: [OTROS_DATOS.biblioteca] },
    hints: [
      { level: 'Orientación', text: 'Lee el error: COUNT() está donde no puede estar.' },
      { level: 'Razonamiento', text: 'WHERE se ejecuta antes de agrupar: todavía no se sabe cuántos libros tiene cada autor. Filtrar grupos es cosa de HAVING.' },
      { level: 'Pseudocódigo', text: 'AGRUPAR POR autor_id\nQUEDARSE CON los grupos de más de 1 libro', pre: true },
      { level: 'Ayuda técnica', text: 'Quita el WHERE y añade `HAVING COUNT(*) > 1` después de `GROUP BY autor_id`.' },
    ],
    solution: { code: 'SELECT autor_id, COUNT(*) AS libros\nFROM libros\nGROUP BY autor_id\nHAVING COUNT(*) > 1;', explanation: 'HAVING va después de GROUP BY y filtra los grupos por su recuento.' },
    reference: ['SELECT autor_id, COUNT(*) AS libros FROM libros GROUP BY autor_id HAVING libros >= 2;'],
    wrongs: [{ code: 'SELECT autor_id, COUNT(*) AS libros FROM libros GROUP BY autor_id;', category: 'logica' }],
  },
  'sql-having-build': {
    id: 'sql-having-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'HAVING',
    title: 'Los pedidos grandes', difficulty: 2, xp: 25, concepts: ['sql-having', 'sql-group-by'], pagina: 'tienda',
    statement: 'Muestra el `pedido_id` y el importe total (`total`, la suma de `cantidad × precio_unidad` de sus líneas) de los pedidos que **superan los 100 €**, del más caro al más barato.',
    starter: '-- Escribe aquí tu consulta\n',
    spec: {
      solucion: 'SELECT pedido_id, SUM(cantidad * precio_unidad) AS total FROM lineas_pedido GROUP BY pedido_id HAVING SUM(cantidad * precio_unidad) > 100 ORDER BY total DESC;', nombres: true,
      variantes: [OTROS_DATOS.tienda, { label: 'Con un pedido de 100 € justos', sql: "INSERT INTO pedidos VALUES (20, 3, '2025-11-20', 'pendiente'); INSERT INTO lineas_pedido VALUES (20, 8, 2, 50.00);" }],
      misconceptions: [{ sql: 'SELECT pedido_id, SUM(cantidad * precio_unidad) AS total FROM lineas_pedido WHERE cantidad * precio_unidad > 100 GROUP BY pedido_id ORDER BY total DESC;', title: 'Has filtrado líneas, no pedidos', msg: 'Con WHERE quitas las **líneas** de menos de 100 € antes de sumar. Lo que hay que filtrar es el **total** de cada pedido: eso va en HAVING.', category: 'comprension' }],
    },
    hints: [
      { level: 'Orientación', text: 'Primero calcula el total de cada pedido (agrupando), y después quédate con los grandes.' },
      { level: 'Razonamiento', text: 'El total sale de SUM(cantidad * precio_unidad) por pedido. Como la condición es sobre ese total, va en HAVING.' },
      { level: 'Pseudocódigo', text: 'SELECT pedido_id, SUMA(cantidad × precio) con nombre total\nAGRUPAR POR pedido_id\nQUEDARSE CON total mayor que 100\nORDENAR POR total de mayor a menor', pre: true },
      { level: 'Ayuda técnica', text: '`… GROUP BY pedido_id HAVING SUM(cantidad * precio_unidad) > 100 ORDER BY total DESC;`' },
    ],
    solution: { code: 'SELECT pedido_id,\n       SUM(cantidad * precio_unidad) AS total\nFROM lineas_pedido\nGROUP BY pedido_id\nHAVING SUM(cantidad * precio_unidad) > 100\nORDER BY total DESC;', explanation: 'GROUP BY calcula el total de cada pedido; HAVING se queda con los de más de 100 € y ORDER BY los ordena.' },
    reference: ['SELECT pedido_id, SUM(cantidad * precio_unidad) AS total FROM lineas_pedido GROUP BY pedido_id HAVING total > 100 ORDER BY 2 DESC;'],
    wrongs: [
      { code: 'SELECT pedido_id, SUM(cantidad * precio_unidad) AS total FROM lineas_pedido WHERE cantidad * precio_unidad > 100 GROUP BY pedido_id ORDER BY total DESC;', category: 'comprension' },
      { code: 'SELECT pedido_id, SUM(cantidad * precio_unidad) AS total FROM lineas_pedido GROUP BY pedido_id HAVING total >= 100 ORDER BY total DESC;', category: 'logica' },
    ],
  },

  // ---------- Reto del módulo
  'sql-reto-categorias': {
    id: 'sql-reto-categorias', type: 'code', variant: 'build', kindLabel: 'Reto del módulo', topic: 'GROUP BY y HAVING',
    title: 'El informe por categorías', difficulty: 3, xp: 45, concepts: ['sql-having', 'sql-group-by', 'sql-agregados'], pagina: 'tienda',
    statement: 'Prepara el informe de categorías de la tienda. Para cada categoría con **al menos 3 productos**, muestra:\n\n- `categoria`\n- `productos`: cuántos productos tiene\n- `precio_medio`: el precio medio, redondeado a 2 decimales\n- `agotados`: cuántos tienen el stock a 0\n\nOrdénalas de mayor a menor precio medio.',
    starter: '-- Escribe aquí tu consulta\n',
    spec: {
      solucion: 'SELECT categoria, COUNT(*) AS productos, ROUND(AVG(precio), 2) AS precio_medio, SUM(stock = 0) AS agotados FROM productos GROUP BY categoria HAVING COUNT(*) >= 3 ORDER BY precio_medio DESC;',
      nombres: true, variantes: [OTROS_DATOS.tienda, { label: 'Con una categoría que llega a 3', sql: "INSERT INTO productos VALUES (20, 'Cojín de lectura', 'Hogar', 24.00, 0);" }],
    },
    hints: [
      { level: 'Orientación', text: 'Agrupa por categoría, calcula cuatro columnas y filtra los grupos.' },
      { level: 'Razonamiento', text: 'Los agotados se pueden contar con `SUM(stock = 0)` (una comparación vale 1 si se cumple y 0 si no) o con `SUM(CASE WHEN stock = 0 THEN 1 ELSE 0 END)`. Lo de «al menos 3 productos» es sobre el grupo: HAVING.' },
      { level: 'Pseudocódigo', text: 'SELECT categoria, contar, media redondeada, cuántos con stock 0\nAGRUPAR POR categoria\nQUEDARSE CON grupos de 3 o más\nORDENAR POR precio_medio de mayor a menor', pre: true },
      { level: 'Ayuda técnica', text: '`SELECT categoria, COUNT(*) AS productos, ROUND(AVG(precio), 2) AS precio_medio, SUM(stock = 0) AS agotados FROM productos GROUP BY categoria HAVING COUNT(*) >= 3 ORDER BY precio_medio DESC;`' },
    ],
    solution: { code: 'SELECT categoria,\n       COUNT(*) AS productos,\n       ROUND(AVG(precio), 2) AS precio_medio,\n       SUM(stock = 0) AS agotados\nFROM productos\nGROUP BY categoria\nHAVING COUNT(*) >= 3\nORDER BY precio_medio DESC;', explanation: '`stock = 0` vale 1 o 0 en cada fila, así que sumarlo cuenta los agotados. HAVING deja las categorías con 3 productos o más.' },
    reference: ['SELECT categoria, COUNT(*) AS productos, ROUND(AVG(precio), 2) AS precio_medio, SUM(CASE WHEN stock = 0 THEN 1 ELSE 0 END) AS agotados FROM productos GROUP BY categoria HAVING productos >= 3 ORDER BY 3 DESC;'],
    wrongs: [
      { code: 'SELECT categoria, COUNT(*) AS productos, ROUND(AVG(precio), 2) AS precio_medio, SUM(stock = 0) AS agotados FROM productos GROUP BY categoria ORDER BY precio_medio DESC;', category: 'logica' },
      { code: 'SELECT categoria, COUNT(*) AS productos, ROUND(AVG(precio), 2) AS precio_medio, SUM(stock = 0) AS agotados FROM productos WHERE stock > 0 GROUP BY categoria HAVING COUNT(*) >= 3 ORDER BY precio_medio DESC;', category: 'logica' },
    ],
  },
});

export const REVIEW_M5 = [
  { id: 'sql-r-countnull', concept: 'sql-agregados', mode: 'choice', question: '`COUNT(email)` cuenta…', options: [{ text: 'los emails que no son NULL', correct: true }, { text: 'todas las filas' }, { text: 'los emails distintos' }], explain: 'COUNT(columna) ignora los NULL.' },
  { id: 'sql-r-sumvacia', concept: 'sql-agregados', mode: 'choice', question: 'Si ninguna fila pasa el WHERE, `SUM(precio)` da…', options: [{ text: 'NULL', correct: true }, { text: '0' }, { text: 'un error' }], explain: 'COUNT daría 0, pero SUM, AVG, MIN y MAX dan NULL.' },
  { id: 'sql-r-grupo', concept: 'sql-group-by', mode: 'choice', question: 'Con GROUP BY, ¿qué puede ir en el SELECT?', options: [{ text: 'Las columnas agrupadas y funciones de agregado', correct: true }, { text: 'Cualquier columna' }, { text: 'Solo funciones de agregado' }], explain: 'Otra columna tendría varios valores por grupo.' },
  { id: 'sql-r-having', concept: 'sql-having', mode: 'text', question: '¿Qué palabra clave filtra los grupos después de GROUP BY?', answer: 'HAVING', explain: 'WHERE filtra filas; HAVING, grupos.' },
  { id: 'sql-r-orden5', concept: 'sql-orden-logico', mode: 'choice', question: '¿Qué va antes al ejecutar: WHERE o GROUP BY?', options: [{ text: 'WHERE', correct: true }, { text: 'GROUP BY' }], explain: 'FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT.' },
];
