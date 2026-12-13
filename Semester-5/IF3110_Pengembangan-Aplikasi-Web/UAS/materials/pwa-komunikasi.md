---
title: Progressive Web App dan Teknik Komunikasi
mode: pola-ujian
---

## Konsep Progressive Web App

Masalah awal yang dijawab PWA berasal dari empat harapan pengguna. Pengguna ingin aplikasi dapat dipasang sebagai ikon di layar utama atau desktop, terbuka seketika walaupun jaringan lambat, tetap bekerja di kereta, ruang bawah tanah, atau Wi-Fi kampus yang lemah, serta menampilkan informasi baru tanpa perlu menekan refresh. Aplikasi web biasa tidak memenuhi keempat harapan itu karena setiap pembukaan halaman bergantung pada jaringan.

Progressive Web App menjawab masalah tersebut dengan menggabungkan keunggulan web dan keunggulan aplikasi native. PWA tetap sebuah aplikasi web yang berguna sejak kunjungan pertama di tab browser, tetapi PWA "menyamar" sebagai aplikasi mobile native melalui ikon di layar utama, desain responsif, waktu muat cepat, dan fungsi offline. Dengan kata lain, PWA bukan teknologi tunggal; PWA adalah sekumpulan teknik yang ditambahkan secara bertahap pada aplikasi web.

Tujuan PWA dirumuskan dalam tiga kata. Reliable berarti aplikasi termuat seketika dan tidak pernah menampilkan "downasaur" (dinosaurus tanda offline pada Chrome), bahkan pada jaringan yang tidak pasti. Fast berarti aplikasi merespons interaksi dengan cepat, dengan animasi halus dan scrolling yang tidak tersendat (janky). Engaging berarti aplikasi terasa seperti aplikasi alami di perangkat dengan pengalaman yang imersif.

Ketiga tujuan itu diturunkan menjadi delapan karakteristik. Tabel berikut memasangkan setiap karakteristik dengan teknik yang mewujudkannya, karena soal ujian biasanya menguji pasangan ini.

| Karakteristik | Makna | Teknik pendukung |
| --- | --- | --- |
| Progressive | Bekerja untuk setiap pengguna, apa pun browsernya | Progressive enhancement: fitur tambahan aktif hanya bila didukung |
| Responsive | Pas di setiap form factor: desktop, mobile, tablet | CSS responsif |
| Connectivity independent | Bekerja offline atau pada "Lie-Fi" (koneksi yang tampak tersambung tetapi tidak berfungsi) | Service worker dan Cache API |
| Fresh | Selalu mutakhir | Proses update service worker |
| App like | Terasa seperti aplikasi | App-shell model: kerangka antarmuka di-cache, konten diisi kemudian |
| Re-engageable | Mudah mengajak pengguna kembali | Push notification |
| Installable | Dapat disimpan di layar utama tanpa app store | Web app manifest |
| Safe | Disajikan lewat HTTPS agar tidak disadap dan tidak diubah | HTTPS (juga syarat service worker) |

Tabel tersebut menunjukkan bahwa sebagian besar karakteristik bertumpu pada dua komponen, yaitu web app manifest untuk aspek "terpasang seperti aplikasi" dan service worker untuk aspek offline, mutakhir, serta notifikasi. Kedua komponen itu dibahas pada dua bagian berikutnya.

## Web App Manifest dan Display Mode

Karakteristik installable memerlukan cara bagi browser untuk mengetahui identitas aplikasi. Web app manifest adalah berkas JSON sederhana yang memberi tahu browser cara menampilkan aplikasi saat dibuka dari layar utama. Manifest mengatur splash screen, warna tema, dan bahkan URL yang dibuka. Dengan manifest, pengguna dapat menyimpan bookmark situs ke layar utama perangkat, dan situs yang dibuka dengan cara itu memperoleh empat sifat: situs memiliki ikon dan nama unik sehingga mudah dibedakan dari situs lain; situs menampilkan sesuatu selama sumber daya diunduh atau dipulihkan dari cache; situs memberi karakteristik tampilan bawaan kepada browser agar transisi tidak terlalu mendadak; dan semua itu dicapai hanya melalui metadata dalam sebuah berkas teks.

