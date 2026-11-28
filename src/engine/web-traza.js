// Paso a paso de HTML y CSS (no hay líneas que «se ejecuten», así que se enseña lo que hace el navegador):
//  - HTML: construye la página nodo a nodo; cada paso añade un elemento o un texto al árbol.
//  - CSS: aplica las reglas una a una; cada paso marca qué elementos elige la regla.
// Devuelve { tipo: 'web', modo: 'html' | 'css', steps: [{ line, html, desc, tree?, regla? }] }.
import { t } from '../lib/i18n.js';

const lineaEn = (code, pos) => code.slice(0, pos).split('\n').length;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const corto = (s, n = 40) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);

const QUE_ES = {
  html: t('la raíz de todo el documento', 'the root of the whole document'),
  head: t('información sobre la página (no se ve)', 'information about the page (not shown)'),
  body: t('el contenido visible', 'the visible content'),
  title: t('el título de la pestaña', 'the tab title'),
  meta: t('un dato sobre la página', 'a piece of information about the page'),
  link: t('un enlace a otro archivo (por ejemplo, una hoja de estilos)', 'a link to another file (for example, a stylesheet)'),
  style: t('estilos CSS', 'CSS styles'),
  h1: t('un título de nivel 1 (el más importante)', 'a level-1 heading (the most important)'),
  h2: t('un título de nivel 2', 'a level-2 heading'), h3: t('un título de nivel 3', 'a level-3 heading'),
  h4: t('un título de nivel 4', 'a level-4 heading'), h5: t('un título de nivel 5', 'a level-5 heading'), h6: t('un título de nivel 6', 'a level-6 heading'),
  p: t('un párrafo', 'a paragraph'), strong: t('texto importante (negrita)', 'important text (bold)'), em: t('texto con énfasis (cursiva)', 'emphasised text (italics)'),
  a: t('un enlace', 'a link'), img: t('una imagen', 'an image'), ul: t('una lista sin orden', 'an unordered list'), ol: t('una lista ordenada', 'an ordered list'),
  li: t('un elemento de lista', 'a list item'), br: t('un salto de línea', 'a line break'), hr: t('una línea de separación', 'a separator line'),
  div: t('una caja genérica', 'a generic box'), span: t('un trozo de texto genérico', 'a generic piece of text'),
  header: t('la cabecera', 'the header'), nav: t('la navegación', 'the navigation'), main: t('el contenido principal', 'the main content'),
  section: t('una sección', 'a section'), article: t('un artículo', 'an article'), aside: t('contenido complementario', 'complementary content'), footer: t('el pie', 'the footer'),
  table: t('una tabla', 'a table'), tr: t('una fila de tabla', 'a table row'), td: t('una celda', 'a cell'), th: t('una celda de encabezado', 'a header cell'),
  thead: t('el encabezado de la tabla', 'the table header'), tbody: t('el cuerpo de la tabla', 'the table body'),
  form: t('un formulario', 'a form'), label: t('una etiqueta de campo', 'a field label'), input: t('un campo para escribir', 'an input field'),
  button: t('un botón', 'a button'), select: t('una lista desplegable', 'a drop-down list'), option: t('una opción', 'an option'), textarea: t('un campo de texto largo', 'a long text field'),
  figure: t('una figura', 'a figure'), figcaption: t('el pie de una figura', 'a figure caption'), blockquote: t('una cita', 'a quotation'),
  code: t('código', 'code'), pre: t('texto preformateado', 'preformatted text'), video: t('un vídeo', 'a video'), audio: t('un audio', 'an audio'),
};

/** Etiquetas de apertura del código, en orden, con su posición. */
function etiquetasFuente(code) {
  const limpio = code.replace(/<!--[\s\S]*?-->/g, (m) => ' '.repeat(m.length));
  return [...limpio.matchAll(/<([a-zA-Z][\w-]*)\b[^>]*>/g)].map((m) => ({ tag: m[1].toLowerCase(), pos: m.index, fin: m.index + m[0].length }));
}

