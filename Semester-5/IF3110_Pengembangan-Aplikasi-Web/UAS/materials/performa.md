---
title: Performance Engineering
mode: pola-ujian
---

## Konsep dan Metrik Performa

Pertemuan ini berada pada minggu ke-12, setelah mahasiswa memecah aplikasi menjadi beberapa layanan dengan Docker Compose pada Materi Microservices. Sistem yang sudah berjalan kini perlu diukur, dioptimalkan, dan diamati, sedangkan pengamatan sistem secara terus-menerus dibahas pada Materi Observability dan pengamanannya pada Materi Keamanan dan Privasi Aplikasi Web. Setelah pertemuan ini, mahasiswa diharapkan mampu mendefinisikan metrik performa, menerapkan Little's Law dan Utilization Law, memasang HTTP caching, CDN, dan Redis cache dengan invalidasi yang benar, menjalankan load test dengan k6, mengukur Core Web Vitals, menemukan bottleneck dengan profiling dan analisis query, menerapkan teknik performa frontend, serta menyusun laporan uji performa full-stack sebelum dan sesudah optimasi.

Performance engineering adalah kegiatan menguji dan menyetel perangkat lunak agar memenuhi target performa yang disyaratkan. Target itu mencakup tiga kategori, yaitu speed (kecepatan menjawab satu permintaan), scalability (kemampuan menjaga kecepatan ketika beban bertambah), dan stability (kemampuan bertahan dalam waktu lama tanpa menurun). Karena masalah performa yang baru ditemukan di produksi kira-kira sepuluh kali lebih mahal untuk diperbaiki daripada yang ditemukan saat desain, performance engineering tidak ditempatkan sebagai fase di akhir proyek, tetapi dijalin ke dalam desain, pembangunan, dan operasi.

Dua kasus nyata memperlihatkan akibatnya. Portal otoritas pajak pada 2018 kehabisan bandwidth ketika jutaan wajib pajak melapor menjelang tenggat 31 Maret, dan akar masalahnya adalah ketiadaan load model (model beban) untuk lalu lintas hari puncak. Sistem penerimaan mahasiswa di sebuah universitas membuat calon mahasiswa gagal mendaftar atau menunggu terlalu lama karena sistem memproses tumpukan pendaftaran palsu, dan akar masalahnya adalah ketiadaan batas kedalaman antrean serta rencana kapasitas.

Pekerjaan performance engineering terbagi menjadi empat bagian yang saling melengkapi:

- **Performance testing dan sizing**: load test, benchmark, dan regression suite untuk mengetahui kemampuan sistem.
- **Performance tuning**: penyetelan JVM, connection pool, database, dan sistem operasi untuk produksi.
- **System diagnostics**: profiling ujung ke ujung untuk menemukan bottleneck (komponen yang membatasi kecepatan seluruh sistem).
- **Capacity planning**: perkiraan beban produksi dan ruang sisa (headroom) untuk scaling.

Setiap bagian tersebut membutuhkan bahasa ukur yang sama, sehingga slide mendefinisikan lima metrik dasar berikut.

| Metrik | Definisi |
| --- | --- |
| Response time | Waktu dari awal permintaan sampai permintaan selesai |
| Throughput | Jumlah request atau transaksi yang selesai per detik |
| Error rate | Proporsi request yang menghasilkan error |
| Utilization | Proporsi waktu sebuah perangkat (CPU, disk) sedang sibuk |
| Queue length | Rata-rata jumlah request yang sedang menunggu |

Kelima metrik itu saling terkait: throughput dan response time menentukan panjang antrean, sedangkan throughput dan waktu layanan menentukan utilization. Hubungan kuantitatif keduanya dibahas pada bagian Hukum Dasar Performa dan Studi Kasus.

Response time tidak dilaporkan sebagai rata-rata, karena rata-rata menyembunyikan pengalaman pengguna yang paling lambat. Persentil ke-$p$ (ditulis p50, p95, p99) adalah nilai yang tidak dilampaui oleh $p$ persen request; p50 adalah median. Slide memberi 100 request dengan 90 request selesai dalam 50 ms dan 10 request selesai dalam 500 ms. Rata-ratanya 95 ms, padahal tidak ada satu pun pengguna yang mengalami 95 ms, sedangkan p95 dan p99 bernilai 500 ms dan langsung memperlihatkan bahwa 10% pengguna menunggu sepuluh kali lebih lama.

![Seratus request terurut: 90 request 50 ms, 10 request 500 ms, rata-rata 95 ms, p50 50 ms, p95 dan p99 500 ms](diagrams/performa-persentil.svg)

Diagram di atas menunjukkan alasan visualnya: garis rata-rata jatuh di celah antara dua kelompok, sedangkan penanda p95 dan p99 jatuh tepat pada kelompok lambat. Karena itu, target performa ditulis dalam persentil, misalnya "p95 di bawah 500 ms", dan pengguna yang lambat itulah yang menentukan apakah target terpenuhi.

## Hukum Dasar Performa dan Studi Kasus

Dua hukum sederhana memungkinkan kita menalar kapasitas sebelum menjalankan uji beban. Utilization Law menghubungkan utilization $U$ dengan throughput $T$ (request per detik) dan rata-rata service time $S$ (detik per request, waktu kerja murni tanpa menunggu):

$$
U = T \times S, \qquad U < 1
$$

