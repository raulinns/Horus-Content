---
title: From Classroom to Production
mode: pola-ujian
---

## Public API, WebGL, dan Three.js

Kuliah terakhir ini menelusuri perjalanan sebuah aplikasi dari demo yang hanya berjalan di laptop menjadi produk yang ditemukan orang, dipakai, dan dapat diukur. Perjalanan itu dibagi menjadi empat tahap yang berurutan. Tahap pertama, build, memakai teknologi baru dan public API (Three.js dan data blockchain). Tahap kedua, ship, menayangkan aplikasi secara online dengan kadar produksi secukupnya. Tahap ketiga, get discovered, membuat aplikasi dapat ditemukan oleh search engine dan AI answer engine. Tahap keempat, measure and improve, mengukur performa, aksesibilitas, dan pemakaian fitur. Seluruh kuliah memakai satu contoh berjalan, yaitu Live Block Tower: bar chart 3D dari blok-blok Ethereum terbaru.

![Empat tahap Build, Ship, Get discovered, dan Measure and improve dengan umpan balik dari pengukuran ke pembangunan](diagrams/produksi-perjalanan.svg)

Gambar di atas menunjukkan bahwa keempat tahap membentuk rantai, dan setiap tahap menjawab kekurangan tahap sebelumnya. Aplikasi yang sudah dibangun belum berguna selama hanya ada di `localhost`; aplikasi yang sudah online belum tentu ditemukan; aplikasi yang ditemukan belum tentu cepat, inklusif, dan dipakai fiturnya. Panah putus-putus menutup rantai itu: data pengukuran menjadi dasar keputusan untuk iterasi berikutnya.

Dengan alur tersebut, kuliah ini menargetkan enam kemampuan. Mahasiswa dapat mengonsumsi public API dengan `fetch` dan `async`/`await` lalu memvisualisasikannya dengan Three.js, menjelaskan mengapa API key tidak boleh berada di kode frontend, men-deploy static web app ke URL publik, membuat halaman dapat ditemukan search engine dan AI answer engine, mengukur performa (Core Web Vitals) dan aksesibilitas (WCAG), serta melacak pemakaian fitur dengan event Google Analytics 4 (GA4) atas persetujuan user.

### Public API dan aturan kunci

Public API adalah antarmuka yang memungkinkan aplikasi memakai data atau layanan yang tidak dibangun sendiri, misalnya cuaca (Open-Meteo), peta, pembayaran, model AI, atau node blockchain. Dengan public API, aplikasi menjadi komposisi layanan: browser memanggil `fetch` ke public API, API mengembalikan JSON, lalu JSON itu ditampilkan pada UI berupa HTML atau scene Three.js.

Sebelum memakai sebuah public API, empat hal perlu diperiksa karena masing-masing dapat menggagalkan aplikasi di produksi.

- **Auth**: apakah API tidak memakai kunci, memakai API key, atau memakai OAuth? Jenis auth menentukan apakah aplikasi cukup berupa static site atau memerlukan backend.
- **Rate limit**: berapa request per menit yang diizinkan? Batas ini menentukan perlunya caching.
- **CORS** (Cross-Origin Resource Sharing): apakah API mengizinkan panggilan langsung dari browser? Jika tidak, panggilan harus lewat server.
- **Terms and uptime**: apakah syarat pemakaian dan ketersediaannya dapat diandalkan di produksi?

Pemeriksaan auth berujung pada aturan emas kuliah ini: kunci tetap di server. Semua file JavaScript frontend dikirim ke setiap browser, sehingga kunci yang ditulis di `main.js` dapat disalin siapa pun yang membuka DevTools pada tab Network.

![Pola salah mengirim kunci ke browser dan pola benar memanggil backend yang membaca kunci dari environment variable](diagrams/produksi-kunci-server.svg)

Bagian atas gambar memperlihatkan pola yang salah: browser memanggil API pihak ketiga langsung dengan kunci di URL, sehingga kunci ikut terlihat di lalu lintas jaringan. Bagian bawah memperlihatkan pola yang benar: browser hanya memanggil endpoint milik sendiri, misalnya `/api/data` pada server atau serverless function; server membaca kunci dari environment variable, memanggil API pihak ketiga, lalu mengembalikan hasilnya ke browser. Pada kuliah ini, contoh-contohnya sengaja memakai API tanpa kunci, sehingga static site sudah cukup.

> [!warning] Miskonsepsi umum
> Dibuat penulis. "Kunci aman asalkan kode JavaScript di-minify atau disimpan di variabel yang tidak ditampilkan." Anggapan ini keliru. Minify hanya mengubah bentuk kode, sedangkan request tetap membawa kunci dalam bentuk asli dan terlihat di tab Network. Satu-satunya cara agar kunci tidak bocor adalah tidak pernah mengirimkannya ke browser.

### Mengapa WebGL dan Ethereum

Slide memilih WebGL dan Ethereum karena keduanya mewakili dua cara aplikasi web meminjam kemampuan yang tidak dimilikinya sendiri. Cara pertama adalah perangkat keras lokal: browser sudah membuka akses ke GPU user melalui WebGL, sehingga Three.js dapat menggambar 3D real-time tanpa instalasi apa pun. Cara kedua adalah jaringan jarak jauh: jaringan Ethereum tidak memiliki satu server pusat, sehingga gateway (RPC provider) menjembatani aplikasi ke jaringan itu melalui HTTPS biasa. Keduanya memakai keterampilan yang sudah dimiliki mahasiswa, yaitu `fetch`, `async`/`await`, JSON, dan penanganan error.

### Dari OpenGL ke WebGL ke Three.js

Three.js berdiri di atas sejarah standar grafis yang berlapis. OpenGL (1992) adalah API standar berbahasa C untuk berkomunikasi dengan GPU di desktop. OpenGL ES adalah versi yang lebih kecil untuk ponsel dan perangkat embedded. WebGL kemudian membuka OpenGL ES ke JavaScript melalui elemen `<canvas>`, sehingga tidak diperlukan plugin. Three.js berada di atas WebGL dan menyembunyikan sebagian besar kerumitannya.

| Lapisan | Yang ditulis programmer |
| --- | --- |
| Three.js | `new THREE.Mesh(...)` |
| WebGL 2 (setara OpenGL ES 3.0) | Buffer dan shader dalam GLSL |
| Browser dan driver GPU | Ditangani otomatis |
| Perangkat keras GPU | Ditangani otomatis |

Tabel ini menunjukkan bahwa semakin tinggi lapisannya, semakin sedikit detail yang harus ditulis programmer. Lapisan WebGL masih menuntut programmer mengelola buffer dan shader sendiri, sedangkan Three.js cukup diberi objek seperti mesh.

Alasan GPU dibutuhkan terlihat dari jumlah pekerjaannya. Layar 1080p memiliki sekitar 2 juta piksel, dan pada 60 fps (frame per second) layar itu membutuhkan sekitar 124 juta warna piksel per detik. CPU hanya memiliki sedikit core, sedangkan GPU memiliki ribuan core yang mengolah piksel secara paralel. WebGL memberikan kemampuan itu kepada JavaScript tanpa instalasi dan tanpa plugin, baik di ponsel maupun laptop. Teknologi ini sudah lazim ditemui pada Google Maps dan Google Earth 3D, product viewer dan configurator (mobil, furnitur, sepatu), visualisasi data interaktif, game browser, design tool, dan virtual tour.

