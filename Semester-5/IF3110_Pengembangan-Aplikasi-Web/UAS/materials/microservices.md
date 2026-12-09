---
title: Microservices
mode: pola-ujian
---

## Monolith dan Batasannya

Materi ini memakai satu contoh berjalan, yaitu aplikasi Campus Ticketing untuk menjual tiket acara kampus. Pada pekan sebelumnya aplikasi ini dibangun sebagai satu aplikasi: modul Catalog, Ticket, Payment, dan Notification berada dalam satu codebase, dibangun sekali, di-deploy sekali, dan memakai satu database. Pada materi ini setiap modul diubah menjadi aplikasi yang dapat di-deploy sendiri, yaitu Catalog Service, Ticketing Service, Payment Service, dan Notification Service, masing-masing dengan database sendiri, dan semuanya saling memanggil atau mengirim pesan lewat jaringan. Perbedaan kedua bentuk itu terlihat pada gambar berikut.

![Monolith Campus Ticketing dengan satu database dibandingkan empat microservices yang masing-masing memiliki database](diagrams/microservices-monolith-vs-services.svg)

### Apa itu monolith

Monolith adalah sistem yang seluruh fungsinya harus di-deploy bersama. Istilah ini biasanya muncul sebagai lawan dari microservices, dan maknanya adalah satu unit deployment yang utuh: satu build, satu deploy, dan satu proses. Karena definisinya terletak pada cara deploy, istilah monolith tidak mengatakan apa pun tentang kualitas kode. Monolith dapat bersih dan terstruktur rapi, dan ukurannya juga bukan ciri penentu.

Slide membedakan tiga jenis monolith.

| Jenis | Bentuk | Catatan |
| --- | --- | --- |
| Single-process monolith | Semua kode dalam satu proses dengan satu database | Paling sederhana untuk dibangun, dijalankan, dan di-debug; titik awal yang umum |
| Modular monolith | Modul terpisah (Catalog, Ticket, Payment, Notify) tetapi satu deploy dan satu database | Default yang kuat dan sering terlewat |
| Distributed monolith | Banyak service, tetapi setiap perubahan harus di-deploy bersama | Menanggung biaya kedua dunia tanpa manfaat keduanya |

Tabel itu menunjukkan bahwa memecah sistem menjadi beberapa service tidak otomatis menghasilkan service yang independen. Distributed monolith memiliki banyak proses dan panggilan jaringan, tetapi masih menuntut deploy serentak, sehingga ia tidak mendapatkan keuntungan deploy mandiri.

### Kelebihan monolith

Monolith bukan kesalahan warisan, melainkan default yang masuk akal. Slide menyebut enam kelebihannya:

- **Deployment sederhana**: hanya satu artefak yang dibangun, dikirim, dan di-rollback.
- **Debugging lebih mudah**: satu proses, satu log, dan satu stack trace.
- **End-to-end testing lebih sederhana**: cukup menjalankan satu aplikasi untuk menguji seluruh alur.
- **Reuse kode langsung**: logika bersama cukup dipanggil sebagai fungsi.
- **Tanpa jaringan antarmodul**: panggilan in-process cepat dan tidak gagal di tengah jalan.
- **Start cepat untuk tim kecil**: cocok untuk produk awal yang kebutuhannya masih berubah.

### Delivery contention dan Conway's Law

Masalah monolith biasanya muncul ketika banyak tim bekerja pada satu codebase. Kondisi ini disebut delivery contention, yaitu perebutan jalur pengiriman perubahan: tim mengalami merge conflict, menunggu release train (jadwal rilis bersama), dan tidak jelas siapa pemilik suatu bagian.

| Aspek | Monolith | Microservices |
| --- | --- | --- |
| Risiko contention | Lebih tinggi karena codebase bersama | Lebih rendah karena service terisolasi |
| Ownership | Sering ambigu | Batas jelas |
| Fleksibilitas deploy | Terbatas karena semuanya dikirim bersama | Lebih besar karena deploy mandiri |

Kedua kolom itu bukan jaminan. Microservices hanya memberikan batas konkret yang dapat dipakai untuk menarik garis kepemilikan, sehingga delivery contention pada dasarnya adalah masalah manusia yang dapat diperbaiki atau diperburuk oleh arsitektur.

Hubungan antara struktur tim dan arsitektur dirumuskan oleh Conway's Law (Melvin Conway, 1968): organisasi merancang sistem yang mencerminkan struktur komunikasinya sendiri. Jika tim dibagi per lapisan teknis (tim UI, tim backend, tim DBA), perubahan seperti "tambah diskon mahasiswa" melintasi tiga tim. Sebaliknya, jika tim dibagi per kapabilitas bisnis (tim Catalog, tim Ticket, tim Payment, masing-masing memegang UI, logika, dan data), perubahan yang sama cukup dikerjakan di dalam tim Ticket. Karena itu muncul inverse Conway maneuver, yaitu membentuk tim sesuai bentuk arsitektur yang diinginkan.

> [!warning] Miskonsepsi umum
> Monolith sering disamakan dengan kode yang berantakan. Definisi monolith hanya tentang unit deployment; modular monolith justru dapat memiliki batas modul yang sangat rapi. Sebaliknya, sistem yang terdiri atas banyak service belum tentu microservices bila semua service harus di-deploy bersama, karena bentuk itu adalah distributed monolith.

## Alasan Memakai Microservices

