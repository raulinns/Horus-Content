---
title: Clustering
---

## Dasar clustering

> [!info] Cakupan UAS
> *Materi ini tidak masuk ke dalam UAS IF3170 Inteligensia Artifisial 2026/2027.*

### Apa itu clustering

Clustering adalah proses mengelompokkan data ke dalam beberapa cluster berdasarkan kesamaan data. Data masukannya tidak memiliki label, sehingga kelompok harus ditemukan dari data itu sendiri. Karena belajar langsung dari raw data, clustering termasuk unsupervised learning.

Kelompok yang baik memenuhi dua sifat sekaligus. Sifat pertama adalah intra-cluster similarity yang tinggi, artinya data dalam satu cluster semirip mungkin. Sifat kedua adalah inter-cluster similarity yang rendah, artinya data pada cluster yang berbeda sejauh mungkin. Kedua sifat itu hanya bermakna bila ukuran kemiripan atau distance didefinisikan dengan jelas dan memiliki arti praktis pada domain datanya.

> [!warning] Miskonsepsi umum
> Clustering sering dianggap sama dengan classification. Pada classification, kelas sudah ditentukan dan model belajar dari data berlabel. Pada clustering, label tidak tersedia, sehingga arti setiap cluster baru ditafsirkan setelah cluster terbentuk.

Perbedaan clustering dengan jenis pembelajaran lain terletak pada data yang tersedia. Supervised learning belajar dari pasangan input dan label, reinforcement learning belajar dari reward atau punishment, sedangkan unsupervised learning seperti clustering hanya menerima input. Karena tidak memakai label, clustering bukan alat untuk memvalidasi hypothesis dengan data berlabel.

### Kegunaan clustering

Kegunaan clustering terbagi menjadi tiga tujuan. Tujuan pertama adalah data discovery, yaitu menemukan struktur internal data. Tujuan kedua adalah partisi, yaitu membagi data menjadi kelompok yang kemudian diperlakukan berbeda. Tujuan ketiga adalah menjadi bagian dari teknik lain.

| Tujuan | Contoh pemakaian |
| --- | --- |
| Data discovery | struktur internal hasil search engine, pengelompokan berita pada news aggregator, analisis data gen |
| Partisi atau pengelompokan | segmentasi pasar, segmentasi gambar |
| Bagian dari teknik lain | clustering-based summarization, clustering-based outlier detection, clustering-based analysis |

### Tahapan clustering

Clustering terdiri atas tiga tahapan utama yang berurutan. Tahapan pertama menyiapkan representasi data melalui feature selection atau feature extraction. Feature selection memilih sebagian feature asli, sedangkan feature extraction mentransformasikan feature asli menjadi feature baru. Tahapan kedua menentukan ukuran proximity atau similarity antarpola. Tahapan ketiga melakukan grouping dengan ukuran tersebut.

Hasil grouping dapat memberi umpan balik ke tahapan sebelumnya. Misalnya, bila cluster yang terbentuk tidak bermakna, pilihan feature atau ukuran distance diperiksa ulang.

![Tahapan clustering dengan umpan balik dari grouping ke tahapan sebelumnya](diagrams/tahapan-clustering.svg)

Keluaran clustering dapat berupa hard clustering atau soft clustering. Pada hard clustering, setiap data hanya menjadi anggota satu cluster. Pada soft clustering, setiap data memiliki membership degree terhadap beberapa cluster.

Dua tahapan berikutnya bersifat opsional. Data abstraction meringkas setiap cluster menjadi representasi yang ringkas, sedangkan assessment of output menilai apakah hasil clustering baik atau buruk.

### Representasi cluster

Cluster yang sudah terbentuk perlu direpresentasikan agar dapat dipakai dan dijelaskan. Representasi pertama berbasis titik, yaitu dengan satu centroid atau dengan sekumpulan titik yang saling berjauhan di dalam cluster (distant points). Centroid ringkas, sedangkan beberapa distant point lebih baik menggambarkan bentuk cluster.

Representasi kedua berbasis aturan. Cluster dapat dinyatakan sebagai simpul pada classification tree atau sebagai conjunctive statement atas nilai feature.

> [!example] Contoh
> Dari slide.
> Tiga cluster pada ruang $(X_1, X_2)$ dinyatakan sebagai $[X_1<3]$ untuk cluster 1, $[X_1>3][X_2<2]$ untuk cluster 2, dan $[X_1>3][X_2>2]$ untuk cluster 3. Pohon klasifikasi yang setara membagi data pertama kali pada $X_1$, lalu pada $X_2$.

### Kategori metode clustering

Metode clustering dibedakan menurut cara cluster didefinisikan. Lima kategori yang umum adalah partitioning, hierarchical, density-based, grid-based, dan model-based.

![Lima kategori metode clustering beserta contoh algoritmanya](diagrams/kategori-clustering.svg)

