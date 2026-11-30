// Motor de HTML y CSS: «ejecutar» es mostrar la página en una vista previa aislada
// (iframe sin scripts), y «comprobar» es inspeccionar el DOM y los estilos calculados.
//
//   spec = {
//     blanks: true,
//     dom: [{ label, selector, min, max, text, textIncludes, attr, attrValue,
//             enFila, enColumna, alineados, alFondo, centrado, columnas, ancho, alto,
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
  const tapado = code.replace(/<!--[\s\S]*?-->/g, tapar).replace(/(<(style|script)[^>]*>)([\s\S]*?)(<\/\2>)/gi, (m, a, _t, c, b) => a + tapar(c) + b);
  const pila = [];
  const avisos = [];
  const lineaDe = (i) => tapado.slice(0, i).split('\n').length;
  // Cierres mal escritos («<//h1>», «< /p>»): el navegador no los entiende como cierre. Se avisa
  // de lo concreto y, para no repetir el aviso como «falta cerrar», se revisa el resto como si
  // estuvieran bien (misma longitud, para no mover las posiciones).
  const sinComentarios = tapado.replace(/<\s*\/[\s/]+([a-zA-Z][\w-]*)\s*>|<\s+\/\s*([a-zA-Z][\w-]*)\s*>/g, (m, a, b, i) => {
    const tag = (a || b).toLowerCase();
    avisos.push(t(`Línea ${lineaDe(i)}: «${m.trim()}» está mal escrito: el cierre es </${tag}>, con una sola barra y sin espacios. El navegador no lo entiende como cierre.`, `Line ${lineaDe(i)}: «${m.trim()}» is misspelt: the closing tag is </${tag}>, with one slash and no spaces. The browser doesn't read it as a closing tag.`));
    return `</${tag}>`.padEnd(m.length, ' ');
  });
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
function cargar(code, ancho = 800) {
  return new Promise((resolve) => {
    const f = document.createElement('iframe');
    f.setAttribute('sandbox', 'allow-same-origin'); // sin allow-scripts: el código no se ejecuta
    f.setAttribute('aria-hidden', 'true');
    f.tabIndex = -1;
    f.style.cssText = `position:fixed;left:-10000px;top:0;width:${ancho}px;height:600px;border:0;visibility:hidden`;
    f.onload = () => resolve(f);
    f.srcdoc = code;
    document.body.appendChild(f);
  });
}

/** Valor calculado que tendría `valor` en esa propiedad (para comparar «red» con «rgb(255, 0, 0)»). */
function calculado(doc, prop, valor) {
  const p = doc.createElement('div');
  doc.body.appendChild(p);
  // Sin estilo de borde (o de contorno), su grosor calculado es 0: se da uno para poder medirlo.
  p.style.borderStyle = 'solid';
  p.style.outlineStyle = 'solid';
  p.style.setProperty(prop, valor);
  const v = doc.defaultView.getComputedStyle(p).getPropertyValue(prop);
  p.remove();
  return v;
}

/** Reglas CSS de la página (todas las hojas, entrando en @media), normalizadas. */
function reglasDe(doc) {
  const out = [];
  const recorrer = (lista) => { for (const r of lista) { if (r.cssRules) recorrer(r.cssRules); if (r.selectorText) out.push(r); } };
  for (const hoja of doc.styleSheets) { try { recorrer(hoja.cssRules); } catch { /* hoja externa */ } }
  return out;
}
const normSel = (s) => s.replace(/\s+/g, ' ').replace(/\s*([>+~,])\s*/g, '$1').replace(/::?(before|after|first-letter|first-line)/g, '::$1').trim().toLowerCase();

const textoDe = (e) => e.textContent.trim().replace(/\s+/g, ' ');
const mismoTexto = (a, b) => a.toLocaleLowerCase('es') === b.toLocaleLowerCase('es');

