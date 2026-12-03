import { html, useEffect, useRef, useState, useCallback } from '../lib/ui.js';
import { Icon } from '../lib/icons.js';
import { highlightLine } from '../lib/highlight.js';
import { engine, newSeed } from '../engine/python.js';
import { actions } from '../state/store.js';
import { registrarEjecucion, abrirAsistente } from '../lib/asistente.js';
import { t } from '../lib/i18n.js';
import { CURSO, PYTHON, WEB, QUIEN } from '../lib/curso.js';
import { registrarModos } from '../lib/modos.js';

/** Código de solo lectura con resaltado y marcas de línea. */
export function CodeView({ code, next = null, prev = null, errLine = null, lang, rango = null }) {
  const lines = code.split('\n');
  return html`<pre class="code-pre"><code>${lines.map((ln, i) => {
    const n = i + 1;
    // `rango` = [desde, hasta]: varias líneas resaltadas a la vez (una cláusula de SQL); la flecha va en la primera.
    const enRango = rango && n > rango[0] && n <= rango[1];
    const cls = n === errLine ? 'errline' : n === next || enRango ? 'next' : n === prev ? 'prev' : '';
    return html`<div class=${`code-line ${cls}`} key=${n}>
      <span class="marker">${n === next ? '➜' : ''}</span>
      <span class="ln">${n}</span>
      <span class="lc" dangerouslySetInnerHTML=${{ __html: highlightLine(ln, lang) || ' ' }} />
    </div>`;
  })}</code></pre>`;
}

/** Editor real (CodeMirror 5): resaltado, sangría automática, números de línea. */
const LONG_PROGRAM = 300; // líneas a partir de las cuales el editor deja de dibujar todo el documento

export function Editor({ value, onChange, onRun, errorLine = null, minLines = 5, label = t('Editor de código', 'Code editor'), modo = CURSO.modo }) {
  const host = useRef(null);
  const cm = useRef(null);
  const cbs = useRef({});
  const emitted = useRef(null); // último valor que el editor comunicó con onChange
  cbs.current = { onChange, onRun };

  useEffect(() => {
    const CM = window.CodeMirror;
    if (!CM || !host.current) return undefined;
    registrarModos(CM);
    const ed = CM(host.current, {
      value: value || '',
      mode: modo,
      lineNumbers: true,
      indentUnit: PYTHON || CURSO.id === 'java' ? 4 : 2,
      tabSize: PYTHON || CURSO.id === 'java' ? 4 : 2,
      smartIndent: true,
      matchBrackets: true,
      autoCloseBrackets: true,
      viewportMargin: Infinity,
      screenReaderLabel: label,
      extraKeys: {
        Tab: (c) => (c.somethingSelected() ? c.indentSelection('add') : c.replaceSelection(PYTHON || CURSO.id === 'java' ? '    ' : '  ', 'end')),
        'Shift-Tab': (c) => c.indentSelection('subtract'),
        'Ctrl-Enter': () => cbs.current.onRun && cbs.current.onRun(),
        'Cmd-Enter': () => cbs.current.onRun && cbs.current.onRun(),
        Esc: (c) => c.getInputField().blur(), // permite salir del editor con el teclado
      },
    });
    if (minLines <= 2) host.current.classList.add('cm-compact');
    const fitViewport = () => {
      // Con programas largos se dibujan solo las líneas visibles (más margen): escribir sigue siendo fluido.
      const margin = ed.lineCount() > LONG_PROGRAM ? 40 : Infinity;
      if (ed.getOption('viewportMargin') !== margin) ed.setOption('viewportMargin', margin);
    };
    fitViewport();
    ed.on('change', () => {
      fitViewport();
      const v = ed.getValue();
      emitted.current = v;
      if (cbs.current.onChange) cbs.current.onChange(v);
    });
    cm.current = ed;
    return () => { host.current && (host.current.innerHTML = ''); cm.current = null; };
  }, []);

  // Sincroniza cambios externos (restaurar, solución…). Si el valor es el que acaba de
  // escribir el propio editor, no hace falta releer todo el documento.
  useEffect(() => {
    const ed = cm.current;
    if (!ed || value === emitted.current) return;
    if (value !== ed.getValue()) ed.setValue(value || '');
  }, [value]);

  useEffect(() => {
    const ed = cm.current;
    if (!ed) return undefined;
    if (errorLine && errorLine <= ed.lineCount()) {
      const h = ed.addLineClass(errorLine - 1, 'background', 'cm-error-line');
      return () => ed.removeLineClass(h, 'background', 'cm-error-line');
    }
    return undefined;
  }, [errorLine]);

  return html`<div ref=${host} />`;
}

