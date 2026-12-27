---
title: "Prinsip Keamanan: Triad CIA, Kosakata Ancaman, dan Aturan Pengujian"
mode: mendalam
layout: berlapis
---

## Triad CIA

**Keamanan informasi bertumpu pada tiga properti, yaitu confidentiality, integrity, dan availability, yang bersama-sama disebut ==CIA triad==.**

> [!abstract]- Prasyarat
> Pembaca perlu mengenal file, akun pengguna, dan hak akses pada sistem operasi, sebagaimana dibahas dalam [Dasar komputer dan sistem operasi](dasar-komputer-dan-os.md), karena contoh-contoh pada halaman ini memakai istilah tersebut.

> [!note]- Penjelasan
> Definisi baku ketiga properti berasal dari NIST, yang mengambilnya dari hukum Amerika Serikat (44 U.S.C. Sec. 3542) dan mengutipnya dalam FIPS 199, standar yang terbit tahun 2004. Huruf CIA pada nama triad tidak berhubungan dengan badan intelijen. Ketiga properti dibahas satu per satu di bawah ini, lalu dibandingkan dalam satu tabel.

### Confidentiality

**==Confidentiality== berarti hanya orang yang berhak melihat suatu informasi yang dapat melihatnya, sehingga kehilangannya berupa pengungkapan informasi tanpa izin.**

> [!note]- Penjelasan
> NIST mendefinisikan confidentiality sebagai upaya menjaga pembatasan akses dan pengungkapan informasi yang sah, termasuk sarana untuk melindungi privasi pribadi dan informasi milik (proprietary). Kegagalan confidentiality paling mudah terlewat karena tidak ada yang dihapus atau diubah: pemilik masih memiliki semuanya dan mungkin tidak pernah tahu bahwa orang lain memegang salinannya.

> [!example] Contoh
> *Dari materi.* Password yang ditempel di tempat publik, laptop curian dengan disk yang tidak terenkripsi, dan storage bucket salah konfigurasi yang dapat di-list siapa pun merusak confidentiality. Pada ketiga kasus itu tidak ada data yang hilang dari pemiliknya, dan itulah sebabnya kegagalan ini mudah terlewat.

### Integrity

**==Integrity== melindungi informasi dari modifikasi atau perusakan yang ==improper==, sehingga kesalahan oleh orang yang berwenang pun termasuk kegagalan integrity.**

> [!note]- Penjelasan
> NIST mendefinisikan integrity sebagai perlindungan dari modifikasi atau perusakan informasi yang tidak semestinya (improper), termasuk menjamin non-repudiation dan authenticity. Kata kuncinya adalah improper: ukuran kegagalan adalah kelayakan perubahan, bukan pelakunya, sehingga integrity tidak hanya menyangkut ulah penyerang.

> [!warning] Miskonsepsi umum
> *Dari materi.* Integrity sering dibaca sebagai urusan menghentikan penyerang saja. Anggapan ini keliru karena perubahan keliru oleh orang yang berwenang juga improper, sehingga salah ketik dan deploy yang salah perlu masuk daftar ancaman yang sama.

### Availability

**==Availability== menjamin akses dan penggunaan informasi yang tepat waktu dan andal, sehingga kehilangannya berupa gangguan akses atau penggunaan.**

> [!note]- Penjelasan
> Brankas yang begitu aman sehingga tidak ada yang dapat membukanya juga tidak memenuhi availability. Availability dirusak oleh penyerang maupun oleh kecelakaan biasa, misalnya disk mati, region padam, tagihan tidak dibayar, kunci hilang, atau ransomware. Dari dua penyebab itu, kecelakaan adalah penyebab yang lebih umum.

### Tiga properti berdampingan

**FIPS 199 memperlakukan ketiga properti sebagai ==security objectives== dan meminta dampak kehilangan masing-masing dinilai terpisah sebagai low, moderate, atau high.**

| Properti | Kehilangan berupa | Proteksi tipikal |
|---|---|---|
| Confidentiality | Pengungkapan informasi tanpa izin | Aturan akses dan enkripsi |
| Integrity | Modifikasi atau perusakan yang improper | Hash dan signature, review sebelum perubahan, versioning, least privilege untuk hak tulis |
| Availability | Gangguan akses atau penggunaan | Redundansi dan backup yang sudah diuji restore |

Tabel ini memperlihatkan bahwa setiap properti punya bentuk kehilangan dan kontrolnya sendiri. Karena itu, penilaian terpisah ala FIPS 199 masuk akal: satu sistem dapat membutuhkan satu properti jauh lebih banyak daripada properti lain.

> [!example] Contoh
> *Dari materi.* Halaman web publik tidak memiliki confidentiality yang perlu dijaga, tetapi kebutuhan integrity dan availability-nya tinggi. Profil seperti ini hanya terlihat bila setiap properti dinilai terpisah.

## Pemetaan kegagalan nyata ke CIA

**Kebanyakan kejadian nyata mengenai lebih dari satu properti, sehingga analisis dimulai dari ==properti yang terkena pertama==, lalu apa yang menyusul.**

