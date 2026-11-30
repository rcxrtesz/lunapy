// Motor de JavaScript: cada programa se ejecuta en un Web Worker nuevo (js-worker.js),
// con límite de tiempo. Los errores se explican en el idioma de la app, como en Python.
import { t } from '../lib/i18n.js';
import { MotorBase, revisarCodigo, evaluarCasos } from './comprobar.js';
import { instrumentarJS } from './js-traza.js';

const LIMITE_MS = 4000;

export function explicarErrorJS(e, code) {
  const lines = code.split('\n');
  const code_line = e.line && lines[e.line - 1] ? lines[e.line - 1] : '';
  const base = { line: e.line || null, code_line, original: `${e.name}: ${e.message}`, kind: e.name === 'SyntaxError' ? 'sintaxis' : 'ejecucion' };
  const m = e.message || '';
  let r;
  let x;
  if (e.name === 'Timeout') {
    r = { title: t('El programa ha tardado demasiado', 'The program took too long'), explanation: t(`Lo hemos detenido tras ${LIMITE_MS / 1000} segundos para que no bloquee la página.`, `We stopped it after ${LIMITE_MS / 1000} seconds so it doesn't freeze the page.`), suggestion: t('¿Hay un bucle que nunca termina? Comprueba que la condición llega a ser falsa.', 'Is there a loop that never ends? Check that the condition eventually becomes false.') };
  } else if (e.name === 'Limite') {
    r = { title: t('Demasiada salida', 'Too much output'), explanation: t('El programa ha escrito demasiado texto en la consola.', 'The program wrote too much text to the console.'), suggestion: t('¿Hay un console.log dentro de un bucle que no acaba?', 'Is there a console.log inside a loop that never ends?') };
  } else if ((x = /^(\S+) is not defined$/.exec(m))) {
    r = { title: t(`«${x[1]}» no existe`, `«${x[1]}» doesn't exist`), explanation: t(`Usas el nombre ${x[1]}, pero no hay ninguna variable ni función que se llame así (todavía).`, `You use the name ${x[1]}, but there is no variable or function with that name (yet).`), suggestion: t('Revisa que esté bien escrito (JavaScript distingue mayúsculas) y que lo declares con let, const o function antes de usarlo. Si es un texto, va entre comillas.', 'Check the spelling (JavaScript is case-sensitive) and that you declare it with let, const or function before using it. If it is text, put it in quotes.') };
  } else if ((x = /^Cannot access '(.+)' before initialization$/.exec(m))) {
    r = { title: t(`Usas «${x[1]}» antes de crearla`, `You use «${x[1]}» before creating it`), explanation: t(`La variable ${x[1]} se declara más abajo con let o const, y aún no tiene valor en esta línea.`, `The variable ${x[1]} is declared further down with let or const, and has no value yet on this line.`), suggestion: t('Mueve la declaración antes de la línea que la usa.', 'Move the declaration above the line that uses it.') };
  } else if (/^Assignment to constant variable/.test(m)) {
    r = { title: t('No se puede cambiar una constante', "A constant can't be changed"), explanation: t('Intentas dar un valor nuevo a una variable declarada con const.', 'You are trying to give a new value to a variable declared with const.'), suggestion: t('Si el valor tiene que cambiar, decláralo con let en lugar de const.', 'If the value has to change, declare it with let instead of const.') };
  } else if ((x = /^(.+) is not a function$/.exec(m))) {
    r = { title: t(`«${x[1]}» no es una función`, `«${x[1]}» is not a function`), explanation: t(`Pones paréntesis detrás de ${x[1]} para llamarlo, pero lo que guarda no es una función.`, `You put brackets after ${x[1]} to call it, but what it holds is not a function.`), suggestion: t('Revisa el nombre del método (por ejemplo toUpperCase, con U mayúscula) y que la variable contenga lo que crees.', 'Check the method name (for example toUpperCase, with a capital U) and that the variable holds what you think.') };
  } else if ((x = /^Cannot read propert(?:y|ies) of (undefined|null)(?: \(reading '(.+)'\))?/.exec(m))) {
    r = { title: t(`Lees algo de un valor ${x[1]}`, `You read something from a ${x[1]} value`), explanation: t(`Intentas usar ${x[2] ? `.${x[2]}` : 'una propiedad'} de algo que vale ${x[1]} (no tiene valor).`, `You try to use ${x[2] ? `.${x[2]}` : 'a property'} of something that is ${x[1]} (it has no value).`), suggestion: t('Comprueba con console.log qué vale la variable antes de esa línea. ¿Te has salido de la lista o falta un return?', 'Check with console.log what the variable holds before that line. Did you go past the end of the list or forget a return?') };
  } else if ((x = /^Identifier '(.+)' has already been declared$/.exec(m))) {
    r = { title: t(`«${x[1]}» se declara dos veces`, `«${x[1]}» is declared twice`), explanation: t(`Ya existe una variable ${x[1]}: con let o const solo se declara una vez.`, `A variable ${x[1]} already exists: with let or const you only declare it once.`), suggestion: t(`Para cambiar su valor escribe solo ${x[1]} = …, sin let.`, `To change its value just write ${x[1]} = …, without let.`) };
  } else if (/Unexpected end of input/.test(m)) {
    r = { title: t('Falta cerrar algo', 'Something is not closed'), explanation: t('El programa termina antes de cerrar una llave }, un paréntesis ) o un corchete ].', 'The program ends before closing a brace }, a bracket ) or a square bracket ].'), suggestion: t('Cuenta las llaves que abres y las que cierras.', 'Count the braces you open and the ones you close.') };
  } else if (/missing \) after argument list/.test(m)) {
    r = { title: t('Falta un paréntesis o una coma', 'A bracket or a comma is missing'), explanation: t('Al llamar a una función, JavaScript no encuentra el paréntesis de cierre.', "When calling a function, JavaScript can't find the closing bracket."), suggestion: t('Revisa los paréntesis y que los textos estén entre comillas y separados por comas o +.', 'Check the brackets and that texts are in quotes and separated by commas or +.') };
  } else if (/Invalid or unexpected token|Unterminated string/.test(m)) {
    r = { title: t('Un texto sin cerrar o un carácter extraño', 'An unclosed text or a strange character'), explanation: t('Seguramente falta una comilla de cierre, o hay comillas tipográficas (“ ”) en lugar de rectas (" ").', 'Probably a closing quote is missing, or there are curly quotes (“ ”) instead of straight ones (" ").'), suggestion: t('Revisa que cada texto empiece y acabe con el mismo tipo de comillas.', 'Check that every text starts and ends with the same kind of quote.') };
  } else if ((x = /^Unexpected token '?(.+?)'?$/.exec(m)) || (x = /^Unexpected identifier '?(.+?)'?$/.exec(m))) {
    r = { title: t('Algo está mal escrito', 'Something is written wrong'), explanation: t(`JavaScript no esperaba encontrar «${x[1]}» en ese punto.`, `JavaScript didn't expect to find «${x[1]}» there.`), suggestion: t('Mira justo antes: ¿falta un operador, una coma, una llave o unas comillas?', 'Look just before it: is an operator, a comma, a brace or a quote missing?') };
  } else if (/Maximum call stack size exceeded/.test(m)) {
    r = { title: t('Recursión sin fin', 'Endless recursion'), explanation: t('Una función se llama a sí misma una y otra vez sin llegar nunca al caso base.', 'A function calls itself again and again without ever reaching the base case.'), suggestion: t('Comprueba el caso base y que cada llamada se acerque a él.', 'Check the base case and that every call gets closer to it.') };
  } else {
    r = { title: e.name === 'SyntaxError' ? t('Error de sintaxis', 'Syntax error') : t(`Error de ejecución (${e.name})`, `Runtime error (${e.name})`), explanation: m, suggestion: '' };
  }
  return { ...base, type: e.name, ...r };
}

