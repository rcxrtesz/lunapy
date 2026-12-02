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

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import paginas_cursos  # noqa: E402  (páginas de cada curso y lección)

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
# Las lecciones se cuentan del contenido real de cada curso; los ejercicios, a mano (arriba).
for _c in CURSOS:
    _c["lecciones"] = paginas_cursos.num_lecciones(_c["id"])
LECCIONES = sum(c["lecciones"] for c in CURSOS)
EJERCICIOS = sum(c["ejercicios"] for c in CURSOS)


NOMBRES_CURSOS = [c["nombre"] for c in CURSOS]


def lista(nombres, y):
    return ", ".join(nombres[:-1]) + f" {y} " + nombres[-1] if len(nombres) > 1 else nombres[0]


T = {
    "es": {
        "lang": "es", "locale": "es_ES", "pre": "", "url": BASE, "app": "app/",
        "title": "Moonix · Aprende a programar desde cero",
        "desc": f"Aprende a programar desde cero entendiendo cada línea: {lista(NOMBRES_CURSOS, 'y')}. Lecciones cortas, ejercicios con corrección al momento, ejecución paso a paso y repaso espaciado. Gratis, sin registro y sin conexión.",
        "og_alt": "Moonix: entiende, luego programa",
        "marca_sub": "Aprende a programar pensando",
        "nav": [("#app", "Así es Moonix"), ("#cursos", "Cursos"), ("#metodo", "Método"), ("#preguntas", "Preguntas")],
        "otro_idioma": ("en/", "EN", "English", "en"),
        "abrir": "Abrir Moonix", "continuar": "Continuar donde lo dejaste",
        "splash": "Arrancando motores",
        "hero_mod": "Aprende a programar desde cero",
        "h1": 'Entiende.<br> <span class="h1-luego">Luego programa.</span>',
        "sub": "Lecciones cortas, ejercicios que se corrigen al momento y tu código ejecutándose línea a línea. Para aprender a programar desde la primera línea, a tu ritmo.",
        "cta": "Empieza a aprender", "cta2": "Ver cómo es",
        "notas": ["Sin registro", "Funciona sin conexión", "En español e inglés"],
        "hero_codigo": ['idea = "entender"', 'codigo = programar(idea)', 'print("¡Ahora sí!")'],
        "stats": [("libro", LECCIONES, "lecciones", "cortas y con ejemplos que ejecutas"),
                  ("diana", EJERCICIOS, "ejercicios", "con corrección al momento"),
                  ("wifi", None, "Sin conexión", "instálala y aprende en cualquier sitio")],
        "app_eyebrow": "Así es Moonix",
        "app_h2": "Conoce la App.",
        "app_sub": "Todo lo que contiene Moonix.",
        "pantallas": [
            ("inicio", "Tu día, de un vistazo", "Retoma la lección, mira tu racha y tu objetivo diario, y lo que toca repasar hoy."),
            ("leccion", "Lecciones que se entienden", "Explicaciones cortas, ejemplos que ejecutas y preguntas para comprobar que lo has entendido."),
            ("desafio", "Desafíos con corrección", "Escribe, ejecuta y comprueba. Si te atascas, pide pistas por niveles."),
            ("lab", "Laboratorio libre", "Tu espacio para probar código, con chuleta y ejecución paso a paso."),
            ("mapa", "Todo el curso en un mapa", "Módulos ordenados de cero a intermedio, con tu avance en cada uno."),
            ("progreso", "Tu progreso, con datos reales", "Qué dominas, qué toca reforzar y dónde fallas más."),
        ],
        "alt_pantalla": "Captura de Moonix: ",
        "luna_nombre": "Lunakiri", "luna_rol": "tu asistente en Moonix",
        "frase": "Moonix no te da las respuestas: te enseña a encontrarlas. Primero entiendes, luego programas, y sabes qué hace cada línea que escribes.",
        "feat_eyebrow": "Todo en un solo lugar",
        "feat_h2": "Herramientas para entender, no para memorizar.",
        "feats": [
            ("tracer", "lila", "Ejecución paso a paso", "Avanza línea a línea y mira cómo cambia cada variable."),
            ("pistas", "ambar", "Pistas en cuatro niveles", "Orientación, razonamiento, pseudocódigo y ayuda técnica."),
            ("lab", "verde", "Laboratorio libre", "Prueba tus ideas sin miedo a romper nada."),
            ("repaso", "lila", "Repaso espaciado", "Cada idea vuelve justo antes de que la olvides."),
            ("asistente", "rosa", "Lunakiri te explica", "Pregúntale lo que no entiendas y te responde a tu nivel."),
            ("offline", "azul", "Sin conexión", "Instálala en el móvil o el ordenador y sigue sin internet."),
            ("racha", "naranja", "Racha y objetivo diario", "Experiencia, niveles y racha para mantener el ritmo."),
            ("comunidad", "azul", "Comunidad", "Perfil público, gente a la que seguir y ranking."),
        ],
        "movil_eyebrow": "Donde quieras",
        "movil_h2": "En el móvil, en el ordenador y sin conexión.",
        "movil_puntos": ["Instálala como una app más, desde el navegador.", "Sigue funcionando sin internet: en el tren, en clase o sin wifi.", "Con cuenta, tu progreso viaja contigo de un dispositivo a otro."],
        "movil_alt": "Moonix en un móvil, en modo oscuro",
        "cursos_eyebrow": "Cursos",
        "cursos_h2": "Un mismo método para cada lenguaje.",
        "cursos_sub": "Empieza por el que quieras. Tu nivel, tu experiencia y tu racha se comparten entre todos.",
        "lecciones": "lecciones", "ejercicios": "ejercicios", "empezar_curso": "Empezar", "ver_curso": "Ver el curso",
        "pronto": ("Más lenguajes en camino", "Moonix sigue creciendo: pronto habrá nuevos cursos con el mismo método."),
        "metodo_eyebrow": "El método",
        "metodo_h2": "Pensamiento computacional, de verdad.",
        "metodo_sub": "Programar no es escribir código: es resolver problemas. Moonix entrena las cinco habilidades que usa cualquier programador.",
        "metodo": [("Descomponer", "Partir un problema grande en pasos pequeños que sí sabes resolver."),
                   ("Reconocer patrones", "Ver lo que se repite para resolverlo una sola vez."),
                   ("Abstraer", "Quedarte con lo importante y dar nombre a las ideas."),
                   ("Diseñar el algoritmo", "Escribir los pasos en orden, primero en pseudocódigo."),
                   ("Depurar", "Leer los errores sin miedo y corregirlos con método.")],
        "faq_eyebrow": "Preguntas frecuentes",
        "faq_h2": "Lo que nos preguntan antes de empezar.",
        "faq": [
            ("¿Cuánto cuesta Moonix?", "Nada. Moonix es gratuito: todos los cursos, ejercicios y herramientas, sin planes de pago. Ni siquiera tienes que registrarte para empezar."),
            ("¿Necesito saber algo antes?", "No. Los cursos empiezan desde cero y explican cada idea con ejemplos que puedes ejecutar. Si ya sabes algo, puedes saltar a cualquier lección del mapa."),
            ("¿Tengo que instalar algo?", "No. Moonix funciona en el navegador: el código se ejecuta dentro de la propia página. Si quieres, puedes instalarla como app en el móvil o el ordenador."),
            ("¿Funciona sin conexión?", "Sí. Una vez abierta, Moonix guarda todo lo necesario en tu dispositivo y sigue funcionando sin internet."),
            ("¿Para qué sirve crear una cuenta?", "Para guardar tu progreso en la nube y seguir en otro dispositivo, y para tener perfil en la comunidad. Sin cuenta, el progreso se guarda en tu navegador."),
            ("¿Por qué lenguaje empiezo?", "Si nunca has programado, por Python: es el más fácil de leer. Si te interesa la web, empieza por HTML y sigue con CSS y JavaScript."),
            ("¿Está en inglés?", "La app está en español y en inglés, y el curso de Python también. Los cursos de HTML, CSS y JavaScript, de momento, solo en español."),
        ],
        "final_h2": "¿Arrancamos?",
        "final_sub": "Sin registro y sin instalar nada. Abre Moonix y escribe tu primera línea.",
        "pie_hecho": "Hecho por",
        "pie_enlaces": [("#app", "Así es Moonix"), ("#cursos", "Cursos"), ("#metodo", "Método"), ("#preguntas", "Preguntas frecuentes")],
        "noscript": "Las animaciones necesitan JavaScript, pero todo el contenido está aquí.",
        "saltar": "Saltar al contenido", "pausa": "Pausar el pase de pantallas", "play": "Reanudar el pase de pantallas",
    },
    "en": {
        "lang": "en", "locale": "en_GB", "pre": "../", "url": BASE + "en/", "app": "../app/",
        "title": "Moonix · Learn to code from scratch",
        "desc": f"Learn to code from scratch by understanding every line: {lista(NOMBRES_CURSOS, 'and')}. Short lessons, exercises with instant feedback, step-by-step execution and spaced review. Free, no sign-up, works offline.",
        "og_alt": "Moonix: understand, then code",
        "marca_sub": "Learn to code by thinking",
        "nav": [("#app", "See Moonix"), ("#cursos", "Courses"), ("#metodo", "Method"), ("#preguntas", "FAQ")],
        "otro_idioma": ("../", "ES", "Español", "es"),
        "abrir": "Open Moonix", "continuar": "Pick up where you left off",
        "splash": "Starting engines",
        "hero_mod": "Learn to code from scratch",
        "h1": 'Understand.<br> <span class="h1-luego">Then code.</span>',
        "sub": "Short lessons, exercises with instant feedback and your code running line by line. To learn to code from your very first line, at your own pace.",
        "cta": "Start learning", "cta2": "See what it's like",
        "notas": ["No sign-up", "Works offline", "In English and Spanish"],
        "hero_codigo": ['idea = "understand"', 'code = program(idea)', 'print("Now I get it!")'],
        "stats": [("libro", LECCIONES, "lessons", "short, with examples you can run"),
                  ("diana", EJERCICIOS, "exercises", "with instant feedback"),
                  ("wifi", None, "Offline", "install it and learn anywhere")],
        "app_eyebrow": "See Moonix",
        "app_h2": "Get to know the App.",
        "app_sub": "Everything Moonix has inside.",
        "pantallas": [
            ("inicio", "Your day at a glance", "Pick up your lesson, check your streak and daily goal, and what's due for review today."),
            ("leccion", "Lessons that make sense", "Short explanations, examples you can run and questions to check you've understood."),
            ("desafio", "Challenges with feedback", "Write, run and check. If you get stuck, ask for hints level by level."),
            ("lab", "Free lab", "Your space to try out code, with a cheat sheet and step-by-step execution."),
            ("mapa", "The whole course on a map", "Modules in order from zero to intermediate, with your progress in each."),
            ("progreso", "Your progress, with real data", "What you've mastered, what needs work and where you slip most."),
        ],
        "alt_pantalla": "Moonix screenshot: ",
        "luna_nombre": "Lunakiri", "luna_rol": "your assistant in Moonix",
        "frase": "Moonix doesn't hand you the answers: it teaches you to find them. First you understand, then you code, and you know what every line you write does.",
        "feat_eyebrow": "All in one place",
        "feat_h2": "Tools for understanding, not memorising.",
        "feats": [
            ("tracer", "lila", "Step-by-step execution", "Move line by line and watch every variable change."),
            ("pistas", "ambar", "Hints in four levels", "Orientation, reasoning, pseudocode and technical help."),
            ("lab", "verde", "Free lab", "Try out your ideas without fear of breaking anything."),
            ("repaso", "lila", "Spaced review", "Each idea comes back right before you forget it."),
            ("asistente", "rosa", "Lunakiri explains", "Ask whatever you don't understand and get an answer at your level."),
            ("offline", "azul", "Offline", "Install it on your phone or computer and keep going without internet."),
            ("racha", "naranja", "Streak and daily goal", "Experience, levels and a streak to keep you going."),
            ("comunidad", "azul", "Community", "A public profile, people to follow and a leaderboard."),
        ],
        "movil_eyebrow": "Wherever you are",
        "movil_h2": "On your phone, on your computer and offline.",
        "movil_puntos": ["Install it like any other app, straight from the browser.", "Keeps working without internet: on the train, in class or without wifi.", "With an account, your progress follows you from one device to another."],
        "movil_alt": "Moonix on a phone, in dark mode",
        "cursos_eyebrow": "Courses",
        "cursos_h2": "One method for every language.",
        "cursos_sub": "Start with whichever you like. Your level, experience and streak are shared across all of them.",
        "lecciones": "lessons", "ejercicios": "exercises", "empezar_curso": "Start", "ver_curso": "See the course",
        "pronto": ("More languages on the way", "Moonix keeps growing: new courses with the same method are coming soon."),
        "metodo_eyebrow": "The method",
        "metodo_h2": "Computational thinking, for real.",
        "metodo_sub": "Programming isn't writing code: it's solving problems. Moonix trains the five skills every programmer uses.",
        "metodo": [("Decompose", "Split a big problem into small steps you do know how to solve."),
                   ("Spot patterns", "See what repeats so you solve it only once."),
                   ("Abstract", "Keep what matters and give ideas a name."),
                   ("Design the algorithm", "Write the steps in order, first in pseudocode."),
                   ("Debug", "Read errors without fear and fix them methodically.")],
        "faq_eyebrow": "FAQ",
        "faq_h2": "What people ask before starting.",
        "faq": [
            ("How much does Moonix cost?", "Nothing. Moonix is free: every course, exercise and tool, with no paid plans. You don't even need to sign up to start."),
            ("Do I need to know anything first?", "No. The courses start from scratch and explain each idea with examples you can run. If you already know some, you can jump to any lesson on the map."),
            ("Do I have to install anything?", "No. Moonix runs in your browser: the code runs inside the page itself. If you like, you can install it as an app on your phone or computer."),
            ("Does it work offline?", "Yes. Once opened, Moonix saves everything it needs on your device and keeps working without internet."),
            ("Why create an account?", "To keep your progress in the cloud and carry on from another device, and to have a community profile. Without an account, progress is saved in your browser."),
            ("Which language should I start with?", "If you've never programmed, Python: it's the easiest to read. If you're into the web, start with HTML and carry on with CSS and JavaScript."),
            ("Is it in Spanish too?", "The app is in English and Spanish, and so is the Python course. The HTML, CSS and JavaScript courses are in Spanish only for now."),
        ],
        "final_h2": "Ready to ride?",
        "final_sub": "No sign-up and nothing to install. Open Moonix and write your first line.",
        "pie_hecho": "Made by",
        "pie_enlaces": [("#app", "See Moonix"), ("#cursos", "Courses"), ("#metodo", "Method"), ("#preguntas", "FAQ")],
        "noscript": "Animations need JavaScript, but all the content is here.",
        "saltar": "Skip to content", "pausa": "Pause the screen tour", "play": "Resume the screen tour",
    },
}

