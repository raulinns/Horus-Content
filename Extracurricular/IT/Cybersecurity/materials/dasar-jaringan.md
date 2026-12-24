---
title: Dasar Jaringan untuk Keamanan
mode: mendalam
layout: berlapis
---

## Mengapa jaringan penting dalam keamanan

**Ringkasan katalog menyebut ==jaringan== sebagai fondasi yang paling banyak dipakai ulang dalam keamanan, karena lalu lintas yang tidak dapat dibaca juga tidak dapat diserang ataupun dipertahankan.**

> [!note]- Penjelasan
> Katalog topik ini memuat subtopik model OSI dan TCP/IP, pengalamatan IPv4 dan IPv6 beserta subnetting, Ethernet dan switching, routing, TCP, UDP, dan ICMP, port dan layanan, DNS, DHCP, dan NAT, wireless, serta protokol umum seperti HTTP, SSH, dan SMTP. Materi ini membahas subtopik yang dijelaskan oleh sumber praktik, yaitu alamat, subnet, port, firewall, routing, NAT, DNS, perjalanan request HTTPS, proxy, dan model lapisan.
>
> Sumber yang dipakai tidak menjelaskan mekanisme Ethernet, switching, DHCP, dan wireless, sehingga subtopik tersebut hanya disebut pada bagian yang relevan.

**Ringkasan katalog juga membedakan ==dapat menjangkau internet== dari ==dapat dijangkau dari internet==, dan menyebut subnetting serta NAT sebagai penjelasan sebagian besar masalah "mengapa X tidak dapat berbicara dengan Y".**

