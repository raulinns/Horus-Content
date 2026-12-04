---
title: Nilai Ekspektasi
---

## Gambaran besar

Distribusi peluang memuat seluruh informasi tentang variabel random, tetapi soal sering hanya menanyakan pusat dan sebarannya. Nilai ekspektasi merangkum pusat distribusi, sedangkan variansi, simpangan baku, kovariansi, dan koefisien korelasi merangkum sebaran dan hubungan antarvariabel. Halaman ini juga membahas rataan dan variansi kombinasi linear serta Teorema Chebyshev, yaitu batas peluang yang berlaku tanpa mengetahui bentuk distribusi.

## Rataan atau Nilai Ekspektasi

Nilai ekspektasi merangkum pusat distribusi peluang sebagai rata-rata berbobot semua nilai yang mungkin. Bobot setiap nilai adalah peluang atau densitasnya. Karena itu, nilai ekspektasi adalah nilai jangka panjang secara teoretis, bukan nilai yang harus muncul pada satu percobaan.

### Rataan Variabel Random

Jika $X$ diskrit dengan PMF $f(x)$, rataan atau nilai ekspektasi $X$ adalah

$$
\mu_X=E(X)=\sum_x x f(x).
$$

Jika $X$ kontinu dengan PDF $f(x)$, rataan $X$ adalah

$$
\mu_X=E(X)=\int_{-\infty}^{\infty}x f(x)\,dx,
$$

selama jumlah atau integral tersebut konvergen.

**Arti simbol.**
- $X$: variabel random; $x$: salah satu nilai yang mungkin.
- $f(x)$: PMF pada kasus diskrit atau PDF pada kasus kontinu.
- $\mu_X$: pusat distribusi atau nilai rata-rata teoretis $X$.

**Rataan sampel dan ekspektasi tidak sama.** Rataan sampel dihitung dari data yang benar-benar diamati, sedangkan $E(X)$ dihitung dari model peluang. Rataan sampel mendekati ekspektasi ketika eksperimen diulang sangat banyak, tetapi pada sampel kecil keduanya dapat berbeda.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Dua mata uang adil dilempar bersama. Jika $X$ adalah banyak muka, maka
>
> $$
> P(X=0)=\frac14,\qquad P(X=1)=\frac12,\qquad P(X=2)=\frac14.
> $$
>
> Dengan demikian,
>
> $$
> E(X)=0\left(\frac14\right)+1\left(\frac12\right)+2\left(\frac14\right)=1.
> $$
>
> Dalam 16 pengulangan pada slide, hasil empirisnya adalah 4 kali tanpa muka, 7 kali satu muka, dan 5 kali dua muka, sehingga rataan sampelnya
>
> $$
> \bar{x}=\frac{0(4)+1(7)+2(5)}{16}=\frac{17}{16}=1{,}0625.
> $$
>
> Perbedaan $1{,}0625$ dan $1$ adalah variasi sampel, bukan kontradiksi.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Sebuah produk memiliki 4 komponen baik dan 3 rusak. Tiga komponen diambil tanpa pengembalian. Jika $X$ adalah banyak komponen baik yang terambil, maka
>
> $$
> f(x)=\frac{\binom{4}{x}\binom{3}{3-x}}{\binom{7}{3}},\qquad x=0,1,2,3.
> $$
>
> Rataannya
>
> $$
> E(X)=\sum_{x=0}^{3}x f(x)
> =1\left(\frac{12}{35}\right)+2\left(\frac{18}{35}\right)+3\left(\frac{4}{35}\right)
> =\frac{12}{7}.
> $$
>
> Nilai $12/7$ tidak perlu menjadi nilai yang mungkin bagi $X$; ekspektasi adalah pusat distribusi, bukan outcome tunggal.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Misalkan
>
> $$
> f(x)=\begin{cases}
> \dfrac{20000}{x^3}, & x>100,\\
> 0, & \text{lainnya}.
> \end{cases}
> $$
>
> Rataannya adalah
>
> $$
> E(X)=\int_{100}^{\infty}x\frac{20000}{x^3}\,dx
> =20000\int_{100}^{\infty}\frac{1}{x^2}\,dx
> =200.
> $$
>
> Sebelum menghitung rataan, PDF harus valid; di sini $\int_{100}^{\infty}20000/x^3\,dx=1$.

