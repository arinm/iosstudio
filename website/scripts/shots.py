#!/usr/bin/env python3
"""The iPhone screens shown on the website, one set per language.

    python3 website/scripts/shots.py            # every language
    python3 website/scripts/shots.py ja ko      # only these (ids of lib/i18n.ts)

Reads the captures of the App Store screenshots (build/appstore/raw/) and the
app's own renders of its 14 templates (build/website/templates/<language>/,
bare wallpapers: the clock and buttons are drawn over them here, with the code
of the App Store screenshots). Writes public/shots/<id>/<name>-{320,640}.webp.
"""
import sys
import tempfile
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

SITE = Path(__file__).resolve().parents[1]
REPO = SITE.parent
sys.path.insert(0, str(REPO / "scripts" / "appstore"))
import compose  # noqa: E402

RAW = REPO / "build" / "appstore" / "raw"
TEMPLATES = REPO / "build" / "website" / "templates"
OUT = SITE / "public" / "shots"

# Site language -> (App Store set, template renders).
SETS = {
    "en": (None, "en"),
    "ja": ("ja", "ja"),
    "ko": ("ko", "ko"),
    "es": ("es-MX", "es-419"),
    "es-es": ("es-ES", "es"),
    "pt-br": ("pt-BR", "pt-BR"),
}
CAPTURES = ["lock_calendar", "lock_todo", "lock_morning", "lock_reminders", "lock_countdown", "lock_streak", "app_theme"]
LIGHT = {"tpl_minimal_agenda", "tpl_morning_briefing", "tpl_student_planner"}
WIDTHS = (320, 640)


def save(image, folder, name):
    folder.mkdir(parents=True, exist_ok=True)
    image = image.convert("RGB")
    for width in WIDTHS:
        height = round(width * image.height / image.width)
        image.resize((width, height), Image.LANCZOS).save(folder / f"{name}-{width}.webp", quality=82, method=6)


def main(ids):
    with sync_playwright() as p, tempfile.TemporaryDirectory() as tmp:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": compose.W, "height": compose.H})
        for site_id in ids:
            store, templates = SETS[site_id]
            raw = RAW / store if store else RAW
            for name in CAPTURES:
                save(Image.open(raw / f"{name}.png"), OUT / site_id, name)
            english = compose.LANG
            if store:
                compose.LANG = compose.localized(store)
            renders = sorted((TEMPLATES / templates).glob("tpl_*.png"))
            for wall in renders:
                html = Path(tmp) / "lock.html"
                html.write_text(compose.lock_html(wall, light=wall.stem in LIGHT))
                page.goto(html.as_uri())
                page.wait_for_load_state("load")
                shot = Path(tmp) / "lock.png"
                page.screenshot(path=str(shot))
                save(Image.open(shot), OUT / site_id, wall.stem)
            compose.LANG = english
            print(site_id, len(CAPTURES) + len(renders), "screens")
        browser.close()


if __name__ == "__main__":
    main(sys.argv[1:] or list(SETS))
