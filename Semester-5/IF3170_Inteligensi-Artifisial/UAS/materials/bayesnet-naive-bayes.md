---
title: Bayesian Network dan Naive Bayes
---

## Alur belajar dan notasi

Bayesian network adalah cara ringkas untuk menyimpan peluang banyak variabel sekaligus, lalu menjawab pertanyaan seperti seberapa mungkin suatu sebab bila akibatnya sudah diamati. Naive Bayes adalah bentuk paling sederhananya yang dipakai untuk klasifikasi. Konsep-konsepnya saling bergantung, sehingga materi ini disusun berurutan.

1. Random variable dan joint probability distribution.
2. Conditional probability, chain rule, dan Bayes' rule.
3. Independensi, yaitu alasan jumlah angka dapat dihemat.
4. Graf Bayesian network, conditional probability table, dan d-separation.
5. Inferensi, belajar dari data, dan Naive Bayes.

Notasi berikut dipakai di seluruh halaman.

| Notasi | Arti |
| --- | --- |
| $A$ (huruf besar) | random variable |
| $a$, $a_1$ (huruf kecil) | satu nilai dari variabel |
| $P(a)$ | singkatan $P(A=a)$ |
| $P(A)$ | seluruh tabel peluang untuk semua nilai $A$ |
| $a$, $\neg a$ | untuk variabel biner: benar dan salah |
| $P(a,b)$ atau $P(a\cap b)$ | peluang $a$ dan $b$ terjadi bersama |
| $P(a\cup b)$ | peluang $a$ atau $b$ terjadi |
| $P(a\mid b)$ | peluang $a$ bila $b$ diketahui |
| $\sum_b$ | jumlahkan untuk semua nilai $b$ |
| $\prod_i$ | kalikan untuk semua nilai $i$ |
| $\alpha$ | konstanta normalisasi |

## Penalaran dengan ketidakpastian

Agen di dunia nyata jarang mengetahui segala hal dengan pasti. Pertanyaan yang lazim berbentuk seberapa mungkin $x$ terjadi bila bukti $e$ diketahui, yaitu $P(x\mid e)$. Agen logika hanya dapat menyatakan ketidakpastian dengan disjungsi (kemungkinan A atau B), sehingga tidak dapat menyatakan mana yang lebih mungkin. Teori peluang memberi cara kuantitatif untuk menyatakannya.

## Random variable dan joint probability distribution

Random variable adalah besaran yang nilainya belum pasti. Himpunan nilai yang mungkin disebut domain, dan peluang seluruh nilai di domain berjumlah 1. Variabel yang domainnya hanya benar dan salah disebut propositional atau variabel biner.

> [!example] Contoh
> Dari slide.
> Variabel $Raining$ memiliki $P(Raining=true)=0{,}2$ dan $P(Raining=false)=0{,}8$.

Bila ada beberapa variabel, satu kombinasi lengkap nilai semuanya disebut atomic event. Tabel yang memberi peluang untuk setiap atomic event disebut joint probability distribution (JPD). Contoh klasik memakai tiga variabel biner: sakit gigi ($toothache$), alat dokter tersangkut ($catch$), dan gigi berlubang ($cavity$).

| | $toothache$, $catch$ | $toothache$, $\neg catch$ | $\neg toothache$, $catch$ | $\neg toothache$, $\neg catch$ |
| --- | --- | --- | --- | --- |
| $cavity$ | 0,108 | 0,012 | 0,072 | 0,008 |
| $\neg cavity$ | 0,016 | 0,064 | 0,144 | 0,576 |

Kedelapan angka tersebut berjumlah 1. Peluang sebuah pernyataan diperoleh dengan menjumlahkan semua sel tempat pernyataan itu benar. Proses menghilangkan variabel yang tidak ditanyakan dengan cara menjumlahkan seluruh nilainya disebut marginalisasi.

$$
P(a)=\sum_{b}P(a,b)
$$

