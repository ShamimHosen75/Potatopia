"""Prepare Potatopia brand assets from the supplied source art.

- Removes the flat white background around the supplied logo (edge flood fill,
  so white areas *inside* the artwork such as gloves are preserved).
- Crops to content and exports web sizes.
- Exports favicon sizes from the supplied transparent "P" mark.
Run: python3 scripts/prepare-brand.py
"""
from collections import deque
from pathlib import Path
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "references/brand"
OUT = ROOT / "public/branding"
ICONS = ROOT / "public/icons"
OUT.mkdir(parents=True, exist_ok=True)
ICONS.mkdir(parents=True, exist_ok=True)


def remove_white_bg(im: Image.Image, tol: int = 38) -> Image.Image:
    im = im.convert("RGBA")
    w, h = im.size
    px = im.load()
    bg = bytearray(w * h)  # 1 = background
    q = deque()
    def is_white(x, y):
        r, g, b, _ = px[x, y]
        return r > 255 - tol and g > 255 - tol and b > 255 - tol
    for x in range(w):
        for y in (0, h - 1):
            if is_white(x, y):
                q.append((x, y)); bg[y * w + x] = 1
    for y in range(h):
        for x in (0, w - 1):
            if is_white(x, y) and not bg[y * w + x]:
                q.append((x, y)); bg[y * w + x] = 1
    while q:
        x, y = q.popleft()
        for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
            if 0 <= nx < w and 0 <= ny < h and not bg[ny * w + nx] and is_white(nx, ny):
                bg[ny * w + nx] = 1
                q.append((nx, ny))
    mask = Image.frombytes("L", (w, h), bytes(0 if b else 255 for b in bg))
    mask = mask.filter(ImageFilter.GaussianBlur(1.2))
    im.putalpha(mask)
    return im.crop(im.getbbox())


logo = remove_white_bg(Image.open(SRC / "potatopia-logo-source.png"))
logo.save(ROOT / "references/brand/potatopia-logo-transparent.png", optimize=True)
for width in (1024, 480, 280):
    r = logo.copy(); r.thumbnail((width, width * 2), Image.LANCZOS)
    r.save(OUT / f"potatopia-logo-{width}.webp", quality=90)
    r.save(OUT / f"potatopia-logo-{width}.png", optimize=True)

fav = Image.open(SRC / "potatopia-favicon-source.png").convert("RGBA")
fav = fav.crop(fav.getbbox())
side = max(fav.size)
sq = Image.new("RGBA", (side, side), (0, 0, 0, 0))
sq.paste(fav, ((side - fav.size[0]) // 2, (side - fav.size[1]) // 2), fav)
sq.resize((256, 256), Image.LANCZOS).save(OUT / "favicon.png", optimize=True)
for s in (16, 32, 48, 180, 192, 512):
    sq.resize((s, s), Image.LANCZOS).save(ICONS / f"favicon-{s}.png", optimize=True)
sq.resize((48, 48), Image.LANCZOS).save(ROOT / "public/favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])

# Social share image 1200x630: logo on brand gold with red band.
og = Image.new("RGBA", (1200, 630), (255, 201, 40, 255))
band = Image.new("RGBA", (1200, 210), (217, 22, 32, 255))
og.paste(band, (0, 420))
l = logo.copy(); l.thumbnail((760, 520), Image.LANCZOS)
og.paste(l, ((1200 - l.size[0]) // 2, (630 - l.size[1]) // 2 - 10), l)
og.convert("RGB").save(ROOT / "public/og-image.jpg", quality=88)
print("brand assets ready", logo.size)

# Compact wordmark (lower part of the supplied logo) for small navigation sizes.
w, h = logo.size
word = logo.crop((0, int(h * 0.555), w, h))
word = word.crop(word.getbbox())
word.thumbnail((520, 300), Image.LANCZOS)
word.save(OUT / "potatopia-wordmark.webp", quality=90)
word.save(OUT / "potatopia-wordmark.png", optimize=True)
print("wordmark", word.size)
