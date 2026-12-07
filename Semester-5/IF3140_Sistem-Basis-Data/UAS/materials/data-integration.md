---
title: Data Integration and Interoperability
---

## Gambaran besar

Data Integration and Interoperability (DII) menggambarkan proses yang berkaitan dengan perpindahan dan konsolidasi data di dalam dan di antara data store, aplikasi, dan organisasi. Materi ini bersumber dari DAMA-DMBOK edisi ke-2 bab 8. Urutannya mengikuti outline slide: pengantar, ETL beserta tantangan desainnya, ELT, mapping, latency, interaction model, konsep arsitektur DII, data exchange standard, dan tool.

Benang merah materi ini sederhana. Data hampir selalu harus berpindah dari sistem sumber ke sistem target, dan setiap keputusan desain perpindahan itu menentukan tiga hal: urutan pemrosesan (ETL atau ELT), seberapa cepat data tersedia di target (latency), dan bagaimana sistem saling terhubung (interaction model dan arsitektur).

## Pengantar

DII memungkinkan fungsi dasar data management yang diandalkan oleh sebagian besar organisasi, misalnya:

- data migration dan conversion;
- data sharing antaraplikasi dan antarorganisasi;
- distribusi data ke berbagai data store dan data center.

### DII pada data warehouse

DII sangat penting pada bidang data warehousing dan business intelligence. Keduanya berfokus pada transformasi dan integrasi data dari sistem sumber ke data hub yang terkonsolidasi. Gambar pada slide menunjukkan alur tersebut. Operational system (Marketing, Sales, ERP, SCM) dan external data dialirkan melalui ETL ke integration layer (ODS), lalu melalui ETL lagi ke data warehouse (data vault), dan akhirnya ke data mart serta strategic mart untuk pelaporan, eksplorasi, dan data mining. Setiap panah perpindahan antarlapisan adalah proses ETL.

Gambar berikut merekonstruksi alur tersebut.

![Alur DII dari operational system dan external data melalui ODS dan data warehouse ke data mart](diagrams/dw-pipeline.svg)

### DII pada distributed system

DII juga muncul pada distributed system, tempat data tersebar di beberapa mesin (site atau node), mesin dihubungkan oleh jaringan, dan data dipakai bersama oleh pengguna di banyak mesin. Ada dua cara menyebarkan data.

| Cara | Penjelasan |
| --- | --- |
| Replication | Menyimpan salinan data yang sama di beberapa node, mungkin di lokasi yang berbeda. |
| Partitioning | Memecah basis data besar menjadi subset kecil yang disebut partition, sehingga partition yang berbeda dapat ditempatkan di node yang berbeda; cara ini juga dikenal sebagai sharding. |

Ada tiga alasan melakukan replikasi:

- menjaga data dekat secara geografis dengan pengguna sehingga latency berkurang;
- memungkinkan sistem tetap bekerja walaupun sebagian komponennya gagal sehingga availability meningkat;
- memperbanyak mesin yang dapat melayani read query sehingga read throughput meningkat.

Jika data yang direplikasi tidak pernah berubah, replikasi mudah dilakukan: data cukup disalin sekali ke setiap node. Seluruh kesulitan replikasi terletak pada penanganan perubahan, yaitu bagaimana perubahan pada satu node disinkronkan ke node lain. Pertanyaan inilah yang dijawab oleh konsep latency dan interaction model di bagian selanjutnya.

## Extract, Transform, Load

ETL (Extract, Transform, Load) adalah langkah dasar dalam memindahkan data di dalam dan antaraplikasi serta organisasi. ETL dapat dijalankan secara periodik (batch) atau real-time (event-driven). Gambar pada slide menunjukkan aliran tiga tahap: data diambil dari beberapa jenis sumber (basis data, dokumen, dan web), diubah, lalu dimuat ke basis data target. Gambar proses yang lebih rinci memperlihatkan peran setiap data store: extract process membaca source datastore dan menulis ke staging datastore, transform process membaca dan menulis staging datastore dengan bantuan lookup dan mapping, lalu load process membaca staging datastore dan menulis ke target datastore.

