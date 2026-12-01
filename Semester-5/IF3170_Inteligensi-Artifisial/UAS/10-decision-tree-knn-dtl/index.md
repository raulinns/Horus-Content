---
schema_version: learning-note/v1
id: decision-tree-knn-dtl
title: Decision Tree, DTL, dan k-Nearest Neighbor
summary: Pohon keputusan, ID3, kNN, serta persoalan pembelajaran pohon.
language: id-ID
status: draft
collection: pembelajaran
course: IF3170 Inteligensi Artifisial
tags: [machine-learning, decision-tree, id3, knn]
aliases: [DTL, kNN]
prerequisites: []
concept_ids: [klasifikasi, pohon, id3, gain, knn, isu]
related_notes: []
source_refs: [slides-tree, slides-knn, slides-issues]
diagram_refs: [pohon-tenis]
demo_refs: [knn-satu-dimensi]
media_refs: []
graph_ref: graph.json
canonical_source:
  system: filesystem
  path: index.md
review:
  required: true
  reviewed_by: null
  reviewed_at: null
created_at: 2026-11-06
updated_at: 2026-11-06
---

# Decision Tree, DTL, dan kNN

> **Draf.** Rujukan `[10a, hlm. n]` menunjukkan halaman PDF. Contoh buatan dan hasil turunan diberi label; identitas sumber ada di `references.json`.

## Jalur Pareto

Jika waktu terbatas: (1) baca pohon dan ubah jalur menjadi aturan; (2) hitung entropy dan information gain, lalu jalankan ID3; (3) hitung jarak dan voting kNN; (4) jelaskan overfitting dan pruning. Lanjutkan dengan atribut kontinu, missing value, gain ratio, dan biaya. Prioritas ini tidak menghapus cakupan atau menjamin penguasaan.

## Klasifikasi dan jenis atribut {#klasifikasi}

Pada klasifikasi terawasi, contoh latih memiliki atribut dan label kelas; tujuannya memprediksi kelas contoh baru. DTL mempelajari pohon; kNN membandingkan contoh baru dengan contoh yang disimpan. [10a, hlm. 9–12; 10b, hlm. 4–5]

**Nominal** tidak mempunyai urutan bermakna; **ordinal** berurutan tetapi jarak antartingkat belum tentu sama. Atribut numerik interval memiliki satuan berjarak sama; rasio juga memiliki nol inheren. Biner mempunyai dua kategori; diskret memiliki nilai yang dapat dihitung, sedangkan kontinu dapat mengambil nilai pada suatu rentang. Kode kategori berupa angka tidak otomatis merupakan besaran yang boleh dikurangkan. [10a, hlm. 3–7]

## Representasi pohon keputusan {#pohon}

Node internal menguji atribut, cabang menyatakan hasil uji, dan daun menyatakan kelas. Prediksi dilakukan dengan mengikuti hasil uji dari akar sampai daun. Satu jalur akar–daun adalah konjungsi syarat; jalur berbeda menuju kelas yang sama merupakan disjungsi aturan. [10a, hlm. 9–10, 15]

Contoh diadaptasi dari pohon tenis: `Outlook = Sunny` dan `Humidity = Normal` → `Yes`; `Outlook = Overcast` → `Yes`; `Outlook = Rain` dan `Wind = Weak` → `Yes`. Salah satu dari tiga konjungsi tersebut cukup menghasilkan `Yes` **pada pohon itu**. [10a, hlm. 10, 15]

:::diagram{id="pohon-tenis"}
:::

Jika diagram tidak ditampilkan, [buka SVG pohon tenis](diagrams/pohon-tenis/diagram.svg). Pada cabang Sunny, `High` menghasilkan No; pada cabang Rain, `Strong` menghasilkan No. [10a, hlm. 15]

## Decision Tree Learning dan ID3 {#id3}

**Decision tree** adalah representasi hasil; **DTL** adalah proses mempelajarinya dari contoh. ID3 membangun pohon secara *top-down* dan *greedy*: pilih atribut terbaik pada node, bagi contoh, lalu ulangi pada setiap subset. Pilihan lokal terbaik tidak menjamin pohon global terkecil. [10a, hlm. 9, 13–16, 21]

1. Jika seluruh contoh pada node berkelas sama, buat daun kelas tersebut.
2. Jika atribut habis tetapi kelas bercampur, buat daun kelas mayoritas; tentukan kebijakan tie.
3. Jika cabang tidak memiliki contoh, gunakan mayoritas kumpulan induk sebagai fallback.
4. Selain itu, pilih atribut dengan gain terbesar **pada subset node saat ini**, buat cabang dan ulangi.

