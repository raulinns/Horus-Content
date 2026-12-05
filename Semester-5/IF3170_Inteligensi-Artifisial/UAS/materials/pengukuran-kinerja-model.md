---
title: Pengukuran Kinerja Model
---

## Alur belajar dan istilah

Halaman ini menjawab dua pertanyaan, yaitu bagaimana data dibagi agar penilaian jujur dan angka apa yang dihitung untuk menilai model. Setelah itu dibahas cara membandingkan dua model secara statistik.

| Istilah | Arti |
| --- | --- |
| Model | fungsi hasil belajar yang menghasilkan tebakan |
| Parameter | angka yang dipelajari model dari data, misalnya bobot |
| Hyperparameter | setelan yang dipilih sebelum belajar, misalnya $k$ pada kNN |
| Konfigurasi | satu pilihan lengkap algoritma dan hyperparameter |
| Training data | data untuk mempelajari parameter |
| Validation data | data untuk memilih konfigurasi |
| Test data | data untuk menilai model akhir |
| Generalisasi | kemampuan model pada data yang belum pernah dilihat |

## Evaluasi dalam CRISP-DM

CRISP-DM adalah urutan kerja baku proyek data, dari memahami bisnis sampai deployment. Pengukuran kinerja termasuk tahap modeling dan evaluation. Model dinilai pada data yang tidak dipakai untuk belajar, karena model dapat menghafal training data (overfitting) sehingga skor pada data itu tidak mencerminkan generalisasi.

## Skema validasi

Ada tiga skema utama, yaitu hold-out validation, k-fold cross validation, dan bootstrapping validation.

### Hold-out validation

1. Bagi dataset secara acak menjadi training, validation, dan test data.
2. Untuk setiap konfigurasi, latih model pada training data, lalu hitung kinerjanya pada validation data.
3. Pilih konfigurasi terbaik, latih ulang pada training data saja atau gabungan training dan validation, lalu hitung kinerjanya satu kali pada test data.

Contoh slide membagi dataset iris 150 baris dengan rasio 60:20:20, sehingga diperoleh 90 baris training, 30 validation, dan 30 test.

### k-fold cross validation

Test data disisihkan lebih dahulu. Sisanya dibagi menjadi $k$ partisi berukuran hampir sama. Pada setiap putaran, satu partisi menjadi validation data dan $k-1$ partisi lainnya menjadi training data. Skor sebuah konfigurasi adalah rata-rata dari $k$ putaran. Setiap baris menjadi validation tepat satu kali, sehingga estimasinya lebih stabil daripada satu kali hold-out, dengan biaya melatih $k$ kali.

> [!example] Contoh
> Buatan penulis.
> Dari 150 baris, 30 disisihkan sebagai test. Pada 5-fold, 120 baris sisanya dibagi menjadi lima partisi berisi 24 baris, sehingga setiap putaran melatih pada 96 baris. Menguji 3 konfigurasi berarti melatih $3\times5=15$ model.

### Bootstrapping validation

Bootstrapping mengambil sampel dengan pengembalian, artinya baris yang sudah terambil dikembalikan sehingga dapat terambil lagi. Ukuran sampel sama dengan ukuran dataset. Baris yang tidak pernah terambil menjadi test data. Untuk dataset besar, bagian yang tidak terambil sekitar 37 persen. Skema ini cocok untuk dataset yang sangat kecil, dengan sampel yang lebih banyak tumpang tindih daripada cross validation.

![Perbandingan pembagian data pada hold-out, k-fold cross validation, dan bootstrapping](diagrams/skema-validasi.svg)

> [!warning] Miskonsepsi umum
> Test data bukan alat untuk memilih hyperparameter. Jika konfigurasi dipilih berdasarkan skor test, skor tersebut menjadi terlalu optimistis. Pemilihan memakai validation data atau cross validation, sedangkan test data hanya dipakai sekali di akhir.

## Metrik klasifikasi

Pada klasifikasi biner, kelas positif adalah kelas yang ingin dideteksi, misalnya sakit atau churn (pelanggan berhenti). Setiap prediksi jatuh ke salah satu dari empat kemungkinan, yang dihimpun dalam confusion matrix.

| | Prediksi positif | Prediksi negatif |
| --- | --- | --- |
| Sebenarnya positif | true positive (TP) | false negative (FN) |
| Sebenarnya negatif | false positive (FP) | true negative (TN) |

Kata kedua pada nama sel menunjukkan prediksi, dan kata pertama menunjukkan apakah prediksi itu benar. Tata letak baris dan kolom dapat berbeda antarsoal, sehingga label sumbu perlu dibaca lebih dahulu.

