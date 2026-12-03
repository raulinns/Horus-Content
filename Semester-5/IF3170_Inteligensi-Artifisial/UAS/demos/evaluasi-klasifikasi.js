export const meta = { title: "Pengukuran Kinerja - Confusion Matrix, ROC AUC, dan McNemar" };

const PRESETS = {
  ujian: { label: "UAS 2024/2025: empat prediksi", data: "1,0.8; 0,0.6; 1,0.4; 0,0.2", threshold: "0.5", b: "6", c: "16" },
  tiga: { label: "UAS 2017/2018: prediksi perceptron", data: "1,1; 0,0; 0,1", threshold: "0.5", b: "121", c: "59" },
  delapan: { label: "Delapan prediksi dengan skor sama", data: "1,0.9; 1,0.8; 0,0.8; 1,0.6; 0,0.4; 1,0.3; 0,0.2; 0,0.1", threshold: "0.5", b: "10", c: "10" },
};

function fmt(value) {
  return String(Math.round(value * 10000) / 10000).replace(".", ",");
}

function parseData(raw) {
  const rows = [];
  for (const piece of raw.split(";")) {
    const token = piece.trim();
    if (token === "") {
      continue;
    }
    const parts = token.split(",");
    const target = parts.length === 2 ? parts[0].trim() : "";
    const scoreText = parts.length === 2 ? parts[1].trim() : "";
    const score = Number(scoreText);
    if ((target !== "0" && target !== "1") || scoreText === "" || !Number.isFinite(score) || score < 0 || score > 1) {
      throw new Error(`Data ke-${rows.length + 1} (${token}) harus berbentuk target,skor dengan target 0 atau 1 dan skor 0–1.`);
    }
    rows.push({ target: Number(target), score });
  }
  if (rows.length < 2 || rows.length > 30) {
    throw new Error("Masukkan 2–30 data dipisahkan titik koma.");
  }
  return rows;
}

function confusion(rows, threshold) {
  const count = { tp: 0, fp: 0, fn: 0, tn: 0 };
  for (const row of rows) {
    const guess = row.score >= threshold ? 1 : 0;
    if (guess === 1) {
      count[row.target === 1 ? "tp" : "fp"] += 1;
    } else {
      count[row.target === 1 ? "fn" : "tn"] += 1;
    }
  }
  return count;
}

function ratio(top, bottom) {
  return bottom === 0 ? 0 : top / bottom;
}

function rocPoints(rows) {
  const thresholds = [];
  for (const row of rows) {
    if (!thresholds.includes(row.score)) {
      thresholds.push(row.score);
    }
  }
  thresholds.sort((a, b) => b - a);
  const points = [{ threshold: null, fpr: 0, tpr: 0, count: null }];
  for (const threshold of thresholds) {
    const count = confusion(rows, threshold);
    points.push({ threshold, fpr: ratio(count.fp, count.fp + count.tn), tpr: ratio(count.tp, count.tp + count.fn), count });
  }
  return points;
}

