export const meta = { title: "Sinkronisasi physical clock" };

const PRESETS = {
  uas2020: { label: "UAS 2020/2021 no. 7 (Cristian)", mode: "cristian", times: "7:08:15.100, 7:08:15.900, 7:09:25.300", extra: "0" },
  uas2025: { label: "UAS 2025/2026 Q4 (NTP, ms)", mode: "ntp", times: "18, 24, 27, 25", extra: "" },
  uas2024: { label: "UAS 2024/2025 Q2 (NTP, T4 dikoreksi)", mode: "ntp", times: "07:01:00.020, 07:01:00.500, 07:01:00.600, 07:01:01.020", extra: "" },
  slide: { label: "Slide 16 hlm. 22 (Berkeley)", mode: "berkeley", times: "3:00, 3:25, 2:50", extra: "60" },
  uas2021: { label: "UAS 2021/2022 no. 5 (Berkeley)", mode: "berkeley", times: "05:35, 05:30, 05:25, 09:30", extra: "60" },
};

const MODES = {
  cristian: { times: "T0, T1, Tserver", extra: "Tmin (opsional)" },
  ntp: { times: "T1, T2, T3, T4", extra: "tidak dipakai" },
  berkeley: { times: "master, slave 1, slave 2, ...", extra: "ambang outlier dalam menit" },
};