$$
\text{Akurasi}=\frac{TP+TN}{TP+TN+FP+FN}
$$

$$
\text{Precision}=\frac{TP}{TP+FP}
$$

$$
\text{Recall}=\frac{TP}{TP+FN}
$$

$$
\text{Specificity}=\frac{TN}{TN+FP}
$$

$$
F_1=\frac{2\cdot\text{Precision}\cdot\text{Recall}}{\text{Precision}+\text{Recall}}
$$

| Metrik | Pertanyaan yang dijawab |
| --- | --- |
| Akurasi | Berapa bagian semua prediksi yang benar? |
| Precision | Dari yang diprediksi positif, berapa yang benar positif? |
| Recall (sensitivity, true positive rate) | Dari yang benar positif, berapa yang terdeteksi? |
| Specificity | Dari yang benar negatif, berapa yang dikenali negatif? |
| F1-score | Seberapa tinggi precision dan recall sekaligus? |

F1-score adalah harmonic mean, yaitu jenis rata-rata yang ditarik kuat ke nilai terkecil. Karena itu F1 hanya tinggi bila precision dan recall sama-sama tinggi.

> [!example] Contoh
> Buatan penulis.
> Dengan $TP=30$, $FN=10$, $FP=20$, dan $TN=40$, diperoleh akurasi $70/100=0{,}7$, precision $30/50=0{,}6$, recall $30/40=0{,}75$, specificity $40/60=0{,}67$, dan $F_1=2(0{,}6)(0{,}75)/1{,}35=0{,}67$.

Precision dan recall biasanya saling tarik. Model yang hanya menandai positif pada kasus paling yakin memiliki precision tinggi, tetapi banyak positif terlewat sehingga recall rendah.

## ROC dan AUC

### Threshold

Banyak model tidak langsung memberi label, melainkan skor atau peluang. Threshold adalah ambang yang mengubah skor menjadi label: prediksi positif bila skor tidak kurang dari ambang. Setiap threshold menghasilkan confusion matrix yang berbeda. Kurva Receiver Operating Characteristic (ROC) merangkum semuanya dengan memplot true positive rate (TPR, sama dengan recall) terhadap false positive rate (FPR).

$$
TPR=\frac{TP}{TP+FN},\qquad FPR=\frac{FP}{FP+TN}
$$

Titik ideal berada di kiri atas, yaitu $FPR=0$ dan $TPR=1$. Sisi kiri kurva berasal dari threshold tinggi, sedangkan sisi kanan berasal dari threshold rendah yang lebih longgar.

> [!example] Contoh
> Dari slide.
> Data berisi 900 positif dan 9.100 negatif. Pada threshold 0,5, $TPR=800/900=0{,}89$ dan $FPR=500/9.100=0{,}06$. Pada threshold 0,8, $TPR=600/900=0{,}67$ dan $FPR=100/9.100=0{,}01$. Pada threshold 0,95, $TPR=200/900=0{,}22$ dan $FPR=10/9.100=0{,}001$. Menaikkan threshold menurunkan TPR dan FPR bersamaan.

![Confusion matrix pada threshold 0,5 dan tiga titik pada kurva ROC](diagrams/confusion-roc.svg)

### Menggambar kurva dan menghitung AUC

Area Under Curve (AUC) adalah luas di bawah kurva ROC. Langkah hitung tangannya sebagai berikut.

1. Urutkan data menurut skor dari terbesar.
2. Mulai dari titik $(0,0)$.
3. Turunkan threshold melewati setiap skor unik, lalu hitung pasangan $(FPR,TPR)$.
4. Hubungkan titik sampai $(1,1)$.
5. Jumlahkan luas trapesium di antara titik yang berurutan.

$$
AUC=\sum_k(FPR_k-FPR_{k-1})\,\frac{TPR_k+TPR_{k-1}}{2}
$$

> [!example] Contoh
> Buatan penulis.
> Empat data berpasangan (kelas, skor) adalah $(1;\,0{,}9)$, $(0;\,0{,}7)$, $(1;\,0{,}6)$, dan $(0;\,0{,}2)$. Titik $(FPR,TPR)$ berturut-turut $(0,0)$, $(0;\,0{,}5)$, $(0{,}5;\,0{,}5)$, $(0{,}5;\,1)$, dan $(1,1)$. Segmen tegak tidak berluas, sehingga $AUC=0{,}5\cdot0{,}5+0{,}5\cdot1=0{,}75$.

