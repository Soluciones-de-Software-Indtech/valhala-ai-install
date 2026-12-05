#!/usr/bin/env python3
"""Valhala AI — ícono "V alada" (metálica 3D con filos azules) y todos los assets de escritorio.

Fuente: assets/brand/valhala-v-alada-source.png (render original de Qwen Image 2.1).
El script separa la V alada del fondo (color-to-alpha contra el degradado del
recuadro), la monta sobre un recuadro limpio y regenera:
  assets/icon*.png|icns|ico, assets/icon.icon/ (macOS 26), assets/appx/ (MSIX),
  public/apple-touch-icon.png, public/nous-girl*.png (BrandMark), packaging/dmg-volume.icns, assets/brand/valhala-mark.png

Uso (desde apps/desktop):  uv run --with pillow --with numpy python scripts/valhala-icons.py
Requiere: Pillow, numpy, iconutil (macOS).
"""
import os, json, glob, subprocess, tempfile
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A = os.path.join(ROOT, 'assets')
SRC = os.path.join(A, 'brand', 'valhala-v-alada-source.png')

# Recuadro del render original (medido): x 130..900, y 125..895 -> 770 px
SQ_X, SQ_Y, SQ = 130, 125, 770
# Degradado del recuadro original medido en x=512, por fila
BG_STOPS = [(125, (16, 15, 20)), (200, (11, 11, 16)), (280, (7, 8, 13)), (360, (5, 6, 11)),
            (440, (3, 4, 10)), (520, (1, 3, 9)), (600, (0, 4, 10)), (700, (0, 1, 5)), (895, (0, 0, 3))]

def bg_rows(h, y0, scale):
    ys = np.array([s[0] for s in BG_STOPS], float); cs = np.array([s[1] for s in BG_STOPS], float)
    yy = y0 + np.arange(h) / scale
    return np.stack([np.interp(yy, ys, cs[:, c]) for c in range(3)], 1)  # (h,3)

def extract_art():
    im = np.asarray(Image.open(SRC).convert('RGB')).astype(float)
    crop = im[SQ_Y:SQ_Y + SQ, SQ_X:SQ_X + SQ]
    bg = bg_rows(SQ, SQ_Y, 1.0)[:, None, :]
    d = np.clip(crop - bg, 0, None)
    alpha = np.max(d / np.maximum(255 - bg, 1), axis=2)
    alpha = np.where(alpha < 0.035, 0, alpha)
    col = bg + d / np.maximum(alpha[..., None], 1e-4)
    rgba = np.dstack([np.clip(col, 0, 255), alpha * 255]).astype(np.uint8)
    art = Image.fromarray(rgba, 'RGBA')
    # Solo conservar la región del dibujo (fuera de ella el recuadro original no aporta nada)
    m = Image.new('L', art.size, 0); ImageDraw.Draw(m).rectangle((40, 100, SQ - 40, 690), fill=255)
    art.putalpha(Image.fromarray(np.minimum(np.asarray(art.getchannel('A')), np.asarray(m))))
    return art  # 770x770, coordenadas del recuadro

def tile(size, box, off, art):
    """Recuadro negro-azulado como el original + arte escalado."""
    c = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    k = box / SQ
    g = bg_rows(box, SQ_Y, k)
    grad = Image.fromarray(np.repeat(g[:, None, :], box, 1).astype(np.uint8), 'RGB').convert('RGBA')
    mask = Image.new('L', (box, box), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, box - 1, box - 1), radius=round(box * 0.2237), fill=255)
    c.paste(grad, (off, off), mask)
    # filo sutil superior, como el bisel del original
    rim = Image.new('RGBA', (box, box), (0, 0, 0, 0))
    ImageDraw.Draw(rim).rounded_rectangle((1, 1, box - 2, box - 2), radius=round(box * 0.2237), outline=(60, 70, 95, 90), width=max(1, box // 300))
    c.alpha_composite(rim, (off, off))
    a = art.resize((box, box), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=1.2, percent=60, threshold=2))
    c.alpha_composite(a, (off, off))
    return c

def art_only(size, box, off, art):
    c = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    c.alpha_composite(art.resize((box, box), Image.LANCZOS), (off, off)); return c

art = extract_art()
full = lambda z: tile(z, z, 0, art)
mac = lambda z: tile(z, round(z * 824 / 1024), round(z * 100 / 1024), art)

full(1024).save(f'{A}/icon.png'); full(1024).save(f'{A}/icon-dark.png'); mac(1024).save(f'{A}/icon-mac.png')
full(1024).save(os.path.join(ROOT, 'public', 'apple-touch-icon.png'))
# BrandMark (src/components/brand-mark.tsx) lee estos nombres: se reemplaza el arte, no el código.
for name in ('nous-girl.png', 'nous-girl-dark.png'):
    w = Image.open(os.path.join(ROOT, 'public', name)).size[0]
    full(w).save(os.path.join(ROOT, 'public', name))
art_only(1024, 1024, 0, art).save(f'{A}/brand/valhala-mark.png')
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

# Icon Composer (macOS 26): el sistema pone el recuadro; nosotros la capa de arte + relleno
IC = f'{A}/icon.icon'
layer = art_only(1024, 840, 92, art)
layer.save(f'{IC}/Assets/art-light.png'); layer.save(f'{IC}/Assets/art-dark.png')
a = np.asarray(layer.getchannel('A')).astype(float)
lum = np.asarray(layer.convert('L')).astype(float)
mono = Image.fromarray(np.dstack([np.full_like(a, 255)] * 3 + [np.clip(a * (0.35 + 0.65 * lum / 255), 0, 255)]).astype(np.uint8), 'RGBA')
mono.save(f'{IC}/Assets/mono.png')
spec = json.load(open(f'{IC}/icon.json', encoding='utf-8'))
spec['fill-specializations'] = [{'value': {'solid': 'srgb:0.03137,0.03137,0.04706,1.00000'}},
                                {'appearance': 'dark', 'value': {'solid': 'srgb:0.01961,0.01961,0.03137,1.00000'}}]
with open(f'{IC}/icon.json', 'w', encoding='utf-8') as f:
    json.dump(spec, f, indent=2)
    f.write('\n')

for f in sorted(glob.glob(f'{A}/appx/*.png')):
    w, h = Image.open(f).size
    if w == h: full(w).save(f)
    else:
        z = round(h * 2 / 3); c = Image.new('RGBA', (w, h), (0, 0, 0, 0)); c.alpha_composite(full(z), ((w - z) // 2, (h - z) // 2)); c.save(f)
print('ok: assets Valhala (V alada original) regenerados')
