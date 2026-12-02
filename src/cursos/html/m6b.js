// HTML · Módulo 6 (continuación) · Formularios a fondo.
// MDN «Client-side form validation» (pattern, minlength) · «The HTML autocomplete attribute» ·
// inputmode · <datalist> · tipos de <button>. web.dev Learn HTML «Forms». Llega tras los tipos
// de campo: ahora, formularios cómodos de rellenar (sobre todo en el móvil) y bien validados.

export const CONCEPTS_M6B = {
  'html-form-pro': { name: 'Formularios a fondo: pattern, autocomplete, inputmode, datalist y botones', short: 'Formularios pro' },
};

// ===================================================================== 6.3
const L_FORM_PRO = {
  id: 'html-form-pro', moduleId: 'html-m6', code: '6.3', title: 'Formularios cómodos y bien validados', minutes: 35, bonusXp: 30,
  teaser: 'Un buen formulario se rellena casi solo: el navegador propone tus datos, el móvil saca el teclado adecuado y los errores se avisan antes de enviar.',
  celebration: 'Ya sabes hacer formularios que se rellenan solos, sacan el teclado correcto y validan formatos.',
  objectives: ['Validar formatos con `pattern` y dar pistas con `title`', 'Dejar que el navegador rellene con `autocomplete`', 'Elegir el teclado del móvil con `inputmode`', 'Sugerir opciones con `<datalist>`', 'Usar el tipo de botón correcto'],
  prerequisites: ['Lecciones 6.1 y 6.2'],
  steps: [
    {
      id: 'pattern', title: 'Validar formatos: pattern', concepts: ['html-form-pro'],
      blocks: [
        { type: 'p', text: '`pattern` exige que el texto siga un **formato**, escrito como expresión regular. Si no lo cumple, el navegador no envía el formulario y muestra un aviso; con `title` explicas el formato esperado. Algunos patrones útiles: `[0-9]{5}` (cinco cifras, un código postal), `[0-9]{9}` (nueve cifras) o `[A-Za-z]{3}` (tres letras).' },
        { type: 'code', run: true, code: '<form>\n  <label for="cp">Código postal</label>\n  <input id="cp" name="cp" required\n         pattern="[0-9]{5}" title="Cinco cifras, por ejemplo 28013"\n         inputmode="numeric" autocomplete="postal-code">\n  <button>Enviar</button>\n</form>' },
        { type: 'p', text: 'Escribe «280» y pulsa Enviar: el navegador lo detiene y muestra tu `title`. Ojo: la validación del navegador es una **ayuda**; el servidor debe volver a comprobarlo todo.' },
        {
          type: 'check', id: 'html-q-pattern', concept: 'html-form-pro', mode: 'choice',
          question: '¿Qué textos acepta `pattern="[0-9]{4}"`?',
          options: [
            { text: 'Exactamente cuatro cifras, como «2026»', correct: true },
            { text: 'Cualquier número hasta 4', why: '`{4}` es «cuatro veces», no un valor máximo.' },
            { text: 'Cualquier texto que contenga cuatro cifras', why: 'El patrón tiene que cumplirse en todo el campo, de principio a fin.' },
          ],
        },
      ],
    },
    {
      id: 'autocomplete', title: 'Que se rellene solo', concepts: ['html-form-pro'],
      blocks: [
        { type: 'p', text: '`autocomplete` le dice al navegador **qué dato** es cada campo, para que proponga lo que ya tiene guardado: `name` (nombre completo), `email`, `tel`, `street-address`, `postal-code`, `current-password` (la contraseña al iniciar sesión), `new-password` (al registrarse). Y `inputmode` elige el **teclado del móvil**: `numeric` (solo cifras), `tel`, `email`, `decimal`.' },
        { type: 'code', run: true, code: '<form>\n  <label for="nombre">Nombre</label>\n  <input id="nombre" name="nombre" autocomplete="name">\n\n  <label for="correo">Correo</label>\n  <input id="correo" name="correo" type="email" autocomplete="email">\n\n  <label for="tel">Teléfono</label>\n  <input id="tel" name="tel" type="tel" autocomplete="tel">\n\n  <label for="codigo">Código de verificación</label>\n  <input id="codigo" name="codigo" inputmode="numeric" autocomplete="one-time-code">\n</form>' },
        { type: 'callout', tone: 'tip', title: 'type o inputmode', text: '`type="number"` es para **cantidades** (pone flechas para subir y bajar y quita los ceros de delante). Para cifras que no son cantidades (códigos, DNI, tarjetas), mejor `inputmode="numeric"` con `pattern`.' },
      ],
    },
    {
      id: 'datalist', title: 'Sugerencias y botones', concepts: ['html-form-pro'],
      blocks: [
        { type: 'p', text: '`<datalist>` ofrece **sugerencias** a un campo de texto (a diferencia de `select`, se puede escribir otra cosa). Se une al campo con `list="id"`.' },
        { type: 'code', run: true, code: '<label for="marca">Marca de tu moto</label>\n<input id="marca" name="marca" list="marcas">\n<datalist id="marcas">\n  <option value="Honda">\n  <option value="Kawasaki">\n  <option value="Vespa">\n  <option value="Yamaha">\n</datalist>' },
        {
          type: 'more', summary: 'Los tres tipos de botón', items: [
            '`<button type="submit">` (el valor por defecto): **envía** el formulario.',
            '`<button type="reset">`: **borra** todo lo escrito. Úsalo poco: es fácil pulsarlo sin querer.',
            '`<button type="button">`: **no hace nada** por sí solo (para JavaScript: «mostrar contraseña», «añadir otro»). Si dentro de un formulario olvidas el `type`, ¡enviará el formulario!',
          ],
        },
        {
          type: 'check', id: 'html-q-button-type', concept: 'html-form-pro', mode: 'choice',
          question: 'Dentro de un `<form>`, escribes `<button>Mostrar contraseña</button>`. ¿Qué pasa al pulsarlo?',
          options: [
            { text: 'Envía el formulario, porque el tipo por defecto es `submit`', correct: true },
            { text: 'Nada', why: 'Eso sería con `type="button"`.' },
            { text: 'Muestra la contraseña', why: 'Para eso hace falta JavaScript; y sin `type="button"`, además, envía el formulario.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'html-formpro-fix' },
    { id: 'a2', activity: 'html-formpro-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`pattern` exige un formato (con `title` para explicarlo); el servidor también valida.',
    '`autocomplete` dice qué dato es: `name`, `email`, `tel`, `postal-code`, `new-password`…',
    '`inputmode` elige el teclado del móvil; `type="number"` solo para cantidades.',
    '`<datalist>` sugiere opciones (`list="id"`).',
    'Botones: `submit` (por defecto), `reset` y `button`.',
  ],
};

export const LESSONS_M6B = [L_FORM_PRO];

// ===================================================================== actividades
const T = 'Formularios a fondo';

export const ACTIVITIES_M6B = {
  'html-formpro-fix': {
    id: 'html-formpro-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: T,
    title: 'El registro que molesta', difficulty: 3, xp: 30, concepts: ['html-form-pro', 'html-campos'],
    statement: 'Este formulario de registro funciona, pero es incómodo y tiene un fallo grave. Corrígelo:\n\n1. Al pulsar «Mostrar contraseña» se **envía** el formulario.\n2. El navegador no propone el nombre ni el correo guardados: añade el `autocomplete` adecuado (`name`, `email`).\n3. La contraseña es nueva: `autocomplete="new-password"`.\n4. El código postal usa `type="number"` (con flechas y que borra el 0 de «08001»): cámbialo por un texto con `inputmode="numeric"` y `pattern="[0-9]{5}"`.',
    starter: '<form action="/registro" method="post">\n  <label for="nombre">Nombre</label>\n  <input id="nombre" name="nombre" required>\n\n  <label for="correo">Correo</label>\n  <input id="correo" name="correo" type="email" required>\n\n  <label for="clave">Contraseña</label>\n  <input id="clave" name="clave" type="password" minlength="8" required>\n  <button>Mostrar contraseña</button>\n\n  <label for="cp">Código postal</label>\n  <input id="cp" name="cp" type="number">\n\n  <button type="submit">Crear cuenta</button>\n</form>',
    spec: {
      dom: [
        { label: '1. Mostrar no envía', selector: 'button', textIncludes: 'Mostrar', attr: 'type', attrValue: 'button', msg: '«Mostrar contraseña» necesita `type="button"`.' },
        { label: '2. Nombre', selector: '#nombre', attr: 'autocomplete', attrValue: 'name', msg: '`autocomplete="name"` en el nombre.' },
        { label: '2. Correo', selector: '#correo', attr: 'autocomplete', attrValue: 'email', msg: '`autocomplete="email"` en el correo.' },
        { label: '3. Contraseña nueva', selector: '#clave', attr: 'autocomplete', attrValue: 'new-password', msg: '`autocomplete="new-password"` en la contraseña.' },
        { label: '4. Código postal sin number', selector: '#cp[type="number"]', min: 0, max: 0, msg: 'Quita `type="number"` del código postal.' },
        { label: '4. Teclado numérico', selector: '#cp', attr: 'inputmode', attrValue: 'numeric', msg: '`inputmode="numeric"` en el código postal.' },
        { label: '4. Cinco cifras', selector: '#cp', attr: 'pattern', attrValue: '[0-9]{5}', msg: '`pattern="[0-9]{5}"` en el código postal.' },
        { label: 'Crear cuenta sigue enviando', selector: 'button[type="submit"]', text: 'Crear cuenta', msg: 'No toques el botón «Crear cuenta».' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Cuatro arreglos, todos con atributos: ningún elemento nuevo.' },
      { level: 'Razonamiento', text: 'Un `button` sin `type` dentro de un `form` es de tipo `submit`.' },
      { level: 'Pseudocódigo', text: 'button type="button"\nautocomplete: name, email, new-password\ncp: inputmode="numeric" pattern="[0-9]{5}"', pre: true },
      { level: 'Ayuda técnica', text: 'Puedes añadir `title="Cinco cifras"` al código postal para explicar el formato.' },
    ],
    solution: { code: '<form action="/registro" method="post">\n  <label for="nombre">Nombre</label>\n  <input id="nombre" name="nombre" autocomplete="name" required>\n\n  <label for="correo">Correo</label>\n  <input id="correo" name="correo" type="email" autocomplete="email" required>\n\n  <label for="clave">Contraseña</label>\n  <input id="clave" name="clave" type="password" minlength="8" autocomplete="new-password" required>\n  <button type="button">Mostrar contraseña</button>\n\n  <label for="cp">Código postal</label>\n  <input id="cp" name="cp" inputmode="numeric" pattern="[0-9]{5}" title="Cinco cifras" autocomplete="postal-code">\n\n  <button type="submit">Crear cuenta</button>\n</form>', explanation: 'El navegador rellena lo que sabe, el móvil saca el teclado de cifras y el botón auxiliar ya no envía.' },
    wrongs: [{ code: '<form action="/registro" method="post">\n  <label for="nombre">Nombre</label>\n  <input id="nombre" name="nombre" autocomplete="name" required>\n\n  <label for="correo">Correo</label>\n  <input id="correo" name="correo" type="email" autocomplete="email" required>\n\n  <label for="clave">Contraseña</label>\n  <input id="clave" name="clave" type="password" minlength="8" autocomplete="new-password" required>\n  <button type="button">Mostrar contraseña</button>\n\n  <label for="cp">Código postal</label>\n  <input id="cp" name="cp" type="number" inputmode="numeric" pattern="[0-9]{5}">\n\n  <button type="submit">Crear cuenta</button>\n</form>', category: 'logica' }],
  },
  'html-formpro-build': {
    id: 'html-formpro-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'La inscripción a la ruta', difficulty: 3, xp: 35, concepts: ['html-form-pro', 'html-form'],
    statement: 'Escribe el formulario de inscripción (`action="/inscripcion"`, `method="post"`), cada campo con su `label`:\n\n- **Teléfono** (`id="tel"`): `type="tel"`, obligatorio, con `autocomplete="tel"` y `pattern="[0-9]{9}"`;\n- **Marca de la moto** (`id="marca"`): texto con sugerencias de un `datalist` con `id="marcas"` y al menos **tres** opciones;\n- **Matrícula** (`id="matricula"`): obligatoria, con `pattern="[0-9]{4}[A-Z]{3}"` y un `title` que explique el formato;\n- un botón para **borrar** el formulario y otro para **enviar**.',
    starter: '',
    spec: {
      dom: [
        { label: 'Formulario', selector: 'form[action="/inscripcion"][method="post"]', msg: '`<form action="/inscripcion" method="post">`.' },
        { label: 'Etiquetas', selector: 'label[for="tel"], label[for="marca"], label[for="matricula"]', min: 3, msg: 'Cada campo con su `<label for="…">`.' },
        { label: 'Teléfono', selector: '#tel[type="tel"][required][autocomplete="tel"][name]', msg: 'Teléfono: `type="tel"`, `name`, `required` y `autocomplete="tel"`.' },
        { label: 'Teléfono: nueve cifras', selector: '#tel', attr: 'pattern', attrValue: '[0-9]{9}', msg: 'Teléfono: `pattern="[0-9]{9}"`.' },
        { label: 'Marca con sugerencias', selector: '#marca[list="marcas"][name]', msg: 'El campo de la marca: `list="marcas"` (y su `name`).' },
        { label: 'datalist con 3 opciones', selector: 'datalist#marcas option[value]', min: 3, msg: 'Un `<datalist id="marcas">` con al menos tres `<option value="…">`.' },
        { label: 'Matrícula', selector: '#matricula[required][name]', attr: 'pattern', attrValue: '[0-9]{4}[A-Z]{3}', msg: 'Matrícula: `name`, `required` y `pattern="[0-9]{4}[A-Z]{3}"`.' },
        { label: 'Matrícula explicada', selector: '#matricula', attr: 'title', msg: 'Explica el formato de la matrícula con `title`.' },
        { label: 'Botón de borrar', selector: 'form button[type="reset"]', msg: 'Un `<button type="reset">`.' },
        { label: 'Botón de enviar', selector: 'form button[type="submit"], form button:not([type])', msg: 'Un botón para enviar (`type="submit"`).' },
      ],
      sinAvisos: true,
    },
    hints: [
      { level: 'Orientación', text: 'Tres pares label + campo, un `datalist` y dos botones, todo dentro del `form`.' },
      { level: 'Razonamiento', text: 'El `list` del campo debe coincidir con el `id` del `datalist`.' },
      { level: 'Pseudocódigo', text: 'form action method\n  label + input#tel (tel, required, autocomplete, pattern)\n  label + input#marca list="marcas"\n  datalist#marcas > option ×3\n  label + input#matricula (required, pattern, title)\n  button reset · button submit', pre: true },
      { level: 'Ayuda técnica', text: 'Matrícula española: 4 cifras y 3 letras, por ejemplo 1234BCD.' },
    ],
    solution: { code: '<form action="/inscripcion" method="post">\n  <label for="tel">Teléfono</label>\n  <input id="tel" name="tel" type="tel" autocomplete="tel" pattern="[0-9]{9}" required>\n\n  <label for="marca">Marca de la moto</label>\n  <input id="marca" name="marca" list="marcas">\n  <datalist id="marcas">\n    <option value="Honda">\n    <option value="Kawasaki">\n    <option value="Vespa">\n  </datalist>\n\n  <label for="matricula">Matrícula</label>\n  <input id="matricula" name="matricula" pattern="[0-9]{4}[A-Z]{3}" title="Cuatro cifras y tres letras en mayúscula, como 1234BCD" required>\n\n  <button type="reset">Borrar</button>\n  <button type="submit">Inscribirme</button>\n</form>', explanation: 'Cada campo pide el formato justo, ayuda a rellenarlo y explica qué espera.' },
  },
};

export const REVIEW_M6B = [
  { id: 'html-r-pattern', concept: 'html-form-pro', mode: 'text', question: 'Completa el patrón de un código postal español: `pattern="[0-9]{___}"`', answer: '5', explain: 'Cinco cifras.' },
  { id: 'html-r-autocomplete', concept: 'html-form-pro', mode: 'choice', question: 'En un formulario de registro, la contraseña lleva…', options: [{ text: '`autocomplete="new-password"`', correct: true }, { text: '`autocomplete="current-password"`' }], explain: '`current-password` es para iniciar sesión.' },
  { id: 'html-r-inputmode', concept: 'html-form-pro', mode: 'choice', question: 'Para un DNI en el móvil, ¿qué es mejor?', options: [{ text: '`inputmode="numeric"` con `pattern`', correct: true }, { text: '`type="number"`' }], explain: '`number` es para cantidades.' },
  { id: 'html-r-button-type', concept: 'html-form-pro', mode: 'text', question: '¿Qué `type` necesita un botón dentro de un formulario para **no** enviarlo?', answer: 'button', explain: 'Sin `type`, es `submit`.' },
];
