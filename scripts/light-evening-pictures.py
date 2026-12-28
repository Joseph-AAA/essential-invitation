"""Makes the evening pictures of the Lisu doors look (Premium, `evening: true`) from the daytime ones:
public/gates/lisu-evening/ (every door picture), public/gates/cloud-evening.webp and public/evening/
(sky.webp, curtain.webp, doors.webp). The camera never moves in the door pictures, so one light map fits all.
Run from the project folder: python scripts/light-evening-pictures.py [--test FOLDER | --no-doors | --from NUMBER]   (needs Pillow and numpy)

Easy changes: MOON (the dark blue light), LAMPS (the lanterns' light), BULBS (the string of lights)."""
import os
import sys
from concurrent.futures import ProcessPoolExecutor
from functools import lru_cache
import numpy as np
from PIL import Image, ImageFilter

MOON = np.array([0.17, 0.22, 0.42])
WARM = np.array([1.0, 0.70, 0.38])
# x, y, width, height of each light (share of the picture), and its strength
LAMPS = [
    (0.115, 0.835, 0.30, 0.20, 0.95), (0.885, 0.835, 0.30, 0.20, 0.95),  # the two big lanterns
    (0.5, 0.90, 0.36, 0.10, 0.40),  # light from the path, on the stones
    (0.5, 0.17, 0.62, 0.20, 0.80), (0.5, 0.45, 0.50, 0.34, 0.42),  # the string of lights, and its glow down the doors
]
# the string hangs from the beam in three bows: from, to (x), height (y), and how far it hangs down
BULBS = [(-0.02, 0.27, 0.088, 0.034), (0.27, 0.73, 0.088, 0.040), (0.73, 1.02, 0.088, 0.034)]
PER_BOW = [6, 9, 6]

lum = lambda a: a @ np.array([0.3, 0.59, 0.11])
soft = lambda t: np.clip(t, 0, 1) ** 2 * (3 - 2 * np.clip(t, 0, 1))


def bulbs():
    out = []
    for (x0, x1, y, drop), n in zip(BULBS, PER_BOW):
        for k in range(n):
            t = (k + 0.5) / n
            out.append((x0 + (x1 - x0) * t, y + drop * 4 * t * (1 - t)))
    return out


@lru_cache(None)
def light_map(w, h):
    y, x = np.mgrid[0:h, 0:w]
    x, y = x / w, y / h
    m = np.zeros((h, w))
    for cx, cy, sx, sy, k in LAMPS:
        m += k * np.exp(-(((x - cx) / sx) ** 2 + ((y - cy) / sy) ** 2))
    return m


@lru_cache(None)
def stars(w, h, n, seed=5):
    rng = np.random.default_rng(seed)
    s = np.zeros((h, w))
    for _ in range(n):
        x, y = rng.integers(1, w - 1), rng.integers(1, h - 1)
        b = rng.uniform(0.35, 1) ** 1.6
        s[y, x] = max(s[y, x], b)
        if b > 0.7:
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                s[y + dy, x + dx] = max(s[y + dy, x + dx], b * 0.4)
    return s


def glow(shape, points, r, colour):
    h, w = shape
    a = np.zeros((h, w))
    y, x = np.mgrid[0:h, 0:w]
    for cx, cy in points:
        d = np.hypot(x - cx * w, y - cy * h) / (r * w)
        a = np.maximum(a, np.exp(-(d ** 2)))
    return a[..., None] * np.array(colour)


@lru_cache(None)
def string_light(h, w):
    p = bulbs()
    return glow((h, w), p, 0.030, (0.62, 0.36, 0.12)) + glow((h, w), p, 0.0085, (1.0, 0.86, 0.55))