Setiap manfaat microservices adalah jawaban atas rasa sakit tertentu, sehingga pembahasan dimulai dari rasa sakit itu. Pada tahun pertama, Campus Ticketing dikerjakan tiga developer dengan satu repository, di-deploy kapan saja fitur siap, dan melayani ratusan pengguna per acara. Pada tahun ketiga, aplikasi yang sama memiliki sepuluh kali lipat kode dan 30 developer dalam lima tim, lalu muncul empat masalah:

- **Release train**: hanya ada satu deploy mingguan, sehingga bug di Notification menahan perbaikan Payment.
- **Flash sale**: checkout tiket membebani aplikasi, dan penelusuran acara ikut mati.
- **Scaling**: satu-satunya pilihan adalah menyalin seluruh aplikasi, termasuk bagian yang menganggur.
- **Ownership**: tidak ada yang yakin siapa yang boleh mengubah tabel bersama.

Tidak ada yang salah dengan kodenya; sistemnya saja yang sudah melampaui satu unit deployment.

### Lima alasan beralih

Slide memetakan rasa sakit pada tahun ketiga ke lima manfaat microservices.

| Rasa sakit | Manfaat microservices | Penjelasan |
| --- | --- | --- |
| Tim saling menghambat | Team autonomy | Setiap tim memiliki beberapa service dari ujung ke ujung |
| Release train, deploy berisiko | Independent deployment | Perubahan kecil dikirim sendiri; rollback murah |
| Flash sale butuh salinan seluruh aplikasi | Targeted scaling | Cukup Ticket service yang di-scale |
| Satu bug menjatuhkan seluruh situs | Fault isolation | Service yang gagal hanya menurunkan satu fitur, bila dirancang demikian |
| Terkunci pada satu stack | Technology choice | Alat yang tepat per service, misalnya search engine untuk Catalog |

Pola tabel itu adalah "tidak ada rasa sakit, tidak ada alasan": setiap manfaat menjawab masalah yang spesifik, sehingga manfaat itu tidak berarti bila masalahnya tidak ada.

### Scale cube

Scale cube (Abbott dan Fisher) membedakan tiga cara memperbesar kapasitas sistem. Sumbu X adalah clone, yaitu menjalankan $N$ salinan identik di belakang load balancer; pada Campus Ticketing ini berarti empat salinan aplikasi utuh. Sumbu Y adalah pemisahan menurut fungsi, yaitu service berbeda mengerjakan pekerjaan berbeda; sumbu inilah yang disebut microservices, misalnya Catalog, Ticket, dan Payment sebagai service terpisah. Sumbu Z adalah partisi data, yaitu setiap salinan melayani sebagian data, misalnya tiket di-shard per acara atau per kampus.

![Scale cube: sumbu X clone, sumbu Y pisah fungsi (microservices), sumbu Z partisi data](diagrams/microservices-scale-cube.svg)

Microservices adalah scaling sumbu Y, dan sumbu ini digabungkan dengan sumbu X dan Z, bukan menggantikannya. Ticket service, misalnya, tetap dapat dijalankan dalam beberapa salinan (sumbu X) dan datanya tetap dapat di-shard per acara (sumbu Z).

> [!example] Contoh
> Dibuat penulis. Misalkan satu salinan monolith Campus Ticketing memakai 2 GB memori, dan modul Ticket di dalamnya cukup dengan 0,5 GB. Flash sale membutuhkan empat salinan tambahan untuk menangani checkout. Dengan scaling sumbu X pada monolith, tambahan memorinya $4 \times 2 = 8$ GB karena Catalog, Payment, dan Notification yang menganggur ikut tersalin. Dengan Ticket sebagai service terpisah, tambahan memorinya $4 \times 0{,}5 = 2$ GB, sehingga hemat 6 GB. Inilah arti targeted scaling.

### Fault isolation

Pada monolith, flash sale yang membebani Ticket menjatuhkan seluruh aplikasi, termasuk penelusuran acara. Pada microservices, beban yang sama hanya menjatuhkan Ticket service, sedangkan Catalog, Payment, dan Notify tetap berjalan sehingga penelusuran acara masih bekerja. Isolasi ini hanya berlaku bila Catalog tidak menunggu Ticket secara sinkron. Dengan kata lain, isolasi adalah sifat desain, bukan hadiah gratis dari pemecahan service.

### Kisah perusahaan besar dan kegagalannya

Amazon beralih dari monolith ke services pada 2001 sampai 2006. Aplikasi awalnya adalah satu aplikasi bernama Obidos, dan pada 2001 front end-nya tidak dapat mengikuti pertumbuhan bisnis. Aturan yang dipakai adalah: sebuah service memiliki datanya sendiri, dan pihak lain hanya memakai interface-nya; setiap tim memegang service-nya dari ujung ke ujung dengan prinsip "you build it, you run it". Netflix beralih dari monolith di data center ke layanan cloud pada 2008 sampai 2016. Pemicunya adalah korupsi database pada Agustus 2008 yang menghentikan pengiriman DVD selama tiga hari. Netflix membangun ulang sistemnya sebagai banyak service kecil yang dapat di-scale secara horizontal di AWS, tidak sekadar memindahkan monolith (lift and shift), dan menyelesaikan migrasi pada Januari 2016. Keduanya beralih karena skala, yaitu banyak tim dan beban berat, bukan karena tren.