> [!example] Contoh
> Dihitung ulang oleh penulis dari angka slide. Layar 1080p berukuran $1920 \times 1080 = 2.073.600$ piksel, yaitu sekitar 2 juta. Pada 60 fps, jumlah warna piksel per detik adalah $2.073.600 \times 60 = 124.416.000$, yaitu sekitar 124 juta. Dari target yang sama, setiap frame hanya mendapat jatah waktu $1000/60 \approx 16{,}67$ ms; pada 30 fps jatahnya $33{,}33$ ms dan pada 120 fps $8{,}33$ ms. Artinya, seluruh kerja JavaScript dan GPU untuk satu frame harus selesai dalam jatah itu agar animasi tetap mulus.

### Cara GPU menggambar satu frame

Setiap frame digambar melalui pipeline yang tetap. Vertices (titik sudut) menggambarkan bentuk objek; sebuah kubus, misalnya, memiliki 8 titik sudut dan 12 segitiga karena setiap sisi dari enam sisinya tersusun atas dua segitiga. Shader adalah program kecil dalam bahasa GLSL yang berjalan di GPU. Vertex shader menempatkan setiap titik menurut posisi kamera, rasterization mengubah segitiga menjadi fragment, dan fragment shader mewarnai setiap piksel berdasarkan material dan cahaya. Hasil akhirnya adalah piksel pada `<canvas>`, digambar sekitar 60 kali per detik.

![Lapisan Three.js sampai GPU di kiri dan pipeline satu frame dari vertices sampai piksel di kanan](diagrams/produksi-pipeline-gpu.svg)

Kolom kanan gambar juga memetakan istilah Three.js ke pipeline tersebut: Geometry berisi vertices, Material menentukan shader, Camera menentukan sudut pandang, dan Renderer menggambar hasilnya ke canvas. Pemetaan ini penting karena programmer Three.js tidak menulis shader secara langsung, tetapi setiap objek yang ia buat tetap berakhir sebagai data dan program di salah satu langkah pipeline.

### Mengapa memakai library dan konsep Three.js

Raw WebGL membutuhkan sekitar 100 baris hanya untuk satu segitiga berwarna. Programmer harus meng-compile dan me-link shader yang ditulis sebagai string GLSL, membuat dan mengisi vertex buffer, menulis sendiri matematika matriks kamera, serta menangani resize, pencahayaan, dan pemuatan model 3D. Three.js memangkas pekerjaan itu sehingga satu kubus cukup ditulis dalam sekitar 10 baris. Three.js menyediakan scene graph, yaitu objek tersusun sebagai pohon sehingga anak-anak objek ikut bergerak ketika parent digeser; kamera, cahaya, dan material siap pakai; serta loader untuk model 3D (glTF), tekstur, dan font. Hubungannya serupa dengan memakai `fetch` alih-alih socket mentah.

Three.js adalah library JavaScript yang membuat WebGL, yaitu 3D berakselerasi GPU di browser, mudah dipakai. Library ini dipakai untuk product viewer, visualisasi data, game, dan interactive storytelling. Enam konsep berikut menyusun setiap aplikasi Three.js.

| Konsep | Peran |
| --- | --- |
| Scene | Wadah untuk semua objek 3D |
| Camera | Titik tempat kita memandang |
| Renderer | Menggambar scene pada `<canvas>` |
| Mesh | Geometry (bentuk) ditambah Material (permukaan) |
| Light | Membuat material terlihat |
| Animation loop | Menggambar ulang setiap frame |

Tabel ini dibaca sebagai satu alur: mesh dan light dimasukkan ke scene, camera menentukan sudut pandang, renderer menggambar scene dari camera itu, dan animation loop mengulangi penggambaran pada setiap frame.

### Demo Hello Three.js

Demo pertama menerapkan keenam konsep tersebut dalam satu halaman. Import map memetakan nama `three` ke berkas modul di CDN, sehingga tidak diperlukan bundler.

```html
<script type="importmap">
{ "imports": { "three": "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js" } }
</script>
<canvas id="scene" style="width:100%;height:400px;display:block"></canvas>
<script type="module">
  import * as THREE from "three";
  const canvas = document.getElementById("scene");
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
  camera.position.set(0, 2, 6);
  const cube = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1),
                              new THREE.MeshStandardMaterial({ color: 0x3b82f6 }));
  const sun = new THREE.DirectionalLight(0xffffff, 1.5);
  sun.position.set(3, 5, 4);
  scene.add(cube, sun, new THREE.AmbientLight(0xffffff, 0.5));
  renderer.setAnimationLoop(() => { cube.rotation.y += 0.01; renderer.render(scene, camera); });
</script>
```

Urutan kode mengikuti tabel konsep. `WebGLRenderer` diikat ke canvas, `Scene` dibuat sebagai wadah, dan `PerspectiveCamera` diberi sudut pandang 50 derajat, rasio aspek canvas, serta batas dekat 0,1 dan jauh 100. Mesh kubus menggabungkan `BoxGeometry` dengan `MeshStandardMaterial`; material jenis ini bereaksi terhadap cahaya, sehingga `DirectionalLight` dan `AmbientLight` diperlukan agar kubus terlihat. Terakhir, `setAnimationLoop` memutar kubus 0,01 radian per frame dan menggambar ulang scene.

> [!warning] Miskonsepsi umum
> Dibuat penulis. "Three.js adalah pengganti WebGL yang berjalan tanpa GPU." Anggapan ini keliru. Three.js hanya lapisan di atas WebGL; setiap mesh tetap diterjemahkan menjadi buffer dan shader yang dijalankan GPU melalui WebGL. Jika browser atau perangkat tidak mendukung WebGL, Three.js dengan `WebGLRenderer` juga tidak dapat menggambar.

### Langkah pengerjaan

Langkah ini dipakai untuk soal yang meminta arsitektur, komponen, implementasi, dan alasan bagi aplikasi web 3D interaktif, misalnya aplikasi simulasi laboratorium 3D dengan realtime interaction dan manipulasi objek 3D.

1. **Input soal**: daftar fitur (tampilan 3D, manipulasi objek, interaksi antar-user, sumber data), jumlah user, dan pertanyaan yang diminta (arsitektur, komponen, implementasi, alasan, metrik).
2. Tetapkan gaya arsitektur secara eksplisit. Untuk aplikasi 3D multi-user, pilihan yang wajar adalah client-server: rendering 3D di client (browser), sedangkan state bersama, autentikasi, dan penyimpanan di server. Sebutkan bahwa rendering di client memanfaatkan GPU user melalui WebGL, sehingga server tidak menanggung beban grafis.
3. Uraikan komponen client: Renderer (`WebGLRenderer` di atas `<canvas>`), Scene, Camera, Mesh (Geometry dan Material), Light, animation loop, serta penangkap input manipulasi objek (event pointer; pemilihan objek dengan raycasting adalah tambahan penulis di luar slide). Tambahkan loader model glTF bila objek laboratorium berupa model 3D.
4. Uraikan komponen server dan data: backend API yang menyimpan kunci di environment variable, database untuk state dan hasil, serta public API atau gateway bila ada data eksternal. Untuk realtime interaction, sebutkan kanal real-time (WebSocket atau WebRTC) dan rujuk materi [WebRTC](webrtc.md) serta [Progressive Web App dan Teknik Komunikasi](pwa-komunikasi.md) untuk pemilihannya.
5. Uraikan komponen produksi: hosting dengan URL publik dan HTTPS, penanganan kegagalan (`try`/`catch`, data fallback, pesan ramah), versioning dengan Git, aksesibilitas (canvas dengan `role="img"` dan `aria-label`, tombol jeda, reduced motion), dan pengukuran (Core Web Vitals, FPS, event GA4).
6. Untuk setiap komponen, tulis implementasi konkret (nama kelas atau API) dan alasannya dalam satu kalimat yang mengaitkan komponen dengan fitur soal.
7. **Bentuk jawaban akhir**: satu kalimat gaya arsitektur, lalu tabel "komponen, implementasi, alasan" yang dikelompokkan menjadi client, server, real-time, dan produksi.