Pemasangan manifest terdiri atas dua langkah. Pengembang menambahkan berkas `manifest.webmanifest` ke direktori aplikasi, lalu menautkannya dari `index.html` agar browser mengetahui lokasinya.

```html
<link rel="manifest" href="/manifest.webmanifest">
```

Manifest pada slide memakai contoh aplikasi kelas.

Setiap field pada contoh tersebut memiliki peran yang berbeda. Field `name` adalah nama lengkap aplikasi, sedangkan `short_name` dipakai bila ruang terbatas, misalnya di bawah ikon layar utama. Field `start_url` adalah URL yang dibuka saat ikon ditekan; parameter `?source=pwa` membantu analitik membedakan kunjungan dari ikon terpasang. Field `scope` membatasi URL yang dianggap bagian aplikasi; navigasi di luar scope dibuka seperti situs biasa. Field `theme_color` mewarnai elemen antarmuka sistem seperti status bar, sedangkan `background_color` menjadi warna splash screen sebelum halaman selesai dimuat. Field `icons` memberi beberapa ukuran ikon agar perangkat dapat memilih ukuran yang paling sesuai.

Field `display` menentukan seberapa banyak antarmuka browser yang tetap terlihat. Slide membedakan empat display mode berikut.

| Mode | Yang dilihat pengguna | Cocok untuk |
| --- | --- | --- |
| `fullscreen` | Seluruh layar, tanpa antarmuka browser dan tanpa status bar | Game, video, kios |
| `standalone` | Jendela sendiri seperti aplikasi native, tanpa address bar | Sebagian besar PWA |
| `minimal-ui` | Jendela sendiri dengan sedikit kontrol navigasi (back, reload) | Aplikasi yang membutuhkan back atau reload |
| `browser` | Tab browser biasa (nilai bawaan) | Situs web biasa |

Urutan tabel bergerak dari antarmuka browser paling sedikit ke paling banyak. Pada tangkapan layar slide, mode standalone masih menampilkan status bar dan navigation bar Android tetapi tanpa toolbar browser, mode minimal UI menambahkan toolbar kecil berisi judul dan URL, sedangkan mode fullscreen menghilangkan status bar dan navigation bar sehingga seluruh layar menjadi milik aplikasi.

## Service Worker

Karakteristik connectivity independent membutuhkan komponen yang tetap dapat menjawab request ketika jaringan tidak tersedia. Service worker adalah script yang dijalankan browser di latar (background), terpisah dari halaman web, sehingga membuka jalan bagi fitur yang tidak memerlukan halaman atau interaksi pengguna. Slide menggambarkan service worker sebagai client-side proxy yang ditulis dalam JavaScript: tanpa service worker, halaman berbicara langsung dengan web server; dengan service worker, setiap request halaman melewati service worker terlebih dahulu sebelum diteruskan ke web server. Selain request jaringan, service worker juga menangani push dan background sync.

Posisi sebagai proxy di latar menghasilkan enam sifat yang paling sering diuji.

- Service worker tidak dapat mengakses DOM secara langsung. Satu-satunya cara berkomunikasi dengan halaman adalah `postMessage`, lalu halaman sendiri yang mengubah DOM.
- Service worker dapat "membajak" (hijack) request jaringan sehingga pengembang memegang kendali penuh atas respons yang diberikan.
- Service worker dihentikan saat idle dan dinyalakan kembali bila diperlukan, sehingga service worker tidak selalu berjalan.
- Karena dapat dihentikan kapan saja, service worker tidak boleh menyimpan state di variabel global; data persisten disimpan di IndexedDB atau penyimpanan serupa.
- Service worker dapat membuat request dan menyimpan responsnya di cache untuk performa yang lebih baik dan pemakaian jaringan yang lebih rendah.
- Service worker banyak memakai promise karena hampir semua operasinya (cache, fetch) asinkron.

