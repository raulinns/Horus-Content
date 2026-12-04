---
title: Probabilitas
---

## Gambaran besar

Statistika bekerja dengan kejadian yang hasilnya belum pasti, sehingga diperlukan bahasa yang tepat untuk menyatakan seberapa mungkin suatu kejadian terjadi. Bahasa itu adalah probabilitas: setiap soal dimulai dari ruang sampel dan kejadian, lalu peluangnya dihitung dengan aturan penjumlahan, aturan perkalian, peluang bersyarat, dan aturan Bayes. Halaman berikutnya membahas aturan tersebut sesuai urutan slide, mulai dari ruang sampel sampai aturan Bayes.

## Eksperimen Statistik, Observasi, dan Ruang Sampel

### Eksperimen Statistik dan Ruang Sampel

Eksperimen statistik adalah proses yang menghasilkan data atau outcome yang belum pasti sebelum diamati. Setiap hasil yang tercatat disebut observasi. Ruang sampel, dinotasikan $S$, adalah himpunan semua outcome yang mungkin dari eksperimen. Setiap anggota $S$ disebut titik sampel.

Ruang sampel memaksa kita menuliskan “kemungkinan apa saja yang dapat terjadi” sebelum menghitung peluang. Hampir semua rumus peluang bergantung pada pemilihan $S$ yang benar.

**Perbedaan dari kejadian.** Ruang sampel adalah semua kemungkinan. Kejadian adalah sebagian kemungkinan yang memenuhi syarat tertentu.

Gunakan pada langkah awal setiap soal peluang, terutama soal dadu, kartu, pengambilan barang, atau proses berurutan.

Langkah penggunaannya sebagai berikut.
1. Tentukan eksperimen: apa yang dilakukan dan apa yang diamati.
1. Tentukan tingkat detail outcome yang dibutuhkan soal.
1. Daftar semua outcome secara sistematis. Jika proses bertahap, gunakan diagram pohon.
1. Pastikan outcome tidak tumpang tindih dan mencakup semua kemungkinan.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Eksperimen: lempar koin. Jika hasil pertama $H$, lempar koin lagi; jika hasil pertama $T$, lempar dadu. Ruang sampel yang paling informatif:
>
> $$
> S=\{HH,HT,T1,T2,T3,T4,T5,T6\}.
> $$
>
> Outcome $HH$ berarti koin pertama head dan koin kedua head. Outcome $T4$ berarti koin pertama tail lalu dadu menunjukkan 4.

## Kejadian dan Operasi Kejadian

Kejadian adalah subset dari ruang sampel. Jika $A\subseteq S$, maka $A$ adalah kumpulan titik sampel yang memenuhi suatu kondisi.

Kejadian menerjemahkan kalimat soal menjadi notasi matematika. Misalnya “jumlah dadu 7” menjadi himpunan pasangan dadu yang jumlahnya 7.

Operasi kejadian yang penting adalah sebagai berikut.
- $A\cup B$: $A$ atau $B$ terjadi, termasuk jika keduanya terjadi.
- $A\cap B$: $A$ dan $B$ terjadi bersamaan.
- $A^c$ atau $A'$: komplemen $A$, yaitu $A$ tidak terjadi.
- $A\setminus B$: $A$ terjadi tetapi $B$ tidak terjadi.
- $A$ dan $B$ saling lepas jika $A\cap B=\varnothing$.

**Perbedaan mudah tertukar.** “Atau” dalam peluang biasanya berarti union inklusif: $A\cup B$ mencakup kasus $A\cap B$. “Saling lepas” berarti tidak mungkin terjadi bersamaan; ini berbeda dari “independen” yang berarti informasi terjadinya satu kejadian tidak mengubah peluang kejadian lain.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Jika satu dadu dilempar, $S=\{1,2,3,4,5,6\}$. Misal $A=$ muncul bilangan genap, maka $A=\{2,4,6\}$. Misal $B=$ muncul bilangan lebih dari 4, maka $B=\{5,6\}$. Maka $A\cap B=\{6\}$ dan $A\cup B=\{2,4,5,6\}$.

