---
schema_version: learning-note/v1
id: linear-logistic-regression
title: Linear Regression dan Logistic Regression
summary: Regresi linear dengan least squares, klasifikasi linear, regresi logistik, MLE, dan stochastic gradient ascent.
language: id-ID
status: draft
collection: pembelajaran
course: IF3170 Inteligensi Artifisial
tags: [machine-learning, regression, logistic-regression, gradient]
aliases: [LSE, MLE, SGA]
prerequisites: [decision-tree-knn-dtl]
concept_ids: [regresi-linear, lse, diskriminan, logistik, mle-sga]
related_notes: [svm, pengukuran-kinerja-model]
source_refs: [slides-reg]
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

# Linear Regression dan Logistic Regression

> **Draf.** Rujukan `[11, hlm. n]` menunjukkan halaman PDF `11-Linear-Regression-and-Logistics-Regression.pdf`. Sebagian rumus pada slide berupa gambar; rumus yang ditulis ulang di sini diberi label *turunan* bila tidak terbaca dari teks slide.

## Jalur Pareto

Jika waktu terbatas: (1) tulis hipotesis $h_\theta(x)=\theta^Tx$ dan fungsi biaya SSE; (2) hitung $\beta_0,\beta_1$ dengan least squares; (3) bedakan regresi linear dan logistik (tabel di bawah); (4) jalankan satu langkah stochastic gradient ascent dengan tangan. Prioritas ini tidak menghapus cakupan lain.

## Regresi linear {#regresi-linear}

Regresi memprediksi **respons** $Y$ (variabel dependen) dari **regresor** $x$ (variabel independen). Bentuk paling sederhana adalah hubungan linear $Y=\beta_0+\beta_1x$, dengan $\beta_0$ intersep dan $\beta_1$ kemiringan. Contoh slide: harga rumah $=100+50\times\text{jumlah kamar}$, sehingga rumah empat kamar diperkirakan berharga 300. [11, hlm. 4–6]

Pada regresi multivariat, hipotesisnya $h_\theta(x)=\theta_0+\theta_1x_1+\dots+\theta_nx_n=\theta^Tx$ dengan $x_0=1$. Contoh slide: $y=64{,}98+11{,}37x_1+7{,}26x_2+9{,}58x_3$. Setelah parameter dipelajari, data latih tidak lagi diperlukan untuk prediksi. [11, hlm. 9, 13–15]

## Least Square Estimator {#lse}

Fungsi biaya $J(\theta)$ memberi biaya besar untuk prediksi buruk. LSE memakai jumlah kuadrat residual (SSE), lalu mencari $\theta^*=\arg\min J(\theta)$. Solusi analitis diperoleh dari $\nabla J(\theta)=0$; bila tidak dapat diselesaikan, gunakan metode numerik iteratif, yang paling sederhana adalah *gradient descent*. [11, hlm. 10, 15]

$$J(\theta)=\sum_{i=1}^{m}\left(y_i-h_\theta(x_i)\right)^2,\qquad \hat\beta_1=\frac{\sum_i(x_i-\bar x)(y_i-\bar y)}{\sum_i(x_i-\bar x)^2}=\frac{\sigma_{XY}}{\sigma_X^2},\qquad \hat\beta_0=\bar y-\hat\beta_1\bar x.$$

Bentuk $\sigma_{XY}/\sigma^2_X$ tertulis di slide; bentuk penjumlahan adalah turunan standar yang setara. Untuk kasus multivariat, solusi tertutupnya adalah persamaan normal $\theta=(X^TX)^{-1}X^Ty$ (turunan, tidak tertulis di slide). [11, hlm. 10]

Analisis regresi mengasumsikan galat acak dengan rata-rata nol dan ragam konstan (*homoscedasticity*). [11, hlm. 17]

:::note
**Contoh** — buatan penulis. Data $(x,y)$: $(1,2),(2,4),(3,5)$. Maka $\bar x=2$, $\bar y=11/3$. $\sum(x-\bar x)(y-\bar y)=(-1)(-5/3)+0+(1)(4/3)=3$ dan $\sum(x-\bar x)^2=2$, sehingga $\hat\beta_1=1{,}5$ dan $\hat\beta_0=11/3-3=2/3$. Garisnya $y=0{,}667+1{,}5x$.
:::

## Klasifikasi dengan fungsi diskriminan linear {#diskriminan}

Regresi linear dapat dipakai untuk klasifikasi biner: prediksi nilai $y$, lalu putuskan kelas positif bila $y>0{,}5$. Bentuk umumnya adalah **fungsi diskriminan linear** $g(x)=w^Tx$ dengan aturan keputusan: pilih $\omega_1$ bila $g(x)>0$ dan $\omega_2$ bila $g(x)<0$. Permukaan keputusan $g(x)=0$ adalah sebuah *hyperplane*. [11, hlm. 18–21]

## Regresi logistik {#logistik}

Regresi logistik tetap model linear, tetapi keluarannya diubah oleh fungsi sigmoid menjadi peluang kelas, sehingga ia merupakan *soft classification*. [11, hlm. 22–24]

$$p=\sigma(b^Tx)=\frac{1}{1+e^{-b^Tx}},\qquad \text{kelas}=1 \iff p\ge0{,}5 \iff b^Tx\ge0.$$