Untuk menjawab UAS 2020/2021 Bagian A no. 39, service worker perlu dikenali sebagai salah satu bentuk worker pada platform web, sama seperti Web Worker: keduanya berjalan di thread terpisah dari main thread dan tidak memiliki akses DOM. Web Worker biasa terikat pada satu halaman, sedangkan service worker terikat pada scope URL, dapat melayani banyak tab, dan dapat dibangunkan oleh event. Browser juga hanya mengizinkan service worker pada HTTPS, kecuali `localhost` saat pengembangan.

### Registrasi

Pada kode slide, halaman memeriksa `'serviceWorker' in navigator` sebelum mendaftarkan service worker. Pemeriksaan ini menerapkan karakteristik progressive: browser lama tetap menjalankan aplikasi, hanya tanpa fitur offline. Pendaftaran dilakukan setelah event `load` agar tidak memperlambat pemuatan halaman pertama.

Nilai `reg.scope` yang dicetak adalah rentang URL yang dikendalikan service worker. Secara bawaan, scope sama dengan direktori tempat `sw.js` berada, sehingga `/sw.js` mengendalikan seluruh situs.

### Siklus hidup

Setelah registrasi, service worker melewati beberapa state yang digambarkan diagram berikut. Diagram ini menjawab pertanyaan yang sulit dijawab teks: kapan service worker sebenarnya berjalan dan kapan ia berhenti.

![Siklus hidup service worker dari registrasi, install, activate, idle, sampai fetch atau terminated](diagrams/pwa-komunikasi-siklus-service-worker.svg)

Diagram tersebut dibaca dari atas ke bawah. Halaman tanpa service worker memanggil `register`, lalu service worker masuk ke state Installing dan menjalankan event `install`; bila install gagal, service worker berakhir di Error dan tidak pernah aktif. Bila install berhasil, service worker menjadi Activated dan menjalankan event `activate`, lalu berada di Idle. Dari Idle, service worker hanya bergerak karena event: request halaman atau `postMessage` membawanya ke Fetch / Message lalu kembali ke Idle, sedangkan idle yang lama membuat browser menghentikannya (Terminated) sampai event berikutnya menyalakannya lagi.

Pada kode `sw.js` di slide, event install menyimpan gambar ke cache dan event fetch dapat mengganti respons request dengan aset dari cache.

Tiga detail pada kode tersebut menjelaskan perilaku siklus hidup. Pertama, `event.waitUntil` menahan state Installing sampai promise caching selesai; bila promise gagal, install dianggap gagal. Kedua, event `activate` adalah tempat yang tepat untuk menghapus cache versi lama, karena pada saat itu versi baru sudah siap mengambil alih. Ketiga, `event.respondWith` mengganti respons jaringan dengan respons pilihan service worker; inilah wujud nyata "membajak" request, dan request yang tidak dijawab dengan `respondWith` diteruskan ke jaringan seperti biasa.

## Cache API dan Caching Strategy

Service worker dapat mencegat request, tetapi service worker memerlukan tempat untuk menyimpan respons. Cache API menyimpan pasangan request jaringan dan responsnya untuk dipakai ulang. Cache API tersedia baik di halaman web maupun di service worker melalui objek global `caches`. Di dalam service worker, event `fetch` memberi kesempatan untuk memutuskan apakah respons diambil dari cache atau dari jaringan. Keputusan itu berguna karena HTML, CSS, JavaScript, dan gambar yang tersimpan di cache membuat aplikasi termuat lebih cepat dan tetap dapat dipakai saat offline.

Kode slide menerapkan pola paling dasar: hanya request `GET` yang di-cache, respons dari cache dipakai bila ada, dan respons jaringan yang berhasil disalin ke cache.

Dua baris pada kode tersebut sering ditanyakan. Baris `if (request.method !== 'GET') return;` ada karena request `POST`, `PUT`, atau `DELETE` mengubah data di server, sehingga menjawabnya dari cache akan memalsukan hasil operasi. Baris `response.clone()` ada karena body respons hanya dapat dibaca sekali; satu salinan disimpan ke cache dan salinan lain dikirim ke halaman.

