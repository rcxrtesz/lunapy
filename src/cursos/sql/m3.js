// SQL · Consultas · Módulo 3 · Ordenar y limitar.
// W3Schools: ORDER BY · SELECT TOP / LIMIT / FETCH FIRST. Además: varias columnas, NULL al ordenar,
// paginación con OFFSET y el orden en que se ejecuta una consulta.
// Requisito: módulo 2.
import { conBase, OTROS_DATOS } from './comun.js';

export const CONCEPTS_M3 = {
  'sql-order': { name: 'Ordenar con ORDER BY', short: 'ORDER BY' },
  'sql-limit': { name: 'Limitar filas con LIMIT y OFFSET', short: 'LIMIT' },
  'sql-orden-logico': { name: 'El orden en que se ejecuta una consulta', short: 'Orden lógico' },
};

// ===================================================================== 3.1
const L_ORDER = {
  id: 'sql-order', moduleId: 'sql-m3', code: '3.1', title: 'Ordenar con ORDER BY', minutes: 25, bonusXp: 25,
  teaser: 'Sin ORDER BY, las filas salen en el orden que le resulte cómodo a la base de datos. Si el orden importa, hay que pedirlo.',
  celebration: 'Ya ordenas resultados de menor a mayor y al revés, por varias columnas y sabes dónde quedan los NULL.',
  objectives: ['Ordenar con ORDER BY, de menor a mayor (ASC) y de mayor a menor (DESC)', 'Ordenar por varias columnas para desempatar', 'Ordenar por un alias o una columna calculada', 'Saber dónde colocan los NULL las bases de datos'],
  prerequisites: ['Módulo 2'],
  steps: [
    {
      id: 'asc-desc', title: 'De menor a mayor y al revés', concepts: ['sql-order'],
      blocks: [
        { type: 'p', text: '**ORDER BY** va al **final** de la consulta. Por defecto ordena de menor a mayor (**ASC**, ascendente); con **DESC**, de mayor a menor:' },
        { type: 'code', run: true, code: 'SELECT nombre, precio\nFROM productos\nORDER BY precio;', pagina: 'tienda' },
        { type: 'code', run: true, code: 'SELECT nombre, precio\nFROM productos\nORDER BY precio DESC;', pagina: 'tienda' },
        { type: 'p', text: 'Los textos se ordenan alfabéticamente y las fechas `AAAA-MM-DD`, de la más antigua a la más reciente. ORDER BY va detrás de WHERE:' },
        { type: 'code', run: true, code: "SELECT titulo, anio\nFROM libros\nWHERE genero = 'Novela'\nORDER BY anio DESC;", pagina: 'biblioteca' },
        {
          type: 'check', id: 'sql-q-desc', concept: 'sql-order', mode: 'choice',
          question: '¿Qué producto sale **el primero** con `ORDER BY precio DESC`?',
          options: [
            { text: 'El más caro', correct: true },
            { text: 'El más barato', why: 'Eso es con ASC (o sin poner nada). DESC ordena de mayor a menor.' },
            { text: 'El primero que se insertó en la tabla', why: 'ORDER BY ordena por la columna que le digas, no por cuándo se insertó cada fila.' },
          ],
        },
      ],
    },
    {
      id: 'varias', title: 'Desempatar con varias columnas', concepts: ['sql-order'],
      blocks: [
        { type: 'p', text: 'Puedes ordenar por **varias columnas**, separadas por comas: primero por la primera y, si empatan, por la segunda. Cada una lleva su propio ASC o DESC:' },
        { type: 'code', run: true, code: 'SELECT nombre, ciudad\nFROM clientes\nORDER BY ciudad, nombre;', pagina: 'tienda' },
        { type: 'code', run: true, code: 'SELECT categoria, nombre, precio\nFROM productos\nORDER BY categoria ASC, precio DESC;', pagina: 'tienda' },
        { type: 'p', text: 'Fíjate en el cliente sin ciudad: en MariaDB, **NULL va el primero** al ordenar de menor a mayor (y el último con DESC). Si los quieres al final, ordena antes por `ciudad IS NULL` (vale 0 si hay ciudad y 1 si no): `ORDER BY ciudad IS NULL, ciudad`.' },
        { type: 'code', run: true, code: 'SELECT nombre, ciudad\nFROM clientes\nORDER BY ciudad IS NULL, ciudad;', pagina: 'tienda' },
        { type: 'p', text: 'También puedes ordenar por una columna calculada, usando su alias:' },
        { type: 'code', run: true, code: 'SELECT nombre, precio * stock AS valor_almacen\nFROM productos\nORDER BY valor_almacen DESC;', pagina: 'tienda' },
        {
          type: 'more', summary: 'En otras bases de datos', items: [
            'PostgreSQL y Oracle colocan los NULL **al final** en ASC (al revés que MariaDB, MySQL, SQLite y SQL Server).',
            'PostgreSQL, Oracle y SQLite tienen `NULLS FIRST` / `NULLS LAST`; en MariaDB y MySQL no existen (da error de sintaxis).',
            'También se puede ordenar por la posición de la columna (`ORDER BY 2`), pero es fácil equivocarse si cambias las columnas: mejor el nombre.',
          ],
        },
        {
          type: 'check', id: 'sql-q-desempate', concept: 'sql-order', mode: 'choice',
          question: 'Con `ORDER BY ciudad, nombre`, ¿cuándo se mira el nombre?',
          options: [
            { text: 'Solo para ordenar a los clientes que tienen la misma ciudad', correct: true },
            { text: 'Siempre: primero se ordena por nombre', why: 'Es al revés: manda la primera columna (ciudad), y el nombre solo desempata.' },
            { text: 'Nunca: solo cuenta la primera columna', why: 'La segunda columna sirve para desempatar.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'sql-order-complete' },
    { id: 'a2', activity: 'sql-order-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`ORDER BY col` ordena de menor a mayor (ASC); `ORDER BY col DESC`, de mayor a menor.',
    'Va al final de la consulta, después de WHERE.',
    'Varias columnas: la primera manda y las siguientes desempatan; cada una con su ASC o DESC.',
    'En MariaDB, los NULL van primero en ASC; `ORDER BY col IS NULL, col` los manda al final.',
    'Se puede ordenar por un alias o por una columna calculada.',
  ],
};

// ===================================================================== 3.2
const L_LIMIT = {
  id: 'sql-limit', moduleId: 'sql-m3', code: '3.2', title: 'Los primeros: LIMIT y OFFSET', minutes: 25, bonusXp: 25,
  teaser: 'Los tres más caros, los cinco más recientes, la segunda página de resultados… LIMIT corta el resultado, y ORDER BY decide qué queda arriba.',
  celebration: 'Ya sacas «los N primeros» y paginas resultados con LIMIT y OFFSET, y sabes cómo se escribe en otras bases de datos.',
  objectives: ['Quedarse con las primeras filas con LIMIT', 'Saltarse filas con OFFSET para paginar', 'Combinar ORDER BY y LIMIT para sacar «los N mejores»', 'Reconocer TOP y FETCH FIRST de otras bases de datos'],
  prerequisites: ['Lección 3.1'],
  steps: [
    {
      id: 'limit', title: 'LIMIT: solo las primeras filas', concepts: ['sql-limit'],
      blocks: [
        { type: 'p', text: '**LIMIT n** va al final de todo y deja solo las **n primeras filas** del resultado. Junto con ORDER BY sirve para sacar «los N más…». Los tres productos más caros:' },
        { type: 'code', run: true, code: 'SELECT nombre, precio\nFROM productos\nORDER BY precio DESC\nLIMIT 3;', pagina: 'tienda' },
        { type: 'callout', tone: 'warn', title: 'LIMIT sin ORDER BY', text: 'Sin ORDER BY, «las 3 primeras» son las que la base de datos encuentre antes, y eso puede cambiar de un día para otro. Si te importa cuáles salen, ordena siempre.' },
        {
          type: 'more', summary: 'En otras bases de datos', items: [
            'MariaDB, MySQL, PostgreSQL y SQLite: `… ORDER BY precio DESC LIMIT 3`.',
            'MariaDB también admite `LIMIT 2, 3` (sáltate 2 y toma 3), que es lo mismo que `LIMIT 3 OFFSET 2`.',
            'SQL Server: `SELECT TOP 3 nombre, precio FROM productos ORDER BY precio DESC` (TOP va justo después de SELECT).',
            'Estándar SQL, Oracle, PostgreSQL y MariaDB (desde la 10.6): `… ORDER BY precio DESC FETCH FIRST 3 ROWS ONLY`.',
          ],
        },
        {
          type: 'check', id: 'sql-q-top', concept: 'sql-limit', mode: 'choice',
          question: 'Ejecutas `SELECT TOP 3 * FROM productos;` en Moonix. ¿Qué pasa?',
          options: [
            { text: 'Da error: TOP es de SQL Server y MariaDB no lo entiende', correct: true },
            { text: 'Devuelve los 3 primeros productos', why: 'Eso pasaría en SQL Server. En MariaDB se escribe `LIMIT 3` al final.' },
            { text: 'Devuelve los 3 más caros', why: 'Ni siquiera en SQL Server: sin ORDER BY no hay «más caros».' },
          ],
        },
      ],
    },
    {
      id: 'offset', title: 'OFFSET: paginar resultados', concepts: ['sql-limit'],
      blocks: [
        { type: 'p', text: '**OFFSET n** se salta las n primeras filas. Así funcionan las páginas de una tienda online: si cada página tiene 4 productos, la segunda es `LIMIT 4 OFFSET 4`, la tercera `LIMIT 4 OFFSET 8`…' },
        { type: 'code', run: true, code: '-- Página 2 del catálogo, del más barato al más caro\nSELECT nombre, precio\nFROM productos\nORDER BY precio\nLIMIT 4 OFFSET 4;', pagina: 'tienda' },
        { type: 'p', text: 'Cambia el OFFSET a 0 y a 8 para ver las páginas 1 y 3.' },
        {
          type: 'check', id: 'sql-q-offset', concept: 'sql-limit', mode: 'text',
          question: 'Si cada página tiene 10 filas, ¿qué número va en OFFSET para la **página 3**?', answer: '20',
          explain: 'Hay que saltarse las páginas 1 y 2: 2 × 10 = 20 filas. En general, OFFSET = (página − 1) × tamaño.',
        },
      ],
    },
    {
      id: 'orden-logico', title: 'Cómo lee SQL una consulta', concepts: ['sql-orden-logico'],
      blocks: [
        { type: 'p', text: 'Las partes de una consulta se **escriben** en un orden, pero se **ejecutan** en otro. Entenderlo explica muchas cosas:' },
        {
          type: 'five', items: {
            '1 · FROM': 'Qué tabla se lee.',
            '2 · WHERE': 'Qué filas se quedan.',
            '3 · SELECT': 'Qué columnas se calculan (y sus alias).',
            '4 · DISTINCT': 'Se quitan las filas repetidas.',
            '5 · ORDER BY': 'Se ordena el resultado.',
            '6 · LIMIT / OFFSET': 'Se corta el resultado ya ordenado.',
          },
        },
        { type: 'p', text: 'Por eso un alias de SELECT se puede usar en ORDER BY (que va después), pero **no** en WHERE (que va antes): cuando se filtra, el alias todavía no existe. Compruébalo:' },
        { type: 'code', run: true, error: true, code: "-- Error: Unknown column 'con_iva' in 'where clause'\nSELECT nombre, precio * 1.21 AS con_iva\nFROM productos\nWHERE con_iva > 100;", pagina: 'tienda' },
        { type: 'code', run: true, code: '-- Así sí: se repite el cálculo en WHERE\nSELECT nombre, precio * 1.21 AS con_iva\nFROM productos\nWHERE precio * 1.21 > 100;', pagina: 'tienda' },
        { type: 'p', text: 'Y por eso LIMIT corta **después** de ordenar: primero se ordenan todas las filas y luego se toman las primeras. En el módulo 5 añadirás GROUP BY y HAVING a esta lista.' },
        {
          type: 'check', id: 'sql-q-orden', concept: 'sql-orden-logico', mode: 'choice',
          question: 'En `SELECT … FROM … WHERE … ORDER BY … LIMIT 3`, ¿qué se hace **antes**?',
          options: [
            { text: 'Ordenar (ORDER BY) y después quedarse con 3 (LIMIT)', correct: true },
            { text: 'Quedarse con 3 filas cualesquiera y después ordenarlas', why: 'Si fuera así, «los 3 más caros» no funcionaría. LIMIT corta el resultado ya ordenado.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'sql-limit-predict' },
    { id: 'a2', activity: 'sql-limit-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`LIMIT n` deja las n primeras filas; `OFFSET m` se salta las m primeras.',
    'Para «los N más…», ORDER BY y LIMIT juntos. Sin ORDER BY, las primeras filas son impredecibles.',
    'Paginar: `LIMIT tamaño OFFSET (página − 1) × tamaño`.',
    'Otras formas: `LIMIT m, n` (MariaDB y MySQL), `FETCH FIRST n ROWS ONLY` (estándar) y `TOP n` (SQL Server, no funciona en MariaDB).',
    'Orden de ejecución: FROM → WHERE → SELECT → DISTINCT → ORDER BY → LIMIT.',
  ],
};

export const LESSONS_M3 = [L_ORDER, L_LIMIT];

export const ACTIVITIES_M3 = conBase({
  // ---------- 3.1
  'sql-order-complete': {
    id: 'sql-order-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: 'ORDER BY',
    title: 'Socias por antigüedad', difficulty: 1, xp: 15, concepts: ['sql-order'], pagina: 'motos',
    statement: 'Completa la consulta para listar las socias del club **de la más antigua a la más nueva** (según el año de alta, `alta`).',
    starter: 'SELECT nombre, alta\nFROM socias\n___ ___ alta;',
    spec: { blanks: true, solucion: 'SELECT nombre, alta FROM socias ORDER BY alta;', variantes: [{ label: 'Con otra socia', sql: "INSERT INTO socias VALUES (7, 'Alba', 'Bilbao', 'A2', 2019);" }] },
    hints: [
      { level: 'Orientación', text: 'Para ordenar el resultado hacen falta dos palabras clave antes de la columna.' },
      { level: 'Razonamiento', text: 'La más antigua es la de año de alta más pequeño: orden de menor a mayor, que es el que se usa por defecto.' },
      { level: 'Pseudocódigo', text: 'ORDENAR POR alta (de menor a mayor)', pre: true },
      { level: 'Ayuda técnica', text: '`ORDER BY alta;` (o `ORDER BY alta ASC;`)' },
    ],
    solution: { code: 'SELECT nombre, alta\nFROM socias\nORDER BY alta;', explanation: 'ASC es el orden por defecto: del año más pequeño (la más antigua) al más grande.' },
    reference: ['SELECT nombre, alta FROM socias ORDER BY alta ASC;'],
    wrongs: [{ code: 'SELECT nombre, alta FROM socias ORDER BY alta DESC;', category: 'logica' }],
  },
  'sql-order-build': {
    id: 'sql-order-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'ORDER BY',
    title: 'El catálogo por secciones', difficulty: 2, xp: 25, concepts: ['sql-order'], pagina: 'tienda',
    statement: 'Ordena el catálogo como en la web: el **nombre**, la **categoría** y el **precio** de todos los productos, **por categoría** (alfabéticamente) y, dentro de cada categoría, **del más caro al más barato**.',
    starter: '-- Escribe aquí tu consulta\n',
    spec: { solucion: 'SELECT nombre, categoria, precio FROM productos ORDER BY categoria, precio DESC;', variantes: [OTROS_DATOS.tienda] },
    hints: [
      { level: 'Orientación', text: 'Hay dos criterios de orden: el que manda (categoría) y el que desempata (precio).' },
      { level: 'Razonamiento', text: 'Cada columna de ORDER BY lleva su propio sentido: la categoría de A a Z (ASC) y el precio de mayor a menor (DESC).' },
      { level: 'Pseudocódigo', text: 'ORDER BY categoria (A-Z), precio (de mayor a menor)', pre: true },
      { level: 'Ayuda técnica', text: '`ORDER BY categoria, precio DESC`' },
    ],
    solution: { code: 'SELECT nombre, categoria, precio\nFROM productos\nORDER BY categoria, precio DESC;', explanation: 'La categoría manda (ASC por defecto) y el precio, en DESC, ordena dentro de cada categoría.' },
    reference: ['SELECT nombre, categoria, precio FROM productos ORDER BY categoria ASC, precio DESC;'],
    wrongs: [
      { code: 'SELECT nombre, categoria, precio FROM productos ORDER BY categoria, precio;', category: 'logica' },
      { code: 'SELECT nombre, categoria, precio FROM productos ORDER BY precio DESC, categoria;', category: 'logica' },
    ],
  },

  // ---------- 3.2
  'sql-limit-predict': {
    id: 'sql-limit-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'LIMIT',
    title: 'La segunda página', difficulty: 2, xp: 15, concepts: ['sql-limit'], pagina: 'tienda',
    prompt: 'Los productos más baratos, en orden, son: Bolígrafos (4.50), Cuaderno (7.95), Agenda (14.90), Taza (16.75), Alfombrilla (19.99), Funda (22.00)… **¿Qué devuelve** esta consulta?',
    code: 'SELECT nombre, precio\nFROM productos\nORDER BY precio\nLIMIT 3 OFFSET 2;',
    options: [
      { text: 'Agenda, Taza y Alfombrilla', correct: true },
      { text: 'Bolígrafos, Cuaderno y Agenda', concept: 'sql-limit', why: 'OFFSET 2 se salta las dos primeras filas (Bolígrafos y Cuaderno) antes de tomar 3.' },
      { text: 'Cuaderno, Agenda y Taza', concept: 'sql-limit', why: 'OFFSET 2 se salta **dos** filas, no una: empieza en la tercera.' },
      { text: 'Las 3 más caras, empezando por la tercera', concept: 'sql-order', why: 'ORDER BY precio sin DESC ordena de más barato a más caro.' },
    ],
    explain: ['ORDER BY precio ordena del más barato al más caro.', 'OFFSET 2 se salta Bolígrafos y Cuaderno.', 'LIMIT 3 toma las tres siguientes: Agenda, Taza y Alfombrilla.'],
  },
  'sql-limit-build': {
    id: 'sql-limit-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'LIMIT',
    title: 'Los más baratos disponibles', difficulty: 2, xp: 25, concepts: ['sql-limit', 'sql-order', 'sql-where'], pagina: 'tienda',
    statement: 'Para el apartado «Por menos de lo que piensas» de la web, muestra el **nombre** y el **precio** de los **3 productos más baratos que tengan stock**, del más barato al más caro.',
    starter: '-- Escribe aquí tu consulta\n',
    spec: {
      solucion: 'SELECT nombre, precio FROM productos WHERE stock > 0 ORDER BY precio LIMIT 3;', variantes: [OTROS_DATOS.tienda, { label: 'Con nuevos productos baratos', sql: "INSERT INTO productos VALUES (20, 'Gomas de borrar', 'Papelería', 1.20, 0), (21, 'Clips de colores', 'Papelería', 2.40, 80);" }],
      misconceptions: [{ sql: 'SELECT nombre, precio FROM productos ORDER BY precio LIMIT 3;', title: 'Se cuela un producto agotado', msg: 'Faltan por descartar los productos sin stock: añade un WHERE antes del ORDER BY.', category: 'logica' }],
    },
    hints: [
      { level: 'Orientación', text: 'Son tres pasos: quitar los agotados, ordenar por precio y quedarse con 3.' },
      { level: 'Razonamiento', text: 'Recuerda el orden en que se escriben: WHERE, luego ORDER BY y al final LIMIT.' },
      { level: 'Pseudocódigo', text: 'SELECT nombre, precio FROM productos\nWHERE stock mayor que 0\nORDER BY precio\nLIMIT 3', pre: true },
      { level: 'Ayuda técnica', text: '`SELECT nombre, precio FROM productos WHERE stock > 0 ORDER BY precio LIMIT 3;`' },
    ],
    solution: { code: 'SELECT nombre, precio\nFROM productos\nWHERE stock > 0\nORDER BY precio\nLIMIT 3;', explanation: 'WHERE quita la Agenda (agotada); ORDER BY ordena del más barato al más caro y LIMIT se queda con los tres primeros.' },
    reference: ['SELECT nombre, precio FROM productos WHERE stock <> 0 ORDER BY precio ASC LIMIT 3 OFFSET 0;'],
    wrongs: [
      { code: 'SELECT nombre, precio FROM productos ORDER BY precio LIMIT 3;', category: 'logica' },
      { code: 'SELECT nombre, precio FROM productos WHERE stock > 0 ORDER BY precio DESC LIMIT 3;', category: 'logica' },
    ],
  },

  // ---------- Reto del módulo
  'sql-reto-escaparate': {
    id: 'sql-reto-escaparate', type: 'code', variant: 'build', kindLabel: 'Reto del módulo', topic: 'ORDER BY y LIMIT',
    title: 'El escaparate tecnológico', difficulty: 3, xp: 40, concepts: ['sql-limit', 'sql-order', 'sql-in-between'], pagina: 'tienda',
    statement: 'El escaparate de la portada enseña **4 productos** de **Electrónica o Accesorios** que **tengan stock**: los **4 más baratos**, del más barato al más caro. Muestra el **nombre**, la **categoría** y el **precio con IVA** (21 %) en una columna llamada `precio_iva`.',
    starter: '-- Escribe aquí tu consulta\n',
    spec: {
      solucion: "SELECT nombre, categoria, precio * 1.21 AS precio_iva FROM productos WHERE categoria IN ('Electrónica', 'Accesorios') AND stock > 0 ORDER BY precio LIMIT 4;",
      nombres: true, variantes: [OTROS_DATOS.tienda],
      misconceptions: [{ sql: "SELECT nombre, categoria, precio * 1.21 AS precio_iva FROM productos WHERE categoria IN ('Electrónica', 'Accesorios') ORDER BY precio LIMIT 4;", title: 'Se cuela un producto agotado', msg: 'La Alfombrilla XXL está agotada: falta la condición del stock.', category: 'logica' }],
    },
    hints: [
      { level: 'Orientación', text: 'Combina todo el módulo: filtra (categoría y stock), calcula la columna con IVA, ordena y limita.' },
      { level: 'Razonamiento', text: 'Ordenar por `precio` o por `precio_iva` da el mismo orden. La categoría: una de dos (IN). La columna calculada necesita su alias.' },
      { level: 'Pseudocódigo', text: "SELECT nombre, categoria, precio por 1.21 con nombre precio_iva\nFROM productos\nWHERE categoría EN (Electrónica, Accesorios) Y stock mayor que 0\nORDER BY precio\nLIMIT 4", pre: true },
      { level: 'Ayuda técnica', text: "`SELECT nombre, categoria, precio * 1.21 AS precio_iva FROM productos WHERE categoria IN ('Electrónica', 'Accesorios') AND stock > 0 ORDER BY precio LIMIT 4;`" },
    ],
    solution: { code: "SELECT nombre, categoria, precio * 1.21 AS precio_iva\nFROM productos\nWHERE categoria IN ('Electrónica', 'Accesorios')\n  AND stock > 0\nORDER BY precio\nLIMIT 4;", explanation: 'WHERE filtra la categoría y el stock, SELECT calcula el precio con IVA, ORDER BY pone primero los más baratos y LIMIT deja cuatro.' },
    reference: ["SELECT nombre, categoria, precio * 1.21 AS precio_iva FROM productos WHERE (categoria = 'Electrónica' OR categoria = 'Accesorios') AND stock > 0 ORDER BY precio_iva LIMIT 4;"],
    wrongs: [
      { code: "SELECT nombre, categoria, precio * 1.21 AS precio_iva FROM productos WHERE categoria IN ('Electrónica', 'Accesorios') ORDER BY precio LIMIT 4;", category: 'logica' },
      { code: "SELECT nombre, categoria, precio * 1.21 AS precio_iva FROM productos WHERE categoria IN ('Electrónica', 'Accesorios') AND stock > 0 LIMIT 4;", category: 'logica' },
    ],
  },
});

export const REVIEW_M3 = [
  { id: 'sql-r-asc', concept: 'sql-order', mode: 'choice', question: 'Si no escribes ASC ni DESC, ORDER BY ordena…', options: [{ text: 'de menor a mayor', correct: true }, { text: 'de mayor a menor' }, { text: 'al azar' }], explain: 'ASC es el orden por defecto.' },
  { id: 'sql-r-desempate', concept: 'sql-order', mode: 'choice', question: 'En `ORDER BY ciudad, nombre`, ¿qué columna manda?', options: [{ text: 'ciudad', correct: true }, { text: 'nombre' }, { text: 'las dos por igual' }], explain: 'La segunda solo desempata.' },
  { id: 'sql-r-limit', concept: 'sql-limit', mode: 'choice', question: '¿Qué hay que añadir para que «LIMIT 5» dé siempre los 5 más recientes?', options: [{ text: 'Un ORDER BY por fecha DESC', correct: true }, { text: 'Nada' }, { text: 'Un DISTINCT' }], explain: 'Sin ORDER BY, las primeras filas son impredecibles.' },
  { id: 'sql-r-offset', concept: 'sql-limit', mode: 'text', question: 'Con 5 resultados por página, ¿qué OFFSET da la página 2?', answer: '5', explain: 'Se salta la página 1: (2 − 1) × 5 = 5.' },
  { id: 'sql-r-orden', concept: 'sql-orden-logico', mode: 'choice', question: '¿Qué parte de la consulta se ejecuta **primero**?', options: [{ text: 'FROM', correct: true }, { text: 'SELECT' }, { text: 'WHERE' }], explain: 'FROM → WHERE → SELECT → DISTINCT → ORDER BY → LIMIT.' },
];
