// Motor de Java: Java 8 real en el navegador con CheerpJ (máquina virtual en WebAssembly)
// y el compilador ECJ de Eclipse. Todo vive en un iframe aparte (java-host.html):
// si un programa se cuelga, se destruye el iframe y se crea otro.
import { t } from '../lib/i18n.js';
import { MotorBase, revisarCodigo, evaluarCasos } from './comprobar.js';

const LIMITE_EJECUCION = 4000; // ms por ejecución (dentro de Java)
const LIMITE_RESPUESTA = 30000; // ms para la respuesta completa (si no llega, se reinicia el motor)

// ---------------------------------------------------------------- errores del compilador
const COMPILADOR = [
  [/^Syntax error, insert "(.+?)" to complete (.+)$/, (m) => ({ title: t(`Falta «${m[1]}»`, `«${m[1]}» is missing`), explanation: t(`Java necesita «${m[1]}» para terminar la instrucción.`, `Java needs «${m[1]}» to finish the statement.`), suggestion: m[1] === ';' ? t('En Java cada instrucción acaba en punto y coma.', 'In Java every statement ends with a semicolon.') : t('Revisa el final de esa línea.', 'Check the end of that line.') })],
  [/^(\w+) cannot be resolved to a variable$/, (m) => ({ title: t(`«${m[1]}» no existe`, `«${m[1]}» doesn't exist`), explanation: t(`Usas ${m[1]}, pero no hay ninguna variable declarada con ese nombre en este punto.`, `You use ${m[1]}, but no variable with that name is declared here.`), suggestion: t(`Declárala antes indicando su tipo (por ejemplo int ${m[1]} = 0;) y revisa mayúsculas. Si es un texto, va entre comillas dobles.`, `Declare it first with its type (for example int ${m[1]} = 0;) and check the capitals. If it is text, put it in double quotes.`) })],
  [/^(\w+) cannot be resolved to a type$/, (m) => ({ title: t(`Java no conoce el tipo «${m[1]}»`, `Java doesn't know the type «${m[1]}»`), explanation: t(`${m[1]} no es un tipo que Java conozca aquí.`, `${m[1]} is not a type Java knows here.`), suggestion: m[1] === 'string' ? t('En Java se escribe String, con S mayúscula.', 'In Java it is written String, with a capital S.') : m[1] === 'Scanner' ? t('Añade import java.util.Scanner; en la primera línea.', 'Add import java.util.Scanner; on the first line.') : t('Revisa cómo se escribe y si hace falta un import.', 'Check the spelling and whether an import is needed.') })],
  [/^Type mismatch: cannot convert from (\S+) to (\S+)$/, (m) => ({ title: t(`No puedes guardar un ${m[1]} en un ${m[2]}`, `You can't store a ${m[1]} in a ${m[2]}`), explanation: t(`La variable es de tipo ${m[2]}, pero el valor es de tipo ${m[1]}. En Java cada variable solo admite valores de su tipo.`, `The variable is of type ${m[2]}, but the value is of type ${m[1]}. In Java each variable only accepts values of its type.`), suggestion: m[1] === 'String' ? t('Para pasar un texto a número usa Integer.parseInt(texto) o Double.parseDouble(texto).', 'To turn text into a number use Integer.parseInt(text) or Double.parseDouble(text).') : m[1] === 'double' && m[2] === 'int' ? t('Un decimal no cabe en un int: declara la variable como double o convierte con (int).', "A decimal doesn't fit in an int: declare the variable as double or convert with (int).") : t('Cambia el tipo de la variable o convierte el valor.', 'Change the type of the variable or convert the value.') })],
  [/^The method (\w+)\((.*)\) is undefined for the type (\w+)$/, (m) => ({ title: t(`El método «${m[1]}» no existe`, `The method «${m[1]}» doesn't exist`), explanation: t(`No hay ningún método ${m[1]} que acepte (${m[2]}) en ${m[3]}.`, `There is no method ${m[1]} accepting (${m[2]}) in ${m[3]}.`), suggestion: t('Revisa el nombre (Java distingue mayúsculas: println, no printLn) y los argumentos.', 'Check the name (Java is case-sensitive: println, not printLn) and the arguments.') })],
  [/^String literal is not properly closed by a double-quote$/, () => ({ title: t('Texto sin cerrar', 'Unclosed text'), explanation: t('Un texto empieza con comillas dobles y no se cierra en la misma línea.', "A text starts with double quotes and isn't closed on the same line."), suggestion: t('Añade las comillas de cierre. En Java los textos van entre comillas dobles " ".', 'Add the closing quotes. In Java texts go between double quotes " ".') })],
  [/^Invalid character constant$/, () => ({ title: t('Comillas simples con un texto', 'Single quotes around a text'), explanation: t("En Java las comillas simples ('a') son para un único carácter (char).", "In Java single quotes ('a') are for a single character (char)."), suggestion: t('Para un texto usa comillas dobles: "hola".', 'For a text use double quotes: "hello".') })],
  [/^The public type (\w+) must be defined in its own file$/, (m) => ({ title: t('La clase tiene que llamarse Main', 'The class must be called Main'), explanation: t(`El archivo se llama Main.java, así que la clase pública tiene que llamarse Main (no ${m[1]}).`, `The file is called Main.java, so the public class must be called Main (not ${m[1]}).`), suggestion: t('Escribe public class Main { … }.', 'Write public class Main { … }.') })],
  [/^This method must return a result of type (\S+)$/, (m) => ({ title: t('Falta el return', 'The return is missing'), explanation: t(`El método promete devolver un ${m[1]}, pero hay algún camino que termina sin return.`, `The method promises to return a ${m[1]}, but some path ends without a return.`), suggestion: t('Asegúrate de que todos los caminos (también el else) acaban con return.', 'Make sure every path (the else too) ends with return.') })],
  [/^Duplicate local variable (\w+)$/, (m) => ({ title: t(`«${m[1]}» se declara dos veces`, `«${m[1]}» is declared twice`), explanation: t(`Ya existe una variable ${m[1]} en este bloque.`, `A variable ${m[1]} already exists in this block.`), suggestion: t(`Para cambiar su valor escribe solo ${m[1]} = …, sin el tipo delante.`, `To change its value just write ${m[1]} = …, without the type in front.`) })],
  [/^The local variable (\w+) may not have been initialized$/, (m) => ({ title: t(`«${m[1]}» puede no tener valor`, `«${m[1]}» may have no value`), explanation: t(`Usas ${m[1]} antes de estar seguro de que tiene un valor.`, `You use ${m[1]} before it surely has a value.`), suggestion: t(`Dale un valor inicial al declararla, por ejemplo int ${m[1]} = 0;`, `Give it a starting value when declaring it, for example int ${m[1]} = 0;`) })],
  [/^Unreachable code$/, () => ({ title: t('Código que nunca se ejecuta', 'Code that never runs'), explanation: t('Hay instrucciones después de un return o de un bucle infinito.', 'There are statements after a return or an infinite loop.'), suggestion: t('Quita esas líneas o muévelas antes del return.', 'Remove those lines or move them before the return.') })],
  [/^Syntax error on token "(.+?)", (.+)$/, (m) => ({ title: t('Algo está mal escrito', 'Something is written wrong'), explanation: t(`Java no esperaba «${m[1]}» en ese punto (${m[2]}).`, `Java didn't expect «${m[1]}» there (${m[2]}).`), suggestion: t('Mira justo antes: ¿falta un punto y coma, un paréntesis o una llave?', 'Look just before it: is a semicolon, a bracket or a brace missing?') })],
];

