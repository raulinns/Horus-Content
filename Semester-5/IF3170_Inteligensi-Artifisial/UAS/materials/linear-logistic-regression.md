---
title: Linear Regression dan Logistic Regression
---

## Alur belajar dan notasi

Kedua metode pada halaman ini memakai bentuk yang sama, yaitu jumlah berbobot dari feature. Linear regression memakainya untuk menebak angka, sedangkan logistic regression meneruskannya ke fungsi sigmoid untuk menebak kelas. Materinya saling bergantung, sehingga disusun berurutan.

1. Istilah supervised learning dan ringkasan statistik (mean, variance, covariance).
2. Model linear dan galatnya.
3. Dua cara mencari parameter, yaitu least squares dan gradient descent.
4. Ukuran evaluasi regression.
5. Peralihan ke klasifikasi: discriminant function, odds, sigmoid, dan likelihood.

| Istilah | Arti |
| --- | --- |
| Supervised learning | belajar dari contoh yang jawabannya diketahui |
| Feature | besaran masukan, misalnya banyak kamar |
| Target atau label | jawaban yang ingin ditebak, misalnya harga |
| Training data | contoh untuk mencari parameter |
| Test data | contoh yang disisihkan untuk menguji model |
| Parameter | angka di dalam model yang dicari dari data |
| Hypothesis $h$ | fungsi hasil belajar yang memetakan feature ke tebakan |

Beberapa huruf dipakai oleh sumber yang berbeda untuk hal yang sama. Tabel berikut menyamakannya.

| Notasi | Dipakai pada | Arti |
| --- | --- | --- |
| $\beta_0,\beta_1$ | rumusan statistik | parameter garis yang sebenarnya |
| $b_0,b_1,\dots$ | least squares dan logistic | parameter hasil estimasi |
| $\theta_0,\theta_1,\dots$ | rumusan machine learning | parameter model |
| $w_0,w_1,\dots$ | discriminant function | bobot |
| $x_i$, $y_i$ | semua | feature dan target contoh ke-$i$ |
| $\hat y_i$ | semua | tebakan model untuk contoh ke-$i$ |
| $\bar x$, $\bar y$ | semua | mean dari $x$ dan $y$ |
| $n$ | semua | banyak contoh |
| $\eta$ | pelatihan iteratif | learning rate |

Tanda topi pada $\hat y$ berarti hasil tebakan, dan garis atas pada $\bar x$ berarti rata-rata. Pada notasi $x_{ij}$, indeks pertama menunjuk contoh dan indeks kedua menunjuk feature.

## Ringkasan statistik yang dipakai

Mean adalah rata-rata. Variance mengukur seberapa menyebar sebuah variabel di sekitar mean-nya. Covariance mengukur apakah dua variabel cenderung naik bersama (positif), berlawanan (negatif), atau tidak berpola linear (mendekati nol).

$$
\bar x=\frac1n\sum_{i=1}^{n}x_i
$$

$$
var(X)=\frac1n\sum_{i}(x_i-\bar x)^2
$$

$$
cov(X,Y)=\frac1n\sum_{i}(x_i-\bar x)(y_i-\bar y)
$$

Selisih $x_i-\bar x$ disebut simpangan. Sebagian sumber membagi dengan $n-1$, tetapi pada perhitungan slope pembagi tersebut saling meniadakan selama pembilang dan penyebut memakai pembagi yang sama.

## Regression: memprediksi nilai dari feature

Regression adalah supervised learning dengan target berupa angka. Pada slide, seorang agen properti ingin memperkirakan harga rumah baru, sehingga ia mencari rumus harga dari banyak kamar. Harga disebut dependent variable atau response, sedangkan banyak kamar disebut independent variable, regressor, atau predictor.

Bentuk hubungan yang paling sederhana adalah garis lurus $Y=\beta_0+\beta_1x$. Di sini $\beta_0$ adalah intercept, yaitu nilai $Y$ saat $x=0$, dan $\beta_1$ adalah slope, yaitu perubahan $Y$ untuk setiap kenaikan $x$ sebesar satu.

> [!example] Contoh
> Dari slide.
> Garis hasil training adalah $Price=100+50\times(\text{banyak kamar})$. Untuk rumah dengan 4 kamar, tebakan harganya $100+50\times4=300$.

## Simple dan multivariate linear regression

Simple linear regression memakai satu feature. Multivariate linear regression memakai beberapa feature, dengan hypothesis berbentuk jumlah berbobot.

$$
h_\theta(x)=\theta_0+\theta_1x_1+\dots+\theta_nx_n=\theta^{T}x
$$

