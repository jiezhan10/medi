"""Builds the Fieldnote app icons (design system section 14, concept A).

Concept A: the hour's default flower head on the hour's ground. On a 100 x 100 canvas the head is drawn at
x 10, y 8, 80 x 80, with no outline and no extra shapes. The flower symbols come from lib/flower-symbols.ts
(the exact symbols of the design system appendix), so the icon and the app always match.

Morning (poppy on sage) is the default and goes to public/icons. Noon (sweet pea) and night (iris) are the
alternates; they go to design/icons because the web cannot switch the icon by hour (native apps can).
SVG sources are written next to the PNGs. PNGs are rendered with headless Chrome (set CHROME to override the path).

Usage: python3 -I scripts/make_icons.py
"""
import os
import re
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CHROME = os.environ.get("CHROME", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")

ICONS = {
    # Scene swap of 22 Dec 2026: morning is the honey scene (sweet pea), noon the sage scene (poppy). Same values as lib/scenes.ts.
    "morning": {"ground": "#F9D88A", "symbol": "sweet", "vars": "--p:#EE9A1A;--c:#D4561A"},
    "noon": {"ground": "#BCCEAE", "symbol": "poppy", "vars": "--p:#C03C10;--c:#E6C85C"},
    "night": {"ground": "#26293A", "symbol": "iris", "vars": "--p:#6B5BA8;--p2:#8A7AC8;--c:#EBD27A"},
}


def symbols():
    src = open(os.path.join(ROOT, "lib", "flower-symbols.ts"), encoding="utf-8").read()
    return src.split("`")[1]


def svg(hour, size, scale=1.0):
    i = ICONS[hour]
    t = f' transform="translate(50 50) scale({scale}) translate(-50 -50)"' if scale != 1.0 else ""
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="{size}" height="{size}">'
        f"<defs>{symbols()}</defs>"
        f'<rect width="100" height="100" fill="{i["ground"]}"/>'
        f'<g{t}><g style="{i["vars"]}"><use href="#{i["symbol"]}" x="10" y="8" width="80" height="80"/></g></g></svg>'
    )


def render(svg_text, size, out):
    """Rasterise one SVG to a square PNG with headless Chrome."""
    with tempfile.TemporaryDirectory() as d:
        page = os.path.join(d, "i.html")
        with open(page, "w", encoding="utf-8") as f:
            f.write(f'<!doctype html><meta charset="utf-8"><style>html,body{{margin:0;background:#fff}}svg{{display:block}}</style>{svg_text}')
        subprocess.run(
            [CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
             f"--window-size={size},{size}", f"--screenshot={out}", "file://" + page],
            check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        )


def main():
    pub = os.path.join(ROOT, "public", "icons")
    alt = os.path.join(ROOT, "design", "icons")
    os.makedirs(pub, exist_ok=True)
    os.makedirs(alt, exist_ok=True)
    for hour in ICONS:
        with open(os.path.join(alt, f"icon_{hour}.svg"), "w", encoding="utf-8") as f:
            f.write(svg(hour, 1024))
    # Default (morning) icon for the web app.
    render(svg("morning", 192), 192, os.path.join(pub, "icon-192.png"))
    render(svg("morning", 512), 512, os.path.join(pub, "icon-512.png"))
    render(svg("morning", 512, 0.85), 512, os.path.join(pub, "maskable-512.png"))  # flower stays inside the maskable safe zone
    render(svg("morning", 180), 180, os.path.join(pub, "apple-touch-icon.png"))
    # iOS store icon: square, no transparency, no rounded corners (the system adds the mask).
    render(svg("morning", 1024), 1024, os.path.join(pub, "icon-1024.png"))
    # Alternate icons (iOS / Android alternate icons; not used by the web app).
    for hour in ("noon", "night"):
        render(svg(hour, 1024), 1024, os.path.join(alt, f"icon-1024-{hour}.png"))
    print("icons written to", pub, "and", alt)


if __name__ == "__main__":
    sys.exit(main())
