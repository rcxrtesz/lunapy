// Curso de CSS. Cada módulo vive en su archivo (m1.js, m2.js…) y aquí se reúnen.
//
// Temario basado en el itinerario de MDN (Learn web development · Core): «CSS styling basics»
// → «CSS text styling» → «CSS layout», que es también el orden de The Odin Project
// (Intro to CSS → Cascade → Box model → Flexbox…). Principio: cada lección usa solo lo
// anterior. Primero, qué es una regla y cómo se eligen elementos; después, las cajas y quién
// gana en un conflicto; luego, unidades, decoración y texto; y la maquetación al final, porque
// necesita entender el modelo de caja.
//
// En este curso la alumna escribe solo el CSS; la página HTML va aparte (ver comun.js).
import { doc } from './comun.js';
import { CONCEPTS_M1, LESSONS_M1, ACTIVITIES_M1, REVIEW_M1 } from './m1.js';
import { CONCEPTS_M2, LESSONS_M2, ACTIVITIES_M2, REVIEW_M2 } from './m2.js';
import { CONCEPTS_M3, LESSONS_M3, ACTIVITIES_M3, REVIEW_M3 } from './m3.js';
import { CONCEPTS_M4, LESSONS_M4, ACTIVITIES_M4, REVIEW_M4 } from './m4.js';
import { CONCEPTS_M5, LESSONS_M5, ACTIVITIES_M5, REVIEW_M5 } from './m5.js';
import { CONCEPTS_M6, LESSONS_M6, ACTIVITIES_M6, REVIEW_M6 } from './m6.js';
import { CONCEPTS_M7, LESSONS_M7, ACTIVITIES_M7, REVIEW_M7 } from './m7.js';
import { CONCEPTS_M8, LESSONS_M8, ACTIVITIES_M8, REVIEW_M8 } from './m8.js';
import { CONCEPTS_M9, LESSONS_M9, ACTIVITIES_M9, REVIEW_M9 } from './m9.js';
import { CONCEPTS_X1, LESSONS_X1, ACTIVITIES_X1, REVIEW_X1 } from './x1.js';
import { CONCEPTS_X2, LESSONS_X2, ACTIVITIES_X2, REVIEW_X2 } from './x2.js';

export const CONCEPTS = { ...CONCEPTS_M1, ...CONCEPTS_M2, ...CONCEPTS_M3, ...CONCEPTS_M4, ...CONCEPTS_M5, ...CONCEPTS_M6, ...CONCEPTS_M7, ...CONCEPTS_M8, ...CONCEPTS_M9, ...CONCEPTS_X1, ...CONCEPTS_X2 };

