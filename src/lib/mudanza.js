// Mudanza de la app a su dirección nueva, https://moonix.lunadev.es/.
//
// Las direcciones antiguas (lunapy.lunadev.es y lunadev.es/lunapy) sirven la misma carpeta.
// Cuando la app se abre en una de ellas, se lleva el progreso guardado en ESTE navegador
// (es distinto en cada dirección) y salta a la nueva, que lo recibe y lo fusiona con el
// suyo. Así nadie pierde nada, tampoco quien usa la app como invitada.
//
// No se hace con una redirección del servidor a propósito: se saltaría este paso, la app
// instalada no podría actualizarse (el service worker no admite redirecciones) y la
// sincronización con la API fallaría. La API y los archivos siguen respondiendo en las
// direcciones antiguas.
//
// El progreso viaja comprimido en la parte de la dirección tras «#», que el navegador nunca
// envía al servidor.
import { getState, replaceState, checkBackup } from '../state/store.js';
import { merge } from '../state/merge.js';

export const DESTINO = 'https://moonix.lunadev.es/app/';
const RUTA = /^#\/mudanza\?d=([A-Za-z0-9_-]+)$/;

/** ¿Está abierta la app en una dirección antigua? */
export function esDireccionAntigua(loc = location) {
  // Vía de escape: ?sinmudanza abre la dirección antigua sin saltar (p. ej. para exportar una copia).
  if (new URLSearchParams(loc.search).has('sinmudanza')) return false;
  const h = loc.hostname.toLowerCase();
  return h === 'lunapy.lunadev.es' || ((h === 'lunadev.es' || h === 'www.lunadev.es') && loc.pathname.startsWith('/lunapy'));
}

const aBase64url = (bytes) => {
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
const deBase64url = (b64) => Uint8Array.from(atob(b64.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));

async function comprimir(texto) {
  const flujo = new Blob([texto]).stream().pipeThrough(new CompressionStream('gzip'));
  return aBase64url(new Uint8Array(await new Response(flujo).arrayBuffer()));
}

async function descomprimir(b64) {
  const flujo = new Blob([deBase64url(b64)]).stream().pipeThrough(new DecompressionStream('gzip'));
  return new Response(flujo).text();
}

/** Dirección nueva con el progreso de este navegador dentro. */
export async function direccionDeMudanza() {
  const { dayOffset, ...estado } = getState();
  return `${DESTINO}#/mudanza?d=${await comprimir(JSON.stringify({ v: 1, estado }))}`;
}

/** En una dirección antigua: salta a la nueva llevándose el progreso. Devuelve true si se muda. */
export async function mudarseSiHaceFalta() {
  if (!esDireccionAntigua()) return false;
  let destino = DESTINO;
  try {
    // Solo la primera vez se lleva el progreso; después basta con saltar (lo mismo hace mudanza.html).
    if (!localStorage.getItem('lunapy.mudado')) {
      destino = await direccionDeMudanza();
      localStorage.setItem('lunapy.mudado', String(Date.now()));
    }
  } catch { /* sin compresión: se muda igualmente */ }
  location.replace(destino);
  return true;
}

/**
 * En la dirección nueva: recoge el progreso que llega en la dirección y lo fusiona con el de
 * aquí. Devuelve 'ok', 'error' o null (si no hay mudanza).
 */
export async function recibirMudanza() {
  const m = RUTA.exec(location.hash);
  if (!m) return null;
  history.replaceState(null, '', `${location.pathname}${location.search}#/`);
  try {
    const paquete = JSON.parse(await descomprimir(m[1]));
    const verdict = checkBackup(paquete && paquete.estado);
    if (!verdict.ok) return 'error';
    const aqui = getState();
    const nuevo = !aqui.profile.onboarded && !aqui.xp; // la dirección nueva aún no se ha usado
    replaceState(nuevo ? verdict.data : merge(aqui, verdict.data));
    return 'ok';
  } catch {
    return 'error';
  }
}