Alasan yang sama dapat gagal. Segment (2018) memiliki lebih dari 100 destination service, masing-masing dengan service dan queue sendiri. Perubahan pada shared library berarti men-deploy lebih dari 140 service, bebannya tidak merata, dan beban operasional terus tumbuh; setelah digabung menjadi satu service, produktivitas naik. Kodenya sama dan timnya sama, sehingga pemecahan hanya menambah overhead, bukan otonomi. Prime Video (2023) membangun monitor kualitas stream dari langkah-langkah serverless yang memindahkan frame video melalui storage. Sistem itu mencapai batas scaling dan biaya per langkah menumpuk; setelah digabung menjadi satu proses, biaya infrastruktur turun lebih dari 90%. Pelajarannya, langkah yang terus-menerus bertukar data berat sebaiknya berada bersama, dan microservices tetap salah bila dipakai untuk masalah yang salah, bahkan di perusahaan besar.

### Terutama masalah organisasi

James Lewis merangkum posisi ini dengan kalimat "Microservices buy you options." Jika masalahnya teknis, sering ada perbaikan yang lebih murah: scale out monolith pada sumbu X, menambah caching, atau memodularisasi kode. Jika masalahnya organisasi, yaitu banyak tim saling menghambat, microservices adalah solusi terbaiknya. Harganya adalah lebih banyak panggilan jaringan, konsistensi data yang lebih sulit, serta lebih banyak hal yang harus dioperasikan dan dipantau. Karena itu, bayarlah opsi hanya bila opsi itu benar-benar akan dipakai.

> [!warning] Miskonsepsi umum
> Fault isolation sering dianggap otomatis begitu sistem dipecah. Jika Catalog memanggil Ticket secara sinkron dan menunggu jawabannya, kegagalan Ticket tetap merambat ke Catalog. Isolasi baru nyata bila ketergantungan sinkron dihindari atau diberi batas, misalnya dengan komunikasi asinkron.

### Langkah pengerjaan

Langkah ini dipakai untuk soal "sebutkan keuntungan microservices", baik berdiri sendiri maupun dalam studi kasus.

Input soal: jumlah keuntungan yang diminta dan, bila ada, deskripsi sistem atau organisasi.

1. Ambil keuntungan dari lima manfaat utama: team autonomy, independent deployment, targeted scaling, fault isolation, dan technology choice. Pilih yang paling relevan dengan kasus; tanpa kasus, independent deployment dan targeted scaling adalah pasangan yang paling mudah dijelaskan.
2. Untuk setiap keuntungan, tulis rasa sakit yang dijawabnya pada monolith, misalnya release train atau keharusan menyalin seluruh aplikasi.
3. Tulis mekanismenya dalam satu kalimat, misalnya "Ticket service di-scale sendiri karena di-deploy sebagai proses terpisah".
4. Tambahkan syarat agar keuntungan itu benar-benar muncul, misalnya fault isolation hanya terjadi bila tidak ada panggilan sinkron yang menunggu service yang gagal, dan independent deployment hanya terjadi bila tidak ada shared database.
5. Bila ada kasus, kaitkan setiap keuntungan dengan bagian kasus, misalnya checkout tiket saat flash sale.

Bentuk jawaban akhir: daftar bernomor; setiap butir berisi nama keuntungan, masalah monolith yang diatasinya, mekanisme, dan syaratnya.

## Karakteristik Microservices

Microservices adalah service yang dapat dirilis secara independen, dimodelkan menurut domain bisnis, dan bekerja sama melalui jaringan. Pada Campus Ticketing, service Catalog, Ticket, Payment, dan Notification masing-masing memiliki database sendiri, yaitu events db, tickets db, payments db, dan templates db. Definisi itu mengandung tiga sifat: independently releasable (satu service dapat diubah dan di-deploy sendiri), business-shaped (setiap service memetakan satu kapabilitas bisnis), dan owns its data (pihak lain bertanya melalui interface-nya). Bersama-sama service itu tetap satu sistem, tetapi masing-masing dapat berubah sendiri. Sifat-sifat tersebut dijabarkan dalam empat prinsip berikut.

### Information hiding

Information hiding berarti menyembunyikan sebanyak mungkin di dalam service dan mengekspos sesedikit mungkin ke luar. Konsumen hanya melihat interface dan tidak perlu tahu apa yang ada di baliknya. Pada Ticket service, bagian yang tersembunyi dan bebas berubah meliputi bahasa pemrograman, framework, skema database, kelas internal, strategi caching, dan library pihak ketiga. Bagian yang terekspos adalah REST API yang dipanggil Payment dan event yang dikirim ke Notification, dan bagian inilah yang menjadi kontrak. Jadi, yang tersembunyi dapat berubah bebas, sedangkan yang terekspos menjadi kontrak yang harus dijaga.

### Independent deployability

Independent deployability berarti satu service dapat di-deploy tanpa men-deploy service lain. Pada contoh slide, Catalog tetap di versi 12, Payment di versi 31, dan Notification di versi 5, sementara hanya Ticket yang naik dari versi 7 ke versi 8. Agar hal ini mungkin, ada tiga syarat:

- **Kontrak stabil**: konsumen bergantung pada interface, bukan pada isi internal.
- **Tidak ada shared database**: perubahan skema tetap di dalam satu service.
- **Perubahan backward-compatible**: konsumen lama tetap berfungsi setelah deploy.

Jika dua service harus di-deploy bersama, keduanya tidak independen.

### Dimodelkan menurut domain bisnis

