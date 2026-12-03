export const meta = { title: "K-Means per iterasi" };

const PRESETS = {
  ujian: { label: "Soal ujian empat titik", pts: "3,2; 4,2; 1,4; 5,4", seeds: "4,2; 1,4", max: "10" },
  garis: { label: "Delapan titik pada satu garis", pts: "1,1; 1,2; 1,3; 1,10; 1,23; 1,24; 1,25; 1,35", seeds: "1,2; 1,24", max: "3" },
  buruk: { label: "Pusat awal buruk (optimum lokal)", pts: "0,0; 0,1; 4,0; 4,1", seeds: "2,0; 2,1", max: "10" },
  baik: { label: "Pusat awal baik pada data yang sama", pts: "0,0; 0,1; 4,0; 4,1", seeds: "0,0; 4,0", max: "10" },
};

function fmt(value) {
  return String(Math.round(value * 1000) / 1000).replace(".", ",");
}

function parsePairs(raw, name, minCount, maxCount) {
  const pieces = raw.split(";");
  const result = [];
  for (const piece of pieces) {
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
      throw new Error(`${name} ke-${result.length + 1} (${token}) harus berbentuk x,y dengan nilai -1000 sampai 1000.`);
    }
    result.push({ x, y });
  }
  if (result.length < minCount || result.length > maxCount) {
    throw new Error(`${name}: masukkan ${minCount}–${maxCount} pasangan x,y dipisahkan titik koma.`);
  }
  return result;
}

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function runKMeans(points, seeds, maxIterations) {
  const frames = [];
  let centers = seeds.slice();
  let previous = "";
  for (let iteration = 1; iteration <= maxIterations; iteration += 1) {
    const assignment = [];
    const rows = [];
    let sse = 0;
    for (const point of points) {
      const distances = [];
      let best = 0;
      for (let c = 0; c < centers.length; c += 1) {
        const d = distance(point, centers[c]);
        distances.push(d);
        if (d < distances[best] - 1e-9) {
          best = c;
        }
      }
      assignment.push(best);
      rows.push(distances);
      sse += distances[best] * distances[best];
    }
    const nextCenters = [];
    for (let c = 0; c < centers.length; c += 1) {
      let sumX = 0;
      let sumY = 0;
      let count = 0;
      for (let i = 0; i < points.length; i += 1) {
        if (assignment[i] === c) {
          sumX += points[i].x;
          sumY += points[i].y;
          count += 1;
        }
      }
      nextCenters.push(count > 0 ? { x: sumX / count, y: sumY / count } : centers[c]);
    }
    const signature = assignment.join(" ");
    const stable = signature === previous;
    frames.push({ iteration, centers, nextCenters, assignment, rows, sse, stable, points, last: stable || iteration === maxIterations });
    if (stable) {
      break;
    }
    previous = signature;
    centers = nextCenters;
  }
  return frames;
}

