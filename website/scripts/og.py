#!/usr/bin/env python3
"""The pictures shown when a page is shared (1200x630), one per page and language.

    python3 website/scripts/og.py            # every language
    python3 website/scripts/og.py ja ko      # only these (ids of lib/i18n.ts)

Reads the headings from content/<id>/ and the iPhone screens made by shots.py and
wallpapers.py, writes public/og/<id>/<page>.jpg. Run it again after changing a
heading. Needs one `npm run build` before, for the site's own font.
"""
import base64
import html
import json
import re
import sys
import tempfile
from pathlib import Path

from playwright.sync_api import sync_playwright

SITE = Path(__file__).resolve().parents[1]
CONTENT = SITE / "content"
PUBLIC = SITE / "public"
LANGS = ["en", "ja", "ko", "es", "es-es", "pt-br"]
FALLBACK = {"ja": '"Hiragino Sans"', "ko": '"Apple SD Gothic Neo"'}
# Site language -> set of wallpaper files (see `wallpapers` and `weekStart` in lib/i18n.ts).
WALLPAPERS = {"en": ("en", ""), "ja": ("ja", ""), "ko": ("ko", ""), "es": ("es", ""), "es-es": ("es", "-monday"), "pt-br": ("pt", "")}

# The screens on each card, front one first.
SHOTS = {
    "home": ["lock_calendar", "lock_todo"],
    "templates": ["tpl_weekly_overview", "tpl_today_dashboard"],
    "wallpaper-sizes": ["lock_morning"],
    "guides": ["lock_todo", "lock_countdown"],
    "calendar": ["lock_calendar"],
    "todo": ["lock_todo"],
    "automation": ["lock_morning"],
    "google-outlook": ["tpl_meeting_day"],
    "reminders": ["lock_reminders"],
    "countdown": ["lock_countdown"],
    "notes": ["tpl_minimal_notes"],
    "class-schedule": ["tpl_student_planner"],
    "widget-vs-wallpaper": ["lock_calendar", "lock_streak"],
    "troubleshooting": ["lock_morning"],
    "year-in-pixels": ["lock_streak"],
}

PAGE = """<!doctype html><html lang="{lang}"><meta charset="utf-8"><style>
@font-face{{font-family:Inter;src:url(data:font/woff2;base64,{font}) format("woff2");font-weight:100 900}}
*{{box-sizing:border-box;margin:0}}
body{{width:1200px;height:630px;background:#000;color:#fff;overflow:hidden;position:relative;
 font-family:Inter,{fallback},system-ui,sans-serif;-webkit-font-smoothing:antialiased}}
.text{{position:absolute;left:72px;top:0;bottom:0;width:{width}px;display:flex;flex-direction:column;justify-content:center}}
.brand{{display:flex;align-items:center;gap:16px;font-size:26px;font-weight:600;color:#ffffffb3;margin-bottom:34px}}
.brand img{{width:52px;height:52px;border-radius:12px}}
h1{{font-weight:700;letter-spacing:-.03em;line-height:1.12;text-wrap:balance;font-size:70px}}
:lang(ja) h1,:lang(ko) h1{{letter-spacing:-.01em;line-height:1.28;word-break:{breaks};line-break:strict}}
h1 span{{white-space:nowrap}}
.phone{{position:absolute;border-radius:54px;border:3px solid #ffffff26;background:#000;overflow:hidden}}
.phone img{{display:block;width:100%}}
</style><div class="text"><div class="brand"><img src="{icon}">Lock Screen Studio</div><h1>{title}</h1></div>{phones}
<script>
const h=document.querySelector("h1");let s=70;
while(s>38&&(h.scrollHeight>390||h.scrollWidth>h.clientWidth))h.style.fontSize=--s+"px";
</script></html>"""


# Compounds the browser's Japanese line breaking would cut in two.
WHOLE = re.compile("ロック画面|カレンダー壁紙|カレンダー|テンプレート|（無料・iPhone向け）")


def headings(lang):
    """Page id -> the heading a visitor sees on that page."""
    hero = json.loads((CONTENT / lang / "home.json").read_text())["hero"]
    out = {"home": html.escape(hero["line1"]) + "<br>" + html.escape(hero["line2"])}
    for file in sorted((CONTENT / lang / "pages").glob("*.md")):
        front = dict(re.findall(r"^(\w+): (.*)$", file.read_text().split("---")[1], re.M))
        out[file.stem] = html.escape(front.get("h1") or front["title"]).replace("-", "\u2011")
    if lang == "ja":
        out = {page_id: WHOLE.sub(r"<span>\g<0></span>", title) for page_id, title in out.items()}
    return out


def screens(lang, page_id):
    if page_id in ("wallpapers-2027", "calendar-maker"):
        kind, monday = WALLPAPERS[lang]
        files = json.loads((SITE / "lib" / "wallpapers-2027.json").read_text())[kind]
        folder = PUBLIC / "wallpapers" / "2027" / files["folder"]
        if page_id == "calendar-maker":
            return [folder / f"{files['months'][5]}-light{monday}.png", folder / f"{files['months'][5]}-black{monday}.png"]
        return [folder / f"{files['months'][i]}{monday}.jpg" for i in (0, 4)]
    return [PUBLIC / "shots" / lang / f"{name}-640.webp" for name in SHOTS[page_id]]


def main(langs):
    # Of the two preloaded files, the smaller one holds Inter's Western letters.
    fonts = sorted((SITE / ".next" / "static" / "media").glob("*.p.*.woff2"), key=lambda f: f.stat().st_size)
    font = base64.b64encode(fonts[0].read_bytes()).decode()
    with sync_playwright() as p, tempfile.TemporaryDirectory() as tmp:
        page = p.chromium.launch().new_page(viewport={"width": 1200, "height": 630})
        for lang in langs:
            out = PUBLIC / "og" / lang
            out.mkdir(parents=True, exist_ok=True)
            for page_id, title in headings(lang).items():
                files = screens(lang, page_id)
                assert all(file.exists() for file in files), files
                if len(files) == 2:
                    spots = [(676, 122, 278), (900, 58, 278)]
                else:
                    spots = [(772, 62, 340)]
                phones = "".join(
                    f'<div class="phone" style="left:{x}px;top:{y}px;width:{w}px;border-radius:{w * 0.16:.0f}px"><img src="{file.as_uri()}"></div>'
                    for file, (x, y, w) in zip(files, spots)
                )
                doc = Path(tmp) / "card.html"
                doc.write_text(PAGE.format(lang=lang, font=font, fallback=FALLBACK.get(lang, "sans-serif"), title=title, phones=phones,
                                           width=580 if len(files) == 2 else 640, breaks="auto-phrase" if lang == "ja" else "keep-all",
                                           icon=(PUBLIC / "app-icon-112.webp").as_uri()))
                page.goto(doc.as_uri())
                page.evaluate("document.fonts.ready")
                page.screenshot(path=str(out / f"{page_id}.jpg"), type="jpeg", quality=86)
            print(lang, len(list(out.glob("*.jpg"))))


if __name__ == "__main__":
    main(sys.argv[1:] or LANGS)
