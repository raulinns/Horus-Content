#!/usr/bin/env python3
"""Generate Horus diagram SVGs with math typesetting (math font, italic variables,
real sub/superscripts, overbars). Output rules: no ampersand, no comments, no
external refs. Usage: make_horus_svgs.py <outdir> <graph_distribusi.json> <graph_estimasi.json>"""
import sys, json, re, html
from pathlib import Path

MATHFONT = "'STIX Two Math','Cambria Math','Latin Modern Math','XITS Math','Noto Sans Math','DejaVu Serif',serif"
STYLE = f"""<style>
.card{{fill:#ffffff;stroke:#cbd5e1;stroke-width:1.5}}
.box{{fill:#f8fafc;stroke:#94a3b8;stroke-width:1.5}}
.key{{fill:#eff6ff;stroke:#1d4ed8;stroke-width:2}}
.tab{{fill:#ecfdf5;stroke:#047857;stroke-width:2}}
.t{{font-family:Inter,system-ui,sans-serif;font-size:14px;fill:#172033}}
.tb{{font-family:Inter,system-ui,sans-serif;font-size:14px;font-weight:700;fill:#172033}}
.mu{{font-family:Inter,system-ui,sans-serif;font-size:12px;fill:#475569}}
.h{{font-family:Inter,system-ui,sans-serif;font-size:13px;font-weight:700;fill:#475569;letter-spacing:.04em}}
.m{{font-family:{MATHFONT};font-size:16px;fill:#172033}}
.mi{{font-style:italic}}
.edge{{stroke:#64748b;stroke-width:1.5;fill:none;marker-end:url(#arr)}}
.dash{{stroke:#64748b;stroke-width:1.5;fill:none;stroke-dasharray:6 4;marker-end:url(#arr)}}
.ah{{fill:#64748b}}
</style>"""

GREEK = {"mu": "μ", "sigma": "σ", "alpha": "α", "chi": "χ", "gamma": "γ", "theta": "θ", "beta": "β", "lambda": "λ", "nu": "ν"}
SYM = {"le": "≤", "ge": "≥", "ne": "≠", "pm": "±", "cdot": "·", "div": "÷", "times": "×", "approx": "≈", "infty": "∞", "to": "→"}
DEC = {"bar": "overline", "hat": "̂"}


def esc(s):
    return html.escape(s, quote=False)


def tex(s):
    """TeX-lite -> list of tspans. Supports \\greek, \\bar{X}, \\hat{p}, \\sqrt, _x, ^x, _{..}, ^{..}."""
    out = []
    i = 0
    def emit(txt, italic=False, deco=None, shift=0, size=None):
        a = ""
        if italic: a += ' class="mi"'
        if deco: a += f' text-decoration="{deco}"'
        if size: a += f' font-size="{size}"'
        out.append((txt, a, shift))
    def parse(seg, shift=0, size=None):
        j = 0
        while j < len(seg):
            c = seg[j]
            if c in "{}":
                j += 1
            elif c == "\\" and seg[j+1:j+2] == ",":
                emit(" ", False, None, shift, size); j += 2
            elif c == "\\":
                m = re.match(r"\\([a-zA-Z]+)", seg[j:])
                name = m.group(1); j += len(m.group(0))
                if name in GREEK: emit(GREEK[name], True, None, shift, size)
                elif name in SYM: emit(SYM[name], False, None, shift, size)
                elif name == "sqrt": emit("√", False, None, shift, size)
                elif name in ("bar", "hat"):
                    k = j
                    if seg[k] == "{":
                        e = seg.index("}", k); arg = seg[k+1:e]; j = e + 1
                    else:
                        arg = seg[k]; j = k + 1
                    if name == "bar": emit(arg + "\u0304", True, None, shift, size)
                    else: emit(arg + "̂", True, None, shift, size)
                else: raise ValueError(name)
            elif c in "_^":
                j += 1
                if seg[j] == "{":
                    e = seg.index("}", j); arg = seg[j+1:e]; j = e + 1
                else:
                    arg = seg[j]; j += 1
                parse(arg, shift + (4 if c == "_" else -6), "70%")
            elif c.isalpha():
                emit(c, True, None, shift, size); j += 1
            else:
                emit(c, False, None, shift, size); j += 1
    parse(s)
    # build tspans, restoring baseline between shifted runs
    res, cur = [], 0
    for txt, a, sh in out:
        dy = sh - cur; cur = sh
        d = f' dy="{dy}"' if dy else ""
        res.append(f"<tspan{a}{d}>{esc(txt)}</tspan>")
    if cur: res.append(f'<tspan dy="{-cur}"></tspan>')
    return "".join(res)


