// JavaScript con página (curso de JavaScript, módulos del DOM): el programa de la alumna se
// ejecuta DENTRO de una página HTML, en un iframe aislado (sandbox="allow-scripts allow-forms",
// sin allow-same-origin: no puede tocar la app, su almacenamiento ni sus cookies).
//
// El iframe lleva un «arnés» que va antes del programa:
//   - console.log/warn/error → se envían a Moonix con postMessage (consola en vivo).
//   - errores y promesas rechazadas → se envían con su línea (relativa al programa).
//   - fetch simulado (datos de práctica, sin red: ver API_PRACTICA).
//   - al comprobar: recibe acciones (clic, escribir, enviar, tecla) y reglas sobre el DOM,
//     las ejecuta y devuelve el resultado.
//
//   spec (comprobar) = {
//     pagina,                                   // la página HTML (solo lectura para la alumna)
//     casos: [{ label, acciones: [{ click: '#b' } | { escribir: ['#c', 'hola'] } | { enviar: 'form' }
//                                 | { tecla: ['#c', 'Enter'] } | { esperar: 300 }],
//               dom: [{ selector, min, max, text, textIncludes, attr, attrValue, valor, clase,
//                       sinClase, visible, style: { prop: valor }, msg, category, label }],
//               out_lines: [...] }],          // (opcional) salida de console.log esperada
//     must, blanks, misconceptions: [{ out_contains, title, msg }],
//   }
import { parse } from '../../vendor/acorn/acorn.js';

// API de práctica para fetch(): respuestas fijas, sin salir a internet.
export const API_PRACTICA = {
  base: 'https://api.moonix.test',
  rutas: {
    '/gatos': [
      { id: 1, nombre: 'Luna', edad: 3, color: 'negro' },
      { id: 2, nombre: 'Sol', edad: 5, color: 'naranja' },
      { id: 3, nombre: 'Nube', edad: 1, color: 'blanco' },
    ],
    '/gatos/1': { id: 1, nombre: 'Luna', edad: 3, color: 'negro' },
    '/gatos/2': { id: 2, nombre: 'Sol', edad: 5, color: 'naranja' },
    '/gatos/3': { id: 3, nombre: 'Nube', edad: 1, color: 'blanco' },
    '/tiempo/madrid': { ciudad: 'Madrid', temperatura: 18, cielo: 'soleado' },
    '/tiempo/oslo': { ciudad: 'Oslo', temperatura: -2, cielo: 'nieve' },
    '/tiempo/lima': { ciudad: 'Lima', temperatura: 22, cielo: 'nublado' },
    '/frases': ['Programar es pensar con las manos.', 'Un error es una pista, no un fracaso.', 'Paso a paso se llega lejos.'],
    '/tareas': [
      { id: 1, titulo: 'Repasar los arrays', hecha: true },
      { id: 2, titulo: 'Hacer el reto del módulo 7', hecha: false },
      { id: 3, titulo: 'Leer sobre fetch', hecha: false },
    ],
  },
};

/** Código (como texto) del fetch simulado: se usa en el worker y en las páginas. */
export const FETCH_SIMULADO = `(() => {
  const API = ${JSON.stringify(API_PRACTICA)};
  const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
  return async function fetch(url) {
    url = String(url);
    await esperar(150);
    if (!url.startsWith(API.base)) throw new TypeError('Failed to fetch');
    const ruta = url.slice(API.base.length).replace(/\\/+$/, '').toLowerCase() || '/';
    const ok = Object.prototype.hasOwnProperty.call(API.rutas, ruta);
    const cuerpo = ok ? JSON.stringify(API.rutas[ruta]) : JSON.stringify({ error: 'No encontrado' });
    return {
      ok, status: ok ? 200 : 404, statusText: ok ? 'OK' : 'Not Found', url,
      json: async () => JSON.parse(cuerpo),
      text: async () => cuerpo,
    };
  };
})()`;

