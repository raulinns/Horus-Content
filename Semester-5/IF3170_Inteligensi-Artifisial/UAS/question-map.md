---
title: Peta Soal
format: soal
---

## UTS

Tabel berikut menunjukkan topik soal setiap UTS yang dibahas pada folder ini.

| Ujian | Topik yang dibahas |
| --- | --- |
| UTS 2015/2016 | 5-NN, Naive Bayes, ID3 |
| UTS 2017/2018 | konsep pembelajaran, Naive Bayes, ID3, 3-NN |
| UTS 2023/2024 | isu Decision Tree Learning |
| UTS 2024/2025 | Bayesian Network |

## UAS

### Cakupan bundel soal

Soal ujian lama tentang pengantar Decision Tree, kNN, K-Medoids, MST, dan hierarchical clustering berada di luar cakupan UAS IF3170 2026/2027.

Tabel berikut menunjukkan tempat soal setiap ujian pada bundel yang topiknya dibahas pada folder ini.

| Ujian | Topik yang dibahas |
| --- | --- |
| UAS 2015/2016 | istilah pembelajaran, K-Means, Bayesian Network |
| UAS 2017/2018 | evaluasi tiga model, K-Means, Bayesian Network |
| UAS 2019/2020 | kNN, Naive Bayes, K-Means, Bayesian Network |
| UAS 2020/2021 | Naive Bayes, kNN, K-Means, Bayesian Network |
| UAS 2021/2022 (dua naskah) | kNN, Naive Bayes, K-Means, Bayesian Network |
| UAS 2024/2025 | kNN, Decision Tree, regression, Naive Bayes, evaluasi, SVM, clustering |
| UAS 2025/2026 | SVM, Logistic Regression, Decision Tree, Bayesian Network, DBSCAN |
| UTS 2015/2016, 2017/2018, 2024/2025 | Decision Tree, kNN, Naive Bayes, Bayesian Network |

Topik multilayer perceptron, reinforcement learning, concept learning (Find-S dan Candidate Elimination), rule-based system, search, CSP, dan planning tidak dibahas pada folder ini.

Soal K-Means kategorikal pada UAS 2025/2026 (feature hobi, waktu, dan minuman) tidak dapat dibahas, karena nilai feature waktu dan minuman untuk data d1 sampai d5 tidak tercantum pada bundel.

## Kuis

Tabel berikut menunjukkan topik setiap kuis yang dibahas pada folder ini.

| Ujian | Pelaksanaan | Topik yang dibahas |
| --- | --- | --- |
| Kuis 2026/2027 | Kuis 2, semester I, 16 November 2026 | Decision Tree Learning dan kNN; isu Decision Tree Learning; Linear Regression dan Logistic Regression |
| Kuis 2025/2026 | Kuis 2, semester I, 17 November 2025 | kNN dan Linear Regression; Logistic Regression dan Decision Tree Learning; isu dalam DTL (nilai 30) |
| Kuis 2024/2025 | Kuis 2, semester I | kNN, Decision Tree Learning, dan Naive Bayes |
| Kuis 2023/2024 | tidak diketahui | Logistic Regression |

Soal tentang learning agent, Naive Bayes, dan confusion matrix pada bagian pilihan ganda Kuis 2 2024/2025 tidak dimuat.

## Latihan Decision Tree

*Materi ini tidak masuk ke dalam UAS IF3170 Inteligensia Artifisial 2026/2027.*

Materi ini belum memiliki soal tersendiri. Soal yang juga mencakupnya berada pada materi lain.

## Latihan Decision Tree Learning

### Pilihan ganda

#### Pernyataan tentang pembelajaran induktif, decision tree, dan kNN

Ujian: UTS 2017/2018; Materi lain: k-Nearest Neighbor

Tentukan benar atau salah.

**(a)** Pada pembelajaran induktif, fungsi target disebut hypothesis dan pembelajaran menghasilkan fungsi estimasinya.

**(b)** Hypothesis yang konsisten memberi hasil sama dengan label untuk sebagian besar training data.

**(c)** Pembelajaran induktif dapat menghasilkan model klasifikasi atau regression.

**(d)** Pada decision tree learning, bila tidak ada attribute tersisa, leaf diberi kelas acak.

**(e)** Sebagai lazy learner, kNN menghasilkan hypothesis berupa distance antardata.

> [!example]- Jawaban
> **(a)**
>
> Salah. Fungsi sebenarnya disebut target function, sedangkan hypothesis adalah estimasinya.
>
> **(b)**
>
> Salah. Konsisten berarti sama dengan label untuk seluruh training data.
>
> **(c)**
>
> Benar.
>
> **(d)**
>
> Salah. Leaf diberi kelas mayoritas.
>
> **(e)**
>
> Salah. kNN tidak membentuk hypothesis eksplisit.

#### Overfitting, threshold Temperature, dan kasus dasar DTL

Ujian: UAS 2024/2025

(1) Pernyataan tentang overfitting pada decision tree yang salah. Pilihan: a. dapat terjadi walau data latih bebas noise; b. hanya terjadi bila jumlah fitur lebih besar dari jumlah data latih; c. dataset kecil lebih rentan; d. kedalaman tidak terbatas cenderung overfit.

(3) Data Temperature dan Play tennis: D1 72 Yes, D2 40 No, D3 90 No, D4 60 Yes, D5 48 No, D6 80 Yes. Nilai cabang yang benar pada simpul Temperature dengan information gain. Pilihan: a. 60; b. 48; c. 54; d. 80; e. 85.

(4) Pernyataan tentang algoritma Decision Tree Learning murni yang salah. Pilihan: a. tidak ada atribut tersisa dan data heterogen, leaf diisi kelas terbanyak; b. data homogen, leaf diisi kelasnya; c. data nol, simpul dipotong dan cabang dihapus; d. data heterogen dan atribut ada, hitung gain untuk memilih atribut.

> [!example]- Jawaban
> **(1)** Jawaban b.
>
> Overfitting dapat terjadi walau jumlah fitur kecil, misalnya ketika setiap leaf hanya terkait sedikit contoh.
>
> **(3)** Jawaban c, yaitu 54.
>
> Setelah diurutkan: 40 No, 48 No, 60 Yes, 72 Yes, 80 Yes, 90 No. Kelas berubah antara 48 dan 60 serta antara 80 dan 90, sehingga kandidatnya 54 dan 85.
>
> $$
> \begin{aligned}
> Gain(54) &= 1-\tfrac26(0)-\tfrac46(0{,}811)\approx 0{,}459 \\
> Gain(85) &= 1-\tfrac56(0{,}971)-\tfrac16(0)\approx 0{,}191
> \end{aligned}
> $$
>
> Gain 54 lebih besar, sehingga 54 dipilih.
>
> **(4)** Jawaban c.
>
> Bila subset cabang kosong, algoritma memberi leaf berisi plurality value dari parent examples. Cabang tidak dihapus.

#### Pernyataan tentang pre-pruning dan post-pruning

Ujian: UAS 2024/2025

Pernyataan mana yang salah: (a) pre-pruning dapat menghasilkan pohon lebih cepat daripada post-pruning; (b) pre-pruning dapat menyebabkan underfitting karena pohon berhenti terlalu awal; (c) untuk data kecil, post-pruning lebih tepat daripada pre-pruning; (d) post-pruning dapat lebih efektif karena pola ditangkap dahulu sebelum dipangkas.

> [!example]- Jawaban
> Jawaban bertanda pada bundel adalah (c).
>
> Post-pruning dengan validation set menyisihkan sebagian data, sehingga pada data kecil pilihan itu tidak otomatis lebih tepat.
>
> Rule post-pruning pada C4.5 tidak memerlukan validation set terpisah, sehingga konteks teknik perlu disebut bila soal meminta alasan.

#### Pernyataan tentang teknik post-pruning

Ujian: UAS 2024/2025

Pernyataan mana yang salah: (a) reduced-error pruning memangkas cabang bila akurasi pada validation set tidak berkurang; (b) Minimum Description Length Principle menyeimbangkan kompleksitas model dan kecocokannya dengan data; (c) rule post-pruning mengubah setiap jalur menjadi rule lalu menghapus rule yang tidak meningkatkan generalisasi; (d) rule post-pruning juga menghasilkan rule yang lebih mudah dipahami.

> [!example]- Jawaban
> Bundel tidak menandai kunci untuk soal ini.
>
> Jawaban yang paling kuat adalah (c), karena yang dibuang pada rule post-pruning adalah precondition di dalam rule, bukan rule utuh.
>
> Rule hasil pemangkasan kemudian diurutkan menurut estimasi akurasinya.

#### Pernyataan tentang ukuran pohon, entropy, dan pruning

Ujian: Kuis 2026/2027

**(a)** Pohon yang lebih besar selalu menghasilkan akurasi testing lebih tinggi.

**(b)** Entropy bernilai nol bila semua instance pada node berkelas sama.

**(c)** Rule post-pruning menghapus precondition dengan mempertimbangkan posisi simpulnya di pohon.

**(d)** Untuk mengurangi overfitting perlu pruning dan perhitungan split information.

> [!example]- Jawaban
> **(a)**
>
> Salah. Pohon yang terlalu besar cenderung overfit.
>
> **(b)**
>
> Benar.
>
> **(c)**
>
> Salah. Setelah menjadi rule, pengujian dekat root dan dekat leaf tidak dibedakan.
>
> **(d)**
>
> Salah. Split information dipakai pada gain ratio untuk mengoreksi bias terhadap attribute bernilai banyak, bukan syarat untuk mengurangi overfitting.

#### ID3, gain ratio, pruning, dan tipe attribute

Ujian: Kuis 2024/2025; Materi lain: Decision Tree

(26) Pernyataan tentang ID3 yang salah: a. tiap simpul dipilih dengan menghitung IMPORTANCE setiap atribut; b. bila sub dataset cabang kosong, simpul diisi kelas dari sub dataset tersebut; c. bila atribut habis dan sub dataset heterogen, simpul diisi kelas dari sub dataset; d. tujuan utama adalah membagi data menjadi sub dataset berdasarkan atribut.

(27) Hubungan information gain dan entropy: a. gain meningkat saat entropy meningkat; b. gain tidak dipengaruhi entropy; c. gain adalah penurunan entropy setelah pemisahan data; d. gain selalu sama.

(28) Pernyataan benar tentang missing value pada gain ratio bila dibiarkan kosong: a. entropy parent_examples memakai seluruh data; b. split information hanya memakai instance bernilai penuh; c. information gain hanya dihitung dari instance bernilai penuh; d. split information mempertimbangkan entropy dataset.

(29) Gain ratio adalah: a. rasio gain dan jumlah data; b. rasio jumlah atribut dan simpul; c. rasio simpul terminal dan non-terminal; d. rasio yang menormalisasi gain dengan split information.

(30) Tujuan utama pruning: a. menambah kompleksitas pohon; b. menghapus atribut tidak relevan; c. membagi dataset; d. mengurangi kompleksitas pohon untuk mencegah overfitting.

(31) Pernyataan tentang rule post pruning yang salah: a. rule dari tiap path adalah conjunctive rule; b. semua path diubah menjadi rule termasuk kedalaman 1; c. precondition dihapus untuk meningkatkan akurasi; d. saat klasifikasi semua rule dipakai bersamaan tanpa urutan.

(32) Pernyataan tentang pruning yang salah (soal asli salah kata, seharusnya "kecuali"): a. post pruning dengan kriteria seperti kedalaman maksimal atau ukuran dataset minimal; b. uji chi-square; c. validation set pada tiap penghapusan simpul; d. Minimum Description Length.

(33) Pernyataan tentang tipe atribut yang salah: a. tahun pengalaman dan berat badan adalah ratio-scale; b. nilai mata kuliah adalah kategori berurutan; c. id pelanggan adalah nilai kontinu; d. tanggal kalender adalah interval-scale.

(34) Metode menangani atribut kontinu pada DTL: a. mengubah nilai kontinu menjadi kategori berdasarkan batas antar nilai; b. menghapus atribut; c. memakai langsung; d. menghilangkan data.

> [!example]- Jawaban
> **(26)** Jawaban b.
>
> Sub dataset kosong diberi plurality value dari parent examples, bukan kelas dari sub dataset yang kosong.
>
> **(27)** Jawaban c.
>
> $$
> Gain(S,A)=H(S)-\sum_v\frac{|S_v|}{|S|}H(S_v)
> $$
>
> **(28)** Jawaban c.
>
> Gain dihitung hanya dari instance yang atributnya diketahui. Split information justru menghitung missing value sebagai kelompok tersendiri.
>
> **(29)** Jawaban d.
>
> $$
> \begin{gathered}
> GainRatio(S,A)=\frac{Gain(S,A)}{SplitInfo(S,A)}
> \end{gathered}
> $$
>
> **(30)** Jawaban d.
>
> Pruning memangkas pohon agar tidak menghafal contoh dan noise.
>
> **(31)** Jawaban d.
>
> Rule hasil pruning diurutkan menurut estimasi akurasinya, lalu dipakai berurutan.
>
> **(32)** Jawaban a.
>
> Kriteria yang dipasang saat pembentukan pohon adalah pre-pruning. Pilihan b, c, dan d adalah pendekatan post-pruning.
>
> **(33)** Jawaban c.
>
> Id pelanggan bertipe nominal, bukan kontinu.
>
> **(34)** Jawaban a.
>
> Atribut kontinu didiskretisasi dengan threshold di titik tengah antara nilai berurutan yang kelasnya berbeda.

#### Pernyataan tentang pruning dan diskretisasi

Ujian: Latihan

Untuk tiap pernyataan, tentukan BENAR atau SALAH dan tuliskan alasannya. Pohon pada Gambar 1: node Refund memiliki branch `Yes` menuju leaf `NO` dan branch `No` menuju node Marital Status. Marital Status memiliki branch `{Single, Divorced}` menuju node Taxable Income dan branch `{Married}` menuju leaf `NO`. Taxable Income memiliki branch `<80K` menuju leaf `NO` dan `>80K` menuju leaf `YES`.

Data pada Gambar 2:

| ID | Color | Weight | Broken | Class |
| --- | --- | --- | --- | --- |
| 1 | ? | 40 | Yes | Y |
| 2 | Yellow | 100 | No | N |
| 3 | ? | 60 | No | Y |
| 4 | Blue | 85 | No | N |
| 5 | Blue | 90 | No | N |
| 6 | Yellow | 120 | Yes | N |
| 7 | Yellow | 100 | No | N |
| 8 | Black | 80 | Yes | Y |
| 9 | Blue | 80 | Yes | Y |
| 10 | Black | 70 | No | N |

**(a)** Rule post pruning pada pohon Gambar 1 menghasilkan rule set setara berikut. `IF (Refund = Yes) THEN NO`; `IF (Refund = No AND Marital Status = {Single,Divorced} AND Taxable_Income < 80K) THEN No`;
`IF (Refund = No AND Marital Status = {Single,Divorced} AND Taxable_Income > 80K) THEN Yes`; `IF (Refund = No AND Marital Status = Married) THEN No`.

> [!example]- Jawaban
> **(a)** BENAR.
>
> Prinsip:
>
> Rule post pruning mengubah setiap jalur root ke leaf menjadi satu aturan, dengan semua pengujian di sepanjang jalur sebagai precondition.
>
> Penerapan:
>
> Pohon memiliki empat leaf, sehingga terdapat empat aturan. Setiap leaf dan jalurnya dicocokkan sebagai berikut.
>
> | Leaf | Jalur | Aturan pada soal |
> | --- | --- | --- |
> | `NO` | Refund = Yes | Aturan pertama |
> | `NO` | Refund = No, Marital Status = {Single,Divorced}, Taxable Income < 80K | Aturan kedua |
> | `YES` | Refund = No, Marital Status = {Single,Divorced}, Taxable Income > 80K | Aturan ketiga |
> | `NO` | Refund = No, Marital Status = Married | Aturan keempat |
>
> Kesimpulan:
>
> Keempat aturan sama persis dengan keempat jalur, sehingga rule set setara dengan pohon.
>
> Pemangkasan baru terjadi sesudah langkah ini, saat precondition aturan dibuang bila meningkatkan estimasi akurasi.

**(b)** Reduced Error Pruning dilakukan pada pohon Gambar 1. Salah satu alternatif pohon hasil pruning pada salah satu tahapan, dalam bentuk rule set, adalah:
`IF (Refund = Yes) THEN NO`; `IF (Refund = No AND Marital Status = Single) THEN Yes`; `IF (Refund = No AND Marital Status = Divorced) THEN Yes`; `IF (Refund = No AND Marital Status = Married) THEN No`.

> [!example]- Jawaban
> **(b)** BENAR.
>
> Prinsip:
>
> Reduced Error Pruning mengganti sebuah node beserta subtree-nya dengan leaf berisi kelas paling umum pada node itu.
>
> Node dipangkas bila akurasi pada validation set tidak menurun.
>
> Penerapan:
>
> Bila node Taxable Income diganti leaf `YES`, node Marital Status memiliki dua branch: `{Single,Divorced}` menuju `YES` dan `{Married}` menuju `NO`.
>
> Sebagai rule set:
>
> $$
> \begin{aligned}
> \text{Refund}=\text{Yes} &\Rightarrow \text{NO} \\
> \text{Refund}=\text{No},\ \text{Marital}\in\{\text{Single},\text{Divorced}\} &\Rightarrow \text{YES} \\
> \text{Refund}=\text{No},\ \text{Marital}=\text{Married} &\Rightarrow \text{NO}
> \end{aligned}
> $$
>
> Menulis `Single` dan `Divorced` sebagai dua aturan terpisah tidak mengubah klasifikasi, karena keduanya sudah berada pada branch yang sama.
>
> Kesimpulan:
>
> Rule set pada soal adalah hasil pemangkasan node Taxable Income, sehingga hasil itu mungkin.
>
> Syaratnya, kelas mayoritas pada node tersebut adalah `YES` dan akurasi validation tidak turun.
>
> Gambar 1 tidak memuat jumlah contoh, jadi syarat itu diasumsikan.

**(c)** Pada data Gambar 2, bila atribut Weight didiskretisasi untuk data dengan Broken = Yes, aturan diskretisasinya adalah `IF Weight < 60 THEN Class = Y, ELSE Class = N`.

> [!example]- Jawaban
> **(c)** SALAH.
>
> Prinsip:
>
> Threshold kandidat diambil di titik tengah dua nilai berurutan yang kelasnya berbeda setelah data diurutkan menurut Weight.
>
> Data Broken = Yes (ID 1, 6, 8, 9) setelah diurutkan:
>
> | Weight | 40 | 80 | 80 | 120 |
> | --- | --- | --- | --- | --- |
> | Class | Y | Y | Y | N |
>
> Kelas berubah hanya antara 80 dan 120, sehingga threshold kandidatnya:
>
> $$
> t=\frac{80+120}{2}=100
> $$
>
> Aturan yang benar adalah `IF Weight < 100 THEN Y, ELSE N`, yang mengklasifikasikan keempat contoh dengan benar (4 dari 4).
>
> Pemeriksaan aturan pada soal:
>
> Dengan `Weight < 60`, ID 8 dan ID 9 (Weight 80) diprediksi `N` padahal berkelas `Y`, sehingga hanya 2 dari 4 contoh benar.
>
> Nilai 60 berasal dari ID 3, yang berstatus Broken = No dan tidak ikut dipertimbangkan.

### Esai

#### Entropy dengan missing value yang dibiarkan kosong

Ujian: UTS 2023/2024

Dataset $S$ berisi enam instance dengan atribut $A_1$ (nilai `v1_1`, `v1_2`), $A_2$ (nilai `v2_1` sampai `v2_4`), dan kelas ($Y$ atau $N$). Tanda `?` adalah missing value.

| Instance | $A_1$ | $A_2$ | Kelas |
| --- | --- | --- | --- |
| 1 | v1_1 | v2_1 | Y |
| 2 | v1_2 | v2_2 | Y |
| 3 | v1_2 | v2_1 | N |
| 4 | v1_2 | v2_1 | N |
| 5 | v1_1 | v2_3 | Y |
| 6 | ? | v2_4 | Y |

Bila missing value pada instance 6 dibiarkan kosong, tuliskan formula entropy dataset $S$ dengan angka yang terlibat.

> [!example]- Jawaban
> Rumus:
>
> $$
> H(S)=-\sum_i p_i\log_2 p_i
> $$
>
> Substitusi: kelas diketahui untuk keenam instance, yaitu 4 `Y` (instance 1, 2, 5, 6) dan 2 `N` (instance 3, 4).
>
> $$
> H(S)=-\tfrac46\log_2\tfrac46-\tfrac26\log_2\tfrac26
> $$
>
> Hasil (sebagai pemeriksaan):
>
> $$
> H(S)\approx 0{,}918
> $$

#### Gain attribute dengan missing value

Ujian: UTS 2023/2024

Dataset $S$ berisi enam instance dengan atribut $A_1$ (nilai `v1_1`, `v1_2`), $A_2$ (nilai `v2_1` sampai `v2_4`), dan kelas ($Y$ atau $N$). Tanda `?` adalah missing value.

| Instance | $A_1$ | $A_2$ | Kelas |
| --- | --- | --- | --- |
| 1 | v1_1 | v2_1 | Y |
| 2 | v1_2 | v2_2 | Y |
| 3 | v1_2 | v2_1 | N |
| 4 | v1_2 | v2_1 | N |
| 5 | v1_1 | v2_3 | Y |
| 6 | ? | v2_4 | Y |

Bila missing value dibiarkan kosong, tuliskan formula $Gain(S,A_1)$ dengan angka yang terlibat.

> [!example]- Jawaban
> Rumus: gain dihitung hanya dari instance yang nilai $A_1$-nya diketahui, lalu dikalikan proporsi instance tersebut.
>
> $$
> Gain(S,A)=\frac{|S_{known}|}{|S|}\left[H(S_{known})-\sum_{v}\frac{|S_v|}{|S_{known}|}H(S_v)\right]
> $$
>
> Data diketahui: instance 1 sampai 5, yaitu 3 `Y` dan 2 `N`.
>
> Cabang `v1_1` berisi instance 1, 5 (2 `Y`, 0 `N`).
>
> Cabang `v1_2` berisi instance 2, 3, 4 (1 `Y`, 2 `N`).
>
> Substitusi:
>
> $$
> Gain(S,A_1)=\frac56\left[H(3,2)-\frac25H(2,0)-\frac35H(1,2)\right]
> $$
>
> Hasil (sebagai pemeriksaan), dengan $H(3,2)\approx 0{,}971$ dan $H(1,2)\approx 0{,}918$:
>
> $$
> Gain(S,A_1)\approx\frac56\left[0{,}971-0-0{,}551\right]\approx 0{,}350
> $$

#### Pencabangan akar dan bobot instance dengan missing value

Ujian: UTS 2023/2024

Dataset $S$ berisi enam instance dengan atribut $A_1$ (nilai `v1_1`, `v1_2`), $A_2$ (nilai `v2_1` sampai `v2_4`), dan kelas ($Y$ atau $N$). Tanda `?` adalah missing value.

| Instance | $A_1$ | $A_2$ | Kelas |
| --- | --- | --- | --- |
| 1 | v1_1 | v2_1 | Y |
| 2 | v1_2 | v2_2 | Y |
| 3 | v1_2 | v2_1 | N |
| 4 | v1_2 | v2_1 | N |
| 5 | v1_1 | v2_3 | Y |
| 6 | ? | v2_4 | Y |

Bila $A_1$ terpilih sebagai akar, gambarkan pencabangan akar dan tuliskan instance tiap cabang dengan format `nomor; nilai_A1; nilai_A2; kelas; bobot`.

> [!example]- Jawaban
> Prinsip: instance yang nilainya hilang dikirim ke semua cabang dengan bobot sebanding proporsi contoh diketahui pada tiap cabang.
>
> Proporsi dari 5 instance diketahui:
>
> $$
> w_{v1\_1}=\frac25=0{,}4,\qquad w_{v1\_2}=\frac35=0{,}6
> $$
>
> Cabang `v1_1`:
>
> | Instance | Format |
> | --- | --- |
> | 1 | 1; v1_1; v2_1; Y; 1 |
> | 5 | 5; v1_1; v2_3; Y; 1 |
> | 6 | 6; ?; v2_4; Y; 0,4 |
>
> Cabang `v1_2`:
>
> | Instance | Format |
> | --- | --- |
> | 2 | 2; v1_2; v2_2; Y; 1 |
> | 3 | 3; v1_2; v2_1; N; 1 |
> | 4 | 4; v1_2; v2_1; N; 1 |
> | 6 | 6; ?; v2_4; Y; 0,6 |

#### Pohon ketika semua kelas sama

Ujian: UTS 2023/2024

Dataset $S$ berisi enam instance dengan atribut $A_1$ (nilai `v1_1`, `v1_2`), $A_2$ (nilai `v2_1` sampai `v2_4`), dan kelas ($Y$ atau $N$). Tanda `?` adalah missing value.

| Instance | $A_1$ | $A_2$ | Kelas |
| --- | --- | --- | --- |
| 1 | v1_1 | v2_1 | Y |
| 2 | v1_2 | v2_2 | Y |
| 3 | v1_2 | v2_1 | N |
| 4 | v1_2 | v2_1 | N |
| 5 | v1_1 | v2_3 | Y |
| 6 | ? | v2_4 | Y |

Bila missing value $A_1$ diisi `v1_1` dan keenam instance semuanya berkelas $Y$, bagaimana pohon yang terbentuk? Jelaskan dari definisi entropy dan ID3.

> [!example]- Jawaban
> Entropy dataset yang semua kelasnya sama:
>
> $$
> H(S)=-1\cdot\log_2 1=0
> $$
>
> Karena entropy awal 0 dan entropy tiap subset juga 0, gain setiap atribut adalah 0, sehingga tidak ada split yang berguna.
>
> Pada algoritma ID3, kasus dasar kedua (semua contoh berkelas sama) langsung menghasilkan leaf.
>
> Pohonnya hanya satu leaf `Y` tanpa pengujian atribut.

#### ID3, Naive Bayes, dan 5-NN pada satu dataset

Ujian: UTS 2015/2016; Materi lain: k-Nearest Neighbor, Bayesian Network dan Naive Bayes

Dataset berisi data berikut.

| Data | Atr1 | Atr2 | Atr3 | Atr4 | Kelas |
| --- | --- | --- | --- | --- | --- |
| 1 | yellow | small | stretch | adult | T |
| 2 | yellow | small | stretch | child | F |
| 3 | yellow | small | dip | adult | F |
| 4 | yellow | small | dip | child | F |
| 5 | yellow | large | stretch | child | F |
| 6 | yellow | large | dip | adult | F |
| 7 | yellow | large | dip | child | F |
| 8 | purple | small | stretch | adult | T |
| 9 | purple | small | stretch | child | F |
| 10 | purple | small | dip | child | F |
| 11 | purple | large | stretch | adult | T |
| 12 | purple | large | stretch | child | F |
| 13 | purple | large | dip | adult | F |
| 14 | purple | large | dip | child | F |

Bentuk model 5-NN, Naive Bayes, dan ID3, lalu tentukan kelas (yellow,large,stretch,adult) dan (purple,small,dip,adult).

> [!example]- Jawaban
> **ID3**
>
> Entropy root adalah 0,750. Gain Atr4 terbesar (0,321), diikuti Atr3 (0,257), sedangkan Atr1 dan Atr2 masing-masing 0,022.
>
> Cabang `child` seluruhnya F. Cabang `adult` dipisah oleh Atr3: `stretch` memberi T dan `dip` memberi F.
>
> **Naive Bayes**
>
> | Query | Skor T | Skor F | Prediksi |
> | --- | --- | --- | --- |
> | pertama | 0,0238 | 0,0232 | T |
> | kedua | 0 | 0,0282 | F |
>
> **5-NN**
>
> 5-NN hanya menyimpan data. Bila distance sama, data lebih awal didahulukan.
>
> Tetangga query pertama adalah data 1, 5, 6, 11, dan 2, sehingga prediksinya F.
>
> Tetangga query kedua adalah data 3, 8, 10, 13, dan 1, sehingga prediksinya F.
>
> **Hasil**
>
> ID3 memberi T lalu F, Naive Bayes memberi T lalu F, dan 5-NN memberi F lalu F.

#### Artikel dibaca atau dilewati dengan Naive Bayes, ID3, dan 3-NN

Ujian: UTS 2017/2018; Materi lain: k-Nearest Neighbor, Bayesian Network dan Naive Bayes

Dataset 18 instance (Author, Thread, Length, WhereRead, Kelas), dengan K = known, U = unknown, N = new, F = follow up, L = long, S = short, H = home, W = work.

| e | Data | Kelas | e | Data | Kelas |
| --- | --- | --- | --- | --- | --- |
| 1 | K N L H | skips | 10 | K N L W | skips |
| 2 | U N S W | reads | 11 | U F S H | skips |
| 3 | U F L W | skips | 12 | K N L W | skips |
| 4 | K F L H | skips | 13 | K F S H | skips |
| 5 | K N S H | reads | 14 | K N S W | reads |
| 6 | K F L W | skips | 15 | K N S H | reads |
| 7 | U F S W | skips | 16 | K F S W | skips |
| 8 | U N S W | reads | 17 | K N S H | reads |
| 9 | K F L H | skips | 18 | U N S W | reads |

Bentuk model Naive Bayes, ID3, dan 3-NN, lalu tentukan kelas e19 = (U, N, L, W). Bila distance sama, indeks terkecil didahulukan.

> [!example]- Jawaban
> **ID3**
>
> Entropy root 0,964. Gain Thread terbesar (0,475). Cabang follow up seluruhnya skips.
>
> Cabang new dipisah oleh Length: long memberi skips dan short memberi reads.
>
> Prediksi e19: skips.
>
> **Naive Bayes**
>
> Skor reads nol karena tidak ada artikel long yang dibaca.
>
> $$
> P(skips)\prod_i P(a_i\mid skips)=\tfrac{11}{18}\cdot\tfrac3{11}\cdot\tfrac3{11}\cdot\tfrac7{11}\cdot\tfrac6{11}\approx0{,}0158
> $$
>
> Prediksi e19: skips.
>
> **3-NN**
>
> Tiga data pertama yang berjarak 1 adalah e2 (reads), e3 (skips), dan e8 (reads).
>
> Prediksi e19: reads.

#### Entropy, gain, dan gain ratio dengan missing value

Ujian: UAS 2024/2025

Dataset berisi tujuh data (satu missing value pada Atr1). Hitung dengan prosedur kelas: (1) entropy, (2) $Gain(S,Atr1)$, (3) $GainRatio(S,Atr1)$.

