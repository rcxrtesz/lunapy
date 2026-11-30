// Curso de JavaScript (prototipo): temario completo y la lección 1.1 con actividades reales.
// El código se ejecuta en un Web Worker y se comprueba por la salida de console.log (engine/js.js).

export const CONCEPTS = {
  'js-variables': { name: 'Variables con let y const', short: 'Variables' },
  'js-tipos': { name: 'Tipos: texto, números y booleanos', short: 'Tipos' },
  'js-consola': { name: 'Mostrar resultados con console.log', short: 'console.log' },
  'js-errores': { name: 'Leer y corregir errores', short: 'Errores' },
};

export const MODULES = [
  {
    id: 'js-m1', num: 1, title: 'Variables, tipos y operadores', book: ['MDN · Primeros pasos con JavaScript'], cisco: '',
    objectives: ['Guardar datos con let y const', 'Distinguir texto, números y booleanos', 'Mostrar resultados con console.log'],
    prerequisites: ['Ninguno (recomendado: haber programado algo en Python)'],
    lessons: [
      { id: 'js-variables', title: 'Variables con let y const' },
      { title: 'Operadores y conversiones' },
      { title: 'Plantillas de texto' },
    ],
  },
  { id: 'js-m2', num: 2, title: 'Decisiones y bucles', book: ['MDN · Condicionales y bucles'], cisco: '', objectives: ['if / else', 'for y while', 'Igualdad estricta ==='], prerequisites: ['Módulo 1'], lessons: [{ title: 'if, else y ===' }, { title: 'Bucles for y while' }] },
  { id: 'js-m3', num: 3, title: 'Funciones', book: ['MDN · Funciones'], cisco: '', objectives: ['Declarar funciones', 'Funciones flecha', 'Parámetros y return'], prerequisites: ['Módulo 2'], lessons: [{ title: 'function y return' }, { title: 'Funciones flecha' }] },
  { id: 'js-m4', num: 4, title: 'Arrays y objetos', book: ['MDN · Arrays y objetos'], cisco: '', objectives: ['Recorrer y transformar arrays', 'map, filter y reduce', 'Objetos y JSON'], prerequisites: ['Módulo 3'], lessons: [{ title: 'Arrays' }, { title: 'map, filter y reduce' }, { title: 'Objetos' }] },
  { id: 'js-m5', num: 5, title: 'El DOM: JavaScript en la página', book: ['MDN · Manipular documentos'], cisco: '', objectives: ['Seleccionar y cambiar elementos', 'Responder a eventos'], prerequisites: ['Módulo 4 · HTML y CSS básicos'], lessons: [{ title: 'Seleccionar y modificar' }, { title: 'Eventos' }] },
  { id: 'js-m6', num: 6, title: 'Asincronía', book: ['MDN · JavaScript asíncrono'], cisco: '', objectives: ['Promesas', 'async / await', 'fetch'], prerequisites: ['Módulo 5'], lessons: [{ title: 'Promesas y async/await' }] },
  { id: 'js-m7', num: 7, title: 'Proyecto: una app interactiva', book: ['Proyecto integrador'], cisco: '', objectives: ['Planificar y construir una pequeña app'], prerequisites: ['Módulos 1–6'], lessons: [{ title: 'Proyecto final' }] },
];