Soal terkait: Latihan From Classroom to Production pada Peta Soal.

## Ethereum sebagai Public API

Bagian kedua dari tahap build memperkenalkan sumber data yang tidak dimiliki satu perusahaan pun, yaitu blockchain. Sebuah blok membungkus sejumlah transaksi beserta hash (sidik jari) dari blok sebelumnya. Karena setiap blok menyimpan hash blok sebelumnya, perubahan pada satu blok lama mengubah hash-nya dan memutus semua tautan sesudahnya. Ribuan node masing-masing menyimpan salinan lengkap, dan node-node itu menyepakati blok baru melalui consensus tanpa satu pemilik tunggal. Hasilnya adalah database publik yang append-only (hanya dapat ditambah) dan tamper-evident (perubahan langsung ketahuan).

> [!example] Contoh
> Dari slide 14. Blok #100 memiliki hash `4a7e...` dan memuat 182 transaksi. Blok #101 menyimpan `prev: 4a7e...`, memiliki hash `c31b...`, dan memuat 145 transaksi. Blok #102 menyimpan `prev: c31b...`, memiliki hash `77d0...`, dan memuat 210 transaksi. Jika satu transaksi di blok #100 diubah, hash blok #100 tidak lagi `4a7e...`, sehingga penunjuk `prev` pada blok #101 tidak cocok dan rantai sesudahnya putus.

### Ethereum sebagai blockchain yang dapat diprogram

Ethereum adalah blockchain yang dapat diprogram. Lima konsep berikut cukup untuk membaca datanya.

| Konsep | Arti |
| --- | --- |
| Account | Alamat seperti `0x71C7…976F`, dimiliki user (melalui private key) atau oleh contract |
| Transaction | Permintaan bertanda tangan: mengirim ETH atau memanggil smart contract |
| Smart contract | Program yang tersimpan di chain; siapa pun dapat memanggilnya, tidak ada yang dapat mengubahnya diam-diam |
| Gas | Biaya (dalam ETH) untuk komputasi yang dipakai sebuah transaksi |
| Block | Diproduksi sekitar setiap 12 detik dan memuat banyak transaksi |

Tabel ini menunjukkan bahwa membaca dan menulis memiliki biaya yang berbeda. Membaca account atau block tidak memerlukan tanda tangan, sedangkan menulis selalu berupa transaksi bertanda tangan yang membayar gas.

Bagi aplikasi, Ethereum memberikan empat manfaat. Datanya terbuka, sehingga siapa pun dapat membacanya tanpa meminta API key kepada perusahaan. Datanya dapat diverifikasi karena didukung hash kriptografis dan tanda tangan. Jaringannya selalu aktif karena tidak ada satu server yang dapat mati. Smart contract-nya dapat diprogram dan dipanggil siapa pun. Namun, manfaat itu dibayar dengan tiga trade-off: ada biaya, setiap blok memerlukan sekitar 12 detik, dan semua data bersifat publik. Contoh penerapannya adalah block explorer (misalnya Etherscan), wallet dan pembayaran stablecoin, dashboard DeFi dan NFT, serta sertifikat dan catatan rantai pasok yang dapat diverifikasi.

> [!example] Contoh
> Dihitung ulang oleh penulis dari waktu blok slide. Jika satu blok terbentuk setiap 12 detik, maka dalam satu menit terbentuk $60/12 = 5$ blok, dalam satu jam $3600/12 = 300$ blok, dan dalam sehari $86400/12 = 7200$ blok. Tujuh blok berurutan pada Live Block Tower mencakup 6 selang, yaitu sekitar $6 \times 12 = 72$ detik aktivitas jaringan.

### Menjangkau Ethereum melalui gateway

Menjalankan node sendiri membutuhkan lebih dari 1 TB penyimpanan dan waktu sinkronisasi berjam-jam sampai berhari-hari. Karena itu, aplikasi web memakai gateway (RPC provider) yang menjalankan node atas nama aplikasi dan membuka JSON-RPC melalui HTTPS. Contohnya adalah PublicNode, Infura, dan Alchemy; tier gratisnya memiliki rate limit.

![Aplikasi web bertukar JSON-RPC dengan gateway yang meneruskan ke node Ethereum, sedangkan penulisan lewat wallet](diagrams/produksi-gateway-ethereum.svg)

Gambar ini memisahkan dua jalur yang berbeda sifatnya. Jalur baca berjalan dari aplikasi ke gateway lalu ke node; jalur ini gratis, tidak memerlukan wallet, dan diperlakukan seperti public API biasa. Jalur tulis (garis putus-putus) mengharuskan wallet seperti MetaMask meminta user menandatangani transaksi, membayar gas, dan hasilnya tidak dapat dibatalkan. Karena itu, latihan penulisan dilakukan di testnet seperti Sepolia.

### JSON-RPC sebagai public API

Dari sudut pandang aplikasi web, blockchain adalah database publik yang append-only dan direplikasi di banyak node. Node Ethereum membuka JSON-RPC API melalui HTTP POST biasa, sehingga cukup dipanggil dengan `fetch`.

```js
const res = await fetch("https://ethereum-rpc.publicnode.com", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "eth_blockNumber", params: [] })
});
const { result } = await res.json();   // e.g. "0x1612a3f" (hex)
console.log(parseInt(result, 16));      // latest block number
```

Badan request selalu memuat empat field: versi `jsonrpc`, `id` untuk mencocokkan jawaban, nama `method`, dan `params`. Nilai yang dikembalikan berupa string heksadesimal, sehingga `parseInt(result, 16)` diperlukan untuk mengubahnya menjadi angka desimal.

> [!example] Contoh
> Dihitung ulang oleh penulis. Hasil `"0x1612a3f"` sama dengan $23.145.023$ dalam desimal. Untuk meminta blok tertentu, arah konversinya dibalik: angka $23.145.022$ ditulis sebagai `"0x" + num.toString(16)`, yaitu `"0x1612a3e"`. Kesalahan yang sering terjadi adalah mengirim angka desimal langsung sebagai parameter, padahal JSON-RPC Ethereum mengharapkan string hex berawalan `0x`.

### Demo Live Block Tower

Demo kedua menghubungkan data dengan 3D. Fungsi `getRecentBlocks` mengambil nomor blok terbaru, menyusun nomor tujuh blok terakhir, lalu meminta ketujuh blok secara paralel dengan `Promise.all`. Setiap blok kemudian menjadi satu bar yang tingginya sebanding dengan jumlah transaksinya.

