// HTML · Módulo 6 · Formularios.
// MDN «Forms and buttons in HTML» + web.dev Learn Forms. Primero la pieza básica (campo con su
// etiqueta), después la variedad de campos y la validación sin JavaScript.

export const CONCEPTS_M6 = {
  'html-form': { name: 'Formularios: form, input, label y button', short: 'Formularios' },
  'html-campos': { name: 'Tipos de campo y validación', short: 'Campos' },
};

// ===================================================================== 6.1
const L_FORM = {
  id: 'html-formularios', moduleId: 'html-m6', code: '6.1', title: 'Campos y etiquetas', minutes: 30, bonusXp: 25,
  teaser: 'Iniciar sesión, buscar, apuntarse a una actividad… Los formularios son la forma en que una web te escucha.',
  celebration: 'Ya sabes construir un formulario con campos bien etiquetados y un botón para enviarlo.',
  objectives: ['Crear un formulario con `form`, `input` y `button`', 'Asociar cada campo a su `label`', 'Saber para qué sirven `name`, `action` y `method`'],
  prerequisites: ['Módulos 1–5'],
  steps: [
    {
      id: 'piezas', title: 'Las piezas de un formulario', concepts: ['html-form'],
      blocks: [
        { type: 'p', text: '`<form>` agrupa los campos. `<input>` es un campo (elemento **vacío**). `<button>` envía el formulario. Y `<label>` es el texto que explica qué va en cada campo.' },
        { type: 'code', run: true, code: '<form>\n  <label for="nombre">Nombre</label>\n  <input id="nombre" name="nombre">\n  <button>Enviar</button>\n</form>' },
        { type: 'p', text: 'El `for` del `label` coincide con el `id` del campo: así quedan **asociados**. Haz clic en la palabra «Nombre» en la vista previa: el cursor salta al campo.' },
        { type: 'callout', tone: 'info', title: 'Por qué el label es imprescindible', text: 'Sin `label`, un lector de pantalla anuncia solo «campo de texto», sin decir de qué. Además, la etiqueta asociada agranda la zona en la que se puede pulsar, algo que se agradece en el móvil.' },
        { type: 'more', summary: 'Otra forma de asociar: el campo dentro del label', items: ['`<label>Nombre <input name="nombre"></label>` también asocia la etiqueta sin necesidad de `for` e `id`.', 'Las dos formas son válidas; con `for`/`id` tienes más libertad para colocarlos.'] },
        {
          type: 'check', id: 'html-q-label', concept: 'html-form', mode: 'choice',
          question: '¿Qué asocia `<label for="correo">` con su campo?',
          options: [
            { text: 'Que el campo tenga `id="correo"`', correct: true },
            { text: 'Que el campo tenga `name="correo"`', why: '`name` sirve para enviar el dato; la asociación con el `label` va por el `id`.' },
            { text: 'Que el label esté justo encima', why: 'La posición no basta: hace falta `for`/`id` o meter el campo dentro del `label`.' },
          ],
        },
      ],
    },
    {
      id: 'envio', title: 'A dónde van los datos', concepts: ['html-form'],
      blocks: [
        {
          type: 'more', summary: 'name, action y method', items: [
            '`name`: el nombre con el que se envía el dato. Sin `name`, ese campo **no se envía**.',
            '`action`: la dirección del servidor que recibe los datos.',
            '`method="get"`: los datos viajan en la dirección (útil para búsquedas). `method="post"`: viajan aparte (para datos privados o que cambian algo, como un registro).',
          ],
        },
        { type: 'code', code: '<form action="/buscar" method="get">\n  <label for="q">Buscar</label>\n  <input id="q" name="q">\n  <button>Buscar</button>\n</form>', caption: 'Al enviar con «motos», el navegador va a /buscar?q=motos' },
        { type: 'p', text: 'Qué hace el servidor con los datos ya no es HTML: es programación en el servidor (como la API de LunaPy, en PHP).' },
      ],
    },
    { id: 'a1', activity: 'html-form-fix' },
    { id: 'a2', activity: 'html-form-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`form` agrupa; `input` es el campo (vacío); `button` envía.',
    'Cada campo con su `label`: `for` del label = `id` del campo.',
    '`name` es necesario para que el dato se envíe.',
    '`action` dice a dónde; `method` (get/post), cómo.',
  ],
};

// ===================================================================== 6.2
const L_CAMPOS = {
  id: 'html-campos', moduleId: 'html-m6', code: '6.2', title: 'Tipos de campo y validación', minutes: 30, bonusXp: 25,
  teaser: 'Un campo de correo que te avisa si falta la @, un selector de fecha, un teclado numérico en el móvil… todo eso lo da HTML sin una línea de JavaScript.',
  celebration: 'Ya sabes elegir el campo adecuado para cada dato y validar el formulario solo con atributos.',
  objectives: ['Elegir el `type` de cada `input`', 'Usar casillas, botones de opción, listas y áreas de texto', 'Validar con `required`, `min`, `max` y `minlength`'],
  prerequisites: ['Lección 6.1'],
  steps: [
    {
      id: 'tipos', title: 'El tipo adecuado para cada dato', concepts: ['html-campos'],
      blocks: [
        { type: 'p', text: 'El atributo `type` cambia el campo: `email` comprueba que haya @, `number` solo admite números (y en el móvil saca el teclado numérico), `date` muestra un calendario, `password` oculta lo que escribes.' },
        { type: 'code', run: true, code: '<form>\n  <p><label for="c">Correo</label> <input type="email" id="c" name="correo"></p>\n  <p><label for="e">Edad</label> <input type="number" id="e" name="edad" min="12" max="99"></p>\n  <p><label for="f">Fecha</label> <input type="date" id="f" name="fecha"></p>\n  <p><label for="p">Contraseña</label> <input type="password" id="p" name="clave"></p>\n</form>' },
      ],
    },
    {
      id: 'opciones', title: 'Elegir entre opciones', concepts: ['html-campos'],
      blocks: [
        { type: 'p', text: '**Casillas** (`checkbox`): se pueden marcar varias. **Botones de opción** (`radio`): solo una del grupo, y el grupo se forma dándoles **el mismo `name`**. Para varias opciones se agrupan con `<fieldset>` y su título `<legend>`.' },
        { type: 'code', run: true, code: '<form>\n  <fieldset>\n    <legend>Talla</legend>\n    <label><input type="radio" name="talla" value="s"> S</label>\n    <label><input type="radio" name="talla" value="m"> M</label>\n    <label><input type="radio" name="talla" value="l"> L</label>\n  </fieldset>\n  <label><input type="checkbox" name="noticias"> Quiero recibir noticias</label>\n</form>' },
        { type: 'p', text: 'Para una lista desplegable, `<select>` con sus `<option>`. Para un texto largo, `<textarea>` (que sí se cierra).' },
        { type: 'code', run: true, code: '<form>\n  <p><label for="cur">Curso</label>\n    <select id="cur" name="curso">\n      <option value="html">HTML</option>\n      <option value="css">CSS</option>\n    </select></p>\n  <p><label for="com">Comentario</label><br>\n    <textarea id="com" name="comentario" rows="3"></textarea></p>\n</form>' },
        {
          type: 'check', id: 'html-q-radio', concept: 'html-campos', mode: 'choice',
          question: 'Tus botones de opción dejan marcar varios a la vez. ¿Qué pasa casi seguro?',
          options: [
            { text: 'No tienen el mismo `name`', correct: true },
            { text: 'Les falta `value`', why: '`value` es lo que se envía, pero no forma el grupo.' },
            { text: 'Deberían ser `checkbox`', why: 'Al revés: las casillas sí permiten marcar varias.' },
          ],
        },
      ],
    },
    {
      id: 'validar', title: 'Validar sin JavaScript', concepts: ['html-campos'],
      blocks: [
        { type: 'p', text: 'Con atributos, el navegador **no deja enviar** el formulario hasta que los datos son válidos, y explica qué falta: `required` (obligatorio), `min`/`max` (números y fechas), `minlength`/`maxlength` (longitud del texto).' },
        { type: 'code', code: '<input type="email" id="c" name="correo" required>\n<input type="password" id="p" name="clave" minlength="8" required>' },
        { type: 'callout', tone: 'warn', title: 'Validar en el navegador no basta', text: 'Es una ayuda para quien rellena el formulario, pero cualquiera puede saltársela. El servidor **siempre** tiene que volver a comprobar los datos.' },
      ],
    },
    { id: 'a1', activity: 'html-campos-predict' },
    { id: 'a2', activity: 'html-campos-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`type` elige el campo: email, number, date, password…',
    '`radio` (una del grupo, mismo `name`) y `checkbox` (varias); `fieldset` + `legend` para agruparlos.',
    '`select` con `option` para listas; `textarea` para textos largos.',
    '`required`, `min`, `max`, `minlength`: validación en el navegador (el servidor debe validar también).',
  ],
};

export const LESSONS_M6 = [L_FORM, L_CAMPOS];

// ===================================================================== actividades
const T = 'Formularios';

export const ACTIVITIES_M6 = {
  'html-form-fix': {
    id: 'html-form-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: T,
    title: 'Etiquetas desconectadas', difficulty: 2, xp: 20, concepts: ['html-form'],
    statement: 'Al pulsar en «Usuario» o «Ciudad», el cursor no va a su campo: las etiquetas no están asociadas. Además, un campo no se enviaría porque le falta algo. Corrige las asociaciones y lo que falte.',
    starter: '<form>\n  <label for="usuario">Usuario</label>\n  <input id="user" name="usuario">\n  <label>Ciudad</label>\n  <input id="ciudad">\n  <button>Enviar</button>\n</form>',
    spec: {
      dom: [
        { label: 'Usuario asociado', selector: 'label[for="usuario"] ~ input#usuario, label[for="user"] ~ input#user', msg: 'El `for` de «Usuario» y el `id` de su campo tienen que coincidir.' },
        { label: 'Ciudad asociada', selector: 'label[for="ciudad"]', msg: 'La etiqueta «Ciudad» necesita `for="ciudad"`.' },
        { label: 'Todos los campos con name', selector: 'input:not([name])', min: 0, max: 0, msg: 'Un campo sin `name` no se envía: añade `name="ciudad"`.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Compara cada `for` con el `id` del campo que tiene al lado.' },
      { level: 'Razonamiento', text: 'Hay un `for` que no coincide, un `label` sin `for` y un `input` sin `name`.' },
      { level: 'Pseudocódigo', text: 'label for=X  ↔  input id=X name=…', pre: true },
      { level: 'Ayuda técnica', text: 'Pon `id="usuario"`, `for="ciudad"` y `name="ciudad"`.' },
    ],
    solution: { code: '<form>\n  <label for="usuario">Usuario</label>\n  <input id="usuario" name="usuario">\n  <label for="ciudad">Ciudad</label>\n  <input id="ciudad" name="ciudad">\n  <button>Enviar</button>\n</form>', explanation: 'Cada `for` coincide con un `id`, y cada campo tiene su `name`.' },
    wrongs: [{ code: '<form>\n  <label for="usuario">Usuario</label>\n  <input id="usuario" name="usuario">\n  <label for="ciudad">Ciudad</label>\n  <input id="ciudad">\n  <button>Enviar</button>\n</form>', category: 'logica' }],
  },
  'html-form-build': {
    id: 'html-form-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'El buscador', difficulty: 2, xp: 25, concepts: ['html-form'],
    statement: 'Construye un buscador: un formulario que envíe con `method="get"` a `/buscar`, con un campo etiquetado **Buscar** cuyo `name` sea `q`, y un botón **Buscar**.',
    starter: '',
    spec: {
      dom: [
        { label: 'form get a /buscar', selector: 'form[action="/buscar"][method="get"]', msg: 'El `<form>` necesita `action="/buscar"` y `method="get"`.' },
        { label: 'Campo con name="q"', selector: 'form input[name="q"]', msg: 'Falta el campo con `name="q"`.' },
        { label: 'Etiqueta asociada', selector: 'label[for]', msg: 'Asocia la etiqueta «Buscar» con su campo (`for` = `id`).' },
        { label: 'Botón', selector: 'form button', text: 'Buscar', msg: 'Falta el `<button>` con el texto «Buscar».' },
      ],
      must: [{ re: '<label[^>]*for="([^"]+)"[\\s\\S]*id="\\1"|id="([^"]+)"[\\s\\S]*<label[^>]*for="\\2"', msg: 'El `for` de la etiqueta tiene que coincidir con el `id` del campo.', title: 'Etiqueta sin asociar', category: 'comprension' }],
    },
    hints: [
      { level: 'Orientación', text: 'Cuatro piezas: el formulario con sus atributos, la etiqueta, el campo y el botón.' },
      { level: 'Razonamiento', text: '¿Qué atributo dice a dónde se envía? ¿Y cómo?' },
      { level: 'Pseudocódigo', text: 'form(action, method)\n  label(for=q) Buscar\n  input(id=q, name=q)\n  button Buscar', pre: true },
      { level: 'Ayuda técnica', text: 'Mira el ejemplo de la lección: es casi idéntico.' },
    ],
    solution: { code: '<form action="/buscar" method="get">\n  <label for="q">Buscar</label>\n  <input id="q" name="q">\n  <button>Buscar</button>\n</form>', explanation: 'Con `get`, al enviar se va a `/buscar?q=…`.' },
    wrongs: [{ code: '<form action="/buscar" method="get">\n  <label for="busqueda">Buscar</label>\n  <input id="q" name="q">\n  <button>Buscar</button>\n</form>', category: 'comprension' }],
  },
  'html-campos-predict': {
    id: 'html-campos-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: T,
    title: '¿Se envía?', difficulty: 2, xp: 10, concepts: ['html-campos'],
    prompt: 'Escribes «luna.gmail.com» en el correo y «1234» en la contraseña, y pulsas Registrarme. **¿Qué pasa?**',
    code: '<form action="/registro" method="post">\n  <label for="c">Correo</label>\n  <input type="email" id="c" name="correo" required>\n  <label for="p">Contraseña</label>\n  <input type="password" id="p" name="clave" minlength="8" required>\n  <button>Registrarme</button>\n</form>',
    options: [
      { text: 'No se envía: el navegador avisa de que al correo le falta la @', correct: true },
      { text: 'Se envía: no hay JavaScript que lo compruebe', concept: 'html-campos', why: 'No hace falta JavaScript: `type="email"`, `required` y `minlength` hacen que el navegador lo compruebe antes de enviar.' },
      { text: 'Se envía, pero sin la contraseña', concept: 'html-campos', why: 'El navegador no envía nada mientras haya algún campo no válido.' },
    ],
    explain: ['El navegador comprueba los campos en orden antes de enviar.', '«luna.gmail.com» no tiene @: el correo no es válido y lo avisa.', 'Al corregirlo, avisaría de la contraseña (menos de 8 caracteres).'],
  },
  'html-campos-build': {
    id: 'html-campos-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'Inscripción al taller', difficulty: 3, xp: 30, concepts: ['html-campos', 'html-form'],
    statement: 'Crea el formulario de inscripción (todos los campos con su etiqueta asociada y su `name`):\n\n- **Correo**: tipo correo y obligatorio;\n- **Edad**: número entre 12 y 99;\n- **Turno**: botones de opción **Mañana** y **Tarde** (solo uno), agrupados en un `fieldset` con `legend` **Turno**;\n- un botón **Inscribirme**.',
    starter: '',
    spec: {
      dom: [
        { label: 'Correo obligatorio', selector: 'input[type="email"][required][name]', msg: 'El correo: `type="email"`, `required` y `name`.' },
        { label: 'Edad entre 12 y 99', selector: 'input[type="number"][min="12"][max="99"][name]', msg: 'La edad: `type="number"`, `min="12"`, `max="99"` y `name`.' },
        { label: 'fieldset con legend «Turno»', selector: 'fieldset > legend', text: 'Turno', msg: 'Agrupa los turnos en un `fieldset` con `<legend>Turno</legend>`.' },
        { label: 'Dos radio en el mismo grupo', selector: 'fieldset input[type="radio"][name]', min: 2, max: 2, msg: 'Dos `type="radio"` dentro del `fieldset`, cada uno con `name`.' },
        { label: 'Botón', selector: 'button', text: 'Inscribirme', msg: 'Falta el botón «Inscribirme».' },
        { label: 'Etiquetas', selector: 'label', min: 4, msg: 'Cada campo necesita su `label` (correo, edad y los dos turnos).' },
      ],
      must: [{ re: 'type="radio"[^>]*name="([^"]+)"[\\s\\S]*type="radio"[^>]*name="\\1"|name="([^"]+)"[^>]*type="radio"[\\s\\S]*name="\\2"[^>]*type="radio"', msg: 'Los dos botones de opción deben tener **el mismo** `name` para que solo se pueda marcar uno.', title: 'Grupo de opciones roto', category: 'comprension' }],
    },
    hints: [
      { level: 'Orientación', text: 'Ve campo a campo: tipo, atributos de validación, `name` y etiqueta.' },
      { level: 'Razonamiento', text: '¿Qué hace que dos botones de opción formen un grupo?' },
      { level: 'Pseudocódigo', text: 'form\n  label + input email required\n  label + input number min max\n  fieldset: legend, label>radio(name=turno) ×2\n  button', pre: true },
      { level: 'Ayuda técnica', text: '`<label><input type="radio" name="turno" value="manana"> Mañana</label>`' },
    ],
    solution: { code: '<form action="/inscripcion" method="post">\n  <p><label for="c">Correo</label>\n    <input type="email" id="c" name="correo" required></p>\n  <p><label for="e">Edad</label>\n    <input type="number" id="e" name="edad" min="12" max="99"></p>\n  <fieldset>\n    <legend>Turno</legend>\n    <label><input type="radio" name="turno" value="manana"> Mañana</label>\n    <label><input type="radio" name="turno" value="tarde"> Tarde</label>\n  </fieldset>\n  <button>Inscribirme</button>\n</form>', explanation: 'Cada dato con su tipo y su validación; los turnos comparten `name` para que solo se elija uno.' },
    wrongs: [{ code: '<form>\n  <label for="c">Correo</label><input type="email" id="c" name="correo" required>\n  <label for="e">Edad</label><input type="number" id="e" name="edad" min="12" max="99">\n  <fieldset><legend>Turno</legend>\n  <label><input type="radio" name="t1"> Mañana</label>\n  <label><input type="radio" name="t2"> Tarde</label></fieldset>\n  <button>Inscribirme</button>\n</form>', category: 'comprension' }],
  },
  'html-reto-opinion': {
    id: 'html-reto-opinion', type: 'code', variant: 'build', kindLabel: 'Reto del módulo', topic: T,
    title: 'Formulario de opinión', difficulty: 3, xp: 50, concepts: ['html-form', 'html-campos'],
    unlock: { any: ['html-form-build', 'html-campos-build', 'html-form-fix'], count: 2, text: 'Supera al menos 2 actividades del módulo 6' },
    statement: 'El centro quiere saber qué te ha parecido el curso. Crea un formulario que se envíe por `post` a `/opinion` con:\n\n- **Nombre** (texto, opcional);\n- **Valoración**: lista desplegable con al menos 3 opciones, obligatoria;\n- **¿Qué temas te han gustado?**: casillas (al menos 3) agrupadas con `fieldset` y `legend`;\n- **Comentario**: área de texto de al menos 10 caracteres;\n- botón **Enviar opinión**.\n\nTodos los campos con etiqueta asociada y `name`.',
    starter: '',
    spec: {
      dom: [
        { label: 'form post /opinion', selector: 'form[action="/opinion"][method="post"]', msg: 'El `form` necesita `action="/opinion"` y `method="post"`.' },
        { label: 'Nombre opcional', selector: 'input[name]:not([type]):not([required]), input[type="text"][name]:not([required])', msg: 'Falta el campo de texto «Nombre» (sin `required`).' },
        { label: 'Valoración: select obligatorio', selector: 'select[name][required]', msg: 'La valoración es un `select` con `name` y `required`.' },
        { label: '3 opciones o más', selector: 'select option', min: 3, msg: 'El `select` tiene al menos tres `option`.' },
        { label: 'Casillas en fieldset', selector: 'fieldset input[type="checkbox"][name]', min: 3, msg: 'Al menos tres casillas (`checkbox`) con `name`, dentro de un `fieldset`.' },
        { label: 'legend', selector: 'fieldset > legend', msg: 'El `fieldset` lleva su `legend`.' },
        { label: 'Comentario', selector: 'textarea[name][minlength="10"]', msg: 'El comentario es un `textarea` con `name` y `minlength="10"`.' },
        { label: 'Botón', selector: 'button', text: 'Enviar opinión', msg: 'Falta el botón «Enviar opinión».' },
        { label: 'Etiquetas para select y textarea', selector: 'label[for]', min: 3, msg: 'Nombre, valoración y comentario necesitan su `label for`.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Haz una lista de campos con su tipo antes de escribir.' },
      { level: 'Razonamiento', text: '¿Por qué casillas y no botones de opción para los temas? Porque se pueden elegir varios.' },
      { level: 'Pseudocódigo', text: 'form(post /opinion)\n  label+input nombre\n  label+select(required) > option ×3\n  fieldset: legend, label>checkbox ×3\n  label+textarea(minlength 10)\n  button', pre: true },
      { level: 'Ayuda técnica', text: 'Reúne lo que ya hiciste en «Inscripción al taller» y añade `select` y `textarea`.' },
    ],
    solution: {
      code: '<form action="/opinion" method="post">\n  <p><label for="n">Nombre</label>\n    <input type="text" id="n" name="nombre"></p>\n  <p><label for="v">Valoración</label>\n    <select id="v" name="valoracion" required>\n      <option value="">Elige…</option>\n      <option value="3">Me ha encantado</option>\n      <option value="2">Bien</option>\n      <option value="1">Mejorable</option>\n    </select></p>\n  <fieldset>\n    <legend>¿Qué temas te han gustado?</legend>\n    <label><input type="checkbox" name="temas" value="texto"> Texto</label>\n    <label><input type="checkbox" name="temas" value="enlaces"> Enlaces</label>\n    <label><input type="checkbox" name="temas" value="tablas"> Tablas</label>\n  </fieldset>\n  <p><label for="com">Comentario</label><br>\n    <textarea id="com" name="comentario" minlength="10" rows="4"></textarea></p>\n  <button>Enviar opinión</button>\n</form>',
      explanation: 'Un campo para cada tipo de dato, todos etiquetados y con `name`, y validación con atributos.',
    },
  },
};

export const REVIEW_M6 = [
  { id: 'html-r-for', concept: 'html-form', mode: 'choice', question: '¿Con qué atributo del campo coincide el `for` de un `label`?', options: [{ text: '`id`', correct: true }, { text: '`name`' }, { text: '`type`' }], explain: '`for` = `id`.' },
  { id: 'html-r-name', concept: 'html-form', mode: 'choice', question: 'Un campo sin `name`…', options: [{ text: 'no se envía', correct: true }, { text: 'se envía con un nombre por defecto' }], explain: '`name` es la clave del dato enviado.' },
  { id: 'html-r-radio', concept: 'html-campos', mode: 'choice', question: '¿Qué tipo de campo permite marcar solo una opción del grupo?', options: [{ text: '`radio`', correct: true }, { text: '`checkbox`' }], explain: 'Mismo `name` = un grupo.' },
  { id: 'html-r-required', concept: 'html-campos', mode: 'text', question: '¿Qué atributo hace obligatorio un campo?', answer: 'required', explain: 'Es booleano.' },
];
