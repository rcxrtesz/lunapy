// Exporta en JSON los módulos y lecciones de un curso, en un idioma, tal como los ve la app.
// Lo usa tools/paginas_cursos.py para generar las páginas públicas de cada lección.
//   node tools/exportar-curso.mjs <python|html|css|js> <es|en>
// La app decide curso e idioma UNA vez al cargar (localStorage): por eso un proceso por combinación.
const [curso = 'python', lang = 'es'] = process.argv.slice(2);
const almacen = new Map([['lunapy.v1', JSON.stringify({ lang })], ['lunapy.curso', curso]]);
const storage = { getItem: (k) => almacen.get(k) ?? null, setItem: (k, v) => almacen.set(k, String(v)), removeItem: (k) => almacen.delete(k) };
Object.assign(globalThis, {
  localStorage: storage, sessionStorage: storage, window: globalThis, addEventListener() {},
  location: { hash: '', href: 'http://x/', search: '', hostname: 'x', pathname: '/' },
  matchMedia: () => ({ matches: false, addEventListener() {} }),
  document: { documentElement: { dataset: {} }, addEventListener() {}, createElement: () => ({}) },
});
Object.defineProperty(globalThis, 'navigator', { value: { language: lang, languages: [lang] }, configurable: true });

const raiz = new URL('../src/', import.meta.url);
const { MODULES } = await import(new URL('content/curriculum.js', raiz));
const { LESSONS } = await import(new URL('content/lessons.js', raiz));

const limpiar = (b) => {
  const { type, text, code, title, caption, tone, items, summary, question, options, answer, explain, expectOutput } = b;
  return { type, text, code, title, caption, tone, items, summary, question, answer, explain, expectOutput,
    options: options && options.map((o) => ({ text: o.text, correct: !!o.correct })) };
};
const salida = {
  curso, lang,
  modules: MODULES.map((m) => ({ id: m.id, num: m.num, title: m.title, objectives: m.objectives || [],
    lessons: (m.lessons || []).filter((l) => l.id && LESSONS[l.id]).map((l) => l.id) })),
  lessons: Object.fromEntries(Object.values(LESSONS).map((L) => [L.id, {
    id: L.id, code: L.code, moduleId: L.moduleId, title: L.title, minutes: L.minutes, objectives: L.objectives || [], teaser: L.teaser || '',
    steps: (L.steps || []).filter((s) => !s.activity && s.blocks).map((s) => ({ id: s.id, title: s.title, blocks: s.blocks.map(limpiar) })),
  }])),
};
process.stdout.write(JSON.stringify(salida));