Jika $U$ mendekati 1, perangkat menjadi jenuh (saturated): setiap request baru harus mengantre, sehingga response time melonjak tajam. Sebagai generalisasi dari hukum pada slide, untuk sumber daya dengan $c$ unit paralel, beban $T \times S$ dibagi dengan $c$ dan throughput maksimum teoretis adalah $T_{\max} = c / S$.

Little's Law menghubungkan rata-rata jumlah request di dalam sistem $q$ dengan throughput $T$ dan rata-rata response time $R$:

$$
q = T \times R
$$

Slide memberi contoh $T = 100$ req/s dan $R = 0{,}5$ s, sehingga rata-rata terdapat $q = 50$ request yang sedang diproses (in-flight). Hukum ini berlaku untuk sistem apa pun yang stabil, termasuk satu connection pool atau seluruh aplikasi, sehingga dapat dibalik untuk mencari $R = q / T$ atau $T = q / R$.

### Studi kasus sistem pemantauan transaksi

Slide menerapkan kedua hukum pada sistem pemantauan transaksi yang menerima 60.000 transaksi per jam, yaitu $60000 / 3600 \approx 16{,}7$ tx/s. Setiap transaksi melewati tiga langkah berurutan: validate, update stats, dan find exceptions. Karena transaksi datang rata-rata tiap $1/16{,}7 \approx 60$ ms, desain naif membagi 60 ms itu rata menjadi 20 ms per langkah.

Desain naif tersebut menyimpan masalah tersembunyi. Dengan 60 ms CPU per transaksi, utilization jalur transaksi saja sudah $16{,}7 \times 0{,}060 = 1$, sehingga CPU penuh tanpa sisa. Padahal ada dua beban berkala (periodic lumps) yang tidak dianggarkan, yaitu refresh lima layar display tiap 10 detik dan flush statistik dari memori ke database tiap 10 menit. Kedua beban itu tetap memakai CPU yang sama, sehingga sistem pasti tertinggal.

Desain yang direvisi bersikap konservatif: hanya 50% CPU yang boleh dipakai, karena sisanya disisihkan untuk sistem operasi dan logging. Anggarannya adalah sebagai berikut.

| Komponen | Anggaran |
| --- | --- |
| Trans validate | 3,6 ms per transaksi |
| Update stats | 7,2 ms per transaksi |
| Find exceptions | 7,2 ms per transaksi |
| Display refresh (5 layar, tiap 10 s) | 100 ms per detik |
| DB flush (tiap 10 menit) | 55 s tersebar + 10 s terkunci |

Ketiga langkah transaksi berjumlah 18 ms dengan pembagian 1/5, 2/5, dan 2/5, karena update stats dan find exceptions lebih berat daripada validasi. Display refresh berlangsung sebagai semburan tiap 10 detik, sedangkan DB flush dikerjakan tersebar sepanjang periode 10 menit lalu diakhiri lock-out (penguncian) database selama 10 detik.

Lock-out database menciptakan irama 10 menit. Selama hampir sepuluh menit, transaksi diproses normal dan statistik di-flush sedikit demi sedikit. Ketika lock-out 10 detik terjadi, transaksi tidak dapat menulis ke database, sehingga transaksi ditampung (buffered) dan setelah kunci dilepas antrean itu dikuras (queue draining). Headroom CPU yang disisakan desain konservatif itulah yang memungkinkan antrean terkuras.

Slide menutup bagian ini dengan soal "spot the bottleneck". Sebuah API e-commerce menangani 500 req/s; API memakai 4 ms compute per request di luar waktu database, setiap request menjalankan satu query SQL, connection pool PostgreSQL berisi 20 koneksi, dan service time murni tiap query adalah 15 ms. Beban database adalah $500 \times 0{,}015 = 7{,}5$ detik-koneksi per detik, yang menurut Little's Law juga berarti rata-rata 7,5 koneksi sibuk dari 20. Utilization pool adalah $7{,}5 / 20 = 0{,}375$, sehingga database belum menjadi bottleneck. Throughput maksimum teoretis pool adalah $20 / 0{,}015 \approx 1333$ req/s, tetapi batas aman perlu menyisakan headroom, misalnya sekitar 933 req/s pada $U = 0{,}7$ atau 667 req/s pada $U = 0{,}5$. Sisi API memerlukan $500 \times 0{,}004 = 2$ detik CPU per detik, artinya paling sedikit dua core penuh; jumlah core tidak diberikan soal, sehingga kesimpulan tentang API harus menyebut asumsi jumlah core.

> [!warning] Miskonsepsi umum
> Throughput maksimum $c / S$ bukan throughput yang aman. Pada $U = 1$ antrean tumbuh tanpa batas, sehingga kapasitas yang direncanakan selalu memakai batas utilization di bawah 1, seperti 50% pada studi kasus slide.

## HTTP Caching dan CDN

Caching dibutuhkan karena banyak pengguna meminta data yang sama. Pada contoh slide, pengguna A, B, dan C sama-sama mengirim `GET /products` ke origin server, sehingga origin menjalankan query database tiga kali untuk hasil yang identik. Cache menyimpan salinan respons dekat dengan pengguna, sehingga permintaan berikutnya tidak perlu sampai ke origin dan database.