class MotorJS extends MotorBase {
  constructor() {
    super({ nombre: 'JavaScript', etiqueta: t('JavaScript · listo', 'JavaScript · ready'), carga: '' });
    this.puedeTrazar = true;
  }

  /** original: el código tal como lo escribió la alumna (para explicar errores si se ha instrumentado). */
  _ejecutar(code, stdin, { traza = false, original = code } = {}) {
    return new Promise((resolve) => {
      const w = new Worker(new URL('./js-worker.js', import.meta.url));
      const timer = setTimeout(() => { w.terminate(); resolve({ status: 'error', segs: [], error: { name: 'Timeout' } }); }, LIMITE_MS);
      w.onmessage = (e) => { clearTimeout(timer); w.terminate(); resolve(e.data); };
      w.onerror = (e) => { clearTimeout(timer); w.terminate(); e.preventDefault(); resolve({ status: 'error', segs: [], error: { name: 'SyntaxError', message: e.message.replace(/^Uncaught \w+: /, ''), line: null } }); };
      w.postMessage({ code, stdin, traza, principal: t('Programa principal', 'Main program') });
    }).then((r) => {
      if (r.status !== 'error') return r;
      const error = explicarErrorJS(r.error, original);
      if (r.steps && r.steps.length) r.steps[r.steps.length - 1].error = error;
      return { ...r, error, steps: r.steps || [] };
    });
  }

  run(code, stdin = []) { return this._enCola(() => this._ejecutar(code, stdin)); }

  /** Paso a paso: mismo formato que el de Python (steps con line, frames y out). */
  trace(code, stdin = []) {
    return this._enCola(async () => {
      let instrumentado;
      try {
        instrumentado = instrumentarJS(code);
      } catch {
        // Código que no se puede analizar: se ejecuta tal cual para dar el error de JavaScript.
        const r = await this._ejecutar(code, stdin);
        return { ...r, steps: [] };
      }
      return this._ejecutar(instrumentado, stdin, { traza: true, original: code });
    });
  }

  check(code, spec) {
    return this._enCola(async () => {
      const previo = revisarCodigo(code, spec);
      if (previo) return previo;
      const res = [];
      for (const c of spec.cases) res.push(await this._ejecutar(c.call ? `${code}\n${c.call}` : code, c.stdin || []));
      const primero = res[0];
      if (primero && primero.status === 'error' && primero.error.kind === 'sintaxis') {
        return { status: 'fail', category: 'sintaxis', title: primero.error.title, message: primero.error.explanation, error: primero.error, cases: [] };
      }
      return evaluarCasos(spec, res, code);
    });
  }
}

export const crearMotor = () => new MotorJS();
