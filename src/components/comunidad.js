// Piezas de la comunidad: la tarjeta «Perfil público» del Perfil y la fila de cada persona en las listas.
import { html, useEffect, useState } from '../lib/ui.js';
import { Icon } from '../lib/icons.js';
import { Modal, toast } from './common.js';
import { useSync } from '../lib/sync.js';
import { miPerfil, guardarPerfil, enlacePerfil, PATRON_USUARIO } from '../lib/social.js';
import { imagenAvatar } from '../state/avatares.js';
import { t } from '../lib/i18n.js';

/** Copia el enlace del perfil (o lo enseña, si el navegador no deja copiar). */
export async function copiarEnlace(usuario) {
  const url = enlacePerfil(usuario);
  try {
    await navigator.clipboard.writeText(url);
    toast({ icon: 'check', title: t('Enlace copiado', 'Link copied'), text: url, duration: 3000 });
  } catch {
    toast({ icon: 'link', title: t('Tu enlace', 'Your link'), text: url, duration: 8000 });
  }
}

/** Una persona en las listas: avatar, nombre, @usuario y nivel; enlaza a su perfil. */
export function Persona({ p, posicion, extra, children }) {
  const r = p.resumen;
  return html`<div class=${`persona ${p.yo ? 'yo' : ''}`}>
    ${posicion != null && html`<span class="persona-pos">${posicion}</span>`}
    <a class="persona-enlace" href=${`#/u/${p.usuario}`}>
      ${r ? html`<img src=${imagenAvatar(r.avatar)} alt="" width="40" height="40" />` : html`<span class="persona-sin"><${Icon} name="user" size=${18} /></span>`}
      <span class="persona-texto">
        <b>${(r && r.nombre) || `@${p.usuario}`}${p.yo ? ` (${t('tú', 'you')})` : ''}</b>
        <span class="tiny muted">@${p.usuario}${r ? ` · ${t('Nivel', 'Level')} ${r.nivel}` : ''}</span>
      </span>
    </a>
    ${extra}
    ${children}
  </div>`;
}

const EVENTO_PERFIL = 'moonix:perfil';
const POSPUESTO = 'lunapy.usuario-pospuesto'; // «Ahora no»: no se vuelve a preguntar hasta la próxima vez que se abra la app

/**
 * Ventana que aparece al abrir la app (o al iniciar sesión) a quien tiene cuenta pero aún no ha
 * elegido su @usuario. «Ahora no» la aparta hasta la próxima vez que se abra la app.
 */
export function ElegirUsuario({ visible }) {
  const sync = useSync();
  const [abierta, setAbierta] = useState(false);
  const [usuario, setUsuario] = useState('');
  const [publico, setPublico] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState(null);
  const conectada = sync.status !== 'off';

  useEffect(() => {
    let pospuesto = false;
    try { pospuesto = sessionStorage.getItem(POSPUESTO) === sync.email; } catch { /* sin almacenamiento */ }
    if (!conectada || pospuesto) { setAbierta(false); return; }
    miPerfil().then((r) => { if (r.ok && !r.datos.usuario) setAbierta(true); });
  }, [conectada, sync.email]);

  if (!abierta || !visible) return null;
  const limpio = usuario.trim().replace(/^@/, '').toLowerCase();
  const posponer = () => {
    try { sessionStorage.setItem(POSPUESTO, sync.email); } catch { /* sin almacenamiento */ }
    setAbierta(false);
  };
  const enviar = async (e) => {
    e.preventDefault();
    setGuardando(true);
    const r = await guardarPerfil({ usuario: limpio, publico });
    setGuardando(false);
    if (!r.ok) { setError(r.error); return; }
    setAbierta(false);
    window.dispatchEvent(new Event(EVENTO_PERFIL));
    toast({ icon: 'check', title: t(`¡Ya eres @${r.datos.usuario}!`, `You're now @${r.datos.usuario}!`), text: t('Puedes cambiarlo cuando quieras en tu Perfil.', 'You can change it any time in your Profile.'), duration: 4000 });
  };

  return html`<${Modal} onClose=${posponer} label=${t('Elige tu nombre de usuario', 'Choose your username')}>
    <h2>${t('Elige tu nombre de usuario', 'Choose your username')}</h2>
    <p class="muted">${t('Moonix ya tiene comunidad: con un @usuario otras personas pueden encontrarte, seguirte y competir contigo en el ranking semanal.', 'Moonix now has a community: with a @username other people can find you, follow you and compete with you in the weekly ranking.')}</p>
    <form onSubmit=${enviar}>
      <label class="small" style="font-weight:700" for="eu-usuario">${t('Nombre de usuario', 'Username')}</label>
      <span class="usuario-campo" style="display:flex;margin-top:6px"><span class="muted">@</span><input id="eu-usuario" class="input" value=${usuario} maxlength="21" autocomplete="off" autocapitalize="none" spellcheck="false" autofocus
        onInput=${(e) => { setUsuario(e.target.value); setError(null); }} placeholder=${t('tu_nombre', 'your_name')} /></span>
      <p class="tiny muted" style="margin:6px 0 12px">${t('De 3 a 20 caracteres: letras sin tildes, números o _.', '3 to 20 characters: letters, numbers or _.')}</p>
      <label class="interruptor">
        <input type="checkbox" checked=${publico} onChange=${(e) => setPublico(e.target.checked)} />
        <span class="interruptor-pista" aria-hidden="true" />
        <span><b>${t('Perfil público', 'Public profile')}</b>
          <span class="tiny muted" style="display:block">${publico
            ? t('Otras personas podrán encontrarte y ver tu avatar, nombre, nivel, racha, logros y los ejercicios que resuelvas (con tu código). Nunca tu correo.', 'Other people will be able to find you and see your avatar, name, level, streak, achievements and the exercises you solve (with your code). Never your email.')
            : t('Nadie podrá encontrarte hasta que lo actives (también desde el Perfil).', "Nobody can find you until you turn it on (also from your Profile).")}</span></span>
      </label>
      ${error && html`<p class="small" style="color:var(--err);margin:10px 0 0" role="alert">${error}</p>`}
      <div class="row" style="justify-content:flex-end;margin-top:16px">
        <button class="btn" type="button" onClick=${posponer}>${t('Ahora no', 'Not now')}</button>
        <button class="btn primary" type="submit" disabled=${!PATRON_USUARIO.test(limpio) || guardando}>${t('Guardar', 'Save')}</button>
      </div>
    </form>
  </${Modal}>`;
}

