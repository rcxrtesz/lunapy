// Comunidad: perfiles públicos, seguir a otras personas y ranking (api/social.php).
// Todas las llamadas necesitan la sesión iniciada; devuelven { ok, status, datos, error }.
import { llamarApi } from './sync.js';
import { getState } from '../state/store.js';
import { resumenPublico } from '../state/resumen.js';

export const PATRON_USUARIO = /^[a-z0-9_]{3,20}$/;

export const miPerfil = () => llamarApi('GET', 'perfil');
/** Cambia el @usuario o la visibilidad; envía también el resumen actual para que el perfil no salga vacío. */
export const guardarPerfil = (cambios) => llamarApi('PUT', 'perfil', { ...cambios, resumen: resumenPublico(getState()) });
export const buscarPerfiles = (q) => llamarApi('GET', `buscar?q=${encodeURIComponent(q)}`);
export const verPerfil = (usuario) => llamarApi('GET', `u/${encodeURIComponent(usuario)}`);
/** Ejercicios de código superados por esa persona, con su código. */
export const ejerciciosDe = (usuario) => llamarApi('GET', `u/${encodeURIComponent(usuario)}/ejercicios`);
export const listar = (tipo) => llamarApi('GET', tipo); // 'seguidores' | 'siguiendo' | 'bloqueadas' | 'ranking'
const accion = (ruta) => (usuario) => llamarApi('POST', ruta, { usuario });
export const seguir = accion('seguir');
export const dejarDeSeguir = accion('dejar-de-seguir');
export const quitarSeguidor = accion('quitar-seguidor');
export const bloquear = accion('bloquear');
export const desbloquear = accion('desbloquear');

/** Enlace para compartir un perfil. */
export const enlacePerfil = (usuario) => `${location.origin}${location.pathname}#/u/${usuario}`;
