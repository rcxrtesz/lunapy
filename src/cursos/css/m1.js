// CSS · Módulo 1 · Primeros pasos.
// MDN «CSS styling basics»: What is CSS? → Getting started → Basic selectors → Challenge
// (biography page). Requisito: el curso de HTML (elementos, atributos, class e id).
import { doc, conPaginas } from './comun.js';

export const CONCEPTS_M1 = {
  'css-que-es': { name: 'Qué es CSS y cómo se aplica', short: 'Qué es CSS' },
  'css-reglas': { name: 'Reglas: selector, propiedad y valor', short: 'Reglas' },
  'css-selectores': { name: 'Selectores de etiqueta, clase e id', short: 'Selectores' },
  'css-color': { name: 'Color y texto básico', short: 'Color' },
};

// Páginas de las lecciones
const P_BIENVENIDA = doc('<h1>Bienvenida a mi web</h1>\n<p>Aquí cuento cosas sobre mí.</p>\n<p>Y aquí, alguna más.</p>');
const P_NOTICIAS = doc('<h1 id="portada">Noticias del instituto</h1>\n<p>Mañana hay excursión.</p>\n<p class="aviso">¡Trae la autorización firmada!</p>\n<p>El viernes no hay clase.</p>\n<p class="aviso destacado">La biblioteca cierra a las 14:00.</p>');
const P_TIENDA = doc('<h1>Frutería Luna</h1>\n<p>Pan · 1 €</p>\n<p class="oferta">Leche · 0,80 € ¡oferta!</p>\n<p>Huevos · 2 €</p>');
const P_BLOG = doc('<h1 id="portada">Mi blog</h1>\n<p>Hoy he aprendido CSS.</p>\n<p class="firma">— Luna</p>');
const P_BIO = doc('<header>\n  <h1>Ada Lovelace</h1>\n  <p class="subtitulo">Matemática y primera programadora</p>\n</header>\n<main>\n  <h2>Su vida</h2>\n  <p>Nació en Londres en 1815.</p>\n  <h2>Su legado</h2>\n  <p>Escribió el primer algoritmo pensado para una máquina.</p>\n</main>\n<footer>\n  <p>Fuente: Wikipedia</p>\n</footer>', 'Ada Lovelace');

