// Comunidad: buscar personas, a quién sigues, quién te sigue, el ranking semanal y el perfil de otras personas.
import { html, useEffect, useRef, useState } from '../lib/ui.js';
import { Icon } from '../lib/icons.js';
import { Modal, toast } from '../components/common.js';
import { Persona, copiarEnlace } from '../components/comunidad.js';
import { useSync } from '../lib/sync.js';
import {
  buscarPerfiles, verPerfil, ejerciciosDe, listar, seguir, dejarDeSeguir, quitarSeguidor, bloquear, desbloquear,
} from '../lib/social.js';
import { datosCursos } from '../state/progreso-cursos.js';
import { rachaVigente, xpSemanaVigente } from '../state/resumen.js';
import { ACHIEVEMENTS } from '../state/gamification.js';
import { imagenAvatar } from '../state/avatares.js';
import { t, EN, LOCALE } from '../lib/i18n.js';

const NOMBRES_CURSO = { python: 'Python', html: 'HTML', css: 'CSS', js: 'JavaScript', java: 'Java' };
const PESTANAS = [
  ['ranking', t('Ranking semanal', 'Weekly ranking')],
  ['siguiendo', t('Siguiendo', 'Following')],
  ['seguidores', t('Seguidores', 'Followers')],
];

/** Aviso cuando aún no se puede usar la comunidad (sin sesión o sin @usuario). */
function SinAcceso({ sinPerfil }) {
  return html`<div class="card"><div class="empty">
    <div class="icon-wrap"><${Icon} name="users" size=${26} /></div>
    <p>${sinPerfil
      ? t('Elige un nombre de usuario en tu Perfil para encontrar y seguir a otras personas.', 'Choose a username in your Profile to find and follow other people.')
      : t('Inicia sesión en tu cuenta para ver perfiles y seguir a otras personas.', 'Sign in to your account to see profiles and follow other people.')}</p>
    <a class="btn primary" href="#/perfil"><${Icon} name="user" size=${15} /> ${t('Ir al Perfil', 'Go to Profile')}</a>
  </div></div>`;
}

const Vacio = ({ icon, children }) => html`<div class="empty"><div class="icon-wrap"><${Icon} name=${icon} size=${24} /></div><p class="small">${children}</p></div>`;

function Buscador() {
  const [q, setQ] = useState('');
  const [res, setRes] = useState(null);
  const ultima = useRef('');
  useEffect(() => {
    const texto = q.trim();
    ultima.current = texto;
    if (texto.replace(/^@/, '').length < 2) { setRes(null); return undefined; }
    const tm = setTimeout(async () => {
      const r = await buscarPerfiles(texto);
      if (ultima.current === texto) setRes(r.ok ? r.datos.resultados : []);
    }, 300);
    return () => clearTimeout(tm);
  }, [q]);
  return html`<div class="card">
    <label class="buscador">
      <${Icon} name="search" size=${18} />
      <input class="input" type="search" value=${q} onInput=${(e) => setQ(e.target.value)} placeholder=${t('Busca por @usuario o nombre', 'Search by @username or name')}
        aria-label=${t('Buscar personas', 'Search people')} autocomplete="off" autocapitalize="none" spellcheck="false" />
    </label>
    ${res && (res.length
      ? html`<div class="personas" style="margin-top:10px">${res.map((p) => html`<${Persona} p=${p} key=${p.usuario} />`)}</div>`
      : html`<p class="small muted" style="margin:12px 4px 0">${t('Nadie con ese nombre (o su perfil es privado).', 'Nobody with that name (or their profile is private).')}</p>`)}
  </div>`;
}

