// SQL · Consultas · Módulo 2 · Filtrar con WHERE.
// W3Schools: WHERE · AND · OR · NOT · Operators · IN · BETWEEN · LIKE · Wildcards · NULL Values.
// Requisito: módulo 1.
import { conBase, OTROS_DATOS } from './comun.js';

export const CONCEPTS_M2 = {
  'sql-where': { name: 'Filtrar filas con WHERE y comparaciones', short: 'WHERE' },
  'sql-logica': { name: 'Combinar condiciones con AND, OR y NOT', short: 'AND / OR' },
  'sql-in-between': { name: 'Listas y rangos con IN y BETWEEN', short: 'IN / BETWEEN' },
  'sql-like': { name: 'Buscar patrones con LIKE', short: 'LIKE' },
  'sql-null': { name: 'Valores vacíos: NULL, IS NULL', short: 'NULL' },
};

// ===================================================================== 2.1
const L_WHERE = {
  id: 'sql-where', moduleId: 'sql-m2', code: '2.1', title: 'Elegir filas con WHERE', minutes: 25, bonusXp: 25,
  teaser: 'Hasta ahora salían todas las filas. Con WHERE te quedas solo con las que cumplen una condición: los productos baratos, los clientes de Madrid, los pedidos pendientes.',
  celebration: 'Ya filtras filas con WHERE comparando números, textos y fechas.',
  objectives: ['Filtrar filas con WHERE', 'Comparar con =, <>, <, >, <= y >=', 'Comparar textos (entre comillas simples) y fechas', 'Saber cómo trata = las mayúsculas en MariaDB'],
  prerequisites: ['Módulo 1'],
  steps: [
    {
      id: 'condicion', title: 'Una condición para cada fila', concepts: ['sql-where'],
      blocks: [
        { type: 'p', text: '**WHERE** va detrás de FROM y lleva una **condición**. La base de datos la comprueba fila a fila y solo deja las que la cumplen. Por ejemplo, los productos de menos de 20 €:' },
        { type: 'code', run: true, code: 'SELECT nombre, precio\nFROM productos\nWHERE precio < 20;', pagina: 'tienda' },
        {
          type: 'five', items: {
            '= y <>': 'Igual y distinto. También se puede escribir `!=` para distinto.',
            '< y >': 'Menor y mayor.',
            '<= y >=': 'Menor o igual y mayor o igual.',
          },
        },
        { type: 'callout', tone: 'info', title: 'Un solo signo igual', text: 'En SQL, comparar es `=` (uno solo), no `==` como en Python o JavaScript: `==` da error de sintaxis.' },
        {
          type: 'check', id: 'sql-q-sinstock', concept: 'sql-where', mode: 'text',
          question: '¿Cuántas filas devuelve esta consulta?', code: 'SELECT nombre FROM productos WHERE stock = 0;', answer: '2',
          explain: 'La Agenda 2026 y la Alfombrilla XXL están agotadas.',
        },
      ],
    },
    {
      id: 'textos', title: 'Textos y fechas', concepts: ['sql-where'],
      blocks: [
        { type: 'p', text: 'Para comparar con un texto, el texto va entre **comillas simples**:' },
        { type: 'code', run: true, code: "SELECT nombre, ciudad\nFROM clientes\nWHERE ciudad = 'Madrid';", pagina: 'tienda' },
        { type: 'p', text: 'Cambia `\'Madrid\'` por `\'madrid\'` y ejecuta: salen los mismos. En MariaDB, con la configuración habitual (una *collation* acabada en `_ci`, de *case insensitive*), `=` **no distingue mayúsculas**: «madrid» y «Madrid» son iguales. Normalmente tampoco distingue tildes.' },
        { type: 'more', summary: 'En otras bases de datos', items: ['En PostgreSQL y SQLite, `=` sí distingue mayúsculas: `\'madrid\'` no encontraría «Madrid».', 'En MariaDB depende de la collation de la columna: con una acabada en `_bin` o `_cs`, sí las distingue.'] },
        { type: 'p', text: 'Las fechas (columnas de tipo `DATE`) se escriben entre comillas con el formato `\'AAAA-MM-DD\'`, y se pueden comparar con `<` y `>`. Clientes dados de alta desde junio de 2025:' },
        { type: 'code', run: true, code: "SELECT nombre, fecha_alta\nFROM clientes\nWHERE fecha_alta >= '2025-06-01';", pagina: 'tienda' },
        {
          type: 'check', id: 'sql-q-comilla-texto', concept: 'sql-where', mode: 'choice',
          question: "¿Qué pasa con `SELECT * FROM clientes WHERE ciudad = Madrid;` (sin comillas)?",
          options: [
            { text: 'Da error: MariaDB busca una columna que se llame Madrid', correct: true },
            { text: 'Devuelve los clientes de Madrid', why: 'Sin comillas, Madrid es un **nombre** (de columna), no un texto. Como no existe esa columna, da error.' },
            { text: 'No devuelve nada, pero no da error', why: "Da error: «Unknown column 'Madrid' in 'where clause'»." },
          ],
        },
        {
          type: 'check', id: 'sql-q-noentregado', concept: 'sql-where', mode: 'text',
          question: 'Hay 12 pedidos y 6 están entregados. ¿Cuántas filas devuelve esta consulta?', code: "SELECT id FROM pedidos WHERE estado <> 'entregado';", answer: '6',
          explain: '`<>` deja las filas cuyo estado es distinto de entregado: cancelados, enviados y pendientes.',
        },
      ],
    },
    { id: 'a1', activity: 'sql-where-predict' },
    { id: 'a2', activity: 'sql-where-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`WHERE condición` va tras FROM y deja solo las filas que la cumplen.',
    'Comparaciones: `=`, `<>` (o `!=`), `<`, `>`, `<=`, `>=`.',
    'Los textos van entre comillas simples. En MariaDB (con la collation habitual), `=` no distingue mayúsculas.',
    "Las fechas se escriben `'AAAA-MM-DD'` y se comparan con `<`, `>`, `=`…",
  ],
};

// ===================================================================== 2.2
const L_LOGICA = {
  id: 'sql-logica', moduleId: 'sql-m2', code: '2.2', title: 'Varias condiciones: AND, OR y NOT', minutes: 25, bonusXp: 25,
  teaser: 'Casi siempre buscas por más de una cosa a la vez: productos de electrónica y baratos, clientes de Madrid o de Sevilla. Ojo con mezclar AND y OR sin paréntesis.',
  celebration: 'Ya combinas condiciones con AND, OR y NOT, y sabes cuándo hacen falta paréntesis.',
  objectives: ['Exigir varias condiciones con AND', 'Aceptar una u otra con OR', 'Negar una condición con NOT', 'Usar paréntesis cuando se mezclan AND y OR'],
  prerequisites: ['Lección 2.1'],
  steps: [
    {
      id: 'and-or', title: 'AND y OR', concepts: ['sql-logica'],
      blocks: [
        { type: 'p', text: '**AND** exige que se cumplan **las dos** condiciones; **OR**, que se cumpla **al menos una**. Productos de electrónica de menos de 50 €:' },
        { type: 'code', run: true, code: "SELECT nombre, categoria, precio\nFROM productos\nWHERE categoria = 'Electrónica' AND precio < 50;", pagina: 'tienda' },
        { type: 'p', text: 'Clientes de Madrid **o** de Sevilla:' },
        { type: 'code', run: true, code: "SELECT nombre, ciudad\nFROM clientes\nWHERE ciudad = 'Madrid' OR ciudad = 'Sevilla';", pagina: 'tienda' },
        { type: 'callout', tone: 'warn', title: 'OR repite la columna', text: "`WHERE ciudad = 'Madrid' OR 'Sevilla'` no hace lo que parece: la segunda parte no compara nada. Cada lado del OR tiene que ser una condición completa: `ciudad = 'Madrid' OR ciudad = 'Sevilla'`." },
        { type: 'p', text: '**NOT** da la vuelta a una condición: `NOT (precio < 20)` es lo mismo que `precio >= 20`.' },
        { type: 'code', run: true, code: "SELECT nombre, categoria\nFROM productos\nWHERE NOT categoria = 'Electrónica';", pagina: 'tienda' },
        {
          type: 'check', id: 'sql-q-and', concept: 'sql-logica', mode: 'choice',
          question: '¿Qué filas deja `WHERE precio > 10 AND precio < 5`?',
          options: [
            { text: 'Ninguna: ningún precio es a la vez mayor que 10 y menor que 5', correct: true },
            { text: 'Las de precio mayor que 10 y las de precio menor que 5', why: 'Eso sería con OR. AND exige que se cumplan las dos a la vez.' },
            { text: 'Da error', why: 'Es una condición válida, aunque imposible de cumplir.' },
          ],
        },
      ],
    },
    {
      id: 'parentesis', title: 'AND va antes que OR', concepts: ['sql-logica'],
      blocks: [
        { type: 'p', text: 'Como en matemáticas la multiplicación va antes que la suma, en SQL **AND se evalúa antes que OR**. Queremos los productos de Papelería o de Hogar que cuesten más de 15 €. Compara estas dos consultas:' },
        { type: 'code', run: true, code: "SELECT nombre, categoria, precio\nFROM productos\nWHERE categoria = 'Papelería' OR categoria = 'Hogar' AND precio > 15;", pagina: 'tienda' },
        { type: 'code', run: true, code: "SELECT nombre, categoria, precio\nFROM productos\nWHERE (categoria = 'Papelería' OR categoria = 'Hogar') AND precio > 15;", pagina: 'tienda' },
        { type: 'p', text: 'La primera se lee como «Papelería **o** (Hogar **y** más de 15 €)»: salen todos los de Papelería, aunque sean baratos. Los **paréntesis** de la segunda dicen lo que de verdad queremos.' },
        { type: 'callout', tone: 'tip', title: 'Ante la duda, paréntesis', text: 'Siempre que mezcles AND y OR, pon paréntesis aunque no hagan falta: la consulta se lee mejor y no te llevas sorpresas.' },
        {
          type: 'check', id: 'sql-q-parentesis', concept: 'sql-logica', mode: 'text',
          question: 'Con los datos de la tienda, ¿cuántas filas devuelve la **segunda** consulta (la de los paréntesis)?', answer: '2',
          explain: 'La Taza térmica y la Lámpara de escritorio: ningún producto de Papelería cuesta más de 15 €.',
        },
      ],
    },
    { id: 'a1', activity: 'sql-logica-fix' },
    { id: 'a2', activity: 'sql-logica-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`AND`: se cumplen las dos condiciones. `OR`: al menos una. `NOT`: lo contrario.',
    'Cada lado de AND u OR es una condición completa: `ciudad = \'A\' OR ciudad = \'B\'`.',
    'AND se evalúa antes que OR: al mezclarlos, usa paréntesis.',
  ],
};

// ===================================================================== 2.3
const L_PATRONES = {
  id: 'sql-patrones', moduleId: 'sql-m2', code: '2.3', title: 'Listas, rangos y patrones: IN, BETWEEN y LIKE', minutes: 30, bonusXp: 30,
  teaser: 'Tres atajos para condiciones muy frecuentes: estar en una lista, estar entre dos valores y parecerse a un patrón de texto.',
  celebration: 'Ya filtras con listas (IN), rangos (BETWEEN) y patrones de texto (LIKE con % y _).',
  objectives: ['Comprobar si un valor está en una lista con IN', 'Filtrar un rango (incluidos los extremos) con BETWEEN', 'Buscar textos con LIKE y los comodines % y _', 'Usar NOT IN, NOT BETWEEN y NOT LIKE'],
  prerequisites: ['Lección 2.2'],
  steps: [
    {
      id: 'in', title: 'IN: estar en una lista', concepts: ['sql-in-between'],
      blocks: [
        { type: 'p', text: '`IN (…)` es un atajo para varios OR sobre la misma columna. Estos dos WHERE son equivalentes:' },
        { type: 'code', run: true, code: "SELECT id, estado FROM pedidos\nWHERE estado = 'pendiente' OR estado = 'enviado';", pagina: 'tienda' },
        { type: 'code', run: true, code: "SELECT id, estado FROM pedidos\nWHERE estado IN ('pendiente', 'enviado');", pagina: 'tienda' },
        { type: 'p', text: 'Con **NOT IN** te quedas con lo que **no** está en la lista. Prueba a cambiar `IN` por `NOT IN`.' },
        {
          type: 'check', id: 'sql-q-in', concept: 'sql-in-between', mode: 'choice',
          question: "¿Qué socias del club devuelve `WHERE carnet IN ('A2', 'A1')`?",
          options: [
            { text: 'Las que tienen carnet A2 o A1', correct: true },
            { text: 'Las que tienen los dos carnets a la vez', why: 'Cada socia tiene un solo valor en la columna carnet. IN pregunta si ese valor está en la lista.' },
            { text: 'Las que no tienen carnet A', why: 'Eso sería `carnet <> \'A\'`. IN deja las que están en la lista.' },
          ],
        },
      ],
    },
    {
      id: 'between', title: 'BETWEEN: entre dos valores', concepts: ['sql-in-between'],
      blocks: [
        { type: 'p', text: '`BETWEEN a AND b` deja los valores desde `a` hasta `b`, **ambos incluidos**. Es lo mismo que `>= a AND <= b`. Libros publicados en los años 60:' },
        { type: 'code', run: true, code: 'SELECT titulo, anio\nFROM libros\nWHERE anio BETWEEN 1960 AND 1969;', pagina: 'biblioteca' },
        { type: 'p', text: 'También sirve con fechas (como textos `AAAA-MM-DD`). Préstamos que salieron en octubre de 2025:' },
        { type: 'code', run: true, code: "SELECT id, fecha_salida\nFROM prestamos\nWHERE fecha_salida BETWEEN '2025-10-01' AND '2025-10-31';", pagina: 'biblioteca' },
        {
          type: 'check', id: 'sql-q-between', concept: 'sql-in-between', mode: 'choice',
          question: '¿Incluye `WHERE cc BETWEEN 125 AND 400` una moto de exactamente 125 cc?',
          options: [
            { text: 'Sí: BETWEEN incluye los dos extremos', correct: true },
            { text: 'No: BETWEEN deja solo los valores de en medio', why: 'Los extremos cuentan: es `cc >= 125 AND cc <= 400`.' },
          ],
        },
      ],
    },
    {
      id: 'like', title: 'LIKE: parecerse a un patrón', concepts: ['sql-like'],
      blocks: [
        { type: 'p', text: '**LIKE** compara un texto con un **patrón** que lleva comodines:' },
        {
          type: 'five', items: {
            '%': 'Cualquier cantidad de caracteres (también ninguno). `\'C%\'`: empieza por C. `\'%de%\'`: contiene «de».',
            _: 'Exactamente **un** carácter cualquiera. `\'_u%\'`: la segunda letra es u.',
          },
        },
        { type: 'code', run: true, code: "SELECT nombre FROM productos\nWHERE nombre LIKE '%de%';", pagina: 'tienda' },
        { type: 'code', run: true, code: "SELECT nombre FROM clientes\nWHERE nombre LIKE '_u%';", pagina: 'tienda' },
        { type: 'callout', tone: 'info', title: 'LIKE y las mayúsculas', text: "Igual que `=`, en MariaDB `LIKE` sigue la collation de la columna: con la habitual (`_ci`), `LIKE 'madrid%'` encuentra «Madrid». En PostgreSQL, en cambio, LIKE sí distingue mayúsculas (allí se usa ILIKE para no distinguirlas)." },
        {
          type: 'more', summary: 'Más sobre los patrones', items: [
            '`NOT LIKE` deja los textos que **no** encajan en el patrón.',
            'Sin comodines, `LIKE \'Madrid\'` es lo mismo que `= \'Madrid\'`.',
            'Para buscar un `%` o un `_` de verdad, se usa ESCAPE: `LIKE \'%10!%%\' ESCAPE \'!\'` busca «10%».',
            'Para patrones más potentes, MariaDB tiene **REGEXP** (expresiones regulares): `WHERE nombre REGEXP \'^[AEIOU]\'` busca los que empiezan por vocal.',
          ],
        },
        {
          type: 'check', id: 'sql-q-like', concept: 'sql-like', mode: 'choice',
          question: "¿Qué títulos encuentra `WHERE titulo LIKE 'la %'`?",
          options: [
            { text: 'Los que empiezan por «La » (con espacio), como «La casa de los espíritus»', correct: true },
            { text: 'Los que contienen «la» en cualquier sitio', why: 'Para eso harían falta `%` a los dos lados: `\'%la%\'`.' },
            { text: 'Ninguno, porque los títulos empiezan por mayúscula', why: 'En MariaDB (con la collation habitual), LIKE no distingue mayúsculas: «la» encaja con «La».' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'sql-patrones-complete' },
    { id: 'a2', activity: 'sql-patrones-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    "`IN ('a', 'b')`: el valor está en la lista. `NOT IN`: no está.",
    '`BETWEEN a AND b`: entre a y b, **incluidos** los dos.',
    "`LIKE` con comodines: `%` (cualquier cantidad de caracteres) y `_` (uno). `'C%'` empieza por C.",
    'En MariaDB, con la collation habitual, ni LIKE ni `=` distinguen mayúsculas.',
  ],
};

// ===================================================================== 2.4
const L_NULL = {
  id: 'sql-null', moduleId: 'sql-m2', code: '2.4', title: 'Datos vacíos: NULL', minutes: 25, bonusXp: 25,
  teaser: 'Un cliente sin email, una moto sin color, un préstamo que aún no se ha devuelto… NULL significa «no sabemos» y tiene sus propias reglas.',
  celebration: 'Ya sabes qué es NULL, cómo buscarlo con IS NULL y por qué se escapa de las comparaciones normales.',
  objectives: ['Explicar qué significa NULL', 'Buscar valores vacíos con IS NULL e IS NOT NULL', 'Saber por qué = NULL no funciona', 'Tener en cuenta los NULL al filtrar con <>'],
  prerequisites: ['Lección 2.3'],
  steps: [
    {
      id: 'que-es', title: 'NULL no es cero ni texto vacío', concepts: ['sql-null'],
      blocks: [
        { type: 'p', text: '**NULL** significa que el dato **no existe o no se conoce**. No es 0 ni el texto vacío `\'\'`: es la ausencia de valor. En la biblioteca, un préstamo con `fecha_devolucion` NULL es un libro que **aún no han devuelto**.' },
        { type: 'code', run: true, code: 'SELECT * FROM prestamos;', pagina: 'biblioteca' },
        { type: 'p', text: 'Para buscar los vacíos no sirve `=`: hay que usar **IS NULL** (o **IS NOT NULL** para los que tienen valor).' },
        { type: 'code', run: true, code: 'SELECT id, libro_id, fecha_salida\nFROM prestamos\nWHERE fecha_devolucion IS NULL;', pagina: 'biblioteca' },
        { type: 'p', text: 'Prueba a cambiar `IS NULL` por `= NULL`: no sale ninguna fila, y tampoco da error.' },
        {
          type: 'check', id: 'sql-q-isnull', concept: 'sql-null', mode: 'choice',
          question: '¿Qué condición encuentra los clientes **sin** email?',
          options: [
            { text: '`WHERE email IS NULL`', correct: true },
            { text: '`WHERE email = NULL`', why: 'Comparar con NULL usando `=` nunca da verdadero: hay que usar IS NULL.' },
            { text: "`WHERE email = ''`", why: 'Eso busca un email que sea un texto vacío. Un email desconocido es NULL, no un texto vacío.' },
          ],
        },
      ],
    },
    {
      id: 'comparar', title: 'NULL se escapa de las comparaciones', concepts: ['sql-null'],
      blocks: [
        { type: 'p', text: 'Cualquier comparación con NULL da como resultado «desconocido», y WHERE solo deja pasar lo que es **verdadero**. Por eso, el cliente sin ciudad **no sale** ni en `= \'Madrid\'` ni en `<> \'Madrid\'`:' },
        { type: 'code', run: true, code: "SELECT nombre, ciudad\nFROM clientes\nWHERE ciudad <> 'Madrid';", pagina: 'tienda' },
        { type: 'p', text: 'Si también quieres los que no tienen ciudad, dilo expresamente:' },
        { type: 'code', run: true, code: "SELECT nombre, ciudad\nFROM clientes\nWHERE ciudad <> 'Madrid' OR ciudad IS NULL;", pagina: 'tienda' },
        { type: 'callout', tone: 'warn', title: 'Un error muy frecuente', text: '`<>`, `NOT IN` y `NOT LIKE` dejan fuera las filas con NULL en esa columna. Cuando una columna puede estar vacía, pregúntate siempre: ¿qué quiero hacer con los NULL?' },
        {
          type: 'check', id: 'sql-q-nonegro', concept: 'sql-null', mode: 'text',
          question: "El club tiene 9 motos: 2 negras, 6 de otros colores y 1 sin color (NULL). ¿Cuántas filas devuelve esta consulta?", code: "SELECT modelo FROM motos WHERE color <> 'negro';", answer: '6',
          explain: 'La moto sin color no cumple `<> \'negro\'`: comparar NULL da «desconocido» y WHERE la deja fuera.',
        },
      ],
    },
    { id: 'a1', activity: 'sql-null-predict' },
    { id: 'a2', activity: 'sql-null-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'NULL es la ausencia de valor: no es 0 ni el texto vacío.',
    'Se busca con `IS NULL` y `IS NOT NULL`; `= NULL` nunca encuentra nada.',
    'Comparar con NULL da «desconocido» y WHERE descarta esas filas.',
    '`<>`, `NOT IN` y `NOT LIKE` dejan fuera los NULL: añade `OR col IS NULL` si los quieres.',
  ],
};

export const LESSONS_M2 = [L_WHERE, L_LOGICA, L_PATRONES, L_NULL];

export const ACTIVITIES_M2 = conBase({
  // ---------- 2.1
  'sql-where-predict': {
    id: 'sql-where-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'WHERE',
    title: 'Clientes de la capital', difficulty: 1, xp: 10, concepts: ['sql-where'], pagina: 'tienda',
    prompt: 'Tres clientes son de Madrid (escrito así, con mayúscula). **¿Cuántas filas** devuelve esta consulta en MariaDB?',
    code: "SELECT nombre FROM clientes\nWHERE ciudad = 'madrid';",
    options: [
      { text: '3', correct: true },
      { text: 'Ninguna', concept: 'sql-where', why: 'En MariaDB, con la collation habitual (`_ci`), `=` no distingue mayúsculas: «madrid» es igual que «Madrid». (En PostgreSQL o SQLite sí saldría ninguna.)' },
      { text: 'Da error', concept: 'sql-where', why: 'No hay error: el texto va entre comillas simples, así que es correcto.' },
      { text: '10', concept: 'sql-where', why: 'WHERE solo deja las filas que cumplen la condición.' },
    ],
    explain: ['La collation habitual de MariaDB acaba en `_ci` (*case insensitive*).', 'Con ella, `=` compara los textos sin distinguir mayúsculas.', 'Por eso «madrid» encuentra los tres clientes de «Madrid».'],
  },
  'sql-where-build': {
    id: 'sql-where-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'WHERE',
    title: 'Productos agotados', difficulty: 1, xp: 20, concepts: ['sql-where'], pagina: 'tienda',
    statement: 'El almacén quiere saber qué productos están **agotados** (sin stock). Muestra su **nombre** y su **categoría**.',
    starter: '-- Escribe aquí tu consulta\n',
    spec: {
      solucion: 'SELECT nombre, categoria FROM productos WHERE stock = 0;', variantes: [OTROS_DATOS.tienda],
      must: [{ re: 'where', flags: 'i', msg: 'Escribe la condición con WHERE, comparando el stock.' }],
    },
    hints: [
      { level: 'Orientación', text: '¿Qué columna dice cuántas unidades quedan de cada producto?' },
      { level: 'Razonamiento', text: 'Agotado significa que el stock es exactamente 0.' },
      { level: 'Pseudocódigo', text: 'SELECT nombre, categoria FROM productos WHERE stock es igual a 0', pre: true },
      { level: 'Ayuda técnica', text: '`SELECT nombre, categoria FROM productos WHERE stock = 0;`' },
    ],
    solution: { code: 'SELECT nombre, categoria\nFROM productos\nWHERE stock = 0;', explanation: 'WHERE se queda con las filas cuyo stock es 0.' },
    reference: ['SELECT nombre, categoria FROM productos WHERE stock < 1;', 'select nombre, categoria from productos where not stock > 0'],
    wrongs: [
      { code: "SELECT nombre, categoria FROM productos WHERE nombre = 'Agenda 2026' OR nombre = 'Alfombrilla XXL';", category: 'logica' },
      { code: 'SELECT nombre, categoria FROM productos WHERE stock > 0;', category: 'logica' },
    ],
  },

  // ---------- 2.2
  'sql-logica-fix': {
    id: 'sql-logica-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: 'AND / OR',
    title: 'Motos grandes de dos marcas', difficulty: 2, xp: 20, concepts: ['sql-logica'], pagina: 'motos',
    statement: 'Lunakiri quiere las motos **Kawasaki o Honda** que tengan **al menos 400 cc**. La consulta se ejecuta, pero se cuela una moto de menos de 400 cc. Corrígela.',
    starter: "SELECT marca, modelo, cc\nFROM motos\nWHERE marca = 'Kawasaki' OR marca = 'Honda' AND cc >= 400;",
    spec: { solucion: "SELECT marca, modelo, cc FROM motos WHERE (marca = 'Kawasaki' OR marca = 'Honda') AND cc >= 400;", variantes: [OTROS_DATOS.motos, { label: 'Con una moto de 400 cc justos', sql: "INSERT INTO motos VALUES (20, 3, 'Honda', 'NX400', 400, 2024, 'rojo');" }] },
    hints: [
      { level: 'Orientación', text: 'Ejecuta y mira qué moto sobra: ¿por qué ha pasado el filtro?' },
      { level: 'Razonamiento', text: 'AND se evalúa antes que OR: la consulta se está leyendo como «Kawasaki o (Honda y 400 cc o más)».' },
      { level: 'Pseudocódigo', text: 'WHERE (marca Kawasaki O marca Honda) Y cc al menos 400', pre: true },
      { level: 'Ayuda técnica', text: "`WHERE (marca = 'Kawasaki' OR marca = 'Honda') AND cc >= 400`" },
    ],
    solution: { code: "SELECT marca, modelo, cc\nFROM motos\nWHERE (marca = 'Kawasaki' OR marca = 'Honda') AND cc >= 400;", explanation: 'Los paréntesis agrupan las dos marcas, y el AND se aplica a las dos. Sin ellos, la condición de los cc solo afectaba a Honda.' },
    reference: ["SELECT marca, modelo, cc FROM motos WHERE marca IN ('Kawasaki', 'Honda') AND cc >= 400;", "SELECT marca, modelo, cc FROM motos WHERE (marca = 'Kawasaki' AND cc >= 400) OR (marca = 'Honda' AND cc >= 400);"],
    wrongs: [{ code: "SELECT marca, modelo, cc FROM motos WHERE (marca = 'Kawasaki' OR marca = 'Honda') AND cc > 400;", category: 'logica' }],
  },
  'sql-logica-build': {
    id: 'sql-logica-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'AND / OR',
    title: 'Regalos baratos', difficulty: 2, xp: 25, concepts: ['sql-logica', 'sql-where'], pagina: 'tienda',
    statement: 'Buscamos un regalo: productos de **Papelería o de Hogar** que cuesten **menos de 15 €** y que **estén disponibles** (con stock). Muestra el **nombre** y el **precio**.',
    starter: '-- Escribe aquí tu consulta\n',
    spec: { solucion: "SELECT nombre, precio FROM productos WHERE (categoria = 'Papelería' OR categoria = 'Hogar') AND precio < 15 AND stock > 0;", variantes: [OTROS_DATOS.tienda, { label: 'Con un producto de Hogar barato', sql: "INSERT INTO productos VALUES (20, 'Posavasos', 'Hogar', 6.50, 40), (21, 'Imán de nevera', 'Hogar', 3.00, 0);" }] },
    hints: [
      { level: 'Orientación', text: 'Son tres condiciones: la categoría (una de dos), el precio y el stock.' },
      { level: 'Razonamiento', text: 'Las dos categorías van con OR y entre paréntesis; las otras condiciones, con AND.' },
      { level: 'Pseudocódigo', text: 'WHERE (categoría Papelería O Hogar) Y precio menor que 15 Y stock mayor que 0', pre: true },
      { level: 'Ayuda técnica', text: "`WHERE (categoria = 'Papelería' OR categoria = 'Hogar') AND precio < 15 AND stock > 0`" },
    ],
    solution: { code: "SELECT nombre, precio\nFROM productos\nWHERE (categoria = 'Papelería' OR categoria = 'Hogar')\n  AND precio < 15\n  AND stock > 0;", explanation: 'La Agenda 2026 cuesta menos de 15 € pero está agotada, así que el filtro del stock la deja fuera.' },
    reference: ["SELECT nombre, precio FROM productos WHERE categoria IN ('Papelería', 'Hogar') AND precio < 15 AND stock <> 0;"],
    wrongs: [
      { code: "SELECT nombre, precio FROM productos WHERE categoria = 'Papelería' OR categoria = 'Hogar' AND precio < 15 AND stock > 0;", category: 'logica' },
      { code: "SELECT nombre, precio FROM productos WHERE (categoria = 'Papelería' OR categoria = 'Hogar') AND precio < 15;", category: 'logica' },
    ],
  },

  // ---------- 2.3
  'sql-patrones-complete': {
    id: 'sql-patrones-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: 'LIKE',
    title: 'Los libros «de la…»', difficulty: 1, xp: 15, concepts: ['sql-like'], pagina: 'biblioteca',
    statement: 'Completa la consulta para encontrar los libros cuyo título **empieza por «La »** (la palabra La seguida de un espacio).',
    starter: "SELECT titulo FROM libros\nWHERE titulo ___ '___';",
    spec: { blanks: true, solucion: "SELECT titulo FROM libros WHERE titulo LIKE 'La %';", variantes: [OTROS_DATOS.biblioteca, { label: 'Con más títulos', sql: "INSERT INTO libros VALUES (20, 'La sombra del viento', NULL, 2001, 'Novela', 576), (21, 'Plaza de la Luna', NULL, 2015, 'Cuentos', 120);" }] },
    hints: [
      { level: 'Orientación', text: 'Para buscar por un patrón de texto se usa LIKE.' },
      { level: 'Razonamiento', text: 'El título empieza por «La » y después puede venir cualquier cosa: eso es el comodín %.' },
      { level: 'Pseudocódigo', text: "titulo LIKE 'La ' seguido de cualquier cosa", pre: true },
      { level: 'Ayuda técnica', text: "`WHERE titulo LIKE 'La %'`" },
    ],
    solution: { code: "SELECT titulo FROM libros\nWHERE titulo LIKE 'La %';", explanation: '`%` al final: empieza por «La » y sigue con cualquier cosa. El espacio evita que salgan títulos como «Ladrones…».' },
    reference: ["SELECT titulo FROM libros WHERE titulo LIKE 'la %';"],
    wrongs: [{ code: "SELECT titulo FROM libros WHERE titulo LIKE '%La %';", category: 'logica' }, { code: "SELECT titulo FROM libros WHERE titulo = 'La %';", category: 'logica' }],
  },
  'sql-patrones-build': {
    id: 'sql-patrones-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'BETWEEN',
    title: 'Motos recientes de carnet A2', difficulty: 2, xp: 25, concepts: ['sql-in-between'], pagina: 'motos',
    statement: 'Muestra el **modelo**, la **cilindrada** (`cc`) y el **año** de las motos fabricadas **entre 2022 y 2024** (ambos incluidos) que tengan **entre 300 y 700 cc** (también incluidos).',
    starter: '-- Escribe aquí tu consulta\n',
    spec: { solucion: 'SELECT modelo, cc, anio FROM motos WHERE anio BETWEEN 2022 AND 2024 AND cc BETWEEN 300 AND 700;', variantes: [OTROS_DATOS.motos, { label: 'Con motos en los extremos', sql: "INSERT INTO motos VALUES (20, 3, 'KTM', 'Duke 390', 300, 2022, 'naranja'), (21, 4, 'Aprilia', 'RS 660', 700, 2024, 'negro'), (22, 5, 'Royal Enfield', 'Hunter', 349, 2021, 'gris');" }] },
    hints: [
      { level: 'Orientación', text: 'Hay dos rangos: uno para el año y otro para la cilindrada.' },
      { level: 'Razonamiento', text: 'BETWEEN incluye los extremos, justo lo que piden. Une los dos rangos con AND.' },
      { level: 'Pseudocódigo', text: 'WHERE anio ENTRE 2022 Y 2024 Y cc ENTRE 300 Y 700', pre: true },
      { level: 'Ayuda técnica', text: '`WHERE anio BETWEEN 2022 AND 2024 AND cc BETWEEN 300 AND 700`' },
    ],
    solution: { code: 'SELECT modelo, cc, anio\nFROM motos\nWHERE anio BETWEEN 2022 AND 2024\n  AND cc BETWEEN 300 AND 700;', explanation: 'Dos BETWEEN unidos con AND. El AND de dentro de cada BETWEEN forma parte de él: SQL no se confunde.' },
    reference: ['SELECT modelo, cc, anio FROM motos WHERE anio >= 2022 AND anio <= 2024 AND cc >= 300 AND cc <= 700;'],
    wrongs: [{ code: 'SELECT modelo, cc, anio FROM motos WHERE anio > 2022 AND anio < 2024 AND cc > 300 AND cc < 700;', category: 'logica' }],
  },

  // ---------- 2.4
  'sql-null-predict': {
    id: 'sql-null-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'NULL',
    title: 'Fuera de Madrid', difficulty: 2, xp: 15, concepts: ['sql-null'], pagina: 'tienda',
    prompt: 'Hay 10 clientes: 3 de Madrid, 6 de otras ciudades y 1 sin ciudad (NULL). **¿Cuántas filas** devuelve esta consulta?',
    code: "SELECT nombre FROM clientes\nWHERE ciudad <> 'Madrid';",
    options: [
      { text: '6', correct: true },
      { text: '7', concept: 'sql-null', why: 'El cliente sin ciudad no sale: comparar NULL con `<>` da «desconocido», y WHERE solo deja pasar lo verdadero.' },
      { text: '3', concept: 'sql-where', why: '`<>` significa distinto: deja las ciudades que no son Madrid.' },
      { text: '10', concept: 'sql-where', why: 'WHERE descarta las filas que no cumplen la condición.' },
    ],
    explain: ['Los 3 de Madrid no cumplen `<> \'Madrid\'`.', 'El cliente sin ciudad tampoco sale: con NULL, la comparación es «desconocida».', 'Quedan los 6 de otras ciudades.'],
  },
  'sql-null-build': {
    id: 'sql-null-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'NULL',
    title: 'Libros que no han vuelto', difficulty: 2, xp: 20, concepts: ['sql-null'], pagina: 'biblioteca',
    statement: 'La bibliotecaria quiere la lista de préstamos **sin devolver**. Muestra el **id** del préstamo, el **libro_id** y la **fecha_salida**.',
    starter: '-- Escribe aquí tu consulta\n',
    spec: {
      solucion: 'SELECT id, libro_id, fecha_salida FROM prestamos WHERE fecha_devolucion IS NULL;', variantes: [OTROS_DATOS.biblioteca],
      misconceptions: [{ sql: 'SELECT id, libro_id, fecha_salida FROM prestamos WHERE fecha_devolucion = NULL;', title: '= NULL no encuentra nada', msg: 'Comparar con NULL usando `=` siempre da «desconocido», así que no sale ninguna fila. Usa `IS NULL`.', category: 'comprension' }],
    },
    hints: [
      { level: 'Orientación', text: '¿Qué columna se queda vacía mientras el libro no se devuelve?' },
      { level: 'Razonamiento', text: 'Un préstamo sin devolver tiene la fecha de devolución vacía: NULL. ¿Cómo se pregunta por NULL?' },
      { level: 'Pseudocódigo', text: 'SELECT id, libro_id, fecha_salida FROM prestamos WHERE fecha_devolucion ES NULL', pre: true },
      { level: 'Ayuda técnica', text: '`WHERE fecha_devolucion IS NULL`' },
    ],
    solution: { code: 'SELECT id, libro_id, fecha_salida\nFROM prestamos\nWHERE fecha_devolucion IS NULL;', explanation: 'NULL se busca con IS NULL; con `= NULL` no saldría nada.' },
    wrongs: [{ code: 'SELECT id, libro_id, fecha_salida FROM prestamos WHERE fecha_devolucion = NULL;', category: 'comprension' }, { code: 'SELECT id, libro_id, fecha_salida FROM prestamos WHERE fecha_devolucion IS NOT NULL;', category: 'logica' }],
  },

  // ---------- Reto del módulo
  'sql-reto-campana': {
    id: 'sql-reto-campana', type: 'code', variant: 'build', kindLabel: 'Reto del módulo', topic: 'WHERE',
    title: 'La campaña de correo', difficulty: 3, xp: 40, concepts: ['sql-logica', 'sql-null', 'sql-in-between'], pagina: 'tienda',
    statement: 'La tienda va a enviar un correo con ofertas a los clientes de **Madrid o de Valencia** que se dieron de alta **en 2025** y que **tienen email**. Muestra su **nombre** y su **email**.',
    starter: '-- Escribe aquí tu consulta\n',
    spec: {
      solucion: "SELECT nombre, email FROM clientes WHERE ciudad IN ('Madrid', 'Valencia') AND fecha_alta BETWEEN '2025-01-01' AND '2025-12-31' AND email IS NOT NULL;",
      variantes: [OTROS_DATOS.tienda, { label: 'Con clientes de otros años', sql: "INSERT INTO clientes VALUES (30, 'Rosa Mena', 'Valencia', 'rosa.mena@correo.es', '2024-12-30'), (31, 'Tomás Ibáñez', 'Madrid', 'tomas.ibanez@correo.es', '2026-01-02'), (32, 'Clara Pons', 'Valencia', 'clara.pons@correo.es', '2025-12-31');" }],
      misconceptions: [{ sql: "SELECT nombre, email FROM clientes WHERE ciudad IN ('Madrid', 'Valencia') AND fecha_alta BETWEEN '2025-01-01' AND '2025-12-31';", title: 'Se cuelan clientes sin email', msg: 'Faltan por descartar los clientes que no tienen email: añade `email IS NOT NULL`.', category: 'logica' }],
    },
    hints: [
      { level: 'Orientación', text: 'Son tres condiciones a la vez: la ciudad, la fecha de alta y el email.' },
      { level: 'Razonamiento', text: 'Ciudad: una de dos (IN o un OR entre paréntesis). Fecha: todo 2025, del 1 de enero al 31 de diciembre. Email: que no sea NULL.' },
      { level: 'Pseudocódigo', text: "WHERE ciudad EN ('Madrid', 'Valencia')\n  Y fecha_alta ENTRE '2025-01-01' Y '2025-12-31'\n  Y email NO ES NULL", pre: true },
      { level: 'Ayuda técnica', text: "`WHERE ciudad IN ('Madrid', 'Valencia') AND fecha_alta BETWEEN '2025-01-01' AND '2025-12-31' AND email IS NOT NULL`" },
    ],
    solution: { code: "SELECT nombre, email\nFROM clientes\nWHERE ciudad IN ('Madrid', 'Valencia')\n  AND fecha_alta BETWEEN '2025-01-01' AND '2025-12-31'\n  AND email IS NOT NULL;", explanation: 'IN para las dos ciudades, BETWEEN para el año (las fechas AAAA-MM-DD se comparan como texto) e IS NOT NULL para quedarse con quien tiene email.' },
    reference: ["SELECT nombre, email FROM clientes WHERE (ciudad = 'Madrid' OR ciudad = 'Valencia') AND fecha_alta LIKE '2025-%' AND email IS NOT NULL;", "SELECT nombre, email FROM clientes WHERE ciudad IN ('Madrid', 'Valencia') AND fecha_alta >= '2025-01-01' AND fecha_alta < '2026-01-01' AND email IS NOT NULL;"],
    wrongs: [
      { code: "SELECT nombre, email FROM clientes WHERE ciudad IN ('Madrid', 'Valencia') AND fecha_alta BETWEEN '2025-01-01' AND '2025-12-31';", category: 'logica' },
      { code: "SELECT nombre, email FROM clientes WHERE ciudad = 'Madrid' OR ciudad = 'Valencia' AND email IS NOT NULL;", category: 'logica' },
    ],
  },
});

export const REVIEW_M2 = [
  { id: 'sql-r-where', concept: 'sql-where', mode: 'choice', question: '¿Dónde va el WHERE?', options: [{ text: 'Después de FROM', correct: true }, { text: 'Antes de SELECT' }, { text: 'Entre SELECT y las columnas' }], explain: '`SELECT … FROM … WHERE …`' },
  { id: 'sql-r-distinto', concept: 'sql-where', mode: 'text', question: 'Escribe el operador estándar de SQL para «distinto de».', answer: '<>', explain: 'También vale `!=`, pero el estándar es `<>`.' },
  { id: 'sql-r-prioridad', concept: 'sql-logica', mode: 'choice', question: 'Sin paréntesis, ¿qué se evalúa antes?', options: [{ text: 'AND', correct: true }, { text: 'OR' }, { text: 'Lo que esté escrito primero' }], explain: 'AND va antes que OR, como la multiplicación antes que la suma.' },
  { id: 'sql-r-between', concept: 'sql-in-between', mode: 'choice', question: '`BETWEEN 1 AND 5` incluye…', options: [{ text: 'el 1 y el 5', correct: true }, { text: 'solo del 2 al 4' }, { text: 'el 1 pero no el 5' }], explain: 'BETWEEN incluye los dos extremos.' },
  { id: 'sql-r-porcentaje', concept: 'sql-like', mode: 'choice', question: "¿Qué encuentra `LIKE '%ción'`?", options: [{ text: 'Textos que terminan en «ción»', correct: true }, { text: 'Textos que empiezan por «ción»' }, { text: 'Textos de exactamente 5 letras' }], explain: '`%` delante: cualquier cosa antes y termina en «ción».' },
  { id: 'sql-r-isnull', concept: 'sql-null', mode: 'text', question: 'Completa: para buscar los valores vacíos se escribe `WHERE email ___`', answer: 'IS NULL', explain: '`= NULL` no funciona: hay que usar IS NULL.' },
];
