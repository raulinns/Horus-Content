export const meta = { title: "Support Vector Machine - Alpha, Bias, dan Prediksi" };

const PRESETS = {
  slide: { label: "Contoh slide: delapan titik", data: "3,1,1; 3,-1,1; 6,1,1; 6,-1,1; 1,0,-1; 0,1,-1; 0,-1,-1; -1,0,-1", sv: "5,1,2", kernel: "linear", query: "6,1" },
  dua: { label: "Latihan slide: dua titik", data: "3,1,1; 1,1,-1", sv: "1,2", kernel: "linear", query: "2.5,5" },
  jam: { label: "UAS 2025/2026: JamBelajar dan SkorLatihan", data: "4,2,1; 2,1,1; 1,2,1; 1,0,-1; 0,1,-1; 1,1,-1", sv: "2,3,6", kernel: "linear", query: "3,3" },
  toko: { label: "UAS 2024/2025: transaksi toko", data: "3,5,1; 4,7,1; 6,1,-1; 7,6,1; 12,4,-1; 8,3,-1", sv: "3,4,6", kernel: "linear", query: "3,2; 7,1" },
  poli: { label: "Contoh slide: kernel polynomial derajat dua", data: "1,1; 2,1; 4,-1; 5,-1; 6,1", sv: "2,4,5", kernel: "poly", query: "3" },
};

function fmt(value) {
  return String(Math.round(value * 10000) / 10000).replace(".", ",");
}

function parseVectors(raw, name) {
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
        throw new Error(`${name} ke-${rows.length + 1} (${token}) harus berupa angka -1000 sampai 1000.`);
      }
      row.push(value);
    }
    rows.push(row);
  }
  return rows;
}

function vectorText(vector) {
  const parts = [];
  for (const value of vector) {
    parts.push(fmt(value));
  }
  return `(${parts.join("; ")})`;
}

function dot(a, b) {
  let sum = 0;
  for (let d = 0; d < a.length; d += 1) {
    sum += a[d] * b[d];
  }
  return sum;
}

function kernelValue(kernel, a, b) {
  const product = dot(a, b);
  return kernel === "linear" ? product : (product + 1) * (product + 1);
}

// Eliminasi Gauss dengan pivot parsial untuk sistem persegi.
function solve(matrix, right) {
  const size = right.length;
  const rows = [];
  for (let i = 0; i < size; i += 1) {
    rows.push(matrix[i].concat([right[i]]));
  }
  for (let column = 0; column < size; column += 1) {
    let pivot = column;
    for (let r = column + 1; r < size; r += 1) {
      if (Math.abs(rows[r][column]) > Math.abs(rows[pivot][column])) {
        pivot = r;
      }
    }
    if (Math.abs(rows[pivot][column]) < 1e-9) {
      throw new Error("Sistem persamaan singular: periksa pilihan support vector.");
    }
    const swap = rows[column];
    rows[column] = rows[pivot];
    rows[pivot] = swap;
    for (let r = 0; r < size; r += 1) {
      if (r === column) {
        continue;
      }
      const factor = rows[r][column] / rows[column][column];
      for (let c = column; c <= size; c += 1) {
        rows[r][c] -= factor * rows[column][c];
      }
    }
  }
  const answer = [];
  for (let i = 0; i < size; i += 1) {
    answer.push(rows[i][size] / rows[i][i]);
  }
  return answer;
}

function train(data, indices, kernel) {
  const matrix = [];
  const right = [];
  for (const i of indices) {
    const line = [];
    for (const j of indices) {
      line.push(data[j].y * kernelValue(kernel, data[j].x, data[i].x));
    }
    line.push(1);
    matrix.push(line);
    right.push(data[i].y);
  }
  const constraint = [];
  for (const j of indices) {
    constraint.push(data[j].y);
  }
  constraint.push(0);
  matrix.push(constraint);
  right.push(0);
  const answer = solve(matrix, right);
  return { matrix, right, alpha: answer.slice(0, indices.length), bias: answer[indices.length] };
}

function equationText(row, right, indices) {
  const terms = [];
  for (let k = 0; k < indices.length; k += 1) {
    terms.push(`(${fmt(row[k])}) a${indices[k] + 1}`);
  }
  if (row[indices.length] !== 0) {
    terms.push("b");
  }
  return `${terms.join(" + ")} = ${fmt(right)}`;
}

