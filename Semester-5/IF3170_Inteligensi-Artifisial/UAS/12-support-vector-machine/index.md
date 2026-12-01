---
schema_version: learning-note/v1
id: svm
title: Support Vector Machine
summary: Margin maksimum, support vector, bentuk dual, soft margin, kernel, dan SVM multikelas.
language: id-ID
status: draft
collection: pembelajaran
course: IF3170 Inteligensi Artifisial
tags: [machine-learning, svm, kernel, margin]
aliases: [SVM, SVC]
prerequisites: [linear-logistic-regression]
concept_ids: [pemisah-linear, margin, primal-dual, soft-margin, kernel, multikelas]
related_notes: [linear-logistic-regression, pengukuran-kinerja-model]
source_refs: [slides-svm]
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

# Support Vector Machine

> **Draf.** Rujukan `[12, hlm. n]` menunjukkan halaman PDF `12-Support-Vector-Machine.pdf`. Sebagian besar rumus SVM pada slide berupa gambar; rumus di sini adalah bentuk standar yang ditulis ulang dan diberi label *turunan* bila tidak terbaca dari teks.

## Jalur Pareto

Jika waktu terbatas: (1) jelaskan mengapa margin terbesar dipilih; (2) hafalkan primal $\min\frac12\|w\|^2$ dengan kendala $y_i(w^Tx_i+b)\ge1$ dan margin $2/\|w\|$; (3) kerjakan soal dua titik (latihan slide); (4) jelaskan efek $C$ dan peran kernel; (5) hitung jumlah model OvA dan OvO.

## Pemisah linear {#pemisah-linear}

SVM diperkenalkan oleh Boser, Guyon, dan Vapnik pada 1992, lalu dikembangkan dengan *soft margin* oleh Cortes dan Vapnik pada 1995. Motivasinya: DTL dan jaringan saraf dapat belajar nonlinear, tetapi kurang didukung dasar teori dan dapat terjebak minimum lokal. SVM memakai optimasi kuadratik sehingga tidak memiliki minimum lokal semu. [12, hlm. 4–5, 12]

Pemisah linear dalam 2D adalah garis $w^Tx+b=0$, dengan $w$ vektor normal (bobot) dan $b$ bias. Berbeda dari kNN yang harus "membawa" data latih, pemisah linear hanya perlu menyimpan $w$ dan $b$. [12, hlm. 8–9]

## Margin maksimum dan support vector {#margin}

Banyak garis dapat memisahkan data latih. SVM memilih **hyperplane optimal**, yaitu pemisah dengan margin terbesar. Dua bidang pembatas sejajar, $w^Tx+b=+1$ dan $w^Tx+b=-1$, masing-masing membatasi satu kelas, dan tidak ada titik latih di antara keduanya. Titik yang tepat berada pada bidang pembatas disebut **support vector**. [12, hlm. 12, 16–19]

Margin terbesar dipilih karena dua alasan. Pertama, generalisasinya lebih baik: titik dekat pemisah menyatakan ketidakyakinan klasifikasi. Kedua, model hanya bergantung pada support vector, sehingga penyimpanannya kecil. [12, hlm. 18]

$$\text{support vector: } y_i(w^Tx_i+b)=1,\qquad \text{semua data: } y_i(w^Tx_i+b)\ge1,\qquad m=\frac{2}{\|w\|}.$$

Memaksimalkan $2/\|w\|$ setara dengan meminimalkan $\|w\|$. [12, hlm. 19–20]

:::warning
**Miskonsepsi umum** — Margin bukan jarak dari pemisah ke titik terdekat, tetapi jarak antara dua bidang pembatas, yaitu $2/\|w\|$. Jarak dari pemisah ke satu bidang pembatas adalah $1/\|w\|$.
:::

## Primal, dual, dan optimasi kuadratik {#primal-dual}

**Primal** (turunan dari slide 20):

$$\min_{w,b}\ \frac12\|w\|^2\quad\text{s.t.}\quad y_i(w^Tx_i+b)\ge1,\ i=1,\dots,n.$$

