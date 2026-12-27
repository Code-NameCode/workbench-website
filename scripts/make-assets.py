"""Build-asset generator for the Goodstuff-Work launch site.
Produces: optimized WebP screenshots, branded favicon/apple-touch icons, OG image.
Run: python scripts/make-assets.py
"""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MEDIA = os.path.join(ROOT, 'launcher-media')
OUT_SHOTS = os.path.join(ROOT, 'screenshots')
APP_PUBLIC = r'C:\Users\Marketing\Personal\Github\Workbench\public'
FONTS = os.path.join(APP_PUBLIC, 'fonts')

os.makedirs(OUT_SHOTS, exist_ok=True)

SHOTS = ['01-new-session', '02-chat', '03-mobile-artifact', '04-custom-theme', '05-desktop-artifact', '06-daylight']

# ---------- 1. WebP screenshots (keep 1920px masters, q80) ----------
total = 0
for name in SHOTS:
    src = os.path.join(MEDIA, name + '.png')
    im = Image.open(src).convert('RGB')
    dst = os.path.join(OUT_SHOTS, name + '.webp')
    im.save(dst, 'WEBP', quality=80, method=6)
    total += os.path.getsize(dst)
    print(f'{name}.webp  {im.size}  {os.path.getsize(dst)//1024} KB')
print(f'screenshots total: {total//1024} KB')

# ---------- 2. Glyph from the official app icon (label strip removed) ----------
icon = Image.open(os.path.join(APP_PUBLIC, 'icon-512.png')).convert('RGBA')
w, h = icon.size
# The SVG label sits below y=88/104 of the canvas; crop it away and re-center on black.
glyph = icon.crop((0, 0, w, int(h * 84 / 104)))
canvas = Image.new('RGBA', (w, h), (0, 0, 0, 0))
canvas.paste(glyph, (0, (h - glyph.size[1]) // 2), glyph)

# raster icons: glyph centered on #080808, rounded-square mask
for dim, name in [(180, 'apple-touch-icon.png'), (48, 'icon-48.png'), (192, 'icon-192.png')]:
    out = canvas.resize((dim, dim), Image.LANCZOS)
    flat = Image.new('RGBA', (dim, dim), (8, 8, 8, 255))
    flat.paste(out, (0, 0), out)
    rmask = Image.new('L', (dim, dim), 0)
    ImageDraw.Draw(rmask).rounded_rectangle([0, 0, dim - 1, dim - 1], radius=dim // 5, fill=255)
    flat.putalpha(rmask)
    flat.save(os.path.join(ROOT, name))
    print(name, 'written')

# ---------- 3. OG image 1200x630 ----------
W, H = 1200, 630
og = Image.new('RGB', (W, H), (8, 8, 8))

# ambient emerald glow, upper right + lower left, very low intensity
glow = Image.new('RGB', (W, H), (8, 8, 8))
gd = ImageDraw.Draw(glow)
gd.ellipse([W*0.45, -H*0.55, W*1.55, H*0.75], fill=(16, 66, 48))
gd.ellipse([-W*0.35, H*0.55, W*0.45, H*1.6], fill=(12, 48, 36))
glow = glow.filter(ImageFilter.GaussianBlur(140))
og = Image.blend(og, glow, 0.55)

# giant glyph, right side, soft
g = canvas.resize((560, 560), Image.LANCZOS)
halo = Image.new('RGBA', (W, H), (0, 0, 0, 0))
halo.paste(g, (W - 560 + 40, (H - 560)//2 + 20), g)
halo = halo.filter(ImageFilter.GaussianBlur(10))
og.paste(halo, (0, 0), halo)
og.paste(g, (W - 560 + 40, (H - 560)//2 + 20), g)

draw = ImageDraw.Draw(og)
def font(name, size):
    return ImageFont.truetype(os.path.join(FONTS, name), size)

EMERALD = (101, 223, 174)
SILVER = (168, 176, 172)
WHITE = (245, 247, 246)

# badge pill
bf = font('Inter-Regular.ttf', 21)
badge = 'Goodstuff-Work V1'
bw = draw.textlength(badge, font=bf)
bx, by = 72, 118
draw.rounded_rectangle([bx, by, bx + bw + 52, by + 44], radius=22, fill=(20, 20, 20), outline=(52, 60, 56), width=1)
draw.ellipse([bx + 22, by + 17, bx + 32, by + 27], fill=EMERALD)
draw.text((bx + 42, by + 10), badge, font=bf, fill=SILVER)

# headline
hf = font('Inter-Bold.ttf', 74)
draw.text((72, 210), 'Your AI coding', font=hf, fill=WHITE)
tw1 = draw.textlength('Your AI coding', font=hf)
draw.text((72, 300), 'workspace.', font=hf, fill=WHITE)
tw2 = draw.textlength('workspace', font=hf)
draw.text((72 + tw2, 300), '.', font=hf, fill=EMERALD)

# supporting line
sf = font('Inter-Regular.ttf', 27)
draw.text((74, 425), 'AI agents, code, terminals and projects —', font=sf, fill=SILVER)
draw.text((74, 464), 'one local-first workspace for Windows and Android.', font=sf, fill=SILVER)

og.save(os.path.join(ROOT, 'og.jpg'), 'JPEG', quality=88, optimize=True)
print('og.jpg', os.path.getsize(os.path.join(ROOT, 'og.jpg'))//1024, 'KB')
