"""
Páginas públicas de cada curso y de cada lección (lo que Google indexa de los cursos).

No se ejecuta sola: la llama tools/landing.py, que escribe los archivos y el sitemap.
El contenido sale de la propia app (tools/exportar-curso.mjs), así que al cambiar una
lección basta con regenerar: python tools/landing.py

    /curso-python/                 curso: módulos y lecciones
    /curso-python/bucle-for/       lección: explicación, ejemplos y preguntas con su respuesta
    /en/python-course/...          lo mismo en inglés (solo los cursos que ya están traducidos)
"""
import functools
import html
import json
import os
import re
import subprocess

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
BASE = "https://moonix.lunadev.es/"

# Carpeta pública de cada curso por idioma. None = ese curso aún no está traducido.
RUTAS = {
    "python": {"es": "curso-python", "en": "en/python-course"},
    "html": {"es": "curso-html", "en": None},
    "css": {"es": "curso-css", "en": None},
    "js": {"es": "curso-javascript", "en": None},
    "sql": {"es": "curso-sql", "en": None},
}
NOMBRE = {"python": "Python", "html": "HTML", "css": "CSS", "js": "JavaScript", "sql": "SQL"}
LENGUAJE_CODIGO = {"python": "python", "html": "html", "css": "css", "js": "javascript", "sql": "sql"}

TXT = {
    "es": {
        "curso_h1": "Curso de {n} desde cero", "curso_title": "Curso de {n} gratis desde cero · Moonix",
        "curso_desc": "Aprende {n} desde cero con Moonix: {l} lecciones con ejemplos que ejecutas, preguntas para comprobar que lo entiendes y ejercicios con corrección al momento. Gratis y sin registro.",
        "leccion_title": "{t} · Curso de {n} · Moonix", "modulo": "Módulo {m}", "lecciones": "lecciones", "minutos": "min",
        "objetivos": "Al terminar sabrás", "pregunta": "Pregunta", "ver_respuesta": "Ver la respuesta", "respuesta": "Respuesta",
        "salida": "Salida", "paso_a_paso": "En Moonix puedes ejecutar este código paso a paso y ver cómo cambia cada variable.",
        "practica_t": "Practica esta lección en Moonix",
        "practica_p": "Ejecuta los ejemplos, responde a las preguntas y resuelve los ejercicios con corrección al momento. Sin registro.",
        "practica_btn": "Abrir la lección", "empezar_curso": "Empezar el curso", "temario": "Temario",
        "anterior": "Lección anterior", "siguiente": "Lección siguiente", "inicio": "Inicio", "cursos": "Cursos",
        "curso_intro": "Un curso completo para aprender {n} desde la primera línea, entendiendo lo que hace cada instrucción. Todas las lecciones se pueden leer aquí; en Moonix las practicas con ejemplos que ejecutas y ejercicios que se corrigen solos.",
        "otros": "Otros cursos", "abrir": "Abrir Moonix", "hecho": "Hecho por",
    },
    "en": {
        "curso_h1": "{n} course from scratch", "curso_title": "Free {n} course from scratch · Moonix",
        "curso_desc": "Learn {n} from scratch with Moonix: {l} lessons with examples you can run, questions to check you understand and exercises with instant feedback. Free, no sign-up.",
        "leccion_title": "{t} · {n} course · Moonix", "modulo": "Module {m}", "lecciones": "lessons", "minutos": "min",
        "objetivos": "By the end you'll know", "pregunta": "Question", "ver_respuesta": "Show the answer", "respuesta": "Answer",
        "salida": "Output", "paso_a_paso": "In Moonix you can run this code step by step and watch every variable change.",
        "practica_t": "Practise this lesson in Moonix",
        "practica_p": "Run the examples, answer the questions and solve exercises with instant feedback. No sign-up.",
        "practica_btn": "Open the lesson", "empezar_curso": "Start the course", "temario": "Syllabus",
        "anterior": "Previous lesson", "siguiente": "Next lesson", "inicio": "Home", "cursos": "Courses",
        "curso_intro": "A complete course to learn {n} from your very first line, understanding what every instruction does. You can read every lesson here; in Moonix you practise them with examples you run and exercises that check themselves.",
        "otros": "Other courses", "abrir": "Open Moonix", "hecho": "Made by",
    },
}