### Extract

Extract memilih data yang dibutuhkan dan mengambilnya dari sumber. Data hasil ekstraksi lalu di-stage, yaitu disimpan sementara di data store fisik pada disk atau di memori. Jika proses ini berjalan pada sistem operasional, prosesnya dirancang agar memakai sumber daya sesedikit mungkin supaya tidak mengganggu proses operasional; batch processing di luar jam sibuk adalah salah satu pilihannya.

Tantangan extract adalah menggabungkan data dari sistem sumber yang berbeda. Setiap sistem dapat memakai organisasi dan format data yang berbeda; format sumber yang umum antara lain basis data relasional, flat-file database, basis data NoSQL, XML, dan JSON.

### Transform

Transform membuat data yang dipilih kompatibel dengan struktur data store target. Fungsi penting transform adalah data cleansing, yang bertujuan agar hanya data yang "layak" diteruskan ke target. Tantangannya muncul ketika sistem yang berbeda harus saling berinteraksi dan berkomunikasi, misalnya karena character set yang tersedia di satu sistem tidak tersedia di sistem lain.

| Jenis transformasi | Penjelasan |
| --- | --- |
| Format change | Konversi format teknis data, misalnya dari EBCDIC ke ASCII. |
| Structure change | Perubahan struktur data, misalnya dari record denormalized menjadi normalized. |
| Semantic conversion | Konversi nilai data agar representasi semantiknya konsisten. |
| De-duping | Jika aturan mensyaratkan key atau record yang unik, disediakan cara memindai target serta mendeteksi dan menghapus baris duplikat. |
| Re-ordering | Mengubah urutan elemen data atau record agar sesuai dengan pola yang ditetapkan. |

> [!example] Contoh
> Dibuat penulis. Sistem penjualan menyimpan jenis kelamin sebagai `L`/`P`, sedangkan sistem kepegawaian menyimpannya sebagai `M`/`F`. Semantic conversion menyeragamkan keduanya menjadi satu kode di target. Jika pelanggan yang sama muncul di dua sistem, de-duping memastikan pelanggan itu hanya menjadi satu baris di target.

### Load

Load menyimpan atau menyajikan hasil transformasi secara fisik di sistem target. Bergantung pada transformasi yang dilakukan, tujuan sistem target, dan pemakaian yang direncanakan, data mungkin masih perlu diproses lebih lanjut agar terintegrasi dengan data lain, atau sudah berada dalam bentuk akhir yang siap disajikan kepada konsumen.

> [!example] Contoh
> Dibuat penulis. ETL sederhana dalam SQL dari tabel operasional `penjualan_cabang` ke tabel warehouse `fakta_penjualan`:
>
> ```sql
> -- Extract: ambil data kemarin ke staging
> INSERT INTO stg_penjualan
> SELECT id_transaksi, kode_cabang, tgl, total
> FROM penjualan_cabang
> WHERE tgl = CURRENT_DATE - 1;
>
> -- Transform: bersihkan dan seragamkan di staging
> DELETE FROM stg_penjualan WHERE total IS NULL OR total < 0;
> UPDATE stg_penjualan SET kode_cabang = UPPER(TRIM(kode_cabang));
>
> -- Load: muat ke tabel target
> INSERT INTO fakta_penjualan (id_transaksi, id_cabang, id_tanggal, total)
> SELECT s.id_transaksi, c.id_cabang, d.id_tanggal, s.total
> FROM stg_penjualan s
> JOIN dim_cabang c ON c.kode_cabang = s.kode_cabang
> JOIN dim_tanggal d ON d.tanggal = s.tgl;
> ```

## Tantangan desain ETL

Merancang ETL tidak hanya soal menulis tiga langkah di atas. Slide membahas enam tantangan yang harus dipertimbangkan sejak awal.

### Variasi data

