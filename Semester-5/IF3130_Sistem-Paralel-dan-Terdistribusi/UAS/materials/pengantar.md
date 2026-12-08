---
title: Pengantar Sistem Terdistribusi
---

## Gambaran besar

Bagian UAS beralih dari komputasi paralel ke sistem terdistribusi. Komputasi paralel memakai banyak prosesor untuk mempercepat satu komputasi, sedangkan sistem terdistribusi memakai banyak komputer yang terhubung jaringan untuk menyediakan satu layanan. Perbedaan itu membawa tantangan baru: komputer dapat gagal sendiri-sendiri, tidak ada jam global, dan pesan dapat terlambat atau hilang.

Leslie Lamport merangkum sisi sulit ini dengan kalimat terkenal bahwa sistem terdistribusi adalah sistem tempat kegagalan komputer yang bahkan tidak kita ketahui keberadaannya dapat membuat komputer kita sendiri tidak dapat dipakai. Kutipan ini menangkap ciri paling khas sistem terdistribusi, yaitu partial failure. Materi ini menjawab tiga pertanyaan dasar, yaitu apa itu sistem terdistribusi, apa yang ingin dicapai, dan mengapa membangunnya sulit, dengan urutan yang sama seperti slide.

## Definisi sistem terdistribusi

Definisi paling umum menyatakan bahwa sistem terdistribusi terdiri atas komponen yang independen, tetapi menyediakan satu kesatuan layanan kepada penggunanya. Beberapa penulis mempertajam definisi ini dari sudut yang berbeda, dan perbedaan sudut itu membantu memahami ciri-ciri yang sering ditanyakan.

| Penulis | Penekanan definisi |
| --- | --- |
| Tanenbaum (1988) | Sistem harus transparan bagi pengguna: pengguna melihat satu sistem, bukan kumpulan komputer. |
| Coulouris, Dollimore, dkk. (2001) | Komponen berada dalam satu jaringan dan berkomunikasi hanya dengan pertukaran pesan. Karakteristik utamanya adalah independent failure, lack of global clock, dan konkurensi. |
| Schroeder (1993) | Beberapa komputer yang melakukan sesuatu bersama-sama, dengan tiga karakteristik: multiple computers, interconnections, dan shared state. |

Slide juga merangkum sistem terdistribusi sebagai seni menyelesaikan masalah yang sebenarnya dapat diselesaikan oleh satu komputer, tetapi dengan memakai banyak komputer. Alasannya biasanya karena satu komputer tidak cukup besar, tidak cukup andal, atau tidak berada di tempat yang dibutuhkan.

Gambar berikut memperlihatkan cara pandang yang menyatukan definisi-definisi di atas. Setiap komputer tetap memiliki sistem operasi lokal, sedangkan lapisan middleware di atasnya menyembunyikan keberagaman mesin sehingga aplikasi melihat satu sistem.

![Empat komputer dengan sistem operasi lokal masing-masing, disatukan oleh lapisan middleware tempat aplikasi berjalan](diagrams/middleware-layer.svg)

## Tujuan dan batasan

Sistem terdistribusi dibangun untuk mencapai tiga sasaran utama. Scalability adalah kemampuan sistem untuk tumbuh. Performance adalah jumlah pekerjaan yang dapat diselesaikan berdasarkan waktu dan resource yang dipakai, yang tampak sebagai response time yang singkat, throughput yang tinggi, dan penggunaan resource yang efisien. Latency, salah satu ukuran performance, adalah periode antara mulai terjadinya sesuatu hingga efek kejadian tersebut dapat diamati.

Availability adalah persentase waktu sistem berada dalam kondisi berfungsi baik. Angka availability biasanya dinyatakan dengan jumlah angka sembilan, dan setiap tambahan satu angka sembilan memperkecil downtime per tahun sepuluh kali. Downtime dihitung dari availability $A$ dengan rumus $(1 - A) \times 8.760$ jam, karena satu tahun memiliki $365 \times 24 = 8.760$ jam.

| Availability | Downtime per tahun menurut slide | Hasil rumus |
| --- | --- | --- |
| 90% | lebih dari 1 bulan | 36,5 hari |
| 99% | kurang dari 4 hari | 3,65 hari |
| 99,9% | kurang dari 9 jam | 8,76 jam |
| 99,99% | kurang dari 1 jam | 52,56 menit |
| 99,999% | sekitar 5 menit | 5,26 menit |
| 99,9999% | sekitar 31 detik | 31,54 detik |

