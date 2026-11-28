// Resaltado para HTML, CSS, JavaScript y Java, sin dependencias nuevas:
//  - tokensDe(linea, lenguaje) → [[clase, texto], …] para los fragmentos de solo lectura
//  - modos sencillos de CodeMirror 5 («luna-html», «luna-css», «luna-js», «luna-java»)
// Usa las mismas clases que el resaltado de Python (tk-kw, tk-str, tk-com, tk-num, tk-fn).

const KW = {
  js: 'let const var function return if else for while do break continue switch case default new class extends this typeof instanceof in of try catch finally throw null undefined true false async await',
  java: 'public private protected static final void class interface extends implements new return if else for while do break continue switch case default this super null true false try catch finally throw throws import package int double float long short byte char boolean String',
};
const FN = {
  js: 'console log prompt alert Math parseInt parseFloat Number String Array Object length push pop map filter forEach join toUpperCase toLowerCase',
  java: 'System out println print printf Scanner nextInt nextLine nextDouble Math Integer Double parseInt length charAt equals ArrayList',
};
const conjunto = (s) => new Set(s.split(' '));
const KWS = { js: conjunto(KW.js), java: conjunto(KW.java) };
const FNS = { js: conjunto(FN.js), java: conjunto(FN.java) };

const RE = {
  js: /(\/\/.*$)|(\/\*.*?(?:\*\/|$))|("(?:[^"\\]|\\.)*"?|'(?:[^'\\]|\\.)*'?|`(?:[^`\\]|\\.)*`?)|(___)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)/g,
  java: /(\/\/.*$)|(\/\*.*?(?:\*\/|$))|("(?:[^"\\]|\\.)*"?|'(?:[^'\\]|\\.)*'?)|(___)|(\b\d+(?:\.\d+)?[dfL]?\b)|([A-Za-z_$][\w$]*)/g,
  css: /(\/\*.*?(?:\*\/|$))|("(?:[^"\\]|\\.)*"?|'(?:[^'\\]|\\.)*'?)|(___)|(#[0-9a-fA-F]{3,8}\b|-?\b\d+(?:\.\d+)?(?:px|rem|em|%|vh|vw|s|ms)?\b)|([a-z-]+)(?=\s*:)|([.#]?[A-Za-z][\w-]*)/g,
  html: /(<!--.*?(?:-->|$))|(<\/?[A-Za-z][\w-]*|\/?>)|("(?:[^"]*)"?|'(?:[^']*)'?)|(___)|([A-Za-z-]+)(?==)/g,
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
  for (const lang of ['js', 'java', 'css', 'html']) {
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
