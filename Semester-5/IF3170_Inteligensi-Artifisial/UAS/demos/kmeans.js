export const meta = { title: "Clustering - K-Means" };

const PRESETS = {
  ujian: { label: "UAS 2021/2022: empat titik", pts: "3,2; 4,2; 1,4; 5,4", seeds: "4,2; 1,4", max: "10", metric: "euclid", tie: "low" },
  garis: { label: "UAS 2024/2025: delapan titik", pts: "1,1; 1,2; 1,3; 1,10; 1,23; 1,24; 1,25; 1,35", seeds: "1,2; 1,24", max: "3", metric: "euclid", tie: "low" },
  empat: { label: "UAS 2020/2021: empat attribute", pts: "1,2,3,4; 3,2,3,1; 1,4,3,3; 2,2,5,4; 5,4,3,2", seeds: "1,2,3,4; 5,4,3,2", max: "2", metric: "euclid", tie: "low" },
  manhattan: { label: "UAS 2021/2022: Manhattan, tiga cluster", pts: "2,2; 0,4; 4,0; 4,4; 5,5; 6,6; 9,9", seeds: "4,4; 2,2; 7,7", max: "1", metric: "manhattan", tie: "high" },
  buruk: { label: "Pusat awal buruk (optimum lokal)", pts: "0,0; 0,1; 4,0; 4,1", seeds: "2,0; 2,1", max: "10", metric: "euclid", tie: "low" },
};

function fmt(value) {
  return String(Math.round(value * 1000) / 1000).replace(".", ",");
}

function vectorText(vector) {
  const parts = [];
  for (const value of vector) {
    parts.push(fmt(value));
  }
  return `(${parts.join("; ")})`;
}

function parseVectors(raw, name, minCount, maxCount) {
  const result = [];
  for (const piece of raw.split(";")) {
    const token = piece.trim();
    if (token === "") {
      continue;
    }
    const vector = [];
    for (const part of token.split(",")) {
      const text = part.trim();
      const value = Number(text);
      if (text === "" || !Number.isFinite(value) || Math.abs(value) > 1000) {
        throw new Error(`${name} ke-${result.length + 1} (${token}) harus berupa angka -1000 sampai 1000 dipisahkan koma.`);
      }
      vector.push(value);
    }
    if (vector.length > 6 || (result.length > 0 && vector.length !== result[0].length)) {
      throw new Error(`${name} ke-${result.length + 1} harus memiliki dimensi yang sama (1–6 nilai).`);
    }
    result.push(vector);
  }
  if (result.length < minCount || result.length > maxCount) {
    throw new Error(`${name}: masukkan ${minCount}–${maxCount} vektor dipisahkan titik koma.`);
  }
  return result;
}

function distance(metric, a, b) {
  let sum = 0;
  for (let d = 0; d < a.length; d += 1) {
    const difference = a[d] - b[d];
    sum += metric === "euclid" ? difference * difference : Math.abs(difference);
  }
  return metric === "euclid" ? Math.sqrt(sum) : sum;
}

function distanceText(metric, a, b) {
  const terms = [];
  for (let d = 0; d < a.length; d += 1) {
    const inner = `${fmt(a[d])} - ${fmt(b[d])}`;
    terms.push(metric === "euclid" ? `(${inner})^2` : `|${inner}|`);
  }
  const body = terms.join(" + ");
  return metric === "euclid" ? `akar(${body}) = ${fmt(distance(metric, a, b))}` : `${body} = ${fmt(distance(metric, a, b))}`;
}

function runKMeans(points, seeds, maxIterations, metric, tie) {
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
        const d = distance(metric, point, centers[c]);
        distances.push(d);
        const closer = d < distances[best] - 1e-9;
        const equalHigher = tie === "high" && c > best && Math.abs(d - distances[best]) <= 1e-9;
        if (closer || equalHigher) {
          best = c;
        }
      }
      assignment.push(best);
      rows.push(distances);
      const nearest = distance("euclid", point, centers[best]);
      sse += nearest * nearest;
    }
    const nextCenters = [];
    for (let c = 0; c < centers.length; c += 1) {
      const sums = new Array(points[0].length).fill(0);
      let count = 0;
      for (let i = 0; i < points.length; i += 1) {
        if (assignment[i] === c) {
          for (let d = 0; d < sums.length; d += 1) {
            sums[d] += points[i][d];
          }
          count += 1;
        }
      }
      if (count === 0) {
        nextCenters.push(centers[c]);
        continue;
      }
      for (let d = 0; d < sums.length; d += 1) {
        sums[d] /= count;
      }
      nextCenters.push(sums);
    }
    const signature = assignment.join(" ");
    const stable = signature === previous;
    frames.push({ iteration, centers, nextCenters, assignment, rows, sse, stable, points, metric, last: stable || iteration === maxIterations });
    if (stable) {
      break;
    }
    previous = signature;
    centers = nextCenters;
  }
  return frames;
}