## Peluang Suatu Kejadian

### Peluang Kejadian

Peluang kejadian $A$ adalah jumlah bobot peluang semua titik sampel di dalam $A$. Sifat dasarnya:

$$
0\le P(A)\le 1,\qquad P(\varnothing)=0,\qquad P(S)=1.
$$

Jika semua $N$ outcome sama mungkin dan $A$ memuat $n$ outcome, maka

$$
P(A)=\frac{n}{N}.
$$

Notasi yang dipakai:
- $S$: ruang sampel.
- $A$: kejadian yang peluangnya dicari.
- $N$: banyaknya titik sampel di $S$.
- $n$: banyaknya titik sampel di $A$.

Rumus $n/N$ adalah cara tercepat ketika semua outcome sama mungkin: dadu fair, koin seimbang, kartu acak, pemilihan acak tanpa bias.

**Kapan tidak boleh langsung $n/N$.** Jika outcome tidak sama mungkin. Contoh: dadu tidak seimbang, sampel dari populasi dengan bobot berbeda, atau eksperimen bertahap dengan cabang yang tidak seimbang.

Langkah penggunaannya sebagai berikut.
1. Pastikan outcome sama mungkin.
1. Hitung $N$, seluruh outcome.
1. Hitung $n$, outcome yang memenuhi $A$.
1. Hitung $P(A)=n/N$ dan sederhanakan.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Koin seimbang dilempar dua kali. $S=\{HH,HT,TH,TT\}$, sehingga $N=4$. Kejadian $A=$ minimal satu head adalah $\{HH,HT,TH\}$, sehingga $n=3$. Maka
>
> $$
> P(A)=\frac{3}{4}.
> $$
>

## Kaidah Pencacahan: Perkalian, Permutasi, dan Kombinasi

### Aturan Perkalian

Jika suatu proses terdiri atas tahap 1 dengan $n_1$ cara, tahap 2 dengan $n_2$ cara, sampai tahap $k$ dengan $n_k$ cara, maka banyak outcome total adalah

$$
N=n_1n_2\cdots n_k.
$$

Aturan ini menghitung ukuran ruang sampel tanpa mendaftar outcome satu per satu.

> [!example] Contoh
> Diadaptasi dari materi kuliah. Kode terdiri dari 3 huruf berbeda diikuti 4 digit nonzero berbeda. Banyak kode total adalah
>
> $$
> 26\cdot25\cdot24\cdot9\cdot8\cdot7\cdot6=47\,174\,400.
> $$

Permutasi $r$ objek dari $n$ objek berbeda memperhatikan urutan:

$$
{}_{n}P_r=\frac{n!}{(n-r)!}.
$$

Jika semua $n$ objek diurutkan, banyaknya $n!$.

Gunakan permutasi jika posisi/urutan penting: juara 1–2–3, susunan kursi, kode berurutan.

Kombinasi $r$ objek dari $n$ objek berbeda tidak memperhatikan urutan:

$$
\binom{n}{r}=\frac{n!}{r!(n-r)!}.
$$

Gunakan kombinasi jika hanya memilih kelompok: memilih 3 kartu dari 52 kartu, memilih 2 komputer dari 8 komputer.

**Perbedaan permutasi vs kombinasi.** Pada permutasi, $ABC$ dan $BAC$ berbeda. Pada kombinasi, $\{A,B,C\}$ sama dengan $\{B,A,C\}$.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Dari 10 gim arcade dan 5 gim olahraga, ibu memilih 3 gim arcade dan 2 gim olahraga. Urutan tidak penting, maka gunakan kombinasi:
>
> $$
> \binom{10}{3}\binom{5}{2}=120\cdot10=1200.
> $$
>

## Aturan Penjumlahan Peluang

### Aturan Penjumlahan Dua Kejadian

