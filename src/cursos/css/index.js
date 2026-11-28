// Curso de CSS (prototipo): temario completo y la lección 1.1 con actividades reales.
// En este prototipo el CSS se escribe en un bloque <style> de la propia página; las
// actividades se comprueban con los estilos calculados por el navegador (engine/web.js).

export const CONCEPTS = {
  'css-reglas': { name: 'Reglas: selector, propiedad y valor', short: 'Reglas' },
  'css-selectores': { name: 'Selectores de etiqueta, clase e id', short: 'Selectores' },
  'css-color': { name: 'Colores y tipografía', short: 'Color' },
  'css-cascada': { name: 'Cascada y especificidad', short: 'Cascada' },
};

export const MODULES = [
  {
    id: 'css-m1', num: 1, title: 'Primeros estilos', book: ['MDN · Primeros pasos con CSS'], cisco: '',
    objectives: ['Leer y escribir una regla CSS', 'Seleccionar por etiqueta, clase e id', 'Cambiar colores y tipografía'],
    prerequisites: ['HTML · Módulo 1'],
    lessons: [
      { id: 'css-reglas', title: 'Reglas y selectores' },
      { title: 'Colores, fuentes y unidades' },
      { title: 'La cascada: quién gana' },
    ],
  },
  { id: 'css-m2', num: 2, title: 'El modelo de caja', book: ['MDN · El modelo de caja'], cisco: '', objectives: ['margin, border, padding y content', 'box-sizing'], prerequisites: ['Módulo 1'], lessons: [{ title: 'Margen, borde y relleno' }, { title: 'Anchura, altura y box-sizing' }] },
  { id: 'css-m3', num: 3, title: 'Maquetación con Flexbox', book: ['MDN · Flexbox'], cisco: '', objectives: ['Alinear en una dimensión', 'Repartir el espacio'], prerequisites: ['Módulo 2'], lessons: [{ title: 'Ejes y alineación' }, { title: 'Crecer y encoger' }] },
  { id: 'css-m4', num: 4, title: 'Maquetación con Grid', book: ['MDN · CSS Grid'], cisco: '', objectives: ['Diseñar en filas y columnas', 'Áreas con nombre'], prerequisites: ['Módulo 3'], lessons: [{ title: 'Filas, columnas y huecos' }] },
  { id: 'css-m5', num: 5, title: 'Diseño adaptable', book: ['MDN · Diseño responsivo'], cisco: '', objectives: ['Media queries', 'Pensar primero en el móvil'], prerequisites: ['Módulo 4'], lessons: [{ title: 'Media queries' }] },
  { id: 'css-m6', num: 6, title: 'Proyecto: dale estilo a tu página', book: ['Proyecto integrador'], cisco: '', objectives: ['Diseñar y maquetar una página completa'], prerequisites: ['Módulos 1–5'], lessons: [{ title: 'Proyecto final' }] },
];

const pagina = (css, cuerpo) => `<!DOCTYPE html>\n<html lang="es">\n<head>\n<style>\n${css}\n</style>\n</head>\n<body>\n${cuerpo}\n</body>\n</html>`;

