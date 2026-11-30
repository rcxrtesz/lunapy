// JavaScript · Módulo 7 · El DOM y los eventos.
// MDN «DOM scripting introduction», «Introduction to events», «Event bubbling» y el reto
// «Image gallery». Aquí el programa se ejecuta DENTRO de una página (campo `pagina`): la
// vista previa es la página viva y las actividades se comprueban simulando clics y escritura.
import { doc, conPaginas } from './comun.js';

export const CONCEPTS_M7 = {
  'js-dom-que': { name: 'El DOM y querySelector', short: 'DOM' },
  'js-dom-modificar': { name: 'Cambiar textos, clases y atributos', short: 'Modificar' },
  'js-dom-crear': { name: 'Crear y quitar elementos', short: 'Crear' },
  'js-eventos': { name: 'Eventos y addEventListener', short: 'Eventos' },
  'js-formularios': { name: 'Formularios y preventDefault', short: 'Formularios' },
};

// Páginas de las lecciones
const P_NOTICIAS = doc('<h1 id="titulo">Noticias de Moonix</h1>\n<p class="noticia">Nuevo curso de JavaScript.</p>\n<p class="noticia">Llega el modo oscuro.</p>\n<p id="aviso">Sin avisos.</p>\n<a id="enlace" href="https://developer.mozilla.org">MDN</a>');
const P_PERFIL = doc('<h2 id="nombre">Nombre</h2>\n<img id="avatar" src="kuromi.png" alt="">\n<p id="estado" class="destacado">Sin conectar</p>\n<input id="campo" value="hola">');
const P_LISTA = doc('<h2>Lista de la compra</h2>\n<ul id="lista">\n  <li>pan</li>\n</ul>');
const P_BOTON = doc('<button id="boton">Púlsame</button>\n<p id="mensaje">Aún no has pulsado.</p>');
const P_FORM = doc('<form id="formulario">\n  <label for="tarea">Nueva tarea</label>\n  <input id="tarea">\n  <button>Añadir</button>\n</form>\n<ul id="tareas"></ul>');
const P_DELEGAR = doc('<ul id="menu">\n  <li>Inicio</li>\n  <li>Cursos</li>\n  <li>Perfil</li>\n</ul>\n<p id="elegido">Elige una opción.</p>');

