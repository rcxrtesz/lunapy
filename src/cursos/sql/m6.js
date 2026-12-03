// SQL · Consultas · Módulo 6 · Unir tablas (JOIN).
// W3Schools: Joins · INNER JOIN · LEFT JOIN · RIGHT JOIN · FULL JOIN (que MariaDB simula con UNION) · Self Join. Además: claves
// foráneas, alias de tabla, encontrar lo que falta, ON frente a WHERE, varias tablas, agrupar
// tras unir y CROSS JOIN.
// Requisito: módulo 5.
import { conBase, OTROS_DATOS } from './comun.js';

export const CONCEPTS_M6 = {
  'sql-relaciones': { name: 'Relaciones entre tablas: claves foráneas', short: 'Relaciones' },
  'sql-inner-join': { name: 'Unir tablas con JOIN … ON', short: 'JOIN' },
  'sql-outer-join': { name: 'LEFT, RIGHT y FULL JOIN', short: 'LEFT JOIN' },
  'sql-varias-tablas': { name: 'Unir varias tablas y resumir', short: 'Varias tablas' },
};

const MAS_PEDIDOS = { label: 'Con más pedidos', sql: "INSERT INTO pedidos VALUES (20, 6, '2025-11-25', 'entregado'), (21, 10, '2025-11-28', 'cancelado');\nINSERT INTO lineas_pedido VALUES (20, 4, 1, 249.00), (21, 2, 2, 89.00);" };