Rentang nilai atau kualitas data di sistem operasional dapat melebihi perkiraan perancang. Data warehouse biasanya dibangun dari beragam sumber dengan format dan tujuan yang berbeda. Karena itu, analisis desain harus menetapkan skalabilitas sistem ETL selama masa pemakaiannya, termasuk volume data yang harus diproses sesuai service level agreement. Data profiling terhadap sumber pada tahap analisis dapat mengidentifikasi kondisi data yang harus ditangani oleh spesifikasi aturan transformasi.

### Keunikan key

Unique key berperan penting di semua basis data relasional karena key mengikat seluruh data. Karena biasanya lebih dari satu sumber data dimuat ke warehouse, key menjadi perhatian penting.

> [!example] Contoh
> Dari slide 14 halaman 13. Pelanggan dapat direpresentasikan di beberapa sumber data: dengan Social Security number sebagai primary key di satu sumber, nomor telepon di sumber lain, dan surrogate key di sumber ketiga. Basis data target mungkin mengharuskan semua informasi pelanggan tersebut dikonsolidasikan menjadi satu dimensi.

### Kinerja

Dalam praktik, bagian paling lambat dari proses ETL biasanya adalah tahap load ke basis data, karena basis data harus menangani concurrency, pemeliharaan integritas, dan index. Cara umum meningkatkan kinerja adalah:

- menonaktifkan integrity checking pada tabel target selama load;
- menonaktifkan trigger pada tabel target selama load;
- menghapus index sebelum load lalu membuatnya kembali setelah load;
- membangkitkan ID di lapisan ETL, bukan di basis data;
- menentukan proses insert, update, dan delete mana yang dikerjakan di lapisan ETL dan mana yang dikerjakan melalui API;
- menjaga ukuran partition tetap mirip;
- memakai bulk load bila memungkinkan, dan parallel bulk load bila bisa.

Tantangan kinerja lainnya adalah operasi tertentu di dalam atau di luar basis data yang melibatkan trade-off, banyaknya ketergantungan antar-job ETL (misalnya job B tidak dapat dimulai sebelum job A selesai), serta data yang tersebar di beberapa basis data dan diproses secara berurutan di basis data tersebut.

### Komputasi paralel

Pemrosesan paralel menyediakan beberapa cara meningkatkan kinerja ETL ketika volume data besar. Ada tiga jenis paralelisme.

| Jenis | Penjelasan | Contoh dari slide |
| --- | --- | --- |
| Data | Memecah satu file sekuensial menjadi file data yang lebih kecil agar dapat diakses secara paralel. | Satu file besar dibagi menjadi beberapa file. |
| Pipeline | Menjalankan beberapa komponen secara bersamaan pada aliran data yang sama. | Mencari nilai pada record 1 bersamaan dengan menjumlahkan dua field pada record 2. |
| Component | Menjalankan beberapa proses secara bersamaan pada aliran data yang berbeda dalam job yang sama. | Mengurutkan satu file input sambil menghapus duplikat pada file lain. |

Gambar berikut memperlihatkan ketiga jenis paralelisme tersebut.

![Data, pipeline, dan component parallelism pada ETL](diagrams/etl-parallelism.svg)

### Failure recovery

Proses ETL besar biasanya dipecah menjadi bagian kecil yang berjalan berurutan atau paralel. Setiap baris data ditandai dengan `row_id` dan setiap bagian proses ditandai dengan `run_id`, sehingga jika terjadi kegagalan, kedua ID ini membantu rollback dan menjalankan ulang bagian yang gagal. Praktik baik lainnya adalah memakai checkpoint ketika fase tertentu selesai; pada checkpoint, semua data ditulis ke disk, file sementara dibersihkan, dan state dicatat di log.

## Extract, Load, Transform

Jika sistem target memiliki kemampuan transformasi yang lebih besar daripada sistem sumber atau sistem perantara, urutan proses dapat ditukar menjadi ELT (Extract, Load, Transform). Pada ELT, transformasi terjadi setelah data dimuat ke sistem target. Pendekatan ini memungkinkan data sumber disimpan di sistem target sebagai raw data, yang dapat berguna untuk proses lain. Gambar ELT pada slide memakai kotak yang sama dengan gambar ETL, tetapi urutannya berubah: extract process langsung diikuti load process ke target datastore, lalu transform process bekerja pada target datastore dengan bantuan lookup dan mapping, tanpa staging datastore.

