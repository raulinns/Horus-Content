---
title: Variabel Random
---

## Gambaran besar

Outcome sebuah eksperimen sering berupa simbol atau urutan kejadian yang sulit dihitung secara langsung. Variabel random menjawab masalah ini dengan memetakan setiap outcome ke sebuah bilangan real, sehingga peluang dapat dinyatakan sebagai distribusi: PMF dan CDF untuk kasus diskrit, PDF dan CDF untuk kasus kontinu. Bagian akhir halaman memperluas gagasan tersebut ke dua variabel sekaligus melalui distribusi gabungan, distribusi marginal, distribusi bersyarat, dan independensi statistik.

## Konsep Variabel Random

Variabel random $X$ adalah fungsi yang memetakan setiap titik sampel $s\in S$ ke sebuah bilangan real:

$$
X:S\to\mathbb{R}.
$$

Nilai $X$ bukan outcome mentah, melainkan ringkasan numerik dari outcome yang relevan dengan soal.

Variabel random mengubah outcome kompleks menjadi angka yang dapat dihitung distribusinya. Contoh: dari outcome $\{NNN,NND,\ldots,DDD\}$ kita hanya peduli banyaknya komponen defektif $X\in\{0,1,2,3\}$.

**Perbedaan dari kejadian.** Kejadian adalah subset ruang sampel; variabel random adalah fungsi. Namun pernyataan seperti $X=2$ membentuk kejadian: kumpulan semua titik sampel yang dipetakan ke nilai 2.

Langkah penggunaannya sebagai berikut.
1. Tentukan eksperimen dan ruang sampel.
1. Tentukan kuantitas numerik yang ditanya.
1. Definisikan variabel random, misalnya $X=$ jumlah barang cacat.
1. Tentukan nilai yang mungkin dan peluang masing-masing.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Tiga komponen diambil dan tiap komponen diklasifikasikan $N$ nondefektif atau $D$ defektif. Definisikan $X=$ banyak komponen defektif. Maka
>
> $$
> NNN\mapsto0,
> $$
>
> $$
> NND,NDN,DNN\mapsto1,
> $$
>
> $$
> NDD,DND,DDN\mapsto2,
> $$
>
> $$
> DDD\mapsto3.
> $$
>
> Jadi $X$ hanya dapat bernilai $0,1,2,3$.

## Ruang Sampel Diskrit dan Kontinu

Ruang sampel diskrit berisi kemungkinan hingga atau tak hingga terhitung seperti bilangan bulat. Variabel random diskrit memiliki nilai yang dapat didaftar. Ruang sampel kontinu berisi tak hingga tak terhitung seperti interval bilangan real. Variabel random kontinu biasanya berupa hasil pengukuran.

Klasifikasi diskrit/kontinu menentukan alat hitung: diskrit memakai penjumlahan, kontinu memakai integral.

**Perbedaan utama.**
- Diskrit: $P(X=x)$ bisa positif; peluang dihitung dari jumlah massa peluang.
- Kontinu: $P(X=x)=0$ untuk satu titik; peluang bermakna pada interval dan dihitung dari luas di bawah densitas.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Jumlah kecelakaan mobil per tahun adalah diskrit karena nilainya $0,1,2,\ldots$. Lama bermain 18 hole golf adalah kontinu karena dapat bernilai 3,2 jam, 3,25 jam, dan seterusnya. Jumlah telur per bulan diskrit; berat panen per acre kontinu.

## Distribusi Peluang Diskrit / PMF

### Fungsi Massa Peluang

Untuk variabel random diskrit $X$, fungsi massa peluang atau PMF $f(x)$ memenuhi

$$
f(x)=P(X=x),
$$

serta

$$
f(x)\ge0\quad\text{untuk semua }x,
\qquad
\sum_x f(x)=1,
\qquad
P(X\in A)=\sum_{x\in A}f(x).
$$

PMF adalah tabel/rumus yang memberi peluang tiap nilai diskrit $X$.

