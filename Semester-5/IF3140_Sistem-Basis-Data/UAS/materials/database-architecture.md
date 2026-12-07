---
title: Database System Architecture
---

## Gambaran besar

Arsitektur sistem basis data sangat dipengaruhi oleh arsitektur sistem komputer tempat basis data dijalankan. Karena itu, slide mengelompokkan arsitektur menjadi lima bagian: centralized system, client-server system, parallel system, distributed system, dan network type. Setiap bagian menjawab pertanyaan yang berbeda. Centralized dan client-server system menjelaskan pembagian kerja antara mesin pengguna dan mesin server, parallel system menjelaskan cara mempercepat pemrosesan dengan banyak prosesor dan disk, sedangkan distributed system menjelaskan cara mengelola data yang tersebar di beberapa lokasi.

Materi ini penting untuk soal ujian yang meminta pemilihan arsitektur untuk suatu kasus. Pemilihan itu bergantung pada beberapa ukuran yang dibahas di sini: kebutuhan berbagi data antarlokasi, kebutuhan otonomi lokal, kebutuhan throughput atau response time, serta kebutuhan skalabilitas.

## Centralized system

Centralized system berjalan pada satu sistem komputer dan tidak berinteraksi dengan sistem komputer lain. Sistem komputer serbaguna (general-purpose computer system) terdiri atas satu sampai beberapa CPU dan sejumlah device controller yang terhubung melalui common bus, dan bus tersebut menyediakan akses ke shared memory.

Slide membedakan dua jenis penggunaan centralized system.

| Jenis | Ciri |
| --- | --- |
| Single-user system | Unit desktop, misalnya personal computer atau workstation, dipakai oleh satu pengguna, biasanya hanya memiliki satu CPU dan satu atau dua hard disk, dan sistem operasinya mungkin hanya mendukung satu pengguna. |
| Multi-user system | Memiliki lebih banyak disk, memori, dan CPU, serta sistem operasi multi-user. Sistem ini melayani banyak pengguna yang terhubung melalui terminal, sehingga sering disebut server system. |

## Client-server system

Pada client-server system, server system memenuhi request yang dihasilkan oleh $m$ client system. Gambar pada slide menunjukkan beberapa client yang terhubung ke satu server melalui jaringan. Pembagian ini memisahkan fungsi basis data menjadi dua bagian.

| Bagian | Isi |
| --- | --- |
| Back-end | Mengelola access structure, query evaluation dan optimization, concurrency control, serta recovery. |
| Front-end | Berisi tool seperti form, report writer, dan fasilitas graphical user interface. |

Antarmuka antara front-end dan back-end adalah SQL atau application program interface (API). Dengan pemisahan ini, aplikasi di sisi client cukup mengirim perintah SQL, sedangkan seluruh pekerjaan pengelolaan data tetap berada di server.

Slide juga menyebut keuntungan mengganti mainframe dengan jaringan workstation atau personal computer yang terhubung ke mesin server back-end:

- fungsionalitas yang lebih baik untuk biaya yang sama;
- fleksibilitas dalam menempatkan sumber daya dan memperluas fasilitas;
- antarmuka pengguna yang lebih baik;
- pemeliharaan yang lebih mudah.

## Server system architecture

Server system dapat dikelompokkan secara umum menjadi dua jenis. Transaction server banyak dipakai pada sistem basis data relasional, sedangkan data server dipakai pada sistem basis data berorientasi objek. Perbedaan utamanya terletak pada tempat pemrosesan: transaction server memproses transaksi di server, sedangkan data server mengirim data ke client agar diproses di client.

### Transaction server

Transaction server juga disebut query server system atau SQL server system. Client mengirim request ke server, transaksi dieksekusi di server, lalu hasilnya dikirim kembali ke client. Request ditulis dalam SQL dan dikomunikasikan ke server melalui mekanisme remote procedure call (RPC). Transactional RPC memungkinkan banyak pemanggilan RPC membentuk satu transaksi.

Open Database Connectivity (ODBC) adalah standar API dalam bahasa C dari Microsoft untuk terhubung ke server, mengirim request SQL, dan menerima hasilnya. JDBC adalah standar serupa untuk bahasa Java.

### Proses pada transaction server

Transaction server yang umum terdiri atas beberapa proses yang mengakses data di shared memory. Slide menyorot proses-proses tersebut satu per satu pada gambar yang sama.

