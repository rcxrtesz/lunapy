// Animaciones de la landing de Moonix (index.html y en/index.html).
// Todo el texto ya está en el HTML: si este archivo no carga, la página se lee igual.
(() => {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(pointer: fine)').matches;
  const EN = root.lang === 'en';
  const t = (es, en) => (EN ? en : es);
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];

  // ---------- Quien ya usa Moonix en este navegador: «Continuar donde lo dejaste» ----------
  try {
    const s = JSON.parse(localStorage.getItem('lunapy.v1') || 'null');
    if (s && s.profile && s.profile.onboarded) {
      $$('[data-cta-continuar]').forEach((a) => { a.firstChild.textContent = a.dataset.ctaContinuar + ' '; });
    }
  } catch { /* sin almacenamiento */ }

  // ---------- Intro: una vez por sesión ----------
  const intro = document.getElementById('intro');
  const listo = () => root.classList.add('listo');
  let vista = false;
  try { vista = !!sessionStorage.getItem('moonix:intro'); sessionStorage.setItem('moonix:intro', '1'); } catch { /* sin almacenamiento */ }
  if (!intro || reduce || vista) {
    intro && intro.remove();
    requestAnimationFrame(listo);
  } else {
    document.body.style.overflow = 'hidden';
    let fuera = false;
    const salir = () => {
      if (fuera) return;
      fuera = true;
      intro.classList.add('fuera');
      document.body.style.overflow = '';
      setTimeout(listo, 250);
      setTimeout(() => intro.remove(), 1100);
    };
    setTimeout(salir, 1900);
    intro.addEventListener('click', salir);
    addEventListener('keydown', salir, { once: true });
  }

  // ---------- Cielo estrellado (hero y final) ----------
  const raton = { x: 0, y: 0, tx: 0, ty: 0 };
  if (finePointer && !reduce) {
    addEventListener('pointermove', (e) => {
      raton.tx = e.clientX / innerWidth - 0.5;
      raton.ty = e.clientY / innerHeight - 0.5;
    }, { passive: true });
  }
  function cielo(canvas) {
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, dpr = 1, estrellas = [], fugaz = null, activo = false, ultimo = 0;
    const crear = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(420, Math.round((w * h) / 3200));
      estrellas = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.3 + 0.2,
        a: Math.random() * 0.6 + 0.3, f: Math.random() * Math.PI * 2, v: Math.random() * 1.5 + 0.4,
        z: Math.random() * 0.9 + 0.1, rosa: Math.random() < 0.12,
      }));
    };
    const pintar = (ms) => {
      const dt = Math.min(64, ms - (ultimo || ms)); ultimo = ms;
      raton.x += (raton.tx - raton.x) * 0.05; raton.y += (raton.ty - raton.y) * 0.05;
      ctx.clearRect(0, 0, w, h);
      for (const s of estrellas) {
        const brillo = reduce ? s.a : s.a * (0.65 + 0.35 * Math.sin(s.f + (ms / 1000) * s.v));
        const x = (s.x - raton.x * 30 * s.z + w) % w, y = (s.y - raton.y * 20 * s.z + h) % h;
        ctx.globalAlpha = brillo;
        ctx.fillStyle = s.rosa ? '#f0abfc' : '#efe4ff';
        ctx.beginPath(); ctx.arc(x, y, s.r, 0, Math.PI * 2); ctx.fill();
      }
      if (!reduce) {
        if (!fugaz && Math.random() < dt / 4000) fugaz = { x: Math.random() * w * 0.7, y: Math.random() * h * 0.4, vida: 0 };
        if (fugaz) {
          fugaz.vida += dt;
          const p = fugaz.vida / 900, x = fugaz.x + p * 260, y = fugaz.y + p * 120;
          const g = ctx.createLinearGradient(x - 90, y - 42, x, y);
          g.addColorStop(0, 'rgba(240,171,252,0)'); g.addColorStop(1, 'rgba(255,255,255,.9)');
          ctx.globalAlpha = Math.sin(Math.PI * clamp(p));
          ctx.strokeStyle = g; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x - 90, y - 42); ctx.lineTo(x, y); ctx.stroke();
          if (p >= 1) fugaz = null;
        }
      }
      ctx.globalAlpha = 1;
      if (activo && !reduce) requestAnimationFrame(pintar);
    };
    crear();
    new ResizeObserver(() => { crear(); if (!activo || reduce) pintar(performance.now()); }).observe(canvas);
    new IntersectionObserver(([e]) => {
      const antes = activo; activo = e.isIntersecting;
      if (activo && !antes) { ultimo = 0; requestAnimationFrame(pintar); }
    }).observe(canvas);
  }
  $$('[data-cielo]').forEach(cielo);

  // Chips de archivos: se mueven con el ratón
  const chips = $$('.chip-archivo');
  if (finePointer && !reduce && chips.length) {
    addEventListener('pointermove', (e) => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      for (const c of chips) {
        const k = parseFloat(c.dataset.par) || 1;
        c.style.setProperty('--px', `${(-x * 40 * k).toFixed(1)}px`);
        c.style.setProperty('--py', `${(-y * 30 * k).toFixed(1)}px`);
      }
    }, { passive: true });
  }

  // ---------- Aparecer al hacer scroll (con escalonado entre hermanos) ----------
  const revela = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('visto');
      revela.unobserve(e.target);
    }
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$('[data-revela]').forEach((el) => {
    const hermanos = $$(':scope > [data-revela]', el.parentElement);
    const i = hermanos.indexOf(el);
    if (i > 0) el.style.setProperty('--retraso', `${Math.min(i, 6) * 90}ms`);
    revela.observe(el);
  });

  // ---------- Cifras que cuentan ----------
  const cuenta = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      cuenta.unobserve(e.target);
      const el = e.target, fin = +el.dataset.cuenta, t0 = performance.now(), dur = 1600;
      const paso = (ms) => {
        const p = clamp((ms - t0) / dur);
        el.textContent = Math.round(fin * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(paso);
      };
      requestAnimationFrame(paso);
    }
  }, { threshold: 0.6 });
  if (!reduce) $$('[data-cuenta]').forEach((el) => { el.textContent = '0'; cuenta.observe(el); });

  // ---------- Frase que se ilumina palabra a palabra ----------
  const frase = document.querySelector('[data-frase]');
  let palabras = [];
  if (frase && !reduce) {
    frase.innerHTML = frase.textContent.trim().split(/\s+/).map((p) => `<span class="pal">${p}</span>`).join(' ');
    palabras = $$('.pal', frase);
  }

  // ---------- Efectos ligados al scroll ----------
  const nav = document.getElementById('nav');
  const flotante = document.querySelector('[data-flotante]');
  const hero = document.querySelector('.hero');
  const final = document.querySelector('.final');
  const linea = document.querySelector('[data-linea]');
  const lunaSube = document.querySelector('[data-luna-sube]');
  let yAntes = scrollY, pendiente = false;
  const alScroll = () => {
    pendiente = false;
    const y = scrollY, vh = innerHeight;
    nav.classList.toggle('pegada', y > 30);
    nav.classList.toggle('oculta', y > vh && y > yAntes + 4);
    if (y < yAntes - 4 || y < vh) nav.classList.remove('oculta');
    yAntes = y;
    if (flotante) {
      const pasadoHero = hero.getBoundingClientRect().bottom < vh * 0.4;
      const enFinal = final.getBoundingClientRect().top < vh * 0.8;
      flotante.classList.toggle('ve', pasadoHero && !enFinal);
    }
    if (palabras.length) {
      const r = frase.getBoundingClientRect();
      const p = clamp((vh * 0.85 - r.top) / (vh * 0.55 + r.height * 0.4));
      const n = Math.round(p * palabras.length);
      palabras.forEach((w, i) => w.classList.toggle('on', i < n));
    }
    if (linea) {
      const r = linea.getBoundingClientRect();
      linea.style.setProperty('--avance', clamp((vh * 0.62 - r.top) / r.height).toFixed(3));
      $$('li', linea).forEach((li) => li.classList.toggle('encendido', li.getBoundingClientRect().top < vh * 0.62));
    }
    if (lunaSube && !reduce) {
      const r = final.getBoundingClientRect();
      lunaSube.style.setProperty('--sube', clamp((vh - r.top) / (vh + r.height * 0.5)).toFixed(3));
    }
  };
  addEventListener('scroll', () => { if (!pendiente) { pendiente = true; requestAnimationFrame(alScroll); } }, { passive: true });
  addEventListener('resize', alScroll);
  alScroll();

  // Enlace activo en la navegación
  const enlaces = $$('.nav-enlaces a');
  const secciones = enlaces.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const activo = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      enlaces.forEach((a) => a.classList.toggle('activo', a.getAttribute('href') === `#${e.target.id}`));
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  secciones.forEach((s) => activo.observe(s));

  // ---------- Tarjetas que se inclinan ----------
  if (finePointer && !reduce) {
    $$('[data-inclina]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-3px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }

  // Tarjeta «paso a paso»: una línea iluminada que baja
  const traza = document.querySelector('.feat-tracer .feat-anim');
  if (traza) {
    traza.innerHTML = [70, 92, 55, 80, 64].map((w) => `<i style="width:${w}%"></i>`).join('');
    const lineas = $$('i', traza);
    let i = 0;
    lineas[0].classList.add('l');
    if (!reduce) setInterval(() => { lineas[i].classList.remove('l'); i = (i + 1) % lineas.length; lineas[i].classList.add('l'); }, 900);
  }

  // ---------- Demo: Moonix en acción ----------
  const demo = document.querySelector('[data-demo]');
  if (demo) iniciarDemo(demo);

  function iniciarDemo(demo) {
    const cuerpo = demo.querySelector('[data-demo-cuerpo]');
    const botones = $$('.demo-paso', demo);
    const play = demo.querySelector('[data-demo-play]');
    const xpEl = demo.querySelector('[data-demo-xp]');
    const V = EN ? { lista: 'names', item: 'name', saludo: 'Hello,' } : { lista: 'nombres', item: 'nombre', saludo: 'Hola,' };
    const NOMBRES = ['Luna', 'Sol', 'Vega'];
    const lineasCodigo = [
      [`${V.lista} = ["Luna", "Sol", "Vega"]`, `<span class="vr">${V.lista}</span> = [<span class="st">"Luna"</span>, <span class="st">"Sol"</span>, <span class="st">"Vega"</span>]`],
      [`for ${V.item} in ${V.lista}:`, `<span class="kw">for</span> ${V.item} <span class="kw">in</span> ${V.lista}:`],
      [`    print("${V.saludo}", ${V.item})`, `    <span class="fn">print</span>(<span class="st">"${V.saludo}"</span>, ${V.item})`],
    ];
    const codigo = (ocultas = false) => `<div class="d-codigo">${lineasCodigo.map(([, h], i) =>
      `<div class="d-linea${ocultas ? ' d-o' : ''}" data-l="${i}"><span class="n">${i + 1}</span><span>${h}</span></div>`).join('')}</div>`;
    let xp = 120;
    const sumarXP = (n) => {
      xp += n; xpEl.textContent = `⚡ ${xp} XP`;
      xpEl.classList.remove('sube'); void xpEl.offsetWidth; xpEl.classList.add('sube');
      setTimeout(() => xpEl.classList.remove('sube'), 450);
    };
    let actual = cuerpo; // escena activa: los eventos solo buscan dentro de ella
    const q = (sel) => actual.querySelector(sel);
    const qa = (sel) => actual.querySelectorAll(sel);
    const marcarLinea = (i) => qa('.d-linea').forEach((l) => l.classList.toggle('ahora', +l.dataset.l === i));

    // Cada escena: duración, HTML inicial y eventos [ms, función].
    const ESCENAS = [
      {
        dur: 5200,
        html: `<div class="d-leccion"><span class="d-chip">${t('Lección 21 · Bucles', 'Lesson 21 · Loops')}</span>
          <h4>${t('El bucle for', 'The for loop')}</h4>
          <p>${t('Un bucle <b>for</b> repite un bloque de código una vez por cada elemento de una lista.', 'A <b>for</b> loop repeats a block of code once for each item in a list.')}</p>${codigo(true)}</div>`,
        ev: [[500, () => q('[data-l="0"]').classList.add('ve')], [1100, () => q('[data-l="1"]').classList.add('ve')], [1700, () => q('[data-l="2"]').classList.add('ve')]],
      },
      {
        dur: 6000,
        html: `<div class="d-pregunta"><span class="d-chip">${t('Predice', 'Predict')}</span>
          <h4>${t('¿Cuántas veces se mostrará «Hola»?', 'How many times will “Hello” be shown?')}</h4>${codigo()}
          <div class="d-opciones"><div class="d-op" data-op="0"><i></i>${t('Una vez', 'Once')}</div><div class="d-op" data-op="1"><i></i>${t('Tres veces', 'Three times')}</div><div class="d-op" data-op="2"><i></i>${t('Sin parar', 'Forever')}</div></div>
          <div class="d-aviso">✓ ${t('¡Correcto! Una vez por cada nombre.', 'Correct! Once for each name.')} <b>+10 XP</b></div></div>`,
        ev: [[1600, () => q('[data-op="0"]').classList.add('marcada')], [2300, () => { q('[data-op="0"]').classList.remove('marcada'); q('[data-op="1"]').classList.add('marcada'); }],
          [3200, () => { q('[data-op="1"]').classList.replace('marcada', 'bien'); q('.d-aviso').classList.add('ve'); sumarXP(10); }]],
      },
      {
        dur: 6800,
        html: `<div class="d-escribe"><span class="d-chip">${t('Escribe', 'Write')}</span>
          <div class="d-codigo" style="margin-top:16px">${lineasCodigo.map((_, i) => `<div class="d-linea" data-l="${i}"><span class="n">${i + 1}</span><span data-txt></span></div>`).join('')}</div>
          <span class="d-boton">▶ ${t('Ejecutar', 'Run')}</span><div class="d-panel d-consola" style="margin-top:12px"><h5>${t('Consola', 'Console')}</h5></div></div>`,
        ev: (() => {
          const ev = [];
          let ms = 400;
          lineasCodigo.forEach(([plano, resaltado], i) => {
            for (let c = 1; c <= plano.length; c++) {
              const parcial = plano.slice(0, c);
              ev.push([ms, () => {
                const span = q(`[data-l="${i}"] [data-txt]`);
                span.innerHTML = (c === plano.length ? resaltado : parcial.replace(/</g, '&lt;')) + (c === plano.length && i === lineasCodigo.length - 1 ? '' : '<span class="cursor"></span>');
                qa('.cursor').forEach((k) => { if (!span.contains(k)) k.remove(); });
              }]);
              ms += plano[c - 1] === ' ' && c < 5 ? 8 : 55;
            }
            ms += 180;
          });
          ev.push([ms + 200, () => q('.d-boton').classList.add('pulsa')], [ms + 380, () => q('.d-boton').classList.remove('pulsa')]);
          NOMBRES.forEach((n, i) => ev.push([ms + 600 + i * 260, () => {
            const d = document.createElement('div'); d.textContent = `${V.saludo} ${n}`; q('.d-consola').append(d);
          }]));
          return ev;
        })(),
      },
      {
        dur: 9000,
        html: `<div><span class="d-chip">${t('Paso a paso', 'Step by step')}</span><div class="d-dos" style="margin-top:16px">${codigo()}
          <div><div class="d-panel"><h5>Variables</h5><div class="d-var"><b>${V.lista}</b><span data-v="lista">—</span></div><div class="d-var"><b>${V.item}</b><span data-v="item">—</span></div></div>
          <div class="d-panel d-consola"><h5>${t('Consola', 'Console')}</h5></div></div></div>
          <span class="d-boton">${t('Siguiente paso', 'Next step')} →</span></div>`,
        ev: (() => {
          const ev = [];
          const pulsa = (ms) => { ev.push([ms - 160, () => q('.d-boton').classList.add('pulsa')], [ms, () => q('.d-boton').classList.remove('pulsa')]); };
          const pon = (k, v) => { const s = q(`[data-v="${k}"]`); s.textContent = v; s.classList.add('cambia'); setTimeout(() => s.classList.remove('cambia'), 500); };
          let ms = 700;
          pulsa(ms); ev.push([ms, () => { marcarLinea(0); pon('lista', '["Luna", "Sol", "Vega"]'); }]);
          NOMBRES.forEach((n) => {
            ms += 1050; pulsa(ms); ev.push([ms, () => { marcarLinea(1); pon('item', `"${n}"`); }]);
            ms += 1050; pulsa(ms); ev.push([ms, () => { marcarLinea(2); const d = document.createElement('div'); d.textContent = `${V.saludo} ${n}`; q('.d-consola').append(d); }]);
          });
          ms += 1000; ev.push([ms, () => { marcarLinea(-1); sumarXP(15); }]);
          return ev;
        })(),
      },
      {
        dur: 6000,
        html: `<div class="d-repaso"><span class="d-chip">${t('Repaso de hoy', "Today's review")}</span>
          <div class="d-tarjeta"><div class="d-tarjeta-in"><div class="d-cara"><p>${t('¿Qué hace un bucle for?', 'What does a for loop do?')}<small>${t('Toca para ver la respuesta', 'Tap to see the answer')}</small></p></div>
          <div class="d-cara atras"><p>${t('Repite un bloque una vez por cada elemento', 'Repeats a block once for each item')}<small>${t('Volverá dentro de 3 días', 'Comes back in 3 days')}</small></p></div></div></div>
          <div class="d-semana">${(EN ? 'MTWTFSS' : 'LMXJVSD').split('').map((d) => `<span class="d-dia">${d}</span>`).join('')}</div></div>`,
        ev: [[1500, () => q('.d-tarjeta').classList.add('girada')],
          ...[0, 1, 2, 3, 4].map((i) => [2600 + i * 240, () => qa('.d-dia')[i].classList.add('on')]),
          [4000, () => sumarXP(5)]],
      },
    ];

    let paso = 0, t0 = 0, siguiente = 0, pausado = reduce, visible = false, rafId = 0, ultimo = 0;

    const ir = (i) => {
      paso = (i + ESCENAS.length) % ESCENAS.length;
      if (paso === 0) { xp = 120; xpEl.textContent = `⚡ ${xp} XP`; }
      t0 = 0; siguiente = 0;
      const nueva = document.createElement('div');
      nueva.className = 'demo-escena';
      nueva.innerHTML = ESCENAS[paso].html;
      cuerpo.querySelectorAll('.demo-escena').forEach((v) => { v.classList.remove('activa'); setTimeout(() => v.remove(), 500); });
      cuerpo.append(nueva);
      actual = nueva;
      requestAnimationFrame(() => nueva.classList.add('activa'));
      botones.forEach((b, j) => {
        b.classList.toggle('activo', j === paso);
        b.classList.toggle('hecho', j < paso);
        b.querySelector('.demo-barra i').style.setProperty('--p', j < paso ? 1 : 0);
      });
      if (pausado) avanzar(ESCENAS[paso].dur); // en pausa se ve la escena ya terminada
    };
    // Ejecuta los eventos hasta el instante t de la escena actual.
    const avanzar = (t) => {
      t0 = t;
      const { ev, dur } = ESCENAS[paso];
      while (siguiente < ev.length && ev[siguiente][0] <= t) {
        try { ev[siguiente][1](); } catch { /* escena cambiada a mitad */ }
        siguiente++;
      }
      botones[paso].querySelector('.demo-barra i').style.setProperty('--p', clamp(t / dur).toFixed(4));
    };
    const bucle = (ms) => {
      rafId = 0;
      if (pausado || !visible || document.hidden) return;
      const dt = Math.min(100, ms - (ultimo || ms)); ultimo = ms;
      avanzar(t0 + dt);
      if (t0 >= ESCENAS[paso].dur) ir(paso + 1);
      rafId = requestAnimationFrame(bucle);
    };
    const arrancar = () => { if (!rafId && !pausado && visible) { ultimo = 0; rafId = requestAnimationFrame(bucle); } };
    const ponPausa = (p) => {
      pausado = p;
      play.classList.toggle('pausado', p);
      play.setAttribute('aria-label', p ? demo.dataset.txtPlay : demo.dataset.txtPausa);
      if (!p) arrancar();
    };
    botones.forEach((b, j) => b.addEventListener('click', () => { ir(j); if (!reduce) ponPausa(false); }));
    play.addEventListener('click', () => { if (pausado && t0 >= ESCENAS[paso].dur) ir(paso + 1); ponPausa(!pausado); });
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; arrancar(); }, { threshold: 0.35 }).observe(demo);
    document.addEventListener('visibilitychange', arrancar);
    ponPausa(pausado);
    ir(0);
  }
})();
