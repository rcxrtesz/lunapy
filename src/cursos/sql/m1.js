// SQL · Consultas · Módulo 1 · Bases de datos y SELECT.
// W3Schools: SQL Intro · Syntax · SELECT · SELECT DISTINCT · Aliases · Comments · Operators (aritméticos).
// Requisito: ninguno.
import { conBase, OTROS_DATOS } from './comun.js';

export const CONCEPTS_M1 = {
  'sql-tablas': { name: 'Bases de datos, tablas, filas y columnas', short: 'Tablas' },
  'sql-select': { name: 'Consultar con SELECT … FROM', short: 'SELECT' },
  'sql-columnas': { name: 'Elegir columnas y comentar', short: 'Columnas' },
  'sql-expresiones': { name: 'Cálculos y alias con AS', short: 'Alias' },
  'sql-distinct': { name: 'Quitar repetidos con DISTINCT', short: 'DISTINCT' },
};

// ===================================================================== 1.1
const L_QUE_ES = {
  id: 'sql-que-es', moduleId: 'sql-m1', code: '1.1', title: 'Qué es una base de datos y SQL', minutes: 20, bonusXp: 20,
  teaser: 'Casi todas las apps guardan sus datos en una base de datos: tus pedidos, tus mensajes, tu progreso en Moonix. Con SQL le haces preguntas a esos datos.',
  celebration: 'Ya sabes qué es una tabla, qué son sus filas y columnas, y has hecho tus primeras consultas con SELECT.',
  objectives: ['Explicar qué es una base de datos relacional', 'Distinguir tabla, fila, columna y clave primaria', 'Consultar una tabla entera con SELECT * FROM', 'Leer un error de SQL y encontrar qué está mal escrito'],
  prerequisites: ['Ninguno'],
  steps: [
    {
      id: 'tablas', title: 'Datos ordenados en tablas', concepts: ['sql-tablas'],
      blocks: [
        { type: 'p', text: 'Una **base de datos** guarda información de forma ordenada para poder consultarla rápido. Las más usadas son **relacionales**: guardan los datos en **tablas**, como hojas de cálculo con reglas.' },
        { type: 'p', text: 'En este curso trabajarás con tres bases de datos de ejemplo. La primera es la de una **tienda online**. Despliega sus tablas y mira qué columnas tiene cada una:' },
        { type: 'code', run: true, code: 'SELECT * FROM clientes;', pagina: 'tienda' },
        {
          type: 'five', items: {
            Tabla: 'Un conjunto de datos del mismo tipo: `clientes`, `productos`, `pedidos`…',
            Fila: 'Un elemento concreto: **un** cliente, **un** producto. También se llama **registro**.',
            Columna: 'Un dato que tienen todas las filas: `nombre`, `ciudad`, `email`… También se llama **campo**.',
            'Clave primaria': 'Una columna (casi siempre `id`) que identifica cada fila sin repetirse nunca. Así, dos clientes que se llamen igual siguen siendo distintos.',
          },
        },
        {
          type: 'check', id: 'sql-q-columnas', concept: 'sql-tablas', mode: 'text',
          question: 'Ejecuta la consulta de arriba. ¿Cuántas **columnas** tiene la tabla `clientes`?', answer: '5',
          explain: '`id`, `nombre`, `ciudad`, `email` y `fecha_alta`: cinco columnas. Cada uno de los 10 clientes es una fila.',
        },
        {
          type: 'check', id: 'sql-q-clave', concept: 'sql-tablas', mode: 'choice',
          question: '¿Para qué sirve la **clave primaria** (`id`)?',
          options: [
            { text: 'Para identificar cada fila sin confusión, aunque otras columnas se repitan', correct: true },
            { text: 'Para ordenar la tabla alfabéticamente', why: 'Ordenar es cosa de la consulta (lo verás con ORDER BY). La clave identifica.' },
            { text: 'Para proteger la tabla con una contraseña', why: 'No tiene nada que ver con la seguridad: es un identificador.' },
          ],
        },
      ],
    },
    {
      id: 'sql', title: 'SQL: pedir, no programar', concepts: ['sql-select'],
      blocks: [
        { type: 'p', text: '**SQL** (*Structured Query Language*) es el lenguaje para hablar con las bases de datos relacionales. Es **declarativo**: describes **qué** datos quieres y la base de datos decide **cómo** buscarlos.' },
        { type: 'p', text: 'La consulta más sencilla pide **todas las columnas** (`*`) de una tabla. Cambia `clientes` por `productos` o `pedidos` y ejecuta:' },
        { type: 'code', run: true, code: 'SELECT * FROM productos;', pagina: 'tienda' },
        {
          type: 'five', items: {
            SELECT: '**Qué** columnas quieres. El asterisco `*` significa «todas».',
            FROM: '**De qué** tabla salen los datos.',
            ';': 'Marca el final de la sentencia. Con una sola consulta no es obligatorio, pero es buena costumbre.',
          },
        },
        { type: 'callout', tone: 'info', title: 'MariaDB, MySQL, PostgreSQL…', text: 'Hay muchas bases de datos (MariaDB, MySQL, PostgreSQL, SQLite, SQL Server, Oracle…) y todas hablan SQL. El núcleo es el mismo; cambian algunos detalles. Este curso usa **MariaDB**, la versión libre de MySQL: es la que encontrarás en la mayoría de hostings y servidores web, y casi todo lo que aprendas aquí funciona igual en MySQL.' },
        {
          type: 'check', id: 'sql-q-asterisco', concept: 'sql-select', mode: 'choice',
          question: 'En `SELECT * FROM pedidos;`, ¿qué significa el asterisco?',
          options: [
            { text: 'Todas las columnas de la tabla', correct: true },
            { text: 'Multiplicar', why: 'Detrás de SELECT y sin nada a los lados, `*` significa «todas las columnas». Para multiplicar necesitarías dos números.' },
            { text: 'Todas las tablas de la base de datos', why: 'La tabla la dice FROM: aquí, solo `pedidos`.' },
          ],
        },
      ],
    },
    {
      id: 'errores', title: 'Cuando algo está mal escrito', concepts: ['sql-select'],
      blocks: [
        { type: 'p', text: 'Si la base de datos no entiende la consulta, responde con un **error** y no devuelve nada. Moonix te explica qué significa. Ejecuta esta consulta, lee el error y corrígela:' },
        { type: 'code', run: true, code: 'SELECT * FROM cliente;', pagina: 'tienda', error: true },
        { type: 'p', text: 'La tabla se llama `clientes`, en plural. Los nombres tienen que coincidir **exactamente** : en un servidor Linux (lo normal en un hosting), para MariaDB `Clientes` y `clientes` son tablas distintas.' },
        {
          type: 'check', id: 'sql-q-error', concept: 'sql-select', mode: 'choice',
          question: '¿Qué pasa al ejecutar `SELECT * FROM productos;` si la base de datos no tiene ninguna tabla `productos`?',
          options: [
            { text: 'Da un error y no devuelve nada', correct: true },
            { text: 'Devuelve una tabla vacía', why: 'Una tabla vacía significaría que la tabla existe pero no tiene filas. Si no existe, es un error.' },
            { text: 'Crea la tabla automáticamente', why: 'Consultar nunca crea nada. Para crear tablas hay otra sentencia (CREATE TABLE).' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'sql-hola-predict' },
    { id: 'a2', activity: 'sql-hola-fix' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Una base de datos relacional guarda los datos en **tablas** con **filas** (registros) y **columnas** (campos).',
    'La **clave primaria** identifica cada fila sin repetirse.',
    '`SELECT * FROM tabla;` devuelve todas las columnas y filas de una tabla.',
    'SQL es declarativo: dices qué quieres, no cómo buscarlo.',
    'Un error significa que la base de datos no ha entendido la consulta: lee qué palabra le extraña.',
  ],
};

// ===================================================================== 1.2
const L_COLUMNAS = {
  id: 'sql-columnas', moduleId: 'sql-m1', code: '1.2', title: 'Elegir columnas', minutes: 20, bonusXp: 20,
  teaser: 'Casi nunca quieres todas las columnas: solo las que responden a tu pregunta, en el orden que te viene bien.',
  celebration: 'Ya eliges qué columnas ver y en qué orden, y sabes comentar tus consultas.',
  objectives: ['Elegir columnas concretas separándolas con comas', 'Decidir el orden de las columnas del resultado', 'Escribir comentarios en SQL', 'Saber qué distingue SQL entre mayúsculas y minúsculas'],
  prerequisites: ['Lección 1.1'],
  steps: [
    {
      id: 'lista', title: 'Una lista de columnas', concepts: ['sql-columnas'],
      blocks: [
        { type: 'p', text: 'En lugar del asterisco, escribe detrás de SELECT las columnas que quieres, **separadas por comas**. El resultado las muestra **en el orden en que las escribes**:' },
        { type: 'code', run: true, code: 'SELECT nombre, ciudad FROM clientes;', pagina: 'tienda' },
        { type: 'code', run: true, code: 'SELECT ciudad, nombre, id FROM clientes;', pagina: 'tienda' },
        { type: 'callout', tone: 'warn', title: 'La coma de más', text: 'Después de la **última** columna no va coma. `SELECT nombre, ciudad, FROM clientes` da error: MariaDB espera otra columna y se encuentra FROM.' },
        {
          type: 'check', id: 'sql-q-cuantas', concept: 'sql-columnas', mode: 'text',
          question: '¿Cuántas columnas devuelve esta consulta?', code: 'SELECT nombre, precio, stock FROM productos;', answer: '3',
          explain: 'Tres columnas (nombre, precio y stock) y tantas filas como productos haya: 12.',
        },
        {
          type: 'check', id: 'sql-q-coma', concept: 'sql-columnas', mode: 'choice',
          question: '¿Cuál de estas consultas da **error**?',
          options: [
            { text: '`SELECT nombre, categoria, FROM productos;`', correct: true },
            { text: '`SELECT categoria, nombre FROM productos;`', why: 'Las columnas pueden ir en cualquier orden.' },
            { text: '`select nombre from productos;`', why: 'Las palabras clave funcionan igual en minúsculas.' },
          ],
        },
      ],
    },
    {
      id: 'estilo', title: 'Mayúsculas, saltos de línea y comentarios', concepts: ['sql-columnas'],
      blocks: [
        { type: 'p', text: 'A SQL le dan igual las mayúsculas en las palabras clave (`SELECT`, `select`) y en los nombres de columnas. Los nombres de **tablas**, en cambio, escríbelos siempre igual: en un servidor Linux, MariaDB sí los distingue. Por costumbre, las palabras clave se escriben en **MAYÚSCULAS** y los nombres en minúsculas, para leer la consulta de un vistazo.' },
        { type: 'p', text: 'También puedes partir una consulta en varias líneas, y dejar **comentarios**: `--` comenta hasta el final de la línea, y `/* … */` puede ocupar varias.' },
        { type: 'code', run: true, code: '-- Clientes y su fecha de alta\nSELECT nombre,\n       fecha_alta   /* formato AAAA-MM-DD */\nFROM clientes;', pagina: 'tienda' },
        { type: 'p', text: 'Puedes escribir varias consultas seguidas, terminadas con `;`. Moonix te enseña el resultado de cada una:' },
        { type: 'code', run: true, code: 'SELECT nombre FROM productos;\nSELECT nombre FROM clientes;', pagina: 'tienda' },
        {
          type: 'more', summary: 'Nombres con espacios o raros', items: [
            'Si una tabla o columna tuviera espacios o tildes raras, se escribe entre comillas dobles: `"fecha de alta"`.',
            'Mejor evitarlo: los nombres en minúsculas y con `_` (`fecha_alta`) no dan problemas en ninguna base de datos.',
          ],
        },
        {
          type: 'check', id: 'sql-q-comentario', concept: 'sql-columnas', mode: 'choice',
          question: '¿Qué hace `-- SELECT * FROM pedidos;`?',
          options: [
            { text: 'Nada: es un comentario', correct: true },
            { text: 'Devuelve los pedidos', why: 'Los dos guiones convierten la línea en un comentario: no se ejecuta.' },
            { text: 'Borra la tabla pedidos', why: 'Un comentario nunca hace nada. Y para borrar haría falta otra sentencia.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'sql-col-complete' },
    { id: 'a2', activity: 'sql-col-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`SELECT col1, col2 FROM tabla;`: las columnas van separadas por comas, sin coma tras la última.',
    'El resultado muestra las columnas en el orden en que las escribes.',
    'Las palabras clave y las columnas no distinguen mayúsculas (los nombres de tabla, escríbelos siempre igual); por costumbre, palabras clave en MAYÚSCULAS.',
    'Comentarios: `-- hasta el final de la línea` y `/* de varias líneas */`.',
  ],
};

// ===================================================================== 1.3
const L_CALCULAR = {
  id: 'sql-calcular', moduleId: 'sql-m1', code: '1.3', title: 'Calcular, renombrar y quitar repetidos', minutes: 25, bonusXp: 25,
  teaser: 'Una consulta no solo copia columnas: puede calcular otras nuevas, ponerles un nombre claro y quitar las filas repetidas.',
  celebration: 'Ya calculas columnas nuevas, les pones nombre con AS, unes textos y quitas repetidos con DISTINCT.',
  objectives: ['Calcular columnas con + - * /', 'Poner nombre a una columna con AS', 'Unir textos con CONCAT', 'Quitar filas repetidas con DISTINCT'],
  prerequisites: ['Lección 1.2'],
  steps: [
    {
      id: 'calcular', title: 'Columnas calculadas', concepts: ['sql-expresiones'],
      blocks: [
        { type: 'p', text: 'Detrás de SELECT puedes poner **operaciones** con columnas: `+`, `-`, `*` y `/`. Se calculan para cada fila. Por ejemplo, el precio con el 21 % de IVA:' },
        { type: 'code', run: true, code: 'SELECT nombre, precio, precio * 1.21 FROM productos;', pagina: 'tienda' },
        { type: 'p', text: 'La columna calculada se llama como la operación: `precio * 1.21`. Para darle un nombre claro, usa **AS** (alias):' },
        { type: 'code', run: true, code: 'SELECT nombre, precio * 1.21 AS precio_con_iva FROM productos;', pagina: 'tienda' },
        { type: 'callout', tone: 'tip', title: 'Un alias no cambia la tabla', text: 'AS solo pone nombre a la columna **del resultado**. La tabla `productos` sigue igual. Si el alias lleva espacios, ponlo entre comillas: `AS \'Precio con IVA\'`.' },
        { type: 'callout', tone: 'info', title: 'Dividir', text: 'En MariaDB, `/` siempre da decimales: `7 / 2` da `3.5` (MariaDB lo muestra como `3.5000`). Si quieres la **división entera**, usa `DIV`: `7 DIV 2` da `3`. Y el resto de la división es `MOD`: `7 MOD 2` da `1`.' },
        {
          type: 'check', id: 'sql-q-alias', concept: 'sql-expresiones', mode: 'choice',
          question: '¿Qué hace `SELECT stock * 2 AS doble FROM productos;`?',
          options: [
            { text: 'Muestra una columna llamada doble con el stock multiplicado por 2', correct: true },
            { text: 'Duplica el stock guardado en la tabla', why: 'Una consulta SELECT nunca cambia los datos: solo calcula el resultado.' },
            { text: 'Crea una columna nueva llamada doble en la tabla productos', why: 'AS solo nombra la columna del resultado; la tabla no cambia.' },
          ],
        },
      ],
    },
    {
      id: 'unir', title: 'Unir textos con CONCAT', concepts: ['sql-expresiones'],
      blocks: [
        { type: 'p', text: 'Para pegar textos se usa la función **CONCAT**: le das las piezas separadas por comas y las une en orden. Los textos fijos van entre **comillas simples**:' },
        { type: 'code', run: true, code: "SELECT CONCAT(nombre, ' vive en ', ciudad) AS frase FROM clientes;", pagina: 'tienda' },
        { type: 'p', text: 'Mira la fila de Pablo Núñez: su ciudad está **vacía** (`NULL`), y al unir algo con `NULL` el resultado entero es `NULL`. Lo arreglarás en el módulo 4.' },
        { type: 'callout', tone: 'warn', title: '|| no une textos en MariaDB', text: 'En otros sitios verás `nombre || \' vive en \' || ciudad`. Eso funciona en SQLite, PostgreSQL u Oracle, pero en MariaDB y MySQL `||` significa **OR** (la condición «o»): no une nada. Usa siempre CONCAT.' },
        {
          type: 'more', summary: 'En otras bases de datos', items: [
            'SQLite, PostgreSQL y Oracle unen textos con `||` (y también entienden CONCAT).',
            'SQL Server permite además `nombre + \' vive en \' + ciudad`.',
          ],
        },
        {
          type: 'check', id: 'sql-q-comillas', concept: 'sql-expresiones', mode: 'choice',
          question: "¿Qué comillas usa SQL para los **textos** (como `' vive en '`)?",
          options: [
            { text: 'Simples: \'texto\'', correct: true },
            { text: 'Dobles: "texto"', why: 'MariaDB las acepta, pero en el SQL estándar (y en PostgreSQL, SQLite u Oracle) las dobles son para nombres de columnas: "ciudad" sería la columna. Con simples no hay dudas en ninguna base de datos.' },
            { text: 'Acentos graves (la tecla de al lado de la P)', why: 'Los acentos graves son para **nombres** de tablas y columnas (por ejemplo, uno con espacios). Un texto entre acentos graves se busca como columna.' },
          ],
        },
      ],
    },
    {
      id: 'distinct', title: 'Quitar repetidos con DISTINCT', concepts: ['sql-distinct'],
      blocks: [
        { type: 'p', text: '¿En qué ciudades tenemos clientes? Si pides la columna `ciudad`, Madrid sale tres veces. **DISTINCT** quita las filas repetidas:' },
        { type: 'code', run: true, code: 'SELECT ciudad FROM clientes;', pagina: 'tienda' },
        { type: 'code', run: true, code: 'SELECT DISTINCT ciudad FROM clientes;', pagina: 'tienda' },
        { type: 'p', text: 'Fíjate en que `NULL` (el cliente sin ciudad) también aparece, una vez. Con varias columnas, DISTINCT quita las filas en las que **todas** coinciden:' },
        { type: 'code', run: true, code: 'SELECT DISTINCT categoria, stock > 0 AS hay_stock FROM productos;', pagina: 'tienda' },
        {
          type: 'check', id: 'sql-q-distinct', concept: 'sql-distinct', mode: 'text',
          question: '¿Cuántas filas devuelve esta consulta?', code: 'SELECT DISTINCT categoria FROM productos;', answer: '4',
          explain: 'Electrónica, Papelería, Accesorios y Hogar: cuatro categorías distintas entre los 12 productos.',
        },
      ],
    },
    { id: 'a1', activity: 'sql-calc-predict' },
    { id: 'a2', activity: 'sql-calc-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Puedes calcular columnas: `precio * 1.21`. Se calcula para cada fila y la tabla no cambia.',
    '`AS nombre` pone nombre a una columna del resultado.',
    'Los textos van entre comillas simples y se unen con `CONCAT(a, b, …)`. Algo unido con NULL da NULL. En MariaDB, `||` es OR: no une textos.',
    '`SELECT DISTINCT` quita las filas repetidas (NULL cuenta como un valor más).',
    'Entero entre entero da entero: `7 / 2` es 3; `7 / 2.0` es 3.5.',
  ],
};

export const LESSONS_M1 = [L_QUE_ES, L_COLUMNAS, L_CALCULAR];

export const ACTIVITIES_M1 = conBase({
  // ---------- 1.1
  'sql-hola-predict': {
    id: 'sql-hola-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'Tablas',
    title: 'Los pedidos de la tienda', difficulty: 1, xp: 10, concepts: ['sql-tablas', 'sql-select'], pagina: 'tienda',
    prompt: 'Mira las tablas de la base de datos de la tienda. **¿Qué devuelve** esta consulta?',
    code: 'SELECT * FROM pedidos;',
    options: [
      { text: 'Una tabla de 4 columnas y 12 filas: todos los pedidos', correct: true },
      { text: 'Una tabla de 4 columnas y 10 filas: un pedido por cliente', concept: 'sql-tablas', why: 'Cada fila es un pedido, y un mismo cliente puede tener varios. La tabla tiene 12 pedidos.' },
      { text: 'Solo la columna id de cada pedido', concept: 'sql-select', why: 'El asterisco pide **todas** las columnas: id, cliente_id, fecha y estado.' },
      { text: 'Los pedidos junto con los productos de cada uno', concept: 'sql-tablas', why: 'Los productos de cada pedido están en otra tabla (lineas_pedido). Esta consulta solo mira `pedidos`.' },
    ],
    explain: ['`*` pide todas las columnas: id, cliente_id, fecha y estado.', 'Sin condiciones, salen todas las filas: los 12 pedidos.', 'Cada consulta solo mira las tablas que nombras en FROM.'],
  },
  'sql-hola-fix': {
    id: 'sql-hola-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: 'Tablas',
    title: 'La primera consulta', difficulty: 1, xp: 15, concepts: ['sql-select'], pagina: 'tienda',
    statement: 'Esta consulta debería mostrar **todos los datos de todos los productos**, pero tiene **dos** palabras mal escritas. Ejecútala, lee el error y corrígela.',
    starter: 'SELEC * FORM productos;',
    spec: { solucion: 'SELECT * FROM productos;', variantes: [OTROS_DATOS.tienda] },
    hints: [
      { level: 'Orientación', text: 'Ejecuta y fíjate en qué palabra dice MariaDB que no esperaba.' },
      { level: 'Razonamiento', text: 'Las dos palabras clave de la consulta más sencilla son las de «qué columnas» y «de qué tabla».' },
      { level: 'Pseudocódigo', text: 'SELECCIONA todas las columnas DE la tabla productos', pre: true },
      { level: 'Ayuda técnica', text: '`SELECT * FROM productos;`' },
    ],
    solution: { code: 'SELECT * FROM productos;', explanation: 'Las palabras clave son **SELECT** (qué columnas) y **FROM** (de qué tabla). Con una letra de menos o cambiada, MariaDB no las reconoce.' },
    reference: ['select * from productos'],
    wrongs: [{ code: 'SELECT * FROM producto;', category: 'ejecucion' }, { code: 'SELECT * FROM clientes;', category: 'logica' }],
  },

  // ---------- 1.2
  'sql-col-complete': {
    id: 'sql-col-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: 'Columnas',
    title: 'La lista de precios', difficulty: 1, xp: 15, concepts: ['sql-columnas'], pagina: 'tienda',
    statement: 'Completa la consulta para que muestre el **nombre** y el **precio** de cada producto, en ese orden.',
    starter: 'SELECT ___, ___ FROM productos;',
    spec: { blanks: true, solucion: 'SELECT nombre, precio FROM productos;', variantes: [OTROS_DATOS.tienda] },
    hints: [
      { level: 'Orientación', text: 'Despliega las tablas y busca cómo se llaman las columnas del nombre y del precio en `productos`.' },
      { level: 'Razonamiento', text: 'El orden de las columnas en el resultado es el orden en que las escribes.' },
      { level: 'Pseudocódigo', text: 'SELECT columna del nombre, columna del precio FROM productos', pre: true },
      { level: 'Ayuda técnica', text: '`SELECT nombre, precio FROM productos;`' },
    ],
    solution: { code: 'SELECT nombre, precio FROM productos;', explanation: 'Dos columnas separadas por una coma, en el orden pedido.' },
    wrongs: [{ code: 'SELECT precio, nombre FROM productos;', category: 'logica' }, { code: 'SELECT nombre, precio, FROM productos;', category: 'sintaxis' }],
  },
  'sql-col-build': {
    id: 'sql-col-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'Columnas',
    title: 'Contactos de los clientes', difficulty: 1, xp: 20, concepts: ['sql-columnas', 'sql-select'], pagina: 'tienda',
    statement: 'Para enviar un boletín, la tienda necesita el **nombre** y el **email** de todos sus clientes (en ese orden). Escribe la consulta.',
    starter: '-- Escribe aquí tu consulta\n',
    spec: { solucion: 'SELECT nombre, email FROM clientes;', variantes: [OTROS_DATOS.tienda] },
    hints: [
      { level: 'Orientación', text: '¿En qué tabla están los clientes? ¿Cómo se llaman las dos columnas que piden?' },
      { level: 'Razonamiento', text: 'Una consulta con dos columnas concretas, de una sola tabla, sin condiciones.' },
      { level: 'Pseudocódigo', text: 'SELECT nombre, email FROM la tabla de clientes', pre: true },
      { level: 'Ayuda técnica', text: '`SELECT nombre, email FROM clientes;`' },
    ],
    solution: { code: 'SELECT nombre, email FROM clientes;', explanation: 'Dos de las cinco columnas de `clientes`. Los clientes sin email salen igualmente, con NULL.' },
    wrongs: [{ code: 'SELECT * FROM clientes;', category: 'logica' }, { code: 'SELECT nombre, correo FROM clientes;', category: 'ejecucion' }],
  },

  // ---------- 1.3
  'sql-calc-predict': {
    id: 'sql-calc-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'DISTINCT',
    title: '¿Cuántas ciudades?', difficulty: 2, xp: 10, concepts: ['sql-distinct'], pagina: 'tienda',
    prompt: 'Hay 10 clientes: 3 de Madrid, 2 de Sevilla, 2 de Valencia, 1 de Bilbao, 1 de Zaragoza y 1 sin ciudad (NULL). **¿Cuántas filas** devuelve esta consulta?',
    code: 'SELECT DISTINCT ciudad FROM clientes;',
    options: [
      { text: '6', correct: true },
      { text: '5', concept: 'sql-distinct', why: 'El cliente sin ciudad también cuenta: DISTINCT trata NULL como un valor más y lo muestra una vez.' },
      { text: '10', concept: 'sql-distinct', why: 'Eso devolvería sin DISTINCT. DISTINCT quita las repetidas.' },
      { text: '1', concept: 'sql-distinct', why: 'DISTINCT no cuenta: deja una fila por cada valor distinto.' },
    ],
    explain: ['Una fila por cada ciudad distinta: Madrid, Sevilla, Valencia, Bilbao, Zaragoza…', '…y NULL, que también aparece una vez.', 'Total: 6 filas.'],
  },
  'sql-calc-build': {
    id: 'sql-calc-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'Alias',
    title: 'Rebajas del 10 %', difficulty: 2, xp: 20, concepts: ['sql-expresiones'], pagina: 'tienda',
    statement: 'Para preparar las rebajas, muestra el **nombre** de cada producto y su precio con un **10 % de descuento**, en una columna llamada `precio_rebajado`.',
    starter: '-- Escribe aquí tu consulta\n',
    spec: { solucion: 'SELECT nombre, precio * 0.9 AS precio_rebajado FROM productos;', nombres: true, variantes: [OTROS_DATOS.tienda] },
    hints: [
      { level: 'Orientación', text: 'Necesitas dos columnas: una que ya existe y otra calculada a partir del precio.' },
      { level: 'Razonamiento', text: 'Quitar un 10 % es quedarse con el 90 %: multiplicar por 0.9. Y la columna calculada necesita un nombre.' },
      { level: 'Pseudocódigo', text: 'SELECT nombre, precio por 0.9 con el nombre precio_rebajado FROM productos', pre: true },
      { level: 'Ayuda técnica', text: '`SELECT nombre, precio * 0.9 AS precio_rebajado FROM productos;`' },
    ],
    solution: { code: 'SELECT nombre, precio * 0.9 AS precio_rebajado FROM productos;', explanation: 'Multiplicar por 0.9 es quitar el 10 %. AS pone el nombre que pide el enunciado a la columna calculada.' },
    reference: ['SELECT nombre, precio - precio * 0.1 AS precio_rebajado FROM productos;', 'select nombre, 0.9 * precio as PRECIO_REBAJADO from productos'],
    wrongs: [{ code: 'SELECT nombre, precio * 0.9 FROM productos;', category: 'logica' }, { code: 'SELECT nombre, precio * 0.1 AS precio_rebajado FROM productos;', category: 'comprension' }],
    // Calcular solo el descuento (el 10 %) en vez del precio rebajado es un error típico.
  },

  // ---------- Reto del módulo
  'sql-reto-catalogo': {
    id: 'sql-reto-catalogo', type: 'code', variant: 'build', kindLabel: 'Reto del módulo', topic: 'SELECT',
    title: 'El catálogo con IVA', difficulty: 2, xp: 40, concepts: ['sql-expresiones', 'sql-columnas'], pagina: 'tienda',
    statement: 'La tienda quiere un catálogo con **dos columnas**:\n\n- `producto`: el nombre seguido de la categoría entre paréntesis, por ejemplo `Taza térmica (Hogar)`.\n- `precio_con_iva`: el precio con un 21 % de IVA.',
    starter: '-- Escribe aquí tu consulta\n',
    spec: {
      solucion: "SELECT CONCAT(nombre, ' (', categoria, ')') AS producto, precio * 1.21 AS precio_con_iva FROM productos;", nombres: true, variantes: [OTROS_DATOS.tienda],
      misconceptions: [{ sql: "SELECT CONCAT(nombre, '(', categoria, ')') AS producto, precio * 1.21 AS precio_con_iva FROM productos;", title: 'Falta un espacio', msg: 'Entre el nombre y el paréntesis va un espacio: `\' (\'`, con el espacio dentro de las comillas.', category: 'logica' }],
    },
    hints: [
      { level: 'Orientación', text: 'Las dos columnas son calculadas: una une textos y la otra multiplica.' },
      { level: 'Razonamiento', text: 'Para la primera, CONCAT une cuatro piezas: el nombre, el texto « (», la categoría y el texto «)». Añadir un 21 % es multiplicar por 1.21.' },
      { level: 'Pseudocódigo', text: "SELECT CONCAT(nombre, ' (', categoria, ')') con nombre producto,\n       precio por 1.21 con nombre precio_con_iva\nFROM productos", pre: true },
      { level: 'Ayuda técnica', text: "`SELECT CONCAT(nombre, ' (', categoria, ')') AS producto, precio * 1.21 AS precio_con_iva FROM productos;`" },
    ],
    solution: { code: "SELECT CONCAT(nombre, ' (', categoria, ')') AS producto,\n       precio * 1.21 AS precio_con_iva\nFROM productos;", explanation: 'CONCAT pega las cuatro piezas (los textos fijos van entre comillas simples) y AS pone a cada columna el nombre pedido.' },
    reference: ["SELECT CONCAT(nombre, ' (', categoria, ')') AS producto, precio + precio * 0.21 AS precio_con_iva FROM productos;"],
    wrongs: [{ code: "SELECT CONCAT(nombre, '(', categoria, ')') AS producto, precio * 1.21 AS precio_con_iva FROM productos;", category: 'logica' }, { code: 'SELECT nombre, categoria, precio * 1.21 FROM productos;', category: 'logica' }],
  },
});

// En «Rebajas del 10 %», calcular solo el descuento se detecta como error de comprensión.
ACTIVITIES_M1['sql-calc-build'].spec.misconceptions = [{ sql: 'SELECT nombre, precio * 0.1 AS precio_rebajado FROM productos;', title: 'Has calculado el descuento, no el precio rebajado', msg: '`precio * 0.1` es lo que se descuenta (el 10 %). El precio rebajado es lo que queda: `precio * 0.9` (o `precio - precio * 0.1`).', category: 'comprension' }];

export const REVIEW_M1 = [
  { id: 'sql-r-fila', concept: 'sql-tablas', mode: 'choice', question: 'En una tabla, ¿qué es una **fila**?', options: [{ text: 'Un elemento concreto (un cliente, un producto)', correct: true }, { text: 'Un dato que tienen todos los elementos' }, { text: 'El nombre de la tabla' }], explain: 'Lo que tienen todos los elementos es una **columna**.' },
  { id: 'sql-r-asterisco', concept: 'sql-select', mode: 'choice', question: '`SELECT * FROM clientes;` devuelve…', options: [{ text: 'todas las columnas y filas de clientes', correct: true }, { text: 'solo la primera fila' }, { text: 'el número de clientes' }], explain: 'Sin condiciones, todas las filas; con `*`, todas las columnas.' },
  { id: 'sql-r-coma', concept: 'sql-columnas', mode: 'choice', question: '¿Qué falla en `SELECT nombre, precio, FROM productos;`?', options: [{ text: 'Sobra la coma antes de FROM', correct: true }, { text: 'Falta el asterisco' }, { text: 'FROM va en minúsculas' }], explain: 'Tras la última columna no va coma.' },
  { id: 'sql-r-alias', concept: 'sql-expresiones', mode: 'text', question: '¿Qué palabra clave pone nombre a una columna del resultado?', answer: 'AS', explain: '`precio * 1.21 AS precio_con_iva`' },
  { id: 'sql-r-distinct', concept: 'sql-distinct', mode: 'text', question: '¿Qué palabra se pone tras SELECT para quitar las filas repetidas?', answer: 'DISTINCT', explain: '`SELECT DISTINCT ciudad FROM clientes;`' },
  { id: 'sql-r-division', concept: 'sql-expresiones', mode: 'text', question: 'En MariaDB, ¿cuánto da `SELECT 7 DIV 2;`?', answer: '3', explain: '`DIV` es la división entera. `7 / 2` daría 3.5.' },
];
