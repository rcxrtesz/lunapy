// SQL · Ampliación · A2 · Crear tablas.
// W3Schools: CREATE TABLE, Data Types, Constraints (NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY,
// CHECK, DEFAULT), Auto Increment, ALTER TABLE, DROP TABLE (y CREATE/DROP DATABASE). Más: los tipos
// estrictos de MariaDB, MODIFY y CHANGE, ON DELETE CASCADE / SET NULL.
// Las actividades se comprueban probando la tabla de la alumna: la consulta `despues` (SQLite
// interno, sin traducir) intenta insertar filas buenas y malas con INSERT OR IGNORE (las que
// rompen una regla se saltan) y mira cuáles han entrado.
// Requisito: Ampliación A1.
import { conBase, OTROS_DATOS } from './comun.js';

export const CONCEPTS_X2 = {
  'sql-create': { name: 'Crear tablas: CREATE TABLE y tipos de datos', short: 'CREATE TABLE' },
  'sql-claves': { name: 'Claves primarias y ajenas', short: 'Claves' },
  'sql-alter': { name: 'Cambiar y borrar tablas: ALTER y DROP', short: 'ALTER y DROP' },
};

// Familia de cada tipo (INT e INTEGER son lo mismo; VARCHAR(80) y VARCHAR(100) también valen).
const FAMILIA = `CASE WHEN UPPER(type) LIKE '%INT%' THEN 'entero'
  WHEN UPPER(type) LIKE '%CHAR%' OR UPPER(type) LIKE '%TEXT%' THEN 'texto'
  WHEN UPPER(type) LIKE 'DATETIME%' OR UPPER(type) LIKE 'TIMESTAMP%' THEN 'fecha y hora'
  WHEN UPPER(type) LIKE 'DATE%' THEN 'fecha'
  WHEN UPPER(type) LIKE 'DEC%' OR UPPER(type) LIKE 'NUMERIC%' OR UPPER(type) LIKE 'FLOAT%' OR UPPER(type) LIKE 'DOUBLE%' OR UPPER(type) = 'REAL' THEN 'decimal'
  ELSE UPPER(type) END`;
const COLUMNAS = (tabla) => `SELECT name AS columna, ${FAMILIA} AS tipo, CASE WHEN pk > 0 THEN 1 ELSE "notnull" END AS obligatoria, pk AS clave FROM pragma_table_info('${tabla}') ORDER BY cid;`;

