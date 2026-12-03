// Motor de SQL: MariaDB sobre SQLite (sql.js + la capa sql-mariadb.js) en un proceso aparte
// (sql-worker.js), con límite de tiempo.
// Misma interfaz que los demás motores (start, run, check, trace) y los errores explicados
// en el idioma de la app, como en Python y JavaScript.
//
// Cada ejecución parte de una base de datos de ejemplo nueva (src/cursos/sql/datos.js): la
// elige el ejemplo o la actividad con `pagina: 'tienda' | 'biblioteca' | 'motos'`.
//
// Comprobar (spec de las actividades):
//   spec = {
//     bd: 'tienda',                      // base de datos (si no, la de `pagina`)
//     solucion: 'SELECT …',              // consulta de referencia: el resultado tiene que coincidir
//     despues: 'SELECT …',               // (INSERT, UPDATE, CREATE…) consulta que mira cómo queda la base
//     orden: true | false,               // ¿importa el orden de las filas? (por defecto, si la solución tiene ORDER BY)
//     nombres: true,                     // los nombres de las columnas también cuentan (alias)
//     variantes: [{ label, sql }],       // otros datos (SQL que se aplica antes) para que no valga escribir el resultado a mano
//     blanks: true, must: [...],          // como en los otros cursos (una regla con `antes: true` se mira antes de ejecutar)
//     misconceptions: [{ sql, title, msg, category }], // si el resultado coincide con el de esta consulta equivocada…
//   }
import { t } from '../lib/i18n.js';
import { MotorBase, revisarCodigo, revisarReglas } from './comprobar.js';
import { BASES, BASE_INICIAL } from '../cursos/sql/datos.js';

const LIMITE_MS = 3000;
const datosDe = (bd) => (BASES[bd] || BASES[BASE_INICIAL]).sql;

// ---------- Tablas de resultados ----------
const textoValor = (v) => (v === null ? 'NULL' : typeof v === 'number' && !Number.isInteger(v) ? String(Math.round(v * 1e6) / 1e6) : String(v));

/** Tabla en texto (para las diferencias «se esperaba / tu consulta devuelve» y para el asistente). */
export function tablaATexto(tb, max = 20) {
  if (!tb) return '';
  if (!tb.columnas.length) return t('(sin columnas)', '(no columns)');
  const filas = tb.filas.slice(0, max).map((f) => f.map(textoValor));
  const anchos = tb.columnas.map((c, i) => Math.min(28, Math.max(c.length, ...filas.map((f) => f[i].length))));
  const corta = (s, n) => (s.length > n ? `${s.slice(0, n - 1)}…` : s.padEnd(n));
  const linea = (celdas) => celdas.map((c, i) => corta(c, anchos[i])).join(' | ');
  const out = [linea(tb.columnas), anchos.map((n) => '-'.repeat(n)).join('-+-'), ...filas.map(linea)];
  if (tb.total > max) out.push(t(`… y ${tb.total - max} filas más`, `… and ${tb.total - max} more rows`));
  if (!tb.total) out.push(t('(ninguna fila)', '(no rows)'));
  return out.join('\n');
}

/** Segmento de consola con una tabla (la consola la dibuja; String() da la versión en texto). */
const segTabla = (tb) => ['tabla', { ...tb, toString() { return `${tablaATexto(tb)}\n`; } }];

const VERBOS = {
  INSERT: ['fila insertada', 'filas insertadas', 'row inserted', 'rows inserted'],
  UPDATE: ['fila modificada', 'filas modificadas', 'row updated', 'rows updated'],
  DELETE: ['fila borrada', 'filas borradas', 'row deleted', 'rows deleted'],
  REPLACE: ['fila sustituida', 'filas sustituidas', 'row replaced', 'rows replaced'],
};
function mensajeCambios(r) {
  const v = VERBOS[r.verbo];
  if (v) return `✓ ${r.n} ${t(r.n === 1 ? v[0] : v[1], r.n === 1 ? v[2] : v[3])}\n`;
  const hecho = {
    CREATE: t('Creado', 'Created'), DROP: t('Borrado', 'Dropped'), ALTER: t('Tabla modificada', 'Table altered'),
    BEGIN: t('Transacción iniciada', 'Transaction started'), COMMIT: t('Cambios confirmados', 'Changes committed'),
    ROLLBACK: t('Cambios deshechos', 'Changes rolled back'), START: t('Transacción iniciada', 'Transaction started'),
    TRUNCATE: t('Tabla vaciada', 'Table emptied'), USE: t('Base de datos elegida', 'Database selected'), SET: t('Hecho', 'Done'),
    RENAME: t('Renombrado', 'Renamed'),
  }[r.verbo];
  return `✓ ${hecho || t('Sentencia ejecutada', 'Statement executed')}\n`;
}

/** Resultados del proceso → segmentos de consola. */
function segmentos(resultados) {
  const segs = [];
  for (const r of resultados) {
    if (r.tipo === 'tabla') segs.push(segTabla(r));
    else segs.push(['out', mensajeCambios(r)]);
  }
  return segs;
}

// ---------- Errores explicados ----------
const lineaDe = (code, pos) => code.slice(0, Math.max(0, pos)).split('\n').length;

