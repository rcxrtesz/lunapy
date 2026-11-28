// Ejecuta el programa JavaScript de la alumna en un Web Worker: sin acceso a la página,
// al almacenamiento de la app ni a la red de la app. Un worker nuevo por ejecución, así nada
// se queda «pegado» entre programas y un bucle infinito se corta terminando el worker.
//   entrada: { code, stdin: [...] }   salida: { status, segs, error, prompt }

class NecesitaDato extends Error {
  constructor(pregunta) { super('need_input'); this.pregunta = pregunta; }
}

const MAX = 20000; // caracteres de salida

function formatear(v, dentro = false, prof = 0) {
  if (typeof v === 'string') return dentro ? `'${v}'` : v;
  if (v === null) return 'null';
  if (v === undefined) return 'undefined';
  if (typeof v === 'function') return `[Function: ${v.name || 'anónima'}]`;
  if (typeof v === 'bigint') return `${v}n`;
  if (typeof v !== 'object') return String(v);
  if (prof > 3) return Array.isArray(v) ? '[Array]' : '[Object]';
  if (Array.isArray(v)) return `[${v.map((x) => formatear(x, true, prof + 1)).join(', ')}]`;
  if (v instanceof Error) return `${v.name}: ${v.message}`;
  if (v instanceof Map) return `Map(${v.size}) {${[...v].map(([k, x]) => `${formatear(k, true, prof + 1)} => ${formatear(x, true, prof + 1)}`).join(', ')}}`;
  if (v instanceof Set) return `Set(${v.size}) {${[...v].map((x) => formatear(x, true, prof + 1)).join(', ')}}`;
  const claves = Object.keys(v);
  const nombre = v.constructor && v.constructor !== Object ? `${v.constructor.name} ` : '';
  return `${nombre}{${claves.length ? ` ${claves.map((k) => `${/^[A-Za-z_$][\w$]*$/.test(k) ? k : `'${k}'`}: ${formatear(v[k], true, prof + 1)}`).join(', ')} ` : ''}}`;
}

self.onmessage = (e) => {
  const { code, stdin } = e.data;
  const segs = [];
  let size = 0;
  const add = (kind, s) => {
    size += s.length;
    if (size > MAX) throw new Error('__LIMITE__');
    if (segs.length && segs[segs.length - 1][0] === kind) segs[segs.length - 1][1] += s;
    else segs.push([kind, s]);
  };
  const datos = [...(stdin || [])];
  const log = (...a) => add('out', a.map((x) => formatear(x)).join(' ') + '\n');
  const consola = {
    log, info: log, debug: log,
    warn: (...a) => add('err', a.map((x) => formatear(x)).join(' ') + '\n'),
    error: (...a) => add('err', a.map((x) => formatear(x)).join(' ') + '\n'),
    table: (x) => log(x),
    clear: () => {},
  };
  Object.defineProperty(self, 'console', { value: consola, configurable: true, writable: true });
  self.prompt = (pregunta = '') => {
    if (!datos.length) throw new NecesitaDato(String(pregunta));
    const v = datos.shift();
    add('prompt', String(pregunta)); // el texto de la pregunta no cuenta como salida al comprobar
    add('in', v + '\n');
    return v;
  };
  self.alert = (m = '') => add('out', formatear(m) + '\n');
  // Sin red ni importaciones: la práctica no las necesita y así el programa no sale del worker.
  ['fetch', 'XMLHttpRequest', 'WebSocket', 'importScripts', 'EventSource', 'indexedDB', 'caches'].forEach((k) => {
    try { Object.defineProperty(self, k, { value: undefined, configurable: true }); } catch { /* */ }
  });
  try {
    (0, eval)(`${code}\n//# sourceURL=programa.js`);
    self.postMessage({ status: 'done', segs });
  } catch (err) {
    if (err instanceof NecesitaDato) return self.postMessage({ status: 'need_input', segs, prompt: err.pregunta });
    if (err && err.message === '__LIMITE__') return self.postMessage({ status: 'error', segs, error: { name: 'Limite', message: '' } });
    const m = /programa\.js:(\d+):(\d+)/.exec((err && err.stack) || '');
    self.postMessage({ status: 'error', segs, error: { name: (err && err.name) || 'Error', message: (err && err.message) || String(err), line: m ? +m[1] : null } });
  }
};
