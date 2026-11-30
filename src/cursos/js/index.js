// Curso de JavaScript. Cada módulo vive en su archivo (m1.js, m2.js…) y aquí se reúnen.
//
// Temario basado en el itinerario de MDN (Learn web development · Core · «Dynamic scripting
// with JavaScript»): primeros pasos → variables → números → textos → arrays → condicionales →
// bucles → funciones → eventos → objetos → DOM → peticiones y JSON → depuración, completado con
// javascript.info (comparaciones, ??, funciones flecha, desestructuración, promesas y
// async/await) y The Odin Project (proyectos). Principio: cada lección usa solo lo anterior.
// Los arrays se adelantan respecto a MDN a la vez que los bucles, porque recorrerlos es lo que
// les da sentido; el DOM y los eventos van juntos, cuando ya se saben funciones y objetos.
//
// El código se ejecuta en un Web Worker y se comprueba por la salida de console.log
// (engine/js.js). En los módulos 7 y 8 hay además una página: el programa la manipula (DOM).
import { CONCEPTS_M1, LESSONS_M1, ACTIVITIES_M1, REVIEW_M1 } from './m1.js';
import { CONCEPTS_M2, LESSONS_M2, ACTIVITIES_M2, REVIEW_M2 } from './m2.js';
import { CONCEPTS_M3, LESSONS_M3, ACTIVITIES_M3, REVIEW_M3 } from './m3.js';
import { CONCEPTS_M4, LESSONS_M4, ACTIVITIES_M4, REVIEW_M4 } from './m4.js';
import { CONCEPTS_M5, LESSONS_M5, ACTIVITIES_M5, REVIEW_M5 } from './m5.js';
import { CONCEPTS_M6, LESSONS_M6, ACTIVITIES_M6, REVIEW_M6 } from './m6.js';
import { CONCEPTS_M7, LESSONS_M7, ACTIVITIES_M7, REVIEW_M7 } from './m7.js';
import { CONCEPTS_M8, LESSONS_M8, ACTIVITIES_M8, REVIEW_M8 } from './m8.js';

export const CONCEPTS = { ...CONCEPTS_M1, ...CONCEPTS_M2, ...CONCEPTS_M3, ...CONCEPTS_M4, ...CONCEPTS_M5, ...CONCEPTS_M6, ...CONCEPTS_M7, ...CONCEPTS_M8 };

