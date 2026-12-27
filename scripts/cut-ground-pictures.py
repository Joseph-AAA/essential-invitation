"""Cuts the pictures of the Signature "wedding ground" look (public/ground/) out of design-sources/:
curtain.webp, disc.webp, band.webp, bow.webp, sunset.webp, teak.webp.
Run from the project folder: python scripts/cut-ground-pictures.py   (needs Pillow and numpy)"""
import os
import numpy as np
from PIL import Image, ImageFilter

OUT = "public/ground"
os.makedirs(OUT, exist_ok=True)


def save(rgb, alpha, name, q=84):
    a = np.dstack([np.clip(rgb, 0, 255), np.clip(alpha, 0, 1) * 255]).astype("uint8")
    im = Image.fromarray(a, "RGBA")
    im.save(f"{OUT}/{name}", quality=q, method=6)
    print(name, im.size, os.path.getsize(f"{OUT}/{name}") // 1024, "KB")


# The curtain: everything clearly greener than it is red or blue is background.
c = np.asarray(Image.open("design-sources/lisu-curtain-green.jpg").convert("RGB")).astype(float)
r, g, b = c[..., 0], c[..., 1], c[..., 2]
spill = g - np.maximum(r, b)
alpha = 1 - np.clip((spill - 18) / 70, 0, 1)
alpha = np.asarray(Image.fromarray((alpha * 255).astype("uint8")).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.6))) / 255.0
clean = c.copy()
clean[..., 1] = np.minimum(g, np.maximum(r, b) * 1.0)  # no green edge
save(clean, alpha, "curtain.webp", 86)

d = np.asarray(Image.open("design-sources/lisu-gate-closed.png").convert("RGB")).astype(float)

# One silver disc from the door frame.
cx, cy, rad = 112.5, 353.5, 21
s = 24
y, x = np.mgrid[0:2 * s, 0:2 * s]
disc = d[int(cy) - s:int(cy) + s, int(cx) - s:int(cx) + s]
big = np.asarray(Image.fromarray(disc.astype("uint8")).resize((96, 96), Image.LANCZOS)).astype(float)
y, x = np.mgrid[0:96, 0:96]
save(big, np.clip((rad * 2 - np.hypot(x - 48, y - 48)) / 1.6, 0, 1), "disc.webp", 90)

# The woven band across the door (mirrored, so it repeats without a seam).
band = d[594:673, 520:748]
band = np.concatenate([band, band[:, ::-1]], 1)
save(band, np.ones(band.shape[:2]), "band.webp", 84)

# The red bow: in red silk green and blue are about equal; in wood there is far more green than blue.
box = d[755:1165, 345:595]
rr, gg, bb = box[..., 0], box[..., 1], box[..., 2]
red = np.clip((0.15 - (gg - bb) / np.maximum(rr, 1)) / 0.06, 0, 1) * np.clip((rr - gg - 34) / 26, 0, 1)
h, w = red.shape
y, x = np.mgrid[0:h, 0:w]
loops = (y < 165) & (x > 4) & (x < 243)
low = np.maximum(y - 320, 0)
tails = (y >= 150) & (((x > 49 - low * 0.18) & (x < 122)) | ((x > 126) & (x < 199 + low * 0.18)))
gap = (y > 88) & (x > 113 - (y - 90) * 0.02) & (x < 129 + (y - 90) * 0.045)  # between the tails
under = (x < 72) & (y > 370) | (x >= 72) & (x < 110) & (y > 363 + (x - 72) * 1.24)  # below the notches
under |= (x > 172) & (y > 370) | (x > 138) & (x <= 172) & (y > 363 + (172 - x) * 1.45)
m = Image.fromarray((red * (loops | tails) * ~gap * ~under * 255).astype("uint8"))
m = m.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.MinFilter(5)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(0.9))
save(box, np.asarray(m) / 255.0, "bow.webp", 88)

# Hkakabo Razi at sunset: the studio's painting, warmed.
p = Image.open("design-sources/putao-hkakabo-razi-portrait-original.png").convert("RGB")
p = p.resize((900, round(p.height * 900 / p.width)), Image.LANCZOS)
a = np.asarray(p).astype(float) / 255
H, W = a.shape[:2]
y = np.linspace(0, 1, H)[:, None, None]
lum = (a * [0.3, 0.59, 0.11]).sum(2, keepdims=True)
warm = lum * np.array([1.12, 0.86, 0.74]) + np.array([0.06, 0.0, 0.02])
rose = lum * np.array([0.98, 0.72, 0.80]) + np.array([0.05, 0.02, 0.07])
tone = rose * (1 - np.clip(1.6 - y * 4, 0, 1)) + warm * np.clip(1.6 - y * 4, 0, 1)
a = a * 0.38 + tone * 0.62
a = a * (1 - 0.35 * np.clip((y - 0.45) / 0.55, 0, 1))
save(a * 255, np.ones((H, W)), "sunset.webp", 74)

# Teak: long grain, drawn with noise.
rng = np.random.default_rng(5)
W, H = 640, 900
def noise(kx, ky):
    return np.asarray(Image.fromarray(rng.random((ky, kx)).astype("f4")).resize((W, H), Image.BICUBIC))
bend = noise(3, 5) * 12
xx = (np.arange(W)[None, :] + bend) % W
fine = np.take_along_axis(noise(300, 10), xx.astype(int), 1)
mid = np.take_along_axis(noise(60, 5), xx.astype(int), 1)
grain = 0.55 * mid + 0.45 * fine
base = np.array([112, 58, 27.0]) + (grain[..., None] - 0.5) * np.array([74, 44, 24.0]) + (noise(3, 3)[..., None] - 0.5) * 16
save(base, np.ones((H, W)), "teak.webp", 70)

# The ending: the open doors at night. Everything turns to moonlight, except the lanterns and candles.
o = np.asarray(Image.open("design-sources/lisu-gate-open.png").convert("RGB")).astype(float) / 255
H, W = o.shape[:2]
y, x = np.mgrid[0:H, 0:W]
lum = (o * [0.3, 0.59, 0.11]).sum(2)
flame = np.clip((o[..., 0] - o[..., 2] - 0.3) / 0.25, 0, 1) * np.clip((lum - 0.52) / 0.2, 0, 1) * (y > 985)
blur = lambda m, r: np.asarray(Image.fromarray((np.clip(m, 0, 1) * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(r))).astype(float) / 255
glow = np.clip(blur(flame, 12) * 1.5 + blur(flame, 55) * 3.2, 0, 1)[..., None]
night = (lum[..., None] ** 1.35) * np.array([0.34, 0.41, 0.72]) + np.array([0.012, 0.014, 0.045])
a = night * (1 - glow) + o * np.array([1.05, 0.86, 0.7]) * glow
a = np.maximum(a, o * flame[..., None])
rng = np.random.default_rng(9)
sky = (y > 412) & (y < 640) & (x > 282) & (x < 658) & (o[..., 2] > 0.6) & (np.abs(o[..., 0] - o[..., 2]) < 0.3)
stars = np.zeros((H, W))
for _ in range(400):
    sx, sy = rng.integers(286, 654), rng.integers(414, 610)
    if sky[sy, sx] and sky[min(sy + 55, H - 1), sx] and rng.random() < 0.35:
        stars[sy, sx] = 0.5 + rng.random() * 0.5
        if rng.random() < 0.3:
            stars[sy : sy + 2, sx : sx + 2] = 1
a = np.clip(a + (stars * 0.9 + blur(stars, 1.2) * 1.4)[..., None], 0, 1)
save(a * 255, np.ones((H, W)), "night.webp", 78)