```js
async function getRecentBlocks(n = 7) {
  const latest = parseInt(await rpc("eth_blockNumber"), 16);
  const nums = Array.from({ length: n }, (_, i) => latest - i);
  const blocks = await Promise.all(nums.map(num =>
    rpc("eth_getBlockByNumber", ["0x" + num.toString(16), false])));
  return blocks.map((b, i) => ({ number: nums[i], txCount: b.transactions.length }));
}

blocks.forEach((b, i) => {
  const h = Math.max(0.2, b.txCount / 50);
  const bar = new THREE.Mesh(new THREE.BoxGeometry(0.8, h, 0.8), material);
  bar.position.set((i - (blocks.length - 1) / 2) * 1.2, h / 2, 0);
  group.add(bar);
});
```

Pemetaan data ke 3D memakai tiga aturan. Tinggi bar adalah $h = \max(0{,}2;\ txCount/50)$, sehingga blok kosong tetap tampak sebagai bar pendek setinggi 0,2. Posisi horizontal bar ke-$i$ adalah $x = (i - (n-1)/2) \times 1{,}2$, sehingga deretan bar terpusat di sekitar $x = 0$ dengan jarak 1,2. Posisi vertikal $y = h/2$ membuat alas setiap bar tepat berada di lantai, karena `BoxGeometry` diletakkan dari titik tengahnya.

> [!example] Contoh
> Dihitung ulang oleh penulis dari data `SAMPLE` pada starter code, yaitu jumlah transaksi 180, 142, 210, 95, 166, 201, dan 130 untuk tujuh blok. Dengan $n = 7$, nilai $(n-1)/2 = 3$, sehingga posisi $x$ berturut-turut $-3{,}6$; $-2{,}4$; $-1{,}2$; $0$; $1{,}2$; $2{,}4$; $3{,}6$. Tinggi bar berturut-turut 3,6; 2,84; 4,2; 1,9; 3,32; 4,02; dan 2,6, sehingga bar tertinggi adalah blok ketiga (210 transaksi) dan bar terpendek blok keempat (95 transaksi). Blok dengan 5 transaksi akan memberi $5/50 = 0{,}1$, tetapi `Math.max` menaikkannya menjadi 0,2.

Pada titik ini aplikasi sudah memiliki scene 3D yang digambar GPU (WebGL dan Three.js) serta data live dari jaringan Ethereum melalui gateway. Namun, alamatnya masih `http://localhost:5500`, sehingga hanya pembuatnya yang dapat melihat. Aplikasi itu juga belum memakai HTTPS, belum memiliki tautan untuk dibagikan, dan tidak dapat ditemukan siapa pun. Pertanyaan berikutnya adalah bagaimana menempatkan aplikasi di depan user sungguhan.

## Deployment ke Produksi

Tahap ship menjawab pertanyaan apa arti produksi secara minimal, yaitu deploy ke URL publik tanpa CI/CD. Slide menegaskan bahwa "works on my machine" tidak sama dengan produksi, lalu merinci enam kebutuhan beserta jawaban hari itu.

| Kebutuhan | Jawaban pada kuliah ini |
| --- | --- |
| URL publik | GitHub Pages atau Netlify Drop |
| HTTPS | Disediakan gratis oleh host |
| Secrets | Tidak ada di frontend: API tanpa kunci, atau backend dengan environment variable |
| Penanganan kegagalan | `try`/`catch`, data fallback, dan pesan yang ramah |
| Versioning | Git: setiap deploy adalah commit yang dapat di-rollback |
| Otomasi (CI/CD) | Di luar cakupan hari itu: host melakukan redeploy saat `git push` |

Tabel ini menunjukkan bahwa standar produksi minimum bukan sekadar "aplikasi dapat dibuka". Aplikasi harus dapat dijangkau semua orang melalui HTTPS, tidak membocorkan rahasia, tetap berguna ketika sumber datanya gagal, dan dapat dikembalikan ke versi sebelumnya bila deploy baru bermasalah.

Demo ketiga memperlihatkan dua cara deploy dalam sekitar tiga menit. Pada opsi A, GitHub Pages, programmer melakukan push `index.html` dan `main.js` ke repositori GitHub publik, membuka Settings, lalu Pages, memilih Deploy from a branch dengan cabang `main` dan folder root, lalu menunggu sekitar satu menit hingga situs tersedia di `https://<username>.github.io/<repo>/`. Pada opsi B, Netlify Drop, programmer membuka `app.netlify.com/drop`, menyeret folder proyek ke halaman itu, dan langsung mendapat URL. Slide menyebut momen ketika URL itu dibuka di ponsel sebagai saat aplikasi benar-benar menjadi "produksi".

> [!example] Contoh
> Dari starter code slide 48 dan 49. Penanganan kegagalan diterapkan dengan membungkus pengambilan data dalam `try`/`catch`. Jika RPC gagal, aplikasi memakai `SAMPLE`, menandai `source = "sample"`, mengirim event `data_fallback`, dan menampilkan pesan "Live data unavailable, showing sample data." Dengan cara ini user tetap melihat bar chart walaupun gateway sedang mati atau diblokir jaringan.

Namun, online belum berarti ditemukan. Ketika seseorang mencari "Ethereum 3D block visualizer", aplikasi itu belum muncul. Crawler yang mengunjungi halaman hanya melihat judul dan `<canvas>` kosong, dan AI assistant yang ditanya tentang aplikasi itu tidak memiliki apa pun untuk dikutip. Karena itu, aplikasi perlu dibentuk untuk discovery: tentukan untuk siapa aplikasi dibuat dan pertanyaan apa yang dijawabnya, taruh maknanya di teks HTML dan bukan hanya di piksel, deskripsikan dengan cara yang dapat dibaca mesin (structured data), dan beri tahu search engine bahwa halaman itu ada (sitemap dan Search Console).

### Model layanan cloud

Slide kuliah ini tidak membahas model layanan cloud. Uraian berikut adalah pelengkap dari penulis berdasarkan definisi NIST yang lazim dipakai, dan dikaitkan dengan pilihan deployment di atas karena soal pilihan ganda UAS berulang kali menanyakannya.

Cloud computing adalah model penyediaan sumber daya komputasi melalui jaringan yang memiliki lima karakteristik. Pertama, on-demand self-service: pengguna menyewa sumber daya sendiri kapan saja tanpa menghubungi penyedia. Kedua, broad network access: layanan dijangkau melalui jaringan dari berbagai perangkat. Ketiga, resource pooling: sumber daya fisik dipakai bersama oleh banyak penyewa, sehingga sumber daya tidak didedikasikan untuk satu pengguna. Keempat, rapid elasticity: kapasitas dapat ditambah atau dikurangi dengan cepat mengikuti beban. Kelima, measured service: pemakaian diukur dan ditagih sesuai pemakaian (pay-per-use), bukan dengan tarif bulanan tetap.

Penyedia cloud menawarkan layanan pada beberapa tingkatan, dan tingkatan itu dibedakan oleh bagian tumpukan yang masih dikelola pengguna.

