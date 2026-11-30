#!/usr/bin/env python3
"""Build assets/serif-zh.woff2: Noto Serif CJK SC Bold (SIL OFL 1.1) cut down to the glyphs used in headings and the calling card.

Re-run after changing any heading text. Usage: python3 scripts/subset-serif.py [path/to/NotoSerifCJK-Bold.ttc]
"""
import pathlib
import re
import string
import sys

from fontTools import subset
from fontTools.ttLib import TTCollection

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = sys.argv[1] if len(sys.argv) > 1 else "/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc"

# Elements rendered with the serif face: anything with class "serif" plus the résumé headings.
PATTERNS = [
    r'class="[^"]*\bserif\b[^"]*"[^>]*>(.*?)</(?:h1|h2|h3|p)>',
    r'<h1 class="r-name">(.*?)<small',
    r'class="r-h2"><b>(.*?)</b>',
    r'class="r-proj-top"><h4>(.*?)</h4>',
    r'class="p5-text"[^>]*>(.*?)</p>',
]
JS_KEYS = ["headline", "cardText"]

text = string.printable + "“”‘’—–·、，。：；！？（）《》「」…★✦→↗"
for f in ("index.html", "resume/index.html"):
    html = (ROOT / f).read_text(encoding="utf-8")
    for p in PATTERNS:
        text += "".join(re.findall(p, html, re.S))
js = (ROOT / "assets/main.js").read_text(encoding="utf-8")
for k in JS_KEYS:
    text += "".join(re.findall(r"\b" + k + r": '([^']*)'", js))
    text += "".join(re.findall(r"\b" + k + r': "([^"]*)"', js))
text = re.sub(r"<[^>]+>", "", text)
chars = sorted(set(text) - set("\n\r\t\x0b\x0c"))

ttc = TTCollection(SRC)
font = next(f for f in ttc.fonts if "SC" in f["name"].getDebugName(1))
opts = subset.Options()
opts.flavor = "woff2"
opts.layout_features = ["kern", "palt"]
opts.name_IDs = ["*"]
opts.notdef_outline = True
sub = subset.Subsetter(opts)
sub.populate(text="".join(chars))
sub.subset(font)
out = ROOT / "assets/serif-zh.woff2"
font.flavor = "woff2"
font.save(out)
print(f"{len(chars)} glyphs -> {out.relative_to(ROOT)} ({out.stat().st_size // 1024} KB)")