> [!example] Contoh
> Dari slide.
> Menjumlahkan semua sel dengan $toothache$ memberi $P(toothache)=0{,}108+0{,}012+0{,}016+0{,}064=0{,}2$. Dengan cara sama, $P(cavity)=0{,}108+0{,}012+0{,}072+0{,}008=0{,}2$.

Untuk pernyataan "atau", sel yang memenuhi salah satunya dijumlahkan sekali saja. Hal ini setara dengan $P(a\cup b)=P(a)+P(b)-P(a,b)$, sehingga $P(cavity\cup toothache)=0{,}2+0{,}2-0{,}12=0{,}28$.

## Conditional probability dan chain rule

Conditional probability $P(a\mid b)$ adalah peluang $a$ setelah dunia dipersempit hanya pada keadaan tempat $b$ benar. Karena itu, peluang keduanya dibagi dengan peluang syaratnya, dengan $P(b)>0$.

$$
P(a\mid b)=\frac{P(a,b)}{P(b)}
$$

> [!example] Contoh
> Dari slide.
> Peluang tidak berlubang bila sakit gigi adalah $P(\neg cavity\mid toothache)=(0{,}016+0{,}064)/0{,}2=0{,}4$.

Memindahkan penyebut menghasilkan product rule, yaitu $P(a,b)=P(a\mid b)\,P(b)$. Menerapkannya berulang pada banyak variabel menghasilkan chain rule. Aturan ini selalu benar, tanpa asumsi apa pun.

$$
P(x_1,x_2,x_3)=P(x_1)\,P(x_2\mid x_1)\,P(x_3\mid x_1,x_2)
$$

## Total probability, Bayes' rule, dan normalisasi

Bila $P(a)$ tidak diketahui langsung, nilainya dapat dirakit dari kasus $b$ benar dan $b$ salah. Aturan ini disebut total probability atau conditioning.

$$
P(a)=P(a\mid b)\,P(b)+P(a\mid\neg b)\,P(\neg b)
$$

Product rule dapat ditulis dari dua arah, yaitu $P(a,b)=P(a\mid b)P(b)=P(b\mid a)P(a)$. Menyamakan keduanya menghasilkan Bayes' rule, yang membalik arah syarat.

$$
P(h\mid e)=\frac{P(e\mid h)\,P(h)}{P(e)}
$$

Pada rumus ini, $h$ adalah hipotesis (hal yang ingin diketahui) dan $e$ adalah evidence (hal yang diamati).

| Istilah | Bentuk | Arti |
| --- | --- | --- |
| Prior | $P(h)$ | keyakinan sebelum melihat bukti |
| Likelihood | $P(e\mid h)$ | seberapa wajar bukti muncul bila $h$ benar |
| Evidence | $P(e)$ | peluang bukti itu sendiri |
| Posterior | $P(h\mid e)$ | keyakinan setelah melihat bukti |

Penyebut $P(e)$ sama untuk semua hipotesis. Karena itu, pembilang tiap hipotesis dapat dihitung lebih dahulu, lalu dibagi dengan jumlahnya agar totalnya 1. Langkah ini disebut normalisasi, dan pembaginya diringkas sebagai $\alpha=1/P(e)$.

$$
P(H\mid e)=\alpha\,P(e\mid H)\,P(H)
$$

> [!example] Contoh
> Buatan penulis.
> Prior sakit adalah $P(s)=0{,}01$, peluang tes positif bila sakit $0{,}9$, dan bila sehat $0{,}05$. Pembilang untuk sakit adalah $0{,}9\cdot0{,}01=0{,}009$, sedangkan untuk sehat $0{,}05\cdot0{,}99=0{,}0495$. Setelah normalisasi, $P(s\mid positif)=0{,}009/0{,}0585=0{,}154$. Posterior tetap kecil karena prior-nya kecil.

## Independensi

Variabel $A$ dan $B$ independen bila mengetahui yang satu tidak mengubah peluang yang lain. Dua rumusan berikut setara, untuk semua nilai $a$ dan $b$.