### Strategi caching

Pola pada kode slide hanyalah satu dari beberapa cara menjawab request. Slide mendaftar sembilan strategi: cache only, network only, cache falling back to network, network falling back to cache, stale-while-revalidate, cache and network race, cache then network, generic fallback, dan SW push notification flow. Empat di antaranya dibahas rinci dan digambarkan berdampingan pada diagram berikut, karena perbedaan keempatnya terletak pada urutan langkah, bukan pada definisinya.

![Empat strategi caching: cache first, network first, stale-while-revalidate, dan cache only sebagai diagram urutan](diagrams/pwa-komunikasi-strategi-cache.svg)

Strategi cache first, network fallback memuat aset lokal dari cache (HTML, CSS, gambar, font). Bila konten tidak ada di cache, service worker mengambil respons dari jaringan, mengirimkannya ke halaman, dan menyimpan salinannya. Strategi ini paling cocok untuk sumber daya yang sangat kecil kemungkinannya berubah, misalnya gambar statis.

Strategi network first, cache fallback memeriksa jaringan terlebih dahulu dan, bila berhasil, mengirim data terkini ke halaman. Bila request jaringan gagal, service worker mengembalikan entri dari cache. Strategi ini cocok untuk sumber daya yang lebih penting mutakhir daripada cepat, tetapi salinan lama tetap lebih baik daripada pesan error ketika jaringan mati, misalnya daftar pengumuman.

Strategi stale-while-revalidate menjawab request secepat mungkin dengan respons dari cache, lalu memakai jaringan untuk memperbarui cache di latar. Bila sumber daya belum ada di cache, strategi ini jatuh ke request jaringan. Strategi ini umum dipakai ketika versi paling baru tidak vital, misalnya avatar atau daftar kategori; konsekuensinya, pengguna melihat versi lama pada kunjungan ini dan versi baru pada kunjungan berikutnya.

Strategi cache only menjawab request hanya dari cache, dan service worker tidak pernah beralih ke jaringan. Sumber daya yang diperlukan di-pre-cache pada event install. Strategi ini cocok untuk sumber daya statis yang terikat pada versi aplikasi, seperti halaman offline, ikon, CSS, dan JavaScript. Slide memberi dua peringatan: bila sumber daya tidak ada di cache, request gagal walaupun pengguna sedang online; dan sumber daya yang diperbarui harus ditambahkan ke cache secara eksplisit karena perubahan di server tidak diambil otomatis.

| Strategi | Sumber pertama | Bila gagal atau tidak ada | Kesegaran data | Cocok untuk |
| --- | --- | --- | --- | --- |
| Cache first | Cache | Jaringan, lalu simpan | Bisa basi | Aset statis yang hampir tidak berubah |
| Network first | Jaringan | Cache | Terbaru bila online | Data yang harus mutakhir |
| Stale-while-revalidate | Cache, sambil update dari jaringan | Jaringan | Tertinggal satu kunjungan | Data yang boleh sedikit basi |
| Cache only | Cache | Gagal | Hanya versi pre-cache | Aset versi aplikasi, halaman offline |

Pola pada tabel menunjukkan satu pertukaran utama: makin awal cache dipakai, makin cepat respons tetapi makin besar peluang data basi. Pemilihan strategi karena itu dilakukan per jenis sumber daya, bukan sekali untuk seluruh aplikasi.

### Offline support dan Workbox

Offline support membuat aplikasi tetap berguna ketika jaringan tidak tersedia atau tidak stabil. Slide menyusun offline support dari enam teknik yang saling melengkapi. Service worker mencegat request dan menerapkan strategi. Cache API menyimpan HTML, CSS, JavaScript, gambar, dan respons terpilih. Pre-caching menyimpan sumber daya inti saat instalasi service worker, sedangkan runtime caching menyimpan sumber daya tambahan ketika pengguna mengaksesnya. IndexedDB menyimpan data aplikasi terstruktur, seperti materi belajar, draf, dan perubahan yang belum terkirim. Synchronization mengirim ulang perubahan tertunda setelah koneksi pulih, memakai Background Sync bila didukung dan mekanisme retry dalam aplikasi sebagai cadangan.

