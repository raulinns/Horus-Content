export const meta = { title: "Lamport clock dan vector clock" };

const PRESETS = {
  catatan: { label: "Contoh catatan (3 proses)", input: "event", procs: "3", events: "a P1; b P1>P2; c P2<b; d P2>P3; e P3; f P3<d" },
  slide: { label: "Pola pesan m1–m4 slide 16 hlm. 33 (tick 1)", input: "event", procs: "3", events: "s1 P1>P2; r1 P2<s1; s2 P2>P3; r2 P3<s2; s3 P3>P2; r3 P2<s3; s4 P2>P1; r4 P1<s4" },
  uas2021: { label: "UAS 2021/2022 no. 4 (tiga node)", input: "event", procs: "3", events: "a P1; b P1>P2; i P2>P1; c P1<i; j P2<b; d P1; l P3; m P3>P1; f P1<m; g P1>P2; k P2<g; h P1" },
  uas2013: { label: "UAS 2013/2014 no. 5 (vektor langsung)", input: "vector", procs: "4", events: "a=1,0,0,0; b=2,0,0,0; c=3,0,0,1; d=2,1,0,0; e=2,2,0,0; f=2,2,1,0; g=0,0,0,1; h=1,0,0,2" },
};

const MAX_EVENTS = 16;

function parseEvents(raw, n) {
  const items = raw.split(";").map((t) => t.trim()).filter(Boolean);
  if (items.length < 1 || items.length > MAX_EVENTS) throw new Error(`Masukkan 1–${MAX_EVENTS} event, dipisahkan titik koma.`);
  const seen = new Map();
  return items.map((item, i) => {
    const m = /^([A-Za-z][A-Za-z0-9]{0,3})\s+P([1-9])(?:\s*([<>])\s*(P[1-9]|[A-Za-z][A-Za-z0-9]{0,3}))?$/.exec(item);
    if (!m) throw new Error(`Event ke-${i + 1} (${item}) tidak dikenali. Pakai "a P1", "b P1>P2", atau "c P2<b".`);
    const [, name, p, dir, target] = m;
    if (seen.has(name)) throw new Error(`Nama event ${name} dipakai lebih dari sekali.`);
    if (Number(p) > n) throw new Error(`Event ${name} memakai P${p}, padahal jumlah proses ${n}.`);
    const ev = { name, p: Number(p) - 1, kind: "local" };
    if (dir === ">") {
      if (!/^P[1-9]$/.test(target)) throw new Error(`Event ${name}: tujuan kirim harus berupa proses, misalnya P2.`);
      const to = Number(target.slice(1)) - 1;
      if (to >= n || to === ev.p) throw new Error(`Event ${name}: proses tujuan tidak valid.`);
      Object.assign(ev, { kind: "send", to });
    } else if (dir === "<") {
      const src = seen.get(target);
      if (!src || src.kind !== "send") throw new Error(`Event ${name}: ${target} harus event kirim yang ditulis lebih dahulu.`);
      if (src.to !== ev.p) throw new Error(`Event ${name}: pesan ${target} ditujukan ke P${src.to + 1}, bukan P${ev.p + 1}.`);
      if (src.received) throw new Error(`Pesan ${target} sudah diterima oleh event ${src.received}.`);
      src.received = name;
      Object.assign(ev, { kind: "recv", from: target });
    }
    seen.set(name, ev);
    return ev;
  });
}

function parseVectors(raw, n) {
  const items = raw.split(";").map((t) => t.trim()).filter(Boolean);
  if (items.length < 2 || items.length > MAX_EVENTS) throw new Error(`Masukkan 2–${MAX_EVENTS} vektor, dipisahkan titik koma.`);
  return items.map((item, i) => {
    const m = /^([A-Za-z][A-Za-z0-9]{0,3})\s*=\s*\[?([\d\s,]+)\]?$/.exec(item);
    if (!m) throw new Error(`Vektor ke-${i + 1} (${item}) tidak dikenali. Pakai a=1,0,0.`);
    const v = m[2].split(",").map((x) => Number(x.trim()));
    if (v.length !== n || v.some((x) => !Number.isInteger(x) || x < 0)) throw new Error(`Vektor ${m[1]} harus berisi ${n} bilangan bulat ≥ 0.`);
    return { name: m[1], vc: v };
  });
}