Pemecahan menurut lapisan teknis (presentation, business logic, data access) membuat perubahan seperti "tambah diskon mahasiswa" menyentuh setiap lapisan. Pemecahan menurut kapabilitas bisnis membuat setiap service (Catalog, Ticket, Payment) memiliki UI, logika, dan datanya sendiri, sehingga perubahan yang sama cukup terjadi di dalam Ticket. Prinsipnya adalah mengelompokkan hal yang berubah bersama: kohesi fungsi bisnis lebih penting daripada kohesi teknologi.

### Memiliki state sendiri

Pada shared database, Ticket dan Payment sama-sama membaca tabel `tickets`. Ketika Ticket mengganti nama sebuah kolom, Payment rusak, dan tidak jelas siapa pemilik data itu. Ketika setiap service memiliki datanya sendiri, Ticket menyimpan tickets db dan Payment menyimpan payments db; bila Payment membutuhkan data tiket, Payment memanggil `GET /tickets/42` ke Ticket. Ticket bebas mengubah skemanya karena API adalah satu-satunya kontrak. Aturannya singkat: tanyakan kepada service, jangan query tabelnya.

### Ukuran microservice

James Lewis menyatakan bahwa microservice seharusnya "sebesar kepala saya", artinya dapat dipahami utuh oleh satu orang atau satu tim. Service yang terlalu besar tidak dipahami siapa pun secara utuh dan membuat tim kembali bertabrakan. Service yang terlalu kecil menjadi nanoservice yang cerewet (chatty), sehingga setiap fitur melintasi jaringan. Titik idealnya adalah service yang dipahami, dimiliki, dan diubah oleh satu tim, dengan sebagian besar perubahan tetap di dalamnya. Jumlah baris kode, jumlah endpoint, dan jumlah kelas bukan ukuran yang berguna.

> [!warning] Miskonsepsi umum
> Kata "micro" sering ditafsirkan sebagai jumlah baris kode yang kecil. Slide menolak ukuran itu: service diukur dari apakah satu tim dapat memahami dan memilikinya, dan service yang terlalu kecil justru menambah panggilan jaringan pada setiap fitur.

## Menentukan Batas Layanan

Letak pemotongan batas service menentukan hampir semua hal sesudahnya. Dua ukuran utamanya adalah cohesion dan coupling. High cohesion berarti kode yang berubah bersama tetap berada bersama. Loose coupling berarti perubahan pada satu service jarang memaksa perubahan pada service lain.

Slide mengurutkan jenis coupling dari yang paling longgar sampai yang paling ketat.

| Jenis coupling | Arti | Contoh atau sikap |
| --- | --- | --- |
| Domain | Satu service memanggil service lain untuk kebutuhan bisnis | Order memanggil Payment untuk menagih kartu; wajar, tetapi dijaga tetap kecil |
| Pass-through | A mengirim data ke B hanya karena C membutuhkannya | B terpaksa ikut berubah bila data C berubah |
| Common | Beberapa service membaca dan menulis data bersama yang sama | Shared database |
| Content | Satu service menulis langsung ke tabel service lain | Paling ketat; harus dihindari |

Pola tabel itu menunjukkan arah yang diinginkan: batas yang baik menjaga coupling pada tingkat domain dan tidak lebih ketat dari itu.

### Domain-Driven Design dan bounded context

Domain-Driven Design (Eric Evans, 2003) menyediakan tiga konsep untuk mencari batas. Ubiquitous language adalah pemakaian kata yang dipakai ahli domain, baik dalam percakapan maupun dalam kode, misalnya "reserve a seat", bukan "insert row". Aggregate adalah sekelompok objek yang diperlakukan sebagai satu unit dengan siklus hidup dan aturan konsistensinya sendiri, misalnya sebuah Order beserta line item-nya. Bounded context adalah batas yang di dalamnya sebuah model dan istilahnya konsisten, sementara detailnya tersembunyi dari luar; pada Campus Ticketing contohnya Sales, Check-in, dan Payment. Titik awal yang disarankan adalah satu bounded context kira-kira sama dengan satu service, atau beberapa service.

> [!example] Contoh
> Dari slide. Kata "Ticket" memiliki dua model. Di Sales context, Ticket berisi `ticketId: 8472`, `price: 75.000 IDR`, `buyer: 13522001`, `paymentStatus: PAID`, dan `category: Festival`. Di Check-in context, Ticket berisi `ticketId: 8472`, `qrCode`, `gate: Sabuga B`, `scannedAt: 18:42`, dan `valid: true`. Kedua konteks hanya berbagi ID. Contoh ini menunjukkan bahwa satu kelas Ticket raksasa untuk semua pihak tidak perlu dipaksakan; setiap konteks menyimpan atribut yang ia butuhkan.

### Strategi dekomposisi

Slide memberi empat lensa dekomposisi yang dipakai bersama-sama:

1. **Menurut kapabilitas bisnis**: apa yang dilakukan bisnis, misalnya menjual tiket, menerima pembayaran, dan memberi tahu pembeli.
2. **Menurut subdomain**: core (penjualan tiket), supporting (check-in), dan generic (email). Subdomain generic dapat dibeli sebagai layanan jadi.
3. **Menurut volatilitas**: bagian yang sering berubah dipisahkan agar bagian yang stabil tetap stabil.
4. **Menurut tim**: setiap tim memiliki beberapa service dari ujung ke ujung, yaitu Conway's Law dalam praktik.

