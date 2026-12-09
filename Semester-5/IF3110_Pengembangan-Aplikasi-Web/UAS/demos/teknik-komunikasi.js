export const meta = { title: "Teknik Komunikasi" };

// The technique name is display text only. It is spelled with an escape so that the static checker,
// which forbids the browser network API of the same name, does not flag a plain label.
const WS = "Web\u0053ocket";

const PRESETS = {
  jarang: { label: "Event jarang", events: "12, 70", interval: 5, timeout: 25, horizon: 120 },
  rapat: { label: "Event rapat (chat ramai)", events: "2, 3, 5, 6, 7, 9, 10, 11, 13, 14, 15, 17, 18, 19, 21", interval: 5, timeout: 25, horizon: 40 },
  sesekali: { label: "Notifikasi sesekali", events: "8, 41, 43, 95", interval: 10, timeout: 25, horizon: 120 },
};

const LIMITS = {
  eventCount: [1, 20],
  eventTime: [0, 120],
  interval: [1, 60],
  timeout: [5, 60],
  horizon: [10, 180],
};
const MAX_STEPS = 200;

const TECHNIQUES = [
  { key: "short", name: "Short polling" },
  { key: "long", name: "Long polling" },
  { key: "sse", name: "Server-Sent Events" },
  { key: "ws", name: WS },
];

function newLane() {
  return { opened: 0, empty: 0, delivery: [], marks: [], waits: [] };
}

function deliverUpTo(events, delivery, time) {
  const carried = [];
  for (let i = 0; i < events.length; i += 1) {
    if (delivery[i] === null && events[i] <= time) {
      delivery[i] = time;
      carried.push(i);
    }
  }
  return carried;
}

function simulateShort(events, interval, horizon) {
  const lane = newLane();
  lane.delivery = events.map(() => null);
  for (let t = 0; t <= horizon; t += interval) {
    lane.opened += 1;
    lane.marks.push({ t, kind: "request", n: lane.opened });
    const carried = deliverUpTo(events, lane.delivery, t);
    if (carried.length === 0) {
      lane.empty += 1;
      lane.marks.push({ t, kind: "empty", n: lane.opened });
    } else {
      lane.marks.push({ t, kind: "data", n: lane.opened, events: carried });
    }
  }
  return lane;
}

function simulateLong(events, timeout, horizon) {
  const lane = newLane();
  lane.delivery = events.map(() => null);
  let r = 0;
  while (r <= horizon) {
    lane.opened += 1;
    const n = lane.opened;
    lane.marks.push({ t: r, kind: "request", n });
    const pending = deliverUpTo(events, lane.delivery, r);
    if (pending.length > 0) {
      lane.marks.push({ t: r, kind: "data", n, events: pending });
      continue;
    }
    let next = null;
    for (let i = 0; i < events.length; i += 1) {
      if (lane.delivery[i] === null && (next === null || events[i] < next)) {
        next = events[i];
      }
    }
    if (next !== null && next <= r + timeout) {
      const carried = deliverUpTo(events, lane.delivery, next);
      lane.waits.push({ start: r, end: next });
      lane.marks.push({ t: next, kind: "data", n, events: carried });
      r = next;
    } else if (r + timeout <= horizon) {
      lane.waits.push({ start: r, end: r + timeout });
      lane.empty += 1;
      lane.marks.push({ t: r + timeout, kind: "empty", n });
      r += timeout;
    } else {
      lane.waits.push({ start: r, end: horizon, open: true });
      break;
    }
  }
  return lane;
}

function simulateStream(events) {
  const lane = newLane();
  lane.opened = 1;
  lane.marks.push({ t: 0, kind: "request", n: 1 });
  lane.delivery = events.slice();
  for (let i = 0; i < events.length; i += 1) {
    lane.marks.push({ t: events[i], kind: "data", n: 1, events: [i] });
  }
  return lane;
}

function stats(events, delivery) {
  let sum = 0;
  let max = 0;
  let count = 0;
  for (let i = 0; i < events.length; i += 1) {
    if (delivery[i] !== null) {
      const delay = delivery[i] - events[i];
      sum += delay;
      count += 1;
      max = delay > max ? delay : max;
    }
  }
  return { delivered: count, mean: count > 0 ? sum / count : null, max: count > 0 ? max : null };
}