function manualSections(frame) {
  const sections = [];
  const distanceLines = [];
  for (let i = 0; i < frame.points.length; i += 1) {
    const parts = [];
    for (let c = 0; c < frame.centers.length; c += 1) {
      parts.push(`ke C${c + 1} = ${distanceText(frame.metric, frame.points[i], frame.centers[c])}`);
    }
    distanceLines.push(`P${i + 1} ${vectorText(frame.points[i])}: ${parts.join("; ")}; masuk C${frame.assignment[i] + 1}`);
  }
  sections.push({ title: `Distance iterasi ${frame.iteration}`, lines: distanceLines });
  const centerLines = [];
  for (let c = 0; c < frame.centers.length; c += 1) {
    const members = [];
    for (let i = 0; i < frame.points.length; i += 1) {
      if (frame.assignment[i] === c) {
        members.push(frame.points[i]);
      }
    }
    if (members.length === 0) {
      centerLines.push(`C${c + 1} tidak memiliki anggota, centroid lama dipertahankan.`);
      continue;
    }
    const dimensions = [];
    for (let d = 0; d < members[0].length; d += 1) {
      const terms = [];
      for (const member of members) {
        terms.push(fmt(member[d]));
      }
      dimensions.push(`(${terms.join(" + ")})/${members.length} = ${fmt(frame.nextCenters[c][d])}`);
    }
    centerLines.push(`C${c + 1} baru: ${dimensions.join("; ")}`);
  }
  sections.push({ title: "Centroid baru (mean anggota)", lines: centerLines });
  const errorTerms = [];
  for (let i = 0; i < frame.points.length; i += 1) {
    const d = distance("euclid", frame.points[i], frame.centers[frame.assignment[i]]);
    errorTerms.push(fmt(d * d));
  }
  sections.push({ title: "Square-error terhadap centroid yang dipakai", lines: [`SSE = ${errorTerms.join(" + ")} = ${fmt(frame.sse)}`] });
  return sections;
}

// Panel langkah hitung tangan: setiap bagian berisi judul dan baris rumus, substitusi, hasil.
function manualBlock(h, sections) {
  const nodes = [h("h3", { text: "Perhitungan manual" })];
  for (const section of sections) {
    const items = [];
    for (const line of section.lines) {
      items.push(h("li", { text: line }));
    }
    nodes.push(h("h4", { text: section.title }), h("ol", null, ...items));
  }
  return nodes;
}