def e(s):
    return html.escape(str(s or ""), quote=True)


def rich(s):
    """El mismo formato que la app (src/lib/highlight.js · inlineCode): `código` y **negrita**."""
    s = e(s)
    s = re.sub(r"`([^`]+)`", r"<code>\1</code>", s)
    return re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", s)


@functools.lru_cache(maxsize=None)
def cargar(curso, lang):
    r = subprocess.run(["node", os.path.join(ROOT, "tools", "exportar-curso.mjs"), curso, lang],
                       capture_output=True, check=True, cwd=ROOT)
    return json.loads(r.stdout.decode("utf-8"))


def num_lecciones(curso):
    return sum(len(m["lessons"]) for m in cargar(curso, "es")["modules"])


# ---------- Resaltado sencillo del código (mismos colores que la app) ----------
KW = {
    "python": r"\b(def|return|if|elif|else|for|while|in|not|and|or|import|from|as|class|try|except|finally|raise|with|lambda|pass|break|continue|None|True|False|is|global|yield)\b",
    "sql": r"\b(SELECT|FROM|WHERE|AND|OR|NOT|IN|IS|NULL|AS|ON|JOIN|INNER|LEFT|RIGHT|FULL|OUTER|CROSS|GROUP|BY|HAVING|ORDER|ASC|DESC|LIMIT|OFFSET|DISTINCT|UNION|ALL|INTERSECT|EXCEPT|WITH|CASE|WHEN|THEN|ELSE|END|LIKE|BETWEEN|EXISTS|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|VIEW|INDEX|DROP|ALTER|ADD|COLUMN|PRIMARY|FOREIGN|KEY|REFERENCES|UNIQUE|CHECK|DEFAULT|BEGIN|COMMIT|ROLLBACK|OVER|PARTITION|INTEGER|TEXT|REAL)\b",
    "javascript": r"\b(const|let|var|function|return|if|else|for|while|of|in|new|class|try|catch|finally|throw|async|await|null|undefined|true|false|typeof|this|import|export|from)\b",
}


def resaltar(codigo, lenguaje):
    if lenguaje not in KW:
        return e(codigo)
    comentario = {"python": r"#[^\n]*", "sql": r"--[^\n]*"}.get(lenguaje, r"//[^\n]*")
    patron = re.compile(r"(?P<com>" + comentario + r")|(?P<str>\"(?:\\.|[^\"\\\n])*\"|'(?:\\.|[^'\\\n])*'|`[^`]*`)"
                        r"|(?P<kw>" + KW[lenguaje] + r")|(?P<num>\b\d+(?:\.\d+)?\b)",
                        re.I if lenguaje == "sql" else 0)  # SQL: palabras clave sin distinguir mayúsculas
    out, i = [], 0
    for m in patron.finditer(codigo):
        out.append(e(codigo[i:m.start()]))
        clase = {"com": "cm", "str": "st", "kw": "kw", "num": "nm"}[m.lastgroup]
        out.append(f'<span class="{clase}">{e(m.group())}</span>')
        i = m.end()
    out.append(e(codigo[i:]))
    return "".join(out)


def bloque_codigo(codigo, lenguaje, pie=""):
    return (f'<pre class="pc-codigo"><code class="language-{lenguaje}">{resaltar(codigo, lenguaje)}</code></pre>'
            + (f'<p class="pc-pie">{rich(pie)}</p>' if pie else ""))