| Atr1 | Atr2 | Atr3 | Class |
| --- | --- | --- | --- |
| A | 70 | 0 | Yes |
| A | 90 | 1 | No |
| B | 90 | 1 | Yes |
| B | 95 | 0 | Yes |
| C | 75 | 0 | Yes |
| C | 85 | 1 | No |
| ? | 88 | 1 | No |

> [!example]- Jawaban
> **(1)** Entropy.
>
> Rumus:
>
> $$
> H(S)=-\sum_i p_i\log_2 p_i
> $$
>
> Substitusi (seluruh tujuh data: 4 `Yes`, 3 `No`):
>
> $$
> H(S)=-\tfrac47\log_2\tfrac47-\tfrac37\log_2\tfrac37\approx 0{,}985
> $$
>
> **(2)** Information gain.
>
> Rumus: gain dihitung dari enam data yang Atr1-nya diketahui, lalu dikalikan $6/7$.
>
> $$
> Gain(S,A)=\frac{|S_{known}|}{|S|}\left[H(S_{known})-\sum_{v}\frac{|S_v|}{|S_{known}|}H(S_v)\right]
> $$
>
> Data diketahui: 4 `Yes`, 2 `No`. Cabang A (1 `Yes`, 1 `No`), B (2 `Yes`, 0 `No`), C (1 `Yes`, 1 `No`).
>
> Substitusi dan hasil:
>
> $$
> \begin{aligned}
> Gain(S,Atr1) &= \frac67\left[H(4,2)-\frac26H(1,1)-\frac26H(2,0)-\frac26H(1,1)\right] \\
>              &= \frac67\left[0{,}918-0{,}333-0-0{,}333\right] \\
>              &\approx 0{,}216
> \end{aligned}
> $$
>
> **(3)** Gain ratio.
>
> Rumus: split information menghitung missing value sebagai kelompok tersendiri.
>
> $$
> \begin{gathered}
> GainRatio(S,A)=\frac{Gain(S,A)}{SplitInfo(S,A)} \\[6pt]
> SplitInfo(S,A)=-\sum_v\frac{|S_v|}{|S|}\log_2\frac{|S_v|}{|S|}
> \end{gathered}
> $$
>
> Substitusi dan hasil (kelompok A, B, C, `?` berukuran 2, 2, 2, 1):
>
> $$
> \begin{aligned}
> SplitInfo &= H(2,2,2,1)\approx 1{,}950 \\
> GainRatio &\approx \frac{0{,}216}{1{,}950}\approx 0{,}111
> \end{aligned}
> $$

#### Pohon ID3 dari Stok dan Cuaca

Ujian: UAS 2024/2025

Buat pohon keputusan dengan ID3 (information gain) untuk dataset berikut, dengan kelas target Belanja.

| Instance | Stok | Cuaca | Belanja |
| --- | --- | --- | --- |
| 1 | Rendah | Cerah | Tidak |
| 2 | Rendah | Hujan | Ya |
| 3 | Tinggi | Cerah | Ya |
| 4 | Tinggi | Berawan | Tidak |
| 5 | Sedang | Hujan | Ya |

> [!example]- Jawaban
> **(a)** Entropy awal (3 `Ya`, 2 `Tidak`).
>
> $$
> H(S)=-\tfrac35\log_2\tfrac35-\tfrac25\log_2\tfrac25\approx 0{,}971
> $$
>
> **(b)** Gain tiap atribut.
>
> $$
> \begin{aligned}
> Gain(S,Stok) &= 0{,}971-\tfrac25(1)-\tfrac25(1)-\tfrac15(0)\approx 0{,}171 \\
> Gain(S,Cuaca) &= 0{,}971-\tfrac25(1)-\tfrac25(0)-\tfrac15(0)\approx 0{,}571
> \end{aligned}
> $$
>
> Cuaca memiliki gain terbesar, sehingga menjadi akar.
>
> **(c)** Cabang Cuaca.
>
> `Hujan` berisi instance 2, 5 (semua `Ya`), sehingga leaf `Ya`.
>
> `Berawan` berisi instance 4 (`Tidak`), sehingga leaf `Tidak`.
>
> `Cerah` berisi instance 1 (`Tidak`) dan 3 (`Ya`), sehingga dibagi lagi oleh Stok, satu-satunya atribut tersisa.
>
> **(d)** Cabang Stok di bawah Cerah.
>
> `Rendah` menuju `Tidak`, dan `Tinggi` menuju `Ya`.
>
> Nilai `Sedang` tidak muncul di subset ini, sehingga cabangnya berisi plurality value dari parent examples (satu `Ya`, satu `Tidak`; seri).
>
> Pembahasan Kuis 2 memilih `Yes` pada kasus seri serupa, sehingga cabang `Sedang` menuju `Ya`.
>
> Pohon akhir:
>
> $$
> \begin{aligned}
> &\text{Cuaca = Hujan}\Rightarrow\text{Ya} \\
> &\text{Cuaca = Berawan}\Rightarrow\text{Tidak} \\
> &\text{Cuaca = Cerah, Stok = Rendah}\Rightarrow\text{Tidak} \\
> &\text{Cuaca = Cerah, Stok = Tinggi}\Rightarrow\text{Ya} \\
> &\text{Cuaca = Cerah, Stok = Sedang}\Rightarrow\text{Ya (seri, konvensi)}
> \end{aligned}
> $$

#### Banyak gain untuk akar dan strategi missing value Angin

Ujian: UAS 2024/2025

Dataset $S$ berisi lima instance dengan atribut Stok (3 nilai), Cuaca (3 nilai), Suhu (continuous), Angin (3 nilai, satu missing value), dan kelas Belanja (dua kelas).

| Instance | Stok | Cuaca | Suhu | Angin | Belanja |
| --- | --- | --- | --- | --- | --- |
| 1 | Rendah | Cerah | 20 | V2 | Tidak |
| 2 | Rendah | Hujan | 19 | V3 | Ya |
| 3 | Tinggi | Cerah | 25 | V3 | Ya |
| 4 | Tinggi | Berawan | 21 | ? | Tidak |
| 5 | Sedang | Hujan | 26 | V1 | Ya |

(1) Tuliskan formula entropy $S$ dengan angka yang terlibat bila missing value tidak diisi. (2) Berapa banyak nilai information gain yang harus dihitung untuk memilih akar? Jelaskan nilai apa saja. (3) Jelaskan tiga strategi mengisi missing value pada Angin dan nilai yang diisikan tiap strategi, tanpa membuat nilai baru.

> [!example]- Jawaban
> **(1)** Kelas diketahui untuk semua instance (3 `Ya`, 2 `Tidak`):
>
> $$
> H(S)=-\tfrac35\log_2\tfrac35-\tfrac25\log_2\tfrac25
> $$
>
> **(2)** Lima nilai gain.
>
> Atribut discrete masing-masing memerlukan satu gain: $Gain(S,Stok)$, $Gain(S,Cuaca)$, dan $Gain(S,Angin)$ (dengan penanganan missing value), yaitu tiga nilai.
>
> Suhu (continuous) memerlukan satu gain per kandidat threshold.
>
> Setelah diurutkan: 19 `Ya`, 20 `Tidak`, 21 `Tidak`, 25 `Ya`, 26 `Ya`.
>
> Kelas berubah antara 19 dan 20 serta antara 21 dan 25, sehingga ada dua kandidat:
>
> $$
> t_1=\frac{19+20}{2}=19{,}5,\qquad t_2=\frac{21+25}{2}=23
> $$
>
> Jadi totalnya $3+2=5$ nilai gain.
>
> **(3)** Nilai Angin yang diketahui: V2 (instance 1), V3 (instance 2, 3), V1 (instance 5).
>
> Strategi pertama: isi dengan nilai paling umum di antara contoh lain pada node, yaitu V3.
>
> Strategi kedua: isi dengan nilai paling umum di antara contoh berkelas sama.
>
> Instance 4 berkelas `Tidak`, dan satu-satunya contoh `Tidak` lain (instance 1) bernilai V2, sehingga diisi V2.
>
> Strategi ketiga: berikan probabilitas pada setiap nilai yang mungkin dan sebarkan instance 4 ke setiap cabang dengan bobot tersebut.
>
> Bobotnya: V1 sebesar $1/4$, V2 sebesar $1/4$, dan V3 sebesar $2/4$.

#### Istilah pembelajaran serta proses Naive Bayes, ID3, dan kNN

Ujian: UAS 2015/2016; Materi lain: k-Nearest Neighbor, Bayesian Network dan Naive Bayes

**(a)** Apa itu knowledge acquisition bottleneck?

**(b)** Apa itu pembelajaran induktif?

**(c)** Apa proses utama pembelajaran Naive Bayes, ID3, dan kNN?

> [!example]- Jawaban
> **(a)**
>
> Hambatan memperoleh pengetahuan dari pakar: prosesnya lambat dan pakar sulit mengungkapkan pengetahuannya.
>
> **(b)**
>
> Mempelajari fungsi atau rule umum, yang mungkin keliru, dari pasangan input dan output tertentu.
>
> **(c)**
>
> Naive Bayes menghitung prior kelas dan conditional probability setiap nilai attribute.
>
> ID3 memilih attribute dengan information gain terbesar secara rekursif.
>
> kNN hanya menyimpan training data; perhitungan distance ditunda sampai prediksi.

#### Entropy, gain, dan pencabangan pada tiga attribute

Ujian: Kuis 2026/2027

*Materi ini tidak masuk ke dalam UAS IF3170 Inteligensia Artifisial 2026/2027.* *Namun, ID3 tetap menjadi prasyarat untuk memahami isu Decision Tree Learning.*

Dataset $D$ memiliki Atr1 (a1, a2, a3), Atr2 (b1, b2), Atr3 (c1, c2), dan kelas Y atau N. Bila banyaknya Y dan N sama, kelas mayoritas adalah N.

| Baris | Atr1 | Atr2 | Atr3 | Kelas |
| --- | --- | --- | --- | --- |
| 1 | a1 | b1 | c1 | Y |
| 2 | a2 | b2 | c2 | N |
| 3 | a1 | b2 | c1 | Y |
| 4 | a1 | b2 | c1 | Y |
| 5 | a2 | b1 | c2 | Y |
| 6 | a2 | b1 | c1 | Y |
| 7 | a2 | b1 | c1 | N |

**(a)** Hitung entropy $D$.

**(b)** Hitung gain Atr3.

**(c)** Bila Atr1 menjadi root, tentukan isi setiap cabang satu level di bawahnya.

**(d)** Pada subpohon Atr1 = a2 lalu Atr2 = b1 lalu Atr3, tentukan cabang di bawah Atr3.

> [!example]- Jawaban
> **(a)**
>
> $$
> H(D)=-\tfrac57\log_2\tfrac57-\tfrac27\log_2\tfrac27\approx0{,}8631
> $$
>
> **(b)**
>
> Cabang c1 berisi 4 Y dan 1 N, sedangkan cabang c2 berisi 1 Y dan 1 N.
>
> $$
> Gain(D,Atr3)=0{,}8631-\tfrac57(0{,}7219)-\tfrac27(1)\approx0{,}0617
> $$
>
> **(c)**
>
> | Cabang | Baris | Isi |
> | --- | --- | --- |
> | a1 | 1, 3, 4 | leaf Y |
> | a2 | 2, 5, 6, 7 | dicari simpul dalam |
> | a3 | tidak ada | leaf Y |
>
> Cabang a3 tetap harus digambar. Karena tidak memiliki contoh, leaf-nya berisi kelas mayoritas node induk, yaitu Y (5 dari 7).
>
> **(d)**
>
> Contoh yang sampai ke Atr3 adalah baris 5, 6, dan 7.
>
> Cabang c2 berisi baris 5, sehingga leaf Y.
>
> Cabang c1 berisi baris 6 (Y) dan 7 (N). Attribute sudah habis dan jumlah kelas seri, sehingga leaf N.

#### Entropy dengan missing value pada attribute D

Ujian: Kuis 2026/2027

Attribute A dan B bernilai continuous, sedangkan C dan D bernilai diskret.

| Instance | A | B | C | D | Kelas |
| --- | --- | --- | --- | --- | --- |
| 1 | 18 | 110 | Tidak | Negatif | Y |
| 2 | 20 | 115 | Tidak | Negatif | Y |
| 3 | 22 | 120 | Ya | Positif | N |
| 4 | 24 | 125 | Ya | ? | N |
| 5 | 27 | 130 | Tidak | Positif | N |
| 6 | 30 | 128 | Tidak | Negatif | Y |

Tuliskan formula entropy $S$ bila missing value tidak diisi.

> [!example]- Jawaban
> Missing value berada pada attribute D, sedangkan kelas keenam instance diketahui. Menurut definisi, entropy $S$ memakai seluruh instance.
>
> $$
> H(S)=-\tfrac36\log_2\tfrac36-\tfrac36\log_2\tfrac36=1
> $$
>
> Entropy atas lima instance yang nilai D-nya diketahui dipakai di dalam perhitungan gain attribute D, bukan sebagai entropy seluruh dataset.
>
> $$
> H(S_{known})=-\tfrac35\log_2\tfrac35-\tfrac25\log_2\tfrac25\approx0{,}971
> $$
>
> Penilaian pada kuis ini menerima nilai atas lima instance. Karena itu, tuliskan kedua rumus beserta himpunan yang dipakai bila soal serupa muncul.

#### Banyak information gain untuk root dengan dua attribute continuous

Ujian: Kuis 2026/2027

Attribute A dan B bernilai continuous, sedangkan C dan D bernilai diskret.

| Instance | A | B | C | D | Kelas |
| --- | --- | --- | --- | --- | --- |
| 1 | 18 | 110 | Tidak | Negatif | Y |
| 2 | 20 | 115 | Tidak | Negatif | Y |
| 3 | 22 | 120 | Ya | Positif | N |
| 4 | 24 | 125 | Ya | ? | N |
| 5 | 27 | 130 | Tidak | Positif | N |
| 6 | 30 | 128 | Tidak | Negatif | Y |

Berapa banyak information gain yang harus dihitung untuk memilih root? Sebutkan.

> [!example]- Jawaban
> Attribute continuous memerlukan satu gain untuk setiap kandidat threshold, yaitu titik tengah antara contoh bersebelahan yang kelasnya berbeda.
>
> | Attribute | Nilai terurut yang kelasnya berganti | Kandidat | Banyak gain |
> | --- | --- | --- | --- |
> | A | 20 ke 22, 27 ke 30 | 21; 28,5 | 2 |
> | B | 115 ke 120, 125 ke 128, 128 ke 130 | 117,5; 126,5; 129 | 3 |
> | C | diskret | - | 1 |
> | D | diskret, dengan missing value | - | 1 |
>
> Jumlahnya 7 information gain.
>
> Attribute B harus diurutkan lebih dahulu, karena nilai 128 (instance 6) berada sebelum 130 (instance 5).

#### Tiga strategi mengisi missing value D

Ujian: Kuis 2026/2027

Attribute A dan B bernilai continuous, sedangkan C dan D bernilai diskret.

| Instance | A | B | C | D | Kelas |
| --- | --- | --- | --- | --- | --- |
| 1 | 18 | 110 | Tidak | Negatif | Y |
| 2 | 20 | 115 | Tidak | Negatif | Y |
| 3 | 22 | 120 | Ya | Positif | N |
| 4 | 24 | 125 | Ya | ? | N |
| 5 | 27 | 130 | Tidak | Positif | N |
| 6 | 30 | 128 | Tidak | Negatif | Y |

Jelaskan tiga strategi mengisi nilai D pada instance 4 dan nilai yang diisikan.

> [!example]- Jawaban
> | Strategi | Perhitungan | Isian |
> | --- | --- | --- |
> | Nilai paling umum di antara contoh lain | Negatif 3, Positif 2 | Negatif |
> | Nilai paling umum di antara contoh sekelas (N) | instance 3 dan 5 keduanya Positif | Positif |
> | Probabilitas setiap nilai (C4.5) | Negatif 3/5, Positif 2/5 | disebar dengan bobot 0,6 dan 0,4 |
>
> Strategi ketiga tidak membuat nilai baru, karena instance dipecah ke dua nilai yang sudah ada.

#### Pohon information gain dari Stok Barang, Cuaca, dan Bekerja

Ujian: Kuis 2025/2026

Nilai soal: 15.

Buat model Decision Tree Learning dengan kriteria information gain untuk kelas target Belanja. Tanpa langkah penjelasan dan rumus, jawaban tidak dinilai.

| No | Stok Barang | Cuaca | Bekerja | Belanja |
| --- | --- | --- | --- | --- |
| D1 | Rendah | Cerah | Ya | Ya |
| D2 | Tinggi | Cerah | Ya | Tidak |
| D3 | Sedang | Berawan | Ya | Tidak |
| D4 | Rendah | Hujan | Ya | Tidak |
| D5 | Rendah | Berawan | Tidak | Ya |
| D6 | Tinggi | Cerah | Tidak | Tidak |
| D7 | Tinggi | Hujan | Tidak | Tidak |
| D8 | Sedang | Berawan | Ya | Tidak |
| D9 | Rendah | Hujan | Ya | Tidak |
| D10 | Rendah | Hujan | Tidak | Ya |
| D11 | Sedang | Cerah | Tidak | Ya |
| D12 | Tinggi | Cerah | Ya | Tidak |

> [!example]- Jawaban
> **(a)** Entropy seluruh data.
>
> Rumus:
>
> $$
> H(S)=-\sum_i p_i\log_2 p_i
> $$
>
> Data berisi 4 Ya dan 8 Tidak.
>
> $$
> H(S)=-\tfrac{4}{12}\log_2\tfrac{4}{12}-\tfrac{8}{12}\log_2\tfrac{8}{12}=0{,}528+0{,}390=0{,}918
> $$
>
> **(b)** Gain setiap attribute di root.
>
> Rumus:
>
> $$
> Gain(S,A)=H(S)-\sum_{v}\frac{|S_v|}{|S|}H(S_v)
> $$
>
> Stok Barang: Rendah (3 Ya, 2 Tidak), Sedang (1 Ya, 2 Tidak), Tinggi (0 Ya, 4 Tidak).
>
> $$
> \begin{aligned}
> H(Rendah) &= H(3,2)=0{,}971 \\
> H(Sedang) &= H(1,2)=0{,}918,\quad H(Tinggi)=0 \\
> Gain(S,Stok) &= 0{,}918-\tfrac{5}{12}(0{,}971)-\tfrac{3}{12}(0{,}918)-\tfrac{4}{12}(0) \\
> &= 0{,}284
> \end{aligned}
> $$
>
> Cuaca: Cerah (2 Ya, 3 Tidak), Berawan (1 Ya, 2 Tidak), Hujan (1 Ya, 3 Tidak).
>
> $$
> \begin{aligned}
> H(Cerah) &= 0{,}971,\quad H(Berawan)=0{,}918 \\
> H(Hujan) &= H(1,3)=0{,}811 \\
> Gain(S,Cuaca) &= 0{,}918-\tfrac{5}{12}(0{,}971)-\tfrac{3}{12}(0{,}918)-\tfrac{4}{12}(0{,}811) \\
> &= 0{,}014
> \end{aligned}
> $$
>
> Bekerja: Ya (1 Ya, 6 Tidak), Tidak (3 Ya, 2 Tidak).
>
> $$
> \begin{aligned}
> H(Ya) &= H(1,6)=0{,}592 \\
> H(Tidak) &= H(3,2)=0{,}971 \\
> Gain(S,Bekerja) &= 0{,}918-\tfrac{7}{12}(0{,}592)-\tfrac{5}{12}(0{,}971) \\
> &= 0{,}169
> \end{aligned}
> $$
>
> Stok Barang memiliki gain terbesar (0,284), sehingga menjadi root.
>
> **(c)** Cabang Stok = Tinggi.
>
> D2, D6, D7, dan D12 semuanya Tidak, sehingga cabang ini menjadi leaf Tidak.
>
> **(d)** Cabang Stok = Rendah (D1, D4, D5, D9, D10; 3 Ya, 2 Tidak; $H=0{,}971$).
>
> Cuaca: Cerah (D1 Ya), Berawan (D5 Ya), Hujan (D4 Tidak, D9 Tidak, D10 Ya).
>
> $$
> Gain(S_{Rendah},Cuaca)=0{,}971-\tfrac15(0)-\tfrac15(0)-\tfrac35(0{,}918)=0{,}420
> $$
>
> Bekerja: Ya (D1 Ya, D4 Tidak, D9 Tidak), Tidak (D5 Ya, D10 Ya).
>
> $$
> Gain(S_{Rendah},Bekerja)=0{,}971-\tfrac35(0{,}918)-\tfrac25(0)=0{,}420
> $$
>
> Gain sama. Dengan aturan tie urutan attribute pada tabel, Cuaca dipilih. Cerah dan Berawan menjadi leaf Ya.
>
> Subset Hujan (D4 Tidak, D9 Tidak, D10 Ya) hanya menyisakan Bekerja: Ya berisi D4 dan D9 (Tidak), Tidak berisi D10 (Ya).
>
> Gain-nya 0,918, sehingga Bekerja dipilih dan kedua cabangnya murni.
>
> **(e)** Cabang Stok = Sedang (D3, D8, D11; 1 Ya, 2 Tidak; $H=0{,}918$).
>
> Cuaca: Berawan (D3, D8 Tidak), Cerah (D11 Ya). Bekerja: Ya (D3, D8 Tidak), Tidak (D11 Ya). Keduanya memisahkan sempurna, sehingga gain keduanya 0,918.
>
> Dengan aturan tie yang sama, Cuaca dipilih: Berawan menjadi leaf Tidak, Cerah menjadi leaf Ya.
>
> Cabang Hujan tidak memiliki contoh, sehingga menjadi leaf kelas mayoritas node induk, yaitu Tidak.
>
> **(f)** Pohon akhir.
>
> - Stok = Tinggi: Tidak.
> - Stok = Rendah: Cuaca = Cerah: Ya; Cuaca = Berawan: Ya; Cuaca = Hujan: (Bekerja = Ya: Tidak; Bekerja = Tidak: Ya).
> - Stok = Sedang: Cuaca = Berawan: Tidak; Cuaca = Cerah: Ya; Cuaca = Hujan: Tidak (tanpa contoh).
>
> Bila tie dipecahkan dengan memilih Bekerja, pohonnya berbeda tetapi sama-sama benar; tuliskan aturan tie yang dipakai.

#### Entropy dataset sembilan instance

Ujian: Kuis 2025/2026

Nilai soal: 3.

Dataset S:

| Instance | A | B | C | D | Kelas |
| --- | --- | --- | --- | --- | --- |
| 1 | a3 | 17 | c2 | d9 | N |
| 2 | a3 | 19 | c3 | d7 | Y |
| 3 | a3 | 25 | c1 | d1 | Y |
| 4 | a3 | 21 | ? | d4 | N |
| 5 | a3 | 26 | c1 | d5 | Y |
| 6 | a3 | 18 | c2 | d3 | N |
| 7 | a3 | 23 | c3 | d8 | Y |
| 8 | a3 | 21 | c2 | d2 | N |
| 9 | a3 | 21 | c3 | d6 | N |

Keterangan: `?` adalah missing value. A memiliki 3 kemungkinan nilai (a1, a2, a3), B bernilai continuous, C memiliki 3 kemungkinan nilai (c1, c2, c3), D memiliki 9 kemungkinan nilai (d1 sampai d9), dan ada dua kelas (Y, N).

Tentukan formula entropy dataset S dengan missing value tetap tidak diisi. Tuliskan formula dengan angka yang terlibat.

> [!example]- Jawaban
> Missing value berada pada attribute C, bukan pada kelas. Kelas kesembilan instance diketahui, sehingga entropy S dihitung dari 9 instance: 4 Y dan 5 N.
>
> Rumus dan substitusi:
>
> $$
> \begin{aligned}
> H(S) &= -\tfrac49\log_2\tfrac49-\tfrac59\log_2\tfrac59 \\
> &= 0{,}520+0{,}471=0{,}991
> \end{aligned}
> $$
>
> Entropy 8 instance yang nilai C-nya diketahui (4 Y, 4 N), yaitu 1, baru dipakai saat menghitung gain C.

#### Banyak gain untuk akar dengan attribute konstan dan unik

Ujian: Kuis 2025/2026

Nilai soal: 3.

Dataset S:

| Instance | A | B | C | D | Kelas |
| --- | --- | --- | --- | --- | --- |
| 1 | a3 | 17 | c2 | d9 | N |
| 2 | a3 | 19 | c3 | d7 | Y |
| 3 | a3 | 25 | c1 | d1 | Y |
| 4 | a3 | 21 | ? | d4 | N |
| 5 | a3 | 26 | c1 | d5 | Y |
| 6 | a3 | 18 | c2 | d3 | N |
| 7 | a3 | 23 | c3 | d8 | Y |
| 8 | a3 | 21 | c2 | d2 | N |
| 9 | a3 | 21 | c3 | d6 | N |

Keterangan: `?` adalah missing value. A memiliki 3 kemungkinan nilai (a1, a2, a3), B bernilai continuous, C memiliki 3 kemungkinan nilai (c1, c2, c3), D memiliki 9 kemungkinan nilai (d1 sampai d9), dan ada dua kelas (Y, N).

Untuk mencari attribute akar, berapa banyak nilai gain yang harus dihitung? Jelaskan gain attribute mana yang tidak perlu dihitung.

> [!example]- Jawaban
> **(a)** Attribute yang tidak perlu dihitung.
>
> A bernilai a3 pada semua instance, sehingga pembagian oleh A hanya menghasilkan satu cabang yang sama dengan S. Gain A pasti 0.
>
> D bernilai unik pada setiap instance, sehingga setiap cabang murni dan gain D pasti sama dengan $H(S)=0{,}991$.
>
> D berperilaku seperti ID dan tidak berguna untuk memprediksi data baru.
>
> **(b)** Attribute yang perlu dihitung.
>
> Untuk B (continuous), urutkan nilainya: 17 N, 18 N, 19 Y, 21 N, 21 N, 21 N, 23 Y, 25 Y, 26 Y.
>
> Kelas berubah di antara 18 dan 19, 19 dan 21, serta 21 dan 23. Kandidat threshold-nya 18,5; 20; dan 22, sehingga ada 3 gain untuk B.
>
> C memerlukan 1 gain (dengan penanganan missing value).
>
> Jadi ada $3+1=4$ nilai gain yang harus dihitung.

#### Gain ratio C dengan missing value kosong

Ujian: Kuis 2025/2026

Nilai soal: 6.

Dataset S:

| Instance | A | B | C | D | Kelas |
| --- | --- | --- | --- | --- | --- |
| 1 | a3 | 17 | c2 | d9 | N |
| 2 | a3 | 19 | c3 | d7 | Y |
| 3 | a3 | 25 | c1 | d1 | Y |
| 4 | a3 | 21 | ? | d4 | N |
| 5 | a3 | 26 | c1 | d5 | Y |
| 6 | a3 | 18 | c2 | d3 | N |
| 7 | a3 | 23 | c3 | d8 | Y |
| 8 | a3 | 21 | c2 | d2 | N |
| 9 | a3 | 21 | c3 | d6 | N |

Keterangan: `?` adalah missing value. A memiliki 3 kemungkinan nilai (a1, a2, a3), B bernilai continuous, C memiliki 3 kemungkinan nilai (c1, c2, c3), D memiliki 9 kemungkinan nilai (d1 sampai d9), dan ada dua kelas (Y, N).

Bila missing value pada C tetap kosong, tentukan gain ratio C dengan semua formula dan angka yang terlibat.

> [!example]- Jawaban
> **(a)** Gain dari instance yang nilai C-nya diketahui.
>
> Delapan instance diketahui: c1 = {3, 5} (2 Y, 0 N), c2 = {1, 6, 8} (0 Y, 3 N), c3 = {2, 7, 9} (2 Y, 1 N).
>
> $$
> \begin{aligned}
> H(S_{known}) &= H(4,4)=1 \\
> H(c1) &= 0,\quad H(c2)=0,\quad H(c3)=H(2,1)=0{,}918 \\
> Gain_{known} &= 1-\tfrac28(0)-\tfrac38(0)-\tfrac38(0{,}918)=0{,}656
> \end{aligned}
> $$
>
> **(b)** Koreksi missing value (C4.5).
>
> Gain dikalikan proporsi instance yang nilainya diketahui.
>
> $$
> Gain(S,C)=\tfrac89(0{,}656)=0{,}583
> $$
>
> **(c)** SplitInformation.
>
> Pada C4.5, instance yang nilainya hilang diperlakukan sebagai satu kelompok tambahan, sehingga proporsinya 2/9, 3/9, 3/9, dan 1/9.
>
> $$
> \begin{aligned}
> SplitInfo(S,C) &= -\tfrac29\log_2\tfrac29-\tfrac39\log_2\tfrac39-\tfrac39\log_2\tfrac39-\tfrac19\log_2\tfrac19 \\
> &= 0{,}482+0{,}528+0{,}528+0{,}352=1{,}891
> \end{aligned}
> $$
>
> **(d)** Gain ratio.
>
> $$
> GainRatio(S,C)=\frac{0{,}583}{1{,}891}=0{,}308
> $$
>
> Bila SplitInfo hanya dihitung dari 8 instance yang diketahui (2/8, 3/8, 3/8), nilainya 1,561 dan gain ratio menjadi 0,373. Tuliskan konvensi yang dipakai.

#### SplitInformation A setelah missing value C diisi

Ujian: Kuis 2025/2026

Nilai soal: 6.

Dataset S:

| Instance | A | B | C | D | Kelas |
| --- | --- | --- | --- | --- | --- |
| 1 | a3 | 17 | c2 | d9 | N |
| 2 | a3 | 19 | c3 | d7 | Y |
| 3 | a3 | 25 | c1 | d1 | Y |
| 4 | a3 | 21 | ? | d4 | N |
| 5 | a3 | 26 | c1 | d5 | Y |
| 6 | a3 | 18 | c2 | d3 | N |
| 7 | a3 | 23 | c3 | d8 | Y |
| 8 | a3 | 21 | c2 | d2 | N |
| 9 | a3 | 21 | c3 | d6 | N |

Keterangan: `?` adalah missing value. A memiliki 3 kemungkinan nilai (a1, a2, a3), B bernilai continuous, C memiliki 3 kemungkinan nilai (c1, c2, c3), D memiliki 9 kemungkinan nilai (d1 sampai d9), dan ada dua kelas (Y, N).

