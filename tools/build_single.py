#!/usr/bin/env python3
"""Build a single self-contained HTML file of the site.

CSS, JavaScript and every photo are inlined, so the result can be emailed,
opened straight from disk, or uploaded as one file.

Usage:
  python3 tools/build_single.py                 -> dist/west-ilsley-fishing-lodge.html
  python3 tools/build_single.py --artifact OUT  -> a variant for hosts that block
                                                   embedded third-party frames
                                                   (the Google map becomes a link card)

Requires ImageMagick's `convert` to re-encode photos at one web size each.
"""
import base64
import re
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "assets" / "img"

# One source and one width per photo; the srcset variants collapse onto these.
PHOTOS = {
    "drakensberg-hero": ("drakensberg-hero-2400.jpg", 1600),
    "trout-dam-aerial": ("trout-dam-aerial.jpg", 1300),
    "sandstone-peak": ("sandstone-peak.jpg", 1300),
    "morning-mist": ("morning-mist.jpg", 1400),
    "valley-meadow": ("valley-meadow.jpg", 1200),
}

MAP_CARD = """<div class="map-wrap map-card reveal">
        <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4c-8 0-14 6-14 14 0 10 14 26 14 26s14-16 14-26c0-8-6-14-14-14z" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="24" cy="18" r="5" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>
        <p class="map-card-title">West Ilsley Fishing Lodge</p>
        <p>Off the R617, Southern Drakensberg</p>
        <a class="btn" href="https://www.google.com/maps/search/?api=1&amp;query=-29.875111,29.422917">Open in Google Maps</a>
      </div>"""

MAP_CARD_CSS = """
.map-card { display: grid; place-content: center; justify-items: center; text-align: center; gap: .2rem; padding: 2rem; color: var(--forest); }
.map-card svg { width: 56px; height: 56px; color: var(--ochre); margin-bottom: .6rem; }
.map-card p { margin: 0; color: var(--muted); }
.map-card .map-card-title { font-family: var(--serif); font-size: 1.5rem; color: var(--forest); }
.map-card .btn { margin-top: 1.2rem; }
"""

SEARCH_META = ('<meta name="claude:search" content="A one-page website for a fly fishing lodge in '
               'the Southern Drakensberg, South Africa. Visitors read about trout fishing on a river '
               'and two dams, walks, rock art, birding and a whisky barn, browse a photo gallery, '
               'find GPS directions and send a booking enquiry. Scottish Highland-lodge styling with tartan bands, thistle emblems and full-width '
               'mountain photography.">')

# Puts typed form values back if the hosted page reloads (artifact hosts only).
HOT_SCRIPT = r"""<script type="module">const h=self.claude?.hot,$=i=>document.getElementById(i),v=e=>/checkbox|radio/.test(e.type)?e.checked:e.value,was={},t={},L=new Promise(r=>addEventListener('DOMContentLoaded',r)).then(()=>document.querySelectorAll('input,textarea,select').forEach(e=>{if(/^[cr]|-o/.test(e.type)||!/[^a-z](file|select-m.*|pass(wd|words?|code|phrase|port)?|pwd|[a-z]*(secret|token)|(api|private)[\W_]*keys?|cc(n.*)?|(credit|debit)?card(n.*)?|cv[vc]|security[\W_]*(code|num.*)|ssn|iban|pin(code)?|t?otp|(account|routing)[\W_]*n(um(ber)?|o)|one-time)[^a-z]/i.test(['',e.type,e.id,e.name,e.autocomplete,e.ariaLabel,e.placeholder,e.labels?.[0]?.textContent,''].join().replace(/[A-Z]+/g,c=>' '+c)))was[e.id]=v(e)}));let n=0;for(const x of['keydown','pointerdown'])addEventListener(x,e=>e.isTrusted&&(n=0),true);addEventListener('input',e=>{t[e.target.id]=1;h?.snapshot(()=>({_:Object.keys(t).filter(i=>i in was&&$(i)).map(i=>[i,was[i],v($(i))]),n:n+1}))},true);h?.ready(async d=>{await L;if((n=d.n|0)<9)d._?.forEach(([i,a,b])=>{const e=$(i),c=e&&v(e);if(e&&was[i]===a&&c!==b)if(b===!!b)e.click();else if(e.value=b,e.value!==b)e.value=c;else for(const x of['input','change'])e.dispatchEvent(new Event(x,{bubbles:true}))})})</script>"""


def data_uri(path: Path, mime: str) -> str:
    return f"data:{mime};base64," + base64.b64encode(path.read_bytes()).decode()


def encode_photos(tmp: Path) -> dict:
    uris = {}
    for key, (src, width) in PHOTOS.items():
        out = tmp / f"{key}.jpg"
        subprocess.run(["convert", str(IMG / src), "-resize", f"{width}x", "-strip",
                        "-interlace", "Plane", "-sampling-factor", "4:2:0", "-quality", "74",
                        str(out)], check=True)
        uris[key] = data_uri(out, "image/jpeg")
    return uris


def build(artifact: bool) -> str:
    html = (ROOT / "index.html").read_text()
    css = (ROOT / "assets/css/styles.css").read_text()
    js = (ROOT / "assets/js/main.js").read_text()

    # Responsive variants and preloads are meaningless once images are inline.
    html = re.sub(r'\s*<link rel="preload" as="image"[^>]*>', "", html)
    html = re.sub(r'\s+(?:image)?(?:srcset|sizes)="[^"]*"', "", html)
    html = re.sub(r'\s*<meta property="og:image"[^>]*>', "", html)
    # The lightbox falls back to the thumbnail's own (already full-size) source.
    html = re.sub(r'data-full="[^"]*"', 'data-full=""', html)

    with tempfile.TemporaryDirectory() as t:
        uris = encode_photos(Path(t))

    def swap(m):
        name = m.group(1)
        base = re.sub(r"-(900|1400|2400)$", "", name)
        return uris[base]
    html = re.sub(r"assets/img/([a-z0-9-]+)\.jpg", swap, html)
    html = html.replace("assets/img/favicon.svg", data_uri(IMG / "favicon.svg", "image/svg+xml"))
    css = css.replace("../img/robertson-hunting-ancient.png",
                      data_uri(IMG / "robertson-hunting-ancient.png", "image/png"))

    html = html.replace('<link rel="stylesheet" href="assets/css/styles.css">',
                        "<style>\n" + css + (MAP_CARD_CSS if artifact else "") + "</style>")
    html = html.replace('<script src="assets/js/main.js" defer></script>',
                        "<script>\n{\n" + js + "\n}\n</script>")

    if artifact:
        html = re.sub(r'<div class="map-wrap reveal">.*?</div>', MAP_CARD, html, flags=re.S)
        html = re.sub(r"(</title>)", r"\1\n  " + SEARCH_META, html, count=1)
        html = html.replace("</body>", HOT_SCRIPT + "\n</body>")
    return html


def main():
    args = sys.argv[1:]
    if args[:1] == ["--artifact"]:
        out = Path(args[1])
        html = build(artifact=True)
    else:
        out = ROOT / "dist" / "west-ilsley-fishing-lodge.html"
        html = build(artifact=False)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(html)
    print(f"{out} ({out.stat().st_size / 1024:.0f} KB)")


if __name__ == "__main__":
    main()
