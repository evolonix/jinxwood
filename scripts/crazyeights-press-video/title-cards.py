"""Renders the animated opening and closing cards for Crazy Eights's press clip.

Made from Pinochle's (scripts/pinochle-press-video/title-cards.py): the same beats and
timings with Crazy Eights's cards, words and colors (tools/game.conf's HERO_COLORS).

python3 title-cards.py SCRATCH ICON [intro|outro|both|preview]  ->  SCRATCH/intro/f_%04d.png, SCRATCH/outro/f_%04d.png
The opening card's pill reads CRAZYEIGHTS_PILL (default "NEW") and the
closing card's chips CRAZYEIGHTS_CHIPS (comma-separated). CRAZYEIGHTS_FORMAT=portrait
renders natively at 1080x1920 for the vertical cut (2.0): the same cards and
timings, laid out for 9:16 — larger fan, narrower wordmark, chips on two rows.
CRAZYEIGHTS_STORES picks the closing card's stores: "apple" (the default — the
App Store and Apple's devices; the cut the featuring nomination links),
"apple+google" (adds Google Play and Android, for once the Play listing is live)
or "google" (Google Play and Android devices only, no online play — the Play
listing's YouTube video; its pill defaults to "NOW ON GOOGLE PLAY").
Card faces are cut from the game's own How to Play screen (cards/*.png).
Palette from the game's Mulberry hero colors.
"""
import math, os, random, sys
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont, ImageMath

S, ICON = sys.argv[1], sys.argv[2]
STORES = os.environ.get("CRAZYEIGHTS_STORES", "apple")
APPLE = STORES != "google"
GOOGLE = STORES in ("apple+google", "google")
PILL = os.environ.get("CRAZYEIGHTS_PILL", "NEW" if APPLE else "NOW ON GOOGLE PLAY")
PORTRAIT = os.environ.get("CRAZYEIGHTS_FORMAT", "landscape") == "portrait"
W, H, FPS = (1080, 1920, 30) if PORTRAIT else (1920, 1080, 30)

# Every hand-placed position, per format. Landscape is the original 2.1 layout,
# unchanged; portrait centers the same beats in a 9:16 frame.
LAY = dict(
    glow=(W / 2 - 480, 440, W / 2 + 480, 1340) if PORTRAIT else (W / 2 - 520, 120, W / 2 + 520, 760),
    fan_pivot=(W / 2, 1360) if PORTRAIT else (W / 2, 900), fan_r=600 if PORTRAIT else 560,
    fan_scale=0.8 if PORTRAIT else 0.62,
    fan_spread=190 if PORTRAIT else 260,
    fan_shine=(160, 480, 920, 1000) if PORTRAIT else (560, 120, 1360, 560),
    title_size=118 if PORTRAIT else 150, title_track=(44, 24) if PORTRAIT else (60, 34),
    title_y=1115 if PORTRAIT else 560, rule_y=1290 if PORTRAIT else 762, rule_half=260 if PORTRAIT else 300,
    sub_size=44 if PORTRAIT else 46, sub_y=1320 if PORTRAIT else 795, pill_y=1450 if PORTRAIT else 910,
    flush_pivot=(W / 2, 1300) if PORTRAIT else (W / 2, 900), flush_r=600, flush_scale=0.76 if PORTRAIT else 0.6,
    flush_start_y=960 if PORTRAIT else 760,
    flush_shine=(140, 470, 940, 960) if PORTRAIT else (520, 120, 1400, 560),
    flush_burst=(W / 2, 660, 340) if PORTRAIT else (W / 2, 330, 420),
    name_size=72 if PORTRAIT else 84, name_y=985 if PORTRAIT else 560,
    chip_rows=([0, 1], [2, 3]) if PORTRAIT else ([0, 1, 2, 3],), chip_y=(1130, 1200) if PORTRAIT else (712,),
    chip_size=30 if PORTRAIT else 28,
    store_y=1310 if PORTRAIT else 822, plat_y=1390 if PORTRAIT else 896, close_y=1485 if PORTRAIT else 985,
)

def hexc(h, a=255):
    return ((h >> 16) & 255, (h >> 8) & 255, h & 255, a)

