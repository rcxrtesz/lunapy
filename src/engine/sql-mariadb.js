// MariaDB sobre SQLite: el curso de SQL se escribe en MariaDB, pero se ejecuta sin conexión con
// sql.js (SQLite). Esta capa hace que SQLite se comporte como MariaDB en lo que enseña el curso:
//
//  1. traducir(codigo): convierte la sintaxis de MariaDB en la de SQLite (AUTO_INCREMENT, ENUM,
//     DATE_ADD(… INTERVAL 7 DAY), GROUP_CONCAT(… SEPARATOR …), DIV, `#` comentarios, '\'' …), marca
//     como error lo que MariaDB no tiene (`||` para unir textos, julianday, INSERT OR IGNORE, FULL
//     OUTER JOIN…) y cambia por una «sentencia especial» lo que SQLite no sabe hacer (SHOW TABLES,
//     DESCRIBE, ALTER TABLE … MODIFY, SET @variable…). Devuelve también un mapa de posiciones
//     para volver al código original (líneas de los errores, pasos y nombres de columna).
//  2. nuevaBase(SQL): una base de datos con las funciones de MariaDB que SQLite no tiene (YEAR,
//     DATE_FORMAT, DATEDIFF, LEFT, LOCATE, TRUNCATE…), claves ajenas activas (como InnoDB) y
//     textos que no distinguen mayúsculas (como la collation por defecto de MariaDB).
//  3. especial(db, datos): ejecuta las sentencias especiales.
//
// Script clásico (lo carga el worker con importScripts) y módulo de Node (tests).
(function (raiz) {
  // ---------- Tokenizador ----------
  function fichas(s) {
    const out = [];
    const n = s.length;
    let i = 0;
    while (i < n) {
      const c = s[i];
      const d = s[i + 1];
      let j = i + 1;
      let tipo = 'op';
      if (/\s/.test(c)) {
        while (j < n && /\s/.test(s[j])) j++;
        tipo = 'ws';
      } else if (c === '-' && d === '-') {
        while (j < n && s[j] !== '\n') j++;
        tipo = 'com';
      } else if (c === '#') {
        while (j < n && s[j] !== '\n') j++;
        tipo = 'almohadilla';
      } else if (c === '/' && d === '*') {
        const k = s.indexOf('*/', i + 2);
        j = k < 0 ? n : k + 2;
        tipo = 'com';
      } else if (c === "'" || c === '"') {
        j = i + 1;
        let cerrada = false;
        while (j < n) {
          if (s[j] === '\\') { j += 2; continue; }
          if (s[j] === c) {
            if (s[j + 1] === c) { j += 2; continue; }
            j++;
            cerrada = true;
            break;
          }
          j++;
        }
        if (j > n) j = n;
        tipo = cerrada ? (c === "'" ? 'str' : 'dstr') : 'abierta';
      } else if (c === '`') {
        const k = s.indexOf('`', i + 1);
        j = k < 0 ? n : k + 1;
        tipo = 'id';
      } else if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(d || ''))) {
        const m = /^(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/.exec(s.slice(i));
        j = i + m[0].length;
        tipo = 'num';
      } else if (/[\p{L}_$@]/u.test(c)) {
        while (j < n && /[\p{L}\p{N}_$@]/u.test(s[j])) j++;
        tipo = 'w';
      } else {
        const tres = s.slice(i, i + 3);
        const dos = s.slice(i, i + 2);
        if (tres === '<=>') j = i + 3;
        else if (['<=', '>=', '<>', '!=', '||', '&&', ':=', '==', '<<', '>>'].includes(dos)) j = i + 2;
      }
      out.push({ tipo, v: s.slice(i, j), i, f: j });
      i = j;
    }
    return out;
  }
  const significativa = (t) => t && t.tipo !== 'ws' && t.tipo !== 'com' && t.tipo !== 'almohadilla';
  const P = (t) => (t && t.tipo === 'w' ? t.v.toUpperCase() : t ? t.v : '');

  /** Literal de MariaDB ('…' o "…", con escapes \) → literal de SQLite ('…'). */
  function literal(v) {
    const q = v[0];
    let s = '';
    for (let k = 1; k < v.length - 1; k++) {
      const c = v[k];
      if (c === '\\' && k + 1 < v.length - 1) {
        const e = v[++k];
        s += { n: '\n', t: '\t', r: '\r', 0: '', b: '\b', Z: '\x1a', '%': '\\%', _: '\\_' }[e] ?? e;
      } else if (c === q && v[k + 1] === q) {
        s += q;
        k++;
      } else s += c;
    }
    return `'${s.replace(/'/g, "''")}'`;
  }

  // ---------- Vocabulario ----------
  const UNIDADES = new Set(['MICROSECOND', 'SECOND', 'MINUTE', 'HOUR', 'DAY', 'WEEK', 'MONTH', 'QUARTER', 'YEAR']);
  const ENTEROS = { TINYINT: [-128, 127, 255], SMALLINT: [-32768, 32767, 65535], MEDIUMINT: [-8388608, 8388607, 16777215], INT: [-2147483648, 2147483647, 4294967295], INTEGER: [-2147483648, 2147483647, 4294967295], BIGINT: null, BOOL: [-128, 127, 255], BOOLEAN: [-128, 127, 255] };
  const DECIMALES = new Set(['DECIMAL', 'DEC', 'NUMERIC', 'FIXED', 'FLOAT', 'DOUBLE', 'REAL']);
  const TEXTOS = new Set(['CHAR', 'VARCHAR', 'NCHAR', 'NVARCHAR', 'TEXT', 'TINYTEXT', 'MEDIUMTEXT', 'LONGTEXT']);
  // Funciones de SQLite que MariaDB no tiene (con su equivalente, para el mensaje de error).
  const SOLO_SQLITE = {
    JULIANDAY: 'DATEDIFF(fecha1, fecha2)', STRFTIME: "DATE_FORMAT(fecha, '%Y-%m')", IIF: 'IF(condición, sí, no)', TYPEOF: '',
    PRINTF: 'CONCAT o FORMAT', STRING_AGG: 'GROUP_CONCAT(col SEPARATOR \', \')', TOTAL: 'SUM', RANDOM: 'RAND()', UNIXEPOCH: 'UNIX_TIMESTAMP()',
    DATETIME: 'NOW() o TIMESTAMP(fecha)', LAST_INSERT_ROWID: 'LAST_INSERT_ID()', SQLITE_VERSION: 'VERSION()', ZEROBLOB: '', RANDOMBLOB: '',
    LIKELY: '', UNLIKELY: '', LIKELIHOOD: '', CHANGES: 'ROW_COUNT()', TOTAL_CHANGES: '', GLOB: 'LIKE', UNICODE: 'ORD',
  };
  // Las funciones de MariaDB de esta lista se registran con otro nombre (en SQLite el suyo hace otra cosa).
  const RENOMBRAR = { LAST_INSERT_ID: 'last_insert_rowid', SUBSTRING: 'substr', MID: 'substr', LENGTH: '__mdb_octetos', OCTET_LENGTH: '__mdb_octetos' };

  // ---------- Traducción ----------
  /**
   * @returns {{ codigo: string, aOriginal: (p: number, fin?: boolean) => number }}
   * Las sentencias que no se pueden traducir se cambian por una sentencia especial
   * (SELECT '__mdb' …) que el worker reconoce y resuelve con especial().
   */
  function traducir(codigo, { interno = false, columnas = null } = {}) {
    const tk = fichas(codigo);
    const cambios = []; // { i, f, txt } sobre el código original (sin solaparse)
    const cambiar = (i, f, txt) => cambios.push({ i, f, txt });
    const quitar = (t) => cambiar(t.i, t.f, '');

    // Sentencias: fichas hasta cada ';' de primer nivel.
    const sentencias = [];
    let actual = [];
    for (const t of tk) {
      actual.push(t);
      if (t.tipo === 'op' && t.v === ';') { sentencias.push(actual); actual = []; }
    }
    if (actual.length) sentencias.push(actual);

    for (const t of tk) if (t.tipo === 'almohadilla') cambiar(t.i, t.i + 1, '--');
    for (const st of sentencias) {
      const sig = st.filter(significativa);
      if (!sig.length) continue;
      const ini = sig[0].i;
      const fin = (sig[sig.length - 1].v === ';' ? sig[sig.length - 1].i : sig[sig.length - 1].f);
      const texto = codigo.slice(ini, fin);
      const especial = (datos) => cambiar(ini, fin, `SELECT '__mdb' AS __mdb, ${literalSQL(JSON.stringify(datos))} AS d`);
      try {
        const r = sentencia(sig, texto, ini, codigo, { interno, columnas, cambiar, quitar });
        if (r && r.especial) especial(r.especial);
      } catch (e) {
        if (!e.mdb) throw e;
        // Se descartan los cambios hechos dentro de esta sentencia: queda la sentencia de error.
        for (let k = cambios.length - 1; k >= 0; k--) if (cambios[k].i >= ini && cambios[k].f <= fin) cambios.splice(k, 1);
        especial({ error: e.message, mdb: e.mdb });
      }
    }

    // Construir el código traducido y el mapa de posiciones.
    cambios.sort((a, b) => a.i - b.i || a.f - b.f);
    const trozos = []; // { o: inicio traducido, i, f (original), txt }
    let p = 0;
    let o = 0;
    const tramo = (i, f, txt) => { trozos.push({ o, i, f, txt }); o += txt.length; };
    for (const c of cambios) {
      if (c.i < p) continue; // solapado (no debería pasar)
      if (c.i > p) tramo(p, c.i, codigo.slice(p, c.i));
      tramo(c.i, c.f, c.txt);
      p = c.f;
    }
    if (p < codigo.length) tramo(p, codigo.length, codigo.slice(p));
    const salida = trozos.map((t) => t.txt).join('');
    function aOriginal(pos, esFin = false) {
      if (pos <= 0) return 0;
      if (pos >= salida.length) return codigo.length;
      for (let k = 0; k < trozos.length; k++) {
        const t = trozos[k];
        const tfin = t.o + t.txt.length;
        if (pos < t.o || pos > tfin) continue;
        if (pos === tfin && !esFin) continue;
        if (t.txt.length === t.f - t.i) return t.i + (pos - t.o);
        return esFin ? t.f : t.i;
      }
      return codigo.length;
    }
    return { codigo: salida, aOriginal };
  }
  const literalSQL = (s) => `'${String(s).replace(/'/g, "''")}'`;

  function errorMDB(mensaje, mdb) {
    const e = new Error(mensaje);
    e.mdb = mdb;
    return e;
  }
  const errorSintaxis = (t, clave, extra = {}) => errorMDB(
    `You have an error in your SQL syntax; check the manual that corresponds to your MariaDB server version for the right syntax to use near '${t.v}'`,
    { clave, cerca: t.v, pos: t.i, ...extra });

  /** Índice de la ficha que cierra el paréntesis que abre sig[k]. */
  function cierre(sig, k) {
    let prof = 0;
    for (let j = k; j < sig.length; j++) {
      if (sig[j].v === '(') prof++;
      else if (sig[j].v === ')') { prof--; if (prof === 0) return j; }
    }
    return sig.length - 1;
  }

  /** Traduce una sentencia. Devuelve { especial } si hay que resolverla aparte. */
  function sentencia(sig, texto, ini, codigo, ctx) {
    const [a, b, c] = [P(sig[0]), P(sig[1]), P(sig[2])];
    const { interno } = ctx;
    // --- Sentencias que SQLite no tiene: se resuelven en especial() ---
    if (a === 'SHOW' || a === 'DESCRIBE' || (a === 'DESC' && sig[1] && sig[1].tipo !== 'op') || (a === 'EXPLAIN' && b !== 'SELECT' && b !== 'QUERY') || a === 'USE') {
      return { especial: { orden: a, partes: sig.slice(1).filter((t) => t.v !== ';').map((t) => (t.tipo === 'id' ? t.v.slice(1, -1) : t.tipo === 'str' || t.tipo === 'dstr' ? { s: literal(t.v).slice(1, -1).replace(/''/g, "'") } : t.v)) } };
    }
    // EXPLAIN SELECT …: el plan, con las columnas de MariaDB. EXPLAIN QUERY PLAN es de SQLite.
    if (a === 'EXPLAIN' && b === 'QUERY' && !interno) throw errorSintaxis(sig[1], 'explain-plan');
    if (a === 'EXPLAIN' && ['SELECT', 'WITH', 'UPDATE', 'DELETE', 'INSERT', 'REPLACE'].includes(b)) {
      const ultima = [...sig].reverse().find((t) => t.v !== ';');
      return { especial: { orden: 'EXPLAIN SELECT', sql: traducir(codigo.slice(sig[1].i, ultima.f), { interno }).codigo } };
    }
    if ((a === 'CREATE' || a === 'DROP') && (b === 'DATABASE' || b === 'SCHEMA')) return { especial: { orden: `${a} DATABASE` } };
    if (a === 'SET') {
      // SET lc_time_names = 'es_ES' · SET @x = expresión · SET NAMES / sql_mode… (sin efecto)
      const resto = codigo.slice(sig[1] ? sig[1].i : ini + 3, sig[sig.length - 1].v === ';' ? sig[sig.length - 1].i : sig[sig.length - 1].f);
      const asign = [];
      for (const parte of partirComas(resto)) {
        const m = /^\s*(@?[\w$]+)\s*:?=\s*([\s\S]*)$/.exec(parte);
        if (!m) continue;
        asign.push({ nombre: m[1], expr: traducir(m[2], { interno }).codigo });
      }
      return { especial: { orden: 'SET', asign } };
    }
    if (a === 'PRAGMA' && !interno) throw errorSintaxis(sig[0], 'pragma');
    // START TRANSACTION → BEGIN · BEGIN WORK / COMMIT WORK / ROLLBACK WORK: sin WORK.
    if (a === 'START' && b === 'TRANSACTION') { ctx.cambiar(sig[0].i, sig[1].f, 'BEGIN'); return null; }
    if (['BEGIN', 'COMMIT', 'ROLLBACK'].includes(a) && b === 'WORK') { ctx.quitar(sig[1]); tokens(sig.slice(2), ctx); return null; }
    if (a === 'TRUNCATE') {
      const k = b === 'TABLE' ? 2 : 1;
      ctx.cambiar(sig[0].i, sig[k - 1].f, 'DELETE FROM');
      tokens(sig.slice(k), ctx);
      return null;
    }
    if (a === 'CREATE' && (b === 'TABLE' || (b === 'TEMPORARY' && c === 'TABLE') || (b === 'OR' && P(sig[3]) === 'TABLE'))) {
      if (b === 'OR') throw errorSintaxis(sig[1], 'no-soportado');
      return crearTabla(sig, ctx);
    }
    if (a === 'ALTER' && b === 'TABLE') return alterar(sig, codigo, ctx);
    if ((a === 'INSERT' || a === 'REPLACE' || a === 'UPDATE') && b === 'OR' && !interno) throw errorSintaxis(sig[1], 'insert-or');
    if (a === 'INSERT' && b === 'IGNORE') ctx.cambiar(sig[1].i, sig[1].f, 'OR IGNORE');
    if (a === 'SELECT') aliasEnWhere(sig, ctx);
    tokens(sig, ctx);
    return null;
  }

  /**
   * MariaDB no deja usar en WHERE los alias del SELECT (WHERE va antes); SQLite sí. Cada uso de
   * un alias en el WHERE se envuelve en `(SELECT alias)`: si es una columna de verdad funciona
   * igual, y si solo es un alias da «no such column», como en MariaDB.
   */
  function aliasEnWhere(sig, ctx) {
    let prof = 0;
    let from = -1;
    const alias = new Set();
    for (let k = 1; k < sig.length; k++) {
      const t = sig[k];
      if (t.v === '(') prof++;
      else if (t.v === ')') prof--;
      else if (prof === 0 && P(t) === 'FROM') { from = k; break; }
      else if (prof === 0 && P(t) === 'AS' && sig[k + 1] && (sig[k + 1].tipo === 'w' || sig[k + 1].tipo === 'id')) alias.add(sig[k + 1].v.replace(/`/g, '').toLowerCase());
    }
    if (from < 0 || !alias.size) return;
    prof = 0;
    let dentro = false;
    for (let k = from; k < sig.length; k++) {
      const t = sig[k];
      if (t.v === '(') prof++;
      else if (t.v === ')') prof--;
      const W = P(t);
      if (prof === 0 && W === 'WHERE') { dentro = true; continue; }
      if (prof === 0 && ['GROUP', 'HAVING', 'ORDER', 'LIMIT', 'UNION', 'INTERSECT', 'EXCEPT', 'WINDOW'].includes(W)) dentro = false;
      if (!dentro || (t.tipo !== 'w' && t.tipo !== 'id')) continue;
      if (!alias.has(t.v.replace(/`/g, '').toLowerCase())) continue;
      // Si también es una columna de verdad, MariaDB usa la columna: no es error.
      if (ctx.columnas && ctx.columnas.has(t.v.replace(/`/g, '').toLowerCase())) continue;
      if ((sig[k - 1] && sig[k - 1].v === '.') || (sig[k + 1] && (sig[k + 1].v === '(' || sig[k + 1].v === '.'))) continue;
      // Una tabla que no existe delante: SQLite da «no such column: __mdb_alias.x», como MariaDB.
      ctx.cambiar(t.i, t.i, '__mdb_alias.');
    }
  }

  function partirComas(texto) {
    const out = [];
    let prof = 0;
    let ult = 0;
    for (const t of fichas(texto)) {
      if (t.v === '(') prof++;
      else if (t.v === ')') prof--;
      else if (t.v === ',' && prof === 0) { out.push(texto.slice(ult, t.i)); ult = t.f; }
    }
    out.push(texto.slice(ult));
    return out;
  }

  /** Reglas que se aplican ficha a ficha en cualquier sentencia. */
  function tokens(sig, ctx, desde = 0, hasta = sig.length) {
    const { interno, cambiar, quitar } = ctx;
    const pila = []; // nombres de función de cada paréntesis abierto
    const enCreate = P(sig[0]) === 'CREATE' || P(sig[0]) === 'ALTER';
    const COMPARA = new Set(['=', '<>', '!=', '<', '>', '<=', '>=']);
    for (let k = desde; k < hasta; k++) {
      const t = sig[k];
      const sigu = sig[k + 1];
      const prev = sig[k - 1];
      const W = P(t);
      const funcion = pila[pila.length - 1] || '';
      if (t.tipo === 'str') { if (/\\|''/.test(t.v)) cambiar(t.i, t.f, literal(t.v)); continue; }
      if (t.tipo === 'dstr') { if (!interno) cambiar(t.i, t.f, literal(t.v)); continue; }
      if (t.tipo === 'op') {
        if (t.v === '(') { pila.push(prev && prev.tipo === 'w' ? P(prev) : ''); continue; }
        if (t.v === ')') { pila.pop(); continue; }
        if (t.v === '||' && !interno) throw errorSintaxis(t, 'tuberias');
        if (t.v === '&&') { cambiar(t.i, t.f, ' AND '); continue; }
        if (t.v === '==' && !interno) throw errorSintaxis(t, 'igual-doble');
        if (t.v === '<=>') { cambiar(t.i, t.f, ' IS '); continue; }
        if (t.v === '/' && !interno) { cambiar(t.i, t.f, '*1.0/'); continue; }
        if (t.v === '!') { cambiar(t.i, t.f, ' NOT '); continue; }
        if (COMPARA.has(t.v) && sigu && ['ANY', 'SOME', 'ALL'].includes(P(sigu)) && sig[k + 2] && sig[k + 2].v === '(') {
          const cierra = sig[cierre(sig, k + 2)];
          const todos = P(sigu) === 'ALL';
          if (t.v === '=' && !todos) { cambiar(t.i, t.f, 'IN'); quitar(sigu); }
          else if ((t.v === '<>' || t.v === '!=') && todos) { cambiar(t.i, t.f, 'NOT IN'); quitar(sigu); }
          else {
            // x > ANY (sub) ≡ x > (SELECT MIN(v) FROM sub) · x > ALL (sub) ≡ x > (SELECT MAX(v) …)
            const mayor = t.v[0] === '>';
            const agregado = mayor === todos ? 'MAX' : 'MIN';
            cambiar(sigu.i, sigu.f, '(WITH __mdb_s(v) AS ');
            cambiar(cierra.f, cierra.f, ` SELECT ${agregado}(v) FROM __mdb_s)`);
          }
          k++;
          continue;
        }
        continue;
      }
      if (t.tipo !== 'w') continue;
      const llamada = sigu && sigu.v === '(';
      // Funciones de SQLite que MariaDB no tiene.
      if (llamada && !interno && Object.prototype.hasOwnProperty.call(SOLO_SQLITE, W)) {
        throw errorMDB(`FUNCTION moonix.${t.v} does not exist`, { clave: 'funcion', funcion: W, pos: t.i, equivalente: SOLO_SQLITE[W] });
      }
      if (llamada && !interno && (W === 'DATE' || W === 'TIME')) {
        // DATE(x) existe en las dos, pero DATE(x, '+1 day') solo en SQLite.
        const cierra = cierre(sig, k + 1);
        const comas = sig.slice(k + 2, cierra).filter((x, j, arr) => x.v === ',' && profundidad(arr, j) === 0).length;
        if (comas) throw errorMDB(`Incorrect parameter count in the call to native function '${t.v}'`, { clave: 'parametros', funcion: W, pos: t.i });
      }
      if (llamada && RENOMBRAR[W]) { cambiar(t.i, t.f, RENOMBRAR[W]); continue; }
      if (W === 'AUTOINCREMENT' && !interno) throw errorSintaxis(t, 'autoincrement');
      if (W === 'GLOB' && !interno) throw errorSintaxis(t, 'glob');
      if (W === 'FULL' && !interno && ['JOIN', 'OUTER'].includes(P(sigu))) throw errorSintaxis(t, 'full-join');
      if (W === 'ON' && P(sigu) === 'CONFLICT' && !interno) throw errorSintaxis(t, 'on-conflict');
      if (W === 'ON' && P(sigu) === 'DUPLICATE' && P(sig[k + 2]) === 'KEY' && P(sig[k + 3]) === 'UPDATE') {
        cambiar(t.i, sig[k + 3].f, 'ON CONFLICT DO UPDATE SET');
        k += 3;
        continue;
      }
      if ((W === 'VALUES' || W === 'VALUE') && llamada && sig.slice(0, k).some((x) => P(x) === 'DUPLICATE')) {
        const col = sig[k + 2];
        const cierra = sig[k + 3];
        if (col && cierra && cierra.v === ')') { cambiar(t.i, cierra.f, `excluded.${col.v}`); k += 3; continue; }
      }
      if (W === 'NULLS' && ['FIRST', 'LAST'].includes(P(sigu)) && !interno) throw errorSintaxis(t, 'nulls');
      if (W === 'RLIKE') { cambiar(t.i, t.f, 'REGEXP'); continue; }
      // OFFSET 2 ROWS FETCH FIRST 3 ROWS ONLY (estándar, MariaDB 10.6+) → LIMIT 3 OFFSET 2
      if (W === 'OFFSET' && sigu && ['ROW', 'ROWS'].includes(P(sig[k + 2]))) {
        const fetch = sig.slice(k + 3).find((x) => P(x) === 'FETCH');
        if (fetch) {
          cambiar(t.i, sig[k + 2].f, '');
          const solo = sig.slice(sig.indexOf(fetch)).find((x) => P(x) === 'ONLY');
          if (solo) cambiar(solo.f, solo.f, ` OFFSET ${sigu.v}`);
        } else quitar(sig[k + 2]);
        k += 2;
        continue;
      }
      if (W === 'FETCH' && ['FIRST', 'NEXT'].includes(P(sigu))) {
        const n = sig[k + 2];
        const filas = ['ROW', 'ROWS'].includes(P(n)) ? null : n;
        const solo = sig.slice(k + 1).find((x) => P(x) === 'ONLY');
        if (solo) {
          cambiar(t.i, solo.f, `LIMIT ${filas ? filas.v : 1}`);
          k = sig.indexOf(solo);
          continue;
        }
      }
      if (W === 'DIV' && !llamada) { cambiar(t.i, t.f, '/'); continue; }
      if (W === 'MOD' && !llamada) { cambiar(t.i, t.f, '%'); continue; }
      if (W === 'XOR') { cambiar(t.i, t.f, '<>'); continue; }
      if (t.v[0] === '@' && t.v.length > 1 && t.v[1] !== '@') { cambiar(t.i, t.f, `__mdb_var(${literalSQL(t.v.slice(1).toLowerCase())})`); continue; }
      if (!enCreate && !llamada && (W === 'CURRENT_DATE' || W === 'CURRENT_TIMESTAMP' || W === 'CURRENT_TIME' || W === 'LOCALTIME' || W === 'LOCALTIMESTAMP')) {
        cambiar(t.i, t.f, { CURRENT_DATE: 'curdate()', CURRENT_TIME: 'curtime()' }[W] || 'now()');
        continue;
      }
      // DATE_ADD(fecha, INTERVAL 7 DAY) → date_add(fecha, 7, 'DAY')
      if (W === 'INTERVAL' && !llamada) {
        if (!['DATE_ADD', 'DATE_SUB', 'ADDDATE', 'SUBDATE'].includes(funcion)) throw errorMDB('INTERVAL fuera de DATE_ADD', { clave: 'intervalo', pos: t.i });
        quitar(t);
        let j = k + 1;
        let prof = 0;
        for (; j < sig.length; j++) {
          if (sig[j].v === '(') prof++;
          else if (sig[j].v === ')') { if (prof === 0) break; prof--; }
          if (prof === 0 && sig[j].tipo === 'w' && UNIDADES.has(P(sig[j])) && j > k + 1) break;
        }
        const u = sig[j];
        if (!u || !UNIDADES.has(P(u))) throw errorSintaxis(t, 'intervalo');
        cambiar(u.i, u.f, `, '${P(u)}'`);
        continue;
      }
      // EXTRACT(YEAR FROM fecha) · TIMESTAMPDIFF(MONTH, a, b): la unidad va como texto.
      if (UNIDADES.has(W) && !llamada && ['EXTRACT', 'TIMESTAMPDIFF', 'TIMESTAMPADD'].includes(funcion) && prev && prev.v === '(') {
        cambiar(t.i, t.f, `'${W}'`);
        if (funcion === 'EXTRACT' && P(sigu) === 'FROM') { cambiar(sigu.i, sigu.f, ','); k++; }
        continue;
      }
      if (W === 'IN' && funcion === 'POSITION') { cambiar(t.i, t.f, ','); continue; }
      if (W === 'POSITION' && llamada) { cambiar(t.i, t.f, 'locate'); pila.push('POSITION'); k++; continue; }
      // GROUP_CONCAT(DISTINCT x ORDER BY y SEPARATOR ', ')
      if (W === 'SEPARATOR' && funcion === 'GROUP_CONCAT') { cambiar(t.i, t.f, ','); continue; }
      if (W === 'GROUP_CONCAT' && llamada) {
        const cierra = cierre(sig, k + 1);
        const dentro = sig.slice(k + 2, cierra);
        const nivel0 = (x) => profundidad(dentro, dentro.indexOf(x)) === 0;
        const sep = dentro.find((x) => P(x) === 'SEPARATOR' && nivel0(x));
        if (sep && P(dentro[0]) === 'DISTINCT') {
          cambiar(t.i, t.f, '__mdb_gc_distinto');
          quitar(dentro[0]);
        }
        const orden = dentro.find((x) => P(x) === 'ORDER' && nivel0(x));
        // MariaDB: GROUP_CONCAT(a, ' ', b) une a, ' ' y b en cada fila (la coma NO es el separador).
        const finExpr = [orden, sep].filter(Boolean).sort((a, b) => a.i - b.i)[0] || sig[cierra];
        const coma = dentro.find((x) => x.v === ',' && nivel0(x) && x.i < finExpr.i);
        if (coma) {
          const primero = P(dentro[0]) === 'DISTINCT' ? dentro[1] : dentro[0];
          cambiar(primero.i, primero.i, 'concat(');
          cambiar(finExpr.i, finExpr.i, ') ');
        }
        if (sep && orden && orden.i < sep.i) {
          // SQLite: group_concat(x, sep ORDER BY y) — el separador va antes del ORDER BY.
          const lit = dentro[dentro.indexOf(sep) + 1];
          cambiar(orden.i, orden.i, `, ${lit.tipo === 'str' || lit.tipo === 'dstr' ? literal(lit.v) : lit.v} `);
          quitar(sep);
          quitar(lit);
          // Que el bucle no vuelva a tocar el separador.
          sig[sig.indexOf(sep)] = { ...sep, v: '', tipo: 'ws' };
          sig[sig.indexOf(lit)] = { ...lit, v: '', tipo: 'ws' };
        }
        continue;
      }
      // CAST(x AS SIGNED) · CAST(x AS DECIMAL(10,2)) · CAST(x AS CHAR)
      if (funcion === 'CAST' && prev && P(prev) === 'AS') {
        if (W === 'SIGNED' || W === 'UNSIGNED') {
          const n = P(sigu) === 'INTEGER' || P(sigu) === 'INT' ? sigu : null;
          cambiar(t.i, (n || t).f, 'INTEGER');
          if (n) k++;
        } else if (DECIMALES.has(W) && W !== 'REAL') {
          const fin = sigu && sigu.v === '(' ? sig[cierre(sig, k + 1)] : t;
          const esc = sigu && sigu.v === '(' ? sig.slice(k + 2, cierre(sig, k + 1)).filter((x) => x.tipo === 'num').map((x) => Number(x.v)) : [];
          cambiar(t.i, fin.f, 'REAL');
          if (esc.length === 2) ctx.redondear = (ctx.redondear || 0) + 1; // (informativo)
          k = sig.indexOf(fin);
        } else if (W === 'CHAR' || W === 'NCHAR' || W === 'VARCHAR') {
          const fin = sigu && sigu.v === '(' ? sig[cierre(sig, k + 1)] : t;
          cambiar(t.i, fin.f, 'TEXT');
          k = sig.indexOf(fin);
        }
        continue;
      }
    }
  }
  /** Profundidad de paréntesis de arr[j] dentro de arr. */
  function profundidad(arr, j) {
    let p = 0;
    for (let k = 0; k < j; k++) { if (arr[k].v === '(') p++; else if (arr[k].v === ')') p--; }
    return p;
  }

  // ---------- CREATE TABLE ----------
  /** Divide las fichas de dentro de un paréntesis en elementos separados por comas de primer nivel. */
  function elementos(sig, abre, cierra) {
    const out = [];
    let actual = [];
    let prof = 0;
    for (let k = abre + 1; k < cierra; k++) {
      const t = sig[k];
      if (t.v === '(') prof++;
      if (t.v === ')') prof--;
      if (t.v === ',' && prof === 0) { out.push({ fichas: actual, coma: t }); actual = []; continue; }
      actual.push(t);
    }
    out.push({ fichas: actual, coma: null });
    return out;
  }

  /**
   * Traduce la definición de una columna (como fichas). Devuelve las restricciones extra que
   * hay que añadir al final (CHECK con nombre: así el error se puede explicar como en MariaDB).
   */
  function columna(f, ctx) {
    const { cambiar, quitar } = ctx;
    if (!f.length) return;
    const nombre = f[0];
    const col = nombre.v;
    const limpio = nombre.tipo === 'id' ? col.slice(1, -1) : col;
    const tipo = f[1];
    const T = P(tipo);
    let k = 2;
    let args = [];
    let finTipo = tipo;
    if (f[2] && f[2].v === '(') {
      const c = f.findIndex((x, j) => j > 2 && x.v === ')');
      args = f.slice(3, c);
      finTipo = f[c];
      k = c + 1;
    }
    const resto = f.slice(k);
    const R = resto.map(P);
    const extra = [];
    const regla = (clase, cond) => extra.push(` CONSTRAINT "mdb_${clase}_${limpio}" CHECK (${cond})`);
    const sinSigno = R.includes('UNSIGNED');
    if (sinSigno) quitar(resto[R.indexOf('UNSIGNED')]);
    if (R.includes('ZEROFILL')) quitar(resto[R.indexOf('ZEROFILL')]);
    // CHARACTER SET x / CHARSET x / COMMENT 'x' / ON UPDATE CURRENT_TIMESTAMP: fuera.
    resto.forEach((t, j) => {
      if ((R[j] === 'CHARACTER' && R[j + 1] === 'SET') || R[j] === 'CHARSET') { quitar(t); if (R[j] === 'CHARACTER') { quitar(resto[j + 1]); quitar(resto[j + 2]); } else quitar(resto[j + 1]); }
      if (R[j] === 'COMMENT') { quitar(t); quitar(resto[j + 1]); }
      if (R[j] === 'ON' && R[j + 1] === 'UPDATE') { quitar(t); quitar(resto[j + 1]); quitar(resto[j + 2]); if (resto[j + 3] && resto[j + 3].v === '(') { quitar(resto[j + 3]); quitar(resto[j + 4]); } }
      if (R[j] === 'COLLATE' && resto[j + 1]) cambiar(resto[j + 1].i, resto[j + 1].f, /_bin$/i.test(resto[j + 1].v) ? 'BINARY' : 'NOCASE');
    });
    // AUTO_INCREMENT → INTEGER PRIMARY KEY AUTOINCREMENT (SQLite exige ese orden y ese tipo).
    const auto = R.indexOf('AUTO_INCREMENT');
    if (['TEXT', 'TINYTEXT', 'MEDIUMTEXT', 'LONGTEXT', 'BLOB'].includes(T) && (R.includes('PRIMARY') || R.includes('UNIQUE'))) {
      throw errorMDB(`BLOB/TEXT column '${limpio}' used in key specification without a key length`, { clave: 'text-clave', columna: limpio, pos: tipo.i });
    }
    if (auto >= 0 && !R.includes('PRIMARY') && !R.includes('UNIQUE') && !R.includes('KEY') && !(ctx.pkTabla && ctx.pkTabla.has(limpio.toLowerCase()))) {
      throw errorMDB('Incorrect table definition; there can be only one auto column and it must be defined as a key', { clave: 'auto-clave', columna: limpio, pos: resto[auto].i });
    }
    if (auto >= 0) {
      if (!(T in ENTEROS)) throw errorMDB(`Incorrect column specifier for column '${limpio}'`, { clave: 'auto-tipo', pos: resto[auto].i });
      cambiar(tipo.i, finTipo.f, 'INTEGER');
      quitar(resto[auto]);
      const pk = R.indexOf('KEY', R.indexOf('PRIMARY'));
      if (R.indexOf('PRIMARY') >= 0 && pk >= 0) cambiar(resto[pk].i, resto[pk].f, 'KEY AUTOINCREMENT');
      return extra.join('');
    }
    // En MariaDB, una clave primaria nunca es NULL (SQLite lo permitiría si no es INTEGER).
    const esNoNulo = R.some((x, j) => x === 'NOT' && R[j + 1] === 'NULL');
    if (!esNoNulo && (R.includes('PRIMARY') || (ctx.pkTabla && ctx.pkTabla.has(limpio.toLowerCase())))) extra.push(' NOT NULL');
    if (T === 'ENUM' || T === 'SET') {
      const valores = args.filter((x) => x.tipo === 'str' || x.tipo === 'dstr').map((x) => literal(x.v));
      cambiar(tipo.i, finTipo.f, 'TEXT');
      if (!R.includes('COLLATE')) extra.push(' COLLATE NOCASE');
      regla('enum', `${col} IN (${valores.join(', ')})`);
      return extra.join('');
    }
    if (TEXTOS.has(T)) {
      if ((T === 'VARCHAR' || T === 'NVARCHAR') && !args.length) throw errorSintaxis(f[f.length - 1] || tipo, 'varchar');
      if (!R.includes('COLLATE')) extra.push(' COLLATE NOCASE');
      const n = args.find((x) => x.tipo === 'num');
      if (n) regla('largo', `length(${col}) <= ${Number(n.v)}`);
    } else if (T in ENTEROS) {
      regla('entero', `typeof(${col}) IN ('integer', 'null')`);
      const r = ENTEROS[T];
      if (r) regla('rango', sinSigno ? `${col} BETWEEN 0 AND ${r[2]}` : `${col} BETWEEN ${r[0]} AND ${r[1]}`);
      else if (sinSigno) regla('rango', `${col} >= 0`);
    } else if (DECIMALES.has(T)) {
      regla('numero', `typeof(${col}) IN ('integer', 'real', 'null')`);
      const nums = args.filter((x) => x.tipo === 'num').map((x) => Number(x.v));
      if ((T === 'DECIMAL' || T === 'DEC' || T === 'NUMERIC' || T === 'FIXED') && nums.length) {
        const [pr, es = 0] = nums;
        regla('rango', `abs(${col}) < ${10 ** (pr - es)}${sinSigno ? ` AND ${col} >= 0` : ''}`);
      } else if (sinSigno) regla('rango', `${col} >= 0`);
    } else if (T === 'DATE') {
      regla('fecha', `${col} IS NULL OR date(${col}) = ${col}`);
    } else if (T === 'DATETIME' || T === 'TIMESTAMP') {
      regla('fecha', `${col} IS NULL OR datetime(${col}) IS NOT NULL`);
    } else if (T === 'TIME') {
      regla('hora', `${col} IS NULL OR time(${col}) IS NOT NULL`);
    } else if (T === 'YEAR') {
      regla('rango', `${col} IS NULL OR ${col} BETWEEN 1901 AND 2155`);
    }
    return extra.join('');
  }

  function crearTabla(sig, ctx) {
    const { cambiar, quitar, interno } = ctx;
    const abre = sig.findIndex((t) => t.v === '(');
    const antesAs = sig.findIndex((t) => P(t) === 'AS' || P(t) === 'SELECT' || P(t) === 'LIKE');
    if (abre < 0 || (antesAs >= 0 && antesAs < abre)) { tokens(sig, ctx); return null; }
    const cierra = cierre(sig, abre);
    // Columnas de PRIMARY KEY (a, b): en MariaDB son NOT NULL.
    ctx.pkTabla = new Set();
    for (const el of elementos(sig, abre, cierra)) {
      const f = el.fichas.filter(significativa);
      const p = f.findIndex((t) => P(t) === 'PRIMARY');
      if (p >= 0 && P(f[0]) !== 'PRIMARY' && P(f[0]) !== 'CONSTRAINT') continue;
      if (p >= 0) f.slice(p).filter((t) => t.tipo === 'w' || t.tipo === 'id').forEach((t) => ctx.pkTabla.add((t.tipo === 'id' ? t.v.slice(1, -1) : t.v).toLowerCase()));
    }
    for (const el of elementos(sig, abre, cierra)) {
      const f = el.fichas.filter(significativa);
      if (!f.length) continue;
      const W = P(f[0]);
      if (W === 'KEY' || W === 'INDEX' || W === 'FULLTEXT' || W === 'SPATIAL') {
        // Los índices de MariaDB dentro del CREATE TABLE: SQLite no los admite ahí (se omiten).
        el.fichas.forEach(quitar);
        if (el.coma) quitar(el.coma);
        else {
          // Último elemento: quitar la coma anterior.
          const previo = sig.slice(abre, sig.indexOf(f[0])).reverse().find((t) => t.v === ',');
          if (previo) quitar(previo);
        }
        continue;
      }
      if (W === 'UNIQUE' && (P(f[1]) === 'KEY' || P(f[1]) === 'INDEX')) {
        quitar(f[1]);
        if (f[2] && f[2].v !== '(') quitar(f[2]);
      } else if (W === 'PRIMARY' || W === 'FOREIGN' || W === 'UNIQUE' || W === 'CHECK' || W === 'CONSTRAINT') {
        // ok tal cual (CONSTRAINT nombre UNIQUE KEY (…) también)
        const u = f.findIndex((t) => P(t) === 'UNIQUE');
        if (u >= 0 && (P(f[u + 1]) === 'KEY' || P(f[u + 1]) === 'INDEX')) quitar(f[u + 1]);
      } else {
        const extra = columna(f, ctx);
        if (extra) cambiar(f[f.length - 1].f, f[f.length - 1].f, extra);
      }
      tokens(f, ctx);
    }
    // Opciones de tabla de MariaDB (ENGINE=InnoDB, DEFAULT CHARSET…): fuera. STRICT es de SQLite.
    const opciones = sig.slice(cierra + 1).filter((t) => t.v !== ';');
    if (opciones.some((t) => ['STRICT', 'WITHOUT'].includes(P(t))) && !interno) throw errorSintaxis(opciones.find((t) => ['STRICT', 'WITHOUT'].includes(P(t))), 'strict');
    if (opciones.length && !interno) cambiar(opciones[0].i, opciones[opciones.length - 1].f, '');
    tokens(sig.slice(0, abre + 1), ctx);
    return null;
  }

  // ---------- ALTER TABLE ----------
  function alterar(sig, codigo, ctx) {
    const nombre = sig[2];
    const tabla = nombre ? (nombre.tipo === 'id' ? nombre.v.slice(1, -1) : nombre.v) : '';
    const fin = sig[sig.length - 1].v === ';' ? sig.length - 1 : sig.length;
    const partes = elementos([{ v: '(' }, ...sig.slice(3, fin), { v: ')' }], 0, fin - 3 + 1).map((e) => e.fichas.filter(significativa)).filter((x) => x.length);
    // Un solo ADD [COLUMN] col tipo, DROP [COLUMN] col, RENAME …: SQLite lo hace (con la columna traducida).
    if (partes.length === 1) {
      const f = partes[0];
      const W = P(f[0]);
      const W2 = P(f[1]);
      // (con FIRST / AFTER hay que reconstruir la tabla: SQLite siempre añade al final)
      if (W === 'ADD' && !['PRIMARY', 'FOREIGN', 'UNIQUE', 'INDEX', 'KEY', 'CONSTRAINT', 'CHECK', 'FULLTEXT'].includes(W2) && f[1] && f[1].v !== '(' && !f.some((t) => ['FIRST', 'AFTER'].includes(P(t)))) {
        const col = W2 === 'COLUMN' ? f.slice(2) : f.slice(1);
        // FIRST / AFTER col: SQLite siempre añade al final.
        const pos = col.findIndex((t) => ['FIRST', 'AFTER'].includes(P(t)));
        const def = col;
        ctx.pkTabla = null;
        const extra = columna(def, ctx);
        // MariaDB: una columna NOT NULL nueva sin DEFAULT da a las filas que ya hay el valor
        // implícito de su tipo (0, ''); SQLite daría error.
        const R = def.map(P);
        const T = R[1];
        let implicito = '';
        if (R.some((x, j) => x === 'NOT' && R[j + 1] === 'NULL') && !R.includes('DEFAULT') && !R.includes('AUTO_INCREMENT')) {
          if (T in ENTEROS || DECIMALES.has(T)) implicito = ' DEFAULT 0';
          else if (TEXTOS.has(T) || T === 'ENUM') implicito = " DEFAULT ''";
        }
        if (extra || implicito) ctx.cambiar(def[def.length - 1].f, def[def.length - 1].f, implicito + (extra || ''));
        tokens(def, ctx);
        return null;
      }
      if ((W === 'DROP' && W2 !== 'PRIMARY' && W2 !== 'FOREIGN' && W2 !== 'INDEX' && W2 !== 'KEY' && W2 !== 'CONSTRAINT') || (W === 'RENAME' && W2 !== 'INDEX' && W2 !== 'KEY')) return null;
    }
    // El resto (MODIFY, CHANGE, ADD PRIMARY KEY, varias a la vez…) se hace reconstruyendo la tabla.
    const ops = partes.map((f) => {
      const ini = f[0].i;
      const finP = f[f.length - 1].f;
      const trozo = codigo.slice(ini, finP);
      return { texto: trozo };
    });
    return { especial: { orden: 'ALTER', tabla, ops } };
  }

  // ---------- Funciones de MariaDB ----------
  const DIAS = { en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], es: ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'] };
  const MESES = { en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'] };
  const dos = (n) => String(n).padStart(2, '0');

  /** Texto o número → { y, m, d, h, i, s, hora } (null si no es una fecha válida). */
  function leer(v) {
    if (v == null) return null;
    const s = String(v).trim();
    let m = /^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}):(\d{1,2})(?::(\d{1,2})(?:\.\d+)?)?)?$/.exec(s);
    if (!m) {
      const n = /^(\d{4})(\d{2})(\d{2})(?:(\d{2})(\d{2})(\d{2}))?$/.exec(s);
      if (n) m = n;
    }
    if (!m) return null;
    const f = { y: +m[1], m: +m[2], d: +m[3], h: +(m[4] || 0), i: +(m[5] || 0), s: +(m[6] || 0), hora: m[4] != null };
    if (f.m < 1 || f.m > 12 || f.d < 1 || f.d > diasMes(f.y, f.m) || f.h > 23 || f.i > 59 || f.s > 59) return null;
    return f;
  }
  const diasMes = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate();
  const aFecha = (f) => `${String(f.y).padStart(4, '0')}-${dos(f.m)}-${dos(f.d)}`;
  const aFechaHora = (f) => `${aFecha(f)} ${dos(f.h)}:${dos(f.i)}:${dos(f.s)}`;
  const dia = (f) => Math.floor(Date.UTC(f.y, f.m - 1, f.d) / 86400000); // días desde 1970
  const segundos = (f) => Date.UTC(f.y, f.m - 1, f.d, f.h, f.i, f.s) / 1000;
  const desdeMs = (ms, hora) => { const d = new Date(ms); return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), h: d.getUTCHours(), i: d.getUTCMinutes(), s: d.getUTCSeconds(), hora }; };
  function ahora() { const d = new Date(); return { y: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate(), h: d.getHours(), i: d.getMinutes(), s: d.getSeconds(), hora: true }; }

  function sumar(f, n, unidad) {
    n = Number(n);
    if (!Number.isFinite(n)) return null;
    const U = String(unidad).toUpperCase();
    if (U === 'MONTH' || U === 'QUARTER' || U === 'YEAR') {
      const meses = n * (U === 'MONTH' ? 1 : U === 'QUARTER' ? 3 : 12);
      const total = f.y * 12 + (f.m - 1) + Math.trunc(meses);
      const y = Math.floor(total / 12);
      const m = (total % 12) + 1;
      return { ...f, y, m, d: Math.min(f.d, diasMes(y, m)) };
    }
    const seg = { SECOND: 1, MINUTE: 60, HOUR: 3600, DAY: 86400, WEEK: 604800, MICROSECOND: 1e-6 }[U];
    if (!seg) return null;
    const r = desdeMs((segundos(f) + n * seg) * 1000, f.hora || !['DAY', 'WEEK'].includes(U));
    return r;
  }
  const salidaFecha = (f) => (f ? (f.hora ? aFechaHora(f) : aFecha(f)) : null);

  function formatear(v, formato, idioma) {
    const f = leer(v);
    if (!f || formato == null) return null;
    const dsem = new Date(Date.UTC(f.y, f.m - 1, f.d)).getUTCDay();
    const h12 = f.h % 12 || 12;
    const sufijo = (n) => (n % 100 >= 11 && n % 100 <= 13 ? 'th' : { 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] || 'th');
    const diaAnio = dia(f) - dia({ y: f.y, m: 1, d: 1 }) + 1;
    return String(formato).replace(/%(.)/g, (_, c) => ({
      Y: String(f.y), y: dos(f.y % 100), m: dos(f.m), c: String(f.m), d: dos(f.d), e: String(f.d),
      H: dos(f.h), k: String(f.h), h: dos(h12), I: dos(h12), l: String(h12), i: dos(f.i), s: dos(f.s), S: dos(f.s),
      p: f.h < 12 ? 'AM' : 'PM', M: MESES[idioma][f.m - 1], b: MESES[idioma][f.m - 1].slice(0, 3), W: DIAS[idioma][dsem], a: DIAS[idioma][dsem].slice(0, 3),
      j: String(diaAnio).padStart(3, '0'), w: String(dsem), T: `${dos(f.h)}:${dos(f.i)}:${dos(f.s)}`, r: `${dos(h12)}:${dos(f.i)}:${dos(f.s)} ${f.h < 12 ? 'AM' : 'PM'}`,
      D: `${f.d}${sufijo(f.d)}`, f: '000000', '%': '%',
    }[c] ?? c));
  }

  function leerConFormato(s, formato) {
    if (s == null || formato == null) return null;
    const partes = { y: 1, m: 1, d: 1, h: 0, i: 0, s: 0 };
    let hora = false;
    let re = '';
    const campos = [];
    for (let k = 0; k < formato.length; k++) {
      const c = formato[k];
      if (c !== '%') { re += c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); continue; }
      const e = formato[++k];
      const mapa = { Y: ['y', '(\\d{4})'], y: ['y2', '(\\d{2})'], m: ['m', '(\\d{1,2})'], c: ['m', '(\\d{1,2})'], d: ['d', '(\\d{1,2})'], e: ['d', '(\\d{1,2})'], H: ['h', '(\\d{1,2})'], k: ['h', '(\\d{1,2})'], i: ['i', '(\\d{1,2})'], s: ['s', '(\\d{1,2})'], S: ['s', '(\\d{1,2})'], M: ['M', '(\\p{L}+)'], b: ['b', '(\\p{L}+)'] }[e];
      if (!mapa) { re += e === '%' ? '%' : '.*?'; continue; }
      campos.push(mapa[0]);
      re += mapa[1];
      if ('hHkisS'.includes(e)) hora = true;
    }
    const m = new RegExp(`^${re}`, 'iu').exec(String(s).trim());
    if (!m) return null;
    campos.forEach((c, j) => {
      const v = m[j + 1];
      if (c === 'y2') partes.y = 2000 + Number(v) - (Number(v) >= 70 ? 100 : 0);
      else if (c === 'M' || c === 'b') {
        const x = v.toLowerCase();
        const k = [...MESES.en, ...MESES.es].findIndex((n) => n.toLowerCase() === x || n.toLowerCase().slice(0, 3) === x);
        partes.m = (k % 12) + 1;
      } else partes[c] = Number(v);
    });
    const f = { ...partes, hora };
    if (f.m < 1 || f.m > 12 || f.d < 1 || f.d > diasMes(f.y, f.m)) return null;
    return salidaFecha(f);
  }

  function nuevaBase(SQL) {
    const db = new SQL.Database();
    const estado = { idioma: 'en', variables: new Map() };
    db.__mdb = estado;
    const reg = (nombre, fn, aridades) => {
      for (const n of aridades || [fn.length]) {
        const f = (...a) => fn(...a);
        Object.defineProperty(f, 'length', { value: n });
        db.create_function(nombre, f);
      }
    };
    const conFecha = (fn) => (v, ...r) => { const f = leer(v); return f ? fn(f, ...r) : null; };
    // Fechas
    reg('now', () => aFechaHora(ahora()), [0, 1]);
    reg('sysdate', () => aFechaHora(ahora()), [0]);
    reg('curdate', () => aFecha(ahora()), [0]);
    reg('curtime', () => { const f = ahora(); return `${dos(f.h)}:${dos(f.i)}:${dos(f.s)}`; }, [0, 1]);
    reg('utc_date', () => new Date().toISOString().slice(0, 10), [0]);
    reg('year', conFecha((f) => f.y));
    reg('month', conFecha((f) => f.m));
    reg('day', conFecha((f) => f.d));
    reg('dayofmonth', conFecha((f) => f.d));
    reg('hour', (v) => { const f = leer(v); if (f) return f.h; const m = /^(\d+):/.exec(String(v ?? '')); return m ? +m[1] : null; });
    reg('minute', (v) => { const f = leer(v); if (f) return f.i; const m = /^\d+:(\d+)/.exec(String(v ?? '')); return m ? +m[1] : null; });
    reg('second', (v) => { const f = leer(v); if (f) return f.s; const m = /^\d+:\d+:(\d+)/.exec(String(v ?? '')); return m ? +m[1] : null; });
    reg('quarter', conFecha((f) => Math.ceil(f.m / 3)));
    reg('dayofweek', conFecha((f) => new Date(Date.UTC(f.y, f.m - 1, f.d)).getUTCDay() + 1));
    reg('weekday', conFecha((f) => (new Date(Date.UTC(f.y, f.m - 1, f.d)).getUTCDay() + 6) % 7));
    reg('dayofyear', conFecha((f) => dia(f) - dia({ y: f.y, m: 1, d: 1 }) + 1));
    reg('week', conFecha((f) => { const ene1 = new Date(Date.UTC(f.y, 0, 1)).getUTCDay(); const primerDomingo = (7 - ene1) % 7; const d = dia(f) - dia({ y: f.y, m: 1, d: 1 }); return d < primerDomingo ? 0 : Math.floor((d - primerDomingo) / 7) + 1; }), [1, 2]);
    reg('dayname', conFecha((f) => DIAS[estado.idioma][new Date(Date.UTC(f.y, f.m - 1, f.d)).getUTCDay()]));
    reg('monthname', conFecha((f) => MESES[estado.idioma][f.m - 1]));
    reg('last_day', conFecha((f) => aFecha({ ...f, d: diasMes(f.y, f.m) })));
    reg('to_days', conFecha((f) => dia(f) + 719528));
    reg('unix_timestamp', (v) => { if (v === undefined) return Math.floor(Date.now() / 1000); const f = leer(v); return f ? segundos(f) : null; }, [0, 1]);
    reg('datediff', (a, b) => { const x = leer(a); const y = leer(b); return x && y ? dia(x) - dia(y) : null; });
    reg('timestampdiff', (u, a, b) => {
      const x = leer(a); const y = leer(b);
      if (!x || !y) return null;
      const U = String(u).toUpperCase();
      if (['MONTH', 'QUARTER', 'YEAR'].includes(U)) {
        let meses = (y.y - x.y) * 12 + (y.m - x.m);
        const resto = (f) => ((f.d * 24 + f.h) * 60 + f.i) * 60 + f.s;
        if (meses > 0 && resto(y) < resto(x)) meses--;
        if (meses < 0 && resto(y) > resto(x)) meses++;
        return Math.trunc(meses / (U === 'MONTH' ? 1 : U === 'QUARTER' ? 3 : 12));
      }
      const seg = { SECOND: 1, MINUTE: 60, HOUR: 3600, DAY: 86400, WEEK: 604800 }[U];
      return seg ? Math.trunc((segundos(y) - segundos(x)) / seg) : null;
    });
    reg('timestampadd', (u, n, v) => { const f = leer(v); return f ? salidaFecha(sumar(f, n, u)) : null; });
    reg('date_add', (v, n, u) => { const f = leer(v); return f ? salidaFecha(sumar(f, n, u)) : null; });
    reg('date_sub', (v, n, u) => { const f = leer(v); return f ? salidaFecha(sumar(f, -n, u)) : null; });
    reg('adddate', (v, n, u = 'DAY') => { const f = leer(v); return f ? salidaFecha(sumar(f, n, u)) : null; }, [2, 3]);
    reg('subdate', (v, n, u = 'DAY') => { const f = leer(v); return f ? salidaFecha(sumar(f, -n, u)) : null; }, [2, 3]);
    reg('extract', (u, v) => {
      const f = leer(v);
      if (!f) return null;
      return { YEAR: f.y, MONTH: f.m, DAY: f.d, HOUR: f.h, MINUTE: f.i, SECOND: f.s, QUARTER: Math.ceil(f.m / 3), WEEK: null }[String(u).toUpperCase()] ?? null;
    });
    reg('date_format', (v, fmt) => formatear(v, fmt, estado.idioma));
    reg('str_to_date', (s, fmt) => leerConFormato(s, fmt));
    reg('timestamp', (v) => { const f = leer(v); return f ? aFechaHora(f) : null; });
    // Textos
    reg('left', (s, n) => (s == null || n == null ? null : [...String(s)].slice(0, Math.max(0, n)).join('')));
    reg('right', (s, n) => (s == null || n == null ? null : n <= 0 ? '' : [...String(s)].slice(-n).join('')));
    // En MariaDB, LENGTH cuenta bytes (en UTF-8 la «é» ocupa 2) y CHAR_LENGTH cuenta letras.
    reg('__mdb_octetos', (s) => (s == null ? null : new TextEncoder().encode(String(s)).length));
    // UPPER/LOWER de SQLite solo cambian la A-Z; MariaDB cambia también las letras con tilde y la ñ.
    // MariaDB: CONCAT con un NULL da NULL (SQLite se los salta). CONCAT_WS sí se los salta en los dos.
    reg('concat', (...a) => (a.some((x) => x == null) ? null : a.map((x) => String(x)).join('')), [-1]);
    reg('upper', (s) => (s == null ? null : String(s).toUpperCase()));
    reg('lower', (s) => (s == null ? null : String(s).toLowerCase()));
    reg('char_length', (s) => (s == null ? null : [...String(s)].length));
    reg('character_length', (s) => (s == null ? null : [...String(s)].length));
    reg('lcase', (s) => (s == null ? null : String(s).toLowerCase()));
    reg('ucase', (s) => (s == null ? null : String(s).toUpperCase()));
    reg('locate', (sub, s, pos = 1) => (sub == null || s == null ? null : String(s).toLowerCase().indexOf(String(sub).toLowerCase(), Math.max(0, pos - 1)) + 1), [2, 3]);
    reg('lpad', (s, n, r) => { if (s == null || n == null || r == null) return null; s = String(s); if (s.length >= n) return s.slice(0, n); return r === '' ? null : String(r).repeat(n).slice(0, n - s.length) + s; });
    reg('rpad', (s, n, r) => { if (s == null || n == null || r == null) return null; s = String(s); if (s.length >= n) return s.slice(0, n); return r === '' ? null : s + String(r).repeat(n).slice(0, n - s.length); });
    reg('repeat', (s, n) => (s == null || n == null ? null : String(s).repeat(Math.max(0, n))));
    reg('reverse', (s) => (s == null ? null : [...String(s)].reverse().join('')));
    reg('space', (n) => (n == null ? null : ' '.repeat(Math.max(0, n))));
    reg('strcmp', (a, b) => (a == null || b == null ? null : Math.sign(String(a).toLowerCase().localeCompare(String(b).toLowerCase()))));
    reg('ascii', (s) => (s == null ? null : s === '' ? 0 : String(s).charCodeAt(0)));
    reg('substring_index', (s, sep, n) => {
      if (s == null || sep == null || n == null) return null;
      const p = String(s).split(String(sep));
      return n >= 0 ? p.slice(0, n).join(sep) : p.slice(n).join(sep);
    });
    reg('format', (x, d) => (x == null ? null : Number(x).toLocaleString('en-US', { minimumFractionDigits: Math.max(0, d), maximumFractionDigits: Math.max(0, d) })), [2]);
    // x REGEXP 'patrón' (SQLite llama a regexp(patrón, x)); sin distinguir mayúsculas, como la collation _ci.
    reg('regexp', (re, s) => { if (re == null || s == null) return null; try { return new RegExp(re, 'iu').test(String(s)) ? 1 : 0; } catch { throw new Error(`Got error 'invalid regular expression' from regexp`); } });
    // Números
    reg('truncate', (x, d) => (x == null || d == null ? null : Math.trunc(x * 10 ** d) / 10 ** d));
    reg('rand', (semilla) => { if (semilla === undefined) return Math.random(); const x = Math.sin(Number(semilla) + 1) * 10000; return x - Math.floor(x); }, [0, 1]);
    reg('log', (a, b) => { if (b === undefined) return a > 0 ? Math.log(a) : null; return a > 0 && a !== 1 && b > 0 ? Math.log(b) / Math.log(a) : null; }, [1, 2]);
    for (const [nombre, f] of [['greatest', Math.max], ['least', Math.min]]) {
      reg(nombre, (...a) => (a.some((x) => x == null) ? null : a.every((x) => typeof x === 'number') ? f(...a) : a.map(String).sort((p, q) => p.localeCompare(q))[nombre === 'greatest' ? a.length - 1 : 0]), [2, 3, 4, 5, 6, 7, 8]);
    }
    // Información
    reg('database', () => 'moonix', [0]);
    reg('schema', () => 'moonix', [0]);
    reg('version', () => '11.4.5-MariaDB (Moonix)', [0]);
    reg('user', () => 'estudiante@localhost', [0]);
    reg('current_user', () => 'estudiante@localhost', [0]);
    reg('__mdb_var', (n) => (estado.variables.has(n) ? estado.variables.get(n) : null));
    // GROUP_CONCAT(DISTINCT x SEPARATOR s): SQLite no admite DISTINCT con dos argumentos.
    db.create_aggregate('__mdb_gc_distinto', {
      init: () => ({ vistos: new Set(), lista: [], sep: ',' }),
      step: (st, x, sep) => { if (sep != null) st.sep = sep; if (x != null && !st.vistos.has(x)) { st.vistos.add(x); st.lista.push(x); } return st; },
      finalize: (st) => (st.lista.length ? st.lista.join(st.sep) : null),
    });
    db.run('PRAGMA foreign_keys = ON;');
    return db;
  }

  // ---------- Sentencias especiales ----------
  const comillasId = (s) => `"${String(s).replace(/"/g, '""')}"`;
  const MSG_TABLA = (t) => `Table 'moonix.${t}' doesn't exist`;

  function tipoMariaDB(decl, sqlCol) {
    let t = String(decl || '').toLowerCase();
    if (/autoincrement/i.test(sqlCol || '') || t === 'integer' || t === 'int') t = 'int(11)';
    if (/^text$/.test(t) && /mdb_enum_/i.test(sqlCol || '')) {
      const m = /CHECK \([^)]*?\bIN \(([^)]*)\)\)/i.exec(sqlCol || '');
      if (m) t = `enum(${m[1].replace(/\s+/g, '')})`;
    }
    return t;
  }

  /** Columnas de una tabla con la definición de cada una (del CREATE guardado). */
  function definiciones(db, tabla) {
    const r = db.exec(`SELECT sql FROM sqlite_master WHERE type = 'table' AND name = ${literalSQL(tabla)} COLLATE NOCASE`);
    if (!r.length) return null;
    const sql = r[0].values[0][0];
    const sig = fichas(sql).filter(significativa);
    const abre = sig.findIndex((t) => t.v === '(');
    const cierra = cierre(sig, abre);
    return elementos(sig, abre, cierra).map((e) => {
      const f = e.fichas;
      return { texto: f.length ? sql.slice(f[0].i, f[f.length - 1].f) : '', primera: P(f[0]), nombre: f[0] ? f[0].v.replace(/^[`"[]|[`"\]]$/g, '') : '' };
    }).filter((x) => x.texto);
  }

  /**
   * EXPLAIN de MariaDB a partir del plan de SQLite: una fila por tabla, con `type` ALL (recorre
   * toda la tabla), ref (busca con un índice), const (por la clave primaria) o index.
   */
  function explicarPlan(db, sql) {
    const plan = db.exec(`EXPLAIN QUERY PLAN ${sql}`)[0]?.values || [];
    const hayWhere = /\bWHERE\b/i.test(sql);
    const filas = [];
    const contar = (q) => { try { return db.exec(q)[0].values[0][0]; } catch { return null; } };
    const real = (alias) => {
      // El plan nombra la tabla o su alias: se busca la tabla de verdad para contar filas.
      const m = new RegExp(`\\b(?:FROM|JOIN)\\s+([\\w$]+)\\s+(?:AS\\s+)?${alias}\\b`, 'i').exec(sql);
      const t = db.exec(`SELECT name FROM sqlite_master WHERE type IN ('table', 'view') AND name = ${literalSQL(alias)} COLLATE NOCASE`).length ? alias : m ? m[1] : alias;
      return t;
    };
    const nombreIndice = (idx, tabla) => {
      if (!/^sqlite_autoindex_/.test(idx)) return idx;
      const col = db.exec(`SELECT name FROM pragma_index_info(${literalSQL(idx)})`)[0]?.values[0]?.[0];
      const esPk = db.exec(`SELECT 1 FROM pragma_index_list(${literalSQL(tabla)}) WHERE name = ${literalSQL(idx)} AND origin = 'pk'`).length;
      return esPk ? 'PRIMARY' : col || idx;
    };
    for (const [, , , detalle] of plan) {
      let m;
      if (/^USE TEMP B-TREE/.test(detalle) && filas.length) {
        const f = filas[0];
        f[9] = [f[9], /DISTINCT|GROUP/.test(detalle) ? 'Using temporary' : 'Using filesort'].filter(Boolean).join('; ');
      } else if ((m = /^(SCAN|SEARCH) ([\w$]+)(?: AS ([\w$]+))?(?: USING (?:COVERING )?(INDEX ([\w$]+)|INTEGER PRIMARY KEY|PRIMARY KEY))?(?: \((.*)\))?/.exec(detalle))) {
        const [, accion, nombre, alias, uso, indice, cond] = m;
        const visible = alias || nombre;
        const tabla = real(nombre);
        const total = contar(`SELECT COUNT(*) FROM ${comillasId(tabla)}`);
        let tipo = 'ALL';
        let clave = null;
        let ref = null;
        let n = total;
        if (accion === 'SCAN' && indice) { tipo = 'index'; clave = nombreIndice(indice, tabla); }
        else if (accion === 'SEARCH') {
          clave = indice ? nombreIndice(indice, tabla) : 'PRIMARY';
          const igualdad = cond && /=\?/.test(cond) && !/[<>]/.test(cond);
          tipo = clave === 'PRIMARY' && igualdad ? (filas.length ? 'eq_ref' : 'const') : igualdad ? 'ref' : 'range';
          ref = igualdad && !filas.length ? 'const' : null;
          if (tipo === 'const' || tipo === 'eq_ref') n = 1;
          else if (indice && cond) {
            const col = (/^([\w$]+)/.exec(cond) || [])[1];
            const distintos = col ? contar(`SELECT COUNT(DISTINCT ${comillasId(col)}) FROM ${comillasId(tabla)}`) : null;
            n = distintos ? Math.max(1, Math.round(total / distintos)) : total;
          }
        }
        const extra = tipo === 'ALL' && hayWhere ? 'Using where' : tipo === 'index' ? 'Using index' : '';
        filas.push([1, 'SIMPLE', visible, tipo, clave, clave, null, ref, n, extra]);
      }
    }
    return { columnas: ['id', 'select_type', 'table', 'type', 'possible_keys', 'key', 'key_len', 'ref', 'rows', 'Extra'], filas };
  }

  function describir(db, tabla) {
    const info = db.exec(`SELECT name, type, "notnull", dflt_value, pk FROM pragma_table_info(${literalSQL(tabla)})`);
    if (!info.length) throw errorMDB(MSG_TABLA(tabla), { clave: 'tabla', tabla });
    const defs = definiciones(db, tabla) || [];
    const fks = new Set((db.exec(`SELECT "from" FROM pragma_foreign_key_list(${literalSQL(tabla)})`)[0]?.values || []).map((r) => r[0]));
    const unicas = new Set();
    for (const [nombre, unico] of db.exec(`SELECT name, "unique" FROM pragma_index_list(${literalSQL(tabla)})`)[0]?.values || []) {
      if (!unico) continue;
      const cols = db.exec(`SELECT name FROM pragma_index_info(${literalSQL(nombre)})`)[0]?.values || [];
      if (cols.length === 1) unicas.add(cols[0][0]);
    }
    return {
      columnas: ['Field', 'Type', 'Null', 'Key', 'Default', 'Extra'],
      filas: info[0].values.map(([nombre, tipo, nn, def, pk]) => {
        const d = defs.find((x) => x.nombre.toLowerCase() === String(nombre).toLowerCase());
        return [nombre, tipoMariaDB(tipo, d && d.texto), nn || pk ? 'NO' : 'YES', pk ? 'PRI' : unicas.has(nombre) ? 'UNI' : fks.has(nombre) ? 'MUL' : '', def == null ? null : String(def).replace(/^'(.*)'$/, '$1'), d && /AUTOINCREMENT/i.test(d.texto) ? 'auto_increment' : ''];
      }),
    };
  }

  /** ALTER TABLE que SQLite no sabe hacer: se reconstruye la tabla con la definición nueva. */
  function alterarTabla(db, tabla, ops, traducirDef) {
    const existe = db.exec(`SELECT name FROM sqlite_master WHERE type = 'table' AND name = ${literalSQL(tabla)} COLLATE NOCASE`);
    if (!existe.length) throw errorMDB(MSG_TABLA(tabla), { clave: 'tabla', tabla });
    tabla = existe[0].values[0][0];
    let defs = definiciones(db, tabla);
    const renombres = new Map(); // nombre nuevo → nombre viejo
    const sencillas = [];
    const indices = [];
    for (const { texto } of ops) {
      const f = fichas(texto).filter(significativa);
      const W = P(f[0]);
      const W2 = P(f[1]);
      const resto = (k) => texto.slice(f[k] ? f[k].i : texto.length).trim();
      const nombreDe = (t) => (t ? t.v.replace(/^[`"]|[`"]$/g, '') : '');
      const buscar = (n) => { const k = defs.findIndex((d) => !['PRIMARY', 'FOREIGN', 'UNIQUE', 'CHECK', 'CONSTRAINT'].includes(d.primera) && d.nombre.toLowerCase() === n.toLowerCase()); if (k < 0) throw errorMDB(`Unknown column '${n}' in '${tabla}'`, { clave: 'columna', columna: n }); return k; };
      const sinPosicion = (s) => s.replace(/\s+(FIRST|AFTER\s+[`"]?[\w$]+[`"]?)\s*$/i, '');
      // FIRST / AFTER col: mover la definición k a su sitio.
      const colocar = (k) => {
        const m = /\s(FIRST|AFTER\s+[`"]?([\w$]+)[`"]?)\s*$/i.exec(texto);
        if (!m) return;
        const [d] = defs.splice(k, 1);
        const destino = /^FIRST$/i.test(m[1]) ? 0 : buscar(m[2]) + 1;
        defs.splice(destino, 0, d);
      };
      // Columna NOT NULL nueva sin DEFAULT: las filas que ya hay reciben el valor implícito del tipo.
      const implicito = (def) => {
        if (!/\bNOT\s+NULL\b/i.test(def) || /\b(DEFAULT|AUTO_INCREMENT)\b/i.test(def)) return def;
        const tipo = (/^\s*[`"]?[\w$]+[`"]?\s+(\w+)/.exec(def) || [])[1]?.toUpperCase();
        if (tipo in ENTEROS || DECIMALES.has(tipo)) return `${def} DEFAULT 0`;
        if (TEXTOS.has(tipo) || tipo === 'ENUM') return `${def} DEFAULT ''`;
        return def;
      };
      if (W === 'ADD' && (W2 === 'INDEX' || W2 === 'KEY' || W2 === 'FULLTEXT')) {
        const m = /^(?:INDEX|KEY|FULLTEXT)\s+(?:INDEX\s+|KEY\s+)?([`"]?[\w$]+[`"]?)?\s*\(([^)]*)\)/i.exec(resto(1));
        if (m) indices.push(`CREATE INDEX ${m[1] || `idx_${tabla}_${Date.now() % 100000}`} ON ${comillasId(tabla)} (${m[2]})`);
      } else if (W === 'ADD' && ['PRIMARY', 'FOREIGN', 'UNIQUE', 'CHECK', 'CONSTRAINT'].includes(W2)) {
        let def = resto(1).replace(/\bUNIQUE\s+(KEY|INDEX)\b(\s+[`"]?[\w$]+[`"]?(?=\s*\())?/i, 'UNIQUE');
        if (W2 === 'PRIMARY') {
          if (defs.some((d) => d.primera === 'PRIMARY' || /\bPRIMARY\s+KEY\b/i.test(d.texto))) throw errorMDB('Multiple primary key defined', { clave: 'pk-doble' });
        }
        def = def.replace(/^FOREIGN\s+KEY\s+[`"]?\w+[`"]?\s*(?=\()/i, 'FOREIGN KEY ');
        defs.push({ texto: def, primera: W2, nombre: '' });
      } else if (W === 'ADD') {
        const def = implicito(sinPosicion(W2 === 'COLUMN' ? resto(2) : resto(1)));
        const ultimaCol = defs.reduce((a, d, j) => (['PRIMARY', 'FOREIGN', 'UNIQUE', 'CHECK', 'CONSTRAINT'].includes(d.primera) ? a : j), -1);
        defs.splice(ultimaCol + 1, 0, { texto: traducirDef(def), primera: '', nombre: nombreDe(W2 === 'COLUMN' ? f[2] : f[1]) });
        colocar(ultimaCol + 1);
      } else if (W === 'MODIFY') {
        const k0 = W2 === 'COLUMN' ? 2 : 1;
        const n = nombreDe(f[k0]);
        const k = buscar(n);
        defs[k] = { texto: traducirDef(sinPosicion(resto(k0))), primera: '', nombre: defs[k].nombre };
        colocar(k);
      } else if (W === 'CHANGE') {
        const k0 = W2 === 'COLUMN' ? 2 : 1;
        const viejo = nombreDe(f[k0]);
        const nuevo = nombreDe(f[k0 + 1]);
        const k = buscar(viejo);
        defs[k] = { texto: traducirDef(sinPosicion(resto(k0 + 1))), primera: '', nombre: nuevo };
        renombres.set(nuevo.toLowerCase(), defs[k] && viejo);
        colocar(k);
      } else if (W === 'ALTER') {
        const k0 = W2 === 'COLUMN' ? 2 : 1;
        const n = nombreDe(f[k0]);
        const k = buscar(n);
        const accion = P(f[k0 + 1]);
        let t = defs[k].texto.replace(/\s+DEFAULT\s+(\([^)]*\)|'(?:[^']|'')*'|[^\s,]+)/i, '');
        if (accion === 'SET' && P(f[k0 + 2]) === 'DEFAULT') t = t.replace(/^(\S+\s+\S+(?:\([^)]*\))?)/, `$1 DEFAULT ${texto.slice(f[k0 + 3].i).trim()}`);
        defs[k] = { ...defs[k], texto: t };
      } else if (W === 'DROP' && W2 === 'PRIMARY') {
        defs = defs.filter((d) => d.primera !== 'PRIMARY').map((d) => ({ ...d, texto: d.texto.replace(/\s+PRIMARY\s+KEY(\s+AUTOINCREMENT)?/i, '') }));
      } else if (W === 'DROP' && (W2 === 'FOREIGN' || W2 === 'CONSTRAINT' || W2 === 'CHECK')) {
        const n = nombreDe(f[W2 === 'FOREIGN' ? 3 : 2]);
        defs = defs.filter((d) => !(d.primera === 'CONSTRAINT' && new RegExp(`^CONSTRAINT\\s+[\`"]?${n}[\`"]?\\b`, 'i').test(d.texto)));
      } else if (W === 'DROP' && (W2 === 'INDEX' || W2 === 'KEY')) {
        indices.push(`DROP INDEX ${nombreDe(f[2])}`);
      } else if (W === 'DROP') {
        const n = nombreDe(W2 === 'COLUMN' ? f[2] : f[1]);
        buscar(n);
        sencillas.push(`ALTER TABLE ${comillasId(tabla)} DROP COLUMN ${comillasId(n)}`);
      } else if (W === 'RENAME' && (W2 === 'COLUMN')) {
        sencillas.push(`ALTER TABLE ${comillasId(tabla)} ${texto}`);
      } else if (W === 'RENAME') {
        sencillas.push(`ALTER TABLE ${comillasId(tabla)} RENAME TO ${nombreDe(f[W2 === 'TO' || W2 === 'AS' ? 2 : 1])}`);
      } else {
        throw errorMDB(`You have an error in your SQL syntax; check the manual that corresponds to your MariaDB server version for the right syntax to use near '${texto.slice(0, 30)}'`, { clave: 'alter', cerca: texto.slice(0, 30) });
      }
    }
    const reconstruir = ops.some(({ texto }) => /^\s*(MODIFY|CHANGE|ALTER|ADD|DROP\s+(PRIMARY|FOREIGN|CONSTRAINT|CHECK))/i.test(texto) && !/^\s*ADD\s+(INDEX|KEY|FULLTEXT)/i.test(texto));
    if (reconstruir) {
      const viejas = db.exec(`SELECT name FROM pragma_table_info(${literalSQL(tabla)})`)[0].values.map((r) => r[0]);
      const indicesViejos = (db.exec(`SELECT sql FROM sqlite_master WHERE type = 'index' AND tbl_name = ${literalSQL(tabla)} AND sql IS NOT NULL`)[0]?.values || []).map((r) => r[0]);
      const nueva = '__mdb_nueva';
      db.run('PRAGMA foreign_keys = OFF');
      try {
        db.run('SAVEPOINT __mdb_alter');
        db.run(`CREATE TABLE ${nueva} (${defs.map((d) => d.texto).join(', ')})`);
        const nuevas = db.exec(`SELECT name FROM pragma_table_info('${nueva}')`)[0].values.map((r) => r[0]);
        const pares = nuevas.map((n) => [n, renombres.get(n.toLowerCase()) || n]).filter(([, v]) => viejas.some((x) => x.toLowerCase() === v.toLowerCase()));
        db.run(`INSERT INTO ${nueva} (${pares.map(([n]) => comillasId(n)).join(', ')}) SELECT ${pares.map(([, v]) => comillasId(v)).join(', ')} FROM ${comillasId(tabla)}`);
        db.run(`DROP TABLE ${comillasId(tabla)}`);
        db.run(`ALTER TABLE ${nueva} RENAME TO ${comillasId(tabla)}`);
        for (const s of indicesViejos) { try { db.run(s); } catch { /* el índice usaba una columna que ya no está */ } }
        db.run('RELEASE __mdb_alter');
      } catch (e) {
        try { db.run('ROLLBACK TO __mdb_alter'); db.run('RELEASE __mdb_alter'); } catch { /* nada */ }
        db.run('PRAGMA foreign_keys = ON');
        throw e;
      }
      db.run('PRAGMA foreign_keys = ON');
    }
    for (const s of sencillas) db.run(s);
    for (const s of indices) db.run(s);
  }

  /** Ejecuta una sentencia especial. Devuelve { tabla } | { verbo } y lanza los errores como MariaDB. */
  function especial(db, datos, traducirDef) {
    if (datos.error) throw errorMDB(datos.error, datos.mdb);
    const partes = datos.partes || [];
    const txt = (x) => (typeof x === 'string' ? x : x && x.s);
    const U = (x) => String(txt(x) || '').toUpperCase();
    switch (datos.orden) {
      case 'SHOW': {
        const que = U(partes[0]);
        if (que === 'TABLES' || (que === 'FULL' && U(partes[1]) === 'TABLES')) {
          const r = db.exec("SELECT name FROM sqlite_master WHERE type IN ('table', 'view') AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '__mdb%' ORDER BY name")[0];
          return { tabla: { columnas: ['Tables_in_moonix'], filas: r ? r.values : [] } };
        }
        if (que === 'DATABASES' || que === 'SCHEMAS') return { tabla: { columnas: ['Database'], filas: [['moonix']] } };
        if (que === 'COLUMNS' || que === 'FIELDS' || (que === 'FULL' && U(partes[1]) === 'COLUMNS')) {
          const k = partes.findIndex((p) => U(p) === 'FROM' || U(p) === 'IN');
          return { tabla: describir(db, txt(partes[k + 1])) };
        }
        if (que === 'CREATE' && U(partes[1]) === 'TABLE') {
          const t = txt(partes[2]);
          const r = db.exec(`SELECT name, sql FROM sqlite_master WHERE type = 'table' AND name = ${literalSQL(t)} COLLATE NOCASE`);
          if (!r.length) throw errorMDB(MSG_TABLA(t), { clave: 'tabla', tabla: t });
          const [nombre, sql] = r[0].values[0];
          const limpio = sql.replace(/\s*CONSTRAINT "mdb_\w+" CHECK \((?:[^()]|\([^()]*(?:\([^()]*\))*[^()]*\))*\)/g, '').replace(/\s+COLLATE NOCASE/g, '').replace(/INTEGER\s+PRIMARY\s+KEY\s+AUTOINCREMENT/gi, 'INT PRIMARY KEY AUTO_INCREMENT');
          return { tabla: { columnas: ['Table', 'Create Table'], filas: [[nombre, limpio]] } };
        }
        if (que === 'INDEX' || que === 'INDEXES' || que === 'KEYS') {
          const k = partes.findIndex((p) => U(p) === 'FROM' || U(p) === 'IN');
          const t = txt(partes[k + 1]);
          const filas = [];
          for (const [nombre, unico, origen] of db.exec(`SELECT name, "unique", origin FROM pragma_index_list(${literalSQL(t)})`)[0]?.values || []) {
            for (const [, , col] of db.exec(`SELECT * FROM pragma_index_info(${literalSQL(nombre)})`)[0]?.values || []) filas.push([t, unico ? 0 : 1, origen === 'pk' ? 'PRIMARY' : nombre, col]);
          }
          return { tabla: { columnas: ['Table', 'Non_unique', 'Key_name', 'Column_name'], filas } };
        }
        if (que === 'WARNINGS' || que === 'ERRORS') return { tabla: { columnas: ['Level', 'Code', 'Message'], filas: [] } };
        if (que === 'VARIABLES' || que === 'STATUS' || que === 'ENGINES' || que === 'PROCESSLIST') return { tabla: { columnas: ['Variable_name', 'Value'], filas: [['version', '11.4.5-MariaDB (Moonix)'], ['lc_time_names', db.__mdb.idioma === 'es' ? 'es_ES' : 'en_US']] } };
        throw errorMDB(`You have an error in your SQL syntax; check the manual that corresponds to your MariaDB server version for the right syntax to use near '${txt(partes[0]) || ''}'`, { clave: 'show', cerca: txt(partes[0]) });
      }
      case 'DESCRIBE': case 'DESC': case 'EXPLAIN':
        return { tabla: describir(db, txt(partes[0])) };
      case 'EXPLAIN SELECT': return { tabla: explicarPlan(db, datos.sql) };
      case 'USE': return { verbo: 'USE' };
      case 'CREATE DATABASE': case 'DROP DATABASE': return { verbo: datos.orden.split(' ')[0] };
      case 'SET': {
        for (const { nombre, expr } of datos.asign) {
          const n = nombre.toLowerCase();
          if (n === 'lc_time_names') {
            const v = db.exec(`SELECT ${expr}`)[0].values[0][0];
            db.__mdb.idioma = /^es/i.test(String(v)) ? 'es' : 'en';
          } else if (n[0] === '@') {
            const r = db.exec(`SELECT ${expr}`);
            db.__mdb.variables.set(n.slice(1), r.length ? r[0].values[0][0] : null);
          }
        }
        return { verbo: 'SET' };
      }
      case 'ALTER':
        alterarTabla(db, datos.tabla, datos.ops, traducirDef);
        return { verbo: 'ALTER', tablaCambiada: datos.tabla };
      default:
        throw errorMDB(`Unknown statement ${datos.orden}`, { clave: 'desconocida' });
    }
  }

  /** Traduce la definición de una columna suelta (para ALTER … MODIFY/CHANGE/ADD). */
  function traducirDef(def) {
    const r = traducir(`CREATE TABLE __x (${def})`);
    const m = /^SELECT '__mdb'/.test(r.codigo) ? null : /^CREATE TABLE __x \(([\s\S]*)\)\s*$/.exec(r.codigo);
    if (!m) {
      const d = /'(\{[\s\S]*\})' AS d$/.exec(r.codigo);
      const info = d ? JSON.parse(d[1].replace(/''/g, "'")) : null;
      if (info && info.error) throw errorMDB(info.error, info.mdb);
      throw errorMDB(`You have an error in your SQL syntax near '${def.slice(0, 30)}'`, { clave: 'alter', cerca: def.slice(0, 30) });
    }
    return m[1];
  }

  // ---------- Mensajes de error como los de MariaDB ----------
  /** La cláusula en la que aparece por primera vez `nombre` dentro de la sentencia (para «in 'where clause'»). */
  function clausula(sentencia, nombre) {
    const limpio = sentencia.replace(/'(?:[^'\\]|\\.|'')*'/g, (x) => ' '.repeat(x.length));
    const re = new RegExp(`(^|[^\\w$.])${nombre.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w$])`, 'i');
    const m = re.exec(limpio);
    if (!m) return 'field list';
    const antes = limpio.slice(0, m.index).toUpperCase();
    const claves = [['WHERE', 'where clause'], ['ON', 'on clause'], ['GROUP BY', 'group statement'], ['HAVING', 'having clause'], ['ORDER BY', 'order clause'], ['SELECT', 'field list'], ['SET', 'field list'], ['FROM', 'from clause']];
    let mejor = ['field list', -1];
    for (const [k, nombreClausula] of claves) {
      const re2 = new RegExp(`\\b${k.replace(' ', '\\s+')}\\b`, 'g');
      let x;
      while ((x = re2.exec(antes))) if (x.index > mejor[1]) mejor = [nombreClausula, x.index];
    }
    return mejor[0];
  }

  /**
   * Convierte un mensaje de error de SQLite en el que daría MariaDB.
   * `sentencia` es el texto original (en MariaDB) de la sentencia que ha fallado; `db`, opcional,
   * sirve para saber si una clave es la primaria. Devuelve { message, mdb } (mdb.sqlite: el original).
   */
  function errorMariaDB(mensaje, sentencia = '', db = null) {
    const m = String(mensaje || '');
    const verbo = (/^\s*(\w+)/.exec(sentencia) || ['', ''])[1].toUpperCase();
    const tablaDe = () => (/^\s*(?:INSERT\s+(?:IGNORE\s+)?INTO|REPLACE\s+INTO|UPDATE|DELETE\s+FROM)\s+[`"]?([\w$]+)/i.exec(sentencia) || [])[1] || '';
    const sinTabla = (c) => String(c).split('.').pop();
    const r = (message, extra = {}) => ({ message, mdb: { sqlite: m, ...extra } });
    let x;
    if ((x = /^no such table: (?:main\.)?(\S+)/.exec(m))) return r(MSG_TABLA(x[1]), { clave: 'tabla', tabla: x[1] });
    if ((x = /^no such column: __mdb_alias\.(\S+)/.exec(m))) return r(`Unknown column '${x[1]}' in 'where clause'`, { clave: 'alias-where', columna: x[1] });
    if ((x = /^no such column: (\S+)/.exec(m))) {
      const c = x[1];
      return r(`Unknown column '${c}' in '${clausula(sentencia, c)}'`, { clave: 'columna', columna: c });
    }
    if ((x = /^ambiguous column name: (\S+)/.exec(m))) return r(`Column '${x[1]}' in ${clausula(sentencia, x[1])} is ambiguous`, { clave: 'ambigua', columna: x[1] });
    if (/misuse of aggregate|aggregate functions are not allowed|misuse of window function/.test(m)) return r('Invalid use of group function', { clave: 'agregado' });
    if (/do not have the same number of result columns/.test(m)) return r('The used SELECT statements have a different number of columns', { clave: 'union-columnas' });
    if (/\d+ values for \d+ columns|has \d+ columns but \d+ values were supplied|all VALUES must have the same number of terms/.test(m)) return r("Column count doesn't match value count at row 1", { clave: 'valores-columnas' });
    if ((x = /^UNIQUE constraint failed: (.+)$/.exec(m))) {
      const cols = x[1].split(',').map((y) => y.trim());
      const tabla = cols[0].split('.')[0];
      let clave = sinTabla(cols[0]);
      if (db) {
        try {
          const pk = db.exec(`SELECT name FROM pragma_table_info(${literalSQL(tabla)}) WHERE pk > 0`)[0]?.values.map((v) => v[0].toLowerCase()) || [];
          if (pk.length && pk.length === cols.length && cols.every((c) => pk.includes(sinTabla(c).toLowerCase()))) clave = 'PRIMARY';
        } catch { /* sin tabla */ }
      }
      return r(`Duplicate entry for key '${clave}'`, { clave: 'duplicado', key: clave, columnas: cols.map(sinTabla) });
    }
    if ((x = /^NOT NULL constraint failed: (\S+)/.exec(m))) {
      const c = sinTabla(x[1]);
      const lista = /^\s*INSERT\s+(?:IGNORE\s+)?INTO\s+[`"]?[\w$]+[`"]?\s*\(([^)]*)\)/i.exec(sentencia);
      const omitida = lista && !lista[1].split(',').some((y) => y.trim().replace(/[`"]/g, '').toLowerCase() === c.toLowerCase());
      return omitida ? r(`Field '${c}' doesn't have a default value`, { clave: 'sin-default', columna: c }) : r(`Column '${c}' cannot be null`, { clave: 'nulo', columna: c });
    }
    if (/FOREIGN KEY constraint failed/.test(m)) {
      return ['DELETE', 'DROP', 'TRUNCATE'].includes(verbo)
        ? r('Cannot delete or update a parent row: a foreign key constraint fails', { clave: 'fk-padre' })
        : r('Cannot add or update a child row: a foreign key constraint fails', { clave: 'fk-hija' });
    }
    if ((x = /^CHECK constraint failed: mdb_(largo|entero|rango|numero|fecha|hora|enum|fechahora)_(\S+)/.exec(m))) {
      const [, clase, c] = x;
      const texto = {
        largo: `Data too long for column '${c}' at row 1`,
        entero: `Incorrect integer value for column '${c}' at row 1`,
        rango: `Out of range value for column '${c}' at row 1`,
        numero: `Incorrect decimal value for column '${c}' at row 1`,
        fecha: `Incorrect date value for column '${c}' at row 1`,
        fechahora: `Incorrect datetime value for column '${c}' at row 1`,
        hora: `Incorrect time value for column '${c}' at row 1`,
        enum: `Data truncated for column '${c}' at row 1`,
      }[clase];
      return r(texto, { clave: `tipo-${clase}`, columna: c });
    }
    if ((x = /^CHECK constraint failed: (.+)$/.exec(m))) {
      const expr = x[1].trim();
      const nombre = /^[`"]?[\w$]+[`"]?$/.test(expr) ? expr.replace(/[`"]/g, '') : ((/^[`"]?([\p{L}_][\w$]*)/u.exec(expr) || [])[1] || 'CONSTRAINT_1');
      return r(`CONSTRAINT \`${nombre}\` failed for \`moonix\`.\`${tablaDe()}\``, { clave: 'check', expr });
    }
    if ((x = /^table [`"]?(\S+?)[`"]? already exists/.exec(m))) return r(`Table '${x[1]}' already exists`, { clave: 'existe', tabla: x[1] });
    if ((x = /^(?:view|index) [`"]?(\S+?)[`"]? already exists/.exec(m))) return r(`Duplicate key name '${x[1]}'`, { clave: 'existe', tabla: x[1] });
    if ((x = /^no such function: (\S+)/.exec(m))) return r(`FUNCTION moonix.${x[1]} does not exist`, { clave: 'funcion', funcion: x[1].toUpperCase(), equivalente: SOLO_SQLITE[x[1].toUpperCase()] });
    if ((x = /^wrong number of arguments to function (\w+)/.exec(m))) return r(`Incorrect parameter count in the call to native function '${x[1].toUpperCase()}'`, { clave: 'parametros', funcion: x[1].toUpperCase() });
    if ((x = /sub-select returns (\d+) columns - expected 1/.exec(m))) return r('Operand should contain 1 column(s)', { clave: 'operando' });
    if ((x = /^near "([^"]+)": syntax error/.exec(m))) return r(`You have an error in your SQL syntax; check the manual that corresponds to your MariaDB server version for the right syntax to use near '${x[1]}'`, { clave: 'sintaxis', cerca: x[1] });
    if (/^incomplete input/.test(m)) return r("You have an error in your SQL syntax; check the manual that corresponds to your MariaDB server version for the right syntax to use near ''", { clave: 'incompleta' });
    if ((x = /^unrecognized token: "(.+)"/.exec(m))) return r(`You have an error in your SQL syntax; check the manual that corresponds to your MariaDB server version for the right syntax to use near '${x[1]}'`, { clave: 'simbolo', cerca: x[1] });
    if ((x = /^no such (?:index|view): (\S+)/.exec(m))) return r(`Can't DROP '${x[1]}'; check that it exists`, { clave: 'tabla', tabla: x[1] });
    return { message: m, mdb: null };
  }

  const api = { fichas, traducir, nuevaBase, especial: (db, datos) => especial(db, datos, traducirDef), leer, formatear, errorMariaDB };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else raiz.MariaDB = api;
}(typeof self !== 'undefined' ? self : globalThis));
