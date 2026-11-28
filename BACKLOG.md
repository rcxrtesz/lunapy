# Backlog

Tareas acordadas que se harán más adelante (no están en curso).

## Renombrar la app a «Moonix» y llevarla a su propio subdominio
*Añadida el 28/11/2026.*

La app ya no es solo de Python, así que pasa a llamarse **Moonix**, con el lema **«Aprende a programar pensando»**.

1. ~~Cambiar el nombre y el lema en la interfaz, el manifiesto de la PWA, los correos de la API y los textos.~~ **Hecho el 28/11/2026** (rama `prototipo-cursos`). Se mantienen a propósito los nombres internos `lunapy.*` del almacenamiento y las cabeceras `X-LunaPy-*` de la API, para no perder el progreso guardado ni romper la sincronización. La web `sitio-lunadev/` sigue enlazando a «LunaPy» en `/lunapy/`: se cambiará con la redirección.
2. Crear el subdominio nuevo en Dinahosting (nombre por decidir; p. ej. `moonix.lunadev.es`).
3. Esperar a tener el **certificado SSL** del subdominio.
4. Desplegar la app en el subdominio nuevo (archivos + `api/config.php` + base de datos; conservar las cuentas y el progreso).
5. Redirigir la dirección actual al subdominio nuevo **con una redirección 301** para que sigan entrando quienes ya la usan. Confirmar antes cuál es la dirección actual: las notas del despliegue dicen `lunapy.lunadev.es`, y se ha mencionado `lunadev.es/lunapy`. Si se usan las dos, redirigir ambas.
6. Comprobar que la PWA instalada se actualiza bien (el service worker de la dirección antigua) y que la sesión y la sincronización siguen funcionando.

> Publicar o tocar el hosting solo con confirmación expresa.

## Curso de Java
*Añadida el 28/11/2026.*

Se implementará con **CheerpJ**: la app es de uso no comercial. Debe avisar de que Java necesita conexión a internet (el aviso ya está hecho). El prototipo y sus limitaciones están en `ESTUDIO_CURSOS.md`. Va después de HTML, CSS y JavaScript.

## Curso de JavaScript
*Añadida el 28/11/2026.*

Queda en pausa después de terminar HTML y CSS. Ya está hecho: el motor (Web Worker con límite de tiempo y errores explicados), el **paso a paso** (instrumentación con Acorn: líneas, memoria por funciones, bucles y consola) y la primera lección del prototipo (`src/cursos/js/`). Falta escribir el temario completo: consultar antes las fuentes (MDN «Dynamic scripting with JavaScript», javascript.info, The Odin Project) y ordenarlo de lo básico a lo complejo. Probarlo con `tests-cursos.html`.
