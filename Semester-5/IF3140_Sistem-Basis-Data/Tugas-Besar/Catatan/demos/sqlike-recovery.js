export const meta = { title: "Recovery FRM SQLike" };

const PRESETS = {
  uncommitted: { label: "Driver uncommitted-flushed (undo, steal)", schedule: "U1(A1=10); U2(A2=300); U1(A1=20); I1(A5=42); D1(A3); C2; F; U3(L1=1); F(L)" },
  committed: { label: "Driver committed-not-flushed (redo, no-force)", schedule: "U1(A1=150); I1(A5=42); C1; D2(A2); U2(L1=450); C2; U3(A3=80); U3(A3=95.5); C3" },
  aborted: { label: "Driver aborted-and-committed (ABORT persisten)", schedule: "U1(A1=200); C1; U2(A1=999); D2(A2); I2(A5=5); F; A2; U3(A4=900); C3; U4(A3=0)" },
  checkpoint: { label: "Driver checkpoint-recovery (mulai dari checkpoint)", schedule: "U1(A1=111); U1(L2=60); C1; CK; U2(A2=222); C2; D3(A4); F(A)" },
  timeout: { label: "Checkpoint gagal karena transaksi aktif", schedule: "U1(A1=7); CK; C1; CK; U2(A2=1); F" },
};

const MAX_OPS = 40;
const INITIAL = { A1: 100, A2: 250.5, A3: 75.25, A4: 1000, L1: 500, L2: 120 };
const ABSENT = null;

const fmt = (v) => (v === ABSENT ? "tidak ada" : String(v));
const table = (rec) => rec[0];
const tableName = (t) => (t === "A" ? "account" : "loan");

function parseSchedule(raw) {
  const tokens = raw.split(/[\s;,]+/).filter(Boolean);
  if (tokens.length < 1 || tokens.length > MAX_OPS) throw new Error(`Schedule harus berisi 1–${MAX_OPS} operasi.`);
  return tokens.map((token, index) => {
    const at = `Operasi ke-${index + 1} (${token})`;
    const upper = token.toUpperCase();
    if (upper === "CK") return { kind: "CK" };
    if (upper === "F") return { kind: "F", table: "" };
    const flush = /^F\(([AL])\)$/.exec(upper);
    if (flush) return { kind: "F", table: flush[1] };
    const end = /^([CA])([1-9])$/.exec(upper);
    if (end) return { kind: end[1], tx: Number(end[2]) };
    const del = /^D([1-9])\(([AL][1-9])\)$/.exec(upper);
    if (del) return { kind: "D", tx: Number(del[1]), rec: del[2] };
    const write = /^([UI])([1-9])\(([AL][1-9])=(-?\d{1,7}(?:\.\d{1,2})?)\)$/.exec(upper);
    if (write) return { kind: write[1], tx: Number(write[2]), rec: write[3], value: Number(write[4]) };
    throw new Error(`${at} tidak dikenali. Pakai U1(A1=150), I1(A5=42), D1(A3), C1, A1, F, F(A), F(L), atau CK. Record A1–A9 atau L1–L9, nilai paling banyak 7 digit dan 2 desimal.`);
  });
}

function describe(r) {
  if (r.type === "CHECKPOINT") return { tx: "-", info: `flushedThroughLSN = ${r.flushed}` };
  if (r.type === "BEGIN" || r.type === "COMMIT" || r.type === "ABORT") return { tx: `T${r.tx}`, info: "" };
  if (r.type === "COMPENSATION") return { tx: `T${r.tx}`, info: `${r.rec}: tulis ${fmt(r.after)} (undo LSN ${r.undoOf})` };
  return { tx: `T${r.tx}`, info: `${r.rec}: ${fmt(r.before)} -> ${fmt(r.after)}` };
}

function snapshot(state, extra) {
  return { log: state.log.slice(), buffer: { ...state.buffer }, disk: { ...state.disk }, lost: Boolean(extra && extra.lost) };
}

