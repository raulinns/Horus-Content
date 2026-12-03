export const meta = { title: "Bayesian Network - Inferensi dengan Enumerasi" };

const PRESETS = {
  icy: { label: "Slide: Icy Roads, P(I | W)", net: "I=y,n | | 0.7 0.3\nW=y,n | I | 0.8 0.2 ; 0.1 0.9\nH=y,n | I | 0.8 0.2 ; 0.1 0.9", query: "I=y", given: "W=y" },
  hujan: { label: "UAS 2015/2016: rumput basah, P(R | W)", net: "R=y,n | | 0.2 0.8\nS=y,n | R | 0.01 0.99 ; 0.4 0.6\nW=y,n | R,S | 0.99 0.01 ; 0.8 0.2 ; 0.9 0.1 ; 0 1", query: "R=y", given: "W=y" },
  gejala: { label: "UTS 2024/2025: penyakit X", net: "B=b3,lain | | 0.4 0.6\nV=v1,v2,v3 | | 0.1 0.4 0.5\nX=y,n | B,V | 0.3 0.7 ; 0.9 0.1 ; 0.15 0.85 ; 0.5 0.5 ; 0.5 0.5 ; 0.5 0.5\nG=g1,lain | X | 0.25 0.75 ; 0.05 0.95", query: "X=y", given: "B=b3,G=g1" },
  tujuh: { label: "UAS 2019/2020: P(G)", net: "A=y,n | | 0.05 0.95\nE=y,n | | 0.2 0.8\nD=y,n | A,E | 0.99 0.01 ; 0.9 0.1 ; 0.7 0.3 ; 0.0001 0.9999\nG=y,n | D | 0.6 0.4 ; 0.001 0.999", query: "G=y", given: "" },
};

function fmt(value) {
  if (value !== 0 && Math.abs(value) < 0.0001) {
    return value.toExponential(4).replace(".", ",");
  }
  return String(Math.round(value * 1000000) / 1000000).replace(".", ",");
}

function parseNetwork(raw) {
  const nodes = [];
  for (const line of raw.split("\n")) {
    if (line.trim() === "") {
      continue;
    }
    const parts = line.split("|");
    const head = parts.length === 3 ? parts[0].trim().split("=") : [];
    if (head.length !== 2) {
      throw new Error(`Baris "${line.trim()}" harus berbentuk Nama=nilai,nilai | induk | peluang.`);
    }
    const name = head[0].trim();
    const values = [];
    for (const value of head[1].split(",")) {
      values.push(value.trim());
    }
    const parents = [];
    for (const parent of parts[1].split(",")) {
      if (parent.trim() !== "") {
        parents.push(parent.trim());
      }
    }
    let rows = 1;
    for (const parent of parents) {
      let found = null;
      for (const node of nodes) {
        if (node.name === parent) {
          found = node;
        }
      }
      if (found === null) {
        throw new Error(`Induk ${parent} dari ${name} harus ditulis pada baris sebelumnya.`);
      }
      rows *= found.values.length;
    }
    const table = [];
    for (const group of parts[2].split(";")) {
      const numbers = [];
      for (const text of group.trim().split(/\s+/)) {
        const value = Number(text);
        if (text === "" || !Number.isFinite(value) || value < 0 || value > 1) {
          throw new Error(`Peluang pada ${name} harus angka 0–1 dengan desimal titik.`);
        }
        numbers.push(value);
      }
      if (numbers.length !== values.length) {
        throw new Error(`Setiap baris CPT ${name} harus berisi ${values.length} peluang.`);
      }
      table.push(numbers);
    }
    if (table.length !== rows) {
      throw new Error(`CPT ${name} harus memiliki ${rows} baris (pisahkan dengan titik koma).`);
    }
    nodes.push({ name, values, parents, table });
  }
  if (nodes.length < 1 || nodes.length > 8) {
    throw new Error("Masukkan 1–8 variabel.");
  }
  return nodes;
}

function parseAssignments(raw, nodes) {
  const result = new Map();
  for (const piece of raw.split(",")) {
    if (piece.trim() === "") {
      continue;
    }
    const pair = piece.split("=");
    const name = pair[0].trim();
    const value = pair.length === 2 ? pair[1].trim() : "";
    let index = -1;
    for (const node of nodes) {
      if (node.name === name) {
        index = node.values.indexOf(value);
      }
    }
    if (index < 0) {
      throw new Error(`"${piece.trim()}" harus berbentuk Variabel=nilai yang ada pada jaringan.`);
    }
    result.set(name, index);
  }
  return result;
}

// Hanya variabel query, evidence, dan leluhurnya yang memengaruhi hasil.
function relevantNodes(nodes, fixed) {
  const needed = new Set(fixed.keys());
  for (let i = nodes.length - 1; i >= 0; i -= 1) {
    if (needed.has(nodes[i].name)) {
      for (const parent of nodes[i].parents) {
        needed.add(parent);
      }
    }
  }
  const result = [];
  for (const node of nodes) {
    if (needed.has(node.name)) {
      result.push(node);
    }
  }
  return result;
}

