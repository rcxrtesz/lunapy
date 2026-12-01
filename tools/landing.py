"""
Genera la landing pública de Moonix (español e inglés), el sitemap y comprueba robots.txt.

    python tools/landing.py           # escribe index.html, en/index.html y sitemap.xml
    python tools/landing.py --check   # falla si alguno está desactualizado
    python tools/landing.py --og      # rehace las imágenes para compartir (landing/og-es.png, og-en.png)

La landing es HTML con todo el texto dentro (lo que Google lee) y animaciones encima
(landing/landing.js y landing/landing.css). La app vive en app/.
Los textos de las dos versiones están aquí abajo, uno al lado del otro: al cambiar uno,
cambia el otro. Las cifras de los cursos se cuentan a mano (ver CURSOS) al ampliar un curso.
"""

import html
import json
import os
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
# Dirección pública. Si Moonix cambia de dominio, basta con cambiarla aquí y regenerar.
BASE = "https://moonix.lunadev.es/"

# Cifras de los cursos (lecciones / ejercicios). Python: 13 módulos.
CURSOS = [
    {"id": "python", "chip": "Py", "color": "#3776ab", "nombre": "Python", "lecciones": 40, "ejercicios": 165,
     "es": ("Tu primer lenguaje, desde cero", "Variables, decisiones, bucles, funciones, listas, diccionarios, archivos, excepciones y clases. Hasta un proyecto final."),
     "en": ("Your first language, from scratch", "Variables, decisions, loops, functions, lists, dictionaries, files, exceptions and classes. Up to a final project.")},
    {"id": "html", "chip": "HTML", "color": "#e34f26", "nombre": "HTML", "lecciones": 24, "ejercicios": 60,
     "es": ("La estructura de cualquier web", "Etiquetas, textos, enlaces, imágenes adaptables, tablas, formularios y accesibilidad, viendo tu página al momento."),
     "en": ("The structure of any website", "Tags, text, links, responsive images, tables, forms and accessibility, seeing your page as you type.")},
    {"id": "css", "chip": "CSS", "color": "#1572b6", "nombre": "CSS", "lecciones": 36, "ejercicios": 84,
     "es": ("Diseño que se adapta a todo", "Selectores, cajas, colores, tipografía, Flexbox, Grid, diseño adaptable, transiciones y animaciones."),
     "en": ("Design that fits everything", "Selectors, boxes, colours, typography, Flexbox, Grid, responsive design, transitions and animations.")},
    {"id": "js", "chip": "JS", "color": "#d4a017", "nombre": "JavaScript", "lecciones": 25, "ejercicios": 80,
     "es": ("Páginas que responden", "Lógica, funciones, arrays, objetos, JSON, el DOM, eventos, async y fetch. Terminas con una app completa."),
     "en": ("Pages that respond", "Logic, functions, arrays, objects, JSON, the DOM, events, async and fetch. You finish with a complete app.")},
]
LECCIONES = sum(c["lecciones"] for c in CURSOS)
EJERCICIOS = sum(c["ejercicios"] for c in CURSOS)