def rich(s):
    """Plain text with $...$ math islands -> tspans (math runs use math font)."""
    parts = re.split(r"(\$[^$]+\$)", s)
    r = []
    for p in parts:
        if p.startswith("$"):
            r.append(f'<tspan class="m">{tex(p[1:-1])}</tspan>')
        elif p:
            r.append(f"<tspan>{esc(p)}</tspan>")
    return "".join(r)


def text(x, y, s, cls="t", anchor="start", math=False):
    body = f'<tspan class="m">{tex(s)}</tspan>' if math else rich(s)
    return f'<text x="{x}" y="{y}" class="{cls}" text-anchor="{anchor}" xml:space="preserve">{body}</text>'


def box(x, y, w, h, lines, cls="box", sem=""):
    out = [f'<g class="node {sem}"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="8" class="{cls}"/>']
    ty = y + (h - 20 * (len(lines) - 1)) / 2 + 5
    for kind, s in lines:
        if kind == "math": out.append(text(x + 12, ty, s if "$" in s else f"${s}$", "t"))
        else: out.append(text(x + 12, ty, s, kind))
        ty += 20
    out.append("</g>")
    return "".join(out)


def edge(x1, y1, x2, y2, dash=False):
    return f'<path class="{"dash" if dash else "edge"}" d="M{x1} {y1} L{x2} {y2}"/>'


def svg(w, h, title, desc, body):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" role="img" aria-labelledby="t d">'
            f'<title id="t">{esc(title)}</title><desc id="d">{esc(desc)}</desc>{STYLE}'
            '<defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="ah" d="M0 0 L10 5 L0 10 z"/></marker></defs>'
            f'<rect class="card" x="1" y="1" width="{w-2}" height="{h-2}" rx="10"/>' + "".join(body) + "</svg>")


def d_statistik():
    rows = [
        ("$\\bar X$ (satu rataan)", "$\\sigma$ diketahui; normal atau $n\\ge 30$", "Z=(\\bar X-\\mu)/(\\sigma/\\sqrt{n})", "—", "Tabel A.3", "luas KIRI $P(Z\\le z)$"),
        ("$\\bar X_1-\\bar X_2$", "$\\sigma_1,\\sigma_2$ diketahui; sampel bebas", "Z=((\\bar X_1-\\bar X_2)-(\\mu_1-\\mu_2))/\\sqrt{(\\sigma_1^2/n_1+\\sigma_2^2/n_2)}", "—", "Tabel A.3", "luas KIRI $P(Z\\le z)$"),
        ("$\\bar X$ (satu rataan)", "$\\sigma$ tidak diketahui; populasi normal", "T=(\\bar X-\\mu)/(S/\\sqrt{n})", "$v=n-1$", "Tabel A.4", "luas KANAN $\\alpha$"),
        ("$S^2$", "populasi normal", "\\chi^2=(n-1)S^2/\\sigma^2", "$v=n-1$", "Tabel A.5", "luas KANAN $\\alpha$"),
        ("$S_1^2/S_2^2$", "dua sampel bebas; populasi normal", "F=(S_1^2/\\sigma_1^2)/(S_2^2/\\sigma_2^2)", "$(n_1-1,\\,n_2-1)$", "Tabel A.6", "KANAN; $\\alpha$ 0.05 dan 0.01; kolom $v_1$, baris $v_2$"),
    ]
    W = 1180; top = 60; rh = 86; H = top + rh * len(rows) + 30
    b = [text(20, 34, "STATISTIK DAN SYARAT", "h"), text(400, 34, "STATISTIK BAKU", "h"), text(860, 34, "TABEL", "h")]
    for i, r in enumerate(rows):
        y = top + i * rh
        b.append(box(20, y, 340, 66, [("tb", r[0]), ("mu", r[1])], "box", "statistik"))
        b.append(box(400, y, 420, 66, [("math", r[2]), ("mu", "derajat bebas: " + r[3])], "key", "pivot"))
        b.append(box(860, y, 300, 66, [("tb", r[4]), ("mu", r[5])], "tab", "tabel"))
        b.append(edge(360, y + 33, 398, y + 33)); b.append(edge(820, y + 33, 858, y + 33))
    desc = ("Lima baris. Rataan dengan sigma diketahui dan selisih dua rataan dengan sigma diketahui menuju statistik Z dan Tabel A.3 yang memberi luas kiri. "
            "Rataan dengan sigma tidak diketahui dari populasi normal menuju statistik T dengan v sama dengan n kurang 1 dan Tabel A.4. "
            "Variansi sampel menuju khi-kuadrat dengan v sama dengan n kurang 1 dan Tabel A.5. "
            "Rasio dua variansi sampel menuju F dengan derajat bebas n1 kurang 1 dan n2 kurang 1, dan Tabel A.6 yang hanya memuat alpha 0.05 dan 0.01, kolom v1 dan baris v2. "
            "Tabel A.4 sampai A.6 memberi nilai kritis dengan luas alpha di kanan.")
    return svg(W, H, "Peta statistik, distribusi, dan tabel Walpole", desc, b)