> [!note]- Penjelasan
> Pembedaan pertama tampak pada host proyek contoh penulis sumber yang hanya membuka koneksi outbound; bagian [Firewall dan arah koneksi](#user-content-firewall-dan-arah-koneksi) menjelaskan cara host seperti itu tetap berfungsi. Pernyataan kedua menjadi alasan bagian alamat, CIDR, routing, dan NAT diletakkan di awal materi ini.

## Alamat IP publik dan privat

**Setiap perangkat di jaringan memiliki ==alamat IP==; ==alamat privat== hanya bermakna di dalam satu jaringan, sedangkan ==alamat publik== unik di seluruh dunia.**

> [!note]- Penjelasan
> Paket yang menuju alamat privat sama sekali tidak dirutekan melintasi internet. Oleh karena itu, jutaan rumah dapat memakai nomor `192.168.1.x` yang sama tanpa masalah, sebab nomor itu tidak pernah keluar dari rumah.
>
> Sebaliknya, setiap rumah menerima satu alamat publik dari ISP untuk router-nya, dan seluruh penghuni rumah berbagi alamat itu saat keluar ke internet. Mekanisme berbagi alamat ini adalah NAT, yang dibahas pada bagian [Routing dan NAT](#user-content-routing-dan-nat).

> [!example] Contoh
> Dari materi: dalam proyek contoh penulis sumber di DigitalOcean, satu droplet memiliki dua alamat. Alamat publiknya dapat dikirimi paket oleh seluruh internet, sedangkan alamat privatnya di `10.78.0.x` hanya dapat dijangkau mesin lain di jaringan privat yang sama.

**Tiga blok privat ==RFC 1918== perlu dihafal bersama beberapa rentang khusus, terutama ==shared address space== `100.64.0.0/10` untuk CGNAT, yang bukan privat dan bukan publik biasa.**

| Rentang | Arti | Catatan |
|---|---|---|
| `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16` | Blok privat RFC 1918, dicadangkan untuk dipakai di dalam jaringan | `172.16.0.0/12` berjalan dari `172.16.0.0` sampai `172.31.255.255` |
| `100.64.0.0/10` | Shared address space (RFC 6598) untuk ISP yang memakai carrier-grade NAT (CGNAT) | Bukan RFC 1918 dan bukan alamat publik biasa |
| `192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24` | Rentang dokumentasi (RFC 5737) | Dipakai untuk contoh |
| `127.0.0.0/8` | Loopback, yaitu mesin yang berbicara dengan dirinya sendiri | `localhost` |
| `169.254.0.0/16` | Link-local, yaitu alamat yang diberikan mesin kepada dirinya sendiri bila tidak menemukan alamat lain | Alamat metadata cloud `169.254.169.254` berada di blok ini (perkiraan penulis sumber) |

> [!note]- Penjelasan
> Karena blok RFC 1918 dipakai ulang di banyak jaringan, nomor yang sama dapat muncul di dua jaringan yang kemudian digabungkan; keadaan ini disebut overlap. Rentang CGNAT memiliki akibat yang berbeda: bila alamat luar router berada di `100.64.0.0/10`, ISP sedang membagi satu alamat publik ke banyak rumah, sehingga tidak ada pihak di internet yang dapat menjangkau rumah itu tanpa bantuan.

> [!tip]- Turunan
> Batas blok menentukan klasifikasi. Alamat `172.32.0.1` berada di luar `172.16.0.0/12`, sehingga merupakan alamat publik biasa, sedangkan `100.64.3.4` bukan alamat privat dan bukan alamat global karena termasuk shared space CGNAT.
>
> Atribut `is_private` pada modul `ipaddress` Python lebih luas daripada RFC 1918, sebab `203.0.113.7` dilaporkan `True`. Pemeriksaan itu tetap berguna, tetapi bukan definisi RFC 1918; skrip yang hanya boleh mengizinkan tiga blok privat harus menguji setiap blok dengan `in ip_network(...)`.

> [!warning] Miskonsepsi umum
> Keyakinan yang keliru: `is_private == True` berarti alamat itu termasuk RFC 1918. Pernyataan yang benar: `is_private` juga bernilai `True` untuk rentang dokumentasi seperti `203.0.113.7`, sehingga daftar izin yang hanya mencakup RFC 1918 harus memeriksa ketiga blok secara langsung.

## CIDR dan subnetting

**Alamat ==IPv4== terdiri atas 32 bit, dan notasi ==CIDR== menulis sebuah ==subnet== sebagai alamat awal ditambah prefix length, yaitu jumlah bit awal yang tetap.**

> [!note]- Penjelasan
> Alamat IPv4 ditulis sebagai empat angka dari 0 sampai 255; setiap angka berukuran 8 bit dan disebut oktet. Subnet adalah blok alamat berurutan yang berbagi bagian awal yang sama dan dimaksudkan untuk saling menjangkau secara langsung. CIDR (RFC 4632) menuliskannya sebagai alamat awal dan prefix length, sehingga `10.78.0.0/24` berarti 24 bit pertama tetap dan 8 bit terakhir boleh berubah.
>
> Netmask menulis hal yang sama dengan bit tetap bernilai satu, sehingga `/24` sama dengan `255.255.255.0`. Ringkasan katalog merangkum pembagian peran ini: IP address adalah alamat host, sedangkan CIDR adalah notasi prefix jaringan, misalnya `/24`.
>
> IPv6 memakai alamat 128 bit dan, dalam desain biasa, tidak memakai NAT; sumber tidak membahas pengalamatan IPv6 lebih jauh dari itu.

Untuk prefix length $p$, jumlah host bits dan jumlah alamat dalam satu blok adalah:

$$
h = 32 - p, \qquad \text{jumlah alamat} = 2^{h}
$$

**Metode lima langkah menentukan blok sebuah alamat: hitung ==host bits==, jumlah alamat, ==block size== pada oktet tempat prefix berakhir, alamat awal, lalu alamat akhir.**

1. Host bits $h = 32 - p$.
2. Jumlah alamat $= 2^{h}$.
3. Block size ditentukan pada oktet tempat prefix berakhir.
4. Alamat awal adalah kelipatan terbesar block size yang tidak melebihi angka pada oktet itu.
5. Alamat akhir adalah alamat awal ditambah block size dikurangi satu.

> [!example] Contoh
> Dari materi: alamat `10.78.0.37/28` memiliki $h = 32 - 28 = 4$, sehingga blok berisi $2^4 = 16$ alamat dan block size-nya 16 pada oktet terakhir. Kelipatan 16 terbesar yang tidak melebihi 37 adalah 32, dan akhir blok adalah $32 + 16 - 1 = 47$. Jadi alamat itu berada di `10.78.0.32/28`, yaitu `10.78.0.32` sampai `10.78.0.47`.
>
> Untuk `/20`, prefix berakhir di oktet ketiga: $h = 12$ memberi $2^{12} = 4096$ alamat, sehingga block size-nya 16 pada oktet ketiga. Karena 37 berada di blok yang mulai dari 32, alamat `10.78.37.9` berada di `10.78.32.0/20` yang berakhir di `10.78.47.255`.

**Alamat pertama blok adalah ==network address== dan alamat terakhir adalah ==broadcast address==, sehingga jaringan biasa menyediakan dua host lebih sedikit daripada jumlah alamatnya.**

| Prefix | Netmask | Jumlah alamat | Host yang dapat dipakai pada jaringan biasa |
|---|---|---|---|
| `/16` | `255.255.0.0` | 65.536 | 65.534 |
| `/24` | `255.255.255.0` | 256 | 254 |
| `/26` | `255.255.255.192` | 64 | 62 |
| `/28` | `255.255.255.240` | 16 | 14 |
| `/30` | `255.255.255.252` | 4 | 2 |
| `/32` | `255.255.255.255` | 1 | satu alamat |

> [!note]- Penjelasan
> Pada jaringan biasa, network address dan broadcast address tidak dapat diberikan ke mesin. Penyedia cloud dapat mencadangkan lebih banyak alamat; dokumentasi Amazon, misalnya, mencadangkan lima alamat di setiap subnet. Oleh karena itu, cadangan penyedia perlu dicek sebelum ukuran subnet ditentukan sampai host terakhir.
>
> Menurut hitungan penulis catatan, tabel memperlihatkan pola yang konsisten: setiap kenaikan prefix sebesar dua membagi jumlah alamat menjadi seperempatnya. Angka netmask `/16` dan jumlah host yang dapat dipakai pada `/16` dihitung penulis catatan dengan rumus di atas.

**Setiap penurunan satu langkah pada prefix membagi dua blok, dan untuk menampung $N$ host, ==tambahkan dua== lalu bulatkan ke pangkat dua berikutnya.**

$$
2^{32-p} \ge N + 2
$$

> [!example] Contoh
> Dari materi: blok `/24` terbagi menjadi dua `/25`, empat `/26`, delapan `/27`, atau enam belas `/28`, dan empat blok `/26` dari sebuah `/24` dimulai pada 0, 64, 128, dan 192. Lima puluh mesin memerlukan $50 + 2 = 52$ alamat, yang dibulatkan menjadi 64, sehingga prefix yang cocok adalah `/26`.

> [!tip]- Turunan
> Blok `0.0.0.0/0` berarti semua alamat, sehingga kemunculannya dalam aturan firewall perlu diperiksa ulang.
>
> Overlap juga dapat diperiksa antarblok. Misalnya, `10.78.0.0/24` overlap dengan `10.78.0.128/25` karena `/25` itu adalah separuh atas `/24`, tetapi tidak overlap dengan `192.168.1.0/24`.
>
> Hitungan tangan dapat diperiksa dengan modul `ipaddress` Python. Untuk alamat yang host bits-nya terisi, seperti `10.78.37.9/20`, fungsi `ip_network` memerlukan `strict=False` karena library menolak alamat seperti itu secara bawaan.

> [!warning] Miskonsepsi umum
> Keyakinan yang keliru: subnet `/24` di cloud selalu menyediakan 254 host. Pernyataan yang benar: angka 254 hanya berlaku pada jaringan biasa, sedangkan penyedia cloud dapat mencadangkan lebih banyak alamat, misalnya lima alamat per subnet menurut dokumentasi Amazon.

## Port, TCP dan UDP

**Alamat mengantarkan paket ke sebuah mesin, sedangkan ==port==, yaitu angka 1 sampai 65535, mengantarkannya ke program yang sedang ==listen== di mesin itu.**

> [!abstract]- Prasyarat
> Pembaca perlu memahami konsep program dan proses pada sistem operasi, yang dibahas di [Dasar komputer dan sistem operasi](dasar-komputer-dan-os.md).

> [!note]- Penjelasan
> Program yang ingin menerima koneksi listen pada sebuah port, dan tidak ada program yang listen pada suatu port kecuali program itu memintanya. Ringkasan katalog menyebut port sebagai nomor endpoint untuk sebuah layanan.
>
> SSH memberikan command line di mesin Linux jarak jauh dan listen pada TCP port 22. Proyek contoh penulis sumber hanya mengizinkan autentikasi dengan key pair, karena password dapat ditebak sedangkan key tidak.

| Port | Layanan | Protokol transport yang disebut sumber |
|---|---|---|
| 22 | SSH | TCP |
| 53 | DNS | UDP, dan TCP bila jawabannya besar |
| 80 | Web biasa (HTTP) | TCP |
| 123 | NTP (sinkronisasi waktu) | UDP |
| 443 | HTTPS | TCP |

**Penyerang hanya dapat berbicara dengan ==program yang listen==, sehingga mesin tanpa program listen yang terjangkau dari internet tidak memiliki apa pun untuk diserang dari internet.**

> [!note]- Penjelasan
> Port tanpa program yang listen disebut closed. Mesin menjawab percobaan koneksi TCP ke port closed dengan penolakan (reset) dan dapat menjawab UDP dengan pesan unreachable. Firewall berperilaku lain, karena firewall membuang paket tanpa jawaban; perbedaan ini membuat scanner dapat membedakan port closed dari port filtered.
>
> Perintah `ss -tlnp` di Linux atau `netstat -an | grep LISTEN` di macOS menampilkan program yang listen pada setiap port. Setiap port yang tampil adalah sebuah pintu.

**==TCP== membangun koneksi dengan ==three-way handshake== lalu mengirim data secara andal dan berurutan, sedangkan ==UDP== hanya mengirim paket tanpa handshake dan tanpa jaminan.**

| Aspek | TCP | UDP |
|---|---|---|
| Pembukaan koneksi | Client mengirim SYN, server menjawab SYN-ACK, client mengirim ACK | Tidak ada handshake |
| Pengiriman data | Andal, berurutan, dengan acknowledgement | Tanpa jaminan |
| Contoh pemakai | SSH, HTTPS | DNS, NTP, panggilan video |

> [!note]- Penjelasan
> UDP dipilih oleh DNS, NTP, dan panggilan video karena bagi layanan itu kecepatan lebih penting daripada kesempurnaan. Ringkasan katalog merangkum handshake TCP sebagai urutan SYN, SYN-ACK, dan ACK.
>
> Handshake memiliki arti keamanan: karena koneksi TCP dibuka secara eksplisit, firewall dapat membedakan koneksi baru yang dibuka pihak lain dari balasan atas koneksi yang dibuka sendiri. Di luar TCP dan UDP terdapat ICMP, yaitu protokol kontrol kecil yang dipakai `ping` dan pesan galat seperti destination unreachable.

> [!tip]- Turunan
> Kegagalan pada langkah TCP memiliki tiga bentuk: koneksi ditolak karena tidak ada yang listen, paket dibuang diam-diam oleh firewall, dan timeout. Connection refused yang muncul seketika berarti paket tiba tetapi tidak ada program yang listen pada port itu.

> [!example] Contoh
> Dari materi: dalam proyek contoh penulis sumber, tunnel peer-to-peer Twingate memakai UDP, sehingga firewall connector memiliki aturan UDP yang tidak ada di firewall baseline.

> [!warning] Miskonsepsi umum
> Keyakinan yang keliru: pesan connection refused berarti firewall memblokir koneksi. Pernyataan yang benar: firewall membuang paket tanpa jawaban sehingga hasilnya diam atau timeout, sedangkan penolakan seketika berarti paket sudah tiba di mesin tetapi tidak ada program yang listen.

## Firewall dan arah koneksi

**==Firewall== adalah daftar aturan yang memutuskan paket mana yang lolos; setiap aturan menyebut arah, protokol, port atau rentang, serta source atau destination.**

### Inbound dan outbound

**Dari sudut pandang mesin, koneksi ==inbound== dimulai pihak lain menuju mesin, sedangkan koneksi ==outbound== dimulai mesin itu sendiri, dan web bekerja hanya dengan koneksi outbound.**

> [!note]- Penjelasan
> Laptop membuka koneksi ke sebuah situs, lalu balasan kembali melalui koneksi yang sama, sehingga laptop tidak perlu menerima koneksi inbound untuk menjelajah web. Router rumah memanfaatkan sifat ini: router mengizinkan semua outbound dan memblokir semua inbound, dan pemblokiran itu jarang terasa karena hampir tidak ada kegiatan sehari-hari yang memerlukan inbound.

> [!example] Contoh
> Dari materi: dalam proyek contoh penulis sumber, mesin connector tidak memiliki aturan inbound sama sekali tetapi tetap berfungsi. Connector membuka koneksi outbound ke layanan Twingate dan menahannya; laptop pengguna juga terhubung outbound ke Twingate, lalu sesi SSH pengguna menumpang koneksi yang dibuka connector. Tidak ada pihak yang terhubung masuk ke droplet.

### Stateful dan stateless

**Firewall ==stateful== mengingat koneksi yang diizinkan sehingga balasannya dapat masuk tanpa aturan inbound eksplisit, tetapi setiap ==koneksi baru== ke arah mana pun tetap memerlukan aturan.**

> [!note]- Penjelasan
> Filter stateless menilai setiap paket sendiri-sendiri. Untuk menerima balasan web, filter stateless memerlukan aturan seperti "izinkan source port 443", padahal aturan itu juga menerima siapa saja yang sengaja memasang source port tersebut.
>
> Firewall stateful menghindari masalah itu dengan memori koneksi. Di Linux, memori ini adalah conntrack dan aturannya adalah `ct state established,related accept`, yaitu menerima paket milik koneksi yang sudah diizinkan. Balasan menjadi gratis, tetapi mesin tetap memerlukan aturan outbound eksplisit sebelum dapat memulai koneksi baru.

> [!example] Contoh
> Dari materi: SSH dari connector A ke connector B memerlukan dua aturan, yaitu inbound TCP 22 di B dan outbound TCP 22 di A. Dalam proyek contoh penulis sumber, perbaikan pertama hanya menambah aturan inbound, sehingga koneksi timeout.

### Default deny dan aturan allow

**==Default deny== membuang paket yang tidak cocok dengan aturan apa pun, sehingga aturan yang terlupa merusak sesuatu yang terlihat, bukan membuka sesuatu yang tidak terlihat.**

> [!note]- Penjelasan
> Default allow bekerja terbalik: daftar aturannya hanya berisi hal yang terpikir untuk diblokir. Cloud firewall DigitalOcean bersifat default deny ke dua arah.
>
> Aturan allow yang baik menyebut tiga hal, yaitu source, port, dan protokol. Aturan yang hanya menyebut port adalah aturan untuk seluruh internet, sedangkan aturan yang hanya menyebut source tanpa port atau protokol adalah pemberian kepercayaan, bukan aturan firewall. Di cloud firewall, source dapat berupa tag pada droplet, sehingga aturan bertahan walaupun droplet dibangun ulang dengan alamat lain dan tidak ada prefix length yang dapat salah ketik.
>
> Urutan aturan juga penting pada sebagian alat. Dalam `nft`, aturan sebuah chain diperiksa dari atas ke bawah dan aturan pertama yang berakhir dengan `accept` atau `drop` menentukan hasil (perkiraan penulis sumber), sedangkan cloud firewall DigitalOcean tidak memiliki urutan.

> [!example] Contoh
> Dari materi, dengan angka pasti dihitung penulis catatan: latihan reviewer di sumber menemukan aturan database dengan source `10.0.0.0/8`, yang membuka port database bagi $2^{24} = 16.777.216$ alamat, atau sekitar 16,7 juta alamat. Rentang port `8080-9090` membuka $9090 - 8080 + 1 = 1.011$ port.

### Cloud firewall, host firewall, dan membaca rule set

**==Cloud firewall== berada di luar mesin dan tidak dapat dimatikan dari dalam mesin, sedangkan ==host firewall== berjalan di dalam mesin sebagai dinding kedua yang gagal secara independen.**

> [!note]- Penjelasan
> Di cloud, firewall harus dibuat lalu dipasang; sebelum itu droplet terbuka penuh dan setiap port yang listen terjangkau dari seluruh internet. Cloud firewall berada di jaringan penyedia, sehingga tetap bekerja walaupun software mesin salah konfigurasi. Host firewall, misalnya nftables, ufw, atau Windows firewall, menambah lapisan kedua, dengan biaya berupa dua rule set yang harus dijaga konsisten.
>
> Rule set dibaca seperti kontrak: apa default-nya, apa pengecualiannya, lalu siapa yang dapat memakai setiap pengecualian. Pada setiap aturan yang lebar, peninjau menanyakan siapa yang memerlukannya dan apa akibatnya bila aturan itu disalahgunakan.

| Baris pada tabel `cah_host` | Arti |
|---|---|
| `hook input` dengan `policy drop` | Chain melihat paket yang ditujukan ke mesin itu, bukan paket yang lewat atau paket yang dikirimnya, dengan default deny |
| `ct state established,related accept` | Baris stateful yang menerima paket milik koneksi yang sudah diizinkan |
| Baris ICMP | Menerima ping dan pesan galat dari source mana pun |
| `udp sport 67 udp dport 68 accept` | Menerima balasan dari server DHCP yang memperbarui alamat mesin |
| `tcp dport 22` dari tiga blok privat | Satu-satunya aturan yang menerima koneksi TCP baru dari jaringan |

> [!note]- Penjelasan
> Default SSH pada tabel ini sengaja dibuat lebar, karena mencakup ketiga blok privat RFC 1918, sehingga harus dipersempit sebelum dipakai. Sumber tidak menjelaskan mekanisme DHCP selain baris balasan tersebut.

> [!example] Contoh
> Dari materi: firewall baseline proyek contoh penulis sumber tidak memiliki aturan inbound sama sekali dan hanya memiliki lima aturan outbound sempit, yaitu TCP 443, TCP 80, TCP dan UDP 53, serta UDP 123, tanpa aturan allow all.

### Scan dan verifikasi

**Hasil scan ==open== berarti program menjawab, ==closed== berarti stack jaringan menjawab tidak ada apa-apa, dan ==filtered== berarti paket dibuang tanpa jawaban.**

> [!abstract]- Prasyarat
> Scan hanya boleh dilakukan terhadap mesin milik sendiri atau dengan izin; aturan pengujian dibahas di [Prinsip Keamanan](prinsip-keamanan.md).

> [!note]- Penjelasan
> Status open, closed, dan filtered menggambarkan cara scan melihat port, bukan sifat port itu sendiri. Counter firewall juga terbatas, karena counter hanya menyimpan total paket dan byte, bukan pengirimnya; atribusi memerlukan aturan per source atau aturan log.
>
> Jika sebuah aturan seharusnya mengizinkan koneksi tetapi koneksi tetap gagal, penyebab paling mungkin adalah hanya satu arah yang memiliki aturan atau aturan stateful hilang.

> [!tip]- Turunan
> Urutan pertahanan yang dianjurkan sumber adalah sebagai berikut: pasang default deny, buat allow per source, port, dan protokol, pakai tag atau set untuk source, lakukan re-scan setelah setiap perubahan, lalu tambahkan lapisan kedua.

> [!warning] Miskonsepsi umum
> Keyakinan yang keliru: memindahkan layanan ke port yang tidak lazim membuatnya tersembunyi. Pernyataan yang benar: dalam lab sumber, scan terhadap 401 port, yaitu `20000-20400`, menemukan port itu dalam sekitar dua detik, karena masalahnya adalah aturan yang terbuka untuk siapa saja, bukan nomor port-nya.

## Routing dan NAT

**Setiap mesin memiliki ==route table== dan, untuk setiap paket, memakai route paling spesifik yang bloknya memuat tujuan; ==default route== `0.0.0.0/0` hanya dipakai bila tidak ada route lain yang cocok.**

> [!note]- Penjelasan
> Route table adalah daftar mesin tentang ke arah mana paket dikirim untuk menjangkau sebuah blok, dan setiap mesin memilikinya, bukan hanya router. Pemilihan route paling spesifik dikenal sebagai longest prefix (perkiraan penulis sumber). Paket dikirim langsung melalui interface atau ke gateway, yaitu mesin di subnet sendiri yang mengetahui jalan keluar; ringkasan katalog menyebut gateway sebagai router menuju jaringan lain.
>
> Dua route mencakup sebagian besar kasus. Connected route muncul saat mesin diberi alamat, misalnya `10.78.0.20/24` menambahkan route bahwa `10.78.0.0/24` terhubung langsung ke interface itu. Default route adalah blok paling tidak spesifik, sehingga mesin tanpa default route hanya dapat menjangkau subnet sendiri.

> [!tip]- Turunan
> Router adalah mesin yang terhubung ke dua jaringan dan bersedia meneruskan paket di antaranya; di Linux, kesediaan itu diatur oleh `net.ipv4.ip_forward`. Galat `Network is unreachable` muncul seketika karena mesin tahu bahwa ia tidak memiliki tujuan pengiriman, sehingga galat ini berbeda dari timeout, ketika paket terkirim tetapi tidak ada jawaban.

**==NAT== di perbatasan menulis ulang source address paket keluar menjadi alamat publik router dan mencatat pasangannya di ==connection table==, sehingga banyak mesin privat berbagi satu alamat publik.**

> [!note]- Penjelasan
> NAT (RFC 3022) diperlukan karena alamat privat tidak dapat menjadi source di internet: balasan tidak akan memiliki tujuan. Saat balasan tiba, router mencari pasangan di connection table, yang di Linux disebut conntrack, lalu menulis ulang tujuan balasan kembali ke alamat privat. Nomor port membedakan balasan untuk mesin-mesin yang berbagi alamat publik. Ringkasan katalog merangkum NAT sebagai penulisan ulang alamat sehingga banyak host berbagi satu IP publik.
>
> Masquerade adalah nama Linux untuk NAT yang memakai alamat apa pun yang sedang dimiliki interface keluar. Port forwarding, atau destination NAT (DNAT), bekerja ke arah sebaliknya dengan mengubah tujuan dan membiarkan source apa adanya. Tanpa aturan port forwarding, tidak ada mesin di dalam yang terjangkau dari luar, karena router tidak memiliki entri tabel untuk koneksi yang tidak dimulai dari dalam.

**NAT menyembunyikan alamat di dalam, tetapi ==translasi bukan penyaringan==: perlindungan berasal dari aturan firewall yang hanya meneruskan yang diminta, sehingga NAT adalah pencatatan dan firewall adalah kebijakan.**

> [!note]- Penjelasan
> Router dengan NAT tetap bersedia meneruskan paket; yang tidak ada hanyalah entri tabel. Akibatnya, penyerang yang memiliki route ke dalam melalui router tetap dapat menjangkau mesin di dalam.
>
> Lab NAT di sumber memperlihatkan urutan ini. Sebelum NAT, paket dari inside tiba di outside, tetapi balasannya ditujukan ke alamat privat yang tidak dapat dirutekan, sehingga hasilnya timeout, bukan penolakan. Setelah masquerade, server di outside melihat alamat router `203.0.113.1`, dan baris `nf_conntrack` memperlihatkan memori router berupa pasangan alamat asli dan alamat balasan. Ketika outside diberi route ke jaringan dalam melalui router, router tidak menerjemahkan apa pun tetapi tetap meneruskan paket, dan server di dalam menjawab.

> [!tip]- Turunan
> Dengan forward chain default deny, port forwarding memerlukan dua aturan, yaitu aturan translasi dan izin forward yang disengaja. Selain itu, server VPN di rumah gagal di balik CGNAT, karena alamat yang tidak dimiliki tidak dapat di-port-forward.

> [!example] Contoh
> Dari materi: proyek contoh penulis sumber tidak memakai NAT gateway. Droplet memakai alamat publik dan firewall tanpa aturan inbound, sehingga perlindungan jelas datang dari firewall, bukan dari NAT.

> [!warning] Miskonsepsi umum
> Keyakinan yang keliru: mesin di balik NAT terlindungi karena alamatnya tersembunyi. Pernyataan yang benar: lab sumber memperlihatkan bahwa penyerang yang memiliki route melalui router tetap dijawab oleh mesin di dalam; hanya aturan firewall yang menolak paket itu.

**==VPC== adalah jaringan privat yang hanya berisi mesin milik sendiri, dan rentang alamatnya tidak boleh ==overlap== dengan jaringan lain yang akan dihubungkan.**

> [!note]- Penjelasan
> Mesin dalam satu VPC dapat berkomunikasi melalui alamat privat tanpa trafik keluar dari datacenter. Bila VPC dan jaringan rumah sama-sama memakai `192.168.1.0/24`, paket tidak tahu harus dikirim ke arah mana.
>
> Arah trafik juga dibedakan. Trafik north-south berada di antara jaringan dan internet, sedangkan trafik east-west berada di antara mesin di dalam jaringan; router rumah hanya menyaring trafik north-south.

> [!example] Contoh
> Dari materi: di DigitalOcean, dalam proyek contoh penulis sumber, dua droplet dalam VPC yang sama tetap tidak dapat berkomunikasi tanpa aturan firewall, sehingga mesin yang disusupi tidak dapat berpindah ke tetangganya.

## DNS

**Komputer terhubung ke alamat, bukan nama, sehingga ==DNS== mengubah nama menjadi alamat; karena setiap mesin memerlukannya, port 53 selalu muncul di aturan outbound.**

> [!note]- Penjelasan
> Komputer bertanya kepada resolver, biasanya milik jaringan, milik ISP, atau resolver publik pilihan sendiri. Resolver menjawab dari cache atau menelusuri hierarki: root server, lalu server untuk `com`, lalu server authoritative untuk `example.com`. Server authoritative dijalankan oleh pemilik nama. Ringkasan katalog merangkum peran DNS sebagai pengubah nama menjadi IP.
>
> DNS biasanya berjalan di UDP port 53, memakai TCP bila jawabannya besar, dan normalnya tidak dienkripsi.

| Record | Isi |
|---|---|
| `A` | Nama ke alamat IPv4 |
| `AAAA` | Nama ke alamat IPv6 |
| `CNAME` | Alias |
| `NS` | Server authoritative |
| `MX` | Tujuan email |

**Setiap ==record== membawa ==TTL==, yaitu jumlah detik record boleh disimpan cache, sehingga record yang berubah perlu waktu hingga TTL-nya habis untuk sampai ke semua pihak.**

> [!note]- Penjelasan
> Cache mempercepat lookup kedua. Akibatnya, TTL diturunkan sebelum pindah server, agar record baru cepat menyebar.
>
> Galat `Could not resolve host` berasal dari langkah DNS. Pemeriksaannya adalah ejaan nama, keterjangkauan resolver, dan hasil `dig` untuk nama itu.

> [!example] Contoh
> Dari materi: dalam lab `dig`, `example.com` menjawab dengan dua record `A`, dan TTL turun dari 129 ke 126 di antara dua pertanyaan karena resolver menghitung mundur jawaban di cache. Dua alamat untuk satu nama adalah hal normal, sebab banyak situs berada di belakang beberapa server. Record `NS` `example.com` dengan TTL 86400, atau 24 jam (dihitung penulis catatan), menunjuk server authoritative `hera.ns.cloudflare.com`.

> [!warning] Miskonsepsi umum
> Keyakinan yang keliru: keluaran lengkap `dig` aman ditempel di issue publik. Pernyataan yang benar: keluaran `dig` tanpa `+noall` menunjukkan resolver yang ditanya, yaitu milik jaringan sendiri, sehingga tidak boleh ditempel di issue publik.

**==NTP== menjaga jam mesin tetap benar melalui UDP port 123, karena sertifikat, token, dan timestamp log berhenti bekerja atau tidak dapat dipercaya bila jam melenceng.**

## Perjalanan satu request HTTPS

**Satu request HTTPS melewati empat langkah berurutan, yaitu ==DNS, TCP, TLS, HTTP==, dan setiap langkah dapat gagal sendiri dengan galatnya sendiri.**

| Langkah | Yang terjadi |
|---|---|
| DNS | Nama diubah menjadi alamat |
| TCP | Client membuka koneksi ke port 443 dengan three-way handshake |
| TLS | Pipa TCP dibuat privat dan identitas server dibuktikan |
| HTTP | Request dikirim di dalam pipa terenkripsi |

![Diagram urutan pesan antara client, resolver DNS, dan server port 443 pada langkah DNS, TCP, TLS, dan HTTP](diagrams/dasar-jaringan-request-https.svg)

Diagram urutan ini memperlihatkan bahwa request HTTP baru dikirim setelah tiga pertukaran sebelumnya selesai, sehingga galat pada langkah awal menghentikan seluruh request sebelum server aplikasi menerima apa pun.

> [!note]- Penjelasan
> Caching dapat memotong langkah mana pun. Pada `curl -v`, urutan yang tampak adalah resolusi DNS, `Trying` untuk TCP, TLS handshake dan sertifikat, baru kemudian request HTTP.

> [!example] Contoh
> Dari materi: aturan outbound baseline proyek contoh penulis sumber, yaitu port 53, 443, 80, dan 123, sesuai dengan kebutuhan DNS, koneksi TLS, unduhan paket, dan jam, tanpa kebutuhan inbound.

### TLS handshake

**==TLS== membuat pipa TCP menjadi privat dan membuktikan siapa yang berada di ujung lain, sehingga memberikan confidentiality, integrity, dan ==server authentication==.**

> [!note]- Penjelasan
> Client membuka handshake dengan ClientHello, yang memuat versi TLS dan cipher suite yang didukung, separuh key agreement, dan nama server (SNI, RFC 6066). SNI diperlukan karena satu alamat dapat melayani banyak situs, sehingga server perlu tahu sertifikat mana yang ditunjukkan; dalam setup biasa, nama ini terlihat oleh pengamat (perkiraan penulis sumber).
>
> Server lalu mengirim sertifikat dan membuktikan kepemilikan private key dengan menandatangani sebagian handshake. Kedua pihak menghitung session key yang sama dan mengonfirmasinya dengan pesan Finished; di TLS 1.3, proses ini memerlukan satu round trip sebelum request dikirim.
>
> Tanpa TLS, HTTP biasa dapat dibaca: siapa pun yang melihat jalur jaringan melihat byte request dan response yang sama.

> [!warning] Miskonsepsi umum
> Keyakinan yang keliru: sertifikat sah berarti situs itu jujur dan aman. Pernyataan yang benar: TLS tidak menyatakan apa pun tentang kejujuran situs, sebab situs phishing dapat memiliki sertifikat sah untuk namanya sendiri.

### Sertifikat dan rantai kepercayaan

**==Sertifikat== adalah catatan bertanda tangan bahwa sebuah public key milik sebuah nama, berlaku di antara dua tanggal, dan ditandatangani oleh issuer tertentu.**

> [!note]- Penjelasan
> Beberapa field sertifikat menentukan cara pemakaiannya. Subject Alternative Name (SAN) adalah field yang dicocokkan client dengan URL. `basicConstraints` menyatakan apakah sertifikat adalah CA (`CA:TRUE`, boleh menandatangani sertifikat lain) atau end-entity (`CA:FALSE`), sedangkan `extendedKeyUsage serverAuth` menyatakan tujuan TLS server.
>
> Certificate authority (CA) adalah organisasi yang menandatangani sertifikat setelah memeriksa bahwa pemohon menguasai nama itu. Sertifikat publik diterbitkan dan diperbarui otomatis lewat ACME (RFC 8555), dan expiry tetap menjadi outage klasik karena tidak ada yang memperbaruinya.

**Client memercayai sertifikat melalui ==rantai kepercayaan==: leaf ditandatangani intermediate, intermediate ditandatangani root, dan root self-signed dipercaya bila berada di ==trust store==.**

> [!note]- Penjelasan
> Trust store adalah milik sistem operasi atau browser. Root jarang dipakai dan dijaga ketat, sedangkan intermediate melakukan penandatanganan harian, sehingga intermediate yang bocor dapat dicabut tanpa mengganti root.
>
> Verifikasi client mencakup empat pemeriksaan: tanda tangan rantai sampai root tepercaya, masa berlaku setiap sertifikat menurut jam client, kecocokan nama dengan SAN, dan tujuan `serverAuth`.

> [!tip]- Turunan
> Sertifikat self-signed adalah root yang tidak disepakati siapa pun untuk dipercaya: sertifikat itu mengenkripsi, tetapi tidak membuktikan apa pun.

> [!example] Contoh
> Dari materi: rantai `example.com` berisi empat sertifikat, yaitu leaf, dua intermediate, dan root. Leaf-nya memiliki SAN `example.com` dan `*.example.com` dengan masa berlaku sedikit di bawah tiga bulan.

### Reverse proxy dan TLS termination

**==Reverse proxy== berdiri di depan server asli dan meneruskan request, dan pada ==TLS termination== koneksi terenkripsi berakhir di proxy atau load balancer tersebut.**

> [!note]- Penjelasan
> Load balancer adalah reverse proxy yang menyebar request ke beberapa server. Setelah TLS termination, sisa perjalanan ke server asli dapat dienkripsi ulang atau tidak. Bagian [Alamat klien di balik proxy dan CDN](#user-content-alamat-klien-di-balik-proxy-dan-cdn) membahas akibat proxy terhadap alamat klien.

### Membaca kegagalan

**Galat dibaca menurut langkahnya, karena ==4xx dan 5xx== hanya muncul setelah DNS, TCP, dan TLS berhasil; galat TLS bukan keduanya sebab request belum sampai.**

| Gejala | Langkah | Arti |
|---|---|---|
| `Could not resolve host` | DNS | Periksa ejaan nama, keterjangkauan resolver, dan hasil `dig` |
| `Connection refused` (seketika) | TCP | Paket tiba, tetapi tidak ada yang listen pada port itu |
| `Connection timed out` | TCP | Firewall membuang paket, atau alamatnya salah |
| `unable to get local issuer certificate (20)` | TLS, kepercayaan | Intermediate hilang di server, atau CA privat tidak diberikan ke client |
| `certificate has expired (10)` | TLS, tanggal | Periksa `notAfter` dan jam client |
| `no alternative certificate subject name matches` | TLS, nama | Koneksi memakai nama atau alamat yang tidak tercantum di sertifikat |
| `404` atau `500` setelah handshake bersih | HTTP | Jaringan dan TLS bekerja; 4xx berarti request salah, 5xx berarti server gagal |

> [!note]- Penjelasan
> Sumber tidak merinci method, status code, maupun header HTTP di luar pembedaan 4xx dan 5xx ini.

> [!example] Contoh
> Dari materi, dengan selisih dihitung penulis catatan: opsi `-w` pada `curl` mencetak waktu kumulatif setiap langkah, misalnya `dns=0.035 tcp=0.058 tls=0.103 first_byte=0.143 total=0.143` detik. Selisih angka bertetangga adalah biaya setiap langkah: DNS 0,035 detik, TCP $0{,}058 - 0{,}035 = 0{,}023$ detik, TLS $0{,}103 - 0{,}058 = 0{,}045$ detik, dan respons pertama $0{,}143 - 0{,}103 = 0{,}040$ detik.

> [!example] Contoh
> Dari materi: dalam lab CA privat, `curl` tanpa CA gagal dengan `unable to get local issuer certificate (20)` karena client tidak memiliki trust anchor. CA lab diberikan hanya untuk satu perintah dengan `--cacert` dan tidak ditambahkan ke trust store sistem, karena isi trust store dipercaya untuk setiap situs. `nameConstraints` membatasi CA lab pada `localhost`, sehingga sertifikat untuk nama lain gagal dengan permitted subtree violation, dan sertifikat untuk `localhost` ditolak saat koneksi memakai `127.0.0.1` karena nama tidak cocok dengan SAN.

> [!tip]- Turunan
> Dua opsi `openssl` membantu menguji waktu. Opsi `-attime` mengubah waktu verifier, bukan jam sistem, sehingga membuktikan bahwa jam client yang menentukan kegagalan. Opsi `-checkend` menjawab apakah sertifikat kedaluwarsa dalam $N$ detik melalui exit code, sehingga cocok untuk monitor.
>
> Pertahanan yang dianjurkan sumber adalah otomatisasi renewal, alert sebelum expiry, jam yang tetap benar, kepercayaan pada CA sesempit mungkin, dan larangan mematikan pemeriksaan sertifikat.

> [!warning] Miskonsepsi umum
> Keyakinan yang keliru: `curl -k` atau tombol proceed anyway adalah jalan pintas yang aman saat pemeriksaan sertifikat gagal. Pernyataan yang benar: koneksi tetap berjalan walaupun pemeriksaan gagal, sehingga penyerang di jalur dengan sertifikat apa pun tampak sama dengan server asli.

## Alamat klien di balik proxy dan CDN

**Dengan ==CDN== atau reverse proxy terdapat dua koneksi, yaitu visitor ke proxy dan proxy ke server, sehingga ==peer== pada socket server adalah proxy, bukan visitor.**

> [!abstract]- Prasyarat
> Bagian ini memakai konsep reverse proxy dan TLS termination dari [Perjalanan satu request HTTPS](#user-content-perjalanan-satu-request-https).

> [!note]- Penjelasan
> Reverse proxy menerima request atas nama server lain lalu membuka koneksi baru ke server itu. Dokumentasi Cloudflare menyatakan bahwa origin server mencatat alamat IP Cloudflare secara bawaan.
>
> Masalahnya muncul karena alamat CDN sedikit sedangkan visitor banyak: Cloudflare menerbitkan 15 rentang IPv4 dan 7 rentang IPv6 (per 2026-10-22) yang dibagi oleh semua hostname yang diproksikan. Rate limiter per alamat menghitung CDN sebagai satu alamat, sehingga visitor berikutnya, termasuk pemilik situs, ditolak. Ban list yang bereaksi pada satu request jahat akan mem-ban alamat CDN, dan situs mati untuk semua orang.
>
> Keadaan ini bukan bug CDN, melainkan perilaku proxy. Perbaikannya adalah mempelajari alamat asli hanya dari proxy yang dipercaya.

**Proxy menyampaikan alamat klien melalui ==header HTTP== atau ==PROXY protocol==, tetapi header hanyalah teks yang dapat diketik siapa pun.**

| Mekanisme | Bentuk | Catatan |
|---|---|---|
| `CF-Connecting-IP` | Satu alamat | Proxy menimpa salinan dari klien, tetapi request yang tidak lewat proxy dapat membawa nilai apa pun |
| `X-Forwarded-For` (XFF) | Daftar alamat, hop terdekat di akhir | Cloudflare dan AWS ALB secara bawaan menambahkan ke daftar yang ada |
| `Forwarded` (RFC 7239) | Pengganti standar | Menurut RFC-nya sendiri tidak dapat diandalkan kebenarannya |
| PROXY protocol | Dikirim sebelum byte klien | Berlaku untuk layanan TCP apa pun; penerima harus dikonfigurasi untuk menerimanya, bukan menebak |

> [!note]- Penjelasan
> Header HTTP hanya berlaku untuk HTTP, sebab header hanya dapat ditambahkan oleh komponen yang memahami HTTP, yang berarti proxy harus mendekripsi TLS. PROXY protocol ada untuk mengatasi batas itu. Pada PROXY protocol, kepercayaan melekat pada koneksi yang membawa header, bukan pada isinya.
>
> Karena siapa pun dapat mengetik `X-Forwarded-For` atau `CF-Connecting-IP`, memakai header tanpa aturan tentang siapa yang dipercaya adalah kerentanan.

**Alamat asli dipulihkan dengan empat aturan: percayai header hanya dari ==proxy tepercaya==, baca XFF ==dari kanan==, terima koneksi origin hanya dari proxy, dan ketahui default alat.**

1. Percayai header hanya jika koneksi berasal dari proxy tepercaya, yaitu rentang CDN yang diterbitkan; Nginx menyebut pengaturan ini `set_real_ip_from`.
2. Baca daftar XFF dari kanan, karena proxy menambahkan di kanan dan salinan klien tetap di kiri; alamat pertama dari kanan yang bukan milik sendiri adalah klien.
3. Buat origin hanya menerima koneksi dari proxy, karena penyerang dapat melewati CDN dan mengirim header sesukanya.
4. Ketahui default alat; misalnya, `mod_remoteip` Apache tanpa daftar proxy tepercaya mempercayai semua host.

> [!note]- Penjelasan
> Konfigurasi Nginx memakai `set_real_ip_from` untuk rentang CDN, `real_ip_header`, dan `real_ip_recursive on`; pengaturan terakhir hanya berpengaruh untuk XFF. Aplikasi juga memiliki pengaturan trusted proxies: pada Express, `trust proxy true` memakai entri paling kiri XFF, yaitu entri yang dikendalikan klien.
>
> Alamat yang dipulihkan adalah tebakan yang lebih baik, bukan bukti.

> [!example] Contoh
> Dari materi: koneksi datang dari proxy tepercaya `198.51.100.50` dengan header `X-Forwarded-For: 203.0.113.99, 192.0.2.7`. Pembacaan dari kanan menemukan `192.0.2.7` lebih dahulu, dan alamat itu bukan milik sendiri, sehingga klien adalah `192.0.2.7`; entri `203.0.113.99` di kiri adalah teks yang dikirim klien.

> [!example] Contoh
> Dari materi: dalam lab mode naive, semua visitor tercatat sebagai `127.0.0.50`, yaitu alamat CDN tiruan, dan limiter meloloskan empat login lalu menolak sisanya, termasuk klien yang tidak bersalah. Dalam lab XFF, CDN menambahkan peer asli ke daftar palsu klien; origin yang membaca dari kanan memilih `127.0.0.11`, sedangkan aplikasi yang membaca entri pertama mempercayai `203.0.113.99` buatan klien.

**Firewall origin hanya mencocokkan ==source paket asli==, yaitu CDN, sehingga ban terhadap visitor harus dilakukan di CDN atau di web server.**

> [!note]- Penjelasan
> Firewall origin tidak berubah setelah alamat dipulihkan, karena pemulihan terjadi di web server sedangkan firewall tetap melihat CDN sebagai peer. Daftar `ignoreip` fail2ban yang berisi rentang CDN adalah jaring pengaman terhadap self-block, bukan cara agar ban berfungsi.
>
> Rate limiter Nginx `limit_req_zone $binary_remote_addr` baru menghitung visitor bila modul real-IP aktif.
>
> Catat kedua alamat, yaitu klien yang dipulihkan dan peer koneksi. Bila keduanya sama pada situs di balik CDN, ada pihak yang terhubung langsung ke origin; deteksinya adalah alert pada koneksi yang via-nya bukan alamat CDN. Mode locked di lab menolak koneksi langsung seperti itu dengan status 403 memakai variabel Nginx `realip_remote_addr`.

> [!tip]- Turunan
> Allow-list IPv4 tidak mencakup IPv6, sehingga IPv6 memerlukan baris sendiri. Daftar rentang CDN yang disalin sekali adalah bom waktu: daftar itu harus diambil secara terjadwal, dibandingkan dengan daftar lama, dan dibuat fail closed bila unduhan gagal.

> [!warning] Miskonsepsi umum
> Keyakinan yang keliru: mem-ban alamat visitor di firewall origin akan menghentikan visitor itu. Pernyataan yang benar: ban di origin tidak berpengaruh, karena firewall origin melihat CDN, bukan visitor.

## IP sebagai identitas yang lemah

**Alamat IP memberi tahu jaringan ==ke mana paket dikirim== saat ini, bukan siapa di ujung lain, sehingga IP dipakai sebagai ==sinyal==, tidak pernah sebagai satu-satunya penentu identitas.**

| Penyebab | Akibat pada alamat |
|---|---|
| NAT | Rumah, kantor, atau kampus dapat menjadi satu alamat untuk ribuan orang |
| CGNAT (`100.64.0.0/10`) | Pelanggan berbagi satu alamat publik dengan orang asing, sehingga limit atau ban mengenai orang yang tidak terkait |
| VPN dan Tor | Banyak pengguna memakai alamat yang sama (perkiraan penulis sumber), sehingga pelaku jahat tampak seperti pelanggan biasa |
| Data center | Trafiknya biasanya bot, job backup, atau CI, bukan orang |
| IPv6 temporary address (RFC 4941) | Alamat berpindah, sehingga menghitung IP berbeda melebihkan jumlah satu orang |
| Residential proxy | Ribuan alamat rumah dirotasi (perkiraan penulis sumber), sehingga limit per alamat tidak berguna |
| Anycast (RFC 4786) | Alamat yang sama diumumkan dari dua lokasi atau lebih, sehingga alamat tidak menamai tempat |

> [!note]- Penjelasan
> Anycast patut diperhatikan secara khusus: karena alamat yang sama diumumkan dari beberapa lokasi, alamat itu tidak menunjuk satu tempat dan dapat dijawab perangkat berbeda untuk visitor berbeda.

**==Autonomous system== adalah kelompok prefix IP yang dijalankan operator dengan satu kebijakan routing yang jelas, sehingga ==ASN lookup== menamai operator jaringan, bukan tenant atau pengguna.**

> [!note]- Penjelasan
> Autonomous system (RFC 1930) diberi nomor yang disebut ASN, dan BGP (RFC 4271) bertugas bertukar informasi keterjangkauan dengan sistem BGP lain. Bentuk normalnya adalah satu prefix, satu ASN pemilik, dan banyak upstream provider. Organisasi multi-homed bahkan dapat memiliki ruang alamat sendiri dan mengumumkan prefix-nya ke beberapa provider sekaligus, sehingga pertanyaan "ISP mana" tidak memiliki satu jawaban.
>
> ASN cloud mencakup semua pelanggan cloud itu. Lab ASN di sumber menegaskan dua hal: longest prefix menang, dan lookup menamai operator, bukan pengguna. Geolokasi IP juga hanya tebakan; MaxMind sendiri menyatakan bahwa akurasi 100% tidak mungkin dijamin.

**Keputusan tentang orang memakai ==sinyal akun atau sesi==, sedangkan konteks jaringan seperti kelas ASN, negara, dan relay dipakai sebagai skor, bukan vonis.**

> [!note]- Penjelasan
> Credential stuffing dari banyak alamat tidak terlihat oleh limit per alamat, tetapi jelas bagi limit per akun. Untuk pengguna tidak bersalah di balik alamat bersama, soft limit seperti challenge atau perlambatan dipakai sebelum hard block.
>
> Risiko sisa tetap ada: alamat yang dicatat hanya sejujur CDN yang memberikannya, sehingga keputusan tentang orang tidak boleh bergantung pada alamat itu saja.

> [!warning] Miskonsepsi umum
> Keyakinan yang keliru: geolokasi atau ASN lookup sebuah alamat menunjukkan lokasi dan identitas penggunanya. Pernyataan yang benar: ASN lookup hanya menamai operator jaringan, dan geolokasi IP adalah tebakan yang akurasinya tidak dapat dijamin 100%.

## Model OSI dan TCP/IP

**Model ==OSI== membagi jaringan menjadi tujuh lapisan sebagai model pengajaran, sedangkan model ==TCP/IP== yang benar-benar dijalankan internet memakai empat lapisan.**

| Lapisan OSI | Isi | Perangkat yang bekerja di sana |
|---|---|---|
| 7, application | HTTP, DNS, SSH, SMTP | Load balancer lapisan 7, WAF |
| 6 dan 5 | Jarang disebut dalam praktik | |
| 4, transport | Port, TCP, UDP | Packet filter, cloud firewall, load balancer lapisan 4 |
| 3, network atau internet | IP, ICMP | Router, packet filter, cloud firewall |
| 2, data link | Ethernet, Wi-Fi, MAC address, VLAN tag | Switch |
| 1 | Bit pada medium | |

> [!note]- Penjelasan
> RFC 1122 menggambarkan lapisan komunikasi host internet sebagai link layer, IP layer, dan transport layer, sedangkan protokol aplikasi dijelaskan di RFC 1123. Ringkasan katalog merangkum model OSI sebagai tujuh lapisan konseptual dari physical sampai application.
>
> Posisi TLS diperdebatkan: TLS diletakkan di lapisan 6, 5, atau 4 tergantung siapa yang ditanya. Protokol nyata juga melintasi batas lapisan, misalnya VPN menjalankan IP di dalam IP, dan QUIC (HTTP/3) menaruh perilaku transport di user space di atas UDP. Oleh karena itu, OSI adalah model pengajaran, bukan gambaran cara software dibangun.
>
> Ringkasan katalog juga memberi dua definisi lapisan 2: ARP memetakan alamat IP ke MAC address di dalam LAN, dan VLAN adalah pembagian logis sebuah switch menjadi beberapa jaringan terpisah. Sumber tidak menjelaskan mekanisme ARP, switching, maupun ARP spoofing di luar definisi katalog tersebut.

**Kegunaan praktis model lapisan adalah menunjukkan ==apa yang dapat dilihat== setiap perangkat dan ==tempat mencari== saat terjadi kegagalan.**

> [!note]- Penjelasan
> Switch bekerja di lapisan 2 dan melihat MAC address serta VLAN tag, sedangkan router bekerja di lapisan 3, memindahkan paket antarjaringan, dan melakukan NAT. Packet filter dan cloud firewall bekerja di lapisan 3 dan 4 serta melihat alamat, port, dan status koneksi.
>
> Load balancer lapisan 4 hanya melihat alamat dan port, sehingga tidak dapat membaca URL maupun menambah header HTTP, dan memakai PROXY protocol untuk meneruskan alamat klien. Load balancer lapisan 7 melihat seluruh request HTTP, sehingga dapat merutekan berdasarkan path atau host dan menambah `X-Forwarded-For`. TLS termination adalah titik koneksi terbelah dua dan titik pertama header dapat ditambahkan. WAF bekerja di lapisan 7 dan mencocokkan pola serangan; di belakangnya, alamat yang terlihat adalah alamat CDN kecuali alamat klien dipulihkan.

> [!tip]- Turunan
> Model lapisan memetakan galat ke tempat pencarian: koneksi ditolak adalah masalah lapisan 4, galat sertifikat berasal dari TLS handshake, dan status 502 adalah masalah lapisan 7.

Soal terkait: bagian Latihan Dasar Jaringan untuk Keamanan pada Question Map.