| Proses | Tugas |
| --- | --- |
| User process | Proses aplikasi di sisi pengguna yang terhubung ke server, misalnya melalui ODBC atau JDBC, untuk mengirim request SQL dan menerima hasil. |
| Server process | Menerima query pengguna (transaksi), mengeksekusinya, dan mengirim hasilnya kembali. Proses ini dapat multithreaded sehingga satu proses dapat mengeksekusi beberapa query pengguna secara konkuren; biasanya terdapat beberapa server process multithreaded. |
| Database writer process | Menulis buffer block yang sudah dimodifikasi ke disk secara terus-menerus. |
| Log writer process | Server process cukup menambahkan log record ke log record buffer, lalu log writer process menulis log record tersebut ke stable storage. |
| Checkpoint process | Melakukan checkpoint secara periodik. |
| Process monitor process | Memantau proses lain dan mengambil tindakan recovery jika ada proses yang gagal, misalnya membatalkan transaksi yang sedang dieksekusi oleh server process yang gagal lalu me-restart proses tersebut. |
| Lock manager process | Tetap dipakai untuk deadlock detection. |

Shared memory berisi struktur data bersama, yaitu buffer pool, query plan cache, log buffer, dan lock table. Log writer process menulis isi log buffer ke log disk, sedangkan database writer process menulis blok dari buffer pool ke data disk. Untuk menghindari overhead komunikasi antarproses pada setiap lock request dan lock grant, setiap proses basis data langsung mengoperasikan lock table, alih-alih mengirim request ke lock manager process. Karena banyak proses mengakses shared memory secara bersamaan, akses tersebut harus dilindungi dengan mutual exclusion.

Gambar berikut merangkum hubungan proses-proses tersebut dengan shared memory dan disk.

![Struktur proses transaction server: user process, server process, shared memory, writer, checkpoint, process monitor, dan lock manager](diagrams/transaction-server-processes.svg)

> [!warning] Miskonsepsi umum
> Lock manager process tidak menangani setiap lock request pada desain ini. Setiap proses basis data memperbarui lock table secara langsung, sedangkan lock manager process hanya dipakai untuk deadlock detection.

### Data server

Data server dipakai pada LAN berkecepatan tinggi ketika client memiliki kemampuan pemrosesan yang sebanding dengan server dan pekerjaan yang dieksekusi bersifat compute-intensive. Data dikirim ke client, pemrosesan dilakukan di client, lalu hasilnya dikirim kembali ke server. Akibatnya, arsitektur ini memerlukan fungsionalitas back-end lengkap di client. Data server banyak dipakai pada sistem basis data berorientasi objek.

Data server memunculkan empat isu desain.

| Isu | Penjelasan |
| --- | --- |
| Page shipping versus item shipping | Unit pengiriman yang lebih kecil menghasilkan lebih banyak pesan. Karena itu, item terkait layak di-prefetch bersama item yang diminta, dan page shipping dapat dipandang sebagai salah satu bentuk prefetching. |
| Locking | Overhead meminta dan memperoleh lock dari server tinggi karena delay pesan. Server dapat memberi lock pada item yang diminta dan item yang di-prefetch; dengan page shipping, transaksi memperoleh lock atas seluruh page. Lock pada item yang di-prefetch dapat dipanggil kembali (called back) oleh server dan dikembalikan jika item itu belum dipakai. Lock pada page dapat di-deescalate menjadi lock pada item ketika terjadi konflik, lalu lock pada item yang tidak dipakai dikembalikan ke server. |
| Data caching | Data dapat di-cache di client bahkan di antara dua transaksi, tetapi client harus memeriksa bahwa data masih mutakhir sebelum dipakai (cache coherency). Pemeriksaan ini dapat dilakukan saat meminta lock atas data tersebut. |
| Lock caching | Client dapat menyimpan lock di antara dua transaksi, sehingga transaksi dapat memperoleh lock yang di-cache secara lokal tanpa menghubungi server. Server memanggil kembali lock dari client ketika menerima lock request yang konflik, dan client mengembalikan lock setelah tidak ada transaksi lokal yang memakainya. Mekanisme ini mirip deescalation, tetapi berlaku lintas transaksi. |

Perbandingan kedua jenis server dirangkum dalam tabel berikut agar mudah dipakai pada soal yang meminta satu aspek pembeda.

| Aspek | Transaction server | Data server |
| --- | --- | --- |
| Tempat pemrosesan | Transaksi dieksekusi di server, client hanya menerima hasil. | Data dikirim ke client, pemrosesan dilakukan di client. |
| Yang dikirim | Request SQL dan hasil query. | Page atau item data. |
| Kebutuhan client | Front-end saja. | Fungsionalitas back-end lengkap. |
| Pemakaian umum | Sistem basis data relasional. | Sistem basis data berorientasi objek, LAN cepat, pekerjaan compute-intensive. |