Bentuk singkat $\theta^Tx$ adalah dot product, yaitu hasil kali komponen seletak lalu dijumlahkan. Agar $\theta_0$ ikut tercakup, ditambahkan feature semu $x_0=1$. Pada rumus ini $n$ menyatakan banyak feature.

> [!example] Contoh
> Buatan penulis.
> Dengan $\theta=(10,2,3)$ dan $x=(1,4,5)$, tebakannya $\theta^Tx=10+8+15=33$.

Slide mengilustrasikan keduanya dengan data emisi CO2 mobil (1067 baris, 13 kolom). Model univariat memakai `ENGINESIZE` saja. Model multivariat memakai `ENGINESIZE`, `CYLINDERS`, dan `FUELCONSUMPTION_COMB`, dengan hasil $y=64{,}98+11{,}37x_1+7{,}26x_2+9{,}58x_3$. Pada pengujian, model multivariat lebih baik: MAE 15,20, MSE 443,90, dan $R^2=0{,}87$, dibandingkan MAE 22,50, MSE 840,97, dan $R^2=0{,}73$ pada model univariat. Arti ketiga ukuran tersebut dijelaskan pada bagian evaluasi.

> [!warning] Miskonsepsi umum
> Slide menampilkan dua pasang angka untuk model univariat: koefisien hasil kode 39,435 dengan intercept 124,416, dan teks pada gambar $y=125{,}49+39{,}14x$. Angka pada kode adalah keluaran program, sehingga pasangan itulah yang konsisten dengan perhitungan dari awal pada slide yang sama. Selisih keduanya tidak dijelaskan slide.

## Least Squares Estimator

Sebuah garis hampir tidak pernah melewati semua titik. Selisih antara nilai sebenarnya dan tebakan disebut residual, yaitu $e_i=y_i-\hat y_i$. Garis terbaik menurut least squares adalah garis dengan sum of squared errors (SSE) terkecil. Residual dikuadratkan agar yang positif dan negatif tidak saling meniadakan.

$$
SSE=\sum_{i=1}^{n}(y_i-b_0-b_1x_i)^2
$$

Fungsi bernilai minimum saat turunannya nol. Turunan menyatakan seberapa cepat nilai fungsi berubah bila sebuah parameter digeser sedikit. Menurunkan SSE terhadap $b_0$ dan $b_1$, lalu menyamakannya dengan nol, memberi solusi analitik, yaitu rumus yang langsung menghasilkan jawaban.

$$
b_1=\frac{\sum (x_i-\bar x)(y_i-\bar y)}{\sum (x_i-\bar x)^2}=\frac{cov(X,Y)}{var(X)}
$$

$$
b_0=\bar y-b_1\bar x
$$

Bentuk lain yang setara memakai jumlah mentah, sehingga mean tidak perlu dihitung lebih dahulu.

$$
b_1=\frac{n\sum x_iy_i-\left(\sum x_i\right)\left(\sum y_i\right)}{n\sum x_i^2-\left(\sum x_i\right)^2}
$$

Rumus $b_0$ menunjukkan bahwa garis selalu melewati titik rata-rata $(\bar x,\bar y)$.

> [!example] Contoh
> Buatan penulis.
> Data $x=1,2,3,4$ dan $y=3,5,6,10$ memiliki $\bar x=2{,}5$ dan $\bar y=6$.
>
> | $x$ | $y$ | $x-\bar x$ | $y-\bar y$ | hasil kali | $(x-\bar x)^2$ |
> | --- | --- | --- | --- | --- | --- |
> | 1 | 3 | -1,5 | -3 | 4,5 | 2,25 |
> | 2 | 5 | -0,5 | -1 | 0,5 | 0,25 |
> | 3 | 6 | 0,5 | 0 | 0 | 0,25 |
> | 4 | 10 | 1,5 | 4 | 6 | 2,25 |
>
> Jumlah hasil kali adalah 11 dan jumlah kuadrat simpangan adalah 5. Jadi $b_1=11/5=2{,}2$ dan $b_0=6-2{,}2\cdot2{,}5=0{,}5$.

Pada data emisi, slide menghitung $cov(X,Y)=78{,}956$ dan $var(X)=2{,}00217$, sehingga $b_1=39{,}435$ dan $b_0=124{,}416$, sama dengan hasil pustaka `sklearn`.

![Garis least squares, residual, rumus slope dan intercept, serta ukuran evaluasi](diagrams/linear-regression.svg)