$$
P(a\mid b)=P(a),\qquad P(a,b)=P(a)\,P(b)
$$

Variabel $A$ dan $B$ conditionally independent terhadap $C$ bila, setelah $C$ diketahui, mengetahui $B$ tidak lagi mengubah peluang $A$.

$$
P(a\mid b,c)=P(a\mid c),\qquad P(a,b\mid c)=P(a\mid c)\,P(b\mid c)
$$

> [!example] Contoh
> Dari tabel slide, perhitungan penulis.
> Tanpa informasi lain, $P(catch)=0{,}34$, sedangkan $P(catch\mid toothache)=0{,}62$, sehingga keduanya bergantung. Namun, $P(catch\mid cavity)=0{,}9$ dan $P(catch\mid toothache,cavity)=0{,}108/0{,}12=0{,}9$. Setelah keadaan gigi diketahui, sakit gigi tidak menambah informasi tentang alat yang tersangkut.

Slide memberi cerita serupa: keterlambatan X dan keterlambatan Y saling bergantung melalui kemacetan. Bila kemacetan sudah diketahui, keterlambatan X tidak lagi memberi kabar baru tentang Y.

Independensi penting karena menghemat angka. JPD untuk $n$ variabel biner memerlukan $2^n$ angka, sehingga 30 variabel saja sudah memerlukan lebih dari satu miliar angka.

## Struktur Bayesian network

Graf tersusun dari node (simpul) dan edge (busur). Pada Bayesian network, setiap node adalah satu random variable dan setiap busur berarah dari sebab ke akibat. Graf tersebut harus berupa directed acyclic graph (DAG), artinya mengikuti arah panah tidak pernah kembali ke node semula.

| Istilah | Arti pada jalur $A\to B\to C$ |
| --- | --- |
| Parent (induk) | $A$ adalah induk $B$ |
| Child (anak) | $B$ adalah anak $A$ |
| Ancestor (leluhur) | $A$ adalah leluhur $C$ |
| Descendant (keturunan) | $C$ adalah keturunan $A$ |
| Path (jalur) | rangkaian busur penghubung, arah panah diabaikan |

Setiap node menyimpan angka. Node tanpa induk menyimpan prior probability $P(X)$. Node lain menyimpan conditional probability table (CPT), yaitu $P(X\mid Parents(X))$, satu baris untuk setiap kombinasi nilai induknya. Setiap baris CPT berjumlah 1.

### Dari chain rule ke Bayesian network

Asumsi Bayesian network adalah setiap variabel, bila induknya diketahui, independen terhadap variabel pendahulu lainnya. Akibatnya, syarat panjang pada chain rule menyusut menjadi induk saja.

$$
P(x_1,\dots,x_n)=\prod_{i=1}^{n}P\big(x_i\mid parents(X_i)\big)
$$

Dengan rumus ini, setiap atomic event dapat dihitung, sehingga Bayesian network menyimpan informasi yang sama dengan JPD penuh.

> [!example] Contoh
> Dari slide, versi dengan $A$ biner.
> Pada struktur $A\to X\leftarrow B$, $X\to C$, $X\to D$, peluang satu kejadian lengkap adalah $P(a_2)P(b_1)P(x_2\mid a_2,b_1)P(c_2\mid x_2)P(d_1\mid x_2)$, yaitu $0{,}75\cdot0{,}6\cdot0{,}4\cdot0{,}4\cdot0{,}6=0{,}0432$.

### Menghitung banyak parameter

Untuk variabel biner, sebuah node dengan $k$ induk biner memiliki $2^k$ baris CPT. Setiap baris berisi dua angka, tetapi hanya satu yang bebas karena yang lain adalah komplemennya.

| Node pada struktur di atas | Induk | Semua entri | Angka bebas |
| --- | --- | --- | --- |
| $A$ | tidak ada | 2 | 1 |
| $B$ | tidak ada | 2 | 1 |
| $X$ | $A$, $B$ | 8 | 4 |
| $C$ | $X$ | 4 | 2 |
| $D$ | $X$ | 4 | 2 |
| Jumlah | | 20 | 10 |