Bila missing value di C diisi c1, bagaimana nilai SplitInformation attribute A dan dampaknya pada gain ratio A? Jelaskan tanpa menghitung gain ratio A.

> [!example]- Jawaban
> SplitInformation A hanya bergantung pada pembagian instance menurut nilai A. Mengisi nilai C tidak mengubah nilai A satu pun.
>
> Semua instance bernilai a3, sehingga hanya ada satu cabang dengan proporsi 9/9.
>
> $$
> SplitInfo(S,A)=-\tfrac99\log_2\tfrac99=0
> $$
>
> Gain A juga 0, sehingga gain ratio A berbentuk 0/0 dan tidak terdefinisi, baik sebelum maupun sesudah C diisi.
>
> Karena itu A tidak dapat dipilih. Ini sesuai catatan slide bahwa gain ratio bermasalah bila SplitInfo nol atau sangat kecil.

#### Pencabangan C sebagai root menurut C4.5

Ujian: Kuis 2025/2026

Nilai soal: 6.

Dataset S:

| Instance | A | B | C | D | Kelas |
| --- | --- | --- | --- | --- | --- |
| 1 | a3 | 17 | c2 | d9 | N |
| 2 | a3 | 19 | c3 | d7 | Y |
| 3 | a3 | 25 | c1 | d1 | Y |
| 4 | a3 | 21 | ? | d4 | N |
| 5 | a3 | 26 | c1 | d5 | Y |
| 6 | a3 | 18 | c2 | d3 | N |
| 7 | a3 | 23 | c3 | d8 | Y |
| 8 | a3 | 21 | c2 | d2 | N |
| 9 | a3 | 21 | c3 | d6 | N |

Keterangan: `?` adalah missing value. A memiliki 3 kemungkinan nilai (a1, a2, a3), B bernilai continuous, C memiliki 3 kemungkinan nilai (c1, c2, c3), D memiliki 9 kemungkinan nilai (d1 sampai d9), dan ada dua kelas (Y, N).

Bila C menjadi simpul akar dengan missing value tetap kosong, gambarkan pencabangan di bawah C beserta data dan bobot setiap instance menurut C4.5.

> [!example]- Jawaban
> **(a)** Bobot penyebaran instance 4.
>
> Dari 8 instance yang diketahui, 2 bernilai c1, 3 bernilai c2, dan 3 bernilai c3. Instance 4 (kelas N) dikirim ke setiap cabang dengan bobot tersebut.
>
> $$
> p_{c1}=\tfrac28=0{,}25,\qquad p_{c2}=\tfrac38=0{,}375,\qquad p_{c3}=\tfrac38=0{,}375
> $$
>
> **(b)** Isi setiap cabang.
>
> | Cabang | Instance (bobot) | Jumlah Y | Jumlah N |
> | --- | --- | --- | --- |
> | C = c1 | 3 (1), 5 (1), 4 (0,25) | 2 | 0,25 |
> | C = c2 | 1 (1), 6 (1), 8 (1), 4 (0,375) | 0 | 3,375 |
> | C = c3 | 2 (1), 7 (1), 9 (1), 4 (0,375) | 2 | 1,375 |
>
> Jumlah bobot ketiga cabang adalah $2{,}25+3{,}375+3{,}375=9$, sama dengan banyak instance.

#### Pemilihan attribute dengan skor berbiaya

Ujian: Kuis 2025/2026

Nilai soal: 3.

Dataset S:

| Instance | A | B | C | D | Kelas |
| --- | --- | --- | --- | --- | --- |
| 1 | a3 | 17 | c2 | d9 | N |
| 2 | a3 | 19 | c3 | d7 | Y |
| 3 | a3 | 25 | c1 | d1 | Y |
| 4 | a3 | 21 | ? | d4 | N |
| 5 | a3 | 26 | c1 | d5 | Y |
| 6 | a3 | 18 | c2 | d3 | N |
| 7 | a3 | 23 | c3 | d8 | Y |
| 8 | a3 | 21 | c2 | d2 | N |
| 9 | a3 | 21 | c3 | d6 | N |

Keterangan: `?` adalah missing value. A memiliki 3 kemungkinan nilai (a1, a2, a3), B bernilai continuous, C memiliki 3 kemungkinan nilai (c1, c2, c3), D memiliki 9 kemungkinan nilai (d1 sampai d9), dan ada dua kelas (Y, N).

Bila pemilihan attribute memakai $Gain^2(S,A)/Cost(A)$ dan cost B jauh lebih besar daripada attribute lain, apakah B tidak akan pernah terpilih sebagai simpul? Jelaskan singkat.

> [!example]- Jawaban
> Tidak benar bahwa B tidak akan pernah terpilih.
>
> Cost yang besar memperkecil skor B, tetapi skor attribute lain juga bergantung pada gain-nya.
>
> Bila gain B cukup besar, atau gain attribute lain sangat kecil atau nol, skor B tetap dapat menjadi yang terbesar.
>
> Hal ini terutama dapat terjadi di simpul yang lebih dalam, ketika attribute murah sudah terpakai atau tidak lagi memisahkan kelas.
>
> Cost hanya membuat B dipakai bila benar-benar diperlukan.

#### Rule post-pruning dengan menghapus A1

Ujian: Kuis 2025/2026

Nilai soal: 3.

Pohon dari sebuah dataset (100 instance: 55 Y, 45 N): A1 = a1_1 menuju Y, A1 = a1_2 menuju N, dan A1 = a1_3 menuju node A2, dengan A2 = a2_1 menuju N dan A2 = a2_2 menuju Y. Pada post-pruning, apa hasil pruning dengan menghapus A1 sebagai precondition, tanpa mengubah ke decision rule lain? Jelaskan tanpa mempertimbangkan kinerja.

> [!example]- Jawaban
> **(a)** Rule set dari pohon.
>
> 1. IF A1 = a1_1 THEN Y
> 2. IF A1 = a1_2 THEN N
> 3. IF A1 = a1_3 AND A2 = a2_1 THEN N
> 4. IF A1 = a1_3 AND A2 = a2_2 THEN Y
>
> **(b)** Hasil setelah precondition A1 dihapus.
>
> 1. IF (tanpa syarat) THEN Y
> 2. IF (tanpa syarat) THEN N
> 3. IF A2 = a2_1 THEN N
> 4. IF A2 = a2_2 THEN Y
>
> **(c)** Penjelasan.
>
> Rule 1 dan 2 kehilangan satu-satunya precondition, sehingga berlaku untuk semua instance dan saling bertentangan.
>
> Rule 3 dan 4 kini hanya bergantung pada A2 dan berlaku juga untuk instance yang semula tidak melewati node A2.
>
> Karena rule post-pruning memangkas setiap rule secara terpisah, hasil ini menunjukkan mengapa precondition hanya dihapus bila estimasi akurasi rule itu naik.
>
> Rule tanpa syarat hanya cocok sebagai default rule; kelas mayoritas pada dataset ini adalah Y (55 dari 100).

#### Melengkapi pseudocode Decision Tree Learning

Ujian: Kuis 2024/2025

Lengkapi pseudocode `DecisionTreeLearning(examples, attributes, parent_examples)` berikut.

```text
If examples is empty then return (35)
else if (36) then return the classification
else if attributes is empty then return (37)
else
  A <- argmax_a IMPORTANCE(a, (38))
  tree <- a new decision tree with root test A
  for each value v_k of A do
    exs <- {e : e in examples and e.A = (39)}
    Subtree <- DecisionTreeLearning(exs, attributes - A, examples)
    add a branch to tree with label (A = (40)) and subtree Subtree
  return tree
```

> [!example]- Jawaban
> **(35)** `plurality_value(parent_examples)`.
>
> **(36)** All examples have the same classification.
>
> **(37)** `plurality_value(examples)`.
>
> **(38)** `examples`.
>
> **(39)** $v_k$.
>
> **(40)** $v_k$.
>
> Alasan: subset kosong tidak punya kelas sendiri, sehingga memakai parent.
>
> Bila atribut habis, contoh yang tersisa dipakai langsung.
>
> Gain dihitung dari contoh pada simpul saat ini.

#### Naive Bayes, 3-NN, dan DTL pada lima data

Ujian: Kuis 2024/2025; Materi lain: k-Nearest Neighbor, Bayesian Network dan Naive Bayes

Diberikan dataset berikut. (a) Buat model Naive Bayes. (b) Buat model 3-Nearest Neighbors dengan jarak berupa jumlah nilai atribut yang berbeda. (c) Buat model Decision Tree Learning dengan information gain (algoritma Russell dan Norvig). (d) Prediksi data $\text{Atr1}=\text{Mid}$ dan $\text{Atr2}=\text{Low}$ dengan ketiga model; jelaskan proses inferensi sebelum hasilnya.

| Data | Atr1 | Atr2 | Kelas |
| --- | --- | --- | --- |
| D1 | Low | Low | No |
| D2 | Low | High | Yes |
| D3 | High | Low | Yes |
| D4 | High | Mid | No |
| D5 | Mid | High | Yes |

> [!example]- Jawaban
> **(a)** Model Naive Bayes.
>
> Rumus: model terdiri dari peluang tiap kelas dan peluang tiap nilai atribut terhadap kelas.
>
> $$
> P(c)=\frac{n_c}{n},\qquad P(a=v\mid c)=\frac{n_{v,c}}{n_c}
> $$
>
> Substitusi: kelas `Yes` ada 3 data (D2, D3, D5), kelas `No` ada 2 data (D1, D4).
>
> $$
> P(Yes)=\frac35,\qquad P(No)=\frac25
> $$
>
> Hasil peluang atribut terhadap kelas:
>
> | Nilai | $P(Atr1\mid Yes)$ | $P(Atr1\mid No)$ | $P(Atr2\mid Yes)$ | $P(Atr2\mid No)$ |
> | --- | --- | --- | --- | --- |
> | Low | 1/3 | 1/2 | 1/3 | 1/2 |
> | Mid | 1/3 | 0 | 0 | 1/2 |
> | High | 1/3 | 1/2 | 2/3 | 0 |
>
> **(b)** Model 3-Nearest Neighbors.
>
> kNN tidak menghasilkan model atau hipotesis. Algoritma hanya menyimpan data latih (lazy learner), dan jarak baru dihitung saat ada data yang diprediksi.
>
> **(c)** Model Decision Tree Learning.
>
> Entropy awal (2 `No`, 3 `Yes`):
>
> $$
> H(S)=-0{,}4\log_2 0{,}4-0{,}6\log_2 0{,}6\approx 0{,}971
> $$
>
> Entropy tiap subset: Atr1=Low (1 `Yes`, 1 `No`) bernilai 1, Atr1=High bernilai 1, Atr1=Mid (murni) bernilai 0.
>
> Atr2=Low (1 `Yes`, 1 `No`) bernilai 1, Atr2=High (murni) bernilai 0, Atr2=Mid (murni) bernilai 0.
>
> $$
> \begin{aligned}
> Gain(S,Atr1) &= 0{,}971-0{,}4(1)-0{,}4(1)-0{,}2(0)\approx 0{,}171 \\
> Gain(S,Atr2) &= 0{,}971-0{,}4(1)-0{,}4(0)-0{,}2(0)\approx 0{,}571
> \end{aligned}
> $$
>
> Atr2 dipilih sebagai akar.
>
> Cabang `High` murni (`Yes`) dan cabang `Mid` murni (`No`), sehingga keduanya menjadi leaf.
>
> Cabang `Low` (D1 `No`, D3 `Yes`) masih bercampur, sehingga dibagi oleh Atr1:
>
> $$
> \begin{aligned}
> &\text{Atr2 = Low, Atr1 = Low}\Rightarrow\text{No} \\
> &\text{Atr2 = Low, Atr1 = High}\Rightarrow\text{Yes} \\
> &\text{Atr2 = Low, Atr1 = Mid}\Rightarrow\text{Yes (plurality parent)} \\
> &\text{Atr2 = High}\Rightarrow\text{Yes} \\
> &\text{Atr2 = Mid}\Rightarrow\text{No}
> \end{aligned}
> $$
>
> Cabang Atr1=Mid di bawah Atr2=Low kosong, sehingga leaf-nya berisi plurality value dari parent examples (satu `Yes`, satu `No`; seri).
>
> Slide memilih `Yes` dan menyatakan bahwa hasil DT bergantung pada penjelasan seri tersebut.
>
> **(d)** Inferensi untuk $\text{Atr1}=\text{Mid}$ dan $\text{Atr2}=\text{Low}$.
>
> Proses: model hasil training tidak diubah saat inferensi.
>
> Naive Bayes mengalikan peluang kelas dengan peluang tiap atribut dan memilih kelas bernilai terbesar.
>
> kNN menghitung jarak ke semua data lalu voting $k=3$ tetangga.
>
> Decision tree menelusuri path dari akar sesuai nilai atribut.
>
> Naive Bayes:
>
> $$
> \begin{aligned}
> P(Yes\mid Mid,Low) &\propto \tfrac35\cdot\tfrac13\cdot\tfrac13=\tfrac1{15} \\
> P(No\mid Mid,Low) &\propto \tfrac25\cdot 0\cdot\tfrac12=0
> \end{aligned}
> $$
>
> Prediksi Naive Bayes adalah `Yes` (nilai terbesar).
>
> 3-NN: jarak adalah jumlah atribut yang berbeda dari $\langle Mid,Low\rangle$.
>
> | Data | Atr1 | Atr2 | Kelas | Jarak |
> | --- | --- | --- | --- | --- |
> | D1 | Low | Low | No | 1 |
> | D2 | Low | High | Yes | 2 |
> | D3 | High | Low | Yes | 1 |
> | D4 | High | Mid | No | 2 |
> | D5 | Mid | High | Yes | 1 |
>
> Tiga tetangga terdekat adalah D1, D3, D5 dengan suara 2 `Yes` dan 1 `No`, sehingga prediksi 3-NN adalah `Yes`.
>
> Decision tree: path `Atr2 = Low` lalu `Atr1 = Mid` berujung leaf `Yes` (hasil plurality value), sehingga prediksinya `Yes`.

#### ID3 dan tie-break dengan attribute bernilai unik

Ujian: Latihan

Bentuklah satu pohon keputusan terbaik dengan ID3 untuk dataset berikut. Jika nilai Gain sama, jelaskan cara menentukan atribut terbaik dan alasannya. Atribut `Atr1` bersifat auto-generated dengan nilai unik pada setiap baris. Tanpa penjelasan dan rumus, jawaban tidak dinilai.

| Atr1 | Atr2 | Atr3 | Kelas |
| --- | --- | --- | --- |
| a | h | k | c1 |
| b | h | k | c1 |
| c | h | k | c1 |
| d | h | m | c2 |
| e | h | m | c2 |
| f | h | m | c2 |

> [!example]- Jawaban
> **(a)** Entropy awal.
>
> Rumus:
>
> $$
> H(S)=-\sum_i p_i\log_2 p_i
> $$
>
> Substitusi dan hasil (3 contoh `c1`, 3 contoh `c2`):
>
> $$
> \begin{aligned}
> H(S) &= -\tfrac36\log_2\tfrac36-\tfrac36\log_2\tfrac36 \\
>      &= 1
> \end{aligned}
> $$
>
> **(b)** Information gain tiap atribut.
>
> Rumus:
>
> $$
> Gain(S,A)=H(S)-\sum_{v\in A}\frac{|S_v|}{|S|}H(S_v)
> $$
>
> Atr1 memiliki enam nilai, masing-masing berisi satu contoh sehingga setiap subset murni ($H=0$):
>
> $$
> Gain(S,Atr1)=1-6\cdot\tfrac16\cdot 0=1
> $$
>
> Atr2 hanya memiliki nilai `h`, sehingga subset-nya sama dengan $S$:
>
> $$
> Gain(S,Atr2)=1-\tfrac66\cdot 1=0
> $$
>
> Atr3: nilai `k` berisi tiga `c1` (murni), nilai `m` berisi tiga `c2` (murni):
>
> $$
> Gain(S,Atr3)=1-\tfrac36\cdot 0-\tfrac36\cdot 0=1
> $$
>
> **(c)** Gain Atr1 dan Atr3 sama (1), sehingga perlu tie-break.
>
> Atr1 adalah ID unik.
>
> Atribut ini murni karena menghafal setiap baris dan tidak menggeneralisasi: data baru memiliki nilai Atr1 yang belum pernah muncul.
>
> Hasilnya pohon dengan enam leaf yang overfit.
>
> Ukuran yang menghukum atribut dengan banyak nilai adalah gain ratio:
>
> $$
> \begin{gathered}
> GainRatio(S,A)=\frac{Gain(S,A)}{SplitInfo(S,A)} \\[6pt]
> SplitInfo(S,A)=-\sum_{v}\frac{|S_v|}{|S|}\log_2\frac{|S_v|}{|S|}
> \end{gathered}
> $$
>
> Substitusi dan hasil:
>
> $$
> \begin{aligned}
> SplitInfo(S,Atr1) &= \log_2 6 \approx 2{,}585 \\
> GainRatio(S,Atr1) &\approx \frac{1}{2{,}585} \approx 0{,}387 \\
> SplitInfo(S,Atr3) &= 1 \\
> GainRatio(S,Atr3) &= \frac{1}{1} = 1
> \end{aligned}
> $$
>
> Gain ratio Atr3 lebih besar, sehingga Atr3 dipilih.
>
> Alasan tambahan: Atr3 menghasilkan pohon lebih kecil (dua leaf), sesuai preferensi pohon yang lebih pendek.
>
> **(d)** Pohon akhir.
>
> Branch `k` berisi hanya `c1` dan branch `m` berisi hanya `c2`, sehingga keduanya langsung menjadi leaf dan tidak ada split lanjutan.
>
> $$
> \begin{aligned}
> &\text{Atr3 = k} \Rightarrow \text{c1} \\
> &\text{Atr3 = m} \Rightarrow \text{c2}
> \end{aligned}
> $$

#### Pohon aktivitas dari Deadline, Hangout, dan Malas

Ujian: Latihan

Bangun decision tree dengan ID3 dari 10 contoh berikut.

| No | Deadline? | Ada Hangout? | Malas? | Aktivitas |
| --- | --- | --- | --- | --- |
| 1 | Urgent | Ya | Ya | Kumpul-kumpul |
| 2 | Urgent | Tidak | Ya | Belajar |
| 3 | Dekat | Ya | Ya | Kumpul-kumpul |
| 4 | Tidak ada | Ya | Tidak | Kumpul-kumpul |
| 5 | Tidak ada | Tidak | Ya | Jalan-jalan ke mall |
| 6 | Tidak ada | Ya | Tidak | Kumpul-kumpul |
| 7 | Dekat | Tidak | Tidak | Belajar |
| 8 | Dekat | Tidak | Ya | Nonton TV |
| 9 | Dekat | Ya | Ya | Kumpul-kumpul |
| 10 | Urgent | Tidak | Tidak | Belajar |

> [!example]- Jawaban
> **(a)** Entropy awal.
>
> Empat kelas: Kumpul-kumpul 5, Belajar 3, Jalan-jalan 1, Nonton TV 1.
>
> $$
> H(S)=-\tfrac5{10}\log_2\tfrac5{10}-\tfrac3{10}\log_2\tfrac3{10}-2\cdot\tfrac1{10}\log_2\tfrac1{10}\approx 1{,}685
> $$
>
> **(b)** Gain pada root.
>
> $$
> \begin{aligned}
> Gain(S,Deadline) &\approx 0{,}534 \\
> Gain(S,Hangout) &= 1{,}000 \\
> Gain(S,Malas) &\approx 0{,}210
> \end{aligned}
> $$
>
> Ada Hangout memiliki gain terbesar, sehingga menjadi root.
>
> **(c)** Cabang `Ya` berisi lima contoh yang semuanya Kumpul-kumpul, sehingga menjadi leaf.
>
> Cabang `Tidak` berisi contoh 2, 5, 7, 8, 10. Pada subset ini:
>
> $$
> \begin{aligned}
> Gain(S_{Tidak},Deadline) &\approx 0{,}971 \\
> Gain(S_{Tidak},Malas) &\approx 0{,}420
> \end{aligned}
> $$
>
> Deadline dipilih. `Urgent` menuju Belajar, `Tidak ada` menuju Jalan-jalan, dan `Dekat` masih bercampur (Belajar dan Nonton TV).
>
> **(d)** Cabang `Dekat` dipecah oleh Malas: `Ya` menuju Nonton TV dan `Tidak` menuju Belajar.

#### Perbandingan gain dua attribute

Ujian: Latihan

Sebuah node berisi 4 `Yes` dan 4 `No`. Attribute $A$ menghasilkan dua branch, yaitu (4 `Yes`, 0 `No`) dan (0 `Yes`, 4 `No`). Attribute $B$ menghasilkan dua branch yang masing-masing (2 `Yes`, 2 `No`). Bandingkan gain keduanya.

> [!example]- Jawaban
> Entropy awal:
>
> $$
> H(S)=1
> $$
>
> Sisa entropy dan gain:
>
> $$
> \begin{aligned}
> Gain(S,A) &= 1-\left(\tfrac48\cdot 0+\tfrac48\cdot 0\right)=1 \\
> Gain(S,B) &= 1-\left(\tfrac48\cdot 1+\tfrac48\cdot 1\right)=0
> \end{aligned}
> $$
>
> $A$ dipilih bila hanya keduanya yang menjadi kandidat.

#### Gain tinggi pada attribute ID unik

Ujian: Latihan

Attribute ID yang unik pada setiap contoh menghasilkan satu branch murni per contoh. Apakah gain yang tinggi membuktikan ID berguna untuk contoh baru?

> [!example]- Jawaban
> Tidak.
>
> ID dapat menghafal data, sedangkan untuk ID baru branch-nya belum pernah dilihat.
>
> Generalisasi perlu diperiksa dengan validation set, dan bias terhadap attribute berbranch banyak dapat dikurangi dengan gain ratio.

#### Gain ratio Outlook dan threshold Humidity

Ujian: Latihan

