// Utilidades del curso de JavaScript para los módulos con página (DOM).
//
// La página HTML va aparte, en solo lectura (campo `pagina`), y el programa de la alumna se
// ejecuta dentro de ella (engine/js-pagina.js). El validador recibe la misma página en
// spec.pagina.

const ESTILO = 'body { font-family: system-ui, sans-serif; margin: 16px; color: #1f2937; }\n    button { font: inherit; padding: 4px 12px; cursor: pointer; }\n    .destacado, .activa { outline: 3px solid #a855f7; }\n    .error, .suspenso { color: #dc2626; }\n    .oscuro { background: #1f1235; color: #f5f3ff; }\n    .hecha { text-decoration: line-through; color: #6b7280; }';

/** Documento HTML completo con el cuerpo dado (y un estilo sencillo para que se vea bien). */
export const doc = (cuerpo, titulo = 'Práctica de JavaScript', estilo = '') => `<!DOCTYPE html>\n<html lang="es">\n<head>\n  <meta charset="utf-8">\n  <title>${titulo}</title>\n  <style>\n    ${ESTILO}${estilo ? `\n    ${estilo}` : ''}\n  </style>\n</head>\n<body>\n${cuerpo.split('\n').map((l) => `  ${l}`).join('\n')}\n</body>\n</html>`;

/** Actividades con página: copia `pagina` dentro de su spec para que el validador la use. */
export const conPaginas = (acts) => Object.fromEntries(Object.entries(acts).map(([k, a]) => [k, a.pagina && a.spec ? { ...a, spec: { ...a.spec, pagina: a.pagina } } : a]));