Untuk dua kejadian sembarang $A$ dan $B$,

$$
P(A\cup B)=P(A)+P(B)-P(A\cap B).
$$

Menghitung peluang “$A$ atau $B$” tanpa menghitung ganda bagian yang memenuhi keduanya.

Notasi yang dipakai:
- $P(A)$: peluang kejadian pertama.
- $P(B)$: peluang kejadian kedua.
- $P(A\cap B)$: peluang keduanya terjadi sekaligus.

Saat soal memakai kata “atau”, “minimal salah satu”, “sekurang-kurangnya satu”, atau union dua kategori yang bisa tumpang tindih.

Langkah penggunaannya sebagai berikut.
1. Definisikan $A$ dan $B$.
1. Tentukan apakah $A$ dan $B$ bisa terjadi bersamaan.
1. Jika bisa, hitung $P(A\cap B)$ dan kurangi sekali.
1. Jika tidak bisa, pakai bentuk mutually exclusive.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Peluang Djoni diterima perusahaan A adalah $0{,}8$, diterima B adalah $0{,}6$, dan diterima keduanya $0{,}5$. Peluang diterima minimal satu perusahaan:
>
> $$
> P(A\cup B)=0{,}8+0{,}6-0{,}5=0{,}9.
> $$
>
> Bagian $0{,}5$ dikurangkan karena sudah terhitung di $P(A)$ dan $P(B)$.

### Aturan Penjumlahan Tiga Kejadian

Untuk tiga kejadian sembarang $A,B,C$,

$$
\begin{aligned}
P(A\cup B\cup C)=&P(A)+P(B)+P(C)\\
&-P(A\cap B)-P(A\cap C)-P(B\cap C)\\
&+P(A\cap B\cap C).
\end{aligned}
$$

Menghindari hitungan ganda pada union tiga kejadian. Irisan tiga ditambah kembali karena terkoreksi terlalu banyak saat tiga irisan pasangan dikurangkan.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Dalam kelas, $P(A)=0{,}50$ suka analisis, $P(B)=0{,}40$ suka aljabar, $P(C)=0{,}30$ suka statistika. Diketahui $P(A\cap B)=0{,}20$, $P(A\cap C)=0{,}15$, $P(B\cap C)=0{,}10$, dan $P(A\cap B\cap C)=0{,}05$. Peluang suka minimal satu:
>
> $$
> 0{,}50+0{,}40+0{,}30-0{,}20-0{,}15-0{,}10+0{,}05=0{,}80.
> $$
>

## Kejadian Saling Lepas dan Komplemen

Kejadian $A$ dan $B$ saling lepas jika $A\cap B=\varnothing$. Akibatnya,

$$
P(A\cup B)=P(A)+P(B).
$$

Untuk $A_1,\ldots,A_n$ yang saling lepas,

$$
P\left(\bigcup_{i=1}^{n}A_i\right)=\sum_{i=1}^{n}P(A_i).
$$

Mempercepat soal “atau” ketika kategori tidak mungkin bersamaan.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Dua dadu dilempar. Kejadian $A=$ jumlah 7, kejadian $B=$ jumlah 11. Dalam satu lemparan tidak mungkin jumlahnya sekaligus 7 dan 11, jadi saling lepas. Banyak outcome jumlah 7 adalah 6 dan jumlah 11 adalah 2 dari 36. Maka
>
> $$
> P(A\cup B)=\frac{6}{36}+\frac{2}{36}=\frac{2}{9}.
> $$
>

Jika $A^c$ adalah komplemen $A$, maka

$$
P(A)+P(A^c)=1,\qquad P(A)=1-P(A^c).
$$

Gunakan komplemen saat kejadian yang diminta lebih sulit daripada lawannya. Kata kunci: “minimal satu”, “setidaknya”, “tidak semua”, “lebih dari nol”.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Sebuah sistem terdiri dari 3 komponen independen, masing-masing gagal dengan peluang $0{,}1$. Peluang minimal satu gagal lebih mudah dihitung via komplemen “tidak ada yang gagal”:
>
> $$
> P(\text{minimal satu gagal})=1-P(\text{semua tidak gagal})=1-(0{,}9)^3=0{,}271.
> $$
>