## Ekspektasi Fungsi Variabel Random

Sering kali yang dicari bukan rataan $X$, melainkan rataan suatu transformasi $g(X)$, misalnya biaya $X^2+X-2$. Distribusi $g(X)$ tidak perlu dicari lebih dahulu.

### Ekspektasi Fungsi Satu Variabel

Untuk fungsi $g$, berlaku

$$
E[g(X)]=\sum_x g(x)f(x)
$$

pada kasus diskrit dan

$$
E[g(X)]=\int_{-\infty}^{\infty}g(x)f(x)\,dx
$$

pada kasus kontinu, selama ekspektasi ada.

### Ekspektasi Fungsi Dua Variabel

Jika $X,Y$ memiliki distribusi gabungan $f(x,y)$, maka untuk fungsi $g(X,Y)$,

$$
E[g(X,Y)]=\sum_x\sum_y g(x,y)f(x,y)
$$

pada kasus diskrit dan

$$
E[g(X,Y)]=\int_{-\infty}^{\infty}\int_{-\infty}^{\infty}
g(x,y)f(x,y)\,dx\,dy
$$

pada kasus kontinu. Batas integral efektif harus mengikuti domain tempat $f(x,y)>0$.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Diberikan PDF gabungan
>
> $$
> f(x,y)=\begin{cases}
> \dfrac{x(1+3y^2)}{4}, & 0<x<2,\;0<y<1,\\
> 0, & \text{lainnya}.
> \end{cases}
> $$
>
> Untuk $g(X,Y)=Y/X$, faktor $x$ saling menghapus:
>
> $$
> E\left(\frac{Y}{X}\right)
> =\int_0^1\int_0^2 \frac{y}{x}\frac{x(1+3y^2)}{4}\,dx\,dy
> =\frac58.
> $$
>
> Rasio hanya aman digunakan karena integrannya setelah dikalikan PDF terdefinisi dan integralnya konvergen pada domain tersebut.

## Sifat Linear Ekspektasi

### Linearitas Ekspektasi

Untuk konstanta $a,b$ dan fungsi yang ekspektasinya ada,

$$
E(aX+b)=aE(X)+b.
$$

Lebih umum,

$$
E[g(X)+h(X)]=E[g(X)]+E[h(X)],
$$

dan untuk dua variabel random,

$$
E[g(X,Y)\pm h(X,Y)]=E[g(X,Y)]\pm E[h(X,Y)].
$$

Linearitas tidak mensyaratkan independensi.

Untuk kombinasi linear banyak variabel,

$$
E\left(\sum_{i=1}^{n}a_iX_i+c\right)
=\sum_{i=1}^{n}a_iE(X_i)+c.
$$

Konstanta bergeser penuh pada rataan, sedangkan koefisien mengalikan rataan.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Misalkan $g(X)=X^2+X-2$. Dengan linearitas,
>
> $$
> E[g(X)]=E(X^2)+E(X)-2.
> $$
>
> Untuk PDF $f(x)=2(x-1)$ pada $1<x<2$,
>
> $$
> E(X)=\int_1^2 2x(x-1)\,dx=\frac53,
> $$
>
> $$
> E(X^2)=\int_1^2 2x^2(x-1)\,dx=\frac{17}{6}.
> $$
>
> Jadi
>
> $$
> E[g(X)]=\frac{17}{6}+\frac53-2=\frac52.
> $$
>

### Ekspektasi Produk Variabel Independen

Jika $X$ dan $Y$ independen dan ekspektasinya ada, maka

$$
E(XY)=E(X)E(Y).
$$

Implikasi sebaliknya tidak selalu benar: kesamaan ini saja tidak cukup untuk membuktikan independensi.