// Normal operation: every append is forced at once (LogManager.append calls force), so the log is
// always durable; only the buffer can be lost.
function runSchedule(ops) {
  const state = { log: [], buffer: { ...INITIAL }, disk: { ...INITIAL }, lsn: 0 };
  const frames = [];
  const active = new Set();
  const finished = new Set();
  const owner = {};
  const append = (r) => { state.lsn += 1; const rec = { lsn: state.lsn, ...r }; state.log.push(rec); return rec; };
  const push = (text) => frames.push({ phase: "Normal", text, ...snapshot(state) });

  append({ type: "CHECKPOINT", flushed: 0 });
  push("Startup pertama: recover() tidak menemukan checkpoint, lalu membuat checkpoint dasar pada LSN 1 sebagai snapshot awal.");

  const flushTable = (t) => {
    for (const rec of Object.keys({ ...state.buffer, ...state.disk })) {
      if (!t || table(rec) === t) state.disk[rec] = rec in state.buffer ? state.buffer[rec] : ABSENT;
    }
  };

  ops.forEach((op, index) => {
    const at = `Operasi ke-${index + 1}`;
    if (op.kind === "CK") {
      if (active.size) {
        push(`CK: checkpoint menahan BEGIN baru lalu menunggu ${[...active].sort().map((t) => `T${t}`).join(", ")} selesai. Batas tunggu habis, sehingga checkpoint gagal tanpa flush dan tanpa catatan CHECKPOINT, lalu transaksi dilayani lagi.`);
        return;
      }
      const flushed = state.lsn;
      flushTable("");
      const r = append({ type: "CHECKPOINT", flushed });
      push(`CK: tidak ada transaksi aktif. Log persisten sampai LSN ${flushed}, semua halaman ditulis ke disk, snapshot dibuat, lalu CHECKPOINT ditulis paling akhir pada LSN ${r.lsn}.`);
      return;
    }
    if (op.kind === "F") {
      flushTable(op.table);
      push(`${op.table ? `F(${op.table})` : "F"}: SM menulis halaman ${op.table ? tableName(op.table) : "semua tabel"} ke disk. Sebelumnya SM memanggil ensureDurable(pageLSN); karena setiap catatan sudah di-force saat ditulis, panggilan itu langsung lolos.`);
      return;
    }
    const t = op.tx;
    if (finished.has(t)) throw new Error(`${at}: T${t} sudah selesai. ID transaksi tidak boleh dipakai ulang.`);
    if (op.kind === "C" || op.kind === "A") {
      if (!active.has(t)) throw new Error(`${at}: T${t} belum memiliki perubahan atau BEGIN, sehingga tidak dapat ${op.kind === "C" ? "commit" : "abort"}.`);
      if (op.kind === "C") {
        const r = append({ type: "COMMIT", tx: t });
        push(`C${t}: COMMIT ditulis dan di-force pada LSN ${r.lsn}. Baru setelah itu CCM melaporkan COMMITTED. Halaman data tidak wajib ditulis (no-force).`);
      } else {
        const changes = state.log.filter((r) => r.tx === t && (r.type === "INSERT" || r.type === "UPDATE" || r.type === "DELETE")).reverse();
        for (const c of changes) {
          const clr = append({ type: "COMPENSATION", tx: t, rec: c.rec, after: c.before, undoOf: c.lsn });
          if (c.before === ABSENT) delete state.buffer[c.rec]; else state.buffer[c.rec] = c.before;
          push(`A${t}: rollback membaca log T${t} mundur. COMPENSATION LSN ${clr.lsn} untuk LSN ${c.lsn} di-force dahulu, lalu SM menulis before-image ${c.rec} = ${fmt(c.before)} di buffer.`);
        }
        const r = append({ type: "ABORT", tx: t });
        push(`A${t}: semua perubahan sudah memiliki COMPENSATION, sehingga ABORT boleh ditulis pada LSN ${r.lsn}. CCM baru melepas lock setelah ini.`);
      }
      for (const rec of Object.keys(owner)) if (owner[rec] === t) delete owner[rec];
      active.delete(t);
      finished.add(t);
      return;
    }
    if (owner[op.rec] && owner[op.rec] !== t) throw new Error(`${at}: ${op.rec} sedang ditulis T${owner[op.rec]} yang belum selesai. Locking ketat membuat T${t} menunggu, jadi urutan ini tidak mungkin terjadi.`);
    const exists = op.rec in state.buffer;
    if (op.kind === "I" && exists) throw new Error(`${at}: ${op.rec} sudah ada, sehingga tidak dapat di-INSERT.`);
    if (op.kind !== "I" && !exists) throw new Error(`${at}: ${op.rec} tidak ada, sehingga tidak dapat di-${op.kind === "U" ? "UPDATE" : "DELETE"}.`);
    if (!active.has(t)) {
      const b = append({ type: "BEGIN", tx: t });
      active.add(t);
      push(`T${t} dimulai: CCM memanggil logBegin dan BEGIN di-force pada LSN ${b.lsn}.`);
    }
    const before = exists ? state.buffer[op.rec] : ABSENT;
    const after = op.kind === "D" ? ABSENT : op.value;
    const type = op.kind === "U" ? "UPDATE" : op.kind === "I" ? "INSERT" : "DELETE";
    const r = append({ type, tx: t, rec: op.rec, before, after });
    if (after === ABSENT) delete state.buffer[op.rec]; else state.buffer[op.rec] = after;
    owner[op.rec] = t;
    push(`${type} T${t} pada ${op.rec}: catatan LSN ${r.lsn} (before ${fmt(before)}, after ${fmt(after)}) di-force lebih dahulu, baru perubahan diterapkan ke buffer dengan pageLSN ${r.lsn}.`);
  });
  return { state, frames };
}