Availability yang tinggi dicapai melalui fault tolerance, yaitu kemampuan sistem untuk tetap berfungsi baik meskipun terjadi fault. Topik ini dibahas rinci pada materi Fault Tolerance dan Replikasi.

> [!example] Contoh
> Hitungan penulis untuk availability 99,9%. Bagian waktu yang tidak tersedia adalah $1 - 0{,}999 = 0{,}001$, sehingga downtime per tahun adalah $0{,}001 \times 8.760 = 8{,}76$ jam. Hasil ini sesuai dengan keterangan slide "kurang dari 9 jam".

Sasaran tersebut dibatasi oleh dua besaran fisik, yaitu jumlah node dan jarak antarnode. Semakin banyak node independen, semakin besar kemungkinan salah satunya gagal dan semakin banyak komunikasi yang dibutuhkan. Semakin jauh jarak antarnode, misalnya karena faktor geografis, semakin lama komunikasi antarnode berlangsung.

Karena batasan itu, sebuah sistem perlu menyatakan jaminan layanan dalam service level agreement (SLA). SLA menjawab pertanyaan seperti seberapa cepat data yang ditulis dapat diakses di tempat lain, apakah data yang sudah ditulis bersifat durable, seberapa cepat hasil komputasi selesai, dan apa dampak kegagalan sebuah komponen terhadap sistem.

## Abstraksi dan model

Untuk memastikan SLA terpenuhi, perancang memakai abstraksi dan model. Abstraksi membuat sesuatu lebih mudah ditangani dengan menghilangkan hal yang tidak terkait langsung, sedangkan model adalah penyederhanaan sistem sehingga hanya berisi properti yang penting. Keduanya memiliki trade-off: abstraksi yang terlalu menyederhanakan membuat sistem mudah dipahami tetapi dapat menurunkan kinerja, sedangkan abstraksi dengan jaminan yang lebih lemah lebih sulit dipahami tetapi dapat memberi kinerja yang lebih baik.

Contoh abstraksi yang dipakai di seluruh mata kuliah ini adalah memodelkan sistem sebagai node atau proses dan link atau komunikasi. Node adalah sesuatu yang aktif dan dapat menjalankan program secara sekuensial; sistem operasi, tampilan, dan keyboard dihilangkan dari model. Yang dipertahankan adalah hal yang memengaruhi kebenaran algoritma, yaitu konkurensi, urutan eksekusi, dan kegagalan pada node, serta urutan pesan dan jaminan pengiriman pada komunikasi. Rincian model ini ada pada materi Model Sistem Terdistribusi.

## Two Generals Problem dan Byzantine Generals Problem

Dua masalah klasik berikut memperlihatkan bahwa koordinasi lewat jaringan tidak selalu dapat diselesaikan, bergantung pada model yang diasumsikan.

Pada Two Generals Problem, dua jenderal mengepung sebuah kota dan hanya akan berhasil jika menyerang serentak. Mereka berkomunikasi melalui kurir, dan kurir dapat ditangkap musuh sehingga pesan tidak sampai. Jenderal A mengirim "serang saat pagi", tetapi A tidak tahu apakah pesan sampai sehingga B harus membalas konfirmasi. B pun tidak tahu apakah konfirmasinya sampai, sehingga A harus mengonfirmasi konfirmasi tersebut, dan seterusnya. Pengirim pesan terakhir selalu ragu, sehingga tidak ada protokol yang menjamin kesepakatan bila kanal dapat kehilangan pesan.

Solusi yang mungkin hanyalah solusi probabilistik. Jika A mengirim $n$ kurir dan peluang satu kurir tertangkap adalah $p$, peluang semua kurir tertangkap adalah $p^n$. Peluang sukses dapat diperbesar dengan menambah kurir, tetapi biayanya ikut bertambah.

> [!example] Contoh
> Hitungan penulis. Dengan peluang tertangkap $p = 0{,}5$ dan $n = 5$ kurir, peluang semua kurir tertangkap adalah $0{,}5^5 = 0{,}03125$. Peluang paling sedikit satu kurir sampai menjadi $1 - 0{,}03125 = 0{,}96875$. Peluang gagal tidak pernah nol, dan pengirim tetap tidak tahu pasti apakah pesannya sampai; yang naik hanya peluangnya.

Byzantine Generals Problem mengubah asumsinya. Ada $n$ jenderal yang harus sepakat kapan menyerang, kurir dapat dipercaya dan penerima dapat mendeteksi sumber pesan, tetapi sebagian jenderal mungkin berkhianat dan mengirim pesan berbeda kepada jenderal yang berbeda. Keputusan memerlukan mayoritas jenderal mengambil keputusan yang sama. Lamport, Shostak, dan Pease membuktikan bahwa dengan $n$ proses, sistem dapat mentoleransi $t$ pengkhianat jika

