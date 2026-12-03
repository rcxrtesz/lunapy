# Backlog

Tareas acordadas que se harán más adelante (no están en curso).

## ✅ Renombrar la app a «Moonix» y llevarla a su propio subdominio (terminado el 28/11/2026)
*Añadida el 28/11/2026.*

La app ya no es solo de Python, así que pasa a llamarse **Moonix**, con el lema **«Aprende a programar pensando»**.

1. ~~Cambiar el nombre y el lema en la interfaz, el manifiesto de la PWA, los correos de la API y los textos.~~ **Hecho el 28/11/2026** (rama `prototipo-cursos`). Se mantienen a propósito los nombres internos `lunapy.*` del almacenamiento y las cabeceras `X-LunaPy-*` de la API, para no perder el progreso guardado ni romper la sincronización. La web `sitio-lunadev/` sigue enlazando a «LunaPy» en `/lunapy/`: se cambiará con la redirección.
2. ~~Crear el subdominio.~~ **Hecho el 28/11/2026**: `moonix.lunadev.es`, apuntando a la misma carpeta que la app actual (`www/lunapy`). Misma app, misma base de datos y mismas cuentas, sin duplicar archivos.
3. ~~Certificado SSL.~~ **Hecho el 28/11/2026** (Let's Encrypt) para `moonix.lunadev.es` y también para `lunapy.lunadev.es`, que no lo tenía. Las dos funcionan por https.
4. ~~Desplegar en el subdominio.~~ No hace falta: el subdominio sirve la carpeta `www/lunapy`. Ventaja añadida: los subdominios **no pasan por el Varnish** de Dinahosting, que en `lunadev.es/lunapy` guarda los archivos unos minutos y retrasa las actualizaciones de la app.
5. ~~Redirección.~~ **Hecha el 28/11/2026, desde la propia app** (`src/lib/mudanza.js`): en `lunapy.lunadev.es` y `lunadev.es/lunapy`, la app empaqueta el progreso de ese navegador y salta a `moonix.lunadev.es`, que lo fusiona. Comprobado en producción con un progreso real (472 XP). No es una 301 del servidor a propósito: las invitadas perderían su progreso, la app instalada no podría actualizarse y la API dejaría de sincronizar. `?sinmudanza` abre la dirección antigua sin saltar.
   - ~~`url_app` en `api/config.php` del servidor~~ → `https://moonix.lunadev.es/` (**hecho el 28/11/2026**; copia del anterior en `~/copias-config/config.php.antes-moonix`). Los enlaces de los correos ya apuntan a la dirección nueva.
6. Comprobar después que la app instalada se actualiza bien y que la sesión y la sincronización siguen funcionando.

> Publicar o tocar el hosting solo con confirmación expresa.

## SEO de Moonix: lo que queda
*Añadida el 02/12/2026.*

Ya está hecho y publicado (02/12/2026): la landing en `/` y `/en/` (la app pasa a `/app/`), una página por curso y por lección (`/curso-python/…`, 168 páginas), `robots.txt`, `sitemap.xml` con 170 direcciones, Open Graph y datos estructurados. Todo se regenera con `python tools/landing.py`.

Queda, por orden:

1. **Google Search Console** (y Bing Webmaster Tools): verificar la propiedad con la cuenta de Google de la usuaria y enviar el sitemap. Siguiente paso acordado.
2. **Páginas legales**: aviso legal y política de privacidad (las exige la LSSI en España). Hacen falta los datos del titular: nombre, NIF y correo de contacto.
3. **Analítica sin cookies** (sin banner de consentimiento): por ejemplo Matomo en el propio hosting (PHP + MySQL) o Plausible (de pago).
4. **Dominio**: decidir si Moonix sigue en `moonix.lunadev.es` o pasa a un dominio propio. Si se cambia, cuanto antes, antes de ganar posiciones.
5. **Enlazar Moonix desde `lunadev.es`**: la portada «en construcción» lleva `noindex` y no enlaza a Moonix.
6. **Traducir al inglés** los cursos de HTML, CSS y JavaScript: así tendrían también páginas en `/en/`.

## Curso de Java
*Añadida el 28/11/2026.*

Se implementará con **CheerpJ**: la app es de uso no comercial. Debe avisar de que Java necesita conexión a internet (el aviso ya está hecho). El prototipo y sus limitaciones están en `ESTUDIO_CURSOS.md`. Va después de HTML, CSS y JavaScript.

## Curso de SQL (publicado el 03/12/2026)
*Añadida el 30/11/2026. Empezado el 02/12/2026.*

Decidido: motor **sql.js** (SQLite 3.54 en el navegador, sin red), bases de ejemplo variadas (tienda, biblioteca y club de motos de Lunakiri) y dos partes, como CSS con su Ampliación:

- **Consultas** (el curso): todo lo de W3Schools para consultar y algo más. 1 Bases de datos y SELECT ✅ · 2 Filtrar con WHERE ✅ · 3 Ordenar y limitar ✅ · 4 Funciones (texto, números, fechas, CASE y NULL) ✅ · 5 Agrupar y resumir ✅ · 6 Unir tablas (JOIN) ✅ · 7 Subconsultas, WITH y conjuntos ✅ · 8 Funciones de ventana y proyecto final ✅.
- **Más allá de las consultas** (Ampliación): A1 modificar datos (INSERT, UPDATE, DELETE, transacciones) ✅ · A2 crear tablas (tipos, restricciones, claves) ✅ · A3 diseñar una base de datos (relaciones, normalización, vistas, índices, inyección SQL) ✅.

Hecho (03/12/2026): motor, interfaz (tablas, esquema, laboratorio con selector de base), los 8 módulos y la Ampliación completa, con una cuarta base («Hoja de cálculo del club») para normalizar.  Paso a paso del orden lógico de una consulta (WITH → FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT, más UNION y los cambios de INSERT/UPDATE/DELETE/CREATE) hecho el 03/12/2026, solo en español. **Publicado el 03/12/2026** (7d959ee): en el selector de cursos, en la landing y con sus 35 páginas de lecciones en /curso-sql/. Pendiente: traducción al inglés (en otra fase).

**Adaptado a MariaDB (03/12/2026, sin publicar):** la usuaria usa MariaDB, así que el curso se escribe en MariaDB. Sigue funcionando sin conexión sobre sql.js gracias a la capa `src/engine/sql-mariadb.js`, que traduce la sintaxis (CONCAT, DIV, DATE_ADD … INTERVAL, DATE_FORMAT, IF, GROUP_CONCAT … SEPARATOR, AUTO_INCREMENT, tipos estrictos, SHOW/DESCRIBE, ALTER … MODIFY/CHANGE/FIRST/AFTER, EXPLAIN…) y convierte los errores en los mensajes de MariaDB. Lo que solo es de SQLite (`||` para unir, GLOB, INSERT OR …, PRAGMA, FULL JOIN…) da error con su explicación. Límites conocidos: CAST(59.9 AS SIGNED) da 59 (no se enseña), DECIMAL se ve sin ceros finales, COMMIT sin transacción da error, «Duplicate entry» sin el valor. Más adelante: adaptaciones o una Ampliación para SQLite, PostgreSQL… Pendiente: publicarlo (confirmar antes).

## ✅ Curso de JavaScript (terminado y publicado el 30/11/2026)
*Añadida el 28/11/2026.*

Temario completo siguiendo «Dynamic scripting with JavaScript» de MDN, completado con javascript.info y The Odin Project: 8 módulos, 25 lecciones, 7 retos y un proyecto final (`src/cursos/js/`). Primeros pasos → textos y tipos → decisiones y bucles → funciones → arrays → objetos y JSON → DOM y eventos → asincronía, fetch, errores y proyecto (lista de tareas).

- Motor: el worker espera a temporizadores y promesas; `fetch` usa una API de práctica sin red (`https://api.moonix.test`, en `src/engine/js-pagina.js`).
- Módulos 7 y 8: el programa se ejecuta **dentro de una página** (iframe con `allow-scripts`, sin `allow-same-origin`), con consola en vivo; las actividades se comprueban simulando clics, escritura y envíos de formularios. Los bucles llevan un contador para que uno infinito no congele la app.
- Pruebas: `tests-cursos.html` (todas pasan).
- Publicado en moonix.lunadev.es el 30/11/2026.

## Revisar cuántas personas pueden usar Moonix a la vez
*Añadida el 02/12/2026.*

Comprobar hasta cuántos usuarios simultáneos aguanta Moonix sin problemas, antes de darle más difusión.

- **Lo que apenas carga el servidor:** el código de los ejercicios se ejecuta en el navegador de cada persona (Pyodide, el motor web), y la landing, las páginas de los cursos y la app son archivos estáticos que el service worker guarda en el dispositivo.
- **Lo que sí depende del hosting:** la API en PHP + MySQL (inicio de sesión, sincronización del progreso, comunidad y ranking) y el asistente Lunakiri, que llama a la API de Anthropic.
- **Qué mirar:**
  - Límites del plan Hosting Avanzado de Dinahosting: procesos PHP simultáneos, conexiones a MySQL, CPU y memoria (panel → Utilización de recursos).
  - Cada cuánto sincroniza la app y cuántas peticiones hace por persona y minuto.
  - Asistente: límite de peticiones de la API de Anthropic, `asistente_max_diario` en `api/config.php` y el gasto por día.
  - Primera visita: tamaño de lo que se descarga (Pyodide pesa bastante) y el ancho de banda del plan.
- **Cómo probarlo:** una prueba de carga contra una copia de la API (no contra la de producción), por ejemplo con `k6` o `ab`, subiendo poco a poco el número de usuarios simulados y anotando cuándo empiezan los errores o la lentitud.
- **Resultado esperado:** un número aproximado de usuarios a la vez, el primer cuello de botella y qué haría falta si se queda corto (subir de plan, espaciar la sincronización, caché en la API…).