Menulis semua teknik tersebut secara manual rawan kesalahan, sehingga slide memperkenalkan Workbox. Workbox adalah sekumpulan library JavaScript yang menyederhanakan caching dan penanganan request di service worker. Kemampuannya meliputi precaching file inti saat instalasi, runtime caching respons saat pengguna menjelajah (misalnya gambar dan data API), strategi caching siap pakai yang mengatur penggunaan cache, jaringan, atau keduanya, serta background sync yang mengantrekan request gagal dan mengulanginya nanti.

### Penyimpanan sisi klien untuk offline

Untuk menjawab UAS 2020/2021 Bagian A no. 38 dan UAS 2015/2016 Bagian A no. 10, Web Storage perlu dibedakan dari penyimpanan offline lain. `localStorage` bertahan setelah browser ditutup, sedangkan `sessionStorage` hilang ketika tab ditutup. Web Storage menyimpan pasangan key/value berupa string dan berkapasitas lebih besar daripada cookie; isinya tidak dikirim otomatis ke server pada setiap request.

| Penyimpanan | Bentuk data | Dikirim ke server otomatis | Dapat dipakai di service worker | Kegunaan offline |
| --- | --- | --- | --- | --- |
| Cookie | String kecil (sekitar 4 KB) | Ya, pada setiap request | Tidak langsung | Hampir tidak ada; untuk state sesi |
| Web Storage | Key/value string | Tidak | Tidak | Preferensi dan data kecil |
| IndexedDB | Objek terstruktur, asinkron | Tidak | Ya | Draf, data aplikasi, antrean perubahan |
| Cache API | Pasangan request dan respons | Tidak | Ya | Aset dan respons HTTP |

Tabel tersebut memperlihatkan bahwa tidak ada satu pun penyimpanan sisi klien yang otomatis sinkron dengan server. Sinkronisasi selalu menjadi tugas aplikasi, misalnya melalui Background Sync atau request ulang setelah koneksi pulih.

## Kebutuhan Teknik Komunikasi Web

Bagian sebelumnya membuat aplikasi tetap dapat dibuka, tetapi aplikasi juga harus menampilkan informasi baru. HTTP normalnya diprakarsai klien: browser bertanya, server menjawab. Interaksi yang berbeda membutuhkan teknik komunikasi yang berbeda. Pengumuman dan skor pertandingan langsung membutuhkan update dari server; chat dan kolaborasi membutuhkan pertukaran pesan dua arah; panggilan video membutuhkan pertukaran audio dan video langsung. Server tidak dapat begitu saja mengirim pengumuman baru ke halaman yang tidak memintanya, sehingga tanpa teknik tambahan pengguna harus me-refresh halaman untuk melihat update.

Slide merangkum teknik yang tersedia dalam tabel berikut. Kolom "tetap bekerja saat tab ditutup" penting karena hanya satu teknik yang menjawab ya.

| Teknik | Arah komunikasi | Cara update sampai | Bekerja saat tab ditutup | Paling cocok untuk |
| --- | --- | --- | --- | --- |
| Short polling | Klien meminta, server langsung menjawab | Pada pemeriksaan berkala berikutnya | Tidak | Dashboard, pemeriksaan status sesekali |
| Long polling | Klien meminta, server menunggu sebelum menjawab | Segera setelah data ada; klien menyambung ulang setiap respons | Tidak | Update jarang, fallback kompatibilitas |
| SSE | Server ke klien | Aliran event kontinu | Tidak | Live feed, progres, streaming teks AI |
| WebSocket | Klien dan server dua arah | Pesan langsung lewat koneksi persisten | Tidak | Chat, editing kolaboratif, game multiplayer |
| Web Push | Server ke browser melalui push service | Berbasis event; waktu tiba dapat bervariasi | Ya (bergantung dukungan browser dan izin) | Notifikasi, pengingat, re-engagement |
| WebRTC | Peer to peer, dengan relay bila perlu | Media atau data langsung | Tidak | Panggilan video, berbagi layar, transfer data antar-peer |