Aturan praktisnya, data yang harus konsisten kuat secara bersama-sama biasanya berada dalam satu service. Tidak ada satu aturan pun yang langsung menghasilkan batas yang benar, sehingga beberapa lensa perlu dipakai bersamaan.

### Langkah pengerjaan

Langkah ini dipakai ketika soal studi kasus meminta arsitektur atau komponen, karena daftar service harus ditentukan sebelum komponen penghubungnya.

Input soal: deskripsi aplikasi beserta fitur, pengguna, dan bila ada, kebutuhan khusus seperti realtime atau beban puncak.

1. Tulis daftar kata kerja bisnis dari fitur, misalnya "melihat katalog", "memesan", "membayar", "memberi notifikasi".
2. Kelompokkan kata kerja itu menjadi kapabilitas bisnis atau bounded context; satu kelompok menjadi kandidat satu service.
3. Gabungkan kandidat yang datanya harus konsisten kuat bersama, misalnya stok kursi dan penerbitan tiket.
4. Tandai subdomain generic, misalnya email atau pembayaran, yang dapat memakai layanan pihak ketiga.
5. Pisahkan bagian yang berbeda kebutuhan scaling atau sering berubah, misalnya checkout saat flash sale.
6. Tetapkan satu pemilik untuk setiap data penting, misalnya `tickets` dimiliki Ticket service.

Bentuk jawaban akhir: tabel atau daftar service, masing-masing dengan tanggung jawab dan data yang dimilikinya, ditambah satu kalimat alasan pemisahan.

## Komunikasi Antarlayanan

Setelah batas ditentukan, service harus berkomunikasi. Slide menekankan urutan keputusan: pilih gaya komunikasi dahulu, baru teknologinya. Komunikasi antar-service terbagi menjadi dua gaya besar. Synchronous blocking berbentuk request-response, yaitu pemanggil menunggu jawaban, dengan teknologi seperti REST dan gRPC. Asynchronous non-blocking terdiri atas tiga bentuk: request-reply (jawaban datang belakangan lewat queue), event-driven (service mempublikasikan fakta dan service lain bereaksi, misalnya dengan pub/sub atau Kafka), dan common data (berbagi data melalui store bersama, misalnya file atau data lake).

### Komunikasi sinkron dan biayanya

Pada rantai sinkron, sebuah request baru berhasil bila setiap hop yang dilewatinya hidup, dan waktu tunggu client adalah jumlah waktu setiap hop. Bila setiap hop memiliki availability $A_i$ dan latency $t_i$, maka untuk $n$ hop berlaku

$$
A_{\text{rantai}} = \prod_{i=1}^{n} A_i, \qquad t_{\text{rantai}} = \sum_{i=1}^{n} t_i .
$$

Perkalian availability itu mengasumsikan kegagalan setiap hop saling bebas. Slide memakai rantai Gateway (20 ms), Ticket (40 ms), Payment (60 ms), Fraud check (80 ms), dan Bank adapter (150 ms), masing-masing dengan availability 99,9%. Hasilnya

$$
\begin{aligned}
A_{\text{rantai}} &= 0{,}999^5 \approx 0{,}99501 \approx 99{,}5\% \\
t_{\text{rantai}} &= 20 + 40 + 60 + 80 + 150 = 350 \text{ ms}.
\end{aligned}
$$

Dengan satu bulan dianggap 730 jam, downtime rantai ini sekitar $(1 - 0{,}99501) \times 730 \approx 3{,}6$ jam per bulan, sedangkan satu service dengan 99,9% hanya turun sekitar $0{,}001 \times 730 = 0{,}73$ jam atau sekitar 44 menit. Setiap hop juga menambah waktu jaringan dan serialisasi, dan outlier lambat (p99, yaitu persentil ke-99 latency) menumpuk lebih buruk lagi. Kesimpulannya, setiap hop sinkron mengalikan peluang gagal dan menambah latency.

Untuk komunikasi sinkron, slide membandingkan tiga teknologi.

| Aspek | REST (HTTP + JSON) | gRPC | GraphQL |
| --- | --- | --- | --- |
| Kontrak | OpenAPI, opsional | Skema `.proto`, wajib | Skema GraphQL, wajib |
| Payload | Teks JSON | Protocol Buffers, biner | JSON yang dibentuk oleh query |
| Kekuatan | Universal, cacheable, mudah di-debug | Cepat, bertipe, mendukung streaming, code generation | Client memilih field; satu round trip |
| Perlu diwaspadai | Over-fetching atau under-fetching; skema tidak dipaksakan | Butuh HTTP/2; canggung dari browser | Caching lebih sulit; query mahal |
| Pemakaian umum | API publik dan sebagian besar API service | Panggilan internal antar-service | Backend untuk UI yang kaya |

Dari tabel itu, pilihan default adalah REST, gRPC untuk panggilan di dalam sistem, dan GraphQL untuk UI yang membutuhkan fleksibilitas.

### Komunikasi asinkron

Komunikasi asinkron mengulang materi pekan sebelumnya. Queue berisi pekerjaan: setiap pesan ditangani satu worker satu kali. Pub/sub berisi fakta: setiap subscriber mendapat salinannya sendiri. Slide menambahkan bentuk ketiga, yaitu log seperti Apache Kafka. Pada log, event disimpan dan tidak dihapus setelah dikirim, setiap consumer membaca sesuai kecepatannya sendiri (misalnya Search sedang di offset 2 sementara Analytics di offset 5 pada topic `ticket-events`), service baru dapat memutar ulang sejarah, dan log dapat mengalirkan stream realtime sebagai pengganti batch malam hari. Ringkasnya, queue adalah pekerjaan yang harus dilakukan, sedangkan log adalah sejarah fakta yang dapat diputar ulang oleh banyak service.

