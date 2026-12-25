"""Builds the image assets for harver.in. Run from PowerShell (Edge headless writes no PNG from Git Bash):

    python tools/build_assets.py            # everything
    python tools/build_assets.py hero og    # only some parts: hero, og, icons, shots

Makes:
  assets/img/hero-1584.webp, hero-3168.webp   banner art with the caption text removed
  og-image.jpg                                1200x630 social preview
  favicon.svg, favicon-32.png, apple-touch-icon.png
  assets/img/shot-*.webp                      screenshots of the live builds
"""
import os, re, sys, subprocess, tempfile, pathlib
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
BANNER = pathlib.Path(r"C:\Users\admin\Documents\About Harsh\Experiment Options\LinkedIn_Banner\_concepts\v3-glitch\banner.html")
EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
TMP = pathlib.Path(tempfile.mkdtemp(prefix="harver_"))
IMG = ROOT / "assets" / "img"
IMG.mkdir(parents=True, exist_ok=True)


def url(p):
    return "file:///" + str(p).replace("\\", "/").replace(" ", "%20")


def shoot(target, out, w, h, scale=1, budget=5000):
    subprocess.run([EDGE, "--headless=new", "--disable-gpu", "--hide-scrollbars", f"--user-data-dir={TMP / 'profile'}", f"--virtual-time-budget={budget}",
                    f"--force-device-scale-factor={scale}", f"--window-size={w},{h}", f"--screenshot={out}", target],
                   check=True, timeout=180, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def hero():
    s = BANNER.read_text(encoding="utf-8")
    # drop the two caption groups (the page shows them as real HTML text instead)
    s, n = re.subn(r'<g transform="rotate\((-1\.5|1\.2) [^"]*">.*?</g>\s*', "", s, flags=re.S)
    assert n == 2, f"expected 2 caption groups, removed {n}"
    page = TMP / "hero.html"
    page.write_text(s, encoding="utf-8")
    png = TMP / "hero.png"
    shoot(url(page), png, 1584, 396, scale=2)
    im = Image.open(png).convert("RGB")
    im.save(TMP / "hero_full.png")
    im.save(IMG / "hero-3168.webp", quality=82, method=6)
    im.resize((1584, 396), Image.LANCZOS).save(IMG / "hero-1584.webp", quality=82, method=6)


FAVICON = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">'
           '<g transform="rotate(-4 32 32)">'
           '<rect x="6" y="15" width="56" height="38" fill="#ff2d55"/>'
           '<rect x="2.5" y="11.5" width="56" height="38" fill="#ffe14d" stroke="#0b0716" stroke-width="3"/>'
           '<g fill="#0b0716">'
           '<rect x="8" y="17" width="7" height="27"/><rect x="21.5" y="17" width="7" height="27"/>'
           '<rect x="8" y="27.5" width="20.5" height="6"/>'
           '<polygon points="31,17 38,17 42.5,34.5 47,17 54,17 45.8,44 39.2,44"/>'
           '</g></g></svg>')


def icons():
    (ROOT / "favicon.svg").write_text(FAVICON, encoding="utf-8")
    page = TMP / "fav.html"
    for size, name in [(32, "favicon-32.png"), (180, "apple-touch-icon.png")]:
        page.write_text(f'<!doctype html><html><body style="margin:0;background:transparent">'
                        f'<img src="{url(ROOT / "favicon.svg")}" width="{size}" height="{size}" style="display:block"></body></html>',
                        encoding="utf-8")
        out = TMP / name
        subprocess.run([EDGE, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--default-background-color=00000000",
                        f"--window-size={size},{size}", f"--screenshot={out}", url(page)],
                       check=True, timeout=120, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        Image.open(out).convert("RGBA").crop((0, 0, size, size)).save(ROOT / name)


def og():
    if not (TMP / "hero_full.png").exists():
        hero()
    fonts = ROOT / "assets" / "fonts"
    html = f"""<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:BC;src:url('{url(fonts / "barlow-condensed-700.woff2")}') format('woff2');font-weight:700}}
html,body{{margin:0;width:1200px;height:630px;overflow:hidden;background:#06061c;font-family:BC,sans-serif}}
.art{{position:absolute;left:-300px;bottom:0;width:1800px;height:450px;object-fit:cover}}
.cap{{position:absolute;text-transform:uppercase;font-weight:700;color:#0b0716;border:4px solid #0b0716;padding:8px 18px}}
.y{{left:70px;top:58px;background:#ffe14d;font-size:38px;box-shadow:8px 8px 0 #ff2d55;transform:rotate(-1.5deg)}}
.w{{right:70px;bottom:46px;background:#fff;font-size:34px;box-shadow:8px 8px 0 #19e3ff;transform:rotate(1.2deg)}}
h1{{position:absolute;left:70px;top:70px;margin:0;font-size:132px;line-height:1;color:#fff;text-transform:uppercase;
text-shadow:-5px 0 #ff2d55,5px 0 #19e3ff}}
</style></head><body><img class="art" src="{url(TMP / 'hero_full.png')}">
<h1>Harsh Verma</h1>
<div class="cap w">Data science and machine learning. Mumbai.</div></body></html>"""
    page = TMP / "og.html"
    page.write_text(html, encoding="utf-8")
    shoot(url(page), TMP / "og.png", 1200, 630)
    Image.open(TMP / "og.png").convert("RGB").save(ROOT / "og-image.jpg", quality=86)


SHOTS = {
    "prep-sheet": "https://harshreaver.github.io/DS-Interview-Prep-Sheet/",
    "marvel": "https://marvel.harver.in/",
    "resume-builder": "https://harshreaver.github.io/Resume-Builder/",
    "form-photo-fixer": "https://harshreaver.github.io/Form-Photo-Fixer/",
    "binge-log": "https://binge.harver.in/",  # fresh profile = Posters view, its default
}
NARROW = {"binge-log": 960}  # a narrower window than 1280, so its posters fill the small card
START = {"binge-log": 111}  # cropped from its tabs down: two whole rows of franchises, and no title count in the search box to go stale


def shots(only=None):
    for name, link in SHOTS.items():
        if only and name not in only:
            continue
        out = TMP / f"{name}.png"
        w, top = NARROW.get(name, 1280), START.get(name, 0)
        shoot(link, out, w, 1100, budget=9000)  # taller window pushes fixed cookie bars below the crop
        Image.open(out).convert("RGB").crop((0, top, w, top + w * 5 // 8)).resize((960, 600), Image.LANCZOS).save(IMG / f"shot-{name}.webp", quality=80, method=6)


if __name__ == "__main__":
    parts = sys.argv[1:] or ["hero", "icons", "og", "shots"]
    for p in parts:
        globals()[p]()
        print("done", p)