## Variansi dan Simpangan Baku

Rataan menunjukkan pusat, tetapi tidak menunjukkan seberapa tersebar nilai $X$. Variansi mengukur rata-rata kuadrat jarak terhadap rataan. Pengkuadratan mencegah deviasi positif dan negatif saling menghapus.

Jika $\mu_X=E(X)$, variansi $X$ adalah

$$
\operatorname{Var}(X)=\sigma_X^2=E[(X-\mu_X)^2].
$$

Secara eksplisit,

$$
\sigma_X^2=\sum_x(x-\mu_X)^2f(x)
$$

untuk $X$ diskrit dan

$$
\sigma_X^2=\int_{-\infty}^{\infty}(x-\mu_X)^2f(x)\,dx
$$

untuk $X$ kontinu. Simpangan baku adalah

$$
\sigma_X=\sqrt{\operatorname{Var}(X)}.
$$

Variansi bersatuan kuadrat dari satuan $X$, sedangkan simpangan baku kembali ke satuan asli. Karena merupakan ekspektasi kuadrat, $\operatorname{Var}(X)\ge0$.

### Rumus Komputasi Variansi

$$
\operatorname{Var}(X)=E(X^2)-[E(X)]^2=E(X^2)-\mu_X^2.
$$

Rumus ini biasanya lebih cepat daripada menghitung $E[(X-\mu_X)^2]$ langsung.

**Prosedur cepat.**
1. Hitung $E(X)$.
1. Hitung $E(X^2)$ dengan mengganti nilai $x$ oleh $x^2$ dalam jumlah atau integral.
1. Kurangkan $[E(X)]^2$ dari $E(X^2)$.
1. Ambil akar jika yang diminta simpangan baku.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Diberikan
>
> $$
> \begin{array}{c|ccc}
> x&1&2&3\\ \hline
> f(x)&0{,}3&0{,}4&0{,}3
> \end{array}
> $$
>
> Rataannya $\mu=1(0{,}3)+2(0{,}4)+3(0{,}3)=2$. Maka
>
> $$
> \operatorname{Var}(X)
> =(1-2)^2(0{,}3)+(2-2)^2(0{,}4)+(3-2)^2(0{,}3)=0{,}6.
> $$
>
> Simpangan bakunya $\sigma=\sqrt{0{,}6}$.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Untuk distribusi
>
> $$
> \begin{array}{c|cccc}
> x&0&1&2&3\\ \hline
> f(x)&0{,}51&0{,}38&0{,}10&0{,}01
> \end{array}
> $$
>
> diperoleh
>
> $$
> E(X)=0{,}61,
> \qquad
> E(X^2)=0{,}87.
> $$
>
> Jadi
>
> $$
> \operatorname{Var}(X)=0{,}87-(0{,}61)^2=0{,}4979.
> $$
>

## Kovariansi

Variansi mengukur penyebaran satu variabel. Kovariansi mengukur kecenderungan dua variabel bergerak bersama secara linear.

Untuk $\mu_X=E(X)$ dan $\mu_Y=E(Y)$,

$$
\operatorname{Cov}(X,Y)=\sigma_{XY}
=E[(X-\mu_X)(Y-\mu_Y)].
$$

Pada kasus diskrit,

$$
\sigma_{XY}=\sum_x\sum_y(x-\mu_X)(y-\mu_Y)f(x,y),
$$

dan pada kasus kontinu,

$$
\sigma_{XY}=\int_{-\infty}^{\infty}\int_{-\infty}^{\infty}
(x-\mu_X)(y-\mu_Y)f(x,y)\,dx\,dy.
$$

Interpretasi tanda:
- $\operatorname{Cov}(X,Y)>0$: nilai besar $X$ cenderung bersama nilai besar $Y$.
- $\operatorname{Cov}(X,Y)<0$: nilai besar $X$ cenderung bersama nilai kecil $Y$.
- $\operatorname{Cov}(X,Y)=0$: tidak ada asosiasi linear yang terdeteksi; belum tentu independen.

