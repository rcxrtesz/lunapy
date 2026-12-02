// JavaScript · Módulo 6 · Objetos y JSON.
// MDN «JavaScript object basics» y «Working with JSON»; javascript.info «Objects», «Object
// methods, this», «Object.keys, values, entries» y «Destructuring assignment».

export const CONCEPTS_M6 = {
  'js-objetos': { name: 'Objetos y propiedades', short: 'Objetos' },
  'js-this': { name: 'Métodos y this', short: 'Métodos' },
  'js-recorrer-obj': { name: 'Recorrer objetos', short: 'Recorrer objetos' },
  'js-desestructurar': { name: 'Listas de objetos, desestructuración y ...', short: 'Desestructurar' },
  'js-json': { name: 'JSON', short: 'JSON' },
};

// ===================================================================== 6.1
const L_OBJETOS = {
  id: 'js-objetos', moduleId: 'js-m6', code: '6.1', title: 'Objetos, propiedades y métodos', minutes: 30, bonusXp: 25,
  teaser: 'Una alumna tiene nombre, edad y notas; un producto, nombre, precio y stock. Para guardar juntos los datos de una misma cosa, JavaScript tiene los objetos.',
  celebration: 'Ya sabes crear objetos, leer y cambiar sus propiedades, darles métodos y recorrerlos.',
  objectives: ['Crear objetos con propiedades', 'Leer y cambiar propiedades con punto y con corchetes', 'Escribir métodos que usan this', 'Recorrer un objeto con Object.keys y Object.entries'],
  prerequisites: ['Módulo 5'],
  steps: [
    {
      id: 'crear', title: 'Crear y leer', concepts: ['js-objetos'],
      blocks: [
        { type: 'p', text: 'Un **objeto** agrupa datos con nombre: pares `clave: valor` entre llaves. Cada par es una **propiedad**. Se leen con un punto (`gata.nombre`) o con corchetes y un texto (`gata["nombre"]`).' },
        { type: 'code', run: true, code: 'const gata = {\n  nombre: "Luna",\n  edad: 3,\n  juguetes: ["ovillo", "ratón"],\n};\nconsole.log(gata);\nconsole.log(gata.nombre, gata["edad"]);\nconsole.log(gata.juguetes[1]);\nconsole.log(gata.peso);' },
        { type: 'p', text: 'Los valores pueden ser de cualquier tipo, también arrays u otros objetos. Si pides una propiedad que no existe, sale `undefined`.' },
        { type: 'callout', tone: 'tip', title: 'Si vienes de Python', text: 'Un objeto se parece a un diccionario, pero las claves se escriben sin comillas y se suele leer con punto: `gata.nombre` en lugar de `gata["nombre"]`.' },
        {
          type: 'check', id: 'js-q-obj', concept: 'js-objetos', mode: 'text',
          question: '¿Qué mostrará?', code: 'const libro = { titulo: "Momo", paginas: 280 };\nconsole.log(libro.titulo, libro.paginas / 2);', answer: 'Momo 140',
          explain: 'Cada propiedad se lee con el punto y se usa como cualquier valor.',
        },
      ],
    },
    {
      id: 'cambiar', title: 'Cambiar, añadir y borrar', concepts: ['js-objetos'],
      blocks: [
        { type: 'p', text: 'Las propiedades se cambian y se **añaden** simplemente asignándolas; `delete` las borra, e `in` dice si existen. Los **corchetes** sirven cuando el nombre de la propiedad está en una variable.' },
        { type: 'trace', code: 'const producto = { nombre: "Café", precio: 1.5 };\nproducto.precio = 1.8;\nproducto.stock = 20;\ndelete producto.nombre;\nconst campo = "stock";\nconsole.log(producto[campo], "precio" in producto);\nconsole.log(producto);' },
        {
          type: 'check', id: 'js-q-corchetes', concept: 'js-objetos', mode: 'choice',
          question: 'La variable `campo` vale `"edad"`. ¿Cómo lees esa propiedad de `persona`?',
          options: [
            { text: '`persona[campo]`', correct: true },
            { text: '`persona.campo`', why: 'Eso busca una propiedad que se llame literalmente «campo».' },
            { text: '`persona["campo"]`', why: 'Con comillas, también busca la propiedad «campo», no el valor de la variable.' },
          ],
        },
      ],
    },
    {
      id: 'metodos', title: 'Métodos y this', concepts: ['js-this'],
      blocks: [
        { type: 'p', text: 'Si una propiedad es una función, se llama **método**. Dentro de un método, `this` es el propio objeto: así el método puede leer y cambiar sus propiedades.' },
        { type: 'trace', code: 'const contador = {\n  valor: 0,\n  sumar(n) {\n    this.valor += n;\n  },\n  mostrar() {\n    return `Llevas ${this.valor}`;\n  },\n};\ncontador.sumar(5);\ncontador.sumar(2);\nconsole.log(contador.mostrar());' },
        { type: 'p', text: 'Llevas todo el curso usando métodos: `texto.toUpperCase()`, `lista.push(x)`, `Math.round(x)`… Los textos, los arrays y `Math` son objetos con métodos.' },
        {
          type: 'check', id: 'js-q-this', concept: 'js-this', mode: 'text',
          question: '¿Qué mostrará?', code: 'const coche = {\n  marca: "Seat",\n  km: 100,\n  viajar(d) {\n    this.km += d;\n  },\n};\ncoche.viajar(50);\nconsole.log(coche.marca, coche.km);', answer: 'Seat 150',
          explain: '`this.km` es la propiedad `km` del propio coche.',
        },
      ],
    },
    {
      id: 'recorrer', title: 'Recorrer un objeto', concepts: ['js-recorrer-obj'],
      blocks: [
        { type: 'p', text: '`Object.keys(obj)` da un array con las claves, `Object.values(obj)` con los valores y `Object.entries(obj)` con pares `[clave, valor]`. Con ellos puedes recorrer un objeto con `for…of`.' },
        { type: 'code', run: true, code: 'const notas = { mates: 8, lengua: 6.5, ciencias: 9 };\nconsole.log(Object.keys(notas));\nconsole.log(Object.values(notas));\nfor (const [asignatura, nota] of Object.entries(notas)) {\n  console.log(`${asignatura}: ${nota}`);\n}' },
        { type: 'p', text: 'Un objeto es perfecto para **contar** cosas: la clave es lo que cuentas y el valor, cuántas veces ha aparecido.' },
        { type: 'trace', code: 'const votos = ["sí", "no", "sí", "sí"];\nconst cuenta = {};\nfor (const v of votos) {\n  cuenta[v] = (cuenta[v] ?? 0) + 1;\n}\nconsole.log(cuenta);' },
        {
          type: 'check', id: 'js-q-entries', concept: 'js-recorrer-obj', mode: 'text',
          question: '¿Qué mostrará?', code: 'const o = { a: 1, b: 2, c: 3 };\nconsole.log(Object.values(o).reduce((s, v) => s + v, 0));', answer: '6',
          explain: '`Object.values` da [1, 2, 3], y reduce los suma.',
        },
      ],
    },
    { id: 'a1', activity: 'js-obj-predict' },
    { id: 'a2', activity: 'js-obj-complete' },
    { id: 'a3', activity: 'js-obj-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`{ clave: valor }`; se lee con `obj.clave` o `obj[variable]`.',
    'Asignar añade o cambia; `delete` borra; `"clave" in obj` comprueba.',
    'Un método es una función dentro del objeto; `this` es el propio objeto.',
    '`Object.keys`, `Object.values` y `Object.entries` para recorrerlo.',
  ],
};

// ===================================================================== 6.2
const L_LISTAS = {
  id: 'js-listas-objetos', moduleId: 'js-m6', code: '6.2', title: 'Listas de objetos, desestructuración y ...', minutes: 30, bonusXp: 30,
  teaser: 'Casi todos los datos reales son listas de objetos: alumnas, productos, mensajes. Hoy combinarás todo lo que sabes de arrays y objetos.',
  celebration: 'Ya sabes trabajar con listas de objetos, sacar sus datos con desestructuración y copiar objetos sin sorpresas.',
  objectives: ['Filtrar, transformar y ordenar listas de objetos', 'Sacar propiedades con desestructuración', 'Copiar y combinar objetos con ...', 'Leer con seguridad con ?.'],
  prerequisites: ['Lección 6.1'],
  steps: [
    {
      id: 'listas', title: 'Arrays de objetos', concepts: ['js-desestructurar'],
      blocks: [
        { type: 'p', text: 'Con una lista de objetos, `map`, `filter`, `find`, `sort` y `reduce` reciben **un objeto** en cada vuelta: usa sus propiedades.' },
        { type: 'code', run: true, code: 'const alumnas = [\n  { nombre: "Ada", nota: 9 },\n  { nombre: "Grace", nota: 4 },\n  { nombre: "Hedy", nota: 7.5 },\n];\nconsole.log(alumnas.map((a) => a.nombre));\nconsole.log(alumnas.filter((a) => a.nota >= 5).length);\nconsole.log(alumnas.find((a) => a.nombre === "Hedy"));\nconst media = alumnas.reduce((s, a) => s + a.nota, 0) / alumnas.length;\nconsole.log(media.toFixed(2));\nconst ranking = [...alumnas].sort((a, b) => b.nota - a.nota);\nconsole.log(ranking.map((a) => `${a.nombre} (${a.nota})`).join(", "));' },
        {
          type: 'check', id: 'js-q-lobj', concept: 'js-desestructurar', mode: 'text',
          question: '¿Qué mostrará?', code: 'const p = [{ n: "a", v: 3 }, { n: "b", v: 8 }];\nconsole.log(p.filter((x) => x.v > 5).map((x) => x.n));', answer: "['b']",
          explain: 'Solo el segundo cumple v > 5, y de él nos quedamos con `n`.',
        },
      ],
    },
    {
      id: 'desestructurar', title: 'Desestructuración', concepts: ['js-desestructurar'],
      blocks: [
        { type: 'p', text: 'La **desestructuración** saca propiedades de un objeto (o elementos de un array) a variables en una sola línea. Muy útil en los parámetros de las funciones y en los bucles.' },
        { type: 'trace', code: 'const peli = { titulo: "Coco", anio: 2017, nota: 8.4 };\nconst { titulo, anio } = peli;\nconsole.log(titulo, anio);\nconst [primero, segundo] = ["oro", "plata", "bronce"];\nconsole.log(primero, segundo);\nconst ficha = ({ titulo, nota }) => `${titulo}: ${nota}`;\nconsole.log(ficha(peli));' },
        { type: 'code', run: true, code: 'const precios = { pan: 1.2, leche: 0.9 };\nfor (const [producto, precio] of Object.entries(precios)) {\n  console.log(producto, precio);\n}' },
        {
          type: 'check', id: 'js-q-destr', concept: 'js-desestructurar', mode: 'text',
          question: '¿Qué mostrará?', code: 'const { x, z } = { x: 1, y: 2, z: 3 };\nconsole.log(x + z);', answer: '4',
          explain: 'Se sacan `x` (1) y `z` (3); `y` se ignora.',
        },
      ],
    },
    {
      id: 'copiar', title: 'Copiar y combinar con ...', concepts: ['js-desestructurar', 'js-objetos'],
      blocks: [
        { type: 'p', text: 'Igual que con los arrays, `const b = a` **no** copia un objeto: las dos variables son el mismo. `{ ...a }` crea una copia, y puedes cambiar o añadir propiedades a la vez.' },
        { type: 'trace', code: 'const original = { nombre: "Luna", nivel: 1 };\nconst mismo = original;\nmismo.nivel = 2;\nconst mejorada = { ...original, nivel: 3, vidas: 5 };\nconsole.log(original);\nconsole.log(mejorada);' },
        { type: 'more', summary: 'Leer con seguridad: ?.', items: ['`usuaria.direccion.ciudad` da error si `direccion` no existe (no se puede leer de undefined).', '`usuaria.direccion?.ciudad` da `undefined` en ese caso, sin error.', 'Combinado con `??`: `usuaria.direccion?.ciudad ?? "Desconocida"`.'] },
        {
          type: 'check', id: 'js-q-spread', concept: 'js-desestructurar', mode: 'text',
          question: '¿Qué mostrará?', code: 'const a = { v: 1 };\nconst b = { ...a };\nb.v = 2;\nconsole.log(a.v, b.v);', answer: '1 2',
          explain: '`{ ...a }` es otro objeto: cambiarlo no afecta al original.',
        },
      ],
    },
    { id: 'a1', activity: 'js-lobj-predict' },
    { id: 'a2', activity: 'js-lobj-complete' },
    { id: 'a3', activity: 'js-lobj-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Con listas de objetos, los métodos de array reciben un objeto por vuelta.',
    '`const { a, b } = obj;` y `const [x, y] = lista;`.',
    '`{ ...obj, cambio: 1 }` copia y modifica; `b = a` no copia.',
    '`obj?.prop` lee sin error si obj no existe.',
  ],
};

// ===================================================================== 6.3
const L_JSON = {
  id: 'js-json', moduleId: 'js-m6', code: '6.3', title: 'JSON', minutes: 20, bonusXp: 20,
  teaser: 'Cuando una app guarda datos o se los pide a un servidor, viajan como texto en un formato que ya casi conoces: JSON.',
  celebration: 'Ya sabes convertir datos a JSON y leerlos de vuelta, y reconocer un JSON mal escrito.',
  objectives: ['Saber qué es JSON y para qué se usa', 'Convertir datos a texto con JSON.stringify', 'Leer un texto JSON con JSON.parse', 'Reconocer las reglas de JSON'],
  prerequisites: ['Lección 6.2'],
  steps: [
    {
      id: 'que-es', title: 'Datos que viajan como texto', concepts: ['js-json'],
      blocks: [
        { type: 'p', text: '**JSON** (*JavaScript Object Notation*) es un formato de **texto** para guardar e intercambiar datos, con la misma forma que los objetos y arrays de JavaScript. Lo usan casi todas las APIs de internet, y Moonix lo usa para guardar tu progreso.' },
        { type: 'p', text: '`JSON.stringify(valor)` convierte datos en texto JSON; `JSON.parse(texto)` hace lo contrario.' },
        { type: 'trace', code: 'const gata = { nombre: "Luna", edad: 3, juguetes: ["ovillo"] };\nconst texto = JSON.stringify(gata);\nconsole.log(texto);\nconsole.log(typeof texto);\nconst otra = JSON.parse(texto);\nconsole.log(otra.juguetes[0]);' },
        { type: 'code', run: true, title: 'Con sangría, para leerlo mejor', code: 'const pedido = { id: 7, productos: [{ nombre: "té", cantidad: 2 }], pagado: true };\nconsole.log(JSON.stringify(pedido, null, 2));' },
        {
          type: 'check', id: 'js-q-json', concept: 'js-json', mode: 'text',
          question: '¿Qué mostrará?', code: 'console.log(JSON.stringify({ a: 1, b: [true, null] }));', answer: '{"a":1,"b":[true,null]}',
          explain: 'En JSON las claves van entre comillas dobles y no hay espacios de más.',
        },
      ],
    },
    {
      id: 'reglas', title: 'Las reglas de JSON', concepts: ['js-json'],
      blocks: [
        { type: 'p', text: 'JSON es más estricto que JavaScript: las **claves** y los **textos** van siempre entre comillas **dobles**; no admite comas al final, comentarios, funciones ni `undefined`. Si el texto no cumple las reglas, `JSON.parse` da un error.' },
        { type: 'code', run: true, title: 'Ejecuta y lee el error', code: 'const texto = "{nombre: \'Ada\'}";\nconst dato = JSON.parse(texto);\nconsole.log(dato.nombre);' },
        {
          type: 'classify', id: 'js-q-jsonvalido', concept: 'js-json', labels: ['JSON válido', 'No es JSON válido'],
          okText: 'Lees JSON como una profesional.', failText: 'Recuerda: comillas dobles en claves y textos, y sin comas sobrantes.',
          question: '¿Es JSON válido?',
          items: [
            { text: '{"nombre": "Ada", "edad": 36}', valid: true, why: 'Claves y textos con comillas dobles.' },
            { text: "{'nombre': 'Ada'}", valid: false, why: 'JSON no admite comillas simples.' },
            { text: '{nombre: "Ada"}', valid: false, why: 'Las claves también llevan comillas dobles.' },
            { text: '[1, 2, 3,]', valid: false, why: 'No se permite una coma después del último elemento.' },
            { text: '[{"ok": true}, {"ok": false}]', valid: true, why: 'Un array de objetos, con booleanos sin comillas.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'js-json-predict' },
    { id: 'a2', activity: 'js-json-fix' },
    { id: 'a3', activity: 'js-json-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'JSON es texto con forma de objetos y arrays.',
    '`JSON.stringify(datos)` → texto; `JSON.parse(texto)` → datos.',
    'Comillas dobles en claves y textos; sin comas finales, comentarios ni funciones.',
  ],
};

export const LESSONS_M6 = [L_OBJETOS, L_LISTAS, L_JSON];

export const ACTIVITIES_M6 = {
  // ---------- 6.1
  'js-obj-predict': {
    id: 'js-obj-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'Objetos',
    title: 'La ficha de Luna', difficulty: 1, xp: 10, concepts: ['js-objetos'],
    prompt: '**¿Qué mostrará** este programa?',
    code: 'const gata = { nombre: "Luna", edad: 3 };\ngata.edad++;\ngata.color = "negro";\nconst clave = "nombre";\nconsole.log(gata[clave], gata.edad);\nconsole.log(gata.peso);\nconsole.log(Object.keys(gata).length);',
    expectedOutput: 'Luna 4\nundefined\n3',
    options: [
      { text: '`Luna 4`, `undefined` y `3`', correct: true },
      { text: '`undefined 4`, `undefined` y `3`', concept: 'js-objetos', why: 'Con corchetes se usa el **valor** de `clave`: `gata["nombre"]`.' },
      { text: '`Luna 4`, un error', concept: 'js-objetos', why: 'Leer una propiedad que no existe no da error: da undefined.' },
      { text: '`Luna 4`, `undefined` y `2`', concept: 'js-objetos', why: '`gata.color = "negro"` **añade** una propiedad: ya son tres.' },
    ],
    explain: ['`gata[clave]` es `gata["nombre"]`: Luna; la edad sube a 4.', '`peso` no existe: undefined.', 'Claves: nombre, edad y color.'],
  },
  'js-obj-complete': {
    id: 'js-obj-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: 'Objetos',
    title: 'La hucha', difficulty: 2, xp: 15, concepts: ['js-this'],
    statement: 'Completa los métodos de `cuenta` usando `this`, para que ingresar sume al saldo y `resumen` devuelva el titular y el saldo.',
    expected: 'Ada: 150 €',
    starter: 'const cuenta = {\n  titular: "Ada",\n  saldo: 100,\n  ingresar(cantidad) {\n    ___ += cantidad;\n  },\n  resumen() {\n    return `${___}: ${this.saldo} €`;\n  },\n};\ncuenta.ingresar(50);\nconsole.log(cuenta.resumen());',
    spec: {
      blanks: true,
      cases: [{ label: 'Ingresar 50', out_lines: ['Ada: 150 €'] }],
      must: [
        { re: 'this\\.saldo\\s*\\+=', msg: 'Para cambiar el saldo de la cuenta dentro de un método, usa `this.saldo`.', title: 'Usa this', category: 'comprension' },
        { re: '\\$\\{\\s*this\\.titular\\s*\\}', msg: 'El titular se lee con `this.titular`, no escrito a mano.', title: 'Funciona por casualidad', category: 'logica' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Los dos huecos se refieren a propiedades del propio objeto.' },
      { level: 'Razonamiento', text: 'Dentro de un método, el objeto se llama `this`.' },
      { level: 'Pseudocódigo', text: 'saldo de este objeto += cantidad\ntitular de este objeto', pre: true },
      { level: 'Ayuda técnica', text: '`this.saldo` y `this.titular`.' },
    ],
    solution: { code: 'const cuenta = {\n  titular: "Ada",\n  saldo: 100,\n  ingresar(cantidad) {\n    this.saldo += cantidad;\n  },\n  resumen() {\n    return `${this.titular}: ${this.saldo} €`;\n  },\n};\ncuenta.ingresar(50);\nconsole.log(cuenta.resumen());', explanation: '`this` permite al método leer y cambiar las propiedades de su objeto.' },
    wrongs: [{ code: 'const cuenta = {\n  titular: "Ada",\n  saldo: 100,\n  ingresar(cantidad) {\n    this.saldo += cantidad;\n  },\n  resumen() {\n    return `${"Ada"}: ${this.saldo} €`;\n  },\n};\ncuenta.ingresar(50);\nconsole.log(cuenta.resumen());', category: 'logica' }],
  },
  'js-obj-build': {
    id: 'js-obj-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'Objetos',
    title: 'Cuenta las letras', difficulty: 2, xp: 25, concepts: ['js-recorrer-obj', 'js-objetos'],
    statement: 'Pide una palabra o frase con `prompt()` y cuenta cuántas veces aparece cada letra (en minúsculas, **sin contar los espacios**). Usa un objeto como contador y muestra cada letra en el orden en que aparece por primera vez:\n\n```\nb: 1\na: 3\nn: 2\n```',
    expected: 'b: 1\na: 3\nn: 2   (con "banana")',
    starter: '',
    spec: {
      cases: [
        { label: '"banana"', stdin: ['banana'], out_lines: ['b: 1', 'a: 3', 'n: 2'] },
        { label: '"Ana" (mayúsculas)', stdin: ['Ana'], out_lines: ['a: 2', 'n: 1'] },
        { label: '"la la" (con espacio)', stdin: ['la la'], out_lines: ['l: 2', 'a: 2'] },
      ],
      misconceptions: [
        { out_contains: ' : ', title: 'Los espacios no cuentan', msg: 'Sáltate los espacios (`if (letra === " ") continue;`).' },
        { out_contains: 'NaN', title: 'El contador empieza en nada', msg: 'La primera vez, `cuenta[letra]` es undefined, y undefined + 1 da NaN. Usa `(cuenta[letra] ?? 0) + 1`.' },
      ],
      logic_msg: 'Recorre las letras en minúscula; suma 1 en `cuenta[letra]`; después recorre `Object.entries(cuenta)`.',
    },
    hints: [
      { level: 'Orientación', text: 'Un objeto vacío, un bucle que suma, y otro bucle que muestra.' },
      { level: 'Razonamiento', text: 'La clave del objeto es la letra; el valor, cuántas veces ha salido. La primera vez no existe: empieza en 0.' },
      { level: 'Pseudocódigo', text: 'cuenta ← {}\npara cada letra de la frase en minúsculas:\n  si es espacio, saltar\n  cuenta[letra] ← (cuenta[letra] o 0) + 1\npara cada [letra, n] de cuenta: mostrar "letra: n"', pre: true },
      { level: 'Ayuda técnica', text: '`for (const [letra, n] of Object.entries(cuenta)) console.log(`${letra}: ${n}`);`' },
    ],
    solution: { code: 'const frase = prompt("Frase: ").toLowerCase();\nconst cuenta = {};\nfor (const letra of frase) {\n  if (letra === " ") continue;\n  cuenta[letra] = (cuenta[letra] ?? 0) + 1;\n}\nfor (const [letra, n] of Object.entries(cuenta)) {\n  console.log(`${letra}: ${n}`);\n}', explanation: 'El objeto hace de contador: cada letra es una clave que va sumando.' },
  },
  // ---------- 6.2
  'js-lobj-predict': {
    id: 'js-lobj-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'Objetos',
    title: 'La clase de programación', difficulty: 2, xp: 10, concepts: ['js-desestructurar'],
    prompt: '**¿Qué mostrará** este programa?',
    code: 'const alumnas = [\n  { nombre: "Ada", nota: 9 },\n  { nombre: "Grace", nota: 6 },\n  { nombre: "Hedy", nota: 8 },\n];\nconst destacadas = alumnas.filter((a) => a.nota >= 7).map((a) => a.nombre);\nconsole.log(destacadas);\nconst { nombre, nota } = alumnas[1];\nconsole.log(nombre, nota);\nconst copia = { ...alumnas[0], nota: 10 };\nconsole.log(alumnas[0].nota, copia.nota);',
    expectedOutput: "['Ada', 'Hedy']\nGrace 6\n9 10",
    options: [
      { text: "`['Ada', 'Hedy']`, `Grace 6` y `9 10`", correct: true },
      { text: "`['Ada', 'Hedy']`, `Ada 9` y `9 10`", concept: 'js-desestructurar', why: '`alumnas[1]` es la **segunda**: Grace.' },
      { text: "`['Ada', 'Hedy']`, `Grace 6` y `10 10`", concept: 'js-desestructurar', why: '`{ ...alumnas[0] }` es una copia: cambiar su nota no afecta a Ada.' },
      { text: "`[{ nombre: 'Ada', nota: 9 }, { nombre: 'Hedy', nota: 8 }]`, `Grace 6` y `9 10`", concept: 'js-map-filter', why: 'Después de `filter`, `map` se queda solo con los nombres.' },
    ],
    explain: ['filter deja a Ada y Hedy; map saca sus nombres.', 'Se desestructura la segunda alumna.', 'La copia tiene nota 10; Ada sigue con 9.'],
  },
  'js-lobj-complete': {
    id: 'js-lobj-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: 'Objetos',
    title: 'La carta de bebidas', difficulty: 2, xp: 15, concepts: ['js-desestructurar', 'js-ordenar'],
    statement: 'Completa los `___` para mostrar la carta **ordenada por precio**, de más barato a más caro, sin cambiar el array original. En el bucle, saca `nombre` y `precio` con desestructuración.',
    expected: 'Café: 1.5 €\nZumo: 2.2 €\nTé: 3 €',
    starter: 'const bebidas = [\n  { nombre: "Té", precio: 3 },\n  { nombre: "Café", precio: 1.5 },\n  { nombre: "Zumo", precio: 2.2 },\n];\nconst ordenadas = [...bebidas].sort(___);\nfor (const { ___, ___ } of ordenadas) {\n  console.log(`${nombre}: ${precio} €`);\n}',
    spec: {
      blanks: true,
      cases: [{ label: 'La carta', out_lines: ['Café: 1.5 €', 'Zumo: 2.2 €', 'Té: 3 €'] }],
      misconceptions: [{ out_lines: ['Té: 3 €', 'Zumo: 2.2 €', 'Café: 1.5 €'], title: 'Al revés', msg: 'De más barato a más caro: `a.precio - b.precio`.' }],
    },
    hints: [
      { level: 'Orientación', text: 'El primer hueco es la función de comparación; los otros dos, los nombres de las propiedades.' },
      { level: 'Razonamiento', text: 'La función recibe dos bebidas `a` y `b`: compara sus precios.' },
      { level: 'Pseudocódigo', text: 'comparar (a, b) → a.precio - b.precio\nsacar nombre y precio de cada bebida', pre: true },
      { level: 'Ayuda técnica', text: '`(a, b) => a.precio - b.precio` y `{ nombre, precio }`.' },
    ],
    solution: { code: 'const bebidas = [\n  { nombre: "Té", precio: 3 },\n  { nombre: "Café", precio: 1.5 },\n  { nombre: "Zumo", precio: 2.2 },\n];\nconst ordenadas = [...bebidas].sort((a, b) => a.precio - b.precio);\nfor (const { nombre, precio } of ordenadas) {\n  console.log(`${nombre}: ${precio} €`);\n}', explanation: 'Se ordena una copia por la propiedad precio y se desestructura cada bebida.' },
    wrongs: [{ code: 'const bebidas = [\n  { nombre: "Té", precio: 3 },\n  { nombre: "Café", precio: 1.5 },\n  { nombre: "Zumo", precio: 2.2 },\n];\nconst ordenadas = [...bebidas].sort((a, b) => b.precio - a.precio);\nfor (const { nombre, precio } of ordenadas) {\n  console.log(`${nombre}: ${precio} €`);\n}', category: 'comprension' }],
  },
  'js-lobj-build': {
    id: 'js-lobj-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'Objetos',
    title: 'El boletín de notas', difficulty: 3, xp: 25, concepts: ['js-desestructurar', 'js-reduce'],
    statement: 'Escribe `estadisticas(alumnas)`, que recibe un array de objetos `{ nombre, nota }` y **devuelve un objeto** con:\n\n- `media`: la media de las notas, redondeada a 2 decimales (como número);\n- `mejor`: el nombre de quien tiene la nota más alta;\n- `aprobadas`: cuántas tienen 5 o más.',
    expected: 'estadisticas([...]) → { media: 7, mejor: "Ada", aprobadas: 2 }',
    starter: 'function estadisticas(alumnas) {\n  \n}',
    spec: {
      cases: [
        { label: 'Ada 9, Grace 4, Hedy 8', call: 'const r = estadisticas([{ nombre: "Ada", nota: 9 }, { nombre: "Grace", nota: 4 }, { nombre: "Hedy", nota: 8 }]);\nconsole.log(r.media, r.mejor, r.aprobadas);', out_lines: ['7 Ada 2'] },
        { label: 'Lía 5.5, Eva 7.25', call: 'const r = estadisticas([{ nombre: "Lía", nota: 5.5 }, { nombre: "Eva", nota: 7.25 }]);\nconsole.log(r.media, r.mejor, r.aprobadas);', out_lines: ['6.38 Eva 2'] },
        { label: 'Una sola alumna suspensa', call: 'const r = estadisticas([{ nombre: "Sol", nota: 3 }]);\nconsole.log(r.media, r.mejor, r.aprobadas);', out_lines: ['3 Sol 0'] },
      ],
      misconceptions: [{ out_contains: 'Cannot read', title: 'Devuelve un objeto', msg: 'La función tiene que devolver un objeto: `return { media, mejor, aprobadas };`.' }],
      logic_msg: 'media: reduce de las notas entre la longitud, con `Number(x.toFixed(2))`; mejor: ordena una copia o recorre buscando la nota más alta; aprobadas: `filter(...).length`.',
    },
    hints: [
      { level: 'Orientación', text: 'Calcula los tres valores por separado y devuélvelos juntos en un objeto.' },
      { level: 'Razonamiento', text: '`toFixed` da un texto: para que la media sea un número, `Number(media.toFixed(2))`. Para la mejor, puedes ordenar una **copia** por nota descendente y quedarte con la primera.' },
      { level: 'Pseudocódigo', text: 'media ← suma de notas / cuántas (2 decimales)\nmejor ← nombre de la de nota más alta\naprobadas ← cuántas con nota >= 5\ndevolver { media, mejor, aprobadas }', pre: true },
      { level: 'Ayuda técnica', text: '`const mejor = [...alumnas].sort((a, b) => b.nota - a.nota)[0].nombre;`' },
    ],
    solution: { code: 'function estadisticas(alumnas) {\n  const suma = alumnas.reduce((s, a) => s + a.nota, 0);\n  const media = Number((suma / alumnas.length).toFixed(2));\n  const mejor = [...alumnas].sort((a, b) => b.nota - a.nota)[0].nombre;\n  const aprobadas = alumnas.filter((a) => a.nota >= 5).length;\n  return { media, mejor, aprobadas };\n}', explanation: 'Tres cálculos con métodos de array y un objeto abreviado `{ media, mejor, aprobadas }` (clave y variable con el mismo nombre).' },
  },
  // ---------- 6.3
  'js-json-predict': {
    id: 'js-json-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'JSON',
    title: 'Ida y vuelta', difficulty: 1, xp: 10, concepts: ['js-json'],
    prompt: '**¿Qué mostrará** este programa?',
    code: 'const datos = { nombre: "Luna", edad: 3, juguetes: ["ovillo"] };\nconst texto = JSON.stringify(datos);\nconsole.log(texto);\nconsole.log(typeof texto, texto.length > 10);\nconst vuelta = JSON.parse(texto);\nconsole.log(vuelta.juguetes[0]);',
    expectedOutput: '{"nombre":"Luna","edad":3,"juguetes":["ovillo"]}\nstring true\novillo',
    options: [
      { text: '`{"nombre":"Luna","edad":3,"juguetes":["ovillo"]}`, `string true` y `ovillo`', correct: true },
      { text: "`{ nombre: 'Luna', edad: 3, juguetes: ['ovillo'] }`, `object true` y `ovillo`", concept: 'js-json', why: '`JSON.stringify` devuelve un **texto** en formato JSON, con comillas dobles.' },
      { text: '`{"nombre":"Luna","edad":"3","juguetes":["ovillo"]}`, `string true` y `ovillo`', concept: 'js-json', why: 'Los números se quedan sin comillas en JSON.' },
      { text: '`{"nombre":"Luna","edad":3,"juguetes":["ovillo"]}`, `string true` y `o`', concept: 'js-json', why: 'Tras `JSON.parse`, `juguetes` vuelve a ser un array: su posición 0 es "ovillo".' },
    ],
    explain: ['stringify da un texto JSON compacto.', 'Es un string y largo.', 'parse reconstruye el objeto.'],
  },
  'js-json-fix': {
    id: 'js-json-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: 'JSON',
    title: 'El JSON que no se deja leer', difficulty: 2, xp: 20, concepts: ['js-json'],
    statement: 'Este programa recibe los datos de una persona en un texto, pero `JSON.parse` falla. Corrige **el texto** para que sea JSON válido (no cambies las otras líneas).',
    expected: 'Ada tiene 36 años',
    starter: 'const texto = "{nombre: \'Ada\', \'edad\': 36,}";\nconst persona = JSON.parse(texto);\nconsole.log(`${persona.nombre} tiene ${persona.edad} años`);',
    spec: {
      cases: [{ label: 'Leer a Ada', out_lines: ['Ada tiene 36 años'] }],
      must: [{ re: 'JSON\\.parse\\s*\\(\\s*texto\\s*\\)', msg: 'Deja la línea de `JSON.parse(texto)`: lo que hay que arreglar es el texto.', title: 'Arregla el texto' }],
    },
    hints: [
      { level: 'Orientación', text: 'Ejecuta y lee el error: el problema está en el texto, no en `JSON.parse`.' },
      { level: 'Razonamiento', text: 'Revisa las tres reglas: comillas dobles en las claves, comillas dobles en los textos y nada de coma al final.' },
      { level: 'Pseudocódigo', text: 'texto ← \'{"nombre": "Ada", "edad": 36}\'', pre: true },
      { level: 'Ayuda técnica', text: 'Usa comillas simples por fuera para poder escribir las dobles dentro: `const texto = \'{"nombre": "Ada", "edad": 36}\';`' },
    ],
    solution: { code: 'const texto = \'{"nombre": "Ada", "edad": 36}\';\nconst persona = JSON.parse(texto);\nconsole.log(`${persona.nombre} tiene ${persona.edad} años`);', explanation: 'En JSON, claves y textos con comillas dobles y sin coma final.' },
    wrongs: [{ code: 'const texto = \'{"nombre": "Ada", "edad": 36,}\';\nconst persona = JSON.parse(texto);\nconsole.log(`${persona.nombre} tiene ${persona.edad} años`);', category: 'ejecucion' }],
  },
  'js-json-build': {
    id: 'js-json-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'JSON',
    title: 'Las tareas pendientes', difficulty: 2, xp: 25, concepts: ['js-json', 'js-map-filter'],
    statement: 'Pide con `prompt()` una lista de tareas en **JSON**, como:\n\n`[{"tarea":"Estudiar","hecha":false},{"tarea":"Comprar","hecha":true}]`\n\nMuestra cuántas quedan pendientes, cada una con un guion, y al final la lista de pendientes **en JSON** (solo los nombres):\n\n```\nPendientes: 1\n- Estudiar\nJSON: ["Estudiar"]\n```',
    expected: 'Pendientes: 1\n- Estudiar\nJSON: ["Estudiar"]',
    starter: '',
    spec: {
      cases: [
        { label: 'Una pendiente', stdin: ['[{"tarea":"Estudiar","hecha":false},{"tarea":"Comprar","hecha":true}]'], out_lines: ['Pendientes: 1', '- Estudiar', 'JSON: ["Estudiar"]'] },
        { label: 'Todas pendientes', stdin: ['[{"tarea":"Leer","hecha":false},{"tarea":"Correr","hecha":false}]'], out_lines: ['Pendientes: 2', '- Leer', '- Correr', 'JSON: ["Leer","Correr"]'] },
        { label: 'Ninguna pendiente', stdin: ['[{"tarea":"Dormir","hecha":true}]'], out_lines: ['Pendientes: 0', 'JSON: []'] },
      ],
      misconceptions: [{ out_contains: "['", title: 'Eso no es JSON', msg: 'Para mostrar la lista en formato JSON, conviértela con `JSON.stringify`.' }],
      logic_msg: '`JSON.parse` el texto, `filter` las no hechas, `map` a sus nombres y `JSON.stringify` para la última línea.',
    },
    hints: [
      { level: 'Orientación', text: 'Texto JSON → array de objetos → filtrar → mostrar → volver a JSON.' },
      { level: 'Razonamiento', text: 'Una tarea está pendiente si `hecha` es false: `!t.hecha`.' },
      { level: 'Pseudocódigo', text: 'tareas ← JSON.parse(prompt)\npendientes ← nombres de las no hechas\nmostrar cuántas, cada una con "- " y JSON.stringify(pendientes)', pre: true },
      { level: 'Ayuda técnica', text: '`const pendientes = tareas.filter((t) => !t.hecha).map((t) => t.tarea);`' },
    ],
    solution: { code: 'const tareas = JSON.parse(prompt("Tareas (JSON): "));\nconst pendientes = tareas.filter((t) => !t.hecha).map((t) => t.tarea);\nconsole.log("Pendientes:", pendientes.length);\nfor (const p of pendientes) {\n  console.log(`- ${p}`);\n}\nconsole.log("JSON:", JSON.stringify(pendientes));', explanation: 'parse para leer, filter + map para elegir, stringify para escribir.' },
  },
  // ---------- Reto del módulo
  'js-reto-inventario': {
    id: 'js-reto-inventario', type: 'code', variant: 'build', kindLabel: 'Reto del módulo', topic: 'Objetos',
    title: 'El inventario de la papelería', difficulty: 3, xp: 50, concepts: ['js-json', 'js-desestructurar', 'js-objetos'],
    unlock: { any: ['js-obj-build', 'js-lobj-build', 'js-json-build', 'js-json-fix'], count: 2, text: 'Supera al menos 2 actividades del módulo 6' },
    statement: 'Pide con `prompt()` el inventario en **JSON**: un array de productos `{ "nombre", "precio", "stock" }`. Muestra este informe:\n\n```\nProductos: 4\nAgotados: Goma\nMás caro: Mochila (25 €)\nValor del almacén: 185.00 €\n```\n\n- **Agotados**: los de stock 0, separados por `", "`; si no hay, `ninguno`.\n- **Valor del almacén**: la suma de precio × stock de todos, con dos decimales.',
    expected: 'Productos: 4\nAgotados: Goma\nMás caro: Mochila (25 €)\nValor del almacén: 185.00 €',
    starter: '',
    spec: {
      cases: [
        { label: 'La papelería', stdin: ['[{"nombre":"Lápiz","precio":0.5,"stock":120},{"nombre":"Goma","precio":0.8,"stock":0},{"nombre":"Mochila","precio":25,"stock":4},{"nombre":"Cuaderno","precio":2.5,"stock":10}]'], out_lines: ['Productos: 4', 'Agotados: Goma', 'Más caro: Mochila (25 €)', 'Valor del almacén: 185.00 €'] },
        { label: 'Todo agotado', stdin: ['[{"nombre":"Té","precio":3,"stock":0},{"nombre":"Café","precio":4.5,"stock":0}]'], out_lines: ['Productos: 2', 'Agotados: Té, Café', 'Más caro: Café (4.5 €)', 'Valor del almacén: 0.00 €'] },
        { label: 'Un solo producto', stdin: ['[{"nombre":"Libro","precio":12,"stock":3}]'], out_lines: ['Productos: 1', 'Agotados: ninguno', 'Más caro: Libro (12 €)', 'Valor del almacén: 36.00 €'] },
      ],
      misconceptions: [{ out_contains: 'Agotados: \n', title: 'Cuando no hay agotados', msg: 'Si no hay ninguno, muestra `ninguno`.' }],
      logic_msg: 'Agotados: `filter` con stock 0 y `map` al nombre (o «ninguno»). Más caro: ordena una copia por precio. Valor: `reduce` sumando precio × stock y `toFixed(2)`.',
    },
    hints: [
      { level: 'Orientación', text: 'Lee el JSON y calcula cada línea del informe por separado.' },
      { level: 'Razonamiento', text: '`join` de un array vacío da un texto vacío, que es falso: `agotados.join(", ") || "ninguno"`.' },
      { level: 'Pseudocódigo', text: 'productos ← JSON.parse(prompt)\nagotados ← nombres con stock 0, o "ninguno"\ncaro ← el de precio más alto\nvalor ← suma de precio * stock\nmostrar las 4 líneas', pre: true },
      { level: 'Ayuda técnica', text: '`const valor = productos.reduce((s, { precio, stock }) => s + precio * stock, 0);`' },
    ],
    solution: { code: 'const productos = JSON.parse(prompt("Inventario (JSON): "));\nconst agotados = productos.filter((p) => p.stock === 0).map((p) => p.nombre);\nconst caro = [...productos].sort((a, b) => b.precio - a.precio)[0];\nconst valor = productos.reduce((s, { precio, stock }) => s + precio * stock, 0);\nconsole.log("Productos:", productos.length);\nconsole.log("Agotados:", agotados.join(", ") || "ninguno");\nconsole.log(`Más caro: ${caro.nombre} (${caro.precio} €)`);\nconsole.log(`Valor del almacén: ${valor.toFixed(2)} €`);', explanation: 'Cada línea sale de un método de array sobre los productos leídos del JSON.' },
  },
};

export const REVIEW_M6 = [
  { id: 'js-r-obj', concept: 'js-objetos', mode: 'text', code: 'const p = { x: 2, y: 5 };\np.x = p.x * p.y;\nconsole.log(p.x);', answer: '10', question: '¿Qué muestra este programa?', explain: 'p.x pasa a ser 2 × 5.' },
  { id: 'js-r-undefprop', concept: 'js-objetos', mode: 'text', code: 'const o = { a: 1 };\nconsole.log(o.b);', answer: 'undefined', question: '¿Qué muestra este programa?', explain: 'Una propiedad que no existe vale undefined.' },
  { id: 'js-r-this', concept: 'js-this', mode: 'choice', question: 'Dentro de un método, `this` es…', options: [{ text: 'el objeto al que pertenece el método', correct: true }, { text: 'la función' }, { text: 'el programa entero' }], explain: '`this.prop` lee las propiedades del propio objeto.' },
  { id: 'js-r-keys', concept: 'js-recorrer-obj', mode: 'text', code: 'console.log(Object.keys({ a: 1, b: 2 }));', answer: "['a', 'b']", question: '¿Qué muestra este programa?', explain: '`Object.keys` da un array con las claves.' },
  { id: 'js-r-destr', concept: 'js-desestructurar', mode: 'text', code: 'const [a, , c] = [1, 2, 3];\nconsole.log(a, c);', answer: '1 3', question: '¿Qué muestra este programa?', explain: 'El hueco entre comas se salta el segundo elemento.' },
  { id: 'js-r-json', concept: 'js-json', mode: 'text', code: 'console.log(JSON.parse("[1, 2, 3]").length);', answer: '3', question: '¿Qué muestra este programa?', explain: 'JSON.parse devuelve un array de verdad.' },
  { id: 'js-r-jsonreglas', concept: 'js-json', mode: 'choice', question: '¿Qué comillas usa JSON para las claves y los textos?', options: [{ text: 'Dobles', correct: true }, { text: 'Simples' }, { text: 'Cualquiera' }], explain: '`{"nombre": "Ada"}`.' },
];
