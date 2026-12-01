# Source dossier — UAS IF2120 (Distribusi Sampel, Estimasi)

Extraction method: `pdftotext -layout` per page + rendered PNG of image-only slides (40 dpi). Book page = PDF page − 21.

## Source inventory

| id | file | sha256 (prefix) | inspected |
|---|---|---|---|
| slide-07b | Materi/07b-Distribusi-Sampel.pdf (39 hlm) | 811efa6c9f4b3db5 | hlm 1–39 (teks), gambar hlm 9,10,18,21,23,24,26,31,35,38 |
| slide-08 | Materi/08-Estimasi-Parameter-Populasi.pdf (44 hlm) | 288386a697fdb7d6 | hlm 1–44 (teks), gambar hlm 21,24,27–30,35,38 |
| walpole-9e | Materi/ProbabilityStatistics_for_EngineersScientists(9th_Edition)_Walpole.pdf (812 hlm) | 1185f084b7643000 | Bab 8.1–8.7 (PDF 246–275), Bab 9.1–9.13 (PDF 286–328), Tabel A.3–A.7 (PDF 756–766), latihan 8.17–8.53, 9.20–9.80 |
| rencana-kuliah | Materi/00-Rencana-Perkuliahan.pdf | — | baris jadwal minggu 9–16 |
| pr4-2026 | Google Doc "Soal PR 4" id 1HbNWouEuoWWlTbNYJCN6IzGg3PynxYNvGJkWkcF296g | — | teks lengkap; soal berupa gambar (tidak dibaca), catatan menyebut Bab 8 #23, 41 dan Bab 9 #41, 53 |
| bundel-hmif | Google Doc id 1b_0px-bfwHNL36640_Gd49bbvoypdJCocABawZx-J_o (Bundel Soal HMIF) | — | dibaca 2026-11-07 setelah login pengguna: teks UAS 2008–2022, gambar UAS 2013/14, 2016/17, 2017/18, 2018/19 hlm 2, 2024/25 |
| slide-07a | Materi/07a-Distribusi-Sampel.pdf | c959b7cdd3c77cc9 | hlm 1–10 sekilas; versi IF2220 dengan isi sejajar 07b; tidak dipakai (pengguna menunjuk 07b) |

## Key locators (book)

- Def 8.5 distribusi sampling: p.232 (PDF 253). Teorema 8.1 rumus s² cepat: Bab 8.2.
- Distribusi X̄, μ_X̄ = μ, σ²_X̄ = σ²/n: p.233. Teorema 8.2 (TLP), aturan n ≥ 30: p.234. Contoh 8.4 (0.0062) p.234–235; Studi Kasus 8.1 (0.007) p.236; Contoh 8.5 (0.0008) p.237 [typo buku: "σ = 3", data σ = 5].
- Teorema 8.3 selisih dua rataan: p.238. Studi kasus 8.2 (0.0013; 0.2266) p.238–240. Contoh 8.6 (0.0040) p.240.
- Teorema 8.4 χ² = (n−1)S²/σ², v = n−1: p.244; Tabel A.5 kanan-ekor α, χ²0.05(7)=14.067, χ²0.95(7)=2.167: p.245; Contoh 8.7 (s²=0.815, χ²=3.26, 0.484–11.143) p.245–246.
- Teorema 8.5, Akibat 8.1 (T = (X̄−μ)/(S/√n), v=n−1): p.247–248; t1−α = −tα, Contoh 8.8–8.10 p.249; Contoh 8.11 (t=2.25, P≈0.02) p.250; catatan t tidak terkait TLP p.250.
- Teorema 8.6 F, Tabel A.6 hanya α = 0.05, 0.01, f0.05(6,10)=3.22: p.251; Teorema 8.7 f1−α(v1,v2)=1/fα(v2,v1), f0.95(6,10)=0.246: p.252; Teorema 8.8 F=(S1²/σ1²)/(S2²/σ2²): p.252.
- Def 9.1 tak bias, Contoh 9.1 E(S²)=σ², Def 9.2 paling efisien: p.267–268. Interpretasi selang: p.268–269.
- CI μ σ diketahui p.270; Contoh 9.2 (2.50–2.70; 2.47–2.73) p.271–272; Teorema 9.1 galat, 9.2 ukuran sampel (138.3 → 139) p.272–273; batas satu sisi p.273; Contoh 9.4 (6.858) p.274.
- σ tidak diketahui (t), Contoh 9.5 (9.74–10.26) p.274–276; sampel besar Contoh 9.6 (488.1–513.9) p.276; galat baku 9.5 p.276–277.
- Interval prediksi (z & t), Contoh 9.7, 9.8 (93.96–98.44), deteksi pencilan p.277–279.
- Limit toleransi, Tabel A.7, Contoh 9.9 (k=2.14; 94.5–97.9), Studi Kasus 9.1 (CI 0.9781–1.0331; PI 0.9186–1.0926; TI k=4.550 0.8937–1.1175) p.280–282.
- 9.8 dua rataan: σ diketahui Contoh 9.10 (3.43–8.57) p.285–286; pooled Contoh 9.11 (sp²=0.417, 0.593–1.547) p.287–288; tidak sama/Satterthwaite (bulatkan ke bawah) Contoh 9.12 (v=16.3→16, 0.60–4.10) p.289–291.
- 9.9 berpasangan Contoh 9.13 (−2.2634–0.5234) p.291–294.
- 9.10 proporsi metode 1 & 2, syarat np̂, nq̂ ≥ 5, Contoh 9.14 (0.6391–0.7209; 0.6378–0.7194), Teorema 9.3–9.5, Contoh 9.15 (2090), 9.16 (2401) p.296–299.
- 9.11 selisih proporsi Contoh 9.17 (−0.0017–0.0217) p.300–301; catatan bentuk "titik ± K·s.e." tidak berlaku untuk variansi p.301.
- 9.12 variansi Contoh 9.18 (s²=0.286; 0.135–0.953) p.303–305. 9.13 rasio variansi, Contoh 9.19 (interpolasi f0.01(14,11)≈4.30, f0.01(11,14)≈3.87; 3.425–56.991; 1.851–7.549) p.305–307 [typo buku: kalimat penutup menulis "σ1 = σ2", maksudnya σ1 ≠ σ2].