| Aspek | ETL | ELT |
| --- | --- | --- |
| Urutan | Transformasi sebelum load. | Transformasi setelah load. |
| Tempat transformasi | Di area staging atau aplikasi perantara. | Di sistem target. |
| Data mentah di target | Tidak tersimpan; target hanya menerima data hasil transformasi. | Tersimpan sebagai raw data dan dapat dipakai ulang oleh proses lain. |
| Cocok jika | Target tidak memiliki kemampuan transformasi yang besar. | Target lebih kuat daripada sumber dan perantara, misalnya data warehouse modern. |

Gambar berikut membandingkan urutan proses dan peran data store pada ETL dan ELT.

![Urutan proses ETL dengan staging datastore dan ELT dengan transformasi di target datastore](diagrams/etl-elt.svg)

> [!warning] Miskonsepsi umum
> ELT bukan berarti transformasi dihilangkan. Transformasi tetap dilakukan, tetapi dipindahkan ke sistem target setelah data mentah dimuat.

## Mapping

Mapping adalah proses menyusun lookup matrix dari struktur sumber ke struktur target sekaligus hasil proses tersebut. Mapping mendefinisikan sumber yang diekstrak, aturan identifikasi data yang diekstrak, target yang dimuat, aturan identifikasi baris target yang diperbarui (jika ada), serta aturan transformasi atau perhitungan yang diterapkan. Slide menampilkan contoh template data mapping untuk satu paket ETL. Template itu berisi nama paket ETL (`Load_Dim_Product.dtsx`), tabel target (`Dim.Product`), tabel sumber (`Production.Product` dan `Production.ProductSubcategory`), frekuensi load (harian), jenis target (SCD Type 1), deskripsi mapping berupa cara join tabel sumber, serta penanganan error: jika terjadi error, semua record yang telah di-insert atau di-update harus di-rollback sehingga sistem kembali ke keadaan benar sebelumnya.

## Latency

Latency adalah selisih waktu antara saat data dibuat di sistem sumber dan saat data tersedia untuk dipakai di sistem target. Pendekatan pemrosesan data yang berbeda menghasilkan derajat latency yang berbeda. Konsep yang berkaitan dengan latency adalah jenis pemrosesan (batch, near-real-time atau event-driven, streaming, dan real-time), sinkron versus asinkron, serta change data capture.

![Spektrum latency dari batch processing sampai real-time synchronous processing](diagrams/latency-spectrum.svg)

Gambar di atas mengikuti urutan pada slide: batch processing memiliki latency tertinggi, disusul near-real-time (event-driven) processing dan stream processing yang bersifat asinkron, lalu real-time processing yang bersifat sinkron dengan latency terendah.

### Integrasi sinkron dan asinkron

Pada integrasi sinkron, proses yang sedang berjalan menunggu konfirmasi dari aplikasi atau proses lain sebelum mengeksekusi aktivitas atau transaksi berikutnya. Akibatnya, solusi ini memproses lebih sedikit transaksi karena waktunya terpakai untuk menunggu konfirmasi sinkronisasi data.

Pada integrasi asinkron, sistem penyedia data tidak menunggu sistem penerima mengonfirmasi pembaruan sebelum melanjutkan pemrosesan. Integrasi asinkron tidak menghalangi aplikasi sumber melanjutkan pemrosesannya, dan aplikasi sumber tidak menjadi tidak tersedia ketika salah satu aplikasi target tidak tersedia.

### Batch processing

Sebagian besar data berpindah antaraplikasi dan antarorganisasi dalam bentuk kelompok atau file, baik atas permintaan konsumen data maupun secara otomatis menurut jadwal periodik; cara ini disebut batch. Data yang berpindah dalam mode batch mewakili seluruh data pada suatu titik waktu, disebut snapshot, atau hanya data yang berubah sejak pengiriman terakhir, disebut delta. Biasanya ada jeda yang cukup besar antara perubahan di sumber dan pembaruan di target, sehingga latency-nya tinggi. Meskipun demikian, batch processing sangat berguna untuk memproses volume data yang sangat besar dalam jendela waktu yang singkat.

