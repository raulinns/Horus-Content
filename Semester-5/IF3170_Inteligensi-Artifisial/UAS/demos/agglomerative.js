export const meta = { title: "Clustering - Agglomerative" };

const PRESETS = {
  lima: { label: "Lima titik latihan, single", pts: "6,8; 7,4; 8,3; 2,1; 1,2", link: "single" },
  limaLengkap: { label: "Lima titik latihan, complete", pts: "6,8; 7,4; 8,3; 2,1; 1,2", link: "complete" },
  rantai: { label: "Rantai titik, single", pts: "0,0; 1,0; 2.1,0; 3.3,0; 4.6,0; 8,0", link: "single" },
  rantaiLengkap: { label: "Rantai titik, complete", pts: "0,0; 1,0; 2.1,0; 3.3,0; 4.6,0; 8,0", link: "complete" },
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
      throw new Error(`Titik ke-${result.length + 1} (${token}) harus berbentuk x,y dengan nilai -1000 sampai 1000.`);
    }
    result.push({ x, y });
  }
  if (result.length < 2 || result.length > 12) {
    throw new Error("Masukkan 2–12 titik x,y dipisahkan titik koma.");
  }
  return result;
}

function fmt(value) {
  return String(Math.round(value * 1000) / 1000).replace(".", ",");
}

function linkageDistance(points, first, second, link) {
  let smallest = Infinity;
  let largest = 0;
  let sum = 0;
  let count = 0;
  for (const i of first.members) {
    for (const j of second.members) {
      const d = Math.hypot(points[i].x - points[j].x, points[i].y - points[j].y);
      smallest = Math.min(smallest, d);
      largest = Math.max(largest, d);
      sum += d;
      count += 1;
    }
  }
  if (link === "single") {
    return smallest;
  }
  return link === "complete" ? largest : sum / count;
}

function describe(clusters) {
  const names = [];
  for (const cluster of clusters) {
    names.push(cluster.name);
  }
  return names.join(", ");
}

function agglomerate(points, link) {
  const clusters = [];
  for (let i = 0; i < points.length; i += 1) {
    clusters.push({ members: [i], name: String(i + 1) });
  }
  const frames = [{ iteration: 0, text: `Iterasi 0: ${describe(clusters)}.`, pairs: [], history: [["0", "-", describe(clusters)]] }];
  let iteration = 0;
  while (clusters.length > 1) {
    iteration += 1;
    const pairs = [];
    let best = null;
    for (let a = 0; a < clusters.length; a += 1) {
      for (let b = a + 1; b < clusters.length; b += 1) {
        const value = linkageDistance(points, clusters[a], clusters[b], link);
        pairs.push([clusters[a].name, clusters[b].name, fmt(value)]);
        if (best === null || value < best.value - 1e-9) {
          best = { a, b, value };
        }
      }
    }
    const left = clusters[best.a];
    const right = clusters[best.b];
    const merged = { members: left.members.concat(right.members), name: `(${left.name},${right.name})` };
    clusters[best.a] = merged;
    clusters.splice(best.b, 1);
    const history = frames[frames.length - 1].history.slice();
    history.push([String(iteration), fmt(best.value), describe(clusters)]);
    frames.push({ iteration, text: `Iterasi ${iteration}: gabung ${left.name} dengan ${right.name} pada distance ${fmt(best.value)}.`, pairs, history });
  }
  return frames;
}

export function mount(root, ctx) {
  const { h } = ctx;
  const body = ctx.shell(root, {
    title: "Clustering - Agglomerative",
    summary: "Tidak masuk UAS IF3170 2026/2027. Bandingkan urutan penggabungan single, complete, dan average linkage.",
    purpose: "Memahami bahwa linkage menentukan distance antarcluster, sedangkan pasangan yang digabung selalu yang distance-nya terkecil.",
    algorithm: [
      "Mulai dengan setiap titik sebagai cluster tunggal.",
      "Hitung distance setiap pasangan cluster menurut linkage.",
      "Gabungkan pasangan dengan distance terkecil.",
      "Ulangi sampai tersisa satu cluster.",
    ],
    controls: [
      ["Contoh", "preset yang mengisi semua kontrol dan langsung menghitung."],
      ["Titik data", "2–12 pasangan x,y dipisahkan titik koma; nomor titik mengikuti urutan, mulai dari 1."],
      ["Linkage", "single (minimum), complete (maksimum), atau average (rata-rata semua pasangan)."],
      ["Posisi langkah", "tombol Sebelumnya, Berikutnya, slider, atau panah kiri dan kanan."],
    ],
    assumptions: [
      "Distance antartitik adalah Euclidean.",
      "Bila distance sama, pasangan yang memuat nomor titik lebih kecil digabung lebih dulu.",
      "Satu penggabungan dilakukan pada setiap iterasi.",
    ],
  });

  const options = [];
  for (const key of Object.keys(PRESETS)) {
    options.push(h("option", { value: key, text: PRESETS[key].label }));
  }
  const preset = h("select", { "data-role": "preset" }, ...options);
  const pts = h("input", { type: "text", value: PRESETS.lima.pts });
  const link = h("select", null, h("option", { value: "single", text: "Single", selected: true }), h("option", { value: "complete", text: "Complete" }), h("option", { value: "average", text: "Average" }));
  const error = ctx.errorBox();
  const status = ctx.status();
  const results = h("div");

  const stepper = ctx.stepper((frame) => {
    status.set(frame.text);
    const children = [h("h4", { text: "Riwayat penggabungan" }), ctx.table(["Iterasi", "Distance gabung", "Cluster yang terbentuk"], frame.history)];
    if (frame.pairs.length > 0) {
      children.push(h("h4", { text: "Distance antarcluster sebelum penggabungan" }));
      children.push(ctx.table(["Cluster", "Cluster", "Distance"], frame.pairs));
    }
    results.replaceChildren(...children);
  });

  function clear(text) {
    stepper.clear();
    error.hide();
    status.set(text);
    results.replaceChildren();
  }

  function run() {
    const ok = ctx.guard(error, () => {
      const points = parsePoints(pts.value);
      stepper.load(agglomerate(points, link.value));
    });
    if (!ok) {
      stepper.clear();
      status.set("Belum dihitung.");
      results.replaceChildren();
    }
  }

  preset.addEventListener("change", () => {
    const chosen = PRESETS[preset.value];
    pts.value = chosen.pts;
    link.value = chosen.link;
    run();
  });
  const form = h("form", { novalidate: true },
    h("div", { class: "demo-controls" }, ctx.field("Contoh", preset), ctx.field("Titik data x,y (pisahkan dengan titik koma)", pts), ctx.field("Linkage", link)),
    ctx.actions("Jalankan", () => {
      form.reset();
      preset.value = "lima";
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
  body.append(form, error.el, h("section", { "aria-label": "Hasil" }, h("h3", { text: "Hasil" }), status.el, stepper.el, results));
}
