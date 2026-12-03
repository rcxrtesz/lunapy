// Curso de SQL. Cada módulo vive en su archivo (m1.js, m2.js…) y aquí se reúnen.
//
// Dos partes, como CSS con su Ampliación:
//   · Consultas (el curso): todo lo que sirve para consultar datos, siguiendo W3Schools SQL
//     (SELECT, DISTINCT, WHERE, AND/OR/NOT, ORDER BY, NULL, LIMIT, MIN/MAX, COUNT/SUM/AVG,
//     LIKE y comodines, IN, BETWEEN, alias, JOIN de todo tipo, autouniones, UNION, GROUP BY,
//     HAVING, EXISTS, ANY/ALL, CASE, funciones para NULL, comentarios y operadores) y lo que
//     falta para trabajar de verdad: funciones de texto, números y fechas, subconsultas, WITH
//     (también recursivo), INTERSECT y EXCEPT, funciones de ventana y el orden en que se
//     ejecuta una consulta.
//       1 Bases de datos y SELECT · 2 Filtrar con WHERE · 3 Ordenar y limitar ·
//       4 Funciones (texto, números, fechas, CASE y NULL) · 5 Agrupar y resumir ·
//       6 Unir tablas (JOIN) · 7 Subconsultas, WITH y conjuntos · 8 Análisis con funciones de
//       ventana y proyecto final.
//   · Más allá de las consultas (Ampliación): A1 modificar datos (INSERT, UPDATE, DELETE,
//     transacciones) · A2 crear tablas (tipos, restricciones, claves, ALTER, DROP) ·
//     A3 diseñar una base de datos (relaciones, normalización, vistas, índices).
//
// El curso se escribe en MariaDB. Se ejecuta con SQLite (sql.js) a través de una capa que traduce
// la sintaxis y los tipos de MariaDB (engine/sql-mariadb.js), en un proceso aparte, sobre una copia nueva de una de
// las bases de datos de ejemplo (datos.js) en cada ejecución. Los ejercicios se comprueban
// comparando el resultado con el de una consulta de referencia, también con otros datos
// (engine/sql.js).
import { CONCEPTS_M1, LESSONS_M1, ACTIVITIES_M1, REVIEW_M1 } from './m1.js';
import { CONCEPTS_M2, LESSONS_M2, ACTIVITIES_M2, REVIEW_M2 } from './m2.js';
import { CONCEPTS_M3, LESSONS_M3, ACTIVITIES_M3, REVIEW_M3 } from './m3.js';
import { CONCEPTS_M4, LESSONS_M4, ACTIVITIES_M4, REVIEW_M4 } from './m4.js';
import { CONCEPTS_M5, LESSONS_M5, ACTIVITIES_M5, REVIEW_M5 } from './m5.js';
import { CONCEPTS_M6, LESSONS_M6, ACTIVITIES_M6, REVIEW_M6 } from './m6.js';
import { CONCEPTS_M7, LESSONS_M7, ACTIVITIES_M7, REVIEW_M7 } from './m7.js';
import { CONCEPTS_M8, LESSONS_M8, ACTIVITIES_M8, REVIEW_M8 } from './m8.js';
import { CONCEPTS_X1, LESSONS_X1, ACTIVITIES_X1, REVIEW_X1 } from './x1.js';
import { CONCEPTS_X2, LESSONS_X2, ACTIVITIES_X2, REVIEW_X2 } from './x2.js';
import { CONCEPTS_X3, LESSONS_X3, ACTIVITIES_X3, REVIEW_X3 } from './x3.js';

export { BASES } from './datos.js';

export const CONCEPTS = { ...CONCEPTS_M1, ...CONCEPTS_M2, ...CONCEPTS_M3, ...CONCEPTS_M4, ...CONCEPTS_M5, ...CONCEPTS_M6, ...CONCEPTS_M7, ...CONCEPTS_M8, ...CONCEPTS_X1, ...CONCEPTS_X2, ...CONCEPTS_X3 };