JPD penuh untuk lima variabel biner memerlukan $2^5=32$ entri, dengan 31 angka bebas. Soal dapat meminta salah satu dari dua cara hitung tersebut, sehingga kalimat soal perlu dibaca teliti.

## Jenis koneksi dan d-separation

Pertanyaan berikutnya adalah apakah informasi tentang satu variabel masih dapat mengalir ke variabel lain. Pada jalur tiga node, hanya ada tiga bentuk koneksi.

| Koneksi | Bentuk | Contoh slide | $C$ dan $A$ independen ketika |
| --- | --- | --- | --- |
| Serial | $C\to B\to A$ | Bensin habis → mobil mogok → terlambat kuliah | $B$ diketahui |
| Diverging | $C\leftarrow B\to A$ | Jarum bensin ← tangki kosong → mobil mogok | $B$ diketahui |
| Converging | $C\to B\leftarrow A$ | Pencurian → alarm berbunyi ← gempa | $B$ dan keturunannya tidak diketahui |

![Koneksi serial, diverging, dan converging saat variabel tengah tidak diketahui dan diketahui](diagrams/koneksi-bayesnet.svg)

Pada serial dan diverging, informasi mengalir melalui $B$ selama $B$ belum diketahui. Pada converging keadaannya terbalik. Pencurian dan gempa semula tidak berhubungan, tetapi begitu alarm diketahui berbunyi, keduanya menjadi bergantung: bila ternyata ada gempa, peluang pencurian turun karena alarm sudah terjelaskan. Node $B$ pada bentuk ini disebut collider.

> [!warning] Miskonsepsi umum
> Mengetahui variabel tengah tidak selalu memutus ketergantungan. Pada koneksi converging, mengetahui $B$ justru membuka ketergantungan antara kedua induknya.

### Memeriksa d-separation

Dua variabel disebut d-separated bila semua jalur di antara keduanya tertutup. Bila ada satu saja jalur terbuka, keduanya disebut d-connected. Pemeriksaannya berjalan sebagai berikut.

1. Tandai variabel yang diketahui (evidence).
2. Daftar semua jalur antara dua variabel, tanpa memperhatikan arah panah.
3. Pada setiap jalur, periksa tiap node tengah bersama dua tetangganya dan tentukan jenis koneksinya.
4. Node serial atau diverging menutup jalur bila diketahui.
5. Collider menutup jalur bila dirinya dan semua keturunannya tidak diketahui.
6. Jalur tertutup cukup dengan satu node penutup.

> [!example] Contoh
> Buatan penulis.
> Perhatikan jalur $C\leftarrow A\to D\leftarrow E$ dengan $D\to F$. Node $A$ bersifat diverging dan node $D$ collider. Tanpa evidence, $D$ menutup jalur, sehingga $C$ dan $E$ d-separated. Bila $F$ diketahui, collider $D$ terbuka karena keturunannya diketahui, sedangkan $A$ tidak menutup, sehingga $C$ dan $E$ d-connected. Bila $A$ juga diketahui, $A$ menutup jalur kembali.

![Tiga keadaan evidence pada jalur dengan keturunan collider](diagrams/d-separation.svg)

## Inferensi pada Bayesian network

Inferensi berarti menghitung peluang variabel yang ditanyakan berdasarkan variabel yang diamati. Dalam setiap soal, variabel terbagi menjadi tiga kelompok.

| Kelompok | Arti | Perlakuan |
| --- | --- | --- |
| Query $Q$ | yang ditanyakan | hitung untuk setiap nilainya |
| Evidence $e$ | yang nilainya diketahui | dipatok pada nilai itu |
| Hidden $h$ | sisanya | dijumlahkan seluruh nilainya |

Metode paling dasar disebut inference by enumeration, yang mengikuti rumus berikut.