function Ranking({ datos }) {
  const filas = datos.lista.map((p) => ({ ...p, xpSemana: xpSemanaVigente(p.resumen) })).sort((a, b) => b.xpSemana - a.xpSemana);
  const medalla = ['🥇', '🥈', '🥉'];
  return html`<div class="small" style="font-weight:700;margin:0 0 4px">${t('Esta semana', 'This week')}</div>
    ${filas.length <= 1
      ? html`<${Vacio} icon="trophy">${t('Sigue a otras personas para competir con ellas: el ranking se reinicia cada lunes.', 'Follow other people to compete with them: the ranking resets every Monday.')}</${Vacio}>`
      : html`<p class="tiny muted" style="margin:0 0 10px">${t('XP ganada desde el lunes por ti y las personas que sigues.', 'XP earned since Monday by you and the people you follow.')}</p>
        <div class="personas">${filas.map((p, i) => html`<${Persona} p=${p} posicion=${i + 1} key=${p.usuario}
          extra=${html`<span class="tag xp"><${Icon} name="zap" size=${12} /> ${p.xpSemana} XP</span>`} />`)}</div>`}
    <div class="divider" />
    <div class="small" style="font-weight:700;margin:0 0 4px"><${Icon} name="trophy" size=${14} /> ${t('Top 5 de siempre', 'All-time top 5')}</div>
    <p class="tiny muted" style="margin:0 0 10px">${t('Las 5 personas con más XP de toda la comunidad (solo perfiles públicos).', 'The 5 people with the most XP in the whole community (public profiles only).')}</p>
    ${(datos.top || []).length
      ? html`<div class="personas">${datos.top.map((p, i) => html`<${Persona} p=${p} posicion=${medalla[i] || i + 1} key=${p.usuario}
          extra=${html`<span class="tag xp"><${Icon} name="zap" size=${12} /> ${p.resumen.xp} XP</span>`} />`)}</div>`
      : html`<p class="small muted">${t('Aún no hay perfiles públicos.', 'There are no public profiles yet.')}</p>`}`;
}

export function ComunidadView({ pestana }) {
  const sync = useSync();
  const actual = PESTANAS.some(([id]) => id === pestana) ? pestana : 'ranking';
  const [datos, setDatos] = useState({});
  const [sinPerfil, setSinPerfil] = useState(false);
  const [bloqueadas, setBloqueadas] = useState(null);
  const conectada = sync.status !== 'off';

  const cargar = async (tipo) => {
    const r = await listar(tipo);
    if (r.status === 403 && r.datos.sin_perfil) setSinPerfil(true);
    // El ranking trae dos listas (semana y top 5); las demás pestañas, una.
    setDatos((d) => ({ ...d, [tipo]: r.ok ? (tipo === 'ranking' ? r.datos : r.datos.lista) : { error: r.error } }));
  };
  useEffect(() => { if (conectada) cargar(actual); }, [actual, conectada]);

  if (!conectada || sinPerfil) {
    return html`<div><div class="page-head"><div class="eyebrow">${t('Comunidad', 'Community')}</div><h1>${t('Aprende en compañía', 'Learn together')}</h1></div>
      <${SinAcceso} sinPerfil=${sinPerfil} /></div>`;
  }

  const lista = datos[actual];
  const quitar = async (fn, usuario, tipo) => { const r = await fn(usuario); if (!r.ok) toast({ icon: 'alert', title: r.error }); cargar(tipo); };
  let contenido;
  if (!lista) contenido = html`<p class="small muted">${t('Cargando…', 'Loading…')}</p>`;
  else if (lista.error) contenido = html`<p class="small" style="color:var(--err)" role="alert">${lista.error}</p>`;
  else if (actual === 'ranking') contenido = html`<${Ranking} datos=${lista} />`;
  else if (!lista.length) {
    contenido = actual === 'siguiendo'
      ? html`<${Vacio} icon="search">${t('Aún no sigues a nadie. Busca a alguien por su @usuario.', "You don't follow anyone yet. Search for someone by their @username.")}</${Vacio}>`
      : html`<${Vacio} icon="users">${t('Aún no te sigue nadie. Comparte tu enlace desde el Perfil.', 'Nobody follows you yet. Share your link from your Profile.')}</${Vacio}>`;
  } else {
    contenido = html`<div class="personas">${lista.map((p) => html`<${Persona} p=${p} key=${p.usuario}>
      ${actual === 'siguiendo'
        ? html`<button class="btn sm" onClick=${() => quitar(dejarDeSeguir, p.usuario, 'siguiendo')}>${t('Dejar de seguir', 'Unfollow')}</button>`
        : html`<button class="btn sm" title=${t('Deja de seguirte (no se le avisa)', 'Stops following you (they are not notified)')} onClick=${() => quitar(quitarSeguidor, p.usuario, 'seguidores')}>${t('Quitar', 'Remove')}</button>`}
    </${Persona}>`)}</div>`;
  }

  return html`<div>
    <div class="page-head"><div class="eyebrow">${t('Comunidad', 'Community')}</div><h1>${t('Aprende en compañía', 'Learn together')}</h1></div>
    <${Buscador} />
    <div class="card" style="margin-top:16px">
      <div class="seg pestanas" role="tablist">${PESTANAS.map(([id, label]) => html`<button role="tab" aria-selected=${id === actual} class=${id === actual ? 'on' : ''}
        onClick=${() => { location.hash = `#/comunidad/${id}`; }}>${label}</button>`)}</div>
      <div style="margin-top:14px">${contenido}</div>
    </div>
    <details class="card" style="margin-top:16px" onToggle=${(e) => { if (e.target.open && !bloqueadas) listar('bloqueadas').then((r) => setBloqueadas(r.ok ? r.datos.lista : [])); }}>
      <summary class="small" style="font-weight:700;cursor:pointer">${t('Personas bloqueadas', 'Blocked people')}</summary>
      ${bloqueadas && (bloqueadas.length
        ? html`<div class="personas" style="margin-top:10px">${bloqueadas.map((p) => html`<div class="persona" key=${p.usuario}><span class="persona-texto"><b>@${p.usuario}</b></span>
            <button class="btn sm" onClick=${async () => { await desbloquear(p.usuario); setBloqueadas(bloqueadas.filter((x) => x.usuario !== p.usuario)); }}>${t('Desbloquear', 'Unblock')}</button></div>`)}</div>`
        : html`<p class="small muted" style="margin:10px 0 0">${t('No has bloqueado a nadie.', "You haven't blocked anyone.")}</p>`)}
    </details>
  </div>`;
}