| Tingkatan | Yang disediakan penyedia | Yang dikelola pengguna | Contoh yang terkait kuliah |
| --- | --- | --- | --- |
| IaaS (Infrastructure as a Service) | Mesin virtual, jaringan, storage | Sistem operasi, runtime, aplikasi | Menjalankan node Ethereum sendiri di VM sewaan |
| PaaS (Platform as a Service) | Runtime dan platform deploy | Kode aplikasi dan data | GitHub Pages, Netlify, serverless function |
| SaaS (Software as a Service) | Aplikasi jadi | Hanya pemakaian dan konfigurasi | Google Analytics 4, Search Console |
| BaaS (Backend as a Service) | Backend siap pakai (database, auth) lewat API | Logika frontend | Gateway RPC yang menjalankan node untuk aplikasi |

Tiga tingkatan pertama adalah model layanan standar NIST, sedangkan BaaS adalah kategori tambahan yang dipakai sebagian penyedia dan dapat dipandang sebagai bentuk khusus PaaS. Tabel ini juga menjelaskan keuntungan cloud bagi tahap ship: aplikasi lebih mudah mencapai skalabilitas tinggi karena elastisitas, investasi awal lebih murah karena tidak perlu membeli server, dan biaya operasional umumnya lebih rendah karena pemeliharaan perangkat keras ditanggung penyedia. Sebaliknya, cloud tidak membuat pencarian pengembang menjadi lebih mudah.

> [!warning] Miskonsepsi umum
> Dibuat penulis. "Cloud berarti membayar langganan bulanan untuk server khusus milik kita." Anggapan ini keliru pada dua hal. Penagihan cloud mengikuti pemakaian yang terukur (pay-per-use), dan sumber daya fisiknya dipakai bersama (resource pooling), bukan didedikasikan. Server khusus dengan tarif bulanan tetap lebih dekat ke dedicated hosting tradisional.

### Langkah pengerjaan

Langkah ini dipakai untuk dua bentuk soal: bagian deployment pada soal arsitektur atau tech stack, dan soal pilihan ganda tentang cloud computing.

1. **Input soal**: deskripsi aplikasi (statis atau memerlukan backend, ada rahasia atau tidak, perkiraan beban) atau pernyataan pilihan ganda tentang cloud.
2. Untuk bagian deployment, tentukan dahulu apakah aplikasi cukup berupa static site. Jika tidak ada rahasia dan semua data berasal dari API tanpa kunci, static hosting seperti GitHub Pages atau Netlify cukup. Jika ada rahasia, tambahkan backend atau serverless function dengan environment variable.
3. Lengkapi kebutuhan produksi minimum dari tabel di atas: URL publik, HTTPS, secrets, penanganan kegagalan, versioning dengan Git, dan (bila diminta) CI/CD yang melakukan redeploy saat push.
4. Untuk soal karakteristik cloud, cocokkan setiap opsi dengan lima karakteristik NIST. Opsi yang menyebut elastic atau on-demand benar; opsi yang menyebut dedicated resources atau tarif bulanan tetap salah karena bertentangan dengan resource pooling dan measured service.
5. Untuk soal tingkatan layanan, pilih IaaS, PaaS, dan SaaS sebagai tiga model standar; sebutkan BaaS sebagai kategori tambahan bila soal menanyakan layanan yang ditawarkan penyedia secara umum.
6. Untuk soal keuntungan cloud, terima opsi yang terkait elastisitas dan biaya (skalabilitas, investasi awal, biaya operasional) dan tolak opsi yang tidak berhubungan dengan model penyediaan sumber daya.
7. **Bentuk jawaban akhir**: untuk esai, daftar "kebutuhan produksi, pilihan, alasan"; untuk pilihan ganda, huruf opsi yang benar disertai satu alasan per opsi.

Soal terkait: Latihan From Classroom to Production pada Peta Soal.

## SEO dan Crawler

Tahap get discovered dimulai dengan membentuk aplikasi sebelum mengoptimalkannya. Lima keputusan berikut ditetapkan lebih dahulu, karena optimasi tanpa tujuan yang jelas tidak dapat dinilai berhasil atau tidak.

| Keputusan | Untuk Live Block Tower |
| --- | --- |
| Untuk siapa? | Mahasiswa dan developer yang ingin tahu tentang Ethereum |
| Pertanyaan apa yang dijawab? | "Seberapa sibuk Ethereum saat ini?" |
| Kata yang dicari orang | Ethereum blocks, live, 3D, transactions per block |
| Struktur halaman | `<h1>`, lalu jawaban satu kalimat, lalu chart 3D, lalu FAQ |
| Satu canonical URL | `https://username.github.io/block-tower/` |

Keputusan-keputusan ini saling bergantung: target pengguna menentukan pertanyaan, pertanyaan menentukan kata yang dicari, dan kata yang dicari menentukan isi struktur halaman.

Cara orang menemukan informasi kini terbagi dua. Pada era search engine (SEO, search engine optimization), user mengetik kata kunci, crawler mengunjungi halaman, halaman masuk index, dan hasilnya berupa daftar link berperingkat; tujuannya adalah peringkat tinggi dan mendapat klik, dan bidang ini sudah matang serta terdokumentasi baik. Pada era AI generatif (GEO atau AEO, generative engine optimization atau answer engine optimization), user mengajukan pertanyaan, AI membaca sumber lalu menulis satu jawaban dengan sitasi; tujuannya adalah menjadi sumber yang dikutip AI, dan praktiknya masih berkembang.

### Crawler tidak dapat melihat canvas

Piksel yang digambar WebGL tidak mengandung teks, sehingga tidak ada yang dapat diindeks. Data yang dimuat JavaScript setelah halaman dimuat juga dapat terlewat: Googlebot merender JavaScript dengan penundaan, sedangkan banyak AI crawler tidak merender JavaScript sama sekali.

![Teks HTML dan JSON-LD terbaca crawler dan masuk index, sedangkan canvas WebGL tidak terindeks](diagrams/produksi-crawler-canvas.svg)

Gambar ini menjelaskan mengapa perbaikannya adalah menaruh makna di HTML sungguhan. Hanya teks HTML dan JSON-LD yang dipastikan sampai ke index, lalu index itulah yang menghasilkan daftar link maupun sumber jawaban AI. Teks yang sama juga membantu screen reader, sehingga satu perbaikan melayani SEO dan aksesibilitas sekaligus.

```html
<h1>Live Ethereum Block Tower</h1>
<p>A 3D chart of the 7 most recent Ethereum blocks.
   Bar height shows how many transactions each block contains.</p>
<canvas id="scene" role="img"
        aria-label="3D bar chart of recent Ethereum blocks"></canvas>
```

### Elemen dasar SEO

Elemen SEO dasar ditaruh di `<head>`. Setiap elemen memberi satu jenis informasi kepada mesin.

```html
<title>Live Ethereum Block Tower – 3D Blockchain Visualizer</title>
<meta name="description" content="See the latest Ethereum blocks as an interactive 3D chart.">
<link rel="canonical" href="https://username.github.io/block-tower/">
<meta property="og:title" content="Live Ethereum Block Tower">
<meta property="og:image" content="https://username.github.io/block-tower/preview.png">
```

