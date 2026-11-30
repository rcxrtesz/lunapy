// JavaScript · Módulo 4 · Funciones.
// MDN «Functions — reusable blocks of code», «Build your own function» y «Function return
// values»; javascript.info «Function expressions» y «Arrow functions, the basics».
// Las actividades comprueban las funciones llamándolas con distintos datos (case.call).

export const CONCEPTS_M4 = {
  'js-funciones': { name: 'Definir y llamar funciones', short: 'Funciones' },
  'js-return': { name: 'Devolver valores con return', short: 'return' },
  'js-flecha': { name: 'Funciones flecha', short: 'Flecha' },
  'js-ambito': { name: 'Ámbito de las variables', short: 'Ámbito' },
  'js-callbacks': { name: 'Funciones como valores', short: 'Callbacks' },
};

// ===================================================================== 4.1
const L_FUNCIONES = {
  id: 'js-funciones', moduleId: 'js-m4', code: '4.1', title: 'Funciones, parámetros y return', minutes: 30, bonusXp: 25,
  teaser: 'Una función es un trozo de código con nombre que puedes usar tantas veces como quieras. Es la herramienta más importante para organizar un programa.',
  celebration: 'Ya sabes definir funciones, pasarles datos y recoger su resultado con return.',
  objectives: ['Definir una función y llamarla', 'Pasarle datos con parámetros', 'Devolver un resultado con return', 'Distinguir return de console.log'],
  prerequisites: ['Módulo 3'],
  steps: [
    {
      id: 'definir', title: 'Definir y llamar', concepts: ['js-funciones'],
      blocks: [
        { type: 'p', text: 'Ya has usado funciones: `console.log`, `prompt`, `Math.round`… Ahora crearás las tuyas. Se **definen** una vez con `function nombre() { … }` y se **llaman** (se ejecutan) escribiendo su nombre con paréntesis.' },
        { type: 'trace', code: 'function saludar() {\n  console.log("¡Hola!");\n  console.log("Bienvenida a Moonix");\n}\n\nsaludar();\nsaludar();' },
        { type: 'p', text: 'Fíjate en el paso a paso: al definirla no pasa nada; el código de dentro se ejecuta **cada vez** que se llama.' },
        {
          type: 'five', items: {
            'Qué es': 'Un bloque de código con nombre que se ejecuta cuando se llama.',
            'Para qué sirve': 'Para no repetir código y para dividir un problema grande en partes pequeñas.',
            'Cómo funciona': 'Se define con function, se llama con nombre(…) y puede devolver un valor.',
            'Cuándo usarlo': 'Cuando un trozo de código se repite o hace una tarea con sentido propio.',
            'Errores típicos': 'Olvidar los paréntesis al llamarla o usar console.log donde hace falta return.',
          },
        },
      ],
    },
    {
      id: 'parametros', title: 'Parámetros', concepts: ['js-funciones'],
      blocks: [
        { type: 'p', text: 'Los **parámetros** son variables que la función recibe entre paréntesis. Al llamarla, le pasas los valores (**argumentos**) en el mismo orden.' },
        { type: 'trace', code: 'function presentar(nombre, edad) {\n  console.log(`${nombre} tiene ${edad} años`);\n}\n\npresentar("Ada", 36);\npresentar("Alan", 41);' },
        { type: 'more', summary: 'Valores por defecto', items: ['Un parámetro puede tener un valor por defecto: `function saludar(nombre = "amiga") { … }`. Si al llamarla no se pasa, vale `"amiga"`.', 'Si falta un argumento sin valor por defecto, el parámetro vale `undefined`.'] },
        {
          type: 'check', id: 'js-q-param', concept: 'js-funciones', mode: 'text',
          question: '¿Qué mostrará?', code: 'function resta(a, b) {\n  console.log(a - b);\n}\nresta(2, 10);', answer: '-8',
          explain: 'El orden importa: `a` vale 2 y `b` vale 10.',
        },
      ],
    },
    {
      id: 'return', title: 'Devolver con return', concepts: ['js-return'],
      blocks: [
        { type: 'p', text: '`return valor` hace que la función **devuelva** un resultado a quien la llamó, que puede guardarlo, mostrarlo u operar con él. Además, **termina** la función en el acto.' },
        { type: 'trace', code: 'function doble(n) {\n  return n * 2;\n}\n\nconst a = doble(5);\nconst b = doble(a) + 1;\nconsole.log(a, b);' },
        { type: 'callout', tone: 'warn', title: 'return no es console.log', text: '`console.log` **muestra** algo en la consola, pero la función no devuelve nada (devuelve `undefined`). Si quieres **usar** el resultado, necesitas `return`. Regla práctica: las funciones que calculan, devuelven; quien las llama decide si lo muestra.' },
        { type: 'code', run: true, code: 'function mal(n) {\n  console.log(n * 2);\n}\nfunction bien(n) {\n  return n * 2;\n}\nconsole.log("mal:", mal(5) + 1);\nconsole.log("bien:", bien(5) + 1);' },
        {
          type: 'check', id: 'js-q-return', concept: 'js-return', mode: 'text',
          question: '¿Qué mostrará?', code: 'function f(x) {\n  return x + 1;\n  console.log("hola");\n}\nconsole.log(f(1));', answer: '2',
          explain: '`return` termina la función: la línea de después nunca se ejecuta.',
        },
      ],
    },
    { id: 'a1', activity: 'js-fun-predict' },
    { id: 'a2', activity: 'js-fun-complete' },
    { id: 'a3', activity: 'js-fun-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`function nombre(a, b) { … }` define; `nombre(1, 2)` llama.',
    'Los argumentos llegan a los parámetros en orden; se pueden dar valores por defecto.',
    '`return` devuelve un valor y termina la función.',
    'Sin `return`, la función devuelve `undefined`: console.log solo muestra.',
  ],
};

// ===================================================================== 4.2
const L_FLECHA = {
  id: 'js-flecha', moduleId: 'js-m4', code: '4.2', title: 'Funciones flecha y ámbito', minutes: 25, bonusXp: 25,
  teaser: 'En el JavaScript de hoy verás funciones flecha por todas partes: son una forma corta de escribir funciones. Y también aprenderás dónde «vive» cada variable.',
  celebration: 'Ya sabes escribir funciones flecha y entiendes el ámbito de las variables.',
  objectives: ['Guardar una función en una variable', 'Escribir funciones flecha, cortas y largas', 'Entender el ámbito de bloque y de función', 'Evitar usar una variable antes de declararla'],
  prerequisites: ['Lección 4.1'],
  steps: [
    {
      id: 'expresion', title: 'Una función es un valor', concepts: ['js-flecha'],
      blocks: [
        { type: 'p', text: 'En JavaScript una función es un **valor**, como un número o un texto: se puede guardar en una variable. Las **funciones flecha** son la forma corta de escribirlas.' },
        { type: 'code', run: true, code: '// Las tres hacen lo mismo\nfunction doble1(n) {\n  return n * 2;\n}\nconst doble2 = function (n) {\n  return n * 2;\n};\nconst doble3 = (n) => n * 2;\n\nconsole.log(doble1(4), doble2(4), doble3(4));' },
        { type: 'p', text: 'Con flecha: los parámetros, `=>` y el resultado. Si el cuerpo es una sola expresión, se devuelve sola (**return implícito**). Si necesitas varias líneas, usa llaves… y entonces sí hace falta `return`.' },
        { type: 'code', run: true, code: 'const saludo = (nombre) => `Hola, ${nombre}`;\nconst area = (base, altura) => base * altura / 2;\nconst dado = () => Math.floor(Math.random() * 6) + 1;\nconst clasificar = (nota) => {\n  if (nota >= 5) return "aprobado";\n  return "suspenso";\n};\nconsole.log(saludo("Luna"), area(4, 3), dado(), clasificar(7));' },
        {
          type: 'check', id: 'js-q-llaves', concept: 'js-flecha', mode: 'text',
          question: '¿Qué mostrará?', code: 'const f = (n) => { n * 10 };\nconsole.log(f(3));', answer: 'undefined',
          explain: 'Con llaves, el cuerpo es un bloque y hace falta `return`. Sin él, la función devuelve undefined.',
        },
      ],
    },
    {
      id: 'ambito', title: 'Ámbito: dónde vive cada variable', concepts: ['js-ambito'],
      blocks: [
        { type: 'p', text: 'Una variable declarada con `let` o `const` solo existe **dentro del bloque** `{ }` donde se declara (y en los bloques que hay dentro). Las de una función son **locales**: se crean al llamarla y desaparecen al terminar.' },
        { type: 'trace', code: 'const iva = 21;\nfunction conIva(precio) {\n  const extra = precio * iva / 100;\n  return precio + extra;\n}\nconsole.log(conIva(100));\nconsole.log(typeof extra);' },
        { type: 'p', text: 'La función puede **leer** `iva`, que está fuera (global), pero desde fuera no se puede usar `extra`. Si dentro declaras una variable con el mismo nombre que una de fuera, la de dentro la **tapa** sin modificarla.' },
        { type: 'code', run: true, code: 'let x = 1;\nfunction cambiar() {\n  let x = 99;\n  console.log("dentro:", x);\n}\ncambiar();\nconsole.log("fuera:", x);' },
        { type: 'callout', tone: 'tip', title: 'Buena práctica', text: 'Que cada función trabaje con sus **parámetros** y devuelva un **resultado**, sin depender de variables globales ni cambiarlas. Así es fácil de probar y de reutilizar.' },
        {
          type: 'check', id: 'js-q-ambito', concept: 'js-ambito', mode: 'text',
          question: '¿Qué mostrará?', code: 'let total = 10;\nfunction sumar(n) {\n  let total = 0;\n  total += n;\n  return total;\n}\nconsole.log(sumar(5), total);', answer: '5 10',
          explain: 'La `total` de la función es otra variable, que empieza en 0; la de fuera sigue valiendo 10.',
        },
      ],
    },
    {
      id: 'orden', title: 'Antes de declarar', concepts: ['js-ambito', 'js-flecha'],
      blocks: [
        { type: 'p', text: 'Las funciones declaradas con `function` se pueden llamar **antes** de su definición en el código (JavaScript las prepara al empezar). Las guardadas en `const`, no: hay que declararlas primero.' },
        { type: 'code', run: true, code: 'console.log(cuadrado(3));\nfunction cuadrado(n) {\n  return n * n;\n}\n\nconsole.log(cubo(3));\nconst cubo = (n) => n ** 3;' },
        {
          type: 'check', id: 'js-q-tdz', concept: 'js-ambito', mode: 'choice',
          question: '¿Por qué falla la última parte del ejemplo?',
          options: [
            { text: 'Porque `cubo` se usa antes de la línea donde se crea con const', correct: true },
            { text: 'Porque las funciones flecha no pueden usar `**`', why: '`**` funciona en cualquier sitio. El problema es el orden.' },
            { text: 'Porque `cubo` no tiene return', why: 'Una flecha sin llaves devuelve el valor sola.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'js-flecha-predict' },
    { id: 'a2', activity: 'js-flecha-fix' },
    { id: 'a3', activity: 'js-flecha-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Una función es un valor: `const f = (a, b) => a + b;`.',
    'Flecha sin llaves: devuelve la expresión; con llaves: necesita `return`.',
    'Las variables viven en su bloque; las de una función son locales.',
    'Las funciones en `const` se usan después de declararlas.',
  ],
};

// ===================================================================== 4.3
const L_CALLBACKS = {
  id: 'js-callbacks', moduleId: 'js-m4', code: '4.3', title: 'Funciones como valores', minutes: 25, bonusXp: 25,
  teaser: 'Si una función es un valor, se puede pasar a otra función… o devolver desde ella. Esta idea está en el corazón de JavaScript: la usarás con las listas, los eventos y las peticiones.',
  celebration: 'Ya sabes pasar funciones a otras funciones y crear funciones que fabrican funciones.',
  objectives: ['Pasar una función como argumento (callback)', 'Llamar a la función recibida', 'Devolver una función desde otra', 'Entender que una función recuerda las variables de donde se creó'],
  prerequisites: ['Lección 4.2'],
  steps: [
    {
      id: 'pasar', title: 'Pasar una función a otra', concepts: ['js-callbacks'],
      blocks: [
        { type: 'p', text: 'Una función que recibe otra función se encarga del «cuándo» o del «cuántas veces», y la función recibida (el **callback**) decide el «qué». Fíjate: se pasa **sin paréntesis**, porque no la llamamos nosotras, la llama la otra función.' },
        { type: 'trace', code: 'function tresVeces(accion) {\n  accion();\n  accion();\n  accion();\n}\n\nconst aplaudir = () => console.log("👏");\ntresVeces(aplaudir);' },
        { type: 'code', run: true, code: 'const operar = (a, b, operacion) => operacion(a, b);\n\nconsole.log(operar(6, 3, (x, y) => x + y));\nconsole.log(operar(6, 3, (x, y) => x * y));\nconsole.log(operar(6, 3, Math.max));' },
        { type: 'p', text: 'Es muy habitual escribir el callback **directamente** dentro de la llamada, como función flecha, sin darle nombre.' },
        {
          type: 'check', id: 'js-q-parentesis', concept: 'js-callbacks', mode: 'choice',
          question: 'Quieres que `tresVeces` ejecute `aplaudir`. ¿Qué escribes?',
          options: [
            { text: '`tresVeces(aplaudir)`', correct: true },
            { text: '`tresVeces(aplaudir())`', why: 'Con paréntesis, llamas tú a `aplaudir` una vez y pasas su **resultado** (undefined), no la función.' },
            { text: '`tresVeces("aplaudir")`', why: 'Eso es un texto, no una función: al llamarlo daría «is not a function».' },
          ],
        },
      ],
    },
    {
      id: 'parametro', title: 'Callbacks con datos', concepts: ['js-callbacks'],
      blocks: [
        { type: 'p', text: 'La función que recibe el callback puede pasarle datos al llamarlo. Así, una misma función sirve para cosas muy distintas.' },
        { type: 'trace', code: 'function contarHasta(n, alContar) {\n  for (let i = 1; i <= n; i++) {\n    alContar(i);\n  }\n}\n\ncontarHasta(3, (i) => console.log("Número", i));\ncontarHasta(3, (i) => console.log("*".repeat(i)));' },
        {
          type: 'check', id: 'js-q-cbdatos', concept: 'js-callbacks', mode: 'text',
          question: '¿Qué mostrará?', code: 'function dosVeces(f) {\n  return f(f(1));\n}\nconsole.log(dosVeces((n) => n + 10));', answer: '21',
          explain: 'f(1) = 11, y f(11) = 21.',
        },
      ],
    },
    {
      id: 'fabricas', title: 'Funciones que fabrican funciones', concepts: ['js-callbacks', 'js-ambito'],
      blocks: [
        { type: 'p', text: 'Una función también puede **devolver** otra función. La función devuelta **recuerda** las variables del sitio donde se creó (esto se llama *clausura*).' },
        { type: 'trace', code: 'function multiplicador(factor) {\n  return (n) => n * factor;\n}\n\nconst doble = multiplicador(2);\nconst triple = multiplicador(3);\nconsole.log(doble(10), triple(10));' },
        { type: 'more', summary: 'Un contador que recuerda', items: ['`function crearContador() { let n = 0; return () => { n++; return n; }; }`', 'Cada llamada a `crearContador()` crea su propia `n`, que solo puede cambiar la función devuelta.', '`const c = crearContador(); c(); c();` → la segunda llamada devuelve 2.'] },
        {
          type: 'check', id: 'js-q-clausura', concept: 'js-callbacks', mode: 'text',
          question: '¿Qué mostrará?', code: 'const sumador = (a) => (b) => a + b;\nconst mas5 = sumador(5);\nconsole.log(mas5(1), sumador(2)(2));', answer: '6 4',
          explain: '`mas5` recuerda a = 5. `sumador(2)` crea otra función que recuerda a = 2, y se llama con 2.',
        },
      ],
    },
    { id: 'a1', activity: 'js-cb-predict' },
    { id: 'a2', activity: 'js-cb-complete' },
    { id: 'a3', activity: 'js-cb-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Un callback se pasa sin paréntesis: `hacer(miFuncion)`.',
    'Quien lo recibe lo llama, y puede pasarle datos: `alContar(i)`.',
    'Una función puede devolver otra, que recuerda las variables de donde se creó.',
  ],
};

export const LESSONS_M4 = [L_FUNCIONES, L_FLECHA, L_CALLBACKS];

export const ACTIVITIES_M4 = {
  // ---------- 4.1
  'js-fun-predict': {
    id: 'js-fun-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'Funciones',
    title: 'Mostrar o devolver', difficulty: 2, xp: 10, concepts: ['js-return', 'js-funciones'],
    prompt: '**¿Qué mostrará** este programa?',
    code: 'function doble(n) {\n  console.log("Calculando…");\n  return n * 2;\n}\nconst a = doble(3);\nconsole.log(a + 1);\n\nfunction saluda(nombre) {\n  console.log("Hola", nombre);\n}\nconst r = saluda("Ada");\nconsole.log(r);',
    expectedOutput: 'Calculando…\n7\nHola Ada\nundefined',
    options: [
      { text: '`Calculando…`, `7`, `Hola Ada` y `undefined`', correct: true },
      { text: '`7`, `Hola Ada` y `undefined`', concept: 'js-funciones', why: 'Al llamar a `doble(3)` se ejecuta todo su código, incluido el console.log.' },
      { text: '`Calculando…`, `7`, `Hola Ada` y `Hola Ada`', concept: 'js-return', why: '`saluda` no tiene return: muestra el saludo, pero devuelve undefined.' },
      { text: '`Calculando…`, `61`, `Hola Ada` y `undefined`', concept: 'js-return', why: '`doble` devuelve el **número** 6, y 6 + 1 = 7.' },
    ],
    explain: ['`doble(3)` muestra «Calculando…» y devuelve 6; se muestra 6 + 1 = 7.', '`saluda("Ada")` muestra «Hola Ada» y devuelve undefined.'],
  },
  'js-fun-complete': {
    id: 'js-fun-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: 'Funciones',
    title: 'El área del rectángulo', difficulty: 1, xp: 15, concepts: ['js-funciones', 'js-return'],
    statement: 'Completa la función `area` para que **devuelva** el área de un rectángulo a partir de su base y su altura. La comprobaremos llamándola con varios datos.',
    expected: 'area(3, 4) → 12   ·   area(2.5, 2) → 5',
    starter: 'function area(___, ___) {\n  ___\n}',
    spec: {
      blanks: true,
      cases: [
        { label: 'area(3, 4)', call: 'console.log(area(3, 4));', out_lines: ['12'] },
        { label: 'area(2.5, 2)', call: 'console.log(area(2.5, 2));', out_lines: ['5'] },
        { label: 'area(10, 0)', call: 'console.log(area(10, 0));', out_lines: ['0'] },
      ],
      misconceptions: [{ out_contains: 'undefined', title: 'Falta return', msg: 'La función no devuelve nada (sale undefined). Usa `return` con el resultado en vez de mostrarlo.' }],
    },
    hints: [
      { level: 'Orientación', text: 'Dos parámetros con nombre, y una línea que devuelva el cálculo.' },
      { level: 'Razonamiento', text: 'El área es base por altura. Para que quien llama reciba el resultado, hace falta `return`.' },
      { level: 'Pseudocódigo', text: 'función area(base, altura):\n  devolver base * altura', pre: true },
      { level: 'Ayuda técnica', text: '`function area(base, altura) { return base * altura; }`' },
    ],
    solution: { code: 'function area(base, altura) {\n  return base * altura;\n}', explanation: 'Los parámetros reciben los datos y `return` entrega el resultado.' },
    wrongs: [{ code: 'function area(base, altura) {\n  console.log(base * altura);\n}', category: 'comprension' }],
  },
  'js-fun-build': {
    id: 'js-fun-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'Funciones',
    title: '¿Año bisiesto?', difficulty: 2, xp: 25, concepts: ['js-funciones', 'js-return'],
    statement: 'Escribe la función `esBisiesto(anio)`, que **devuelve** `true` si el año es bisiesto y `false` si no. Un año es bisiesto si es divisible entre 4, **salvo** que sea divisible entre 100 y no entre 400.\n\n(No muestres nada: solo devuelve.)',
    expected: 'esBisiesto(2024) → true   ·   esBisiesto(1900) → false',
    starter: 'function esBisiesto(anio) {\n  \n}',
    spec: {
      cases: [
        { label: '2024', call: 'console.log(esBisiesto(2024));', out_lines: ['true'] },
        { label: '2023', call: 'console.log(esBisiesto(2023));', out_lines: ['false'] },
        { label: '1900 (divisible entre 100)', call: 'console.log(esBisiesto(1900));', out_lines: ['false'] },
        { label: '2000 (divisible entre 400)', call: 'console.log(esBisiesto(2000));', out_lines: ['true'] },
      ],
      misconceptions: [{ out_contains: 'undefined', title: 'Falta return', msg: 'La función tiene que **devolver** true o false con `return`.' }],
      logic_msg: 'Bisiesto: (divisible entre 4 y no entre 100) o divisible entre 400.',
    },
    hints: [
      { level: 'Orientación', text: '«Divisible entre 4» es que el resto sea 0: `anio % 4 === 0`.' },
      { level: 'Razonamiento', text: 'Hay dos formas de ser bisiesto: divisible entre 4 pero no entre 100, o divisible entre 400.' },
      { level: 'Pseudocódigo', text: 'devolver (anio % 4 es 0 y anio % 100 no es 0) o anio % 400 es 0', pre: true },
      { level: 'Ayuda técnica', text: '`return (anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0;`' },
    ],
    solution: { code: 'function esBisiesto(anio) {\n  return (anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0;\n}', explanation: 'Una comparación ya es un booleano: se puede devolver directamente.' },
    reference: ['function esBisiesto(anio) {\n  if (anio % 400 === 0) return true;\n  if (anio % 100 === 0) return false;\n  return anio % 4 === 0;\n}'],
    wrongs: [{ code: 'function esBisiesto(anio) {\n  return anio % 4 === 0;\n}', category: 'logica' }],
  },
  // ---------- 4.2
  'js-flecha-predict': {
    id: 'js-flecha-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'Funciones',
    title: 'Dos equis', difficulty: 2, xp: 10, concepts: ['js-ambito', 'js-flecha'],
    prompt: '**¿Qué mostrará** este programa?',
    code: 'let x = 1;\nfunction f() {\n  let x = 2;\n  x++;\n  return x;\n}\nconsole.log(f(), x);\nconst g = (n) => n * 10;\nconsole.log(g(x + 1));',
    expectedOutput: '3 1\n20',
    options: [
      { text: '`3 1` y `20`', correct: true },
      { text: '`3 3` y `40`', concept: 'js-ambito', why: 'La `x` de la función es otra variable: la de fuera sigue valiendo 1.' },
      { text: '`2 1` y `20`', concept: 'js-ambito', why: 'Dentro, `x` empieza en 2 y `x++` la sube a 3 antes del return.' },
      { text: '`3 1` y `11`', concept: 'js-flecha', why: '`g` recibe 1 + 1 = 2 y devuelve 2 × 10.' },
    ],
    explain: ['`f` usa su propia x (2 → 3) y la devuelve; la global sigue en 1.', '`g(1 + 1)` devuelve 2 × 10 = 20.'],
  },
  'js-flecha-fix': {
    id: 'js-flecha-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: 'Funciones',
    title: 'Las flechas torcidas', difficulty: 2, xp: 20, concepts: ['js-flecha', 'js-ambito'],
    statement: 'Este programa tiene **dos errores**: uno lo detiene y otro hace que muestre `undefined`. Corrígelos.',
    expected: '12\n25',
    starter: 'console.log(triple(4));\nconst triple = (n) => n * 3;\nconst cuadrado = (n) => { n * n };\nconsole.log(cuadrado(5));',
    spec: {
      cases: [{ label: 'Los dos resultados', out_lines: ['12', '25'] }],
      misconceptions: [{ out_lines: ['12', 'undefined'], title: 'Falta un valor', msg: '`cuadrado` tiene llaves: con llaves hace falta `return`. O quítalas.' }],
    },
    hints: [
      { level: 'Orientación', text: 'Ejecuta y lee el primer error: ¿qué se usa antes de existir?' },
      { level: 'Razonamiento', text: 'Una función guardada en `const` hay que declararla antes de usarla. Y una flecha con llaves no devuelve nada sin `return`.' },
      { level: 'Pseudocódigo', text: 'declarar triple antes de llamarla\ncuadrado: devolver n * n', pre: true },
      { level: 'Ayuda técnica', text: 'Mueve `const triple…` a la primera línea, y escribe `const cuadrado = (n) => n * n;`.' },
    ],
    solution: { code: 'const triple = (n) => n * 3;\nconsole.log(triple(4));\nconst cuadrado = (n) => n * n;\nconsole.log(cuadrado(5));', explanation: 'Primero se declara y después se usa; sin llaves, la flecha devuelve la expresión.' },
    reference: ['const triple = (n) => n * 3;\nconsole.log(triple(4));\nconst cuadrado = (n) => { return n * n; };\nconsole.log(cuadrado(5));'],
    wrongs: [{ code: 'const triple = (n) => n * 3;\nconsole.log(triple(4));\nconst cuadrado = (n) => { n * n };\nconsole.log(cuadrado(5));', category: 'comprension' }],
  },
  'js-flecha-build': {
    id: 'js-flecha-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'Funciones',
    title: 'Precio con IVA', difficulty: 2, xp: 25, concepts: ['js-flecha', 'js-return'],
    statement: 'Escribe una **función flecha** `precioFinal(precio, descuento)` que aplique el descuento (en %) y después sume el **21 % de IVA**. El descuento es **0 si no se indica**. Debe **devolver** el resultado como texto con dos decimales (`toFixed(2)`).',
    expected: 'precioFinal(100) → 121.00   ·   precioFinal(100, 50) → 60.50',
    starter: '',
    spec: {
      cases: [
        { label: 'precioFinal(100)', call: 'console.log(precioFinal(100));', out_lines: ['121.00'] },
        { label: 'precioFinal(100, 50)', call: 'console.log(precioFinal(100, 50));', out_lines: ['60.50'] },
        { label: 'precioFinal(19.99)', call: 'console.log(precioFinal(19.99));', out_lines: ['24.19'] },
        { label: 'precioFinal(80, 25)', call: 'console.log(precioFinal(80, 25));', out_lines: ['72.60'] },
      ],
      must: [{ re: '=>', msg: 'Escríbela como función flecha (`=>`).', title: 'Usa una función flecha' }],
      misconceptions: [{ out_contains: 'NaN', title: 'Falta el valor por defecto', msg: 'Sin descuento, el parámetro vale undefined y la cuenta da NaN. Dale un valor por defecto: `descuento = 0`.' }],
      logic_msg: 'Primero el descuento: precio − precio × descuento ÷ 100. Después el IVA: × 1.21. Y `toFixed(2)`.',
    },
    hints: [
      { level: 'Orientación', text: 'Una flecha con dos parámetros, uno con valor por defecto, que devuelve un texto.' },
      { level: 'Razonamiento', text: 'Si llamas `precioFinal(100)`, `descuento` vale undefined… salvo que le des un valor por defecto.' },
      { level: 'Pseudocódigo', text: 'precioFinal(precio, descuento = 0):\n  rebajado ← precio - precio * descuento / 100\n  devolver (rebajado * 1.21) con 2 decimales', pre: true },
      { level: 'Ayuda técnica', text: '`const precioFinal = (precio, descuento = 0) => { … return (rebajado * 1.21).toFixed(2); };`' },
    ],
    solution: { code: 'const precioFinal = (precio, descuento = 0) => {\n  const rebajado = precio - precio * descuento / 100;\n  return (rebajado * 1.21).toFixed(2);\n};', explanation: 'El valor por defecto cubre el caso sin descuento; con llaves, hace falta return.' },
  },
  // ---------- 4.3
  'js-cb-predict': {
    id: 'js-cb-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'Funciones',
    title: 'Funciones de ida y vuelta', difficulty: 2, xp: 10, concepts: ['js-callbacks'],
    prompt: '**¿Qué mostrará** este programa?',
    code: 'function dosVeces(accion) {\n  accion();\n  accion();\n}\nlet n = 0;\ndosVeces(() => { n += 5; });\nconsole.log(n);\nconst operar = (a, b, op) => op(a, b);\nconsole.log(operar(6, 3, (x, y) => x - y));\nconsole.log(operar(6, 3, Math.max));',
    expectedOutput: '10\n3\n6',
    options: [
      { text: '`10`, `3` y `6`', correct: true },
      { text: '`5`, `3` y `6`', concept: 'js-callbacks', why: '`dosVeces` llama al callback **dos** veces: suma 5 + 5.' },
      { text: '`10`, `-3` y `6`', concept: 'js-callbacks', why: '`operar` pasa `a` y `b` en ese orden: 6 − 3.' },
      { text: '`10`, `3` y un error', concept: 'js-callbacks', why: '`Math.max` es una función como cualquier otra: se puede pasar como callback.' },
    ],
    explain: ['El callback suma 5 a `n` y se llama dos veces: 10.', '`operar` llama a op(6, 3): 6 − 3 = 3 y Math.max(6, 3) = 6.'],
  },
  'js-cb-complete': {
    id: 'js-cb-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: 'Funciones',
    title: 'Repetir una acción', difficulty: 1, xp: 15, concepts: ['js-callbacks'],
    statement: 'La función `repetir(veces, accion)` debe llamar a `accion` tantas veces como diga `veces`, pasándole el número de vuelta. Completa el hueco.',
    expected: 'Vuelta 1\nVuelta 2\nVuelta 3',
    starter: 'function repetir(veces, accion) {\n  for (let i = 1; i <= veces; i++) {\n    ___\n  }\n}\n\nrepetir(3, (i) => console.log("Vuelta", i));',
    spec: {
      blanks: true,
      cases: [{ label: 'Tres vueltas', out_lines: ['Vuelta 1', 'Vuelta 2', 'Vuelta 3'] }],
      misconceptions: [{ out_lines: ['Vuelta undefined', 'Vuelta undefined', 'Vuelta undefined'], title: 'Falta el dato', msg: 'Llamas a `accion`, pero sin pasarle el número de vuelta.' }],
    },
    hints: [
      { level: 'Orientación', text: 'Dentro del bucle hay que **llamar** a la función recibida.' },
      { level: 'Razonamiento', text: '`accion` es una función: se llama con paréntesis. ¿Qué dato necesita?' },
      { level: 'Pseudocódigo', text: 'llamar a accion con i', pre: true },
      { level: 'Ayuda técnica', text: '`accion(i);`' },
    ],
    solution: { code: 'function repetir(veces, accion) {\n  for (let i = 1; i <= veces; i++) {\n    accion(i);\n  }\n}\n\nrepetir(3, (i) => console.log("Vuelta", i));', explanation: '`repetir` decide cuántas veces; el callback, qué se hace cada vez.' },
    wrongs: [{ code: 'function repetir(veces, accion) {\n  for (let i = 1; i <= veces; i++) {\n    accion();\n  }\n}\n\nrepetir(3, (i) => console.log("Vuelta", i));', category: 'comprension' }],
  },
  'js-cb-build': {
    id: 'js-cb-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'Funciones',
    title: 'La fábrica de descuentos', difficulty: 3, xp: 25, concepts: ['js-callbacks', 'js-flecha'],
    statement: 'Escribe `crearDescuento(porcentaje)`, que **devuelve una función**. Esa función recibe un precio y devuelve el precio con el descuento aplicado.\n\n```\nconst rebajas = crearDescuento(20);\nrebajas(50)  → 40\n```',
    expected: 'crearDescuento(20)(50) → 40',
    starter: '',
    spec: {
      cases: [
        { label: 'Rebajas del 20 %', call: 'const rebajas = crearDescuento(20);\nconsole.log(rebajas(50), rebajas(10));', out_lines: ['40 8'] },
        { label: 'Sin descuento', call: 'console.log(crearDescuento(0)(19));', out_lines: ['19'] },
        { label: 'Mitad de precio', call: 'console.log(crearDescuento(50)(9));', out_lines: ['4.5'] },
      ],
      misconceptions: [{ out_contains: 'is not a function', title: 'Tiene que devolver una función', msg: '`crearDescuento(20)` debe devolver una **función**, no un número.' }],
      logic_msg: 'La función devuelta calcula precio − precio × porcentaje ÷ 100, usando el porcentaje que recibió crearDescuento.',
    },
    hints: [
      { level: 'Orientación', text: '`crearDescuento` no calcula nada: devuelve una función que calculará después.' },
      { level: 'Razonamiento', text: 'La función devuelta recuerda `porcentaje`, aunque `crearDescuento` ya haya terminado.' },
      { level: 'Pseudocódigo', text: 'crearDescuento(porcentaje):\n  devolver (precio) => precio - precio * porcentaje / 100', pre: true },
      { level: 'Ayuda técnica', text: '`const crearDescuento = (porcentaje) => (precio) => precio - precio * porcentaje / 100;`' },
    ],
    solution: { code: 'function crearDescuento(porcentaje) {\n  return (precio) => precio - precio * porcentaje / 100;\n}', explanation: 'La función devuelta recuerda el porcentaje con el que se creó.' },
  },
  // ---------- Reto del módulo
  'js-reto-conversor': {
    id: 'js-reto-conversor', type: 'code', variant: 'build', kindLabel: 'Reto del módulo', topic: 'Funciones',
    title: 'El conversor de unidades', difficulty: 3, xp: 50, concepts: ['js-funciones', 'js-return', 'js-flecha'],
    unlock: { any: ['js-fun-build', 'js-flecha-build', 'js-flecha-fix', 'js-cb-build'], count: 2, text: 'Supera al menos 2 actividades del módulo 4' },
    statement: 'Escribe tres funciones (no muestres nada: solo devuelven):\n\n1. `celsiusAFahrenheit(c)` → `c × 9 / 5 + 32`.\n2. `kmAMillas(km)` → `km × 0.621371`.\n3. `convertir(valor, tipo)`, que **usa las dos anteriores** y devuelve un texto:\n   - tipo `"temperatura"` → `25 °C = 77.0 °F` (un decimal)\n   - tipo `"distancia"` → `10 km = 6.21 millas` (dos decimales)\n   - otro tipo → `Tipo desconocido`',
    expected: 'convertir(25, "temperatura") → 25 °C = 77.0 °F',
    starter: 'function celsiusAFahrenheit(c) {\n  \n}\n\nfunction kmAMillas(km) {\n  \n}\n\nfunction convertir(valor, tipo) {\n  \n}',
    spec: {
      cases: [
        { label: 'celsiusAFahrenheit(100)', call: 'console.log(celsiusAFahrenheit(100));', out_lines: ['212'] },
        { label: 'kmAMillas(10)', call: 'console.log(kmAMillas(10).toFixed(2));', out_lines: ['6.21'] },
        { label: 'convertir(25, "temperatura")', call: 'console.log(convertir(25, "temperatura"));', out_lines: ['25 °C = 77.0 °F'] },
        { label: 'convertir(-40, "temperatura")', call: 'console.log(convertir(-40, "temperatura"));', out_lines: ['-40 °C = -40.0 °F'] },
        { label: 'convertir(10, "distancia")', call: 'console.log(convertir(10, "distancia"));', out_lines: ['10 km = 6.21 millas'] },
        { label: 'convertir(3, "peso")', call: 'console.log(convertir(3, "peso"));', out_lines: ['Tipo desconocido'] },
      ],
      must: [
        { re: 'celsiusAFahrenheit\\s*\\(\\s*valor', msg: '`convertir` debe **usar** `celsiusAFahrenheit(valor)` en lugar de repetir la fórmula.', title: 'Reutiliza tus funciones' },
        { re: 'kmAMillas\\s*\\(\\s*valor', msg: '`convertir` debe **usar** `kmAMillas(valor)` en lugar de repetir la fórmula.', title: 'Reutiliza tus funciones' },
      ],
      misconceptions: [{ out_contains: 'undefined', title: 'Falta return', msg: 'Alguna función no devuelve nada: revisa que todas terminen con `return`.' }],
      logic_msg: 'Revisa las fórmulas y los decimales: `toFixed(1)` para °F y `toFixed(2)` para millas.',
    },
    hints: [
      { level: 'Orientación', text: 'Empieza por las dos funciones sencillas; `convertir` decide cuál usar según el tipo.' },
      { level: 'Razonamiento', text: 'En `convertir`, un if / else if / else (o un switch) sobre `tipo`, y en cada caso una plantilla de texto.' },
      { level: 'Pseudocódigo', text: 'convertir(valor, tipo):\n  si tipo es "temperatura": devolver `valor °C = ${f con 1 decimal} °F`\n  si es "distancia": devolver `valor km = ${millas con 2 decimales} millas`\n  si no: devolver "Tipo desconocido"', pre: true },
      { level: 'Ayuda técnica', text: '`return `${valor} °C = ${celsiusAFahrenheit(valor).toFixed(1)} °F`;`' },
    ],
    solution: { code: 'function celsiusAFahrenheit(c) {\n  return c * 9 / 5 + 32;\n}\n\nfunction kmAMillas(km) {\n  return km * 0.621371;\n}\n\nfunction convertir(valor, tipo) {\n  if (tipo === "temperatura") {\n    return `${valor} °C = ${celsiusAFahrenheit(valor).toFixed(1)} °F`;\n  } else if (tipo === "distancia") {\n    return `${valor} km = ${kmAMillas(valor).toFixed(2)} millas`;\n  }\n  return "Tipo desconocido";\n}', explanation: 'Cada función hace una cosa; `convertir` las combina y da formato.' },
  },
};

export const REVIEW_M4 = [
  { id: 'js-r-ret', concept: 'js-return', mode: 'text', code: 'function f(n) {\n  return n + 1;\n}\nconsole.log(f(f(1)));', answer: '3', question: '¿Qué muestra este programa?', explain: 'f(1) = 2 y f(2) = 3.' },
  { id: 'js-r-undef', concept: 'js-return', mode: 'text', code: 'function g() {\n  const x = 5;\n}\nconsole.log(g());', answer: 'undefined', question: '¿Qué muestra este programa?', explain: 'Sin return, una función devuelve undefined.' },
  { id: 'js-r-flecha', concept: 'js-flecha', mode: 'text', code: 'const f = (a, b) => a * b;\nconsole.log(f(3, 4));', answer: '12', question: '¿Qué muestra este programa?', explain: 'Sin llaves, la flecha devuelve la expresión.' },
  { id: 'js-r-ambito', concept: 'js-ambito', mode: 'choice', question: 'Una variable declarada con `let` dentro de una función…', options: [{ text: 'solo existe dentro de esa función', correct: true }, { text: 'se puede usar desde cualquier parte' }, { text: 'cambia la variable de fuera con el mismo nombre' }], explain: 'Es local: se crea al llamar a la función y desaparece al acabar.' },
  { id: 'js-r-cb', concept: 'js-callbacks', mode: 'choice', question: 'Para pasar la función `avisar` como callback se escribe…', options: [{ text: '`hacer(avisar)`', correct: true }, { text: '`hacer(avisar())`' }, { text: '`hacer("avisar")`' }], explain: 'Sin paréntesis: se pasa la función, no su resultado.' },
  { id: 'js-r-fabrica', concept: 'js-callbacks', mode: 'text', code: 'const por = (a) => (b) => a * b;\nconsole.log(por(3)(5));', answer: '15', question: '¿Qué muestra este programa?', explain: '`por(3)` devuelve una función que multiplica por 3.' },
];
