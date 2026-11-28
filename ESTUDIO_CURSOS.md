# Estudio: cursos de HTML, CSS, JavaScript y Java en LunaPy

> Fecha: 28/11/2026 · Rama: `prototipo-cursos` (no está en `develop` ni publicada).
> Conclusión corta: **es viable** con la misma arquitectura. HTML, CSS y JavaScript encajan sin
> problemas; Java funciona de verdad en el navegador, pero con limitaciones que hay que aceptar.

---

## 1. Qué se ha montado (prototipo en local)

- **Selector de curso** en la barra lateral: Python, HTML, CSS, JavaScript y Java. Como el idioma,
  el curso se elige una vez al cargar y cambiarlo recarga la app (`src/lib/curso.js`).
- **Cada curso es un paquete de datos** (`src/cursos/<curso>/index.js`) con la misma forma que el
  contenido de Python: módulos del mapa, conceptos, lecciones, actividades, repaso, ejemplos y
  chuleta del laboratorio. El contenido de Python no se ha tocado.
- **Un motor por lenguaje** con la misma interfaz que el de Python (`run`, `check`):

| Curso | Cómo se ejecuta | Cómo se comprueba una actividad |
|---|---|---|
| HTML | Vista previa en un iframe aislado, sin scripts (`engine/web.js`) | Se inspecciona la página: elementos, textos, atributos. Avisa de etiquetas sin cerrar. |
| CSS | Igual que HTML (el CSS va en un `<style>` de la página) | Estilos **calculados** por el navegador (`gold` = `#ffd700`) |
| JavaScript | Web Worker nuevo por ejecución, sin acceso a la página ni a la red, límite de 4 s (`engine/js.js`) | Salida de `console.log` caso a caso, con `prompt()` como entrada; reglas sobre el código |
| Java | Java 8 real con **CheerpJ** (máquina virtual en WebAssembly) + compilador **ECJ** de Eclipse, en un iframe (`engine/java.js`) | Salida por casos, con `Scanner` como entrada |

- **Contenido de muestra**: el temario completo de cada curso (6–8 módulos) y la **primera lección
  entera** con teoría, preguntas, ejemplos ejecutables y 3–4 actividades (predice, completa,
  corrige, construye), con pistas en 4 niveles y solución explicada.
- **Errores explicados en español** para JavaScript y Java (variable no declarada, `const`
  reasignada, falta `;`, `string` en minúscula, tipos que no encajan, división entre cero…).
- Editor con colores para cada lenguaje sin dependencias nuevas (`src/lib/modos.js`).

## 2. Resultados de las pruebas en local

- **Python no se ha visto afectado:** `tests.html` → **1026/1026**.
- **HTML, CSS y JavaScript:** todas las soluciones de referencia pasan, todos los códigos iniciales
  fallan con la categoría correcta (incompleto, lógica, comprensión, ejecución). Un bucle infinito en
  JavaScript se corta a los 4 s sin afectar a la página.
- **Java:** compila y ejecuta las 3 actividades, `Scanner` interactivo, clases, herencia,
  `instanceof`, tildes y eñes. Tiempos medidos:
  - Primera carga del motor: **~15 s** (descarga de CheerpJ y del compilador, y compilación del ayudante).
  - Primera ejecución: ~6 s; después **0,3–1 s** por programa.

## 3. Problemas encontrados con Java (y cómo se han resuelto)

1. **CheerpJ no trae `javac`.** → Se usa ECJ (3 MB, licencia EPL), servido desde `vendor/java/`.
   ECJ moderno necesita Java 17 y no funciona dentro de CheerpJ; la versión 3.26 sobre Java 8, sí.
2. **ECJ termina con `System.exit` y deja la máquina virtual parada.** → Se usa como biblioteca a
   través de un ayudante propio (`engine/java/Ejecutor.java`), que se compila en el navegador al arrancar.
3. **Un bucle infinito congelaba toda la app** (CheerpJ corre en el hilo de la página: ningún
   temporizador puede pararlo). → Antes de compilar se añade `Ejecutor.tick()` a la condición de cada
   `while`/`for`/`do-while` (en la misma línea, sin mover los números de línea); a los 4 s lanza un
   error. **Aun así, la página se queda congelada esos 4 s.**
4. **ECJ falla por dentro de forma intermitente** (error interno de su analizador) las primeras veces
   y con algunos comentarios `/** */`. → Se reintenta la compilación y los `/**` se convierten en `/*`.

## 4. Limitaciones que quedan

| Tema | Detalle | Gravedad |
|---|---|---|
| Java sin conexión | CheerpJ se carga desde el CDN de Leaning Technologies: **el curso de Java no funciona offline** (los demás sí). | Media |
| Licencia de CheerpJ | Gratuita para uso **personal / no comercial**; hay que confirmar los términos actuales si la app se abre a más gente. | Media |
| Java · líneas de error | Los errores de **compilación** marcan la línea; los de **ejecución** no (CheerpJ no da números de línea). | Baja |
| Java · página congelada | Mientras se ejecuta un programa Java la interfaz no responde (normalmente < 1 s; 4 s en un bucle infinito). | Baja |
| Java 8 | Sin `var`, `record` ni `switch` moderno. Para un curso de iniciación no importa. | Baja |
| Paso a paso | El visualizador línea a línea solo existe para Python; en los otros cursos el botón no aparece. | Media (es de lo más didáctico) |
| CSS | En el prototipo el CSS se escribe dentro de un `<style>`. Lo ideal: editor con pestañas HTML / CSS. | Baja |
| Inglés | El contenido nuevo solo está en español (la interfaz sí cambia de idioma). | Esfuerzo |
| Progreso | XP, racha y nivel son comunes a todos los cursos; las lecciones no se mezclan (ids con prefijo). El curso elegido no se sincroniza entre dispositivos. | Decisión |
| Lunakiri | El asistente sabe en qué curso estás solo por el saludo; su prompt del servidor sigue siendo de Python. | Fácil de ampliar |

## 5. Esfuerzo estimado para hacerlo «de verdad»

- **Infraestructura** (lo del prototipo, pulido, más tests automáticos de cada curso en `tests.html`,
  pestañas HTML/CSS, asistente por curso, curso guardado en la cuenta): **pequeño–medio**.
- **Contenido**: es lo que más cuesta. Python tiene 39 lecciones y 165 actividades. Un curso
  equivalente por lenguaje son **~25–40 lecciones**; HTML y CSS son más cortos, Java el más largo.
- Orden recomendado: **HTML → CSS → JavaScript** (motores sólidos, funcionan offline y se
  complementan), y **Java al final**, después de decidir si aceptamos depender de CheerpJ.

## 6. Alternativas para Java (si CheerpJ no convence)

- **Servidor propio que compile y ejecute:** el hosting compartido de Dinahosting no tiene Java ni
  permite ejecutar código ajeno con seguridad. Haría falta un VPS con aislamiento (Docker): más coste
  y mantenimiento.
- **Servicios externos (Judge0, JDoodle…):** de pago o con cuotas, y el código sale a terceros.
- **TeaVM / otros compiladores a WebAssembly:** no compilan código nuevo en el navegador de forma práctica.

CheerpJ + ECJ es, hoy, la única opción que mantiene el modelo de LunaPy (todo en el navegador, sin servidor).

## 7. Cómo probarlo en local

```
python serve.py
```

Abre `http://localhost:5173/?curso=js` (o `html`, `css`, `java`, `python`), o cambia de curso con
el selector de la barra lateral. Java necesita conexión a internet la primera vez.
