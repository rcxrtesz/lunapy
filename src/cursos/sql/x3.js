// SQL · Ampliación · A3 · Diseñar una base de datos.
// Relaciones (1:N, N:M, 1:1), normalización (1FN, 2FN, 3FN y anomalías), vistas (W3Schools: Views),
// índices (W3Schools: CREATE INDEX) y seguridad (W3Schools: SQL Injection, Prepared Statements).
// El reto final normaliza la «hoja de cálculo del club» (base `hoja`).
// Requisito: Ampliación A2.
import { conBase, OTROS_DATOS } from './comun.js';

export const CONCEPTS_X3 = {
  'sql-diseno': { name: 'Diseñar relaciones: uno a muchos y muchos a muchos', short: 'Diseño' },
  'sql-normalizar': { name: 'Normalizar: cada dato en su sitio', short: 'Normalización' },
  'sql-vistas-indices': { name: 'Vistas, índices e inyección SQL', short: 'Vistas e índices' },
};

const NORMALIZADA = "CREATE TABLE socias (id INT AUTO_INCREMENT PRIMARY KEY, nombre VARCHAR(60) NOT NULL UNIQUE, ciudad VARCHAR(40), carnet VARCHAR(3)); CREATE TABLE rutas (id INT AUTO_INCREMENT PRIMARY KEY, nombre VARCHAR(60) NOT NULL UNIQUE, km INT); CREATE TABLE salidas (ruta_id INT NOT NULL REFERENCES rutas(id), socia_id INT NOT NULL REFERENCES socias(id), fecha DATE NOT NULL, PRIMARY KEY (ruta_id, socia_id, fecha));";