Notasi yang dipakai:
- $X$: variabel random diskrit.
- $x$: nilai tertentu yang mungkin diambil $X$.
- $f(x)$: peluang $X$ tepat bernilai $x$.
- $A$: himpunan nilai yang ditanyakan.

Situasi pemakaiannya antara lain soal jumlah cacat, jumlah sukses, jumlah barang warna tertentu, jumlah kartu jenis tertentu, dan outcome bilangan bulat.

Langkah penggunaannya sebagai berikut.
1. Tentukan semua nilai $x$ yang mungkin.
1. Hitung peluang tiap nilai dengan pencacahan atau aturan peluang.
1. Susun tabel $x$ dan $f(x)$.
1. Cek semua peluang nonnegatif dan jumlahnya 1.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Pengiriman 8 komputer berisi 3 defektif dan 5 baik. Sekolah membeli 2 komputer. Misal $X=$ jumlah komputer defektif yang terbeli. Nilai mungkin $0,1,2$.
>
> $$
> f(x)=\frac{\binom{3}{x}\binom{5}{2-x}}{\binom{8}{2}},\qquad x=0,1,2.
> $$
>
> Tabel distribusinya:
> 
> | $x$ | 0 | 1 | 2 |
> | --- | --- | --- | --- |
> | $f(x)$ | $10/28$ | $15/28$ | $3/28$ |
> 
> Jumlah peluang $10/28+15/28+3/28=1$.

## Distribusi Kumulatif Diskrit / CDF

### CDF Diskrit

Distribusi kumulatif $F(x)$ dari variabel random diskrit $X$ adalah

$$
F(x)=P(X\le x)=\sum_{t\le x}f(t).
$$

CDF menjawab pertanyaan “paling banyak”, “tidak lebih dari”, atau peluang interval via selisih kumulatif.

**Perbedaan dari PMF.** PMF memberi peluang tepat satu nilai $P(X=x)$. CDF memberi peluang akumulasi sampai nilai $x$.

**Rumus turunan penting.**

$$
P(a<X\le b)=F(b)-F(a).
$$

Untuk diskrit, hati-hati dengan batas terbuka/tertutup karena satu titik bisa punya peluang positif.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Gunakan PMF komputer defektif: $f(0)=10/28$, $f(1)=15/28$, $f(2)=3/28$. Maka
>
> $$
> F(x)=\begin{cases}
> 0, & x<0,\\
> 10/28, & 0\le x<1,\\
> 25/28, & 1\le x<2,\\
> 1, & x\ge2.
> \end{cases}
> $$
>
> Peluang membeli minimal satu defektif adalah
>
> $$
> P(X\ge1)=1-P(X=0)=1-\frac{10}{28}=\frac{18}{28}=\frac{9}{14}.
> $$
>

## Distribusi Peluang Kontinu / PDF

### Fungsi Densitas Peluang

Untuk variabel random kontinu $X$, fungsi $f(x)$ adalah fungsi densitas peluang atau PDF jika

$$
f(x)\ge0\quad\text{untuk semua }x,
$$

$$
\int_{-\infty}^{\infty}f(x)\,dx=1,
$$

serta untuk interval $(a,b)$,

$$
P(a<X<b)=\int_a^b f(x)\,dx.
$$

PDF memberi bentuk kepadatan peluang. Peluang kontinu adalah luas di bawah kurva, bukan tinggi kurva di satu titik.

![Daerah arsir di bawah kurva densitas antara a dan b menyatakan peluang a < X < b](diagrams/luas-pdf-interval.png)

**Perbedaan dari PMF.** Pada kontinu, $f(x)$ bukan $P(X=x)$. Nilai $f(x)$ bisa lebih dari 1 selama total luas tetap 1. Peluang satu titik selalu 0:

$$
P(X=a)=0.
$$

Karena itu

$$
P(a<X\le b)=P(a<X<b)=P(a\le X\le b).
$$