`<title>` dan meta description muncul di hasil pencarian, `canonical` menetapkan satu URL resmi agar halaman tidak dianggap duplikat, dan tag Open Graph (`og:title`, `og:image`) mengatur pratinjau ketika tautan dibagikan di media sosial. Di luar `<head>`, halaman memerlukan satu `<h1>` yang jelas dan HTML semantik (`<main>`, `<section>`, `<nav>`). Berkas `robots.txt` dan `sitemap.xml` ditaruh di root situs. Halaman yang cepat, ramah ponsel, dan memakai HTTPS juga mendapat keuntungan karena ketiganya merupakan sinyal peringkat. Hasilnya diverifikasi dengan Google Search Console melalui URL Inspection.

### Structured data dengan JSON-LD

Structured data mendeskripsikan halaman dengan kosakata yang dapat dibaca mesin. Kosakatanya berasal dari schema.org, dan JSON-LD adalah format yang direkomendasikan Google.

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Live Ethereum Block Tower",
  "description": "Interactive 3D chart of the most recent Ethereum blocks.",
  "applicationCategory": "EducationalApplication",
  "operatingSystem": "Any (web browser)",
  "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }
}
</script>
```

Field `@context` menunjuk kosakata schema.org, `@type` menyatakan jenis entitas (di sini `WebApplication`), dan field lainnya mengisi atribut entitas itu, termasuk harga 0 yang menandakan aplikasi gratis. Markup ini diuji dengan Rich Results Test dan Schema Markup Validator.

### Menulis untuk AI answer engine

AI answer engine mengutip teks yang mudah diambil sebagai jawaban, sehingga penulisan halaman mengikuti beberapa praktik. Jawaban diletakkan lebih dahulu: satu sampai dua kalimat langsung yang dapat dikutip, baru kemudian detail. Heading ditulis sebagai pertanyaan nyata yang diajukan user, seperti contoh berikut.

```html
<h2>What does the bar height mean?</h2>
<p>Each bar's height equals the number of transactions in that Ethereum block.</p>
```

Selain itu, isi halaman harus spesifik dan dapat diverifikasi (fakta, angka, tanggal, sumber), segar (menampilkan tanggal "last updated"), dan dapat di-crawl (teks berada di HTML, bukan hanya di gambar, canvas, atau JavaScript sisi client). Sebuah usulan yang belum menjadi standar adalah `llms.txt`, yaitu ringkasan situs dalam format Markdown untuk LLM.

### Mengendalikan crawler dengan robots.txt

Berkas `robots.txt` memberi tahu crawler bagian mana yang boleh dikunjungi. Contoh berikut mengizinkan semua crawler, tetapi menolak pemakaian situs untuk pelatihan AI oleh GPTBot dan Google-Extended.

```text
User-agent: *
Allow: /
# Opt out of AI training only
User-agent: GPTBot
Disallow: /
User-agent: Google-Extended
Disallow: /
Sitemap: https://username.github.io/block-tower/sitemap.xml
```

AI crawler memiliki user-agent sendiri, misalnya GPTBot, ClaudeBot, dan PerplexityBot. Google-Extended mengendalikan pemakaian untuk pelatihan Gemini, sedangkan Google Search dan AI Overviews tetap memakai Googlebot; karena itu, menolak Google-Extended tidak mengeluarkan situs dari hasil pencarian Google. Yang paling penting, `robots.txt` hanyalah permintaan, bukan access control.

> [!warning] Miskonsepsi umum
> Dibuat penulis. "Halaman rahasia aman bila dicantumkan sebagai `Disallow` di robots.txt." Anggapan ini keliru. Crawler yang patuh memang tidak mengunjunginya, tetapi crawler lain dan manusia tetap dapat membukanya, bahkan robots.txt justru mengumumkan alamat halaman itu. Halaman rahasia harus dilindungi dengan autentikasi di server.

## Mengukur dan Memperbaiki

Tahap terakhir mengukur tiga hal: performa melalui Core Web Vitals dan Lighthouse, aksesibilitas konten 3D, serta pemakaian fitur melalui event GA4 dengan consent. Ketiganya dibutuhkan karena aplikasi yang sudah ditemukan tetap dapat ditinggalkan bila lambat, tidak dapat dipakai sebagian user, atau fiturnya tidak sesuai kebutuhan.

### Core Web Vitals

Core Web Vitals adalah tiga metrik performa yang mewakili pengalaman user.

| Metrik | Yang diukur | Target "good" |
| --- | --- | --- |
| LCP (Largest Contentful Paint) | Loading: kapan konten utama muncul | $\le 2{,}5$ s |
| INP (Interaction to Next Paint) | Responsivitas terhadap klik dan ketukan | $\le 200$ ms |
| CLS (Cumulative Layout Shift) | Stabilitas visual: layout tidak melompat | $\le 0{,}1$ |

Tabel ini memetakan tiga momen yang dialami user: menunggu halaman tampil (LCP), menunggu respons setelah berinteraksi (INP), dan terganggu oleh elemen yang bergeser (CLS). Slide hanya memberi batas "good". Dokumentasi web.dev, yang dirujuk slide, menambahkan batas "poor": LCP di atas 4 s, INP di atas 500 ms, dan CLS di atas 0,25; nilai di antara kedua batas tergolong "needs improvement".

> [!example] Contoh
> Dibuat penulis. Sebuah halaman 3D terukur dengan LCP 3,1 s, INP 180 ms, dan CLS 0,15. LCP melewati batas 2,5 s tetapi belum melewati 4 s, sehingga tergolong needs improvement. INP 180 ms tidak melebihi 200 ms, sehingga good. CLS 0,15 melewati 0,1 tetapi belum melewati 0,25, sehingga needs improvement. Jadi, prioritas perbaikannya adalah loading dan stabilitas layout, misalnya lazy-load scene dan tinggi canvas tetap.

### Membuat 3D cepat

Slide memberi lima cara membuat scene 3D cepat, dan setiap cara menyasar metrik tertentu.

- Pakai build minified (`three.module.min.js`), dan impor hanya bagian yang dibutuhkan ketika memakai bundler. Cara ini memperkecil unduhan sehingga memperbaiki LCP.
- Beri `<canvas>` tinggi CSS yang tetap, sehingga tidak terjadi layout shift (CLS).
- Batasi pixel ratio dengan `renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));` agar layar berkerapatan sangat tinggi tidak menggambar piksel berlebihan.
- Lazy-load scene ketika canvas masuk ke viewport dengan `IntersectionObserver` dan dynamic `import()`.
- Untuk model 3D sungguhan, kompres modelnya (glTF dengan Draco, tekstur KTX2).

> [!example] Contoh
> Dihitung ulang oleh penulis. Canvas berukuran $900 \times 400$ piksel CSS pada ponsel dengan `devicePixelRatio` 3 akan menggambar $2700 \times 1200 = 3.240.000$ piksel per frame. Dengan batas 2, canvas menggambar $1800 \times 800 = 1.440.000$ piksel, yaitu hemat $1 - 1.440.000/3.240.000 \approx 55{,}6\%$. Pada layar dengan rasio 1 atau 2, batas ini tidak mengubah apa pun, sehingga penghematan hanya terjadi pada layar yang paling padat.

Untuk scene yang terus beranimasi, metrik tambahan yang relevan adalah FPS dan waktu per frame. Pada target 60 fps, kerja satu frame harus selesai dalam sekitar 16,67 ms. Jika kerja satu frame memerlukan 25 ms, animasi hanya mencapai $1000/25 = 40$ fps dan tampak tersendat.

### Lighthouse di DevTools

Demo keempat mengukur halaman yang sudah di-deploy dengan Lighthouse dalam empat langkah.

1. Buka URL hasil deploy di Chrome, lalu buka DevTools dan tab Lighthouse.
2. Pilih Mobile, dengan kategori Performance, Accessibility, Best Practices, dan SEO.
3. Klik Analyze page load.
4. Baca Opportunities dan Diagnostics, perbaiki satu atau dua masalah teratas, lalu jalankan ulang.

Lighthouse menghasilkan lab data, yaitu pengukuran pada satu kondisi simulasi, sehingga hasilnya berbeda dari field data yang berasal dari user sungguhan; field data dapat dilihat di PageSpeed Insights. Pengujian juga selalu dilakukan pada URL hasil deploy, bukan `localhost`, karena `localhost` tidak mengalami latensi jaringan, kompresi, dan konfigurasi host yang sebenarnya.

### Aksesibilitas konten 3D

Konten 3D juga harus dapat dipakai semua orang, dengan standar WCAG 2.2 Level AA. Kode berikut menghormati pengaturan "reduce motion" sistem operasi dan menyediakan tombol jeda yang dapat dipakai dengan keyboard maupun screen reader.

```js
// Respect the OS "reduce motion" setting
let paused = matchMedia("(prefers-reduced-motion: reduce)").matches;

