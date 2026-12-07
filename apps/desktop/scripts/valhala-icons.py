#!/usr/bin/env python3
"""Valhala AI by Indtech — ícono con el ojo de Indtech y todos los assets de escritorio.

Fuente: assets/brand/indtech-logo-white.png (logo de Indtech en blanco, tomado de la plantilla
de presentaciones de Indtech). El script recorta el ojo (lo que está antes del texto "Indtech"),
lo amplía con bordes nítidos y lo monta en blanco sobre el azul marino de la marca (#142850).
Regenera:
  assets/icon*.png|icns|ico, assets/icon.icon/ (macOS 26), assets/appx/ (MSIX),
  public/apple-touch-icon.png, public/nous-girl*.png (BrandMark), packaging/dmg-volume.icns,
  assets/brand/valhala-mark.png, src/valhala/valhala-icon-128.png (insignia de la barra)

Uso (desde apps/desktop):  uv run --with pillow --with numpy python scripts/valhala-icons.py
Requiere: Pillow, numpy, iconutil (macOS).
"""
import os, json, glob, subprocess, tempfile
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A = os.path.join(ROOT, 'assets')
SRC = os.path.join(A, 'brand', 'indtech-logo-white.png')
NAVY = (20, 40, 80, 255)      # #142850, el azul de la plantilla
WHITE = (255, 255, 255, 255)

def eye_mask():
    """Máscara del ojo, ampliada 8x con bordes suaves y nítidos (el original mide ~237 px)."""
    im = Image.open(SRC).convert('RGBA')
    a = np.asarray(im.getchannel('A'))
    xs = np.where((a > 20).any(axis=0))[0]
    gap = next(xs[i] for i in range(len(xs) - 1) if xs[i + 1] - xs[i] > 15)  # fin del ojo, antes de la "I"
    eye = im.crop((0, 0, gap + 1, im.height))
    eye = eye.crop(eye.getchannel('A').getbbox())
    k = 8
    big = eye.getchannel('A').resize((eye.width * k, eye.height * k), Image.LANCZOS).filter(ImageFilter.GaussianBlur(k * 0.35))
    t = np.clip((np.asarray(big).astype(float) - 110) / 40, 0, 1)
    return Image.fromarray((t * t * (3 - 2 * t) * 255).astype(np.uint8))

MASK = eye_mask()

def glyph(width, color):
    m = MASK.copy(); m.thumbnail((width, width), Image.LANCZOS)
    g = Image.new('RGBA', m.size, color); g.putalpha(m); return g

def tile(size, box, off, pad_frac=0.19):
    """Recuadro azul marino redondeado con el ojo en blanco."""
    c = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    ImageDraw.Draw(c).rounded_rectangle((off, off, off + box - 1, off + box - 1), radius=round(box * 0.2237), fill=NAVY)
    g = glyph(box - 2 * round(box * pad_frac), WHITE)
    c.alpha_composite(g, (off + (box - g.width) // 2, off + (box - g.height) // 2))
    return c

def art_only(size, box, off, color=WHITE):
    c = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    g = glyph(box, color); c.alpha_composite(g, (off + (box - g.width) // 2, off + (box - g.height) // 2)); return c

full = lambda z: tile(z, z, 0)
mac = lambda z: tile(z, round(z * 824 / 1024), round(z * 100 / 1024))

full(1024).save(f'{A}/icon.png'); full(1024).save(f'{A}/icon-dark.png'); mac(1024).save(f'{A}/icon-mac.png')
full(1024).save(os.path.join(ROOT, 'public', 'apple-touch-icon.png'))
# BrandMark (src/components/brand-mark.tsx) lee estos nombres: se reemplaza el arte, no el código.
for name in ('nous-girl.png', 'nous-girl-dark.png'):
    w = Image.open(os.path.join(ROOT, 'public', name)).size[0]
    full(w).save(os.path.join(ROOT, 'public', name))
art_only(1024, 1024, 0).save(f'{A}/brand/valhala-mark.png')
# Insignia de la barra lateral del shell rediseñado (src/valhala/nav-badge.tsx).
full(128).save(os.path.join(ROOT, 'src', 'valhala', 'valhala-icon-128.png'))

def icns(dst):
    with tempfile.TemporaryDirectory() as t:
        d = os.path.join(t, 'i.iconset'); os.mkdir(d)
        for z in (16, 32, 128, 256, 512):
            mac(z).save(f'{d}/icon_{z}x{z}.png'); mac(z * 2).save(f'{d}/icon_{z}x{z}@2x.png')
        subprocess.run(['iconutil', '-c', 'icns', d, '-o', dst], check=True)
icns(f'{A}/icon.icns'); icns(f'{A}/icon-dark.icns'); icns(os.path.join(ROOT, 'packaging', 'dmg-volume.icns'))

sizes = [(z, z) for z in (16, 24, 32, 48, 64, 128, 256)]
full(256).save(f'{A}/icon.ico', sizes=sizes); full(256).save(f'{A}/icon-dark.ico', sizes=sizes)

# Icon Composer (macOS 26): el sistema pone el recuadro; nosotros el ojo blanco + relleno navy
IC = f'{A}/icon.icon'
layer = art_only(1024, 640, 192)
layer.save(f'{IC}/Assets/art-light.png'); layer.save(f'{IC}/Assets/art-dark.png'); layer.save(f'{IC}/Assets/mono.png')
spec = json.load(open(f'{IC}/icon.json', encoding='utf-8'))
spec['fill-specializations'] = [{'value': {'solid': 'srgb:0.07843,0.15686,0.31373,1.00000'}},
                                {'appearance': 'dark', 'value': {'solid': 'srgb:0.07843,0.15686,0.31373,1.00000'}}]
with open(f'{IC}/icon.json', 'w', encoding='utf-8') as f:
    json.dump(spec, f, indent=2)
    f.write('\n')

for f in sorted(glob.glob(f'{A}/appx/*.png')):
    w, h = Image.open(f).size
    if w == h: full(w).save(f)
    else:
        z = round(h * 2 / 3); c = Image.new('RGBA', (w, h), (0, 0, 0, 0)); c.alpha_composite(full(z), ((w - z) // 2, (h - z) // 2)); c.save(f)
print('ok: assets de Valhala AI by Indtech (ojo de Indtech) regenerados')