export const MODULES = [
  {
    id: 'sql-m1', num: 1, title: 'Bases de datos y SELECT', book: ['W3Schools · SQL Intro · Syntax · SELECT · SELECT DISTINCT · Aliases · Comments'], cisco: '',
    objectives: ['Entender cómo se organizan los datos en tablas', 'Consultar tablas con SELECT … FROM', 'Elegir, calcular y renombrar columnas', 'Quitar filas repetidas con DISTINCT'],
    prerequisites: ['Ninguno'],
    lessons: [
      { id: 'sql-que-es', title: 'Qué es una base de datos y SQL' },
      { id: 'sql-columnas', title: 'Elegir columnas' },
      { id: 'sql-calcular', title: 'Calcular, renombrar y quitar repetidos' },
      { title: 'Reto del módulo: el catálogo con IVA', challenge: 'sql-reto-catalogo' },
    ],
  },
  {
    id: 'sql-m2', num: 2, title: 'Filtrar con WHERE', book: ['W3Schools · WHERE · AND · OR · NOT · Operators · IN · BETWEEN · LIKE · Wildcards · NULL Values'], cisco: '',
    objectives: ['Quedarse solo con las filas que cumplen una condición', 'Combinar condiciones con AND, OR y NOT', 'Usar IN, BETWEEN y LIKE', 'Tratar bien los valores vacíos (NULL)'],
    prerequisites: ['Módulo 1'],
    lessons: [
      { id: 'sql-where', title: 'Elegir filas con WHERE' },
      { id: 'sql-logica', title: 'Varias condiciones: AND, OR y NOT' },
      { id: 'sql-patrones', title: 'Listas, rangos y patrones: IN, BETWEEN y LIKE' },
      { id: 'sql-null', title: 'Datos vacíos: NULL' },
      { title: 'Reto del módulo: la campaña de correo', challenge: 'sql-reto-campana' },
    ],
  },
  {
    id: 'sql-m3', num: 3, title: 'Ordenar y limitar', book: ['W3Schools · ORDER BY · SELECT TOP / LIMIT / FETCH FIRST'], cisco: '',
    objectives: ['Ordenar el resultado por una o varias columnas', 'Quedarse con los N primeros y paginar', 'Entender en qué orden se ejecuta cada parte de una consulta'],
    prerequisites: ['Módulo 2'],
    lessons: [
      { id: 'sql-order', title: 'Ordenar con ORDER BY' },
      { id: 'sql-limit', title: 'Los primeros: LIMIT y OFFSET' },
      { title: 'Reto del módulo: el escaparate tecnológico', challenge: 'sql-reto-escaparate' },
    ],
  },
  {
    id: 'sql-m4', num: 4, title: 'Funciones: texto, números, fechas y CASE', book: ['W3Schools · SQL Functions · CASE · NULL Functions (IFNULL, ISNULL, COALESCE, NVL)'], cisco: '',
    objectives: ['Transformar textos (mayúsculas, trozos, sustituciones)', 'Redondear, dividir y convertir números', 'Trabajar con fechas: partes, sumas y diferencias', 'Crear columnas con condiciones (CASE) y sustituir los NULL'],
    prerequisites: ['Módulo 3'],
    lessons: [
      { id: 'sql-texto', title: 'Funciones de texto' },
      { id: 'sql-numeros', title: 'Números: redondear, dividir y convertir' },
      { id: 'sql-fechas', title: 'Fechas' },
      { id: 'sql-case', title: 'Decidir con CASE y sustituir los NULL' },
      { title: 'Reto del módulo: el informe de préstamos', challenge: 'sql-reto-prestamos' },
    ],
  },
  {
    id: 'sql-m5', num: 5, title: 'Agrupar y resumir', book: ['W3Schools · MIN and MAX · COUNT · SUM · AVG · GROUP BY · HAVING'], cisco: '',
    objectives: ['Resumir datos con COUNT, SUM, AVG, MIN y MAX', 'Agrupar filas y resumir cada grupo', 'Filtrar grupos con HAVING', 'Conocer el orden completo de ejecución de una consulta'],
    prerequisites: ['Módulo 4'],
    lessons: [
      { id: 'sql-agregados', title: 'Contar, sumar y hacer medias' },
      { id: 'sql-group-by', title: 'Agrupar con GROUP BY' },
      { id: 'sql-having', title: 'Filtrar grupos con HAVING' },
      { title: 'Reto del módulo: el informe por categorías', challenge: 'sql-reto-categorias' },
    ],
  },
  {
    id: 'sql-m6', num: 6, title: 'Unir tablas (JOIN)', book: ['W3Schools · Joins · INNER JOIN · LEFT JOIN · RIGHT JOIN · FULL JOIN · Self Join'], cisco: '',
    objectives: ['Entender las relaciones entre tablas (claves foráneas)', 'Unir tablas con JOIN, LEFT y RIGHT JOIN (y simular FULL JOIN)', 'Encontrar lo que falta', 'Unir varias tablas y resumir sin contar de más'],
    prerequisites: ['Módulo 5'],
    lessons: [
      { id: 'sql-join', title: 'Relaciones y JOIN' },
      { id: 'sql-left-join', title: 'LEFT, RIGHT y FULL JOIN' },
      { id: 'sql-varias-tablas', title: 'Varias tablas y resúmenes' },
      { title: 'Reto del módulo: los mejores clientes', challenge: 'sql-reto-clientes' },
    ],
  },
  {
    id: 'sql-m7', num: 7, title: 'Subconsultas, WITH y conjuntos', book: ['W3Schools · EXISTS · ANY / ALL · UNION · UNION ALL'], cisco: '',
    objectives: ['Filtrar con subconsultas (comparar, IN, EXISTS) y evitar la trampa de NOT IN', 'Usar subconsultas en FROM y en SELECT', 'Escribir consultas por pasos con WITH (y RECURSIVE)', 'Combinar resultados con UNION, INTERSECT y EXCEPT'],
    prerequisites: ['Módulo 6'],
    lessons: [
      { id: 'sql-subconsultas', title: 'Subconsultas en WHERE' },
      { id: 'sql-sub-from', title: 'Subconsultas en FROM y en SELECT' },
      { id: 'sql-with', title: 'WITH: consultas con nombre' },
      { id: 'sql-conjuntos', title: 'Juntar resultados: UNION, INTERSECT y EXCEPT' },
      { title: 'Reto del módulo: por encima de la media', challenge: 'sql-reto-por-encima' },
    ],
  },
  {
    id: 'sql-m8', num: 8, title: 'Funciones de ventana y proyecto final', book: ['Más allá de W3Schools · OVER · PARTITION BY · ROW_NUMBER · RANK · LAG · LEAD'], cisco: '',
    objectives: ['Calcular sobre grupos sin perder las filas con OVER y PARTITION BY', 'Hacer rankings y sacar los N primeros de cada grupo', 'Calcular totales acumulados y comparar con la fila anterior (LAG, LEAD)', 'Construir un informe real por pasos'],
    prerequisites: ['Módulo 7'],
    lessons: [
      { id: 'sql-ventana', title: 'Funciones de ventana y rankings' },
      { id: 'sql-acumulados', title: 'Acumulados, LAG y LEAD' },
      { id: 'sql-proyecto', title: 'Proyecto final: el informe de ventas' },
    ],
  },
  // ---------- Ampliación: modificar datos, crear tablas y diseño ----------
  {
    id: 'sql-x1', num: 'A1', ampliacion: true, title: 'Modificar datos', book: ['W3Schools · INSERT INTO · NULL Values · UPDATE · DELETE · INSERT INTO SELECT · SELECT INTO'], cisco: '',
    objectives: ['Añadir filas con INSERT INTO (una, varias o desde una consulta)', 'Cambiar y borrar filas con UPDATE y DELETE sin llevarte sustos', 'Entender las restricciones que protegen los datos', 'Agrupar cambios en transacciones con BEGIN, COMMIT y ROLLBACK'],
    prerequisites: ['Parte de Consultas (módulos 1 a 8)'],
    lessons: [
      { id: 'sql-amp-insertar', title: 'Insertar filas: INSERT INTO' },
      { id: 'sql-amp-modificar', title: 'Modificar y borrar: UPDATE y DELETE' },
      { id: 'sql-amp-transacciones', title: 'Transacciones: todo o nada' },
      { title: 'Reto de ampliación: registrar un pedido completo', challenge: 'sql-reto-pedido-nuevo' },
    ],
  },
  {
    id: 'sql-x2', num: 'A2', ampliacion: true, title: 'Crear tablas', book: ['W3Schools · CREATE TABLE · Data Types · Constraints · PRIMARY KEY · FOREIGN KEY · CHECK · DEFAULT · Auto Increment · ALTER TABLE · DROP TABLE'], cisco: '',
    objectives: ['Crear tablas con CREATE TABLE y elegir los tipos de datos', 'Proteger los datos con NOT NULL, UNIQUE, DEFAULT y CHECK', 'Enlazar tablas con claves primarias y ajenas (y ON DELETE)', 'Cambiar y borrar tablas con ALTER TABLE y DROP TABLE'],
    prerequisites: ['Ampliación A1'],
    lessons: [
      { id: 'sql-amp-crear', title: 'Crear tablas y tipos de datos' },
      { id: 'sql-amp-claves', title: 'Restricciones y claves' },
      { id: 'sql-amp-alter', title: 'Cambiar y borrar tablas' },
      { title: 'Reto de ampliación: el cuaderno del taller', challenge: 'sql-reto-revisiones' },
    ],
  },
  {
    id: 'sql-x3', num: 'A3', ampliacion: true, title: 'Diseñar una base de datos', book: ['W3Schools · Views · CREATE INDEX · SQL Injection · Prepared Statements', 'Más: relaciones y normalización'], cisco: '',
    objectives: ['Representar relaciones uno a muchos y muchos a muchos', 'Normalizar: repartir los datos para evitar anomalías', 'Guardar consultas como vistas y acelerar búsquedas con índices', 'Protegerte de la inyección SQL'],
    prerequisites: ['Ampliación A2'],
    lessons: [
      { id: 'sql-amp-relaciones', title: 'Relaciones entre tablas' },
      { id: 'sql-amp-normalizar', title: 'Normalizar: cada dato en su sitio' },
      { id: 'sql-amp-vistas', title: 'Vistas, índices y seguridad' },
      { title: 'Reto de ampliación: adiós a la hoja de cálculo', challenge: 'sql-reto-normalizar' },
    ],
  },
];

