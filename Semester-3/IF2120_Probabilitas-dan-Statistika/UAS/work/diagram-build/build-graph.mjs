// Knowledge graph IF2120 with MathJax path math. Usage: node build-graph.mjs <g1.json> <g2.json> <out.svg>
import fs from "node:fs";
import { texToSvg } from "./tex-to-svg.mjs";

const [,, f1, f2, out] = process.argv;
const g1 = JSON.parse(fs.readFileSync(f1, "utf8")), g2 = JSON.parse(fs.readFileSync(f2, "utf8"));
const INK = "#18212f", SEC = "#59687d";
const L = { // label lines; $...$ is TeX
  "populasi-sampel-statistik": ["Populasi, sampel,", "statistik"],
  "statistik-deskriptif-sampel": ["Statistik lokasi", "dan sebaran"],
  "distribusi-sampling": ["Distribusi sampling"],
  "tabel-normal-baku": ["Tabel A.3", "(normal baku)"],
  "distribusi-rataan-sampel": ["Distribusi rataan sampel", "$\\bar{X}$"],
  "teorema-limit-pusat": ["Teorema Limit Pusat"],
  "selisih-dua-rataan-sampel": ["Selisih dua rataan", "$\\bar{X}_1-\\bar{X}_2$"],
  "distribusi-khi-kuadrat": ["Distribusi khi-kuadrat", "$\\chi^2$ (Tabel A.5)"],
  "distribusi-t": ["Distribusi", "$t$ (Tabel A.4)"],
  "distribusi-f": ["Distribusi", "$F$ (Tabel A.6)"],
  "peta-pemilihan-tabel": ["Peta pemilihan", "statistik dan tabel"],
  "penaksiran-titik-interval": ["Taksiran titik", "dan interval"],
  "sifat-penaksir": ["Penaksir tak bias", "dan efisien"],
  "selang-kepercayaan": ["Selang kepercayaan", "dan tafsirannya"],
  "rataan-sigma-diketahui": ["Rataan", "$\\mu$, $\\sigma$ diketahui"],
  "rataan-sigma-tidak-diketahui": ["Rataan", "$\\mu$, $\\sigma$ tidak diketahui"],
  "interval-prediksi": ["Interval prediksi"],
  "limit-toleransi": ["Limit toleransi", "(Tabel A.7)"],
  "selisih-rataan": ["Selisih rataan", "$\\mu_1-\\mu_2$"],
  "observasi-berpasangan": ["Observasi", "berpasangan"],
  "proporsi-tunggal": ["Proporsi", "$p$"],
  "selisih-proporsi": ["Selisih proporsi", "$p_1-p_2$"],
  "variansi-tunggal": ["Variansi", "$\\sigma^2$ (Tabel A.5)"],
  "rasio-variansi": ["Rasio variansi", "$\\sigma_1^2/\\sigma_2^2$ (Tabel A.6)"],
  "peta-pemilihan-selang": ["Peta pemilihan", "rumus dan tabel"],
};
const KIND = { "tabel-normal-baku": "tab", "limit-toleransi": "tab", "peta-pemilihan-tabel": "key", "peta-pemilihan-selang": "key", "selang-kepercayaan": "key", "distribusi-sampling": "key" };
const STY = { box: ['#f8fafc', '#bcc7d4', 1.5], key: ['#e9f1fc', '#1d5c9b', 2], tab: ['#e9f6f0', '#205c4a', 2] };
const esc = (s) => s.replace(/&/g, "and").replace(/</g, "").replace(/>/g, "");
const tw = (s) => s.trim().length * 6.9 + (s !== s.trim() ? 5 : 0);

function layout(g) {
  const pre = Object.fromEntries(g.concepts.map((c) => [c.id, c.prerequisites || []]));
  const depth = {};
  const d = (k) => (depth[k] ??= pre[k].length ? 1 + Math.max(...pre[k].map(d)) : 0);
  Object.keys(pre).forEach(d);
  const rows = {};
  g.concepts.forEach((c) => (rows[depth[c.id]] ??= []).push(c.id));
  for (let it = 0; it < 6; it++) {
    const xs = {}; Object.values(rows).forEach((r) => r.forEach((k, i) => (xs[k] = i)));
    Object.keys(rows).map(Number).sort((a, b) => a - b).slice(1).forEach((r) => {
      rows[r].sort((a, b) => pre[a].reduce((s, p) => s + xs[p], 0) / pre[a].length - pre[b].reduce((s, p) => s + xs[p], 0) / pre[b].length);
      rows[r].forEach((k, i) => (xs[k] = i));
    });
  }
  return { pre, rows };
}