> [!note]- Penjelasan
> Urutan ini penting karena kejadian yang sama menjadi masalah yang berbeda bergantung pada jawabannya, dan responsnya pun berbeda. Key yang bocor diselesaikan dengan revoke, outage dengan menunggu atau failover, dan file yang dirusak dengan restore salinan yang diketahui baik. Tabel di bawah memuat bentuk generik yang disusun penulis sumber, bukan laporan insiden bernama.

| Kejadian | Terkena pertama | Menyusul | Implikasi kontrol |
|---|---|---|---|
| Ransomware | Availability: file terenkripsi dan tidak dapat dipakai | Integrity; confidentiality bila penyerang juga menyalin data lalu mengancam mempublikasikannya (perkiraan penulis sumber) | Backup yang pernah di-restore menjawab bagian availability, tetapi tidak menolong bagian pencurian data |
| Token bocor, misalnya API key di repositori publik | Confidentiality | Integrity dan availability sejauh jangkauan permission token; token read-only terutama merugikan confidentiality | Kerusakan sebesar scope token, sehingga least privilege dan blast radius ditempatkan berdampingan dengan triad |
| Bad deploy, misalnya salah ketik firewall rule | Integrity, tanpa perlu penyerang | Availability (situs mati) atau confidentiality (rule membuka pintu) | Perubahan itu sah, tetapi tetap improper |
| Outage region cloud | Availability | Tidak ada bila tidak ada yang hilang; integrity bila penulisan terhenti setengah jalan | Redundansi lintas region; backup di region yang sama tidak menolong |
| Insider | Confidentiality atau integrity | Availability bila ia menghapus sesuatu | Firewall tidak relevan; yang menentukan adalah apa yang dapat dilakukan tiap akun dan apakah penggunaannya di-log |

Pola tabel menunjukkan bahwa kontrol yang tepat mengikuti properti pertama yang terkena. Backup, misalnya, menolong kasus availability, tetapi tidak menolong kasus confidentiality.

**==Availability== adalah properti yang paling sering dilupakan karena tidak ada yang dicuri, padahal hari yang hilang tetap merupakan kerugian.**

> [!warning] Miskonsepsi umum
> *Dari materi.* Setelah outage, sebagian orang menyatakan sistem aman karena tidak ada yang dicuri. Pernyataan ini lahir dari anggapan bahwa keamanan hanya berarti confidentiality, padahal outage adalah kehilangan availability.

## Trade-off antarproperti

**Triad CIA adalah sekumpulan ==dial==, bukan checklist yang semuanya dinaikkan ke maksimum, karena menaikkan satu properti biasanya menurunkan properti lain.**

- **Confidentiality lawan availability.** Backup terenkripsi tidak dapat dibaca pencuri, tetapi bila kunci hilang pemiliknya juga tidak dapat membacanya. Salinan kedua di tempat lain melindungi availability sekaligus memberi penyerang tempat kedua untuk mencuri, dan aturan akses paling ketat juga mengunci orang yang membutuhkannya pada pukul 3 pagi.
- **Integrity lawan availability.** Kewajiban review dan signature sebelum setiap perubahan menahan edit buruk, tetapi memperlambat perbaikan. Sistem yang menolak start saat pemeriksaan gagal aman dari tampering, tetapi mati sampai ada yang memeriksa.
- **Confidentiality lawan integrity.** Mencatat semua aktivitas untuk membuktikan siapa mengubah apa membuat log itu sendiri berisi data sensitif yang perlu dilindungi.
- **Biaya lawan ketiganya.** Redundansi, review, dan enkripsi memerlukan uang dan tenaga.

Keempat pasangan ini menunjukkan bahwa setiap kontrol membeli satu properti dengan harga tertentu pada properti lain atau pada biaya.

**Pertanyaan yang tepat adalah properti mana yang ==paling menyakitkan bila hilang== dan apa yang rela dikorbankan untuknya, yaitu latihan FIPS 199.**

> [!note]- Penjelasan
> Pertanyaan "bagaimana memaksimalkan keamanan" tidak dapat dijawab karena ketiga dial saling menarik. Sebaliknya, pertanyaan tentang properti yang paling menyakitkan bila hilang memaksa pemilik sistem menilai setiap kehilangan, lalu memutuskan pengorbanan yang dapat diterima.

> [!example] Contoh
> *Dari materi; contoh khusus proyek penulis sumber, bukan kebenaran umum.* Dalam proyek penulis, unduhan Doppler menolak berjalan bila checksum tidak cocok. Pilihan itu tepat untuk integrity, tetapi menjadi sumber outage bila hash yang di-pin ternyata salah. Lab proyek yang sama memiliki batas biaya 30 dolar, sehingga penulis memilih tempat membelanjakannya dan mencatat sisanya sebagai accepted risk dalam threat model.

> [!warning] Miskonsepsi umum
> *Dari materi.* Menilai ketiga properti high di semua tempat terlihat aman, padahal itu tanda bahwa tidak ada yang benar-benar memilih. Kesalahan serupa adalah mengenkripsi semua data tetapi menyimpan kunci di tempat yang sama dengan data, yaitu confidentiality yang dibeli dengan mengorbankan availability.

## Properti tambahan: authenticity dan non-repudiation

**Tiga huruf CIA adalah inti bersama, sedangkan authenticity dan non-repudiation adalah ==perluasan==, bukan definisi tandingan.**

