// SQL · Ampliación · A1 · Modificar datos.
// W3Schools: INSERT INTO, INSERT INTO SELECT, UPDATE, DELETE (y SELECT INTO, que en MariaDB es
// CREATE TABLE … AS SELECT). Más: restricciones que protegen los datos, transacciones (BEGIN, COMMIT,
// ROLLBACK), RETURNING y UPSERT.
// Requisito: la parte de Consultas (módulos 1 a 8).
import { conBase, OTROS_DATOS } from './comun.js';

export const CONCEPTS_X1 = {
  'sql-insert': { name: 'Insertar filas: INSERT INTO', short: 'INSERT' },
  'sql-restricciones': { name: 'Las reglas de la tabla: claves, NOT NULL, UNIQUE y CHECK', short: 'Restricciones' },
  'sql-update-delete': { name: 'Modificar y borrar: UPDATE y DELETE', short: 'UPDATE y DELETE' },
  'sql-transacciones': { name: 'Transacciones: BEGIN, COMMIT y ROLLBACK', short: 'Transacciones' },
};

const TRANSACCION = [
  { re: '\\b(begin|start\\s+transaction)\\b', flags: 'i', msg: 'El enunciado pide hacerlo en una transacción: empieza con BEGIN (o START TRANSACTION).', title: 'Falta BEGIN', category: 'comprension' },
  { re: '\\bcommit\\b', flags: 'i', msg: 'Termina la transacción con COMMIT para confirmar los cambios.', title: 'Falta COMMIT', category: 'comprension' },
];

