export const meta = { title: "Clustering - DBSCAN" };

const SLIDE = "2,10; 2,5; 8,4; 5,8; 7,5; 6,4; 1,2; 4,9";
const MATRIX = "0,1,1.41,8.60,9.22,99.09,1,1; 1,0,1,7.81,8.49,87.32,1.41,2; 1.41,1,0,7.28,8.06,86.62,1,2.24; 8.60,7.81,7.28,0,1,74.53,8.06,9.22; 9.22,8.49,8.06,1,0,73.81,8.6,9.89; 99.09,87.32,86.62,74.53,73.81,0,87.68,89.22; 1,1.41,1,8.06,8.6,87.68,0,1.41; 1,2,2.24,9.22,9.89,89.22,1.41,0";
const PRESETS = {
  dua: { label: "Delapan titik slide, Eps 2", data: SLIDE, mode: "euclid", eps: "2", min: "2" },
  akar: { label: "Delapan titik slide, Eps akar dari 10", data: SLIDE, mode: "euclid", eps: "3.1623", min: "2" },
  garis: { label: "UAS 2024/2025: delapan titik", data: "1,1; 1,2; 1,3; 1,10; 1,23; 1,24; 1,25; 1,35", mode: "euclid", eps: "1", min: "3" },
  latihan: { label: "Latihan UAS: lima titik", data: "6,8; 7,4; 8,3; 2,1; 1,2", mode: "euclid", eps: "3", min: "2" },
  matriks: { label: "UAS 2025/2026: matriks distance, Eps 0,2", data: MATRIX, mode: "matrix", eps: "0.2", min: "3" },
};

function fmt(value) {
  return String(Math.round(value * 1000) / 1000).replace(".", ",");
}

function parseRows(raw) {
  const rows = [];
  for (const piece of raw.split(";")) {
    const token = piece.trim();
    if (token === "") {
      continue;
    }
    const row = [];
    for (const part of token.split(",")) {
      const text = part.trim();
      const value = Number(text);
      if (text === "" || !Number.isFinite(value) || Math.abs(value) > 1000) {
        throw new Error(`Baris ke-${rows.length + 1} (${token}) harus berupa angka -1000 sampai 1000 dipisahkan koma.`);
      }
      row.push(value);
    }
    rows.push(row);
  }
  if (rows.length < 2 || rows.length > 20) {
    throw new Error("Masukkan 2–20 baris dipisahkan titik koma.");
  }
  return rows;
}

function distanceMatrix(rows, mode) {
  const matrix = [];
  const width = rows[0].length;
  for (let i = 0; i < rows.length; i += 1) {
    if (rows[i].length !== width) {
      throw new Error(`Baris ke-${i + 1} harus memiliki ${width} nilai.`);
    }
  }
  if (mode === "matrix") {
    if (width !== rows.length) {
      throw new Error("Matriks distance harus persegi.");
    }
    for (let i = 0; i < rows.length; i += 1) {
      for (let j = 0; j < rows.length; j += 1) {
        const diagonalWrong = i === j && rows[i][j] !== 0;
        if (rows[i][j] < 0 || diagonalWrong || Math.abs(rows[i][j] - rows[j][i]) > 1e-9) {
          throw new Error("Matriks distance harus simetris, tidak negatif, dan berdiagonal nol.");
        }
      }
    }
    return rows;
  }
  if (width > 6) {
    throw new Error("Titik memiliki paling banyak 6 nilai.");
  }
  for (const a of rows) {
    const line = [];
    for (const b of rows) {
      let sum = 0;
      for (let d = 0; d < width; d += 1) {
        const difference = a[d] - b[d];
        sum += mode === "euclid" ? difference * difference : Math.abs(difference);
      }
      line.push(mode === "euclid" ? Math.sqrt(sum) : sum);
    }
    matrix.push(line);
  }
  return matrix;
}