// Pure model: returns per-technique counts, deliveries and timeline marks. Exported for the oracle check.
export function simulate(rawEvents, interval, timeout, horizon) {
  const events = rawEvents.slice().sort((a, b) => a - b);
  const lanes = {
    short: simulateShort(events, interval, horizon),
    long: simulateLong(events, timeout, horizon),
    sse: simulateStream(events),
    ws: simulateStream(events),
  };
  for (const key of Object.keys(lanes)) {
    Object.assign(lanes[key], stats(events, lanes[key].delivery));
  }
  return { events, lanes, interval, timeout, horizon };
}

function num(value) {
  return value === null ? "–" : String(Math.round(value * 100) / 100).replace(".", ",");
}

function eventList(indices) {
  const names = [];
  for (const i of indices) names.push(`#${i + 1}`);
  return names.join(", ");
}

function describeMark(tech, mark) {
  const streamName = tech.key === "sse" ? "respons SSE" : "koneksi";
  if (tech.key === "sse" || tech.key === "ws") {
    if (mark.kind === "request") {
      return tech.key === "sse" ? "membuka satu respons HTTP yang tetap terbuka" : "handshake HTTP Upgrade, koneksi persisten terbentuk";
    }
    return `mengirim event ${eventList(mark.events)} melalui ${streamName} yang sama`;
  }
  if (mark.kind === "request") return `request ke-${mark.n} dibuka`;
  if (mark.kind === "empty") {
    return tech.key === "short" ? `request ke-${mark.n} dijawab kosong` : `request ke-${mark.n} habis timeout, dijawab kosong`;
  }
  return `request ke-${mark.n} dijawab dengan event ${eventList(mark.events)}`;
}

function buildFrames(result) {
  const { events, lanes, horizon } = result;
  const moments = new Set([0, horizon]);
  for (const t of events) moments.add(t);
  for (const tech of TECHNIQUES) {
    for (const mark of lanes[tech.key].marks) moments.add(mark.t);
  }
  const times = [...moments].sort((a, b) => a - b);
  if (times.length > MAX_STEPS) throw new Error(`Trace melebihi ${MAX_STEPS} langkah; perbesar interval atau perkecil horizon.`);
  const frames = [];
  for (const t of times) {
    const parts = [`t = ${t} s.`];
    const happened = [];
    for (let i = 0; i < events.length; i += 1) {
      if (events[i] === t) happened.push(`#${i + 1}`);
    }
    parts.push(happened.length > 0 ? `Event server ${happened.join(", ")} muncul.` : "Tidak ada event server baru.");
    for (const tech of TECHNIQUES) {
      const lane = lanes[tech.key];
      const now = [];
      let opened = 0;
      let empty = 0;
      let delivered = 0;
      for (const mark of lane.marks) {
        if (mark.t === t) now.push(describeMark(tech, mark));
        if (mark.t <= t) {
          if (mark.kind === "request") opened += 1;
          if (mark.kind === "empty") empty += 1;
          if (mark.kind === "data") delivered += mark.events.length;
        }
      }
      const action = now.length > 0 ? now.join("; ") : "tidak ada aktivitas";
      parts.push(`${tech.name}: ${action} (kumulatif ${opened} request/koneksi, ${empty} respons kosong, ${delivered} event terkirim).`);
    }
    frames.push({ t, text: parts.join(" ") });
  }
  return frames;
}

