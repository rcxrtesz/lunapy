// JavaScript · Módulo 8 · Asincronía, errores y proyecto final.
// MDN «Asynchronous JavaScript» (promesas, async/await), «Network requests with fetch» y
// «JavaScript debugging and error handling»; javascript.info «Promises, async/await». Cierra
// con un proyecto que reúne todo el curso, como los de The Odin Project.
//
// fetch() usa una API de práctica incluida en Moonix (https://api.moonix.test, ver
// engine/js-pagina.js): responde siempre lo mismo, sin conexión y sin salir de tu navegador.
import { doc, conPaginas } from './comun.js';

export const CONCEPTS_M8 = {
  'js-async': { name: 'Código asíncrono y setTimeout', short: 'Asincronía' },
  'js-promesas': { name: 'Promesas y async/await', short: 'Promesas' },
  'js-fetch': { name: 'Pedir datos con fetch', short: 'fetch' },
  'js-try': { name: 'try/catch y lanzar errores', short: 'try/catch' },
  'js-proyecto': { name: 'Planificar y construir una app', short: 'Proyecto' },
};

const API = 'https://api.moonix.test';

// ===================================================================== 8.1
const L_ASYNC = {
  id: 'js-async', moduleId: 'js-m8', code: '8.1', title: 'Promesas y async/await', minutes: 30, bonusXp: 30,
  teaser: 'Pedir datos a un servidor tarda. Si el programa se quedara parado esperando, la página se congelaría. Por eso JavaScript sabe esperar sin bloquearse: es la asincronía.',
  celebration: 'Ya entiendes el código asíncrono y sabes esperar resultados con promesas y async/await.',
  objectives: ['Entender qué es el código asíncrono', 'Programar algo para más tarde con setTimeout', 'Usar promesas con then y catch', 'Escribir funciones async y esperar con await'],
  prerequisites: ['Módulo 7 · Lección 4.3 (callbacks)'],
  steps: [
    {
      id: 'esperar', title: 'Esperar sin bloquear', concepts: ['js-async'],
      blocks: [
        { type: 'p', text: '`setTimeout(callback, ms)` ejecuta el callback **dentro de** unos milisegundos. Mientras tanto, el programa **sigue**: no se queda parado. Ese es el comportamiento **asíncrono**.' },
        { type: 'trace', code: 'console.log("Pongo el arroz a hervir");\nsetTimeout(() => {\n  console.log("¡El arroz está listo!");\n}, 500);\nconsole.log("Mientras, corto la verdura");' },
        { type: 'p', text: 'Fíjate en el orden de la salida: la última línea sale **antes** que el arroz. JavaScript no espera al temporizador: deja el callback apuntado y sigue con lo siguiente, igual que hacen los eventos de un clic.' },
        {
          type: 'check', id: 'js-q-timeout', concept: 'js-async', mode: 'text',
          question: '¿Qué mostrará?', code: 'setTimeout(() => console.log("1"), 100);\nsetTimeout(() => console.log("2"), 0);\nconsole.log("3");', answer: '3\n2\n1',
          explain: 'Primero lo normal («3»); después, los temporizadores por orden de tiempo: 0 ms y 100 ms.',
        },
      ],
    },
    {
      id: 'promesas', title: 'Promesas', concepts: ['js-promesas'],
      blocks: [
        { type: 'p', text: 'Una **promesa** representa un resultado que **todavía no está**: un pedido en la cocina. Más tarde se **cumple** (con un valor) o se **rechaza** (con un error). Con `.then(f)` dices qué hacer con el valor y con `.catch(f)`, qué hacer si falla.' },
        { type: 'code', run: true, code: 'function pedirPizza(sabor) {\n  return new Promise((resolve, reject) => {\n    setTimeout(() => {\n      if (sabor === "piña") reject(new Error("No hacemos pizza de piña"));\n      else resolve(`Pizza de ${sabor} 🍕`);\n    }, 300);\n  });\n}\n\npedirPizza("queso")\n  .then((pizza) => console.log("Llega:", pizza))\n  .catch((e) => console.log("Problema:", e.message));\npedirPizza("piña")\n  .then((pizza) => console.log("Llega:", pizza))\n  .catch((e) => console.log("Problema:", e.message));\nconsole.log("Pedidos hechos");' },
        { type: 'more', summary: 'Crear una promesa', items: ['`new Promise((resolve, reject) => { … })` crea una promesa. Dentro, llamas a `resolve(valor)` cuando hay resultado o a `reject(error)` si algo falla.', 'Casi nunca tendrás que crearlas: `fetch` y muchas funciones del navegador ya **devuelven** promesas. Lo habitual es **usarlas**.'] },
        {
          type: 'check', id: 'js-q-then', concept: 'js-promesas', mode: 'text',
          question: '¿Qué mostrará?', code: 'Promise.resolve(5)\n  .then((n) => n * 2)\n  .then((n) => console.log(n));\nconsole.log("primero");', answer: 'primero\n10',
          explain: 'Los `then` se ejecutan después del código normal, aunque la promesa ya esté cumplida. Cada `then` recibe lo que devolvió el anterior.',
        },
      ],
    },
    {
      id: 'await', title: 'async y await', concepts: ['js-promesas'],
      blocks: [
        { type: 'p', text: 'Encadenar `then` se vuelve difícil de leer. Con `async`/`await` el código asíncrono se escribe **como si fuera normal**: dentro de una función `async`, `await promesa` espera su resultado. Los errores se capturan con `try`/`catch` (lo verás a fondo en la lección 8.3).' },
        { type: 'trace', code: 'const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms));\n\nasync function receta() {\n  console.log("Batir los huevos");\n  await esperar(300);\n  console.log("Calentar la sartén");\n  await esperar(300);\n  console.log("¡Tortilla lista!");\n}\n\nreceta();\nconsole.log("(mientras, pongo la mesa)");' },
        { type: 'p', text: 'Si varias tareas no dependen unas de otras, `Promise.all([…])` las lanza **a la vez** y espera a que acaben todas: más rápido que esperarlas de una en una.' },
        { type: 'code', run: true, code: 'const tarda = (valor, ms) => new Promise((resolve) => setTimeout(() => resolve(valor), ms));\n\nasync function todo() {\n  const [a, b, c] = await Promise.all([tarda("🍞", 300), tarda("🧀", 200), tarda("🍅", 100)]);\n  console.log("Bocadillo:", a, b, c);\n}\ntodo();' },
        {
          type: 'check', id: 'js-q-await', concept: 'js-promesas', mode: 'choice',
          question: '¿Dónde se puede usar `await`?',
          options: [
            { text: 'Dentro de una función declarada con `async`', correct: true },
            { text: 'En cualquier función', why: 'En una función normal, `await` da un error de sintaxis.' },
            { text: 'Solo dentro de un `.then`', why: '`await` sustituye a `.then`; va dentro de funciones `async`.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'js-async-predict' },
    { id: 'a2', activity: 'js-async-complete' },
    { id: 'a3', activity: 'js-async-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Asíncrono: se deja apuntado para más tarde y el programa sigue.',
    '`setTimeout(f, ms)`: f se ejecuta más tarde.',
    'Una promesa se cumple (`then`) o se rechaza (`catch`).',
    '`async function` + `await promesa`; `Promise.all` para esperar varias a la vez.',
  ],
};

// ===================================================================== 8.2
const P_GATOS = doc('<h2>Gatos de la protectora</h2>\n<button id="cargar">Cargar gatos</button>\n<p id="estado"></p>\n<ul id="gatos"></ul>');

const L_FETCH = {
  id: 'js-fetch', moduleId: 'js-m8', code: '8.2', title: 'Pedir datos con fetch', minutes: 30, bonusXp: 30,
  teaser: 'El tiempo que hace, los mensajes nuevos, el catálogo de una tienda… Las webs piden datos a servidores sin recargar. La herramienta para hacerlo es fetch.',
  celebration: 'Ya sabes pedir datos a una API con fetch, comprobar la respuesta y mostrarlos en una página.',
  objectives: ['Pedir datos a una API con fetch', 'Leer la respuesta como JSON', 'Comprobar si ha ido bien con response.ok', 'Mostrar los datos recibidos en la página'],
  prerequisites: ['Lección 8.1 · Lección 6.3 (JSON)'],
  steps: [
    {
      id: 'fetch', title: 'Una petición', concepts: ['js-fetch'],
      blocks: [
        { type: 'p', text: '`fetch(url)` pide algo a un servidor y devuelve una **promesa** con la respuesta. La respuesta trae el cuerpo como texto, y `await respuesta.json()` lo convierte de JSON a datos de JavaScript.' },
        { type: 'callout', tone: 'tip', title: 'La API de práctica de Moonix', text: `En este curso, \`fetch\` usa una API de práctica que vive dentro de Moonix (\`${API}\`), así funciona sin conexión y responde siempre igual. Tiene \`/gatos\`, \`/gatos/1\` (2 y 3), \`/tiempo/madrid\` (oslo, lima), \`/frases\` y \`/tareas\`. En una web real, la dirección sería la de un servidor de verdad y el código, el mismo.` },
        { type: 'code', run: true, code: `async function verGatos() {\n  const respuesta = await fetch("${API}/gatos");\n  const gatos = await respuesta.json();\n  console.log("Hay", gatos.length, "gatos");\n  for (const g of gatos) {\n    console.log(\`\${g.nombre} (\${g.edad} años, \${g.color})\`);\n  }\n}\nverGatos();` },
        {
          type: 'check', id: 'js-q-json-fetch', concept: 'js-fetch', mode: 'choice',
          question: '¿Por qué hacen falta **dos** `await` (uno para fetch y otro para `json()`)?',
          options: [
            { text: 'Porque llegan por separado: primero la respuesta y después todo su contenido', correct: true },
            { text: 'Por costumbre: con uno bastaría', why: '`json()` también devuelve una promesa; sin `await`, tendrías la promesa, no los datos.' },
            { text: 'Porque fetch se ejecuta dos veces', why: 'La petición se hace una vez; lo que se espera dos veces son dos pasos distintos.' },
          ],
        },
      ],
    },
    {
      id: 'errores', title: 'Cuando algo va mal', concepts: ['js-fetch', 'js-try'],
      blocks: [
        { type: 'p', text: 'Una petición puede fallar de dos formas: el servidor responde que **no** (por ejemplo, 404 «no encontrado»: `respuesta.ok` es false y `respuesta.status` dice el código) o la petición ni siquiera llega (sin conexión: `fetch` lanza un error). Comprueba las dos.' },
        { type: 'code', run: true, code: `async function verGato(id) {\n  try {\n    const r = await fetch(\`${API}/gatos/\${id}\`);\n    if (!r.ok) {\n      console.log(\`Gato \${id}: error \${r.status}\`);\n      return;\n    }\n    const gato = await r.json();\n    console.log(\`Gato \${id}: \${gato.nombre}\`);\n  } catch (e) {\n    console.log("Sin conexión:", e.message);\n  }\n}\nverGato(1);\nverGato(99);` },
        {
          type: 'check', id: 'js-q-ok', concept: 'js-fetch', mode: 'choice',
          question: 'Pides una dirección que no existe y el servidor responde 404. ¿Qué pasa con `await fetch(url)`?',
          options: [
            { text: 'Devuelve una respuesta con `ok` a false y `status` 404', correct: true },
            { text: 'Lanza un error que hay que capturar con catch', why: 'fetch solo lanza un error si no hay respuesta (por ejemplo, sin conexión). Un 404 es una respuesta.' },
            { text: 'Devuelve undefined', why: 'Siempre devuelve una respuesta: hay que mirar `r.ok`.' },
          ],
        },
      ],
    },
    {
      id: 'pagina', title: 'Datos en la página', concepts: ['js-fetch'],
      blocks: [
        { type: 'p', text: 'Juntando todo: al pulsar un botón, se piden los datos, se avisa de que se está cargando y se pintan en la página.' },
        { type: 'code', run: true, title: 'Ejecuta y pulsa «Cargar gatos»', pagina: P_GATOS, code: `const estado = document.querySelector("#estado");\nconst lista = document.querySelector("#gatos");\n\ndocument.querySelector("#cargar").addEventListener("click", async () => {\n  estado.textContent = "Cargando…";\n  const r = await fetch("${API}/gatos");\n  const gatos = await r.json();\n  lista.replaceChildren();\n  for (const g of gatos) {\n    const li = document.createElement("li");\n    li.textContent = \`\${g.nombre} (\${g.edad} años)\`;\n    lista.append(li);\n  }\n  estado.textContent = \`\${gatos.length} gatos\`;\n});` },
      ],
    },
    { id: 'a1', activity: 'js-fetch-predict' },
    { id: 'a2', activity: 'js-fetch-complete' },
    { id: 'a3', activity: 'js-fetch-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`const r = await fetch(url)` y `const datos = await r.json()`.',
    'Comprueba `r.ok` (y `r.status`); un fallo de red se captura con try/catch.',
    'Avisa mientras carga y pinta los datos al llegar.',
  ],
};

// ===================================================================== 8.3
const L_DEPURAR = {
  id: 'js-depurar', moduleId: 'js-m8', code: '8.3', title: 'Errores y depuración', minutes: 25, bonusXp: 25,
  teaser: 'Todo programa falla alguna vez. La diferencia está en saber encontrar el fallo… y en que tu programa sepa qué hacer cuando algo sale mal.',
  celebration: 'Ya sabes capturar y lanzar errores, y tienes un método para encontrar fallos.',
  objectives: ['Capturar errores con try/catch/finally', 'Lanzar tus propios errores con throw', 'Validar datos antes de usarlos', 'Seguir un método para depurar'],
  prerequisites: ['Lección 8.2'],
  steps: [
    {
      id: 'try', title: 'try, catch y finally', concepts: ['js-try'],
      blocks: [
        { type: 'p', text: 'Si algo dentro de `try { … }` lanza un error, el programa no se detiene: salta al bloque `catch (e) { … }`, donde `e` es el error (`e.message` es su mensaje). `finally { … }` se ejecuta siempre, haya error o no.' },
        { type: 'trace', code: 'try {\n  console.log("Antes");\n  const datos = JSON.parse("esto no es JSON");\n  console.log("Esto no se verá");\n} catch (e) {\n  console.log("Algo ha fallado:", e.name);\n} finally {\n  console.log("Fin");\n}\nconsole.log("El programa sigue");' },
        {
          type: 'check', id: 'js-q-try', concept: 'js-try', mode: 'text',
          question: '¿Qué mostrará?', code: 'try {\n  console.log("a");\n  noExiste();\n  console.log("b");\n} catch (e) {\n  console.log("c");\n}\nconsole.log("d");', answer: 'a\nc\nd',
          explain: '`noExiste()` lanza un error: se salta «b», se ejecuta el catch y el programa sigue.',
        },
      ],
    },
    {
      id: 'throw', title: 'Lanzar tus propios errores', concepts: ['js-try'],
      blocks: [
        { type: 'p', text: 'Con `throw new Error("mensaje")` lanzas un error tú misma. Es la forma de que una función diga «con estos datos no puedo trabajar»: quien la llama decide qué hacer con `try`/`catch`.' },
        { type: 'code', run: true, code: 'function sacarDinero(saldo, cantidad) {\n  if (cantidad <= 0) throw new Error("La cantidad debe ser positiva");\n  if (cantidad > saldo) throw new Error("Saldo insuficiente");\n  return saldo - cantidad;\n}\n\nfor (const c of [20, 500, -5]) {\n  try {\n    console.log(`Sacas ${c} € → quedan ${sacarDinero(100, c)} €`);\n  } catch (e) {\n    console.log(`Sacas ${c} € → ${e.message}`);\n  }\n}' },
        {
          type: 'check', id: 'js-q-throw', concept: 'js-try', mode: 'choice',
          question: '¿Qué pasa si una función lanza un error con `throw` y nadie lo captura?',
          options: [
            { text: 'El programa se detiene y se muestra el error', correct: true },
            { text: 'La función devuelve undefined y sigue', why: '`throw` interrumpe la función; si nadie lo captura, para el programa.' },
            { text: 'Se ignora', why: 'Un error sin capturar nunca se ignora.' },
          ],
        },
      ],
    },
    {
      id: 'metodo', title: 'Un método para depurar', concepts: ['js-try'],
      blocks: [
        {
          type: 'more', summary: 'Cuando algo no funciona', items: [
            '1. **Lee el error**: título, mensaje y línea. Muchas veces ya dice qué pasa.',
            '2. **Reprodúcelo**: encuentra unos datos con los que siempre falla.',
            '3. **Mira los valores**: pon `console.log` antes de la línea que falla (o usa el paso a paso) y comprueba que cada variable vale lo que crees.',
            '4. **Divide**: comenta la mitad del código. ¿Sigue fallando? El fallo está en la otra mitad.',
            '5. **Cambia una sola cosa** cada vez y vuelve a probar.',
            '6. Si nada funciona, **explícaselo a alguien** (o a Lunakiri): al contarlo en voz alta, muchas veces lo ves.',
          ],
        },
        { type: 'p', text: 'En el navegador de verdad, la tecla **F12** abre las herramientas de desarrollo: una consola donde salen los `console.log` y los errores de cualquier web, y un depurador donde puedes parar el programa en una línea (con la palabra `debugger;`).' },
        { type: 'code', run: true, title: 'Encuentra el fallo con console.log', code: 'const precios = [10, 20, 30];\nlet total = 0;\nfor (let i = 0; i <= precios.length; i++) {\n  total += precios[i];\n}\nconsole.log("Total:", total);' },
        {
          type: 'check', id: 'js-q-nan', concept: 'js-try', mode: 'choice',
          question: 'El ejemplo muestra «Total: NaN». ¿Cuál es el fallo?',
          options: [
            { text: 'Con `<=` el bucle da una vuelta de más y suma `precios[3]`, que es undefined', correct: true },
            { text: '`total` debería empezar en 1', why: 'Un acumulador de sumas empieza en 0. El problema es el final del bucle.' },
            { text: 'Los precios deberían ser textos', why: 'Son números; el NaN sale de sumar undefined.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'js-err-predict' },
    { id: 'a2', activity: 'js-err-fix' },
    { id: 'a3', activity: 'js-err-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`try { … } catch (e) { … } finally { … }`; `e.message` es el mensaje.',
    '`throw new Error("…")` lanza un error propio.',
    'Depurar: leer el error, reproducirlo, mirar valores, dividir, cambiar una cosa cada vez.',
  ],
};

// ===================================================================== 8.4
const P_TAREAS = doc('<h1>Mis tareas</h1>\n<form id="nueva">\n  <input id="texto" placeholder="Nueva tarea">\n  <button>Añadir</button>\n</form>\n<p id="estado">Cargando…</p>\n<ul id="lista"></ul>\n<p id="contador"></p>', 'Mis tareas', '#lista li { cursor: pointer; padding: 4px 0; }');

const L_PROYECTO = {
  id: 'js-proyecto', moduleId: 'js-m8', code: '8.4', title: 'Proyecto final: la lista de tareas', minutes: 50, bonusXp: 60,
  teaser: 'Ha llegado el momento de juntarlo todo en una app de verdad: carga datos de una API, los muestra, reacciona a clics y formularios y se mantiene al día.',
  celebration: '¡Has construido una aplicación web completa con JavaScript! Datos, funciones, DOM, eventos y fetch, todo trabajando junto.',
  objectives: ['Planificar una app antes de programarla', 'Guardar el estado en un array y pintarlo con una función', 'Cargar los datos iniciales con fetch', 'Responder a formularios y clics manteniendo la página al día'],
  prerequisites: ['Módulos 1–7 · Lecciones 8.1 a 8.3'],
  steps: [
    {
      id: 'plan', title: 'Planificar', concepts: ['js-proyecto'],
      blocks: [
        { type: 'p', text: 'Antes de escribir código, piensa **qué** tiene que hacer la app. Esta es la lista de requisitos (la página ya está hecha, arriba):' },
        {
          type: 'more', summary: 'Requisitos de la lista de tareas', items: [
            '1. Al empezar, **carga** las tareas de `' + API + '/tareas` (cada una tiene `titulo` y `hecha`) y cambia `#estado` a «Tareas cargadas».',
            '2. **Pinta** un `li` por tarea dentro de `#lista`, con su título; las hechas llevan la clase `hecha`.',
            '3. `#contador` dice siempre cuántas quedan: «Pendientes: 2».',
            '4. El formulario **añade** una tarea pendiente al final (si el texto no está vacío) y vacía el campo.',
            '5. Al **pulsar** una tarea, cambia entre hecha y pendiente.',
          ],
        },
        { type: 'callout', tone: 'tip', title: 'La idea clave: estado y pintar', text: 'Guarda los datos en un **array** (el *estado*) y escribe **una** función `pintar()` que vacía la lista y la vuelve a construir desde el array, y actualiza el contador. Cada vez que algo cambia (cargar, añadir, pulsar), cambias el array y llamas a `pintar()`. Así la página nunca se desincroniza.' },
      ],
    },
    {
      id: 'patron', title: 'El patrón, en pequeño', concepts: ['js-proyecto'],
      blocks: [
        { type: 'p', text: 'Este ejemplo usa el mismo patrón con una lista de la compra: estado, `pintar()` y eventos que cambian el estado. Ejecútalo, añade productos y pulsa sobre ellos.' },
        { type: 'code', run: true, pagina: doc('<form id="f"><input id="c" placeholder="Producto"><button>Añadir</button></form>\n<ul id="l"></ul>\n<p id="n"></p>'), code: 'const compra = [{ nombre: "pan", cogido: false }];\nconst lista = document.querySelector("#l");\n\nfunction pintar() {\n  lista.replaceChildren();\n  compra.forEach((p, i) => {\n    const li = document.createElement("li");\n    li.textContent = p.nombre;\n    if (p.cogido) li.classList.add("hecha");\n    li.addEventListener("click", () => {\n      compra[i].cogido = !compra[i].cogido;\n      pintar();\n    });\n    lista.append(li);\n  });\n  document.querySelector("#n").textContent = `Faltan: ${compra.filter((p) => !p.cogido).length}`;\n}\n\ndocument.querySelector("#f").addEventListener("submit", (e) => {\n  e.preventDefault();\n  const campo = document.querySelector("#c");\n  if (campo.value.trim()) compra.push({ nombre: campo.value.trim(), cogido: false });\n  campo.value = "";\n  pintar();\n});\n\npintar();' },
        { type: 'p', text: 'Para el proyecto solo te falta un ingrediente: los datos iniciales llegan con `fetch`, así que el arranque va en una función `async` que espera los datos, los guarda en el estado y llama a `pintar()`.' },
      ],
    },
    { id: 'a1', activity: 'js-proyecto-app' },
    {
      id: 'siguiente', title: '¿Y ahora qué?', concepts: ['js-proyecto'],
      blocks: [
        { type: 'p', text: 'Has recorrido todo el JavaScript que necesita una web: variables, decisiones, bucles, funciones, arrays, objetos, JSON, DOM, eventos, asincronía y fetch. A partir de aquí:' },
        {
          type: 'more', summary: 'Caminos para seguir aprendiendo', items: [
            '**Practica con proyectos propios**: una calculadora, un juego de memoria, un cuestionario, un conversor de monedas…',
            '**Guarda datos** en el navegador con `localStorage` y aprende **clases** y **módulos** (javascript.info, parte 1).',
            '**MDN Web Docs** es la referencia: cada método que has usado tiene su página con ejemplos.',
            '**The Odin Project** (theodinproject.com) tiene un itinerario completo y gratuito con proyectos guiados.',
            'Más adelante: **frameworks** como React o Vue, que organizan este mismo patrón (estado → pintar) para apps grandes.',
          ],
        },
      ],
    },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Planifica los requisitos antes de programar.',
    'Estado en un array + una función `pintar()` que reconstruye la página.',
    'Cada evento cambia el estado y vuelve a pintar.',
    'Los datos iniciales llegan con `fetch` en una función `async`.',
  ],
};

export const LESSONS_M8 = [L_ASYNC, L_FETCH, L_DEPURAR, L_PROYECTO];

export const ACTIVITIES_M8 = conPaginas({
  // ---------- 8.1
  'js-async-predict': {
    id: 'js-async-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'Asincronía',
    title: 'El orden de las letras', difficulty: 3, xp: 10, concepts: ['js-async', 'js-promesas'],
    prompt: '**¿En qué orden** salen las letras?',
    code: 'console.log("A");\nsetTimeout(() => console.log("B"), 0);\nPromise.resolve().then(() => console.log("C"));\nconsole.log("D");',
    expectedOutput: 'A\nD\nC\nB',
    options: [
      { text: 'A, D, C, B', correct: true },
      { text: 'A, B, C, D', concept: 'js-async', why: 'Los callbacks (de setTimeout y de then) nunca interrumpen el código normal: A y D salen primero.' },
      { text: 'A, D, B, C', concept: 'js-promesas', why: 'Los `then` de las promesas tienen prioridad sobre los temporizadores, aunque sean de 0 ms.' },
      { text: 'A, C, D, B', concept: 'js-promesas', why: 'Aunque la promesa ya esté cumplida, su `then` espera a que acabe el código normal.' },
    ],
    explain: ['Primero todo el código normal: A y D.', 'Después, los `then` de las promesas: C.', 'Por último, los temporizadores: B.'],
  },
  'js-async-complete': {
    id: 'js-async-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: 'Asincronía',
    title: 'La cuenta atrás de verdad', difficulty: 2, xp: 15, concepts: ['js-promesas'],
    statement: 'Completa los `___` para que la cuenta atrás espere de verdad entre número y número (200 ms).',
    expected: '3\n2\n1\n¡Ya!',
    starter: 'function esperar(ms) {\n  return new ___((resolve) => setTimeout(___, ms));\n}\n\n___ function cuentaAtras() {\n  for (let i = 3; i >= 1; i--) {\n    console.log(i);\n    ___ esperar(200);\n  }\n  console.log("¡Ya!");\n}\n\ncuentaAtras();',
    spec: {
      blanks: true,
      cases: [{ label: 'Cuenta atrás', out_lines: ['3', '2', '1', '¡Ya!'] }],
      must: [{ re: 'await\\s+esperar', msg: 'Dentro del bucle hay que **esperar** a la promesa: `await esperar(200)`.', title: 'Falta esperar' }],
    },
    hints: [
      { level: 'Orientación', text: 'Una promesa que se cumple tras `ms`, y una función async que la espera en cada vuelta.' },
      { level: 'Razonamiento', text: 'setTimeout tiene que llamar a `resolve` (sin paréntesis: se pasa la función). Solo se puede usar `await` en una función `async`.' },
      { level: 'Pseudocódigo', text: 'esperar: nueva Promise que llama a resolve tras ms\ncuentaAtras es async y hace await esperar(200)', pre: true },
      { level: 'Ayuda técnica', text: '`Promise`, `resolve`, `async` y `await`.' },
    ],
    solution: { code: 'function esperar(ms) {\n  return new Promise((resolve) => setTimeout(resolve, ms));\n}\n\nasync function cuentaAtras() {\n  for (let i = 3; i >= 1; i--) {\n    console.log(i);\n    await esperar(200);\n  }\n  console.log("¡Ya!");\n}\n\ncuentaAtras();', explanation: '`esperar` devuelve una promesa que se cumple tras el tiempo indicado, y `await` pausa la función hasta entonces.' },
  },
  'js-async-build': {
    id: 'js-async-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'Asincronía',
    title: 'El carrito con precios lentos', difficulty: 3, xp: 25, concepts: ['js-promesas'],
    statement: 'La función `pedirPrecio(producto)` (ya está escrita) tarda un poco y devuelve una **promesa** con el precio. Escribe la función `async` **`total(productos)`**, que pide **a la vez** los precios de todos los productos de la lista (con `Promise.all`) y devuelve la suma.',
    expected: 'total(["pan", "leche"]) → 3',
    starter: 'const PRECIOS = { pan: 2, leche: 1, huevos: 3, cafe: 5 };\nconst pedirPrecio = (producto) => new Promise((resolve) => setTimeout(() => resolve(PRECIOS[producto]), 200));\n\n',
    spec: {
      cases: [
        { label: 'pan y leche', call: 'total(["pan", "leche"]).then((t) => console.log(t));', out_lines: ['3'] },
        { label: 'Los cuatro productos', call: 'total(["pan", "leche", "huevos", "cafe"]).then((t) => console.log(t));', out_lines: ['11'] },
        { label: 'Carrito vacío', call: 'total([]).then((t) => console.log(t));', out_lines: ['0'] },
      ],
      must: [{ re: 'Promise\\.all', msg: 'Pide los precios a la vez con `Promise.all`, en lugar de uno detrás de otro.', title: 'Usa Promise.all' }],
      misconceptions: [{ out_contains: 'Promise', title: 'Falta esperar', msg: 'Sale una promesa en lugar de un número: espera los precios con `await`.' }],
      logic_msg: '`const precios = await Promise.all(productos.map(pedirPrecio));` y después súmalos con reduce.',
    },
    hints: [
      { level: 'Orientación', text: 'Convierte la lista de productos en una lista de promesas, espera a todas y suma.' },
      { level: 'Razonamiento', text: '`productos.map(pedirPrecio)` da un array de promesas; `await Promise.all(…)` da el array de precios.' },
      { level: 'Pseudocódigo', text: 'async total(productos):\n  precios ← await Promise.all(promesa de cada producto)\n  devolver suma de precios', pre: true },
      { level: 'Ayuda técnica', text: '`return precios.reduce((s, p) => s + p, 0);`' },
    ],
    solution: { code: 'const PRECIOS = { pan: 2, leche: 1, huevos: 3, cafe: 5 };\nconst pedirPrecio = (producto) => new Promise((resolve) => setTimeout(() => resolve(PRECIOS[producto]), 200));\n\nasync function total(productos) {\n  const precios = await Promise.all(productos.map(pedirPrecio));\n  return precios.reduce((s, p) => s + p, 0);\n}', explanation: '`Promise.all` espera todas las promesas a la vez; después es un reduce normal.' },
  },
  // ---------- 8.2
  'js-fetch-predict': {
    id: 'js-fetch-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'fetch',
    title: 'Dos gatos', difficulty: 2, xp: 10, concepts: ['js-fetch'],
    prompt: 'En la API de práctica existen los gatos 1, 2 y 3. **¿Qué mostrará** el programa?',
    code: `async function info(id) {\n  const r = await fetch(\`${API}/gatos/\${id}\`);\n  if (!r.ok) return \`Gato \${id}: no existe (\${r.status})\`;\n  const g = await r.json();\n  return \`\${g.nombre} tiene \${g.edad} años\`;\n}\ninfo(2).then(console.log);\ninfo(9).then(console.log);`,
    expectedOutput: 'Sol tiene 5 años\nGato 9: no existe (404)',
    options: [
      { text: '`Sol tiene 5 años` y `Gato 9: no existe (404)`', correct: true },
      { text: '`Sol tiene 5 años` y un error', concept: 'js-fetch', why: 'Un 404 no lanza un error: es una respuesta con `ok` a false, y el programa la comprueba.' },
      { text: 'Dos promesas sin resolver', concept: 'js-promesas', why: '`.then(console.log)` espera al resultado de cada promesa y lo muestra.' },
      { text: '`Gato 9: no existe (404)` y `Sol tiene 5 años`', concept: 'js-fetch', why: 'Las dos peticiones tardan lo mismo y se hicieron en orden: primero llega la del gato 2.' },
    ],
    explain: ['El gato 2 existe: se lee su JSON.', 'El 9 no: la API responde 404 y la función devuelve el aviso.'],
  },
  'js-fetch-complete': {
    id: 'js-fetch-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: 'fetch',
    title: 'El tiempo', difficulty: 2, xp: 15, concepts: ['js-fetch'],
    statement: `Completa los \`___\` para que \`tiempo(ciudad)\` pida el tiempo de la ciudad a la API de práctica (\`${API}/tiempo/oslo\`) y lo muestre así:\n\n\`Oslo: -2 °C, nieve\``,
    expected: 'Oslo: -2 °C, nieve',
    starter: `async function tiempo(ciudad) {\n  const r = ___ ___(\`${API}/tiempo/\${ciudad}\`);\n  const datos = await r.___();\n  console.log(\`\${datos.ciudad}: \${datos.temperatura} °C, \${datos.cielo}\`);\n}`,
    spec: {
      blanks: true,
      cases: [
        { label: 'tiempo("oslo")', call: 'tiempo("oslo");', out_lines: ['Oslo: -2 °C, nieve'] },
        { label: 'tiempo("madrid")', call: 'tiempo("madrid");', out_lines: ['Madrid: 18 °C, soleado'] },
        { label: 'tiempo("lima")', call: 'tiempo("lima");', out_lines: ['Lima: 22 °C, nublado'] },
      ],
      misconceptions: [{ out_contains: 'undefined', title: 'Faltan los datos', msg: 'Sale undefined: ¿has esperado (`await`) a fetch y a `json()`?' }],
    },
    hints: [
      { level: 'Orientación', text: 'Esperar la respuesta de la petición y convertir su cuerpo de JSON.' },
      { level: 'Razonamiento', text: 'fetch devuelve una promesa: hay que esperarla. ¿Qué método convierte la respuesta en datos?' },
      { level: 'Pseudocódigo', text: 'r ← esperar fetch(url)\ndatos ← esperar r.json()', pre: true },
      { level: 'Ayuda técnica', text: '`await fetch(…)` y `r.json()`.' },
    ],
    solution: { code: `async function tiempo(ciudad) {\n  const r = await fetch(\`${API}/tiempo/\${ciudad}\`);\n  const datos = await r.json();\n  console.log(\`\${datos.ciudad}: \${datos.temperatura} °C, \${datos.cielo}\`);\n}`, explanation: 'Dos esperas: la respuesta y su contenido como JSON.' },
  },
  'js-fetch-build': {
    id: 'js-fetch-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'fetch',
    title: 'La protectora de gatos', difficulty: 3, xp: 25, concepts: ['js-fetch', 'js-dom-crear', 'js-eventos'],
    statement: `Al pulsar **Cargar gatos**:\n\n1. \`#estado\` dice \`Cargando…\`;\n2. pide los gatos a \`${API}/gatos\`;\n3. pinta en \`#gatos\` un \`li\` por gato: \`Luna (3 años)\`;\n4. \`#estado\` dice \`3 gatos\` (los que hayan llegado).\n\nSi se pulsa otra vez, la lista **no** debe duplicarse.`,
    pagina: P_GATOS,
    starter: '',
    spec: {
      casos: [
        { label: 'Pulsar una vez', acciones: [{ click: '#cargar' }, { esperar: 500 }], dom: [
          { selector: '#gatos li', min: 3, max: 3, textos: ['Luna (3 años)', 'Sol (5 años)', 'Nube (1 años)'], msg: 'En `#gatos` debe haber un `li` por gato, con el texto «Luna (3 años)».' },
          { selector: '#estado', text: '3 gatos', msg: 'Al terminar, `#estado` debe decir «3 gatos».' },
        ] },
        { label: 'Pulsar dos veces', acciones: [{ click: '#cargar' }, { esperar: 500 }, { click: '#cargar' }, { esperar: 500 }], dom: [
          { selector: '#gatos li', min: 3, max: 3, msg: 'Al cargar otra vez, la lista se ha duplicado: vacíala antes de pintar (`replaceChildren()`).' },
        ] },
        { label: 'Mientras carga', acciones: [{ click: '#cargar' }], dom: [
          { selector: '#estado', text: 'Cargando…', msg: 'Justo al pulsar, `#estado` debe decir «Cargando…» (con los tres puntos «…»).' },
        ] },
      ],
      must: [{ re: 'fetch\\s*\\(', msg: 'Pide los datos con `fetch`.', title: 'Falta fetch' }],
    },
    hints: [
      { level: 'Orientación', text: 'Un listener de clic que es una función `async`: aviso, fetch, json, pintar, aviso.' },
      { level: 'Razonamiento', text: 'Para no duplicar, vacía la lista (`replaceChildren()`) antes de pintar.' },
      { level: 'Pseudocódigo', text: 'al pulsar #cargar (async):\n  estado ← "Cargando…"\n  gatos ← await (await fetch(url)).json()\n  vaciar la lista\n  por cada gato: li "nombre (edad años)"\n  estado ← "N gatos"', pre: true },
      { level: 'Ayuda técnica', text: '`boton.addEventListener("click", async () => { … });`' },
    ],
    solution: { code: `const estado = document.querySelector("#estado");\nconst lista = document.querySelector("#gatos");\n\ndocument.querySelector("#cargar").addEventListener("click", async () => {\n  estado.textContent = "Cargando…";\n  const r = await fetch("${API}/gatos");\n  const gatos = await r.json();\n  lista.replaceChildren();\n  for (const g of gatos) {\n    const li = document.createElement("li");\n    li.textContent = \`\${g.nombre} (\${g.edad} años)\`;\n    lista.append(li);\n  }\n  estado.textContent = \`\${gatos.length} gatos\`;\n});`, explanation: 'Un listener async: avisa, espera los datos, vacía y pinta.' },
  },
  // ---------- 8.3
  'js-err-predict': {
    id: 'js-err-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'Errores',
    title: 'Dividir entre cero', difficulty: 2, xp: 10, concepts: ['js-try'],
    prompt: '**¿Qué mostrará** este programa?',
    code: 'function dividir(a, b) {\n  if (b === 0) throw new Error("No se puede dividir entre 0");\n  return a / b;\n}\ntry {\n  console.log(dividir(10, 2));\n  console.log(dividir(1, 0));\n  console.log("fin del try");\n} catch (e) {\n  console.log("Error:", e.message);\n} finally {\n  console.log("Siempre");\n}',
    expectedOutput: '5\nError: No se puede dividir entre 0\nSiempre',
    options: [
      { text: '`5`, `Error: No se puede dividir entre 0` y `Siempre`', correct: true },
      { text: '`5`, `Infinity`, `fin del try` y `Siempre`', concept: 'js-try', why: 'La función comprueba `b === 0` y lanza un error antes de dividir.' },
      { text: '`5`, `Error: No se puede dividir entre 0`, `fin del try` y `Siempre`', concept: 'js-try', why: 'Tras el error se salta al catch: el resto del try ya no se ejecuta.' },
      { text: '`5` y `Error: No se puede dividir entre 0`', concept: 'js-try', why: '`finally` se ejecuta siempre, haya error o no.' },
    ],
    explain: ['dividir(10, 2) = 5.', 'dividir(1, 0) lanza el error: se salta al catch.', 'finally se ejecuta siempre.'],
  },
  'js-err-fix': {
    id: 'js-err-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: 'Errores',
    title: 'La media que da NaN', difficulty: 2, xp: 20, concepts: ['js-try', 'js-bucles'],
    statement: 'La función `media(notas)` siempre devuelve `NaN`. **No da ningún error**: tendrás que investigar. Pon `console.log` dentro del bucle para ver qué suma en cada vuelta. Hay **dos** fallos.',
    expected: 'media([4, 6, 8]) → 6',
    starter: 'function media(notas) {\n  let suma = 0;\n  for (let i = 1; i <= notas.length; i++) {\n    suma += notas[i];\n  }\n  return suma / notas.lenght;\n}',
    spec: {
      cases: [
        { label: 'media([4, 6, 8])', call: 'console.log(media([4, 6, 8]));', out_lines: ['6'] },
        { label: 'media([10])', call: 'console.log(media([10]));', out_lines: ['10'] },
        { label: 'media([1, 2, 3, 4])', call: 'console.log(media([1, 2, 3, 4]));', out_lines: ['2.5'] },
      ],
      misconceptions: [{ out_contains: 'NaN', title: 'Sigue saliendo NaN', msg: 'Algo de la cuenta es undefined. Revisa las posiciones que recorre el bucle (¿empieza en 0?, ¿se pasa?) y cómo se escribe `length`.' }],
    },
    hints: [
      { level: 'Orientación', text: 'Muestra `i` y `notas[i]` en cada vuelta: ¿alguna es undefined?' },
      { level: 'Razonamiento', text: 'Las posiciones de un array van de 0 a length − 1. Y mira con lupa la última línea.' },
      { level: 'Pseudocódigo', text: 'i de 0 mientras i < longitud\ndividir entre notas.length', pre: true },
      { level: 'Ayuda técnica', text: '`for (let i = 0; i < notas.length; i++)` y `notas.length` (no «lenght»).' },
    ],
    solution: { code: 'function media(notas) {\n  let suma = 0;\n  for (let i = 0; i < notas.length; i++) {\n    suma += notas[i];\n  }\n  return suma / notas.length;\n}', explanation: 'El bucle recorre de 0 a length − 1, y `length` bien escrito; una propiedad mal escrita no da error, da undefined.' },
    wrongs: [{ code: 'function media(notas) {\n  let suma = 0;\n  for (let i = 0; i < notas.length; i++) {\n    suma += notas[i];\n  }\n  return suma / notas.lenght;\n}', category: 'comprension' }],
  },
  'js-err-build': {
    id: 'js-err-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'Errores',
    title: 'Validar la edad', difficulty: 3, xp: 25, concepts: ['js-try'],
    statement: 'Escribe `leerEdad(texto)`, que convierte el texto en número y lo devuelve, pero **lanza un error**:\n\n- `No es un número` si el texto está vacío o no es un número;\n- `Fuera de rango` si es menor que 0 o mayor que 120.\n\nDespués, pide la edad con `prompt()` y muestra `Edad: 25`, o `Error: …` con el mensaje si `leerEdad` lanza un error.',
    expected: 'Edad: 25   ·   Error: No es un número   ·   Error: Fuera de rango',
    starter: '',
    spec: {
      cases: [
        { label: '25', stdin: ['25'], out_lines: ['Edad: 25'] },
        { label: '«abc»', stdin: ['abc'], out_lines: ['Error: No es un número'] },
        { label: 'Vacío', stdin: [''], out_lines: ['Error: No es un número'] },
        { label: '150', stdin: ['150'], out_lines: ['Error: Fuera de rango'] },
        { label: '-3', stdin: ['-3'], out_lines: ['Error: Fuera de rango'] },
        { label: '0 (límite)', stdin: ['0'], out_lines: ['Edad: 0'] },
      ],
      must: [
        { re: '\\bthrow\\b', msg: '`leerEdad` tiene que **lanzar** los errores con `throw new Error(…)`.', title: 'Usa throw' },
        { re: '\\bcatch\\b', msg: 'Captura el error con `try`/`catch` al llamar a `leerEdad`.', title: 'Usa try/catch' },
      ],
      misconceptions: [{ out_contains: 'Edad: NaN', title: 'NaN no es una edad', msg: '`Number("abc")` da NaN: compruébalo con `Number.isNaN(n)` y lanza «No es un número».' }],
      logic_msg: 'Ojo: `Number("")` da 0, así que el texto vacío hay que comprobarlo aparte (por ejemplo con `texto.trim() === ""`).',
    },
    hints: [
      { level: 'Orientación', text: 'Primero la función que valida y lanza; después el try/catch que la usa.' },
      { level: 'Razonamiento', text: '`Number("")` es 0 (¡no NaN!): comprueba el vacío por separado. Para NaN, `Number.isNaN`.' },
      { level: 'Pseudocódigo', text: 'leerEdad(texto):\n  n ← número(texto)\n  si texto vacío o n es NaN: lanzar "No es un número"\n  si n < 0 o n > 120: lanzar "Fuera de rango"\n  devolver n\nintentar: mostrar "Edad: …"\nsi falla: mostrar "Error: " + mensaje', pre: true },
      { level: 'Ayuda técnica', text: '`if (texto.trim() === "" || Number.isNaN(n)) throw new Error("No es un número");`' },
    ],
    solution: { code: 'function leerEdad(texto) {\n  const n = Number(texto);\n  if (texto.trim() === "" || Number.isNaN(n)) throw new Error("No es un número");\n  if (n < 0 || n > 120) throw new Error("Fuera de rango");\n  return n;\n}\n\ntry {\n  const edad = leerEdad(prompt("Edad: "));\n  console.log(`Edad: ${edad}`);\n} catch (e) {\n  console.log(`Error: ${e.message}`);\n}', explanation: 'La función valida y lanza; quien la llama captura y muestra el mensaje.' },
  },
  // ---------- 8.4 · Proyecto final
  'js-proyecto-app': {
    id: 'js-proyecto-app', type: 'code', variant: 'build', kindLabel: 'Proyecto final', topic: 'Proyecto',
    title: 'La lista de tareas', difficulty: 3, xp: 80, concepts: ['js-proyecto', 'js-fetch', 'js-eventos', 'js-dom-crear'],
    statement: `Construye la app con los **5 requisitos** de la lección:\n\n1. Al empezar, carga las tareas de \`${API}/tareas\` y pon \`#estado\` a \`Tareas cargadas\`.\n2. Pinta un \`li\` por tarea en \`#lista\`, **solo con su título**; las hechas, con la clase \`hecha\`.\n3. \`#contador\`: \`Pendientes: 2\`, siempre al día.\n4. El formulario \`#nueva\` añade al final una tarea pendiente con el texto de \`#texto\` (sin espacios sobrantes; si está vacío, nada) y vacía el campo.\n5. Pulsar un \`li\` cambia esa tarea entre hecha y pendiente (también las nuevas).`,
    pagina: P_TAREAS,
    starter: `// 1. Estado\nlet tareas = [];\n\n// 2. Pintar: vacía la lista y la vuelve a construir desde el estado\nfunction pintar() {\n  \n}\n\n// 3. Eventos: formulario y clics\n\n\n// 4. Arranque: cargar las tareas de la API\nasync function iniciar() {\n  \n}\niniciar();\n`,
    spec: {
      casos: [
        { label: 'Al cargar', acciones: [{ esperar: 600 }], dom: [
          { selector: '#lista li', min: 3, max: 3, textos: ['Repasar los arrays', 'Hacer el reto del módulo 7', 'Leer sobre fetch'], msg: 'Tras cargar, `#lista` debe tener 3 `li`, cada uno solo con el título de su tarea.' },
          { selector: '#lista li.hecha', min: 1, max: 1, text: 'Repasar los arrays', msg: 'Solo «Repasar los arrays» está hecha: es la única que lleva la clase `hecha`.' },
          { selector: '#contador', text: 'Pendientes: 2', msg: '`#contador` debe decir «Pendientes: 2».' },
          { selector: '#estado', text: 'Tareas cargadas', msg: 'Tras cargar, `#estado` debe decir «Tareas cargadas».' },
        ] },
        { label: 'Añadir una tarea', acciones: [{ esperar: 600 }, { escribir: ['#texto', '  Practicar fetch '] }, { enviar: '#nueva' }], dom: [
          { selector: '#lista li', min: 4, max: 4, msg: 'Al enviar el formulario, se añade una tarea: 4 `li`.' },
          { selector: '#lista li:last-child', text: 'Practicar fetch', sinClase: 'hecha', msg: 'La nueva tarea va al final, sin espacios sobrantes y pendiente.' },
          { selector: '#contador', text: 'Pendientes: 3', msg: 'Con la nueva tarea, «Pendientes: 3».' },
          { selector: '#texto', valor: '', msg: 'Tras añadir, el campo `#texto` se vacía.' },
        ] },
        { label: 'Texto vacío', acciones: [{ esperar: 600 }, { escribir: ['#texto', '   '] }, { enviar: '#nueva' }], dom: [
          { selector: '#lista li', min: 3, max: 3, msg: 'Con el texto vacío (o solo espacios) no se añade nada.' },
        ] },
        { label: 'Marcar como hecha', acciones: [{ esperar: 600 }, { click: '#lista li:nth-child(2)' }], dom: [
          { selector: '#lista li.hecha', min: 2, max: 2, msg: 'Al pulsar la segunda tarea, pasa a hecha: 2 con la clase `hecha`.' },
          { selector: '#contador', text: 'Pendientes: 1', msg: 'Al marcar una como hecha, «Pendientes: 1».' },
        ] },
        { label: 'Desmarcar', acciones: [{ esperar: 600 }, { click: '#lista li:nth-child(1)' }], dom: [
          { selector: '#lista li.hecha', min: 0, max: 0, msg: 'Al pulsar una tarea hecha, vuelve a pendiente (pierde la clase `hecha`).' },
          { selector: '#contador', text: 'Pendientes: 3', msg: 'Con todas pendientes, «Pendientes: 3».' },
        ] },
        { label: 'Marcar una tarea nueva', acciones: [{ esperar: 600 }, { escribir: ['#texto', 'Nueva'] }, { enviar: '#nueva' }, { click: '#lista li:nth-child(4)' }], dom: [
          { selector: '#lista li:nth-child(4)', clase: 'hecha', msg: 'Las tareas añadidas también se marcan al pulsarlas.' },
          { selector: '#contador', text: 'Pendientes: 2', msg: 'Tras añadir una y marcarla, «Pendientes: 2».' },
        ] },
      ],
      must: [{ re: 'fetch\\s*\\(', msg: 'Carga las tareas iniciales con `fetch`.', title: 'Falta fetch' }],
    },
    hints: [
      { level: 'Orientación', text: 'Sigue la plantilla: primero `pintar()`, después `iniciar()` y, por último, el formulario y los clics.' },
      { level: 'Razonamiento', text: 'Si cada `li` recibe su listener dentro de `pintar()`, las tareas nuevas también lo tendrán. El contador se calcula en `pintar()` con `filter`.' },
      { level: 'Pseudocódigo', text: 'pintar():\n  vaciar #lista\n  por cada tarea (t, i): li con t.titulo; clase hecha si t.hecha;\n    al hacer clic: tareas[i].hecha ← !tareas[i].hecha; pintar()\n  contador ← "Pendientes: " + cuántas no hechas\niniciar(): tareas ← await (await fetch(url)).json(); estado; pintar()\nsubmit: preventDefault; si hay texto: push {titulo, hecha: false}; vaciar; pintar()', pre: true },
      { level: 'Ayuda técnica', text: '`tareas.forEach((t, i) => { const li = document.createElement("li"); … li.addEventListener("click", () => { tareas[i].hecha = !tareas[i].hecha; pintar(); }); lista.append(li); });`' },
    ],
    solution: { code: `// 1. Estado\nlet tareas = [];\nconst lista = document.querySelector("#lista");\nconst campo = document.querySelector("#texto");\n\n// 2. Pintar\nfunction pintar() {\n  lista.replaceChildren();\n  tareas.forEach((t, i) => {\n    const li = document.createElement("li");\n    li.textContent = t.titulo;\n    if (t.hecha) li.classList.add("hecha");\n    li.addEventListener("click", () => {\n      tareas[i].hecha = !tareas[i].hecha;\n      pintar();\n    });\n    lista.append(li);\n  });\n  const pendientes = tareas.filter((t) => !t.hecha).length;\n  document.querySelector("#contador").textContent = \`Pendientes: \${pendientes}\`;\n}\n\n// 3. Eventos\ndocument.querySelector("#nueva").addEventListener("submit", (e) => {\n  e.preventDefault();\n  const titulo = campo.value.trim();\n  if (!titulo) return;\n  tareas.push({ titulo, hecha: false });\n  campo.value = "";\n  pintar();\n});\n\n// 4. Arranque\nasync function iniciar() {\n  const r = await fetch("${API}/tareas");\n  tareas = await r.json();\n  document.querySelector("#estado").textContent = "Tareas cargadas";\n  pintar();\n}\niniciar();`, explanation: 'Todo gira alrededor del estado: cada cambio modifica el array y llama a `pintar()`, que reconstruye la lista y el contador.' },
  },
});

export const REVIEW_M8 = [
  { id: 'js-r-async', concept: 'js-async', mode: 'text', code: 'setTimeout(() => console.log("tarde"), 0);\nconsole.log("pronto");', answer: 'pronto\ntarde', question: '¿Qué muestra este programa?', explain: 'El callback del temporizador espera a que acabe el código normal.' },
  { id: 'js-r-await', concept: 'js-promesas', mode: 'choice', question: '¿Qué hace `await promesa`?', options: [{ text: 'Pausa la función async hasta que la promesa se cumple y da su valor', correct: true }, { text: 'Congela toda la página hasta que llega el resultado' }, { text: 'Crea una promesa nueva' }], explain: 'Solo pausa esa función; la página sigue respondiendo.' },
  { id: 'js-r-all', concept: 'js-promesas', mode: 'choice', question: '¿Para qué sirve `Promise.all([p1, p2])`?', options: [{ text: 'Para esperar a varias promesas a la vez', correct: true }, { text: 'Para ejecutarlas una detrás de otra' }, { text: 'Para cancelarlas' }], explain: 'Se cumple cuando se cumplen todas, con un array de resultados.' },
  { id: 'js-r-fetch', concept: 'js-fetch', mode: 'choice', question: 'Tras `const r = await fetch(url)`, ¿cómo obtienes los datos de una respuesta JSON?', options: [{ text: '`const datos = await r.json();`', correct: true }, { text: '`const datos = r.body;`' }, { text: '`const datos = JSON.parse(r);`' }], explain: '`json()` lee el cuerpo y lo convierte (y devuelve una promesa).' },
  { id: 'js-r-ok', concept: 'js-fetch', mode: 'choice', question: '¿Cómo sabes si el servidor respondió con éxito?', options: [{ text: 'Con `r.ok` (true si el código es 2xx)', correct: true }, { text: 'Si fetch no da error' }, { text: 'Con `r.json()`' }], explain: 'Un 404 no lanza un error: hay que mirar `r.ok` o `r.status`.' },
  { id: 'js-r-try', concept: 'js-try', mode: 'text', code: 'try {\n  throw new Error("ups");\n} catch (e) {\n  console.log(e.message);\n}', answer: 'ups', question: '¿Qué muestra este programa?', explain: 'El catch recibe el error lanzado.' },
];