export function explicarCompilacion(salida, code) {
  const bloques = salida.split(/^-{10}$/m).map((b) => b.trim()).filter((b) => /ERROR in/.test(b));
  const b = bloques[0] || salida;
  const linea = +((/\(at line (\d+)\)/.exec(b) || [])[1]) || null;
  const partes = b.split('\n');
  const mensaje = partes[partes.length - 1].trim();
  let r = null;
  for (const [re, f] of COMPILADOR) { const m = re.exec(mensaje); if (m) { r = f(m); break; } }
  if (!r) r = { title: t('El programa no compila', "The program doesn't compile"), explanation: mensaje, suggestion: '' };
  if (bloques.length > 1) r.suggestion = `${r.suggestion} ${t(`(Hay ${bloques.length} errores: corrige primero este y vuelve a probar.)`, `(There are ${bloques.length} errors: fix this one first and try again.)`)}`.trim();
  return { kind: 'sintaxis', type: 'CompileError', line: linea, code_line: linea ? code.split('\n')[linea - 1] || '' : '', original: mensaje, ...r };
}

// ---------------------------------------------------------------- errores al ejecutar
const EJECUCION = {
  'java.lang.ArithmeticException': () => ({ title: t('División entre cero', 'Division by zero'), explanation: t('Divides un número entero entre 0.', 'You divide an integer by 0.'), suggestion: t('Comprueba con un if que el divisor no sea 0.', 'Check with an if that the divisor is not 0.') }),
  'java.lang.ArrayIndexOutOfBoundsException': (msg) => ({ title: t('Te sales del array', 'You go past the end of the array'), explanation: t(`Usas la posición ${msg || ''}, que no existe. Las posiciones van de 0 a length - 1.`, `You use position ${msg || ''}, which doesn't exist. Positions go from 0 to length - 1.`), suggestion: t('Revisa la condición del for: suele ser i < array.length, no <=.', 'Check the for condition: it is usually i < array.length, not <=.') }),
  'java.lang.StringIndexOutOfBoundsException': () => ({ title: t('Te sales del texto', 'You go past the end of the text'), explanation: t('Pides un carácter en una posición que el texto no tiene.', 'You ask for a character at a position the text does not have.'), suggestion: t('Las posiciones van de 0 a length() - 1.', 'Positions go from 0 to length() - 1.') }),
  'java.lang.NullPointerException': () => ({ title: t('Usas algo que vale null', 'You use something that is null'), explanation: t('Llamas a un método o lees un atributo de una variable que no apunta a ningún objeto.', 'You call a method or read a field of a variable that points to no object.'), suggestion: t('¿Te falta crear el objeto con new?', 'Did you forget to create the object with new?') }),
  'java.lang.NumberFormatException': (msg) => ({ title: t('Ese texto no es un número', "That text isn't a number"), explanation: t(`Intentas convertir en número algo que no lo es ${msg || ''}.`, `You try to turn something that isn't a number into one ${msg || ''}.`), suggestion: t('Comprueba qué texto llega a Integer.parseInt.', 'Check which text reaches Integer.parseInt.') }),
  'java.util.InputMismatchException': () => ({ title: t('El dato no es del tipo esperado', "The input isn't the expected type"), explanation: t('El programa esperaba un número (nextInt / nextDouble) y ha llegado otra cosa.', 'The program expected a number (nextInt / nextDouble) and got something else.'), suggestion: t('Escribe un número, o léelo con nextLine() y conviértelo.', 'Type a number, or read it with nextLine() and convert it.') }),
  'java.lang.StackOverflowError': () => ({ title: t('Recursión sin fin', 'Endless recursion'), explanation: t('Un método se llama a sí mismo sin llegar nunca al caso base.', 'A method calls itself without ever reaching the base case.'), suggestion: t('Revisa el caso base.', 'Check the base case.') }),
  'java.lang.ClassCastException': () => ({ title: t('Conversión de tipo imposible', 'Impossible type conversion'), explanation: t('Intentas tratar un objeto como si fuera de otra clase.', 'You try to treat an object as if it were of another class.'), suggestion: t('Comprueba con instanceof antes de convertir.', 'Check with instanceof before converting.') }),
};