export function explicarErrorSQL(err, code, bd) {
  const m = String(err.message || '');
  const mdb = err.mdb || {};
  let line = lineaDe(code, err.desde || 0);
  const lineas = code.split('\n');
  let x;
  // La capa de MariaDB sabe dónde está el error (posición en el código original).
  if (typeof mdb.pos === 'number') line = lineaDe(code, mdb.pos);
  else if ((x = /near '([^']+)'/.exec(m))) {
    const pos = code.indexOf(x[1], err.desde || 0);
    if (pos >= 0) line = lineaDe(code, pos);
  }
  if ((x = /Unknown column '([^']+)'/.exec(m)) || (x = /Table '(?:moonix\.)?([^']+)' doesn't exist/.exec(m))) {
    const nombre = x[1].split('.').pop();
    const re = new RegExp(`\\b${nombre.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    const n = lineas.findIndex((l, k) => k + 1 >= line && re.test(l));
    if (n >= 0) line = n + 1;
  }
  const tablas = BASES[bd] ? [...BASES[bd].sql.matchAll(/CREATE TABLE (\w+)/g)].map((y) => y[1]) : [];
  const sintaxis = /You have an error in your SQL syntax/.test(m) || /syntax error|incomplete input|unrecognized token/.test(m);
  const base = { line, code_line: lineas[line - 1] || '', original: m, type: 'MariaDB', kind: sintaxis ? 'sintaxis' : 'ejecucion' };
  const col = mdb.columna || ((/(?:column|Field|Column) '([^']+)'/.exec(m)) || [])[1] || '';
  // Lo que se escribe en SQLite (u otras bases) y en MariaDB no: la capa lo marca con una clave.
  const PORCLAVE = {
    tuberias: [t('|| no une textos en MariaDB', "|| doesn't join text in MariaDB"), t("En MariaDB, || significa OR (la condición «o»). El servidor no daría error, pero devolvería 0 o 1 en lugar de unir los textos, así que Moonix te avisa.", 'In MariaDB, || means OR. The server would not complain, but it would return 0 or 1 instead of joining the text, so Moonix warns you.'), t("Usa CONCAT: CONCAT(nombre, ' ', ciudad).", "Use CONCAT: CONCAT(nombre, ' ', ciudad).")],
    'igual-doble': [t('== no existe en SQL', '== does not exist in SQL'), t('Para comparar se usa un solo =.', 'Comparisons use a single =.'), t('Escribe WHERE precio = 10.', 'Write WHERE precio = 10.')],
    autoincrement: [t('AUTOINCREMENT es de SQLite', 'AUTOINCREMENT is from SQLite'), t('En MariaDB se escribe AUTO_INCREMENT, con guion bajo.', 'In MariaDB it is AUTO_INCREMENT, with an underscore.'), 'id INT AUTO_INCREMENT PRIMARY KEY'],
    glob: [t('GLOB es de SQLite', 'GLOB is from SQLite'), t('MariaDB no tiene GLOB.', 'MariaDB has no GLOB.'), t('Usa LIKE (con los comodines % y _) o REGEXP.', 'Use LIKE (with the wildcards % and _) or REGEXP.')],
    'full-join': [t('MariaDB no tiene FULL JOIN', 'MariaDB has no FULL JOIN'), t('FULL JOIN existe en PostgreSQL, SQL Server o SQLite, pero no en MariaDB ni en MySQL.', 'FULL JOIN exists in PostgreSQL, SQL Server or SQLite, but not in MariaDB or MySQL.'), t('Júntalo con UNION: SELECT … LEFT JOIN … UNION SELECT … RIGHT JOIN … (módulo 6).', 'Combine them with UNION: SELECT … LEFT JOIN … UNION SELECT … RIGHT JOIN ….')],
    'on-conflict': [t('ON CONFLICT es de SQLite y PostgreSQL', 'ON CONFLICT is from SQLite and PostgreSQL'), t('MariaDB tiene su propia forma de «insertar o actualizar».', 'MariaDB has its own way to «insert or update».'), t('INSERT … ON DUPLICATE KEY UPDATE col = VALUES(col).', 'INSERT … ON DUPLICATE KEY UPDATE col = VALUES(col).')],
    'insert-or': [t('INSERT OR … es de SQLite', 'INSERT OR … is from SQLite'), t('MariaDB no tiene INSERT OR IGNORE ni INSERT OR REPLACE.', 'MariaDB has no INSERT OR IGNORE or INSERT OR REPLACE.'), t('Usa INSERT IGNORE (salta las filas que fallan) o REPLACE INTO (las sustituye).', 'Use INSERT IGNORE (skips failing rows) or REPLACE INTO (replaces them).')],
    nulls: [t('NULLS FIRST / LAST no existen en MariaDB', "NULLS FIRST / LAST don't exist in MariaDB"), t('En MariaDB, los NULL van primero al ordenar de menor a mayor y últimos con DESC.', 'In MariaDB, NULLs come first in ascending order and last with DESC.'), t('Para mandarlos al final, ordena antes por col IS NULL: ORDER BY ciudad IS NULL, ciudad.', 'To send them to the end, sort by col IS NULL first: ORDER BY ciudad IS NULL, ciudad.')],
    pragma: [t('PRAGMA es de SQLite', 'PRAGMA is from SQLite'), t('MariaDB no tiene PRAGMA.', 'MariaDB has no PRAGMA.'), t('Para ver cómo es una tabla: DESCRIBE tabla o SHOW CREATE TABLE tabla.', 'To see a table: DESCRIBE tabla or SHOW CREATE TABLE tabla.')],
    strict: [t('STRICT es de SQLite', 'STRICT is from SQLite'), t('En MariaDB los tipos ya son estrictos (modo estricto): no hace falta.', 'In MariaDB types are already strict: you do not need it.'), t('Quita STRICT del final del CREATE TABLE.', 'Remove STRICT from the end of CREATE TABLE.')],
    varchar: [t('A VARCHAR le falta la longitud', 'VARCHAR needs a length'), t('En MariaDB, VARCHAR necesita el número máximo de caracteres.', 'In MariaDB, VARCHAR needs the maximum number of characters.'), t('Escribe, por ejemplo, VARCHAR(50).', 'Write, for example, VARCHAR(50).')],
    intervalo: [t('INTERVAL mal escrito', 'INTERVAL written wrong'), t('Para sumar o restar tiempo, MariaDB necesita INTERVAL, un número y una unidad en singular e inglés.', 'To add or subtract time, MariaDB needs INTERVAL, a number and a unit in singular.'), t('DATE_ADD(fecha, INTERVAL 30 DAY), DATE_SUB(fecha, INTERVAL 1 MONTH).', 'DATE_ADD(fecha, INTERVAL 30 DAY), DATE_SUB(fecha, INTERVAL 1 MONTH).')],
    'explain-plan': [t('EXPLAIN QUERY PLAN es de SQLite', 'EXPLAIN QUERY PLAN is from SQLite'), t('En MariaDB basta con EXPLAIN delante de la consulta.', 'In MariaDB, just put EXPLAIN before the query.'), 'EXPLAIN SELECT * FROM pedidos WHERE cliente_id = 1;'],
    'text-clave': [t('Una columna TEXT no puede ser clave', "A TEXT column can't be a key"), t(`MariaDB no deja usar una columna TEXT${col ? ` (${col})` : ''} como PRIMARY KEY o UNIQUE sin decir cuánto mide.`, `MariaDB won't use a TEXT column${col ? ` (${col})` : ''} as a PRIMARY KEY or UNIQUE without a length.`), t('Usa VARCHAR con su máximo: codigo VARCHAR(20) PRIMARY KEY.', 'Use VARCHAR with a maximum: codigo VARCHAR(20) PRIMARY KEY.')],
    'auto-clave': [t('AUTO_INCREMENT tiene que ser clave', 'AUTO_INCREMENT must be a key'), t(`La columna con AUTO_INCREMENT${col ? ` (${col})` : ''} tiene que ser la clave primaria (o tener un índice).`, `The AUTO_INCREMENT column${col ? ` (${col})` : ''} must be the primary key (or be indexed).`), 'id INT AUTO_INCREMENT PRIMARY KEY'],
    'auto-tipo': [t('AUTO_INCREMENT solo en enteros', 'AUTO_INCREMENT only on integers'), t('Solo una columna de números enteros (INT, BIGINT…) puede numerarse sola.', 'Only an integer column (INT, BIGINT…) can number itself.'), 'id INT AUTO_INCREMENT PRIMARY KEY'],
    'pk-doble': [t('Dos claves primarias', 'Two primary keys'), t('Una tabla solo puede tener una clave primaria (aunque puede ser de varias columnas).', 'A table can only have one primary key (though it can span several columns).'), t('Si la clave es la pareja, escríbela una vez: PRIMARY KEY (a, b).', 'If the key is the pair, write it once: PRIMARY KEY (a, b).')],
    show: [t('SHOW mal escrito', 'SHOW written wrong'), t('Eso no es algo que SHOW sepa enseñar.', "That's not something SHOW can show."), 'SHOW TABLES · SHOW COLUMNS FROM t · SHOW CREATE TABLE t · SHOW INDEX FROM t · SHOW DATABASES'],
    alter: [t('Ese ALTER TABLE no se entiende', "That ALTER TABLE can't be understood"), t('Lo que va detrás de ALTER TABLE tabla tiene que ser un cambio que MariaDB conozca.', 'What follows ALTER TABLE tabla must be a change MariaDB knows.'), 'ADD COLUMN … · MODIFY col tipo · CHANGE viejo nuevo tipo · RENAME COLUMN a TO b · DROP COLUMN col'],
    'no-soportado': [t('Esto no se puede hacer aquí', "This can't be done here"), t('Moonix ejecuta SQL de MariaDB sin servidor, y esta parte no la tiene.', "Moonix runs MariaDB SQL without a server, and doesn't have this part."), ''],
  };
  let r;
  const k = mdb.clave;
  if (err.timeout) {
    r = { title: t('La consulta ha tardado demasiado', 'The query took too long'), explanation: t(`La hemos detenido tras ${LIMITE_MS / 1000} segundos para que no bloquee la página.`, `We stopped it after ${LIMITE_MS / 1000} seconds so it doesn't freeze the page.`), suggestion: t('¿Hay un WITH RECURSIVE que no deja de añadir filas? Comprueba que tiene una condición que le hace parar.', 'Is there a WITH RECURSIVE that never stops adding rows? Check that it has a condition that makes it stop.') };
  } else if (k && PORCLAVE[k]) {
    const [title, explanation, suggestion] = PORCLAVE[k];
    r = { title, explanation, suggestion };
  } else if (k === 'alias-where') {
    r = { title: t(`«${col}» es un alias: en WHERE todavía no existe`, `«${col}» is an alias: it doesn't exist yet in WHERE`), explanation: t('WHERE se aplica antes que SELECT, así que los nombres que pones con AS todavía no existen cuando se filtran las filas.', 'WHERE runs before SELECT, so the names you give with AS do not exist yet when rows are filtered.'), suggestion: t('Repite el cálculo en el WHERE (WHERE precio * 1.21 > 100). El alias sí vale en ORDER BY y HAVING, que van después.', 'Repeat the calculation in WHERE. The alias does work in ORDER BY and HAVING, which come later.') };
  } else if ((x = /Table '(?:moonix\.)?([^']+)' doesn't exist/.exec(m))) {
    r = { title: t(`La tabla «${x[1]}» no existe`, `The table «${x[1]}» doesn't exist`), explanation: t(`En esta base de datos no hay ninguna tabla que se llame ${x[1]}.`, `There is no table called ${x[1]} in this database.`), suggestion: tablas.length ? t(`Las tablas que hay son: ${tablas.join(', ')}. Revisa cómo se escribe (en plural, sin tildes…).`, `The tables are: ${tablas.join(', ')}. Check how it's spelled.`) : t('SHOW TABLES las lista todas.', 'SHOW TABLES lists them all.') };
  } else if ((x = /Unknown column '([^']+)'/.exec(m))) {
    r = { title: t(`La columna «${x[1]}» no existe`, `The column «${x[1]}» doesn't exist`), explanation: t(`Usas ${x[1]}, pero ninguna de las tablas de la consulta tiene una columna con ese nombre.`, `You use ${x[1]}, but none of the tables in the query has a column with that name.`), suggestion: t('Revisa cómo se escribe (despliega las tablas de la base de datos para ver sus columnas). Si querías escribir un texto, va entre comillas simples: \'Madrid\'.', "Check the spelling (open the database tables to see their columns). If you meant a piece of text, it goes in single quotes: 'Madrid'.") };
  } else if ((x = /Column '([^']+)' in .* is ambiguous/.exec(m))) {
    r = { title: t(`«${x[1]}» es ambigua`, `«${x[1]}» is ambiguous`), explanation: t(`Hay más de una tabla en la consulta con una columna ${x[1]}, y MariaDB no sabe cuál quieres.`, `More than one table in the query has a column ${x[1]}, and MariaDB doesn't know which one you mean.`), suggestion: t(`Pon delante el nombre de la tabla (o su alias): tabla.${x[1]}.`, `Put the table name (or its alias) in front: table.${x[1]}.`) };
  } else if (/Invalid use of group function/.test(m)) {
    r = { title: t('Una función de grupo donde no toca', 'An aggregate function in the wrong place'), explanation: t('COUNT, SUM, AVG, MIN y MAX resumen muchas filas en una, así que no se pueden usar en el WHERE (que mira las filas de una en una).', 'COUNT, SUM, AVG, MIN and MAX summarise many rows into one, so they can\'t be used in WHERE (which looks at rows one by one).'), suggestion: t('Para filtrar por el resultado de un grupo, usa HAVING después del GROUP BY.', 'To filter by the result of a group, use HAVING after GROUP BY.') };
  } else if (/a GROUP BY clause is required before HAVING/.test(m)) {
    r = { title: t('HAVING sin GROUP BY', 'HAVING without GROUP BY'), explanation: t('HAVING filtra grupos, así que necesita un GROUP BY delante.', 'HAVING filters groups, so it needs a GROUP BY before it.'), suggestion: t('Si quieres filtrar filas sueltas, usa WHERE.', 'To filter individual rows, use WHERE.') };
  } else if (/different number of columns/.test(m)) {
    r = { title: t('Las consultas unidas no tienen las mismas columnas', "The combined queries don't have the same columns"), explanation: t('Con UNION, INTERSECT o EXCEPT, las dos consultas tienen que devolver el mismo número de columnas.', 'With UNION, INTERSECT or EXCEPT, both queries must return the same number of columns.'), suggestion: t('Cuenta las columnas de cada SELECT y deja las mismas, en el mismo orden.', 'Count the columns of each SELECT and keep the same ones, in the same order.') };
  } else if (/Column count doesn't match value count/.test(m)) {
    r = { title: t('No cuadran los valores con las columnas', "The values don't match the columns"), explanation: t('El número de valores no coincide con el de columnas.', "The number of values doesn't match the number of columns."), suggestion: t('Pon un valor por cada columna, en el mismo orden. Mejor aún, escribe entre paréntesis las columnas que rellenas: INSERT INTO tabla (col1, col2) VALUES (…).', 'Give one value per column, in the same order. Better still, list the columns you fill: INSERT INTO table (col1, col2) VALUES (…).') };
  } else if ((x = /Duplicate entry .*for key '([^']+)'/.exec(m))) {
    r = x[1] === 'PRIMARY'
      ? { title: t('Clave primaria repetida', 'Duplicate primary key'), explanation: t('Ya hay una fila con esa clave primaria, y la clave no se puede repetir.', 'There is already a row with that primary key, and it cannot repeat.'), suggestion: t('Usa otro id o, si la tabla tiene AUTO_INCREMENT, no lo escribas: se pone solo.', "Use another id or, if the table has AUTO_INCREMENT, leave it out: it's filled in for you.") }
      : { title: t('Valor repetido', 'Duplicate value'), explanation: t(`${x[1]} no admite valores repetidos (UNIQUE), y ya hay una fila con ese valor.`, `${x[1]} doesn't allow duplicates (UNIQUE), and there's already a row with that value.`), suggestion: t('Usa otro valor, o comprueba si la fila ya existía.', 'Use another value, or check whether the row already existed.') };
  } else if ((x = /Field '([^']+)' doesn't have a default value/.exec(m))) {
    r = { title: t('Falta un dato obligatorio', 'A required value is missing'), explanation: t(`La columna ${x[1]} es obligatoria (NOT NULL), no tiene valor por defecto y el INSERT no le da ninguno.`, `Column ${x[1]} is required (NOT NULL), has no default and the INSERT gives it no value.`), suggestion: x[1] === 'id' ? t('Escribe el id, o crea la tabla con id INT AUTO_INCREMENT PRIMARY KEY para que se ponga solo.', 'Give the id, or create the table with id INT AUTO_INCREMENT PRIMARY KEY so it fills itself.') : t('Incluye esa columna en la lista, con un valor.', 'Include that column in the list, with a value.') };
  } else if ((x = /Column '([^']+)' cannot be null/.exec(m))) {
    r = { title: t('Falta un dato obligatorio', 'A required value is missing'), explanation: t(`${x[1]} no puede quedarse vacía (NOT NULL).`, `${x[1]} can't be empty (NOT NULL).`), suggestion: t('Dale un valor que no sea NULL.', 'Give it a value that is not NULL.') };
  } else if (/Cannot add or update a child row/.test(m)) {
    r = { title: t('Una referencia que no existe', "A reference that doesn't exist"), explanation: t('El valor de la clave ajena apunta a una fila que no existe en la otra tabla.', "The foreign key value points to a row that doesn't exist in the other table."), suggestion: t('Comprueba que el id existe en la tabla a la que hace referencia.', 'Check that the id exists in the table it refers to.') };
  } else if (/Cannot delete or update a parent row/.test(m)) {
    r = { title: t('Hay filas que dependen de esta', 'Other rows depend on this one'), explanation: t('Otras filas (de otra tabla) apuntan a la que intentas borrar o cambiar, y la clave ajena no lo permite.', 'Rows in another table point to the one you are deleting or changing, and the foreign key forbids it.'), suggestion: t('Borra o cambia antes las filas que dependen de ella, o define la clave ajena con ON DELETE CASCADE.', 'Delete or change the dependent rows first, or define the foreign key with ON DELETE CASCADE.') };
  } else if (/Data too long for column/.test(m)) {
    r = { title: t('Texto demasiado largo', 'Text too long'), explanation: t(`El texto no cabe en la columna ${col}: es más largo que el máximo de su VARCHAR o CHAR.`, `The text doesn't fit in column ${col}: it is longer than its VARCHAR or CHAR maximum.`), suggestion: t('Acórtalo, o amplía la columna con ALTER TABLE … MODIFY.', 'Shorten it, or widen the column with ALTER TABLE … MODIFY.') };
  } else if (/Incorrect integer value/.test(m)) {
    r = { title: t('Tipo de dato equivocado', 'Wrong data type'), explanation: t(`La columna ${col} es de números enteros y el valor no lo es.`, `Column ${col} holds whole numbers and the value isn't one.`), suggestion: t('Los números van sin comillas. Un texto como \'muchas\' no se puede guardar en una columna INT.', "Numbers go without quotes. A text like 'muchas' can't go in an INT column.") };
  } else if (/Out of range value/.test(m)) {
    r = { title: t('Número fuera de rango', 'Number out of range'), explanation: t(`El número no cabe en la columna ${col}: es demasiado grande para su tipo, tiene demasiadas cifras o es negativo en una columna UNSIGNED.`, `The number doesn't fit in column ${col}: too big for its type, too many digits, or negative in an UNSIGNED column.`), suggestion: t('Revisa el valor o usa un tipo más grande (INT, BIGINT, DECIMAL con más cifras…).', 'Check the value or use a bigger type.') };
  } else if (/Incorrect decimal value/.test(m)) {
    r = { title: t('Tipo de dato equivocado', 'Wrong data type'), explanation: t(`La columna ${col} es numérica y el valor no es un número.`, `Column ${col} is numeric and the value isn't a number.`), suggestion: t('Los números van sin comillas y con punto decimal: 12.50.', 'Numbers go without quotes and with a decimal point: 12.50.') };
  } else if ((x = /Incorrect (date|datetime|time) value/.exec(m))) {
    const ejemplo = { date: "'2025-12-03'", datetime: "'2025-12-03 18:30:00'", time: "'18:30:00'" }[x[1]];
    r = { title: t('Fecha u hora no válida', 'Invalid date or time'), explanation: t(`La columna ${col} es de tipo ${x[1].toUpperCase()} y el valor no es válido (o no existe, como el 30 de febrero).`, `Column ${col} is ${x[1].toUpperCase()} and the value isn't valid (or doesn't exist, like 30 February).`), suggestion: t(`Escríbela entre comillas con este formato: ${ejemplo}.`, `Write it in quotes like this: ${ejemplo}.`) };
  } else if (/Data truncated for column/.test(m)) {
    r = { title: t('Un valor que no está en la lista', "A value that isn't in the list"), explanation: t(`La columna ${col} solo admite los valores de su ENUM, y este no es ninguno de ellos.`, `Column ${col} only accepts the values of its ENUM, and this isn't one of them.`), suggestion: t('Mira la lista con DESCRIBE tabla.', 'See the list with DESCRIBE tabla.') };
  } else if (/^CONSTRAINT `/.test(m)) {
    r = { title: t('Un valor que no cumple la regla', 'A value that breaks the rule'), explanation: t(`La tabla tiene una regla (CHECK ${mdb.expr || ''}) que este valor no cumple.`.replace(' )', ')'), `The table has a rule (CHECK ${mdb.expr || ''}) that this value breaks.`), suggestion: '' };
  } else if (/cannot start a transaction within a transaction/.test(m)) {
    r = { title: t('Ya hay una transacción abierta', 'A transaction is already open'), explanation: t('Has escrito BEGIN dos veces sin cerrar la primera transacción.', 'You wrote BEGIN twice without closing the first transaction.'), suggestion: t('Cierra la transacción con COMMIT (o ROLLBACK) antes de empezar otra.', 'Close the transaction with COMMIT (or ROLLBACK) before starting another.') };
  } else if ((x = /cannot (commit|rollback) - no transaction is active/.exec(m))) {
    r = { title: t(`${x[1].toUpperCase()} sin transacción`, `${x[1].toUpperCase()} without a transaction`), explanation: t(`No hay ninguna transacción abierta que ${x[1] === 'commit' ? 'confirmar' : 'deshacer'}.`, `There is no open transaction to ${x[1]}.`), suggestion: t('Empieza la transacción con BEGIN (o START TRANSACTION) antes de los cambios.', 'Start the transaction with BEGIN (or START TRANSACTION) before the changes.') };
  } else if (/Cannot add a NOT NULL column with default value NULL/.test(m)) {
    r = { title: t('Columna obligatoria sin valor por defecto', 'Required column without a default'), explanation: t('Las filas que ya hay necesitan un valor para la columna nueva.', 'Existing rows need a value for the new column.'), suggestion: t('Añade un DEFAULT: ADD COLUMN col DATE NOT NULL DEFAULT \'2025-01-01\'.', "Add a DEFAULT: ADD COLUMN col DATE NOT NULL DEFAULT '2025-01-01'.") };
  } else if ((x = /Table '([^']+)' already exists/.exec(m))) {
    r = { title: t(`La tabla «${x[1]}» ya existe`, `The table «${x[1]}» already exists`), explanation: t('No se pueden crear dos tablas con el mismo nombre.', "Two tables can't have the same name."), suggestion: t('Usa otro nombre o escribe CREATE TABLE IF NOT EXISTS.', 'Use another name or write CREATE TABLE IF NOT EXISTS.') };
  } else if ((x = /Duplicate key name '([^']+)'/.exec(m))) {
    r = { title: t(`«${x[1]}» ya existe`, `«${x[1]}» already exists`), explanation: t('Ya hay un índice o una vista con ese nombre.', 'There is already an index or a view with that name.'), suggestion: t('Usa otro nombre.', 'Use another name.') };
  } else if ((x = /FUNCTION moonix\.(\S+) does not exist/.exec(m))) {
    const f = x[1].toUpperCase();
    const equivalente = mdb.equivalente || { LEN: 'CHAR_LENGTH(texto)', GETDATE: 'NOW() o CURDATE()', NVL: 'IFNULL(a, b)', ISNULL: 'IFNULL(a, b)', DATEADD: 'DATE_ADD(fecha, INTERVAL 1 DAY)', DATEPART: 'YEAR(fecha), MONTH(fecha)… o EXTRACT', CHARINDEX: 'LOCATE(buscado, texto)', TO_CHAR: "DATE_FORMAT(fecha, '%d/%m/%Y')", STRFTIME: "DATE_FORMAT(fecha, '%Y-%m')", JULIANDAY: 'DATEDIFF(fecha1, fecha2)', IIF: 'IF(condición, sí, no)', SUBSTR_INDEX: 'SUBSTRING_INDEX' }[f];
    r = { title: t(`La función ${x[1]} no existe en MariaDB`, `The function ${x[1]} doesn't exist in MariaDB`), explanation: t('Cada base de datos tiene algunas funciones propias, y esta es de otra (SQLite, SQL Server, PostgreSQL…) o está mal escrita.', 'Each database has some functions of its own, and this one belongs to another (SQLite, SQL Server, PostgreSQL…) or is misspelled.'), suggestion: equivalente ? t(`En MariaDB se escribe ${equivalente}.`, `In MariaDB it's ${equivalente}.`) : t('Revisa cómo se escribe.', 'Check the spelling.') };
  } else if ((x = /Incorrect parameter count in the call to native function '([^']+)'/.exec(m))) {
    r = { title: t(`${x[1]} con un número de valores equivocado`, `${x[1]} with the wrong number of values`), explanation: t(`La función ${x[1]} no recibe ese número de valores entre paréntesis.`, `${x[1]} doesn't take that number of values.`), suggestion: ['DATE', 'TIME'].includes(x[1]) ? t("Para sumar tiempo a una fecha (lo que en SQLite es date(f, '+1 day')), usa DATE_ADD(fecha, INTERVAL 1 DAY).", 'To add time to a date, use DATE_ADD(fecha, INTERVAL 1 DAY).') : t('Revisa cuántos valores pide.', 'Check how many values it takes.') };
  } else if (/Operand should contain 1 column/.test(m)) {
    r = { title: t('La subconsulta devuelve varias columnas', 'The subquery returns several columns'), explanation: t('Para comparar con una subconsulta (=, >, IN…), tiene que devolver una sola columna.', 'To compare with a subquery (=, >, IN…), it must return a single column.'), suggestion: t('Deja en su SELECT solo la columna que comparas.', 'Keep only the compared column in its SELECT.') };
  } else if (k === 'incompleta' || /incomplete input/.test(m)) {
    r = { title: t('La sentencia está incompleta', 'The statement is incomplete'), explanation: t('El código termina antes de tiempo: falta cerrar unas comillas, un paréntesis o terminar la sentencia.', 'The code ends too soon: a quote or a bracket is not closed, or the statement is unfinished.'), suggestion: t('Cuenta las comillas simples y los paréntesis que abres y cierras.', 'Count the single quotes and brackets you open and close.') };
  } else if (k === 'simbolo' || /unrecognized token/.test(m)) {
    r = { title: t('Un carácter que SQL no entiende', "A character SQL doesn't understand"), explanation: t(`SQL no sabe qué hacer con ${mdb.cerca || ''}.`, `SQL doesn't know what to do with ${mdb.cerca || ''}.`), suggestion: t('Suele ser una comilla sin cerrar o comillas tipográficas (‘ ’) en lugar de rectas (\' \').', "It's usually an unclosed quote or curly quotes (‘ ’) instead of straight ones (' ').") };
  } else if ((x = /right syntax to use near '([^']*)'/.exec(m))) {
    const cerca = x[1];
    const w = cerca.split(/\s/)[0].toUpperCase();
    const pista = {
      FROM: t('¿Sobra una coma al final de la lista de columnas, justo antes de FROM?', 'Is there an extra comma at the end of the column list, just before FROM?'),
      WHERE: t('¿Falta el nombre de la tabla después de FROM, o está el WHERE en otro sitio?', 'Is the table name missing after FROM, or is WHERE in the wrong place?'),
      TOP: t('TOP es de SQL Server. En MariaDB se escribe LIMIT al final: SELECT … LIMIT 5.', 'TOP is from SQL Server. In MariaDB you write LIMIT at the end: SELECT … LIMIT 5.'),
      SELEC: t('¿Querías escribir SELECT?', 'Did you mean SELECT?'),
      ORDER: t('ORDER BY va después de WHERE y GROUP BY.', 'ORDER BY goes after WHERE and GROUP BY.'),
      BY: t('¿Falta ORDER o GROUP delante de BY?', 'Is ORDER or GROUP missing before BY?'),
      TRANSACTION: t('En MariaDB se escribe BEGIN o START TRANSACTION (BEGIN TRANSACTION es de SQL Server y SQLite).', 'In MariaDB write BEGIN or START TRANSACTION.'),
    }[/\bSELECT\s+(?:DISTINCT\s+)?TOP\b/i.test(code) ? 'TOP' : w];
    r = { title: t('Algo está mal escrito', 'Something is written wrong'), explanation: cerca ? t(`MariaDB no esperaba encontrar «${cerca}» en ese punto.`, `MariaDB didn't expect to find «${cerca}» there.`) : t('La sentencia termina antes de tiempo.', 'The statement ends too soon.'), suggestion: pista || t('Mira justo antes: ¿falta o sobra una coma, una palabra clave mal escrita, unas comillas o un paréntesis?', 'Look just before it: is there a missing or extra comma, a misspelled keyword, a quote or a bracket?') };
  } else {
    r = { title: base.kind === 'sintaxis' ? t('Error de sintaxis', 'Syntax error') : t('Error al ejecutar', 'Error while running'), explanation: m, suggestion: '' };
  }
  return { ...base, ...r };
}