def bloque(b, curso, t):
    lenguaje = LENGUAJE_CODIGO[curso]
    tipo = b.get("type")
    if tipo == "p":
        return f"<p>{rich(b['text'])}</p>"
    if tipo == "code":
        titulo = f'<p class="pc-titulo-codigo">{rich(b["title"])}</p>' if b.get("title") else ""
        return titulo + bloque_codigo(b.get("code", ""), lenguaje, b.get("caption"))
    if tipo == "trace":
        return bloque_codigo(b.get("code", ""), lenguaje) + f'<p class="pc-pie">{e(t["paso_a_paso"])}</p>'
    if tipo == "callout":
        return f'<aside class="pc-aviso pc-{e(b.get("tone") or "info")}"><strong>{rich(b.get("title"))}</strong><p>{rich(b.get("text"))}</p></aside>'
    if tipo == "five" and b.get("items"):
        return '<dl class="pc-cinco">' + "".join(f"<div><dt>{rich(k)}</dt><dd>{rich(v)}</dd></div>" for k, v in b["items"].items()) + "</dl>"
    if tipo == "more" and b.get("items"):
        return f'<details class="pc-mas"><summary>{rich(b.get("summary"))}</summary><ul>' + "".join(f"<li>{rich(x)}</li>" for x in b["items"]) + "</ul></details>"
    if tipo == "check" and b.get("question"):
        partes = [f'<div class="pc-pregunta"><p class="pc-etiqueta">{e(t["pregunta"])}</p><p class="pc-enunciado">{rich(b["question"])}</p>']
        if b.get("code"):
            partes.append(bloque_codigo(b["code"], lenguaje))
        correcta = ""
        if b.get("options"):
            partes.append("<ul class=\"pc-opciones\">" + "".join(f"<li>{rich(o['text'])}</li>" for o in b["options"]) + "</ul>")
            correcta = next((o["text"] for o in b["options"] if o.get("correct")), "")
        respuesta = correcta or b.get("answer") or b.get("expectOutput") or ""
        if respuesta or b.get("explain"):
            partes.append(f'<details class="pc-respuesta"><summary>{e(t["ver_respuesta"])}</summary>'
                          + (f'<p><strong>{e(t["respuesta"])}:</strong> {rich(respuesta)}</p>' if respuesta else "")
                          + (f"<p>{rich(b['explain'])}</p>" if b.get("explain") else "") + "</details>")
        partes.append("</div>")
        return "".join(partes)
    return ""


# ---------- Piezas comunes ----------
def cabecera(pre, lang, t, app, otro):
    otro_href, otro_txt, otro_lang = otro
    inicio = pre + ("" if lang == "es" else "en/")
    return f"""  <header class="nav" id="nav">
    <a class="marca" href="{inicio}" aria-label="Moonix"><img src="{pre}icons/icon-192.png" width="38" height="38" alt="" /><span><span class="marca-nombre">Moonix</span><span class="marca-sub">{'Aprende a programar pensando' if lang == 'es' else 'Learn to code by thinking'}</span></span></a>
    <nav class="nav-enlaces" aria-label="{'Secciones' if lang == 'es' else 'Sections'}"><a href="{inicio}#app">{'Así es Moonix' if lang == 'es' else 'See Moonix'}</a><a href="{inicio}#cursos">{e(t['cursos'])}</a><a href="{inicio}#metodo">{'Método' if lang == 'es' else 'Method'}</a><a href="{inicio}#preguntas">{'Preguntas' if lang == 'es' else 'FAQ'}</a></nav>
    <div class="nav-acciones">
      <a class="nav-idioma" href="{otro_href}" hreflang="{otro_lang}" lang="{otro_lang}">{otro_txt}</a>
      <a class="btn primary" href="{app}">{e(t['abrir'])}</a>
    </div>
  </header>"""


def pie(pre, lang, t):
    inicio = pre + ("" if lang == "es" else "en/")
    cursos = "".join(f'<a href="{pre}{RUTAS[c][lang]}/">{e(("Curso de " if lang == "es" else "") + NOMBRE[c] + ("" if lang == "es" else " course"))}</a>'
                     for c in RUTAS if RUTAS[c][lang])
    return f"""  <footer class="pie">
    <div class="contenedor pie-fila">
      <a class="marca" href="{inicio}"><img src="{pre}icons/icon-192.png" width="32" height="32" alt="" /><span><span class="marca-nombre">Moonix</span></span></a>
      <nav class="pie-enlaces" aria-label="{e(t['cursos'])}">{cursos}</nav>
      <p>{e(t['hecho'])} <a href="https://lunadev.es/">Lunadev</a> · © 2026</p>
    </div>
  </footer>"""


