// SQL · Ampliación · A2 · Crear tablas.
// W3Schools: CREATE TABLE, Data Types, Constraints (NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY,
// CHECK, DEFAULT), Auto Increment, ALTER TABLE, DROP TABLE (y CREATE/DROP/BACKUP DATABASE, que en
// SQLite es un archivo). Más: afinidad de tipos, tablas STRICT, ON DELETE CASCADE / SET NULL.
// Las actividades se comprueban probando la tabla de la alumna: la consulta `despues` intenta
// insertar filas buenas y malas con INSERT OR IGNORE (las que rompen una regla se saltan) y
// mira cuáles han entrado.
// Requisito: Ampliación A1.
import { conBase, OTROS_DATOS } from './comun.js';

export const CONCEPTS_X2 = {
  'sql-create': { name: 'Crear tablas: CREATE TABLE y tipos de datos', short: 'CREATE TABLE' },
  'sql-claves': { name: 'Claves primarias y ajenas', short: 'Claves' },
  'sql-alter': { name: 'Cambiar y borrar tablas: ALTER y DROP', short: 'ALTER y DROP' },
};

const COLUMNAS = (tabla) => `SELECT name AS columna, UPPER(type) AS tipo, "notnull" AS obligatoria, pk AS clave FROM pragma_table_info('${tabla}') ORDER BY cid;`;

