// SQL · Consultas · Módulo 4 · Funciones: texto, números, fechas, CASE y NULL.
// W3Schools: Functions (string, numeric, date) · CASE · NULL Functions (IFNULL, ISNULL, COALESCE, NVL).
// Además: las particularidades de MariaDB (LENGTH en bytes, CONCAT con NULL, DIV, DATE_ADD con INTERVAL).
// Requisito: módulo 3.
import { conBase, OTROS_DATOS } from './comun.js';

export const CONCEPTS_M4 = {
  'sql-f-texto': { name: 'Funciones de texto', short: 'Texto' },
  'sql-f-numeros': { name: 'Funciones y operaciones con números', short: 'Números' },
  'sql-f-fechas': { name: 'Fechas: YEAR, DATE_ADD y DATEDIFF', short: 'Fechas' },
  'sql-case': { name: 'Decidir con CASE e IF', short: 'CASE' },
  'sql-f-null': { name: 'Sustituir NULL: COALESCE, IFNULL y NULLIF', short: 'COALESCE' },
};

// ===================================================================== 4.1
const L_TEXTO = {
  id: 'sql-texto', moduleId: 'sql-m4', code: '4.1', title: 'Funciones de texto', minutes: 30, bonusXp: 30,
  teaser: 'Mayúsculas, longitud, trozos de un texto, buscar y sustituir… Las funciones de texto preparan los datos para mostrarlos o compararlos.',
  celebration: 'Ya transformas textos con UPPER, LOWER, CHAR_LENGTH, SUBSTR, INSTR, REPLACE, TRIM y CONCAT, y sabes por qué LENGTH cuenta bytes.',
  objectives: ['Pasar a mayúsculas y minúsculas con UPPER y LOWER', 'Medir un texto con CHAR_LENGTH (y saber qué mide LENGTH)', 'Sacar trozos con SUBSTR y buscar con INSTR', 'Sustituir con REPLACE, limpiar con TRIM y unir con CONCAT'],
  prerequisites: ['Módulo 3'],
  steps: [
    {
      id: 'mayusculas', title: 'Mayúsculas, minúsculas y longitud', concepts: ['sql-f-texto'],
      blocks: [
        { type: 'p', text: 'Una **función** recibe valores entre paréntesis y devuelve otro. Se usa como una columna calculada, y se aplica a cada fila:' },
        { type: 'code', run: true, code: 'SELECT nombre, UPPER(nombre), LOWER(nombre), CHAR_LENGTH(nombre)\nFROM socias;', pagina: 'motos' },
        { type: 'p', text: 'Las funciones también sirven en WHERE. Por ejemplo, para buscar los nombres largos:' },
        { type: 'code', run: true, code: 'SELECT nombre\nFROM clientes\nWHERE CHAR_LENGTH(nombre) > 11;', pagina: 'tienda' },
        { type: 'callout', tone: 'warn', title: 'LENGTH cuenta bytes, no letras', text: "En MariaDB, `CHAR_LENGTH` cuenta **caracteres** y `LENGTH` cuenta **bytes**. Con el juego de caracteres habitual (utf8mb4), una letra con tilde o la ñ ocupan 2 bytes: `LENGTH('Núñez')` da 7 y `CHAR_LENGTH('Núñez')` da 5. Para contar letras, usa CHAR_LENGTH." },
        { type: 'code', run: true, code: "SELECT UPPER('Pérez'), LOWER('ÁNGEL'), LENGTH('Núñez'), CHAR_LENGTH('Núñez');", pagina: 'tienda' },
        {
          type: 'check', id: 'sql-q-length', concept: 'sql-f-texto', mode: 'text',
          question: '¿Qué devuelve `CHAR_LENGTH(\'Moonix\')`?', answer: '6',
          explain: 'CHAR_LENGTH cuenta los caracteres: M-o-o-n-i-x. Como no hay tildes, LENGTH también daría 6.',
        },
      ],
    },
    {
      id: 'trozos', title: 'Trozos de un texto: SUBSTR e INSTR', concepts: ['sql-f-texto'],
      blocks: [
        { type: 'p', text: '`SUBSTR(texto, inicio, longitud)` (o `SUBSTRING`, que es lo mismo) saca un trozo. **Las posiciones empiezan en 1** (no en 0 como en Python o JavaScript). Si no pones la longitud, llega hasta el final. `LEFT(texto, n)` y `RIGHT(texto, n)` sacan los n primeros o los n últimos:' },
        { type: 'code', run: true, code: 'SELECT nombre,\n       SUBSTR(nombre, 1, 1) AS inicial,\n       LEFT(email, 3) AS email_corto\nFROM clientes;', pagina: 'tienda' },
        { type: 'p', text: '`INSTR(texto, buscado)` dice en qué posición aparece algo (0 si no está). Combinadas, separan el nombre del apellido en el primer espacio:' },
        { type: 'code', run: true, code: "SELECT nombre,\n       SUBSTR(nombre, 1, INSTR(nombre, ' ') - 1) AS nombre_pila,\n       SUBSTR(nombre, INSTR(nombre, ' ') + 1) AS apellido\nFROM clientes;", pagina: 'tienda' },
        {
          type: 'check', id: 'sql-q-substr', concept: 'sql-f-texto', mode: 'text',
          question: "¿Qué devuelve `SUBSTR('Kawasaki', 1, 4)`?", answer: 'Kawa',
          explain: 'Desde la posición 1 (la primera letra), 4 caracteres.',
        },
      ],
    },
    {
      id: 'sustituir', title: 'Sustituir, limpiar y unir', concepts: ['sql-f-texto'],
      blocks: [
        { type: 'p', text: '`REPLACE(texto, buscado, nuevo)` cambia cada aparición de un texto por otro. `TRIM` quita los espacios del principio y del final (y `LTRIM`, `RTRIM`, solo de un lado):' },
        { type: 'code', run: true, code: "SELECT email, REPLACE(email, '@correo.es', '@moonix.es') AS email_nuevo\nFROM clientes\nORDER BY id;", pagina: 'tienda' },
        { type: 'code', run: true, code: "SELECT CONCAT('[', TRIM('   hola  '), ']') AS limpio;", pagina: 'tienda' },
        { type: 'callout', tone: 'info', title: '¿Por qué ORDER BY id?', text: 'Sin ORDER BY, la base de datos puede recorrer la tabla en el orden que le resulte más cómodo (por ejemplo, el de un índice). El orden «natural» no está garantizado: si importa, ordena.' },
        { type: 'p', text: '`CONCAT_WS(separador, a, b, …)` une con un separador entre cada pieza y, a diferencia de CONCAT, **se salta los NULL**:' },
        { type: 'code', run: true, code: "SELECT nombre,\n       CONCAT(nombre, ', ', ciudad) AS con_concat,\n       CONCAT_WS(', ', nombre, ciudad) AS con_concat_ws\nFROM clientes;", pagina: 'tienda' },
        {
          type: 'more', summary: 'Unir textos en otras bases de datos', items: [
            "En MariaDB y MySQL, `CONCAT('a', NULL, 'b')` da NULL: si una pieza falta, se pierde todo.",
            "En PostgreSQL y SQL Server, CONCAT se salta los NULL y daría `'ab'`.",
            "SQLite, PostgreSQL y Oracle también unen con `'a' || 'b'`; en MariaDB `||` es OR y no sirve para unir.",
          ],
        },
        {
          type: 'check', id: 'sql-q-replace', concept: 'sql-f-texto', mode: 'text',
          question: "¿Qué devuelve `REPLACE('2025-10-03', '-', '/')`?", answer: '2025/10/03',
          explain: 'Sustituye **cada** guion por una barra.',
        },
      ],
    },
    { id: 'a1', activity: 'sql-texto-predict' },
    { id: 'a2', activity: 'sql-texto-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`UPPER` y `LOWER`; `CHAR_LENGTH` cuenta caracteres y `LENGTH` cuenta bytes (una tilde o una ñ cuentan 2).',
    '`SUBSTR(t, inicio, n)`: las posiciones empiezan en 1. `INSTR(t, x)`: posición de x (0 si no está).',
    '`REPLACE(t, viejo, nuevo)` sustituye cada aparición; `TRIM` quita espacios de los extremos.',
    '`CONCAT` con un NULL da NULL; `CONCAT_WS(sep, …)` une con separador y se salta los NULL.',
    'Las funciones sirven en SELECT y también en WHERE.',
  ],
};

// ===================================================================== 4.2
const L_NUMEROS = {
  id: 'sql-numeros', moduleId: 'sql-m4', code: '4.2', title: 'Números: redondear, dividir y convertir', minutes: 25, bonusXp: 25,
  teaser: 'Precios con dos decimales, cajas completas y unidades sueltas, porcentajes… Para calcular bien hay que conocer cómo divide y redondea MariaDB.',
  celebration: 'Ya redondeas con ROUND, separas cocientes y restos con DIV y %, y conviertes tipos con CAST.',
  objectives: ['Redondear con ROUND, y quitar decimales con TRUNCATE, FLOOR y CEIL', 'Usar la división entera (DIV) y el resto (% o MOD)', 'Convertir tipos con CAST', 'Calcular valores absolutos con ABS'],
  prerequisites: ['Lección 4.1'],
  steps: [
    {
      id: 'round', title: 'Redondear con ROUND', concepts: ['sql-f-numeros'],
      blocks: [
        { type: 'p', text: '`ROUND(número, decimales)` redondea. Sin decimales, redondea al entero. Los precios con IVA, con dos decimales:' },
        { type: 'code', run: true, code: 'SELECT nombre, precio,\n       ROUND(precio * 1.21, 2) AS precio_iva\nFROM productos;', pagina: 'tienda' },
        { type: 'code', run: true, code: 'SELECT ROUND(59.9), ROUND(2.5), ROUND(-2.5), ROUND(3.14159, 3);', pagina: 'tienda' },
        { type: 'p', text: 'Los medios (2.5) se redondean alejándose del cero: 3 y −3. Si lo que quieres es **cortar** los decimales sin redondear, usa `TRUNCATE(x, n)`; y para bajar o subir al entero, `FLOOR` y `CEIL`:' },
        { type: 'code', run: true, code: 'SELECT TRUNCATE(59.97, 1), FLOOR(59.9), CEIL(59.1);', pagina: 'tienda' },
        {
          type: 'check', id: 'sql-q-round', concept: 'sql-f-numeros', mode: 'text',
          question: '¿Qué devuelve `ROUND(7.456, 1)`?', answer: '7.5',
          explain: 'Un decimal: 7.456 queda más cerca de 7.5 que de 7.4.',
        },
      ],
    },
    {
      id: 'division', title: 'Dividir, resto y CAST', concepts: ['sql-f-numeros'],
      blocks: [
        { type: 'p', text: 'Recuerda: en MariaDB, `/` siempre da decimales (`7 / 2` es 3.5). Para repartir en partes completas está la **división entera** `DIV`, y con `%` (o `MOD`) obtienes el **resto**. ¿Cuántas cajas de 12 se llenan con el stock, y cuántas unidades quedan sueltas?' },
        { type: 'code', run: true, code: 'SELECT nombre, stock,\n       stock DIV 12 AS cajas,\n       stock % 12 AS sueltas\nFROM productos;', pagina: 'tienda' },
        { type: 'p', text: '**CAST(valor AS tipo)** convierte de un tipo a otro: a número entero con `SIGNED`, a número con decimales con `DECIMAL(dígitos, decimales)` o a texto con `CHAR`:' },
        { type: 'code', run: true, code: "SELECT 7 / 2, 7 DIV 2, MOD(7, 2), CAST('42' AS SIGNED) + 1, CAST(7 AS CHAR), ABS(-3);", pagina: 'tienda' },
        { type: 'callout', tone: 'info', title: '3.5 o 3.5000', text: 'En el servidor de MariaDB, `7 / 2` se muestra como `3.5000`: añade 4 decimales a las divisiones. Aquí verás `3.5`, que es el mismo número.' },
        {
          type: 'more', summary: 'En otras bases de datos', items: [
            'PostgreSQL, SQL Server y SQLite dan división entera con dos enteros (`7 / 2` es 3); MariaDB, MySQL y Oracle dan decimales.',
            '`DIV` solo existe en MariaDB y MySQL.',
            'Los nombres de los tipos de CAST cambian: `INTEGER` y `REAL` en SQLite, `INT` y `NUMERIC` en PostgreSQL…',
          ],
        },
        {
          type: 'check', id: 'sql-q-resto', concept: 'sql-f-numeros', mode: 'text',
          question: 'El Ratón ergonómico tiene 40 unidades en stock. ¿Cuántas **sueltas** quedan tras llenar cajas de 12 (`stock % 12`)?', answer: '4',
          explain: '3 cajas de 12 son 36; sobran 4.',
        },
      ],
    },
    { id: 'a1', activity: 'sql-numeros-complete' },
    { id: 'a2', activity: 'sql-numeros-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`ROUND(x, n)` redondea a n decimales; los medios se alejan del cero.',
    '`TRUNCATE(x, n)` corta decimales sin redondear; `FLOOR` y `CEIL` bajan y suben al entero.',
    'En MariaDB `/` da decimales; `DIV` es la división entera y `%` o `MOD` da el resto.',
    '`CAST(x AS SIGNED)`, `CAST(x AS DECIMAL(8,2))`, `CAST(x AS CHAR)`.',
    '`ABS(x)`: valor absoluto.',
  ],
};

// ===================================================================== 4.3
const L_FECHAS = {
  id: 'sql-fechas', moduleId: 'sql-m4', code: '4.3', title: 'Fechas', minutes: 30, bonusXp: 30,
  teaser: 'Cuánto tardó en volver un libro, qué pedidos son de octubre, qué día vence un plazo… MariaDB tiene el tipo DATE y muchas funciones para trabajar con fechas.',
  celebration: 'Ya sacas partes de una fecha, la escribes a tu manera, sumas días y meses y calculas cuántos días hay entre dos fechas.',
  objectives: ['Sacar el año, el mes o el día con YEAR, MONTH y DAY', 'Dar formato a una fecha con DATE_FORMAT', 'Sumar y restar tiempo con DATE_ADD y DATE_SUB', 'Calcular días entre fechas con DATEDIFF'],
  prerequisites: ['Lección 4.2'],
  steps: [
    {
      id: 'partes', title: 'Partes de una fecha: YEAR, MONTH y DATE_FORMAT', concepts: ['sql-f-fechas'],
      blocks: [
        { type: 'p', text: 'Las columnas de tipo `DATE` guardan fechas con el formato `AAAA-MM-DD`. `YEAR`, `MONTH` y `DAY` sacan sus partes **como números**; `DAYOFWEEK` da el día de la semana (1 = domingo, 7 = sábado):' },
        { type: 'code', run: true, code: 'SELECT id, fecha,\n       YEAR(fecha) AS anio,\n       MONTH(fecha) AS mes,\n       DAY(fecha) AS dia\nFROM pedidos;', pagina: 'tienda' },
        { type: 'p', text: 'Como son números, se comparan con números: pedidos de octubre.' },
        { type: 'code', run: true, code: 'SELECT id, fecha\nFROM pedidos\nWHERE MONTH(fecha) = 10;', pagina: 'tienda' },
        { type: 'p', text: '`DATE_FORMAT(fecha, formato)` escribe la fecha como quieras: `%d` el día, `%m` el mes, `%Y` el año con cuatro cifras, `%M` el nombre del mes y `%W` el del día de la semana. Con `SET lc_time_names = \'es_ES\'` los nombres salen en español:' },
        { type: 'code', run: true, code: "SET lc_time_names = 'es_ES';\nSELECT id, DATE_FORMAT(fecha, '%d/%m/%Y') AS fecha_es,\n       DATE_FORMAT(fecha, '%W, %e de %M') AS larga\nFROM pedidos;", pagina: 'tienda' },
        {
          type: 'check', id: 'sql-q-strftime', concept: 'sql-f-fechas', mode: 'text',
          question: "¿Qué devuelve `DATE_FORMAT('2025-10-03', '%d/%m/%Y')`?", answer: '03/10/2025',
          explain: '`%d` el día, `%m` el mes y `%Y` el año, separados por barras.',
        },
      ],
    },
    {
      id: 'calcular', title: 'Sumar tiempo y contar días', concepts: ['sql-f-fechas'],
      blocks: [
        { type: 'p', text: '`DATE_ADD(fecha, INTERVAL n unidad)` suma tiempo y `DATE_SUB` lo resta. La unidad va en singular: `DAY`, `WEEK`, `MONTH`, `YEAR`… `LAST_DAY(fecha)` da el último día de su mes, y `CURDATE()` es la fecha de hoy (`NOW()`, la fecha y la hora):' },
        { type: 'code', run: true, code: "SELECT DATE_ADD('2025-03-02', INTERVAL 30 DAY) AS plazo,\n       DATE_SUB('2025-03-02', INTERVAL 1 YEAR) AS hace_un_anio,\n       LAST_DAY('2025-02-10') AS fin_de_mes,\n       CURDATE() AS hoy;", pagina: 'tienda' },
        { type: 'p', text: '`DATEDIFF(fin, inicio)` cuenta los días que hay entre dos fechas (la más reciente va **primero**). ¿Cuánto duró cada préstamo devuelto?' },
        { type: 'code', run: true, code: 'SELECT id, fecha_salida, fecha_devolucion,\n       DATEDIFF(fecha_devolucion, fecha_salida) AS dias\nFROM prestamos\nWHERE fecha_devolucion IS NOT NULL;', pagina: 'biblioteca' },
        { type: 'callout', tone: 'info', title: 'Sumar meses', text: "`DATE_ADD('2025-01-31', INTERVAL 1 MONTH)` da `2025-02-28`: como el 31 de febrero no existe, MariaDB se queda en el último día de febrero. Para contar meses o años completos entre dos fechas, usa `TIMESTAMPDIFF(MONTH, inicio, fin)`." },
        {
          type: 'more', summary: 'En otras bases de datos', items: [
            'SQL Server también tiene `YEAR`, `MONTH` y `DAY`; PostgreSQL usa `EXTRACT(YEAR FROM fecha)` (que también funciona en MariaDB).',
            "Hoy: `CURDATE()` (MariaDB y MySQL), `GETDATE()` (SQL Server), `CURRENT_DATE` (estándar, también en MariaDB).",
            "Diferencia en días: en PostgreSQL basta con restar las fechas; en SQLite, `julianday(fin) - julianday(inicio)`. En MariaDB, restar dos fechas con `-` **no** da días: usa DATEDIFF.",
          ],
        },
        {
          type: 'check', id: 'sql-q-julianday', concept: 'sql-f-fechas', mode: 'text',
          question: "¿Cuántos días devuelve `DATEDIFF('2025-12-01', '2025-11-01')`?", answer: '30',
          explain: 'Noviembre tiene 30 días.',
        },
      ],
    },
    { id: 'a1', activity: 'sql-fechas-predict' },
    { id: 'a2', activity: 'sql-fechas-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Las fechas `DATE` se escriben `\'AAAA-MM-DD\'` y se ordenan y comparan bien.',
    '`YEAR(f)`, `MONTH(f)`, `DAY(f)`: partes de una fecha (números). `DATE_FORMAT(f, \'%d/%m/%Y\')`: escribirla a tu manera.',
    '`DATE_ADD(f, INTERVAL 30 DAY)`, `DATE_SUB(f, INTERVAL 1 MONTH)`: sumar y restar tiempo. `CURDATE()`: hoy.',
    '`DATEDIFF(fin, inicio)`: días entre dos fechas.',
  ],
};

// ===================================================================== 4.4
const L_CASE = {
  id: 'sql-case', moduleId: 'sql-m4', code: '4.4', title: 'Decidir con CASE y sustituir los NULL', minutes: 30, bonusXp: 30,
  teaser: 'Convertir un número en una etiqueta («Agotado», «Últimas unidades»), poner «Sin ciudad» donde no hay dato o evitar dividir entre cero: CASE y las funciones para NULL.',
  celebration: 'Ya calculas etiquetas con CASE e IF y controlas los NULL con COALESCE, IFNULL y NULLIF.',
  objectives: ['Crear columnas con condiciones usando CASE WHEN', 'Usar IF para una condición sencilla', 'Sustituir NULL con COALESCE e IFNULL', 'Evitar divisiones entre cero con NULLIF'],
  prerequisites: ['Lección 4.3'],
  steps: [
    {
      id: 'case', title: 'CASE: un «si…, entonces…» por fila', concepts: ['sql-case'],
      blocks: [
        { type: 'p', text: '**CASE** comprueba las condiciones **en orden** y devuelve el valor de la **primera** que se cumple; si no se cumple ninguna, el de ELSE (o NULL si no hay ELSE). Siempre termina en **END**:' },
        { type: 'code', run: true, code: "SELECT nombre, stock,\n       CASE\n         WHEN stock = 0 THEN 'Agotado'\n         WHEN stock < 10 THEN 'Últimas unidades'\n         ELSE 'Disponible'\n       END AS disponibilidad\nFROM productos;", pagina: 'tienda' },
        { type: 'p', text: 'El orden importa: un producto con stock 0 también cumple `stock < 10`, pero se queda con la primera condición que se cumple. Para una sola condición, **IF(condición, si_se_cumple, si_no)** es más corto:' },
        { type: 'code', run: true, code: "SELECT nombre, IF(stock > 0, 'sí', 'no') AS hay_stock\nFROM productos;", pagina: 'tienda' },
        { type: 'p', text: 'CASE también sirve dentro de ORDER BY o WHERE. Qué carnet hace falta para cada moto:' },
        { type: 'code', run: true, code: "SELECT modelo, cc,\n       CASE WHEN cc <= 125 THEN 'A1'\n            WHEN cc <= 500 THEN 'A2'\n            ELSE 'A' END AS carnet\nFROM motos;", pagina: 'motos' },
        {
          type: 'check', id: 'sql-q-case', concept: 'sql-case', mode: 'choice',
          question: "Con `CASE WHEN cc <= 500 THEN 'A2' WHEN cc <= 125 THEN 'A1' ELSE 'A' END`, ¿qué sale para una moto de 125 cc?",
          options: [
            { text: 'A2: ya cumple la primera condición', correct: true },
            { text: 'A1', why: 'CASE se queda con la **primera** condición que se cumple, y 125 <= 500 ya es cierto. Las condiciones más estrictas van primero.' },
            { text: 'A', why: 'ELSE solo se usa si no se cumple ninguna condición.' },
          ],
        },
      ],
    },
    {
      id: 'null', title: 'COALESCE, IFNULL y NULLIF', concepts: ['sql-f-null'],
      blocks: [
        { type: 'p', text: '`COALESCE(a, b, c…)` devuelve el **primer valor que no es NULL**. Con dos valores es igual que `IFNULL(a, b)`. Sirve para poner un valor por defecto donde falta el dato:' },
        { type: 'code', run: true, code: "SELECT nombre,\n       COALESCE(ciudad, 'Sin ciudad') AS ciudad,\n       IFNULL(email, '(sin email)') AS email\nFROM clientes;", pagina: 'tienda' },
        { type: 'p', text: '¿Recuerdas la frase que se perdía al unir con NULL en el módulo 1? Así se arregla:' },
        { type: 'code', run: true, code: "SELECT CONCAT(nombre, ' vive en ', COALESCE(ciudad, 'un lugar desconocido')) AS frase\nFROM clientes;", pagina: 'tienda' },
        { type: 'p', text: '`NULLIF(a, b)` hace lo contrario: devuelve NULL **si a y b son iguales** (si no, devuelve a). El uso típico es no dividir entre cero: dividir entre NULL da NULL. MariaDB ya da NULL (con un aviso) al dividir entre 0, pero en otras bases de datos es un error, así que NULLIF deja la consulta clara y vale en todas:' },
        { type: 'code', run: true, code: 'SELECT nombre, precio, stock,\n       precio / NULLIF(stock, 0) AS precio_por_unidad_en_stock\nFROM productos\nWHERE stock < 10;', pagina: 'tienda' },
        {
          type: 'more', summary: 'En otras bases de datos', items: [
            'COALESCE es estándar y funciona en todas.',
            'Equivalentes de IFNULL: `ISNULL(a, b)` en SQL Server y `NVL(a, b)` en Oracle.',
            '`IF(cond, a, b)` es de MariaDB y MySQL; SQL Server y SQLite usan `IIF(cond, a, b)`, que en MariaDB no existe. CASE funciona en todas.',
          ],
        },
        {
          type: 'check', id: 'sql-q-coalesce', concept: 'sql-f-null', mode: 'text',
          question: "¿Qué devuelve `COALESCE(NULL, NULL, 'tercero', 'cuarto')`?", answer: 'tercero',
          explain: 'El primer valor que no es NULL.',
        },
      ],
    },
    { id: 'a1', activity: 'sql-case-build' },
    { id: 'a2', activity: 'sql-case-fix' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`CASE WHEN … THEN … ELSE … END`: el valor de la primera condición que se cumple.',
    '`IF(cond, si, no)` para una sola condición.',
    '`COALESCE(a, b, …)`: el primer valor no NULL. `IFNULL(a, b)` con dos.',
    '`NULLIF(a, b)`: NULL si son iguales; útil para no dividir entre cero.',
  ],
};

export const LESSONS_M4 = [L_TEXTO, L_NUMEROS, L_FECHAS, L_CASE];

export const ACTIVITIES_M4 = conBase({
  // ---------- 4.1
  'sql-texto-predict': {
    id: 'sql-texto-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'Texto',
    title: 'Apellidos en mayúsculas', difficulty: 2, xp: 15, concepts: ['sql-f-texto'], pagina: 'tienda',
    prompt: '**¿Qué devuelve** esta consulta en MariaDB (con utf8mb4, el juego de caracteres habitual)?',
    code: "SELECT UPPER('Pérez'), LENGTH('Pérez'), CHAR_LENGTH('Pérez');",
    options: [
      { text: 'PÉREZ, 6, 5', correct: true },
      { text: 'PÉREZ, 5, 5', concept: 'sql-f-texto', why: 'LENGTH cuenta **bytes**, y la «é» ocupa 2. El que cuenta letras es CHAR_LENGTH.' },
      { text: 'PéREZ, 6, 5', concept: 'sql-f-texto', why: 'Eso pasaría en SQLite, que no pasa a mayúsculas las letras con tilde. MariaDB sí: «É».' },
      { text: 'Da error por la tilde', concept: 'sql-f-texto', why: 'No hay error: las tildes se manejan sin problema.' },
    ],
    explain: ['UPPER pasa a mayúsculas también las letras con tilde: «PÉREZ».', 'LENGTH cuenta bytes: P-é-r-e-z son 5 letras, pero la «é» ocupa 2 bytes → 6.', 'CHAR_LENGTH cuenta caracteres → 5.'],
  },
  'sql-texto-build': {
    id: 'sql-texto-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'Texto',
    title: 'Nombres de usuario', difficulty: 3, xp: 30, concepts: ['sql-f-texto'], pagina: 'tienda',
    statement: 'Cada cliente tendrá un nombre de usuario formado por la **inicial del nombre** seguida del **apellido**, todo en **minúsculas**: «Ana Torres» → `atorres`. Muestra el `nombre` y el nombre de usuario en una columna llamada `usuario`.',
    starter: '-- Escribe aquí tu consulta\n',
    spec: { solucion: "SELECT nombre, LOWER(CONCAT(SUBSTR(nombre, 1, 1), SUBSTR(nombre, INSTR(nombre, ' ') + 1))) AS usuario FROM clientes;", nombres: true, variantes: [OTROS_DATOS.tienda] },
    hints: [
      { level: 'Orientación', text: 'Necesitas tres cosas: la primera letra, el apellido (lo que va después del espacio) y pasar el resultado a minúsculas.' },
      { level: 'Razonamiento', text: 'La inicial es `SUBSTR(nombre, 1, 1)`. El apellido empieza justo después del espacio: `INSTR(nombre, \' \') + 1`. Une las dos piezas con CONCAT y aplica LOWER al resultado.' },
      { level: 'Pseudocódigo', text: "usuario = minúsculas( CONCAT(primera letra, lo que va después del espacio) )", pre: true },
      { level: 'Ayuda técnica', text: "`LOWER(CONCAT(SUBSTR(nombre, 1, 1), SUBSTR(nombre, INSTR(nombre, ' ') + 1))) AS usuario`" },
    ],
    solution: { code: "SELECT nombre,\n       LOWER(CONCAT(SUBSTR(nombre, 1, 1),\n                    SUBSTR(nombre, INSTR(nombre, ' ') + 1))) AS usuario\nFROM clientes;", explanation: 'SUBSTR saca la inicial y el apellido (desde la posición siguiente al espacio), CONCAT los une y LOWER pasa todo a minúsculas. Las tildes se quedan («lpérez»): para quitarlas haría falta REPLACE.' },
    reference: ["SELECT nombre, CONCAT(LOWER(LEFT(nombre, 1)), LOWER(SUBSTRING(nombre, INSTR(nombre, ' ') + 1))) AS usuario FROM clientes;"],
    wrongs: [
      { code: "SELECT nombre, CONCAT(SUBSTR(nombre, 1, 1), SUBSTR(nombre, INSTR(nombre, ' ') + 1)) AS usuario FROM clientes;", category: 'logica' },
      { code: "SELECT nombre, LOWER(CONCAT(SUBSTR(nombre, 1, 1), SUBSTR(nombre, INSTR(nombre, ' ')))) AS usuario FROM clientes;", category: 'logica' },
    ],
  },

  // ---------- 4.2
  'sql-numeros-complete': {
    id: 'sql-numeros-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: 'Números',
    title: 'Precios con IVA redondeados', difficulty: 1, xp: 15, concepts: ['sql-f-numeros'], pagina: 'tienda',
    statement: 'Completa la consulta para que `precio_iva` muestre el precio con un 21 % de IVA **redondeado a 2 decimales**.',
    starter: 'SELECT nombre, ___(precio * 1.21, ___) AS precio_iva\nFROM productos;',
    spec: { blanks: true, solucion: 'SELECT nombre, ROUND(precio * 1.21, 2) AS precio_iva FROM productos;', nombres: true, variantes: [OTROS_DATOS.tienda] },
    hints: [
      { level: 'Orientación', text: '¿Qué función redondea?' },
      { level: 'Razonamiento', text: 'Su segundo valor es el número de decimales que quieres.' },
      { level: 'Pseudocódigo', text: 'REDONDEAR(precio por 1.21, a 2 decimales)', pre: true },
      { level: 'Ayuda técnica', text: '`ROUND(precio * 1.21, 2)`' },
    ],
    solution: { code: 'SELECT nombre, ROUND(precio * 1.21, 2) AS precio_iva\nFROM productos;', explanation: 'ROUND con 2 decimales: 59.90 × 1.21 = 72.479 → 72.48.' },
    wrongs: [{ code: 'SELECT nombre, ROUND(precio * 1.21, 1) AS precio_iva FROM productos;', category: 'logica' }],
  },
  'sql-numeros-build': {
    id: 'sql-numeros-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'Números',
    title: 'Cajas completas y sueltas', difficulty: 2, xp: 25, concepts: ['sql-f-numeros'], pagina: 'tienda',
    statement: 'El almacén guarda los productos en **cajas de 12**. Para cada producto, muestra el `nombre`, cuántas cajas **completas** se llenan (`cajas`) y cuántas unidades quedan **sueltas** (`sueltas`).',
    starter: '-- Escribe aquí tu consulta\n',
    spec: {
      solucion: 'SELECT nombre, stock DIV 12 AS cajas, stock % 12 AS sueltas FROM productos;', nombres: true, variantes: [OTROS_DATOS.tienda],
      misconceptions: [{ sql: 'SELECT nombre, stock / 12 AS cajas, stock % 12 AS sueltas FROM productos;', title: 'Las cajas tienen que ser completas', msg: 'En MariaDB, `/` da decimales (40 / 12 = 3.3333 cajas). Para contar cajas completas usa la división entera: `stock DIV 12`.', category: 'comprension' }],
    },
    hints: [
      { level: 'Orientación', text: 'Es un reparto: cuántas veces cabe 12 en el stock, y cuánto sobra.' },
      { level: 'Razonamiento', text: 'En MariaDB, `/` da decimales; la división entera (las cajas completas) es `DIV`. El operador % da lo que sobra.' },
      { level: 'Pseudocódigo', text: 'cajas = stock entre 12 (entera)\nsueltas = resto de stock entre 12', pre: true },
      { level: 'Ayuda técnica', text: '`stock DIV 12 AS cajas, stock % 12 AS sueltas`' },
    ],
    solution: { code: 'SELECT nombre,\n       stock DIV 12 AS cajas,\n       stock % 12 AS sueltas\nFROM productos;', explanation: '`DIV` da las cajas completas (sin decimales) y `%` lo que sobra.' },
    reference: ['SELECT nombre, FLOOR(stock / 12) AS cajas, MOD(stock, 12) AS sueltas FROM productos;'],
    wrongs: [{ code: 'SELECT nombre, stock / 12 AS cajas, stock % 12 AS sueltas FROM productos;', category: 'comprension' }],
  },

  // ---------- 4.3
  'sql-fechas-predict': {
    id: 'sql-fechas-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'Fechas',
    title: 'Un mes después del 31 de enero', difficulty: 3, xp: 15, concepts: ['sql-f-fechas'], pagina: 'tienda',
    prompt: 'Un plazo vence un mes después del 31 de enero de 2025. **¿Qué devuelve** MariaDB?',
    code: "SELECT DATE_ADD('2025-01-31', INTERVAL 1 MONTH);",
    options: [
      { text: '2025-02-28', correct: true },
      { text: '2025-03-03', concept: 'sql-f-fechas', why: 'Eso daría SQLite, que se pasa los días que sobran. MariaDB se queda en el último día de febrero.' },
      { text: '2025-02-31', concept: 'sql-f-fechas', why: 'DATE_ADD siempre devuelve una fecha válida: el 31 de febrero no existe.' },
      { text: 'NULL', concept: 'sql-f-fechas', why: 'No es un error: MariaDB ajusta la fecha al último día del mes.' },
    ],
    explain: ['Sumar un mes a enero da febrero… pero el 31 de febrero no existe.', 'Febrero de 2025 tiene 28 días.', 'MariaDB se queda en el último día válido: 28 de febrero.'],
  },
  'sql-fechas-build': {
    id: 'sql-fechas-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'Fechas',
    title: '¿Cuánto tardaron en volver?', difficulty: 2, xp: 25, concepts: ['sql-f-fechas', 'sql-null'], pagina: 'biblioteca',
    statement: 'Para los préstamos **ya devueltos**, muestra el `id` del préstamo y cuántos **días** duró (de la salida a la devolución), en una columna llamada `dias`. Ordénalos del **más largo** al más corto.',
    starter: '-- Escribe aquí tu consulta\n',
    spec: {
      solucion: 'SELECT id, DATEDIFF(fecha_devolucion, fecha_salida) AS dias FROM prestamos WHERE fecha_devolucion IS NOT NULL ORDER BY dias DESC;', nombres: true,
      variantes: [OTROS_DATOS.biblioteca, { label: 'Con préstamos de otros meses', sql: "INSERT INTO prestamos VALUES (20, 2, 5, '2025-01-28', '2025-03-01'), (21, 10, 6, '2025-02-10', '2025-02-11');" }],
    },
    hints: [
      { level: 'Orientación', text: 'Tres pasos: quitar los no devueltos, calcular la diferencia de fechas y ordenar.' },
      { level: 'Razonamiento', text: 'DATEDIFF(fin, inicio) da los días entre dos fechas (la más reciente primero). Los no devueltos tienen la devolución a NULL.' },
      { level: 'Pseudocódigo', text: 'SELECT id, DATEDIFF(devolución, salida) con nombre dias\nWHERE devolución NO ES NULL\nORDER BY dias de mayor a menor', pre: true },
      { level: 'Ayuda técnica', text: '`SELECT id, DATEDIFF(fecha_devolucion, fecha_salida) AS dias FROM prestamos WHERE fecha_devolucion IS NOT NULL ORDER BY dias DESC;`' },
    ],
    solution: { code: 'SELECT id,\n       DATEDIFF(fecha_devolucion, fecha_salida) AS dias\nFROM prestamos\nWHERE fecha_devolucion IS NOT NULL\nORDER BY dias DESC;', explanation: 'DATEDIFF da la duración en días. Restar las fechas con `-` no funcionaría: MariaDB las trataría como números (20251015 − 20251003) y fallaría al cambiar de mes.' },
    reference: ['SELECT id, TIMESTAMPDIFF(DAY, fecha_salida, fecha_devolucion) AS dias FROM prestamos WHERE fecha_devolucion IS NOT NULL ORDER BY 2 DESC;'],
    wrongs: [
      { code: 'SELECT id, DATEDIFF(fecha_devolucion, fecha_salida) AS dias FROM prestamos ORDER BY dias DESC;', category: 'logica' },
      { code: 'SELECT id, DATEDIFF(fecha_salida, fecha_devolucion) AS dias FROM prestamos WHERE fecha_devolucion IS NOT NULL ORDER BY dias DESC;', category: 'logica' },
    ],
  },

  // ---------- 4.4
  'sql-case-build': {
    id: 'sql-case-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'CASE',
    title: 'Etiquetas de disponibilidad', difficulty: 2, xp: 25, concepts: ['sql-case'], pagina: 'tienda',
    statement: 'La web enseña una etiqueta junto a cada producto. Muestra el `nombre` y una columna `disponibilidad` con:\n\n- `Agotado` si el stock es 0,\n- `Últimas unidades` si quedan menos de 10,\n- `Disponible` en los demás casos.',
    starter: '-- Escribe aquí tu consulta\n',
    spec: {
      solucion: "SELECT nombre, CASE WHEN stock = 0 THEN 'Agotado' WHEN stock < 10 THEN 'Últimas unidades' ELSE 'Disponible' END AS disponibilidad FROM productos;", nombres: true,
      variantes: [OTROS_DATOS.tienda, { label: 'Con stock en el límite', sql: "UPDATE productos SET stock = 10 WHERE id = 1; UPDATE productos SET stock = 9 WHERE id = 2; UPDATE productos SET stock = 1 WHERE id = 3;" }],
      misconceptions: [{ sql: "SELECT nombre, CASE WHEN stock < 10 THEN 'Últimas unidades' WHEN stock = 0 THEN 'Agotado' ELSE 'Disponible' END AS disponibilidad FROM productos;", title: 'Los agotados salen como «Últimas unidades»', msg: 'CASE se queda con la primera condición que se cumple, y 0 también es menor que 10. Pon primero la condición de stock 0.', category: 'logica' }],
    },
    hints: [
      { level: 'Orientación', text: 'Una columna que depende de condiciones: CASE WHEN … THEN … ELSE … END.' },
      { level: 'Razonamiento', text: 'El orden importa: el stock 0 también es menor que 10, así que la condición del 0 tiene que ir primero.' },
      { level: 'Pseudocódigo', text: "CASE\n  CUANDO stock = 0 → 'Agotado'\n  CUANDO stock < 10 → 'Últimas unidades'\n  SI NO → 'Disponible'\nFIN con nombre disponibilidad", pre: true },
      { level: 'Ayuda técnica', text: "`CASE WHEN stock = 0 THEN 'Agotado' WHEN stock < 10 THEN 'Últimas unidades' ELSE 'Disponible' END AS disponibilidad`" },
    ],
    solution: { code: "SELECT nombre,\n       CASE\n         WHEN stock = 0 THEN 'Agotado'\n         WHEN stock < 10 THEN 'Últimas unidades'\n         ELSE 'Disponible'\n       END AS disponibilidad\nFROM productos;", explanation: 'Las condiciones van de la más estricta a la más general, porque CASE se queda con la primera que se cumple.' },
    reference: ["SELECT nombre, IF(stock = 0, 'Agotado', IF(stock < 10, 'Últimas unidades', 'Disponible')) AS disponibilidad FROM productos;"],
    wrongs: [
      { code: "SELECT nombre, CASE WHEN stock < 10 THEN 'Últimas unidades' WHEN stock = 0 THEN 'Agotado' ELSE 'Disponible' END AS disponibilidad FROM productos;", category: 'logica' },
      { code: "SELECT nombre, CASE WHEN stock = 0 THEN 'Agotado' WHEN stock <= 10 THEN 'Últimas unidades' ELSE 'Disponible' END AS disponibilidad FROM productos;", category: 'logica' },
    ],
  },
  'sql-case-fix': {
    id: 'sql-case-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: 'COALESCE',
    title: 'La lista sin huecos', difficulty: 2, xp: 20, concepts: ['sql-f-null'], pagina: 'tienda',
    statement: 'Esta consulta debería mostrar cada cliente como «Nombre (Ciudad)», pero a uno se le queda la fila en blanco (NULL). Corrígela para que, si no hay ciudad, ponga `sin ciudad`: «Pablo Núñez (sin ciudad)».',
    starter: "SELECT CONCAT(nombre, ' (', ciudad, ')') AS cliente\nFROM clientes;",
    spec: { solucion: "SELECT CONCAT(nombre, ' (', COALESCE(ciudad, 'sin ciudad'), ')') AS cliente FROM clientes;", nombres: true, variantes: [OTROS_DATOS.tienda] },
    hints: [
      { level: 'Orientación', text: 'Ejecuta y busca la fila vacía: ¿qué tiene de especial ese cliente?' },
      { level: 'Razonamiento', text: 'En MariaDB, CONCAT con un NULL da NULL. Hay que sustituir la ciudad vacía por un texto antes de unir.' },
      { level: 'Pseudocódigo', text: "CONCAT(nombre, ' (', ciudad o 'sin ciudad' si falta, ')')", pre: true },
      { level: 'Ayuda técnica', text: "`COALESCE(ciudad, 'sin ciudad')` en lugar de `ciudad`." },
    ],
    solution: { code: "SELECT CONCAT(nombre, ' (', COALESCE(ciudad, 'sin ciudad'), ')') AS cliente\nFROM clientes;", explanation: 'COALESCE devuelve la ciudad o, si es NULL, el texto de reserva. Así CONCAT nunca recibe un NULL.' },
    reference: ["SELECT CONCAT(nombre, ' (', IFNULL(ciudad, 'sin ciudad'), ')') AS cliente FROM clientes;", "SELECT CONCAT(nombre, ' (', CASE WHEN ciudad IS NULL THEN 'sin ciudad' ELSE ciudad END, ')') AS cliente FROM clientes;"],
    wrongs: [
      { code: "SELECT CONCAT(nombre, ' (', ciudad, ')') AS cliente FROM clientes;", category: 'logica' },
      { code: "SELECT CONCAT_WS(' ', nombre, CONCAT('(', ciudad, ')')) AS cliente FROM clientes;", category: 'logica' },
    ],
  },

  // ---------- Reto del módulo
  'sql-reto-prestamos': {
    id: 'sql-reto-prestamos', type: 'code', variant: 'build', kindLabel: 'Reto del módulo', topic: 'Funciones',
    title: 'El informe de préstamos', difficulty: 3, xp: 45, concepts: ['sql-case', 'sql-f-fechas', 'sql-f-null'], pagina: 'biblioteca',
    statement: 'Prepara el informe de préstamos **a fecha de 1 de diciembre de 2025** (`\'2025-12-01\'`). Para cada préstamo, muestra:\n\n- `id`\n- `estado`: `Devuelto` si tiene fecha de devolución, `Pendiente` si no.\n- `dias`: los días que duró o, si no se ha devuelto, los que lleva fuera hasta el 1 de diciembre de 2025.\n\nOrdénalos por `id`.',
    starter: '-- Escribe aquí tu consulta\n',
    spec: {
      solucion: "SELECT id, CASE WHEN fecha_devolucion IS NULL THEN 'Pendiente' ELSE 'Devuelto' END AS estado, DATEDIFF(COALESCE(fecha_devolucion, '2025-12-01'), fecha_salida) AS dias FROM prestamos ORDER BY id;",
      nombres: true, variantes: [OTROS_DATOS.biblioteca],
      misconceptions: [{ sql: "SELECT id, CASE WHEN fecha_devolucion IS NULL THEN 'Pendiente' ELSE 'Devuelto' END AS estado, DATEDIFF(fecha_devolucion, fecha_salida) AS dias FROM prestamos ORDER BY id;", title: 'A los pendientes les faltan los días', msg: 'Si la devolución es NULL, la resta también da NULL. Usa la fecha del informe en su lugar: `COALESCE(fecha_devolucion, \'2025-12-01\')`.', category: 'logica' }],
    },
    hints: [
      { level: 'Orientación', text: 'Junta lo del módulo: CASE para el estado, DATEDIFF para los días y COALESCE para los préstamos sin devolver.' },
      { level: 'Razonamiento', text: "Para los pendientes, la «fecha de fin» es el 1 de diciembre: `COALESCE(fecha_devolucion, '2025-12-01')`." },
      { level: 'Pseudocódigo', text: "estado = CASE devolución vacía → 'Pendiente', si no → 'Devuelto'\ndias = DATEDIFF(devolución o '2025-12-01', salida)\nORDER BY id", pre: true },
      { level: 'Ayuda técnica', text: "`DATEDIFF(COALESCE(fecha_devolucion, '2025-12-01'), fecha_salida) AS dias`" },
    ],
    solution: { code: "SELECT id,\n       CASE WHEN fecha_devolucion IS NULL THEN 'Pendiente' ELSE 'Devuelto' END AS estado,\n       DATEDIFF(COALESCE(fecha_devolucion, '2025-12-01'), fecha_salida) AS dias\nFROM prestamos\nORDER BY id;", explanation: 'CASE decide el estado; COALESCE pone la fecha del informe a los préstamos sin devolver y DATEDIFF calcula los días.' },
    reference: ["SELECT id, IF(fecha_devolucion IS NULL, 'Pendiente', 'Devuelto') AS estado, DATEDIFF(IFNULL(fecha_devolucion, '2025-12-01'), fecha_salida) AS dias FROM prestamos ORDER BY id;"],
    wrongs: [
      { code: "SELECT id, CASE WHEN fecha_devolucion IS NULL THEN 'Pendiente' ELSE 'Devuelto' END AS estado, DATEDIFF(fecha_devolucion, fecha_salida) AS dias FROM prestamos ORDER BY id;", category: 'logica' },
      { code: "SELECT id, CASE WHEN fecha_devolucion = NULL THEN 'Pendiente' ELSE 'Devuelto' END AS estado, DATEDIFF(COALESCE(fecha_devolucion, '2025-12-01'), fecha_salida) AS dias FROM prestamos ORDER BY id;", category: 'logica' },
    ],
  },
});

export const REVIEW_M4 = [
  { id: 'sql-r-substr', concept: 'sql-f-texto', mode: 'choice', question: 'En SQL, ¿en qué número empiezan las posiciones de SUBSTR?', options: [{ text: 'En 1', correct: true }, { text: 'En 0' }, { text: 'Depende del texto' }], explain: "`SUBSTR('Moonix', 1, 4)` da «Moon»." },
  { id: 'sql-r-upper', concept: 'sql-f-texto', mode: 'choice', question: "En MariaDB (utf8mb4), ¿qué función cuenta las **letras** de `'ñandú'` y da 5?", options: [{ text: 'CHAR_LENGTH', correct: true }, { text: 'LENGTH' }, { text: 'Las dos' }], explain: 'LENGTH cuenta bytes: la ñ y la ú ocupan 2, así que da 7.' },
  { id: 'sql-r-round', concept: 'sql-f-numeros', mode: 'text', question: '¿Qué devuelve `ROUND(2.345, 2)`?', answer: '2.35', explain: 'Dos decimales; el 5 sube.' },
  { id: 'sql-r-resto', concept: 'sql-f-numeros', mode: 'text', question: '¿Qué devuelve `17 % 5`?', answer: '2', explain: '17 = 3 × 5 + 2.' },
  { id: 'sql-r-dias', concept: 'sql-f-fechas', mode: 'choice', question: '¿Cómo se calculan los días entre dos fechas en MariaDB?', options: [{ text: 'DATEDIFF(fin, inicio)', correct: true }, { text: 'fin - inicio' }, { text: 'julianday(fin) - julianday(inicio)' }], explain: 'julianday es de SQLite; restar fechas con `-` no da días en MariaDB.' },
  { id: 'sql-r-case', concept: 'sql-case', mode: 'choice', question: 'Si ninguna condición de un CASE se cumple y no hay ELSE, devuelve…', options: [{ text: 'NULL', correct: true }, { text: 'un error' }, { text: 'el valor de la primera condición' }], explain: 'Sin ELSE, el resultado es NULL.' },
  { id: 'sql-r-coalesce', concept: 'sql-f-null', mode: 'text', question: "¿Qué devuelve `COALESCE(NULL, 0, 5)`?", answer: '0', explain: 'El primer valor no NULL es 0 (el cero no es NULL).' },
];
