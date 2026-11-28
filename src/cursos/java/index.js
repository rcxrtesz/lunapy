// Curso de Java (prototipo): temario completo y la lección 1.1 con actividades reales.
// Java 8 real en el navegador: CheerpJ (máquina virtual) + ECJ (compilador). Ver engine/java.js.

const main = (cuerpo, imports = '') => `${imports}public class Main {\n    public static void main(String[] args) {\n${cuerpo.split('\n').map((l) => `        ${l}`).join('\n')}\n    }\n}`;

export const CONCEPTS = {
  'java-estructura': { name: 'Clase Main y método main', short: 'Estructura' },
  'java-tipos': { name: 'Variables con tipo: int, double, String', short: 'Tipos' },
  'java-salida': { name: 'Mostrar resultados con System.out', short: 'Salida' },
  'java-scanner': { name: 'Leer datos con Scanner', short: 'Scanner' },
  'java-errores': { name: 'Errores de compilación y de ejecución', short: 'Errores' },
};

export const MODULES = [
  {
    id: 'java-m1', num: 1, title: 'Primer programa, tipos y variables', book: ['Oracle · The Java Tutorials · Language Basics'], cisco: '',
    objectives: ['Entender la estructura de un programa Java', 'Declarar variables con su tipo', 'Leer datos con Scanner'],
    prerequisites: ['Ninguno (recomendado: haber programado algo en Python)'],
    lessons: [
      { id: 'java-primer-programa', title: 'Tu primer programa y los tipos' },
      { title: 'Operadores y conversiones de tipo' },
      { title: 'Leer datos con Scanner' },
    ],
  },
  { id: 'java-m2', num: 2, title: 'Control de flujo', book: ['Language Basics · Control Flow'], cisco: '', objectives: ['if / else y switch', 'for, while y do-while'], prerequisites: ['Módulo 1'], lessons: [{ title: 'Decisiones' }, { title: 'Bucles' }] },
  { id: 'java-m3', num: 3, title: 'Métodos', book: ['Classes and Objects · Methods'], cisco: '', objectives: ['Definir métodos estáticos', 'Parámetros, return y sobrecarga'], prerequisites: ['Módulo 2'], lessons: [{ title: 'Métodos estáticos' }, { title: 'Sobrecarga' }] },
  { id: 'java-m4', num: 4, title: 'Arrays y String', book: ['Language Basics · Arrays'], cisco: '', objectives: ['Arrays de tamaño fijo', 'Métodos de String', 'Recorridos'], prerequisites: ['Módulo 3'], lessons: [{ title: 'Arrays' }, { title: 'Trabajar con String' }] },
  { id: 'java-m5', num: 5, title: 'Clases y objetos', book: ['Classes and Objects'], cisco: '', objectives: ['Atributos, constructores y métodos', 'Encapsulación'], prerequisites: ['Módulo 4'], lessons: [{ title: 'Tu primera clase' }, { title: 'Encapsulación: private y getters' }] },
  { id: 'java-m6', num: 6, title: 'Herencia, interfaces y polimorfismo', book: ['Interfaces and Inheritance'], cisco: '', objectives: ['extends e interfaces', 'Polimorfismo'], prerequisites: ['Módulo 5'], lessons: [{ title: 'Herencia' }, { title: 'Interfaces' }] },
  { id: 'java-m7', num: 7, title: 'Colecciones y excepciones', book: ['Collections · Exceptions'], cisco: '', objectives: ['ArrayList y HashMap', 'try / catch'], prerequisites: ['Módulo 6'], lessons: [{ title: 'ArrayList y HashMap' }, { title: 'Excepciones' }] },
  { id: 'java-m8', num: 8, title: 'Proyecto: gestor orientado a objetos', book: ['Proyecto integrador'], cisco: '', objectives: ['Diseñar varias clases que colaboran'], prerequisites: ['Módulos 1–7'], lessons: [{ title: 'Proyecto final' }] },
];