function explicarEjecucion(traza, code) {
  if (traza === 'TIMEOUT') return { kind: 'ejecucion', type: 'Timeout', line: null, code_line: '', original: '', title: t('El programa ha tardado demasiado', 'The program took too long'), explanation: t(`Lo hemos detenido tras ${LIMITE_EJECUCION / 1000} segundos.`, `We stopped it after ${LIMITE_EJECUCION / 1000} seconds.`), suggestion: t('¿Hay un bucle que nunca termina?', 'Is there a loop that never ends?') };
  if (traza === 'NO_MAIN' || traza === 'NO_MAIN_METHOD') return { kind: 'sintaxis', type: 'NoMain', line: null, code_line: '', original: '', title: t('Falta la clase Main con su main', 'The Main class with its main is missing'), explanation: t('El programa empieza en public static void main(String[] args), dentro de public class Main.', 'The program starts at public static void main(String[] args), inside public class Main.'), suggestion: t('Revisa que la clase se llame Main y que main esté bien escrito.', 'Check that the class is called Main and main is spelled correctly.') };
  const primera = traza.split('\n')[0];
  const [, clase, msg] = /^([\w.$]+)(?::\s*(.*))?$/.exec(primera) || [null, primera, ''];
  const linea = +((/at Main\.\w+\(Main\.java:(\d+)\)/.exec(traza) || [])[1]) || null;
  const f = EJECUCION[clase];
  const r = f ? f(msg) : { title: t(`Error de ejecución (${clase.split('.').pop()})`, `Runtime error (${clase.split('.').pop()})`), explanation: msg || primera, suggestion: '' };
  return { kind: 'ejecucion', type: clase.split('.').pop(), line: linea, code_line: linea ? code.split('\n')[linea - 1] || '' : '', original: primera, ...r };
}

