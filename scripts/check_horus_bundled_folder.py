#!/usr/bin/env python3
"""Deterministic checks for a Horus bundled knowledge folder.

Scope: structure, `folder.json` ordering, mechanical writing rules and Sources
traceability. It does not judge source fidelity, prose quality, rendering or
security. Standard library only.
"""
import argparse
import json
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import unquote

SKILL_ROOT = Path(__file__).absolute().parent.parent
DEFAULT_CONFIG = SKILL_ROOT / "config.local.json"
SUPPORT = ("guide", "laboratory", "question-map", "gallery", "sources")
SUPPORT_TAIL = ("laboratory", "question-map", "gallery", "sources")
# The Go bundler (Horus build/scan.go) publishes every .md under a notes folder, so anything outside this set
# either leaks into Horus as a note or is dead weight. Work files belong in <course>/project/, which is git-ignored.
ALLOWED_TOP = {"folder.json", *(f"{name}.md" for name in SUPPORT), "materials", "diagrams", "demos", "sources"}
IMAGE_SUFFIXES = {".svg", ".png", ".jpg", ".jpeg", ".webp", ".gif"}
KNOWLEDGE_GRAPH = "diagrams/knowledge-graph.svg"
SLUG = re.compile(r"[a-z][a-z0-9]*(?:-[a-z0-9]+)*")
ALLOWED_CALLOUTS = {"example": "Contoh", "warning": "Miskonsepsi umum"}
LAYER_CALLOUTS = {"note": "Penjelasan", "abstract": "Prasyarat", "tip": "Turunan"}
AUTHOR_CALLOUT = "extra"  # author-written content; the kind sets the colour, the title sets the function
LAYOUTS = ("narasi", "berlapis")  # berlapis: older notes, accepted without style checks
MAX_EMPHASIS_WORDS, MAX_BOLD_SHARE, REPEAT_SIMILARITY = 6, 1 / 3, 0.6
SOURCE_TALK = re.compile(
    r"\bdari (?:slide|materi|bundel)\s*[:.,]|\b(?:contoh|data) (?:pada|di|dari) (?:slide|sumber (?:ini|tersebut|asli))\b"
    r"|\b(?:dibuat|buatan|dihitung|hitungan|turunan|tafsiran|perkiraan|disusun|menurut) (?:oleh )?penulis\b|\bpenulis (?:catatan|sumber)\b"
    r"|\bringkasan katalog\b"
    r"|\b(?:slide|sumber|katalog) (?:ini |juga |kemudian |hanya )?(?:tidak )?"
    r"(?:menyebut|menjelaskan|membahas|merinci|menggambarkan|menampilkan|mencontohkan|mengelompokkan|menunjuk|memperlihatkan)", re.I)
SCOPE_CALLOUT = re.compile(r"Cakupan (?:UTS|UAS|Kuis|Praktikum)\b.*")
MATH_SYMBOLS = re.compile("[∑∏∫∂√∞≤≥≠≈±×÷∈∉⊂⊆⊃⊇∪∩∀∃⇒⇔∧∨¬∅∇Α-Ωα-ω]")
RAW_LATEX = re.compile(r"\\[A-Za-z]+")
PLACEHOLDER = re.compile(r"(?<!\^)\[(?![ xX]\])[^\]\n]+\](?![(\[:])")
SOURCES_HEADER = ("Nama file", "Deskripsi singkat")
# Online sources (references/horus-bundled-folder.md, Sources): the link goes to the source itself, not to a local copy.
REAL_SOURCES_HEADER = ("Judul", "Jenis", "Penulis", "Tautan", "Bagian yang dipakai", "Dipakai di")
REAL_SOURCE_KINDS = ("Video", "Repositori", "Dokumen", "Buku")
# Diagram style contract (references/diagram-style.md). SVG diagrams are shown through <img>, so they cannot read the page
# theme; they carry their own opaque card and this fixed palette taken from the Horus design tokens.
DIAGRAM_PALETTE = {"#18212f", "#59687d", "#ffffff", "#dce2e9", "#f8fafc", "#bcc7d4", "#e9f1fc", "#1d5c9b", "#e9f6f0", "#205c4a"}
DIAGRAM_MAX_WIDTH = 792  # reading column of a note at desktop width; wider images are scaled down
DIAGRAM_MIN_FONT = 12


class ConfigError(Exception):
    pass


def load_config(path):
    """Return {'horus_repo': Path, 'knowledge_dir': Path} or raise ConfigError."""
    path = Path(path)
    hint = f"Buat config.local.json dari config.example.json (horus_repo wajib, knowledge_dir opsional)."
    try:
        raw = json.loads(path.read_text())
    except OSError:
        raise ConfigError(f"Berkas konfigurasi tidak ada: {path}. {hint}")
    except ValueError as error:
        raise ConfigError(f"Berkas konfigurasi bukan JSON valid: {error}. {hint}")
    if not isinstance(raw, dict) or not isinstance(raw.get("horus_repo"), str) or not raw["horus_repo"]:
        raise ConfigError(f"horus_repo wajib berupa string path absolut. {hint}")
    repo = Path(raw["horus_repo"]).expanduser()
    if not repo.is_absolute() or not repo.is_dir():
        raise ConfigError(f"horus_repo harus path absolut ke direktori yang ada: {raw['horus_repo']}. {hint}")
    knowledge = raw.get("knowledge_dir")
    if knowledge is None:
        knowledge = repo / "content/knowledge"
    elif isinstance(knowledge, str) and knowledge:
        knowledge = Path(knowledge).expanduser()
    else:
        raise ConfigError(f"knowledge_dir harus string path atau dihilangkan. {hint}")
    if not knowledge.is_absolute() or not knowledge.is_dir():
        raise ConfigError(f"knowledge_dir harus path absolut ke direktori yang ada: {knowledge}. {hint}")
    return {"horus_repo": repo.resolve(), "knowledge_dir": knowledge.resolve()}