Dengan pengali Lagrange $\alpha_i\ge0$ dan substitusi $w=\sum_i\alpha_iy_ix_i$ serta $\sum_i\alpha_iy_i=0$, diperoleh **dual** (turunan dari slide 22–24):

$$\max_{\alpha}\ \sum_i\alpha_i-\frac12\sum_i\sum_j\alpha_i\alpha_jy_iy_j\,x_i^Tx_j\quad\text{s.t.}\quad \alpha_i\ge0,\ \sum_i\alpha_iy_i=0.$$

Hipotesisnya $f(x)=\operatorname{sign}\left(\sum_i\alpha_iy_i\,x_i^Tx+b\right)$. Hanya titik dengan $\alpha_i>0$ yang menyumbang, dan titik itulah support vector. Ilustrasi geometris slide menunjukkan sebagian besar $\alpha_i=0$, misalnya hanya $\alpha_1=0{,}8$, $\alpha_6=1{,}4$, dan $\alpha_8=0{,}6$ yang positif. Dual penting karena data hanya muncul sebagai hasil kali dalam $x_i^Tx_j$, yang nantinya diganti kernel. [12, hlm. 26–27, 31, 34]

Masalah dual adalah *quadratic programming*: fungsi tujuan kuadratik dengan kendala linear. [12, hlm. 26]

:::note
**Contoh** — dari slide 28–30. Kelas +1: $(3,1),(3,-1),(6,1),(6,-1)$. Kelas −1: $(1,0),(0,1),(0,-1),(-1,0)$. Support vector-nya $(1,0)$, $(3,1)$, dan $(3,-1)$. Hasil turunan: $w=(1,0)$, $b=-2$, sehingga pemisahnya $x_1=2$ dan marginnya $2/\|w\|=2$. Periksa: $(3,1)$ memberi $3-2=1$ dan $(1,0)$ memberi $1-2=-1$.
:::

**Latihan slide [12, hlm. 35].** $x_1=(3,1)$ kelas +1, $x_2=(1,1)$ kelas −1. Tentukan $\alpha$, $w$, $b$, bidang pemisah, margin, dan kelas $(2{,}5;\,5)$.

**Solusi turunan.** Dua titik berbeda kelas pasti keduanya support vector. Kendala $\sum\alpha_iy_i=0$ memberi $\alpha_1=\alpha_2=\alpha$, sehingga $w=\alpha(x_1-x_2)=\alpha(2,0)$. Dari $w^Tx_1+b=1$ dan $w^Tx_2+b=-1$: $3w_1+b=1$, $w_1+b=-1$, jadi $w_1=1$ dan $b=-2$. Maka $w=(1,0)$, $\alpha=0{,}5$, pemisah $x_1-2=0$, margin $2$. Untuk $(2{,}5;5)$: $2{,}5-2=0{,}5>0$ → kelas **+1**.

## Data yang tidak terpisah linear {#soft-margin}

Data tidak terpisah linear karena dua sebab: ada derau, atau batas alaminya memang nonlinear. [12, hlm. 37]

**Derau → slack variable.** Variabel $\xi_i\ge0$ mengizinkan titik masuk margin atau salah sisi (turunan dari slide 38–40):

$$\min\ \frac12\|w\|^2+C\sum_i\xi_i\quad\text{s.t.}\quad y_i(w^Tx_i+b)\ge1-\xi_i,\ \xi_i\ge0.$$

Dualnya sama dengan sebelumnya, hanya kendalanya menjadi $0\le\alpha_i\le C$ (*box constraint*). $C$ adalah harga pelanggaran margin. $C$ besar menghukum pelanggaran dengan keras, sehingga margin menyempit dan risiko *overfitting* naik. $C$ kecil mengizinkan lebih banyak pelanggaran, sehingga margin melebar dan model lebih halus, tetapi dapat *underfit*. [12, hlm. 38–40, 48]

**Batas nonlinear → transformasi.** Petakan $x\mapsto\varphi(x)$ ke dimensi lebih tinggi, tempat data menjadi terpisah linear. Karena dual hanya memakai hasil kali dalam, cukup hitung $K(x_i,x_j)=\varphi(x_i)^T\varphi(x_j)$ tanpa membentuk $\varphi$ secara eksplisit. Ini disebut *kernel trick*. [12, hlm. 41–44]

