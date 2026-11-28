// Resumen público del progreso para la comunidad (lo que ven las personas que visitan tu perfil).
// Se calcula aquí y se envía con cada subida del progreso; nunca incluye el correo, el cumpleaños
// ni el género. Quien lo visita interpreta la racha y la XP semanal con su propia fecha.
import { levelInfo, streak, dayKey, addDays } from './store.js';

const CURSOS_PREFIJO = ['html', 'css', 'js', 'java']; // las lecciones de Python no llevan prefijo

/** Curso al que pertenece una lección por su identificador («css-caja» → css). */
export function cursoDeLeccion(id) {
  const p = String(id).split('-')[0];
  return CURSOS_PREFIJO.includes(p) ? p : 'python';
}

/** Lunes de la semana del día dado ('AAAA-MM-DD'). */
export function lunesDe(key) {
  const [y, m, d] = key.split('-').map(Number);
  return addDays(key, -((new Date(y, m - 1, d).getDay() + 6) % 7));
}

export function resumenPublico(s) {
  const hoy = dayKey(0, s.dayOffset);
  const lunes = lunesDe(hoy);
  let xpSemana = 0;
  for (let k = lunes; k <= hoy; k = addDays(k, 1)) xpSemana += s.daily[k]?.xp || 0;
  const st = streak(s);
  const cursos = {};
  Object.entries(s.lessons || {}).forEach(([id, l]) => {
    const c = cursoDeLeccion(id);
    cursos[c] = (cursos[c] || 0) + (l.completed ? 1 : 0);
  });
  const n = (v) => Math.max(0, Math.round(Number(v) || 0));
  return {
    nombre: s.profile.name || '',
    avatar: s.profile.avatar || null,
    bio: s.profile.bio || '',
    xp: n(s.xp),
    nivel: levelInfo(s.xp).level,
    racha: st.days,
    racha_dia: st.days ? (st.todayDone ? hoy : addDays(hoy, -1)) : null,
    logros: Object.keys(s.achievements || {}),
    cursos: Object.entries(cursos).map(([id, lecciones]) => ({ id, lecciones })),
    semana: lunes,
    xp_semana: n(xpSemana),
    desde: n(s.createdAt),
  };
}

/** Racha que se muestra: si su último día activo es anterior a ayer, ya se ha roto. */
export function rachaVigente(r) {
  return r && r.racha_dia && r.racha_dia >= dayKey(-1) ? r.racha : 0;
}

/** XP de esta semana (0 si el dato es de una semana anterior). */
export function xpSemanaVigente(r) {
  return r && r.semana === lunesDe(dayKey(0)) ? r.xp_semana : 0;
}