// ---------- Comparar resultados ----------
const clave = (fila) => JSON.stringify(fila.map((v) => (typeof v === 'number' ? Math.round(v * 1e6) / 1e6 : v)));
/** ¿Tiene la consulta un ORDER BY fuera de paréntesis (el que ordena el resultado final)? */
export function ordenaElResultado(sql) {
  const limpio = sql.replace(/'(?:[^']|'')*'/g, "''").replace(/--.*$/gm, '');
  let nivel = 0;
  let plano = '';
  for (const c of limpio) {
    if (c === '(') nivel += 1;
    else if (c === ')') nivel -= 1;
    else if (nivel === 0) plano += c;
  }
  return /\border\s+by\b/i.test(plano);
}

function compararTablas(esperada, obtenida, spec) {
  if (!obtenida) return { motivo: 'sin-tabla' };
  if (esperada.columnas.length !== obtenida.columnas.length) return { motivo: 'columnas' };
  if (spec.nombres) {
    const a = esperada.columnas.map((c) => c.toLowerCase());
    const b = obtenida.columnas.map((c) => c.toLowerCase());
    if (a.join('|') !== b.join('|')) return { motivo: 'nombres' };
  }
  if (esperada.total !== obtenida.total) return { motivo: 'filas' };
  const ordenar = spec.orden ?? ordenaElResultado(spec.solucion || '');
  const A = esperada.filas.map(clave);
  const B = obtenida.filas.map(clave);
  if (!ordenar) { A.sort(); B.sort(); }
  const i = A.findIndex((v, k) => v !== B[k]);
  if (i === -1) return null;
  if (ordenar && [...A].sort().join() === [...B].sort().join()) return { motivo: 'orden' };
  return { motivo: 'valores' };
}

