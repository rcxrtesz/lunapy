// CSS · Módulo 4 · Valores, tamaños y decoración.
// MDN: Values and units → Sizing → Backgrounds and borders → Challenge (content panel) →
// Overflowing content. Llega tras el modelo de caja: ahora toca medir y decorar esas cajas.
import { doc, conPaginas } from './comun.js';

export const CONCEPTS_M4 = {
  'css-unidades': { name: 'Unidades: px, %, em, rem, vw', short: 'Unidades' },
  'css-tamanos': { name: 'Tamaños: width, max-width, min-height', short: 'Tamaños' },
  'css-decoracion': { name: 'Fondos, bordes redondeados y sombras', short: 'Decoración' },
  'css-overflow': { name: 'Contenido que no cabe (overflow)', short: 'Overflow' },
};

const P_TEXTOS = doc('<div class="caja">\n  <p class="em">Texto en em</p>\n  <p class="rem">Texto en rem</p>\n</div>');
const P_ARTICULO = doc('<article class="lectura">\n  <h2>Leer cómodo</h2>\n  <p>Las líneas demasiado largas cansan: la vista se pierde al volver al principio de la siguiente. Entre 60 y 80 caracteres por línea es lo más cómodo para leer en pantalla, y por eso los textos largos se limitan de ancho.</p>\n</article>');
const P_PANEL = doc('<section class="panel">\n  <h2>Próxima quedada</h2>\n  <p>Sábado a las 10:00 en la puerta del parque. Trae agua y casco.</p>\n</section>');
const P_SCROLL = doc('<div class="chat">\n  <p>Hola, ¿vienes mañana?</p>\n  <p>¡Claro! ¿A qué hora?</p>\n  <p>A las diez.</p>\n  <p>Perfecto, llevo el mapa.</p>\n  <p>Y yo, los bocadillos.</p>\n  <p>¡Genial! Hasta mañana.</p>\n</div>');