function manualSections(rows, threshold, b, c) {
  const count = confusion(rows, threshold);
  const total = rows.length;
  const accuracy = ratio(count.tp + count.tn, total);
  const precision = ratio(count.tp, count.tp + count.fp);
  const recall = ratio(count.tp, count.tp + count.fn);
  const specificity = ratio(count.tn, count.tn + count.fp);
  const f1 = ratio(2 * precision * recall, precision + recall);
  const metricLines = [
    `TP = ${count.tp}, FP = ${count.fp}, FN = ${count.fn}, TN = ${count.tn}`,
    `Accuracy = (TP + TN) / total = (${count.tp} + ${count.tn}) / ${total} = ${fmt(accuracy)}`,
    `Precision = TP / (TP + FP) = ${count.tp} / ${count.tp + count.fp} = ${fmt(precision)}`,
    `Recall = TP / (TP + FN) = ${count.tp} / ${count.tp + count.fn} = ${fmt(recall)}`,
    `Specificity = TN / (TN + FP) = ${count.tn} / ${count.tn + count.fp} = ${fmt(specificity)}`,
    `F1 = 2PR / (P + R) = 2 x ${fmt(precision)} x ${fmt(recall)} / (${fmt(precision)} + ${fmt(recall)}) = ${fmt(f1)}`,
  ];
  const points = rocPoints(rows);
  const rocLines = [];
  for (const point of points) {
    if (point.threshold === null) {
      rocLines.push("Titik awal (threshold di atas semua skor): FPR 0, TPR 0");
      continue;
    }
    const k = point.count;
    rocLines.push(`Threshold ${fmt(point.threshold)}: TPR = ${k.tp}/${k.tp + k.fn} = ${fmt(point.tpr)}, FPR = ${k.fp}/${k.fp + k.tn} = ${fmt(point.fpr)}`);
  }
  let area = 0;
  const areaLines = [];
  for (let i = 1; i < points.length; i += 1) {
    const width = points[i].fpr - points[i - 1].fpr;
    if (width <= 0) {
      continue;
    }
    const height = (points[i].tpr + points[i - 1].tpr) / 2;
    area += width * height;
    areaLines.push(`(${fmt(points[i].fpr)} - ${fmt(points[i - 1].fpr)}) x (${fmt(points[i - 1].tpr)} + ${fmt(points[i].tpr)})/2 = ${fmt(width * height)}`);
  }
  areaLines.push(`AUC = jumlah luas trapesium = ${fmt(area)}`);
  const sections = [
    { title: `Confusion matrix dan metrik pada threshold ${fmt(threshold)}`, lines: metricLines },
    { title: "Titik kurva ROC", lines: rocLines },
    { title: "Luas di bawah kurva", lines: areaLines },
  ];
  let chi = null;
  if (b + c > 0) {
    chi = ((b - c) * (b - c)) / (b + c);
    const verdict = [
      `chi^2 = (b - c)^2 / (b + c) = (${b} - ${c})^2 / (${b} + ${c}) = ${fmt(chi)}`,
      `alpha 0,05 (critical 3,841): H0 ${chi > 3.841 ? "ditolak" : "tidak ditolak"}`,
      `alpha 0,01 (critical 6,635): H0 ${chi > 6.635 ? "ditolak" : "tidak ditolak"}`,
      `alpha 0,001 (critical 10,828): H0 ${chi > 10.828 ? "ditolak" : "tidak ditolak"}`,
    ];
    sections.push({ title: "Uji McNemar", lines: verdict });
  }
  return { sections, accuracy, precision, recall, f1, area, chi, count };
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
    title: "Pengukuran Kinerja - Confusion Matrix, ROC AUC, dan McNemar",
    summary: "Hitung confusion matrix, metrik klasifikasi, titik ROC, AUC, dan statistik McNemar.",
    purpose: "Berlatih menghitung metrik evaluasi dengan tangan.",
    algorithm: [
      "Prediksi 1 bila skor tidak kurang dari threshold.",
      "Hitung TP, FP, FN, TN dan metriknya.",
      "Untuk ROC, pakai setiap skor unik sebagai threshold dari besar ke kecil.",
      "Hitung AUC dengan aturan trapesium.",
      "Hitung McNemar dari dua sel ketidaksepakatan b dan c.",
    ],
    controls: [
      ["Contoh", "preset yang langsung menghitung."],
      ["Data", "2–30 pasangan target,skor dipisahkan titik koma; target 0 atau 1, skor 0–1 dengan desimal titik."],
      ["Threshold", "angka 0–1."],
      ["b dan c", "bilangan bulat 0–100000: model pertama benar dan kedua salah, serta kebalikannya."],
    ],
    assumptions: [
      "Metrik dengan penyebut nol ditulis 0.",
      "McNemar tanpa koreksi kontinuitas, sama dengan materi.",
      "Preset b dan c berasal dari contoh materi, tidak terkait data prediksi.",
    ],
  });

  const options = [];
  for (const key of Object.keys(PRESETS)) {
    options.push(h("option", { value: key, text: PRESETS[key].label }));
  }
  const preset = h("select", { "data-role": "preset" }, ...options);
  const dataInput = h("input", { type: "text", value: PRESETS.ujian.data });
  const thresholdInput = h("input", { type: "text", inputmode: "decimal", value: PRESETS.ujian.threshold });
  const bInput = h("input", { type: "text", inputmode: "numeric", value: PRESETS.ujian.b });
  const cInput = h("input", { type: "text", inputmode: "numeric", value: PRESETS.ujian.c });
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

  function wholeNumber(input, name) {
    const value = Number(input.value);
    if (input.value.trim() === "" || !Number.isInteger(value) || value < 0 || value > 100000) {
      throw new Error(`${name} harus bilangan bulat 0–100000.`);
    }
    return value;
  }

  function run() {
    const ok = ctx.guard(error, () => {
      const rows = parseData(dataInput.value);
      const threshold = Number(thresholdInput.value);
      if (thresholdInput.value.trim() === "" || !Number.isFinite(threshold) || threshold < 0 || threshold > 1) {
        throw new Error("Threshold harus angka 0–1.");
      }
      const report = manualSections(rows, threshold, wholeNumber(bInput, "b"), wholeNumber(cInput, "c"));
      const chiText = report.chi === null ? "" : ` McNemar chi^2 ${fmt(report.chi)}.`;
      status.set(`Accuracy ${fmt(report.accuracy)}, precision ${fmt(report.precision)}, recall ${fmt(report.recall)}, F1 ${fmt(report.f1)}, AUC ${fmt(report.area)}.${chiText}`);
      results.replaceChildren(ctx.table(["", "Prediksi 1", "Prediksi 0"], [
        ["Target 1", String(report.count.tp), String(report.count.fn)],
        ["Target 0", String(report.count.fp), String(report.count.tn)],
      ]));
      manual.replaceChildren(...manualBlock(h, report.sections));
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
    thresholdInput.value = chosen.threshold;
    bInput.value = chosen.b;
    cInput.value = chosen.c;
    run();
  });
  const form = h("form", { novalidate: true },
    h("div", { class: "demo-controls" }, ctx.field("Contoh", preset), ctx.field("Data target,skor (pisahkan dengan titik koma)", dataInput), ctx.field("Threshold", thresholdInput), ctx.field("McNemar b", bInput), ctx.field("McNemar c", cInput)),
    ctx.actions("Hitung metrik", () => {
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
  body.append(form, error.el, h("section", { "aria-label": "Hasil" }, h("h3", { text: "Hasil" }), status.el, results, manual));
}