Gambar berikut memperlihatkan arah pengiriman pada kedua jenis server.

![Transaction server mengirim request SQL dan hasil, sedangkan data server mengirim page atau item data ke client](diagrams/server-types.svg)

## Parallel system

Parallel database system terdiri atas banyak prosesor dan banyak disk yang dihubungkan oleh interconnection network yang cepat. Coarse-grain parallel machine terdiri atas sedikit prosesor yang kuat, sedangkan massively parallel atau fine-grain parallel machine memakai ribuan prosesor yang lebih kecil.

Ada dua ukuran kinerja utama. Throughput adalah jumlah tugas yang dapat diselesaikan dalam selang waktu tertentu, sedangkan response time adalah waktu yang dibutuhkan untuk menyelesaikan satu tugas sejak tugas itu diajukan.

### Speedup

Speedup mengukur efek memperbesar sistem pada masalah yang ukurannya tetap. Masalah berukuran tetap yang berjalan pada sistem kecil diberikan kepada sistem yang $N$ kali lebih besar.

$$
\text{speedup} = \frac{\text{elapsed time sistem kecil}}{\text{elapsed time sistem besar}}
$$

Speedup disebut linear jika nilainya sama dengan $N$. Grafik pada slide memplot speed terhadap resources: garis lurus menunjukkan linear speedup, sedangkan kurva yang melandai di bawah garis itu menunjukkan sublinear speedup.

### Scaleup

Scaleup mengukur efek memperbesar masalah dan sistem secara bersamaan. Sistem yang $N$ kali lebih besar dipakai untuk mengerjakan pekerjaan yang $N$ kali lebih besar.

$$
\text{scaleup} = \frac{\text{elapsed time sistem kecil pada masalah kecil}}{\text{elapsed time sistem besar pada masalah besar}}
$$

Scaleup disebut linear jika nilainya sama dengan $1$. Grafik pada slide memplot rasio $T_S/T_L$ (elapsed time sistem kecil dibagi elapsed time sistem besar) terhadap problem size: garis datar menunjukkan linear scaleup, sedangkan kurva yang menurun ke kanan menunjukkan sublinear scaleup.

Gambar berikut merekonstruksi kedua grafik pada slide beserta rumusnya.

![Grafik linear dan sublinear speedup serta linear dan sublinear scaleup](diagrams/speedup-scaleup.svg)

> [!example] Contoh
> Dibuat penulis. Sebuah query membutuhkan 100 detik pada sistem 4 prosesor dan 30 detik pada sistem 16 prosesor dengan data yang sama. Sistemnya 4 kali lebih besar, sehingga linear speedup bernilai $4$, sedangkan speedup yang tercapai adalah $100/30 \approx 3{,}33$. Speedup ini sublinear. Jika data juga diperbesar 4 kali dan sistem 16 prosesor membutuhkan 125 detik, scaleup bernilai $100/125 = 0{,}8$, yaitu juga sublinear karena kurang dari $1$.

> [!warning] Miskonsepsi umum
> Speedup dan scaleup memiliki nilai ideal yang berbeda. Speedup ideal bernilai $N$ karena masalahnya tetap, sedangkan scaleup ideal bernilai $1$ karena masalah dan sistem sama-sama diperbesar $N$ kali sehingga waktu seharusnya tidak berubah.

### Batch scaleup dan transaction scaleup

Scaleup dibedakan menurut bentuk pekerjaannya.

| Jenis | Ciri |
| --- | --- |
| Batch scaleup | Satu pekerjaan besar, khas pada sebagian besar decision support query dan simulasi ilmiah. Komputer yang $N$ kali lebih besar dipakai untuk masalah yang $N$ kali lebih besar. |
| Transaction scaleup | Banyak query kecil yang diajukan oleh pengguna independen ke basis data bersama, khas pada transaction processing dan timesharing system. Pengguna yang $N$ kali lebih banyak mengajukan request (sehingga request juga $N$ kali lebih banyak) ke basis data yang $N$ kali lebih besar pada komputer yang $N$ kali lebih besar. Jenis ini sangat cocok untuk eksekusi paralel. |

### Faktor pembatas speedup dan scaleup

Speedup dan scaleup sering sublinear karena tiga faktor.

| Faktor | Penjelasan |
| --- | --- |
| Startup cost | Biaya memulai banyak proses dapat mendominasi waktu komputasi jika derajat paralelisme tinggi. |
| Interference | Proses yang mengakses sumber daya bersama, misalnya system bus, disk, atau lock, saling bersaing sehingga menghabiskan waktu untuk menunggu proses lain, bukan untuk melakukan pekerjaan yang berguna. |
| Skew | Menaikkan derajat paralelisme memperbesar variansi waktu layanan tugas yang berjalan paralel. Waktu eksekusi keseluruhan ditentukan oleh tugas paralel yang paling lambat. |