def blank_code(text):
    """Blank fenced and inline code, keeping line numbers and the `>` of a callout around a fence."""
    def blank_lines(match):
        return "\n".join(re.match(r"[ \t>]*", line).group(0) if line.lstrip().startswith(">") else "" for line in match.group(0).split("\n"))
    text = re.sub(r"^[ \t>]*(`{3,}(?=[^`\n]*$)|~{3,})[^\n]*\n(?:.*?^)??[ \t>]*\1[^\n]*$", blank_lines, text, flags=re.M | re.S)
    return re.sub(r"`[^`\n]*`", lambda m: " " * len(m.group(0)), text)


def blank_math(text):
    text = text.replace("\\$", "  ")  # an escaped dollar sign is a character, not a delimiter
    text = re.sub(r"\$\$.*?\$\$", lambda m: re.sub(r"[^\n]", " ", m.group(0)), text, flags=re.S)
    return re.sub(r"\$[^$\n]+\$", lambda m: " " * len(m.group(0)), text)


def split_frontmatter(text):
    lines = text.split("\n")
    if lines and lines[0] == "---" and "---" in lines[1:]:
        end = lines.index("---", 1)
        return lines[1:end], "\n".join([""] * (end + 1) + lines[end + 1:])
    return [], text


MODES = ("pola-ujian", "mendalam", "sekadar-tahu")
BOLD = re.compile(r"\*\*(.+?)\*\*")
MARK = re.compile(r"==([^=\n]+?)==")
PROVENANCE_LABEL = re.compile(r">\s*\**\s*(?:dibuat penulis|dari materi|dari slide|dari bundel|disusun penulis|adaptasi)\b", re.I)
PRACTICE_HEADING = re.compile(r"#{2,6}\s+(?:latihan|soal)\b", re.I)


def words(text):
    return re.findall(r"\w+", text)


def sentences(text):
    """(sentence, set of its content words) for each sentence long enough to compare."""
    plain = re.sub(r"[*=]|\^\[[^\]\n]*\]", "", text)
    for sentence in re.split(r"(?<=[.!?])\s+", plain):
        content = {word.casefold() for word in re.findall(r"\w{4,}", sentence)}
        if len(content) >= 5:
            yield sentence.strip(), content


def check_narrative(lines, label, errors):
    """`layout: narasi` (references/narrative-style.md): light emphasis, no talk about sources, folds that only add."""
    sections = [{"line": 1, "marks": 0, "visible": [], "folds": []}]
    in_fold = False
    for number, line in enumerate(lines, 1):
        where = f"{label}:{number}"
        if re.match(r"#{2,6}\s", line):
            sections.append({"line": number, "marks": 0, "visible": [], "folds": []})
            if re.match(r"#{2,6}\s+Langkah pengerjaan\b", line, re.I):
                errors.append(f"{where}: `Langkah pengerjaan` hanya ditulis di question-map.md (references/exam-pattern.md)")
            continue
        section = sections[-1]
        callout = re.match(r">\s*\[![^\]]*\]([+-]?)", line)
        in_fold = bool(callout.group(1)) if callout else in_fold and line.startswith(">")
        found = SOURCE_TALK.search(line)
        if found:
            errors.append(f"{where}: komentar tentang sumber {found.group(0)!r}; hapus, dan taruh tambahan penulis di lipatan `[!extra]-`")
        marks = MARK.findall(line)
        section["marks"] += len(marks)
        if any(len(words(mark)) > MAX_EMPHASIS_WORDS for mark in marks):
            errors.append(f"{where}: sorotan lebih dari {MAX_EMPHASIS_WORDS} kata")
        if any("==" in span for span in BOLD.findall(line)) or any("**" in mark for mark in marks):
            errors.append(f"{where}: bold dan sorotan jangan digabung")
        if callout:
            continue
        text = line.lstrip("> ").strip()
        if text and not re.match(r"\||!\[", text):
            section["folds" if in_fold else "visible"].append((number, text))
            spans = [len(words(span)) for span in BOLD.findall(text)]
            if any(count > MAX_EMPHASIS_WORDS for count in spans):
                errors.append(f"{where}: bold lebih dari {MAX_EMPHASIS_WORDS} kata; tebalkan kata pentingnya saja, bukan kalimatnya")
            elif len(words(text)) >= 12 and sum(spans) > len(words(text)) * MAX_BOLD_SHARE:
                errors.append(f"{where}: bold melebihi sepertiga paragraf")
    for section in sections:
        if section["marks"] > 1:
            errors.append(f"{label}:{section['line']}: {section['marks']} sorotan pada satu heading; pilih satu")
        visible = [content for _, text in section["visible"] for _, content in sentences(text)]
        for number, text in section["folds"]:
            for sentence, content in sentences(text):
                if any(len(content & other) / len(content | other) >= REPEAT_SIMILARITY for other in visible):
                    errors.append(f"{label}:{number}: lipatan mengulang kalimat yang sudah terlihat: {sentence[:60]!r}")


