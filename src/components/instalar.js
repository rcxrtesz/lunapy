// Aviso para instalar Moonix en su dirección nueva (moonix.lunadev.es) a quien llega desde la
// antigua (lunapy.lunadev.es o lunadev.es/lunapy), normalmente porque tenía la app instalada allí.
//
// Los datos no se pierden al instalar de nuevo:
//  · El progreso ya está en esta dirección: la mudanza lo trajo (src/lib/mudanza.js).
//  · En ordenador y Android, la app instalada comparte los datos con el navegador en la misma
//    dirección: se abre con todo (progreso y sesión).
//  · En iPhone/iPad la app de la pantalla de inicio guarda sus datos aparte de Safari: con cuenta,
//    basta con iniciar sesión en ella; sin cuenta, se pasa el progreso con una copia (Perfil).
import { html, useState } from '../lib/ui.js';
import { Icon } from '../lib/icons.js';
import { toast } from './common.js';
import { usePWA, promptInstall, isIOS } from '../lib/pwa.js';
import { useSync } from '../lib/sync.js';
import { downloadBackup } from '../lib/backup.js';
import { t } from '../lib/i18n.js';

const VINO = 'lunapy.vino-de-antigua';
const CERRADO = 'lunapy.aviso-instalar-cerrado';
const ANTIGUAS = ['lunapy.lunadev.es', 'lunadev.es', 'www.lunadev.es'];

/** Se llama al arrancar: recuerda si esta visita llega desde la dirección antigua. */
export function anotarLlegada(mudanza) {
  let ref = '';
  try { ref = new URL(document.referrer).hostname; } catch { /* sin referencia */ }
  if (mudanza === 'ok' || ANTIGUAS.includes(ref)) {
    try { localStorage.setItem(VINO, String(Date.now())); } catch { /* sin almacenamiento */ }
  }
}

const leer = (k) => { try { return localStorage.getItem(k); } catch { return null; } };

export function AvisoInstalar() {
  const pwa = usePWA();
  const sync = useSync();
  const [cerrado, setCerrado] = useState(() => !!leer(CERRADO));
  if (cerrado || pwa.installed || !leer(VINO)) return null;
  const cerrar = () => { try { localStorage.setItem(CERRADO, String(Date.now())); } catch { /* */ } setCerrado(true); };
  const instalar = async () => {
    if (await promptInstall()) {
      toast({ icon: 'check', title: t('Moonix instalada', 'Moonix installed'), text: t('Ya puedes desinstalar la app antigua.', 'You can now uninstall the old app.'), duration: 6000 });
      cerrar();
    }
  };
  const invitada = sync.status === 'off';

  return html`<div class="card aviso-instalar" role="region" aria-label=${t('Instalar Moonix en su nueva dirección', 'Install Moonix at its new address')}>
    <div class="row between" style="align-items:flex-start;gap:10px">
      <div class="card-title" style="margin:0"><${Icon} name="layers" /> ${t('Instala Moonix en su nueva dirección', 'Install Moonix at its new address')}</div>
      <button class="icon-btn" onClick=${cerrar} aria-label=${t('Cerrar aviso', 'Close notice')} title=${t('Cerrar', 'Close')}><${Icon} name="x" size=${16} /></button>
    </div>
    <p class="small" style="margin:8px 0 12px">${t('Moonix vive ahora en moonix.lunadev.es. Si tenías la app instalada, instálala desde aquí y después desinstala la antigua (la antigua solo te trae hasta aquí).', 'Moonix now lives at moonix.lunadev.es. If you had the app installed, install it from here and then uninstall the old one (the old one just brings you here).')}
      ${!isIOS && html` <b>${t('No pierdes nada: tu progreso ya está aquí y tu sesión se mantiene.', "You won't lose anything: your progress is already here and you stay signed in.")}</b>`}</p>
    ${pwa.canInstall
      ? html`<div class="row wrap"><button class="btn primary" onClick=${instalar}><${Icon} name="layers" size=${15} /> ${t('Instalar Moonix', 'Install Moonix')}</button>
          <button class="btn" onClick=${cerrar}>${t('Ahora no', 'Not now')}</button></div>`
      : isIOS
        ? html`<ol class="install-steps small">
            ${invitada && html`<li>${t(html`<b>Primero guarda tu progreso:</b> en iPhone la app instalada guarda los datos aparte de Safari. `, html`<b>First save your progress:</b> on iPhone the installed app keeps its data separate from Safari. `)}
              <button class="btn sm" onClick=${() => downloadBackup()}><${Icon} name="save" size=${14} /> ${t('Exportar copia', 'Export backup')}</button></li>`}
            <li>${t(html`Pulsa <b>Compartir</b> y elige <b>«Añadir a pantalla de inicio»</b>.`, html`Tap <b>Share</b> and choose <b>«Add to Home Screen»</b>.`)}</li>
            <li>${invitada
              ? t(html`Abre la app nueva, ve a <b>Perfil → Importar copia</b> y elige el archivo.`, html`Open the new app, go to <b>Profile → Import backup</b> and pick the file.`)
              : t(html`Abre la app nueva e <b>inicia sesión</b>: tendrás todo tu progreso.`, html`Open the new app and <b>sign in</b>: you'll have all your progress.`)}</li>
            <li>${t('Borra el icono de la app antigua.', 'Delete the old app icon.')}</li>
          </ol>`
        : html`<p class="small muted" style="margin:0">${t(html`Ábrela en <b>Chrome</b> o <b>Edge</b> (en la dirección moonix.lunadev.es) y elige <b>«Instalar Moonix»</b> en el menú del navegador.`, html`Open it in <b>Chrome</b> or <b>Edge</b> (at moonix.lunadev.es) and choose <b>«Install Moonix»</b> from the browser menu.`)}</p>`}
  </div>`;
}
