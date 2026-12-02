// SQL · Consultas · Módulo 8 · Análisis con funciones de ventana y proyecto final.
// Más allá de W3Schools: OVER, PARTITION BY, ROW_NUMBER, RANK, DENSE_RANK, NTILE, totales
// acumulados, porcentajes del total, LAG y LEAD. Y un proyecto final que junta todo el curso.
// Requisito: módulo 7.
import { conBase, OTROS_DATOS } from './comun.js';

export const CONCEPTS_M8 = {
  'sql-ventana': { name: 'Funciones de ventana: OVER y PARTITION BY', short: 'Ventana' },
  'sql-ranking': { name: 'Rankings: ROW_NUMBER, RANK y DENSE_RANK', short: 'Rankings' },
  'sql-acumulados': { name: 'Acumulados, porcentajes, LAG y LEAD', short: 'Acumulados' },
  'sql-proyecto': { name: 'Resolver un problema real por pasos', short: 'Proyecto' },
};

const MAS_PEDIDOS = { label: 'Con más pedidos', sql: "INSERT INTO pedidos VALUES (20, 6, '2025-11-25', 'entregado'), (21, 10, '2025-12-02', 'pendiente'), (22, 1, '2025-11-30', 'cancelado');\nINSERT INTO lineas_pedido VALUES (20, 4, 1, 249.00), (21, 2, 2, 89.00), (22, 1, 1, 59.90);" };

