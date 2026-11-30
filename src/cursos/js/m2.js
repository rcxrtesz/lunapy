// JavaScript · Módulo 2 · Textos y tipos.
// MDN «Handling text — strings in JavaScript» y «Useful string methods»; javascript.info
// «Type conversions» y «Comparisons». Requisito: módulo 1.

export const CONCEPTS_M2 = {
  'js-textos': { name: 'Textos: comillas, unir y caracteres', short: 'Textos' },
  'js-plantillas': { name: 'Plantillas de texto con ${}', short: 'Plantillas' },
  'js-metodos-texto': { name: 'Métodos de texto', short: 'Métodos de texto' },
  'js-conversion': { name: 'Tipos y conversiones', short: 'Conversiones' },
  'js-comparar': { name: 'Comparaciones y ===', short: 'Comparar' },
};

// ===================================================================== 2.1
const L_TEXTOS = {
  id: 'js-textos', moduleId: 'js-m2', code: '2.1', title: 'Textos y plantillas', minutes: 25, bonusXp: 20,
  teaser: 'Casi todo lo que ve una persona en una app es texto: nombres, mensajes, avisos. Hoy aprenderás a crearlos, unirlos y montarlos con plantillas.',
  celebration: 'Ya sabes crear textos con cualquier tipo de comillas, unirlos, leer sus caracteres y montar frases con plantillas.',
  objectives: ['Escribir textos con comillas simples, dobles e invertidas', 'Unir textos con +', 'Montar frases con plantillas `${}`', 'Saber la longitud de un texto y leer un carácter'],
  prerequisites: ['Módulo 1'],
  steps: [
    {
      id: 'comillas', title: 'Tres tipos de comillas', concepts: ['js-textos'],
      blocks: [
        { type: 'p', text: 'Un texto (en inglés, *string*, «cadena») se escribe entre comillas **dobles** `"…"`, **simples** `\'…\'` o **invertidas** `` `…` ``. Las dos primeras son equivalentes; las invertidas tienen superpoderes que verás enseguida.' },
        { type: 'code', run: true, code: 'console.log("Comillas dobles");\nconsole.log(\'Comillas simples\');\nconsole.log(\'Ella dijo: "¡Hola!"\');\nconsole.log("It\'s JavaScript");\nconsole.log("Una línea\\nOtra línea");' },
        { type: 'p', text: 'Para poner comillas dentro de un texto, usa el **otro** tipo por fuera… o «escápalas» con una barra: `"Dijo \\"hola\\""`. La barra también sirve para caracteres especiales: `\\n` es un salto de línea.' },
        {
          type: 'check', id: 'js-q-comillas', concept: 'js-textos', mode: 'choice',
          question: '¿Cuál de estas líneas da error?',
          options: [
            { text: '`console.log("Dijo "adiós" y se fue");`', correct: true },
            { text: '`console.log(\'Dijo "adiós" y se fue\');`', why: 'Las comillas de fuera son simples: las dobles de dentro son parte del texto.' },
            { text: '`console.log("Dijo \\"adiós\\" y se fue");`', why: 'Las comillas de dentro están escapadas con `\\`: es correcto.' },
          ],
        },
      ],
    },
    {
      id: 'unir', title: 'Unir textos', concepts: ['js-textos'],
      blocks: [
        { type: 'p', text: 'Con `+` se **unen** (concatenan) textos. Si uno de los dos lados es un número, se convierte en texto. Ojo a los **espacios**: no se ponen solos.' },
        { type: 'trace', code: 'const nombre = "Luna";\nconst saludo = "Hola, " + nombre + "!";\nconsole.log(saludo);\nconsole.log("Tienes " + 3 + " mensajes");\nconsole.log("Total: " + 2 + 3);' },
        { type: 'callout', tone: 'warn', title: '"Total: " + 2 + 3', text: 'Se evalúa de izquierda a derecha: `"Total: " + 2` ya es un texto, y al añadirle 3 se pega: `"Total: 23"`. Para sumar primero, paréntesis: `"Total: " + (2 + 3)`.' },
        {
          type: 'check', id: 'js-q-mas', concept: 'js-textos', mode: 'text',
          question: '¿Qué mostrará?', code: 'console.log(1 + 2 + "3");', answer: '33',
          explain: 'De izquierda a derecha: 1 + 2 = 3 (números), y 3 + "3" = "33" (texto).',
        },
      ],
    },
    {
      id: 'plantillas', title: 'Plantillas de texto', concepts: ['js-plantillas'],
      blocks: [
        { type: 'p', text: 'Con comillas **invertidas** creas una **plantilla**: dentro, `${…}` se sustituye por el valor de lo que pongas, sea una variable o una operación. Es la forma más cómoda (y la más usada hoy) de montar frases.' },
        { type: 'code', run: true, code: 'const nombre = "Kuromi";\nconst lazos = 3;\nconsole.log(`${nombre} tiene ${lazos} lazos`);\nconsole.log(`El doble serían ${lazos * 2}`);\nconsole.log(`Las plantillas\npueden tener varias líneas`);' },
        { type: 'callout', tone: 'tip', title: 'Si vienes de Python', text: 'Es lo mismo que una f-string: `f"{nombre} tiene {lazos}"` en Python se escribe `` `${nombre} tiene ${lazos}` `` en JavaScript.' },
        {
          type: 'check', id: 'js-q-plantilla', concept: 'js-plantillas', mode: 'text',
          question: '¿Qué mostrará?', code: 'const a = 4;\nconsole.log(`${a} + ${a} = ${a + a}`);', answer: '4 + 4 = 8',
          explain: 'Cada `${…}` se sustituye por su valor: `a`, `a` y `a + a`.',
        },
        {
          type: 'check', id: 'js-q-plantilla2', concept: 'js-plantillas', mode: 'choice',
          question: 'Escribes `console.log("Hola, ${nombre}")` y sale literalmente `Hola, ${nombre}`. ¿Por qué?',
          options: [
            { text: 'Porque las plantillas necesitan comillas invertidas', correct: true },
            { text: 'Porque `nombre` no está declarada', why: 'Si no estuviera declarada, con comillas invertidas daría un error. Aquí ni siquiera se intenta sustituir.' },
            { text: 'Porque falta un `+`', why: 'Con plantillas no hace falta `+`; el problema son las comillas.' },
          ],
        },
      ],
    },
    {
      id: 'caracteres', title: 'Longitud y caracteres', concepts: ['js-textos'],
      blocks: [
        { type: 'p', text: '`texto.length` dice cuántos caracteres tiene. Cada carácter tiene una **posición** (índice) que empieza en **0**: `texto[0]` es el primero y `texto.at(-1)`, el último.' },
        { type: 'code', run: true, code: 'const palabra = "Moonix";\nconsole.log(palabra.length);\nconsole.log(palabra[0], palabra[1]);\nconsole.log(palabra[palabra.length - 1]);\nconsole.log(palabra.at(-1));\nconsole.log(palabra[20]);' },
        { type: 'p', text: 'Si pides una posición que no existe, no hay error: sale `undefined` («sin definir»).' },
        {
          type: 'check', id: 'js-q-indice', concept: 'js-textos', mode: 'text',
          question: '¿Qué mostrará?', code: 'const s = "gato";\nconsole.log(s.length, s[1]);', answer: '4 a',
          explain: 'Cuatro caracteres; la posición 1 es el **segundo** (la primera es la 0).',
        },
      ],
    },
    { id: 'a1', activity: 'js-txt-predict' },
    { id: 'a2', activity: 'js-txt-complete' },
    { id: 'a3', activity: 'js-txt-fix' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Textos entre `"…"`, `\'…\'` o `` `…` ``; para comillas dentro, usa el otro tipo o `\\"`.',
    '`+` une textos, y de izquierda a derecha: `"a" + 1 + 2` es `"a12"`.',
    'Plantillas: `` `Hola, ${nombre}` `` con comillas invertidas.',
    '`texto.length`, `texto[0]` (el primero) y `texto.at(-1)` (el último).',
  ],
};

// ===================================================================== 2.2
const L_METODOS = {
  id: 'js-metodos-texto', moduleId: 'js-m2', code: '2.2', title: 'Métodos de texto', minutes: 25, bonusXp: 25,
  teaser: 'Pasar a mayúsculas, quitar espacios, buscar una palabra, recortar un trozo… Los textos traen sus propias herramientas: los métodos.',
  celebration: 'Ya sabes transformar, buscar y recortar textos con los métodos más útiles.',
  objectives: ['Llamar a un método con texto.método()', 'Cambiar mayúsculas y quitar espacios', 'Buscar dentro de un texto', 'Recortar y reemplazar'],
  prerequisites: ['Lección 2.1'],
  steps: [
    {
      id: 'transformar', title: 'Transformar', concepts: ['js-metodos-texto'],
      blocks: [
        { type: 'p', text: 'Un **método** es una función que va pegada a un valor: se escribe `valor.método(…)`. Los métodos de texto **no cambian** el texto original (los textos no se pueden modificar): devuelven uno nuevo.' },
        { type: 'code', run: true, code: 'const original = "  Hola, Mundo  ";\nconsole.log(original.toUpperCase());\nconsole.log(original.toLowerCase());\nconsole.log(original.trim());\nconsole.log(`[${original}]`);' },
        { type: 'p', text: '`trim()` quita los espacios del principio y del final. Es imprescindible con lo que escribe una persona: `" ana "` y `"ana"` no son el mismo texto.' },
        {
          type: 'check', id: 'js-q-inmutable', concept: 'js-metodos-texto', mode: 'text',
          question: '¿Qué mostrará?', code: 'let s = "luna";\ns.toUpperCase();\nconsole.log(s);', answer: 'luna',
          explain: '`toUpperCase()` devuelve un texto nuevo, pero no se ha guardado. Haría falta `s = s.toUpperCase();`.',
        },
      ],
    },
    {
      id: 'buscar', title: 'Buscar', concepts: ['js-metodos-texto'],
      blocks: [
        { type: 'p', text: '`includes(x)` dice si un texto contiene a otro (`true` o `false`); `startsWith` y `endsWith`, si empieza o acaba por él; `indexOf(x)` da la **posición** donde aparece por primera vez, o `-1` si no está.' },
        { type: 'code', run: true, code: 'const email = "ada@moonix.es";\nconsole.log(email.includes("@"));\nconsole.log(email.endsWith(".es"));\nconsole.log(email.indexOf("@"));\nconsole.log(email.indexOf("#"));\nconsole.log("Hola".includes("hola"));' },
        { type: 'callout', tone: 'warn', title: 'Distinguen mayúsculas', text: '`"Hola".includes("hola")` es `false`. Para buscar sin importar mayúsculas, pasa los dos textos a minúsculas antes de comparar.' },
        {
          type: 'check', id: 'js-q-indexof', concept: 'js-metodos-texto', mode: 'text',
          question: '¿Qué mostrará?', code: 'console.log("banana".indexOf("n"));', answer: '2',
          explain: 'b (0), a (1), **n (2)**: indexOf da la primera aparición.',
        },
      ],
    },
    {
      id: 'recortar', title: 'Recortar, reemplazar y repetir', concepts: ['js-metodos-texto'],
      blocks: [
        { type: 'p', text: '`slice(inicio, fin)` recorta desde `inicio` hasta **antes de** `fin`; sin `fin`, hasta el final; con números negativos, cuenta desde el final. `replace` cambia la primera aparición y `replaceAll`, todas.' },
        { type: 'trace', code: 'const frase = "Aprendo JavaScript";\nconsole.log(frase.slice(0, 7));\nconsole.log(frase.slice(8));\nconsole.log(frase.slice(-6));\nconsole.log("a-b-c".replace("-", "+"));\nconsole.log("a-b-c".replaceAll("-", "+"));\nconsole.log("ja".repeat(3));\nconsole.log("7".padStart(3, "0"));' },
        { type: 'p', text: 'Los métodos se pueden **encadenar**: cada uno trabaja sobre el resultado del anterior.' },
        { type: 'code', run: true, code: 'const entrada = "   KUROMI  ";\nconst limpia = entrada.trim().toLowerCase();\nconsole.log(limpia);\nconsole.log(limpia[0].toUpperCase() + limpia.slice(1));' },
        {
          type: 'check', id: 'js-q-slice', concept: 'js-metodos-texto', mode: 'text',
          question: '¿Qué mostrará?', code: 'console.log("Moonix".slice(1, 4));', answer: 'oon',
          explain: 'Desde la posición 1 hasta **antes** de la 4: o, o, n.',
        },
      ],
    },
    { id: 'a1', activity: 'js-met-predict' },
    { id: 'a2', activity: 'js-met-complete' },
    { id: 'a3', activity: 'js-met-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Los métodos devuelven un texto **nuevo**: guárdalo si lo necesitas.',
    '`toUpperCase()`, `toLowerCase()`, `trim()`.',
    '`includes`, `startsWith`, `endsWith`, `indexOf` (−1 si no está).',
    '`slice(inicio, fin)` sin incluir `fin`; `replace`/`replaceAll`; `repeat`; `padStart`.',
    'Se encadenan: `texto.trim().toLowerCase()`.',
  ],
};

// ===================================================================== 2.3
const L_CONVERSIONES = {
  id: 'js-conversiones', moduleId: 'js-m2', code: '2.3', title: 'Tipos, conversiones y comparaciones', minutes: 25, bonusXp: 25,
  teaser: 'En JavaScript, "42" y 42 se parecen mucho pero no son lo mismo. Hoy aprenderás a saber qué tipo tiene cada valor, a convertirlo y a compararlo sin sorpresas.',
  celebration: 'Ya sabes distinguir tipos, convertir entre ellos y comparar con === como se hace profesionalmente.',
  objectives: ['Conocer los tipos básicos y usar typeof', 'Convertir con Number, String y parseInt', 'Comparar con <, >, === y !==', 'Evitar las trampas de =='],
  prerequisites: ['Lección 2.2'],
  steps: [
    {
      id: 'tipos', title: 'Los tipos básicos', concepts: ['js-conversion'],
      blocks: [
        { type: 'p', text: 'Cada valor tiene un **tipo**. Los básicos son: `number` (números), `string` (textos), `boolean` (`true` o `false`), `undefined` (algo que aún no tiene valor) y `null` (vacío a propósito). `typeof` te dice el tipo de un valor.' },
        { type: 'code', run: true, code: 'console.log(typeof 42);\nconsole.log(typeof "42");\nconsole.log(typeof true);\nlet sinValor;\nconsole.log(sinValor, typeof sinValor);' },
        {
          type: 'check', id: 'js-q-typeof', concept: 'js-conversion', mode: 'text',
          question: '¿Qué mostrará?', code: 'console.log(typeof "false");', answer: 'string',
          explain: 'Va entre comillas: es un texto, aunque ponga false.',
        },
      ],
    },
    {
      id: 'convertir', title: 'Convertir', concepts: ['js-conversion'],
      blocks: [
        { type: 'p', text: '`Number(x)` convierte en número (o da `NaN` si no puede); `String(x)`, en texto. `parseInt` y `parseFloat` leen el número **del principio** de un texto y descartan lo que sobra.' },
        { type: 'code', run: true, code: 'console.log(Number("3.5") + 1);\nconsole.log(Number("12 kg"));\nconsole.log(parseInt("12 kg"));\nconsole.log(parseFloat("1.75 m"));\nconsole.log(Number(""), Number("  7  "));\nconsole.log(String(99) + 1);' },
        { type: 'callout', tone: 'warn', title: 'Conversiones automáticas', text: 'JavaScript convierte por su cuenta en muchas operaciones: `"6" * 2` da 12, pero `"6" + 2` da `"62"`. No te fíes: convierte tú, siempre, lo que llegue de `prompt()`.' },
        {
          type: 'check', id: 'js-q-parse', concept: 'js-conversion', mode: 'text',
          question: '¿Qué mostrará?', code: 'console.log(parseInt("25 años") + 5);', answer: '30',
          explain: '`parseInt` lee el 25 del principio y descarta « años».',
        },
      ],
    },
    {
      id: 'comparar', title: 'Comparar', concepts: ['js-comparar'],
      blocks: [
        { type: 'p', text: 'Las comparaciones dan un **booleano**: `<`, `>`, `<=`, `>=`, `===` (igual) y `!==` (distinto). Los textos se comparan **alfabéticamente**, carácter a carácter (y las mayúsculas van antes que las minúsculas).' },
        { type: 'code', run: true, code: 'console.log(5 > 3, 5 <= 3);\nconsole.log(7 === 7, 7 !== 7);\nconsole.log("ana" < "luis");\nconsole.log("Zoe" < "ana");\nconsole.log("10" < "9");' },
        { type: 'p', text: 'Fíjate en la última: como **textos**, `"10"` va antes que `"9"` (se compara el `"1"` con el `"9"`). Por eso los números que llegan como texto hay que convertirlos antes de comparar.' },
        {
          type: 'check', id: 'js-q-alfa', concept: 'js-comparar', mode: 'text',
          question: '¿Qué mostrará?', code: 'console.log("abeja" < "abaco");', answer: 'false',
          explain: 'Se compara letra a letra: a = a, b = b, y en la tercera «e» va **después** de «a».',
        },
      ],
    },
    {
      id: 'triple', title: '=== frente a ==', concepts: ['js-comparar', 'js-conversion'],
      blocks: [
        { type: 'p', text: 'JavaScript tiene dos igualdades. `===` (**estricta**) es `true` solo si el tipo y el valor coinciden. `==` convierte los tipos antes de comparar, y eso produce resultados extraños.' },
        { type: 'code', run: true, code: 'console.log("42" === 42);\nconsole.log("42" == 42);\nconsole.log(0 == "");\nconsole.log(null == undefined);\nconsole.log(NaN === NaN);' },
        { type: 'callout', tone: 'tip', title: 'La norma', text: 'Usa **siempre** `===` y `!==`. Si necesitas comparar un texto con un número, convierte tú primero: `Number(respuesta) === 42`. (Y para saber si algo es NaN: `Number.isNaN(x)`, porque NaN no es igual ni a sí mismo.)' },
        {
          type: 'classify', id: 'js-q-igualdad', concept: 'js-comparar', labels: ['true', 'false'],
          okText: 'Dominas la igualdad estricta.', failText: 'Recuerda: === exige el mismo tipo y el mismo valor.',
          question: '¿Qué da cada comparación?',
          items: [
            { text: '3 === 3', valid: true, why: 'Mismo tipo y valor.' },
            { text: '"3" === 3', valid: false, why: 'Texto y número: tipos distintos.' },
            { text: '"3" == 3', valid: true, why: '`==` convierte el texto en número antes de comparar.' },
            { text: '"a" !== "A"', valid: true, why: 'Mayúscula y minúscula son caracteres distintos.' },
            { text: 'Number("3") === 3', valid: true, why: 'Tras convertir, los dos son el número 3.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'js-conv-predict' },
    { id: 'a2', activity: 'js-conv-fix' },
    { id: 'a3', activity: 'js-conv-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Tipos básicos: number, string, boolean, undefined y null; `typeof x` dice el tipo.',
    '`Number()`, `String()`, `parseInt()`, `parseFloat()`.',
    'Comparar da `true` o `false`; los textos se comparan alfabéticamente.',
    'Usa siempre `===` y `!==`, y convierte tú antes de comparar.',
  ],
};

export const LESSONS_M2 = [L_TEXTOS, L_METODOS, L_CONVERSIONES];

export const ACTIVITIES_M2 = {
  // ---------- 2.1
  'js-txt-predict': {
    id: 'js-txt-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'Textos',
    title: 'Los lazos de Kuromi', difficulty: 1, xp: 10, concepts: ['js-plantillas', 'js-textos'],
    prompt: '**¿Qué mostrará** este programa?',
    code: 'const nombre = "Kuromi";\nconst n = 3;\nconsole.log(`${nombre} tiene ${n + 1} lazos`);\nconsole.log("${nombre}");\nconsole.log(nombre.length, nombre[0]);',
    expectedOutput: 'Kuromi tiene 4 lazos\n${nombre}\n6 K',
    options: [
      { text: '`Kuromi tiene 4 lazos`, `${nombre}` y `6 K`', correct: true },
      { text: '`Kuromi tiene 4 lazos`, `Kuromi` y `6 K`', concept: 'js-plantillas', why: 'Con comillas **dobles** no hay plantilla: `${nombre}` se muestra tal cual.' },
      { text: '`Kuromi tiene 31 lazos`, `${nombre}` y `6 K`', concept: 'js-plantillas', why: 'Dentro de `${…}` se calcula la operación: `n + 1` es 4 (los dos son números).' },
      { text: '`Kuromi tiene 4 lazos`, `${nombre}` y `6 u`', concept: 'js-textos', why: 'Las posiciones empiezan en 0: `nombre[0]` es la K.' },
    ],
    explain: ['La plantilla sustituye `${nombre}` y calcula `${n + 1}`.', 'Con comillas dobles, `${…}` es texto normal.', '"Kuromi" tiene 6 caracteres; el de la posición 0 es K.'],
  },
  'js-txt-complete': {
    id: 'js-txt-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: 'Textos',
    title: 'El tique de la cafetería', difficulty: 1, xp: 15, concepts: ['js-plantillas'],
    statement: 'Completa la plantilla para que muestre **exactamente** la línea del tique. El total tiene que **calcularse** con las variables.',
    expected: '3 x café = 4.5 €',
    starter: 'const producto = "café";\nconst precio = 1.5;\nconst cantidad = 3;\nconsole.log(`${___} x ${producto} = ${___} €`);',
    spec: {
      blanks: true,
      cases: [{ label: 'Salida esperada', out_lines: ['3 x café = 4.5 €'] }],
      must: [{ re: '\\$\\{\\s*(precio\\s*\\*\\s*cantidad|cantidad\\s*\\*\\s*precio)\\s*\\}', msg: 'El total tiene que calcularse dentro de la plantilla con `precio` y `cantidad`, no escribirse a mano.', title: 'Funciona por casualidad', category: 'logica' }],
    },
    hints: [
      { level: 'Orientación', text: 'El primer hueco es cuántas unidades; el segundo, cuánto cuestan en total.' },
      { level: 'Razonamiento', text: 'Dentro de `${…}` puedes poner una variable o una operación.' },
      { level: 'Pseudocódigo', text: '${cantidad} x ${producto} = ${precio por cantidad} €', pre: true },
      { level: 'Ayuda técnica', text: '`${cantidad}` y `${precio * cantidad}`.' },
    ],
    solution: { code: 'const producto = "café";\nconst precio = 1.5;\nconst cantidad = 3;\nconsole.log(`${cantidad} x ${producto} = ${precio * cantidad} €`);', explanation: 'Las plantillas aceptan expresiones: el total se calcula en su sitio.' },
    wrongs: [{ code: 'const producto = "café";\nconst precio = 1.5;\nconst cantidad = 3;\nconsole.log(`${cantidad} x ${producto} = ${4.5} €`);', category: 'logica' }],
  },
  'js-txt-fix': {
    id: 'js-txt-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: 'Textos',
    title: 'La ficha de la película', difficulty: 2, xp: 20, concepts: ['js-textos'],
    statement: 'Este programa tiene **un error** que no le deja ejecutarse y **otro** que hace que muestre un dato mal. Corrige los dos.',
    expected: 'Título: Toy Story\nFrase: "Hasta el infinito y más allá"\nNota: 10',
    starter: 'const titulo = "Toy Story";\nconst nota = 9;\nconsole.log("Título: " + titulo);\nconsole.log("Frase: "Hasta el infinito y más allá"");\nconsole.log("Nota: " + nota + 1);',
    spec: {
      cases: [{ label: 'La ficha completa', out_lines: ['Título: Toy Story', 'Frase: "Hasta el infinito y más allá"', 'Nota: 10'] }],
      must: [{ re: 'nota\\s*\\+\\s*1|1\\s*\\+\\s*nota', msg: 'La nota tiene que calcularse a partir de `nota` (sumándole 1), no escribirse a mano.', title: 'Funciona por casualidad', category: 'logica' }],
      misconceptions: [{ out_contains: 'Nota: 91', title: 'Se ha pegado en lugar de sumar', msg: '`"Nota: " + nota` ya es un texto, y al añadirle 1 se pega: "91". Pon la suma entre paréntesis o usa una plantilla.' }],
    },
    hints: [
      { level: 'Orientación', text: 'Ejecuta: el primer error está en la frase con comillas. Cuando funcione, mira la nota.' },
      { level: 'Razonamiento', text: 'Si un texto lleva comillas dobles dentro, el de fuera no puede usar las mismas. Y `+` va de izquierda a derecha.' },
      { level: 'Pseudocódigo', text: 'frase con comillas simples por fuera\nnota: sumar 1 antes de unir', pre: true },
      { level: 'Ayuda técnica', text: '`console.log(\'Frase: "Hasta el infinito y más allá"\');` y `console.log("Nota: " + (nota + 1));`' },
    ],
    solution: { code: 'const titulo = "Toy Story";\nconst nota = 9;\nconsole.log("Título: " + titulo);\nconsole.log(\'Frase: "Hasta el infinito y más allá"\');\nconsole.log(`Nota: ${nota + 1}`);', explanation: 'Comillas simples por fuera para poder usar dobles dentro; la suma se hace antes de unirla al texto.' },
    reference: ['const titulo = "Toy Story";\nconst nota = 9;\nconsole.log("Título: " + titulo);\nconsole.log("Frase: \\"Hasta el infinito y más allá\\"");\nconsole.log("Nota: " + (nota + 1));'],
    wrongs: [{ code: 'const titulo = "Toy Story";\nconst nota = 9;\nconsole.log("Título: " + titulo);\nconsole.log(\'Frase: "Hasta el infinito y más allá"\');\nconsole.log("Nota: " + nota + 1);', category: 'comprension' }],
  },
  // ---------- 2.2
  'js-met-predict': {
    id: 'js-met-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'Métodos de texto',
    title: 'Hola, mundo', difficulty: 1, xp: 10, concepts: ['js-metodos-texto'],
    prompt: '**¿Qué mostrará** este programa?',
    code: 'const frase = "  Hola Mundo  ";\nconst limpia = frase.trim();\nconsole.log(limpia.toUpperCase());\nconsole.log(limpia.includes("mundo"));\nconsole.log(limpia.slice(0, 4));',
    expectedOutput: 'HOLA MUNDO\nfalse\nHola',
    options: [
      { text: '`HOLA MUNDO`, `false` y `Hola`', correct: true },
      { text: '`HOLA MUNDO`, `true` y `Hola`', concept: 'js-metodos-texto', why: '`includes` distingue mayúsculas: el texto tiene «Mundo», no «mundo».' },
      { text: '`HOLA MUNDO`, `false` y `Hola `', concept: 'js-metodos-texto', why: '`slice(0, 4)` llega hasta **antes** de la posición 4: «Hola», sin el espacio.' },
      { text: '`  HOLA MUNDO  `, `false` y `  Ho`', concept: 'js-metodos-texto', why: '`limpia` es el texto ya sin los espacios de los extremos.' },
    ],
    explain: ['`trim()` quita los espacios de los extremos.', '`includes` distingue mayúsculas.', '`slice(0, 4)`: posiciones 0, 1, 2 y 3.'],
  },
  'js-met-complete': {
    id: 'js-met-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: 'Métodos de texto',
    title: 'Partir un correo', difficulty: 2, xp: 15, concepts: ['js-metodos-texto'],
    statement: 'Completa los `___` para separar el usuario y el dominio de un correo. Tiene que funcionar **con cualquier correo**, así que usa la posición de la arroba.',
    expected: 'Usuario: ada\nDominio: moonix.es',
    starter: 'const email = "ada@moonix.es";\nconst arroba = email.indexOf(___);\nconst usuario = email.slice(0, ___);\nconst dominio = email.slice(___);\nconsole.log("Usuario:", usuario);\nconsole.log("Dominio:", dominio);',
    spec: {
      blanks: true,
      cases: [{ label: 'Con ada@moonix.es', out_lines: ['Usuario: ada', 'Dominio: moonix.es'] }],
      must: [
        { re: 'slice\\(\\s*0\\s*,\\s*arroba\\s*\\)', msg: 'El usuario acaba justo antes de la arroba: usa la variable `arroba`, no un número fijo.', title: 'Funciona por casualidad', category: 'logica' },
        { re: 'slice\\(\\s*arroba\\s*\\+\\s*1\\s*\\)', msg: 'El dominio empieza justo **después** de la arroba: `arroba + 1`.', title: 'Funciona por casualidad', category: 'logica' },
      ],
      misconceptions: [{ out_lines: ['Usuario: ada', 'Dominio: @moonix.es'], title: 'Sobra la arroba', msg: '`slice(arroba)` empieza **en** la arroba. El dominio empieza una posición después.' }],
    },
    hints: [
      { level: 'Orientación', text: 'Primero busca dónde está la `@`; después recorta antes y después de ella.' },
      { level: 'Razonamiento', text: '`slice(a, b)` no incluye la posición `b`; `slice(a)` sí incluye la `a`.' },
      { level: 'Pseudocódigo', text: 'arroba ← posición de "@"\nusuario ← de 0 a arroba\ndominio ← desde arroba + 1', pre: true },
      { level: 'Ayuda técnica', text: '`indexOf("@")`, `slice(0, arroba)` y `slice(arroba + 1)`.' },
    ],
    solution: { code: 'const email = "ada@moonix.es";\nconst arroba = email.indexOf("@");\nconst usuario = email.slice(0, arroba);\nconst dominio = email.slice(arroba + 1);\nconsole.log("Usuario:", usuario);\nconsole.log("Dominio:", dominio);', explanation: 'La posición de la arroba separa las dos partes; el dominio empieza en la siguiente.' },
    wrongs: [
      { code: 'const email = "ada@moonix.es";\nconst arroba = email.indexOf("@");\nconst usuario = email.slice(0, arroba);\nconst dominio = email.slice(arroba);\nconsole.log("Usuario:", usuario);\nconsole.log("Dominio:", dominio);', category: 'comprension' },
      { code: 'const email = "ada@moonix.es";\nconst arroba = email.indexOf("@");\nconst usuario = email.slice(0, 3);\nconst dominio = email.slice(4);\nconsole.log("Usuario:", usuario);\nconsole.log("Dominio:", dominio);', category: 'logica' },
    ],
  },
  'js-met-build': {
    id: 'js-met-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'Métodos de texto',
    title: 'El limpiador de nombres', difficulty: 2, xp: 25, concepts: ['js-metodos-texto', 'js-plantillas'],
    statement: 'Pide un nombre con `prompt()`. La gente lo escribe de cualquier manera (`"  aDA "`), así que límpialo: sin espacios en los extremos, la **primera letra en mayúscula** y el resto en minúscula. Muestra:\n\n`Nombre: Ada (3 letras)`',
    expected: 'Nombre: Ada (3 letras)   (si se escribe "  aDA ")',
    starter: '',
    spec: {
      cases: [
        { label: 'Con espacios y mezclado', stdin: ['  aDA '], out_lines: ['Nombre: Ada (3 letras)'] },
        { label: 'Todo en mayúsculas', stdin: ['LUNA'], out_lines: ['Nombre: Luna (4 letras)'] },
        { label: 'Todo en minúsculas', stdin: ['kuromi'], out_lines: ['Nombre: Kuromi (6 letras)'] },
      ],
      misconceptions: [
        { out_contains: 'ADA', title: 'Solo la primera en mayúscula', msg: 'Toda la palabra ha quedado en mayúsculas: pasa a mayúscula solo el primer carácter y el resto a minúscula.' },
        { out_lines: ['Nombre: Ada (6 letras)'], title: 'Cuentas los espacios', msg: 'La longitud debe ser la del nombre **limpio** (después de `trim()`).' },
      ],
      logic_msg: 'Pasos: `trim()`, después primer carácter en mayúscula + resto (`slice(1)`) en minúscula, y `length` del nombre limpio.',
    },
    hints: [
      { level: 'Orientación', text: 'Tres pasos: limpiar espacios, arreglar mayúsculas, mostrar con la longitud.' },
      { level: 'Razonamiento', text: 'El nombre arreglado son dos trozos unidos: el primer carácter (en mayúscula) y todos los demás (en minúscula).' },
      { level: 'Pseudocódigo', text: 'limpio ← prompt sin espacios\nbonito ← mayúscula(limpio[0]) + minúscula(limpio desde 1)\nmostrar "Nombre: bonito (longitud letras)"', pre: true },
      { level: 'Ayuda técnica', text: '`limpio[0].toUpperCase() + limpio.slice(1).toLowerCase()` y `${bonito.length}`.' },
    ],
    solution: { code: 'const limpio = prompt("Nombre: ").trim();\nconst bonito = limpio[0].toUpperCase() + limpio.slice(1).toLowerCase();\nconsole.log(`Nombre: ${bonito} (${bonito.length} letras)`);', explanation: 'Primero `trim()`; después se unen el primer carácter en mayúscula y el resto en minúscula.' },
  },
  // ---------- 2.3
  'js-conv-predict': {
    id: 'js-conv-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'Tipos',
    title: 'Cuarenta y dos', difficulty: 1, xp: 10, concepts: ['js-conversion', 'js-comparar'],
    prompt: '**¿Qué mostrará** este programa?',
    code: 'console.log(typeof "42");\nconsole.log("42" == 42);\nconsole.log("42" === 42);\nconsole.log(Number("42abc"));',
    expectedOutput: 'string\ntrue\nfalse\nNaN',
    options: [
      { text: '`string`, `true`, `false` y `NaN`', correct: true },
      { text: '`number`, `true`, `false` y `NaN`', concept: 'js-conversion', why: 'Entre comillas, "42" es un texto: `string`.' },
      { text: '`string`, `false`, `false` y `NaN`', concept: 'js-comparar', why: '`==` convierte el texto en número antes de comparar, así que da `true`.' },
      { text: '`string`, `true`, `false` y `42`', concept: 'js-conversion', why: '`Number` necesita que **todo** el texto sea un número; `parseInt` sí leería el 42.' },
    ],
    explain: ['`typeof "42"` es string.', '`==` convierte y compara 42 con 42: true.', '`===` no convierte: texto y número son distintos.', '`Number("42abc")` no puede convertir: NaN.'],
  },
  'js-conv-fix': {
    id: 'js-conv-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: 'Tipos',
    title: 'La pregunta de mates', difficulty: 2, xp: 20, concepts: ['js-comparar', 'js-conversion'],
    statement: 'Este programa pregunta cuánto es 6 × 7, pero **siempre** dice `false`, aunque respondas 42. Encuentra por qué y corrígelo **sin usar `==`**.',
    expected: '¿Correcto? true   (si respondes 42)',
    starter: 'const respuesta = prompt("¿Cuánto es 6 × 7? ");\nconsole.log("¿Correcto?", respuesta === 42);',
    spec: {
      cases: [
        { label: 'Responde 42', stdin: ['42'], out_lines: ['¿Correcto? true'] },
        { label: 'Responde 41', stdin: ['41'], out_lines: ['¿Correcto? false'] },
        { label: 'Responde « 42 » con espacios', stdin: [' 42 '], out_lines: ['¿Correcto? true'] },
      ],
      must: [{ re: '^(?![\\s\\S]*[^=!<>]==(?!=))', msg: 'Funciona, pero con `==`, que convierte por su cuenta y da sorpresas. Convierte tú la respuesta con `Number()` y compara con `===`.', title: 'Evita ==', category: 'comprension' }],
      logic_msg: '`prompt()` devuelve texto, y un texto nunca es `===` a un número. Convierte la respuesta antes de comparar.',
    },
    hints: [
      { level: 'Orientación', text: '¿De qué tipo es lo que devuelve `prompt()`? ¿Y 42?' },
      { level: 'Razonamiento', text: '`===` compara tipo y valor: un texto y un número siempre son distintos.' },
      { level: 'Pseudocódigo', text: 'comparar número(respuesta) === 42', pre: true },
      { level: 'Ayuda técnica', text: '`Number(respuesta) === 42`' },
    ],
    solution: { code: 'const respuesta = prompt("¿Cuánto es 6 × 7? ");\nconsole.log("¿Correcto?", Number(respuesta) === 42);', explanation: 'Se convierte el texto a número y se compara de forma estricta.' },
    wrongs: [{ code: 'const respuesta = prompt("¿Cuánto es 6 × 7? ");\nconsole.log("¿Correcto?", respuesta == 42);', category: 'comprension' }],
  },
  'js-conv-build': {
    id: 'js-conv-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'Tipos',
    title: 'El comparador', difficulty: 2, xp: 25, concepts: ['js-comparar', 'js-conversion'],
    statement: 'Pide **dos números** con `prompt()` y muestra tres líneas:\n\n```\n¿Iguales? false\n¿El primero es mayor? true\nSuma: 15\n```',
    expected: '¿Iguales? false\n¿El primero es mayor? true\nSuma: 15   (con 9 y 6)',
    starter: '',
    spec: {
      cases: [
        { label: '9 y 6', stdin: ['9', '6'], out_lines: ['¿Iguales? false', '¿El primero es mayor? true', 'Suma: 15'] },
        { label: '10 y 9 (¡cuidado!)', stdin: ['10', '9'], out_lines: ['¿Iguales? false', '¿El primero es mayor? true', 'Suma: 19'] },
        { label: '4 y 4', stdin: ['4', '4'], out_lines: ['¿Iguales? true', '¿El primero es mayor? false', 'Suma: 8'] },
      ],
      misconceptions: [
        { out_contains: 'Suma: 96', title: 'Has pegado los textos', msg: '"9" + "6" da "96": convierte los dos datos con `Number()`.' },
        { out_lines: ['¿Iguales? false', '¿El primero es mayor? false', 'Suma: 19'], title: 'Comparas textos', msg: 'Como textos, "10" < "9" (se compara "1" con "9"). Convierte antes de comparar.' },
      ],
      logic_msg: 'Convierte los dos datos con `Number()`, compara con `===` y `>` y suma.',
    },
    hints: [
      { level: 'Orientación', text: 'Pide, convierte, y muestra dos comparaciones y una suma.' },
      { level: 'Razonamiento', text: 'Si no conviertes, "10" > "9" es false (orden alfabético) y "9" + "6" es "96".' },
      { level: 'Pseudocódigo', text: 'a, b ← número(prompt)\nmostrar a === b\nmostrar a > b\nmostrar a + b', pre: true },
      { level: 'Ayuda técnica', text: '`console.log("¿Iguales?", a === b);`' },
    ],
    solution: { code: 'const a = Number(prompt("Primer número: "));\nconst b = Number(prompt("Segundo número: "));\nconsole.log("¿Iguales?", a === b);\nconsole.log("¿El primero es mayor?", a > b);\nconsole.log("Suma:", a + b);', explanation: 'Con los datos ya convertidos, las comparaciones son numéricas y `+` suma.' },
    wrongs: [{ code: 'const a = prompt("Primer número: ");\nconst b = prompt("Segundo número: ");\nconsole.log("¿Iguales?", a === b);\nconsole.log("¿El primero es mayor?", a > b);\nconsole.log("Suma:", a + b);', category: 'comprension' }],
  },
  // ---------- Reto del módulo
  'js-reto-usuario': {
    id: 'js-reto-usuario', type: 'code', variant: 'build', kindLabel: 'Reto del módulo', topic: 'Textos',
    title: 'El generador de usuarios', difficulty: 3, xp: 50, concepts: ['js-metodos-texto', 'js-plantillas', 'js-textos'],
    unlock: { any: ['js-txt-fix', 'js-met-complete', 'js-met-build', 'js-conv-build'], count: 2, text: 'Supera al menos 2 actividades del módulo 2' },
    statement: 'La escuela crea un usuario para cada alumna. Pide con `prompt()` el **nombre**, el **apellido** y el **año de nacimiento** (pueden venir con espacios y mayúsculas). El usuario son:\n\n- las 3 primeras letras del nombre,\n- las 3 primeras del apellido,\n- las 2 últimas cifras del año,\n\ntodo en **minúsculas**. Muestra:\n\n```\nUsuario: adalov15\nCorreo: adalov15@moonix.es\n```',
    expected: 'Usuario: adalov15\nCorreo: adalov15@moonix.es   (Ada, Lovelace, 1815)',
    starter: '',
    spec: {
      cases: [
        { label: 'Ada Lovelace, 1815', stdin: ['Ada', 'Lovelace', '1815'], out_lines: ['Usuario: adalov15', 'Correo: adalov15@moonix.es'] },
        { label: 'Con espacios y mayúsculas', stdin: ['  GRACE ', 'Hopper ', ' 1906'], out_lines: ['Usuario: grahop06', 'Correo: grahop06@moonix.es'] },
        { label: 'Alan Turing, 1912', stdin: ['Alan', 'Turing', '1912'], out_lines: ['Usuario: alatur12', 'Correo: alatur12@moonix.es'] },
        { label: 'Nombre corto', stdin: ['Li', 'Wei', '2001'], out_lines: ['Usuario: liwei01', 'Correo: liwei01@moonix.es'] },
      ],
      misconceptions: [{ out_contains: 'Usuario: AdaLov', title: 'Faltan las minúsculas', msg: 'Todo el usuario va en minúsculas: `toLowerCase()`.' }],
      logic_msg: 'Limpia cada dato con `trim()`, pasa a minúsculas y recorta con `slice(0, 3)`; las dos últimas cifras del año son `slice(-2)`.',
    },
    hints: [
      { level: 'Orientación', text: 'Tres datos, tres trozos: recórtalos por separado y únelos.' },
      { level: 'Razonamiento', text: 'Primero limpia (`trim`) y pasa a minúsculas; si no, los espacios cuentan como letras. Si el nombre tiene menos de 3 letras, `slice` da las que haya.' },
      { level: 'Pseudocódigo', text: 'nombre, apellido, año ← prompt limpio y en minúsculas\nusuario ← nombre[0..3] + apellido[0..3] + últimas 2 de año\nmostrar usuario y correo', pre: true },
      { level: 'Ayuda técnica', text: '`año.slice(-2)` da las dos últimas cifras; `` `Correo: ${usuario}@moonix.es` ``.' },
    ],
    solution: { code: 'const nombre = prompt("Nombre: ").trim().toLowerCase();\nconst apellido = prompt("Apellido: ").trim().toLowerCase();\nconst anio = prompt("Año de nacimiento: ").trim();\nconst usuario = nombre.slice(0, 3) + apellido.slice(0, 3) + anio.slice(-2);\nconsole.log(`Usuario: ${usuario}`);\nconsole.log(`Correo: ${usuario}@moonix.es`);', explanation: 'Limpiar, pasar a minúsculas, recortar cada parte y unirlas; el correo es una plantilla con el usuario.' },
  },
};

export const REVIEW_M2 = [
  { id: 'js-r-plantilla', concept: 'js-plantillas', mode: 'text', code: 'const n = 2;\nconsole.log(`n vale ${n * 5}`);', answer: 'n vale 10', question: '¿Qué muestra este programa?', explain: 'Dentro de `${…}` se calcula la expresión.' },
  { id: 'js-r-izq', concept: 'js-textos', mode: 'text', code: 'console.log("Total: " + 2 + 3);', answer: 'Total: 23', question: '¿Qué muestra este programa?', explain: 'De izquierda a derecha: el texto se pega con 2 y luego con 3.' },
  { id: 'js-r-length', concept: 'js-textos', mode: 'text', code: 'console.log("hola".length);', answer: '4', question: '¿Qué muestra este programa?', explain: '`length` cuenta los caracteres.' },
  { id: 'js-r-slice', concept: 'js-metodos-texto', mode: 'text', code: 'console.log("JavaScript".slice(4));', answer: 'Script', question: '¿Qué muestra este programa?', explain: 'Desde la posición 4 hasta el final.' },
  { id: 'js-r-trim', concept: 'js-metodos-texto', mode: 'choice', question: '¿Qué método quita los espacios de los extremos de un texto?', options: [{ text: '`trim()`', correct: true }, { text: '`slice()`' }, { text: '`replace()`' }], explain: '`"  ana ".trim()` da `"ana"`.' },
  { id: 'js-r-triple', concept: 'js-comparar', mode: 'text', code: 'console.log("7" === 7, Number("7") === 7);', answer: 'false true', question: '¿Qué muestra este programa?', explain: '`===` exige el mismo tipo; tras convertir, sí coinciden.' },
  { id: 'js-r-typeof', concept: 'js-conversion', mode: 'text', code: 'console.log(typeof 3.5);', answer: 'number', question: '¿Qué muestra este programa?', explain: 'Enteros y decimales son `number`.' },
];
