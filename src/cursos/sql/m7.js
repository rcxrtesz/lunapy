// SQL · Consultas · Módulo 7 · Subconsultas, WITH y conjuntos.
// W3Schools: EXISTS · ANY / ALL · UNION · UNION ALL. Además: subconsultas en WHERE, FROM y SELECT,
// correlacionadas, la trampa de NOT IN con NULL, WITH (CTE) y WITH RECURSIVE, INTERSECT y EXCEPT.
// Requisito: módulo 6.
import { conBase, OTROS_DATOS } from './comun.js';

export const CONCEPTS_M7 = {
  'sql-subconsultas': { name: 'Subconsultas en WHERE: comparar, IN y EXISTS', short: 'Subconsultas' },
  'sql-sub-from': { name: 'Subconsultas en FROM y en SELECT', short: 'Tablas derivadas' },
  'sql-with': { name: 'Consultas con nombre: WITH (y RECURSIVE)', short: 'WITH' },
  'sql-conjuntos': { name: 'UNION, INTERSECT y EXCEPT', short: 'Conjuntos' },
};

const MAS_PEDIDOS = { label: 'Con más pedidos', sql: "INSERT INTO pedidos VALUES (20, 6, '2025-11-25', 'entregado'), (21, 10, '2025-11-28', 'pendiente');\nINSERT INTO lineas_pedido VALUES (20, 4, 1, 249.00), (21, 2, 2, 89.00);" };