$$
P(Q\mid e)=\alpha\sum_{h}P(Q,e,h)
$$

Setiap $P(Q,e,h)$ diuraikan menjadi perkalian entri CPT dengan rumus struktur Bayesian network.

### Contoh icy roads

Jalan licin ($I$) memengaruhi kecelakaan Holmes ($H$) dan kecelakaan Watson ($W$), sehingga strukturnya diverging $H\leftarrow I\to W$. Diketahui $P(i)=0{,}7$, $P(w\mid i)=P(h\mid i)=0{,}8$, dan $P(w\mid\neg i)=P(h\mid\neg i)=0{,}1$.

> [!example] Contoh
> Dari slide.
> Sebelum ada kabar, total probability memberi $P(w)=0{,}8\cdot0{,}7+0{,}1\cdot0{,}3=0{,}59$, dan nilai yang sama berlaku untuk $P(h)$.
>
> Setelah Watson dikabarkan kecelakaan, Bayes' rule memberi $P(i\mid w)=0{,}56/0{,}59=0{,}95$.
>
> Keyakinan baru itu dipakai untuk Holmes: $P(h\mid w)=0{,}8\cdot0{,}95+0{,}1\cdot0{,}05=0{,}765$, naik dari 0,59.
>
> Bila jalan diketahui tidak licin, $P(h\mid w,\neg i)=P(h\mid\neg i)=0{,}1$, karena $I$ yang diketahui menutup jalur antara $W$ dan $H$.

### Klasifikasi dengan Bayesian network

Contoh ikan memakai kelas $X$ (salmon $x_1$ atau sea bass $x_2$). Induknya adalah musim $A$ (empat nilai, masing-masing 0,25) dan wilayah $B$ (Atlantik utara $b_1$ dengan peluang 0,6, selatan $b_2$ dengan 0,4). Anaknya adalah kecerahan $C$ (terang $c_1$, sedang $c_2$, gelap $c_3$) dan ketebalan $D$ ($d_1$ lebar, $d_2$ tipis).

![Bayesian network klasifikasi ikan beserta seluruh conditional probability table](diagrams/bayesnet-ikan.svg)

Bila semua variabel ditentukan, cukup satu perkalian entri CPT.

> [!example] Contoh
> Dari slide.
> Ikan sea bass gelap dan tipis yang ditangkap pada musim $a_3$ di Atlantik utara memiliki peluang $P(a_3)P(b_1)P(x_2\mid a_3,b_1)P(c_3\mid x_2)P(d_2\mid x_2)$, yaitu $0{,}25\cdot0{,}6\cdot0{,}6\cdot0{,}5\cdot0{,}4=0{,}018$.

Klasifikasi menanyakan kelas dari ikan terang ($c_1$) dari Atlantik selatan ($b_2$). Query-nya $X$, evidence-nya $c_1$ dan $b_2$, sedangkan $A$ dan $D$ hidden. Faktor yang tidak memuat variabel penjumlahan dapat dikeluarkan dari tanda $\sum$.

$$
\begin{aligned}
P(x\mid c_1,b_2)&=\alpha\sum_a\sum_dP(a)P(b_2)P(x\mid a,b_2)P(c_1\mid x)P(d\mid x)\\
&=\alpha\,P(b_2)P(c_1\mid x)\Big[\sum_aP(a)P(x\mid a,b_2)\Big]\Big[\sum_dP(d\mid x)\Big]
\end{aligned}
$$

> [!example] Contoh
> Dari slide, penjabaran dari penulis.
> Untuk salmon, jumlah atas $a$ adalah $0{,}25(0{,}7+0{,}8+0{,}1+0{,}3)=0{,}475$. Pembilangnya $0{,}4\cdot0{,}6\cdot0{,}475\cdot1=0{,}114$.
>
> Untuk sea bass, entri CPT adalah komplemennya, sehingga jumlahnya $0{,}25(0{,}3+0{,}2+0{,}9+0{,}7)=0{,}525$. Pembilangnya $0{,}4\cdot0{,}2\cdot0{,}525\cdot1=0{,}042$.
>
> Normalisasi memberi $P(x_1\mid c_1,b_2)=0{,}114/0{,}156=0{,}73$ dan $P(x_2\mid c_1,b_2)=0{,}27$, sehingga ikan diklasifikasikan sebagai salmon.