GROUND, TILE, LINE = 0x140A14, 0x210F21, 0x361836
TEAL_DEEP, ACCENT, AMBER = 0x6A2E68, 0xD05ACC, 0xE8A33D
AMBER_GROUND, AMBER_LINE = 0x251617, 0x49301E
TEXT, MUTED, EYEBROW = 0xF4EEF4, 0xCDB0CB, 0xB490B2

SF = "/System/Library/Fonts/SFNS.ttf"
def font(size, weight="Bold"):
    f = ImageFont.truetype(SF, size)
    f.set_variation_by_name(weight)
    return f

# -- easing ------------------------------------------------------------------
def clamp(x, a=0.0, b=1.0): return max(a, min(b, x))
def prog(t, start, dur): return clamp((t - start) / dur)
def out_cubic(p): return 1 - (1 - p) ** 3
def out_back(p, s=1.7):
    p -= 1
    return 1 + (s + 1) * p ** 3 + s * p ** 2
def lerp(a, b, p): return a + (b - a) * p

# -- background ----------------------------------------------------------------
# A dark radial ground with a pulsing teal glow — both gradients so shallow that
# 8-bit rounding steps them into concentric rings (and video compression makes it
# worse). So the layers are float images, mixed per frame in float, with the
# game's own interleaved-gradient noise added just before the one rounding.
def _float_plane(fn):
    im = Image.new("F", (W, H))
    im.putdata([fn(x, y) for y in range(H) for x in range(W)])
    return im

def _ign(x, y):
    f = 52.9829189 * ((0.06711056 * x + 0.00583715 * y) % 1)
    return f - math.floor(f) - 0.5