// ===================================================================== 1.1
const L_QUE_ES = {
  id: 'css-que-es', moduleId: 'css-m1', code: '1.1', title: 'Qué es CSS y cómo se aplica', minutes: 25, bonusXp: 20,
  teaser: 'Con HTML dijiste qué es cada cosa. Ahora decidirás cómo se ve: colores, tamaños, posiciones. Ese es el trabajo de CSS.',
  celebration: 'Ya sabes escribir reglas CSS, dónde se colocan y qué hace el navegador con ellas.',
  objectives: ['Explicar qué hace CSS y por qué va separado del HTML', 'Escribir una regla: selector, propiedad y valor', 'Saber dónde se escribe el CSS de una página', 'Entender qué hace el navegador con una declaración que no entiende'],
  prerequisites: ['Curso de HTML (o saber escribir una página con títulos, párrafos y atributos)'],
  steps: [
    {
      id: 'que-es', title: 'El aspecto, aparte', concepts: ['css-que-es'],
      blocks: [
        { type: 'p', text: '**CSS** (*Cascading Style Sheets*, hojas de estilo en cascada) es el lenguaje que dice **cómo se ve** el HTML: colores, letras, tamaños, márgenes, dónde va cada caja…' },
        { type: 'p', text: 'En este curso trabajarás como en una web real: la **página HTML** ya está escrita (la verás arriba, en solo lectura) y tú escribes **solo el CSS**. Ejecuta este ejemplo y luego cambia el color.' },
        { type: 'code', run: true, pagina: P_BIENVENIDA, code: 'h1 {\n  color: rebeccapurple;\n}\n\np {\n  color: gray;\n}' },
        {
          type: 'five', items: {
            'Qué es': 'Un lenguaje que describe la presentación de un documento HTML.',
            'Para qué sirve': 'Para dar aspecto a una página sin tocar su contenido.',
            'Cómo funciona': 'Eliges elementos con un selector y les das valores a sus propiedades.',
            'Cuándo usarlo': 'Siempre que quieras cambiar cómo se ve algo.',
            'Errores típicos': 'Olvidar el punto y coma o las llaves, o escribir mal una propiedad.',
          },
        },
        {
          type: 'check', id: 'css-q-separar', concept: 'css-que-es', mode: 'choice',
          question: '¿Por qué conviene tener el CSS separado del HTML?',
          options: [
            { text: 'Porque así puedes cambiar el aspecto de toda la web sin tocar el contenido', correct: true },
            { text: 'Porque el navegador no puede leerlos juntos', why: 'Sí puede (con `<style>` o el atributo `style`), pero mezclarlo hace el código más difícil de mantener.' },
            { text: 'Porque el CSS hace que la página cargue el HTML', why: 'El HTML se carga igual; el CSS solo cambia cómo se ve.' },
          ],
        },
      ],
    },
    {
      id: 'regla', title: 'Anatomía de una regla', concepts: ['css-reglas'],
      blocks: [
        { type: 'code', code: 'h1 {\n  color: rebeccapurple;\n  font-size: 40px;\n}', caption: 'selector { propiedad: valor; } — cada declaración acaba en punto y coma' },
        { type: 'p', text: 'Una **regla** tiene un **selector** (a qué elementos afecta) y, entre llaves, una o varias **declaraciones** `propiedad: valor;`. Los comentarios se escriben entre `/*` y `*/`.' },
        { type: 'p', text: 'Recórrelo paso a paso: el navegador empieza con la página **sin tus estilos** y aplica las reglas en orden, marcando los elementos que elige cada una.' },
        { type: 'trace', pagina: P_BIENVENIDA, code: '/* Títulos en morado y grandes */\nh1 {\n  color: rebeccapurple;\n  font-size: 40px;\n}\n\np {\n  color: gray;\n}' },
        {
          type: 'check', id: 'css-q-partes', concept: 'css-reglas', mode: 'choice',
          question: 'En `p { color: red; }`, ¿qué es `color`?',
          options: [
            { text: 'La propiedad', correct: true },
            { text: 'El selector', why: 'El selector es `p`: indica a qué elementos se aplica.' },
            { text: 'El valor', why: 'El valor es `red`.' },
          ],
        },
      ],
    },
    {
      id: 'donde', title: 'Dónde se escribe el CSS', concepts: ['css-que-es'],
      blocks: [
        {
          type: 'more', summary: 'Tres sitios posibles (y cuál usar)', items: [
            '**Archivo externo** (lo recomendado): el CSS va en `estilos.css` y la página lo enlaza en el `<head>` con `<link rel="stylesheet" href="estilos.css">`. Un solo archivo da estilo a todas las páginas de la web.',
            '**Elemento `<style>`** dentro del `<head>`: vale para una página suelta.',
            '**Atributo `style`** en un elemento (`<p style="color: red">`): mezcla aspecto y contenido. Evítalo.',
          ],
        },
        { type: 'code', code: '<head>\n  <meta charset="utf-8">\n  <title>Mi web</title>\n  <link rel="stylesheet" href="estilos.css">\n</head>', caption: 'Así enlaza una página su hoja de estilos' },
        {
          type: 'check', id: 'css-q-link', concept: 'css-que-es', mode: 'choice',
          question: 'Tu web tiene 10 páginas y quieres que todas usen los mismos estilos. ¿Qué haces?',
          options: [
            { text: 'Un archivo `estilos.css` enlazado con `<link>` desde las 10', correct: true },
            { text: 'Copiar un `<style>` en cada página', why: 'Funciona, pero para cambiar un color tendrías que editar 10 archivos.' },
            { text: 'Usar el atributo `style` en cada elemento', why: 'Es lo más difícil de mantener: el estilo queda repartido por todo el HTML.' },
          ],
        },
      ],
    },
    {
      id: 'errores', title: 'Cuando el navegador no entiende', concepts: ['css-reglas'],
      blocks: [
        { type: 'p', text: 'Como con el HTML, el navegador **no muestra errores de CSS**: si no entiende una declaración, la **ignora** y sigue con la siguiente. La Vista previa de Moonix te avisa de las que ignora.' },
        { type: 'code', run: true, title: 'Ejecuta y lee los avisos', pagina: P_BIENVENIDA, code: 'h1 {\n  colour: red;\n  font-size: grande;\n}\n\np {\n  color: green\n  font-size: 20px;\n}' },
        { type: 'callout', tone: 'warn', title: 'El punto y coma que falta', text: 'Sin `;` tras `green`, el navegador lee `green font-size: 20px` como un único valor de `color`, que no tiene sentido… y pierde las **dos** declaraciones. (En la **última** declaración de una regla el `;` es opcional, pero ponlo siempre: así, si añades otra detrás, no se rompe nada.)' },
      ],
    },
    { id: 'a1', activity: 'css-intro-predict' },
    { id: 'a2', activity: 'css-intro-fix' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'CSS describe cómo se ve el HTML; mejor en un archivo aparte enlazado con `<link>`.',
    'Regla: `selector { propiedad: valor; }`.',
    'El navegador ignora en silencio lo que no entiende: revisa los avisos.',
    'Comentarios: `/* … */`.',
  ],
};

// ===================================================================== 1.2
const L_SELECTORES = {
  id: 'css-selectores', moduleId: 'css-m1', code: '1.2', title: 'Selectores de etiqueta, clase e id', minutes: 25, bonusXp: 25,
  teaser: 'El selector es la mitad de cada regla: decide a quién le afecta. Hoy aprenderás los tres básicos y a combinarlos.',
  celebration: 'Ya sabes elegir exactamente los elementos que quieres cambiar.',
  objectives: ['Seleccionar por etiqueta, clase e id', 'Agrupar selectores con comas', 'Combinar etiqueta y clase', 'Predecir qué elementos elige un selector'],
  prerequisites: ['Lección 1.1'],
  steps: [
    {
      id: 'tres', title: 'Etiqueta, clase e id', concepts: ['css-selectores'],
      blocks: [
        { type: 'p', text: 'Con una **etiqueta** (`p`) eliges todos los párrafos. Con una **clase** (`.aviso`, con punto) solo los elementos con `class="aviso"`. Con un **id** (`#portada`, con almohadilla), el único elemento con ese `id`.' },
        { type: 'code', run: true, pagina: P_NOTICIAS, code: 'p {\n  color: gray;\n}\n\n.aviso {\n  color: crimson;\n}\n\n#portada {\n  background-color: gold;\n}' },
        { type: 'p', text: 'Fíjate en la página: el último párrafo tiene **dos clases** (`aviso destacado`), así que `.aviso` también lo elige.' },
        { type: 'callout', tone: 'tip', title: 'Clase mejor que id', text: 'Una clase se puede reutilizar; un id es único. Para dar estilo, casi siempre conviene una clase (el id lo reservamos para enlaces internos y JavaScript).' },
        {
          type: 'check', id: 'css-q-clase', concept: 'css-selectores', mode: 'choice',
          question: '¿Qué selector elige los elementos con `class="destacado"`?',
          options: [
            { text: '`.destacado`', correct: true },
            { text: '`#destacado`', why: '`#` selecciona por id, no por clase.' },
            { text: '`destacado`', why: 'Sin punto, buscaría una etiqueta `<destacado>`, que no existe.' },
          ],
        },
      ],
    },
    {
      id: 'agrupar', title: 'Agrupar y combinar', concepts: ['css-selectores'],
      blocks: [
        { type: 'p', text: 'Con **comas** aplicas la misma regla a varios selectores: `h1, h2 { … }`. Pegando etiqueta y clase **sin espacio** eliges solo esa etiqueta con esa clase: `p.aviso`.' },
        { type: 'code', run: true, pagina: P_NOTICIAS, code: 'h1, .destacado {\n  font-family: Georgia, serif;\n}\n\np.aviso {\n  font-weight: bold;\n}' },
        { type: 'more', summary: 'El selector universal', items: ['`*` elige **todos** los elementos. Se usa poco y con cuidado, por ejemplo para quitar márgenes a todo.'] },
        {
          type: 'check', id: 'css-q-coma', concept: 'css-selectores', mode: 'choice',
          question: '¿Qué hace `h1, p { color: navy; }`?',
          options: [
            { text: 'Pone en azul marino todos los `h1` y todos los `p`', correct: true },
            { text: 'Solo los `p` que están dentro de un `h1`', why: 'La coma separa selectores independientes: es como escribir dos reglas.' },
            { text: 'Nada: es un error de sintaxis', why: 'Es válido: la coma agrupa selectores.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'css-predict' },
    { id: 'a2', activity: 'css-complete' },
    { id: 'a3', activity: 'css-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`p` (etiqueta), `.clase` (clase) y `#id` (id).',
    'Una clase la pueden tener muchos elementos, y un elemento, varias clases.',
    '`a, b` agrupa; `p.aviso` combina etiqueta y clase.',
  ],
};

// ===================================================================== 1.3
const L_COLOR = {
  id: 'css-color-texto', moduleId: 'css-m1', code: '1.3', title: 'Color, fondo y texto básico', minutes: 25, bonusXp: 20,
  teaser: 'Con un puñado de propiedades ya puedes transformar una página: color del texto, color del fondo, tipo y tamaño de letra y alineación.',
  celebration: 'Ya sabes dar color y un aspecto básico al texto de cualquier página.',
  objectives: ['Usar `color` y `background-color`', 'Escribir colores con nombre, en hexadecimal y en rgb()', 'Cambiar la letra con `font-family` y `font-size`', 'Alinear el texto con `text-align`'],
  prerequisites: ['Lecciones 1.1 y 1.2'],
  steps: [
    {
      id: 'colores', title: 'Tres formas de escribir un color', concepts: ['css-color'],
      blocks: [
        { type: 'p', text: '`color` es el color del **texto** y `background-color`, el del **fondo**. Un color se puede escribir con su **nombre** (`tomato`), en **hexadecimal** (`#ff6347`) o con **rgb()** (`rgb(255, 99, 71)`): rojo, verde y azul de 0 a 255.' },
        { type: 'code', run: true, pagina: P_BIENVENIDA, code: 'body {\n  background-color: #fdf4ff;\n}\n\nh1 {\n  color: #6b21a8;\n}\n\np {\n  color: rgb(55, 65, 81);\n}' },
        { type: 'callout', tone: 'tip', title: 'Contraste', text: 'Texto gris claro sobre fondo blanco queda elegante… y no se lee. Para que todo el mundo pueda leer, el texto necesita suficiente **contraste** con su fondo.' },
        {
          type: 'check', id: 'css-q-hex', concept: 'css-color', mode: 'choice',
          question: '`rgb(0, 0, 255)` es…',
          options: [
            { text: 'Azul', correct: true },
            { text: 'Rojo', why: 'El primer número es el rojo y está a 0.' },
            { text: 'Negro', why: 'Negro sería `rgb(0, 0, 0)`: el azul está al máximo.' },
          ],
        },
      ],
    },
    {
      id: 'texto', title: 'Letra y alineación', concepts: ['css-color'],
      blocks: [
        { type: 'p', text: '`font-family` elige la letra. Se da una **lista**: el navegador usa la primera que tenga instalada, y la última es una familia genérica (`serif`, `sans-serif`, `monospace`) por si ninguna está. `font-size` cambia el tamaño y `text-align`, la alineación (`left`, `center`, `right`, `justify`).' },
        { type: 'code', run: true, pagina: P_BIENVENIDA, code: 'body {\n  font-family: Georgia, "Times New Roman", serif;\n}\n\nh1 {\n  text-align: center;\n  font-size: 36px;\n}' },
        { type: 'p', text: 'Fíjate: la letra la pusimos en `body` y la **heredan** los títulos y párrafos. Lo verás a fondo en el módulo 3.' },
        {
          type: 'check', id: 'css-q-generica', concept: 'css-color', mode: 'choice',
          question: '¿Por qué se termina `font-family` con `serif` o `sans-serif`?',
          options: [
            { text: 'Por si el ordenador no tiene ninguna de las letras de la lista', correct: true },
            { text: 'Porque es obligatorio poner dos letras', why: 'Puedes poner una sola, pero sin genérica de respaldo te arriesgas a la letra por defecto.' },
            { text: 'Para que el texto salga en cursiva', why: '`serif` es la familia de letras «con remates», no la cursiva.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'css-color-build' },
    { id: 'a2', activity: 'css-color-predict' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`color` (texto) y `background-color` (fondo).',
    'Colores: nombre, `#rrggbb` o `rgb(r, g, b)`. Cuida el contraste.',
    '`font-family` con una genérica al final; `font-size`; `text-align`.',
    'Lo que pones en `body` lo heredan sus elementos.',
  ],
};

export const LESSONS_M1 = [L_QUE_ES, L_SELECTORES, L_COLOR];

// ===================================================================== actividades
const T = 'Primeros pasos';

export const ACTIVITIES_M1 = conPaginas({
  'css-intro-predict': {
    id: 'css-intro-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: T,
    title: 'La declaración rota', difficulty: 1, xp: 10, concepts: ['css-reglas'],
    prompt: '¿De qué color se verá el título?',
    pagina: doc('<h1>Hola</h1>'),
    code: 'h1 {\n  color: blue;\n  color: verde;\n}',
    options: [
      { text: 'Azul', correct: true },
      { text: 'Verde', concept: 'css-reglas', why: '`verde` no es un color de CSS (los nombres van en inglés: `green`). El navegador ignora esa declaración y se queda con la anterior.' },
      { text: 'Negro: hay un error y no se aplica nada', concept: 'css-reglas', why: 'El navegador ignora solo la declaración que no entiende, no la regla entera.' },
    ],
    explain: ['Primera declaración: `color: blue` → el título se pone azul.', 'Segunda: `verde` no es un valor válido → se ignora.', 'Resultado: azul.'],
  },
  'css-intro-fix': {
    id: 'css-intro-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: T,
    title: 'Tres errores de escritura', difficulty: 2, xp: 20, concepts: ['css-reglas'],
    statement: 'Estas reglas deberían poner el título en `purple` y de `32px`, y los párrafos en `gray`. Pero hay **tres** errores de escritura y el navegador ignora parte del CSS. Ejecuta, lee los avisos y corrígelos.',
    pagina: P_BIENVENIDA,
    starter: 'h1 {\n  color: purple\n  font-size: 32px;\n}\n\np \n  colour: gray;\n}',
    spec: {
      dom: [
        { label: 'Título morado', selector: 'h1', style: { color: 'purple' }, msg: 'El título no es morado. ¿Termina bien la declaración del color?' },
        { label: 'Título de 32px', selector: 'h1', style: { 'font-size': '32px' }, msg: 'El título no mide 32px: sin el `;` anterior, el navegador junta las dos declaraciones en una que no entiende.' },
        { label: 'Párrafos grises', selector: 'p', min: 2, style: { color: 'gray' }, msg: 'Los párrafos no son grises: revisa las llaves de la segunda regla y el nombre de la propiedad.' },
      ],
      sinAvisos: true,
    },
    hints: [
      { level: 'Orientación', text: 'Ejecuta: los avisos te dicen la línea de cada problema.' },
      { level: 'Razonamiento', text: 'Revisa: el nombre de cada propiedad, el `;` al final de cada declaración y las llaves de cada regla.' },
      { level: 'Pseudocódigo', text: 'h1 { color: …; font-size: …; }\np { color: …; }', pre: true },
      { level: 'Ayuda técnica', text: 'Añade `;` tras `purple`; añade `{` después de `p`; `colour` → `color`.' },
    ],
    solution: { code: 'h1 {\n  color: purple;\n  font-size: 32px;\n}\n\np {\n  color: gray;\n}', explanation: 'Propiedades en inglés americano, un `;` tras cada declaración y cada regla con sus dos llaves.' },
    wrongs: [{ code: 'h1 {\n  color: purple\n  font-size: 32px;\n}\n\np {\n  color: gray;\n}', category: 'logica' }],
  },
  'css-predict': {
    id: 'css-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: T,
    title: '¿Cuántos cambian?', difficulty: 1, xp: 10, concepts: ['css-selectores'],
    prompt: '¿**Cuántos** elementos se verán en azul?',
    pagina: doc('<p class="nota">Uno</p>\n<p>Dos</p>\n<ul>\n  <li class="nota">Tres</li>\n</ul>\n<p class="Nota">Cuatro</p>'),
    code: '.nota {\n  color: blue;\n}',
    options: [
      { text: '2 (Uno y Tres)', correct: true },
      { text: '3', concept: 'css-selectores', why: '«Cuatro» tiene la clase `Nota` con mayúscula: para CSS es una clase distinta.' },
      { text: '1 (solo Uno)', concept: 'css-selectores', why: 'Una clase no depende de la etiqueta: el `<li class="nota">` también la tiene.' },
    ],
    explain: ['`.nota` elige cualquier elemento con la clase nota, sea `p`, `li` o lo que sea.', 'Las clases distinguen mayúsculas: `Nota` ≠ `nota`.'],
  },
  'css-complete': {
    id: 'css-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: T,
    title: 'El cartel de oferta', difficulty: 1, xp: 15, concepts: ['css-selectores', 'css-reglas'],
    statement: 'Completa los `___` para que **solo** el párrafo con la clase `oferta` se vea de color `green` y en negrita (`font-weight: bold`).',
    pagina: P_TIENDA,
    starter: '___oferta {\n  ___: green;\n  font-weight: bold;\n}',
    spec: {
      blanks: true,
      dom: [
        { label: 'La oferta en verde', selector: '.oferta', style: { color: 'green' }, msg: 'El párrafo `.oferta` todavía no es verde. ¿Has usado la propiedad `color`?' },
        { label: 'La oferta en negrita', selector: '.oferta', style: { 'font-weight': 'bold' }, msg: 'Falta la negrita en `.oferta`.' },
        { label: 'El resto no cambia', selector: 'p:not(.oferta)', min: 2, style: { color: 'black' }, msg: 'Otros párrafos también han cambiado: el selector tiene que elegir solo la clase oferta.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'El primer hueco es el símbolo que indica «clase». El segundo, la propiedad del color del texto.' },
      { level: 'Razonamiento', text: 'Para elegir por clase se escribe un punto delante del nombre.' },
      { level: 'Pseudocódigo', text: '.oferta { color: green; font-weight: bold; }', pre: true },
      { level: 'Ayuda técnica', text: 'Primer hueco: `.` — segundo hueco: `color`.' },
    ],
    solution: { code: '.oferta {\n  color: green;\n  font-weight: bold;\n}', explanation: 'El punto selecciona por clase, y `color` cambia el color del texto.' },
    wrongs: [{ code: 'p {\n  color: green;\n  font-weight: bold;\n}', category: 'logica' }],
  },
  'css-build': {
    id: 'css-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'La portada del blog', difficulty: 2, xp: 25, concepts: ['css-selectores'],
    statement: 'Escribe las reglas para que: el elemento con id `portada` tenga fondo `gold`; **todos** los párrafos se vean de color `gray`; y los elementos con la clase `firma` vayan en cursiva (`font-style: italic`).',
    pagina: P_BLOG,
    starter: '/* Escribe aquí tus reglas */\n',
    spec: {
      dom: [
        { label: '#portada con fondo dorado', selector: '#portada', style: { 'background-color': 'gold' }, msg: 'El título con id `portada` no tiene el fondo `gold`. Recuerda: el id se selecciona con `#`.' },
        { label: 'Todos los párrafos en gris', selector: 'p', min: 2, max: 2, msg: 'Faltan párrafos en la página.' },
        { label: 'Primer párrafo gris', selector: 'p:not(.firma)', style: { color: 'gray' }, msg: 'El primer párrafo no está en gris: usa el selector de etiqueta `p` para elegirlos todos.' },
        { label: 'Firma gris', selector: '.firma', style: { color: 'gray' }, msg: 'La firma también es un párrafo: debería salir gris.' },
        { label: '.firma en cursiva', selector: '.firma', style: { 'font-style': 'italic' }, msg: 'La firma no va en cursiva.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Necesitas tres reglas: una por id, una por etiqueta y una por clase.' },
      { level: 'Razonamiento', text: '`#` para id, nada para etiqueta, `.` para clase.' },
      { level: 'Pseudocódigo', text: '#portada { fondo dorado }\np { color gris }\n.firma { cursiva }', pre: true },
      { level: 'Ayuda técnica', text: 'Las propiedades son `background-color`, `color` y `font-style`.' },
    ],
    solution: { code: '#portada {\n  background-color: gold;\n}\n\np {\n  color: gray;\n}\n\n.firma {\n  font-style: italic;\n}', explanation: 'Cada selector apunta a un grupo distinto de elementos. La firma es un párrafo, así que también sale en gris.' },
    wrongs: [{ code: '#portada { background-color: gold; }\n.firma { color: gray; font-style: italic; }', category: 'logica' }],
  },
  'css-color-build': {
    id: 'css-color-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'La tarjeta de invitación', difficulty: 2, xp: 25, concepts: ['css-color'],
    statement: 'Dale estilo a la invitación:\n\n- toda la página con fondo `#fff7ed` y letra `Georgia` (con `serif` de respaldo);\n- el título centrado y de color `#c2410c`;\n- los párrafos de `18px`.',
    pagina: doc('<h1>¡Estás invitada!</h1>\n<p>Fiesta de fin de curso</p>\n<p>Viernes a las 19:00 en el patio</p>', 'Invitación'),
    starter: '',
    spec: {
      dom: [
        { label: 'Fondo de la página', selector: 'body', style: { 'background-color': '#fff7ed' }, msg: 'El fondo de la página (`body`) debe ser `#fff7ed`.' },
        { label: 'Letra Georgia', selector: 'body', style: { 'font-family': 'Georgia, serif' }, msg: 'La letra de `body` debe ser `Georgia, serif`.' },
        { label: 'Título centrado', selector: 'h1', style: { 'text-align': 'center' }, msg: 'El título debe ir centrado (`text-align: center`).' },
        { label: 'Título de color', selector: 'h1', style: { color: '#c2410c' }, msg: 'El título debe ser de color `#c2410c`.' },
        { label: 'Párrafos de 18px', selector: 'p', min: 2, style: { 'font-size': '18px' }, msg: 'Los párrafos deben medir `18px`.' },
      ],
      sinAvisos: true,
    },
    hints: [
      { level: 'Orientación', text: 'Tres reglas: `body`, `h1` y `p`.' },
      { level: 'Razonamiento', text: 'Lo que es de «toda la página» va en `body`.' },
      { level: 'Pseudocódigo', text: 'body { fondo; letra }\nh1 { centrado; color }\np { tamaño }', pre: true },
      { level: 'Ayuda técnica', text: '`font-family: Georgia, serif;` y `text-align: center;`' },
    ],
    solution: { code: 'body {\n  background-color: #fff7ed;\n  font-family: Georgia, serif;\n}\n\nh1 {\n  text-align: center;\n  color: #c2410c;\n}\n\np {\n  font-size: 18px;\n}', explanation: 'El fondo y la letra en `body` (los heredan todos), y lo propio del título y los párrafos en sus reglas.' },
  },
  'css-reto-bio': {
    id: 'css-reto-bio', type: 'code', variant: 'build', kindLabel: 'Reto del módulo', topic: T,
    title: 'La biografía de Ada Lovelace', difficulty: 3, xp: 50, concepts: ['css-selectores', 'css-color', 'css-reglas'],
    unlock: { any: ['css-build', 'css-color-build', 'css-intro-fix'], count: 2, text: 'Supera al menos 2 actividades del módulo 1' },
    statement: 'Dale estilo a la biografía (mira la página):\n\n- página con letra `Arial, sans-serif` y texto de color `#1f2937`;\n- la cabecera (`header`) con fondo `#4c1d95` y el `h1` en blanco (`white`);\n- el subtítulo (clase `subtitulo`) en `#ddd6fe` y en cursiva;\n- los `h2` de color `#6d28d9`;\n- el pie (`footer`) con el texto a la derecha y de `14px`.\n\nSin avisos en la Vista previa.',
    pagina: P_BIO,
    starter: '',
    spec: {
      dom: [
        { label: 'Letra de la página', selector: 'body', style: { 'font-family': 'Arial, sans-serif' }, msg: 'La letra de `body`: `Arial, sans-serif`.' },
        { label: 'Color del texto', selector: 'main p', style: { color: '#1f2937' }, msg: 'El texto de la página debe ser `#1f2937` (ponlo en `body`).' },
        { label: 'Cabecera morada', selector: 'header', style: { 'background-color': '#4c1d95' }, msg: 'El `header` necesita fondo `#4c1d95`.' },
        { label: 'h1 blanco', selector: 'h1', style: { color: 'white' }, msg: 'El `h1` debe ser blanco.' },
        { label: 'Subtítulo', selector: '.subtitulo', style: { color: '#ddd6fe', 'font-style': 'italic' }, msg: 'El `.subtitulo` en `#ddd6fe` y en cursiva.' },
        { label: 'h2 morados', selector: 'h2', min: 2, style: { color: '#6d28d9' }, msg: 'Los `h2` de color `#6d28d9`.' },
        { label: 'Pie a la derecha', selector: 'footer', style: { 'text-align': 'right' }, msg: 'El `footer` con `text-align: right`.' },
        { label: 'Pie de 14px', selector: 'footer p', style: { 'font-size': '14px' }, msg: 'El texto del pie de `14px`.' },
      ],
      sinAvisos: true,
    },
    hints: [
      { level: 'Orientación', text: 'Una regla por cada elemento que cambia: body, header, h1, .subtitulo, h2 y footer.' },
      { level: 'Razonamiento', text: 'El texto de la página va en `body` y lo heredan todos; el `h1` y el subtítulo lo cambian por el suyo.' },
      { level: 'Pseudocódigo', text: 'body { letra; color }\nheader { fondo }\nh1 { blanco }\n.subtitulo { color; cursiva }\nh2 { color }\nfooter { derecha; 14px }', pre: true },
      { level: 'Ayuda técnica', text: 'Si pones `font-size: 14px` en `footer`, su párrafo lo hereda.' },
    ],
    solution: { code: 'body {\n  font-family: Arial, sans-serif;\n  color: #1f2937;\n}\n\nheader {\n  background-color: #4c1d95;\n}\n\nh1 {\n  color: white;\n}\n\n.subtitulo {\n  color: #ddd6fe;\n  font-style: italic;\n}\n\nh2 {\n  color: #6d28d9;\n}\n\nfooter {\n  text-align: right;\n  font-size: 14px;\n}', explanation: 'Lo general en `body`; cada zona con su regla. Lo que pones en un elemento lo heredan sus hijos.' },
  },
  'css-color-predict': {
    id: 'css-color-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: T,
    title: '¿De qué color sale?', difficulty: 2, xp: 10, concepts: ['css-color', 'css-herencia'],
    prompt: '¿De qué color se ve el párrafo «Mañana hay excursión.»?',
    pagina: P_NOTICIAS,
    code: 'body {\n  color: navy;\n}\n\n.aviso {\n  color: crimson;\n}\n\nh1 {\n  color: teal;\n}',
    options: [
      { text: 'Azul marino (navy)', correct: true },
      { text: 'Carmesí (crimson)', concept: 'css-color', why: 'Ese párrafo no tiene la clase `aviso`.' },
      { text: 'Negro', concept: 'css-color', why: 'El color se **hereda**: el párrafo está dentro de `body`, que es azul marino.' },
    ],
    explain: ['Ninguna regla elige directamente ese párrafo.', '`color` se hereda del padre: el `body` es azul marino.'],
  },
});

export const REVIEW_M1 = [
  { id: 'css-r-regla', concept: 'css-reglas', mode: 'choice', question: '¿Con qué termina cada declaración?', options: [{ text: 'Con punto y coma', correct: true }, { text: 'Con dos puntos' }, { text: 'Con una llave' }], explain: '`color: red;`' },
  { id: 'css-r-ignora', concept: 'css-reglas', mode: 'choice', question: 'Si el navegador no entiende una declaración…', options: [{ text: 'la ignora y sigue', correct: true }, { text: 'muestra un error' }, { text: 'ignora todo el CSS' }], explain: 'CSS es permisivo, como HTML.' },
  { id: 'css-r-id', concept: 'css-selectores', mode: 'text', question: '¿Qué símbolo va delante de un id en un selector?', answer: '#', explain: '`#portada` selecciona el elemento con id="portada".' },
  { id: 'css-r-link', concept: 'css-que-es', mode: 'choice', question: '¿Qué elemento enlaza una hoja de estilos externa?', options: [{ text: '`<link rel="stylesheet" href="…">`', correct: true }, { text: '`<a href="estilos.css">`' }, { text: '`<style src="…">`' }], explain: 'Va en el `<head>`.' },
  { id: 'css-r-rgb', concept: 'css-color', mode: 'choice', question: '`rgb(255, 0, 0)` es…', options: [{ text: 'Rojo', correct: true }, { text: 'Verde' }, { text: 'Blanco' }], explain: 'Rojo al máximo, verde y azul a 0.' },
];