Kebijakan tie bergantung implementasi; pseudocode slide menyebut pemilihan acak saat tie. ID3 dasar di sini menggunakan atribut kategorikal; atribut kontinu dan missing memerlukan penanganan tambahan. [10a, hlm. 14–16; 10c, hlm. 18–23]

## Entropy dan information gain {#gain}

Untuk subset $S$ dengan proporsi kelas $p_i$, entropy dan gain atribut $A$ adalah [10a, hlm. 23–27]:

$$H(S)=-\sum_i p_i\log_2 p_i,\qquad 0\log_2 0:=0.$$
$$Gain(S,A)=H(S)-\sum_{v\in Values(A)}\frac{|S_v|}{|S|}H(S_v).$$

Entropy mengukur ketidakmurnian distribusi kelas. Untuk dua kelas, node murni memiliki entropy 0 dan pembagian 50:50 memiliki entropy 1 bit; untuk $c$ kelas, maksimumnya $\log_2 c$. Gain adalah penurunan entropy rata-rata **tertimbang ukuran cabang**, bukan rata-rata biasa. Gain besar pada data latih tidak menjamin generalisasi. [10a, hlm. 23–27]

**Contoh turunan dari slide.** Ada 14 contoh tenis: 9 `Yes`, 5 `No`; cabang Outlook ialah Sunny (2,3), Overcast (4,0), Rain (3,2), dengan urutan (Yes, No). [10a, hlm. 15]

- $H(S)=H(9/14,5/14)\approx0{,}940$.
- $H(Sunny)=H(Rain)=H(2/5,3/5)\approx0{,}971$ dan $H(Overcast)=0$.
- Sisa entropy $=(5/14)(0{,}971)+(4/14)(0)+(5/14)(0{,}971)\approx0{,}694$.
- $Gain(S,Outlook)\approx0{,}247$ bit. Membuktikan Outlook terbaik tetap memerlukan perbandingan dengan seluruh atribut kandidat lain.

## k-Nearest Neighbor {#knn}

kNN bersifat *instance-based*, *lazy*, dan nonparametrik: pada bentuk dasar, ia menyimpan data latih dan label; saat kueri datang, hitung jarak, pilih $k$ tetangga terdekat, lalu ambil kelas mayoritas. *Lazy* tidak berarti tidak ada pemrosesan data atau pengaturan. [10b, hlm. 4–5, 9]

Untuk vektor numerik $x,q$ dengan $d$ fitur, jarak Manhattan dan Euclidean adalah [10b, hlm. 9, 11–12]:

$$d_1(x,q)=\sum_{j=1}^{d}|x_j-q_j|,\qquad d_2(x,q)=\sqrt{\sum_{j=1}^{d}(x_j-q_j)^2}.$$

Untuk fitur simbolik, slide memakai 0 jika sama dan 1 jika berbeda. Pada data campuran tentukan skala dan bobot secara eksplisit: fitur numerik dengan skala besar dapat mendominasi. Saran penerapan: pelajari parameter normalisasi dari data latih, bukan data uji, untuk menghindari kebocoran. [10b, hlm. 5, 10]

**Contoh buatan penulis.** Kueri $q=(0,0)$; A=(1,0), merah; B=(0,2), merah; C=(3,0), biru. Jarak Euclidean berturut-turut 1, 2, 3. Untuk $k=3$, dua suara merah dan satu biru → merah. Untuk $k=1$, merah. Tentukan aturan tie suara dan tie jarak pada batas tetangga; $k$ ganjil tidak menjamin bebas tie untuk lebih dari dua kelas. Pilih $k$ dan metrik dengan validasi; pilihannya bergantung masalah. [10b, hlm. 14]

Pendekatan lokal dapat merepresentasikan fungsi target kompleks tanpa pohon panjang, tetapi prediksi dapat mahal dan fitur tak relevan dapat memengaruhi jarak. [10b, hlm. 3, 8]

:::demo{id="knn-satu-dimensi"}
:::

[Buka demo kNN mandiri](demos/knn-satu-dimensi/index.html). Coba prediksi sebelum menghitung: pada kueri 0, bandingkan hasil k=1, k=2 dan k=3. Demo memakai lima titik contoh buatan, satu dimensi, jarak absolut dan aturan tie ID alfabetis; bukan implementasi kNN umum.