Pola tabel dapat dibaca menurut arah. Short polling dan long polling tetap memakai request biasa dari klien, sehingga keduanya bekerja di mana saja HTTP bekerja. SSE dan Web Push hanya mengalirkan data dari server ke klien, sedangkan WebSocket dan WebRTC mengalirkan data dua arah. WebRTC dibahas tersendiri pada Materi [WebRTC](webrtc.md). Perbedaan pola pesan keempat teknik berbasis koneksi halaman terlihat paling jelas pada lajur waktu berikut.

![Lajur waktu pesan antara browser dan server untuk short polling, long polling, SSE, dan WebSocket](diagrams/pwa-komunikasi-timeline-komunikasi.svg)

Lajur waktu tersebut memperlihatkan dua hal sekaligus. Pertama, jumlah request: short polling mengirim request terus-menerus walaupun jawabannya kosong, long polling mengirim request baru hanya setelah ada jawaban, sedangkan SSE dan WebSocket hanya membuka koneksi sekali. Kedua, arah: hanya WebSocket yang memiliki panah dari browser ke server setelah koneksi terbentuk.

## Short Polling

Teknik paling sederhana untuk mendapatkan update adalah bertanya berulang-ulang. Pada short polling, browser meminta update secara berkala, misalnya setiap lima detik. Server menjawab segera, baik dengan record baru maupun dengan hasil kosong. Browser memperbarui antarmuka, menunggu, lalu mengirim request berikutnya.

Short polling cocok untuk tiga jenis kebutuhan. Kebutuhan pertama adalah update berkala, seperti pengumuman, dashboard, dan pemeriksaan status pesanan. Kebutuhan kedua adalah data yang jarang berubah, ketika delay beberapa detik masih dapat diterima. Kebutuhan ketiga adalah aplikasi sederhana yang ingin memakai ulang endpoint HTTP yang sudah ada tanpa mengelola request yang menunggu atau stream.

Kesederhanaan itu dibayar dengan empat trade-off. Data baru tidak terlihat sampai request berikutnya (update delay). Klien terus bertanya walaupun tidak ada perubahan (unnecessary requests). Polling yang sering menaikkan lalu lintas dan biaya pemrosesan server (high server load). Request juga dapat menumpuk bila respons lebih lama daripada interval polling (overlapping requests).

Klien pada slide menghindari penumpukan request dengan menjadwalkan polling berikutnya hanya setelah request sebelumnya selesai.

Tiga keputusan desain terlihat pada kode tersebut. Parameter `after=${lastID}` membuat server hanya mengirim record yang belum pernah diterima, sehingga respons kosong bila tidak ada perubahan. Opsi `cache: 'no-store'` mencegah browser atau service worker menjawab dari cache, karena polling justru mencari data terbaru. Pemanggilan `setTimeout(poll, 5000)` di akhir fungsi, bukan `setInterval`, menjamin jeda lima detik dihitung setelah respons tiba sehingga request tidak pernah tumpang tindih; `AbortController` menghentikan polling ketika fitur ditinggalkan.

## Long Polling

Long polling memperbaiki request kosong pada short polling dengan cara menahan jawaban. Klien meminta record setelah ID terakhir yang diterimanya. Bila record sudah ada, server menjawab segera. Bila belum ada, server menahan request sampai data datang atau sampai timeout habis. Setelah menerima respons, klien langsung memulai request berikutnya, sehingga selalu ada satu request yang menunggu di server.

Long polling cocok untuk pengiriman event melalui HTTP biasa ketika pendekatan streaming tidak tepat. Slide menyebut tiga kasus: update yang jarang, seperti pengumuman, peringatan, dan penugasan baru; menunggu sebuah event, seperti selesainya background job atau perubahan status pesanan; dan fallback kompatibilitas untuk lingkungan yang tidak mendukung streaming persisten.