### Near-real-time (event-driven) processing

Pada near-real-time processing, data diproses dalam kelompok yang lebih kecil yang tersebar sepanjang hari menurut jadwal tertentu, atau diproses ketika suatu event terjadi, misalnya pembaruan data. Karena pembaruan pada konfigurasi asinkron tidak terjadi seketika, integrasinya disebut near-real-time. Latency-nya lebih rendah daripada batch dan beban sistemnya sering lebih rendah karena pekerjaan tersebar sepanjang waktu, tetapi biasanya lebih lambat daripada solusi real-time. Informasi state dan ketergantungan proses harus dipantau oleh proses load di aplikasi target, karena data yang datang ke target mungkin tidak tiba dalam urutan yang dibutuhkan untuk membangun data target yang benar.

### Stream processing (low latency)

Stream processing menyediakan solusi integrasi dengan latency rendah yang dirancang untuk meminimalkan waktu respons terhadap event. Solusinya dapat memakai perangkat keras seperti solid-state disk atau perangkat lunak seperti in-memory database, sehingga membutuhkan investasi besar pada perangkat keras dan perangkat lunak. Investasi ini layak jika organisasi membutuhkan perpindahan data yang sangat cepat melintasi jarak jauh. Data stream menangkap event seperti pembelian barang atau surat berharga, komentar media sosial, dan pembacaan sensor yang memantau lokasi, suhu, pemakaian, atau nilai lain. Solusi latency rendah biasanya asinkron dan sering memakai massive multi-processing atau pemrosesan simultan.

### Real-time synchronous processing

Ketika data pada satu data set harus tetap sinkron sempurna dengan data pada data set lain, solusi real-time sinkron harus dipakai. Solusi ini membutuhkan manajemen state yang lebih sedikit daripada solusi asinkron, karena urutan pemrosesan transaksi dikelola dengan jelas oleh aplikasi yang memperbarui. Kekurangannya, solusi ini dapat menyebabkan blocking dan menunda transaksi lain.

| Jenis | Latency | Sifat | Cocok untuk |
| --- | --- | --- | --- |
| Batch | Tertinggi | Asinkron | Volume sangat besar dalam jendela waktu singkat, misalnya rekap harian. |
| Near-real-time | Lebih rendah daripada batch | Asinkron | Pembaruan yang tersebar sepanjang hari atau dipicu event. |
| Stream | Rendah | Asinkron | Event yang harus segera direspons, misalnya data sensor atau transaksi keuangan. |
| Real-time synchronous | Terendah | Sinkron | Dua data set yang harus selalu sinkron sempurna. |

> [!example] Contoh
> Dibuat penulis. Laporan penjualan bulanan ke kantor pusat cukup memakai batch. Pembaruan stok ke toko online setiap ada transaksi kasir cocok dengan near-real-time (event-driven). Deteksi penipuan kartu kredit saat transaksi berlangsung membutuhkan stream processing, sedangkan pemindahan saldo antara dua rekening yang harus selalu konsisten membutuhkan real-time synchronous processing.

### Change data capture

Change Data Capture (CDC) adalah metode mengurangi bandwidth dengan menyaring data sehingga hanya data yang berubah dalam rentang waktu tertentu yang disertakan. CDC memantau data set untuk mendeteksi perubahan (insert, update, delete), lalu meneruskan perubahan tersebut, yaitu delta, ke data set, aplikasi, dan organisasi yang memakai data itu.

Ada tiga teknik CDC berbasis data:

1. Sistem sumber mengisi elemen data tertentu, seperti timestamp dalam suatu rentang atau kode atau flag, yang berfungsi sebagai penanda perubahan; proses extract memakai aturan untuk mengidentifikasi baris yang diekstrak.
2. Proses sistem sumber menambahkan objek dan identifier ke sebuah daftar sederhana ketika mengubah data, dan daftar itu dipakai untuk mengendalikan pemilihan data yang diekstrak.
3. Proses sistem sumber menyalin data yang berubah ke objek terpisah sebagai bagian dari transaksi, lalu objek itu dipakai untuk proses extract; objek ini tidak harus berada di dalam DBMS.