class MotorSQL extends MotorBase {
  constructor() {
    super({ nombre: 'SQL', etiqueta: t('MariaDB · listo', 'MariaDB · ready'), carga: t('Preparando MariaDB…', 'Getting MariaDB ready…') });
    this.puedeTrazar = true;
    this.worker = null;
    this.siguiente = 1;
    this.esquemas = {};
  }

  start() {
    if (this.state !== 'idle') return;
    this._set('loading');
    this._pedir({ op: 'esquema', datos: datosDe(BASE_INICIAL) })
      .then(() => this._set('ready'))
      .catch((e) => this._set('error', { error: String(e) }));
  }

  _nuevoWorker() {
    this.worker = new Worker(new URL('./sql-worker.js', import.meta.url));
  }

  /** Una petición al proceso de SQLite; si tarda demasiado, se detiene y se crea otro. */
  _pedir(msg) {
    if (!this.worker) this._nuevoWorker();
    const id = this.siguiente++;
    return new Promise((resolve) => {
      const w = this.worker;
      const timer = setTimeout(() => {
        w.terminate();
        this.worker = null;
        resolve({ resultados: [], error: { timeout: true, message: 'timeout', desde: 0 } });
      }, msg.op === 'esquema' ? 15000 : LIMITE_MS);
      const alRecibir = (e) => {
        if (e.data.id !== id) return;
        clearTimeout(timer);
        w.removeEventListener('message', alRecibir);
        resolve(e.data);
      };
      w.addEventListener('message', alRecibir);
      w.postMessage({ id, ...msg });
    });
  }

