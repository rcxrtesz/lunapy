// Reconstrucción aproximada de los conceptos perdidos a partir del progreso que sí se conserva.
// Se ejecuta UNA vez en la página de Moonix (mismo origen), con los módulos de la propia app:
// pegarlo en la consola del navegador con la app abierta y la sesión iniciada (la sincronización
// sube el resultado). Usado el 29/11/2026 tras el fallo que vaciaba la lista de conceptos (ee49731).
// - Actividades superadas: cada una cuenta como práctica de sus conceptos, en el orden y el día
//   en que se superaron (bien a la primera → sube de caja; con solución vista → caja 1).
// - Preguntas respondidas y pasos de teoría vistos: marcan los conceptos como vistos.
// - Solo añade conceptos que no existan; no toca los que ya hay.
// Antes guarda una copia del estado en localStorage['lunapy.copia-antes-reconstruir'].
(async () => {
  const st = await import('/src/state/store.js');
  const { datosCursos } = await import('/src/state/progreso-cursos.js');
  const s = st.getState();
  const cursos = await datosCursos();
  const pad = (n) => String(n).padStart(2, '0');
  const diaDe = (ms) => { const d = new Date(ms || Date.now()); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  const nuevos = {};
  const rec = (id) => (nuevos[id] ||= { seen: false, attempts: 0, good: 0, wrong: 0, box: 0, next: null, lastPromoted: null, history: [], errors: {} });

  // 1. Prácticas: actividades superadas, en orden cronológico.
  const eventos = [];
  for (const d of cursos) {
    for (const [id, def] of Object.entries(d.actividades)) {
      const a = s.activities[id];
      if (!a || !a.completed || !Array.isArray(def.concepts)) continue;
      const resultado = a.solutionViewed ? 'bad' : (a.firstTry && (a.hintsMax || 0) <= 1 ? 'good' : 'partial');
      eventos.push({ t: a.completedAt || 0, conceptos: def.concepts, resultado, fallos: a.fails || 0 });
    }
  }
  eventos.sort((x, y) => x.t - y.t);
  for (const e of eventos) {
    const dia = diaDe(e.t);
    for (const id of e.conceptos) {
      const c = rec(id);
      c.seen = true;
      c.attempts += 1;
      c.wrong += e.fallos;
      if (e.resultado === 'good') {
        if (c.lastPromoted !== dia || c.box < 2) { c.box = Math.min(5, c.box + 1); c.lastPromoted = dia; }
        c.good += 1;
      } else if (e.resultado === 'bad') c.box = 1;
      else c.box = Math.max(1, c.box);
      c.history = [...c.history, e.resultado === 'good' ? 1 : 0].slice(-10);
      c.next = st.addDays(dia, e.resultado === 'bad' ? 0 : st.INTERVALS[c.box]);
    }
  }

  // 2. Teoría: preguntas respondidas (con su concepto) y conceptos de los pasos vistos.
  const preguntas = {};
  const recorrer = (o, cb) => { if (Array.isArray(o)) o.forEach((x) => recorrer(x, cb)); else if (o && typeof o === 'object') { cb(o); Object.values(o).forEach((x) => recorrer(x, cb)); } };
  for (const d of cursos) {
    for (const [lid, l] of Object.entries(d.lecciones)) {
      recorrer(l, (o) => { if (o.type === 'check' && o.id && o.concept) preguntas[o.id] = o.concept; });
      const visto = s.lessons[lid];
      if (!visto) continue;
      const hasta = visto.completed ? l.steps.length : (visto.maxStep || 0);
      l.steps.slice(0, hasta).forEach((paso) => (paso.concepts || []).forEach((id) => { rec(id).seen = true; }));
    }
  }
  for (const [id, ch] of Object.entries(s.checks)) {
    const concepto = preguntas[id];
    if (!concepto) continue;
    const c = rec(concepto);
    c.seen = true;
    if (!ch.correct) c.wrong += 1;
  }

  // 3. Guardar: copia de seguridad y solo los conceptos que faltan.
  const añadir = Object.keys(nuevos).filter((id) => !s.concepts[id]);
  localStorage.setItem('lunapy.copia-antes-reconstruir', JSON.stringify(s));
  st.update((x) => { añadir.forEach((id) => { x.concepts[id] = nuevos[id]; }); });
  const estado = (id) => st.conceptStatus(st.getState().concepts[id]);
  const resumen = {};
  añadir.forEach((id) => { const k = estado(id); resumen[k] = (resumen[k] || 0) + 1; });
  return JSON.stringify({ actividades: eventos.length, preguntas: Object.keys(s.checks).length, conceptosAñadidos: añadir.length, porEstado: resumen });
})();