Trade-off long polling ada dua. Setiap klien yang menunggu memakai koneksi dan sumber daya server. Selain itu, proxy dan load balancer dapat memberlakukan timeout, sehingga masa tunggu di server harus lebih pendek daripada batas tersebut; bila tidak, proxy memutus koneksi lebih dulu dan klien menerima error, bukan jawaban kosong.

Klien slide menjalankan loop yang langsung mengirim request baru setelah setiap respons, dan menunggu tiga detik sebelum mencoba lagi bila terjadi error agar server yang bermasalah tidak dibanjiri request.

Server Go pada slide menahan request dengan `select` atas tiga kemungkinan kejadian.

Ketiga cabang `select` memetakan perilaku long polling secara langsung. Cabang `updates` menjawab segera ketika pesan datang. Cabang `timer.C` menjawab `null` setelah 25 detik, nilai yang sengaja dibuat lebih pendek daripada timeout proxy umum, sehingga klien menyambung ulang dengan bersih. Cabang `r.Context().Done()` membebaskan sumber daya ketika klien memutus koneksi, dan `defer unsubscribe()` menjamin langganan selalu dilepas.

## Server-Sent Events

Long polling masih membuka request baru setelah setiap event, padahal untuk aliran update yang kontinu satu respons yang terus terbuka sudah cukup. Server-Sent Events (SSE) mengirim update melalui satu respons HTTP yang tetap terbuka. Server menulis event berikutnya setiap kali data baru tersedia, dan browser menerima aliran tersebut melalui objek `EventSource`. Aliran SSE hanya membawa update dari server ke klien; aksi klien memakai request HTTP terpisah, misalnya `POST /announcements`.

SSE cocok untuk empat jenis kebutuhan. Live feed menampilkan pengumuman, berita, dan aktivitas. Progress update melaporkan background job, pemrosesan file, dan pembuatan laporan. Monitoring dashboard menampilkan metrik langsung, perubahan status, dan log. Streaming text menampilkan teks yang dihasilkan secara bertahap, seperti jawaban asisten AI.

Trade-off SSE ada empat. Komunikasi bersifat satu arah, sehingga aksi klien membutuhkan request HTTP terpisah. Formatnya berbasis teks, sehingga data biner harus di-encode atau memakai transport lain. Koneksi persisten memakai sumber daya server dan memerlukan pengaturan buffering serta timeout proxy yang tepat. Pemulihan harus diimplementasikan: event ID membantu melacak progres, tetapi server harus menyimpan dan memutar ulang event yang terlewat.

Respons HTTP SSE memiliki bentuk yang khas. Header `Content-Type: text/event-stream` menandai aliran event, `Cache-Control: no-cache` mencegah aliran disimpan di cache, dan `Connection: keep-alive` menjaga koneksi tetap terbuka. Setiap event terdiri atas baris `event:`, `id:`, dan `data:`, lalu diakhiri satu baris kosong.

Klien JavaScript membuat `EventSource` dan mendaftarkan listener untuk nama event yang dikirim server.

Server Go menulis setiap event dengan format teks di atas lalu memanggil `Flush` agar event langsung terkirim, bukan tertahan di buffer.

Perbedaan dengan server long polling terletak pada loop `for`. Server long polling menjawab satu kali lalu selesai, sedangkan server SSE tetap berada di dalam loop dan menulis banyak event pada respons yang sama sampai klien pergi. Pemanggilan `Flush` inilah yang juga membuat proxy dengan buffering menjadi masalah: bila proxy menahan respons sampai selesai, event tidak pernah sampai ke browser.

## WebSocket

SSE tidak cukup ketika klien juga harus mengirim pesan secara sering dengan latensi rendah. WebSocket menyediakan koneksi persisten dua arah, sehingga browser dan server dapat mengirim pesan secara independen kapan saja (full-duplex). Pesan dapat berupa teks atau data biner, dan aplikasi sendiri yang mendefinisikan jenis pesan beserta maknanya.