Nilai AUC 1,0 berarti sempurna, sedangkan 0,5 setara dengan tebakan acak. AUC juga sama dengan peluang contoh positif acak diberi skor lebih tinggi daripada contoh negatif acak. Pada contoh di atas, tiga dari empat pasangan positif dan negatif terurut benar, sehingga hasilnya sama, yaitu 0,75. Kelebihan AUC adalah menilai semua threshold sekaligus, sedangkan kekurangannya lebih sulit ditafsirkan daripada akurasi.

[Buka demo pengukuran kinerja](evaluasi-klasifikasi.js). Hitung confusion matrix, titik ROC, AUC, dan uji McNemar.

### Memilih threshold menurut biaya

Bila dua jenis kesalahan tidak sama mahal, threshold 0,5 belum tentu terbaik. Misalkan peluang positif sebuah data adalah $p$, biaya false positive $C_{FP}$, dan biaya false negative $C_{FN}$. Menebak positif berisiko biaya harapan $(1-p)\,C_{FP}$, sedangkan menebak negatif berisiko $p\,C_{FN}$. Menebak positif lebih murah bila peluang memenuhi syarat berikut. Penurunan ini berasal dari penulis.

$$
p>\frac{C_{FP}}{C_{FP}+C_{FN}}
$$

> [!example] Contoh
> Buatan penulis.
> Bila false negative tiga kali lebih mahal daripada false positive, threshold-nya $1/(1+3)=0{,}25$. Model menjadi lebih mudah menebak positif.

## Metrik regresi

Pada regresi target berupa angka, sehingga yang diukur adalah selisih target $y_i$ dan tebakan $\hat y_i$ atas $n$ data. Nilai $\bar y$ adalah rata-rata target.

$$
MAE=\frac1n\sum_i|y_i-\hat y_i|
$$

$$
MSE=\frac1n\sum_i(y_i-\hat y_i)^2,\qquad RMSE=\sqrt{MSE}
$$

$$
MAPE=\frac{100\%}{n}\sum_i\left|\frac{y_i-\hat y_i}{y_i}\right|
$$

$$
R^2=1-\frac{\sum_i(y_i-\hat y_i)^2}{\sum_i(y_i-\bar y)^2}
$$

| Metrik | Sifat |
| --- | --- |
| MAE | satuan sama dengan target, mudah dibaca |
| MSE dan RMSE | galat besar dihukum lebih berat |
| MAPE | galat relatif dalam persen, tidak terdefinisi bila $y_i=0$ |
| $R^2$ | dibandingkan dengan penebak rata-rata; 1 sempurna |

> [!example] Contoh
> Buatan penulis.
> Untuk target $(2,4,6)$ dan tebakan $(3,4,4)$, selisihnya $-1,0,2$. Diperoleh MAE $=1$, MSE $=5/3=1{,}67$, RMSE $=1{,}29$, MAPE $=(50\%+0\%+33{,}3\%)/3=27{,}8\%$, dan $R^2=1-5/8=0{,}375$.

Contoh slide dengan enam data menghasilkan MAE 0,22, MAPE 24,17%, dan MSE 0,11, sehingga RMSE sekitar 0,33. Slide juga menyebut metrik clustering, yaitu silhouette score, Davies-Bouldin index, dan inertia, yang menilai kerapatan dan keterpisahan kelompok, serta metrik peramalan deret waktu, yaitu MAPE dan MSLE (rata-rata kuadrat selisih logaritma).

## Data tidak seimbang

Data disebut tidak seimbang bila satu kelas jauh lebih banyak daripada yang lain. Pada keadaan itu akurasi dapat menipu. Contoh slide memakai prediksi churn dengan rasio positif dan negatif 1:9 pada populasi asli. Dua classifier diuji pada sampel yang dibuat seimbang, yaitu 500 positif dan 500 negatif.

| Classifier | TP | FN | FP | TN | Akurasi sampel seimbang |
| --- | --- | --- | --- | --- | --- |
| A | 500 | 0 | 200 | 300 | 80% |
| B | 300 | 200 | 0 | 500 | 80% |

Classifier A tidak pernah melewatkan pelanggan yang churn, tetapi sering salah menuduh. Classifier B tidak pernah salah menuduh, tetapi banyak melewatkan churn. Recall A adalah 100% dan specificity-nya 60%, sedangkan B sebaliknya.

Pada populasi representatif, bobot kedua kelas berubah. Akurasi dapat dihitung ulang dari recall dan specificity.

$$
\text{Akurasi}=\frac{R\cdot P+S\cdot N}{P+N}
$$

Pada rumus ini $R$ adalah recall, $S$ specificity, $P$ banyak data positif, dan $N$ banyak data negatif.