export const MODULES = [
  {
    id: 'css-m1', num: 1, title: 'Primeros pasos con CSS', book: ['MDN · What is CSS? · Getting started · Basic selectors'], cisco: '',
    objectives: ['Escribir reglas CSS y saber dónde van', 'Elegir elementos por etiqueta, clase e id', 'Dar color y un aspecto básico al texto'],
    prerequisites: ['Curso de HTML'],
    lessons: [
      { id: 'css-que-es', title: 'Qué es CSS y cómo se aplica' },
      { id: 'css-selectores', title: 'Selectores de etiqueta, clase e id' },
      { id: 'css-color-texto', title: 'Color, fondo y texto básico' },
      { title: 'Reto del módulo: la biografía de Ada Lovelace', challenge: 'css-reto-bio' },
    ],
  },
  {
    id: 'css-m2', num: 2, title: 'Más selectores', book: ['MDN · Pseudo-classes and pseudo-elements · Combinators'], cisco: '',
    objectives: ['Dar estilo según el estado (hover, focus)', 'Elegir por posición (primero, pares…)', 'Elegir por la relación entre elementos'],
    prerequisites: ['Módulo 1'],
    lessons: [
      { id: 'css-pseudo', title: 'Pseudoclases y pseudoelementos' },
      { id: 'css-combinadores', title: 'Combinadores y selectores de atributo' },
    ],
  },
  {
    id: 'css-m3', num: 3, title: 'El modelo de caja y la cascada', book: ['MDN · The box model · Handling conflicts'], cisco: '',
    objectives: ['Entender margin, border, padding y contenido', 'Saber qué regla gana: cascada, especificidad y herencia'],
    prerequisites: ['Módulo 2'],
    lessons: [
      { id: 'css-caja', title: 'El modelo de caja' },
      { id: 'css-cascada', title: 'Cascada, especificidad y herencia' },
      { title: 'Reto del módulo: arregla los estilos del blog', challenge: 'css-reto-blog' },
    ],
  },
  {
    id: 'css-m4', num: 4, title: 'Valores, tamaños y decoración', book: ['MDN · Values and units · Sizing · Backgrounds and borders · Overflow'], cisco: '',
    objectives: ['Elegir la unidad adecuada (px, %, em, rem)', 'Controlar el tamaño de las cajas', 'Decorar con fondos, bordes y sombras', 'Controlar lo que no cabe'],
    prerequisites: ['Módulo 3'],
    lessons: [
      { id: 'css-unidades', title: 'Valores y unidades' },
      { id: 'css-tamanos', title: 'Tamaños' },
      { id: 'css-decoracion', title: 'Fondos y bordes' },
      { id: 'css-overflow', title: 'Desbordamiento' },
      { title: 'Reto del módulo: decora el panel de avisos', challenge: 'css-reto-panel' },
    ],
  },
  {
    id: 'css-m5', num: 5, title: 'Texto', book: ['MDN · Fundamental text and font styling · Styling lists · Styling links'], cisco: '',
    objectives: ['Tipografía: fuentes, tamaño, interlineado', 'Dar estilo a listas y a enlaces en todos sus estados'],
    prerequisites: ['Módulo 4'],
    lessons: [
      { id: 'css-tipografia', title: 'Fuentes y texto' },
      { id: 'css-listas-enlaces', title: 'Listas y enlaces' },
      { title: 'Reto del módulo: la portada de la escuela', challenge: 'css-reto-colegio' },
    ],
  },
  {
    id: 'css-m6', num: 6, title: 'Maquetación', book: ['MDN · Introduction to CSS layout · Flexbox · Grid · Positioning'], cisco: '',
    objectives: ['Entender el flujo normal y display', 'Colocar en fila o columna con Flexbox', 'Diseñar rejillas con Grid', 'Posicionar elementos'],
    prerequisites: ['Módulos 1–5'],
    lessons: [
      { id: 'css-flujo', title: 'Flujo normal y display' },
      { id: 'css-flex', title: 'Flexbox' },
      { id: 'css-grid', title: 'Grid' },
      { id: 'css-posicion', title: 'Posicionamiento' },
      { title: 'Reto del módulo: maqueta la página de talleres', challenge: 'css-reto-maqueta' },
    ],
  },
  {
    id: 'css-m8', num: 7, title: 'Variables, funciones y efectos', book: ['MDN · Custom properties · calc() · clamp() · Transitions · Animations'], cisco: '',
    objectives: ['Guardar decisiones de diseño en variables', 'Calcular tamaños con calc, min, max y clamp', 'Dar movimiento con transiciones y animaciones'],
    prerequisites: ['Módulo 6'],
    lessons: [
      { id: 'css-variables', title: 'Variables CSS' },
      { id: 'css-funciones', title: 'Calcular: calc, min, max y clamp' },
      { id: 'css-transiciones', title: 'Transformaciones y transiciones' },
      { id: 'css-animaciones', title: 'Animaciones con @keyframes' },
      { title: 'Reto del módulo: el sistema de botones', challenge: 'css-reto-efectos' },
    ],
  },
  {
    id: 'css-m9', num: 8, title: 'Patrones de maquetación', book: ['MDN · Grid template areas · Layout cookbook · object-fit · aspect-ratio'], cisco: '',
    objectives: ['Maquetar una página entera con áreas de Grid', 'Resolver los patrones de siempre: centrar, pie abajo, tarjetas iguales', 'Encajar imágenes sin deformarlas'],
    prerequisites: ['Módulo 7'],
    lessons: [
      { id: 'css-areas', title: 'Grid con áreas: el esqueleto de la página' },
      { id: 'css-patrones', title: 'Patrones que verás en todas las webs' },
      { id: 'css-imagenes', title: 'Imágenes que encajan' },
      { title: 'Reto del módulo: la web del club, completa', challenge: 'css-reto-portal' },
    ],
  },
  {
    id: 'css-m7', num: 9, title: 'Adaptable, CSS moderno y proyecto final', book: ['MDN · Responsive design · Media queries · :has() · Nesting · Debugging CSS'], cisco: '',
    objectives: ['Adaptar el diseño al móvil con media queries', 'Usar el CSS de hoy: modo oscuro, :focus-visible, :has(), anidamiento', 'Organizar y depurar el CSS', 'Dar estilo completo a una página'],
    prerequisites: ['Módulo 8'],
    lessons: [
      { id: 'css-adaptable', title: 'Diseño adaptable y media queries' },
      { id: 'css-moderno', title: 'CSS moderno: modo oscuro, :has() y anidamiento' },
      { id: 'css-organizar', title: 'Organizar tu CSS' },
      { id: 'css-depurar', title: 'Depurar CSS' },
      { id: 'css-proyecto', title: 'Proyecto final: dale estilo a tu página personal' },
    ],
  },
  // ---------- Ampliación: después del curso, teoría y retos avanzados ----------
  {
    id: 'css-x1', num: 'A1', ampliacion: true, title: 'Scroll y animaciones avanzadas', book: ['MDN · position: sticky · CSS scroll snap · Scroll-driven animations · animation-fill-mode'], cisco: '',
    objectives: ['Dominar sticky y saber por qué a veces no se pega', 'Hacer carruseles con scroll-snap', 'Animaciones escalonadas, a saltos y con relleno', 'Atar animaciones al desplazamiento'],
    prerequisites: ['Curso de CSS completo'],
    lessons: [
      { id: 'css-amp-sticky', title: 'Sticky a fondo' },
      { id: 'css-amp-snap', title: 'Carruseles con scroll-snap' },
      { id: 'css-amp-anim', title: 'Animaciones avanzadas' },
      { id: 'css-amp-scroll-anim', title: 'Animaciones ligadas al desplazamiento' },
      { title: 'Reto de ampliación: nuestra historia, con scroll', challenge: 'css-reto-historia' },
    ],
  },
  {
    id: 'css-x2', num: 'A2', ampliacion: true, title: 'Componentes y arquitectura', book: ['MDN · Container queries · Subgrid · Cascade layers · :is() · :where()'], cisco: '',
    objectives: ['Componentes que se adaptan a su hueco con container queries', 'Alinear el interior de tarjetas con subgrid', 'Ordenar la cascada con @layer y controlar la especificidad'],
    prerequisites: ['Ampliación A1 (recomendada)'],
    lessons: [
      { id: 'css-amp-container', title: 'Container queries' },
      { id: 'css-amp-subgrid', title: 'Subgrid: alinear por dentro' },
      { id: 'css-amp-capas', title: 'Capas de cascada: @layer, :is() y :where()' },
      { title: 'Reto de ampliación: un componente a prueba de todo', challenge: 'css-reto-componentes' },
    ],
  },
];