## Partisi Ruang Sampel

Kejadian $B_1,B_2,\ldots,B_k$ membentuk partisi ruang sampel $S$ jika saling lepas dan union-nya seluruh ruang sampel:

$$
B_i\cap B_j=\varnothing\;(i\ne j),\qquad \bigcup_{i=1}^{k}B_i=S.
$$

Akibatnya,

$$
\sum_{i=1}^{k}P(B_i)=1.
$$

Partisi adalah fondasi aturan total probability dan Bayes. Contoh partisi: mesin asal produk $B_1,B_2,B_3$; status sakit/tidak sakit; bekerja/tidak bekerja.

**Perbedaan dari mutually exclusive biasa.** Saling lepas hanya mensyaratkan tidak tumpang tindih. Partisi mensyaratkan tidak tumpang tindih sekaligus menutup seluruh $S$.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Produk dibuat oleh salah satu dari tiga mesin $B_1,B_2,B_3$. Jika setiap produk pasti berasal dari tepat satu mesin, maka $B_1,B_2,B_3$ adalah partisi. Jika proporsi produksi $0{,}30$, $0{,}45$, dan $0{,}25$, maka jumlahnya $1$.


## Peluang Bersyarat

Peluang $B$ terjadi dengan informasi bahwa $A$ sudah terjadi ditulis $P(B\mid A)$ dan didefinisikan sebagai

$$
P(B\mid A)=\frac{P(A\cap B)}{P(A)},\qquad P(A)>0.
$$

Peluang bersyarat mengubah ruang sampel dari $S$ menjadi hanya bagian $A$. Kita tidak lagi bertanya “berapa peluang $B$ dari semua kasus”, tetapi “berapa peluang $B$ di antara kasus yang sudah memenuhi $A$”.

Notasi yang dipakai:
- $A$: kejadian yang diketahui sudah terjadi; menjadi ruang sampel baru.
- $B$: kejadian yang peluangnya ingin dihitung setelah informasi $A$.
- $A\cap B$: kasus yang memenuhi informasi dan target sekaligus.

**Perbedaan dari $P(A\cap B)$.** $P(A\cap B)$ dihitung relatif terhadap ruang sampel awal $S$. $P(B\mid A)$ dihitung relatif terhadap $A$ saja. Karena itu denominatornya $P(A)$.

Kata kunci: “diketahui”, “jika”, “given that”, “di antara yang”, “dengan syarat”, “ternyata”.

Langkah penggunaannya sebagai berikut.
1. Identifikasi informasi yang sudah diberikan sebagai syarat $A$.
1. Identifikasi kejadian yang ditanya sebagai $B$.
1. Hitung $P(A\cap B)$.
1. Bagi dengan $P(A)$.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Dari 900 orang dewasa: 600 bekerja, 300 tidak bekerja. Di antara yang bekerja, 460 laki-laki. Misal $E=$ bekerja dan $M=$ laki-laki. Peluang terpilih laki-laki jika diketahui bekerja:
>
> $$
> P(M\mid E)=\frac{P(M\cap E)}{P(E)}=\frac{460/900}{600/900}=\frac{460}{600}=\frac{23}{30}.
> $$
>
> Denominator menjadi 600 karena ruang sampelnya dipersempit ke orang yang bekerja.

## Aturan Perkalian Peluang

Dari definisi peluang bersyarat,

$$
P(A\cap B)=P(A)P(B\mid A)=P(B)P(A\mid B).
$$

Untuk proses berantai,

$$
P(A_1\cap A_2\cap\cdots\cap A_n)=P(A_1)P(A_2\mid A_1)\cdots P(A_n\mid A_1\cap\cdots\cap A_{n-1}).
$$

