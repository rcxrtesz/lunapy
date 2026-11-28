// Paso a paso de JavaScript: instrumenta el programa (con Acorn) para que el worker
// registre un paso ANTES de cada instrucción y en cada comprobación de un bucle, con
// las variables visibles en ese momento, igual que sys.settrace en Python.
//
// Solo se INSERTA texto (nunca saltos de línea), así que los números de línea de los
// errores siguen coincidiendo con los del código de la alumna.
//
// Funciones que el worker define para el código instrumentado:
//   __p(linea)                       registra un paso
//   __ent(tipo, nombre, () => vars)   entra en una función ('f') o en un bloque ('b')
//   __sal()                          sale (en un finally)
//   __v(() => x)                     lee una variable (o «sin valor» si aún no existe)
import { parse } from '../../vendor/acorn/acorn.js';

const LISTAS = { Program: 'body', BlockStatement: 'body', StaticBlock: 'body' };
const NO_PASO = new Set(['EmptyStatement']);

/** Nombres que declara un patrón (x, [a, b], { c, d: e }, ...resto, x = 1). */
function nombresDe(p, out = []) {
  if (!p) return out;
  if (p.type === 'Identifier') out.push(p.name);
  else if (p.type === 'ObjectPattern') p.properties.forEach((q) => nombresDe(q.type === 'RestElement' ? q.argument : q.value, out));
  else if (p.type === 'ArrayPattern') p.elements.forEach((e) => nombresDe(e, out));
  else if (p.type === 'RestElement') nombresDe(p.argument, out);
  else if (p.type === 'AssignmentPattern') nombresDe(p.left, out);
  return out;
}

/** Declaraciones con let/const/class/function hechas directamente en una lista de instrucciones. */
function declaracionesDeBloque(body) {
  const out = [];
  for (const s of body) {
    if (s.type === 'VariableDeclaration' && s.kind !== 'var') s.declarations.forEach((d) => nombresDe(d.id, out));
    else if ((s.type === 'FunctionDeclaration' || s.type === 'ClassDeclaration') && s.id) out.push(s.id.name);
  }
  return out;
}

/** Variables con var en una función (sin entrar en funciones anidadas). */
function varsDeFuncion(nodo, out = []) {
  if (!nodo || typeof nodo !== 'object') return out;
  if (Array.isArray(nodo)) { nodo.forEach((n) => varsDeFuncion(n, out)); return out; }
  if (nodo.type === 'VariableDeclaration' && nodo.kind === 'var') nodo.declarations.forEach((d) => nombresDe(d.id, out));
  for (const k of Object.keys(nodo)) {
    if (k === 'loc' || k === 'start' || k === 'end') continue;
    const v = nodo[k];
    if (v && typeof v === 'object' && !/Function/.test(v.type || '')) varsDeFuncion(v, out);
  }
  return out;
}

const lector = (nombres) => `()=>({${[...new Set(nombres)].map((n) => `${JSON.stringify(n)}:__v(()=>${n})`).join(',')}})`;

function nombreDeFuncion(f, padre, clave) {
  if (f.id) return f.id.name;
  if (padre && padre.type === 'VariableDeclarator' && padre.id.type === 'Identifier') return padre.id.name;
  if (padre && (padre.type === 'Property' || padre.type === 'MethodDefinition' || padre.type === 'PropertyDefinition') && padre.key) return padre.key.name || padre.key.value;
  if (padre && padre.type === 'AssignmentExpression' && padre.left.type === 'Identifier') return padre.left.name;
  return clave === 'callee' ? '(anónima)' : '(anónima)';
}