WebSocket cocok untuk empat jenis kebutuhan. Aplikasi chat bertukar pesan dan indikator mengetik. Editing kolaboratif berbagi perubahan dokumen dan posisi kursor. Game multiplayer bertukar aksi pemain dan state permainan. Dashboard interaktif menerima update langsung sekaligus mengirim perintah pengguna.

Kemampuan dua arah itu membawa lima trade-off. Manajemen koneksi memerlukan logika reconnect, heartbeat, dan cleanup. Koneksi persisten dan pesan yang mengantre memakai sumber daya. Pemulihan pesan yang terlewat memerlukan penyimpanan dan replay di tingkat aplikasi. Penskalaan menjadi rumit karena beberapa server harus berkoordinasi untuk mengirim pesan ke pengguna yang tersambung ke server lain. Klien yang lambat dapat menghabiskan memori bila antrean pesannya tidak dibatasi.

Klien JavaScript memilih skema `wss` pada halaman HTTPS dan `ws` pada HTTP, lalu memeriksa `readyState` sebelum mengirim.

Server Go menerima koneksi, membatasi ukuran pesan, lalu membaca pesan dalam loop dan meneruskannya ke semua anggota room.

Kode server tersebut menerapkan tiga trade-off secara langsung. `SetReadLimit(4096)` membatasi pesan maksimum 4096 byte agar klien jahat tidak menghabiskan memori. Pemeriksaan `msg.Type` dan teks kosong menunjukkan bahwa aplikasi sendiri yang memvalidasi jenis pesan. `room.Join` dan `room.Leave` dengan `defer` adalah cleanup yang menjamin pengguna yang terputus dikeluarkan dari room; pada beberapa server, `room.Publish` perlu diteruskan melalui message broker agar pengguna di server lain ikut menerima pesan.

## Web Push Notification

Polling, SSE, dan WebSocket hanya menjaga informasi tetap mutakhir selama aplikasi berjalan. Ketika pengguna menutup halaman, halaman tidak dapat lagi melakukan polling atau mempertahankan koneksi. Padahal beberapa event tetap layak mendapat perhatian pengguna, seperti pesan baru, update pesanan, atau pengingat penting. Web Push memungkinkan server menjangkau service worker walaupun halaman tidak terbuka, dengan syarat browser mendukung dan pengguna memberi izin. Service worker kemudian menampilkan notifikasi yang mengajak pengguna kembali ke aplikasi.

Web Push memakai dua API yang saling melengkapi. Push API menerima pesan dari push service, yaitu layanan perantara milik vendor browser. Notifications API menampilkan notifikasi kepada pengguna. Teknik ini memungkinkan pengguna memilih (opt-in) untuk menerima update tepat waktu dari situs yang mereka sukai, dan memungkinkan pengembang mengajak pengguna kembali dengan konten yang relevan.

Firebase Cloud Messaging (FCM) adalah layanan pesan Google yang memungkinkan backend mengirim notifikasi ke pengguna web walaupun tab situs ditutup, sesuai dukungan browser dan sistem operasi. Cara kerjanya terdiri atas tiga tahap, dan diagram berikut menunjukkan siapa berbicara dengan siapa pada setiap tahap.

![Alur Web Push dengan FCM dari izin notifikasi sampai notifikasi ditampilkan service worker](diagrams/pwa-komunikasi-alur-web-push.svg)

Tahap subscribe dimulai ketika pengguna memberi izin notifikasi; aplikasi web mendaftarkan service worker dan memperoleh FCM registration token, lalu mengirim token itu ke backend. Tahap send terjadi ketika backend mengirim pesan melalui FCM dengan target token tersebut. Tahap receive terjadi ketika browser menerima push: service worker menangani pesan latar belakang dan menampilkan notifikasi, sedangkan halaman yang sedang aktif menangani pesan foreground sendiri. Garis putus-putus pada diagram menandai titik ketika tab ditutup; setelah titik itu, hanya backend, push service, dan service worker yang terlibat.