const L1 = {
  id: 'js-variables', moduleId: 'js-m1', code: '1.1', title: 'Variables con let y const', minutes: 25, bonusXp: 20,
  teaser: 'Las variables son la base de cualquier programa. En JavaScript se declaran con let o const: hoy verás cuándo usar cada una.',
  celebration: 'Ya sabes declarar variables, elegir entre let y const y leer los errores más habituales.',
  objectives: ['Declarar variables con let y const', 'Modificar una variable a partir de su valor', 'Mostrar resultados con console.log', 'Reconocer ReferenceError y TypeError'],
  prerequisites: ['Ninguno'],
  steps: [
    {
      id: 'declarar', title: 'Declarar: let y const', concepts: ['js-variables', 'js-consola'],
      blocks: [
        { type: 'p', text: 'En JavaScript, antes de usar una variable se **declara**: `let` si su valor va a cambiar y `const` si no.' },
        { type: 'code', run: true, code: 'const nombre = "Lucía";\nlet edad = 18;\nconsole.log(nombre);\nconsole.log(nombre, "tiene", edad, "años");' },
        { type: 'callout', tone: 'tip', title: 'Si vienes de Python', text: 'Es la misma idea que `nombre = "Lucía"`, pero con `let`/`const` delante la primera vez. `console.log` hace el papel de `print`, y cada instrucción suele acabar en `;`.' },
        {
          type: 'check', id: 'js-q-log', concept: 'js-consola', mode: 'text',
          question: 'Predice: ¿qué mostrará este programa?', code: 'const ciudad = "Sevilla";\nconsole.log(ciudad);', answer: 'Sevilla',
          explain: '`console.log(ciudad)` muestra el **valor** de la variable, no su nombre.',
        },
      ],
    },
    {
      id: 'modificar', title: 'Modificar con let', concepts: ['js-variables'],
      blocks: [
        { type: 'p', text: 'Con `let` puedes asignar un valor nuevo (sin volver a escribir `let`). Con `const`, JavaScript no te deja: es una forma de protegerte de cambios por error.' },
        { type: 'code', run: true, code: 'let puntos = 5;\npuntos = puntos * 3;\npuntos = puntos - 1;\nconsole.log(puntos);' },
        { type: 'code', run: true, title: 'Ejecuta y lee el error', code: 'const precio = 10;\nprecio = 12;\nconsole.log(precio);' },
        {
          type: 'check', id: 'js-q-const', concept: 'js-variables', mode: 'choice',
          question: 'Una variable va a contar las vueltas de un bucle. ¿Cómo la declaras?',
          options: [
            { text: 'Con `let`, porque su valor cambia', correct: true },
            { text: 'Con `const`', why: 'Si la declaras con const, al sumarle 1 saltará «Assignment to constant variable».' },
            { text: 'Sin nada: `vueltas = 0`', why: 'Funciona en modo no estricto, pero crea una variable global sin querer. Declara siempre.' },
          ],
        },
      ],
    },
    {
      id: 'errores', title: 'Errores habituales', concepts: ['js-errores'],
      blocks: [
        { type: 'p', text: 'Ejecuta cada ejemplo y lee la explicación del error.' },
        { type: 'code', run: true, title: 'Usar una variable que no existe', code: 'console.log(nombre);' },
        { type: 'code', run: true, title: 'Mayúsculas distintas', code: 'let edad = 20;\nconsole.log(Edad);' },
        { type: 'code', run: true, title: 'Un método mal escrito', code: 'const saludo = "hola";\nconsole.log(saludo.toUppercase());' },
        { type: 'callout', tone: 'warn', title: 'El + mezcla sin avisar', text: 'A diferencia de Python, `"Tengo " + 17` **no** da error: JavaScript convierte el número en texto. Y `"5" + 3` da `"53"`, no `8`. Por eso conviene convertir con `Number()` lo que llega como texto.' },
        { type: 'code', run: true, code: 'console.log("5" + 3);\nconsole.log(Number("5") + 3);' },
      ],
    },
    { id: 'a1', activity: 'js-predict' },
    { id: 'a2', activity: 'js-complete' },
    { id: 'a3', activity: 'js-fix' },
    { id: 'a4', activity: 'js-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Se declara con `let` (cambia) o `const` (no cambia); después se usa solo el nombre.',
    '`console.log(a, b)` muestra valores separados por espacios.',
    '`x = x + 1` usa el valor viejo para calcular el nuevo.',
    '`"5" + 3` da `"53"`: convierte con `Number()` antes de sumar.',
  ],
};

export const LESSONS = [L1];

const TOPIC = 'Variables';

export const ACTIVITIES = {
  'js-predict': {
    id: 'js-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: TOPIC,
    title: 'El marcador', difficulty: 1, xp: 10, concepts: ['js-variables', 'js-tipos'],
    prompt: 'Lee el programa línea a línea. **¿Qué mostrará?**',
    code: 'let puntos = 10;\nlet bonus = puntos * 2;\npuntos = "3";\nconsole.log(puntos + bonus);',
    options: [
      { text: '320', correct: true },
      { text: '23', concept: 'js-tipos', why: '`puntos` ahora es el **texto** "3". Texto + número con `+` une los dos como texto: "3" + 20 → "320".' },
      { text: '6', concept: 'js-variables', why: '`bonus` se calculó cuando `puntos` valía 10: vale 20 y no se recalcula.' },
      { text: 'Un error', concept: 'js-tipos', why: 'JavaScript no da error al sumar texto y número: los concatena.' },
    ],
    explain: ['`puntos` = 10 y `bonus` = 10 × 2 = 20.', '`puntos` pasa a ser el texto "3".', '`"3" + 20`: con un texto de por medio, `+` concatena → "320".'],
  },
  'js-complete': {
    id: 'js-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: TOPIC,
    title: 'La ficha de Lucía', difficulty: 1, xp: 15, concepts: ['js-variables', 'js-consola'],
    statement: 'Sustituye cada `___` para que el programa muestre **exactamente** esto:',
    expected: 'Lucía tiene 19 años\nEl año que viene tendrá 20',
    note: 'El segundo hueco debe funcionar **aunque cambies la edad inicial**.',
    starter: 'const nombre = ___;\nlet edad = 19;\nconsole.log(nombre, "tiene", edad, "años");\nedad = ___;\nconsole.log("El año que viene tendrá", edad);',
    spec: {
      blanks: true,
      cases: [
        { label: 'Salida esperada', out_lines: ['Lucía tiene 19 años', 'El año que viene tendrá 20'] },
      ],
      must: [{ re: 'edad\\s*(=\\s*edad\\s*\\+\\s*1|\\+=\\s*1|\\+\\+)', msg: 'Tu programa muestra lo correcto, pero solo por casualidad: si la edad inicial fuera 30 seguiría diciendo 20. Calcula la nueva edad **a partir** de `edad`.', title: 'Funciona por casualidad', category: 'logica' }],
      misconceptions: [{ out_lines: ['Lucia tiene 19 años', 'El año que viene tendrá 20'], title: 'Casi', msg: '«Lucía» lleva tilde: para JavaScript son textos distintos.' }],
    },
    hints: [
      { level: 'Orientación', text: 'El primer hueco es un **texto**; el segundo, el **nuevo valor** de edad.' },
      { level: 'Razonamiento', text: '¿Cómo dirías «lo que vale edad, más uno»?' },
      { level: 'Pseudocódigo', text: 'nombre ← el texto Lucía\nedad ← edad + 1', pre: true },
      { level: 'Ayuda técnica', text: 'Los textos van entre comillas: `"Lucía"`. Para aumentar: `edad + 1` (o `edad += 1`).' },
    ],
    solution: { code: 'const nombre = "Lucía";\nlet edad = 19;\nconsole.log(nombre, "tiene", edad, "años");\nedad = edad + 1;\nconsole.log("El año que viene tendrá", edad);', explanation: '`edad` se declara con let porque cambia; la nueva edad se calcula a partir de la anterior.' },
  },
  'js-fix': {
    id: 'js-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: TOPIC,
    title: 'El contador roto', difficulty: 2, xp: 20, concepts: ['js-variables', 'js-errores'],
    statement: 'Este programa debería contar tres visitas, pero se detiene con un error. Ejecútalo, **lee el error** y corrígelo cambiando lo mínimo.',
    expected: 'Visitas: 3',
    starter: 'const visitas = 0;\nvisitas = visitas + 1;\nvisitas = visitas + 1;\nvisitas = visitas + 1;\nconsole.log("Visitas:", visitas);',
    spec: {
      cases: [{ label: 'Cuenta tres visitas', out_lines: ['Visitas: 3'] }],
      must: [{ re: '\\blet\\s+visitas\\b', msg: 'Si el valor cambia, la variable tiene que declararse con `let`.', title: 'Revisa la declaración' }],
    },
    hints: [
      { level: 'Orientación', text: 'Ejecuta y lee el título del error: ¿qué dice que no se puede hacer?' },
      { level: 'Razonamiento', text: 'Una constante no puede recibir un valor nuevo. ¿Esta variable cambia?' },
      { level: 'Pseudocódigo', text: 'declarar visitas como variable que cambia ← 0', pre: true },
      { level: 'Ayuda técnica', text: 'Cambia `const` por `let` en la primera línea.' },
    ],
    solution: { code: 'let visitas = 0;\nvisitas = visitas + 1;\nvisitas = visitas + 1;\nvisitas = visitas + 1;\nconsole.log("Visitas:", visitas);', explanation: '`let` permite reasignar; `const` no.' },
  },
  'js-build': {
    id: 'js-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: TOPIC,
    title: 'El ticket con descuento', difficulty: 2, xp: 25, concepts: ['js-variables', 'js-tipos'],
    statement: 'Pide un **precio** con `prompt()` y un **descuento en %** con otro `prompt()`. Muestra el precio final con `console.log("Precio final:", final)`.\n\nOjo: `prompt()` siempre devuelve **texto**.',
    expected: 'Precio final: 40   (si el precio es 50 y el descuento 20)',
    starter: '// prompt("Precio: ") devuelve lo que escribe el usuario, como texto\n',
    spec: {
      cases: [
        { label: '50 € con 20 %', stdin: ['50', '20'], out_lines: ['Precio final: 40'] },
        { label: '80 € con 25 %', stdin: ['80', '25'], out_lines: ['Precio final: 60'] },
        { label: 'Sin descuento', stdin: ['19.5', '0'], out_lines: ['Precio final: 19.5'] },
      ],
      misconceptions: [{ out_contains: 'NaN', title: 'Texto que no es número', msg: 'Sale NaN («no es un número»): revisa qué conviertes con Number().' }],
      logic_msg: 'Precio final = precio − precio × descuento ÷ 100. ¿Has convertido los dos datos con `Number()`?',
    },
    hints: [
      { level: 'Orientación', text: 'Tres pasos: pedir los datos, calcular, mostrar.' },
      { level: 'Razonamiento', text: '`prompt()` devuelve texto: "50" - "50" * "20" / 100 funciona por casualidad, pero `+` no. Convierte siempre.' },
      { level: 'Pseudocódigo', text: 'precio ← número(prompt)\ndescuento ← número(prompt)\nfinal ← precio - precio * descuento / 100\nmostrar', pre: true },
      { level: 'Ayuda técnica', text: '`const precio = Number(prompt("Precio: "));`' },
    ],
    solution: { code: 'const precio = Number(prompt("Precio: "));\nconst descuento = Number(prompt("Descuento (%): "));\nconst final = precio - precio * descuento / 100;\nconsole.log("Precio final:", final);', explanation: 'Se convierten los dos textos a número antes de operar.' },
  },
};

export const REVIEW_ITEMS = [
  { id: 'js-r-concat', concept: 'js-tipos', mode: 'text', code: 'console.log("5" + 3);', answer: '53', question: '¿Qué muestra este programa?', explain: 'Con un texto de por medio, `+` concatena.' },
  { id: 'js-r-const', concept: 'js-variables', mode: 'choice', question: '¿Qué pasa al hacer `const x = 1; x = 2;`?', options: [{ text: 'Error: no se puede reasignar una constante', correct: true }, { text: 'x pasa a valer 2' }, { text: 'Nada' }], explain: 'TypeError: Assignment to constant variable.' },
];

export const MAPA = {
  intro: 'Siete módulos para programar con el lenguaje de la web: de las variables al DOM y la asincronía. Basado en la guía de JavaScript de MDN Web Docs.',
  estado: 'Prototipo: el módulo 1 tiene su primera lección completa; el resto del temario está planificado.',
};

export const LAB = {
  intro: 'JavaScript real ejecutándose en tu navegador, aislado en un proceso independiente (sin acceso a la página ni a la red) y con límite de tiempo. prompt() pide datos en la consola. Tu código se guarda automáticamente.',
  ejemplos: [
    { name: 'Mi primer programa', code: '// Escribe tu código aquí y pulsa Ejecutar (o Ctrl+Intro)\nconst nombre = "JavaScript";\nconsole.log("Hola,", nombre);\n' },
    { name: 'Saludo con prompt()', code: 'const nombre = prompt("¿Cómo te llamas? ");\nconst edad = Number(prompt("¿Cuántos años tienes? "));\nconsole.log("Hola,", nombre);\nconsole.log("Dentro de 10 años tendrás", edad + 10);\n' },
    { name: 'Arrays', code: 'const notas = [7, 9, 5.5];\nconst media = notas.reduce((a, b) => a + b, 0) / notas.length;\nconsole.log(notas, "→ media", media.toFixed(2));\n' },
    { name: 'Provoca un error', code: '// Ejecuta y lee cómo se explica el error.\nconst precio = 20;\nprecio = 25;\n' },
  ],
  chuleta: [
    ['let x = 5;', 'variable que puede cambiar'],
    ['const y = 3;', 'variable que no cambia'],
    ['console.log(a, b)', 'muestra valores'],
    ['prompt("Texto: ")', 'pide un dato (devuelve texto)'],
    ['Number(t) · String(n)', 'convierten tipos'],
    ['typeof x', 'dice el tipo de un valor'],
  ],
};