Data Outlook, Temp, Humidity, Windy, dan Class (Play atau Don't Play) berisi 14 contoh, dengan satu Outlook yang hilang (`?`).

| Outlook | Temp | Humidity | Windy | Class |
| --- | --- | --- | --- | --- |
| sunny | 75 | 70 | TRUE | Play |
| sunny | 80 | 90 | TRUE | Don't Play |
| sunny | 85 | 85 | FALSE | Don't Play |
| sunny | 72 | 95 | FALSE | Don't Play |
| sunny | 69 | 70 | FALSE | Play |
| ? | 72 | 90 | TRUE | Play |
| overcast | 83 | 78 | FALSE | Play |
| overcast | 64 | 65 | TRUE | Play |
| overcast | 81 | 75 | FALSE | Play |
| rain | 71 | 80 | TRUE | Don't Play |
| rain | 65 | 70 | TRUE | Don't Play |
| rain | 75 | 80 | FALSE | Play |
| rain | 68 | 80 | FALSE | Play |
| rain | 70 | 96 | FALSE | Play |

Hitung gain ratio untuk Outlook, bobot contoh yang Outlook-nya hilang pada cabang Sunny, dan threshold discretization Humidity beserta leaf pada setiap branch.

> [!example]- Jawaban
> Konvensi missing value memengaruhi hasil.
>
> Terdapat 13 contoh dengan Outlook diketahui: Sunny 5 (2 Play, 3 Don't Play), Overcast 3 (3 Play), dan Rain 5 (3 Play, 2 Don't Play).
>
> Satu contoh yang Outlook-nya hilang berkelas Play.
>
> **(a)** Gain ratio Outlook.
>
> Gain dihitung pada 13 contoh diketahui lalu dikalikan $13/14$. SplitInfo menghitung missing value sebagai kelompok keempat.
>
> $$
> \begin{aligned}
> Gain &= \tfrac{13}{14}\left[H(8,5)-\tfrac5{13}H(2,3)\right. \\
> &\qquad\left.-\tfrac3{13}H(3,0)-\tfrac5{13}H(3,2)\right] \approx 0{,}19904 \\
> SplitInfo &= H(5,3,5,1) \approx 1{,}80920 \\
> GainRatio &\approx \frac{0{,}19904}{1{,}80920} \approx 0{,}11002
> \end{aligned}
> $$
>
> Di sini $H(a,b,\ldots)$ berarti entropy dari proporsi hitungan yang tertulis.
>
> **(b)** Bobot contoh yang Outlook-nya hilang pada cabang Sunny.
>
> $$
> w=\frac{5}{13}\approx 0{,}3846
> $$
>
> **(c)** Threshold Humidity pada cabang Sunny.
>
> Humidity 70 memiliki 2 Play.
>
> Humidity 85 memiliki 1 Don't Play.
>
> Humidity 90 memiliki 1 Don't Play dan $5/13$ Play.
>
> Humidity 95 memiliki 1 Don't Play.
>
> Kandidat threshold adalah titik tengah 77,5; 87,5; dan 92,5:
>
> $$
> \begin{aligned}
> Gain(77{,}5) &\approx 0{,}66949 \\
> Gain(87{,}5) &\approx 0{,}19666 \\
> Gain(92{,}5) &\approx 0{,}18080
> \end{aligned}
> $$
>
> Threshold terpilih adalah 77,5. Cabang `<77,5` hanya berisi Play sehingga menjadi leaf Play.
>
> Cabang `≥77,5` didominasi Don't Play sehingga menjadi leaf Don't Play, walaupun tidak sepenuhnya murni karena ada bobot pecahan Play.

## Latihan k-Nearest Neighbor

*Materi ini tidak masuk ke dalam UAS IF3170 Inteligensia Artifisial 2026/2027.*

### Pilihan ganda

#### Urutan langkah kNN dan pernyataan yang salah

Ujian: UAS 2024/2025

(3) Urutan langkah kNN dari tiga langkah: (1) tentukan kelas mayoritas dari $k$ tetangga terdekat; (2) hitung jarak dari data baru ke semua data latih; (3) tentukan $k$ tetangga terdekat. Pilihan: a. 1-2-3; b. 2-1-3; c. 2-3-1; d. 3-1-2.

(4) Pernyataan tentang kNN yang salah. Pilihan: a. tidak menghasilkan hipotesis; b. jarak dapat memakai manhattan distance; c. jarak dihitung saat inferensi; d. mengambil $k$ data dengan jarak terbesar lalu voting.

> [!example]- Jawaban
> **(3)** Jawaban c, yaitu 2-3-1.
>
> Jarak dihitung lebih dahulu, tetangga dipilih dari jarak itu, baru voting dilakukan.
>
> **(4)** Jawaban d.
>
> kNN mengambil $k$ data dengan jarak terkecil, bukan terbesar. Pilihan a, b, dan c sesuai materi.

#### Karakteristik, keunggulan, dan kelemahan kNN

Ujian: Kuis 2024/2025

(12) kNN disebut instance-based classifier karena: a. menggunakan semua data untuk pembelajaran; b. memprediksi data baru berdasarkan data latih; c. melakukan pembelajaran saat akan memprediksi; d. menyimpan data latih untuk proses klasifikasi.

(13) Keunggulan kNN dibandingkan metode lain: a. mempertimbangkan semua fitur; b. mengklasifikasi lebih cepat; c. proses klasifikasi lebih sederhana; d. biaya klasifikasi lebih rendah.

(14) Urutan langkah kNN dari (1) tentukan kelas mayoritas, (2) hitung jarak ke semua data latih, (3) tentukan $k$ tetangga terdekat: a. 1-2-3; b. 2-3-1; c. 3-1-2; d. 2-1-3.

(15) Kelemahan kNN dibandingkan metode lain: a. mempertimbangkan sebagian fitur saja; b. mengklasifikasi lebih lambat; c. klasifikasi terlalu sederhana; d. biaya klasifikasi lebih tinggi.

> [!example]- Jawaban
> **(12)** Jawaban d.
>
> kNN menyimpan seluruh data latih dan memakainya langsung saat klasifikasi, tanpa membentuk model.
>
> **(13)** Jawaban c.
>
> Prosesnya hanya mengukur jarak, memilih tetangga, dan voting.
>
> **(14)** Jawaban b, yaitu 2-3-1.
>
> Jarak dihitung dahulu, $k$ tetangga dipilih dari jarak itu, lalu kelas mayoritasnya diambil.
>
> **(15)** Jawaban b dan d (slide menandai keduanya benar).
>
> Jarak ke seluruh data latih dihitung pada saat inferensi, sehingga klasifikasi lebih lambat dan berbiaya lebih tinggi.

### Esai

#### Klasifikasi feature simbolik dengan 5-NN

Ujian: UAS 2021/2022

Dataset 14 data memiliki empat attribute dan kelas T atau F, seperti tabel berikut.

| Data | Atr1 | Atr2 | Atr3 | Atr4 | Kelas |
| --- | --- | --- | --- | --- | --- |
| 1 | v1-1 | v2-1 | v3-2 | v4-1 | T |
| 2 | v1-1 | v2-1 | v3-2 | v4-2 | F |
| 3 | v1-1 | v2-1 | v3-1 | v4-1 | F |
| 4 | v1-1 | v2-1 | v3-1 | v4-2 | F |
| 5 | v1-1 | v2-2 | v3-2 | v4-2 | F |
| 6 | v1-1 | v2-2 | v3-1 | v4-1 | F |
| 7 | v1-1 | v2-2 | v3-1 | v4-2 | F |
| 8 | v1-2 | v2-1 | v3-2 | v4-1 | T |
| 9 | v1-2 | v2-1 | v3-2 | v4-2 | F |
| 10 | v1-2 | v2-1 | v3-1 | v4-2 | F |
| 11 | v1-2 | v2-2 | v3-2 | v4-1 | T |
| 12 | v1-2 | v2-2 | v3-2 | v4-2 | F |
| 13 | v1-2 | v2-2 | v3-1 | v4-1 | F |
| 14 | v1-2 | v2-2 | v3-1 | v4-2 | F |

**(a)** Apa bentuk hypothesis yang dihasilkan kNN?

**(b)** Untuk query (v1-1, v2-2, v3-2, v4-1), tentukan lima tetangga terdekat dengan distance banyaknya attribute berbeda. Bila seri, ambil data yang lebih awal.

**(c)** Tentukan kelas query dengan 5-NN.

> [!example]- Jawaban
> **(a)**
>
> kNN tidak membentuk hypothesis eksplisit.
>
> **(b)**
>
> Data 1, 5, 6, dan 11 berjarak 1.
>
> Tetangga kelima berjarak 2, dan data yang paling awal adalah data 2.
>
> Hasil: data 1, 2, 5, 6, dan 11.
>
> **(c)**
>
> Kelas tetangga adalah T, F, F, F, T, sehingga prediksinya F.

#### Klasifikasi bio-tissue dengan 3-NN

Ujian: UAS 2019/2020

Data (acid durability, strength, class): (7,7,Bad), (7,4,Bad), (3,4,Good), (1,4,Good). Tentukan kelas data $(3,7)$ dengan 3-NN dan distance Euclidean.

> [!example]- Jawaban
> | Data | Distance | Class |
> | --- | --- | --- |
> | (7,7) | 4 | Bad |
> | (7,4) | 5 | Bad |
> | (3,4) | 3 | Good |
> | (1,4) | 3,61 | Good |
>
> Tiga tetangga terdekat memberi Good, Good, Bad, sehingga prediksinya Good.

#### Hypothesis, urutan langkah, dan prediksi 3-NN

Ujian: Kuis 2026/2027

*Materi ini tidak masuk ke dalam UAS IF3170 Inteligensia Artifisial 2026/2027.*

Dataset $D$ memiliki Atr1 (a1, a2, a3), Atr2 (b1, b2), Atr3 (c1, c2), dan kelas Y atau N. Bila banyaknya Y dan N sama, kelas mayoritas adalah N.

| Baris | Atr1 | Atr2 | Atr3 | Kelas |
| --- | --- | --- | --- | --- |
| 1 | a1 | b1 | c1 | Y |
| 2 | a2 | b2 | c2 | N |
| 3 | a1 | b2 | c1 | Y |
| 4 | a1 | b2 | c1 | Y |
| 5 | a2 | b1 | c2 | Y |
| 6 | a2 | b1 | c1 | Y |
| 7 | a2 | b1 | c1 | N |

**(a)** Apa hypothesis yang dihasilkan kNN?

**(b)** Urutkan: (1) tentukan kelas mayoritas, (2) hitung distance ke semua data latih, (3) tentukan $k$ tetangga terdekat.

**(c)** Benar atau salah: keunggulan kNN adalah mempertimbangkan semua feature tanpa melihat korelasinya dengan target.

**(d)** Prediksi (a3, b1, c1) dengan 3-NN. Bila distance sama, baris yang lebih akhir didahulukan.

> [!example]- Jawaban
> **(a)**
>
> kNN tidak membentuk hypothesis; training data disimpan dan dipakai saat inferensi.
>
> **(b)**
>
> Urutannya (2), (3), (1).
>
> **(c)**
>
> Salah. Feature yang tidak berkorelasi dengan target ikut menentukan distance, sehingga hal itu merupakan kelemahan kNN.
>
> **(d)**
>
> Distance adalah banyaknya feature yang berbeda: nilai sama bernilai 0 dan nilai berbeda bernilai 1.
>
> | Baris | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
> | --- | --- | --- | --- | --- | --- | --- | --- |
> | Distance | 1 | 3 | 2 | 2 | 2 | 1 | 1 |
>
> Tiga tetangga terdekat adalah baris 7 (N), 6 (Y), dan 1 (Y), sehingga prediksinya Y.

#### Klasifikasi dengan Manhattan distance untuk K = 3

Ujian: Kuis 2025/2026

Bobot soal: 15.

Data latih:

| No | X1 | X2 | Y |
| --- | --- | --- | --- |
| 1 | 2 | 4 | B |
| 2 | 3 | 5 | A |
| 3 | 1 | 2 | A |
| 4 | 7 | 8 | B |
| 5 | 6 | 7 | B |
| 6 | 8 | 7 | B |
| 7 | 2 | 3 | A |
| 8 | 9 | 6 | B |
| 9 | 4 | 4 | A |
| 10 | 5 | 5 | B |

Data baru memiliki $X_1=4$ dan $X_2=3$. Tuliskan rumus Manhattan distance, hitung jarak (hingga tiga desimal) setiap data latih ke data baru, tuliskan data latih yang menjadi nearest neighbor untuk $K=3$, dan tetapkan kelas $Y$ data baru.

> [!example]- Jawaban
> **(a)** Rumus Manhattan distance.
>
> $$
> d(q,x_i)=|q_1-x_{i1}|+|q_2-x_{i2}|
> $$
>
> **(b)** Jarak setiap data latih ke $q=(4,3)$.
>
> Substitusi:
>
> $$
> \begin{aligned}
> d_1 &= |4-2|+|3-4|=2+1=3{,}000 \\
> d_2 &= |4-3|+|3-5|=1+2=3{,}000 \\
> d_3 &= |4-1|+|3-2|=3+1=4{,}000 \\
> d_4 &= |4-7|+|3-8|=3+5=8{,}000 \\
> d_5 &= |4-6|+|3-7|=2+4=6{,}000 \\
> d_6 &= |4-8|+|3-7|=4+4=8{,}000 \\
> d_7 &= |4-2|+|3-3|=2+0=2{,}000 \\
> d_8 &= |4-9|+|3-6|=5+3=8{,}000 \\
> d_9 &= |4-4|+|3-4|=0+1=1{,}000 \\
> d_{10} &= |4-5|+|3-5|=1+2=3{,}000
> \end{aligned}
> $$
>
> **(c)** Urutkan jarak dari yang terkecil.
>
> Data 9 ($d=1$, A), data 7 ($d=2$, A), lalu data 1, 2, dan 10 yang sama-sama berjarak 3.
>
> Tempat ketiga terisi tie. Dengan aturan data yang lebih awal didahulukan, tetangga ketiga adalah data 1 (B).
>
> Nearest neighbor untuk $K=3$: data 9, 7, dan 1.
>
> **(d)** Majority vote.
>
> Suara: A sebanyak 2 dan B sebanyak 1, sehingga kelas data baru adalah A.
>
> Hasil ini tidak bergantung pada aturan tie. Bila tetangga ketiga data 2, suaranya A, A, A; bila data 10, suaranya A, A, B. Keduanya tetap A.

#### Prediksi dari tiga tetangga dengan Euclidean distance

Ujian: Latihan

Query $(1,1)$. Training example: $A=(1,2)$ berkelas $X$, $B=(3,1)$ berkelas $Y$, dan $C=(1,4)$ berkelas $Y$. Tentukan prediksi dengan Euclidean distance untuk $k=3$.

> [!example]- Jawaban
> Rumus:
>
> $$
> d(q,p)=\sqrt{(q_1-p_1)^2+(q_2-p_2)^2}
> $$
>
> Substitusi dan hasil:
>
> $$
> \begin{aligned}
> d(q,A) &= \sqrt{0+1}=1 \\
> d(q,B) &= \sqrt{4+0}=2 \\
> d(q,C) &= \sqrt{0+9}=3
> \end{aligned}
> $$
>
> Ketiganya menjadi tetangga karena $k=3$, dan suaranya $X, Y, Y$. Kelas mayoritas adalah $Y$, tanpa tie.

#### Skala feature umur dan pendapatan

Ujian: Latihan

Sebuah dataset memiliki feature umur (dalam tahun, rentang 20 sampai 60) dan pendapatan (dalam rupiah, rentang jutaan). Mengapa Euclidean distance langsung pada kedua feature ini bermasalah?

> [!example]- Jawaban
> Selisih pendapatan berukuran jutaan, sedangkan selisih umur hanya puluhan.
>
> Akibatnya, distance hampir seluruhnya ditentukan oleh pendapatan, dan umur nyaris tidak berpengaruh.
>
> Penyelesaiannya adalah menyamakan skala kedua feature, misalnya dengan normalisasi yang parameternya dipelajari dari training data.

#### Manhattan distance dan tie pada tetangga ketiga

Ujian: Kuis 2025/2026

Diketahui data latih berikut. Data baru memiliki $X_1=4$ dan $X_2=3$. Tuliskan rumus Manhattan distance, hitung jarak setiap data latih ke data baru, tentukan tiga nearest neighbor ($k=3$), dan tetapkan kelas $Y$ data baru.

| No | X1 | X2 | Y |
| --- | --- | --- | --- |
| 1 | 2 | 4 | B |
| 2 | 3 | 5 | A |
| 3 | 1 | 2 | A |
| 4 | 7 | 8 | B |
| 5 | 6 | 7 | B |
| 6 | 8 | 7 | B |
| 7 | 2 | 3 | A |
| 8 | 9 | 6 | B |
| 9 | 4 | 4 | A |
| 10 | 5 | 5 | B |

> [!example]- Jawaban
> **(a)** Rumus Manhattan distance.
>
> $$
> d(q,p)=|q_1-p_1|+|q_2-p_2|
> $$
>
> **(b)** Jarak ke data baru $q=(4,3)$.
>
> Substitusi:
>
> $$
> \begin{aligned}
> d_1 &= |4-2|+|3-4|=3 \\
> d_2 &= |4-3|+|3-5|=3 \\
> d_3 &= |4-1|+|3-2|=4 \\
> d_4 &= |4-7|+|3-8|=8 \\
> d_5 &= |4-6|+|3-7|=6 \\
> d_6 &= |4-8|+|3-7|=8 \\
> d_7 &= |4-2|+|3-3|=2 \\
> d_8 &= |4-9|+|3-6|=8 \\
> d_9 &= |4-4|+|3-4|=1 \\
> d_{10} &= |4-5|+|3-5|=3
> \end{aligned}
> $$
>
> **(c)** Tetangga terdekat untuk $k=3$.
>
> Urutan jarak terkecil: data 9 ($d=1$, A), data 7 ($d=2$, A), lalu tiga data berjarak 3, yaitu data 1 (B), data 2 (A), dan data 10 (B).
>
> Tempat ketiga terisi tie. Dengan aturan data yang lebih awal didahulukan, tetangganya adalah data 9, 7, dan 1, dengan suara A, A, B.
>
> **(d)** Kelas data baru.
>
> Kelas mayoritas adalah A. Hasil ini tidak bergantung pada aturan tie: memilih data 2 memberi A, A, A, dan memilih data 10 memberi A, A, B.
>
> Jadi $Y=A$. Sebutkan aturan tie pada lembar jawaban agar pemilihan tetangga ketiga dapat dipertanggungjawabkan.

#### Klasifikasi data hobi dengan k = 5

Ujian: Latihan

Training data hobi berikut (13 data, feature hobi, umur, dan pendidikan, kelas 1 sampai 3) dipakai untuk data uji `hobi = olahraga`, `umur = dewasa`, `pendidikan = s1`. Distance per feature bernilai 0 bila sama dan 1 bila berbeda.

| id | hobi | umur | pendidikan | kelas |
| --- | --- | --- | --- | --- |
| 1 | Game | remaja | sma | 1 |
| 2 | Game | dewasa | s1 | 2 |
| 3 | Game | dewasa | diploma | 3 |
| 4 | Baca | dewasa | s1 | 3 |
| 5 | Olahraga | dewasa-muda | s1 | 2 |
| 6 | Olahraga | dewasa-muda | diploma | 3 |
| 7 | Game | dewasa-muda | sma | 1 |
| 8 | Olahraga | dewasa-muda | sma | 1 |
| 9 | Baca | dewasa-muda | sma | 1 |
| 10 | Game | dewasa-muda | s1 | 3 |
| 11 | Baca | remaja | diploma | 1 |
| 12 | Game | remaja | diploma | 2 |
| 13 | Game | dewasa | sma | 3 |

(a) Hitung distance setiap data. (b) Tentukan kelas untuk $k=5$. (c) Jelaskan pengaruh tie.

> [!example]- Jawaban
> **(a)** Distance setiap data.
>
> Rumus:
>
> $$
> d(q,x)=\sum_{j=1}^{3}\delta(q_j,x_j),\qquad \delta=0 \text{ bila sama, } 1 \text{ bila beda}
> $$
>
> Hasil: data 2, 4, dan 5 berjarak 1; data 3, 6, 8, 10, dan 13 berjarak 2; data 1, 7, 9, 11, dan 12 berjarak 3.
>
> **(b)** Kelas untuk $k=5$.
>
> Tiga tetangga pertama adalah data berjarak 1: data 2 (kelas 2), data 4 (kelas 3), dan data 5 (kelas 2).
>
> Dua tetangga lagi diambil dari lima data berjarak 2. Dengan aturan id terkecil didahulukan, yang terpilih adalah data 3 (kelas 3) dan data 6 (kelas 3).
>
> Suara: kelas 3 sebanyak 3 dan kelas 2 sebanyak 2, sehingga prediksinya kelas 3.
>
> **(c)** Pengaruh tie.
>
> Bila seluruh data berjarak 2 diikutkan, suaranya kelas 3 sebanyak 5, kelas 2 sebanyak 2, dan kelas 1 sebanyak 1, sehingga hasil tetap kelas 3.
>
> Namun, bila yang terpilih data 8 (kelas 1) dan satu data kelas 3, suara kelas 2 dan kelas 3 sama-sama 2.
>
> Karena itu aturan tie harus ditetapkan sebelum menghitung.

#### Distance dan k sebagai hyperparameter

Ujian: Latihan

Training data: $D_1=(0,3)$ kelas A, $D_2=(2,2)$ kelas B, $D_3=(3,0)$ kelas A, dan $D_4=(4,4)$ kelas B. Query $q=(0,0)$. (a) Klasifikasikan $q$ dengan Euclidean distance untuk $k=1$ dan $k=3$. (b) Ulangi dengan Manhattan distance. (c) Apa yang dapat disimpulkan tentang pemilihan distance dan $k$?

> [!example]- Jawaban
> **(a)** Euclidean distance.
>
> Rumus:
>
> $$
> d_2(q,p)=\sqrt{(q_1-p_1)^2+(q_2-p_2)^2}
> $$
>
> Substitusi:
>
> $$
> \begin{aligned}
> d_2(q,D_1) &= \sqrt{0+9}=3 \\
> d_2(q,D_2) &= \sqrt{4+4}\approx 2{,}828 \\
> d_2(q,D_3) &= \sqrt{9+0}=3 \\
> d_2(q,D_4) &= \sqrt{16+16}\approx 5{,}657
> \end{aligned}
> $$
>
> Untuk $k=1$, tetangganya $D_2$, sehingga prediksinya B.
>
> Untuk $k=3$, tetangganya $D_2$, $D_1$, dan $D_3$ dengan suara B, A, A, sehingga prediksinya A.
>
> **(b)** Manhattan distance.
>
> Rumus:
>
> $$
> d_1(q,p)=|q_1-p_1|+|q_2-p_2|
> $$
>
> Substitusi: $d_1(q,D_1)=3$, $d_1(q,D_2)=4$, $d_1(q,D_3)=3$, dan $d_1(q,D_4)=8$.
>
> Untuk $k=1$, $D_1$ dan $D_3$ tie pada jarak 3, tetapi keduanya kelas A, sehingga prediksinya A.
>
> Untuk $k=3$, tetangganya $D_1$, $D_3$, dan $D_2$ dengan suara A, A, B, sehingga prediksinya A.
>
> **(c)** Kesimpulan.
>
> Pada $k=1$, Euclidean memberi B dan Manhattan memberi A. Distance dan $k$ adalah hyperparameter yang dapat mengubah prediksi.
>
> Sesuai slide, keduanya dipilih dengan mencoba beberapa pilihan pada validation set, bukan dengan aturan tetap seperti "k harus ganjil".

## Latihan Linear Regression dan Logistic Regression

### Pilihan ganda

#### Bobot, probabilitas, dan akurasi logistic regression

Ujian: UAS 2024/2025

Data training memiliki atribut $x_1$, $x_2$, dan kelas (diambil dari kolom $x_3$ pada tabel soal; nilai $-1$ dipetakan ke 0 pada perhitungan). Training satu iterasi dengan bobot awal $w_0=w_1=w_2=1$ (bias 1), $\eta=0{,}1$, urutan instance 2, 1, 3.

| Instance | $x_1$ | $x_2$ | $x_3$ |
| --- | --- | --- | --- |
| 1 | 0,5 | 0 | 1 |
| 2 | 1 | -0,5 | -1 |
| 3 | 0 | -1 | 1 |

Soal: (8) isi sel 1a, 1b, 1c; (9) isi sel 2d, 2e, 2f; (10) nilai $p$ tiap data sesuai urutan training; (11) prediksi untuk data ke-2; (12) akurasi training. Pilihan (8): a. 0,5; 0; 1; b. 1; -0,5; -1; c. 0,5; 0; 0; d. 1; -0,5; 0. Pilihan (9): a. 0,918; 0,918; 1,041; b. 0,938; 0,928; 1,041; c. 1,018; 1,009; 1,000; d. 0,836; 0,827; 1,091. Pilihan (10): a. 0,818; 0,822; 0,437; b. 0,811; 0,806; 0,501; c. 0,818; 0,799; 0,474; d. 1,500; 1,377; -0,102. Pilihan (11): a. 1; b. 0; c. -1; d. tidak ada jawaban. Pilihan (12): a. 0; b. 0,333; c. 0,667; d. 1.

Soal tidak menyebut kolom $y$ secara eksplisit. Pemetaan $x_3$ sebagai kelas dipilih karena hasil perhitungan cocok dengan pilihan jawaban nomor 9 dan 10.

> [!example]- Jawaban
> Rumus:
>
> $$
> z=w_0+w_1x_1+w_2x_2,\qquad p=\frac{1}{1+e^{-z}},\qquad w_j\leftarrow w_j+\eta(y-p)x_j
> $$
>
> Baris pertama tabel adalah instance 2 ($x_1=1$, $x_2=-0{,}5$).
>
> **Tahap 1.** Instance 2: $x=(1,1,-0{,}5)$ dan $y=0$.
>
> Kombinasi linear dan probabilitas:
>
> $$
> \begin{aligned}
> z &= (1{,}00000)(1)+(1{,}00000)(1)+(1{,}00000)(-0{,}5) = 1{,}50000 \\
> p &= \frac{1}{1+e^{-(1{,}50000)}} = 0{,}81757
> \end{aligned}
> $$
>
> Pembaruan dengan $\eta(y-p)=0{,}1\times(-0{,}81757)=-0{,}08176$:
>
> $$
> \begin{aligned}
> w_0 &= 1{,}00000+(-0{,}08176)(1) = 0{,}91824 \\
> w_1 &= 1{,}00000+(-0{,}08176)(1) = 0{,}91824 \\
> w_2 &= 1{,}00000+(-0{,}08176)(-0{,}5) = 1{,}04088
> \end{aligned}
> $$
>
> **Tahap 2.** Instance 1: $x=(1,0{,}5,0)$ dan $y=1$.
>
> Kombinasi linear dan probabilitas:
>
> $$
> \begin{aligned}
> z &= (0{,}91824)(1)+(0{,}91824)(0{,}5)+(1{,}04088)(0) = 1{,}37736 \\
> p &= \frac{1}{1+e^{-(1{,}37736)}} = 0{,}79857
> \end{aligned}
> $$
>
> Pembaruan dengan $\eta(y-p)=0{,}1\times(0{,}20143)=0{,}02014$:
>
> $$
> \begin{aligned}
> w_0 &= 0{,}91824+(0{,}02014)(1) = 0{,}93839 \\
> w_1 &= 0{,}91824+(0{,}02014)(0{,}5) = 0{,}92831 \\
> w_2 &= 1{,}04088+(0{,}02014)(0) = 1{,}04088
> \end{aligned}
> $$
>
> **Tahap 3.** Instance 3: $x=(1,0,-1)$ dan $y=1$.
>
> Kombinasi linear dan probabilitas:
>
> $$
> \begin{aligned}
> z &= (0{,}93839)(1)+(0{,}92831)(0)+(1{,}04088)(-1) = -0{,}10249 \\
> p &= \frac{1}{1+e^{-(-0{,}10249)}} = 0{,}47440
> \end{aligned}
> $$
>
> Pembaruan dengan $\eta(y-p)=0{,}1\times(0{,}52560)=0{,}05256$:
>
> $$
> \begin{aligned}
> w_0 &= 0{,}93839+(0{,}05256)(1) = 0{,}99095 \\
> w_1 &= 0{,}92831+(0{,}05256)(0) = 0{,}92831 \\
> w_2 &= 1{,}04088+(0{,}05256)(-1) = 0{,}98832
> \end{aligned}
> $$
>
> **(8)** Jawaban d.
>
> Kelas instance 2 adalah $-1$, yang dipetakan ke 0, sehingga sel 1a, 1b, 1c berisi 1; -0,5; 0.
>
> **(9)** Jawaban a.
>
> Sel 2d, 2e, 2f adalah bobot setelah instance 2: 0,918; 0,918; 1,041.
>
> **(10)** Jawaban c.
>
> Nilai $p$ berurutan (instance 2, 1, 3): 0,818; 0,799; 0,474.
>
> **(11)** Jawaban a.
>
> Dengan bobot akhir, $p$ untuk instance 2 sama dengan 0,806 ($\ge 0{,}5$), sehingga prediksi kelas 1. Prediksi ini salah karena kelas sebenarnya 0.
>
> **(12)** Jawaban c.
>
> Dengan bobot akhir, instance 1 dan 3 benar serta instance 2 salah:
>
> Instance 1: $z=(0{,}9909)(1)+(0{,}9283)(0{,}5)+(0{,}9883)(0)=1{,}4551$, sehingga $p=0{,}8108$ dan kelas 1 (kelas sebenarnya 1), benar.
>
> Instance 2: $z=(0{,}9909)(1)+(0{,}9283)(1)+(0{,}9883)(-0{,}5)=1{,}4251$, sehingga $p=0{,}8061$ dan kelas 1 (kelas sebenarnya 0), salah.
>
> Instance 3: $z=(0{,}9909)(1)+(0{,}9283)(0)+(0{,}9883)(-1)=0{,}0026$, sehingga $p=0{,}5007$ dan kelas 1 (kelas sebenarnya 1), benar.
>
> $$
> \text{Akurasi}=\frac23\approx 0{,}667
> $$

#### Konsep linear regression dan logistic regression

Ujian: UAS 2024/2025

**(a)** Mana yang bukan metrik hasil regression: sum of squared errors, coefficient of determination, mean absolute error, atau least square error?

**(b)** Apa yang dimaksud klasifikasi dengan linear regression?

**(c)** Apa itu discriminant function pada regression?

**(d)** Pernyataan mana yang benar tentang linear regression?

**(e)** Pernyataan mana yang benar tentang logistic regression?

**(f)** Apa bentuk model yang dibangun logistic regression?

**(g)** Apa fungsi stochastic gradient ascent pada logistic regression?

> [!example]- Jawaban
> **(a)**
>
> Least square error, karena least squares adalah metode estimasi parameter.
>
> **(b)**
>
> Menentukan kelas input dari hasil regression dan sebuah aturan batas.
>
> **(c)**
>
> Fungsi berupa kombinasi linear komponen variabel input.
>
> **(d)**
>
> Linear regression mengestimasi nilai variabel target.
>
> **(e)**
>
> Logistic regression memakai maximum likelihood estimator.
>
> **(f)**
>
> Vektor koefisien atau bobot dari discriminant function.
>
> **(g)**
>
> Teknik training untuk memperoleh bobot yang optimal.

#### Pernyataan tentang linear regression

Ujian: Kuis 2026/2027

Tentukan benar atau salah beserta alasannya.

**(a)** Garis best-fit selalu melewati $(\bar x,\bar y)$.

**(b)** Prediksi $x=6$ sama andalnya dengan prediksi $x=3$.

**(c)** Model linear regression yang baik memiliki accuracy tinggi pada data uji.

**(d)** MSE memberi penalti lebih berat pada outlier daripada MAE.

**(e)** Pada data kuadratik, linear regression sederhana memiliki bias tinggi yang tidak hilang dengan menambah data.

> [!example]- Jawaban
> **(a)**
>
> Benar untuk least squares dengan intercept, karena $\beta_0=\bar y-\beta_1\bar x$.
>
> **(b)**
>
> Salah. Nilai 6 berada di luar rentang data latih, sehingga prediksinya berupa ekstrapolasi.
>
> **(c)**
>
> Salah. Accuracy adalah metrik klasifikasi; regression dinilai dengan MAE, MSE, atau $R^2$.
>
> **(d)**
>
> Benar, karena galat dikuadratkan.
>
> **(e)**
>
> Benar. Bias berasal dari bentuk model yang tidak sesuai.

### Esai

#### Logistic regression satu epoch dengan bobot awal nol

Ujian: UAS 2024/2025

Dataset tiga instance dengan fitur $x_1$, $x_2$, $x_3$. Threshold kelas 1 adalah $p\ge 0{,}5$.

| Id | $x_1$ | $x_2$ | $x_3$ | Kelas |
| --- | --- | --- | --- | --- |
| 1 | -1 | -0,5 | -1 | 0 |
| 2 | 0 | -1 | -1 | 1 |
| 3 | 1 | 0 | 1 | 1 |

(a) Lakukan pembelajaran satu epoch dengan semua bobot awal 0, bias 1, stochastic gradient ascent, $\eta=0{,}5$, urutan instance 2, 1, 3. Untuk setiap tahap tuliskan kombinasi linear beserta hasilnya, probabilitas prediksi, dan bobot baru beserta formulanya. (b) Tuliskan bobot akhir, prediksi kelas semua data training, dan akurasinya.

> [!example]- Jawaban
> **(a)** Rumus. Dengan $x=(1,x_1,x_2,x_3)$:
>
> $$
> \begin{gathered}
> z=w_0+w_1x_1+w_2x_2+w_3x_3 \\[6pt]
> p=\frac{1}{1+e^{-z}} \\[6pt]
> w_j\leftarrow w_j+\eta(y-p)x_j
> \end{gathered}
> $$
>
> **Tahap 1.** Instance 2: $x=(1,0,-1,-1)$ dan $y=1$.
>
> Kombinasi linear dan probabilitas:
>
> $$
> \begin{aligned}
> z &= (0{,}00000)(1)+(0{,}00000)(0) \\
> &\quad + (0{,}00000)(-1)+(0{,}00000)(-1) \\
> &= 0{,}00000 \\
> p &= \frac{1}{1+e^{-(0{,}00000)}} = 0{,}50000
> \end{aligned}
> $$
>
> Pembaruan dengan $\eta(y-p)=0{,}5\times(0{,}50000)=0{,}25000$:
>
> $$
> \begin{aligned}
> w_0 &= 0{,}00000+(0{,}25000)(1) = 0{,}25000 \\
> w_1 &= 0{,}00000+(0{,}25000)(0) = 0{,}00000 \\
> w_2 &= 0{,}00000+(0{,}25000)(-1) = -0{,}25000 \\
> w_3 &= 0{,}00000+(0{,}25000)(-1) = -0{,}25000
> \end{aligned}
> $$
>
> **Tahap 2.** Instance 1: $x=(1,-1,-0{,}5,-1)$ dan $y=0$.
>
> Kombinasi linear dan probabilitas:
>
> $$
> \begin{aligned}
> z &= (0{,}25000)(1)+(0{,}00000)(-1) \\
> &\quad + (-0{,}25000)(-0{,}5)+(-0{,}25000)(-1) \\
> &= 0{,}62500 \\
> p &= \frac{1}{1+e^{-(0{,}62500)}} = 0{,}65135
> \end{aligned}
> $$
>
> Pembaruan dengan $\eta(y-p)=0{,}5\times(-0{,}65135)=-0{,}32568$:
>
> $$
> \begin{aligned}
> w_0 &= 0{,}25000+(-0{,}32568)(1) = -0{,}07568 \\
> w_1 &= 0{,}00000+(-0{,}32568)(-1) = 0{,}32568 \\
> w_2 &= -0{,}25000+(-0{,}32568)(-0{,}5) = -0{,}08716 \\
> w_3 &= -0{,}25000+(-0{,}32568)(-1) = 0{,}07568
> \end{aligned}
> $$
>
> **Tahap 3.** Instance 3: $x=(1,1,0,1)$ dan $y=1$.
>
> Kombinasi linear dan probabilitas:
>
> $$
> \begin{aligned}
> z &= (-0{,}07568)(1)+(0{,}32568)(1) \\
> &\quad + (-0{,}08716)(0)+(0{,}07568)(1) \\
> &= 0{,}32568 \\
> p &= \frac{1}{1+e^{-(0{,}32568)}} = 0{,}58071
> \end{aligned}
> $$
>
> Pembaruan dengan $\eta(y-p)=0{,}5\times(0{,}41929)=0{,}20965$:
>
> $$
> \begin{aligned}
> w_0 &= -0{,}07568+(0{,}20965)(1) = 0{,}13397 \\
> w_1 &= 0{,}32568+(0{,}20965)(1) = 0{,}53532 \\
> w_2 &= -0{,}08716+(0{,}20965)(0) = -0{,}08716 \\
> w_3 &= 0{,}07568+(0{,}20965)(1) = 0{,}28532
> \end{aligned}
> $$
>
> **(b)** Bobot akhir:
>
> $$
> (w_0,w_1,w_2,w_3)\approx(0{,}1340;\ 0{,}5353;\ -0{,}0872;\ 0{,}2853)
> $$
>
> Prediksi dengan bobot akhir (aturan: kelas 1 bila $p\ge 0{,}5$):
>
> Instance 1: $z=(0{,}1340)(1)+(0{,}5353)(-1)+(-0{,}0872)(-0{,}5)+(0{,}2853)(-1)=-0{,}6431$, sehingga $p=0{,}3445$ dan kelas 0 (kelas sebenarnya 0), benar.
>
> Instance 2: $z=(0{,}1340)(1)+(0{,}5353)(0)+(-0{,}0872)(-1)+(0{,}2853)(-1)=-0{,}0642$, sehingga $p=0{,}4840$ dan kelas 0 (kelas sebenarnya 1), salah.
>
> Instance 3: $z=(0{,}1340)(1)+(0{,}5353)(1)+(-0{,}0872)(0)+(0{,}2853)(1)=0{,}9546$, sehingga $p=0{,}7220$ dan kelas 1 (kelas sebenarnya 1), benar.
>
> $$
> \text{Akurasi}=\frac23\approx 66{,}7\%
> $$

#### Closed form dan perbandingan SSE

Ujian: Kuis 2026/2027

Data $x=1,2,3,4,5$ dan $y=2,4,5,4,5$, dengan keterangan soal $cov(x,y)=6$.

**(a)** Hitung $\beta_1$ dan $\beta_0$.

**(b)** Prediksi $y$ pada $x=6$.

**(c)** Model A memiliki SSE 3 pada 5 data. Model B memiliki SSE 35 pada 50 data lain dengan target sejenis. Apakah model B lebih buruk?

> [!example]- Jawaban
> **(a)**
>
> Angka 6 pada soal adalah jumlah hasil kali simpangan, belum dibagi $n$. Pembaginya harus memakai konvensi yang sama.
>
> $$
> \sum(x_i-\bar x)(y_i-\bar y)=6,\qquad \sum(x_i-\bar x)^2=10
> $$
>
> $$
> \beta_1=\frac{6}{10}=0{,}6,\qquad \beta_0=\bar y-\beta_1\bar x=4-0{,}6(3)=2{,}2
> $$
>
> Bila dibagi $n$, covariance bernilai 1,2 dan variance bernilai 2, sehingga hasilnya tetap 0,6. Membagi 6 langsung dengan variance 2 menghasilkan 3, yang keliru.
>
> **(b)**
>
> $$
> \hat y=2{,}2+0{,}6(6)=5{,}8
> $$
>
> **(c)**
>
> SSE tumbuh bersama banyak data, sehingga yang dibandingkan adalah MSE.
>
> $$
> MSE_A=\tfrac35=0{,}6,\qquad MSE_B=\tfrac{35}{50}=0{,}7
> $$
>
> Selisihnya jauh lebih kecil daripada selisih SSE. Karena datasetnya berbeda, ukuran relatif seperti $R^2$ juga diperlukan sebelum menyimpulkan.
>
> Angka SSE 3 pada soal bersifat pengandaian; SSE data bagian (a) adalah 2,4.

#### Fungsi sigmoid dan perannya pada klasifikasi

Ujian: Kuis 2026/2027

Diketahui $z=-4+1{,}5x_1+0{,}8x_2$.

**(a)** Hitung $p$ dan kelas untuk $(2,1)$ dengan ambang 0,5.

**(b)** Mengapa klasifikasi memerlukan sigmoid, bukan fungsi linear saja?

**(c)** Apa akibatnya bila logistic regression dipakai untuk regression?

> [!example]- Jawaban
> **(a)**
>
> $$
> z=-4+1{,}5(2)+0{,}8(1)=-0{,}2
> $$
>
> $$
> p=\frac{1}{1+e^{0{,}2}}\approx0{,}450
> $$
>
> Karena $p<0{,}5$, data diprediksi negatif.
>
> **(b)**
>
> Keluaran fungsi linear tidak terbatas, sehingga tidak dapat dibaca sebagai probabilitas dan nilai ekstrem sangat memengaruhi garis.
>
> Sigmoid memetakan nilai ke rentang 0 sampai 1. Batas keputusannya tetap linear.
>
> **(c)**
>
> Keluarannya terkurung di antara 0 dan 1, sehingga target di luar rentang itu tidak dapat diprediksi.
>
> Kurvanya juga jenuh di kedua ujung dan training-nya memaksimalkan likelihood kelas biner.

#### Stochastic gradient ascent pada tiga sampel

Ujian: Kuis 2026/2027

Model $p=\sigma(w_0+w_1x)$ dengan S1 $(x=1,y=0)$, S2 $(x=2,y=1)$, S3 $(x=3,y=1)$. Mulai dari bobot nol, $\eta=0{,}5$, urutan S1 lalu S3. Hitung bobot setiap iterasi dan akurasi training dengan bobot akhir.

> [!example]- Jawaban
> Rumus:
>
> $$
> w_j\leftarrow w_j+\eta\,(y-p)\,x_j,\qquad x_0=1
> $$
>
> **Iterasi S1**
>
> $$
> z=0,\qquad p=0{,}5
> $$
>
> $$
> w_0=0+0{,}5(0-0{,}5)(1)=-0{,}25,\qquad w_1=-0{,}25
> $$
>
> **Iterasi S3**
>
> $$
> z=-0{,}25-0{,}25(3)=-1,\qquad p=\sigma(-1)\approx0{,}2689
> $$
>
> Nilai 0,7311 adalah $\sigma(+1)$, sehingga tanda $z$ harus diperiksa.
>
> $$
> w_0=-0{,}25+0{,}5(1-0{,}2689)(1)\approx0{,}1155
> $$
>
> $$
> w_1=-0{,}25+0{,}5(1-0{,}2689)(3)\approx0{,}8466
> $$
>
> **Akurasi**
>
> | Sampel | $z$ | $p$ | Prediksi | Target |
> | --- | --- | --- | --- | --- |
> | S1 | 0,962 | 0,724 | 1 | 0 |
> | S2 | 1,809 | 0,859 | 1 | 1 |
> | S3 | 2,655 | 0,934 | 1 | 1 |
>
> $$
> Akurasi=\tfrac23\approx0{,}67
> $$

#### Confusion matrix dari linear regression untuk klasifikasi

Ujian: Kuis 2025/2026; Materi lain: Pengukuran Kinerja Model

Bobot soal: 20.

Data latih:

| No | X1 | X2 | Y |
| --- | --- | --- | --- |
| 1 | 2 | 4 | B |
| 2 | 3 | 5 | A |
| 3 | 1 | 2 | A |
| 4 | 7 | 8 | B |
| 5 | 6 | 7 | B |
| 6 | 8 | 7 | B |
| 7 | 2 | 3 | A |
| 8 | 9 | 6 | B |
| 9 | 4 | 4 | A |
| 10 | 5 | 5 | B |

Hipotesis linear regression untuk data latih di atas adalah $y=-0{,}313+0{,}051X_1+0{,}132X_2$, dengan aturan: bila $y<0{,}5$ maka kelas A, selain itu kelas B. Untuk 10 data latih, buat confusion matrix dan hitung Precision, Recall, dan F1-score untuk kelas B (kelas positif) hingga tiga desimal.

> [!example]- Jawaban
> **(a)** Hitung $y$ dan prediksi setiap data.
>
> Rumus:
>
> $$
> y=-0{,}313+0{,}051X_1+0{,}132X_2
> $$
>
> Substitusi:
>
> $$
> \begin{aligned}
> y_1 &= -0{,}313+0{,}051(2)+0{,}132(4)=0{,}317 \\
> y_2 &= -0{,}313+0{,}051(3)+0{,}132(5)=0{,}500 \\
> y_3 &= -0{,}313+0{,}051(1)+0{,}132(2)=0{,}002 \\
> y_4 &= -0{,}313+0{,}051(7)+0{,}132(8)=1{,}100 \\
> y_5 &= -0{,}313+0{,}051(6)+0{,}132(7)=0{,}917 \\
> y_6 &= -0{,}313+0{,}051(8)+0{,}132(7)=1{,}019 \\
> y_7 &= -0{,}313+0{,}051(2)+0{,}132(3)=0{,}185 \\
> y_8 &= -0{,}313+0{,}051(9)+0{,}132(6)=0{,}938 \\
> y_9 &= -0{,}313+0{,}051(4)+0{,}132(4)=0{,}419 \\
> y_{10} &= -0{,}313+0{,}051(5)+0{,}132(5)=0{,}602
> \end{aligned}
> $$
>
> Aturan: $y<0{,}5$ berarti A. Data 2 bernilai tepat 0,500, yang tidak kurang dari 0,5, sehingga diprediksi B.
>
> | No | Aktual | $y$ | Prediksi |
> | --- | --- | --- | --- |
> | 1 | B | 0,317 | A |
> | 2 | A | 0,500 | B |
> | 3 | A | 0,002 | A |
> | 4 | B | 1,100 | B |
> | 5 | B | 0,917 | B |
> | 6 | B | 1,019 | B |
> | 7 | A | 0,185 | A |
> | 8 | B | 0,938 | B |
> | 9 | A | 0,419 | A |
> | 10 | B | 0,602 | B |
>
> **(b)** Confusion matrix dengan B sebagai kelas positif.
>
> | Aktual \ Prediksi | B | A |
> | --- | --- | --- |
> | B | TP = 5 (data 4, 5, 6, 8, 10) | FN = 1 (data 1) |
> | A | FP = 1 (data 2) | TN = 3 (data 3, 7, 9) |
>
> **(c)** Precision, Recall, dan F1-score.
>
> Rumus:
>
> $$
> \begin{gathered}
> Precision=\frac{TP}{TP+FP} \\[6pt]
> Recall=\frac{TP}{TP+FN} \\[6pt]
> F_1=\frac{2\cdot Precision\cdot Recall}{Precision+Recall}
> \end{gathered}
> $$
>
> Substitusi:
>
> $$
> \begin{aligned}
> Precision &= \frac{5}{5+1}=0{,}833 \\
> Recall &= \frac{5}{5+1}=0{,}833 \\
> F_1 &= \frac{2(0{,}833)(0{,}833)}{0{,}833+0{,}833}=0{,}833
> \end{aligned}
> $$
>
> Nilai $5/6=0{,}8333\ldots$ dibulatkan menjadi 0,833, bukan 0,834.

#### Logistic regression satu iterasi pada empat instance

Ujian: Kuis 2025/2026

Nilai soal: 20.

Latih logistic regression untuk bobot $w_0$, $w_1$, $w_2$ sebanyak 1 iterasi. Bobot awal $w_0=w_1=w_2=0$, bias $x_0=1$, dan learning rate $\eta=0{,}3$. Urutan instance hasil pemilihan acak adalah 3, 1, 4, 2. (a) Tuliskan langkah pelatihan lengkap dengan rumus, minimal tiga angka di belakang koma, dan bobot akhirnya. (b) Hitung akurasi model.

| No | x1 | x2 | kelas y |
| --- | --- | --- | --- |
| 1 | 0,5 | 0 | 0 |
| 2 | 0 | 1 | 0 |
| 3 | 0 | -1 | 1 |
| 4 | 1 | -0,5 | 1 |

> [!example]- Jawaban
> **(a)** Rumus yang dipakai di setiap langkah.
>
> $$
> z=w_0+w_1x_1+w_2x_2,\qquad p=\frac{1}{1+e^{-z}},\qquad w_j\leftarrow w_j+\eta\,(y-p)\,x_j
> $$
>
> **Langkah 1: instance 3**, $x=(1;0;-1)$, $y=1$.
>
> $$
> \begin{aligned}
> z &= 0+0(0)+0(-1)=0 \\
> p &= \frac{1}{1+e^{0}}=0{,}5 \\
> y-p &= 1-0{,}5=0{,}5
> \end{aligned}
> $$
>
> Pembaruan:
>
> $$
> \begin{aligned}
> w_0 &= 0+0{,}3(0{,}5)(1)=0{,}150 \\
> w_1 &= 0+0{,}3(0{,}5)(0)=0{,}000 \\
> w_2 &= 0+0{,}3(0{,}5)(-1)=-0{,}150
> \end{aligned}
> $$
>
> **Langkah 2: instance 1**, $x=(1;0{,}5;0)$, $y=0$.
>
> $$
> \begin{aligned}
> z &= 0{,}150+0(0{,}5)+(-0{,}150)(0)=0{,}150 \\
> p &= \frac{1}{1+e^{-0{,}150}}=0{,}537 \\
> y-p &= 0-0{,}537=-0{,}537
> \end{aligned}
> $$
>
> Pembaruan:
>
> $$
> \begin{aligned}
> w_0 &= 0{,}150+0{,}3(-0{,}537)(1)=-0{,}011 \\
> w_1 &= 0+0{,}3(-0{,}537)(0{,}5)=-0{,}081 \\
> w_2 &= -0{,}150+0{,}3(-0{,}537)(0)=-0{,}150
> \end{aligned}
> $$
>
> **Langkah 3: instance 4**, $x=(1;1;-0{,}5)$, $y=1$.
>
> $$
> \begin{aligned}
> z &= -0{,}011+(-0{,}081)(1)+(-0{,}150)(-0{,}5)=-0{,}017 \\
> p &= \frac{1}{1+e^{0{,}017}}=0{,}496 \\
> y-p &= 1-0{,}496=0{,}504
> \end{aligned}
> $$
>
> Pembaruan:
>
> $$
> \begin{aligned}
> w_0 &= -0{,}011+0{,}3(0{,}504)(1)=0{,}140 \\
> w_1 &= -0{,}081+0{,}3(0{,}504)(1)=0{,}071 \\
> w_2 &= -0{,}150+0{,}3(0{,}504)(-0{,}5)=-0{,}226
> \end{aligned}
> $$
>
> **Langkah 4: instance 2**, $x=(1;0;1)$, $y=0$.
>
> $$
> \begin{aligned}
> z &= 0{,}140+0{,}071(0)+(-0{,}226)(1)=-0{,}086 \\
> p &= \frac{1}{1+e^{0{,}086}}=0{,}479 \\
> y-p &= 0-0{,}479=-0{,}479
> \end{aligned}
> $$
>
> Pembaruan:
>
> $$
> \begin{aligned}
> w_0 &= 0{,}140+0{,}3(-0{,}479)(1)=-0{,}004 \\
> w_1 &= 0{,}071+0{,}3(-0{,}479)(0)=0{,}071 \\
> w_2 &= -0{,}226+0{,}3(-0{,}479)(1)=-0{,}369
> \end{aligned}
> $$
>
> Bobot akhir: $w_0=-0{,}004$, $w_1=0{,}071$, dan $w_2=-0{,}369$. Perhitungan memakai angka penuh; nilai di atas dibulatkan tiga desimal.
>
> **(b)** Prediksi dengan bobot akhir.
>
> Aturan: kelas 1 bila $p\ge 0{,}5$, yaitu bila $z\ge 0$.
>
> $$
> \begin{aligned}
> z_1 &= -0{,}004+0{,}071(0{,}5)-0{,}369(0)=0{,}032, & p_1 &= 0{,}508 \\
> z_2 &= -0{,}004+0{,}071(0)-0{,}369(1)=-0{,}373, & p_2 &= 0{,}408 \\
> z_3 &= -0{,}004+0{,}071(0)-0{,}369(-1)=0{,}366, & p_3 &= 0{,}590 \\
> z_4 &= -0{,}004+0{,}071(1)-0{,}369(-0{,}5)=0{,}252, & p_4 &= 0{,}563
> \end{aligned}
> $$
>
> Prediksi: instance 1 kelas 1 (salah, aktual 0), instance 2 kelas 0 (benar), instance 3 kelas 1 (benar), instance 4 kelas 1 (benar).
>
> $$
> \text{Akurasi}=\frac{3}{4}=0{,}75
> $$

#### Logistic regression satu epoch dengan bobot awal 0,1

Ujian: Kuis 2023/2024

Dataset berlabel berisi tiga instance dengan tiga fitur. Kelas positif dikode 1 dan kelas negatif dikode $-1$; threshold kelas positif adalah $p\ge 0{,}5$.

| Id | $x_1$ | $x_2$ | $x_3$ | Kelas |
| --- | --- | --- | --- | --- |
| 1 | 1 | 0 | 1 | 1 |
| 2 | 0 | -1 | -1 | 1 |
| 3 | -1 | -0,5 | -1 | -1 |

(1) Lakukan pembelajaran regresi logistik satu epoch dengan semua bobot awal 0,1, stochastic gradient ascent, $\eta=0{,}5$, dan urutan instance 2, 1, 3. Untuk tiap tahap tuliskan kombinasi linear (angka yang terlibat) beserta hasilnya, probabilitas prediksi, dan bobot baru beserta formulanya. (2) Tuliskan bobot akhir, prediksi kelas semua data training dengan formulanya, dan akurasinya.

Kelas $-1$ dipetakan ke 0 karena target $y$ pada rumus pembaruan bernilai 0 atau 1. Bias 1 diperlakukan sebagai $x_0=1$ dengan bobot $w_0$, sehingga ada empat bobot.

> [!example]- Jawaban
> **(1)** Rumus. Dengan $x=(1,x_1,x_2,x_3)$:
>
> $$
> \begin{gathered}
> z=w_0+w_1x_1+w_2x_2+w_3x_3 \\[6pt]
> p=\frac{1}{1+e^{-z}} \\[6pt]
> w_j\leftarrow w_j+\eta(y-p)x_j
> \end{gathered}
> $$
>
> **Tahap 1.** Instance 2: $x=(1,0,-1,-1)$ dan $y=1$.
>
> Kombinasi linear dan probabilitas:
>
> $$
> \begin{aligned}
> z &= (0{,}10000)(1)+(0{,}10000)(0) \\
> &\quad + (0{,}10000)(-1)+(0{,}10000)(-1) \\
> &= -0{,}10000 \\
> p &= \frac{1}{1+e^{-(-0{,}10000)}} = 0{,}47502
> \end{aligned}
> $$
>
> Pembaruan dengan $\eta(y-p)=0{,}5\times(0{,}52498)=0{,}26249$:
>
> $$
> \begin{aligned}
> w_0 &= 0{,}10000+(0{,}26249)(1) = 0{,}36249 \\
> w_1 &= 0{,}10000+(0{,}26249)(0) = 0{,}10000 \\
> w_2 &= 0{,}10000+(0{,}26249)(-1) = -0{,}16249 \\
> w_3 &= 0{,}10000+(0{,}26249)(-1) = -0{,}16249
> \end{aligned}
> $$
>
> **Tahap 2.** Instance 1: $x=(1,1,0,1)$ dan $y=1$.
>
> Kombinasi linear dan probabilitas:
>
> $$
> \begin{aligned}
> z &= (0{,}36249)(1)+(0{,}10000)(1) \\
> &\quad + (-0{,}16249)(0)+(-0{,}16249)(1) \\
> &= 0{,}30000 \\
> p &= \frac{1}{1+e^{-(0{,}30000)}} = 0{,}57444
> \end{aligned}
> $$
>
> Pembaruan dengan $\eta(y-p)=0{,}5\times(0{,}42556)=0{,}21278$:
>
> $$
> \begin{aligned}
> w_0 &= 0{,}36249+(0{,}21278)(1) = 0{,}57527 \\
> w_1 &= 0{,}10000+(0{,}21278)(1) = 0{,}31278 \\
> w_2 &= -0{,}16249+(0{,}21278)(0) = -0{,}16249 \\
> w_3 &= -0{,}16249+(0{,}21278)(1) = 0{,}05029
> \end{aligned}
> $$
>
> **Tahap 3.** Instance 3: $x=(1,-1,-0{,}5,-1)$ dan $y=0$.
>
> Kombinasi linear dan probabilitas:
>
> $$
> \begin{aligned}
> z &= (0{,}57527)(1)+(0{,}31278)(-1) \\
> &\quad + (-0{,}16249)(-0{,}5)+(0{,}05029)(-1) \\
> &= 0{,}29345 \\
> p &= \frac{1}{1+e^{-(0{,}29345)}} = 0{,}57284
> \end{aligned}
> $$
>
> Pembaruan dengan $\eta(y-p)=0{,}5\times(-0{,}57284)=-0{,}28642$:
>
> $$
> \begin{aligned}
> w_0 &= 0{,}57527+(-0{,}28642)(1) = 0{,}28885 \\
> w_1 &= 0{,}31278+(-0{,}28642)(-1) = 0{,}59920 \\
> w_2 &= -0{,}16249+(-0{,}28642)(-0{,}5) = -0{,}01928 \\
> w_3 &= 0{,}05029+(-0{,}28642)(-1) = 0{,}33671
> \end{aligned}
> $$
>
> **(2)** Bobot akhir:
>
> $$
> (w_0,w_1,w_2,w_3)\approx(0{,}2889;\ 0{,}5992;\ -0{,}0193;\ 0{,}3367)
> $$
>
> Prediksi dengan bobot akhir (kelas 1 bila $p\ge 0{,}5$):
>
> Instance 1: $z=(0{,}2888)(1)+(0{,}5992)(1)+(-0{,}0193)(0)+(0{,}3367)(1)=1{,}2248$, sehingga $p=0{,}7729$ dan kelas 1 (kelas sebenarnya 1), benar.
>
> Instance 2: $z=(0{,}2888)(1)+(0{,}5992)(0)+(-0{,}0193)(-1)+(0{,}3367)(-1)=-0{,}0286$, sehingga $p=0{,}4929$ dan kelas 0 (kelas sebenarnya 1), salah.
>
> Instance 3: $z=(0{,}2888)(1)+(0{,}5992)(-1)+(-0{,}0193)(-0{,}5)+(0{,}3367)(-1)=-0{,}6374$, sehingga $p=0{,}3458$ dan kelas 0 (kelas sebenarnya 0), benar.
>
> $$
> \text{Akurasi}=\frac23\approx 66{,}7\%
> $$

#### Honors class dengan linear dan logistic regression

Ujian: Latihan

Dua model berikut dipakai untuk klasifikasi apakah siswa masuk honors class (1 bila ya, 0 bila tidak), dengan $x$ adalah nilai `write`. Model $\hat y=0{,}03x-1{,}35$ adalah linear regression dan model $\hat y=0{,}07x-4{,}85$ adalah logistic regression (nilai $\hat y$ berupa log odds). Tentukan apakah siswa dengan nilai `write` 65 masuk honors class.

Pada slide, label warna kedua persamaan tampak tertukar terhadap legenda grafiknya. Penugasan model di atas mengikuti grafik: titik linear pada $x=65$ berada sekitar 0,6, sedangkan titik logistic sekitar 0,47.

> [!example]- Jawaban
> **(a)** Linear regression.
>
> Rumus dan substitusi:
>
> $$
> \hat y=0{,}03(65)-1{,}35=0{,}60
> $$
>
> Aturan: kelas honors bila $\hat y>0{,}5$. Karena $0{,}60>0{,}5$, siswa diprediksi masuk honors.
>
> **(b)** Logistic regression.
>
> Rumus:
>
> $$
> p=\frac{1}{1+e^{-b^{T}x}}
> $$
>
> Substitusi dan hasil:
>
> $$
> \begin{aligned}
> b^{T}x &= 0{,}07(65)-4{,}85=-0{,}30 \\
> p &= \frac{1}{1+e^{0{,}30}}\approx 0{,}426
> \end{aligned}
> $$
>
> Karena $p<0{,}5$, siswa diprediksi tidak masuk honors.
>
> **(c)** Kedua model memberi keputusan berbeda untuk $x=65$.

#### Dua epoch training logistic regression

Ujian: Latihan

Seorang mahasiswa melatih Logistic Regression dengan stochastic gradient ascent untuk 2 iterasi (epoch). Bobot awal $w_0=w_1=w_2=1$ dengan nilai bias 1 (input $x_0=1$), dan learning rate $\eta=0{,}5$. Urutan instance hasil pemilihan acak adalah iterasi 1: 3, 1, 2; iterasi 2: 1, 3, 2. Tuliskan perhitungan lengkap dan bobot yang dihasilkan pada setiap iterasi.

| Instance | $x_1$ | $x_2$ | Kelas $y$ |
| --- | --- | --- | --- |
| 1 | 0,5 | 0 | -1 |
| 2 | 0 | -1 | 1 |
| 3 | 1 | -0,5 | 1 |

Soal menyebut bobot $w_0$ sampai $w_3$, tetapi hanya ada dua feature, sehingga model hanya memiliki $w_0$, $w_1$, $w_2$. Kelas $-1$ dipetakan ke 0 karena logistic regression pada materi memakai $y\in\{0,1\}$. Nilai antara dihitung dengan presisi penuh dan ditampilkan lima desimal, sehingga penjumlahan angka yang dibulatkan dapat berbeda pada digit terakhir.

> [!example]- Jawaban
> **(a)** Rumus.
>
> Untuk setiap instance dengan $x=(1,x_1,x_2)$:
>
> $$
> \begin{aligned}
> z &= w_0+w_1x_1+w_2x_2 \\
> p &= \frac{1}{1+e^{-z}} \\
> w_j &\leftarrow w_j+\eta\,(y-p)\,x_j
> \end{aligned}
> $$
>
> **(b)** Iterasi 1, instance 3: $x=(1,1,-0{,}5)$ dan $y=1$.
>
> $$
> \begin{aligned}
> z &= 1+1(1)+1(-0{,}5)=1{,}5 \\
> p &= \frac{1}{1+e^{-1{,}5}}=0{,}81757 \\
> y-p &= 0{,}18243
> \end{aligned}
> $$
>
> Pembaruan dengan $\eta(y-p)=0{,}5\times 0{,}18243=0{,}09121$:
>
> $$
> \begin{aligned}
> w_0 &= 1+0{,}09121(1)=1{,}09121 \\
> w_1 &= 1+0{,}09121(1)=1{,}09121 \\
> w_2 &= 1+0{,}09121(-0{,}5)=0{,}95439
> \end{aligned}
> $$
>
> **(c)** Iterasi 1, instance 1: $x=(1,0{,}5,0)$ dan $y=0$.
>
> $$
> \begin{aligned}
> z &= 1{,}09121+1{,}09121(0{,}5)+0{,}95439(0)=1{,}63682 \\
> p &= \frac{1}{1+e^{-1{,}63682}}=0{,}83710 \\
> y-p &= -0{,}83710
> \end{aligned}
> $$
>
> Pembaruan dengan $\eta(y-p)=-0{,}41855$:
>
> $$
> \begin{aligned}
> w_0 &= 1{,}09121-0{,}41855(1)=0{,}67266 \\
> w_1 &= 1{,}09121-0{,}41855(0{,}5)=0{,}88194 \\
> w_2 &= 0{,}95439-0{,}41855(0)=0{,}95439
> \end{aligned}
> $$
>
> **(d)** Iterasi 1, instance 2: $x=(1,0,-1)$ dan $y=1$.
>
> $$
> \begin{aligned}
> z &= 0{,}67266+0{,}88194(0)+0{,}95439(-1)=-0{,}28173 \\
> p &= \frac{1}{1+e^{0{,}28173}}=0{,}43003 \\
> y-p &= 0{,}56997
> \end{aligned}
> $$
>
> Pembaruan dengan $\eta(y-p)=0{,}28499$:
>
> $$
> \begin{aligned}
> w_0 &= 0{,}67266+0{,}28499(1)=0{,}95765 \\
> w_1 &= 0{,}88194+0{,}28499(0)=0{,}88194 \\
> w_2 &= 0{,}95439+0{,}28499(-1)=0{,}66941
> \end{aligned}
> $$
>
> Bobot akhir iterasi 1:
>
> $$
> (w_0,w_1,w_2)\approx(0{,}9576;\ 0{,}8819;\ 0{,}6694)
> $$
>
> **(e)** Iterasi 2, instance 1: $x=(1,0{,}5,0)$ dan $y=0$.
>
> $$
> \begin{aligned}
> z &= 0{,}95765+0{,}88194(0{,}5)+0=1{,}39862 \\
> p &= 0{,}80196,\qquad y-p=-0{,}80196 \\
> w_0 &= 0{,}95765-0{,}40098(1)=0{,}55667 \\
> w_1 &= 0{,}88194-0{,}40098(0{,}5)=0{,}68145 \\
> w_2 &= 0{,}66941
> \end{aligned}
> $$
>
> **(f)** Iterasi 2, instance 3: $x=(1,1,-0{,}5)$ dan $y=1$.
>
> $$
> \begin{aligned}
> z &= 0{,}55667+0{,}68145(1)+0{,}66941(-0{,}5)=0{,}90341 \\
> p &= 0{,}71165,\qquad y-p=0{,}28835 \\
> w_0 &= 0{,}55667+0{,}14418(1)=0{,}70084 \\
> w_1 &= 0{,}68145+0{,}14418(1)=0{,}82562 \\
> w_2 &= 0{,}66941+0{,}14418(-0{,}5)=0{,}59732
> \end{aligned}
> $$
>
> **(g)** Iterasi 2, instance 2: $x=(1,0,-1)$ dan $y=1$.
>
> $$
> \begin{aligned}
> z &= 0{,}70084+0+0{,}59732(-1)=0{,}10352 \\
> p &= 0{,}52586,\qquad y-p=0{,}47414 \\
> w_0 &= 0{,}70084+0{,}23707(1)=0{,}93791 \\
> w_1 &= 0{,}82562+0=0{,}82562 \\
> w_2 &= 0{,}59732+0{,}23707(-1)=0{,}36025
> \end{aligned}
> $$
>
> Bobot akhir iterasi 2:
>
> $$
> (w_0,w_1,w_2)\approx(0{,}9379;\ 0{,}8256;\ 0{,}3602)
> $$

#### Prediksi dan akurasi setelah dua epoch

Ujian: Latihan

Logistic regression dilatih dengan stochastic gradient ascent selama 2 iterasi (epoch) pada data berikut. Kelas $-1$ dipetakan ke 0, dan nilai bias adalah 1 (input $x_0=1$).

| Instance | $x_1$ | $x_2$ | Kelas $y$ |
| --- | --- | --- | --- |
| 1 | 0,5 | 0 | -1 |
| 2 | 0 | -1 | 1 |
| 3 | 1 | -0,5 | 1 |

Bobot akhir iterasi 2 adalah $(w_0,w_1,w_2)\approx(0{,}9379;\ 0{,}8256;\ 0{,}3602)$.

Tentukan hasil prediksi kelas untuk setiap instance dengan bobot akhir iterasi 2, lalu hitung akurasi hasil pelatihan.

> [!example]- Jawaban
> **(a)** Rumus.
>
> $$
> z=w_0+w_1x_1+w_2x_2,\qquad p=\frac{1}{1+e^{-z}},\qquad \text{kelas}=\begin{cases}1 & p\ge 0{,}5\\ 0 & p<0{,}5\end{cases}
> $$
>
> **(b)** Prediksi tiap instance dengan $(w_0,w_1,w_2)=(0{,}9379;\ 0{,}8256;\ 0{,}3602)$.
>
> $$
> \begin{aligned}
> \text{Instance 1: } z &= 0{,}9379+0{,}8256(0{,}5)=1{,}3507 \\
> p &= 0{,}794 \Rightarrow \text{kelas }1 \\
> \text{Instance 2: } z &= 0{,}9379+0{,}3602(-1)=0{,}5777 \\
> p &= 0{,}640 \Rightarrow \text{kelas }1 \\
> \text{Instance 3: } z &= 0{,}9379+0{,}8256-0{,}3602(0{,}5)=1{,}5834 \\
> p &= 0{,}830 \Rightarrow \text{kelas }1
> \end{aligned}
> $$
>
> **(c)** Akurasi.
>
> Kelas sebenarnya adalah 0, 1, 1 (instance 1 berkelas $-1$ yang dipetakan ke 0). Instance 1 salah, sedangkan instance 2 dan 3 benar.
>
> $$
> \text{Akurasi}=\frac{2}{3}\approx 66{,}7\%
> $$
>
> Seluruh instance diprediksi kelas 1, sehingga model belum memisahkan kelas $-1$ setelah dua epoch.

#### Least squares dan ukuran evaluasinya

Ujian: Latihan

Data latih: $(1,2)$, $(2,3)$, $(3,5)$, $(4,4)$, $(5,6)$. (a) Tentukan $b_0$ dan $b_1$ dengan least squares. (b) Hitung MAE, MSE, dan $R^2$ pada data latih. (c) Prediksi $y$ untuk $x=6$.

> [!example]- Jawaban
> **(a)** Parameter least squares.
>
> Rumus:
>
> $$
> b_1=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2},\qquad b_0=\bar y-b_1\bar x
> $$
>
> Rata-rata: $\bar x=3$ dan $\bar y=4$.
>
> Substitusi:
>
> $$
> \begin{aligned}
> \sum(x_i-\bar x)(y_i-\bar y) &= (-2)(-2)+(-1)(-1)+0(1) \\
> &\quad+1(0)+2(2)=9 \\
> \sum(x_i-\bar x)^2 &= 4+1+0+1+4=10 \\
> b_1 &= 9/10=0{,}9 \\
> b_0 &= 4-0{,}9(3)=1{,}3
> \end{aligned}
> $$
>
> Model: $\hat y=1{,}3+0{,}9x$.
>
> **(b)** Ukuran evaluasi.
>
> Prediksi berturut-turut 2,2; 3,1; 4,0; 4,9; 5,8. Residual $e_i=y_i-\hat y_i$ berturut-turut $-0{,}2$; $-0{,}1$; $1{,}0$; $-0{,}9$; $0{,}2$.
>
> Rumus dan substitusi:
>
> $$
> \begin{aligned}
> MAE &= \tfrac15(0{,}2+0{,}1+1{,}0+0{,}9+0{,}2)=0{,}48 \\
> MSE &= \tfrac15(0{,}04+0{,}01+1+0{,}81+0{,}04)=0{,}38 \\
> SST &= \sum(y_i-\bar y)^2=4+1+1+0+4=10 \\
> R^2 &= 1-\frac{SSE}{SST}=1-\frac{1{,}9}{10}=0{,}81
> \end{aligned}
> $$
>
> **(c)** Prediksi.
>
> $$
> \hat y(6)=1{,}3+0{,}9(6)=6{,}7
> $$

