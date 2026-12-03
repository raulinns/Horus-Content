export const meta = { title: "DBSCAN: core, border, noise" };

const SLIDE_POINTS = "2,10; 2,5; 8,4; 5,8; 7,5; 6,4; 1,2; 4,9";
const PRESETS = {
  dua: { label: "Delapan titik slide, Eps 2", pts: SLIDE_POINTS, eps: "2", min: "2" },
  akar: { label: "Delapan titik slide, Eps akar dari 10", pts: SLIDE_POINTS, eps: "3.1623", min: "2" },
  garis: { label: "Delapan titik pada satu garis", pts: "1,1; 1,2; 1,3; 1,10; 1,23; 1,24; 1,25; 1,35", eps: "1", min: "3" },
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
  if (result.length < 2 || result.length > 20) {
    throw new Error("Masukkan 2–20 titik x,y dipisahkan titik koma.");
  }
  return result;
}

function fmt(value) {
  return String(Math.round(value * 1000) / 1000).replace(".", ",");
}

function dbscan(points, eps, minPts) {
  const neighbors = [];
  for (let i = 0; i < points.length; i += 1) {
    const list = [];
    for (let j = 0; j < points.length; j += 1) {
      const d = Math.hypot(points[i].x - points[j].x, points[i].y - points[j].y);
      if (d <= eps + 1e-9) {
        list.push(j);
      }
    }
    neighbors.push(list);
  }
  const core = [];
  const cluster = [];
  for (let i = 0; i < points.length; i += 1) {
    core.push(neighbors[i].length >= minPts);
    cluster.push(0);
  }
  let count = 0;
  for (let start = 0; start < points.length; start += 1) {
    if (!core[start] || cluster[start] !== 0) {
      continue;
    }
    count += 1;
    cluster[start] = count;
    const queue = [start];
    while (queue.length > 0) {
      const current = queue.shift();
      for (const other of neighbors[current]) {
        if (cluster[other] !== 0) {
          continue;
        }
        cluster[other] = count;
        if (core[other]) {
          queue.push(other);
        }
      }
    }
  }
  return { neighbors, core, cluster, count };
}

function typeName(result, i) {
  if (result.core[i]) {
    return "core";
  }
  return result.cluster[i] === 0 ? "noise" : "border";
}

