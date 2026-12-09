export const meta = { title: "Antrean Job" };

const MAX_FRAMES = 1000;
const QUEUE_BOXES = 12;

// Pola deterministik pengganti SUCCESS_RATE = 0,3 dengan tiga attempt: 21 job gagal pada attempt 1
// (mendekati 0,7 x 30), 15 job gagal juga pada attempt 2 (mendekati 0,49 x 30), dan 10 job gagal
// pada ketiga attempt (mendekati 0,343 x 30) sehingga masuk DLQ.
const E5_FAILURES = "1:3, 2:3, 4:3, 5:3, 7:3, 8:3, 10:3, 11:3, 13:3, 14:3, 16:2, 17:2, 19:2, 20:2, 22:2, 23:1, 25:1, 26:1, 28:1, 29:1, 30:1";

const PRESETS = {
  e1: { label: "Eksperimen 1: blocking 4 slot", requests: 30, rate: 10, workers: 4, duration: 1.5, arch: "blocking", failures: "", attempts: 3, backoff: [1, 5, 25] },
  e2: { label: "Eksperimen 2: queue 4 worker", requests: 30, rate: 10, workers: 4, duration: 1.5, arch: "queue", failures: "", attempts: 3, backoff: [1, 5, 25] },
  e4: { label: "Eksperimen 4: scale out 6 worker", requests: 30, rate: 10, workers: 6, duration: 1.5, arch: "queue", failures: "", attempts: 3, backoff: [1, 5, 25] },
  e5: { label: "Eksperimen 5: kegagalan, retry, dan DLQ", requests: 30, rate: 10, workers: 4, duration: 1.5, arch: "queue", failures: E5_FAILURES, attempts: 3, backoff: [1, 5, 25] },
};

// Waktu disimpan dalam milidetik bulat agar perbandingan waktu tidak terganggu pembulatan pecahan.
function seconds(ms) {
  let text = (ms / 1000).toFixed(3);
  while (text.endsWith("0")) text = text.slice(0, -1);
  if (text.endsWith(".")) text = text.slice(0, -1);
  return text.replace(".", ",");
}

function decimal(value) {
  return String(value).replace(".", ",");
}

function parseInteger(raw, label, min, max) {
  const text = String(raw).trim();
  const value = Number(text);
  if (text === "" || !Number.isInteger(value) || value < min || value > max) {
    throw new Error(`${label} harus bilangan bulat ${min}–${max}.`);
  }
  return value;
}

function parseHalfSeconds(raw, label, min, max) {
  const text = String(raw).trim().replace(",", ".");
  const value = Number(text);
  if (text === "" || !Number.isFinite(value) || value < min || value > max || !Number.isInteger(value * 2)) {
    throw new Error(`${label} harus ${decimal(min)}–${decimal(max)} detik dengan kelipatan 0,5.`);
  }
  return Math.round(value * 1000);
}

function parseFailures(raw, requests) {
  const failures = new Map();
  const tokens = raw.split(/[\s,;]+/).filter(Boolean);
  if (tokens.length > requests) throw new Error(`Pola kegagalan berisi ${tokens.length} butir, padahal jumlah request hanya ${requests}.`);
  for (let index = 0; index < tokens.length; index += 1) {
    const token = tokens[index];
    const match = /^(\d+)(?::(\d+))?$/.exec(token);
    if (!match) throw new Error(`Pola kegagalan butir ke-${index + 1} (${token}) tidak dikenali. Pakai nomor job, misalnya 5, atau nomor job:jumlah attempt gagal, misalnya 5:2.`);
    const job = Number(match[1]);
    const count = match[2] === undefined ? 1 : Number(match[2]);
    if (job < 1 || job > requests) throw new Error(`Pola kegagalan butir ke-${index + 1} (${token}): nomor job harus 1–${requests}.`);
    if (count < 1 || count > 4) throw new Error(`Pola kegagalan butir ke-${index + 1} (${token}): jumlah attempt gagal harus 1–4.`);
    if (failures.has(job)) throw new Error(`Pola kegagalan butir ke-${index + 1} (${token}): job ${job} sudah disebut sebelumnya.`);
    failures.set(job, count);
  }
  return failures;
}

function jobLabel(entry) {
  return `J${entry.job} a${entry.attempt}`;
}

