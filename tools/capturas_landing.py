"""
Rehace las capturas reales de la app que enseña la landing (landing/capturas/*.webp).

    python serve.py 5180            # en otra terminal: la app en local
    python tools/capturas_landing.py

Abre la app con Chrome sin ventana, con un progreso de ejemplo (tools/captura-app.html),
en español y en inglés. Una a una: si se lanzan a la vez, se quedan en la pantalla de carga.
"""
import os
import shutil
import subprocess
import sys
import tempfile
import urllib.parse

from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
URL = "http://localhost:5180/tools/captura-app.html"
CHROME = next((c for c in [r"C:\Program Files\Google\Chrome\Application\chrome.exe",
                           r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"] if os.path.exists(c)), None)
LAB = {"es": 'nombres = ["Luna", "Sol", "Vega"]\nfor nombre in nombres:\n    print("Hola,", nombre)\n',
       "en": 'names = ["Luna", "Sol", "Vega"]\nfor name in names:\n    print("Hello,", name)\n'}
PANTALLAS = [  # nombre, ruta de la app, tema, tamaño
    ("inicio", "#/", "light", (1280, 800)),
    ("mapa", "#/mapa", "light", (1280, 800)),
    ("leccion", "#/leccion/variables/1", "light", (1280, 800)),
    ("desafio", "#/desafios/var-fix", "light", (1280, 800)),
    ("lab", "#/lab", "dark", (1280, 800)),
    ("progreso", "#/progreso", "light", (1280, 800)),
    ("movil", "#/", "dark", (390, 844)),
]


def main():
    if not CHROME:
        sys.exit("No encuentro Chrome ni Edge")
    tmp = tempfile.mkdtemp()
    try:
        for lang in ("es", "en"):
            for nombre, ruta, tema, (w, h) in PANTALLAS:
                q = {"lang": lang, "tema": tema, "r": ruta}
                if nombre == "lab":
                    q["lab"] = LAB[lang]
                png = os.path.join(tmp, f"{nombre}-{lang}.png")
                if w < 500:  # Chrome sin ventana no baja de ~500 px: el móvil se emula aparte
                    subprocess.run(["node", os.path.join(ROOT, "tools", "captura-movil.mjs"), CHROME,
                                    f"{URL}?{urllib.parse.urlencode(q)}", png, str(w), str(h)], check=True, timeout=180)
                else:
                    subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--no-first-run",
                                    f"--user-data-dir={os.path.join(tmp, 'perfil-' + nombre + lang)}", f"--window-size={w},{h}",
                                    "--force-device-scale-factor=2", "--virtual-time-budget=40000", f"--screenshot={png}",
                                    f"{URL}?{urllib.parse.urlencode(q)}"], capture_output=True, timeout=180)
                im = Image.open(png).convert("RGB")
                ancho = 1600 if w > 1000 else 780
                im = im.resize((ancho, round(im.height * ancho / im.width)), Image.LANCZOS)
                destino = os.path.join(ROOT, "landing", "capturas", f"{nombre}-{lang}.webp")
                im.save(destino, "WEBP", quality=80, method=6)
                print("escrita", os.path.relpath(destino, ROOT))
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    print("Revisa que ninguna se haya quedado en la pantalla de carga (la moto).")


if __name__ == "__main__":
    main()