function dbscan(matrix, eps, minPts) {
  const neighbors = [];
  for (let i = 0; i < matrix.length; i += 1) {
    const list = [];
    for (let j = 0; j < matrix.length; j += 1) {
      if (matrix[i][j] <= eps + 1e-9) {
        list.push(j);
      }
    }
    neighbors.push(list);
  }
  const core = [];
  const cluster = [];
  for (let i = 0; i < matrix.length; i += 1) {
    core.push(neighbors[i].length >= minPts);
    cluster.push(0);
  }
  const trace = [];
  let count = 0;
  for (let start = 0; start < matrix.length; start += 1) {
    if (!core[start] || cluster[start] !== 0) {
      continue;
    }
    count += 1;
    cluster[start] = count;
    trace.push(`P${start + 1} adalah core point tanpa cluster: bentuk cluster C${count}`);
    const queue = [start];
    while (queue.length > 0) {
      const current = queue.shift();
      for (const other of neighbors[current]) {
        if (cluster[other] !== 0) {
          continue;
        }
        cluster[other] = count;
        trace.push(`P${other + 1} berada di lingkungan P${current + 1}: masuk C${count}${core[other] ? " dan diperluas (core)" : " sebagai border"}`);
        if (core[other]) {
          queue.push(other);
        }
      }
    }
  }
  return { neighbors, core, cluster, count, trace };
}

function typeName(result, i) {
  if (result.core[i]) {
    return "core";
  }
  return result.cluster[i] === 0 ? "noise" : "border";
}