| Kategori | Gagasan utama | Contoh |
| --- | --- | --- |
| Partitioning | membentuk $k$ partisi yang mengoptimalkan suatu kriteria, misalnya squared error atau absolute error, dengan $k$ tidak lebih dari jumlah data | K-Means, K-Medoids |
| Hierarchical | menghasilkan rangkaian partisi bersarang, baik bottom-up dengan merge (agglomerative) maupun top-down dengan split (divisive) | BIRCH, CURE, ROCK, Chameleon |
| Density-based | membentuk cluster dari daerah dengan kerapatan objek yang tinggi | DBSCAN, OPTICS, DENCLUE |
| Grid-based | bekerja pada struktur grid, sehingga waktunya bergantung pada jumlah sel, bukan jumlah objek, dan dapat dihitung paralel | STING, WaveCluster, CLIQUE |
| Model-based | mencocokkan data dengan suatu model | EM (Expectation-Maximization), SOM (self-organizing map), COBWEB |

Bagian berikutnya membahas tiga kategori pertama, kemudian cara mengevaluasi hasil clustering.

## Partitional clustering

### Metode partitioning

Metode partitioning membagi data menjadi sejumlah cluster yang ditetapkan sejak awal. Kriteria objektifnya menyatakan bahwa objek di dalam suatu cluster harus lebih mirip satu sama lain daripada dengan objek di cluster lain. Kriteria itu umumnya diwujudkan sebagai fungsi error yang diminimalkan.

Cara meminimalkannya adalah relokasi iteratif, yaitu memindahkan objek antarcluster secara berulang sampai partisi tidak dapat diperbaiki lagi. Bagian ini membahas squared-error clustering (K-Means), K-Medoids, dan clustering berbasis teori graf.

### Squared-error clustering

Squared-error clustering mencari partisi dengan jumlah cluster tetap yang meminimalkan square-error. Square-error adalah jumlah kuadrat distance Euclidean antara setiap pola dan pusat cluster tempat pola itu berada. Untuk partisi $\mathcal{L}$ atas himpunan pola $\mathcal{H}$ yang berisi $K$ cluster, nilainya adalah sebagai berikut.

$$
e^2(\mathcal{H},\mathcal{L})=\sum_{j=1}^{K}\sum_{i=1}^{n_j}\left\|x_i^{(j)}-c_j\right\|^2
$$

Pada rumus tersebut, $x_i^{(j)}$ adalah pola ke-$i$ pada cluster ke-$j$, $c_j$ adalah centroid cluster tersebut, dan $n_j$ adalah jumlah objek di dalamnya.

Prosedur umumnya terdiri atas tiga langkah. Pertama, pilih partisi awal dengan jumlah cluster dan pusat cluster tertentu. Kedua, tetapkan setiap pola ke pusat terdekat, hitung ulang pusat sebagai centroid, dan ulangi sampai keanggotaan stabil. Ketiga, secara opsional gabungkan atau pecah cluster berdasarkan heuristik, lalu ulangi langkah kedua.

### Algoritma K-Means

K-Means adalah squared-error clustering yang paling dikenal. Setiap cluster diwakili oleh mean dari objek anggotanya. Masukannya adalah jumlah cluster $k$ dan himpunan data $D$ berisi $n$ objek, sedangkan keluarannya adalah $k$ cluster.

1. Pilih $k$ objek dari $D$ secara sembarang sebagai pusat awal.
2. Tetapkan setiap objek ke cluster yang pusatnya paling dekat.
3. Hitung ulang mean setiap cluster sebagai pusat baru.
4. Ulangi langkah kedua dan ketiga sampai tidak ada perubahan (konvergen).

![Alur algoritma K-Means dari pemilihan pusat awal sampai konvergen](diagrams/alur-kmeans.svg)

Kompleksitasnya adalah $O(nkt)$, dengan $t$ jumlah iterasi dan $k \ll n$. Bila dimensi data $d$ ikut dihitung, kompleksitasnya menjadi $O(nktd)$.

Dalam ujian, iterasi sering dibatasi oleh jumlah maksimum. Karena itu, K-Means dapat berhenti karena keanggotaan stabil atau karena batas iterasi tercapai.

> [!example] Contoh
> Dibuat penulis.
> Data satu dimensi $\{2, 4, 10, 12\}$ dikelompokkan dengan $k=2$ dan pusat awal $2$ dan $4$. Iterasi pertama menempatkan $2$ pada cluster pertama, sedangkan $4$, $10$, dan $12$ pada cluster kedua. Pusat baru adalah $2$ dan $8{,}67$. Iterasi kedua memindahkan $4$ ke cluster pertama, sehingga pusatnya menjadi $3$ dan $11$. Iterasi ketiga tidak mengubah keanggotaan, jadi algoritma konvergen.

### Mengapa mean meminimalkan square-error

Pemilihan mean sebagai pusat bukan kebetulan. Misalkan sebuah cluster satu dimensi berisi $X_1,\dots,X_n$ dan pusatnya $c$. Fungsi error yang diminimalkan adalah

$$
g(c)=\sum_{i=1}^{n}(X_i-c)^2
$$

Minimum terjadi saat turunannya nol:

$$
g'(c)=\sum_{i=1}^{n}2(X_i-c)(-1)=2\left(nc-\sum_{i=1}^{n}X_i\right)=0
$$

Akibatnya, pusat optimum adalah mean:

$$
c=\frac{1}{n}\sum_{i=1}^{n}X_i=\bar{X}
$$

Sebaliknya, bila yang diminimalkan adalah jumlah absolute error, pusat optimumnya adalah median. Squared error memberi hukuman lebih berat pada error besar dan lebih longgar pada error kecil dibandingkan absolute error. Karena itu, mean mudah tertarik oleh nilai ekstrem, sedangkan median mengabaikannya.