/** Si una regla de texto falla, qué dice de verdad la página (para que el mensaje ayude a encontrar el error). */
function loQueHay(doc, r) {
  if (r.text == null || !r.selector) return '';
  let els = [];
  try { els = [...doc.querySelectorAll(r.selector)]; } catch { return ''; }
  if (!els.length) return '';
  const textos = [...new Set(els.map(textoDe))].slice(0, 3).map((x) => `«${x.length > 60 ? `${x.slice(0, 60)}…` : x}»`);
  const etiqueta = els[0].tagName.toLowerCase();
  return t(`En tu página, ${els.length === 1 ? `el <${etiqueta}> dice` : `los <${etiqueta}> dicen`} ${textos.join(', ')}; se espera «${r.text}».`, `On your page, ${els.length === 1 ? `the <${etiqueta}> says` : `the <${etiqueta}> elements say`} ${textos.join(', ')}; expected «${r.text}».`);
}

function comprobarRegla(doc, r) {
  // desplazar: { selector?, y } → antes de comprobar, desplaza ese contenedor (o la página) y luego lo devuelve a su sitio.
  if (!r.desplazar) return comprobarRegla0(doc, r);
  const cont = r.desplazar.selector ? doc.querySelector(r.desplazar.selector) : doc.scrollingElement;
  if (!cont) return false;
  const antes = cont.scrollTop;
  cont.scrollTop = r.desplazar.y;
  try { return comprobarRegla0(doc, r); } finally { cont.scrollTop = antes; }
}