Perilaku cache HTTP diatur oleh header `Cache-Control` yang dikirim server bersama respons. Direktif utamanya adalah sebagai berikut.

| Direktif | Arti |
| --- | --- |
| `max-age=N` | Simpan selama $N$ detik |
| `public` | Cache bersama (shared cache) seperti CDN boleh menyimpan |
| `private` | Hanya browser pengguna yang boleh menyimpan |
| `no-store` | Jangan pernah disimpan (data sensitif) |
| `no-cache` | Boleh disimpan, tetapi harus divalidasi ulang ke server sebelum dipakai |

Contoh kombinasi pada slide adalah `Cache-Control: max-age=300, public` untuk respons publik yang boleh disimpan lima menit, `no-store` untuk data sensitif, `no-cache` untuk data yang harus selalu dicek, dan `private, max-age=0, must-revalidate` untuk data pribadi yang harus divalidasi setiap kali.

Revalidasi dilakukan dengan ETag, yaitu penanda versi sebuah respons. Server mengirim `ETag: "abc123"` bersama respons. Ketika browser perlu memakai respons itu lagi, browser mengirim conditional GET dengan header `If-None-Match: "abc123"`. Jika data belum berubah, server membalas `304 Not Modified` tanpa body, sehingga yang melintasi jaringan hanya header; jika data berubah, server membalas `200` dengan body dan ETag baru.

CDN (Content Delivery Network) adalah jaringan server cache yang tersebar di banyak lokasi yang disebut PoP (point of presence). Pada contoh slide, pengguna di Jakarta mengirim request ke CDN edge di PoP Singapura. Jika edge sudah menyimpan salinan (cache hit), edge langsung menjawab; jika belum (cache miss), edge meneruskan request ke origin di Bandung, menerima respons beserta `Cache-Control`, menyimpannya, lalu meneruskannya ke pengguna.

![Tiga skenario: cache miss ke origin, cache hit di CDN edge, dan revalidasi dengan If-None-Match yang dijawab 304](diagrams/performa-etag-cdn.svg)

Diagram di atas memisahkan tiga situasi yang sering tertukar. Skenario A dan B menunjukkan bahwa hanya pengguna pertama yang membayar perjalanan ke origin, sedangkan pengguna berikutnya dilayani edge. Skenario C menunjukkan bahwa `no-cache` tetap menghubungi origin, tetapi hemat bandwidth karena jawaban 304 tidak membawa body.

Tidak semua respons boleh disimpan di CDN, karena cache bersama dapat menyajikan data satu pengguna kepada pengguna lain.

| Simpan di CDN | Jangan simpan di CDN |
| --- | --- |
| Static asset (JS, CSS, gambar) | Respons API yang memerlukan autentikasi |
| Respons API publik dengan `Cache-Control: public` | Konten personal, misalnya dashboard pengguna |
| HTML dari halaman SSG atau SSR | Endpoint mutasi (`POST`, `PUT`, `DELETE`) |
| Berkas unduhan | Apa pun yang memakai `Cache-Control: private` |

Pola tabel ini sederhana: respons yang sama untuk semua orang boleh dibagi, sedangkan respons yang bergantung pada identitas pengguna atau yang mengubah data tidak boleh dibagi.

> [!warning] Miskonsepsi umum
> `no-cache` tidak berarti "jangan disimpan". Arti `no-cache` adalah "simpan, tetapi validasi dulu sebelum dipakai". Direktif yang benar-benar melarang penyimpanan adalah `no-store`.

## Redis Caching

HTTP cache hanya menyimpan respons utuh di sisi klien dan jaringan, sedangkan banyak hasil query tetap dihitung ulang di server. Redis, yaitu penyimpanan key-value di memori, dipakai sebagai application cache di antara API dan database dengan pola cache-aside. Pada pola ini, aplikasi sendiri yang memeriksa cache dan mengisinya.

![Alur cache-aside: GET key ke Redis, hit langsung kembali, miss lanjut query PostgreSQL lalu SET key dengan TTL](diagrams/performa-cache-aside.svg)

Diagram tersebut menunjukkan urutan lima langkah. Go API mengirim `GET key` ke Redis (langkah 1). Jika terjadi cache hit, nilai langsung dikembalikan (langkah 2a); jika terjadi cache miss (langkah 2b), API menjalankan query ke PostgreSQL (langkah 3), menerima hasil (langkah 4), lalu menyimpan hasil itu ke Redis dengan `SET key` beserta TTL (langkah 5) agar request berikutnya menjadi hit.

Nama key harus diberi namespace dan spesifik, misalnya `product:42:detail`, `user:1001:cart`, atau `session:abc123`. Nama generik seperti `data`, `cache`, atau `temp` berisiko bertabrakan antarfitur. TTL (time-to-live), yaitu umur sebuah key sebelum dihapus otomatis, dipilih menurut jenis data:

| Jenis data | TTL yang disarankan |
| --- | --- |
| Katalog produk | 5 sampai 60 menit |
| Sesi pengguna | 30 menit (sliding, diperpanjang setiap dipakai) |
| Blacklist token autentikasi | Sampai token kedaluwarsa |
| Penghitung rate limit | Jendela 1 menit |

Bagian tersulit dari caching adalah invalidasi, yaitu memastikan cache tidak menyajikan data yang sudah usang. Slide memberi tiga strategi yang berbeda dalam kesederhanaan dan konsistensinya:

