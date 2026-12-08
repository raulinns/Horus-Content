---
title: Arsitektur Sistem Terdistribusi
---

## Gambaran besar

Setelah model sistem menetapkan asumsi tentang node dan jaringan, pertanyaan berikutnya adalah bagaimana komponen perangkat lunak disusun di atas node-node tersebut. Arsitektur menjawab pertanyaan itu. Ralph Johnson menyebut arsitektur sebagai "the important stuff", sedangkan IEEE mendefinisikannya sebagai konsep tingkat tertinggi sebuah sistem dalam lingkungannya: organisasi komponen penting yang berinteraksi melalui interface, dan setiap komponen tersusun atas komponen serta interface yang lebih kecil.

Materi ini mengikuti urutan slide: anatomi aplikasi terdistribusi, API, architecture style, centralized architecture (client-server, application layering, multi-tier, service-based, event-driven), decentralized architecture (peer-to-peer), lalu hybrid architecture.

## Aplikasi terdistribusi dan anatominya

Aplikasi terdistribusi terdiri atas banyak proses yang berjalan pada satu atau lebih node. Proses-proses itu berkomunikasi di atas infrastruktur tertentu, seperti socket, TCP, UDP, HTTP, atau WebSocket, dan dapat berjalan pada lingkungan yang heterogen: mobile, Linux, Windows, Internet, atau LAN, serta dikembangkan dengan bahasa berbeda seperti Python, C, dan JavaScript.

Slide menyebut lima hal yang perlu diperhatikan saat merancang aplikasi seperti ini.

| Aspek | Pertanyaan yang dijawab |
| --- | --- |
| Komunikasi | Bagaimana data, request, dan response dikirim antarnode. Library dan framework menyembunyikan detail, tetapi abstraksinya dapat bocor (leaky abstraction), sehingga stack komunikasi tetap perlu dipahami. |
| Koordinasi | Siapa melakukan apa, dan apa yang terjadi jika sebuah node gagal. |
| Skalabilitas | Seberapa efisien sistem menangani beban, diukur dengan throughput dan latency atau response time. |
| Resiliensi | Apakah sistem tetap beroperasi meskipun terjadi kegagalan. |
| Operations | Bagaimana sistem dikelola dari development, testing, deployment, sampai maintenance. |

Sistem terdistribusi dapat dilihat dari tiga sudut. Secara fisik, sistem adalah sekumpulan mesin yang terhubung jaringan. Saat run-time, sistem adalah sejumlah proses perangkat lunak yang berkomunikasi melalui interprocess communication (IPC), misalnya HTTP. Dari sudut implementasi, sistem adalah sekumpulan komponen loosely coupled yang dapat di-deploy dan di-scale secara independen, yang disebut services.

Sebuah service mengimplementasikan bagian tertentu dari kapabilitas sistem. Di dalamnya terdapat business logic yang menyediakan interface untuk berkomunikasi dengan komponen lain. Interface dapat bersifat inbound, misalnya API yang dipanggil komponen lain, atau outbound, yaitu pemanggilan API yang dilakukan service tersebut. Interface diakses melalui adapter, misalnya HTTP controller untuk service interface, Kafka producer untuk messaging interface, dan SQL adapter untuk repository interface.

## API dan komunikasi sinkron

Service menyediakan layanannya sebagai interface yang diakses melalui adapter. Komunikasi dapat bersifat direct, yaitu client mengirim request dan server membalas response, atau indirect melalui broker. Pesan request dan response berisi data yang di-serialisasi dalam format yang language-agnostic.

Ketika client mengirim request lalu terblok menunggu response, komunikasinya disebut synchronous communication. Cara ini tidak efisien karena memblokir thread yang sebenarnya dapat mengerjakan aktivitas lain. Teknologi yang sering dipakai untuk komunikasi sinkron adalah gRPC, REST, dan GraphQL.

## Architecture style

Architecture style menentukan cara membagi tanggung jawab menjadi komponen dan mendistribusikannya ke mesin yang berbeda. Slide membahas empat style dalam dua pasangan.