# Iconos de trazo (24×24), en el mismo estilo que los de la app.
ICONOS = {
    "tracer": '<path d="M5 4h14M5 9h9M5 14h12M5 19h7"/><path d="M2 9l1.5 0" stroke-width="3"/>',
    "pistas": '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V17h5v-1.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
    "lab": '<path d="M4 17l6-6-6-6M12 19h8"/>',
    "repaso": '<path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/>',
    "asistente": '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
    "offline": '<path d="M12 18h.01" stroke-width="3"/><path d="M8.5 14.5a5 5 0 0 1 7 0M5 11a10 10 0 0 1 14 0M2 7.5a15 15 0 0 1 20 0"/>',
    "wifi": '<path d="M12 18h.01" stroke-width="3"/><path d="M8.5 14.5a5 5 0 0 1 7 0M5 11a10 10 0 0 1 14 0M2 7.5a15 15 0 0 1 20 0"/>',
    "racha": '<path d="M12 22c4 0 7-2.7 7-7 0-4-3-6.5-4-10-2 2-2.5 4-2.5 5.5C11 9 10 7.5 10 5c-3 2.5-5 6-5 10 0 4.3 3 7 7 7z"/>',
    "comunidad": '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14a6.5 6.5 0 0 1 3 6"/>',
    "libro": '<path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2zM22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/>',
    "diana": '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
    "check": '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    "chispa": '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18"/>',
}