| Properti | Arti |
|---|---|
| Authenticity | Menurut glosarium NIST, properti bahwa data benar-benar berasal dari sumber yang diakui |
| Non-repudiation | Jaminan bahwa orang atau sistem tidak dapat menyangkal di kemudian hari telah melakukan sesuatu; NIST menggambarkannya sebagai layanan yang menjamin integritas dan asal data sehingga dapat diverifikasi pihak ketiga |

Kedua properti sama-sama menyangkut asal data, sehingga keduanya dekat dengan integrity.

> [!example] Contoh
> *Dari materi.* Rilis perangkat lunak bertanda tangan digital bersifat autentik bila signature-nya cocok dengan kunci penerbit. Kontrak bertanda tangan, atau signed commit yang hanya dapat dibuat oleh satu private key, adalah gambaran non-repudiation.

**Rumusan FISMA memasukkan authenticity dan non-repudiation ke dalam ==integrity==, sedangkan framework lain mendaftarnya terpisah, sehingga periksa daftar yang dipakai kursus atau auditor.**

> [!note]- Penjelasan
> Kedua cara pandang itu sah; perbedaannya hanya pada cara mengelompokkan. Properti lain yang sering muncul adalah accountability, privacy, dan safety, tetapi penulis sumber menandai daftar ini sebagai estimasi karena tidak membaca standarnya.

## Prinsip desain keamanan dan risiko

**Ringkasan katalog mendefinisikan ==threat== sebagai penyebab potensial kerugian, ==risk== sebagai likelihood dikalikan impact, dan ==control== sebagai safeguard (pengaman).**

$$
\text{risk} = \text{likelihood} \times \text{impact}
$$

**Daftar subtopik katalog yang sama menulis risiko dalam bentuk lain, sehingga katalog memuat ==dua rumusan risiko==.**

$$
\text{risk} = \text{threat} \times \text{vulnerability} \times \text{impact}
$$

> [!note]- Penjelasan
> Kedua rumusan dicatat di sini apa adanya. Katalog tidak menjelaskan hubungan keduanya, sehingga catatan ini tidak menyatukannya. Istilah vulnerability pada rumusan kedua dibahas lebih rinci pada bagian kosakata ancaman.

**Ringkasan katalog mendefinisikan ==least privilege== sebagai hanya akses yang dibutuhkan sebuah tugas, dan ==defense in depth== sebagai beberapa lapisan yang independen.**

> [!note]- Penjelasan
> Katalog mendaftar least privilege, defense in depth, dan separation of duties sebagai satu kelompok subtopik, tetapi separation of duties hanya disebut namanya tanpa definisi. Takeaway katalog untuk kelompok ini adalah menganggap lapisan mana pun dapat gagal, lalu merancang agar satu kegagalan tidak menjadi breach. Pada tabel kegagalan nyata di atas, least privilege juga muncul sebagai pembatas kerusakan token yang bocor.

**==Security by obscurity==, yaitu bergantung pada kerahasiaan desain, bukan control; obscurity hanya dapat menambah control yang nyata.**

> [!note]- Penjelasan
> Ringkasan katalog menyebut security by obscurity sebagai prinsip yang harus dihindari menurut sumber S3. Katalog yang sama mendefinisikan KISS dalam satu baris sebagai keep it simple.

**Setiap keputusan keamanan adalah ==trade-off== antara ketiga properti CIA dan biaya, sehingga perlu dapat dikatakan properti mana yang dilindungi sebuah control.**

> [!note]- Penjelasan
> Katalog juga mendaftar AAA (authentication, authorization, accounting), jenis security controls preventive, detective, dan corrective, threat actors beserta motivasinya, serta security roles sebagai subtopik. Keempatnya hanya disebut namanya tanpa definisi atau mekanisme, sehingga catatan ini tidak menjabarkannya.

## Memetakan kontrol ke properti

**Memetakan setiap kontrol ke properti yang dilindunginya membuat celah terlihat, karena ==kontrol yang tidak ada== adalah temuan, bukan kolom kosong.**

> [!note]- Penjelasan
> Satu kontrol dapat melayani dua properti; tabel pemetaan mencatatnya sekali di bawah properti utamanya. Dalam tabel proyek penulis sumber, confidentiality dan integrity memiliki banyak baris, sedangkan availability lebih sedikit. Ketimpangan semacam ini adalah informasi yang hanya muncul bila semua kontrol ditulis dalam satu tabel.

> [!example] Contoh
> *Dari materi; contoh khusus proyek penulis sumber.* Untuk confidentiality, proyek memakai inbound firewall deny-all, dan secret diambil dari Doppler saat runtime alih-alih dari file di repositori. Untuk integrity, unduhan Doppler di-pin dengan SHA-256 per arsitektur CPU dan ditolak bila tidak cocok. Untuk availability, droplet yang hilang dibuat ulang dengan menerapkan stack (rebuild from code).

**Kontrol yang ditulis tetapi ==nonaktif secara default== belum merupakan perlindungan, karena kontrol yang tidak diterapkan tidak melindungi apa pun hari ini.**

### Integrity diperiksa dengan hash

**==Hash== berfungsi sebagai sidik jari file: perubahan satu byte membuat hash tidak cocok, tetapi pemeriksaannya tidak menyatakan apa yang berubah atau siapa pengubahnya.**