const fmtFecha = (ms) => (ms ? new Date(ms).toLocaleDateString(LOCALE, { day: 'numeric', month: 'short', year: 'numeric' }) : '');

/** Ejercicios de código que ha superado la persona, con su solución (el código que escribió). */
function EjerciciosResueltos({ usuario, yo }) {
  const [lista, setLista] = useState(null);
  const [error, setError] = useState(null);
  useEffect(() => {
    let vivo = true;
    Promise.all([ejerciciosDe(usuario), datosCursos()]).then(([r, cursos]) => {
      if (!vivo) return;
      if (!r.ok) { setError(r.error); return; }
      // Título y curso de cada ejercicio, con el contenido de los cursos (el servidor solo da el id).
      const defs = {};
      cursos.forEach((d) => Object.entries(d.actividades).forEach(([id, a]) => { defs[id] = { a, curso: d }; }));
      setLista(r.datos.ejercicios.filter((e) => defs[e.id]).map((e) => ({ ...e, ...defs[e.id] })));
    }).catch(() => vivo && setError(t('No se han podido cargar los ejercicios.', "The exercises couldn't be loaded.")));
    return () => { vivo = false; };
  }, [usuario]);

  return html`<div class="card span-12">
    <div class="card-title"><${Icon} name="code" /> ${t('Ejercicios resueltos', 'Solved exercises')} ${lista && html`<span class="muted small">${lista.length}</span>`}</div>
    ${error ? html`<p class="small" style="color:var(--err)">${error}</p>`
      : !lista ? html`<p class="small muted">${t('Cargando…', 'Loading…')}</p>`
      : !lista.length ? html`<p class="small muted">${yo ? t('Aún no has resuelto ningún ejercicio de código.', "You haven't solved any coding exercise yet.") : t('Aún no ha resuelto ningún ejercicio de código.', "Hasn't solved any coding exercise yet.")}</p>`
      : html`<div class="ejercicios">${lista.map((e) => html`<details class="ejercicio" key=${e.id}>
          <summary>
            <span class="curso-chip" style=${{ background: e.curso.color }}>${e.curso.corto}</span>
            <span class="ejercicio-titulo">${e.a.title || e.id}</span>
            ${e.a_la_primera && html`<span class="tag ok">${t('A la primera', 'First time')}</span>`}
            <span class="tiny muted">${fmtFecha(e.en)}</span>
          </summary>
          <pre class="ejercicio-codigo"><code>${e.codigo}</code></pre>
        </details>`)}</div>
        <p class="tiny muted" style="margin:10px 0 0">${t('El código es la última versión que guardó en cada ejercicio.', 'The code is the last version saved in each exercise.')}</p>`}
  </div>`;
}