Ketika alur tiket diubah menjadi asinkron, Gateway cukup mempublikasikan event ke topic `tickets` lalu menjawab client dengan `202` dalam 15 ms. Ticket, Payment, Fraud check, dan Bank adapter mengonsumsi event itu di latar belakang dengan kecepatan masing-masing. Availability yang dirasakan client menjadi 99,9% karena acknowledgement Gateway tidak lagi menunggu keempat service, dan latency client menjadi 15 ms karena hanya mencakup publish-and-ack. Event memutus rambatan kegagalan dan latency, sehingga hop tidak lagi saling mengalikan.

### Kontrak dan versioning

Karena service lain bergantung pada kontrak, kontrak harus diubah sedemikian rupa sehingga konsumen lama tetap berfungsi. Perubahan yang aman adalah menambah field opsional, menambah endpoint baru, dan menambah jenis event baru. Perubahan yang merusak (breaking) adalah menghapus atau mengganti nama field, mengubah tipe atau makna, dan menjadikan field opsional sebagai wajib. Perubahan yang merusak dilakukan dengan pola expand, migrate, contract:

1. **Expand**: tambahkan field `phone` di samping field lama `contact`, sehingga keduanya berfungsi.
2. **Migrate**: konsumen pindah ke field baru dengan kecepatan masing-masing.
3. **Contract**: setelah tidak ada yang membaca field lama, hapus field itu.

Di sisi konsumen, pola tolerant reader berarti mengabaikan field yang tidak dikenal dan hanya membaca yang dibutuhkan. Endpoint berversi seperti `/v2` adalah pilihan terakhir karena kedua versi harus dijalankan bersamaan. Pada fase expand, respons Ticket service dapat berbentuk seperti berikut.

```json
{
  "ticketId": 8472,
  "contact": "08123456789",
  "phone": "08123456789"
}
```

### API gateway

API gateway adalah satu pintu masuk di tepi sistem untuk semua client, misalnya web app dan mobile app. Gateway menangani urusan lintas service di tepi (cross-cutting edge concerns), yaitu routing, authentication, rate limiting, dan TLS, lalu meneruskan request ke Catalog, Ticket, atau Payment. Aturan bisnis tidak boleh diletakkan di gateway, karena gateway akan menjadi monolith baru yang harus diubah oleh setiap tim.

![API gateway di tepi sistem, database per service, dan service discovery dengan registry serta load balancer](diagrams/microservices-gateway-discovery.svg)

### Service discovery dan load balancing

Instance service datang dan pergi, sehingga pemanggil membutuhkan nama yang stabil, bukan alamat IP. Service registry menyimpan daftar instance setiap service, misalnya nama `ticket` dipetakan ke 10.0.1.5, 10.0.1.6, dan 10.0.1.7; setiap instance mendaftar dan mengirim heartbeat agar registry tahu instance mana yang hidup. Pada gambar di atas, Payment pertama mencari nama `ticket` di registry, lalu memanggil load balancer yang meneruskan request ke salah satu instance. Slide membedakan dua bentuk. Pada client-side discovery, pemanggil bertanya ke registry lalu memilih instance sendiri. Pada server-side discovery, pemanggil memakai nama stabil, lalu load balancer atau DNS yang meneruskannya.

### Orkestrasi dan koreografi

Alur bisnis yang melibatkan beberapa service dapat dikoordinasi dengan dua cara. Orkestrasi bergaya "tolong lakukan": sebuah Purchase orchestrator memerintah Payment untuk menagih (1), Ticket untuk menerbitkan tiket (2), dan Notify untuk mengirim email (3). Koreografi bergaya "ini terjadi": Payment mempublikasikan event `PaymentConfirmed`, lalu Notify dan Ticket bereaksi dan mempublikasikan `NotificationSent` serta `TicketIssued`.

![Orkestrasi dengan Purchase orchestrator dibandingkan koreografi berbasis event PaymentConfirmed](diagrams/microservices-orkestrasi-koreografi.svg)

| Pendekatan | Kelebihan | Kekurangan |
| --- | --- | --- |
| Orkestrasi | Alur terlihat di satu tempat; mudah diikuti dan diubah | Orchestrator dapat tumbuh menjadi god service terpusat |
| Koreografi | Loosely coupled; consumer baru cukup subscribe tanpa mengubah yang lain | Alur implisit; lebih sulit dilihat dan dilacak |

Tidak ada yang dilarang. Pilihan dibuat per alur kerja, dan trade-off-nya perlu tetap terlihat.

> [!warning] Miskonsepsi umum
> Komunikasi asinkron sering dianggap membuat seluruh pekerjaan selesai dalam 15 ms. Angka 15 ms pada slide hanya waktu publish-and-ack yang dirasakan client; Ticket, Payment, Fraud check, dan Bank adapter tetap bekerja dengan latency masing-masing di latar belakang, sehingga client perlu cara lain, misalnya notifikasi, untuk mengetahui hasil akhirnya.

### Langkah pengerjaan