### Interconnection network architecture

Komponen parallel system dihubungkan dengan salah satu dari tiga arsitektur jaringan berikut.

| Arsitektur | Cara kerja | Konsekuensi |
| --- | --- | --- |
| Bus | Semua komponen mengirim dan menerima data melalui satu bus komunikasi. | Tidak dapat diskalakan dengan baik ketika paralelisme bertambah. |
| Mesh | Komponen disusun sebagai node pada grid, dan setiap komponen terhubung ke semua komponen yang bersebelahan. | Jumlah link komunikasi bertambah seiring jumlah komponen sehingga skalanya lebih baik, tetapi pengiriman pesan ke suatu node mungkin membutuhkan $2(\sqrt{n}-1)$ hop (atau $\sqrt{n}$ dengan wraparound connection di tepi grid). |
| Hypercube | Komponen diberi nomor biner, dan dua komponen terhubung jika representasi binernya berbeda tepat satu bit. | Setiap komponen dari $n$ komponen terhubung ke $\log(n)$ komponen lain dan dapat menjangkau komponen mana pun melalui paling banyak $\log(n)$ link, sehingga delay komunikasi berkurang. |

Gambar berikut membandingkan bentuk ketiga interconnection network.

![Interconnection network bus, mesh 3 kali 3, dan hypercube tiga dimensi](diagrams/interconnection-networks.svg)

### Parallel database architecture

Parallel database architecture dibedakan berdasarkan sumber daya yang dipakai bersama oleh prosesor. Gambar berikut merangkum empat arsitektur pada slide.

![Empat parallel database architecture: shared memory, shared disk, shared nothing, dan hierarchical](diagrams/parallel-architectures.svg)

| Arsitektur | Yang dipakai bersama | Kelebihan | Kekurangan |
| --- | --- | --- | --- |
| Shared memory | Prosesor dan disk mengakses common memory melalui bus atau interconnection network. | Komunikasi antarprosesor sangat efisien karena data di shared memory dapat diakses prosesor mana pun tanpa dipindahkan oleh software. | Tidak dapat diskalakan melewati 32 atau 64 prosesor karena bus atau interconnection network menjadi bottleneck; banyak dipakai untuk derajat paralelisme rendah (4 sampai 8). |
| Shared disk | Semua prosesor dapat mengakses semua disk secara langsung melalui interconnection network, tetapi setiap prosesor memiliki memori sendiri. | Memory bus bukan bottleneck; ada fault tolerance karena jika satu prosesor gagal, prosesor lain dapat mengambil alih tugasnya sebab basis data berada di disk yang dapat diakses semua prosesor; dapat diskalakan ke jumlah prosesor yang sedikit lebih besar. | Bottleneck berpindah ke interkoneksi menuju disk subsystem; komunikasi antarprosesor lebih lambat. |
| Shared nothing | Tidak ada; setiap node terdiri atas prosesor, memori, dan satu atau lebih disk, dan node berkomunikasi melalui interconnection network. | Akses ke disk dan memori lokal tidak melewati interconnection network sehingga interference akibat berbagi sumber daya minimal; dapat diskalakan sampai ribuan prosesor tanpa interference. | Biaya komunikasi dan akses disk non-lokal tinggi, karena pengiriman data melibatkan interaksi software di kedua ujung. |
| Hierarchical | Gabungan ketiga arsitektur di atas. | Menggabungkan karakteristik shared memory, shared disk, dan shared nothing. | Pemrograman lebih kompleks; kompleksitas ini dikurangi dengan distributed virtual-memory architecture. |

Pada shared nothing, setiap node berfungsi sebagai server untuk data pada disk yang dimilikinya. Contoh sistemnya adalah Teradata, Tandem, dan Oracle nCUBE. Contoh awal shared disk yang dipakai secara komersial adalah IBM Sysplex dan DEC cluster (sekarang bagian Compaq) yang menjalankan Rdb (sekarang Oracle Rdb).

Pada hierarchical architecture, tingkat atasnya adalah shared nothing: node dihubungkan oleh interconnection network dan tidak berbagi disk atau memori satu sama lain. Setiap node dapat berupa shared-memory system dengan beberapa prosesor. Alternatifnya, setiap node dapat berupa shared-disk system, dan setiap sistem yang berbagi sekumpulan disk dapat berupa shared-memory system. Distributed virtual-memory architecture yang dipakai untuk menyederhanakan pemrogramannya juga disebut non-uniform memory architecture (NUMA).