export function mount(root, ctx) {
  const { h, s } = ctx;
  const body = ctx.shell(root, {
    title: "Clustering - K-Means",
    summary: "Hitung K-Means per iterasi lengkap dengan substitusi distance, centroid baru, dan square-error.",
    purpose: "Berlatih menghitung K-Means dengan tangan dan mencocokkan setiap langkahnya.",
    algorithm: [
      "Hitung distance setiap titik ke setiap centroid.",
      "Tetapkan setiap titik ke centroid terdekat sesuai aturan seri.",
      "Hitung square-error (jumlah kuadrat distance Euclidean) terhadap centroid yang dipakai.",
      "Hitung centroid baru sebagai mean anggota setiap cluster.",
      "Berhenti bila keanggotaan sama dengan iterasi sebelumnya atau iterasi maksimum tercapai.",
    ],
    controls: [
      ["Contoh", "preset dari soal ujian lama yang langsung menghitung."],
      ["Titik data", "2–20 vektor dipisahkan titik koma, tiap vektor 1–6 angka dipisahkan koma, desimal memakai titik."],
      ["Centroid awal", "1–5 vektor berdimensi sama; banyaknya menentukan k."],
      ["Iterasi maksimum", "bilangan bulat 1–20."],
      ["Distance", "Euclidean atau Manhattan."],
      ["Aturan seri", "cluster bernomor lebih kecil atau lebih besar."],
    ],
    assumptions: [
      "Centroid selalu mean anggota, juga pada distance Manhattan, sesuai soal ujian.",
      "Cluster tanpa anggota mempertahankan centroid lamanya.",
      "Diagram hanya memakai dua nilai pertama setiap vektor.",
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
  const metric = h("select", null, h("option", { value: "euclid", text: "Euclidean", selected: true }), h("option", { value: "manhattan", text: "Manhattan" }));
  const tie = h("select", null, h("option", { value: "low", text: "Nomor cluster lebih kecil", selected: true }), h("option", { value: "high", text: "Nomor cluster lebih besar" }));
  const error = ctx.errorBox();
  const status = ctx.status();
  const results = h("div");
  const manual = h("div");

  function emptySvg() {
    return s("svg", { viewBox: "0 0 320 40" });
  }
  const diagram = ctx.diagram(emptySvg(), "");

  function draw(frame) {
    function first(v) {
      return v[0];
    }
    function second(v) {
      return v.length > 1 ? v[1] : 0;
    }
    const all = frame.points.concat(frame.centers);
    let minX = first(all[0]);
    let maxX = minX;
    let minY = second(all[0]);
    let maxY = minY;
    for (const v of all) {
      minX = Math.min(minX, first(v));
      maxX = Math.max(maxX, first(v));
      minY = Math.min(minY, second(v));
      maxY = Math.max(maxY, second(v));
    }
    const width = 520;
    const height = 320;
    const pad = 40;
    const scale = Math.min((width - 2 * pad) / (maxX - minX || 1), (height - 2 * pad) / (maxY - minY || 1));
    const parts = [s("rect", { x: 0.5, y: 0.5, width: width - 1, height: height - 1, fill: "none", stroke: "currentColor", "stroke-opacity": 0.3 })];
    for (let i = 0; i < frame.points.length; i += 1) {
      const x = pad + (first(frame.points[i]) - minX) * scale;
      const y = height - pad - (second(frame.points[i]) - minY) * scale;
      parts.push(s("circle", { cx: x, cy: y, r: 5, fill: "currentColor" }));
      parts.push(s("text", { x: x + 8, y: y - 6, "font-size": 12, fill: "currentColor", text: `P${i + 1}:C${frame.assignment[i] + 1}` }));
    }
    for (let c = 0; c < frame.centers.length; c += 1) {
      const x = pad + (first(frame.centers[c]) - minX) * scale;
      const y = height - pad - (second(frame.centers[c]) - minY) * scale;
      parts.push(s("path", { d: `M${x - 8} ${y - 8}l16 16M${x + 8} ${y - 8}l-16 16`, stroke: "currentColor", "stroke-width": 2.5, fill: "none" }));
      parts.push(s("text", { x: x + 8, y: y + 18, "font-size": 12, "font-weight": "700", fill: "currentColor", text: `C${c + 1}` }));
    }
    return s("svg", { viewBox: `0 0 ${width} ${height}`, width, height, role: "img", "aria-label": "Titik data berlabel cluster dan centroid bertanda silang. Rincian ada pada tabel." }, ...parts);
  }

  const stepper = ctx.stepper((frame) => {
    const used = [];
    const next = [];
    for (let c = 0; c < frame.centers.length; c += 1) {
      used.push(`C${c + 1} ${vectorText(frame.centers[c])}`);
      next.push(`C${c + 1} ${vectorText(frame.nextCenters[c])}`);
    }
    let ending = "Lanjut ke iterasi berikutnya.";
    if (frame.stable) {
      ending = "Keanggotaan tidak berubah: konvergen.";
    } else if (frame.last) {
      ending = "Iterasi maksimum tercapai sebelum konvergensi terbukti.";
    }
    status.set(`Iterasi ${frame.iteration}. Centroid dipakai: ${used.join(", ")}. Square-error: ${fmt(frame.sse)}. Centroid baru: ${next.join(", ")}. ${ending}`);
    const headers = ["Titik", "Nilai"];
    for (let c = 0; c < frame.centers.length; c += 1) {
      headers.push(`Distance C${c + 1}`);
    }
    headers.push("Cluster");
    const rows = [];
    for (let i = 0; i < frame.points.length; i += 1) {
      const row = [`P${i + 1}`, vectorText(frame.points[i])];
      for (const d of frame.rows[i]) {
        row.push(fmt(d));
      }
      row.push(`C${frame.assignment[i] + 1}`);
      rows.push(row);
    }
    results.replaceChildren(ctx.table(headers, rows));
    manual.replaceChildren(...manualBlock(h, manualSections(frame)));
    diagram.set(draw(frame), `Centroid dipakai: ${used.join(", ")}.`);
  });

  function clear(text) {
    stepper.clear();
    error.hide();
    status.set(text);
    results.replaceChildren();
    manual.replaceChildren();
    diagram.set(emptySvg(), "");
  }

  function run() {
    const ok = ctx.guard(error, () => {
      const points = parseVectors(pts.value, "Titik", 2, 20);
      const centers = parseVectors(seeds.value, "Centroid", 1, 5);
      if (centers.length > points.length || centers[0].length !== points[0].length) {
        throw new Error("Centroid harus berdimensi sama dengan titik dan tidak lebih banyak dari titik.");
      }
      const maxIterations = Number(maxInput.value);
      if (maxInput.value.trim() === "" || !Number.isInteger(maxIterations) || maxIterations < 1 || maxIterations > 20) {
        throw new Error("Iterasi maksimum harus bilangan bulat 1–20.");
      }
      const frames = runKMeans(points, centers, maxIterations, metric.value, tie.value);
      stepper.load(frames, 0);
    });
    if (!ok) {
      stepper.clear();
      results.replaceChildren();
      manual.replaceChildren();
      diagram.set(emptySvg(), "");
      status.set("Belum dihitung.");
    }
  }

  preset.addEventListener("change", () => {
    const chosen = PRESETS[preset.value];
    pts.value = chosen.pts;
    seeds.value = chosen.seeds;
    maxInput.value = chosen.max;
    metric.value = chosen.metric;
    tie.value = chosen.tie;
    run();
  });
  const form = h("form", { novalidate: true },
    h("div", { class: "demo-controls" }, ctx.field("Contoh", preset), ctx.field("Titik data (pisahkan dengan titik koma)", pts), ctx.field("Centroid awal", seeds), ctx.field("Iterasi maksimum", maxInput), ctx.field("Distance", metric), ctx.field("Aturan seri", tie)),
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
  body.append(form, error.el, h("section", { "aria-label": "Hasil" }, h("h3", { text: "Hasil" }), status.el, stepper.el, results, diagram.el, manual));
}