// ===================================================================== A2.1
const L_CREATE = {
  id: 'sql-amp-crear', moduleId: 'sql-x2', code: 'A2.1', title: 'Crear tablas y tipos de datos', minutes: 25, bonusXp: 25,
  teaser: 'Hasta ahora usabas tablas que ya existían. Ahora las creas tú: qué columnas tienen, de qué tipo es cada una y qué hace MariaDB cuando un dato no encaja.',
  celebration: 'Ya creas tablas con CREATE TABLE, eliges los tipos de datos de MariaDB y sabes que no dejan pasar datos que no encajan.',
  objectives: ['Crear una tabla con CREATE TABLE', 'Elegir el tipo de cada columna: INT, DECIMAL, VARCHAR, DATE…', 'Entender los errores cuando un dato no encaja en su tipo', 'Crear una tabla a partir de una consulta'],
  prerequisites: ['Ampliación A1'],
  steps: [
    {
      id: 'create', title: 'CREATE TABLE', concepts: ['sql-create'],
      blocks: [
        { type: 'p', text: '**CREATE TABLE** crea una tabla vacía: su nombre y, entre paréntesis, sus **columnas** separadas por comas, cada una con su **tipo**. El club de motos quiere guardar sus talleres de confianza:' },
        { type: 'code', run: true, code: "CREATE TABLE talleres (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  nombre VARCHAR(60) NOT NULL,\n  ciudad VARCHAR(40),\n  telefono VARCHAR(15)\n);\n\nINSERT INTO talleres (nombre, ciudad, telefono)\nVALUES ('Motos Luna', 'Madrid', '910 000 000');\n\nSELECT * FROM talleres;\nDESCRIBE talleres;", pagina: 'motos' },
        {
          type: 'five', items: {
            'id INT AUTO_INCREMENT PRIMARY KEY': 'La clave primaria: identifica cada fila, y con AUTO_INCREMENT MariaDB la numera sola.',
            'VARCHAR(60)': 'Texto de **hasta** 60 caracteres. Hay que decir el máximo.',
            'NOT NULL': 'Dato obligatorio. Lo verás a fondo en la lección A2.2.',
            'El teléfono es VARCHAR': 'Los teléfonos, códigos postales o DNI se guardan como texto: no se suman y pueden empezar por 0 o llevar espacios.',
          },
        },
        { type: 'p', text: '`DESCRIBE tabla` (o `SHOW COLUMNS FROM tabla`) enseña cómo es una tabla, y `SHOW TABLES` lista las que hay. Crear una tabla que ya existe da error; `CREATE TABLE IF NOT EXISTS` la crea solo si no está.' },
        { type: 'code', run: true, code: 'CREATE TABLE productos (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  nombre VARCHAR(60)\n);', pagina: 'tienda', error: true },
        {
          type: 'check', id: 'sql-q-amp-telefono', concept: 'sql-create', mode: 'choice',
          question: '¿Qué tipo le pondrías a una columna `codigo_postal`?',
          options: [
            { text: 'CHAR(5) o VARCHAR(5)', correct: true },
            { text: 'INT', why: 'No se hacen cuentas con él, y como número perdería el 0 inicial: 08001 se quedaría en 8001.' },
            { text: 'DECIMAL(5,0)', why: 'DECIMAL es para números exactos, como el dinero. Un código postal es un texto hecho de cifras.' },
          ],
        },
      ],
    },
    {
      id: 'tipos', title: 'Tipos de datos de MariaDB', concepts: ['sql-create'],
      blocks: [
        { type: 'p', text: 'Los tipos más usados en MariaDB:' },
        {
          type: 'five', items: {
            'INT (y TINYINT, SMALLINT, BIGINT)': 'Números enteros. Cada uno tiene un rango: INT llega hasta unos 2 100 millones; TINYINT, de −128 a 127. Con `UNSIGNED` no admite negativos.',
            'DECIMAL(8,2)': 'Números exactos con decimales: 8 cifras en total y 2 decimales. Es el tipo para el **dinero**. (FLOAT y DOUBLE son aproximados.)',
            'VARCHAR(n), CHAR(n), TEXT': 'Textos. VARCHAR de hasta n caracteres; CHAR, siempre n; TEXT para textos largos (hasta 65 535 bytes).',
            'DATE, DATETIME, TIME': "Fechas `'2025-12-03'`, fechas con hora `'2025-12-03 18:30:00'` y horas.",
            "BOOLEAN, ENUM('a','b')": 'BOOLEAN es un TINYINT (TRUE vale 1 y FALSE, 0). ENUM solo admite los valores de la lista.',
          },
        },
        { type: 'p', text: 'Con la configuración habitual (el *modo estricto*), MariaDB **no deja guardar un dato que no encaja** en su tipo: un texto en una columna INT, un texto más largo que su VARCHAR o una fecha que no existe dan error, y la sentencia no se aplica.' },
        { type: 'code', run: true, code: "CREATE TABLE prueba (n INT, nombre VARCHAR(5), dia DATE);\nINSERT INTO prueba VALUES ('12', 'Luna', '2025-12-03');\n\nSELECT * FROM prueba;", pagina: 'tienda' },
        { type: 'p', text: "`'12'` sí encaja (es un número escrito como texto: se convierte). Pero un nombre de 8 letras en un VARCHAR(5), no:" },
        { type: 'code', run: true, code: "CREATE TABLE prueba (n INT, nombre VARCHAR(5), dia DATE);\nINSERT INTO prueba VALUES (12, 'Lunakiri', '2025-12-03');", pagina: 'tienda', error: true },
        {
          type: 'more', summary: 'En otras bases de datos', items: [
            "PostgreSQL y SQL Server también son estrictos. SQLite no: el tipo es una «preferencia» y guarda `'doce'` en una columna INTEGER sin quejarse (salvo en tablas STRICT).",
            'Sin el modo estricto (MariaDB antiguo o configurado así), en lugar de error se guarda un valor recortado o un 0, con un aviso que se ve con `SHOW WARNINGS`.',
            'Los nombres cambian: SERIAL o IDENTITY en lugar de AUTO_INCREMENT, NUMERIC en lugar de DECIMAL, BOOLEAN de verdad en PostgreSQL…',
          ],
        },
      ],
    },
    {
      id: 'create-as', title: 'Crear una tabla desde una consulta', concepts: ['sql-create'],
      blocks: [
        { type: 'p', text: '`CREATE TABLE nueva AS SELECT …` crea una tabla con las columnas y las filas que devuelve la consulta. Es lo que en W3Schools aparece como `SELECT … INTO`. Sirve para copias de seguridad o tablas de trabajo:' },
        { type: 'code', run: true, code: "CREATE TABLE clientes_madrid AS\nSELECT id, nombre, email\nFROM clientes\nWHERE ciudad = 'Madrid';\n\nSELECT * FROM clientes_madrid;", pagina: 'tienda' },
        { type: 'callout', tone: 'warn', title: 'Se copian los datos, no las reglas', text: 'La tabla nueva tiene las columnas con sus tipos y las filas, pero no la clave primaria, ni AUTO_INCREMENT, ni UNIQUE, ni las claves ajenas. Si necesitas las reglas, crea la tabla con CREATE TABLE y llénala con INSERT INTO … SELECT (o usa `CREATE TABLE nueva LIKE vieja`, que copia la estructura sin las filas).' },
        {
          type: 'more', summary: '¿Y CREATE DATABASE?', items: [
            'Un servidor de MariaDB guarda muchas bases de datos: `CREATE DATABASE tienda;` crea una, `USE tienda;` la elige, `SHOW DATABASES;` las lista y `DROP DATABASE tienda;` la borra (con todas sus tablas).',
            'Aquí trabajas siempre en una sola, que se llama `moonix`: cada ejecución parte de sus datos de ejemplo.',
            'Las copias de seguridad se hacen fuera de SQL, con el programa `mariadb-dump` (antes `mysqldump`). En SQL Server existe `BACKUP DATABASE`.',
          ],
        },
      ],
    },
    { id: 'a1', activity: 'sql-amp-afinidad-predict' },
    { id: 'a2', activity: 'sql-amp-tabla-build' },
    { id: 'a3', activity: 'sql-amp-agotados-complete' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`CREATE TABLE nombre (columna TIPO, …);` crea una tabla vacía. `IF NOT EXISTS` evita el error si ya existe.',
    'Tipos de MariaDB: INT, DECIMAL(p,s) para el dinero, VARCHAR(n), TEXT, DATE, DATETIME, BOOLEAN, ENUM…',
    'En modo estricto, un dato que no encaja en su tipo da error («Incorrect integer value», «Data too long»…). `DESCRIBE t` enseña la tabla.',
    '`CREATE TABLE nueva AS SELECT …` copia columnas y filas, pero no las reglas.',
  ],
};

// ===================================================================== A2.2
const L_RESTRICCIONES = {
  id: 'sql-amp-claves', moduleId: 'sql-x2', code: 'A2.2', title: 'Restricciones y claves', minutes: 30, bonusXp: 30,
  teaser: 'En A1 te chocaste con las reglas de las tablas. Ahora las escribes tú: qué datos son obligatorios, cuáles no se repiten, qué valores son válidos y cómo se enlazan las tablas.',
  celebration: 'Ya proteges tus tablas con PRIMARY KEY, NOT NULL, UNIQUE, DEFAULT, CHECK y FOREIGN KEY, y decides qué pasa al borrar.',
  objectives: ['Elegir la clave primaria (simple o compuesta)', 'Poner NOT NULL, UNIQUE, DEFAULT y CHECK', 'Enlazar tablas con FOREIGN KEY … REFERENCES', 'Decidir qué pasa al borrar con ON DELETE CASCADE o SET NULL'],
  prerequisites: ['Lección A2.1'],
  steps: [
    {
      id: 'reglas', title: 'NOT NULL, UNIQUE, DEFAULT y CHECK', concepts: ['sql-restricciones'],
      blocks: [
        { type: 'p', text: 'Las restricciones se escriben **detrás del tipo** de cada columna (o al final, para varias columnas). La tienda crea sus cupones de descuento:' },
        { type: 'code', run: true, code: "CREATE TABLE cupones (\n  codigo     VARCHAR(20) PRIMARY KEY,\n  descuento  INT NOT NULL CHECK (descuento BETWEEN 5 AND 50),\n  usos       INT NOT NULL DEFAULT 0,\n  cliente_id INT UNIQUE\n);\n\nINSERT INTO cupones (codigo, descuento, cliente_id) VALUES ('LUNA10', 10, 1);\n\nSELECT * FROM cupones;", pagina: 'tienda' },
        {
          type: 'five', items: {
            'NOT NULL': 'Obligatorio.',
            UNIQUE: 'No se repite (pero admite varios NULL: un cupón puede no ser de nadie).',
            'DEFAULT valor': 'El valor si el INSERT no da ninguno (usos empieza en 0).',
            'CHECK (condición)': 'Cualquier condición, como en un WHERE. Si da falso, la fila no entra.',
          },
        },
        { type: 'code', run: true, code: "CREATE TABLE cupones (\n  codigo    VARCHAR(20) PRIMARY KEY,\n  descuento INT NOT NULL CHECK (descuento BETWEEN 5 AND 50)\n);\n\nINSERT INTO cupones VALUES ('LOCURA', 80);", pagina: 'tienda', error: true },
        { type: 'p', text: 'Si la regla afecta a **varias columnas**, va al final, separada por una coma: `UNIQUE (producto_id, cliente_id)` impide que un cliente valore dos veces el mismo producto, pero deja que valore muchos productos.' },
      ],
    },
    {
      id: 'pk', title: 'La clave primaria', concepts: ['sql-claves'],
      blocks: [
        { type: 'p', text: 'La **clave primaria** (PRIMARY KEY) identifica cada fila: no se repite y no puede ser NULL. Lo más habitual es `id INT AUTO_INCREMENT PRIMARY KEY`, que MariaDB numera solo.' },
        {
          type: 'five', items: {
            AUTO_INCREMENT: 'Al insertar sin id, pone el siguiente número. Los números de las filas borradas no se reutilizan. (En SQL Server se escribe IDENTITY; en PostgreSQL, SERIAL.)',
            'Sin AUTO_INCREMENT': '`id INT PRIMARY KEY` obliga a dar el id en cada INSERT: si falta, MariaDB da el error «Field \'id\' doesn\'t have a default value».',
            'Clave compuesta': '`PRIMARY KEY (ruta_id, socia_id, fecha)`: lo que no se repite es la combinación. Es la clave de la tabla salidas.',
          },
        },
        { type: 'code', run: true, code: "-- La clave de salidas es (ruta_id, socia_id, fecha):\n-- la misma socia no puede apuntarse dos veces a la misma salida.\nINSERT INTO salidas VALUES (1, 1, '2025-04-12');", pagina: 'motos', error: true },
        {
          type: 'check', id: 'sql-q-amp-pk', concept: 'sql-claves', mode: 'choice',
          question: '¿Por qué no conviene usar el email como clave primaria de clientes?',
          options: [
            { text: 'Porque puede cambiar, y la clave la usan otras tablas para apuntar al cliente', correct: true },
            { text: 'Porque el texto no puede ser clave primaria', why: 'Sí puede (el código de un cupón es VARCHAR(20) PRIMARY KEY). El problema es que el email cambia.' },
            { text: 'Porque los emails se repiten', why: 'Un email no se repite (por eso es UNIQUE). El problema es que puede cambiar, y la clave debería ser estable.' },
          ],
        },
      ],
    },
    {
      id: 'fk', title: 'Claves ajenas: FOREIGN KEY', concepts: ['sql-claves'],
      blocks: [
        { type: 'p', text: 'Una **clave ajena** dice que una columna apunta a la clave de otra tabla: `moto_id INT REFERENCES motos(id)`. Así no puede haber un seguro de una moto que no existe. Con **ON DELETE** decides qué pasa si se borra la moto:' },
        {
          type: 'five', items: {
            'Sin nada (NO ACTION)': 'No se puede borrar la moto mientras tenga seguros. Es lo que viste con los pedidos en A1.',
            'ON DELETE CASCADE': 'Al borrar la moto se borran sus seguros.',
            'ON DELETE SET NULL': 'Los seguros se quedan, con moto_id a NULL.',
          },
        },
        { type: 'code', run: true, code: "CREATE TABLE seguros (\n  id       INT AUTO_INCREMENT PRIMARY KEY,\n  moto_id  INT NOT NULL REFERENCES motos(id) ON DELETE CASCADE,\n  compania VARCHAR(40) NOT NULL\n);\n\nINSERT INTO seguros (moto_id, compania) VALUES (1, 'Segura'), (1, 'Rueda'), (2, 'Segura');\nDELETE FROM motos WHERE id = 1;\n\nSELECT * FROM seguros;", pagina: 'motos' },
        { type: 'p', text: 'También se puede escribir al final de la tabla: `FOREIGN KEY (moto_id) REFERENCES motos(id)`. Es obligatorio así cuando la clave ajena tiene varias columnas.' },
        { type: 'callout', tone: 'info', title: 'Claves ajenas en MariaDB', text: 'Las claves ajenas funcionan con el motor **InnoDB**, el que MariaDB usa por defecto. La forma corta, `REFERENCES` junto a la columna, funciona desde MariaDB 10.5; en versiones anteriores (y en MySQL) se ignora sin avisar. Si tu servidor es antiguo, usa siempre la forma larga, `FOREIGN KEY (…) REFERENCES …`.' },
      ],
    },
    { id: 'a1', activity: 'sql-amp-cascade-predict' },
    { id: 'a2', activity: 'sql-amp-valoraciones-build' },
    { id: 'a3', activity: 'sql-amp-inscripciones-fix' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'NOT NULL (obligatorio), UNIQUE (no se repite), DEFAULT (valor por defecto) y CHECK (condición) van detrás del tipo.',
    'Las reglas de varias columnas van al final: `UNIQUE (a, b)`, `PRIMARY KEY (a, b)`.',
    '`FOREIGN KEY (col) REFERENCES otra(id)` (o `col INT REFERENCES otra(id)`) es una clave ajena; ON DELETE CASCADE o SET NULL deciden qué pasa al borrar.',
    'La clave primaria debe ser única, no nula y estable: lo normal es `id INT AUTO_INCREMENT PRIMARY KEY`.',
  ],
};

// ===================================================================== A2.3
const L_ALTER = {
  id: 'sql-amp-alter', moduleId: 'sql-x2', code: 'A2.3', title: 'Cambiar y borrar tablas', minutes: 20, bonusXp: 25,
  teaser: 'Las tablas cambian con la aplicación: una columna nueva, un tipo que se queda corto, un nombre mejor, una tabla que sobra. ALTER TABLE y DROP TABLE.',
  celebration: 'Ya cambias tablas con ALTER TABLE (ADD, MODIFY, CHANGE, RENAME, DROP) y las borras con DROP TABLE, con cuidado de lo que depende de ellas.',
  objectives: ['Añadir, renombrar y quitar columnas con ALTER TABLE', 'Cambiar el tipo de una columna con MODIFY y CHANGE', 'Añadir una columna obligatoria con DEFAULT', 'Borrar tablas con DROP TABLE y distinguirlo de DELETE'],
  prerequisites: ['Lección A2.2'],
  steps: [
    {
      id: 'alter', title: 'ALTER TABLE', concepts: ['sql-alter'],
      blocks: [
        { type: 'p', text: '**ALTER TABLE** cambia una tabla que ya existe, **sin perder sus filas**:' },
        {
          type: 'five', items: {
            'ADD COLUMN': '`ALTER TABLE socias ADD COLUMN telefono VARCHAR(15);` Las filas que ya había quedan con NULL (o con el DEFAULT). Con `AFTER columna` o `FIRST` eliges dónde va.',
            'RENAME COLUMN … TO': '`ALTER TABLE rutas RENAME COLUMN km TO kilometros;`',
            'RENAME TO': '`ALTER TABLE rutas RENAME TO recorridos;` cambia el nombre de la tabla.',
            'DROP COLUMN': '`ALTER TABLE motos DROP COLUMN color;` quita una columna (y sus datos).',
          },
        },
        { type: 'code', run: true, code: "ALTER TABLE socias ADD COLUMN telefono VARCHAR(15) AFTER nombre;\nUPDATE socias SET telefono = '600 111 222' WHERE nombre = 'Lunakiri';\n\nSELECT * FROM socias;", pagina: 'motos' },
        { type: 'p', text: 'Para cambiar el **tipo** de una columna (o sus reglas) está **MODIFY**, y **CHANGE** cambia a la vez el nombre y el tipo. En los dos se escribe la definición completa, porque sustituye a la anterior:' },
        { type: 'code', run: true, code: 'CREATE TABLE talleres (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  nombre VARCHAR(60) NOT NULL,\n  telefono VARCHAR(15)\n);\n\nALTER TABLE talleres MODIFY nombre VARCHAR(100) NOT NULL;\nALTER TABLE talleres CHANGE telefono movil VARCHAR(20);\n\nDESCRIBE talleres;', pagina: 'motos' },
        { type: 'p', text: 'Una columna nueva **NOT NULL** sin DEFAULT no da error: las filas que ya existen reciben el valor «vacío» de su tipo (0 en los números, un texto vacío en los textos). Mejor decide tú cuál con un **DEFAULT**:' },
        { type: 'code', run: true, code: 'ALTER TABLE productos ADD COLUMN descatalogado BOOLEAN NOT NULL DEFAULT FALSE;\n\nSELECT nombre, descatalogado FROM productos;', pagina: 'tienda' },
        {
          type: 'more', summary: 'En otras bases de datos', items: [
            'MODIFY y CHANGE son de MariaDB y MySQL. PostgreSQL usa `ALTER COLUMN nombre TYPE VARCHAR(100)`; SQL Server, `ALTER COLUMN nombre VARCHAR(100)`.',
            'SQLite casi no deja cambiar columnas: hay que crear una tabla nueva, copiar los datos y renombrarla. En SQLite, además, una columna nueva NOT NULL sin DEFAULT da error.',
            'Cambiar el tipo puede fallar si los datos no caben: pasar a VARCHAR(5) una columna con textos más largos da «Data too long».',
          ],
        },
      ],
    },
    {
      id: 'drop', title: 'DROP TABLE', concepts: ['sql-alter'],
      blocks: [
        { type: 'p', text: '**DROP TABLE** borra la tabla entera: estructura y filas. No hay papelera. `DROP TABLE IF EXISTS` no da error si la tabla no existe.' },
        { type: 'code', run: true, code: 'DROP TABLE salidas;\n\nSHOW TABLES;', pagina: 'motos' },
        { type: 'p', text: 'Las claves ajenas también protegen al borrar tablas: mientras haya motos y salidas que apunten a las socias, no se puede borrar socias.' },
        {
          type: 'check', id: 'sql-q-amp-drop', concept: 'sql-alter', mode: 'choice',
          question: '¿Qué diferencia hay entre `DELETE FROM rutas;` y `DROP TABLE rutas;`?',
          options: [
            { text: 'DELETE vacía la tabla; DROP la hace desaparecer', correct: true },
            { text: 'Ninguna: las dos borran todo', why: 'Tras DELETE la tabla sigue existiendo (vacía) y puedes insertar de nuevo; tras DROP ya no existe.' },
            { text: 'DROP solo borra la estructura y deja las filas', why: 'Sin tabla no hay filas: DROP lo borra todo.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'sql-amp-alter-complete' },
    { id: 'a2', activity: 'sql-amp-drop-predict' },
    { id: 'a3', activity: 'sql-amp-descatalogado-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`ALTER TABLE t ADD COLUMN … [AFTER col]`, `RENAME COLUMN a TO b`, `RENAME TO nuevo` y `DROP COLUMN c`.',
    '`MODIFY col tipo…` cambia el tipo o las reglas; `CHANGE viejo nuevo tipo…` cambia también el nombre.',
    'Una columna nueva NOT NULL sin DEFAULT recibe 0 o un texto vacío: mejor pon un DEFAULT.',
    '`DROP TABLE t;` borra la tabla entera; `DELETE FROM t;` solo la vacía.',
  ],
};

export const LESSONS_X2 = [L_CREATE, L_RESTRICCIONES, L_ALTER];

export const ACTIVITIES_X2 = conBase({
  // ---------- A2.1
  'sql-amp-afinidad-predict': {
    id: 'sql-amp-afinidad-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'Tipos',
    title: 'Texto en una columna de números', difficulty: 2, xp: 15, concepts: ['sql-create'], pagina: 'tienda',
    prompt: "La columna `stock` es INT y MariaDB está en modo estricto (lo habitual). **¿Qué pasa con este INSERT?**",
    code: "CREATE TABLE inventario (producto VARCHAR(30), stock INT);\nINSERT INTO inventario VALUES ('Tazas', '40'), ('Lápices', 'muchas');\n\nSELECT * FROM inventario;", error: true,
    options: [
      { text: 'Da error y no se guarda ninguna de las dos filas', correct: true },
      { text: "Se guardan las dos; 'muchas' como texto", concept: 'sql-create', why: 'Eso pasaría en SQLite, donde el tipo es solo una preferencia. MariaDB no guarda un texto en una columna INT.' },
      { text: "Se guardan las dos; 'muchas' como 0", concept: 'sql-create', why: 'Eso pasaría sin el modo estricto (con un aviso). En modo estricto es un error.' },
      { text: 'Se guardan las Tazas y falla solo la segunda fila', concept: 'sql-create', why: 'Una sentencia es «todo o nada»: si falla una fila, no se aplica ninguna.' },
    ],
    explain: ["'40' sí se puede convertir en número.", "'muchas' no: «Incorrect integer value: 'muchas' for column stock».", 'La sentencia falla entera, así que tampoco entran las Tazas.'],
  },
  'sql-amp-tabla-build': {
    id: 'sql-amp-tabla-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'CREATE TABLE',
    title: 'La tabla de rutas guardadas', difficulty: 2, xp: 25, concepts: ['sql-create'], pagina: 'motos',
    statement: 'Crea la tabla `rutas_guardadas` con estas columnas, en este orden:\n\n- `id`: entero, clave primaria que se numera sola\n- `nombre`: texto de hasta 100 caracteres, obligatorio\n- `km`: entero\n- `enlace`: texto de hasta 255 caracteres\n- `guardada`: la fecha en que se guardó',
    starter: '-- Escribe aquí tu CREATE TABLE\n',
    spec: { solucion: 'CREATE TABLE rutas_guardadas (id INT AUTO_INCREMENT PRIMARY KEY, nombre VARCHAR(100) NOT NULL, km INT, enlace VARCHAR(255), guardada DATE);', despues: COLUMNAS('rutas_guardadas'),
      misconceptions: [{ sql: 'CREATE TABLE rutas_guardadas (id INT AUTO_INCREMENT PRIMARY KEY, nombre VARCHAR(100) NOT NULL, km INT, enlace VARCHAR(255), guardada VARCHAR(10));', title: 'La fecha guardada como texto', msg: 'Para una fecha, el tipo es `DATE`: así MariaDB comprueba que la fecha existe y puedes usar DATEDIFF, YEAR…', category: 'comprension' }] },
    hints: [
      { level: 'Orientación', text: 'CREATE TABLE, el nombre y, entre paréntesis, las columnas con su tipo, separadas por comas.' },
      { level: 'Razonamiento', text: 'La clave primaria que se numera sola es `id INT AUTO_INCREMENT PRIMARY KEY`; «obligatorio» es NOT NULL; un texto de hasta 100 caracteres es VARCHAR(100), y una fecha, DATE.' },
      { level: 'Pseudocódigo', text: 'CREAR TABLA rutas_guardadas (\n  id ENTERO AUTOINCREMENTAL CLAVE PRIMARIA,\n  nombre TEXTO(100) NO NULO,\n  km ENTERO, enlace TEXTO(255), guardada FECHA\n)', pre: true },
      { level: 'Ayuda técnica', text: '`CREATE TABLE rutas_guardadas (id INT AUTO_INCREMENT PRIMARY KEY, nombre VARCHAR(100) NOT NULL, km INT, enlace VARCHAR(255), guardada DATE);`' },
    ],
    solution: { code: 'CREATE TABLE rutas_guardadas (\n  id       INT AUTO_INCREMENT PRIMARY KEY,\n  nombre   VARCHAR(100) NOT NULL,\n  km       INT,\n  enlace   VARCHAR(255),\n  guardada DATE\n);', explanation: 'Cada columna con su tipo: el id se numera solo, el nombre es obligatorio y la fecha es DATE.' },
    reference: ['CREATE TABLE rutas_guardadas (id INTEGER NOT NULL AUTO_INCREMENT, nombre VARCHAR(100) NOT NULL, km SMALLINT UNSIGNED, enlace TEXT, guardada DATE, PRIMARY KEY (id)) ENGINE=InnoDB;'],
    wrongs: [
      { code: 'CREATE TABLE rutas_guardadas (id INT AUTO_INCREMENT PRIMARY KEY, nombre VARCHAR(100), km INT, enlace VARCHAR(255), guardada DATE);', category: 'logica' },
      { code: 'CREATE TABLE rutas_guardadas (id INT, nombre VARCHAR(100) NOT NULL, km INT, enlace VARCHAR(255), guardada DATE);', category: 'logica' },
      { code: 'CREATE TABLE rutas_guardadas (id INT AUTO_INCREMENT PRIMARY KEY, nombre VARCHAR(100) NOT NULL, km INT, enlace VARCHAR(255), guardada VARCHAR(10));', category: 'comprension' },
    ],
  },
  'sql-amp-agotados-complete': {
    id: 'sql-amp-agotados-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: 'CREATE TABLE … AS',
    title: 'Una tabla con lo agotado', difficulty: 1, xp: 15, concepts: ['sql-create'], pagina: 'tienda',
    statement: 'Completa la sentencia para crear la **tabla** `agotados` con el id, el nombre y la categoría de los productos sin stock.',
    starter: 'CREATE ___ agotados ___\nSELECT id, nombre, categoria\nFROM productos\nWHERE stock = 0;',
    spec: { blanks: true, solucion: 'CREATE TABLE agotados AS SELECT id, nombre, categoria FROM productos WHERE stock = 0;', despues: "SELECT a.*, (SELECT type FROM sqlite_master WHERE name = 'agotados') AS es FROM agotados a ORDER BY a.id;", variantes: [OTROS_DATOS.tienda] },
    hints: [
      { level: 'Orientación', text: 'Es CREATE TABLE, pero en lugar de columnas lleva una consulta.' },
      { level: 'Razonamiento', text: 'La palabra que une el nombre de la tabla con la consulta es la misma que se usa para los alias.' },
      { level: 'Pseudocódigo', text: 'CREAR TABLA agotados COMO (consulta)', pre: true },
      { level: 'Ayuda técnica', text: '`CREATE TABLE agotados AS`' },
    ],
    solution: { code: 'CREATE TABLE agotados AS\nSELECT id, nombre, categoria\nFROM productos\nWHERE stock = 0;', explanation: 'La tabla nueva tiene las columnas y las filas de la consulta.' },
    wrongs: [{ code: 'CREATE VIEW agotados AS SELECT id, nombre, categoria FROM productos WHERE stock = 0;', category: 'logica' }],
  },

  // ---------- A2.2
  'sql-amp-cascade-predict': {
    id: 'sql-amp-cascade-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'Claves ajenas',
    title: 'Borrar una moto con seguros', difficulty: 2, xp: 15, concepts: ['sql-claves'], pagina: 'motos',
    prompt: '**¿Cuántos seguros quedan** al final?',
    code: "CREATE TABLE seguros (\n  id      INT AUTO_INCREMENT PRIMARY KEY,\n  moto_id INT NOT NULL REFERENCES motos(id) ON DELETE CASCADE\n);\nINSERT INTO seguros (moto_id) VALUES (1), (1), (2);\n\nDELETE FROM motos WHERE id = 1;\n\nSELECT COUNT(*) FROM seguros;",
    options: [
      { text: '1', correct: true },
      { text: '3', concept: 'sql-claves', why: 'Con ON DELETE CASCADE, los seguros de la moto borrada se borran con ella.' },
      { text: 'Da error: la moto tiene seguros', concept: 'sql-claves', why: 'Eso pasaría sin ON DELETE (NO ACTION). Con CASCADE, el borrado sigue a los seguros.' },
    ],
    explain: ['La moto 1 tenía dos seguros.', 'ON DELETE CASCADE los borra con ella.', 'Queda el seguro de la moto 2.'],
  },
  'sql-amp-valoraciones-build': {
    id: 'sql-amp-valoraciones-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'Restricciones',
    title: 'Las valoraciones de la tienda', difficulty: 3, xp: 35, concepts: ['sql-restricciones', 'sql-claves'], pagina: 'tienda',
    statement: 'Crea la tabla `valoraciones` con estas columnas y reglas:\n\n- `id`: entero, clave primaria\n- `producto_id`: obligatorio, apunta a `productos(id)`\n- `cliente_id`: obligatorio, apunta a `clientes(id)`\n- `estrellas`: entero obligatorio, **de 1 a 5**\n- `comentario`: texto (opcional)\n\nY una regla más: **un cliente solo puede valorar una vez cada producto**.',
    starter: '-- Escribe aquí tu CREATE TABLE\n',
    spec: {
      solucion: 'CREATE TABLE valoraciones (id INT AUTO_INCREMENT PRIMARY KEY, producto_id INT NOT NULL REFERENCES productos(id), cliente_id INT NOT NULL REFERENCES clientes(id), estrellas INT NOT NULL CHECK (estrellas BETWEEN 1 AND 5), comentario TEXT, UNIQUE (producto_id, cliente_id));',
      despues: "INSERT OR IGNORE INTO valoraciones (producto_id, cliente_id, estrellas, comentario) VALUES (1, 1, 5, 'Genial');\nINSERT OR IGNORE INTO valoraciones (producto_id, cliente_id, estrellas, comentario) VALUES (1, 2, 6, NULL);\nINSERT OR IGNORE INTO valoraciones (producto_id, cliente_id, estrellas, comentario) VALUES (2, 2, 0, NULL);\nINSERT OR IGNORE INTO valoraciones (producto_id, cliente_id, estrellas, comentario) VALUES (2, 2, NULL, NULL);\nINSERT OR IGNORE INTO valoraciones (producto_id, cliente_id, estrellas, comentario) VALUES (1, 1, 3, 'Otra vez');\nINSERT OR IGNORE INTO valoraciones (producto_id, cliente_id, estrellas, comentario) VALUES (NULL, 3, 4, NULL);\nINSERT OR IGNORE INTO valoraciones (producto_id, cliente_id, estrellas, comentario) VALUES (3, NULL, 4, NULL);\nINSERT OR IGNORE INTO valoraciones (producto_id, cliente_id, estrellas, comentario) VALUES (3, 3, 4, NULL);\nINSERT OR IGNORE INTO valoraciones (producto_id, cliente_id, estrellas, comentario) VALUES (1, 3, 1, 'Flojo');\nSELECT producto_id, cliente_id, estrellas, comentario FROM valoraciones ORDER BY producto_id, cliente_id;",
      must: [
        { re: 'references\\s+productos\\s*\\(\\s*id\\s*\\)', flags: 'i', msg: 'producto_id tiene que apuntar a la tabla productos: `REFERENCES productos(id)`.', title: 'Falta la clave ajena a productos', category: 'comprension' },
        { re: 'references\\s+clientes\\s*\\(\\s*id\\s*\\)', flags: 'i', msg: 'cliente_id tiene que apuntar a la tabla clientes: `REFERENCES clientes(id)`.', title: 'Falta la clave ajena a clientes', category: 'comprension' },
      ],
      misconceptions: [
        { sql: 'CREATE TABLE valoraciones (id INT AUTO_INCREMENT PRIMARY KEY, producto_id INT NOT NULL REFERENCES productos(id), cliente_id INT NOT NULL REFERENCES clientes(id), estrellas INT NOT NULL CHECK (estrellas BETWEEN 1 AND 5), comentario TEXT);', title: 'Un cliente puede valorar dos veces el mismo producto', msg: 'Falta la regla de varias columnas, al final de la tabla: `UNIQUE (producto_id, cliente_id)`.', category: 'logica' },
        { sql: 'CREATE TABLE valoraciones (id INT AUTO_INCREMENT PRIMARY KEY, producto_id INT NOT NULL UNIQUE REFERENCES productos(id), cliente_id INT NOT NULL UNIQUE REFERENCES clientes(id), estrellas INT NOT NULL CHECK (estrellas BETWEEN 1 AND 5), comentario TEXT);', title: 'Tu tabla no deja valorar dos productos al mismo cliente', msg: 'UNIQUE en cada columna impide que un producto tenga dos valoraciones (o un cliente). Lo que no se repite es la **pareja**: `UNIQUE (producto_id, cliente_id)` al final.', category: 'logica' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Cada regla de una columna va detrás de su tipo; la regla que afecta a dos columnas va al final, separada por una coma.' },
      { level: 'Razonamiento', text: 'De 1 a 5: `CHECK (estrellas BETWEEN 1 AND 5)`. Apuntar a otra tabla: `REFERENCES productos(id)`. Una vez por producto y cliente: `UNIQUE (producto_id, cliente_id)`.' },
      { level: 'Pseudocódigo', text: 'CREAR TABLA valoraciones (\n  id ENTERO CLAVE PRIMARIA,\n  producto_id ENTERO NO NULO → productos(id),\n  cliente_id ENTERO NO NULO → clientes(id),\n  estrellas ENTERO NO NULO, entre 1 y 5,\n  comentario TEXTO,\n  ÚNICA la pareja (producto_id, cliente_id)\n)', pre: true },
      { level: 'Ayuda técnica', text: '`estrellas INT NOT NULL CHECK (estrellas BETWEEN 1 AND 5), comentario TEXT, UNIQUE (producto_id, cliente_id)`' },
    ],
    solution: { code: 'CREATE TABLE valoraciones (\n  id          INT AUTO_INCREMENT PRIMARY KEY,\n  producto_id INT NOT NULL REFERENCES productos(id),\n  cliente_id  INT NOT NULL REFERENCES clientes(id),\n  estrellas   INT NOT NULL CHECK (estrellas BETWEEN 1 AND 5),\n  comentario  TEXT,\n  UNIQUE (producto_id, cliente_id)\n);', explanation: 'Las claves ajenas impiden valorar productos o clientes que no existen, el CHECK limita las estrellas y el UNIQUE de dos columnas deja una valoración por pareja.' },
    reference: ['CREATE TABLE valoraciones (id INT AUTO_INCREMENT PRIMARY KEY, producto_id INT NOT NULL, cliente_id INT NOT NULL, estrellas INT NOT NULL CHECK (estrellas >= 1 AND estrellas <= 5), comentario TEXT, FOREIGN KEY (producto_id) REFERENCES productos(id), FOREIGN KEY (cliente_id) REFERENCES clientes(id), UNIQUE (producto_id, cliente_id));'],
    wrongs: [
      { code: 'CREATE TABLE valoraciones (id INT AUTO_INCREMENT PRIMARY KEY, producto_id INT NOT NULL REFERENCES productos(id), cliente_id INT NOT NULL REFERENCES clientes(id), estrellas INT NOT NULL CHECK (estrellas BETWEEN 1 AND 5), comentario TEXT);', category: 'logica' },
      { code: 'CREATE TABLE valoraciones (id INT AUTO_INCREMENT PRIMARY KEY, producto_id INT NOT NULL REFERENCES productos(id), cliente_id INT NOT NULL REFERENCES clientes(id), estrellas INT NOT NULL, comentario TEXT, UNIQUE (producto_id, cliente_id));', category: 'logica' },
    ],
  },
  'sql-amp-inscripciones-fix': {
    id: 'sql-amp-inscripciones-fix', type: 'code', variant: 'fix', kindLabel: 'Corrige el error', topic: 'Restricciones',
    title: 'Inscripciones a las rutas', difficulty: 3, xp: 30, concepts: ['sql-restricciones'], pagina: 'motos',
    statement: 'Las socias se inscriben a las rutas con **1 o 2 plazas** (piloto y, si quiere, acompañante), y cada socia **solo puede inscribirse una vez a cada ruta**. Esta tabla deja pasar inscripciones con 0 o 3 plazas y repetidas. **Hay dos errores**: corrígelos.',
    starter: 'CREATE TABLE inscripciones (\n  id       INT AUTO_INCREMENT PRIMARY KEY,\n  socia_id INT NOT NULL REFERENCES socias(id),\n  ruta_id  INT NOT NULL REFERENCES rutas(id),\n  plazas   INT NOT NULL DEFAULT 1 CHECK (plazas > 0 OR plazas < 3)\n);',
    spec: {
      solucion: 'CREATE TABLE inscripciones (id INT AUTO_INCREMENT PRIMARY KEY, socia_id INT NOT NULL REFERENCES socias(id), ruta_id INT NOT NULL REFERENCES rutas(id), plazas INT NOT NULL DEFAULT 1 CHECK (plazas BETWEEN 1 AND 2), UNIQUE (socia_id, ruta_id));',
      despues: "INSERT OR IGNORE INTO inscripciones (socia_id, ruta_id, plazas) VALUES (1, 1, 1);\nINSERT OR IGNORE INTO inscripciones (socia_id, ruta_id, plazas) VALUES (2, 1, 2);\nINSERT OR IGNORE INTO inscripciones (socia_id, ruta_id) VALUES (3, 2);\nINSERT OR IGNORE INTO inscripciones (socia_id, ruta_id, plazas) VALUES (4, 1, 3);\nINSERT OR IGNORE INTO inscripciones (socia_id, ruta_id, plazas) VALUES (5, 1, 0);\nINSERT OR IGNORE INTO inscripciones (socia_id, ruta_id, plazas) VALUES (6, 3, -1);\nINSERT OR IGNORE INTO inscripciones (socia_id, ruta_id, plazas) VALUES (1, 1, 2);\nSELECT socia_id, ruta_id, plazas FROM inscripciones ORDER BY socia_id, ruta_id;",
      misconceptions: [
        { sql: 'CREATE TABLE inscripciones (id INT AUTO_INCREMENT PRIMARY KEY, socia_id INT NOT NULL REFERENCES socias(id), ruta_id INT NOT NULL REFERENCES rutas(id), plazas INT NOT NULL DEFAULT 1 CHECK (plazas BETWEEN 1 AND 2));', title: 'Las plazas ya están bien, pero se repiten inscripciones', msg: 'Falta el segundo error: que una socia no se inscriba dos veces a la misma ruta. Es una regla de dos columnas: `UNIQUE (socia_id, ruta_id)` al final.', category: 'logica' },
        { sql: 'CREATE TABLE inscripciones (id INT AUTO_INCREMENT PRIMARY KEY, socia_id INT NOT NULL REFERENCES socias(id), ruta_id INT NOT NULL REFERENCES rutas(id), plazas INT NOT NULL DEFAULT 1 CHECK (plazas > 0 OR plazas < 3), UNIQUE (socia_id, ruta_id));', title: 'El CHECK sigue dejando pasar cualquier número', msg: 'Con OR basta con que se cumpla una de las dos: 3 es mayor que 0, así que pasa. Tienen que cumplirse las dos: AND (o BETWEEN 1 AND 2).', category: 'logica' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Un error está en el CHECK y el otro es una regla que falta.' },
      { level: 'Razonamiento', text: '¿Hay algún número que no sea mayor que 0 o menor que 3? Con OR, todos pasan. Y para «una vez por socia y ruta» hace falta una regla de dos columnas.' },
      { level: 'Pseudocódigo', text: 'plazas … CHECK (plazas entre 1 y 2),\nÚNICA la pareja (socia_id, ruta_id)', pre: true },
      { level: 'Ayuda técnica', text: '`CHECK (plazas BETWEEN 1 AND 2)` y, al final, `, UNIQUE (socia_id, ruta_id)`.' },
    ],
    solution: { code: 'CREATE TABLE inscripciones (\n  id       INT AUTO_INCREMENT PRIMARY KEY,\n  socia_id INT NOT NULL REFERENCES socias(id),\n  ruta_id  INT NOT NULL REFERENCES rutas(id),\n  plazas   INT NOT NULL DEFAULT 1 CHECK (plazas BETWEEN 1 AND 2),\n  UNIQUE (socia_id, ruta_id)\n);', explanation: 'El CHECK con OR era siempre verdadero; con BETWEEN (o AND) solo pasan 1 y 2. El UNIQUE de dos columnas impide la misma socia en la misma ruta.' },
    reference: ['CREATE TABLE inscripciones (id INT AUTO_INCREMENT PRIMARY KEY, socia_id INT NOT NULL REFERENCES socias(id), ruta_id INT NOT NULL REFERENCES rutas(id), plazas INT NOT NULL DEFAULT 1 CHECK (plazas > 0 AND plazas < 3), UNIQUE (socia_id, ruta_id));'],
    wrongs: [{ code: 'CREATE TABLE inscripciones (id INT AUTO_INCREMENT PRIMARY KEY, socia_id INT NOT NULL REFERENCES socias(id), ruta_id INT NOT NULL REFERENCES rutas(id), plazas INT NOT NULL DEFAULT 1 CHECK (plazas BETWEEN 1 AND 2));', category: 'logica' }],
  },

  // ---------- A2.3
  'sql-amp-alter-complete': {
    id: 'sql-amp-alter-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: 'ALTER TABLE',
    title: 'Retocar las tablas del club', difficulty: 2, xp: 20, concepts: ['sql-alter'], pagina: 'motos',
    statement: 'Completa las dos sentencias: la primera **añade** a `socias` la columna `telefono` (texto de hasta 15 caracteres); la segunda **cambia el nombre** de la columna `km` de `rutas` a `kilometros`.',
    starter: 'ALTER TABLE socias ___ telefono VARCHAR(15);\nALTER TABLE rutas ___ km ___ kilometros;',
    spec: { blanks: true, solucion: 'ALTER TABLE socias ADD COLUMN telefono VARCHAR(15); ALTER TABLE rutas RENAME COLUMN km TO kilometros;', despues: "SELECT m.name AS tabla, p.name AS columna FROM sqlite_master m JOIN pragma_table_info(m.name) p WHERE m.type = 'table' AND m.name IN ('socias', 'rutas') ORDER BY m.name, p.cid;" },
    hints: [
      { level: 'Orientación', text: 'Para añadir una columna y para renombrarla, ALTER TABLE usa dos palabras cada vez.' },
      { level: 'Razonamiento', text: 'Añadir: ADD COLUMN. Renombrar una columna: RENAME COLUMN viejo TO nuevo.' },
      { level: 'Pseudocódigo', text: 'CAMBIAR socias: AÑADIR COLUMNA telefono\nCAMBIAR rutas: RENOMBRAR COLUMNA km A kilometros', pre: true },
      { level: 'Ayuda técnica', text: '`ADD COLUMN`, `RENAME COLUMN` y `TO`.' },
    ],
    solution: { code: 'ALTER TABLE socias ADD COLUMN telefono VARCHAR(15);\nALTER TABLE rutas RENAME COLUMN km TO kilometros;', explanation: 'La columna nueva queda al final (con NULL en las socias que ya había) y km pasa a llamarse kilometros sin perder los datos.' },
    wrongs: [{ code: 'ALTER TABLE socias ADD COLUMN tlf VARCHAR(15); ALTER TABLE rutas RENAME COLUMN km TO kilometros;', category: 'logica' }],
  },
  'sql-amp-drop-predict': {
    id: 'sql-amp-drop-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'DROP TABLE',
    title: 'Borrar la tabla de socias', difficulty: 2, xp: 15, concepts: ['sql-alter', 'sql-claves'], pagina: 'motos', error: true,
    prompt: 'Las tablas `motos` y `salidas` tienen claves ajenas que apuntan a `socias`. **¿Qué pasa?**',
    code: 'DROP TABLE socias;',
    options: [
      { text: 'Da error y no se borra nada', correct: true },
      { text: 'Se borra socias, y motos y salidas se quedan como están', concept: 'sql-claves', why: 'Quedarían motos y salidas apuntando a socias que no existen: la clave ajena lo impide.' },
      { text: 'Se borran socias, motos y salidas', concept: 'sql-claves', why: 'Eso solo pasaría si las claves tuvieran ON DELETE CASCADE, y aun así DROP no borra otras tablas, solo sus filas.' },
    ],
    explain: ['Hay motos y salidas con claves ajenas que apuntan a socias.', 'MariaDB no deja borrar la tabla: «Cannot delete or update a parent row: a foreign key constraint fails».', 'Habría que borrar (o cambiar) antes lo que depende de socias.'],
  },
  'sql-amp-descatalogado-build': {
    id: 'sql-amp-descatalogado-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'ALTER TABLE',
    title: 'Productos descatalogados', difficulty: 2, xp: 25, concepts: ['sql-alter', 'sql-update-delete'], pagina: 'tienda',
    statement: 'Añade a `productos` la columna `descatalogado`: entera, **obligatoria** y con **0 por defecto**. Después, marca con un **1** los productos que no tienen stock.',
    starter: '-- 1) La columna nueva\n\n-- 2) Marcar los productos sin stock\n',
    spec: {
      solucion: 'ALTER TABLE productos ADD COLUMN descatalogado INT NOT NULL DEFAULT 0; UPDATE productos SET descatalogado = 1 WHERE stock = 0;',
      despues: "INSERT OR IGNORE INTO productos (nombre, categoria, precio, descatalogado) VALUES ('Prueba con NULL', 'Hogar', 1, NULL);\nINSERT INTO productos (nombre, categoria, precio) VALUES ('Prueba sin valor', 'Hogar', 1);\nSELECT nombre, descatalogado FROM productos ORDER BY id;",
      variantes: [OTROS_DATOS.tienda],
      misconceptions: [{ sql: 'ALTER TABLE productos ADD COLUMN descatalogado INT DEFAULT 0; UPDATE productos SET descatalogado = 1 WHERE stock = 0;', title: 'La columna admite NULL', msg: 'Tiene que ser obligatoria: `INT NOT NULL DEFAULT 0`.', category: 'logica' }],
    },
    hints: [
      { level: 'Orientación', text: 'Dos sentencias: un ALTER TABLE … ADD COLUMN y un UPDATE.' },
      { level: 'Razonamiento', text: 'Obligatoria es NOT NULL, y una columna nueva NOT NULL necesita DEFAULT. Luego, UPDATE con WHERE stock = 0.' },
      { level: 'Pseudocódigo', text: 'CAMBIAR productos: AÑADIR COLUMNA descatalogado ENTERO NO NULO POR DEFECTO 0\nACTUALIZAR productos PONER descatalogado = 1 DONDE stock = 0', pre: true },
      { level: 'Ayuda técnica', text: '`ALTER TABLE productos ADD COLUMN descatalogado INT NOT NULL DEFAULT 0;`' },
    ],
    solution: { code: 'ALTER TABLE productos\nADD COLUMN descatalogado INT NOT NULL DEFAULT 0;\n\nUPDATE productos\nSET descatalogado = 1\nWHERE stock = 0;', explanation: 'El DEFAULT da 0 a todos los productos que ya existían (y a los nuevos); después, el UPDATE marca los agotados.' },
    wrongs: [
      { code: 'ALTER TABLE productos ADD COLUMN descatalogado INT DEFAULT 0; UPDATE productos SET descatalogado = 1 WHERE stock = 0;', category: 'logica' },
      { code: 'ALTER TABLE productos ADD COLUMN descatalogado INT NOT NULL DEFAULT 0;', category: 'logica' },
    ],
  },

  // ---------- Reto de la Ampliación A2
  'sql-reto-revisiones': {
    id: 'sql-reto-revisiones', type: 'code', variant: 'build', kindLabel: 'Reto de ampliación', topic: 'Reto',
    title: 'El cuaderno del taller', difficulty: 3, xp: 60, concepts: ['sql-create', 'sql-restricciones', 'sql-claves'], pagina: 'motos',
    statement: "El club quiere apuntar las revisiones de cada moto. Crea la tabla `revisiones`:\n\n- `id`: entero, clave primaria que se numera sola\n- `moto_id`: obligatorio, apunta a `motos(id)`; **si se borra la moto, se borran sus revisiones**\n- `fecha`: fecha, obligatoria\n- `km`: entero, obligatorio, **no negativo**\n- `tipo`: obligatorio, **solo** `'aceite'`, `'ruedas'` o `'general'`\n- `coste`: dinero (con dos decimales), obligatorio, **0 por defecto** y **no negativo**\n\nLa comprobación probará tu tabla con revisiones buenas y malas, y borrando una moto.",
    starter: 'CREATE TABLE revisiones (\n  \n);',
    spec: {
      solucion: "CREATE TABLE revisiones (id INT AUTO_INCREMENT PRIMARY KEY, moto_id INT NOT NULL REFERENCES motos(id) ON DELETE CASCADE, fecha DATE NOT NULL, km INT NOT NULL CHECK (km >= 0), tipo VARCHAR(10) NOT NULL CHECK (tipo IN ('aceite', 'ruedas', 'general')), coste DECIMAL(8,2) NOT NULL DEFAULT 0 CHECK (coste >= 0));",
      despues: "INSERT OR IGNORE INTO revisiones (moto_id, fecha, km, tipo) VALUES (1, '2025-11-02', 12000, 'aceite');\nINSERT OR IGNORE INTO revisiones (moto_id, fecha, km, tipo, coste) VALUES (9, '2025-11-10', 8000, 'general', 120);\nINSERT OR IGNORE INTO revisiones (moto_id, fecha, km, tipo, coste) VALUES (3, NULL, 100, 'general', 10);\nINSERT OR IGNORE INTO revisiones (moto_id, fecha, km, tipo, coste) VALUES (3, '2025-11-12', -5, 'general', 10);\nINSERT OR IGNORE INTO revisiones (moto_id, fecha, km, tipo, coste) VALUES (3, '2025-11-12', NULL, 'general', 10);\nINSERT OR IGNORE INTO revisiones (moto_id, fecha, km, tipo, coste) VALUES (3, '2025-11-12', 5000, 'pintura', 10);\nINSERT OR IGNORE INTO revisiones (moto_id, fecha, km, tipo, coste) VALUES (3, '2025-11-12', 5000, NULL, 10);\nINSERT OR IGNORE INTO revisiones (moto_id, fecha, km, tipo, coste) VALUES (3, '2025-11-12', 5000, 'aceite', -1);\nINSERT OR IGNORE INTO revisiones (moto_id, fecha, km, tipo, coste) VALUES (3, '2025-11-12', 5000, 'aceite', NULL);\nINSERT OR IGNORE INTO revisiones (moto_id, fecha, km, tipo, coste) VALUES (NULL, '2025-11-12', 5000, 'aceite', 10);\nINSERT OR IGNORE INTO revisiones (moto_id, fecha, km, tipo, coste) VALUES (4, '2025-11-15', 20000, 'ruedas', 180.5);\nDELETE FROM motos WHERE id = 9;\nSELECT moto_id, fecha, km, tipo, coste FROM revisiones ORDER BY moto_id;",
      variantes: [OTROS_DATOS.motos],
      must: [
        { re: 'references\\s+motos\\s*\\(\\s*id\\s*\\)', flags: 'i', antes: true, msg: 'moto_id tiene que apuntar a la tabla motos: `REFERENCES motos(id)`.', title: 'Falta la clave ajena a motos', category: 'comprension' },
        { re: 'on\\s+delete\\s+cascade', flags: 'i', antes: true, msg: 'Si se borra la moto, sus revisiones tienen que borrarse con ella: añade `ON DELETE CASCADE` a la clave ajena.', title: 'Falta qué pasa al borrar la moto', category: 'comprension' },
      ],
      misconceptions: [
        { sql: "CREATE TABLE revisiones (id INT AUTO_INCREMENT PRIMARY KEY, moto_id INT NOT NULL REFERENCES motos(id) ON DELETE CASCADE, fecha DATE NOT NULL, km INT NOT NULL CHECK (km >= 0), tipo VARCHAR(10) NOT NULL, coste DECIMAL(8,2) NOT NULL DEFAULT 0 CHECK (coste >= 0));", title: 'Se cuelan tipos que no existen', msg: "El tipo solo puede ser uno de tres: `CHECK (tipo IN ('aceite', 'ruedas', 'general'))`.", category: 'logica' },
        { sql: "CREATE TABLE revisiones (id INT AUTO_INCREMENT PRIMARY KEY, moto_id INT NOT NULL REFERENCES motos(id) ON DELETE CASCADE, fecha DATE NOT NULL, km INT NOT NULL CHECK (km >= 0), tipo VARCHAR(10) NOT NULL CHECK (tipo IN ('aceite', 'ruedas', 'general')), coste DECIMAL(8,2) NOT NULL CHECK (coste >= 0));", title: 'Falta el valor por defecto del coste', msg: 'Una revisión sin coste tiene que entrar con 0: `coste DECIMAL(8,2) NOT NULL DEFAULT 0 …`.', category: 'logica' },
        { sql: "CREATE TABLE revisiones (id INT AUTO_INCREMENT PRIMARY KEY, moto_id INT REFERENCES motos(id) ON DELETE CASCADE, fecha DATE NOT NULL, km INT NOT NULL CHECK (km >= 0), tipo VARCHAR(10) NOT NULL CHECK (tipo IN ('aceite', 'ruedas', 'general')), coste DECIMAL(8,2) NOT NULL DEFAULT 0 CHECK (coste >= 0));", title: 'Entran revisiones sin moto', msg: 'Una clave ajena admite NULL: para que la moto sea obligatoria, añade NOT NULL a moto_id.', category: 'logica' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Ve columna por columna: tipo, NOT NULL si es obligatoria y, después, DEFAULT, CHECK o REFERENCES según lo que pida.' },
      { level: 'Razonamiento', text: "La clave ajena con borrado en cascada: `REFERENCES motos(id) ON DELETE CASCADE`. Solo tres valores: `CHECK (tipo IN ('aceite', 'ruedas', 'general'))`. (o un `ENUM('aceite', 'ruedas', 'general')`). Una columna puede llevar a la vez NOT NULL, DEFAULT y CHECK." },
      { level: 'Pseudocódigo', text: "id ENTERO AUTOINCREMENTAL CLAVE PRIMARIA\nmoto_id ENTERO NO NULO → motos(id), borrar en cascada\nfecha FECHA NO NULA\nkm ENTERO NO NULO, km ≥ 0\ntipo TEXTO NO NULO, uno de ('aceite', 'ruedas', 'general')\ncoste DECIMAL(8,2) NO NULO, por defecto 0, coste ≥ 0", pre: true },
      { level: 'Ayuda técnica', text: "`moto_id INT NOT NULL REFERENCES motos(id) ON DELETE CASCADE`, `tipo VARCHAR(10) NOT NULL CHECK (tipo IN ('aceite', 'ruedas', 'general'))`, `coste DECIMAL(8,2) NOT NULL DEFAULT 0 CHECK (coste >= 0)`" },
    ],
    solution: { code: "CREATE TABLE revisiones (\n  id      INT AUTO_INCREMENT PRIMARY KEY,\n  moto_id INT NOT NULL REFERENCES motos(id) ON DELETE CASCADE,\n  fecha   DATE NOT NULL,\n  km      INT NOT NULL CHECK (km >= 0),\n  tipo    VARCHAR(10) NOT NULL CHECK (tipo IN ('aceite', 'ruedas', 'general')),\n  coste   DECIMAL(8,2) NOT NULL DEFAULT 0 CHECK (coste >= 0)\n);", explanation: 'Cada regla del enunciado es una restricción: así la base de datos no deja guardar una revisión imposible, ni aunque la aplicación tenga un fallo.' },
    reference: ["CREATE TABLE revisiones (id INT AUTO_INCREMENT PRIMARY KEY, moto_id INT NOT NULL REFERENCES motos(id) ON DELETE CASCADE, fecha DATE NOT NULL, km INT UNSIGNED NOT NULL, tipo ENUM('aceite', 'ruedas', 'general') NOT NULL, coste DECIMAL(8,2) UNSIGNED NOT NULL DEFAULT 0);", "CREATE TABLE revisiones (id INT AUTO_INCREMENT PRIMARY KEY, moto_id INT NOT NULL, fecha DATE NOT NULL, km INT NOT NULL CHECK (km >= 0), tipo VARCHAR(10) NOT NULL CHECK (tipo = 'aceite' OR tipo = 'ruedas' OR tipo = 'general'), coste DECIMAL(8,2) NOT NULL DEFAULT 0 CHECK (coste >= 0), FOREIGN KEY (moto_id) REFERENCES motos(id) ON DELETE CASCADE);"],
    wrongs: [
      { code: "CREATE TABLE revisiones (id INT AUTO_INCREMENT PRIMARY KEY, moto_id INT NOT NULL REFERENCES motos(id) ON DELETE CASCADE, fecha DATE NOT NULL, km INT NOT NULL CHECK (km >= 0), tipo VARCHAR(10) NOT NULL, coste DECIMAL(8,2) NOT NULL DEFAULT 0 CHECK (coste >= 0));", category: 'logica' },
      { code: "CREATE TABLE revisiones (id INT AUTO_INCREMENT PRIMARY KEY, moto_id INT NOT NULL REFERENCES motos(id), fecha DATE NOT NULL, km INT NOT NULL CHECK (km >= 0), tipo VARCHAR(10) NOT NULL CHECK (tipo IN ('aceite', 'ruedas', 'general')), coste DECIMAL(8,2) NOT NULL DEFAULT 0 CHECK (coste >= 0));", category: 'comprension' },
    ],
  },
});

export const REVIEW_X2 = [
  { id: 'sql-r-amp-tipo-fecha', concept: 'sql-create', mode: 'choice', question: '¿Qué tipo de MariaDB usarías para una fecha sin hora?', options: [{ text: 'DATE', correct: true }, { text: 'VARCHAR(10)' }, { text: 'DATETIME' }], explain: "DATE guarda 'AAAA-MM-DD' y comprueba que la fecha existe. DATETIME es para fecha y hora."},
  { id: 'sql-r-amp-unique-doble', concept: 'sql-restricciones', mode: 'choice', question: 'Para que la misma pareja (a, b) no se repita…', options: [{ text: 'UNIQUE (a, b) al final de la tabla', correct: true }, { text: 'UNIQUE en a y UNIQUE en b' }, { text: 'CHECK (a <> b)' }], explain: 'UNIQUE en cada columna impediría repetir a o b por separado.' },
  { id: 'sql-r-amp-cascade', concept: 'sql-claves', mode: 'text', question: '¿Qué se escribe en la clave ajena para que, al borrar la fila a la que apunta, se borren también las que dependen de ella? (la palabra que va después de ON DELETE)', answer: 'CASCADE', explain: 'ON DELETE CASCADE. Con ON DELETE SET NULL se quedarían con NULL.' },
  { id: 'sql-r-amp-notnull-default', concept: 'sql-alter', mode: 'choice', question: 'En MariaDB, al añadir a una tabla con filas una columna `INT NOT NULL` sin DEFAULT, las filas que ya había…', options: [{ text: 'reciben 0', correct: true }, { text: 'quedan con NULL' }, { text: 'hacen que dé error' }], explain: 'Reciben el valor implícito del tipo (0 en los números). En SQLite sí daría error. Lo mejor es poner un DEFAULT.' },
  { id: 'sql-r-amp-modify', concept: 'sql-alter', mode: 'choice', question: 'Para ampliar `nombre` de VARCHAR(60) a VARCHAR(100) sin cambiarle el nombre…', options: [{ text: 'ALTER TABLE t MODIFY nombre VARCHAR(100);', correct: true }, { text: 'ALTER TABLE t RENAME nombre VARCHAR(100);' }, { text: 'UPDATE t SET nombre = VARCHAR(100);' }], explain: 'MODIFY cambia la definición; CHANGE también el nombre (`CHANGE nombre nombre VARCHAR(100)` también valdría).' },
  { id: 'sql-r-amp-drop', concept: 'sql-alter', mode: 'choice', question: '`DROP TABLE clientes;`…', options: [{ text: 'borra la tabla entera, estructura y filas', correct: true }, { text: 'vacía la tabla y la deja' }, { text: 'solo borra la estructura' }], explain: 'Para vaciarla y dejarla: DELETE FROM clientes;' },
];