Pasangan pertama membagi tanggung jawab. Layered style menyusun komponen dalam lapisan: layer $N$ hanya memanggil layer di bawahnya, request mengalir ke bawah dan response mengalir ke atas, sehingga cocok untuk sistem client-server. Object-based style memperlakukan setiap komponen sebagai objek yang saling memanggil method melalui remote method call, sehingga cocok untuk distributed object system.

Pasangan kedua memisahkan proses dalam ruang dan waktu. Publish/subscribe memisahkan proses dalam ruang (decouple in space): komponen mem-publish event ke event bus tanpa mengetahui siapa penerimanya, dan event bus mengantarkan event ke komponen yang berlangganan. Shared data space memisahkan proses dalam ruang dan waktu (decouple in space and time): komponen menaruh data ke ruang data persisten bersama, dan komponen lain dapat mengambilnya kemudian, bahkan ketika pengirimnya sudah tidak aktif.

![Empat architecture style: layered, object-based, publish/subscribe, dan shared data space](diagrams/architecture-styles.svg)

> [!warning] Miskonsepsi umum
> Publish/subscribe sering dianggap sama dengan shared data space karena keduanya tidak mengharuskan pengirim mengenal penerima. Perbedaannya ada pada waktu: pada publish/subscribe yang dibahas slide, event diantarkan kepada subscriber yang aktif saat event terjadi, sedangkan pada shared data space data tersimpan persisten sehingga penerima boleh mengambilnya jauh setelah pengirim selesai.

## Centralized architecture

### Model client-server

Model client-server dasar membedakan proses yang memberikan layanan (server) dan proses yang memakai layanan (client). Client dan server dapat berada di mesin yang berbeda dan berinteraksi dengan model request/reply: client mengirim request, menunggu hasil, lalu server menyediakan layanan dan mengirim reply.

Server juga dapat dibedakan menurut state yang disimpannya, yaitu stateless atau stateful; pembedaan ini muncul lagi pada materi Distributed File System. Stateless server tidak menyimpan informasi tentang client di antara request, sehingga setiap request harus membawa semua informasi yang diperlukan; contohnya web server HTTP dan NFS versi lama. Stateful server menyimpan informasi tentang client, misalnya file yang sedang dibuka atau isi cache client; contohnya AFS yang mencatat callback promise. Stateless server lebih mudah pulih dari crash karena tidak ada state yang hilang, sedangkan stateful server dapat lebih efisien tetapi harus memulihkan state setelah crash.

### Application layering

Pandangan tradisional membagi aplikasi menjadi tiga layer: UI layer, processing layer, dan data layer. Model ini sering dipakai pada distributed information system yang memakai teknologi basis data. Slide memberi contoh search engine: user interface mengirim keyword expression ke query generator pada processing level, query generator mengirim database query ke basis data halaman web pada data level, ranking algorithm mengurutkan judul halaman beserta meta-information, lalu HTML generator membuat halaman berisi daftar hasil untuk user interface.

### Multi-tiered architecture

Ketiga layer tersebut dapat ditempatkan pada mesin yang berbeda. Single-tiered adalah konfigurasi dumb terminal dan mainframe, two-tiered adalah konfigurasi client dengan satu server, dan three-tiered menempatkan setiap layer pada mesin terpisah. Konfigurasi two-tiered sendiri memiliki lima variasi pembagian antara client machine dan server machine.

![Lima variasi pembagian user interface, application, dan database antara client dan server](diagrams/multitier-splits.svg)

Dari variasi (a) ke (e), semakin banyak pekerjaan yang dipindahkan ke client. Variasi (a) dan (b) menghasilkan thin client yang mudah dikelola karena logika ada di server, sedangkan variasi (d) dan (e) menghasilkan fat client yang mengurangi beban server tetapi lebih sulit diperbarui dan diamankan.

### Service-based architecture