### Rumus Komputasi Kovariansi

$$
\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y).
$$

Jika $X$ dan $Y$ independen, maka $E(XY)=E(X)E(Y)$ sehingga kovariansinya nol. Sebaliknya, kovariansi nol tidak selalu berarti independen.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Gunakan distribusi gabungan ballpoint pada bagian sebelumnya. Dari marginal diperoleh
>
> $$
> E(X)=\frac34,
> \qquad
> E(Y)=\frac12.
> $$
>
> Satu-satunya sel dengan $xy\ne0$ dan peluang positif adalah $(1,1)$, sehingga
>
> $$
> E(XY)=\sum_x\sum_yxyf(x,y)=1\cdot1\cdot\frac{3}{14}=\frac{3}{14}.
> $$
>
> Maka
>
> $$
> \operatorname{Cov}(X,Y)
> =\frac{3}{14}-\left(\frac34\right)\left(\frac12\right)
> =-\frac{9}{56}.
> $$
>
> Tanda negatif sesuai konteks: karena hanya dua ballpoint diambil, memperoleh lebih banyak biru menyisakan lebih sedikit tempat bagi merah.

## Koefisien Korelasi

Nilai kovariansi bergantung pada satuan $X$ dan $Y$, sehingga besarannya sulit dibandingkan lintas masalah. Koefisien korelasi menormalkan kovariansi dengan simpangan baku.

Jika $\sigma_X>0$ dan $\sigma_Y>0$, koefisien korelasi $X$ dan $Y$ adalah

$$
\rho_{XY}=\frac{\operatorname{Cov}(X,Y)}{\sigma_X\sigma_Y}.
$$

Selalu berlaku

$$
-1\le\rho_{XY}\le1.
$$

Nilai mendekati $1$ menunjukkan hubungan linear positif kuat; mendekati $-1$ menunjukkan hubungan linear negatif kuat; mendekati $0$ menunjukkan hubungan linear lemah. Korelasi tidak membuktikan sebab-akibat dan tidak menangkap semua bentuk hubungan nonlinier.

## Rataan dan Variansi Kombinasi Linear

### Transformasi Linear Satu Variabel

Untuk konstanta $a,b$,

$$
E(aX+b)=aE(X)+b,
$$

$$
\operatorname{Var}(aX+b)=a^2\operatorname{Var}(X),
$$

$$
\operatorname{SD}(aX+b)=|a|\operatorname{SD}(X).
$$

Konstanta $b$ menggeser pusat tetapi tidak mengubah penyebaran.

### Variansi Kombinasi Linear Dua Variabel

Untuk konstanta $a,b,c$,

$$
E(aX+bY+c)=aE(X)+bE(Y)+c,
$$

$$
\operatorname{Var}(aX+bY+c)
=a^2\operatorname{Var}(X)+b^2\operatorname{Var}(Y)
+2ab\operatorname{Cov}(X,Y).
$$

Jika $X$ dan $Y$ independen, kovariansi nol dan suku silang hilang.

Untuk banyak variabel,

$$
\operatorname{Var}\left(\sum_{i=1}^{n}a_iX_i\right)
=\sum_{i=1}^{n}a_i^2\operatorname{Var}(X_i)
+2\sum_{i<j}a_i a_j\operatorname{Cov}(X_i,X_j).
$$

Jika semua pasangan independen, semua suku kovariansi nol.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Diketahui
>
> $$
> \operatorname{Var}(X)=2,
> \qquad
> \operatorname{Var}(Y)=4,
> \qquad
> \operatorname{Cov}(X,Y)=-2.
> $$
>
> Untuk $Z=3X-4Y+8$,
>
> $$
> \begin{aligned}
> \operatorname{Var}(Z)
> &=3^2\operatorname{Var}(X)+(-4)^2\operatorname{Var}(Y)
> +2(3)(-4)\operatorname{Cov}(X,Y)\\
> &=9(2)+16(4)-24(-2)\\
> &=130.
> \end{aligned}
> $$
>
> Konstanta $8$ tidak muncul karena penambahan konstanta tidak mengubah variansi.

