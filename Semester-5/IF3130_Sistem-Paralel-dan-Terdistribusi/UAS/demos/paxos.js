export const meta = { title: "Paxos satu nilai" };

const PRESETS = {
  normal: { label: "Jalur normal, satu proposer", acceptors: "3", values: "P1=X", script: "P1 prepare 1 A1 A2 A3; P1 accept A1 A2 A3" },
  failure: { label: "Acceptor A3 crash, mayoritas cukup", acceptors: "3", values: "P1=X", script: "P1 prepare 1 A1 A2; P1 accept A1 A2" },
  adopt: { label: "Proposer kedua wajib memakai nilai lama", acceptors: "3", values: "P1=X, P2=Y", script: "P1 prepare 1 A1 A2 A3; P1 accept A1; P2 prepare 2 A1 A2; P2 accept A1 A2 A3" },
  chosen: { label: "Nilai sudah decided, proposer baru tetap X", acceptors: "5", values: "P1=X, P2=Y", script: "P1 prepare 1 A1 A2 A3; P1 accept A1 A2 A3; P2 prepare 2 A3 A4 A5; P2 accept A3 A4 A5" },
  dueling: { label: "Dua proposer saling menyalip (liveness)", acceptors: "3", values: "P1=X, P2=Y", script: "P1 prepare 1 A1 A2 A3; P2 prepare 2 A1 A2 A3; P1 accept A1 A2 A3; P1 prepare 3 A1 A2 A3; P2 accept A1 A2 A3; P2 prepare 4 A1 A2 A3; P1 accept A1 A2 A3" },
};

const MAX_STEPS = 16;

function parseValues(raw) {
  const out = {};
  for (const item of raw.split(/[,;]+/).map((t) => t.trim()).filter(Boolean)) {
    const m = /^P([1-9])\s*=\s*([A-Za-z0-9]{1,6})$/.exec(item);
    if (!m) throw new Error(`Nilai usulan "${item}" tidak dikenali. Pakai P1=X.`);
    out[`P${m[1]}`] = m[2];
  }
  if (!Object.keys(out).length) throw new Error("Isi minimal satu nilai usulan, misalnya P1=X.");
  return out;
}

function parseScript(raw, n, values) {
  const steps = raw.split(";").map((t) => t.trim()).filter(Boolean);
  if (steps.length < 1 || steps.length > MAX_STEPS) throw new Error(`Skenario harus berisi 1–${MAX_STEPS} langkah, dipisahkan titik koma.`);
  return steps.map((step, i) => {
    const m = /^(P[1-9])\s+(prepare|accept)\s*(\d+)?\s+((?:A[1-9]\s*)+)$/i.exec(step);
    if (!m) throw new Error(`Langkah ke-${i + 1} (${step}) tidak dikenali. Pakai "P1 prepare 1 A1 A2 A3" atau "P1 accept A1 A2".`);
    const [, p, kindRaw, num, accRaw] = m;
    const kind = kindRaw.toLowerCase();
    if (!(p in values)) throw new Error(`Langkah ke-${i + 1}: ${p} belum punya nilai usulan.`);
    if (kind === "prepare" && !num) throw new Error(`Langkah ke-${i + 1}: prepare perlu nomor proposal, misalnya P1 prepare 1 A1 A2.`);
    if (kind === "accept" && num) throw new Error(`Langkah ke-${i + 1}: accept memakai nomor dari prepare terakhir proposer, jangan tulis nomor.`);
    const acc = [...new Set(accRaw.trim().split(/\s+/).map((a) => Number(a.slice(1))))];
    if (acc.some((a) => a > n)) throw new Error(`Langkah ke-${i + 1}: acceptor melebihi A${n}.`);
    return { p, kind, num: num ? Number(num) : null, acc };
  });
}