1. **TTL expiry**: data dianggap usang setelah $N$ detik; sederhana dan cocok bila keusangan singkat dapat ditoleransi.
2. **Write-through**: cache diperbarui bersamaan dengan database; konsisten, tetapi lebih rumit.
3. **Event-driven invalidation**: event penulisan database memicu penghapusan key; akurat, tetapi memerlukan sistem messaging seperti yang dibahas pada Materi Asynchronous Processing.

Pada potongan Go di slide, operasi dasar cache adalah `Set` dengan TTL, `Get` yang membedakan hit dan miss, serta `Del` ketika data sumber berubah.

Keberhasilan cache diukur dengan hit rate:

$$
\text{hit rate} = \frac{\text{hits}}{\text{hits} + \text{misses}}
$$

Nilai hits dan misses dibaca dari `redis-cli INFO stats` (field `keyspace_hits` dan `keyspace_misses`). Target hit rate setelah cache hangat dibahas lebih lanjut pada bagian Full-Stack Performance Testing.

## Load Testing dengan k6

Hukum performa memberi perkiraan, sedangkan load test membuktikan perkiraan itu dengan beban buatan. Tujuannya adalah menemukan batas atas performa sebelum pengguna menemukannya. Slide membedakan empat jenis uji menurut pertanyaan yang dijawab:

| Jenis uji | Pertanyaan yang dijawab |
| --- | --- |
| Load test | Apakah sistem berperilaku benar pada beban yang diharapkan? |
| Stress test | Pada beban berapa sistem mulai menurun? |
| Spike test | Apa yang terjadi jika beban tiba-tiba naik dua kali lipat? |
| Soak test | Apakah performa menurun setelah berjam-jam, misalnya karena memory leak atau connection pool habis? |

k6 adalah alat load testing untuk developer: skrip ujinya ditulis dalam JavaScript, programnya berupa satu binary dengan image Docker resmi, dan hasilnya dapat dikirim ke stdout, Grafana, Datadog, atau Prometheus. Metrik utamanya adalah `http_req_duration` (durasi request), `http_req_failed` (proporsi request gagal), dan `iterations` (jumlah iterasi skrip). Konfigurasi `stages` mengatur jumlah VU (virtual user, pengguna simulasi yang menjalankan skrip berulang), sedangkan `thresholds` mengubah target performa menjadi syarat lulus.

Perintah `k6 run --vus 100 --duration 60s script.js` menjalankan skrip dengan 100 VU selama 60 detik. Fungsi `check` hanya mencatat keberhasilan tiap request, sedangkan `thresholds` menentukan apakah seluruh uji lulus, sehingga threshold dapat dipakai sebagai gerbang CI.

Keluaran k6 dibaca dengan prinsip yang sama seperti bagian persentil. Contoh slide berikut menunjukkan avg 142 ms, median 98 ms, p(90) 320 ms, p(95) 480 ms, dan max 1,2 s, dengan error 0% dan 5842 iterasi.

```text
✓ status is 200
✓ response time < 300ms
http_req_duration......: avg=142ms min=48ms med=98ms max=1.2s p(90)=320ms p(95)=480ms
http_req_failed........: 0.00%
iterations.............: 5842
```

Nilai avg menyesatkan dan diabaikan bila p95 sangat berbeda; p(90) dan p(95) menggambarkan pengalaman pengguna yang lebih lambat; max adalah lonjakan sekali yang tidak perlu ditindaklanjuti kecuali terjadi konsisten; dan iterations adalah total iterasi selama jendela uji. Pada contoh ini threshold `p(95)<500` lulus dengan margin tipis, karena 480 ms hanya 20 ms di bawah batas.

Uji yang realistis mencakup seluruh alur pengguna, bukan satu endpoint. Slide menyusun skenario login, melihat daftar produk, lalu checkout, dengan tag `name` pada setiap request agar threshold dapat dibuat per endpoint: login `p(95)<300`, list `p(95)<500`, dan checkout `p(95)<800`, ditambah `http_req_failed` di bawah 1%. Token dari respons login dipakai pada request berikutnya melalui header `Authorization: Bearer`, dan checkout diharapkan berstatus 201.

## Core Web Vitals

Load test mengukur server, sedangkan pengguna merasakan halaman di browser. Core Web Vitals adalah sinyal dari Google yang diukur di lapangan (field-measured) untuk pengalaman pengguna nyata, dan terdiri atas tiga metrik:

| Metrik | Nama lengkap | Yang diukur | Batas baik |
| --- | --- | --- | --- |
| LCP | Largest Contentful Paint | Kecepatan memuat | $\le 2{,}5$ s |
| INP | Interaction to Next Paint | Responsivitas | $\le 200$ ms |
| CLS | Cumulative Layout Shift | Stabilitas visual | $\le 0{,}1$ |

LCP mengukur kapan gambar atau blok teks terbesar di viewport selesai dirender; elemen LCP biasanya hero image, judul artikel, atau foto produk. Penyebab LCP buruk adalah respons server lambat (TTFB, time to first byte, di atas 600 ms), resource yang memblokir render seperti skrip sinkron besar, pengiriman gambar yang lambat karena tanpa CDN atau gambar terlalu besar, dan client-side rendering tanpa SSR.