def check_markdown(path, label, errors, kind="page"):
    """kind: 'page' (default), 'question-map' (foldable answer callouts) or 'material' (no practice headings)."""
    try:
        text = path.read_text()
    except (OSError, UnicodeDecodeError) as error:
        errors.append(f"{label}: tidak terbaca ({error})")
        return
    front, body = split_frontmatter(text)
    for line in front:
        title = re.match(r"title:\s*(.*)$", line)
        if title and re.match(r"""["']?\d""", title.group(1)):
            errors.append(f"{label}: title berawalan angka")
        if PLACEHOLDER.search(line) and not re.match(r"tags:\s*\[", line):  # a YAML list of tags
            errors.append(f"{label}: placeholder tersisa di frontmatter")
        mode = re.match(r"mode:\s*[\"']?(.*?)[\"']?\s*$", line)
        if mode and kind == "material" and mode.group(1) not in MODES:
            errors.append(f"{label}: mode {mode.group(1)!r} tidak dikenal; pilih {', '.join(MODES)} (references/exam-pattern.md)")
        layout = re.match(r"layout:\s*[\"']?(.*?)[\"']?\s*$", line)
        if layout and kind == "material" and layout.group(1) not in LAYOUTS:
            errors.append(f"{label}: layout {layout.group(1)!r} tidak dikenal; pilih {', '.join(LAYOUTS)} (references/narrative-style.md)")
    code_free = blank_code(body)
    plain = blank_math(code_free)
    narrative = kind == "material" and any(re.fullmatch(r"layout:\s*[\"']?narasi[\"']?\s*", line) for line in front)
    if narrative:
        if not any(re.fullmatch(r"pola_ujian:\s*(?:true|false)\s*", line) for line in front):
            errors.append(f"{label}: frontmatter `pola_ujian: true` atau `false` wajib untuk `layout: narasi` (references/exam-pattern.md)")
        if any(line.startswith("mode:") for line in front):
            errors.append(f"{label}: `mode` tidak dipakai lagi pada `layout: narasi`; pakai `pola_ujian`")
        check_narrative(plain.split("\n"), label, errors)
    for number, (line, raw) in enumerate(zip(plain.split("\n"), code_free.split("\n")), 1):
        where = f"{label}:{number}"
        if re.match(r"#\s", line):
            errors.append(f"{where}: H1 dilarang; judul ada di frontmatter, isi mulai dari H2")
        heading = re.match(r"#{1,6}\s+(\S.*)$", line)
        if heading and re.match(r"\d", heading.group(1)):
            errors.append(f"{where}: judul berawalan angka")
        if kind == "material" and PRACTICE_HEADING.match(line):
            errors.append(f"{where}: latihan soal hanya ditulis di question-map.md, bukan di materi")
        callout = re.match(r">\s*\[!([^\]]*)\]([+-]?)\s*(.*?)\s*$", line)
        if kind == "question-map" and PROVENANCE_LABEL.match(line):
            errors.append(f"{where}: jawaban di question-map.md tanpa label asal (Dibuat Penulis, Dari Materi, dan sejenisnya)")
        if callout and kind == "question-map":
            if callout.group(1) not in ALLOWED_CALLOUTS or not callout.group(2) or not callout.group(3):
                errors.append(f"{where}: callout di question-map.md hanya untuk jawaban: `[!example]-` atau `[!warning]-` (lipat) dengan judul tidak kosong; soal ditulis di luar callout")
            continue
        if callout:
            ckind, title = callout.group(1).lower(), callout.group(3)
            scope = kind in ("material", "laboratory") and callout.group(1) == "info" and not callout.group(2) and SCOPE_CALLOUT.fullmatch(title)
            layer = kind == "material" and callout.group(1) == ckind and callout.group(2) == "-" and LAYER_CALLOUTS.get(ckind) == title
            layer = layer or (narrative and callout.group(1) == AUTHOR_CALLOUT and callout.group(2) == "-" and title in {**ALLOWED_CALLOUTS, **LAYER_CALLOUTS}.values())
            if not scope and not layer and (callout.group(2) or ALLOWED_CALLOUTS.get(ckind) != title or callout.group(1) != ckind):
                errors.append(f"{where}: callout hanya `[!example] Contoh`, `[!warning] Miskonsepsi umum`, di materi/laboratorium `[!info] Cakupan UAS`, dan di materi lipat `[!note]- Penjelasan`, `[!abstract]- Prasyarat`, `[!tip]- Turunan`, atau `[!extra]-` dengan salah satu judul itu")
            continue
        if MATH_SYMBOLS.search(line) or RAW_LATEX.search(line):
            errors.append(f"{where}: simbol atau perintah matematika di luar KaTeX; bungkus dengan $...$")
        for match in PLACEHOLDER.finditer(line):
            errors.append(f"{where}: placeholder tersisa {match.group(0)!r}")


def table_cells(line):
    cells = re.split(r"(?<!\\)\|", line.strip().strip("|"))
    return [cell.strip().replace("\\|", "|") for cell in cells]


