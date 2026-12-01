---
schema_version: learning-note/v1
id: pengukuran-kinerja-model
title: Pengukuran Kinerja Model
summary: Skema validasi, metrik klasifikasi dan regresi, ROC-AUC, data tidak seimbang, uji McNemar, dan analisis error.
language: id-ID
status: draft
collection: pembelajaran
course: IF3170 Inteligensi Artifisial
tags: [machine-learning, evaluation, roc-auc, cross-validation]
aliases: [evaluasi model, metrik]
prerequisites: [linear-logistic-regression]
concept_ids: [skema-validasi, metrik-klasifikasi, roc-auc, metrik-regresi, data-tak-seimbang, mcnemar, analisis-hasil]
related_notes: [svm, bayesnet-naive-bayes]
source_refs: [slides-eval]
diagram_refs: []
demo_refs: []
media_refs: []
graph_ref: null
canonical_source:
  system: filesystem
  path: index.md
review:
  required: true
  reviewed_by: null
  reviewed_at: null
created_at: 2026-11-28
updated_at: 2026-11-28
---

# Pengukuran Kinerja Model

> **Draf.** Rujukan `[13, hlm. n]` menunjukkan halaman PDF `13-Pengukuran-Kinerja-Model.pdf`. Rumus metrik ditulis ulang karena slide menyajikannya sebagai definisi verbal.

## Jalur Pareto

Jika waktu terbatas: (1) bangun *confusion matrix* dan hitung akurasi, presisi, recall, F1; (2) jelaskan langkah hold-out dan k-fold, serta peran data uji; (3) baca kurva ROC dan arti AUC 0,5 dan 1,0; (4) hitung statistik McNemar; (5) jelaskan mengapa akurasi menipu pada data tidak seimbang.

## Skema validasi {#skema-validasi}

Evaluasi termasuk tahap pemodelan pada CRISP-DM. Ada tiga skema validasi utama. [13, hlm. 3–4, 9]

1. **Hold-out.** Bagi data secara acak menjadi data latih, validasi, dan uji. Untuk setiap konfigurasi parameter, latih lalu ukur kinerja pada data validasi. Ambil konfigurasi terbaik, latih ulang (pada data latih saja atau latih+validasi), lalu ukur sekali pada data uji. Contoh slide membagi iris 60:20:20 menjadi 90, 30, dan 30 baris. [13, hlm. 10–11]
2. **k-fold cross validation.** Pisahkan data uji dahulu. Bagi sisa data menjadi $k$ partisi; setiap putaran memakai satu partisi sebagai validasi dan $k-1$ sisanya sebagai latih. Pilih konfigurasi dengan rata-rata terbaik, latih pada seluruh data latih, lalu ukur pada data uji. [13, hlm. 12–14]
3. **Bootstrapping.** Ambil sampel dengan pengembalian berukuran $n$; baris yang tidak terambil (*out-of-bag*) menjadi data uji. Sampel bootstrap lebih banyak tumpang tindih daripada CV, dan cara ini paling cocok untuk data yang sangat kecil. [13, hlm. 15–16]

:::warning
**Miskonsepsi umum** — Data uji bukan alat memilih hyperparameter. Jika konfigurasi dipilih berdasarkan skor uji, skor tersebut menjadi optimistis. Pemilihan memakai data validasi atau CV; data uji hanya dipakai sekali di akhir.
:::

## Metrik klasifikasi {#metrik-klasifikasi}

Dengan kelas positif sebagai kelas yang ingin dideteksi, *confusion matrix* biner memuat TP, FP, FN, dan TN. [13, hlm. 5–6]

$$\text{Akurasi}=\frac{TP+TN}{TP+TN+FP+FN},\quad \text{Presisi}=\frac{TP}{TP+FP},\quad \text{Recall}=TPR=\frac{TP}{TP+FN},\quad F_1=\frac{2PR}{P+R}.$$

