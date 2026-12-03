export const meta = { title: "Clustering - Evaluasi Cluster" };

const PRESETS = {
  wss: { label: "Slide: WSS dan BSS dua cluster", points: "1,1,A; 2,1,A; 4,2,B; 5,2,B" },
  satu: { label: "Slide: WSS dan BSS satu cluster", points: "1,1,A; 2,1,A; 4,1,B; 5,1,B" },
  latihan: { label: "Latihan UAS: hasil DBSCAN lima titik", points: "6,8,3,A; 7,4,1,B; 8,3,1,A; 2,1,2,B; 1,2,2,A" },
  purity: { label: "Slide: purity tiga cluster", points: "0,1,x; 0,1,x; 0,1,x; 0,1,x; 0,1,x; 0,1,o; 1,2,x; 1,2,o; 1,2,o; 1,2,o; 1,2,o; 1,2,d; 2,3,x; 2,3,x; 2,3,d; 2,3,d; 2,3,d" },
};

function fmt(value) {
  return String(Math.round(value * 10000) / 10000).replace(".", ",");
}

function parsePoints(raw) {
  const rows = [];
  let dimension = 0;
  for (const piece of raw.split(";")) {
    const token = piece.trim();
    if (token === "") {
      continue;
    }
    const parts = token.split(",");
    if (parts.length < 3 || parts.length > 8 || (dimension > 0 && parts.length !== dimension)) {
      throw new Error(`Data ke-${rows.length + 1} (${token}) harus berbentuk nilai..., cluster, kelas dengan banyak nilai yang sama.`);
    }
    dimension = parts.length;
    const x = [];
    for (let d = 0; d < parts.length - 2; d += 1) {
      const text = parts[d].trim();
      const value = Number(text);
      if (text === "" || !Number.isFinite(value) || Math.abs(value) > 1000) {
        throw new Error(`Data ke-${rows.length + 1}: nilai harus angka -1000 sampai 1000.`);
      }
      x.push(value);
    }
    const cluster = parts[parts.length - 2].trim();
    const label = parts[parts.length - 1].trim();
    if (cluster === "" || label === "" || cluster.length > 12 || label.length > 12) {
      throw new Error(`Data ke-${rows.length + 1}: cluster dan kelas tidak boleh kosong.`);
    }
    rows.push({ x, cluster, label });
  }
  if (rows.length < 2 || rows.length > 30) {
    throw new Error("Masukkan 2–30 data dipisahkan titik koma.");
  }
  return rows;
}

function distance(a, b) {
  let sum = 0;
  for (let d = 0; d < a.length; d += 1) {
    sum += (a[d] - b[d]) * (a[d] - b[d]);
  }
  return Math.sqrt(sum);
}

function meanOf(rows) {
  const mean = new Array(rows[0].x.length).fill(0);
  for (const row of rows) {
    for (let d = 0; d < mean.length; d += 1) {
      mean[d] += row.x[d] / rows.length;
    }
  }
  return mean;
}

function vectorText(vector) {
  const parts = [];
  for (const value of vector) {
    parts.push(fmt(value));
  }
  return `(${parts.join("; ")})`;
}

function groupBy(rows) {
  const groups = new Map();
  for (const row of rows) {
    if (!groups.has(row.cluster)) {
      groups.set(row.cluster, []);
    }
    groups.get(row.cluster).push(row);
  }
  return groups;
}