// Menghitung seluruh trace sekali. p: requests, rate, workers, durationMs, arch, failures (Map), attempts, backoffMs.
function simulate(p) {
  const frames = [];
  const workers = [];
  for (let w = 0; w < p.workers; w += 1) workers.push(null);
  let queue = [];
  let delayed = [];
  const dlq = [];
  let completed = 0;
  let rejected = 0;
  let failed = 0;
  let attemptsUsed = 0;
  let lastResult = 0;
  let nextJob = 1;
  const workerName = p.arch === "queue" ? "worker" : "slot";

  const arrival = (job) => Math.round(((job - 1) * 1000) / p.rate);
  const failsOf = (job) => (p.failures.has(job) ? p.failures.get(job) : 0);
  const record = (t, text) => {
    if (frames.length >= MAX_FRAMES) throw new Error(`Trace melebihi ${MAX_FRAMES} langkah; kurangi jumlah request atau max attempts.`);
    const workerCopy = [];
    for (const run of workers) workerCopy.push(run ? { ...run } : null);
    frames.push({
      t, text, arch: p.arch, queue: queue.slice(), delayed: delayed.slice(), workers: workerCopy,
      completed, rejected, failed, dlq: dlq.slice(), arrived: nextJob - 1, requests: p.requests,
    });
  };

  record(0, p.arch === "queue"
    ? `Awal (t = 0 s): antrean kosong, ${p.workers} worker menganggur, ${p.requests} request akan tiba dengan laju ${p.rate} per detik.`
    : `Awal (t = 0 s): ${p.workers} slot kosong, tidak ada antrean, ${p.requests} request akan tiba dengan laju ${p.rate} per detik.`);

  for (;;) {
    let t = Infinity;
    if (nextJob <= p.requests) t = arrival(nextJob);
    for (const run of workers) {
      if (run && run.end < t) t = run.end;
    }
    for (const entry of delayed) {
      if (entry.readyAt < t) t = entry.readyAt;
    }
    if (t === Infinity) break;

    // 1. Attempt yang berakhir pada waktu t, urut nomor worker.
    for (let w = 0; w < workers.length; w += 1) {
      const run = workers[w];
      if (!run || run.end !== t) continue;
      workers[w] = null;
      const where = `${workerName} ${w + 1}`;
      if (run.attempt > failsOf(run.job)) {
        completed += 1;
        lastResult = t;
        record(t, p.arch === "queue"
          ? `t = ${seconds(t)} s: J${run.job} attempt ${run.attempt} selesai di ${where}; email terkirim. Total selesai ${completed}.`
          : `t = ${seconds(t)} s: request ${run.job} selesai di ${where}; client menerima 200. Total berhasil ${completed}.`);
      } else if (p.arch === "blocking") {
        failed += 1;
        lastResult = t;
        record(t, `t = ${seconds(t)} s: request ${run.job} gagal di ${where}; client langsung menerima error 500. Total gagal ${failed}.`);
      } else if (run.attempt >= p.attempts) {
        record(t, `t = ${seconds(t)} s: J${run.job} attempt ${run.attempt} gagal di ${where}; batas ${p.attempts} attempt sudah habis.`);
        dlq.push(run.job);
        lastResult = t;
        record(t, `t = ${seconds(t)} s: J${run.job} dipindahkan ke dead-letter queue. Isi DLQ ${dlq.length} job.`);
      } else {
        const readyAt = t + p.backoffMs[run.attempt - 1];
        delayed.push({ job: run.job, attempt: run.attempt + 1, readyAt });
        record(t, `t = ${seconds(t)} s: J${run.job} attempt ${run.attempt} gagal di ${where}; backoff ${seconds(readyAt - t)} s, job masuk antrean lagi pada t = ${seconds(readyAt)} s.`);
      }
    }

    // 2. Job yang backoff-nya berakhir pada waktu t masuk ekor antrean, urut waktu kegagalannya.
    const waiting = [];
    for (const entry of delayed) {
      if (entry.readyAt === t) {
        queue.push({ job: entry.job, attempt: entry.attempt });
        record(t, `t = ${seconds(t)} s: retry J${entry.job} masuk ekor antrean untuk attempt ${entry.attempt}. Panjang antrean ${queue.length}.`);
      } else {
        waiting.push(entry);
      }
    }
    delayed = waiting;

    // 3. Request yang tiba pada waktu t.
    while (nextJob <= p.requests && arrival(nextJob) === t) {
      const job = nextJob;
      nextJob += 1;
      if (p.arch === "queue") {
        queue.push({ job, attempt: 1 });
        record(t, `t = ${seconds(t)} s: request ${job} tiba; API membalas 202 dan J${job} masuk ekor antrean. Panjang antrean ${queue.length}.`);
      } else {
        const free = workers.indexOf(null);
        if (free === -1) {
          rejected += 1;
          lastResult = t;
          record(t, `t = ${seconds(t)} s: request ${job} tiba saat semua ${p.workers} slot penuh; client langsung menerima 503. Total 503: ${rejected}.`);
        } else {
          attemptsUsed += 1;
          workers[free] = { job, attempt: 1, start: t, end: t + p.durationMs };
          record(t, `t = ${seconds(t)} s: request ${job} tiba dan langsung dikerjakan di slot ${free + 1}; client menunggu sampai t = ${seconds(t + p.durationMs)} s.`);
        }
      }
    }

    // 4. Worker yang menganggur mengambil job dari kepala antrean (FIFO), urut nomor worker.
    if (p.arch === "queue") {
      for (let w = 0; w < workers.length && queue.length > 0; w += 1) {
        if (workers[w]) continue;
        const entry = queue.shift();
        attemptsUsed += 1;
        workers[w] = { job: entry.job, attempt: entry.attempt, start: t, end: t + p.durationMs };
        record(t, `t = ${seconds(t)} s: worker ${w + 1} mengambil J${entry.job} (attempt ${entry.attempt}) dari kepala antrean; selesai pada t = ${seconds(t + p.durationMs)} s.`);
      }
    }
  }

  const accepted = p.arch === "queue" ? p.requests : completed;
  return {
    frames,
    summary: { arch: p.arch, accepted, rejected, failed, completed, dlq: dlq.length, dlqJobs: dlq.slice(), attempts: attemptsUsed, lastResult },
  };
}