#### Slope sebagai covariance per variance dan evaluasi pada data uji

Ujian: Latihan

Data latih: $(2,4)$, $(4,6)$, $(6,10)$, $(8,12)$. Data uji: $(3,5)$ dan $(7,11)$. (a) Hitung $b_1=\sigma_{XY}/\sigma_X^2$ dan $b_0$. (b) Hitung MAE dan MSE pada data uji. (c) Mengapa evaluasi dilakukan pada data uji?

> [!example]- Jawaban
> **(a)** Parameter.
>
> Rata-rata: $\bar x=5$ dan $\bar y=8$. Simpangan $x$: $-3,-1,1,3$. Simpangan $y$: $-4,-2,2,4$.
>
> Substitusi (pembagi $n$ sama pada pembilang dan penyebut sehingga saling meniadakan):
>
> $$
> \begin{aligned}
> b_1 &= \frac{\sigma_{XY}}{\sigma_X^2}=\frac{12+2+2+12}{9+1+1+9}=\frac{28}{20}=1{,}4 \\
> b_0 &= 8-1{,}4(5)=1
> \end{aligned}
> $$
>
> Model: $\hat y=1+1{,}4x$.
>
> **(b)** Evaluasi pada data uji.
>
> Prediksi: $\hat y(3)=5{,}2$ dan $\hat y(7)=10{,}8$. Residual: $-0{,}2$ dan $0{,}2$.
>
> $$
> \begin{aligned}
> MAE &= \tfrac12(0{,}2+0{,}2)=0{,}2 \\
> MSE &= \tfrac12(0{,}04+0{,}04)=0{,}04
> \end{aligned}
> $$
>
> **(c)** Alasan.
>
> Parameter dipilih agar SSE pada data latih minimal, sehingga galat pada data latih cenderung terlalu optimistis.
>
> Data uji yang tidak ikut melatih model menilai prediksi pada data baru.