| Metrik | Pertanyaan yang dijawab |
|---|---|
| Akurasi | Berapa bagian semua prediksi yang benar? |
| Presisi | Dari yang diprediksi positif, berapa yang benar positif? |
| Recall (sensitivity, TPR) | Dari yang benar positif, berapa yang terdeteksi? |
| F1 | Rata-rata harmonik presisi dan recall; menyeimbangkan keduanya |

[13, hlm. 6]

**Macro F1** adalah rata-rata F1 setiap kelas dengan bobot sama. Metrik ini tidak dibahas di slide, tetapi lazim dipakai pada data tidak seimbang. [inferensi]

## ROC dan AUC {#roc-auc}

Kurva ROC memplot TPR terhadap $FPR=FP/(FP+TN)$ untuk berbagai ambang. Pada model probabilistik, ambang menentukan cara peluang diubah menjadi label. Sisi kiri kurva adalah ambang tinggi (yakin): recall lebih rendah dan FP lebih sedikit. Sisi kanan adalah ambang rendah (longgar). [13, hlm. 18–22]

:::note
**Contoh** — dari slide 22. Ada 900 positif dan 9.100 negatif. Ambang 0,5: $TPR=800/900=0{,}89$, $FPR=500/9.100=0{,}06$. Ambang 0,8: $TPR=600/900=0{,}67$, $FPR=100/9.100=0{,}01$. Ambang 0,95: $TPR=200/900=0{,}22$, $FPR=10/9.100=0{,}001$. Menaikkan ambang menurunkan TPR dan FPR bersamaan.
:::

AUC adalah luas di bawah kurva ROC. Nilai 1,0 berarti sempurna (TPR selalu 1 dengan FPR 0), sedangkan 0,5 setara tebakan acak. Kelebihannya, AUC menilai model pada semua ambang. Kekurangannya, AUC lebih sulit ditafsirkan daripada akurasi. Secara setara, AUC adalah peluang model memberi skor lebih tinggi pada positif acak daripada negatif acak (statistik Mann–Whitney). [13, hlm. 18, 24; tafsiran Mann–Whitney adalah inferensi]

## Metrik regresi {#metrik-regresi}

$$MAE=\frac1n\sum|y_i-\hat y_i|,\quad MAPE=\frac{100\%}{n}\sum\left|\frac{y_i-\hat y_i}{y_i}\right|,\quad MSE=\frac1n\sum(y_i-\hat y_i)^2,\quad RMSE=\sqrt{MSE},\quad R^2=1-\frac{\sum(y_i-\hat y_i)^2}{\sum(y_i-\bar y)^2}.$$

Contoh slide dengan enam data menghasilkan MAE 0,22, MAPE 24,17%, dan MSE 0,11, sehingga $RMSE\approx0{,}33$ (turunan). MSE menghukum galat besar lebih berat karena dikuadratkan. Slide juga menyebut metrik *clustering* (silhouette, Davies–Bouldin, inertia) dan deret waktu (MAPE, MSLE). [13, hlm. 5, 8, 17]

## Data tidak seimbang {#data-tak-seimbang}

Contoh *churn* dengan rasio positif:negatif 1:9. Classifier A dan B sama-sama berakurasi 80% pada sampel seimbang (500:500). A mengenali semua positif tetapi hanya 30% negatif; B mengenali semua negatif tetapi hanya 30% positif. Pada populasi representatif, akurasi A turun ke 37% dan B naik ke 93%. Akurasi yang sama dapat menyembunyikan jenis kesalahan yang sangat berbeda; pilih metrik sesuai distribusi nyata dan biaya kesalahan. [13, hlm. 27–30]

**Turunan:** pada 100 positif dan 900 negatif, A benar $100+0{,}3(900)=370$ → 37%; B benar $0{,}3(100)+900=930$ → 93%.

## Uji statistik McNemar {#mcnemar}