function describe(frame) {
  const parts = [`Waktu t = ${seconds(frame.t)} s; ${frame.arrived} dari ${frame.requests} request sudah tiba.`];
  if (frame.arch === "queue") {
    const items = [];
    for (const entry of frame.queue) items.push(jobLabel(entry));
    parts.push(`Antrean dari kepala ke ekor: ${items.length ? items.join(", ") : "kosong"}.`);
    const waits = [];
    for (const entry of frame.delayed) waits.push(`J${entry.job} untuk attempt ${entry.attempt} pada t = ${seconds(entry.readyAt)} s`);
    parts.push(`Menunggu backoff: ${waits.length ? waits.join("; ") : "tidak ada"}.`);
  } else {
    parts.push("Arsitektur blocking tidak punya antrean.");
  }
  const runs = [];
  for (let w = 0; w < frame.workers.length; w += 1) {
    const run = frame.workers[w];
    const name = frame.arch === "queue" ? `Worker ${w + 1}` : `Slot ${w + 1}`;
    runs.push(run ? `${name}: J${run.job} attempt ${run.attempt}, selesai t = ${seconds(run.end)} s` : `${name}: kosong`);
  }
  parts.push(`${runs.join("; ")}.`);
  if (frame.arch === "queue") {
    parts.push(`Selesai ${frame.completed}. DLQ ${frame.dlq.length}${frame.dlq.length ? ` (${frame.dlq.map((job) => `J${job}`).join(", ")})` : ""}.`);
  } else {
    parts.push(`Berhasil 200: ${frame.completed}. Ditolak 503: ${frame.rejected}. Gagal 500: ${frame.failed}.`);
  }
  return parts.join(" ");
}