Service-based architecture mengelompokkan service berdasarkan domain. Topologi dasarnya terdiri atas satu user interface, beberapa domain service yang masing-masing berisi beberapa komponen, dan sering kali satu shared database. Akses ke service umumnya melalui REST, RPC (gRPC), atau SOAP, dan sering memakai lapisan perantara berupa API gateway.

Topologi ini memiliki beberapa variasi. User interface dapat berupa satu UI monolitik, satu UI per domain, atau satu UI per service. Basis data dapat berupa satu basis data bersama, sebagian service memiliki basis data sendiri, atau setiap service memiliki basis data sendiri. Lapisan API (proxy atau gateway) dapat ditambahkan di antara user interface dan domain service.

### Event-driven architecture

Event-driven architecture membandingkan dua model. Pada request-based model, sebuah request orchestrator menerima request dan mengarahkannya ke request processor secara deterministik. Pada event-based model dengan broker topology, initiating event masuk ke event channel, event processor yang berlangganan memprosesnya, lalu event processor dapat mengirim processing event baru ke channel lain sehingga alur kerja terbentuk dari rangkaian event.

| Kelebihan dibanding request-based | Trade-off |
| --- | --- |
| Respons lebih baik terhadap konten pengguna yang dinamis | Hanya mendukung eventual consistency |
| Scalability dan elasticity lebih baik | Kendali atas alur pemrosesan berkurang |
| Agility dan change management lebih baik | Hasil alur event kurang pasti |
| Adaptability dan extensibility lebih baik | Sulit diuji dan di-debug |
| Responsiveness dan performance lebih baik | |
| Pengambilan keputusan real-time lebih baik | |
| Reaksi terhadap situational awareness lebih baik | |

Keunggulan responsiveness berasal dari komunikasi asinkron. Gambar berikut memakai angka slide: consumer membutuhkan 3000 ms untuk memproses sebuah event.

![Producer sinkron menunggu 3100 ms, sedangkan producer asinkron selesai dalam 25 ms](diagrams/sync-async-event.svg)

> [!example] Contoh
> Dari slide 12 halaman 23. Pada komunikasi sinkron, producer mengirim request REST (50 ms), menunggu consumer memproses (3000 ms), lalu menerima balasan (50 ms), sehingga waktu respons producer adalah $50 + 3000 + 50 = 3100$ ms. Pada komunikasi asinkron, producer hanya menaruh event ke antrean dalam 25 ms lalu melanjutkan pekerjaan. Pemrosesan 3000 ms tetap terjadi, tetapi tidak lagi ditunggu producer.

## Decentralized architecture: peer-to-peer

Peer-to-peer (P2P) system banyak dipakai dalam berbagai aplikasi. Pada sistem P2P, setiap node (peer) dapat berperan sebagai client sekaligus server, dan jaringannya membentuk overlay network: ketetanggaan antarnode ditentukan oleh aplikasi, bukan oleh struktur fisik jaringan. Slide membagi P2P menjadi tiga jenis.

| Jenis | Organisasi | Pencarian |
| --- | --- | --- |
| Structured P2P | Node tersusun mengikuti struktur data terdistribusi tertentu, misalnya ring, dan setiap node bertanggung jawab atas rentang key berdasarkan ID-nya. | Deterministik: sistem tahu node mana yang memegang key, misalnya Chord. |
| Unstructured P2P | Node memilih tetangga secara acak. | Flooding atau random walk, karena data dapat berada di mana saja. |
| Hybrid P2P | Sebagian node memiliki fungsi khusus sesuai aturan tertentu, misalnya superpeer. | Melalui node khusus yang memegang index. |

Prinsip desain yang umum dipakai pada sistem P2P adalah role symmetry (setiap peer dapat berperan sebagai client sekaligus server), resource sharing (peer berbagi resource seperti storage dan bandwidth), self-organization (overlay terbentuk dan memperbaiki diri tanpa koordinator pusat), resilience (sistem tetap berjalan ketika sebagian peer keluar), dan scalability (kapasitas bertambah seiring bertambahnya peer).

### Structured P2P