Langkah penggunaannya sebagai berikut.
1. Pastikan fungsi nonnegatif pada domainnya.
1. Pastikan integral total bernilai 1.
1. Untuk peluang interval, integralkan $f(x)$ pada batas interval.
1. Abaikan perbedaan $<$ dan $\le$ untuk batas tunggal pada variabel kontinu.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Misal kesalahan pengukuran temperatur $X$ memiliki PDF
>
> $$
> f(x)=\begin{cases}
> \dfrac{x^2}{3}, & -1<x<2,\\
> 0, & \text{lainnya}.
> \end{cases}
> $$
>
> Cek total luas:
>
> $$
> \int_{-1}^{2}\frac{x^2}{3}\,dx=\left[\frac{x^3}{9}\right]_{-1}^{2}=\frac{8}{9}+\frac{1}{9}=1.
> $$
>
> Peluang $0<X\le1$:
>
> $$
> P(0<X\le1)=\int_0^1\frac{x^2}{3}\,dx=\left[\frac{x^3}{9}\right]_0^1=\frac{1}{9}.
> $$
>

## Distribusi Kumulatif Kontinu / CDF

### CDF Kontinu

Untuk variabel random kontinu $X$ dengan PDF $f(x)$,

$$
F(x)=P(X\le x)=\int_{-\infty}^{x}f(t)\,dt.
$$

Jika turunan ada, maka

$$
f(x)=\frac{d}{dx}F(x).
$$

Selain itu,

$$
P(a<X<b)=F(b)-F(a).
$$

CDF memudahkan peluang interval setelah $F(x)$ diketahui. Untuk fungsi potongan, CDF juga memperjelas peluang akumulatif pada setiap rentang.

**Perbedaan diskrit vs kontinu.** CDF diskrit berbentuk tangga dan loncat pada nilai yang punya massa. CDF kontinu halus/kontinu jika PDF-nya biasa, dan peluang titik nol.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Untuk PDF contoh sebelumnya,
>
> $$
> F(x)=\begin{cases}
> 0, & x\le -1,\\
> \dfrac{x^3+1}{9}, & -1<x<2,\\
> 1, & x\ge2.
> \end{cases}
> $$
>
> Maka
>
> $$
> P(0<X\le1)=F(1)-F(0)=\frac{2}{9}-\frac{1}{9}=\frac{1}{9}.
> $$
>
> Hasilnya sama dengan integral langsung.

## Validasi Fungsi Distribusi

Untuk PMF diskrit: cek semua $f(x)\ge0$ dan $\sum f(x)=1$. Untuk PDF kontinu: cek semua $f(x)\ge0$ pada domain dan $\int f(x)dx=1$. Jika ada konstanta $c$ atau $k$, tentukan dengan memaksa total peluang sama dengan 1.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Misal $X$ kontinu dengan $f(x)=kx$ untuk $0<x<2$ dan 0 selainnya. Agar valid:
>
> $$
> \int_0^2 kx\,dx=k\left[\frac{x^2}{2}\right]_0^2=2k=1.
> $$
>
> Jadi $k=1/2$. Jika diminta $P(1<X<2)$:
>
> $$
> \int_1^2 \frac{x}{2}\,dx=\left[\frac{x^2}{4}\right]_1^2=\frac{3}{4}.
> $$
>


## Distribusi Peluang Gabungan Diskrit

### PMF Gabungan Diskrit

Jika $X$ dan $Y$ adalah variabel random diskrit, distribusi peluang gabungan ditulis

$$
f(x,y)=P(X=x,Y=y).
$$

Fungsi $f(x,y)$ valid jika

$$
f(x,y)\ge0\quad\text{untuk semua }(x,y),
$$

$$
\sum_x\sum_y f(x,y)=1,
$$

serta untuk daerah/himpunan pasangan $A$,

$$
P((X,Y)\in A)=\sum\sum_{(x,y)\in A}f(x,y).
$$