const L1 = {
  id: 'java-primer-programa', moduleId: 'java-m1', code: '1.1', title: 'Tu primer programa y los tipos', minutes: 30, bonusXp: 25,
  teaser: 'Java es más estricto que Python: todo vive dentro de una clase y cada variable tiene un tipo. Esa disciplina tiene premio: muchos errores se detectan antes de ejecutar.',
  celebration: 'Ya sabes escribir un programa Java, declarar variables con su tipo y leer errores de compilación.',
  objectives: ['Reconocer la estructura class Main / main', 'Declarar variables int, double y String', 'Mostrar resultados con System.out.println', 'Distinguir error de compilación y de ejecución'],
  prerequisites: ['Ninguno'],
  steps: [
    {
      id: 'estructura', title: 'La estructura de un programa', concepts: ['java-estructura', 'java-salida'],
      blocks: [
        { type: 'p', text: 'En Java todo el código va dentro de una **clase**. El programa empieza a ejecutarse en el método **main**. Por ahora tómalo como una plantilla: escribirás tus instrucciones dentro de las llaves de `main`.' },
        { type: 'code', run: true, code: main('System.out.println("Hola, Luna");\nSystem.out.println(2 + 3);') },
        { type: 'more', summary: 'Qué significa cada palabra', items: ['`public class Main`: la clase se llama Main (como el archivo Main.java).', '`public static void main(String[] args)`: el punto de entrada del programa.', '`System.out.println(…)`: muestra algo y salta de línea (como `print` de Python).', 'Cada instrucción termina en `;` y los bloques van entre llaves `{ }`.'] },
        { type: 'callout', tone: 'info', title: 'Compilar y ejecutar', text: 'Al pulsar Ejecutar pasan dos cosas: el **compilador** traduce tu código y comprueba que está bien escrito y que los tipos encajan; después la **máquina virtual de Java** lo ejecuta. Todo ocurre aquí, en tu navegador.' },
        {
          type: 'check', id: 'java-q-main', concept: 'java-estructura', mode: 'choice',
          question: '¿Dónde empieza a ejecutarse un programa Java?',
          options: [
            { text: 'En el método main', correct: true },
            { text: 'En la primera línea del archivo', why: 'En Java no: el programa siempre arranca en `main`.' },
            { text: 'En el import', why: 'import solo indica qué clases vas a usar.' },
          ],
        },
      ],
    },
    {
      id: 'tipos', title: 'Variables con tipo', concepts: ['java-tipos'],
      blocks: [
        { type: 'p', text: 'En Java, al declarar una variable dices su **tipo**: `int` (entero), `double` (decimal), `String` (texto, con S mayúscula) o `boolean`. Después solo podrá guardar valores de ese tipo.' },
        { type: 'code', run: true, code: main('String nombre = "Lucía";\nint edad = 18;\ndouble altura = 1.65;\nedad = edad + 1;\nSystem.out.println(nombre + " tiene " + edad + " años y mide " + altura);') },
        { type: 'code', run: true, title: 'Ejecuta y lee el error', code: main('int edad = "dieciocho";\nSystem.out.println(edad);') },
        { type: 'callout', tone: 'tip', title: 'Si vienes de Python', text: 'En Python `edad = "dieciocho"` es válido; en Java el compilador lo rechaza **antes de ejecutar**. Es más trabajo al escribir, pero menos sorpresas al ejecutar.' },
        {
          type: 'check', id: 'java-q-tipo', concept: 'java-tipos', mode: 'choice',
          question: '¿Qué tipo usarías para guardar el precio 19.99?',
          options: [
            { text: '`double`', correct: true },
            { text: '`int`', why: 'int solo guarda enteros: el compilador no te dejará guardar 19.99.' },
            { text: '`String`', why: 'Podrías, pero entonces sería texto y no podrías hacer cuentas con él.' },
          ],
        },
        {
          type: 'check', id: 'java-q-division', concept: 'java-tipos', mode: 'text',
          question: 'Predice: ¿qué mostrará?', code: main('int a = 7;\nint b = 2;\nSystem.out.println(a / b);'), answer: '3',
          explain: 'Entre dos `int`, `/` hace división **entera**: 7 / 2 → 3. Con `7.0 / 2` daría 3.5.',
        },
      ],
    },
    {
      id: 'errores', title: 'Dos familias de errores', concepts: ['java-errores'],
      blocks: [
        { type: 'p', text: 'Los **errores de compilación** impiden que el programa empiece (falta un `;`, un tipo no encaja…). Los **errores de ejecución** aparecen mientras se ejecuta (dividir entre cero, salirse de un array…).' },
        { type: 'code', run: true, title: 'Falta un punto y coma', code: main('System.out.println("Hola")') },
        { type: 'code', run: true, title: 'string con minúscula', code: main('string nombre = "Ana";\nSystem.out.println(nombre);') },
        { type: 'code', run: true, title: 'División entre cero', code: main('int total = 10;\nint personas = 0;\nSystem.out.println("Antes de dividir");\nSystem.out.println(total / personas);') },
      ],
    },
    { id: 'a1', activity: 'java-predict' },
    { id: 'a2', activity: 'java-complete' },
    { id: 'a3', activity: 'java-fix' },
    { id: 'a4', activity: 'java-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Todo va dentro de `public class Main`, y el programa empieza en `main`.',
    'Cada variable tiene un tipo: `int`, `double`, `String`, `boolean`.',
    'Entre dos `int`, `/` es división entera.',
    'El compilador detecta muchos errores antes de ejecutar; otros solo aparecen al ejecutar.',
  ],
};

export const LESSONS = [L1];

const TOPIC = 'Tipos';

export const ACTIVITIES = {
  'java-predict': {
    id: 'java-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: TOPIC,
    title: 'La media engañosa', difficulty: 2, xp: 10, concepts: ['java-tipos'],
    prompt: 'Tres notas enteras. **¿Qué mostrará el programa?**',
    code: main('int a = 7, b = 8, c = 8;\ndouble media = (a + b + c) / 3;\nSystem.out.println(media);'),
    options: [
      { text: '7.0', correct: true },
      { text: '7.666666666666667', concept: 'java-tipos', why: '`(a + b + c) / 3` se calcula **entre enteros** (23 / 3 → 7) y solo después se guarda en un double. Para que salga 7.67 tendrías que dividir entre `3.0`.' },
      { text: '7', concept: 'java-tipos', why: 'El resultado se guarda en un `double`, así que se muestra con decimal: 7.0.' },
      { text: 'Un error de compilación', concept: 'java-tipos', why: 'Guardar un int en un double está permitido (cabe sin perder nada).' },
    ],
    explain: ['a + b + c = 23 (int).', '23 / 3 entre enteros = 7: se descarta la parte decimal.', 'Al guardar 7 en un double se convierte en 7.0.'],
  },
  'java-complete': {
    id: 'java-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: TOPIC,
    title: 'La ficha del producto', difficulty: 1, xp: 15, concepts: ['java-tipos', 'java-salida'],
    statement: 'Completa los tipos (`___`) para que el programa compile y muestre **exactamente**:',
    expected: 'Camiseta: 3 x 12.5 = 37.5',
    starter: main('___ producto = "Camiseta";\n___ unidades = 3;\n___ precio = 12.5;\nSystem.out.println(producto + ": " + unidades + " x " + precio + " = " + unidades * precio);'),
    spec: {
      blanks: true,
      cases: [{ label: 'Salida esperada', out_lines: ['Camiseta: 3 x 12.5 = 37.5'] }],
      misconceptions: [{ out_lines: ['Camiseta: 3.0 x 12.5 = 37.5'], title: 'Casi', msg: 'Las unidades son un número **entero**: si las declaras como double se muestran como 3.0.' }],
    },
    hints: [
      { level: 'Orientación', text: 'Un texto, un entero y un decimal: ¿qué tipo corresponde a cada uno?' },
      { level: 'Razonamiento', text: 'El tipo de texto en Java empieza por mayúscula.' },
      { level: 'Pseudocódigo', text: 'texto producto\nentero unidades\ndecimal precio', pre: true },
      { level: 'Ayuda técnica', text: '`String`, `int` y `double`.' },
    ],
    solution: { code: main('String producto = "Camiseta";\nint unidades = 3;\ndouble precio = 12.5;\nSystem.out.println(producto + ": " + unidades + " x " + precio + " = " + unidades * precio);'), explanation: 'Cada variable se declara con el tipo del valor que guarda.' },
  },
  'java-fix': {
    id: 'java-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: TOPIC,
    title: 'El reparto de pizza', difficulty: 2, xp: 20, concepts: ['java-tipos', 'java-errores'],
    statement: 'Queremos repartir 10 porciones entre 4 personas y mostrar cuántas tocan a cada una **con decimales**. El programa **compila y se ejecuta**, pero el resultado es incorrecto. Encuentra el error de lógica.',
    expected: 'A cada persona: 2.5',
    starter: main('int porciones = 10;\nint personas = 4;\ndouble cada = porciones / personas;\nSystem.out.println("A cada persona: " + cada);'),
    spec: {
      cases: [{ label: 'Reparto correcto', out_lines: ['A cada persona: 2.5'] }],
      misconceptions: [{ out_lines: ['A cada persona: 2.0'], title: 'Sigue siendo división entera', msg: 'Guardar el resultado en un double no basta: la división ya se ha hecho entre dos int. Convierte uno de los dos **antes** de dividir.' }],
    },
    hints: [
      { level: 'Orientación', text: 'Ejecuta: sale 2.0. ¿Dónde se pierde el 0.5?' },
      { level: 'Razonamiento', text: 'Java decide el tipo de la división mirando los operandos, no la variable donde se guarda.' },
      { level: 'Pseudocódigo', text: 'cada ← (decimal) porciones / personas', pre: true },
      { level: 'Ayuda técnica', text: '`(double) porciones / personas`, o declara `double porciones = 10;`.' },
    ],
    solution: { code: main('int porciones = 10;\nint personas = 4;\ndouble cada = (double) porciones / personas;\nSystem.out.println("A cada persona: " + cada);'), explanation: 'Con un operando double, la división ya no es entera.' },
  },
  'java-build': {
    id: 'java-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: TOPIC,
    title: 'Conversor de temperatura', difficulty: 2, xp: 25, concepts: ['java-scanner', 'java-tipos'],
    statement: 'Lee una temperatura en grados Celsius con `Scanner` (`nextDouble()`) y muestra su equivalencia en Fahrenheit: `F = C × 9 / 5 + 32`.\n\nFormato: `25.0 C = 77.0 F`',
    expected: '25.0 C = 77.0 F   (si escribes 25)',
    starter: 'import java.util.Scanner;\n\n' + main('Scanner sc = new Scanner(System.in);\n// Lee la temperatura y muestra el resultado\n'),
    spec: {
      cases: [
        { label: '25 °C', stdin: ['25'], out_lines: ['25.0 C = 77.0 F'] },
        { label: '0 °C', stdin: ['0'], out_lines: ['0.0 C = 32.0 F'] },
        { label: '-40 °C', stdin: ['-40'], out_lines: ['-40.0 C = -40.0 F'] },
      ],
      must: [{ re: 'nextDouble\\s*\\(', msg: 'Lee la temperatura con `sc.nextDouble()`.' }],
      misconceptions: [{ out_lines: ['25.0 C = 57.0 F'], title: 'División entera', msg: '`9 / 5` entre enteros da 1. Escribe `9.0 / 5` o multiplica primero: `c * 9 / 5`.' }],
      logic_msg: 'Comprueba la fórmula con 0 °C: debería dar 32 °F.',
    },
    hints: [
      { level: 'Orientación', text: 'Leer → calcular → mostrar.' },
      { level: 'Razonamiento', text: 'Cuidado con `9 / 5`: entre enteros vale 1.' },
      { level: 'Pseudocódigo', text: 'c ← leer decimal\nf ← c * 9 / 5 + 32\nmostrar c + " C = " + f + " F"', pre: true },
      { level: 'Ayuda técnica', text: '`double c = sc.nextDouble();` y luego `double f = c * 9 / 5 + 32;`' },
    ],
    solution: { code: 'import java.util.Scanner;\n\n' + main('Scanner sc = new Scanner(System.in);\ndouble c = sc.nextDouble();\ndouble f = c * 9 / 5 + 32;\nSystem.out.println(c + " C = " + f + " F");'), explanation: 'Como c es double, `c * 9 / 5` se calcula con decimales.' },
  },
};

export const REVIEW_ITEMS = [
  { id: 'java-r-div', concept: 'java-tipos', mode: 'text', code: main('System.out.println(9 / 2);'), answer: '4', question: '¿Qué muestra este programa?', explain: 'Entre dos int, `/` es división entera.' },
  { id: 'java-r-string', concept: 'java-tipos', mode: 'choice', question: '¿Cómo se escribe el tipo de texto en Java?', options: [{ text: 'String', correct: true }, { text: 'string' }, { text: 'str' }], explain: 'Con S mayúscula: es una clase.' },
];

export const MAPA = {
  intro: 'Ocho módulos de Java, de la primera línea a la programación orientada a objetos y las colecciones. Basado en The Java Tutorials de Oracle.',
  estado: 'Prototipo: el módulo 1 tiene su primera lección completa; el resto del temario está planificado.',
};

export const LAB = {
  intro: 'Java 8 real compilado y ejecutado en tu navegador (CheerpJ + compilador ECJ de Eclipse), con límite de tiempo. Si usas Scanner, la consola te pedirá los datos. La primera vez tarda unos segundos en prepararse.',
  ejemplos: [
    { name: 'Mi primer programa', code: main('// Escribe tu código aquí y pulsa Ejecutar (o Ctrl+Intro)\nString nombre = "Java";\nSystem.out.println("Hola, " + nombre);') + '\n' },
    { name: 'Saludo con Scanner', code: 'import java.util.Scanner;\n\n' + main('Scanner sc = new Scanner(System.in);\nSystem.out.print("¿Cómo te llamas? ");\nString nombre = sc.nextLine();\nSystem.out.print("¿Cuántos años tienes? ");\nint edad = sc.nextInt();\nSystem.out.println("Hola, " + nombre + ". Dentro de 10 años tendrás " + (edad + 10));') + '\n' },
    { name: 'Una clase', code: 'class Moto {\n    String modelo;\n    int cc;\n\n    Moto(String modelo, int cc) {\n        this.modelo = modelo;\n        this.cc = cc;\n    }\n\n    String ficha() {\n        return modelo + " (" + cc + " cc)";\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Moto m = new Moto("Vespa", 125);\n        System.out.println(m.ficha());\n    }\n}\n' },
    { name: 'Provoca un error', code: main('int[] notas = {7, 9, 5};\nfor (int i = 0; i <= notas.length; i++) {\n    System.out.println(notas[i]);\n}') + '\n' },
  ],
  chuleta: [
    ['int x = 5;', 'entero'],
    ['double p = 2.5;', 'decimal'],
    ['String s = "hola";', 'texto (S mayúscula)'],
    ['System.out.println(x);', 'muestra y salta de línea'],
    ['new Scanner(System.in)', 'leer datos: nextInt(), nextDouble(), nextLine()'],
    ['(double) a / b', 'división con decimales entre enteros'],
  ],
};
