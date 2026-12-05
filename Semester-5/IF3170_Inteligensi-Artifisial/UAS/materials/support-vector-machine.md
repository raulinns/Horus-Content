---
title: Support Vector Machine
---

## Alur belajar dan notasi

Support Vector Machine (SVM) adalah metode klasifikasi yang memisahkan dua kelas dengan sebuah bidang, lalu memilih bidang yang jaraknya paling lega dari kedua kelas. Untuk memahaminya, beberapa konsep harus tersedia lebih dahulu, sehingga materi ini disusun berurutan menurut ketergantungan berikut.

1. Vector, dot product, dan norm, sebagai bahasa untuk menyatakan data.
2. Hyperplane dan fungsi keputusan, sebagai bentuk model.
3. Margin dan support vector, sebagai alasan memilih satu hyperplane.
4. Optimisasi berkendala, Lagrange multiplier, dan bentuk dual, sebagai cara menghitungnya.
5. Soft margin, kernel, dan multi-class, sebagai perluasan untuk data nyata.

Notasi berikut dipakai secara konsisten di seluruh halaman.

| Notasi | Arti |
| --- | --- |
| $x$ | satu data, ditulis sebagai vector feature |
| $x_i$ | data latih ke-$i$ |
| $y_i$ | label data ke-$i$, bernilai $+1$ atau $-1$ |
| $n$ | banyak data latih |
| $w$ | weight vector, menentukan arah bidang pemisah |
| $b$ | bias, menggeser bidang pemisah |
| $f(x)$ | fungsi keputusan, yaitu $w^Tx+b$ |
| $m$ | lebar margin |
| $\alpha_i$ | Lagrange multiplier milik data ke-$i$ |
| $\xi_i$ | slack variable, besar pelanggaran data ke-$i$ |
| $C$ | harga yang dikenakan pada pelanggaran |
| $\varphi(x)$ | feature map, hasil memindahkan $x$ ke ruang lain |
| $K(x,z)$ | kernel, yaitu dot product di ruang hasil pemetaan |

## Vector, dot product, dan norm

Vector adalah daftar bilangan yang berurutan. Data dengan dua feature, misalnya jam belajar 4 dan skor latihan 2, ditulis sebagai $x=(4,2)$ dan dapat digambar sebagai titik atau panah dari titik asal. Banyak komponennya disebut dimensi.

Dot product atau inner product dari dua vector yang berdimensi sama adalah jumlah hasil kali komponen yang seletak. Penulisan $w^Tx$ berarti hal yang sama; huruf $T$ (transpose) hanya mengubah $w$ dari kolom menjadi baris agar perkalian matriksnya sah.

$$
w^Tx=w_1x_1+w_2x_2+\dots+w_dx_d
$$

Pada rumus di atas, $x_1,\dots,x_d$ adalah komponen satu vector. Di bagian lain, $x_1$ dan $x_2$ dapat berarti data ke-1 dan data ke-2; konteks kalimat membedakannya.

Norm $\|w\|$ adalah panjang vector, yaitu akar dari dot product vector itu dengan dirinya sendiri.

$$
\|w\|=\sqrt{w^Tw}=\sqrt{w_1^2+w_2^2+\dots+w_d^2}
$$

> [!example] Contoh
> Buatan penulis.
> Untuk $w=(3,4)$ dan $x=(2,1)$, dot product-nya $w^Tx=3\cdot2+4\cdot1=10$, sedangkan norm-nya $\|w\|=\sqrt{9+16}=5$.

Dot product juga mengukur kesearahan. Nilainya positif bila kedua vector cenderung searah, nol bila tegak lurus, dan negatif bila cenderung berlawanan. Sifat inilah yang membuat satu angka $w^Tx$ cukup untuk menentukan sisi tempat sebuah data berada.

## Hyperplane dan fungsi keputusan

Himpunan titik yang memenuhi $w^Tx+b=0$ disebut hyperplane. Dalam satu dimensi bentuknya sebuah titik, dalam dua dimensi sebuah garis, dalam tiga dimensi sebuah bidang datar, dan dalam dimensi lebih tinggi tetap disebut hyperplane. Vector $w$ selalu tegak lurus terhadap hyperplane tersebut, sedangkan $b$ menggesernya menjauhi atau mendekati titik asal.