// ===================================================================== 6.1
const L_JOIN = {
  id: 'sql-join', moduleId: 'sql-m6', code: '6.1', title: 'Relaciones y JOIN', minutes: 30, bonusXp: 30,
  teaser: 'Un pedido solo guarda el número de su cliente, no su nombre. Para juntar los datos de las dos tablas hace falta un JOIN: la operación más importante de SQL.',
  celebration: 'Ya entiendes cómo se relacionan las tablas y las unes con JOIN … ON, usando alias para escribir menos.',
  objectives: ['Explicar qué es una clave foránea', 'Unir dos tablas con JOIN … ON', 'Usar alias de tabla y tabla.columna', 'Evitar el error de columna ambigua'],
  prerequisites: ['Módulo 5'],
  steps: [
    {
      id: 'relaciones', title: 'Tablas que se apuntan entre sí', concepts: ['sql-relaciones'],
      blocks: [
        { type: 'p', text: 'En la tabla `pedidos`, la columna `cliente_id` guarda el **id** de un cliente. Es una **clave foránea**: un valor que apunta a la clave primaria de otra tabla. Así, los datos del cliente se guardan **una sola vez**, aunque tenga muchos pedidos.' },
        { type: 'code', run: true, code: 'SELECT * FROM pedidos;', pagina: 'tienda' },
        { type: 'p', text: 'Despliega las tablas: las flechas (→ clientes.id) marcan las claves foráneas. Es una relación **uno a muchos**: un cliente puede tener muchos pedidos, y cada pedido es de un solo cliente.' },
        {
          type: 'check', id: 'sql-q-fk', concept: 'sql-relaciones', mode: 'choice',
          question: '¿Por qué `pedidos` guarda `cliente_id` y no el nombre y el email del cliente?',
          options: [
            { text: 'Para no repetir los datos del cliente en cada pedido (y que no se contradigan)', correct: true },
            { text: 'Porque los textos no se pueden guardar en dos tablas', why: 'Se podría, pero habría que repetir y mantener los mismos datos en muchos sitios. Si el cliente cambia de email, habría que cambiarlo en todos sus pedidos.' },
            { text: 'Por seguridad', why: 'No tiene que ver con la seguridad, sino con no repetir información.' },
          ],
        },
      ],
    },
    {
      id: 'join', title: 'JOIN … ON', concepts: ['sql-inner-join'],
      blocks: [
        { type: 'p', text: '**JOIN** junta las filas de dos tablas que cumplen una condición, escrita tras **ON**. Normalmente la condición es que la clave foránea coincida con la clave primaria:' },
        { type: 'code', run: true, code: 'SELECT pedidos.id, pedidos.fecha, clientes.nombre\nFROM pedidos\nJOIN clientes ON clientes.id = pedidos.cliente_id;', pagina: 'tienda' },
        { type: 'p', text: 'Para cada pedido, se busca el cliente cuyo `id` es igual al `cliente_id` del pedido, y se forma una fila con las columnas de los dos. Como las dos tablas tienen una columna `id`, se escribe **tabla.columna** para que no haya dudas.' },
        { type: 'p', text: 'Escribir el nombre de la tabla cada vez cansa: con un **alias de tabla** (detrás del nombre, con o sin AS) se acorta:' },
        { type: 'code', run: true, code: 'SELECT l.titulo, a.nombre AS autor\nFROM libros AS l\nJOIN autores AS a ON a.id = l.autor_id;', pagina: 'biblioteca' },
        { type: 'callout', tone: 'warn', title: 'Columna ambigua', text: 'Si una columna existe en las dos tablas (como `id`) y no dices de cuál es, MariaDB da el error «Column \'id\' in field list is ambiguous». Ponle siempre delante la tabla o su alias.' },
        { type: 'code', run: true, code: 'SELECT nombre, id\nFROM pedidos\nJOIN clientes ON clientes.id = pedidos.cliente_id;', pagina: 'tienda', error: true },
        {
          type: 'more', summary: 'Otras formas de escribirlo', items: [
            '`INNER JOIN` es lo mismo que `JOIN` (el INNER es opcional).',
            'Si las dos columnas se llaman igual, `JOIN … USING (columna)` ahorra el ON.',
            'La forma antigua, `FROM pedidos, clientes WHERE clientes.id = pedidos.cliente_id`, funciona, pero si olvidas el WHERE combina **todas** las filas con todas (12 pedidos × 10 clientes = 120 filas). Mejor JOIN … ON.',
          ],
        },
        {
          type: 'check', id: 'sql-q-join-filas', concept: 'sql-inner-join', mode: 'text',
          question: 'Hay 12 libros y uno no tiene autor (`autor_id` es NULL). ¿Cuántas filas devuelve el JOIN de libros con autores de arriba?', answer: '11',
          explain: 'JOIN solo deja las filas que encuentran pareja. El libro sin autor no cumple `a.id = l.autor_id` con ningún autor, así que no sale.',
        },
      ],
    },
    { id: 'a1', activity: 'sql-join-complete' },
    { id: 'a2', activity: 'sql-join-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Una **clave foránea** guarda el id de una fila de otra tabla: los datos no se repiten.',
    '`FROM a JOIN b ON b.id = a.b_id` junta cada fila de a con la de b que cumple la condición.',
    'JOIN (o INNER JOIN) solo deja las filas que encuentran pareja.',
    'Alias de tabla: `FROM libros AS l`. Usa `tabla.columna` para evitar columnas ambiguas.',
  ],
};

// ===================================================================== 6.2
const L_LEFT = {
  id: 'sql-left-join', moduleId: 'sql-m6', code: '6.2', title: 'LEFT, RIGHT y FULL JOIN', minutes: 30, bonusXp: 30,
  teaser: '¿Qué clientes no han comprado nunca? ¿Qué producto no se ha vendido? JOIN deja fuera las filas sin pareja; LEFT JOIN las conserva, y eso sirve justo para encontrar lo que falta.',
  celebration: 'Ya conservas las filas sin pareja con LEFT, RIGHT y FULL JOIN, encuentras lo que falta y sabes dónde poner cada condición.',
  objectives: ['Conservar todas las filas de una tabla con LEFT JOIN', 'Encontrar filas sin pareja con IS NULL', 'Conocer RIGHT JOIN y FULL JOIN', 'Distinguir una condición en ON de una en WHERE'],
  prerequisites: ['Lección 6.1'],
  steps: [
    {
      id: 'left', title: 'LEFT JOIN: que no se pierda nadie', concepts: ['sql-outer-join'],
      blocks: [
        { type: 'p', text: '**LEFT JOIN** conserva **todas las filas de la tabla de la izquierda** (la del FROM), tengan pareja o no. Donde no hay pareja, las columnas de la otra tabla salen a **NULL**:' },
        { type: 'code', run: true, code: 'SELECT c.nombre, p.id AS pedido\nFROM clientes c\nLEFT JOIN pedidos p ON p.cliente_id = c.id\nORDER BY c.id;', pagina: 'tienda' },
        { type: 'p', text: 'Pablo Núñez y Hugo Sanz no tienen pedidos: aparecen con `pedido` a NULL. Con un JOIN normal no saldrían. Ese NULL sirve para **encontrar lo que falta**:' },
        { type: 'code', run: true, code: '-- Clientes que nunca han hecho un pedido\nSELECT c.nombre\nFROM clientes c\nLEFT JOIN pedidos p ON p.cliente_id = c.id\nWHERE p.id IS NULL;', pagina: 'tienda' },
        {
          type: 'check', id: 'sql-q-left', concept: 'sql-outer-join', mode: 'choice',
          question: 'En `FROM libros l LEFT JOIN autores a ON a.id = l.autor_id`, ¿qué pasa con el libro que no tiene autor?',
          options: [
            { text: 'Sale, con las columnas del autor a NULL', correct: true },
            { text: 'No sale', why: 'Eso pasaría con JOIN. LEFT JOIN conserva todas las filas de la tabla de la izquierda (libros).' },
            { text: 'Sale una vez por cada autor', why: 'No: no encuentra pareja con ningún autor, así que sale una sola vez, con NULL.' },
          ],
        },
      ],
    },
    {
      id: 'right-full', title: 'RIGHT JOIN y FULL JOIN', concepts: ['sql-outer-join'],
      blocks: [
        { type: 'p', text: '**RIGHT JOIN** es el espejo: conserva todas las filas de la tabla de la **derecha**. `A RIGHT JOIN B` es lo mismo que `B LEFT JOIN A`, así que casi todo el mundo usa LEFT y cambia el orden de las tablas.' },
        { type: 'p', text: '**FULL JOIN** (o FULL OUTER JOIN) conservaría las filas de **las dos** tablas: las que tienen pareja, las de la izquierda sin pareja y las de la derecha sin pareja. Pero **MariaDB no tiene FULL JOIN**:' },
        { type: 'code', run: true, error: true, code: 'SELECT s.nombre, m.marca, m.modelo\nFROM socias s\nFULL JOIN motos m ON m.socia_id = s.id;', pagina: 'motos' },
        { type: 'p', text: 'Se consigue lo mismo juntando un LEFT JOIN y un RIGHT JOIN con **UNION**, que pone las filas de una consulta debajo de las de otra y quita las repetidas (lo verás a fondo en el módulo 7). En el club hay una socia sin moto y una moto sin dueña, y salen las dos:' },
        { type: 'code', run: true, code: 'SELECT s.nombre, m.marca, m.modelo\nFROM socias s\nLEFT JOIN motos m ON m.socia_id = s.id\nUNION\nSELECT s.nombre, m.marca, m.modelo\nFROM socias s\nRIGHT JOIN motos m ON m.socia_id = s.id;', pagina: 'motos' },
        {
          type: 'more', summary: 'En otras bases de datos', items: [
            'PostgreSQL, SQL Server, Oracle y SQLite (desde la 3.39) tienen FULL JOIN.',
            'MariaDB y MySQL no lo tienen: se simula con `LEFT JOIN … UNION … RIGHT JOIN`, como arriba.',
          ],
        },
        {
          type: 'check', id: 'sql-q-right', concept: 'sql-outer-join', mode: 'choice',
          question: '¿A qué equivale `FROM motos m RIGHT JOIN socias s ON …`?',
          options: [
            { text: '`FROM socias s LEFT JOIN motos m ON …`', correct: true },
            { text: '`FROM motos m LEFT JOIN socias s ON …`', why: 'Eso conservaría todas las motos. RIGHT conserva las de la derecha: las socias.' },
            { text: '`FROM motos m JOIN socias s ON …`', why: 'Un JOIN normal no conserva las filas sin pareja.' },
          ],
        },
      ],
    },
    {
      id: 'on-where', title: '¿La condición va en ON o en WHERE?', concepts: ['sql-outer-join'],
      blocks: [
        { type: 'p', text: 'Con JOIN normal da igual, pero con LEFT JOIN **no**. Queremos todos los clientes y, al lado, sus pedidos pendientes. Compara:' },
        { type: 'code', run: true, code: "-- Condición en ON: se conservan todos los clientes\nSELECT c.nombre, p.id AS pendiente\nFROM clientes c\nLEFT JOIN pedidos p ON p.cliente_id = c.id AND p.estado = 'pendiente'\nORDER BY c.id;", pagina: 'tienda' },
        { type: 'code', run: true, code: "-- Condición en WHERE: solo quedan 3 clientes\nSELECT c.nombre, p.id AS pendiente\nFROM clientes c\nLEFT JOIN pedidos p ON p.cliente_id = c.id\nWHERE p.estado = 'pendiente'\nORDER BY c.id;", pagina: 'tienda' },
        { type: 'p', text: 'En ON, la condición decide **qué pedidos se emparejan**, y los clientes sin pareja siguen ahí (con NULL). En WHERE se aplica **después** del JOIN, y las filas con NULL no cumplen `p.estado = \'pendiente\'`: el LEFT JOIN se queda en un JOIN normal.' },
        {
          type: 'check', id: 'sql-q-on-where', concept: 'sql-outer-join', mode: 'choice',
          question: 'Con un LEFT JOIN, poner en WHERE una condición sobre una columna de la tabla de la derecha…',
          options: [
            { text: 'quita las filas sin pareja (porque tienen NULL)', correct: true },
            { text: 'no cambia nada respecto a ponerla en ON', why: 'Sí cambia: WHERE se aplica después y descarta las filas con NULL.' },
            { text: 'da error', why: 'Es una consulta válida; simplemente hace otra cosa.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'sql-left-predict' },
    { id: 'a2', activity: 'sql-left-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`LEFT JOIN` conserva todas las filas de la izquierda; sin pareja, la derecha sale a NULL.',
    'Lo que falta: `LEFT JOIN … WHERE derecha.id IS NULL`.',
    '`RIGHT JOIN` es el espejo de LEFT. MariaDB no tiene `FULL JOIN`: se simula con `LEFT JOIN … UNION … RIGHT JOIN`.',
    'Con LEFT JOIN, las condiciones sobre la tabla de la derecha van en ON; en WHERE quitan las filas sin pareja.',
  ],
};

// ===================================================================== 6.3
const L_VARIAS = {
  id: 'sql-varias-tablas', moduleId: 'sql-m6', code: '6.3', title: 'Varias tablas y resúmenes', minutes: 30, bonusXp: 30,
  teaser: 'Un pedido completo está repartido en cuatro tablas: el pedido, su cliente, sus líneas y los productos. Encadenando JOIN se juntan todas, y después se puede agrupar.',
  celebration: 'Ya encadenas varios JOIN, agrupas lo que has unido sin contar de más y unes una tabla consigo misma.',
  objectives: ['Encadenar varios JOIN', 'Agrupar y resumir después de unir', 'Contar bien con LEFT JOIN (COUNT de una columna)', 'Unir una tabla consigo misma y conocer CROSS JOIN'],
  prerequisites: ['Lección 6.2'],
  steps: [
    {
      id: 'cadena', title: 'Encadenar JOIN', concepts: ['sql-varias-tablas'],
      blocks: [
        { type: 'p', text: 'Cada JOIN añade una tabla más. Para ver qué compró cada cliente en sus dos primeros pedidos hacen falta cuatro tablas: `pedidos` → `clientes`, `pedidos` → `lineas_pedido` → `productos`.' },
        { type: 'code', run: true, code: 'SELECT p.id AS pedido, c.nombre AS cliente,\n       pr.nombre AS producto, l.cantidad\nFROM pedidos p\nJOIN clientes c       ON c.id = p.cliente_id\nJOIN lineas_pedido l  ON l.pedido_id = p.id\nJOIN productos pr     ON pr.id = l.producto_id\nWHERE p.id IN (1, 2)\nORDER BY p.id, pr.nombre;', pagina: 'tienda' },
        { type: 'p', text: 'Ahora se puede agrupar lo que se ha unido. Unidades vendidas de cada categoría:' },
        { type: 'code', run: true, code: 'SELECT pr.categoria, SUM(l.cantidad) AS unidades\nFROM lineas_pedido l\nJOIN productos pr ON pr.id = l.producto_id\nGROUP BY pr.categoria\nORDER BY unidades DESC;', pagina: 'tienda' },
        {
          type: 'check', id: 'sql-q-cadena', concept: 'sql-varias-tablas', mode: 'choice',
          question: 'Para mostrar el **título del libro** y el **nombre del socio** de cada préstamo, ¿cuántos JOIN hacen falta partiendo de `prestamos`?',
          options: [
            { text: 'Dos: uno con libros y otro con socios', correct: true },
            { text: 'Uno', why: 'El título está en `libros` y el nombre en `socios`: son dos tablas más.' },
            { text: 'Tres', why: 'Los autores no hacen falta para el título y el socio.' },
          ],
        },
      ],
    },
    {
      id: 'contar', title: 'Contar bien después de un LEFT JOIN', concepts: ['sql-varias-tablas', 'sql-agregados'],
      blocks: [
        { type: 'p', text: 'Para contar los pedidos de **todos** los clientes, incluidos los que no tienen ninguno, hace falta LEFT JOIN. Pero ojo con **qué** cuentas:' },
        { type: 'code', run: true, code: 'SELECT c.nombre,\n       COUNT(*)    AS con_asterisco,\n       COUNT(p.id) AS con_columna\nFROM clientes c\nLEFT JOIN pedidos p ON p.cliente_id = c.id\nGROUP BY c.id\nORDER BY c.id;', pagina: 'tienda' },
        { type: 'p', text: 'Mira a Pablo y a Hugo: `COUNT(*)` les da **1**, porque cuenta la fila que el LEFT JOIN rellena con NULL. `COUNT(p.id)` no cuenta los NULL y da **0**, que es lo correcto.' },
        { type: 'callout', tone: 'warn', title: 'JOIN y SUM: ¿cuentas de más?', text: 'Al unir con una tabla de «muchos», cada fila se repite tantas veces como parejas tenga. Si después sumas una columna de la tabla de «uno» (por ejemplo, un dato del cliente), se suma repetida. Cuenta con `COUNT(DISTINCT …)` cuando haga falta.' },
        {
          type: 'check', id: 'sql-q-countleft', concept: 'sql-varias-tablas', mode: 'choice',
          question: 'Con `clientes LEFT JOIN pedidos`, ¿qué cuenta los pedidos de cada cliente correctamente?',
          options: [
            { text: '`COUNT(p.id)`', correct: true },
            { text: '`COUNT(*)`', why: 'COUNT(*) cuenta filas, y un cliente sin pedidos tiene una fila (con NULL): saldría 1 en lugar de 0.' },
            { text: '`COUNT(c.id)`', why: 'El id del cliente nunca es NULL: contaría 1 para quien no tiene pedidos.' },
          ],
        },
      ],
    },
    {
      id: 'self', title: 'Una tabla consigo misma y CROSS JOIN', concepts: ['sql-varias-tablas'],
      blocks: [
        { type: 'p', text: 'Una tabla se puede unir **consigo misma** (self join), dándole dos alias. Parejas de socias que viven en la misma ciudad (con `a.id < b.id` para no repetir cada pareja ni emparejar a una socia consigo misma):' },
        { type: 'code', run: true, code: 'SELECT a.nombre, b.nombre, a.ciudad\nFROM socias a\nJOIN socias b ON a.ciudad = b.ciudad AND a.id < b.id;', pagina: 'motos' },
        { type: 'p', text: '**CROSS JOIN** combina **cada** fila de una tabla con **cada** fila de la otra, sin condición. Útil para generar todas las combinaciones (por ejemplo, un calendario de rutas y socias):' },
        { type: 'code', run: true, code: 'SELECT r.nombre AS ruta, s.nombre AS socia\nFROM rutas r\nCROSS JOIN socias s\nWHERE r.id <= 2 AND s.id <= 2;', pagina: 'motos' },
        {
          type: 'check', id: 'sql-q-cross', concept: 'sql-varias-tablas', mode: 'text',
          question: 'Hay 5 rutas y 6 socias. ¿Cuántas filas da `SELECT * FROM rutas CROSS JOIN socias`?', answer: '30',
          explain: 'Cada una de las 5 rutas con cada una de las 6 socias: 5 × 6 = 30.',
        },
      ],
    },
    { id: 'a1', activity: 'sql-varias-fix' },
    { id: 'a2', activity: 'sql-varias-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Cada JOIN añade una tabla; se pueden encadenar los que hagan falta.',
    'Se agrupa después de unir: `JOIN … GROUP BY …`.',
    'Con LEFT JOIN, cuenta con `COUNT(columna_de_la_derecha)`, no con `COUNT(*)`.',
    'Self join: la misma tabla con dos alias. CROSS JOIN: todas las combinaciones.',
  ],
};

export const LESSONS_M6 = [L_JOIN, L_LEFT, L_VARIAS];

export const ACTIVITIES_M6 = conBase({
  // ---------- 6.1
  'sql-join-complete': {
    id: 'sql-join-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: 'JOIN',
    title: 'Cada moto con su dueña', difficulty: 1, xp: 15, concepts: ['sql-inner-join'], pagina: 'motos',
    statement: 'Completa la consulta para mostrar el **modelo** de cada moto junto al **nombre** de su dueña.',
    starter: 'SELECT m.modelo, s.nombre\nFROM motos m\n___ socias s ___ s.id = m.___;',
    spec: { blanks: true, solucion: 'SELECT m.modelo, s.nombre FROM motos m JOIN socias s ON s.id = m.socia_id;', variantes: [OTROS_DATOS.motos] },
    hints: [
      { level: 'Orientación', text: 'Faltan la palabra que une tablas, la que introduce la condición y la columna de motos que apunta a socias.' },
      { level: 'Razonamiento', text: 'En la tabla motos, ¿qué columna guarda el id de la socia? Despliega las tablas: es la que tiene la flecha → socias.id.' },
      { level: 'Pseudocódigo', text: 'UNIR socias s CUANDO s.id = la clave foránea de motos', pre: true },
      { level: 'Ayuda técnica', text: '`JOIN socias s ON s.id = m.socia_id;`' },
    ],
    solution: { code: 'SELECT m.modelo, s.nombre\nFROM motos m\nJOIN socias s ON s.id = m.socia_id;', explanation: 'La clave foránea `socia_id` de cada moto se empareja con el `id` de su socia. La moto sin dueña no sale (JOIN solo deja las parejas).' },
    reference: ['SELECT m.modelo, s.nombre FROM motos m INNER JOIN socias s ON m.socia_id = s.id;'],
    wrongs: [{ code: 'SELECT m.modelo, s.nombre FROM motos m JOIN socias s ON s.id = m.id;', category: 'logica' }],
  },
  'sql-join-build': {
    id: 'sql-join-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'JOIN',
    title: 'Los pedidos pendientes y su cliente', difficulty: 2, xp: 25, concepts: ['sql-inner-join', 'sql-where'], pagina: 'tienda',
    statement: 'Muestra el **id** y la **fecha** de los pedidos **pendientes**, junto al **nombre** y la **ciudad** del cliente, ordenados por fecha.',
    starter: '-- Escribe aquí tu consulta\n',
    spec: { solucion: "SELECT p.id, p.fecha, c.nombre, c.ciudad FROM pedidos p JOIN clientes c ON c.id = p.cliente_id WHERE p.estado = 'pendiente' ORDER BY p.fecha;", variantes: [OTROS_DATOS.tienda, MAS_PEDIDOS, { label: 'Con más pedidos pendientes', sql: "INSERT INTO pedidos VALUES (22, 7, '2025-11-30', 'pendiente');" }] },
    hints: [
      { level: 'Orientación', text: 'El estado y la fecha están en pedidos; el nombre y la ciudad, en clientes.' },
      { level: 'Razonamiento', text: 'Une pedidos con clientes por el cliente_id, filtra el estado con WHERE y ordena por la fecha.' },
      { level: 'Pseudocódigo', text: 'SELECT id y fecha del pedido, nombre y ciudad del cliente\nFROM pedidos UNIDO A clientes (por cliente_id)\nWHERE estado pendiente ORDER BY fecha', pre: true },
      { level: 'Ayuda técnica', text: "`FROM pedidos p JOIN clientes c ON c.id = p.cliente_id WHERE p.estado = 'pendiente' ORDER BY p.fecha`" },
    ],
    solution: { code: "SELECT p.id, p.fecha, c.nombre, c.ciudad\nFROM pedidos p\nJOIN clientes c ON c.id = p.cliente_id\nWHERE p.estado = 'pendiente'\nORDER BY p.fecha;", explanation: 'JOIN junta cada pedido con su cliente; WHERE se queda con los pendientes y ORDER BY los ordena por fecha.' },
    reference: ["SELECT pedidos.id, pedidos.fecha, clientes.nombre, clientes.ciudad FROM clientes JOIN pedidos ON pedidos.cliente_id = clientes.id WHERE estado = 'pendiente' ORDER BY fecha;"],
    wrongs: [{ code: "SELECT p.id, p.fecha, c.nombre, c.ciudad FROM pedidos p JOIN clientes c ON c.id = p.id WHERE p.estado = 'pendiente' ORDER BY p.fecha;", category: 'logica' }],
  },

  // ---------- 6.2
  'sql-left-predict': {
    id: 'sql-left-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'LEFT JOIN',
    title: 'Socios sin préstamos', difficulty: 2, xp: 15, concepts: ['sql-outer-join'], pagina: 'biblioteca',
    prompt: 'La biblioteca tiene 6 socios; 5 han sacado algún libro y Carla Benítez no ha sacado ninguno. **¿Qué devuelve** esta consulta?',
    code: 'SELECT s.nombre\nFROM socios s\nLEFT JOIN prestamos p ON p.socio_id = s.id\nWHERE p.id IS NULL;',
    options: [
      { text: 'Una fila: Carla Benítez', correct: true },
      { text: 'Ninguna fila', concept: 'sql-outer-join', why: 'LEFT JOIN conserva a Carla con las columnas del préstamo a NULL, y el WHERE se queda precisamente con esa fila.' },
      { text: 'Los 6 socios', concept: 'sql-outer-join', why: 'El WHERE deja solo las filas sin préstamo (p.id NULL).' },
      { text: 'Los socios con préstamos sin devolver', concept: 'sql-null', why: 'p.id es el id del préstamo: es NULL solo cuando no hay préstamo, no cuando no se ha devuelto.' },
    ],
    explain: ['LEFT JOIN: cada socio con sus préstamos; Carla aparece con el préstamo a NULL.', 'WHERE p.id IS NULL deja las filas sin préstamo.', 'Resultado: los socios que nunca han sacado un libro.'],
  },
  'sql-left-build': {
    id: 'sql-left-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'LEFT JOIN',
    title: 'Productos que nadie ha pedido', difficulty: 2, xp: 25, concepts: ['sql-outer-join'], pagina: 'tienda',
    statement: 'Muestra el **nombre** y la **categoría** de los productos que **no aparecen en ningún pedido** (en ninguna línea de pedido).',
    starter: '-- Escribe aquí tu consulta\n',
    spec: {
      solucion: 'SELECT pr.nombre, pr.categoria FROM productos pr LEFT JOIN lineas_pedido l ON l.producto_id = pr.id WHERE l.pedido_id IS NULL;', variantes: [OTROS_DATOS.tienda],
      misconceptions: [{ sql: 'SELECT pr.nombre, pr.categoria FROM productos pr JOIN lineas_pedido l ON l.producto_id = pr.id WHERE l.pedido_id IS NULL;', title: 'Con JOIN no sale ninguno', msg: 'JOIN solo deja los productos que tienen líneas de pedido, así que ninguno tiene `pedido_id` a NULL. Hace falta LEFT JOIN para conservar los que no tienen pareja.', category: 'comprension' }],
    },
    hints: [
      { level: 'Orientación', text: 'Buscar «lo que falta» es un patrón: LEFT JOIN y después quedarse con los que no tienen pareja.' },
      { level: 'Razonamiento', text: 'Parte de productos y une lineas_pedido con LEFT JOIN. Los productos sin líneas tendrán las columnas de lineas_pedido a NULL.' },
      { level: 'Pseudocódigo', text: 'FROM productos UNIR POR LA IZQUIERDA lineas_pedido (por producto_id)\nWHERE la línea es NULL', pre: true },
      { level: 'Ayuda técnica', text: '`FROM productos pr LEFT JOIN lineas_pedido l ON l.producto_id = pr.id WHERE l.pedido_id IS NULL`' },
    ],
    solution: { code: 'SELECT pr.nombre, pr.categoria\nFROM productos pr\nLEFT JOIN lineas_pedido l ON l.producto_id = pr.id\nWHERE l.pedido_id IS NULL;', explanation: 'LEFT JOIN conserva todos los productos; los que no se han pedido tienen la línea a NULL y el WHERE se queda con ellos.' },
    reference: ['SELECT pr.nombre, pr.categoria FROM lineas_pedido l RIGHT JOIN productos pr ON pr.id = l.producto_id WHERE l.producto_id IS NULL;'],
    wrongs: [{ code: 'SELECT pr.nombre, pr.categoria FROM productos pr JOIN lineas_pedido l ON l.producto_id = pr.id WHERE l.pedido_id IS NULL;', category: 'comprension' }],
  },

  // ---------- 6.3
  'sql-varias-fix': {
    id: 'sql-varias-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: 'Varias tablas',
    title: 'Motos de cada socia', difficulty: 2, xp: 25, concepts: ['sql-varias-tablas', 'sql-outer-join'], pagina: 'motos',
    statement: 'Lunakiri quiere saber cuántas motos tiene **cada socia**, también las que no tienen ninguna. La consulta funciona con los datos de hoy, pero a una socia sin motos le daría 1. Corrígela.',
    starter: 'SELECT s.nombre, COUNT(*) AS motos\nFROM socias s\nLEFT JOIN motos m ON m.socia_id = s.id\nGROUP BY s.id\nORDER BY s.id;',
    spec: { solucion: 'SELECT s.nombre, COUNT(m.id) AS motos FROM socias s LEFT JOIN motos m ON m.socia_id = s.id GROUP BY s.id ORDER BY s.id;', variantes: [{ label: 'Con una socia sin motos', sql: "INSERT INTO socias VALUES (7, 'Alba', 'Bilbao', 'A2', 2025);" }, OTROS_DATOS.motos] },
    hints: [
      { level: 'Orientación', text: 'Piensa en una socia sin motos: ¿cuántas filas tiene tras el LEFT JOIN? ¿Qué cuenta COUNT(*)?' },
      { level: 'Razonamiento', text: 'COUNT(*) cuenta la fila que el LEFT JOIN rellena con NULL. Cuenta una columna de motos, que será NULL si no hay moto.' },
      { level: 'Pseudocódigo', text: 'contar las motos (no las filas)', pre: true },
      { level: 'Ayuda técnica', text: '`COUNT(m.id) AS motos`' },
    ],
    solution: { code: 'SELECT s.nombre, COUNT(m.id) AS motos\nFROM socias s\nLEFT JOIN motos m ON m.socia_id = s.id\nGROUP BY s.id\nORDER BY s.id;', explanation: 'COUNT(m.id) no cuenta los NULL: una socia sin motos tiene 0, no 1.' },
    reference: ['SELECT s.nombre, COUNT(m.modelo) AS motos FROM socias s LEFT JOIN motos m ON m.socia_id = s.id GROUP BY s.id ORDER BY s.id;'],
    wrongs: [{ code: 'SELECT s.nombre, COUNT(m.id) AS motos FROM socias s JOIN motos m ON m.socia_id = s.id GROUP BY s.id ORDER BY s.id;', category: 'logica' }],
  },
  'sql-varias-build': {
    id: 'sql-varias-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'Varias tablas',
    title: 'Libros fuera de la biblioteca', difficulty: 2, xp: 30, concepts: ['sql-varias-tablas'], pagina: 'biblioteca',
    statement: 'Lista los préstamos **sin devolver** con el **nombre del socio** (`socio`), el **título del libro** (`libro`) y la **fecha de salida**, del más antiguo al más reciente.',
    starter: '-- Escribe aquí tu consulta\n',
    spec: { solucion: 'SELECT s.nombre AS socio, l.titulo AS libro, p.fecha_salida FROM prestamos p JOIN socios s ON s.id = p.socio_id JOIN libros l ON l.id = p.libro_id WHERE p.fecha_devolucion IS NULL ORDER BY p.fecha_salida;', nombres: true, variantes: [OTROS_DATOS.biblioteca] },
    hints: [
      { level: 'Orientación', text: 'Parte de prestamos: el nombre está en socios y el título en libros.' },
      { level: 'Razonamiento', text: 'Dos JOIN (con socios y con libros), un WHERE para los no devueltos y ORDER BY por la fecha de salida.' },
      { level: 'Pseudocódigo', text: 'FROM prestamos UNIR socios (por socio_id) UNIR libros (por libro_id)\nWHERE devolución ES NULL\nORDER BY fecha_salida', pre: true },
      { level: 'Ayuda técnica', text: '`FROM prestamos p JOIN socios s ON s.id = p.socio_id JOIN libros l ON l.id = p.libro_id WHERE p.fecha_devolucion IS NULL ORDER BY p.fecha_salida`' },
    ],
    solution: { code: 'SELECT s.nombre AS socio, l.titulo AS libro, p.fecha_salida\nFROM prestamos p\nJOIN socios s ON s.id = p.socio_id\nJOIN libros l ON l.id = p.libro_id\nWHERE p.fecha_devolucion IS NULL\nORDER BY p.fecha_salida;', explanation: 'Cada JOIN trae una tabla: el socio y el libro de cada préstamo. WHERE deja los pendientes.' },
    wrongs: [{ code: 'SELECT s.nombre AS socio, l.titulo AS libro, p.fecha_salida FROM prestamos p JOIN socios s ON s.id = p.socio_id JOIN libros l ON l.id = p.socio_id WHERE p.fecha_devolucion IS NULL ORDER BY p.fecha_salida;', category: 'logica' }],
  },

  // ---------- Reto del módulo
  'sql-reto-clientes': {
    id: 'sql-reto-clientes', type: 'code', variant: 'build', kindLabel: 'Reto del módulo', topic: 'JOIN y GROUP BY',
    title: 'Los mejores clientes', difficulty: 3, xp: 50, concepts: ['sql-varias-tablas', 'sql-having'], pagina: 'tienda',
    statement: 'La tienda quiere premiar a sus mejores clientes. Sin contar los pedidos **cancelados**, muestra para cada cliente que haya gastado **más de 100 €**:\n\n- `cliente`: su nombre\n- `pedidos`: cuántos pedidos ha hecho\n- `gastado`: el total gastado (suma de `cantidad × precio_unidad`)\n\nOrdénalos del que más ha gastado al que menos.',
    starter: '-- Escribe aquí tu consulta\n',
    spec: {
      solucion: "SELECT c.nombre AS cliente, COUNT(DISTINCT p.id) AS pedidos, SUM(l.cantidad * l.precio_unidad) AS gastado FROM clientes c JOIN pedidos p ON p.cliente_id = c.id JOIN lineas_pedido l ON l.pedido_id = p.id WHERE p.estado <> 'cancelado' GROUP BY c.id HAVING SUM(l.cantidad * l.precio_unidad) > 100 ORDER BY gastado DESC;",
      nombres: true, variantes: [MAS_PEDIDOS],
      misconceptions: [{ sql: "SELECT c.nombre AS cliente, COUNT(p.id) AS pedidos, SUM(l.cantidad * l.precio_unidad) AS gastado FROM clientes c JOIN pedidos p ON p.cliente_id = c.id JOIN lineas_pedido l ON l.pedido_id = p.id WHERE p.estado <> 'cancelado' GROUP BY c.id HAVING SUM(l.cantidad * l.precio_unidad) > 100 ORDER BY gastado DESC;", title: 'Cuentas líneas, no pedidos', msg: 'Después de unir con las líneas, cada pedido aparece una vez por cada línea. `COUNT(p.id)` cuenta líneas; para contar pedidos distintos usa `COUNT(DISTINCT p.id)`.', category: 'logica' }],
    },
    hints: [
      { level: 'Orientación', text: 'Necesitas tres tablas: clientes, pedidos y lineas_pedido. Después, agrupar por cliente y filtrar los grupos.' },
      { level: 'Razonamiento', text: 'Los cancelados se quitan con WHERE (antes de agrupar). El total gastado es SUM(cantidad × precio_unidad). Ojo: tras unir con las líneas, un pedido sale varias veces: cuenta pedidos con COUNT(DISTINCT p.id). Lo de «más de 100 €» va en HAVING.' },
      { level: 'Pseudocódigo', text: 'FROM clientes UNIR pedidos UNIR lineas_pedido\nWHERE pedido no cancelado\nAGRUPAR POR cliente\nQUEDARSE CON total mayor que 100\nSELECT nombre, pedidos distintos, total\nORDENAR POR total de mayor a menor', pre: true },
      { level: 'Ayuda técnica', text: "`… GROUP BY c.id HAVING SUM(l.cantidad * l.precio_unidad) > 100 ORDER BY gastado DESC` y `COUNT(DISTINCT p.id) AS pedidos`" },
    ],
    solution: { code: "SELECT c.nombre AS cliente,\n       COUNT(DISTINCT p.id) AS pedidos,\n       SUM(l.cantidad * l.precio_unidad) AS gastado\nFROM clientes c\nJOIN pedidos p       ON p.cliente_id = c.id\nJOIN lineas_pedido l ON l.pedido_id = p.id\nWHERE p.estado <> 'cancelado'\nGROUP BY c.id\nHAVING SUM(l.cantidad * l.precio_unidad) > 100\nORDER BY gastado DESC;", explanation: 'Se unen las tres tablas, se quitan los pedidos cancelados, se agrupa por cliente y HAVING deja los que superan 100 €. COUNT(DISTINCT p.id) evita contar cada pedido una vez por línea.' },
    reference: ["SELECT c.nombre AS cliente, COUNT(DISTINCT p.id) AS pedidos, SUM(l.cantidad * l.precio_unidad) AS gastado FROM lineas_pedido l JOIN pedidos p ON p.id = l.pedido_id JOIN clientes c ON c.id = p.cliente_id WHERE p.estado != 'cancelado' GROUP BY c.id HAVING gastado > 100 ORDER BY 3 DESC;"],
    wrongs: [
      { code: "SELECT c.nombre AS cliente, COUNT(p.id) AS pedidos, SUM(l.cantidad * l.precio_unidad) AS gastado FROM clientes c JOIN pedidos p ON p.cliente_id = c.id JOIN lineas_pedido l ON l.pedido_id = p.id WHERE p.estado <> 'cancelado' GROUP BY c.id HAVING gastado > 100 ORDER BY gastado DESC;", category: 'logica' },
      { code: "SELECT c.nombre AS cliente, COUNT(DISTINCT p.id) AS pedidos, SUM(l.cantidad * l.precio_unidad) AS gastado FROM clientes c JOIN pedidos p ON p.cliente_id = c.id JOIN lineas_pedido l ON l.pedido_id = p.id GROUP BY c.id HAVING gastado > 100 ORDER BY gastado DESC;", category: 'logica' },
    ],
  },
});

export const REVIEW_M6 = [
  { id: 'sql-r-fk', concept: 'sql-relaciones', mode: 'choice', question: 'Una clave foránea es…', options: [{ text: 'una columna que guarda el id de una fila de otra tabla', correct: true }, { text: 'la clave primaria de la tabla' }, { text: 'una contraseña de la base de datos' }], explain: '`pedidos.cliente_id` apunta a `clientes.id`.' },
  { id: 'sql-r-join', concept: 'sql-inner-join', mode: 'choice', question: 'Con JOIN (INNER), las filas sin pareja…', options: [{ text: 'no salen', correct: true }, { text: 'salen con NULL' }, { text: 'dan error' }], explain: 'Para conservarlas hace falta LEFT JOIN.' },
  { id: 'sql-r-ambigua', concept: 'sql-inner-join', mode: 'choice', question: '¿Cómo se evita el error «ambiguous column name: id»?', options: [{ text: 'Escribiendo la tabla delante: clientes.id', correct: true }, { text: 'Cambiando JOIN por LEFT JOIN' }, { text: 'Quitando el ON' }], explain: 'Las dos tablas tienen `id`: hay que decir de cuál.' },
  { id: 'sql-r-falta', concept: 'sql-outer-join', mode: 'choice', question: 'Para encontrar los clientes sin pedidos…', options: [{ text: 'LEFT JOIN pedidos y WHERE pedidos.id IS NULL', correct: true }, { text: 'JOIN pedidos y WHERE pedidos.id IS NULL' }, { text: 'JOIN pedidos y WHERE pedidos.id = 0' }], explain: 'Solo LEFT JOIN conserva los que no tienen pareja (con NULL).' },
  { id: 'sql-r-countleft', concept: 'sql-varias-tablas', mode: 'choice', question: 'Tras un LEFT JOIN, ¿qué da 0 a un cliente sin pedidos?', options: [{ text: 'COUNT(p.id)', correct: true }, { text: 'COUNT(*)' }, { text: 'COUNT(c.id)' }], explain: 'COUNT de una columna de la derecha no cuenta los NULL.' },
  { id: 'sql-r-cross', concept: 'sql-varias-tablas', mode: 'text', question: '¿Cuántas filas da el CROSS JOIN de una tabla de 3 filas con otra de 4?', answer: '12', explain: 'Todas las combinaciones: 3 × 4.' },
];