/**
 * Ejecuta programas con soporte de input(): si el programa pide un dato,
 * la consola lo solicita y el programa se vuelve a ejecutar desde el principio
 * con todos los datos introducidos (misma semilla aleatoria, misma salida).
 */
export function useRunner({ onRun, pagina } = {}) {
  const [st, set] = useState({ status: 'idle', segs: [], error: null, prompt: null, stdin: [] });
  const ctx = useRef({ code: '', seed: 0 });

  const exec = useCallback(async (code, stdin) => {
    set((s) => ({ ...s, status: 'running', stdin }));
    const res = await engine.run(code, stdin, ctx.current.seed, { pagina }).catch((e) => ({ status: 'error', segs: [], error: { title: t('Error interno', 'Internal error'), explanation: String(e.message), suggestion: '', kind: 'ejecucion', original: '' } }));
    set({ status: res.status === 'need_input' ? 'input' : res.status === 'error' ? 'error' : 'done', segs: res.segs || [], error: res.error, prompt: res.prompt, stdin, preview: res.preview });
    registrarEjecucion(code, res.status === 'error' ? res.error : null); // contexto para el asistente
    return res;
  }, [pagina]);

  const run = useCallback((code) => {
    ctx.current = { code, seed: newSeed() };
    actions.programRun();
    onRun && onRun();
    return exec(code, []);
  }, [exec, onRun]);

  const submit = useCallback((value) => exec(ctx.current.code, [...st.stdin, value]), [exec, st.stdin]);
  const clear = useCallback(() => set({ status: 'idle', segs: [], error: null, prompt: null, stdin: [] }), []);
  return { ...st, run, submit, clear };
}

/** HTML y CSS: la «salida» es la página renderizada, en un iframe sin scripts.
 *  JavaScript con página: el iframe ejecuta el programa (aislado, sin acceso a la app) y su
 *  consola llega en vivo por postMessage, también la de los clics que hagas en la página. */
const JS_PAGINA = CURSO.motor === 'js';
function VistaPrevia({ runner }) {
  const avisos = runner.segs.filter(([k]) => k === 'err').map(([, s]) => s).join('');
  const [movil, setMovil] = useState(false); // ver la página con el ancho de un móvil (375px)
  const marco = useRef(null);
  const [consola, setConsola] = useState([]);
  useEffect(() => {
    if (!JS_PAGINA) return undefined;
    setConsola([]);
    const oir = (e) => {
      if (!marco.current || e.source !== marco.current.contentWindow || !e.data || !e.data.__moonix) return;
      if (e.data.tipo === 'log') setConsola((c) => [...c, [e.data.clase, e.data.texto]].slice(-200));
      if (e.data.tipo === 'error') setConsola((c) => [...c, ['error', e.data.error]]);
    };
    window.addEventListener('message', oir);
    return () => window.removeEventListener('message', oir);
  }, [runner.preview]);
  return html`<div class="vista-previa">
    <div class="vista-previa-head"><${Icon} name="eye" size=${14} /> ${t('Vista previa', 'Preview')}
      <button class=${`vista-previa-modo ${movil ? 'on' : ''}`} onClick=${() => setMovil(!movil)} aria-pressed=${movil} title=${t('Ver con el ancho de un móvil', 'View at phone width')}>📱 ${t('Móvil', 'Phone')}</button>
      <span class="spacer" />
      ${avisos ? html`<span style="color:#ffcf5c">⚠ ${t('Revisa los avisos', 'Check the warnings')}</span>` : html`<span style="color:#3ccf8e">✓ ${t('Página mostrada', 'Page shown')}</span>`}</div>
    <iframe ref=${marco} class=${`vista-previa-marco ${movil ? 'movil' : ''}`} sandbox=${JS_PAGINA ? 'allow-scripts allow-forms' : ''} title=${t('Vista previa de tu página', 'Preview of your page')} srcdoc=${runner.preview} />
    ${avisos && html`<pre class="vista-previa-avisos">${avisos}</pre>`}
    ${JS_PAGINA && html`<div class="vista-previa-consola" aria-live="polite">
      <div class="tiny muted"><${Icon} name="terminal" size=${12} /> ${t('Consola (también lo que pase al usar la página)', 'Console (including what happens as you use the page)')}</div>
      ${consola.length ? consola.map(([k, x]) => (k === 'error' ? html`<${ErrorCard} error=${explicar(x)} compact=${true} />` : html`<span class=${`seg-${k}`}>${x}</span>`))
        : html`<span class="placeholder">${t('(Sin mensajes todavía.)', '(No messages yet.)')}</span>`}
    </div>`}
  </div>`;
}

