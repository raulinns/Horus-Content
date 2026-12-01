# Outline Formal — Catatan UTS IF3110

Outline ini mencakup materi `01a`–`06` yang saat ini termuat dalam catatan. Urutan formal
bergerak dari konteks aplikasi, protokol, dan client menuju pemrosesan di server.
Materi `07`–`09` ditangguhkan dan tidak termasuk cakupan PDF saat ini.

| Materi yang Diujikan | Topik yang Dibahas | Sumber |
|---|---|---|
| Pengantar Mata Kuliah | Tujuan, kualitas web, peta topik, dan batas catatan | `01a-Introduction.pdf`, slide 2–9 |
| Internet App | Internet App vs Web App; distributed system; client–server dan peer-to-peer; state; RPC; N-tier; protokol; komponen web; web programming; request context; concern umum | `01b-Web-based-Application.pdf`, slide 2–37 |
| HTTP Protocol | Request–response; struktur message; header; status; method; safety/idempotency; form; session; cookie; auth; cache; HTTP/1.x; HTTPS; HTTP/2; HTTP/3; QUIC | `02-HTTP-Protocol.pdf`, slide 3–51 |
| HTML dan CSS | Struktur HTML; element/tag/attribute/DOM; block-inline; link/image/list/form; CSS selector/cascade/specificity/combinator; layout; box model; HTML5; storage; WebSocket; Worker | `03-HTML-CSS.pdf`, slide 3–68 |
| JavaScript | Language/runtime; script loading; grammar; binding; scope; hoisting; type/coercion; operator; control flow; exception; function/closure; array; object/prototype; DOM; event; propagation; memory; call stack; callback; Promise; queue/event loop; async/await; TypeScript | `04-JavaScript.pdf`, slide 2–56; MDN sebagai sumber pendukung |
| AJAX | Konsep; partial update; XHR lifecycle; GET/POST; response; Fetch; async/sync; same-origin; CORS; pola penggunaan | `05-AJAX.pdf`, slide 2–23 |
| Pemrograman Sisi Server | Tumpukan web, pemrosesan permintaan, URI/routing, template, form, PHP, sintaks, tipe/variabel, array, fungsi, object/resource/NULL, input, output, file/database, model eksekusi, evolusi PHP | `06-Server-Side-Scripting.pdf`, slide 2–69; dokumentasi resmi PHP untuk batas semantik dan praktik yang kini berlaku |

### Outline Formal S6 — Pemrograman Sisi Server (menunggu persetujuan)

Outline beranak berikut menetapkan satu hasil belajar utama per subsection. Subsubsection
menandai komponen atau mekanisme yang perlu dibedakan saat belajar; bukan unit cakupan
tambahan di luar subsection induknya.

#### 6.1 Tumpukan Teknologi Web

- **6.1.1 Lapisan Web Stack:** sistem operasi, web server, bahasa pemrograman/markup, framework, dan database server (slide 3).
- **6.1.2 Contoh Komposisi Stack:** MEAN/MERN/MEVN, WINS, LAMP, XAMPP, dan GoTTH (slide 4).
- **6.1.3 Bahasa dan Framework Server-Side:** PHP, JavaScript/TypeScript, Python, Ruby, Java, C#, Scala, dan Go (slide 5).

#### 6.2 Pemrosesan Permintaan Aplikasi

- **6.2.1 Aspek Server-Side:** routing, templating, pemrosesan form, dan akses data (slide 6).
- **6.2.2 Request Context:** URL, query string, header, body, serta informasi sesi sebagai konteks yang diterima aplikasi (slide 7).
- **6.2.3 Siklus Permintaan:** komunikasi browser–server dan posisi pemrosesan aplikasi dalam alur request (slide 2, 7–8).

#### 6.3 Routing dan URI

- **6.3.1 Struktur URI:** scheme, authority, path, query, fragment, userinfo, host, dan port (slide 9).
- **6.3.2 Pemetaan URL ke Handler:** hubungan URL dengan fungsi pemroses dan perbedaan resource statis dengan respons aplikasi (slide 9–10).