> [!warning] Miskonsepsi umum
> Angka yang disebut covariance pada soal belum tentu sudah dibagi $n$. Jumlah hasil kali simpangan harus dipasangkan dengan jumlah kuadrat simpangan, sedangkan covariance yang sudah dibagi $n$ dipasangkan dengan variance yang dibagi $n$. Mencampur keduanya membuat slope salah sebesar faktor $n$.

## Gradient descent

Solusi analitik tidak selalu tersedia atau murah. Pilihan lainnya adalah mencari parameter secara iteratif, yaitu memperbaikinya sedikit demi sedikit. Fungsi yang ingin diperkecil disebut cost function $J$. Gradien $\nabla J$ adalah kumpulan turunan $J$ terhadap setiap parameter, ditulis $\partial J/\partial b_j$, dan menunjuk arah kenaikan tercepat. Gradient descent karena itu melangkah ke arah sebaliknya.

$$
b_j\leftarrow b_j-\eta\,\frac{\partial J}{\partial b_j}
$$

Tanda panah berarti nilai lama diganti nilai baru. Learning rate $\eta$ menentukan panjang langkah. Nilai terlalu besar membuat parameter menjauh dari solusi, sedangkan nilai terlalu kecil membuat konvergensi (mendekatnya nilai ke solusi) lambat.

Untuk simple linear regression dengan $J$ berupa rata-rata kuadrat residual, turunannya sebagai berikut. Penjabaran ini berasal dari penulis, bukan dari slide.

$$
\frac{\partial J}{\partial b_0}=-\frac{2}{n}\sum_i(y_i-\hat y_i)
$$

$$
\frac{\partial J}{\partial b_1}=-\frac{2}{n}\sum_i(y_i-\hat y_i)\,x_i
$$

Semua parameter diperbarui bersamaan memakai gradien dari nilai lama.

> [!example] Contoh
> Buatan penulis.
> Pada data $x=1,2,3,4$ dan $y=3,5,6,10$ dengan $b_0=b_1=0$, semua tebakan nol. Gradiennya $\partial J/\partial b_0=-\frac24(24)=-12$ dan $\partial J/\partial b_1=-\frac24(71)=-35{,}5$. Dengan $\eta=0{,}05$, nilai barunya $b_0=0{,}6$ dan $b_1=1{,}775$, yang bergerak menuju solusi 0,5 dan 2,2.

[Buka demo linear regression](linear-regression.js). Bandingkan solusi analitik dengan gradient descent pada titik data buatan, dan baca MAE, MSE, dan $R^2$-nya.

## Mengevaluasi regression

Model sebaiknya diuji pada test data, karena galat pada training data cenderung terlalu optimistis. Tiga ukuran yang dipakai slide adalah sebagai berikut.

$$
MAE=\frac1n\sum_{i=1}^{n}|y_i-\hat y_i|
$$

$$
MSE=\frac1n\sum_{i=1}^{n}(y_i-\hat y_i)^2
$$

$$
R^2=1-\frac{\sum (y_i-\hat y_i)^2}{\sum (y_i-\bar y)^2}
$$

Mean Absolute Error (MAE) adalah rata-rata jarak tebakan dari nilai sebenarnya. Mean Squared Error (MSE) menghukum galat besar lebih berat, dan akarnya (RMSE) kembali bersatuan sama dengan target. Koefisien determinasi $R^2$ membandingkan model dengan penebak paling sederhana, yaitu yang selalu menjawab $\bar y$. Nilai 1 berarti sempurna, nilai 0 berarti tidak lebih baik daripada menebak rata-rata, dan nilai negatif berarti lebih buruk.

> [!example] Contoh
> Buatan penulis.
> Garis $\hat y=0{,}5+2{,}2x$ menebak 2,7; 4,9; 7,1; 9,3, sehingga residualnya 0,3; 0,1; -1,1; 0,7. Diperoleh MAE $=2{,}2/4=0{,}55$, SSE $=1{,}8$, MSE $=0{,}45$, dan RMSE $=0{,}67$. Jumlah kuadrat simpangan $y$ adalah 26, sehingga $R^2=1-1{,}8/26=0{,}93$.

SSE, MAE, MSE, dan $R^2$ adalah metrik, yaitu angka untuk mengukur hasil. Sebaliknya, least squares adalah metode untuk mencari parameter dengan meminimalkan SSE. SSE membesar bersama banyak data, sehingga dua model pada jumlah data berbeda dibandingkan dengan MSE atau RMSE. Accuracy tidak dipakai untuk regression, karena accuracy menghitung porsi label yang tepat.

