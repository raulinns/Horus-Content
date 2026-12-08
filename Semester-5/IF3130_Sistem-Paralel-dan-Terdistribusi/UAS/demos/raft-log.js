export const meta = { title: "Commit index dan pemilihan leader Raft" };

const PRESETS = {
  slide11: { label: "Slide 18b hlm. 11: log leader term 3", logs: "1 1 1 2 2 3 3 3 3 3; 1 1 1 2 2 3 3; 1 1 1 2 2 3 3 3 3 3; 1 1; 1 1 1 2 2 3 3 3", leader: "1", term: "3" },
  slide15: { label: "Slide 18b hlm. 15: pemilihan term 4", logs: "1 1 1 2 2 3 3 3; 1 1 1 2 2 3 3; 1 1 1 2 2 3 3 3 3; 1 1 1 2 2 3 3 3; 1 1 1 2 2 2 2 2 2", leader: "-", term: "4" },
  slide16c: { label: "Slide 18b hlm. 16 (c): entri term 2 di mayoritas", logs: "1 2 4; 1 2; 1 2; 1; 1 3", leader: "1", term: "4" },
  slide16crash: { label: "Slide 18b hlm. 16 (c) lalu S1 crash", logs: "x; 1 2; 1 2; 1; 1 3", leader: "-", term: "5" },
  slide16e: { label: "Slide 18b hlm. 16 (e): entri term 4 di mayoritas", logs: "1 2 4; 1 2 4; 1 2 4; 1; 1 3", leader: "1", term: "4" },
};

const MAX_SERVERS = 7;
const MAX_ENTRIES = 12;

function parseLogs(raw, maxServers = MAX_SERVERS) {
  const parts = raw.split(";").map((t) => t.trim());
  if (parts.length < 3 || parts.length > maxServers) throw new Error(`Masukkan log untuk 3–${maxServers} server, dipisahkan titik koma.`);
  return parts.map((part, i) => {
    if (part.toLowerCase() === "x") return { crashed: true, terms: [] };
    if (part === "" || part === "-") return { crashed: false, terms: [] };
    const terms = part.split(/[\s,]+/).filter(Boolean).map((tok) => {
      const v = Number(tok);
      if (!Number.isInteger(v) || v < 1 || v > 99) throw new Error(`Log server ${i + 1}: term "${tok}" harus bilangan bulat 1–99.`);
      return v;
    });
    if (terms.length > MAX_ENTRIES) throw new Error(`Log server ${i + 1} berisi ${terms.length} entri; maksimum ${MAX_ENTRIES}.`);
    for (let k = 1; k < terms.length; k++) {
      if (terms[k] < terms[k - 1]) throw new Error(`Log server ${i + 1}: term tidak boleh turun (entri ${k} bernilai ${terms[k - 1]}, entri ${k + 1} bernilai ${terms[k]}).`);
    }
    return { crashed: false, terms };
  });
}

// Log matching: two logs match at index n (1-based) when both have an entry there with the same term.
function matches(a, b, n) {
  return a.length >= n && b.length >= n && a[n - 1] === b[n - 1];
}

// Highest index n such that a majority of all servers (crashed ones do not count) hold the leader's entry n,
// and the leader's entry n belongs to the current term. Returns 0 when no such index exists.
function commitIndex(logs, leader, term) {
  const N = logs.length, majority = Math.floor(N / 2) + 1;
  const own = logs[leader].terms;
  let best = 0;
  for (let n = 1; n <= own.length; n++) {
    let count = 0;
    for (const l of logs) {
      if (!l.crashed && matches(own, l.terms, n)) count++;
    }
    if (count >= majority && own[n - 1] === term) best = n;
  }
  return best;
}

function last(l) {
  return { t: l.terms.length ? l.terms[l.terms.length - 1] : 0, i: l.terms.length };
}

// True when log a is at least as up to date as log b: compare last term first, then length.
function atLeastAsUpToDate(a, b) {
  const x = last(a), y = last(b);
  return x.t > y.t || (x.t === y.t && x.i >= y.i);
}

function electable(logs) {
  const N = logs.length, majority = Math.floor(N / 2) + 1;
  return logs.map((cand, c) => {
    if (cand.crashed) return { canWin: false, votes: 0, voters: [], crashed: true };
    const voters = [];
    logs.forEach((v, j) => {
      if (!v.crashed && atLeastAsUpToDate(cand, v)) voters.push(j + 1);
    });
    return { canWin: voters.length >= majority, votes: voters.length, voters, crashed: false };
  });
}