### Pengaruh pusat awal dan kelemahan K-Means

Hasil K-Means bergantung pada pusat awal. Pada data yang sama, satu inisialisasi dapat berhenti pada partisi yang memotong data secara mendatar, sedangkan inisialisasi lain menemukan dua kelompok kiri dan kanan yang lebih wajar. Keduanya konvergen, tetapi hanya salah satunya memiliki square-error yang lebih kecil. Konvergensi K-Means hanya menjamin optimum lokal.

| Kelemahan | Akibat |
| --- | --- |
| Tidak ada panduan memilih $k$ | nilai $k$ harus dicoba dan dievaluasi |
| Bergantung pada inisialisasi centroid | sering berhenti pada optimum lokal dan hasilnya tidak stabil |
| Kurang scalable | jumlah iterasi pada kasus terburuk dapat superpolynomial, yaitu $2^{\Omega(n)}$ |
| Mean hanya terdefinisi untuk attribute numerik | attribute nominal memerlukan varian seperti K-Modes |
| Sensitif terhadap outlier | nilai ekstrem menarik mean menjauh dari mayoritas data |

K-Modes menggantikan mean dengan mode, yaitu kategori yang paling sering muncul pada setiap attribute. Distance-nya adalah jumlah attribute yang berbeda (Hamming distance).

[Buka demo K-Means](kmeans.js). Ubah titik dan pusat awal, lalu ikuti penetapan anggota dan perpindahan centroid per iterasi.

> [!warning] Miskonsepsi umum
> Kompleksitas $O(nkt)$ tidak berarti K-Means selalu cepat. Nilai $t$ tidak dibatasi oleh rumus tersebut, dan pada kasus terburuk jumlah iterasinya sangat besar.

### K-Medoids dan Partitioning Around Medoids

> [!info] Cakupan UAS
> *Materi ini tidak masuk ke dalam UAS IF3170 Inteligensia Artifisial 2026/2027.*

K-Medoids mewakili setiap cluster dengan medoid, yaitu objek data nyata yang paling sentral. Karena pusatnya harus berupa objek yang ada, outlier tidak dapat menarik pusat ke posisi yang jauh. Kriteria yang diminimalkan adalah absolute error:

$$
E=\sum_{j=1}^{k}\sum_{p\in C_j}\left|p-o_j\right|
$$

Pada rumus tersebut, $o_j$ adalah medoid cluster $C_j$ dan $\left|p-o_j\right|$ adalah distance objek $p$ ke medoid itu.

Partitioning Around Medoids (PAM) adalah algoritma K-Medoids yang bekerja dengan menukar medoid.

1. Pilih $k$ objek sembarang sebagai medoid awal.
2. Tetapkan setiap objek lain ke medoid terdekat.
3. Pilih satu objek non-medoid $o_{random}$ secara acak.
4. Hitung total cost $S$ bila medoid $o_j$ ditukar dengan $o_{random}$.
5. Bila $S<0$, lakukan pertukaran. Bila tidak, pertahankan medoid lama.
6. Ulangi sampai tidak ada perubahan.

Total cost $S$ adalah selisih absolute error sesudah dan sebelum pertukaran:

$$
S=E_{baru}-E_{lama}
$$

Nilai $S$ negatif berarti error turun, sehingga pertukaran diterima. Nilai $S$ dihitung setelah setiap objek non-medoid ditetapkan ulang sementara. Saat itu sebuah objek dapat pindah ke medoid lain $o_i$, pindah ke $o_{random}$, atau tetap pada cluster semula.

Satu iterasi PAM memerlukan $O\left(k(n-k)^2\right)$ operasi, sehingga PAM jauh lebih mahal daripada K-Means.

> [!warning] Miskonsepsi umum
> Satu penukaran yang ditolak tidak membuktikan bahwa medoid sudah optimum. Penukaran lain mungkin masih menurunkan error. Bila prosedur yang dipakai hanya mencoba satu $o_{random}$ per iterasi, algoritma boleh berhenti setelah satu penukaran yang tidak lebih baik, tetapi hasilnya belum tentu terbaik.

### Contoh perhitungan K-Medoids

> [!info] Cakupan UAS
> *Materi ini tidak masuk ke dalam UAS IF3170 Inteligensia Artifisial 2026/2027.*

Sepuluh objek dua dimensi dikelompokkan menjadi dua cluster dengan distance Manhattan. Medoid awal yang dipilih adalah $o_2=(3,4)$ dan $o_8=(7,4)$.

| Objek | $A_1$ | $A_2$ | Distance ke $o_2$ | Distance ke $o_8$ | Cluster |
| --- | --- | --- | --- | --- | --- |
| $o_1$ | 2 | 6 | 3 | 7 | pertama |
| $o_2$ | 3 | 4 | 0 | 4 | pertama |
| $o_3$ | 3 | 8 | 4 | 8 | pertama |
| $o_4$ | 4 | 7 | 4 | 6 | pertama |
| $o_5$ | 6 | 2 | 5 | 3 | kedua |
| $o_6$ | 6 | 4 | 3 | 1 | kedua |
| $o_7$ | 7 | 3 | 5 | 1 | kedua |
| $o_8$ | 7 | 4 | 4 | 0 | kedua |
| $o_9$ | 8 | 5 | 6 | 2 | kedua |
| $o_{10}$ | 7 | 6 | 6 | 2 | kedua |