function simulate(steps, n, values) {
  const A = Array.from({ length: n }, () => ({ promised: 0, accN: 0, accV: "" }));
  const P = {};
  for (const p of Object.keys(values)) P[p] = { n: 0, promises: [], value: values[p], phase: "idle" };
  const used = new Set();
  const majority = Math.floor(n / 2) + 1;
  let decided = null;
  const snap = (text) => ({ text, A: A.map((a) => ({ ...a })), P: JSON.parse(JSON.stringify(P)), decided });
  const frames = [snap(`Awal: ${n} acceptor, mayoritas = ${majority}.`)];
  for (const st of steps) {
    const pr = P[st.p];
    let text;
    if (st.kind === "prepare") {
      if (used.has(st.num)) throw new Error(`Nomor proposal ${st.num} sudah dipakai; nomor harus unik di seluruh sistem.`);
      used.add(st.num);
      pr.n = st.num; pr.promises = []; pr.phase = "prepare";
      const ok = [], no = [];
      for (const a of st.acc) {
        const acc = A[a - 1];
        if (st.num > acc.promised) { acc.promised = st.num; ok.push(a); pr.promises.push({ a, accN: acc.accN, accV: acc.accV }); }
        else no.push(a);
      }
      const prior = pr.promises.filter((q) => q.accN > 0).map((q) => `A${q.a}: (${q.accN}, ${q.accV})`);
      text = `${st.p} mengirim Prepare(${st.num}). Promise dari ${ok.map((a) => `A${a}`).join(", ") || "tidak ada"}${no.length ? `; ditolak ${no.map((a) => `A${a}`).join(", ")} karena sudah berjanji pada nomor ≥ ${st.num}` : ""}.`;
      text += prior.length ? ` Promise membawa nilai yang pernah di-accept: ${prior.join(", ")}.` : " Belum ada nilai yang pernah di-accept.";
      text += pr.promises.length >= majority ? ` Mayoritas tercapai (${pr.promises.length}/${n}).` : ` Belum mayoritas (${pr.promises.length}/${n}); ${st.p} belum boleh lanjut ke fase 2.`;
    } else {
      if (pr.phase !== "prepare" || pr.promises.length < majority) {
        text = `${st.p} belum memegang promise mayoritas untuk proposal ${pr.n || "apa pun"}, jadi Accept tidak dikirim.`;
      } else {
        const best = pr.promises.reduce((b, q) => (q.accN > b.accN ? q : b), { accN: 0, accV: "" });
        const v = best.accN > 0 ? best.accV : pr.value;
        const ok = [], no = [];
        for (const a of st.acc) {
          const acc = A[a - 1];
          if (pr.n >= acc.promised) { acc.promised = pr.n; acc.accN = pr.n; acc.accV = v; ok.push(a); }
          else no.push(a);
        }
        pr.phase = "accept";
        const count = A.filter((a) => a.accN === pr.n && a.accV === v).length;
        if (!decided && count >= majority) decided = { n: pr.n, v };
        text = `${st.p} mengirim Accept(${pr.n}, ${v})${best.accN > 0 ? ` — wajib memakai ${v} dari promise bernomor tertinggi (${best.accN})` : " — nilainya sendiri karena tidak ada nilai lama"}. `;
        text += `Accepted oleh ${ok.map((a) => `A${a}`).join(", ") || "tidak ada"}${no.length ? `; ditolak ${no.map((a) => `A${a}`).join(", ")} karena sudah berjanji pada nomor lebih besar` : ""}.`;
        text += decided ? ` Nilai decided: ${decided.v} (proposal ${decided.n}).` : ` Belum decided (${count}/${n} acceptor memegang (${pr.n}, ${v})).`;
      }
    }
    frames.push(snap(text));
  }
  return frames;
}

