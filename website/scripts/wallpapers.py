#!/usr/bin/env python3
"""The free 2027 calendar wallpapers, in every language of the site.

    python3 website/scripts/wallpapers.py            # everything
    python3 website/scripts/wallpapers.py ja ko      # only these sets

Reads lib/wallpapers-2027.json (names, weekday letters, file names) and writes
public/wallpapers/2027/:
  [<set>/]<name>[-black|-light][-monday].{jpg,png}   1320x2868
  thumbs/[<set>/]<same name>.webp                    480 wide, for the grids
  backgrounds/00..12.jpg                             the artwork alone, for the maker

The English colour wallpapers were made by scripts/appstore/wallpapers2027.py
and are in use since December 2026: they are only read here, never rewritten.
The layout is the same as theirs and as lib/draw-calendar.ts (the maker).
"""
import json
import sys
import tempfile
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

SITE = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(SITE.parent / "scripts" / "appstore"))
import wallpapers2027 as art  # noqa: E402

SETS = json.loads((SITE / "lib" / "wallpapers-2027.json").read_text())
OUT = SITE / "public" / "wallpapers" / "2027"
W, H, YEAR = art.W, art.H, art.YEAR
STYLES = ("color", "black", "light")

TONES = {
    "color": dict(ink="#ffffff", red="#ff8f8a", blue="#9cc4ff"),
    "black": dict(ink="#ffffff", red="#ff8f8a", blue="#9cc4ff", paper="#000000"),
    "light": dict(ink="#1b1a26", red="#d0342c", blue="#2a66c8", paper="#f4f2ed"),
}
EXTRA = """
body{font-family:"Jakarta","Hiragino Sans","Apple SD Gothic Neo",sans-serif}
:lang(ko){word-break:keep-all}
.plain{background:none;border-color:transparent;box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none}
.sun{color:var(--red)}.sat{color:var(--blue)}
th.sun,th.sat{opacity:.75}
"""


def columns(names, monday_first):
    """(letter, css class) per column."""
    order = [(i + monday_first) % 7 for i in range(7)]
    def css(day):
        if day not in (0, 6):
            return ""
        return ("sun" if day == 0 else "sat") if names["redSundays"] else "we"
    return [(names["days"][d], css(d)) for d in order]


def table(names, month, monday_first, head, body, rows=None):
    cols = columns(names, monday_first)
    weeks = art.weeks(month, monday_first)
    if rows:
        weeks += [[0] * 7] * (rows - len(weeks))
    row = body.get("row") or {6: 116, 5: 139}.get(len(weeks), 150)
    ths = "".join(f'<th class="{c}">{d}</th>' for d, c in cols)
    trs = "".join(f'<tr style="height:{row}px">' + "".join(
        f'<td class="{c}">{d or ""}</td>' for d, (_, c) in zip(week, cols)) + "</tr>" for week in weeks)
    return (f'<table><thead><tr style="height:{head[0]}px;font-size:{head[1]}px">{ths}</tr></thead>'
            f'<tbody style="font-size:{body["size"]}px">{trs}</tbody></table>')


def card(names, month, monday_first, plain):
    kind = "card plain" if plain else "card"
    if month:
        return (f'<div class="{kind}" style="top:1460px;height:1080px;padding:70px 74px">'
                f'<div class="mh" style="margin-bottom:34px"><b style="font-size:104px;line-height:131px">'
                f'{names["names"][month - 1]}</b><span style="font-size:64px;line-height:81px">{YEAR}</span></div>'
                + table(names, month, monday_first, (78, 36), dict(size=54)) + "</div>")
    minis = "".join(
        f'<div class="mini"><b style="font-size:34px;line-height:43px;margin:0 0 8px 4px">{names["names"][m - 1]}</b>'
        + table(names, m, monday_first, (38, 19), dict(size=25, row=34), rows=6) + "</div>" for m in range(1, 13))
    return (f'<div class="{kind}" style="top:1000px;padding:48px 50px">'
            f'<div class="mh" style="margin:0 6px 24px"><b style="font-size:76px;line-height:96px">{YEAR}</b></div>'
            f'<div class="yg" style="gap:28px 40px">{minis}</div></div>')


def html(lang, names, month, monday_first, style, background):
    tone = TONES[style]
    paper = tone.get("paper")
    behind = f"background:{paper}" if paper else f"background-image:url({background.as_uri()})"
    preload = "" if paper else f'<img src="{background.as_uri()}" style="display:none">'
    return (f'<!doctype html><html lang="{lang}"><head><meta charset="utf-8"><style>{art.CSS}{EXTRA}'
            f'body{{{behind};color:{tone["ink"]};--red:{tone["red"]};--blue:{tone["blue"]}}}</style></head>'
            f'<body>{preload}{card(names, month, monday_first, bool(paper))}</body></html>')


def thumb(image, path):
    path.parent.mkdir(parents=True, exist_ok=True)
    image.resize((480, round(480 * H / W)), Image.LANCZOS).save(path, quality=78, method=6)


def main(sets):
    (OUT / "backgrounds").mkdir(parents=True, exist_ok=True)
    pictures = {m: art.paint(m) for m in range(13)}
    for month, path in pictures.items():
        Image.open(path).save(OUT / "backgrounds" / f"{month:02d}.jpg", quality=80, optimize=True, progressive=True)
    with sync_playwright() as p, tempfile.TemporaryDirectory() as tmp:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": W, "height": H})
        source, shot = Path(tmp) / "page.html", Path(tmp) / "page.png"
        for lang in sets:
            names = SETS[lang]
            folder = OUT / names["folder"]
            folder.mkdir(parents=True, exist_ok=True)
            for month in range(13):
                base = names["months"][month - 1] if month else names["year"]
                for monday_first in (False, True):
                    for style in STYLES:
                        name = base + ("" if style == "color" else f"-{style}") + ("-monday" if monday_first else "")
                        if lang == "en" and style == "color":
                            image = Image.open(folder / f"{name}.jpg")
                        else:
                            source.write_text(html(lang, names, month, monday_first, style, pictures[month]))
                            page.goto(source.as_uri())
                            page.wait_for_load_state("load")
                            page.evaluate("async () => { await document.fonts.ready; return true }")
                            page.screenshot(path=str(shot))
                            image = Image.open(shot).convert("RGB")
                            if style == "color":
                                image.save(folder / f"{name}.jpg", quality=82, optimize=True, progressive=True)
                            else:
                                image.quantize(64, dither=Image.Dither.NONE).save(folder / f"{name}.png", optimize=True)
                        thumb(image.convert("RGB"), OUT / "thumbs" / names["folder"] / f"{name}.webp")
            print(lang, "done", flush=True)
        browser.close()


if __name__ == "__main__":
    main(sys.argv[1:] or list(SETS))
