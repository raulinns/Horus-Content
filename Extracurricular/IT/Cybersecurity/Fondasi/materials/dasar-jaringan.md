---
title: Dasar Jaringan untuk Keamanan
layout: narasi
pola_ujian: false
---

## Mengapa jaringan penting dalam keamanan

Jaringan adalah sekumpulan komputer yang saling bertukar data. Setiap komputer di dalamnya disebut **host**. Data tidak dikirim sekaligus, melainkan dipecah menjadi potongan kecil yang disebut **paket**. Agar kedua pihak saling memahami, pertukaran itu mengikuti aturan bersama yang disebut **protokol**.

Dalam percakapan jaringan, pihak yang memulai permintaan disebut **client**, sedangkan pihak yang menunggu dan menjawabnya disebut **server**. Hampir semua serangan maupun pertahanan berlangsung pada percakapan ini. Karena itu, lalu lintas yang tidak dapat dibaca juga ==tidak dapat dipertahankan==.

Dua kemampuan perlu dibedakan sejak awal: dapat menjangkau internet, dan dapat dijangkau dari internet. Laptop di rumah memiliki kemampuan pertama, tetapi biasanya tidak memiliki kemampuan kedua. Materi ini menjelaskan perbedaan tersebut secara bertahap, mulai dari alamat, pintu masuk ke program, penyaringan paket, sampai perjalanan satu permintaan web.

## Alamat IP publik dan privat

Agar paket sampai ke host yang benar, setiap host memerlukan **alamat IP**, yaitu nomor yang menunjukkan ke mana paket dikirim. Alamat IPv4 ditulis sebagai empat angka dari 0 sampai 255, misalnya `192.168.1.10`.

Tidak semua alamat berlaku di mana-mana. **Alamat publik** unik di seluruh dunia, sehingga dapat dituju dari internet. **Alamat privat** hanya berlaku di dalam satu jaringan, dan paket yang menujunya ==tidak dirutekan di internet==. Karena itu, jutaan rumah dapat memakai `192.168.1.x` yang sama tanpa bentrok.