INP mengukur jeda dari interaksi pengguna (klik, tap, input keyboard) sampai browser memperbarui tampilan. Penyebab utama INP buruk adalah long task JavaScript yang memblokir main thread, sehingga perbaikannya adalah memecah tugas panjang dengan `setTimeout` atau `scheduler.yield()`, memindahkan pekerjaan berat ke Web Worker, dan melakukan debounce pada event handler.

CLS mengukur pergeseran tak terduga dari konten yang terlihat selama halaman dimuat. Skor satu pergeseran adalah jarak perpindahan dikalikan proporsi viewport yang terdampak. Penyebab dan perbaikannya saling berpasangan:

| Penyebab | Perbaikan |
| --- | --- |
| Gambar tanpa dimensi | Tambahkan atribut `width` dan `height` |
| Konten disisipkan di atas konten yang sudah ada | Sediakan ruang dengan `min-height` |
| Web font menyebabkan FOUT (flash of unstyled text) | Gunakan `font-display: swap` dan preload |
| Iklan dimuat setelah konten | Sediakan dimensi slot iklan |

Pengukuran dilakukan dengan Lighthouse, baik dari tab Lighthouse di Chrome DevTools untuk pemeriksaan cepat maupun dari CLI untuk hasil CI yang dapat diulang, misalnya `npx lighthouse http://localhost:3000 --output html --output-path ./lighthouse-report.html --only-categories=performance`. Praktikum membandingkan kondisi sebelum (tanpa cache dan CDN) dengan sesudah (Redis dan header CDN). Agar regresi tertangkap otomatis, Playwright dan pustaka web-vitals dipakai sebagai gerbang CI: tes mengumpulkan LCP, INP, dan CLS halaman, lalu gagal bila LCP tidak di bawah 2500 ms, INP tidak di bawah 200 ms, atau CLS tidak di bawah 0,1.

> [!warning] Miskonsepsi umum
> Skor Lighthouse yang tinggi di laptop developer tidak menjamin Core Web Vitals yang baik bagi pengguna. Core Web Vitals adalah data lapangan dari perangkat dan jaringan nyata, sedangkan Lighthouse adalah simulasi laboratorium; keduanya dipakai bersama.

## Frontend Performance

Semua metrik browser di atas ditentukan oleh rendering pipeline, yaitu urutan kerja browser dari jaringan sampai halaman dapat dipakai. Slide membaginya menjadi empat tahap: Network (DNS, TLS, TTFB), Parse (HTML, CSS, JS), Render (layout, paint, composite), dan Interactive (event handler siap).

![Rendering pipeline Network, Parse, Render, Interactive beserta metrik yang terpengaruh dan teknik perbaikannya](diagrams/performa-pipeline.svg)

Diagram tersebut menautkan setiap tahap dengan metrik yang dipengaruhinya dan teknik perbaikannya, sehingga diagnosis dapat dimulai dari tahap yang lambat. Tahap Network menentukan TTFB, tahap Parse dibebani oleh ukuran bundle, tahap Render menentukan LCP dan CLS, dan tahap Interactive menentukan INP.

Ukuran bundle JavaScript adalah masalah terbesar pada SPA (single page application), karena setiap byte JavaScript harus diunduh, di-parse, dan dikompilasi sebelum halaman dapat dirender. Bundle 1 MB pada jaringan 4G seluler memerlukan sekitar 3 detik untuk diunduh ditambah 1 sampai 2 detik untuk parse dan compile. Gejalanya adalah TTI (time to interactive) tinggi dan LCP buruk pada SPA. Isi bundle dapat diperiksa dengan `npx vite-bundle-visualizer`, yang menampilkan treemap modul terbesar.

Code splitting mengatasi masalah itu dengan memuat hanya kode yang dibutuhkan. Setiap route dijadikan chunk terpisah yang dimuat saat dibutuhkan melalui `lazy` dan dynamic `import()`, lalu dibungkus `Suspense` yang menampilkan fallback selama chunk diunduh.

Gambar biasanya mengisi 50 sampai 80% total byte sebuah halaman, sehingga optimasi gambar memberi hasil besar dengan usaha kecil:

| Teknik | Cara | Penghematan |
| --- | --- | --- |
| Format modern | Sajikan WebP atau AVIF, bukan JPEG atau PNG | 25 sampai 50% lebih kecil |
| Responsive image | `srcset` dan `sizes` | Menghindari unduhan gambar 2x pada layar 1x |
| Lazy loading | `loading="lazy"` pada gambar di bawah layar | Menunda request jaringan |
| Dimensi eksplisit | Atribut `width` dan `height` | Mencegah CLS |
| CDN resize | CDN menyajikan gambar berukuran tepat | Tidak ada gambar asli yang terlalu besar |

Dengan `srcset`, browser memilih sendiri ukuran yang sesuai lebar layar, sehingga ponsel tidak lagi selalu mengunduh gambar 1200 piksel.

```html
<img
  src="product-400.jpg"
  srcset="product-400.jpg 400w, product-800.jpg 800w, product-1200.jpg 1200w"
  sizes="(max-width: 600px) 400px, (max-width: 1200px) 800px, 1200px"
  width="1200" height="800" loading="lazy" alt="Product" />
```