Jumlah $\sum_dP(d\mid x)$ selalu 1. Akibatnya, anak yang tidak diamati dan tidak memiliki keturunan yang diamati tidak memengaruhi hasil.

[Buka demo inferensi Bayesian network](bayesian-network.js). Setiap suku perkalian CPT ditampilkan.

## Belajar Bayesian network dari data

Bayesian network yang seluruhnya disusun pakar menghadapi knowledge acquisition bottleneck: prosesnya lambat, pakar sulit mengungkapkan pengetahuannya, dan angka peluang sulit diperkirakan. Pembagian kerja yang baik adalah manusia memberi struktur, sedangkan data memberi angka.

### Struktur diketahui: mengisi angka

Setiap entri CPT diperkirakan dari frekuensi. Tanda $\#$ berarti banyak baris data yang memenuhi syarat.

$$
P(v_i\mid v_j)=\frac{\#(v_i,v_j)}{\#(v_j)}
$$

> [!example] Contoh
> Buatan penulis.
> Dari 20 baris data, 8 baris hujan, dan 6 di antaranya jalan macet. Maka $P(macet\mid hujan)=6/8=0{,}75$.

Bila suatu kombinasi tidak pernah muncul, estimasinya nol dan seluruh perkalian yang memuatnya ikut nol. Smoothing mencegah hal ini dengan menambahkan hitungan semu.

### Struktur belum diketahui: menyusun graf

Tentukan himpunan variabel dan urutannya $X_1,\dots,X_m$. Kemudian tambahkan variabel satu per satu, dan pilih induk $X_i$ hanya dari $X_1,\dots,X_{i-1}$. Pemilihan dapat memakai pengetahuan kausal (apakah variabel ini penyebab?) atau data (apakah $P(x_i\mid x_j)$ berbeda dari $P(x_i)$?). Bila tidak berbeda, busur tidak diperlukan. Urutan yang tidak mengikuti arah sebab dan akibat biasanya menghasilkan graf yang lebih rapat.

## Naive Bayes sebagai Bayesian network khusus

Pada klasifikasi, kelas $C$ ingin ditebak dari feature $x_1,\dots,x_n$. Bayes' rule memberi $P(C\mid x_1,\dots,x_n)=\alpha\,P(x_1,\dots,x_n\mid C)\,P(C)$. Kesulitannya, likelihood gabungan memerlukan data untuk setiap kombinasi feature.

Naive Bayes mengatasinya dengan asumsi bahwa semua feature conditionally independent bila kelas diketahui. Dalam bentuk graf, kelas menjadi satu-satunya induk setiap feature.

$$
P(x_1,\dots,x_n\mid c)=\prod_{i=1}^{n}P(x_i\mid c)
$$

Notasi $\arg\max_c g(c)$ berarti nilai $c$ yang membuat $g(c)$ paling besar, bukan besar nilai maksimumnya. Klasifikasi memilih kelas dengan posterior terbesar, yang disebut maximum a posteriori (MAP). Penyebut sama untuk semua kelas sehingga dapat dibuang.

$$
\hat c=\arg\max_{c}\ P(c)\prod_{i=1}^{n}P(x_i\mid c)
$$

### Menghitung dengan tangan

1. Hitung prior setiap kelas dari frekuensi.
2. Untuk setiap feature pada data baru, hitung proporsinya di dalam setiap kelas.
3. Kalikan prior dengan semua proporsi tersebut.
4. Pilih skor terbesar. Bila posterior diminta, bagi tiap skor dengan jumlah semua skor.

Data Play Tennis dari slide berisi 14 hari dengan 9 Yes dan 5 No. Data baru adalah Outlook Sunny, Temperature Cool, Humidity High, dan Wind Strong.

| Faktor | Kelas Yes | Kelas No |
| --- | --- | --- |
| Prior | 9/14 | 5/14 |
| Outlook Sunny | 2/9 | 3/5 |
| Temperature Cool | 3/9 | 1/5 |
| Humidity High | 3/9 | 4/5 |
| Wind Strong | 3/9 | 3/5 |
| Skor (hasil kali) | 0,0053 | 0,0206 |

> [!example] Contoh
> Dari slide.
> Skor No lebih besar, sehingga prediksinya No. Posteriornya $P(No\mid x)=0{,}0206/(0{,}0206+0{,}0053)=0{,}795$.

Bila skor semua kelas sama, termasuk sama-sama nol, Naive Bayes tidak dapat memutuskan. Dalam soal ujian, kelas default atau aturan seri yang disebut pada soal dipakai untuk keadaan ini.

### Laplace smoothing

Masalah muncul bila suatu nilai tidak pernah muncul bersama sebuah kelas. Contoh kedua pada slide memakai versi data yang sedikit berbeda, sehingga untuk Outlook Overcast, Temperature Hot, Humidity High, dan Wind Strong berlaku $P(Hot\mid Yes)=0/9$ dan $P(Overcast\mid No)=0/5$. Kedua skor menjadi nol. Laplace smoothing menambahkan 1 pada setiap hitungan.

$$
P(a\mid c)=\frac{n_{a,c}+1}{n_c+|V_a|},\qquad P(c)=\frac{n_c+1}{N+|K|}
$$

| Simbol | Arti |
| --- | --- |
| $n_{a,c}$ | banyak data kelas $c$ dengan nilai feature $a$ |
| $n_c$ | banyak data kelas $c$ |
| $N$ | banyak seluruh data |
| $\lvert V_a\rvert$ | banyak nilai yang mungkin pada attribute tersebut |
| $\lvert K\rvert$ | banyak kelas |

Penyebut ditambah $|V_a|$ agar jumlah peluang seluruh nilai tetap 1.

| Faktor setelah smoothing | Kelas Yes | Kelas No |
| --- | --- | --- |
| Prior | 10/16 | 6/16 |
| Outlook Overcast (3 nilai) | 5/12 | 1/8 |
| Temperature Hot (3 nilai) | 1/12 | 3/8 |
| Humidity High (2 nilai) | 4/11 | 5/7 |
| Wind Strong (2 nilai) | 4/11 | 4/7 |
| Skor (hasil kali) | 0,00295 | 0,00683 |

> [!example] Contoh
> Dari slide.
> Setelah smoothing tidak ada faktor bernilai nol, dan prediksinya No.

### Underflow

Perkalian ribuan peluang kecil dapat dibulatkan komputer menjadi nol, yang disebut underflow. Karena logaritma bersifat menaik dan mengubah perkalian menjadi penjumlahan, kelas terbaik dapat dicari dari skor log.

$$
s_c=\log P(c)+\sum_{i}\log P(x_i\mid c)
$$

Bila posterior diperlukan, normalisasi memakai teknik log-sum-exp, yaitu mengurangkan skor terbesar sebelum dipangkatkan agar angkanya tidak hilang.

$$
P(c\mid x)=\frac{e^{\,s_c-s_{max}}}{\sum_{k}e^{\,s_k-s_{max}}}
$$

> [!warning] Miskonsepsi umum
> Naive Bayes tetap dapat mengklasifikasi dengan baik meskipun asumsi independensi dilanggar, tetapi posteriornya cenderung terlalu ekstrem. Feature yang redundan, misalnya total malam yang merupakan jumlah dua feature lain, membuat informasi yang sama dihitung dua kali.

[Buka demo Naive Bayes](naive-bayes.js). Bandingkan hasil dengan dan tanpa Laplace smoothing.

Soal terkait ada pada Peta Soal, bagian Latihan Bayesian Network dan Naive Bayes.