T = {
    "es": {
        "lang": "es", "locale": "es_ES", "pre": "", "url": BASE, "app": "app/",
        "title": "Moonix · Aprende a programar desde cero, gratis",
        "desc": f"Aprende Python, HTML, CSS y JavaScript desde cero pensando como programador: {LECCIONES} lecciones, {EJERCICIOS} ejercicios con corrección al momento, ejecución paso a paso y repaso espaciado. Gratis, sin registro y sin conexión.",
        "og_alt": "Moonix: aprende a programar pensando",
        "nav": [("#accion", "Cómo funciona"), ("#cursos", "Cursos"), ("#metodo", "Método"), ("#preguntas", "Preguntas")],
        "otro_idioma": ("en/", "EN", "English", "en"),
        "abrir": "Abrir Moonix", "continuar": "Continuar donde lo dejaste",
        "eyebrow": "Aprende a programar desde cero",
        "h1": 'Aprende a programar <em class="brillo">pensando</em>,<br class="solo-ancho"> no copiando.',
        "sub": "Lecciones cortas, ejercicios que se corrigen al momento y una forma de ver tu código ejecutarse línea a línea. Python, HTML, CSS y JavaScript, desde la primera línea.",
        "cta": "Empieza gratis", "cta2": "Ver cómo funciona",
        "notas": ["Gratis", "Sin registro", "Funciona sin conexión"],
        "desliza": "Desliza",
        "accion_eyebrow": "Moonix en acción",
        "accion_h2": 'De la idea al código que <em class="brillo">entiendes</em>, en cinco pasos.',
        "cifras": [(4, "cursos completos"), (LECCIONES, "lecciones"), (EJERCICIOS, "ejercicios con corrección")],
        "demo_pasos": [("Aprende la idea", "Una lección corta, con ejemplos que puedes ejecutar."),
                       ("Predice", "Antes de ejecutar, piensas qué va a pasar."),
                       ("Escribe", "Tu código, en un editor de verdad."),
                       ("Paso a paso", "Mira cada línea ejecutarse y cómo cambian las variables."),
                       ("Repasa", "Moonix te recuerda cada idea justo antes de olvidarla.")],
        "demo_pausa": "Pausar la demostración", "demo_play": "Reproducir la demostración",
        "frase": "Moonix no te da las respuestas: te enseña a encontrarlas. Primero piensas, luego programas, y entiendes cada línea que escribes.",
        "frase_eyebrow": "Por qué Moonix",
        "feat_eyebrow": "Todo en un solo lugar",
        "feat_h2": 'Herramientas pensadas para <em>aprender</em>, no para memorizar.',
        "feats": [
            ("tracer", "Ejecución paso a paso", "Avanza línea a línea y mira cómo cambia cada variable. Lo que antes era magia, ahora se ve."),
            ("pistas", "Pistas en cuatro niveles", "Orientación, razonamiento, pseudocódigo y ayuda técnica. Pides solo la ayuda que necesitas."),
            ("lab", "Laboratorio libre", "Un espacio para probar tus ideas sin miedo a romper nada."),
            ("repaso", "Repaso espaciado", "Cada concepto vuelve cuando estás a punto de olvidarlo, para que se quede."),
            ("asistente", "Asistente que explica", "Pregunta lo que no entiendas y te responde a tu nivel, sin darte la solución hecha."),
            ("offline", "Instalable y sin conexión", "Instálala en el móvil o el ordenador y sigue aprendiendo en el tren o sin wifi."),
            ("racha", "Progreso, nivel y racha", "Experiencia, objetivo diario y racha para mantener el ritmo."),
            ("comunidad", "Comunidad", "Perfil público, gente a la que seguir y un ranking amistoso."),
        ],
        "cursos_eyebrow": "Cursos",
        "cursos_h2": 'Cuatro lenguajes, <em class="brillo">un mismo método</em>.',
        "cursos_sub": "Empieza por el que quieras. Tu nivel, tu experiencia y tu racha se comparten entre todos.",
        "lecciones": "lecciones", "ejercicios": "ejercicios", "empezar_curso": "Empezar",
        "metodo_eyebrow": "El método",
        "metodo_h2": 'Pensamiento computacional, <em>de verdad</em>.',
        "metodo_sub": "Programar no es escribir código: es resolver problemas. Moonix entrena las cinco habilidades que usa cualquier programador.",
        "metodo": [("Descomponer", "Partir un problema grande en pasos pequeños que sí sabes resolver."),
                   ("Reconocer patrones", "Ver lo que se repite para resolverlo una sola vez."),
                   ("Abstraer", "Quedarte con lo importante y dar nombre a las ideas."),
                   ("Diseñar el algoritmo", "Escribir los pasos en orden, primero en pseudocódigo."),
                   ("Depurar", "Leer los errores sin miedo y corregirlos con método.")],
        "faq_eyebrow": "Preguntas frecuentes",
        "faq_h2": "Lo que nos preguntan antes de empezar.",
        "faq": [
            ("¿Moonix es gratis?", "Sí. Todos los cursos, ejercicios y herramientas son gratuitos y no tienes que registrarte para empezar."),
            ("¿Necesito saber algo antes?", "No. Los cursos empiezan desde cero y explican cada idea con ejemplos que puedes ejecutar. Si ya sabes algo, puedes saltar a cualquier lección del mapa."),
            ("¿Tengo que instalar algo?", "No. Moonix funciona en el navegador: Python, HTML, CSS y JavaScript se ejecutan dentro de la propia página. Si quieres, puedes instalarla como app en el móvil o el ordenador."),
            ("¿Funciona sin conexión?", "Sí. Una vez abierta, Moonix guarda todo lo necesario en tu dispositivo y sigue funcionando sin internet."),
            ("¿Para qué sirve crear una cuenta?", "Para guardar tu progreso en la nube y seguir en otro dispositivo, y para tener perfil en la comunidad. Sin cuenta, el progreso se guarda en tu navegador."),
            ("¿Qué lenguaje aprendo primero?", "Si nunca has programado, Python: es el más fácil de leer. Si te interesa la web, empieza por HTML, sigue con CSS y termina con JavaScript."),
            ("¿Está en inglés?", "Sí. Toda la app y todos los cursos están en español y en inglés."),
        ],
        "final_h2": 'Tu primera línea de código está a <em class="brillo">un clic</em>.',
        "final_sub": "Sin registro, sin instalar nada y sin pagar. Abre Moonix y empieza.",
        "pie_hecho": "Hecho con cariño por",
        "pie_enlaces": [("#cursos", "Cursos"), ("#metodo", "Método"), ("#preguntas", "Preguntas frecuentes")],
        "noscript": "Las animaciones necesitan JavaScript, pero todo el contenido está aquí.",
        "saltar": "Saltar al contenido", "intro_saltar": "Saltar",
    },
    "en": {
        "lang": "en", "locale": "en_GB", "pre": "../", "url": BASE + "en/", "app": "../app/",
        "title": "Moonix · Learn to code from scratch, for free",
        "desc": f"Learn Python, HTML, CSS and JavaScript from scratch by thinking like a programmer: {LECCIONES} lessons, {EJERCICIOS} exercises with instant feedback, step-by-step execution and spaced review. Free, no sign-up, works offline.",
        "og_alt": "Moonix: learn to code by thinking",
        "nav": [("#accion", "How it works"), ("#cursos", "Courses"), ("#metodo", "Method"), ("#preguntas", "FAQ")],
        "otro_idioma": ("../", "ES", "Español", "es"),
        "abrir": "Open Moonix", "continuar": "Pick up where you left off",
        "eyebrow": "Learn to code from scratch",
        "h1": 'Learn to code by <em class="brillo">thinking</em>,<br class="solo-ancho"> not copying.',
        "sub": "Short lessons, exercises with instant feedback and a way to watch your code run line by line. Python, HTML, CSS and JavaScript, from your very first line.",
        "cta": "Start for free", "cta2": "See how it works",
        "notas": ["Free", "No sign-up", "Works offline"],
        "desliza": "Scroll",
        "accion_eyebrow": "Moonix in action",
        "accion_h2": 'From the idea to code you <em class="brillo">understand</em>, in five steps.',
        "cifras": [(4, "complete courses"), (LECCIONES, "lessons"), (EJERCICIOS, "exercises with feedback")],
        "demo_pasos": [("Learn the idea", "A short lesson, with examples you can run."),
                       ("Predict", "Before running, you think about what will happen."),
                       ("Write", "Your code, in a real editor."),
                       ("Step by step", "Watch each line run and how the variables change."),
                       ("Review", "Moonix brings each idea back right before you forget it.")],
        "demo_pausa": "Pause the demo", "demo_play": "Play the demo",
        "frase": "Moonix doesn't hand you the answers: it teaches you to find them. First you think, then you code, and you understand every line you write.",
        "frase_eyebrow": "Why Moonix",
        "feat_eyebrow": "All in one place",
        "feat_h2": 'Tools built for <em>learning</em>, not memorising.',
        "feats": [
            ("tracer", "Step-by-step execution", "Move line by line and watch every variable change. What felt like magic becomes visible."),
            ("pistas", "Hints in four levels", "Orientation, reasoning, pseudocode and technical help. You only ask for the help you need."),
            ("lab", "Free lab", "A space to try out your ideas without fear of breaking anything."),
            ("repaso", "Spaced review", "Each concept comes back just as you're about to forget it, so it sticks."),
            ("asistente", "An assistant that explains", "Ask whatever you don't understand and get an answer at your level, without the solution handed to you."),
            ("offline", "Installable and offline", "Install it on your phone or computer and keep learning on the train or without wifi."),
            ("racha", "Progress, level and streak", "Experience, a daily goal and a streak to keep you going."),
            ("comunidad", "Community", "A public profile, people to follow and a friendly leaderboard."),
        ],
        "cursos_eyebrow": "Courses",
        "cursos_h2": 'Four languages, <em class="brillo">one method</em>.',
        "cursos_sub": "Start with whichever you like. Your level, experience and streak are shared across all of them.",
        "lecciones": "lessons", "ejercicios": "exercises", "empezar_curso": "Start",
        "metodo_eyebrow": "The method",
        "metodo_h2": 'Computational thinking, <em>for real</em>.',
        "metodo_sub": "Programming isn't writing code: it's solving problems. Moonix trains the five skills every programmer uses.",
        "metodo": [("Decompose", "Split a big problem into small steps you do know how to solve."),
                   ("Spot patterns", "See what repeats so you solve it only once."),
                   ("Abstract", "Keep what matters and give ideas a name."),
                   ("Design the algorithm", "Write the steps in order, first in pseudocode."),
                   ("Debug", "Read errors without fear and fix them methodically.")],
        "faq_eyebrow": "FAQ",
        "faq_h2": "What people ask before starting.",
        "faq": [
            ("Is Moonix free?", "Yes. Every course, exercise and tool is free, and you don't need to sign up to start."),
            ("Do I need to know anything first?", "No. The courses start from scratch and explain each idea with examples you can run. If you already know some, you can jump to any lesson on the map."),
            ("Do I have to install anything?", "No. Moonix runs in your browser: Python, HTML, CSS and JavaScript run inside the page itself. If you like, you can install it as an app on your phone or computer."),
            ("Does it work offline?", "Yes. Once opened, Moonix saves everything it needs on your device and keeps working without internet."),
            ("Why create an account?", "To keep your progress in the cloud and carry on from another device, and to have a community profile. Without an account, progress is saved in your browser."),
            ("Which language should I learn first?", "If you've never programmed, Python: it's the easiest to read. If you're into the web, start with HTML, then CSS and finish with JavaScript."),
            ("Is it in Spanish too?", "Yes. The whole app and every course are available in English and Spanish."),
        ],
        "final_h2": 'Your first line of code is <em class="brillo">one click</em> away.',
        "final_sub": "No sign-up, nothing to install and nothing to pay. Open Moonix and start.",
        "pie_hecho": "Made with care by",
        "pie_enlaces": [("#cursos", "Courses"), ("#metodo", "Method"), ("#preguntas", "FAQ")],
        "noscript": "Animations need JavaScript, but all the content is here.",
        "saltar": "Skip to content", "intro_saltar": "Skip",
    },
}