/** Perfil de otra persona (o el tuyo, tal como lo ven los demás). */
export function PerfilAjenoView({ usuario }) {
  const sync = useSync();
  const [p, setP] = useState(null);
  const [confirmar, setConfirmar] = useState(false);
  const [ocupado, setOcupado] = useState(false);
  const conectada = sync.status !== 'off';

  const cargar = async () => { const r = await verPerfil(usuario); setP(r.ok ? r.datos : { error: r.error, sinPerfil: r.status === 403 && r.datos.sin_perfil }); };
  useEffect(() => { if (conectada) cargar(); }, [usuario, conectada]);

  if (!conectada) return html`<${SinAcceso} />`;
  if (!p) return html`<p class="muted">${t('Cargando…', 'Loading…')}</p>`;
  if (p.sinPerfil) return html`<${SinAcceso} sinPerfil />`;
  if (p.error) {
    return html`<div class="card"><div class="empty"><div class="icon-wrap"><${Icon} name="lock" size=${26} /></div>
      <p>${p.error}</p><a class="btn" href="#/comunidad"><${Icon} name="arrowLeft" size=${15} /> ${t('Volver a la comunidad', 'Back to the community')}</a></div></div>`;
  }

  const r = p.resumen;
  const racha = rachaVigente(r);
  const logros = ACHIEVEMENTS.filter((a) => r.logros.includes(a.id));
  const desde = r.desde ? new Date(r.desde).toLocaleDateString(LOCALE, { month: 'long', year: 'numeric' }) : null;
  const accion = async (fn, ok) => {
    setOcupado(true);
    const res = await fn(p.usuario);
    setOcupado(false);
    if (!res.ok) { toast({ icon: 'alert', title: res.error }); return; }
    if (ok) ok(); // al bloquear se sale del perfil: no hace falta recargarlo
    else cargar();
  };

  return html`<div>
    <div class="page-head"><div class="eyebrow"><a href="#/comunidad">${t('Comunidad', 'Community')}</a></div>
      <h1>${r.nombre || `@${p.usuario}`}</h1></div>
    ${p.yo && html`<div class="card flat small" style="margin-bottom:16px"><${Icon} name="eye" size=${15} /> ${t('Así ven tu perfil las demás personas.', 'This is how other people see your profile.')} <a href="#/perfil">${t('Editar en el Perfil', 'Edit in your Profile')}</a></div>`}
    <div class="dash-grid" style="margin-top:0">
      <div class="card span-12 profile-hero">
        <div class="avatar"><img src=${imagenAvatar(r.avatar)} alt="" width="84" height="84" /></div>
        <div style="flex:1;min-width:0">
          <h2 style="margin:0">${r.nombre || `@${p.usuario}`}</h2>
          <div class="small muted">@${p.usuario}${desde ? ` · ${t(`aprendiendo desde ${desde}`, `learning since ${desde}`)}` : ''}</div>
          ${r.bio && html`<p class="profile-bio">${r.bio}</p>`}
          <div class="row wrap" style="margin-top:10px;gap:6px">
            ${p.me_sigue && html`<span class="tag accent">${t('Te sigue', 'Follows you')}</span>`}
            <span class="tag accent"><${Icon} name="star" size=${12} /> ${t('Nivel', 'Level')} ${r.nivel}</span>
            <span class="tag xp"><${Icon} name="zap" size=${12} /> ${r.xp} XP</span>
            <span class="tag"><${Icon} name="flame" size=${12} /> ${EN ? `${racha}-day streak` : `${racha} ${racha === 1 ? 'día' : 'días'} de racha`}</span>
            <span class="tag"><${Icon} name="trophy" size=${12} /> ${logros.length}/${ACHIEVEMENTS.length} ${t('logros', 'achievements')}</span>
          </div>
          <div class="tiny muted" style="margin-top:8px">${p.seguidores} ${p.seguidores === 1 ? t('seguidor', 'follower') : t('seguidores', 'followers')} · ${p.siguiendo} ${t('siguiendo', 'following')}</div>
        </div>
        ${!p.yo && html`<div class="row wrap" style="gap:8px">
          ${p.la_sigo
            ? html`<button class="btn" disabled=${ocupado} onClick=${() => accion(dejarDeSeguir)}><${Icon} name="check" size=${15} /> ${t('Siguiendo', 'Following')}</button>`
            : html`<button class="btn primary" disabled=${ocupado} onClick=${() => accion(seguir)}><${Icon} name="plus" size=${15} /> ${p.me_sigue ? t('Seguir también', 'Follow back') : t('Seguir', 'Follow')}</button>`}
          <button class="btn" onClick=${() => copiarEnlace(p.usuario)} aria-label=${t('Copiar enlace', 'Copy link')} title=${t('Copiar enlace', 'Copy link')}><${Icon} name="link" size=${15} /></button>
          <button class="btn" style="color:var(--err)" onClick=${() => setConfirmar(true)}>${t('Bloquear', 'Block')}</button>
        </div>`}
      </div>

      <div class="card span-6">
        <div class="card-title"><${Icon} name="book" /> ${t('Cursos', 'Courses')}</div>
        ${r.cursos.length
          ? html`<div class="personas">${r.cursos.map((c) => html`<div class="persona" key=${c.id}><span class="persona-texto"><b>${NOMBRES_CURSO[c.id] || c.id}</b></span>
              <span class="tag">${c.lecciones} ${c.lecciones === 1 ? t('lección completada', 'lesson completed') : t('lecciones completadas', 'lessons completed')}</span></div>`)}</div>`
          : html`<p class="small muted">${t('Todavía no ha empezado ningún curso.', "Hasn't started any course yet.")}</p>`}
      </div>

      <div class="card span-6">
        <div class="card-title"><${Icon} name="trophy" /> ${t('Logros', 'Achievements')} <span class="muted small">${logros.length}/${ACHIEVEMENTS.length}</span></div>
        ${logros.length
          ? html`<div class="ach-grid">${logros.map((a) => html`<div class="ach on" key=${a.id}><div class="ach-icon"><${Icon} name=${a.icon} size=${22} /></div>
              <div class="ach-name">${a.name}</div><div class="ach-desc">${a.desc}</div></div>`)}</div>`
          : html`<p class="small muted">${t('Aún no tiene logros.', 'No achievements yet.')}</p>`}
      </div>
      <${EjerciciosResueltos} usuario=${p.usuario} yo=${p.yo} />
    </div>

    ${confirmar && html`<${Modal} onClose=${() => setConfirmar(false)} label=${t('Bloquear', 'Block')}>
      <h2>${t(`¿Bloquear a @${p.usuario}?`, `Block @${p.usuario}?`)}</h2>
      <p class="muted">${t('Dejaréis de seguiros y ninguna de las dos cuentas podrá ver ni encontrar el perfil de la otra. No se le avisa. Puedes desbloquear cuando quieras desde la Comunidad.', "You'll stop following each other and neither of you will be able to see or find the other's profile. They aren't notified. You can unblock them any time from the Community.")}</p>
      <div class="row" style="justify-content:flex-end;margin-top:16px">
        <button class="btn" onClick=${() => setConfirmar(false)}>${t('Cancelar', 'Cancel')}</button>
        <button class="btn primary" style="background:var(--err);border-color:var(--err)" onClick=${() => accion(bloquear, () => {
          setConfirmar(false);
          toast({ icon: 'check', title: t(`Has bloqueado a @${p.usuario}`, `You blocked @${p.usuario}`) });
          location.hash = '#/comunidad';
        })}>${t('Sí, bloquear', 'Yes, block')}</button>
      </div>
    </${Modal}>`}
  </div>`;
}