/** Tarjeta del Perfil: elegir el @usuario, hacer el perfil público y compartir el enlace. */
export function PerfilPublicoCard() {
  const sync = useSync();
  const [perfil, setPerfil] = useState(null);
  const [error, setError] = useState(null);
  const [editando, setEditando] = useState(false);
  const [usuario, setUsuario] = useState('');
  const [guardando, setGuardando] = useState(false);
  const conectada = sync.status !== 'off';

  useEffect(() => {
    if (!conectada) { setPerfil(null); return undefined; }
    const cargar = () => miPerfil().then((r) => { if (r.ok) { setPerfil(r.datos); setError(null); } else setError(r.error); });
    cargar();
    window.addEventListener(EVENTO_PERFIL, cargar); // el @usuario se eligió en la ventana emergente
    return () => window.removeEventListener(EVENTO_PERFIL, cargar);
  }, [conectada, sync.email]);

  const guardar = async (cambios) => {
    setGuardando(true);
    const r = await guardarPerfil(cambios);
    setGuardando(false);
    if (!r.ok) { toast({ icon: 'alert', title: t('No se ha podido guardar', "Couldn't save"), text: r.error }); return false; }
    setPerfil(r.datos);
    return true;
  };

  const enviarUsuario = async (e) => {
    e.preventDefault();
    if (await guardar({ usuario })) {
      setEditando(false);
      toast({ icon: 'check', title: t(`Ahora eres @${usuario.toLowerCase()}`, `You're now @${usuario.toLowerCase()}`), duration: 2500 });
    }
  };

  const valido = PATRON_USUARIO.test(usuario.trim().replace(/^@/, '').toLowerCase());
  const cabecera = html`<div class="card-title"><${Icon} name="users" /> ${t('Comunidad', 'Community')}
    ${perfil && perfil.usuario && html`<span class=${`tag ${perfil.publico ? 'ok' : ''}`} style="margin-left:auto">${perfil.publico ? t('Perfil público', 'Public profile') : t('Perfil privado', 'Private profile')}</span>`}</div>`;

  if (!conectada) {
    return html`<div class="card span-6">${cabecera}
      <p class="small muted">${t('Inicia sesión en tu cuenta para tener un perfil público, seguir a otras personas y competir en el ranking semanal.', 'Sign in to your account to have a public profile, follow other people and compete in the weekly ranking.')}</p></div>`;
  }
  if (error) return html`<div class="card span-6">${cabecera}<p class="small" style="color:var(--err)" role="alert">${error}</p></div>`;
  if (!perfil) return html`<div class="card span-6">${cabecera}<p class="small muted">${t('Cargando…', 'Loading…')}</p></div>`;

  if (!perfil.usuario || editando) {
    return html`<div class="card span-6">${cabecera}
      <p class="small">${perfil.usuario
        ? t('Elige tu nuevo nombre de usuario. Tu enlace antiguo dejará de funcionar.', 'Choose your new username. Your old link will stop working.')
        : t('Elige un nombre de usuario para que otras personas puedan encontrarte y seguirte. Tu perfil será privado hasta que lo actives.', 'Choose a username so other people can find and follow you. Your profile stays private until you turn it on.')}</p>
      <form onSubmit=${enviarUsuario}>
        <label class="small" style="font-weight:700" for="pf-usuario">${t('Nombre de usuario', 'Username')}</label>
        <div class="row" style="margin-top:6px;gap:8px">
          <span class="usuario-campo"><span class="muted">@</span><input id="pf-usuario" class="input" value=${usuario} maxlength="21" autocomplete="off" autocapitalize="none" spellcheck="false"
            onInput=${(e) => setUsuario(e.target.value)} placeholder=${t('tu_nombre', 'your_name')} /></span>
          <button class="btn primary" type="submit" disabled=${!valido || guardando}>${t('Guardar', 'Save')}</button>
          ${perfil.usuario && html`<button class="btn" type="button" onClick=${() => setEditando(false)}>${t('Cancelar', 'Cancel')}</button>`}
        </div>
        <p class="tiny muted" style="margin-top:6px">${t('De 3 a 20 caracteres: letras sin tildes, números o _.', '3 to 20 characters: letters, numbers or _.')}</p>
      </form>
    </div>`;
  }

  return html`<div class="card span-6">${cabecera}
    <div class="row between wrap" style="gap:8px">
      <div><b>@${perfil.usuario}</b>
        <div class="tiny muted"><a href="#/comunidad/seguidores">${perfil.seguidores} ${perfil.seguidores === 1 ? t('seguidor', 'follower') : t('seguidores', 'followers')}</a> · <a href="#/comunidad/siguiendo">${perfil.siguiendo} ${t('siguiendo', 'following')}</a></div></div>
      <button class="btn sm" onClick=${() => { setUsuario(perfil.usuario); setEditando(true); }}><${Icon} name="pencil" size=${14} /> ${t('Cambiar', 'Change')}</button>
    </div>
    <label class="interruptor" style="margin-top:14px">
      <input type="checkbox" checked=${perfil.publico} disabled=${guardando} onChange=${(e) => guardar({ publico: e.target.checked })} />
      <span class="interruptor-pista" aria-hidden="true" />
      <span><b>${t('Perfil público', 'Public profile')}</b>
        <span class="tiny muted" style="display:block">${perfil.publico
          ? t('Cualquier persona con cuenta puede encontrarte, ver tu perfil y seguirte.', 'Anyone with an account can find you, see your profile and follow you.')
          : t('Nadie puede encontrarte ni ver tu perfil. Tú sí puedes seguir a otras personas.', "Nobody can find you or see your profile. You can still follow other people.")}</span></span>
    </label>
    <p class="tiny muted" style="margin:10px 0">${t('Se ve: avatar, nombre, descripción, nivel, XP, racha, logros, cursos y los ejercicios que has resuelto con tu código. Nunca tu correo, tu cumpleaños ni tu género.', 'Shown: avatar, name, description, level, XP, streak, achievements, courses and the exercises you have solved with your code. Never your email, birthday or gender.')}</p>
    <div class="row wrap">
      <a class="btn primary" href="#/comunidad"><${Icon} name="users" size=${15} /> ${t('Ir a la comunidad', 'Go to the community')}</a>
      <a class="btn" href=${`#/u/${perfil.usuario}`}><${Icon} name="eye" size=${15} /> ${t('Ver cómo me ven', 'See how others see me')}</a>
      ${perfil.publico && html`<button class="btn" onClick=${() => copiarEnlace(perfil.usuario)}><${Icon} name="link" size=${15} /> ${t('Copiar mi enlace', 'Copy my link')}</button>`}
    </div>
  </div>`;
}