// ===================================================================== 8.1
const L_VENTANA = {
  id: 'sql-ventana', moduleId: 'sql-m8', code: '8.1', title: 'Funciones de ventana y rankings', minutes: 30, bonusXp: 30,
  teaser: 'GROUP BY resume y pierde las filas. Las funciones de ventana calculan sobre un grupo pero conservan cada fila: el precio de cada producto junto a la media de su categoría, o su puesto en un ranking.',
  celebration: 'Ya calculas sobre ventanas con OVER y PARTITION BY y haces rankings con ROW_NUMBER, RANK y DENSE_RANK, también «los N primeros de cada grupo».',
  objectives: ['Calcular sobre un grupo sin perder las filas con OVER', 'Separar grupos con PARTITION BY', 'Numerar y clasificar con ROW_NUMBER, RANK y DENSE_RANK', 'Sacar los N primeros de cada grupo'],
  prerequisites: ['Módulo 7'],
  steps: [
    {
      id: 'over', title: 'OVER: calcular sin agrupar', concepts: ['sql-ventana'],
      blocks: [
        { type: 'p', text: 'Una **función de ventana** es una función (como AVG o COUNT) seguida de **OVER (…)**. Calcula sobre un conjunto de filas, la **ventana**, pero **no las junta**: cada fila conserva sus columnas y recibe el resultado al lado.' },
        { type: 'code', run: true, code: 'SELECT nombre, categoria, precio,\n       COUNT(*) OVER () AS total_productos,\n       ROUND(AVG(precio) OVER (PARTITION BY categoria), 2) AS media_categoria\nFROM productos\nORDER BY categoria, precio DESC;', pagina: 'tienda' },
        {
          type: 'five', items: {
            'OVER ()': 'La ventana es toda la tabla: cada fila ve el total.',
            'PARTITION BY col': 'La ventana es el grupo de la fila: cada producto ve la media de su categoría. Es como GROUP BY, pero sin juntar las filas.',
            'ORDER BY col': 'Dentro de la ventana, en qué orden se recorren las filas (para rankings y acumulados).',
          },
        },
        { type: 'p', text: 'Con eso, comparar cada fila con su grupo es inmediato. Qué parte del precio total del catálogo es cada producto:' },
        { type: 'code', run: true, code: 'SELECT nombre, precio,\n       ROUND(100.0 * precio / SUM(precio) OVER (), 1) AS porcentaje\nFROM productos\nORDER BY porcentaje DESC;', pagina: 'tienda' },
        {
          type: 'check', id: 'sql-q-over', concept: 'sql-ventana', mode: 'text',
          question: 'La tabla productos tiene 12 filas. ¿Cuántas filas devuelve esta consulta?', code: 'SELECT categoria, AVG(precio) OVER (PARTITION BY categoria)\nFROM productos;', answer: '12',
          explain: 'Las funciones de ventana no juntan filas: salen las 12, cada una con la media de su categoría. Con GROUP BY saldrían 4.',
        },
      ],
    },
    {
      id: 'rankings', title: 'ROW_NUMBER, RANK y DENSE_RANK', concepts: ['sql-ranking'],
      blocks: [
        { type: 'p', text: 'Tres funciones numeran las filas según el **ORDER BY** de la ventana. Se diferencian en qué hacen con los **empates** (aquí, las dos motos de 125 cc):' },
        { type: 'code', run: true, code: 'SELECT modelo, cc,\n       ROW_NUMBER() OVER (ORDER BY cc) AS row_number,\n       RANK()       OVER (ORDER BY cc) AS rank,\n       DENSE_RANK() OVER (ORDER BY cc) AS dense_rank\nFROM motos\nORDER BY cc;', pagina: 'motos' },
        {
          type: 'five', items: {
            ROW_NUMBER: '1, 2, 3, 4… Siempre distinto. Entre empatadas, el orden es arbitrario.',
            RANK: '1, 1, 3, 4… Las empatadas comparten puesto y se salta los siguientes (como en una carrera).',
            DENSE_RANK: '1, 1, 2, 3… Comparten puesto sin saltarse números.',
          },
        },
        { type: 'p', text: 'Con **PARTITION BY**, el ranking vuelve a empezar en cada grupo. El puesto de cada producto **dentro de su categoría**:' },
        { type: 'code', run: true, code: 'SELECT categoria, nombre, precio,\n       RANK() OVER (PARTITION BY categoria ORDER BY precio DESC) AS puesto\nFROM productos\nORDER BY categoria, puesto;', pagina: 'tienda' },
        {
          type: 'check', id: 'sql-q-rank', concept: 'sql-ranking', mode: 'choice',
          question: 'Tres corredoras: dos empatan en primer lugar y la tercera llega después. ¿Qué puestos da RANK?',
          options: [
            { text: '1, 1, 3', correct: true },
            { text: '1, 1, 2', why: 'Eso es DENSE_RANK. RANK se salta el 2, como en las carreras.' },
            { text: '1, 2, 3', why: 'Eso es ROW_NUMBER, que no admite empates.' },
          ],
        },
      ],
    },
    {
      id: 'top-n', title: 'Los N primeros de cada grupo', concepts: ['sql-ranking', 'sql-with'],
      blocks: [
        { type: 'p', text: 'Las funciones de ventana se calculan **después** de WHERE (junto con el SELECT), así que no se pueden usar para filtrar directamente. Ejecuta y lee el error:' },
        { type: 'code', run: true, code: 'SELECT nombre, precio\nFROM productos\nWHERE ROW_NUMBER() OVER (ORDER BY precio) <= 3;', pagina: 'tienda', error: true },
        { type: 'p', text: 'La solución: calcular el número en un primer paso (WITH) y filtrar en el segundo. Los **dos productos más caros de cada categoría**:' },
        { type: 'code', run: true, code: 'WITH ranking AS (\n  SELECT categoria, nombre, precio,\n         ROW_NUMBER() OVER (PARTITION BY categoria ORDER BY precio DESC) AS n\n  FROM productos\n)\nSELECT categoria, nombre, precio\nFROM ranking\nWHERE n <= 2\nORDER BY categoria, n;', pagina: 'tienda' },
        {
          type: 'more', summary: 'Más funciones de ventana', items: [
            '`NTILE(n)` reparte las filas en n grupos iguales (por ejemplo, tercios de precio).',
            '`FIRST_VALUE(col)` y `LAST_VALUE(col)` dan el primer y el último valor de la ventana.',
            'Las funciones de ventana existen en SQLite (desde 2018), PostgreSQL, SQL Server, Oracle y MySQL 8.',
          ],
        },
        {
          type: 'check', id: 'sql-q-topn', concept: 'sql-ranking', mode: 'choice',
          question: '¿Por qué hace falta el WITH para quedarse con los 2 primeros de cada categoría?',
          options: [
            { text: 'Porque WHERE se ejecuta antes que las funciones de ventana', correct: true },
            { text: 'Porque ROW_NUMBER solo funciona dentro de WITH', why: 'ROW_NUMBER funciona en cualquier SELECT; lo que no se puede es filtrar por él en el mismo nivel.' },
            { text: 'No hace falta: valdría HAVING', why: 'HAVING filtra grupos de GROUP BY y también va antes que las funciones de ventana.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'sql-ventana-predict' },
    { id: 'a2', activity: 'sql-ventana-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`función OVER (…)` calcula sobre una ventana de filas y conserva todas las filas.',
    '`PARTITION BY` separa la ventana en grupos; `ORDER BY` ordena dentro de ella.',
    'ROW_NUMBER (1, 2, 3), RANK (1, 1, 3) y DENSE_RANK (1, 1, 2) difieren en los empates.',
    'No se puede filtrar por una función de ventana en WHERE: calcúlala en un WITH y filtra después.',
  ],
};

// ===================================================================== 8.2
const L_ACUMULADOS = {
  id: 'sql-acumulados', moduleId: 'sql-m8', code: '8.2', title: 'Acumulados, LAG y LEAD', minutes: 30, bonusXp: 30,
  teaser: '¿Cuánto llevamos vendido a cada fecha? ¿Cuántos días pasan entre un pedido y el siguiente del mismo cliente? Las ventanas ordenadas miran a las filas de antes y de después.',
  celebration: 'Ya calculas totales acumulados y comparas cada fila con la anterior o la siguiente.',
  objectives: ['Calcular un total acumulado con SUM() OVER (ORDER BY …)', 'Mirar la fila anterior con LAG y la siguiente con LEAD', 'Combinar LAG con fechas para medir intervalos', 'Conocer los marcos de ventana (ROWS BETWEEN)'],
  prerequisites: ['Lección 8.1'],
  steps: [
    {
      id: 'acumulado', title: 'Totales acumulados', concepts: ['sql-acumulados'],
      blocks: [
        { type: 'p', text: 'Si la ventana lleva **ORDER BY**, las funciones de agregado se calculan desde la primera fila **hasta la actual**. `SUM(…) OVER (ORDER BY fecha)` es un **total acumulado**. Primero, el total de cada pedido (WITH); después, cuánto se lleva vendido:' },
        { type: 'code', run: true, code: "WITH totales AS (\n  SELECT p.id, p.fecha, SUM(l.cantidad * l.precio_unidad) AS total\n  FROM pedidos p\n  JOIN lineas_pedido l ON l.pedido_id = p.id\n  WHERE p.estado <> 'cancelado'\n  GROUP BY p.id\n)\nSELECT id, fecha, total,\n       ROUND(SUM(total) OVER (ORDER BY fecha), 2) AS acumulado\nFROM totales\nORDER BY fecha;", pagina: 'tienda' },
        { type: 'p', text: 'Con **PARTITION BY**, el acumulado vuelve a empezar en cada grupo (por ejemplo, lo acumulado por cada cliente).' },
        {
          type: 'more', summary: 'Marcos de ventana: ROWS BETWEEN', items: [
            'Por defecto, con ORDER BY la ventana va del principio hasta la fila actual.',
            '`ROWS BETWEEN 2 PRECEDING AND CURRENT ROW` usa solo las dos filas anteriores y la actual: una **media móvil** de 3.',
            '`ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING`: toda la partición.',
          ],
        },
        {
          type: 'check', id: 'sql-q-acumulado', concept: 'sql-acumulados', mode: 'choice',
          question: 'Con ventas de 10, 20 y 5 (en ese orden), ¿qué da `SUM(ventas) OVER (ORDER BY orden)`?',
          options: [
            { text: '10, 30, 35', correct: true },
            { text: '35, 35, 35', why: 'Eso sería `SUM(ventas) OVER ()`, sin ORDER BY: el total de toda la tabla.' },
            { text: '10, 20, 5', why: 'Eso son las ventas sueltas. El acumulado suma todas las anteriores.' },
          ],
        },
      ],
    },
    {
      id: 'lag', title: 'LAG y LEAD: la fila de antes y la de después', concepts: ['sql-acumulados'],
      blocks: [
        { type: 'p', text: '`LAG(col)` da el valor de la **fila anterior** de la ventana y `LEAD(col)`, el de la **siguiente** (NULL si no hay). Cada pedido junto a la fecha del pedido anterior **del mismo cliente**:' },
        { type: 'code', run: true, code: 'SELECT cliente_id, id, fecha,\n       LAG(fecha) OVER (PARTITION BY cliente_id ORDER BY fecha) AS pedido_anterior\nFROM pedidos\nORDER BY cliente_id, fecha;', pagina: 'tienda' },
        { type: 'p', text: 'Con julianday, cuántos días pasan entre un pedido y el anterior:' },
        { type: 'code', run: true, code: 'SELECT cliente_id, id, fecha,\n       CAST(julianday(fecha) - julianday(LAG(fecha) OVER (PARTITION BY cliente_id ORDER BY fecha)) AS INTEGER) AS dias\nFROM pedidos\nWHERE cliente_id = 1\nORDER BY fecha;', pagina: 'tienda' },
        { type: 'p', text: '`LAG(col, n)` mira n filas atrás, y `LAG(col, 1, 0)` pone 0 en lugar de NULL cuando no hay fila anterior.' },
        {
          type: 'check', id: 'sql-q-lag', concept: 'sql-acumulados', mode: 'choice',
          question: '¿Qué devuelve LAG en la **primera** fila de cada partición?',
          options: [
            { text: 'NULL (o el valor por defecto que le pases)', correct: true },
            { text: 'El valor de la última fila de la partición anterior', why: 'Cada partición es independiente: la primera fila no tiene anterior.' },
            { text: 'Su propio valor', why: 'LAG mira la fila anterior; si no la hay, da NULL.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'sql-acumulado-complete' },
    { id: 'a2', activity: 'sql-lag-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`SUM(x) OVER (ORDER BY …)`: total acumulado hasta cada fila.',
    '`LAG(col)` / `LEAD(col)`: el valor de la fila anterior / siguiente de la ventana (NULL si no hay).',
    'Con PARTITION BY, los acumulados y los LAG empiezan de nuevo en cada grupo.',
    '`ROWS BETWEEN …` define el marco: por ejemplo, una media móvil.',
  ],
};

// ===================================================================== 8.3
const L_PROYECTO = {
  id: 'sql-proyecto', moduleId: 'sql-m8', code: '8.3', title: 'Proyecto final: el informe de ventas', minutes: 45, bonusXp: 60,
  teaser: 'La dirección de la tienda quiere un informe mensual de ventas. Es el tipo de consulta que se escribe en una empresa de verdad, y lo vas a construir paso a paso con todo lo que has aprendido.',
  celebration: '¡Has terminado la parte de consultas del curso de SQL! Has construido por pasos un informe real con JOIN, GROUP BY, WITH y funciones de ventana.',
  objectives: ['Descomponer un informe en pasos', 'Construir cada paso y comprobarlo antes de seguir', 'Juntar JOIN, GROUP BY, WITH y funciones de ventana en una consulta', 'Revisar el resultado con ojo crítico'],
  prerequisites: ['Lecciones 8.1 y 8.2'],
  steps: [
    {
      id: 'plan', title: 'El encargo y el plan', concepts: ['sql-proyecto'],
      blocks: [
        { type: 'p', text: 'El encargo: «Queremos ver, **mes a mes**, cuántos pedidos hemos tenido, cuánto hemos vendido y cuánto llevamos vendido desde el primer mes. Los pedidos **cancelados** no cuentan».' },
        { type: 'p', text: 'Antes de escribir nada, descompón: ¿de qué tablas sale cada dato? El mes y el estado están en `pedidos`; el dinero, en `lineas_pedido`. Plan en tres pasos:' },
        {
          type: 'five', items: {
            'Paso 1': 'Unir pedidos con sus líneas, sin los cancelados, y sacar el mes de cada pedido.',
            'Paso 2': 'Agrupar por mes: pedidos distintos y suma de las ventas.',
            'Paso 3': 'Añadir el acumulado con una función de ventana.',
          },
        },
        {
          type: 'check', id: 'sql-q-plan', concept: 'sql-proyecto', mode: 'choice',
          question: 'Al unir pedidos con sus líneas, ¿cómo hay que contar los pedidos de cada mes?',
          options: [
            { text: 'Con COUNT(DISTINCT p.id)', correct: true },
            { text: 'Con COUNT(*)', why: 'Tras el JOIN, cada pedido aparece una vez por línea: COUNT(*) contaría líneas.' },
            { text: 'Con SUM(p.id)', why: 'Sumaría los números de pedido, que no significan nada.' },
          ],
        },
      ],
    },
    {
      id: 'pasos', title: 'Construir y comprobar cada paso', concepts: ['sql-proyecto'],
      blocks: [
        { type: 'p', text: '**Paso 1.** Ejecuta y comprueba que no hay cancelados y que el mes sale bien:' },
        { type: 'code', run: true, code: "SELECT p.id, strftime('%Y-%m', p.fecha) AS mes, p.estado,\n       l.cantidad * l.precio_unidad AS importe\nFROM pedidos p\nJOIN lineas_pedido l ON l.pedido_id = p.id\nWHERE p.estado <> 'cancelado'\nORDER BY p.fecha;", pagina: 'tienda' },
        { type: 'p', text: '**Paso 2.** Agrupa por mes. Comprueba un mes a mano: en marzo hubo dos pedidos (83.75 € y 123.50 €).' },
        { type: 'code', run: true, code: "SELECT strftime('%Y-%m', p.fecha) AS mes,\n       COUNT(DISTINCT p.id) AS pedidos,\n       SUM(l.cantidad * l.precio_unidad) AS ventas\nFROM pedidos p\nJOIN lineas_pedido l ON l.pedido_id = p.id\nWHERE p.estado <> 'cancelado'\nGROUP BY mes\nORDER BY mes;", pagina: 'tienda' },
        { type: 'p', text: '**Paso 3** te toca a ti: mete el paso 2 en un WITH y añade el acumulado. Redondea `ventas` y `acumulado` a 2 decimales.' },
        { type: 'callout', tone: 'tip', title: 'Revisar con ojo crítico', text: 'Cuando termines, comprueba: ¿la última cifra del acumulado es la suma de todas las ventas? ¿Faltan meses (meses sin pedidos)? ¿Has contado bien los pedidos? Un informe que «parece bien» puede estar mal.' },
      ],
    },
    { id: 'a1', activity: 'sql-proyecto-informe' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Antes de escribir: de qué tablas sale cada dato y en qué pasos se calcula.',
    'Construye un paso, ejecútalo y compruébalo antes de añadir el siguiente.',
    'WITH convierte los pasos en una consulta legible.',
    'Revisa el resultado: totales que cuadran, filas que faltan, cosas contadas dos veces.',
  ],
};

export const LESSONS_M8 = [L_VENTANA, L_ACUMULADOS, L_PROYECTO];

export const ACTIVITIES_M8 = conBase({
  // ---------- 8.1
  'sql-ventana-predict': {
    id: 'sql-ventana-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'Rankings',
    title: 'El ranking de salidas', difficulty: 2, xp: 15, concepts: ['sql-ranking'], pagina: 'motos',
    prompt: 'Salidas de cada socia: Lunakiri 4; Carmen, Iris, Rocío y Valeria 2 cada una; Nerea 1. **¿Qué puesto le da RANK a Nerea?**',
    code: 'SELECT s.nombre, COUNT(*) AS salidas,\n       RANK() OVER (ORDER BY COUNT(*) DESC) AS puesto\nFROM socias s\nJOIN salidas sa ON sa.socia_id = s.id\nGROUP BY s.id;',
    options: [
      { text: '6', correct: true },
      { text: '3', concept: 'sql-ranking', why: 'Ese sería con DENSE_RANK (1, 2, 3). RANK se salta los puestos que ocupan las empatadas.' },
      { text: '1', concept: 'sql-ranking', why: 'ORDER BY COUNT(*) DESC pone primero a quien más salidas tiene: Nerea es la última.' },
      { text: 'Da error: no se puede usar COUNT(*) dentro de OVER', concept: 'sql-ventana', why: 'Sí se puede: las funciones de ventana se calculan después de agrupar, así que pueden ordenar por un agregado.' },
    ],
    explain: ['Lunakiri es la 1.ª.', 'Las cuatro con 2 salidas empatan en el puesto 2 y ocupan del 2 al 5.', 'RANK se salta esos puestos: Nerea es la 6.ª.'],
  },
  'sql-ventana-build': {
    id: 'sql-ventana-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'Rankings',
    title: 'El libro más largo de cada género', difficulty: 3, xp: 30, concepts: ['sql-ranking', 'sql-with'], pagina: 'biblioteca',
    statement: 'Usando una **función de ventana**, muestra el `genero`, el `titulo` y las `paginas` del libro **más largo de cada género**. Ordena por género.',
    starter: '-- Escribe aquí tu consulta\n',
    spec: {
      solucion: 'WITH r AS (SELECT genero, titulo, paginas, ROW_NUMBER() OVER (PARTITION BY genero ORDER BY paginas DESC) AS n FROM libros) SELECT genero, titulo, paginas FROM r WHERE n = 1 ORDER BY genero;', variantes: [OTROS_DATOS.biblioteca],
      must: [{ re: '\\bover\\s*\\(', flags: 'i', msg: 'El enunciado pide hacerlo con una función de ventana (ROW_NUMBER, RANK… con OVER).', title: 'Hazlo con una función de ventana', category: 'comprension' }],
    },
    hints: [
      { level: 'Orientación', text: 'Numera los libros dentro de cada género, del más largo al más corto, y quédate con el número 1.' },
      { level: 'Razonamiento', text: '`ROW_NUMBER() OVER (PARTITION BY genero ORDER BY paginas DESC)` numera dentro de cada género. Como no se puede filtrar por él en el WHERE, calcúlalo en un WITH.' },
      { level: 'Pseudocódigo', text: 'WITH r = libros con n = número dentro del género, por páginas de mayor a menor\nSELECT genero, titulo, paginas FROM r WHERE n = 1 ORDER BY genero', pre: true },
      { level: 'Ayuda técnica', text: '`WITH r AS (SELECT genero, titulo, paginas, ROW_NUMBER() OVER (PARTITION BY genero ORDER BY paginas DESC) AS n FROM libros) SELECT genero, titulo, paginas FROM r WHERE n = 1 ORDER BY genero;`' },
    ],
    solution: { code: 'WITH r AS (\n  SELECT genero, titulo, paginas,\n         ROW_NUMBER() OVER (PARTITION BY genero ORDER BY paginas DESC) AS n\n  FROM libros\n)\nSELECT genero, titulo, paginas\nFROM r\nWHERE n = 1\nORDER BY genero;', explanation: 'PARTITION BY reinicia la numeración en cada género; el 1 es el más largo. El filtro va fuera, en la consulta que usa el WITH.' },
    reference: ['SELECT genero, titulo, paginas FROM (SELECT genero, titulo, paginas, RANK() OVER (PARTITION BY genero ORDER BY paginas DESC) AS puesto FROM libros) WHERE puesto = 1 ORDER BY genero;'],
    wrongs: [{ code: 'WITH r AS (SELECT genero, titulo, paginas, ROW_NUMBER() OVER (PARTITION BY genero ORDER BY paginas) AS n FROM libros) SELECT genero, titulo, paginas FROM r WHERE n = 1 ORDER BY genero;', category: 'logica' }],
  },

  // ---------- 8.2
  'sql-acumulado-complete': {
    id: 'sql-acumulado-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: 'Acumulados',
    title: 'Kilómetros acumulados', difficulty: 2, xp: 20, concepts: ['sql-acumulados'], pagina: 'motos',
    statement: 'Completa la consulta para que `km_acumulados` muestre los kilómetros que lleva el club **sumando las rutas por orden de `id`**.',
    starter: 'SELECT id, nombre, km,\n       ___(km) OVER (___ ___ id) AS km_acumulados\nFROM rutas\nORDER BY id;',
    spec: { blanks: true, solucion: 'SELECT id, nombre, km, SUM(km) OVER (ORDER BY id) AS km_acumulados FROM rutas ORDER BY id;', nombres: true, variantes: [{ label: 'Con otra ruta', sql: "INSERT INTO rutas VALUES (6, 'Vuelta a la isla', 95, 'fácil');" }] },
    hints: [
      { level: 'Orientación', text: 'Un total acumulado es una suma con una ventana ordenada.' },
      { level: 'Razonamiento', text: 'La función es SUM; dentro de OVER, el orden en que se van sumando las filas.' },
      { level: 'Pseudocódigo', text: 'SUMA(km) SOBRE (ORDENAR POR id)', pre: true },
      { level: 'Ayuda técnica', text: '`SUM(km) OVER (ORDER BY id) AS km_acumulados`' },
    ],
    solution: { code: 'SELECT id, nombre, km,\n       SUM(km) OVER (ORDER BY id) AS km_acumulados\nFROM rutas\nORDER BY id;', explanation: 'Con ORDER BY en la ventana, SUM suma desde la primera ruta hasta la actual.' },
    wrongs: [{ code: 'SELECT id, nombre, km, SUM(km) OVER () AS km_acumulados FROM rutas ORDER BY id;', category: 'logica' }],
  },
  'sql-lag-build': {
    id: 'sql-lag-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'LAG',
    title: '¿Cada cuánto compra cada cliente?', difficulty: 3, xp: 30, concepts: ['sql-acumulados', 'sql-f-fechas'], pagina: 'tienda',
    statement: 'Para cada pedido, muestra el `cliente_id`, el `id` del pedido, su `fecha` y los **días desde el pedido anterior del mismo cliente** (`dias`, como número entero; NULL si es su primer pedido). Ordena por cliente y fecha.',
    starter: '-- Escribe aquí tu consulta\n',
    spec: {
      solucion: 'SELECT cliente_id, id, fecha, CAST(julianday(fecha) - julianday(LAG(fecha) OVER (PARTITION BY cliente_id ORDER BY fecha)) AS INTEGER) AS dias FROM pedidos ORDER BY cliente_id, fecha;', nombres: true, variantes: [MAS_PEDIDOS],
      misconceptions: [{ sql: 'SELECT cliente_id, id, fecha, CAST(julianday(fecha) - julianday(LAG(fecha) OVER (ORDER BY fecha)) AS INTEGER) AS dias FROM pedidos ORDER BY cliente_id, fecha;', title: 'Comparas con el pedido anterior de otro cliente', msg: 'Sin PARTITION BY, LAG mira el pedido anterior de toda la tienda. Para mirar el anterior del mismo cliente: `OVER (PARTITION BY cliente_id ORDER BY fecha)`.', category: 'logica' }],
    },
    hints: [
      { level: 'Orientación', text: 'LAG da la fecha del pedido anterior; julianday convierte las fechas para poder restarlas.' },
      { level: 'Razonamiento', text: 'La ventana tiene que separar por cliente (PARTITION BY cliente_id) y recorrer por fecha (ORDER BY fecha). La resta va dentro de CAST(… AS INTEGER).' },
      { level: 'Pseudocódigo', text: 'dias = entero( julianday(fecha) − julianday(fecha anterior del mismo cliente) )\nORDER BY cliente_id, fecha', pre: true },
      { level: 'Ayuda técnica', text: '`CAST(julianday(fecha) - julianday(LAG(fecha) OVER (PARTITION BY cliente_id ORDER BY fecha)) AS INTEGER) AS dias`' },
    ],
    solution: { code: 'SELECT cliente_id, id, fecha,\n       CAST(julianday(fecha)\n            - julianday(LAG(fecha) OVER (PARTITION BY cliente_id ORDER BY fecha)) AS INTEGER) AS dias\nFROM pedidos\nORDER BY cliente_id, fecha;', explanation: 'LAG trae la fecha anterior del mismo cliente; en su primer pedido es NULL y la resta también.' },
    wrongs: [{ code: 'SELECT cliente_id, id, fecha, CAST(julianday(fecha) - julianday(LAG(fecha) OVER (ORDER BY fecha)) AS INTEGER) AS dias FROM pedidos ORDER BY cliente_id, fecha;', category: 'logica' }],
  },

  // ---------- 8.3 · Proyecto final
  'sql-proyecto-informe': {
    id: 'sql-proyecto-informe', type: 'code', variant: 'build', kindLabel: 'Proyecto final', topic: 'Proyecto',
    title: 'El informe mensual de ventas', difficulty: 3, xp: 80, concepts: ['sql-proyecto', 'sql-acumulados', 'sql-with', 'sql-varias-tablas'], pagina: 'tienda',
    statement: 'Escribe el informe mensual de ventas **sin contar los pedidos cancelados**. Una fila por mes, ordenadas por mes, con:\n\n- `mes`: en formato `AAAA-MM` (por ejemplo, `2025-03`)\n- `pedidos`: cuántos pedidos distintos\n- `ventas`: la suma de `cantidad × precio_unidad`, redondeada a 2 decimales\n- `acumulado`: lo vendido desde el primer mes hasta ese mes, redondeado a 2 decimales',
    starter: "-- Paso 1 y 2 en un WITH; paso 3, el acumulado\nWITH por_mes AS (\n  \n)\nSELECT …",
    spec: {
      solucion: "WITH por_mes AS (SELECT strftime('%Y-%m', p.fecha) AS mes, COUNT(DISTINCT p.id) AS pedidos, SUM(l.cantidad * l.precio_unidad) AS ventas FROM pedidos p JOIN lineas_pedido l ON l.pedido_id = p.id WHERE p.estado <> 'cancelado' GROUP BY mes) SELECT mes, pedidos, ROUND(ventas, 2) AS ventas, ROUND(SUM(ventas) OVER (ORDER BY mes), 2) AS acumulado FROM por_mes ORDER BY mes;",
      nombres: true, variantes: [MAS_PEDIDOS, { label: 'Con un año nuevo', sql: "INSERT INTO pedidos VALUES (30, 2, '2026-01-07', 'entregado'); INSERT INTO lineas_pedido VALUES (30, 5, 10, 7.95);" }],
      misconceptions: [
        { sql: "WITH por_mes AS (SELECT strftime('%Y-%m', p.fecha) AS mes, COUNT(*) AS pedidos, SUM(l.cantidad * l.precio_unidad) AS ventas FROM pedidos p JOIN lineas_pedido l ON l.pedido_id = p.id WHERE p.estado <> 'cancelado' GROUP BY mes) SELECT mes, pedidos, ROUND(ventas, 2) AS ventas, ROUND(SUM(ventas) OVER (ORDER BY mes), 2) AS acumulado FROM por_mes ORDER BY mes;", title: 'Cuentas líneas, no pedidos', msg: 'Tras unir con las líneas, cada pedido sale una vez por línea. Cuenta los pedidos con `COUNT(DISTINCT p.id)`.', category: 'logica' },
        { sql: "WITH por_mes AS (SELECT strftime('%Y-%m', p.fecha) AS mes, COUNT(DISTINCT p.id) AS pedidos, SUM(l.cantidad * l.precio_unidad) AS ventas FROM pedidos p JOIN lineas_pedido l ON l.pedido_id = p.id GROUP BY mes) SELECT mes, pedidos, ROUND(ventas, 2) AS ventas, ROUND(SUM(ventas) OVER (ORDER BY mes), 2) AS acumulado FROM por_mes ORDER BY mes;", title: 'Se cuelan los pedidos cancelados', msg: 'El encargo dice que los cancelados no cuentan: `WHERE p.estado <> \'cancelado\'` antes de agrupar.', category: 'comprension' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Sigue el plan de la lección: en el WITH, los pasos 1 y 2 (unir, filtrar y agrupar por mes); fuera, el paso 3 (el acumulado).' },
      { level: 'Razonamiento', text: "El mes sale de `strftime('%Y-%m', p.fecha)`. Pedidos distintos: `COUNT(DISTINCT p.id)`. El acumulado es `SUM(ventas) OVER (ORDER BY mes)`, calculado sobre las ventas del WITH. Redondea al final." },
      { level: 'Pseudocódigo', text: "WITH por_mes = (mes, pedidos distintos, suma de ventas)\n  de pedidos ⨝ líneas, sin cancelados, agrupado por mes\nSELECT mes, pedidos, ventas redondeadas,\n       acumulado de ventas por orden de mes (redondeado)\nFROM por_mes ORDER BY mes", pre: true },
      { level: 'Ayuda técnica', text: "`WITH por_mes AS (SELECT strftime('%Y-%m', p.fecha) AS mes, COUNT(DISTINCT p.id) AS pedidos, SUM(l.cantidad * l.precio_unidad) AS ventas FROM pedidos p JOIN lineas_pedido l ON l.pedido_id = p.id WHERE p.estado <> 'cancelado' GROUP BY mes) SELECT mes, pedidos, ROUND(ventas, 2) AS ventas, ROUND(SUM(ventas) OVER (ORDER BY mes), 2) AS acumulado FROM por_mes ORDER BY mes;`" },
    ],
    solution: { code: "WITH por_mes AS (\n  SELECT strftime('%Y-%m', p.fecha) AS mes,\n         COUNT(DISTINCT p.id) AS pedidos,\n         SUM(l.cantidad * l.precio_unidad) AS ventas\n  FROM pedidos p\n  JOIN lineas_pedido l ON l.pedido_id = p.id\n  WHERE p.estado <> 'cancelado'\n  GROUP BY mes\n)\nSELECT mes,\n       pedidos,\n       ROUND(ventas, 2) AS ventas,\n       ROUND(SUM(ventas) OVER (ORDER BY mes), 2) AS acumulado\nFROM por_mes\nORDER BY mes;", explanation: 'El WITH junta los pasos 1 y 2: une, quita los cancelados y agrupa por mes contando pedidos distintos. La consulta final añade el acumulado con una función de ventana ordenada por mes. Con `%Y-%m`, enero de 2026 va detrás de diciembre de 2025.' },
    reference: ["SELECT mes, pedidos, ROUND(ventas, 2) AS ventas, ROUND(SUM(ventas) OVER (ORDER BY mes), 2) AS acumulado FROM (SELECT substr(p.fecha, 1, 7) AS mes, COUNT(DISTINCT p.id) AS pedidos, SUM(l.cantidad * l.precio_unidad) AS ventas FROM pedidos p JOIN lineas_pedido l ON l.pedido_id = p.id WHERE p.estado != 'cancelado' GROUP BY 1) ORDER BY mes;"],
    wrongs: [
      { code: "WITH por_mes AS (SELECT strftime('%Y-%m', p.fecha) AS mes, COUNT(*) AS pedidos, SUM(l.cantidad * l.precio_unidad) AS ventas FROM pedidos p JOIN lineas_pedido l ON l.pedido_id = p.id WHERE p.estado <> 'cancelado' GROUP BY mes) SELECT mes, pedidos, ROUND(ventas, 2) AS ventas, ROUND(SUM(ventas) OVER (ORDER BY mes), 2) AS acumulado FROM por_mes ORDER BY mes;", category: 'logica' },
      { code: "WITH por_mes AS (SELECT strftime('%m', p.fecha) AS mes, COUNT(DISTINCT p.id) AS pedidos, SUM(l.cantidad * l.precio_unidad) AS ventas FROM pedidos p JOIN lineas_pedido l ON l.pedido_id = p.id WHERE p.estado <> 'cancelado' GROUP BY mes) SELECT mes, pedidos, ROUND(ventas, 2) AS ventas, ROUND(SUM(ventas) OVER (ORDER BY mes), 2) AS acumulado FROM por_mes ORDER BY mes;", category: 'logica' },
    ],
  },
});

export const REVIEW_M8 = [
  { id: 'sql-r-over', concept: 'sql-ventana', mode: 'choice', question: '¿Qué diferencia a `AVG(precio) OVER (PARTITION BY categoria)` de `GROUP BY categoria`?', options: [{ text: 'Conserva todas las filas', correct: true }, { text: 'Calcula otra media' }, { text: 'Solo funciona con números enteros' }], explain: 'La media es la misma; la ventana no junta las filas.' },
  { id: 'sql-r-dense', concept: 'sql-ranking', mode: 'choice', question: 'Con dos empatadas en primer lugar, DENSE_RANK da…', options: [{ text: '1, 1, 2', correct: true }, { text: '1, 1, 3' }, { text: '1, 2, 3' }], explain: 'RANK daría 1, 1, 3 y ROW_NUMBER 1, 2, 3.' },
  { id: 'sql-r-topn', concept: 'sql-ranking', mode: 'choice', question: 'Para quedarte con los 3 primeros de cada grupo…', options: [{ text: 'ROW_NUMBER en un WITH y WHERE n <= 3 fuera', correct: true }, { text: 'WHERE ROW_NUMBER() OVER (…) <= 3' }, { text: 'LIMIT 3' }], explain: 'Las funciones de ventana no pueden ir en WHERE; LIMIT corta el total, no cada grupo.' },
  { id: 'sql-r-acumulado', concept: 'sql-acumulados', mode: 'choice', question: '`SUM(x) OVER (ORDER BY fecha)` calcula…', options: [{ text: 'el total acumulado hasta cada fila', correct: true }, { text: 'el total de toda la tabla en cada fila' }, { text: 'la suma de cada fecha por separado' }], explain: 'Sin ORDER BY sería el total; con ORDER BY, el acumulado.' },
  { id: 'sql-r-lag', concept: 'sql-acumulados', mode: 'text', question: '¿Qué función da el valor de la fila anterior de la ventana?', answer: 'LAG', explain: 'LEAD da el de la siguiente.' },
];
