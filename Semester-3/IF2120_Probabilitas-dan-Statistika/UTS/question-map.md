---
title: Peta Soal
---

## UTS

Cakupan dan soal UTS belum diberikan. Tabel berikut memetakan kalimat yang sering muncul pada soal ke konsep, rumus, dan materi yang dipakai untuk menjawabnya.

| Kalimat soal | Konsep atau rumus | Tindakan cepat | Materi terkait |
| --- | --- | --- | --- |
| “Semua kemungkinan” | Ruang sampel $S$ | Daftar outcome atau pakai pencacahan. | Probabilitas |
| “Tepat kejadian $A$” | $P(A)$ | Jika outcome sama mungkin, hitung $n/N$; jika tidak, jumlahkan bobot titik sampel. | Probabilitas |
| “$A$ atau $B$” | $P(A\cup B)$ | Pakai $P(A)+P(B)-P(A\cap B)$; jika saling lepas, irisannya nol. | Probabilitas |
| “Minimal satu” | Komplemen | Hitung $1-P(\text{tidak ada})$. | Probabilitas |
| “Diketahui $A$” | $P(B\mid A)$ | Jadikan $A$ penyebut: $P(A\cap B)/P(A)$. | Probabilitas |
| “$A$ dan $B$ berurutan” | Aturan perkalian | Pakai $P(A)P(B\mid A)$; perbarui peluang bila tanpa pengembalian. | Probabilitas |
| “Independen” | $P(A\cap B)=P(A)P(B)$ | Peluang antartahap tidak diperbarui. | Probabilitas |
| “Berasal dari penyebab mana setelah evidence” | Aturan Bayes | Pembilang dari penyebab itu; penyebut dari total probability evidence. | Probabilitas |
| “Jumlah atau cacah” | PMF diskrit | Susun tabel $x$ dan $f(x)$, lalu jumlahkan. | Variabel Random |
| “Ukuran kontinu” | PDF kontinu | Integralkan $f(x)$ pada interval. | Variabel Random |
| “Paling banyak” atau “tidak lebih dari” | CDF $F(x)$ | Pakai $F(x)=P(X\le x)$ dan selisih CDF. | Variabel Random |
| “Dua variabel sekaligus” | Distribusi gabungan | Diskrit: jumlahkan sel; kontinu: integral ganda pada daerah. | Variabel Random |
| “Distribusi $X$ saja dari gabungan” | Marginal $g(x)$ | Jumlahkan atau integralkan terhadap $y$. | Variabel Random |
| “Diberikan $Y=y$” | Distribusi bersyarat $f(x\mid y)$ | Bagi distribusi gabungan dengan marginal $h(y)$. | Variabel Random |
| “Apakah $X$ dan $Y$ independen” | $f(x,y)=g(x)h(y)$ | Periksa seluruh domain; satu pasangan yang gagal cukup untuk menolak independensi. | Variabel Random |
| “Rataan” atau “expected value” | $E(X)$ atau $E[g(X)]$ | Kalikan setiap nilai fungsi dengan peluang atau densitas, lalu jumlahkan atau integralkan. | Nilai Ekspektasi |
| “Variansi” atau “simpangan baku” | $E(X^2)-[E(X)]^2$ | Hitung $E(X)$ dan $E(X^2)$; ambil akar hanya bila diminta simpangan baku. | Nilai Ekspektasi |
| “Bergerak bersama” | $\operatorname{Cov}(X,Y)$ | Hitung $E(XY)-E(X)E(Y)$; tandanya menunjukkan arah asosiasi linear. | Nilai Ekspektasi |
| “Korelasi” | $\rho_{XY}$ | Bagi kovariansi dengan $\sigma_X\sigma_Y$; hasilnya harus berada pada $[-1,1]$. | Nilai Ekspektasi |
| “Kombinasi linear” | Linearitas dan variansi gabungan | Pada rataan, koefisien tetap linear; pada variansi, kuadratkan koefisien dan sertakan kovariansi. | Nilai Ekspektasi |
| “Distribusi tidak diketahui” | Teorema Chebyshev | Ubah jarak dari rataan menjadi $k$ simpangan baku, lalu pakai batas $1/k^2$. | Nilai Ekspektasi |

Urutan menjawab soal hitungan adalah sebagai berikut.

1. Tulis definisi kejadian atau variabel random sebelum memakai angka.
2. Tentukan tipenya: diskrit atau kontinu, satu variabel atau gabungan, serta apakah yang ditanya peluang, rataan, sebaran, atau batas.
3. Tentukan ruang sampel atau domain, karena banyak kesalahan berasal dari domain yang salah.
4. Pilih operasinya: jumlah, integral, komplemen, total probability, Bayes, ekspektasi, atau Chebyshev.
5. Periksa kewajaran hasil: peluang berada pada $[0,1]$, total PMF atau PDF sama dengan 1, variansi tidak negatif, korelasi berada pada $[-1,1]$, dan batas Chebyshev bukan peluang eksak.