function trace(logs, leader, term) {
  const N = logs.length, majority = Math.floor(N / 2) + 1;
  const frames = [{ text: `Awal: ${N} server, mayoritas = ${majority}. ${leader === null ? "Tidak ada leader; hanya pemilihan yang dihitung." : `Leader server ${leader + 1}, term berjalan ${term}.`}`, focus: 0, commit: 0 }];
  let commit = 0;
  if (leader !== null) {
    const own = logs[leader].terms;
    for (let n = 1; n <= own.length; n++) {
      const holders = [];
      logs.forEach((l, j) => {
        if (!l.crashed && matches(own, l.terms, n)) holders.push(j + 1);
      });
      const enough = holders.length >= majority, current = own[n - 1] === term;
      if (enough && current) commit = n;
      let why;
      if (!enough) why = "belum mayoritas, jadi belum committed";
      else if (!current) why = `sudah mayoritas, tetapi berasal dari term ${own[n - 1]}, bukan term berjalan ${term}; entri ini baru committed bila entri term berjalan sesudahnya committed`;
      else why = "mayoritas dan berasal dari term berjalan, jadi committed beserta semua entri sebelumnya";
      frames.push({ text: `Index ${n} (term ${own[n - 1]}) ada di server ${holders.join(", ") || "-"} (${holders.length}/${N}): ${why}. Commit index sementara ${commit}.`, focus: n, commit });
    }
  }
  const el = electable(logs);
  const winners = el.map((e, i) => (e.canWin ? i + 1 : null)).filter(Boolean);
  frames.push({ text: `${leader === null ? "" : `Commit index akhir ${commit}. `}Server yang dapat memenangkan pemilihan: ${winners.length ? winners.join(", ") : "tidak ada"}.`, focus: 0, commit, final: true });
  return { frames, el, commit };
}