| Aspek | Regresi linear | Regresi logistik |
|---|---|---|
| Keluaran | Nilai respons kontinu | Peluang kelas |
| Estimasi parameter | Least squares | Maximum likelihood |
| Ragam | Konstan | Tidak konstan |
| Variabel respons | Normal | Biner |

[11, hlm. 22]

Koefisien regresi logistik dibaca dalam satuan **log odds**. Odds sukses adalah $p/(1-p)$. Koefisien 0,08 berarti kenaikan satu satuan fitur menambah log odds sebesar 0,08, bukan menambah peluang sebesar 0,08. [11, hlm. 23]

:::warning
**Miskonsepsi umum** — Koefisien logistik bukan perubahan peluang secara langsung. Perubahan peluang akibat satu satuan fitur bergantung pada posisi titik pada kurva sigmoid; yang konstan adalah perubahan log odds.
:::

**Latihan slide [11, hlm. 25].** Teks slide memuat dua model, $\hat y=0{,}07x-4{,}85$ dan $\hat y=0{,}03x-1{,}35$, untuk skor menulis 65. Urutan pada ekstraksi teks tidak jelas; bandingkan dengan halaman 23 (linear $0{,}03x-1{,}33$, logistik $0{,}08x-5{,}46$). Dengan tafsiran linear $=0{,}03x-1{,}35$ dan logistik $=0{,}07x-4{,}85$:

- Linear: $0{,}03(65)-1{,}35=0{,}60\ge0{,}5$ → masuk kelas *honors*.
- Logistik: $z=0{,}07(65)-4{,}85=-0{,}30$, $p=\sigma(-0{,}30)\approx0{,}43<0{,}5$ → tidak masuk *honors*.

Ini **solusi turunan, bukan kunci resmi**. Periksa tata letak slide untuk memastikan model mana yang linear.

## Maximum likelihood dan stochastic gradient ascent {#mle-sga}

Estimator *maximum likelihood* memilih parameter yang memaksimalkan peluang gabungan sampel. *Stochastic gradient ascent* (SGA) menaikkan log-likelihood dengan memperbarui koefisien berdasarkan satu contoh acak setiap kali. Satu putaran atas semua contoh disebut satu *epoch*. [11, hlm. 28–29]

$$LCL=\sum_i\left[y_i\log p_i+(1-y_i)\log(1-p_i)\right],\qquad b_j\leftarrow b_j+\eta\,(y_i-p_i)\,x_{ij}.$$

Memaksimalkan $LCL$ sama dengan meminimalkan *log-loss* (negatif $LCL$ dibagi $m$). Karena itu *gradient ascent* pada likelihood dan *gradient descent* pada log-loss menghasilkan pembaruan yang sama. [turunan]

**Trace slide [11, hlm. 29–30]**, $\eta=0{,}1$, $b=[0,0,0]$:

1. Contoh $\langle[62,58],1\rangle$: $p=\sigma(0)=0{,}5$. $b_0=0+0{,}1(0{,}5)(1)=0{,}05$, $b_1=0{,}1(0{,}5)(62)=3{,}1$, $b_2=0{,}1(0{,}5)(58)=2{,}9$.
2. Contoh $\langle[52,41],0\rangle$: $z=0{,}05+3{,}1(52)+2{,}9(41)=280{,}15$, $p\approx1$. $b_0=0{,}05-0{,}1=-0{,}05$, $b_1=3{,}1-5{,}2=-2{,}1$, $b_2=2{,}9-4{,}1=-1{,}2$.
3. Prediksi dengan $b=[-0{,}05;-2{,}1;-1{,}2]$: kedua contoh memberi $p\approx0$, sehingga keduanya kelas 0. Akurasi latih 50%.

Trace ini memperlihatkan bahwa fitur tanpa skala dan laju belajar besar membuat langkah melompat terlalu jauh. Dalam praktik, standarisasi fitur dan laju belajar yang lebih kecil mencegah osilasi seperti ini. [inferensi]

## Latihan dan pembahasan

**1. Pemahaman — buatan penulis.** Mengapa regresi linear kurang cocok untuk peluang?

**Jawaban.** Keluaran linear tidak dibatasi ke $[0,1]$, dan asumsi ragam konstan tidak berlaku untuk respons biner. Sigmoid memetakan skor ke $(0,1)$ dan parameter diestimasi dengan MLE.

**2. Penerapan — buatan penulis.** $b=[1;-2]$ (bias, bobot), $x=1$, $y=1$, $\eta=0{,}5$. Hitung satu langkah SGA.

**Jawaban.** $z=1-2=-1$, $p=\sigma(-1)\approx0{,}269$. $b_0\leftarrow1+0{,}5(0{,}731)(1)\approx1{,}366$; $b_1\leftarrow-2+0{,}5(0{,}731)(1)\approx-1{,}634$.

**3. Transfer — buatan penulis.** Batas keputusan regresi logistik dengan ambang 0,5 berbentuk apa?

**Jawaban.** *Hyperplane* $b^Tx=0$, karena $\sigma(z)\ge0{,}5\iff z\ge0$. Model ini tetap pemisah linear; hubungan tidak linear memerlukan fitur tambahan.

## Sumber dan batas

- **11:** *Linear Regression & Logistic Regression*, IF3170, semester I 2026/2027, 33 halaman.

Rumus SSE, persamaan normal, dan LCL ditulis ulang karena slide menampilkannya sebagai gambar. Catatan ini belum ditinjau manusia.