// A real <button>: works with keyboard and screen readers
toggleBtn.addEventListener("click", () => {
  paused = !paused;
  toggleBtn.textContent = paused ? "Play animation" : "Pause animation";
});
```

Selain itu, canvas diberi `role="img"` dan `aria-label`, ditambah data yang sama dalam bentuk teks. Kontras teks minimal 4,5:1, focus outline harus terlihat, dan halaman tetap berfungsi pada zoom 200%. Pengujiannya memakai Lighthouse, axe DevTools, dan keyboard saja (Tab, Enter, Space).

> [!example] Contoh
> Dihitung ulang oleh penulis dengan rumus contrast ratio WCAG. Teks abu-abu `#767676` di atas latar putih memiliki kontras sekitar 4,54:1, sehingga lolos batas 4,5:1. Warna yang hanya sedikit lebih terang, `#777777`, memberi sekitar 4,48:1 dan sudah gagal. Warna focus outline pada starter code, `#1d4ed8`, memberi sekitar 6,70:1 terhadap putih.

### Analytics dengan GA4 dan consent

Analytics menjawab pertanyaan fitur mana yang benar-benar dipakai. GA4 bersifat event-based: page view, scroll, dan event kustom semuanya dicatat sebagai event. Slide membungkus pengiriman event dalam fungsi `track`, sehingga event tetap terlihat di console selama pengembangan dan dikirim ke GA4 hanya bila GA4 dimuat.

```js
function track(name, params = {}) {
  console.log("[analytics]", name, params);   // visible during development
  window.gtag?.("event", name, params);       // sent to GA4 if loaded
}

track("toggle_animation", { state: paused ? "paused" : "playing" });
track("data_loaded", { source: "live", block_count: blocks.length });
track("data_fallback", { reason: "rpc_error" });
```

Event yang penting ditandai sebagai key event (dahulu disebut conversion), lalu dipantau secara langsung melalui GA4, Admin, DebugView, atau laporan Realtime.

Pemasangan GA4 harus mendahulukan consent. Status consent ditetapkan `denied` secara default sebelum perintah `config`, lalu diubah menjadi `granted` hanya setelah user menekan tombol Accept.

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){ dataLayer.push(arguments); }
  gtag("consent", "default", {            // deny by default, BEFORE config
    analytics_storage: "denied", ad_storage: "denied",
    ad_user_data: "denied", ad_personalization: "denied" });
  gtag("js", new Date());
  gtag("config", "G-XXXXXXXXXX");
  function acceptAnalytics() {            // call from your "Accept" button
    gtag("consent", "update", { analytics_storage: "granted" });
  }
</script>
```

Urutan ini memiliki dasar hukum. Di Indonesia, UU PDP No. 27/2022 mewajibkan dasar pemrosesan yang sah, misalnya consent; untuk user di Uni Eropa berlaku GDPR. Aspek privasi yang lebih luas dibahas pada materi [Keamanan dan Privasi Aplikasi Web](keamanan-privasi.md).

### Menutup loop dari data ke keputusan

Data pengukuran baru berguna bila menghasilkan keputusan. Slide memberi empat pasangan observasi dan tindakan.

| Observasi | Tindakan yang mungkin |
| --- | --- |
| `data_fallback` terjadi pada 20% kunjungan | Ganti RPC provider, tambahkan caching |
| Skor Lighthouse Performance 55 di mobile | Lazy-load Three.js, batasi pixel ratio |
| Tidak ada yang memakai tombol Pause | Buat lebih terlihat, atau periksa apakah tombol itu diperlukan |
| Search Console: halaman tidak terindeks | Tambahkan sitemap dan lebih banyak teks HTML |

Setiap baris tabel menghubungkan satu sumber data dengan satu tahap sebelumnya: event GA4 memperbaiki tahap build, Lighthouse memperbaiki performa, pemakaian fitur memperbaiki desain, dan Search Console memperbaiki tahap get discovered.

> [!example] Contoh
> Dihitung ulang oleh penulis. Jika situs menerima 1000 kunjungan dan `data_fallback` terjadi pada 20% kunjungan, maka $0{,}2 \times 1000 = 200$ kunjungan hanya melihat data sampel. Angka sebesar itu menandakan masalah pada sumber data, bukan kebetulan, sehingga tindakan yang tepat adalah mengganti provider atau menambah caching.

Kuliah ditutup dengan tugas mengirim widget 3D dalam waktu paling lama 60 menit.

| Tugas | Isi | Waktu |
| --- | --- | --- |
| Build | Petakan public API tanpa kunci ke scene 3D, dengan `try`/`catch` dan data fallback | 20 menit |
| Discover | Title, meta description, Open Graph, JSON-LD, ringkasan yang dapat di-crawl, dan satu Q&A | 10 menit |
| Accessibility | `aria-label` pada canvas, tombol Pause yang dapat dipakai keyboard, reduced motion | 10 menit |
| Measure | Minimal 2 event kustom `track()` untuk fitur | 5 menit |
| Ship | Deploy (GitHub Pages atau Netlify), jalankan Lighthouse (mobile) pada URL live | 10 menit |

Jumlah waktu kelima tugas adalah $20 + 10 + 10 + 5 + 10 = 55$ menit, sehingga masih tersisa 5 menit dari batas 60 menit. Urutan tugas itu sendiri mengulang keempat tahap kuliah.

### Langkah pengerjaan

Langkah ini dipakai untuk bagian soal yang menanyakan komponen performa dan metrik bagi aplikasi web 3D. Metrik backend seperti latency percentile, throughput, dan error rate dibahas pada materi [Performance Engineering](performa.md).

1. **Input soal**: jenis aplikasi (halaman 3D statis atau multi-user real-time) dan bagian yang diminta (komponen yang dicek, metrik, alat ukur).
2. Pisahkan sisi frontend dan sisi backend. Untuk frontend, sebutkan Core Web Vitals beserta targetnya: LCP $\le 2{,}5$ s, INP $\le 200$ ms, dan CLS $\le 0{,}1$.
3. Tambahkan metrik khusus 3D: FPS dan waktu per frame, dengan jatah sekitar 16,67 ms per frame untuk 60 fps, serta ukuran unduhan library dan model (glTF).
4. Untuk sisi backend dan real-time, sebutkan metrik dari materi Performance Engineering dan latensi kanal real-time dari materi WebRTC.
5. Sebutkan alat ukurnya: Lighthouse (lab data) pada URL hasil deploy, PageSpeed Insights (field data), dan event GA4 untuk pemakaian fitur.
6. Kaitkan setiap metrik dengan tindakan perbaikan dari bagian Membuat 3D cepat, misalnya CLS buruk diperbaiki dengan tinggi canvas tetap.
7. **Bentuk jawaban akhir**: tabel "komponen, metrik, target, alat ukur", dengan baris frontend, 3D, dan backend dipisahkan.

Soal terkait: Latihan From Classroom to Production pada Peta Soal.

## Ringkasan dan Starter Code

Ringkasan kuliah mengikuti empat tahap perjalanan. Pada tahap build, public API dan Three.js mengubah data menjadi pengalaman, dan kunci tetap dijauhkan dari client. Pada tahap ship, URL HTTPS publik ditambah penanganan kegagalan menjadi standar produksi minimum. Pada tahap discover, mesin membaca HTML dan bukan piksel, sehingga structured data dan konten yang mendahulukan jawaban diperlukan untuk search engine dan AI. Pada tahap measure, Core Web Vitals, WCAG, dan event GA4 menunjukkan apa yang perlu diperbaiki berikutnya. Slide menutupnya dengan dua kalimat: jika aplikasi tidak online, aplikasi itu tidak ada; jika tidak diukur, aplikasi itu tidak dapat diperbaiki.

### Asal pengunjung dan UTM

Lampiran slide menambahkan cara mengetahui asal pengunjung. UTM parameter memberi label pada tautan yang dibagikan, misalnya `https://username.github.io/block-tower/?utm_source=instagram&utm_medium=social&utm_campaign=launch`. GA4 kemudian mengelompokkan kunjungan menurut source dan medium pada laporan Reports, Acquisition, Traffic acquisition. Iklan berbayar (Google Ads) dapat dihubungkan ke GA4 untuk menunjukkan iklan mana yang menghasilkan key event. Dengan demikian, loop pemasaran menjadi kampanye, kunjungan, pemakaian fitur, key event, lalu keputusan tentang apa yang dibangun berikutnya.

