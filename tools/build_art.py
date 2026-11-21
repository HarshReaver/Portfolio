"""Draws the decorative SVGs for harver.in in the banner's ink-and-misprint style.
Run: python tools/build_art.py   (writes assets/art/*.svg)

  voxel.svg       pixel block (games, Minecraft nod)
  wasd.svg        W A S D keycaps (games and typing)
  nani.svg        manga speech bubble "なに?!" (anime, Japanese)
  loss.svg        small loss-curve card (machine learning)
  epoch.svg       comic burst "+1 EPOCH" (game-buff joke on training)
  speedlines.svg  manga focus lines for the Off duty section
"""
import math, pathlib, random

OUT = pathlib.Path(__file__).resolve().parent.parent / "assets" / "art"
OUT.mkdir(parents=True, exist_ok=True)
INK, RED, CYAN, YEL, WHITE = "#0b0716", "#ff2d55", "#19e3ff", "#ffe14d", "#ffffff"
COND = "Bahnschrift,'Arial Narrow',Arial,sans-serif"
JP = "'Yu Gothic','Hiragino Sans','Noto Sans JP','Meiryo',sans-serif"


def svg(w, h, body):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{body}</svg>'


def face(origin, u, v, base, alts, n=4, seed=1):
    """Pixel texture on a parallelogram face: origin + i*u + j*v."""
    rnd = random.Random(seed)
    ox, oy = origin
    out = []
    for i in range(n):
        for j in range(n):
            c = base if rnd.random() < 0.55 else rnd.choice(alts)
            p = []
            for a, b in ((i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)):
                p.append(f"{ox + (a * u[0] + b * v[0]) / n:.1f},{oy + (a * u[1] + b * v[1]) / n:.1f}")
            out.append(f'<polygon points="{" ".join(p)}" fill="{c}"/>')
    return "".join(out)


def voxel():
    top = face((24, 38), (36, -20), (36, 20), CYAN, ["#7ff0ff", "#0fb7cf"], seed=3)
    # side faces: a strip of "grass" on top, purple "dirt" below
    left = face((24, 38), (36, 20), (0, 42), "#3d2f7a", ["#2a1d6e", "#5a4aa0"], seed=5)
    right = face((60, 58), (36, -20), (0, 42), "#241a52", ["#170b3d", "#3d2f7a"], seed=7)
    grass_l = '<polygon points="24,38 60,58 60,66 24,46" fill="#0fb7cf"/>'
    grass_r = '<polygon points="60,58 96,38 96,46 60,66" fill="#0b98ad"/>'
    sil = "24,38 60,18 96,38 96,80 60,100 24,80"
    body = (f'<polygon points="{sil}" transform="translate(6 6)" fill="{RED}"/>'
            f"{left}{right}{top}{grass_l}{grass_r}"
            f'<polygon points="{sil}" fill="none" stroke="{INK}" stroke-width="3" stroke-linejoin="round"/>'
            f'<polyline points="24,38 60,58 96,38 M60,58" fill="none" stroke="{INK}" stroke-width="3" stroke-linejoin="round"/>'
            f'<line x1="60" y1="58" x2="60" y2="100" stroke="{INK}" stroke-width="3"/>')
    return svg(120, 120, body)


def key(x, y, label, top):
    return (f'<rect x="{x}" y="{y + 7}" width="40" height="40" rx="7" fill="#241a52" stroke="{INK}" stroke-width="3"/>'
            f'<rect x="{x}" y="{y}" width="40" height="40" rx="7" fill="{top}" stroke="{INK}" stroke-width="3"/>'
            f'<text x="{x + 20}" y="{y + 28}" text-anchor="middle" font-family="{COND}" font-weight="700" font-size="22" fill="{INK}">{label}</text>')


def wasd():
    body = (key(55, 6, "W", CYAN) + key(10, 52, "A", WHITE) + key(55, 52, "S", WHITE) + key(100, 52, "D", WHITE))
    return svg(152, 104, body)


def nani():
    # rounded bubble with a tail, cyan misprint behind
    path = "M18,14 H132 Q146,14 146,28 V62 Q146,76 132,76 H64 L40,98 L46,76 H18 Q4,76 4,62 V28 Q4,14 18,14 Z"
    body = (f'<path d="{path}" transform="translate(6 6)" fill="{CYAN}"/>'
            f'<path d="{path}" fill="{WHITE}" stroke="{INK}" stroke-width="3" stroke-linejoin="round"/>'
            f'<text x="75" y="56" text-anchor="middle" font-family="{JP}" font-weight="700" font-size="30" fill="{INK}">なに?!</text>')
    return svg(158, 106, body)


def loss():
    pts = [(26 + i * 9.5, 84 - 56 * math.exp(-i / 2.6) - (2.5 if i % 2 else 0)) for i in range(11)]  # loss falls
    curve = " ".join(f"{x:.1f},{y:.1f}" for x, y in pts)
    dots = "".join(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="3.2" fill="{CYAN}" stroke="{INK}" stroke-width="1.5"/>' for x, y in pts[::2])
    body = (f'<rect x="12" y="12" width="124" height="92" fill="{RED}"/>'
            f'<rect x="6" y="6" width="124" height="92" fill="{WHITE}" stroke="{INK}" stroke-width="3"/>'
            f'<polyline points="20,18 20,88 124,88" fill="none" stroke="{INK}" stroke-width="2.5"/>'
            f'<polyline points="{curve}" fill="none" stroke="{RED}" stroke-width="3" stroke-linejoin="round"/>{dots}'
            f'<text x="118" y="26" text-anchor="end" font-family="{COND}" font-weight="700" font-size="13" fill="{INK}">LOSS</text>')
    return svg(142, 110, body)


def burst(cx, cy, r1, r2, n=14):
    p = []
    for i in range(n * 2):
        a = math.pi * i / n - math.pi / 2
        r = r1 if i % 2 == 0 else r2
        p.append(f"{cx + r * math.cos(a) * 1.35:.1f},{cy + r * math.sin(a):.1f}")
    return " ".join(p)


def epoch():
    pts = burst(98, 56, 50, 37)
    body = (f'<polygon points="{pts}" transform="translate(6 5)" fill="{RED}"/>'
            f'<polygon points="{pts}" fill="{YEL}" stroke="{INK}" stroke-width="3" stroke-linejoin="round"/>'
            f'<text x="98" y="63" text-anchor="middle" font-family="{COND}" font-weight="700" font-size="19" fill="{INK}">+1 EPOCH</text>')
    return svg(200, 116, body)


def speedlines():
    rnd = random.Random(11)
    cx, cy, out = 500, 500, []
    for i in range(96):
        a = 2 * math.pi * i / 96 + rnd.uniform(-0.02, 0.02)
        w = rnd.uniform(0.004, 0.014)
        r_in = rnd.uniform(330, 470)
        r_out = 760
        p = [(cx + r_out * math.cos(a - w), cy + r_out * math.sin(a - w)),
             (cx + r_in * math.cos(a), cy + r_in * math.sin(a)),
             (cx + r_out * math.cos(a + w), cy + r_out * math.sin(a + w))]
        out.append('<polygon points="' + " ".join(f"{x:.0f},{y:.0f}" for x, y in p) + '"/>')
    return svg(1000, 1000, f'<g fill="{WHITE}" fill-opacity=".07">{"".join(out)}</g>')


for name, fn in [("voxel", voxel), ("wasd", wasd), ("nani", nani), ("loss", loss), ("epoch", epoch), ("speedlines", speedlines)]:
    (OUT / f"{name}.svg").write_text(fn(), encoding="utf-8")
    print("wrote", name)