def documento(*, lang, pre, title, desc, canonical, alternos, cuerpo, ld):
    alt = "".join(f'\n  <link rel="alternate" hreflang="{h}" href="{u}" />' for h, u in alternos)
    return f"""<!doctype html>
<html lang="{lang}" class="sin-js">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>{e(title)}</title>
  <meta name="description" content="{e(desc)}" />
  <script>document.documentElement.className = 'js';</script>
  <!-- Generado por tools/landing.py (tools/paginas_cursos.py): no editar a mano. -->
  <link rel="canonical" href="{canonical}" />{alt}
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <meta name="theme-color" content="#f7f3fc" media="(prefers-color-scheme: light)" />
  <meta name="theme-color" content="#121015" media="(prefers-color-scheme: dark)" />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="Moonix" />
  <meta property="og:locale" content="{'es_ES' if lang == 'es' else 'en_GB'}" />
  <meta property="og:url" content="{canonical}" />
  <meta property="og:title" content="{e(title)}" />
  <meta property="og:description" content="{e(desc)}" />
  <meta property="og:image" content="{BASE}landing/og-{lang}.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="icon" href="{pre}icons/favicon.png" type="image/png" sizes="64x64" />
  <link rel="apple-touch-icon" href="{pre}icons/apple-touch-icon.png" />
  <link rel="preload" href="{pre}vendor/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="stylesheet" href="{pre}landing/landing.css" />
  <link rel="stylesheet" href="{pre}landing/paginas.css" />
  <script type="application/ld+json">{json.dumps(ld, ensure_ascii=False, separators=(",", ":"))}</script>
</head>
<body>
{cuerpo}
  <script src="{pre}landing/landing.js" defer></script>
</body>
</html>
"""


def migas(items):
    return ('<nav class="pc-migas" aria-label="Breadcrumb"><ol>'
            + "".join(f'<li><a href="{h}">{e(x)}</a></li>' if h else f'<li aria-current="page">{e(x)}</li>' for x, h in items)
            + "</ol></nav>")


def ld_migas(items):
    return {"@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": i + 1, "name": x, **({"item": u} if u else {})} for i, (x, u) in enumerate(items)]}


def app_leccion(curso, pre, leccion_id=None):
    q = "" if curso == "python" else f"?curso={curso}"
    return f"{pre}app/{q}" + (f"#/leccion/{leccion_id}" if leccion_id else "")