Menghitung peluang kejadian berurutan atau gabungan “dan”, terutama ketika peluang tahap berikutnya berubah setelah tahap sebelumnya terjadi.

**Perbedaan dari aturan penjumlahan.** Aturan penjumlahan untuk “atau”/union. Aturan perkalian untuk “dan”/intersection atau rangkaian tahap.

Situasi pemakaiannya antara lain pengambilan tanpa pengembalian, kartu berturut-turut, barang dipindah dari satu tas ke tas lain, reliabilitas komponen seri, atau soal yang memakai kata “keduanya”.

Langkah penggunaannya sebagai berikut.
1. Urutkan kejadian sesuai proses.
1. Tulis peluang tahap pertama.
1. Untuk tahap berikutnya, perbarui denominator/numerator sesuai informasi sebelumnya.
1. Kalikan semua peluang bersyarat.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Kotak berisi 4 bola putih dan 3 bola hitam. Diambil dua bola tanpa pengembalian. Peluang keduanya hitam:
>
> $$
> P(B_1\cap B_2)=P(B_1)P(B_2\mid B_1)=\frac{3}{7}\cdot\frac{2}{6}=\frac{1}{7}.
> $$
>
> Peluang kedua berubah dari $3/7$ menjadi $2/6$ karena satu bola hitam sudah terambil.

## Independensi Kejadian

Dua kejadian $A$ dan $B$ independen jika terjadinya satu kejadian tidak mengubah peluang kejadian lain:

$$
P(B\mid A)=P(B)\quad\text{dan}\quad P(A\mid B)=P(A).
$$

Ekuivalen dengan

$$
P(A\cap B)=P(A)P(B).
$$

Menyederhanakan peluang gabungan ketika tidak ada pengaruh antar kejadian.

**Perbedaan dari saling lepas.** Independen berarti satu informasi tidak mengubah peluang lainnya. Saling lepas berarti tidak bisa terjadi bersamaan. Jika $A$ dan $B$ saling lepas dengan peluang positif, maka keduanya justru tidak independen karena terjadinya $A$ membuat peluang $B$ menjadi 0.

Situasi pemakaiannya antara lain eksperimen dengan pengembalian, lemparan koin/dadu terpisah, komponen yang diasumsikan bekerja independen, atau soal eksplisit menyatakan “assume independent”.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Sebuah kartu diambil dari dek, dicatat, lalu dikembalikan. Kejadian $A=$ kartu pertama ace dan $B=$ kartu kedua spade. Karena kartu dikembalikan, komposisi dek tidak berubah:
>
> $$
> P(B\mid A)=\frac{13}{52}=\frac14=P(B).
> $$
>
> Maka $A$ dan $B$ independen. Peluang keduanya:
>
> $$
> P(A\cap B)=P(A)P(B)=\frac{4}{52}\cdot\frac{13}{52}=\frac{1}{52}.
> $$
>

## Aturan Eliminasi / Total Probability

Jika $B_1,B_2,\ldots,B_k$ membentuk partisi ruang sampel $S$ dengan $P(B_i)>0$, maka untuk kejadian $A$,

$$
P(A)=\sum_{i=1}^{k}P(B_i\cap A)=\sum_{i=1}^{k}P(B_i)P(A\mid B_i).
$$

Menghitung peluang akibat total $A$ ketika $A$ dapat terjadi melalui beberapa penyebab/sumber yang saling lepas dan lengkap.

**Perbedaan dari aturan Bayes.** Total probability mencari peluang evidence/akibat $P(A)$. Bayes mencari peluang penyebab tertentu setelah evidence terjadi, yaitu $P(B_r\mid A)$.

Situasi pemakaiannya antara lain produk dari beberapa mesin, diagnosis dari kelompok sakit/tidak sakit, pelanggan dari beberapa cabang, plan produksi berbeda.