```bash
sha256sum notes/plan.txt > plan.sha256   # catat sidik jari sebelum ada perubahan
sha256sum -c plan.sha256                 # periksa file terhadap catatan itu
```

> [!abstract]- Prasyarat
> Pembaca perlu dapat menjalankan perintah sederhana di terminal; lihat [Pemrograman dan Scripting](pemrograman-dan-scripting.md).

> [!note]- Penjelasan
> Lab integrity memakai `sha256sum` untuk mencatat sidik jari file sebelum ada perubahan, lalu `sha256sum -c` untuk memeriksanya. Hash hanya berguna bila dicatat sebelum perubahan dan disimpan terpisah dari file. Sidik jari yang disimpan di samping file yang dilindunginya, yang dapat ditulis ulang oleh penyerang yang sama, tidak membuktikan apa pun.

### Confidentiality diperiksa dengan aturan akses

**==Aturan akses== hanya melindungi terhadap orang yang dikenai aturan itu, sehingga root dan salinan file di tempat lain berada di luar perlindungannya.**

| Mode file | Siapa yang boleh |
|---|---|
| `644` | Pemilik dapat menulis, semua orang dapat membaca |
| `600` | Hanya pemilik yang dapat membaca dan menulis |
| `000` | Semua orang ditolak |

Tabel memperlihatkan bahwa mode file mengatur orang, bukan data. Akibatnya, root yang mengabaikan mode file tetap dapat membaca, dan salinan file di tempat lain tidak membawa aturan tersebut.

> [!abstract]- Prasyarat
> Mode file dan akun root dibahas dalam [Dasar komputer dan sistem operasi](dasar-komputer-dan-os.md).

### Availability diperiksa dengan restore

**Backup baru membuktikan availability setelah ==pernah di-restore==, karena backup yang tidak pernah di-restore hanya availability yang diasumsikan, bukan diukur.**

> [!note]- Penjelasan
> Dalam uji penulis sumber, restore folder kecil di disk lokal memakan 21 ms. Restore nyata menambah waktu untuk menyadari kejadian, memutuskan tindakan, menemukan backup, dan menjangkau kredensialnya, sehingga angka 21 ms itu bukan perkiraan untuk sistem nyata.

### Detect: satu pemeriksaan per properti

**Pada tahap detect, setiap properti perlu ==satu pemeriksaan== yang dapat disebutkan, dan properti yang tidak memilikinya adalah celah.**

| Properti | Pemeriksaan yang menunjukkan kehilangan |
|---|---|
| Integrity | Perbandingan hash |
| Confidentiality | Access log |
| Availability | Monitor, atau restore yang gagal |

> [!note]- Penjelasan
> Menyembunyikan aset hanya mengubah apa yang dilihat pengamat biasa; bagi orang yang tahu letaknya, tidak satu pun dari ketiga properti berubah. Dari sisi penyerang, properti yang diincar sering adalah properti yang tidak punya kontrol tertulis dari defender, sehingga baris tersedikit pada tabel kontrol adalah tempat pertama untuk diperiksa.

> [!warning] Miskonsepsi umum
> *Dari materi.* Hash yang disimpan di folder yang sama dan dapat diedit oleh akun yang sama dianggap sebagai pemeriksaan integrity. Padahal penyerang yang dapat mengubah file juga dapat menulis ulang hash itu, sehingga pemeriksaan tersebut tidak membuktikan apa pun.

## Kosakata ancaman

**==Vulnerability== adalah kelemahan pada perangkat lunak, perangkat keras, atau prosedur yang dapat dipakai seseorang untuk melakukan hal yang tidak dikehendaki pemilik.**

> [!note]- Penjelasan
> Vulnerability adalah kemungkinan, bukan kejadian. Karena itu, pertanyaan yang berguna adalah vulnerability mana yang sedang dieksploitasi dan apakah Anda menjalankan produk yang terdampak. Istilah lain pada tabel berikut menjelaskan apa yang terjadi ketika kemungkinan itu diwujudkan.

| Istilah | Arti |
|---|---|
| Exploit | Kode, data, atau teknik yang mengubah vulnerability menjadi efek nyata (definisi penulis sumber, ditandai estimasi) |
| Patch | Perubahan dari pembuat yang menghapus vulnerability |
| Zero-day | Vulnerability yang dipakai menyerang sebelum pembuat punya patch atau sebelum pembuat mengetahuinya |
| Phishing | Pesan yang menyamar sebagai pihak tepercaya agar korban menyerahkan rahasia atau menjalankan sesuatu; versi SMS disebut smishing dan versi telepon disebut vishing |
| Malware | Perangkat lunak yang dibuat untuk melakukan hal tanpa izin yang merusak confidentiality, integrity, atau availability; virus, worm, Trojan, spyware, dan sebagian adware termasuk di dalamnya |
| Ransomware | Malware yang membuat file atau sistem tidak dapat dipakai, biasanya dengan enkripsi, lalu meminta tebusan; banyak geng juga mencuri data lebih dulu dan mengancam mempublikasikannya |
| Lateral movement | Penyerang yang sudah berada di dalam satu sistem berpindah ke sistem lain di jaringan yang sama untuk mencapai sasarannya |