// El arnés que va dentro del iframe (se inserta como <script> antes del programa).
const ARNES = `
(() => {
  const enviar = (m) => parent.postMessage(Object.assign({ __moonix: true }, m), '*');
  const LIMITE = 20000; let tam = 0;
  const fmt = (v, dentro, prof) => {
    prof = prof || 0;
    if (typeof v === 'string') return dentro ? "'" + v + "'" : v;
    if (v === null) return 'null';
    if (v === undefined) return 'undefined';
    if (typeof v === 'function') return '[Function: ' + (v.name || 'anónima') + ']';
    if (typeof v !== 'object') return String(v);
    if (v instanceof Element) return '<' + v.tagName.toLowerCase() + (v.id ? '#' + v.id : '') + (v.classList.length ? '.' + [...v.classList].join('.') : '') + '>';
    if (prof > 3) return Array.isArray(v) ? '[Array]' : '[Object]';
    if (Array.isArray(v) || v instanceof NodeList || v instanceof HTMLCollection) return '[' + [...v].map((x) => fmt(x, true, prof + 1)).join(', ') + ']';
    if (v instanceof Error) return v.name + ': ' + v.message;
    const k = Object.keys(v);
    return '{' + (k.length ? ' ' + k.map((c) => c + ': ' + fmt(v[c], true, prof + 1)).join(', ') + ' ' : '') + '}';
  };
  const salida = [];
  const log = (tipo) => (...a) => {
    const s = a.map((x) => fmt(x)).join(' ') + '\\n';
    tam += s.length; if (tam > LIMITE) return;
    salida.push([tipo, s]);
    enviar({ tipo: 'log', clase: tipo, texto: s });
  };
  console.log = console.info = console.debug = log('out');
  console.warn = console.error = log('err');
  let error = null;
  const OFFSET = __OFFSET__;
  const avisar = (err, linea) => {
    if (error) return;
    error = { name: (err && err.name) || 'Error', message: (err && err.message) || String(err), line: linea ? Math.max(1, linea - OFFSET) : null };
    enviar({ tipo: 'error', error });
  };
  window.addEventListener('error', (e) => { avisar(e.error || { name: 'Error', message: e.message }, e.lineno); });
  window.addEventListener('unhandledrejection', (e) => {
    const err = e.reason;
    const m = /:(\\d+):\\d+\\)?\\s*$/m.exec((err && err.stack) || '');
    avisar(err, m ? Number(m[1]) : null);
  });
  window.__vueltas = 0;
  window.fetch = ${FETCH_SIMULADO};
  window.alert = (m) => log('out')(m);
  window.prompt = () => null;
  // ---- Comprobación: acciones y reglas ----
  const pausa = (ms) => new Promise((r) => setTimeout(r, ms));
  // Ceder el turno sin temporizadores (los navegadores frenan los timers de las páginas ocultas).
  const tick = () => new Promise((r) => { const c = new MessageChannel(); c.port1.onmessage = () => r(); c.port2.postMessage(0); });
  const ticks = async (n) => { for (let i = 0; i < n; i++) await tick(); };
  const normal = (s) => String(s || '').replace(/\\s+/g, ' ').trim();
  const visible = (e) => { const c = getComputedStyle(e); return !e.hidden && c.display !== 'none' && c.visibility !== 'hidden'; };
  const calculado = (prop, valor) => { const p = document.createElement('div'); document.body.appendChild(p); p.style.setProperty(prop, valor); const v = getComputedStyle(p).getPropertyValue(prop); p.remove(); return v; };
  async function accion(a) {
    if (a.esperar) return pausa(a.esperar);
    const sel = a.click || a.enviar || (a.escribir && a.escribir[0]) || (a.tecla && a.tecla[0]);
    const el = document.querySelector(sel);
    if (!el) throw new Error('NOEL:' + sel);
    if (a.click) el.click();
    else if (a.escribir) { el.focus(); el.value = a.escribir[1]; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); }
    else if (a.enviar) { if (el.requestSubmit) el.requestSubmit(); else el.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); }
    else if (a.tecla) { for (const t of ['keydown', 'keyup']) el.dispatchEvent(new KeyboardEvent(t, { key: a.tecla[1], bubbles: true, cancelable: true })); }
    await ticks(3);
  }
  function regla(r) {
    const els = [...document.querySelectorAll(r.selector)];
    if (els.length < (r.min == null ? 1 : r.min)) return false;
    if (r.max != null && els.length > r.max) return false;
    if (!els.length) return true;
    if (r.text != null && !els.some((e) => normal(e.textContent) === r.text)) return false;
    if (r.textIncludes != null && !els.some((e) => e.textContent.toLowerCase().includes(r.textIncludes.toLowerCase()))) return false;
    if (r.textos != null && JSON.stringify(els.map((e) => normal(e.textContent))) !== JSON.stringify(r.textos)) return false;
    if (r.attr && !els.some((e) => e.hasAttribute(r.attr) && (r.attrValue == null || e.getAttribute(r.attr) === r.attrValue))) return false;
    if (r.valor != null && !els.some((e) => e.value === r.valor)) return false;
    if (r.clase && !els.some((e) => e.classList.contains(r.clase))) return false;
    if (r.sinClase && els.some((e) => e.classList.contains(r.sinClase))) return false;
    if (r.visible === true && !els.some(visible)) return false;
    if (r.visible === false && els.some(visible)) return false;
    if (r.style) for (const [p, v] of Object.entries(r.style)) { const x = calculado(p, v); if (!els.some((e) => getComputedStyle(e).getPropertyValue(p) === x)) return false; }
    return true;
  }
  window.addEventListener('message', async (e) => {
    if (e.source !== parent || !e.data || !e.data.__moonixCaso) return;
    const { acciones, dom } = e.data.__moonixCaso;
    let falta = null;
    try { for (const a of acciones || []) { if (error) break; await accion(a); } } catch (err) { if (String(err.message).startsWith('NOEL:')) falta = err.message.slice(5); else avisar(err); }
    if (e.data.espera) await pausa(e.data.espera); else await ticks(4);
    const resultados = falta ? [] : (dom || []).map((r) => { try { return regla(r); } catch { return false; } });
    enviar({ tipo: 'resultado', resultados, falta, error, salida: salida.filter(([k]) => k === 'out').map(([, s]) => s).join('') });
  });
  window.addEventListener('load', () => ticks(2).then(() => enviar({ tipo: 'listo' })));
})();
`;