// Startup recovery, following RecoveryAnalyzer and RecoveryManager: analysis, undo (newest first),
// redo of committed changes (oldest first), ABORT for unfinished transactions, then flushAll.
function recover(state) {
  const frames = [];
  const log = state.log.map((r) => ({ ...r }));
  const buffer = { ...state.disk };
  const disk = { ...state.disk };
  let lsn = state.lsn;
  const push = (phase, text) => frames.push({ phase, text, log: log.slice(), buffer: { ...buffer }, disk: { ...disk }, lost: false });
  frames.push({ phase: "Crash", text: "Crash (kill -9): isi buffer hilang. Yang tersisa hanya log persisten dan halaman yang sudah ditulis ke disk. Server baru memanggil recover() sebelum menerima transaksi.", log: log.slice(), buffer: {}, disk: { ...disk }, lost: true });

  const committed = new Set(), aborted = new Set(), seen = new Set();
  for (const r of log) {
    if (r.tx === undefined) continue;
    seen.add(r.tx);
    if (r.type === "COMMIT") committed.add(r.tx);
    if (r.type === "ABORT") aborted.add(r.tx);
  }
  const unfinished = [...seen].filter((t) => !committed.has(t) && !aborted.has(t)).sort((a, b) => a - b);
  let start = 1, ckLsn = null;
  for (let i = log.length - 1; i >= 0; i--) if (log[i].type === "CHECKPOINT") { ckLsn = log[i].lsn; start = log[i].flushed + 1; break; }
  const isChange = (r) => r.type === "INSERT" || r.type === "UPDATE" || r.type === "DELETE";
  const list = (s) => (s.length ? s.map((t) => `T${t}`).join(", ") : "tidak ada");
  push("Analisis", `Committed: ${list([...committed].sort())}. Pembatalan selesai: ${list([...aborted].sort())}. Belum selesai: ${list(unfinished)}. Checkpoint terakhir LSN ${ckLsn}, sehingga pemrosesan mulai dari LSN ${start}.`);

  const clrOf = {};
  for (const r of log) if (r.type === "COMPENSATION") clrOf[r.undoOf] = r;
  const undo = log.filter((r) => isChange(r) && r.lsn >= start && !committed.has(r.tx)).sort((a, b) => b.lsn - a.lsn);
  const redo = log.filter((r) => isChange(r) && r.lsn >= start && committed.has(r.tx)).sort((a, b) => a.lsn - b.lsn);
  if (!undo.length) push("Undo", "Tidak ada perubahan transaksi aborted atau belum selesai setelah titik awal, sehingga fase undo kosong.");
  for (const r of undo) {
    let clr = clrOf[r.lsn];
    let note = `COMPENSATION LSN ${clr ? clr.lsn : "-"} sudah ada, jadi dipakai ulang tanpa catatan baru`;
    if (!clr && unfinished.includes(r.tx)) {
      lsn += 1;
      clr = { lsn, type: "COMPENSATION", tx: r.tx, rec: r.rec, after: r.before, undoOf: r.lsn };
      log.push(clr);
      clrOf[r.lsn] = clr;
      note = `COMPENSATION baru LSN ${clr.lsn} di-force dahulu`;
    }
    if (r.before === ABSENT) delete buffer[r.rec]; else buffer[r.rec] = r.before;
    push("Undo", `Undo LSN ${r.lsn} (T${r.tx}, ${r.type}): ${note}, lalu ${r.rec} = ${fmt(r.before)}.`);
  }
  if (!redo.length) push("Redo", "Tidak ada perubahan transaksi committed setelah titik awal, sehingga fase redo kosong.");
  for (const r of redo) {
    if (r.after === ABSENT) delete buffer[r.rec]; else buffer[r.rec] = r.after;
    push("Redo", `Redo LSN ${r.lsn} (T${r.tx}, ${r.type}): tulis after-image ${r.rec} = ${fmt(r.after)}.`);
  }
  for (const t of unfinished) {
    lsn += 1;
    log.push({ lsn, type: "ABORT", tx: t });
    push("Finalisasi", `T${t} belum selesai saat crash, sehingga ABORT ditulis pada LSN ${lsn}.`);
  }
  for (const rec of Object.keys({ ...buffer, ...disk })) disk[rec] = rec in buffer ? buffer[rec] : ABSENT;
  push("Selesai", "flushAll: hasil recovery ditulis ke disk melalui SM. Restart berikutnya mengulang langkah yang sama dan menghasilkan data yang identik.");
  return frames;
}

