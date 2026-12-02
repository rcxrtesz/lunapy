"""ZIP de actualización para el hosting: los archivos que han cambiado desde un commit.

Uso:  python tools/zip_publicar.py <commit-del-último-despliegue> publicar/nombre.zip

- Deja fuera lo que no se publica (tools/, tests/, assets-src/, publicar/, *.md, tests*.html…).
- Permisos 0644 (si no, el servidor web no puede leer los archivos).
- Fecha de modificación = la del archivo. Importante: si todos llevan la fecha por defecto de
  ZIP (1980), Apache calcula el ETag con tamaño + fecha, y un archivo que cambia sin cambiar de
  tamaño (sw-assets.js, con la versión siempre de 12 caracteres) da el mismo ETag: los
  navegadores reciben «304 sin cambios» y nunca ven la versión nueva.
"""
import subprocess
import sys
import time
import zipfile
from pathlib import Path

FUERA = ('tools/', 'tests/', 'assets-src/', 'publicar/', 'sitio-lunadev/', '.claude/', 'vendor/java/')


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    desde, destino = sys.argv[1], Path(sys.argv[2])
    nombres = subprocess.run(['git', 'diff', '--name-only', '--diff-filter=ACMR', desde], capture_output=True, text=True, check=True).stdout.split()
    nombres = [n for n in nombres if not n.startswith(FUERA) and not n.endswith('.md') and not (n.startswith('tests') and n.endswith('.html'))]
    with zipfile.ZipFile(destino, 'w', zipfile.ZIP_DEFLATED) as z:
        for n in nombres:
            p = Path(n)
            info = zipfile.ZipInfo(n, date_time=time.localtime(p.stat().st_mtime)[:6])
            info.external_attr = 0o644 << 16
            info.compress_type = zipfile.ZIP_DEFLATED
            z.writestr(info, p.read_bytes())
    print(f'{destino}: {len(nombres)} archivos')
    for n in nombres:
        print('  ' + n)


if __name__ == '__main__':
    main()