function manualSections(data, indices, model, kernel, queries) {
  const kernelLines = [kernel === "linear" ? "K(x,z) = x.z" : "K(x,z) = (x.z + 1)^2"];
  for (const i of indices) {
    for (const j of indices) {
      if (j >= i) {
        kernelLines.push(`K(x${i + 1}, x${j + 1}) = ${fmt(kernelValue(kernel, data[i].x, data[j].x))}`);
      }
    }
  }
  const equations = [];
  for (let r = 0; r < indices.length; r += 1) {
    equations.push(`x${indices[r] + 1}: jumlah a_j y_j K(x_j, x${indices[r] + 1}) + b = y -> ${equationText(model.matrix[r], model.right[r], indices)}`);
  }
  equations.push(`Syarat jumlah a_i y_i = 0 -> ${equationText(model.matrix[indices.length], 0, indices)}`);
  const solution = [];
  for (let k = 0; k < indices.length; k += 1) {
    solution.push(`a${indices[k] + 1} = ${fmt(model.alpha[k])}`);
  }
  solution.push(`b = ${fmt(model.bias)}`);
  const sections = [
    { title: "Nilai kernel antar support vector", lines: kernelLines },
    { title: "Sistem persamaan", lines: equations },
    { title: "Solusi", lines: solution },
  ];
  if (kernel === "linear") {
    const weights = [];
    const lines = [];
    for (let d = 0; d < data[0].x.length; d += 1) {
      let sum = 0;
      const terms = [];
      for (let k = 0; k < indices.length; k += 1) {
        const row = data[indices[k]];
        sum += model.alpha[k] * row.y * row.x[d];
        terms.push(`(${fmt(model.alpha[k])})(${row.y})(${fmt(row.x[d])})`);
      }
      weights.push(sum);
      lines.push(`w${d + 1} = jumlah a y x${d + 1} = ${terms.join(" + ")} = ${fmt(sum)}`);
    }
    const norm = Math.sqrt(dot(weights, weights));
    lines.push(`Margin = 2 / ||w|| = 2 / ${fmt(norm)} = ${fmt(2 / norm)}`);
    sections.push({ title: "Bobot dan margin", lines });
  }
  const predictions = [];
  for (const query of queries) {
    let total = model.bias;
    const terms = [];
    for (let k = 0; k < indices.length; k += 1) {
      const row = data[indices[k]];
      const value = kernelValue(kernel, row.x, query);
      total += model.alpha[k] * row.y * value;
      terms.push(`(${fmt(model.alpha[k])})(${row.y})(${fmt(value)})`);
    }
    const label = total >= 0 ? "+1" : "-1";
    predictions.push(`f${vectorText(query)} = ${terms.join(" + ")} + (${fmt(model.bias)}) = ${fmt(total)}, kelas ${label}`);
  }
  sections.push({ title: "Prediksi: f(z) = jumlah a_i y_i K(x_i, z) + b", lines: predictions });
  const checks = [];
  for (let i = 0; i < data.length; i += 1) {
    let total = model.bias;
    for (let k = 0; k < indices.length; k += 1) {
      const row = data[indices[k]];
      total += model.alpha[k] * row.y * kernelValue(kernel, row.x, data[i].x);
    }
    const value = data[i].y * total;
    checks.push(`x${i + 1}: y f(x) = ${fmt(value)} ${value >= 1 - 1e-6 ? "(memenuhi >= 1)" : "(melanggar margin: periksa support vector)"}`);
  }
  sections.push({ title: "Pemeriksaan semua data latih", lines: checks });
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
  const { h } = ctx;
  const body = ctx.shell(root, {
    title: "Support Vector Machine - Alpha, Bias, dan Prediksi",
    summary: "Hitung alpha, bias, bobot, margin, dan prediksi dari support vector yang diketahui.",
    purpose: "Berlatih menyusun sistem persamaan SVM yang diminta pada soal ujian.",
    algorithm: [
      "Hitung nilai kernel antar support vector.",
      "Tulis satu persamaan untuk setiap support vector: f(x) sama dengan labelnya.",
      "Tambahkan syarat jumlah alpha kali label sama dengan nol.",
      "Selesaikan sistem untuk alpha dan bias, lalu hitung bobot, margin, dan prediksi.",
    ],
    controls: [
      ["Contoh", "preset dari slide dan soal ujian yang langsung menghitung."],
      ["Data", "baris dipisahkan titik koma; nilai feature lalu label 1 atau -1 sebagai nilai terakhir."],
      ["Support vector", "nomor baris data, 2–6 nomor dipisahkan koma."],
      ["Kernel", "linear atau polynomial (x.z + 1)^2."],
      ["Data uji", "1–6 vektor feature dipisahkan titik koma, desimal memakai titik."],
    ],
    assumptions: [
      "Support vector diberikan oleh soal (misalnya hasil QP solver); demo tidak mencarinya.",
      "Hard margin: setiap support vector tepat berada pada bidang pembatas.",
      "Nilai f(z) sama dengan nol dimasukkan ke kelas +1.",
    ],
  });

  const options = [];
  for (const key of Object.keys(PRESETS)) {
    options.push(h("option", { value: key, text: PRESETS[key].label }));
  }
  const preset = h("select", { "data-role": "preset" }, ...options);
  const dataInput = h("input", { type: "text", value: PRESETS.slide.data });
  const svInput = h("input", { type: "text", value: PRESETS.slide.sv });
  const kernel = h("select", null, h("option", { value: "linear", text: "Linear", selected: true }), h("option", { value: "poly", text: "Polynomial derajat dua" }));
  const queryInput = h("input", { type: "text", value: PRESETS.slide.query });
  const error = ctx.errorBox();
  const status = ctx.status();
  const manual = h("div");

  function clear(text) {
    error.hide();
    status.set(text);
    manual.replaceChildren();
  }

  function run() {
    const ok = ctx.guard(error, () => {
      const rows = parseVectors(dataInput.value, "Data");
      if (rows.length < 2 || rows.length > 20) {
        throw new Error("Masukkan 2–20 baris data.");
      }
      const data = [];
      for (let i = 0; i < rows.length; i += 1) {
        const row = rows[i];
        const label = row[row.length - 1];
        if (row.length < 2 || row.length > 6 || row.length !== rows[0].length || (label !== 1 && label !== -1)) {
          throw new Error(`Data ke-${i + 1} harus berisi feature lalu label 1 atau -1.`);
        }
        data.push({ x: row.slice(0, -1), y: label });
      }
      const numbers = ctx.integers(svInput.value, 1, data.length, [2, 6]);
      const indices = [];
      for (const n of numbers) {
        if (indices.includes(n - 1)) {
          throw new Error(`Support vector ${n} ditulis dua kali.`);
        }
        indices.push(n - 1);
      }
      const queries = parseVectors(queryInput.value, "Data uji");
      if (queries.length < 1 || queries.length > 6) {
        throw new Error("Masukkan 1–6 data uji.");
      }
      for (const query of queries) {
        if (query.length !== data[0].x.length) {
          throw new Error("Data uji harus berdimensi sama dengan data latih.");
        }
      }
      const model = train(data, indices, kernel.value);
      const parts = [];
      let negative = false;
      for (let k = 0; k < indices.length; k += 1) {
        parts.push(`a${indices[k] + 1} = ${fmt(model.alpha[k])}`);
        negative = negative || model.alpha[k] < -1e-9;
      }
      const warning = negative ? " Ada alpha negatif, sehingga pilihan support vector tidak valid." : "";
      status.set(`${parts.join(", ")}, b = ${fmt(model.bias)}.${warning}`);
      manual.replaceChildren(...manualBlock(h, manualSections(data, indices, model, kernel.value, queries)));
    });
    if (!ok) {
      status.set("Belum dihitung.");
      manual.replaceChildren();
    }
  }

  preset.addEventListener("change", () => {
    const chosen = PRESETS[preset.value];
    dataInput.value = chosen.data;
    svInput.value = chosen.sv;
    kernel.value = chosen.kernel;
    queryInput.value = chosen.query;
    run();
  });
  const form = h("form", { novalidate: true },
    h("div", { class: "demo-controls" }, ctx.field("Contoh", preset), ctx.field("Data feature,label (pisahkan dengan titik koma)", dataInput), ctx.field("Nomor support vector", svInput), ctx.field("Kernel", kernel), ctx.field("Data uji", queryInput)),
    ctx.actions("Hitung", () => {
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
  body.append(form, error.el, h("section", { "aria-label": "Hasil" }, h("h3", { text: "Hasil" }), status.el, manual));
}