/** Nodos en orden de documento (elementos y textos con contenido). */
function nodosEnOrden(raiz) {
  const out = [];
  const w = raiz.ownerDocument.createTreeWalker(raiz, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  for (let n = w.currentNode; n; n = w.nextNode()) {
    if (n.nodeType === 3 && !n.textContent.trim()) continue;
    if (n.nodeType === 3 && n.parentNode && /^(style|script|title)$/i.test(n.parentNode.nodeName)) continue;
    out.push(n);
  }
  return out;
}

const resumenAtributos = (el) => [...el.attributes].map((a) => `${a.name}="${corto(a.value, 24)}"`).join(' ');

export function trazaHTML(code) {
  const doc = new DOMParser().parseFromString(code, 'text/html');
  const nodos = nodosEnOrden(doc.documentElement);
  const fuente = etiquetasFuente(code);
  // Asociar cada elemento con su etiqueta en el código (los que el navegador añade solo, como
  // <html> o <body> cuando no están escritos, no tienen etiqueta propia).
  let k = 0;
  let pos = 0;
  const info = nodos.map((n) => {
    if (n.nodeType === 1) {
      const tag = n.localName;
      const j = fuente.findIndex((f, i) => i >= k && f.tag === tag);
      if (j >= 0) {
        k = j + 1; pos = fuente[j].fin;
        return { linea: lineaEn(code, fuente[j].pos), implicito: false };
      }
      return { linea: null, implicito: true };
    }
    const txt = n.textContent.trim();
    const i = code.indexOf(txt.slice(0, 20), pos);
    if (i >= 0) pos = i + txt.slice(0, 20).length;
    return { linea: i >= 0 ? lineaEn(code, i) : null, implicito: false };
  });

  // Árbol completo con profundidades (para pintarlo en cada paso).
  const prof = (n) => { let d = 0; for (let p = n.parentNode; p && p !== doc; p = p.parentNode) d++; return d; };
  const etiqueta = (n) => (n.nodeType === 3 ? `"${corto(n.textContent.trim().replace(/\s+/g, ' '), 30)}"` : `<${n.localName}${n.attributes.length ? ` ${resumenAtributos(n)}` : ''}>`);
  const arbol = nodos.map((n, i) => ({ prof: prof(n), texto: etiqueta(n), esTexto: n.nodeType === 3, i }));

  // Página parcial: el documento con solo los primeros i nodos.
  const parcial = (hasta) => {
    const copia = doc.cloneNode(true);
    const enCopia = nodosEnOrden(copia.documentElement);
    for (let i = enCopia.length - 1; i > hasta; i--) {
      const n = enCopia[i];
      if (n.nodeType === 1 && (n.localName === 'html' || n.localName === 'head' || n.localName === 'body')) continue;
      if (n.parentNode) n.parentNode.removeChild(n);
    }
    return `<!DOCTYPE html>\n${copia.documentElement.outerHTML}`;
  };

  const steps = [{ line: null, html: '<!DOCTYPE html><html><head></head><body></body></html>', tree: [], desc: t('El navegador empieza a leer el código <b>de arriba abajo</b>. Pulsa <b>Siguiente</b> para ver cómo construye la página.', 'The browser starts reading the code <b>from top to bottom</b>. Press <b>Next</b> to see how it builds the page.') }];
  nodos.forEach((n, i) => {
    if (info[i].implicito && ['html', 'head', 'body', 'tbody'].includes(n.localName)) return;
    const padre = n.parentNode && n.parentNode.nodeType === 1 ? `<code>&lt;${n.parentNode.localName}&gt;</code>` : t('el documento', 'the document');
    let desc;
    if (n.nodeType === 3) desc = t(`Añade el texto «${esc(corto(n.textContent.trim().replace(/\s+/g, ' '), 50))}» dentro de ${padre}.`, `Adds the text «${esc(corto(n.textContent.trim().replace(/\s+/g, ' '), 50))}» inside ${padre}.`);
    else {
      const que = QUE_ES[n.localName] ? ` ${t('Es', 'It is')} ${QUE_ES[n.localName]}.` : '';
      desc = t(`Crea el elemento <code>&lt;${n.localName}&gt;</code> dentro de ${padre}.${que}`, `Creates the element <code>&lt;${n.localName}&gt;</code> inside ${padre}.${que}`);
      if (n.attributes.length) desc += ` ${t('Atributos', 'Attributes')}: <code>${esc(resumenAtributos(n))}</code>.`;
    }
    steps.push({ line: info[i].linea, html: parcial(i), tree: arbol.slice(0, i + 1).map((x) => ({ ...x, nuevo: x.i === i })), desc });
  });
  steps.push({ line: null, end: true, html: code, tree: arbol, desc: t('<b>Página terminada.</b> Esto que has recorrido es el <b>árbol del documento</b> (DOM): cada etiqueta es una caja dentro de otra.', '<b>Page finished.</b> What you have gone through is the <b>document tree</b> (DOM): every tag is a box inside another.') });
  return { tipo: 'web', modo: 'html', status: 'done', steps };
}

/** Reglas de primer nivel de un texto CSS: { inicio, fin, selector }. */
function reglasCSS(css) {
  const out = [];
  let i = 0;
  while (i < css.length) {
    if (css.startsWith('/*', i)) { const f = css.indexOf('*/', i + 2); i = f < 0 ? css.length : f + 2; continue; }
    if (/\s/.test(css[i])) { i++; continue; }
    const abre = css.indexOf('{', i);
    if (abre < 0) break;
    let prof = 0;
    let j = abre;
    for (; j < css.length; j++) {
      if (css[j] === '{') prof++;
      else if (css[j] === '}' && --prof === 0) break;
    }
    out.push({ inicio: i, fin: Math.min(j + 1, css.length), selector: css.slice(i, abre).replace(/\/\*[\s\S]*?\*\//g, '').trim(), cuerpo: css.slice(abre + 1, j) });
    i = j + 1;
  }
  return out;
}

/**
 * pagina: si se da, `code` es solo el CSS y se aplica a esa página (curso de CSS); las líneas
 * de cada paso son las del CSS. Si no, `code` es un documento con un <style> dentro.
 */
export function trazaCSS(code, pagina) {
  if (pagina) {
    const estilo = '<style>\n';
    const doc0 = /<\/head>/i.test(pagina) ? pagina.replace(/<\/head>/i, `${estilo}${code}\n</style>\n</head>`) : `${estilo}${code}\n</style>\n${pagina}`;
    const r = trazaCSS(doc0);
    const desplazamiento = doc0.slice(0, doc0.indexOf(estilo) + estilo.length).split('\n').length - 1;
    r.steps.forEach((s) => { if (s.line) s.line -= desplazamiento; });
    return r;
  }
  const m = /<style[^>]*>([\s\S]*?)<\/style>/i.exec(code);
  if (!m) return trazaHTML(code);
  const base = m.index + m[0].indexOf('>') + 1;
  const css = m[1];
  const reglas = reglasCSS(css);
  const doc = new DOMParser().parseFromString(code, 'text/html');
  const conCSS = (texto, resaltar) => code.slice(0, base) + texto + (resaltar ? `\n${resaltar} { outline: 3px dashed #a855f7 !important; outline-offset: 2px !important; }` : '') + code.slice(base + css.length);
  const steps = [{ line: null, html: conCSS('', null), desc: t('Así se ve la página <b>sin tus estilos</b>: solo con los del navegador. Pulsa <b>Siguiente</b> para aplicar las reglas una a una, en orden.', 'This is the page <b>without your styles</b>: only the browser defaults. Press <b>Next</b> to apply the rules one by one, in order.') }];
  reglas.forEach((r, i) => {
    const texto = css.slice(0, r.fin);
    let elegidos = 0;
    let valido = true;
    if (!r.selector.startsWith('@')) {
      try { elegidos = doc.querySelectorAll(r.selector).length; } catch { valido = false; }
    }
    const decls = r.cuerpo.split(';').map((d) => d.trim()).filter(Boolean);
    let desc;
    if (r.selector.startsWith('@')) desc = t(`Aplica el bloque <code>${esc(corto(r.selector, 40))}</code>.`, `Applies the block <code>${esc(corto(r.selector, 40))}</code>.`);
    else if (!valido) desc = t(`El selector <code>${esc(r.selector)}</code> no es válido: el navegador <b>ignora</b> la regla entera.`, `The selector <code>${esc(r.selector)}</code> is not valid: the browser <b>ignores</b> the whole rule.`);
    else if (!elegidos) desc = t(`La regla <code>${esc(r.selector)}</code> no elige <b>ningún</b> elemento: no cambia nada. ¿Está bien escrito el selector?`, `The rule <code>${esc(r.selector)}</code> selects <b>no</b> elements: nothing changes. Is the selector spelt correctly?`);
    else desc = t(`La regla <code>${esc(r.selector)}</code> elige <b>${elegidos}</b> ${elegidos === 1 ? 'elemento (marcado' : 'elementos (marcados'} con borde discontinuo) y ${elegidos === 1 ? 'le' : 'les'} aplica: ${decls.map((d) => `<code>${esc(d)}</code>`).join(', ') || t('nada (está vacía)', 'nothing (it is empty)')}.`, `The rule <code>${esc(r.selector)}</code> selects <b>${elegidos}</b> element${elegidos === 1 ? '' : 's'} (marked with a dashed border) and applies: ${decls.map((d) => `<code>${esc(d)}</code>`).join(', ') || t('nada', 'nothing')}.`);
    steps.push({ line: lineaEn(code, base + r.inicio), html: conCSS(texto, valido && elegidos && !r.selector.startsWith('@') ? r.selector : null), desc, regla: { selector: r.selector, elegidos, decls } });
  });
  steps.push({ line: null, end: true, html: code, desc: t('<b>Todas las reglas aplicadas.</b> Si dos reglas cambian lo mismo en un elemento, gana la más específica; si empatan, la que va después.', '<b>All rules applied.</b> If two rules change the same thing on an element, the more specific one wins; if tied, the later one.') });
  return { tipo: 'web', modo: 'css', status: 'done', steps };
}