Resource hint memberi tahu browser apa yang perlu disiapkan lebih awal. `preload` mengambil resource penting sekarang juga, sebelum parser menemukannya, misalnya font atau data `/api/products`; `prefetch` mengambil resource pada waktu senggang untuk navigasi berikutnya, misalnya chunk checkout; dan `preconnect` membuka TCP dan TLS ke domain lain lebih awal, misalnya ke CDN.

```html
<link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossorigin />
<link rel="preload" href="/api/products" as="fetch" crossorigin />
<link rel="prefetch" href="/chunks/checkout.js" />
<link rel="preconnect" href="https://cdn.example.com" />
```

Web font perlu ditangani agar teks tidak hilang dan tata letak tidak bergeser. `font-display: swap` langsung menampilkan font cadangan lalu menggantinya ketika web font selesai dimuat, sehingga teks tidak pernah tak terlihat. Pergantian font itu sendiri dapat menggeser tata letak, sehingga font cadangan diselaraskan ukurannya dengan `size-adjust` dan `ascent-override`.

Daftar panjang juga membebani render. Virtualisasi, misalnya dengan `FixedSizeList` dari react-window, hanya merender item yang terlihat di layar, sehingga daftar ribuan produk tetap ringan.

Slide merangkum teknik frontend sebagai pasangan gejala, diagnosis, dan perbaikan:

| Gejala | Diagnosis | Perbaikan |
| --- | --- | --- |
| LCP lambat | Bundle besar memblokir render | Code splitting dan lazy route |
| LCP lambat | Gambar terlalu besar | WebP, `srcset`, lazy loading |
| LCP lambat | Font memblokir render | `font-display: swap` dan preload |
| INP buruk | Long task JS saat klik | Pecah tugas, Web Worker, debounce |
| CLS tinggi | Gambar tanpa dimensi | Atribut `width` dan `height` |
| CLS tinggi | Pergeseran saat font berganti | Font cadangan dengan `size-adjust` |
| JS awal lambat | Dependency tidak terpakai | Analisis bundle dan tree-shaking |

### Langkah browser membuka SPA

Soal UAS berulang kali meminta langkah browser ketika membuka sebuah SPA, kadang melalui proxy, lalu menanyakan mengapa first load lambat. Jawabannya menggabungkan materi HTTP sebelum UTS dengan rendering pipeline dan bundle di atas. Uraian langkah jaringan berikut disusun penulis sebagai konteks karena slide pertemuan ini hanya menyebut tahap Network secara ringkas.

Ketika pengguna mengetik `https://www.edunex.itb.ac.id` dan browser dikonfigurasi memakai proxy `www.cache.itb.ac.id:8080`, browser tidak menghubungi server Edunex secara langsung. Browser lebih dahulu me-resolve nama proxy melalui DNS, membuka koneksi TCP ke proxy pada port 8080, lalu, karena URL memakai HTTPS, mengirim `CONNECT www.edunex.itb.ac.id:443 HTTP/1.1`. Proxy me-resolve nama server, membuka TCP ke port 443, dan membalas `200 Connection Established`, sehingga terbentuk tunnel. Sejak saat itu proxy hanya meneruskan byte terenkripsi dan tidak dapat membaca atau menyimpan isi respons. Browser kemudian melakukan TLS handshake dengan server melalui tunnel tersebut, memverifikasi sertifikat, dan menyepakati kunci sesi.

Di dalam koneksi terenkripsi itu, browser mengirim `GET /` dan menerima `index.html`. Pada SPA, HTML ini hanya kerangka kecil berisi elemen kosong seperti `<div id="root">` serta tag `<link>` dan `<script>`. Saat mem-parse HTML, browser menemukan tag tersebut dan meminta CSS serta bundle JavaScript. Setelah bundle diunduh, di-parse, dan dijalankan, kode aplikasi memanggil API dengan `fetch` untuk mengambil data JSON dan memicu permintaan gambar PNG. Terakhir, framework membangun DOM dari data itu, browser melakukan layout, paint, dan composite, lalu event handler terpasang dan halaman menjadi interaktif.

![Diagram urutan browser, DNS, proxy, dan server Edunex dari DNS sampai render](diagrams/performa-spa-proxy.svg)

Diagram urutan tersebut memperlihatkan dua hal yang menjadi inti jawaban. Pertama, langkah 1 sampai 4 adalah biaya koneksi sebelum satu byte konten pun diterima. Kedua, langkah 5 sampai 7 berantai: bundle baru diketahui setelah HTML di-parse, dan data JSON baru diminta setelah bundle berjalan, sehingga setiap langkah menunggu langkah sebelumnya.

Bila URL memakai HTTP biasa, browser tidak mengirim `CONNECT`, tetapi mengirim request lengkap ke proxy dengan URL absolut, misalnya `GET http://www.edunex.itb.ac.id/ HTTP/1.1`. Proxy dapat membaca request itu, menyimpan respons di cache-nya, dan melayani pengguna berikutnya langsung dari cache, sesuai header `Cache-Control`. Bila proxy mewajibkan autentikasi, proxy membalas `407 Proxy Authentication Required` dan browser mengulang request dengan header `Proxy-Authorization`. Tanpa proxy, browser me-resolve nama server Edunex atau CDN-nya sendiri dan langsung membuka TCP dan TLS ke sana.

