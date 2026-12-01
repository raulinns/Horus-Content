"""Generate the two package SVG diagrams (editable source)."""
import sys, html
STYLE = """<style>
.bg{fill:transparent}
.box{fill:var(--note-surface,#ffffff);stroke:var(--note-border,#cbd5e1);stroke-width:1.5}
.box-key{fill:var(--note-surface,#ffffff);stroke:var(--note-primary,#006fc9);stroke-width:2}
.box-tab{fill:var(--note-surface,#ffffff);stroke:var(--note-secondary,#123a78);stroke-width:2}
.t{font-family:Inter,system-ui,sans-serif;font-size:14px;fill:var(--note-text,#172033)}
.tb{font-family:Inter,system-ui,sans-serif;font-size:14px;font-weight:700;fill:var(--note-text,#172033)}
.m{font-family:'JetBrains Mono',ui-monospace,monospace;font-size:13px;fill:var(--note-text,#172033)}
.mu{font-family:Inter,system-ui,sans-serif;font-size:12px;fill:var(--note-muted,#5f6b7a)}
.h{font-family:Inter,system-ui,sans-serif;font-size:13px;font-weight:700;fill:var(--note-muted,#5f6b7a);letter-spacing:.04em}
.edge{stroke:var(--note-muted,#5f6b7a);stroke-width:1.5;fill:none;marker-end:url(#arr)}
.ah{fill:var(--note-muted,#5f6b7a)}
</style>"""
def esc(s): return html.escape(s, quote=False)
def text(x,y,s,cls="t",anchor="start"):
    return f'<text x="{x}" y="{y}" class="{cls}" text-anchor="{anchor}">{esc(s)}</text>'
def box(x,y,w,h,lines,cls="box",sem=""):
    out=[f'<g class="node {sem}"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="8" class="{cls}"/>']
    ty=y+(h-19*(len(lines)-1))/2+5
    for c,s in lines:
        out.append(text(x+12,ty,s,c)); ty+=19
    out.append('</g>'); return "".join(out)
def edge(x1,y1,x2,y2): return f'<path class="edge" d="M{x1} {y1} L{x2} {y2}"/>'
def svg(w,h,title,desc,body):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" role="img" aria-labelledby="t d">'
            f'<title id="t">{esc(title)}</title><desc id="d">{esc(desc)}</desc>{STYLE}'
            '<defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="ah" d="M0 0 L10 5 L0 10 z"/></marker></defs>'
            f'<rect class="bg" width="{w}" height="{h}"/>'+"".join(body)+'</svg>')

def d1():
    rows=[
      ("X̄ (satu rataan)","σ diketahui; normal atau n ≥ 30","Z = (X̄−μ)/(σ/√n)","—","Tabel A.3","luas KIRI P(Z<z)"),
      ("X̄₁ − X̄₂","σ₁, σ₂ diketahui; sampel bebas","Z = (X̄₁−X̄₂−(μ₁−μ₂))/√(σ₁²/n₁+σ₂²/n₂)","—","Tabel A.3","luas KIRI P(Z<z)"),
      ("X̄ (satu rataan)","σ tidak diketahui; populasi normal","T = (X̄−μ)/(S/√n)","v = n−1","Tabel A.4","luas KANAN α"),
      ("S²","populasi normal","χ² = (n−1)S²/σ²","v = n−1","Tabel A.5","luas KANAN α"),
      ("S₁²/S₂²","dua sampel bebas; normal","F = (S₁²/σ₁²)/(S₂²/σ₂²)","(n₁−1, n₂−1)","Tabel A.6","KANAN; α 0.05/0.01; kolom v₁, baris v₂"),
    ]
    W=1180; top=60; rh=86; H=top+rh*len(rows)+30
    b=[text(20,34,"STATISTIK DAN SYARAT","h"),text(400,34,"STATISTIK BAKU","h"),text(860,34,"TABEL","h")]
    for i,r in enumerate(rows):
        y=top+i*rh
        b.append(box(20,y,340,66,[("tb",r[0]),("mu",r[1])],"box","statistik"))
        b.append(box(400,y,420,66,[("m",r[2]),("mu","derajat bebas: "+r[3])],"box-key","pivot"))
        b.append(box(860,y,300,66,[("tb",r[4]),("mu",r[5])],"box-tab","tabel"))
        b.append(edge(360,y+33,398,y+33)); b.append(edge(820,y+33,858,y+33))
    return svg(W,H,"Peta statistik, distribusi, dan tabel Walpole",
      "Lima baris. Rataan dengan sigma diketahui dan selisih dua rataan dengan sigma diketahui menuju statistik Z dan Tabel A.3 yang memberi luas kiri. Rataan dengan sigma tidak diketahui dari populasi normal menuju statistik T dengan v = n-1 dan Tabel A.4. Variansi sampel menuju khi-kuadrat dengan v = n-1 dan Tabel A.5. Rasio dua variansi sampel menuju F dengan derajat bebas (n1-1, n2-1) dan Tabel A.6 yang hanya memuat alpha 0.05 dan 0.01, kolom v1 dan baris v2. Tabel A.4 sampai A.6 memberi nilai kritis dengan luas alpha di kanan.",b)