Tabel ini bergerak dari kelemahan (vulnerability), ke cara memakainya (exploit), ke perbaikannya (patch), lalu ke bentuk serangan yang memanfaatkannya.

**==Zero-day== menyangkut waktu serangan, bukan tingkat keparahan flaw: vulnerability itu dipakai sebelum pembuatnya punya patch atau mengetahuinya.**

**Jeda antara patch terbit dan patch terpasang adalah tempat sebagian besar ==kerusakan nyata== terjadi.**

> [!example] Contoh
> *Dari materi.* Pada CVE-2018-13379 di FortiOS, path traversal pada portal web SSL VPN memungkinkan penyerang tanpa login mengunduh file sistem. Advisory Fortinet terbit 2019-05-24, sedangkan CISA baru memasukkannya ke katalog KEV pada 2021-11-03, lebih dari dua tahun kemudian; CISA melaporkan banyak kasus CVE ini dieksploitasi untuk masuk ke jaringan, lalu CVE-2020-1472 dipakai untuk menguasai layanan Active Directory. Pola jeda yang sama tampak pada WannaCry, yang menyebar Mei 2017 padahal update MS17-010 sudah terbit 2017-03-14.

> [!example] Contoh
> *Dari materi.* Geng ransomware CL0P mulai 2023-05-27 mengeksploitasi SQL injection yang belum diketahui (CVE-2023-34362) pada MOVEit Transfer, yaitu kasus zero-day. Pada kasus Twilio 2022, karyawan menerima SMS yang seolah dari departemen IT dengan tautan ke halaman tiruan sign-in, lalu sebagian memasukkan kredensial. Kasus SolarWinds Orion adalah supply chain compromise: kode jahat datang di dalam update yang dipasang pelanggan sebagai update sah. DarkSide adalah ransomware-as-a-service, tempat pengembang mengambil bagian hasil dari affiliate yang menjalankan serangan.

> [!note]- Penjelasan
> Sumber tidak memuat uraian sistematis tentang jenis threat actor dan motivasinya; gambaran pelaku hanya muncul lewat contoh tersebar seperti CL0P, affiliate DarkSide, dan insider.

**Insiden nyata merangkai istilah-istilah ini menjadi satu ==rantai serangan==.**

1. Foothold diperoleh lewat phishing atau exploit.
2. Malware atau web shell dijalankan pada mesin korban.
3. Lateral movement membawa penyerang menuju sasaran yang bernilai.
4. Ransomware dijalankan atau data dicuri.

Urutan ini menunjukkan bahwa istilah-istilah pada tabel sebelumnya bukan kejadian terpisah, melainkan tahap-tahap dalam satu insiden.

![Rantai serangan empat tahap beserta kondisi yang memudahkan foothold dan lateral movement](diagrams/prinsip-keamanan-rantai-serangan.svg)

Diagram ini menambahkan sisi pertahanan pada rantai tersebut: vulnerability yang belum di-patch memudahkan dua tahap sekaligus, sedangkan lateral movement yang memakai kredensial sah hanya terlihat lewat tindakan di luar tugas normal pengguna.

> [!note]- Penjelasan
> Vulnerability yang belum di-patch adalah alasan tahap foothold dan lateral movement murah bagi penyerang. Lateral movement sering memakai kredensial sah dan alat jaringan bawaan, sehingga dapat terlihat seperti administrasi biasa. Karena itu, deteksinya memerlukan pengamatan tindakan di luar tugas normal pengguna, misalnya akun HR yang membaca database threat intelligence.

**Untuk memeriksa tautan phishing, baca host dari ==ujung kanan==, karena nama terdaftar berada di sana dan teks sebelum tanda `@` hanyalah kolom username.**

> [!abstract]- Prasyarat
> Pembaca perlu mengenal susunan URL dan nama host; lihat [Dasar Jaringan untuk Keamanan](dasar-jaringan.md).

> [!note]- Penjelasan
> Membaca host dari kiri ke kanan menyesatkan karena awal host dapat memuat nama perusahaan yang ditiru. Kebiasaan membaca host ini tetap tidak menggantikan sign-in yang terikat ke nama situs asli dengan security key.

> [!example] Contoh
> *Dibuat penulis.* Tautan `https://login.example.com.cek-akun.example.net/reset` diawali `login.example.com`, tetapi ujung kanan host-nya adalah `example.net`. Karena itu, tautan tersebut menuju `example.net`, bukan ke `example.com` milik perusahaan.

## CVE, CVSS, dan KEV

**==CVE== adalah sistem penomoran yang memberi satu ID untuk satu flaw, agar vendor, scanner, dan daftar pemerintah membicarakan hal yang sama.**

> [!note]- Penjelasan
> Tahun pada ID CVE adalah tahun ID dipesan atau diberikan, belum tentu tahun flaw ditemukan atau diperbaiki; CVE-2018-13379 dipesan 2018-07-06 tetapi baru publik pada 2019. ID diberikan oleh CNA (CVE Numbering Authority), dan untuk CVE-2018-13379 CNA-nya adalah Fortinet sendiri. Daftar CVE menyatakan bahwa flaw ada dan memberi deskripsi singkat; CVE bukan skor, bukan patch, dan bukan pernyataan bahwa ada yang mengeksploitasinya.