Soal UAS 2022/2023 menanyakan komponen yang terlibat di browser. Arsitektur referensi browser yang lazim dipakai dalam buku teks terdiri atas user interface (bilah alamat, tombol), browser engine (penghubung UI dan rendering engine), rendering engine (parse HTML dan CSS, layout, paint), networking (DNS, TCP, TLS, HTTP, proxy), JavaScript interpreter (menjalankan bundle SPA), UI backend (menggambar widget dasar memakai sistem operasi), dan data persistence (cookie, cache, localStorage, IndexedDB). Setiap langkah membuka SPA dapat dipetakan ke komponen tersebut: langkah jaringan dikerjakan networking, parsing dan render oleh rendering engine, eksekusi bundle oleh JavaScript interpreter, dan cache oleh data persistence.

First load SPA lambat karena beberapa sebab yang saling menguatkan. Browser harus membangun koneksi baru (DNS, TCP, CONNECT, TLS) tanpa bantuan cache; bundle JavaScript berukuran besar harus diunduh, di-parse, dan dikompilasi sebelum apa pun tampil; konten baru dirender setelah JavaScript berjalan dan API menjawab, sehingga terjadi rantai request berurutan; dan cache browser maupun CDN masih kosong. Kunjungan berikutnya lebih cepat karena asset ber-hash dilayani dari cache browser atau CDN, data dapat divalidasi dengan ETag, dan koneksi dapat dipakai ulang. Mitigasinya mengikuti tabel teknik di atas: code splitting dan lazy route, tree-shaking, kompresi dan format gambar modern, `Cache-Control` panjang untuk asset ber-hash, CDN, `preconnect` dan `preload`, serta SSR atau SSG agar HTML pertama sudah berisi konten.

Slide pertemuan ini tidak membahas HTTP/2, tetapi soal pilihan ganda UAS pernah menanyakannya dan topik ini berkaitan langsung dengan banyaknya request saat first load, sehingga ringkasan berikut disusun penulis sebagai konteks. HTTP/1.1 mengirim pesan berbentuk teks dan sudah memakai persistent connection (keep-alive), sehingga satu koneksi TCP dapat dipakai ulang untuk beberapa request secara berurutan; namun pada satu koneksi hanya satu respons yang dapat ditunggu pada satu waktu, sehingga browser membuka beberapa koneksi paralel. HTTP/2 mengubah pesan menjadi binary protocol yang dipecah menjadi frame, melakukan multiplexing sehingga banyak request dan respons berjalan bersamaan di satu koneksi TCP, dan mengompresi header dengan HPACK. Body tidak dikompresi oleh HTTP/2 itu sendiri; kompresi body tetap dilakukan melalui `Content-Encoding` seperti gzip atau br, sama seperti pada HTTP/1.1.

> [!warning] Miskonsepsi umum
> Proxy pada URL HTTPS tidak dapat meng-cache halaman Edunex. Setelah `CONNECT`, proxy hanya meneruskan byte terenkripsi, sehingga caching untuk HTTPS terjadi di browser dan di CDN milik situs, bukan di proxy sekolah atau kantor.

## Optimasi Database

Banyak masalah performa API berakar di database, sehingga slide mendaftar lima jebakan yang paling sering terjadi:

- `SELECT *` mengambil kolom yang tidak dipakai dan memboroskan jaringan serta memori.
- Index tidak ada pada kolom yang dipakai untuk filter atau join.
- Pola N+1 query, yaitu mengambil $N$ data terkait dengan $N$ query terpisah setelah satu query induk.
- Query tanpa batas (tanpa `LIMIT`) yang dapat mengembalikan jutaan baris.
- Lock contention, yaitu transaksi panjang yang menahan lock sehingga transaksi lain menunggu.

Jebakan tersebut ditemukan dengan `EXPLAIN ANALYZE`, yang menjalankan query dan menampilkan rencana eksekusi beserta waktu sebenarnya. Contoh slide berikut mencari 20 pesanan terbaru milik satu pengguna.

Rencana itu dibaca dari kata kunci dan angkanya. `Seq Scan` berarti PostgreSQL membaca seluruh tabel baris demi baris, `Rows Removed by Filter: 95432` berarti hampir seratus ribu baris dibaca hanya untuk dibuang, dan waktu eksekusi 231,6 ms sangat besar untuk 20 baris hasil. Seq Scan pada tabel besar menandakan index yang hilang, sehingga perbaikannya adalah index pada `user_id`, idealnya index gabungan `(user_id, created_at)` agar pengurutan juga terbantu. Laporan praktikum slide mencatat query terlambat turun dari 231 ms menjadi 0,8 ms setelah perbaikan semacam ini.

Query lambat juga dapat dikumpulkan selama uji beban. Pengaturan `log_min_duration_statement = 100` pada PostgreSQL mencatat setiap query yang lebih lama dari 100 ms, sedangkan view `pg_stat_statements` dapat diurutkan menurut `mean_exec_time` untuk melihat sepuluh query dengan rata-rata waktu eksekusi terbesar selama k6 berjalan.

```sql
SELECT query, mean_exec_time, calls, total_exec_time
FROM pg_stat_statements
ORDER BY mean_exec_time DESC
LIMIT 10;
```

> [!warning] Miskonsepsi umum
> `cost` pada `EXPLAIN` bukan milidetik. Nilai `cost` adalah satuan perkiraan internal planner; waktu nyata dibaca dari `actual time` dan `Execution Time`, yang hanya muncul bila memakai `EXPLAIN ANALYZE`.