Nilai $f(x)=w^Tx+b$ pada sembarang titik memberi dua informasi. Tandanya menunjukkan sisi, sehingga prediksi kelas ditulis $\operatorname{sign}(f(x))$, yaitu $+1$ bila $f(x)>0$ dan $-1$ bila $f(x)<0$. Besarnya sebanding dengan jarak titik ke hyperplane, dengan hubungan berikut.

$$
\text{jarak}(x)=\frac{|w^Tx+b|}{\|w\|}
$$

![Garis pemisah, weight vector yang tegak lurus, serta nilai fungsi keputusan dan jarak sebuah titik](diagrams/svm-geometri.svg)

> [!example] Contoh
> Buatan penulis.
> Untuk $w=(3,4)$, $b=-5$, dan $x=(3,4)$, diperoleh $f(x)=9+16-5=20$. Karena positif, kelasnya $+1$, dan jaraknya ke garis adalah $20/5=4$.

Dengan notasi ini, linear classifier adalah classifier yang memakai satu hyperplane sebagai pemisah. Data latih hanya dipakai untuk mencari $w$ dan $b$. Setelah keduanya diperoleh, klasifikasi data baru cukup menghitung tanda $f(x)$. Cara ini berbeda dengan kNN yang harus membawa seluruh data latih saat klasifikasi.

Sebuah data latih terklasifikasi benar bila tanda $f(x_i)$ sama dengan $y_i$. Kedua keadaan itu dapat diringkas menjadi satu syarat, yaitu $y_i\,f(x_i)>0$, karena perkalian dua bilangan bertanda sama selalu positif. Bila ada hyperplane yang memenuhi syarat itu untuk semua data, datanya disebut linearly separable atau terpisah linear.

## Mengapa Support Vector Machine

SVM diperkenalkan oleh Boser, Guyon, dan Vapnik pada 1992, lalu diperluas dengan soft margin oleh Cortes dan Vapnik pada 1995. Pada 1980-an, decision tree dan neural network sudah mampu mempelajari pola nonlinear, tetapi dasar teorinya lemah dan pelatihan neural network dapat terjebak pada local minimum, yaitu solusi yang hanya terbaik di sekitarnya. SVM menjawab kelemahan itu dengan quadratic optimization yang solusi optimumnya tunggal, dan dengan fungsi kernel untuk menangani daerah yang tidak terpisah linear.

## Margin maksimum dan support vector

Pada data yang terpisah linear, banyak garis dapat memisahkan kedua kelas dengan benar. Semua garis itu sama baiknya pada data latih, tetapi pada data baru garis yang jauh dari kedua kelas lebih andal. Karena itu, SVM mencari optimal hyperplane, yaitu hyperplane dengan margin terbesar.

Margin dibatasi oleh dua bidang yang sejajar dengan pemisah. Bidang $w^Tx+b=+1$ membatasi kelas positif, sedangkan bidang $w^Tx+b=-1$ membatasi kelas negatif. Angka $\pm1$ boleh dipilih karena $w$ dan $b$ dapat dikalikan dengan bilangan positif yang sama tanpa memindahkan garis $f(x)=0$. Skala itu kemudian ditetapkan agar data terdekat bernilai tepat $\pm1$.

Karena tidak boleh ada data di antara kedua bidang, setiap data positif memenuhi $f(x_i)\ge1$ dan setiap data negatif memenuhi $f(x_i)\le-1$. Kedua syarat ini dapat ditulis sebagai satu pertidaksamaan untuk semua data.

$$
y_i(w^Tx_i+b)\ge1
$$

Data yang tepat berada pada salah satu bidang pembatas memenuhi kesamaan $y_i(w^Tx_i+b)=1$. Data tersebut disebut support vector, karena data itulah yang menopang letak pemisah.

![Margin maksimum pada contoh slide dengan bidang pembatas dan tiga support vector](diagrams/svm-margin.svg)

### Dari mana lebar margin berasal

Ambil satu titik $x_+$ pada bidang $+1$ dan titik $x_-$ pada bidang $-1$ yang tepat berseberangan. Mengurangkan persamaan kedua bidang menghasilkan hubungan berikut.

$$
w^T(x_+-x_-)=2
$$

Karena kedua titik tepat berseberangan, selisih $x_+-x_-$ searah dengan $w$ dan panjangnya adalah lebar margin $m$. Dot product dua vector searah sama dengan hasil kali panjangnya, sehingga $\|w\|\,m=2$.