def d_selang():
    rows = [
        ("$\\mu$", "$\\sigma$ diketahui (normal atau $n\\ge 30$)", "\\bar x\\pm z_{\\alpha/2}\\cdot\\sigma/\\sqrt{n}", "A.3"),
        ("$\\mu$", "$\\sigma$ tak diketahui, populasi normal", "$\\bar x\\pm t_{\\alpha/2}\\cdot s/\\sqrt{n}$, $v=n-1$", "A.4"),
        ("$\\mu$", "$\\sigma$ tak diketahui, $n\\ge 30$ (hampiran)", "\\bar x\\pm z_{\\alpha/2}\\cdot s/\\sqrt{n}", "A.3"),
        ("$x_0$ (pengamatan baru)", "populasi normal", "$\\bar x\\pm z\\,\\sigma\\sqrt{(1+1/n)}$ atau $t\\,s\\sqrt{(1+1/n)}$", "A.3 / A.4"),
        ("proporsi $1-\\alpha$ populasi", "normal; $\\mu,\\sigma$ tak diketahui", "$\\bar x\\pm k\\,s$; $k$ dari $n,\\gamma,1-\\alpha$, sisi", "A.7"),
        ("$\\mu_1-\\mu_2$", "$\\sigma_1,\\sigma_2$ diketahui (atau $n$ besar)", "(\\bar x_1-\\bar x_2)\\pm z_{\\alpha/2}\\sqrt{(\\sigma_1^2/n_1+\\sigma_2^2/n_2)}", "A.3"),
        ("$\\mu_1-\\mu_2$", "tak diketahui, $\\sigma_1=\\sigma_2$, normal", "pooled $s_p$, $v=n_1+n_2-2$", "A.4"),
        ("$\\mu_1-\\mu_2$", "tak diketahui, $\\sigma_1\\ne\\sigma_2$, normal", "Satterthwaite, $v$ dibulatkan ke bawah", "A.4"),
        ("$\\mu_D$", "berpasangan", "$\\bar d\\pm t_{\\alpha/2}\\cdot s_d/\\sqrt{n}$, $v=n-1$", "A.4"),
        ("$p$", "$n\\hat p,\\,n\\hat q\\ge 5$", "\\hat p\\pm z_{\\alpha/2}\\sqrt{(\\hat p\\hat q/n)}", "A.3"),
        ("$p_1-p_2$", "sampel bebas, semua $\\ge 5$", "(\\hat p_1-\\hat p_2)\\pm z_{\\alpha/2}\\sqrt{(\\hat p_1\\hat q_1/n_1+\\hat p_2\\hat q_2/n_2)}", "A.3"),
        ("$\\sigma^2$", "populasi normal", "(n-1)s^2/\\chi^2_{\\alpha/2}\\le\\sigma^2\\le(n-1)s^2/\\chi^2_{1-\\alpha/2}", "A.5"),
        ("$\\sigma_1^2/\\sigma_2^2$", "dua sampel bebas, normal", "bawah $\\div f_{\\alpha/2}(v_1,v_2)$; atas $\\times f_{\\alpha/2}(v_2,v_1)$", "A.6 (90% / 98%)"),
    ]
    W = 1180; top = 60; rh = 62; H = top + rh * len(rows) + 30
    b = [text(20, 34, "PARAMETER", "h"), text(230, 34, "KONDISI", "h"), text(560, 34, "SELANG 100(1−α)%", "h"), text(1010, 34, "TABEL", "h")]
    for i, r in enumerate(rows):
        y = top + i * rh
        b.append(box(20, y, 180, 46, [("tb", r[0])], "key", "parameter"))
        b.append(box(230, y, 300, 46, [("t", r[1])], "box", "kondisi"))
        b.append(box(560, y, 420, 46, [("math", r[2])], "box", "rumus"))
        b.append(box(1010, y, 150, 46, [("tb", r[3])], "tab", "tabel"))
        for x1, x2 in ((200, 228), (530, 558), (980, 1008)): b.append(edge(x1, y + 23, x2, y + 23))
    desc = ("Tiga belas baris parameter, kondisi, rumus, dan tabel. Rataan: sigma diketahui memakai z dan Tabel A.3; sigma tidak diketahui dari populasi normal memakai t dengan v sama dengan n kurang 1 dan Tabel A.4; sampel besar memakai z dengan s. "
            "Pengamatan baru memakai interval prediksi dengan faktor akar 1 tambah 1 per n. Proporsi populasi memakai limit toleransi x-bar plus minus k kali s dengan k dari Tabel A.7. "
            "Selisih dua rataan: sigma diketahui memakai z; variansi sama memakai pooled t; variansi tidak sama memakai Satterthwaite dibulatkan ke bawah; berpasangan memakai t. "
            "Proporsi dan selisih proporsi memakai z dan Tabel A.3. Variansi memakai khi-kuadrat Tabel A.5. Rasio variansi memakai F Tabel A.6, hanya selang 90 atau 98 persen.")
    return svg(W, H, "Peta pemilihan rumus selang dan tabel", desc, b)