// ===================================================================== A3.1
const L_RELACIONES = {
  id: 'sql-amp-relaciones', moduleId: 'sql-x3', code: 'A3.1', title: 'Relaciones entre tablas', minutes: 25, bonusXp: 25,
  teaser: 'Un cliente tiene muchos pedidos; un pedido tiene muchos productos y un producto está en muchos pedidos. Diseñar una base de datos empieza por ver cómo se relacionan las cosas.',
  celebration: 'Ya reconoces las relaciones uno a muchos y muchos a muchos, y sabes construir una tabla intermedia.',
  objectives: ['Distinguir relaciones 1:N, N:M y 1:1', 'Representar una relación 1:N con una clave ajena', 'Representar una relación N:M con una tabla intermedia', 'Consultar a través de una tabla intermedia'],
  prerequisites: ['Ampliación A2'],
  steps: [
    {
      id: 'tipos', title: 'Tres tipos de relación', concepts: ['sql-diseno'],
      blocks: [
        { type: 'p', text: 'Para diseñar, pregúntate en las dos direcciones: «¿un cliente puede tener **varios** pedidos?» y «¿un pedido puede ser de **varios** clientes?». Las respuestas dan el tipo de relación:' },
        {
          type: 'five', items: {
            'Uno a muchos (1:N)': 'Un cliente, muchos pedidos; cada pedido, de un cliente. Se hace con una **clave ajena en el lado «muchos»**: `pedidos.cliente_id`.',
            'Muchos a muchos (N:M)': 'Un pedido tiene muchos productos y un producto está en muchos pedidos. Hace falta una **tabla intermedia**: `lineas_pedido`.',
            'Uno a uno (1:1)': 'Una socia, una ficha médica. Una clave ajena con UNIQUE (o la misma clave primaria en las dos tablas). Es poco frecuente.',
          },
        },
        { type: 'p', text: 'En el club, socias y rutas son muchos a muchos: una socia hace muchas rutas y en cada ruta van muchas socias. La tabla intermedia es `salidas`, que además guarda la **fecha**. Para leerla se une con las dos tablas:' },
        { type: 'code', run: true, code: 'SELECT sa.fecha, r.nombre AS ruta, so.nombre AS socia\nFROM salidas sa\nJOIN rutas r   ON r.id = sa.ruta_id\nJOIN socias so ON so.id = sa.socia_id\nORDER BY sa.fecha, so.nombre;', pagina: 'motos' },
        {
          type: 'check', id: 'sql-q-amp-relacion', concept: 'sql-diseno', mode: 'choice',
          question: 'En un instituto, cada alumna cursa varias asignaturas y en cada asignatura hay muchas alumnas. ¿Qué relación es?',
          options: [
            { text: 'Muchos a muchos: hace falta una tabla intermedia (matrículas)', correct: true },
            { text: 'Uno a muchos: una columna asignatura_id en alumnas', why: 'Con una sola columna, cada alumna solo podría cursar una asignatura.' },
            { text: 'Uno a muchos: una columna alumna_id en asignaturas', why: 'Así cada asignatura solo podría tener una alumna.' },
          ],
        },
      ],
    },
    {
      id: 'intermedia', title: 'La tabla intermedia', concepts: ['sql-diseno', 'sql-claves'],
      blocks: [
        { type: 'p', text: 'En la biblioteca, cada libro tiene **un** autor (`libros.autor_id`). Pero hay libros escritos a cuatro manos: es una relación N:M. La solución es una tabla intermedia con **dos claves ajenas** y, como clave primaria, la **pareja**:' },
        { type: 'code', run: true, code: "CREATE TABLE libros_autores (\n  libro_id INT NOT NULL REFERENCES libros(id),\n  autor_id INT NOT NULL REFERENCES autores(id),\n  PRIMARY KEY (libro_id, autor_id)\n);\n\n-- Cada libro con su autor de siempre…\nINSERT INTO libros_autores SELECT id, autor_id FROM libros WHERE autor_id IS NOT NULL;\n-- …y la antología, escrita por dos autoras\nINSERT INTO libros_autores VALUES (12, 7), (12, 8);\n\nSELECT l.titulo, a.nombre\nFROM libros_autores la\nJOIN libros l  ON l.id = la.libro_id\nJOIN autores a ON a.id = la.autor_id\nWHERE l.id = 12;", pagina: 'biblioteca' },
        { type: 'p', text: 'La tabla intermedia puede guardar datos **de la relación**: la cantidad y el precio de cada producto en un pedido (`lineas_pedido`) o la fecha de cada salida. No son datos del pedido ni del producto, sino de los dos juntos.' },
        {
          type: 'check', id: 'sql-q-amp-intermedia', concept: 'sql-diseno', mode: 'choice',
          question: '¿En qué tabla debe ir la **nota** que saca cada alumna en cada asignatura?',
          options: [
            { text: 'En la tabla intermedia (matrículas)', correct: true },
            { text: 'En alumnas', why: 'Una alumna tiene una nota por asignatura: en alumnas solo cabría una.' },
            { text: 'En asignaturas', why: 'Cada asignatura tiene una nota por alumna: en asignaturas solo cabría una.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'sql-amp-rutas-predict' },
    { id: 'a2', activity: 'sql-amp-salidas-complete' },
    { id: 'a3', activity: 'sql-amp-grupos-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Pregunta en las dos direcciones: ¿uno o muchos?',
    '1:N → clave ajena en el lado «muchos».',
    'N:M → tabla intermedia con dos claves ajenas y la pareja como clave primaria.',
    'Los datos de la relación (cantidad, fecha, nota) van en la tabla intermedia.',
  ],
};

// ===================================================================== A3.2
const L_NORMALIZAR = {
  id: 'sql-amp-normalizar', moduleId: 'sql-x3', code: 'A3.2', title: 'Normalizar: cada dato en su sitio', minutes: 30, bonusXp: 30,
  teaser: 'Antes de tener base de datos, el club lo apuntaba todo en una hoja de cálculo. Funcionaba… hasta que alguien cambió una ciudad en una fila y no en las demás. Normalizar es repartir los datos para que eso no pueda pasar.',
  celebration: 'Ya detectas los datos repetidos y sus problemas, y sabes repartirlos en tablas relacionadas.',
  objectives: ['Reconocer las anomalías de los datos repetidos', 'Aplicar las tres primeras formas normales', 'Repartir una tabla en varias con INSERT … SELECT DISTINCT', 'Saber cuándo un dato repetido es intencionado'],
  prerequisites: ['Lección A3.1'],
  steps: [
    {
      id: 'problemas', title: 'El problema de repetir datos', concepts: ['sql-normalizar'],
      blocks: [
        { type: 'p', text: 'Esta es la hoja de cálculo del club (base «Hoja de cálculo»). Cada fila es una salida, y en cada una se repiten los kilómetros de la ruta y la ciudad y el carnet de la socia:' },
        { type: 'code', run: true, code: 'SELECT * FROM hoja_salidas;', pagina: 'hoja' },
        {
          type: 'five', items: {
            'Anomalía de actualización': 'Si Carmen se muda y solo se cambia una de sus filas, la hoja dice dos cosas distintas. ¿Cuál es la buena?',
            'Anomalía de inserción': 'No se puede apuntar una ruta nueva (o una socia nueva) hasta que haya una salida.',
            'Anomalía de borrado': 'Si se borra la única salida de Nerea, se pierde que vive en Bilbao.',
          },
        },
        { type: 'code', run: true, code: "UPDATE hoja_salidas SET ciudad = 'Toledo'\nWHERE socia = 'Carmen' AND fecha = '2025-04-12';\n\nSELECT fecha, socia, ciudad FROM hoja_salidas WHERE socia = 'Carmen';", pagina: 'hoja' },
      ],
    },
    {
      id: 'formas', title: 'Las formas normales', concepts: ['sql-normalizar'],
      blocks: [
        { type: 'p', text: 'Las **formas normales** son reglas para evitar esos problemas. Las tres primeras bastan en casi todos los diseños:' },
        {
          type: 'five', items: {
            '1FN': 'Un solo valor en cada celda. Nada de «Auriculares, Cuaderno» en una columna: cada producto, una fila (en una tabla intermedia).',
            '2FN': 'Si la clave tiene varias columnas, cada dato depende de **toda** la clave. En salidas (ruta, socia, fecha), los km dependen solo de la ruta: van en rutas.',
            '3FN': 'Ningún dato depende de otro que no es la clave. La ciudad depende de la socia, no de la salida: va en socias.',
          },
        },
        { type: 'p', text: 'Se suele resumir así: cada dato depende **de la clave, de toda la clave y nada más que de la clave**. Una lista en una celda (1FN rota) obliga a buscar con LIKE, que falla con nombres parecidos y no permite contar ni unir:' },
        { type: 'code', run: true, code: "CREATE TABLE pedidos_lista (id INT AUTO_INCREMENT PRIMARY KEY, cliente VARCHAR(60), productos TEXT);\nINSERT INTO pedidos_lista VALUES (1, 'Ana Torres', 'Auriculares, Cuaderno, Cuaderno');\n\n-- ¿Cuántos cuadernos ha pedido? Con una lista no hay forma limpia de saberlo.\nSELECT * FROM pedidos_lista WHERE productos LIKE '%Cuaderno%';", pagina: 'tienda' },
        {
          type: 'check', id: 'sql-q-amp-3fn', concept: 'sql-normalizar', mode: 'choice',
          question: 'Una tabla `pedidos` tiene las columnas id, cliente_id, fecha y **ciudad_cliente**. ¿Qué falla?',
          options: [
            { text: 'La ciudad depende del cliente, no del pedido: va en clientes (3FN)', correct: true },
            { text: 'Nada: cada pedido tiene una ciudad', why: 'Si el cliente tiene diez pedidos, su ciudad se repite diez veces y puede quedar distinta en alguno.' },
            { text: 'Falla la 1FN', why: 'Cada celda tiene un solo valor; el problema es de qué depende la ciudad.' },
          ],
        },
      ],
    },
    {
      id: 'dividir', title: 'Repartir la hoja en tablas', concepts: ['sql-normalizar'],
      blocks: [
        { type: 'p', text: 'La receta: **1)** crear las tablas nuevas con sus claves; **2)** llenarlas con `INSERT … SELECT DISTINCT` (sin repetidos); **3)** llenar la tabla de la relación buscando los ids con JOIN por el nombre. Así queda la tabla de socias:' },
        { type: 'code', run: true, code: 'CREATE TABLE socias (\n  id     INT AUTO_INCREMENT PRIMARY KEY,\n  nombre VARCHAR(60) NOT NULL UNIQUE,\n  ciudad VARCHAR(40),\n  carnet VARCHAR(3)\n);\n\nINSERT INTO socias (nombre, ciudad, carnet)\nSELECT DISTINCT socia, ciudad, carnet FROM hoja_salidas;\n\nSELECT * FROM socias;', pagina: 'hoja' },
        { type: 'p', text: 'De 13 filas con datos repetidos a 6 socias: ahora la ciudad de Carmen está en **un** sitio. Las rutas y las salidas se hacen igual; las terminarás en el reto.' },
        {
          type: 'more', summary: '¿Repetir datos está siempre mal?', items: [
            'No. `lineas_pedido.precio_unidad` repite el precio del producto **a propósito**: guarda el precio del día de la venta, que no debe cambiar si mañana cambia el catálogo.',
            'En informes y almacenes de datos se **desnormaliza** a veces para que las consultas sean más rápidas. Es una decisión consciente, no un descuido.',
            'Hay más formas normales (FNBC, 4FN, 5FN) para casos más raros.',
          ],
        },
      ],
    },
    { id: 'a1', activity: 'sql-amp-anomalia-predict' },
    { id: 'a2', activity: 'sql-amp-rutas-complete' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Los datos repetidos causan anomalías de actualización, inserción y borrado.',
    '1FN: un valor por celda. 2FN y 3FN: cada dato depende de la clave, de toda la clave y nada más que de la clave.',
    'Para normalizar: tablas nuevas, `INSERT … SELECT DISTINCT` y JOIN por el nombre para los ids.',
    'Repetir a propósito (como el precio de cada venta) no es un error.',
  ],
};

// ===================================================================== A3.3
const L_VISTAS = {
  id: 'sql-amp-vistas', moduleId: 'sql-x3', code: 'A3.3', title: 'Vistas, índices y seguridad', minutes: 30, bonusXp: 30,
  teaser: 'Tres herramientas de una base de datos de verdad: vistas para guardar consultas, índices para que las búsquedas vuelen y parámetros para que nadie pueda colarte SQL.',
  celebration: 'Ya creas vistas e índices, lees un plan de consulta y sabes por qué nunca se mete lo que escribe un usuario dentro de una consulta.',
  objectives: ['Guardar una consulta como vista', 'Acelerar búsquedas con índices y comprobarlo con EXPLAIN', 'Saber cuándo un índice no compensa', 'Entender la inyección SQL y cómo se evita'],
  prerequisites: ['Lección A3.2'],
  steps: [
    {
      id: 'vistas', title: 'Vistas: consultas con nombre', concepts: ['sql-vistas-indices'],
      blocks: [
        { type: 'p', text: 'Una **vista** es una consulta guardada con nombre. Se consulta como si fuera una tabla, pero **no guarda filas**: cada vez que la usas, ejecuta su consulta con los datos de ese momento.' },
        { type: 'code', run: true, code: 'CREATE VIEW resumen_clientes AS\nSELECT c.nombre, COUNT(p.id) AS pedidos\nFROM clientes c\nLEFT JOIN pedidos p ON p.cliente_id = c.id\nGROUP BY c.id;\n\nSELECT * FROM resumen_clientes\nWHERE pedidos >= 2\nORDER BY pedidos DESC;', pagina: 'tienda' },
        {
          type: 'five', items: {
            'Para qué': 'Dar nombre a consultas complicadas que se usan mucho, y enseñar a cada usuario solo las columnas que debe ver.',
            'Se borra con': '`DROP VIEW resumen_clientes;` (los datos de las tablas no se tocan).',
            'WITH frente a VIEW': 'WITH da nombre a una consulta dentro de **una** consulta; una vista queda guardada en la base para todas.',
          },
        },
      ],
    },
    {
      id: 'indices', title: 'Índices', concepts: ['sql-vistas-indices'],
      blocks: [
        { type: 'p', text: 'Para buscar los pedidos de un cliente, MariaDB recorre **toda** la tabla. `EXPLAIN` delante de un SELECT cuenta cómo lo va a hacer: `type` **ALL** significa «mirar fila a fila», y `rows`, cuántas filas calcula que tendrá que mirar.' },
        { type: 'code', run: true, code: 'EXPLAIN\nSELECT * FROM pedidos WHERE cliente_id = 1;', pagina: 'tienda' },
        { type: 'p', text: 'Un **índice** es como el índice de un libro: una lista ordenada de los valores de una columna con dónde está cada fila. Con él, `type` pasa a **ref** (buscar con un índice), `key` dice qué índice usa y `rows` baja:' },
        { type: 'code', run: true, code: 'CREATE INDEX idx_pedidos_cliente ON pedidos(cliente_id);\n\nEXPLAIN\nSELECT * FROM pedidos WHERE cliente_id = 1;', pagina: 'tienda' },
        { type: 'p', text: 'Buscando por la clave primaria, `type` es **const**: como mucho hay una fila. `SHOW INDEX FROM tabla` lista los índices de una tabla.' },
        {
          type: 'five', items: {
            'Cuándo ponerlos': 'En columnas por las que se busca, se une (las claves ajenas) o se ordena mucho, en tablas grandes.',
            'Lo que cuestan': 'Ocupan espacio y cada INSERT, UPDATE o DELETE tiene que actualizarlos. Un índice que no se usa solo estorba.',
            'Los automáticos': 'PRIMARY KEY, UNIQUE y las claves ajenas ya crean su índice (el email de clientes tiene uno).',
            'CREATE UNIQUE INDEX': 'Un índice que, además, impide repetidos.',
          },
        },
        { type: 'p', text: 'Con doce filas no se nota; con doce millones, es la diferencia entre una respuesta inmediata y un minuto de espera.' },
      ],
    },
    {
      id: 'inyeccion', title: 'Seguridad: la inyección SQL', concepts: ['sql-vistas-indices'],
      blocks: [
        { type: 'p', text: 'Una aplicación busca un cliente por su email. Si el programa **pega** lo que escribe el usuario dentro de la consulta (`"… WHERE email = \'" + email + "\'"`), alguien puede escribir como email `\' OR \'1\'=\'1` y la consulta que llega a la base es esta:' },
        { type: 'code', run: true, code: "SELECT * FROM clientes WHERE email = '' OR '1'='1';", pagina: 'tienda' },
        { type: 'p', text: "Como `'1'='1'` siempre es verdad, devuelve **todos** los clientes. Con otros textos podría borrar tablas o saltarse una contraseña. Es la **inyección SQL**, uno de los ataques más comunes en la web." },
        { type: 'callout', tone: 'warn', title: 'La regla: consultas con parámetros', text: 'Nunca construyas una consulta pegando texto del usuario. Usa **parámetros**: `WHERE email = ?` y pasa el valor aparte (en Python, `cur.execute(sql, (email,))`; en JavaScript, `db.prepare(sql).get(email)`). La base de datos trata el valor siempre como un dato, nunca como SQL.' },
        {
          type: 'check', id: 'sql-q-amp-inyeccion', concept: 'sql-vistas-indices', mode: 'choice',
          question: '¿Cuál es la forma correcta de evitar la inyección SQL?',
          options: [
            { text: 'Consultas con parámetros (?), pasando el valor aparte', correct: true },
            { text: 'Quitar las comillas de lo que escribe el usuario', why: 'Siempre hay formas de saltarse un filtro hecho a mano. Los parámetros separan el dato del SQL.' },
            { text: 'Esconder los errores de la base de datos', why: 'Esconder errores no impide el ataque; solo lo hace menos visible.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'sql-amp-vista-complete' },
    { id: 'a2', activity: 'sql-amp-vista-predict' },
    { id: 'a3', activity: 'sql-amp-indice-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`CREATE VIEW nombre AS SELECT …`: una consulta guardada que se usa como una tabla y no guarda filas.',
    '`CREATE INDEX nombre ON tabla(columna)`: búsquedas más rápidas a cambio de espacio y escrituras más lentas.',
    '`EXPLAIN SELECT …`: `type` ALL recorre la tabla; ref usa un índice; const, la clave primaria.',
    'Contra la inyección SQL: parámetros, nunca texto pegado.',
  ],
};

export const LESSONS_X3 = [L_RELACIONES, L_NORMALIZAR, L_VISTAS];

export const ACTIVITIES_X3 = conBase({
  // ---------- A3.1
  'sql-amp-rutas-predict': {
    id: 'sql-amp-rutas-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'Relaciones',
    title: 'Las rutas de Lunakiri', difficulty: 2, xp: 15, concepts: ['sql-diseno'], pagina: 'motos',
    prompt: 'Lunakiri (socia 1) ha salido 4 veces: dos al Puerto de Navacerrada, una a la Costa Vasca y una a la Vuelta al embalse. **¿Qué devuelve la consulta?**',
    code: 'SELECT COUNT(DISTINCT ruta_id)\nFROM salidas\nWHERE socia_id = 1;',
    options: [
      { text: '3', correct: true },
      { text: '4', concept: 'sql-diseno', why: 'Eso daría COUNT(*): cuenta salidas. Con DISTINCT, el Puerto de Navacerrada cuenta una vez.' },
      { text: '1', concept: 'sql-diseno', why: 'Hay una socia, pero tres rutas distintas.' },
    ],
    explain: ['La tabla intermedia tiene una fila por salida: 4 filas.', 'DISTINCT quita la ruta repetida.', 'Quedan 3 rutas distintas.'],
  },
  'sql-amp-salidas-complete': {
    id: 'sql-amp-salidas-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: 'Relaciones',
    title: 'Leer la tabla intermedia', difficulty: 2, xp: 20, concepts: ['sql-diseno', 'sql-inner-join'], pagina: 'motos',
    statement: 'Completa la consulta para que muestre cada salida con la fecha, el nombre de la ruta y el de la socia.',
    starter: 'SELECT sa.fecha, r.nombre AS ruta, so.nombre AS socia\nFROM salidas sa\n___ rutas r ON r.id = sa.___\n___ socias so ON so.id = sa.___\nORDER BY sa.fecha, so.nombre;',
    spec: { blanks: true, solucion: 'SELECT sa.fecha, r.nombre AS ruta, so.nombre AS socia FROM salidas sa JOIN rutas r ON r.id = sa.ruta_id JOIN socias so ON so.id = sa.socia_id ORDER BY sa.fecha, so.nombre;', nombres: true, variantes: [OTROS_DATOS.motos] },
    hints: [
      { level: 'Orientación', text: 'La tabla intermedia se une con cada una de las dos tablas que relaciona.' },
      { level: 'Razonamiento', text: 'Cada JOIN empareja el id de la tabla con la clave ajena de salidas que apunta a ella.' },
      { level: 'Pseudocódigo', text: 'UNIR rutas DONDE rutas.id = salidas.ruta_id\nUNIR socias DONDE socias.id = salidas.socia_id', pre: true },
      { level: 'Ayuda técnica', text: '`JOIN`, `ruta_id`, `JOIN` y `socia_id`.' },
    ],
    solution: { code: 'SELECT sa.fecha, r.nombre AS ruta, so.nombre AS socia\nFROM salidas sa\nJOIN rutas r ON r.id = sa.ruta_id\nJOIN socias so ON so.id = sa.socia_id\nORDER BY sa.fecha, so.nombre;', explanation: 'Dos JOIN: uno por cada clave ajena de la tabla intermedia.' },
    wrongs: [{ code: 'SELECT sa.fecha, r.nombre AS ruta, so.nombre AS socia FROM salidas sa JOIN rutas r ON r.id = sa.socia_id JOIN socias so ON so.id = sa.ruta_id ORDER BY sa.fecha, so.nombre;', category: 'logica' }],
  },
  'sql-amp-grupos-build': {
    id: 'sql-amp-grupos-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'Relaciones',
    title: 'Los grupos del club', difficulty: 3, xp: 35, concepts: ['sql-diseno', 'sql-claves'], pagina: 'motos',
    statement: 'El club organiza grupos (las «Madrugadoras», las de «Off-road»…). Cada socia puede estar en **varios** grupos y cada grupo tiene **varias** socias. Crea:\n\n- `grupos`: `id` (entero, clave primaria) y `nombre` (texto, obligatorio, **sin repetirse**)\n- `miembros`: `grupo_id` y `socia_id`, obligatorios y con su clave ajena; la **pareja** es la clave primaria',
    starter: '-- 1) La tabla de grupos\n\n-- 2) La tabla intermedia\n',
    spec: {
      solucion: 'CREATE TABLE grupos (id INT AUTO_INCREMENT PRIMARY KEY, nombre VARCHAR(60) NOT NULL UNIQUE); CREATE TABLE miembros (grupo_id INT NOT NULL REFERENCES grupos(id), socia_id INT NOT NULL REFERENCES socias(id), PRIMARY KEY (grupo_id, socia_id));',
      despues: "INSERT INTO grupos (nombre) VALUES ('Madrugadoras'), ('Off-road');\nINSERT OR IGNORE INTO grupos (nombre) VALUES ('Madrugadoras');\nINSERT OR IGNORE INTO grupos (nombre) VALUES (NULL);\nINSERT OR IGNORE INTO miembros (grupo_id, socia_id) VALUES (1, 1);\nINSERT OR IGNORE INTO miembros (grupo_id, socia_id) VALUES (1, 3);\nINSERT OR IGNORE INTO miembros (grupo_id, socia_id) VALUES (2, 1);\nINSERT OR IGNORE INTO miembros (grupo_id, socia_id) VALUES (1, 1);\nSELECT (SELECT COUNT(*) FROM grupos) AS grupos, (SELECT COUNT(*) FROM miembros) AS miembros, g.nombre AS grupo, s.nombre AS socia FROM miembros m JOIN grupos g ON g.id = m.grupo_id JOIN socias s ON s.id = m.socia_id ORDER BY 3, 4;",
      must: [
        { re: 'references\\s+grupos\\s*\\(\\s*id\\s*\\)', flags: 'i', msg: 'grupo_id tiene que apuntar a grupos: `REFERENCES grupos(id)`.', title: 'Falta la clave ajena a grupos', category: 'comprension' },
        { re: 'references\\s+socias\\s*\\(\\s*id\\s*\\)', flags: 'i', msg: 'socia_id tiene que apuntar a socias: `REFERENCES socias(id)`.', title: 'Falta la clave ajena a socias', category: 'comprension' },
      ],
      misconceptions: [
        { sql: 'CREATE TABLE grupos (id INT AUTO_INCREMENT PRIMARY KEY, nombre VARCHAR(60) NOT NULL UNIQUE); CREATE TABLE miembros (grupo_id INT NOT NULL REFERENCES grupos(id), socia_id INT NOT NULL REFERENCES socias(id));', title: 'Una socia puede apuntarse dos veces al mismo grupo', msg: 'Falta la clave primaria de la tabla intermedia: la pareja, `PRIMARY KEY (grupo_id, socia_id)`.', category: 'logica' },
        { sql: 'CREATE TABLE grupos (id INT AUTO_INCREMENT PRIMARY KEY, nombre VARCHAR(60) NOT NULL); CREATE TABLE miembros (grupo_id INT NOT NULL REFERENCES grupos(id), socia_id INT NOT NULL REFERENCES socias(id), PRIMARY KEY (grupo_id, socia_id));', title: 'Puede haber dos grupos con el mismo nombre', msg: 'El nombre del grupo no se repite: `nombre VARCHAR(60) NOT NULL UNIQUE`.', category: 'logica' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Es una relación muchos a muchos: una tabla para los grupos y una intermedia con dos claves ajenas.' },
      { level: 'Razonamiento', text: 'La clave primaria de la intermedia es la pareja, y se escribe al final: `PRIMARY KEY (grupo_id, socia_id)`.' },
      { level: 'Pseudocódigo', text: 'grupos (id CLAVE, nombre TEXTO NO NULO ÚNICO)\nmiembros (\n  grupo_id NO NULO → grupos(id),\n  socia_id NO NULO → socias(id),\n  CLAVE (grupo_id, socia_id)\n)', pre: true },
      { level: 'Ayuda técnica', text: '`CREATE TABLE miembros (grupo_id INT NOT NULL REFERENCES grupos(id), socia_id INT NOT NULL REFERENCES socias(id), PRIMARY KEY (grupo_id, socia_id));`' },
    ],
    solution: { code: 'CREATE TABLE grupos (\n  id     INT AUTO_INCREMENT PRIMARY KEY,\n  nombre VARCHAR(60) NOT NULL UNIQUE\n);\n\nCREATE TABLE miembros (\n  grupo_id INT NOT NULL REFERENCES grupos(id),\n  socia_id INT NOT NULL REFERENCES socias(id),\n  PRIMARY KEY (grupo_id, socia_id)\n);', explanation: 'grupos va primero porque miembros apunta a ella. La clave compuesta deja a una socia en muchos grupos, pero solo una vez en cada uno.' },
    wrongs: [{ code: 'CREATE TABLE grupos (id INT AUTO_INCREMENT PRIMARY KEY, nombre VARCHAR(60) NOT NULL UNIQUE); CREATE TABLE miembros (grupo_id INT NOT NULL REFERENCES grupos(id), socia_id INT NOT NULL REFERENCES socias(id));', category: 'logica' }],
  },

  // ---------- A3.2
  'sql-amp-anomalia-predict': {
    id: 'sql-amp-anomalia-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'Normalización',
    title: 'Carmen se muda (a medias)', difficulty: 2, xp: 15, concepts: ['sql-normalizar'], pagina: 'hoja',
    prompt: 'Carmen aparece en dos filas de la hoja, las dos con Madrid. Se cambia su ciudad **en una sola fila**. **¿Cuántas filas devuelve la última consulta?**',
    code: "UPDATE hoja_salidas SET ciudad = 'Toledo'\nWHERE socia = 'Carmen' AND fecha = '2025-04-12';\n\nSELECT DISTINCT ciudad FROM hoja_salidas WHERE socia = 'Carmen';",
    options: [
      { text: '2: Toledo y Madrid', correct: true },
      { text: '1: Toledo', concept: 'sql-normalizar', why: 'Solo ha cambiado la fila del 12 de abril. La del 5 de julio sigue diciendo Madrid: es la anomalía de actualización.' },
      { text: '1: Madrid', concept: 'sql-normalizar', why: 'El UPDATE sí cambia una fila: la del 12 de abril.' },
    ],
    explain: ['El dato «ciudad de Carmen» está repetido en dos filas.', 'El UPDATE solo cambia una.', 'Ahora la hoja dice dos ciudades: en una tabla socias, el dato estaría en un solo sitio.'],
  },
  'sql-amp-rutas-complete': {
    id: 'sql-amp-rutas-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: 'Normalización',
    title: 'Sacar las rutas de la hoja', difficulty: 2, xp: 20, concepts: ['sql-normalizar'], pagina: 'hoja',
    statement: 'Completa el código para crear la tabla `rutas` y llenarla con las rutas de la hoja, **cada una una sola vez**.',
    starter: 'CREATE TABLE rutas (\n  id     INT AUTO_INCREMENT PRIMARY KEY,\n  nombre VARCHAR(60) NOT NULL UNIQUE,\n  km     INT\n);\n\nINSERT INTO rutas (nombre, km)\n___ ___ ruta, km\nFROM hoja_salidas;',
    spec: { blanks: true, solucion: 'CREATE TABLE rutas (id INT AUTO_INCREMENT PRIMARY KEY, nombre VARCHAR(60) NOT NULL UNIQUE, km INT); INSERT INTO rutas (nombre, km) SELECT DISTINCT ruta, km FROM hoja_salidas;', despues: 'SELECT nombre, km FROM rutas ORDER BY nombre;', variantes: [OTROS_DATOS.hoja] },
    hints: [
      { level: 'Orientación', text: 'Las filas que se insertan salen de una consulta sobre la hoja, sin repetidos.' },
      { level: 'Razonamiento', text: 'La consulta empieza por SELECT y, para quitar repetidos, lleva una palabra justo detrás.' },
      { level: 'Pseudocódigo', text: 'INSERTAR EN rutas SELECCIONAR SIN REPETIDOS ruta, km DE hoja_salidas', pre: true },
      { level: 'Ayuda técnica', text: '`SELECT DISTINCT`' },
    ],
    solution: { code: 'CREATE TABLE rutas (\n  id     INT AUTO_INCREMENT PRIMARY KEY,\n  nombre VARCHAR(60) NOT NULL UNIQUE,\n  km     INT\n);\n\nINSERT INTO rutas (nombre, km)\nSELECT DISTINCT ruta, km\nFROM hoja_salidas;', explanation: 'Sin DISTINCT, el Puerto de Navacerrada entraría tres veces y el UNIQUE daría error. Con DISTINCT, cada ruta entra una vez.' },
    wrongs: [{ code: 'CREATE TABLE rutas (id INT AUTO_INCREMENT PRIMARY KEY, nombre VARCHAR(60) NOT NULL UNIQUE, km INT); INSERT INTO rutas (nombre, km) SELECT ALL ruta, km FROM hoja_salidas;', category: 'ejecucion' }],
  },

  // ---------- A3.3
  'sql-amp-vista-complete': {
    id: 'sql-amp-vista-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: 'Vistas',
    title: 'La vista de ventas por producto', difficulty: 2, xp: 20, concepts: ['sql-vistas-indices'], pagina: 'tienda',
    statement: 'Completa la sentencia para guardar como **vista** `ventas_producto` las unidades vendidas de cada producto (sin contar pedidos cancelados).',
    starter: "CREATE ___ ventas_producto ___\nSELECT pr.nombre, SUM(l.cantidad) AS unidades\nFROM lineas_pedido l\nJOIN productos pr ON pr.id = l.producto_id\nJOIN pedidos p ON p.id = l.pedido_id\nWHERE p.estado <> 'cancelado'\nGROUP BY pr.id;",
    spec: { blanks: true, solucion: "CREATE VIEW ventas_producto AS SELECT pr.nombre, SUM(l.cantidad) AS unidades FROM lineas_pedido l JOIN productos pr ON pr.id = l.producto_id JOIN pedidos p ON p.id = l.pedido_id WHERE p.estado <> 'cancelado' GROUP BY pr.id;", despues: "SELECT v.*, (SELECT type FROM sqlite_master WHERE name = 'ventas_producto') AS es FROM ventas_producto v ORDER BY v.nombre;", variantes: [OTROS_DATOS.tienda] },
    hints: [
      { level: 'Orientación', text: 'Como CREATE TABLE … AS, pero lo que se crea no es una tabla.' },
      { level: 'Razonamiento', text: 'La palabra que falta detrás de CREATE es la que nombra una consulta guardada; la otra une el nombre con la consulta.' },
      { level: 'Pseudocódigo', text: 'CREAR VISTA ventas_producto COMO (consulta)', pre: true },
      { level: 'Ayuda técnica', text: '`CREATE VIEW ventas_producto AS`' },
    ],
    solution: { code: "CREATE VIEW ventas_producto AS\nSELECT pr.nombre, SUM(l.cantidad) AS unidades\nFROM lineas_pedido l\nJOIN productos pr ON pr.id = l.producto_id\nJOIN pedidos p ON p.id = l.pedido_id\nWHERE p.estado <> 'cancelado'\nGROUP BY pr.id;", explanation: 'La vista guarda la consulta, no el resultado: siempre da las ventas actuales.' },
    wrongs: [{ code: "CREATE TABLE ventas_producto AS SELECT pr.nombre, SUM(l.cantidad) AS unidades FROM lineas_pedido l JOIN productos pr ON pr.id = l.producto_id JOIN pedidos p ON p.id = l.pedido_id WHERE p.estado <> 'cancelado' GROUP BY pr.id;", category: 'logica' }],
  },
  'sql-amp-vista-predict': {
    id: 'sql-amp-vista-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'Vistas',
    title: 'La vista se entera', difficulty: 2, xp: 15, concepts: ['sql-vistas-indices'], pagina: 'tienda',
    prompt: 'Al crear la vista hay 2 productos sin stock. Después se agotan los auriculares. **¿Qué devuelve la última consulta?**',
    code: 'CREATE VIEW agotados AS\nSELECT nombre FROM productos WHERE stock = 0;\n\nUPDATE productos SET stock = 0 WHERE id = 1;\n\nSELECT COUNT(*) FROM agotados;',
    options: [
      { text: '3', correct: true },
      { text: '2', concept: 'sql-vistas-indices', why: 'Eso pasaría con CREATE TABLE … AS, que copia las filas. Una vista ejecuta su consulta cada vez.' },
      { text: 'Da error: la tabla cambió después de crear la vista', concept: 'sql-vistas-indices', why: 'Las vistas no se rompen porque cambien los datos: siempre muestran los actuales.' },
    ],
    explain: ['La vista guarda la consulta, no las filas.', 'Al consultarla, se ejecuta con los datos actuales.', 'Ahora hay 3 productos sin stock.'],
  },
  'sql-amp-indice-build': {
    id: 'sql-amp-indice-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'Índices',
    title: 'Préstamos más rápidos', difficulty: 2, xp: 20, concepts: ['sql-vistas-indices'], pagina: 'biblioteca',
    statement: 'En la biblioteca se busca constantemente qué préstamos tiene cada socio. Crea un índice llamado `idx_prestamos_socio` sobre la columna `socio_id` de `prestamos`. Si quieres, comprueba con `EXPLAIN` que se usa.',
    starter: '-- Escribe aquí tu CREATE INDEX\n',
    spec: { solucion: 'CREATE INDEX idx_prestamos_socio ON prestamos(socio_id);', despues: "SELECT il.name AS indice, ii.name AS columna, il.\"unique\" AS unico FROM pragma_index_list('prestamos') il JOIN pragma_index_info(il.name) ii ORDER BY il.name, ii.seqno;" },
    hints: [
      { level: 'Orientación', text: 'CREATE INDEX, el nombre, ON y la tabla con la columna entre paréntesis.' },
      { level: 'Razonamiento', text: 'La columna por la que se busca es socio_id, en la tabla prestamos.' },
      { level: 'Pseudocódigo', text: 'CREAR ÍNDICE idx_prestamos_socio SOBRE prestamos(socio_id)', pre: true },
      { level: 'Ayuda técnica', text: '`CREATE INDEX idx_prestamos_socio ON prestamos(socio_id);`' },
    ],
    solution: { code: 'CREATE INDEX idx_prestamos_socio ON prestamos(socio_id);\n\nEXPLAIN\nSELECT * FROM prestamos WHERE socio_id = 1;', explanation: 'Con el índice, buscar los préstamos de un socio pasa de `type` ALL (toda la tabla) a ref, con `key` idx_prestamos_socio.' },
    wrongs: [
      { code: 'CREATE INDEX idx_prestamos_socio ON prestamos(libro_id);', category: 'logica' },
      { code: 'CREATE UNIQUE INDEX idx_prestamos_socio ON prestamos(socio_id);', category: 'ejecucion' },
    ],
  },

  // ---------- Reto de la Ampliación A3 (y del curso)
  'sql-reto-normalizar': {
    id: 'sql-reto-normalizar', type: 'code', variant: 'build', kindLabel: 'Reto de ampliación', topic: 'Reto',
    title: 'Adiós a la hoja de cálculo', difficulty: 3, xp: 80, concepts: ['sql-normalizar', 'sql-diseno', 'sql-claves', 'sql-insert'], pagina: 'hoja',
    statement: "Pasa la hoja del club a una base de datos normalizada. Crea estas tres tablas y llénalas con los datos de `hoja_salidas`:\n\n- `socias`: `id` (clave primaria), `nombre` (obligatorio, sin repetirse), `ciudad` y `carnet`\n- `rutas`: `id` (clave primaria), `nombre` (obligatorio, sin repetirse) y `km`\n- `salidas`: `ruta_id` y `socia_id` (obligatorios, con su clave ajena) y `fecha` (obligatoria); la clave primaria es `(ruta_id, socia_id, fecha)`\n\nLa comprobación volverá a montar la hoja uniendo tus tablas: tiene que salir igual, y sin socias ni rutas repetidas.",
    starter: '-- 1) Las tablas\n\n-- 2) Socias y rutas, sin repetir\n\n-- 3) Las salidas, con los ids\n',
    spec: {
      solucion: NORMALIZADA + ' INSERT INTO socias (nombre, ciudad, carnet) SELECT DISTINCT socia, ciudad, carnet FROM hoja_salidas; INSERT INTO rutas (nombre, km) SELECT DISTINCT ruta, km FROM hoja_salidas; INSERT INTO salidas (ruta_id, socia_id, fecha) SELECT r.id, s.id, h.fecha FROM hoja_salidas h JOIN rutas r ON r.nombre = h.ruta JOIN socias s ON s.nombre = h.socia;',
      despues: 'SELECT (SELECT COUNT(*) FROM socias) AS socias, (SELECT COUNT(*) FROM rutas) AS rutas, x.* FROM (SELECT sa.fecha, r.nombre AS ruta, r.km, so.nombre AS socia, so.ciudad, so.carnet FROM salidas sa JOIN rutas r ON r.id = sa.ruta_id JOIN socias so ON so.id = sa.socia_id) x ORDER BY fecha, ruta, socia;',
      variantes: [OTROS_DATOS.hoja],
      must: [
        { re: 'references\\s+rutas\\s*\\(\\s*id\\s*\\)', flags: 'i', msg: 'ruta_id tiene que apuntar a rutas: `REFERENCES rutas(id)`.', title: 'Falta la clave ajena a rutas', category: 'comprension' },
        { re: 'references\\s+socias\\s*\\(\\s*id\\s*\\)', flags: 'i', msg: 'socia_id tiene que apuntar a socias: `REFERENCES socias(id)`.', title: 'Falta la clave ajena a socias', category: 'comprension' },
      ],
      misconceptions: [{ sql: "CREATE TABLE socias (id INT AUTO_INCREMENT PRIMARY KEY, nombre VARCHAR(60) NOT NULL, ciudad VARCHAR(40), carnet VARCHAR(3)); CREATE TABLE rutas (id INT AUTO_INCREMENT PRIMARY KEY, nombre VARCHAR(60) NOT NULL, km INT); CREATE TABLE salidas (ruta_id INT NOT NULL REFERENCES rutas(id), socia_id INT NOT NULL REFERENCES socias(id), fecha DATE NOT NULL); INSERT INTO socias (nombre, ciudad, carnet) SELECT socia, ciudad, carnet FROM hoja_salidas; INSERT INTO rutas (nombre, km) SELECT ruta, km FROM hoja_salidas; INSERT INTO salidas (ruta_id, socia_id, fecha) SELECT r.id, s.id, h.fecha FROM hoja_salidas h JOIN rutas r ON r.nombre = h.ruta JOIN socias s ON s.nombre = h.socia;", title: 'Socias y rutas repetidas', msg: 'Cada socia y cada ruta tienen que entrar una sola vez: `SELECT DISTINCT` al llenarlas (y UNIQUE en el nombre, para que la base lo impida).', category: 'logica' }],
    },
    hints: [
      { level: 'Orientación', text: 'Tres pasos, como en la lección: crear las tablas, llenar socias y rutas sin repetidos y, al final, salidas con los ids.' },
      { level: 'Razonamiento', text: 'Socias y rutas: `INSERT … SELECT DISTINCT`. Para salidas, une la hoja con rutas y con socias por el nombre, y quédate con los ids: `SELECT r.id, s.id, h.fecha FROM hoja_salidas h JOIN rutas r ON r.nombre = h.ruta JOIN socias s ON s.nombre = h.socia`.' },
      { level: 'Pseudocódigo', text: 'CREAR socias, rutas, salidas (con sus claves)\nINSERTAR EN socias SIN REPETIDOS (socia, ciudad, carnet) de la hoja\nINSERTAR EN rutas SIN REPETIDOS (ruta, km) de la hoja\nINSERTAR EN salidas (id de la ruta, id de la socia, fecha)\n  uniendo la hoja con rutas y socias por el nombre', pre: true },
      { level: 'Ayuda técnica', text: '`INSERT INTO salidas (ruta_id, socia_id, fecha) SELECT r.id, s.id, h.fecha FROM hoja_salidas h JOIN rutas r ON r.nombre = h.ruta JOIN socias s ON s.nombre = h.socia;`' },
    ],
    solution: { code: "CREATE TABLE socias (\n  id     INT AUTO_INCREMENT PRIMARY KEY,\n  nombre VARCHAR(60) NOT NULL UNIQUE,\n  ciudad VARCHAR(40),\n  carnet VARCHAR(3)\n);\nCREATE TABLE rutas (\n  id     INT AUTO_INCREMENT PRIMARY KEY,\n  nombre VARCHAR(60) NOT NULL UNIQUE,\n  km     INT\n);\nCREATE TABLE salidas (\n  ruta_id  INT NOT NULL REFERENCES rutas(id),\n  socia_id INT NOT NULL REFERENCES socias(id),\n  fecha    DATE NOT NULL,\n  PRIMARY KEY (ruta_id, socia_id, fecha)\n);\n\nINSERT INTO socias (nombre, ciudad, carnet)\nSELECT DISTINCT socia, ciudad, carnet FROM hoja_salidas;\n\nINSERT INTO rutas (nombre, km)\nSELECT DISTINCT ruta, km FROM hoja_salidas;\n\nINSERT INTO salidas (ruta_id, socia_id, fecha)\nSELECT r.id, s.id, h.fecha\nFROM hoja_salidas h\nJOIN rutas r  ON r.nombre = h.ruta\nJOIN socias s ON s.nombre = h.socia;", explanation: 'Cada dato queda en un solo sitio: la ciudad en socias, los km en rutas y, en salidas, solo la relación y su fecha. Uniendo las tres tablas se recupera la hoja original, sin ninguna de sus anomalías.' },
    wrongs: [{ code: "CREATE TABLE socias (id INT AUTO_INCREMENT PRIMARY KEY, nombre VARCHAR(60) NOT NULL, ciudad VARCHAR(40), carnet VARCHAR(3)); CREATE TABLE rutas (id INT AUTO_INCREMENT PRIMARY KEY, nombre VARCHAR(60) NOT NULL, km INT); CREATE TABLE salidas (ruta_id INT NOT NULL REFERENCES rutas(id), socia_id INT NOT NULL REFERENCES socias(id), fecha DATE NOT NULL); INSERT INTO socias (nombre, ciudad, carnet) SELECT socia, ciudad, carnet FROM hoja_salidas; INSERT INTO rutas (nombre, km) SELECT ruta, km FROM hoja_salidas; INSERT INTO salidas (ruta_id, socia_id, fecha) SELECT r.id, s.id, h.fecha FROM hoja_salidas h JOIN rutas r ON r.nombre = h.ruta JOIN socias s ON s.nombre = h.socia;", category: 'logica' }],
  },
});

export const REVIEW_X3 = [
  { id: 'sql-r-amp-nm', concept: 'sql-diseno', mode: 'choice', question: 'Una relación muchos a muchos se representa con…', options: [{ text: 'una tabla intermedia con dos claves ajenas', correct: true }, { text: 'una clave ajena en cada tabla' }, { text: 'una columna con una lista de ids' }], explain: 'Una lista de ids en una columna rompe la 1FN.' },
  { id: 'sql-r-amp-1n', concept: 'sql-diseno', mode: 'choice', question: 'En una relación uno a muchos (un cliente, muchos pedidos), la clave ajena va…', options: [{ text: 'en el lado «muchos» (pedidos.cliente_id)', correct: true }, { text: 'en el lado «uno» (clientes.pedido_id)' }, { text: 'en una tabla intermedia' }], explain: 'Cada pedido apunta a su cliente.' },
  { id: 'sql-r-amp-anomalia', concept: 'sql-normalizar', mode: 'choice', question: 'Si un dato está repetido en muchas filas y se cambia solo en algunas…', options: [{ text: 'es una anomalía de actualización', correct: true }, { text: 'MariaDB lo corrige solo' }, { text: 'da error' }], explain: 'Por eso cada dato debe estar en un solo sitio.' },
  { id: 'sql-r-amp-vista', concept: 'sql-vistas-indices', mode: 'choice', question: 'Una vista…', options: [{ text: 'guarda una consulta y la ejecuta cada vez que se usa', correct: true }, { text: 'guarda una copia de las filas' }, { text: 'acelera las búsquedas como un índice' }], explain: 'Siempre muestra los datos actuales.' },
  { id: 'sql-r-amp-inyeccion', concept: 'sql-vistas-indices', mode: 'choice', question: 'Contra la inyección SQL…', options: [{ text: 'consultas con parámetros', correct: true }, { text: 'concatenar con cuidado' }, { text: 'un índice' }], explain: 'El valor va aparte y nunca se interpreta como SQL.' },
];