$$
m=\frac{2}{\|w\|}
$$

Akibatnya, memperbesar margin sama dengan memperkecil $\|w\|$. Margin terbesar dipilih karena dua alasan. Pertama, generalisasinya lebih baik, sebab titik yang dekat dengan pemisah menyatakan klasifikasi yang tidak yakin. Kedua, model hanya bergantung pada support vector, sehingga ruang penyimpanannya kecil.

> [!warning] Miskonsepsi umum
> Margin bukan jarak dari pemisah ke titik terdekat, melainkan jarak antara dua bidang pembatas, yaitu $2/\|w\|$. Jarak dari pemisah ke satu bidang pembatas hanya $1/\|w\|$.

## Bentuk primal, Lagrange multiplier, dan dual

Mencari margin terbesar adalah masalah optimisasi berkendala, yaitu mencari nilai terkecil sebuah fungsi tujuan sambil memenuhi sejumlah syarat. Fungsi tujuannya adalah $\frac12\|w\|^2$, yang minimum pada $w$ yang sama dengan $\|w\|$ tetapi lebih mudah diturunkan. Syaratnya adalah seluruh data berada di luar margin pada sisi yang benar. Rumusan asli ini disebut bentuk primal.

$$
\min_{w,b}\ \frac12\|w\|^2
$$

$$
\text{dengan syarat}\quad y_i(w^Tx_i+b)\ge1,\quad i=1,\dots,n
$$

### Lagrange multiplier

Syarat sulit ditangani langsung, sehingga setiap syarat diberi satu pengali $\alpha_i\ge0$ yang disebut Lagrange multiplier. Pengali ini dapat dibaca sebagai besar dorongan yang diperlukan data ke-$i$ untuk menahan bidang pemisah pada tempatnya. Fungsi tujuan dan semua syarat lalu digabung menjadi satu fungsi $L$ yang disebut Lagrangian.

$$
L=\frac12\|w\|^2-\sum_{i=1}^{n}\alpha_i\big[y_i(w^Tx_i+b)-1\big]
$$

Pada titik optimum, turunan $L$ terhadap $w$ dan terhadap $b$ bernilai nol. Kedua turunan itu memberi dua hubungan yang sangat sering dipakai saat menghitung.

$$
w=\sum_{i=1}^{n}\alpha_iy_ix_i,\qquad\sum_{i=1}^{n}\alpha_iy_i=0
$$

Selain itu, berlaku syarat Karush-Kuhn-Tucker (KKT) berupa $\alpha_i\big[y_i(w^Tx_i+b)-1\big]=0$. Hasil kali ini nol hanya bila salah satu faktornya nol. Data yang jauh dari bidang pembatas memiliki faktor kedua positif, sehingga $\alpha_i=0$. Sebaliknya, data dengan $\alpha_i>0$ pasti berada tepat pada bidang pembatas, dan itulah support vector.

### Bentuk dual

Mengganti $w$ di dalam $L$ dengan $\sum_i\alpha_iy_ix_i$ menghasilkan masalah yang hanya memuat $\alpha$. Rumusan ini disebut bentuk dual.

$$
\max_{\alpha}\ \sum_i\alpha_i-\frac12\sum_i\sum_j\alpha_i\alpha_jy_iy_j\,x_i^Tx_j
$$

$$
\text{dengan syarat}\quad\alpha_i\ge0,\quad\sum_i\alpha_iy_i=0
$$

Bentuk dual termasuk quadratic programming (QP), yaitu optimisasi fungsi kuadratik dengan kendala linear, yang pada praktiknya diselesaikan dengan program yang disebut QP solver. Bentuk ini penting karena data hanya muncul sebagai dot product $x_i^Tx_j$. Setelah $\alpha$ diperoleh, data baru diklasifikasikan dengan hipotesis berikut.

$$
f(x)=\sum_i\alpha_iy_i\,x_i^Tx+b,\qquad\text{kelas}=\operatorname{sign}(f(x))
$$

Jumlah tersebut cukup dihitung atas support vector, karena data lain memiliki $\alpha_i=0$.

## Menghitung SVM dengan tangan

