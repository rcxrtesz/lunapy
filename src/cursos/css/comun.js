// Utilidades del curso de CSS: páginas HTML de ejemplo y actividades que las usan.
//
// En este curso la alumna escribe SOLO el CSS (estilos.css); la página HTML a la que se
// aplica va aparte, en solo lectura (campo `pagina`). El validador recibe la misma página
// en spec.pagina.

/** Documento HTML completo con el cuerpo dado. */
export const doc = (cuerpo, titulo = 'Práctica de CSS') => `<!DOCTYPE html>\n<html lang="es">\n<head>\n  <meta charset="utf-8">\n  <title>${titulo}</title>\n</head>\n<body>\n${cuerpo.split('\n').map((l) => `  ${l}`).join('\n')}\n</body>\n</html>`;

/** Actividad con página: copia `pagina` dentro de su spec para que el validador la use. */
export function conPagina(actividad) {
  if (actividad.spec) actividad.spec = { ...actividad.spec, pagina: actividad.pagina };
  return actividad;
}

/** Igual para un diccionario de actividades. */
export const conPaginas = (acts) => Object.fromEntries(Object.entries(acts).map(([k, a]) => [k, conPagina(a)]));