export function mount(root, ctx) {
  const { h } = ctx;
  const body = ctx.shell(root, {
    title: "Recovery FRM SQLike",
    summary: "Jalankan schedule transaksi, lihat isi WAL, buffer, dan disk, lalu ikuti crash recovery dengan urutan yang sama seperti RecoveryManager SQLike.",
    purpose: "Memahami mengapa steal memerlukan undo, no-force memerlukan redo, dan bagaimana COMPENSATION, ABORT, serta checkpoint dipakai saat startup.",
    algorithm: [
      "Startup pertama menulis checkpoint dasar pada LSN 1.",
      "Operasi pertama transaksi menulis BEGIN; setiap INSERT, UPDATE, dan DELETE menulis catatan dengan before-image dan after-image yang di-force sebelum buffer berubah.",
      "COMMIT di-force tanpa menulis halaman data. ABORT saat operasi normal menulis COMPENSATION untuk setiap perubahan dari yang terbaru, mengembalikan before-image, lalu menulis ABORT.",
      "F menulis halaman ke disk. CK membuat checkpoint quiescent hanya jika tidak ada transaksi aktif.",
      "Crash menghapus buffer. Analisis membagi transaksi menjadi committed, pembatalan selesai, dan belum selesai, lalu mulai dari flushedThroughLSN + 1 checkpoint terakhir.",
      "Undo semua perubahan non-committed dari LSN terbesar (COMPENSATION baru hanya untuk transaksi belum selesai), redo perubahan committed dari LSN terkecil, tulis ABORT untuk transaksi belum selesai, lalu flushAll.",
    ],
    controls: [
      ["Contoh", "preset yang meniru skenario driver FRM dan langsung menghitung."],
      ["Schedule", `U1(A1=150) update, I1(A5=42) insert, D1(A3) delete, C1 commit, A1 abort, F atau F(A) atau F(L) flush halaman, CK checkpoint. Transaksi 1–9, record A1–A9 (tabel account) dan L1–L9 (tabel loan), paling banyak ${MAX_OPS} operasi. Crash terjadi setelah operasi terakhir.`],
      ["Posisi langkah", "tombol Sebelumnya/Berikutnya, slider, atau panah kiri/kanan."],
    ],
    assumptions: [
      "Data awal sama dengan fixture driver: A1 = 100, A2 = 250.5, A3 = 75.25, A4 = 1000, L1 = 500, L2 = 120, dan A5 tidak ada. Setiap record hanya diwakili satu nilai.",
      "Satu tabel dianggap satu halaman, sehingga F(A) menulis semua record tabel account ke disk.",
      "Konflik diperiksa per record seperti driver yang memakai MockCCM. Server asli mengunci per tabel, sehingga lebih ketat.",
      "Checkpoint yang menemukan transaksi aktif langsung dianggap gagal karena batas tunggu habis.",
      "ABORT untuk beberapa transaksi belum selesai ditulis menurut txId terkecil.",
    ],
  });

  const preset = h("select", { "data-role": "preset" }, ...Object.entries(PRESETS).map(([value, p]) => h("option", { value, text: p.label })));
  const schedule = h("input", { type: "text", value: PRESETS.uncommitted.schedule });
  const status = ctx.status();
  const error = ctx.errorBox();
  const output = h("div");

  const render = (frame) => {
    status.set(`${frame.phase}: ${frame.text}`);
    const logRows = frame.log.map((r) => { const d = describe(r); return [String(r.lsn), d.tx === "-" ? r.type : `${r.type} ${d.tx}`, d.info]; });
    const recs = Object.keys({ ...INITIAL, ...frame.buffer, ...frame.disk }).sort();
    const dataRows = recs.map((rec) => [rec, frame.lost ? "hilang" : fmt(rec in frame.buffer ? frame.buffer[rec] : ABSENT), fmt(rec in frame.disk ? frame.disk[rec] : ABSENT)]);
    output.replaceChildren(
      h("h4", { text: "Write-ahead log (persisten)" }), ctx.table(["LSN", "Catatan", "Isi"], logRows),
      h("h4", { text: "Data" }), ctx.table(["Record", "Buffer", "Disk"], dataRows),
    );
  };
  const stepper = ctx.stepper(render);
  const clear = (text) => { stepper.clear(); error.hide(); output.replaceChildren(); status.set(text); };
  const run = () => ctx.guard(error, () => {
    const result = runSchedule(parseSchedule(schedule.value));
    stepper.load([...result.frames, ...recover(result.state)]);
  });

  preset.addEventListener("change", () => { schedule.value = PRESETS[preset.value].schedule; run(); });
  const form = h("form", { novalidate: true },
    h("div", { class: "demo-controls" }, ctx.field("Contoh", preset), ctx.field("Schedule (crash setelah operasi terakhir)", schedule)),
    ctx.actions("Jalankan", () => { form.reset(); preset.value = "uncommitted"; schedule.value = PRESETS.uncommitted.schedule; clear("Belum dihitung."); }),
  );
  form.addEventListener("input", (event) => { if (event.target !== preset) clear("Input berubah. Jalankan kembali."); });
  form.addEventListener("submit", (event) => { event.preventDefault(); run(); });
  body.append(form, error.el, h("section", { "aria-label": "Hasil" }, h("h3", { text: "Hasil" }), status.el, stepper.el, output));
}