## Kernel {#kernel}

| Kernel | Rumus (turunan) | Bentuk batas |
|---|---|---|
| Linear | $K(x,z)=x^Tz$ | Garis/bidang datar |
| Polynomial | $K(x,z)=(\gamma x^Tz+r)^d$ | Kurva berderajat $d$ |
| Gaussian (RBF) | $K(x,z)=\exp(-\gamma\|x-z\|^2)$ | Daerah lokal tertutup |

Slide membandingkan ketiga kernel pada data yang sama dan menunjukkan bentuk batas yang berbeda. Pada RBF, $\gamma$ besar membuat pengaruh tiap titik sangat lokal sehingga batas berkelok dan mudah *overfit*. [12, hlm. 45]

Contoh slide memakai data 1D $x=1,2,4,5,6$ dengan label $1,1,-1,-1,1$. Data ini tidak dapat dipisah satu ambang, tetapi terpisah dengan kernel polinomial derajat 2. [12, hlm. 47]

**Latihan slide [12, hlm. 48].** (1) Efek menaikkan $C$ dari 0,1 ke 1000: margin menyempit, pelanggaran margin hampir tidak diizinkan, risiko *overfitting* naik. (2) Kelas A: $x=1,5$; kelas B: $x=2,3,4$. Pilih $\varphi(x)=(x,(x-3)^2)$. A menjadi $(1,4)$ dan $(5,4)$; B menjadi $(2,1)$, $(3,0)$, $(4,1)$. Batas $(x-3)^2=2{,}5$ memisahkan keduanya secara linear di ruang baru. Ini **solusi turunan**; $\varphi$ lain yang valid juga diterima.

## SVM multikelas {#multikelas}

SVM pada dasarnya biner. Untuk $k$ kelas, gabungkan beberapa SVM biner. [12, hlm. 50–53]

| Metode | Jumlah model | Pelatihan | Prediksi |
|---|---|---|---|
| One-against-all (OvA) | $k$ | Kelas $i$ vs semua kelas lain, memakai semua data | Kelas dengan $f_i(x)$ maksimum |
| One-against-one (OvO) | $k(k-1)/2$ | Setiap pasangan kelas, hanya data kedua kelas itu | Voting mayoritas |
| DAG-SVM | $k(k-1)/2$ | Sama dengan OvO | Telusuri DAG; tiap simpul membuang satu kelas, perlu $k-1$ evaluasi |

**Latihan slide [12, hlm. 54].** Untuk 5 kelas: OvA memerlukan **5** model, OvO memerlukan $5\cdot4/2=$ **10** model.

## Latihan dan pembahasan

**1. Pemahaman — buatan penulis.** Mengapa menghapus titik yang bukan support vector tidak mengubah model?

**Jawaban.** Titik non-SV memiliki $\alpha_i=0$, sehingga tidak muncul dalam $w=\sum\alpha_iy_ix_i$ maupun $f(x)$.

**2. Penerapan — buatan penulis.** $w=(2,-1)$, $b=1$. Hitung margin dan kelas $(0,3)$.

**Jawaban.** $\|w\|=\sqrt5$, margin $2/\sqrt5\approx0{,}894$. $f(0,3)=0-3+1=-2<0$ → kelas −1.

**3. Transfer — buatan penulis.** Mengapa SVM sulit dilatih pada 20.000 baris dengan kernel penuh?

**Jawaban.** Matriks kernel berukuran $n\times n$; untuk $n=20.000$ dalam *float64* diperlukan sekitar 3,2 GB. Diperlukan subsampel, *cache* baris kernel, atau aproksimasi.

## Sumber dan batas

- **12:** *Support Vector Machines*, IF3170, semester I 2026/2027, 55 halaman.

Rumus primal, dual, slack, dan kernel ditulis ulang dari pengetahuan standar karena slide menampilkannya sebagai gambar; verifikasi notasi terhadap slide. Catatan ini belum ditinjau manusia.