Pada soal ujian, QP solver tidak tersedia. Soal biasanya memberi data kecil yang support vector-nya dapat dikenali dari gambar, yaitu pasangan atau kelompok titik dari kelas berbeda yang saling berhadapan paling dekat. Perhitungan lalu berjalan dalam lima langkah.

1. Gambar titik dan tentukan calon support vector.
2. Untuk setiap support vector $x_s$, tulis persamaan $\sum_j\alpha_jy_j\,x_j^Tx_s+b=y_s$.
3. Tambahkan persamaan $\sum_j\alpha_jy_j=0$, lalu selesaikan sistem persamaan linearnya.
4. Hitung $w=\sum_j\alpha_jy_jx_j$ dan margin $2/\|w\|$.
5. Periksa bahwa semua $\alpha_j\ge0$ dan semua data memenuhi $y_i f(x_i)\ge1$.

Persamaan pada langkah 2 berasal dari fakta bahwa support vector bernilai $f(x_s)=y_s$, dengan $w$ yang sudah diganti oleh $\sum_j\alpha_jy_jx_j$.

> [!example] Contoh
> Data dari slide, langkah dari penulis.
> Kelas $+1$ berisi $(3,1)$, $(3,-1)$, $(6,1)$, $(6,-1)$, sedangkan kelas $-1$ berisi $(1,0)$, $(0,1)$, $(0,-1)$, $(-1,0)$. Support vector-nya $s_1=(1,0)$ berlabel $-1$, serta $s_2=(3,1)$ dan $s_3=(3,-1)$ berlabel $+1$.
>
> Dot product antar support vector adalah $s_1^Ts_1=1$, $s_1^Ts_2=s_1^Ts_3=3$, $s_2^Ts_2=s_3^Ts_3=10$, dan $s_2^Ts_3=8$.
>
> Persamaan untuk $s_1$, $s_2$, $s_3$, dan syarat jumlah adalah sebagai berikut.
>
> $$
> \begin{aligned}
> -\alpha_1+3\alpha_2+3\alpha_3+b&=-1\\
> -3\alpha_1+10\alpha_2+8\alpha_3+b&=+1\\
> -3\alpha_1+8\alpha_2+10\alpha_3+b&=+1\\
> -\alpha_1+\alpha_2+\alpha_3&=0
> \end{aligned}
> $$
>
> Persamaan kedua dikurangi ketiga memberi $\alpha_2=\alpha_3=a$, sehingga $\alpha_1=2a$. Persamaan pertama menjadi $4a+b=-1$ dan persamaan kedua menjadi $12a+b=1$. Hasilnya $a=0{,}25$, $b=-2$, dan $\alpha_1=0{,}5$.
>
> $$
> \begin{aligned}
> w&=-0{,}5(1,0)+0{,}25(3,1)+0{,}25(3,-1)\\
> &=(1,0)
> \end{aligned}
> $$
>
> Pemisahnya adalah $x_1-2=0$ atau $x_1=2$, dengan margin $2/1=2$. Data baru $(6,1)$ memberi $f=6-2=4>0$, sehingga berkelas $+1$.

Bila support vector hanya dua titik dari kelas berbeda, sistemnya menyusut menjadi tiga persamaan dengan $\alpha_1=\alpha_2$, dan pemisahnya adalah garis sumbu di tengah kedua titik.

## Data yang tidak terpisah linear

Syarat $y_i f(x_i)\ge1$ tidak dapat dipenuhi bila data tidak terpisah linear. Hal itu terjadi karena dua sebab, yaitu adanya noise (data yang menyimpang) dan batas antarkelas yang secara alami melengkung. Noise ditangani dengan slack variable, sedangkan batas melengkung ditangani dengan transformasi dan kernel.

### Slack variable untuk noise

Slack variable $\xi_i\ge0$ (dibaca "xi") mengizinkan sebuah data melanggar margin. Nilainya adalah kekurangan data tersebut terhadap syarat, dan nol bila syarat sudah dipenuhi.

$$
\xi_i=\max\big(0,\;1-y_i f(x_i)\big)
$$

| Nilai slack | Letak data |
| --- | --- |
| $\xi_i=0$ | di luar atau tepat pada bidang pembatas, sisi benar |
| $0<\xi_i<1$ | di dalam margin, sisi benar |
| $\xi_i=1$ | tepat pada pemisah |
| $\xi_i>1$ | di sisi yang salah, sehingga salah klasifikasi |