Keandalan tebakan juga bergantung pada letak $x$. Tebakan di dalam rentang data latih disebut interpolasi, sedangkan di luar rentang disebut ekstrapolasi dan lebih tidak pasti. Selain itu, bila hubungan sebenarnya melengkung, garis lurus memiliki bias tinggi, yaitu galat sistematis karena bentuk model terlalu sederhana. Galat seperti ini tidak hilang hanya dengan menambah data.

## Dari regression ke klasifikasi

Klasifikasi adalah supervised learning dengan target berupa kelas. Pada contoh slide, dataset 200 siswa memiliki target `hon` (1 bila siswa masuk kelas honors, 0 bila tidak). Model linear menghasilkan angka, lalu aturannya: bila angka lebih dari 0,5, siswa diprediksi masuk honors.

Cara yang lebih umum adalah memakai discriminant function, yaitu fungsi yang nilainya dipakai untuk memutuskan kelas.

$$
g(x)=w_0x_0+w_1x_1+\dots+w_dx_d=w^{T}x
$$

Pada rumus ini $d$ adalah banyak feature dan $x_0=1$. Aturan keputusannya memilih kelas $\omega_1$ bila $g(x)>0$ dan kelas $\omega_2$ bila $g(x)<0$. Huruf $\omega$ (omega) hanyalah nama kelas. Himpunan titik dengan $g(x)=0$ disebut decision surface, yang berbentuk hyperplane (garis pada dua feature) dan membagi ruang menjadi dua daerah. Model seperti ini disebut linear classifier.

> [!example] Contoh
> Buatan penulis.
> Dengan $g(x)=-3+x_1+x_2$, titik $(2,2)$ memberi $g=1$ sehingga masuk $\omega_1$, sedangkan titik $(1,1)$ memberi $g=-1$ sehingga masuk $\omega_2$. Batasnya adalah garis $x_1+x_2=3$.

## Logistic Regression

Pada klasifikasi biner, yang diinginkan adalah peluang sebuah contoh masuk kelas 1, ditulis $p=P(y=1\mid x)$. Keluaran linear dapat bernilai di bawah 0 atau di atas 1, sehingga tidak dapat dibaca sebagai peluang. Karena itu diperlukan jembatan antara rentang tak terbatas dan rentang 0 sampai 1.

![Garis regression dibandingkan kurva logistic, dan batas keputusan linear pada dua feature](diagrams/klasifikasi-linear.svg)

### Odds, log odds, dan sigmoid

Odds adalah perbandingan peluang terjadi dengan peluang tidak terjadi, yaitu $p/(1-p)$. Peluang 0,8 setara dengan odds 4. Odds bernilai dari 0 sampai tak hingga, dan logaritma natural-nya, yang disebut log odds atau logit, bernilai dari negatif tak hingga sampai positif tak hingga. Rentang itu cocok dengan keluaran linear, sehingga logistic regression memodelkan log odds sebagai fungsi linear.

$$
\log\frac{p}{1-p}=z,\qquad z=b^{T}x
$$

Menyelesaikan persamaan tersebut untuk $p$ menghasilkan logistic function atau sigmoid, ditulis $\sigma$. Huruf $e$ adalah bilangan Euler, sekitar 2,718.

$$
p=\sigma(z)=\frac{1}{1+e^{-z}}
$$

| $z$ | -2 | -1 | 0 | 1 | 2 |
| --- | --- | --- | --- | --- | --- |
| $\sigma(z)$ | 0,119 | 0,269 | 0,5 | 0,731 | 0,881 |

![Fungsi logistic, batas keputusan 0,5, dan hubungan feature ke probabilitas kelas](diagrams/fungsi-logistic.svg)

Kelas 1 dipilih bila $p\ge0{,}5$. Karena $\sigma(0)=0{,}5$, syarat itu sama dengan $b^{T}x\ge0$, sehingga batas keputusannya tetap linear. Keluaran berupa peluang disebut soft classification.

Koefisien $b_j$ menyatakan perubahan log odds untuk kenaikan satu unit $x_j$, dengan feature lain tetap. Pada slide, koefisien 0,08 pada `write` berarti log odds naik 0,08, atau odds dikalikan $e^{0{,}08}\approx1{,}083$.

| Aspek | Linear Regression | Logistic Regression |
| --- | --- | --- |
| Response variable | Normal (kontinu) | Biner |
| Variance | Konstan | Tidak konstan |
| Metode estimasi | Least squares | Maximum likelihood |
| Keluaran | Nilai numerik | Probabilitas kelas |

Model yang disimpan setelah training hanyalah vektor bobot $b$. Nilai $p$ dan label dihitung ulang untuk setiap masukan. Logistic regression juga tidak cocok untuk regression biasa, karena keluarannya tidak dapat melampaui rentang 0 sampai 1.

