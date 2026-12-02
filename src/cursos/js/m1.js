// JavaScript · Módulo 1 · Primeros pasos.
// MDN «Dynamic scripting with JavaScript»: What is JavaScript? → Troubleshooting → Variables →
// Numbers and operators. Requisito: ninguno.

export const CONCEPTS_M1 = {
  'js-consola': { name: 'Mostrar resultados con console.log', short: 'console.log' },
  'js-errores': { name: 'Leer y corregir errores', short: 'Errores' },
  'js-variables': { name: 'Variables con let y const', short: 'Variables' },
  'js-tipos': { name: 'Tipos: texto, números y booleanos', short: 'Tipos' },
  'js-numeros': { name: 'Números y operadores', short: 'Números' },
};

// ===================================================================== 1.1
const L_QUE_ES = {
  id: 'js-que-es', moduleId: 'js-m1', code: '1.1', title: 'Qué es JavaScript y la consola', minutes: 20, bonusXp: 20,
  teaser: 'JavaScript es el lenguaje que da vida a las páginas web. Antes de tocar ninguna página, aprenderás a escribir programas que muestran resultados… y a leer sus errores.',
  celebration: 'Ya sabes escribir y ejecutar programas de JavaScript, comentarlos y entender qué te dice un error.',
  objectives: ['Explicar qué es JavaScript y dónde se ejecuta', 'Mostrar resultados con console.log', 'Escribir comentarios', 'Leer un error y encontrar la línea que lo provoca'],
  prerequisites: ['Ninguno'],
  steps: [
    {
      id: 'que-es', title: 'El lenguaje de la web', concepts: ['js-consola'],
      blocks: [
        { type: 'p', text: 'Una página web tiene tres capas: **HTML** dice qué es cada cosa, **CSS** cómo se ve y **JavaScript** qué **hace**: responder a un clic, validar un formulario, cargar datos nuevos sin recargar… Todos los navegadores lo entienden, y hoy también se usa en servidores (Node.js) y apps.' },
        { type: 'p', text: 'Empezaremos sin página: tus programas escriben resultados en una **consola** con `console.log(…)`. Ejecuta este programa y luego cambia los textos.' },
        { type: 'code', run: true, code: 'console.log("¡Hola, Moonix!");\nconsole.log(2 + 3);\nconsole.log("2 + 3");' },
        { type: 'p', text: 'Fíjate en las dos últimas líneas: sin comillas, `2 + 3` es una **operación** y se muestra su resultado; entre comillas es un **texto** y se muestra tal cual.' },
        {
          type: 'five', items: {
            'Qué es': 'Un lenguaje de programación que entienden todos los navegadores.',
            'Para qué sirve': 'Para que las páginas reaccionen, calculen y cambien sin recargarse.',
            'Cómo funciona': 'El navegador ejecuta las instrucciones de arriba abajo, una tras otra.',
            'Cuándo usarlo': 'Siempre que una página tenga que hacer algo, no solo mostrarse.',
            'Errores típicos': 'Confundirlo con Java (no tienen nada que ver) y olvidar comillas o paréntesis.',
          },
        },
        {
          type: 'check', id: 'js-q-log', concept: 'js-consola', mode: 'text',
          question: 'Predice: ¿qué mostrará este programa?', code: 'console.log("7 * 2");', answer: '7 * 2',
          explain: 'Entre comillas es un texto: se muestra tal cual, sin calcular.',
        },
      ],
    },
    {
      id: 'instrucciones', title: 'Instrucciones y comentarios', concepts: ['js-consola'],
      blocks: [
        { type: 'p', text: 'Un programa es una lista de **instrucciones** que se ejecutan en orden. Cada una suele ir en su línea y acabar en `;`. Recórrelo con el paso a paso y mira cómo crece la salida.' },
        { type: 'trace', code: '// Esto es un comentario: JavaScript lo ignora\nconsole.log("Primero");\nconsole.log("Segundo", 2, "y", 3);\n/* Comentario\n   de varias líneas */\nconsole.log("Último");' },
        { type: 'p', text: '`console.log` admite **varios valores** separados por comas: los muestra en una línea, separados por un espacio. Los **comentarios** (`// …` hasta el final de la línea, o `/* … */`) son notas para personas.' },
        { type: 'callout', tone: 'tip', title: 'Si vienes de Python', text: '`console.log` hace el papel de `print`, y los comentarios se escriben con `//` en lugar de `#`. El `;` final es casi siempre opcional, pero ponlo: evita sorpresas.' },
        {
          type: 'check', id: 'js-q-coment', concept: 'js-consola', mode: 'text',
          question: '¿Qué mostrará?', code: 'console.log("uno");\n// console.log("dos");\nconsole.log("tres"); // fin', answer: 'uno\ntres',
          explain: 'La segunda línea es un comentario entero, y lo que va tras `//` en la tercera, también.',
        },
      ],
    },
    {
      id: 'errores', title: 'Leer un error', concepts: ['js-errores'],
      blocks: [
        { type: 'p', text: 'Cuando JavaScript encuentra algo que no puede hacer, se **detiene** y te dice qué ha pasado y en qué línea. Lo que se había ejecutado antes sí se ve. Ejecuta:' },
        { type: 'code', run: true, title: 'Un nombre mal escrito', code: 'console.log("Antes del error");\nconsole.lg("Esto no se verá");\nconsole.log("Ni esto");' },
        { type: 'p', text: 'Hay errores que ni siquiera dejan empezar: los de **sintaxis** (el código está mal escrito, como una frase sin cerrar). En ese caso no se ejecuta **ninguna** línea:' },
        { type: 'code', run: true, title: 'Una comilla sin cerrar', code: 'console.log("Primera línea");\nconsole.log("Me falta la comilla);' },
        { type: 'callout', tone: 'tip', title: 'Método para cualquier error', text: '1) Lee el **título**: qué tipo de problema es. 2) Ve a la **línea** que indica (y mira también la anterior). 3) Arregla **una** cosa y vuelve a ejecutar.' },
        {
          type: 'check', id: 'js-q-error', concept: 'js-errores', mode: 'choice',
          question: 'Un programa tiene 5 líneas con `console.log` y un nombre mal escrito en la línea 3. ¿Qué verás?',
          options: [
            { text: 'Lo de las líneas 1 y 2, y después el error', correct: true },
            { text: 'Solo el error, sin nada más', why: 'Eso pasa con los errores de **sintaxis**. Un nombre mal escrito se descubre al llegar a esa línea.' },
            { text: 'Las 5 líneas, saltándose la 3', why: 'JavaScript no se salta errores: se detiene en la línea 3.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'js-hola-predict' },
    { id: 'a2', activity: 'js-hola-fix' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'JavaScript es el lenguaje que hace que las páginas web reaccionen.',
    '`console.log(a, b)` muestra valores en una línea, separados por espacios.',
    'Entre comillas es texto (se muestra tal cual); sin comillas, se calcula.',
    'Comentarios: `// …` y `/* … */`.',
    'Un error detiene el programa: lee el título y la línea.',
  ],
};

// ===================================================================== 1.2
const L_VARIABLES = {
  id: 'js-variables', moduleId: 'js-m1', code: '1.2', title: 'Variables con let y const', minutes: 25, bonusXp: 20,
  teaser: 'Las variables son la base de cualquier programa. En JavaScript se declaran con let o const: hoy verás cuándo usar cada una y cómo pedir datos.',
  celebration: 'Ya sabes declarar variables, elegir entre let y const, pedir datos y leer los errores más habituales.',
  objectives: ['Declarar variables con let y const', 'Modificar una variable a partir de su valor', 'Pedir datos con prompt()', 'Reconocer ReferenceError y TypeError'],
  prerequisites: ['Lección 1.1'],
  steps: [
    {
      id: 'declarar', title: 'Declarar: let y const', concepts: ['js-variables', 'js-consola'],
      blocks: [
        { type: 'p', text: 'Una **variable** es un nombre que guarda un valor. En JavaScript, antes de usarla se **declara**: `let` si su valor va a cambiar y `const` si no.' },
        { type: 'code', run: true, code: 'const nombre = "Lucía";\nlet edad = 18;\nconsole.log(nombre);\nconsole.log(nombre, "tiene", edad, "años");' },
        { type: 'callout', tone: 'tip', title: 'Si vienes de Python', text: 'Es la misma idea que `nombre = "Lucía"`, pero con `let`/`const` delante la primera vez.' },
        { type: 'more', summary: 'Cómo nombrar variables', items: ['Letras, números, `_` y `$`, sin empezar por número ni usar espacios.', 'Se distinguen mayúsculas: `edad` y `Edad` son dos variables distintas.', 'Por costumbre, varias palabras se juntan en **camelCase**: `precioFinal`, `numeroDeVidas`.', 'Hay palabras reservadas que no se pueden usar: `let`, `const`, `if`, `for`, `function`…'] },
        {
          type: 'check', id: 'js-q-valor', concept: 'js-variables', mode: 'text',
          question: 'Predice: ¿qué mostrará este programa?', code: 'const ciudad = "Sevilla";\nconsole.log(ciudad);', answer: 'Sevilla',
          explain: '`console.log(ciudad)` muestra el **valor** de la variable, no su nombre.',
        },
      ],
    },
    {
      id: 'modificar', title: 'Modificar con let', concepts: ['js-variables'],
      blocks: [
        { type: 'p', text: 'Con `let` puedes asignar un valor nuevo (sin volver a escribir `let`). Con `const`, JavaScript no te deja: es una forma de protegerte de cambios por error.' },
        { type: 'trace', code: 'let puntos = 5;\npuntos = puntos * 3;\npuntos = puntos - 1;\nconsole.log(puntos);' },
        { type: 'p', text: 'Lee `puntos = puntos * 3` de derecha a izquierda: **primero** se calcula con el valor viejo (5 × 3) y **después** se guarda el resultado.' },
        { type: 'code', run: true, title: 'Ejecuta y lee el error', code: 'const precio = 10;\nprecio = 12;\nconsole.log(precio);' },
        {
          type: 'check', id: 'js-q-const', concept: 'js-variables', mode: 'choice',
          question: 'Una variable va a contar las vueltas de un bucle. ¿Cómo la declaras?',
          options: [
            { text: 'Con `let`, porque su valor cambia', correct: true },
            { text: 'Con `const`', why: 'Si la declaras con const, al sumarle 1 saltará «Assignment to constant variable».' },
            { text: 'Sin nada: `vueltas = 0`', why: 'A veces funciona, pero crea una variable global sin querer. Declara siempre.' },
          ],
        },
      ],
    },
    {
      id: 'pedir', title: 'Pedir datos con prompt()', concepts: ['js-variables', 'js-tipos'],
      blocks: [
        { type: 'p', text: '`prompt("pregunta")` muestra una pregunta y **devuelve lo que se escribe**. Aquí la respuesta se escribe en la consola. Ejecuta y responde:' },
        { type: 'code', run: true, code: 'const nombre = prompt("¿Cómo te llamas? ");\nconsole.log("Encantada,", nombre);' },
        { type: 'callout', tone: 'warn', title: 'prompt() siempre devuelve texto', text: 'Aunque escribas `5`, lo que llega es el **texto** `"5"`. Y con texto, `+` **une** en lugar de sumar: `"5" + 3` da `"53"`. Convierte con `Number()` lo que tenga que ser un número.' },
        { type: 'code', run: true, code: 'const edad = prompt("¿Cuántos años tienes? ");\nconsole.log("Sin convertir:", edad + 1);\nconsole.log("Convertido:", Number(edad) + 1);' },
        {
          type: 'check', id: 'js-q-number', concept: 'js-tipos', mode: 'text',
          question: '¿Qué mostrará?', code: 'console.log("5" + 3);\nconsole.log(Number("5") + 3);', answer: '53\n8',
          explain: 'Con un texto de por medio, `+` concatena. `Number("5")` es el número 5.',
        },
      ],
    },
    {
      id: 'errores', title: 'Errores habituales', concepts: ['js-errores'],
      blocks: [
        { type: 'p', text: 'Ejecuta cada ejemplo y lee la explicación del error.' },
        { type: 'code', run: true, title: 'Usar una variable que no existe', code: 'console.log(nombre);' },
        { type: 'code', run: true, title: 'Mayúsculas distintas', code: 'let edad = 20;\nconsole.log(Edad);' },
        { type: 'code', run: true, title: 'Declarar dos veces', code: 'let vidas = 3;\nlet vidas = 2;' },
        { type: 'code', run: true, title: 'Un método mal escrito', code: 'const saludo = "hola";\nconsole.log(saludo.toUppercase());' },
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
    '`x = x + 1` usa el valor viejo para calcular el nuevo.',
    '`prompt()` devuelve siempre texto: conviértelo con `Number()` para operar.',
    '`"5" + 3` da `"53"`.',
  ],
};

// ===================================================================== 1.3
const L_NUMEROS = {
  id: 'js-numeros', moduleId: 'js-m1', code: '1.3', title: 'Números y operadores', minutes: 25, bonusXp: 25,
  teaser: 'Sumar, restar, repartir, redondear, tirar un dado… Con los operadores de JavaScript tu programa ya puede hacer cuentas de verdad.',
  celebration: 'Ya sabes calcular con JavaScript: operadores, prioridad, resto, redondeos y números al azar.',
  objectives: ['Usar + - * / % y **', 'Aplicar la prioridad de las operaciones', 'Abreviar con += y ++', 'Redondear y generar números al azar con Math'],
  prerequisites: ['Lección 1.2'],
  steps: [
    {
      id: 'operadores', title: 'Operadores aritméticos', concepts: ['js-numeros'],
      blocks: [
        { type: 'p', text: 'JavaScript tiene un único tipo para todos los números, enteros o con decimales (el decimal se escribe con **punto**: `3.5`). Estos son sus operadores:' },
        { type: 'code', run: true, code: 'console.log(7 + 3 * 2);    // la multiplicación va antes\nconsole.log((7 + 3) * 2);  // los paréntesis mandan\nconsole.log(17 / 5);       // división con decimales\nconsole.log(17 % 5);       // resto de la división\nconsole.log(2 ** 10);      // potencia' },
        { type: 'p', text: 'La **prioridad** es la de las matemáticas: primero `**`, después `*`, `/` y `%`, y por último `+` y `-`. Ante la duda, paréntesis.' },
        { type: 'callout', tone: 'tip', title: 'El resto (%) es muy útil', text: '`n % 2` vale 0 si `n` es par. `minutos % 60` da los minutos que sobran al quitar las horas completas.' },
        {
          type: 'check', id: 'js-q-prioridad', concept: 'js-numeros', mode: 'text',
          question: '¿Qué mostrará?', code: 'console.log(10 - 4 / 2);', answer: '8',
          explain: 'La división va antes: 4 / 2 = 2, y 10 − 2 = 8.',
        },
        {
          type: 'check', id: 'js-q-resto', concept: 'js-numeros', mode: 'text',
          question: '¿Qué mostrará?', code: 'console.log(20 % 6);', answer: '2',
          explain: '20 entre 6 cabe 3 veces (18) y sobran 2.',
        },
      ],
    },
    {
      id: 'abreviar', title: 'Abreviaturas: += y ++', concepts: ['js-numeros', 'js-variables'],
      blocks: [
        { type: 'p', text: 'Como `x = x + 5` es tan habitual, hay atajos: `x += 5`, `x -= 5`, `x *= 5`, `x /= 5`. Y para sumar o restar 1: `x++` y `x--`.' },
        { type: 'trace', code: 'let vidas = 3;\nvidas -= 1;\nvidas++;\nvidas *= 10;\nconsole.log(vidas);' },
        {
          type: 'check', id: 'js-q-masigual', concept: 'js-numeros', mode: 'text',
          question: '¿Qué mostrará?', code: 'let x = 5;\nx += 2;\nx *= 3;\nconsole.log(x);', answer: '21',
          explain: '5 + 2 = 7, y 7 × 3 = 21.',
        },
      ],
    },
    {
      id: 'math', title: 'Decimales, redondeos y azar', concepts: ['js-numeros', 'js-tipos'],
      blocks: [
        { type: 'p', text: 'Los ordenadores guardan los decimales en binario y a veces no son exactos. Para mostrarlos, `toFixed(n)` los redondea a `n` decimales (y devuelve un **texto**). El objeto `Math` tiene funciones para redondear:' },
        { type: 'code', run: true, code: 'console.log(0.1 + 0.2);\nconsole.log((0.1 + 0.2).toFixed(2));\nconsole.log(Math.round(4.5), Math.floor(4.9), Math.ceil(4.1));\nconsole.log(Math.max(3, 9, 2), Math.min(3, 9, 2));' },
        { type: 'p', text: '`Math.round` redondea al más cercano, `Math.floor` hacia abajo y `Math.ceil` hacia arriba. `Math.random()` da un decimal al azar entre 0 y 1 (sin llegar a 1). Para un **dado**:' },
        { type: 'code', run: true, title: 'Ejecuta varias veces', code: 'const dado = Math.floor(Math.random() * 6) + 1;\nconsole.log("Ha salido un", dado);' },
        {
          type: 'more', summary: 'Valores especiales: NaN e Infinity', items: [
            '`NaN` (*Not a Number*) aparece cuando una operación no tiene sentido: `"hola" * 2` o `Number("diez")`.',
            '`Infinity` aparece al dividir entre 0: `10 / 0`.',
            'Si ves `NaN` en un resultado, busca un texto que no se ha podido convertir.',
          ],
        },
        {
          type: 'check', id: 'js-q-dado', concept: 'js-numeros', mode: 'choice',
          question: '¿Qué valores puede dar `Math.floor(Math.random() * 6) + 1`?',
          options: [
            { text: 'Enteros del 1 al 6', correct: true },
            { text: 'Enteros del 0 al 6', why: '`Math.floor(Math.random() * 6)` da de 0 a 5; al sumar 1, de 1 a 6.' },
            { text: 'Decimales entre 1 y 6', why: '`Math.floor` quita los decimales.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'js-num-predict' },
    { id: 'a2', activity: 'js-num-complete' },
    { id: 'a3', activity: 'js-num-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Operadores: `+ - * / % **`; prioridad como en matemáticas; paréntesis ante la duda.',
    '`%` es el resto de la división.',
    '`x += 2`, `x++`: atajos para modificar una variable.',
    '`toFixed(2)` muestra 2 decimales; `Math.round/floor/ceil` redondean.',
    'Dado: `Math.floor(Math.random() * 6) + 1`.',
  ],
};

export const LESSONS_M1 = [L_QUE_ES, L_VARIABLES, L_NUMEROS];

export const ACTIVITIES_M1 = {
  // ---------- 1.1
  'js-hola-predict': {
    id: 'js-hola-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'Primeros pasos',
    title: '¿Texto o cálculo?', difficulty: 1, xp: 10, concepts: ['js-consola'],
    prompt: 'Lee el programa línea a línea. **¿Qué mostrará?**',
    code: 'console.log("3 + 4");\nconsole.log(3 + 4);\n// console.log("fin");\nconsole.log("3" + "4");',
    expectedOutput: '3 + 4\n7\n34',
    options: [
      { text: '`3 + 4`, `7` y `34`, cada uno en su línea', correct: true },
      { text: '`7`, `7` y `7`', concept: 'js-consola', why: 'Entre comillas es texto: `"3 + 4"` se muestra tal cual, sin calcular.' },
      { text: '`3 + 4`, `7`, `fin` y `34`', concept: 'js-consola', why: 'La tercera línea es un comentario: no se ejecuta.' },
      { text: '`3 + 4`, `7` y `7`', concept: 'js-tipos', why: '`"3"` y `"4"` son textos: `+` los **une** y da `34`.' },
    ],
    explain: ['`"3 + 4"` es un texto: se muestra tal cual.', '`3 + 4` es una operación: 7.', 'La línea con `//` es un comentario.', '`"3" + "4"`: dos textos unidos → 34.'],
  },
  'js-hola-fix': {
    id: 'js-hola-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: 'Primeros pasos',
    title: 'La receta de tortitas', difficulty: 1, xp: 15, concepts: ['js-errores', 'js-consola'],
    statement: 'Este programa debería mostrar la receta, pero tiene **dos errores**. Ejecútalo, lee el primero, corrígelo y vuelve a ejecutar.',
    expected: 'Receta de tortitas\n1. Mezcla harina y leche\n2. Añade un huevo\n3. Cocina en la sartén',
    starter: 'console.log("Receta de tortitas");\nConsole.log("1. Mezcla harina y leche");\nconsole.log("2. Añade un huevo);\nconsole.log("3. Cocina en la sartén");',
    spec: {
      cases: [{ label: 'La receta completa', out_lines: ['Receta de tortitas', '1. Mezcla harina y leche', '2. Añade un huevo', '3. Cocina en la sartén'] }],
    },
    hints: [
      { level: 'Orientación', text: 'Ejecuta: el primer error es de sintaxis y no deja empezar. ¿Qué línea indica?' },
      { level: 'Razonamiento', text: 'Cada texto empieza y acaba con comillas. Y JavaScript distingue mayúsculas: ¿están todos los `console` igual?' },
      { level: 'Pseudocódigo', text: 'cerrar la comilla del paso 2\nescribir console en minúsculas en el paso 1', pre: true },
      { level: 'Ayuda técnica', text: 'Línea 2: `console.log` (con c minúscula). Línea 3: `"2. Añade un huevo"` con la comilla final.' },
    ],
    solution: { code: 'console.log("Receta de tortitas");\nconsole.log("1. Mezcla harina y leche");\nconsole.log("2. Añade un huevo");\nconsole.log("3. Cocina en la sartén");', explanation: 'Un texto sin cerrar impide ejecutar nada (sintaxis); `Console` con mayúscula no existe y para el programa al llegar a esa línea.' },
    wrongs: [
      { code: 'console.log("Receta de tortitas");\nConsole.log("1. Mezcla harina y leche");\nconsole.log("2. Añade un huevo");\nconsole.log("3. Cocina en la sartén");', category: 'ejecucion' },
    ],
  },
  // ---------- 1.2
  'js-predict': {
    id: 'js-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'Variables',
    title: 'El marcador', difficulty: 1, xp: 10, concepts: ['js-variables', 'js-tipos'],
    prompt: 'Lee el programa línea a línea. **¿Qué mostrará?**',
    code: 'let puntos = 10;\nlet bonus = puntos * 2;\npuntos = "3";\nconsole.log(puntos + bonus);',
    expectedOutput: '320',
    options: [
      { text: '320', correct: true },
      { text: '23', concept: 'js-tipos', why: '`puntos` ahora es el **texto** "3". Texto + número con `+` une los dos como texto: "3" + 20 → "320".' },
      { text: '6', concept: 'js-variables', why: '`bonus` se calculó cuando `puntos` valía 10: vale 20 y no se recalcula.' },
      { text: 'Un error', concept: 'js-tipos', why: 'JavaScript no da error al sumar texto y número: los concatena.' },
    ],
    explain: ['`puntos` = 10 y `bonus` = 10 × 2 = 20.', '`puntos` pasa a ser el texto "3".', '`"3" + 20`: con un texto de por medio, `+` concatena → "320".'],
  },
  'js-complete': {
    id: 'js-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: 'Variables',
    title: 'La ficha de Lucía', difficulty: 1, xp: 15, concepts: ['js-variables', 'js-consola'],
    statement: 'Sustituye cada `___` para que el programa muestre **exactamente** esto:',
    expected: 'Lucía tiene 19 años\nEl año que viene tendrá 20',
    note: 'El segundo hueco debe funcionar **aunque cambies la edad inicial**.',
    starter: 'const nombre = ___;\nlet edad = 19;\nconsole.log(nombre, "tiene", edad, "años");\nedad = ___;\nconsole.log("El año que viene tendrá", edad);',
    spec: {
      blanks: true,
      cases: [{ label: 'Salida esperada', out_lines: ['Lucía tiene 19 años', 'El año que viene tendrá 20'] }],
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
    wrongs: [{ code: 'const nombre = "Lucía";\nlet edad = 19;\nconsole.log(nombre, "tiene", edad, "años");\nedad = 20;\nconsole.log("El año que viene tendrá", edad);', category: 'logica' }],
  },
  'js-fix': {
    id: 'js-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: 'Variables',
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
    id: 'js-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'Variables',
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
      { level: 'Razonamiento', text: '`prompt()` devuelve texto. Algunas operaciones lo convierten solas, pero `+` no: convierte siempre.' },
      { level: 'Pseudocódigo', text: 'precio ← número(prompt)\ndescuento ← número(prompt)\nfinal ← precio - precio * descuento / 100\nmostrar', pre: true },
      { level: 'Ayuda técnica', text: '`const precio = Number(prompt("Precio: "));`' },
    ],
    solution: { code: 'const precio = Number(prompt("Precio: "));\nconst descuento = Number(prompt("Descuento (%): "));\nconst final = precio - precio * descuento / 100;\nconsole.log("Precio final:", final);', explanation: 'Se convierten los dos textos a número antes de operar.' },
  },
  // ---------- 1.3
  'js-num-predict': {
    id: 'js-num-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'Números',
    title: 'La cuenta atrás', difficulty: 1, xp: 10, concepts: ['js-numeros'],
    prompt: '**¿Qué mostrará** este programa?',
    code: 'let total = 10;\ntotal += 5 * 2;\ntotal = total % 7;\nconsole.log(total);',
    expectedOutput: '6',
    options: [
      { text: '6', correct: true },
      { text: '2', concept: 'js-numeros', why: '`*` va antes que la suma: se suma 5 × 2 = 10, así que `total` pasa a 20, no a 30.' },
      { text: '2.857142857142857', concept: 'js-numeros', why: '`%` no divide: da el **resto** de la división.' },
      { text: '20', concept: 'js-numeros', why: 'Falta la tercera línea: 20 % 7 = 6.' },
    ],
    explain: ['`total += 5 * 2` suma 10: total = 20.', '`20 % 7`: 7 cabe 2 veces (14) y sobran 6.'],
  },
  'js-num-complete': {
    id: 'js-num-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: 'Números',
    title: 'Horas y minutos', difficulty: 2, xp: 15, concepts: ['js-numeros'],
    statement: 'Completa los `___` para pasar minutos a horas y minutos. Tiene que funcionar **con cualquier número de minutos**, no solo con 135.',
    expected: '135 minutos son 2 h y 15 min',
    starter: 'const minutos = 135;\nconst horas = ___;\nconst resto = ___;\nconsole.log(minutos, "minutos son", horas, "h y", resto, "min");',
    spec: {
      blanks: true,
      cases: [{ label: 'Con 135 minutos', out_lines: ['135 minutos son 2 h y 15 min'] }],
      must: [
        { re: 'Math\\.(floor|trunc)\\s*\\(\\s*minutos\\s*\\/\\s*60\\s*\\)', msg: 'Las horas tienen que calcularse a partir de `minutos` (dividiendo entre 60 y quitando los decimales).', title: 'Funciona por casualidad', category: 'logica' },
        { re: 'minutos\\s*%\\s*60', msg: 'Los minutos que sobran tienen que calcularse a partir de `minutos` con el resto (`%`).', title: 'Funciona por casualidad', category: 'logica' },
      ],
      misconceptions: [{ out_lines: ['135 minutos son 2.25 h y 15 min'], title: 'Sobran decimales', msg: '135 / 60 = 2.25: necesitas solo la parte entera. `Math.floor` redondea hacia abajo.' }],
    },
    hints: [
      { level: 'Orientación', text: '¿Cuántas horas **completas** caben en 135 minutos? ¿Cuántos minutos sobran?' },
      { level: 'Razonamiento', text: 'Horas: dividir entre 60 sin decimales. Lo que sobra: el resto de dividir entre 60.' },
      { level: 'Pseudocódigo', text: 'horas ← parte entera de (minutos / 60)\nresto ← minutos % 60', pre: true },
      { level: 'Ayuda técnica', text: '`Math.floor(minutos / 60)` y `minutos % 60`.' },
    ],
    solution: { code: 'const minutos = 135;\nconst horas = Math.floor(minutos / 60);\nconst resto = minutos % 60;\nconsole.log(minutos, "minutos son", horas, "h y", resto, "min");', explanation: '`Math.floor` se queda con las horas completas y `%` con los minutos que sobran.' },
    wrongs: [
      { code: 'const minutos = 135;\nconst horas = minutos / 60;\nconst resto = minutos % 60;\nconsole.log(minutos, "minutos son", horas, "h y", resto, "min");', category: 'comprension' },
      { code: 'const minutos = 135;\nconst horas = 2;\nconst resto = 15;\nconsole.log(minutos, "minutos son", horas, "h y", resto, "min");', category: 'logica' },
    ],
  },
  'js-num-build': {
    id: 'js-num-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'Números',
    title: 'La media de tres notas', difficulty: 2, xp: 25, concepts: ['js-numeros', 'js-tipos'],
    statement: 'Pide **tres notas** con `prompt()` y muestra su media con **un decimal**:\n\n`Media: 8.0`',
    expected: 'Media: 8.0   (con las notas 7, 8 y 9)',
    starter: '',
    spec: {
      cases: [
        { label: 'Notas 7, 8 y 9', stdin: ['7', '8', '9'], out_lines: ['Media: 8.0'] },
        { label: 'Notas 5, 6 y 6', stdin: ['5', '6', '6'], out_lines: ['Media: 5.7'] },
        { label: 'Con decimales', stdin: ['10', '9.5', '9'], out_lines: ['Media: 9.5'] },
      ],
      misconceptions: [
        { out_lines: ['Media: 263.0'], title: 'Has unido los textos', msg: '"7" + "8" + "9" da "789": convierte cada nota con `Number()` antes de sumar.' },
        { out_lines: ['Media: 18.0'], title: 'Revisa la prioridad', msg: 'Sin paréntesis, solo la última nota se divide entre 3. Suma las tres **entre paréntesis** y después divide.' },
      ],
      logic_msg: 'Media = (nota1 + nota2 + nota3) / 3, mostrada con `toFixed(1)`.',
    },
    hints: [
      { level: 'Orientación', text: 'Pide las tres notas, súmalas, divide entre 3 y muestra con un decimal.' },
      { level: 'Razonamiento', text: 'Las notas llegan como texto. Y la división va antes que la suma: ¿qué necesitas?' },
      { level: 'Pseudocódigo', text: 'n1, n2, n3 ← número(prompt)\nmedia ← (n1 + n2 + n3) / 3\nmostrar "Media:" y media con 1 decimal', pre: true },
      { level: 'Ayuda técnica', text: '`console.log("Media:", media.toFixed(1));`' },
    ],
    solution: { code: 'const n1 = Number(prompt("Nota 1: "));\nconst n2 = Number(prompt("Nota 2: "));\nconst n3 = Number(prompt("Nota 3: "));\nconst media = (n1 + n2 + n3) / 3;\nconsole.log("Media:", media.toFixed(1));', explanation: 'Convertir, sumar entre paréntesis, dividir y redondear al mostrar.' },
    wrongs: [
      { code: 'const n1 = prompt("Nota 1: ");\nconst n2 = prompt("Nota 2: ");\nconst n3 = prompt("Nota 3: ");\nconst media = (n1 + n2 + n3) / 3;\nconsole.log("Media:", media.toFixed(1));', category: 'comprension' },
      { code: 'const n1 = Number(prompt("Nota 1: "));\nconst n2 = Number(prompt("Nota 2: "));\nconst n3 = Number(prompt("Nota 3: "));\nconst media = n1 + n2 + n3 / 3;\nconsole.log("Media:", media.toFixed(1));', category: 'comprension' },
    ],
  },
  // ---------- Reto del módulo
  'js-reto-cuenta': {
    id: 'js-reto-cuenta', type: 'code', variant: 'build', kindLabel: 'Reto del módulo', topic: 'Primeros pasos',
    title: 'La cuenta del restaurante', difficulty: 3, xp: 50, concepts: ['js-numeros', 'js-variables', 'js-tipos'],
    unlock: { any: ['js-hola-fix', 'js-build', 'js-num-complete', 'js-num-build'], count: 2, text: 'Supera al menos 2 actividades del módulo 1' },
    statement: 'Haz la calculadora para repartir la cuenta de una cena. Pide con `prompt()`, en este orden:\n\n1. el **importe** de la cuenta,\n2. el **número de personas**,\n3. la **propina** en %.\n\nMuestra el total con la propina y lo que paga cada persona, **con dos decimales**:\n\n```\nTotal con propina: 55.00 €\nCada persona paga: 18.33 €\n```',
    expected: 'Total con propina: 55.00 €\nCada persona paga: 18.33 €   (50 €, 3 personas, 10 %)',
    starter: '',
    spec: {
      cases: [
        { label: '50 €, 3 personas, 10 %', stdin: ['50', '3', '10'], out_lines: ['Total con propina: 55.00 €', 'Cada persona paga: 18.33 €'] },
        { label: 'Sin propina', stdin: ['80', '4', '0'], out_lines: ['Total con propina: 80.00 €', 'Cada persona paga: 20.00 €'] },
        { label: '42 €, 2 personas, 15 %', stdin: ['42', '2', '15'], out_lines: ['Total con propina: 48.30 €', 'Cada persona paga: 24.15 €'] },
        { label: 'Una sola persona', stdin: ['12.5', '1', '20'], out_lines: ['Total con propina: 15.00 €', 'Cada persona paga: 15.00 €'] },
      ],
      misconceptions: [{ out_contains: 'NaN', title: 'Algo no es un número', msg: 'Sale NaN: ¿has convertido los tres datos con `Number()`?' }],
      logic_msg: 'Total = importe + importe × propina ÷ 100; cada persona = total ÷ personas. Muestra los dos con `toFixed(2)` seguidos de "€".',
    },
    hints: [
      { level: 'Orientación', text: 'Pedir tres datos, calcular dos resultados, mostrarlos con dos decimales.' },
      { level: 'Razonamiento', text: 'La propina es un porcentaje del importe. Los tres datos llegan como texto.' },
      { level: 'Pseudocódigo', text: 'importe, personas, propina ← número(prompt)\ntotal ← importe + importe * propina / 100\nporPersona ← total / personas\nmostrar los dos con 2 decimales y "€"', pre: true },
      { level: 'Ayuda técnica', text: '`console.log("Total con propina:", total.toFixed(2), "€");`' },
    ],
    solution: { code: 'const importe = Number(prompt("Importe: "));\nconst personas = Number(prompt("Personas: "));\nconst propina = Number(prompt("Propina (%): "));\nconst total = importe + importe * propina / 100;\nconst porPersona = total / personas;\nconsole.log("Total con propina:", total.toFixed(2), "€");\nconsole.log("Cada persona paga:", porPersona.toFixed(2), "€");', explanation: 'Se convierten los datos, se calcula el total y después el reparto; `toFixed(2)` solo al mostrar.' },
  },
};

export const REVIEW_M1 = [
  { id: 'js-r-log', concept: 'js-consola', mode: 'text', code: 'console.log("Hola", 2 + 2);', answer: 'Hola 4', question: '¿Qué muestra este programa?', explain: 'console.log separa los valores con un espacio; `2 + 2` se calcula.' },
  { id: 'js-r-sintaxis', concept: 'js-errores', mode: 'choice', question: 'Si un programa tiene un error de sintaxis en la última línea…', options: [{ text: 'no se ejecuta ninguna línea', correct: true }, { text: 'se ejecutan todas menos la última' }, { text: 'se ejecuta todo y se ignora el error' }], explain: 'Con código mal escrito, JavaScript no puede ni empezar.' },
  { id: 'js-r-concat', concept: 'js-tipos', mode: 'text', code: 'console.log("5" + 3);', answer: '53', question: '¿Qué muestra este programa?', explain: 'Con un texto de por medio, `+` concatena.' },
  { id: 'js-r-const', concept: 'js-variables', mode: 'choice', question: '¿Qué pasa al hacer `const x = 1; x = 2;`?', options: [{ text: 'Error: no se puede reasignar una constante', correct: true }, { text: 'x pasa a valer 2' }, { text: 'Nada' }], explain: 'TypeError: Assignment to constant variable.' },
  { id: 'js-r-resto', concept: 'js-numeros', mode: 'text', code: 'console.log(15 % 4);', answer: '3', question: '¿Qué muestra este programa?', explain: '4 cabe 3 veces en 15 (12) y sobran 3.' },
  { id: 'js-r-floor', concept: 'js-numeros', mode: 'text', code: 'console.log(Math.floor(7.8), Math.round(7.5));', answer: '7 8', question: '¿Qué muestra este programa?', explain: '`floor` redondea hacia abajo; `round`, al más cercano (7.5 → 8).' },
];