def sources_links(root, errors):
    """Validate sources.md."""
    path = root / "sources.md"
    if not path.is_file():
        return
    _, body = split_frontmatter(path.read_text())
    rows = [line for line in body.split("\n") if line.strip()]
    if any(not line.lstrip().startswith("|") for line in rows):
        errors.append("sources.md: isi harus berupa satu tabel saja")
    rows = [line for line in rows if line.lstrip().startswith("|")]
    header = tuple(table_cells(rows[0])) if rows else ()
    separator = len(rows) > 1 and all(re.fullmatch(r":?-+:?", cell) for cell in table_cells(rows[1]))
    if header == REAL_SOURCES_HEADER and separator:
        real_sources(root, rows[2:], errors)
        return
    if len(rows) < 2 or header != SOURCES_HEADER or not separator:
        errors.append("sources.md: tabel harus berkepala `Nama file` / `Deskripsi singkat`, "
                      "atau `" + "` / `".join(REAL_SOURCES_HEADER) + "` untuk sumber daring")
        return
    resolved_root = root.resolve()
    for line in rows[2:]:
        cells = table_cells(line)
        link = re.fullmatch(r"\[[^\]]+\]\(([^)\s]+)\)", cells[0]) if len(cells) == 2 else None
        if not link or not cells[1]:
            errors.append(f"sources.md: baris harus berisi tautan dan deskripsi: {line.strip()[:60]}")
            continue
        target = link.group(1)
        candidate = (root / unquote(target)).resolve()
        # Course slides live once in <course>/Materi/ (published by the bundler as course sources), so links may go there.
        materi = [(ancestor / "Materi").resolve() for ancestor in (root.parent, root.parent.parent)]
        inside = candidate.is_relative_to(resolved_root) or any(candidate.is_relative_to(m) for m in materi)
        if re.match(r"[a-z][a-z0-9+.-]*:", target) or target.startswith("/") or not inside:
            errors.append(f"sources.md: tautan harus ke folder ini atau ke <mata-kuliah>/Materi/: {target}")
        elif not candidate.is_file():
            errors.append(f"sources.md: tautan menunjuk berkas yang tidak ada: {target}")


def real_sources(root, rows, errors):
    """Table of online sources (video, repository, document, book): each row names its link and the Materials that use it."""
    for line in rows:
        cells = table_cells(line)
        short = line.strip()[:60]
        if len(cells) != len(REAL_SOURCES_HEADER) or not all(cells):
            errors.append(f"sources.md: baris sumber daring harus mengisi {len(REAL_SOURCES_HEADER)} kolom: {short}")
            continue
        _, kind, _, link, _, used = cells
        if kind not in REAL_SOURCE_KINDS:
            errors.append(f"sources.md: Jenis {kind!r} tidak dikenal; pilih {', '.join(REAL_SOURCE_KINDS)}")
        target = re.fullmatch(r"\[[^\]]+\]\((https://[^)\s]+)\)", link)
        if not target:
            errors.append(f"sources.md: kolom Tautan harus satu tautan https: {short}")
        elif kind == "Video" and not re.search(r"[?&#]t=\d", target.group(1)):
            errors.append(f"sources.md: tautan video harus memuat timestamp `t=` bagian yang dipakai: {target.group(1)}")
        materials = re.findall(r"\[[^\]]+\]\(([^)\s]+)\)", used)
        if not materials or re.sub(r"\[[^\]]+\]\([^)\s]+\)|[,\s]|dan", "", used):
            errors.append(f"sources.md: kolom Dipakai di harus berisi tautan Materi, dipisah koma: {short}")
        for path in materials:
            if not re.fullmatch(r"materials/[a-z0-9-]+\.md", path) or not (root / path).is_file():
                errors.append(f"sources.md: Dipakai di menunjuk Materi yang tidak ada di folder ini: {path}")


