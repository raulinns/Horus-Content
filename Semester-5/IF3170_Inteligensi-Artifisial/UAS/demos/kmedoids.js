export const meta = { title: "Clustering - K-Medoids" };

const SLIDE_POINTS = "2,6; 3,4; 3,8; 4,7; 6,2; 6,4; 7,3; 7,4; 8,5; 7,6";
const PRESETS = {
  slide: { label: "Contoh slide: tukar objek 8 dengan 7", pts: SLIDE_POINTS, meds: "2,8", out: "8", into: "7" },
  baik: { label: "Penukaran yang diterima: objek 2 dengan 4", pts: SLIDE_POINTS, meds: "2,8", out: "2", into: "4" },
};

function parsePoints(raw) {
  const result = [];
  for (const piece of raw.split(";")) {
    const token = piece.trim();
    if (token === "") {
      continue;
    }
    const parts = token.split(",");
    const xText = parts.length === 2 ? parts[0].trim() : "";
    const yText = parts.length === 2 ? parts[1].trim() : "";
    const x = Number(xText);
    const y = Number(yText);
    const valid = xText !== "" && yText !== "" && Number.isFinite(x) && Number.isFinite(y) && Math.abs(x) <= 1000 && Math.abs(y) <= 1000;
    if (!valid) {
      throw new Error(`Objek ke-${result.length + 1} (${token}) harus berbentuk x,y dengan nilai -1000 sampai 1000.`);
    }
    result.push({ x, y });
  }
  if (result.length < 3 || result.length > 20) {
    throw new Error("Masukkan 3–20 objek x,y dipisahkan titik koma.");
  }
  return result;
}

function fmt(value) {
  return String(Math.round(value * 1000) / 1000).replace(".", ",");
}

function manhattan(a, b) {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
}

function evaluate(points, medoids) {
  const rows = [];
  let total = 0;
  for (const point of points) {
    const distances = [];
    let best = 0;
    for (let m = 0; m < medoids.length; m += 1) {
      const d = manhattan(point, points[medoids[m]]);
      distances.push(d);
      if (d < distances[best]) {
        best = m;
      }
    }
    total += distances[best];
    rows.push({ distances, medoid: medoids[best], value: distances[best] });
  }
  return { rows, total };
}

function swapped(medoids, out, into) {
  const result = [];
  for (const m of medoids) {
    result.push(m === out ? into : m);
  }
  return result;
}