#### Klasifikasi kelulusan dengan linear regression

Ujian: Latihan

Data latih jam belajar $x$ dan kelulusan $y$ (1 lulus, 0 tidak): $(1,0)$, $(2,0)$, $(3,1)$, $(4,1)$. (a) Bangun model linear regression. (b) Dengan aturan "kelas 1 bila $\hat y>0{,}5$", tuliskan discriminant function $g(x)$ dan decision surface-nya. (c) Klasifikasikan $x=2{,}7$ dan jelaskan masalah nilai $\hat y$ untuk $x=0$.

> [!example]- Jawaban
> **(a)** Model.
>
> Rata-rata: $\bar x=2{,}5$ dan $\bar y=0{,}5$.
>
> $$
> \begin{aligned}
> b_1 &= \frac{(-1{,}5)(-0{,}5)+(-0{,}5)(-0{,}5)+(0{,}5)(0{,}5)+(1{,}5)(0{,}5)}{2{,}25+0{,}25+0{,}25+2{,}25} \\
> &= \frac{2}{5}=0{,}4 \\
> b_0 &= 0{,}5-0{,}4(2{,}5)=-0{,}5
> \end{aligned}
> $$
>
> Model: $\hat y=-0{,}5+0{,}4x$.
>
> **(b)** Discriminant function.
>
> $$
> g(x)=\hat y-0{,}5=-1+0{,}4x
> $$
>
> Kelas 1 bila $g(x)>0$ dan kelas 0 bila $g(x)<0$. Decision surface adalah $g(x)=0$, yaitu $x=2{,}5$.
>
> **(c)** Prediksi dan keterbatasan.
>
> $\hat y(2{,}7)=0{,}58>0{,}5$, sehingga kelas 1.
>
> $\hat y(0)=-0{,}5$ berada di luar rentang 0 sampai 1, sehingga keluaran linear regression tidak dapat dibaca sebagai probabilitas.
>
> Inilah alasan logistic regression memakai fungsi logistic.

#### Dua iterasi gradient descent

Ujian: Latihan

Data latih: $(1,2)$, $(2,3)$, $(3,5)$, $(4,4)$, $(5,6)$. Parameter dicari dengan gradient descent pada $J=MSE$. Mulai dari $b_0=b_1=0$ dengan learning rate $\eta=0{,}05$. Hitung $b_0$ dan $b_1$ setelah dua iterasi, lalu bandingkan dengan solusi analitik.

> [!example]- Jawaban
> **(a)** Rumus pembaruan.
>
> $$
> \frac{\partial J}{\partial b_0}=-\frac2n\sum e_i,\qquad \frac{\partial J}{\partial b_1}=-\frac2n\sum e_ix_i,\qquad b_j\leftarrow b_j-\eta\frac{\partial J}{\partial b_j}
> $$
>
> **(b)** Iterasi 1.
>
> Dengan $b_0=b_1=0$, residual sama dengan $y$: $\sum e_i=20$ dan $\sum e_ix_i=2+6+15+16+30=69$.
>
> $$
> \begin{aligned}
> \frac{\partial J}{\partial b_0} &= -\tfrac25(20)=-8 \\
> \frac{\partial J}{\partial b_1} &= -\tfrac25(69)=-27{,}6 \\
> b_0 &= 0-0{,}05(-8)=0{,}4 \\
> b_1 &= 0-0{,}05(-27{,}6)=1{,}38
> \end{aligned}
> $$
>
> **(c)** Iterasi 2.
>
> Prediksi $0{,}4+1{,}38x$: 1,78; 3,16; 4,54; 5,92; 7,30. Residual: 0,22; $-0{,}16$; 0,46; $-1{,}92$; $-1{,}30$.
>
> $$
> \begin{aligned}
> \sum e_i &= -2{,}70,\qquad \sum e_ix_i=-12{,}90 \\
> \frac{\partial J}{\partial b_0} &= -\tfrac25(-2{,}70)=1{,}08 \\
> \frac{\partial J}{\partial b_1} &= -\tfrac25(-12{,}90)=5{,}16 \\
> b_0 &= 0{,}4-0{,}05(1{,}08)=0{,}346 \\
> b_1 &= 1{,}38-0{,}05(5{,}16)=1{,}122
> \end{aligned}
> $$
>
> **(d)** Perbandingan.
>
> Solusi analitik adalah $b_0=1{,}3$ dan $b_1=0{,}9$.
>
> Setelah dua iterasi, parameter belum konvergen; iterasi berikutnya terus mendekati solusi tersebut bila $\eta$ cukup kecil.

#### Pengaruh pencilan pada least squares

Ujian: Latihan

Data: $(1,1)$, $(2,2)$, $(3,3)$, $(4,4)$, $(5,15)$. (a) Hitung model least squares. (b) Hitung MAE, MSE, dan $R^2$. (c) Bandingkan dengan model bila titik terakhir adalah $(5,5)$.

> [!example]- Jawaban
> **(a)** Model.
>
> Rata-rata: $\bar x=3$ dan $\bar y=5$. Simpangan $y$: $-4,-3,-2,-1,10$.
>
> $$
> \begin{aligned}
> b_1 &= \frac{(-2)(-4)+(-1)(-3)+0+1(-1)+2(10)}{10}=\frac{30}{10}=3 \\
> b_0 &= 5-3(3)=-4
> \end{aligned}
> $$
>
> **(b)** Evaluasi.
>
> Prediksi $-4+3x$: $-1,2,5,8,11$. Residual: $2,0,-2,-4,4$.
>
> $$
> \begin{aligned}
> MAE &= \tfrac15(2+0+2+4+4)=2{,}4 \\
> MSE &= \tfrac15(4+0+4+16+16)=8 \\
> R^2 &= 1-\frac{40}{130}\approx 0{,}692
> \end{aligned}
> $$
>
> **(c)** Perbandingan.
>
> Dengan $(5,5)$, semua titik terletak pada $\hat y=x$, sehingga $b_0=0$, $b_1=1$, dan $R^2=1$.
>
> Satu pencilan mengubah slope dari 1 menjadi 3, karena least squares mengkuadratkan residual dan memberi bobot besar pada galat yang besar.

#### Membaca model logistic regression

Ujian: Latihan

Model logistic regression memiliki $b=(b_0,b_1,b_2)=(-1,2,-1)$. (a) Hitung $p=P(y=1\mid x)$ dan kelas untuk $x=(1,0)$, $x=(0,1)$, dan $x=(0{,}5;0)$. (b) Tafsirkan koefisien $b_1=2$.

> [!example]- Jawaban
> **(a)** Probabilitas dan kelas.
>
> Rumus:
>
> $$
> z=b_0+b_1x_1+b_2x_2,\qquad p=\frac{1}{1+e^{-z}}
> $$
>
> Substitusi:
>
> $$
> \begin{aligned}
> x=(1,0):\ z &= -1+2=1, & p &\approx 0{,}731 \\
> x=(0,1):\ z &= -1-1=-2, & p &\approx 0{,}119 \\
> x=(0{,}5;0):\ z &= -1+1=0, & p &= 0{,}5
> \end{aligned}
> $$
>
> Aturan kelas 1 bila $p\ge 0{,}5$, sehingga kelasnya berturut-turut 1, 0, dan 1. Titik ketiga tepat berada pada decision surface $z=0$.
>
> **(b)** Tafsiran koefisien.
>
> Kenaikan satu unit $x_1$ menaikkan log odds $\log\frac{p}{1-p}$ sebesar 2. Odds dikalikan $e^2\approx 7{,}39$.

#### Pengaruh urutan contoh dan skala feature pada training

Ujian: Latihan

Data $D=\{\langle[52,41],0\rangle,\langle[62,58],1\rangle\}$, $b=[0,0,0]$, $\eta=0{,}1$, dan satu epoch. (a) Latih dengan urutan $\langle[62,58],1\rangle$ lalu $\langle[52,41],0\rangle$, lalu hitung akurasi training. (b) Ulangi dengan urutan sebaliknya. (c) Apa yang dapat disimpulkan?

> [!example]- Jawaban
> **(a)** Urutan $[62,58]$ lalu $[52,41]$.
>
> Rumus pembaruan:
>
> $$
> b_j\leftarrow b_j+\eta\,(y_i-p_i)\,x_{ij}
> $$
>
> Contoh $[62,58]$: $z=0$, $p=0{,}5$.
>
> $$
> b=[0{,}05;\ 3{,}1;\ 2{,}9]
> $$
>
> Contoh $[52,41]$: $z=0{,}05+161{,}2+118{,}9$ sangat besar, sehingga $p\approx 1$.
>
> $$
> b=[0{,}05-0{,}1;\ 3{,}1-5{,}2;\ 2{,}9-4{,}1]=[-0{,}05;\ -2{,}1;\ -1{,}2]
> $$
>
> Prediksi akhir: kedua contoh memberi $z$ sangat negatif, sehingga keduanya kelas 0. Akurasi training $1/2$.
>
> **(b)** Urutan $[52,41]$ lalu $[62,58]$.
>
> Contoh $[52,41]$: $z=0$, $p=0{,}5$, $y=0$.
>
> $$
> b=[-0{,}05;\ -2{,}6;\ -2{,}05]
> $$
>
> Contoh $[62,58]$: $z$ sangat negatif, $p\approx 0$, $y=1$.
>
> $$
> b=[0{,}05;\ 3{,}6;\ 3{,}75]
> $$
>
> Prediksi akhir: kedua contoh memberi $z$ sangat positif, sehingga keduanya kelas 1. Akurasi training juga $1/2$.
>
> **(c)** Kesimpulan.
>
> Urutan contoh mengubah bobot akhir.
>
> Feature berskala puluhan dengan $\eta=0{,}1$ membuat setiap langkah melompat jauh, sehingga satu epoch belum memisahkan kedua kelas.

## Latihan Support Vector Machine

### Pilihan ganda

#### Margin, slack, dan kernel SVM

Ujian: UAS 2024/2025

Jawab empat soal berikut.

1. Pernyataan yang benar mengenai SVM: (a) mencari bidang pemisah minimal; (b) mencari vektor normal terbesar yang meminimalkan margin; (c) menggunakan optimasi kuadratik untuk mendapatkan margin maksimal; (d) mencari garis pemisah yang pertama ditemukan.
2. Persamaan SVM linear dan non-linear, kecuali: (a) memakai bias $b$; (b) mencari margin terbesar; (c) memiliki batasan nilai $\alpha$ yang sama; (d) jumlah $\alpha_iy_i$ harus nol.
3. Pernyataan benar tentang slack: (a) slack antara 0 dan 1 berarti data berada pada zona margin violation; (b) slack lebih dari 1 berarti data terklasifikasi benar; (c) slack menunjukkan kesalahan penentuan support vector; (d) slack 0 berarti data bukan support vector.
4. Yang bukan kernel SVM: (a) logarithmic; (b) polynomial; (c) sigmoid; (d) RBF.

> [!example]- Jawaban
> **(1)**
>
> Jawaban (c), karena SVM memaksimalkan margin melalui quadratic programming.
>
> **(2)**
>
> Jawaban (c). SVM untuk data terpisah linear hanya mensyaratkan $\alpha_i\ge0$, sedangkan soft margin mensyaratkan $0\le\alpha_i\le C$.
>
> **(3)**
>
> Jawaban (a). Titik dengan $0<\xi<1$ masuk ke dalam margin tetapi masih di sisi yang benar.
>
> Slack lebih dari 1 berarti salah klasifikasi, dan titik dengan slack 0 tetap dapat menjadi support vector bila tepat di bidang pembatas.
>
> **(4)**
>
> Jawaban (a), logarithmic bukan kernel SVM yang umum.

#### Tujuan SVM, soft margin, kernel, dan one-vs-one

Ujian: UAS 2025/2026

Jawab lima soal berikut.

1. Tujuan utama SVM pada klasifikasi biner: (A) meminimalkan jumlah support vector; (B) mencari fungsi dengan error kuadrat terkecil; (C) mencari garis yang melewati sebanyak mungkin titik; (D) mencari hyperplane yang memaksimalkan margin antara dua kelas.
2. Pada soft margin SVM, titik dengan slack $\varepsilon>1$ berarti: (A) di luar margin dan benar; (B) tepat di margin; (C) di sisi salah hyperplane; (D) tidak memengaruhi fungsi objektif.
3. Perbedaan utama SVM linear dan non-linear: (A) linear hanya dua kelas; (B) dan (C) linear tidak memakai slack variable, non-linear memakai slack variable; (D) linear selalu lebih akurat.
4. Fungsi yang merupakan linear kernel: (A) $\exp(-\gamma\|x_i-x_j\|^2)$; (B) $(\gamma x_i^Tx_j+r)^p$; (C) $\tanh(\gamma x_i^Tx_j+r)$; (D) $x_i^Tx_j$.
5. Banyak model one-vs-one untuk $K$ kelas: (A) $K$; (B) $K-1$; (C) $K(K-1)/2$; (D) $2K$.

> [!example]- Jawaban
> **(1)**
>
> Jawaban (D).
>
> **(2)**
>
> Jawaban (C), karena $\xi>1$ berarti $y_if(x_i)<0$.
>
> **(3)**
>
> Jawaban (B), yang tertulis sama dengan (C) di bundel. Pilihan ini mengikuti materi bahwa slack muncul pada data yang tidak terpisah linear.
>
> **(4)**
>
> Jawaban (D). Pilihan (A) adalah Gaussian, (B) polynomial, dan (C) sigmoid.
>
> **(5)**
>
> Jawaban (C).

### Esai

#### SVM linear pada data transaksi

Ujian: UAS 2024/2025

Data transaksi memakai fitur kategori dominan ($x_3$) dan kategori nominal ($x_5$) dengan label $y$.

| Data | $x_3$ | $x_5$ | $y$ |
| --- | --- | --- | --- |
| t001 | 3 | 5 | 1 |
| t002 | 4 | 7 | 1 |
| t003 | 6 | 1 | -1 |
| t004 | 7 | 6 | 1 |
| t005 | 12 | 4 | -1 |
| t006 | 8 | 3 | -1 |

QP solver memberi support vector t003, t004, dan t006. Hitung (a) nilai $\alpha$, (b) bias, dan (c) prediksi t007 $(3,2)$ dan t008 $(7,1)$.

> [!example]- Jawaban
> **(a)**
>
> Rumus untuk setiap support vector $i$, ditambah kendala jumlah:
>
> $$
> \sum_j\alpha_jy_j\,x_j^Tx_i+b=y_i,\qquad \sum_j\alpha_jy_j=0
> $$
>
> Hasil kali dalam: $x_3^Tx_3=37$, $x_3^Tx_4=48$, $x_3^Tx_6=51$, $x_4^Tx_4=85$, $x_4^Tx_6=74$, $x_6^Tx_6=73$.
>
> Substitusi dengan $a=\alpha_{t003}$, $c=\alpha_{t004}$, $e=\alpha_{t006}$:
>
> $$
> \begin{aligned}
> -37a+48c-51e+b&=-1\\
> -48a+85c-74e+b&=1\\
> -51a+74c-73e+b&=-1\\
> -a+c-e&=0
> \end{aligned}
> $$
>
> Hasil: $a=-0{,}125$, $c=0{,}25$, $e=0{,}375$.
>
> Nilai $\alpha_{t003}$ negatif melanggar syarat $\alpha\ge0$, sehingga t003 sebenarnya bukan support vector yang sah.
>
> Tuliskan catatan ini bila diminta di ujian.
>
> **(b)**
>
> Dari sistem yang sama, $b=1{,}5$, dan bobotnya:
>
> $$
> w=\sum_j\alpha_jy_jx_j=(-0{,}5;\ 0{,}5)
> $$
>
> Pemeriksaan: $f(t003)=-3+0{,}5+1{,}5=-1$, $f(t004)=-3{,}5+3+1{,}5=1$, $f(t006)=-4+1{,}5+1{,}5=-1$.
>
> **(c)**
>
> $$
> f(t007)=-0{,}5(3)+0{,}5(2)+1{,}5=1>0
> $$
>
> $$
> f(t008)=-0{,}5(7)+0{,}5(1)+1{,}5=-1{,}5<0
> $$
>
> Hasil: t007 berkelas 1 dan t008 berkelas -1.

#### One-against-one dan one-against-all pada tiga kelas

Ujian: UAS 2024/2025

Dataset berisi D1 $(2,3)$ dan D2 $(1,1)$ kelas A, D3 $(4,5)$ dan D4 $(5,3)$ kelas B, serta D5 $(7,8)$ dan D6 $(6,7)$ kelas C. Jelaskan banyak model dan cara prediksi untuk (a) one-against-one dan (b) one-against-all.

> [!example]- Jawaban
> **(a)**
>
> One-against-one membangun $k(k-1)/2=3$ model, yaitu A lawan B, A lawan C, dan B lawan C.
>
> Setiap model hanya dilatih dengan data dua kelasnya, misalnya model A lawan B memakai D1 sampai D4.
>
> Data baru diuji pada ketiga model, lalu kelas dengan suara terbanyak dipilih.
>
> **(b)**
>
> One-against-all membangun $k=3$ model, yaitu A lawan bukan A, B lawan bukan B, dan C lawan bukan C.
>
> Setiap model dilatih dengan keenam data, dan data baru diberi kelas dengan nilai $f_i(x)$ terbesar.

#### Nilai alpha dan bias pada data kelulusan

Ujian: UAS 2025/2026

Data berikut memakai kernel linear dengan $x_1$ = JamBelajar dan $x_2$ = SkorLatihan.

| Data | $x_1$ | $x_2$ | Lulus |
| --- | --- | --- | --- |
| d1 | 4 | 2 | +1 |
| d2 | 2 | 1 | +1 |
| d3 | 1 | 2 | +1 |
| d4 | 1 | 0 | -1 |
| d5 | 0 | 1 | -1 |
| d6 | 1 | 1 | -1 |

Support vector-nya d2, d3, dan d6. Hitung $\alpha$ setiap support vector dan bias.

> [!example]- Jawaban
> Rumus:
>
> $$
> \sum_j\alpha_jy_j\,x_j^Tx_i+b=y_i,\qquad \alpha_2+\alpha_3-\alpha_6=0
> $$
>
> Hasil kali dalam: $x_2^Tx_2=5$, $x_2^Tx_3=4$, $x_2^Tx_6=3$, $x_3^Tx_3=5$, $x_3^Tx_6=3$, $x_6^Tx_6=2$.
>
> Substitusi:
>
> $$
> \begin{aligned}
> 5\alpha_2+4\alpha_3-3\alpha_6+b&=1\\
> 4\alpha_2+5\alpha_3-3\alpha_6+b&=1\\
> 3\alpha_2+3\alpha_3-2\alpha_6+b&=-1
> \end{aligned}
> $$
>
> Langkah: dua persamaan pertama memberi $\alpha_2=\alpha_3=a$, lalu kendala jumlah memberi $\alpha_6=2a$.
>
> $$
> \begin{aligned}
> 3a+b&=1\\
> 2a+b&=-1
> \end{aligned}
> $$
>
> Hasil: $a=2$ dan $b=-5$, sehingga $\alpha_2=\alpha_3=2$ dan $\alpha_6=4$.
>
> Pemeriksaan: $w=2(2,1)+2(1,2)-4(1,1)=(2,2)$, sehingga $f(d2)=6-5=1$, $f(d6)=4-5=-1$, dan $f(d1)=12-5=7$.

#### Bidang pemisah dari dua titik data

Ujian: Latihan

Diberikan $x_1=(3,1)$ berkelas $+1$ dan $x_2=(1,1)$ berkelas $-1$. Tentukan $\alpha$, $w$, $b$, persamaan bidang pemisah, margin, lalu klasifikasikan titik $(2{,}5;\,5)$.

> [!example]- Jawaban
> **(a)**
>
> Langkah: dua titik berbeda kelas pasti keduanya support vector, dan kendala $\sum_i\alpha_iy_i=0$ memberi $\alpha_1=\alpha_2=\alpha$.
>
> $$
> w=\alpha_1y_1x_1+\alpha_2y_2x_2=\alpha(x_1-x_2)=\alpha(2,0)
> $$
>
> **(b)**
>
> Langkah: kedua titik memenuhi syarat support vector.
>
> $$
> \begin{aligned}
> w^Tx_1+b&=3w_1+b=1\\
> w^Tx_2+b&=w_1+b=-1
> \end{aligned}
> $$
>
> Hasil: $w_1=1$ dan $b=-2$, sehingga $w=(1,0)$ dan $\alpha=0{,}5$.
>
> **(c)**
>
> Bidang pemisah $x_1-2=0$, dan margin $2/\|w\|=2$.
>
> **(d)**
>
> Substitusi titik $(2{,}5;\,5)$:
>
> $$
> f=2{,}5-2=0{,}5>0
> $$
>
> Hasil: titik masuk kelas $+1$.

#### Pengaruh C dan pemetaan fitur

Ujian: Latihan

Jelaskan efek menaikkan $C$ dari 0,1 menjadi 1000 terhadap margin dan risiko overfitting. Kemudian, untuk kelas A dengan $x=1,5$ dan kelas B dengan $x=2,3,4$, cari $\varphi(x)$ agar data terpisah linear dan tentukan batasnya.

> [!example]- Jawaban
> **(a)**
>
> $C$ besar menghukum pelanggaran margin dengan keras, sehingga margin menyempit, hampir tidak ada titik di dalam margin, dan risiko overfitting naik.
>
> **(b)**
>
> Pilih pemetaan berikut.
>
> $$
> \varphi(x)=\left(x,(x-3)^2\right)
> $$
>
> Hasil: A menjadi $(1,4)$ dan $(5,4)$, sedangkan B menjadi $(2,1)$, $(3,0)$, dan $(4,1)$. Batas $(x-3)^2=2{,}5$ memisahkan keduanya secara linear.
>
> Pemetaan lain yang memisahkan data juga benar.

#### Banyak model biner untuk lima kelas

Ujian: Latihan

Klasifikasi lima kelas diselesaikan dengan multi-class SVM. Berapa banyak model biner pada one-against-all dan one-against-one?

> [!example]- Jawaban
> Rumus one-against-one:
>
> $$
> \frac{k(k-1)}{2}=\frac{5\cdot4}{2}=10
> $$
>
> Hasil: one-against-all memerlukan 5 model dan one-against-one memerlukan 10 model.

#### Margin dan klasifikasi satu titik

Ujian: Latihan

Diketahui $w=(2,-1)$ dan $b=1$. Hitung margin dan kelas titik $(0,3)$.

> [!example]- Jawaban
> Rumus:
>
> $$
> m=\frac{2}{\|w\|}=\frac{2}{\sqrt5}\approx0{,}894
> $$
>
> Substitusi titik:
>
> $$
> f(0,3)=2(0)-3+1=-2<0
> $$
>
> Hasil: titik masuk kelas $-1$.

#### Menghapus titik yang bukan support vector

Ujian: Latihan

Mengapa menghapus data latih yang bukan support vector tidak mengubah model SVM?

> [!example]- Jawaban
> Data yang bukan support vector memiliki $\alpha_i=0$, sehingga tidak muncul dalam $w=\sum_i\alpha_iy_ix_i$ maupun dalam $f(x)$.

## Latihan Pengukuran Kinerja Model

### Pilihan ganda

#### Jenis skema validasi

Ujian: UAS 2024/2025

Berikut merupakan skema validasi dalam eksperimen pembelajaran mesin, kecuali: (a) bootstrapping validation; (b) boosting validation; (c) hold-out validation; (d) k-fold cross validation.

> [!example]- Jawaban
> Jawaban (b).
>
> Boosting adalah teknik ensemble, bukan skema validasi.

### Esai

#### Confusion matrix, akurasi, F1, dan ROC AUC

Ujian: UAS 2024/2025

Model Logistic Regression memberi prediksi peluang berikut untuk klasifikasi biner.

| Data | Target | Prediksi |
| --- | --- | --- |
| D1 | 1 | 0,8 |
| D2 | 0 | 0,6 |
| D3 | 1 | 0,4 |
| D4 | 0 | 0,2 |

Dengan threshold 0,5, tentukan (a) confusion matrix, (b) akurasi, (c) F1 kelas positif, dan (d) ROC AUC dengan threshold 0; 0,2; 0,4; 0,6; 0,8; 1,0.

> [!example]- Jawaban
> **(a)**
>
> Langkah: prediksi 1 jika peluang minimal 0,5.
>
> D1 menjadi TP, D2 menjadi FP, D3 menjadi FN, dan D4 menjadi TN.
>
> Hasil: $TP=1$, $FN=1$, $FP=1$, $TN=1$, yaitu pilihan (c).
>
> **(b)**
>
> $$
> \text{Akurasi}=\frac{TP+TN}{4}=\frac{2}{4}=50\%
> $$
>
> **(c)**
>
> $$
> P=\frac{1}{1+1}=0{,}5,\qquad R=\frac{1}{1+1}=0{,}5,\qquad F_1=\frac{2(0{,}5)(0{,}5)}{0{,}5+0{,}5}=0{,}5
> $$
>
> **(d)**
>
> Langkah: prediksi 1 jika peluang minimal threshold, lalu hitung TPR dan FPR.
>
> | Threshold | TPR | FPR |
> | --- | --- | --- |
> | 0 | 1 | 1 |
> | 0,2 | 1 | 1 |
> | 0,4 | 1 | 0,5 |
> | 0,6 | 0,5 | 0,5 |
> | 0,8 | 0,5 | 0 |
> | 1,0 | 0 | 0 |
>
> Titik kurva adalah $(0,0)$, $(0;0{,}5)$, $(0{,}5;0{,}5)$, $(0{,}5;1)$, dan $(1,1)$.
>
> Luas di bawah kurva:
>
> $$
> AUC=0{,}5\times0{,}5+0{,}5\times1=0{,}75
> $$
>
> Pemeriksaan: dari empat pasangan positif dan negatif, tiga pasangan memberi skor positif lebih tinggi, sehingga $AUC=3/4$.

#### Kinerja Naive Bayes, decision tree, dan perceptron

Ujian: UAS 2017/2018; Materi lain: Decision Tree, Bayesian Network dan Naive Bayes

Model Naive Bayes: prior kelas $-1$ adalah $1/4$ dan kelas $1$ adalah $3/4$ (kelas default). Untuk kelas $-1$: $P(A_1=-1)=1$, $P(A_2=1)=1$, $P(A_3=1)=1$, dan peluang nilai lainnya 0. Untuk kelas $1$: $P(A_1=1)=1$, $P(A_2=-1)=1/3$, $P(A_2=1)=2/3$, $P(A_3=-1)=2/3$, $P(A_3=1)=1/3$.

Decision tree: $A_1=-1$ memberi $-1$, dan $A_1=1$ memberi $1$. Single perceptron: bias 0,2 serta bobot 0,2; $-0{,}2$; $-0{,}2$.

Data uji $(A_1,A_2,A_3,kelas)$: $(-1,-1,-1,1)$, $(-1,1,1,-1)$, $(1,1,-1,-1)$. Hitung accuracy, precision, dan recall kelas 1 setiap model.