| Sinyal | Pengelola | Yang dinyatakan | Yang tidak dinyatakan |
|---|---|---|---|
| CVE | Sistem CVE; ID diberikan CNA | Flaw ada, dengan deskripsi singkat | Skor, patch, atau eksploitasi |
| NVD | National Vulnerability Database | Analisis tambahan: skor, jenis weakness, dan produk terdampak | Apakah Anda sendiri terdampak; itu diputuskan dari kolom affected versions |
| CWE | Katalog jenis kesalahan perangkat lunak | Jenis kesalahan, misalnya CWE-22 untuk path traversal | Satu flaw tertentu; banyak CVE berbagi satu CWE |
| CVSS | FIRST | Severity sebagai angka 0 sampai 10 dan vektor teks | Risiko atau exposure Anda |
| EPSS | FIRST | Prediksi peluang CVE dieksploitasi dalam 30 hari ke depan | Eksploitasi yang sudah terjadi |
| KEV | CISA | Catatan vulnerability dengan bukti eksploitasi andal | Jaminan aman bagi yang tidak tercantum |

Setiap baris tabel menjawab pertanyaan yang berbeda, sehingga sinyal-sinyal ini saling melengkapi, bukan saling menggantikan.

**==CVSS== mengubah karakteristik vulnerability menjadi angka 0 sampai 10 dan vektor teks, tetapi base score-nya mengukur severity dan tidak boleh dipakai sendirian untuk menilai risiko.**

> [!note]- Penjelasan
> Input vektor CVSS adalah attack vector (network, adjacent, local, physical), attack complexity, privileges required, user interaction, scope, serta dampak pada confidentiality, integrity, dan availability. Angka CVSS adalah keluaran penilaian, dan vektornya memperlihatkan penilaian itu. Skor CVSS versi 2 (5.0 untuk CVE-2018-13379) masih tampil untuk CVE lama dan mudah disalahbaca sebagai skor terkini.

> [!example] Contoh
> *Dari materi.* NVD memberi CVE-2018-13379 skor 9.8 dengan vektor `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H`, sedangkan Fortinet memberi 9.1 dengan vektor `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:H`. Satu-satunya beda adalah Integrity (High lawan None), dan keduanya tetap Critical. Perbedaan ini memperlihatkan bahwa skor bergantung pada penilaian orang yang mengisinya.

**Skor bukan ==exposure==: skor 9.8 pada produk yang tidak Anda jalankan tidak berarti apa-apa, sedangkan 6.5 pada satu-satunya sistem internet-facing Anda bisa lebih penting.**

**==KEV== adalah daftar CISA berisi vulnerability dengan bukti eksploitasi andal, sehingga kecocokan dengannya menjadi alasan kuat untuk memeriksa hari ini, tetapi ketiadaannya bukan jaminan aman.**

> [!note]- Penjelasan
> Setiap entri KEV juga memiliki ID CVE dan panduan remediasi yang jelas. Kolomnya antara lain tanggal ditambahkan, required action, due date untuk lembaga federal sipil Amerika Serikat, dan penanda penggunaan dalam kampanye ransomware. Penanda known ransomware use adalah flag pada CVE, bukan ukuran seberapa besar peluang Anda diserang. Data katalog yang dibaca penulis sumber berversi 2026.10.21 dengan 1.754 entri, dan jumlahnya terus bertambah.

**Entri KEV menyebut produk, bukan versi Anda, sehingga mencocokkan inventaris dengan KEV hanya menghasilkan ==kecocokan nama== yang harus dibaca manusia.**

> [!note]- Penjelasan
> Kecocokan nama menunjukkan di mana manusia harus membaca record, bukan bukti bahwa perangkat terdampak, karena setiap entri memiliki rentang versi terdampak sendiri. Bila vendor atau versi perangkat tidak tercatat, jawaban jujurnya adalah cannot tell, dan itu jawaban yang nyata dan umum.

> [!example] Contoh
> *Dari materi.* Perangkat FortiOS 6.0.4 berada dalam rentang terdampak CVE-2018-13379, yaitu 6.0.0 sampai 6.0.4, tetapi terdampak hanya bila SSL VPN aktif. Perbaikannya adalah upgrade ke 6.0.5 ke atas atau mematikan layanan tersebut.

**Penyerang memilih perangkat ==internet-facing yang belum di-patch== karena flaw yang dikenal punya write-up publik dan jauh lebih murah daripada mencari flaw baru.**

> [!note]- Penjelasan
> Pertahanannya adalah patch plan dengan pemilik dan tenggat, review exposure, segmentasi, restore yang sudah diuji dari salinan yang tidak dapat diubah penyerang, dan sign-in yang tahan phishing. Memindahkan SSH ke port lain bukan pertahanan, karena langkah itu adalah security through obscurity dan gagal dengan alasan yang sama.

## Kerangka kepatuhan: SOC 2, ISO 27001, dan NIST

**==Compliance== berarti memenuhi aturan atau standar yang dapat diperiksa pihak lain, dan konsep ini beririsan dengan security tetapi tidak sama.**

> [!note]- Penjelasan
> Security menyangkut seberapa sulit sistem diserang dan seberapa baik sistem pulih, sedangkan compliance menyangkut pemenuhan aturan yang dapat diperiksa. Tabel berikut membandingkan empat kerangka yang paling sering disebut.