export const LESSONS = [...LESSONS_M1, ...LESSONS_M2, ...LESSONS_M3, ...LESSONS_M4, ...LESSONS_M5, ...LESSONS_M6, ...LESSONS_M7, ...LESSONS_M8, ...LESSONS_X1, ...LESSONS_X2, ...LESSONS_X3];
export const ACTIVITIES = { ...ACTIVITIES_M1, ...ACTIVITIES_M2, ...ACTIVITIES_M3, ...ACTIVITIES_M4, ...ACTIVITIES_M5, ...ACTIVITIES_M6, ...ACTIVITIES_M7, ...ACTIVITIES_M8, ...ACTIVITIES_X1, ...ACTIVITIES_X2, ...ACTIVITIES_X3 };
export const REVIEW_ITEMS = [...REVIEW_M1, ...REVIEW_M2, ...REVIEW_M3, ...REVIEW_M4, ...REVIEW_M5, ...REVIEW_M6, ...REVIEW_M7, ...REVIEW_M8, ...REVIEW_X1, ...REVIEW_X2, ...REVIEW_X3];

export const MAPA = {
  intro: 'Aprende a preguntarle cosas a una base de datos con SQL: elegir, filtrar, ordenar, resumir y cruzar datos de varias tablas. Primero, todo lo necesario para consultar (siguiendo el temario de W3Schools y algo más); después, en la Ampliación, modificar datos y diseñar tus propias tablas. Todo en MariaDB, la base de datos libre que usan muchísimas webs (y que es casi igual que MySQL).',
  estado: 'Curso completo: Consultas (8 módulos) y Ampliación (3 módulos); de momento solo en español.',
};