function simulate(events, n) {
  const L = Array(n).fill(0), V = Array.from({ length: n }, () => Array(n).fill(0));
  const byName = {}, frames = [{ text: "Awal: semua Lamport clock 0 dan semua vector clock nol.", done: [], L: L.slice(), V: V.map((v) => v.slice()) }];
  const done = [];
  for (const ev of events) {
    let text;
    if (ev.kind === "recv") {
      const src = byName[ev.from];
      const before = V[ev.p].slice(), lBefore = L[ev.p];
      L[ev.p] = Math.max(L[ev.p], src.L) + 1;
      V[ev.p] = V[ev.p].map((x, k) => Math.max(x, src.V[k]));
      V[ev.p][ev.p] += 1;
      text = `${ev.name}: P${ev.p + 1} menerima pesan dari ${ev.from}. Lamport = max(${lBefore}, ${src.L}) + 1 = ${L[ev.p]}. Vektor = max((${before}), (${src.V})) lalu elemen ke-${ev.p + 1} naik = (${V[ev.p]}).`;
    } else {
      L[ev.p] += 1;
      V[ev.p][ev.p] += 1;
      text = `${ev.name}: event ${ev.kind === "send" ? `kirim ke P${ev.to + 1}` : "lokal"} di P${ev.p + 1}. Lamport naik menjadi ${L[ev.p]}, elemen ke-${ev.p + 1} vektor naik: (${V[ev.p]}).`;
    }
    const rec = { name: ev.name, p: ev.p, L: L[ev.p], V: V[ev.p].slice(), kind: ev.kind };
    byName[ev.name] = rec;
    done.push(rec);
    frames.push({ text, done: done.slice(), L: L.slice(), V: V.map((v) => v.slice()) });
  }
  return frames;
}

function relation(a, b) {
  const le = a.every((x, i) => x <= b[i]), ge = a.every((x, i) => x >= b[i]);
  if (le && ge) return "=";
  if (le) return "→";
  if (ge) return "←";
  return "∥";
}

function matrix(ctx, recs) {
  const head = ["", ...recs.map((r) => r.name)];
  const rows = recs.map((a) => [a.name, ...recs.map((b) => (a === b ? "·" : relation(a.vc, b.vc)))]);
  return ctx.table(head, rows);
}