export function mount(root, ctx) {
  const { h, s } = ctx;
  const body = ctx.shell(root, {
    title: "Antrean Job",
    summary: "Bandingkan arsitektur blocking dengan queue dan worker, termasuk retry dengan backoff dan dead-letter queue, pada beban yang sama.",
    purpose: "Memahami mengapa blocking menolak request saat slot penuh, mengapa queue menerima semua request tetapi menambah waktu tunggu, mengapa menambah worker mempercepat pengurasan antrean, dan bagaimana retry serta DLQ menangani job yang gagal.",
    algorithm: [
      "Request ke-i tiba pada waktu (i − 1) / laju kedatangan.",
      "Blocking: request yang tiba saat ada slot kosong langsung dikerjakan selama durasi job; request yang tiba saat semua slot penuh langsung menerima 503. Attempt yang gagal langsung menjadi error 500 tanpa retry.",
      "Queue: setiap request langsung menerima 202 dan job masuk ekor antrean; worker yang menganggur mengambil job dari kepala antrean (FIFO).",
      "Queue: attempt yang gagal dijadwalkan masuk ekor antrean lagi setelah backoff sesuai nomor attempt berikutnya; job yang gagal pada attempt ke-max attempts dipindahkan ke dead-letter queue.",
      "Setiap kejadian (tiba, masuk antrean, mulai, selesai, gagal, retry, DLQ) menjadi satu langkah trace; ringkasan dihitung dari akhir trace.",
    ],
    controls: [
      ["Contoh", "preset eksperimen dari catatan yang mengisi semua input dan langsung menghitung."],
      ["Jumlah request", "banyaknya pengguna yang mengklik Generate; bilangan bulat 1–60."],
      ["Laju kedatangan", "request per detik; bilangan bulat 1–20. Nilai 10 berarti request tiba tiap 0,1 s."],
      ["Jumlah worker atau slot", "kapasitas Service B (WORKER_REPLICAS × WORKER_CONCURRENCY); bilangan bulat 1–10."],
      ["Durasi job", "waktu satu attempt, dalam detik; 0,5–10 dengan kelipatan 0,5."],
      ["Arsitektur", "blocking (client menunggu) atau queue (202 lalu worker)."],
      ["Pola kegagalan", "daftar nomor job yang attempt awalnya gagal, dipisahkan koma. Tulis 5 bila hanya attempt 1 yang gagal, atau 5:2 bila attempt 1 dan 2 gagal (1–4 attempt). Kosongkan bila tidak ada kegagalan."],
      ["Max attempts", "batas attempt per job sebelum masuk DLQ (JOB_ATTEMPTS); bilangan bulat 1–4. Nilai 1 berarti tanpa retry."],
      ["Backoff sebelum attempt 2, 3, dan 4", "jeda sejak attempt gagal sampai job masuk antrean lagi, dalam detik; 0–60 dengan kelipatan 0,5."],
      ["Posisi langkah", "tombol Sebelumnya/Berikutnya, slider, atau panah kiri/kanan."],
      ["J5 a2", "notasi job 5 pada attempt 2 di gambar dan teks."],
    ],
    assumptions: [
      "Semua angka deterministik; kegagalan hanya terjadi pada job dan attempt yang disebut dalam pola kegagalan, tanpa unsur acak.",
      "Waktu dihitung dalam milidetik bulat; waktu tiba dibulatkan ke milidetik terdekat, misalnya laju 16 per detik memberi jarak 62,5 ms yang dibulatkan menjadi 63 ms.",
      "Durasi setiap attempt sama dan tidak bergantung pada urutan; ukuran laporan 500 baris dari catatan menghasilkan 1,5 s.",
      "Pada waktu yang sama, urutan pemrosesannya: attempt yang berakhir (urut nomor worker), retry yang backoff-nya berakhir (urut waktu kegagalan), request yang tiba, lalu worker menganggur mengambil job (urut nomor worker). Akibatnya slot yang kosong tepat saat request tiba dapat langsung dipakai.",
      "Blocking tidak memakai retry, max attempts, dan backoff; attempt yang gagal langsung menjadi error 500.",
      "Queue tidak dibatasi panjangnya, dan response 202 dianggap instan.",
      "Waktu hasil terakhir adalah saat response atau email terakhir: pada blocking termasuk response 503 dan 500, pada queue saat job terakhir selesai atau masuk DLQ.",
      "Preset eksperimen 5 mengganti SUCCESS_RATE = 0,3 dengan pola tetap yang mendekati nilai harapannya: 21 job gagal pada attempt 1, 15 job gagal juga pada attempt 2, dan 10 job gagal pada ketiga attempt.",
      `Trace dibatasi ${MAX_FRAMES} langkah.`,
    ],
  });

  const preset = h("select", { "data-role": "preset" }, ...Object.entries(PRESETS).map(([value, item]) => h("option", { value, text: item.label })));
  const requests = h("input", { type: "number", min: "1", max: "60", step: "1" });
  const rate = h("input", { type: "number", min: "1", max: "20", step: "1" });
  const workers = h("input", { type: "number", min: "1", max: "10", step: "1" });
  const duration = h("input", { type: "number", min: "0.5", max: "10", step: "0.5" });
  const arch = h("select", null, h("option", { value: "blocking", text: "Blocking (client menunggu)" }), h("option", { value: "queue", text: "Queue (202 lalu worker)" }));
  const failures = h("input", { type: "text" });
  const attempts = h("input", { type: "number", min: "1", max: "4", step: "1" });
  const backoff = [];
  for (let i = 0; i < 3; i += 1) backoff.push(h("input", { type: "number", min: "0", max: "60", step: "0.5" }));
  const status = ctx.status();
  const error = ctx.errorBox();
  const empty = () => s("svg", { viewBox: "0 0 640 40", role: "img", "aria-label": "Belum ada hasil." });
  const diagram = ctx.diagram(empty(), "");
  const summaryBox = h("div");

  const box = (x, y, width, label, dashed) => s("g", null,
    s("rect", { x, y, width, height: 26, rx: 4, fill: "none", stroke: "currentColor", "stroke-width": dashed ? 1 : 1.5, "stroke-dasharray": dashed ? "4 3" : null }),
    s("text", { x: x + width / 2, y: y + 17, "text-anchor": "middle", "font-size": 12, fill: "currentColor", text: label }));

  const draw = (frame) => {
    const nodes = [];
    let y = 20;
    nodes.push(s("text", { x: 10, y, "font-size": 14, "font-weight": "bold", fill: "currentColor", text: `t = ${seconds(frame.t)} s · ${frame.arrived}/${frame.requests} request tiba` }));
    y += 22;
    if (frame.arch === "queue") {
      nodes.push(s("text", { x: 10, y, "font-size": 12, fill: "currentColor", text: `Antrean (kepala di kiri), ${frame.queue.length} job:` }));
      y += 8;
      if (frame.queue.length === 0) nodes.push(box(10, y, 90, "kosong", true));
      const shown = Math.min(frame.queue.length, QUEUE_BOXES);
      for (let i = 0; i < shown; i += 1) nodes.push(box(10 + i * 50, y, 46, jobLabel(frame.queue[i]), false));
      if (frame.queue.length > QUEUE_BOXES) nodes.push(s("text", { x: 10 + QUEUE_BOXES * 50, y: y + 17, "font-size": 12, fill: "currentColor", text: `+${frame.queue.length - QUEUE_BOXES}` }));
      y += 44;
      const waits = [];
      for (const entry of frame.delayed) waits.push(`J${entry.job}→a${entry.attempt} @${seconds(entry.readyAt)} s`);
      let waitText = waits.slice(0, 5).join(", ");
      if (waits.length > 5) waitText += `, +${waits.length - 5}`;
      nodes.push(s("text", { x: 10, y, "font-size": 12, fill: "currentColor", text: `Menunggu backoff: ${waits.length ? waitText : "tidak ada"}` }));
      y += 18;
    } else {
      nodes.push(s("text", { x: 10, y, "font-size": 12, fill: "currentColor", text: "Tidak ada antrean: request yang tiba saat semua slot penuh langsung ditolak 503." }));
      y += 18;
    }
    for (let w = 0; w < frame.workers.length; w += 1) {
      const run = frame.workers[w];
      const name = frame.arch === "queue" ? `Worker ${w + 1}` : `Slot ${w + 1}`;
      nodes.push(s("text", { x: 10, y: y + 17, "font-size": 12, fill: "currentColor", text: name }));
      nodes.push(box(90, y, 300, run ? `${jobLabel(run)} · ${seconds(run.start)}–${seconds(run.end)} s` : "kosong", !run));
      y += 32;
    }
    y += 10;
    const counters = frame.arch === "queue"
      ? `Selesai: ${frame.completed} · DLQ: ${frame.dlq.length}`
      : `Berhasil 200: ${frame.completed} · Ditolak 503: ${frame.rejected} · Gagal 500: ${frame.failed}`;
    nodes.push(s("text", { x: 10, y, "font-size": 13, "font-weight": "bold", fill: "currentColor", text: counters }));
    if (frame.arch === "queue" && frame.dlq.length) {
      y += 18;
      let dlqText = frame.dlq.slice(0, 15).map((job) => `J${job}`).join(", ");
      if (frame.dlq.length > 15) dlqText += `, +${frame.dlq.length - 15}`;
      nodes.push(s("text", { x: 10, y, "font-size": 12, fill: "currentColor", text: `Isi DLQ: ${dlqText}` }));
    }
    const height = y + 14;
    return s("svg", { viewBox: `0 0 660 ${height}`, role: "img", "aria-label": `Keadaan sistem pada t = ${seconds(frame.t)} s. Rincian ada pada teks di bawah gambar.` }, ...nodes);
  };

  const stepper = ctx.stepper((frame) => { status.set(frame.text); diagram.set(draw(frame), describe(frame)); });

  const showSummary = (sum) => {
    const queueMode = sum.arch === "queue";
    const rows = [
      [queueMode ? "Request diterima (202)" : "Request berhasil (200)", String(sum.accepted)],
      ["Request ditolak (503)", String(sum.rejected)],
      ["Request gagal (500)", queueMode ? "tidak berlaku (queue)" : String(sum.failed)],
      ["Job selesai (email terkirim)", String(sum.completed)],
      ["Job di DLQ", queueMode ? `${sum.dlq}${sum.dlq ? ` (${sum.dlqJobs.map((job) => `J${job}`).join(", ")})` : ""}` : "tidak berlaku (blocking)"],
      ["Total attempt", String(sum.attempts)],
      ["Waktu hasil terakhir", `${seconds(sum.lastResult)} s`],
    ];
    summaryBox.replaceChildren(h("h4", { text: "Ringkasan akhir" }), ctx.table(["Besaran", "Nilai"], rows));
  };

  const clear = (text) => { stepper.clear(); error.hide(); status.set(text); diagram.set(empty(), ""); summaryBox.replaceChildren(); };

  const run = () => {
    const ok = compute();
    if (!ok) {
      stepper.clear();
      diagram.set(empty(), "");
      summaryBox.replaceChildren();
      status.set("Input tidak valid. Perbaiki input lalu simulasikan kembali.");
    }
  };

  const compute = () => ctx.guard(error, () => {
    const n = parseInteger(requests.value, "Jumlah request", 1, 60);
    const params = {
      requests: n,
      rate: parseInteger(rate.value, "Laju kedatangan", 1, 20),
      workers: parseInteger(workers.value, "Jumlah worker atau slot", 1, 10),
      durationMs: parseHalfSeconds(duration.value, "Durasi job", 0.5, 10),
      arch: arch.value === "queue" ? "queue" : "blocking",
      failures: parseFailures(failures.value, n),
      attempts: parseInteger(attempts.value, "Max attempts", 1, 4),
      backoffMs: [],
    };
    for (let i = 0; i < 3; i += 1) params.backoffMs.push(parseHalfSeconds(backoff[i].value, `Backoff sebelum attempt ${i + 2}`, 0, 60));
    const result = simulate(params);
    stepper.load(result.frames);
    showSummary(result.summary);
  });

  const fill = (key) => {
    const p = PRESETS[key];
    requests.value = String(p.requests);
    rate.value = String(p.rate);
    workers.value = String(p.workers);
    duration.value = String(p.duration);
    arch.value = p.arch;
    failures.value = p.failures;
    attempts.value = String(p.attempts);
    for (let i = 0; i < 3; i += 1) backoff[i].value = String(p.backoff[i]);
  };
  fill("e1");

  preset.addEventListener("change", () => { fill(preset.value); run(); });
  const form = h("form", { novalidate: true },
    h("div", { class: "demo-controls" },
      ctx.field("Contoh", preset),
      ctx.field("Jumlah request (1–60)", requests),
      ctx.field("Laju kedatangan per detik (1–20)", rate),
      ctx.field("Jumlah worker atau slot (1–10)", workers),
      ctx.field("Durasi job, detik (0,5–10)", duration),
      ctx.field("Arsitektur", arch),
      ctx.field("Pola kegagalan (misalnya 3, 7:2)", failures),
      ctx.field("Max attempts (1–4)", attempts),
      ctx.field("Backoff sebelum attempt 2, detik", backoff[0]),
      ctx.field("Backoff sebelum attempt 3, detik", backoff[1]),
      ctx.field("Backoff sebelum attempt 4, detik", backoff[2]),
    ),
    ctx.actions("Simulasikan", () => { form.reset(); preset.value = "e1"; fill("e1"); clear("Belum dihitung."); }),
  );
  const changed = (event) => { if (event.target !== preset) clear("Input berubah. Simulasikan kembali."); };
  form.addEventListener("input", changed);
  form.addEventListener("change", changed);
  form.addEventListener("submit", (event) => { event.preventDefault(); run(); });
  body.append(form, error.el, h("section", { "aria-label": "Hasil" }, h("h3", { text: "Hasil" }), status.el, stepper.el, diagram.el, summaryBox));
}