# Iconos de trazo (24×24), en el mismo estilo que los de la app.
ICONOS = {
    "tracer": '<path d="M5 4h14M5 9h9M5 14h12M5 19h7"/><path d="M2 9l1.5 0" stroke-width="3"/>',
    "pistas": '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V17h5v-1.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
    "lab": '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/><path d="M7.5 15h9"/>',
    "repaso": '<path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/>',
    "asistente": '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01" stroke-width="2.6"/>',
    "offline": '<path d="M12 18h.01" stroke-width="3"/><path d="M8.5 14.5a5 5 0 0 1 7 0M5 11a10 10 0 0 1 14 0M2 7.5a15 15 0 0 1 20 0"/>',
    "racha": '<path d="M12 22c4 0 7-2.7 7-7 0-4-3-6.5-4-10-2 2-2.5 4-2.5 5.5C11 9 10 7.5 10 5c-3 2.5-5 6-5 10 0 4.3 3 7 7 7z"/>',
    "comunidad": '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14a6.5 6.5 0 0 1 3 6"/>',
}
LUNA = '<svg class="marca-luna" viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="lg-luna{n}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0d9ff"/><stop offset="1" stop-color="#b48ef0"/></linearGradient></defs><path d="M21.5 4.2A12 12 0 1 0 27.8 21 9.6 9.6 0 1 1 21.5 4.2z" fill="url(#lg-luna{n})"/><circle cx="25" cy="7" r="1.3" fill="#f0abfc"/></svg>'