export function mount(root, ctx) {
  const { h } = ctx;
  const body = ctx.shell(root, {
    title: "Lamport clock dan vector clock",
    summary: "Hitung Lamport clock dan vector clock setiap event, lalu tentukan relasi happened-before atau konkuren.",
    purpose: "Melatih aturan logical clock dan cara membaca causal order dari vector clock seperti pada soal UAS.",
    algorithm: [
      "Event lokal atau kirim: Lamport clock proses naik 1; elemen vektor milik proses naik 1. Pesan membawa nilai clock saat dikirim.",
      "Event terima: Lamport = max(lokal, timestamp pesan) + 1; vektor = maksimum per elemen dengan vektor pesan, lalu elemen milik penerima naik 1.",
      "a → b (a happened-before b) jika VC(a) ≤ VC(b) di semua elemen dan tidak sama; a ∥ b (konkuren) jika tidak a → b dan tidak b → a.",
    ],
    controls: [
      ["Contoh", "preset yang mengisi semua input dan langsung menghitung."],
      ["Masukan", "daftar event yang disimulasikan, atau daftar vektor yang langsung dibandingkan."],
      ["Jumlah proses", "2–6."],
      ["Event", `"a P1" event lokal, "b P1>P2" kirim dari P1 ke P2, "c P2<b" P2 menerima pesan yang dikirim event b; maksimum ${MAX_EVENTS} event, ditulis berurutan.`],
      ["Vektor", "pada mode vektor langsung: a=1,0,0,0; b=2,0,0,0; ..."],
    ],
    assumptions: [
      "Clock mulai dari 0, sehingga event pertama di setiap proses bernilai 1, sesuai contoh soal a = (1,0,0).",
      "Urutan penulisan event harus konsisten dengan waktu: event terima ditulis setelah event kirimnya.",
      "Preset UAS 2021/2022 adalah rekonstruksi dari gambar soal; label event mengikuti gambar.",
    ],
  });

  const preset = h("select", { "data-role": "preset" }, ...Object.entries(PRESETS).map(([value, p]) => h("option", { value, text: p.label })));
  const input = h("select", null, h("option", { value: "event", text: "Daftar event" }), h("option", { value: "vector", text: "Vektor langsung" }));
  const procs = h("input", { type: "number", min: "2", max: "6" });
  const events = h("input", { type: "text" });
  const status = ctx.status();
  const error = ctx.errorBox();
  const output = h("div");
  const relOut = h("div");

  const render = (frame) => {
    status.set(frame.text);
    const n = frame.L.length;
    output.replaceChildren(
      ctx.table(["Proses", "Lamport clock", "Vector clock"], frame.L.map((l, i) => [`P${i + 1}`, String(l), `(${frame.V[i]})`])),
      frame.done.length ? ctx.table(["Event", "Proses", "Jenis", "L", "VC"], frame.done.map((r) => [r.name, `P${r.p + 1}`, { local: "lokal", send: "kirim", recv: "terima" }[r.kind], String(r.L), `(${r.V})`])) : h("p", { class: "demo-small", text: `Belum ada event (${n} proses).` }),
    );
  };
  const stepper = ctx.stepper(render);
  const clear = (text) => { stepper.clear(); error.hide(); output.replaceChildren(); relOut.replaceChildren(); status.set(text); };
  const run = () => ctx.guard(error, () => {
    const [n] = ctx.integers(procs.value, 2, 6, [1, 1]);
    relOut.replaceChildren();
    if (input.value === "vector") {
      stepper.clear();
      const vecs = parseVectors(events.value, n);
      status.set("Relasi baris terhadap kolom: → berarti event baris happened-before event kolom, ← sebaliknya, ∥ konkuren.");
      output.replaceChildren(ctx.table(["Event", "VC"], vecs.map((v) => [v.name, `(${v.vc})`])));
      relOut.replaceChildren(h("h3", { text: "Relasi antar-event" }), matrix(ctx, vecs));
      return;
    }
    const frames = simulate(parseEvents(events.value, n), n);
    stepper.load(frames);
    const last = frames[frames.length - 1].done.map((r) => ({ name: r.name, vc: r.V }));
    relOut.replaceChildren(h("h3", { text: "Relasi antar-event (hasil akhir)" }), h("p", { class: "demo-small", text: "→ baris happened-before kolom, ← sebaliknya, ∥ konkuren." }), matrix(ctx, last));
  });
  const fill = (key) => { const p = PRESETS[key]; input.value = p.input; procs.value = p.procs; events.value = p.events; };

  preset.addEventListener("change", () => { fill(preset.value); run(); });
  const form = h("form", { novalidate: true },
    h("div", { class: "demo-controls" }, ctx.field("Contoh", preset), ctx.field("Masukan", input), ctx.field("Jumlah proses", procs), ctx.field("Event atau vektor", events)),
    ctx.actions("Hitung", () => { form.reset(); preset.value = "catatan"; fill("catatan"); clear("Belum dihitung."); }),
  );
  form.addEventListener("input", (event) => { if (event.target !== preset) clear("Input berubah. Hitung kembali."); });
  form.addEventListener("change", (event) => { if (event.target === input) clear("Mode berubah. Hitung kembali."); });
  form.addEventListener("submit", (event) => { event.preventDefault(); run(); });
  fill("catatan");
  status.set("Belum dihitung.");
  body.append(form, error.el, h("section", { "aria-label": "Hasil" }, h("h3", { text: "Hasil" }), status.el, stepper.el, output, relOut));
}