export function mount(root, ctx) {
  const { h } = ctx;
  const body = ctx.shell(root, {
    title: "Clustering - K-Medoids",
    summary: "Tidak masuk UAS IF3170 2026/2027. Bandingkan absolute error sebelum dan sesudah satu penukaran medoid.",
    purpose: "Memahami keputusan PAM: penukaran diterima hanya bila total cost S negatif.",
    algorithm: [
      "Tetapkan setiap objek ke medoid terdekat dengan distance Manhattan dan jumlahkan distance-nya.",
      "Ganti medoid lama dengan objek kandidat, tetapkan ulang, lalu jumlahkan lagi.",
      "Hitung S = error baru - error lama.",
      "Terima penukaran bila S < 0.",
      "Sebagai pembanding, uji semua penukaran yang mungkin dan tampilkan yang S-nya terkecil.",
    ],
    controls: [
      ["Contoh", "preset yang mengisi semua kontrol dan langsung menghitung."],
      ["Objek", "3–20 pasangan x,y dipisahkan titik koma; nomor objek mengikuti urutan, mulai dari 1."],
      ["Medoid sekarang", "1–5 nomor objek yang berbeda, dipisahkan koma, lebih sedikit dari jumlah objek."],
      ["Medoid yang diganti", "salah satu nomor pada daftar medoid."],
      ["Objek pengganti", "nomor objek yang bukan medoid."],
    ],
    assumptions: [
      "Bila distance sama, objek masuk ke medoid yang disebut lebih dulu.",
      "Pemilihan kandidat dilakukan pembaca, bukan secara acak.",
      "Bila beberapa penukaran memiliki S terkecil yang sama, ditampilkan yang ditemukan pertama.",
    ],
  });

  const options = [];
  for (const key of Object.keys(PRESETS)) {
    options.push(h("option", { value: key, text: PRESETS[key].label }));
  }
  const preset = h("select", { "data-role": "preset" }, ...options);
  const pts = h("input", { type: "text", value: PRESETS.slide.pts });
  const meds = h("input", { type: "text", value: PRESETS.slide.meds });
  const outInput = h("input", { type: "text", inputmode: "numeric", value: PRESETS.slide.out });
  const intoInput = h("input", { type: "text", inputmode: "numeric", value: PRESETS.slide.into });
  const error = ctx.errorBox();
  const status = ctx.status();
  const results = h("div");

  function clear(text) {
    error.hide();
    status.set(text);
    results.replaceChildren();
  }

  function run() {
    const ok = ctx.guard(error, () => {
      const points = parsePoints(pts.value);
      const numbers = ctx.integers(meds.value, 1, points.length, [1, 5]);
      const medoids = [];
      for (const n of numbers) {
        if (medoids.includes(n - 1)) {
          throw new Error(`Medoid ${n} ditulis dua kali.`);
        }
        medoids.push(n - 1);
      }
      if (medoids.length >= points.length) {
        throw new Error("Jumlah medoid harus lebih sedikit dari jumlah objek.");
      }
      const out = Number(outInput.value) - 1;
      const into = Number(intoInput.value) - 1;
      if (!medoids.includes(out)) {
        throw new Error("Medoid yang diganti harus salah satu nomor pada daftar medoid.");
      }
      if (!Number.isInteger(into) || into < 0 || into >= points.length || medoids.includes(into)) {
        throw new Error(`Objek pengganti harus nomor 1–${points.length} yang bukan medoid.`);
      }
      const before = evaluate(points, medoids);
      const afterMedoids = swapped(medoids, out, into);
      const after = evaluate(points, afterMedoids);
      const cost = after.total - before.total;
      let best = null;
      for (const oldMedoid of medoids) {
        for (let candidate = 0; candidate < points.length; candidate += 1) {
          if (medoids.includes(candidate)) {
            continue;
          }
          const change = evaluate(points, swapped(medoids, oldMedoid, candidate)).total - before.total;
          if (best === null || change < best.change - 1e-9) {
            best = { oldMedoid, candidate, change };
          }
        }
      }
      const decision = cost < -1e-9 ? "Penukaran diterima." : "Penukaran ditolak.";
      const bestText = best.change < -1e-9
        ? `Penukaran terbaik: objek ${best.oldMedoid + 1} diganti objek ${best.candidate + 1} dengan S = ${fmt(best.change)}.`
        : "Tidak ada penukaran yang menurunkan error.";
      status.set(`Error lama ${fmt(before.total)}, error baru ${fmt(after.total)}, S = ${fmt(cost)}. ${decision} ${bestText}`);
      const rows = [];
      for (let i = 0; i < points.length; i += 1) {
        rows.push([
          String(i + 1),
          `(${fmt(points[i].x)}; ${fmt(points[i].y)})`,
          `objek ${before.rows[i].medoid + 1}`,
          fmt(before.rows[i].value),
          `objek ${after.rows[i].medoid + 1}`,
          fmt(after.rows[i].value),
        ]);
      }
      results.replaceChildren(ctx.table(["Objek", "Koordinat", "Medoid lama", "Distance lama", "Medoid baru", "Distance baru"], rows));
    });
    if (!ok) {
      status.set("Belum dihitung.");
      results.replaceChildren();
    }
  }

  preset.addEventListener("change", () => {
    const chosen = PRESETS[preset.value];
    pts.value = chosen.pts;
    meds.value = chosen.meds;
    outInput.value = chosen.out;
    intoInput.value = chosen.into;
    run();
  });
  const form = h("form", { novalidate: true },
    h("div", { class: "demo-controls" }, ctx.field("Contoh", preset), ctx.field("Objek x,y (pisahkan dengan titik koma)", pts), ctx.field("Medoid sekarang (nomor objek)", meds), ctx.field("Medoid yang diganti", outInput), ctx.field("Objek pengganti", intoInput)),
    ctx.actions("Hitung penukaran", () => {
      form.reset();
      preset.value = "slide";
      clear("Belum dihitung.");
    }),
  );
  form.addEventListener("input", (event) => {
    if (event.target !== preset) {
      clear("Input berubah. Hitung kembali.");
    }
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    run();
  });
  body.append(form, error.el, h("section", { "aria-label": "Hasil" }, h("h3", { text: "Hasil" }), status.el, results));
}