# ---------- Generación ----------
@functools.lru_cache(maxsize=None)
def generar():
    """Devuelve ({ruta relativa: html}, [urls para el sitemap con sus alternos])."""
    archivos, urls = {}, []
    for curso, rutas in RUTAS.items():
        for lang, carpeta in rutas.items():
            if not carpeta:
                continue
            t = TXT[lang]
            d = cargar(curso, lang)
            n = NOMBRE[curso]
            orden = [lid for m in d["modules"] for lid in m["lessons"]]
            otra = "en" if lang == "es" else "es"
            carpeta_otra = rutas.get(otra)
            url_curso = BASE + carpeta + "/"

            # --- Página del curso ---
            pre = "../" * (carpeta.count("/") + 1)
            alternos = [(lang, url_curso)] + ([(otra, BASE + carpeta_otra + "/")] if carpeta_otra else [])
            if carpeta_otra:
                alternos.append(("x-default", BASE + rutas["es"] + "/"))
            otro = ((pre + carpeta_otra + "/", otra.upper(), otra) if carpeta_otra
                    else ((pre + ("en/" if lang == "es" else "")), otra.upper(), otra))
            modulos = []
            for m in d["modules"]:
                if not m["lessons"]:
                    continue
                items = "".join(
                    f'<li><a href="{d["lessons"][lid]["id"]}/"><span class="pc-num">{e(d["lessons"][lid].get("code") or "")}</span>{e(d["lessons"][lid]["title"])}</a></li>'
                    for lid in m["lessons"])
                modulos.append(f'<section class="card pc-modulo" data-revela><p class="eyebrow">{e(t["modulo"].format(m=m["num"]))}</p>'
                               f'<h2>{e(m["title"])}</h2><ol class="pc-lista">{items}</ol></section>')
            migas_c = [(t["inicio"], pre + ("" if lang == "es" else "en/")), (t["curso_h1"].format(n=n), None)]
            ld = {"@context": "https://schema.org", "@graph": [
                ld_migas([(t["inicio"], BASE + ("" if lang == "es" else "en/")), (t["curso_h1"].format(n=n), None)]),
                {"@type": "Course", "name": t["curso_h1"].format(n=n), "description": t["curso_desc"].format(n=n, l=len(orden)),
                 "url": url_curso, "inLanguage": lang, "isAccessibleForFree": True, "educationalLevel": "Beginner",
                 "provider": {"@type": "Organization", "name": "Lunadev", "url": "https://lunadev.es/"},
                 "offers": {"@type": "Offer", "category": "Free", "price": "0", "priceCurrency": "EUR"},
                 "hasCourseInstance": {"@type": "CourseInstance", "courseMode": "Online", "courseWorkload": f"PT{len(orden)}H"},
                 "syllabusSections": [{"@type": "Syllabus", "name": m["title"]} for m in d["modules"] if m["lessons"]]},
            ]}
            otros = "".join(f'<a class="pc-chip" href="{pre}{RUTAS[c][lang]}/">{NOMBRE[c]}</a>' for c in RUTAS if c != curso and RUTAS[c][lang])
            cuerpo = f"""{cabecera(pre, lang, t, app_leccion(curso, pre), otro)}
  <main class="contenedor pc" id="contenido">
    {migas(migas_c)}
    <header class="hero pc-hero">
      <div class="hero-estrellas" aria-hidden="true"></div>
      <p class="pc-hero-eyebrow">{len(orden)} {e(t['lecciones'])} · {e(t['temario'])}</p>
      <h1>{e(t['curso_h1'].format(n=n))}</h1>
      <p class="hero-sub">{e(t['curso_intro'].format(n=n))}</p>
      <div class="hero-ctas"><a class="btn lg primary" href="{app_leccion(curso, pre)}">{e(t['empezar_curso'])}</a></div>
    </header>
    <div class="pc-modulos">{''.join(modulos)}</div>
    {f'<p class="pc-otros">{e(t["otros"])}: {otros}</p>' if otros else ''}
  </main>
{pie(pre, lang, t)}"""
            archivos[carpeta + "/index.html"] = documento(
                lang=lang, pre=pre, title=t["curso_title"].format(n=n), desc=t["curso_desc"].format(n=n, l=len(orden)),
                canonical=url_curso, alternos=alternos if carpeta_otra else [], cuerpo=cuerpo, ld=ld)
            urls.append((url_curso, alternos if carpeta_otra else []))

            # --- Una página por lección ---
            pre_l = pre + "../"
            for i, lid in enumerate(orden):
                L = d["lessons"][lid]
                url = f"{url_curso}{lid}/"
                alt_l = ([(lang, url), (otra, f"{BASE}{carpeta_otra}/{lid}/"), ("x-default", f"{BASE}{rutas['es']}/{lid}/")]
                         if carpeta_otra else [])
                otro_l = ((f"{pre_l}{carpeta_otra}/{lid}/", otra.upper(), otra) if carpeta_otra
                          else (pre_l + ("en/" if lang == "es" else ""), otra.upper(), otra))
                modulo = next((m for m in d["modules"] if lid in m["lessons"]), None)
                titulo = L["title"] if n.lower() in L["title"].lower() else f'{L["title"]} {"en" if lang == "es" else "in"} {n}'
                pasos = []
                for st in L["steps"]:
                    contenido = "".join(bloque(b, curso, t) for b in st["blocks"])
                    if contenido:
                        pasos.append(f'<section class="pc-paso"><h2>{e(st["title"])}</h2>{contenido}</section>')
                objetivos = "".join(f"<li>{rich(o)}</li>" for o in L["objectives"])
                ant = d["lessons"][orden[i - 1]] if i > 0 else None
                sig = d["lessons"][orden[i + 1]] if i + 1 < len(orden) else None
                navegacion = (f'<nav class="pc-navegacion" aria-label="{e(t["temario"])}">'
                              + (f'<a href="../{ant["id"]}/"><small>{e(t["anterior"])}</small>{e(ant["title"])}</a>' if ant else "<span></span>")
                              + (f'<a class="pc-sig" href="../{sig["id"]}/"><small>{e(t["siguiente"])}</small>{e(sig["title"])}</a>' if sig else "")
                              + "</nav>")
                practica = (f'<aside class="hero pc-practica"><div class="hero-estrellas" aria-hidden="true"></div>'
                            f'<div><h2>{e(t["practica_t"])}</h2><p>{e(t["practica_p"])}</p></div>'
                            f'<a class="btn lg primary" href="{app_leccion(curso, pre_l, lid)}">{e(t["practica_btn"])}</a></aside>')
                desc = (L.get("teaser") or "") + " " + " · ".join(L["objectives"][:2])
                desc = re.sub(r"[`*]", "", desc).strip()[:300]
                migas_l = [(t["inicio"], pre_l + ("" if lang == "es" else "en/")), (t["curso_h1"].format(n=n), "../"), (L["title"], None)]
                ld = {"@context": "https://schema.org", "@graph": [
                    ld_migas([(t["inicio"], BASE + ("" if lang == "es" else "en/")), (t["curso_h1"].format(n=n), url_curso), (L["title"], None)]),
                    {"@type": "LearningResource", "name": titulo, "description": desc, "url": url, "inLanguage": lang,
                     "learningResourceType": "Lesson", "educationalLevel": "Beginner", "isAccessibleForFree": True,
                     "timeRequired": f"PT{L.get('minutes') or 30}M", "teaches": [re.sub(r"[`*]", "", o) for o in L["objectives"]],
                     "isPartOf": {"@type": "Course", "name": t["curso_h1"].format(n=n), "url": url_curso},
                     "provider": {"@type": "Organization", "name": "Lunadev", "url": "https://lunadev.es/"}},
                ]}
                cuerpo = f"""{cabecera(pre_l, lang, t, app_leccion(curso, pre_l, lid), otro_l)}
  <main class="contenedor pc pc-leccion" id="contenido">
    {migas(migas_l)}
    <article>
      <header class="pc-cabecera">
        <p class="eyebrow">{e(t['modulo'].format(m=modulo['num']) + ' · ' + modulo['title']) if modulo else ''}</p>
        <h1>{e(titulo)}</h1>
        {f'<p class="pc-entradilla">{rich(L["teaser"])}</p>' if L.get('teaser') else ''}
        <p class="pc-meta">{e(L.get('code') or '')} · {L.get('minutes') or 30} {e(t['minutos'])}</p>
      </header>
      {f'<section class="card pc-objetivos"><h2>{e(t["objetivos"])}</h2><ul>{objetivos}</ul></section>' if objetivos else ''}
      {''.join(pasos)}
      {practica}
      {navegacion}
    </article>
  </main>
{pie(pre_l, lang, t)}"""
                archivos[f"{carpeta}/{lid}/index.html"] = documento(
                    lang=lang, pre=pre_l, title=t["leccion_title"].format(t=titulo, n=n), desc=desc,
                    canonical=url, alternos=alt_l, cuerpo=cuerpo, ld=ld)
                urls.append((url, alt_l))
    return archivos, urls