> [!warning] Miskonsepsi umum
> Logistic regression bukan regression untuk memprediksi angka bebas. Walaupun namanya regression, tugasnya adalah klasifikasi biner, dan keluarannya baru menjadi label setelah dibandingkan dengan ambang 0,5.

## Training dengan Stochastic Gradient Ascent

### Likelihood

Likelihood adalah peluang model menghasilkan label yang benar-benar teramati. Untuk contoh berlabel 1 peluangnya $p_i$, sedangkan untuk contoh berlabel 0 peluangnya $1-p_i$. Maximum likelihood memilih $b$ yang membuat hasil kali seluruh peluang itu sebesar mungkin. Karena logaritma mengubah perkalian menjadi penjumlahan tanpa memindahkan titik maksimum, yang dimaksimalkan adalah conditional log likelihood (LCL).

$$
LCL=\sum_{y_i=1}\log p_i+\sum_{y_i=0}\log(1-p_i)
$$

Turunannya terhadap setiap koefisien ternyata sangat ringkas.

$$
\frac{\partial LCL}{\partial b_j}=\sum_i (y_i-p_i)\,x_{ij}
$$

### Aturan pembaruan

Karena tujuannya memaksimalkan, parameter bergerak searah gradien, sehingga disebut gradient ascent. Varian stochastic memakai satu contoh pada satu waktu sebagai pendekatan atas gradien seluruh data.

$$
b_j\leftarrow b_j+\eta\,(y_i-p_i)\,x_{ij}
$$

Suku $y_i-p_i$ adalah galat peluang. Bila tebakan terlalu rendah, suku ini positif dan bobot didorong naik pada feature yang positif.

1. Inisialisasi $b$, biasanya dengan nol.
2. Ambil satu contoh, lalu hitung $z=b^Tx_i$ dengan $x_{i0}=1$.
3. Hitung $p_i=\sigma(z)$.
4. Perbarui semua $b_j$ memakai $p_i$ yang sama.
5. Ulangi untuk contoh berikutnya dengan $b$ yang baru.

Satu putaran atas seluruh contoh disebut satu epoch, dan pelatihan berjalan selama $T$ epoch. Urutan contoh memengaruhi hasil.

![Alur stochastic gradient ascent untuk logistic regression](diagrams/alur-sga.svg)

> [!example] Contoh
> Buatan penulis.
> Satu feature, $b=(0,0)$, dan $\eta=0{,}1$. Contoh pertama $x=2$ berlabel 1 memberi $z=0$ dan $p=0{,}5$, sehingga $b=(0{,}05;\,0{,}1)$. Contoh kedua $x=-1$ berlabel 0 memberi $z=0{,}05-0{,}1=-0{,}05$ dan $p=0{,}4875$, sehingga $b_0=0{,}05-0{,}04875=0{,}00125$ dan $b_1=0{,}1+0{,}04875=0{,}14875$.

> [!example] Contoh
> Dari slide.
> Data $\langle[52,41],0\rangle$ dan $\langle[62,58],1\rangle$ dengan $T=1$, $\eta=0{,}1$, dan $b=[0,0,0]$. Contoh $\langle[62,58],1\rangle$ memberi $p=0{,}5$, sehingga $b=[0{,}05;\,3{,}1;\,2{,}9]$. Contoh $\langle[52,41],0\rangle$ memberi $p\approx1$, sehingga $b=[-0{,}05;\,-2{,}1;\,-1{,}2]$. Model akhir memprediksi kedua contoh sebagai kelas 0, sehingga akurasi training $1/2=50\%$.

Akurasi training dihitung dengan memprediksi ulang seluruh contoh memakai model akhir. Contoh slide juga menunjukkan bahwa learning rate yang besar relatif terhadap skala feature dapat membuat koefisien melompat jauh.

> [!warning] Miskonsepsi umum
> Tanda $z$ menentukan sisi sigmoid. Untuk $z=-1$, nilainya $\sigma(-1)\approx0{,}269$, bukan 0,731; angka 0,731 adalah $\sigma(+1)$. Nilai $p$ harus di bawah 0,5 tepat ketika $z$ negatif.

[Buka demo logistic regression](logistic-regression-sga.js). Pilih contoh slide dengan urutan terbalik untuk mereproduksi dua langkah dari slide, lalu naikkan learning rate untuk melihat koefisien melompat.

Soal terkait ada pada Peta Soal, bagian Latihan Linear Regression dan Logistic Regression.