Distribusi gabungan menangkap hubungan simultan dua variabel random, misalnya jumlah ballpoint biru dan merah dalam pengambilan yang sama.

**Perbedaan dari PMF satu variabel.** PMF satu variabel hanya menjelaskan $X$. PMF gabungan menjelaskan pasangan $(X,Y)$, sehingga dapat menjawab probabilitas yang melibatkan dua variabel sekaligus.

Langkah penggunaannya sebagai berikut.
1. Tentukan nilai pasangan $(x,y)$ yang mungkin.
1. Hitung peluang tiap pasangan.
1. Susun tabel dua dimensi.
1. Untuk peluang daerah, jumlahkan sel yang memenuhi kondisi.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Dua ballpoint diambil dari kotak berisi 3 biru, 2 merah, dan 3 hijau. $X=$ jumlah biru, $Y=$ jumlah merah. Total cara memilih 2 dari 8 adalah $\binom{8}{2}=28$. Rumus gabungan:
>
> $$
> f(x,y)=\frac{\binom{3}{x}\binom{2}{y}\binom{3}{2-x-y}}{\binom{8}{2}},
> $$
>
> untuk $x=0,1,2$, $y=0,1,2$, dan $0\le x+y\le2$.
> 
> | $f(x,y)$ | $x=0$ | $x=1$ | $x=2$ | Total baris |
> | --- | --- | --- | --- | --- |
> | $y=0$ | $3/28$ | $9/28$ | $3/28$ | $15/28$ |
> | $y=1$ | $3/14$ | $3/14$ | $0$ | $3/7$ |
> | $y=2$ | $1/28$ | $0$ | $0$ | $1/28$ |
> | Total kolom | $5/14$ | $15/28$ | $3/28$ | $1$ |
> 
> Untuk $A=\{(x,y)\mid x+y\le1\}$,
>
> $$
> P((X,Y)\in A)=f(0,0)+f(0,1)+f(1,0)=\frac{3}{28}+\frac{3}{14}+\frac{9}{28}=\frac{9}{14}.
> $$
>

## Distribusi Densitas Gabungan Kontinu

### PDF Gabungan Kontinu

Untuk variabel random kontinu $X,Y$, fungsi $f(x,y)$ adalah densitas gabungan jika

$$
f(x,y)\ge0\quad\text{untuk semua }(x,y),
$$

$$
\int_{-\infty}^{\infty}\int_{-\infty}^{\infty}f(x,y)\,dx\,dy=1,
$$

serta untuk daerah $A$ di bidang $xy$,

$$
P((X,Y)\in A)=\iint_A f(x,y)\,dx\,dy.
$$

Menghitung peluang pasangan nilai kontinu berada dalam suatu daerah, bukan hanya interval satu dimensi.

**Perbedaan dari diskrit.** Diskrit menjumlahkan sel tabel. Kontinu mengintegralkan volume di bawah permukaan densitas di atas daerah $A$.

Langkah penggunaannya sebagai berikut.
1. Gambar atau pahami domain yang membuat $f(x,y)>0$.
1. Validasi integral total sama dengan 1.
1. Ubah syarat soal menjadi daerah integrasi $A$.
1. Tentukan batas integral yang benar dan integralkan.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Misal
>
> $$
> f(x,y)=\begin{cases}
> \dfrac{2}{5}(2x+3y), & 0\le x\le1,
> 0\le y\le1,\\
> 0, & \text{lainnya}.
> \end{cases}
> $$
>
> Validasi:
>
> $$
> \int_0^1\int_0^1 \frac{2}{5}(2x+3y)\,dx\,dy=1.
> $$
>
> Untuk $A=\{(x,y)\mid 0<x<1/2,\;1/4<y<1/2\}$,
>
> $$
> P((X,Y)\in A)=\int_{1/4}^{1/2}\int_0^{1/2}\frac{2}{5}(2x+3y)\,dx\,dy=\frac{13}{160}.
> $$
>

