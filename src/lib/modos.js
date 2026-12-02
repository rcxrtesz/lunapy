// Resaltado para HTML, CSS, JavaScript, SQL y Java, sin dependencias nuevas:
//  - tokensDe(linea, lenguaje) → [[clase, texto], …] para los fragmentos de solo lectura
//  - modos sencillos de CodeMirror 5 («luna-html», «luna-css», «luna-js», «luna-sql», «luna-java»)
// Usa las mismas clases que el resaltado de Python (tk-kw, tk-str, tk-com, tk-num, tk-fn).

const KW = {
  js: 'let const var function return if else for while do break continue switch case default new class extends this typeof instanceof in of try catch finally throw null undefined true false async await',
  java: 'public private protected static final void class interface extends implements new return if else for while do break continue switch case default this super null true false try catch finally throw throws import package int double float long short byte char boolean String',
  // SQL no distingue mayúsculas: se comparan en mayúsculas.
  sql: 'SELECT DISTINCT FROM WHERE AND OR NOT IN IS NULL LIKE BETWEEN ORDER BY ASC DESC LIMIT OFFSET AS JOIN INNER LEFT RIGHT FULL OUTER CROSS ON USING GROUP HAVING UNION ALL INTERSECT EXCEPT EXISTS CASE WHEN THEN ELSE END WITH RECURSIVE INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE VIEW INDEX UNIQUE PRIMARY KEY FOREIGN REFERENCES DEFAULT CHECK CONSTRAINT DROP ALTER ADD COLUMN RENAME TO IF BEGIN COMMIT ROLLBACK TRANSACTION INTEGER TEXT REAL BLOB NUMERIC OVER PARTITION ROWS RANGE PRECEDING FOLLOWING CURRENT ROW TRUE FALSE ESCAPE COLLATE NOCASE AUTOINCREMENT PRAGMA REPLACE',
};
const FN = {
  js: 'console log prompt alert Math parseInt parseFloat Number String Array Object length push pop map filter forEach join toUpperCase toLowerCase',
  java: 'System out println print printf Scanner nextInt nextLine nextDouble Math Integer Double parseInt length charAt equals ArrayList',
  sql: 'COUNT SUM AVG MIN MAX ROUND ABS LENGTH UPPER LOWER TRIM LTRIM RTRIM SUBSTR SUBSTRING REPLACE INSTR COALESCE IFNULL NULLIF IIF CAST DATE TIME DATETIME JULIANDAY STRFTIME NOW ROW_NUMBER RANK DENSE_RANK NTILE LAG LEAD FIRST_VALUE LAST_VALUE GROUP_CONCAT TOTAL RANDOM PRINTF FORMAT CONCAT CONCAT_WS',
};
const conjunto = (s) => new Set(s.split(' '));
const KWS = { js: conjunto(KW.js), java: conjunto(KW.java), sql: conjunto(KW.sql) };
const FNS = { js: conjunto(FN.js), java: conjunto(FN.java), sql: conjunto(FN.sql) };

const RE = {
  js: /(\/\/.*$)|(\/\*.*?(?:\*\/|$))|("(?:[^"\\]|\\.)*"?|'(?:[^'\\]|\\.)*'?|`(?:[^`\\]|\\.)*`?)|(___)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)/g,
  java: /(\/\/.*$)|(\/\*.*?(?:\*\/|$))|("(?:[^"\\]|\\.)*"?|'(?:[^'\\]|\\.)*'?)|(___)|(\b\d+(?:\.\d+)?[dfL]?\b)|([A-Za-z_$][\w$]*)/g,
  css: /(\/\*.*?(?:\*\/|$))|("(?:[^"\\]|\\.)*"?|'(?:[^'\\]|\\.)*'?)|(___)|(#[0-9a-fA-F]{3,8}\b|-?\b\d+(?:\.\d+)?(?:px|rem|em|%|vh|vw|s|ms)?\b)|([a-z-]+)(?=\s*:)|([.#]?[A-Za-z][\w-]*)/g,
  html: /(<!--.*?(?:-->|$))|(<\/?[A-Za-z][\w-]*|\/?>)|("(?:[^"]*)"?|'(?:[^']*)'?)|(___)|([A-Za-z-]+)(?==)/g,
  sql: /(--.*$)|(\/\*.*?(?:\*\/|$))|('(?:[^']|'')*'?)|(___)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][\w]*)/g,
};

/** Tokens de una línea: [[clase o null, texto]]. */
export function tokensDe(line, lang) {
  const out = [];
  let last = 0;
  const re = RE[lang];
  re.lastIndex = 0;
  line.replace(re, (m, ...g) => {
    const idx = g[g.length - 2];
    if (idx > last) out.push([null, line.slice(last, idx)]);
    let cls = null;
    if (lang === 'html') cls = g[0] ? 'com' : g[1] ? 'kw' : g[2] ? 'str' : g[3] ? 'blank' : g[4] ? 'fn' : null;
    else if (lang === 'css') cls = g[0] ? 'com' : g[1] ? 'str' : g[2] ? 'blank' : g[3] ? 'num' : g[4] ? 'fn' : g[5] ? 'kw' : null;
    else if (lang === 'sql') cls = g[0] || g[1] ? 'com' : g[2] ? 'str' : g[3] ? 'blank' : g[4] ? 'num' : g[5] ? (KWS.sql.has(m.toUpperCase()) ? 'kw' : FNS.sql.has(m.toUpperCase()) ? 'fn' : null) : null;
    else cls = g[0] || g[1] ? 'com' : g[2] ? 'str' : g[3] ? 'blank' : g[4] ? 'num' : g[5] ? (KWS[lang].has(m) ? 'kw' : FNS[lang].has(m) ? 'fn' : null) : null;
    out.push([cls, m]);
    last = idx + m.length;
    return m;
  });
  if (last < line.length) out.push([null, line.slice(last)]);
  return out;
}

const CM_CLASE = { kw: 'keyword', str: 'string', com: 'comment', num: 'number', fn: 'builtin', blank: 'error' };

/** Registra los modos en CodeMirror (si está cargado). Estado por línea: nada (comentarios de una línea). */
export function registrarModos(CM) {
  if (!CM || CM.modes['luna-js']) return;
  for (const lang of ['js', 'java', 'css', 'html', 'sql']) {
    CM.defineMode(`luna-${lang}`, () => ({
      token(stream) {
        if (stream.sol()) stream.lineTokens = tokensDe(stream.string, lang);
        const toks = stream.lineTokens || [];
        let pos = 0;
        for (const [cls, txt] of toks) {
          if (pos + txt.length > stream.pos) {
            stream.pos = pos + txt.length;
            return cls ? CM_CLASE[cls] : null;
          }
          pos += txt.length;
        }
        stream.skipToEnd();
        return null;
      },
    }));
  }
}