## Distributed system

Pada distributed system, data tersebar di beberapa mesin yang disebut site atau node. Gambar pada slide menunjukkan site A, B, dan C yang terhubung ke awan jaringan, dengan komunikasi antarsite melalui jaringan. Jaringan menghubungkan mesin-mesin tersebut, dan data dipakai bersama oleh pengguna di banyak mesin. Berbeda dengan parallel system yang biasanya berada dalam satu lokasi dengan interkoneksi cepat, distributed system tersebar secara geografis dan setiap site dapat dikelola secara terpisah.

### Homogeneous dan heterogeneous distributed database

| Jenis | Ciri | Tujuan |
| --- | --- | --- |
| Homogeneous distributed database | Software dan schema yang sama di semua site; data dapat dipartisi di antara site. | Memberikan tampilan satu basis data dan menyembunyikan detail distribusi. |
| Heterogeneous distributed database | Software dan schema berbeda di setiap site. | Mengintegrasikan basis data yang sudah ada untuk menyediakan fungsionalitas yang berguna. |

### Local transaction dan global transaction

Distributed database membedakan dua jenis transaksi. Local transaction hanya mengakses data di site tempat transaksi dimulai. Global transaction mengakses data di site yang berbeda dari site tempat transaksi dimulai, atau mengakses data di beberapa site sekaligus.

### Trade-off distributed system

Distributed system memberikan tiga keuntungan utama:

- sharing data, yaitu pengguna di satu site dapat mengakses data yang berada di site lain;
- autonomy, yaitu setiap site tetap memegang sebagian kendali atas data yang disimpan secara lokal;
- higher system availability through redundancy, yaitu data dapat direplikasi di site jauh sehingga sistem tetap berfungsi walaupun satu site gagal.

Keuntungan tersebut dibayar dengan empat kerugian:

- kompleksitas tambahan untuk menjamin koordinasi yang benar antar-site;
- biaya pengembangan software;
- potensi bug yang lebih besar;
- overhead pemrosesan yang meningkat.

### Isu implementasi distributed database

Atomicity tetap dibutuhkan bahkan untuk transaksi yang memperbarui data di beberapa site. Two-phase commit protocol (2PC) dipakai untuk menjamin atomicity tersebut. Ide dasarnya adalah setiap site mengeksekusi transaksi sampai tepat sebelum commit, lalu menyerahkan keputusan akhir kepada coordinator. Setiap site harus mengikuti keputusan coordinator, bahkan jika terjadi kegagalan ketika site sedang menunggu keputusan tersebut.

Gambar berikut memperlihatkan site pada distributed system dan dua fase two-phase commit.

![Site distributed database dengan local dan global transaction serta dua fase two-phase commit](diagrams/distributed-2pc.svg)

2PC tidak selalu tepat, sehingga model transaksi lain berbasis persistent messaging dan workflow juga dipakai. Selain itu, distributed system memerlukan distributed concurrency control dan deadlock detection, dan item data dapat direplikasi untuk meningkatkan ketersediaan data. Detail isu ini dibahas pada bab 19 buku acuan.

> [!example] Contoh
> Diadaptasi dari soal UAS 2020/2021 dan 2021/2022. Bank dengan banyak cabang, tempat setiap cabang hanya melihat nasabah wilayahnya tetapi kantor pusat melihat semua nasabah, cocok dengan distributed database. Data nasabah dipartisi per cabang sehingga sebagian besar transaksi menjadi local transaction dan cabang memiliki autonomy, sedangkan kantor pusat menjalankan global transaction. Sebaliknya, pemodelan prediksi gempa dengan komputasi ilmiah yang sangat besar lebih cocok dengan parallel system, misalnya shared nothing, karena kebutuhannya adalah throughput dan response time pada satu pekerjaan besar (batch scaleup).

## Network type

Distributed system dihubungkan oleh salah satu dari dua jenis jaringan.

| Jenis | Ciri |
| --- | --- |
| Local-area network (LAN) | Terdiri atas prosesor yang tersebar di area geografis kecil, misalnya satu gedung atau beberapa gedung yang bersebelahan. |
| Wide-area network (WAN) | Terdiri atas prosesor yang tersebar di area geografis yang luas. |

Gambar pada slide menunjukkan beberapa LAN yang dihubungkan melalui gateway ke WAN. Jenis jaringan memengaruhi pilihan arsitektur. Data server, misalnya, hanya layak pada LAN berkecepatan tinggi, sedangkan distributed database yang melayani cabang di banyak kota biasanya berjalan di atas WAN.

Soal terkait: Latihan Database System Architecture pada Peta Soal.