| Kerangka | Isi | Pembuat atau penilai |
|---|---|---|
| SOC 2 | Laporan audit atas kontrol service organization, dengan kriteria Trust Services Criteria untuk security, availability, processing integrity, confidentiality, dan privacy | Firma CPA berlisensi, setelah pemeriksaan, untuk lingkup dan periode yang dinyatakan; standar auditnya milik AICPA |
| ISO/IEC 27001 | Standar internasional untuk menjalankan information security management system (ditandai estimasi oleh penulis sumber) | Badan eksternal yang dapat memberi sertifikasi |
| NIST CSF 2.0 | Pengelompokan pekerjaan keamanan menjadi outcome govern, identify, protect, detect, respond, recover (daftar enam fungsi ditandai estimasi oleh penulis sumber) | NIST; tidak menentukan cara mencapai outcome dan tidak memberi sertifikat |
| NIST SP 800-53 | Katalog kontrol keamanan dan privasi, yaitu menu kontrol untuk dipilih | NIST; bukan ujian lulus atau gagal |

Tabel menunjukkan bahwa hanya sebagian kerangka menghasilkan laporan atau sertifikat, sedangkan sisanya adalah panduan dan katalog.

**Laporan atau sertifikat adalah ==bukti terbatas== tentang lingkup, kontrol, dan periode tertentu, sehingga memilikinya tidak membuat perusahaan aman dan tidak memilikinya tidak membuat perusahaan tidak aman.**

> [!note]- Penjelasan
> Flaw di luar lingkup atau perubahan setelah audit tetap dapat merugikan perusahaan yang memiliki laporan. AICPA sendiri memuat berita tentang kredibilitas engagement SOC yang cepat dan mudah, tanda bahwa kualitasnya bervariasi, sehingga lingkup dan pengecualian laporan perlu dibaca. Sebaliknya, ketiadaan laporan hanya berarti perusahaan tidak dapat dinilai dari situ.

**Framework paling berguna untuk mengajukan ==pertanyaan yang lebih baik==, misalnya fungsi CSF mana yang sama sekali tidak punya kontrol.**

> [!note]- Penjelasan
> Klaim "patuh NIST" perlu ditanya balik: framework mana, versi mana, lingkup mana, dinilai siapa, dan kapan.

## Red team, blue team, dan purple team

**==Red team== berperan sebagai penyerang yang diotorisasi secara tertulis, sedangkan ==blue team== menjalankan, memantau, dan melindungi sistem serta harus menyadari serangan.**

> [!note]- Penjelasan
> Glosarium NIST mendefinisikan red team sebagai kelompok yang diotorisasi dan diorganisasi untuk mengemulasikan kemampuan serangan adversary terhadap postur keamanan perusahaan. NIST juga mendefinisikan blue team sebagai kelompok yang bertanggung jawab mempertahankan penggunaan sistem informasi perusahaan terhadap mock attacker.

**==Purple team== bukan kelompok ketiga, melainkan cara kerja tempat red dan blue duduk bersama dan menutup celah dalam latihan yang sama.**

> [!note]- Penjelasan
> Deskripsi purple team ini adalah penggunaan umum yang ditandai estimasi, karena NIST tidak memiliki definisinya. Sumber juga tidak menguraikan peran keamanan lain di luar red, blue, dan purple team.

**Setiap sisi membutuhkan cara pikir sisi lain: defender perlu tahu ==jejak penyerang di log==, dan penyerang perlu tahu telemetri yang ditinggalkannya.**

> [!note]- Penjelasan
> Defender yang tidak pernah berpikir seperti penyerang mempertahankan hal yang tampak menakutkan, bukan hal yang lemah, dan untuk menulis detection rule yang baik ia harus tahu seperti apa langkah penyerang di log. Sebaliknya, penyerang yang tidak tahu telemetri yang ditinggalkannya akan berisik, cepat tertangkap, dan tidak dapat memberi tahu klien apa yang seharusnya menangkapnya. Maintainer proyek sumber menyebut hubungan ini sebagai yin dan yang, masing-masing membawa sedikit unsur yang lain; itu kerangka pribadinya, bukan standar industri.

| Tahap loop | Sisi |
|---|---|
| Build | Blue |
| Break | Red |
| Detect | Titik temu red dan blue |
| Evade | Red |
| Defend | Blue |

Tabel memperlihatkan bahwa detect berada di antara kedua sisi, sehingga detect adalah tempat cara pikir red dan blue bertemu.

**Satu temuan lokal hanyalah ==satu kotak== dalam gambaran enterprise yang juga memuat segmentasi, identitas, logging, backup, dan patching.**

> [!note]- Penjelasan
> Trust boundary adalah garis tempat tingkat kepercayaan berubah, sehingga lalu lintas atau orang yang melintasinya harus diperiksa. Bila workstation dengan layanan yang belum di-patch berada di segmen sendiri, orang yang menguasainya masih harus melintasi boundary lain untuk mencapai server. Multi-factor sign-in, sesi berumur pendek, dan least privilege menentukan sejauh mana satu sesi curian dapat dipakai. Untuk logging dan EDR, pertanyaannya bukan apakah kejadian tercatat, melainkan apakah orang atau rule menyadarinya tepat waktu, dan backup harus berupa salinan yang tidak dapat dijangkau penyerang yang sama. Pengamatan maintainer bahwa orang offensive terbaik juga mampu membangun sistem adalah pandangan satu orang tanpa pengukuran.