Uji statistik memeriksa apakah dua classifier berbeda signifikan. Langkahnya: tulis $H_0$ (tidak berbeda signifikan), pilih taraf $\alpha$, pilih uji (McNemar), hitung statistik, bandingkan dengan nilai kritis chi-square derajat bebas 1. [13, hlm. 32–33]

Buat tabel 2×2 benar/salah kedua model. Misalkan $b$ = jumlah kasus M1 benar dan M2 salah, $c$ = M1 salah dan M2 benar. Hanya sel ketidaksepakatan yang dipakai:

$$\chi^2=\frac{(b-c)^2}{b+c}.$$

Tolak $H_0$ jika $\chi^2>\chi^2_\alpha$. Nilai kritis df = 1: 3,841 ($\alpha=0{,}05$), 6,635 ($0{,}01$), 10,828 ($0{,}001$). [13, hlm. 33–34; nilai 0,05 adalah tambahan]

:::note
**Contoh** — dari slide 34. $(121-59)^2/(121+59)=21{,}35>10{,}828$ pada $\alpha=0{,}001$ → $H_0$ ditolak, ada perbedaan signifikan. $(6-16)^2/(6+16)=4{,}55\le6{,}635$ pada $\alpha=0{,}01$ → $H_0$ diterima.
:::

Uji statistik tidak membuktikan hipotesis benar; uji hanya menunjukkan seberapa banyak sampel mendukung hipotesis tersebut. [13, hlm. 39]

## Evaluasi dan analisis hasil {#analisis-hasil}

Setelah eksperimen, tinjau hasil terhadap target kinerja, bandingkan model, periksa pentingnya fitur, dan timbang *trade-off* seperti waktu komputasi. **Analisis error** memeriksa confusion matrix atau residual, mencari pola kesalahan, lalu memperbaiki kelompok error terbesar lebih dahulu. Contoh slide: classifier kucing gagal pada kucing putih, anjing mirip kucing, dan latar gelap. [13, hlm. 31, 35–36]

Evaluasi juga harus selaras dengan tujuan bisnis, mengidentifikasi risiko (bias, sensitivitas terhadap outlier) beserta mitigasinya, dan memperhatikan etika seperti diskriminasi. Selain galat, kriteria pemilihan algoritma mencakup risiko, waktu dan ruang pelatihan, waktu dan ruang pengujian, interpretabilitas, serta kemudahan pemrograman. Eksperimen pertama sebaiknya memakai tidak lebih dari 25% sumber daya. [13, hlm. 37–41]

## Latihan dan pembahasan

**1. Penerapan — buatan penulis.** TP = 40, FP = 10, FN = 20, TN = 130. Hitung keempat metrik.

**Jawaban.** Akurasi $170/200=0{,}85$; presisi $40/50=0{,}80$; recall $40/60\approx0{,}667$; $F_1=2(0{,}8)(0{,}667)/(1{,}467)\approx0{,}727$.

**2. Pemahaman — buatan penulis.** Apa yang terjadi pada presisi dan recall bila ambang dinaikkan?

**Jawaban.** Umumnya presisi naik dan recall turun, karena model hanya menandai positif pada kasus yang paling yakin.

**3. Transfer — buatan penulis.** FP dua kali lebih mahal daripada FN. Ambang peluang berapa yang meminimalkan biaya harapan?

**Jawaban.** Prediksi positif bila biaya harapan FP lebih kecil daripada FN: $2(1-p)<p\iff p>2/3$. Ambang naik dari 0,5 ke sekitar 0,667.

## Sumber dan batas

- **13:** *Pengukuran Kinerja Model*, IF3170, semester I 2026/2027, 43 halaman.

Rumus metrik, nilai kritis $\alpha=0{,}05$, macro F1, dan tafsiran Mann–Whitney adalah tambahan di luar teks slide. Catatan ini belum ditinjau manusia.
