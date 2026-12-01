# Plan bundle v2 (revisi atas plan-review-v1) — UAS IF2120: Distribusi Sampel & Estimasi Parameter Populasi

Role: Planner (inline, same agent as Orchestrator). Status: submitted for plan review.

## 1. Objective and unit scope

- Course: IF2120 Probabilitas dan Statistika, 3 SKS, Semester 1 TA 2026/2027, dosen Ir. Rila Mandala, M.Eng., Ph.D. (user-supplied).
- Use: persiapan UAS. Ujian memakai tabel buku Walpole (tabel diberikan); kalkulator boleh.
- Objective: pembaca mampu memilih statistik/rumus yang tepat dan menyelesaikan soal hitung distribusi sampel dan selang taksiran **dengan membaca tabel A.3–A.7 secara benar**.
- Deliverables: dua paket generik `learning-note/v1`:
  - `distribusi-sampel/` (Bab 8.1–8.7)
  - `estimasi-parameter-populasi/` (Bab 9.1–9.13)
- Output language: id-ID. Format: generic package (bukan Horus). Status: draft.

## 2. Source inventory

Lihat `work/evidence/source-dossier.md`. Prioritas sumber: (1) slide kuliah 07b & 08 untuk apa yang diajarkan; (2) Walpole 9e untuk definisi formal, contoh, tabel, latihan; (3) Rencana Perkuliahan untuk cakupan; (4) PR 4 2026 untuk nomor latihan rujukan. Google Doc kedua tidak dapat diakses (gap).

## 3. Coverage map

| Sumber | Konsep | Status |
|---|---|---|
| 07b hlm 3–9; W 8.1–8.2 | populasi-sampel-statistik, statistik-deskriptif-sampel | covered (skewness/kurtosis slide hlm 9–10: ringkas, definisi saja) |
| 07b hlm 11–16; W 8.3–8.4 | distribusi-sampling, distribusi-rataan-sampel | covered |
| 07b hlm 17–20; W Thm 8.2, Ex 8.4, CS 8.1, Ex 8.5 | teorema-limit-pusat | covered |
| 07b hlm 21–24; W Thm 8.3, CS 8.2, Ex 8.6 | selisih-dua-rataan-sampel | covered |
| 07b hlm 25–28; W 8.5, Tabel A.5 | distribusi-khi-kuadrat | covered |
| 07b hlm 29–32, 38; W 8.6, Tabel A.4 | distribusi-t | covered |
| 07b hlm 33–37; W 8.7, Tabel A.6 | distribusi-f | covered (ANOVA motivasi W p.253–254: disebut singkat, di luar hitung) |
| W 8.4 akhir (pendekatan normal binomial) | teorema-limit-pusat | mention |
| W 8.8 plot kuantil | — | excluded (di luar Rencana Perkuliahan 8.1–8.7) |
| 08 hlm 3–11; W 9.1–9.3 | penaksiran-titik-interval, sifat-penaksir, selang-kepercayaan | covered |
| 08 hlm 4 (tabel parameter distribusi) | penaksiran-titik-interval | mention (tabel ringkas parameter) |
| 08 hlm 15–21; W 9.4–9.5 | rataan-sigma-diketahui, rataan-sigma-tidak-diketahui | covered |
| 08 hlm 22, 24–26; W 9.6 | interval-prediksi | covered |
| 08 hlm 23–26; W 9.7, Tabel A.7, CS 9.1 | limit-toleransi | covered |
| 08 hlm 27–28; W 9.8 | selisih-rataan | covered |
| 08 hlm 29; W 9.9 | observasi-berpasangan | covered |
| 08 hlm 30; W 9.10–9.11 | proporsi-tunggal, selisih-proporsi | covered |
| 08 hlm 31–38; W 9.12 | variansi-tunggal | covered |
| 08 hlm 39–44; W 9.13 | rasio-variansi | covered |
| W 9.14 MLE | — | excluded (di luar 9.1–9.13) |

## 4. Terminology and notation registry