$$
n \ge 3t + 1
$$

Gambar berikut membandingkan kedua masalah. Panel kanan memperlihatkan contoh slide tentang voting satu putaran yang gagal karena satu pengkhianat mengirim pesan berbeda kepada jenderal yang berbeda.

![Rantai konfirmasi Two Generals Problem dan voting lima jenderal Byzantine dengan satu pengkhianat](diagrams/generals-problems.svg)

> [!example] Contoh
> Dari slide 10 halaman 20. Ada lima jenderal: dua loyal mengirim "serang", dua loyal mengirim "bertahan", dan satu pengkhianat mengirim "serang" kepada dua jenderal pertama tetapi "bertahan" kepada dua lainnya. Jenderal loyal yang memilih serang menghitung tiga suara serang dan dua bertahan, sedangkan jenderal loyal yang memilih bertahan menghitung tiga bertahan dan dua serang. Keputusan mereka berbeda, sehingga voting satu putaran bukan solusi, walaupun $n = 5$ memenuhi $5 \ge 3 \cdot 1 + 1$. Syarat $n \ge 3t + 1$ hanya menyatakan batas minimum; algoritma Byzantine fault tolerance tetap memerlukan pertukaran pesan beberapa putaran.

> [!warning] Miskonsepsi umum
> Two Generals Problem bukan soal pengkhianat. Semua jenderal jujur; masalahnya ada di kanal yang dapat kehilangan pesan. Byzantine Generals Problem justru mengasumsikan kurir dapat dipercaya, dan masalahnya ada di proses yang berperilaku sembarang.

Dari kedua masalah ini slide menarik kesimpulan bahwa solusi bergantung pada model: komunikasi reliable atau unreliable, proses benign atau malicious, serta asumsi timing dan order. Hasilnya dapat berupa solusi probabilistik, bounded solution, atau tidak ada solusi sama sekali. Koordinasi banyak proses tidak mudah karena unexpected failures dan lack of synchronization.

## Alasan membangun sistem terdistribusi

Slide membedakan dua alasan. Alasan pertama adalah inherent distribution: aplikasi memang membutuhkan sharing resource atau penyebaran informasi antarentitas yang tersebar secara geografis, misalnya ATM, ticket reservation, Web, dan games. Alasan kedua adalah distribusi sebagai artefak untuk menyelesaikan masalah tertentu, yaitu fault tolerance, peningkatan rasio performance terhadap biaya, dan peningkatan quality of service (QoS). Contoh alasan kedua adalah replicated server.

Replicated server menggabungkan ketiga manfaat alasan kedua. Satu server yang gagal dapat digantikan replika lain sehingga layanan tetap tersedia, beban dapat dibagi ke beberapa replika sehingga kinerja naik dengan biaya mesin komoditas, dan replika yang dekat dengan pengguna dapat memperkecil latency.

Kesulitan membangun sistem seperti ini berasal dari tiga sumber: konkurensi dalam penanganan akses bersama, sinkronisasi terkait timing tanpa jam global, dan failures karena banyaknya komponen yang dapat gagal sendiri-sendiri.

## Goals sistem terdistribusi

Slide menyebut empat goals: making resources available, distribution transparency, openness, dan scalability. Goal pertama adalah alasan dasar sistem terdistribusi, sehingga bagian ini membahas tiga goals lainnya.

### Distribution transparency

Distribution transparency berarti menyembunyikan dari pengguna dan aplikasi bahwa proses dan resource tersebar pada banyak komputer. Slide membagi transparency menjadi tujuh jenis.

| Transparency | Yang disembunyikan |
| --- | --- |
| Access | Perbedaan representasi data dan mekanisme pemanggilan. |
| Location | Lokasi sebuah objek. |
| Migration | Kemampuan sistem memindahkan lokasi objek, disembunyikan dari objek itu sendiri. |
| Relocation | Kemampuan sistem memindahkan objek yang sedang terikat (bound) dengan client, disembunyikan dari client. |
| Replication | Fakta bahwa objek atau state-nya direplikasi dan replikanya berada di lokasi berbeda. |
| Concurrency | Koordinasi aktivitas antarobjek untuk mencapai konsistensi pada tingkat yang lebih tinggi. |
| Failure | Kegagalan dan pemulihan objek. |