const L1 = {
  id: 'css-reglas', moduleId: 'css-m1', code: '1.1', title: 'Reglas y selectores', minutes: 20, bonusXp: 20,
  teaser: 'HTML dice qué es cada cosa; CSS dice cómo se ve. Hoy escribirás tus primeras reglas y aprenderás a elegir a qué elementos afectan.',
  celebration: 'Ya sabes escribir reglas CSS y seleccionar elementos por etiqueta, clase e id.',
  objectives: ['Identificar selector, propiedad y valor', 'Seleccionar por etiqueta, clase e id', 'Predecir qué elementos cambian'],
  prerequisites: ['Saber escribir etiquetas HTML'],
  steps: [
    {
      id: 'regla', title: 'Anatomía de una regla', concepts: ['css-reglas'],
      blocks: [
        { type: 'p', text: 'Una **regla** CSS tiene dos partes: el **selector** (a qué elementos afecta) y, entre llaves, las **declaraciones** `propiedad: valor;`.' },
        { type: 'code', code: 'h1 {\n  color: rebeccapurple;\n  font-size: 40px;\n}', caption: 'Selector h1 · dos declaraciones · cada una acaba en ;' },
        { type: 'p', text: 'Pruébalo: cambia el color o el tamaño y vuelve a ejecutar.' },
        { type: 'code', run: true, code: pagina('h1 {\n  color: rebeccapurple;\n  font-size: 40px;\n}', '<h1>Hola, CSS</h1>\n<p>Este párrafo no cambia.</p>') },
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
      id: 'selectores', title: 'Etiqueta, clase e id', concepts: ['css-selectores'],
      blocks: [
        { type: 'p', text: 'Con una **etiqueta** (`p`) seleccionas todos los párrafos. Con una **clase** (`.aviso`) solo los elementos con `class="aviso"`. Con un **id** (`#portada`) un único elemento.' },
        { type: 'code', run: true, code: pagina('p { color: gray; }\n.aviso { color: crimson; font-weight: bold; }\n#portada { background: gold; }', '<h1 id="portada">Noticias</h1>\n<p>Párrafo normal.</p>\n<p class="aviso">¡Párrafo con la clase aviso!</p>\n<p>Otro párrafo normal.</p>') },
        { type: 'callout', tone: 'tip', title: 'Clase mejor que id', text: 'Una clase se puede reutilizar en muchos elementos; un id debe ser único. Para dar estilo, casi siempre conviene una clase.' },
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
    { id: 'a1', activity: 'css-predict' },
    { id: 'a2', activity: 'css-complete' },
    { id: 'a3', activity: 'css-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Una regla = selector + declaraciones `propiedad: valor;` entre llaves.',
    '`p` elige por etiqueta, `.clase` por clase y `#id` por id.',
    'Las clases se reutilizan; los id son únicos.',
  ],
};

export const LESSONS = [L1];

const TOPIC = 'Selectores';

export const ACTIVITIES = {
  'css-predict': {
    id: 'css-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: TOPIC,
    title: '¿Cuántos cambian?', difficulty: 1, xp: 10, concepts: ['css-selectores'],
    prompt: '¿**Cuántos** elementos se verán en azul?',
    code: pagina('.nota { color: blue; }', '<p class="nota">Uno</p>\n<p>Dos</p>\n<li class="nota">Tres</li>\n<p class="Nota">Cuatro</p>'),
    options: [
      { text: '2 (Uno y Tres)', correct: true },
      { text: '3', concept: 'css-selectores', why: '«Cuatro» tiene la clase `Nota` con mayúscula: para CSS es una clase distinta.' },
      { text: '1 (solo Uno)', concept: 'css-selectores', why: 'Una clase no depende de la etiqueta: el `<li class="nota">` también la tiene.' },
    ],
    explain: ['`.nota` elige cualquier elemento con la clase nota, sea p, li o lo que sea.', 'Las clases distinguen mayúsculas: `Nota` ≠ `nota`.'],
  },
  'css-complete': {
    id: 'css-complete', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: TOPIC,
    title: 'El cartel de oferta', difficulty: 1, xp: 15, concepts: ['css-selectores', 'css-reglas'],
    statement: 'Completa los `___` para que **solo** el párrafo con la clase `oferta` se vea de color `green` y en negrita (`font-weight: bold`).',
    starter: pagina('___oferta {\n  ___: green;\n  font-weight: bold;\n}', '<p>Pan · 1 €</p>\n<p class="oferta">Leche · 0,80 € ¡oferta!</p>'),
    spec: {
      blanks: true,
      dom: [
        { label: 'La oferta en verde', selector: '.oferta', style: { color: 'green' }, msg: 'El párrafo `.oferta` todavía no es verde. ¿Has usado la propiedad `color`?' },
        { label: 'La oferta en negrita', selector: '.oferta', style: { 'font-weight': 'bold' }, msg: 'Falta la negrita en `.oferta`.' },
        { label: 'El pan no cambia', selector: 'p:not(.oferta)', style: { color: 'black' }, msg: 'El pan también ha cambiado: el selector tiene que elegir solo la clase oferta.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'El primer hueco es el símbolo que indica «clase». El segundo, la propiedad del color del texto.' },
      { level: 'Razonamiento', text: 'Para elegir por clase se escribe un punto delante del nombre.' },
      { level: 'Pseudocódigo', text: '.oferta { color: green; font-weight: bold; }', pre: true },
      { level: 'Ayuda técnica', text: 'Primer hueco: `.` — segundo hueco: `color`.' },
    ],
    solution: { code: pagina('.oferta {\n  color: green;\n  font-weight: bold;\n}', '<p>Pan · 1 €</p>\n<p class="oferta">Leche · 0,80 € ¡oferta!</p>'), explanation: 'El punto selecciona por clase, y `color` cambia el color del texto.' },
  },
  'css-build': {
    id: 'css-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: TOPIC,
    title: 'La portada', difficulty: 2, xp: 25, concepts: ['css-selectores', 'css-color'],
    statement: 'Escribe las reglas para que: el elemento con id `portada` tenga fondo `gold`; **todos** los párrafos se vean de color `gray`; y los elementos con la clase `firma` vayan en cursiva (`font-style: italic`).',
    starter: pagina('/* Escribe aquí tus reglas */\n', '<h1 id="portada">Mi blog</h1>\n<p>Hoy he aprendido CSS.</p>\n<p class="firma">— Luna</p>'),
    spec: {
      dom: [
        { label: '#portada con fondo dorado', selector: '#portada', style: { 'background-color': 'gold' }, msg: 'El título con id `portada` no tiene el fondo `gold`. Recuerda: el id se selecciona con `#`.' },
        { label: 'Párrafos en gris', selector: 'p', min: 2, style: { color: 'gray' }, msg: 'Los párrafos no están en gris.' },
        { label: 'Todos los párrafos en gris', selector: 'p:not(.firma)', style: { color: 'gray' }, msg: 'El primer párrafo no está en gris: usa el selector de etiqueta `p` para elegirlos todos.' },
        { label: '.firma en cursiva', selector: '.firma', style: { 'font-style': 'italic' }, msg: 'La firma no va en cursiva.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Necesitas tres reglas: una por id, una por etiqueta y una por clase.' },
      { level: 'Razonamiento', text: '`#` para id, nada para etiqueta, `.` para clase.' },
      { level: 'Pseudocódigo', text: '#portada { fondo dorado }\np { color gris }\n.firma { cursiva }', pre: true },
      { level: 'Ayuda técnica', text: 'Las propiedades son `background`, `color` y `font-style`.' },
    ],
    solution: { code: pagina('#portada { background: gold; }\np { color: gray; }\n.firma { font-style: italic; }', '<h1 id="portada">Mi blog</h1>\n<p>Hoy he aprendido CSS.</p>\n<p class="firma">— Luna</p>'), explanation: 'Cada selector apunta a un grupo distinto de elementos. La firma es un párrafo, así que también sale en gris.' },
  },
};

export const REVIEW_ITEMS = [
  { id: 'css-r-id', concept: 'css-selectores', mode: 'text', question: '¿Qué símbolo va delante de un id en un selector?', answer: '#', explain: '`#portada` selecciona el elemento con id="portada".' },
  { id: 'css-r-partes', concept: 'css-reglas', mode: 'choice', question: '¿Con qué termina cada declaración?', options: [{ text: 'Con punto y coma', correct: true }, { text: 'Con dos puntos' }, { text: 'Con una llave' }], explain: '`color: red;`' },
];

export const MAPA = {
  intro: 'Seis módulos para dar estilo y maquetar páginas: de la primera regla a Flexbox, Grid y diseño adaptable. Basado en la guía de CSS de MDN Web Docs.',
  estado: 'Prototipo: el módulo 1 tiene su primera lección completa; el resto del temario está planificado.',
};

export const LAB = {
  intro: 'Escribe una página con su bloque <style> y pulsa Ejecutar para verla. Tu código se guarda automáticamente.',
  ejemplos: [
    { name: 'Tarjeta', code: pagina('.tarjeta {\n  max-width: 260px;\n  padding: 16px;\n  border-radius: 12px;\n  background: #f3e8ff;\n  font-family: sans-serif;\n}\n.tarjeta h2 { color: #6b21a8; margin: 0 0 8px; }', '<div class="tarjeta">\n  <h2>Kuromi</h2>\n  <p>Tarjeta con relleno y bordes redondeados.</p>\n</div>') + '\n' },
    { name: 'Flexbox', code: pagina('.fila { display: flex; gap: 8px; }\n.fila div { flex: 1; padding: 12px; background: #ddd6fe; text-align: center; }', '<div class="fila"><div>1</div><div>2</div><div>3</div></div>') + '\n' },
  ],
  chuleta: [
    ['selector { propiedad: valor; }', 'forma de una regla'],
    ['p · .clase · #id', 'selectores básicos'],
    ['color · background', 'color del texto y del fondo'],
    ['font-size · font-weight', 'tamaño y grosor de letra'],
    ['margin · padding · border', 'el modelo de caja'],
  ],
};