![Posisi titik menurut nilai slack variable serta pengaruh C besar dan kecil](diagrams/svm-slack.svg)

> [!example] Contoh
> Buatan penulis.
> Dengan $f(x)=x_1-2$, data berlabel $+1$ pada $x_1=4$ memiliki $y f=2$, sehingga $\xi=0$. Pada $x_1=2{,}5$ nilainya $y f=0{,}5$, sehingga $\xi=0{,}5$. Pada $x_1=1{,}5$ nilainya $y f=-0{,}5$, sehingga $\xi=1{,}5$ dan data itu salah klasifikasi.

Setiap pelanggaran dikenai biaya, dan parameter $C>0$ menentukan seberapa mahal biayanya. Model seperti ini disebut soft margin.

$$
\min\ \frac12\|w\|^2+C\sum_i\xi_i
$$

$$
\text{dengan syarat}\quad y_i(w^Tx_i+b)\ge1-\xi_i,\quad\xi_i\ge0
$$

Bentuk dualnya sama dengan sebelumnya, hanya batas pengalinya menjadi $0\le\alpha_i\le C$. Nilai $C$ besar menghukum pelanggaran dengan keras, sehingga margin menyempit dan risiko overfitting naik. Nilai $C$ kecil lebih memaafkan pelanggaran, sehingga margin melebar dan batasnya lebih halus, tetapi model dapat underfit. Parameter seperti $C$ dipilih pengguna sebelum pelatihan, misalnya dengan cross validation.

### Transformasi untuk batas nonlinear

Data yang tidak terpisah linear pada dimensi rendah dapat menjadi terpisah linear setelah dipindahkan ke ruang lain. Pemindahan itu disebut feature map dan ditulis $x\mapsto\varphi(x)$. SVM lalu mencari hyperplane di ruang baru, yang disebut feature space, sedangkan ruang asal disebut input space.

> [!example] Contoh
> Buatan penulis.
> Data satu dimensi $-2$ dan $2$ berkelas $+1$, sedangkan $-1$, $0$, dan $1$ berkelas $-1$. Tidak ada satu threshold yang memisahkannya. Setelah dipetakan dengan $\varphi(x)=(x,x^2)$, komponen kedua bernilai 4 untuk kelas $+1$ dan paling besar 1 untuk kelas $-1$, sehingga garis horizontal $x^2=2{,}5$ memisahkan keduanya.

## Kernel

Menghitung $\varphi(x)$ secara eksplisit dapat sangat mahal karena feature space berdimensi tinggi. Namun, bentuk dual hanya memerlukan dot product. Karena itu, cukup tersedia fungsi $K$ yang langsung menghasilkan dot product di feature space dari dua data asal.

$$
K(x,z)=\varphi(x)^T\varphi(z)
$$

Cara ini disebut kernel trick. Pada rumus dual dan hipotesis, setiap $x_i^Tx_j$ diganti dengan $K(x_i,x_j)$.

$$
f(x)=\sum_i\alpha_iy_i\,K(x_i,x)+b
$$

> [!example] Contoh
> Buatan penulis.
> Untuk data satu dimensi, kernel $K(x,z)=(xz+1)^2$ setara dengan $\varphi(x)=(x^2,\sqrt2\,x,1)$. Pada $x=2$ dan $z=5$, jalur kernel memberi $(10+1)^2=121$. Jalur eksplisit memberi $\varphi(2)^T\varphi(5)=100+20+1=121$. Hasilnya sama, tetapi jalur kernel tidak perlu membentuk vector tiga dimensi.

| Kernel | Rumus | Bentuk batas |
| --- | --- | --- |
| Linear | $K(x,z)=x^Tz$ | Garis atau bidang datar |
| Polynomial | $K(x,z)=(\gamma x^Tz+r)^d$ | Kurva berderajat $d$ |
| Gaussian (RBF) | $K(x,z)=\exp(-\gamma\|x-z\|^2)$ | Daerah lokal yang tertutup |