// ===================================================================== 7.1
const L_DOM = {
  id: 'js-dom', moduleId: 'js-m7', code: '7.1', title: 'Seleccionar y modificar la página', minutes: 30, bonusXp: 25,
  teaser: 'Hasta ahora tus programas escribían en una consola. Ha llegado el momento de lo que de verdad hace JavaScript en la web: cambiar la página.',
  celebration: 'Ya sabes encontrar elementos de la página y cambiar sus textos, clases y atributos.',
  objectives: ['Entender la página como un árbol de objetos (el DOM)', 'Seleccionar elementos con querySelector y querySelectorAll', 'Cambiar textos con textContent', 'Cambiar clases, atributos y estilos'],
  prerequisites: ['Módulo 6 · Curso de HTML (recomendado)'],
  steps: [
    {
      id: 'dom', title: 'La página es un árbol', concepts: ['js-dom-que'],
      blocks: [
        { type: 'p', text: 'Cuando el navegador lee el HTML, construye un **árbol de objetos**: el **DOM** (*Document Object Model*). Cada etiqueta es un objeto con propiedades y métodos, y JavaScript puede leerlos y cambiarlos. Al cambiar el DOM, la página cambia al instante.' },
        { type: 'p', text: 'En este módulo tu programa se ejecuta **dentro de una página** (puedes verla arriba, en solo lectura). Ejecuta el ejemplo: la vista previa muestra la página después de tu programa, y debajo, su consola.' },
        { type: 'code', run: true, pagina: P_NOTICIAS, code: 'const titulo = document.querySelector("#titulo");\nconsole.log(titulo.textContent);\ntitulo.textContent = "Noticias de hoy";' },
        {
          type: 'five', items: {
            'Qué es': 'La representación de la página como objetos que JavaScript puede manejar.',
            'Para qué sirve': 'Para cambiar lo que se ve sin recargar: textos, colores, elementos nuevos…',
            'Cómo funciona': 'Seleccionas un elemento con document.querySelector y cambias sus propiedades.',
            'Cuándo usarlo': 'Siempre que la página tenga que reaccionar o mostrar datos que calcula el programa.',
            'Errores típicos': 'Un selector que no coincide (querySelector devuelve null) o confundir # (id) con . (clase).',
          },
        },
      ],
    },
    {
      id: 'seleccionar', title: 'Seleccionar elementos', concepts: ['js-dom-que'],
      blocks: [
        { type: 'p', text: '`document.querySelector(selector)` devuelve el **primer** elemento que coincide con un selector de CSS (`#id`, `.clase`, `etiqueta`…), o `null` si no hay ninguno. `document.querySelectorAll(selector)` devuelve **todos** (una lista que se puede recorrer con `for…of`).' },
        { type: 'code', run: true, pagina: P_NOTICIAS, code: 'const primera = document.querySelector(".noticia");\nconsole.log(primera.textContent);\nconst todas = document.querySelectorAll(".noticia");\nconsole.log("Hay", todas.length, "noticias");\nfor (const n of todas) {\n  n.textContent = "📰 " + n.textContent;\n}\nconsole.log(document.querySelector(".no-existe"));' },
        {
          type: 'check', id: 'js-q-qs', concept: 'js-dom-que', mode: 'choice',
          question: 'La página tiene `<p class="aviso">` tres veces. ¿Qué devuelve `document.querySelector(".aviso")`?',
          options: [
            { text: 'El primero de los tres párrafos', correct: true },
            { text: 'Los tres párrafos', why: 'Para todos se usa `querySelectorAll`.' },
            { text: 'null', why: 'Solo devuelve null si **ninguno** coincide.' },
          ],
        },
      ],
    },
    {
      id: 'modificar', title: 'Textos, clases y atributos', concepts: ['js-dom-modificar'],
      blocks: [
        { type: 'p', text: '`textContent` lee o cambia el texto. `classList.add`, `remove` y `toggle` (poner si no está, quitar si está) manejan las clases, y así el **estilo lo sigue decidiendo el CSS**. Los atributos se cambian con `setAttribute` o directamente (`img.src`, `a.href`), y el texto de un campo es su `value`.' },
        { type: 'code', run: true, pagina: P_PERFIL, code: 'document.querySelector("#nombre").textContent = "Kuromi";\nconst avatar = document.querySelector("#avatar");\navatar.setAttribute("alt", "Avatar de Kuromi");\nconsole.log(avatar.getAttribute("alt"));\nconst estado = document.querySelector("#estado");\nestado.textContent = "En línea";\nestado.classList.remove("destacado");\nestado.classList.toggle("error");\nconsole.log(document.querySelector("#campo").value);' },
        { type: 'more', summary: 'style y dataset', items: ['`el.style.color = "red"` cambia un estilo directamente (las propiedades con guion van en camelCase: `backgroundColor`). Úsalo poco: mejor una clase.', 'Los atributos `data-algo="…"` sirven para guardar datos en el HTML; se leen con `el.dataset.algo`.', 'Ojo con `innerHTML`: interpreta el texto como HTML. Con datos que escribe una persona puede inyectar código: para texto, usa siempre `textContent`.'] },
        {
          type: 'check', id: 'js-q-toggle', concept: 'js-dom-modificar', mode: 'choice',
          question: 'Un botón tiene la clase `activa`. ¿Qué hace `boton.classList.toggle("activa")`?',
          options: [
            { text: 'Se la quita', correct: true },
            { text: 'Se la vuelve a poner (sigue igual)', why: '`toggle` pone la clase si no está y la **quita** si está.' },
            { text: 'Da un error', why: '`toggle` funciona tanto si la clase está como si no.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'js-dom-predict' },
    { id: 'a2', activity: 'js-dom-complete' },
    { id: 'a3', activity: 'js-dom-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'El DOM es la página como árbol de objetos.',
    '`querySelector` (el primero, o null) y `querySelectorAll` (todos).',
    '`textContent` para el texto; `classList.add/remove/toggle` para las clases.',
    '`setAttribute`, `el.src`, `el.value`, `el.dataset`.',
  ],
};

// ===================================================================== 7.2
const L_CREAR = {
  id: 'js-dom-crear', moduleId: 'js-m7', code: '7.2', title: 'Crear y quitar elementos', minutes: 25, bonusXp: 25,
  teaser: 'Una lista que crece, tarjetas que aparecen a partir de datos, mensajes que se borran… Hoy aprenderás a fabricar elementos nuevos desde JavaScript.',
  celebration: 'Ya sabes crear elementos, añadirlos a la página, quitarlos y construir listas a partir de arrays.',
  objectives: ['Crear elementos con createElement', 'Añadirlos con append y prepend', 'Quitarlos con remove', 'Construir la página a partir de un array de datos'],
  prerequisites: ['Lección 7.1'],
  steps: [
    {
      id: 'crear', title: 'Crear y añadir', concepts: ['js-dom-crear'],
      blocks: [
        { type: 'p', text: 'Tres pasos: `document.createElement("li")` crea un elemento (todavía fuera de la página), le das contenido y atributos, y lo **añades** dentro de otro con `append` (al final) o `prepend` (al principio).' },
        { type: 'code', run: true, pagina: P_LISTA, code: 'const lista = document.querySelector("#lista");\nconst li = document.createElement("li");\nli.textContent = "leche";\nlista.append(li);\nconst primero = document.createElement("li");\nprimero.textContent = "fruta";\nprimero.classList.add("destacado");\nlista.prepend(primero);\nconsole.log(lista.children.length, "productos");' },
        {
          type: 'check', id: 'js-q-append', concept: 'js-dom-crear', mode: 'choice',
          question: 'Creas un `li` con `createElement` y le pones texto, pero no aparece en la página. ¿Qué falta?',
          options: [
            { text: 'Añadirlo a un elemento de la página con `append`', correct: true },
            { text: 'Ponerle un id', why: 'El id es opcional; lo que falta es meterlo en la página.' },
            { text: 'Llamar a `querySelector` otra vez', why: '`createElement` crea el elemento fuera de la página: hay que colocarlo.' },
          ],
        },
      ],
    },
    {
      id: 'datos', title: 'De un array a la página', concepts: ['js-dom-crear'],
      blocks: [
        { type: 'p', text: 'El patrón más común de una web: tienes **datos** (un array de objetos) y los **pintas** en la página creando un elemento por cada uno.' },
        { type: 'code', run: true, pagina: doc('<h2>Planetas</h2>\n<ul id="planetas"></ul>'), code: 'const planetas = [\n  { nombre: "Mercurio", lunas: 0 },\n  { nombre: "Tierra", lunas: 1 },\n  { nombre: "Marte", lunas: 2 },\n];\nconst ul = document.querySelector("#planetas");\nfor (const { nombre, lunas } of planetas) {\n  const li = document.createElement("li");\n  li.textContent = `${nombre} · ${lunas} ${lunas === 1 ? "luna" : "lunas"}`;\n  ul.append(li);\n}' },
        { type: 'callout', tone: 'warn', title: 'innerHTML con datos', text: 'Se podría escribir `ul.innerHTML += `<li>${nombre}</li>``, pero si los datos los escribe una persona, podría meter HTML (o código) en tu página. Con `createElement` + `textContent` el texto es siempre solo texto.' },
      ],
    },
    {
      id: 'quitar', title: 'Quitar y vaciar', concepts: ['js-dom-crear'],
      blocks: [
        { type: 'p', text: '`elemento.remove()` lo quita de la página. Para vaciar un contenedor, `contenedor.replaceChildren()` (sin nada dentro de los paréntesis). Es útil para volver a pintar una lista desde cero cuando cambian los datos.' },
        { type: 'code', run: true, pagina: doc('<ul id="lista">\n  <li>uno</li>\n  <li class="borrar">dos</li>\n  <li>tres</li>\n</ul>\n<p id="info"></p>'), code: 'document.querySelector(".borrar").remove();\nconst lista = document.querySelector("#lista");\ndocument.querySelector("#info").textContent = `Quedan ${lista.children.length}`;' },
        {
          type: 'check', id: 'js-q-remove', concept: 'js-dom-crear', mode: 'choice',
          question: '¿Qué hace `document.querySelector("li").remove()`?',
          options: [
            { text: 'Quita de la página el primer `li`', correct: true },
            { text: 'Quita todos los `li`', why: '`querySelector` solo devuelve el primero.' },
            { text: 'Vacía el texto del primer `li`', why: '`remove` quita el elemento entero.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'js-crear-predict' },
    { id: 'a2', activity: 'js-crear-complete' },
    { id: 'a3', activity: 'js-crear-fix' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`createElement` → darle contenido → `append`/`prepend`.',
    'Pinta arrays de datos creando un elemento por cada uno.',
    'Para texto, `textContent` (no `innerHTML`).',
    '`el.remove()` quita; `contenedor.replaceChildren()` vacía.',
  ],
};

// ===================================================================== 7.3
const L_EVENTOS = {
  id: 'js-eventos', moduleId: 'js-m7', code: '7.3', title: 'Eventos', minutes: 30, bonusXp: 30,
  teaser: 'Un clic, una tecla, un formulario enviado… Son eventos, y con addEventListener tu programa responde a ellos. Aquí es donde las páginas cobran vida.',
  celebration: 'Ya sabes responder a clics, escritura y formularios, y usar un solo manejador para muchos elementos.',
  objectives: ['Responder a un clic con addEventListener', 'Usar el objeto del evento (e.target)', 'Manejar formularios con submit y preventDefault', 'Delegar eventos en un elemento padre'],
  prerequisites: ['Lección 7.2 · Lección 4.3 (callbacks)'],
  steps: [
    {
      id: 'click', title: 'Escuchar un clic', concepts: ['js-eventos'],
      blocks: [
        { type: 'p', text: '`elemento.addEventListener("click", funcion)` le dice al navegador: «cuando hagan clic aquí, llama a esta función». La función es un **callback**: no se ejecuta ahora, sino cada vez que ocurre el evento.' },
        { type: 'code', run: true, title: 'Ejecuta y pulsa el botón de la vista previa', pagina: P_BOTON, code: 'let veces = 0;\nconst boton = document.querySelector("#boton");\nconst mensaje = document.querySelector("#mensaje");\nboton.addEventListener("click", () => {\n  veces++;\n  mensaje.textContent = `Has pulsado ${veces} ${veces === 1 ? "vez" : "veces"}`;\n  console.log("clic", veces);\n});\nconsole.log("Esperando clics…");' },
        { type: 'p', text: 'Fíjate en la consola: «Esperando clics…» sale **antes** que ningún clic. El programa termina enseguida; los callbacks quedan esperando.' },
        {
          type: 'check', id: 'js-q-listener', concept: 'js-eventos', mode: 'choice',
          question: '¿Qué está mal en `boton.addEventListener("click", saludar())`?',
          options: [
            { text: 'Los paréntesis: llama a `saludar` ahora, en vez de pasarla para cuando hagan clic', correct: true },
            { text: 'Falta un `;` dentro', why: 'El problema es que `saludar()` se ejecuta al momento y se pasa su resultado.' },
            { text: 'Nada, es correcto', why: 'Así se ejecuta una sola vez al empezar, no en cada clic. Va sin paréntesis: `saludar`.' },
          ],
        },
      ],
    },
    {
      id: 'evento', title: 'El objeto del evento', concepts: ['js-eventos'],
      blocks: [
        { type: 'p', text: 'El callback recibe un **objeto evento** con información: `e.target` es el elemento donde ocurrió; en un teclado, `e.key` es la tecla. Los eventos **suben** (*burbujean*) por los padres: por eso puedes escuchar en un `ul` los clics de todos sus `li` (**delegación**).' },
        { type: 'code', run: true, title: 'Haz clic en las opciones', pagina: P_DELEGAR, code: 'const menu = document.querySelector("#menu");\nmenu.addEventListener("click", (e) => {\n  if (e.target.tagName !== "LI") return;\n  for (const li of menu.children) li.classList.remove("activa");\n  e.target.classList.add("activa");\n  document.querySelector("#elegido").textContent = `Has elegido: ${e.target.textContent}`;\n});' },
        { type: 'more', summary: 'Otros eventos útiles', items: ['`input`: cada vez que cambia el texto de un campo.', '`change`: al terminar de cambiar un campo (o elegir en un select o checkbox).', '`keydown`: al pulsar una tecla (`e.key === "Enter"`).', '`submit`: al enviar un formulario.'] },
      ],
    },
    {
      id: 'formularios', title: 'Formularios', concepts: ['js-formularios'],
      blocks: [
        { type: 'p', text: 'Al enviar un formulario, el navegador **recarga la página**. Para manejarlo con JavaScript, escucha `submit` en el `form` y llama a `e.preventDefault()`, que cancela ese comportamiento. Así funciona tanto el botón como la tecla Intro.' },
        { type: 'code', run: true, title: 'Escribe tareas y pulsa Añadir', pagina: P_FORM, code: 'const form = document.querySelector("#formulario");\nconst campo = document.querySelector("#tarea");\nconst lista = document.querySelector("#tareas");\nform.addEventListener("submit", (e) => {\n  e.preventDefault();\n  const texto = campo.value.trim();\n  if (!texto) return;\n  const li = document.createElement("li");\n  li.textContent = texto;\n  lista.append(li);\n  campo.value = "";\n  campo.focus();\n});' },
        {
          type: 'check', id: 'js-q-prevent', concept: 'js-formularios', mode: 'choice',
          question: '¿Para qué sirve `e.preventDefault()` en el `submit` de un formulario?',
          options: [
            { text: 'Para que el navegador no envíe el formulario recargando la página', correct: true },
            { text: 'Para borrar lo escrito en los campos', why: 'Eso se hace con `campo.value = ""`.' },
            { text: 'Para que el evento no llegue a los padres', why: 'Eso es `e.stopPropagation()`.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'js-ev-predict' },
    { id: 'a2', activity: 'js-ev-complete' },
    { id: 'a3', activity: 'js-ev-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`el.addEventListener("click", callback)`: sin paréntesis en el callback.',
    '`e.target` es el elemento del evento; los eventos suben a los padres (delegación).',
    'Formularios: escucha `submit` y llama a `e.preventDefault()`.',
    'Lee los campos con `.value` (y `trim()`).',
  ],
};

export const LESSONS_M7 = [L_DOM, L_CREAR, L_EVENTOS];

const P_PREDICT = doc('<h1 id="titulo">Hola</h1>\n<p class="nota">a</p>\n<p class="nota">b</p>\n<p>c</p>');
const P_NOTAS = doc('<h2>Notas del trimestre</h2>\n<ul id="notas">\n  <li>7</li>\n  <li>4</li>\n  <li>9</li>\n  <li>3</li>\n</ul>\n<p id="media"></p>');
const P_CONTADOR = doc('<button id="menos">−</button>\n<span id="valor">0</span>\n<button id="mas">+</button>\n<button id="reiniciar">Reiniciar</button>');
const P_SALUDO = doc('<form id="formulario">\n  <label for="nombre">Tu nombre</label>\n  <input id="nombre">\n  <button>Saludar</button>\n</form>\n<p id="saludo"></p>');
const P_GALERIA = doc('<h1>Galería de lunas</h1>\n<div id="grande">🌑</div>\n<p id="pie">Luna nueva</p>\n<div id="miniaturas">\n  <button class="mini activa" data-emoji="🌑" data-titulo="Luna nueva">🌑</button>\n  <button class="mini" data-emoji="🌓" data-titulo="Cuarto creciente">🌓</button>\n  <button class="mini" data-emoji="🌕" data-titulo="Luna llena">🌕</button>\n  <button class="mini" data-emoji="🌗" data-titulo="Cuarto menguante">🌗</button>\n</div>\n<button id="oscurecer">Oscurecer</button>', 'Galería de lunas', '#grande { font-size: 96px; text-align: center; padding: 12px; border-radius: 16px; }\n    .mini { font-size: 28px; }');

export const ACTIVITIES_M7 = conPaginas({
  // ---------- 7.1
  'js-dom-predict': {
    id: 'js-dom-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'DOM',
    title: '¿Cómo queda la página?', difficulty: 1, xp: 10, concepts: ['js-dom-que', 'js-dom-modificar'],
    prompt: 'Mira la página (arriba) y el programa. **¿Cómo queda la página** después de ejecutarlo?',
    pagina: P_PREDICT,
    code: 'const ps = document.querySelectorAll(".nota");\nps[1].textContent = "B";\ndocument.querySelector("p").classList.add("error");\ndocument.querySelector("#titulo").textContent += "!";',
    options: [
      { text: 'Título «Hola!»; párrafos «a» (en rojo), «B» y «c»', correct: true },
      { text: 'Título «Hola!»; párrafos «B», «b» y «c»', concept: 'js-dom-que', why: '`ps[1]` es el **segundo** de los elementos con clase nota.' },
      { text: 'Título «Hola!»; párrafos «a», «B» y «c», todos en rojo', concept: 'js-dom-que', why: '`querySelector("p")` solo elige el **primer** párrafo.' },
      { text: 'Título «!»; párrafos «a» (en rojo), «B» y «c»', concept: 'js-dom-modificar', why: '`+=` añade al texto que ya había: «Hola» + «!».' },
    ],
    explain: ['`querySelectorAll(".nota")` da los dos primeros párrafos; el de la posición 1 pasa a «B».', '`querySelector("p")` es el primer párrafo: recibe la clase error (rojo).', 'El título pasa a «Hola!».'],
  },
  'js-dom-complete': {
    id: 'js-dom-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: 'DOM',
    title: 'El perfil de Luna', difficulty: 1, xp: 15, concepts: ['js-dom-modificar', 'js-dom-que'],
    statement: 'Completa los `___` para que:\n\n- el párrafo `#saludo` diga `Hola, Luna`;\n- la imagen `#foto` tenga el texto alternativo `Foto de Luna`;\n- el párrafo `#saludo` reciba la clase `destacado`.',
    pagina: doc('<p id="saludo">…</p>\n<img id="foto" src="luna.png" alt="">'),
    starter: 'const nombre = "Luna";\ndocument.querySelector(___).textContent = `Hola, ${nombre}`;\ndocument.querySelector("#foto").___("alt", "Foto de " + nombre);\ndocument.querySelector("#saludo").classList.___("destacado");',
    spec: {
      blanks: true,
      casos: [{
        label: 'La página queda bien', dom: [
          { selector: '#saludo', text: 'Hola, Luna', msg: 'El párrafo `#saludo` no dice «Hola, Luna». ¿El selector lleva `#` delante del id?' },
          { selector: '#foto', attr: 'alt', attrValue: 'Foto de Luna', msg: 'La imagen no tiene `alt="Foto de Luna"`: el método para cambiar un atributo es `setAttribute`.' },
          { selector: '#saludo', clase: 'destacado', msg: 'El párrafo no tiene la clase `destacado`: `classList.add`.' },
        ],
      }],
    },
    hints: [
      { level: 'Orientación', text: 'Tres huecos: un selector, un método para atributos y un método de classList.' },
      { level: 'Razonamiento', text: 'El selector de un id lleva `#`. Para atributos: `setAttribute(nombre, valor)`. Para añadir una clase: `add`.' },
      { level: 'Pseudocódigo', text: 'seleccionar "#saludo"\nponer atributo alt\nañadir clase destacado', pre: true },
      { level: 'Ayuda técnica', text: '`"#saludo"`, `setAttribute` y `add`.' },
    ],
    solution: { code: 'const nombre = "Luna";\ndocument.querySelector("#saludo").textContent = `Hola, ${nombre}`;\ndocument.querySelector("#foto").setAttribute("alt", "Foto de " + nombre);\ndocument.querySelector("#saludo").classList.add("destacado");', explanation: 'Seleccionar por id con #, cambiar el atributo con setAttribute y la clase con classList.add.' },
    wrongs: [{ code: 'const nombre = "Luna";\ndocument.querySelector("saludo").textContent = `Hola, ${nombre}`;\ndocument.querySelector("#foto").setAttribute("alt", "Foto de " + nombre);\ndocument.querySelector("#saludo").classList.add("destacado");', category: 'ejecucion' }],
  },
  'js-dom-build': {
    id: 'js-dom-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'DOM',
    title: 'Las notas en rojo', difficulty: 2, xp: 25, concepts: ['js-dom-que', 'js-dom-modificar'],
    statement: 'La página tiene una lista de notas. Escribe un programa que:\n\n1. añada la clase `suspenso` a cada `li` con una nota **menor que 5**;\n2. escriba en `#media` la media de todas: `Media: 5.75` (con dos decimales).\n\nTiene que funcionar **leyendo las notas de la página**, aunque cambien.',
    pagina: P_NOTAS,
    starter: '',
    spec: {
      casos: [{
        label: 'Las notas de la página', dom: [
          { selector: 'li.suspenso', min: 2, max: 2, msg: 'Debe haber exactamente 2 notas con la clase `suspenso` (el 4 y el 3).' },
          { selector: 'li.suspenso', textos: ['4', '3'], msg: 'Las notas marcadas tienen que ser el 4 y el 3.' },
          { selector: '#media', text: 'Media: 5.75', msg: '`#media` debe decir «Media: 5.75». ¿Has convertido el texto de cada `li` con `Number()`?' },
        ],
      }],
      must: [{ re: 'querySelectorAll', msg: 'Lee las notas de la página con `querySelectorAll("li")`, en lugar de escribirlas en tu programa.', title: 'Lee la página' }],
    },
    hints: [
      { level: 'Orientación', text: 'Recorre todos los `li`: en cada uno, lee su número, súmalo y, si es menor que 5, márcalo.' },
      { level: 'Razonamiento', text: '`li.textContent` es un texto: conviértelo con `Number()` para comparar y sumar.' },
      { level: 'Pseudocódigo', text: 'suma ← 0\npara cada li de la página:\n  nota ← número(li.textContent)\n  suma += nota\n  si nota < 5: añadir clase suspenso\nmedia ← suma / cuántos\nescribir "Media: …" en #media', pre: true },
      { level: 'Ayuda técnica', text: '`const items = document.querySelectorAll("#notas li");` y `items.length`.' },
    ],
    solution: { code: 'const items = document.querySelectorAll("#notas li");\nlet suma = 0;\nfor (const li of items) {\n  const nota = Number(li.textContent);\n  suma += nota;\n  if (nota < 5) li.classList.add("suspenso");\n}\nconst media = suma / items.length;\ndocument.querySelector("#media").textContent = `Media: ${media.toFixed(2)}`;', explanation: 'Se recorre la lista de la página, convirtiendo el texto de cada `li` a número.' },
  },
  // ---------- 7.2
  'js-crear-predict': {
    id: 'js-crear-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'DOM',
    title: '¿Qué queda en la lista?', difficulty: 2, xp: 10, concepts: ['js-dom-crear'],
    prompt: 'La lista empieza con un solo elemento, «uno». **¿Qué elementos tiene al final?**',
    pagina: doc('<ul id="lista">\n  <li>uno</li>\n</ul>'),
    code: 'const lista = document.querySelector("#lista");\nfor (const t of ["dos", "tres"]) {\n  const li = document.createElement("li");\n  li.textContent = t;\n  lista.append(li);\n}\nlista.firstElementChild.remove();',
    options: [
      { text: '«dos» y «tres»', correct: true },
      { text: '«uno», «dos» y «tres»', concept: 'js-dom-crear', why: 'La última línea quita el primer elemento de la lista, que es «uno».' },
      { text: '«tres»', concept: 'js-dom-crear', why: '`append` añade al **final**: el primero sigue siendo «uno», que es el que se quita.' },
      { text: '«uno» y «tres»', concept: 'js-dom-crear', why: 'Se quita el **primero**, no el segundo.' },
    ],
    explain: ['El bucle añade «dos» y «tres» al final: uno, dos, tres.', '`firstElementChild.remove()` quita «uno».'],
  },
  'js-crear-complete': {
    id: 'js-crear-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: 'DOM',
    title: 'La agenda', difficulty: 2, xp: 15, concepts: ['js-dom-crear'],
    statement: 'Completa los `___` para pintar un párrafo con la clase `contacto` por cada contacto, con el texto `Ada · 600 111 222`.',
    pagina: doc('<h2>Agenda</h2>\n<div id="contactos"></div>'),
    starter: 'const contactos = [\n  { nombre: "Ada", tel: "600 111 222" },\n  { nombre: "Alan", tel: "600 333 444" },\n];\nconst caja = document.querySelector("#contactos");\nfor (const { nombre, tel } of contactos) {\n  const p = document.___("p");\n  p.classList.add("contacto");\n  p.___ = `${nombre} · ${tel}`;\n  caja.___(p);\n}',
    spec: {
      blanks: true,
      casos: [{ label: 'Los dos contactos', dom: [{ selector: '#contactos p.contacto', min: 2, max: 2, textos: ['Ada · 600 111 222', 'Alan · 600 333 444'], msg: 'Dentro de `#contactos` tiene que haber dos párrafos `.contacto`, uno por contacto y en orden.' }] }],
    },
    hints: [
      { level: 'Orientación', text: 'Crear el elemento, darle texto y añadirlo a la caja.' },
      { level: 'Razonamiento', text: '¿Qué método de `document` crea elementos? ¿Qué propiedad tiene el texto? ¿Qué método añade al final?' },
      { level: 'Pseudocódigo', text: 'p ← crear elemento "p"\ntexto de p ← …\nañadir p a la caja', pre: true },
      { level: 'Ayuda técnica', text: '`createElement`, `textContent` y `append`.' },
    ],
    solution: { code: 'const contactos = [\n  { nombre: "Ada", tel: "600 111 222" },\n  { nombre: "Alan", tel: "600 333 444" },\n];\nconst caja = document.querySelector("#contactos");\nfor (const { nombre, tel } of contactos) {\n  const p = document.createElement("p");\n  p.classList.add("contacto");\n  p.textContent = `${nombre} · ${tel}`;\n  caja.append(p);\n}', explanation: 'Un elemento por dato: crear, rellenar y añadir.' },
  },
  'js-crear-fix': {
    id: 'js-crear-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: 'DOM',
    title: 'Las tareas invisibles', difficulty: 2, xp: 20, concepts: ['js-dom-crear', 'js-dom-que'],
    statement: 'Este programa debería mostrar las tres tareas en la lista de la página, pero no aparece ninguna. Hay **dos** fallos: encuéntralos (mira bien la página).',
    pagina: doc('<h2>Mis tareas</h2>\n<ul id="lista-tareas"></ul>'),
    starter: 'const tareas = ["Leer", "Escribir", "Repasar"];\nconst ul = document.querySelector("#tareas");\nfor (const t of tareas) {\n  const li = document.createElement("li");\n  li.textContent = t;\n}',
    spec: {
      casos: [{ label: 'Las tres tareas', dom: [{ selector: '#lista-tareas li', min: 3, max: 3, textos: ['Leer', 'Escribir', 'Repasar'], msg: 'La lista `#lista-tareas` tiene que acabar con las tres tareas, en orden.' }] }],
    },
    hints: [
      { level: 'Orientación', text: 'Los `li` se crean… ¿pero se meten en algún sitio? Y ¿existe en la página `#tareas`?' },
      { level: 'Razonamiento', text: 'Compara el id del selector con el de la página. Y un elemento creado no aparece hasta que lo añades.' },
      { level: 'Pseudocódigo', text: 'seleccionar #lista-tareas\nen el bucle: añadir li a ul', pre: true },
      { level: 'Ayuda técnica', text: '`document.querySelector("#lista-tareas")` y `ul.append(li);` dentro del bucle.' },
    ],
    solution: { code: 'const tareas = ["Leer", "Escribir", "Repasar"];\nconst ul = document.querySelector("#lista-tareas");\nfor (const t of tareas) {\n  const li = document.createElement("li");\n  li.textContent = t;\n  ul.append(li);\n}', explanation: 'El selector debe coincidir con el id de la página, y cada `li` hay que añadirlo con `append`.' },
    wrongs: [{ code: 'const tareas = ["Leer", "Escribir", "Repasar"];\nconst ul = document.querySelector("#tareas");\nfor (const t of tareas) {\n  const li = document.createElement("li");\n  li.textContent = t;\n  ul.append(li);\n}', category: 'ejecucion' }],
  },
  // ---------- 7.3
  'js-ev-predict': {
    id: 'js-ev-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: 'Eventos',
    title: 'Tres clics', difficulty: 2, xp: 10, concepts: ['js-eventos'],
    prompt: 'Ejecutas el programa y pulsas el botón **tres veces**. ¿Qué dice el párrafo y cuántas veces sale «Listo» en la consola?',
    pagina: doc('<button>Contar</button>\n<p>Clics: 0</p>'),
    code: 'let clics = 0;\nconst b = document.querySelector("button");\nb.addEventListener("click", () => {\n  clics++;\n  document.querySelector("p").textContent = `Clics: ${clics}`;\n});\nconsole.log("Listo");',
    options: [
      { text: '«Clics: 3», y «Listo» sale una vez', correct: true },
      { text: '«Clics: 3», y «Listo» sale tres veces', concept: 'js-eventos', why: 'Solo el código del callback se ejecuta en cada clic; `console.log("Listo")` va fuera y se ejecuta una vez al empezar.' },
      { text: '«Clics: 1», y «Listo» sale una vez', concept: 'js-eventos', why: '`clics` está fuera del callback, así que conserva su valor entre clics: 1, 2, 3.' },
      { text: '«Clics: 0», porque el programa ya ha terminado', concept: 'js-eventos', why: 'El programa principal termina, pero el callback queda registrado y se ejecuta en cada clic.' },
    ],
    explain: ['El programa registra el callback y muestra «Listo» una vez.', 'Cada clic ejecuta el callback: clics pasa a 1, 2 y 3.'],
  },
  'js-ev-complete': {
    id: 'js-ev-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: 'Eventos',
    title: 'El contador', difficulty: 2, xp: 15, concepts: ['js-eventos'],
    statement: 'Completa los `___` para que **+** sume 1, **−** reste 1 y **Reiniciar** vuelva a 0. El número se muestra en `#valor`.',
    pagina: P_CONTADOR,
    starter: 'let valor = 0;\nconst pantalla = document.querySelector("#valor");\nconst mostrar = () => { pantalla.textContent = valor; };\n\ndocument.querySelector("#mas").addEventListener(___, () => {\n  valor++;\n  mostrar();\n});\ndocument.querySelector("#menos").addEventListener("click", () => {\n  ___;\n  mostrar();\n});\ndocument.querySelector(___).addEventListener("click", () => {\n  valor = 0;\n  ___;\n});',
    spec: {
      blanks: true,
      casos: [
        { label: 'Tres veces +', acciones: [{ click: '#mas' }, { click: '#mas' }, { click: '#mas' }], dom: [{ selector: '#valor', text: '3', msg: 'Tras pulsar + tres veces, `#valor` debería mostrar 3.' }] },
        { label: '+ + −', acciones: [{ click: '#mas' }, { click: '#mas' }, { click: '#menos' }], dom: [{ selector: '#valor', text: '1', msg: 'Tras + + −, `#valor` debería mostrar 1.' }] },
        { label: '+ y Reiniciar', acciones: [{ click: '#mas' }, { click: '#reiniciar' }], dom: [{ selector: '#valor', text: '0', msg: 'Reiniciar tiene que poner 0 **y mostrarlo**.' }] },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'El tipo de evento, la operación de restar, el selector del botón de reiniciar y la llamada para mostrar.' },
      { level: 'Razonamiento', text: 'El evento es un texto. Cambiar `valor` no cambia la página: hay que llamar a `mostrar()`.' },
      { level: 'Pseudocódigo', text: '"click"\nvalor--\n"#reiniciar"\nmostrar()', pre: true },
      { level: 'Ayuda técnica', text: '`"click"`, `valor--`, `"#reiniciar"` y `mostrar()`.' },
    ],
    solution: { code: 'let valor = 0;\nconst pantalla = document.querySelector("#valor");\nconst mostrar = () => { pantalla.textContent = valor; };\n\ndocument.querySelector("#mas").addEventListener("click", () => {\n  valor++;\n  mostrar();\n});\ndocument.querySelector("#menos").addEventListener("click", () => {\n  valor--;\n  mostrar();\n});\ndocument.querySelector("#reiniciar").addEventListener("click", () => {\n  valor = 0;\n  mostrar();\n});', explanation: 'Cada botón cambia la variable y después actualiza la página.' },
    wrongs: [{ code: 'let valor = 0;\nconst pantalla = document.querySelector("#valor");\nconst mostrar = () => { pantalla.textContent = valor; };\n\ndocument.querySelector("#mas").addEventListener("click", () => {\n  valor++;\n  mostrar();\n});\ndocument.querySelector("#menos").addEventListener("click", () => {\n  valor--;\n  mostrar();\n});\ndocument.querySelector("#reiniciar").addEventListener("click", () => {\n  valor = 0;\n  valor;\n});', category: 'logica' }],
  },
  'js-ev-build': {
    id: 'js-ev-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: 'Eventos',
    title: 'El saludo', difficulty: 2, xp: 25, concepts: ['js-formularios', 'js-eventos'],
    statement: 'Cuando se envíe el formulario (con el botón o con Intro):\n\n- si el nombre está vacío (o solo tiene espacios), `#saludo` dice `Escribe tu nombre` y recibe la clase `error`;\n- si no, `#saludo` dice `¡Hola, Ada!` (con el nombre sin espacios sobrantes) y **no** tiene la clase `error`.\n\nLa página no debe recargarse.',
    pagina: P_SALUDO,
    starter: '',
    spec: {
      casos: [
        { label: 'Con nombre', acciones: [{ escribir: ['#nombre', 'Ada'] }, { enviar: '#formulario' }], dom: [{ selector: '#saludo', text: '¡Hola, Ada!', msg: 'Al enviar «Ada», `#saludo` debe decir «¡Hola, Ada!».' }, { selector: '#saludo', sinClase: 'error', msg: 'Con un nombre válido, `#saludo` no debe tener la clase `error`.' }] },
        { label: 'Solo espacios', acciones: [{ escribir: ['#nombre', '   '] }, { enviar: '#formulario' }], dom: [{ selector: '#saludo', text: 'Escribe tu nombre', msg: 'Si el nombre está vacío (o son espacios), `#saludo` debe decir «Escribe tu nombre». ¿Usas `trim()`?' }, { selector: '#saludo', clase: 'error', msg: 'Con el nombre vacío, `#saludo` debe tener la clase `error`.' }] },
        { label: 'Primero vacío y después con nombre', acciones: [{ enviar: '#formulario' }, { escribir: ['#nombre', '  Luna '] }, { enviar: '#formulario' }], dom: [{ selector: '#saludo', text: '¡Hola, Luna!', msg: 'Tras corregir, debe decir «¡Hola, Luna!» (sin espacios).' }, { selector: '#saludo', sinClase: 'error', msg: 'Al corregir el nombre, hay que **quitar** la clase `error`.' }] },
      ],
      must: [{ re: 'preventDefault\\s*\\(', msg: 'Llama a `e.preventDefault()` para que el formulario no recargue la página.', title: 'Falta preventDefault' }],
    },
    hints: [
      { level: 'Orientación', text: 'Escucha `submit` en el formulario, lee el campo y decide qué mostrar.' },
      { level: 'Razonamiento', text: 'Recuerda quitar la clase `error` cuando el nombre es válido: si antes se puso, sigue ahí.' },
      { level: 'Pseudocódigo', text: 'al enviar el formulario (e):\n  cancelar el envío\n  nombre ← valor del campo sin espacios\n  si está vacío: mensaje de error y clase error\n  si no: saludo y quitar clase error', pre: true },
      { level: 'Ayuda técnica', text: '`form.addEventListener("submit", (e) => { e.preventDefault(); … });` y `saludo.classList.remove("error")`.' },
    ],
    solution: { code: 'const form = document.querySelector("#formulario");\nconst campo = document.querySelector("#nombre");\nconst saludo = document.querySelector("#saludo");\nform.addEventListener("submit", (e) => {\n  e.preventDefault();\n  const nombre = campo.value.trim();\n  if (!nombre) {\n    saludo.textContent = "Escribe tu nombre";\n    saludo.classList.add("error");\n  } else {\n    saludo.textContent = `¡Hola, ${nombre}!`;\n    saludo.classList.remove("error");\n  }\n});', explanation: 'submit + preventDefault, el valor limpio con trim y la clase según el caso.' },
  },
  // ---------- Reto del módulo
  'js-reto-galeria': {
    id: 'js-reto-galeria', type: 'code', variant: 'build', kindLabel: 'Reto del módulo', topic: 'Eventos',
    title: 'La galería de lunas', difficulty: 3, xp: 50, concepts: ['js-eventos', 'js-dom-modificar', 'js-dom-que'],
    unlock: { any: ['js-dom-build', 'js-crear-fix', 'js-ev-complete', 'js-ev-build'], count: 2, text: 'Supera al menos 2 actividades del módulo 7' },
    statement: 'Haz que la galería funcione (como la de MDN, con lunas):\n\n1. Al pulsar una **miniatura** (`.mini`), `#grande` muestra su emoji y `#pie` su título (están en `data-emoji` y `data-titulo`). Esa miniatura recibe la clase `activa` y las demás la pierden.\n2. El botón `#oscurecer` pone y quita la clase `oscuro` en `#grande`, y cambia su propio texto: `Aclarar` cuando está oscuro y `Oscurecer` cuando no.',
    pagina: P_GALERIA,
    starter: '',
    spec: {
      casos: [
        { label: 'Pulsar la luna llena', acciones: [{ click: '#miniaturas .mini:nth-child(3)' }], dom: [
          { selector: '#grande', text: '🌕', msg: 'Al pulsar la tercera miniatura, `#grande` debe mostrar 🌕 (su `data-emoji`).' },
          { selector: '#pie', text: 'Luna llena', msg: '`#pie` debe mostrar el `data-titulo` de la miniatura: «Luna llena».' },
          { selector: '.mini.activa', min: 1, max: 1, text: '🌕', msg: 'Solo la miniatura pulsada debe tener la clase `activa`.' },
        ] },
        { label: 'Pulsar dos miniaturas seguidas', acciones: [{ click: '#miniaturas .mini:nth-child(2)' }, { click: '#miniaturas .mini:nth-child(4)' }], dom: [
          { selector: '#grande', text: '🌗', msg: 'Tras pulsar la cuarta, `#grande` debe mostrar 🌗.' },
          { selector: '#pie', text: 'Cuarto menguante', msg: '`#pie` debe decir «Cuarto menguante».' },
          { selector: '.mini.activa', min: 1, max: 1, text: '🌗', msg: 'Al pulsar otra miniatura, la anterior debe **perder** la clase `activa`.' },
        ] },
        { label: 'Oscurecer', acciones: [{ click: '#oscurecer' }], dom: [
          { selector: '#grande', clase: 'oscuro', msg: '`#oscurecer` debe poner la clase `oscuro` en `#grande`.' },
          { selector: '#oscurecer', text: 'Aclarar', msg: 'Con la galería oscura, el botón debe decir «Aclarar».' },
        ] },
        { label: 'Oscurecer y aclarar', acciones: [{ click: '#oscurecer' }, { click: '#oscurecer' }], dom: [
          { selector: '#grande', sinClase: 'oscuro', msg: 'Al pulsar otra vez, `#grande` debe perder la clase `oscuro` (`classList.toggle`).' },
          { selector: '#oscurecer', text: 'Oscurecer', msg: 'Sin oscurecer, el botón debe volver a decir «Oscurecer».' },
        ] },
      ],
      must: [{ re: 'dataset|getAttribute\\(\\s*["\']data-', msg: 'Lee el emoji y el título de los atributos `data-` de la miniatura (`boton.dataset.emoji`), sin escribirlos en tu programa.', title: 'Usa los datos de la página' }],
    },
    hints: [
      { level: 'Orientación', text: 'Dos partes independientes: las miniaturas (un listener en cada una, o uno en `#miniaturas`) y el botón de oscurecer.' },
      { level: 'Razonamiento', text: 'Antes de marcar la pulsada, quita `activa` a todas. `classList.toggle` devuelve true si la clase ha quedado puesta: úsalo para elegir el texto.' },
      { level: 'Pseudocódigo', text: 'para cada miniatura:\n  al hacer clic:\n    #grande ← su dataset.emoji; #pie ← su dataset.titulo\n    quitar activa a todas; poner activa a esta\nal hacer clic en #oscurecer:\n  oscuro ← toggle de la clase oscuro en #grande\n  texto del botón ← oscuro ? "Aclarar" : "Oscurecer"', pre: true },
      { level: 'Ayuda técnica', text: '`for (const mini of document.querySelectorAll(".mini")) { mini.addEventListener("click", () => { … mini.dataset.emoji … }); }`' },
    ],
    solution: { code: 'const grande = document.querySelector("#grande");\nconst pie = document.querySelector("#pie");\nconst minis = document.querySelectorAll(".mini");\nfor (const mini of minis) {\n  mini.addEventListener("click", () => {\n    grande.textContent = mini.dataset.emoji;\n    pie.textContent = mini.dataset.titulo;\n    for (const m of minis) m.classList.remove("activa");\n    mini.classList.add("activa");\n  });\n}\nconst boton = document.querySelector("#oscurecer");\nboton.addEventListener("click", () => {\n  const oscuro = grande.classList.toggle("oscuro");\n  boton.textContent = oscuro ? "Aclarar" : "Oscurecer";\n});', explanation: 'Cada miniatura lleva sus datos en `data-`; `toggle` alterna la clase y su resultado decide el texto.' },
  },
});

export const REVIEW_M7 = [
  { id: 'js-r-qs', concept: 'js-dom-que', mode: 'choice', question: '¿Qué devuelve `querySelector` si ningún elemento coincide?', options: [{ text: '`null`', correct: true }, { text: 'Una lista vacía' }, { text: 'Un error' }], explain: 'Por eso, si después cambias algo de ese null, salta un error.' },
  { id: 'js-r-qsa', concept: 'js-dom-que', mode: 'choice', question: 'Para elegir **todos** los elementos con la clase `item`…', options: [{ text: '`document.querySelectorAll(".item")`', correct: true }, { text: '`document.querySelector(".item")`' }, { text: '`document.querySelectorAll("item")`' }], explain: 'querySelectorAll y el punto de clase.' },
  { id: 'js-r-text', concept: 'js-dom-modificar', mode: 'choice', question: '¿Qué propiedad cambia el texto de un elemento de forma segura?', options: [{ text: '`textContent`', correct: true }, { text: '`innerHTML`' }, { text: '`value`' }], explain: '`innerHTML` interpreta HTML; `value` es para campos.' },
  { id: 'js-r-crear', concept: 'js-dom-crear', mode: 'choice', question: 'Tras `const li = document.createElement("li")`, ¿qué hace falta para verlo?', options: [{ text: 'Añadirlo con `lista.append(li)`', correct: true }, { text: 'Nada, ya se ve' }, { text: '`li.show()`' }], explain: 'createElement lo crea fuera de la página.' },
  { id: 'js-r-ev', concept: 'js-eventos', mode: 'choice', question: '¿Cómo se responde a los clics de un botón?', options: [{ text: '`boton.addEventListener("click", hacer)`', correct: true }, { text: '`boton.addEventListener("click", hacer())`' }, { text: '`boton.click(hacer)`' }], explain: 'El callback va sin paréntesis.' },
  { id: 'js-r-submit', concept: 'js-formularios', mode: 'choice', question: 'Al manejar el `submit` de un formulario, ¿qué evita que la página se recargue?', options: [{ text: '`e.preventDefault()`', correct: true }, { text: '`return false` fuera del callback' }, { text: '`form.reset()`' }], explain: 'preventDefault cancela el envío normal.' },
];