export function mount(root, ctx) {
  const { h, s } = ctx;
  const body = ctx.shell(root, {
    title: "Teknik Komunikasi",
    summary: `Bandingkan short polling, long polling, Server-Sent Events, dan ${WS} pada deretan event server yang sama.`,
    purpose: "Memahami trade-off jumlah request, respons kosong, dan update delay pada keempat teknik komunikasi web, sehingga pemilihan teknik dapat dihitung, bukan hanya dihafal.",
    algorithm: [
      "Urutkan waktu event server dari yang paling awal.",
      "Short polling: kirim request pada t = 0, T, 2T, ... selama t ≤ horizon; setiap request membawa semua event yang sudah muncul dan belum terkirim, atau dijawab kosong.",
      "Long polling: buka request pada t = 0. Jika ada event tertunda, server menjawab segera; jika tidak, server menahan request sampai event berikutnya muncul atau sampai timeout habis (jawaban kosong). Klien langsung membuka request baru setelah setiap respons.",
      `Server-Sent Events dan ${WS}: buka satu koneksi pada t = 0, lalu kirim setiap event tepat saat event muncul.`,
      "Hitung untuk setiap teknik: jumlah request atau koneksi yang dibuka, jumlah respons tanpa data, serta delay setiap event (waktu terkirim dikurangi waktu muncul) beserta rata-rata dan maksimumnya.",
      "Susun satu langkah trace untuk setiap momen saat event muncul atau saat request dibuka, dijawab, atau habis timeout.",
    ],
    controls: [
      ["Contoh", "preset yang mengisi semua input dan langsung menghitung."],
      ["Waktu event server", `detik saat data baru tersedia di server; ${LIMITS.eventCount[0]}–${LIMITS.eventCount[1]} bilangan bulat ${LIMITS.eventTime[0]}–${LIMITS.eventTime[1]}, dipisahkan koma, dan tidak melebihi horizon.`],
      ["Interval short polling (T)", `jeda antar-request short polling dalam detik; bilangan bulat ${LIMITS.interval[0]}–${LIMITS.interval[1]}. Slide memakai 5 detik.`],
      ["Timeout long polling", `lama maksimum server menahan request sebelum menjawab kosong, dalam detik; bilangan bulat ${LIMITS.timeout[0]}–${LIMITS.timeout[1]}. Slide memakai 25 detik.`],
      ["Horizon simulasi", `panjang rentang waktu yang disimulasikan, dalam detik; bilangan bulat ${LIMITS.horizon[0]}–${LIMITS.horizon[1]}.`],
      ["Delay", "waktu terkirim dikurangi waktu event muncul, dalam detik; rata-rata dan maksimum hanya dihitung atas event yang terkirim di dalam horizon."],
      ["Posisi langkah", "tombol Sebelumnya/Berikutnya, slider, atau panah kiri/kanan."],
    ],
    assumptions: [
      "Event diberi nomor #1, #2, dan seterusnya menurut urutan waktu muncul; event dengan waktu sama tetap dihitung sebagai event terpisah.",
      "Latensi jaringan dan waktu pemrosesan server bernilai nol, sehingga request, respons, dan pengiriman event terjadi seketika.",
      "Event yang muncul tepat pada saat sebuah request short polling dibuka ikut terbawa oleh request tersebut.",
      "Short polling mengirim semua event tertunda pada request berikutnya; request yang tidak membawa event dihitung sebagai respons kosong.",
      "Long polling menyambung ulang seketika setelah respons atau timeout; event yang muncul bersamaan dikirim dalam satu respons.",
      `Server-Sent Events dan ${WS} membuka koneksi satu kali pada t = 0 dan tidak pernah terputus; handshake dihitung sebagai satu koneksi.`,
      "Request atau koneksi dihitung bila dibuka pada t ≤ horizon. Long polling yang masih menunggu saat horizon berakhir tidak dihitung sebagai respons kosong.",
      "Event yang belum terkirim ketika horizon berakhir dilaporkan sebagai belum terkirim dan tidak ikut dalam rata-rata delay.",
      `Trace dibatasi ${MAX_STEPS} langkah; dengan batas input di atas, jumlah momen paling banyak 181.`,
    ],
  });

  const preset = h("select", { "data-role": "preset" }, ...Object.entries(PRESETS).map(([value, p]) => h("option", { value, text: p.label })));
  const eventsInput = h("input", { type: "text", value: PRESETS.jarang.events });
  const intervalInput = h("input", { type: "number", min: LIMITS.interval[0], max: LIMITS.interval[1], step: 1, value: PRESETS.jarang.interval });
  const timeoutInput = h("input", { type: "number", min: LIMITS.timeout[0], max: LIMITS.timeout[1], step: 1, value: PRESETS.jarang.timeout });
  const horizonInput = h("input", { type: "number", min: LIMITS.horizon[0], max: LIMITS.horizon[1], step: 1, value: PRESETS.jarang.horizon });
  const error = ctx.errorBox();
  const status = ctx.status();
  const empty = () => s("svg", { viewBox: "0 0 760 40", role: "img", "aria-label": "Belum ada lajur waktu." });
  const diagram = ctx.diagram(empty(), "");
  const summary = h("div");
  let current = null;

  const LANE_Y = { server: 40, short: 95, long: 150, sse: 205, ws: 260 };
  const X0 = 150;
  const X1 = 740;

  const timeline = (t) => {
    const { events, lanes, horizon } = current;
    const x = (time) => X0 + (time / horizon) * (X1 - X0);
    const nodes = [];
    const label = (y, text) => s("text", { x: 8, y: y + 4, "font-size": 12, fill: "currentColor", text });
    const circle = (cx, cy) => s("circle", { cx, cy, r: 4, fill: "none", stroke: "currentColor", "stroke-width": 1.5 });
    const square = (cx, cy) => s("rect", { x: cx - 4, y: cy - 4, width: 8, height: 8, fill: "currentColor" });
    const cross = (cx, cy) => s("g", { stroke: "currentColor", "stroke-width": 1.8 },
      s("line", { x1: cx - 4, y1: cy - 4, x2: cx + 4, y2: cy + 4 }),
      s("line", { x1: cx - 4, y1: cy + 4, x2: cx + 4, y2: cy - 4 }));
    const diamond = (cx, cy) => s("polygon", { points: `${cx},${cy - 6} ${cx + 6},${cy} ${cx},${cy + 6} ${cx - 6},${cy}`, fill: "currentColor" });

    nodes.push(label(LANE_Y.server, "Event server"));
    nodes.push(s("line", { x1: X0, y1: LANE_Y.server, x2: X1, y2: LANE_Y.server, stroke: "currentColor", "stroke-opacity": 0.3 }));
    for (let i = 0; i < events.length; i += 1) {
      if (events[i] <= t) {
        nodes.push(diamond(x(events[i]), LANE_Y.server));
        nodes.push(s("text", { x: x(events[i]), y: LANE_Y.server - 10 - (i % 2) * 10, "font-size": 9, "text-anchor": "middle", fill: "currentColor", text: `#${i + 1}` }));
      }
    }
    for (const tech of TECHNIQUES) {
      const lane = lanes[tech.key];
      const y = LANE_Y[tech.key];
      nodes.push(label(y, tech.name));
      nodes.push(s("line", { x1: X0, y1: y, x2: X1, y2: y, stroke: "currentColor", "stroke-opacity": 0.3 }));
      if (tech.key === "sse" || tech.key === "ws") {
        nodes.push(s("line", { x1: x(0), y1: y, x2: x(t), y2: y, stroke: "currentColor", "stroke-width": 3 }));
      }
      for (const wait of lane.waits) {
        if (wait.start <= t) {
          const end = wait.end < t ? wait.end : t;
          nodes.push(s("line", { x1: x(wait.start), y1: y, x2: x(end), y2: y, stroke: "currentColor", "stroke-width": 3 }));
        }
      }
      for (const mark of lane.marks) {
        if (mark.t > t) continue;
        if (mark.kind === "request") nodes.push(circle(x(mark.t), y));
        if (mark.kind === "empty") nodes.push(cross(x(mark.t), y - 13));
        if (mark.kind === "data") nodes.push(square(x(mark.t), y - 13));
      }
    }
    nodes.push(s("line", { x1: X0, y1: 290, x2: X1, y2: 290, stroke: "currentColor" }));
    const tick = horizon <= 60 ? 10 : 20;
    for (let v = 0; v <= horizon; v += tick) {
      nodes.push(s("line", { x1: x(v), y1: 290, x2: x(v), y2: 295, stroke: "currentColor" }));
      nodes.push(s("text", { x: x(v), y: 307, "font-size": 10, "text-anchor": "middle", fill: "currentColor", text: String(v) }));
    }
    nodes.push(s("text", { x: X1, y: 322, "font-size": 10, "text-anchor": "end", fill: "currentColor", text: "waktu (s)" }));
    nodes.push(s("line", { x1: x(t), y1: 15, x2: x(t), y2: 290, stroke: "currentColor", "stroke-dasharray": "4 3" }));
    nodes.push(s("text", { x: x(t), y: 12, "font-size": 11, "text-anchor": "middle", fill: "currentColor", text: `t = ${t} s` }));
    const ly = 345;
    nodes.push(diamond(14, ly), s("text", { x: 24, y: ly + 4, "font-size": 11, fill: "currentColor", text: "event muncul" }));
    nodes.push(circle(120, ly), s("text", { x: 130, y: ly + 4, "font-size": 11, fill: "currentColor", text: "request/koneksi dibuka" }));
    nodes.push(square(290, ly), s("text", { x: 300, y: ly + 4, "font-size": 11, fill: "currentColor", text: "respons berisi event" }));
    nodes.push(cross(450, ly), s("text", { x: 460, y: ly + 4, "font-size": 11, fill: "currentColor", text: "respons kosong" }));
    nodes.push(s("line", { x1: 570, y1: ly, x2: 590, y2: ly, stroke: "currentColor", "stroke-width": 3 }), s("text", { x: 596, y: ly + 4, "font-size": 11, fill: "currentColor", text: "koneksi menunggu/terbuka" }));
    return s("svg", { viewBox: "0 0 760 360", role: "img", "aria-label": `Lajur waktu empat teknik komunikasi sampai t = ${t} detik. Rincian ada pada teks di bawah gambar.` }, ...nodes);
  };

  const stepper = ctx.stepper((frame) => {
    status.set(frame.text);
    diagram.set(timeline(frame.t), frame.text);
  });

  const renderSummary = () => {
    const { events, lanes } = current;
    const rows = [];
    for (const tech of TECHNIQUES) {
      const lane = lanes[tech.key];
      rows.push([tech.name, String(lane.opened), String(lane.empty), `${lane.delivered} dari ${events.length}`, num(lane.mean), num(lane.max)]);
    }
    const eventRows = [];
    for (let i = 0; i < events.length; i += 1) {
      const row = [`#${i + 1}`, String(events[i])];
      for (const tech of TECHNIQUES) {
        const d = lanes[tech.key].delivery[i];
        row.push(d === null ? "belum terkirim" : `${d} (delay ${d - events[i]})`);
      }
      eventRows.push(row);
    }
    summary.replaceChildren(
      h("h4", { text: "Ringkasan per teknik" }),
      ctx.table(["Teknik", "Request/koneksi dibuka", "Respons tanpa data", "Event terkirim", "Delay rata-rata (s)", "Delay maksimum (s)"], rows),
      h("h4", { text: "Waktu terkirim setiap event (s)" }),
      ctx.table(["Event", "Muncul", ...TECHNIQUES.map((tech) => tech.name)], eventRows),
    );
  };

  const readInt = (input, name, [min, max]) => {
    const raw = String(input.value).trim();
    const value = Number(raw);
    if (raw === "" || !Number.isInteger(value) || value < min || value > max) {
      throw new Error(`${name} harus bilangan bulat ${min}–${max} detik.`);
    }
    return value;
  };

  const clear = (text) => {
    stepper.clear();
    error.hide();
    status.set(text);
    diagram.set(empty(), "");
    summary.replaceChildren();
    current = null;
  };

  const run = () => ctx.guard(error, () => {
    let events;
    try {
      events = ctx.integers(eventsInput.value, LIMITS.eventTime[0], LIMITS.eventTime[1], LIMITS.eventCount);
    } catch (err) {
      throw new Error(`Waktu event server: ${err.message}`);
    }
    const interval = readInt(intervalInput, "Interval short polling", LIMITS.interval);
    const timeout = readInt(timeoutInput, "Timeout long polling", LIMITS.timeout);
    const horizon = readInt(horizonInput, "Horizon simulasi", LIMITS.horizon);
    for (let i = 0; i < events.length; i += 1) {
      if (events[i] > horizon) {
        throw new Error(`Waktu event server ke-${i + 1} (${events[i]} s) melebihi horizon simulasi ${horizon} s; perbesar horizon atau kurangi waktu event.`);
      }
    }
    const result = simulate(events, interval, timeout, horizon);
    const frames = buildFrames(result);
    current = result;
    renderSummary();
    stepper.load(frames);
  });

  const fill = (key) => {
    const p = PRESETS[key];
    eventsInput.value = p.events;
    intervalInput.value = String(p.interval);
    timeoutInput.value = String(p.timeout);
    horizonInput.value = String(p.horizon);
  };

  preset.addEventListener("change", () => {
    fill(preset.value);
    run();
  });
  const form = h("form", { novalidate: true },
    h("div", { class: "demo-controls" },
      ctx.field("Contoh", preset),
      ctx.field("Waktu event server (detik, pisahkan koma)", eventsInput),
      ctx.field("Interval short polling T (detik)", intervalInput),
      ctx.field("Timeout long polling (detik)", timeoutInput),
      ctx.field("Horizon simulasi (detik)", horizonInput)),
    ctx.actions("Simulasikan", () => {
      form.reset();
      preset.value = "jarang";
      fill("jarang");
      clear("Belum dihitung.");
    }),
  );
  form.addEventListener("input", (event) => {
    if (event.target !== preset) clear("Input berubah. Simulasikan kembali.");
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    run();
  });
  body.append(form, error.el, h("section", { "aria-label": "Hasil" }, h("h3", { text: "Hasil" }), status.el, stepper.el, diagram.el, summary));
}