export const LESSONS = [...LESSONS_M1, ...LESSONS_M2, ...LESSONS_M3, ...LESSONS_M4, ...LESSONS_M5, ...LESSONS_M6, ...LESSONS_M8, ...LESSONS_M9, ...LESSONS_M7, ...LESSONS_X1, ...LESSONS_X2];
export const ACTIVITIES = { ...ACTIVITIES_M1, ...ACTIVITIES_M2, ...ACTIVITIES_M3, ...ACTIVITIES_M4, ...ACTIVITIES_M5, ...ACTIVITIES_M6, ...ACTIVITIES_M7, ...ACTIVITIES_M8, ...ACTIVITIES_M9, ...ACTIVITIES_X1, ...ACTIVITIES_X2 };
export const REVIEW_ITEMS = [...REVIEW_M1, ...REVIEW_M2, ...REVIEW_M3, ...REVIEW_M4, ...REVIEW_M5, ...REVIEW_M6, ...REVIEW_M8, ...REVIEW_M9, ...REVIEW_M7, ...REVIEW_X1, ...REVIEW_X2];

export const MAPA = {
  intro: 'Nueve módulos para dar estilo y maquetar páginas: de la primera regla a Flexbox, Grid, variables, animaciones, patrones de maquetación y diseño adaptable. Al terminar, la Ampliación lleva más lejos: sticky, scroll-snap, animaciones con el desplazamiento, container queries y capas. Sigue el itinerario de CSS de MDN Web Docs, completado con web.dev y The Odin Project.',
  estado: 'Curso completo: 9 módulos, 29 lecciones, 7 retos y un proyecto final. Además, una Ampliación de 2 módulos con 7 lecciones y 2 retos avanzados.',
};