function comprobarRegla0(doc, r) {
  // regla: { selector, prop?, valor? } → existe una regla CSS con ese selector (y esa propiedad).
  // Sirve para lo que no se puede ver sin interactuar: :hover, :focus…
  if (r.regla) {
    const buscados = [].concat(r.regla.selector).map(normSel); // uno o varios selectores aceptables
    return reglasDe(doc).some((x) => normSel(x.selectorText).split(',').some((s) => buscados.includes(s))
      && (!r.regla.prop || (x.style.getPropertyValue(r.regla.prop) !== '' && (!r.regla.valor || x.style.getPropertyValue(r.regla.prop).trim() === r.regla.valor))));
  }
  // pseudo: { selector, pseudo: '::before', style } → estilo calculado de un pseudoelemento.
  if (r.pseudo) {
    const els = [...doc.querySelectorAll(r.selector)];
    return els.length > 0 && els.every((e) => Object.entries(r.style).every(([p, v]) => doc.defaultView.getComputedStyle(e, r.pseudo).getPropertyValue(p) === (p === 'content' ? v : calculado(doc, p, v))));
  }
  if (r.doctype) return !!doc.doctype && doc.doctype.name.toLowerCase() === 'html' && doc.compatMode === 'CSS1Compat';
  const els = [...doc.querySelectorAll(r.selector)];
  const min = r.min ?? 1;
  if (els.length < min) return false;
  if (r.max != null && els.length > r.max) return false;
  const objetivo = els.length ? els : [];
  // enFila: todos los elementos elegidos están a la misma altura (uno al lado del otro).
  // (misma fila = sus franjas verticales se solapan, aunque tengan alturas distintas)
  if (r.enFila) {
    const a = els.length > 1 && els[0].getBoundingClientRect();
    if (!a || !els.every((e) => { const b = e.getBoundingClientRect(); return b.top < a.bottom - 1 && b.bottom > a.top + 1 && (e === els[0] || b.left >= a.left); })) return false;
  }
  // enColumna: cada elemento está por debajo del anterior.
  if (r.enColumna && !(els.length > 1 && els.every((e, i) => i === 0 || e.getBoundingClientRect().top >= els[i - 1].getBoundingClientRect().bottom - 1))) return false;
  // alineados: 'top' | 'bottom' | 'left' | 'right' → todos los elementos tienen ese borde a la misma altura (o posición).
  if (r.alineados && !(els.length > 1 && els.every((e) => Math.abs(e.getBoundingClientRect()[r.alineados] - els[0].getBoundingClientRect()[r.alineados]) < 1.5))) return false;
  // pegado: N → el borde superior del elemento está a N px del borde superior de su contenedor desplazado (o de la ventana).
  if (r.pegado != null) {
    const ref = r.desplazar && r.desplazar.selector ? doc.querySelector(r.desplazar.selector).getBoundingClientRect().top + (doc.querySelector(r.desplazar.selector).clientTop || 0) : 0;
    if (!objetivo.some((e) => Math.abs(e.getBoundingClientRect().top - ref - r.pegado) < 1.5)) return false;
  }
  // alFondo: el elemento acaba justo al final de la ventana (p. ej., un pie pegado abajo en una página corta).
  if (r.alFondo && !objetivo.some((e) => Math.abs(e.getBoundingClientRect().bottom - doc.defaultView.innerHeight) < 1.5)) return false;
  // centrado: la caja tiene el mismo margen a izquierda y derecha (y alguno).
  if (r.centrado && !objetivo.some((e) => { const c = doc.defaultView.getComputedStyle(e); const i = parseFloat(c.marginLeft); return i > 0 && Math.abs(i - parseFloat(c.marginRight)) < 1; })) return false;
  // columnas: número de columnas de una rejilla (grid).
  if (r.columnas != null && !objetivo.some((e) => doc.defaultView.getComputedStyle(e).getPropertyValue('grid-template-columns').split(/\s+(?![^(]*\))/).filter(Boolean).length === r.columnas)) return false;
  // ancho / alto: tamaño REAL de la caja en la página (borde incluido), en píxeles.
  if (r.ancho != null && !objetivo.some((e) => Math.round(e.getBoundingClientRect().width) === r.ancho)) return false;
  if (r.alto != null && !objetivo.some((e) => Math.round(e.getBoundingClientRect().height) === r.alto)) return false;
  // textoPropio: el elemento tiene texto directamente dentro (no solo en sus hijos), p. ej. el texto alternativo de un vídeo.
  if (r.textoPropio && !objetivo.some((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()))) return false;
  // text: el texto debe coincidir, sin distinguir mayúsculas (las tildes sí cuentan): un ejercicio
  // de estructura no debe fallar por escribir «Instituto» en vez de «instituto».
  if (r.text != null && !objetivo.some((e) => mismoTexto(textoDe(e), r.text))) return false;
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

/** Página + CSS: el CSS se inserta en un <style> al final del <head> (o al principio, si no hay head). */
export function componer(css, pagina) {
  if (!pagina) return css;
  const estilo = `<style>\n${css}\n</style>`;
  return /<\/head>/i.test(pagina) ? pagina.replace(/<\/head>/i, `${estilo}\n</head>`) : `${estilo}\n${pagina}`;
}

/** Avisos didácticos de CSS: llaves sin cerrar, declaraciones sin «:» y propiedades o valores que el navegador no entiende. */
export function avisosCSS(css) {
  const avisos = [];
  const limpio = css.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '));
  const lineaDe = (i) => limpio.slice(0, i).split('\n').length;
  let prof = 0;
  let inicio = 0;
  for (let i = 0; i < limpio.length; i++) {
    const c = limpio[i];
    if (c === '{') { prof++; inicio = i + 1; continue; }
    if (c === '}') {
      if (prof === 0) { avisos.push(t(`Línea ${lineaDe(i)}: esta «}» no cierra nada. ¿Falta la «{» después de algún selector?`, `Line ${lineaDe(i)}: this «}» closes nothing. Is a «{» missing after a selector?`)); continue; }
      prof--;
      revisarBloque(limpio.slice(inicio, i), inicio);
      inicio = i + 1;
    }
  }
  if (prof > 0) avisos.push(t(`Falta cerrar una llave «}» (hay ${prof} sin cerrar).`, `A closing brace «}» is missing (${prof} left open).`));
  function revisarBloque(texto, base) {
    if (texto.includes('{')) return; // bloques anidados (@media): se revisan por dentro
    let pos = 0;
    for (const trozo of texto.split(';')) {
      const decl = trozo.trim();
      const at = base + pos + trozo.indexOf(decl);
      pos += trozo.length + 1;
      if (!decl) continue;
      const k = decl.indexOf(':');
      if (k < 0) { avisos.push(t(`Línea ${lineaDe(at)}: «${decl}» no tiene «:». ¿Falta un punto y coma en la línea anterior?`, `Line ${lineaDe(at)}: «${decl}» has no «:». Is a semicolon missing on the previous line?`)); continue; }
      const prop = decl.slice(0, k).trim().toLowerCase();
      const valor = decl.slice(k + 1).replace(/!important\s*$/i, '').trim();
      if (prop.startsWith('--') || typeof CSS === 'undefined' || !CSS.supports) continue;
      if (!CSS.supports(prop, 'inherit')) { avisos.push(t(`Línea ${lineaDe(at)}: «${prop}» no es una propiedad de CSS. ¿Está bien escrita?`, `Line ${lineaDe(at)}: «${prop}» is not a CSS property. Is it spelt correctly?`)); continue; }
      if (valor.includes(':')) {
        const antes = valor.split(/\s+/)[0];
        avisos.push(t(`Línea ${lineaDe(at)}: parece que falta un «;» después de «${antes}». Sin él, el navegador junta dos declaraciones y no entiende ninguna.`, `Line ${lineaDe(at)}: a «;» seems to be missing after «${antes}». Without it, the browser merges two declarations and understands neither.`));
        continue;
      }
      if (valor && !/var\(/.test(valor) && !CSS.supports(prop, valor)) avisos.push(t(`Línea ${lineaDe(at)}: «${valor}» no es un valor válido para «${prop}». El navegador ignora esta declaración.`, `Line ${lineaDe(at)}: «${valor}» is not a valid value for «${prop}». The browser ignores this declaration.`));
    }
  }
  return avisos;
}

class MotorWeb extends MotorBase {
  constructor() {
    super({ nombre: 'HTML/CSS', etiqueta: t('Navegador · listo', 'Browser · ready'), carga: '' });
    this.puedeTrazar = true;
  }

  // Curso de CSS: el código es solo CSS y la página HTML llega aparte (pagina). Sin página,
  // el código es un documento completo (curso de HTML, o CSS escrito dentro de <style>).
  trace(code, _stdin, _seed, { pagina } = {}) {
    return Promise.resolve(CURSO.id === 'css' || pagina ? trazaCSS(code, pagina) : trazaHTML(code));
  }

  run(code, _stdin, _seed, { pagina } = {}) {
    const avisos = pagina ? avisosCSS(code) : avisosHTML(code);
    return Promise.resolve({ status: 'done', preview: componer(code, pagina), segs: avisos.length ? [['err', avisos.map((a) => `⚠ ${a}`).join('\n') + '\n']] : [] });
  }

  check(code, spec) {
    return this._enCola(async () => {
      const previo = revisarCodigo(code, spec);
      if (previo) return previo;
      const avisosDe = (c) => (spec.pagina ? avisosCSS(c) : avisosHTML(c));
      const f = await cargar(componer(code, spec.pagina));
      try {
        const doc = f.contentDocument;
        const casos = spec.dom.map((r) => ({ label: r.label, ok: comprobarRegla(doc, r), regla: r }));
        // domMovil: las mismas comprobaciones, con la página a 375px de ancho (diseño adaptable).
        if (spec.domMovil) {
          const m = await cargar(componer(code, spec.pagina), 375);
          try {
            spec.domMovil.forEach((r) => casos.push({ label: `📱 ${r.label}`, ok: comprobarRegla(m.contentDocument, r), regla: r }));
          } finally {
            m.remove();
          }
        }
        const fallo = casos.find((c) => !c.ok);
        if (fallo) {
          const mis = (spec.misconceptions || []).find((m) => doc.querySelector(m.selector));
          const avisos = avisosDe(code);
          return {
            status: 'fail', category: mis ? 'comprension' : fallo.regla.category || 'logica',
            title: mis ? mis.title : t('La página todavía no cumple lo que se pide', "The page doesn't meet the requirements yet"),
            message: mis ? mis.msg : fallo.regla.msg + (loQueHay(doc, fallo.regla) ? `\n\n${loQueHay(doc, fallo.regla)}` : '') + (avisos.length ? `\n\n${t('Además, revisa esto:', 'Also check this:')} ${avisos[0]}` : ''),
            case: fallo.label, cases: casos.map(({ label, ok }) => ({ label, ok })),
          };
        }
        const lista = casos.map(({ label, ok }) => ({ label, ok }));
        // sinAvisos: la página no debe tener ningún aviso de la Vista previa (aunque el navegador la repare).
        const avisos = spec.sinAvisos ? avisosDe(code) : [];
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