export function mount(root, ctx) {
  const { h, s } = ctx;
  const body = ctx.shell(root, {
    title: "K-Means per iterasi",
    summary: "Ikuti penetapan anggota dan perpindahan centroid pada K-Means.",
    purpose: "Memahami langkah K-Means, kriteria berhenti, dan pengaruh pusat awal terhadap square-error akhir.",
    algorithm: [
      "Hitung distance Euclidean setiap titik ke setiap centroid.",
      "Tetapkan setiap titik ke centroid terdekat.",
      "Hitung square-error terhadap centroid yang dipakai pada penetapan.",
      "Hitung centroid baru sebagai mean anggota setiap cluster.",
      "Berhenti bila keanggotaan sama dengan iterasi sebelumnya atau iterasi maksimum tercapai.",
    ],
    controls: [
      ["Contoh", "preset yang mengisi semua kontrol dan langsung menghitung."],
      ["Titik data", "2–20 pasangan x,y dipisahkan titik koma, nilai -1000 sampai 1000, desimal memakai titik."],
      ["Centroid awal", "1–5 pasangan x,y; banyaknya menentukan k dan tidak boleh melebihi jumlah titik."],
      ["Iterasi maksimum", "bilangan bulat 1–20."],
      ["Posisi langkah", "tombol Sebelumnya, Berikutnya, slider, atau panah kiri dan kanan."],
    ],
    assumptions: [
      "Bila distance sama, titik masuk ke cluster bernomor lebih kecil.",
      "Cluster tanpa anggota mempertahankan centroid lamanya.",
      "Feature tidak dinormalisasi.",
    ],
  });

  const options = [];
  for (const key of Object.keys(PRESETS)) {
    options.push(h("option", { value: key, text: PRESETS[key].label }));
  }
  const preset = h("select", { "data-role": "preset" }, ...options);
  const pts = h("input", { type: "text", value: PRESETS.ujian.pts });
  const seeds = h("input", { type: "text", value: PRESETS.ujian.seeds });
  const maxInput = h("input", { type: "text", inputmode: "numeric", value: PRESETS.ujian.max });
  const error = ctx.errorBox();
  const status = ctx.status();
  const results = h("div");

  function emptySvg() {
    return s("svg", { viewBox: "0 0 320 40" });
  }
  const diagram = ctx.diagram(emptySvg(), "");

  function draw(frame) {
    const all = frame.points.concat(frame.centers);
    let minX = all[0].x;
    let maxX = all[0].x;
    let minY = all[0].y;
    let maxY = all[0].y;
    for (const p of all) {
      minX = Math.min(minX, p.x);
      maxX = Math.max(maxX, p.x);
      minY = Math.min(minY, p.y);
      maxY = Math.max(maxY, p.y);
    }
    const width = 520;
    const height = 320;
    const pad = 40;
    const spanX = maxX - minX || 1;
    const spanY = maxY - minY || 1;
    const scale = Math.min((width - 2 * pad) / spanX, (height - 2 * pad) / spanY);
    const parts = [s("rect", { x: 0.5, y: 0.5, width: width - 1, height: height - 1, fill: "none", stroke: "currentColor", "stroke-opacity": 0.3 })];
    function px(value) {
      return pad + (value - minX) * scale;
    }
    function py(value) {
      return height - pad - (value - minY) * scale;
    }
    for (let i = 0; i < frame.points.length; i += 1) {
      const p = frame.points[i];
      parts.push(s("circle", { cx: px(p.x), cy: py(p.y), r: 5, fill: "currentColor" }));
      parts.push(s("text", { x: px(p.x) + 8, y: py(p.y) - 6, "font-size": 12, fill: "currentColor", text: `P${i + 1}:C${frame.assignment[i] + 1}` }));
    }
    for (let c = 0; c < frame.centers.length; c += 1) {
      const p = frame.centers[c];
      parts.push(s("path", { d: `M${px(p.x) - 8} ${py(p.y) - 8}l16 16M${px(p.x) + 8} ${py(p.y) - 8}l-16 16`, stroke: "currentColor", "stroke-width": 2.5, fill: "none" }));
      parts.push(s("text", { x: px(p.x) + 8, y: py(p.y) + 18, "font-size": 12, "font-weight": "700", fill: "currentColor", text: `C${c + 1}` }));
    }
    return s("svg", { viewBox: `0 0 ${width} ${height}`, width, height, role: "img", "aria-label": "Titik data berlabel cluster dan centroid bertanda silang. Rincian ada pada tabel." }, ...parts);
  }

  const stepper = ctx.stepper((frame) => {
    const centerText = [];
    const nextText = [];
    for (let c = 0; c < frame.centers.length; c += 1) {
      centerText.push(`C${c + 1} (${fmt(frame.centers[c].x)}; ${fmt(frame.centers[c].y)})`);
      nextText.push(`C${c + 1} (${fmt(frame.nextCenters[c].x)}; ${fmt(frame.nextCenters[c].y)})`);
    }
    let ending = "Lanjut ke iterasi berikutnya.";
    if (frame.stable) {
      ending = "Keanggotaan tidak berubah: konvergen.";
    } else if (frame.last) {
      ending = "Iterasi maksimum tercapai sebelum konvergensi terbukti.";
    }
    status.set(`Iterasi ${frame.iteration}. Centroid dipakai: ${centerText.join(", ")}. Square-error: ${fmt(frame.sse)}. Centroid baru: ${nextText.join(", ")}. ${ending}`);
    const headers = ["Titik", "x", "y"];
    for (let c = 0; c < frame.centers.length; c += 1) {
      headers.push(`Distance C${c + 1}`);
    }
    headers.push("Cluster");
    const rows = [];
    for (let i = 0; i < frame.points.length; i += 1) {
      const row = [`P${i + 1}`, fmt(frame.points[i].x), fmt(frame.points[i].y)];
      for (const d of frame.rows[i]) {
        row.push(fmt(d));
      }
      row.push(`C${frame.assignment[i] + 1}`);
      rows.push(row);
    }
    results.replaceChildren(ctx.table(headers, rows));
    diagram.set(draw(frame), `Centroid dipakai: ${centerText.join(", ")}.`);
  });

  function clear(text) {
    stepper.clear();
    error.hide();
    status.set(text);
    results.replaceChildren();
    diagram.set(emptySvg(), "");
  }

  function run() {
    const ok = ctx.guard(error, () => {
      const points = parsePairs(pts.value, "Titik", 2, 20);
      const centers = parsePairs(seeds.value, "Centroid", 1, 5);
      if (centers.length > points.length) {
        throw new Error("Jumlah centroid tidak boleh melebihi jumlah titik.");
      }
      const maxIterations = Number(maxInput.value);
      if (maxInput.value.trim() === "" || !Number.isInteger(maxIterations) || maxIterations < 1 || maxIterations > 20) {
        throw new Error("Iterasi maksimum harus bilangan bulat 1–20.");
      }
      stepper.load(runKMeans(points, centers, maxIterations));
    });
    if (!ok) {
      stepper.clear();
      results.replaceChildren();
      diagram.set(emptySvg(), "");
      status.set("Belum dihitung.");
    }
  }

  preset.addEventListener("change", () => {
    const chosen = PRESETS[preset.value];
    pts.value = chosen.pts;
    seeds.value = chosen.seeds;
    maxInput.value = chosen.max;
    run();
  });
  const form = h("form", { novalidate: true },
    h("div", { class: "demo-controls" }, ctx.field("Contoh", preset), ctx.field("Titik data x,y (pisahkan dengan titik koma)", pts), ctx.field("Centroid awal x,y", seeds), ctx.field("Iterasi maksimum", maxInput)),
    ctx.actions("Jalankan", () => {
      form.reset();
      preset.value = "ujian";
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
  body.append(form, error.el, h("section", { "aria-label": "Hasil" }, h("h3", { text: "Hasil" }), status.el, stepper.el, results, diagram.el));
}
