// Motor de HTML y CSS: «ejecutar» es mostrar la página en una vista previa aislada
// (iframe sin scripts), y «comprobar» es inspeccionar el DOM y los estilos calculados.
//
//   spec = {
//     blanks: true,
//     dom: [{ label, selector, min, max, text, textIncludes, attr, attrValue,
//             style: { color: 'rebeccapurple' }, msg, category }   // o { doctype: true, … }
//     ],
//     misconceptions: [{ selector, title, msg }],   // si existe, se avisa
//     must: [{ re, msg, title, category }],         // reglas sobre el código escrito (tras pasar el DOM)
//     sinAvisos: true,                              // y sin avisos de la Vista previa
//   }
import { t } from '../lib/i18n.js';
import { MotorBase, revisarCodigo, revisarReglas } from './comprobar.js';
import { trazaHTML, trazaCSS } from './web-traza.js';
import { CURSO } from '../lib/curso.js';

const VACIOS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr', '!doctype']);
const BLOQUES = new Set(['div', 'p', 'ul', 'ol', 'dl', 'table', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header', 'footer', 'nav', 'main', 'section', 'article', 'aside', 'blockquote', 'pre', 'form', 'figure', 'hr', 'fieldset']);
const OPCIONALES = new Set(['li', 'p', 'td', 'th', 'tr', 'option', 'html', 'head', 'body', 'tbody', 'thead']);

/** Avisos didácticos: etiquetas sin cerrar o cerradas de más (el navegador lo perdona, pero conviene saberlo). */
export function avisosHTML(code) {
  // Comentarios, <style> y <script> se tapan con espacios (conservando los saltos de línea,
  // para que los números de línea de los avisos sigan siendo los del código).
  const tapar = (m) => m.replace(/[^\n]/g, ' ');
  const sinComentarios = code.replace(/<!--[\s\S]*?-->/g, tapar).replace(/(<(style|script)[^>]*>)([\s\S]*?)(<\/\2>)/gi, (m, a, _t, c, b) => a + tapar(c) + b);
  const pila = [];
  const avisos = [];
  const lineaDe = (i) => sinComentarios.slice(0, i).split('\n').length;
  for (const m of sinComentarios.matchAll(/<\/?([a-zA-Z][\w-]*|!doctype)\b[^>]*>/g)) {
    const tag = m[1].toLowerCase();
    if (VACIOS.has(tag) || m[0].endsWith('/>')) continue;
    if (!m[0].startsWith('</')) {
      // Un párrafo no puede contener bloques: el navegador lo cierra antes sin avisar.
      if (BLOQUES.has(tag) && pila.length && pila[pila.length - 1].tag === 'p') {
        avisos.push(t(`Línea ${lineaDe(m.index)}: un <p> no puede contener <${tag}>. El navegador cierra el párrafo justo antes.`, `Line ${lineaDe(m.index)}: a <p> can't contain <${tag}>. The browser closes the paragraph right before it.`));
        pila.pop();
      }
      pila.push({ tag, linea: lineaDe(m.index) });
      continue;
    }
    const k = pila.map((p) => p.tag).lastIndexOf(tag);
    if (k === -1) { avisos.push(t(`Línea ${lineaDe(m.index)}: cierras </${tag}>, pero no había ningún <${tag}> abierto.`, `Line ${lineaDe(m.index)}: you close </${tag}>, but there was no open <${tag}>.`)); continue; }
    pila.splice(k).slice(1).forEach((p) => { if (!OPCIONALES.has(p.tag)) avisos.push(t(`Línea ${p.linea}: <${p.tag}> no se cierra antes de </${tag}>.`, `Line ${p.linea}: <${p.tag}> is not closed before </${tag}>.`)); });
  }
  pila.forEach((p) => { if (!OPCIONALES.has(p.tag)) avisos.push(t(`Línea ${p.linea}: falta cerrar <${p.tag}> con </${p.tag}>.`, `Line ${p.linea}: <${p.tag}> needs closing with </${p.tag}>.`)); });
  // Atributos: id repetidos e imágenes sin texto alternativo.
  const ids = new Map();
  for (const m of sinComentarios.matchAll(/<([a-zA-Z][\w-]*)\b[^>]*>/g)) {
    const id = /\sid\s*=\s*["']?([^"'\s>]+)/i.exec(m[0]);
    if (id) {
      if (ids.has(id[1])) avisos.push(t(`Línea ${lineaDe(m.index)}: el id «${id[1]}» ya se usó en la línea ${ids.get(id[1])}. Un id no se puede repetir.`, `Line ${lineaDe(m.index)}: the id «${id[1]}» was already used on line ${ids.get(id[1])}. An id can't be repeated.`));
      else ids.set(id[1], lineaDe(m.index));
    }
    if (m[1].toLowerCase() === 'img' && !/\salt\s*=/i.test(m[0])) avisos.push(t(`Línea ${lineaDe(m.index)}: esta imagen no tiene atributo alt (si es decorativa, usa alt="").`, `Line ${lineaDe(m.index)}: this image has no alt attribute (if it's decorative, use alt="").`));
  }
  // De arriba abajo, por número de línea (todos empiezan por «Línea N» / «Line N»).
  const linea = (a) => Number((/\d+/.exec(a) || [0])[0]);
  return avisos.sort((a, b) => linea(a) - linea(b));
}

/** Carga el HTML en un iframe invisible, sin scripts, y devuelve su documento. */
function cargar(code) {
  return new Promise((resolve) => {
    const f = document.createElement('iframe');
    f.setAttribute('sandbox', 'allow-same-origin'); // sin allow-scripts: el código no se ejecuta
    f.setAttribute('aria-hidden', 'true');
    f.tabIndex = -1;
    f.style.cssText = 'position:fixed;left:-10000px;top:0;width:800px;height:600px;border:0;visibility:hidden';
    f.onload = () => resolve(f);
    f.srcdoc = code;
    document.body.appendChild(f);
  });
}

/** Valor calculado que tendría `valor` en esa propiedad (para comparar «red» con «rgb(255, 0, 0)»). */
function calculado(doc, prop, valor) {
  const p = doc.createElement('div');
  doc.body.appendChild(p);
  p.style.setProperty(prop, valor);
  const v = doc.defaultView.getComputedStyle(p).getPropertyValue(prop);
  p.remove();
  return v;
}

function comprobarRegla(doc, r) {
  if (r.doctype) return !!doc.doctype && doc.doctype.name.toLowerCase() === 'html' && doc.compatMode === 'CSS1Compat';
  const els = [...doc.querySelectorAll(r.selector)];
  const min = r.min ?? 1;
  if (els.length < min) return false;
  if (r.max != null && els.length > r.max) return false;
  const objetivo = els.length ? els : [];
  // textoPropio: el elemento tiene texto directamente dentro (no solo en sus hijos), p. ej. el texto alternativo de un vídeo.
  if (r.textoPropio && !objetivo.some((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()))) return false;
  if (r.text != null && !objetivo.some((e) => e.textContent.trim().replace(/\s+/g, ' ') === r.text)) return false;
  if (r.textIncludes != null && !objetivo.some((e) => e.textContent.toLowerCase().includes(r.textIncludes.toLowerCase()))) return false;
  if (r.attr) {
    const ok = objetivo.some((e) => e.hasAttribute(r.attr) && (r.attrValue == null ? e.getAttribute(r.attr).trim() !== '' : e.getAttribute(r.attr).trim() === r.attrValue));
    if (!ok) return false;
  }
  if (r.style) {
    for (const [prop, valor] of Object.entries(r.style)) {
      const esperado = calculado(doc, prop, valor);
      if (!objetivo.some((e) => doc.defaultView.getComputedStyle(e).getPropertyValue(prop) === esperado)) return false;
    }
  }
  return true;
}

class MotorWeb extends MotorBase {
  constructor() {
    super({ nombre: 'HTML/CSS', etiqueta: t('Navegador · listo', 'Browser · ready'), carga: '' });
    this.puedeTrazar = true;
  }

  trace(code) {
    return Promise.resolve(CURSO.id === 'css' ? trazaCSS(code) : trazaHTML(code));
  }

  run(code) {
    const avisos = avisosHTML(code);
    return Promise.resolve({ status: 'done', preview: code, segs: avisos.length ? [['err', avisos.map((a) => `⚠ ${a}`).join('\n') + '\n']] : [] });
  }

  check(code, spec) {
    return this._enCola(async () => {
      const previo = revisarCodigo(code, spec);
      if (previo) return previo;
      const f = await cargar(code);
      try {
        const doc = f.contentDocument;
        const casos = spec.dom.map((r) => ({ label: r.label, ok: comprobarRegla(doc, r), regla: r }));
        const fallo = casos.find((c) => !c.ok);
        if (fallo) {
          const mis = (spec.misconceptions || []).find((m) => doc.querySelector(m.selector));
          const avisos = avisosHTML(code);
          return {
            status: 'fail', category: mis ? 'comprension' : fallo.regla.category || 'logica',
            title: mis ? mis.title : t('La página todavía no cumple lo que se pide', "The page doesn't meet the requirements yet"),
            message: mis ? mis.msg : fallo.regla.msg + (avisos.length ? `\n\n${t('Además, revisa esto:', 'Also check this:')} ${avisos[0]}` : ''),
            case: fallo.label, cases: casos.map(({ label, ok }) => ({ label, ok })),
          };
        }
        const lista = casos.map(({ label, ok }) => ({ label, ok }));
        // sinAvisos: la página no debe tener ningún aviso de la Vista previa (aunque el navegador la repare).
        const avisos = spec.sinAvisos ? avisosHTML(code) : [];
        if (avisos.length) return { status: 'fail', category: 'comprension', title: t('La página funciona, pero tiene avisos', 'The page works, but it has warnings'), message: `${t('Corrige estos avisos de la Vista previa:', 'Fix these Preview warnings:')}\n\n- ${avisos.join('\n- ')}`, cases: lista };
        const regla = revisarReglas(code, spec, lista);
        if (regla) return regla;
        return { status: 'pass', category: 'correcto', title: t('¡Correcto! La página cumple todos los requisitos', 'Correct! The page meets every requirement'), message: '', cases: lista };
      } finally {
        f.remove();
      }
    });
  }
}

export const crearMotor = () => new MotorWeb();
