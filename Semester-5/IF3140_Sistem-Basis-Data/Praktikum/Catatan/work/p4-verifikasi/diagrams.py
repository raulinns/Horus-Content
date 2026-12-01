import sys
OUT = sys.argv[1]
F = 'font-family="Inter, system-ui, sans-serif"'
MARK = '<defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#59687d"/></marker></defs>'
STY = {"plain": ('#f8fafc', '#bcc7d4', '1.5'), "key": ('#e9f1fc', '#1d5c9b', '2'), "ref": ('#e9f6f0', '#205c4a', '2')}

def head(w, h, title, desc):
    return [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" aria-labelledby="t d">',
            f'<title id="t">{title}</title>', f'<desc id="d">{desc}</desc>', MARK,
            f'<rect x="1" y="1" width="{w-2}" height="{h-2}" rx="12" fill="#ffffff" stroke="#dce2e9"/>']

def node(x, y, w, lines, kind, h=48):
    fill, stroke, sw = STY[kind]
    out = [f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="8" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>']
    cx = x + w / 2
    if len(lines) == 1:
        out.append(f'<text x="{cx}" y="{y+h/2+5}" {F} font-size="14" font-weight="700" text-anchor="middle" fill="#18212f">{lines[0]}</text>')
    else:
        out.append(f'<text x="{cx}" y="{y+20}" {F} font-size="14" font-weight="700" text-anchor="middle" fill="#18212f">{lines[0]}</text>')
        out.append(f'<text x="{cx}" y="{y+37}" {F} font-size="12" text-anchor="middle" fill="#59687d">{lines[1]}</text>')
    return out

def edge(x1, y1, x2, y2):
    return [f'<path d="M{x1} {y1}L{x2} {y2}" fill="none" stroke="#59687d" stroke-width="1.5" marker-end="url(#arr)"/>']

def label(x, y, text, anchor="start"):
    return [f'<text x="{x}" y="{y}" {F} font-size="13" font-weight="700" letter-spacing=".04em" text-anchor="{anchor}" fill="#59687d">{text}</text>']

# 1. grant graph
W, H = 760, 772
nodes = {"DBA": (380, 64), "U1": (230, 152), "U2": (530, 152), "U5": (110, 240), "U3": (380, 240), "U4": (380, 328)}
edges = [("DBA","U1"),("DBA","U2"),("U1","U3"),("U2","U3"),("U3","U4"),("U1","U5")]
desc = ("Panel atas: sebelum pencabutan. DBA memberikan SELECT dengan grant option kepada U1 dan U2. U1 meneruskan kepada U3 dan U5, "
        "U2 juga meneruskan kepada U3, dan U3 meneruskan kepada U4. Semua pengguna memegang SELECT. "
        "Panel bawah: sesudah REVOKE SELECT FROM U1 CASCADE. Sisi DBA ke U1, U1 ke U3, dan U1 ke U5 hilang. "
        "U1 dan U5 tidak lagi memegang SELECT karena tidak ada jalur dari DBA. U3 dan U4 tetap memegang SELECT karena masih ada jalur DBA ke U2 ke U3 ke U4.")
o = head(W, H, "Authorization graph sebelum dan sesudah REVOKE CASCADE", desc)
nw = 128
def panel(dy, removed, title):
    out = label(24, dy + 32, title)
    for a, b in edges:
        if a in removed or b in removed and a == "DBA":
            continue
        if a in removed: continue
        (ax, ay), (bx, by) = nodes[a], nodes[b]
        if b in removed and a == "DBA": continue
        out += edge(ax, ay + dy + 48, bx, by + dy - 2)
    for n, (cx, cy) in nodes.items():
        if n == "DBA":
            out += node(cx - nw/2, cy + dy, nw, ["DBA", "pemilik objek"], "ref")
        elif n in removed:
            out += node(cx - nw/2, cy + dy, nw, [n, "tanpa SELECT"], "plain")
        else:
            out += node(cx - nw/2, cy + dy, nw, [n, "memegang SELECT"], "key")
    return out
o += panel(0, set(), "SEBELUM PENCABUTAN")
o.append(f'<path d="M24 392H736" stroke="#dce2e9" stroke-width="1"/>')
o += panel(388, {"U1", "U5"}, "SESUDAH REVOKE SELECT FROM U1 CASCADE")
o.append('</svg>')
open(f"{OUT}/grant-graph-revoke.svg", "w").write("\n".join(o) + "\n")

# 2. RBAC dvdrental
rows = [
    (["mas_der"], "staff_finance", ["payment, rental, inventory, film", "view_finance_pelanggan, view_finance_store"]),
    (["mike, jon"], "staff_marketing", ["view_marketing_pelanggan"]),
    (["bu_kanzy"], "staff_rental", ["rental", "sequence rental_rental_id_seq"]),
    (["ms_daniel", "berlaku sampai 2027-05-20"], "customer_service", ["rental, film, customer per kolom", "sequence rental_rental_id_seq"]),
    (["ms_lia"], "staff_hr", ["view_hr_staff"]),
    (["pak_kingel"], "manager_jerman", ["film, language", "view_film_jerman, view_bahasa_jerman"]),
]
W, H = 780, 84 + 6 * 64
desc = ("Setiap user login menjadi anggota satu role, dan setiap role menerima privilege pada tabel atau view. "
        "mas_der anggota staff_finance yang membaca payment, rental, inventory, film, view_finance_pelanggan, dan view_finance_store serta menulis payment. "
        "mike dan jon anggota staff_marketing yang membaca view_marketing_pelanggan. "
        "bu_kanzy anggota staff_rental yang membaca dan menulis rental serta mengubah kolom return_date dan last_update. "
        "ms_daniel, yang berlaku sampai 2027-05-20, anggota customer_service yang membaca, menulis, dan mengubah rental, membaca film, serta membaca sebagian kolom customer dan mengubah email. "
        "ms_lia anggota staff_hr yang membaca view_hr_staff. "
        "pak_kingel anggota manager_jerman yang membaca film dan language, menulis melalui view_film_jerman, serta menulis dan menghapus melalui view_bahasa_jerman.")
o = head(W, H, "RBAC pada solusi dvdrental", desc)
o += label(24, 40, "USER LOGIN") + label(234, 40, "ROLE") + label(454, 40, "OBJEK YANG DIBERI PRIVILEGE")
ux, uw, rx, rw, ox, ow = 24, 170, 234, 170, 454, 302
for i, (u, r, objs) in enumerate(rows):
    y = 60 + i * 64
    o += node(ux, y, uw, u, "plain")
    o += edge(ux + uw, y + 24, rx - 2, y + 24)
    o += node(rx, y, rw, [r], "key")
    o += edge(rx + rw, y + 24, ox - 2, y + 24)
    fill, stroke, sw = STY["ref"]
    o.append(f'<rect x="{ox}" y="{y}" width="{ow}" height="48" rx="8" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>')
    if len(objs) == 1:
        o.append(f'<text x="{ox+ow/2}" y="{y+29}" {F} font-size="14" text-anchor="middle" fill="#18212f">{objs[0]}</text>')
    else:
        o.append(f'<text x="{ox+ow/2}" y="{y+20}" {F} font-size="14" text-anchor="middle" fill="#18212f">{objs[0]}</text>')
        o.append(f'<text x="{ox+ow/2}" y="{y+38}" {F} font-size="12" text-anchor="middle" fill="#59687d">{objs[1]}</text>')
o.append('</svg>')
open(f"{OUT}/rbac-dvdrental.svg", "w").write("\n".join(o) + "\n")
