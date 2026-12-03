// Proceso aparte para el curso de SQL: SQLite (sql.js) ejecuta las sentencias sobre una base
// de datos nueva en memoria, creada en cada petición a partir del script de ejemplo.
// Si una consulta no termina (por ejemplo, un WITH RECURSIVE sin fin), el hilo principal
// detiene este proceso y crea otro: la página nunca se bloquea.
/* global initSqlJs */
importScripts('../../vendor/sqljs/sql-wasm.js');
importScripts('./sql-traza.js'); // self.SQLTraza: el paso a paso
importScripts('./sql-mariadb.js'); // self.MariaDB: el curso se escribe en MariaDB (ver ese archivo)

const BASE_VENDOR = new URL('../../vendor/sqljs/', self.location.href).href;
const listo = initSqlJs({ locateFile: (f) => BASE_VENDOR + f });
const MAX_FILAS = 500; // las tablas enormes se recortan al mostrarlas

/** Valores que se pueden enviar entre procesos (los BLOB se describen). */
const valor = (v) => (v instanceof Uint8Array ? `[BLOB ${v.length} bytes]` : v);

/**
 * Ejecuta `codigo` sentencia a sentencia sobre una base nueva (script `datos`).
 * Devuelve { resultados: [{ tipo: 'tabla', columnas, filas, total, desde } | { tipo: 'cambios', n, verbo, desde }],
 *            error: { message, desde } | null, despues: tabla | null }
 * `desde` es la posición (en caracteres) donde empieza la sentencia, para saber su línea.
 * `despues` (opcional) es una consulta que se ejecuta al final: sirve para comprobar
 * cómo ha quedado la base tras un INSERT, UPDATE, CREATE…
 */
function ejecutar(SQL, datos, original, despues) {
  const db = self.MariaDB.nuevaBase(SQL);
  try {
    db.run(self.MariaDB.traducir(datos, { interno: true }).codigo);
  } catch (e) {
    db.close();
    return { resultados: [], error: { message: `Datos de ejemplo: ${e.message}`, desde: 0, interno: true } };
  }
  const tr = self.MariaDB.traducir(original, { columnas: columnasDe(db) });
  const codigo = tr.codigo;
  const resultados = [];
  let error = null;
  const it = db.iterateStatements(codigo);
  let desde = 0;
  try {
    for (const stmt of it) {
      const resto = it.getRemainingSQL();
      const texto = stmt.getSQL();
      desde = Math.max(0, codigo.length - resto.length - texto.length);
      const columnas = stmt.getColumnNames();
      if (columnas[0] === '__mdb') {
        // Sentencia de MariaDB que SQLite no tiene (SHOW TABLES, DESCRIBE, ALTER … MODIFY…) o error.
        stmt.step();
        const datosEsp = JSON.parse(stmt.get()[1]);
        stmt.free();
        const r = self.MariaDB.especial(db, datosEsp);
        if (r.tabla) resultados.push({ tipo: 'tabla', columnas: r.tabla.columnas, filas: r.tabla.filas.slice(0, MAX_FILAS).map((f) => f.map(valor)), total: r.tabla.filas.length, desde: tr.aOriginal(desde) });
        else resultados.push({ tipo: 'cambios', n: 0, verbo: r.verbo, desde: tr.aOriginal(desde) });
        desde = codigo.length - resto.length;
        continue;
      }
      if (columnas.length) {
        const filas = [];
        let total = 0;
        while (stmt.step()) {
          total += 1;
          if (filas.length < MAX_FILAS) filas.push(stmt.get().map(valor));
        }
        resultados.push({ tipo: 'tabla', columnas: nombresOriginales(columnas, codigo, desde, original, tr), filas, total, desde: tr.aOriginal(desde) });
      } else {
        stmt.step();
        const verbo = (original.slice(tr.aOriginal(desde)).trim().match(/^\w+/) || [''])[0].toUpperCase();
        resultados.push({ tipo: 'cambios', n: db.getRowsModified(), verbo, desde: tr.aOriginal(desde) });
      }
      stmt.free();
      desde = codigo.length - resto.length;
    }
  } catch (e) {
    // Al preparar una sentencia mal escrita, el error llega antes de que el iterador la devuelva:
    // empieza donde terminó la anterior.
    const resto = it.getRemainingSQL ? it.getRemainingSQL() : '';
    if (resto && codigo.endsWith(resto)) desde = Math.max(desde, codigo.length - resto.length);
    error = conMensajeMariaDB({ message: e.message, desde: tr.aOriginal(desde), mdb: e.mdb }, original, db);
  }
  let tablaDespues = null;
  if (!error && despues) {
    try {
      const r = db.exec(despues);
      tablaDespues = r.length ? { tipo: 'tabla', columnas: r[0].columns, filas: r[0].values.map((f) => f.map(valor)), total: r[0].values.length, desde: 0 }
        : { tipo: 'tabla', columnas: [], filas: [], total: 0, desde: 0 };
    } catch (e) {
      error = { message: e.message, desde: 0, enComprobacion: true };
    }
  }
  db.close();
  return { resultados, error, despues: tablaDespues };
}

/**
 * Nombres de columna como los escribió quien programa: SQLite los toma del texto traducido
 * (`precio *1.0/ 2`), así que se busca ese texto y se recupera el original (`precio / 2`).
 */
