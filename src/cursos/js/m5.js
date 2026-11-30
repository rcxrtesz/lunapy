// JavaScript · Módulo 5 · Arrays.
// MDN «Arrays» y el reto «Silly story generator»; javascript.info «Arrays», «Array methods» e
// «Iterables». Requisito: módulo 4 (los métodos de array reciben funciones).

export const CONCEPTS_M5 = {
  'js-arrays': { name: 'Arrays: crear, leer y modificar', short: 'Arrays' },
  'js-recorrer': { name: 'Recorrer arrays', short: 'Recorrer' },
  'js-map-filter': { name: 'map, filter y find', short: 'map / filter' },
  'js-reduce': { name: 'reduce, some y every', short: 'reduce' },
  'js-ordenar': { name: 'Ordenar, copiar y unir arrays', short: 'Ordenar' },
};

// ===================================================================== 5.1
const L_ARRAYS = {
  id: 'js-arrays', moduleId: 'js-m5', code: '5.1', title: 'Arrays: crear, leer y recorrer', minutes: 30, bonusXp: 25,
  teaser: 'Una lista de la compra, las notas de un trimestre, los mensajes de un chat… Cuando tienes muchos datos del mismo tipo, los guardas en un array.',
  celebration: 'Ya sabes crear arrays, leerlos, modificarlos y recorrerlos.',
  objectives: ['Crear un array y leer sus elementos por posición', 'Añadir y quitar elementos', 'Recorrer un array con for…of y con índice', 'Pasar de texto a array con split y al revés con join'],
  prerequisites: ['Módulo 4'],
  steps: [
    {
      id: 'crear', title: 'Crear y leer', concepts: ['js-arrays'],
      blocks: [
        { type: 'p', text: 'Un **array** es una lista ordenada de valores entre corchetes, separados por comas. Como en los textos, cada elemento tiene una **posición** que empieza en 0, y `length` dice cuántos hay.' },
        { type: 'code', run: true, code: 'const compra = ["pan", "leche", "huevos"];\nconsole.log(compra);\nconsole.log(compra[0], compra.length);\nconsole.log(compra[compra.length - 1], compra.at(-1));\nconsole.log(compra[5]);' },
        { type: 'p', text: 'Los elementos se pueden **cambiar** por posición. Aunque el array esté en una `const`, su contenido sí puede cambiar: lo que no se puede es cambiar la variable por **otro** array.' },
        { type: 'trace', code: 'const notas = [6, 8, 5];\nnotas[2] = 7;\nnotas.push(9);\nconsole.log(notas, notas.length);' },
        { type: 'callout', tone: 'tip', title: 'Si vienes de Python', text: 'Un array es como una lista de Python: `append` se llama `push`, `len(lista)` es `lista.length` e `in` es `lista.includes(x)`.' },
        {
          type: 'check', id: 'js-q-arr', concept: 'js-arrays', mode: 'text',
          question: '¿Qué mostrará?', code: 'const a = [10, 20, 30];\na[1] = a[0] + a[2];\nconsole.log(a);', answer: '[10, 40, 30]',
          explain: 'La posición 1 (el segundo) pasa a ser 10 + 30.',
        },
      ],
    },
    {
      id: 'modificar', title: 'Añadir, quitar y buscar', concepts: ['js-arrays'],
      blocks: [
        { type: 'p', text: '`push` añade al final y `pop` quita el último; `unshift` añade al principio y `shift` quita el primero. `includes` dice si un valor está y `indexOf` en qué posición (o −1).' },
        { type: 'trace', code: 'const cola = ["Ana", "Luis"];\ncola.push("Eva");\ncola.unshift("Lía");\nconst atendida = cola.shift();\nconst ultima = cola.pop();\nconsole.log(atendida, ultima, cola);\nconsole.log(cola.includes("Luis"), cola.indexOf("Eva"));' },
        {
          type: 'check', id: 'js-q-pop', concept: 'js-arrays', mode: 'text',
          question: '¿Qué mostrará?', code: 'const pila = [1, 2, 3];\npila.push(4);\npila.pop();\npila.pop();\nconsole.log(pila);', answer: '[1, 2]',
          explain: 'Se añade el 4 y después se quitan el 4 y el 3.',
        },
      ],
    },
    {
      id: 'recorrer', title: 'Recorrer', concepts: ['js-recorrer'],
      blocks: [
        { type: 'p', text: 'Para hacer algo con **cada** elemento: `for…of` da los valores uno a uno; un `for` con índice da también la posición. Y el método `forEach` recibe un callback que se llama con cada elemento.' },
        { type: 'code', run: true, code: 'const planetas = ["Mercurio", "Venus", "Tierra"];\nfor (const p of planetas) {\n  console.log(p);\n}\nfor (let i = 0; i < planetas.length; i++) {\n  console.log(`${i + 1}. ${planetas[i]}`);\n}\nplanetas.forEach((p, i) => console.log(i, p.toUpperCase()));' },
        { type: 'p', text: 'Muy útil: `split` parte un texto en un array, y `join` une un array en un texto.' },
        { type: 'code', run: true, code: 'const linea = "rojo,verde,azul";\nconst colores = linea.split(",");\nconsole.log(colores, colores.length);\nconsole.log(colores.join(" · "));\nconsole.log("hola".split(""));' },
        {
          type: 'check', id: 'js-q-split', concept: 'js-recorrer', mode: 'text',
          question: '¿Qué mostrará?', code: 'const partes = "2026-11-30".split("-");\nconsole.log(partes[1], partes.length);', answer: '11 3',
          explain: 'Queda `["2026", "11", "30"]`: tres partes, y la posición 1 es "11".',
        },
      ],
    },
    { id: 'a1', activity: 'js-arr-predict' },
    { id: 'a2', activity: 'js-arr-complete' },
    { id: 'a3', activity: 'js-arr-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`[a, b, c]`; `lista[0]` es el primero y `lista.length`, cuántos hay.',
    '`push`/`pop` al final; `unshift`/`shift` al principio.',
    '`includes` e `indexOf` para buscar.',
    '`for (const x of lista)` recorre; `split` y `join` pasan de texto a array y al revés.',
  ],
};

// ===================================================================== 5.2
const L_METODOS = {
  id: 'js-metodos-array', moduleId: 'js-m5', code: '5.2', title: 'map, filter, find y reduce', minutes: 30, bonusXp: 30,
  teaser: 'Transformar todos los elementos, quedarse con algunos, encontrar uno, resumirlos en un número… Los métodos de array hacen en una línea lo que antes era un bucle entero.',
  celebration: 'Ya sabes transformar, filtrar, buscar y resumir arrays con sus métodos, y encadenarlos.',
  objectives: ['Transformar cada elemento con map', 'Quedarte con algunos con filter', 'Encontrar el primero que cumple algo con find', 'Resumir un array con reduce'],
  prerequisites: ['Lección 5.1 · Lección 4.3 (callbacks)'],
  steps: [
    {
      id: 'map', title: 'map: transformar cada elemento', concepts: ['js-map-filter'],
      blocks: [
        { type: 'p', text: '`lista.map(f)` crea un array **nuevo** con el resultado de aplicar `f` a cada elemento. El array original no cambia. Siempre tiene el **mismo número** de elementos.' },
        { type: 'trace', code: 'const precios = [10, 20, 30];\nconst rebajados = precios.map((p) => p / 2);\nconsole.log(rebajados);\nconsole.log(precios);' },
        { type: 'code', run: true, code: 'const nombres = ["ana", "luis", "eva"];\nconsole.log(nombres.map((n) => n.toUpperCase()));\nconsole.log(nombres.map((n) => n.length));\nconsole.log(["1", "2", "3"].map(Number));' },
        {
          type: 'check', id: 'js-q-map', concept: 'js-map-filter', mode: 'text',
          question: '¿Qué mostrará?', code: 'console.log([1, 2, 3].map((n) => n * n));', answer: '[1, 4, 9]',
          explain: 'Cada número se sustituye por su cuadrado.',
        },
      ],
    },
    {
      id: 'filter', title: 'filter y find: elegir', concepts: ['js-map-filter'],
      blocks: [
        { type: 'p', text: '`lista.filter(f)` crea un array nuevo con los elementos para los que `f` devuelve **true**. `lista.find(f)` devuelve el **primero** que cumple (o `undefined`), y `findIndex`, su posición.' },
        { type: 'code', run: true, code: 'const edades = [12, 25, 17, 40, 8];\nconst adultas = edades.filter((e) => e >= 18);\nconsole.log(adultas);\nconsole.log(edades.find((e) => e < 10));\nconsole.log(edades.find((e) => e > 100));\nconsole.log(edades.findIndex((e) => e === 40));' },
        { type: 'p', text: 'Como `map` y `filter` devuelven arrays, se pueden **encadenar**: primero filtrar, después transformar.' },
        { type: 'code', run: true, code: 'const palabras = ["sol", "estrella", "luna", "cometa"];\nconst largas = palabras\n  .filter((p) => p.length > 4)\n  .map((p) => p.toUpperCase());\nconsole.log(largas);' },
        {
          type: 'check', id: 'js-q-filter', concept: 'js-map-filter', mode: 'text',
          question: '¿Qué mostrará?', code: 'console.log([3, 8, 1, 6].filter((n) => n > 2).length);', answer: '3',
          explain: 'Pasan el filtro 3, 8 y 6.',
        },
      ],
    },
    {
      id: 'reduce', title: 'reduce: resumir', concepts: ['js-reduce'],
      blocks: [
        { type: 'p', text: '`lista.reduce((acc, x) => …, inicial)` recorre el array llevando un **acumulador**: empieza en `inicial` y, en cada elemento, pasa a valer lo que devuelve la función. Es el patrón del acumulador del módulo 3, en una línea.' },
        { type: 'trace', code: 'const gastos = [12, 30, 8];\nconst total = gastos.reduce((acc, g) => acc + g, 0);\nconsole.log("Total:", total);\nconst mayor = gastos.reduce((m, g) => (g > m ? g : m), gastos[0]);\nconsole.log("Mayor:", mayor);' },
        { type: 'more', summary: 'some y every', items: ['`lista.some(f)`: ¿**alguno** cumple? → true/false.', '`lista.every(f)`: ¿**todos** cumplen? → true/false.', '`[5, 7, 9].every((n) => n % 2 === 1)` es true: todos son impares.'] },
        {
          type: 'check', id: 'js-q-reduce', concept: 'js-reduce', mode: 'text',
          question: '¿Qué mostrará?', code: 'console.log([2, 3, 4].reduce((acc, n) => acc * n, 1));', answer: '24',
          explain: 'Empieza en 1: 1 × 2 = 2, 2 × 3 = 6, 6 × 4 = 24.',
        },
      ],
    },
    { id: 'a1', activity: 'js-map-predict' },
    { id: 'a2', activity: 'js-map-complete' },
    { id: 'a3', activity: 'js-map-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`map(f)`: un array nuevo con cada elemento transformado.',
    '`filter(f)`: un array nuevo con los que cumplen; `find(f)`: el primero que cumple.',
    '`reduce((acc, x) => …, inicial)`: resume el array en un valor.',
    'Ninguno cambia el original; se pueden encadenar.',
  ],
};

// ===================================================================== 5.3
const L_ORDENAR = {
  id: 'js-ordenar', moduleId: 'js-m5', code: '5.3', title: 'Ordenar, buscar y unir', minutes: 25, bonusXp: 25,
  teaser: 'Ordenar parece fácil… hasta que JavaScript te ordena 10 antes que 9. Hoy aprenderás a ordenar bien, a copiar arrays y a recortarlos.',
  celebration: 'Ya sabes ordenar números y textos, copiar y combinar arrays, y recortarlos sin estropear el original.',
  objectives: ['Ordenar con sort y una función de comparación', 'Copiar y unir arrays con ...', 'Recortar con slice y modificar con splice', 'Usar Math.max y Math.min con arrays'],
  prerequisites: ['Lección 5.2'],
  steps: [
    {
      id: 'sort', title: 'sort: la trampa de los números', concepts: ['js-ordenar'],
      blocks: [
        { type: 'p', text: '`lista.sort()` ordena **el propio array** (lo cambia). Sin más, ordena como **textos**, letra a letra: con palabras funciona, pero con números no.' },
        { type: 'code', run: true, code: 'const nombres = ["Luis", "ana", "Eva"];\nnombres.sort();\nconsole.log(nombres);\nconst nums = [10, 9, 1, 100];\nnums.sort();\nconsole.log(nums);' },
        { type: 'p', text: 'Para ordenar números, pásale una **función de comparación** `(a, b) => a - b`: si da negativo, `a` va antes; si da positivo, `b` va antes. Para orden descendente, `b - a`.' },
        { type: 'code', run: true, code: 'const nums = [10, 9, 1, 100];\nnums.sort((a, b) => a - b);\nconsole.log(nums);\nnums.sort((a, b) => b - a);\nconsole.log(nums);\nconsole.log(["pera", "Uva", "kiwi"].sort((a, b) => a.localeCompare(b)));' },
        { type: 'callout', tone: 'tip', title: 'Textos con tildes y mayúsculas', text: '`a.localeCompare(b)` compara como un diccionario: no pone las mayúsculas delante y respeta las tildes.' },
        {
          type: 'check', id: 'js-q-sort', concept: 'js-ordenar', mode: 'text',
          question: '¿Qué mostrará?', code: 'console.log([3, 20, 100].sort());', answer: '[100, 20, 3]',
          explain: 'Como textos: "1" < "2" < "3".',
        },
      ],
    },
    {
      id: 'copiar', title: 'Copiar, unir y recortar', concepts: ['js-ordenar', 'js-arrays'],
      blocks: [
        { type: 'p', text: 'Si haces `const b = a`, **no** copias el array: las dos variables apuntan al **mismo**. Para copiarlo usa el operador de propagación `[...a]`, que también sirve para unir arrays.' },
        { type: 'trace', code: 'const a = [1, 2, 3];\nconst mismo = a;\nconst copia = [...a];\nmismo.push(4);\nconsole.log(a, copia);\nconst todo = [...a, ...[7, 8]];\nconsole.log(todo);' },
        { type: 'p', text: '`slice(inicio, fin)` devuelve un **trozo** sin cambiar el original. `splice(inicio, cuántos)` **quita** elementos del original (y devuelve los quitados).' },
        { type: 'code', run: true, code: 'const letras = ["a", "b", "c", "d", "e"];\nconsole.log(letras.slice(1, 3));\nconst quitadas = letras.splice(1, 2);\nconsole.log(quitadas, letras);\nconst nums = [4, 9, 2];\nconsole.log(Math.max(...nums), Math.min(...nums));' },
        {
          type: 'check', id: 'js-q-ref', concept: 'js-arrays', mode: 'text',
          question: '¿Qué mostrará?', code: 'const x = [1, 2];\nconst y = x;\ny.push(3);\nconsole.log(x.length);', answer: '3',
          explain: '`y` y `x` son el mismo array: lo que haces en uno se ve en el otro.',
        },
      ],
    },
    { id: 'a1', activity: 'js-sort-predict' },
    { id: 'a2', activity: 'js-sort-fix' },
    { id: 'a3', activity: 'js-sort-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`sort()` ordena como textos y cambia el array; para números, `sort((a, b) => a - b)`.',
    '`const b = a` no copia: usa `[...a]`.',
    '`slice` recorta sin cambiar; `splice` quita del original.',
    '`Math.max(...lista)` y `Math.min(...lista)`.',
  ],
};

export const LESSONS_M5 = [L_ARRAYS, L_METODOS, L_ORDENAR];

export const ACTIVITIES_M5 = {
  // ---------- 5.1
  'js-arr-predict': {
    id: 'js-arr-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'Arrays',
    title: 'El frutero', difficulty: 1, xp: 10, concepts: ['js-arrays'],
    prompt: '**¿Qué mostrará** este programa?',
    code: 'const frutas = ["pera", "kiwi"];\nfrutas.push("uva");\nfrutas[0] = "mango";\nconsole.log(frutas.length, frutas[1]);\nconsole.log(frutas);\nconsole.log(frutas.includes("pera"));',
    expectedOutput: "3 kiwi\n['mango', 'kiwi', 'uva']\nfalse",
    options: [
      { text: "`3 kiwi`, `['mango', 'kiwi', 'uva']` y `false`", correct: true },
      { text: "`3 pera`, `['mango', 'kiwi', 'uva']` y `false`", concept: 'js-arrays', why: 'La posición 1 es la **segunda**: kiwi.' },
      { text: "`3 kiwi`, `['mango', 'pera', 'kiwi', 'uva']` y `true`", concept: 'js-arrays', why: '`frutas[0] = "mango"` **sustituye** la pera, no la desplaza.' },
      { text: 'Un error, porque `frutas` es una const', concept: 'js-arrays', why: 'Con const no se puede cambiar la variable por otro array, pero sí el contenido.' },
    ],
    explain: ['`push` añade uva al final.', '`frutas[0] = "mango"` sustituye la pera.', 'Ya no hay pera: `includes` da false.'],
  },
  'js-arr-complete': {
    id: 'js-arr-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: 'Arrays',
    title: 'La media del trimestre', difficulty: 1, xp: 15, concepts: ['js-recorrer', 'js-arrays'],
    statement: 'Completa los `___` para sumar todas las notas con un `for…of` y calcular la media. Debe funcionar **aunque cambien las notas** o haya más.',
    expected: 'Media: 7.38',
    starter: 'const notas = [7, 9, 5.5, 8];\nlet suma = 0;\nfor (const ___ of ___) {\n  suma += ___;\n}\nconst media = suma / ___;\nconsole.log("Media:", media.toFixed(2));',
    spec: {
      blanks: true,
      cases: [{ label: 'Con [7, 9, 5.5, 8]', out_lines: ['Media: 7.38'] }],
      must: [{ re: 'suma\\s*\\/\\s*notas\\.length', msg: 'Divide entre `notas.length`, no entre un número fijo: si añades una nota, la media tiene que seguir siendo correcta.', title: 'Funciona por casualidad', category: 'logica' }],
    },
    hints: [
      { level: 'Orientación', text: 'El bucle da cada nota en una variable; la media es la suma entre cuántas hay.' },
      { level: 'Razonamiento', text: 'Ponle a la variable del bucle un nombre (`nota`) y úsalo dentro. ¿Qué propiedad dice cuántos elementos hay?' },
      { level: 'Pseudocódigo', text: 'para cada nota de notas: suma += nota\nmedia ← suma / cuántas notas', pre: true },
      { level: 'Ayuda técnica', text: '`for (const nota of notas) { suma += nota; }` y `suma / notas.length`.' },
    ],
    solution: { code: 'const notas = [7, 9, 5.5, 8];\nlet suma = 0;\nfor (const nota of notas) {\n  suma += nota;\n}\nconst media = suma / notas.length;\nconsole.log("Media:", media.toFixed(2));', explanation: 'Un acumulador recorre las notas; `length` hace que funcione con cualquier cantidad.' },
    wrongs: [{ code: 'const notas = [7, 9, 5.5, 8];\nlet suma = 0;\nfor (const nota of notas) {\n  suma += nota;\n}\nconst media = suma / 4;\nconsole.log("Media:", media.toFixed(2));', category: 'logica' }],
  },
  'js-arr-build': {
    id: 'js-arr-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'Arrays',
    title: 'La lista de la compra', difficulty: 2, xp: 25, concepts: ['js-recorrer', 'js-arrays'],
    statement: 'Pide con `prompt()` los productos separados por comas (`pan, leche ,huevos`). Muestra la lista **numerada** y sin espacios sobrantes, y al final el total:\n\n```\n1. pan\n2. leche\n3. huevos\nTotal: 3 productos\n```',
    expected: '1. pan\n2. leche\n3. huevos\nTotal: 3 productos',
    starter: '',
    spec: {
      cases: [
        { label: 'pan, leche ,huevos', stdin: ['pan, leche ,huevos'], out_lines: ['1. pan', '2. leche', '3. huevos', 'Total: 3 productos'] },
        { label: 'Un solo producto', stdin: ['tomates'], out_lines: ['1. tomates', 'Total: 1 productos'] },
        { label: 'Cinco productos', stdin: ['a,b,c,d,e'], out_lines: ['1. a', '2. b', '3. c', '4. d', '5. e', 'Total: 5 productos'] },
      ],
      misconceptions: [
        { out_contains: '0. ', title: 'La numeración empieza en 1', msg: 'Las posiciones empiezan en 0, pero la lista para personas empieza en 1: muestra `i + 1`.' },
        { out_contains: '.  leche', title: 'Sobran espacios', msg: 'Limpia cada producto con `trim()`.' },
      ],
      logic_msg: '`split(",")` parte el texto; recorre con un for con índice, y `trim()` cada producto.',
    },
    hints: [
      { level: 'Orientación', text: 'Partir el texto en un array, recorrerlo con su posición y contar.' },
      { level: 'Razonamiento', text: 'Necesitas la posición para numerar: un `for` con `i` (o `forEach((p, i) => …)`). Y cada trozo puede traer espacios.' },
      { level: 'Pseudocódigo', text: 'productos ← prompt partido por ","\npara i de 0 a longitud - 1:\n  mostrar `${i + 1}. ${productos[i] sin espacios}`\nmostrar el total', pre: true },
      { level: 'Ayuda técnica', text: '`const productos = prompt("Productos: ").split(",");` y `productos[i].trim()`.' },
    ],
    solution: { code: 'const productos = prompt("Productos (separados por comas): ").split(",");\nfor (let i = 0; i < productos.length; i++) {\n  console.log(`${i + 1}. ${productos[i].trim()}`);\n}\nconsole.log(`Total: ${productos.length} productos`);', explanation: '`split` crea el array y el índice sirve para numerar (sumando 1).' },
  },
  // ---------- 5.2
  'js-map-predict': {
    id: 'js-map-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'Arrays',
    title: 'Uno, dos, tres, cuatro, cinco', difficulty: 2, xp: 10, concepts: ['js-map-filter', 'js-reduce'],
    prompt: '**¿Qué mostrará** este programa?',
    code: 'const nums = [1, 2, 3, 4, 5];\nconst dobles = nums.map((n) => n * 2);\nconst pares = nums.filter((n) => n % 2 === 0);\nconst suma = nums.reduce((acc, n) => acc + n, 0);\nconsole.log(dobles);\nconsole.log(pares, suma);\nconsole.log(nums);',
    expectedOutput: '[2, 4, 6, 8, 10]\n[2, 4] 15\n[1, 2, 3, 4, 5]',
    options: [
      { text: '`[2, 4, 6, 8, 10]`, `[2, 4] 15` y `[1, 2, 3, 4, 5]`', correct: true },
      { text: '`[2, 4, 6, 8, 10]`, `[2, 4] 15` y `[2, 4, 6, 8, 10]`', concept: 'js-map-filter', why: '`map` crea un array **nuevo**: `nums` no cambia.' },
      { text: '`[2, 4, 6, 8, 10]`, `[false, true, false, true, false] 15` y `[1, 2, 3, 4, 5]`', concept: 'js-map-filter', why: 'Eso haría `map` con esa condición. `filter` se queda con los elementos que la cumplen.' },
      { text: '`[2, 4, 6, 8, 10]`, `[2, 4] [1, 2, 3, 4, 5]` y `[1, 2, 3, 4, 5]`', concept: 'js-reduce', why: '`reduce` resume el array en un solo valor: la suma, 15.' },
    ],
    explain: ['`map` duplica cada número.', '`filter` deja los pares: 2 y 4.', '`reduce` suma: 15.', 'El original no cambia.'],
  },
  'js-map-complete': {
    id: 'js-map-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: 'Arrays',
    title: 'Las temperaturas', difficulty: 2, xp: 15, concepts: ['js-map-filter'],
    statement: 'Completa los `___`: pasa todas las temperaturas a grados Fahrenheit (`c × 9 / 5 + 32`) con `map`, y quédate con las **mayores de 75 °F** con `filter`.',
    expected: '[32, 50, 77, 104]\n[77, 104]',
    starter: 'const celsius = [0, 10, 25, 40];\nconst fahrenheit = celsius.map(___);\nconst calurosas = fahrenheit.filter(___);\nconsole.log(fahrenheit);\nconsole.log(calurosas);',
    spec: {
      blanks: true,
      cases: [{ label: 'Con [0, 10, 25, 40]', out_lines: ['[32, 50, 77, 104]', '[77, 104]'] }],
      misconceptions: [{ out_contains: 'true', title: 'filter devuelve elementos', msg: 'Si sale una lista de true/false, has usado `map` donde iba `filter`… o al revés.' }],
    },
    hints: [
      { level: 'Orientación', text: 'Cada hueco es una función flecha.' },
      { level: 'Razonamiento', text: '`map` necesita una función que reciba una temperatura y devuelva la nueva; `filter`, una que devuelva true o false.' },
      { level: 'Pseudocódigo', text: 'map: c → c * 9 / 5 + 32\nfilter: f → f > 75', pre: true },
      { level: 'Ayuda técnica', text: '`(c) => c * 9 / 5 + 32` y `(f) => f > 75`.' },
    ],
    solution: { code: 'const celsius = [0, 10, 25, 40];\nconst fahrenheit = celsius.map((c) => c * 9 / 5 + 32);\nconst calurosas = fahrenheit.filter((f) => f > 75);\nconsole.log(fahrenheit);\nconsole.log(calurosas);', explanation: '`map` transforma cada elemento; `filter` decide cuáles se quedan.' },
    wrongs: [{ code: 'const celsius = [0, 10, 25, 40];\nconst fahrenheit = celsius.map((c) => c * 9 / 5 + 32);\nconst calurosas = fahrenheit.map((f) => f > 75);\nconsole.log(fahrenheit);\nconsole.log(calurosas);', category: 'comprension' }],
  },
  'js-map-build': {
    id: 'js-map-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'Arrays',
    title: 'El analizador de frases', difficulty: 3, xp: 25, concepts: ['js-map-filter', 'js-reduce'],
    statement: 'Pide una frase con `prompt()` (palabras separadas por un espacio) y muestra:\n\n```\nPalabras: 5\nLargas: gusta, programar, JavaScript\nLetras en total: 28\n```\n\n«Largas» son las de **más de 4 letras**, unidas con `", "`. Usa `filter` y `reduce`.',
    expected: 'Palabras: 5\nLargas: gusta, programar, JavaScript\nLetras en total: 28',
    starter: '',
    spec: {
      cases: [
        { label: '"me gusta programar en JavaScript"', stdin: ['me gusta programar en JavaScript'], out_lines: ['Palabras: 5', 'Largas: gusta, programar, JavaScript', 'Letras en total: 28'] },
        { label: '"hola mundo"', stdin: ['hola mundo'], out_lines: ['Palabras: 2', 'Largas: mundo', 'Letras en total: 9'] },
        { label: '"sol"', stdin: ['sol'], out_lines: ['Palabras: 1', 'Largas:', 'Letras en total: 3'] },
      ],
      must: [
        { re: '\\.filter\\s*\\(', msg: 'Usa `filter` para quedarte con las palabras largas.', title: 'Usa los métodos de array' },
        { re: '\\.reduce\\s*\\(', msg: 'Usa `reduce` para sumar las letras.', title: 'Usa los métodos de array' },
      ],
      misconceptions: [{ out_contains: 'Largas: hola', title: 'Más de 4', msg: '«hola» tiene 4 letras: «más de 4» es `> 4`, no `>= 4`.' }],
      logic_msg: 'Palabras: `split(" ")`. Largas: `filter` con `length > 4` y `join(", ")`. Letras: `reduce` sumando `length`.',
    },
    hints: [
      { level: 'Orientación', text: 'Convierte la frase en un array de palabras; las tres líneas salen de ese array.' },
      { level: 'Razonamiento', text: 'Para las letras, el acumulador empieza en 0 y en cada palabra suma su `length`.' },
      { level: 'Pseudocódigo', text: 'palabras ← frase partida por " "\nlargas ← palabras con length > 4\nletras ← suma de los length\nmostrar las tres líneas', pre: true },
      { level: 'Ayuda técnica', text: '`palabras.reduce((acc, p) => acc + p.length, 0)` y `largas.join(", ")`.' },
    ],
    solution: { code: 'const palabras = prompt("Frase: ").split(" ");\nconst largas = palabras.filter((p) => p.length > 4);\nconst letras = palabras.reduce((acc, p) => acc + p.length, 0);\nconsole.log("Palabras:", palabras.length);\nconsole.log("Largas:", largas.join(", "));\nconsole.log("Letras en total:", letras);', explanation: 'Un array de palabras y tres métodos: length, filter + join y reduce.' },
    wrongs: [{ code: 'const palabras = prompt("Frase: ").split(" ");\nconst largas = palabras.filter((p) => p.length >= 4);\nconst letras = palabras.reduce((acc, p) => acc + p.length, 0);\nconsole.log("Palabras:", palabras.length);\nconsole.log("Largas:", largas.join(", "));\nconsole.log("Letras en total:", letras);', category: 'comprension' }],
  },
  // ---------- 5.3
  'js-sort-predict': {
    id: 'js-sort-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'Arrays',
    title: 'Ordenar no es tan fácil', difficulty: 2, xp: 10, concepts: ['js-ordenar'],
    prompt: '**¿Qué mostrará** este programa?',
    code: 'const nums = [10, 9, 1, 100];\nconsole.log([...nums].sort());\nconsole.log([...nums].sort((a, b) => a - b));\nconst letras = ["c", "a", "b"];\nletras.reverse();\nconsole.log(letras.join("-"));',
    expectedOutput: '[1, 10, 100, 9]\n[1, 9, 10, 100]\nb-a-c',
    options: [
      { text: '`[1, 10, 100, 9]`, `[1, 9, 10, 100]` y `b-a-c`', correct: true },
      { text: '`[1, 9, 10, 100]`, `[1, 9, 10, 100]` y `b-a-c`', concept: 'js-ordenar', why: 'Sin función de comparación, `sort` ordena como textos: "10" va antes que "9".' },
      { text: '`[1, 10, 100, 9]`, `[1, 9, 10, 100]` y `c-b-a`', concept: 'js-ordenar', why: '`reverse` invierte el orden **actual** (c, a, b), no ordena al revés.' },
      { text: '`[1, 10, 100, 9]`, `[100, 10, 9, 1]` y `b-a-c`', concept: 'js-ordenar', why: '`a - b` ordena de menor a mayor; `b - a` sería de mayor a menor.' },
    ],
    explain: ['`sort()` compara textos: "1" < "10" < "100" < "9".', '`(a, b) => a - b` ordena números de menor a mayor.', '`reverse` da la vuelta a [c, a, b]: b, a, c.'],
  },
  'js-sort-fix': {
    id: 'js-sort-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: 'Arrays',
    title: 'El podio', difficulty: 2, xp: 20, concepts: ['js-ordenar'],
    statement: 'Este programa debería mostrar las **tres mejores** puntuaciones de mayor a menor, pero el podio sale mal. Hay **dos** fallos.',
    expected: 'Podio: 300, 120, 95',
    starter: 'const puntos = [80, 120, 95, 9, 300];\npuntos.sort();\nconst podio = puntos.slice(0, 2);\nconsole.log("Podio:", podio.join(", "));',
    spec: {
      cases: [{ label: 'Las tres mejores', out_lines: ['Podio: 300, 120, 95'] }],
      misconceptions: [{ out_lines: ['Podio: 300, 120'], title: 'Falta un puesto', msg: '`slice(0, 2)` llega hasta **antes** de la posición 2: solo dos elementos. Un podio tiene tres.' }],
    },
    hints: [
      { level: 'Orientación', text: 'Muestra el array después de ordenarlo: ¿está de mayor a menor?' },
      { level: 'Razonamiento', text: '`sort()` sin función ordena como textos. Y `slice(inicio, fin)` no incluye `fin`.' },
      { level: 'Pseudocódigo', text: 'ordenar de mayor a menor como números\nquedarse con las posiciones 0, 1 y 2', pre: true },
      { level: 'Ayuda técnica', text: '`puntos.sort((a, b) => b - a);` y `puntos.slice(0, 3)`.' },
    ],
    solution: { code: 'const puntos = [80, 120, 95, 9, 300];\npuntos.sort((a, b) => b - a);\nconst podio = puntos.slice(0, 3);\nconsole.log("Podio:", podio.join(", "));', explanation: 'Función de comparación para números (descendente) y slice hasta 3.' },
    wrongs: [{ code: 'const puntos = [80, 120, 95, 9, 300];\npuntos.sort((a, b) => b - a);\nconst podio = puntos.slice(0, 2);\nconsole.log("Podio:", podio.join(", "));', category: 'comprension' }],
  },
  'js-sort-build': {
    id: 'js-sort-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'Arrays',
    title: 'Las estadísticas', difficulty: 2, xp: 25, concepts: ['js-ordenar', 'js-map-filter'],
    statement: 'Pide con `prompt()` números separados por comas (`5,3,8,3,1`) y muestra:\n\n```\nOrdenados: 1, 3, 3, 5, 8\nMínimo: 1\nMáximo: 8\n```',
    expected: 'Ordenados: 1, 3, 3, 5, 8\nMínimo: 1\nMáximo: 8',
    starter: '',
    spec: {
      cases: [
        { label: '5,3,8,3,1', stdin: ['5,3,8,3,1'], out_lines: ['Ordenados: 1, 3, 3, 5, 8', 'Mínimo: 1', 'Máximo: 8'] },
        { label: '10,9,100 (¡cuidado!)', stdin: ['10,9,100'], out_lines: ['Ordenados: 9, 10, 100', 'Mínimo: 9', 'Máximo: 100'] },
        { label: 'Un solo número', stdin: ['42'], out_lines: ['Ordenados: 42', 'Mínimo: 42', 'Máximo: 42'] },
      ],
      misconceptions: [{ out_contains: 'Ordenados: 10, 100, 9', title: 'Ordenas como textos', msg: 'Convierte los trozos con `map(Number)` y ordena con `(a, b) => a - b`.' }],
      logic_msg: '`split(",")`, `map(Number)`, `sort((a, b) => a - b)`; el mínimo y el máximo son el primero y el último ya ordenados (o `Math.min(...)` y `Math.max(...)`).',
    },
    hints: [
      { level: 'Orientación', text: 'Texto → array de textos → array de números → ordenado.' },
      { level: 'Razonamiento', text: 'Con los números ya ordenados, ¿dónde está el mínimo? ¿Y el máximo?' },
      { level: 'Pseudocódigo', text: 'nums ← prompt partido por "," y convertido a números\nordenar de menor a mayor\nmostrar unidos, el primero y el último', pre: true },
      { level: 'Ayuda técnica', text: '`prompt("Números: ").split(",").map(Number)` y `nums.at(-1)`.' },
    ],
    solution: { code: 'const nums = prompt("Números: ").split(",").map(Number);\nnums.sort((a, b) => a - b);\nconsole.log("Ordenados:", nums.join(", "));\nconsole.log("Mínimo:", nums[0]);\nconsole.log("Máximo:", nums.at(-1));', explanation: 'Convertir antes de ordenar; ya ordenados, el mínimo es el primero y el máximo el último.' },
    wrongs: [{ code: 'const nums = prompt("Números: ").split(",");\nnums.sort();\nconsole.log("Ordenados:", nums.join(", "));\nconsole.log("Mínimo:", nums[0]);\nconsole.log("Máximo:", nums.at(-1));', category: 'comprension' }],
  },
  // ---------- Reto del módulo
  'js-reto-historias': {
    id: 'js-reto-historias', type: 'code', variant: 'build', kindLabel: 'Reto del módulo', topic: 'Arrays',
    title: 'Historias absurdas', difficulty: 3, xp: 50, concepts: ['js-arrays', 'js-funciones', 'js-metodos-texto'],
    unlock: { any: ['js-arr-build', 'js-map-build', 'js-sort-fix', 'js-sort-build'], count: 2, text: 'Supera al menos 2 actividades del módulo 5' },
    statement: 'Un generador de historias absurdas (como el de MDN). El código inicial ya tiene las listas y la plantilla. Tienes que:\n\n1. Escribir `elegir(lista, n)`, que devuelve el elemento `n` de la lista; si `n` es mayor que la lista, **da la vuelta** (con `%`).\n2. Pedir con `prompt()` el nombre del **testigo** (si se deja vacío, `Lunakiri`) y después **tres números**: para el personaje, el lugar y el suceso. *(En la versión de verdad serían números al azar; aquí se piden para poder comprobarla.)*\n3. Sustituir `:persona:`, `:lugar:`, `:suceso:` y `:testigo:` en la plantilla y mostrar la historia.',
    expected: 'Era un día de lluvia cuando Kuromi llegó a una nave espacial. Nada más entrar, empezó a cantar ópera. Ada lo vio todo y no se sorprendió.',
    starter: 'const personajes = ["Kuromi", "un dragón con gafas", "la directora"];\nconst lugares = ["la biblioteca", "una nave espacial", "el mercado"];\nconst sucesos = ["se puso a bailar", "se convirtió en tortilla", "empezó a cantar ópera"];\nconst plantilla = "Era un día de lluvia cuando :persona: llegó a :lugar:. Nada más entrar, :suceso:. :testigo: lo vio todo y no se sorprendió.";\n\n',
    spec: {
      cases: [
        { label: 'Ada; 0, 1, 2', stdin: ['Ada', '0', '1', '2'], out_lines: ['Era un día de lluvia cuando Kuromi llegó a una nave espacial. Nada más entrar, empezó a cantar ópera. Ada lo vio todo y no se sorprendió.'] },
        { label: 'Sin testigo; 4, 0, 3 (dan la vuelta)', stdin: ['', '4', '0', '3'], out_lines: ['Era un día de lluvia cuando un dragón con gafas llegó a la biblioteca. Nada más entrar, se puso a bailar. Lunakiri lo vio todo y no se sorprendió.'] },
        { label: '«  Luna  »; 2, 2, 1', stdin: ['  Luna  ', '2', '2', '1'], out_lines: ['Era un día de lluvia cuando la directora llegó a el mercado. Nada más entrar, se convirtió en tortilla. Luna lo vio todo y no se sorprendió.'] },
      ],
      must: [
        { re: 'function\\s+elegir|const\\s+elegir\\s*=', msg: 'Escribe la función `elegir(lista, n)` y úsala para los tres elementos.', title: 'Falta la función elegir' },
        { re: '%', msg: '`elegir` tiene que dar la vuelta con `%` cuando `n` es mayor que la lista.', title: 'Falta dar la vuelta' },
      ],
      misconceptions: [
        { out_contains: 'undefined', title: 'Un número se sale de la lista', msg: 'Con un número mayor que la lista sale undefined: en `elegir`, usa `n % lista.length`.' },
        { out_contains: '  ', title: 'Revisa el testigo', msg: 'Si el nombre se deja vacío, el testigo es «Lunakiri». Y límpialo con `trim()`.' },
      ],
      logic_msg: 'Revisa las sustituciones: `plantilla.replace(":persona:", …)` y así con cada marcador.',
    },
    hints: [
      { level: 'Orientación', text: 'Primero la función `elegir`; después pide los datos y, al final, sustituye los cuatro marcadores.' },
      { level: 'Razonamiento', text: '`n % lista.length` siempre da una posición válida. Para el testigo vacío, un texto vacío es falso: `nombre || "Lunakiri"`.' },
      { level: 'Pseudocódigo', text: 'elegir(lista, n) ← lista[n % longitud]\ntestigo ← prompt limpio, o "Lunakiri" si está vacío\np, l, s ← tres números\nhistoria ← plantilla con los 4 marcadores sustituidos\nmostrar historia', pre: true },
      { level: 'Ayuda técnica', text: '`plantilla.replace(":persona:", elegir(personajes, p)).replace(":lugar:", …)…`' },
    ],
    solution: { code: 'const personajes = ["Kuromi", "un dragón con gafas", "la directora"];\nconst lugares = ["la biblioteca", "una nave espacial", "el mercado"];\nconst sucesos = ["se puso a bailar", "se convirtió en tortilla", "empezó a cantar ópera"];\nconst plantilla = "Era un día de lluvia cuando :persona: llegó a :lugar:. Nada más entrar, :suceso:. :testigo: lo vio todo y no se sorprendió.";\n\nconst elegir = (lista, n) => lista[n % lista.length];\n\nconst testigo = prompt("Testigo: ").trim() || "Lunakiri";\nconst p = Number(prompt("Número para el personaje: "));\nconst l = Number(prompt("Número para el lugar: "));\nconst s = Number(prompt("Número para el suceso: "));\n\nconst historia = plantilla\n  .replace(":persona:", elegir(personajes, p))\n  .replace(":lugar:", elegir(lugares, l))\n  .replace(":suceso:", elegir(sucesos, s))\n  .replace(":testigo:", testigo);\nconsole.log(historia);', explanation: '`%` mantiene cada número dentro de su lista; `||` da el valor por defecto y `replace` encadenado rellena la plantilla.' },
  },
};

export const REVIEW_M5 = [
  { id: 'js-r-len', concept: 'js-arrays', mode: 'text', code: 'const a = ["x", "y"];\na.push("z");\nconsole.log(a.length, a[2]);', answer: '3 z', question: '¿Qué muestra este programa?', explain: '`push` añade al final.' },
  { id: 'js-r-join', concept: 'js-recorrer', mode: 'text', code: 'console.log(["a", "b", "c"].join(""));', answer: 'abc', question: '¿Qué muestra este programa?', explain: '`join` con texto vacío los pega sin separador.' },
  { id: 'js-r-map', concept: 'js-map-filter', mode: 'text', code: 'console.log([1, 2, 3].map((n) => n + 1));', answer: '[2, 3, 4]', question: '¿Qué muestra este programa?', explain: '`map` transforma cada elemento.' },
  { id: 'js-r-find', concept: 'js-map-filter', mode: 'text', code: 'console.log([4, 7, 9].find((n) => n > 5));', answer: '7', question: '¿Qué muestra este programa?', explain: '`find` devuelve el **primero** que cumple.' },
  { id: 'js-r-red', concept: 'js-reduce', mode: 'text', code: 'console.log([5, 5, 5].reduce((a, n) => a + n, 10));', answer: '25', question: '¿Qué muestra este programa?', explain: 'Empieza en 10 y suma 15.' },
  { id: 'js-r-sort', concept: 'js-ordenar', mode: 'choice', question: '¿Cómo se ordena `nums` de menor a mayor?', options: [{ text: '`nums.sort((a, b) => a - b)`', correct: true }, { text: '`nums.sort()`' }, { text: '`nums.reverse()`' }], explain: 'Sin función, sort compara como textos.' },
  { id: 'js-r-copia', concept: 'js-ordenar', mode: 'choice', question: '¿Cómo se copia un array `a`?', options: [{ text: '`const b = [...a];`', correct: true }, { text: '`const b = a;`' }, { text: '`const b = a.length;`' }], explain: '`b = a` hace que las dos variables apunten al mismo array.' },
];