const W = 640, NW = 190, NH = 52, VG = 34, LEFT = 20;
let body = [];
function line(parts, cx, y) { // parts: "text $tex$ text" centered at cx, baseline y
  const segs = parts.split(/(\$[^$]+\$)/).filter(Boolean).map((s) => s.startsWith("$") ? { m: texToSvg(s.slice(1, -1), 16) } : { t: s.replace(/^ +/, " ").replace(/ +$/, " ") });
  const widths = segs.map((s) => (s.m ? s.m.width : tw(s.t)));
  let x = cx - widths.reduce((a, b) => a + b, 0) / 2;
  segs.forEach((s, i) => {
    if (s.m) body.push(s.m.svg.replace("<svg", `<svg x="${(x).toFixed(2)}" y="${(y - 5 - s.m.height / 2).toFixed(2)}" width="${s.m.width}" height="${s.m.height}"`));
    else body.push(`<text x="${x.toFixed(2)}" y="${y}" font-family="Inter, system-ui, sans-serif" font-size="14" fill="${INK}" xml:space="preserve">${esc(s.t)}</text>`);
    x += widths[i];
  });
}
function cluster(g, y0, title) {
  const { pre, rows } = layout(g);
  const pos = {};
  body.push(`<text x="${W / 2}" y="${y0}" font-family="Inter, system-ui, sans-serif" font-size="13" font-weight="700" letter-spacing=".04em" text-anchor="middle" fill="${SEC}">${title}</text>`);
  Object.keys(rows).map(Number).sort((a, b) => a - b).forEach((r) => {
    const n = rows[r].length, slot = (W - 2 * LEFT) / n;
    rows[r].forEach((k, i) => (pos[k] = { cx: LEFT + slot * (i + 0.5), y: y0 + 16 + r * (NH + VG) }));
  });
  const edges = [];
  Object.entries(pre).forEach(([k, ps]) => ps.forEach((p) => {
    const a = pos[p], b = pos[k], my = (a.y + NH + b.y) / 2;
    edges.push(`<path d="M${a.cx.toFixed(0)} ${a.y + NH} C${a.cx.toFixed(0)} ${my} ${b.cx.toFixed(0)} ${my} ${b.cx.toFixed(0)} ${b.y - 1}" fill="none" stroke="${SEC}" stroke-width="1.5" marker-end="url(#arr)"/>`);
  }));
  body.push(...edges);
  Object.entries(pos).forEach(([k, p]) => {
    const [f, s, w] = STY[KIND[k] || "box"];
    body.push(`<rect x="${(p.cx - NW / 2).toFixed(0)}" y="${p.y}" width="${NW}" height="${NH}" rx="8" fill="${f}" stroke="${s}" stroke-width="${w}"/>`);
    const ls = L[k];
    ls.forEach((t, i) => line(t, p.cx, p.y + (ls.length === 1 ? 30 : 22 + i * 18)));
  });
  return { pos, end: Math.max(...Object.values(pos).map((p) => p.y)) + NH };
}
const c1 = cluster(g1, 36, "DISTRIBUSI SAMPEL");
const y2 = c1.end + 70;
const c2 = cluster(g2, y2, "ESTIMASI PARAMETER POPULASI");
const last = c1.pos["peta-pemilihan-tabel"], first = c2.pos["penaksiran-titik-interval"];
body.push(`<path d="M${last.cx.toFixed(0)} ${last.y + NH} L${first.cx.toFixed(0)} ${first.y - 1}" fill="none" stroke="${SEC}" stroke-width="1.5" stroke-dasharray="6 4" marker-end="url(#arr)"/>`);
const H = Math.ceil(c2.end + 24);
const NAME = (k) => L[k].join(" ").replace(/\$[^$]+\$/g, "").replace(/\s+/g, " ").trim();
const SPOKEN = { "distribusi-rataan-sampel": "distribusi rataan sampel X-bar", "selisih-dua-rataan-sampel": "selisih dua rataan X-bar 1 dikurangi X-bar 2", "distribusi-khi-kuadrat": "distribusi khi-kuadrat dengan Tabel A.5", "distribusi-t": "distribusi t dengan Tabel A.4", "distribusi-f": "distribusi F dengan Tabel A.6", "rataan-sigma-diketahui": "rataan mu dengan sigma diketahui", "rataan-sigma-tidak-diketahui": "rataan mu dengan sigma tidak diketahui", "selisih-rataan": "selisih rataan mu 1 dikurangi mu 2", "proporsi-tunggal": "proporsi p", "selisih-proporsi": "selisih proporsi p 1 dikurangi p 2", "variansi-tunggal": "variansi sigma kuadrat dengan Tabel A.5", "rasio-variansi": "rasio variansi sigma 1 kuadrat per sigma 2 kuadrat dengan Tabel A.6" };
const sp = (k) => SPOKEN[k] || (/^Tabel/.test(NAME(k)) ? NAME(k) : NAME(k).charAt(0).toLowerCase() + NAME(k).slice(1));
const pairs = (g) => g.concepts.flatMap((c) => (c.prerequisites || []).map((p) => `${sp(p)} mendahului ${sp(c.id)}`));
const desc = "Graf prasyarat konsep dalam dua kelompok; setiap panah berarti mendahului. Distribusi sampel: " + pairs(g1).join("; ") + ". Estimasi parameter populasi: " + pairs(g2).join("; ") + ". Panah putus-putus dari peta pemilihan statistik dan tabel ke taksiran titik dan interval menunjukkan bahwa estimasi memakai distribusi sampel.";
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="t d"><title id="t">Knowledge graph IF2120</title><desc id="d">${esc(desc)}</desc><defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${SEC}"/></marker></defs><rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="12" fill="#ffffff" stroke="#dce2e9"/>${body.join("")}</svg>`;
fs.writeFileSync(out, svg);
console.log(out, W, H, svg.length);