export const MODULES = [
  {
    id: 'js-m1', num: 1, title: 'Primeros pasos', book: ['MDN · What is JavaScript? · Troubleshooting · Variables · Numbers and operators'], cisco: '',
    objectives: ['Escribir y ejecutar programas que muestran resultados', 'Leer los errores de JavaScript', 'Guardar datos con let y const', 'Calcular con números y operadores'],
    prerequisites: ['Ninguno (si has hecho el curso de Python, irás más rápido)'],
    lessons: [
      { id: 'js-que-es', title: 'Qué es JavaScript y la consola' },
      { id: 'js-variables', title: 'Variables con let y const' },
      { id: 'js-numeros', title: 'Números y operadores' },
      { title: 'Reto del módulo: la cuenta del restaurante', challenge: 'js-reto-cuenta' },
    ],
  },
  {
    id: 'js-m2', num: 2, title: 'Textos y tipos', book: ['MDN · Strings · Useful string methods · javascript.info · Type conversions · Comparisons'], cisco: '',
    objectives: ['Crear textos y unirlos con plantillas', 'Usar los métodos de texto más útiles', 'Convertir entre tipos y comparar con ==='],
    prerequisites: ['Módulo 1'],
    lessons: [
      { id: 'js-textos', title: 'Textos y plantillas' },
      { id: 'js-metodos-texto', title: 'Métodos de texto' },
      { id: 'js-conversiones', title: 'Tipos, conversiones y comparaciones' },
      { title: 'Reto del módulo: el generador de usuarios', challenge: 'js-reto-usuario' },
    ],
  },
  {
    id: 'js-m3', num: 3, title: 'Decisiones y bucles', book: ['MDN · Conditionals · Loops · javascript.info · Logical operators · switch'], cisco: '',
    objectives: ['Tomar decisiones con if, else y switch', 'Combinar condiciones con &&, || y !', 'Repetir con for y while sin bucles infinitos'],
    prerequisites: ['Módulo 2'],
    lessons: [
      { id: 'js-condicionales', title: 'if, else y condiciones' },
      { id: 'js-logicos', title: 'Operadores lógicos, switch y ternario' },
      { id: 'js-bucles', title: 'Bucles for y while' },
      { title: 'Reto del módulo: adivina el número', challenge: 'js-reto-adivina' },
    ],
  },
  {
    id: 'js-m4', num: 4, title: 'Funciones', book: ['MDN · Functions · Build your own function · Return values · javascript.info · Arrow functions'], cisco: '',
    objectives: ['Definir funciones con parámetros y return', 'Escribir funciones flecha', 'Entender el ámbito de las variables', 'Pasar funciones como valores'],
    prerequisites: ['Módulo 3'],
    lessons: [
      { id: 'js-funciones', title: 'Funciones, parámetros y return' },
      { id: 'js-flecha', title: 'Funciones flecha y ámbito' },
      { id: 'js-callbacks', title: 'Funciones como valores' },
      { title: 'Reto del módulo: el conversor de unidades', challenge: 'js-reto-conversor' },
    ],
  },
  {
    id: 'js-m5', num: 5, title: 'Arrays', book: ['MDN · Arrays · javascript.info · Array methods · Iterables'], cisco: '',
    objectives: ['Crear, leer y modificar listas', 'Recorrerlas con for…of', 'Transformarlas con map, filter, find y reduce', 'Ordenarlas con sort'],
    prerequisites: ['Módulo 4'],
    lessons: [
      { id: 'js-arrays', title: 'Arrays: crear, leer y recorrer' },
      { id: 'js-metodos-array', title: 'map, filter, find y reduce' },
      { id: 'js-ordenar', title: 'Ordenar, buscar y unir' },
      { title: 'Reto del módulo: historias absurdas', challenge: 'js-reto-historias' },
    ],
  },
  {
    id: 'js-m6', num: 6, title: 'Objetos y JSON', book: ['MDN · Object basics · JSON · javascript.info · Destructuring · Map and Set'], cisco: '',
    objectives: ['Agrupar datos en objetos', 'Trabajar con listas de objetos', 'Desestructurar y copiar con ...', 'Convertir a JSON y desde JSON'],
    prerequisites: ['Módulo 5'],
    lessons: [
      { id: 'js-objetos', title: 'Objetos, propiedades y métodos' },
      { id: 'js-listas-objetos', title: 'Listas de objetos, desestructuración y ...' },
      { id: 'js-json', title: 'JSON' },
      { title: 'Reto del módulo: el inventario de la tienda', challenge: 'js-reto-inventario' },
    ],
  },
  {
    id: 'js-m7', num: 7, title: 'El DOM y los eventos', book: ['MDN · DOM scripting · Events · Event bubbling · Image gallery'], cisco: '',
    objectives: ['Seleccionar y cambiar elementos de la página', 'Crear y quitar elementos', 'Responder a clics, teclas y formularios'],
    prerequisites: ['Módulo 6 · Curso de HTML (recomendado)'],
    lessons: [
      { id: 'js-dom', title: 'Seleccionar y modificar la página' },
      { id: 'js-dom-crear', title: 'Crear y quitar elementos' },
      { id: 'js-eventos', title: 'Eventos' },
      { title: 'Reto del módulo: la galería de imágenes', challenge: 'js-reto-galeria' },
    ],
  },
  {
    id: 'js-m8', num: 8, title: 'Asincronía, errores y proyecto final', book: ['MDN · Asynchronous JavaScript · Network requests · Debugging and error handling'], cisco: '',
    objectives: ['Esperar con promesas y async/await', 'Pedir datos con fetch', 'Controlar errores con try/catch', 'Construir una pequeña app completa'],
    prerequisites: ['Módulo 7'],
    lessons: [
      { id: 'js-async', title: 'Promesas y async/await' },
      { id: 'js-fetch', title: 'Pedir datos con fetch' },
      { id: 'js-depurar', title: 'Errores y depuración' },
      { id: 'js-proyecto', title: 'Proyecto final: la lista de tareas' },
    ],
  },
];