def check_manifest(root, files, errors):
    path = root / "folder.json"
    try:
        data = json.loads(path.read_text())
    except (OSError, ValueError):
        errors.append("folder.json: tidak ada atau bukan JSON valid")
        return
    if not isinstance(data, dict):
        errors.append("folder.json: harus berupa objek")
        return
    for key in ("id", "name"):
        if key in data and (not isinstance(data[key], str) or not data[key].strip()):
            errors.append(f"folder.json: {key} harus string tidak kosong bila ada")
    if type(data.get("version")) is not int or data["version"] < 1:
        errors.append("folder.json: version harus integer >= 1")
    prefix = data.get("noteIdPrefix")
    if prefix is not None and (not isinstance(prefix, str) or not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", prefix)):
        errors.append("folder.json: noteIdPrefix harus slug huruf kecil bila ada")
    order = data.get("order")
    if not isinstance(order, dict):
        errors.append("folder.json: order wajib berupa objek dengan materials dan demos")
        return
    for key in ("materials", "demos"):
        listed = order.get(key)
        if not isinstance(listed, list) or not all(isinstance(item, str) for item in listed):
            errors.append(f"folder.json: order.{key} harus array string")
            continue
        if key == "materials":
            # Horus sorts every note of the folder by this list: Guide first, then Materials, then the support pages.
            if listed[:1] != ["guide"] or tuple(listed[-len(SUPPORT_TAIL):]) != SUPPORT_TAIL:
                errors.append(f"folder.json: order.materials harus diawali \"guide\" dan diakhiri {list(SUPPORT_TAIL)}; Materi di antaranya")
            else:
                listed = listed[1:-len(SUPPORT_TAIL)]  # a support name left here is out of place and reported below
        for item in sorted({item for item in listed if listed.count(item) > 1}):
            errors.append(f"folder.json: order.{key} memuat duplikat {item!r}")
        for item in sorted(set(files[key]) - set(listed)):
            errors.append(f"folder.json: order.{key} tidak memuat {item!r} yang ada di berkas")
        for item in sorted(set(listed) - set(files[key])):
            errors.append(f"folder.json: order.{key} memuat entri yatim {item!r} tanpa berkas")


def list_units(directory, suffix, errors, label):
    stems = []
    if not directory.is_dir():
        return stems
    for entry in sorted(directory.iterdir()):
        if entry.is_dir() or entry.suffix != suffix:
            errors.append(f"{label}/{entry.name}: hanya berkas {suffix} langsung di bawah {label}/")
        elif re.match(r"\d", entry.stem):
            errors.append(f"{label}/{entry.name}: nama berawalan angka; urutan ada di folder.json order")
        elif not SLUG.fullmatch(entry.stem):
            errors.append(f"{label}/{entry.name}: nama harus slug huruf kecil ASCII dengan tanda hubung")
        else:
            stems.append(entry.stem)
    return stems


def diagram_colors(text):
    """(hex colours, other colour values) of the drawing; the text of labels does not count."""
    drawing = re.sub(r"(<style\b.*?</style>)|>[^<]*(?=<)", lambda m: m.group(1) or ">", text, flags=re.S)
    drawing = re.sub(r"url\(#[^)]*\)|(?:id|href|xlink:href)=\"[^\"]*\"", "", drawing)
    found = {("#" + c[1] * 2 + c[2] * 2 + c[3] * 2 if len(c) == 4 else c).lower() for c in re.findall(r"(?<![\w&])#[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3})?\b", drawing)}
    values = re.findall(r"(?<![\w-])(?:fill|stroke|stop-color|flood-color|color)\s*(?:=\s*[\"']|:)\s*([^\"';}]*)", drawing)
    named = {value.strip().lower() for value in values if not value.strip().startswith("#")}
    return found, named - {"", "none", "transparent", "inherit", "currentcolor", "context-fill", "context-stroke"}


def check_diagrams(root, errors):
    """Every diagrams/*.svg follows the shared style contract."""
    directory = root / "diagrams"
    if not directory.is_dir():
        return
    for path in sorted(directory.glob("*.svg")):
        label = f"diagrams/{path.name}"
        text = path.read_text()
        try:
            ET.fromstring(text)
        except ET.ParseError as error:
            errors.append(f"{label}: bukan XML valid ({error}); browser menolak memuat gambar")
            continue
        root_tag = re.search(r"<svg\b[^>]*>", text)
        if not root_tag:
            errors.append(f"{label}: bukan SVG")
            continue
        head = root_tag.group(0)
        view = re.search(r'viewBox="\s*0\s+0\s+([\d.]+)\s+([\d.]+)\s*"', head)
        width, height = (re.search(rf'\s{name}="([\d.]+)"', head) for name in ("width", "height"))
        if not view:
            errors.append(f"{label}: viewBox `0 0 L T` wajib")
        elif not width or not height or float(width.group(1)) != float(view.group(1)) or float(height.group(1)) != float(view.group(2)):
            errors.append(f"{label}: width dan height harus sama dengan viewBox agar skala 1:1")
        elif float(view.group(1)) > DIAGRAM_MAX_WIDTH:
            errors.append(f"{label}: lebar viewBox {view.group(1)} melebihi {DIAGRAM_MAX_WIDTH}")
        if "<title" not in text or "<desc" not in text:
            errors.append(f"{label}: <title> dan <desc> wajib")
        body = text[root_tag.end():]
        shapes = re.sub(r"<(?:title|desc)\b.*?</(?:title|desc)>|<style\b.*?</style>|<defs\b.*?</defs>", "", body, flags=re.S)
        first = re.search(r"<(?:rect|path|g|text|circle|line|polygon|ellipse)\b[^>]*>", shapes)
        card_class = first and re.search(r'class="\s*([^"\s][^"]*)"', first.group(0))
        card_fill = re.search(r"\.%s\s*\{[^}]*fill:\s*(#\w+)" % re.escape(card_class.group(1).split()[0]), text) if card_class else None
        if not first or not first.group(0).startswith("<rect") or not (re.search(r'fill="#(?:fff|ffffff)"', first.group(0), re.I) or (card_fill and card_fill.group(1).lower() in ("#fff", "#ffffff"))):
            errors.append(f"{label}: elemen pertama harus `<rect>` latar penuh berisi putih opak (#ffffff)")
        colors, named = diagram_colors(text)
        for color in sorted(colors - DIAGRAM_PALETTE) + sorted(named):
            errors.append(f"{label}: warna {color} di luar palet diagram (references/diagram-style.md)")
        if re.search(r"currentColor|prefers-color-scheme", text, re.I):
            errors.append(f"{label}: SVG dimuat lewat <img>; jangan bergantung pada currentColor atau tema")
        for size in re.findall(r"font-size[=:]\s*\"?([\d.]+)", text):
            if float(size) < DIAGRAM_MIN_FONT:
                errors.append(f"{label}: font-size {size} di bawah {DIAGRAM_MIN_FONT}")
                break
        if "<text" in text and not re.search(r"font-family\s*[=:][^;>]*\bInter\b", text):
            errors.append(f"{label}: font-family harus memuat Inter")
        svg_text = " ".join(re.sub(r"<[^>]+>", "", t) for t in re.findall(r"<text\b[^>]*>.*?</text>", text, re.S))
        if MATH_SYMBOLS.search(svg_text) or re.search(r"[\u0300-\u036f\u00b2\u00b3\u00b9\u2070-\u209f]", svg_text) or "baseline-shift" in text or re.search(r"STIX|Cambria Math|Latin Modern Math|XITS|Noto Sans Math", text):
            errors.append(f"{label}: notasi matematika sebagai teks SVG dilarang; gambar sebagai path SVG hasil MathJax (references/diagram-style.md)")


ANSWER_LINE_LIMIT = 160
SUBQUESTION = re.compile(r"(?:^|[.;:,!?])\s*\**\([a-h]\)")  # a marker that begins a part, not a factor or a reference
LIST_OR_TABLE = re.compile(r"\s*(?:[-*+]\s|\d+[.)]\s|\|)")


def check_answer_format(root, errors):
    """Answers in question-map.md callouts: one sub-question and one step per block, never packed sideways."""
    path = root / "question-map.md"
    if not path.is_file():
        return
    _, body = split_frontmatter(path.read_text())
    in_callout = in_math = False
    previous = None  # previous plain-text line of the same paragraph
    for number, raw in enumerate(blank_code(body).split("\n"), 1):
        where = f"question-map.md:{number}"
        if not raw.startswith(">"):
            in_callout = in_math = False
            previous = None
            continue
        line = re.sub(r"^>\s?", "", raw)
        if re.match(r"\[!(?:example|warning)\][-+]", line):
            in_callout, in_math, previous = True, False, None
            continue
        if not in_callout:
            continue
        if line.strip() == "$$":
            in_math = not in_math
            previous = None
            continue
        if in_math:
            continue
        if not line.strip():
            previous = None
            continue
        if re.search(r"\$\$.+\$\$", line):
            errors.append(f"{where}: rumus `$$...$$` satu baris tampil inline; tulis blok `$$` dengan `$$` di baris sendiri")
        if len(SUBQUESTION.findall(re.sub(r"\$[^$]+\$", ";", line))) > 1:
            errors.append(f"{where}: satu subsoal per paragraf; pisahkan (a), (b), (c) dengan baris kosong")
        if len(line) > ANSWER_LINE_LIMIT and not line.startswith("|"):  # a table row cannot be split
            errors.append(f"{where}: baris jawaban {len(line)} karakter (> {ANSWER_LINE_LIMIT}); satu langkah per baris, rumus dalam blok `$$`")
        if previous is not None and not LIST_OR_TABLE.match(line) and not LIST_OR_TABLE.match(previous):
            errors.append(f"{where}: baris berurutan tampil menyatu; pisahkan langkah dengan baris `>` kosong")
        previous = line


QUESTION_FORMS = ("Langkah pengerjaan", "Pilihan ganda", "Esai")
EXAM_LINE = re.compile(r"Ujian: (Kuis|UTS|UAS|Praktikum|Latihan)(?: (\d{4}/\d{4}))?(?:; Materi lain: (.+))?")
CLOSED_ANSWER = re.compile(r">\s*\[!example\]-")


def heading_slug(title):
    """Approximate URL fragment of a heading: two titles with one slug cannot both be linked."""
    return re.sub(r"\s+", "-", re.sub(r"[^\w\s-]", "", title.casefold()).strip())


def check_question_format(body, titles, errors):
    """`format: soal` (references/question-map.md): exam H2s, then `## Latihan <Materi>` > form H3 > question H4."""
    def fail(number, message):
        errors.append(f"question-map.md:{number}: {message}")

    raw = body.split("\n")
    materials, questions = [], []  # (line, name) and dicts
    material = form = question = None
    forms = {}  # H3 titles of the current material -> [line, question count]

    def close_material():
        for name, (number, count) in forms.items():
            if name != QUESTION_FORMS[0] and not count:
                fail(number, f"`### {name}` kosong; tulis H3 hanya bila ada soalnya")
        forms.clear()

    for number, line in enumerate(blank_code(body).split("\n"), 1):
        heading = re.match(r"(#{2,4})\s+\S", line)
        if heading:
            level, title = len(heading.group(1)), raw[number - 1].lstrip("#").strip()
            question = None
            if level == 2:
                close_material()
                practice = re.fullmatch(r"Latihan\s+(.+)", title)
                material, form = practice.group(1) if practice else None, None
                if practice:
                    materials.append((number, material))
                elif materials:
                    fail(number, f"H2 {title!r} harus berada sebelum `## Latihan <Materi>` yang pertama")
            elif level == 3 and material:
                form = title
                if title not in QUESTION_FORMS:
                    fail(number, f"H3 {title!r} di bawah `## Latihan` harus salah satu dari {', '.join(QUESTION_FORMS)}")
                elif title in forms or any(QUESTION_FORMS.index(title) < QUESTION_FORMS.index(other) for other in forms):
                    fail(number, f"H3 {title!r} ganda atau salah urutan; urutannya {', '.join(QUESTION_FORMS)}")
                if title in QUESTION_FORMS:
                    forms.setdefault(title, [number, 0])
            elif level == 3 and title in QUESTION_FORMS:
                fail(number, f"H3 {title!r} hanya di bawah `## Latihan <Materi>`; bagian ujian tidak memuat soal")
            elif level == 4 and material and form != QUESTION_FORMS[0]:
                if form is None:
                    fail(number, "soal harus berada di bawah `### Pilihan ganda` atau `### Esai`")
                elif form in forms:
                    forms[form][1] += 1
                question = {"line": number, "title": title, "material": material, "first": None, "answer": False}
                questions.append(question)
            continue
        if question is None:
            if CLOSED_ANSWER.match(line) or line.startswith("Ujian:"):
                fail(number, "soal dan jawaban hanya di bawah H4 pada `### Pilihan ganda` atau `### Esai`")
            continue
        if line.strip() and question["first"] is None:
            following = raw[number] if number < len(raw) else ""
            question["first"] = raw[number - 1].strip() + (" " + following.strip() if following.strip() else "")
        question["answer"] = question["answer"] or bool(CLOSED_ANSWER.match(line))
    close_material()

    names = [name for _, name in materials]
    if titles and [name.casefold() for name in names] != [title.casefold() for title in titles]:
        errors.append(f"question-map.md: H2 `Latihan <Materi>` {names} harus sama dengan judul Materi dan urutannya {titles}")
    seen = {}
    for item in questions:
        number, slug = item["line"], heading_slug(item["title"])
        if slug in seen:
            fail(number, f"judul soal {item['title']!r} tidak unik; sama dengan baris {seen[slug]}")
        seen.setdefault(slug, number)
        if not item["answer"]:
            fail(number, f"soal {item['title']!r} belum punya jawaban lipat `> [!example]- Jawaban`")
        exam = EXAM_LINE.fullmatch(item["first"] or "")
        if not exam:
            fail(number, "paragraf pertama soal harus berupa baris `Ujian: <jenis> <tahun>[; Materi lain: <nama>, ...]` yang berdiri sendiri")
            continue
        if exam.group(1) == "Latihan" and exam.group(2):
            fail(number, "`Ujian: Latihan` tidak memiliki tahun")
        others = [name.strip() for name in exam.group(3).split(",")] if exam.group(3) else []
        for name in others:
            if name not in names:
                fail(number, f"Materi lain {name!r} tidak sama dengan judul `## Latihan <Materi>` mana pun")
        if item["material"] in others or len(set(others)) != len(others):
            fail(number, "Materi lain memuat Materi soal itu sendiri atau nama ganda")


def check_question_map(root, errors):
    """question-map.md carries one practice H2 per material, after the exam mapping."""
    path = root / "question-map.md"
    try:
        materials = json.loads((root / "folder.json").read_text())["order"]["materials"]
        front, body = split_frontmatter(path.read_text())
    except (OSError, ValueError, KeyError, TypeError):
        return
    if not isinstance(materials, list):
        return
    materials = [item for item in materials if item not in SUPPORT]
    formats = [match.group(1) for match in (re.fullmatch(r"format:\s*[\"']?(.*?)[\"']?\s*", line) for line in front) if match]
    if formats == ["soal"]:
        titles = material_titles(root)
        check_question_format(body, [titles[stem] for stem in materials if stem in titles], errors)
        return
    if formats:
        errors.append(f"question-map.md: format {formats[0]!r} tidak dikenal; pilih `soal` (references/question-map.md)")
    if not materials:
        return
    practice = [h for h in re.findall(r"^##\s+(.+)$", blank_code(body), flags=re.M) if re.match(r"(?:Latihan|Soal)\b", h)]
    if len(practice) != len(materials):
        errors.append(f"question-map.md: jumlah H2 `Latihan ...` ({len(practice)}) harus sama dengan jumlah materi ({len(materials)}), urutan sama dengan order.materials")


def check_laboratory(root, errors):
    """Table links and H2 headings of laboratory.md must follow order.demos."""
    path = root / "laboratory.md"
    try:
        demos = json.loads((root / "folder.json").read_text())["order"]["demos"]
        _, body = split_frontmatter(path.read_text())
    except (OSError, ValueError, KeyError, TypeError):
        return
    if not isinstance(demos, list):
        return
    body = blank_code(body)
    linked = [Path(target).stem for line in body.split("\n") if line.lstrip().startswith("|")
              for target in re.findall(r"\]\(([^)\s]+\.js)\)", line)]
    if linked != demos:
        errors.append(f"laboratory.md: urutan tautan demo di tabel {linked} harus sama dengan order.demos {demos}")
    headings = re.findall(r"^##\s+(.*)$", body, flags=re.M)
    if len(headings) != len(demos):
        errors.append(f"laboratory.md: jumlah H2 ({len(headings)}) harus sama dengan jumlah demo ({len(demos)})")
    for heading in headings:
        if not re.fullmatch(r"\S.* - \S.*", heading):
            errors.append(f"laboratory.md: judul demo {heading!r} harus berformat `<Nama Materi> - <Nama Demo>`")


def material_titles(root):
    titles = {}
    for path in sorted((root / "materials").glob("*.md")):
        front, _ = split_frontmatter(path.read_text())
        title = next((re.match(r"title:\s*[\"']?(.*?)[\"']?\s*$", line).group(1) for line in front if line.startswith("title:")), "")
        titles[path.stem] = title or path.stem
    return titles


def check_knowledge_graph(root, errors):
    """guide.md shows diagrams/knowledge-graph.svg, and its <desc> names every Material, so a new note forces an update."""
    guide = root / "guide.md"
    if not guide.is_file():
        return
    _, body = split_frontmatter(guide.read_text())
    section = re.search(r"^## Knowledge graph\s*$(.*?)(?=^## |\Z)", blank_code(body), flags=re.M | re.S)
    if not section or f"]({KNOWLEDGE_GRAPH})" not in section.group(1):
        errors.append(f"guide.md: bagian `## Knowledge graph` wajib dan memuat `![...]({KNOWLEDGE_GRAPH})`")
    graph = root / KNOWLEDGE_GRAPH
    if not graph.is_file():
        errors.append(f"{KNOWLEDGE_GRAPH}: tidak ada; knowledge graph tidak boleh kosong")
        return
    desc = re.search(r"<desc\b[^>]*>(.*?)</desc>", graph.read_text(), flags=re.S)
    text = re.sub(r"\s+", " ", (desc.group(1) if desc else "")).casefold()
    # Longest title first, so "Regresi" is not found inside "Regresi Linear". build_graph.py writes "&" as "dan".
    for stem, title in sorted(material_titles(root).items(), key=lambda item: (-len(item[1]), item[0])):
        wanted = title.replace("&", "dan").casefold()
        if wanted in text:
            text = text.replace(wanted, "|")
        else:
            errors.append(f"{KNOWLEDGE_GRAPH}: <desc> belum menyebut Materi {title!r} ({stem}); perbarui graph setiap ada catatan baru")


def check_layout(root, errors):
    """Only contract files live in a notes folder; everything else leaks into Horus or is clutter."""
    for entry in sorted(root.iterdir()):
        if entry.name not in ALLOWED_TOP:
            errors.append(f"{entry.name}: di luar kontrak folder catatan; pindahkan ke <mata-kuliah>/project/ atau hapus")
    diagrams = root / "diagrams"
    if diagrams.is_dir():
        for entry in sorted(diagrams.iterdir()):
            if entry.is_dir() or entry.suffix.lower() not in IMAGE_SUFFIXES:
                errors.append(f"diagrams/{entry.name}: hanya berkas gambar ({', '.join(sorted(IMAGE_SUFFIXES))})")
    sources = root / "sources"
    if sources.is_dir():
        for entry in sorted(sources.rglob("*.md")):
            errors.append(f"{entry.relative_to(root).as_posix()}: Markdown di sources/ ikut terbit sebagai catatan; simpan sebagai PDF atau pindahkan")


def inspect(folder, knowledge_dir=None):
    root = Path(folder).absolute()  # "." needs its own name and parent; a symlinked folder keeps them
    errors, unverified = [], []
    if not root.is_dir():
        return {"profile": "horus-bundled-folder", "errors": [f"{root}: bukan direktori"], "unverified": []}
    for path in sorted([root / "folder.json", *root.glob("**/*.md"), *root.glob("diagrams/*.svg")]):
        try:
            path.read_text(encoding="utf-8")
        except UnicodeDecodeError as error:
            errors.append(f"{path.relative_to(root).as_posix()}: tidak terbaca sebagai UTF-8 ({error})")
        except OSError:
            pass  # a missing file is reported by its own check
    if errors:
        return {"profile": "horus-bundled-folder", "errors": errors, "unverified": []}
    if root.name.startswith("_"):
        errors.append("nama folder tidak boleh berawalan `_` (tidak dibundel)")
    if knowledge_dir is not None:
        base = Path(knowledge_dir).resolve()
        if not root.resolve().is_relative_to(base):
            errors.append(f"folder harus berada di dalam knowledge_dir ({base})")
    check_layout(root, errors)
    for name in SUPPORT:
        if not (root / f"{name}.md").is_file():
            errors.append(f"{name}.md: berkas pendukung tidak ada")
    for name in ("materials", "diagrams"):  # demos/ is optional: git does not keep an empty directory
        if not (root / name).is_dir():
            errors.append(f"{name}/: direktori tidak ada")
    files = {"materials": list_units(root / "materials", ".md", errors, "materials"),
             "demos": list_units(root / "demos", ".js", errors, "demos")}
    check_manifest(root, files, errors)
    for name in SUPPORT:
        if (root / f"{name}.md").is_file():
            check_markdown(root / f"{name}.md", f"{name}.md", errors, name if name in ("question-map", "laboratory") else "page")
    for stem in files["materials"]:
        check_markdown(root / "materials" / f"{stem}.md", f"materials/{stem}.md", errors, "material")
    check_laboratory(root, errors)
    check_question_map(root, errors)
    check_answer_format(root, errors)
    check_diagrams(root, errors)
    check_knowledge_graph(root, errors)
    sources_links(root, errors)
    unverified.append("pemeriksa ini hanya mekanis: mutu isi, fidelitas sumber, rendering browser, dan keamanan demo tidak diperiksa")
    return {"profile": "horus-bundled-folder", "errors": errors, "unverified": unverified}


def notes_folders(base):
    """Every notes folder under base: a directory with folder.json and guide.md or materials/, outside `_`/`.` directories."""
    base = Path(base)
    for manifest in sorted(base.rglob("folder.json")):
        folder = manifest.parent
        parts = folder.relative_to(base).parts
        if ((folder / "guide.md").is_file() or (folder / "materials").is_dir()) and not any(p.startswith(("_", ".")) or p == "project" for p in parts):
            yield folder


def main():
    parser = argparse.ArgumentParser(description="Read-only checks for a Horus bundled knowledge folder.")
    parser.add_argument("folder", type=Path, nargs="?")
    parser.add_argument("--all", type=Path, metavar="ROOT", help="check every notes folder under ROOT (CI mode, no config needed)")
    parser.add_argument("--config", type=Path, default=DEFAULT_CONFIG, help="default: config.local.json in the skill root")
    args = parser.parse_args()
    if args.all:
        failed, folders = 0, list(notes_folders(args.all))
        if not folders:
            print(f"BERHENTI: tidak ada folder catatan di {args.all}", file=sys.stderr)
            return 2
        for folder in folders:
            errors = inspect(folder)["errors"]
            print(f"{'FAIL' if errors else 'ok  '} {folder.relative_to(args.all)}")
            for error in errors:
                print(f"     {error}")
            failed += bool(errors)
        return 1 if failed else 0
    if args.folder is None:
        parser.error("folder or --all is required")
    try:
        config = load_config(args.config)
    except ConfigError as error:
        print(f"BERHENTI: {error}", file=sys.stderr)
        return 2
    result = inspect(args.folder, config["knowledge_dir"])
    print(json.dumps(result, ensure_ascii=False, indent=2))
    return 1 if result["errors"] else 0


if __name__ == "__main__":
    raise SystemExit(main())