  /** Tablas, columnas y unas filas de muestra de una base de ejemplo (para enseñarlas). */
  esquema(bd = BASE_INICIAL) {
    if (!this.esquemas[bd]) this.esquemas[bd] = this._enCola(() => this._pedir({ op: 'esquema', datos: datosDe(bd) })).then((r) => r.esquema || []);
    return this.esquemas[bd];
  }

  run(code, _stdin, _seed, { pagina } = {}) {
    this.start();
    const bd = pagina || BASE_INICIAL;
    return this._enCola(async () => {
      const r = await this._pedir({ op: 'ejecutar', datos: datosDe(bd), codigo: code });
      const segs = segmentos(r.resultados || []);
      if (!r.error && !segs.length) segs.push(['out', t('(No hay ninguna sentencia que ejecutar)\n', '(There is no statement to run)\n')]);
      if (r.error) return { status: 'error', segs, error: explicarErrorSQL(r.error, code, bd) };
      return { status: 'done', segs };
    });
  }

  check(code, spec) {
    this.start();
    return this._enCola(async () => {
      const previo = revisarCodigo(code, spec) || revisarReglas(code, { must: (spec.must || []).filter((r) => r.antes) }, []);
      if (previo) return previo;
      const bd = spec.bd || spec.pagina || BASE_INICIAL;
      const casos = [{ label: t('Con los datos del ejercicio', 'With the exercise data'), extra: '' },
        ...(spec.variantes || []).map((v) => ({ label: v.label, extra: v.sql }))];
      const resultados = [];
      let fallo = null;
      for (const caso of casos) {
        const datos = `${datosDe(bd)}\n${caso.extra || ''}`;
        const [alumna, sol] = [await this._pedir({ op: 'ejecutar', datos, codigo: code, despues: spec.despues }),
          await this._pedir({ op: 'ejecutar', datos, codigo: spec.solucion, despues: spec.despues })];
        if (sol.error) {
          resultados.push({ label: caso.label, ok: false });
          fallo ||= { status: 'fail', category: 'ejecucion', title: t('La solución de referencia falla', 'The reference solution fails'), message: sol.error.message, case: caso.label };
          continue;
        }
        if (alumna.error) {
          resultados.push({ label: caso.label, ok: false });
          if (!fallo) {
            const err = explicarErrorSQL(alumna.error, code, bd);
            fallo = alumna.error.enComprobacion
              // El error salta en la consulta de comprobación (filas de prueba sobre la tabla de la alumna).
              ? { status: 'fail', category: 'logica', title: t(`Al probar tu tabla: ${err.title.charAt(0).toLowerCase()}${err.title.slice(1)}`, `When testing your table: ${err.title}`), message: t(`La comprobación prueba tu tabla con unas filas de ejemplo y MariaDB ha dado este error. ${err.explanation} ${err.suggestion || ''}`, `The check tries your table with some sample rows and MariaDB gave this error. ${err.explanation} ${err.suggestion || ''}`).trim(), case: caso.label }
              : { status: 'fail', category: err.kind, title: err.title, message: err.explanation, error: err, case: caso.label };
          }
          continue;
        }
        const ultima = (r) => (spec.despues ? r.despues : [...(r.resultados || [])].reverse().find((x) => x.tipo === 'tabla'));
        const esperada = ultima(sol);
        const obtenida = ultima(alumna);
        const dif = compararTablas(esperada, obtenida, spec);
        resultados.push({ label: caso.label, ok: !dif });
        if (!dif || fallo) continue;
        const detail = { expected: tablaATexto(esperada), got: obtenida ? tablaATexto(obtenida) : '' };
        // ¿Coincide con un error típico previsto?
        let tipico = null;
        for (const mis of spec.misconceptions || []) {
          const r = await this._pedir({ op: 'ejecutar', datos, codigo: mis.sql, despues: spec.despues });
          const suya = ultima(r);
          if (suya && obtenida && !compararTablas(suya, obtenida, { ...spec, orden: true, solucion: mis.sql })) { tipico = mis; break; }
        }
        if (tipico) {
          fallo = { status: 'fail', category: tipico.category || 'comprension', title: tipico.title, message: tipico.msg, case: caso.label, detail };
          continue;
        }
        const n = (k, a, b) => t(k === 1 ? a : b, k === 1 ? a : b);
        const mensajes = {
          'sin-tabla': [t('Tu código no devuelve ninguna tabla', "Your code doesn't return any table"), spec.despues ? '' : t('Para ver datos hace falta una consulta SELECT.', 'To see data you need a SELECT query.')],
          columnas: [t('El número de columnas no coincide', "The number of columns doesn't match"), t(`Se esperaban ${esperada.columnas.length} ${n(esperada.columnas.length, 'columna', 'columnas')} (${esperada.columnas.join(', ')}) y tu consulta devuelve ${obtenida && obtenida.columnas.length}. Revisa la lista que va detrás de SELECT.`, `${esperada.columnas.length} column(s) were expected (${esperada.columnas.join(', ')}) and your query returns ${obtenida && obtenida.columnas.length}. Check the list after SELECT.`)],
          nombres: [t('Los nombres de las columnas no coinciden', "The column names don't match"), t(`Las columnas tienen que llamarse ${esperada.columnas.join(', ')}. Usa AS para ponerles nombre.`, `The columns must be called ${esperada.columnas.join(', ')}. Use AS to name them.`)],
          filas: [t('El número de filas no coincide', "The number of rows doesn't match"), t(`Se esperaban ${esperada.total} ${n(esperada.total, 'fila', 'filas')} y tu consulta devuelve ${obtenida && obtenida.total}. Revisa las condiciones del WHERE (o los JOIN, si los hay).`, `${esperada.total} row(s) were expected and your query returns ${obtenida && obtenida.total}. Check the WHERE conditions (or the JOINs, if any).`)],
          orden: [t('Las filas están bien, pero no en el orden pedido', "The rows are right, but not in the requested order"), t('Revisa el ORDER BY: la columna por la que ordenas y si es ASC o DESC.', 'Check the ORDER BY: the column you sort by and whether it is ASC or DESC.')],
          valores: [t('Algunos valores no coinciden', "Some values don't match"), spec.logic_msg || t('Compara tu resultado con el esperado: revisa las condiciones y los cálculos.', 'Compare your result with the expected one: check the conditions and calculations.')],
        }[dif.motivo];
        fallo = { status: 'fail', category: 'logica', title: mensajes[0], message: mensajes[1], case: caso.label, detail };
      }
      if (fallo) return { ...fallo, cases: resultados };
      const regla = revisarReglas(code, spec, resultados);
      if (regla) return regla;
      return {
        status: 'pass', category: 'correcto', title: t('¡Correcto! El resultado coincide', 'Correct! The result matches'),
        message: resultados.length > 1 ? t(`Tu consulta funciona también con otros datos (${resultados.length} casos).`, `Your query also works with other data (${resultados.length} cases).`) : '',
        cases: resultados,
      };
    });
  }

