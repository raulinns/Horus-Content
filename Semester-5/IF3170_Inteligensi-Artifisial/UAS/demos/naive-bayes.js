export const meta = { title: "Naive Bayes - Klasifikasi dan Laplace Smoothing" };

const TENNIS = "Sunny,Hot,High,Weak,No; Sunny,Hot,High,Strong,No; Overcast,Hot,High,Weak,Yes; Rain,Mild,High,Weak,Yes; Rain,Cool,Normal,Weak,Yes; Rain,Cool,Normal,Strong,No; Overcast,Cool,Normal,Strong,Yes; Sunny,Mild,High,Weak,No; Sunny,Cool,Normal,Weak,Yes; Rain,Mild,Normal,Weak,Yes; Sunny,Mild,Normal,Strong,Yes; Overcast,Mild,High,Strong,Yes; Overcast,Hot,Normal,Weak,Yes; Rain,Mild,High,Strong,No";
const TENNIS_EXAMPLE_TWO = "Sunny,Hot,High,Weak,No; Sunny,Hot,High,Strong,No; Overcast,Mild,High,Weak,Yes; Rain,Mild,High,Weak,Yes; Rain,Cool,Normal,Weak,Yes; Rain,Cool,Normal,Strong,No; Overcast,Cool,Normal,Strong,Yes; Sunny,Mild,High,Weak,No; Sunny,Cool,Normal,Weak,Yes; Rain,Mild,Normal,Weak,Yes; Sunny,Mild,Normal,Strong,Yes; Overcast,Mild,High,Strong,Yes; Overcast,Mild,Normal,Weak,Yes; Rain,Mild,High,Strong,No";
const HOBBY = "nonton,remaja,sma,1; nonton,dewasa,s1,2; nonton,dewasa,diploma,3; baca,dewasa,s1,3; olahraga,dewasa-muda,s1,2; olahraga,dewasa-muda,diploma,3; nonton,dewasa-muda,sma,1; olahraga,dewasa-muda,sma,1; baca,dewasa-muda,sma,1; nonton,dewasa-muda,s1,3; baca,remaja,diploma,1; nonton,remaja,diploma,2; nonton,dewasa,sma,3";
const PRESETS = {
  tennis: { label: "Slide: Play Tennis", data: TENNIS, query: "Sunny,Cool,High,Strong", laplace: false },
  nol: { label: "Slide: peluang nol tanpa smoothing", data: TENNIS_EXAMPLE_TWO, query: "Overcast,Hot,High,Strong", laplace: false },
  laplace: { label: "Slide: Laplace smoothing", data: TENNIS_EXAMPLE_TWO, query: "Overcast,Hot,High,Strong", laplace: true },
  hobi: { label: "UAS 2020/2021: data hobi", data: HOBBY, query: "olahraga,dewasa,s1", laplace: false },
  konsep: { label: "UAS 2021/2022: tiga attribute", data: "L,M,M,Yes; H,M,M,Yes; M,M,M,No; M,H,H,No", query: "L,H,M", laplace: false },
};

function fmt(value) {
  if (value !== 0 && Math.abs(value) < 0.0001) {
    return value.toExponential(3).replace(".", ",");
  }
  return String(Math.round(value * 100000) / 100000).replace(".", ",");
}

function parseRow(token, name) {
  const cells = [];
  for (const part of token.split(",")) {
    const cell = part.trim();
    if (cell === "" || cell.length > 20) {
      throw new Error(`${name} (${token}) berisi nilai kosong atau terlalu panjang.`);
    }
    cells.push(cell);
  }
  return cells;
}

function parseData(raw) {
  const rows = [];
  for (const piece of raw.split(";")) {
    if (piece.trim() !== "") {
      rows.push(parseRow(piece.trim(), `Data ke-${rows.length + 1}`));
    }
  }
  if (rows.length < 2 || rows.length > 40) {
    throw new Error("Masukkan 2–40 contoh dipisahkan titik koma.");
  }
  for (let i = 0; i < rows.length; i += 1) {
    if (rows[i].length < 2 || rows[i].length > 9 || rows[i].length !== rows[0].length) {
      throw new Error(`Data ke-${i + 1} harus berisi ${rows[0].length} nilai dengan kelas di akhir.`);
    }
  }
  return rows;
}

