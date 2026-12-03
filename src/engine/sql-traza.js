// Paso a paso de SQL: el orden lógico en que SQLite «piensa» una consulta.
// Se carga en el proceso de SQLite (sql-worker.js, con importScripts) y también en Node (pruebas).
//
// Una consulta no se ejecuta en el orden en que se escribe: primero FROM (y los JOIN), después
// WHERE, GROUP BY, HAVING, SELECT, DISTINCT, ORDER BY y LIMIT. Para enseñarlo, se trocea la
// consulta en sus cláusulas (sin un analizador completo: basta con encontrar las palabras clave
// que están fuera de paréntesis, comillas y comentarios) y se ejecutan consultas intermedias que
// muestran la tabla en cada momento. Si una consulta intermedia falla (algo raro que no sabemos
// trocear), ese paso se salta: el último paso es siempre el resultado real de la consulta.
//
// Las demás sentencias (INSERT, UPDATE, CREATE…) son un paso cada una, con la tabla afectada
// después del cambio y las filas nuevas, cambiadas o borradas marcadas.
(function (raiz) {
  const MAX_FILAS_PASO = 100;
  const MAX_PASOS = 80;

  // ---------- Fichas (tokens) ----------
  const LETRA = /[\p{L}_]/u;
  const LETRA_O_CIFRA = /[\p{L}\p{N}_$]/u;

  /** Fichas de un texto SQL: { t: 'palabra'|'id'|'texto'|'num'|'signo'|'blanco', v, ini, fin, prof }. */
  function fichas(sql) {
    const out = [];
    let i = 0;
    let prof = 0;
    const n = sql.length;
    while (i < n) {
      const c = sql[i];
      const ini = i;
      if (/\s/.test(c)) {
        while (i < n && /\s/.test(sql[i])) i++;
        out.push({ t: 'blanco', v: sql.slice(ini, i), ini, fin: i, prof });
      } else if (c === '-' && sql[i + 1] === '-') {
        while (i < n && sql[i] !== '\n') i++;
        out.push({ t: 'blanco', v: sql.slice(ini, i), ini, fin: i, prof });
      } else if (c === '/' && sql[i + 1] === '*') {
        const f = sql.indexOf('*/', i + 2);
        i = f < 0 ? n : f + 2;
        out.push({ t: 'blanco', v: sql.slice(ini, i), ini, fin: i, prof });
      } else if (c === "'") {
        i++;
        while (i < n) { if (sql[i] === "'") { if (sql[i + 1] === "'") i += 2; else { i++; break; } } else i++; }
        out.push({ t: 'texto', v: sql.slice(ini, i), ini, fin: i, prof });
      } else if (c === '"' || c === '`' || c === '[') {
        const cierre = c === '[' ? ']' : c;
        i++;
        while (i < n && sql[i] !== cierre) i++;
        i++;
        out.push({ t: 'id', v: sql.slice(ini, i), ini, fin: i, prof });
      } else if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(sql[i + 1] || ''))) {
        while (i < n && /[0-9.eE]/.test(sql[i])) i++;
        out.push({ t: 'num', v: sql.slice(ini, i), ini, fin: i, prof });
      } else if (LETRA.test(c)) {
        while (i < n && LETRA_O_CIFRA.test(sql[i])) i++;
        out.push({ t: 'palabra', v: sql.slice(ini, i), ini, fin: i, prof });
      } else {
        if (c === ')') prof = Math.max(0, prof - 1);
        out.push({ t: 'signo', v: c, ini, fin: i + 1, prof });
        if (c === '(') prof++;
        i++;
      }
    }
    return out;
  }

  const sinBlancos = (fs) => fs.filter((f) => f.t !== 'blanco');
  const P = (f) => (f && f.t === 'palabra' ? f.v.toUpperCase() : '');

  /** Parte un texto por las comas de primer nivel: [{ texto, ini, fin }] (posiciones dentro del texto). */
  function partirComas(texto) {
    const fs = fichas(texto);
    const partes = [];
    let ini = 0;
    for (const f of fs) {
      if (f.t === 'signo' && f.v === ',' && f.prof === 0) { partes.push({ texto: texto.slice(ini, f.ini), ini, fin: f.ini }); ini = f.fin; }
    }
    partes.push({ texto: texto.slice(ini), ini, fin: texto.length });
    return partes.filter((p) => p.texto.trim());
  }

  const PALABRAS_CLAVE = new Set(['SELECT', 'FROM', 'WHERE', 'GROUP', 'BY', 'HAVING', 'ORDER', 'LIMIT', 'OFFSET', 'AS', 'ON', 'USING', 'JOIN', 'LEFT', 'RIGHT', 'FULL', 'INNER', 'OUTER', 'CROSS', 'NATURAL', 'AND', 'OR', 'NOT', 'NULL', 'IS', 'IN', 'END', 'CASE', 'WHEN', 'THEN', 'ELSE', 'DISTINCT', 'ALL', 'ASC', 'DESC', 'LIKE', 'BETWEEN', 'WINDOW', 'OVER']);

  /** Elemento de la lista del SELECT: { expr, alias }. */
  function elementoSelect(texto) {
    const fs = sinBlancos(fichas(texto));
    const ult = fs[fs.length - 1];
    const pen = fs[fs.length - 2];
    const nombre = (f) => (f.t === 'id' ? f.v.slice(1, -1) : f.v);
    if (fs.length >= 3 && P(pen) === 'AS' && (ult.t === 'palabra' || ult.t === 'id')) {
      return { expr: texto.slice(0, pen.ini).trim(), alias: nombre(ult) };
    }
    if (fs.length >= 2 && (ult.t === 'palabra' || ult.t === 'id') && !PALABRAS_CLAVE.has(P(ult)) && pen && pen.prof === ult.prof
      && (pen.t === 'palabra' || pen.t === 'id' || pen.t === 'num' || pen.t === 'texto' || (pen.t === 'signo' && pen.v === ')'))
      && !(pen.t === 'signo' && pen.v === '.')) {
      return { expr: texto.slice(0, ult.ini).trim(), alias: nombre(ult) };
    }
    return { expr: texto.trim(), alias: null };
  }

  /** Cambia los alias del SELECT por su expresión (para WHERE, GROUP BY o HAVING que los usan). */
  function sustituirAlias(texto, alias) {
    const fs = fichas(texto);
    let out = '';
    fs.forEach((f, k) => {
      const nombre = f.t === 'id' ? f.v.slice(1, -1) : f.t === 'palabra' ? f.v : null;
      const antes = fs.slice(0, k).reverse().find((x) => x.t !== 'blanco');
      const despues = fs.slice(k + 1).find((x) => x.t !== 'blanco');
      const e = nombre && alias.get(nombre.toLowerCase());
      if (e && !(antes && antes.v === '.') && !(despues && (despues.v === '.' || despues.v === '('))) out += `(${e})`;
      else out += f.v;
    });
    return out;
  }

  /**
   * Trocea una sentencia SELECT (con o sin WITH). Devuelve null si no es un SELECT reconocible.
   * Posiciones relativas al texto de la sentencia.
   */
  function analizar(sql) {
    const todas = fichas(sql);
    const fs = sinBlancos(todas);
    if (!fs.length) return null;
    let k = 0;
    const ctes = [];
    let inicioPrincipal = 0;
    if (P(fs[0]) === 'WITH') {
      k = 1;
      if (P(fs[k]) === 'RECURSIVE') k++;
      // nombre [(columnas)] AS [NOT] [MATERIALIZED] ( … ) , …
      while (k < fs.length) {
        const nom = fs[k];
        if (!nom || (nom.t !== 'palabra' && nom.t !== 'id')) return null;
        k++;
        if (fs[k] && fs[k].v === '(') { const p = fs[k].prof; k++; while (k < fs.length && !(fs[k].v === ')' && fs[k].prof === p)) k++; k++; }
        if (P(fs[k]) !== 'AS') return null;
        k++;
        while (P(fs[k]) === 'NOT' || P(fs[k]) === 'MATERIALIZED') k++;
        if (!fs[k] || fs[k].v !== '(') return null;
        const p = fs[k].prof;
        const abre = fs[k];
        k++;
        while (k < fs.length && !(fs[k].v === ')' && fs[k].prof === p)) k++;
        const cierra = fs[k];
        if (!cierra) return null;
        ctes.push({ nombre: nom.v, ini: nom.ini, fin: cierra.fin, cuerpo: { ini: abre.fin, fin: cierra.ini } });
        k++;
        if (fs[k] && fs[k].v === ',') { k++; continue; }
        break;
      }
      if (!fs[k] || (P(fs[k]) !== 'SELECT' && P(fs[k]) !== 'VALUES')) return null;
      inicioPrincipal = fs[k].ini;
    }
    const nivel0 = fs.filter((f) => f.ini >= inicioPrincipal && f.prof === 0);
    if (P(nivel0[0]) !== 'SELECT') return null;
    const prefijo = sql.slice(0, inicioPrincipal);

    // ¿Varias consultas unidas (UNION, INTERSECT, EXCEPT)?
    const ops = nivel0.filter((f) => ['UNION', 'INTERSECT', 'EXCEPT'].includes(P(f)));
    if (ops.length) {
      const partes = [];
      let ini = inicioPrincipal;
      for (const op of ops) {
        partes.push({ ini, fin: op.ini });
        const sig = nivel0[nivel0.indexOf(op) + 1];
        ini = P(sig) === 'ALL' ? sig.fin : op.fin;
      }
      // La última parte puede llevar el ORDER BY / LIMIT del conjunto.
      const finales = nivel0.filter((f) => f.ini >= ini && (P(f) === 'ORDER' || P(f) === 'LIMIT'));
      const finUltima = finales.length ? finales[0].ini : sql.length;
      partes.push({ ini, fin: finUltima });
      return { tipo: 'conjunto', prefijo, ctes, partes, operadores: ops.map((o) => { const s = nivel0[nivel0.indexOf(o) + 1]; return P(o) + (P(s) === 'ALL' ? ' ALL' : ''); }), orden: finales.length ? { ini: finales[0].ini, fin: sql.length } : null };
    }

    // Cláusulas de primer nivel.
    const marcas = [];
    for (let j = 0; j < nivel0.length; j++) {
      const w = P(nivel0[j]);
      if (['SELECT', 'FROM', 'WHERE', 'HAVING', 'WINDOW', 'LIMIT'].includes(w)) marcas.push({ c: w, ini: nivel0[j].ini, cuerpo: nivel0[j].fin });
      else if ((w === 'GROUP' || w === 'ORDER') && P(nivel0[j + 1]) === 'BY') { marcas.push({ c: `${w} BY`, ini: nivel0[j].ini, cuerpo: nivel0[j + 1].fin }); j++; }
    }
    // Una cláusula termina donde empieza la siguiente (o al final).
    const cl = {};
    marcas.forEach((m, j) => {
      const fin = j + 1 < marcas.length ? marcas[j + 1].ini : sql.length;
      if (!cl[m.c]) cl[m.c] = { ini: m.ini, fin, texto: sql.slice(m.cuerpo, fin).trim() };
    });
    if (!cl.SELECT) return null;
    // DISTINCT / ALL justo detrás de SELECT.
    let lista = cl.SELECT.texto;
    let distinct = false;
    const primera = sinBlancos(fichas(lista))[0];
    if (P(primera) === 'DISTINCT' || P(primera) === 'ALL') {
      distinct = P(primera) === 'DISTINCT';
      lista = lista.slice(primera.fin).trim();
    }
    const elementos = partirComas(lista).map((p) => elementoSelect(p.texto));
    const alias = new Map(elementos.filter((e) => e.alias).map((e) => [e.alias.toLowerCase(), e.expr]));

    // Fuentes del FROM: la primera tabla y cada JOIN (o coma).
    let fuentes = [];
    if (cl.FROM) {
      const desde = cl.FROM.ini + 4;
      const texto = sql.slice(desde, cl.FROM.fin);
      const ff = sinBlancos(fichas(texto));
      const cortes = [];
      for (let j = 0; j < ff.length; j++) {
        const f = ff[j];
        if (f.prof !== 0) continue;
        if (f.v === ',') { cortes.push({ ini: f.ini, cuerpo: f.fin, tipo: 'CROSS JOIN', coma: true }); continue; }
        const w = P(f);
        if (['NATURAL', 'LEFT', 'RIGHT', 'FULL', 'INNER', 'CROSS', 'JOIN'].includes(w)) {
          let m = j;
          const tipo = [];
          while (m < ff.length && ['NATURAL', 'LEFT', 'RIGHT', 'FULL', 'INNER', 'CROSS', 'OUTER', 'JOIN'].includes(P(ff[m]))) { tipo.push(P(ff[m])); m++; }
          if (tipo.includes('JOIN')) { cortes.push({ ini: f.ini, cuerpo: ff[m - 1].fin, tipo: tipo.filter((x) => x !== 'OUTER').join(' ') }); j = m - 1; }
        }
      }
      const tramos = [{ ini: 0, cuerpo: 0, tipo: null }, ...cortes];
      fuentes = tramos.map((tr, j) => {
        const fin = j + 1 < tramos.length ? tramos[j + 1].ini : texto.length;
        const cuerpo = texto.slice(tr.cuerpo, fin);
        // La tabla va hasta ON / USING.
        const cf = sinBlancos(fichas(cuerpo));
        const on = cf.find((f) => f.prof === 0 && (P(f) === 'ON' || P(f) === 'USING'));
        const tabla = (on ? cuerpo.slice(0, on.ini) : cuerpo).trim();
        const tf = sinBlancos(fichas(tabla));
        const nombre = tf[0] && tf[0].v !== '(' ? tf[0].v : null;
        const ultima = tf[tf.length - 1];
        const aliasF = tf.length >= 2 && (ultima.t === 'palabra' || ultima.t === 'id') && ultima.prof === 0 ? ultima.v : null;
        return { tipo: tr.tipo, tabla, nombre, alias: aliasF, ini: desde + tr.ini, fin: desde + fin, hasta: desde + fin };
      });
    }
    return { tipo: 'select', prefijo, ctes, cl, distinct, lista, elementos, alias, fuentes };
  }

  // ---------- Ejecutar consultas intermedias ----------
  const valor = (v) => (v instanceof Uint8Array ? `[BLOB ${v.length} bytes]` : v);

  function consulta(db, sql, max = MAX_FILAS_PASO) {
    const st = db.prepare(sql);
    try {
      const columnas = st.getColumnNames();
      const filas = [];
      let total = 0;
      while (st.step()) { total++; if (filas.length < max) filas.push(st.get().map(valor)); }
      return { columnas, filas, total };
    } finally { st.free(); }
  }
  const intentar = (fn) => { try { return fn(); } catch { return null; } };

  /** Separa la columna de marca (__pasa) del resto: devuelve la tabla y las marcas de fila. */
  function conMarca(tb) {
    const k = tb.columnas.indexOf('__pasa');
    if (k < 0) return { tabla: tb, marcas: null };
    return {
      tabla: { columnas: tb.columnas.filter((_, j) => j !== k), filas: tb.filas.map((f) => f.filter((_, j) => j !== k)), total: tb.total },
      marcas: tb.filas.map((f) => (f[k] ? '' : 'fuera')),
      pasan: tb.filas.filter((f) => f[k]).length,
    };
  }

  const etiqueta = (s) => { const x = s.replace(/\s+/g, ' ').trim(); return x.length > 40 ? `${x.slice(0, 38)}…` : x; };
  const comillas = (s) => `"${String(s).replace(/"/g, '""')}"`;

  /** Pasos de un SELECT. `final` es su resultado real (el último paso siempre lo enseña). */
  function pasosSelect(db, sql, final) {
    const a = analizar(sql);
    if (!a) return [{ fase: 'RESULTADO', ini: 0, fin: sql.length, tabla: final, final: true }];
    const pasos = [];
    const W = a.prefijo;

    for (const c of a.ctes) {
      const tb = intentar(() => consulta(db, `${W} SELECT * FROM ${c.nombre}`));
      if (tb) pasos.push({ fase: 'WITH', ini: c.ini, fin: c.fin, tabla: tb, info: { nombre: c.nombre } });
    }

    if (a.tipo === 'conjunto') {
      a.partes.forEach((p, j) => {
        const tb = intentar(() => consulta(db, W + sql.slice(p.ini, p.fin)));
        if (tb) pasos.push({ fase: 'PARTE', ini: p.ini, fin: p.fin, tabla: tb, info: { n: j + 1, operador: j ? a.operadores[j - 1] : null } });
      });
      pasos.push({ fase: 'CONJUNTO', ini: a.partes[0].ini, fin: sql.length, tabla: final, final: true, info: { operadores: a.operadores, ordena: !!a.orden } });
      return pasos;
    }

    const { cl } = a;
    const from = cl.FROM ? sql.slice(cl.FROM.ini, cl.FROM.fin) : '';
    const where = cl.WHERE ? cl.WHERE.texto : null;
    const varias = a.fuentes.length > 1;

    // Columnas con el nombre de su tabla (si hay varias tablas, para distinguir c.id de p.id).
    const qcols = a.fuentes.map((f) => {
      const q = f.alias || f.nombre;
      const tb = q && intentar(() => consulta(db, `${W} SELECT * FROM ${f.tabla} LIMIT 0`, 0));
      return tb ? tb.columnas.map((c) => `${q}.${comillas(c)} AS ${comillas(`${q.replace(/^["`[]|["`\]]$/g, '')}.${c}`)}`) : null;
    });
    const columnasHasta = (j) => (j === 0 || qcols.slice(0, j + 1).some((c) => !c) ? '*' : qcols.slice(0, j + 1).flat().join(', '));
    const columnasFrom = varias ? columnasHasta(a.fuentes.length - 1) : '*';

    // 1) FROM y cada JOIN
    let filasAntes = null;
    a.fuentes.forEach((f, j) => {
      const hasta = sql.slice(cl.FROM.ini, f.hasta);
      const tb = intentar(() => consulta(db, `${W} SELECT ${columnasHasta(j)} ${hasta}`))
        || intentar(() => consulta(db, `${W} SELECT * ${hasta}`));
      if (!tb) return;
      pasos.push({ fase: j === 0 ? 'FROM' : 'JOIN', ini: j === 0 ? cl.FROM.ini : f.ini, fin: f.fin, tabla: tb, info: { tabla: (f.nombre || f.tabla), alias: f.alias, tipo: f.tipo, antes: filasAntes, n: tb.total } });
      filasAntes = tb.total;
    });

    // 2) WHERE: todas las filas, con las que no pasan tachadas.
    if (where) {
      const marcar = (w) => intentar(() => consulta(db, `${W} SELECT ${columnasFrom}, CASE WHEN (${w}) THEN 1 ELSE 0 END AS __pasa ${from}`));
      const tb = marcar(where) || marcar(sustituirAlias(where, a.alias));
      if (tb) {
        const m = conMarca(tb);
        pasos.push({ fase: 'WHERE', ini: cl.WHERE.ini, fin: cl.WHERE.fin, tabla: m.tabla, marcas: m.marcas, info: { antes: tb.total, n: m.pasan } });
        filasAntes = m.pasan;
      }
    }
    const filtro = where ? ` WHERE ${where}` : '';

    // 3) GROUP BY: un resumen de los grupos que se forman.
    let grupos = null;
    if (cl['GROUP BY']) {
      const items = partirComas(cl['GROUP BY'].texto).map((p) => p.texto.trim());
      const exprs = items.map((x) => (/^\d+$/.test(x) && a.elementos[Number(x) - 1] ? a.elementos[Number(x) - 1].expr : x));
      const probar = (es, extra = '', hav = null) => intentar(() => consulta(db, `${W} SELECT ${es.map((e, j) => `${e} AS ${comillas(etiqueta(items[j]))}`).join(', ')}, COUNT(*) AS ${comillas('filas del grupo')}${hav ? `, CASE WHEN (${hav}) THEN 1 ELSE 0 END AS __pasa` : ''} ${from}${filtro} GROUP BY ${es.join(', ')}${extra} ORDER BY ${es.join(', ')}`));
      let es = exprs;
      let tb = probar(es);
      if (!tb) { es = exprs.map((e) => sustituirAlias(e, a.alias)); tb = probar(es); }
      if (tb) {
        pasos.push({ fase: 'GROUP BY', ini: cl['GROUP BY'].ini, fin: cl['GROUP BY'].fin, tabla: tb, info: { grupos: tb.total, filas: filasAntes } });
        grupos = tb.total;
        // 4) HAVING: los grupos, con los que no pasan tachados.
        if (cl.HAVING) {
          const h = cl.HAVING.texto;
          const th = probar(es, '', h) || probar(es, '', sustituirAlias(h, a.alias));
          if (th) {
            const m = conMarca(th);
            pasos.push({ fase: 'HAVING', ini: cl.HAVING.ini, fin: cl.HAVING.fin, tabla: m.tabla, marcas: m.marcas, info: { antes: th.total, n: m.pasan } });
            grupos = m.pasan;
          }
        }
      }
    }

    // 5) SELECT (sin DISTINCT, ORDER BY ni LIMIT)
    const finSelect = cl['ORDER BY'] ? cl['ORDER BY'].ini : cl.LIMIT ? cl.LIMIT.ini : sql.length;
    const resto = cl.FROM ? sql.slice(cl.FROM.ini, finSelect) : sql.slice(cl.SELECT.fin, finSelect).replace(/^\s*$/, '');
    const listaSQL = a.lista;
    const textoSel = `${W} SELECT ${listaSQL} ${cl.FROM ? resto : ''}`;
    const agregados = /\b(count|sum|avg|min|max|total|group_concat|string_agg)\s*\(/i.test(listaSQL);
    const ventana = /\bover\s*[(\w]/i.test(listaSQL);
    const hayMas = a.distinct || cl['ORDER BY'] || cl.LIMIT;
    const tSel = hayMas ? intentar(() => consulta(db, textoSel)) : final;
    if (tSel) {
      pasos.push({
        fase: 'SELECT', ini: cl.SELECT.ini, fin: cl.SELECT.fin, tabla: tSel, final: !hayMas,
        info: { n: tSel.total, columnas: tSel.columnas.length, agregados, ventana, grupos: cl['GROUP BY'] ? grupos : null, sinFrom: !cl.FROM, filas: filasAntes },
      });
    }
    // 6) DISTINCT
    if (a.distinct) {
      const tb = (cl['ORDER BY'] || cl.LIMIT) ? intentar(() => consulta(db, `${W} SELECT DISTINCT ${listaSQL} ${cl.FROM ? resto : ''}`)) : final;
      if (tb) pasos.push({ fase: 'DISTINCT', ini: cl.SELECT.ini, fin: cl.SELECT.fin, tabla: tb, final: !(cl['ORDER BY'] || cl.LIMIT), info: { antes: tSel ? tSel.total : null, n: tb.total } });
    }
    // 7) ORDER BY
    if (cl['ORDER BY']) {
      const tb = cl.LIMIT ? intentar(() => consulta(db, sql.slice(0, cl.LIMIT.ini))) : final;
      if (tb) pasos.push({ fase: 'ORDER BY', ini: cl['ORDER BY'].ini, fin: cl['ORDER BY'].fin, tabla: tb, final: !cl.LIMIT, info: { criterio: etiqueta(cl['ORDER BY'].texto) } });
    }
    // 8) LIMIT
    if (cl.LIMIT) {
      const antes = pasos.length ? pasos[pasos.length - 1].tabla.total : null;
      pasos.push({ fase: 'LIMIT', ini: cl.LIMIT.ini, fin: cl.LIMIT.fin, tabla: final, final: true, info: { antes, n: final.total, texto: etiqueta(cl.LIMIT.texto) } });
    }
    // Pase lo que pase, el último paso es el resultado real.
    const ult = pasos[pasos.length - 1];
    if (!ult || !ult.final) pasos.push({ fase: 'RESULTADO', ini: 0, fin: sql.length, tabla: final, final: true });
    return pasos;
  }

  // ---------- Sentencias que cambian datos ----------
  function tablaAfectada(sql, verbo) {
    const nombre = '("[^"]+"|`[^`]+`|\\[[^\\]]+\\]|[\\p{L}_][\\p{L}\\p{N}_$]*)';
    const res = {
      INSERT: new RegExp(`^\\s*(?:INSERT|REPLACE)(?:\\s+OR\\s+\\w+)?\\s+INTO\\s+${nombre}`, 'iu'),
      REPLACE: new RegExp(`^\\s*REPLACE\\s+INTO\\s+${nombre}`, 'iu'),
      UPDATE: new RegExp(`^\\s*UPDATE(?:\\s+OR\\s+\\w+)?\\s+${nombre}`, 'iu'),
      DELETE: new RegExp(`^\\s*DELETE\\s+FROM\\s+${nombre}`, 'iu'),
      CREATE: new RegExp(`^\\s*CREATE\\s+(?:TEMP(?:ORARY)?\\s+)?(?:TABLE|VIEW)\\s+(?:IF\\s+NOT\\s+EXISTS\\s+)?${nombre}`, 'iu'),
      ALTER: new RegExp(`^\\s*ALTER\\s+TABLE\\s+${nombre}`, 'iu'),
    }[verbo];
    const limpio = sql.replace(/^(\s|--[^\n]*\n|\/\*[\s\S]*?\*\/)*/, '');
    const m = res && res.exec(limpio);
    if (!m) return null;
    let t = m[1];
    if (/^["`[]/.test(t)) t = t.slice(1, -1);
    if (verbo === 'ALTER') { const r = /RENAME\s+TO\s+("[^"]+"|[\p{L}_][\p{L}\p{N}_$]*)/iu.exec(limpio); if (r) t = r[1].replace(/^"|"$/g, ''); }
    return t;
  }

  function foto(db, tabla) {
    return intentar(() => consulta(db, `SELECT rowid AS __fila, * FROM ${comillas(tabla)}`, 2000))
      || intentar(() => consulta(db, `SELECT * FROM ${comillas(tabla)}`, 2000));
  }

  /** La tabla después del cambio, con las filas nuevas, cambiadas y borradas marcadas. */
  function compararFotos(antes, despues) {
    if (!despues) return null;
    const k = despues.columnas.indexOf('__fila');
    if (k < 0) return { tabla: { ...despues, filas: despues.filas.slice(0, MAX_FILAS_PASO) }, marcas: null };
    const sinFila = (f) => f.filter((_, j) => j !== k);
    if (!antes || antes.columnas.indexOf('__fila') < 0) return { tabla: { columnas: sinFila(despues.columnas), filas: despues.filas.slice(0, MAX_FILAS_PASO).map(sinFila), total: despues.total }, marcas: null };
    const quitar = (f) => f.filter((_, j) => j !== k);
    const previas = new Map(antes.filas.map((f) => [f[k], JSON.stringify(quitar(f))]));
    const vistas = new Set();
    const filas = [];
    const marcas = [];
    for (const f of despues.filas) {
      vistas.add(f[k]);
      const p = previas.get(f[k]);
      filas.push(quitar(f));
      marcas.push(p === undefined ? 'nueva' : p !== JSON.stringify(quitar(f)) ? 'cambiada' : '');
    }
    let borradas = 0;
    for (const f of antes.filas) {
      if (vistas.has(f[k])) continue;
      borradas++;
      // Mismas columnas antes y después: se pueden enseñar tachadas.
      if (antes.columnas.length === despues.columnas.length) { filas.push(quitar(f)); marcas.push('borrada'); }
    }
    const recorte = filas.length > MAX_FILAS_PASO;
    return { tabla: { columnas: despues.columnas.filter((_, j) => j !== k), filas: filas.slice(0, MAX_FILAS_PASO), total: despues.total }, marcas: marcas.slice(0, MAX_FILAS_PASO), borradas, recorte };
  }

  /**
   * Recorre el código sentencia a sentencia: { pasos: [...], error: { message, desde } | null, limitado }.
   * Cada paso: { fase, desde (inicio de la sentencia), ini, fin (dentro de la sentencia), tabla?, marcas?, info?, final? }.
   */
  function trazar(SQL, datos, codigo, capa = {}) {
    const db = capa.nuevaBase ? capa.nuevaBase() : new SQL.Database();
    try {
      db.run(datos);
    } catch (e) {
      db.close();
      return { pasos: [], error: { message: `Datos de ejemplo: ${e.message}`, desde: 0, interno: true } };
    }
    const pasos = [];
    let error = null;
    let limitado = false;
    const it = db.iterateStatements(codigo);
    let desde = 0;
    try {
      for (const stmt of it) {
        const resto = it.getRemainingSQL();
        const texto = stmt.getSQL();
        desde = Math.max(0, codigo.length - resto.length - texto.length);
        const sentencia = texto.replace(/;\s*$/, '');
        const primera = sinBlancos(fichas(sentencia))[0];
        const verbo = P(primera);
        const columnas = stmt.getColumnNames();
        if (columnas[0] === '__mdb' && capa.especial) {
          // Sentencia especial de la capa de MariaDB (SHOW, DESCRIBE, ALTER … MODIFY, SET…).
          stmt.step();
          const d = JSON.parse(stmt.get()[1]);
          stmt.free();
          const r = capa.especial(db, d);
          if (r.tabla) pasos.push({ fase: 'RESULTADO', desde, ini: 0, fin: sentencia.length, tabla: { columnas: r.tabla.columnas, filas: r.tabla.filas.slice(0, MAX_FILAS_PASO).map((f) => f.map(valor)), total: r.tabla.filas.length }, final: true, info: { verbo: d.orden } });
          else {
            const despues = r.tablaCambiada ? foto(db, r.tablaCambiada) : null;
            const cmp = despues ? compararFotos(null, despues) : null;
            pasos.push({ fase: 'CAMBIO', desde, ini: 0, fin: sentencia.length, tabla: cmp && cmp.tabla, marcas: null, info: { verbo: r.verbo, n: null, tabla: r.tablaCambiada || null, borradas: 0 } });
          }
          desde = codigo.length - resto.length;
          if (pasos.length >= MAX_PASOS) { limitado = true; break; }
          continue;
        }
        if (columnas.length) {
          const filas = [];
          let total = 0;
          while (stmt.step()) { total++; if (filas.length < MAX_FILAS_PASO) filas.push(stmt.get().map(valor)); }
          stmt.free();
          const final = { columnas, filas, total };
          const propios = verbo === 'SELECT' || verbo === 'WITH' ? pasosSelect(db, sentencia, final) : [{ fase: 'RESULTADO', ini: 0, fin: sentencia.length, tabla: final, final: true, info: { verbo } }];
          propios.forEach((p) => pasos.push({ ...p, desde }));
        } else {
          const v = verbo === 'REPLACE' ? 'INSERT' : verbo;
          const tabla = tablaAfectada(sentencia, v);
          const antes = tabla && ['INSERT', 'UPDATE', 'DELETE'].includes(v) ? foto(db, tabla) : null;
          stmt.step();
          const n = db.getRowsModified();
          stmt.free();
          const despues = tabla ? foto(db, tabla) : null;
          const cmp = despues ? compararFotos(antes, despues) : null;
          pasos.push({ fase: 'CAMBIO', desde, ini: 0, fin: sentencia.length, tabla: cmp && cmp.tabla, marcas: cmp && cmp.marcas, info: { verbo, n: ['INSERT', 'UPDATE', 'DELETE'].includes(v) ? n : null, tabla, borradas: cmp ? cmp.borradas : 0, objeto: (/^\s*(?:CREATE|DROP)\s+(?:TEMP(?:ORARY)?\s+|UNIQUE\s+)?(\w+)/i.exec(sentencia) || [])[1] } });
        }
        desde = codigo.length - resto.length;
        if (pasos.length >= MAX_PASOS) { limitado = true; break; }
      }
    } catch (e) {
      const resto = it.getRemainingSQL ? it.getRemainingSQL() : '';
      if (resto && codigo.endsWith(resto)) desde = Math.max(desde, codigo.length - resto.length);
      error = { message: e.message, desde, mdb: e.mdb };
    }
    db.close();
    return { pasos, error, limitado };
  }

  const api = { fichas, analizar, trazar, sustituirAlias };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else raiz.SQLTraza = api;
}(typeof self !== 'undefined' ? self : globalThis));