Jumlah distance setiap objek ke medoidnya adalah

$$
E=(3+4+4)+(3+1+1+2+2)=20
$$

Selanjutnya, $o_8$ dicoba ditukar dengan $o_7=(7,3)$. Keanggotaan cluster tidak berubah, tetapi error cluster kedua naik:

$$
E=(3+4+4)+(2+2+1+3+3)=22
$$

Karena $S=22-20=2>0$, pertukaran ditolak dan $o_8$ tetap menjadi medoid.

> [!example] Contoh
> Dibuat penulis.
> Pertukaran lain pada data yang sama masih dapat memperbaiki hasil. Menukar $o_2$ dengan $o_4=(4,7)$ menghasilkan $E=18$, sehingga $S=-2$ dan pertukaran itu diterima.

[Buka demo K-Medoids](kmedoids.js). Pilih medoid dan kandidat penukaran untuk melihat error lama, error baru, dan keputusan terima atau tolak.

### K-Medoids yang lebih cepat

> [!info] Cakupan UAS
> *Materi ini tidak masuk ke dalam UAS IF3170 Inteligensia Artifisial 2026/2027.*

Park dan Jun (2009) mengusulkan K-Medoids yang lebih sederhana dan cepat. Algoritma ini tidak mencoba penukaran acak.

Langkah pertama menghitung distance semua pasangan objek, lalu memberi setiap objek $j$ sebuah skor sentralitas:

$$
v_j=\sum_{i=1}^{n}\frac{d_{ij}}{\sum_{l=1}^{n}d_{il}},\qquad j=1,\dots,n
$$

Sebanyak $k$ objek dengan $v_j$ terkecil menjadi medoid awal, kemudian setiap objek ditetapkan ke medoid terdekat dan jumlah distance-nya dicatat. Langkah kedua memperbarui medoid setiap cluster menjadi anggota yang total distance-nya ke anggota lain paling kecil. Langkah ketiga menetapkan ulang objek. Bila jumlah distance sama dengan iterasi sebelumnya, algoritma berhenti; bila tidak, ulangi langkah kedua.

### Perbandingan K-Means, K-Modes, dan K-Medoids

> [!info] Cakupan UAS
> *Materi ini tidak masuk ke dalam UAS IF3170 Inteligensia Artifisial 2026/2027.*

| Aspek | K-Means | K-Modes | K-Medoids |
| --- | --- | --- | --- |
| Tipe data | numerik | kategorikal | numerik, kategorikal, atau campuran |
| Pusat cluster | mean (titik virtual) | mode (kategori terbanyak) | medoid (objek nyata) |
| Distance | Euclidean | Hamming (jumlah ketidakcocokan) | bebas, misalnya Manhattan atau Euclidean |
| Sensitivitas terhadap outlier | tinggi | sedang | rendah |
| Kecepatan menurut slide | cepat, $O(n)$ | cepat, $O(n)$ | lambat, $O(n^2)$ |

Notasi $O(n)$ dan $O(n^2)$ pada baris terakhir hanya menunjukkan pertumbuhan terhadap jumlah data, dengan faktor lain dianggap tetap.

### Graph-theoretic clustering

> [!info] Cakupan UAS
> *Materi ini tidak masuk ke dalam UAS IF3170 Inteligensia Artifisial 2026/2027.*

Clustering juga dapat dibangun dari graf. Setiap data menjadi simpul, dan bobot sisi adalah distance antardata. Metode berbasis minimum spanning tree (MST) membangun MST, lalu memutus sisi terpanjang agar graf terpecah menjadi beberapa cluster.

![Minimum spanning tree sembilan titik dan dua sisi yang diputus](diagrams/mst-clustering.svg)

Pada gambar, memutus sisi terpanjang C-D menghasilkan dua cluster. Memutus sisi terpanjang berikutnya, E-F, menghasilkan tiga cluster.

Dengan algoritma Kruskal, prosedurnya adalah sebagai berikut.

1. Bentuk complete graph dengan bobot berupa distance antartitik.
2. Urutkan semua sisi dari yang terpendek.
3. Tambahkan sisi satu per satu, lewati sisi yang membentuk cycle, sampai terkumpul $n-1$ sisi.
4. Hapus $k-1$ sisi terpanjang pada MST.
5. Setiap subtree yang tersisa adalah satu cluster.

Bila $k$ tidak ditentukan, titik potong dapat dipilih dengan dua cara. Threshold method memutus setiap sisi yang bobotnya melewati batas distance. Standard deviation method memutus sisi yang bobotnya jauh lebih besar daripada rata-rata sisi tetangganya, misalnya lebih dari dua standard deviation.

Kompleksitas MST-based clustering adalah $O(|E|\log|V|)$, dengan $V$ himpunan simpul dan $E$ himpunan sisi. Metode ini efisien dan hasilnya akurat, tetapi waktunya meningkat tajam ketika graf makin padat.

## Density-based clustering

### Cluster sebagai daerah padat