// Explica un error de la página con las mismas reglas que el motor de JavaScript (carga perezosa).
let explicarErrorJS = null;
if (JS_PAGINA) import('../engine/js.js').then((m) => { explicarErrorJS = m.explicarErrorJS; });
const explicar = (e) => (explicarErrorJS ? explicarErrorJS(e, '') : { title: e.name, explanation: e.message, kind: 'ejecucion', line: e.line });

export function Console(props) {
  return props.runner.preview != null ? html`<${VistaPrevia} runner=${props.runner} />` : html`<${ConsolaTexto} ...${props} />`;
}

// ---------- Curso de SQL: resultados en tabla y esquema de la base de datos ----------
const SQL_CURSO = CURSO.motor === 'sql';

/** Una tabla de resultados de SQL (segmento 'tabla' de la consola). */
function TablaResultado({ tabla }) {
  const { columnas, filas, total } = tabla;
  if (!columnas.length) return null;
  const celda = (v) => (v === null ? html`<span class="sql-null">NULL</span>` : typeof v === 'number' && !Number.isInteger(v) ? String(Math.round(v * 1e6) / 1e6) : String(v));
  return html`<div class="sql-resultado">
    <div class="sql-tabla-scroll"><table class="sql-tabla">
      <thead><tr>${columnas.map((c) => html`<th>${c}</th>`)}</tr></thead>
      <tbody>${filas.map((f) => html`<tr>${f.map((v) => html`<td class=${typeof v === 'number' ? 'num' : ''}>${celda(v)}</td>`)}</tr>`)}</tbody>
    </table></div>
    <div class="sql-pie">${total === 0 ? t('Ninguna fila', 'No rows') : t(`${total} ${total === 1 ? 'fila' : 'filas'}`, `${total} ${total === 1 ? 'row' : 'rows'}`)}${total > filas.length ? t(` · se muestran las ${filas.length} primeras`, ` · showing the first ${filas.length}`) : ''}</div>
  </div>`;
}