def e(s):
    return html.escape(s, quote=True)


def icono(nombre):
    return f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{ICONOS[nombre]}</svg>'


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
         "image": f"{BASE}landing/capturas/inicio-{t['lang']}.webp",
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
    p, app, L = t["pre"], t["app"], t["lang"]
    otro_href, otro_corto, otro_largo, otro_lang = t["otro_idioma"]
    nav = "".join(f'<a href="{h}">{e(x)}</a>' for h, x in t["nav"])
    notas = "".join(f"<li>{icono('check')}{e(n)}</li>" for n in t["notas"])
    codigo = "".join(f'<span class="hc-linea" data-hc="{e(l)}">{e(l)}</span>' for l in t["hero_codigo"])
    stats = "".join(
        f'<div class="card stat" data-revela><span class="stat-icono tono-{["lila", "verde", "azul"][i]}">{icono(ic)}</span>'
        f'<div><b{f" data-cuenta={n}" if n else ""}>{n if n else e(titulo)}</b>{f" <span>{e(titulo)}</span>" if n else ""}<small>{e(txt)}</small></div></div>'
        for i, (ic, n, titulo, txt) in enumerate(t["stats"]))
    tabs = "".join(
        f'<li><button type="button" class="pant-tab" data-pant="{i}" aria-controls="pant-marco"><span class="pant-barra"><i></i></span>'
        f'<b>{e(tit)}</b><span class="pant-txt">{e(txt)}</span></button></li>'
        for i, (_, tit, txt) in enumerate(t["pantallas"]))
    capturas = "".join(
        f'<img class="pant-img{" on" if i == 0 else ""}" src="{p}landing/capturas/{k}-{L}.webp" width="1600" height="1000" '
        f'alt="{e(t["alt_pantalla"] + tit)}" {"fetchpriority=high" if i == 0 else "loading=lazy"} decoding="async" />'
        for i, (k, tit, _) in enumerate(t["pantallas"]))
    feats = "".join(
        f'<article class="card feat" data-revela><span class="stat-icono tono-{tono}">{icono(k)}</span>'
        f'<h3>{e(h)}</h3><p>{e(txt)}</p></article>'
        for k, tono, h, txt in t["feats"])
    puntos = "".join(f"<li data-revela>{icono('check')}<span>{e(x)}</span></li>" for x in t["movil_puntos"])
    def destino(c):
        carpeta = paginas_cursos.RUTAS[c["id"]][L]
        if carpeta:
            return (p + carpeta + "/", t["ver_curso"])
        return (f'{app}?curso={c["id"]}', t["empezar_curso"] + (" (ES)" if L == "en" else ""))
    cursos = "".join(
        f'<a class="card curso" href="{destino(c)[0]}" style="--c:{c["color"]}" data-revela>'
        f'<span class="curso-chip">{c["chip"]}</span><h3>{c["nombre"]}<small>{e(c[L][0])}</small></h3>'
        f'<p>{e(c[L][1])}</p>'
        f'<div class="curso-pie"><span><b>{c["lecciones"]}</b> {t["lecciones"]}</span><span><b>{c["ejercicios"]}</b> {t["ejercicios"]}</span>'
        f'<span class="curso-ir">{e(destino(c)[1])}</span></div></a>'
        for c in CURSOS)
    pronto = (f'<div class="curso-pronto" data-revela><span class="stat-icono tono-lila">{icono("chispa")}</span>'
              f'<div><h3>{e(t["pronto"][0])}</h3><p>{e(t["pronto"][1])}</p></div></div>')
    metodo = "".join(
        f'<li data-revela><span class="metodo-num">{i + 1}</span><div><h3>{e(h)}</h3><p>{e(txt)}</p></div></li>'
        for i, (h, txt) in enumerate(t["metodo"]))
    faq = "".join(
        f'<details class="card" data-revela><summary>{e(q)}<span class="faq-mas" aria-hidden="true"></span></summary><p>{e(a)}</p></details>'
        for q, a in t["faq"])
    pie = "".join(f'<a href="{h}">{e(x)}</a>' for h, x in t["pie_enlaces"])
    marca = (f'<img src="{p}icons/icon-192.png" width="38" height="38" alt="" />'
             f'<span><span class="marca-nombre">Moonix</span><span class="marca-sub">{e(t["marca_sub"])}</span></span>')
    url_es, url_en = BASE, BASE + "en/"
    return f"""<!doctype html>
<html lang="{L}" class="sin-js">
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
  <meta name="theme-color" content="#f7f3fc" media="(prefers-color-scheme: light)" />
  <meta name="theme-color" content="#121015" media="(prefers-color-scheme: dark)" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Moonix" />
  <meta property="og:locale" content="{t['locale']}" />
  <meta property="og:url" content="{t['url']}" />
  <meta property="og:title" content="{e(t['title'])}" />
  <meta property="og:description" content="{e(t['desc'])}" />
  <meta property="og:image" content="{BASE}landing/og-{L}.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="{e(t['og_alt'])}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="{e(t['title'])}" />
  <meta name="twitter:description" content="{e(t['desc'])}" />
  <meta name="twitter:image" content="{BASE}landing/og-{L}.png" />
  <link rel="icon" href="{p}icons/favicon.png" type="image/png" sizes="64x64" />
  <link rel="icon" href="{p}icons/icon-192.png" type="image/png" sizes="192x192" />
  <link rel="apple-touch-icon" href="{p}icons/apple-touch-icon.png" />
  <link rel="preload" href="{p}vendor/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="stylesheet" href="{p}landing/landing.css" />
  <script type="application/ld+json">{datos_estructurados(t)}</script>
</head>
<body>
  <a class="saltar" href="#contenido">{e(t['saltar'])}</a>

  <!-- La misma pantalla de carga que la app: Kuromi arranca la moto -->
  <div class="splash" id="splash" aria-hidden="true">
    <div class="splash-escena">
      <div class="splash-moto"><img src="{p}img/kuromi_kawasaki.png" alt="" width="250" height="256" />
        <span class="splash-humo h1"></span><span class="splash-humo h2"></span><span class="splash-humo h3"></span></div>
      <div class="splash-suelo"></div>
    </div>
    <div class="splash-nombre">Moonix</div>
    <div class="splash-texto">{e(t['splash'])}<span class="splash-puntos"><i>.</i><i>.</i><i>.</i></span></div>
  </div>

  <header class="nav" id="nav">
    <a class="marca" href="#contenido" aria-label="Moonix">{marca}</a>
    <nav class="nav-enlaces" aria-label="{'Secciones' if L == 'es' else 'Sections'}">{nav}</nav>
    <div class="nav-acciones">
      <a class="nav-idioma" href="{otro_href}" hreflang="{otro_lang}" lang="{otro_lang}" title="{otro_largo}">{otro_corto}</a>
      <a class="btn primary" href="{app}" data-cta>{e(t['abrir'])}</a>
    </div>
  </header>

  <main id="contenido">
    <section class="contenedor portada" aria-labelledby="hero-titulo">
      <div class="hero-pista" data-pista>
      <div class="hero" data-hero data-expande>
        <div class="hero-estrellas" aria-hidden="true"></div>
        <div class="hero-texto">
          <h1 id="hero-titulo" data-entra="1">{t['h1']}</h1>
          <p class="hero-sub" data-entra="2">{e(t['sub'])}</p>
          <div class="hero-ctas" data-entra="3">
            <a class="btn lg primary" href="{app}" data-cta data-cta-continuar="{e(t['continuar'])}">{e(t['cta'])}</a>
            <a class="btn lg glass" href="#app">{e(t['cta2'])}</a>
          </div>
          <ul class="hero-notas" data-entra="4">{notas}</ul>
        </div>
        <div class="hero-lado" aria-hidden="true">
          <img class="hero-kuromi" src="{p}img/kuromi_luna.png" alt="" width="300" height="295" />
          <pre class="hero-code" data-hero-code>{codigo}</pre>
        </div>
      </div>
      </div>
      <div class="stats">{stats}</div>
    </section>

    <section class="seccion" id="app" aria-labelledby="app-titulo">
      <div class="contenedor">
        <div class="cabecera-seccion">
          <p class="eyebrow" data-revela>{e(t['app_eyebrow'])}</p>
          <h2 id="app-titulo" data-revela>{e(t['app_h2'])}</h2>
          <p class="seccion-sub" data-revela>{e(t['app_sub'])}</p>
        </div>
        <div class="pantallas" data-pantallas data-txt-pausa="{e(t['pausa'])}" data-txt-play="{e(t['play'])}" data-revela>
          <div class="pant-ventana">
            <div class="pant-barra-sup"><span class="puntos"><i></i><i></i><i></i></span><span class="pant-url">moonix.lunadev.es/app</span>
              <button type="button" class="pant-play" data-pant-play aria-label="{e(t['pausa'])}"><span></span></button></div>
            <div class="pant-marco" id="pant-marco">{capturas}</div>
          </div>
          <ol class="pant-tabs">{tabs}</ol>
        </div>
      </div>
    </section>

    <section class="seccion seccion-luna" aria-labelledby="luna-nombre">
      <div class="contenedor luna-fila">
        <img class="luna-kuromi" src="{p}img/kuromi_motera.png" alt="Lunakiri" width="200" height="288" loading="lazy" data-revela />
        <div class="burbuja" data-revela>
          <p class="burbuja-quien"><b id="luna-nombre">{e(t['luna_nombre'])}</b> · {e(t['luna_rol'])}</p>
          <p class="frase" data-frase>{e(t['frase'])}</p>
        </div>
      </div>
    </section>

    <section class="seccion" aria-labelledby="feat-titulo">
      <div class="contenedor">
        <div class="cabecera-seccion">
          <p class="eyebrow" data-revela>{e(t['feat_eyebrow'])}</p>
          <h2 id="feat-titulo" data-revela>{e(t['feat_h2'])}</h2>
        </div>
        <div class="feats">{feats}</div>
      </div>
    </section>

    <section class="seccion" aria-labelledby="movil-titulo">
      <div class="contenedor movil">
        <div class="movil-telefono" data-revela>
          <div class="telefono"><img src="{p}landing/capturas/movil-{L}.webp" width="780" height="1688" alt="{e(t['movil_alt'])}" loading="lazy" decoding="async" /></div>
          <img class="movil-vespa" src="{p}img/kuromi_vespa.png" alt="" width="160" height="206" loading="lazy" />
        </div>
        <div>
          <p class="eyebrow" data-revela>{e(t['movil_eyebrow'])}</p>
          <h2 id="movil-titulo" data-revela>{e(t['movil_h2'])}</h2>
          <ul class="movil-puntos">{puntos}</ul>
        </div>
      </div>
    </section>

    <section class="seccion" id="cursos" aria-labelledby="cursos-titulo">
      <div class="contenedor">
        <div class="cabecera-seccion">
          <p class="eyebrow" data-revela>{e(t['cursos_eyebrow'])}</p>
          <h2 id="cursos-titulo" data-revela>{e(t['cursos_h2'])}</h2>
          <p class="seccion-sub" data-revela>{e(t['cursos_sub'])}</p>
        </div>
        <div class="cursos">{cursos}</div>
        {pronto}
      </div>
    </section>

    <section class="seccion" id="metodo" aria-labelledby="metodo-titulo">
      <div class="contenedor metodo">
        <div class="metodo-intro">
          <p class="eyebrow" data-revela>{e(t['metodo_eyebrow'])}</p>
          <h2 id="metodo-titulo" data-revela>{e(t['metodo_h2'])}</h2>
          <p class="seccion-sub" data-revela>{e(t['metodo_sub'])}</p>
        </div>
        <ol class="metodo-pasos" data-linea>{metodo}</ol>
      </div>
    </section>

    <section class="seccion" id="preguntas" aria-labelledby="faq-titulo">
      <div class="contenedor estrecho">
        <div class="cabecera-seccion centro">
          <p class="eyebrow" data-revela>{e(t['faq_eyebrow'])}</p>
          <h2 id="faq-titulo" data-revela>{e(t['faq_h2'])}</h2>
        </div>
        <div class="faq">{faq}</div>
      </div>
    </section>

    <section class="contenedor final-sec" aria-labelledby="final-titulo">
      <div class="hero final" data-final data-expande>
        <div class="hero-estrellas" aria-hidden="true"></div>
        <h2 id="final-titulo">{e(t['final_h2'])}</h2>
        <p>{e(t['final_sub'])}</p>
        <a class="btn lg primary" href="{app}" data-cta data-cta-continuar="{e(t['continuar'])}">{e(t['abrir'])}</a>
        <div class="final-carretera" aria-hidden="true">
          <div class="final-moto"><img src="{p}img/kuromi_kawasaki.png" alt="" width="250" height="256" loading="lazy" />
            <span class="splash-humo h1"></span><span class="splash-humo h2"></span><span class="splash-humo h3"></span></div>
          <div class="splash-suelo"></div>
        </div>
      </div>
    </section>
  </main>

  <footer class="pie">
    <div class="contenedor pie-fila">
      <a class="marca" href="#contenido">{marca}</a>
      <nav class="pie-enlaces" aria-label="{'Pie' if L == 'es' else 'Footer'}">{pie}<a href="{otro_href}" hreflang="{otro_lang}" lang="{otro_lang}">{otro_largo}</a></nav>
      <p>{e(t['pie_hecho'])} <a href="https://lunadev.es/">Lunadev</a> · © 2026</p>
    </div>
  </footer>

  <a class="flotante" href="{app}" data-flotante>
    <span class="flotante-pastilla">{e(t['abrir'])} <span class="flotante-flecha">{flecha()}</span></span>
  </a>
  <noscript><p class="aviso-nojs">{e(t['noscript'])}</p></noscript>

  <script src="{p}landing/landing.js" defer></script>
</body>
</html>
"""