export function mount(root, ctx) {
  const { h, s } = ctx;
  const body = ctx.shell(root, {
    title: "DBSCAN: core, border, noise",
    summary: "Ubah Eps dan MinPts untuk melihat jenis setiap titik dan cluster yang terbentuk.",
    purpose: "Memahami bagaimana radius dan jumlah minimum tetangga menentukan core point, border point, noise, dan cluster.",
    algorithm: [
      "Untuk setiap titik, kumpulkan semua titik dengan distance Euclidean tidak lebih dari Eps, termasuk dirinya.",
      "Titik dengan jumlah anggota lingkungan sedikitnya MinPts adalah core point.",
      "Dari core point yang belum punya cluster, bentuk cluster dan perluas hanya melalui core point.",
      "Titik bukan core yang terjangkau menjadi border; sisanya noise.",
    ],
    controls: [
      ["Contoh", "preset yang mengisi semua kontrol dan langsung menghitung."],
      ["Titik data", "2–20 pasangan x,y dipisahkan titik koma, nilai -1000 sampai 1000, desimal memakai titik."],
      ["Eps", "radius lingkungan, lebih dari 0 sampai 3000."],
      ["MinPts", "bilangan bulat 1–20, titik itu sendiri ikut dihitung."],
    ],
    assumptions: [
      "Titik diproses menurut urutan input.",
      "Border point yang terjangkau dua cluster masuk ke cluster yang terbentuk lebih dulu.",
      "Eps akar dari 10 ditulis 3.1623.",
    ],
  });

  const options = [];
  for (const key of Object.keys(PRESETS)) {
    options.push(h("option", { value: key, text: PRESETS[key].label }));
  }
  const preset = h("select", { "data-role": "preset" }, ...options);
  const pts = h("input", { type: "text", value: PRESETS.dua.pts });
  const epsInput = h("input", { type: "text", inputmode: "decimal", value: PRESETS.dua.eps });
  const minInput = h("input", { type: "text", inputmode: "numeric", value: PRESETS.dua.min });
  const error = ctx.errorBox();
  const status = ctx.status();
  const results = h("div");

  function emptySvg() {
    return s("svg", { viewBox: "0 0 320 40" });
  }
  const diagram = ctx.diagram(emptySvg(), "");

  function draw(points, result, eps) {
    let minX = points[0].x;
    let maxX = points[0].x;
    let minY = points[0].y;
    let maxY = points[0].y;
    for (const p of points) {
      minX = Math.min(minX, p.x);
      maxX = Math.max(maxX, p.x);
      minY = Math.min(minY, p.y);
      maxY = Math.max(maxY, p.y);
    }
    const width = 520;
    const height = 360;
    const pad = 50;
    const scale = Math.min((width - 2 * pad) / (maxX - minX || 1), (height - 2 * pad) / (maxY - minY || 1));
    const parts = [s("rect", { x: 0.5, y: 0.5, width: width - 1, height: height - 1, fill: "none", stroke: "currentColor", "stroke-opacity": 0.3 })];
    for (let i = 0; i < points.length; i += 1) {
      const x = pad + (points[i].x - minX) * scale;
      const y = height - pad - (points[i].y - minY) * scale;
      const type = typeName(result, i);
      if (type === "core") {
        parts.push(s("circle", { cx: x, cy: y, r: eps * scale, fill: "none", stroke: "currentColor", "stroke-opacity": 0.35, "stroke-dasharray": "4 3" }));
        parts.push(s("circle", { cx: x, cy: y, r: 6, fill: "currentColor" }));
      } else if (type === "border") {
        parts.push(s("circle", { cx: x, cy: y, r: 6, fill: "none", stroke: "currentColor", "stroke-width": 2 }));
      } else {
        parts.push(s("path", { d: `M${x - 6} ${y - 6}l12 12M${x + 6} ${y - 6}l-12 12`, stroke: "currentColor", "stroke-width": 2, fill: "none" }));
      }
      const label = result.cluster[i] === 0 ? `P${i + 1}` : `P${i + 1}:C${result.cluster[i]}`;
      parts.push(s("text", { x: x + 9, y: y - 7, "font-size": 12, fill: "currentColor", text: label }));
    }
    return s("svg", { viewBox: `0 0 ${width} ${height}`, width, height, role: "img", "aria-label": "Core point lingkaran penuh, border point lingkaran kosong, noise tanda silang. Rincian ada pada tabel." }, ...parts);
  }

  function clear(text) {
    error.hide();
    status.set(text);
    results.replaceChildren();
    diagram.set(emptySvg(), "");
  }

  function run() {
    const ok = ctx.guard(error, () => {
      const points = parsePoints(pts.value);
      const eps = Number(epsInput.value);
      if (epsInput.value.trim() === "" || !Number.isFinite(eps) || eps <= 0 || eps > 3000) {
        throw new Error("Eps harus angka lebih dari 0 sampai 3000.");
      }
      const minPts = Number(minInput.value);
      if (minInput.value.trim() === "" || !Number.isInteger(minPts) || minPts < 1 || minPts > 20) {
        throw new Error("MinPts harus bilangan bulat 1–20.");
      }
      const result = dbscan(points, eps, minPts);
      const groups = [];
      for (let c = 1; c <= result.count; c += 1) {
        const members = [];
        for (let i = 0; i < points.length; i += 1) {
          if (result.cluster[i] === c) {
            members.push(`P${i + 1}`);
          }
        }
        groups.push(`C${c} = {${members.join(", ")}}`);
      }
      const noise = [];
      const rows = [];
      for (let i = 0; i < points.length; i += 1) {
        const type = typeName(result, i);
        if (type === "noise") {
          noise.push(`P${i + 1}`);
        }
        const names = [];
        for (const j of result.neighbors[i]) {
          names.push(`P${j + 1}`);
        }
        rows.push([`P${i + 1}`, `(${fmt(points[i].x)}; ${fmt(points[i].y)})`, names.join(", "), String(names.length), type, result.cluster[i] === 0 ? "-" : `C${result.cluster[i]}`]);
      }
      const groupText = groups.length > 0 ? groups.join("; ") : "tidak ada cluster";
      const noiseText = noise.length > 0 ? noise.join(", ") : "tidak ada";
      const summary = `Cluster: ${groupText}. Noise: ${noiseText}.`;
      status.set(summary);
      results.replaceChildren(ctx.table(["Titik", "Koordinat", "Lingkungan Eps", "Jumlah", "Jenis", "Cluster"], rows));
      diagram.set(draw(points, result, eps), summary);
    });
    if (!ok) {
      status.set("Belum dihitung.");
      results.replaceChildren();
      diagram.set(emptySvg(), "");
    }
  }

  preset.addEventListener("change", () => {
    const chosen = PRESETS[preset.value];
    pts.value = chosen.pts;
    epsInput.value = chosen.eps;
    minInput.value = chosen.min;
    run();
  });
  const form = h("form", { novalidate: true },
    h("div", { class: "demo-controls" }, ctx.field("Contoh", preset), ctx.field("Titik data x,y (pisahkan dengan titik koma)", pts), ctx.field("Eps", epsInput), ctx.field("MinPts", minInput)),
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
  body.append(form, error.el, h("section", { "aria-label": "Hasil" }, h("h3", { text: "Hasil" }), status.el, results, diagram.el));
}