const PAGINA_LAB = doc('<header>\n  <h1>Mi laboratorio</h1>\n</header>\n<main>\n  <p class="aviso">Edita el CSS (arriba) o esta página y pulsa Ejecutar.</p>\n  <ul>\n    <li>Uno</li>\n    <li>Dos</li>\n    <li>Tres</li>\n  </ul>\n</main>', 'Laboratorio');

export const LAB = {
  intro: 'Escribe CSS en el primer editor y la página HTML en el segundo; pulsa Ejecutar para ver el resultado, o Paso a paso para aplicar las reglas una a una. Tu código se guarda automáticamente.',
  ejemplos: [
    { name: 'Primeros estilos', code: 'body {\n  font-family: Arial, sans-serif;\n  background-color: #faf5ff;\n}\n\nh1 {\n  color: rebeccapurple;\n}\n\n.aviso {\n  color: crimson;\n}\n', pagina: PAGINA_LAB },
    { name: 'Tarjeta', code: '.tarjeta {\n  max-width: 260px;\n  padding: 16px;\n  border-radius: 12px;\n  background: #f3e8ff;\n  font-family: sans-serif;\n}\n\n.tarjeta h2 {\n  color: #6b21a8;\n  margin: 0 0 8px;\n}\n', pagina: doc('<div class="tarjeta">\n  <h2>Kuromi</h2>\n  <p>Tarjeta con relleno y bordes redondeados.</p>\n</div>') },
    { name: 'Flexbox', code: '.fila {\n  display: flex;\n  gap: 8px;\n}\n\n.fila div {\n  flex: 1;\n  padding: 12px;\n  background: #ddd6fe;\n  text-align: center;\n}\n', pagina: doc('<div class="fila">\n  <div>1</div>\n  <div>2</div>\n  <div>3</div>\n</div>') },
  ],
  chuleta: [
    ['selector { propiedad: valor; }', 'forma de una regla'],
    ['p · .clase · #id', 'selectores básicos'],
    ['a, b · p.clase', 'agrupar y combinar'],
    ['color · background-color', 'color del texto y del fondo'],
    ['font-family · font-size', 'letra y tamaño'],
    ['--color: red; · var(--color)', 'variable'],
    ['display: flex · display: grid', 'maquetar en fila · en rejilla'],
    ['clamp(mín, ideal, máx)', 'tamaño fluido'],
    ['transition: transform 0.2s', 'suavizar un cambio'],
    ['@media (min-width: 700px)', 'a partir de un ancho'],
    ['/* … */', 'comentario'],
  ],
};