function nombresOriginales(columnas, codigo, desde, original, tr) {
  // Solo la sentencia (hasta el siguiente ';' del código traducido, sin contar los de dentro de textos).
  const fin = finSentencia(codigo, desde);
  const oIni = tr.aOriginal(desde);
  const oFin = tr.aOriginal(fin, true);
  const enOriginal = original.slice(oIni, oFin);
  const palabra = (s, g = '') => new RegExp(`(^|[^\\p{L}\\p{N}_])(${s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})($|[^\\p{L}\\p{N}_])`, 'u' + g);
  const sentencia = codigo.slice(desde, fin);
  if (/^\s*SELECT '__mdb'/.test(sentencia)) return columnas; // sentencias especiales: sus nombres ya son los buenos
  let cursor = 0; // las columnas aparecen en orden: así `7 / 2, 7 DIV 2` no se confunden
  return columnas.map((c) => {
    const re = palabra(c, 'g');
    re.lastIndex = cursor;
    const m = re.exec(sentencia);
    if (m) {
      const k = m.index + m[1].length;
      cursor = k + c.length;
      const o = original.slice(tr.aOriginal(desde + k), tr.aOriginal(desde + k + c.length, true));
      if (o && o.trim()) return o;
    }
    if (palabra(c).test(enOriginal)) return c; // se escribió tal cual
    const k = sentencia.indexOf(c);
    if (k < 0) return c;
    const o = original.slice(tr.aOriginal(desde + k), tr.aOriginal(desde + k + c.length, true));
    return o && o.trim() ? o : c;
  });
}
/** Nombres (en minúsculas) de todas las columnas de la base: un alias que se llama igual no es error en WHERE. */
function columnasDe(db) {
  const r = db.exec("SELECT DISTINCT LOWER(p.name) FROM sqlite_master m JOIN pragma_table_info(m.name) p WHERE m.type IN ('table', 'view')");
  return new Set(r.length ? r[0].values.map((v) => v[0]) : []);
}
/** Los errores de SQLite se cuentan como los daría MariaDB (los de la capa ya vienen así). */
function conMensajeMariaDB(error, original, db) {
  if (error.mdb) return error;
  const desde = error.desde || 0;
  const sentencia = original.slice(desde, finSentencia(original, desde));
  const { message, mdb } = self.MariaDB.errorMariaDB(error.message, sentencia, db);
  return mdb ? { ...error, message, mdb } : error;
}
function finSentencia(codigo, desde) {
  let q = null;
  for (let k = desde; k < codigo.length; k++) {
    const ch = codigo[k];
    if (q) { if (ch === q) q = null; continue; }
    if (ch === "'" || ch === '"' || ch === '`') q = ch;
    else if (ch === ';') return k;
  }
  return codigo.length;
}

/** Esquema de una base: tablas, columnas (con su tipo y claves) y número de filas. */
function esquema(SQL, datos) {
  const db = self.MariaDB.nuevaBase(SQL);
  db.run(self.MariaDB.traducir(datos, { interno: true }).codigo);
  const tablas = db.exec("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY rowid")[0]?.values.map((r) => r[0]) || [];
  const out = tablas.map((nombre) => {
    const cols = db.exec(`PRAGMA table_info("${nombre}")`)[0].values.map(([, col, tipo, notnull, , pk]) => ({ col, tipo, notnull: !!notnull, pk: !!pk }));
    const fks = (db.exec(`PRAGMA foreign_key_list("${nombre}")`)[0]?.values || []).map((r) => ({ col: r[3], tabla: r[2], ref: r[4] }));
    for (const fk of fks) {
      const c = cols.find((x) => x.col === fk.col);
      if (c) c.fk = `${fk.tabla}.${fk.ref}`;
    }
    const filas = db.exec(`SELECT COUNT(*) FROM "${nombre}"`)[0].values[0][0];
    const muestra = db.exec(`SELECT * FROM "${nombre}" LIMIT 3`)[0];
    return { nombre, columnas: cols, filas, muestra: muestra ? muestra.values.map((f) => f.map(valor)) : [] };
  });
  db.close();
  return out;
}

/** El paso a paso, con la misma capa de MariaDB: posiciones y nombres vuelven al código original. */
function trazar(SQL, datos, original) {
  const tmp = self.MariaDB.nuevaBase(SQL);
  let columnas = null;
  try { tmp.run(self.MariaDB.traducir(datos, { interno: true }).codigo); columnas = columnasDe(tmp); } catch { /* el error saldrá al trazar */ }
  tmp.close();
  const tr = self.MariaDB.traducir(original, { columnas });
  const r = self.SQLTraza.trazar(SQL, self.MariaDB.traducir(datos, { interno: true }).codigo, tr.codigo, {
    nuevaBase: () => self.MariaDB.nuevaBase(SQL),
    especial: self.MariaDB.especial,
  });
  for (const p of r.pasos) {
    const d = tr.aOriginal(p.desde);
    if (p.tabla && p.tabla.columnas) p.tabla = { ...p.tabla, columnas: nombresOriginales(p.tabla.columnas, tr.codigo, p.desde, original, tr) };
    p.ini = tr.aOriginal(p.desde + p.ini) - d;
    p.fin = tr.aOriginal(p.desde + p.fin, true) - d;
    p.desde = d;
  }
  if (r.error) r.error = conMensajeMariaDB({ ...r.error, desde: tr.aOriginal(r.error.desde), mdb: r.error.mdb }, original, null);
  return r;
}

self.onmessage = async (e) => {
  const { id, op, datos, codigo, despues } = e.data;
  try {
    const SQL = await listo;
    if (op === 'esquema') self.postMessage({ id, esquema: esquema(SQL, datos) });
    else if (op === 'trazar') self.postMessage({ id, ...trazar(SQL, datos, codigo) });
    else self.postMessage({ id, ...ejecutar(SQL, datos, codigo, despues) });
  } catch (err) {
    self.postMessage({ id, resultados: [], error: { message: String(err && err.message || err), desde: 0, interno: true } });
  }
};