#### 6.4 Template dan Rendering

- **6.4.1 Placeholder dan Data Dinamis:** pemisahan data statis dan tempat data yang diisi saat render (slide 11).
- **6.4.2 Template Dasar dan Halaman:** hubungan `base.html`, template halaman, data render, dan dokumen hasil (slide 12–13).

#### 6.5 Pemrosesan Form

- **6.5.1 Pengiriman Form POST:** bagaimana nilai kontrol form dikirim untuk diproses server (slide 14, 18).
- **6.5.2 Halaman Form dan Handler:** pembagian peran halaman login, handler, dan fungsi pemrosesan (slide 15–17).
- **6.5.3 Validasi dan Kepercayaan Input:** validasi server atas nilai dari klien sebagai pengayaan yang diperlukan untuk memahami batas form (slide 14–18; sumber resmi PHP supplementary).

#### 6.6 PHP sebagai Bahasa Server-Side

- **6.6.1 Tujuan dan Batas Eksekusi PHP:** kode dijalankan di server dan hasilnya dikirim sebagai respons kepada klien (slide 19–20, 22–27).
- **6.6.2 Kemampuan PHP dalam Web:** form, konten dinamis, cookie, dan pekerjaan sisi server (slide 22–27).

#### 6.7 Sintaks dan Statement PHP

- **6.7.1 Tag PHP dan Penyisipan ke HTML:** batas kode PHP di dalam dokumen (slide 28, 31).
- **6.7.2 Komentar dan Statement:** bentuk komentar dan aturan terminasi statement (slide 29).
- **6.7.3 Keluaran Minimal:** menghubungkan statement dengan hasil yang dikirim/dicetak (slide 31; worked example pendukung).

#### 6.8 Tipe, Variabel, dan Type Juggling

- **6.8.1 Kategori Tipe PHP:** scalar, compound, special, dan istilah pseudo-type (slide 30, 52).
- **6.8.2 Konversi Tipe Kontekstual:** type juggling saat nilai digunakan dalam konteks tertentu (slide 53–54; dokumentasi PHP supplementary).
- **6.8.3 Scope Variabel dan Variabel Variabel:** scope default lokal, akses global, dan sintaks variabel-variabel (slide 40, 55).

#### 6.9 Array sebagai Ordered Map

- **6.9.1 Key dan Value:** array berindeks numerik maupun asosiatif sebagai pemetaan terurut (slide 32–35).
- **6.9.2 Array Bertingkat:** array sebagai value untuk membentuk struktur bertingkat dan cara aksesnya (slide 32, 36).
- **6.9.3 Operasi dan Iterasi:** akses/tambah elemen, `count`, loop indeks, dan `foreach` atas key/value (slide 34, 37–38).

#### 6.10 Fungsi

- **6.10.1 Deklarasi, Parameter, dan Nilai Kembali:** kontrak input-output fungsi (slide 39, 42–43).
- **6.10.2 Pass-by-Reference:** efek perubahan parameter referensi terhadap variabel pemanggil (slide 39, 44).
- **6.10.3 Scope dan Variabel Static Lokal:** akses state fungsi lintas pemanggilan (slide 40–41, 45).
- **6.10.4 Argumen Dinamis dan Pemanggilan Fungsi Dinamis:** membaca argumen saat runtime dan memanggil fungsi dari nama yang disimpan (slide 39, 41, 46).

#### 6.11 Object, Resource, dan NULL

- **6.11.1 Object dan Handle:** variabel object menyimpan handle/reference, bukan salinan seluruh object (slide 47–48).
- **6.11.2 Resource Eksternal:** resource sebagai pegangan terhadap file, koneksi database, atau sumber eksternal (slide 49–50).
- **6.11.3 Nilai NULL:** makna NULL dan kondisi variabel menjadi null (slide 51).
- **6.11.4 Pseudo-Type:** `mixed`, `number`, `callback`, dan `void` sebagai deskripsi kontrak fungsi (slide 52).

#### 6.12 Variabel Superglobal dan Sumber Input