Perbedaan location, migration, dan relocation perlu dibaca dengan teliti. Location transparency hanya menyembunyikan di mana objek berada. Migration transparency menyembunyikan perpindahan dari objek yang dipindahkan, sedangkan relocation transparency menyembunyikan perpindahan dari client yang sedang memakai objek tersebut, misalnya pengguna ponsel yang berpindah access point tanpa koneksinya terputus.

Transparency penuh justru berlebihan. Pengguna dapat berada di lokasi berbeda sehingga perbedaan waktu dan jarak memang perlu terlihat. Menyembunyikan kegagalan sepenuhnya tidak mungkin, karena sistem tidak dapat membedakan node yang gagal dari node yang lambat, dan tidak dapat memastikan apakah sebuah operasi sudah berhasil sebelum crash. Selain itu, transparency penuh menuntut biaya kinerja yang besar.

> [!warning] Miskonsepsi umum
> Anggapan yang keliru adalah bahwa sistem terdistribusi yang baik harus menyembunyikan semua aspek distribusi. Full distribution transparency berlebihan: kegagalan tidak dapat disembunyikan sepenuhnya karena kegagalan dan kelambatan tidak dapat dibedakan, dan upaya menyembunyikannya menurunkan kinerja.

### Openness

Openness berarti sistem mematuhi interface yang terdefinisi dengan baik, mendukung portability, dan mudah berinteroperasi dengan sistem lain. Tujuannya adalah membuat sistem terdistribusi independen terhadap heterogenitas hardware, platform, dan bahasa pemrograman.

### Scalability

Istilah scalability sering dipakai berlebihan, sehingga slide membaginya menjadi tiga dimensi: size scalability (jumlah pengguna atau proses), geographical scalability (jarak maksimum antarnode), dan administrative scalability (jumlah domain administratif). Tiga teknik dipakai untuk mencapainya.

1. Hide communication latency, yaitu memakai komunikasi asinkron dan handler terpisah untuk respons yang datang. Tidak semua aplikasi cocok dengan model ini.
2. Distribution, yaitu mempartisi data dan komputasi ke banyak mesin, memindahkan komputasi ke client (misalnya JavaScript atau applet), dan mendesentralisasi data seperti pada DNS.
3. Replication dan caching, misalnya replicated file server, web cache, web mirror, dan file cache.

![Tiga dimensi skalabilitas dan tiga teknik untuk mencapainya](diagrams/scalability.svg)

## Fallacies dalam membangun aplikasi terdistribusi

Delapan fallacies dari Peter Deutsch adalah asumsi keliru yang sering dibuat pengembang ketika pertama kali membangun aplikasi terdistribusi. Setiap asumsi terasa wajar pada program satu mesin, tetapi menjadi sumber bug ketika program berjalan di atas jaringan. Kolom kedua tabel berikut memberi contoh kesalahan pengembang yang lahir dari asumsi tersebut.

| Fallacy | Contoh kesalahan dan kenyataannya |
| --- | --- |
| The network is reliable | Kode memanggil layanan remote tanpa timeout atau retry. Switch memiliki MTBF lebih dari 50.000 jam, tetapi aplikasi mission critical berjalan 24x7 dan tetap terganggu oleh listrik padam, kesalahan manusia, burst, faktor eksternal, dan serangan DDoS. |
| The network is secure | Data dikirim tanpa enkripsi atau autentikasi, padahal serangan Internet terus bertumbuh. |
| The network is homogeneous | Pengembang mengasumsikan semua node memakai OS, format data, atau protokol yang sama. |
| Topology doesn't change | Alamat server ditulis langsung di kode (hard-coded), padahal topologi terus berubah. |
| Latency is zero | Layanan remote dipanggil berkali-kali dalam loop seolah-olah pemanggilan lokal. |
| Bandwidth is infinite | Data besar dikirim tanpa kompresi atau paging. |
| Transport cost is zero | Biaya serialisasi dan biaya infrastruktur jaringan diabaikan. |
| There is one administrator | Pengembang mengasumsikan satu pihak dapat mengubah konfigurasi semua node. |

> [!example] Contoh
> Contoh penulis untuk fallacy "the network is reliable". Sebuah aplikasi mengirim permintaan transfer dana ke server lain dan menganggap permintaan pasti sampai. Ketika jaringan putus setelah server menjalankan transfer tetapi sebelum balasan sampai, client mengirim ulang permintaan dan transfer terjadi dua kali. Aplikasi yang benar harus menganggap pesan dapat hilang dan merancang operasi agar aman diulang; topik ini muncul lagi sebagai semantik RPC pada materi Komunikasi dan RPC.

Soal terkait: Latihan Pengantar Sistem Terdistribusi pada Peta Soal.