## Tables (layout facts)

- A.3: luas KIRI P(Z ≤ z), baris z sampai satu desimal, kolom digit kedua .00–.09; dua halaman (z negatif PDF 756, positif 757).
- A.4: nilai kritis tα (luas KANAN α), baris v = 1..30, 40, 60, 120, ∞; kolom α 0.40…0.025 (PDF 758) dan 0.02…0.0005 (PDF 759).
- A.5: nilai kritis χ²α (luas KANAN α), baris v = 1..30, 40, 50, 60; kolom α 0.995…0.50 (PDF 760) dan 0.30…0.001 (PDF 761). Entri 0.0⁴393 = 0.0000393.
- A.6: fα(v1, v2) untuk α = 0.05 (PDF 762–763) dan 0.01 (PDF 764–765) saja; KOLOM = v1 (pembilang), BARIS = v2 (penyebut); kolom v1: 1–10, 12, 15, 20, 24, 30, 40, 60, 120, ∞.
- A.7: faktor toleransi k; dua sisi & satu sisi; γ = 0.05, 0.01; 1−α = 0.90, 0.95, 0.99; n = 2..300 (PDF 766). Anomali sumber: satu-sisi γ=0.01, 1−α=0.95, n=14 tercetak "1.189" dan satu-sisi γ=0.01, 1−α=0.99, n=20 tercetak "1.832" ; satu-sisi γ=0.01, 0.99, n=25 tercetak 3.001 (juga mencurigakan) (tidak monoton; kemungkinan salah cetak, nilai wajar ≈3.189 dan ≈3.832).

## Conflicts / issues

1. slide-08 hlm 13: "Interval kepercayaan 95% … artinya 95% dari seluruh data terletak pada interval tersebut." Bertentangan dengan Walpole p.268–269 & 281–282 (95% selang yang dibangun dari sampel berulang memuat parameter; "memuat proporsi data" adalah makna limit toleransi). Keputusan: ajarkan versi buku; tampilkan pernyataan slide sebagai miskonsepsi.
2. slide-07b hlm 13: menyimpulkan data normal karena rataan = median = modus. Syarat itu perlu (untuk distribusi simetris unimodal), bukan cukup. Keputusan: tampilkan sebagai miskonsepsi; tetap sajikan contoh slide sebagai ilustrasi σ²/n.
3. slide-07b hlm 16: membandingkan s² dari 9 rataan bergeser (overlapping) 0.34 dengan σ²/n = 0.33; rataan berturutan tidak saling bebas — catat sebagai ilustrasi kasar, bukan bukti.
4. Walpole Contoh 8.5 menulis σ = 3, perhitungan memakai σ = 5. Contoh 9.19 kalimat akhir menulis σ1 = σ2 (maksud ≠).
5. Rencana Perkuliahan bertanggal 2025 (TA 2025/2026), sedangkan pengguna menyebut Semester 1 TA 2026/2027. Cakupan diasumsikan sama: Bab 8.1–8.7 dan 9.1–9.13. Bab 8.8 (plot kuantil) dan 9.14+ di luar cakupan.
6. slide-08 tidak memuat judul untuk dua rataan/proporsi di daftar materi, tetapi hlm 27–30 memuatnya; Rencana Perkuliahan juga memuatnya. Keputusan: cakup 9.8–9.11.
