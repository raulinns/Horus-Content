export const meta = { title: "Lookup Chord dengan finger table" };

const PRESETS = {
  slide26: { label: "Slide 15 hlm. 43: k = 26 dari node 1", m: "5", nodes: "1, 4, 9, 11, 14, 18, 20, 21, 28", start: "1", key: "26" },
  slide12: { label: "Slide 15 hlm. 43: k = 12 dari node 28", m: "5", nodes: "1, 4, 9, 11, 14, 18, 20, 21, 28", start: "28", key: "12" },
  uas2013a: { label: "UAS 2013/2014 no. 6: k = 23 dari node 1", m: "5", nodes: "1, 4, 9, 11, 14, 18, 20, 21, 28", start: "1", key: "23" },
  uas2013b: { label: "UAS 2013/2014 no. 6: k = 7 dari node 21", m: "5", nodes: "1, 4, 9, 11, 14, 18, 20, 21, 28", start: "21", key: "7" },
  uas2020: { label: "UAS 2020/2021 no. 5: k = 0 dari node 14", m: "6", nodes: "4, 14, 18, 22, 29, 39, 49, 53, 59", start: "14", key: "0" },
};

const MAX_NODES = 16;

const dist = (a, b, size) => (((b - a) % size) + size) % size;
const inHalfOpen = (x, a, b, size) => { const d = dist(a, b, size); return d === 0 ? true : dist(a, x, size) > 0 && dist(a, x, size) <= d; };

function succ(k, nodes, size) {
  const kk = ((k % size) + size) % size;
  return nodes.find((n) => n >= kk) ?? nodes[0];
}

function fingerTable(p, nodes, m) {
  const size = 2 ** m;
  return Array.from({ length: m }, (_, i) => ({ i: i + 1, start: (p + 2 ** i) % size, node: succ(p + 2 ** i, nodes, size) }));
}

function lookup(nodes, m, start, key) {
  const size = 2 ** m;
  const pred = (p) => nodes[(nodes.indexOf(p) - 1 + nodes.length) % nodes.length];
  const owner = succ(key, nodes, size);
  const frames = [];
  const path = [start];
  let p = start;
  frames.push({ text: `Key ${key} dimiliki succ(${key}) = node ${owner}. Lookup dimulai di node ${start}.`, path: path.slice(), at: p, owner, used: null });
  for (let guard = 0; guard < 2 * nodes.length + 2; guard++) {
    if (inHalfOpen(key, pred(p), p, size)) {
      frames.push({ text: `Node ${p}: key ${key} berada di (${pred(p)}, ${p}], jadi node ${p} sendiri pemiliknya. Selesai dalam ${path.length - 1} hop.`, path: path.slice(), at: p, owner, used: null, done: true });
      return frames;
    }
    const ft = fingerTable(p, nodes, m);
    if (inHalfOpen(key, p, ft[0].node, size)) {
      path.push(ft[0].node);
      frames.push({ text: `Node ${p}: ${p} < ${key} ≤ FT[1] = ${ft[0].node} (secara melingkar), jadi request diteruskan ke FT[1] = node ${ft[0].node} yang memegang key. Selesai dalam ${path.length - 1} hop.`, path: path.slice(), at: ft[0].node, owner, used: { node: p, i: 1 }, done: true });
      return frames;
    }
    let best = ft[0];
    for (const f of ft) if (dist(p, f.node, size) <= dist(p, key, size) && dist(p, f.node, size) > dist(p, best.node, size)) best = f;
    const next = ft.find((f) => dist(p, f.node, size) > dist(p, key, size));
    const why = next ? `FT[${best.i}] = ${best.node} ≤ ${key} < FT[${next.i}] = ${next.node}` : `${key} melewati entri terakhir, pilih FT[${best.i}] = ${best.node}`;
    path.push(best.node);
    frames.push({ text: `Node ${p}: ${why} (diukur melingkar dari ${p}), jadi request diteruskan ke node ${best.node}.`, path: path.slice(), at: best.node, owner, used: { node: p, i: best.i } });
    p = best.node;
  }
  throw new Error("Lookup tidak berhenti; periksa daftar node.");
}