Langkah ini dipakai untuk soal "jelaskan arsitektur dan komponen yang digunakan" pada studi kasus, serta untuk soal hitungan availability dan latency rantai panggilan.

Input soal: deskripsi aplikasi dan fiturnya; untuk soal hitungan, daftar hop beserta availability dan latency masing-masing.

1. Tentukan dahulu apakah microservices pantas dengan kriteria "Monolith first?" pada bagian berikutnya; jika tidak, jawab modular monolith dan beri alasannya.
2. Tentukan daftar service dengan langkah pada bagian Menentukan Batas Layanan.
3. Pasang komponen tepi: API gateway untuk routing, authentication, rate limiting, dan TLS.
4. Pasang komponen penghubung internal: service registry dan load balancer untuk service yang punya banyak instance, serta message broker (queue, pub/sub, atau log seperti Kafka) untuk event.
5. Untuk setiap panggilan antar-service, pilih sinkron hanya bila pemanggil benar-benar butuh jawaban saat itu; selain itu, pilih event asinkron. Pilih teknologinya sesudahnya: REST, gRPC, atau GraphQL.
6. Tetapkan satu database per service dan sebutkan pemilik setiap data.
7. Untuk alur multi-langkah, pilih orkestrasi atau koreografi dan sebutkan alasannya.
8. Untuk soal hitungan, kalikan availability semua hop sinkron, jumlahkan latency-nya, lalu ubah $1 - A$ menjadi downtime dengan jumlah jam per bulan yang disepakati (di sini 730 jam). Hop yang menjadi consumer asinkron dikeluarkan dari rantai yang ditunggu client.

Bentuk jawaban akhir: diagram kotak atau daftar komponen berlapis (client, gateway, service dengan database, broker, registry), satu kalimat alasan per komponen; untuk soal hitungan, rumus, substitusi, dan hasil dalam persen, jam, dan milidetik.

Soal terkait ada di Question Map, bagian Latihan Microservices.

## Biaya, Saga, dan Migrasi

Setelah mekanismenya jelas, biaya microservices perlu ditimbang secara jujur. Setiap manfaat dari bagian alasan memakai microservices datang bersama tagihannya, dan slide merinci delapan biaya.

| Biaya | Arti | Dibahas di |
| --- | --- | --- |
| Developer experience | Tiga puluh service tidak dapat dijalankan di satu laptop | Praktik tim |
| Technology overload | Setiap tim tergoda alat baru | Praktik tim |
| Infrastructure cost | Lebih banyak proses, jaringan, storage, dan lisensi | Materi cloud |
| Latency | Setiap hop menambah waktu jaringan | Komunikasi antarlayanan |
| Data consistency | Tidak ada transaksi lintas service | Saga dan outbox |
| Reporting | Data tersebar di banyak database | Read model |
| Testing dan security | Lebih banyak bagian bergerak dan endpoint yang harus dilindungi | Materi keamanan |
| Monitoring | Sulit mengetahui mana dari 30 service yang lambat | Materi observability |

Tabel itu menunjukkan bahwa sebagian biaya bersifat teknis (latency, konsistensi, monitoring), sedangkan sebagian lagi bersifat organisasi (developer experience, technology overload).

### Saga

Karena setiap service memiliki database sendiri, satu transaksi database tidak dapat mencakup Payment, Ticket, dan Notify sekaligus. Saga adalah pola yang menggantikan satu transaksi besar dengan beberapa transaksi lokal kecil, masing-masing dengan compensating transaction, yaitu tindakan pembatal yang dijalankan bila langkah berikutnya gagal. Pada pembelian tiket, langkah 1 menagih pembayaran dan mempublikasikan `PaymentCharged`, langkah 2 menerbitkan tiket dan mempublikasikan `TicketIssued`, dan langkah 3 mengirim konfirmasi dan mempublikasikan `ConfirmationSent`.

![Saga pembelian tiket: charge, issue, confirm, dengan refund sebagai kompensasi bila kursi habis](diagrams/microservices-saga.svg)

Jika langkah 2 gagal karena kursi habis (inventory check gagal, Ticket berstatus sold out), langkah yang sudah selesai menjalankan compensating transaction, yaitu Payment melakukan refund, dan langkah 3 tidak dijalankan. Tidak ada distributed lock yang mencakup Payment, Ticket, dan Notify; yang ada adalah tiga transaksi lokal yang masing-masing commit lalu mempublikasikan event. Dengan begitu sistem tidak dibiarkan setengah jadi.

Slide juga menyebut pola outbox sebagai pendamping saga. Penjelasan singkatnya: service menulis perubahan data dan event yang akan dipublikasikan ke tabel outbox dalam satu transaksi lokal yang sama, lalu proses terpisah meneruskan isi outbox ke broker. Dengan cara ini, perubahan data dan event tidak dapat terpisah, misalnya data tersimpan tetapi event-nya hilang. Untuk reporting, slide menyebut read model, yaitu salinan data gabungan yang dibangun dari event agar laporan tidak perlu menggabungkan banyak database secara langsung.

> [!warning] Miskonsepsi umum
> Compensating transaction sering disamakan dengan rollback database. Rollback membatalkan transaksi yang belum commit, sedangkan kompensasi adalah transaksi baru yang membatalkan efek transaksi yang sudah commit; refund adalah transaksi baru, bukan penghapusan catatan penagihan.

### Monolith first

Slide menutup pertanyaan "apakah perlu microservices" dengan tiga posisi.