## Interaction model

Interaction model menggambarkan cara menghubungkan sistem untuk memindahkan data. Slide membahas tiga model.

![Tiga interaction model: point-to-point, hub-and-spoke, dan publish-and-subscribe](diagrams/interaction-models.svg)

### Point-to-point

Pada model point-to-point, sistem saling mengirim data secara langsung. Model ini masuk akal untuk sekumpulan kecil sistem, tetapi cepat menjadi tidak efisien dan meningkatkan risiko organisasi ketika banyak sistem membutuhkan data yang sama dari sumber yang sama. Ada tiga masalah:

- dampak pada pemrosesan: jika sistem sumber bersifat operasional, beban penyediaan data dapat mengganggu pemrosesannya;
- pengelolaan antarmuka: jumlah antarmuka yang dibutuhkan mendekati kuadrat jumlah sistem ($s^2$), sehingga beban mengelola dan mendukung antarmuka dapat melebihi beban mendukung sistemnya sendiri;
- potensi inkonsistensi: masalah desain muncul ketika beberapa sistem membutuhkan versi atau format data yang berbeda, dan pemakaian banyak antarmuka untuk memperoleh data menyebabkan inkonsistensi pada data yang dikirim ke sistem hilir.

### Hub-and-spoke

Model hub-and-spoke mengonsolidasikan data bersama, secara fisik atau virtual, di sebuah data hub pusat yang dapat dipakai banyak aplikasi. Hub menyediakan tampilan data yang konsisten dengan dampak kinerja yang terbatas pada sistem sumber. Data hub juga meminimalkan jumlah sistem dan proses extract yang harus mengakses sumber data, sehingga dampak pada sumber daya sistem sumber berkurang. Kekurangannya, pada sebagian kasus latency model ini tidak dapat diterima atau kinerjanya tidak mencukupi, dan hub itu sendiri menimbulkan overhead.

### Publish-and-subscribe

Model publish-and-subscribe melibatkan sistem yang mendorong data keluar (publish) dan sistem lain yang menarik data masuk (subscribe). Sistem penyedia data didaftarkan pada katalog layanan data, dan sistem yang ingin memakai data berlangganan layanan tersebut. Ketika data dipublikasikan, data otomatis dikirim ke para subscriber. Gambar pada slide menunjukkan publisher yang mengirim pesan ke sebuah topic, lalu topic meneruskan pesan itu ke tiga subscriber.

> [!example] Contoh
> Dibuat penulis. Dengan 6 sistem yang masing-masing butuh data dari semua sistem lain, point-to-point memerlukan hingga $6 \times 5 = 30$ antarmuka satu arah, mendekati $s^2 = 36$. Dengan hub-and-spoke, setiap sistem cukup memiliki satu koneksi ke hub, sehingga hanya ada 6 koneksi.

## Konsep arsitektur DII

Slide membahas sembilan konsep arsitektur yang mendasari solusi DII.

### Application coupling

Coupling menggambarkan seberapa erat dua sistem saling terikat. Dua sistem yang tightly coupled biasanya memiliki antarmuka sinkron, yaitu satu sistem menunggu respons dari sistem lain. Tight coupling lebih berisiko: jika satu sistem tidak tersedia, keduanya praktis tidak tersedia, dan business continuity plan keduanya harus sama. Pada loose coupling, data dikirim antarsistem tanpa menunggu respons, sehingga satu sistem dapat tidak tersedia tanpa membuat sistem lain ikut tidak tersedia. Contohnya adalah service-oriented architecture yang memakai enterprise service bus. Gambar pada slide membandingkan keduanya: pada tight coupling, Process A dan Process B terhubung langsung; pada loose coupling, keduanya terhubung melalui API ke sebuah service di tengah.

### Orchestration dan process control

