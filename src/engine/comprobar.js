// Comprobación común a los motores de JavaScript y Java: misma forma de «spec» y de resultado
// que el validador de Python (runtime.py), para que la interfaz no tenga que distinguirlos.
//
//   spec = {
//     blanks: true,                       // el código inicial tiene huecos ___
//     cases: [{ label, stdin: [...], call: 'console.log(f(2))', out_lines: [...] }],
//     must: [{ re: 'for\\s*\\(', msg }],  // el código debe usar algo concreto
//     misconceptions: [{ out_lines | out_contains, title, msg, category }],
//     logic_msg: 'texto de ayuda si la salida no coincide',
//   }
import { t } from '../lib/i18n.js';

export const normalizar = (s) => String(s ?? '').replace(/\r/g, '').split('\n').map((l) => l.replace(/\s+$/, '')).join('\n').replace(/\n+$/, '');
const lineas = (salida) => normalizar(salida).split('\n').filter((l, i, a) => l !== '' || i < a.length - 1);
const salidaDe = (segs) => segs.filter(([k]) => k === 'out').map(([, s]) => s).join('');

/** Antes de ejecutar: huecos sin rellenar. */
export function revisarCodigo(code, spec) {
  if (spec.blanks && code.includes('___')) {
    return { status: 'fail', category: 'incompleto', title: t('Quedan huecos por completar', 'There are still gaps to fill in'), message: t('Sustituye cada `___` por el código que falta.', 'Replace each `___` with the missing code.'), cases: [] };
  }
  return null;
}

/** Con todos los casos superados: reglas sobre el propio código (por ejemplo, «calcula a partir de edad»). */
export function revisarReglas(code, spec, casos) {
  for (const r of spec.must || []) {
    if (!new RegExp(r.re, r.flags || '').test(code)) {
      return { status: 'fail', category: r.category || 'comprension', title: r.title || t('Revisa qué pide el enunciado', 'Check what the task asks for'), message: r.msg, cases: casos };
    }
  }
  return null;
}

/**
 * Compara los resultados de cada caso con lo esperado.
 * resultados[i] = { status, segs, error } (lo que devuelve run()).
 */
export function evaluarCasos(spec, resultados, code = '') {
  const casos = [];
  let primerFallo = null;
  spec.cases.forEach((c, i) => {
    const r = resultados[i];
    const label = c.label || t(`Caso ${i + 1}`, `Case ${i + 1}`);
    if (!r || r.status === 'error' || r.status === 'need_input') {
      casos.push({ label, ok: false });
      if (!primerFallo) {
        const err = r && r.error;
        primerFallo = r && r.status === 'need_input'
          ? { status: 'fail', category: 'logica', title: t('El programa pide más datos de los previstos', 'The program asks for more input than expected'), message: t('Revisa cuántas veces lees datos: este caso solo proporciona ', 'Check how many times you read input: this case only provides ') + (c.stdin || []).length + t(' dato(s).', ' value(s).'), case: label }
          : { status: 'fail', category: (err && err.kind) || 'ejecucion', title: (err && err.title) || t('Error al ejecutar', 'Error while running'), message: err && err.explanation, error: err, case: label };
      }
      return;
    }
    const got = salidaDe(r.segs);
    const ok = normalizar(got) === normalizar((c.out_lines || []).join('\n'));
    casos.push({ label, ok });
    if (ok || primerFallo) return;
    const detail = { expected: (c.out_lines || []).join('\n'), got: normalizar(got) };
    const mis = (spec.misconceptions || []).find((m) => (m.out_lines && normalizar(got) === normalizar(m.out_lines.join('\n')))
      || (m.out_contains && got.includes(m.out_contains)));
    primerFallo = mis
      ? { status: 'fail', category: mis.category || 'comprension', title: mis.title || t('Revisa qué pide el enunciado', 'Check what the task asks for'), message: mis.msg, case: label, detail }
      : { status: 'fail', category: 'logica', title: t('El programa se ejecuta, pero el resultado no es el esperado', "The program runs, but the result isn't the expected one"), message: spec.logic_msg || '', case: label, detail };
  });
  if (primerFallo) return { ...primerFallo, cases: casos };
  const regla = revisarReglas(code, spec, casos);
  if (regla) return regla;
  return {
    status: 'pass', category: 'correcto', title: t('¡Correcto! Supera todos los casos de prueba', 'Correct! It passes every test case'),
    message: casos.length > 1 ? t(`Tu programa funciona en los ${casos.length} casos, incluidos los casos límite.`, `Your program works in all ${casos.length} cases, including the edge cases.`) : '',
    cases: casos,
  };
}

/** Motor mínimo con la misma interfaz que el de Python (estado, suscripción, cola). */
export class MotorBase {
  constructor({ nombre, etiqueta, carga }) {
    this.state = 'idle';
    this.error = null;
    this.python = null; // compatibilidad con la interfaz original
    this.nombre = nombre; // «JavaScript», «Java»…
    this.etiqueta = etiqueta; // lo que se ve en la píldora del motor cuando está listo
    this.carga = carga; // aviso mientras carga
    this.puedeTrazar = false;
    this.listeners = new Set();
    this.cola = Promise.resolve();
  }

  subscribe(fn) { this.listeners.add(fn); return () => this.listeners.delete(fn); }
  _set(state, extra = {}) { Object.assign(this, { state }, extra); this.listeners.forEach((fn) => fn(this)); }
  start() { if (this.state === 'idle') this._set('ready'); }

  /** Ejecuta las peticiones de una en una. */
  _enCola(fn) {
    const p = this.cola.then(fn, fn);
    this.cola = p.catch(() => {});
    return p;
  }

  trace() { return Promise.resolve({ status: 'error', segs: [], steps: [], error: { title: t('Paso a paso no disponible', 'Step by step not available'), explanation: t(`El visualizador paso a paso todavía solo funciona con Python.`, 'The step-by-step visualiser only works with Python for now.'), suggestion: '', kind: 'ejecucion', original: '' } }); }
}
