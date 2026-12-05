"""Valhala AI: builds the remaining Nous-named art from Valhala sources.

- src/assets/agent-avatars-sheet.avif   256 orb avatars (16x16 cells of 160px) cut from the
  Nordic scenes in assets/brand/art/avatars/*.png.
- src/assets/sidebar-agent-crt.avif     agent-card texture, from assets/brand/art/sidebar-aurora-crt.png.
- src/assets/page-hero-*-light.avif     light heroes, derived from our dark heroes.
- src/assets/page-hero-veil-{dark,light}.avif   from the aurora scene.
- packaging/valhala-dmg.tiff            DMG window background (1x + 2x frames), from artwork-cathedral.

Run: uv run --no-project --with pillow --with numpy python scripts/valhala-sheets.py [avatars|crt|heroes|veil|all]
"""

import random
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parent.parent
ART = ROOT / 'assets' / 'brand' / 'art'
OUT = ROOT / 'src' / 'assets'

CELL, GRID, MARGIN = 160, 16, 2
CELL_BG = 30  # the dark gray around each circle in the original sheet

DARK_STOPS = [(0.0, (4, 6, 12)), (0.55, (15, 58, 107)), (1.0, (223, 233, 242))]
LIGHT_INK = np.array([14, 95, 191], dtype=float)  # Valhala light primary #0e5fbf


def save_avif(img: Image.Image, path: Path, quality: int = 60) -> None:
    img.save(path, 'AVIF', quality=quality)
    print(f'{path.relative_to(ROOT)} {img.size}')


def gradient_map(lum: np.ndarray, stops) -> np.ndarray:
    out = np.zeros((*lum.shape, 3))
    for c in range(3):
        out[..., c] = np.interp(lum, [s[0] for s in stops], [s[1][c] for s in stops])
    return out


def avatars() -> None:
    sources = sorted((ART / 'avatars').glob('*.png'))
    if len(sources) < 8:
        sys.exit(f'need 8 avatar scenes in assets/brand/art/avatars, found {len(sources)}')
    rng = random.Random(1781)
    scenes = [ImageOps.autocontrast(Image.open(p).convert('L'), cutoff=1) for p in sources]
    inner = CELL - 2 * MARGIN
    mask = Image.new('L', (inner * 4, inner * 4), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, inner * 4 - 1, inner * 4 - 1), fill=255)
    mask = mask.resize((inner, inner), Image.LANCZOS)
    sheet = Image.new('L', (CELL * GRID, CELL * GRID), 255)
    for i in range(GRID * GRID):
        scene = scenes[i % len(scenes)]
        w, h = scene.size
        for _ in range(40):  # keep crops with real detail, not flat sky
            side = int(min(w, h) * rng.uniform(0.16, 0.62))
            x, y = rng.randint(0, w - side), rng.randint(0, h - side)
            crop = scene.crop((x, y, x + side, y + side))
            if np.asarray(crop, dtype=float).std() > 38:
                break
        if rng.random() < 0.5:
            crop = ImageOps.mirror(crop)
        crop = crop.resize((inner, inner), Image.LANCZOS)
        cell = Image.new('L', (inner, inner), CELL_BG)
        cell.paste(crop, (0, 0), mask)
        sheet.paste(cell, ((i % GRID) * CELL + MARGIN, (i // GRID) * CELL + MARGIN))
    save_avif(sheet, OUT / 'agent-avatars-sheet.avif', quality=70)


def crt() -> None:
    src = Image.open(ART / 'sidebar-aurora-crt.png').convert('L')
    img = ImageOps.fit(src, (612, 1329), Image.LANCZOS)
    save_avif(ImageOps.autocontrast(img, cutoff=0.5), OUT / 'sidebar-agent-crt.avif')


LIGHT_SIZES = {'stream': (1290, 492), 'tide': (1024, 536), 'veil': (1290, 720)}  # the originals' sizes


def light_from_dark(name: str) -> None:
    dark = Image.open(OUT / f'page-hero-{name}-dark.avif').convert('L').resize(LIGHT_SIZES[name], Image.LANCZOS)
    lum = np.asarray(ImageOps.autocontrast(dark, cutoff=1), dtype=float)[..., None] / 255
    rgb = 255 * (1 - lum) + LIGHT_INK * lum
    save_avif(Image.fromarray(rgb.clip(0, 255).astype('uint8')), OUT / f'page-hero-{name}-light.avif')


def heroes() -> None:
    for name in ('stream', 'tide'):
        light_from_dark(name)


def veil() -> None:
    src = Image.open(ART / 'avatars' / 'aurora.png').convert('L')
    img = ImageOps.fit(src, (1290, 720), Image.LANCZOS, centering=(0.5, 0.2)).filter(ImageFilter.GaussianBlur(1.2))
    lum = np.asarray(ImageOps.autocontrast(img, cutoff=1), dtype=float) / 255
    ramp = np.clip(np.linspace(-0.25, 1.15, lum.shape[1]), 0, 1)[None, :]  # art on the right, text on the left
    lum = lum * ramp
    save_avif(Image.fromarray(gradient_map(lum, DARK_STOPS).astype('uint8')), OUT / 'page-hero-veil-dark.avif')
    light_from_dark('veil')


def dmg() -> None:
    import subprocess
    import tempfile

    from PIL import ImageDraw

    art = Image.open(OUT / 'artwork-cathedral.avif').convert('L')
    frames = []
    tmp = Path(tempfile.mkdtemp())
    for scale, dpi in ((1, 72), (2, 144)):
        size = (769 * scale, 457 * scale)
        base = ImageOps.fit(art, size, Image.LANCZOS, centering=(0.5, 0.45))
        lum = np.asarray(ImageOps.autocontrast(base, cutoff=1), dtype=float) / 255 * 0.8
        rgb = gradient_map(lum, [(0.0, (5, 8, 20)), (0.6, (14, 62, 120)), (1.0, (170, 215, 240))])
        img = Image.fromarray(rgb.astype('uint8'))
        draw = ImageDraw.Draw(img)
        # Arrow from the app icon (x 253) to Applications (x 512), at the icons' height (y ~228 of 457).
        y, x0, x1, w = 228 * scale, 345 * scale, 425 * scale, 6 * scale
        draw.rounded_rectangle((x0, y - w // 2, x1 - 10 * scale, y + w // 2), radius=w // 2, fill=(240, 246, 252))
        draw.polygon([(x1, y), (x1 - 22 * scale, y - 16 * scale), (x1 - 22 * scale, y + 16 * scale)], fill=(240, 246, 252))
        frame = tmp / f'dmg{scale}.tiff'
        img.save(frame, dpi=(dpi, dpi))
        frames.append(str(frame))
    out = ROOT / 'packaging' / 'valhala-dmg.tiff'
    subprocess.run(['tiffutil', '-cat', *frames, '-out', str(out)], check=True)
    print(f'{out.relative_to(ROOT)}')


if __name__ == '__main__':
    steps = {'avatars': avatars, 'crt': crt, 'heroes': heroes, 'veil': veil, 'dmg': dmg}
    which = sys.argv[1] if len(sys.argv) > 1 else 'all'
    for name, fn in steps.items():
        if which in (name, 'all'):
            fn()