TITLES = {  # short math-friendly node labels (two lines max, '|' = line break)
    "populasi-sampel-statistik": "Populasi, sampel,|statistik",
    "statistik-deskriptif-sampel": "Statistik lokasi|dan sebaran",
    "distribusi-sampling": "Distribusi sampling",
    "tabel-normal-baku": "Tabel A.3|(normal baku)",
    "distribusi-rataan-sampel": "Distribusi rataan|sampel $\\bar X$",
    "teorema-limit-pusat": "Teorema Limit Pusat",
    "selisih-dua-rataan-sampel": "Selisih dua rataan|$\\bar X_1-\\bar X_2$",
    "distribusi-khi-kuadrat": "Khi-kuadrat|(Tabel A.5)",
    "distribusi-t": "Distribusi $t$|(Tabel A.4)",
    "distribusi-f": "Distribusi $F$|(Tabel A.6)",
    "peta-pemilihan-tabel": "Peta pemilihan|statistik dan tabel",
    "penaksiran-titik-interval": "Taksiran titik|dan interval",
    "sifat-penaksir": "Penaksir tak bias|dan efisien",
    "selang-kepercayaan": "Selang kepercayaan|dan tafsirannya",
    "rataan-sigma-diketahui": "Rataan,|$\\sigma$ diketahui",
    "rataan-sigma-tidak-diketahui": "Rataan,|$\\sigma$ tidak diketahui",
    "interval-prediksi": "Interval prediksi",
    "limit-toleransi": "Limit toleransi|(Tabel A.7)",
    "selisih-rataan": "Selisih dua rataan|$\\mu_1-\\mu_2$",
    "observasi-berpasangan": "Observasi|berpasangan",
    "proporsi-tunggal": "Proporsi $p$",
    "selisih-proporsi": "Selisih proporsi|$p_1-p_2$",
    "variansi-tunggal": "Variansi $\\sigma^2$|(Tabel A.5)",
    "rasio-variansi": "Rasio variansi|(Tabel A.6)",
    "peta-pemilihan-selang": "Peta pemilihan|rumus dan tabel",
}