Sebuah rumah biasanya menerima satu alamat publik dari penyedia internet (ISP). Alamat itu dipasang pada router, yaitu perangkat yang meneruskan paket antarjaringan, lalu dipakai bersama oleh seluruh penghuni rumah. Cara berbaginya dibahas pada bagian [Routing dan NAT](#user-content-routing-dan-nat).

### Rentang alamat yang perlu dikenali

Alamat privat tidak dipilih sembarangan. Standar RFC 1918 mencadangkan **tiga blok privat**, dan beberapa rentang lain memiliki arti khusus. Bagian setelah garis miring menunjukkan besar bloknya, yang cara membacanya dijelaskan pada bagian berikutnya.

| Rentang | Arti |
|---|---|
| `10.0.0.0/8` | Blok privat |
| `172.16.0.0/12` | Blok privat, dari `172.16.0.0` sampai `172.31.255.255` |
| `192.168.0.0/16` | Blok privat |
| `100.64.0.0/10` | Dipakai ISP untuk membagi satu alamat publik ke banyak pelanggan (CGNAT) |
| `127.0.0.0/8` | Loopback, yaitu mesin yang berbicara dengan dirinya sendiri; dikenal sebagai `localhost` |
| `169.254.0.0/16` | Link-local, yaitu alamat yang dipasang mesin sendiri ketika tidak memperoleh alamat lain |
| `192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24` | Khusus untuk contoh dalam dokumentasi |

Rentang CGNAT sering menimbulkan kebingungan karena bukan alamat privat, tetapi juga bukan alamat publik biasa. Bila sisi luar router memperoleh alamat dari rentang ini, ISP sedang membagi satu alamat publik ke banyak rumah. Akibatnya, tidak ada pihak di internet yang dapat menjangkau rumah itu tanpa bantuan.

> [!note]- Penjelasan
> Pemakaian ulang blok privat menimbulkan masalah ketika dua jaringan digabungkan. Nomor yang sama dapat muncul di kedua sisi, dan keadaan ini disebut overlap.
>
> Layanan cloud juga memakai rentang link-local. Informasi tentang sebuah server umumnya tersedia di `169.254.169.254`.

> [!tip]- Turunan
> Batas blok menentukan klasifikasinya. Alamat `172.32.0.1` sudah melewati `172.31.255.255`, sehingga termasuk alamat publik biasa.

> [!warning] Miskonsepsi umum
> Atribut `is_private` pada modul `ipaddress` Python sering dianggap sama dengan RFC 1918. Cakupannya sebenarnya lebih luas, karena `203.0.113.7` juga menghasilkan `True`. Skrip yang hanya boleh mengizinkan tiga blok privat harus memeriksa ketiganya satu per satu.

## CIDR dan subnetting

Jaringan yang besar perlu dibagi agar setiap bagian dapat diatur sendiri. Bagian itu disebut **subnet**, yaitu blok alamat berurutan yang anggotanya dapat saling menjangkau secara langsung. Pertanyaannya adalah bagaimana menuliskan awal dan ukuran sebuah blok dengan ringkas.

Jawabannya bertumpu pada bentuk asli alamat. Alamat IPv4 terdiri atas 32 bit, yang ditulis sebagai empat kelompok berisi 8 bit. Setiap kelompok disebut **oktet**. Notasi **CIDR** menuliskan alamat awal blok, lalu garis miring dan **prefix length**, yaitu banyaknya bit awal yang tetap. Pada `10.78.0.0/24`, 24 bit pertama tetap, sehingga hanya 8 bit terakhir yang boleh berubah.

Bit yang boleh berubah disebut **host bits**. Jika $p$ adalah prefix length dan $h$ adalah banyaknya host bits, ukuran blok adalah:

$$
h = 32 - p, \qquad \text{jumlah alamat} = 2^{h}
$$

Dengan demikian, ==prefix lebih besar, blok lebih kecil==. Setiap kenaikan satu angka pada prefix membagi blok menjadi dua bagian yang sama besar.

### Alamat yang dapat dipakai

Tidak semua alamat dalam blok dapat diberikan kepada mesin. Alamat pertama menjadi **network address**, yaitu nama blok itu sendiri. Alamat terakhir menjadi **broadcast address**, yaitu alamat untuk mengirim ke semua anggota. Karena itu, jaringan biasa menyediakan ==dua host lebih sedikit== daripada jumlah alamatnya.

| Prefix | Netmask | Jumlah alamat | Host yang dapat dipakai |
|---|---|---|---|
| `/16` | `255.255.0.0` | 65.536 | 65.534 |
| `/24` | `255.255.255.0` | 256 | 254 |
| `/26` | `255.255.255.192` | 64 | 62 |
| `/28` | `255.255.255.240` | 16 | 14 |
| `/30` | `255.255.255.252` | 4 | 2 |

Netmask pada tabel menyatakan hal yang sama dengan prefix length, tetapi dalam bentuk alamat: setiap bit yang tetap ditulis sebagai satu. Prefix `/32` tidak dimuat karena hanya berisi satu alamat, sehingga dipakai untuk menunjuk satu mesin.

> [!warning] Miskonsepsi umum
> Subnet `/24` di cloud, yaitu server yang disewa dari penyedia, tidak selalu menyediakan 254 host. Penyedia cloud dapat mencadangkan lebih banyak alamat, misalnya lima alamat per subnet di Amazon. Cadangan itu perlu dicek sebelum ukuran subnet ditentukan.

### Menemukan blok sebuah alamat

Pertanyaan yang sering muncul adalah sebuah alamat termasuk blok yang mana. Blok selalu dimulai pada kelipatan ukurannya, sehingga pencariannya dapat dilakukan dengan urutan berikut.

1. Hitung host bits, $h = 32 - p$, lalu jumlah alamat, $2^{h}$.
2. Tentukan **block size**, yaitu jarak antarblok pada oktet tempat prefix berakhir.
3. Cari kelipatan block size terbesar yang tidak melebihi angka pada oktet itu. Itulah awal blok.
4. Tambahkan block size, lalu kurangi satu. Itulah akhir blok.

> [!example] Contoh
> Alamat `10.78.0.37/28` memiliki $h = 32 - 28 = 4$, sehingga bloknya berisi $2^4 = 16$ alamat dan block size-nya 16 pada oktet terakhir. Kelipatan 16 terbesar yang tidak melebihi 37 adalah 32, dan akhir bloknya $32 + 16 - 1 = 47$. Jadi alamat itu berada di `10.78.0.32/28`, dari `10.78.0.32` sampai `10.78.0.47`.
>
> Pada `10.78.37.9/20`, prefix berakhir di oktet ketiga. Nilai $h = 12$ memberi $2^{12} = 4096$ alamat, atau 16 langkah pada oktet ketiga. Angka 37 berada di blok yang dimulai dari 32, sehingga bloknya `10.78.32.0/20` dan berakhir di `10.78.47.255`.

### Memilih ukuran subnet

Arah sebaliknya juga diperlukan: jumlah mesin diketahui, lalu prefix dicari. Karena dua alamat selalu terpakai, untuk $N$ host **tambahkan dua**, lalu bulatkan ke pangkat dua berikutnya.

$$
2^{32-p} \ge N + 2
$$

> [!example] Contoh
> Lima puluh mesin memerlukan $50 + 2 = 52$ alamat. Pangkat dua berikutnya adalah 64, sehingga prefix yang cocok adalah `/26`. Satu blok `/24` memuat empat blok `/26`, yang dimulai pada 0, 64, 128, dan 192.

> [!tip]- Turunan
> Blok `0.0.0.0/0` tidak menetapkan satu bit pun, sehingga berarti semua alamat. Kemunculannya dalam aturan firewall perlu diperiksa ulang.
>
> Dua blok disebut overlap bila berbagi alamat. Sebagai contoh, `10.78.0.128/25` adalah separuh atas `10.78.0.0/24`, sehingga keduanya overlap.
>
> Hitungan tangan dapat diperiksa dengan `ip_network` dari modul `ipaddress` Python. Untuk masukan seperti `10.78.37.9/20`, fungsi itu memerlukan `strict=False`, karena alamatnya bukan awal blok.

## Port, TCP dan UDP

Alamat IP hanya mengantarkan paket sampai ke mesin, padahal satu mesin dapat menjalankan banyak program sekaligus. **Port**, yaitu angka 1 sampai 65535, menentukan program mana yang menerima paket itu. Program yang siap menerima koneksi pada sebuah port dikatakan **listen** pada port tersebut.

Beberapa layanan memakai port yang sudah disepakati, sehingga client tahu ke mana harus terhubung. TCP dan UDP pada tabel adalah dua cara mengirim data, yang dibahas setelah ini.

| Port | Layanan | Pengiriman |
|---|---|---|
| 22 | SSH, akses command line ke mesin jarak jauh | TCP |
| 53 | DNS, pengubah nama menjadi alamat | UDP, dan TCP bila jawabannya besar |
| 80 | HTTP, web tanpa enkripsi | TCP |
| 123 | NTP, penyelaras jam | UDP |
| 443 | HTTPS, web terenkripsi | TCP |

Dari sudut pandang keamanan, setiap program yang listen adalah sebuah pintu. Penyerang dari internet hanya dapat berbicara dengan ==program yang listen dan terjangkau==. Bila tidak ada program seperti itu, tidak ada yang dapat diserang dari internet.

> [!abstract]- Prasyarat
> Pahami lebih dahulu perbedaan program dan proses pada [Dasar komputer dan sistem operasi](dasar-komputer-dan-os.md), karena yang membuka port adalah proses yang sedang berjalan.

> [!note]- Penjelasan
> Perintah `ss -tlnp` di Linux atau `netstat -an | grep LISTEN` di macOS menampilkan program yang listen beserta port-nya.
>
> SSH sebaiknya hanya menerima autentikasi dengan pasangan kunci, karena password dapat ditebak sedangkan kunci tidak.

### Dua cara mengirim data

Sebagian layanan memerlukan data yang utuh dan berurutan, sedangkan sebagian lain lebih mementingkan kecepatan. Karena itu, tersedia dua protokol pengiriman.

**TCP** membuka koneksi lebih dahulu dengan **three-way handshake**: client mengirim SYN, server menjawab SYN-ACK, lalu client mengirim ACK. Setelah itu, setiap data yang diterima dikonfirmasi, sehingga data tiba utuh dan berurutan. SSH dan HTTPS memakai TCP.

**UDP** langsung mengirim paket tanpa handshake dan tanpa jaminan sampai. Cara ini cocok untuk DNS, NTP, dan panggilan video, yang lebih memerlukan kecepatan daripada kesempurnaan.

Handshake juga berguna bagi keamanan. Karena pembukaan koneksi TCP terlihat jelas, penyaring jaringan dapat membedakan ==koneksi baru dari balasan==. Pembedaan ini menjadi dasar bagian berikutnya.

> [!note]- Penjelasan
> Di samping TCP dan UDP terdapat ICMP, protokol kecil untuk pesan kendali. Perintah `ping` memakainya, begitu pula galat seperti destination unreachable.

## Firewall dan arah koneksi

Tidak semua port yang terbuka boleh dijangkau semua orang. **Firewall** menjawab kebutuhan itu dengan daftar aturan yang memutuskan paket mana yang lolos. Setiap aturan menyebut arah, protokol, port, serta asal atau tujuan paket.

### Inbound dan outbound

Arah koneksi ditentukan oleh pihak yang memulainya, bukan oleh arah datanya. Dilihat dari sebuah mesin, koneksi **inbound** dimulai oleh pihak lain, sedangkan koneksi **outbound** dimulai oleh mesin itu sendiri.

Saat laptop membuka situs web, laptop memulai koneksi outbound, lalu halaman kembali melalui koneksi yang sama. Jadi menjelajah web ==tidak memerlukan inbound==. Router rumah memanfaatkan sifat ini dengan mengizinkan semua outbound dan memblokir semua inbound, dan penghuninya hampir tidak pernah merasakannya.

> [!example] Contoh
> Sebuah server tanpa satu pun aturan inbound tetap dapat dikelola dari jauh. Server itu membuka koneksi outbound ke layanan perantara dan menahannya. Laptop pengelola juga terhubung outbound ke layanan yang sama, lalu sesi SSH menumpang koneksi yang sudah terbuka.

### Stateful dan stateless

Contoh web tadi menyisakan pertanyaan: jika inbound diblokir, mengapa balasan dari situs dapat masuk? Jawabannya bergantung pada jenis firewall.

Firewall **stateless** menilai setiap paket secara terpisah. Agar balasan web dapat masuk, firewall ini harus mengizinkan semua paket dari port 443. Aturan itu juga meloloskan penyerang yang sengaja mengirim dari port tersebut.

Firewall **stateful** mengingat koneksi yang sudah diizinkan. Balasan untuk koneksi itu masuk tanpa aturan tambahan, sedangkan ==koneksi baru tetap memerlukan aturan==. Akibatnya, dua mesin yang akan terhubung memerlukan izin di kedua sisi.

> [!example] Contoh
> SSH dari mesin A ke mesin B memerlukan dua aturan, yaitu outbound TCP 22 di A dan inbound TCP 22 di B. Bila hanya aturan inbound yang dibuat, koneksi berakhir dengan timeout, yaitu client berhenti menunggu karena tidak ada jawaban.

> [!note]- Penjelasan
> Di Linux, ingatan tentang koneksi ini disebut conntrack. Aturan yang memanfaatkannya adalah `ct state established,related accept`.

### Default deny dan aturan allow

Firewall juga harus memutuskan nasib paket yang tidak cocok dengan aturan mana pun. Dengan **default allow**, paket itu lolos, sehingga daftar aturan hanya memuat bahaya yang sempat terpikir. Dengan **default deny**, paket itu dibuang.

Default deny lebih aman karena sifat kesalahannya. Aturan yang terlupa membuat sesuatu berhenti bekerja, sehingga ==kesalahannya langsung terlihat==. Pada default allow, aturan yang terlupa membuka celah tanpa tanda apa pun.

Setelah default deny dipasang, izin diberikan satu per satu. Aturan allow yang baik menyebut **asal, port, dan protokol**. Aturan yang hanya menyebut port berlaku bagi seluruh internet, sedangkan aturan yang hanya menyebut asal memberi kepercayaan penuh kepada asal tersebut.

> [!example] Contoh
> Firewall dasar sebuah server dapat memuat nol aturan inbound dan lima aturan outbound, yaitu TCP 443, TCP 80, TCP 53, UDP 53, dan UDP 123. Server tetap dapat mengunduh paket, mencari nama, dan menyelaraskan jam.

> [!note]- Penjelasan
> Di cloud, asal dapat ditulis sebagai tag, yaitu label pada mesin. Aturan seperti ini tetap berlaku walaupun mesin dibangun ulang dengan alamat lain.
>
> Urutan aturan berpengaruh pada sebagian alat. Dalam `nft`, aturan umumnya diperiksa dari atas, dan aturan pertama yang berakhir dengan `accept` atau `drop` menentukan hasilnya. Cloud firewall DigitalOcean tidak mengenal urutan.

> [!extra]- Contoh
> Lebar sebuah aturan dapat dihitung. Aturan database dengan asal `10.0.0.0/8` terbuka bagi $2^{24} = 16.777.216$ alamat, sedangkan rentang port `8080-9090` membuka $9090 - 8080 + 1 = 1.011$ port.

### Cloud firewall, host firewall, dan membaca rule set

Firewall dapat dipasang di dua tempat. **Cloud firewall** berada di jaringan penyedia, di luar mesin, sehingga tetap bekerja walaupun mesin salah konfigurasi. **Host firewall** berjalan di dalam mesin, misalnya nftables, ufw, atau Windows firewall.

Keduanya dipakai bersama karena ==gagal secara terpisah==: kesalahan pada satu lapisan tidak membuka lapisan lain. Biayanya adalah dua daftar aturan yang harus dijaga tetap selaras.

Daftar aturan dibaca seperti kontrak. Mulailah dari keputusan bawaannya, lanjutkan ke pengecualiannya, lalu tanyakan siapa yang dapat memakai setiap pengecualian. Tabel berikut menerapkan cara itu pada host firewall yang ditulis dengan nftables.

| Baris aturan | Arti |
|---|---|
| `hook input` dengan `policy drop` | Berlaku untuk paket yang menuju mesin ini, dan bawaannya adalah default deny |
| `ct state established,related accept` | Menerima balasan untuk koneksi yang sudah diizinkan |
| Baris ICMP | Menerima ping dan pesan galat dari mana pun |
| `udp sport 67 udp dport 68 accept` | Menerima balasan DHCP, yaitu layanan yang membagikan alamat IP |
| `tcp dport 22` dari tiga blok privat | Satu-satunya jalan masuk bagi koneksi TCP baru |

> [!note]- Penjelasan
> Baris SSH pada tabel mencakup ketiga blok privat, sehingga perlu dipersempit sebelum dipakai.
>
> Cloud firewall harus dibuat lalu dipasang. Sebelum terpasang, setiap port yang listen pada server baru terjangkau dari seluruh internet.

### Scan dan verifikasi

Aturan yang sudah ditulis belum tentu bekerja seperti yang dimaksud. Cara memastikannya adalah **scan**, yaitu mencoba terhubung ke setiap port dari luar, lalu membaca jawabannya. Scan hanya boleh dilakukan pada mesin milik sendiri atau dengan izin.

| Hasil | Yang terjadi | Yang dirasakan client |
|---|---|---|
| **Open** | Ada program yang menjawab | Terhubung |
| **Closed** | Paket tiba, tetapi tidak ada program yang listen | Langsung ditolak: connection refused |
| **Filtered** | Firewall membuang paket tanpa jawaban | Menunggu sampai timeout |

Perbedaan dua baris terakhir berguna saat mencari penyebab gangguan. ==Penolakan seketika bukan ulah firewall==, karena paket sudah sampai di mesin. Sebaliknya, timeout menunjukkan bahwa paket hilang di perjalanan.

> [!note]- Penjelasan
> Bila sebuah aturan seharusnya mengizinkan koneksi tetapi koneksi tetap gagal, periksa dua hal lebih dahulu: apakah hanya satu arah yang memiliki aturan, dan apakah aturan stateful hilang.
>
> Penghitung pada firewall hanya menyimpan jumlah paket dan byte. Untuk mengetahui pengirimnya, diperlukan aturan per asal atau aturan log.

> [!tip]- Turunan
> Urutan kerja yang aman adalah memasang default deny, membuat izin yang menyebut asal, port, dan protokol, melakukan scan ulang setelah setiap perubahan, lalu menambahkan lapisan kedua.

> [!warning] Miskonsepsi umum
> Memindahkan layanan ke port yang tidak lazim tidak membuatnya tersembunyi. Scan terhadap 401 port dapat menemukannya dalam sekitar dua detik. Masalahnya terletak pada aturan yang terbuka bagi siapa saja, bukan pada nomor port.

## Routing dan NAT

Sejauh ini, paket dianggap sudah tahu jalannya. Kenyataannya, setiap mesin harus memutuskan ke mana paket dikirim lebih dahulu. Keputusan itu diambil dari **route table**, yaitu daftar pasangan blok tujuan dan arah pengirimannya.

Dua jenis route mencakup sebagian besar kebutuhan. **Connected route** menunjuk ke subnet sendiri, sehingga paket dikirim langsung. **Default route**, yang ditulis `0.0.0.0/0`, menunjuk ke **gateway**, yaitu router di subnet yang sama yang mengetahui jalan keluar.

Bila beberapa route cocok, mesin memilih ==route yang paling spesifik==, yaitu yang prefix-nya paling panjang. Default route adalah yang paling umum, sehingga hanya dipakai bila tidak ada pilihan lain. Tanpa default route, mesin hanya dapat menjangkau subnet sendiri.

> [!note]- Penjelasan
> Mesin dengan alamat `10.78.0.20/24` otomatis memperoleh connected route untuk `10.78.0.0/24`.
>
> Galat `Network is unreachable` muncul seketika karena mesin tidak memiliki route yang cocok. Galat ini berbeda dari timeout, ketika paket sudah terkirim tetapi tidak dijawab.

> [!tip]- Turunan
> Komputer biasa dapat menjadi router bila terhubung ke dua jaringan dan bersedia meneruskan paket. Di Linux, kesediaan itu diatur oleh `net.ipv4.ip_forward`.

### NAT

Alamat privat tidak dirutekan di internet, sehingga balasan untuk alamat itu tidak akan pernah kembali. **NAT** menyelesaikan masalah ini di router. Saat paket keluar, router mengganti alamat asal dengan alamat publiknya, lalu mencatat pasangannya di **connection table**. Saat balasan tiba, router membaca catatan itu dan mengembalikan alamat aslinya.

Karena nomor port ikut dicatat, router dapat membedakan balasan untuk setiap mesin. Dengan cara ini, banyak mesin privat ==berbagi satu alamat publik==.

Koneksi yang dimulai dari luar tidak memiliki catatan, sehingga router tidak tahu harus meneruskannya ke mana. Bila sebuah layanan di dalam memang perlu dijangkau, router diberi aturan **port forwarding**, yang mengarahkan sebuah port publik ke satu mesin privat.

> [!note]- Penjelasan
> Di Linux, NAT yang memakai alamat apa pun milik antarmuka keluar disebut masquerade. Port forwarding dikenal pula sebagai destination NAT (DNAT), karena yang diubah adalah tujuan paket.

> [!tip]- Turunan
> Pada router dengan default deny, port forwarding memerlukan dua aturan: aturan pengubah alamat dan aturan yang mengizinkan paket diteruskan.
>
> Port forwarding tidak berguna di balik CGNAT, karena alamat publiknya dikuasai ISP. Inilah sebabnya server VPN di rumah gagal pada jaringan seperti itu.

### NAT bukan firewall

NAT membuat mesin di dalam sulit dijangkau, sehingga mudah dikira sebagai pelindung. Padahal, NAT hanya mengubah alamat dan tidak menolak apa pun. Paket dari luar gagal masuk karena tidak ada catatannya, ==bukan karena dilarang==.

Perbedaan ini terlihat ketika penyerang memiliki jalur ke router, misalnya dari jaringan di sebelahnya. Penyerang dapat mengirim paket langsung ke alamat privat. Router tetap meneruskannya, dan mesin di dalam menjawab. Hanya aturan firewall yang menghentikan paket itu. Singkatnya, NAT adalah **pencatatan**, sedangkan firewall adalah **kebijakan**.

> [!example] Contoh
> Pada sebuah percobaan, mesin di luar diberi route menuju jaringan dalam melalui router ber-NAT. Router tidak menerjemahkan alamat apa pun, tetapi tetap meneruskan paket, dan server di dalam memberikan jawaban.

### Jaringan privat di cloud

Penyedia cloud menawarkan **VPC**, yaitu jaringan privat yang hanya berisi mesin milik sendiri. Mesin di dalamnya berkomunikasi dengan alamat privat tanpa keluar dari pusat data. Rentang alamat VPC ==tidak boleh overlap== dengan jaringan lain yang akan dihubungkan. Bila keduanya memakai `192.168.1.0/24`, paket tidak memiliki arah yang jelas.

> [!note]- Penjelasan
> Lalu lintas antara jaringan dan internet disebut north-south, sedangkan lalu lintas antarmesin di dalam jaringan disebut east-west. Router rumah hanya menyaring north-south.
>
> Di DigitalOcean, dua mesin dalam VPC yang sama tetap memerlukan aturan firewall untuk berkomunikasi. Pembatasan ini mencegah mesin yang sudah disusupi berpindah ke mesin tetangganya.

## DNS

Manusia mengingat nama, sedangkan komputer hanya terhubung ke alamat. **DNS** menjembatani keduanya dengan mengubah nama menjadi alamat IP. Hampir setiap koneksi diawali pencarian ini, sehingga port 53 selalu muncul dalam aturan outbound.

Komputer tidak mencari sendiri, tetapi bertanya kepada **resolver**, yang biasanya disediakan oleh jaringan atau ISP. Bila belum tahu jawabannya, resolver menelusuri hierarki dari atas: root server menunjukkan server untuk `com`, lalu server `com` menunjukkan **server authoritative** untuk `example.com`. Server terakhir inilah yang memegang jawaban resmi.

Jawaban DNS disebut **record**, dan setiap jenisnya memuat informasi yang berbeda.

| Record | Isi |
|---|---|
| `A` | Alamat IPv4 sebuah nama |
| `AAAA` | Alamat IPv6 sebuah nama |
| `CNAME` | Nama lain yang menjadi rujukan |
| `NS` | Server authoritative |
| `MX` | Tujuan email |

Agar tidak menelusuri hierarki setiap kali, resolver menyimpan jawaban selama **TTL**, yaitu masa simpan dalam detik. Akibatnya, perubahan record ==tidak langsung terlihat== oleh semua pihak. Karena itu, TTL diturunkan sebelum sebuah situs pindah server.

> [!example] Contoh
> Dua pertanyaan berturut-turut untuk `example.com` dengan perintah `dig` memperlihatkan TTL turun dari 129 ke 126, karena resolver menghitung mundur jawaban yang disimpannya. Jawabannya memuat dua record `A`, yang wajar bagi situs dengan beberapa server.

> [!note]- Penjelasan
> Permintaan DNS biasanya tidak dienkripsi, sehingga dapat dilihat oleh pihak di jalur jaringan.
>
> Bila muncul galat `Could not resolve host`, periksa ejaan nama, keterjangkauan resolver, lalu hasil `dig`.

> [!warning] Miskonsepsi umum
> Keluaran lengkap `dig` tidak aman ditempel di tempat umum. Keluaran itu memuat resolver yang ditanya, yang dapat mengungkap jaringan Anda.

### Jam yang tepat

Layanan lain yang hampir selalu diizinkan keluar adalah **NTP**, yang menjaga jam mesin melalui UDP port 123. Jam yang melenceng membuat sertifikat dan token ditolak, serta membuat waktu pada log ==tidak dapat dipercaya==.

## Perjalanan satu request HTTPS

Konsep sebelumnya bertemu ketika browser membuka sebuah situs. Satu permintaan melewati empat langkah, dan setiap langkah hanya dimulai setelah langkah sebelumnya berhasil.

1. **DNS** mengubah nama situs menjadi alamat.
2. **TCP** membuka koneksi ke port 443.
3. **TLS** mengenkripsi koneksi itu dan membuktikan identitas server.
4. **HTTP** mengirim permintaan halaman di dalam koneksi yang sudah aman.

![Diagram urutan pesan antara client, resolver DNS, dan server port 443 pada langkah DNS, TCP, TLS, dan HTTP](diagrams/dasar-jaringan-request-https.svg)

Diagram memperlihatkan bahwa permintaan HTTP baru dikirim setelah tiga pertukaran selesai. Jadi, ==galat menunjukkan langkah yang gagal==. Bila TLS bermasalah, server aplikasi bahkan belum menerima permintaan apa pun.

> [!note]- Penjelasan
> Langkah-langkah ini tampak berurutan pada keluaran `curl -v`. Hasil yang sudah tersimpan di cache dapat memotong langkah mana pun.

### TLS handshake

Tanpa perlindungan, siapa pun di jalur jaringan dapat membaca isi HTTP. **TLS** mencegahnya dengan tiga jaminan: isi tidak dapat dibaca pihak lain, isi tidak dapat diubah tanpa ketahuan, dan server benar-benar pemilik nama yang dituju.

Jaminan itu dibangun lewat handshake. Client membuka percakapan dengan menyebut nama situs yang dituju dan kemampuan enkripsinya. Server menjawab dengan **sertifikat**, yaitu bukti identitasnya, lalu menunjukkan bahwa ia memegang kunci rahasia pasangannya. Setelah itu, kedua pihak menghitung **session key** yang sama untuk mengenkripsi sisa percakapan.

> [!note]- Penjelasan
> Pesan pembuka dari client disebut ClientHello. Nama situs di dalamnya disebut SNI, dan diperlukan karena satu alamat dapat melayani banyak situs. Pada pengaturan biasa, nama ini umumnya masih terlihat oleh pengamat.
>
> Pada TLS 1.3, handshake hanya memerlukan satu perjalanan pulang pergi sebelum permintaan dikirim.

> [!warning] Miskonsepsi umum
> Sertifikat yang sah tidak berarti situsnya jujur. TLS hanya membuktikan bahwa server memiliki nama tersebut, dan situs phishing pun dapat memiliki sertifikat sah untuk namanya sendiri.

### Sertifikat dan rantai kepercayaan

Sertifikat menyatakan bahwa sebuah kunci publik^[Kunci publik boleh diketahui siapa pun, dan hanya cocok dengan satu kunci rahasia yang disimpan pemiliknya.] milik sebuah nama untuk jangka waktu tertentu. Pernyataan itu baru berarti bila ditandatangani pihak yang dipercaya, yaitu **certificate authority** (CA). CA menandatangani setelah memeriksa bahwa pemohon menguasai nama tersebut.

Client tidak mengenal setiap CA, sehingga kepercayaan disusun sebagai rantai. Sertifikat situs, atau **leaf**, ditandatangani oleh **intermediate**, dan intermediate ditandatangani oleh **root**. Client memercayai root karena sudah tersimpan di **trust store** milik sistem operasi atau browser.

Dengan susunan itu, client memeriksa empat hal:

1. rantai tanda tangan berakhir pada root yang dipercaya;
2. tanggal hari ini berada dalam masa berlaku;
3. nama situs tercantum di sertifikat;
4. sertifikat memang dibuat untuk server.

Kegagalan pada satu pemeriksaan saja ==membatalkan koneksi==.

> [!note]- Penjelasan
> Root jarang dipakai dan dijaga ketat, sedangkan penandatanganan harian dilakukan oleh intermediate. Bila intermediate bocor, sertifikatnya dapat dicabut tanpa mengganti root.
>
> Pemeriksaan di atas membaca bagian tertentu dari sertifikat. Nama situs dicocokkan dengan Subject Alternative Name (SAN), tujuannya tercantum pada `extendedKeyUsage`, dan `basicConstraints` menyatakan apakah sertifikat boleh menandatangani sertifikat lain.
>
> Penerbitan dan pembaruan sertifikat dapat berjalan otomatis lewat ACME. Sertifikat yang lupa diperbarui tetap menjadi penyebab gangguan yang umum.

> [!tip]- Turunan
> Sertifikat self-signed ditandatangani oleh dirinya sendiri. Koneksinya tetap terenkripsi, tetapi identitas server tidak terbukti.

> [!example] Contoh
> Rantai `example.com` berisi empat sertifikat, yaitu satu leaf, dua intermediate, dan satu root. Leaf-nya mencantumkan `example.com` dan `*.example.com`, dengan masa berlaku sedikit di bawah tiga bulan.

### Reverse proxy dan TLS termination

Situs besar jarang menerima pengunjung langsung di server aplikasinya. Di depannya terdapat **reverse proxy**, yaitu server yang menerima permintaan lalu meneruskannya ke server asli. Bila proxy itu membagi permintaan ke beberapa server, namanya **load balancer**.

Karena proxy perlu membaca permintaan, koneksi terenkripsi biasanya berakhir di sana. Titik ini disebut **TLS termination**. Perjalanan dari proxy ke server asli merupakan ==koneksi yang terpisah==, yang dapat dienkripsi ulang atau dibiarkan terbuka.

### Membaca kegagalan

Karena langkahnya berurutan, pesan galat dapat dipetakan ke langkah yang gagal. Status `4xx` dan `5xx` berasal dari HTTP, sehingga kemunculannya justru membuktikan bahwa ==DNS, TCP, dan TLS sudah berhasil==.

| Pesan | Langkah | Arti |
|---|---|---|
| `Could not resolve host` | DNS | Nama tidak dapat diubah menjadi alamat |
| `Connection refused` | TCP | Paket tiba, tetapi tidak ada program yang listen |
| `Connection timed out` | TCP | Firewall membuang paket, atau alamatnya salah |
| `unable to get local issuer certificate` | TLS | Rantai tidak lengkap, atau CA tidak dikenal client |
| `certificate has expired` | TLS | Masa berlaku habis, atau jam client salah |
| `no alternative certificate subject name matches` | TLS | Nama yang dituju tidak tercantum di sertifikat |
| `4xx`, misalnya `404` | HTTP | Permintaannya yang salah |
| `5xx`, misalnya `500` | HTTP | Server gagal memprosesnya |

> [!note]- Penjelasan
> Percobaan dengan CA buatan sendiri memperlihatkan dua kegagalan TLS. Tanpa CA itu, `curl` berhenti dengan `unable to get local issuer certificate`. Setelah CA diberikan lewat `--cacert`, sertifikat untuk `localhost` tetap ditolak saat koneksi memakai `127.0.0.1`, karena namanya tidak cocok.
>
> Opsi `--cacert` hanya berlaku untuk satu perintah. Menambahkan CA ke trust store jauh lebih berisiko, karena CA itu lalu dipercaya untuk setiap situs.

> [!tip]- Turunan
> Opsi `-attime` pada `openssl` memeriksa sertifikat seolah-olah pada waktu lain, sedangkan `-checkend` menjawab apakah sertifikat akan habis dalam sejumlah detik. Opsi kedua cocok untuk pemantauan otomatis.

> [!extra]- Contoh
> Lama setiap langkah dapat dihitung dari waktu kumulatif yang dicetak `curl -w`, misalnya `dns=0.035 tcp=0.058 tls=0.103 first_byte=0.143`. Selisih angka yang bersebelahan adalah lama setiap langkah: DNS 0,035 detik, TCP $0{,}058 - 0{,}035 = 0{,}023$ detik, TLS $0{,}103 - 0{,}058 = 0{,}045$ detik, dan jawaban pertama $0{,}143 - 0{,}103 = 0{,}040$ detik.

> [!warning] Miskonsepsi umum
> Opsi `curl -k` atau tombol untuk tetap melanjutkan bukan jalan pintas yang aman. Pemeriksaan sertifikat dilewati, sehingga penyerang di jalur jaringan tampak sama dengan server asli.

## Alamat klien di balik proxy dan CDN

Banyak situs memakai **CDN**, yaitu jaringan reverse proxy yang tersebar di banyak lokasi agar situs lebih cepat dan tahan serangan. Pemakaiannya mengubah satu hal penting: pengunjung terhubung ke CDN, lalu CDN membuka koneksi baru ke server asli, yang disebut **origin**.

Akibatnya, origin selalu melihat alamat CDN sebagai lawan bicaranya, ==bukan alamat pengunjung==. Alamat CDN jumlahnya sedikit, sedangkan pengunjungnya banyak. Pembatas permintaan per alamat akan menghitung semua orang sebagai satu pengunjung. Lebih buruk lagi, memblokir satu alamat jahat berarti memblokir CDN, sehingga situs mati bagi semua orang.

> [!note]- Penjelasan
> Cloudflare, misalnya, menerbitkan 15 rentang IPv4 dan 7 rentang IPv6 (per 22 Oktober 2026) yang dipakai bersama oleh semua situs di belakangnya.

### Menyampaikan alamat asli

Proxy mengetahui alamat pengunjung, sehingga dapat menyampaikannya kepada origin. Cara yang paling umum adalah menambahkan **header HTTP**, yaitu baris keterangan pada permintaan.

| Cara | Bentuk |
|---|---|
| `X-Forwarded-For` (XFF) | Daftar alamat; setiap proxy menambahkan satu alamat di ujung kanan |
| `CF-Connecting-IP` | Satu alamat, diisi oleh Cloudflare |
| `Forwarded` | Bentuk baku dari XFF |
| PROXY protocol | Dikirim sebelum data client, sehingga berlaku untuk layanan TCP apa pun |

Kelemahannya, header hanyalah teks. Siapa pun yang terhubung langsung ke origin dapat menulis `X-Forwarded-For` sesukanya. Jadi, header hanya berarti bila ==pengirimnya proxy tepercaya==.

> [!note]- Penjelasan
> Header hanya dapat ditambahkan oleh proxy yang memahami HTTP, dan itu berarti proxy harus membuka enkripsinya. PROXY protocol dibuat untuk keadaan ketika hal itu tidak dilakukan. Penerimanya harus diatur secara khusus, bukan menebak dari isi data.

### Memulihkan alamat dengan aman

Kelemahan itu ditutup dengan empat aturan.

1. Percayai header hanya dari **proxy tepercaya**, yaitu koneksi yang berasal dari rentang alamat CDN.
2. Baca XFF **dari kanan**. Proxy menambahkan alamat di kanan, sedangkan teks palsu dari client tertinggal di kiri. Alamat pertama dari kanan yang bukan milik proxy sendiri adalah pengunjung.
3. Tutup **jalan langsung** ke origin, sehingga CDN tidak dapat dilewati.
4. Periksa **pengaturan bawaan** alat, karena sebagian alat memercayai semua pengirim.

> [!example] Contoh
> Koneksi datang dari proxy tepercaya dengan header `X-Forwarded-For: 203.0.113.99, 192.0.2.7`. Dibaca dari kanan, alamat pertama yang bukan milik proxy adalah `192.0.2.7`, sehingga itulah pengunjungnya. Alamat `203.0.113.99` di kiri hanyalah teks yang dikirim client.

> [!note]- Penjelasan
> Pada Nginx, aturan pertama diterapkan dengan `set_real_ip_from`, dan pembacaan dari kanan diaktifkan dengan `real_ip_recursive on`. Pembatas `limit_req_zone` baru menghitung per pengunjung setelah pengaturan ini aktif.
>
> Dua pengaturan bawaan perlu diwaspadai. `trust proxy true` pada Express memakai alamat paling kiri, yang dikuasai client. `mod_remoteip` pada Apache memercayai semua host bila daftar proxy tidak diisi.

> [!tip]- Turunan
> Daftar rentang CDN berubah, sehingga perlu diambil secara terjadwal dan menolak koneksi bila pengambilannya gagal. Rentang IPv6 memerlukan baris tersendiri.
>
> Catat alamat pengunjung dan alamat lawan bicara sekaligus. Bila keduanya sama pada situs di balik CDN, ada pihak yang terhubung langsung ke origin.

### Tempat memblokir pengunjung

Pemulihan alamat terjadi di web server, sedangkan firewall origin bekerja sebelum itu dan tetap hanya melihat CDN. Karena itu, pemblokiran pengunjung harus dilakukan ==di CDN atau web server==.

> [!warning] Miskonsepsi umum
> Memblokir alamat pengunjung di firewall origin tidak menghentikannya. Paket yang tiba di sana berasal dari CDN, sehingga aturan itu tidak pernah cocok.

## IP sebagai identitas yang lemah

Setelah alamat pengunjung diperoleh, muncul godaan untuk menganggapnya sebagai identitas. Padahal, alamat IP hanya menyatakan **ke mana paket dikirim** saat ini. Hubungan antara alamat dan orang dapat putus ke dua arah.

Satu alamat dapat mewakili banyak orang, dan satu orang dapat memakai banyak alamat:

| Penyebab | Akibat |
|---|---|
| NAT dan CGNAT | Satu alamat dipakai satu kantor, kampus, atau ribuan pelanggan yang tidak saling kenal |
| VPN dan Tor | Banyak pengguna umumnya keluar dari alamat yang sama |
| Alamat IPv6 sementara | Satu perangkat berganti alamat dari waktu ke waktu |
| Residential proxy | Penyerang dapat berpindah-pindah di antara banyak alamat rumah |
| Anycast | Satu alamat diumumkan dari beberapa lokasi, sehingga tidak menunjuk satu tempat |

Karena itu, alamat IP dipakai sebagai ==sinyal, bukan bukti==. Keputusan tentang orang harus bertumpu pada akun atau sesi. Serangan yang mencoba banyak password dari banyak alamat, misalnya, tidak terlihat oleh pembatas per alamat, tetapi jelas terlihat oleh pembatas per akun.

> [!tip]- Turunan
> Di balik satu alamat bisa terdapat pengguna yang tidak bersalah. Karena itu, dahulukan pembatasan ringan, seperti tantangan atau perlambatan, sebelum pemblokiran penuh.

### Pemilik jaringan

Informasi yang dapat diketahui dari sebuah alamat adalah operatornya. Internet tersusun atas **autonomous system**, yaitu kelompok blok alamat yang dikelola satu operator. Setiap kelompok memiliki nomor yang disebut **ASN**.

Pencarian ASN hanya ==menyebut nama operatornya==, misalnya penyedia cloud, dan tidak menyebut pelanggan yang memakai alamat itu. Informasi ini tetap berguna sebagai pertimbangan, karena lalu lintas dari pusat data biasanya berasal dari program, bukan orang.

> [!note]- Penjelasan
> Antar-autonomous system bertukar informasi rute melalui protokol BGP. Sebuah organisasi dapat mengumumkan alamatnya lewat beberapa penyedia sekaligus, sehingga pertanyaan "ISP mana" tidak selalu memiliki satu jawaban.

> [!warning] Miskonsepsi umum
> Lokasi dari sebuah alamat IP hanyalah tebakan. MaxMind, salah satu penyedia datanya, menyatakan bahwa akurasi 100% tidak dapat dijamin.

## Model OSI dan TCP/IP

Alamat, port, TLS, dan HTTP yang dibahas sejauh ini bekerja pada tingkat yang berbeda. Agar mudah dibicarakan, tingkat itu disusun sebagai lapisan. Setiap lapisan memakai jasa lapisan di bawahnya tanpa perlu mengetahui rinciannya.

Model **OSI** membaginya menjadi tujuh lapisan dan dipakai sebagai bahasa bersama. Model **TCP/IP**, yang benar-benar dijalankan internet, hanya memakai empat. Praktisi tetap menyebut nomor OSI, misalnya "load balancer lapisan 7".

| Lapisan OSI | Isi | Perangkat |
|---|---|---|
| 7, application | HTTP, DNS, SSH | Load balancer lapisan 7, WAF^[WAF (web application firewall) menyaring permintaan HTTP berdasarkan pola serangan.] |
| 6 dan 5 | Jarang disebut dalam praktik | |
| 4, transport | Port, TCP, UDP | Firewall, load balancer lapisan 4 |
| 3, network | Alamat IP, ICMP | Router, firewall |
| 2, data link | Ethernet, Wi-Fi, MAC address^[MAC address adalah alamat perangkat keras yang dipakai di dalam satu jaringan lokal.] | Switch |
| 1, physical | Bit pada kabel atau gelombang radio | |

Kegunaan praktisnya adalah mengetahui ==apa yang dapat dilihat== setiap perangkat. Load balancer lapisan 4 hanya melihat alamat dan port, sehingga tidak dapat memilih server berdasarkan URL atau menambahkan `X-Forwarded-For`. Load balancer lapisan 7 dapat melakukan keduanya karena membaca seluruh permintaan HTTP.

Lapisan juga menunjukkan tempat mencari masalah. Koneksi yang ditolak ditelusuri di lapisan 4, sedangkan status `502` ditelusuri di lapisan 7.

> [!note]- Penjelasan
> Batas lapisan tidak selalu rapi. TLS diletakkan di lapisan 4, 5, atau 6, bergantung pada siapa yang ditanya. VPN membungkus IP di dalam IP, sedangkan QUIC, yang dipakai HTTP/3, memindahkan tugas transport ke atas UDP. Karena itu, OSI adalah model pengajaran, bukan rancangan perangkat lunak.
>
> Dua istilah lapisan 2 sering ditemui. ARP memetakan alamat IP ke MAC address di jaringan lokal, sedangkan VLAN membagi satu switch menjadi beberapa jaringan terpisah.

Soal terkait: bagian Latihan Dasar Jaringan untuk Keamanan pada Question Map.

## Prasyarat dan lanjutan

### Prasyarat

- [Dasar komputer dan sistem operasi](dasar-komputer-dan-os.md) · Fondasi

### Lanjutan

- [Pemrograman dan Scripting](pemrograman-dan-scripting.md) · Fondasi
- [Windows dan Active Directory](../../Sistem-dan-Platform/materials/windows-dan-active-directory.md) · Sistem dan Platform
- [Virtualisasi dan Container](../../Sistem-dan-Platform/materials/virtualisasi-dan-container.md) · Sistem dan Platform
- [Keamanan Jaringan](../../Jaringan-dan-Monitoring/materials/keamanan-jaringan.md) · Jaringan dan Monitoring
- [Threat Modeling dan Kerangka Serangan](../../Tata-Kelola-dan-Domain-Khusus/materials/threat-modeling.md) · Tata Kelola dan Domain Khusus
- [Teknologi Web dan API](../../Web-dan-Cloud/materials/teknologi-web-dan-api.md) · Web dan Cloud
- [Analisis Trafik dan NSM](../../Jaringan-dan-Monitoring/materials/analisis-trafik.md) · Jaringan dan Monitoring