/** Devuelve el código instrumentado, o lanza el SyntaxError de Acorn. */
export function instrumentarJS(code) {
  const ast = parse(code, { ecmaVersion: 'latest', sourceType: 'script', locations: true, preserveParens: true, allowReturnOutsideFunction: false });
  const edits = []; // { pos, cierre: bool, prof, texto }
  const abrir = (pos, prof, texto) => edits.push({ pos, cierre: false, prof, texto });
  const cerrar = (pos, prof, texto) => edits.push({ pos, cierre: true, prof, texto });
  const linea = (n) => n.loc.start.line;

  // Una instrucción suelta (cuerpo de if/for/while sin llaves) se envuelve en un bloque con su paso.
  // lineaPadre: si la instrucción está en la misma línea que su if/else, no se repite el paso.
  function envolver(stmt, prof, extra = [], lineaPadre = null) {
    if (stmt.type === 'BlockStatement') return bloque(stmt, prof, extra);
    abrir(stmt.start, prof, `{${extra.length ? `try{__ent('b','',${lector(extra)});` : ''}`);
    if (linea(stmt) !== lineaPadre) paso(stmt, prof + 1);
    visitar(stmt, prof + 1);
    cerrar(stmt.end, prof, `${extra.length ? '}finally{__sal()}' : ''}}`);
  }

  function paso(stmt, prof) {
    if (NO_PASO.has(stmt.type) || stmt.type === 'FunctionDeclaration' || stmt.type === 'ClassDeclaration') return;
    // Los while y for con condición ya registran un paso cada vez que la comprueban.
    // Los for…of / for…in registran uno al empezar cada vuelta.
    if (stmt.type === 'WhileStatement' || (stmt.type === 'ForStatement' && stmt.test) || stmt.type === 'ForOfStatement' || stmt.type === 'ForInStatement') return;
    abrir(stmt.start, prof, `__p(${linea(stmt)});`);
  }

  function lista(body, prof) {
    body.forEach((s) => { paso(s, prof); visitar(s, prof); });
  }

  function bloque(b, prof, extra = []) {
    const nombres = [...extra, ...declaracionesDeBloque(b.body)];
    if (nombres.length) {
      abrir(b.start + 1, prof, `try{__ent('b','',${lector(nombres)});`);
      cerrar(b.end - 1, prof, '}finally{__sal()}');
    }
    lista(b.body, prof + 1);
  }

  function funcion(f, prof, padre, clave) {
    const nombre = nombreDeFuncion(f, padre, clave);
    const params = f.params.flatMap((p) => nombresDe(p));
    if (f.body.type === 'BlockStatement') {
      const nombres = [...params, ...varsDeFuncion(f.body.body), ...declaracionesDeBloque(f.body.body)];
      abrir(f.body.start + 1, prof, `try{__ent('f',${JSON.stringify(nombre)},${lector(nombres)});`);
      cerrar(f.body.end - 1, prof, '}finally{__sal()}');
      f.params.forEach((p) => visitar(p, prof));
      lista(f.body.body, prof + 1);
    } else {
      // Flecha con expresión: x => x * 2  →  x => {…; return (x * 2) …}
      abrir(f.body.start, prof, `{try{__ent('f',${JSON.stringify(nombre)},${lector(params)});__p(${linea(f.body)});return (`);
      cerrar(f.body.end, prof, ');}finally{__sal()}}');
      f.params.forEach((p) => visitar(p, prof));
      visitar(f.body, prof + 1);
    }
  }

  function prueba(test, l, prof) {
    if (!test) return;
    abrir(test.start, prof, `(__p(${l}),`);
    cerrar(test.end, prof, ')');
    visitar(test, prof + 1);
  }

  function visitar(n, prof, padre = null, clave = null) {
    if (!n || typeof n !== 'object') return;
    switch (n.type) {
      case 'FunctionDeclaration': case 'FunctionExpression': case 'ArrowFunctionExpression':
        return funcion(n, prof, padre, clave);
      case 'BlockStatement': return bloque(n, prof);
      case 'IfStatement':
        visitar(n.test, prof);
        envolver(n.consequent, prof, [], linea(n));
        if (n.alternate) envolver(n.alternate, prof);
        return;
      case 'WhileStatement':
        prueba(n.test, linea(n), prof);
        return envolver(n.body, prof);
      case 'DoWhileStatement':
        envolver(n.body, prof);
        return prueba(n.test, linea(n.test), prof);
      case 'ForStatement': {
        const extra = n.init && n.init.type === 'VariableDeclaration' && n.init.kind !== 'var' ? n.init.declarations.flatMap((d) => nombresDe(d.id)) : [];
        if (n.init) visitar(n.init, prof);
        prueba(n.test, linea(n), prof);
        if (n.update) visitar(n.update, prof);
        return envolver(n.body, prof, extra);
      }
      case 'ForInStatement': case 'ForOfStatement': {
        const extra = n.left.type === 'VariableDeclaration' && n.left.kind !== 'var' ? n.left.declarations.flatMap((d) => nombresDe(d.id)) : [];
        visitar(n.right, prof);
        // Un paso por vuelta, en la línea del for, antes de entrar en el cuerpo.
        if (n.body.type === 'BlockStatement') {
          abrir(n.body.start + 1, prof, `__p(${linea(n)});`);
          return bloque(n.body, prof + 1, extra);
        }
        abrir(n.body.start, prof, `{__p(${linea(n)});`);
        return envolver(n.body, prof + 1, extra), cerrar(n.body.end, prof, '}');
      }
      case 'SwitchStatement':
        visitar(n.discriminant, prof);
        n.cases.forEach((c) => { if (c.test) visitar(c.test, prof); lista(c.consequent, prof + 1); });
        return;
      case 'TryStatement':
        bloque(n.block, prof);
        if (n.handler) bloque(n.handler.body, prof, nombresDe(n.handler.param));
        if (n.finalizer) bloque(n.finalizer, prof);
        return;
      case 'LabeledStatement':
        return envolver(n.body, prof);
      default:
        for (const k of Object.keys(n)) {
          if (k === 'loc' || k === 'type' || k === 'start' || k === 'end') continue;
          const v = n[k];
          if (Array.isArray(v)) v.forEach((x) => x && typeof x.type === 'string' && visitar(x, prof + 1, n, k));
          else if (v && typeof v.type === 'string') visitar(v, prof + 1, n, k);
        }
    }
  }

  // Programa principal: un marco con sus variables globales.
  const globales = [...varsDeFuncion(ast.body), ...declaracionesDeBloque(ast.body)];
  abrir(0, -1, `try{__ent('f','',${lector(globales)});`);
  cerrar(code.length, -1, '\n}finally{__sal()}');
  lista(ast.body, 0);

  // Aplicar inserciones: por posición; en la misma posición, cierres antes que aperturas,
  // aperturas de fuera hacia dentro y cierres de dentro hacia fuera.
  edits.sort((a, b) => a.pos - b.pos || (a.cierre === b.cierre ? (a.cierre ? b.prof - a.prof : a.prof - b.prof) : a.cierre ? -1 : 1));
  let out = '';
  let last = 0;
  for (const e of edits) { out += code.slice(last, e.pos) + e.texto; last = e.pos; }
  return out + code.slice(last);
}
