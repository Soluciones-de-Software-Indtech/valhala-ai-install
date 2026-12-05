#!/usr/bin/env python3
"""Valhala AI — ilustraciones nórdicas del shell rediseñado.

Reemplaza el arte de Nous conservando nombres y tamaños exactos (src/assets/*.avif), así
portal-artwork.css y el resto del código de upstream no cambian. Las fuentes son renders de
Qwen Image 2.1 guardados en assets/brand/art/<nombre>.avif.

Uso (desde apps/desktop):
  uv run --no-project --with pillow python scripts/valhala-art.py [--import DIR_CON_PNG]
--import copia los PNG recién generados a assets/brand/art/ (AVIF calidad alta) antes de exportar.
"""
import os, sys, glob
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'assets', 'brand', 'art')
OUT = os.path.join(ROOT, 'src', 'assets')

# fuente -> [(destino, ancho, alto)]
MAP = {
    'angel': [('artwork-angel', 1740, 1107), ('artwork-angel-thumb', 629, 400)],
    'ascend': [('artwork-ascend', 1469, 1122), ('artwork-ascend-thumb', 524, 400)],
    'karborn': [('artwork-karborn', 1338, 986), ('artwork-karborn-thumb', 543, 400)],
    'cathedral': [('artwork-cathedral', 1600, 1600), ('artwork-cathedral-thumb', 400, 400)],
    'forest': [('artwork-forest', 1600, 1600), ('artwork-forest-thumb', 400, 400)],
    'sword': [('artwork-sword', 1600, 1600), ('artwork-sword-thumb', 400, 400)],
    'throne': [('artwork-throne', 1600, 1600), ('artwork-throne-thumb', 400, 400)],
    'lattice': [('artwork-lattice', 1600, 1600), ('artwork-lattice-thumb', 400, 400),
                ('settings-agent-lattice', 582, 582)],
    'hero-stream': [('page-hero-stream-dark', 1290, 492)],
    'hero-tide': [('page-hero-tide-dark', 1536, 804)],
    'portrait': [('account-portrait', 480, 268)],
}

# Alas grabadas (blanco sobre negro): la luminancia pasa a ser el alfa.
# wing-ghost = trazo blanco; wing = trazo azul Valhala (como el original de Nous, alfa máx. ~88%).
WING = [('artwork-wing-ghost', 1600, (255, 255, 255), 1.0), ('artwork-wing-ghost-thumb', 400, (255, 255, 255), 1.0),
        ('artwork-wing', 1600, (20, 110, 230), 0.88), ('artwork-wing-thumb', 400, (20, 110, 230), 0.88)]


def export_wing(im):
    lum = im.convert('L')
    for dest, size, color, amax in WING:
        a = cover(lum, size, size).point(lambda v: 0 if v < 24 else min(255, round((v - 24) * 255 / 200 * amax)))
        out = Image.new('RGBA', (size, size), color + (0,))
        out.putalpha(a)
        out.save(os.path.join(OUT, f'{dest}.avif'), quality=70)
        yield dest


def cover(im, w, h):
    """Escala y recorta al centro, como background-size: cover."""
    k = max(w / im.width, h / im.height)
    r = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    x, y = (r.width - w) // 2, (r.height - h) // 2
    return r.crop((x, y, x + w, y + h))


def main():
    if '--import' in sys.argv:
        src_dir = sys.argv[sys.argv.index('--import') + 1]
        os.makedirs(SRC, exist_ok=True)
        for name in [*MAP, 'wing']:
            png = os.path.join(src_dir, f'{name}.png')
            if os.path.exists(png):
                Image.open(png).convert('RGB').save(os.path.join(SRC, f'{name}.avif'), quality=90)
    done = []
    for name, targets in MAP.items():
        f = os.path.join(SRC, f'{name}.avif')
        if not os.path.exists(f):
            continue
        im = Image.open(f).convert('RGB')
        for dest, w, h in targets:
            cover(im, w, h).save(os.path.join(OUT, f'{dest}.avif'), quality=62)
            done.append(dest)
    wing = os.path.join(SRC, 'wing.avif')
    if os.path.exists(wing):
        done += list(export_wing(Image.open(wing).convert('RGB')))
    print('ok:', ', '.join(done) or 'nada que exportar')


main()