Orchestration adalah istilah untuk cara beberapa proses diatur dan dieksekusi dalam suatu sistem. Semua sistem yang menangani pesan atau paket data harus dapat mengatur urutan eksekusi proses tersebut agar konsistensi dan kontinuitas terjaga.

Process control adalah komponen yang memastikan pengiriman, penerimaan, ekstraksi, dan pemuatan data akurat dan lengkap. Komponennya meliputi:

- database activity log;
- batch job log;
- alert;
- exception log;
- job dependence chart dengan pilihan remediasi dan respons standar;
- informasi job clock, misalnya waktu job yang saling bergantung, perkiraan lama job, dan jendela waktu komputasi.

### Enterprise Application Integration

Pada model Enterprise Application Integration (EAI), modul perangkat lunak berinteraksi satu sama lain hanya melalui pemanggilan antarmuka yang terdefinisi dengan baik, yaitu application programming interface (API). Data store hanya diperbarui oleh modul perangkat lunaknya sendiri, dan perangkat lunak lain tidak dapat menjangkau langsung data dalam suatu aplikasi; akses hanya melalui API yang telah didefinisikan. Gambar pada slide menempatkan EAI di tengah, dikelilingi aplikasi seperti HRM, business analytics, product planning, supply chain management, inventory management, sales force automation, dan financial account management.

### Enterprise Service Bus

Enterprise Service Bus (ESB) adalah sistem yang bertindak sebagai perantara antarsistem dan meneruskan pesan di antara sistem-sistem tersebut. Aplikasi dapat mengirim dan menerima pesan atau file melalui ESB, dan aplikasi tersebut terenkapsulasi dari proses lain yang ada di ESB. Gambar pada slide menunjukkan Application 1 sampai Application n, Service 1 sampai Service n, serta process orchestration manager yang semuanya terhubung dua arah ke satu bus.

Gambar berikut membandingkan tight coupling dengan loose coupling dan memperlihatkan susunan ESB.

![Tight coupling, loose coupling melalui service, dan enterprise service bus](diagrams/coupling-esb.svg)

### Service-Oriented Architecture

Pada Service-Oriented Architecture (SOA), fungsi menyediakan atau memperbarui data, atau layanan data lain, disediakan melalui pemanggilan layanan yang terdefinisi dengan baik antaraplikasi. SOA memberikan independensi aplikasi dan memungkinkan organisasi mengganti sistem tanpa perubahan besar pada sistem yang berinteraksi dengannya. Gambar pada slide menempatkan SOA di pusat, terhubung dengan lima unsur: services, best practices, process, users, dan platform.

Tujuan SOA adalah interaksi yang terdefinisi dengan baik antara modul perangkat lunak yang mandiri. Konsep kuncinya adalah layanan yang independen: layanan tidak mengetahui apa pun tentang aplikasi pemanggil, dan implementasi layanan merupakan black box bagi aplikasi pemanggil. SOA dapat diimplementasikan dengan berbagai teknologi, termasuk web service, messaging, dan RESTful API. Layanan data, yang dapat mencakup penambahan, penghapusan, pembaruan, dan pengambilan data, didaftarkan dalam katalog layanan yang tersedia.

### Complex Event Processing

Event processing adalah metode menelusuri dan menganalisis (memproses) aliran informasi (data) tentang hal-hal yang terjadi (event) lalu menarik kesimpulan darinya. Complex Event Processing (CEP) menggabungkan data dari banyak sumber untuk mengidentifikasi event yang bermakna, misalnya peluang atau ancaman, guna memprediksi perilaku atau aktivitas dan memicu respons real-time secara otomatis. Contoh event-nya adalah sales lead, klik web, pesanan, panggilan layanan pelanggan, berita, pesan teks, unggahan media sosial, data pasar saham, laporan lalu lintas, dan laporan cuaca.