| Istilah | Notasi | Catatan |
|---|---|---|
| populasi / sampel acak | N, n | |
| parameter vs statistik | μ, σ², p vs X̄, S², P̂ | huruf besar = variabel random, kecil = nilai terhitung |
| distribusi sampling (distribusi sampel) | — | slide memakai "distribusi sampel" |
| galat baku | s.e. = σ/√n | |
| derajat bebas | v | ikut buku (bukan df/ν) |
| nilai kritis kanan | z_α, t_α, χ²_α, f_α(v1,v2) | indeks = luas di KANAN |
| tingkat kepercayaan | 1 − α, 100(1 − α)% | |
| selang kepercayaan / interval kepercayaan | | dipakai bergantian; slide memakai keduanya |
| interval prediksi | x0 | |
| limit toleransi | k, γ, 1 − α | 100(1−γ)% yakin memuat proporsi 1−α |
| variansi gabungan | s_p² | |
| Satterthwaite | v dibulatkan ke bawah | |

## 5. Pareto emphasis (rationale)

Evidence: PR 4 2026 menunjuk 8.23 (distribusi X̄ + z), 8.41 (χ² untuk S²), 9.41 (selang selisih rataan pooled, t), 9.53 (selang proporsi + galat). Rencana Perkuliahan PR lama: 8.25, 8.31, 8.49, 9.27, 9.49, 9.53, 9.77. Slide memberi contoh hitung pada setiap jenis. Pengguna menekankan pembacaan tabel.

Emphasis (bukan penghapusan):
1. Standardisasi + membaca tabel (A.3–A.7), termasuk konvensi ekor kanan vs kiri, α/2, interpolasi, dan resiprokal F.
2. Memilih statistik yang tepat (z vs t vs χ² vs F; pooled vs Satterthwaite vs berpasangan).
3. Selang kepercayaan μ, μ1−μ2, p, σ², σ1²/σ2² beserta tafsiran.
Lebih ringan: bukti ketakbiasan, metode 2 proporsi, densitas t/F (tidak dipakai menghitung).

## 6. Exercise plan

- Type 1 (source-original): **unavailable**. Teks soal Walpole berhak cipta dan tidak disalin verbatim; soal PR 4 hanya tersedia sebagai gambar.
- Type 2 (adapted): parafrase berbahasa Indonesia dari latihan Walpole yang ditunjuk PR, data dan nomor asli dipertahankan, label "Diadaptasi dari Walpole Latihan X". Masing-masing diberi solusi penulis (bukan kunci resmi) dan rubrik poin.
  - Distribusi sampel: 8.23, 8.25, 8.31, 8.41, 8.49.
  - Estimasi: 9.27, 9.41, 9.49, 9.53, 9.77.
- Type 2 (author-created): latihan pembacaan tabel singkat (z0.02, t0.005 v=28, χ²0.975 v=9, f0.95(5,8)=0.207, dll.) dicek dengan oracle.
- Type 3: satu prompt handoff per paket.
- Pembulatan: hasil akhir mengikuti pembulatan nilai tabel; bila berbeda dengan buku karena pembulatan antara (mis. Contoh 9.18 batas atas 0.953 di buku vs 0.954 tanpa pembulatan s²), catatan menyebut sumber selisihnya.

## 7. Important claims and evidence

Lihat proposisi pada `graph.json` masing-masing paket; lokasi buku pada `source-dossier.md`.

## 8. Diagram and demo briefs

- D1 `peta-statistik-tabel` (paket distribusi-sampel, kind `flow`): dari "statistik apa yang ditanya" → statistik baku (Z, T, χ², F) → derajat bebas → tabel (A.3/A.4/A.5/A.6) + konvensi luas (A.3 kiri; A.4–A.6 kanan). Node: X̄ σ diketahui / n besar → Z → A.3; X̄1 − X̄2 (σ1, σ2 diketahui atau n besar) → Z → A.3; X̄ σ tak diketahui, populasi normal → T, v=n−1 → A.4; S² → χ², v=n−1 → A.5; S1²/S2² → F, (n1−1, n2−1) → A.6 (kolom = v1, baris = v2; hanya α 0.05 dan 0.01).
- D2 `peta-pemilihan-selang` (paket estimasi, kind `flow`): parameter → kondisi → rumus inti → tabel. Cabang: μ (σ diketahui→z A.3; σ tidak diketahui & populasi normal→t A.4; σ tidak diketahui & n ≥ 30→z dengan s, A.3), x0 (prediksi z/t), cakupan populasi (toleransi A.7: input n, γ, 1−α, dua/satu sisi), μ1−μ2 (σ diketahui→z; sama→pooled t v=n1+n2−2; tidak sama→t Satterthwaite; berpasangan→t v=n−1), p, p1−p2 (z A.3), σ² (χ² A.5), σ1²/σ2² (F A.6).
- Demo: not_applicable. Alasan: ujian memakai tabel cetak; jejak hitung statis dengan langkah membaca tabel sudah memadai, dan demo tidak menambah kemampuan yang diuji. Dicatat sebagai keputusan, bukan kelalaian.