## Isu dalam DTL {#isu}

### Overfitting dan pruning

Hipotesis $h$ *overfit* terhadap data latih bila ada $h'$ yang galat latihnya lebih besar daripada $h$, tetapi galat sebenarnya pada distribusi data lebih kecil daripada $h$. Kecocokan sempurna pada data latih tidak membuktikan performa pada data baru. [10c, hlm. 6–8]

**Pre-pruning** menghentikan pertumbuhan lebih awal, tetapi sulit menentukan kapan berhenti. **Post-pruning** menumbuhkan pohon lalu menyederhanakannya. Pada *reduced-error pruning*, subtree diganti sementara dengan daun mayoritas dan dinilai memakai contoh validasi terpisah; lanjutkan selama kriteria validasi mengizinkan. *Rule post-pruning* mengubah pohon menjadi aturan dan memangkas syaratnya. Simpan data uji akhir untuk evaluasi akhir. [10c, hlm. 8–14]

**Trace buatan penulis:** subtree memprediksi benar 7 dari 10 contoh validasi; setelah diganti daun mayoritas, benar 8 dari 10. Dengan aturan menerima pruning jika akurasi validasi tidak menurun, penggantian diterima. Hasil ini tidak membuktikan akurasi pada distribusi sebenarnya; gunakan test terpisah untuk estimasi akhir.

### Atribut kontinu

Urutkan nilai dan pertimbangkan titik tengah antara nilai bersebelahan yang kelasnya berbeda; untuk kandidat $c$, bagi menjadi $A<c$ dan $A\ge c$, lalu hitung gain. Pada slide, nilai 40, 48, 60, 72, 80, 90 berkelas No, No, Yes, Yes, Yes, No, sehingga kandidatnya 54 dan 85. [10c, hlm. 18–19]

**Turunan:** $H(S)=1$. Untuk 54, subset (Yes, No) = (0,2) dan (3,1), sehingga gain $1-\frac26(0)-\frac46(0{,}811)\approx0{,}459$. Untuk 85, subset (3,2) dan (0,1), sehingga gain $1-\frac56(0{,}971)-\frac16(0)\approx0{,}191$. Jadi 54 menang di antara dua kandidat. Gunakan konvensi batas konsisten; slide lain memakai $\le p$ dan $>p$. [10c, hlm. 19, 28]

### Nilai atribut hilang

Pilihan slide: isi nilai paling umum pada node; isi nilai paling umum di antara contoh sekelas jika kelas diketahui; atau sebarkan bobot ke cabang menurut proporsi nilai yang diketahui. Contoh: 6 dari 10 nilai diketahui adalah $v_1$ dan 4 adalah $v_2$, sehingga satu contoh hilang dibagi berbobot 0,6 dan 0,4. Gain dapat diskalakan dengan proporsi contoh yang diketahui. Untuk kueri baru kelasnya belum diketahui, sehingga strategi yang memerlukan kelas tidak dapat langsung dipakai. [10c, hlm. 22]

Memperlakukan `?` sebagai kategori tersendiri tidak selalu tepat: *tidak berlaku* dan *tidak diketahui* dapat bermakna berbeda. [10c, hlm. 23]

### Gain ratio dan biaya atribut

Atribut dengan banyak nilai unik dapat memisahkan data latih secara sempurna tanpa memprediksi data baru dengan baik. Gain ratio menormalkan gain dengan informasi pemisahan: [10c, hlm. 26–28]

$$SplitInfo(S,A)=-\sum_v \frac{|S_v|}{|S|}\log_2\frac{|S_v|}{|S|},\qquad GainRatio(S,A)=\frac{Gain(S,A)}{SplitInfo(S,A)}.$$

Jika SplitInfo = 0, rasio tidak terdefinisi; nilai sangat kecil juga dapat menghasilkan rasio besar. Slide menyebut heuristik untuk menerapkan tes gain ratio hanya pada atribut dengan gain di atas rata-rata. C4.5 memperluas ID3 dengan gain ratio dan dukungan atribut kontinu, tetapi ini tidak menjamin bebas overfitting. [10c, hlm. 27–28]

Biaya atribut dapat berbeda: biopsi misalnya lebih mahal atau tidak nyaman daripada pengukuran sederhana. Gunakan atribut murah bila klasifikasinya tetap cukup andal; rumus penalti perlu ditetapkan untuk masalah yang dihadapi. [10c, hlm. 31–32]

