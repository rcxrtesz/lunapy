// Ejecuta el programa JavaScript de la alumna en un Web Worker: sin acceso a la página,
// al almacenamiento de la app ni a la red de la app. Un worker nuevo por ejecución, así nada
// se queda «pegado» entre programas y un bucle infinito se corta terminando el worker.
//   entrada: { code, stdin: [...] }   salida: { status, segs, error, prompt }

class NecesitaDato extends Error {
  constructor(pregunta) { super('need_input'); this.pregunta = pregunta; }
}

const MAX = 20000; // caracteres de salida
const MAX_PASOS = 1500; // pasos del visualizador

class LimitePasos extends Error {}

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
  // ---- Paso a paso (solo si el código viene instrumentado por js-traza.js) ----
  const PRINCIPAL = e.data.principal || 'Programa principal';
  const steps = e.data.traza ? [] : null;
  const pila = [];
  let globales = null;
  const SIN_VALOR = {};
  const tamSalida = () => segs.reduce((a, [, x]) => a + x.length, 0);
  const tipoDe = (v) => (v === null ? 'null' : Array.isArray(v) ? 'Array' : typeof v === 'object' ? (v.constructor && v.constructor.name) || 'Object' : typeof v);
  const reprDe = (v) => {
    const r = typeof v === 'function' ? `<función ${v.name || 'anónima'}>` : formatear(v, true);
    return r.length > 80 ? `${r.slice(0, 79)}…` : r;
  };
  const leer = (get) => {
    let o = {};
    try { o = get(); } catch { /* */ }
    return Object.entries(o).filter(([, v]) => v !== SIN_VALOR).map(([name, v]) => ({ name, type: tipoDe(v), repr: reprDe(v) }));
  };
  // Marcos como en Python: uno por llamada a función (de fuera hacia dentro); los bloques
  // (let/const de un if o un for) se suman al marco de su función.
  const marcos = () => {
    const out = [];
    for (const m of pila) {
      if (m.tipo === 'f' || !out.length) out.push({ name: m.nombre ? `${m.nombre}()` : PRINCIPAL, vars: leer(m.get) });
      else {
        const f = out[out.length - 1];
        leer(m.get).forEach((v) => { f.vars = f.vars.filter((w) => w.name !== v.name).concat(v); });
      }
    }
    return out;
  };
  if (steps) {
    self.__v = (f) => { try { return f(); } catch { return SIN_VALOR; } };
    self.__ent = (tipo, nombre, get) => { pila.push({ tipo, nombre, get }); if (!globales) globales = get; };
    self.__sal = () => { pila.pop(); };
    self.__p = (linea) => {
      if (steps.length >= MAX_PASOS) throw new LimitePasos();
      steps.push({ line: linea, frames: marcos(), out: tamSalida() });
    };
  }
  const fin = (extra = {}) => {
    if (!steps) return {};
    const final = { line: extra.line || null, frames: [{ name: PRINCIPAL, vars: globales ? leer(globales) : [] }], out: tamSalida(), end: true };
    if (extra.error) final.error = extra.error;
    steps.push(final);
    return { steps, limit: MAX_PASOS };
  };
  // ---- Asincronía: temporizadores y promesas ----
  // El programa no ha terminado hasta que no quedan temporizadores pendientes (setTimeout,
  // setInterval, el fetch de práctica…). Un error dentro de un callback o una promesa
  // rechazada sin capturar acaban el programa igual que un error normal.
  const T = { set: self.setTimeout.bind(self), clear: self.clearTimeout.bind(self), setI: self.setInterval.bind(self), clearI: self.clearInterval.bind(self) };
  const pendientes = new Set();
  let fallo = null;
  const proteger = (cb) => (...a) => { if (fallo) return; try { if (typeof cb === 'function') cb(...a); } catch (err) { fallo = err; } };
  self.setTimeout = (cb, ms = 0, ...a) => { const id = T.set(() => { pendientes.delete(id); proteger(cb)(...a); }, ms); pendientes.add(id); return id; };
  self.clearTimeout = (id) => { pendientes.delete(id); T.clear(id); };
  self.setInterval = (cb, ms = 0, ...a) => { const id = T.setI(proteger(cb), Math.max(ms, 10), ...a); pendientes.add(id); return id; };
  self.clearInterval = (id) => { pendientes.delete(id); T.clearI(id); };
  self.addEventListener('unhandledrejection', (ev) => { ev.preventDefault(); if (!fallo) fallo = ev.reason; });
  if (e.data.fetch) Object.defineProperty(self, 'fetch', { value: (0, eval)(e.data.fetch), configurable: true, writable: true });

  const terminar = (err) => {
    if (err instanceof NecesitaDato) return self.postMessage({ status: 'need_input', segs, prompt: err.pregunta, ...fin() });
    if (err instanceof LimitePasos) return self.postMessage({ status: 'trace_limit', segs, ...fin() });
    if (err && err.message === '__LIMITE__') return self.postMessage({ status: 'error', segs, error: { name: 'Limite', message: '' }, ...fin() });
    const m = /programa\.js:(\d+):(\d+)/.exec((err && err.stack) || '');
    const error = { name: (err && err.name) || 'Error', message: (err && err.message) || String(err), line: m ? +m[1] : null };
    // El error se explica en el hilo principal; el paso final lleva su línea.
    return self.postMessage({ status: 'error', segs, error, ...fin({ line: error.line, error }) });
  };
  try {
    (0, eval)(`${code}\n//# sourceURL=programa.js`);
  } catch (err) {
    return terminar(err);
  }
  (async () => {
    const tic = () => new Promise((r) => T.set(r, 0));
    await tic();
    while (pendientes.size && !fallo) await tic();
    await tic();
    if (fallo) return terminar(fallo);
    self.postMessage({ status: 'done', segs, ...fin() });
  })();
};