  /**
   * Paso a paso: el orden lógico de cada consulta (FROM → JOIN → WHERE → GROUP BY → HAVING →
   * SELECT → DISTINCT → ORDER BY → LIMIT) con la tabla en cada momento, y un paso por cada
   * sentencia que cambia datos. Los pasos los calcula sql-traza.js en el proceso de SQLite.
   */
  trace(code, _stdin, _seed, { pagina } = {}) {
    this.start();
    const bd = pagina || BASE_INICIAL;
    return this._enCola(async () => {
      const r = await this._pedir({ op: 'trazar', datos: datosDe(bd), codigo: code });
      const pasos = r.pasos || [];
      const hayConsulta = pasos.some((p) => p.fase !== 'CAMBIO');
      const primera = pasos.length ? lineaDe(code, pasos[0].desde + pasos[0].ini) : 1;
      const steps = [{
        fase: null, line: primera, lineFin: primera,
        desc: hayConsulta
          ? 'MariaDB no lee una consulta de arriba abajo. Primero mira <b>de dónde</b> salen los datos (FROM y JOIN), después <b>filtra</b> las filas (WHERE), las <b>agrupa</b> (GROUP BY y HAVING), <b>calcula las columnas</b> (SELECT) y, al final, <b>ordena y recorta</b> (ORDER BY y LIMIT). Pulsa <b>Siguiente</b> para verlo.'
          : 'Las sentencias se ejecutan una detrás de otra. Pulsa <b>Siguiente</b> para ver qué hace cada una con los datos.',
      }];
      for (let k = 0; k < pasos.length; k++) {
        const p = pasos[k];
        let fin = p.desde + p.fin;
        while (fin > p.desde + p.ini && /\s|;/.test(code[fin - 1])) fin--;
        const ultimoDeSentencia = !pasos[k + 1] || pasos[k + 1].desde !== p.desde;
        steps.push({
          fase: p.fase, desde: p.desde, line: lineaDe(code, p.desde + p.ini), lineFin: lineaDe(code, fin - 1),
          tabla: p.tabla || null, marcas: p.marcas || null,
          desc: narrarPaso(p) + (p.final && ultimoDeSentencia && p.fase !== 'CAMBIO' ? ' <b>Este es el resultado de la consulta.</b>' : ''),
        });
      }
      if (r.error) {
        const err = explicarErrorSQL(r.error, code, bd);
        steps.push({ fase: 'ERROR', line: err.line, lineFin: err.line, error: err, desc: `<span style="color:var(--err)">MariaDB se detiene: ${esc(err.title)}.</span>` });
      } else if (steps.length > 1) {
        steps[steps.length - 1].desc += r.limitado ? ' (Hay más sentencias: el paso a paso muestra solo las primeras.)' : '';
      } else {
        steps[0].desc = 'No hay ninguna sentencia que ejecutar.';
      }
      return { tipo: 'sql', status: r.error ? 'error' : 'done', steps, segs: [], error: r.error ? steps[steps.length - 1].error : null };
    });
  }
}

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const filas = (n) => `${n} ${n === 1 ? 'fila' : 'filas'}`;