> [!example]- Jawaban
> Asumsi: perceptron memberi kelas $1$ bila net lebih besar dari nol.
>
> **Naive Bayes**
>
> Data pertama bernilai nol pada kedua kelas, sehingga masuk kelas default 1. Data kedua diprediksi $-1$ dan data ketiga diprediksi $1$.
>
> **Decision tree**
>
> Prediksinya $-1$, $-1$, dan $1$.
>
> **Perceptron**
>
> Nilai net adalah 0,4; $-0{,}4$; dan 0,4, sehingga prediksinya $1$, $-1$, $1$.
>
> **Metrik**
>
> | Model | Accuracy | Precision | Recall |
> | --- | --- | --- | --- |
> | Naive Bayes | 2/3 | 1/2 | 1 |
> | Decision tree | 1/3 | 0 | 0 |
> | Perceptron | 2/3 | 1/2 | 1 |

#### Metrik dari confusion matrix

Ujian: Latihan

Diketahui $TP=40$, $FP=10$, $FN=20$, dan $TN=130$. Hitung akurasi, precision, recall, dan F1-score.

> [!example]- Jawaban
> **(a)**
>
> $$
> \text{Akurasi}=\frac{40+130}{200}=0{,}85
> $$
>
> **(b)**
>
> $$
> \text{Precision}=\frac{40}{40+10}=0{,}80
> $$
>
> **(c)**
>
> $$
> \text{Recall}=\frac{40}{40+20}\approx0{,}667
> $$
>
> **(d)**
>
> $$
> F_1=\frac{2(0{,}8)(0{,}667)}{0{,}8+0{,}667}\approx0{,}727
> $$

#### Uji McNemar untuk dua model

Ujian: Latihan

Dua model dibandingkan pada data yang sama. Model pertama benar dan model kedua salah pada 6 kasus, sedangkan kebalikannya terjadi pada 16 kasus. Apakah perbedaannya signifikan pada $\alpha=0{,}01$?

> [!example]- Jawaban
> Rumus:
>
> $$
> \chi^2=\frac{(b-c)^2}{b+c}
> $$
>
> Substitusi:
>
> $$
> \chi^2=\frac{(6-16)^2}{6+16}=4{,}55
> $$
>
> Hasil: $4{,}55\le6{,}635$, sehingga $H_0$ diterima dan perbedaannya tidak signifikan.

#### Threshold dengan biaya kesalahan berbeda

Ujian: Latihan

False positive dua kali lebih mahal daripada false negative. Berapa threshold peluang yang meminimalkan biaya harapan?

> [!example]- Jawaban
> Langkah: prediksi positif hanya bila biaya harapan false positive lebih kecil daripada biaya harapan false negative.
>
> $$
> 2(1-p)<p\iff p>\frac23
> $$
>
> Hasil: threshold naik dari 0,5 menjadi sekitar 0,667.

#### Akurasi pada data tidak seimbang

Ujian: Latihan

Pada populasi berisi 100 positif dan 900 negatif, classifier A mengenali semua positif tetapi hanya 30% negatif. Classifier B mengenali semua negatif tetapi hanya 30% positif. Hitung akurasi keduanya.

> [!example]- Jawaban
> **(a)**
>
> $$
> \text{Akurasi}_A=\frac{100+0{,}3\times900}{1000}=0{,}37
> $$
>
> **(b)**
>
> $$
> \text{Akurasi}_B=\frac{0{,}3\times100+900}{1000}=0{,}93
> $$

## Latihan Bayesian Network dan Naive Bayes

### Pilihan ganda

#### Perbandingan Naive Bayes dan Bayesian network

Ujian: UAS 2024/2025

Pernyataan yang benar mengenai Naive Bayes adalah: (a) Bayesian Network merupakan Naive Bayes dengan struktur dependensi yang khusus; (b) struktur Naive Bayes lebih kompleks daripada Bayesian Network; (c) ukuran distribusi probabilitas Naive Bayes lebih kecil daripada joint probabilities; (d) semua salah.

> [!example]- Jawaban
> Jawaban (c).
>
> Naive Bayes hanya menyimpan $P(C)$ dan $P(x_j\mid C)$, sehingga jumlah angkanya jauh lebih kecil daripada joint probability distribution penuh.
>
> Pilihan pertama terbalik, karena Naive Bayes yang merupakan Bayesian Network khusus.
>
> Pilihan kedua salah, karena struktur Naive Bayes paling sederhana.

#### Aturan prediksi Naive Bayes

Ujian: UAS 2024/2025

Model Naive Bayes biner berisi $P(kelas)$ dan $P(atribut\mid kelas)$ untuk dua atribut. Untuk data baru dengan atribut1 = A dan atribut2 = B, aturan prediksi mana yang benar? (a) kelas 0 jika perkalian likelihood kelas 0 lebih besar daripada perkalian likelihood kelas 1; (b) kelas 0 jika prior kelas 0 dikali likelihood kelas 0 lebih besar daripada likelihood kelas 1 tanpa prior; (c) kelas 1 jika prior kelas 0 dikali likelihood kelas 0 lebih kecil daripada prior kelas 1 dikali likelihood kelas 1; (d) kelas 1 jika prior kelas 0 dikali likelihood kelas 0 lebih kecil daripada likelihood kelas 1 tanpa prior.

> [!example]- Jawaban
> Jawaban (c).
>
> Aturan MAP membandingkan prior dikali likelihood pada kedua kelas secara setara:
>
> $$
> P(0)P(A\mid0)P(B\mid0)<P(1)P(A\mid1)P(B\mid1)\Rightarrow\text{kelas }1
> $$
>
> Pilihan lain membuang prior pada salah satu atau kedua sisi.

### Esai

#### Bayesian network penyakit X

Ujian: UTS 2024/2025

Penyakit $X$ disebabkan infeksi bakteri $b$ atau virus $v$, dan memunculkan gejala $g$. $P(b_3)=0{,}4$, $P(v_1)=0{,}1$, $P(v_2)=0{,}4$, $P(v_3)=0{,}5$, $P(x\mid b_3,v_1)=0{,}3$, $P(x\mid b_3,v_2)=0{,}9$, $P(x\mid b_3,v_3)=0{,}15$, $P(g_1\mid x)=0{,}25$, $P(g_1\mid\neg x)=0{,}05$.

**(a)** Gambarkan strukturnya.

**(b)** Tentukan koneksi bakteri, penyakit, dan gejala serta kapan d-separated.

**(c)** Apakah orang yang terpapar $b_3$ dan mengalami $g_1$ diprediksi sakit $X$?

> [!example]- Jawaban
> **(a)**
>
> Struktur: $b\to X\leftarrow v$ dan $X\to g$.
>
> **(b)**
>
> Serial. Bakteri dan gejala d-separated bila status $X$ diketahui.
>
> **(c)**
>
> Rumus:
>
> $$
> P(X,b_3,g_1)=P(g_1\mid X)P(b_3)\sum_v P(X\mid b_3,v)P(v)
> $$
>
> Substitusi:
>
> $$
> \begin{aligned}
> x&:\ 0{,}25(0{,}4)(0{,}465)=0{,}0465\\
> \neg x&:\ 0{,}05(0{,}4)(0{,}535)=0{,}0107
> \end{aligned}
> $$
>
> Setelah normalisasi, $P(x\mid b_3,g_1)\approx0{,}813$, sehingga orang tersebut diprediksi sakit.

#### Jenis keterhubungan pada network tingkat sakit dan flu

Ujian: UAS 2025/2026

Bayesian Network terdiri atas $D$ (tingkat sakit, $d_1$ sampai $d_4$, masing-masing 0,25), $H$ (hujan, $P(h_1)=0{,}7$), $F$ (flu, induk $D$ dan $H$), $B$ (batuk, induk $D$), dan $R$ (ke rumah sakit, induk $F$).

Tentukan jenis keterhubungan dan kapan d-separated untuk (a) D-F-H, (b) F-D-B, dan (c) R-F-H.

> [!example]- Jawaban
> **(a)**
>
> Converging $D\to F\leftarrow H$. $D$ dan $H$ d-separated selama $F$ dan keturunannya, yaitu $R$, tidak diketahui.
>
> **(b)**
>
> Diverging $F\leftarrow D\to B$. $F$ dan $B$ d-separated jika $D$ diketahui.
>
> **(c)**
>
> Serial $H\to F\to R$. $R$ dan $H$ d-separated jika $F$ diketahui.

#### Inferensi pada network tingkat sakit dan flu

Ujian: UAS 2025/2026

Bayesian Network terdiri atas $D$ (tingkat sakit, $d_1$ sampai $d_4$, masing-masing 0,25), $H$ (hujan, $P(h_1)=0{,}7$), $F$ (flu, induk $D$ dan $H$), $B$ (batuk, induk $D$), dan $R$ (ke rumah sakit, induk $F$).

| $P(F\mid D,H)$ | $f_1$ | $f_2$ | $f_3$ |
| --- | --- | --- | --- |
| $d_1,h_1$ | 0,4 | 0,5 | 0,1 |
| $d_1,h_2$ | 0,7 | 0,2 | 0,1 |
| $d_2,h_1$ | 0,4 | 0,4 | 0,1 |
| $d_2,h_2$ | 0,5 | 0,3 | 0,2 |
| $d_3,h_1$ | 0,3 | 0,6 | 0,2 |
| $d_3,h_2$ | 0,2 | 0,5 | 0,1 |
| $d_4,h_1$ | 0,1 | 0,2 | 0,7 |
| $d_4,h_2$ | 0,1 | 0,3 | 0,6 |

| $P(B\mid D)$ | $b_1$ | $b_2$ | $b_3$ |
| --- | --- | --- | --- |
| $d_1$ | 0,8 | 0,1 | 0,1 |
| $d_2$ | 0,6 | 0,2 | 0,2 |
| $d_3$ | 0,4 | 0,5 | 0,1 |
| $d_4$ | 0,2 | 0,3 | 0,5 |

$P(r_1\mid f_1)=0{,}1$, $P(r_1\mid f_2)=0{,}3$, dan $P(r_1\mid f_3)=0{,}6$.

Hitung (a) $P(r_2\mid f_3)$, (b) $P(b_1,f_1,h_1)$, dan (c) apakah seseorang harus ke rumah sakit jika $d_3$, $b_3$, dan $h_1$.

> [!example]- Jawaban
> **(a)**
>
> $$
> P(r_2\mid f_3)=1-P(r_1\mid f_3)=1-0{,}6=0{,}4
> $$
>
> **(b)**
>
> Rumus: marginalkan $D$.
>
> $$
> P(b_1,f_1,h_1)=\sum_dP(d)P(h_1)P(f_1\mid d,h_1)P(b_1\mid d)
> $$
>
> Substitusi:
>
> $$
> \begin{aligned}
> &0{,}25\cdot0{,}7\,(0{,}4\cdot0{,}8+0{,}4\cdot0{,}6+0{,}3\cdot0{,}4+0{,}1\cdot0{,}2) \\
> &\quad=0{,}175\cdot0{,}70=0{,}1225
> \end{aligned}
> $$
>
> **(c)**
>
> Langkah: $R$ hanya bergantung pada $F$, sehingga bukti $b_3$ tidak berpengaruh bila $d_3$ diketahui.
>
> $$
> \begin{aligned}
> P(r_1\mid d_3,h_1) &= \sum_fP(f\mid d_3,h_1)P(r_1\mid f) \\
> &= 0{,}3(0{,}1)+0{,}6(0{,}3)+0{,}2(0{,}6)=0{,}33
> \end{aligned}
> $$
>
> $$
> P(r_2\mid d_3,h_1)=0{,}3(0{,}9)+0{,}6(0{,}7)+0{,}2(0{,}4)=0{,}77
> $$
>
> Baris $d_3,h_1$ pada bundel berjumlah 1,1, sehingga setelah normalisasi $P(r_1)=0{,}33/1{,}1=0{,}30$.
>
> Hasil: $r_2$ lebih besar, sehingga orang tersebut tidak perlu ke rumah sakit.

#### Bayesian network keputusan perenang

Ujian: UAS 2021/2022

Perenang memutuskan berenang ($S$) berdasarkan cuaca ($C$) dan kondisi tubuh ($K$), dan cuaca juga memengaruhi kondisi tubuh. Diketahui $P(C=\text{baik})=0{,}2$, $P(K=\text{tidak baik}\mid C=\text{baik})=0{,}01$, dan $P(K=\text{tidak baik}\mid C=\text{tidak baik})=0{,}4$. Peluang berenang adalah 0 jika keduanya tidak baik, 0,6 jika hanya cuaca baik, 0,8 jika hanya tubuh baik, dan 0,99 jika keduanya baik.

Tentukan (a) struktur Bayesian Network, (b) apakah perenang berenang ketika cuaca baik, dan (c) peluang kondisi tubuh baik.

> [!example]- Jawaban
> **(a)**
>
> Struktur: $C\to K$, $C\to S$, dan $K\to S$. Simpul $C$ menyimpan $P(C)$, simpul $K$ menyimpan $P(K\mid C)$, dan simpul $S$ menyimpan $P(S\mid C,K)$.
>
> **(b)**
>
> Rumus: marginalkan $K$.
>
> $$
> \begin{aligned}
> P(S\mid C=b) &= P(S\mid b,K=b)P(K=b\mid b) \\
> &\quad+P(S\mid b,K=\neg b)P(K=\neg b\mid b)
> \end{aligned}
> $$
>
> Substitusi:
>
> $$
> 0{,}99\cdot0{,}99+0{,}6\cdot0{,}01=0{,}9861
> $$
>
> Hasil: peluang berenang lebih dari 0,5, sehingga perenang berenang.
>
> **(c)**
>
> $$
> \begin{aligned}
> P(K=b) &= P(K=b\mid C=b)P(C=b) \\
> &\quad+P(K=b\mid C=\neg b)P(C=\neg b) \\
> &= 0{,}99\cdot0{,}2+0{,}6\cdot0{,}8=0{,}678
> \end{aligned}
> $$

#### Naive Bayes pada feature simbolik

Ujian: UAS 2021/2022

Dataset 14 data memiliki empat attribute dan kelas T atau F, seperti tabel berikut.

| Data | Atr1 | Atr2 | Atr3 | Atr4 | Kelas |
| --- | --- | --- | --- | --- | --- |
| 1 | v1-1 | v2-1 | v3-2 | v4-1 | T |
| 2 | v1-1 | v2-1 | v3-2 | v4-2 | F |
| 3 | v1-1 | v2-1 | v3-1 | v4-1 | F |
| 4 | v1-1 | v2-1 | v3-1 | v4-2 | F |
| 5 | v1-1 | v2-2 | v3-2 | v4-2 | F |
| 6 | v1-1 | v2-2 | v3-1 | v4-1 | F |
| 7 | v1-1 | v2-2 | v3-1 | v4-2 | F |
| 8 | v1-2 | v2-1 | v3-2 | v4-1 | T |
| 9 | v1-2 | v2-1 | v3-2 | v4-2 | F |
| 10 | v1-2 | v2-1 | v3-1 | v4-2 | F |
| 11 | v1-2 | v2-2 | v3-2 | v4-1 | T |
| 12 | v1-2 | v2-2 | v3-2 | v4-2 | F |
| 13 | v1-2 | v2-2 | v3-1 | v4-1 | F |
| 14 | v1-2 | v2-2 | v3-1 | v4-2 | F |

**(a)** Apa bentuk hypothesis Naive Bayes?

**(b)** Apakah ada $P(attribute\mid kelas)$ bernilai nol di antara $P(v3\text{-}1\mid T)$, $P(v3\text{-}1\mid F)$, $P(v4\text{-}1\mid F)$, dan $P(v4\text{-}2\mid T)$?

**(c)** Tentukan kelas query (v1-1, v2-2, v3-2, v4-1).

> [!example]- Jawaban
> **(a)**
>
> Tabel prior kelas dan conditional probability setiap nilai attribute untuk setiap kelas.
>
> **(b)**
>
> $P(v3\text{-}1\mid T)$ dan $P(v4\text{-}2\mid T)$ bernilai nol, karena ketiga data kelas T bernilai v3-2 dan v4-1.
>
> **(c)**
>
> Rumus:
>
> $$
> P(c)\prod_i P(a_i\mid c)
> $$
>
> Substitusi:
>
> $$
> \begin{aligned}
> T&:\ \tfrac{3}{14}\cdot\tfrac13\cdot\tfrac13\cdot1\cdot1\approx0{,}0238\\
> F&:\ \tfrac{11}{14}\cdot\tfrac6{11}\cdot\tfrac6{11}\cdot\tfrac4{11}\cdot\tfrac3{11}\approx0{,}0232
> \end{aligned}
> $$
>
> Hasil: prediksi T, berbeda dengan hasil 5-NN.

#### Naive Bayes dan 1-NN pada konsep tiga attribute

Ujian: UAS 2021/2022; Materi lain: k-Nearest Neighbor

Training data (A1, A2, A3, C): (L,M,M,Yes), (H,M,M,Yes), (M,M,M,No), (M,H,H,No). Tentukan kelas (L,H,M) dan (M,L,M) dengan Naive Bayes tanpa smoothing (seri menjadi No) dan dengan 1-NN berjarak banyaknya attribute berbeda.

> [!example]- Jawaban
> **Naive Bayes**
>
> Untuk (L,H,M), Yes bernilai nol karena H tidak pernah muncul pada A2 kelas Yes, dan No bernilai nol karena L tidak pernah muncul pada A1 kelas No.
>
> Untuk (M,L,M), kedua skor juga nol karena L tidak pernah muncul pada A2.
>
> Kedua data seri, sehingga keduanya diprediksi No.
>
> **1-NN**
>
> Tetangga terdekat (L,H,M) adalah (L,M,M) berjarak 1, sehingga prediksinya Yes.
>
> Tetangga terdekat (M,L,M) adalah (M,M,M) berjarak 1, sehingga prediksinya No.

#### Struktur Bayesian network ujian tulis dan tes minat

Ujian: UAS 2021/2022

Variabel biner: $A$ ujian tulis sulit, $B$ IQ tinggi, $C$ nilai ujian tulis tinggi, $D$ nilai tes minat tinggi. $C$ dipengaruhi $A$ dan $B$, sedangkan $D$ dipengaruhi $B$.

**(a)** Gambarkan struktur Bayesian network.

**(b)** Pernyataan peluang mana yang tidak diketahui dari cerita bila soal hanya memberi $P(c\mid \neg b,a)$, $P(c\mid b,\neg a)$, dan $P(c\mid\neg b,\neg a)$?

> [!example]- Jawaban
> **(a)**
>
> Struktur: $A\to C\leftarrow B\to D$.
>
> **(b)**
>
> $P(c\mid a,b)$ tidak diketahui.

#### Jenis koneksi, jumlah parameter, dan inferensi empat variabel

Ujian: UAS 2021/2022

Struktur: $A\to B$, $B\to C$, $B\to D$ dengan $P(a)=0{,}4$, $P(b\mid a)=0{,}8$, $P(b\mid\neg a)=0{,}5$, $P(c\mid b)=0{,}2$, $P(c\mid\neg b)=0{,}3$, $P(d\mid b)=0{,}8$, $P(d\mid\neg b)=0{,}5$.

**(a)** Apa jenis koneksi C-B-D?

**(b)** Berapa peluang yang diperlukan joint probability distribution penuh dan Bayesian network?

**(c)** Hitung $P(\neg c)$.

**(d)** Tentukan kelas $A$ bila diketahui $\neg c$ dan $d$.

> [!example]- Jawaban
> **(a)**
>
> Diverging.
>
> **(b)**
>
> Joint probability distribution penuh memiliki $2^4=16$ entri.
>
> Bayesian network memerlukan 7 angka bebas, atau 14 entri bila komplemennya ditulis.
>
> **(c)**
>
> $$
> P(b)=0{,}8(0{,}4)+0{,}5(0{,}6)=0{,}62
> $$
>
> $$
> P(\neg c)=0{,}8(0{,}62)+0{,}7(0{,}38)=0{,}762
> $$
>
> **(d)**
>
> Rumus:
>
> $$
> P(A,\neg c,d)=P(A)\sum_B P(B\mid A)P(\neg c\mid B)P(d\mid B)
> $$
>
> Substitusi:
>
> $$
> \begin{aligned}
> a&:\ 0{,}4\,[0{,}8(0{,}8)(0{,}8)+0{,}2(0{,}7)(0{,}5)]=0{,}2328\\
> \neg a&:\ 0{,}6\,[0{,}5(0{,}8)(0{,}8)+0{,}5(0{,}7)(0{,}5)]=0{,}2970
> \end{aligned}
> $$
>
> Hasil: $\neg a$, dengan $P(a\mid\neg c,d)\approx0{,}439$.
>
> Cetakan bundel menulis jawaban `a`; kemungkinan tanda negasinya hilang, karena hitungan menghasilkan $\neg a$.

#### Membangun struktur Bayesian network dari data

Ujian: UAS 2021/2022

Pernyataan apa yang benar tentang membangun struktur Bayesian network dari data?

> [!example]- Jawaban
> Urutan variabel sangat memengaruhi struktur yang dihasilkan.

#### Naive Bayes dan kNN pada data hobi

Ujian: UAS 2020/2021; Materi lain: k-Nearest Neighbor

Training data berisi data berikut.

| Data | Hobi | Umur | Pendidikan | Kelas |
| --- | --- | --- | --- | --- |
| 1 | nonton | remaja | sma | 1 |
| 2 | nonton | dewasa | s1 | 2 |
| 3 | nonton | dewasa | diploma | 3 |
| 4 | baca | dewasa | s1 | 3 |
| 5 | olahraga | dewasa-muda | s1 | 2 |
| 6 | olahraga | dewasa-muda | diploma | 3 |
| 7 | nonton | dewasa-muda | sma | 1 |
| 8 | olahraga | dewasa-muda | sma | 1 |
| 9 | baca | dewasa-muda | sma | 1 |
| 10 | nonton | dewasa-muda | s1 | 3 |
| 11 | baca | remaja | diploma | 1 |
| 12 | nonton | remaja | diploma | 2 |
| 13 | nonton | dewasa | sma | 3 |

Tentukan kelas (olahraga, dewasa, s1) dengan Naive Bayes dan kNN.

> [!example]- Jawaban
> **Naive Bayes**
>
> Kelas 1 bernilai nol karena tidak pernah berumur dewasa.
>
> $$
> \begin{aligned}
> 2&:\ \tfrac3{13}\cdot\tfrac13\cdot\tfrac13\cdot\tfrac23\approx0{,}0171\\
> 3&:\ \tfrac5{13}\cdot\tfrac15\cdot\tfrac35\cdot\tfrac25\approx0{,}0185
> \end{aligned}
> $$
>
> Hasil: kelas 3.
>
> **kNN**
>
> Distance adalah banyaknya attribute berbeda. Data 2, 4, dan 5 berjarak 1.
>
> Soal tidak menyebut $k$. Dengan $k=3$, kelasnya 2, 3, 2 sehingga prediksinya 2.
>
> Dengan $k=5$, data 3 dan 6 ikut masuk (data lebih awal didahulukan), sehingga prediksinya 3.

#### Bayesian network cita-cita

Ujian: UAS 2020/2021

$B$ berpikiran positif dengan $P(b)=0{,}9$. $A$ bekerja keras dipengaruhi $B$: $P(a\mid\neg b)=0{,}3$ dan $P(a\mid b)=0{,}99$. $C$ cita-cita tercapai dipengaruhi $A$ dan $B$: $P(c\mid a,b)=0{,}95$, $P(c\mid\neg a,\neg b)=0{,}45$, $P(c\mid a,\neg b)=0{,}75$, $P(c\mid\neg a,b)=0{,}5$.

**(a)** Tentukan jenis koneksi pada jalur A-B-C, A-C-B, dan B-A-C.

**(b)** Hitung $P(\neg b)$ dan $P(\neg a)$.

**(c)** Hitung $P(c\mid b)$.

> [!example]- Jawaban
> **(a)**
>
> A-B-C diverging, A-C-B converging, dan B-A-C serial.
>
> **(b)**
>
> $$
> P(\neg b)=1-0{,}9=0{,}1
> $$
>
> $$
> P(\neg a)=0{,}01(0{,}9)+0{,}7(0{,}1)=0{,}079
> $$
>
> **(c)**
>
> Rumus:
>
> $$
> P(c\mid b)=\sum_A P(c\mid A,b)P(A\mid b)
> $$
>
> Hasil:
>
> $$
> P(c\mid b)=0{,}95(0{,}99)+0{,}5(0{,}01)=0{,}9455
> $$

#### Naive Bayes pada frequency table buah

Ujian: UAS 2019/2020

Frequency table (Yellow, Sweet, Long, Total): Mangga (350, 450, 0, 650), Pisang (400, 300, 350, 400), Others (50, 100, 50, 150), total 1200 buah. Buah apa yang memiliki Yellow, Sweet, dan Long?

> [!example]- Jawaban
> Rumus:
>
> $$
> P(buah)\,P(Yellow\mid buah)\,P(Sweet\mid buah)\,P(Long\mid buah)
> $$
>
> Mangga bernilai nol karena tidak pernah Long.
>
> $$
> \begin{aligned}
> Pisang&:\ \tfrac{400}{1200}\cdot1\cdot0{,}75\cdot0{,}875\approx0{,}2188\\
> Others&:\ \tfrac{150}{1200}\cdot\tfrac13\cdot\tfrac23\cdot\tfrac13\approx0{,}0093
> \end{aligned}
> $$
>
> Hasil: Pisang.

#### Bayesian network tujuh variabel

Ujian: UAS 2019/2020

Struktur: $A\to B$, $A\to C$, $A\to D\leftarrow E$, $D\to F$, $D\to G$. $P(a)=0{,}05$, $P(e)=0{,}2$, $P(d\mid a,e)=0{,}99$, $P(d\mid\neg a,e)=0{,}7$, $P(d\mid a,\neg e)=0{,}9$, $P(d\mid\neg a,\neg e)=0{,}0001$, $P(g\mid d)=0{,}6$, $P(g\mid\neg d)=0{,}001$.

**(a)** Apakah $C$ dan $E$ d-separated bila $F$ diketahui?

**(b)** Tuliskan formula $P(a,\neg b,c,d,f,\neg g)$.

**(c)** Hitung $P(d)$.

**(d)** Hitung $P(g)$.

> [!example]- Jawaban
> **(a)**
>
> Tidak, keduanya d-connected. Jalur C-A-D-E melewati collider $D$, dan $F$ sebagai keturunan $D$ diketahui, sehingga jalur terbuka.
>
> **(b)**
>
> Variabel $E$ tidak disebut, sehingga dimarginalkan.
>
> $$
> P(a)P(\neg b\mid a)P(c\mid a)P(f\mid d)P(\neg g\mid d)\sum_E P(E)P(d\mid a,E)
> $$
>
> **(c)**
>
> $$
> \begin{aligned}
> P(d)&=0{,}05(0{,}2)(0{,}99)+0{,}95(0{,}2)(0{,}7)\\
> &\quad+0{,}05(0{,}8)(0{,}9)+0{,}95(0{,}8)(0{,}0001)\\
> &=0{,}178976
> \end{aligned}
> $$
>
> **(d)**
>
> $$
> P(g)=0{,}6(0{,}178976)+0{,}001(0{,}821024)\approx0{,}1082
> $$

#### Bayesian network penyakit dan paparan kimia

Ujian: UAS 2017/2018

Paparan kimia $C$ ($P(c)=0{,}03$) menyebabkan penyakit $D$: $P(d\mid c)=0{,}8$ dan $P(d\mid\neg c)=0{,}001$. Komplikasi $A$ disebabkan $D$ dan penyakit $B$ ($P(b)=0{,}1$): $P(a\mid d,\neg b)=0{,}6$, $P(a\mid\neg d,b)=0{,}6$, $P(a\mid d,b)=0{,}9$, $P(a\mid\neg d,\neg b)=0{,}02$.

**(a)** Gambarkan strukturnya.

**(b)** Tentukan jenis koneksi dan kondisi conditional independence.

**(c)** Hitung $P(d,\neg c,b)$.

> [!example]- Jawaban
> **(a)**
>
> Struktur: $C\to D\to A\leftarrow B$.
>
> **(b)**
>
> C-D-A serial, sehingga $C$ dan $A$ independen bila $D$ diketahui.
>
> D-A-B converging, sehingga $D$ dan $B$ independen bila $A$ tidak diketahui.
>
> **(c)**
>
> $B$ independen terhadap $C$ dan $D$ selama $A$ tidak diketahui.
>
> $$
> P(d,\neg c,b)=P(\neg c)P(d\mid\neg c)P(b)
> $$
>
> $$
> P(d,\neg c,b)=0{,}97(0{,}001)(0{,}1)=0{,}000097
> $$

#### Bayesian network rumput basah

Ujian: UAS 2015/2016

Hujan $R$ memiliki $P(r)=0{,}2$ dan memengaruhi sprinkler $S$: $P(s\mid r)=0{,}01$ dan $P(s\mid\neg r)=0{,}4$. Halaman basah $W$: $P(w\mid\neg r,\neg s)=0$, $P(w\mid r,\neg s)=0{,}8$, $P(w\mid\neg r,s)=0{,}9$, $P(w\mid r,s)=0{,}99$.

**(a)** Gambarkan strukturnya.

**(b)** Hitung $P(s)$.

**(c)** Apakah $S$ conditionally independent terhadap $R$ bila $W$ diketahui?

**(d)** Hitung $P(w)$.

**(e)** Hitung $P(r\mid w)$.

> [!example]- Jawaban
> **(a)**
>
> Busur: $R\to S$, $R\to W$, dan $S\to W$.
>
> **(b)**
>
> $$
> P(s)=0{,}01(0{,}2)+0{,}4(0{,}8)=0{,}322
> $$
>
> **(c)**
>
> Tidak. $R$ dan $S$ terhubung langsung, dan $W$ adalah anak bersama keduanya.
>
> **(d)**
>
> $$
> \begin{aligned}
> P(w)&=0{,}2(0{,}01)(0{,}99)+0{,}2(0{,}99)(0{,}8)+0{,}8(0{,}4)(0{,}9)+0\\
> &=0{,}00198+0{,}1584+0{,}288=0{,}44838
> \end{aligned}
> $$
>
> **(e)**
>
> $$
> P(r\mid w)=\frac{0{,}00198+0{,}1584}{0{,}44838}\approx0{,}358
> $$

#### Independensi pada koneksi serial

Ujian: Latihan

Pada struktur $A\to B\to C$, apakah $A$ dan $C$ independen jika $B$ tidak diketahui?

