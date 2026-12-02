// CSS · Ampliación 1 · Scroll y animaciones avanzadas.
// Para después de terminar el curso. MDN: position: sticky · CSS scroll snap · scroll-margin ·
// Using CSS animations (animation-fill-mode, steps(), animation-play-state) · Scroll-driven
// animations (animation-timeline: scroll() y view(), animation-range). web.dev: «CSS scroll-
// driven animations». Son técnicas concretas, con detalles que fallan fácilmente: cada lección
// explica también por qué algo NO funciona.
import { doc, conPaginas } from './comun.js';

export const CONCEPTS_X1 = {
  'css-amp-sticky': { name: 'Sticky a fondo', short: 'Sticky' },
  'css-amp-snap': { name: 'Desplazamiento con imán (scroll-snap)', short: 'Scroll-snap' },
  'css-amp-anim': { name: 'Animaciones avanzadas: pasos, retrasos y relleno', short: 'Animación avanzada' },
  'css-amp-scroll-anim': { name: 'Animaciones ligadas al desplazamiento', short: 'Scroll-driven' },
};

const NOMBRES = { A: ['Ada', 'Alba', 'Alicia', 'Amaia', 'Ana', 'Andrea'], B: ['Bea', 'Begoña', 'Berta', 'Blanca', 'Brenda'], C: ['Carla', 'Carmen', 'Celia', 'Clara', 'Cris', 'Cuca'], D: ['Dalia', 'Diana', 'Dolores', 'Dulce'] };
const P_AGENDA = doc(`<div class="agenda">\n${Object.entries(NOMBRES).map(([l, ns]) => `  <section>\n    <h2 class="letra">${l}</h2>\n    <ul>\n${ns.map((n) => `      <li>${n}</li>`).join('\n')}\n    </ul>\n  </section>`).join('\n')}\n</div>`, 'Agenda');
const FILAS = [['Lunes', 'Rutas', '9:00'], ['Martes', 'Taller', '18:00'], ['Miércoles', 'Gimnasio', '19:00'], ['Jueves', 'Rutas', '9:00'], ['Viernes', 'Cine', '21:00'], ['Sábado', 'Quedada', '10:00'], ['Domingo', 'Descanso', '—']];
const P_TABLA = doc(`<div class="contenedor">\n  <table>\n    <thead>\n      <tr><th>Día</th><th>Plan</th><th>Hora</th></tr>\n    </thead>\n    <tbody>\n${FILAS.map((f) => `      <tr>${f.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('\n')}\n    </tbody>\n  </table>\n</div>`, 'Semana');
const P_CARRUSEL = doc('<div class="carrusel">\n  <figure class="diapo"><img src="img/kuromi_motera.png" alt="Kuromi motera"><figcaption>Motera</figcaption></figure>\n  <figure class="diapo"><img src="img/kuromi_vespa.png" alt="Kuromi en Vespa"><figcaption>En Vespa</figcaption></figure>\n  <figure class="diapo"><img src="img/kuromi_luna.png" alt="Kuromi y la luna"><figcaption>Con la luna</figcaption></figure>\n  <figure class="diapo"><img src="img/kuromi_kawasaki.png" alt="Kuromi en su Kawasaki"><figcaption>En Kawasaki</figcaption></figure>\n</div>', 'Galería');
const P_LISTA = doc('<ul class="lista">\n  <li style="--i: 0">Rutas</li>\n  <li style="--i: 1">Talleres</li>\n  <li style="--i: 2">Quedadas</li>\n  <li style="--i: 3">Socios</li>\n</ul>');
const P_ESCRIBIR = doc('<h1 class="maquina">Hola, Moonix</h1>');
const PARRAFOS = ['Todo empezó con una moto vieja y un mapa de papel.', 'El primer sábado vinimos tres. El segundo, siete.', 'Aprendimos a cambiar una rueda en una gasolinera.', 'Hoy somos cuarenta, y el mapa sigue en la guantera.', 'La próxima ruta: los Picos de Europa.', 'Si quieres venir, solo necesitas casco y ganas.'];
const P_HISTORIA = doc(`<div class="progreso"></div>\n<header class="cabecera">Nuestra historia</header>\n<main>\n${PARRAFOS.map((p, i) => `  <section class="capitulo">\n    <h2>Capítulo ${i + 1}</h2>\n    <p>${p}</p>\n  </section>`).join('\n')}\n</main>`, 'Nuestra historia');

// ===================================================================== A1.1
const L_STICKY = {
  id: 'css-amp-sticky', moduleId: 'css-x1', code: 'A1.1', title: 'Sticky a fondo', minutes: 40, bonusXp: 35,
  teaser: '`position: sticky` parece mágico… hasta que no funciona y no sabes por qué. Hoy entenderás exactamente cómo decide dónde pegarse, y harás agendas y tablas con cabeceras que se quedan arriba.',
  celebration: 'Ya entiendes sticky por dentro: su contenedor de desplazamiento, su caja de referencia y por qué a veces no se pega.',
  objectives: ['Explicar las dos cajas que limitan a un elemento sticky', 'Hacer cabeceras de sección que se empujan unas a otras', 'Fijar la cabecera de una tabla larga', 'Diagnosticar por qué un sticky no se pega', 'Compensar una cabecera fija con `scroll-margin-top`'],
  prerequisites: ['Curso de CSS completo'],
  steps: [
    {
      id: 'como', title: 'Cómo funciona de verdad', concepts: ['css-amp-sticky'],
      blocks: [
        { type: 'p', text: 'Un elemento `sticky` se comporta como `relative` hasta que, al desplazarte, su borde llega a la distancia que marcas (`top: 0`). Entonces se queda **pegado**… pero solo dentro de dos límites:' },
        {
          type: 'more', summary: 'Los dos límites de un sticky', items: [
            '1. **El contenedor de desplazamiento** más cercano: el antepasado con `overflow` distinto de `visible` (o la página). `top: 0` se mide desde el borde de **ese** contenedor.',
            '2. **Su bloque padre**: el sticky nunca sale de su padre. Cuando el padre se acaba, el sticky se va con él. Por eso las cabeceras de sección «se empujan»: cada una vive en su sección.',
          ],
        },
        { type: 'code', run: true, pagina: P_AGENDA, code: '.agenda {\n  height: 220px;\n  overflow-y: auto;\n  border: 1px solid #c4b5fd;\n  border-radius: 12px;\n}\n\n.letra {\n  position: sticky;\n  top: 0;\n  margin: 0;\n  padding: 0.25rem 1rem;\n  background-color: #ede9fe;\n}\n\nul {\n  margin: 0;\n}' },
        { type: 'p', text: 'Desplázate dentro de la agenda: la «A» se queda arriba mientras dura su sección, y la «B» llega y la **empuja** hacia fuera. Fíjate en el `background-color`: sin fondo, la lista se vería por debajo de la letra.' },
        {
          type: 'check', id: 'css-q-sticky-padre', concept: 'css-amp-sticky', mode: 'choice',
          question: '¿Por qué la «A» deja de estar pegada cuando llega la «B»?',
          options: [
            { text: 'Porque se acaba su sección (su padre), y un sticky no sale de su padre', correct: true },
            { text: 'Porque la «B» tiene más `z-index`', why: 'No hay `z-index`: la «A» se va porque su sección se termina.' },
            { text: 'Porque `top: 0` solo vale para el primero', why: 'Todas tienen `top: 0`; cada una se pega mientras dura su sección.' },
          ],
        },
      ],
    },
    {
      id: 'fallos', title: 'Por qué no se pega', concepts: ['css-amp-sticky'],
      blocks: [
        { type: 'p', text: 'Los cuatro motivos por los que un sticky «no hace nada», de más a menos frecuente:' },
        {
          type: 'more', summary: 'El checklist del sticky', items: [
            '**Falta `top`** (o `bottom`, `left`, `right`): sin distancia, no sabe dónde pegarse.',
            '**Un antepasado tiene `overflow: hidden` (o `auto`)**: ese pasa a ser su contenedor de desplazamiento, y si no se desplaza, el sticky nunca se mueve.',
            '**El padre mide lo mismo que el sticky**: no hay espacio para «viajar». Pasa mucho en Grid y Flexbox, porque los hijos se **estiran** (`align-self: stretch`): una barra lateral sticky dentro de una rejilla necesita `align-self: start`.',
            '**Está en un elemento en línea** o en una tabla antigua: dale `display: block`, o aplícalo a `th`/`td`, que sí funcionan.',
          ],
        },
        {
          type: 'check', id: 'css-q-sticky-grid', concept: 'css-amp-sticky', mode: 'choice',
          question: 'Una barra lateral con `position: sticky; top: 0` dentro de una rejilla de dos columnas no se pega. ¿Qué le añades?',
          options: [
            { text: '`align-self: start`, para que no se estire a toda la altura de la fila', correct: true },
            { text: '`z-index: 10`', why: '`z-index` decide qué va delante, no si se pega.' },
            { text: '`position: fixed`', why: 'Se quedaría fija siempre, fuera de la rejilla y tapando el contenido.' },
          ],
        },
      ],
    },
    {
      id: 'tabla', title: 'Tablas con cabecera fija', concepts: ['css-amp-sticky'],
      blocks: [
        { type: 'p', text: 'En una tabla larga, lo útil es que la fila de títulos se quede visible. El sticky se pone en las celdas `th` (no en `thead` ni en `tr`, que en algunos navegadores no funcionan), y el contenedor de la tabla es el que se desplaza.' },
        { type: 'code', run: true, pagina: P_TABLA, code: '.contenedor {\n  max-height: 160px;\n  overflow-y: auto;\n}\n\ntable {\n  width: 100%;\n  border-collapse: collapse;\n}\n\nth {\n  position: sticky;\n  top: 0;\n  background-color: #4c1d95;\n  color: white;\n}\n\nth,\ntd {\n  padding: 0.4rem 0.75rem;\n  text-align: left;\n}' },
      ],
    },
    {
      id: 'anclas', title: 'Anclas y cabeceras fijas', concepts: ['css-amp-sticky'],
      blocks: [
        { type: 'p', text: 'Un problema clásico: tu cabecera es sticky y, al pulsar un enlace interno (`href="#capitulo-3"`), el título del capítulo queda **escondido debajo** de la cabecera. La solución es `scroll-margin-top` en los destinos: «cuando te lleven aquí, deja este margen arriba».' },
        { type: 'code', code: 'h2 {\n  scroll-margin-top: 4rem; /* lo que mide la cabecera, más un poco */\n}\n\nhtml {\n  scroll-behavior: smooth; /* desplazamiento suave al pulsar enlaces internos */\n}\n\n@media (prefers-reduced-motion: reduce) {\n  html {\n    scroll-behavior: auto;\n  }\n}' },
      ],
    },
    { id: 'a1', activity: 'css-amp-agenda' },
    { id: 'a2', activity: 'css-amp-tabla' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Sticky = relative hasta llegar a su `top`; luego se pega a su contenedor de desplazamiento.',
    'Nunca sale de su padre: por eso las cabeceras de sección se empujan.',
    'No se pega si: falta `top`, hay un `overflow` en medio, el padre no le deja espacio (en Grid: `align-self: start`) o es en línea.',
    'En tablas, sticky en los `th`. Con cabecera fija, `scroll-margin-top` en los destinos de los enlaces.',
  ],
};

// ===================================================================== A1.2
const L_SNAP = {
  id: 'css-amp-snap', moduleId: 'css-x1', code: 'A1.2', title: 'Carruseles con scroll-snap', minutes: 30, bonusXp: 30,
  teaser: 'Deslizas el dedo y la foto se coloca sola, justo en su sitio. Ese «imán» se hace con dos propiedades de CSS, sin una línea de JavaScript.',
  celebration: 'Ya sabes hacer carruseles y secciones que encajan solas al desplazarse.',
  objectives: ['Activar el imán en el contenedor con `scroll-snap-type`', 'Decidir dónde encaja cada elemento con `scroll-snap-align`', 'Hacer un carrusel horizontal que deja ver la siguiente diapositiva'],
  prerequisites: ['Lección A1.1'],
  steps: [
    {
      id: 'iman', title: 'Contenedor e hijos', concepts: ['css-amp-snap'],
      blocks: [
        { type: 'p', text: 'Como en Flexbox, hay dos partes. El **contenedor** que se desplaza declara el imán: `scroll-snap-type: x mandatory` (horizontal; `mandatory` = siempre encaja, `proximity` = solo si estás cerca). Cada **hijo** dice por dónde encaja: `scroll-snap-align: start` (su borde izquierdo con el del contenedor) o `center`.' },
        { type: 'code', run: true, pagina: P_CARRUSEL, code: '.carrusel {\n  display: flex;\n  gap: 1rem;\n  overflow-x: auto;\n  scroll-snap-type: x mandatory;\n  overscroll-behavior-x: contain;\n  padding-bottom: 0.5rem;\n}\n\n.diapo {\n  flex: 0 0 70%;\n  margin: 0;\n  scroll-snap-align: center;\n}\n\n.diapo img {\n  width: 100%;\n  aspect-ratio: 4 / 3;\n  object-fit: cover;\n  border-radius: 12px;\n}' },
        { type: 'p', text: 'Desliza la galería (con la rueda y Mayús, o arrastrando la barra): cada foto se centra sola. `flex: 0 0 70%` hace que cada diapositiva mida el 70 % y **no encoja**, así que se ve un trozo de la siguiente: una pista visual de que se puede deslizar. `overscroll-behavior-x: contain` evita que, al llegar al final, se desplace la página entera.' },
        {
          type: 'check', id: 'css-q-snap', concept: 'css-amp-snap', mode: 'choice',
          question: 'Pones `scroll-snap-align: start` en las diapositivas, pero no encajan. ¿Qué falta casi seguro?',
          options: [
            { text: '`scroll-snap-type` en el contenedor', correct: true },
            { text: '`position: sticky`', why: 'No tiene nada que ver con el imán.' },
            { text: '`display: grid` en las diapositivas', why: 'Las diapositivas pueden ser cualquier caja; lo que falta es activar el imán en el contenedor.' },
          ],
        },
      ],
    },
    {
      id: 'vertical', title: 'Secciones a pantalla completa', concepts: ['css-amp-snap'],
      blocks: [
        { type: 'p', text: 'En vertical se usa para presentaciones o portadas a pantalla completa: `scroll-snap-type: y mandatory` en el contenedor y `height: 100dvh` + `scroll-snap-align: start` en cada sección. Úsalo con cuidado: si una sección tiene más contenido del que cabe, `mandatory` puede impedir leerlo. En ese caso, `proximity`.' },
      ],
    },
    { id: 'a1', activity: 'css-amp-carrusel' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Contenedor: `overflow-x: auto` + `scroll-snap-type: x mandatory`.',
    'Hijos: `scroll-snap-align: start | center`.',
    '`flex: 0 0 70%` para que se vea la siguiente; `overscroll-behavior: contain` para no arrastrar la página.',
    '`mandatory` siempre encaja; `proximity`, solo si estás cerca.',
  ],
};

// ===================================================================== A1.3
const L_ANIM = {
  id: 'css-amp-anim', moduleId: 'css-x1', code: 'A1.3', title: 'Animaciones avanzadas', minutes: 45, bonusXp: 35,
  teaser: 'Listas que aparecen elemento a elemento, texto que se escribe solo, animaciones que se pausan al pasar el ratón. Todo con @keyframes… y unos cuantos detalles que casi nadie conoce.',
  celebration: 'Dominas las animaciones: pasos intermedios, retrasos escalonados con variables, relleno, steps() y pausas.',
  objectives: ['Escribir animaciones de varios pasos con porcentajes', 'Entender `animation-fill-mode` (por qué «salta» al acabar)', 'Escalonar con una variable por elemento y `calc()`', 'Animar a saltos con `steps()`', 'Pausar con `animation-play-state`'],
  prerequisites: ['Lección A1.2'],
  steps: [
    {
      id: 'pasos', title: 'Pasos y relleno', concepts: ['css-amp-anim'],
      blocks: [
        { type: 'p', text: 'Entre `0%` y `100%` puedes poner los pasos que quieras. Y un detalle que confunde mucho: **antes** de empezar (durante el retraso) y **después** de acabar, el elemento vuelve a su estilo normal, como si no hubiera animación. Por eso «salta». `animation-fill-mode` lo cambia: `backwards` aplica el primer paso durante el retraso, `forwards` mantiene el último al acabar y `both` hace las dos cosas.' },
        { type: 'code', run: true, pagina: P_LISTA, code: '@keyframes entrar {\n  0% {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  70% {\n    transform: translateY(-4px); /* se pasa un poco… */\n  }\n  100% {\n    opacity: 1;\n    transform: translateY(0);   /* …y vuelve: rebote */\n  }\n}\n\n.lista li {\n  animation: entrar 0.6s ease-out both;\n  animation-delay: calc(var(--i) * 150ms);\n}' },
        { type: 'p', text: 'Cada `li` del HTML lleva su número en una variable (`style="--i: 2"`), y el retraso se calcula: 0ms, 150ms, 300ms, 450ms. Es el **efecto escalonado**. Quita `both` y vuelve a ejecutar: los elementos se ven un instante antes de su animación, porque durante el retraso no se aplica el `0%`.' },
        {
          type: 'check', id: 'css-q-fill', concept: 'css-amp-anim', mode: 'choice',
          question: 'Una animación lleva la opacidad de 1 a 0 y, al terminar, el elemento vuelve a aparecer. ¿Qué falta?',
          options: [
            { text: '`animation-fill-mode: forwards` (o `both`)', correct: true },
            { text: '`animation-iteration-count: 1`', why: 'Ya se ejecuta una vez; el problema es qué estilo tiene después.' },
            { text: '`opacity: 0` en `@keyframes`', why: 'Ya lo tiene en el último paso; sin `forwards`, al acabar se recupera el estilo normal.' },
          ],
        },
      ],
    },
    {
      id: 'steps', title: 'A saltos: steps()', concepts: ['css-amp-anim'],
      blocks: [
        { type: 'p', text: 'Las curvas normales (`ease`, `linear`) son continuas. `steps(n)` divide la animación en **n saltos**. Con la unidad `ch` (el ancho de un carácter en fuentes monoespaciadas) se hace el efecto **máquina de escribir**: el ancho crece de carácter en carácter. Dos animaciones a la vez, separadas por comas: una escribe y otra hace parpadear el cursor (un borde derecho).' },
        { type: 'code', run: true, pagina: P_ESCRIBIR, code: '@keyframes escribir {\n  from { width: 0; }\n  to { width: 12ch; }\n}\n\n@keyframes cursor {\n  50% { border-color: transparent; }\n}\n\n.maquina {\n  width: 12ch;\n  overflow: hidden;\n  white-space: nowrap;\n  font-family: ui-monospace, monospace;\n  border-right: 3px solid #7c3aed;\n  animation:\n    escribir 2s steps(12) both,\n    cursor 0.8s step-end infinite;\n}' },
        {
          type: 'check', id: 'css-q-steps', concept: 'css-amp-anim', mode: 'text',
          question: '«Hola, Moonix» tiene 12 caracteres. ¿Cuántos saltos debe dar `steps()` para aparecer letra a letra? (solo el número)',
          answer: '12',
          explain: 'Un salto por carácter.',
        },
      ],
    },
    {
      id: 'pausa', title: 'Pausar y combinar', concepts: ['css-amp-anim'],
      blocks: [
        { type: 'p', text: '`animation-play-state: paused` congela una animación donde esté; con `:hover` se hace «pasa el ratón para parar». Y recuerda: si una animación cambia `transform`, cualquier otro `transform` del elemento (por ejemplo en `:hover`) queda **sustituido** mientras dura. Para combinar, usa propiedades separadas: `translate`, `scale` y `rotate` existen por su cuenta y no se pisan.' },
        { type: 'code', run: true, pagina: doc('<div class="planeta">🪐</div>'), code: '@keyframes orbitar {\n  to { rotate: 360deg; }\n}\n\n.planeta {\n  display: inline-block;\n  font-size: 3rem;\n  animation: orbitar 4s linear infinite;\n  transition: scale 0.2s;\n}\n\n.planeta:hover {\n  animation-play-state: paused;\n  scale: 1.3; /* no se pisa con rotate */\n}' },
      ],
    },
    { id: 'a1', activity: 'css-amp-fill-predict' },
    { id: 'a2', activity: 'css-amp-escalonar' },
    { id: 'a3', activity: 'css-amp-escribir' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    'Pasos intermedios con porcentajes (`70%` para un rebote).',
    'Fuera de la animación vale el estilo normal: `animation-fill-mode: backwards | forwards | both`.',
    'Escalonado: una variable por elemento y `animation-delay: calc(var(--i) * 150ms)`.',
    '`steps(n)` anima a saltos; con `ch`, máquina de escribir.',
    '`animation-play-state: paused`; `translate`, `scale` y `rotate` por separado no se pisan.',
  ],
};

// ===================================================================== A1.4
const L_SCROLL_ANIM = {
  id: 'css-amp-scroll-anim', moduleId: 'css-x1', code: 'A1.4', title: 'Animaciones ligadas al desplazamiento', minutes: 45, bonusXp: 40,
  teaser: 'Una barra que se llena según lees, elementos que aparecen al llegar a ellos… Antes hacía falta JavaScript. Ahora, la animación puede avanzar con el desplazamiento en lugar de con el reloj.',
  celebration: 'Ya sabes atar una animación al desplazamiento con scroll() y view(), y hacerlo de forma segura con @supports.',
  objectives: ['Cambiar el reloj de una animación por el desplazamiento con `animation-timeline`', 'Hacer una barra de progreso de lectura con `scroll()`', 'Revelar elementos al entrar en pantalla con `view()` y `animation-range`', 'Protegerlo con `@supports` y `prefers-reduced-motion`'],
  prerequisites: ['Lección A1.3'],
  steps: [
    {
      id: 'scroll', title: 'scroll(): el progreso de la página', concepts: ['css-amp-scroll-anim'],
      blocks: [
        { type: 'p', text: 'Una animación normal avanza con el **tiempo**. Con `animation-timeline: scroll()`, avanza con el **desplazamiento**: arriba del todo es el `0%` y abajo del todo, el `100%`. La duración ya no importa (se pone `auto` o cualquier valor), pero `animation-timeline` debe ir **después** del atajo `animation`, porque el atajo la reinicia.' },
        { type: 'code', run: true, pagina: P_HISTORIA, code: '@keyframes llenar {\n  from { scale: 0 1; }\n  to { scale: 1 1; }\n}\n\n.progreso {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 6px;\n  background-color: #db2777;\n  transform-origin: left;\n  animation: llenar linear both;\n  animation-timeline: scroll(root);\n}\n\n.capitulo {\n  min-height: 60vh;\n}' },
        { type: 'p', text: 'Desplázate por la vista previa: la barra rosa se llena. `scale: 0 1` es «ancho a 0, alto normal», y `transform-origin: left` hace que crezca desde la izquierda. `scroll(root)` = el desplazamiento de la página; `scroll()` a secas usa el contenedor desplazable más cercano.' },
        {
          type: 'check', id: 'css-q-timeline-orden', concept: 'css-amp-scroll-anim', mode: 'choice',
          question: 'Escribes `animation-timeline: scroll();` y **después** `animation: llenar linear both;`. La barra se anima con el tiempo, no con el desplazamiento. ¿Por qué?',
          options: [
            { text: 'El atajo `animation` reinicia `animation-timeline` a su valor por defecto (el tiempo)', correct: true },
            { text: 'Porque falta la duración', why: 'Con una línea de tiempo de desplazamiento, la duración no se usa; el problema es el orden.' },
            { text: 'Porque `scroll()` necesita `root`', why: '`scroll()` también funciona; el problema es que la siguiente línea lo anula.' },
          ],
        },
      ],
    },
    {
      id: 'view', title: 'view(): al entrar en pantalla', concepts: ['css-amp-scroll-anim'],
      blocks: [
        { type: 'p', text: '`animation-timeline: view()` ata la animación a la **visibilidad del propio elemento**: avanza mientras el elemento atraviesa la pantalla. Con `animation-range` eliges qué tramo: `entry 0% entry 100%` es «desde que empieza a asomar hasta que ha entrado del todo».' },
        { type: 'code', run: true, pagina: P_HISTORIA, code: '@keyframes aparecer {\n  from {\n    opacity: 0;\n    translate: 0 40px;\n  }\n}\n\n.capitulo {\n  min-height: 60vh;\n}\n\n@supports (animation-timeline: view()) {\n  .capitulo h2 {\n    animation: aparecer linear both;\n    animation-timeline: view();\n    animation-range: entry 0% entry 100%;\n  }\n}' },
        { type: 'p', text: 'Fíjate en `@supports`: aplica las reglas **solo si el navegador entiende** `animation-timeline`. Así, en un navegador que no lo soporte, los títulos se ven normales en lugar de quedarse invisibles (con `opacity: 0`) para siempre. Es la **mejora progresiva**.' },
        {
          type: 'check', id: 'css-q-supports', concept: 'css-amp-scroll-anim', mode: 'choice',
          question: '¿Qué pasaría sin `@supports` en un navegador que no entiende `animation-timeline`?',
          options: [
            { text: 'La animación correría con el tiempo nada más cargar (con duración automática, un instante), y no al desplazarse', correct: true },
            { text: 'Funcionaría igual', why: 'Si no entiende `animation-timeline`, la ignora: la animación usa el reloj.' },
            { text: 'La página daría un error', why: 'CSS nunca da errores: ignora lo que no entiende.' },
          ],
        },
        { type: 'callout', tone: 'warn', title: 'Menos movimiento', text: 'Estas animaciones mueven mucho la página. Desactívalas con `@media (prefers-reduced-motion: reduce) { … { animation: none; } }`.' },
      ],
    },
    { id: 'a1', activity: 'css-amp-progreso' },
    { id: 'a2', activity: 'css-amp-revelar' },
    { id: 'fin', title: 'Resumen', summary: true },
  ],
  summary: [
    '`animation-timeline: scroll()` avanza con el desplazamiento; `scroll(root)` = la página.',
    'Escríbelo después del atajo `animation`, que lo reinicia.',
    '`view()` avanza mientras el elemento cruza la pantalla; `animation-range: entry 0% entry 100%`.',
    'Protege con `@supports (animation-timeline: view())` y respeta `prefers-reduced-motion`.',
  ],
};

export const LESSONS_X1 = [L_STICKY, L_SNAP, L_ANIM, L_SCROLL_ANIM];

// ===================================================================== actividades
const T = 'Ampliación: scroll y animaciones';
const BASE_AGENDA = '.agenda {\n  height: 220px;\n  overflow-y: auto;\n  border: 1px solid #c4b5fd;\n}\n\nul {\n  margin: 0;\n}\n\n';

export const ACTIVITIES_X1 = conPaginas({
  'css-amp-agenda': {
    id: 'css-amp-agenda', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'La agenda con letras pegadas', difficulty: 3, xp: 35, concepts: ['css-amp-sticky'],
    statement: 'La agenda ya se desplaza. Haz que cada letra (`.letra`) se quede **pegada arriba** mientras dura su sección y que la siguiente la empuje:\n\n- `position: sticky` y `top: 0`;\n- sin margen (si no, quedaría un hueco por encima);\n- fondo `#ede9fe` para que no se vea la lista por detrás, y relleno `0.25rem 1rem`.\n\nLa comprobación desplaza la agenda y mira dónde está cada letra.',
    pagina: P_AGENDA,
    starter: BASE_AGENDA,
    spec: {
      dom: [
        { label: 'La «A» pegada al desplazar 80px', selector: '.letra', desplazar: { selector: '.agenda', y: 80 }, pegado: 0, msg: 'Al desplazar la agenda, la letra de la sección visible debe quedar arriba del todo: `position: sticky; top: 0;` y `margin: 0`.' },
        { label: 'Otra letra pegada al desplazar 330px', selector: '.letra', desplazar: { selector: '.agenda', y: 330 }, pegado: 0, msg: 'Más abajo también debe haber una letra pegada arriba.' },
        { label: 'Sin margen', selector: '.letra', style: { 'margin-top': '0px' }, msg: 'Quita el margen de la letra (`margin: 0`).' },
        { label: 'Con fondo', selector: '.letra', style: { 'background-color': '#ede9fe' }, msg: 'Dale fondo `#ede9fe`: si no, la lista se ve por detrás.' },
      ],
      misconceptions: [],
    },
    hints: [
      { level: 'Orientación', text: 'Todo es una regla: `.letra`.' },
      { level: 'Razonamiento', text: 'Cada letra está dentro de su `section`: por eso se empujan sin hacer nada más.' },
      { level: 'Pseudocódigo', text: '.letra { sticky; top 0; margin 0; fondo; relleno }', pre: true },
      { level: 'Ayuda técnica', text: 'Si no se pega exactamente arriba, revisa el margen: `margin: 0`.' },
    ],
    solution: { code: BASE_AGENDA + '.letra {\n  position: sticky;\n  top: 0;\n  margin: 0;\n  padding: 0.25rem 1rem;\n  background-color: #ede9fe;\n}', explanation: 'Cada letra se pega dentro de su sección; al acabarse la sección, la siguiente letra la empuja.' },
    wrongs: [{ code: BASE_AGENDA + '.letra {\n  position: sticky;\n  margin: 0;\n  padding: 0.25rem 1rem;\n  background-color: #ede9fe;\n}', category: 'logica' }],
  },
  'css-amp-tabla': {
    id: 'css-amp-tabla', type: 'code', variant: 'fix', kindLabel: 'Detecta y corrige el error', topic: T,
    title: 'La cabecera que se escapa', difficulty: 3, xp: 35, concepts: ['css-amp-sticky'],
    statement: 'Alguien intentó fijar la cabecera de la tabla, pero al desplazar el contenedor la fila de títulos se va. Hay **dos** errores. Corrígelos para que los `th` queden pegados arriba del contenedor y con fondo.',
    pagina: P_TABLA,
    starter: '.contenedor {\n  max-height: 160px;\n  overflow-y: auto;\n}\n\ntable {\n  width: 100%;\n  border-collapse: collapse;\n}\n\nthead {\n  position: sticky;\n}\n\nth {\n  color: white;\n  background-color: #4c1d95;\n}\n\nth,\ntd {\n  padding: 0.4rem 0.75rem;\n  text-align: left;\n}',
    spec: {
      dom: [
        { label: 'Títulos pegados al desplazar', selector: 'th', desplazar: { selector: '.contenedor', y: 100 }, pegado: 0, msg: 'Al desplazar, los `th` deben quedar arriba del contenedor. Pon el sticky en `th` (no en `thead`) y no olvides `top: 0`.' },
        { label: 'Con fondo', selector: 'th', style: { 'background-color': '#4c1d95' }, msg: 'Los `th` necesitan fondo.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Repasa el checklist del sticky: ¿tiene distancia? ¿está en el elemento adecuado?' },
      { level: 'Razonamiento', text: 'En tablas, el sticky funciona de forma fiable en las celdas.' },
      { level: 'Pseudocódigo', text: 'quita el sticky de thead\nth { position: sticky; top: 0; … }', pre: true },
      { level: 'Ayuda técnica', text: 'Mueve `position: sticky` a `th` y añade `top: 0`.' },
    ],
    solution: { code: '.contenedor {\n  max-height: 160px;\n  overflow-y: auto;\n}\n\ntable {\n  width: 100%;\n  border-collapse: collapse;\n}\n\nth {\n  position: sticky;\n  top: 0;\n  color: white;\n  background-color: #4c1d95;\n}\n\nth,\ntd {\n  padding: 0.4rem 0.75rem;\n  text-align: left;\n}', explanation: 'Faltaba la distancia (`top: 0`), y el sticky va en las celdas `th`.' },
  },
  'css-amp-carrusel': {
    id: 'css-amp-carrusel', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'El carrusel con imán', difficulty: 3, xp: 35, concepts: ['css-amp-snap', 'css-imagenes'],
    statement: 'Haz un carrusel horizontal:\n\n- `.carrusel`: en fila (Flexbox) con `1rem` de separación, desplazamiento horizontal (`overflow-x: auto`) e imán horizontal obligatorio;\n- `.diapo`: el **80 %** del ancho sin encoger ni crecer, sin margen y encajando por el **principio**;\n- las fotos, a todo el ancho de su diapositiva, en proporción `4 / 3` y sin deformar.',
    pagina: P_CARRUSEL,
    starter: '',
    spec: {
      dom: [
        { label: 'Diapositivas en fila', selector: '.diapo', enFila: true, msg: 'El carrusel: `display: flex`.' },
        { label: 'Desplazamiento horizontal', selector: '.carrusel', style: { 'overflow-x': 'auto' }, msg: '`overflow-x: auto` en el carrusel.' },
        { label: 'Imán horizontal', selector: '.carrusel', style: { 'scroll-snap-type': 'x mandatory' }, msg: '`scroll-snap-type: x mandatory` en el carrusel.' },
        { label: 'Encajan por el principio', selector: '.diapo', style: { 'scroll-snap-align': 'start' }, msg: '`scroll-snap-align: start` en cada diapositiva.' },
        { label: 'Diapositivas del 80 %', selector: '.diapo', ancho: Math.round(784 * 0.8), msg: 'Cada diapositiva mide el 80 % del carrusel y no encoge: `flex: 0 0 80%` y `margin: 0`.' },
        { label: 'Fotos 4/3 sin deformar', selector: '.diapo img', style: { 'aspect-ratio': '4 / 3', 'object-fit': 'cover' }, msg: 'Las fotos: `width: 100%`, `aspect-ratio: 4 / 3` y `object-fit: cover`.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Tres reglas: el carrusel, la diapositiva y su imagen.' },
      { level: 'Razonamiento', text: 'Sin `flex-shrink: 0`, Flexbox encogería las diapositivas para que quepan todas y no habría nada que desplazar.' },
      { level: 'Pseudocódigo', text: '.carrusel { flex; gap; overflow-x; snap-type }\n.diapo { flex: 0 0 80%; margin 0; snap-align start }\n.diapo img { 100%; 4/3; cover }', pre: true },
      { level: 'Ayuda técnica', text: 'Es el ejemplo de la lección con dos cambios: 80 % y `start`.' },
    ],
    solution: { code: '.carrusel {\n  display: flex;\n  gap: 1rem;\n  overflow-x: auto;\n  scroll-snap-type: x mandatory;\n}\n\n.diapo {\n  flex: 0 0 80%;\n  margin: 0;\n  scroll-snap-align: start;\n}\n\n.diapo img {\n  width: 100%;\n  aspect-ratio: 4 / 3;\n  object-fit: cover;\n}', explanation: 'El contenedor se desplaza con imán y cada diapositiva, que no encoge, encaja por su principio.' },
    wrongs: [{ code: '.carrusel {\n  display: flex;\n  gap: 1rem;\n  overflow-x: auto;\n  scroll-snap-type: x mandatory;\n}\n\n.diapo {\n  width: 80%;\n  margin: 0;\n  scroll-snap-align: start;\n}\n\n.diapo img {\n  width: 100%;\n  aspect-ratio: 4 / 3;\n  object-fit: cover;\n}', category: 'logica' }],
  },
  'css-amp-fill-predict': {
    id: 'css-amp-fill-predict', type: 'predict', kindLabel: 'Predice el resultado', topic: T,
    title: '¿Y al acabar?', difficulty: 3, xp: 15, concepts: ['css-amp-anim'],
    prompt: 'La caja empieza 1 segundo tarde y dura 2 segundos. ¿Qué se ve durante ese primer segundo y al terminar?',
    pagina: doc('<div class="caja">Hola</div>'),
    code: '@keyframes desvanecer {\n  from { opacity: 1; }\n  to { opacity: 0; }\n}\n\n.caja {\n  opacity: 0.5;\n  animation: desvanecer 2s 1s forwards;\n}',
    options: [
      { text: 'Primer segundo: medio transparente (0.5). Al terminar: invisible (0)', correct: true },
      { text: 'Primer segundo: opaca (1). Al terminar: invisible (0)', concept: 'css-amp-anim', why: 'Eso sería con `both` (o `backwards`): solo `forwards` no aplica el primer paso durante el retraso.' },
      { text: 'Primer segundo: medio transparente. Al terminar: medio transparente', concept: 'css-amp-anim', why: '`forwards` mantiene el último paso (`opacity: 0`) al acabar.' },
    ],
    explain: ['Durante el retraso, sin `backwards`, vale el estilo normal: 0.5.', 'Con `forwards`, al acabar se queda en el último paso: 0.'],
  },
  'css-amp-escalonar': {
    id: 'css-amp-escalonar', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'La lista escalonada', difficulty: 3, xp: 40, concepts: ['css-amp-anim', 'css-variables', 'css-funciones'],
    statement: 'Cada `li` tiene su número en `--i` (mira el HTML). Haz que aparezcan uno detrás de otro:\n\n- `@keyframes entrar`: de `opacity: 0` y `translate: -20px 0` a su estado normal;\n- cada `li`: animación `entrar` de `0.5s`, `ease-out`, con relleno en los dos sentidos (`both`);\n- retraso calculado: `var(--i)` por `200ms` (0s, 0.2s, 0.4s, 0.6s).',
    pagina: P_LISTA,
    starter: '',
    spec: {
      dom: [
        { label: 'Animación entrar', selector: '.lista li', style: { 'animation-name': 'entrar', 'animation-duration': '0.5s', 'animation-fill-mode': 'both' }, msg: '`animation: entrar 0.5s ease-out both;` en cada `li`.' },
        { label: 'Primero sin retraso', selector: '.lista li:nth-child(1)', style: { 'animation-delay': '0s' }, msg: 'El primero (`--i: 0`) empieza sin retraso.' },
        { label: 'Tercero a los 0.4s', selector: '.lista li:nth-child(3)', style: { 'animation-delay': '0.4s' }, msg: 'El tercero (`--i: 2`) empieza a los 0.4s: `animation-delay: calc(var(--i) * 200ms)`.' },
        { label: 'Cuarto a los 0.6s', selector: '.lista li:nth-child(4)', style: { 'animation-delay': '0.6s' }, msg: 'El cuarto (`--i: 3`) empieza a los 0.6s.' },
      ],
      must: [
        { re: 'calc\\s*\\(\\s*var\\(\\s*--i\\s*\\)\\s*\\*\\s*200ms\\s*\\)', msg: 'Calcula el retraso con `calc(var(--i) * 200ms)`, sin escribir un retraso para cada elemento.', title: 'Retraso calculado', category: 'comprension' },
        { re: '@keyframes\\s+entrar', msg: 'Falta `@keyframes entrar`.', title: 'Los pasos', category: 'logica' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Dos bloques: `@keyframes entrar` y la regla de los `li`.' },
      { level: 'Razonamiento', text: 'Si `animation-delay` va **después** del atajo `animation`, no se pierde.' },
      { level: 'Pseudocódigo', text: '@keyframes entrar { from { opacidad 0; translate } }\n.lista li { animation …; animation-delay: calc(var(--i) * 200ms) }', pre: true },
      { level: 'Ayuda técnica', text: 'Con solo `from`, el `to` es el estilo normal del elemento.' },
    ],
    solution: { code: '@keyframes entrar {\n  from {\n    opacity: 0;\n    translate: -20px 0;\n  }\n}\n\n.lista li {\n  animation: entrar 0.5s ease-out both;\n  animation-delay: calc(var(--i) * 200ms);\n}', explanation: 'Una sola regla para todos: el retraso sale de la variable de cada elemento.' },
    wrongs: [
      { code: '@keyframes entrar {\n  from {\n    opacity: 0;\n    translate: -20px 0;\n  }\n}\n\n.lista li {\n  animation-delay: calc(var(--i) * 200ms);\n  animation: entrar 0.5s ease-out both;\n}', category: 'logica' },
      { code: '@keyframes entrar {\n  from {\n    opacity: 0;\n    translate: -20px 0;\n  }\n}\n\n.lista li {\n  animation: entrar 0.5s ease-out both;\n}\n\n.lista li:nth-child(2) { animation-delay: 0.2s; }\n.lista li:nth-child(3) { animation-delay: 0.4s; }\n.lista li:nth-child(4) { animation-delay: 0.6s; }', category: 'comprension' },
    ],
  },
  'css-amp-escribir': {
    id: 'css-amp-escribir', type: 'code', variant: 'complete', kindLabel: 'Completa el código', topic: T,
    title: 'La máquina de escribir', difficulty: 3, xp: 30, concepts: ['css-amp-anim'],
    statement: 'Completa los `___` para que «Hola, Moonix» (12 caracteres) aparezca letra a letra en 2 segundos y se quede escrito, mientras el cursor parpadea sin parar.',
    pagina: P_ESCRIBIR,
    starter: '@keyframes escribir {\n  from { width: 0; }\n  to { width: 12ch; }\n}\n\n@keyframes cursor {\n  50% { border-color: transparent; }\n}\n\n.maquina {\n  width: 12ch;\n  overflow: hidden;\n  white-space: nowrap;\n  font-family: ui-monospace, monospace;\n  border-right: 3px solid #7c3aed;\n  animation:\n    escribir 2s ___(12) ___,\n    cursor 0.8s step-end ___;\n}',
    spec: {
      blanks: true,
      dom: [
        { label: 'Dos animaciones', selector: '.maquina', style: { 'animation-name': 'escribir, cursor' }, msg: 'Deben quedar las dos animaciones, separadas por coma.' },
        { label: 'A saltos', selector: '.maquina', style: { 'animation-timing-function': 'steps(12), step-end' }, msg: 'La escritura avanza a saltos: `steps(12)`.' },
        { label: 'Se queda escrito', selector: '.maquina', style: { 'animation-fill-mode': 'both, none' }, msg: 'Para que se quede escrito al acabar (y no se vea antes), `both`.' },
        { label: 'El cursor no para', selector: '.maquina', style: { 'animation-iteration-count': '1, infinite' }, msg: 'El cursor parpadea siempre: `infinite`.' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Tres huecos: la curva de saltos, el relleno y las repeticiones del cursor.' },
      { level: 'Razonamiento', text: 'Un salto por letra; quedarse en el último paso; repetir siempre.' },
      { level: 'Pseudocódigo', text: 'escribir 2s steps(12) both\ncursor 0.8s step-end infinite', pre: true },
      { level: 'Ayuda técnica', text: 'Huecos: `steps`, `both`, `infinite`.' },
    ],
    solution: { code: '@keyframes escribir {\n  from { width: 0; }\n  to { width: 12ch; }\n}\n\n@keyframes cursor {\n  50% { border-color: transparent; }\n}\n\n.maquina {\n  width: 12ch;\n  overflow: hidden;\n  white-space: nowrap;\n  font-family: ui-monospace, monospace;\n  border-right: 3px solid #7c3aed;\n  animation:\n    escribir 2s steps(12) both,\n    cursor 0.8s step-end infinite;\n}', explanation: 'Dos animaciones a la vez: una a saltos que se queda al final y otra que se repite siempre.' },
  },
  'css-amp-progreso': {
    id: 'css-amp-progreso', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'La barra de lectura', difficulty: 3, xp: 40, concepts: ['css-amp-scroll-anim'],
    statement: 'Crea la barra de progreso de lectura:\n\n- `@keyframes llenar`: de `scale: 0 1` a `scale: 1 1`;\n- `.progreso`: fija arriba del todo (`position: fixed`, `top: 0`, `left: 0`), a todo el ancho, `6px` de alto, fondo `#db2777`, creciendo desde la izquierda (`transform-origin: left`);\n- la animación `llenar`, `linear` y con relleno `both`, ligada al desplazamiento de la página con `scroll(root)`;\n- los capítulos con `min-height: 60vh` para que haya que desplazarse.',
    pagina: P_HISTORIA,
    starter: '',
    spec: {
      dom: [
        { label: 'Fija arriba', selector: '.progreso', style: { position: 'fixed', top: '0px', left: '0px', height: '6px' }, msg: '`.progreso`: `position: fixed; top: 0; left: 0; height: 6px`.' },
        { label: 'Color', selector: '.progreso', style: { 'background-color': '#db2777' }, msg: 'Fondo `#db2777`.' },
        { label: 'Crece desde la izquierda', regla: { selector: '.progreso', prop: 'transform-origin' }, msg: '`transform-origin: left` para que crezca desde la izquierda.' },
        { label: 'Animación llenar', selector: '.progreso', style: { 'animation-name': 'llenar', 'animation-timing-function': 'linear', 'animation-fill-mode': 'both' }, msg: '`animation: llenar linear both;`.' },
        { label: 'Ligada al desplazamiento', selector: '.progreso', style: { 'animation-timeline': 'scroll(root)' }, msg: '`animation-timeline: scroll(root)`, escrito **después** de `animation`.' },
        { label: 'Capítulos altos', regla: { selector: '.capitulo', prop: 'min-height', valor: '60vh' }, msg: '`.capitulo { min-height: 60vh; }`.' },
      ],
      must: [{ re: '@keyframes\\s+llenar', msg: 'Falta `@keyframes llenar`.', title: 'Los pasos', category: 'logica' }],
    },
    hints: [
      { level: 'Orientación', text: 'Tres bloques: `@keyframes`, la barra y los capítulos.' },
      { level: 'Razonamiento', text: 'El orden importa: el atajo `animation` reinicia `animation-timeline`.' },
      { level: 'Pseudocódigo', text: '@keyframes llenar { from { scale: 0 1 } to { scale: 1 1 } }\n.progreso { fixed; top/left 0; 100%; 6px; fondo; origin left; animation; animation-timeline }\n.capitulo { min-height: 60vh }', pre: true },
      { level: 'Ayuda técnica', text: 'Es el primer ejemplo de la lección.' },
    ],
    solution: { code: '@keyframes llenar {\n  from { scale: 0 1; }\n  to { scale: 1 1; }\n}\n\n.progreso {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 6px;\n  background-color: #db2777;\n  transform-origin: left;\n  animation: llenar linear both;\n  animation-timeline: scroll(root);\n}\n\n.capitulo {\n  min-height: 60vh;\n}', explanation: 'La barra no avanza con el reloj, sino con el desplazamiento de la página.' },
    wrongs: [{ code: '@keyframes llenar {\n  from { scale: 0 1; }\n  to { scale: 1 1; }\n}\n\n.progreso {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 6px;\n  background-color: #db2777;\n  transform-origin: left;\n  animation-timeline: scroll(root);\n  animation: llenar linear both;\n}\n\n.capitulo {\n  min-height: 60vh;\n}', category: 'logica' }],
  },
  'css-amp-revelar': {
    id: 'css-amp-revelar', type: 'code', variant: 'build', kindLabel: 'Construye desde cero', topic: T,
    title: 'Capítulos que aparecen', difficulty: 3, xp: 40, concepts: ['css-amp-scroll-anim', 'css-animaciones'],
    statement: 'Haz que cada capítulo aparezca al entrar en pantalla, de forma segura:\n\n- `@keyframes aparecer`: desde `opacity: 0` y `scale: 0.9`;\n- `.capitulo` con `min-height: 60vh`;\n- **solo si el navegador lo entiende** (`@supports (animation-timeline: view())`): `.capitulo` con la animación `aparecer` `linear both`, ligada a su visibilidad (`view()`) en el tramo `entry 0% entry 100%`;\n- y, con `prefers-reduced-motion: reduce`, sin animación (`animation: none`).',
    pagina: P_HISTORIA,
    starter: '',
    spec: {
      dom: [
        { label: 'Capítulos altos', regla: { selector: '.capitulo', prop: 'min-height', valor: '60vh' }, msg: '`.capitulo { min-height: 60vh; }`.' },
        { label: 'Animación aparecer', selector: '.capitulo', style: { 'animation-name': 'aparecer', 'animation-fill-mode': 'both' }, msg: '`animation: aparecer linear both;` en los capítulos.' },
        { label: 'Ligada a la visibilidad', selector: '.capitulo', style: { 'animation-timeline': 'view()' }, msg: '`animation-timeline: view();` (después de `animation`).' },
        { label: 'Tramo de entrada', selector: '.capitulo', style: { 'animation-range': 'entry 0% entry 100%' }, msg: '`animation-range: entry 0% entry 100%;`.' },
        { label: 'Sin animación con menos movimiento', regla: { selector: '.capitulo', prop: 'animation-name', valor: 'none' }, msg: 'Dentro de `@media (prefers-reduced-motion: reduce)`: `.capitulo { animation: none; }`.' },
      ],
      must: [
        { re: '@supports\\s*\\(\\s*animation-timeline\\s*:\\s*view\\(\\s*\\)\\s*\\)', msg: 'Envuelve la animación en `@supports (animation-timeline: view())`.', title: 'Mejora progresiva', category: 'comprension' },
        { re: '@media\\s*\\(\\s*prefers-reduced-motion\\s*:\\s*reduce\\s*\\)', msg: 'Añade `@media (prefers-reduced-motion: reduce)`.', title: 'Menos movimiento', category: 'comprension' },
        { re: '@keyframes\\s+aparecer', msg: 'Falta `@keyframes aparecer`.', title: 'Los pasos', category: 'logica' },
      ],
    },
    hints: [
      { level: 'Orientación', text: 'Cuatro bloques: `@keyframes`, `.capitulo`, `@supports` y `@media`.' },
      { level: 'Razonamiento', text: 'La media query de menos movimiento va **al final**, para que gane a la animación.' },
      { level: 'Pseudocódigo', text: '@keyframes aparecer { from { opacity 0; scale 0.9 } }\n.capitulo { min-height 60vh }\n@supports (animation-timeline: view()) { .capitulo { animation; timeline view(); range } }\n@media (prefers-reduced-motion: reduce) { .capitulo { animation: none } }', pre: true },
      { level: 'Ayuda técnica', text: 'Es el segundo ejemplo de la lección, aplicado al capítulo entero, más la media query.' },
    ],
    solution: { code: '@keyframes aparecer {\n  from {\n    opacity: 0;\n    scale: 0.9;\n  }\n}\n\n.capitulo {\n  min-height: 60vh;\n}\n\n@supports (animation-timeline: view()) {\n  .capitulo {\n    animation: aparecer linear both;\n    animation-timeline: view();\n    animation-range: entry 0% entry 100%;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .capitulo {\n    animation: none;\n  }\n}', explanation: 'Mejora progresiva: si el navegador no lo entiende, los capítulos se ven normales; y quien pide menos movimiento, no ve la animación.' },
  },
  'css-reto-historia': {
    id: 'css-reto-historia', type: 'code', variant: 'build', kindLabel: 'Reto de ampliación', topic: T,
    title: 'Nuestra historia, con scroll', difficulty: 3, xp: 80, concepts: ['css-amp-sticky', 'css-amp-scroll-anim', 'css-amp-anim'],
    unlock: { any: ['css-amp-agenda', 'css-amp-carrusel', 'css-amp-escalonar', 'css-amp-progreso', 'css-amp-revelar'], count: 3, text: 'Supera al menos 3 actividades de esta ampliación' },
    statement: 'Convierte la página en una historia que se lee desplazándose:\n\n- `body` sin margen; `.capitulo` con `min-height: 60vh` y relleno `1rem`;\n- la `.cabecera`, **pegada arriba** al desplazar (sticky), con fondo `#1f1235`, texto blanco y relleno `1rem`;\n- la barra `.progreso` fija arriba, **por encima** de la cabecera (`z-index` mayor), de `6px`, color `#db2777`, que se llena con el desplazamiento de la página;\n- los `h2` de los capítulos con `scroll-margin-top: 4rem`, para que la cabecera no los tape al llegar por un enlace;\n- todo el movimiento, desactivado con `prefers-reduced-motion: reduce`.',
    pagina: P_HISTORIA,
    starter: '',
    spec: {
      dom: [
        { label: 'Cabecera pegada al desplazar', selector: '.cabecera', desplazar: { y: 500 }, pegado: 0, msg: 'Al desplazar la página, la cabecera debe quedarse arriba: `position: sticky; top: 0` (y `body` sin margen).' },
        { label: 'Cabecera con estilo', selector: '.cabecera', style: { 'background-color': '#1f1235', color: 'white', 'padding-top': '16px' }, msg: 'Cabecera: fondo `#1f1235`, texto blanco y relleno `1rem`.' },
        { label: 'Barra fija', selector: '.progreso', style: { position: 'fixed', top: '0px', height: '6px', 'background-color': '#db2777' }, msg: 'Barra: `position: fixed; top: 0; height: 6px;` y color `#db2777`.' },
        { label: 'Barra delante', selector: '.progreso', regla: { selector: '.progreso', prop: 'z-index' }, msg: 'Dale a la barra un `z-index` mayor que el de la cabecera.' },
        { label: 'Barra ligada al desplazamiento', selector: '.progreso', style: { 'animation-timeline': 'scroll(root)' }, msg: 'La barra: `animation-timeline: scroll(root)` (después de `animation`).' },
        { label: 'Capítulos altos', selector: '.capitulo', regla: { selector: '.capitulo', prop: 'min-height', valor: '60vh' }, msg: '`.capitulo { min-height: 60vh; padding: 1rem; }`.' },
        { label: 'Capítulos con relleno', selector: '.capitulo', style: { 'padding-top': '16px' }, msg: '`.capitulo { padding: 1rem; }`.' },
        { label: 'Anclas sin tapar', selector: '.capitulo h2', style: { 'scroll-margin-top': '64px' }, msg: '`scroll-margin-top: 4rem` en los `h2`.' },
      ],
      must: [{ re: '@media\\s*\\(\\s*prefers-reduced-motion\\s*:\\s*reduce\\s*\\)', msg: 'Desactiva el movimiento con `@media (prefers-reduced-motion: reduce)`.', title: 'Menos movimiento', category: 'comprension' }],
    },
    hints: [
      { level: 'Orientación', text: 'Reúne la barra de lectura, la cabecera sticky y el `scroll-margin-top`.' },
      { level: 'Razonamiento', text: 'Cabecera y barra se solapan arriba: la que tenga más `z-index` va delante.' },
      { level: 'Pseudocódigo', text: 'body { margin 0 }\n.cabecera { sticky; top 0; z-index 1; colores }\n@keyframes llenar …\n.progreso { fixed; …; z-index 2; animation; timeline }\n.capitulo { min-height; padding }\n.capitulo h2 { scroll-margin-top }\n@media (prefers-reduced-motion: reduce) { .progreso { animation: none } }', pre: true },
      { level: 'Ayuda técnica', text: 'Para comprobar la cabecera, la página se desplaza 500px: debe haber contenido suficiente (los `60vh` de cada capítulo).' },
    ],
    solution: { code: 'body {\n  margin: 0;\n}\n\n.cabecera {\n  position: sticky;\n  top: 0;\n  z-index: 1;\n  padding: 1rem;\n  background-color: #1f1235;\n  color: white;\n}\n\n@keyframes llenar {\n  from { scale: 0 1; }\n  to { scale: 1 1; }\n}\n\n.progreso {\n  position: fixed;\n  top: 0;\n  left: 0;\n  z-index: 2;\n  width: 100%;\n  height: 6px;\n  background-color: #db2777;\n  transform-origin: left;\n  animation: llenar linear both;\n  animation-timeline: scroll(root);\n}\n\n.capitulo {\n  min-height: 60vh;\n  padding: 1rem;\n}\n\n.capitulo h2 {\n  scroll-margin-top: 4rem;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .progreso {\n    animation: none;\n  }\n}', explanation: 'Cada técnica para lo suyo: sticky para la cabecera, una línea de tiempo de desplazamiento para la barra, `z-index` para el orden de capas y `scroll-margin-top` para los enlaces.' },
  },
});

export const REVIEW_X1 = [
  { id: 'css-r-sticky-top', concept: 'css-amp-sticky', mode: 'choice', question: 'Un `position: sticky` sin `top` (ni bottom, left o right)…', options: [{ text: 'no se pega nunca', correct: true }, { text: 'se pega arriba por defecto' }], explain: 'Necesita una distancia para saber dónde pegarse.' },
  { id: 'css-r-sticky-padre', concept: 'css-amp-sticky', mode: 'choice', question: '¿Puede un elemento sticky salir de su padre?', options: [{ text: 'No: cuando el padre se acaba, se va con él', correct: true }, { text: 'Sí, se queda pegado hasta el final de la página' }], explain: 'Por eso las cabeceras de sección se empujan.' },
  { id: 'css-r-snap', concept: 'css-amp-snap', mode: 'text', question: 'Completa el contenedor de un carrusel horizontal: `scroll-snap-type: ___ mandatory;`', answer: 'x', explain: '`x` horizontal; `y` vertical.' },
  { id: 'css-r-fill', concept: 'css-amp-anim', mode: 'text', question: '¿Qué valor de `animation-fill-mode` mantiene el último paso al acabar?', answer: 'forwards', explain: '`backwards` aplica el primero durante el retraso; `both`, las dos cosas.' },
  { id: 'css-r-steps', concept: 'css-amp-anim', mode: 'choice', question: '`steps(5)` hace que la animación…', options: [{ text: 'avance en 5 saltos', correct: true }, { text: 'se repita 5 veces' }], explain: 'Para repetir: `animation-iteration-count`.' },
  { id: 'css-r-timeline', concept: 'css-amp-scroll-anim', mode: 'choice', question: '¿Dónde va `animation-timeline` respecto al atajo `animation`?', options: [{ text: 'Después', correct: true }, { text: 'Antes' }, { text: 'Da igual' }], explain: 'El atajo la reinicia.' },
  { id: 'css-r-view', concept: 'css-amp-scroll-anim', mode: 'choice', question: 'Para animar un elemento mientras entra en pantalla:', options: [{ text: '`animation-timeline: view()`', correct: true }, { text: '`animation-timeline: scroll()`' }], explain: '`scroll()` es el progreso del contenedor entero.' },
];