Density-based clustering memandang cluster sebagai daerah padat pada ruang data yang dipisahkan oleh daerah dengan kerapatan rendah. Secara formal, cluster adalah himpunan maksimal titik yang saling density-connected. Dengan definisi ini, bentuk cluster tidak harus bulat, dan jumlah cluster tidak perlu ditentukan sejak awal.

Kerapatan diukur dengan dua parameter. Parameter pertama adalah $\varepsilon$ (Eps), yaitu radius lingkungan sebuah titik. Parameter kedua adalah $MinPts$, yaitu jumlah minimum objek di dalam radius tersebut agar daerahnya dianggap padat. Lingkungan sebuah objek $p$ didefinisikan sebagai berikut.

$$
N_{\varepsilon}(p)=\{q \mid d(p,q)\le\varepsilon\}
$$

Karena $d(p,p)=0$, objek $p$ termasuk dalam lingkungannya sendiri. Pada catatan ini, $p$ ikut dihitung saat jumlah anggota lingkungan dibandingkan dengan $MinPts$.

### Jenis objek

Setiap objek termasuk tepat satu dari tiga jenis.

| Jenis | Syarat |
| --- | --- |
| Core point | lingkungannya berisi sedikitnya $MinPts$ objek |
| Border point | lingkungannya berisi kurang dari $MinPts$ objek, tetapi ia berada di lingkungan suatu core point |
| Noise atau outlier | bukan core point dan bukan border point |

> [!warning] Miskonsepsi umum
> Rumusan syarat core point perlu dibaca dengan teliti. Sebagian slide menulis "lebih dari $MinPts$", sedangkan algoritmanya menulis "sedikitnya $MinPts$ titik, termasuk titik itu sendiri". Contoh perhitungan hanya konsisten dengan aturan kedua. Bila soal ujian menyatakan aturan lain, ikuti aturan soal dan tuliskan aturan yang dipakai.

### Density-reachable dan density-connected

Keterhubungan antarobjek dibangun bertahap dari tiga definisi.

1. Objek $p$ **directly density-reachable** dari $q$ bila $p$ berada di $N_{\varepsilon}(q)$ dan $q$ adalah core point.
2. Objek $p$ **density-reachable** dari $q$ bila ada rantai $p_1=q,\dots,p_n=p$ dengan setiap $p_{i+1}$ directly density-reachable dari $p_i$.
3. Objek $p$ **density-connected** dengan $q$ bila ada objek $o$ sehingga $p$ dan $q$ sama-sama density-reachable dari $o$.

Hubungan density-reachable tidak simetris, karena rantai hanya dapat diteruskan melalui core point. Sebaliknya, hubungan density-connected simetris, sehingga dua border point di ujung cluster yang sama tetap terhubung melalui core point.

### Algoritma DBSCAN

DBSCAN (Density-Based Spatial Clustering of Applications with Noise) mencari cluster dengan memeriksa lingkungan setiap titik.

1. Tentukan $\varepsilon$ dan $MinPts$.
2. Ambil satu titik yang belum dikunjungi dan tandai sudah dikunjungi.
3. Cari semua titik dalam distance $\varepsilon$. Bila jumlahnya sedikitnya $MinPts$, bentuk cluster baru dengan titik itu sebagai core point. Bila kurang, tandai sementara sebagai noise.
4. Perluas cluster dari core point. Tetangga yang juga core point menambahkan tetangganya ke cluster. Tetangga yang bukan core point masuk sebagai border point dan tidak diperluas lagi.
5. Ulangi sampai semua titik dikunjungi.

Titik yang sempat ditandai noise masih dapat menjadi border point bila kemudian ditemukan di lingkungan sebuah core point.

### Perbandingan dengan K-Means

K-Means membagi ruang berdasarkan kedekatan ke centroid, sehingga cenderung menghasilkan cluster berbentuk bulat. DBSCAN mengikuti kerapatan, sehingga mampu memisahkan cluster berbentuk cincin atau lengkungan yang saling melingkupi. Selain itu, DBSCAN dapat menyatakan titik sebagai noise, sedangkan K-Means memaksa setiap titik masuk ke suatu cluster.

Sebaliknya, hasil DBSCAN bergantung kuat pada $\varepsilon$ dan $MinPts$. Nilai $\varepsilon$ yang terlalu kecil membuat banyak titik menjadi noise, sedangkan nilai yang terlalu besar menggabungkan cluster yang seharusnya terpisah.

### Contoh delapan titik

Delapan titik dikelompokkan dengan $\varepsilon=2$ dan $MinPts=2$: $A_1=(2,10)$, $A_2=(2,5)$, $A_3=(8,4)$, $A_4=(5,8)$, $A_5=(7,5)$, $A_6=(6,4)$, $A_7=(1,2)$, dan $A_8=(4,9)$. Tabel berikut berisi distance kuadrat, sehingga syarat tetangga menjadi distance kuadrat tidak lebih dari $\varepsilon^2=4$.