export function mount(root, ctx) {
  const { h } = ctx;
  const body = ctx.shell(root, {
    title: "Paxos satu nilai",
    summary: "Jalankan skenario Prepare/Promise dan Accept/Accepted, lalu amati state acceptor dan kapan nilai decided.",
    purpose: "Memahami aturan acceptor, aturan pemilihan nilai oleh proposer, alasan safety selalu terjaga, dan bagaimana dua proposer dapat menghambat liveness.",
    algorithm: [
      "Fase 1a: proposer memilih nomor n unik yang terus naik, lalu mengirim Prepare(n).",
      "Fase 1b: acceptor menjawab Promise jika n lebih besar daripada semua nomor yang pernah dijanjikan, disertai (nomor, nilai) yang pernah di-accept.",
      "Fase 2a: dengan promise dari mayoritas, proposer mengirim Accept(n, v); v adalah nilai accepted bernomor tertinggi di antara promise, atau nilainya sendiri bila tidak ada.",
      "Fase 2b: acceptor menerima jika n masih ≥ nomor yang dijanjikan; nilai decided bila di-accept mayoritas dengan nomor yang sama.",
    ],
    controls: [
      ["Contoh", "preset skenario yang mengisi semua input dan langsung menelusuri."],
      ["Jumlah acceptor", "3–7."],
      ["Nilai usulan", "nilai milik setiap proposer, misalnya P1=X, P2=Y."],
      ["Skenario", `langkah dipisahkan titik koma: "P1 prepare 1 A1 A2 A3" atau "P1 accept A1 A2". Acceptor yang tidak disebut dianggap tidak menerima pesan (lambat atau crash). Maksimum ${MAX_STEPS} langkah.`],
    ],
    assumptions: [
      "Satu instance Paxos (satu nilai); learner dianggap langsung tahu bila mayoritas accepted.",
      "Acceptor yang menolak tidak membalas; proposer hanya menghitung promise yang diterima.",
      "Accept memakai nomor proposal dari prepare terakhir proposer itu.",
    ],
  });

  const preset = h("select", { "data-role": "preset" }, ...Object.entries(PRESETS).map(([value, p]) => h("option", { value, text: p.label })));
  const accIn = h("input", { type: "number", min: "3", max: "7" });
  const valIn = h("input", { type: "text" });
  const scriptIn = h("input", { type: "text" });
  const status = ctx.status();
  const error = ctx.errorBox();
  const output = h("div");

  const render = (frame) => {
    status.set(frame.text);
    output.replaceChildren(
      ctx.table(["Acceptor", "Nomor dijanjikan", "Accepted (n, v)"], frame.A.map((a, i) => [`A${i + 1}`, String(a.promised || "-"), a.accN ? `(${a.accN}, ${a.accV})` : "-"])),
      ctx.table(["Proposer", "Nilai usulan", "Nomor terakhir", "Promise diterima"], Object.entries(frame.P).map(([p, v]) => [p, v.value, String(v.n || "-"), v.promises.map((q) => `A${q.a}`).join(", ") || "-"])),
      h("p", { text: frame.decided ? `Decided: ${frame.decided.v} pada proposal ${frame.decided.n}.` : "Belum ada nilai yang decided." }),
    );
  };
  const stepper = ctx.stepper(render);
  const clear = (text) => { stepper.clear(); error.hide(); output.replaceChildren(); status.set(text); };
  const run = () => ctx.guard(error, () => {
    const [n] = ctx.integers(accIn.value, 3, 7, [1, 1]);
    const values = parseValues(valIn.value);
    stepper.load(simulate(parseScript(scriptIn.value, n, values), n, values));
  });
  const fill = (key) => { const p = PRESETS[key]; accIn.value = p.acceptors; valIn.value = p.values; scriptIn.value = p.script; };

  preset.addEventListener("change", () => { fill(preset.value); run(); });
  const form = h("form", { novalidate: true },
    h("div", { class: "demo-controls" }, ctx.field("Contoh", preset), ctx.field("Jumlah acceptor", accIn), ctx.field("Nilai usulan", valIn), ctx.field("Skenario", scriptIn)),
    ctx.actions("Telusuri", () => { form.reset(); preset.value = "normal"; fill("normal"); clear("Belum dihitung."); }),
  );
  form.addEventListener("input", (event) => { if (event.target !== preset) clear("Input berubah. Telusuri kembali."); });
  form.addEventListener("submit", (event) => { event.preventDefault(); run(); });
  fill("normal");
  status.set("Belum dihitung.");
  body.append(form, error.el, h("section", { "aria-label": "Hasil" }, h("h3", { text: "Hasil" }), status.el, stepper.el, output));
}