## 9. Conflicts, assumptions, gaps, exclusions

- Konflik 1–6 di `source-dossier.md`. Resolusi: ajarkan versi buku; tampilkan klaim slide yang keliru sebagai `Miskonsepsi umum` dengan atribusi; jangan diam-diam mengganti.
- Asumsi: cakupan UAS sama dengan Rencana Perkuliahan (TA 2025/2026) walau pengguna di TA 2026/2027. UAS juga memuat Bab 10–11 menurut rencana; di luar permintaan ini.
- Gap: Google Doc kedua tidak terbaca; soal di dalamnya tidak tercakup. Soal PR 4 berupa gambar; nomor soal diambil dari teks catatan dokumen.
- Exclusions: 8.8, 9.14+, densitas t/F tidak dihafal.

## 10. Acceptance criteria per concept

Umum: definisi/rumus + syarat + ≥1 contoh hitung terverifikasi dengan tafsiran + kaitan ke konsep lain.

| Konsep | Kriteria khusus |
|---|---|
| populasi-sampel-statistik | parameter vs statistik; statistik sebagai variabel random; sampling bias |
| statistik-deskriptif-sampel | rumus s² definisi & rumus cepat (Teorema 8.1) + contoh slide; kuartil/IQR; z-score; skewness/kurtosis sebatas definisi |
| distribusi-sampling | definisi + tafsiran pengambilan sampel berulang |
| tabel-normal-baku | 4 pola baca (kiri, kanan, antara, invers) dengan baris/kolom eksplisit; z0.025, z0.005, z0.05, z0.02 |
| distribusi-rataan-sampel | μ_X̄, σ_X̄; Contoh 8.4; koreksi data diskret (Contoh 8.5) |
| teorema-limit-pusat | syarat variansi hingga, n ≥ 30, populasi normal → eksak; miskonsepsi slide hlm 13 |
| selisih-dua-rataan-sampel | Teorema 8.3; contoh slide (0.1401) dan Contoh 8.6 (0.0040) |
| distribusi-khi-kuadrat | statistik, v = n − 1, cara baca A.5 (ekor kanan, dua halaman), Contoh 8.7 |
| distribusi-t | T, v, simetri, cara baca A.4 termasuk mencari peluang di antara dua kolom; Contoh 8.9–8.11 |
| distribusi-f | F, urutan (v1, v2) = kolom/baris, resiprokal, interpolasi; f0.95(6,10)=0.246 |
| peta-pemilihan-tabel | tabel keputusan lengkap + diagram D1 |
| penaksiran-titik-interval | penaksir alami per parameter |
| sifat-penaksir | definisi tak bias, bukti E(S²)=σ², efisiensi |
| selang-kepercayaan | tafsiran benar (koreksi slide 08 hlm 13); α → α/2 |
| rataan-sigma-diketahui | selang z, galat, n = (zσ/e)² dibulatkan ke atas, batas satu sisi |
| rataan-sigma-tidak-diketahui | selang t, sampel besar, galat baku |
| interval-prediksi | faktor √(1+1/n), syarat normal, pencilan |
| limit-toleransi | cara baca A.7 (n, γ, 1−α, dua/satu sisi), perbedaan tiga selang (Studi Kasus 9.1), anomali A.7 |
| selisih-rataan | tiga kasus + aturan pembulatan v ke bawah |
| observasi-berpasangan | kapan berpasangan; Contoh 9.13 |
| proporsi-tunggal | metode 1 (metode 2 dikenali), syarat ≥ 5, n dengan p̂ dan dengan 1/4 |
| selisih-proporsi | Contoh 9.17, tafsiran selang memuat 0 |
| variansi-tunggal | pasangan χ² ke batas yang benar; selang σ |
| rasio-variansi | f(v1,v2) vs f(v2,v1), interpolasi Contoh 9.19, tafsiran terhadap 1 |
| peta-pemilihan-selang | tabel keputusan lengkap + diagram D2 |