/** Lo que pasa en cada paso, en palabras (pendiente de traducir, como el resto del curso de SQL). */
function narrarPaso(p) {
  const i = p.info || {};
  const n = p.tabla ? p.tabla.total : 0;
  switch (p.fase) {
    case 'WITH': return `<b>WITH</b>: primero se calcula la consulta con nombre <code>${esc(i.nombre)}</code> (${filas(n)}). El resto la usará como si fuera una tabla.`;
    case 'FROM': return `<b>FROM</b>: MariaDB empieza por la tabla <code>${esc(i.tabla)}</code>${i.alias ? ` (que aquí se llama <code>${esc(i.alias)}</code>)` : ''}: ${filas(n)}, con todas sus columnas. Todavía no ha filtrado ni elegido nada.`;
    case 'JOIN': {
      const tipo = i.tipo || 'JOIN';
      let txt = `<b>${esc(tipo)}</b>: junta cada fila con las de <code>${esc(i.tabla)}</code> que cumplen la condición del ON. De ${filas(i.antes)} pasa a ${filas(n)}.`;
      if (/LEFT|FULL/.test(tipo)) txt += ' Las filas sin pareja no se pierden: se quedan con NULL en las columnas de la otra tabla.';
      if (/RIGHT/.test(tipo)) txt += ' Las filas de la tabla de la derecha sin pareja también se quedan, con NULL en las demás columnas.';
      if (/CROSS/.test(tipo)) txt += ' Sin condición, cada fila se combina con todas las de la otra tabla.';
      if (n > i.antes && !/CROSS/.test(tipo)) txt += ' Hay más filas que antes porque algunas tienen varias parejas.';
      return txt;
    }
    case 'WHERE': return `<b>WHERE</b>: mira las filas de una en una y se queda con las que cumplen la condición: <b>${i.n}</b> de ${i.antes}. Las tachadas se descartan.`;
    case 'GROUP BY': return `<b>GROUP BY</b>: junta las ${filas(i.filas ?? n)} en <b>${i.grupos}</b> ${i.grupos === 1 ? 'grupo' : 'grupos'}, uno por cada valor distinto. A partir de aquí, cada grupo será una fila del resultado.`;
    case 'HAVING': return `<b>HAVING</b>: filtra los <b>grupos</b> (no las filas sueltas): se quedan <b>${i.n}</b> de ${i.antes}.`;
    case 'SELECT': {
      if (i.sinFrom) return `<b>SELECT</b>: no hay FROM, así que solo calcula las expresiones: ${filas(n)}.`;
      let txt = `<b>SELECT</b>: ahora sí, calcula las ${i.columnas} ${i.columnas === 1 ? 'columna pedida' : 'columnas pedidas'}${i.grupos != null ? ', una fila por grupo' : ''}: ${filas(n)}.`;
      if (i.agregados && i.grupos == null) txt += ' Como hay funciones de grupo (COUNT, SUM, AVG…) y no hay GROUP BY, todas las filas forman un solo grupo.';
      if (i.ventana) txt += ' Las funciones de ventana (OVER) se calculan aquí, con las filas que han quedado.';
      txt += ' Por eso los alias del SELECT no existen todavía en WHERE (usarlos ahí da error). MariaDB sí deja usarlos en GROUP BY, HAVING y ORDER BY.';
      return txt;
    }
    case 'DISTINCT': return `<b>DISTINCT</b>: quita las filas repetidas: de ${filas(i.antes)} quedan ${filas(n)}.`;
    case 'ORDER BY': return `<b>ORDER BY</b>: ordena el resultado por <code>${esc(i.criterio)}</code>. Aquí sí se pueden usar los alias del SELECT, porque ya existen.`;
    case 'LIMIT': return `<b>LIMIT</b>: por último, se queda con ${filas(n)} de ${i.antes ?? 'las'}${i.antes != null ? '' : ' que había'}.`;
    case 'PARTE': return `${i.operador ? `Después del <b>${esc(i.operador)}</b>, la` : 'Primero se calcula la'} ${i.n === 1 ? 'primera' : `${i.n}.ª`} consulta por separado: ${filas(n)}.`;
    case 'CONJUNTO': {
      const op = (i.operadores || [])[0] || 'UNION';
      const que = { UNION: 'todas sus filas, sin repetidas', 'UNION ALL': 'todas sus filas, también las repetidas', INTERSECT: 'solo las filas que están en las dos', EXCEPT: 'las filas de la primera que no están en la segunda' }[op] || 'sus filas';
      return `<b>${esc(op)}</b>: junta los resultados y se queda con ${que}: ${filas(n)}.${i.ordena ? ' El ORDER BY del final ordena el conjunto entero.' : ''}`;
    }
    case 'CAMBIO': {
      const v = i.verbo;
      const t = i.tabla ? ` <code>${esc(i.tabla)}</code>` : '';
      if (v === 'INSERT' || v === 'REPLACE') return `<b>INSERT</b>: ${filas(i.n)} ${i.n === 1 ? 'insertada' : 'insertadas'} en${t}. Las nuevas están marcadas en verde.`;
      if (v === 'UPDATE') return `<b>UPDATE</b>: ${filas(i.n)} ${i.n === 1 ? 'modificada' : 'modificadas'} en${t}${i.n ? '; están marcadas en naranja' : ' (ninguna cumplía el WHERE)'}.`;
      if (v === 'DELETE') return `<b>DELETE</b>: ${filas(i.n)} ${i.n === 1 ? 'borrada' : 'borradas'} de${t}${i.n ? '; aparecen tachadas' : ''}.`;
      if (v === 'CREATE') return `<b>CREATE</b>: se crea ${{ TABLE: 'la tabla', VIEW: 'la vista', INDEX: 'el índice', TRIGGER: 'el disparador' }[(i.objeto || '').toUpperCase()] || ''}${t}.`;
      if (v === 'DROP') return `<b>DROP</b>: se borra ${{ TABLE: 'la tabla', VIEW: 'la vista', INDEX: 'el índice' }[(i.objeto || '').toUpperCase()] || 'el objeto'}, con todo lo que tenía.`;
      if (v === 'ALTER') return `<b>ALTER TABLE</b>: se cambia la tabla${t}. Así queda:`;
      if (v === 'BEGIN') return '<b>BEGIN</b>: empieza una transacción. Los cambios que vienen son provisionales hasta el COMMIT.';
      if (v === 'COMMIT' || v === 'END') return '<b>COMMIT</b>: se confirman todos los cambios de la transacción.';
      if (v === 'ROLLBACK') return '<b>ROLLBACK</b>: se deshacen todos los cambios desde el BEGIN.';
      return `Se ejecuta <b>${esc(v)}</b>.`;
    }
    default: return `El resultado: ${filas(n)}.`;
  }
}

export const crearMotor = () => new MotorSQL();