> [!example]- Jawaban
> Tidak. Koneksi serial menjadi independen hanya jika $B$ diketahui.

#### Posterior dari satu feature

Ujian: Latihan

Dua kelas memiliki prior 0,5. Diketahui $P(f=1\mid c_1)=0{,}8$ dan $P(f=1\mid c_2)=0{,}3$. Bila teramati $f=1$, hitung posterior $c_1$.

> [!example]- Jawaban
> Rumus:
>
> $$
> P(c_1\mid f)=\frac{P(f\mid c_1)P(c_1)}{P(f\mid c_1)P(c_1)+P(f\mid c_2)P(c_2)}
> $$
>
> Substitusi:
>
> $$
> P(c_1\mid f)=\frac{0{,}4}{0{,}4+0{,}15}\approx0{,}727
> $$

#### Banyak parameter Naive Bayes dan JPD penuh

Ujian: Latihan

Berapa banyak parameter bebas Naive Bayes untuk 10 feature biner dan kelas biner, dibandingkan dengan joint probability distribution penuh?

> [!example]- Jawaban
> Langkah: prior memerlukan 1 parameter bebas, dan setiap feature memerlukan 2 peluang bersyarat bebas.
>
> $$
> 1+10\times2=21
> $$
>
> Hasil: Naive Bayes memerlukan 21 parameter, sedangkan JPD penuh memerlukan $2^{11}-1=2047$.

#### Peluang gabungan dengan chain rule

Ujian: Latihan

Bayesian network klasifikasi ikan memiliki kelas $X$ (salmon $x_1$ atau sea bass $x_2$). Induknya adalah musim $A$ ($a_1$ sampai $a_4$, masing-masing 0,25) dan wilayah $B$ dengan $P(b_1)=0{,}6$ dan $P(b_2)=0{,}4$. Anaknya adalah kecerahan $C$ dan ketebalan $D$.

| $P(x_1\mid A,B)$ | $a_1$ | $a_2$ | $a_3$ | $a_4$ |
| --- | --- | --- | --- | --- |
| $b_1$ | 0,3 | 0,6 | 0,4 | 0,2 |
| $b_2$ | 0,7 | 0,8 | 0,1 | 0,3 |

| Kelas | $P(c_1\mid X)$ | $P(c_2\mid X)$ | $P(c_3\mid X)$ | $P(d_1\mid X)$ |
| --- | --- | --- | --- | --- |
| $x_1$ | 0,6 | 0,2 | 0,2 | 0,3 |
| $x_2$ | 0,2 | 0,3 | 0,5 | 0,6 |

Dengan CPT tersebut, hitung $P(a_3,b_1,x_2,c_3,d_2)$.

> [!example]- Jawaban
> Rumus:
>
> $$
> P(a_3)P(b_1)P(x_2\mid a_3,b_1)P(c_3\mid x_2)P(d_2\mid x_2)
> $$
>
> Substitusi dari CPT, dengan $P(x_2\mid a_3,b_1)=1-0{,}4$ dan $P(d_2\mid x_2)=1-0{,}6$:
>
> $$
> 0{,}25\cdot0{,}6\cdot0{,}6\cdot0{,}5\cdot0{,}4=0{,}018
> $$
>
> Slide menuliskan 0,012. Periksa kembali CPT pada slide bila hasilnya berbeda.

## Latihan Clustering

### Pilihan ganda

#### Kegunaan dan istilah clustering

Ujian: UAS 2024/2025

**(a)** Manakah yang bukan kegunaan clustering: memvalidasi hipotesis dengan data berlabel, mengelompokkan data menurut kesamaan, menemukan pola pada data tanpa label, atau segmentasi pelanggan?

**(b)** Apa istilah untuk pengelompokan yang membuat setiap data hanya menjadi anggota satu cluster?

**(c)** Apa kelemahan utama hierarchical clustering?

**(d)** Apa arti silhouette score yang mendekati 1?

> [!example]- Jawaban
> **(a)**
>
> Memvalidasi hipotesis dengan data berlabel, karena clustering bekerja tanpa label.
>
> **(b)**
>
> Hard clustering.
>
> **(c)**
>
> Kompleksitas komputasinya tinggi untuk dataset besar.
>
> **(d)**
>
> Titik data dikelompokkan dengan baik di dalam cluster-nya.

#### Pernyataan tentang agglomerative clustering

Ujian: UAS 2024/2025

Manakah pernyataan yang salah: (i) iterasi pertama memiliki cluster sebanyak jumlah data; (ii) untuk $n$ data, jumlah perhitungan distance pada iterasi pertama sama dengan $n^2-n$; (iii) setiap iterasi menghitung ulang distance untuk semua cluster; (iv) iterasi berlanjut sampai semua data berada dalam satu cluster.

> [!example]- Jawaban
> Pernyataan (iii) adalah jawaban yang paling kuat. Setelah penggabungan, hanya distance antara cluster baru dan cluster lain yang perlu diperbarui.
>
> Pernyataan (ii) juga dapat diperdebatkan, karena pasangan unik hanya berjumlah:
>
> $$
> \frac{n(n-1)}{2}
> $$
>
> Nilai $n^2-n$ benar hanya bila kedua arah pasangan dihitung terpisah. Bundel tidak menandai kunci untuk soal ini.

### Esai

#### Matriks distance delapan titik

Ujian: UAS 2024/2025

Delapan data memiliki `Atr1` bernilai 1 dan `Atr2` sebagai berikut: A=1, B=2, C=3, D=10, E=23, F=24, G=25, H=35. Tuliskan rumus distance Euclidean A dan B, lalu lengkapi matriks distance.

> [!example]- Jawaban
> Rumus:
>
> $$
> d(A,B)=\sqrt{(1-1)^2+(1-2)^2}=1
> $$
>
> Karena `Atr1` sama untuk semua data, distance sama dengan selisih mutlak `Atr2`.
>
> Matriks:
>
> | | A | B | C | D | E | F | G | H |
> | --- | --- | --- | --- | --- | --- | --- | --- | --- |
> | A | 0 | 1 | 2 | 9 | 22 | 23 | 24 | 34 |
> | B | 1 | 0 | 1 | 8 | 21 | 22 | 23 | 33 |
> | C | 2 | 1 | 0 | 7 | 20 | 21 | 22 | 32 |
> | D | 9 | 8 | 7 | 0 | 13 | 14 | 15 | 25 |
> | E | 22 | 21 | 20 | 13 | 0 | 1 | 2 | 12 |
> | F | 23 | 22 | 21 | 14 | 1 | 0 | 1 | 11 |
> | G | 24 | 23 | 22 | 15 | 2 | 1 | 0 | 10 |
> | H | 34 | 33 | 32 | 25 | 12 | 11 | 10 | 0 |

#### DBSCAN pada delapan titik

Ujian: UAS 2024/2025

Delapan data memiliki `Atr1` bernilai 1 dan `Atr2` sebagai berikut: A=1, B=2, C=3, D=10, E=23, F=24, G=25, H=35.

Lakukan DBSCAN dengan $\varepsilon=1$ dan $MinPts=3$. Tuliskan lingkungan, jenis titik, dan cluster.

> [!example]- Jawaban
> Aturan: titik itu sendiri ikut dihitung, sehingga core point memerlukan sedikitnya tiga anggota lingkungan.
>
> | Titik | Lingkungan | Jenis |
> | --- | --- | --- |
> | A | A, B | border |
> | B | A, B, C | core |
> | C | B, C | border |
> | D | D | noise |
> | E | E, F | border |
> | F | E, F, G | core |
> | G | F, G | border |
> | H | H | noise |
>
> Hasil: cluster pertama berisi A, B, C; cluster kedua berisi E, F, G; D dan H adalah outlier.

#### K-Means pada delapan titik

Ujian: UAS 2024/2025

Delapan data memiliki `Atr1` bernilai 1 dan `Atr2` sebagai berikut: A=1, B=2, C=3, D=10, E=23, F=24, G=25, H=35.

Lakukan K-Means dengan $k=2$, centroid awal B dan F, distance Euclidean, dan maksimum tiga iterasi.

> [!example]- Jawaban
> **Iterasi pertama**
>
> Centroid awal adalah B$(1,2)$ dan F$(1,24)$. A, B, C, D lebih dekat ke B, sedangkan E, F, G, H lebih dekat ke F.
>
> Centroid baru:
>
> $$
> \begin{aligned}
> c_1&=\left(1,\tfrac{1+2+3+10}{4}\right)=(1,\,4)\\
> c_2&=\left(1,\tfrac{23+24+25+35}{4}\right)=(1,\,26{,}75)
> \end{aligned}
> $$
>
> **Iterasi kedua**
>
> | Titik | Distance ke $c_1$ | Distance ke $c_2$ | Cluster |
> | --- | --- | --- | --- |
> | A | 3 | 25,75 | pertama |
> | B | 2 | 24,75 | pertama |
> | C | 1 | 23,75 | pertama |
> | D | 6 | 16,75 | pertama |
> | E | 19 | 3,75 | kedua |
> | F | 20 | 2,75 | kedua |
> | G | 21 | 1,75 | kedua |
> | H | 31 | 8,25 | kedua |
>
> Keanggotaan tidak berubah, sehingga K-Means konvergen pada iterasi kedua. Iterasi ketiga tidak diperlukan.

#### DBSCAN dan purity dari matriks distance

Ujian: UAS 2025/2026

Matriks distance delapan titik beserta labelnya diberikan berikut. Terapkan DBSCAN dengan $\varepsilon=0{,}2$ dan $MinPts=3$, lalu hitung purity. Noise dianggap satu cluster tersendiri.

| | A | B | C | D | E | F | G | H | Label |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | 0 | 1 | 1,41 | 8,60 | 9,22 | 99,09 | 1 | 1 | Z |
| B | 1 | 0 | 1 | 7,81 | 8,49 | 87,32 | 1,41 | 2 | Z |
| C | 1,41 | 1 | 0 | 7,28 | 8,06 | 86,62 | 1 | 2,24 | Y |
| D | 8,60 | 7,81 | 7,28 | 0 | 1 | 74,53 | 8,06 | 9,22 | X |
| E | 9,22 | 8,49 | 8,06 | 1 | 0 | 73,81 | 8,6 | 9,89 | X |
| F | 99,09 | 87,32 | 86,62 | 74,53 | 73,81 | 0 | 87,68 | 89,22 | W |
| G | 1 | 1,41 | 1 | 8,06 | 8,6 | 87,68 | 0 | 1,41 | Y |
| H | 1 | 2 | 2,24 | 9,22 | 9,89 | 89,22 | 1,41 | 0 | Z |

> [!example]- Jawaban
> **(a)**
>
> Distance terkecil antartitik berbeda adalah 1, lebih besar dari 0,2. Jadi lingkungan setiap titik hanya berisi dirinya sendiri.
>
> **(b)**
>
> Tidak ada core point, sehingga tidak ada cluster dan kedelapan titik adalah noise.
>
> **(c)**
>
> Noise menjadi satu cluster dengan komposisi Z tiga, Y dua, X dua, dan W satu.
>
> $$
> Purity=\frac{3}{8}=0{,}375
> $$

> [!warning]- Catatan nilai Eps
> Nilai 0,2 membuat soal menjadi sangat sederhana, sehingga mungkin terdapat salah ketik. Ikuti angka pada lembar soal, kecuali pengawas meralatnya.
>
> Sebagai variasi latihan, $\varepsilon=1$ menghasilkan cluster A, B, C, G, H dan noise D, E, F.
>
> Purity cluster tersebut adalah $3/5$, purity cluster noise adalah $2/3$, dan purity keseluruhannya:
>
> $$
> Purity=\frac{3+2}{8}=0{,}625
> $$

#### K-Means empat titik dan pernyataan tentang purity

Ujian: UAS 2021/2022

Data: A$(3,2)$, B$(4,2)$, C$(1,4)$, D$(5,4)$. Lakukan K-Means dengan $k=2$, seed B untuk $C_1$ dan C untuk $C_2$, serta distance Euclidean.

**(a)** Apa isi cluster pada iterasi pertama?

**(b)** Pada iterasi ke berapa proses berhenti?

**(c)** Di mana centroid akhir?

**(d)** Pernyataan mana tentang purity yang pasti benar?

**(e)** Pernyataan mana tentang K-Means yang benar: memakai data berlabel, $k$ bermakna terkecil adalah 1, dapat berhenti pada iterasi maksimum, WSS besar berarti baik, atau purity selalu dapat dihitung?

> [!example]- Jawaban
> **(a)**
>
> Distance A ke B adalah 1 dan ke C adalah 2,83. Distance D ke B adalah 2,24 dan ke C adalah 4.
>
> Hasil: $C_1=\{A,B,D\}$ dan $C_2=\{C\}$.
>
> **(b)**
>
> Pada iterasi kedua keanggotaan tidak berubah, sehingga proses berhenti pada iterasi 2.
>
> **(c)**
>
> Rumus centroid adalah mean anggota:
>
> $$
> c_1=\left(\tfrac{3+4+5}{3},\tfrac{2+2+4}{3}\right)\approx(4,\;2{,}67)
> $$
>
> Cluster kedua hanya berisi C, sehingga $c_2=(1,4)$.
>
> **(d)**
>
> $C_2$ memiliki purity sempurna, karena cluster dengan satu anggota selalu bernilai 1.
>
> Tabel label kelas tidak tercantum pada sumber, sehingga pernyataan lain tidak dapat diperiksa.
>
> **(e)**
>
> K-Means dapat berhenti saat iterasi maksimum tercapai.

#### Centroid dan iterasi kedua K-Means tiga cluster

Ujian: UAS 2021/2022

Pengelompokan awal tujuh data adalah $C_1=\{(2,2),(4,4),(6,6)\}$, $C_2=\{(0,4),(4,0)\}$, dan $C_3=\{(5,5),(9,9)\}$. Distance yang dipakai adalah Manhattan, dan data yang seri dimasukkan ke cluster bernomor lebih tinggi. Tentukan centroid setiap cluster dan hasil pengelompokan pada iterasi kedua.

> [!example]- Jawaban
> Centroid adalah mean anggota:
>
> $$
> c_1=(4,4),\qquad c_2=(2,2),\qquad c_3=(7,7)
> $$
>
> Rumus distance:
>
> $$
> d(p,c)=\sum_i |p_i-c_i|
> $$
>
> | Data | ke $c_1$ | ke $c_2$ | ke $c_3$ | Cluster |
> | --- | --- | --- | --- | --- |
> | $(2,2)$ | 4 | 0 | 10 | kedua |
> | $(0,4)$ | 4 | 4 | 10 | kedua (seri, nomor lebih tinggi) |
> | $(4,0)$ | 4 | 4 | 10 | kedua (seri, nomor lebih tinggi) |
> | $(4,4)$ | 0 | 4 | 6 | pertama |
> | $(5,5)$ | 2 | 6 | 4 | pertama |
> | $(6,6)$ | 4 | 8 | 2 | ketiga |
> | $(9,9)$ | 10 | 14 | 4 | ketiga |
>
> Hasil iterasi kedua: $C_1=\{(4,4),(5,5)\}$, $C_2=\{(2,2),(0,4),(4,0)\}$, dan $C_3=\{(6,6),(9,9)\}$.

#### Dua iterasi K-Means pada empat attribute

Ujian: UAS 2020/2021

Data: A$(1,2,3,4)$, B$(3,2,3,1)$, C$(1,4,3,3)$, D$(2,2,5,4)$, E$(5,4,3,2)$. Lakukan K-Means dengan dua cluster, seed A dan E, distance Euclidean, selama dua iterasi.

> [!example]- Jawaban
> Rumus:
>
> $$
> d(x,y)=\sqrt{\sum_i (x_i-y_i)^2}
> $$
>
> **Iterasi pertama**
>
> | Data | ke A | ke E | Cluster |
> | --- | --- | --- | --- |
> | A | 0 | 4,90 | pertama |
> | B | 3,61 | 3,00 | kedua |
> | C | 2,24 | 4,12 | pertama |
> | D | 2,24 | 4,58 | pertama |
> | E | 4,90 | 0 | kedua |
>
> Centroid baru adalah mean anggota:
>
> $$
> \begin{aligned}
> c_1&=\left(\tfrac43,\tfrac83,\tfrac{11}{3},\tfrac{11}{3}\right)\\
> c_2&=(4,\;3,\;3,\;1{,}5)
> \end{aligned}
> $$
>
> **Iterasi kedua**
>
> | Data | ke $c_1$ | ke $c_2$ | Cluster |
> | --- | --- | --- | --- |
> | A | 1,05 | 4,03 | pertama |
> | B | 3,28 | 1,50 | kedua |
> | C | 1,67 | 3,50 | pertama |
> | D | 1,67 | 3,91 | pertama |
> | E | 4,30 | 1,50 | kedua |
>
> Hasil: cluster pertama A, C, D dan cluster kedua B, E. Keanggotaan tidak berubah, sehingga sudah konvergen.

#### Algoritma, kelemahan, dan evaluasi K-Means

Ujian: UAS 2017/2018

**(a)** Tuliskan algoritma K-Means secara lengkap.

**(b)** Jelaskan kelemahan K-Means.

**(c)** Jelaskan cara mengevaluasi kualitas cluster beserta formulanya.

> [!example]- Jawaban
> **(a)**
>
> 1. Pilih $k$ objek sebagai pusat awal.
> 2. Tetapkan setiap objek ke pusat terdekat.
> 3. Hitung ulang pusat sebagai mean anggota.
> 4. Ulangi dua langkah terakhir sampai keanggotaan stabil atau iterasi maksimum tercapai.
>
> **(b)**
>
> Nilai $k$ harus ditentukan, hasil bergantung pada pusat awal dan dapat berhenti di optimum lokal.
>
> Selain itu, mean sensitif terhadap outlier dan hanya terdefinisi untuk data numerik.
>
> **(c)**
>
> Internal measure, misalnya WSS dan silhouette:
>
> $$
> WSS=\sum_i\sum_{x\in C_i}(x-m_i)^2
> $$
>
> $$
> s=\frac{b-a}{\max(a,b)}
> $$
>
> External measure bila label tersedia, misalnya purity:
>
> $$
> Purity=\frac1n\sum_i\max_j n_{ij}
> $$

#### Proses K-Means serta arti accuracy dan purity

Ujian: UAS 2015/2016; Materi lain: Pengukuran Kinerja Model

**(a)** Proses utama pembelajaran K-Means adalah apa?

**(b)** Apa yang diukur oleh accuracy dan purity?

> [!example]- Jawaban
> **(a)**
>
> Menetapkan setiap data ke centroid terdekat dan memperbarui centroid secara berulang sampai stabil.
>
> **(b)**
>
> Accuracy mengukur porsi prediksi klasifikasi yang benar, sedangkan purity mengukur porsi data yang termasuk kelas dominan pada cluster-nya.

#### Supervised, unsupervised, dan reinforcement learning

Ujian: UAS 2021/2022; Materi lain: Decision Tree

Jelaskan perbedaan supervised, unsupervised, dan reinforcement learning dari segi data dan cara belajar.

> [!example]- Jawaban
> | Jenis | Data | Cara belajar |
> | --- | --- | --- |
> | Supervised | pasangan input dan label | mencari fungsi yang memetakan input ke label |
> | Unsupervised | input tanpa label | menemukan struktur, misalnya cluster |
> | Reinforcement | reward atau punishment dari aksi | mencari aksi yang memaksimalkan reward |

#### K-Means dua cluster pada enam sampel

Ujian: UAS 2019/2020

Sampel (X, Y): 1 (185,72), 2 (170,56), 3 (168,60), 4 (179,68), 5 (182,72), 6 (188,77). Gunakan sampel 1 dan 2 sebagai centroid awal, distance Euclidean, sampai stabil.

> [!example]- Jawaban
> **Iterasi pertama**
>
> | Sampel | ke sampel 1 | ke sampel 2 | Cluster |
> | --- | --- | --- | --- |
> | 1 | 0 | 21,93 | pertama |
> | 2 | 21,93 | 0 | kedua |
> | 3 | 20,81 | 4,47 | kedua |
> | 4 | 7,21 | 15 | pertama |
> | 5 | 3 | 20 | pertama |
> | 6 | 5,83 | 27,66 | pertama |
>
> Centroid baru:
>
> $$
> c_1=(183{,}5;\,72{,}25),\qquad c_2=(169;\,58)
> $$
>
> **Iterasi kedua**
>
> | Sampel | ke $c_1$ | ke $c_2$ | Cluster |
> | --- | --- | --- | --- |
> | 1 | 1,52 | 21,26 | pertama |
> | 2 | 21,13 | 2,24 | kedua |
> | 3 | 19,76 | 2,24 | kedua |
> | 4 | 6,19 | 14,14 | pertama |
> | 5 | 1,52 | 19,10 | pertama |
> | 6 | 6,54 | 26,87 | pertama |
>
> Keanggotaan tidak berubah, sehingga hasilnya cluster pertama {1, 4, 5, 6} dan cluster kedua {2, 3}.

#### Dua sifat cluster yang baik

Ujian: Latihan

*Materi ini tidak masuk ke dalam UAS IF3170 Inteligensia Artifisial 2026/2027.*

Jelaskan intra-cluster similarity dan inter-cluster similarity yang diharapkan.

> [!example]- Jawaban
> Intra-cluster similarity harus tinggi dan inter-cluster similarity harus rendah.

#### Tahapan clustering

Ujian: Latihan

*Materi ini tidak masuk ke dalam UAS IF3170 Inteligensia Artifisial 2026/2027.*

Sebutkan tiga tahapan utama dan dua tahapan opsional clustering.

> [!example]- Jawaban
> Tahapan utama: feature selection atau extraction, penentuan ukuran similarity, dan grouping.
>
> Tahapan opsional: data abstraction dan assessment of output.

#### Kategori metode untuk dua cincin konsentris

Ujian: Latihan

*Materi ini tidak masuk ke dalam UAS IF3170 Inteligensia Artifisial 2026/2027.*

Data berbentuk dua cincin konsentris dengan sedikit noise. Kategori metode mana yang sesuai, dan mengapa?

> [!example]- Jawaban
> Density-based, misalnya DBSCAN, karena cluster mengikuti daerah padat dengan bentuk bebas dan noise dapat dipisahkan.

#### K-Means satu dimensi

Ujian: Latihan

Kelompokkan $\{2,4,10,12\}$ dengan $k=2$ dan pusat awal 4 dan 10.

> [!example]- Jawaban
> Penetapan pertama: 2 dan 4 ke pusat 4, sedangkan 10 dan 12 ke pusat 10.
>
> Pusat baru:
>
> $$
> c_1=3,\qquad c_2=11
> $$
>
> Penetapan berikutnya tidak berubah, sehingga hasilnya $\{2,4\}$ dan $\{10,12\}$.

#### Outlier pada mean dan medoid

Ujian: Latihan

*Materi ini tidak masuk ke dalam UAS IF3170 Inteligensia Artifisial 2026/2027.*

Sebuah cluster berisi $\{1,2,3,4,100\}$. Bandingkan mean dengan medoid yang memakai absolute error.

> [!example]- Jawaban
> Mean:
>
> $$
> \bar X=\frac{110}{5}=22
> $$
>
> Absolute error bila medoid 3:
>
> $$
> E=2+1+0+1+97=101
> $$
>
> Nilai 3 memberi error terkecil di antara semua objek, sehingga menjadi medoid dan tidak tertarik oleh 100.

#### Memotong MST menjadi tiga cluster

Ujian: Latihan

*Materi ini tidak masuk ke dalam UAS IF3170 Inteligensia Artifisial 2026/2027.*

MST sembilan titik memiliki sisi berbobot 2, 2, 6, 2,3, 4,5, 2, 2, dan 2. Sisi mana yang diputus untuk membentuk tiga cluster?

> [!example]- Jawaban
> Putus $k-1=2$ sisi terpanjang, yaitu sisi berbobot 6 dan 4,5.

#### Matriks distance dan DBSCAN lima titik

Ujian: Latihan

Dataset latihan: titik 1 $(6,8)$ kelas A, titik 2 $(7,4)$ kelas B, titik 3 $(8,3)$ kelas A, titik 4 $(2,1)$ kelas B, dan titik 5 $(1,2)$ kelas A.

Hitung matriks distance Euclidean, lalu terapkan DBSCAN dengan $\varepsilon=3$ dan $MinPts=2$. Tentukan jenis setiap titik dan anggota clusternya.

> [!example]- Jawaban
> Matriks distance:
>
> | | 1 | 2 | 3 | 4 | 5 |
> | --- | --- | --- | --- | --- | --- |
> | 1 | 0 | 4,12 | 5,39 | 8,06 | 7,81 |
> | 2 | 4,12 | 0 | 1,41 | 5,83 | 6,32 |
> | 3 | 5,39 | 1,41 | 0 | 6,32 | 7,07 |
> | 4 | 8,06 | 5,83 | 6,32 | 0 | 1,41 |
> | 5 | 7,81 | 6,32 | 7,07 | 1,41 | 0 |
>
> Titik 2, 3, 4, dan 5 memiliki dua anggota lingkungan, sehingga semuanya core point. Titik 1 hanya berisi dirinya, sehingga outlier.
>
> Hasil: cluster pertama berisi titik 2 dan 3, sedangkan cluster kedua berisi titik 4 dan 5.

#### Border point dan perluasan cluster

Ujian: Latihan

Apakah border point dapat memperluas cluster? Jelaskan.

> [!example]- Jawaban
> Tidak. Hanya core point yang lingkungannya ditambahkan, karena directly density-reachable mensyaratkan titik asal berupa core point.

#### Single linkage lima titik

Ujian: Latihan

*Materi ini tidak masuk ke dalam UAS IF3170 Inteligensia Artifisial 2026/2027.*

Dataset latihan: titik 1 $(6,8)$ kelas A, titik 2 $(7,4)$ kelas B, titik 3 $(8,3)$ kelas A, titik 4 $(2,1)$ kelas B, dan titik 5 $(1,2)$ kelas A.

Bentuk cluster dengan single linkage dan distance Euclidean. Bila distance sama, id lebih kecil didahulukan.

> [!example]- Jawaban
> | Iterasi | Distance gabung | Cluster |
> | --- | --- | --- |
> | 0 | - | (1), (2), (3), (4), (5) |
> | 1 | 1,41 | (1), (2,3), (4), (5) |
> | 2 | 1,41 | (1), (2,3), (4,5) |
> | 3 | 4,12 | (1,(2,3)), (4,5) |
> | 4 | 5,83 | ((1,(2,3)),(4,5)) |

#### Complete linkage lima titik

Ujian: Latihan

*Materi ini tidak masuk ke dalam UAS IF3170 Inteligensia Artifisial 2026/2027.*

Dataset latihan: titik 1 $(6,8)$ kelas A, titik 2 $(7,4)$ kelas B, titik 3 $(8,3)$ kelas A, titik 4 $(2,1)$ kelas B, dan titik 5 $(1,2)$ kelas A.

Bentuk cluster dengan complete linkage dan distance Euclidean. Bila distance sama, id lebih kecil didahulukan.

> [!example]- Jawaban
> Dua penggabungan pertama sama dengan single linkage, yaitu (2,3) lalu (4,5) pada distance 1,41.
>
> Distance (1) ke (2,3) adalah maksimum 5,39. Nilai ini lebih kecil daripada distance (1) ke (4,5), yaitu 8,06, dan (2,3) ke (4,5), yaitu 7,07.
>
> Iterasi ketiga membentuk (1,(2,3)) pada 5,39, dan iterasi keempat menggabungkan semuanya pada 8,06.

#### Banyak cara membagi cluster

Ujian: Latihan

*Materi ini tidak masuk ke dalam UAS IF3170 Inteligensia Artifisial 2026/2027.*

Berapa cara membagi cluster berisi 5 objek menjadi dua himpunan bagian tak kosong?

> [!example]- Jawaban
> $$
> 2^{5-1}-1=15
> $$

#### Entropy dan purity hasil DBSCAN

Ujian: Latihan

Dataset latihan: titik 1 $(6,8)$ kelas A, titik 2 $(7,4)$ kelas B, titik 3 $(8,3)$ kelas A, titik 4 $(2,1)$ kelas B, dan titik 5 $(1,2)$ kelas A.

DBSCAN dengan distance Euclidean, $\varepsilon=3$, dan $MinPts=2$ menghasilkan cluster pertama berisi titik 2 dan 3, cluster kedua berisi titik 4 dan 5, serta titik 1 sebagai outlier.

Pada hasil tersebut, anggap outlier sebagai cluster tersendiri. Hitung entropy dan purity setiap cluster dan keseluruhan.

> [!example]- Jawaban
> Komposisi cluster:
>
> | Cluster | Anggota | Kelas A | Kelas B | Total | Entropy | Purity |
> | --- | --- | --- | --- | --- | --- | --- |
> | 1 | 2, 3 | 1 | 1 | 2 | 1 | 0,5 |
> | 2 | 4, 5 | 1 | 1 | 2 | 1 | 0,5 |
> | 3 | 1 | 1 | 0 | 1 | 0 | 1 |
>
> Entropy total diberi bobot ukuran cluster:
>
> $$
> e=\tfrac25(1)+\tfrac25(1)+\tfrac15(0)=0{,}8
> $$
>
> Purity total:
>
> $$
> Purity=\frac{1+1+1}{5}=0{,}6
> $$

#### WSS dan BSS

Ujian: Latihan

Untuk data $\{1,2,4,5\}$ dengan cluster $\{1\}$ dan $\{2,4,5\}$, hitung WSS dan BSS.

> [!example]- Jawaban
> Mean cluster adalah 1 dan $11/3$, sedangkan mean total adalah 3.
>
> $$
> WSS=0+\left(\tfrac53\right)^2+\left(\tfrac13\right)^2+\left(\tfrac43\right)^2=\tfrac{14}{3}
> $$
>
> $$
> BSS=1(3-1)^2+3\left(3-\tfrac{11}{3}\right)^2=\tfrac{16}{3}
> $$
>
> Jumlahnya 10, sama dengan total pada pembagian lain. WSS lebih besar daripada pembagian $\{1,2\}$ dan $\{4,5\}$, sehingga pembagian ini lebih buruk.

#### Silhouette negatif

Ujian: Latihan

Sebuah titik memiliki $a=4$ dan $b=2$. Hitung silhouette dan tafsirkan.

> [!example]- Jawaban
> $$
> s=\frac{2-4}{4}=-0{,}5
> $$
>
> Nilai negatif menunjukkan titik lebih dekat ke cluster lain, sehingga kemungkinan salah cluster.
