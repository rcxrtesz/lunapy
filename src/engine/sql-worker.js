// Proceso aparte para el curso de SQL: SQLite (sql.js) ejecuta las sentencias sobre una base
// de datos nueva en memoria, creada en cada petición a partir del script de ejemplo.
// Si una consulta no termina (por ejemplo, un WITH RECURSIVE sin fin), el hilo principal
// detiene este proceso y crea otro: la página nunca se bloquea.
/* global initSqlJs */
importScripts('../../vendor/sqljs/sql-wasm.js');
importScripts('./sql-traza.js'); // self.SQLTraza: el paso a paso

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
function ejecutar(SQL, datos, codigo, despues) {
  const db = new SQL.Database();
  try {
    db.run(datos);
  } catch (e) {
    db.close();
    return { resultados: [], error: { message: `Datos de ejemplo: ${e.message}`, desde: 0, interno: true } };
  }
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
      if (columnas.length) {
        const filas = [];
        let total = 0;
        while (stmt.step()) {
          total += 1;
          if (filas.length < MAX_FILAS) filas.push(stmt.get().map(valor));
        }
        resultados.push({ tipo: 'tabla', columnas, filas, total, desde });
      } else {
        stmt.step();
        const verbo = (texto.trim().match(/^\w+/) || [''])[0].toUpperCase();
        resultados.push({ tipo: 'cambios', n: db.getRowsModified(), verbo, desde });
      }
      stmt.free();
      desde = codigo.length - resto.length;
    }
  } catch (e) {
    // Al preparar una sentencia mal escrita, el error llega antes de que el iterador la devuelva:
    // empieza donde terminó la anterior.
    const resto = it.getRemainingSQL ? it.getRemainingSQL() : '';
    if (resto && codigo.endsWith(resto)) desde = Math.max(desde, codigo.length - resto.length);
    error = { message: e.message, desde };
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

/** Esquema de una base: tablas, columnas (con su tipo y claves) y número de filas. */
function esquema(SQL, datos) {
  const db = new SQL.Database();
  db.run(datos);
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

self.onmessage = async (e) => {
  const { id, op, datos, codigo, despues } = e.data;
  try {
    const SQL = await listo;
    if (op === 'esquema') self.postMessage({ id, esquema: esquema(SQL, datos) });
    else if (op === 'trazar') self.postMessage({ id, ...self.SQLTraza.trazar(SQL, datos, codigo) });
    else self.postMessage({ id, ...ejecutar(SQL, datos, codigo, despues) });
  } catch (err) {
    self.postMessage({ id, resultados: [], error: { message: String(err && err.message || err), desde: 0, interno: true } });
  }
};