### Struktur starter code

Starter code Live Block Tower terdiri atas dua berkas, dan setiap bagiannya menerapkan satu konsep kuliah. Berkas `index.html` memuat empat hal penting.

- Elemen `<head>` berisi `<title>`, meta description, meta viewport, import map ke Three.js di CDN, dan CSS `#scene { height: 400px }` dengan komentar "fixed height = no CLS", serta gaya `:focus-visible` agar focus outline terlihat.
- Elemen `<main>` berisi `<h1>` dan paragraf penjelasan yang dapat di-crawl, paragraf `#summary` dengan `aria-live="polite"` agar screen reader membacakan pembaruan, canvas dengan `role="img"` dan `aria-label`, serta `<button>` jeda sungguhan.
- Komentar TODO untuk tugas Discover menandai tempat JSON-LD, tag Open Graph, dan bagian Q&A.
- Script modul `main.js` dimuat di akhir `<body>`.

Berkas `main.js` mengalir dari atas ke bawah dalam urutan berikut.

1. Konstanta `RPC` menunjuk gateway PublicNode, dan `SAMPLE` menyimpan tujuh jumlah transaksi sebagai data fallback.
2. Fungsi `track` mencatat event ke console dan ke GA4 bila tersedia.
3. Fungsi `rpc` mengirim request JSON-RPC dan melempar error bila `res.ok` bernilai false; fungsi `getRecentBlocks` mengambil tujuh blok secara paralel.
4. Renderer dibuat dengan pixel ratio yang dibatasi 2, lalu scene, camera di posisi (0, 4, 10) yang memandang ke (0, 1,5, 0), cahaya ambient dan directional, serta satu `Group` untuk semua bar.
5. Data diambil di dalam `try`/`catch`; bila gagal, `SAMPLE` dipakai dan event `data_fallback` dikirim.
6. Setiap blok dijadikan bar, `#summary` diisi kalimat tentang blok terbaru atau pesan data sampel, dan event `data_loaded` dikirim.
7. Tombol jeda membaca `prefers-reduced-motion` sebagai nilai awal, mengganti teksnya saat diklik, dan mengirim event `toggle_animation`.
8. Animation loop memutar grup 0,005 radian per frame bila tidak dijeda, lalu menggambar scene.

```js
let blocks, source = "live";
try { blocks = await getRecentBlocks(); }
catch (err) { blocks = SAMPLE; source = "sample"; track("data_fallback", { reason: err.message }); }
```

Potongan di atas adalah titik temu tahap build dan ship: data live diambil dari public API, tetapi kegagalan ditangani sehingga aplikasi tetap berguna. Dengan demikian, starter code ini sekaligus menjadi contoh tech stack minimal sebuah aplikasi produksi: HTML semantik, JavaScript modul, Three.js dari CDN, public API melalui gateway, static hosting, dan GA4 dengan consent.

### Langkah pengerjaan

Langkah ini dipakai untuk soal yang meminta tech stack bagi sebuah sistem beserta alasannya, misalnya sistem pencatatan cuti, dan pertanyaan lanjutan mengapa programmer perlu mengetahui banyak cara mengimplementasikan web app.

1. **Input soal**: jenis sistem, siapa penggunanya (internal atau publik), data apa yang disimpan, dan kebutuhan khusus (login, persetujuan, real-time, 3D, SEO).
2. Susun stack per lapisan, satu pilihan per lapisan: frontend (HTML, CSS, JavaScript atau framework SPA), backend dan API (misalnya Node.js dengan Express, Laravel, atau Django dengan REST), database (relasional bila datanya terstruktur dan transaksional), autentikasi, serta hosting dan deployment.
3. Tambahkan lapisan produksi dari kuliah ini: HTTPS, secrets di environment variable, penanganan kegagalan, Git untuk versioning, dan pengukuran (Lighthouse, event analytics dengan consent). Tambahkan SEO hanya bila sistem bersifat publik.
4. Beri alasan setiap pilihan dengan mengaitkannya pada kebutuhan soal, misalnya database relasional karena data cuti memiliki relasi pegawai, atasan, dan saldo cuti.
5. Untuk pertanyaan "mengapa perlu tahu banyak cara", jawab dengan tiga alasan: kebutuhan dan batasan setiap proyek berbeda (skala, biaya, tim, rahasia), setiap pilihan memiliki trade-off sehingga pilihan terbaik bergantung konteks, dan pilihan cadangan diperlukan ketika satu cara gagal. Contoh dari kuliah: static site cukup untuk API tanpa kunci tetapi backend diperlukan bila ada kunci, GitHub Pages dapat diganti Netlify Drop, dan RPC yang diblokir dapat diganti data fallback.
6. **Bentuk jawaban akhir**: tabel "lapisan, pilihan, alasan", diikuti satu paragraf alasan perlunya menguasai banyak cara implementasi.

Soal terkait: Latihan From Classroom to Production pada Peta Soal.
