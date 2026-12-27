"""Builds the Fieldnote app icon (design system section 14, concept A).

There is one app icon at every hour: the poppy on the sage ground (the noon scene). On a 100 x 100 canvas the head
is drawn at x 10, y 8, 80 x 80, with no outline and no extra shapes. The flower symbol comes from
lib/flower-symbols.ts (the exact symbols of the design system appendix), so the icon and the app always match.

The sources go to design/icons (icon_noon.svg, icon-1024-noon.png), the web app sizes to public/icons.
PNGs are rendered with headless Chrome or Edge (set CHROME to override the path).

Usage: python3 -I scripts/make_icons.py
"""
import os
import pathlib
import shutil
import subprocess
import sys
import tempfile
import time
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CHROME = os.environ.get("CHROME", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")

# The sage ground and poppy colours, same values as the sage scene.
ICON = {"ground": "#BCCEAE", "symbol": "poppy", "vars": "--p:#C03C10;--c:#E6C85C"}


def symbols():
    src = open(os.path.join(ROOT, "lib", "flower-symbols.ts"), encoding="utf-8").read()
    return src.split("`")[1]


def svg(size, scale=1.0):
    i = ICON
    t = f' transform="translate(50 50) scale({scale}) translate(-50 -50)"' if scale != 1.0 else ""
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="{size}" height="{size}">'
        f"<defs>{symbols()}</defs>"
        f'<rect width="100" height="100" fill="{i["ground"]}"/>'
        f'<g{t}><g style="{i["vars"]}"><use href="#{i["symbol"]}" x="10" y="8" width="80" height="80"/></g></g></svg>'
    )


def render(svg_text, size, out):
    """Rasterise one SVG to a square PNG with headless Chrome or Edge."""
    # ignore_cleanup_errors: on Windows the browser can hold its profile files open a moment longer.
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as d:
        page = os.path.join(d, "i.html")
        shot = os.path.join(d, "i.png")
        with open(page, "w", encoding="utf-8") as f:
            f.write(f'<!doctype html><meta charset="utf-8"><style>html,body{{margin:0;background:#fff}}svg{{display:block}}</style>{svg_text}')
        subprocess.run(
            [CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
             "--no-first-run", f"--user-data-dir={os.path.join(d, 'profile')}",
             f"--window-size={size},{size}", f"--screenshot={shot}", pathlib.Path(page).as_uri()],
            check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=60,
        )
        # On Windows the launcher can return before the screenshot is written: wait for a complete PNG.
        deadline = time.monotonic() + 30
        while True:
            try:
                data = pathlib.Path(shot).read_bytes()
            except OSError:
                data = b""
            if data.startswith(b"\x89PNG") and data.endswith(b"IEND\xaeB`\x82"):
                break
            if time.monotonic() > deadline:
                raise RuntimeError(f"no screenshot for {out}")
            time.sleep(0.1)
        pathlib.Path(out).write_bytes(data)


def main():
    pub = os.path.join(ROOT, "public", "icons")
    src = os.path.join(ROOT, "design", "icons")
    os.makedirs(pub, exist_ok=True)
    os.makedirs(src, exist_ok=True)
    with open(os.path.join(src, "icon_noon.svg"), "w", encoding="utf-8", newline="\n") as f:
        f.write(svg(1024))
    jobs = [
        (svg(192), 192, "icon-192.png"),
        (svg(512), 512, "icon-512.png"),
        (svg(512, 0.85), 512, "maskable-512.png"),  # flower stays inside the maskable safe zone
        (svg(180), 180, "apple-touch-icon.png"),
        # iOS store icon: square, no transparency, no rounded corners (the system adds the mask).
        (svg(1024), 1024, "icon-1024.png"),
    ]
    with ThreadPoolExecutor(max_workers=3) as pool:
        list(pool.map(lambda j: render(j[0], j[1], os.path.join(pub, j[2])), jobs))
    shutil.copyfile(os.path.join(pub, "icon-1024.png"), os.path.join(src, "icon-1024-noon.png"))
    print("icons written to", pub, "and", src)


if __name__ == "__main__":
    sys.exit(main())