/** Las tablas de una base de datos de ejemplo: columnas (con claves) y unas filas de muestra. */
export function EsquemaBD({ bd, abierta = false }) {
  const [esquema, setEsquema] = useState(null);
  const [abiertas, setAbiertas] = useState({});
  useEffect(() => {
    let vivo = true;
    if (engine.esquema) engine.esquema(bd).then((e) => { if (vivo) setEsquema(e); });
    return () => { vivo = false; };
  }, [bd]);
  const nombreBD = { tienda: t('Tienda', 'Shop'), biblioteca: t('Biblioteca', 'Library'), motos: t('Club de motos', 'Motorbike club'), hoja: t('Hoja de cálculo del club', "The club's spreadsheet") }[bd] || bd;
  return html`<details class="more pagina-fija esquema-bd" open=${abierta}>
    <summary><span class="chev"><${Icon} name="chevRight" size=${14} /></span> ${t('Las tablas de la base de datos', 'The database tables')} <span class="tiny muted">· ${nombreBD} · ${t('cada ejecución parte de los datos originales', 'every run starts from the original data')}</span></summary>
    ${!esquema ? html`<div class="small muted" style="margin-top:8px">${t('Cargando…', 'Loading…')}</div>` : html`<div class="esquema-tablas">
      ${esquema.map((tb) => html`<div class="esquema-tabla">
        <button class="esquema-nombre" onClick=${() => setAbiertas({ ...abiertas, [tb.nombre]: !abiertas[tb.nombre] })} aria-expanded=${!!abiertas[tb.nombre]}>
          <${Icon} name="table" size=${14} /> <b>${tb.nombre}</b> <span class="tiny muted">${tb.filas} ${t('filas', 'rows')}</span></button>
        <ul class="esquema-columnas">${tb.columnas.map((c) => html`<li>
          <code>${c.col}</code> <span class="tiny muted">${(c.tipo || '').toLowerCase()}</span>
          ${c.pk && html`<span class="esquema-clave" title=${t('Clave primaria', 'Primary key')}>PK</span>`}
          ${c.fk && html`<span class="esquema-clave fk" title=${t(`Apunta a ${c.fk}`, `Points to ${c.fk}`)}>→ ${c.fk}</span>`}</li>`)}</ul>
        ${abiertas[tb.nombre] && html`<${TablaResultado} tabla=${{ columnas: tb.columnas.map((c) => c.col), filas: tb.muestra, total: tb.filas }} />`}
      </div>`)}
    </div>`}
  </details>`;
}