// ===================================================================== 7.1
const L_SUB = {
  id: 'sql-subconsultas', moduleId: 'sql-m7', code: '7.1', title: 'Subconsultas en WHERE', minutes: 30, bonusXp: 30,
  teaser: '¿Qué productos cuestan más que la media? ¿Qué clientes tienen algún pedido pendiente? A veces, para filtrar, primero hay que calcular algo: una consulta dentro de otra.',
  celebration: 'Ya filtras con subconsultas: comparando con un valor calculado, con IN, con EXISTS… y sabes por qué NOT IN puede fallar con un NULL.',
  objectives: ['Comparar con el resultado de otra consulta', 'Filtrar con IN y NOT IN (SELECT …)', 'Usar EXISTS y NOT EXISTS', 'Evitar la trampa de NOT IN con NULL'],
  prerequisites: ['Módulo 6'],
  steps: [
    {
      id: 'escalar', title: 'Comparar con un valor calculado', concepts: ['sql-subconsultas'],
      blocks: [
        { type: 'p', text: 'Una **subconsulta** es un SELECT entre paréntesis dentro de otra consulta. Si devuelve **un solo valor**, se puede usar como si fuera un número. Productos más caros que la media:' },
        { type: 'code', run: true, code: 'SELECT nombre, precio\nFROM productos\nWHERE precio > (SELECT AVG(precio) FROM productos);', pagina: 'tienda' },
        { type: 'p', text: 'Primero se calcula la subconsulta (la media, 50.12 €) y después se compara cada producto con ella. Así se responde, por fin, «¿cuál es el producto más caro?» sin trucos:' },
        { type: 'code', run: true, code: 'SELECT nombre, precio\nFROM productos\nWHERE precio = (SELECT MAX(precio) FROM productos);', pagina: 'tienda' },
        { type: 'callout', tone: 'warn', title: 'Un solo valor', text: 'Con `=`, `>` o `<`, la subconsulta tiene que devolver **una fila y una columna**. Si devuelve varias, MariaDB da el error «Subquery returns more than 1 row» (SQLite, en cambio, se queda con la primera sin avisar). Si puede haber varias, usa IN.' },
        {
          type: 'check', id: 'sql-q-escalar', concept: 'sql-subconsultas', mode: 'choice',
          question: 'En `WHERE precio > (SELECT AVG(precio) FROM productos)`, ¿cuántas veces hace falta calcular la media?',
          options: [
            { text: 'Una: es la misma para todas las filas', correct: true },
            { text: 'Una por cada producto', why: 'La subconsulta no depende de cada fila: la media es la misma para todos.' },
            { text: 'Ninguna: AVG no se puede usar en WHERE', why: 'AVG no puede ir **directamente** en WHERE, pero dentro de una subconsulta sí: la subconsulta es una consulta completa.' },
          ],
        },
      ],
    },
    {
      id: 'in-exists', title: 'IN y EXISTS', concepts: ['sql-subconsultas'],
      blocks: [
        { type: 'p', text: 'Si la subconsulta devuelve **una lista**, se usa con **IN**. Clientes con algún pedido pendiente:' },
        { type: 'code', run: true, code: "SELECT nombre\nFROM clientes\nWHERE id IN (SELECT cliente_id FROM pedidos WHERE estado = 'pendiente');", pagina: 'tienda' },
        { type: 'p', text: '**EXISTS** pregunta si la subconsulta devuelve **alguna fila**. Suele ser **correlacionada**: usa una columna de la consulta de fuera (`c.id`) y se evalúa para cada fila. Lo mismo, con EXISTS:' },
        { type: 'code', run: true, code: "SELECT c.nombre\nFROM clientes c\nWHERE EXISTS (\n  SELECT 1 FROM pedidos p\n  WHERE p.cliente_id = c.id AND p.estado = 'pendiente'\n);", pagina: 'tienda' },
        { type: 'p', text: 'El `SELECT 1` es una costumbre: a EXISTS solo le importa si hay filas, no qué columnas tienen.' },
        { type: 'p', text: '**ALL** y **ANY** comparan con una lista: `cc > ALL (…)` es «mayor que **todos**» y `cc > ANY (…)` es «mayor que **alguno**». Las motos con más cilindrada que todas las Honda:' },
        { type: 'code', run: true, code: "SELECT modelo, cc\nFROM motos\nWHERE cc > ALL (SELECT cc FROM motos WHERE marca = 'Honda');", pagina: 'motos' },
        {
          type: 'more', summary: 'Lo mismo sin ANY ni ALL', items: [
            '`> ALL (…)` es `> (SELECT MAX(…) …)`: mayor que todos es mayor que el máximo.',
            '`> ANY (…)` es `> (SELECT MIN(…) …)`, y `= ANY (…)` es lo mismo que IN.',
            'Estas formas funcionan en todas las bases de datos; SQLite, por ejemplo, no tiene ANY ni ALL.',
          ],
        },
        {
          type: 'check', id: 'sql-q-exists', concept: 'sql-subconsultas', mode: 'choice',
          question: '¿Qué hace `WHERE NOT EXISTS (SELECT 1 FROM pedidos p WHERE p.cliente_id = c.id)`?',
          options: [
            { text: 'Deja los clientes que no tienen ningún pedido', correct: true },
            { text: 'Deja los clientes cuyo id no es 1', why: 'El `1` no se compara con nada: EXISTS solo mira si la subconsulta encuentra filas.' },
            { text: 'Da error porque c.id no está en la subconsulta', why: 'Una subconsulta correlacionada puede usar columnas de la consulta de fuera: así funciona EXISTS.' },
          ],
        },
      ],
    },
    {
      id: 'not-in', title: 'La trampa de NOT IN', concepts: ['sql-subconsultas', 'sql-null'],
      blocks: [
        { type: 'p', text: 'Queremos los autores que **no** tienen ni novelas ni libros de cuentos. Son cuatro (Cervantes, Austen, Le Guin y Lindo). Ejecuta:' },
        { type: 'code', run: true, code: "SELECT nombre\nFROM autores\nWHERE id NOT IN (\n  SELECT autor_id FROM libros\n  WHERE genero IN ('Novela', 'Cuentos')\n);", pagina: 'biblioteca' },
        { type: 'p', text: '¡Ninguno! La antología de cuentos no tiene autor: la subconsulta devuelve un **NULL**. Y `5 NOT IN (1, 2, NULL)` es «desconocido» (quizá el NULL era un 5), así que WHERE descarta **todas** las filas. Con NOT EXISTS no pasa:' },
        { type: 'code', run: true, code: "SELECT a.nombre\nFROM autores a\nWHERE NOT EXISTS (\n  SELECT 1 FROM libros l\n  WHERE l.autor_id = a.id AND l.genero IN ('Novela', 'Cuentos')\n);", pagina: 'biblioteca' },
        { type: 'callout', tone: 'tip', title: 'La regla práctica', text: 'Para «los que no están en…», usa **NOT EXISTS** (o un LEFT JOIN con IS NULL). Si usas NOT IN, asegúrate de que la subconsulta no puede devolver NULL: `WHERE autor_id IS NOT NULL`.' },
        {
          type: 'check', id: 'sql-q-notin', concept: 'sql-subconsultas', mode: 'choice',
          question: 'Si la subconsulta de un `NOT IN` devuelve algún NULL, el resultado es…',
          options: [
            { text: 'ninguna fila', correct: true },
            { text: 'el mismo que si el NULL no estuviera', why: 'Ojalá. Con el NULL, cada comparación es «desconocida» y WHERE descarta todo.' },
            { text: 'un error', why: 'No hay error, y eso es lo peligroso: simplemente no sale nada.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'sql-sub-predict' },
    { id: 'a2', activity: 'sql-sub-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Una subconsulta es un SELECT entre paréntesis dentro de otra consulta.',
    'Con `=`, `>`, `<`: tiene que devolver un solo valor. Con `IN`: una lista.',
    '`EXISTS (…)`: ¿hay alguna fila? Suele ser correlacionada (usa columnas de fuera).',
    '`NOT IN` con un NULL en la lista no devuelve nada: usa `NOT EXISTS`.',
    '`> ALL (…)`: mayor que todos (como `> MAX`); `> ANY (…)`: mayor que alguno (como `> MIN`).',
  ],
};

// ===================================================================== 7.2
const L_FROM = {
  id: 'sql-sub-from', moduleId: 'sql-m7', code: '7.2', title: 'Subconsultas en FROM y en SELECT', minutes: 25, bonusXp: 25,
  teaser: 'El resultado de una consulta es otra tabla, así que se puede consultar a su vez. Y una subconsulta también puede calcular una columna fila a fila.',
  celebration: 'Ya usas resultados de consultas como tablas (en FROM) y calculas columnas con subconsultas (en SELECT).',
  objectives: ['Usar una subconsulta como tabla en FROM', 'Resumir un resumen (la media de los totales)', 'Calcular una columna con una subconsulta en SELECT', 'Comparar cada fila con su grupo (subconsulta correlacionada)'],
  prerequisites: ['Lección 7.1'],
  steps: [
    {
      id: 'from', title: 'Una consulta como tabla', concepts: ['sql-sub-from'],
      blocks: [
        { type: 'p', text: 'Una subconsulta en **FROM** (tabla derivada) se trata como una tabla más. Sirve para hacer un resumen **de un resumen**: ¿cuál es el importe medio de un pedido? Primero el total de cada pedido, después su media:' },
        { type: 'code', run: true, code: 'SELECT ROUND(AVG(total), 2) AS pedido_medio\nFROM (\n  SELECT pedido_id, SUM(cantidad * precio_unidad) AS total\n  FROM lineas_pedido\n  GROUP BY pedido_id\n) AS totales;', pagina: 'tienda' },
        { type: 'p', text: 'No se puede escribir `AVG(SUM(…))` directamente: hace falta calcular los totales en un paso y la media en otro. (Ponle un alias a la tabla derivada: algunas bases de datos lo exigen.)' },
        {
          type: 'check', id: 'sql-q-derivada', concept: 'sql-sub-from', mode: 'choice',
          question: '¿Por qué no vale `SELECT AVG(SUM(cantidad * precio_unidad)) FROM lineas_pedido GROUP BY pedido_id`?',
          options: [
            { text: 'Porque no se pueden anidar funciones de agregado: hacen falta dos pasos', correct: true },
            { text: 'Porque AVG no admite operaciones', why: 'AVG admite operaciones (`AVG(precio * 2)`). Lo que no se puede es meter un agregado dentro de otro.' },
            { text: 'Sí vale', why: 'Da error: «misuse of aggregate function SUM()».' },
          ],
        },
      ],
    },
    {
      id: 'select', title: 'Una subconsulta como columna', concepts: ['sql-sub-from'],
      blocks: [
        { type: 'p', text: 'En el SELECT, una subconsulta que devuelve un valor calcula una columna. Si es **correlacionada**, se calcula para cada fila. Pedidos de cada cliente, sin JOIN ni GROUP BY:' },
        { type: 'code', run: true, code: 'SELECT c.nombre,\n       (SELECT COUNT(*) FROM pedidos p WHERE p.cliente_id = c.id) AS pedidos\nFROM clientes c\nORDER BY c.id;', pagina: 'tienda' },
        { type: 'p', text: 'Las correlacionadas permiten comparar **cada fila con su propio grupo**. El producto más caro **de cada categoría**:' },
        { type: 'code', run: true, code: 'SELECT nombre, categoria, precio\nFROM productos p\nWHERE precio = (\n  SELECT MAX(precio) FROM productos\n  WHERE categoria = p.categoria\n)\nORDER BY categoria;', pagina: 'tienda' },
        { type: 'p', text: 'Para cada producto, la subconsulta busca el máximo **de su categoría** (`p.categoria`) y se queda con el producto si coincide.' },
        {
          type: 'check', id: 'sql-q-correlacionada', concept: 'sql-sub-from', mode: 'choice',
          question: '¿Qué hace que una subconsulta sea «correlacionada»?',
          options: [
            { text: 'Que usa una columna de la consulta de fuera', correct: true },
            { text: 'Que va dentro del SELECT', why: 'Puede ir en cualquier sitio. Lo que la hace correlacionada es que dependa de la fila de fuera.' },
            { text: 'Que usa un JOIN', why: 'No tiene nada que ver con JOIN.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'sql-from-complete' },
    { id: 'a2', activity: 'sql-from-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Una subconsulta en FROM es una tabla derivada: dale un alias.',
    'Sirve para resumir un resumen (los agregados no se pueden anidar).',
    'Una subconsulta en SELECT calcula una columna (un solo valor por fila).',
    'Correlacionada: usa columnas de fuera y se evalúa fila a fila; ideal para «el máximo de su grupo».',
  ],
};

// ===================================================================== 7.3
const L_WITH = {
  id: 'sql-with', moduleId: 'sql-m7', code: '7.3', title: 'WITH: consultas con nombre', minutes: 25, bonusXp: 25,
  teaser: 'Las subconsultas anidadas se vuelven difíciles de leer. WITH les pone nombre y las coloca delante, como si fueran pasos de una receta. Y con RECURSIVE, hasta generan filas.',
  celebration: 'Ya escribes consultas por pasos con WITH y generas series de números o fechas con WITH RECURSIVE.',
  objectives: ['Ponerle nombre a una subconsulta con WITH', 'Usar la misma consulta con nombre varias veces', 'Encadenar varios pasos con WITH', 'Generar series con WITH RECURSIVE'],
  prerequisites: ['Lección 7.2'],
  steps: [
    {
      id: 'with', title: 'Pasos con nombre', concepts: ['sql-with'],
      blocks: [
        { type: 'p', text: '**WITH nombre AS (consulta)** define una tabla temporal con nombre (en inglés, *CTE*: *common table expression*) que se puede usar en la consulta que va detrás. Pedidos por encima del importe medio:' },
        { type: 'code', run: true, code: 'WITH totales AS (\n  SELECT pedido_id, SUM(cantidad * precio_unidad) AS total\n  FROM lineas_pedido\n  GROUP BY pedido_id\n)\nSELECT pedido_id, total\nFROM totales\nWHERE total > (SELECT AVG(total) FROM totales)\nORDER BY total DESC;', pagina: 'tienda' },
        { type: 'p', text: 'Fíjate en que `totales` se usa **dos veces** (para listar y para la media) y solo se escribe una. Se pueden definir varias, separadas por comas, y cada una puede usar las anteriores:' },
        { type: 'code', run: true, code: "WITH activos AS (\n  SELECT * FROM pedidos WHERE estado <> 'cancelado'\n),\npor_cliente AS (\n  SELECT cliente_id, COUNT(*) AS pedidos FROM activos GROUP BY cliente_id\n)\nSELECT c.nombre, pc.pedidos\nFROM por_cliente pc\nJOIN clientes c ON c.id = pc.cliente_id\nORDER BY pc.pedidos DESC, c.nombre;", pagina: 'tienda' },
        {
          type: 'check', id: 'sql-q-with', concept: 'sql-with', mode: 'choice',
          question: '¿Qué ventaja tiene WITH frente a una subconsulta en FROM?',
          options: [
            { text: 'Se lee de arriba abajo, por pasos, y se puede reutilizar', correct: true },
            { text: 'Guarda la tabla para siempre en la base de datos', why: 'No: solo existe mientras se ejecuta esa consulta.' },
            { text: 'Hace cosas que una subconsulta no puede', why: 'Salvo la recursión, lo mismo se puede escribir con subconsultas. La ventaja es la claridad.' },
          ],
        },
      ],
    },
    {
      id: 'recursive', title: 'WITH RECURSIVE: generar filas', concepts: ['sql-with'],
      blocks: [
        { type: 'p', text: 'Con **RECURSIVE**, la consulta con nombre se usa a sí misma: empieza con unas filas iniciales y, con **UNION ALL**, añade filas nuevas a partir de las anteriores hasta que una condición la para:' },
        { type: 'code', run: true, code: 'WITH RECURSIVE n(x) AS (\n  SELECT 1                          -- punto de partida\n  UNION ALL\n  SELECT x + 1 FROM n WHERE x < 5   -- siguiente, hasta 5\n)\nSELECT x FROM n;', pagina: 'tienda' },
        { type: 'p', text: 'Muy útil con fechas: los días de una semana, aunque no haya pedidos en todos.' },
        { type: 'code', run: true, code: "WITH RECURSIVE dias(dia) AS (\n  SELECT '2025-12-01'\n  UNION ALL\n  SELECT DATE_ADD(dia, INTERVAL 1 DAY) FROM dias WHERE dia < '2025-12-07'\n)\nSELECT dia FROM dias;", pagina: 'tienda' },
        { type: 'callout', tone: 'warn', title: 'Que pare', text: 'Sin la condición del WHERE, la recursión no terminaría nunca. Moonix la cortaría a los 3 segundos; prueba a quitar el `WHERE x < 5` y verás el aviso.' },
        {
          type: 'check', id: 'sql-q-recursive', concept: 'sql-with', mode: 'text',
          question: 'Si en el primer ejemplo cambias `x < 5` por `x < 10`, ¿cuántas filas salen?', answer: '10',
          explain: 'Empieza en 1 y añade filas mientras x < 10: del 1 al 10.',
        },
      ],
    },
    { id: 'a1', activity: 'sql-with-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`WITH nombre AS (consulta) SELECT … FROM nombre`: una tabla temporal con nombre.',
    'Se pueden definir varias, separadas por comas, y usar cada una varias veces.',
    '`WITH RECURSIVE`: filas iniciales + `UNION ALL` + filas nuevas, hasta que el WHERE la pare.',
  ],
};

// ===================================================================== 7.4
const L_CONJUNTOS = {
  id: 'sql-conjuntos', moduleId: 'sql-m7', code: '7.4', title: 'Juntar resultados: UNION, INTERSECT y EXCEPT', minutes: 25, bonusXp: 25,
  teaser: 'JOIN junta columnas; UNION junta filas. Y con INTERSECT y EXCEPT te quedas con lo que dos consultas tienen en común… o con lo que una tiene y la otra no.',
  celebration: 'Ya combinas resultados con UNION, UNION ALL, INTERSECT y EXCEPT.',
  objectives: ['Juntar las filas de dos consultas con UNION y UNION ALL', 'Quedarse con lo común con INTERSECT', 'Restar resultados con EXCEPT', 'Respetar las reglas: mismas columnas y ORDER BY al final'],
  prerequisites: ['Lección 7.3'],
  steps: [
    {
      id: 'union', title: 'UNION y UNION ALL', concepts: ['sql-conjuntos'],
      blocks: [
        { type: 'p', text: '**UNION** pone las filas de una consulta debajo de las de otra y **quita las repetidas**. **UNION ALL** las deja todas (y es más rápido). Las dos consultas tienen que devolver **el mismo número de columnas**, de tipos compatibles:' },
        { type: 'code', run: true, code: "SELECT nombre, 'socia' AS tipo FROM socias\nUNION ALL\nSELECT nombre, 'ruta' FROM rutas\nORDER BY nombre;", pagina: 'motos' },
        { type: 'p', text: 'Los nombres de las columnas salen de la primera consulta, y el **ORDER BY** va una sola vez, al final, y ordena el resultado completo.' },
        { type: 'code', run: true, code: "SELECT ciudad FROM clientes WHERE ciudad IS NOT NULL\nUNION\nSELECT 'Barcelona'\nORDER BY ciudad;", pagina: 'tienda' },
        {
          type: 'check', id: 'sql-q-union', concept: 'sql-conjuntos', mode: 'text',
          question: 'La tabla clientes tiene 10 filas. ¿Cuántas filas da esta consulta?', code: 'SELECT ciudad FROM clientes\nUNION ALL\nSELECT ciudad FROM clientes;', answer: '20',
          explain: 'UNION ALL no quita repetidos: 10 + 10. Con UNION saldrían solo las 6 ciudades distintas (incluido NULL).',
        },
      ],
    },
    {
      id: 'intersect', title: 'INTERSECT y EXCEPT', concepts: ['sql-conjuntos'],
      blocks: [
        { type: 'p', text: '**INTERSECT** deja las filas que salen **en las dos** consultas. Socias que han hecho la ruta 1 **y** la ruta 4:' },
        { type: 'code', run: true, code: 'SELECT socia_id FROM salidas WHERE ruta_id = 1\nINTERSECT\nSELECT socia_id FROM salidas WHERE ruta_id = 4;', pagina: 'motos' },
        { type: 'p', text: '**EXCEPT** deja las filas de la primera que **no** están en la segunda. Clientes sin ningún pedido (otra forma más de encontrar lo que falta):' },
        { type: 'code', run: true, code: 'SELECT id FROM clientes\nEXCEPT\nSELECT cliente_id FROM pedidos;', pagina: 'tienda' },
        {
          type: 'more', summary: 'En otras bases de datos', items: [
            'Oracle llama MINUS a EXCEPT.',
            'MariaDB tiene INTERSECT y EXCEPT desde la versión 10.3; MySQL, desde la 8.0.31.',
            'Como MariaDB y MySQL no tienen FULL JOIN, se simula con `… LEFT JOIN … UNION … RIGHT JOIN …` (lo viste en el módulo 6).',
          ],
        },
        {
          type: 'check', id: 'sql-q-except', concept: 'sql-conjuntos', mode: 'choice',
          question: '`SELECT a FROM t1 EXCEPT SELECT a FROM t2` deja…',
          options: [
            { text: 'los valores de t1 que no están en t2', correct: true },
            { text: 'los valores que no están en ninguna de las dos', why: 'EXCEPT parte de la primera consulta y le quita lo que está en la segunda.' },
            { text: 'los valores de t2 que no están en t1', why: 'Es al revés: el orden importa.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'sql-conjuntos-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`UNION` junta filas y quita repetidos; `UNION ALL` las deja todas.',
    '`INTERSECT`: lo que está en las dos. `EXCEPT`: lo de la primera que no está en la segunda.',
    'Mismo número de columnas en todas las consultas; los nombres salen de la primera.',
    'ORDER BY una sola vez, al final.',
  ],
};

export const LESSONS_M7 = [L_SUB, L_FROM, L_WITH, L_CONJUNTOS];

export const ACTIVITIES_M7 = conBase({
  // ---------- 7.1
  'sql-sub-predict': {
    id: 'sql-sub-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'NOT IN',
    title: 'Socias sin motos', difficulty: 3, xp: 20, concepts: ['sql-subconsultas', 'sql-null'], pagina: 'motos',
    prompt: 'El club tiene 6 socias y 9 motos; una moto no tiene dueña (`socia_id` es NULL). **¿Cuántas filas** devuelve esta consulta?',
    code: 'SELECT nombre\nFROM socias\nWHERE id NOT IN (SELECT socia_id FROM motos WHERE cc > 600);',
    options: [
      { text: 'Ninguna', correct: true },
      { text: 'Las socias que no tienen motos de más de 600 cc', concept: 'sql-subconsultas', why: 'Eso es lo que se pretendía, pero la moto sin dueña tiene más de 600 cc: la lista contiene un NULL y NOT IN ya no deja pasar nada.' },
      { text: 'Las 6 socias', concept: 'sql-subconsultas', why: 'Con un NULL en la lista, ninguna comparación de NOT IN da «verdadero».' },
      { text: 'Da error', concept: 'sql-subconsultas', why: 'No hay error: ese es justo el peligro de NOT IN con NULL.' },
    ],
    explain: ['Las motos de más de 600 cc incluyen la GSX-8S, que no tiene dueña: su socia_id es NULL.', '`id NOT IN (…, NULL)` es «desconocido» para todas las socias.', 'WHERE descarta todas las filas. Con NOT EXISTS, saldrían Lunakiri, Valeria e Iris.'],
  },
  'sql-sub-build': {
    id: 'sql-sub-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'Subconsultas',
    title: 'Libros más largos que la media', difficulty: 2, xp: 25, concepts: ['sql-subconsultas'], pagina: 'biblioteca',
    statement: 'Muestra el **título** y las **páginas** de los libros que tienen **más páginas que la media** de todos los libros, del más largo al más corto.',
    starter: '-- Escribe aquí tu consulta\n',
    spec: { solucion: 'SELECT titulo, paginas FROM libros WHERE paginas > (SELECT AVG(paginas) FROM libros) ORDER BY paginas DESC;', variantes: [OTROS_DATOS.biblioteca, { label: 'Con un libro larguísimo (sube la media)', sql: "INSERT INTO libros VALUES (20, 'Enciclopedia de las motos', NULL, 2020, 'Consulta', 2000);" }] },
    hints: [
      { level: 'Orientación', text: 'Primero hay que saber la media de páginas; después, comparar cada libro con ella.' },
      { level: 'Razonamiento', text: 'AVG no puede ir directamente en WHERE, pero una subconsulta que la calcule, sí: `(SELECT AVG(paginas) FROM libros)`.' },
      { level: 'Pseudocódigo', text: 'SELECT titulo, paginas FROM libros\nWHERE paginas > (media de páginas de todos los libros)\nORDER BY paginas de mayor a menor', pre: true },
      { level: 'Ayuda técnica', text: '`WHERE paginas > (SELECT AVG(paginas) FROM libros) ORDER BY paginas DESC`' },
    ],
    solution: { code: 'SELECT titulo, paginas\nFROM libros\nWHERE paginas > (SELECT AVG(paginas) FROM libros)\nORDER BY paginas DESC;', explanation: 'La subconsulta calcula la media (una sola vez) y WHERE compara cada libro con ella.' },
    wrongs: [{ code: 'SELECT titulo, paginas FROM libros WHERE paginas > 400 ORDER BY paginas DESC;', category: 'logica' }],
  },

  // ---------- 7.2
  'sql-from-complete': {
    id: 'sql-from-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: 'Correlacionadas',
    title: 'La moto más potente de cada marca', difficulty: 2, xp: 20, concepts: ['sql-sub-from'], pagina: 'motos',
    statement: 'Completa la subconsulta correlacionada para mostrar, de cada **marca**, la moto con **más cc**.',
    starter: 'SELECT marca, modelo, cc\nFROM motos m\nWHERE cc = (SELECT ___(cc) FROM motos WHERE marca = ___.marca)\nORDER BY marca;',
    spec: { blanks: true, solucion: 'SELECT marca, modelo, cc FROM motos m WHERE cc = (SELECT MAX(cc) FROM motos WHERE marca = m.marca) ORDER BY marca;', variantes: [OTROS_DATOS.motos] },
    hints: [
      { level: 'Orientación', text: 'La subconsulta busca el mayor cc de la misma marca que la moto de fuera.' },
      { level: 'Razonamiento', text: 'El mayor es MAX. Para referirte a la moto de fuera usa su alias, `m`.' },
      { level: 'Pseudocódigo', text: 'cc = (el MÁXIMO de cc entre las motos de la marca de m)', pre: true },
      { level: 'Ayuda técnica', text: '`(SELECT MAX(cc) FROM motos WHERE marca = m.marca)`' },
    ],
    solution: { code: 'SELECT marca, modelo, cc\nFROM motos m\nWHERE cc = (SELECT MAX(cc) FROM motos WHERE marca = m.marca)\nORDER BY marca;', explanation: 'Para cada moto, la subconsulta calcula el máximo de su marca; la moto se queda si es ella.' },
    wrongs: [{ code: 'SELECT marca, modelo, cc FROM motos m WHERE cc = (SELECT MAX(cc) FROM motos) ORDER BY marca;', category: 'logica' }],
  },
  'sql-from-build': {
    id: 'sql-from-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'Tablas derivadas',
    title: 'El pedido medio de cada estado', difficulty: 3, xp: 30, concepts: ['sql-sub-from', 'sql-group-by'], pagina: 'tienda',
    statement: 'Para cada **estado** de pedido, muestra el **importe medio** de sus pedidos (`importe_medio`, redondeado a 2 decimales). El importe de un pedido es la suma de `cantidad × precio_unidad` de sus líneas. Ordena por estado.',
    starter: '-- Escribe aquí tu consulta\n',
    spec: {
      solucion: 'SELECT p.estado, ROUND(AVG(t.total), 2) AS importe_medio FROM pedidos p JOIN (SELECT pedido_id, SUM(cantidad * precio_unidad) AS total FROM lineas_pedido GROUP BY pedido_id) AS t ON t.pedido_id = p.id GROUP BY p.estado ORDER BY p.estado;', nombres: true, variantes: [MAS_PEDIDOS],
      misconceptions: [{ sql: 'SELECT p.estado, ROUND(AVG(l.cantidad * l.precio_unidad), 2) AS importe_medio FROM pedidos p JOIN lineas_pedido l ON l.pedido_id = p.id GROUP BY p.estado ORDER BY p.estado;', title: 'Es la media de las líneas, no de los pedidos', msg: 'Al unir directamente con las líneas, AVG hace la media de cada **línea**. Primero hay que sumar las líneas de cada pedido (una tabla derivada o un WITH) y después hacer la media de esos totales.', category: 'comprension' }],
    },
    hints: [
      { level: 'Orientación', text: 'Son dos pasos: el total de cada pedido, y la media de esos totales por estado.' },
      { level: 'Razonamiento', text: 'Calcula los totales en una subconsulta en FROM (o con WITH), únela con pedidos para saber su estado, y agrupa por estado.' },
      { level: 'Pseudocódigo', text: 'totales = (pedido_id, SUMA de cantidad × precio) por pedido\nFROM pedidos UNIDO A totales\nAGRUPAR POR estado: media de total, redondeada', pre: true },
      { level: 'Ayuda técnica', text: '`FROM pedidos p JOIN (SELECT pedido_id, SUM(cantidad * precio_unidad) AS total FROM lineas_pedido GROUP BY pedido_id) AS t ON t.pedido_id = p.id GROUP BY p.estado`' },
    ],
    solution: { code: 'SELECT p.estado, ROUND(AVG(t.total), 2) AS importe_medio\nFROM pedidos p\nJOIN (\n  SELECT pedido_id, SUM(cantidad * precio_unidad) AS total\n  FROM lineas_pedido\n  GROUP BY pedido_id\n) AS t ON t.pedido_id = p.id\nGROUP BY p.estado\nORDER BY p.estado;', explanation: 'La tabla derivada `t` tiene un total por pedido; al unirla con pedidos se sabe su estado, y AVG hace la media de los totales de cada estado.' },
    reference: ['WITH t AS (SELECT pedido_id, SUM(cantidad * precio_unidad) AS total FROM lineas_pedido GROUP BY pedido_id) SELECT p.estado, ROUND(AVG(t.total), 2) AS importe_medio FROM t JOIN pedidos p ON p.id = t.pedido_id GROUP BY p.estado ORDER BY p.estado;'],
    wrongs: [{ code: 'SELECT p.estado, ROUND(AVG(l.cantidad * l.precio_unidad), 2) AS importe_medio FROM pedidos p JOIN lineas_pedido l ON l.pedido_id = p.id GROUP BY p.estado ORDER BY p.estado;', category: 'comprension' }],
  },

  // ---------- 7.3
  'sql-with-build': {
    id: 'sql-with-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'WITH',
    title: 'Rutas por encima de la media', difficulty: 3, xp: 30, concepts: ['sql-with'], pagina: 'motos',
    statement: 'Usa **WITH** para calcular, en un primer paso, cuántas **socias distintas** han hecho cada ruta. Después muestra el **nombre** de la ruta (`ruta`) y ese número (`socias`) de las rutas que superan la **media** de socias por ruta, de más a menos socias.',
    starter: 'WITH participacion AS (\n  -- un primer paso: ruta_id y cuántas socias distintas\n)\nSELECT …',
    spec: {
      solucion: 'WITH participacion AS (SELECT ruta_id, COUNT(DISTINCT socia_id) AS socias FROM salidas GROUP BY ruta_id) SELECT r.nombre AS ruta, pa.socias FROM participacion pa JOIN rutas r ON r.id = pa.ruta_id WHERE pa.socias > (SELECT AVG(socias) FROM participacion) ORDER BY pa.socias DESC, r.nombre;',
      nombres: true, orden: false, variantes: [OTROS_DATOS.motos, { label: 'Con una ruta muy concurrida', sql: "INSERT INTO salidas VALUES (2, 3, '2025-08-02'), (2, 4, '2025-08-02'), (2, 5, '2025-08-02'), (2, 6, '2025-08-02');" }],
      must: [{ re: '^\\s*with\\b', flags: 'i', msg: 'El enunciado pide hacerlo con WITH: empieza por `WITH participacion AS (…)`.', title: 'Hazlo con WITH', category: 'comprension' }],
    },
    hints: [
      { level: 'Orientación', text: 'Primer paso (dentro del WITH): agrupar las salidas por ruta y contar socias distintas. Segundo: comparar con la media.' },
      { level: 'Razonamiento', text: 'Cuenta socias con COUNT(DISTINCT socia_id), porque una socia puede repetir ruta. La media se calcula sobre la propia `participacion`: `(SELECT AVG(socias) FROM participacion)`. El nombre de la ruta está en rutas: hace falta un JOIN.' },
      { level: 'Pseudocódigo', text: 'WITH participacion = (ruta_id, socias distintas) agrupando salidas por ruta\nSELECT nombre de la ruta, socias\nFROM participacion UNIDA A rutas\nWHERE socias > media de socias de participacion\nORDER BY socias de mayor a menor', pre: true },
      { level: 'Ayuda técnica', text: '`WITH participacion AS (SELECT ruta_id, COUNT(DISTINCT socia_id) AS socias FROM salidas GROUP BY ruta_id) SELECT r.nombre AS ruta, pa.socias FROM participacion pa JOIN rutas r ON r.id = pa.ruta_id WHERE pa.socias > (SELECT AVG(socias) FROM participacion) ORDER BY pa.socias DESC;`' },
    ],
    solution: { code: 'WITH participacion AS (\n  SELECT ruta_id, COUNT(DISTINCT socia_id) AS socias\n  FROM salidas\n  GROUP BY ruta_id\n)\nSELECT r.nombre AS ruta, pa.socias\nFROM participacion pa\nJOIN rutas r ON r.id = pa.ruta_id\nWHERE pa.socias > (SELECT AVG(socias) FROM participacion)\nORDER BY pa.socias DESC;', explanation: 'La CTE se calcula una vez y se usa dos: para listar las rutas y para su media.' },
    wrongs: [{ code: 'WITH participacion AS (SELECT ruta_id, COUNT(*) AS socias FROM salidas GROUP BY ruta_id) SELECT r.nombre AS ruta, pa.socias FROM participacion pa JOIN rutas r ON r.id = pa.ruta_id WHERE pa.socias > (SELECT AVG(socias) FROM participacion) ORDER BY pa.socias DESC;', category: 'logica' }],
  },

  // ---------- 7.4
  'sql-conjuntos-build': {
    id: 'sql-conjuntos-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'Conjuntos',
    title: 'Clientes que repiten y esperan', difficulty: 2, xp: 25, concepts: ['sql-conjuntos'], pagina: 'tienda',
    statement: 'Muestra el `cliente_id` de los clientes que tienen **a la vez** algún pedido **entregado** y algún pedido **pendiente**. Hazlo con **INTERSECT**.',
    starter: '-- Escribe aquí tu consulta\n',
    spec: {
      solucion: "SELECT cliente_id FROM pedidos WHERE estado = 'entregado' INTERSECT SELECT cliente_id FROM pedidos WHERE estado = 'pendiente';", variantes: [MAS_PEDIDOS, { label: 'Con más pedidos pendientes', sql: "INSERT INTO pedidos VALUES (22, 7, '2025-11-30', 'pendiente'), (23, 9, '2025-12-01', 'pendiente');" }],
      must: [{ re: 'intersect', flags: 'i', msg: 'El enunciado pide hacerlo con INTERSECT.', title: 'Hazlo con INTERSECT', category: 'comprension' }],
    },
    hints: [
      { level: 'Orientación', text: 'Dos consultas: los clientes con pedidos entregados y los clientes con pedidos pendientes. Quédate con lo común.' },
      { level: 'Razonamiento', text: 'Cada consulta devuelve una columna, cliente_id, filtrando por estado. INTERSECT va entre las dos.' },
      { level: 'Pseudocódigo', text: 'clientes con pedido entregado\nINTERSECT\nclientes con pedido pendiente', pre: true },
      { level: 'Ayuda técnica', text: "`SELECT cliente_id FROM pedidos WHERE estado = 'entregado' INTERSECT SELECT cliente_id FROM pedidos WHERE estado = 'pendiente';`" },
    ],
    solution: { code: "SELECT cliente_id FROM pedidos WHERE estado = 'entregado'\nINTERSECT\nSELECT cliente_id FROM pedidos WHERE estado = 'pendiente';", explanation: 'Cada consulta da una lista de clientes; INTERSECT deja los que salen en las dos (sin repetidos).' },
    wrongs: [{ code: "SELECT cliente_id FROM pedidos WHERE estado = 'entregado' UNION SELECT cliente_id FROM pedidos WHERE estado = 'pendiente';", category: 'logica' }],
  },

  // ---------- Reto del módulo
  'sql-reto-por-encima': {
    id: 'sql-reto-por-encima', type: 'code', variant: 'build', kindLabel: 'Reto del módulo', topic: 'WITH y subconsultas',
    title: 'Por encima de la media', difficulty: 3, xp: 50, concepts: ['sql-with', 'sql-subconsultas', 'sql-varias-tablas'], pagina: 'tienda',
    statement: 'Sin contar los pedidos **cancelados**, calcula cuánto ha gastado cada cliente y muestra el **nombre** (`cliente`) y lo **gastado** (`gastado`) de los que superan el **gasto medio por cliente** (la media entre los clientes que han comprado). Del que más al que menos.',
    starter: '-- Escribe aquí tu consulta\n',
    spec: {
      solucion: "WITH gasto AS (SELECT c.nombre AS cliente, SUM(l.cantidad * l.precio_unidad) AS gastado FROM clientes c JOIN pedidos p ON p.cliente_id = c.id JOIN lineas_pedido l ON l.pedido_id = p.id WHERE p.estado <> 'cancelado' GROUP BY c.id) SELECT cliente, gastado FROM gasto WHERE gastado > (SELECT AVG(gastado) FROM gasto) ORDER BY gastado DESC;",
      nombres: true, variantes: [MAS_PEDIDOS],
      misconceptions: [{ sql: "WITH gasto AS (SELECT c.nombre AS cliente, SUM(l.cantidad * l.precio_unidad) AS gastado FROM clientes c JOIN pedidos p ON p.cliente_id = c.id JOIN lineas_pedido l ON l.pedido_id = p.id WHERE p.estado <> 'cancelado' GROUP BY c.id) SELECT cliente, gastado FROM gasto WHERE gastado > (SELECT AVG(l.cantidad * l.precio_unidad) FROM lineas_pedido l) ORDER BY gastado DESC;", title: 'Esa media es la de las líneas', msg: 'El gasto medio **por cliente** es la media de la columna `gastado` de tu primer paso, no la media de las líneas de pedido.', category: 'comprension' }],
    },
    hints: [
      { level: 'Orientación', text: 'Dos pasos: el gasto de cada cliente (con tres tablas) y, después, compararlo con la media de esos gastos.' },
      { level: 'Razonamiento', text: 'Pon el primer paso en un WITH (gasto por cliente, sin cancelados). En el segundo, filtra con `gastado > (SELECT AVG(gastado) FROM gasto)`.' },
      { level: 'Pseudocódigo', text: 'WITH gasto = (nombre, SUMA cantidad × precio) de clientes ⨝ pedidos ⨝ líneas, sin cancelados, por cliente\nSELECT cliente, gastado FROM gasto\nWHERE gastado > media de gastado\nORDER BY gastado de mayor a menor', pre: true },
      { level: 'Ayuda técnica', text: "`WITH gasto AS (SELECT c.nombre AS cliente, SUM(l.cantidad * l.precio_unidad) AS gastado FROM clientes c JOIN pedidos p ON p.cliente_id = c.id JOIN lineas_pedido l ON l.pedido_id = p.id WHERE p.estado <> 'cancelado' GROUP BY c.id) SELECT cliente, gastado FROM gasto WHERE gastado > (SELECT AVG(gastado) FROM gasto) ORDER BY gastado DESC;`" },
    ],
    solution: { code: "WITH gasto AS (\n  SELECT c.nombre AS cliente,\n         SUM(l.cantidad * l.precio_unidad) AS gastado\n  FROM clientes c\n  JOIN pedidos p       ON p.cliente_id = c.id\n  JOIN lineas_pedido l ON l.pedido_id = p.id\n  WHERE p.estado <> 'cancelado'\n  GROUP BY c.id\n)\nSELECT cliente, gastado\nFROM gasto\nWHERE gastado > (SELECT AVG(gastado) FROM gasto)\nORDER BY gastado DESC;", explanation: 'El WITH calcula el gasto de cada cliente una vez; la consulta final lo compara con su propia media.' },
    reference: ["SELECT cliente, gastado FROM (SELECT c.nombre AS cliente, SUM(l.cantidad * l.precio_unidad) AS gastado FROM clientes c JOIN pedidos p ON p.cliente_id = c.id JOIN lineas_pedido l ON l.pedido_id = p.id WHERE p.estado <> 'cancelado' GROUP BY c.id) AS g WHERE gastado > (SELECT AVG(s) FROM (SELECT SUM(l2.cantidad * l2.precio_unidad) AS s FROM pedidos p2 JOIN lineas_pedido l2 ON l2.pedido_id = p2.id WHERE p2.estado <> 'cancelado' GROUP BY p2.cliente_id)) ORDER BY gastado DESC;"],
    wrongs: [
      { code: "WITH gasto AS (SELECT c.nombre AS cliente, SUM(l.cantidad * l.precio_unidad) AS gastado FROM clientes c JOIN pedidos p ON p.cliente_id = c.id JOIN lineas_pedido l ON l.pedido_id = p.id WHERE p.estado <> 'cancelado' GROUP BY c.id) SELECT cliente, gastado FROM gasto WHERE gastado > (SELECT AVG(l.cantidad * l.precio_unidad) FROM lineas_pedido l) ORDER BY gastado DESC;", category: 'comprension' },
      { code: "WITH gasto AS (SELECT c.nombre AS cliente, SUM(l.cantidad * l.precio_unidad) AS gastado FROM clientes c JOIN pedidos p ON p.cliente_id = c.id JOIN lineas_pedido l ON l.pedido_id = p.id GROUP BY c.id) SELECT cliente, gastado FROM gasto WHERE gastado > (SELECT AVG(gastado) FROM gasto) ORDER BY gastado DESC;", category: 'logica' },
    ],
  },
});

export const REVIEW_M7 = [
  { id: 'sql-r-subescalar', concept: 'sql-subconsultas', mode: 'choice', question: 'Para comparar con `>` con una subconsulta, la subconsulta debe devolver…', options: [{ text: 'un solo valor', correct: true }, { text: 'una lista de valores' }, { text: 'una tabla completa' }], explain: 'Con una lista se usa IN.' },
  { id: 'sql-r-notin', concept: 'sql-subconsultas', mode: 'choice', question: 'Para «los que no tienen…», lo más seguro es…', options: [{ text: 'NOT EXISTS', correct: true }, { text: 'NOT IN siempre' }, { text: '<> ANY' }], explain: 'NOT IN falla si la subconsulta devuelve un NULL.' },
  { id: 'sql-r-all', concept: 'sql-subconsultas', mode: 'choice', question: '`precio > ALL (SELECT precio …)` equivale a…', options: [{ text: 'precio > (SELECT MAX(precio) …)', correct: true }, { text: 'precio > (SELECT MIN(precio) …)' }, { text: 'precio IN (SELECT precio …)' }], explain: 'Mayor que todos = mayor que el máximo.' },
  { id: 'sql-r-anidar', concept: 'sql-sub-from', mode: 'choice', question: 'Para la media de los totales de cada pedido…', options: [{ text: 'calculas los totales en una subconsulta (o WITH) y haces la media después', correct: true }, { text: 'escribes AVG(SUM(…))' }, { text: 'no se puede en SQL' }], explain: 'Los agregados no se anidan: hacen falta dos pasos.' },
  { id: 'sql-r-with', concept: 'sql-with', mode: 'text', question: '¿Qué palabra hay que añadir a WITH para que una consulta con nombre se use a sí misma?', answer: 'RECURSIVE', explain: '`WITH RECURSIVE n(x) AS (…)`' },
  { id: 'sql-r-unionall', concept: 'sql-conjuntos', mode: 'choice', question: '¿Qué diferencia a UNION de UNION ALL?', options: [{ text: 'UNION quita las filas repetidas', correct: true }, { text: 'UNION ALL quita las filas repetidas' }, { text: 'Ninguna' }], explain: 'UNION ALL deja todas (y es más rápido).' },
];
