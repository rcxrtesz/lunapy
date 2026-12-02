// Animaciones de la landing de Moonix (index.html y en/index.html).
// Todo el texto ya está en el HTML: si este archivo no carga, la página se lee igual.
(() => {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(pointer: fine)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];

  // ---------- Quien ya usa Moonix en este navegador: «Continuar donde lo dejaste» ----------
  try {
    const s = JSON.parse(localStorage.getItem('lunapy.v1') || 'null');
    if (s && s.profile && s.profile.onboarded) $$('[data-cta-continuar]').forEach((a) => { a.textContent = a.dataset.ctaContinuar; });
  } catch { /* sin almacenamiento */ }

  // ---------- Pantalla de carga de la app: una vez por sesión ----------
  const splash = $('#splash');
  const listo = () => root.classList.add('listo');
  let vista = false;
  try { vista = !!sessionStorage.getItem('moonix:intro'); sessionStorage.setItem('moonix:intro', '1'); } catch { /* sin almacenamiento */ }
  if (!splash || reduce || vista) {
    splash && splash.remove();
    requestAnimationFrame(listo);
  } else {
    let fuera = false;
    const salir = () => {
      if (fuera) return;
      fuera = true;
      splash.classList.add('salir'); // Kuromi se va en moto hacia la derecha
      setTimeout(listo, 700);
      setTimeout(() => splash.remove(), 1300);
    };
    const minimo = new Promise((r) => setTimeout(r, 1300));
    const cargada = new Promise((r) => (document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true })));
    Promise.all([minimo, cargada]).then(salir);
    setTimeout(salir, 3500);
    splash.addEventListener('click', salir);
    addEventListener('keydown', salir, { once: true });
  }

  // ---------- Portada: código escondido que el ratón descubre como una linterna ----------
  const hero = $('[data-hero]');
  const FONDO = [
    '# Moonix: primero entiendes, luego programas',
    'def saludar(nombre):',
    '    return f"Hola, {nombre}"',
    '',
    'notas = [7.5, 9, 6.25, 8]',
    'media = sum(notas) / len(notas)',
    'for i, nota in enumerate(notas, start=1):',
    '    if nota >= 5:',
    '        print(i, "aprobado")',
    '',
    'racha = {"dias": 7, "xp": 380}',
    'while racha["dias"] < 30:',
    '    racha["dias"] += 1',
    '',
    'class Estudiante:',
    '    def __init__(self, nombre):',
    '        self.nombre = nombre',
    '        self.nivel = 1',
    '',
    'try:',
    '    edad = int(input("Edad: "))',
    'except ValueError:',
    '    print("Escribe un número")',
  ];
  const colorear = (l) => {
    const esc = l.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    if (esc.trim().startsWith('#')) return `<span class="cm">${esc}</span>`;
    return esc.replace(/("[^"]*"|f"[^"]*")|\b(def|return|for|in|if|while|class|try|except|self)\b|\b(print|sum|len|enumerate|int|input)\b|\b(\d+(?:\.\d+)?)\b/g,
      (m, st, kw, fn, nm) => (st ? `<span class="st">${st}</span>` : kw ? `<span class="kw">${kw}</span>` : fn ? `<span class="fn">${fn}</span>` : `<span class="nm">${nm}</span>`));
  };
  if (hero) {
    const capa = document.createElement('div');
    capa.className = 'cf';
    capa.setAttribute('aria-hidden', 'true');
    // Dos columnas de código, desplazadas, repetidas hasta llenar la tarjeta
    const filas = [];
    for (let i = 0; i < 46; i++) filas.push(colorear(FONDO[i % FONDO.length].padEnd(52)) + '      ' + colorear(FONDO[(i + 11) % FONDO.length]));
    const texto = filas.join('\n');
    capa.innerHTML = `<pre class="cf-base">${texto}</pre><pre class="cf-luz">${texto}</pre><span class="cf-cursor"></span>`;
    hero.prepend(capa);
    if (finePointer && !reduce) {
      let x = 0, y = 0, tx = 0, ty = 0, anim = 0;
      const seguir = () => {
        x += (tx - x) * 0.18; y += (ty - y) * 0.18;
        capa.style.setProperty('--mx', `${x.toFixed(1)}px`);
        capa.style.setProperty('--my', `${y.toFixed(1)}px`);
        anim = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(seguir) : 0;
      };
      hero.addEventListener('pointerenter', (e) => {
        const r = hero.getBoundingClientRect();
        x = tx = e.clientX - r.left; y = ty = e.clientY - r.top;
        capa.classList.add('encendida');
      });
      hero.addEventListener('pointermove', (e) => {
        const r = hero.getBoundingClientRect();
        tx = e.clientX - r.left; ty = e.clientY - r.top;
        if (!anim) anim = requestAnimationFrame(seguir);
      });
      hero.addEventListener('pointerleave', () => capa.classList.remove('encendida'));
    }
  }
  const resaltar = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/("[^"]*")/g, '<span class="st">$1</span>')
    .replace(/\b(print|programar|program)\b/g, '<span class="fn">$1</span>');
  const codigo = $('[data-hero-code]');
  if (codigo && !reduce) {
    const lineas = $$('.hc-linea', codigo);
    const textos = lineas.map((l) => l.dataset.hc);
    lineas.forEach((l, i) => { l.innerHTML = resaltar(textos[i]); });
    const espera = (ms) => new Promise((r) => setTimeout(r, ms));
    (async function escribir() {
      await espera(1800);
      for (;;) {
        lineas.forEach((l) => { l.innerHTML = ''; });
        for (let i = 0; i < lineas.length; i++) {
          for (let c = 1; c <= textos[i].length; c++) {
            lineas[i].innerHTML = textos[i].slice(0, c).replace(/</g, '&lt;') + '<span class="cursor"></span>';
            await espera(textos[i][c - 1] === ' ' ? 30 : 55 + Math.random() * 50);
          }
          lineas[i].innerHTML = resaltar(textos[i]);
          await espera(250);
        }
        lineas[lineas.length - 1].innerHTML += '<span class="cursor"></span>';
        await espera(3800);
      }
    })();
  }

  // ---------- Aparecer al hacer scroll (escalonado entre hermanos) ----------
  const revela = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('visto');
      revela.unobserve(e.target);
    }
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$('[data-revela]').forEach((el) => {
    const i = $$(':scope > [data-revela]', el.parentElement).indexOf(el);
    if (i > 0) el.style.setProperty('--retraso', `${Math.min(i, 7) * 80}ms`);
    revela.observe(el);
  });

  // ---------- Cifras que cuentan ----------
  const cuenta = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      cuenta.unobserve(e.target);
      const el = e.target, fin = +el.dataset.cuenta, t0 = performance.now();
      const paso = (ms) => {
        const p = clamp((ms - t0) / 1500);
        el.textContent = Math.round(fin * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(paso);
      };
      requestAnimationFrame(paso);
    }
  }, { threshold: 0.6 });
  if (!reduce) $$('[data-cuenta]').forEach((el) => { el.textContent = '0'; cuenta.observe(el); });

  // ---------- Así es Moonix: pase de capturas reales ----------
  const pant = $('[data-pantallas]');
  if (pant) {
    const imgs = $$('.pant-img', pant), tabs = $$('.pant-tab', pant), play = $('[data-pant-play]', pant);
    const DUR = 5500;
    let i = 0, t = 0, pausado = reduce, visible = false, encima = false, raf = 0, ultimo = 0;
    const barra = (j, p) => tabs[j].querySelector('.pant-barra i').style.setProperty('--p', p);
    const ir = (j) => {
      i = (j + imgs.length) % imgs.length; t = 0;
      imgs.forEach((im, k) => im.classList.toggle('on', k === i));
      tabs.forEach((b, k) => { b.classList.toggle('activo', k === i); barra(k, k < i ? 1 : 0); });
      // en móvil, la pestaña activa a la vista dentro de su fila
      const lista = tabs[i].closest('.pant-tabs');
      if (lista.scrollWidth > lista.clientWidth) lista.scrollTo({ left: tabs[i].parentElement.offsetLeft - 8, behavior: 'smooth' });
    };
    const bucle = (ms) => {
      raf = 0;
      if (pausado || encima || !visible || document.hidden) return;
      t += Math.min(100, ms - (ultimo || ms)); ultimo = ms;
      barra(i, clamp(t / DUR).toFixed(4));
      if (t >= DUR) ir(i + 1);
      raf = requestAnimationFrame(bucle);
    };
    const arrancar = () => { if (!raf && !pausado && !encima && visible) { ultimo = 0; raf = requestAnimationFrame(bucle); } };
    const ponPausa = (p) => {
      pausado = p;
      play.classList.toggle('pausado', p);
      play.setAttribute('aria-label', p ? pant.dataset.txtPlay : pant.dataset.txtPausa);
      arrancar();
    };
    tabs.forEach((b, j) => b.addEventListener('click', () => { ir(j); arrancar(); }));
    play.addEventListener('click', () => ponPausa(!pausado));
    const marco = $('.pant-ventana', pant);
    marco.addEventListener('pointerenter', () => { encima = true; });
    marco.addEventListener('pointerleave', () => { encima = false; arrancar(); });
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; arrancar(); }, { threshold: 0.3 }).observe(pant);
    document.addEventListener('visibilitychange', arrancar);
    // Precarga del resto de capturas cuando la sección se acerca
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { imgs.forEach((im) => { im.loading = 'eager'; }); o.disconnect(); } }, { rootMargin: '600px' }).observe(pant);
    ir(0);
    ponPausa(pausado);
  }

  // ---------- Lunakiri: la frase se ilumina palabra a palabra ----------
  const frase = $('[data-frase]');
  let palabras = [];
  if (frase && !reduce) {
    frase.innerHTML = frase.textContent.trim().split(/\s+/).map((p) => `<span class="pal">${p}</span>`).join(' ');
    palabras = $$('.pal', frase);
  }

  // ---------- Final: Kuromi llega en moto ----------
  const final = $('[data-final]');
  if (final) new IntersectionObserver(([e], o) => { if (e.isIntersecting) { final.classList.add('llega'); o.disconnect(); } }, { threshold: 0.45 }).observe(final);

  // ---------- Portada y cierre: crecen hasta todo el ancho al hacer scroll ----------
  const suave = (x) => x * x * (3 - 2 * x);
  const expandibles = reduce ? [] : $$('[data-expande]');
  const pista = $('[data-pista]');
  const fijarPista = () => { if (pista && hero) pista.style.setProperty('--pin-top', `${Math.round(pista.getBoundingClientRect().top + scrollY)}px`); };
  fijarPista();
  addEventListener('resize', fijarPista);
  const expandir = () => {
    const vh = innerHeight, total = root.clientWidth;
    for (const el of expandibles) {
      const base = el.parentElement.clientWidth;
      // Portada: se expande mientras está fija (los 45vh de .hero-pista).
      // Cierre: empieza cuando ya se ve entera con su tamaño de tarjeta y termina tras 30vh de
      // scroll o, si la página se acaba antes, justo al llegar al final.
      let p;
      if (el === hero) p = scrollY / (vh * 0.45);
      else {
        const abajo = el.getBoundingClientRect().bottom;
        const abajoAlFinal = abajo - (root.scrollHeight - vh - scrollY);
        p = (vh - 16 - abajo) / Math.max(40, Math.min(vh * 0.3, vh - 16 - abajoAlFinal));
      }
      const k = suave(clamp(p));
      el.style.setProperty('--extra', `${(((total - base) / 2) * k).toFixed(1)}px`);
      el.style.setProperty('--exp', k.toFixed(3));
    }
  };

  // ---------- Efectos ligados al scroll ----------
  const nav = $('#nav'), flotante = $('[data-flotante]'), linea = $('[data-linea]');
  let pendiente = false;
  const alScroll = () => {
    pendiente = false;
    expandir();
    const vh = innerHeight;
    nav.classList.toggle('pegada', scrollY > 10);
    // ¿Qué hay detrás del menú? Si es una tarjeta morada, letras claras.
    const rn = nav.getBoundingClientRect();
    const detras = document.elementsFromPoint(rn.left + rn.width / 2, rn.top + rn.height / 2).find((el) => !nav.contains(el));
    const detras2 = document.elementsFromPoint(rn.left + 24, rn.top + rn.height / 2).find((el) => !nav.contains(el));
    nav.classList.toggle('sobre-oscuro', !!(detras && detras.closest('.hero')) || !!(detras2 && detras2.closest('.hero')));
    if (flotante && hero && final) {
      flotante.classList.toggle('ve', hero.getBoundingClientRect().bottom < vh * 0.3 && final.getBoundingClientRect().top > vh * 0.75);
    }
    if (palabras.length) {
      const r = frase.getBoundingClientRect();
      const n = Math.round(clamp((vh * 0.85 - r.top) / (vh * 0.5)) * palabras.length);
      palabras.forEach((w, k) => w.classList.toggle('on', k < n));
    }
    if (linea) {
      const r = linea.getBoundingClientRect();
      linea.style.setProperty('--avance', clamp((vh * 0.6 - r.top) / r.height).toFixed(3));
      $$('li', linea).forEach((li) => li.classList.toggle('encendido', li.getBoundingClientRect().top < vh * 0.6));
    }
  };
  addEventListener('scroll', () => { if (!pendiente) { pendiente = true; requestAnimationFrame(alScroll); } }, { passive: true });
  addEventListener('resize', alScroll);
  alScroll();

  // Enlace activo en la navegación
  const enlaces = $$('.nav-enlaces a');
  const activo = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (e.isIntersecting) enlaces.forEach((a) => a.classList.toggle('activo', a.getAttribute('href') === `#${e.target.id}`));
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  // Solo los enlaces a secciones de esta misma página (en las de cursos apuntan a la portada)
  enlaces.map((a) => a.getAttribute('href')).filter((h) => /^#[\w-]+$/.test(h)).map((h) => $(h)).filter(Boolean).forEach((s) => activo.observe(s));
})();