- **6.12.1 Superglobal Request dan Server:** peran `$_GET`, `$_POST`, `$_REQUEST`, `$_FILES`, dan `$_SERVER` (slide 56–57).
- **6.12.2 Input dari Cookie dan Session:** membaca state yang dibawa cookie dan state server melalui session (slide 56–57, 61–62).
- **6.12.3 Input dari File dan Database:** tahapan dasar mengambil data dari file maupun hasil query (slide 57, 63–64).
- **6.12.4 Memilih Sumber Berdasarkan Semantik:** membedakan sumber berdasarkan asal dan makna data, bukan menganggap `$_REQUEST` validasi atau keamanan (slide 56–57; dokumentasi PHP supplementary).

#### 6.13 Output dan Respons

- **6.13.1 Respons HTML dan Data API:** HTML dibandingkan dengan JSON/XML untuk keluaran aplikasi (slide 58).
- **6.13.2 Output Gambar dan File:** respons biner dan operasi file/gambar yang terkait (slide 58, 65).
- **6.13.3 Output Cookie dan Session:** perubahan state yang disampaikan/diatur saat respons (slide 58).

#### 6.14 Akses File

- **6.14.1 Siklus Buka, Baca/Tulis, dan Tutup:** operasi dasar dan tanggung jawab menutup handle (slide 63).
- **6.14.2 Interpretasi Hasil dan Kegagalan:** kondisi file tidak tersedia/operasi gagal sebagai batas penggunaan (pendalaman dari API resmi PHP).

#### 6.15 Akses Database

- **6.15.1 Siklus Akses Database:** koneksi, pemilihan database, query, dan fetch hasil sesuai model pada slide (slide 64).
- **6.15.2 Parameterized Query:** pengikatan nilai dan pemisahan data dari sintaks SQL sebagai pengayaan keamanan (dokumentasi resmi PHP/PDO supplementary).

#### 6.16 Model Eksekusi PHP dengan Web Server

- **6.16.1 Apache HTTPD:** pendekatan process-driven dan model thread/request yang digambarkan di slide (slide 66; batas klaim historis dicatat).
- **6.16.2 Nginx dan PHP-FPM:** pemisahan web server dengan pekerja PHP dan alur request–response (slide 67; dokumentasi resmi PHP-FPM supplementary).
- **6.16.3 CGI dan FastCGI:** posisi antarmuka eksekusi dalam hubungan server web–program (slide 8; supplementary resmi bila diperlukan).

#### 6.17 Evolusi PHP 7 dan PHP 8

- **6.17.1 PHP/FI hingga PHP 8:** urutan versi dan klaim historis pada slide, dengan fakta versi terkini diberi konteks sumber resmi (slide 21, 68–69).
- **6.17.2 Strict Typing dan Penanganan Error:** perubahan kemampuan bahasa yang disebut untuk PHP 7 (slide 68; dokumentasi resmi supplementary).
- **6.17.3 Operator Spaceship dan Null-Coalescing:** tujuan dan contoh hasil operator baru (slide 68; dokumentasi resmi supplementary).
- **6.17.4 Klaim PHP 8 pada Slide:** memilah klaim fitur/performa dari slide dan mengoreksi konteks yang terlalu umum melalui dokumentasi versi (slide 69; dokumentasi resmi supplementary).

## Keputusan Struktur

- JavaScript dipecah menjadi unit konsep mandiri karena grammar, closure, DOM, memory,
  dan asynchronous execution memiliki mekanisme serta pertanyaan belajar berbeda.
- `01a-Introduction` menjadi pendahuluan formal; detail administrasi kuliah tidak
  dimasukkan sebagai materi teknis.

Materi `07-Go-for-Web-Development.pdf`, `08-REST-API.pdf`, dan `09-GraphQL.pdf` tetap
tersedia di folder sumber, tetapi belum dicakup outline atau PDF ini.

## Status

Outline S0–S5 sebelumnya telah digunakan. Outline S6 di atas disusun ulang dari awal dan menunggu persetujuan eksplisit sebelum penulisan.