const pideMasDatos = (traza) => /^java\.util\.NoSuchElementException/.test(traza) && /Scanner/.test(traza);

// ---------------------------------------------------------------- límite de tiempo
// CheerpJ ejecuta Java en el mismo hilo que la página: un bucle infinito la congelaría y ningún
// temporizador llegaría a saltar. Por eso, antes de compilar, se añade Ejecutor.tick() a la
// condición de cada while / for / do-while (en la misma línea, para no mover los números de línea).
// tick() lanza un error cuando se pasa el tiempo; la recursión infinita ya acaba en StackOverflowError.

/** Índice del paréntesis que cierra el que abre en `i`, saltando textos y comentarios (-1 si no hay). */
function cierre(code, i) {
  let prof = 0;
  for (let k = i; k < code.length; k++) {
    const c = code[k];
    if (c === '"' || c === "'") { k = finTexto(code, k); continue; }
    if (c === '/' && code[k + 1] === '/') { k = code.indexOf('\n', k); if (k < 0) return -1; continue; }
    if (c === '/' && code[k + 1] === '*') { k = code.indexOf('*/', k + 2); if (k < 0) return -1; k += 1; continue; }
    if (c === '(') prof++;
    else if (c === ')' && --prof === 0) return k;
  }
  return -1;
}

function finTexto(code, k) {
  const q = code[k];
  for (let j = k + 1; j < code.length; j++) {
    if (code[j] === '\\') j++;
    else if (code[j] === q || code[j] === '\n') return j;
  }
  return code.length;
}

/** Divide por `;` de primer nivel (para la cabecera de un for). */
function partesFor(s) {
  const partes = [];
  let prof = 0;
  let ini = 0;
  for (let k = 0; k < s.length; k++) {
    const c = s[k];
    if (c === '"' || c === "'") k = finTexto(s, k);
    else if ('([{'.includes(c)) prof++;
    else if (')]}'.includes(c)) prof--;
    else if (c === ';' && prof === 0) { partes.push(s.slice(ini, k)); ini = k + 1; }
  }
  partes.push(s.slice(ini));
  return partes;
}