export const LAB = {
  intro: 'SQL de MariaDB ejecutándose en tu navegador, sin servidor, aislado en un proceso independiente y con límite de tiempo. Elige una base de datos de ejemplo: cada ejecución parte de sus datos originales, así que puedes probar lo que quieras sin miedo a estropear nada. Tu código se guarda automáticamente.',
  ejemplos: [
    { name: 'Todos los clientes', code: '-- Escribe tu consulta y pulsa Ejecutar (o Ctrl+Intro)\nSELECT * FROM clientes;\n', pagina: 'tienda' },
    { name: 'Precios con IVA', code: 'SELECT nombre, precio, precio * 1.21 AS precio_con_iva\nFROM productos;\n', pagina: 'tienda' },
    { name: 'Libros y autores', code: 'SELECT libros.titulo, autores.nombre AS autor\nFROM libros\nJOIN autores ON autores.id = libros.autor_id;\n', pagina: 'biblioteca' },
    { name: 'Motos por marca', code: 'SELECT marca, COUNT(*) AS motos, AVG(cc) AS cc_media\nFROM motos\nGROUP BY marca\nORDER BY motos DESC;\n', pagina: 'motos' },
    { name: 'Provoca un error', code: '-- Ejecuta y lee cómo se explica el error.\nSELECT nombre, precio, FROM productos;\n', pagina: 'tienda', error: true },
  ],
  chuleta: [
    ['SELECT a, b FROM t;', 'columnas a y b de la tabla t'],
    ['SELECT * FROM t;', 'todas las columnas'],
    ['SELECT DISTINCT a FROM t;', 'sin filas repetidas'],
    ['precio * 1.21 AS con_iva', 'columna calculada con nombre'],
    ["CONCAT(nombre, ' ', ciudad)", 'unir textos'],
    ['WHERE a > 5 AND b = \'x\'', 'filtrar filas'],
    ['ORDER BY a DESC LIMIT 5', 'ordenar y quedarse con 5'],
    ['-- comentario', 'no se ejecuta'],
  ],
};