| | $A_1$ | $A_2$ | $A_3$ | $A_4$ | $A_5$ | $A_6$ | $A_7$ | $A_8$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $A_1$ | 0 | 25 | 72 | 13 | 50 | 52 | 65 | 5 |
| $A_2$ | 25 | 0 | 37 | 18 | 25 | 17 | 10 | 20 |
| $A_3$ | 72 | 37 | 0 | 25 | 2 | 4 | 53 | 41 |
| $A_4$ | 13 | 18 | 25 | 0 | 13 | 17 | 52 | 2 |
| $A_5$ | 50 | 25 | 2 | 13 | 0 | 2 | 45 | 25 |
| $A_6$ | 52 | 17 | 4 | 17 | 2 | 0 | 29 | 29 |
| $A_7$ | 65 | 10 | 53 | 52 | 45 | 29 | 0 | 58 |
| $A_8$ | 5 | 20 | 41 | 2 | 25 | 29 | 58 | 0 |

Tetangga selain titik itu sendiri adalah sebagai berikut: $A_3$ bertetangga dengan $A_5$ dan $A_6$; $A_5$ dengan $A_3$ dan $A_6$; $A_6$ dengan $A_3$ dan $A_5$; $A_4$ dengan $A_8$; dan $A_8$ dengan $A_4$. Titik $A_1$, $A_2$, dan $A_7$ tidak memiliki tetangga. Hasilnya adalah dua cluster, $\{A_4,A_8\}$ dan $\{A_3,A_5,A_6\}$, serta tiga outlier, $A_1$, $A_2$, dan $A_7$.

Bila $\varepsilon$ dinaikkan menjadi $\sqrt{10}$, batas distance kuadrat menjadi 10. Akibatnya, $A_1$ bergabung dengan cluster $\{A_4,A_8\}$ melalui $A_8$, dan $A_2$ membentuk cluster baru bersama $A_7$. Tidak ada lagi outlier.

![Hasil DBSCAN delapan titik untuk dua nilai Eps](diagrams/dbscan-eps.svg)

[Buka demo DBSCAN](dbscan.js). Ubah $\varepsilon$ dan $MinPts$ untuk melihat jenis setiap titik dan cluster yang terbentuk.

## Hierarchical clustering

> [!info] Cakupan UAS
> *Materi ini tidak masuk ke dalam UAS IF3170 Inteligensia Artifisial 2026/2027.*

### Hirarki cluster

Hierarchical clustering mengelompokkan objek ke dalam hirarki atau pohon cluster. Hasilnya bukan satu partisi, melainkan rangkaian partisi bersarang. Dua strateginya berlawanan arah.

| Strategi | Arah | Titik awal | Titik akhir |
| --- | --- | --- | --- |
| Agglomerative (AGNES) | bottom-up, merge | setiap objek menjadi satu cluster | satu cluster berisi semua objek |
| Divisive (DIANA) | top-down, split | satu cluster berisi semua objek | setiap objek menjadi satu cluster |

### Algoritma agglomerative

Agglomerative clustering bekerja dengan proximity matrix, yaitu matriks distance antarcluster.

1. Mulai dengan $N$ cluster tunggal dan hitung proximity matrix.
2. Cari pasangan cluster dengan distance minimum, lalu gabungkan.
3. Perbarui proximity matrix dengan menghitung distance cluster baru ke cluster lainnya.
4. Ulangi langkah kedua dan ketiga sampai semua objek berada dalam satu cluster.

Biaya komputasi adalah kelemahan utama hierarchical clustering. Proximity matrix menyimpan distance semua pasangan, sehingga ukurannya tumbuh kuadratik terhadap jumlah data dan metode ini berat untuk dataset besar. Pada iterasi pertama, banyak pasangan unik adalah $n(n-1)/2$, sedangkan setelah penggabungan hanya distance ke cluster baru yang perlu diperbarui.

### Dendrogram

Urutan penggabungan digambarkan sebagai dendrogram. Daunnya adalah objek, dan setiap sambungan menyatakan satu penggabungan. Penggabungan di bagian bawah terjadi pada kemiripan tertinggi, sedangkan penggabungan di puncak terjadi pada kemiripan terendah. Karena itu, memotong dendrogram pada suatu ketinggian menghasilkan satu partisi tertentu.

![Dendrogram tujuh objek hasil agglomerative clustering](diagrams/dendrogram.svg)

> [!example] Contoh
> Dari slide.
> Tujuh objek A sampai G digabung dalam enam iterasi: B dengan C, lalu D dengan E, lalu F dengan G. Setelah itu A bergabung dengan (B,C), kemudian (D,E) dengan (F,G), dan terakhir kedua kelompok besar digabung. Hirarkinya ditulis $((A,(B,C)),((D,E),(F,G)))$.

Penulisan hirarki dengan tanda kurung seperti pada contoh tersebut juga dipakai dalam soal latihan.

### Linkage

Distance antara dua cluster yang berisi banyak objek harus didefinisikan. Definisi itu disebut linkage, dan pilihannya menentukan cluster mana yang digabung.

| Linkage | Distance antara cluster $C_1$ dan $C_2$ |
| --- | --- |
| Single | minimum distance antara anggota kedua cluster |
| Complete | maksimum distance antara anggota kedua cluster |
| Average | rata-rata distance semua pasangan objek, satu dari tiap cluster |
| Average group (centroid) | distance antara mean kedua cluster |

![Empat jenis linkage antara dua cluster](diagrams/linkage.svg)

Rumus single, complete, dan average linkage adalah sebagai berikut.