// ===================================================================== A1.1
const L_INSERT = {
  id: 'sql-amp-insertar', moduleId: 'sql-x1', code: 'A1.1', title: 'Insertar filas: INSERT INTO', minutes: 25, bonusXp: 25,
  teaser: 'Hasta ahora solo has preguntado. Ahora vas a escribir en la base de datos: añadir clientes, productos y motos, y ver cómo las reglas de cada tabla protegen los datos.',
  celebration: 'Ya añades filas con INSERT INTO (una, varias o copiadas de una consulta) y entiendes los errores de las restricciones.',
  objectives: ['Añadir filas con INSERT INTO … VALUES', 'Dejar que MariaDB ponga el id (AUTO_INCREMENT) y los valores por defecto', 'Entender los errores de claves, NOT NULL, UNIQUE y CHECK', 'Copiar filas con INSERT INTO … SELECT'],
  prerequisites: ['Parte de Consultas (módulos 1 a 8)'],
  steps: [
    {
      id: 'insert', title: 'INSERT INTO … VALUES', concepts: ['sql-insert'],
      blocks: [
        { type: 'p', text: '**INSERT INTO** añade filas a una tabla. Se escribe la tabla, **entre paréntesis las columnas** que rellenas y, después de **VALUES**, los valores en el mismo orden. Detrás, un SELECT para ver cómo ha quedado:' },
        { type: 'code', run: true, code: "INSERT INTO clientes (nombre, ciudad, email, fecha_alta)\nVALUES ('Noa Lara', 'Madrid', 'noa.lara@correo.es', '2025-12-01');\n\nSELECT * FROM clientes WHERE id >= 9;", pagina: 'tienda' },
        {
          type: 'five', items: {
            'El id': 'No lo hemos escrito: la columna `id` es `AUTO_INCREMENT`, así que se rellena sola con el siguiente número.',
            'Columnas que faltan': 'Se quedan en NULL, o con su valor por defecto si la tabla tiene `DEFAULT` (el stock de productos es 0 por defecto).',
            'Sin lista de columnas': '`INSERT INTO clientes VALUES (…)` también funciona, pero hay que dar todas las columnas en orden. Con la lista es más claro y no se rompe si la tabla cambia.',
          },
        },
        { type: 'p', text: 'Se pueden insertar **varias filas** a la vez, separando los paréntesis con comas:' },
        { type: 'code', run: true, code: "INSERT INTO productos (nombre, categoria, precio, stock) VALUES\n  ('Webcam HD', 'Electrónica', 42.00, 15),\n  ('Archivador', 'Papelería', 9.50, 30);\n\nSELECT id, nombre, stock FROM productos WHERE id > 11;", pagina: 'tienda' },
        { type: 'p', text: 'Para usar el id de la fila que acabas de insertar (por ejemplo, para darle una moto a una socia nueva), búscalo con una subconsulta, `(SELECT id FROM socias WHERE nombre = \'Alba\')`, o con `LAST_INSERT_ID()`, que da el id que AUTO_INCREMENT puso en la **última** fila insertada.' },
        { type: 'code', run: true, code: "INSERT INTO socias (nombre, ciudad, carnet, alta)\nVALUES ('Alba', 'Bilbao', 'A2', 2025);\n\nINSERT INTO motos (socia_id, marca, modelo, cc, anio, color)\nVALUES ((SELECT id FROM socias WHERE nombre = 'Alba'), 'BMW', 'G 310 R', 313, 2025, 'blanco');\n\nSELECT s.id, s.nombre, m.modelo\nFROM socias s JOIN motos m ON m.socia_id = s.id\nWHERE s.nombre = 'Alba';", pagina: 'motos' },
        {
          type: 'check', id: 'sql-q-amp-id', concept: 'sql-insert', mode: 'text',
          question: 'La tabla clientes tiene los ids del 1 al 10. ¿Qué id recibe Noa Lara?', answer: '11',
          explain: 'Una columna AUTO_INCREMENT sin valor recibe el siguiente al mayor que hay.',
        },
      ],
    },
    {
      id: 'restricciones', title: 'Las reglas de la tabla', concepts: ['sql-restricciones'],
      blocks: [
        { type: 'p', text: 'Al crear una tabla se le ponen **restricciones**: reglas que la base de datos hace cumplir siempre. Si un INSERT las rompe, da error y **no inserta nada**. Prueba este: ya hay un cliente con ese email.' },
        { type: 'code', run: true, code: "INSERT INTO clientes (nombre, email, fecha_alta)\nVALUES ('Ana bis', 'ana.torres@correo.es', '2025-12-01');", pagina: 'tienda', error: true },
        {
          type: 'five', items: {
            'PRIMARY KEY': 'El id no se puede repetir: «Duplicate entry \'1\' for key \'PRIMARY\'». Tampoco puede ser NULL.',
            UNIQUE: 'Ese valor no se puede repetir (en la tienda, el email).',
            'NOT NULL': 'El dato es obligatorio (por ejemplo, la fecha de alta).',
            'FOREIGN KEY': 'Un pedido tiene que ser de un cliente que exista: `cliente_id = 99` da «Cannot add or update a child row: a foreign key constraint fails».',
            CHECK: 'Una condición propia: el precio no puede ser negativo (`CHECK (precio >= 0)`).',
          },
        },
        { type: 'code', run: true, code: "INSERT INTO pedidos (cliente_id, fecha, estado)\nVALUES (99, '2025-12-01', 'pendiente');", pagina: 'tienda', error: true },
        { type: 'callout', tone: 'tip', title: 'Los errores son tus amigos', text: 'Las restricciones evitan datos imposibles: un pedido de nadie, un precio negativo, dos cuentas con el mismo email. Mejor un error ahora que un dato roto que nadie ve. En A2 aprenderás a ponerlas al crear tus tablas.' },
        {
          type: 'check', id: 'sql-q-amp-todo-o-nada', concept: 'sql-restricciones', mode: 'choice',
          question: "Un INSERT añade dos productos a la vez y el segundo tiene precio -1 (la tabla tiene `CHECK (precio >= 0)`). ¿Qué pasa?",
          code: "INSERT INTO productos (nombre, categoria, precio, stock) VALUES\n  ('Webcam', 'Electrónica', 42.00, 15),\n  ('Malo', 'Papelería', -1, 30);",
          options: [
            { text: 'Da error y no inserta ninguno', correct: true },
            { text: 'Inserta la webcam y da error en el segundo', why: 'Cada sentencia es «todo o nada»: si una fila falla, se deshace la sentencia entera.' },
            { text: 'Inserta los dos y avisa', why: 'Las restricciones no avisan: impiden el cambio.' },
          ],
        },
      ],
    },
    {
      id: 'insert-select', title: 'INSERT INTO … SELECT', concepts: ['sql-insert'],
      blocks: [
        { type: 'p', text: 'En lugar de VALUES, un **SELECT** puede dar las filas que se insertan. La tienda crea un «pack de 2» de cada producto de Papelería, con un 10 % de descuento sobre el doble del precio y sin stock todavía:' },
        { type: 'code', run: true, code: "INSERT INTO productos (nombre, categoria, precio, stock)\nSELECT CONCAT(nombre, ' (pack de 2)'), categoria, ROUND(precio * 1.8, 2), 0\nFROM productos\nWHERE categoria = 'Papelería';\n\nSELECT id, nombre, precio FROM productos WHERE id > 12;", pagina: 'tienda' },
        { type: 'p', text: 'Las columnas del SELECT se emparejan **por orden** con la lista de columnas del INSERT, no por nombre.' },
        {
          type: 'more', summary: 'Más formas de insertar', items: [
            '`RETURNING`: al final de un INSERT (o de un DELETE) devuelve las filas tocadas: `INSERT INTO clientes (…) VALUES (…) RETURNING id;` (MariaDB 10.5+).',
            '`INSERT IGNORE`: si una fila rompe una restricción, la salta sin error (en SQLite se escribe `INSERT OR IGNORE`).',
            '`INSERT … ON DUPLICATE KEY UPDATE stock = stock + VALUES(stock)` inserta o, si la clave ya existe, actualiza. `VALUES(stock)` es el valor que intentabas insertar. (En PostgreSQL y SQLite: `ON CONFLICT … DO UPDATE`.)',
            '`SELECT … INTO nueva_tabla` (de W3Schools, para SQL Server) no existe en MariaDB: se escribe `CREATE TABLE nueva_tabla AS SELECT …`.',
          ],
        },
        {
          type: 'check', id: 'sql-q-amp-insert-select', concept: 'sql-insert', mode: 'text',
          question: 'Hay 3 productos de Papelería. ¿Cuántas filas inserta el ejemplo del pack de 2?', answer: '3',
          explain: 'Una fila por cada fila que devuelve el SELECT.',
        },
      ],
    },
    { id: 'a1', activity: 'sql-amp-default-predict' },
    { id: 'a2', activity: 'sql-amp-socia-build' },
    { id: 'a3', activity: 'sql-amp-pack-complete' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`INSERT INTO tabla (col1, col2) VALUES (v1, v2), (…);` añade una o varias filas.',
    'El id AUTO_INCREMENT se pone solo (`LAST_INSERT_ID()` lo devuelve); las columnas que faltan quedan en NULL o con su DEFAULT.',
    'PRIMARY KEY, UNIQUE, NOT NULL, FOREIGN KEY y CHECK impiden datos imposibles: si se rompen, la sentencia entera no se aplica.',
    '`INSERT INTO tabla (…) SELECT …` inserta las filas que devuelve una consulta.',
  ],
};

// ===================================================================== A1.2
const L_UPDATE = {
  id: 'sql-amp-modificar', moduleId: 'sql-x1', code: 'A1.2', title: 'Modificar y borrar: UPDATE y DELETE', minutes: 25, bonusXp: 25,
  teaser: 'Subir precios, marcar un libro como devuelto, borrar clientes que nunca compraron. Dos sentencias muy útiles y muy peligrosas: sin WHERE, cambian toda la tabla.',
  celebration: 'Ya modificas y borras filas con UPDATE y DELETE, y sabes protegerte del error más temido: olvidar el WHERE.',
  objectives: ['Cambiar valores con UPDATE … SET … WHERE', 'Borrar filas con DELETE FROM … WHERE', 'Comprobar con un SELECT antes de cambiar nada', 'Entender por qué a veces no se puede borrar una fila'],
  prerequisites: ['Lección A1.1'],
  steps: [
    {
      id: 'update', title: 'UPDATE … SET … WHERE', concepts: ['sql-update-delete'],
      blocks: [
        { type: 'p', text: '**UPDATE** cambia valores de filas que ya existen. **SET** dice qué columnas y con qué valor; **WHERE**, a qué filas. Subimos un 10 % los productos de Papelería:' },
        { type: 'code', run: true, code: "UPDATE productos\nSET precio = ROUND(precio * 1.10, 2)\nWHERE categoria = 'Papelería';\n\nSELECT nombre, precio FROM productos WHERE categoria = 'Papelería';", pagina: 'tienda' },
        { type: 'p', text: 'El nuevo valor puede usar el antiguo (`precio * 1.10`) y se pueden cambiar **varias columnas** separándolas con comas. Reponer 20 unidades de lo agotado y bajarle un euro:' },
        { type: 'code', run: true, code: "UPDATE productos\nSET stock = stock + 20, precio = precio - 1\nWHERE stock = 0;\n\nSELECT id, nombre, precio, stock FROM productos WHERE id IN (7, 12);", pagina: 'tienda' },
        {
          type: 'check', id: 'sql-q-amp-update', concept: 'sql-update-delete', mode: 'text',
          question: 'En la biblioteca hay 4 préstamos sin devolver (fecha_devolucion IS NULL). ¿Cuántas filas cambia esta sentencia?',
          code: "UPDATE prestamos\nSET fecha_devolucion = '2025-12-03'\nWHERE socio_id = 1 AND fecha_devolucion IS NULL;", answer: '1',
          explain: 'De los préstamos de Irene (socio 1), solo el 8 está sin devolver. Los otros dos ya tenían fecha y no se tocan.',
        },
      ],
    },
    {
      id: 'sin-where', title: 'El peligro: olvidar el WHERE', concepts: ['sql-update-delete'],
      blocks: [
        { type: 'p', text: 'Un UPDATE o un DELETE **sin WHERE** afecta a **todas** las filas. Fíjate en el mensaje: «12 filas modificadas». Aquí no pasa nada, porque cada ejecución parte de una base nueva; en una base de datos de verdad, acabas de dejar sin stock toda la tienda.' },
        { type: 'code', run: true, code: 'UPDATE productos\nSET stock = 0;', pagina: 'tienda' },
        { type: 'callout', tone: 'warn', title: 'La regla de oro', text: 'Antes de un UPDATE o un DELETE, escribe un **SELECT con el mismo WHERE** y mira qué filas salen. Si son las que quieres, cambia `SELECT *` por `UPDATE … SET …` o `DELETE`. Y en una base de verdad, hazlo dentro de una transacción (lección A1.3).' },
        {
          type: 'check', id: 'sql-q-amp-sin-where', concept: 'sql-update-delete', mode: 'choice',
          question: '¿Qué hace `DELETE FROM salidas;`?',
          options: [
            { text: 'Borra todas las filas de salidas (la tabla sigue existiendo, vacía)', correct: true },
            { text: 'Da error porque falta el WHERE', why: 'Es válido: SQL no te protege. Por eso hay que mirar antes con un SELECT.' },
            { text: 'Borra la tabla salidas', why: 'Para borrar la tabla entera (estructura incluida) está DROP TABLE, en A2.' },
          ],
        },
      ],
    },
    {
      id: 'delete', title: 'DELETE FROM … WHERE', concepts: ['sql-update-delete', 'sql-restricciones'],
      blocks: [
        { type: 'p', text: '**DELETE FROM** borra las filas que cumplen el WHERE. El WHERE puede llevar subconsultas: borramos los clientes que **nunca han hecho un pedido**.' },
        { type: 'code', run: true, code: 'DELETE FROM clientes\nWHERE id NOT IN (SELECT cliente_id FROM pedidos);\n\nSELECT id, nombre FROM clientes;', pagina: 'tienda' },
        { type: 'p', text: 'Las claves ajenas también protegen al borrar: el pedido 4 tiene líneas que apuntan a él, así que no se puede borrar y dejarlas huérfanas.' },
        { type: 'code', run: true, code: 'DELETE FROM pedidos WHERE id = 4;', pagina: 'tienda', error: true },
        { type: 'p', text: 'Primero hay que borrar lo que depende de él (sus líneas) y después el pedido:' },
        { type: 'code', run: true, code: 'DELETE FROM lineas_pedido WHERE pedido_id = 4;\nDELETE FROM pedidos WHERE id = 4;\n\nSELECT COUNT(*) AS pedidos FROM pedidos;', pagina: 'tienda' },
        {
          type: 'more', summary: 'Más sobre UPDATE y DELETE', items: [
            '`TRUNCATE TABLE tabla` vacía una tabla entera de golpe (más rápido que `DELETE FROM tabla;`). No funciona si otras tablas tienen claves ajenas que apuntan a ella.',
            'Con `ON DELETE CASCADE` en la clave ajena, borrar el pedido borraría también sus líneas. Lo verás al crear tablas (A2).',
            'El SET puede usar una subconsulta correlacionada: `UPDATE productos SET stock = stock - (SELECT …) WHERE …`.',
            'En la vida real muchas apps no borran: marcan la fila (`estado = \'cancelado\'`, `activo = 0`). Se llama **borrado lógico** y permite deshacer.',
          ],
        },
      ],
    },
    { id: 'a1', activity: 'sql-amp-devolucion-fix' },
    { id: 'a2', activity: 'sql-amp-cancelar-build' },
    { id: 'a3', activity: 'sql-amp-borrar-predict' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`UPDATE tabla SET col = valor, otra = valor WHERE …;` cambia las filas que cumplen el WHERE.',
    '`DELETE FROM tabla WHERE …;` borra filas. Sin WHERE, todas.',
    'Regla de oro: antes, un SELECT con el mismo WHERE.',
    'Una clave ajena impide borrar una fila a la que otras apuntan: borra primero las que dependen de ella.',
  ],
};

// ===================================================================== A1.3
const L_TRANSACCIONES = {
  id: 'sql-amp-transacciones', moduleId: 'sql-x1', code: 'A1.3', title: 'Transacciones: todo o nada', minutes: 25, bonusXp: 30,
  teaser: 'Registrar un pedido son varios pasos: el pedido, sus líneas y bajar el stock. Si algo falla a mitad, la base queda a medias. Las transacciones juntan varios cambios en uno solo: o se hacen todos, o ninguno.',
  celebration: 'Ya agrupas cambios en transacciones con BEGIN y COMMIT, y los deshaces con ROLLBACK.',
  objectives: ['Agrupar varios cambios con BEGIN y COMMIT', 'Deshacer cambios con ROLLBACK', 'Saber qué significan las siglas ACID', 'Registrar un pedido completo de forma segura'],
  prerequisites: ['Lección A1.2'],
  steps: [
    {
      id: 'begin', title: 'BEGIN y COMMIT', concepts: ['sql-transacciones'],
      blocks: [
        { type: 'p', text: 'Una **transacción** es un grupo de sentencias que se aplican **juntas**. Empieza con **BEGIN** y termina con **COMMIT** (confirmar). Hasta el COMMIT, los cambios son provisionales: si algo falla, no queda nada a medias.' },
        { type: 'p', text: 'Marta (cliente 3) compra un teclado y dos cuadernos. Fíjate en que la línea guarda el **precio de ese momento** (`precio_unidad`): si mañana cambia el precio del producto, el pedido antiguo no debe cambiar.' },
        { type: 'code', run: true, code: "BEGIN;\n\nINSERT INTO pedidos (cliente_id, fecha, estado)\nVALUES (3, '2025-12-01', 'pendiente');\n\nINSERT INTO lineas_pedido (pedido_id, producto_id, cantidad, precio_unidad)\nVALUES ((SELECT MAX(id) FROM pedidos), 2, 1, 89.00),\n       ((SELECT MAX(id) FROM pedidos), 5, 2, 7.95);\n\nUPDATE productos SET stock = stock - 1 WHERE id = 2;\nUPDATE productos SET stock = stock - 2 WHERE id = 5;\n\nCOMMIT;\n\nSELECT l.pedido_id, pr.nombre, l.cantidad, pr.stock\nFROM lineas_pedido l JOIN productos pr ON pr.id = l.producto_id\nWHERE l.pedido_id = 13;", pagina: 'tienda' },
        {
          type: 'five', items: {
            Atomicidad: 'Todo o nada: o se aplican todos los cambios, o ninguno.',
            Consistencia: 'Al terminar, se siguen cumpliendo todas las reglas de las tablas.',
            Aislamiento: 'Quien consulte a la vez no ve el pedido a medias.',
            Durabilidad: 'Después del COMMIT, los cambios se quedan aunque se vaya la luz.',
          },
        },
        { type: 'p', text: 'Son las propiedades **ACID**, la razón por la que los bancos y las tiendas confían en las bases de datos.' },
      ],
    },
    {
      id: 'rollback', title: 'ROLLBACK: deshacer', concepts: ['sql-transacciones'],
      blocks: [
        { type: 'p', text: 'Si en lugar de COMMIT escribes **ROLLBACK**, todos los cambios desde el BEGIN se deshacen. Este UPDATE deja todo sin stock… y el ROLLBACK lo devuelve como estaba (615 unidades en total):' },
        { type: 'code', run: true, code: 'BEGIN;\nUPDATE productos SET stock = 0;\nROLLBACK;\n\nSELECT SUM(stock) AS unidades FROM productos;', pagina: 'tienda' },
        { type: 'p', text: 'En una aplicación real, el programa hace ROLLBACK cuando algo sale mal a mitad (un error, un producto sin stock…) y COMMIT cuando todo ha ido bien.' },
        {
          type: 'more', summary: 'Transacciones en otras bases de datos', items: [
            'En MariaDB también se escribe `START TRANSACTION` (la forma estándar) o `BEGIN WORK`. En SQL Server y SQLite, `BEGIN TRANSACTION`.',
            'Sin BEGIN, cada sentencia es su propia transacción (por eso un INSERT de varias filas es «todo o nada»).',
            '`SAVEPOINT nombre` y `ROLLBACK TO nombre` deshacen solo una parte de la transacción.',
          ],
        },
        {
          type: 'check', id: 'sql-q-amp-rollback', concept: 'sql-transacciones', mode: 'text',
          question: 'La tabla motos tiene 9 filas. ¿Cuántas tiene después de esto?',
          code: 'BEGIN;\nDELETE FROM motos WHERE cc < 500;\nROLLBACK;', answer: '9',
          explain: 'ROLLBACK deshace el DELETE: la tabla queda como antes del BEGIN.',
        },
      ],
    },
    { id: 'a1', activity: 'sql-amp-devolver-complete' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`BEGIN; …; COMMIT;` aplica varios cambios como uno solo.',
    '`ROLLBACK` deshace todo lo hecho desde el BEGIN.',
    'ACID: atomicidad, consistencia, aislamiento y durabilidad.',
    'Lo que se hace en varios pasos (un pedido con sus líneas y su stock) va en una transacción.',
  ],
};

export const LESSONS_X1 = [L_INSERT, L_UPDATE, L_TRANSACCIONES];

export const ACTIVITIES_X1 = conBase({
  // ---------- A1.1
  'sql-amp-default-predict': {
    id: 'sql-amp-default-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'INSERT',
    title: 'Un producto sin stock', difficulty: 1, xp: 10, concepts: ['sql-insert'], pagina: 'tienda',
    prompt: 'La tabla productos se creó con `stock INT NOT NULL DEFAULT 0`. Este INSERT no da el stock. **¿Qué stock tiene el producto nuevo?**',
    code: "INSERT INTO productos (nombre, categoria, precio)\nVALUES ('Posavasos', 'Hogar', 3.00);\n\nSELECT * FROM productos WHERE nombre = 'Posavasos';",
    options: [
      { text: '0', correct: true },
      { text: 'NULL', concept: 'sql-insert', why: 'Quedaría en NULL si la columna no tuviera DEFAULT. Aquí tiene DEFAULT 0.' },
      { text: 'Da error: stock es NOT NULL', concept: 'sql-restricciones', why: 'Daría error si no hubiera DEFAULT. El valor por defecto rellena la columna y cumple el NOT NULL.' },
    ],
    explain: ['El INSERT no da el stock.', 'La columna tiene DEFAULT 0, así que MariaDB pone 0.', 'NOT NULL se cumple: 0 no es NULL.'],
  },
  'sql-amp-socia-build': {
    id: 'sql-amp-socia-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'INSERT',
    title: 'Una socia nueva en el club', difficulty: 3, xp: 30, concepts: ['sql-insert'], pagina: 'motos',
    statement: "Maite se apunta al club: es de **Valencia**, tiene el carnet **A2** y se da de alta en **2025**. Su moto es una **Royal Enfield Hunter 350** de **349** cc, del **2025**, color **gris**.\n\nInserta a Maite en `socias` y su moto en `motos` (con su `socia_id`). **No escribas el id de Maite a mano**: búscalo con una subconsulta o con `last_insert_rowid()`.",
    starter: '-- 1) La socia\n\n-- 2) Su moto\n',
    spec: {
      solucion: "INSERT INTO socias (nombre, ciudad, carnet, alta) VALUES ('Maite', 'Valencia', 'A2', 2025); INSERT INTO motos (socia_id, marca, modelo, cc, anio, color) VALUES ((SELECT id FROM socias WHERE nombre = 'Maite'), 'Royal Enfield', 'Hunter 350', 349, 2025, 'gris');",
      despues: "SELECT s.nombre, s.ciudad, s.carnet, s.alta, m.marca, m.modelo, m.cc, m.anio, m.color FROM socias s JOIN motos m ON m.socia_id = s.id WHERE s.nombre = 'Maite';",
      variantes: [OTROS_DATOS.motos],
      misconceptions: [{ sql: "INSERT INTO socias (nombre, ciudad, carnet, alta) VALUES ('Maite', 'Valencia', 'A2', 2025); INSERT INTO motos (socia_id, marca, modelo, cc, anio, color) VALUES (7, 'Royal Enfield', 'Hunter 350', 349, 2025, 'gris');", title: 'Has escrito el id a mano', msg: 'Con estos datos, Maite no es la socia 7 (ya hay otra) y su moto acaba siendo de otra persona. Busca su id: `(SELECT id FROM socias WHERE nombre = \'Maite\')`.', category: 'logica' }],
    },
    hints: [
      { level: 'Orientación', text: 'Son dos INSERT: primero la socia (sin id, se pone solo) y después la moto.' },
      { level: 'Razonamiento', text: 'En el segundo INSERT, el valor de socia_id es una subconsulta entre paréntesis que busca el id de Maite.' },
      { level: 'Pseudocódigo', text: "INSERTAR EN socias (nombre, ciudad, carnet, alta) LOS VALORES de Maite\nINSERTAR EN motos (socia_id, marca, modelo, cc, anio, color)\n  LOS VALORES (id de Maite buscado con SELECT, 'Royal Enfield', …)", pre: true },
      { level: 'Ayuda técnica', text: "`INSERT INTO motos (socia_id, marca, modelo, cc, anio, color) VALUES ((SELECT id FROM socias WHERE nombre = 'Maite'), 'Royal Enfield', 'Hunter 350', 349, 2025, 'gris');`" },
    ],
    solution: { code: "INSERT INTO socias (nombre, ciudad, carnet, alta)\nVALUES ('Maite', 'Valencia', 'A2', 2025);\n\nINSERT INTO motos (socia_id, marca, modelo, cc, anio, color)\nVALUES ((SELECT id FROM socias WHERE nombre = 'Maite'),\n        'Royal Enfield', 'Hunter 350', 349, 2025, 'gris');", explanation: 'El id de Maite lo pone MariaDB (AUTO_INCREMENT). Para la moto se busca con una subconsulta, así funciona aunque en la tabla haya más socias.' },
    reference: ["INSERT INTO socias (nombre, ciudad, carnet, alta) VALUES ('Maite', 'Valencia', 'A2', 2025); INSERT INTO motos (socia_id, marca, modelo, cc, anio, color) VALUES (LAST_INSERT_ID(), 'Royal Enfield', 'Hunter 350', 349, 2025, 'gris');"],
    wrongs: [{ code: "INSERT INTO socias (nombre, ciudad, carnet, alta) VALUES ('Maite', 'Valencia', 'A2', 2025); INSERT INTO motos (socia_id, marca, modelo, cc, anio, color) VALUES (7, 'Royal Enfield', 'Hunter 350', 349, 2025, 'gris');", category: 'logica' }],
  },
  'sql-amp-pack-complete': {
    id: 'sql-amp-pack-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: 'INSERT … SELECT',
    title: 'Packs de Papelería', difficulty: 2, xp: 20, concepts: ['sql-insert'], pagina: 'tienda',
    statement: 'Completa la sentencia para crear un «pack de 2» de **cada producto de Papelería**: nombre con « (pack de 2)» al final, la misma categoría, el precio de dos unidades con un 10 % de descuento (`precio * 1.8`, redondeado a 2 decimales) y stock 0.',
    starter: "INSERT INTO productos (nombre, categoria, precio, stock)\n___ CONCAT(nombre, ' (pack de 2)'), categoria, ROUND(precio * 1.8, 2), 0\n___ productos\n___ categoria = 'Papelería';",
    spec: { blanks: true, solucion: "INSERT INTO productos (nombre, categoria, precio, stock) SELECT CONCAT(nombre, ' (pack de 2)'), categoria, ROUND(precio * 1.8, 2), 0 FROM productos WHERE categoria = 'Papelería';", despues: 'SELECT nombre, categoria, precio, stock FROM productos;', variantes: [OTROS_DATOS.tienda] },
    hints: [
      { level: 'Orientación', text: 'Las filas que se insertan salen de una consulta.' },
      { level: 'Razonamiento', text: 'Faltan las tres palabras clave de una consulta: la que elige columnas, la que dice de qué tabla y la que filtra.' },
      { level: 'Pseudocódigo', text: 'INSERTAR EN productos (…)\nSELECCIONAR … DE productos DONDE categoria = Papelería', pre: true },
      { level: 'Ayuda técnica', text: '`SELECT`, `FROM` y `WHERE`.' },
    ],
    solution: { code: "INSERT INTO productos (nombre, categoria, precio, stock)\nSELECT CONCAT(nombre, ' (pack de 2)'), categoria, ROUND(precio * 1.8, 2), 0\nFROM productos\nWHERE categoria = 'Papelería';", explanation: 'El SELECT devuelve una fila por producto de Papelería y el INSERT las añade, emparejando las columnas por orden.' },
    wrongs: [{ code: "INSERT INTO productos (nombre, categoria, precio, stock) SELECT CONCAT(nombre, ' (pack de 2)'), categoria, ROUND(precio * 1.8, 2), 0 FROM productos;", category: 'logica' }],
  },

  // ---------- A1.2
  'sql-amp-devolucion-fix': {
    id: 'sql-amp-devolucion-fix', type: 'code', variant: 'fix', kindLabel: 'Corrige el error', topic: 'UPDATE',
    title: 'Irene devuelve su libro', difficulty: 2, xp: 20, concepts: ['sql-update-delete'], pagina: 'biblioteca',
    statement: 'Irene (socio 1) ha devuelto hoy, **2025-12-03**, el libro que tenía en préstamo. Este UPDATE quería registrarlo, pero cambia la fecha de **todos** los préstamos. Corrígelo para que solo cambie **el préstamo de Irene que estaba sin devolver**.',
    starter: "UPDATE prestamos\nSET fecha_devolucion = '2025-12-03';",
    spec: {
      solucion: "UPDATE prestamos SET fecha_devolucion = '2025-12-03' WHERE socio_id = 1 AND fecha_devolucion IS NULL;",
      despues: 'SELECT id, socio_id, fecha_devolucion FROM prestamos;',
      variantes: [OTROS_DATOS.biblioteca],
      misconceptions: [{ sql: "UPDATE prestamos SET fecha_devolucion = '2025-12-03' WHERE socio_id = 1;", title: 'Cambias también los préstamos ya devueltos', msg: 'Irene tiene otros préstamos que ya devolvió, con su fecha. Añade `AND fecha_devolucion IS NULL` para tocar solo el que tenía pendiente.', category: 'logica' }],
    },
    hints: [
      { level: 'Orientación', text: 'Falta el WHERE: sin él, el UPDATE cambia todas las filas.' },
      { level: 'Razonamiento', text: 'Son dos condiciones: que el préstamo sea de Irene y que no estuviera devuelto (NULL se compara con IS NULL).' },
      { level: 'Pseudocódigo', text: 'ACTUALIZAR prestamos PONER fecha_devolucion = hoy\nDONDE socio_id = 1 Y fecha_devolucion ES NULA', pre: true },
      { level: 'Ayuda técnica', text: '`WHERE socio_id = 1 AND fecha_devolucion IS NULL`' },
    ],
    solution: { code: "UPDATE prestamos\nSET fecha_devolucion = '2025-12-03'\nWHERE socio_id = 1 AND fecha_devolucion IS NULL;", explanation: 'Solo cambia el préstamo 8: los otros préstamos de Irene ya tenían fecha de devolución y deben conservarla.' },
    wrongs: [{ code: "UPDATE prestamos SET fecha_devolucion = '2025-12-03' WHERE socio_id = 1;", category: 'logica' }],
  },
  'sql-amp-cancelar-build': {
    id: 'sql-amp-cancelar-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'UPDATE',
    title: 'Cancelar pedidos olvidados', difficulty: 2, xp: 25, concepts: ['sql-update-delete'], pagina: 'tienda',
    statement: "La tienda cancela los pedidos que llevan demasiado tiempo pendientes. Cambia a `'cancelado'` el estado de los pedidos **pendientes** con fecha **anterior al 1 de noviembre de 2025**. Los demás no se tocan.",
    starter: '-- Consejo: prueba primero con un SELECT y el mismo WHERE\n',
    spec: {
      solucion: "UPDATE pedidos SET estado = 'cancelado' WHERE estado = 'pendiente' AND fecha < '2025-11-01';",
      despues: 'SELECT id, estado FROM pedidos;',
      variantes: [{ label: 'Con más pedidos', sql: "INSERT INTO pedidos VALUES (20, 6, '2025-08-02', 'pendiente'), (21, 10, '2025-07-15', 'enviado'), (22, 3, '2025-11-01', 'pendiente');" }],
      misconceptions: [{ sql: "UPDATE pedidos SET estado = 'cancelado' WHERE fecha < '2025-11-01';", title: 'Cancelas también pedidos entregados', msg: 'Solo hay que cancelar los que siguen pendientes: añade `estado = \'pendiente\'` al WHERE.', category: 'logica' }],
    },
    hints: [
      { level: 'Orientación', text: 'Es un UPDATE con dos condiciones en el WHERE.' },
      { level: 'Razonamiento', text: "Las fechas son texto AAAA-MM-DD, así que se comparan bien con <. «Anterior al 1 de noviembre» es `fecha < '2025-11-01'`." },
      { level: 'Pseudocódigo', text: "ACTUALIZAR pedidos PONER estado = 'cancelado'\nDONDE estado = 'pendiente' Y fecha < '2025-11-01'", pre: true },
      { level: 'Ayuda técnica', text: "`UPDATE pedidos SET estado = 'cancelado' WHERE estado = 'pendiente' AND fecha < '2025-11-01';`" },
    ],
    solution: { code: "UPDATE pedidos\nSET estado = 'cancelado'\nWHERE estado = 'pendiente'\n  AND fecha < '2025-11-01';", explanation: "Cambia los pedidos 9 y 10. El 12 es pendiente pero de noviembre, y los entregados o enviados no se tocan." },
    reference: ["UPDATE pedidos SET estado = 'cancelado' WHERE id IN (SELECT id FROM pedidos WHERE estado = 'pendiente' AND fecha < '2025-11-01');"],
    wrongs: [
      { code: "UPDATE pedidos SET estado = 'cancelado' WHERE fecha < '2025-11-01';", category: 'logica' },
      { code: "UPDATE pedidos SET estado = 'cancelado' WHERE estado = 'pendiente' AND fecha <= '2025-11-01';", category: 'logica' },
    ],
  },
  'sql-amp-borrar-predict': {
    id: 'sql-amp-borrar-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'DELETE',
    title: 'Borrar lo agotado', difficulty: 2, xp: 15, concepts: ['sql-restricciones', 'sql-update-delete'], pagina: 'tienda',
    prompt: 'Hay dos productos con stock 0: la Agenda 2026 (nadie la ha pedido) y la Alfombrilla XXL (está en el pedido 8). **¿Qué pasa al ejecutar esto?**',
    code: 'DELETE FROM productos WHERE stock = 0;', error: true,
    options: [
      { text: 'Da error y no borra ninguno', correct: true },
      { text: 'Borra los dos', concept: 'sql-restricciones', why: 'La Alfombrilla está en una línea de pedido: la clave ajena impide borrarla.' },
      { text: 'Borra la Agenda y da error con la Alfombrilla', concept: 'sql-restricciones', why: 'Una sentencia es «todo o nada»: si falla con una fila, no se aplica a ninguna.' },
    ],
    explain: ['La Alfombrilla (id 12) aparece en lineas_pedido.', 'Borrarla dejaría una línea huérfana: «Cannot delete or update a parent row: a foreign key constraint fails».', 'La sentencia falla entera, así que la Agenda tampoco se borra.'],
  },

  // ---------- A1.3
  'sql-amp-devolver-complete': {
    id: 'sql-amp-devolver-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: 'Transacciones',
    title: 'Una devolución en dos pasos', difficulty: 2, xp: 20, concepts: ['sql-transacciones'], pagina: 'tienda',
    statement: "Elena devuelve su pedido 7 (2 auriculares, producto 1). Hay que marcar el pedido como `'devuelto'` **y** devolver las unidades al stock, las dos cosas juntas. Completa la transacción.",
    starter: "___;\n\nUPDATE pedidos SET estado = 'devuelto' WHERE id = 7;\nUPDATE productos SET stock = stock + ___ WHERE id = 1;\n\n___;",
    spec: {
      blanks: true, must: TRANSACCION,
      solucion: "BEGIN; UPDATE pedidos SET estado = 'devuelto' WHERE id = 7; UPDATE productos SET stock = stock + 2 WHERE id = 1; COMMIT;",
      despues: 'SELECT (SELECT estado FROM pedidos WHERE id = 7) AS estado, (SELECT stock FROM productos WHERE id = 1) AS stock;',
      misconceptions: [{ sql: "BEGIN; UPDATE pedidos SET estado = 'devuelto' WHERE id = 7; UPDATE productos SET stock = stock + 2 WHERE id = 1; ROLLBACK;", title: 'ROLLBACK deshace los cambios', msg: 'Para que los cambios se queden, la transacción termina con COMMIT. ROLLBACK los deshace.', category: 'comprension' }],
    },
    hints: [
      { level: 'Orientación', text: 'Una transacción empieza con una palabra y termina con otra que confirma los cambios.' },
      { level: 'Razonamiento', text: 'BEGIN abre la transacción y COMMIT la confirma. El stock sube tantas unidades como se devuelven.' },
      { level: 'Pseudocódigo', text: 'EMPEZAR\n  pedido 7 → devuelto\n  stock del producto 1 + 2\nCONFIRMAR', pre: true },
      { level: 'Ayuda técnica', text: '`BEGIN`, `2` y `COMMIT`.' },
    ],
    solution: { code: "BEGIN;\n\nUPDATE pedidos SET estado = 'devuelto' WHERE id = 7;\nUPDATE productos SET stock = stock + 2 WHERE id = 1;\n\nCOMMIT;", explanation: 'Los dos cambios van juntos: nunca habrá un pedido devuelto cuyo stock no haya vuelto, ni al revés.' },
    wrongs: [{ code: "BEGIN; UPDATE pedidos SET estado = 'devuelto' WHERE id = 7; UPDATE productos SET stock = stock + 2 WHERE id = 1; ROLLBACK;", category: 'comprension' }],
  },

  // ---------- Reto de la Ampliación A1
  'sql-reto-pedido-nuevo': {
    id: 'sql-reto-pedido-nuevo', type: 'code', variant: 'build', kindLabel: 'Reto de ampliación', topic: 'Reto',
    title: 'Registrar un pedido completo', difficulty: 3, xp: 60, concepts: ['sql-transacciones', 'sql-insert', 'sql-update-delete'], pagina: 'tienda',
    statement: "Hugo (cliente 10) compra hoy, **2025-12-02**: **1 ratón ergonómico** (producto 3) y **3 tazas térmicas** (producto 10). Regístralo **en una transacción**:\n\n- El pedido, en estado `'pendiente'` (sin escribir el id: lo pone MariaDB).\n- Sus dos líneas, con el **precio actual** de cada producto (búscalo en `productos`, no lo escribas a mano).\n- Descuenta las unidades del stock.",
    starter: 'BEGIN;\n\n-- 1) El pedido\n\n-- 2) Las líneas (con el precio actual)\n\n-- 3) El stock\n\nCOMMIT;',
    spec: {
      must: TRANSACCION,
      solucion: "BEGIN; INSERT INTO pedidos (cliente_id, fecha, estado) VALUES (10, '2025-12-02', 'pendiente'); INSERT INTO lineas_pedido (pedido_id, producto_id, cantidad, precio_unidad) SELECT (SELECT MAX(id) FROM pedidos), id, 1, precio FROM productos WHERE id = 3; INSERT INTO lineas_pedido (pedido_id, producto_id, cantidad, precio_unidad) SELECT (SELECT MAX(id) FROM pedidos), id, 3, precio FROM productos WHERE id = 10; UPDATE productos SET stock = stock - 1 WHERE id = 3; UPDATE productos SET stock = stock - 3 WHERE id = 10; COMMIT;",
      despues: 'SELECT p.cliente_id, p.fecha, p.estado, l.producto_id, l.cantidad, l.precio_unidad, pr.stock FROM pedidos p JOIN lineas_pedido l ON l.pedido_id = p.id JOIN productos pr ON pr.id = l.producto_id WHERE p.id = (SELECT MAX(id) FROM pedidos) ORDER BY l.producto_id;',
      variantes: [OTROS_DATOS.tienda, { label: 'Con más pedidos', sql: "INSERT INTO pedidos VALUES (13, 5, '2025-11-28', 'pendiente'); INSERT INTO lineas_pedido VALUES (13, 5, 1, 7.95);" }],
      misconceptions: [
        { sql: "BEGIN; INSERT INTO pedidos (cliente_id, fecha, estado) VALUES (10, '2025-12-02', 'pendiente'); INSERT INTO lineas_pedido (pedido_id, producto_id, cantidad, precio_unidad) VALUES ((SELECT MAX(id) FROM pedidos), 3, 1, 34.50), ((SELECT MAX(id) FROM pedidos), 10, 3, 16.75); UPDATE productos SET stock = stock - 1 WHERE id = 3; UPDATE productos SET stock = stock - 3 WHERE id = 10; COMMIT;", title: 'Has escrito los precios a mano', msg: 'Con estos datos, los precios han cambiado. Tómalos de la tabla: `INSERT INTO lineas_pedido (…) SELECT …, precio FROM productos WHERE id = 3;` (o con una subconsulta en VALUES).', category: 'logica' },
        { sql: "BEGIN; INSERT INTO pedidos (cliente_id, fecha, estado) VALUES (10, '2025-12-02', 'pendiente'); INSERT INTO lineas_pedido (pedido_id, producto_id, cantidad, precio_unidad) SELECT (SELECT MAX(id) FROM pedidos), id, 1, precio FROM productos WHERE id = 3; INSERT INTO lineas_pedido (pedido_id, producto_id, cantidad, precio_unidad) SELECT (SELECT MAX(id) FROM pedidos), id, 3, precio FROM productos WHERE id = 10; COMMIT;", title: 'Falta descontar el stock', msg: 'Las unidades vendidas tienen que salir del stock: un UPDATE por producto.', category: 'comprension' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Son cinco sentencias dentro de BEGIN … COMMIT: un INSERT del pedido, dos de líneas y dos UPDATE del stock.' },
      { level: 'Razonamiento', text: 'El id del pedido nuevo es el mayor: `(SELECT MAX(id) FROM pedidos)`. El precio actual sale de productos, así que cada línea puede ser un INSERT … SELECT sobre productos.' },
      { level: 'Pseudocódigo', text: "BEGIN\nINSERTAR pedido (10, '2025-12-02', 'pendiente')\nINSERTAR línea SELECCIONANDO (id del pedido, id, 1, precio) DE productos DONDE id = 3\nINSERTAR línea SELECCIONANDO (id del pedido, id, 3, precio) DE productos DONDE id = 10\nstock del 3 − 1; stock del 10 − 3\nCOMMIT", pre: true },
      { level: 'Ayuda técnica', text: '`INSERT INTO lineas_pedido (pedido_id, producto_id, cantidad, precio_unidad) SELECT (SELECT MAX(id) FROM pedidos), id, 1, precio FROM productos WHERE id = 3;`' },
    ],
    solution: { code: "BEGIN;\n\nINSERT INTO pedidos (cliente_id, fecha, estado)\nVALUES (10, '2025-12-02', 'pendiente');\n\nINSERT INTO lineas_pedido (pedido_id, producto_id, cantidad, precio_unidad)\nSELECT (SELECT MAX(id) FROM pedidos), id, 1, precio FROM productos WHERE id = 3;\n\nINSERT INTO lineas_pedido (pedido_id, producto_id, cantidad, precio_unidad)\nSELECT (SELECT MAX(id) FROM pedidos), id, 3, precio FROM productos WHERE id = 10;\n\nUPDATE productos SET stock = stock - 1 WHERE id = 3;\nUPDATE productos SET stock = stock - 3 WHERE id = 10;\n\nCOMMIT;", explanation: 'El pedido toma su id solo y las líneas lo buscan con MAX(id). El precio se copia de productos en el momento de la venta, y todo va en una transacción: o queda el pedido completo, o nada.' },
    reference: ["BEGIN; INSERT INTO pedidos (cliente_id, fecha, estado) VALUES (10, '2025-12-02', 'pendiente'); INSERT INTO lineas_pedido VALUES ((SELECT MAX(id) FROM pedidos), 3, 1, (SELECT precio FROM productos WHERE id = 3)), ((SELECT MAX(id) FROM pedidos), 10, 3, (SELECT precio FROM productos WHERE id = 10)); UPDATE productos SET stock = stock - 1 WHERE id = 3; UPDATE productos SET stock = stock - 3 WHERE id = 10; COMMIT;"],
    wrongs: [
      { code: "BEGIN; INSERT INTO pedidos (cliente_id, fecha, estado) VALUES (10, '2025-12-02', 'pendiente'); INSERT INTO lineas_pedido (pedido_id, producto_id, cantidad, precio_unidad) VALUES ((SELECT MAX(id) FROM pedidos), 3, 1, 34.50), ((SELECT MAX(id) FROM pedidos), 10, 3, 16.75); UPDATE productos SET stock = stock - 1 WHERE id = 3; UPDATE productos SET stock = stock - 3 WHERE id = 10; COMMIT;", category: 'logica' },
      { code: "BEGIN; INSERT INTO pedidos VALUES (13, 10, '2025-12-02', 'pendiente'); INSERT INTO lineas_pedido SELECT 13, id, 1, precio FROM productos WHERE id = 3; INSERT INTO lineas_pedido SELECT 13, id, 3, precio FROM productos WHERE id = 10; UPDATE productos SET stock = stock - 1 WHERE id = 3; UPDATE productos SET stock = stock - 3 WHERE id = 10; COMMIT;", category: 'ejecucion' },
    ],
  },
});

export const REVIEW_X1 = [
  { id: 'sql-r-amp-insert', concept: 'sql-insert', mode: 'choice', question: 'Si un INSERT no da valor a una columna sin DEFAULT que admite NULL…', options: [{ text: 'queda en NULL', correct: true }, { text: 'da error' }, { text: 'queda en 0' }], explain: 'Con DEFAULT tomaría ese valor; con NOT NULL y sin DEFAULT daría error.' },
  { id: 'sql-r-amp-fk', concept: 'sql-restricciones', mode: 'choice', question: '«Cannot delete or update a parent row: a foreign key constraint fails» al borrar un cliente significa…', options: [{ text: 'que hay filas (sus pedidos) que apuntan a él', correct: true }, { text: 'que el cliente no existe' }, { text: 'que falta el WHERE' }], explain: 'Primero hay que borrar (o reasignar) lo que depende de él.' },
  { id: 'sql-r-amp-where', concept: 'sql-update-delete', mode: 'choice', question: 'Antes de un UPDATE o un DELETE conviene…', options: [{ text: 'ejecutar un SELECT con el mismo WHERE', correct: true }, { text: 'quitar el WHERE para que vaya más rápido' }, { text: 'hacer un ROLLBACK' }], explain: 'Así ves exactamente qué filas vas a cambiar.' },
  { id: 'sql-r-amp-rollback', concept: 'sql-transacciones', mode: 'text', question: '¿Qué sentencia deshace los cambios de una transacción?', answer: 'ROLLBACK', explain: 'COMMIT los confirma; ROLLBACK los deshace.' },
  { id: 'sql-r-amp-acid', concept: 'sql-transacciones', mode: 'choice', question: 'La «A» de ACID (atomicidad) significa que una transacción…', options: [{ text: 'se aplica entera o no se aplica', correct: true }, { text: 'es muy rápida' }, { text: 'solo cambia una tabla' }], explain: 'Todo o nada.' },
];
