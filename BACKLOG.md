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

## Curso de Java
*Añadida el 28/11/2026.*

Se implementará con **CheerpJ**: la app es de uso no comercial. Debe avisar de que Java necesita conexión a internet (el aviso ya está hecho). El prototipo y sus limitaciones están en `ESTUDIO_CURSOS.md`. Va después de HTML, CSS y JavaScript.

## Curso de JavaScript
*Añadida el 28/11/2026.*

Queda en pausa después de terminar HTML y CSS. Ya está hecho: el motor (Web Worker con límite de tiempo y errores explicados), el **paso a paso** (instrumentación con Acorn: líneas, memoria por funciones, bucles y consola) y la primera lección del prototipo (`src/cursos/js/`). Falta escribir el temario completo: consultar antes las fuentes (MDN «Dynamic scripting with JavaScript», javascript.info, The Odin Project) y ordenarlo de lo básico a lo complejo. Probarlo con `tests-cursos.html`.