## Full-Stack Performance Testing

Slide referensi menutup materi dengan bacaan lanjutan tentang caching, k6, Core Web Vitals, Redis, PostgreSQL, dan profiling Go; bagian-bagian sebelumnya merangkum konsep yang dipakai dari sumber tersebut.

Masalah performa dapat bersembunyi di lapisan mana pun, sehingga pengujian full-stack berarti melakukan satu pengukuran di setiap lapisan. Slide menyusun lima lapisan dari atas ke bawah beserta alatnya: browser atau frontend (Lighthouse, Playwright, web-vitals), API (k6, full user journey, SLO per endpoint), cache (hit rate dan eviction rate Redis), database (`EXPLAIN ANALYZE`, slow query log), dan unit atau fungsi (Go benchmark, pprof).

Lapisan terbawah diukur dengan benchmark Go. Fungsi `BenchmarkProductList` memanggil `repo.List` sebanyak `b.N` kali setelah `b.ResetTimer()`, lalu `go test -bench=BenchmarkProductList -benchmem ./...` melaporkan, misalnya, 1203 iterasi dengan 985.234 ns/op, 4128 B/op, dan 62 allocs/op. Untuk mengetahui fungsi mana yang menghabiskan CPU saat beban nyata, endpoint pprof dipasang dengan `import _ "net/http/pprof"` pada port 6060, profil CPU 30 detik direkam dengan `go tool pprof` selama k6 berjalan, lalu divisualisasikan sebagai flamegraph dengan perintah `web`.

Lapisan cache diukur dengan hit rate dari `redis-cli INFO stats` selama k6 berjalan. Target hit rate setelah cache hangat berbeda menurut jenis data, karena data dengan kardinalitas tinggi (banyak kombinasi kunci yang berbeda) sulit berulang:

| Target cache | Hit rate yang diharapkan |
| --- | --- |
| Katalog produk | Di atas 90% |
| Sesi pengguna | Di atas 95% |
| Hasil pencarian | 50 sampai 70% (kardinalitas tinggi) |

Hasil semua lapisan dikumpulkan dalam satu laporan sebelum dan sesudah optimasi, yang menjadi luaran praktikum:

| Lapisan | Alat | Metrik | Baseline | Sesudah | Lulus |
| --- | --- | --- | --- | --- | --- |
| Frontend | Lighthouse | LCP | 4,2 s | 1,8 s | Ya |
| Frontend | Playwright web-vitals | CLS | 0,18 | 0,04 | Ya |
| API (list) | k6 | p95 latency | 820 ms | 310 ms | Ya |
| API (checkout) | k6 | p95 latency | 1,4 s | 740 ms | Ya |
| API | k6 | Error rate | 0,3% | 0,0% | Ya |
| Cache | redis-cli | Hit rate | 0% | 94% | Ya |
| DB | pg_stat_statements | Query terlambat | 231 ms | 0,8 ms | Ya |
| Unit | go benchmark | ns/op (`repo.List`) | 985 k | 320 k | Ya |

Laporan ini memperlihatkan bahwa perbaikan di lapisan bawah merambat ke atas. Index yang memangkas query dari 231 ms menjadi 0,8 ms dan cache dengan hit rate 94% ikut menurunkan p95 endpoint list sekitar 62%, dari 820 ms menjadi 310 ms, sedangkan optimasi frontend menurunkan LCP sekitar 57%, dari 4,2 s menjadi 1,8 s.

Praktikum menjalankan delapan langkah: menambah Redis cache pada endpoint daftar produk, menjalankan k6 untuk mencatat baseline p95 per endpoint, menghangatkan cache dan mengulang k6, menjalankan Lighthouse untuk mencatat LCP, INP, dan CLS, menambah header `Cache-Control` pada static asset lalu mengulang Lighthouse, menerapkan satu optimasi frontend (code splitting, lazy loading gambar, atau preload), menambah index yang hilang dan membandingkan `EXPLAIN ANALYZE`, lalu mengisi tabel laporan full-stack.

Inti pertemuan ini dapat dirangkum dalam beberapa prinsip. Performa adalah disiplin rekayasa, bukan perbaikan menit terakhir; persentil (p95, p99) selalu dilaporkan, bukan rata-rata; Little's Law dan Utilization Law memungkinkan penalaran kapasitas sebelum pengujian; HTTP caching dan CDN menghilangkan perjalanan ke origin yang tidak perlu; Redis cache-aside mengurangi beban database dengan TTL dan invalidasi sebagai bagian tersulit; threshold k6 menjadikan performa gerbang CI untuk seluruh alur pengguna; Core Web Vitals mengukur pengalaman pengguna nyata; teknik frontend utama adalah code splitting, optimasi gambar, preload, dan virtualisasi daftar; dan pengujian full-stack berarti satu pengukuran di setiap lapisan. Pertemuan berikutnya melanjutkan pengukuran ini ke sistem yang sedang berjalan melalui logging, metrik, tracing, dan SLO pada Materi Observability.

> [!warning] Miskonsepsi umum
> Lulus satu lapisan tidak berarti sistem cepat. Benchmark fungsi yang cepat dapat tetap menghasilkan p95 API yang lambat bila hit rate cache rendah atau query tanpa index, sehingga laporan harus mencakup semua lapisan.