export const LESSONS = [...LESSONS_M1, ...LESSONS_M2, ...LESSONS_M3, ...LESSONS_M4, ...LESSONS_M5, ...LESSONS_M6, ...LESSONS_M7, ...LESSONS_M8];
export const ACTIVITIES = { ...ACTIVITIES_M1, ...ACTIVITIES_M2, ...ACTIVITIES_M3, ...ACTIVITIES_M4, ...ACTIVITIES_M5, ...ACTIVITIES_M6, ...ACTIVITIES_M7, ...ACTIVITIES_M8 };
export const REVIEW_ITEMS = [...REVIEW_M1, ...REVIEW_M2, ...REVIEW_M3, ...REVIEW_M4, ...REVIEW_M5, ...REVIEW_M6, ...REVIEW_M7, ...REVIEW_M8];

export const MAPA = {
  intro: 'Ocho módulos para programar con el lenguaje de la web: de la primera línea a manipular páginas, pedir datos y construir una app. Sigue el itinerario de JavaScript de MDN Web Docs, completado con javascript.info y The Odin Project.',
  estado: 'Curso completo: 8 módulos, 25 lecciones, 7 retos y un proyecto final.',
};

export const LAB = {
  intro: 'JavaScript real ejecutándose en tu navegador, aislado en un proceso independiente (sin acceso a la página ni a la red) y con límite de tiempo. prompt() pide datos en la consola. Tu código se guarda automáticamente.',
  ejemplos: [
    { name: 'Mi primer programa', code: '// Escribe tu código aquí y pulsa Ejecutar (o Ctrl+Intro)\nconst nombre = "JavaScript";\nconsole.log("Hola,", nombre);\n' },
    { name: 'Saludo con prompt()', code: 'const nombre = prompt("¿Cómo te llamas? ");\nconst edad = Number(prompt("¿Cuántos años tienes? "));\nconsole.log(`Hola, ${nombre}`);\nconsole.log(`Dentro de 10 años tendrás ${edad + 10}`);\n' },
    { name: 'Tabla de multiplicar', code: 'const n = 7;\nfor (let i = 1; i <= 10; i++) {\n  console.log(`${n} × ${i} = ${n * i}`);\n}\n' },
    { name: 'Arrays', code: 'const notas = [7, 9, 5.5];\nconst media = notas.reduce((a, b) => a + b, 0) / notas.length;\nconsole.log(notas, "→ media", media.toFixed(2));\n' },
    { name: 'Objetos', code: 'const gata = { nombre: "Luna", edad: 3, juguetes: ["ovillo", "ratón"] };\ngata.edad += 1;\nconsole.log(gata);\nconsole.log(JSON.stringify(gata));\n' },
    { name: 'Provoca un error', code: '// Ejecuta y lee cómo se explica el error.\nconst precio = 20;\nprecio = 25;\n' },
  ],
  chuleta: [
    ['let x = 5; · const y = 3;', 'variable que cambia · que no'],
    ['console.log(a, b)', 'muestra valores'],
    ['prompt("Texto: ")', 'pide un dato (devuelve texto)'],
    ['`Hola, ${nombre}`', 'plantilla de texto'],
    ['Number(t) · String(n)', 'convierten tipos'],
    ['=== · !==', 'igual · distinto (sin convertir)'],
    ['if (c) { } else { }', 'decisión'],
    ['for (let i = 0; i < n; i++)', 'repetir n veces'],
    ['const f = (a) => a * 2;', 'función flecha'],
    ['lista.map(f) · .filter(f)', 'transformar · filtrar'],
  ],
};
