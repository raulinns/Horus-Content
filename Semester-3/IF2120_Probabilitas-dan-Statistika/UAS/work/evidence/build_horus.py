#!/usr/bin/env python3
"""Convert the two learning-note/v1 index.md files into Horus material pages.

Mechanical transform only: strips frontmatter/H1/anchors/directives/source
citations, converts callouts, drops the tutor-handoff prompt and Sumber block.
Hand-written parts (Gambaran besar, intro of exercises) are injected here.
"""
import re, sys
from pathlib import Path

UAS = Path(__file__).resolve().parents[2]
OUT = Path(sys.argv[1])


def callouts(text):
    def conv(m):
        kind = "example" if m.group(1) == "note" else "warning"
        title = "Contoh" if kind == "example" else "Miskonsepsi umum"
        body = m.group(2).strip("\n")
        lines = [f"> [!{kind}] {title}"] + [("> " + l if l.strip() else ">") for l in body.split("\n")]
        return "\n".join(lines)
    return re.sub(r"^:::(note|warning)\[[^\]]*\]\n(.*?)\n:::\s*$", conv, text, flags=re.S | re.M)


def strip_citations(text):
    # parentheticals that cite sources
    pat = re.compile(r"\s*\((?:[^()]|\([^()]*\))*?(?:`slide-0\w+`|`walpole-9e`|`rencana-kuliah`|`pr4-2026`|`bundel-hmif`|Walpole (?:hlm|Teorema|Definisi|Contoh|Akibat|Studi|\d)|hlm\.)(?:[^()]|\([^()]*\))*?\)")
    prev = None
    while prev != text:
        prev = text
        text = pat.sub("", text)
    text = re.sub(r"\s*\(`[a-z0-9-]+`[^()]*\)", "", text)
    text = re.sub(r",? sesuai Rencana Perkuliahan[^.]*", "", text)
    text = re.sub(r";? `slide-0\w+` hlm\. [\d–-]+", "", text)
    text = re.sub(r" \(`(?:slide-0\w+|walpole-9e)`[^)]*\)", "", text)
    return text


def lead_label(text):
    # callout body must start with a provenance label
    def fix(m):
        body = m.group(2)
        first = re.split(r"(?<=[a-z0-9–\)])\. (?=[A-Z$\\(])", body, 1)[0].rstrip(".")
        if first.startswith("Dibuat penulis") or first.startswith("Dari") or first.startswith("Diadaptasi"):
            has_slide = "slide" in first
            has_book = "Walpole" in first
            if first.startswith("Dibuat penulis"):
                label = "Dibuat penulis."
            elif has_slide and has_book:
                label = "Dari slide dan buku Walpole."
            elif has_slide:
                label = "Dari slide."
            else:
                label = "Dari buku Walpole."
            body = label + body[len(first) + 1:]
        return m.group(1) + body
    return re.sub(r"(> \[!example\] Contoh\n> )([^\n]*)", fix, text)


MATH = re.compile(r"\$\$.*?\$\$|\$[^$\n]*\$|`[^`\n]*`", re.S)
REPL = [("σ1", r"$\sigma_1$"), ("σ2", r"$\sigma_2$"), ("σ", r"$\sigma$"), ("α", r"$\alpha$"), ("±", r"$\pm$"),
        ("×", r"$\times$"), ("∞", r"$\infty$"), ("≠", r"$\ne$"), ("≤", r"$\le$"), ("≥", r"$\ge$"), ("χ²", r"$\chi^2$")]


def kat(text):
    out, pos = [], 0
    for m in MATH.finditer(text):
        seg = text[pos:m.start()]
        for a, b in REPL:
            seg = seg.replace(a, b)
        out += [seg, m.group(0)]
        pos = m.end()
    seg = text[pos:]
    for a, b in REPL:
        seg = seg.replace(a, b)
    out.append(seg)
    return "".join(out)


def body_of(path):
    t = path.read_text(encoding="utf-8")
    t = re.sub(r"\A---.*?---\n", "", t, flags=re.S)
    i = t.index("\n## ")
    t = t[i + 1:]                       # drop H1 and intro
    t = t.split("\n## Sumber")[0]
    t = re.sub(r"\n### Prompt lanjutan untuk tutor.*?(?=\n## )", "\n", t, flags=re.S)
    t = re.sub(r":::knowledge-graph.*?\n:::\n\n", "", t, flags=re.S)
    t = re.sub(r":::learning-outline.*?\n:::\n\n", "", t, flags=re.S)
    t = re.sub(r"\nBila diagram tidak tampil[^\n]*\n", "\n", t)
    t = re.sub(r"\nTeks pengganti graf:[^\n]*\n", "\n", t)
    t = re.sub(r" \{#[a-z0-9-]+\}", "", t)
    t = strip_citations(t)
    t = callouts(t)
    t = lead_label(t)
    t = kat(t)
    return t


def write(name, title, intro, text, diagram):
    text = re.sub(r":::diagram\{id=\"([^\"]+)\"\}\n:::", lambda m: f"![{diagram[1]}](diagrams/{m.group(1)}.svg)", text)
    (OUT / "materials").mkdir(parents=True, exist_ok=True)
    (OUT / "materials" / f"{name}.md").write_text(f"---\ntitle: {title}\n---\n\n{intro}\n\n{text.strip()}\n", encoding="utf-8")


if __name__ == "__main__":
    import json
    cfg = json.loads((UAS / "work" / "evidence" / "build_cfg.json").read_text(encoding="utf-8"))
    for c in cfg:
        write(c["name"], c["title"], c["intro"], body_of(UAS / c["src"] / "index.md"), (c["diagram"], c["alt"]))