def e(s):
    return html.escape(s, quote=True)


def icono(nombre):
    return f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{ICONOS[nombre]}</svg>'


def flecha():
    return '<svg class="flecha" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'


def datos_estructurados(t):
    otro = "en" if t["lang"] == "es" else "es"
    grafo = [
        {"@type": "WebSite", "@id": BASE + "#web", "url": t["url"], "name": "Moonix", "inLanguage": t["lang"],
         "description": t["desc"], "publisher": {"@id": BASE + "#lunadev"}},
        {"@type": "Organization", "@id": BASE + "#lunadev", "name": "Lunadev", "url": "https://lunadev.es/",
         "logo": BASE + "icons/icon-512.png"},
        {"@type": "WebApplication", "name": "Moonix", "url": BASE + "app/", "applicationCategory": "EducationalApplication",
         "operatingSystem": "Web, Android, iOS, Windows, macOS", "inLanguage": [t["lang"], otro],
         "offers": {"@type": "Offer", "price": "0", "priceCurrency": "EUR"}, "description": t["desc"]},
    ]
    for c in CURSOS:
        sub, desc = c[t["lang"]]
        grafo.append({
            "@type": "Course", "name": f"{c['nombre']} · {sub}", "description": desc, "inLanguage": t["lang"],
            "url": f"{BASE}app/?curso={c['id']}", "provider": {"@id": BASE + "#lunadev"}, "isAccessibleForFree": True,
            "educationalLevel": "Beginner",
            "offers": {"@type": "Offer", "category": "Free", "price": "0", "priceCurrency": "EUR"},
            "hasCourseInstance": {"@type": "CourseInstance", "courseMode": "Online", "courseWorkload": f"PT{c['lecciones']}H"},
        })
    grafo.append({"@type": "FAQPage", "mainEntity": [
        {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in t["faq"]]})
    return json.dumps({"@context": "https://schema.org", "@graph": grafo}, ensure_ascii=False, separators=(",", ":"))


def pagina(t):
    p, app = t["pre"], t["app"]
    otro_href, otro_corto, otro_largo, otro_lang = t["otro_idioma"]
    nav = "".join(f'<a href="{h}">{e(x)}</a>' for h, x in t["nav"])
    notas = "".join(f"<li>{e(n)}</li>" for n in t["notas"])
    cifras = "".join(
        f'<div class="cifra" data-revela><dt>{e(txt)}</dt><dd data-cuenta="{n}">{n}</dd></div>' for n, txt in t["cifras"])
    pasos = "".join(
        f'<li><button type="button" class="demo-paso" data-paso="{i}" aria-controls="demo-ventana"><span class="demo-barra"><i></i></span>'
        f'<b>{e(nom)}</b><span class="demo-paso-txt">{e(txt)}</span></button></li>'
        for i, (nom, txt) in enumerate(t["demo_pasos"]))
    feats = "".join(
        f'<article class="feat feat-{k}" data-revela data-inclina><span class="feat-icono">{icono(k)}</span>'
        f'<h3>{e(h)}</h3><p>{e(txt)}</p><div class="feat-anim" aria-hidden="true"></div></article>'
        for k, h, txt in t["feats"])
    cursos = "".join(
        f'<a class="curso" href="{app}?curso={c["id"]}" style="--c:{c["color"]}" data-revela data-inclina>'
        f'<span class="curso-chip">{c["chip"]}</span><h3>{c["nombre"]}<small>{e(c[t["lang"]][0])}</small></h3>'
        f'<p>{e(c[t["lang"]][1])}</p>'
        f'<div class="curso-pie"><span><b>{c["lecciones"]}</b> {t["lecciones"]}</span><span><b>{c["ejercicios"]}</b> {t["ejercicios"]}</span>'
        f'<span class="curso-ir">{e(t["empezar_curso"])} {flecha()}</span></div></a>'
        for c in CURSOS)
    metodo = "".join(
        f'<li data-revela><span class="metodo-num">{i + 1:02d}</span><div><h3>{e(h)}</h3><p>{e(txt)}</p></div></li>'
        for i, (h, txt) in enumerate(t["metodo"]))
    faq = "".join(
        f'<details data-revela><summary>{e(q)}<span class="faq-mas" aria-hidden="true"></span></summary><p>{e(a)}</p></details>'
        for q, a in t["faq"])
    pie = "".join(f'<a href="{h}">{e(x)}</a>' for h, x in t["pie_enlaces"])
    url_es, url_en = BASE, BASE + "en/"
    return f"""<!doctype html>
<html lang="{t['lang']}" class="sin-js">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>{e(t['title'])}</title>
  <meta name="description" content="{e(t['desc'])}" />
  <script>
    // Enlaces antiguos a la app (moonix.lunadev.es/#/…: correos, marcadores, la mudanza): a app/.
    if (/^#\\//.test(location.hash)) location.replace('{app}' + location.search + location.hash);
    document.documentElement.className = 'js';
  </script>
  <!-- Generado por tools/landing.py: no editar a mano. -->
  <link rel="canonical" href="{t['url']}" />
  <link rel="alternate" hreflang="es" href="{url_es}" />
  <link rel="alternate" hreflang="en" href="{url_en}" />
  <link rel="alternate" hreflang="x-default" href="{url_es}" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <meta name="author" content="Lunadev" />
  <meta name="theme-color" content="#0e0b14" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Moonix" />
  <meta property="og:locale" content="{t['locale']}" />
  <meta property="og:url" content="{t['url']}" />
  <meta property="og:title" content="{e(t['title'])}" />
  <meta property="og:description" content="{e(t['desc'])}" />
  <meta property="og:image" content="{BASE}landing/og-{t['lang']}.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="{e(t['og_alt'])}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="{e(t['title'])}" />
  <meta name="twitter:description" content="{e(t['desc'])}" />
  <meta name="twitter:image" content="{BASE}landing/og-{t['lang']}.png" />
  <link rel="icon" href="{p}icons/favicon.png" type="image/png" sizes="64x64" />
  <link rel="icon" href="{p}icons/icon-192.png" type="image/png" sizes="192x192" />
  <link rel="apple-touch-icon" href="{p}icons/apple-touch-icon.png" />
  <link rel="preload" href="{p}vendor/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="stylesheet" href="{p}landing/landing.css" />
  <script type="application/ld+json">{datos_estructurados(t)}</script>
</head>
<body>
  <a class="saltar" href="#contenido">{e(t['saltar'])}</a>

  <div class="intro" id="intro" aria-hidden="true">
    <div class="intro-cielo"></div>
    <div class="intro-centro">{LUNA.format(n="i")}<span class="intro-nombre">{''.join(f'<i style="--i:{i}">{ch}</i>' for i, ch in enumerate('Moonix'))}</span></div>
    <button type="button" class="intro-saltar" tabindex="-1">{e(t['intro_saltar'])}</button>
  </div>

  <header class="nav" id="nav">
    <a class="marca" href="#contenido" aria-label="Moonix">{LUNA.format(n="n")}<span>Moonix</span></a>
    <nav class="nav-enlaces" aria-label="{'Secciones' if t['lang'] == 'es' else 'Sections'}">{nav}</nav>
    <div class="nav-acciones">
      <a class="nav-idioma" href="{otro_href}" hreflang="{otro_lang}" lang="{otro_lang}" title="{otro_largo}">{otro_corto}</a>
      <a class="boton boton-claro boton-sm" href="{app}" data-cta>{e(t['abrir'])} {flecha()}</a>
    </div>
  </header>

  <main id="contenido">
    <section class="hero" aria-labelledby="hero-titulo">
      <canvas class="cielo" data-cielo aria-hidden="true"></canvas>
      <div class="hero-luna" aria-hidden="true"><span></span></div>
      <div class="chips" aria-hidden="true">
        <span class="chip-archivo" style="--x:6%;--y:15%;--d:0s" data-par="1.2"><b style="background:#3776ab">Py</b>hola.py</span>
        <span class="chip-archivo" style="--x:80%;--y:18%;--d:-2s" data-par="0.8"><b style="background:#e34f26">HTML</b>index.html</span>
        <span class="chip-archivo" style="--x:7%;--y:82%;--d:-4s" data-par="0.6"><b style="background:#1572b6">CSS</b>estilos.css</span>
        <span class="chip-archivo" style="--x:82%;--y:84%;--d:-1s" data-par="1"><b style="background:#d4a017">JS</b>app.js</span>
      </div>
      <div class="hero-texto">
        <p class="eyebrow" data-entra="0">{e(t['eyebrow'])}</p>
        <h1 id="hero-titulo" data-entra="1">{t['h1']}</h1>
        <p class="hero-sub" data-entra="2">{e(t['sub'])}</p>
        <div class="hero-ctas" data-entra="3">
          <a class="boton boton-luz" href="{app}" data-cta data-cta-continuar="{e(t['continuar'])}">{e(t['cta'])} {flecha()}</a>
          <a class="boton boton-fantasma" href="#accion">{e(t['cta2'])}</a>
        </div>
        <ul class="hero-notas" data-entra="4">{notas}</ul>
      </div>
      <a class="desliza" href="#accion" aria-hidden="true" tabindex="-1">{e(t['desliza'])}<i></i></a>
      <noscript><p class="aviso-nojs">{e(t['noscript'])}</p></noscript>
    </section>

    <section class="capa capa-tinta" id="accion" aria-labelledby="accion-titulo">
      <div class="contenedor">
        <p class="eyebrow" data-revela>{e(t['accion_eyebrow'])}</p>
        <div class="accion-cabecera">
          <h2 id="accion-titulo" data-revela>{t['accion_h2']}</h2>
          <dl class="cifras">{cifras}</dl>
        </div>
        <div class="demo" data-demo data-revela data-txt-pausa="{e(t['demo_pausa'])}" data-txt-play="{e(t['demo_play'])}">
          <div class="demo-ventana" id="demo-ventana" aria-hidden="true">
            <div class="demo-barra-sup"><span class="puntos"><i></i><i></i><i></i></span><span class="demo-titulo">moonix · python</span><span class="demo-xp" data-demo-xp>⚡ 120 XP</span></div>
            <div class="demo-cuerpo" data-demo-cuerpo></div>
          </div>
          <div class="demo-controles">
            <button type="button" class="demo-play" data-demo-play aria-label="{e(t['demo_pausa'])}"><span></span></button>
            <ol class="demo-pasos">{pasos}</ol>
          </div>
        </div>
      </div>
    </section>

    <section class="capa capa-violeta" aria-labelledby="frase-eyebrow">
      <div class="contenedor estrecho">
        <p class="eyebrow centro" id="frase-eyebrow">{e(t['frase_eyebrow'])}</p>
        <p class="frase" data-frase>{e(t['frase'])}</p>
      </div>
    </section>

    <section class="capa capa-crema" aria-labelledby="feat-titulo">
      <div class="contenedor">
        <p class="eyebrow" data-revela>{e(t['feat_eyebrow'])}</p>
        <h2 id="feat-titulo" data-revela>{t['feat_h2']}</h2>
        <div class="feats">{feats}</div>
      </div>
    </section>

    <section class="capa capa-tinta" id="cursos" aria-labelledby="cursos-titulo">
      <div class="contenedor">
        <p class="eyebrow" data-revela>{e(t['cursos_eyebrow'])}</p>
        <h2 id="cursos-titulo" data-revela>{t['cursos_h2']}</h2>
        <p class="seccion-sub" data-revela>{e(t['cursos_sub'])}</p>
        <div class="cursos">{cursos}</div>
      </div>
    </section>

    <section class="capa capa-crema" id="metodo" aria-labelledby="metodo-titulo">
      <div class="contenedor metodo">
        <div class="metodo-intro">
          <p class="eyebrow" data-revela>{e(t['metodo_eyebrow'])}</p>
          <h2 id="metodo-titulo" data-revela>{t['metodo_h2']}</h2>
          <p class="seccion-sub" data-revela>{e(t['metodo_sub'])}</p>
        </div>
        <ol class="metodo-pasos" data-linea>{metodo}</ol>
      </div>
    </section>

    <section class="capa capa-lila" id="preguntas" aria-labelledby="faq-titulo">
      <div class="contenedor estrecho">
        <p class="eyebrow centro" data-revela>{e(t['faq_eyebrow'])}</p>
        <h2 id="faq-titulo" class="centro" data-revela>{e(t['faq_h2'])}</h2>
        <div class="faq">{faq}</div>
      </div>
    </section>

    <section class="capa capa-noche final" aria-labelledby="final-titulo">
      <canvas class="cielo" data-cielo aria-hidden="true"></canvas>
      <div class="final-luna" data-luna-sube aria-hidden="true"></div>
      <div class="contenedor estrecho centro">
        <h2 id="final-titulo" data-revela>{t['final_h2']}</h2>
        <p class="seccion-sub" data-revela>{e(t['final_sub'])}</p>
        <a class="boton boton-luz boton-grande" href="{app}" data-cta data-cta-continuar="{e(t['continuar'])}" data-revela>{e(t['cta'])} {flecha()}</a>
      </div>
    </section>
  </main>

  <footer class="pie">
    <div class="contenedor pie-fila">
      <a class="marca" href="#contenido">{LUNA.format(n="p")}<span>Moonix</span></a>
      <nav class="pie-enlaces" aria-label="{'Pie' if t['lang'] == 'es' else 'Footer'}">{pie}<a href="{otro_href}" hreflang="{otro_lang}" lang="{otro_lang}">{otro_largo}</a></nav>
      <p>{e(t['pie_hecho'])} <a href="https://lunadev.es/">Lunadev</a> · © 2026</p>
    </div>
  </footer>

  <a class="flotante" href="{app}" data-flotante data-cta data-cta-continuar="{e(t['continuar'])}">{e(t['cta'])} <span>{flecha()}</span></a>

  <script src="{p}landing/landing.js" defer></script>
</body>
</html>
"""


def sitemap():
    filas = []
    for url in (BASE, BASE + "en/"):
        filas.append(
            f"  <url>\n    <loc>{url}</loc>\n"
            f'    <xhtml:link rel="alternate" hreflang="es" href="{BASE}"/>\n'
            f'    <xhtml:link rel="alternate" hreflang="en" href="{BASE}en/"/>\n'
            f'    <xhtml:link rel="alternate" hreflang="x-default" href="{BASE}"/>\n  </url>')
    return ('<?xml version="1.0" encoding="UTF-8"?>\n'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
            + "\n".join(filas) + "\n</urlset>\n")


SALIDAS = {
    "index.html": lambda: pagina(T["es"]),
    "en/index.html": lambda: pagina(T["en"]),
    "sitemap.xml": sitemap,
}


def imagenes_og():
    """Imagen de 1200×630 para redes y mensajería (necesita Pillow y una fuente del sistema)."""
    import math
    import random
    from PIL import Image, ImageDraw, ImageFilter, ImageFont
    fuente = lambda nombre, t: ImageFont.truetype(os.path.join(os.environ.get("WINDIR", "C:/Windows"), "Fonts", nombre), t)
    W, H = 1200, 630
    textos = {"es": ("Aprende a programar", "pensando.", "Python · HTML · CSS · JavaScript — gratis y sin registro"),
              "en": ("Learn to code", "by thinking.", "Python · HTML · CSS · JavaScript — free, no sign-up")}
    for lang, (l1, l2, pie) in textos.items():
        img = Image.new("RGB", (W, H), "#0e0b14")
        fondo = Image.new("RGB", (W, H))
        d = ImageDraw.Draw(fondo)
        for y in range(H):  # degradado vertical noche → violeta
            k = y / H
            d.line([(0, y), (W, y)], fill=(int(14 + 30 * k), int(11 + 12 * k), int(20 + 50 * k)))
        img.paste(fondo)
        brillo = Image.new("L", (W, H), 0)
        ImageDraw.Draw(brillo).ellipse((760, -160, 1320, 400), fill=150)
        img.paste(Image.new("RGB", (W, H), "#7a4cc2"), mask=brillo.filter(ImageFilter.GaussianBlur(90)))
        d = ImageDraw.Draw(img)
        rnd = random.Random(7)
        for _ in range(170):
            x, y, r = rnd.randrange(W), rnd.randrange(H), rnd.choice((1, 1, 1, 2))
            c = rnd.randrange(120, 255)
            d.ellipse((x - r, y - r, x + r, y + r), fill=(c, int(c * .92), 255) if rnd.random() > .12 else (240, 171, 252))
        # Luna creciente
        luna = Image.new("L", (W, H), 0)
        dl = ImageDraw.Draw(luna)
        dl.ellipse((860, 70, 1100, 310), fill=255)
        dl.ellipse((930, 30, 1150, 250), fill=0)
        color = Image.new("RGB", (W, H), "#d9c2fa")
        img.paste(Image.new("RGB", (W, H), "#b48ef0"), mask=luna.filter(ImageFilter.GaussianBlur(26)).point(lambda v: int(v * .6)))
        img.paste(color, mask=luna)
        d = ImageDraw.Draw(img)
        d.text((84, 86), "Moonix", font=fuente("segoeuib.ttf", 46), fill="#ffffff")
        d.text((84, 214), l1, font=fuente("segoeuib.ttf", 84), fill="#ffffff")
        d.text((84, 312), l2, font=fuente("segoeuib.ttf", 84), fill="#d4b4fb")
        d.text((86, 470), pie, font=fuente("segoeui.ttf", 32), fill="#b9afc8")
        d.rounded_rectangle((84, 540, 84 + 8 * math.pi * 10, 548), radius=4, fill="#c39cf2")
        ruta = os.path.join(ROOT, "landing", f"og-{lang}.png")
        img.save(ruta, optimize=True)
        print("escrito", os.path.relpath(ruta, ROOT))


def main():
    if "--og" in sys.argv:
        imagenes_og()
        return
    check = "--check" in sys.argv
    mal = []
    for rel, gen in SALIDAS.items():
        ruta = os.path.join(ROOT, rel)
        texto = gen()
        if check:
            actual = open(ruta, encoding="utf-8").read().replace("\r\n", "\n") if os.path.exists(ruta) else ""
            if actual != texto:
                mal.append(rel)
            continue
        os.makedirs(os.path.dirname(ruta), exist_ok=True)
        with open(ruta, "w", encoding="utf-8", newline="\n") as f:
            f.write(texto)
        print("escrito", rel)
    if mal:
        sys.exit("Desactualizado: " + ", ".join(mal) + " (ejecuta python tools/landing.py)")
    if check:
        print("landing al día")


if __name__ == "__main__":
    main()