function evaluate(rows) {
  const groups = groupBy(rows);
  const total = meanOf(rows);
  let wss = 0;
  let bss = 0;
  const cohesion = [];
  const separation = [];
  const external = [];
  let entropyTotal = 0;
  let majorityTotal = 0;
  for (const [name, members] of groups) {
    const mean = meanOf(members);
    const terms = [];
    let inside = 0;
    for (const row of members) {
      const d = distance(row.x, mean);
      inside += d * d;
      terms.push(fmt(d * d));
    }
    wss += inside;
    cohesion.push(`Cluster ${name}: mean ${vectorText(mean)}; WSS = ${terms.join(" + ")} = ${fmt(inside)}`);
    const gap = distance(total, mean);
    bss += members.length * gap * gap;
    separation.push(`Cluster ${name}: ${members.length} x ||m - m_i||^2 = ${members.length} x ${fmt(gap * gap)} = ${fmt(members.length * gap * gap)}`);
    const counts = new Map();
    for (const row of members) {
      counts.set(row.label, (counts.get(row.label) || 0) + 1);
    }
    let entropy = 0;
    let majority = 0;
    const parts = [];
    for (const [label, count] of counts) {
      const p = count / members.length;
      entropy -= p * Math.log2(p);
      majority = Math.max(majority, count);
      parts.push(`-(${count}/${members.length}) log2(${count}/${members.length}) [${label}]`);
    }
    entropyTotal += (members.length / rows.length) * entropy;
    majorityTotal += majority;
    external.push(`Cluster ${name}: entropy = ${parts.join(" ")} = ${fmt(entropy)}; purity = ${majority}/${members.length} = ${fmt(majority / members.length)}`);
  }
  cohesion.push(`WSS total = ${fmt(wss)}`);
  separation.unshift(`Mean seluruh data m = ${vectorText(total)}`);
  separation.push(`BSS = ${fmt(bss)}; WSS + BSS = ${fmt(wss + bss)}`);
  const purity = majorityTotal / rows.length;
  external.push(`Entropy total = jumlah (m_j/m) e_j = ${fmt(entropyTotal)}`);
  external.push(`Purity total = ${majorityTotal}/${rows.length} = ${fmt(purity)}`);

  const silhouettes = [];
  let silhouetteSum = 0;
  if (groups.size > 1) {
    for (let i = 0; i < rows.length; i += 1) {
      const own = groups.get(rows[i].cluster);
      let a = 0;
      let b = Infinity;
      for (const [name, members] of groups) {
        let sum = 0;
        for (const other of members) {
          sum += distance(rows[i].x, other.x);
        }
        if (name === rows[i].cluster) {
          a = own.length > 1 ? sum / (own.length - 1) : 0;
        } else {
          b = Math.min(b, sum / members.length);
        }
      }
      const s = own.length === 1 || Math.max(a, b) === 0 ? 0 : (b - a) / Math.max(a, b);
      silhouetteSum += s;
      silhouettes.push(`P${i + 1} (cluster ${rows[i].cluster}): a = ${fmt(a)}, b = ${fmt(b)}, s = (b - a)/max(a,b) = ${fmt(s)}`);
    }
    silhouettes.push(`Rata-rata silhouette = ${fmt(silhouetteSum / rows.length)}`);
  } else {
    silhouettes.push("Silhouette memerlukan sedikitnya dua cluster.");
  }
  const sections = [
    { title: "Cohesion (WSS)", lines: cohesion },
    { title: "Separation (BSS)", lines: separation },
    { title: "Silhouette coefficient", lines: silhouettes },
    { title: "Entropy dan purity", lines: external },
  ];
  const silhouette = groups.size > 1 ? silhouetteSum / rows.length : null;
  return { sections, wss, bss, purity, entropy: entropyTotal, silhouette };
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
    title: "Clustering - Evaluasi Cluster",
    summary: "Hitung WSS, BSS, silhouette, entropy, dan purity dari hasil clustering.",
    purpose: "Berlatih menghitung internal measure dan external measure dengan tangan.",
    algorithm: [
      "Kelompokkan data menurut cluster dan hitung mean setiap cluster.",
      "WSS adalah jumlah kuadrat distance anggota ke mean cluster; BSS memakai distance mean cluster ke mean total.",
      "Silhouette memakai rata-rata distance ke cluster sendiri (a) dan minimum rata-rata ke cluster lain (b).",
      "Entropy dan purity dihitung dari komposisi kelas setiap cluster, lalu dibobot ukuran cluster.",
    ],
    controls: [
      ["Contoh", "preset yang langsung menghitung."],
      ["Data", "2–30 baris dipisahkan titik koma: 1–6 nilai feature, nama cluster, lalu kelas; desimal memakai titik."],
    ],
    assumptions: [
      "Distance adalah Euclidean.",
      "Titik pada cluster berisi satu data diberi silhouette 0.",
      "Noise yang dianggap cluster tersendiri diberi nama cluster sendiri.",
      "Pada preset purity, koordinat hanya penanda; WSS dan silhouette preset itu tidak bermakna.",
    ],
  });

  const options = [];
  for (const key of Object.keys(PRESETS)) {
    options.push(h("option", { value: key, text: PRESETS[key].label }));
  }
  const preset = h("select", { "data-role": "preset" }, ...options);
  const dataInput = h("input", { type: "text", value: PRESETS.wss.points });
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
      const report = evaluate(parsePoints(dataInput.value));
      const silhouette = report.silhouette === null ? "-" : fmt(report.silhouette);
      status.set(`WSS ${fmt(report.wss)}, BSS ${fmt(report.bss)}, silhouette ${silhouette}, entropy ${fmt(report.entropy)}, purity ${fmt(report.purity)}.`);
      manual.replaceChildren(...manualBlock(h, report.sections));
    });
    if (!ok) {
      status.set("Belum dihitung.");
      manual.replaceChildren();
    }
  }

  preset.addEventListener("change", () => {
    dataInput.value = PRESETS[preset.value].points;
    run();
  });
  const form = h("form", { novalidate: true },
    h("div", { class: "demo-controls" }, ctx.field("Contoh", preset), ctx.field("Data nilai,cluster,kelas (pisahkan dengan titik koma)", dataInput)),
    ctx.actions("Evaluasi", () => {
      form.reset();
      preset.value = "wss";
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
