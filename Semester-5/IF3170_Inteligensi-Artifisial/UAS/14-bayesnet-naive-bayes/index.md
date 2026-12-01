---
schema_version: learning-note/v1
id: bayesnet-naive-bayes
title: Bayesian Network dan Naive Bayes
summary: Distribusi peluang gabungan, independensi, struktur BN, d-separation, inferensi, estimasi parameter, dan Naive Bayes dengan Laplace smoothing.
language: id-ID
status: draft
collection: pembelajaran
course: IF3170 Inteligensi Artifisial
tags: [machine-learning, probability, bayesian-network, naive-bayes]
aliases: [BN, belief network, NB]
prerequisites: []
concept_ids: [jpd, independensi, struktur-bn, koneksi, inferensi, belajar-bn, naive-bayes]
related_notes: [pengukuran-kinerja-model]
source_refs: [slides-bn]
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

# Bayesian Network dan Naive Bayes

> **Draf.** Rujukan `[14, hlm. n]` menunjukkan halaman PDF `14-BayesNet.pdf`. Rumus chain rule dan Laplace smoothing ditulis ulang karena slide menampilkannya sebagai gambar.

## Jalur Pareto

Jika waktu terbatas: (1) hitung satu entri peluang gabungan dengan chain rule BN; (2) bedakan koneksi serial, diverging, converging dan kapan independen; (3) kerjakan klasifikasi ikan (marginalisasi + normalisasi); (4) kerjakan Naive Bayes tenis dengan dan tanpa Laplace smoothing.

## Distribusi peluang gabungan {#jpd}

Agen di dunia nyata harus menangani ketidakpastian: diberikan bukti $e$, berapa $P(x\mid e)$? Agen logika hanya memakai disjungsi, sehingga tidak dapat menyatakan seberapa mungkin tiap kondisi. Teori peluang memberi cara kuantitatif. [14, hlm. 2]

*Random variable* memetakan domain diskret ke $[0,1]$ dan berjumlah 1 atas domainnya. **Joint probability distribution** (JPD) memberi peluang untuk semua kombinasi nilai. Peluang proposisi $\varphi$ adalah jumlah peluang kejadian atomik tempat $\varphi$ benar. [14, hlm. 3–4]

:::note
**Contoh** — dari slide 4. $P(toothache)=0{,}108+0{,}012+0{,}016+0{,}064=0{,}2$. $P(\neg cavity\mid toothache)=(0{,}016+0{,}064)/0{,}2=0{,}4$.
:::

Masalahnya, $n$ variabel biner memerlukan $2^n$ angka. Bayesian Network memanfaatkan independensi untuk menghemat angka tersebut. [14, hlm. 5]

$$P(A\mid B)=\frac{P(B\mid A)P(A)}{P(B)},\qquad P(A)=P(A\mid B)P(B)+P(A\mid\neg B)P(\neg B).$$

## Independensi {#independensi}

$A$ dan $B$ independen jika $P(A\cap B)=P(A)P(B)$, setara dengan $P(A\mid B)=P(A)$. $A$ dan $B$ **independen bersyarat** terhadap $C$ jika $P(A\mid B,C)=P(A\mid C)$, setara dengan $P(A\cap B\mid C)=P(A\mid C)P(B\mid C)$. [14, hlm. 8]

Contoh slide: X terlambat, Y terlambat, dan macet (T). Ketiganya saling bergantung, tetapi X dan Y independen bersyarat jika T diketahui. [14, hlm. 9]

## Struktur Bayesian Network {#struktur-bn}

BN adalah **DAG**: simpul adalah variabel, busur berarah dari sebab ke akibat. Parameter numeriknya adalah peluang prior untuk simpul tanpa induk dan **tabel peluang bersyarat** (CPT) $P(X\mid \text{Parents}(X))$ untuk simpul lain. BN sanggup menjawab pertanyaan apa pun tentang domain, seperti JPD penuh. [14, hlm. 6–7]

$$P(x_1,\dots,x_n)=\prod_{i=1}^{n}P\left(x_i\mid\text{Parents}(X_i)\right).$$

Untuk lima variabel biner dengan struktur $A\to X\leftarrow B$, $X\to C$, $X\to D$, diperlukan $2+2+8+4+4=20$ angka (atau 10 bila komplemen tidak dihitung), bukan $2^5=32$. [14, hlm. 13–14]

:::note
**Contoh** — dari slide 15. $P(a_2,b_1,x_2,c_2,d_1)=P(a_2)P(b_1)P(x_2\mid a_2,b_1)P(c_2\mid x_2)P(d_1\mid x_2)=0{,}75\cdot0{,}6\cdot0{,}4\cdot0{,}4\cdot0{,}6=0{,}0432$.
:::

