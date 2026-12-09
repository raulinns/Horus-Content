---
title: Progressive Web App dan Teknik Komunikasi
mode: pola-ujian
---

## Gambaran besar

Pengguna masa kini mengharapkan aplikasi web berperilaku seperti aplikasi native: dapat dipasang, cepat dibuka, tetap berguna saat jaringan buruk, dan menampilkan informasi baru tanpa tombol refresh. Materi ini menjawab harapan tersebut dengan dua kelompok teknik. Kelompok pertama adalah Progressive Web App (PWA), yaitu kombinasi web app manifest, service worker, dan Cache API yang membuat aplikasi dapat dipasang dan bekerja offline. Kelompok kedua adalah teknik komunikasi web, yaitu short polling, long polling, Server-Sent Events, WebSocket, dan Web Push, yang membuat informasi baru sampai ke pengguna walaupun HTTP pada dasarnya hanya menjawab permintaan klien.

Soal UAS yang berkaitan dengan materi ini muncul dalam dua pola. Pola pertama adalah soal pilihan ganda jawaban jamak tentang pernyataan service worker, Web Storage, dan fitur offline. Pola kedua adalah soal pemilihan teknik komunikasi, baik pilihan ganda (aplikasi chat berbasis AJAX) maupun esai rancangan aplikasi realtime. Setiap konsep yang diuji memiliki subbagian Langkah pengerjaan, sedangkan soal dan pembahasannya ada pada [Peta Soal](question-map.md#user-content-latihan-progressive-web-app-dan-teknik-komunikasi).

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

> [!warning] Miskonsepsi umum
> Dibuat penulis. PWA sering dianggap sebagai aplikasi yang harus diunduh dari app store atau sebagai framework tertentu. Anggapan itu keliru: PWA tetap aplikasi web yang dibuka dari URL, lalu dapat dipasang langsung dari browser melalui manifest. Framework apa pun dapat menghasilkan PWA selama aplikasi memiliki manifest, service worker, dan disajikan lewat HTTPS.

### Langkah pengerjaan

Soal pada pola ini berbentuk pilihan ganda jawaban jamak, misalnya "fitur yang mendukung offline web application" atau "hal yang dapat dilakukan PWA". Masukan soal adalah empat pernyataan atau empat nama fitur.

1. Tentukan kebutuhan yang ditanyakan: offline, terpasang seperti aplikasi, notifikasi, atau eksekusi di latar.
2. Petakan setiap opsi ke komponen PWA dengan tabel karakteristik di atas. Offline dipetakan ke service worker, Cache API, IndexedDB, dan Web Storage; terpasang dipetakan ke manifest; notifikasi dipetakan ke Push API dan Notifications API melalui service worker.
3. Coret opsi yang memang fitur HTML5 tetapi tidak menjawab kebutuhan tersebut. Geolocation memberi lokasi, Canvas menggambar grafik, dan Web Worker biasa memindahkan komputasi berat dari main thread; ketiganya tidak menyimpan data untuk offline.
4. Periksa jebakan kata mutlak seperti "selalu", "langsung", dan "sinkron dengan server"; bagian Service Worker dan Cache API memberi daftar jebakannya.
5. Tulis jawaban sebagai daftar opsi, masing-masing benar atau salah dengan satu alasan yang menyebut komponen terkait.

## Web App Manifest dan Display Mode

Karakteristik installable memerlukan cara bagi browser untuk mengetahui identitas aplikasi. Web app manifest adalah berkas JSON sederhana yang memberi tahu browser cara menampilkan aplikasi saat dibuka dari layar utama. Manifest mengatur splash screen, warna tema, dan bahkan URL yang dibuka. Dengan manifest, pengguna dapat menyimpan bookmark situs ke layar utama perangkat, dan situs yang dibuka dengan cara itu memperoleh empat sifat: situs memiliki ikon dan nama unik sehingga mudah dibedakan dari situs lain; situs menampilkan sesuatu selama sumber daya diunduh atau dipulihkan dari cache; situs memberi karakteristik tampilan bawaan kepada browser agar transisi tidak terlalu mendadak; dan semua itu dicapai hanya melalui metadata dalam sebuah berkas teks.

Pemasangan manifest terdiri atas dua langkah. Pengembang menambahkan berkas `manifest.webmanifest` ke direktori aplikasi, lalu menautkannya dari `index.html` agar browser mengetahui lokasinya.

```html
<link rel="manifest" href="/manifest.webmanifest">
```

Isi manifest pada slide adalah contoh untuk aplikasi kelas berikut.

```json
{
  "name": "Classroom App",
  "short_name": "Classroom",
  "start_url": "/?source=pwa",
  "scope": "/",
  "display": "standalone",
  "theme_color": "#1e40af",
  "background_color": "#ffffff",
  "icons": [
    { "src": "/icons/192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icons/512.png", "sizes": "512x512", "type": "image/png" }
  ]
}
```

Setiap field pada contoh tersebut memiliki peran yang berbeda. Field `name` adalah nama lengkap aplikasi, sedangkan `short_name` dipakai bila ruang terbatas, misalnya di bawah ikon layar utama. Field `start_url` adalah URL yang dibuka saat ikon ditekan; parameter `?source=pwa` membantu analitik membedakan kunjungan dari ikon terpasang. Field `scope` membatasi URL yang dianggap bagian aplikasi; navigasi di luar scope dibuka seperti situs biasa. Field `theme_color` mewarnai elemen antarmuka sistem seperti status bar, sedangkan `background_color` menjadi warna splash screen sebelum halaman selesai dimuat. Field `icons` memberi beberapa ukuran ikon agar perangkat dapat memilih ukuran yang paling sesuai.

Field `display` menentukan seberapa banyak antarmuka browser yang tetap terlihat. Slide membedakan empat display mode berikut.

| Mode | Yang dilihat pengguna | Cocok untuk |
| --- | --- | --- |
| `fullscreen` | Seluruh layar, tanpa antarmuka browser dan tanpa status bar | Game, video, kios |
| `standalone` | Jendela sendiri seperti aplikasi native, tanpa address bar | Sebagian besar PWA |
| `minimal-ui` | Jendela sendiri dengan sedikit kontrol navigasi (back, reload) | Aplikasi yang membutuhkan back atau reload |
| `browser` | Tab browser biasa (nilai bawaan) | Situs web biasa |

Urutan tabel bergerak dari antarmuka browser paling sedikit ke paling banyak. Pada tangkapan layar slide, mode standalone masih menampilkan status bar dan navigation bar Android tetapi tanpa toolbar browser, mode minimal UI menambahkan toolbar kecil berisi judul dan URL, sedangkan mode fullscreen menghilangkan status bar dan navigation bar sehingga seluruh layar menjadi milik aplikasi.

> [!example] Contoh
> Adaptasi slide. Aplikasi kuis kelas memakai `"display": "standalone"` karena pengguna tidak membutuhkan address bar. Aplikasi pembaca dokumen yang sering membuka tautan antar-halaman lebih cocok dengan `minimal-ui` karena pengguna membutuhkan tombol back. Game 3D memilih `fullscreen` agar seluruh layar dipakai untuk adegan.

> [!warning] Miskonsepsi umum
> Dibuat penulis. Manifest sering dianggap membuat aplikasi bekerja offline. Manifest hanya berisi metadata tampilan dan identitas; tanpa service worker, aplikasi yang dibuka dari ikon tetap gagal saat jaringan putus.

### Langkah pengerjaan

Soal pada pola ini menguji pernyataan tentang manifest atau meminta display mode untuk suatu kasus. Masukan soal adalah pernyataan tentang manifest atau deskripsi kebutuhan tampilan.

1. Pastikan pernyataan membicarakan metadata (nama, ikon, URL awal, warna, tampilan). Bila pernyataan menyebut caching, offline, atau notifikasi, pernyataan itu salah untuk manifest karena fungsi tersebut milik service worker.
2. Untuk pertanyaan display mode, tentukan apakah pengguna membutuhkan address bar, tombol back atau reload, atau seluruh layar.
3. Pilih mode dari tabel: tanpa kebutuhan navigasi browser memilih `standalone`, butuh back atau reload memilih `minimal-ui`, butuh seluruh layar memilih `fullscreen`, dan situs biasa tetap `browser`.
4. Tulis jawaban berupa nama field atau nama mode beserta satu kalimat alasan yang menyebut kebutuhan pengguna.

## Service Worker

Karakteristik connectivity independent membutuhkan komponen yang tetap dapat menjawab request ketika jaringan tidak tersedia. Service worker adalah script yang dijalankan browser di latar (background), terpisah dari halaman web, sehingga membuka jalan bagi fitur yang tidak memerlukan halaman atau interaksi pengguna. Slide menggambarkan service worker sebagai client-side proxy yang ditulis dalam JavaScript: tanpa service worker, halaman berbicara langsung dengan web server; dengan service worker, setiap request halaman melewati service worker terlebih dahulu sebelum diteruskan ke web server. Selain request jaringan, service worker juga menangani push dan background sync.

Posisi sebagai proxy di latar menghasilkan enam sifat yang paling sering diuji.

- Service worker tidak dapat mengakses DOM secara langsung. Satu-satunya cara berkomunikasi dengan halaman adalah `postMessage`, lalu halaman sendiri yang mengubah DOM.
- Service worker dapat "membajak" (hijack) request jaringan sehingga pengembang memegang kendali penuh atas respons yang diberikan.
- Service worker dihentikan saat idle dan dinyalakan kembali bila diperlukan, sehingga service worker tidak selalu berjalan.
- Karena dapat dihentikan kapan saja, service worker tidak boleh menyimpan state di variabel global; data persisten disimpan di IndexedDB atau penyimpanan serupa.
- Service worker dapat membuat request dan menyimpan responsnya di cache untuk performa yang lebih baik dan pemakaian jaringan yang lebih rendah.
- Service worker banyak memakai promise karena hampir semua operasinya (cache, fetch) asinkron.

Secara teknis, service worker adalah salah satu bentuk worker pada platform web, sama seperti Web Worker: keduanya berjalan di thread terpisah dari main thread dan sama-sama tidak memiliki akses DOM. Perbedaannya, Web Worker biasa terikat pada satu halaman dan berakhir bersama halaman itu, sedangkan service worker terikat pada scope URL, dapat melayani banyak tab, dan dapat dibangunkan oleh event walaupun tidak ada tab yang terbuka. Browser juga hanya mengizinkan service worker pada halaman HTTPS (kecuali `localhost` saat pengembangan), karena proxy yang dapat mengubah setiap respons berbahaya bila dipasang lewat koneksi yang dapat disadap.

### Registrasi

Halaman mendaftarkan service worker dengan script berikut. Pemeriksaan `'serviceWorker' in navigator` menerapkan karakteristik progressive: browser lama tetap menjalankan aplikasi, hanya tanpa fitur offline. Pendaftaran dilakukan setelah event `load` agar tidak memperlambat pemuatan halaman pertama.

```javascript
if ('serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    try {
      const reg = await navigator.serviceWorker.register('/sw.js');
      console.log('SW registered, scope:', reg.scope);
    } catch (err) {
      console.error('SW registration failed:', err);
    }
  });
}
```

Nilai `reg.scope` yang dicetak adalah rentang URL yang dikendalikan service worker. Secara bawaan, scope sama dengan direktori tempat `sw.js` berada, sehingga `/sw.js` mengendalikan seluruh situs.

### Siklus hidup

Setelah registrasi, service worker melewati beberapa state yang digambarkan diagram berikut. Diagram ini menjawab pertanyaan yang sulit dijawab teks: kapan service worker sebenarnya berjalan dan kapan ia berhenti.

![Siklus hidup service worker dari registrasi, install, activate, idle, sampai fetch atau terminated](diagrams/pwa-komunikasi-siklus-service-worker.svg)

Diagram tersebut dibaca dari atas ke bawah. Halaman tanpa service worker memanggil `register`, lalu service worker masuk ke state Installing dan menjalankan event `install`; bila install gagal, service worker berakhir di Error dan tidak pernah aktif. Bila install berhasil, service worker menjadi Activated dan menjalankan event `activate`, lalu berada di Idle. Dari Idle, service worker hanya bergerak karena event: request halaman atau `postMessage` membawanya ke Fetch / Message lalu kembali ke Idle, sedangkan idle yang lama membuat browser menghentikannya (Terminated) sampai event berikutnya menyalakannya lagi.

Listener untuk ketiga event utama ditulis di dalam `sw.js`. Contoh slide berikut memakai event install untuk menyimpan gambar kucing ke cache, lalu memakai event fetch untuk menjawab request `/dog.svg` dengan gambar kucing tersebut.

```javascript
self.addEventListener('install', event => {
  console.log('V1 installing…');
  event.waitUntil(
    caches.open('static-v1').then(cache => cache.add('/cat.svg'))
  );
});

self.addEventListener('activate', event => {
  console.log('V1 now ready to handle fetches!');
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (url.origin == location.origin && url.pathname == '/dog.svg') {
    event.respondWith(caches.match('/cat.svg'));
  }
});
```

Tiga detail pada kode tersebut menjelaskan perilaku siklus hidup. Pertama, `event.waitUntil` menahan state Installing sampai promise caching selesai; bila promise gagal, install dianggap gagal. Kedua, event `activate` adalah tempat yang tepat untuk menghapus cache versi lama, karena pada saat itu versi baru sudah siap mengambil alih. Ketiga, `event.respondWith` mengganti respons jaringan dengan respons pilihan service worker; inilah wujud nyata "membajak" request, dan request yang tidak dijawab dengan `respondWith` diteruskan ke jaringan seperti biasa.

> [!example] Contoh
> Dari slide. Halaman memuat `<img src="/dog.svg">`. Karena request itu same-origin dan path-nya `/dog.svg`, service worker menjawab dengan `/cat.svg` dari cache `static-v1`, sehingga pengguna melihat gambar kucing. Halaman tidak mengetahui penggantian ini, karena service worker bekerja di lapisan jaringan, bukan di DOM.

> [!warning] Miskonsepsi umum
> Dibuat penulis. Service worker sering dianggap "selalu berjalan di background" sehingga dapat menyimpan data di variabel global. Kenyataannya, browser menghentikan service worker saat idle; variabel global hilang setiap kali service worker dinyalakan ulang, sehingga data yang harus bertahan disimpan di Cache API atau IndexedDB.

### Langkah pengerjaan

Soal pada pola ini berbentuk pilihan ganda jawaban jamak berisi empat pernyataan tentang service worker. Masukan soal adalah keempat pernyataan tersebut.

1. Cari kata kerja yang menyentuh halaman, seperti "mengubah DOM" atau "mengubah tampilan secara langsung". Pernyataan seperti itu salah, karena service worker tidak memiliki akses DOM dan hanya dapat mengirim pesan dengan `postMessage`.
2. Cari kata mutlak tentang waktu hidup, seperti "selalu berjalan". Pernyataan seperti itu salah, karena service worker dihentikan saat idle dan dinyalakan oleh event.
3. Cek klaim jenis: service worker adalah bentuk worker (keluarga Web Worker) yang berjalan di thread terpisah, sehingga pernyataan "salah satu bentuk Web Worker" atau "berjalan di thread terpisah dari main thread" benar.
4. Cek kemampuan: mencegat request dan menjawab dari cache, menerima push, menampilkan notifikasi lewat Notifications API, dan background sync adalah kemampuan service worker, sehingga pernyataan tentang kemampuan tersebut benar.
5. Cek syarat: service worker memerlukan HTTPS (kecuali `localhost`) dan registrasi dari halaman; pernyataan yang menyebut service worker dapat dipasang pada HTTP biasa di produksi salah.
6. Tulis jawaban sebagai daftar opsi dengan label benar atau salah dan satu alasan yang menunjuk sifat pada langkah 1 sampai 5.

## Cache API dan Caching Strategy

Service worker dapat mencegat request, tetapi service worker memerlukan tempat untuk menyimpan respons. Cache API menyimpan pasangan request jaringan dan responsnya untuk dipakai ulang. Cache API tersedia baik di halaman web maupun di service worker melalui objek global `caches`. Di dalam service worker, event `fetch` memberi kesempatan untuk memutuskan apakah respons diambil dari cache atau dari jaringan. Keputusan itu berguna karena HTML, CSS, JavaScript, dan gambar yang tersimpan di cache membuat aplikasi termuat lebih cepat dan tetap dapat dipakai saat offline.

Kode slide berikut menerapkan pola paling dasar: hanya request `GET` yang di-cache, respons dari cache dipakai bila ada, dan respons jaringan yang berhasil disalin ke cache.

```javascript
// sw.js
self.addEventListener('fetch', (event) => {
  const request = event.request;
  // Only cache GET requests.
  if (request.method !== 'GET') return;

  event.respondWith((async () => {
    const cache = await caches.open('static-v1');
    const cached = await cache.match(request);
    if (cached) return cached;

    const response = await fetch(request);
    if (response.ok) {
      await cache.put(request, response.clone());
    }
    return response;
  })());
});
```

Dua baris pada kode tersebut sering ditanyakan. Baris `if (request.method !== 'GET') return;` ada karena request `POST`, `PUT`, atau `DELETE` mengubah data di server, sehingga menjawabnya dari cache akan memalsukan hasil operasi. Baris `response.clone()` ada karena body respons hanya dapat dibaca sekali; satu salinan disimpan ke cache dan salinan lain dikirim ke halaman.

### Strategi caching

Kode di atas hanyalah satu dari beberapa cara menjawab request. Slide mendaftar sembilan strategi: cache only, network only, cache falling back to network, network falling back to cache, stale-while-revalidate, cache and network race, cache then network, generic fallback, dan SW push notification flow. Empat di antaranya dibahas rinci dan digambarkan berdampingan pada diagram berikut, karena perbedaan keempatnya terletak pada urutan langkah, bukan pada definisinya.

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

Soal UAS juga menguji Web Storage sebagai bagian dari fitur offline HTML5, sehingga penyimpanan sisi klien perlu dibedakan dengan jelas. Web Storage terdiri atas `localStorage`, yang bertahan setelah browser ditutup, dan `sessionStorage`, yang hilang ketika tab ditutup. Web Storage hanya menyimpan pasangan key/value berupa string, bersifat sinkron, dan berkapasitas sekitar beberapa megabyte per origin. Web Storage mirip cookie karena sama-sama tersimpan di browser, tetapi kapasitasnya jauh lebih besar dan isinya tidak dikirim otomatis ke server pada setiap request.

| Penyimpanan | Bentuk data | Dikirim ke server otomatis | Dapat dipakai di service worker | Kegunaan offline |
| --- | --- | --- | --- | --- |
| Cookie | String kecil (sekitar 4 KB) | Ya, pada setiap request | Tidak langsung | Hampir tidak ada; untuk state sesi |
| Web Storage | Key/value string | Tidak | Tidak | Preferensi dan data kecil |
| IndexedDB | Objek terstruktur, asinkron | Tidak | Ya | Draf, data aplikasi, antrean perubahan |
| Cache API | Pasangan request dan respons | Tidak | Ya | Aset dan respons HTTP |

Tabel tersebut memperlihatkan bahwa tidak ada satu pun penyimpanan sisi klien yang otomatis sinkron dengan server. Sinkronisasi selalu menjadi tugas aplikasi, misalnya melalui Background Sync atau request ulang setelah koneksi pulih.

> [!example] Contoh
> Dibuat penulis. Aplikasi materi kuliah offline memakai cache only untuk halaman offline dan ikon, cache first untuk gambar diagram, network first untuk daftar pengumuman, dan stale-while-revalidate untuk daftar mata kuliah. Draf jawaban tugas disimpan di IndexedDB, lalu dikirim dengan Background Sync ketika jaringan kembali.

> [!warning] Miskonsepsi umum
> Dibuat penulis. Web Storage sering dianggap selalu sinkron dengan data di server karena "mirip cookie". Web Storage hanya penyimpanan lokal; isinya dapat berbeda dengan server sampai aplikasi sendiri mengirim atau mengambil ulang datanya. Kata "sinkron" pada Web Storage berarti API-nya blocking, bukan tersinkronisasi dengan server.

### Langkah pengerjaan

Soal pada pola ini meminta strategi caching untuk beberapa sumber daya atau menilai pernyataan tentang Web Storage dan penyimpanan offline. Masukan soal adalah daftar sumber daya atau empat pernyataan.

1. Untuk setiap sumber daya, tentukan dua sifat: seberapa sering sumber daya berubah, dan apa akibatnya bila pengguna melihat versi lama.
2. Pilih strategi: tidak pernah berubah dalam satu versi aplikasi memilih cache only (dengan pre-cache), jarang berubah memilih cache first, harus mutakhir tetapi lebih baik basi daripada error memilih network first, boleh tertinggal satu kunjungan memilih stale-while-revalidate, dan data transaksi yang tidak boleh basi memilih network only.
3. Untuk pernyataan penyimpanan, tentukan dahulu penyimpanan yang dimaksud dengan tabel penyimpanan sisi klien, lalu uji tiga jebakan: "selalu sinkron dengan server" salah, "hanya key/value" benar untuk Web Storage, dan "dikirim ke server pada setiap request" hanya benar untuk cookie.
4. Ingat peringatan cache only: request gagal walaupun online bila sumber daya tidak ada di cache.
5. Tulis jawaban sebagai tabel atau daftar sumber daya dan strategi, atau daftar opsi benar atau salah, masing-masing dengan satu alasan.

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

> [!warning] Miskonsepsi umum
> Dibuat penulis. AJAX sering dianggap teknik realtime tersendiri. AJAX (Asynchronous JavaScript and XML, sekarang biasanya `fetch` dengan JSON) hanyalah cara mengirim request HTTP dari JavaScript tanpa memuat ulang halaman. Short polling dan long polling dibangun di atas AJAX, sedangkan SSE dan WebSocket memakai mekanisme koneksi persisten yang berbeda.

### Langkah pengerjaan

Soal pada pola ini memberi skenario aplikasi lalu meminta teknik komunikasi yang tepat, atau meminta arsitektur dan komponen aplikasi realtime. Masukan soal adalah deskripsi fitur aplikasi. Diagram keputusan berikut merangkum prosedurnya.

![Diagram keputusan pemilihan teknik komunikasi dari Web Push sampai short polling](diagrams/pwa-komunikasi-pemilihan-teknik.svg)

1. Pecah skenario menjadi aliran data: siapa pengirim, siapa penerima, seberapa sering data berubah, dan apakah pengguna harus menerima data saat aplikasi tertutup.
2. Untuk setiap aliran, tentukan arah komunikasi. Klien ke server satu kali cukup dengan request HTTP biasa atau AJAX; server ke klien membutuhkan polling, SSE, atau Web Push; dua arah yang sering membutuhkan WebSocket; media langsung antar-pengguna membutuhkan WebRTC.
3. Tentukan toleransi latensi. Delay satu interval yang dapat diterima memungkinkan short polling; update harus segera tampil menuntut long polling, SSE, atau WebSocket.
4. Tentukan skala koneksi. Short polling membebani server dengan banyak request, sedangkan long polling, SSE, dan WebSocket menahan satu koneksi terbuka per klien; bila diminta angka, hitung beban dengan langkah pada bagian Short Polling.
5. Periksa lingkungan jaringan. Bila proxy atau firewall memutus atau membuffer koneksi panjang, pakai long polling dengan waktu tunggu di bawah timeout proxy sebagai fallback, atau atur buffering dan timeout proxy untuk SSE dan WebSocket.
6. Tulis jawaban per aliran data: nama teknik, arah, dan satu alasan dari langkah 2 sampai 5. Untuk soal esai arsitektur, susun jawaban sebagai daftar komponen (klien, kanal realtime, API, penyimpanan) beserta teknik dan alasannya, seperti pada Langkah pengerjaan bagian WebSocket.

Demo terkait: Simulasi Teknik Komunikasi di Laboratorium membandingkan keempat teknik untuk pola event yang dapat diubah.

## Short Polling

Teknik paling sederhana untuk mendapatkan update adalah bertanya berulang-ulang. Pada short polling, browser meminta update secara berkala, misalnya setiap lima detik. Server menjawab segera, baik dengan record baru maupun dengan hasil kosong. Browser memperbarui antarmuka, menunggu, lalu mengirim request berikutnya.

Short polling cocok untuk tiga jenis kebutuhan. Kebutuhan pertama adalah update berkala, seperti pengumuman, dashboard, dan pemeriksaan status pesanan. Kebutuhan kedua adalah data yang jarang berubah, ketika delay beberapa detik masih dapat diterima. Kebutuhan ketiga adalah aplikasi sederhana yang ingin memakai ulang endpoint HTTP yang sudah ada tanpa mengelola request yang menunggu atau stream.

Kesederhanaan itu dibayar dengan empat trade-off. Data baru tidak terlihat sampai request berikutnya (update delay). Klien terus bertanya walaupun tidak ada perubahan (unnecessary requests). Polling yang sering menaikkan lalu lintas dan biaya pemrosesan server (high server load). Request juga dapat menumpuk bila respons lebih lama daripada interval polling (overlapping requests).

Contoh klien pada slide menghindari penumpukan request dengan menjadwalkan polling berikutnya hanya setelah request sebelumnya selesai.

```javascript
let lastID = 0;
const controller = new AbortController();
async function poll() {
  try {
    const r = await fetch(`/announcements?after=${lastID}`, {
      signal: controller.signal, cache: 'no-store'
    });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    for (const item of await r.json()) {
      renderAnnouncement(item);
      lastID = item.id;
    }
  } catch (e) {
    if (e.name !== 'AbortError') console.error(e);
  }
  if (!controller.signal.aborted) setTimeout(poll, 5000);
}
poll();
```

Tiga keputusan desain terlihat pada kode tersebut. Parameter `after=${lastID}` membuat server hanya mengirim record yang belum pernah diterima, sehingga respons kosong bila tidak ada perubahan. Opsi `cache: 'no-store'` mencegah browser atau service worker menjawab dari cache, karena polling justru mencari data terbaru. Pemanggilan `setTimeout(poll, 5000)` di akhir fungsi, bukan `setInterval`, menjamin jeda lima detik dihitung setelah respons tiba sehingga request tidak pernah tumpang tindih; `AbortController` menghentikan polling ketika fitur ditinggalkan.

Beban short polling dapat dihitung dari jumlah klien $N$ dan interval $T$ detik. Setiap klien mengirim satu request per interval, sehingga laju request server dan delay update adalah sebagai berikut, dengan asumsi event muncul pada saat acak di dalam interval dan waktu respons diabaikan.

$$
\text{laju request} = \frac{N}{T}, \qquad \text{delay rata-rata} = \frac{T}{2}, \qquad \text{delay terburuk} = T
$$

> [!example] Contoh
> Dibuat penulis, dengan interval lima detik dari slide. Sebanyak $N = 1000$ klien melakukan polling setiap $T = 5$ detik. Laju request server adalah $1000/5 = 200$ request per detik, atau $3600/5 = 720$ request per klien per jam, walaupun sebagian besar jawabannya kosong. Pengumuman baru rata-rata terlihat setelah $5/2 = 2{,}5$ detik dan paling lambat setelah 5 detik. Bila server memakai long polling dengan timeout 25 detik dan tidak ada event, setiap klien hanya mengirim $3600/25 = 144$ request per jam, lima kali lebih sedikit, tetapi server menahan 1000 request terbuka sekaligus.

### Langkah pengerjaan

Soal pada pola ini memberi aplikasi berbasis AJAX atau polling, misalnya aplikasi chat, lalu menanyakan data yang dikirim secara asinkron atau beban polling. Masukan soal adalah daftar data atau fitur, dan bila ada, jumlah klien serta interval.

1. Daftar semua data yang berpindah selama aplikasi dipakai, lalu pisahkan data yang dikirim sekali saat halaman atau sesi dimulai (misalnya nickname saat login melalui form biasa) dari data yang berpindah selama halaman tetap terbuka.
2. Tandai data yang berpindah selama halaman terbuka sebagai asinkron. Data dari klien ke server (pesan yang diketik) dikirim dengan request AJAX `POST`; data dari server ke klien (pesan pengguna lain, status masuk atau keluar) diambil dengan polling.
3. Bila soal memberi angka, hitung laju request $N/T$, request per klien per jam $3600/T$, delay rata-rata $T/2$, dan delay terburuk $T$.
4. Bandingkan dengan alternatif bila diminta: long polling mengurangi request kosong, SSE atau WebSocket menghapus request berulang.
5. Tulis jawaban sebagai daftar data yang asinkron beserta arahnya, atau sebagai angka beban dengan satuan request per detik dan detik delay.

## Long Polling

Long polling memperbaiki request kosong pada short polling dengan cara menahan jawaban. Klien meminta record setelah ID terakhir yang diterimanya. Bila record sudah ada, server menjawab segera. Bila belum ada, server menahan request sampai data datang atau sampai timeout habis. Setelah menerima respons, klien langsung memulai request berikutnya, sehingga selalu ada satu request yang menunggu di server.

Long polling cocok untuk pengiriman event melalui HTTP biasa ketika pendekatan streaming tidak tepat. Slide menyebut tiga kasus: update yang jarang, seperti pengumuman, peringatan, dan penugasan baru; menunggu sebuah event, seperti selesainya background job atau perubahan status pesanan; dan fallback kompatibilitas untuk lingkungan yang tidak mendukung streaming persisten.

Trade-off long polling ada dua. Setiap klien yang menunggu memakai koneksi dan sumber daya server. Selain itu, proxy dan load balancer dapat memberlakukan timeout, sehingga masa tunggu di server harus lebih pendek daripada batas tersebut; bila tidak, proxy memutus koneksi lebih dulu dan klien menerima error, bukan jawaban kosong.

Klien slide menjalankan loop yang langsung mengirim request baru setelah setiap respons, dan menunggu tiga detik sebelum mencoba lagi bila terjadi error agar server yang bermasalah tidak dibanjiri request.

```javascript
let lastID = 0;
const controller = new AbortController();
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
async function listen() {
  while (!controller.signal.aborted) {
    try {
      const r = await fetch(`/announcements/wait?after=${lastID}`, {
        signal: controller.signal, cache: 'no-store'
      });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      for (const item of await r.json()) {
        renderAnnouncement(item);
        lastID = item.id;
      }
    } catch (e) {
      if (controller.signal.aborted) break;
      await delay(3000);
    }
  }
}
listen();
```

Server Go pada slide menahan request dengan `select` atas tiga kemungkinan kejadian.

```go
func announcementWait(w http.ResponseWriter, r *http.Request) {
    timer := time.NewTimer(25 * time.Second)
    defer timer.Stop()

    w.Header().Set("Content-Type", "application/json")
    w.Header().Set("Cache-Control", "no-store")

    // Subscribe returns a separate channel for this client.
    updates, unsubscribe := subscribe()
    defer unsubscribe()

    select {
    case message := <-updates:
        json.NewEncoder(w).Encode(message)
    case <-timer.C:
        json.NewEncoder(w).Encode(nil) // Timeout: return null.
    case <-r.Context().Done():
        return // Client disconnected.
    }
}
```

Ketiga cabang `select` memetakan perilaku long polling secara langsung. Cabang `updates` menjawab segera ketika pesan datang. Cabang `timer.C` menjawab `null` setelah 25 detik, nilai yang sengaja dibuat lebih pendek daripada timeout proxy umum, sehingga klien menyambung ulang dengan bersih. Cabang `r.Context().Done()` membebaskan sumber daya ketika klien memutus koneksi, dan `defer unsubscribe()` menjamin langganan selalu dilepas.

> [!warning] Miskonsepsi umum
> Dibuat penulis. Long polling sering dianggap sama dengan koneksi persisten seperti WebSocket. Setiap putaran long polling tetap satu request dan satu respons HTTP yang lengkap; koneksi "panjang" hanya karena server menunda jawaban. Karena itu long polling tetap satu arah per request dan klien harus mengirim request baru setelah setiap respons.

### Langkah pengerjaan

Soal pada pola ini menanyakan alasan memilih long polling, atau menanyakan waktu tunggu server bila ada proxy dan load balancer. Masukan soal adalah kebutuhan update dan, bila ada, timeout perangkat di jalur koneksi.

1. Pastikan kebutuhan adalah server ke klien dengan update yang jarang tetapi harus segera tampil, atau lingkungan yang tidak mendukung streaming.
2. Kumpulkan timeout setiap perangkat di jalur (proxy, load balancer, reverse proxy) dan ambil nilai terkecil.
3. Pilih waktu tunggu server yang lebih kecil daripada timeout terkecil tersebut, dengan sedikit margin, misalnya 25 detik untuk batas 30 detik.
4. Bila diminta beban saat tidak ada event, hitung request per klien per jam sebagai $3600$ dibagi waktu tunggu, dan catat bahwa jumlah koneksi terbuka sama dengan jumlah klien yang menunggu.
5. Tulis jawaban sebagai nilai waktu tunggu beserta perbandingannya dengan timeout terkecil, atau sebagai alasan pemilihan yang menyebut arah, latensi, dan kompatibilitas.

## Server-Sent Events

Long polling masih membuka request baru setelah setiap event, padahal untuk aliran update yang kontinu satu respons yang terus terbuka sudah cukup. Server-Sent Events (SSE) mengirim update melalui satu respons HTTP yang tetap terbuka. Server menulis event berikutnya setiap kali data baru tersedia, dan browser menerima aliran tersebut melalui objek `EventSource`. Aliran SSE hanya membawa update dari server ke klien; aksi klien memakai request HTTP terpisah, misalnya `POST /announcements`.

SSE cocok untuk empat jenis kebutuhan. Live feed menampilkan pengumuman, berita, dan aktivitas. Progress update melaporkan background job, pemrosesan file, dan pembuatan laporan. Monitoring dashboard menampilkan metrik langsung, perubahan status, dan log. Streaming text menampilkan teks yang dihasilkan secara bertahap, seperti jawaban asisten AI.

Trade-off SSE ada empat. Komunikasi bersifat satu arah, sehingga aksi klien membutuhkan request HTTP terpisah. Formatnya berbasis teks, sehingga data biner harus di-encode atau memakai transport lain. Koneksi persisten memakai sumber daya server dan memerlukan pengaturan buffering serta timeout proxy yang tepat. Pemulihan harus diimplementasikan: event ID membantu melacak progres, tetapi server harus menyimpan dan memutar ulang event yang terlewat.

Respons HTTP SSE memiliki bentuk yang khas. Header `Content-Type: text/event-stream` menandai aliran event, `Cache-Control: no-cache` mencegah aliran disimpan di cache, dan `Connection: keep-alive` menjaga koneksi tetap terbuka. Setiap event terdiri atas baris `event:`, `id:`, dan `data:`, lalu diakhiri satu baris kosong.

```text
HTTP/1.1 200 OK
Content-Type: text/event-stream
Cache-Control: no-cache
Connection: keep-alive

event: announcement
id: 1
data: {"data": "New Assignment", "timestamp": 1718872000}

```

Klien JavaScript cukup membuat `EventSource` dan mendaftarkan listener untuk nama event yang dikirim server. `EventSource` menyambung ulang secara otomatis bila koneksi terputus, dan mengirim header `Last-Event-ID` berisi `id` terakhir sehingga server dapat memutar ulang event yang terlewat.

```javascript
const source = new EventSource('/events');
source.addEventListener('announcement', event => {
  try {
    const item = JSON.parse(event.data);
    renderAnnouncement(item);
  } catch (error) {
    console.error('Invalid event', error);
  }
});
source.onopen = () => console.log('Feed connected');
source.onerror = () => console.log('Feed interrupted');
// Call source.close() when leaving this feature.
```

Server Go menulis setiap event dengan format teks di atas lalu memanggil `Flush` agar event langsung terkirim, bukan tertahan di buffer.

```go
func eventHandler(w http.ResponseWriter, r *http.Request) {
    events, unsubscribe := subscribe()
    defer unsubscribe()

    w.Header().Set("Content-Type", "text/event-stream")
    w.Header().Set("Cache-Control", "no-cache")
    rc := http.NewResponseController(w)
    if err := rc.Flush(); err != nil { return }

    for {
        select {
        case item, ok := <-events:
            if !ok { return }
            data, err := json.Marshal(item)
            if err != nil { return }
            if _, err := fmt.Fprintf(w,
                "event: announcement\ndata: %s\n\n", data); err != nil {
                return
            }
            if err := rc.Flush(); err != nil { return }
        case <-r.Context().Done():
            return
        }
    }
}
```

Perbedaan dengan server long polling terletak pada loop `for`. Server long polling menjawab satu kali lalu selesai, sedangkan server SSE tetap berada di dalam loop dan menulis banyak event pada respons yang sama sampai klien pergi. Pemanggilan `Flush` inilah yang juga membuat proxy dengan buffering menjadi masalah: bila proxy menahan respons sampai selesai, event tidak pernah sampai ke browser.

> [!example] Contoh
> Dibuat penulis. Fitur progres unggah tugas besar memakai SSE: server mengirim event `progress` berisi persentase setiap kali tahap pemrosesan selesai. Mahasiswa yang membatalkan unggahan mengirim `POST /uploads/42/cancel` sebagai request terpisah, karena aliran SSE tidak dapat membawa data dari klien.

## WebSocket

SSE tidak cukup ketika klien juga harus mengirim pesan secara sering dengan latensi rendah. WebSocket menyediakan koneksi persisten dua arah. Setelah koneksi terbentuk melalui handshake HTTP `Upgrade` yang dijawab `101 Switching Protocols`, browser dan server dapat mengirim pesan secara independen kapan saja (full-duplex). Pesan dapat berupa teks atau data biner, dan aplikasi sendiri yang mendefinisikan jenis pesan beserta maknanya, karena WebSocket hanya menyediakan saluran tanpa format pesan bawaan.

WebSocket cocok untuk empat jenis kebutuhan. Aplikasi chat bertukar pesan dan indikator mengetik. Editing kolaboratif berbagi perubahan dokumen dan posisi kursor. Game multiplayer bertukar aksi pemain dan state permainan. Dashboard interaktif menerima update langsung sekaligus mengirim perintah pengguna.

Kemampuan dua arah itu membawa lima trade-off. Manajemen koneksi memerlukan logika reconnect, heartbeat, dan cleanup. Koneksi persisten dan pesan yang mengantre memakai sumber daya. Pemulihan pesan yang terlewat memerlukan penyimpanan dan replay di tingkat aplikasi. Penskalaan menjadi rumit karena beberapa server harus berkoordinasi untuk mengirim pesan ke pengguna yang tersambung ke server lain. Klien yang lambat dapat menghabiskan memori bila antrean pesannya tidak dibatasi.

Klien JavaScript memilih skema `wss` pada halaman HTTPS dan `ws` pada HTTP, lalu memeriksa `readyState` sebelum mengirim.

```javascript
const scheme = location.protocol === 'https:' ? 'wss' : 'ws';
const socket = new WebSocket(`${scheme}://${location.host}/chat`);
socket.onopen = () => console.log('Chat connected');
socket.onmessage = event => {
  const message = JSON.parse(event.data);
  renderMessage(message);
};
socket.onerror = () => console.log('Connection error');
socket.onclose = () => console.log('Chat disconnected');
function sendChat(text) {
  if (socket.readyState !== WebSocket.OPEN) return false;
  socket.send(JSON.stringify({ type: 'chat', text }));
  return true;
}
```

Server Go menerima koneksi, membatasi ukuran pesan, lalu membaca pesan dalam loop dan meneruskannya ke semua anggota room.

```go
import (
    "net/http"
    "strings"
    "github.com/coder/websocket"
    "github.com/coder/websocket/wsjson"
)

func chat(w http.ResponseWriter, r *http.Request) {
    c, err := websocket.Accept(w, r, nil)
    if err != nil {
        return
    }
    defer c.CloseNow()
    c.SetReadLimit(4096)
    client := room.Join(c)
    defer room.Leave(client)
    for {
        var msg Message
        if err := wsjson.Read(r.Context(), c, &msg); err != nil {
            return
        }
        if msg.Type != "chat" || strings.TrimSpace(msg.Text) == "" {
            continue
        }
        room.Publish(client, msg)
    }
}
```

Kode server tersebut menerapkan tiga trade-off secara langsung. `SetReadLimit(4096)` membatasi pesan maksimum 4096 byte agar klien jahat tidak menghabiskan memori. Pemeriksaan `msg.Type` dan teks kosong menunjukkan bahwa aplikasi sendiri yang memvalidasi jenis pesan. `room.Join` dan `room.Leave` dengan `defer` adalah cleanup yang menjamin pengguna yang terputus dikeluarkan dari room; pada beberapa server, `room.Publish` perlu diteruskan melalui message broker agar pengguna di server lain ikut menerima pesan.

> [!warning] Miskonsepsi umum
> Dibuat penulis. WebSocket sering dianggap hanya dapat mengirim dari server ke browser, atau dianggap harus menangani data secara synchronous. WebSocket bersifat full-duplex, dan penerimaan pesan ditangani secara asinkron melalui event `onmessage`; pernyataan sebaliknya adalah jebakan yang pernah muncul pada soal HTML5.

### Langkah pengerjaan

Soal pada pola ini berbentuk esai rancangan aplikasi realtime, misalnya aplikasi simulasi laboratorium 3D interaktif dengan realtime interaction: jelaskan arsitektur, komponen, implementasi tiap komponen, dan alasannya. Masukan soal adalah daftar fitur aplikasi.

1. Turunkan aliran data dari setiap fitur dengan Langkah pengerjaan pada bagian Kebutuhan Teknik Komunikasi Web, lalu kelompokkan aliran yang realtime dan yang tidak.
2. Tetapkan arsitektur client-server dengan klien SPA dan server terpisah untuk API serta kanal realtime; sebut layanan terpisah (microservices) hanya bila skala atau tim menuntutnya.
3. Untuk setiap komponen, tulis teknologi dan alasan: renderer klien (misalnya WebGL melalui Three.js) untuk objek 3D; kanal realtime WebSocket untuk manipulasi objek dua arah dengan latensi rendah; server state room yang menjadi sumber kebenaran dan menyiarkan perubahan; REST API untuk login, daftar percobaan, dan penyimpanan hasil; basis data untuk data persisten; CDN dan service worker cache first untuk model 3D yang besar dan jarang berubah.
4. Tambahkan teknik pelengkap bila fitur memintanya: SSE untuk progres atau feed satu arah, Web Push untuk pengingat saat tab tertutup, WebRTC untuk suara atau video antar-peserta.
5. Sebut trade-off yang ditangani: reconnect dan heartbeat, replay state saat tersambung ulang, koordinasi antar-server melalui message broker, dan batas ukuran pesan.
6. Tulis jawaban sebagai daftar atau tabel komponen, teknologi, dan alasan; untuk bagian performa, lanjutkan dengan metrik pada Materi [Performance Engineering](performa.md).

## Web Push Notification

Polling, SSE, dan WebSocket hanya menjaga informasi tetap mutakhir selama aplikasi berjalan. Ketika pengguna menutup halaman, halaman tidak dapat lagi melakukan polling atau mempertahankan koneksi. Padahal beberapa event tetap layak mendapat perhatian pengguna, seperti pesan baru, update pesanan, atau pengingat penting. Web Push memungkinkan server menjangkau service worker walaupun halaman tidak terbuka, dengan syarat browser mendukung dan pengguna memberi izin. Service worker kemudian menampilkan notifikasi yang mengajak pengguna kembali ke aplikasi.

Web Push memakai dua API yang saling melengkapi. Push API menerima pesan dari push service, yaitu layanan perantara milik vendor browser. Notifications API menampilkan notifikasi kepada pengguna. Teknik ini memungkinkan pengguna memilih (opt-in) untuk menerima update tepat waktu dari situs yang mereka sukai, dan memungkinkan pengembang mengajak pengguna kembali dengan konten yang relevan.

Firebase Cloud Messaging (FCM) adalah layanan pesan Google yang memungkinkan backend mengirim notifikasi ke pengguna web walaupun tab situs ditutup, sesuai dukungan browser dan sistem operasi. Cara kerjanya terdiri atas tiga tahap, dan diagram berikut menunjukkan siapa berbicara dengan siapa pada setiap tahap.

![Alur Web Push dengan FCM dari izin notifikasi sampai notifikasi ditampilkan service worker](diagrams/pwa-komunikasi-alur-web-push.svg)

Tahap subscribe dimulai ketika pengguna memberi izin notifikasi; aplikasi web mendaftarkan service worker dan memperoleh FCM registration token, lalu mengirim token itu ke backend. Tahap send terjadi ketika backend mengirim pesan melalui FCM dengan target token tersebut. Tahap receive terjadi ketika browser menerima push: service worker menangani pesan latar belakang dan menampilkan notifikasi, sedangkan halaman yang sedang aktif menangani pesan foreground sendiri. Garis putus-putus pada diagram menandai titik ketika tab ditutup; setelah titik itu, hanya backend, push service, dan service worker yang terlibat.

> [!example] Contoh
> Dibuat penulis. Sistem akademik ingin mengingatkan tenggat tugas satu jam sebelumnya. Polling, SSE, dan WebSocket gagal bila mahasiswa tidak sedang membuka situs, sehingga sistem memakai Web Push: backend mengirim pesan ke FCM dengan token mahasiswa, lalu service worker menampilkan notifikasi "Tugas IF3110 berakhir pukul 23.59". Waktu tiba notifikasi dapat bervariasi, sehingga Web Push tidak dipakai untuk data yang menuntut latensi rendah.

> [!warning] Miskonsepsi umum
> Dibuat penulis. Server sering dianggap mengirim push langsung ke browser. Server aplikasi tidak pernah membuka koneksi ke browser; server mengirim pesan ke push service milik vendor browser (misalnya FCM), dan push service yang mengantarkannya ke service worker. Karena itu pengguna harus memberi izin dan aplikasi harus memiliki service worker terdaftar.

### Langkah pengerjaan

Soal pada pola ini menanyakan cara menyampaikan informasi ketika aplikasi tidak dibuka, atau menilai pernyataan bahwa service worker dapat menampilkan notifikasi. Masukan soal adalah skenario notifikasi atau pernyataan pilihan ganda.

1. Periksa apakah penerima mungkin tidak sedang membuka aplikasi. Bila ya, hanya Web Push yang menjawab kebutuhan; polling, SSE, dan WebSocket gugur.
2. Sebut komponen yang wajib ada: izin pengguna, service worker terdaftar, push service seperti FCM, token registrasi yang disimpan backend, Push API, dan Notifications API.
3. Urutkan alurnya: subscribe, kirim token ke backend, backend mengirim ke push service, push service membangunkan service worker, service worker menampilkan notifikasi.
4. Untuk pernyataan pilihan ganda, nilai benar pernyataan bahwa service worker dapat menampilkan notifikasi dari server, dan nilai salah pernyataan bahwa server mengirim langsung ke browser tanpa push service atau bahwa notifikasi dijamin tiba seketika.
5. Tulis jawaban sebagai urutan langkah alur atau daftar opsi benar atau salah dengan alasan yang menyebut komponen pada langkah 2.

Soal terkait ada pada [Peta Soal](question-map.md#user-content-latihan-progressive-web-app-dan-teknik-komunikasi), bagian Latihan Progressive Web App dan Teknik Komunikasi.