$$
\begin{aligned}
D_{single}(C_1,C_2)&=\min_{x\in C_1,\,y\in C_2} d(x,y)\\
D_{complete}(C_1,C_2)&=\max_{x\in C_1,\,y\in C_2} d(x,y)\\
D_{average}(C_1,C_2)&=\frac{1}{|C_1|\,|C_2|}\sum_{x\in C_1}\sum_{y\in C_2} d(x,y)
\end{aligned}
$$

Apa pun linkage yang dipakai, pasangan yang digabung selalu pasangan dengan nilai $D$ terkecil. Complete linkage mengambil maksimum hanya saat menghitung $D$, bukan saat memilih pasangan.

> [!warning] Miskonsepsi umum
> Complete linkage tidak menggabungkan dua cluster yang paling jauh. Ia mengukur setiap pasangan cluster dengan distance anggota terjauhnya, lalu menggabungkan pasangan yang nilai terjauhnya paling kecil.

[Buka demo agglomerative clustering](agglomerative.js). Bandingkan urutan penggabungan single, complete, dan average linkage pada titik yang sama.

### Perbandingan single dan complete linkage

Single linkage cukup membutuhkan satu pasangan anggota yang dekat untuk menggabungkan dua cluster. Akibatnya, deretan titik noise di antara dua kelompok dapat merangkai keduanya menjadi satu cluster memanjang. Gejala ini disebut chaining effect.

Complete linkage mensyaratkan semua anggota relatif dekat, sehingga menghasilkan cluster yang kompak. Dalam banyak aplikasi, complete linkage menghasilkan hirarki yang lebih berguna daripada single linkage. Namun, sifat rangkaian pada single linkage justru membantu pada cluster berbentuk cincin atau lengkungan.

### Divisive clustering

Divisive clustering dimulai dari satu cluster berisi seluruh data, lalu memecahnya berulang kali sampai semua cluster hanya berisi satu objek. Strategi ini jarang dipakai, karena sebuah cluster berisi $N$ objek dapat dibagi menjadi dua himpunan bagian dengan $2^{N-1}-1$ cara. Memeriksa semua cara tersebut sangat mahal.

## Evaluasi cluster

### Mengapa cluster perlu dievaluasi

Pada supervised classification, model dinilai dengan accuracy, precision, dan recall terhadap label yang benar. Pada clustering, penilaiannya lebih sulit karena cluster yang baik sering bergantung pada sudut pandang. Evaluasi tetap diperlukan untuk empat hal: menghindari pola yang ditemukan pada noise, membandingkan algoritma, membandingkan dua himpunan cluster, dan membandingkan dua cluster.

### Jenis ukuran validitas

Ukuran validitas cluster dibagi menurut informasi yang dipakai.

| Jenis | Informasi yang dipakai | Contoh |
| --- | --- | --- |
| External index | label kelas dari luar | entropy, purity, precision, recall, F-measure, Rand index |
| Internal index | hanya struktur data hasil clustering | silhouette coefficient, Dunn index, cophenetic correlation coefficient |
| Relative index | membandingkan dua clustering atau dua cluster | memakai index lain, misalnya SSE atau entropy |

Ukuran ini kadang disebut criterion. Bedanya, criterion adalah strategi umum, sedangkan index adalah angka yang mewujudkan strategi itu.

### Cohesion dan separation

Internal measure bertumpu pada dua sifat. Cohesion mengukur seberapa dekat objek di dalam satu cluster, sedangkan separation mengukur seberapa terpisah satu cluster dari cluster lain. Pada ukuran berbasis square error, cohesion diukur dengan within-cluster sum of squares:

$$
WSS=\sum_{i}\sum_{x\in C_i}(x-m_i)^2
$$

Separation diukur dengan between-cluster sum of squares:

$$
BSS=\sum_{i}|C_i|\,(m-m_i)^2
$$

Pada kedua rumus, $m_i$ adalah mean cluster $C_i$, $|C_i|$ adalah ukurannya, dan $m$ adalah mean seluruh data. Jumlah $WSS+BSS$ bernilai tetap untuk data yang sama, sehingga menurunkan $WSS$ sama dengan menaikkan $BSS$.

> [!example] Contoh
> Dari slide.
> Data $\{1,2,4,5\}$ memiliki $m=3$. Dengan satu cluster, $WSS=4+1+1+4=10$ dan $BSS=4(3-3)^2=0$. Dengan dua cluster $\{1,2\}$ dan $\{4,5\}$, $m_1=1{,}5$ dan $m_2=4{,}5$, sehingga $WSS=1$ dan $BSS=2(3-1{,}5)^2+2(4{,}5-3)^2=9$. Totalnya tetap 10.

> [!warning] Miskonsepsi umum
> WSS yang besar bukan tanda clustering yang baik. Cluster yang kompak memiliki WSS kecil dan BSS besar. WSS juga selalu dapat diturunkan dengan menambah $k$, sampai bernilai nol ketika setiap data menjadi cluster sendiri, sehingga WSS saja tidak dapat dipakai untuk memilih $k$.

Cohesion dan separation juga dapat dihitung pada proximity graph. Cohesion adalah jumlah bobot semua sisi di dalam cluster, sedangkan separation adalah jumlah bobot sisi antara simpul di dalam cluster dan simpul di luarnya.