// El programa corre en el mismo hilo que la app: un bucle infinito la congelaría. Cada bucle
// lleva un contador (solo se INSERTA texto en la misma línea: los números de línea no cambian).
const VUELTAS = 'if(++window.__vueltas>3e6)throw new RangeError("__BUCLE__");';
export function protegerBucles(code) {
  let ast;
  try { ast = parse(code, { ecmaVersion: 'latest', sourceType: 'script', allowAwaitOutsideFunction: true }); } catch { return code; }
  const inserciones = [];
  const visitar = (n) => {
    if (!n || typeof n !== 'object') return;
    if (Array.isArray(n)) { n.forEach(visitar); return; }
    if (/^(For|ForIn|ForOf|While|DoWhile)Statement$/.test(n.type) && n.body) {
      if (n.body.type === 'BlockStatement') inserciones.push([n.body.start + 1, VUELTAS]);
      else { inserciones.push([n.body.start, `{${VUELTAS}`]); inserciones.push([n.body.end, '}']); }
    }
    for (const k of Object.keys(n)) if (k !== 'loc') visitar(n[k]);
  };
  visitar(ast);
  inserciones.sort((a, b) => b[0] - a[0]);
  let out = code;
  for (const [pos, txt] of inserciones) out = out.slice(0, pos) + txt + out.slice(pos);
  return out;
}

/** Página + programa: el arnés al principio del <head> y el programa al final del <body>. */
export function componerPaginaJS(code, pagina) {
  const prog = protegerBucles(code).replace(/<\/script/gi, '<\\/script');
  const conArnes = (html, offset) => html.replace('__ARNES__', `<script>${ARNES.replace('__OFFSET__', String(offset))}</script>`);
  let html = /<head[^>]*>/i.test(pagina) ? pagina.replace(/<head[^>]*>/i, (m) => `${m}__ARNES__`) : `__ARNES__${pagina}`;
  const marca = '__PROGRAMA__';
  html = /<\/body>/i.test(html) ? html.replace(/<\/body>/i, `<script>\n${marca}</script>\n</body>`) : `${html}\n<script>\n${marca}</script>`;
  // Línea donde empieza el programa (para que los errores digan la línea de la alumna).
  const antes = html.slice(0, html.indexOf(marca)).replace('__ARNES__', `<script>${ARNES}</script>`);
  const offset = antes.split('\n').length - 1;
  return conArnes(html, offset).replace(marca, prog);
}

/** Ejecuta un caso en un iframe invisible y devuelve { resultados, falta, error, salida }. */
export function ejecutarCaso(code, pagina, caso, { limite = 10000 } = {}) {
  return new Promise((resolve) => {
    const f = document.createElement('iframe');
    f.setAttribute('sandbox', 'allow-scripts allow-forms');
    f.setAttribute('aria-hidden', 'true');
    f.tabIndex = -1;
    f.style.cssText = 'position:fixed;left:-10000px;top:0;width:800px;height:600px;border:0;visibility:hidden';
    let error = null;
    let listos = 0;
    const fin = (r) => { clearTimeout(timer); window.removeEventListener('message', oir); f.remove(); resolve(r); };
    const timer = setTimeout(() => fin({ resultados: [], error: error || { name: 'Timeout' }, salida: '' }), limite);
    const oir = (e) => {
      if (e.source !== f.contentWindow || !e.data || !e.data.__moonix) return;
      if (e.data.tipo === 'error') error = e.data.error;
      // Un segundo «listo» es que la página se ha recargado (un formulario enviado sin preventDefault).
      if (e.data.tipo === 'listo' && listos++) { fin({ resultados: [], recarga: true, salida: '' }); return; }
      if (e.data.tipo === 'listo') f.contentWindow.postMessage({ __moonixCaso: { acciones: caso.acciones || [], dom: caso.dom || [] }, espera: caso.espera }, '*');
      if (e.data.tipo === 'resultado') fin(e.data);
    };
    window.addEventListener('message', oir);
    f.srcdoc = componerPaginaJS(code, pagina);
    document.body.appendChild(f);
  });
}