function ConsolaTexto({ runner, title = SQL_CURSO ? t('Resultado', 'Result') : t('Consola', 'Console'), placeholder = SQL_CURSO ? t('Pulsa Ejecutar para ver aquí el resultado de la consulta.', 'Press Run to see the query result here.') : t('Pulsa Ejecutar para ver aquí la salida del programa.', "Press Run to see the program's output here.") }) {
  const [val, setVal] = useState('');
  const inputRef = useRef(null);
  const bodyRef = useRef(null);
  useEffect(() => {
    if (runner.status === 'input' && inputRef.current) inputRef.current.focus({ preventScroll: true });
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [runner.status, runner.segs]);
  const send = (e) => { e.preventDefault(); runner.submit(val); setVal(''); };
  const empty = !runner.segs.length;
  return html`<div class="console">
    <div class="console-head"><${Icon} name="terminal" size=${14} /> ${title}
      <span class="spacer" />
      ${runner.status === 'running' && html`<span>${t('Ejecutando…', 'Running…')}</span>`}
      ${runner.status === 'done' && html`<span style="color:#3ccf8e">✓ ${SQL_CURSO ? t('Consulta ejecutada', 'Query executed') : t('Programa terminado', 'Program finished')}</span>`}
      ${runner.status === 'error' && html`<span style="color:#ff8a8e">✗ ${SQL_CURSO ? t('La consulta tiene un error', 'The query has an error') : t('Terminado con error', 'Finished with an error')}</span>`}
      ${runner.status === 'input' && html`<span style="color:#ffcf5c">${t('Esperando un dato…', 'Waiting for input…')}</span>`}
    </div>
    <div class="console-body" ref=${bodyRef} aria-live="polite">
      ${empty && runner.status !== 'input' ? html`<span class="placeholder">${{
          running: t('Ejecutando…', 'Running…'),
          done: t('(El programa ha terminado sin mostrar nada. ¿Falta un print?)', '(The program finished without showing anything. Missing a print?)'),
          error: SQL_CURSO ? t('(La consulta no se ha podido ejecutar: mira el error.)', "(The query couldn't run: see the error.)") : t('(El programa se ha detenido por un error antes de mostrar nada.)', '(The program stopped with an error before showing anything.)'),
        }[runner.status] || placeholder}</span>`
        : runner.segs.map(([k, s]) => (k === 'tabla' ? html`<${TablaResultado} tabla=${s} />` : html`<span class=${`seg-${k}`}>${s}</span>`))}
    </div>
    ${runner.status === 'input' && html`<form class="console-input" onSubmit=${send}>
      <input ref=${inputRef} value=${val} onInput=${(e) => setVal(e.target.value)} aria-label=${`${PYTHON ? t('Dato para input()', 'Value for input()') : t('Dato para el programa', 'Value for the program')}: ${runner.prompt || ''}`} placeholder=${t('Escribe y pulsa Intro', 'Type and press Enter')} />
      <button class="btn sm" type="submit">${t('Enviar', 'Send')}</button>
    </form>`}
  </div>`;
}

export function ErrorCard({ error, compact = false }) {
  if (!error) return null;
  const syntax = error.kind === 'sintaxis';
  return html`<div class=${`error-card ${syntax ? 'syntax' : ''}`} role="alert">
    <h4><${Icon} name=${syntax ? 'pencil' : 'bug'} />
      ${error.title}
      ${error.line && html`<span class="tag">${`${t('Línea', 'Line')} ${error.line}`}</span>`}
      <span class=${`tag ${syntax ? 'warn' : 'err'}`}>${syntax ? t('Error de sintaxis', 'Syntax error') : t('Error de ejecución', 'Runtime error')}</span>
    </h4>
    ${error.code_line && html`<code style="display:inline-block;margin-bottom:6px">${error.code_line.trim()}</code>`}
    <div>${error.explanation}</div>
    ${error.suggestion && html`<div class="sug"><strong>${t('Qué probar:', 'What to try:')}</strong> ${error.suggestion}</div>`}
    ${!compact && error.original && html`<div class="orig">${t(`Mensaje original de ${PYTHON ? 'Python' : CURSO.nombre}`, `Original ${PYTHON ? 'Python' : CURSO.nombre} message`)} → ${error.original}</div>`}
    ${!compact && html`<button class="btn sm asis-preguntar" onClick=${() => abrirAsistente(t('No entiendo este error. ¿Qué significa y por qué me sale?', "I don't understand this error. What does it mean and why am I getting it?"))}>
      <${Icon} name="chat" size=${14} /> ${t('Pregúntale al asistente', 'Ask the assistant')}</button>`}
  </div>`;
}

/** Bloque de código de la lección: editable y ejecutable con Python real. */
/** Curso de CSS: la página HTML a la que se aplica el CSS, en solo lectura. */
export function PaginaFija({ pagina, abierta = false }) {
  if (SQL_CURSO) return html`<${EsquemaBD} bd=${pagina || 'tienda'} abierta=${abierta} />`;
  if (!pagina) return null;
  return html`<details class="more pagina-fija" open=${abierta}>
    <summary><span class="chev"><${Icon} name="chevRight" size=${14} /></span> ${JS_PAGINA ? t('La página HTML que maneja tu programa', 'The HTML page your program works with') : t('La página HTML a la que se aplica tu CSS', 'The HTML page your CSS applies to')} <span class="tiny muted">· index.html · ${t('solo lectura', 'read-only')}</span></summary>
    <div class="code-block" style="margin-top:8px"><${CodeView} code=${pagina} lang="html" /></div>
  </details>`;
}

export function RunnableCode({ code: initial, title, caption, pagina }) {
  const [code, setCode] = useState(initial);
  const runner = useRunner({ pagina });
  return html`<div class="stack" style="gap:10px">
    <${PaginaFija} pagina=${pagina} />
    <div class="editor-wrap">
      <div class="editor-toolbar">
        <span class="label"><${Icon} name="code" size=${14} /> ${title || t('Pruébalo', 'Try it')} · <span class="tiny">${t('editable', 'editable')}</span></span>
        ${code !== initial && html`<button class="btn sm" onClick=${() => { setCode(initial); runner.clear(); }} title=${t('Restaurar el código original', 'Restore the original code')}><${Icon} name="rotate" size=${14} /> ${t('Restaurar', 'Restore')}</button>`}
        <button class="btn sm run" onClick=${() => runner.run(code)} disabled=${runner.status === 'running'}><${Icon} name="play" size=${14} /> ${t('Ejecutar', 'Run')}</button>
      </div>
      <${Editor} value=${code} onChange=${setCode} onRun=${() => runner.run(code)} minLines=${1} errorLine=${runner.error && runner.error.line} />
    </div>
    ${caption && html`<div class="small muted">${caption}</div>`}
    ${runner.status !== 'idle' && html`<${Console} runner=${runner} />`}
    <${ErrorCard} error=${runner.error} />
  </div>`;
}