// ===================================================================== A2.1
const L_CREATE = {
  id: 'sql-amp-crear', moduleId: 'sql-x2', code: 'A2.1', title: 'Crear tablas y tipos de datos', minutes: 25, bonusXp: 25,
  teaser: 'Hasta ahora usabas tablas que ya existían. Ahora las creas tú: qué columnas tienen, de qué tipo es cada una y cómo los guarda SQLite (que es más flexible de lo que crees).',
  celebration: 'Ya creas tablas con CREATE TABLE, eliges los tipos de datos y sabes cómo los trata SQLite.',
  objectives: ['Crear una tabla con CREATE TABLE', 'Elegir el tipo de cada columna', 'Entender la afinidad de tipos de SQLite y las tablas STRICT', 'Crear una tabla a partir de una consulta'],
  prerequisites: ['Ampliación A1'],
  steps: [
    {
      id: 'create', title: 'CREATE TABLE', concepts: ['sql-create'],
      blocks: [
        { type: 'p', text: '**CREATE TABLE** crea una tabla vacía: su nombre y, entre paréntesis, sus **columnas** separadas por comas, cada una con su **tipo**. El club de motos quiere guardar sus talleres de confianza:' },
        { type: 'code', run: true, code: "CREATE TABLE talleres (\n  id INTEGER PRIMARY KEY,\n  nombre TEXT NOT NULL,\n  ciudad TEXT,\n  telefono TEXT\n);\n\nINSERT INTO talleres (nombre, ciudad, telefono)\nVALUES ('Motos Luna', 'Madrid', '910 000 000');\n\nSELECT * FROM talleres;", pagina: 'motos' },
        {
          type: 'five', items: {
            'id INTEGER PRIMARY KEY': 'La clave primaria: identifica cada fila y SQLite la numera sola.',
            'NOT NULL': 'Dato obligatorio. Lo verás a fondo en la lección A2.2.',
            'El teléfono es TEXT': 'Los teléfonos, códigos postales o DNI se guardan como texto: no se suman y pueden empezar por 0 o llevar espacios.',
          },
        },
        { type: 'p', text: 'Crear una tabla que ya existe da error. `CREATE TABLE IF NOT EXISTS` la crea solo si no está.' },
        { type: 'code', run: true, code: 'CREATE TABLE productos (\n  id INTEGER PRIMARY KEY,\n  nombre TEXT\n);', pagina: 'tienda', error: true },
        {
          type: 'check', id: 'sql-q-amp-telefono', concept: 'sql-create', mode: 'choice',
          question: '¿Qué tipo le pondrías a una columna `codigo_postal`?',
          options: [
            { text: 'TEXT', correct: true },
            { text: 'INTEGER', why: 'No se hacen cuentas con él, y como número perdería el 0 inicial: 08001 se quedaría en 8001.' },
            { text: 'REAL', why: 'REAL es para números con decimales.' },
          ],
        },
      ],
    },
    {
      id: 'tipos', title: 'Tipos de datos (y la flexibilidad de SQLite)', concepts: ['sql-create'],
      blocks: [
        { type: 'p', text: 'SQLite guarda cada valor con uno de cinco tipos: **INTEGER** (enteros), **REAL** (decimales), **TEXT**, **BLOB** (datos binarios, como una imagen) y **NULL**. Los tipos de otras bases de datos también se aceptan y se traducen:' },
        {
          type: 'five', items: {
            'VARCHAR(50), CHAR(10)': 'Se guardan como TEXT. SQLite no corta a 50 caracteres; MySQL o PostgreSQL sí.',
            'DECIMAL(6,2), FLOAT': 'Números con decimales (REAL). Para dinero exacto, otras bases tienen DECIMAL de verdad.',
            BOOLEAN: 'No existe: se usa 0 y 1 (TRUE y FALSE valen 1 y 0).',
            'DATE, DATETIME': 'Se guardan como texto con el formato AAAA-MM-DD (por eso se pueden ordenar y comparar).',
          },
        },
        { type: 'p', text: 'El tipo de una columna en SQLite es una **preferencia** (se llama **afinidad**): intenta convertir el valor y, si no puede, lo guarda tal cual. `typeof()` dice cómo se ha guardado cada uno:' },
        { type: 'code', run: true, code: "CREATE TABLE prueba (n INTEGER, t TEXT);\nINSERT INTO prueba VALUES ('12', 5), ('doce', 3.5);\n\nSELECT n, typeof(n), t, typeof(t) FROM prueba;", pagina: 'tienda' },
        { type: 'p', text: "Con **STRICT** al final, la tabla se vuelve estricta, como en otras bases de datos: 'doce' en una columna INTEGER da error." },
        { type: 'code', run: true, code: "CREATE TABLE prueba (n INTEGER) STRICT;\nINSERT INTO prueba VALUES ('doce');", pagina: 'tienda', error: true },
      ],
    },
    {
      id: 'create-as', title: 'Crear una tabla desde una consulta', concepts: ['sql-create'],
      blocks: [
        { type: 'p', text: '`CREATE TABLE nueva AS SELECT …` crea una tabla con las columnas y las filas que devuelve la consulta. Es lo que en W3Schools aparece como `SELECT … INTO`. Sirve para copias de seguridad o tablas de trabajo:' },
        { type: 'code', run: true, code: "CREATE TABLE clientes_madrid AS\nSELECT id, nombre, email\nFROM clientes\nWHERE ciudad = 'Madrid';\n\nSELECT * FROM clientes_madrid;", pagina: 'tienda' },
        { type: 'callout', tone: 'warn', title: 'Se copian los datos, no las reglas', text: 'La tabla nueva no tiene clave primaria, ni NOT NULL, ni UNIQUE: solo columnas y filas. Si necesitas las reglas, crea la tabla con CREATE TABLE y llénala con INSERT INTO … SELECT.' },
        {
          type: 'more', summary: '¿Y CREATE DATABASE?', items: [
            'En SQLite cada base de datos es **un archivo**: se crea al abrirlo (`sqlite3 tienda.db`), se borra borrando el archivo y se copia copiándolo (o con `VACUUM INTO \'copia.db\'`).',
            'En MySQL, PostgreSQL o SQL Server hay `CREATE DATABASE tienda;`, `DROP DATABASE tienda;` y `BACKUP DATABASE` (este último, en SQL Server).',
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
    'Tipos de SQLite: INTEGER, REAL, TEXT, BLOB y NULL. Fechas como texto AAAA-MM-DD; booleanos como 0 y 1.',
    'El tipo es una preferencia (afinidad); con STRICT, una obligación.',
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
        { type: 'code', run: true, code: "CREATE TABLE cupones (\n  codigo     TEXT PRIMARY KEY,\n  descuento  INTEGER NOT NULL CHECK (descuento BETWEEN 5 AND 50),\n  usos       INTEGER NOT NULL DEFAULT 0,\n  cliente_id INTEGER UNIQUE\n);\n\nINSERT INTO cupones (codigo, descuento, cliente_id) VALUES ('LUNA10', 10, 1);\n\nSELECT * FROM cupones;", pagina: 'tienda' },
        {
          type: 'five', items: {
            'NOT NULL': 'Obligatorio.',
            UNIQUE: 'No se repite (pero admite varios NULL: un cupón puede no ser de nadie).',
            'DEFAULT valor': 'El valor si el INSERT no da ninguno (usos empieza en 0).',
            'CHECK (condición)': 'Cualquier condición, como en un WHERE. Si da falso, la fila no entra.',
          },
        },
        { type: 'code', run: true, code: "CREATE TABLE cupones (\n  codigo    TEXT PRIMARY KEY,\n  descuento INTEGER NOT NULL CHECK (descuento BETWEEN 5 AND 50)\n);\n\nINSERT INTO cupones VALUES ('LOCURA', 80);", pagina: 'tienda', error: true },
        { type: 'p', text: 'Si la regla afecta a **varias columnas**, va al final, separada por una coma: `UNIQUE (producto_id, cliente_id)` impide que un cliente valore dos veces el mismo producto, pero deja que valore muchos productos.' },
      ],
    },
    {
      id: 'pk', title: 'La clave primaria', concepts: ['sql-claves'],
      blocks: [
        { type: 'p', text: 'La **clave primaria** (PRIMARY KEY) identifica cada fila: no se repite y no puede ser NULL. Lo más habitual es `id INTEGER PRIMARY KEY`, que SQLite numera solo.' },
        {
          type: 'five', items: {
            'INTEGER PRIMARY KEY': 'Al insertar sin id, pone el mayor + 1. Si borras la última fila, ese número se puede reutilizar.',
            AUTOINCREMENT: '`INTEGER PRIMARY KEY AUTOINCREMENT` nunca reutiliza un id (en MySQL se escribe AUTO_INCREMENT; en SQL Server, IDENTITY).',
            'Clave compuesta': '`PRIMARY KEY (ruta_id, socia_id, fecha)`: lo que no se repite es la combinación. Es la clave de la tabla salidas.',
          },
        },
        { type: 'code', run: true, code: "-- La clave de salidas es (ruta_id, socia_id, fecha):\n-- la misma socia no puede apuntarse dos veces a la misma salida.\nINSERT INTO salidas VALUES (1, 1, '2025-04-12');", pagina: 'motos', error: true },
        {
          type: 'check', id: 'sql-q-amp-pk', concept: 'sql-claves', mode: 'choice',
          question: '¿Por qué no conviene usar el email como clave primaria de clientes?',
          options: [
            { text: 'Porque puede cambiar, y la clave la usan otras tablas para apuntar al cliente', correct: true },
            { text: 'Porque el texto no puede ser clave primaria', why: 'Sí puede (el código de un cupón es TEXT PRIMARY KEY). El problema es que el email cambia.' },
            { text: 'Porque los emails se repiten', why: 'Un email no se repite (por eso es UNIQUE). El problema es que puede cambiar, y la clave debería ser estable.' },
          ],
        },
      ],
    },
    {
      id: 'fk', title: 'Claves ajenas: FOREIGN KEY', concepts: ['sql-claves'],
      blocks: [
        { type: 'p', text: 'Una **clave ajena** dice que una columna apunta a la clave de otra tabla: `moto_id INTEGER REFERENCES motos(id)`. Así no puede haber un seguro de una moto que no existe. Con **ON DELETE** decides qué pasa si se borra la moto:' },
        {
          type: 'five', items: {
            'Sin nada (NO ACTION)': 'No se puede borrar la moto mientras tenga seguros. Es lo que viste con los pedidos en A1.',
            'ON DELETE CASCADE': 'Al borrar la moto se borran sus seguros.',
            'ON DELETE SET NULL': 'Los seguros se quedan, con moto_id a NULL.',
          },
        },
        { type: 'code', run: true, code: "CREATE TABLE seguros (\n  id       INTEGER PRIMARY KEY,\n  moto_id  INTEGER NOT NULL REFERENCES motos(id) ON DELETE CASCADE,\n  compania TEXT NOT NULL\n);\n\nINSERT INTO seguros (moto_id, compania) VALUES (1, 'Segura'), (1, 'Rueda'), (2, 'Segura');\nDELETE FROM motos WHERE id = 1;\n\nSELECT * FROM seguros;", pagina: 'motos' },
        { type: 'p', text: 'También se puede escribir al final de la tabla: `FOREIGN KEY (moto_id) REFERENCES motos(id)`. Es obligatorio así cuando la clave ajena tiene varias columnas.' },
        { type: 'callout', tone: 'info', title: 'Un detalle de SQLite', text: 'SQLite solo comprueba las claves ajenas si se activan con `PRAGMA foreign_keys = ON;` (las bases de este curso ya las tienen activadas). En otras bases de datos siempre están activas.' },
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
    '`col INTEGER REFERENCES otra(id)` es una clave ajena; ON DELETE CASCADE o SET NULL deciden qué pasa al borrar.',
    'La clave primaria debe ser única, no nula y estable: lo normal es un id numérico.',
  ],
};

// ===================================================================== A2.3
const L_ALTER = {
  id: 'sql-amp-alter', moduleId: 'sql-x2', code: 'A2.3', title: 'Cambiar y borrar tablas', minutes: 20, bonusXp: 25,
  teaser: 'Las tablas cambian con la aplicación: una columna nueva, un nombre mejor, una tabla que sobra. ALTER TABLE y DROP TABLE, y lo que SQLite no deja hacer.',
  celebration: 'Ya cambias tablas con ALTER TABLE y las borras con DROP TABLE, con cuidado de lo que depende de ellas.',
  objectives: ['Añadir, renombrar y quitar columnas con ALTER TABLE', 'Añadir una columna obligatoria con DEFAULT', 'Borrar tablas con DROP TABLE', 'Distinguir DELETE de DROP'],
  prerequisites: ['Lección A2.2'],
  steps: [
    {
      id: 'alter', title: 'ALTER TABLE', concepts: ['sql-alter'],
      blocks: [
        { type: 'p', text: '**ALTER TABLE** cambia una tabla que ya existe, **sin perder sus filas**. En SQLite permite cuatro cosas:' },
        {
          type: 'five', items: {
            'ADD COLUMN': '`ALTER TABLE socias ADD COLUMN telefono TEXT;` Las filas que ya había quedan con NULL (o con el DEFAULT).',
            'RENAME COLUMN … TO': '`ALTER TABLE rutas RENAME COLUMN km TO kilometros;`',
            'RENAME TO': '`ALTER TABLE rutas RENAME TO recorridos;` cambia el nombre de la tabla.',
            'DROP COLUMN': '`ALTER TABLE motos DROP COLUMN color;` quita una columna (y sus datos).',
          },
        },
        { type: 'code', run: true, code: "ALTER TABLE socias ADD COLUMN telefono TEXT;\nUPDATE socias SET telefono = '600 111 222' WHERE nombre = 'Lunakiri';\n\nSELECT id, nombre, telefono FROM socias;", pagina: 'motos' },
        { type: 'p', text: 'Una columna nueva **NOT NULL** necesita un **DEFAULT**: las filas que ya existen tienen que recibir algún valor. Prueba sin él:' },
        { type: 'code', run: true, code: 'ALTER TABLE productos ADD COLUMN descatalogado INTEGER NOT NULL;', pagina: 'tienda', error: true },
        {
          type: 'more', summary: 'Lo que ALTER TABLE no hace en SQLite', items: [
            'No puede cambiar el tipo de una columna ni añadirle una restricción a una columna que ya existe (otras bases tienen `ALTER COLUMN` o `MODIFY`).',
            'La receta: crear la tabla nueva como debe ser, copiar los datos con `INSERT INTO nueva SELECT … FROM vieja`, borrar la vieja y renombrar la nueva. Todo dentro de una transacción.',
          ],
        },
      ],
    },
    {
      id: 'drop', title: 'DROP TABLE', concepts: ['sql-alter'],
      blocks: [
        { type: 'p', text: '**DROP TABLE** borra la tabla entera: estructura y filas. No hay papelera. `DROP TABLE IF EXISTS` no da error si la tabla no existe.' },
        { type: 'code', run: true, code: "DROP TABLE salidas;\n\nSELECT name FROM sqlite_master WHERE type = 'table';", pagina: 'motos' },
        { type: 'p', text: '`sqlite_master` es la tabla donde SQLite guarda la lista de tablas. Las claves ajenas también protegen al borrar tablas: mientras haya motos y salidas que apunten a las socias, no se puede borrar socias.' },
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
    '`ALTER TABLE t ADD COLUMN …`, `RENAME COLUMN a TO b`, `RENAME TO nuevo` y `DROP COLUMN c`.',
    'Una columna nueva NOT NULL necesita DEFAULT.',
    '`DROP TABLE t;` borra la tabla entera; `DELETE FROM t;` solo la vacía.',
    'Para cambios que ALTER no permite: tabla nueva, copiar datos, borrar la vieja, renombrar.',
  ],
};

export const LESSONS_X2 = [L_CREATE, L_RESTRICCIONES, L_ALTER];

export const ACTIVITIES_X2 = conBase({
  // ---------- A2.1
  'sql-amp-afinidad-predict': {
    id: 'sql-amp-afinidad-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'Tipos',
    title: 'Texto en una columna de números', difficulty: 2, xp: 15, concepts: ['sql-create'], pagina: 'tienda',
    prompt: "La columna `stock` es INTEGER (y la tabla no es STRICT). **¿Qué pasa con 'muchas'?**",
    code: "CREATE TABLE inventario (producto TEXT, stock INTEGER);\nINSERT INTO inventario VALUES ('Tazas', '40'), ('Lápices', 'muchas');\n\nSELECT producto, stock, typeof(stock) FROM inventario;",
    options: [
      { text: "Se guarda tal cual, como texto", correct: true },
      { text: 'Da error: no es un número', concept: 'sql-create', why: 'Eso pasaría en una tabla STRICT. Sin STRICT, SQLite guarda el valor como texto.' },
      { text: 'Se guarda como 0', concept: 'sql-create', why: 'SQLite no se inventa números: si no puede convertir, guarda el texto.' },
      { text: 'Se guarda como NULL', concept: 'sql-create', why: 'SQLite no tira el valor: si no puede convertirlo, lo guarda como texto.' },
    ],
    explain: ["'40' se puede convertir: se guarda como el entero 40.", "'muchas' no: se guarda como texto.", 'Para que dé error, la tabla tendría que ser STRICT.'],
  },
  'sql-amp-tabla-build': {
    id: 'sql-amp-tabla-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'CREATE TABLE',
    title: 'La tabla de rutas guardadas', difficulty: 2, xp: 25, concepts: ['sql-create'], pagina: 'motos',
    statement: 'Crea la tabla `rutas_guardadas` con estas columnas, en este orden:\n\n- `id`: entero, clave primaria\n- `nombre`: texto, obligatorio\n- `km`: entero\n- `enlace`: texto\n- `guardada`: texto (la fecha en que se guardó)',
    starter: '-- Escribe aquí tu CREATE TABLE\n',
    spec: { solucion: 'CREATE TABLE rutas_guardadas (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, km INTEGER, enlace TEXT, guardada TEXT);', despues: COLUMNAS('rutas_guardadas') },
    hints: [
      { level: 'Orientación', text: 'CREATE TABLE, el nombre y, entre paréntesis, las columnas con su tipo, separadas por comas.' },
      { level: 'Razonamiento', text: 'La clave primaria es `id INTEGER PRIMARY KEY`; «obligatorio» es NOT NULL. Las fechas se guardan como TEXT.' },
      { level: 'Pseudocódigo', text: 'CREAR TABLA rutas_guardadas (\n  id ENTERO CLAVE PRIMARIA,\n  nombre TEXTO NO NULO,\n  km ENTERO, enlace TEXTO, guardada TEXTO\n)', pre: true },
      { level: 'Ayuda técnica', text: '`CREATE TABLE rutas_guardadas (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, km INTEGER, enlace TEXT, guardada TEXT);`' },
    ],
    solution: { code: 'CREATE TABLE rutas_guardadas (\n  id       INTEGER PRIMARY KEY,\n  nombre   TEXT NOT NULL,\n  km       INTEGER,\n  enlace   TEXT,\n  guardada TEXT\n);', explanation: 'Cada columna con su tipo; el nombre es obligatorio y la fecha va como texto (AAAA-MM-DD).' },
    wrongs: [
      { code: 'CREATE TABLE rutas_guardadas (id INTEGER PRIMARY KEY, nombre TEXT, km INTEGER, enlace TEXT, guardada TEXT);', category: 'logica' },
      { code: 'CREATE TABLE rutas_guardadas (id INTEGER, nombre TEXT NOT NULL, km INTEGER, enlace TEXT, guardada TEXT);', category: 'logica' },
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
    code: "CREATE TABLE seguros (\n  id      INTEGER PRIMARY KEY,\n  moto_id INTEGER NOT NULL REFERENCES motos(id) ON DELETE CASCADE\n);\nINSERT INTO seguros (moto_id) VALUES (1), (1), (2);\n\nDELETE FROM motos WHERE id = 1;\n\nSELECT COUNT(*) FROM seguros;",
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
      solucion: 'CREATE TABLE valoraciones (id INTEGER PRIMARY KEY, producto_id INTEGER NOT NULL REFERENCES productos(id), cliente_id INTEGER NOT NULL REFERENCES clientes(id), estrellas INTEGER NOT NULL CHECK (estrellas BETWEEN 1 AND 5), comentario TEXT, UNIQUE (producto_id, cliente_id));',
      despues: "INSERT OR IGNORE INTO valoraciones (producto_id, cliente_id, estrellas, comentario) VALUES (1, 1, 5, 'Genial');\nINSERT OR IGNORE INTO valoraciones (producto_id, cliente_id, estrellas, comentario) VALUES (1, 2, 6, NULL);\nINSERT OR IGNORE INTO valoraciones (producto_id, cliente_id, estrellas, comentario) VALUES (2, 2, 0, NULL);\nINSERT OR IGNORE INTO valoraciones (producto_id, cliente_id, estrellas, comentario) VALUES (2, 2, NULL, NULL);\nINSERT OR IGNORE INTO valoraciones (producto_id, cliente_id, estrellas, comentario) VALUES (1, 1, 3, 'Otra vez');\nINSERT OR IGNORE INTO valoraciones (producto_id, cliente_id, estrellas, comentario) VALUES (NULL, 3, 4, NULL);\nINSERT OR IGNORE INTO valoraciones (producto_id, cliente_id, estrellas, comentario) VALUES (3, NULL, 4, NULL);\nINSERT OR IGNORE INTO valoraciones (producto_id, cliente_id, estrellas, comentario) VALUES (3, 3, 4, NULL);\nINSERT OR IGNORE INTO valoraciones (producto_id, cliente_id, estrellas, comentario) VALUES (1, 3, 1, 'Flojo');\nSELECT producto_id, cliente_id, estrellas, comentario FROM valoraciones ORDER BY producto_id, cliente_id;",
      must: [
        { re: 'references\\s+productos\\s*\\(\\s*id\\s*\\)', flags: 'i', msg: 'producto_id tiene que apuntar a la tabla productos: `REFERENCES productos(id)`.', title: 'Falta la clave ajena a productos', category: 'comprension' },
        { re: 'references\\s+clientes\\s*\\(\\s*id\\s*\\)', flags: 'i', msg: 'cliente_id tiene que apuntar a la tabla clientes: `REFERENCES clientes(id)`.', title: 'Falta la clave ajena a clientes', category: 'comprension' },
      ],
      misconceptions: [
        { sql: 'CREATE TABLE valoraciones (id INTEGER PRIMARY KEY, producto_id INTEGER NOT NULL REFERENCES productos(id), cliente_id INTEGER NOT NULL REFERENCES clientes(id), estrellas INTEGER NOT NULL CHECK (estrellas BETWEEN 1 AND 5), comentario TEXT);', title: 'Un cliente puede valorar dos veces el mismo producto', msg: 'Falta la regla de varias columnas, al final de la tabla: `UNIQUE (producto_id, cliente_id)`.', category: 'logica' },
        { sql: 'CREATE TABLE valoraciones (id INTEGER PRIMARY KEY, producto_id INTEGER NOT NULL UNIQUE REFERENCES productos(id), cliente_id INTEGER NOT NULL UNIQUE REFERENCES clientes(id), estrellas INTEGER NOT NULL CHECK (estrellas BETWEEN 1 AND 5), comentario TEXT);', title: 'Tu tabla no deja valorar dos productos al mismo cliente', msg: 'UNIQUE en cada columna impide que un producto tenga dos valoraciones (o un cliente). Lo que no se repite es la **pareja**: `UNIQUE (producto_id, cliente_id)` al final.', category: 'logica' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Cada regla de una columna va detrás de su tipo; la regla que afecta a dos columnas va al final, separada por una coma.' },
      { level: 'Razonamiento', text: 'De 1 a 5: `CHECK (estrellas BETWEEN 1 AND 5)`. Apuntar a otra tabla: `REFERENCES productos(id)`. Una vez por producto y cliente: `UNIQUE (producto_id, cliente_id)`.' },
      { level: 'Pseudocódigo', text: 'CREAR TABLA valoraciones (\n  id ENTERO CLAVE PRIMARIA,\n  producto_id ENTERO NO NULO → productos(id),\n  cliente_id ENTERO NO NULO → clientes(id),\n  estrellas ENTERO NO NULO, entre 1 y 5,\n  comentario TEXTO,\n  ÚNICA la pareja (producto_id, cliente_id)\n)', pre: true },
      { level: 'Ayuda técnica', text: '`estrellas INTEGER NOT NULL CHECK (estrellas BETWEEN 1 AND 5), comentario TEXT, UNIQUE (producto_id, cliente_id)`' },
    ],
    solution: { code: 'CREATE TABLE valoraciones (\n  id          INTEGER PRIMARY KEY,\n  producto_id INTEGER NOT NULL REFERENCES productos(id),\n  cliente_id  INTEGER NOT NULL REFERENCES clientes(id),\n  estrellas   INTEGER NOT NULL CHECK (estrellas BETWEEN 1 AND 5),\n  comentario  TEXT,\n  UNIQUE (producto_id, cliente_id)\n);', explanation: 'Las claves ajenas impiden valorar productos o clientes que no existen, el CHECK limita las estrellas y el UNIQUE de dos columnas deja una valoración por pareja.' },
    reference: ['CREATE TABLE valoraciones (id INTEGER PRIMARY KEY AUTOINCREMENT, producto_id INTEGER NOT NULL, cliente_id INTEGER NOT NULL, estrellas INTEGER NOT NULL CHECK (estrellas >= 1 AND estrellas <= 5), comentario TEXT, FOREIGN KEY (producto_id) REFERENCES productos(id), FOREIGN KEY (cliente_id) REFERENCES clientes(id), UNIQUE (producto_id, cliente_id));'],
    wrongs: [
      { code: 'CREATE TABLE valoraciones (id INTEGER PRIMARY KEY, producto_id INTEGER NOT NULL REFERENCES productos(id), cliente_id INTEGER NOT NULL REFERENCES clientes(id), estrellas INTEGER NOT NULL CHECK (estrellas BETWEEN 1 AND 5), comentario TEXT);', category: 'logica' },
      { code: 'CREATE TABLE valoraciones (id INTEGER PRIMARY KEY, producto_id INTEGER NOT NULL REFERENCES productos(id), cliente_id INTEGER NOT NULL REFERENCES clientes(id), estrellas INTEGER NOT NULL, comentario TEXT, UNIQUE (producto_id, cliente_id));', category: 'logica' },
    ],
  },
  'sql-amp-inscripciones-fix': {
    id: 'sql-amp-inscripciones-fix', type: 'code', variant: 'fix', kindLabel: 'Corrige el error', topic: 'Restricciones',
    title: 'Inscripciones a las rutas', difficulty: 3, xp: 30, concepts: ['sql-restricciones'], pagina: 'motos',
    statement: 'Las socias se inscriben a las rutas con **1 o 2 plazas** (piloto y, si quiere, acompañante), y cada socia **solo puede inscribirse una vez a cada ruta**. Esta tabla deja pasar inscripciones con 0 o 3 plazas y repetidas. **Hay dos errores**: corrígelos.',
    starter: 'CREATE TABLE inscripciones (\n  id       INTEGER PRIMARY KEY,\n  socia_id INTEGER NOT NULL REFERENCES socias(id),\n  ruta_id  INTEGER NOT NULL REFERENCES rutas(id),\n  plazas   INTEGER NOT NULL DEFAULT 1 CHECK (plazas > 0 OR plazas < 3)\n);',
    spec: {
      solucion: 'CREATE TABLE inscripciones (id INTEGER PRIMARY KEY, socia_id INTEGER NOT NULL REFERENCES socias(id), ruta_id INTEGER NOT NULL REFERENCES rutas(id), plazas INTEGER NOT NULL DEFAULT 1 CHECK (plazas BETWEEN 1 AND 2), UNIQUE (socia_id, ruta_id));',
      despues: "INSERT OR IGNORE INTO inscripciones (socia_id, ruta_id, plazas) VALUES (1, 1, 1);\nINSERT OR IGNORE INTO inscripciones (socia_id, ruta_id, plazas) VALUES (2, 1, 2);\nINSERT OR IGNORE INTO inscripciones (socia_id, ruta_id) VALUES (3, 2);\nINSERT OR IGNORE INTO inscripciones (socia_id, ruta_id, plazas) VALUES (4, 1, 3);\nINSERT OR IGNORE INTO inscripciones (socia_id, ruta_id, plazas) VALUES (5, 1, 0);\nINSERT OR IGNORE INTO inscripciones (socia_id, ruta_id, plazas) VALUES (6, 3, -1);\nINSERT OR IGNORE INTO inscripciones (socia_id, ruta_id, plazas) VALUES (1, 1, 2);\nSELECT socia_id, ruta_id, plazas FROM inscripciones ORDER BY socia_id, ruta_id;",
      misconceptions: [
        { sql: 'CREATE TABLE inscripciones (id INTEGER PRIMARY KEY, socia_id INTEGER NOT NULL REFERENCES socias(id), ruta_id INTEGER NOT NULL REFERENCES rutas(id), plazas INTEGER NOT NULL DEFAULT 1 CHECK (plazas BETWEEN 1 AND 2));', title: 'Las plazas ya están bien, pero se repiten inscripciones', msg: 'Falta el segundo error: que una socia no se inscriba dos veces a la misma ruta. Es una regla de dos columnas: `UNIQUE (socia_id, ruta_id)` al final.', category: 'logica' },
        { sql: 'CREATE TABLE inscripciones (id INTEGER PRIMARY KEY, socia_id INTEGER NOT NULL REFERENCES socias(id), ruta_id INTEGER NOT NULL REFERENCES rutas(id), plazas INTEGER NOT NULL DEFAULT 1 CHECK (plazas > 0 OR plazas < 3), UNIQUE (socia_id, ruta_id));', title: 'El CHECK sigue dejando pasar cualquier número', msg: 'Con OR basta con que se cumpla una de las dos: 3 es mayor que 0, así que pasa. Tienen que cumplirse las dos: AND (o BETWEEN 1 AND 2).', category: 'logica' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Un error está en el CHECK y el otro es una regla que falta.' },
      { level: 'Razonamiento', text: '¿Hay algún número que no sea mayor que 0 o menor que 3? Con OR, todos pasan. Y para «una vez por socia y ruta» hace falta una regla de dos columnas.' },
      { level: 'Pseudocódigo', text: 'plazas … CHECK (plazas entre 1 y 2),\nÚNICA la pareja (socia_id, ruta_id)', pre: true },
      { level: 'Ayuda técnica', text: '`CHECK (plazas BETWEEN 1 AND 2)` y, al final, `, UNIQUE (socia_id, ruta_id)`.' },
    ],
    solution: { code: 'CREATE TABLE inscripciones (\n  id       INTEGER PRIMARY KEY,\n  socia_id INTEGER NOT NULL REFERENCES socias(id),\n  ruta_id  INTEGER NOT NULL REFERENCES rutas(id),\n  plazas   INTEGER NOT NULL DEFAULT 1 CHECK (plazas BETWEEN 1 AND 2),\n  UNIQUE (socia_id, ruta_id)\n);', explanation: 'El CHECK con OR era siempre verdadero; con BETWEEN (o AND) solo pasan 1 y 2. El UNIQUE de dos columnas impide la misma socia en la misma ruta.' },
    reference: ['CREATE TABLE inscripciones (id INTEGER PRIMARY KEY, socia_id INTEGER NOT NULL REFERENCES socias(id), ruta_id INTEGER NOT NULL REFERENCES rutas(id), plazas INTEGER NOT NULL DEFAULT 1 CHECK (plazas > 0 AND plazas < 3), UNIQUE (socia_id, ruta_id));'],
    wrongs: [{ code: 'CREATE TABLE inscripciones (id INTEGER PRIMARY KEY, socia_id INTEGER NOT NULL REFERENCES socias(id), ruta_id INTEGER NOT NULL REFERENCES rutas(id), plazas INTEGER NOT NULL DEFAULT 1 CHECK (plazas BETWEEN 1 AND 2));', category: 'logica' }],
  },

  // ---------- A2.3
  'sql-amp-alter-complete': {
    id: 'sql-amp-alter-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: 'ALTER TABLE',
    title: 'Retocar las tablas del club', difficulty: 2, xp: 20, concepts: ['sql-alter'], pagina: 'motos',
    statement: 'Completa las dos sentencias: la primera **añade** a `socias` la columna `telefono` (texto); la segunda **cambia el nombre** de la columna `km` de `rutas` a `kilometros`.',
    starter: 'ALTER TABLE socias ___ telefono TEXT;\nALTER TABLE rutas ___ km ___ kilometros;',
    spec: { blanks: true, solucion: 'ALTER TABLE socias ADD COLUMN telefono TEXT; ALTER TABLE rutas RENAME COLUMN km TO kilometros;', despues: "SELECT m.name AS tabla, p.name AS columna FROM sqlite_master m JOIN pragma_table_info(m.name) p WHERE m.type = 'table' AND m.name IN ('socias', 'rutas') ORDER BY m.name, p.cid;" },
    hints: [
      { level: 'Orientación', text: 'Para añadir una columna y para renombrarla, ALTER TABLE usa dos palabras cada vez.' },
      { level: 'Razonamiento', text: 'Añadir: ADD COLUMN. Renombrar una columna: RENAME COLUMN viejo TO nuevo.' },
      { level: 'Pseudocódigo', text: 'CAMBIAR socias: AÑADIR COLUMNA telefono\nCAMBIAR rutas: RENOMBRAR COLUMNA km A kilometros', pre: true },
      { level: 'Ayuda técnica', text: '`ADD COLUMN`, `RENAME COLUMN` y `TO`.' },
    ],
    solution: { code: 'ALTER TABLE socias ADD COLUMN telefono TEXT;\nALTER TABLE rutas RENAME COLUMN km TO kilometros;', explanation: 'La columna nueva queda al final (con NULL en las socias que ya había) y km pasa a llamarse kilometros sin perder los datos.' },
    wrongs: [{ code: 'ALTER TABLE socias ADD COLUMN tlf TEXT; ALTER TABLE rutas RENAME COLUMN km TO kilometros;', category: 'logica' }],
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
    explain: ['DROP TABLE primero borra las filas de socias.', 'Hay motos y salidas que apuntan a ellas: FOREIGN KEY constraint failed.', 'Habría que borrar (o cambiar) antes lo que depende de socias.'],
  },
  'sql-amp-descatalogado-build': {
    id: 'sql-amp-descatalogado-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'ALTER TABLE',
    title: 'Productos descatalogados', difficulty: 2, xp: 25, concepts: ['sql-alter', 'sql-update-delete'], pagina: 'tienda',
    statement: 'Añade a `productos` la columna `descatalogado`: entera, **obligatoria** y con **0 por defecto**. Después, marca con un **1** los productos que no tienen stock.',
    starter: '-- 1) La columna nueva\n\n-- 2) Marcar los productos sin stock\n',
    spec: {
      solucion: 'ALTER TABLE productos ADD COLUMN descatalogado INTEGER NOT NULL DEFAULT 0; UPDATE productos SET descatalogado = 1 WHERE stock = 0;',
      despues: "INSERT OR IGNORE INTO productos (nombre, categoria, precio, descatalogado) VALUES ('Prueba con NULL', 'Hogar', 1, NULL);\nINSERT INTO productos (nombre, categoria, precio) VALUES ('Prueba sin valor', 'Hogar', 1);\nSELECT nombre, descatalogado FROM productos ORDER BY id;",
      variantes: [OTROS_DATOS.tienda],
      misconceptions: [{ sql: 'ALTER TABLE productos ADD COLUMN descatalogado INTEGER DEFAULT 0; UPDATE productos SET descatalogado = 1 WHERE stock = 0;', title: 'La columna admite NULL', msg: 'Tiene que ser obligatoria: `INTEGER NOT NULL DEFAULT 0`.', category: 'logica' }],
    },
    hints: [
      { level: 'Orientación', text: 'Dos sentencias: un ALTER TABLE … ADD COLUMN y un UPDATE.' },
      { level: 'Razonamiento', text: 'Obligatoria es NOT NULL, y una columna nueva NOT NULL necesita DEFAULT. Luego, UPDATE con WHERE stock = 0.' },
      { level: 'Pseudocódigo', text: 'CAMBIAR productos: AÑADIR COLUMNA descatalogado ENTERO NO NULO POR DEFECTO 0\nACTUALIZAR productos PONER descatalogado = 1 DONDE stock = 0', pre: true },
      { level: 'Ayuda técnica', text: '`ALTER TABLE productos ADD COLUMN descatalogado INTEGER NOT NULL DEFAULT 0;`' },
    ],
    solution: { code: 'ALTER TABLE productos\nADD COLUMN descatalogado INTEGER NOT NULL DEFAULT 0;\n\nUPDATE productos\nSET descatalogado = 1\nWHERE stock = 0;', explanation: 'El DEFAULT da 0 a todos los productos que ya existían (y a los nuevos); después, el UPDATE marca los agotados.' },
    wrongs: [
      { code: 'ALTER TABLE productos ADD COLUMN descatalogado INTEGER DEFAULT 0; UPDATE productos SET descatalogado = 1 WHERE stock = 0;', category: 'logica' },
      { code: 'ALTER TABLE productos ADD COLUMN descatalogado INTEGER NOT NULL DEFAULT 0;', category: 'logica' },
    ],
  },

  // ---------- Reto de la Ampliación A2
  'sql-reto-revisiones': {
    id: 'sql-reto-revisiones', type: 'code', variant: 'build', kindLabel: 'Reto de ampliación', topic: 'Reto',
    title: 'El cuaderno del taller', difficulty: 3, xp: 60, concepts: ['sql-create', 'sql-restricciones', 'sql-claves'], pagina: 'motos',
    statement: "El club quiere apuntar las revisiones de cada moto. Crea la tabla `revisiones`:\n\n- `id`: entero, clave primaria\n- `moto_id`: obligatorio, apunta a `motos(id)`; **si se borra la moto, se borran sus revisiones**\n- `fecha`: texto, obligatorio\n- `km`: entero, obligatorio, **no negativo**\n- `tipo`: texto, obligatorio, **solo** `'aceite'`, `'ruedas'` o `'general'`\n- `coste`: número con decimales, obligatorio, **0 por defecto** y **no negativo**\n\nLa comprobación probará tu tabla con revisiones buenas y malas, y borrando una moto.",
    starter: 'CREATE TABLE revisiones (\n  \n);',
    spec: {
      solucion: "CREATE TABLE revisiones (id INTEGER PRIMARY KEY, moto_id INTEGER NOT NULL REFERENCES motos(id) ON DELETE CASCADE, fecha TEXT NOT NULL, km INTEGER NOT NULL CHECK (km >= 0), tipo TEXT NOT NULL CHECK (tipo IN ('aceite', 'ruedas', 'general')), coste REAL NOT NULL DEFAULT 0 CHECK (coste >= 0));",
      despues: "INSERT OR IGNORE INTO revisiones (moto_id, fecha, km, tipo) VALUES (1, '2025-11-02', 12000, 'aceite');\nINSERT OR IGNORE INTO revisiones (moto_id, fecha, km, tipo, coste) VALUES (9, '2025-11-10', 8000, 'general', 120);\nINSERT OR IGNORE INTO revisiones (moto_id, fecha, km, tipo, coste) VALUES (3, NULL, 100, 'general', 10);\nINSERT OR IGNORE INTO revisiones (moto_id, fecha, km, tipo, coste) VALUES (3, '2025-11-12', -5, 'general', 10);\nINSERT OR IGNORE INTO revisiones (moto_id, fecha, km, tipo, coste) VALUES (3, '2025-11-12', NULL, 'general', 10);\nINSERT OR IGNORE INTO revisiones (moto_id, fecha, km, tipo, coste) VALUES (3, '2025-11-12', 5000, 'pintura', 10);\nINSERT OR IGNORE INTO revisiones (moto_id, fecha, km, tipo, coste) VALUES (3, '2025-11-12', 5000, NULL, 10);\nINSERT OR IGNORE INTO revisiones (moto_id, fecha, km, tipo, coste) VALUES (3, '2025-11-12', 5000, 'aceite', -1);\nINSERT OR IGNORE INTO revisiones (moto_id, fecha, km, tipo, coste) VALUES (3, '2025-11-12', 5000, 'aceite', NULL);\nINSERT OR IGNORE INTO revisiones (moto_id, fecha, km, tipo, coste) VALUES (NULL, '2025-11-12', 5000, 'aceite', 10);\nINSERT OR IGNORE INTO revisiones (moto_id, fecha, km, tipo, coste) VALUES (4, '2025-11-15', 20000, 'ruedas', 180.5);\nDELETE FROM motos WHERE id = 9;\nSELECT moto_id, fecha, km, tipo, coste FROM revisiones ORDER BY moto_id;",
      variantes: [OTROS_DATOS.motos],
      must: [
        { re: 'references\\s+motos\\s*\\(\\s*id\\s*\\)', flags: 'i', antes: true, msg: 'moto_id tiene que apuntar a la tabla motos: `REFERENCES motos(id)`.', title: 'Falta la clave ajena a motos', category: 'comprension' },
        { re: 'on\\s+delete\\s+cascade', flags: 'i', antes: true, msg: 'Si se borra la moto, sus revisiones tienen que borrarse con ella: añade `ON DELETE CASCADE` a la clave ajena.', title: 'Falta qué pasa al borrar la moto', category: 'comprension' },
      ],
      misconceptions: [
        { sql: "CREATE TABLE revisiones (id INTEGER PRIMARY KEY, moto_id INTEGER NOT NULL REFERENCES motos(id) ON DELETE CASCADE, fecha TEXT NOT NULL, km INTEGER NOT NULL CHECK (km >= 0), tipo TEXT NOT NULL, coste REAL NOT NULL DEFAULT 0 CHECK (coste >= 0));", title: 'Se cuelan tipos que no existen', msg: "El tipo solo puede ser uno de tres: `CHECK (tipo IN ('aceite', 'ruedas', 'general'))`.", category: 'logica' },
        { sql: "CREATE TABLE revisiones (id INTEGER PRIMARY KEY, moto_id INTEGER NOT NULL REFERENCES motos(id) ON DELETE CASCADE, fecha TEXT NOT NULL, km INTEGER NOT NULL CHECK (km >= 0), tipo TEXT NOT NULL CHECK (tipo IN ('aceite', 'ruedas', 'general')), coste REAL NOT NULL CHECK (coste >= 0));", title: 'Falta el valor por defecto del coste', msg: 'Una revisión sin coste tiene que entrar con 0: `coste REAL NOT NULL DEFAULT 0 …`.', category: 'logica' },
        { sql: "CREATE TABLE revisiones (id INTEGER PRIMARY KEY, moto_id INTEGER REFERENCES motos(id) ON DELETE CASCADE, fecha TEXT NOT NULL, km INTEGER NOT NULL CHECK (km >= 0), tipo TEXT NOT NULL CHECK (tipo IN ('aceite', 'ruedas', 'general')), coste REAL NOT NULL DEFAULT 0 CHECK (coste >= 0));", title: 'Entran revisiones sin moto', msg: 'Una clave ajena admite NULL: para que la moto sea obligatoria, añade NOT NULL a moto_id.', category: 'logica' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Ve columna por columna: tipo, NOT NULL si es obligatoria y, después, DEFAULT, CHECK o REFERENCES según lo que pida.' },
      { level: 'Razonamiento', text: "La clave ajena con borrado en cascada: `REFERENCES motos(id) ON DELETE CASCADE`. Solo tres valores: `CHECK (tipo IN ('aceite', 'ruedas', 'general'))`. Una columna puede llevar a la vez NOT NULL, DEFAULT y CHECK." },
      { level: 'Pseudocódigo', text: "id ENTERO CLAVE PRIMARIA\nmoto_id ENTERO NO NULO → motos(id), borrar en cascada\nfecha TEXTO NO NULO\nkm ENTERO NO NULO, km ≥ 0\ntipo TEXTO NO NULO, uno de ('aceite', 'ruedas', 'general')\ncoste REAL NO NULO, por defecto 0, coste ≥ 0", pre: true },
      { level: 'Ayuda técnica', text: "`moto_id INTEGER NOT NULL REFERENCES motos(id) ON DELETE CASCADE`, `tipo TEXT NOT NULL CHECK (tipo IN ('aceite', 'ruedas', 'general'))`, `coste REAL NOT NULL DEFAULT 0 CHECK (coste >= 0)`" },
    ],
    solution: { code: "CREATE TABLE revisiones (\n  id      INTEGER PRIMARY KEY,\n  moto_id INTEGER NOT NULL REFERENCES motos(id) ON DELETE CASCADE,\n  fecha   TEXT NOT NULL,\n  km      INTEGER NOT NULL CHECK (km >= 0),\n  tipo    TEXT NOT NULL CHECK (tipo IN ('aceite', 'ruedas', 'general')),\n  coste   REAL NOT NULL DEFAULT 0 CHECK (coste >= 0)\n);", explanation: 'Cada regla del enunciado es una restricción: así la base de datos no deja guardar una revisión imposible, ni aunque la aplicación tenga un fallo.' },
    reference: ["CREATE TABLE revisiones (id INTEGER PRIMARY KEY AUTOINCREMENT, moto_id INTEGER NOT NULL, fecha TEXT NOT NULL, km INTEGER NOT NULL CHECK (km >= 0), tipo TEXT NOT NULL CHECK (tipo = 'aceite' OR tipo = 'ruedas' OR tipo = 'general'), coste REAL NOT NULL DEFAULT 0 CHECK (coste >= 0), FOREIGN KEY (moto_id) REFERENCES motos(id) ON DELETE CASCADE);"],
    wrongs: [
      { code: "CREATE TABLE revisiones (id INTEGER PRIMARY KEY, moto_id INTEGER NOT NULL REFERENCES motos(id) ON DELETE CASCADE, fecha TEXT NOT NULL, km INTEGER NOT NULL CHECK (km >= 0), tipo TEXT NOT NULL, coste REAL NOT NULL DEFAULT 0 CHECK (coste >= 0));", category: 'logica' },
      { code: "CREATE TABLE revisiones (id INTEGER PRIMARY KEY, moto_id INTEGER NOT NULL REFERENCES motos(id), fecha TEXT NOT NULL, km INTEGER NOT NULL CHECK (km >= 0), tipo TEXT NOT NULL CHECK (tipo IN ('aceite', 'ruedas', 'general')), coste REAL NOT NULL DEFAULT 0 CHECK (coste >= 0));", category: 'comprension' },
    ],
  },
});

export const REVIEW_X2 = [
  { id: 'sql-r-amp-tipo-fecha', concept: 'sql-create', mode: 'choice', question: '¿Cómo se guardan las fechas en SQLite?', options: [{ text: "Como texto 'AAAA-MM-DD'", correct: true }, { text: 'Con un tipo DATE propio' }, { text: 'Como número de días' }], explain: 'Con ese formato se ordenan y comparan bien, y las funciones date() y strftime() las entienden.' },
  { id: 'sql-r-amp-unique-doble', concept: 'sql-restricciones', mode: 'choice', question: 'Para que la misma pareja (a, b) no se repita…', options: [{ text: 'UNIQUE (a, b) al final de la tabla', correct: true }, { text: 'UNIQUE en a y UNIQUE en b' }, { text: 'CHECK (a <> b)' }], explain: 'UNIQUE en cada columna impediría repetir a o b por separado.' },
  { id: 'sql-r-amp-cascade', concept: 'sql-claves', mode: 'text', question: '¿Qué se escribe en la clave ajena para que, al borrar la fila a la que apunta, se borren también las que dependen de ella? (la palabra que va después de ON DELETE)', answer: 'CASCADE', explain: 'ON DELETE CASCADE. Con ON DELETE SET NULL se quedarían con NULL.' },
  { id: 'sql-r-amp-notnull-default', concept: 'sql-alter', mode: 'choice', question: 'Al añadir con ALTER TABLE una columna NOT NULL a una tabla con filas…', options: [{ text: 'hace falta un DEFAULT', correct: true }, { text: 'las filas viejas quedan con NULL' }, { text: 'no se puede de ninguna forma' }], explain: 'Las filas que ya existen necesitan un valor: el DEFAULT.' },
  { id: 'sql-r-amp-drop', concept: 'sql-alter', mode: 'choice', question: '`DROP TABLE clientes;`…', options: [{ text: 'borra la tabla entera, estructura y filas', correct: true }, { text: 'vacía la tabla y la deja' }, { text: 'solo borra la estructura' }], explain: 'Para vaciarla y dejarla: DELETE FROM clientes;' },
];