Pada tabel tersebut, $d$ adalah derajat polynomial, $r$ adalah konstanta, dan $\gamma$ (dibaca "gamma") adalah pengatur skala. Slide memperlihatkan bahwa ketiga kernel menghasilkan bentuk batas berbeda pada data yang sama. Pada kernel Gaussian, nilai $K$ mendekati 1 untuk dua data yang berdekatan dan mendekati 0 untuk data yang berjauhan. Nilai $\gamma$ besar membuat pengaruh setiap data sangat lokal, sehingga batasnya berkelok dan mudah overfit.

### Contoh slide dengan kernel polynomial

Data satu dimensi $x=1,2,4,5,6$ berlabel $1,1,-1,-1,1$ dipisahkan dengan $K(x,z)=(xz+1)^2$. QP solver pada slide menghasilkan $\alpha_1=\alpha_3=0$, $\alpha_2=2{,}5$, $\alpha_4=7{,}333$, dan $\alpha_5=4{,}833$. Support vector-nya dengan demikian adalah $x=2$, $x=5$, dan $x=6$.

> [!example] Contoh
> Dari slide, langkah penjabaran dari penulis.
> Substitusi ke hipotesis memberi bentuk berikut.
>
> $$
> \begin{aligned}
> f(z)&=2{,}5(1)(2z+1)^2+7{,}333(-1)(5z+1)^2\\
> &\quad+4{,}833(1)(6z+1)^2+b\\
> &=0{,}6667z^2-5{,}333z+b
> \end{aligned}
> $$
>
> Bias dicari dari support vector mana pun, misalnya $f(2)=1$. Karena $0{,}6667\cdot4-5{,}333\cdot2=-8$, diperoleh $b=9$. Untuk data baru $z=3$, nilainya $f(3)=6-16+9=-1$, sehingga berkelas $-1$.

![Data satu dimensi yang tidak terpisah satu threshold dan kurva f(z) hasil kernel polynomial](diagrams/svm-kernel.svg)

[Buka demo SVM](svm.js). Pilih contoh slide atau soal ujian untuk melihat sistem persamaan alpha dan bias.

## SVM untuk multi-class

SVM pada dasarnya biner, sehingga klasifikasi $k$ kelas dilakukan dengan menggabungkan beberapa SVM biner. Setiap SVM biner menghasilkan satu fungsi keputusan. Pada one-against-all, $f_i$ memisahkan kelas $i$ dari semua kelas lain. Pada one-against-one, $f_{ij}$ memisahkan kelas $i$ (positif) dari kelas $j$ (negatif).

| Metode | Banyak model | Data latih tiap model | Cara klasifikasi |
| --- | --- | --- | --- |
| One-against-all | $k$ | seluruh data | kelas dengan $f_i(x)$ terbesar |
| One-against-one | $k(k-1)/2$ | data dua kelas terkait | voting terbanyak |
| DAG-SVM | $k(k-1)/2$ | data dua kelas terkait | menelusuri graf |

> [!example] Contoh
> Buatan penulis.
> Untuk tiga kelas pada one-against-all, data baru menghasilkan $f_1=-0{,}8$, $f_2=0{,}3$, dan $f_3=1{,}4$, sehingga dipilih kelas 3. Pada one-against-one, bila $f_{12}$ memilih kelas 2, $f_{13}$ memilih kelas 3, dan $f_{23}$ memilih kelas 3, maka kelas 3 menang dengan dua suara.

DAG-SVM memakai model yang sama dengan one-against-one, tetapi menyusunnya sebagai directed acyclic graph (DAG), yaitu graf berarah tanpa putaran. Setiap simpul membandingkan dua kelas dan membuang kelas yang kalah, sehingga satu klasifikasi hanya memerlukan $k-1$ evaluasi.

![Penelusuran DAG-SVM untuk empat kelas](diagrams/svm-dag.svg)

## Ringkasan istilah

| Istilah | Penjelasan singkat |
| --- | --- |
| Hyperplane | himpunan titik dengan $w^Tx+b=0$ |
| Margin | jarak antara bidang $f=+1$ dan $f=-1$ |
| Support vector | data dengan $\alpha_i>0$, penentu model |
| Primal | masalah dalam $w$ dan $b$ |
| Dual | masalah yang setara dalam $\alpha$ |
| QP | optimisasi kuadratik dengan kendala linear |
| Soft margin | margin yang mengizinkan pelanggaran berbiaya |
| Kernel | dot product di feature space tanpa menghitung $\varphi$ |

Soal terkait ada pada Peta Soal, bagian Latihan Support Vector Machine.