Gambar pada slide menggambarkan alurnya: event source (sistem, proses bisnis, sensor, BAM, dan sumber lain) mengirim events ke event processor yang melakukan operasi pada event, lalu event processor mengirim actions ke event consumer berupa alert, pemicu workflow, atau aksi otomatis. CEP menghadirkan dua tantangan data. Pertama, laju kemunculan event sering membuat pengambilan data tambahan yang diperlukan untuk menafsirkan event saat event terjadi menjadi tidak praktis. Kedua, CEP membutuhkan lingkungan yang mampu mengintegrasikan data dalam jumlah sangat besar dengan beragam jenis.

Gambar berikut merekonstruksi alur tersebut.

![Alur complex event processing dari event source ke event processor lalu ke event consumer](diagrams/cep-flow.svg)

### Data federation dan virtualization

Ketika data berada di data store yang terpisah-pisah, data dapat disatukan dengan cara selain integrasi fisik. Data federation menyediakan akses ke gabungan beberapa data store individual tanpa memandang strukturnya. Data virtualization memungkinkan distributed database maupun beberapa data store heterogen diakses dan dilihat sebagai satu basis data.

### Data-as-a-Service

Salah satu definisi Data-as-a-Service (DaaS) adalah data yang dilisensikan dari vendor dan disediakan sesuai permintaan, alih-alih disimpan dan dipelihara di data center organisasi pemegang lisensi. Contoh umumnya adalah informasi surat berharga yang diperdagangkan di bursa efek beserta harganya, baik terkini maupun historis. Gambar pada slide menunjukkan arsitektur DaaS: data warehouse, data operasional, data lake, dan data eksternal disatukan oleh virtual data layer, lalu disajikan sebagai services atau API melalui API management (dokumentasi, orkestrasi, caching, analisis, registrasi, keamanan, dan representasi) kepada aplikasi mobile, aplikasi web, dan pengguna eksternal. Konsep layanan ini juga dipakai di dalam organisasi untuk menyediakan data enterprise atau layanan data ke berbagai fungsi dan sistem operasional.

### Cloud-based integration

Cloud-based integration, yang juga dikenal sebagai integration platform-as-a-service (iPaaS), adalah bentuk integrasi sistem yang disediakan sebagai layanan cloud untuk kasus integrasi data, proses, SOA, dan aplikasi. Kemunculan aplikasi software-as-a-service (SaaS) menciptakan kebutuhan baru untuk mengintegrasikan data yang berada di luar data center organisasi, dan kebutuhan itu dipenuhi oleh cloud-based integration. Solusi ini biasanya berjalan sebagai aplikasi SaaS di data center vendor, bukan di organisasi pemilik data yang diintegrasikan.

## Data exchange standard

Data exchange standard adalah aturan formal untuk struktur elemen data. Data exchange specification adalah model bersama yang dipakai oleh organisasi atau kelompok pertukaran data untuk menstandarkan format data yang dibagikan. Format atau tata letak data yang disepakati antarsistem dapat sangat menyederhanakan interoperabilitas data di enterprise, menurunkan biaya dukungan, dan membuat data lebih mudah dipahami.

| Standar | Ranah |
| --- | --- |
| General Transit Feed Specification (GTFS) | Standar de facto dunia untuk menerbitkan, mengakses, membagikan, dan memakai informasi transportasi publik. |
| Health Level Seven (HL7) | Kumpulan standar global untuk pertukaran data klinis dan administratif kesehatan antaraplikasi, dengan tujuan meningkatkan hasil perawatan pasien dan kinerja sistem kesehatan. |
| Financial Data Exchange (FDX) | Badan standar industri nirlaba yang membuat FDX API, standar teknis untuk berbagi data keuangan. |

## Tool

Slide merujuk daftar data integration tool teratas tahun 2026 dari Gartner dan mengelompokkan tool DII sebagai berikut:

- data transformation engine atau ETL tool;
- data virtualization server;
- enterprise service bus;
- business rules engine;
- data and process modeling tool;
- data profiling tool;
- metadata repository.

Contoh produk pada daftar tersebut antara lain AWS Glue, FME, Informatica PowerCenter, Ab Initio, SQL Server, Fivetran, dan Denodo Platform.

Soal terkait: Latihan Data Integration and Interoperability pada Peta Soal.