Slide memberikan dua contoh skor: $Gain(S,A)^2/Cost(A)$ dan $(2^{Gain(S,A)}-1)/(Cost(A)+1)^w$, dengan $w\in[0,1]$ mengatur kepentingan biaya. Rumus pertama memerlukan $Cost(A)>0$; rumus kedua memiliki denominator positif bila biaya tidak negatif. Skor ini adalah alternatif pemilihan atribut, bukan definisi gain standar. [10c, hlm. 32]

## Latihan dan pembahasan

**1. Pemahaman — buatan penulis.** Node berisi 4 Yes dan 4 No. A menghasilkan dua cabang (4 Yes, 0 No) dan (0 Yes, 4 No); B menghasilkan dua cabang masing-masing (2 Yes, 2 No). Bandingkan gain.

**Jawaban.** Entropy awal = 1. Sisa entropy A = 0, jadi gain A = 1; sisa entropy B = 1, jadi gain B = 0. A dipilih jika hanya kedua atribut ini kandidat.

**2. Penerapan — buatan penulis.** Kueri (1,1); A=(1,2), kelas X; B=(3,1), kelas Y; C=(1,4), kelas Y. Tentukan hasil Euclidean untuk $k=3$.

**Jawaban.** Jarak A, B, C adalah 1, 2, 3. Suara X, Y, Y menghasilkan Y, tanpa tie.

**3. Transfer — buatan penulis.** ID unik menghasilkan satu cabang murni per contoh. Apakah gain tinggi membuktikan ID berguna pada contoh baru?

**Jawaban.** Tidak. ID dapat menghafal data; untuk ID baru cabangnya mungkin belum pernah dilihat. Periksa generalisasi melalui validasi dan pertimbangkan bias banyak cabang serta gain ratio.

**4. Soal sumber — 10c halaman 33.** Hitung gain ratio Outlook, bobot contoh dengan Outlook hilang di cabang Sunny, dan ambang Humidity untuk cabang itu. Berikut merupakan **solusi turunan, bukan kunci resmi**; konvensi missing memengaruhi hasil.

Ada 13 Outlook diketahui: Sunny 5 (2 Play, 3 No), Overcast 3 (3 Play), Rain 5 (3 Play, 2 No); satu Outlook hilang berkelas Play. Gunakan entropy pada 13 contoh diketahui dan skalakan gain dengan $13/14$; untuk SplitInfo, hitung missing sebagai kelompok keempat. Maka:

$$Gain=\frac{13}{14}\left[H(8,5)-\frac5{13}H(2,3)-\frac3{13}H(3,0)-\frac5{13}H(3,2)\right]\approx0{,}19904.$$
$$SplitInfo=H(5,3,5,1)\approx1{,}80920,\qquad GainRatio\approx0{,}11002.$$

Di sini $H(a,b,\ldots)$ berarti entropy proporsi dari hitungan yang ditampilkan. Bobot baris hilang yang diteruskan ke Sunny ialah $5/13\approx0{,}3846$. Data Sunny berbobot: humidity 70 memiliki 2 Play; 85 memiliki 1 No; 90 memiliki 1 No dan $5/13$ Play; 95 memiliki 1 No. Kelompokkan nilai humidity yang sama, lalu uji titik tengah 77,5, 87,5 dan 92,5 dengan cabang `<` dan `≥`. Gain berturut-turut sekitar 0,66949; 0,19666; 0,18080. Pilih **77,5**: cabang `<77,5` berdaun Play, sedangkan `≥77,5` mayoritas No. Bobot pecahan membuat daun kedua tidak murni. Konvensi alternatif harus disebutkan dan dapat menghasilkan nilai ratio berbeda.

## Sumber dan batas

- **10a:** *Decision Tree*, IF3170, semester I 2026/2027, 32 halaman.
- **10b:** *k-Nearest Neighbor*, IF3170, semester I 2026/2027, 15 halaman.
- **10c:** *Issues in Decision Tree*, IF3170, semester I 2026/2027, 34 halaman.

Ekstraksi teks PDF tidak merepresentasikan semua rumus dan gambar dengan sempurna; perhitungan di atas adalah turunan, bukan kunci resmi. Pemeriksaan visual hanya pada halaman terpilih, bukan seluruh gambar sumber. Catatan ini bukan bukti penguasaan atau kompatibilitas dengan aplikasi tertentu.
