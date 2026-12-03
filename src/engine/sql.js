// Motor de SQL: SQLite (sql.js) en un proceso aparte (sql-worker.js), con límite de tiempo.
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
    ROLLBACK: t('Cambios deshechos', 'Changes rolled back'), PRAGMA: 'PRAGMA',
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
  let line = lineaDe(code, err.desde || 0);
  const lineas = code.split('\n');
  let x;
  // «near "X"»: la línea donde aparece X (a partir de la sentencia que falla).
  if ((x = /near "([^"]+)"/.exec(m))) {
    const pos = code.indexOf(x[1], err.desde || 0);
    if (pos >= 0) line = lineaDe(code, pos);
  }
  if ((x = /no such column: (\S+)/.exec(m)) || (x = /no such table: (\S+)/.exec(m))) {
    const nombre = x[1].split('.').pop();
    const re = new RegExp(`\\b${nombre.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    const n = lineas.findIndex((l, i) => i + 1 >= line && re.test(l));
    if (n >= 0) line = n + 1;
  }
  const tablas = BASES[bd] ? [...BASES[bd].sql.matchAll(/CREATE TABLE (\w+)/g)].map((y) => y[1]) : [];
  const base = { line, code_line: lineas[line - 1] || '', original: m, type: 'SQLite', kind: /syntax error|incomplete input|unrecognized token/.test(m) ? 'sintaxis' : 'ejecucion' };
  let r;
  if (err.timeout) {
    r = { title: t('La consulta ha tardado demasiado', 'The query took too long'), explanation: t(`La hemos detenido tras ${LIMITE_MS / 1000} segundos para que no bloquee la página.`, `We stopped it after ${LIMITE_MS / 1000} seconds so it doesn't freeze the page.`), suggestion: t('¿Hay un WITH RECURSIVE que no deja de añadir filas? Comprueba que tiene una condición que le hace parar.', 'Is there a WITH RECURSIVE that never stops adding rows? Check that it has a condition that makes it stop.') };
  } else if ((x = /no such table: (\S+)/.exec(m))) {
    r = { title: t(`La tabla «${x[1]}» no existe`, `The table «${x[1]}» doesn't exist`), explanation: t(`En esta base de datos no hay ninguna tabla que se llame ${x[1]}.`, `There is no table called ${x[1]} in this database.`), suggestion: tablas.length ? t(`Las tablas que hay son: ${tablas.join(', ')}. Revisa cómo se escribe (en plural, sin tildes…).`, `The tables are: ${tablas.join(', ')}. Check how it's spelled.`) : '' };
  } else if ((x = /no such column: (\S+)/.exec(m))) {
    r = { title: t(`La columna «${x[1]}» no existe`, `The column «${x[1]}» doesn't exist`), explanation: t(`Usas ${x[1]}, pero ninguna de las tablas de la consulta tiene una columna con ese nombre.`, `You use ${x[1]}, but none of the tables in the query has a column with that name.`), suggestion: t('Revisa cómo se escribe (despliega las tablas de la base de datos para ver sus columnas). Si querías escribir un texto, va entre comillas simples: \'Madrid\'.', "Check the spelling (open the database tables to see their columns). If you meant a piece of text, it goes in single quotes: 'Madrid'.") };
  } else if ((x = /ambiguous column name: (\S+)/.exec(m))) {
    r = { title: t(`«${x[1]}» es ambigua`, `«${x[1]}» is ambiguous`), explanation: t(`Hay más de una tabla en la consulta con una columna ${x[1]}, y SQLite no sabe cuál quieres.`, `More than one table in the query has a column ${x[1]}, and SQLite doesn't know which one you mean.`), suggestion: t(`Pon delante el nombre de la tabla (o su alias): tabla.${x[1]}.`, `Put the table name (or its alias) in front: table.${x[1]}.`) };
  } else if (/misuse of aggregate/.test(m) || /aggregate functions are not allowed/.test(m)) {
    r = { title: t('Una función de grupo donde no toca', 'An aggregate function in the wrong place'), explanation: t('COUNT, SUM, AVG, MIN y MAX resumen muchas filas en una, así que no se pueden usar en el WHERE (que mira las filas de una en una).', 'COUNT, SUM, AVG, MIN and MAX summarise many rows into one, so they can\'t be used in WHERE (which looks at rows one by one).'), suggestion: t('Para filtrar por el resultado de un grupo, usa HAVING después del GROUP BY.', 'To filter by the result of a group, use HAVING after GROUP BY.') };
  } else if (/a GROUP BY clause is required before HAVING/.test(m)) {
    r = { title: t('HAVING sin GROUP BY', 'HAVING without GROUP BY'), explanation: t('HAVING filtra grupos, así que necesita un GROUP BY delante.', 'HAVING filters groups, so it needs a GROUP BY before it.'), suggestion: t('Si quieres filtrar filas sueltas, usa WHERE.', 'To filter individual rows, use WHERE.') };
  } else if (/do not have the same number of result columns/.test(m)) {
    r = { title: t('Las consultas unidas no tienen las mismas columnas', "The combined queries don't have the same columns"), explanation: t('Con UNION, INTERSECT o EXCEPT, las dos consultas tienen que devolver el mismo número de columnas.', 'With UNION, INTERSECT or EXCEPT, both queries must return the same number of columns.'), suggestion: t('Cuenta las columnas de cada SELECT y deja las mismas, en el mismo orden.', 'Count the columns of each SELECT and keep the same ones, in the same order.') };
  } else if ((x = /(\d+) values for (\d+) columns/.exec(m))) {
    r = { title: t('No cuadran los valores con las columnas', "The values don't match the columns"), explanation: t(`Das ${x[1]} valores para ${x[2]} columnas.`, `You give ${x[1]} values for ${x[2]} columns.`), suggestion: t('Pon un valor por cada columna de la lista, en el mismo orden (o escribe la lista de columnas después del nombre de la tabla).', 'Give one value per column, in the same order (or list the columns after the table name).') };
  } else if ((x = /table (\S+) has (\d+) columns but (\d+) values were supplied/.exec(m))) {
    r = { title: t('No cuadran los valores con las columnas', "The values don't match the columns"), explanation: t(`La tabla ${x[1]} tiene ${x[2]} columnas y das ${x[3]} valores.`, `The table ${x[1]} has ${x[2]} columns and you give ${x[3]} values.`), suggestion: t('Escribe entre paréntesis las columnas que rellenas: INSERT INTO tabla (col1, col2) VALUES (…).', 'Write the columns you fill in brackets: INSERT INTO table (col1, col2) VALUES (…).') };
  } else if ((x = /UNIQUE constraint failed: (\S+)/.exec(m))) {
    r = { title: t('Valor repetido', 'Duplicate value'), explanation: t(`${x[1]} no admite valores repetidos, y ya hay una fila con ese valor.`, `${x[1]} doesn't allow duplicates, and there's already a row with that value.`), suggestion: t('Usa otro valor, o comprueba si la fila ya existía.', 'Use another value, or check whether the row already existed.') };
  } else if ((x = /NOT NULL constraint failed: (\S+)/.exec(m))) {
    r = { title: t('Falta un dato obligatorio', 'A required value is missing'), explanation: t(`${x[1]} no puede quedarse vacía (NOT NULL).`, `${x[1]} can't be empty (NOT NULL).`), suggestion: t('Incluye esa columna con un valor.', 'Include that column with a value.') };
  } else if (/FOREIGN KEY constraint failed/.test(m)) {
    r = { title: t('Una referencia que no existe', "A reference that doesn't exist"), explanation: t('Un valor apunta a una fila de otra tabla que no existe (o borras una fila a la que otras apuntan).', "A value points to a row in another table that doesn't exist (or you delete a row that others point to)."), suggestion: t('Comprueba que el id existe en la tabla a la que hace referencia.', 'Check that the id exists in the table it refers to.') };
  } else if ((x = /CHECK constraint failed: (.+)/.exec(m))) {
    r = { title: t('Un valor que no cumple la regla', "A value that breaks the rule"), explanation: t(`La tabla tiene una regla (CHECK ${x[1]}) que este valor no cumple.`, `The table has a rule (CHECK ${x[1]}) that this value breaks.`), suggestion: '' };
  } else if (/cannot start a transaction within a transaction/.test(m)) {
    r = { title: t('Ya hay una transacción abierta', 'A transaction is already open'), explanation: t('Has escrito BEGIN dos veces sin cerrar la primera transacción.', 'You wrote BEGIN twice without closing the first transaction.'), suggestion: t('Cierra la transacción con COMMIT (o ROLLBACK) antes de empezar otra.', 'Close the transaction with COMMIT (or ROLLBACK) before starting another.') };
  } else if ((x = /cannot (commit|rollback) - no transaction is active/.exec(m))) {
    r = { title: t(`${x[1].toUpperCase()} sin transacción`, `${x[1].toUpperCase()} without a transaction`), explanation: t(`No hay ninguna transacción abierta que ${x[1] === 'commit' ? 'confirmar' : 'deshacer'}.`, `There is no open transaction to ${x[1]}.`), suggestion: t('Empieza la transacción con BEGIN antes de los cambios.', 'Start the transaction with BEGIN before the changes.') };
  } else if (/Cannot add a NOT NULL column with default value NULL/.test(m)) {
    r = { title: t('Columna obligatoria sin valor por defecto', 'Required column without a default'), explanation: t('Al añadir una columna NOT NULL a una tabla que ya tiene filas, esas filas necesitan un valor para la columna nueva.', 'When you add a NOT NULL column to a table that already has rows, those rows need a value for the new column.'), suggestion: t('Añade un DEFAULT: ADD COLUMN col INTEGER NOT NULL DEFAULT 0.', 'Add a DEFAULT: ADD COLUMN col INTEGER NOT NULL DEFAULT 0.') };
  } else if ((x = /cannot store (\w+) value in (\w+) column (\S+)/.exec(m))) {
    r = { title: t('Tipo de dato equivocado', 'Wrong data type'), explanation: t(`La tabla es STRICT y la columna ${x[3]} es ${x[2]}: no admite un valor ${x[1]}.`, `The table is STRICT and column ${x[3]} is ${x[2]}: it doesn't accept a ${x[1]} value.`), suggestion: t('Guarda un valor del tipo de la columna (los números, sin comillas).', 'Store a value of the column type (numbers without quotes).') };
  } else if ((x = /table (\S+) already exists/.exec(m))) {
    r = { title: t(`La tabla «${x[1]}» ya existe`, `The table «${x[1]}» already exists`), explanation: t('No se pueden crear dos tablas con el mismo nombre.', "Two tables can't have the same name."), suggestion: t('Usa otro nombre o escribe CREATE TABLE IF NOT EXISTS.', 'Use another name or write CREATE TABLE IF NOT EXISTS.') };
  } else if ((x = /no such function: (\S+)/.exec(m))) {
    const equivalente = { LEN: 'LENGTH', GETDATE: "date('now')", NOW: "datetime('now')", CURDATE: "date('now')", IF: 'IIF', ISNULL: 'IFNULL', NVL: 'IFNULL', DATEDIFF: "julianday(a) - julianday(b)", YEAR: "strftime('%Y', fecha)", MONTH: "strftime('%m', fecha)", CONCAT_WS: 'CONCAT_WS (SQLite 3.44+)' }[x[1].toUpperCase()];
    r = { title: t(`La función ${x[1]} no existe en SQLite`, `The function ${x[1]} doesn't exist in SQLite`), explanation: t('Cada base de datos tiene algunas funciones propias. Esta es de otra (SQL Server, MySQL, Oracle…).', 'Each database has some functions of its own. This one belongs to another (SQL Server, MySQL, Oracle…).'), suggestion: equivalente ? t(`En SQLite se escribe ${equivalente}.`, `In SQLite it's ${equivalente}.`) : t('Revisa cómo se escribe.', 'Check the spelling.') };
  } else if (/incomplete input/.test(m)) {
    r = { title: t('La sentencia está incompleta', 'The statement is incomplete'), explanation: t('El código termina antes de tiempo: falta cerrar unas comillas, un paréntesis o terminar la sentencia.', 'The code ends too soon: a quote or a bracket is not closed, or the statement is unfinished.'), suggestion: t('Cuenta las comillas simples y los paréntesis que abres y cierras.', 'Count the single quotes and brackets you open and close.') };
  } else if ((x = /unrecognized token: "(.+)"/.exec(m))) {
    r = { title: t('Un carácter que SQL no entiende', "A character SQL doesn't understand"), explanation: t(`SQL no sabe qué hacer con ${x[1]}.`, `SQL doesn't know what to do with ${x[1]}.`), suggestion: t('Suele ser una comilla sin cerrar o comillas tipográficas (‘ ’) en lugar de rectas (\' \').', "It's usually an unclosed quote or curly quotes (‘ ’) instead of straight ones (' ').") };
  } else if ((x = /near "([^"]+)": syntax error/.exec(m))) {
    const w = x[1].toUpperCase();
    const pista = {
      FROM: t('¿Sobra una coma al final de la lista de columnas, justo antes de FROM?', 'Is there an extra comma at the end of the column list, just before FROM?'),
      WHERE: t('¿Falta el nombre de la tabla después de FROM, o está el WHERE en otro sitio?', 'Is the table name missing after FROM, or is WHERE in the wrong place?'),
      TOP: t('TOP es de SQL Server. En SQLite se escribe LIMIT al final: SELECT … LIMIT 5.', "TOP is from SQL Server. In SQLite you write LIMIT at the end: SELECT … LIMIT 5."),
      ANY: t('ANY y ALL no existen en SQLite. Usa IN, o compara con MIN() o MAX() de una subconsulta.', "ANY and ALL don't exist in SQLite. Use IN, or compare with the MIN() or MAX() of a subquery."),
      ALL: t('ANY y ALL no existen en SQLite. Usa IN, o compara con MIN() o MAX() de una subconsulta.', "ANY and ALL don't exist in SQLite. Use IN, or compare with the MIN() or MAX() of a subquery."),
      SELEC: t('¿Querías escribir SELECT?', 'Did you mean SELECT?'),
      ORDER: t('ORDER BY va después de WHERE y GROUP BY.', 'ORDER BY goes after WHERE and GROUP BY.'),
      BY: t('¿Falta ORDER o GROUP delante de BY?', 'Is ORDER or GROUP missing before BY?'),
    }[w];
    r = { title: t('Algo está mal escrito', 'Something is written wrong'), explanation: t(`SQLite no esperaba encontrar «${x[1]}» en ese punto.`, `SQLite didn't expect to find «${x[1]}» there.`), suggestion: pista || t('Mira justo antes: ¿falta o sobra una coma, una palabra clave mal escrita, unas comillas o un paréntesis?', 'Look just before it: is there a missing or extra comma, a misspelled keyword, a quote or a bracket?') };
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
    super({ nombre: 'SQL', etiqueta: t('SQLite · listo', 'SQLite · ready'), carga: t('Preparando SQLite…', 'Getting SQLite ready…') });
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
              ? { status: 'fail', category: 'logica', title: t(`Al probar tu tabla: ${err.title.charAt(0).toLowerCase()}${err.title.slice(1)}`, `When testing your table: ${err.title}`), message: t(`La comprobación prueba tu tabla con unas filas de ejemplo y SQLite ha dado este error. ${err.explanation} ${err.suggestion || ''}`, `The check tries your table with some sample rows and SQLite gave this error. ${err.explanation} ${err.suggestion || ''}`).trim(), case: caso.label }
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
          ? 'SQLite no lee una consulta de arriba abajo. Primero mira <b>de dónde</b> salen los datos (FROM y JOIN), después <b>filtra</b> las filas (WHERE), las <b>agrupa</b> (GROUP BY y HAVING), <b>calcula las columnas</b> (SELECT) y, al final, <b>ordena y recorta</b> (ORDER BY y LIMIT). Pulsa <b>Siguiente</b> para verlo.'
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
        steps.push({ fase: 'ERROR', line: err.line, lineFin: err.line, error: err, desc: `<span style="color:var(--err)">SQLite se detiene: ${esc(err.title)}.</span>` });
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
    case 'FROM': return `<b>FROM</b>: SQLite empieza por la tabla <code>${esc(i.tabla)}</code>${i.alias ? ` (que aquí se llama <code>${esc(i.alias)}</code>)` : ''}: ${filas(n)}, con todas sus columnas. Todavía no ha filtrado ni elegido nada.`;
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
      txt += ' Por eso los alias del SELECT no existen todavía en WHERE ni en GROUP BY (SQLite los perdona, pero otras bases de datos no).';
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