def layers(g):
    pre = {c["id"]: list(c.get("prerequisites") or []) for c in g["concepts"]}
    depth = {}
    def d(k):
        if k not in depth: depth[k] = 0 if not pre[k] else 1 + max(d(p) for p in pre[k])
        return depth[k]
    for k in pre: d(k)
    rows = {}
    for c in g["concepts"]: rows.setdefault(depth[c["id"]], []).append(c["id"])
    for _ in range(4):
        xs = {k: i for r in rows for i, k in enumerate(rows[r])}
        for r in sorted(rows)[1:]:
            rows[r].sort(key=lambda k: sum(xs[p] for p in pre[k]) / len(pre[k]))
            for i, k in enumerate(rows[r]): xs[k] = i
    return pre, rows


def panel(g, x0, w, ytop, heading):
    pre, rows = layers(g)
    bw, bh, vgap = 160, 48, 34
    pos = {}
    b = [text(x0 + w / 2, ytop, heading, "h", "middle")]
    for r in sorted(rows):
        ids = rows[r]; n = len(ids)
        slot = w / n
        for i, k in enumerate(ids):
            cx = x0 + slot * (i + 0.5)
            pos[k] = (cx, ytop + 20 + r * (bh + vgap))
    edges = []
    for k, ps in pre.items():
        for p in ps:
            (px, py), (kx, ky) = pos[p], pos[k]
            my = (py + bh + ky) / 2
            edges.append(f'<path class="edge" d="M{round(px)} {round(py+bh)} C{round(px)} {round(my)} {round(kx)} {round(my)} {round(kx)} {round(ky-1)}"/>')
    nodes = []
    for k, (cx, y) in pos.items():
        lines = TITLES[k].split("|")
        nodes.append(f'<g class="node concept"><rect x="{round(cx-bw/2)}" y="{y}" width="{bw}" height="{bh}" rx="8" class="box"/>'
                     + "".join(text(round(cx), y + 20 + 16 * j - (8 if len(lines) == 1 else 0) + (8 if len(lines) == 1 else 0), ln, "t", "middle") for j, ln in enumerate(lines))
                     + "</g>")
    height = ytop + 20 + (max(rows) + 1) * (bh + vgap)
    return b + edges + nodes, height, pos, bh


def d_graph(g1, g2):
    W = 1180
    b1, h1, pos1, bh = panel(g1, 20, 540, 40, "DISTRIBUSI SAMPEL")
    b2, h2, pos2, _ = panel(g2, 620, 540, 40, "ESTIMASI PARAMETER POPULASI")
    last = pos1["peta-pemilihan-tabel"]; first = pos2["penaksiran-titik-interval"]
    link = f'<path class="dash" d="M{round(last[0]+80)} {last[1]+24} L590 {last[1]+24} L590 {first[1]+24} L{round(first[0]-80)} {first[1]+24}"/>'
    H = max(h1, h2) + 10
    desc = ("Graf prasyarat konsep dalam dua kelompok. Distribusi sampel: populasi, sampel, dan statistik mendahului statistik lokasi dan sebaran, lalu distribusi sampling, Tabel A.3, distribusi rataan sampel, "
            "Teorema Limit Pusat, selisih dua rataan, khi-kuadrat, t, F, dan peta pemilihan tabel. Estimasi parameter populasi: taksiran titik dan interval mendahului sifat penaksir dan selang kepercayaan, "
            "lalu rataan dengan sigma diketahui dan tidak diketahui, interval prediksi, limit toleransi, selisih rataan, observasi berpasangan, proporsi, selisih proporsi, variansi, rasio variansi, dan peta pemilihan rumus. "
            "Garis putus-putus menunjukkan bahwa estimasi memakai distribusi sampel.")
    return svg(W, H, "Knowledge graph IF2120", desc, b1 + b2 + [link])


if __name__ == "__main__":
    out = Path(sys.argv[1])
    g1 = json.load(open(sys.argv[2])); g2 = json.load(open(sys.argv[3]))
    (out / "peta-statistik-tabel.svg").write_text(d_statistik(), encoding="utf-8")
    (out / "peta-pemilihan-selang.svg").write_text(d_selang(), encoding="utf-8")
    (out / "knowledge-graph.svg").write_text(d_graph(g1, g2), encoding="utf-8")