| Tetap monolith bila | Mulai modular | Pertimbangkan microservices bila |
| --- | --- | --- |
| Tim kecil | Susun monolith menjadi modul menurut domain bisnis | Banyak tim saling menghambat |
| Produk baru dan masih berubah | Modul punya interface jelas | Bagian sistem butuh scaling atau availability yang sangat berbeda |
| Batas domain belum jelas | Modul tidak saling mengakses tabel | Batas domain jelas dan stabil |
| Belum ada otomasi deployment | Manfaat tim sudah didapat sekarang, dan service mudah diekstrak nanti | Tim mampu mengotomasi dan mengoperasikan sistem terdistribusi |

Microservices adalah salah satu pendekatan arsitektur, bukan satu-satunya pendekatan arsitektur.

### Migrasi dengan strangler fig

Migrasi dilakukan bertahap dan tidak pernah dengan menulis ulang sekaligus (big-bang rewrite). Pola strangler fig berjalan dalam tiga tahap. Pertama, sebuah routing layer atau proxy dipasang di depan monolith. Kedua, satu kapabilitas diekstrak, misalnya Notify, dan proxy meneruskan request Notify ke service baru, sedangkan sisanya tetap ke monolith. Ketiga, proses diulang untuk kapabilitas lain seperti Catalog sampai monolith menyusut. Ide yang sama di dalam kode disebut branch by abstraction: buat interface, buat implementasi baru, alihkan pemakaian, lalu hapus implementasi lama. Mulailah dari kapabilitas yang batasnya jelas dan risikonya rendah, dan pisahkan data paling akhir dengan hati-hati.

### Anti-pattern

Sebagian besar anti-pattern adalah batas di tempat yang salah atau tidak ada batas sama sekali. Slide menyebut sepuluh anti-pattern beserta penawarnya.

| Anti-pattern | Penawar |
| --- | --- |
| Distributed monolith | Rancang untuk deploy independen |
| Terlalu banyak service kecil | Gabungkan sampai setiap service bermakna |
| Chatty services | API lebih kasar (coarser); pikirkan ulang batasnya |
| Shared database | Tepat satu pemilik untuk setiap data |
| Tanggung jawab campur aduk | Satu kapabilitas bisnis per service |
| Spaghetti dependencies | Batas jelas; tidak ada siklus panggilan |
| Mengabaikan observability | Log, metrics, dan traces |
| Coupling ke internal | Bergantung pada kontrak, bukan internal |
| Tim tidak selaras | Selaraskan ownership dengan service (Conway) |
| Adopsi prematur | Monolith dahulu, modular sejak hari pertama |

Pada akhir kuliah, exit ticket meminta tiga hal untuk desain Campus Ticketing yang berisi Gateway, Catalog, Notify, Ticket, Check-in, Payment, Reports, dan Broker: satu panggilan sinkron yang akan dibuat asinkron beserta alasannya, satu langkah saga beserta compensating action-nya, dan satu data beserta satu service pemiliknya. Ketiganya merangkum tiga prinsip: pisahkan menurut bisnis, miliki datamu sendiri, dan rancang untuk kegagalan.

Ringkasan slide terdiri atas lima butir. Microservices terutama menyelesaikan masalah organisasi, yaitu banyak tim dalam satu sistem. Pemisahan dilakukan menurut kapabilitas bisnis dan setiap service memiliki datanya. Komunikasi asinkron lebih disukai antar-service karena setiap hop sinkron mengurangi availability. Saga dan outbox dipakai sebagai pengganti transaksi terdistribusi. Sistem dimulai sebagai modular monolith dan dimigrasikan dengan strangler fig, dan semua itu hanya dilakukan bila rasa sakitnya nyata.

### Langkah pengerjaan

Langkah ini dipakai untuk soal "sebutkan keuntungan dan kerugian microservices", soal "pilih monolith atau microservices untuk kasus ini", dan soal merancang saga.

Input soal: jumlah keuntungan dan kerugian yang diminta, atau deskripsi kasus (ukuran tim, umur produk, kejelasan domain, kebutuhan scaling, kemampuan otomasi), atau alur transaksi multi-langkah.

1. Untuk keuntungan, ikuti langkah pada bagian Alasan Memakai Microservices.
2. Untuk kerugian, ambil dari delapan biaya; pasangan yang paling kuat adalah data consistency (tidak ada transaksi lintas service) dan latency serta availability rantai sinkron, disusul monitoring dan infrastructure cost.
3. Untuk setiap kerugian, tulis akibat konkretnya dan cara meredamnya, misalnya data consistency diredam dengan saga dan outbox, latency diredam dengan event asinkron.
4. Untuk soal pilihan arsitektur, cocokkan kasus dengan tabel "Monolith first": hitung kondisi yang mengarah ke monolith dan yang mengarah ke microservices, lalu putuskan. Bila ragu, pilih modular monolith dengan jalur ekstraksi strangler fig.
5. Untuk soal saga, tulis langkah berurutan, transaksi lokal dan event setiap langkah, lalu untuk setiap langkah yang dapat gagal tulis compensating transaction bagi langkah-langkah sebelumnya, dengan urutan kompensasi terbalik.

Bentuk jawaban akhir: dua daftar bernomor (keuntungan dan kerugian), masing-masing dengan alasan; untuk soal pilihan, keputusan dalam satu kalimat diikuti kondisi kasus yang mendukungnya; untuk soal saga, tabel langkah, event, dan kompensasi.