function classify(rows, query, laplace) {
  const target = rows[0].length - 1;
  const classes = [];
  for (const row of rows) {
    if (!classes.includes(row[target])) {
      classes.push(row[target]);
    }
  }
  const scores = [];
  for (const label of classes) {
    let size = 0;
    for (const row of rows) {
      size += row[target] === label ? 1 : 0;
    }
    const priorTop = laplace ? size + 1 : size;
    const priorBottom = laplace ? rows.length + classes.length : rows.length;
    let score = priorTop / priorBottom;
    const lines = [`P(${label}) = ${priorTop}/${priorBottom} = ${fmt(score)}`];
    const factors = [`${priorTop}/${priorBottom}`];
    for (let a = 0; a < target; a += 1) {
      const values = [];
      let count = 0;
      for (const row of rows) {
        if (!values.includes(row[a])) {
          values.push(row[a]);
        }
        count += row[target] === label && row[a] === query[a] ? 1 : 0;
      }
      const top = laplace ? count + 1 : count;
      const bottom = laplace ? size + values.length : size;
      score *= top / bottom;
      factors.push(`${top}/${bottom}`);
      const rule = laplace ? ` (hitungan ${count} + 1, ukuran kelas ${size} + ${values.length} nilai)` : "";
      lines.push(`P(A${a + 1} = ${query[a]} | ${label}) = ${top}/${bottom}${rule}`);
    }
    lines.push(`Skor ${label} = ${factors.join(" x ")} = ${fmt(score)}`);
    scores.push({ label, score, lines });
  }
  return scores;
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
    title: "Naive Bayes - Klasifikasi dan Laplace Smoothing",
    summary: "Hitung prior, conditional probability, skor setiap kelas, dan posterior, dengan atau tanpa Laplace smoothing.",
    purpose: "Berlatih menulis setiap pecahan Naive Bayes seperti yang diminta pada soal.",
    algorithm: [
      "Hitung prior setiap kelas dari frekuensi.",
      "Hitung P(attribute = nilai | kelas) untuk setiap nilai pada query.",
      "Kalikan prior dan semua conditional probability.",
      "Pilih skor terbesar dan normalisasi untuk memperoleh posterior.",
    ],
    controls: [
      ["Contoh", "preset dari slide dan soal ujian yang langsung menghitung."],
      ["Training data", "2–40 contoh dipisahkan titik koma; nilai attribute lalu kelas, dipisahkan koma."],
      ["Query", "nilai attribute dengan urutan yang sama."],
      ["Laplace smoothing", "tambah 1 pada setiap hitungan."],
    ],
    assumptions: [
      "Semua attribute diskret dan peka huruf besar kecil.",
      "Banyak nilai attribute dihitung dari training data.",
      "Bila skor tertinggi seri, demo menyatakan seri; ikuti kelas default pada soal.",
    ],
  });

  const options = [];
  for (const key of Object.keys(PRESETS)) {
    options.push(h("option", { value: key, text: PRESETS[key].label }));
  }
  const preset = h("select", { "data-role": "preset" }, ...options);
  const dataInput = h("input", { type: "text", value: PRESETS.tennis.data });
  const queryInput = h("input", { type: "text", value: PRESETS.tennis.query });
  const laplace = h("input", { type: "checkbox" });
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
      const rows = parseData(dataInput.value);
      const query = parseRow(queryInput.value.trim(), "Query");
      if (query.length !== rows[0].length - 1) {
        throw new Error(`Query harus berisi ${rows[0].length - 1} nilai attribute.`);
      }
      const scores = classify(rows, query, laplace.checked);
      let total = 0;
      let best = scores[0];
      for (const item of scores) {
        total += item.score;
        if (item.score > best.score) {
          best = item;
        }
      }
      let winners = 0;
      for (const item of scores) {
        winners += Math.abs(item.score - best.score) <= 1e-12 ? 1 : 0;
      }
      status.set(winners > 1 || total === 0 ? "Skor tertinggi seri: Naive Bayes tidak dapat memutuskan tanpa aturan seri." : `Prediksi: ${best.label}.`);
      const table = [];
      const sections = [];
      const normalise = [];
      for (const item of scores) {
        const posterior = total > 0 ? item.score / total : null;
        table.push([item.label, fmt(item.score), posterior === null ? "-" : fmt(posterior)]);
        sections.push({ title: `Kelas ${item.label}`, lines: item.lines });
        if (posterior !== null) {
          normalise.push(`P(${item.label} | query) = ${fmt(item.score)} / ${fmt(total)} = ${fmt(posterior)}`);
        }
      }
      sections.push({ title: "Normalisasi", lines: normalise.length > 0 ? normalise : ["Semua skor nol."] });
      results.replaceChildren(ctx.table(["Kelas", "Skor", "Posterior"], table));
      manual.replaceChildren(...manualBlock(h, sections));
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
    queryInput.value = chosen.query;
    laplace.checked = chosen.laplace;
    run();
  });
  const form = h("form", { novalidate: true },
    h("div", { class: "demo-controls" }, ctx.field("Contoh", preset), ctx.field("Training data (pisahkan contoh dengan titik koma)", dataInput), ctx.field("Query", queryInput), ctx.field("Laplace smoothing", laplace)),
    ctx.actions("Klasifikasikan", () => {
      form.reset();
      preset.value = "tennis";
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