function parseTime(token, index) {
  const raw = token.trim();
  if (/^-?\d+(\.\d+)?$/.test(raw)) return { ms: Number(raw), clock: false };
  const m = /^(\d{1,2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?$/.exec(raw);
  if (!m) throw new Error(`Waktu ke-${index + 1} (${raw}) tidak dikenali. Pakai 7:08:15.100, 05:35, atau angka milidetik.`);
  const [, h, mi, s = "0", frac = "0"] = m;
  if (Number(mi) > 59 || Number(s) > 59) throw new Error(`Waktu ke-${index + 1} (${raw}): menit dan detik harus 00–59.`);
  const ms = ((Number(h) * 60 + Number(mi)) * 60 + Number(s)) * 1000 + Number(frac.padEnd(3, "0"));
  return { ms, clock: true, seconds: m[3] !== undefined };
}

function parseTimes(raw, count) {
  const items = raw.split(/[,;]+/).map((t) => t.trim()).filter(Boolean);
  if (count[0] === count[1] && items.length !== count[0]) throw new Error(`Masukkan tepat ${count[0]} waktu, dipisahkan koma.`);
  if (items.length < count[0] || items.length > count[1]) throw new Error(`Masukkan ${count[0]}–${count[1]} waktu, dipisahkan koma.`);
  const parsed = items.map(parseTime);
  if (new Set(parsed.map((p) => p.clock)).size > 1) throw new Error("Semua waktu harus memakai format yang sama: semuanya jam (hh:mm:ss) atau semuanya milidetik.");
  return parsed;
}

function fmt(ms, clock, withSeconds = true) {
  if (!clock) return `${Math.round(ms * 1000) / 1000} ms`;
  const day = 24 * 3600 * 1000;
  const v = ((Math.round(ms) % day) + day) % day;
  const h = Math.floor(v / 3600000), mi = Math.floor((v % 3600000) / 60000), s = Math.floor((v % 60000) / 1000), f = v % 1000;
  const base = `${String(h).padStart(2, "0")}:${String(mi).padStart(2, "0")}`;
  return withSeconds ? `${base}:${String(s).padStart(2, "0")}.${String(f).padStart(3, "0")}` : base + (s || f ? `:${String(s).padStart(2, "0")}` : "");
}

function dur(ms, clock) {
  if (!clock) return `${Math.round(ms * 1000) / 1000} ms`;
  const sign = ms < 0 ? "-" : "+";
  const a = Math.abs(ms);
  if (a >= 60000 && a % 1000 === 0) return `${sign}${a / 60000} menit`;
  return `${sign}${a} ms`;
}

function cristian(times, extra) {
  const [t0, t1, ts] = times;
  const clock = t0.clock;
  if (t1.ms < t0.ms) throw new Error("T1 (reply diterima) harus tidak lebih kecil daripada T0 (request dikirim).");
  const rtt = t1.ms - t0.ms;
  const tmin = extra.trim() === "" ? 0 : Number(extra);
  if (!Number.isFinite(tmin) || tmin < 0) throw new Error("Tmin harus bilangan milidetik ≥ 0.");
  const tnew = ts.ms + rtt / 2;
  const err = Math.max(0, rtt / 2 - tmin);
  return {
    text: `Waktu baru client = ${fmt(tnew, clock)} dengan galat ± ${err} ms.`,
    rows: [
      ["Round-trip time", "T1 − T0", `${rtt} ms`],
      ["Estimasi delay satu arah", "(T1 − T0)/2", `${rtt / 2} ms`],
      ["Waktu baru", "Tserver + (T1 − T0)/2", fmt(tnew, clock)],
      ["Galat", "(T1 − T0)/2 − Tmin", `± ${err} ms`],
    ],
  };
}

function ntp(times) {
  const [t1, t2, t3, t4] = times;
  const clock = t1.clock;
  if (t4.ms < t1.ms) throw new Error("T4 harus tidak lebih kecil daripada T1 (keduanya waktu client).");
  if (t3.ms < t2.ms) throw new Error("T3 harus tidak lebih kecil daripada T2 (keduanya waktu server).");
  const d = (t4.ms - t1.ms) - (t3.ms - t2.ms);
  const offset = ((t2.ms - t1.ms) + (t3.ms - t4.ms)) / 2;
  return {
    text: `Round-trip delay ${d} ms, offset ${offset} ms; saat menerima reply, clock client seharusnya ${fmt(t4.ms + offset, clock)}.`,
    rows: [
      ["Waktu di client", "T4 − T1", `${t4.ms - t1.ms} ms`],
      ["Waktu proses di server", "T3 − T2", `${t3.ms - t2.ms} ms`],
      ["Round-trip delay d", "(T4 − T1) − (T3 − T2)", `${d} ms`],
      ["Offset θ", "((T2 − T1) + (T3 − T4))/2", `${offset} ms`],
      ["Clock client terkoreksi", "T4 + θ", fmt(t4.ms + offset, clock)],
      ["Cek: T3 + d/2", "harus sama dengan baris di atas", fmt(t3.ms + d / 2, clock)],
    ],
  };
}

function berkeley(times, extra) {
  const clock = times[0].clock;
  const limit = Number(extra);
  if (!Number.isFinite(limit) || limit <= 0) throw new Error("Ambang outlier harus bilangan menit > 0.");
  const limitMs = clock ? limit * 60000 : limit;
  const diffs = times.map((t) => t.ms - times[0].ms);
  const sorted = diffs.slice().sort((a, b) => a - b);
  const median = sorted[Math.floor(sorted.length / 2)];
  const used = diffs.map((d) => Math.abs(d - median) <= limitMs);
  const avg = diffs.filter((_, i) => used[i]).reduce((a, b) => a + b, 0) / used.filter(Boolean).length;
  const target = times[0].ms + avg;
  const rows = times.map((t, i) => [
    i === 0 ? "master" : `slave ${i}`,
    fmt(t.ms, clock, times[0].seconds),
    dur(diffs[i], clock),
    used[i] ? "ya" : "tidak (outlier)",
    dur(target - t.ms, clock),
  ]);
  const ignored = rows.filter((_, i) => !used[i]).map((r) => r[0]);
  return {
    text: `Rata-rata selisih ${dur(avg, clock)}, waktu acuan ${fmt(target, clock, times[0].seconds)}.${ignored.length ? ` Diabaikan dari rata-rata: ${ignored.join(", ")}.` : ""}`,
    head: ["Mesin", "Clock", "Selisih thd master", "Masuk rata-rata", "Penyesuaian dikirim"],
    rows,
  };
}

export function mount(root, ctx) {
  const { h } = ctx;
  const body = ctx.shell(root, {
    title: "Sinkronisasi physical clock",
    summary: "Hitung waktu terkoreksi dengan algoritma Cristian, NTP, atau Berkeley.",
    purpose: "Melatih perhitungan round-trip time, offset, galat, dan penyesuaian clock seperti pada soal UAS.",
    algorithm: [
      "Cristian: Tnew = Tserver + (T1 − T0)/2; galat ± ((T1 − T0)/2 − Tmin).",
      "NTP: d = (T4 − T1) − (T3 − T2); offset θ = ((T2 − T1) + (T3 − T4))/2; clock client terkoreksi = T4 + θ.",
      "Berkeley: master menghitung selisih setiap clock terhadap dirinya, merata-ratakan selisih yang bukan outlier (termasuk master sendiri), lalu mengirim penyesuaian ke setiap mesin.",
    ],
    controls: [
      ["Contoh", "preset soal yang mengisi semua input dan langsung menghitung."],
      ["Algoritma", "Cristian, NTP, atau Berkeley."],
      ["Waktu", "urutan waktu sesuai algoritma, dipisahkan koma; format hh:mm:ss.mmm, hh:mm, atau angka milidetik."],
      ["Parameter", "Tmin untuk Cristian (ms) atau ambang outlier untuk Berkeley (menit, atau ms bila waktu berupa angka)."],
    ],
    assumptions: [
      "Delay jaringan dianggap simetrik.",
      "Outlier Berkeley ditentukan dari jarak terhadap median selisih; slide hanya menyebut bahwa mesin dengan beda waktu besar diabaikan.",
      "Pada UAS 2024/2025, T4 tertulis 10:00:01.020; preset memakai 07:01:01.020 karena nilai tertulis tampaknya salah ketik.",
    ],
  });

  const preset = h("select", { "data-role": "preset" }, ...Object.entries(PRESETS).map(([value, p]) => h("option", { value, text: p.label })));
  const mode = h("select", null, h("option", { value: "cristian", text: "Cristian" }), h("option", { value: "ntp", text: "NTP" }), h("option", { value: "berkeley", text: "Berkeley" }));
  const times = h("input", { type: "text" });
  const extra = h("input", { type: "text" });
  const hint = h("p", { class: "demo-small" });
  const status = ctx.status();
  const error = ctx.errorBox();
  const output = h("div");

  const syncHint = () => { const m = MODES[mode.value]; hint.textContent = `Urutan waktu: ${m.times}. Parameter: ${m.extra}.`; };
  const clear = (text) => { error.hide(); output.replaceChildren(); status.set(text); };
  const run = () => ctx.guard(error, () => {
    const count = { cristian: [3, 3], ntp: [4, 4], berkeley: [2, 8] }[mode.value];
    const parsed = parseTimes(times.value, count);
    const result = mode.value === "cristian" ? cristian(parsed, extra.value) : mode.value === "ntp" ? ntp(parsed) : berkeley(parsed, extra.value);
    status.set(result.text);
    output.replaceChildren(ctx.table(result.head || ["Besaran", "Rumus", "Nilai"], result.rows));
  });
  const fill = (key) => { const p = PRESETS[key]; mode.value = p.mode; times.value = p.times; extra.value = p.extra; syncHint(); };

  preset.addEventListener("change", () => { fill(preset.value); run(); });
  const form = h("form", { novalidate: true },
    h("div", { class: "demo-controls" }, ctx.field("Contoh", preset), ctx.field("Algoritma", mode), ctx.field("Waktu", times), ctx.field("Parameter", extra)),
    hint,
    ctx.actions("Hitung", () => { form.reset(); preset.value = "uas2020"; fill("uas2020"); clear("Belum dihitung."); }),
  );
  form.addEventListener("input", (event) => { if (event.target !== preset) clear("Input berubah. Hitung kembali."); });
  form.addEventListener("change", (event) => { if (event.target === mode) { syncHint(); clear("Algoritma berubah. Hitung kembali."); } });
  form.addEventListener("submit", (event) => { event.preventDefault(); run(); });
  fill("uas2020");
  status.set("Belum dihitung.");
  body.append(form, error.el, h("section", { "aria-label": "Hasil" }, h("h3", { text: "Hasil" }), status.el, output));
}
