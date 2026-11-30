// JavaScript · Módulo 3 · Decisiones y bucles.
// MDN «Making decisions in your code — conditionals» y «Looping code»; javascript.info
// «Logical operators», «Nullish coalescing» y «The switch statement». Requisito: módulo 2.

export const CONCEPTS_M3 = {
  'js-if': { name: 'Decisiones con if y else', short: 'if / else' },
  'js-logicos': { name: 'Operadores lógicos y ternario', short: 'Lógicos' },
  'js-switch': { name: 'switch', short: 'switch' },
  'js-bucles': { name: 'Bucles for y while', short: 'Bucles' },
  'js-acumular': { name: 'Contadores y acumuladores', short: 'Acumular' },
};

// ===================================================================== 3.1
const L_CONDICIONALES = {
  id: 'js-condicionales', moduleId: 'js-m3', code: '3.1', title: 'if, else y condiciones', minutes: 25, bonusXp: 20,
  teaser: 'Hasta ahora tus programas hacían siempre lo mismo. Con if, deciden: hacen una cosa u otra según los datos.',
  celebration: 'Ya sabes hacer que tus programas tomen decisiones con if, else if y else.',
  objectives: ['Ejecutar código solo si se cumple una condición', 'Elegir entre varios caminos con else if', 'Ordenar bien las condiciones', 'Saber qué valores cuentan como falsos'],
  prerequisites: ['Módulo 2'],
  steps: [
    {
      id: 'if', title: 'if: solo si se cumple', concepts: ['js-if'],
      blocks: [
        { type: 'p', text: '`if (condición) { … }` ejecuta lo que hay entre llaves **solo si** la condición es `true`. Después, el programa sigue normalmente.' },
        { type: 'trace', code: 'const temperatura = 30;\nif (temperatura > 25) {\n  console.log("Hace calor");\n  console.log("Lleva agua");\n}\nconsole.log("Fin");' },
        { type: 'callout', tone: 'tip', title: 'Si vienes de Python', text: 'La condición va **entre paréntesis** y el bloque **entre llaves** `{ }`. La sangría no cuenta para JavaScript, pero ponla siempre: es lo que hace legible el código.' },
        {
          type: 'check', id: 'js-q-if', concept: 'js-if', mode: 'text',
          question: '¿Qué mostrará?', code: 'const puntos = 40;\nif (puntos >= 50) {\n  console.log("Aprobado");\n}\nconsole.log("Nota:", puntos);', answer: 'Nota: 40',
          explain: 'La condición es falsa: se salta el bloque y sigue con la última línea.',
        },
      ],
    },
    {
      id: 'else', title: 'else y else if', concepts: ['js-if'],
      blocks: [
        { type: 'p', text: '`else` da un camino para cuando la condición es falsa. Con `else if` encadenas varias condiciones: se comprueban **en orden** y solo se ejecuta el **primer** bloque cuya condición se cumple.' },
        { type: 'trace', code: 'const nota = 7.5;\nif (nota >= 9) {\n  console.log("Sobresaliente");\n} else if (nota >= 7) {\n  console.log("Notable");\n} else if (nota >= 5) {\n  console.log("Aprobado");\n} else {\n  console.log("Suspenso");\n}' },
        { type: 'callout', tone: 'warn', title: 'El orden importa', text: 'Si pusieras primero `nota >= 5`, un 9.5 diría «Aprobado»: es la primera condición que se cumple y las demás ya no se miran. Ordena de la más exigente a la menos.' },
        {
          type: 'check', id: 'js-q-elseif', concept: 'js-if', mode: 'text',
          question: '¿Qué mostrará?', code: 'const x = 15;\nif (x > 10) {\n  console.log("mayor que 10");\n} else if (x > 5) {\n  console.log("mayor que 5");\n} else {\n  console.log("pequeño");\n}', answer: 'mayor que 10',
          explain: 'Aunque 15 también es mayor que 5, solo se ejecuta el primer bloque que se cumple.',
        },
      ],
    },
    {
      id: 'verdad', title: 'Verdadero y falso', concepts: ['js-if'],
      blocks: [
        { type: 'p', text: 'La condición no tiene por qué ser una comparación: JavaScript convierte cualquier valor en verdadero o falso. Son **falsos** `false`, `0`, `""` (texto vacío), `null`, `undefined` y `NaN`; **todo lo demás** es verdadero.' },
        { type: 'code', run: true, code: 'const nombre = prompt("Nombre (o déjalo vacío): ");\nif (nombre) {\n  console.log(`Hola, ${nombre}`);\n} else {\n  console.log("No has escrito nada");\n}' },
        {
          type: 'check', id: 'js-q-falsy', concept: 'js-if', mode: 'choice',
          question: '¿Cuál de estos valores hace que se ejecute el bloque de un `if`?',
          options: [
            { text: '`"0"`', correct: true },
            { text: '`0`', why: 'El número 0 es falso.' },
            { text: '`""`', why: 'El texto vacío es falso.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'js-if-predict' },
    { id: 'a2', activity: 'js-if-complete' },
    { id: 'a3', activity: 'js-if-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`if (condición) { … } else if (…) { … } else { … }`.',
    'Se ejecuta solo el primer bloque que se cumple: ordena de lo más exigente a lo menos.',
    'Falsos: `false`, `0`, `""`, `null`, `undefined`, `NaN`. Todo lo demás es verdadero.',
  ],
};

// ===================================================================== 3.2
const L_LOGICOS = {
  id: 'js-logicos', moduleId: 'js-m3', code: '3.2', title: 'Operadores lógicos, switch y ternario', minutes: 25, bonusXp: 25,
  teaser: '«Si tiene entrada Y es mayor de edad», «si llueve O hace frío»… Hoy combinarás condiciones y conocerás dos formas más de decidir.',
  celebration: 'Ya sabes combinar condiciones, decidir en una línea con el ternario y elegir entre muchos casos con switch.',
  objectives: ['Combinar condiciones con &&, || y !', 'Escribir decisiones cortas con el operador ternario', 'Elegir entre muchos valores con switch', 'Dar valores por defecto con ??'],
  prerequisites: ['Lección 3.1'],
  steps: [
    {
      id: 'logicos', title: 'Y, O, NO', concepts: ['js-logicos'],
      blocks: [
        { type: 'p', text: '`a && b` («y») es verdadero si **los dos** lo son. `a || b` («o») si **al menos uno** lo es. `!a` («no») invierte el valor.' },
        { type: 'code', run: true, code: 'const edad = 20;\nconst entrada = true;\nconsole.log(edad >= 18 && entrada);\nconsole.log(edad < 12 || edad >= 65);\nconsole.log(!entrada);\nif (edad >= 18 && entrada) {\n  console.log("Puede pasar al concierto");\n}' },
        { type: 'callout', tone: 'tip', title: 'Si vienes de Python', text: '`and`, `or` y `not` se escriben `&&`, `||` y `!`.' },
        {
          type: 'check', id: 'js-q-and', concept: 'js-logicos', mode: 'text',
          question: '¿Qué mostrará?', code: 'const x = 7;\nconsole.log(x > 5 && x < 10, x < 5 || x > 10);', answer: 'true false',
          explain: '7 está entre 5 y 10: la primera es verdadera; no es menor que 5 ni mayor que 10: la segunda, falsa.',
        },
      ],
    },
    {
      id: 'ternario', title: 'El ternario y ??', concepts: ['js-logicos'],
      blocks: [
        { type: 'p', text: 'El operador **ternario** `condición ? siVerdad : siFalso` es un if/else que **da un valor**. Es ideal para elegir entre dos textos.' },
        { type: 'code', run: true, code: 'const n = 7;\nconst tipo = n % 2 === 0 ? "par" : "impar";\nconsole.log(`${n} es ${tipo}`);\nconst mensajes = 1;\nconsole.log(`Tienes ${mensajes} ${mensajes === 1 ? "mensaje" : "mensajes"}`);' },
        { type: 'more', summary: 'Valores por defecto con ??', items: ['`a ?? b` da `a`, salvo que `a` sea `null` o `undefined`: entonces da `b`. Sirve para poner un valor por defecto.', '`let apodo = null; console.log(apodo ?? "sin apodo");` muestra «sin apodo».', 'A diferencia de `||`, `??` respeta el `0` y el texto vacío: `0 ?? 5` da 0, pero `0 || 5` da 5.'] },
        {
          type: 'check', id: 'js-q-ternario', concept: 'js-logicos', mode: 'text',
          question: '¿Qué mostrará?', code: 'const stock = 0;\nconsole.log(stock > 0 ? "Disponible" : "Agotado");', answer: 'Agotado',
          explain: '`0 > 0` es falso: se elige lo que va detrás de los dos puntos.',
        },
      ],
    },
    {
      id: 'switch', title: 'switch', concepts: ['js-switch'],
      blocks: [
        { type: 'p', text: '`switch` compara un valor con varios `case` (con `===`) y salta al que coincide. Cada caso termina con `break`; `default` es para cuando no coincide ninguno.' },
        { type: 'trace', code: 'const fruta = "pera";\nswitch (fruta) {\n  case "manzana":\n    console.log("1,20 €/kg");\n    break;\n  case "pera":\n  case "melocotón":\n    console.log("1,80 €/kg");\n    break;\n  default:\n    console.log("No la tenemos");\n}' },
        { type: 'callout', tone: 'warn', title: 'Sin break, sigue de largo', text: 'Si olvidas el `break`, JavaScript **continúa** ejecutando los casos siguientes aunque no coincidan. A veces se hace a propósito (como `"pera"` y `"melocotón"`, que comparten precio), pero casi siempre es un error.' },
        {
          type: 'check', id: 'js-q-switch', concept: 'js-switch', mode: 'text',
          question: '¿Qué mostrará? (fíjate en los break)', code: 'const n = 1;\nswitch (n) {\n  case 1:\n    console.log("uno");\n  case 2:\n    console.log("dos");\n    break;\n  case 3:\n    console.log("tres");\n}', answer: 'uno\ndos',
          explain: 'Sin `break` en el caso 1, sigue con el caso 2 hasta encontrar un `break`.',
        },
      ],
    },
    { id: 'a1', activity: 'js-log-predict' },
    { id: 'a2', activity: 'js-log-fix' },
    { id: 'a3', activity: 'js-log-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`&&` (los dos), `||` (al menos uno), `!` (lo contrario).',
    'Ternario: `condición ? a : b` da un valor.',
    '`a ?? b`: valor por defecto si `a` es null o undefined.',
    '`switch` compara con `===`; cada `case` acaba con `break`.',
  ],
};

// ===================================================================== 3.3
const L_BUCLES = {
  id: 'js-bucles', moduleId: 'js-m3', code: '3.3', title: 'Bucles for y while', minutes: 30, bonusXp: 25,
  teaser: 'Repetir es lo que mejor hace un ordenador: mil veces, sin cansarse ni equivocarse. Con los bucles, tu programa repite tanto como haga falta.',
  celebration: 'Ya sabes repetir con while y for, contar, acumular y recorrer un texto letra a letra.',
  objectives: ['Repetir mientras se cumpla una condición con while', 'Repetir un número de veces con for', 'Contar y acumular dentro de un bucle', 'Salir antes con break y saltar con continue'],
  prerequisites: ['Lección 3.2'],
  steps: [
    {
      id: 'while', title: 'while: mientras se cumpla', concepts: ['js-bucles'],
      blocks: [
        { type: 'p', text: '`while (condición) { … }` repite el bloque **mientras** la condición sea verdadera. Dentro, algo tiene que cambiar para que algún día deje de serlo.' },
        { type: 'trace', code: 'let vasos = 3;\nwhile (vasos > 0) {\n  console.log(`Quedan ${vasos} vasos`);\n  vasos--;\n}\nconsole.log("¡Jarra vacía!");' },
        { type: 'code', run: true, title: 'Un bucle infinito (se detiene a los 4 s)', code: 'let i = 0;\nwhile (i < 5) {\n  console.log(i);\n  // falta i++: i siempre vale 0\n}' },
        {
          type: 'check', id: 'js-q-while', concept: 'js-bucles', mode: 'text',
          question: '¿Qué mostrará?', code: 'let n = 1;\nwhile (n < 20) {\n  n = n * 3;\n}\nconsole.log(n);', answer: '27',
          explain: 'n pasa por 1, 3, 9 y 27; con 27 la condición ya es falsa.',
        },
      ],
    },
    {
      id: 'for', title: 'for: un número de veces', concepts: ['js-bucles'],
      blocks: [
        { type: 'p', text: 'El bucle `for` reúne en una línea las tres partes de un bucle con contador: **inicio**; **condición**; **paso**.' },
        { type: 'code', code: 'for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}', caption: 'empieza en 1 · sigue mientras i <= 5 · tras cada vuelta, i++' },
        { type: 'trace', code: 'const n = 7;\nfor (let i = 1; i <= 4; i++) {\n  console.log(`${n} x ${i} = ${n * i}`);\n}' },
        { type: 'callout', tone: 'tip', title: 'Si vienes de Python', text: '`for i in range(1, 6)` se escribe `for (let i = 1; i < 6; i++)`. Más largo, pero puedes contar como quieras: de 2 en 2 (`i += 2`) o hacia atrás (`i--`).' },
        {
          type: 'check', id: 'js-q-for', concept: 'js-bucles', mode: 'choice',
          question: '¿Cuántas veces se repite `for (let i = 0; i < 10; i += 2)`?',
          options: [
            { text: '5 (i = 0, 2, 4, 6 y 8)', correct: true },
            { text: '10', why: 'El paso es `i += 2`: avanza de 2 en 2.' },
            { text: '6 (hasta i = 10)', why: 'Con i = 10, `i < 10` es falso: no se repite.' },
          ],
        },
      ],
    },
    {
      id: 'acumular', title: 'Contar, acumular y salir antes', concepts: ['js-acumular', 'js-bucles'],
      blocks: [
        { type: 'p', text: 'Dos patrones muy útiles: un **contador** empieza en 0 y suma 1 cada vez que pasa algo; un **acumulador** empieza en 0 y va sumando valores. Se declaran **fuera** del bucle.' },
        { type: 'trace', code: 'let suma = 0;\nlet pares = 0;\nfor (let i = 1; i <= 6; i++) {\n  suma += i;\n  if (i % 2 === 0) {\n    pares++;\n  }\n}\nconsole.log("Suma:", suma, "· Pares:", pares);' },
        { type: 'p', text: 'Con `for…of` recorres un texto **letra a letra**. `break` sale del bucle en el acto y `continue` salta al siguiente paso.' },
        { type: 'code', run: true, code: 'for (const letra of "Hola") {\n  console.log(letra);\n}\nfor (let i = 1; i <= 10; i++) {\n  if (i === 3) continue;  // se salta el 3\n  if (i === 6) break;     // sale al llegar al 6\n  console.log("i =", i);\n}' },
        {
          type: 'check', id: 'js-q-acum', concept: 'js-acumular', mode: 'text',
          question: '¿Qué mostrará?', code: 'let total = 0;\nfor (let i = 1; i <= 4; i++) {\n  total += i * 10;\n}\nconsole.log(total);', answer: '100',
          explain: '10 + 20 + 30 + 40 = 100.',
        },
      ],
    },
    { id: 'a1', activity: 'js-bucle-predict' },
    { id: 'a2', activity: 'js-bucle-complete' },
    { id: 'a3', activity: 'js-bucle-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`while (c) { … }`: repite mientras se cumpla; algo debe cambiar dentro.',
    '`for (let i = 0; i < n; i++)`: inicio; condición; paso.',
    'Contadores y acumuladores se declaran fuera del bucle, empezando en 0.',
    '`for (const letra of texto)` recorre un texto; `break` sale y `continue` salta.',
  ],
};

export const LESSONS_M3 = [L_CONDICIONALES, L_LOGICOS, L_BUCLES];

export const ACTIVITIES_M3 = {
  // ---------- 3.1
  'js-if-predict': {
    id: 'js-if-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'Decisiones',
    title: '¿Puede ver la película?', difficulty: 1, xp: 10, concepts: ['js-if'],
    prompt: '**¿Qué mostrará** este programa?',
    code: 'const edad = 15;\nif (edad >= 18) {\n  console.log("Adulta");\n} else if (edad >= 12) {\n  console.log("Adolescente");\n} else {\n  console.log("Niña");\n}\nif (edad > 10) {\n  console.log("Puede ver la película");\n}',
    expectedOutput: 'Adolescente\nPuede ver la película',
    options: [
      { text: '`Adolescente` y `Puede ver la película`', correct: true },
      { text: 'Solo `Adolescente`', concept: 'js-if', why: 'El segundo `if` es independiente del primero: también se comprueba.' },
      { text: '`Adolescente`, `Niña` y `Puede ver la película`', concept: 'js-if', why: 'De una cadena if / else if / else solo se ejecuta **un** bloque.' },
      { text: 'Solo `Puede ver la película`', concept: 'js-if', why: '15 >= 12: el `else if` se cumple.' },
    ],
    explain: ['15 no es >= 18, pero sí >= 12: «Adolescente».', 'El segundo `if` va aparte: 15 > 10, así que también se muestra su mensaje.'],
  },
  'js-if-complete': {
    id: 'js-if-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: 'Decisiones',
    title: 'Par o impar', difficulty: 1, xp: 15, concepts: ['js-if'],
    statement: 'Completa los `___` para que el programa diga si el número es par o impar.',
    expected: '4 es par   ·   7 es impar',
    starter: 'const n = Number(prompt("Número: "));\nif (___) {\n  console.log(n, "es par");\n} ___ {\n  console.log(n, "es impar");\n}',
    spec: {
      blanks: true,
      cases: [
        { label: 'Con 4', stdin: ['4'], out_lines: ['4 es par'] },
        { label: 'Con 7', stdin: ['7'], out_lines: ['7 es impar'] },
        { label: 'Con 0', stdin: ['0'], out_lines: ['0 es par'] },
      ],
      logic_msg: 'Un número es par si el resto de dividirlo entre 2 es 0.',
    },
    hints: [
      { level: 'Orientación', text: 'La condición dice cuándo es par; el segundo hueco, qué pasa en otro caso.' },
      { level: 'Razonamiento', text: '¿Qué operador daba el resto de una división?' },
      { level: 'Pseudocódigo', text: 'si resto(n / 2) es 0 → par\nsi no → impar', pre: true },
      { level: 'Ayuda técnica', text: '`n % 2 === 0` y `else`.' },
    ],
    solution: { code: 'const n = Number(prompt("Número: "));\nif (n % 2 === 0) {\n  console.log(n, "es par");\n} else {\n  console.log(n, "es impar");\n}', explanation: 'El resto entre 2 decide; `else` cubre todos los demás casos.' },
    wrongs: [{ code: 'const n = Number(prompt("Número: "));\nif (n % 2 === 1) {\n  console.log(n, "es impar");\n} else {\n  console.log(n, "es impar");\n}', category: 'logica' }],
  },
  'js-if-build': {
    id: 'js-if-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'Decisiones',
    title: 'La taquilla del cine', difficulty: 2, xp: 25, concepts: ['js-if'],
    statement: 'Pide la **edad** con `prompt()` y muestra el precio de la entrada:\n\n- menores de 12: `Entrada: 5 €`\n- 65 o más: `Entrada: 4 €`\n- el resto: `Entrada: 8 €`',
    expected: 'Entrada: 5 €   (con 8 años)',
    starter: '',
    spec: {
      cases: [
        { label: '8 años', stdin: ['8'], out_lines: ['Entrada: 5 €'] },
        { label: '12 años (justo en el límite)', stdin: ['12'], out_lines: ['Entrada: 8 €'] },
        { label: '30 años', stdin: ['30'], out_lines: ['Entrada: 8 €'] },
        { label: '64 años', stdin: ['64'], out_lines: ['Entrada: 8 €'] },
        { label: '65 años (justo en el límite)', stdin: ['65'], out_lines: ['Entrada: 4 €'] },
      ],
      logic_msg: 'Revisa los límites: «menores de 12» es `edad < 12`; «65 o más» es `edad >= 65`.',
    },
    hints: [
      { level: 'Orientación', text: 'Tres casos: usa if, else if y else.' },
      { level: 'Razonamiento', text: 'Fíjate en los límites: ¿12 años es menor de 12? ¿65 es «65 o más»?' },
      { level: 'Pseudocódigo', text: 'edad ← número(prompt)\nsi edad < 12 → 5 €\nsi no, si edad >= 65 → 4 €\nsi no → 8 €', pre: true },
      { level: 'Ayuda técnica', text: '`if (edad < 12) { … } else if (edad >= 65) { … } else { … }`' },
    ],
    solution: { code: 'const edad = Number(prompt("Edad: "));\nif (edad < 12) {\n  console.log("Entrada: 5 €");\n} else if (edad >= 65) {\n  console.log("Entrada: 4 €");\n} else {\n  console.log("Entrada: 8 €");\n}', explanation: 'Cada caso con su límite exacto; el resto, en el `else`.' },
    wrongs: [{ code: 'const edad = Number(prompt("Edad: "));\nif (edad <= 12) {\n  console.log("Entrada: 5 €");\n} else if (edad > 65) {\n  console.log("Entrada: 4 €");\n} else {\n  console.log("Entrada: 8 €");\n}', category: 'logica' }],
  },
  // ---------- 3.2
  'js-log-predict': {
    id: 'js-log-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'Lógica',
    title: 'El carné de conducir', difficulty: 1, xp: 10, concepts: ['js-logicos'],
    prompt: '**¿Qué mostrará** este programa?',
    code: 'const edad = 20;\nconst carnet = false;\nconsole.log(edad >= 18 && carnet);\nconsole.log(edad >= 18 || carnet);\nconsole.log(!carnet);\nconsole.log(edad > 65 ? "Jubilada" : "En activo");',
    expectedOutput: 'false\ntrue\ntrue\nEn activo',
    options: [
      { text: '`false`, `true`, `true` y `En activo`', correct: true },
      { text: '`true`, `true`, `true` y `En activo`', concept: 'js-logicos', why: '`&&` necesita que **los dos** sean verdaderos, y `carnet` es false.' },
      { text: '`false`, `false`, `true` y `En activo`', concept: 'js-logicos', why: '`||` basta con que uno sea verdadero: `edad >= 18` lo es.' },
      { text: '`false`, `true`, `false` y `Jubilada`', concept: 'js-logicos', why: '`!false` es true, y 20 no es mayor que 65.' },
    ],
    explain: ['true && false → false.', 'true || false → true.', '!false → true.', '20 > 65 es falso: «En activo».'],
  },
  'js-log-fix': {
    id: 'js-log-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: 'Lógica',
    title: 'El fin de semana que no llega', difficulty: 2, xp: 20, concepts: ['js-switch'],
    statement: 'Este programa debería decir si un día (1 = lunes … 7 = domingo) es laborable o de fin de semana, pero **siempre** dice «día laborable». Encuentra el fallo y corrígelo.',
    expected: 'El día 6 es fin de semana   ·   El día 3 es día laborable',
    starter: 'const dia = Number(prompt("Día de la semana (1-7): "));\nlet tipo;\nswitch (dia) {\n  case 6:\n  case 7:\n    tipo = "fin de semana";\n  default:\n    tipo = "día laborable";\n}\nconsole.log(`El día ${dia} es ${tipo}`);',
    spec: {
      cases: [
        { label: 'Sábado (6)', stdin: ['6'], out_lines: ['El día 6 es fin de semana'] },
        { label: 'Miércoles (3)', stdin: ['3'], out_lines: ['El día 3 es día laborable'] },
        { label: 'Domingo (7)', stdin: ['7'], out_lines: ['El día 7 es fin de semana'] },
      ],
      logic_msg: 'Recorre el switch con el paso a paso para el día 6: ¿dónde se detiene?',
    },
    hints: [
      { level: 'Orientación', text: 'Usa el paso a paso con el día 6 y mira qué líneas se ejecutan.' },
      { level: 'Razonamiento', text: 'Tras `tipo = "fin de semana"` el programa sigue de largo hasta el `default`, que lo sobrescribe.' },
      { level: 'Pseudocódigo', text: 'caso 6 o 7: tipo ← fin de semana y SALIR\notro caso: tipo ← día laborable', pre: true },
      { level: 'Ayuda técnica', text: 'Añade `break;` después de `tipo = "fin de semana";`.' },
    ],
    solution: { code: 'const dia = Number(prompt("Día de la semana (1-7): "));\nlet tipo;\nswitch (dia) {\n  case 6:\n  case 7:\n    tipo = "fin de semana";\n    break;\n  default:\n    tipo = "día laborable";\n}\nconsole.log(`El día ${dia} es ${tipo}`);', explanation: 'Sin `break`, el caso 6/7 sigue hasta `default` y su valor se pierde.' },
  },
  'js-log-build': {
    id: 'js-log-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'Lógica',
    title: 'La montaña rusa', difficulty: 2, xp: 25, concepts: ['js-logicos', 'js-if'],
    statement: 'Para subir a la montaña rusa hay que medir **al menos 120 cm** y, además, tener **8 años o más** o ir **acompañada** de una persona adulta. Pide con `prompt()` la altura, la edad y si va acompañada (`si` o `no`), en ese orden, y muestra `Puede subir` o `No puede subir`.',
    expected: 'Puede subir   (130 cm, 10 años, no)',
    starter: '',
    spec: {
      cases: [
        { label: '130 cm, 10 años, sola', stdin: ['130', '10', 'no'], out_lines: ['Puede subir'] },
        { label: '130 cm, 6 años, acompañada', stdin: ['130', '6', 'si'], out_lines: ['Puede subir'] },
        { label: '130 cm, 6 años, sola', stdin: ['130', '6', 'no'], out_lines: ['No puede subir'] },
        { label: '110 cm, 10 años, acompañada', stdin: ['110', '10', 'si'], out_lines: ['No puede subir'] },
        { label: '120 cm, 8 años, sola (límites)', stdin: ['120', '8', 'no'], out_lines: ['Puede subir'] },
      ],
      logic_msg: 'La condición es: altura >= 120 Y (edad >= 8 O acompañada). Los paréntesis importan.',
    },
    hints: [
      { level: 'Orientación', text: 'Una sola condición con `&&` y `||` decide todo.' },
      { level: 'Razonamiento', text: 'La altura es obligatoria siempre; lo de la edad o ir acompañada es «una de las dos». ¿Dónde van los paréntesis?' },
      { level: 'Pseudocódigo', text: 'acompanada ← respuesta === "si"\nsi altura >= 120 y (edad >= 8 o acompanada) → puede\nsi no → no puede', pre: true },
      { level: 'Ayuda técnica', text: '`if (altura >= 120 && (edad >= 8 || acompanada))`' },
    ],
    solution: { code: 'const altura = Number(prompt("Altura (cm): "));\nconst edad = Number(prompt("Edad: "));\nconst acompanada = prompt("¿Acompañada? (si/no): ") === "si";\nif (altura >= 120 && (edad >= 8 || acompanada)) {\n  console.log("Puede subir");\n} else {\n  console.log("No puede subir");\n}', explanation: 'La altura se exige siempre; entre la edad y el acompañante basta uno.' },
    wrongs: [{ code: 'const altura = Number(prompt("Altura (cm): "));\nconst edad = Number(prompt("Edad: "));\nconst acompanada = prompt("¿Acompañada? (si/no): ") === "si";\nif (altura >= 120 && edad >= 8 || acompanada) {\n  console.log("Puede subir");\n} else {\n  console.log("No puede subir");\n}', category: 'logica' }],
  },
  // ---------- 3.3
  'js-bucle-predict': {
    id: 'js-bucle-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'Bucles',
    title: 'Sumar y partir', difficulty: 2, xp: 10, concepts: ['js-bucles', 'js-acumular'],
    prompt: '**¿Qué mostrará** este programa?',
    code: 'let total = 0;\nfor (let i = 1; i <= 4; i++) {\n  total += i;\n}\nconsole.log(total);\nlet n = 10;\nwhile (n > 1) {\n  n = n / 2;\n}\nconsole.log(n);',
    expectedOutput: '10\n0.625',
    options: [
      { text: '`10` y `0.625`', correct: true },
      { text: '`6` y `0.625`', concept: 'js-bucles', why: 'Con `i <= 4` también entra el 4: 1 + 2 + 3 + 4 = 10.' },
      { text: '`10` y `1.25`', concept: 'js-bucles', why: 'Con n = 1.25 la condición `n > 1` aún se cumple: se divide otra vez.' },
      { text: '`4` y `1`', concept: 'js-acumular', why: '`total += i` va sumando: es un acumulador, no un contador.' },
    ],
    explain: ['El for suma 1 + 2 + 3 + 4 = 10.', 'n pasa por 10, 5, 2.5, 1.25 y 0.625; con 0.625 ya no es mayor que 1.'],
  },
  'js-bucle-complete': {
    id: 'js-bucle-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: 'Bucles',
    title: 'Cuenta atrás', difficulty: 1, xp: 15, concepts: ['js-bucles'],
    statement: 'Completa las tres partes del `for` para hacer la cuenta atrás de un cohete:',
    expected: '5\n4\n3\n2\n1\n¡Despegue!',
    starter: 'for (let i = ___; ___; ___) {\n  console.log(i);\n}\nconsole.log("¡Despegue!");',
    spec: {
      blanks: true,
      cases: [{ label: 'Cuenta atrás', out_lines: ['5', '4', '3', '2', '1', '¡Despegue!'] }],
      misconceptions: [{ out_lines: ['5', '4', '3', '2', '1', '0', '¡Despegue!'], title: 'Sobra el 0', msg: 'La cuenta acaba en 1: la condición debe dejar fuera el 0.' }],
    },
    hints: [
      { level: 'Orientación', text: 'Empieza en 5, sigue mientras quede algo y va restando.' },
      { level: 'Razonamiento', text: '¿Hasta qué número tiene que llegar? ¿Cómo se resta 1?' },
      { level: 'Pseudocódigo', text: 'i empieza en 5; sigue mientras i >= 1; tras cada vuelta, i baja 1', pre: true },
      { level: 'Ayuda técnica', text: '`let i = 5; i >= 1; i--` (o `i > 0`).' },
    ],
    solution: { code: 'for (let i = 5; i >= 1; i--) {\n  console.log(i);\n}\nconsole.log("¡Despegue!");', explanation: 'Un for puede contar hacia atrás con `i--`.' },
    wrongs: [{ code: 'for (let i = 5; i >= 0; i--) {\n  console.log(i);\n}\nconsole.log("¡Despegue!");', category: 'comprension' }],
  },
  'js-bucle-build': {
    id: 'js-bucle-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'Bucles',
    title: 'El contador de vocales', difficulty: 2, xp: 25, concepts: ['js-bucles', 'js-acumular'],
    statement: 'Pide una frase (sin tildes) con `prompt()` y cuenta cuántas **vocales** tiene, sean mayúsculas o minúsculas. Muestra `Vocales: 4`.',
    expected: 'Vocales: 4   (con "Hola Mundo")',
    starter: '',
    spec: {
      cases: [
        { label: '"Hola Mundo"', stdin: ['Hola Mundo'], out_lines: ['Vocales: 4'] },
        { label: '"JavaScript"', stdin: ['JavaScript'], out_lines: ['Vocales: 3'] },
        { label: 'Mayúsculas: "AEIOU xyz"', stdin: ['AEIOU xyz'], out_lines: ['Vocales: 5'] },
        { label: 'Sin vocales: "xyz"', stdin: ['xyz'], out_lines: ['Vocales: 0'] },
      ],
      misconceptions: [{ out_lines: ['Vocales: 0'], title: 'Las mayúsculas cuentan', msg: 'Las vocales en mayúscula también cuentan: pasa cada letra a minúscula antes de comprobarla.' }],
      logic_msg: 'Recorre la frase letra a letra; si la letra (en minúscula) está en "aeiou", suma 1 al contador.',
    },
    hints: [
      { level: 'Orientación', text: 'Un contador que empieza en 0, un bucle que recorre las letras y un if.' },
      { level: 'Razonamiento', text: '¿Cómo saber si una letra es vocal? `"aeiou".includes(letra)` dice si está en ese texto.' },
      { level: 'Pseudocódigo', text: 'cuenta ← 0\npara cada letra de la frase:\n  si "aeiou" contiene minúscula(letra): cuenta + 1\nmostrar cuenta', pre: true },
      { level: 'Ayuda técnica', text: '`for (const letra of frase) { if ("aeiou".includes(letra.toLowerCase())) cuenta++; }`' },
    ],
    solution: { code: 'const frase = prompt("Frase: ");\nlet cuenta = 0;\nfor (const letra of frase) {\n  if ("aeiou".includes(letra.toLowerCase())) {\n    cuenta++;\n  }\n}\nconsole.log("Vocales:", cuenta);', explanation: 'Un contador fuera del bucle, que sube cada vez que la letra es una vocal.' },
    wrongs: [{ code: 'const frase = prompt("Frase: ");\nlet cuenta = 0;\nfor (const letra of frase) {\n  if ("aeiou".includes(letra)) {\n    cuenta++;\n  }\n}\nconsole.log("Vocales:", cuenta);', category: 'comprension' }],
  },
  // ---------- Reto del módulo
  'js-reto-adivina': {
    id: 'js-reto-adivina', type: 'code', variant: 'build', kindLabel: 'Reto del módulo', topic: 'Bucles',
    title: 'Adivina el número', difficulty: 3, xp: 50, concepts: ['js-bucles', 'js-if', 'js-acumular'],
    unlock: { any: ['js-if-build', 'js-log-build', 'js-bucle-complete', 'js-bucle-build'], count: 2, text: 'Supera al menos 2 actividades del módulo 3' },
    statement: 'Un juego para dos: una persona escribe el **número secreto** (primer `prompt()`) y la otra tiene **hasta 10 intentos** para adivinarlo (un `prompt()` por intento). Tras cada intento fallido, muestra `Más alto` o `Más bajo`.\n\n- Si acierta: `¡Correcto! Lo has adivinado en 3 intentos` (con el número de intentos usado) y el juego acaba.\n- Si gasta los 10 sin acertar: `Sin intentos. El número era 37`.',
    expected: 'Más bajo\nMás alto\n¡Correcto! Lo has adivinado en 3 intentos   (secreto 37: 50, 25, 37)',
    starter: '',
    spec: {
      cases: [
        { label: 'Acierta al tercer intento', stdin: ['37', '50', '25', '37'], out_lines: ['Más bajo', 'Más alto', '¡Correcto! Lo has adivinado en 3 intentos'] },
        { label: 'Acierta a la primera', stdin: ['8', '8'], out_lines: ['¡Correcto! Lo has adivinado en 1 intentos'] },
        { label: 'Gasta los 10 intentos', stdin: ['37', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], out_lines: ['Más alto', 'Más alto', 'Más alto', 'Más alto', 'Más alto', 'Más alto', 'Más alto', 'Más alto', 'Más alto', 'Más alto', 'Sin intentos. El número era 37'] },
        { label: 'Acierta en el último intento', stdin: ['5', '9', '9', '9', '9', '9', '9', '9', '9', '9', '5'], out_lines: ['Más bajo', 'Más bajo', 'Más bajo', 'Más bajo', 'Más bajo', 'Más bajo', 'Más bajo', 'Más bajo', 'Más bajo', '¡Correcto! Lo has adivinado en 10 intentos'] },
      ],
      logic_msg: 'Un bucle de hasta 10 intentos: en cada uno pide un número y compáralo; si acierta, muestra el mensaje y sal con `break`. Al final, si no acertó, el mensaje de derrota.',
    },
    hints: [
      { level: 'Orientación', text: 'Necesitas un bucle de como mucho 10 vueltas y una forma de saber, al acabar, si se acertó.' },
      { level: 'Razonamiento', text: 'Una variable `acertado` que empieza en false te dice al final si hay que mostrar la derrota. Recuerda convertir con `Number()`.' },
      { level: 'Pseudocódigo', text: 'secreto ← número(prompt)\nacertado ← falso\npara intento de 1 a 10:\n  n ← número(prompt)\n  si n === secreto: mensaje de acierto; acertado ← verdadero; salir\n  si no, si n < secreto: "Más alto"\n  si no: "Más bajo"\nsi no acertado: mensaje de derrota', pre: true },
      { level: 'Ayuda técnica', text: '`for (let intento = 1; intento <= 10; intento++) { … break; … }` y `if (!acertado) { … }`.' },
    ],
    solution: { code: 'const secreto = Number(prompt("Número secreto: "));\nlet acertado = false;\nfor (let intento = 1; intento <= 10; intento++) {\n  const n = Number(prompt(`Intento ${intento}: `));\n  if (n === secreto) {\n    console.log(`¡Correcto! Lo has adivinado en ${intento} intentos`);\n    acertado = true;\n    break;\n  } else if (n < secreto) {\n    console.log("Más alto");\n  } else {\n    console.log("Más bajo");\n  }\n}\nif (!acertado) {\n  console.log(`Sin intentos. El número era ${secreto}`);\n}', explanation: 'El for limita los intentos; `break` acaba el juego al acertar y la variable `acertado` decide el mensaje final.' },
  },
};

export const REVIEW_M3 = [
  { id: 'js-r-else', concept: 'js-if', mode: 'text', code: 'const t = 18;\nif (t > 25) {\n  console.log("calor");\n} else if (t > 15) {\n  console.log("templado");\n} else {\n  console.log("frío");\n}', answer: 'templado', question: '¿Qué muestra este programa?', explain: '18 no es > 25, pero sí > 15.' },
  { id: 'js-r-falsy', concept: 'js-if', mode: 'choice', question: '¿Cuál de estos valores es **falso** en un if?', options: [{ text: '`""`', correct: true }, { text: '`"no"`' }, { text: '`[]`' }], explain: 'El texto vacío es falso; cualquier texto con algo es verdadero.' },
  { id: 'js-r-or', concept: 'js-logicos', mode: 'text', code: 'console.log(false || true, false && true);', answer: 'true false', question: '¿Qué muestra este programa?', explain: '`||` basta con uno; `&&` necesita los dos.' },
  { id: 'js-r-tern', concept: 'js-logicos', mode: 'text', code: 'const n = 3;\nconsole.log(n > 5 ? "grande" : "pequeño");', answer: 'pequeño', question: '¿Qué muestra este programa?', explain: '3 > 5 es falso: se elige el segundo valor.' },
  { id: 'js-r-break', concept: 'js-switch', mode: 'choice', question: 'En un switch, si un `case` no termina con `break`…', options: [{ text: 'se ejecutan también los casos siguientes', correct: true }, { text: 'da error' }, { text: 'se salta ese caso' }], explain: 'Sigue «de largo» hasta el siguiente `break`.' },
  { id: 'js-r-for', concept: 'js-bucles', mode: 'text', code: 'let s = "";\nfor (let i = 0; i < 3; i++) {\n  s += i;\n}\nconsole.log(s);', answer: '012', question: '¿Qué muestra este programa?', explain: '`s` es un texto: se le van pegando 0, 1 y 2.' },
  { id: 'js-r-while', concept: 'js-bucles', mode: 'choice', question: '¿Por qué un `while` puede no terminar nunca?', options: [{ text: 'Porque nada de dentro hace que la condición llegue a ser falsa', correct: true }, { text: 'Porque le falta un `break`' }, { text: 'Porque la condición es falsa desde el principio' }], explain: 'Si la condición no cambia, se repite para siempre.' },
];