export function mount(root, ctx) {
  const { h, s } = ctx;
  const body = ctx.shell(root, {
    title: "Commit index dan pemilihan leader Raft",
    summary: "Hitung entri yang committed dan server yang dapat terpilih sebagai leader dari log beberapa server.",
    purpose: "Melatih aturan commit mayoritas, aturan commit hanya untuk entri term berjalan, dan pembatasan pemilihan berdasarkan log yang paling up to date.",
    algorithm: [
      "Untuk setiap index n pada log leader, hitung server yang menyimpan entri dengan index dan term yang sama (log matching property).",
      "Index n committed jika disimpan mayoritas server dan entrinya berasal dari term berjalan leader; semua entri sebelumnya ikut committed.",
      "Untuk setiap candidate, hitung server yang lognya tidak lebih up to date daripada log candidate; server itu bersedia memberi suara.",
      "Log dibandingkan dengan term terakhir lebih dahulu, lalu panjang log. Candidate menang jika suaranya mencapai mayoritas.",
    ],
    controls: [
      ["Contoh", "preset dari slide 18b yang mengisi semua input dan langsung menghitung."],
      ["Log server", `term setiap entri, dipisahkan spasi; log antarserver dipisahkan titik koma. 3–${MAX_SERVERS} server, 0–${MAX_ENTRIES} entri, term 1–99 yang tidak turun. Tulis x untuk server yang crash dan - untuk log kosong.`],
      ["Leader", "nomor server leader (1 sampai jumlah server), atau - jika tidak ada leader."],
      ["Term berjalan", "term leader saat ini, bilangan bulat 1–99; tidak boleh lebih kecil dari term terakhir log leader."],
    ],
    assumptions: [
      "Setiap server yang tidak crash dapat dihubungi dan memberi paling banyak satu suara pada term pemilihan.",
      "Server yang crash tidak dihitung sebagai pemegang replika maupun pemberi suara, tetapi tetap dihitung dalam jumlah server untuk menentukan mayoritas.",
      "Commit index dihitung hanya dari keadaan log yang diberikan; commit index yang pernah dicapai sebelumnya tidak diketahui demo.",
      "Command setiap entri tidak dimodelkan; dua entri dianggap sama bila index dan term-nya sama.",
    ],
  });

  const preset = h("select", { "data-role": "preset" }, ...Object.entries(PRESETS).map(([value, p]) => h("option", { value, text: p.label })));
  const logsIn = h("input", { type: "text" });
  const leaderIn = h("input", { type: "text" });
  const termIn = h("input", { type: "number", min: "1", max: "99" });
  const status = ctx.status();
  const error = ctx.errorBox();
  const empty = () => s("svg", { viewBox: "0 0 360 40", role: "img", "aria-label": "Log belum dihitung." });
  const diagram = ctx.diagram(empty(), "");
  const output = h("div");
  let state = null;

  const draw = (frame) => {
    const { logs } = state;
    const cell = 30, x0 = 70, rowH = 40;
    const maxLen = Math.max(1, ...logs.map((l) => l.terms.length));
    const W = x0 + maxLen * cell + 20, H = 30 + logs.length * rowH;
    const items = [];
    for (let n = 1; n <= maxLen; n++) {
      items.push(s("text", { x: x0 + (n - 1) * cell + cell / 2, y: 18, "text-anchor": "middle", "font-size": "11", fill: "currentColor", text: String(n) }));
    }
    logs.forEach((l, r) => {
      const y = 26 + r * rowH;
      items.push(s("text", { x: 8, y: y + 20, "font-size": "12", "font-weight": state.leader === r ? "700" : "400", fill: "currentColor", text: `S${r + 1}${state.leader === r ? " (L)" : ""}${l.crashed ? " x" : ""}` }));
      l.terms.forEach((t, k) => {
        const committed = state.leader !== null && k < frame.commit && matches(logs[state.leader].terms, l.terms, k + 1);
        const focus = frame.focus === k + 1;
        items.push(s("rect", { x: x0 + k * cell, y, width: cell, height: 28, fill: committed ? "currentColor" : "none", "fill-opacity": committed ? "0.15" : "0", stroke: "currentColor", "stroke-width": focus ? "3" : "1" }));
        items.push(s("text", { x: x0 + k * cell + cell / 2, y: y + 19, "text-anchor": "middle", "font-size": "12", "font-weight": committed ? "700" : "400", fill: "currentColor", text: String(t) }));
      });
    });
    const svg = s("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Log setiap server. Rincian ada pada teks di bawah gambar." }, ...items);
    const desc = logs.map((l, r) => `S${r + 1}: ${l.crashed ? "crash" : l.terms.join(" ") || "kosong"}`).join("; ");
    diagram.set(svg, `Angka adalah term entri; kotak tebal adalah index yang sedang diperiksa; kotak berarsir dan angka tebal adalah entri committed. ${desc}.`);
  };

  const render = (frame) => {
    status.set(frame.text);
    draw(frame);
    if (frame.final) {
      const rows = state.el.map((e, i) => {
        const l = state.logs[i], lt = last(l);
        return [`S${i + 1}`, l.crashed ? "crash" : `⟨${lt.t}, ${lt.i}⟩`, e.crashed ? "-" : e.voters.join(", "), e.crashed ? "-" : String(e.votes), e.canWin ? "dapat menang" : "tidak dapat"];
      });
      output.replaceChildren(h("p", { class: "demo-small", text: "Pemilihan leader: suara datang dari server yang lognya tidak lebih up to date daripada candidate." }), ctx.table(["Server", "⟨lastTerm, lastIndex⟩", "Pemberi suara", "Suara", "Hasil"], rows));
    } else {
      output.replaceChildren();
    }
  };
  const stepper = ctx.stepper(render);
  const clear = (text) => { stepper.clear(); error.hide(); output.replaceChildren(); diagram.set(empty(), ""); status.set(text); };
  const run = () => ctx.guard(error, () => {
    const logs = parseLogs(logsIn.value);
    const [term] = ctx.integers(termIn.value, 1, 99, [1, 1]);
    let leader = null;
    const lv = leaderIn.value.trim();
    if (lv !== "-") {
      const [ld] = ctx.integers(lv, 1, logs.length, [1, 1]);
      leader = ld - 1;
      if (logs[leader].crashed) throw new Error(`Leader server ${ld} ditandai crash; pilih server lain atau tulis -.`);
      const lt = last(logs[leader]).t;
      if (term < lt) throw new Error(`Term berjalan ${term} lebih kecil daripada term terakhir log leader (${lt}); term berjalan harus ≥ ${lt}.`);
    }
    const t = trace(logs, leader, term);
    state = { logs, leader, el: t.el };
    stepper.load(t.frames);
  });
  const fill = (key) => { const p = PRESETS[key]; logsIn.value = p.logs; leaderIn.value = p.leader; termIn.value = p.term; };

  preset.addEventListener("change", () => { fill(preset.value); run(); });
  const form = h("form", { novalidate: true },
    h("div", { class: "demo-controls" }, ctx.field("Contoh", preset), ctx.field("Log server (term per entri)", logsIn), ctx.field("Leader", leaderIn), ctx.field("Term berjalan", termIn)),
    ctx.actions("Hitung", () => { form.reset(); preset.value = "slide11"; fill("slide11"); clear("Belum dihitung."); }),
  );
  form.addEventListener("input", (event) => { if (event.target !== preset) clear("Input berubah. Hitung kembali."); });
  form.addEventListener("submit", (event) => { event.preventDefault(); run(); });
  fill("slide11");
  status.set("Belum dihitung.");
  body.append(form, error.el, h("section", { "aria-label": "Hasil" }, h("h3", { text: "Hasil" }), status.el, stepper.el, diagram.el, output));
}