## Jenis koneksi dan d-separation {#koneksi}

| Koneksi | Bentuk | Contoh slide | $C$ dan $A$ independen ketika |
|---|---|---|---|
| Serial | $C\to B\to A$ | Bensin habis → mobil mogok → telat | $B$ **diketahui** |
| Diverging | $C\leftarrow B\to A$ | Jarum bensin ← tangki kosong → mobil mogok | $B$ **diketahui** |
| Converging | $C\to B\leftarrow A$ | Pencurian → alarm ← gempa | $B$ dan keturunannya **tidak** diketahui |

Pada converging, $C$ dan $A$ semula independen, tetapi menjadi bergantung begitu ada bukti tentang $B$ (*explaining away*): bila alarm berbunyi dan ternyata ada gempa, peluang pencurian turun. [14, hlm. 10–12]

**D-separation.** $A$ dan $B$ d-separated jika pada **setiap** jalur di antaranya ada variabel antara $V$ yang memenuhi salah satu: koneksi serial atau diverging dan $V$ diketahui; atau koneksi converging dan $V$ maupun keturunannya tidak diketahui. Bila tidak d-separated, keduanya d-connected. [14, hlm. 35]

:::warning
**Miskonsepsi umum** — Mengetahui variabel tengah tidak selalu memutus ketergantungan. Pada koneksi converging, mengetahui $B$ justru **membuka** ketergantungan antara kedua induknya.
:::

## Inferensi {#inferensi}

**Icy roads** [14, hlm. 16–20]: $P(I)=0{,}7$, $P(W\mid I)=P(H\mid I)=0{,}8$, $P(W\mid\neg I)=P(H\mid\neg I)=0{,}1$. Struktur diverging: $H\leftarrow I\to W$.

1. $P(W)=0{,}8(0{,}7)+0{,}1(0{,}3)=0{,}59$.
2. $P(I\mid W)=0{,}8(0{,}7)/0{,}59=0{,}95$. Bukti Watson kecelakaan menaikkan keyakinan jalan licin dari 0,7 ke 0,95.
3. $P(H\mid W)=P(H\mid I)P(I\mid W)+P(H\mid\neg I)P(\neg I\mid W)=0{,}8(0{,}95)+0{,}1(0{,}05)=0{,}765$, naik dari $P(H)=0{,}59$.
4. $P(H\mid W,\neg I)=P(H\mid\neg I)=0{,}1$, karena H dan W d-separated jika I diketahui.

**Klasifikasi ikan** [14, hlm. 22–27]. $X$ = jenis ikan ($x_1$ salmon, $x_2$ sea bass), induknya $A$ (musim, seragam 0,25) dan $B$ (wilayah, $P(b_1)=0{,}6$); anaknya $C$ (kecerahan) dan $D$ (ketebalan). Peluang gabungan $P(a_3,b_1,x_2,c_3,d_2)=0{,}25\cdot0{,}6\cdot0{,}6\cdot0{,}5\cdot0{,}4=0{,}018$ menurut CPT. Slide menulis 0,012; periksa nilai $P(d_2\mid x_2)$ pada slide.

Klasifikasi ikan cerah ($c_1$) dari Atlantik selatan ($b_2$), musim dan ketebalan tidak diketahui. Variabel tak diketahui dimarginalkan:

$$P(x_1\mid c_1,b_2)=\alpha\,P(b_2)P(c_1\mid x_1)\Big[\sum_aP(a)P(x_1\mid a,b_2)\Big]\Big[\sum_dP(d\mid x_1)\Big].$$

- $x_1$: $0{,}4\cdot0{,}6\cdot0{,}25(0{,}7+0{,}8+0{,}1+0{,}3)\cdot1=\alpha\,0{,}114$.
- $x_2$: $0{,}4\cdot0{,}2\cdot0{,}25(0{,}3+0{,}2+0{,}9+0{,}7)\cdot1=\alpha\,0{,}042$.
- Normalisasi: $0{,}114/0{,}156=0{,}73$ dan $0{,}27$ → **salmon** (MAP).

Jumlah $\sum_dP(d\mid x)=1$ selalu, sehingga variabel anak yang tidak teramati tidak memengaruhi hasil.

## Belajar BN dari data {#belajar-bn}

BN dari pakar menghadapi *knowledge acquisition bottleneck*: lambat, pakar sulit mengungkapkan pengetahuan, dan estimasi peluang sulit diandalkan. Manusia pandai memberi struktur, sedangkan data pandai memberi angka. [14, hlm. 29–30]

**Estimasi parameter** (struktur diketahui): hitung frekuensi, misalnya $P(V_i=T\mid V_j=T)=\#(V_i=T,V_j=T)/\#(V_j=T)$. Gunakan *smoothing* agar tidak ada peluang nol. [14, hlm. 31–32]