Langkah penggunaannya sebagai berikut.
1. Tentukan partisi $B_1,\ldots,B_k$.
1. Tulis peluang prior $P(B_i)$.
1. Tulis likelihood $P(A\mid B_i)$ untuk tiap partisi.
1. Hitung dan jumlahkan $P(B_i)P(A\mid B_i)$.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Tiga mesin menghasilkan 30%, 45%, 25% produk. Peluang cacat dari masing-masing mesin adalah 2%, 3%, 2%. Misal $A=$ produk cacat. Maka
>
> $$
> P(A)=0{,}30(0{,}02)+0{,}45(0{,}03)+0{,}25(0{,}02)=0{,}0245.
> $$
>
> Jadi peluang produk acak cacat adalah $2{,}45%$.

## Aturan Bayes

Jika $B_1,B_2,\ldots,B_k$ membentuk partisi $S$, $P(B_i)>0$, dan $P(A)>0$, maka

$$
P(B_r\mid A)=\frac{P(B_r)P(A\mid B_r)}{\sum_{i=1}^{k}P(B_i)P(A\mid B_i)},\qquad r=1,2,\ldots,k.
$$

Bayes membalik arah kondisi: dari peluang evidence jika penyebab diketahui, $P(A\mid B_i)$, menjadi peluang penyebab jika evidence diamati, $P(B_i\mid A)$.

Notasi yang dipakai:
- $B_i$: penyebab/kelas/sumber yang membentuk partisi.
- $P(B_i)$: prior, peluang awal tiap penyebab sebelum evidence.
- $A$: evidence/hasil observasi.
- $P(A\mid B_i)$: likelihood, peluang evidence jika penyebab $B_i$ benar.
- $P(B_r\mid A)$: posterior, peluang penyebab $B_r$ setelah evidence $A$ diketahui.

Kata kunci: “ternyata rusak, peluang berasal dari mesin mana”, “hasil tes positif, peluang benar sakit”, “komplain terjadi, peluang inspector tertentu”, “mana yang paling mungkin menjadi penyebab”.

Langkah penggunaannya sebagai berikut.
1. Jadikan kemungkinan penyebab sebagai partisi $B_i$.
1. Jadikan informasi baru sebagai evidence $A$.
1. Hitung numerator untuk penyebab yang ditanya: $P(B_r)P(A\mid B_r)$.
1. Hitung denominator dengan total probability: $\sum_i P(B_i)P(A\mid B_i)$.
1. Bagi numerator dengan denominator.

> [!example] Contoh
> Diadaptasi dari materi kuliah.
>
> Gunakan data mesin sebelumnya. Jika produk yang diambil ternyata cacat, peluang produk berasal dari mesin $B_3$ adalah
>
> $$
> P(B_3\mid A)=\frac{P(B_3)P(A\mid B_3)}{P(B_1)P(A\mid B_1)+P(B_2)P(A\mid B_2)+P(B_3)P(A\mid B_3)}.
> $$
>
> Substitusi:
>
> $$
> P(B_3\mid A)=\frac{0{,}25(0{,}02)}{0{,}30(0{,}02)+0{,}45(0{,}03)+0{,}25(0{,}02)}=\frac{0{,}005}{0{,}0245}=\frac{10}{49}\approx0{,}204.
> $$
>
> Walaupun mesin $B_3$ menyumbang 25% produksi, setelah diketahui cacat peluang asalnya dari $B_3$ hanya sekitar 20,4%.

## Kekeliruan umum

> [!warning] Miskonsepsi umum
> - Jangan menyamakan $P(A\mid B)$ dengan $P(B\mid A)$.
> - Jangan memakai $P(A\cup B)=P(A)+P(B)$ kecuali $A$ dan $B$ saling lepas.
> - Jangan memakai $P(A\cap B)=P(A)P(B)$ kecuali independen.
> - Untuk Bayes, denominator bukan $P(B_r)$, tetapi peluang evidence total $P(A)$.
> - Untuk pengambilan tanpa pengembalian, peluang tahap berikutnya biasanya berubah.
>