# PIL's radial gradient (0 center → 255 rim), scaled up as a float image so the
# resize interpolates between levels instead of repeating them.
_M = Image.radial_gradient("L").convert("F").resize((W * 2, int(H * 2.4)), Image.BICUBIC)
_M = _M.crop((W // 2, int(H * 0.7), W // 2 + W, int(H * 0.7) + H))
_M = ImageMath.lambda_eval(lambda e: e["min"](e["max"](e["m"] / 255.0, 0.0), 1.0), m=_M)
_NOISE = _float_plane(_ign)
_base, _edge, _glow = hexc(0x2E152D), hexc(GROUND), hexc(TEAL_DEEP)
_glow_mask = Image.new("L", (W, H), 0)
ImageDraw.Draw(_glow_mask).ellipse(LAY["glow"], fill=120)
_glow_mask = _glow_mask.filter(ImageFilter.GaussianBlur(160)).convert("F")
# Per channel: the ground, and how far the glow pulls it at full strength.
_BG, _PULL = [], []
for c in range(3):
    bg = ImageMath.lambda_eval(lambda e: e["b"] + (e["d"]) * e["m"],
                               b=float(_base[c]), d=float(_edge[c] - _base[c]), m=_M)
    _BG.append(bg)
    _PULL.append(ImageMath.lambda_eval(lambda e: (e["g"] - e["bg"]) * e["a"] / 255.0,
                                       g=float(_glow[c]), bg=bg, a=_glow_mask))

def background(t, glow=1.0):
    k = glow * (0.75 + 0.25 * math.sin(t * 2.2))
    chans = [ImageMath.lambda_eval(lambda e: e["convert"](e["bg"] + e["pull"] * e["k"] + e["n"] + 0.5, "L"),
                                   bg=_BG[c], pull=_PULL[c], k=k, n=_NOISE) for c in range(3)]
    return Image.merge("RGB", chans).convert("RGBA")

# Gold dust drifting up — deterministic so every render matches.
rng = random.Random(7)
DUST = [(rng.uniform(0, W), rng.uniform(0, H), rng.uniform(1.2, 3.2),
         rng.uniform(18, 60), rng.uniform(0, 6.28), rng.uniform(1.5, 4)) for _ in range(70)]

def dust(im, t, amount=1.0):
    d = ImageDraw.Draw(im)
    for x, y, r, speed, ph, tw in DUST:
        yy = (y - t * speed) % H
        xx = x + 14 * math.sin(t * 0.8 + ph)
        a = (0.35 + 0.65 * (0.5 + 0.5 * math.sin(t * tw + ph))) * amount
        d.ellipse((xx - r, yy - r, xx + r, yy + r), fill=hexc(AMBER, int(150 * a)))

# Burst of sparks from a point (for pops).
def burst(im, t, t0, cx, cy, n=22, seed=3, reach=260, color=AMBER):
    p = prog(t, t0, 0.8)
    if p <= 0 or p >= 1: return
    r = random.Random(seed)
    d = ImageDraw.Draw(im)
    for _ in range(n):
        ang = r.uniform(0, 6.28); dist = r.uniform(0.4, 1.0) * reach
        e = out_cubic(p)
        x = cx + math.cos(ang) * dist * e; y = cy + math.sin(ang) * dist * e + 60 * p * p
        rad = r.uniform(2, 5) * (1 - p)
        d.ellipse((x - rad, y - rad, x + rad, y + rad), fill=hexc(color, int(255 * (1 - p))))

# -- cards -------------------------------------------------------------------
CARDS = {n: Image.open(f"{S}/cards/{n}.png").convert("RGBA")
         for n in ["7h", "Kc", "8d", "8c", "8s"]}

def shadow_of(img, blur=14, alpha=150):
    pad = blur * 3
    sh = Image.new("RGBA", (img.width + pad * 2, img.height + pad * 2), (0, 0, 0, 0))
    a = img.getchannel("A").point(lambda v: v * alpha // 255)
    blk = Image.new("RGBA", img.size, (0, 0, 0, 255)); blk.putalpha(a)
    sh.paste(blk, (pad, pad))
    return sh.filter(ImageFilter.GaussianBlur(blur)), pad

def glow_of(img, blur=22):
    pad = blur * 3
    g = Image.new("RGBA", (img.width + pad * 2, img.height + pad * 2), (0, 0, 0, 0))
    gold = Image.new("RGBA", img.size, hexc(AMBER)); gold.putalpha(img.getchannel("A"))
    g.paste(gold, (pad, pad))
    return g.filter(ImageFilter.GaussianBlur(blur)), pad

def place(layer, img, cx, cy, angle, scale, alpha=1.0, shadow=True, glow=0.0):
    if scale <= 0.01 or alpha <= 0: return
    w, h = max(1, int(img.width * scale)), max(1, int(img.height * scale))
    s = img.resize((w, h), Image.LANCZOS)
    if alpha < 1:
        s.putalpha(s.getchannel("A").point(lambda v: int(v * alpha)))
    if glow > 0:
        g, pad = glow_of(s)
        g.putalpha(g.getchannel("A").point(lambda v: min(255, int(v * glow * 1.6))))
        g = g.rotate(-angle, Image.BICUBIC, expand=True)
        layer.alpha_composite(g, (int(cx - g.width / 2), int(cy - g.height / 2)))
    if shadow:
        sh, pad = shadow_of(s, alpha=int(150 * alpha))
        sh = sh.rotate(-angle, Image.BICUBIC, expand=True)
        layer.alpha_composite(sh, (int(cx - sh.width / 2 + 6), int(cy - sh.height / 2 + 18)))
    r = s.rotate(-angle, Image.BICUBIC, expand=True)
    layer.alpha_composite(r, (int(cx - r.width / 2), int(cy - r.height / 2)))

def shine(layer, t, t0, dur=0.7, region=None):
    """A diagonal light sweep, masked to whatever is already on `layer`."""
    p = prog(t, t0, dur)
    if p <= 0 or p >= 1: return layer
    x0, y0, x1, y1 = region
    band = Image.new("L", (W, H), 0)
    d = ImageDraw.Draw(band)
    cx = lerp(x0 - 300, x1 + 300, out_cubic(p) if False else p)
    d.polygon([(cx - 70, y0 - 50), (cx + 20, y0 - 50), (cx - 120 + 20, y1 + 50), (cx - 210, y1 + 50)], fill=150)
    band = band.filter(ImageFilter.GaussianBlur(26))
    band = ImageChops.multiply(band, layer.getchannel("A"))
    white = Image.new("RGBA", (W, H), (255, 250, 235, 0)); white.putalpha(band)
    layer.alpha_composite(white)
    return layer

# -- text ----------------------------------------------------------------------
def text_size(f, s, tracking=0):
    b = f.getbbox(s)
    return b[2] - b[0] + tracking * (len(s) - 1), b

def draw_text(im, s, f, cx, y, color, alpha=1.0, tracking=0, dy=0):
    """Centered text; `tracking` px between glyphs."""
    if alpha <= 0: return
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    total = sum(f.getlength(c) for c in s) + tracking * (len(s) - 1)
    x = cx - total / 2
    for c in s:
        d.text((x, y + dy), c, font=f, fill=hexc(color))
        x += f.getlength(c) + tracking
    if alpha < 1:
        layer.putalpha(layer.getchannel("A").point(lambda v: int(v * alpha)))
    im.alpha_composite(layer)

def pill(im, s, f, cx, cy, fg, bg, line, scale=1.0, alpha=1.0, padx=34, pady=16):
    if scale <= 0.02 or alpha <= 0: return
    tw = f.getlength(s); b = f.getbbox(s)
    th = b[3] - b[1]
    w, h = int(tw + padx * 2), int(th + pady * 2)
    p = Image.new("RGBA", (w + 8, h + 8), (0, 0, 0, 0))
    d = ImageDraw.Draw(p)
    d.rounded_rectangle((4, 4, w + 3, h + 3), h // 2, fill=hexc(bg), outline=hexc(line), width=3)
    d.text((4 + padx, 4 + pady - b[1]), s, font=f, fill=hexc(fg))
    if scale != 1:
        p = p.resize((max(1, int(p.width * scale)), max(1, int(p.height * scale))), Image.LANCZOS)
    if alpha < 1:
        p.putalpha(p.getchannel("A").point(lambda v: int(v * alpha)))
    im.alpha_composite(p, (int(cx - p.width / 2), int(cy - p.height / 2)))
    return w

# -- opening -------------------------------------------------------------------
INTRO_SECONDS = 4.2
TITLE = "CRAZY EIGHTS"
FAN = ["7h", "Kc", "8d", "8c", "8s"]
F_TITLE = font(LAY["title_size"], "Heavy")
_tw = lambda f: sum(f.getlength(c) for c in TITLE) + LAY["title_track"][0] * (len(TITLE) - 1)
while _tw(F_TITLE) > W * 0.88:
    F_TITLE = font(F_TITLE.size - 4, "Heavy")
F_SUB = font(LAY["sub_size"], "Medium")
F_PILL = font(38, "Bold")

def intro_frame(t):
    im = background(t)
    dust(im, t, amount=clamp(t / 0.8))
    cards = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    pivot = LAY["fan_pivot"]
    R = LAY["fan_r"]
    for i, n in enumerate(FAN):
        a_end = (i - (len(FAN) - 1) / 2) * 11
        t0 = 0.12 + 0.11 * i
        p = prog(t, t0, 0.6)
        if p <= 0: continue
        e = out_back(p, 1.3)
        ex = pivot[0] + R * math.sin(math.radians(a_end))
        ey = pivot[1] - R * math.cos(math.radians(a_end))
        sx, sy = W / 2 + (i - 2) * LAY["fan_spread"], H + 360
        x, y = lerp(sx, ex, e), lerp(sy, ey, e)
        ang = lerp(a_end - 40 + i * 14, a_end, e)
        # the eights, the wild cards, lift and glow
        lift, glow = 0.0, 0.0
        if n in ("8d", "8c", "8s"):
            q = prog(t, 1.05, 0.35)
            back = prog(t, 2.6, 0.6)
            lift = 34 * out_back(q, 2.2) * (1 - out_cubic(back) * 0.6)
            glow = q * (1 - back * 0.5) * (0.8 + 0.2 * math.sin(t * 9))
        x += math.sin(math.radians(a_end)) * -lift * 0.3
        y -= lift
        place(cards, CARDS[n], x, y, ang, LAY["fan_scale"], glow=glow)
    cards = shine(cards, t, 2.85, 0.75, region=LAY["fan_shine"])
    im.alpha_composite(cards)

    # title, letter by letter
    title = TITLE
    track = lerp(*LAY["title_track"], out_cubic(prog(t, 1.15, 1.0)))
    total = sum(F_TITLE.getlength(c) for c in title) + track * (len(title) - 1)
    x = W / 2 - total / 2
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    for i, c in enumerate(title):
        p = prog(t, 1.15 + 0.055 * i, 0.45)
        if p > 0:
            e = out_back(p, 2.0)
            letter = Image.new("RGBA", (W, H), (0, 0, 0, 0))
            ImageDraw.Draw(letter).text((x, LAY["title_y"] + 60 * (1 - e)), c, font=F_TITLE, fill=hexc(TEXT))
            letter.putalpha(letter.getchannel("A").point(lambda v, p=p: int(v * clamp(p * 2.2))))
            layer.alpha_composite(letter)
        x += F_TITLE.getlength(c) + track
    im.alpha_composite(layer)

    # gold rule grows from the center
    p = out_cubic(prog(t, 1.75, 0.55))
    if p > 0:
        d = ImageDraw.Draw(im)
        half = LAY["rule_half"] * p
        ry = LAY["rule_y"]
        d.rounded_rectangle((W / 2 - half, ry, W / 2 + half, ry + 5), 3, fill=hexc(AMBER))

    p = prog(t, 1.9, 0.5)
    draw_text(im, "Match it, or play an eight", F_SUB, W / 2, LAY["sub_y"], MUTED,
              alpha=out_cubic(p), dy=24 * (1 - out_cubic(p)))

    p = prog(t, 2.35, 0.45)
    if p > 0:
        pill(im, PILL, F_PILL, W / 2, LAY["pill_y"], AMBER, AMBER_GROUND, AMBER_LINE,
             scale=out_back(p, 2.6), alpha=clamp(p * 3))
        burst(im, t, 2.4, W / 2, LAY["pill_y"], n=26, reach=240)
    return im

# -- closing -------------------------------------------------------------------
OUTRO_SECONDS = 5.5
F_NAME = font(LAY["name_size"], "Heavy")
F_CHIP = font(LAY["chip_size"], "Semibold")
F_CTA = font(44, "Bold")
F_PLAT = font(30, "Medium")
F_CLOSE = font(28, "Semibold")

icon = Image.open(ICON).convert("RGBA").resize((300, 300), Image.LANCZOS)
m = Image.new("L", (1200, 1200), 0)
ImageDraw.Draw(m).rounded_rectangle((0, 0, 1199, 1199), int(1200 * 0.2237), fill=255)
icon.putalpha(m.resize((300, 300), Image.LANCZOS))
ICON_IMG = icon

CHIPS = [c.strip() for c in os.environ.get(
    "CRAZYEIGHTS_CHIPS", "Guided first game,Daily Deal,"
    + ("Play upright on your phone" if GOOGLE else "Play upright on iPhone")
    # Android has no online play yet; its cut names the coach instead.
    + (",Online with Game Center" if APPLE else ",A coach after every deal")).split(",")]

FLUSH = ["8s", "8c", "8d"]  # the wild eights, the closing hand
F_CTA_ROW = font(38 if PORTRAIT else 44, "Bold")
ICON_SMALL = ICON_IMG.resize((92, 92), Image.LANCZOS)

def outro_frame(t):
    im = background(t + 10)
    dust(im, t + 10)
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    pivot, R = LAY["flush_pivot"], LAY["flush_r"]
    # The flush deals in from the left on an arc, one card at a time...
    sq = prog(t, 1.0, 0.35)          # ...then squares up and glows as a meld
    settle = prog(t, 2.4, 0.6)
    lift = 26 * out_back(sq, 2.2) * (1 - 0.6 * out_cubic(settle))
    glow = sq * (1 - 0.5 * settle) * (0.8 + 0.2 * math.sin(t * 9))
    for i, n in enumerate(FLUSH):
        a_end = (i - (len(FLUSH) - 1) / 2) * 12
        p = prog(t, 0.1 + 0.1 * i, 0.55)
        if p <= 0: continue
        e = out_back(p, 1.2)
        ex = pivot[0] + R * math.sin(math.radians(a_end))
        ey = pivot[1] - R * math.cos(math.radians(a_end)) - lift
        sx, sy = -260, LAY["flush_start_y"] - 40 * i
        mx, my = (sx + ex) / 2, min(sy, ey) - 260      # arc's control point
        x = (1 - e) ** 2 * sx + 2 * (1 - e) * e * mx + e * e * ex
        y = (1 - e) ** 2 * sy + 2 * (1 - e) * e * my + e * e * ey
        ang = lerp(-120 + i * 8, a_end, e)
        place(layer, CARDS[n], x, y, ang, LAY["flush_scale"], glow=glow)
    layer = shine(layer, t, 1.35, 0.75, region=LAY["flush_shine"])
    im.alpha_composite(layer)
    bx, by, reach = LAY["flush_burst"]
    burst(im, t, 1.05, bx, by, n=30, reach=reach, seed=11)

    p = prog(t, 1.2, 0.5)
    draw_text(im, "Crazy Eights: Classic", F_NAME, W / 2, LAY["name_y"], TEXT,
              alpha=out_cubic(p), dy=30 * (1 - out_cubic(p)))

    # chips: one row, or two on a portrait frame
    gap = 18
    for row, cy in zip(LAY["chip_rows"], LAY["chip_y"]):
        chips = [CHIPS[k] for k in row if k < len(CHIPS)]
        widths = [F_CHIP.getlength(c) + 56 for c in chips]
        x = W / 2 - (sum(widths) + gap * (len(chips) - 1)) / 2
        for k, c, w in zip(row, chips, widths):
            p = prog(t, 1.55 + 0.12 * k, 0.4)
            if p > 0:
                pill(im, c, F_CHIP, x + w / 2, cy, ACCENT, TILE, LINE,
                     scale=out_back(p, 2.2), alpha=clamp(p * 3), padx=28, pady=14)
            x += w + gap

    # the store row: a small icon beside the call to action, as in a listing
    p = prog(t, 2.3, 0.5)
    if p > 0:
        e = out_cubic(p)
        cta = ("Free to try on the App Store" + (" and Google Play" if GOOGLE else "")
               if APPLE else "Free to try on Google Play")
        tw = F_CTA_ROW.getlength(cta)
        row = ICON_SMALL.width + 24 + tw
        x0 = W / 2 - row / 2
        sy = LAY["store_y"]
        place(im, ICON_SMALL, x0 + ICON_SMALL.width / 2, sy + 18 * (1 - e), 0,
              out_back(p, 2.0), alpha=clamp(p * 3))
        layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        b = F_CTA_ROW.getbbox(cta)
        ImageDraw.Draw(layer).text((x0 + ICON_SMALL.width + 24, sy - (b[1] + b[3]) / 2 + 18 * (1 - e)),
                                   cta, font=F_CTA_ROW, fill=hexc(AMBER))
        layer.putalpha(layer.getchannel("A").point(lambda v: int(v * e)))
        im.alpha_composite(layer)
    p = prog(t, 2.55, 0.5)
    draw_text(im, ("iPhone  ·  iPad  ·  Mac  ·  Apple TV" + ("  ·  Android" if GOOGLE else "")) if APPLE
              else "Phones  ·  Tablets  ·  Chromebooks  ·  Android TV", F_PLAT, W / 2, LAY["plat_y"], MUTED,
              alpha=out_cubic(p), dy=20 * (1 - out_cubic(p)))
    p = prog(t, 3.0, 0.6)
    draw_text(im, "SEE YOU AT 100", F_CLOSE, W / 2, LAY["close_y"], EYEBROW, alpha=out_cubic(p), tracking=8)
    return im

def render(name, fn, seconds):
    out = f"{S}/{name}"
    os.makedirs(out, exist_ok=True)
    n = int(round(seconds * FPS))
    for i in range(n):
        fn(i / FPS).convert("RGB").save(f"{out}/f_{i:04d}.png", compress_level=1)
    print(name, n, "frames")

if __name__ == "__main__":
    which = sys.argv[3] if len(sys.argv) > 3 else "both"
    if which in ("both", "intro"): render("intro", intro_frame, INTRO_SECONDS)
    if which in ("both", "outro"): render("outro", outro_frame, OUTRO_SECONDS)
    if which == "preview":
        for t in (0.5, 1.2, 1.6, 2.6, 3.0, 4.0):
            intro_frame(t).convert("RGB").save(f"{S}/pv_in_{t}.png")
        for t in (0.35, 0.8, 1.5, 5.0):
            outro_frame(t).convert("RGB").save(f"{S}/pv_out_{t}.png")