## Distribusi Marginal

### Marginal Diskrit dan Kontinu

Untuk distribusi gabungan $f(x,y)$, distribusi marginal $X$ dan $Y$ adalah distribusi masing-masing variabel setelah variabel lain dieliminasi.

Kasus diskrit:

$$
g(x)=\sum_y f(x,y),\qquad h(y)=\sum_x f(x,y).
$$

Kasus kontinu:

$$
g(x)=\int_{-\infty}^{\infty} f(x,y)\,dy,
\qquad
h(y)=\int_{-\infty}^{\infty} f(x,y)\,dx.
$$

Marginal menjawab peluang satu variabel saja dari distribusi gabungan. Dalam tabel diskrit, marginal adalah total kolom/baris.

**Perbedaan dari gabungan.** Gabungan mempertahankan informasi pasangan. Marginal mengabaikan variabel lain dengan menjumlahkan/mengintegralkan semua kemungkinan variabel tersebut.

Langkah penggunaannya sebagai berikut.
1. Untuk $g(x)$, tahan $x$ dan jumlahkan/integralkan terhadap $y$.
1. Untuk $h(y)$, tahan $y$ dan jumlahkan/integralkan terhadap $x$.
1. Tulis domain marginal yang benar.
1. Cek marginal valid: totalnya 1.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Dari tabel ballpoint, marginal $X$:
>
> $$
> g(0)=f(0,0)+f(0,1)+f(0,2)=\frac{3}{28}+\frac{3}{14}+\frac{1}{28}=\frac{5}{14},
> $$
>
> $$
> g(1)=\frac{9}{28}+\frac{3}{14}+0=\frac{15}{28},\qquad
> g(2)=\frac{3}{28}.
> $$
>
> Jadi distribusi $X$ adalah
> 
> | $x$ | 0 | 1 | 2 |
> | --- | --- | --- | --- |
> | $g(x)$ | $5/14$ | $15/28$ | $3/28$ |
> 

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Untuk PDF gabungan $f(x,y)=\frac{2}{5}(2x+3y)$ pada $0\le x,y\le1$,
>
> $$
> g(x)=\int_0^1\frac{2}{5}(2x+3y)\,dy=\frac{4x+3}{5},\qquad 0\le x\le1.
> $$
>
> $$
> h(y)=\int_0^1\frac{2}{5}(2x+3y)\,dx=\frac{2(1+3y)}{5},\qquad 0\le y\le1.
> $$
>
> Di luar interval, marginal bernilai 0.

## Distribusi Bersyarat Variabel Random

Untuk variabel random diskrit atau kontinu $X,Y$ dengan gabungan $f(x,y)$ dan marginal $g(x),h(y)$,

$$
f(y\mid x)=\frac{f(x,y)}{g(x)},\qquad g(x)>0,
$$

$$
f(x\mid y)=\frac{f(x,y)}{h(y)},\qquad h(y)>0.
$$

Distribusi bersyarat menjelaskan perilaku satu variabel setelah nilai variabel lain diketahui. Ini adalah analog peluang bersyarat pada materi Probabilitas untuk variabel random.

**Perbedaan dari marginal.** Marginal mengabaikan variabel lain. Bersyarat justru mengunci variabel lain pada nilai tertentu, lalu menormalisasi distribusi pada potongan tersebut.

Kata kunci: “diberikan $Y=1$”, “given $X=x$”, “diketahui proporsi walk-in $y$”, atau probabilitas interval dengan syarat nilai variabel lain.