## Aturan dasar sebelum menguji

**Aturan utamanya adalah menguji hanya yang ==Anda miliki== atau yang Anda punya ==izin tertulis== untuk menguji.**

| Istilah | Arti |
|---|---|
| Scope | Daftar tertulis apa yang boleh disentuh (alamat, sistem, akun) dan, sama pentingnya, apa yang di luar batas |
| Authorization | Pernyataan dari orang yang berhak memberikannya; untuk lab sendiri berupa catatan tertulis Anda, untuk sistem orang lain berupa dokumen bertanda tangan dari pemilik |
| Rules of engagement | Pedoman dan batasan rinci uji (kapan, dari mana, teknik apa, siapa dihubungi, kapan berhenti) yang ditetapkan sebelum uji dimulai |

Ketiga istilah ini saling melengkapi: scope menentukan sasaran, authorization menentukan siapa yang mengizinkan, dan rules of engagement menentukan cara menguji.

**Apa pun di luar ==rules of engagement== tertulis tidak diotorisasi.**

**Alasan "hanya scan" bukan pembelaan, karena hukum berbicara tentang ==akses dan otorisasi==, bukan tentang seberapa berisik tindakan Anda.**

> [!note]- Penjelasan
> Penulis Nmap sendiri memperingatkan penyalahgunaan, dan nasihat praktis pertamanya adalah memastikan izin sebelum scan. Di Inggris, section 1 Computer Misuse Act 1990 berjudul akses tanpa izin ke materi komputer; di Amerika Serikat, 18 U.S.C. 1030 memakai frasa tanpa otorisasi atau melebihi akses yang diotorisasi. Hukum berbeda antarnegara dan berubah, dan sumber menegaskan bahwa uraiannya bukan nasihat hukum. Kontrak ISP, sekolah, atau pemberi kerja dapat melarang scan bahkan di jaringan yang Anda anggap milik sendiri, dan dokumentasi Kali menyatakan bahwa tidak memahami apa yang dilakukan tidak dapat dijadikan alasan.

**==Lab pengujian== tidak boleh dapat menjangkau apa pun yang tidak dimasukkan ke dalamnya.**

> [!abstract]- Prasyarat
> Pembaca perlu mengenal alamat IP, rentang jaringan, dan rute; lihat [Dasar Jaringan untuk Keamanan](dasar-jaringan.md).

> [!note]- Penjelasan
> Mode bridged menempatkan VM langsung di LAN nyata karena VM bertukar paket tanpa melalui network stack host. Mode host-only berarti tidak ada rute ke luar, tetapi tidak mencegah lab menjangkau host atau VM lab lain. Snapshot bukan backup karena biasanya disimpan di samping disk yang dilindunginya. Untuk alamat contoh, RFC 5737 mencadangkan rentang dokumentasi 192.0.2.0/24, 198.51.100.0/24, dan 203.0.113.0/24 yang tidak dipakai di internet nyata.

> [!warning] Miskonsepsi umum
> *Dari materi.* Host-only sering dianggap sama dengan aman. Anggapan ini keliru karena host-only hanya menghapus rute ke luar, sedangkan lab masih dapat menjangkau host dan VM lab lain.

**Dokumen scope dianggap selesai bila dapat menjawab dalam satu kalimat: apa yang ==in scope==, siapa yang mengotorisasi, dan apa yang membuat uji berhenti.**

> [!note]- Penjelasan
> Biaya bekerja di dalam scope adalah waktu dan sebagian kejutan yang mungkin ditemukan tanpa aturan. Imbalannya, penguji dapat disewa lagi dan tidak berakhir di pengadilan.

> [!example] Contoh
> *Dari materi.* Jaringan rumah dapat berisi perangkat milik orang lain, misalnya perangkat keluarga, tamu, atau router pemilik rumah. Karena itu, kalimat "ini jaringan saya" bukan otorisasi untuk men-scan seluruh isinya.

## Prasyarat dan lanjutan

### Lanjutan

- [Keterampilan profesional dan karier](keterampilan-profesional.md) · Fondasi
- [Pemrograman dan Scripting](pemrograman-dan-scripting.md) · Fondasi
- [Kriptografi](../../Identitas-dan-Kriptografi/materials/kriptografi.md) · Identitas dan Kriptografi
- [GRC dan Kebijakan Keamanan](../../Tata-Kelola-dan-Domain-Khusus/materials/grc-dan-kebijakan.md) · Tata Kelola dan Domain Khusus
- [Keamanan Jaringan](../../Jaringan-dan-Monitoring/materials/keamanan-jaringan.md) · Jaringan dan Monitoring
- [Threat Modeling dan Kerangka Serangan](../../Tata-Kelola-dan-Domain-Khusus/materials/threat-modeling.md) · Tata Kelola dan Domain Khusus
- [Reconnaissance dan Manajemen Kerentanan](../../Ofensif-Red-Team/materials/rekon-dan-kerentanan.md) · Ofensif (Red Team)
- [Social Engineering](../../Ofensif-Red-Team/materials/social-engineering.md) · Ofensif (Red Team)