def doors(img, string=True):
    """One door picture in the evening."""
    a = np.asarray(img.convert("RGB")).astype(float) / 255
    h, w = a.shape[:2]
    y, x = np.mgrid[0:h, 0:w]
    x, y = x / w, y / h
    L = lum(a)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    # flames, and light that shines through (very bright and clearly yellow): they keep their own light
    flame = soft((r - 0.86) / 0.1) * soft((r - b - 0.30) / 0.22) * soft((y - 0.6) / 0.05)
    flame = np.asarray(Image.fromarray((flame * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(w / 240))) / 255
    # outside: all of it at the sides, and in the opening whatever is not wood, ribbon or woven band (those are
    # clearly redder than blue, or finely patterned, so opening the mask with a wide brush removes them)
    k = w / 720
    odd = lambda n: max(3, int(n * k) // 2 * 2 + 1)
    pil = lambda m: Image.fromarray((np.clip(m, 0, 1) * 255).astype("uint8"))
    arr = lambda m: np.asarray(m).astype(float) / 255
    side = ((x < 0.055) | (x > 0.945)) & (y > 0.25) & (y < 0.62)
    # the thatch hangs into the sky at the sides
    side = side & ((L > 0.42) | (y > 0.43))
    hole = (x > 0.165) & (x < 0.835) & (y > 0.238) & (y < 0.60) & (b > r * 0.60) & (L > 0.1)
    core = pil(hole).filter(ImageFilter.MinFilter(odd(11))).filter(ImageFilter.MaxFilter(odd(19)))
    # sunlit snow is as red as wood: small gaps in the mask are filled
    filled = pil(arr(core) * hole).filter(ImageFilter.MaxFilter(odd(27))).filter(ImageFilter.MinFilter(odd(27)))
    hole = np.maximum(arr(core) * arr(pil(hole).filter(ImageFilter.MaxFilter(3))), arr(filled))
    # larger sunlit patches: anything with "outside" on its left, right and above is outside too
    solid = hole > 0.5
    seen = np.logical_or.accumulate
    solid = seen(solid, 1) & seen(solid[:, ::-1], 1)[:, ::-1] & seen(solid, 0)
    hole = np.maximum(hole, solid & (x > 0.3) & (x < 0.7) & (b > r * 0.35) & (y > 0.27))
    # the slivers of sky between the beam and the tops of the open doors
    hole = np.maximum(hole, (x > 0.165) & (x < 0.835) & (y > 0.2405) & (y < 0.285) & (L > 0.45) & (b > r * 0.52))
    hole = hole * (1 - soft((y - 0.445) / 0.04))  # the flower arch keeps its own colours
    gable = (y < 0.095) & (y > 0.06) & (x > 0.36) & (x < 0.64) & (L > 0.55) & (b > r * 0.7)
    side = side * (1 - soft((y - 0.54) / 0.07))
    out = arr(pil(np.maximum(np.maximum(side, hole), gable)).filter(ImageFilter.GaussianBlur(1.1 * k)))
    # further away it is only moonlight: no sunset colours, and the sky itself is evenly dark
    far = L[..., None] * np.array([0.98, 1.0, 1.04]) * 0.8 + a * 0.2
    sky = soft((L - 0.56) / 0.12) * out
    sky = arr(pil(sky).filter(ImageFilter.GaussianBlur(1.0 * k)))
    night = far ** 1.7 * np.array([0.25, 0.32, 0.58])
    dome = np.array([0.055, 0.075, 0.20]) + np.clip((y - 0.24) / 0.2, 0, 1)[..., None] * np.array([0.05, 0.05, 0.10])
    fade = np.where((x > 0.1) & (x < 0.9), 1 - soft((y - 0.27) / 0.085), 1 - soft((y - 0.30) / 0.14))
    sky = sky * fade
    night = night * (1 - sky[..., None]) + dome * sky[..., None]
    near = a ** 1.12 * (MOON + light_map(w, h)[..., None] * WARM)
    lit = near * (1 - out[..., None]) + night * out[..., None]
    lit += (stars(w, h, w * h // 700) * sky)[..., None] * 0.85 * np.array([1, 0.97, 0.9])
    lit = lit * (1 - flame[..., None]) + a * flame[..., None] * 1.05
    # the flames shine into the air
    halo = np.asarray(Image.fromarray((np.clip(flame, 0, 1) * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(w / 26))) / 255
    lit += halo[..., None] * np.array([1.0, 0.55, 0.2]) * 0.55
    if string:
        lit += string_light(h, w)
        # the wire
        for (x0, x1, y0, drop) in BULBS:
            t = (x - x0) / (x1 - x0)
            wire = np.exp(-(((y - (y0 + drop * 4 * t * (1 - t) - 0.006)) * h / (w / 720)) / 1.1) ** 2) * ((t >= 0) & (t <= 1))
            lit = lit * (1 - 0.75 * wire[..., None])
    return Image.fromarray((np.clip(lit, 0, 1) * 255).astype("uint8"))


def one(job):
    src, out, q = job
    doors(Image.open(src)).save(out, quality=q, method=5)


def sky():
    """Hkakabo Razi at night: moonlight, stars, and lamps in the village windows."""
    a = np.asarray(Image.open("public/ground/sunset.webp").convert("RGB")).astype(float) / 255
    h, w = a.shape[:2]
    y, x = np.mgrid[0:h, 0:w]
    y, x = y / h, x / w
    L = lum(a)
    night = np.clip((L - 0.12) * 1.1, 0, 1)[..., None] ** 1.75 * np.array([0.30, 0.37, 0.62]) + np.array([0.012, 0.016, 0.05])
    # the open sky: above the ridge, where the painting is smooth (leaving out the painting's small cloud)
    pil = lambda m, r: np.asarray(Image.fromarray((np.clip(m, 0, 1) * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(r))) / 255
    rough = pil(np.abs(L - pil(L, 4)) * 40, 2)
    rough[(x > 0.12) & (x < 0.45) & (y < 0.172)] = 0
    ridge = np.array([np.argmax((rough[:, i] > 0.3) & (np.arange(h) > h * 0.13)) or h * 0.29 for i in range(w)]).astype(float)
    i, j = int(w * 0.35), int(w * 0.47)  # where the cloud touches the ridge
    ridge[i:j] = np.linspace(ridge[i - 9 : i].mean(), ridge[j : j + 9].mean(), j - i)
    ridge = np.median(np.lib.stride_tricks.sliding_window_view(np.pad(ridge, 7, mode="edge"), 15), axis=1)
    ridge = np.minimum(np.convolve(np.pad(ridge, 3, mode="edge"), np.ones(7) / 7, "valid"), 0.29 * h) + 5
    m = np.clip((ridge[None, :] - y * h) / 5 + 0.5, 0, 1)
    dome = np.array([0.045, 0.06, 0.17]) + (np.clip(y / 0.3, 0, 1) ** 1.6)[..., None] * np.array([0.07, 0.085, 0.17])
    out = night * (1 - m[..., None]) + dome * m[..., None]
    s = stars(w, h, w * h // 1500, 11)
    # lamps in the village
    homes = [(0.235, 0.716), (0.262, 0.715), (0.372, 0.706), (0.395, 0.705), (0.478, 0.697), (0.505, 0.695), (0.66, 0.688), (0.785, 0.664), (0.81, 0.661)]
    out += glow((h, w), homes, 0.045, (0.42, 0.22, 0.07)) + glow((h, w), homes, 0.0055, (1.0, 0.72, 0.34))
    out += (s * m)[..., None] * np.array([1, 0.97, 0.9]) * 0.95
    return Image.fromarray((np.clip(out, 0, 1) * 255).astype("uint8"))


def curtain():
    """The silk curtains in the evening: golden light from above, blue shade towards the hem."""
    im = Image.open("public/ground/curtain.webp").convert("RGBA")
    a = np.asarray(im).astype(float) / 255
    h, w = a.shape[:2]
    y = (np.arange(h) / h)[:, None, None]
    top = np.array([0.98, 0.76, 0.46]) * np.exp(-((y / 0.62) ** 2)) * 0.95
    rgb = a[..., :3] ** 1.25 * (top + np.array([0.30, 0.27, 0.40]))
    return Image.fromarray((np.clip(np.dstack([rgb, a[..., 3:]]), 0, 1) * 255).astype("uint8"), "RGBA")


def cloud():
    a = np.asarray(Image.open("public/gates/cloud.webp").convert("RGBA")).astype(float) / 255
    a[..., :3] = a[..., :3] ** 1.6 * np.array([0.19, 0.23, 0.38])
    return Image.fromarray((np.clip(a, 0, 1) * 255).astype("uint8"), "RGBA")


if __name__ == "__main__":
    test = sys.argv[2] if len(sys.argv) > 2 and sys.argv[1] == "--test" else None
    if test:
        ims = [doors(Image.open(f"public/gates/lisu/{n}.webp")).resize((480, 853)) for n in ("020", "044", "076")]
        ims.append(sky().resize((569, 853)))
        c = curtain().resize((480, 853))
        back = sky().resize((480, 853))
        back.paste(c, (0, 0), c)
        ims.append(back)
        sheet = Image.new("RGB", (480 * 4 + 569, 853))
        at = 0
        for im in ims:
            sheet.paste(im, (at, 0))
            at += im.width
        sheet.save(f"{test}/doors.jpg", quality=90)
    else:
        os.makedirs("public/gates/lisu-evening", exist_ok=True)
        os.makedirs("public/evening", exist_ok=True)
        names = [] if "--no-doors" in sys.argv else sorted(os.listdir("public/gates/lisu"))
        if "--from" in sys.argv:
            names = [n for n in names if n >= sys.argv[-1]]
        with ProcessPoolExecutor(max(1, min(6, (os.cpu_count() or 2) // 2))) as pool:
            list(pool.map(one, [(f"public/gates/lisu/{n}", f"public/gates/lisu-evening/{n}", 76) for n in names]))
        sky().save("public/evening/sky.webp", quality=80, method=6)
        curtain().save("public/evening/curtain.webp", quality=84, method=6)
        cloud().save("public/gates/cloud-evening.webp", quality=80, method=6)
        doors(Image.open("design-sources/lisu-gate-open.png")).save("public/evening/doors.webp", quality=80, method=6)