// ===================================================================== 4.1
const L_UNIDADES = {
  id: 'css-unidades', moduleId: 'css-m4', code: '4.1', title: 'Valores y unidades', minutes: 30, bonusXp: 25,
  teaser: '¿16px, 1em, 1rem o 5%? Cada unidad se calcula de una forma distinta, y elegir bien hace que tu diseño se adapte mejor.',
  celebration: 'Ya sabes elegir la unidad adecuada para cada caso y escribir colores con transparencia.',
  objectives: ['Distinguir unidades absolutas (px) y relativas (%, em, rem, vw)', 'Calcular cuánto vale un em y un rem', 'Escribir colores con transparencia'],
  prerequisites: ['Módulo 3'],
  steps: [
    {
      id: 'absolutas', title: 'Absolutas y relativas', concepts: ['css-unidades'],
      blocks: [
        { type: 'p', text: '`px` (píxeles) es una unidad **absoluta**: siempre mide lo mismo. Las **relativas** dependen de otra cosa: `%` del tamaño del padre, `em` del tamaño de letra del propio elemento (o del padre, en `font-size`), `rem` del tamaño de letra de la **raíz** (`html`, normalmente 16px), y `vw`/`vh` del 1 % del ancho/alto de la ventana.' },
        { type: 'code', run: true, pagina: P_TEXTOS, code: '.caja {\n  font-size: 20px;\n}\n\n.em {\n  font-size: 1.5em;   /* 1,5 × 20px (el padre) = 30px */\n}\n\n.rem {\n  font-size: 1.5rem;  /* 1,5 × 16px (la raíz) = 24px */\n}' },
        { type: 'callout', tone: 'tip', title: '¿Cuál uso?', text: '`rem` para tamaños de letra (respetan la letra que la persona haya elegido en su navegador y no se acumulan). `%` o `max-width` para anchos. `px` para cosas finas como bordes.' },
        {
          type: 'check', id: 'css-q-em', concept: 'css-unidades', mode: 'text',
          question: 'Un `div` tiene `font-size: 10px`. Un párrafo dentro tiene `font-size: 2em`. ¿Cuántos píxeles mide su letra? (solo el número)',
          answer: '20',
          explain: 'En `font-size`, `em` se calcula respecto a la letra del padre: 2 × 10 = 20.',
        },
        {
          type: 'check', id: 'css-q-rem', concept: 'css-unidades', mode: 'choice',
          question: '¿Por qué `rem` no «se acumula» al anidar elementos y `em` sí?',
          options: [
            { text: 'Porque `rem` siempre se calcula respecto a la raíz (`html`), no al padre', correct: true },
            { text: 'Porque `rem` es una unidad absoluta', why: 'Es relativa: depende del tamaño de letra de `html`.' },
            { text: 'Porque `em` solo funciona en títulos', why: '`em` funciona en cualquier elemento.' },
          ],
        },
      ],
    },
    {
      id: 'colores', title: 'Más sobre colores', concepts: ['css-unidades'],
      blocks: [
        { type: 'p', text: 'Además de nombre, hexadecimal y `rgb()`, existe `hsl()`: tono (0–360, la rueda de color), saturación y luminosidad. Con un cuarto valor se añade **transparencia** (de 0, invisible, a 1, opaco): `rgb(0 0 0 / 0.5)` o `#00000080`.' },
        { type: 'code', run: true, pagina: P_PANEL, code: 'body {\n  background-color: hsl(270 60% 92%);\n}\n\n.panel {\n  background-color: rgb(255 255 255 / 0.6);\n  padding: 1rem;\n}' },
      ],
    },
    { id: 'a1', activity: 'css-uni-predict' },
    { id: 'a2', activity: 'css-uni-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`px` absoluta; `%`, `em`, `rem`, `vw`, `vh` relativas.',
    '`em` depende de la letra del elemento/padre (se acumula); `rem`, de la raíz (no se acumula).',
    'Colores con transparencia: `rgb(r g b / 0.5)`, `hsl(…)`.',
  ],
};

// ===================================================================== 4.2
const L_TAMANOS = {
  id: 'css-tamanos', moduleId: 'css-m4', code: '4.2', title: 'Tamaños', minutes: 25, bonusXp: 25,
  teaser: 'Una página tiene que verse bien en un móvil y en una pantalla enorme. La clave no es fijar tamaños, sino ponerles límites.',
  celebration: 'Ya sabes dar tamaños flexibles con límites y centrar una caja en la página.',
  objectives: ['Usar `width` y `height` en porcentaje', 'Poner límites con `max-width` y `min-height`', 'Centrar una caja de bloque con `margin: 0 auto`', 'Hacer que una imagen no se salga de su caja'],
  prerequisites: ['Lección 4.1'],
  steps: [
    {
      id: 'limites', title: 'Tamaños con límites', concepts: ['css-tamanos'],
      blocks: [
        { type: 'p', text: 'Una caja de bloque ocupa por defecto **todo el ancho** disponible. Un `width` fijo (`700px`) se sale de la pantalla en un móvil. Mejor: `max-width: 700px`, que significa «como mucho 700px; si hay menos sitio, encoge».' },
        { type: 'p', text: 'Y para centrar una caja de bloque con ancho limitado: márgenes laterales automáticos, `margin: 0 auto`.' },
        { type: 'code', run: true, pagina: P_ARTICULO, code: '.lectura {\n  max-width: 400px;\n  margin: 0 auto;\n  padding: 1rem;\n  background-color: #f8fafc;\n}' },
        { type: 'more', summary: 'Alto mínimo e imágenes', items: ['`min-height: 200px`: al menos 200px de alto, pero crece si el contenido lo necesita (mejor que un `height` fijo, que puede cortar el texto).', '`img { max-width: 100%; height: auto; }`: la imagen nunca es más ancha que su caja y mantiene la proporción. Es de las reglas más útiles de CSS.'] },
        {
          type: 'check', id: 'css-q-max', concept: 'css-tamanos', mode: 'choice',
          question: 'En un móvil de 360px de ancho, ¿cuánto mide una caja con `max-width: 700px`?',
          options: [
            { text: 'Lo que haya disponible (unos 360px)', correct: true },
            { text: '700px, y se sale de la pantalla', why: 'Eso pasaría con `width: 700px`. `max-width` es solo un límite.' },
            { text: '0px', why: '`max-width` no la encoge del todo: ocupa lo disponible, hasta 700px.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'css-tam-build' },
    { id: 'a2', activity: 'css-tam-predict' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Prefiere `max-width` a `width` fijo: la caja encoge si hace falta.',
    '`margin: 0 auto` centra una caja de bloque con ancho limitado.',
    '`min-height` en lugar de `height` para no cortar contenido.',
    '`img { max-width: 100%; height: auto; }`.',
  ],
};

// ===================================================================== 4.3
const L_DECORACION = {
  id: 'css-decoracion', moduleId: 'css-m4', code: '4.3', title: 'Fondos y bordes', minutes: 25, bonusXp: 25,
  teaser: 'Esquinas redondeadas, degradados, sombras… Con unas pocas propiedades una caja plana pasa a parecer una tarjeta.',
  celebration: 'Ya sabes decorar cajas con degradados, esquinas redondeadas y sombras.',
  objectives: ['Usar degradados con `linear-gradient()`', 'Redondear esquinas con `border-radius`', 'Añadir sombras con `box-shadow`', 'Dar bordes distintos a cada lado'],
  prerequisites: ['Lección 4.2'],
  steps: [
    {
      id: 'fondos', title: 'Fondos', concepts: ['css-decoracion'],
      blocks: [
        { type: 'p', text: '`background-color` es un color liso. `background-image` puede ser una imagen (`url("foto.jpg")`) o un **degradado**: `linear-gradient(dirección, color1, color2)`. La abreviatura `background` acepta cualquiera de los dos.' },
        { type: 'code', run: true, pagina: P_PANEL, code: '.panel {\n  background: linear-gradient(135deg, #a855f7, #ec4899);\n  color: white;\n  padding: 1.5rem;\n}' },
      ],
    },
    {
      id: 'bordes', title: 'Bordes, esquinas y sombras', concepts: ['css-decoracion'],
      blocks: [
        { type: 'p', text: '`border-radius` redondea las esquinas (con `50%` en una caja cuadrada sale un círculo). `box-shadow: desplazamientoX desplazamientoY difuminado color` añade una sombra. Y cada lado puede tener su borde: `border-left: 6px solid gold`.' },
        { type: 'code', run: true, pagina: P_PANEL, code: '.panel {\n  max-width: 320px;\n  padding: 1rem 1.25rem;\n  border-left: 6px solid #a855f7;\n  border-radius: 12px;\n  box-shadow: 0 4px 12px rgb(0 0 0 / 0.15);\n}' },
        {
          type: 'check', id: 'css-q-sombra', concept: 'css-decoracion', mode: 'choice',
          question: 'En `box-shadow: 0 8px 16px gray`, ¿qué indica `8px`?',
          options: [
            { text: 'Cuánto baja la sombra (desplazamiento vertical)', correct: true },
            { text: 'Cuánto se difumina', why: 'El difuminado es el tercer valor (16px).' },
            { text: 'El grosor del borde', why: '`box-shadow` no cambia el borde.' },
          ],
        },
      ],
    },
    { id: 'a1', activity: 'css-deco-build' },
    { id: 'a2', activity: 'css-deco-predict' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`background`: color, imagen o `linear-gradient(…)`.',
    '`border-radius` redondea; `50%` hace un círculo.',
    '`box-shadow: x y difuminado color`.',
    '`border-left`, `border-top`… para un solo lado.',
  ],
};

// ===================================================================== 4.4
const L_OVERFLOW = {
  id: 'css-overflow', moduleId: 'css-m4', code: '4.4', title: 'Desbordamiento', minutes: 15, bonusXp: 15,
  teaser: '¿Qué pasa si el contenido no cabe en su caja? Por defecto, se sale. CSS te deja decidir qué hacer.',
  celebration: 'Ya sabes controlar el contenido que no cabe en su caja.',
  objectives: ['Entender por qué el contenido se sale de una caja con alto fijo', 'Usar `overflow: auto` y `hidden`'],
  prerequisites: ['Lección 4.3'],
  steps: [
    {
      id: 'overflow', title: 'Cuando no cabe', concepts: ['css-overflow'],
      blocks: [
        { type: 'p', text: 'Si fijas el alto de una caja y el contenido es más largo, **se sale** (y se monta encima de lo que venga después). `overflow` decide qué hacer: `visible` (por defecto, se sale), `hidden` (se corta), `auto` (aparece una barra de desplazamiento si hace falta).' },
        { type: 'code', run: true, pagina: P_SCROLL, code: '.chat {\n  height: 120px;\n  overflow: auto;\n  border: 1px solid #cbd5e1;\n  padding: 0 0.75rem;\n}' },
        { type: 'callout', tone: 'warn', title: 'Cuidado con hidden', text: '`overflow: hidden` **esconde** contenido: si es texto, nadie podrá leerlo. Úsalo para recortar decoraciones, no información. Y recuerda que `min-height` suele ser mejor que `height`.' },
      ],
    },
    { id: 'a1', activity: 'css-over-fix' },
    { id: 'a2', activity: 'css-over-build' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Con alto fijo, el contenido largo se sale (`overflow: visible`).',
    '`overflow: auto` añade barra de desplazamiento solo si hace falta.',
    '`overflow: hidden` corta: no lo uses con información.',
  ],
};

export const LESSONS_M4 = [L_UNIDADES, L_TAMANOS, L_DECORACION, L_OVERFLOW];

// ===================================================================== actividades
const T = 'Valores y decoración';

export const ACTIVITIES_M4 = conPaginas({
  'css-uni-predict': {
    id: 'css-uni-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: T,
    title: 'em dentro de em', difficulty: 3, xp: 10, concepts: ['css-unidades'],
    prompt: 'La raíz tiene la letra por defecto (16px). ¿Cuántos píxeles mide la letra del `span`?',
    pagina: doc('<div class="a">\n  <p class="b">Texto <span class="c">pequeño</span></p>\n</div>'),
    code: '.a {\n  font-size: 20px;\n}\n\n.b {\n  font-size: 1.5em;\n}\n\n.c {\n  font-size: 0.5em;\n}',
    options: [
      { text: '15px', correct: true },
      { text: '10px', concept: 'css-unidades', why: '`0.5em` es la mitad de la letra del **padre** (`.b`), que no mide 20px sino 30px.' },
      { text: '8px', concept: 'css-unidades', why: 'Eso sería `0.5rem` (la mitad de la raíz, 16px).' },
    ],
    explain: ['`.a` mide 20px.', '`.b` = 1,5 × 20 = 30px.', '`.c` = 0,5 × 30 = 15px. Los `em` se acumulan al anidar.'],
  },
  'css-uni-build': {
    id: 'css-uni-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'Tamaños en rem', difficulty: 2, xp: 20, concepts: ['css-unidades'],
    statement: 'Usa **rem** (no px) para los tamaños de letra: el `h2` de `2rem` y el párrafo de `1.125rem`. El panel tiene fondo blanco **con 60 % de opacidad**, escrito con `rgb()` y transparencia.',
    pagina: P_PANEL,
    starter: '',
    spec: {
      dom: [
        { label: 'h2 de 2rem (32px)', selector: 'h2', style: { 'font-size': '32px' }, msg: 'El `h2` debe medir `2rem` (32px).' },
        { label: 'Párrafo de 1.125rem (18px)', selector: 'p', style: { 'font-size': '18px' }, msg: 'El párrafo debe medir `1.125rem` (18px).' },
        { label: 'Fondo blanco al 60 %', selector: '.panel', style: { 'background-color': 'rgb(255 255 255 / 0.6)' }, msg: 'El fondo del panel: `rgb(255 255 255 / 0.6)`.' },
      ],
      must: [{ re: 'font-size\\s*:\\s*2rem[\\s\\S]*font-size\\s*:\\s*1\\.125rem|font-size\\s*:\\s*1\\.125rem[\\s\\S]*font-size\\s*:\\s*2rem', msg: 'Escribe los tamaños de letra en `rem`, no en píxeles.', title: 'Usa rem', category: 'comprension' }],
    },
    hints: [
      { level: 'Orientación', text: 'Tres reglas: `h2`, `p` y `.panel`.' },
      { level: 'Razonamiento', text: '1rem = 16px; 2rem = 32px; 1.125rem = 18px.' },
      { level: 'Pseudocódigo', text: 'h2 { 2rem }\np { 1.125rem }\n.panel { blanco con transparencia }', pre: true },
      { level: 'Ayuda técnica', text: '`background-color: rgb(255 255 255 / 0.6);`' },
    ],
    solution: { code: 'h2 {\n  font-size: 2rem;\n}\n\np {\n  font-size: 1.125rem;\n}\n\n.panel {\n  background-color: rgb(255 255 255 / 0.6);\n}', explanation: '`rem` para la letra; el cuarto valor de `rgb()` es la opacidad.' },
    wrongs: [{ code: 'h2 { font-size: 32px; }\np { font-size: 18px; }\n.panel { background-color: rgb(255 255 255 / 0.6); }', category: 'comprension' }],
  },
  'css-tam-build': {
    id: 'css-tam-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'Una columna para leer', difficulty: 2, xp: 25, concepts: ['css-tamanos'],
    statement: 'Haz que el artículo sea cómodo de leer: como mucho **480px** de ancho (sin `width` fijo), **centrado** en la página, con relleno de `1rem`. La vista previa mide 800px de ancho.',
    pagina: P_ARTICULO,
    starter: '.lectura {\n  \n}',
    spec: {
      dom: [
        { label: 'Como mucho 480px', selector: '.lectura', style: { 'max-width': '480px' }, msg: 'Limita el ancho con `max-width: 480px`.' },
        { label: 'Mide 480px aquí', selector: '.lectura', ancho: 480, msg: 'En una pantalla de 800px debería medir 480px en total. ¿Has usado `box-sizing: border-box` o has tenido en cuenta el relleno?' },
        { label: 'Centrado', selector: '.lectura', style: { 'margin-left': '152px' }, msg: 'Centra la caja con márgenes laterales automáticos: `margin: 0 auto`.' },
        { label: 'Relleno', selector: '.lectura', style: { 'padding-top': '16px' }, msg: 'Relleno de `1rem`.' },
      ],
      must: [{ re: '^(?![\\s\\S]*[^-]width\\s*:\\s*\\d)', msg: 'Sin `width` fijo: usa solo `max-width` para que encoja en pantallas pequeñas.', title: 'Ancho fijo', category: 'comprension' }],
    },
    hints: [
      { level: 'Orientación', text: 'Tres cosas: límite de ancho, centrar y relleno.' },
      { level: 'Razonamiento', text: 'Para que los 480px incluyan el relleno, recuerda `box-sizing` del módulo 3.' },
      { level: 'Pseudocódigo', text: 'max-width: 480px\nbox-sizing: border-box\nmargin: 0 auto\npadding: 1rem', pre: true },
      { level: 'Ayuda técnica', text: 'Márgenes: (800 − 480) / 2 = 160px a cada lado, menos los 8px del `body` = 152px.' },
    ],
    solution: { code: '.lectura {\n  max-width: 480px;\n  box-sizing: border-box;\n  margin: 0 auto;\n  padding: 1rem;\n}', explanation: '`max-width` pone un límite; `margin: 0 auto` reparte el espacio sobrante a los lados.' },
    wrongs: [{ code: '.lectura {\n  width: 480px;\n  box-sizing: border-box;\n  margin: 0 auto;\n  padding: 1rem;\n}', category: 'logica' }],
  },
  'css-deco-build': {
    id: 'css-deco-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'La tarjeta con sombra', difficulty: 2, xp: 25, concepts: ['css-decoracion'],
    statement: 'Convierte el panel en una tarjeta: esquinas redondeadas de `16px`, sombra `0 4px 12px` de color `rgb(0 0 0 / 0.2)`, borde superior de `4px solid #a855f7` y relleno de `1.5rem`.',
    pagina: P_PANEL,
    starter: '.panel {\n  \n}',
    spec: {
      dom: [
        { label: 'Esquinas redondeadas', selector: '.panel', style: { 'border-top-left-radius': '16px' }, msg: '`border-radius: 16px`.' },
        { label: 'Sombra', selector: '.panel', style: { 'box-shadow': '0 4px 12px rgb(0 0 0 / 0.2)' }, msg: 'La sombra: `box-shadow: 0 4px 12px rgb(0 0 0 / 0.2)`.' },
        { label: 'Borde superior', selector: '.panel', style: { 'border-top-width': '4px', 'border-top-color': '#a855f7' }, msg: 'Solo el borde de arriba: `border-top: 4px solid #a855f7`.' },
        { label: 'Sin borde abajo', selector: '.panel', style: { 'border-bottom-width': '0px' }, msg: 'Solo debe haber borde arriba.' },
        { label: 'Relleno', selector: '.panel', style: { 'padding-left': '24px' }, msg: 'Relleno de `1.5rem` (24px).' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Cuatro propiedades: radio, sombra, borde de un lado y relleno.' },
      { level: 'Razonamiento', text: 'Un borde de un solo lado: `border-top`.' },
      { level: 'Pseudocódigo', text: 'border-radius; box-shadow; border-top; padding', pre: true },
      { level: 'Ayuda técnica', text: '`box-shadow: 0 4px 12px rgb(0 0 0 / 0.2);`' },
    ],
    solution: { code: '.panel {\n  border-radius: 16px;\n  box-shadow: 0 4px 12px rgb(0 0 0 / 0.2);\n  border-top: 4px solid #a855f7;\n  padding: 1.5rem;\n}', explanation: 'Radio, sombra y un borde de color en un solo lado: el aspecto típico de una tarjeta.' },
  },
  'css-over-fix': {
    id: 'css-over-fix', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: T,
    title: 'Los mensajes que desaparecen', difficulty: 2, xp: 20, concepts: ['css-overflow'],
    statement: 'El chat tiene un alto de 120px y alguien puso `overflow: hidden`: los últimos mensajes **no se pueden leer**. Haz que aparezca una barra de desplazamiento cuando haga falta, manteniendo el alto.',
    pagina: P_SCROLL,
    starter: '.chat {\n  height: 120px;\n  overflow: hidden;\n  border: 1px solid #cbd5e1;\n}',
    spec: {
      dom: [
        { label: 'Alto de 120px', selector: '.chat', style: { height: '120px' }, msg: 'Mantén `height: 120px`.' },
        { label: 'Se puede desplazar', selector: '.chat', style: { 'overflow-y': 'auto' }, msg: 'Con `overflow: auto` aparece una barra de desplazamiento solo cuando hace falta.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Solo hay que cambiar un valor.' },
      { level: 'Razonamiento', text: '¿Qué valor de `overflow` añade una barra de desplazamiento?' },
      { level: 'Pseudocódigo', text: 'overflow: auto', pre: true },
      { level: 'Ayuda técnica', text: 'Cambia `hidden` por `auto`.' },
    ],
    solution: { code: '.chat {\n  height: 120px;\n  overflow: auto;\n  border: 1px solid #cbd5e1;\n}', explanation: '`auto` muestra la barra solo si el contenido no cabe; así no se esconde información.' },
    wrongs: [{ code: '.chat {\n  height: 120px;\n  overflow: visible;\n  border: 1px solid #cbd5e1;\n}', category: 'logica' }],
  },
  'css-reto-panel': {
    id: 'css-reto-panel', type: 'code', variant: 'build', kindLabel: 'Reto del módulo', topic: T,
    title: 'Decora el panel de avisos', difficulty: 3, xp: 50, concepts: ['css-unidades', 'css-tamanos', 'css-decoracion', 'css-caja'],
    unlock: { any: ['css-tam-build', 'css-deco-build', 'css-uni-build'], count: 2, text: 'Supera al menos 2 actividades del módulo 4' },
    statement: 'Dale estilo al panel de avisos:\n\n- como mucho `360px` de ancho en total, centrado;\n- fondo con un degradado de `#7c3aed` a `#db2777` (a 135 grados) y texto blanco;\n- relleno de `1.5rem` y esquinas de `16px`;\n- sombra `0 8px 24px rgb(0 0 0 / 0.25)`;\n- el título en `1.5rem` y sin margen arriba;\n- el párrafo en `1rem` con interlineado de `1.5` (`line-height`).',
    pagina: P_PANEL,
    starter: '',
    spec: {
      dom: [
        { label: '360px en total', selector: '.panel', ancho: 360, msg: 'El panel debe medir 360px en total: `max-width` y `box-sizing: border-box`.' },
        { label: 'Centrado', selector: '.panel', style: { 'margin-left': '212px' }, msg: 'Céntralo con `margin: 0 auto` (o márgenes laterales automáticos).' },
        { label: 'Degradado', selector: '.panel', style: { 'background-image': 'linear-gradient(135deg, #7c3aed, #db2777)' }, msg: 'Fondo: `linear-gradient(135deg, #7c3aed, #db2777)`.' },
        { label: 'Texto blanco', selector: '.panel p', style: { color: 'white' }, msg: 'El texto, blanco (ponlo en `.panel`: se hereda).' },
        { label: 'Relleno y esquinas', selector: '.panel', style: { 'padding-top': '24px', 'border-top-left-radius': '16px' }, msg: 'Relleno `1.5rem` y `border-radius: 16px`.' },
        { label: 'Sombra', selector: '.panel', style: { 'box-shadow': '0 8px 24px rgb(0 0 0 / 0.25)' }, msg: 'Sombra `0 8px 24px rgb(0 0 0 / 0.25)`.' },
        { label: 'Título', selector: '.panel h2', style: { 'font-size': '24px', 'margin-top': '0px' }, msg: 'El título: `font-size: 1.5rem` y `margin-top: 0`.' },
        { label: 'Párrafo', selector: '.panel p', style: { 'font-size': '16px', 'line-height': '24px' }, msg: 'El párrafo: `font-size: 1rem` y `line-height: 1.5`.' },
      ],
      sinAvisos: true,
    },
    hints: [
      { level: 'Orientación', text: 'Tres reglas: `.panel`, `.panel h2` y `.panel p`.' },
      { level: 'Razonamiento', text: 'El margen centrado: (800 − 360) / 2 − 8 (margen del body) = 212px.' },
      { level: 'Pseudocódigo', text: '.panel { max-width; box-sizing; margin; background; color; padding; radius; sombra }\n.panel h2 { tamaño; margin-top }\n.panel p { tamaño; line-height }', pre: true },
      { level: 'Ayuda técnica', text: '`background: linear-gradient(135deg, #7c3aed, #db2777);`' },
    ],
    solution: { code: '.panel {\n  max-width: 360px;\n  box-sizing: border-box;\n  margin: 0 auto;\n  padding: 1.5rem;\n  background: linear-gradient(135deg, #7c3aed, #db2777);\n  color: white;\n  border-radius: 16px;\n  box-shadow: 0 8px 24px rgb(0 0 0 / 0.25);\n}\n\n.panel h2 {\n  font-size: 1.5rem;\n  margin-top: 0;\n}\n\n.panel p {\n  font-size: 1rem;\n  line-height: 1.5;\n}', explanation: 'Todo el módulo junto: unidades relativas, límite de ancho centrado y decoración.' },
  },
  'css-tam-predict': {
    id: 'css-tam-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: T,
    title: '¿Cuánto mide de verdad?', difficulty: 2, xp: 10, concepts: ['css-tamanos', 'css-caja'],
    prompt: 'Sin `box-sizing`, ¿cuántos píxeles de ancho ocupa la caja en la página?',
    pagina: P_PANEL,
    code: '.panel {\n  width: 300px;\n  padding: 20px;\n  border: 5px solid #7c3aed;\n  margin: 10px;\n}',
    options: [
      { text: '350px', correct: true },
      { text: '300px', concept: 'css-tamanos', why: 'Sin `box-sizing: border-box`, `width` es solo el contenido: se suman relleno y borde.' },
      { text: '370px', concept: 'css-tamanos', why: 'El margen es espacio **fuera** de la caja: no forma parte de su ancho.' },
    ],
    explain: ['Contenido: 300px.', 'Relleno: 20 + 20 = 40px. Borde: 5 + 5 = 10px.', 'Total: 350px (el margen queda fuera).'],
  },

  'css-deco-predict': {
    id: 'css-deco-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: T,
    title: 'La sombra', difficulty: 2, xp: 10, concepts: ['css-decoracion'],
    prompt: '¿Hacia dónde cae la sombra del panel?',
    pagina: P_PANEL,
    code: '.panel {\n  padding: 1rem;\n  background-color: white;\n  box-shadow: -6px 10px 12px rgb(0 0 0 / 0.3);\n}',
    options: [
      { text: 'Hacia la izquierda y hacia abajo, difuminada', correct: true },
      { text: 'Hacia la derecha y hacia arriba', concept: 'css-decoracion', why: 'El primer valor negativo la lleva a la **izquierda**; el segundo, positivo, **abajo**.' },
      { text: 'Alrededor, igual por todos los lados', concept: 'css-decoracion', why: 'Eso sería con los dos desplazamientos a 0.' },
    ],
    explain: ['`box-shadow: x y desenfoque color`.', 'x = -6px → izquierda; y = 10px → abajo; 12px de desenfoque.'],
  },

  'css-over-build': {
    id: 'css-over-build', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'La ventana del chat', difficulty: 2, xp: 25, concepts: ['css-overflow', 'css-tamanos'],
    statement: 'El chat crece sin parar. Haz que mida **150px de alto** (con `box-sizing: border-box`), con borde `1px solid #c4b5fd`, relleno `0.5rem` y una barra de desplazamiento **vertical solo si hace falta**.',
    pagina: P_SCROLL,
    starter: '',
    spec: {
      dom: [
        { label: '150px de alto', selector: '.chat', alto: 150, msg: 'El chat debe medir 150px de alto (borde incluido): `height: 150px` y `box-sizing: border-box`.' },
        { label: 'Desplazamiento vertical', selector: '.chat', style: { 'overflow-y': 'auto' }, msg: '`overflow-y: auto`: barra solo si hace falta.' },
        { label: 'Borde y relleno', selector: '.chat', style: { 'border-top-color': '#c4b5fd', 'padding-top': '8px' }, msg: 'Borde `1px solid #c4b5fd` y `padding: 0.5rem`.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Todo es una regla: `.chat`.' },
      { level: 'Razonamiento', text: 'Si fijas la altura, lo que no cabe se sale: `overflow` decide qué hacer con ello.' },
      { level: 'Pseudocódigo', text: '.chat { border-box; height 150px; borde; relleno; overflow-y auto }', pre: true },
      { level: 'Ayuda técnica', text: '`auto` muestra la barra solo cuando hace falta; `scroll`, siempre.' },
    ],
    solution: { code: '.chat {\n  box-sizing: border-box;\n  height: 150px;\n  padding: 0.5rem;\n  border: 1px solid #c4b5fd;\n  overflow-y: auto;\n}', explanation: 'Altura fija y desplazamiento vertical: el contenido que no cabe se lee desplazándose.' },
    wrongs: [{ code: '.chat {\n  box-sizing: border-box;\n  height: 150px;\n  padding: 0.5rem;\n  border: 1px solid #c4b5fd;\n}', category: 'logica' }],
  },
});

export const REVIEW_M4 = [
  { id: 'css-r-rem', concept: 'css-unidades', mode: 'text', question: 'Con la letra de la raíz a 16px, ¿cuántos px son 2rem? (solo el número)', answer: '32', explain: '2 × 16 = 32.' },
  { id: 'css-r-max', concept: 'css-tamanos', mode: 'choice', question: 'Para que una caja no pase de 600px pero encoja en el móvil:', options: [{ text: '`max-width: 600px`', correct: true }, { text: '`width: 600px`' }], explain: 'max-width es un límite.' },
  { id: 'css-r-centrar', concept: 'css-tamanos', mode: 'text', question: 'Completa para centrar una caja de bloque: `margin: 0 ___`', answer: 'auto', explain: 'Márgenes laterales automáticos.' },
  { id: 'css-r-overflow', concept: 'css-overflow', mode: 'choice', question: '¿Qué `overflow` muestra barra de desplazamiento solo si hace falta?', options: [{ text: '`auto`', correct: true }, { text: '`hidden`' }, { text: '`visible`' }], explain: 'hidden corta el contenido.' },
];