### Silhouette coefficient

Silhouette coefficient menggabungkan cohesion dan separation untuk setiap titik. Untuk titik $i$, hitung $a$, yaitu rata-rata distance $i$ ke titik lain pada cluster yang sama. Kemudian hitung $b$, yaitu minimum dari rata-rata distance $i$ ke titik pada setiap cluster lain. Nilainya adalah

$$
s=\frac{b-a}{\max(a,b)}
$$

Nilai $s$ berada di antara $-1$ dan $+1$. Nilai mendekati $+1$ berarti titik dikelompokkan dengan baik, nilai sekitar nol berarti cluster tumpang tindih, dan nilai negatif berarti titik kemungkinan berada pada cluster yang salah. Rata-rata $s$ dapat dihitung untuk satu cluster atau seluruh clustering.

> [!example] Contoh
> Dibuat penulis.
> Pada cluster $\{1,2\}$ dan $\{4,5\}$, titik 1 memiliki $a=1$ dan $b=3{,}5$, sehingga $s=2{,}5/3{,}5\approx0{,}714$. Titik 2 memiliki $a=1$ dan $b=2{,}5$, sehingga $s=0{,}6$. Karena data simetris, rata-rata seluruh titik adalah sekitar $0{,}657$.

Silhouette plot menampilkan $s$ setiap titik yang dikelompokkan per cluster, beserta garis rata-rata. Clustering yang buruk ditandai oleh cluster yang seluruhnya berada di bawah garis rata-rata, ketebalan cluster yang sangat timpang, atau batang yang menjorok ke nilai negatif. Clustering yang baik memiliki ketebalan yang relatif seimbang dan setiap cluster melewati garis rata-rata.

### Purity

Purity adalah external measure yang menyatakan porsi kelas dominan pada sebuah cluster. Untuk cluster $w_i$ berisi $n_i$ anggota, dengan $n_{ij}$ anggota dari kelas $j$:

$$
Purity(w_i)=\frac{1}{n_i}\max_{j} n_{ij}
$$

Purity seluruh clustering adalah rata-rata purity cluster yang diberi bobot ukuran cluster:

$$
Purity=\sum_{i}\frac{n_i}{n}\,Purity(w_i)=\frac{1}{n}\sum_{i}\max_{j} n_{ij}
$$

> [!example] Contoh
> Dari slide.
> Tiga cluster memiliki komposisi tiga kelas $(5,1,0)$, $(1,4,1)$, dan $(2,0,3)$. Purity masing-masing adalah $5/6$, $4/6$, dan $3/5$. Dengan rumus berbobot, purity keseluruhan adalah $(5+4+3)/17\approx0{,}706$; angka keseluruhan ini turunan penulis.

> [!warning] Miskonsepsi umum
> Purity tinggi tidak selalu berarti clustering baik. Bila setiap data menjadi cluster sendiri, purity bernilai satu. Purity juga hanya dapat dihitung bila label kelas tersedia.

### Entropy

Entropy mengukur ketercampuran kelas di dalam cluster. Pertama, hitung peluang anggota cluster $j$ berasal dari kelas $i$, yaitu $p_{ij}=m_{ij}/m_j$, dengan $m_j$ ukuran cluster dan $m_{ij}$ jumlah anggota kelas $i$ di dalamnya. Entropy cluster dengan $L$ kelas adalah

$$
e_j=-\sum_{i=1}^{L}p_{ij}\log_2 p_{ij}
$$

Entropy total untuk $K$ cluster dan $m$ data adalah

$$
e=\sum_{j=1}^{K}\frac{m_j}{m}\,e_j
$$

Nilai entropy yang kecil menunjukkan cluster yang homogen. Sebaliknya, purity yang besar menunjukkan hal yang sama.

### Contoh hasil K-Means pada dokumen

Hasil K-Means pada kumpulan dokumen berita LA menunjukkan cara membaca kedua ukuran tersebut.

| Cluster | Entertainment | Financial | Foreign | Metro | National | Sports | Entropy | Purity |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 3 | 5 | 40 | 506 | 96 | 27 | 1,2270 | 0,7474 |
| 2 | 4 | 7 | 280 | 29 | 39 | 2 | 1,1472 | 0,7756 |
| 3 | 1 | 1 | 1 | 7 | 4 | 671 | 0,1813 | 0,9796 |
| 4 | 10 | 162 | 3 | 119 | 73 | 2 | 1,7487 | 0,4390 |
| 5 | 331 | 22 | 5 | 70 | 13 | 23 | 1,3976 | 0,7134 |
| 6 | 5 | 358 | 12 | 212 | 48 | 13 | 1,5523 | 0,5525 |
| Total | 354 | 555 | 341 | 943 | 273 | 738 | 1,1450 | 0,7203 |

Cluster 3 hampir seluruhnya berisi dokumen Sports, sehingga entropy-nya paling kecil dan purity-nya paling tinggi. Sebaliknya, cluster 4 mencampur Financial, Metro, dan National, sehingga entropy-nya paling besar.

[Buka demo evaluasi cluster](evaluasi-cluster.js). Hitung WSS, BSS, silhouette, entropy, dan purity.

Soal terkait tersedia pada Peta Soal, bagian Latihan Clustering.