function parseNodes(ctx, raw, m) {
  const size = 2 ** m;
  const list = ctx.integers(raw, 0, size - 1, [2, MAX_NODES]);
  if (new Set(list).size !== list.length) throw new Error("ID node harus unik.");
  return list.slice().sort((a, b) => a - b);
}

export function mount(root, ctx) {
  const { h, s } = ctx;
  const body = ctx.shell(root, {
    title: "Lookup Chord dengan finger table",
    summary: "Bangun finger table setiap node pada ring Chord, lalu telusuri lookup sebuah key hop demi hop.",
    purpose: "Melatih rumus FT[i] = succ(p + 2^(i−1)) dan aturan penerusan lookup seperti pada soal UAS.",
    algorithm: [
      "Key k disimpan di succ(k), node pertama dengan ID ≥ k pada ring (melingkar).",
      "Finger table node p berisi m entri: FT[i] = succ(p + 2^(i−1)) mod 2^m.",
      "Di node p: jika p < k ≤ FT[1] (melingkar), teruskan ke FT[1] dan selesai.",
      "Selain itu teruskan ke FT[j] dengan FT[j] ≤ k < FT[j+1], yaitu finger terjauh yang belum melewati k.",
    ],
    controls: [
      ["Contoh", "preset slide dan soal yang mengisi semua input dan langsung menghitung."],
      ["m", "jumlah bit identifier, 3–7; ring berisi ID 0 sampai 2^m − 1."],
      ["Node", `ID node aktif, 2–${MAX_NODES} bilangan unik dipisahkan koma.`],
      ["Node awal dan key", "node tempat lookup dimulai dan key yang dicari."],
    ],
    assumptions: [
      "Node mengetahui predecessor-nya, sehingga node yang sudah memegang key langsung menjawab (0 hop).",
      "Jumlah hop dihitung sebagai jumlah penerusan request dari node ke node.",
      "Ring dianggap stabil: tidak ada node yang bergabung atau keluar selama lookup.",
    ],
  });

  const preset = h("select", { "data-role": "preset" }, ...Object.entries(PRESETS).map(([value, p]) => h("option", { value, text: p.label })));
  const mIn = h("input", { type: "number", min: "3", max: "7" });
  const nodesIn = h("input", { type: "text" });
  const startIn = h("input", { type: "number", min: "0" });
  const keyIn = h("input", { type: "number", min: "0" });
  const status = ctx.status();
  const error = ctx.errorBox();
  const empty = () => s("svg", { viewBox: "0 0 360 40", role: "img", "aria-label": "Ring belum dihitung." });
  const diagram = ctx.diagram(empty(), "");
  const output = h("div");
  let state = null;

  const draw = (frame) => {
    const { nodes, m } = state;
    const size = 2 ** m, W = 360, cx = 180, cy = 180, r = 140;
    const pt = (id, rr = r) => { const a = -Math.PI / 2 + (id / size) * 2 * Math.PI; return { x: cx + rr * Math.cos(a), y: cy + rr * Math.sin(a) }; };
    const marker = s("defs", null, s("marker", { id: "ch-arr", viewBox: "0 0 10 10", refX: "9", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto" }, s("path", { d: "M0 0L10 5L0 10z", fill: "currentColor" })));
    const ring = s("circle", { cx, cy, r, fill: "none", stroke: "currentColor", "stroke-opacity": "0.35" });
    const hops = frame.path.slice(1).map((n, i) => {
      const a = pt(frame.path[i], r - 16), b = pt(n, r - 16);
      return s("path", { d: `M${a.x} ${a.y}Q${cx} ${cy} ${b.x} ${b.y}`, fill: "none", stroke: "currentColor", "stroke-width": "2", "marker-end": "url(#ch-arr)" });
    });
    const kp = pt(Number(keyIn.value) % size, r + 4);
    const keyMark = s("g", null, s("rect", { x: kp.x - 4, y: kp.y - 4, width: 8, height: 8, fill: "currentColor" }));
    const dots = nodes.map((n) => {
      const q = pt(n), on = frame.path.includes(n);
      return s("g", null,
        s("circle", { cx: q.x, cy: q.y, r: "13", fill: "Canvas", stroke: "currentColor", "stroke-width": on ? "3" : "1" }),
        s("text", { x: q.x, y: q.y + 4, "text-anchor": "middle", "font-size": "12", "font-weight": on ? "700" : "400", fill: "currentColor", text: String(n) }));
    });
    const svg = s("svg", { viewBox: `0 0 ${W} 360`, role: "img", "aria-label": "Ring Chord. Rincian ada pada teks di bawah gambar." }, marker, ring, ...hops, keyMark, ...dots);
    diagram.set(svg, `Ring ${size} ID, node ${nodes.join(", ")}. Kotak kecil menandai posisi key ${keyIn.value}. Jalur sejauh ini: ${frame.path.join(" → ")}.`);
  };

  const render = (frame) => {
    status.set(frame.text);
    draw(frame);
    const shown = [...new Set(frame.path.slice(0, frame.done ? -1 : undefined).concat(frame.used ? [frame.used.node] : []))];
    const tables = shown.map((n) => h("div", null,
      h("p", { class: "demo-small", text: `Finger table node ${n}` }),
      ctx.table(["i", "p + 2^(i−1)", "FT[i]"], fingerTable(n, state.nodes, state.m).map((f) => [String(f.i) + (frame.used && frame.used.node === n && frame.used.i === f.i ? " (dipakai)" : ""), String(f.start), String(f.node)]))));
    output.replaceChildren(h("p", { text: `Jalur: ${frame.path.join(" → ")} (${frame.path.length - 1} hop).` }), ...tables);
  };
  const stepper = ctx.stepper(render);
  const clear = (text) => { stepper.clear(); error.hide(); output.replaceChildren(); diagram.set(empty(), ""); status.set(text); };
  const run = () => ctx.guard(error, () => {
    const [m] = ctx.integers(mIn.value, 3, 7, [1, 1]);
    const nodes = parseNodes(ctx, nodesIn.value, m);
    const [start] = ctx.integers(startIn.value, 0, 2 ** m - 1, [1, 1]);
    const [key] = ctx.integers(keyIn.value, 0, 2 ** m - 1, [1, 1]);
    if (!nodes.includes(start)) throw new Error(`Node awal ${start} tidak ada di daftar node.`);
    state = { nodes, m };
    stepper.load(lookup(nodes, m, start, key));
  });
  const fill = (key) => { const p = PRESETS[key]; mIn.value = p.m; nodesIn.value = p.nodes; startIn.value = p.start; keyIn.value = p.key; };

  preset.addEventListener("change", () => { fill(preset.value); run(); });
  const form = h("form", { novalidate: true },
    h("div", { class: "demo-controls" }, ctx.field("Contoh", preset), ctx.field("m (bit)", mIn), ctx.field("Node", nodesIn), ctx.field("Node awal", startIn), ctx.field("Key", keyIn)),
    ctx.actions("Telusuri", () => { form.reset(); preset.value = "slide26"; fill("slide26"); clear("Belum dihitung."); }),
  );
  form.addEventListener("input", (event) => { if (event.target !== preset) clear("Input berubah. Telusuri kembali."); });
  form.addEventListener("submit", (event) => { event.preventDefault(); run(); });
  fill("slide26");
  status.set("Belum dihitung.");
  body.append(form, error.el, h("section", { "aria-label": "Hasil" }, h("h3", { text: "Hasil" }), status.el, stepper.el, diagram.el, output));
}