**Konstruksi struktur:** tentukan himpunan variabel dan urutannya $X_1,\dots,X_m$; untuk setiap $X_i$, pilih induk dari $X_1,\dots,X_{i-1}$. Berdasarkan pengetahuan kausal, tanyakan apakah suatu variabel induk dari yang lain. Berdasarkan data, uji independensi, misalnya $P(B\mid A)=P(B)$. Urutan variabel memengaruhi struktur: urutan non-kausal menghasilkan graf lebih rapat. [14, hlm. 33–37]

## Naive Bayes {#naive-bayes}

Naive Bayes adalah BN khusus: kelas $X$ menjadi satu-satunya induk setiap fitur, dan fitur saling independen bersyarat jika kelas diketahui. [14, hlm. 38–40]

$$P(X,A,B,C,D)=P(X)P(A\mid X)P(B\mid X)P(C\mid X)P(D\mid X).$$

**MAP:** $\hat H=\arg\max_HP(H\mid E)=\arg\max_HP(E\mid H)P(H)$. Penyebut $P(E)$ sama untuk semua hipotesis sehingga dapat dibuang. [14, hlm. 41]

:::note
**Contoh** — dari slide 45. Instans $\langle Sunny, Cool, High, True\rangle$ pada data tenis (9 Yes, 5 No). $P(yes)\cdot\ldots=\frac{9}{14}\cdot\frac29\cdot\frac39\cdot\frac39\cdot\frac39=0{,}0053$. $P(no)\cdot\ldots=\frac5{14}\cdot\frac35\cdot\frac15\cdot\frac45\cdot\frac35=0{,}0206$. Prediksi **No**.
:::

**Masalah peluang nol.** Instans $\langle Overcast, Hot, High, Strong\rangle$: $P(Hot\mid Yes)=0/9$ dan $P(Overcast\mid No)=0/5$, sehingga kedua skor nol dan tidak ada keputusan. [14, hlm. 46–48]

**Laplace smoothing** (rumus turunan): tambahkan 1 pada setiap hitungan.

$$P(a\mid c)=\frac{n_{a,c}+1}{n_c+|V_a|},\qquad P(c)=\frac{n_c+1}{N+|C|},$$

dengan $|V_a|$ jumlah nilai atribut dan $|C|$ jumlah kelas. Hasil slide [14, hlm. 50]: prior $10/16$ dan $6/16$; Outlook $(4+1)/(9+3)=5/12$; Wind $(3+1)/(9+2)=4/11$.

- Yes: $\frac5{12}\cdot\frac1{12}\cdot\frac4{11}\cdot\frac4{11}\cdot\frac{10}{16}=0{,}00295$.
- No: $\frac18\cdot\frac38\cdot\frac57\cdot\frac47\cdot\frac6{16}=0{,}00683$.
- Prediksi **No**.

Dalam implementasi, perkalian banyak peluang kecil menyebabkan *underflow*. Jumlahkan log-peluang, lalu normalisasi dengan *log-sum-exp*. [inferensi]

:::warning
**Miskonsepsi umum** — Naive Bayes tetap dapat mengklasifikasi dengan baik meskipun asumsi independensi dilanggar, tetapi peluang posteriornya cenderung terlalu ekstrem. Fitur yang redundan, misalnya total malam yang merupakan jumlah dua fitur lain, dihitung dua kali.
:::

## Latihan dan pembahasan

**1. Pemahaman — buatan penulis.** Pada $A\to B\to C$, apakah $A$ dan $C$ independen jika $B$ tidak diketahui?

**Jawaban.** Tidak. Koneksi serial menjadi independen hanya jika $B$ diketahui.

**2. Penerapan — buatan penulis.** Dua kelas, prior 0,5 masing-masing. $P(f=1\mid c_1)=0{,}8$, $P(f=1\mid c_2)=0{,}3$. Amati $f=1$. Hitung posterior $c_1$.

**Jawaban.** $0{,}4/(0{,}4+0{,}15)\approx0{,}727$.

**3. Transfer — buatan penulis.** Berapa parameter Naive Bayes untuk 10 fitur biner dan kelas biner?

**Jawaban.** Prior 1 angka bebas, ditambah $10\times2$ peluang bersyarat bebas, total 21. JPD penuh perlu $2^{11}-1=2047$.

## Sumber dan batas

- **14:** *BayesNet*, IF3170, semester I 2026/2027, 51 halaman.

Ekstraksi teks tidak memulihkan semua tabel dan rumus. Nilai $P(a_3,b_1,x_2,c_3,d_2)$ pada catatan ini berbeda dengan teks slide; verifikasi CPT pada slide 24. Catatan ini belum ditinjau manusia.