## UAS

Cakupan dan soal UAS dibahas pada folder UAS IF2120.

## Latihan Pendahuluan Statistika

Latihan belum diberikan.

## Latihan Probabilitas

### Soal hitungan

Suatu penyakit memiliki prevalensi $P(D)=0{,}05$. Tes memberi hasil positif pada orang sakit dengan peluang $P(+\mid D)=0{,}90$, dan memberi hasil positif palsu dengan peluang $P(+\mid D^c)=0{,}10$. Hitung peluang seseorang benar-benar sakit jika hasil tesnya positif.

> [!example]- Jawaban
> Rumus Bayes dengan partisi $D$ dan $D^c$:
>
> $$
> P(D\mid +)=\frac{P(D)P(+\mid D)}{P(D)P(+\mid D)+P(D^c)P(+\mid D^c)}
> $$
>
> Substitusi:
>
> $$
> \begin{aligned}
> P(D\mid +) &= \frac{0{,}05(0{,}90)}{0{,}05(0{,}90)+0{,}95(0{,}10)} \\
>            &= \frac{0{,}045}{0{,}140} \\
>            &\approx 0{,}3214
> \end{aligned}
> $$
>
> Tafsir: meskipun sensitivitas tes tinggi, prevalensi yang rendah membuat peluang posterior hanya sekitar 32,14%.

## Latihan Variabel Random

### Soal hitungan

Sebuah kotak berisi 4 barang baik dan 2 barang cacat. Dua barang diambil tanpa pengembalian, dan $X$ menyatakan banyak barang cacat yang terambil. (a) Tentukan PMF $X$. (b) Hitung peluang terambil minimal satu barang cacat.

> [!example]- Jawaban
> **(a)**
>
> Rumus PMF hipergeometrik:
>
> $$
> f(x)=\frac{\binom{2}{x}\binom{4}{2-x}}{\binom{6}{2}},\qquad x=0,1,2
> $$
>
> Hasil:
>
> $$
> f(0)=\frac{6}{15},\qquad f(1)=\frac{8}{15},\qquad f(2)=\frac{1}{15}
> $$
>
> **(b)**
>
> Pakai komplemen:
>
> $$
> P(X\ge1)=1-f(0)=1-\frac{6}{15}=\frac{3}{5}
> $$

Misalkan $X$ kontinu dengan $f(x)=2x$ untuk $0<x<1$ dan $f(x)=0$ di luar interval itu. (a) Periksa bahwa $f$ adalah PDF yang valid. (b) Hitung $P(0{,}25<X<0{,}75)$.

> [!example]- Jawaban
> **(a)**
>
> Fungsi tidak negatif pada domainnya, dan total luasnya:
>
> $$
> \int_0^1 2x\,dx=\left[x^2\right]_0^1=1
> $$
>
> **(b)**
>
> Integralkan pada interval:
>
> $$
> \begin{aligned}
> P(0{,}25<X<0{,}75) &= \int_{1/4}^{3/4}2x\,dx \\
>                    &= \frac{9}{16}-\frac{1}{16} \\
>                    &= \frac{1}{2}
> \end{aligned}
> $$

PMF gabungan $X$ dan $Y$ adalah $f(0,0)=0{,}2$, $f(1,0)=0{,}3$, $f(0,1)=0{,}1$, dan $f(1,1)=0{,}4$. (a) Tentukan distribusi marginal $X$ dan $Y$. (b) Hitung $P(X=1\mid Y=0)$. (c) Periksa apakah $X$ dan $Y$ independen.

> [!example]- Jawaban
> **(a)**
>
> Jumlahkan sel pada setiap kolom dan baris:
>
> $$
> g(0)=0{,}2+0{,}1=0{,}3,\qquad g(1)=0{,}7
> $$
>
> $$
> h(0)=0{,}2+0{,}3=0{,}5,\qquad h(1)=0{,}5
> $$
>
> **(b)**
>
> Rumus distribusi bersyarat:
>
> $$
> f(1\mid 0)=\frac{f(1,0)}{h(0)}=\frac{0{,}3}{0{,}5}=0{,}6
> $$
>
> **(c)**
>
> Periksa pasangan $(0,0)$:
>
> $$
> g(0)h(0)=0{,}3(0{,}5)=0{,}15\ne0{,}2=f(0,0)
> $$
>
> Hasil: satu pasangan sudah gagal, sehingga $X$ dan $Y$ tidak independen.

## Latihan Nilai Ekspektasi

Latihan belum diberikan.