## Teorema Chebyshev

Teorema Chebyshev memberi batas probabilitas hanya dari rataan dan variansi. Bentuk distribusi tidak perlu diketahui. Karena berlaku sangat umum, batasnya sering konservatif.

Untuk variabel random $X$ dengan rataan $\mu$ dan simpangan baku hingga $\sigma$, serta $k>1$,

$$
P(|X-\mu|<k\sigma)\ge1-\frac{1}{k^2}.
$$

Bentuk komplemennya,

$$
P(|X-\mu|\ge k\sigma)\le\frac{1}{k^2}.
$$

Ekuivalen dengan

$$
P(\mu-k\sigma<X<\mu+k\sigma)\ge1-\frac{1}{k^2}.
$$

**Cara memilih $k$.** Cocokkan interval soal dengan $\mu\pm k\sigma$:

$$
k=\frac{\text{jarak batas dari }\mu}{\sigma}.
$$

Jika interval tidak simetris terhadap $\mu$, gunakan interval simetris terbesar yang terkandung di dalam interval yang ditanya untuk memperoleh batas bawah yang sah.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Diketahui $\mu=8$ dan $\sigma^2=9$, sehingga $\sigma=3$. Interval $(-4,20)$ adalah
>
> $$
> 8-4(3)<X<8+4(3),
> $$
>
> sehingga $k=4$. Maka
>
> $$
> P(-4<X<20)\ge1-\frac{1}{4^2}=\frac{15}{16}.
> $$
>
> Hasil ini adalah batas bawah, bukan nilai peluang eksak.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Waktu antar-kesalahan perangkat lunak memiliki $\mu=900$ jam dan $\sigma=50$ jam. Nilai 700 jam berjarak
>
> $$
> k=\frac{900-700}{50}=4
> $$
>
> simpangan baku dari rataan. Chebyshev memberi
>
> $$
> P(|X-900|\ge200)\le\frac{1}{16}=0{,}0625.
> $$
>
> Jika distribusi juga diasumsikan simetris terhadap rataan, kedua ekor memiliki peluang sama, sehingga
>
> $$
> P(X\le700)\le\frac{0{,}0625}{2}=0{,}03125.
> $$
>
> Tanpa asumsi simetri, Chebyshev hanya menjamin batas satu sisi yang lebih longgar $P(X\le700)\le0{,}0625$.

## Peta Hubungan Rumus

| **Target** | **Rumus utama** |
| --- | --- |
| Pusat satu variabel | $E(X)=\sum xf(x)$ atau $\int xf(x)\,dx$ |
| Rataan transformasi | $E[g(X)]=\sum g(x)f(x)$ atau $\int g(x)f(x)\,dx$ |
| Penyebaran satu variabel | $\operatorname{Var}(X)=E(X^2)-[E(X)]^2$ |
| Gerak bersama dua variabel | $\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)$ |
| Hubungan linear tanpa satuan | $\rho_{XY}=\operatorname{Cov}(X,Y)/(\sigma_X\sigma_Y)$ |
| Variansi kombinasi linear | $a^2\sigma_X^2+b^2\sigma_Y^2+2ab\sigma_{XY}$ |
| Distribusi tidak diketahui | Chebyshev: $P(|X-\mu|\ge k\sigma)\le1/k^2$ |

> [!warning] Miskonsepsi umum
> Jangan menghitung $E[g(X)]$ sebagai $g(E[X])$ kecuali ada alasan khusus; secara umum keduanya berbeda. Jangan menghapus suku kovariansi pada variansi kombinasi linear tanpa independensi atau informasi kovariansi nol. Jangan menyimpulkan independensi hanya dari kovariansi nol. Pada Chebyshev, ubah variansi menjadi simpangan baku sebelum mencari $k$, dan bedakan batas peluang dari nilai peluang eksak.