export function instrumentar(code) {
  let out = '';
  let k = 0;
  while (k < code.length) {
    const c = code[k];
    if (c === '"' || c === "'") { const f = finTexto(code, k); out += code.slice(k, f + 1); k = f + 1; continue; }
    if (c === '/' && code[k + 1] === '/') { let f = code.indexOf('\n', k); if (f < 0) f = code.length; out += code.slice(k, f); k = f; continue; }
    if (c === '/' && code[k + 1] === '*') {
      // ECJ dentro de CheerpJ falla con algunos /** … */ (Javadoc): se convierten en /* … */
      // (mismo número de caracteres y de líneas).
      let f = code.indexOf('*/', k + 2);
      f = f < 0 ? code.length : f + 2;
      out += code.slice(k, f).replace(/^\/\*\*(?!\/)/, '/* ');
      k = f;
      continue;
    }
    const m = /^(while|for)\b(\s*)\(/.exec(code.slice(k, k + 16));
    const antes = k === 0 ? '' : code[k - 1];
    if (m && !/[\w$.]/.test(antes)) {
      const abre = k + m[1].length + m[2].length;
      const fin = cierre(code, abre);
      if (fin > 0) {
        const dentro = code.slice(abre + 1, fin);
        let nuevo = dentro;
        if (m[1] === 'while') nuevo = `Ejecutor.tick() && (${dentro})`;
        else {
          const p = partesFor(dentro);
          if (p.length === 3) nuevo = `${p[0]};${p[1].trim() ? `Ejecutor.tick() && (${p[1]})` : 'Ejecutor.tick()'};${p[2]}`;
        }
        out += `${m[1]}${m[2]}(${instrumentar(nuevo)})`;
        k = fin + 1;
        continue;
      }
    }
    out += c;
    k++;
  }
  return out;
}

// ---------------------------------------------------------------- motor
class MotorJava extends MotorBase {
  constructor() {
    super({ nombre: 'Java', etiqueta: t('Java 8 · listo', 'Java 8 · ready'), carga: t('Preparando Java en tu navegador… (la primera vez tarda unos segundos)', 'Getting Java ready in your browser… (takes a few seconds the first time)') });
    this.marco = null;
    this.pendientes = new Map();
    this.siguiente = 1;
    window.addEventListener('message', (ev) => {
      if (ev.origin !== location.origin || !this.marco || ev.source !== this.marco.contentWindow || !ev.data || !ev.data.motorJava) return;
      const m = ev.data;
      if (m.tipo === 'listo') return this._set('ready');
      if (m.tipo === 'fallo') return this._set('error', { error: m.mensaje });
      const p = this.pendientes.get(m.id);
      if (p) { this.pendientes.delete(m.id); clearTimeout(p.timer); p.resolve(m); }
    });
  }

  start() {
    if (this.marco) return;
    this._set('loading');
    const f = document.createElement('iframe');
    f.src = new URL('./java-host.html', import.meta.url).href;
    f.setAttribute('aria-hidden', 'true');
    f.tabIndex = -1;
    f.style.cssText = 'position:fixed;width:1px;height:1px;left:-10px;top:-10px;border:0;opacity:0;pointer-events:none';
    document.body.appendChild(f);
    this.marco = f;
  }

  _reiniciar() {
    if (this.marco) this.marco.remove();
    this.marco = null;
    this.start();
  }

  _pedir(code, entradas) {
    this.start();
    return new Promise((resolve) => {
      const id = this.siguiente++;
      const timer = setTimeout(() => {
        this.pendientes.delete(id);
        this._reiniciar();
        resolve({ id, ejecuciones: entradas.map(() => ({ salida: '', error: 'TIMEOUT' })) });
      }, LIMITE_RESPUESTA + (this.state === 'ready' ? 0 : 60000));
      this.pendientes.set(id, { resolve, timer });
      const enviar = () => this.marco.contentWindow.postMessage({ motorJava: true, id, code: instrumentar(code), original: code, entradas, limite: LIMITE_EJECUCION }, location.origin);
      if (this.marco.contentDocument && this.marco.contentDocument.readyState === 'complete') enviar();
      else this.marco.addEventListener('load', enviar, { once: true });
    });
  }

  _resultado(code, r, stdin) {
    if (r.fallo) return { status: 'error', segs: [], error: { kind: 'ejecucion', title: t('Error interno de Java', 'Internal Java error'), explanation: r.fallo, suggestion: '', original: '' } };
    if (r.compilacion) return { status: 'error', segs: [], error: explicarCompilacion(r.compilacion, code), compilacion: true };
    const { salida, error } = r.ejecuciones[0];
    const segs = salida ? [['out', salida]] : [];
    if (stdin && stdin.length) segs.push(['in', `${t('Datos introducidos', 'Input given')}: ${stdin.join(' · ')}\n`]);
    if (!error) return { status: 'done', segs };
    if (pideMasDatos(error)) return { status: 'need_input', segs: salida ? [['out', salida]] : [], prompt: salida.split('\n').pop() };
    return { status: 'error', segs, error: explicarEjecucion(error, code) };
  }

  run(code, stdin = []) {
    return this._enCola(async () => {
      const r = await this._pedir(code, [stdin.length ? `${stdin.join('\n')}\n` : '']);
      return this._resultado(code, r, stdin);
    });
  }

  check(code, spec) {
    return this._enCola(async () => {
      const previo = revisarCodigo(code, spec);
      if (previo) return previo;
      const r = await this._pedir(code, spec.cases.map((c) => (c.stdin && c.stdin.length ? `${c.stdin.join('\n')}\n` : '')));
      if (r.compilacion || r.fallo) {
        const res = this._resultado(code, r);
        return { status: 'fail', category: res.error.kind, title: res.error.title, message: res.error.explanation, error: res.error, cases: [] };
      }
      const resultados = r.ejecuciones.map(({ salida, error }) => {
        const segs = salida ? [['out', salida]] : [];
        if (!error) return { status: 'done', segs };
        if (pideMasDatos(error)) return { status: 'need_input', segs };
        return { status: 'error', segs, error: explicarEjecucion(error, code) };
      });
      return evaluarCasos(spec, resultados, code);
    });
  }
}

export const crearMotor = () => new MotorJava();