function enumerate(nodes, fixed) {
  const used = relevantNodes(nodes, fixed);
  const terms = [];
  let total = 0;
  const chosen = new Map();
  function visit(position, product, factors) {
    if (position === used.length) {
      total += product;
      terms.push(`${factors.join(" x ")} = ${fmt(product)}`);
      if (terms.length > 96) {
        throw new Error("Terlalu banyak suku (lebih dari 96). Kurangi variabel tersembunyi.");
      }
      return;
    }
    const node = used[position];
    let row = 0;
    const condition = [];
    for (const parent of node.parents) {
      for (const other of used) {
        if (other.name === parent) {
          row = row * other.values.length + chosen.get(parent);
          condition.push(`${parent}=${other.values[chosen.get(parent)]}`);
        }
      }
    }
    for (let v = 0; v < node.values.length; v += 1) {
      if (fixed.has(node.name) && fixed.get(node.name) !== v) {
        continue;
      }
      chosen.set(node.name, v);
      const probability = node.table[row][v];
      const given = condition.length > 0 ? `|${condition.join(",")}` : "";
      const label = `P(${node.name}=${node.values[v]}${given})[${fmt(probability)}]`;
      visit(position + 1, product * probability, factors.concat([label]));
    }
  }
  visit(0, 1, []);
  const names = [];
  for (const node of used) {
    names.push(node.name);
  }
  return { total, terms, names };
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
    title: "Bayesian Network - Inferensi dengan Enumerasi",
    summary: "Hitung peluang query dengan chain rule, marginalisasi variabel tersembunyi, dan normalisasi.",
    purpose: "Berlatih menuliskan setiap suku perkalian CPT pada soal inferensi.",
    algorithm: [
      "Ambil variabel query, evidence, dan leluhurnya.",
      "Untuk setiap kombinasi variabel tersembunyi, kalikan peluang dari CPT (chain rule).",
      "Jumlahkan suku untuk P(query, evidence) dan untuk P(evidence).",
      "Bagi keduanya untuk memperoleh P(query | evidence).",
    ],
    controls: [
      ["Contoh", "preset dari slide dan soal ujian yang langsung menghitung."],
      ["Jaringan", "satu variabel per baris: Nama=nilai,nilai | induk | baris CPT dipisahkan titik koma; baris CPT berurut menurut nilai induk, induk terakhir berubah paling cepat."],
      ["Query", "Variabel=nilai, boleh beberapa dipisahkan koma."],
      ["Evidence", "Variabel=nilai dipisahkan koma, boleh kosong."],
    ],
    assumptions: [
      "Induk harus ditulis lebih dulu daripada anaknya.",
      "Baris CPT yang tidak berjumlah satu tetap dihitung dan diberi peringatan.",
      "Paling banyak 8 variabel dan 96 suku.",
      "Preset penyakit X mengisi baris bakteri selain b3 dengan 0,5 karena tidak dipakai oleh query.",
    ],
  });

  const options = [];
  for (const key of Object.keys(PRESETS)) {
    options.push(h("option", { value: key, text: PRESETS[key].label }));
  }
  const preset = h("select", { "data-role": "preset" }, ...options);
  const netInput = h("textarea", { rows: "6" });
  netInput.value = PRESETS.icy.net;
  const queryInput = h("input", { type: "text", value: PRESETS.icy.query });
  const givenInput = h("input", { type: "text", value: PRESETS.icy.given });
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
      const nodes = parseNetwork(netInput.value);
      const query = parseAssignments(queryInput.value, nodes);
      const given = parseAssignments(givenInput.value, nodes);
      if (query.size === 0) {
        throw new Error("Query tidak boleh kosong.");
      }
      const joint = new Map(given);
      for (const [name, value] of query) {
        if (given.has(name)) {
          throw new Error(`Variabel ${name} tidak boleh ada di query dan evidence sekaligus.`);
        }
        joint.set(name, value);
      }
      const top = enumerate(nodes, joint);
      const bottom = given.size > 0 ? enumerate(nodes, given) : null;
      const divisor = bottom === null ? 1 : bottom.total;
      if (divisor === 0) {
        throw new Error("P(evidence) bernilai nol.");
      }
      const warnings = [];
      for (const node of nodes) {
        for (let r = 0; r < node.table.length; r += 1) {
          let sum = 0;
          for (const value of node.table[r]) {
            sum += value;
          }
          if (Math.abs(sum - 1) > 1e-6) {
            warnings.push(`baris ${r + 1} CPT ${node.name} berjumlah ${fmt(sum)}`);
          }
        }
      }
      const label = `P(${queryInput.value.trim()}${given.size > 0 ? ` | ${givenInput.value.trim()}` : ""})`;
      const warning = warnings.length > 0 ? ` Peringatan: ${warnings.join("; ")}.` : "";
      status.set(`${label} = ${fmt(top.total / divisor)}.${warning}`);
      const sections = [
        { title: `Suku P(query, evidence) atas variabel ${top.names.join(", ")}`, lines: top.terms },
        { title: "Jumlah pembilang", lines: [`P(query, evidence) = ${fmt(top.total)}`] },
      ];
      if (bottom !== null) {
        sections.push({ title: "Suku P(evidence)", lines: bottom.terms });
        sections.push({ title: "Normalisasi", lines: [`P(evidence) = ${fmt(bottom.total)}`, `${label} = ${fmt(top.total)} / ${fmt(bottom.total)} = ${fmt(top.total / divisor)}`] });
      }
      manual.replaceChildren(...manualBlock(h, sections));
    });
    if (!ok) {
      status.set("Belum dihitung.");
      manual.replaceChildren();
    }
  }

  preset.addEventListener("change", () => {
    const chosen = PRESETS[preset.value];
    netInput.value = chosen.net;
    queryInput.value = chosen.query;
    givenInput.value = chosen.given;
    run();
  });
  const form = h("form", { novalidate: true },
    h("div", { class: "demo-controls" }, ctx.field("Contoh", preset), ctx.field("Jaringan dan CPT (satu variabel per baris)", netInput), ctx.field("Query", queryInput), ctx.field("Evidence", givenInput)),
    ctx.actions("Hitung peluang", () => {
      form.reset();
      preset.value = "icy";
      netInput.value = PRESETS.icy.net;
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
