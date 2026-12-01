import { writeFileSync } from "node:fs";
import { placeMath } from "./tex-to-svg.mjs";

const FONT = "Inter, system-ui, sans-serif";
const C = { ink: "#18212f", muted: "#59687d", card: "#dce2e9", plainF: "#f8fafc", plainS: "#bcc7d4", keyF: "#e9f1fc", keyS: "#1d5c9b", refF: "#e9f6f0", refS: "#205c4a" };
const W = 720, H = 300;
const style = { plain: [C.plainF, C.plainS, 1.5], key: [C.keyF, C.keyS, 2], ref: [C.refF, C.refS, 2] };
const col = [20, 260, 500];
const rowY = [36, 164];
const nodes = [
  { c: 0, r: 0, kind: "key", label: "Rataan sampel", tex: String.raw`\bar{X}=\frac{1}{n}\sum_{i=1}^{n}X_i` },
  { c: 1, r: 0, kind: "plain", label: "Standardisasi", tex: String.raw`Z=\frac{\bar{X}-\mu}{\sigma/\sqrt{n}}` },
  { c: 2, r: 0, kind: "ref", label: "Tabel A.3", tex: String.raw`P(Z<z)=\Phi(z)` },
  { c: 0, r: 1, kind: "key", label: "Variansi sampel", tex: String.raw`S^2=\frac{\sum_{i=1}^{n}(X_i-\bar{X})^2}{n-1}` },
  { c: 1, r: 1, kind: "plain", label: "Khi-kuadrat", tex: String.raw`\chi^2=\frac{(n-1)S^2}{\sigma^2}` },
  { c: 2, r: 1, kind: "ref", label: "Tabel A.5", tex: String.raw`P(\chi^2>\chi^2_\alpha)=\alpha` },
];
const NW = 200, NH = 100;

function frame(inner, title, desc) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="t d">
<title id="t">${title}</title>
<desc id="d">${desc}</desc>
<defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${C.muted}"/></marker></defs>
<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="12" fill="#ffffff" stroke="${C.card}"/>
${inner}
</svg>
`;
}
function shell(renderFormula) {
  let out = "";
  for (const r of [0, 1]) for (const c of [0, 1]) {
    const x1 = col[c] + NW, x2 = col[c + 1], y = rowY[r] + NH / 2;
    out += `<path d="M${x1} ${y}H${x2}" fill="none" stroke="${C.muted}" stroke-width="1.5" marker-end="url(#arr)"/>\n`;
  }
  for (const n of nodes) {
    const [f, s, w] = style[n.kind];
    const x = col[n.c], y = rowY[n.r];
    out += `<rect x="${x}" y="${y}" width="${NW}" height="${NH}" rx="8" fill="${f}" stroke="${s}" stroke-width="${w}"/>\n`;
    out += `<text x="${x + NW / 2}" y="${y + 24}" font-family="${FONT}" font-size="13" font-weight="700" text-anchor="middle" fill="${C.muted}">${n.label}</text>\n`;
    out += renderFormula(n, x + NW / 2, y + 64) + "\n";
  }
  return out;
}
const desc = "Rataan sampel mendahului standardisasi, lalu Tabel A.3; variansi sampel mendahului khi-kuadrat, lalu Tabel A.5.";
writeFileSync("math-svg-paths.svg", frame(shell((n, cx, cy) => placeMath(n.tex, cx, cy, 17)), "Contoh notasi matematika sebagai path SVG", desc));

console.log("written");
