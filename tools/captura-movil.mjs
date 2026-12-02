// Captura de la app emulando un móvil de verdad (lo usa tools/capturas_landing.py).
// Chrome sin ventana no baja de ~500 px de ancho con --window-size, así que la vista de
// móvil se emula por el protocolo de depuración (como el modo dispositivo de DevTools).
//   node tools/captura-movil.mjs <chrome> <url> <salida.png> [ancho=390] [alto=844]
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [chrome, url, salida, ancho = '390', alto = '844'] = process.argv.slice(2);
const perfil = mkdtempSync(join(tmpdir(), 'moonix-movil-'));
const puerto = 9300 + Math.floor(Math.random() * 500);
const proc = spawn(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run',
  `--user-data-dir=${perfil}`, `--remote-debugging-port=${puerto}`, 'about:blank'], { stdio: 'ignore' });
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

try {
  let lista;
  for (let i = 0; i < 50 && !lista; i++) {
    try { lista = await (await fetch(`http://127.0.0.1:${puerto}/json/list`)).json(); } catch { await espera(200); }
  }
  const pagina = lista.find((p) => p.type === 'page');
  const ws = new WebSocket(pagina.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r, { once: true }));
  let id = 0;
  const pendientes = new Map();
  ws.addEventListener('message', (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pendientes.has(m.id)) { pendientes.get(m.id)(m.result); pendientes.delete(m.id); }
  });
  const cdp = (method, params = {}) => new Promise((r) => { id++; pendientes.set(id, r); ws.send(JSON.stringify({ id, method, params })); });

  await cdp('Emulation.setDeviceMetricsOverride', { width: +ancho, height: +alto, deviceScaleFactor: 2, mobile: true });
  await cdp('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  await cdp('Page.enable');
  await cdp('Page.navigate', { url });
  await espera(14000); // la página de preparación salta a la app; la app carga y quita la pantalla de carga
  const { data } = await cdp('Page.captureScreenshot', { format: 'png' });
  writeFileSync(salida, Buffer.from(data, 'base64'));
  ws.close();
  console.log('escrita', salida);
} finally {
  proc.kill();
  await espera(500);
  try { rmSync(perfil, { recursive: true, force: true }); } catch { /* Chrome aún cerrando */ }
}
