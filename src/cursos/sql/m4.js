// SQL · Consultas · Módulo 4 · Funciones: texto, números, fechas, CASE y NULL.
// W3Schools: Functions (string, numeric, date) · CASE · NULL Functions (IFNULL, ISNULL, COALESCE, NVL).
// Además: las particularidades de SQLite (UPPER con tildes, división entera, fechas como texto).
// Requisito: módulo 3.
import { conBase, OTROS_DATOS } from './comun.js';

export const CONCEPTS_M4 = {
  'sql-f-texto': { name: 'Funciones de texto', short: 'Texto' },
  'sql-f-numeros': { name: 'Funciones y operaciones con números', short: 'Números' },
  'sql-f-fechas': { name: 'Fechas: date, strftime y julianday', short: 'Fechas' },
  'sql-case': { name: 'Decidir con CASE e IIF', short: 'CASE' },
  'sql-f-null': { name: 'Sustituir NULL: COALESCE, IFNULL y NULLIF', short: 'COALESCE' },
};

// ===================================================================== 4.1
const L_TEXTO = {
  id: 'sql-texto', moduleId: 'sql-m4', code: '4.1', title: 'Funciones de texto', minutes: 30, bonusXp: 30,
  teaser: 'Mayúsculas, longitud, trozos de un texto, buscar y sustituir… Las funciones de texto preparan los datos para mostrarlos o compararlos.',
  celebration: 'Ya transformas textos con UPPER, LOWER, LENGTH, SUBSTR, INSTR, REPLACE y TRIM, y sabes qué hace SQLite con las tildes.',
  objectives: ['Pasar a mayúsculas y minúsculas con UPPER y LOWER', 'Medir un texto con LENGTH', 'Sacar trozos con SUBSTR y buscar con INSTR', 'Sustituir con REPLACE y limpiar espacios con TRIM'],
  prerequisites: ['Módulo 3'],
  steps: [
    {
      id: 'mayusculas', title: 'Mayúsculas, minúsculas y longitud', concepts: ['sql-f-texto'],
      blocks: [
        { type: 'p', text: 'Una **función** recibe valores entre paréntesis y devuelve otro. Se usa como una columna calculada, y se aplica a cada fila:' },
        { type: 'code', run: true, code: 'SELECT nombre, UPPER(nombre), LOWER(nombre), LENGTH(nombre)\nFROM socias;', pagina: 'motos' },
        { type: 'p', text: 'Las funciones también sirven en WHERE. Comparar en minúsculas es una forma de que no importen las mayúsculas:' },
        { type: 'code', run: true, code: "SELECT nombre, ciudad\nFROM clientes\nWHERE LOWER(ciudad) = 'madrid';", pagina: 'tienda' },
        { type: 'callout', tone: 'warn', title: 'SQLite y las tildes', text: "En SQLite, UPPER y LOWER solo cambian las letras sin tilde: `UPPER('Pérez')` da `PéREZ`. Otras bases de datos (MySQL, PostgreSQL…) sí cambian las letras con tilde y la ñ." },
        { type: 'code', run: true, code: "SELECT UPPER('Pérez'), LOWER('ÁNGEL'), LENGTH('Núñez');", pagina: 'tienda' },
        {
          type: 'check', id: 'sql-q-length', concept: 'sql-f-texto', mode: 'text',
          question: '¿Qué devuelve `LENGTH(\'Moonix\')`?', answer: '6',
          explain: 'LENGTH cuenta los caracteres: M-o-o-n-i-x.',
        },
      ],
    },
    {
      id: 'trozos', title: 'Trozos de un texto: SUBSTR e INSTR', concepts: ['sql-f-texto'],
      blocks: [
        { type: 'p', text: '`SUBSTR(texto, inicio, longitud)` saca un trozo. **Las posiciones empiezan en 1** (no en 0 como en Python o JavaScript). Si no pones la longitud, llega hasta el final:' },
        { type: 'code', run: true, code: 'SELECT nombre,\n       SUBSTR(nombre, 1, 1) AS inicial,\n       SUBSTR(fecha_alta, 1, 4) AS anio_alta\nFROM clientes;', pagina: 'tienda' },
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
        { type: 'code', run: true, code: "SELECT '[' || TRIM('   hola  ') || ']' AS limpio;", pagina: 'tienda' },
        { type: 'callout', tone: 'info', title: '¿Por qué ORDER BY id?', text: 'Sin ORDER BY, SQLite puede recorrer la tabla por el índice del email y sacar primero los clientes sin email. El orden «natural» no está garantizado: si importa, ordena.' },
        {
          type: 'more', summary: 'Unir con || o con CONCAT', items: [
            "`'a' || NULL` da NULL: si una pieza falta, se pierde todo.",
            "`CONCAT('a', NULL, 'b')` da `'ab'`: CONCAT se salta los NULL (SQLite 3.44+, MySQL, PostgreSQL, SQL Server).",
            "`CONCAT_WS(', ', a, b, c)` une con un separador y también se salta los NULL.",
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
    '`UPPER`, `LOWER` y `LENGTH`. En SQLite, UPPER y LOWER no cambian las letras con tilde.',
    '`SUBSTR(t, inicio, n)`: las posiciones empiezan en 1. `INSTR(t, x)`: posición de x (0 si no está).',
    '`REPLACE(t, viejo, nuevo)` sustituye cada aparición; `TRIM` quita espacios de los extremos.',
    '`||` con un NULL da NULL; `CONCAT` se salta los NULL.',
    'Las funciones sirven en SELECT y también en WHERE.',
  ],
};

// ===================================================================== 4.2
const L_NUMEROS = {
  id: 'sql-numeros', moduleId: 'sql-m4', code: '4.2', title: 'Números: redondear, dividir y convertir', minutes: 25, bonusXp: 25,
  teaser: 'Precios con dos decimales, cajas completas y unidades sueltas, porcentajes… Para calcular bien hay que conocer cómo divide y redondea SQLite.',
  celebration: 'Ya redondeas con ROUND, separas cocientes y restos, y conviertes tipos con CAST.',
  objectives: ['Redondear con ROUND', 'Usar la división entera y el resto (%)', 'Convertir tipos con CAST', 'Calcular valores absolutos con ABS'],
  prerequisites: ['Lección 4.1'],
  steps: [
    {
      id: 'round', title: 'Redondear con ROUND', concepts: ['sql-f-numeros'],
      blocks: [
        { type: 'p', text: '`ROUND(número, decimales)` redondea. Sin decimales, redondea al entero. Los precios con IVA, con dos decimales:' },
        { type: 'code', run: true, code: 'SELECT nombre, precio,\n       ROUND(precio * 1.21, 2) AS precio_iva\nFROM productos;', pagina: 'tienda' },
        { type: 'code', run: true, code: 'SELECT ROUND(59.9), ROUND(2.5), ROUND(-2.5), ROUND(3.14159, 3);', pagina: 'tienda' },
        { type: 'p', text: 'Los medios (2.5) se redondean alejándose del cero: 3 y −3.' },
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
        { type: 'p', text: 'Recuerda: en SQLite, entero entre entero da **entero** (sin decimales). Eso, que a veces molesta, es útil para repartir: con `%` obtienes el **resto**. ¿Cuántas cajas de 12 se llenan con el stock, y cuántas unidades quedan sueltas?' },
        { type: 'code', run: true, code: 'SELECT nombre, stock,\n       stock / 12 AS cajas,\n       stock % 12 AS sueltas\nFROM productos;', pagina: 'tienda' },
        { type: 'p', text: '**CAST(valor AS tipo)** convierte: a `REAL` (decimal) para dividir con decimales, a `INTEGER` para quitar los decimales (sin redondear) o a `TEXT`:' },
        { type: 'code', run: true, code: "SELECT 7 / 2, CAST(7 AS REAL) / 2, CAST(59.9 AS INTEGER), CAST('42' AS INTEGER) + 1, ABS(-3);", pagina: 'tienda' },
        {
          type: 'more', summary: 'En otras bases de datos', items: [
            'PostgreSQL y SQL Server también dan división entera con dos enteros; MySQL y Oracle dan decimales.',
            'En MySQL, `DIV` es la división entera: `7 DIV 2`.',
            'Hay muchas más funciones: `CEIL`/`FLOOR` (subir y bajar al entero), `POWER`, `SQRT`… SQLite las incluye en las versiones modernas.',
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
    'Entero / entero da entero en SQLite; `%` da el resto.',
    '`CAST(x AS REAL)`, `CAST(x AS INTEGER)` (quita decimales sin redondear), `CAST(x AS TEXT)`.',
    '`ABS(x)`: valor absoluto.',
  ],
};

// ===================================================================== 4.3
const L_FECHAS = {
  id: 'sql-fechas', moduleId: 'sql-m4', code: '4.3', title: 'Fechas', minutes: 30, bonusXp: 30,
  teaser: 'Cuánto tardó en volver un libro, qué pedidos son de octubre, qué día vence un plazo… SQLite guarda las fechas como texto y tiene funciones para trabajar con ellas.',
  celebration: 'Ya sacas partes de una fecha, sumas días y meses y calculas cuántos días hay entre dos fechas.',
  objectives: ['Sacar el año, el mes o el día con strftime', 'Sumar y restar tiempo con date', 'Calcular días entre fechas con julianday', 'Reconocer las funciones de fecha de otras bases de datos'],
  prerequisites: ['Lección 4.2'],
  steps: [
    {
      id: 'partes', title: 'Partes de una fecha: strftime', concepts: ['sql-f-fechas'],
      blocks: [
        { type: 'p', text: 'SQLite no tiene un tipo «fecha»: las guarda como texto `AAAA-MM-DD`. `strftime(formato, fecha)` saca partes de ella: `%Y` el año, `%m` el mes, `%d` el día, `%w` el día de la semana (0 = domingo).' },
        { type: 'code', run: true, code: "SELECT id, fecha,\n       strftime('%Y', fecha) AS anio,\n       strftime('%m', fecha) AS mes\nFROM pedidos;", pagina: 'tienda' },
        { type: 'p', text: 'strftime devuelve **texto**, así que se compara con texto: pedidos de octubre.' },
        { type: 'code', run: true, code: "SELECT id, fecha\nFROM pedidos\nWHERE strftime('%m', fecha) = '10';", pagina: 'tienda' },
        {
          type: 'check', id: 'sql-q-strftime', concept: 'sql-f-fechas', mode: 'text',
          question: "¿Qué devuelve `strftime('%Y', '2025-10-03')`?", answer: '2025',
          explain: '`%Y` es el año con cuatro cifras.',
        },
      ],
    },
    {
      id: 'calcular', title: 'Sumar tiempo y contar días', concepts: ['sql-f-fechas'],
      blocks: [
        { type: 'p', text: '`date(fecha, modificador…)` suma o resta tiempo: `\'+30 days\'`, `\'-1 month\'`, `\'+1 year\'`, `\'start of month\'`… Y `date(\'now\')` es la fecha de hoy.' },
        { type: 'code', run: true, code: "SELECT date('2025-03-02', '+30 days') AS plazo,\n       date('2025-12-01', 'start of month', '+1 month', '-1 day') AS fin_de_mes,\n       date('now') AS hoy;", pagina: 'tienda' },
        { type: 'p', text: '`julianday(fecha)` convierte una fecha en un número de días. Restando dos, sabes cuántos días hay entre ellas. ¿Cuánto duró cada préstamo devuelto?' },
        { type: 'code', run: true, code: 'SELECT id, fecha_salida, fecha_devolucion,\n       julianday(fecha_devolucion) - julianday(fecha_salida) AS dias\nFROM prestamos\nWHERE fecha_devolucion IS NOT NULL;', pagina: 'biblioteca' },
        { type: 'callout', tone: 'warn', title: 'Sumar meses tiene truco', text: "`date('2025-01-31', '+1 month')` da `2025-03-03`: el 31 de febrero no existe y SQLite «se pasa» los días que sobran. Para el último día de un mes, usa `'start of month', '+1 month', '-1 day'`." },
        {
          type: 'more', summary: 'En otras bases de datos', items: [
            'MySQL y SQL Server: `YEAR(fecha)`, `MONTH(fecha)`, `DAY(fecha)`; PostgreSQL: `EXTRACT(YEAR FROM fecha)`.',
            "Hoy: `CURDATE()` o `NOW()` (MySQL), `GETDATE()` (SQL Server), `CURRENT_DATE` (estándar, también en SQLite).",
            'Diferencia en días: `DATEDIFF(fin, inicio)` en MySQL; en PostgreSQL basta con restar las fechas.',
          ],
        },
        {
          type: 'check', id: 'sql-q-julianday', concept: 'sql-f-fechas', mode: 'text',
          question: "¿Cuántos días devuelve `julianday('2025-12-01') - julianday('2025-11-01')`?", answer: '30',
          explain: 'Noviembre tiene 30 días.',
        },
      ],
    },
    { id: 'a1', activity: 'sql-fechas-predict' },
    { id: 'a2', activity: 'sql-fechas-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'En SQLite las fechas son textos `AAAA-MM-DD` (se ordenan y comparan bien).',
    "`strftime('%Y', f)`, `'%m'`, `'%d'`, `'%w'`: partes de una fecha (devuelve texto).",
    "`date(f, '+30 days')`, `'-1 month'`, `'start of month'`: sumar y restar tiempo. `date('now')`: hoy.",
    '`julianday(a) - julianday(b)`: días entre dos fechas.',
  ],
};

// ===================================================================== 4.4
const L_CASE = {
  id: 'sql-case', moduleId: 'sql-m4', code: '4.4', title: 'Decidir con CASE y sustituir los NULL', minutes: 30, bonusXp: 30,
  teaser: 'Convertir un número en una etiqueta («Agotado», «Últimas unidades»), poner «Sin ciudad» donde no hay dato o evitar dividir entre cero: CASE y las funciones para NULL.',
  celebration: 'Ya calculas etiquetas con CASE e IIF y controlas los NULL con COALESCE, IFNULL y NULLIF.',
  objectives: ['Crear columnas con condiciones usando CASE WHEN', 'Usar IIF para una condición sencilla', 'Sustituir NULL con COALESCE e IFNULL', 'Evitar divisiones entre cero con NULLIF'],
  prerequisites: ['Lección 4.3'],
  steps: [
    {
      id: 'case', title: 'CASE: un «si…, entonces…» por fila', concepts: ['sql-case'],
      blocks: [
        { type: 'p', text: '**CASE** comprueba las condiciones **en orden** y devuelve el valor de la **primera** que se cumple; si no se cumple ninguna, el de ELSE (o NULL si no hay ELSE). Siempre termina en **END**:' },
        { type: 'code', run: true, code: "SELECT nombre, stock,\n       CASE\n         WHEN stock = 0 THEN 'Agotado'\n         WHEN stock < 10 THEN 'Últimas unidades'\n         ELSE 'Disponible'\n       END AS disponibilidad\nFROM productos;", pagina: 'tienda' },
        { type: 'p', text: 'El orden importa: un producto con stock 0 también cumple `stock < 10`, pero se queda con la primera condición que se cumple. Para una sola condición, **IIF** es más corto:' },
        { type: 'code', run: true, code: "SELECT nombre, IIF(stock > 0, 'sí', 'no') AS hay_stock\nFROM productos;", pagina: 'tienda' },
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
        { type: 'code', run: true, code: "SELECT nombre || ' vive en ' || COALESCE(ciudad, 'un lugar desconocido') AS frase\nFROM clientes;", pagina: 'tienda' },
        { type: 'p', text: '`NULLIF(a, b)` hace lo contrario: devuelve NULL **si a y b son iguales** (si no, devuelve a). El uso típico es evitar dividir entre cero, porque dividir entre NULL da NULL en lugar de un resultado absurdo:' },
        { type: 'code', run: true, code: 'SELECT nombre, precio, stock,\n       precio / NULLIF(stock, 0) AS precio_por_unidad_en_stock\nFROM productos\nWHERE stock < 10;', pagina: 'tienda' },
        {
          type: 'more', summary: 'En otras bases de datos', items: [
            'COALESCE es estándar y funciona en todas.',
            'Equivalentes de IFNULL: `ISNULL(a, b)` en SQL Server y `NVL(a, b)` en Oracle.',
            'IIF existe en SQL Server y SQLite; MySQL usa `IF(cond, a, b)`. CASE funciona en todas.',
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
    '`IIF(cond, si, no)` para una sola condición.',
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
    prompt: '**¿Qué devuelve** esta consulta en SQLite?',
    code: "SELECT UPPER('Luis Pérez');",
    options: [
      { text: 'LUIS PéREZ', correct: true },
      { text: 'LUIS PÉREZ', concept: 'sql-f-texto', why: 'Eso daría MySQL o PostgreSQL. En SQLite, UPPER solo cambia las letras sin tilde: la é se queda igual.' },
      { text: 'Luis Pérez', concept: 'sql-f-texto', why: 'UPPER sí cambia las demás letras a mayúsculas.' },
      { text: 'Da error por la tilde', concept: 'sql-f-texto', why: 'No hay error: simplemente la letra con tilde no se transforma.' },
    ],
    explain: ['UPPER pasa a mayúsculas las letras de la A a la Z.', 'En SQLite, las letras con tilde no cambian: «é» se queda en minúscula.', 'Otras bases de datos sí las transforman.'],
  },
  'sql-texto-build': {
    id: 'sql-texto-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'Texto',
    title: 'Nombres de usuario', difficulty: 3, xp: 30, concepts: ['sql-f-texto'], pagina: 'tienda',
    statement: 'Cada cliente tendrá un nombre de usuario formado por la **inicial del nombre** seguida del **apellido**, todo en **minúsculas**: «Ana Torres» → `atorres`. Muestra el `nombre` y el nombre de usuario en una columna llamada `usuario`.',
    starter: '-- Escribe aquí tu consulta\n',
    spec: { solucion: "SELECT nombre, LOWER(SUBSTR(nombre, 1, 1) || SUBSTR(nombre, INSTR(nombre, ' ') + 1)) AS usuario FROM clientes;", nombres: true, variantes: [OTROS_DATOS.tienda] },
    hints: [
      { level: 'Orientación', text: 'Necesitas tres cosas: la primera letra, el apellido (lo que va después del espacio) y pasar el resultado a minúsculas.' },
      { level: 'Razonamiento', text: 'La inicial es `SUBSTR(nombre, 1, 1)`. El apellido empieza justo después del espacio: `INSTR(nombre, \' \') + 1`. Une las dos piezas con || y aplica LOWER al resultado.' },
      { level: 'Pseudocódigo', text: "usuario = minúsculas( primera letra || lo que va después del espacio )", pre: true },
      { level: 'Ayuda técnica', text: "`LOWER(SUBSTR(nombre, 1, 1) || SUBSTR(nombre, INSTR(nombre, ' ') + 1)) AS usuario`" },
    ],
    solution: { code: "SELECT nombre,\n       LOWER(SUBSTR(nombre, 1, 1) || SUBSTR(nombre, INSTR(nombre, ' ') + 1)) AS usuario\nFROM clientes;", explanation: 'SUBSTR saca la inicial y el apellido (desde la posición siguiente al espacio), || los une y LOWER pasa todo a minúsculas. Con las tildes, SQLite deja «lpérez»: para quitarlas haría falta REPLACE.' },
    reference: ["SELECT nombre, LOWER(SUBSTR(nombre, 1, 1)) || LOWER(SUBSTR(nombre, INSTR(nombre, ' ') + 1)) AS usuario FROM clientes;"],
    wrongs: [
      { code: "SELECT nombre, SUBSTR(nombre, 1, 1) || SUBSTR(nombre, INSTR(nombre, ' ') + 1) AS usuario FROM clientes;", category: 'logica' },
      { code: "SELECT nombre, LOWER(SUBSTR(nombre, 1, 1) || SUBSTR(nombre, INSTR(nombre, ' '))) AS usuario FROM clientes;", category: 'logica' },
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
      solucion: 'SELECT nombre, stock / 12 AS cajas, stock % 12 AS sueltas FROM productos;', nombres: true, variantes: [OTROS_DATOS.tienda],
      misconceptions: [{ sql: 'SELECT nombre, stock / 12.0 AS cajas, stock % 12 AS sueltas FROM productos;', title: 'Las cajas tienen que ser completas', msg: 'Con `12.0` la división da decimales (2.08 cajas). Para contar cajas completas, divide entre enteros: `stock / 12`.', category: 'comprension' }],
    },
    hints: [
      { level: 'Orientación', text: 'Es un reparto: cuántas veces cabe 12 en el stock, y cuánto sobra.' },
      { level: 'Razonamiento', text: 'En SQLite, dividir dos enteros da un entero (las cajas completas). El operador % da lo que sobra.' },
      { level: 'Pseudocódigo', text: 'cajas = stock entre 12 (entera)\nsueltas = resto de stock entre 12', pre: true },
      { level: 'Ayuda técnica', text: '`stock / 12 AS cajas, stock % 12 AS sueltas`' },
    ],
    solution: { code: 'SELECT nombre,\n       stock / 12 AS cajas,\n       stock % 12 AS sueltas\nFROM productos;', explanation: 'Como stock y 12 son enteros, `/` da las cajas completas y `%` el resto.' },
    reference: ['SELECT nombre, CAST(stock / 12 AS INTEGER) AS cajas, stock - (stock / 12) * 12 AS sueltas FROM productos;'],
    wrongs: [{ code: 'SELECT nombre, stock / 12.0 AS cajas, stock % 12 AS sueltas FROM productos;', category: 'comprension' }],
  },

  // ---------- 4.3
  'sql-fechas-predict': {
    id: 'sql-fechas-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'Fechas',
    title: 'Un mes después del 31 de enero', difficulty: 3, xp: 15, concepts: ['sql-f-fechas'], pagina: 'tienda',
    prompt: 'Un plazo vence un mes después del 31 de enero de 2025. **¿Qué devuelve** SQLite?',
    code: "SELECT date('2025-01-31', '+1 month');",
    options: [
      { text: '2025-03-03', correct: true },
      { text: '2025-02-28', concept: 'sql-f-fechas', why: 'Es lo que esperaría una persona, pero SQLite suma 1 al mes (31 de febrero) y, como no existe, se pasa los días que sobran: 3 de marzo.' },
      { text: '2025-02-31', concept: 'sql-f-fechas', why: 'date siempre devuelve una fecha válida: el 31 de febrero no existe.' },
      { text: 'NULL', concept: 'sql-f-fechas', why: 'No es un error: SQLite normaliza la fecha.' },
    ],
    explain: ['Sumar un mes cambia febrero por marzo… sin tocar el día: 31 de febrero.', 'Febrero de 2025 tiene 28 días: sobran 3.', 'Resultado: 3 de marzo. Para el último día del mes, usa \'start of month\', \'+1 month\', \'-1 day\'.'],
  },
  'sql-fechas-build': {
    id: 'sql-fechas-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'Fechas',
    title: '¿Cuánto tardaron en volver?', difficulty: 2, xp: 25, concepts: ['sql-f-fechas', 'sql-null'], pagina: 'biblioteca',
    statement: 'Para los préstamos **ya devueltos**, muestra el `id` del préstamo y cuántos **días** duró (de la salida a la devolución), en una columna llamada `dias`. Ordénalos del **más largo** al más corto.',
    starter: '-- Escribe aquí tu consulta\n',
    spec: {
      solucion: 'SELECT id, julianday(fecha_devolucion) - julianday(fecha_salida) AS dias FROM prestamos WHERE fecha_devolucion IS NOT NULL ORDER BY dias DESC;', nombres: true,
      variantes: [OTROS_DATOS.biblioteca, { label: 'Con préstamos de otros meses', sql: "INSERT INTO prestamos VALUES (20, 2, 5, '2025-01-28', '2025-03-01'), (21, 10, 6, '2025-02-10', '2025-02-11');" }],
    },
    hints: [
      { level: 'Orientación', text: 'Tres pasos: quitar los no devueltos, calcular la diferencia de fechas y ordenar.' },
      { level: 'Razonamiento', text: 'julianday convierte cada fecha en un número de días: réstalas. Los no devueltos tienen la devolución a NULL.' },
      { level: 'Pseudocódigo', text: 'SELECT id, julianday(devolución) - julianday(salida) con nombre dias\nWHERE devolución NO ES NULL\nORDER BY dias de mayor a menor', pre: true },
      { level: 'Ayuda técnica', text: '`SELECT id, julianday(fecha_devolucion) - julianday(fecha_salida) AS dias FROM prestamos WHERE fecha_devolucion IS NOT NULL ORDER BY dias DESC;`' },
    ],
    solution: { code: 'SELECT id,\n       julianday(fecha_devolucion) - julianday(fecha_salida) AS dias\nFROM prestamos\nWHERE fecha_devolucion IS NOT NULL\nORDER BY dias DESC;', explanation: 'julianday convierte las fechas en números de días y la resta da la duración. Restar los textos de las fechas directamente no funcionaría.' },
    reference: ['SELECT id, CAST(julianday(fecha_devolucion) - julianday(fecha_salida) AS INTEGER) AS dias FROM prestamos WHERE fecha_devolucion IS NOT NULL ORDER BY 2 DESC;'],
    wrongs: [
      { code: 'SELECT id, julianday(fecha_devolucion) - julianday(fecha_salida) AS dias FROM prestamos ORDER BY dias DESC;', category: 'logica' },
      { code: 'SELECT id, fecha_devolucion - fecha_salida AS dias FROM prestamos WHERE fecha_devolucion IS NOT NULL ORDER BY dias DESC;', category: 'logica' },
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
    reference: ["SELECT nombre, IIF(stock = 0, 'Agotado', IIF(stock < 10, 'Últimas unidades', 'Disponible')) AS disponibilidad FROM productos;"],
    wrongs: [
      { code: "SELECT nombre, CASE WHEN stock < 10 THEN 'Últimas unidades' WHEN stock = 0 THEN 'Agotado' ELSE 'Disponible' END AS disponibilidad FROM productos;", category: 'logica' },
      { code: "SELECT nombre, CASE WHEN stock = 0 THEN 'Agotado' WHEN stock <= 10 THEN 'Últimas unidades' ELSE 'Disponible' END AS disponibilidad FROM productos;", category: 'logica' },
    ],
  },
  'sql-case-fix': {
    id: 'sql-case-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: 'COALESCE',
    title: 'La lista sin huecos', difficulty: 2, xp: 20, concepts: ['sql-f-null'], pagina: 'tienda',
    statement: 'Esta consulta debería mostrar cada cliente como «Nombre (Ciudad)», pero a uno se le queda la fila en blanco (NULL). Corrígela para que, si no hay ciudad, ponga `sin ciudad`: «Pablo Núñez (sin ciudad)».',
    starter: "SELECT nombre || ' (' || ciudad || ')' AS cliente\nFROM clientes;",
    spec: { solucion: "SELECT nombre || ' (' || COALESCE(ciudad, 'sin ciudad') || ')' AS cliente FROM clientes;", nombres: true, variantes: [OTROS_DATOS.tienda] },
    hints: [
      { level: 'Orientación', text: 'Ejecuta y busca la fila vacía: ¿qué tiene de especial ese cliente?' },
      { level: 'Razonamiento', text: 'Unir algo con NULL da NULL. Hay que sustituir la ciudad vacía por un texto antes de unir.' },
      { level: 'Pseudocódigo', text: "nombre || ' (' || (ciudad, o 'sin ciudad' si falta) || ')'", pre: true },
      { level: 'Ayuda técnica', text: "`COALESCE(ciudad, 'sin ciudad')` en lugar de `ciudad`." },
    ],
    solution: { code: "SELECT nombre || ' (' || COALESCE(ciudad, 'sin ciudad') || ')' AS cliente\nFROM clientes;", explanation: 'COALESCE devuelve la ciudad o, si es NULL, el texto de reserva. Así la unión con || nunca recibe un NULL.' },
    reference: ["SELECT nombre || ' (' || IFNULL(ciudad, 'sin ciudad') || ')' AS cliente FROM clientes;", "SELECT CONCAT(nombre, ' (', CASE WHEN ciudad IS NULL THEN 'sin ciudad' ELSE ciudad END, ')') AS cliente FROM clientes;"],
    wrongs: [{ code: "SELECT CONCAT(nombre, ' (', ciudad, ')') AS cliente FROM clientes;", category: 'logica' }],
  },

  // ---------- Reto del módulo
  'sql-reto-prestamos': {
    id: 'sql-reto-prestamos', type: 'code', variant: 'build', kindLabel: 'Reto del módulo', topic: 'Funciones',
    title: 'El informe de préstamos', difficulty: 3, xp: 45, concepts: ['sql-case', 'sql-f-fechas', 'sql-f-null'], pagina: 'biblioteca',
    statement: 'Prepara el informe de préstamos **a fecha de 1 de diciembre de 2025** (`\'2025-12-01\'`). Para cada préstamo, muestra:\n\n- `id`\n- `estado`: `Devuelto` si tiene fecha de devolución, `Pendiente` si no.\n- `dias`: los días que duró o, si no se ha devuelto, los que lleva fuera hasta el 1 de diciembre de 2025, **como número entero**.\n\nOrdénalos por `id`.',
    starter: '-- Escribe aquí tu consulta\n',
    spec: {
      solucion: "SELECT id, CASE WHEN fecha_devolucion IS NULL THEN 'Pendiente' ELSE 'Devuelto' END AS estado, CAST(julianday(COALESCE(fecha_devolucion, '2025-12-01')) - julianday(fecha_salida) AS INTEGER) AS dias FROM prestamos ORDER BY id;",
      nombres: true, variantes: [OTROS_DATOS.biblioteca],
      misconceptions: [{ sql: "SELECT id, CASE WHEN fecha_devolucion IS NULL THEN 'Pendiente' ELSE 'Devuelto' END AS estado, CAST(julianday(fecha_devolucion) - julianday(fecha_salida) AS INTEGER) AS dias FROM prestamos ORDER BY id;", title: 'A los pendientes les faltan los días', msg: 'Si la devolución es NULL, la resta también da NULL. Usa la fecha del informe en su lugar: `COALESCE(fecha_devolucion, \'2025-12-01\')`.', category: 'logica' }],
    },
    hints: [
      { level: 'Orientación', text: 'Junta lo del módulo: CASE para el estado, julianday para los días y COALESCE para los préstamos sin devolver.' },
      { level: 'Razonamiento', text: "Para los pendientes, la «fecha de fin» es el 1 de diciembre: `COALESCE(fecha_devolucion, '2025-12-01')`. CAST(… AS INTEGER) deja los días sin decimales." },
      { level: 'Pseudocódigo', text: "estado = CASE devolución vacía → 'Pendiente', si no → 'Devuelto'\ndias = entero( julianday(devolución o '2025-12-01') − julianday(salida) )\nORDER BY id", pre: true },
      { level: 'Ayuda técnica', text: "`CAST(julianday(COALESCE(fecha_devolucion, '2025-12-01')) - julianday(fecha_salida) AS INTEGER) AS dias`" },
    ],
    solution: { code: "SELECT id,\n       CASE WHEN fecha_devolucion IS NULL THEN 'Pendiente' ELSE 'Devuelto' END AS estado,\n       CAST(julianday(COALESCE(fecha_devolucion, '2025-12-01'))\n            - julianday(fecha_salida) AS INTEGER) AS dias\nFROM prestamos\nORDER BY id;", explanation: 'CASE decide el estado; COALESCE pone la fecha del informe a los préstamos sin devolver, julianday calcula la diferencia y CAST la deja en un entero.' },
    reference: ["SELECT id, IIF(fecha_devolucion IS NULL, 'Pendiente', 'Devuelto') AS estado, CAST(julianday(IFNULL(fecha_devolucion, '2025-12-01')) - julianday(fecha_salida) AS INTEGER) AS dias FROM prestamos ORDER BY id;"],
    wrongs: [
      { code: "SELECT id, CASE WHEN fecha_devolucion IS NULL THEN 'Pendiente' ELSE 'Devuelto' END AS estado, CAST(julianday(fecha_devolucion) - julianday(fecha_salida) AS INTEGER) AS dias FROM prestamos ORDER BY id;", category: 'logica' },
      { code: "SELECT id, CASE WHEN fecha_devolucion = NULL THEN 'Pendiente' ELSE 'Devuelto' END AS estado, CAST(julianday(COALESCE(fecha_devolucion, '2025-12-01')) - julianday(fecha_salida) AS INTEGER) AS dias FROM prestamos ORDER BY id;", category: 'logica' },
    ],
  },
});

export const REVIEW_M4 = [
  { id: 'sql-r-substr', concept: 'sql-f-texto', mode: 'choice', question: 'En SQL, ¿en qué número empiezan las posiciones de SUBSTR?', options: [{ text: 'En 1', correct: true }, { text: 'En 0' }, { text: 'Depende del texto' }], explain: "`SUBSTR('Moonix', 1, 4)` da «Moon»." },
  { id: 'sql-r-upper', concept: 'sql-f-texto', mode: 'choice', question: "En SQLite, `UPPER('ñandú')` da…", options: [{ text: 'ñANDú', correct: true }, { text: 'ÑANDÚ' }, { text: 'Un error' }], explain: 'SQLite solo cambia las letras sin tilde (ni ñ).' },
  { id: 'sql-r-round', concept: 'sql-f-numeros', mode: 'text', question: '¿Qué devuelve `ROUND(2.345, 2)`?', answer: '2.35', explain: 'Dos decimales; el 5 sube.' },
  { id: 'sql-r-resto', concept: 'sql-f-numeros', mode: 'text', question: '¿Qué devuelve `17 % 5`?', answer: '2', explain: '17 = 3 × 5 + 2.' },
  { id: 'sql-r-dias', concept: 'sql-f-fechas', mode: 'choice', question: '¿Cómo se calculan los días entre dos fechas en SQLite?', options: [{ text: 'julianday(fin) - julianday(inicio)', correct: true }, { text: 'fin - inicio' }, { text: 'DATEDIFF(fin, inicio)' }], explain: 'DATEDIFF es de MySQL; restar los textos no sirve.' },
  { id: 'sql-r-case', concept: 'sql-case', mode: 'choice', question: 'Si ninguna condición de un CASE se cumple y no hay ELSE, devuelve…', options: [{ text: 'NULL', correct: true }, { text: 'un error' }, { text: 'el valor de la primera condición' }], explain: 'Sin ELSE, el resultado es NULL.' },
  { id: 'sql-r-coalesce', concept: 'sql-f-null', mode: 'text', question: "¿Qué devuelve `COALESCE(NULL, 0, 5)`?", answer: '0', explain: 'El primer valor no NULL es 0 (el cero no es NULL).' },
];