function manualSections(matrix, result, eps, minPts) {
  const neighborLines = [];
  const typeLines = [];
  for (let i = 0; i < matrix.length; i += 1) {
    const parts = [];
    const names = [];
    for (let j = 0; j < matrix.length; j += 1) {
      const inside = matrix[i][j] <= eps + 1e-9;
      parts.push(`d(P${i + 1},P${j + 1})=${fmt(matrix[i][j])}${inside ? " (ya)" : ""}`);
      if (inside) {
        names.push(`P${j + 1}`);
      }
    }
    neighborLines.push(`P${i + 1}: ${parts.join(", ")}. N = {${names.join(", ")}}`);
    const size = result.neighbors[i].length;
    const type = typeName(result, i);
    let reason = `${size} >= ${minPts}, jadi core`;
    if (type === "border") {
      reason = `${size} < ${minPts}, tetapi berada di lingkungan core, jadi border`;
    } else if (type === "noise") {
      reason = `${size} < ${minPts} dan tidak terjangkau core, jadi noise`;
    }
    typeLines.push(`P${i + 1}: |N| = ${reason}`);
  }
  return [
    { title: `Lingkungan (distance <= ${fmt(eps)}, titik sendiri ikut dihitung)`, lines: neighborLines },
    { title: "Jenis titik", lines: typeLines },
    { title: "Pembentukan cluster", lines: result.trace.length > 0 ? result.trace : ["Tidak ada core point, sehingga tidak ada cluster."] },
  ];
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
  const { h } = ctx;
  const body = ctx.shell(root, {
    title: "Clustering - DBSCAN",
    summary: "Hitung lingkungan Eps, jenis titik, dan cluster, dari koordinat atau dari matriks distance.",
    purpose: "Berlatih menjawab soal DBSCAN: lingkungan, core, border, noise, dan anggota cluster.",
    algorithm: [
      "Tentukan distance setiap pasangan titik.",
      "Lingkungan sebuah titik berisi titik dengan distance tidak lebih dari Eps, termasuk dirinya.",
      "Titik dengan anggota lingkungan sedikitnya MinPts adalah core point.",
      "Bentuk cluster dari core point dan perluas hanya melalui core point.",
      "Titik bukan core yang terjangkau menjadi border; sisanya noise.",
    ],
    controls: [
      ["Contoh", "preset dari slide dan soal ujian yang langsung menghitung."],
      ["Data", "2–20 baris dipisahkan titik koma; koordinat 1–6 nilai atau satu baris matriks distance; desimal memakai titik."],
      ["Jenis data", "koordinat dengan distance Euclidean, koordinat dengan Manhattan, atau matriks distance."],
      ["Eps", "radius lingkungan, lebih dari 0 sampai 3000."],
      ["MinPts", "bilangan bulat 1–20."],
    ],
    assumptions: [
      "Titik diproses menurut urutan input.",
      "Border point yang terjangkau dua cluster masuk ke cluster yang terbentuk lebih dulu.",
      "Bila soal menulis aturan lebih dari MinPts, naikkan MinPts satu angka.",
    ],
  });

  const options = [];
  for (const key of Object.keys(PRESETS)) {
    options.push(h("option", { value: key, text: PRESETS[key].label }));
  }
  const preset = h("select", { "data-role": "preset" }, ...options);
  const dataInput = h("input", { type: "text", value: PRESETS.dua.data });
  const mode = h("select", null, h("option", { value: "euclid", text: "Koordinat, Euclidean", selected: true }), h("option", { value: "manhattan", text: "Koordinat, Manhattan" }), h("option", { value: "matrix", text: "Matriks distance" }));
  const epsInput = h("input", { type: "text", inputmode: "decimal", value: PRESETS.dua.eps });
  const minInput = h("input", { type: "text", inputmode: "numeric", value: PRESETS.dua.min });
  const error = ctx.errorBox();
  const status = ctx.status();
  const results = h("div");
  const manual = h("div");

  function clear(text) {
    error.hide();
    status.set(text);
    results.replaceChildren();
    manual.replaceChildren();
  }

  function run() {
    const ok = ctx.guard(error, () => {
      const matrix = distanceMatrix(parseRows(dataInput.value), mode.value);
      const eps = Number(epsInput.value);
      if (epsInput.value.trim() === "" || !Number.isFinite(eps) || eps <= 0 || eps > 3000) {
        throw new Error("Eps harus angka lebih dari 0 sampai 3000.");
      }
      const minPts = Number(minInput.value);
      if (minInput.value.trim() === "" || !Number.isInteger(minPts) || minPts < 1 || minPts > 20) {
        throw new Error("MinPts harus bilangan bulat 1–20.");
      }
      const result = dbscan(matrix, eps, minPts);
      const groups = [];
      for (let c = 1; c <= result.count; c += 1) {
        const members = [];
        for (let i = 0; i < matrix.length; i += 1) {
          if (result.cluster[i] === c) {
            members.push(`P${i + 1}`);
          }
        }
        groups.push(`C${c} = {${members.join(", ")}}`);
      }
      const noise = [];
      const rows = [];
      for (let i = 0; i < matrix.length; i += 1) {
        const type = typeName(result, i);
        if (type === "noise") {
          noise.push(`P${i + 1}`);
        }
        const names = [];
        for (const j of result.neighbors[i]) {
          names.push(`P${j + 1}`);
        }
        rows.push([`P${i + 1}`, names.join(", "), String(names.length), type, result.cluster[i] === 0 ? "-" : `C${result.cluster[i]}`]);
      }
      const groupText = groups.length > 0 ? groups.join("; ") : "tidak ada cluster";
      const noiseText = noise.length > 0 ? noise.join(", ") : "tidak ada";
      status.set(`Cluster: ${groupText}. Noise: ${noiseText}.`);
      results.replaceChildren(ctx.table(["Titik", "Lingkungan Eps", "Jumlah", "Jenis", "Cluster"], rows));
      manual.replaceChildren(...manualBlock(h, manualSections(matrix, result, eps, minPts)));
    });
    if (!ok) {
      status.set("Belum dihitung.");
      results.replaceChildren();
      manual.replaceChildren();
    }
  }

  preset.addEventListener("change", () => {
    const chosen = PRESETS[preset.value];
    dataInput.value = chosen.data;
    mode.value = chosen.mode;
    epsInput.value = chosen.eps;
    minInput.value = chosen.min;
    run();
  });
  const form = h("form", { novalidate: true },
    h("div", { class: "demo-controls" }, ctx.field("Contoh", preset), ctx.field("Data (pisahkan baris dengan titik koma)", dataInput), ctx.field("Jenis data", mode), ctx.field("Eps", epsInput), ctx.field("MinPts", minInput)),
    ctx.actions("Jalankan", () => {
      form.reset();
      preset.value = "dua";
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
  body.append(form, error.el, h("section", { "aria-label": "Hasil" }, h("h3", { text: "Hasil" }), status.el, results, manual));
}