Langkah penggunaannya sebagai berikut.
1. Hitung marginal dari variabel yang menjadi syarat.
1. Bagi gabungan dengan marginal tersebut.
1. Gunakan distribusi bersyarat untuk menghitung peluang yang diminta.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Dari tabel ballpoint, cari distribusi $X$ diberikan $Y=1$. Marginal
>
> $$
> h(1)=f(0,1)+f(1,1)+f(2,1)=\frac{3}{14}+\frac{3}{14}+0=\frac{3}{7}.
> $$
>
> Maka
>
> $$
> f(0\mid1)=\frac{3/14}{3/7}=\frac12,
> \quad
> f(1\mid1)=\frac{3/14}{3/7}=\frac12,
> \quad
> f(2\mid1)=0.
> $$
>
> Jadi $P(X=0\mid Y=1)=1/2$.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Misal
>
> $$
> f(x,y)=\begin{cases}
> \dfrac{x(1+3y^2)}{4}, & 0<x<2,\;0<y<1,\\
> 0, & \text{lainnya}.
> \end{cases}
> $$
>
> Marginal
>
> $$
> h(y)=\int_0^2\frac{x(1+3y^2)}{4}\,dx=\frac{1+3y^2}{2}.
> $$
>
> Maka
>
> $$
> f(x\mid y)=\frac{f(x,y)}{h(y)}=\frac{x}{2},\qquad 0<x<2.
> $$
>
> Peluang bersyarat:
>
> $$
> P\left(\frac14<X<\frac12\mid Y=\frac13\right)=\int_{1/4}^{1/2}\frac{x}{2}\,dx=\left[\frac{x^2}{4}\right]_{1/4}^{1/2}=\frac{3}{64}.
> $$
>

## Independensi Statistik Variabel Random

Variabel random $X$ dan $Y$ independen secara statistik jika dan hanya jika

$$
f(x,y)=g(x)h(y)
$$

untuk semua pasangan $(x,y)$ dalam domainnya. Untuk $n$ variabel random,

$$
f(x_1,x_2,\ldots,x_n)=f_1(x_1)f_2(x_2)\cdots f_n(x_n).
$$

Jika independen, peluang gabungan pecah menjadi hasil kali marginal. Ini menyederhanakan perhitungan dan menunjukkan bahwa informasi tentang satu variabel tidak mengubah distribusi variabel lain.

**Perbedaan dari independensi kejadian.** Materi Probabilitas membahas independensi kejadian seperti $A$ dan $B$. Di sini yang independen adalah variabel random; syaratnya harus berlaku untuk semua nilai, bukan hanya satu kejadian tertentu.

Ketika soal menyatakan variabel dipilih independen, atau ketika diminta membuktikan apakah dua variabel independen dari gabungan dan marginalnya.

Langkah penggunaannya sebagai berikut.
1. Hitung marginal $g(x)$ dan $h(y)$.
1. Kalikan $g(x)h(y)$.
1. Bandingkan dengan $f(x,y)$ pada seluruh domain.
1. Jika ada satu pasangan yang tidak sama, variabel tidak independen.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Pada tabel ballpoint, pilih pasangan $(0,1)$. Diketahui
>
> $$
> f(0,1)=\frac{3}{14},\qquad g(0)=\frac{5}{14},\qquad h(1)=\frac{3}{7}.
> $$
>
> Produk marginal:
>
> $$
> g(0)h(1)=\frac{5}{14}\cdot\frac{3}{7}=\frac{15}{98}.
> $$
>
> Karena
>
> $$
> \frac{3}{14}=\frac{21}{98}\ne\frac{15}{98},
> $$
>
> maka $X$ dan $Y$ tidak independen.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Untuk PDF gabungan
>
> $$
> f(x,y)=\frac{x(1+3y^2)}{4},\quad 0<x<2,\;0<y<1,
> $$
>
> sebelumnya diperoleh
>
> $$
> g(x)=\frac{x}{2},\qquad h(y)=\frac{1+3y^2}{2}.
> $$
>
> Maka
>
> $$
> g(x)h(y)=\frac{x}{2}\cdot\frac{1+3y^2}{2}=\frac{x(1+3y^2)}{4}=f(x,y).
> $$
>
> Jadi $X$ dan $Y$ independen.