def sitemap():
    filas = []
    portada = [("es", BASE), ("en", BASE + "en/"), ("x-default", BASE)]
    for url, alternos in [(BASE, portada), (BASE + "en/", portada)] + paginas_cursos.generar()[1]:
        filas.append(f"  <url>\n    <loc>{url}</loc>\n"
                     + "".join(f'    <xhtml:link rel="alternate" hreflang="{h}" href="{u}"/>\n' for h, u in alternos)
                     + "  </url>")
    return ('<?xml version="1.0" encoding="UTF-8"?>\n'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
            + "\n".join(filas) + "\n</urlset>\n")


SALIDAS = {
    "index.html": lambda: pagina(T["es"]),
    "en/index.html": lambda: pagina(T["en"]),
    "sitemap.xml": sitemap,
}
for _ruta, _html in paginas_cursos.generar()[0].items():
    SALIDAS[_ruta] = (lambda h=_html: h)


def imagenes_og():
    """Imagen de 1200×630 para redes y mensajería, con los colores y la Kuromi de la app.
    Necesita Pillow y las fuentes Segoe UI del sistema (Windows)."""
    import random
    from PIL import Image, ImageDraw, ImageFilter, ImageFont
    fuente = lambda nombre, t: ImageFont.truetype(os.path.join(os.environ.get("WINDIR", "C:/Windows"), "Fonts", nombre), t)
    W, H = 1200, 630
    textos = {"es": ("Entiende.", "Luego programa.", "Aprende a programar desde cero, a tu ritmo"),
              "en": ("Understand.", "Then code.", "Learn to code from scratch, at your own pace")}
    for lang, (l1, l2, pie) in textos.items():
        img = Image.new("RGB", (W, H))
        d = ImageDraw.Draw(img)
        a, b, c = (0x2b, 0x24, 0x33), (0x4b, 0x34, 0x70), (0x8a, 0x5c, 0xc9)  # degradado del hero de la app
        for x in range(W):
            for y in range(0, H, 3):
                k = (x / W) * .65 + (y / H) * .35
                col = tuple(int(a[i] + (b[i] - a[i]) * k / .55) for i in range(3)) if k < .55 else tuple(int(b[i] + (c[i] - b[i]) * (k - .55) / .45) for i in range(3))
                d.line([(x, y), (x, y + 2)], fill=col)
        brillo = Image.new("L", (W, H), 0)
        ImageDraw.Draw(brillo).ellipse((780, -200, 1380, 400), fill=110)
        img.paste(Image.new("RGB", (W, H), "#ffffff"), mask=brillo.filter(ImageFilter.GaussianBlur(120)))
        d = ImageDraw.Draw(img)
        rnd = random.Random(3)
        for _ in range(60):
            x, y, r = rnd.randrange(W), rnd.randrange(H), rnd.choice((1, 1, 2))
            d.ellipse((x - r, y - r, x + r, y + r), fill=rnd.choice(["#fff3b0", "#e2cbfb", "#ffffff"]))
        logo = Image.open(os.path.join(ROOT, "icons", "icon-192.png")).convert("RGBA").resize((76, 76), Image.LANCZOS)
        img.paste(logo, (80, 70), logo)
        d.text((172, 82), "Moonix", font=fuente("segoeuib.ttf", 46), fill="#ffffff")
        d.text((80, 206), l1, font=fuente("segoeuib.ttf", 84), fill="#ffffff")
        d.text((80, 306), l2, font=fuente("segoeuib.ttf", 84), fill="#e2cbfb")
        d.text((82, 470), pie, font=fuente("segoeui.ttf", 32), fill="#d9cbec")
        kuromi = Image.open(os.path.join(ROOT, "img", "kuromi_luna.png")).convert("RGBA")
        kuromi.thumbnail((290, 290), Image.LANCZOS)
        img.paste(kuromi, (W - kuromi.width - 80, (H - kuromi.height) // 2 + 20), kuromi)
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