def d2():
    rows=[
      ("μ","σ diketahui (normal atau n ≥ 30)","x̄ ± z(α/2)·σ/√n","A.3"),
      ("μ","σ tak diketahui, populasi normal","x̄ ± t(α/2)·s/√n, v=n−1","A.4"),
      ("μ","σ tak diketahui, n ≥ 30 (hampiran)","x̄ ± z(α/2)·s/√n","A.3"),
      ("x₀ (pengamatan baru)","populasi normal","x̄ ± z·σ√(1+1/n) atau t·s√(1+1/n)","A.3 / A.4"),
      ("proporsi 1−α populasi","normal; μ, σ tak diketahui","x̄ ± k·s; k dari n, γ, 1−α, sisi","A.7"),
      ("μ₁ − μ₂","σ₁, σ₂ diketahui (atau n besar)","(x̄₁−x̄₂) ± z(α/2)√(σ₁²/n₁+σ₂²/n₂)","A.3"),
      ("μ₁ − μ₂","tak diketahui, σ₁ = σ₂, normal","pooled s_p, v = n₁+n₂−2","A.4"),
      ("μ₁ − μ₂","tak diketahui, σ₁ ≠ σ₂, normal","Satterthwaite, v dibulatkan ke bawah","A.4"),
      ("μ_D","berpasangan","d̄ ± t(α/2)·s_d/√n, v = n−1","A.4"),
      ("p","np̂, nq̂ ≥ 5","p̂ ± z(α/2)√(p̂q̂/n)","A.3"),
      ("p₁ − p₂","sampel bebas, semua ≥ 5","(p̂₁−p̂₂) ± z(α/2)√(p̂₁q̂₁/n₁+p̂₂q̂₂/n₂)","A.3"),
      ("σ²","populasi normal","(n−1)s²/χ²(α/2) < σ² < (n−1)s²/χ²(1−α/2)","A.5"),
      ("σ₁²/σ₂²","dua sampel bebas, normal","bawah ÷ f(α/2)(v₁,v₂); atas × f(α/2)(v₂,v₁)","A.6 (90%/98%)"),
    ]
    W=1180; top=60; rh=62; H=top+rh*len(rows)+30
    b=[text(20,34,"PARAMETER","h"),text(230,34,"KONDISI","h"),text(560,34,"SELANG 100(1−α)%","h"),text(1010,34,"TABEL","h")]
    for i,r in enumerate(rows):
        y=top+i*rh
        b.append(box(20,y,180,46,[("tb",r[0])],"box-key","parameter"))
        b.append(box(230,y,300,46,[("t",r[1])],"box","kondisi"))
        b.append(box(560,y,420,46,[("m",r[2])],"box","rumus"))
        b.append(box(1010,y,150,46,[("tb",r[3])],"box-tab","tabel"))
        for x1,x2 in ((200,228),(530,558),(980,1008)): b.append(edge(x1,y+23,x2,y+23))
    return svg(W,H,"Peta pemilihan selang dan tabel",
      "Tiga belas baris parameter-kondisi-rumus-tabel. Rataan: sigma diketahui memakai z dan Tabel A.3; sigma tidak diketahui dari populasi normal memakai t dengan v = n-1 dan Tabel A.4; sampel besar memakai z dengan s. Pengamatan baru memakai interval prediksi dengan faktor akar(1+1/n). Proporsi populasi memakai limit toleransi x-bar plus minus ks dengan k dari Tabel A.7. Selisih dua rataan: sigma diketahui memakai z; variansi sama memakai pooled t dengan v = n1+n2-2; variansi tidak sama memakai Satterthwaite dibulatkan ke bawah; berpasangan memakai t dengan v = n-1. Proporsi dan selisih proporsi memakai z dan Tabel A.3. Variansi memakai khi-kuadrat Tabel A.5. Rasio variansi memakai F Tabel A.6, hanya selang 90% atau 98%.",b)

which=sys.argv[1]; print(d1() if which=="d1" else d2())