> [!example] Contoh
> Data dari slide, perhitungan dari penulis.
> Pada 100 positif dan 900 negatif, A benar pada $100+0{,}6\cdot900=640$ data (64%), sedangkan B benar pada $0{,}6\cdot100+900=960$ data (96%).

> [!warning] Miskonsepsi umum
> Teks slide menulis bahwa A hanya mengenali 30% negatif dan akurasinya menjadi 37%, sedangkan B 93%. Angka 30% tersebut adalah 300 data dibagi seluruh 1.000 data, bukan dibagi 500 data negatif. Tabel pada slide yang sama menunjukkan 300 dari 500 negatif, yaitu 60%. Bila soal secara eksplisit menyatakan specificity 30%, barulah hasilnya 37% dan 93%.

Akurasi yang sama pada sampel seimbang ternyata menyembunyikan jenis kesalahan yang sangat berbeda. Karena itu metrik dipilih sesuai distribusi data nyata dan biaya setiap jenis kesalahan.

## Uji statistik McNemar

Selisih skor dua classifier dapat muncul hanya karena kebetulan pemilihan data. Uji statistik memeriksa apakah selisih itu cukup besar untuk dipercaya.

| Istilah | Arti |
| --- | --- |
| Null hypothesis $H_0$ | anggapan awal bahwa kedua model tidak berbeda |
| Level of significance $\alpha$ | batas peluang keliru menolak $H_0$ yang masih diterima |
| Statistik uji | angka ringkasan dari data |
| Critical value | ambang statistik untuk $\alpha$ tertentu |
| Derajat bebas | parameter bentuk distribusi chi-square; di sini 1 |

McNemar dipakai bila kedua model diuji pada data yang sama. Hasilnya disusun dalam tabel dua kali dua.

| | Model 2 benar | Model 2 salah |
| --- | --- | --- |
| Model 1 benar | $a$ | $b$ |
| Model 1 salah | $c$ | $d$ |

Sel $a$ dan $d$ tidak membedakan kedua model, sehingga hanya sel ketidaksepakatan $b$ dan $c$ yang dipakai.

$$
\chi^2=\frac{(b-c)^2}{b+c}
$$

| $\alpha$ | 0,05 | 0,01 | 0,001 |
| --- | --- | --- | --- |
| Critical value | 3,841 | 6,635 | 10,828 |

Langkahnya adalah menulis $H_0$, memilih $\alpha$, menghitung $\chi^2$, lalu membandingkannya. Jika $\chi^2$ lebih besar daripada critical value, $H_0$ ditolak dan perbedaan dianggap signifikan. Jika tidak, $H_0$ tidak dapat ditolak.

> [!example] Contoh
> Dari slide.
> Statistik $(121-59)^2/(121+59)=21{,}35$ lebih besar daripada 10,828, sehingga pada $\alpha=0{,}001$ $H_0$ ditolak. Statistik $(6-16)^2/(6+16)=4{,}55$ tidak melebihi 6,635, sehingga pada $\alpha=0{,}01$ $H_0$ diterima.

Uji statistik tidak membuktikan bahwa hipotesis benar; uji hanya menunjukkan seberapa kuat sampel menentangnya.

## Evaluasi dan analisis hasil

Setelah eksperimen selesai, hasil ditinjau terhadap target kinerja, model-model dibandingkan, pentingnya feature diperiksa, dan trade-off (hal yang harus dikorbankan untuk memperoleh hal lain) seperti waktu komputasi dipertimbangkan. Analisis error kemudian memeriksa confusion matrix atau residual, yaitu selisih target dan tebakan, untuk mencari pola kesalahan. Pada contoh slide, classifier kucing sering gagal pada kucing putih, anjing yang mirip kucing, dan latar gelap; perbaikan dimulai dari kelompok error terbesar.

Evaluasi juga harus selaras dengan tujuan bisnis, mengidentifikasi risiko seperti bias atau sensitivitas terhadap outlier (data yang jauh menyimpang) beserta mitigasinya, dan memperhatikan aspek etis seperti diskriminasi. Selain error, kriteria pemilihan algoritma mencakup risiko, waktu dan ruang pelatihan, waktu dan ruang pengujian, interpretability (kemudahan hasil dijelaskan), dan kemudahan pemrograman. Karena pembelajaran mesin bersifat iteratif, eksperimen pertama sebaiknya memakai tidak lebih dari 25% sumber daya, dan seluruh proses perlu didokumentasikan.

Soal terkait ada pada Peta Soal, bagian Latihan Pengukuran Kinerja Model.