Pada structured P2P, node diorganisasi berdasarkan model tertentu, misalnya ring, dan setiap node bertanggung jawab atas data berdasarkan ID-nya. Sistem menyediakan mekanisme untuk mencari node yang menyimpan sebuah key. Contoh slide memakai ring 16 posisi dengan node aktif 1, 4, 7, 12, dan 15; setiap key disimpan di node aktif pertama yang ID-nya lebih besar atau sama dengan key tersebut. Contoh lain mengorganisasi node dalam ruang $d$ dimensi, dan ketika node baru bergabung, sebuah region dibelah menjadi dua. Mekanisme pencarian keduanya, yaitu Chord dan CAN, dibahas pada materi Naming.

### Unstructured P2P

Banyak unstructured P2P system berusaha mempertahankan random graph. Setiap peer menyimpan partial view berisi $c$ node lain, lalu secara berkala memilih sebuah node $Q$ dari partial view-nya untuk bertukar informasi dan bertukar anggota partial view. Bergantung pada cara pertukarannya, keacakan dan robustness jaringan dapat dipertahankan.

Topology management memisahkan dua lapisan. Lapisan bawah memelihara random partial view dan memasok node acak ke lapisan atas, sedangkan lapisan atas selektif dalam memilih node yang dipertahankan sebagai tetangga sehingga dapat membentuk overlay yang terstruktur.

### Superpeer

Pencarian pada unstructured P2P cenderung boros karena query disebar ke banyak tetangga. Superpeer mengatasi hal ini dengan memberi peran khusus kepada sebagian peer: memelihara index untuk pencarian, memantau keadaan jaringan, dan membantu membangun koneksi. Setiap regular peer terhubung ke satu superpeer, dan superpeer saling terhubung membentuk superpeer network.

Kriteria yang umum dipakai untuk mengangkat sebuah node menjadi superpeer adalah kapasitas resource yang besar (bandwidth, CPU, dan storage), uptime yang panjang dan stabil, serta konektivitas yang baik, misalnya alamat publik yang tidak berada di balik NAT. Peer dengan sifat seperti itu tidak cepat keluar dari jaringan, sehingga index yang disimpannya tetap berguna.

![Structured ring 16 posisi, unstructured random graph, dan superpeer network](diagrams/p2p-overlays.svg)

> [!warning] Miskonsepsi umum
> Superpeer tidak membuat sistem kembali menjadi client-server murni. Data tetap dipertukarkan langsung antarpeer; superpeer hanya membantu fungsi kontrol seperti index dan pencarian. Jika sebuah superpeer gagal, regular peer di bawahnya cukup bergabung ke superpeer lain.

> [!example] Contoh
> Contoh penulis. Pada unstructured P2P tanpa superpeer, query sebuah peer dapat disebar ke puluhan tetangga, lalu ke tetangga dari tetangga, sehingga satu pencarian menghasilkan ratusan pesan. Dengan superpeer, regular peer cukup mengirim satu query ke superpeer-nya. Superpeer memeriksa index milik peer-peer di bawahnya dan hanya meneruskan query ke sesama superpeer, sehingga lalu lintas pencarian tidak membebani peer kecil.

## Hybrid architecture

Hybrid architecture menggabungkan client-server dan P2P. Contoh pertama adalah edge-server architecture yang sering dipakai content delivery network (CDN): content provider mendistribusikan konten ke edge server di dekat ISP dan enterprise network, sehingga client mengambil konten dari edge server terdekat.

Contoh kedua adalah BitTorrent. Bagian pencarian berjalan secara client-server: client mencari file pada halaman web, mendapat berkas .torrent dari file server, lalu mendapat daftar node yang menyimpan file dari tracker. Setelah itu client bergabung dengan swarm: client mengambil chunk file secara paralel dari banyak node sambil membagikan chunk yang sudah dimilikinya kepada node lain.

![Alur lookup BitTorrent dari web server, file server, dan tracker sampai swarm](diagrams/bittorrent.svg)

Soal terkait: Latihan Arsitektur Sistem Terdistribusi pada Peta Soal.
