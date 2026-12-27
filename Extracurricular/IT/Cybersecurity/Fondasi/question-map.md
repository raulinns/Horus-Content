---
title: Peta Soal
---

## Ujian

Catatan ini disusun sebagai dokumentasi belajar mandiri, bukan untuk ujian, sehingga cakupan dan soal ujian belum diberikan. Latihan pada bagian berikut dibuat penulis untuk menguji pemahaman konsep dan penerapannya pada pekerjaan keamanan.

## Latihan Dasar komputer dan sistem operasi

### Soal konsep

#### Batas user mode dan kernel mode

Sebuah sistem membiarkan setiap process mengeluarkan permintaan I/O langsung ke disk. Jelaskan mengapa file system yang memeriksa permission tidak dapat dibangun di atas sistem tersebut, lalu jelaskan bagaimana pembagian mode eksekusi dan system call menutup celah itu.

> [!example]- Jawaban
> Bila setiap process boleh mengeluarkan I/O ke disk, process dapat membaca atau menulis seluruh disk tanpa melewati pemeriksaan apa pun.
>
> Akibatnya, pemeriksaan permission oleh file system tidak berarti, karena process dapat melewatinya.
>
> Privasi pun hilang, karena program mana pun dapat membaca file mana pun.
>
> CPU karena itu menyediakan user mode yang dibatasi dan kernel mode yang privileged.
>
> Bila process dalam user mode mengeluarkan permintaan I/O, prosesor memunculkan exception dan OS kemungkinan membunuh process tersebut.
>
> Process yang membutuhkan I/O harus memakai system call.
>
> Instruksi trap memindahkan kontrol ke kernel sekaligus menaikkan privilege, sehingga hanya kode kernel yang melakukan I/O.
>
> Dengan demikian, kernel dapat memeriksa permission sebelum melayani permintaan process.

#### Trap table dan nomor system call

Pada procedure call biasa, pemanggil menentukan alamat fungsi yang dituju. Pada system call, hal itu dilarang.

**(a)** Jelaskan bahaya bila process boleh menentukan alamat tujuan di dalam kernel.

**(b)** Jelaskan mekanisme yang dipakai OS sebagai pengganti alamat tujuan tersebut.

> [!example]- Jawaban
> **(a)**
>
> Bila program dapat melompat ke kode kernel tepat setelah pemeriksaan permission, programmer yang cerdik dapat membuat kernel menjalankan urutan kode sembarang.
>
> **(b)**
>
> Kernel mengatur trap table saat boot, ketika mesin berada dalam kernel mode.
>
> Instruksi untuk memberi tahu perangkat keras lokasi trap table adalah operasi privileged, sehingga ditolak di user mode.
>
> Kode user hanya meletakkan nomor system call di register atau stack.
>
> OS memeriksa nomor itu di trap handler, memastikan nomornya valid, lalu menjalankan kode yang sesuai.
>
> Lapisan indirection ini berfungsi sebagai protection, karena kode user meminta layanan lewat nomor, bukan lewat alamat.

#### Process yang tidak pernah menyerahkan CPU

Sebuah process jahat masuk ke infinite loop dan tidak pernah memanggil system call. Bandingkan apa yang dapat dilakukan OS pada pendekatan cooperative dan pada sistem yang memakai timer interrupt.

> [!example]- Jawaban
> Pada pendekatan cooperative, OS menunggu process menyerahkan CPU melalui system call, `yield`, atau operasi ilegal yang menghasilkan trap.
>
> Process dalam infinite loop tanpa system call tidak pernah menyerahkan CPU, sehingga satu-satunya jalan adalah reboot.
>
> Pada sistem dengan timer interrupt, OS memprogram timer saat boot agar memunculkan interrupt setiap beberapa milidetik.
>
> Saat interrupt terjadi, process dihentikan dan interrupt handler OS berjalan, sehingga OS mendapat kembali kontrol tanpa kerja sama process.
>
> Scheduler lalu dapat berpindah ke process lain melalui context switch, atau OS dapat menghentikan process yang berperilaku buruk.

#### Transparency pada virtual memory

Seorang rekan berpendapat bahwa sistem virtual memory yang transparan berarti program dapat melihat alamat fisik datanya secara terbuka. Tanggapi pendapat tersebut.

> [!example]- Jawaban
> Pendapat itu keliru. Transparency pada VM berarti ilusi yang disediakan OS tidak terlihat oleh program.
>
> Program tidak menyadari bahwa memori divirtualisasi dan berperilaku seolah memiliki memori fisik pribadi.
>
> Setiap alamat yang terlihat oleh programmer program user-level adalah virtual address. Hanya OS dan perangkat keras yang mengetahui lokasi fisiknya.

#### Module Linux dan microkernel

Sebuah unggahan menyatakan: "Linux memiliki module, jadi Linux adalah microkernel, sehingga bug pada driver tidak dapat mengambil alih mesin." Tunjukkan dua kesalahan dalam pernyataan tersebut.

> [!example]- Jawaban
> Kesalahan pertama: Linux adalah kernel monolitik.
>
> Module memang dapat dimuat dan dilepas saat run time, tetapi module yang sudah dimuat secara privilege adalah bagian kernel.
>
> Kesalahan kedua: karena module berjalan di dalam kernel dengan privilege penuh dan tidak ada dinding pemisah, bug di dalam module dapat mengambil alih mesin.
>
> Sebagai pembanding, pada microkernel driver berjalan sebagai program di user mode, sehingga driver yang crash dapat di-restart.
>
> Microkernel pun tidak otomatis aman, karena kernel ME tetap mengalami buffer overflow.

#### Memilah klaim tentang ME

Tentukan apakah setiap pernyataan berikut terbukti, tidak terbukti, atau keliru menurut bukti yang tersedia, lalu beri alasannya.

**(a)** ME berjalan dengan privilege tinggi dan tidak dapat dimatikan dengan cara biasa.

**(b)** ME memiliki kerentanan yang dapat dieksploitasi melalui jaringan.

**(c)** Intel sengaja membangun jalur akses rahasia untuk pemerintah.

**(d)** HAP bit membuktikan adanya backdoor.

> [!example]- Jawaban
> **(a)**
>
> Terbukti. ME ada, berjalan dengan privilege tinggi, dan tidak dapat dimatikan dengan cara biasa.
>
> **(b)**
>
> Terbukti. CVE-2017-5689 memungkinkan penyerang jaringan tanpa privilege memperoleh privilege sistem pada mesin AMT/ISM yang terprovisi.
>
> CVE-2020-0594 adalah out-of-bounds read pada kode IPv6 AMT yang dapat dieksploitasi pengguna tanpa autentikasi melalui jaringan.
>
> **(c)**
>
> Tidak terbukti. Tidak ditemukan bukti jalur akses rahasia yang disengaja, dan bug yang ditemukan tampak sama dengan bug yang tidak ditanam.
>
> **(d)**
>
> Keliru. HAP bit adalah tombol mati, yaitu kebalikan dari backdoor.
>
> HAP bit hanya menunjukkan bahwa kemampuan mematikan ME ada tetapi tidak ditawarkan kepada pembeli biasa.

### Soal penerapan

#### Trace state process

Dua process berjalan pada satu CPU dengan trace berikut.

| Waktu | Process0 | Process1 |
|---|---|---|
| 1 sampai 3 | Running | Ready |
| 4 sampai 6 | Blocked | Running |
| 7 sampai 8 | Ready | Running |
| 9 sampai 10 | Running | selesai |

**(a)** Hitung jumlah langkah waktu Process0 berada pada state Running, Blocked, dan Ready.

**(b)** Tentukan berapa langkah waktu CPU tidak menjalankan process apa pun.

**(c)** Jelaskan peristiwa yang memindahkan Process0 ke Blocked dan kembali ke Ready.

> [!example]- Jawaban
> **(a)**
>
> Running pada waktu 1 sampai 3 dan 9 sampai 10:
>
> $$
> 3 + 2 = 5
> $$
>
> Blocked pada waktu 4 sampai 6, yaitu 3 langkah. Ready pada waktu 7 sampai 8, yaitu 2 langkah.
>
> **(b)**
>
> Pada setiap langkah waktu, salah satu process berada pada state Running, sehingga CPU tidak pernah menganggur (0 langkah).
>
> **(c)**
>
> Process0 memulai I/O pada waktu 3, sehingga Process0 menunggu event dan menjadi Blocked. Selama itu OS menjalankan Process1.
>
> Saat I/O selesai pada waktu 7, Process0 kembali ke Ready. Keputusan apakah Process0 langsung dijalankan kembali menjadi tugas scheduler.

#### Offset pada dua file descriptor

Sebuah process yang baru dibuat membuka file 300 byte dua kali dengan `fd1 = open("file", O_RDONLY)` dan `fd2 = open("file", O_RDONLY)`. Process lalu menjalankan `read(fd1, buf, 100)`, `read(fd2, buf, 50)`, `lseek(fd1, 0, SEEK_END)`, dan `read(fd1, buf, 100)`.

**(a)** Tentukan nilai `fd1` dan `fd2`.

**(b)** Tentukan offset kedua entri open file table setelah setiap panggilan.

**(c)** Tentukan nilai kembali `read()` terakhir.

> [!example]- Jawaban
> **(a)**
>
> File descriptor 0, 1, dan 2 sudah dipakai standard input, standard output, dan standard error. Karena itu, `fd1` bernilai 3 dan `fd2` bernilai 4.
>
> **(b)**
>
> Kedua descriptor merujuk ke entri open file table yang berbeda, sehingga offset masing-masing berubah secara independen.
>
> | Panggilan | Offset entri `fd1` | Offset entri `fd2` |
> |---|---|---|
> | Kedua `open()` | 0 | 0 |
> | `read(fd1, buf, 100)` | 100 | 0 |
> | `read(fd2, buf, 50)` | 100 | 50 |
> | `lseek(fd1, 0, SEEK_END)` | 300 | 50 |
> | `read(fd1, buf, 100)` | 300 | 50 |
>
> Rumus `SEEK_END`: offset menjadi ukuran file ditambah argumen offset.
>
> $$
> 300 + 0 = 300
> $$
>
> **(c)**
>
> Offset `fd1` sudah berada di akhir file, sehingga tidak ada byte tersisa dan `read()` mengembalikan 0.

#### Offset bersama setelah fork

Parent membuka `file.txt` yang panjangnya lebih dari 30 byte, lalu memanggil `fork()`. Child menjalankan `lseek(fd, 10, SEEK_SET)` dan kemudian `read(fd, buf, 20)`, lalu exit. Setelah menunggu child, parent menjalankan `lseek(fd, 0, SEEK_CUR)`. Tentukan nilai yang dikembalikan kepada parent dan jelaskan alasannya.

> [!example]- Jawaban
> Setelah `fork()`, parent dan child berbagi satu entri open file table, sehingga keduanya memakai current offset yang sama.
>
> `lseek(fd, 10, SEEK_SET)` menetapkan offset menjadi 10.
>
> `read` sebanyak 20 byte menambah offset secara implisit:
>
> $$
> 10 + 20 = 30
> $$
>
> `lseek(fd, 0, SEEK_CUR)` menghasilkan lokasi saat ini ditambah 0, sehingga parent mendapat nilai 30.
>
> Entri tersebut tetap ada setelah child exit, karena reference count-nya dinaikkan saat dibagi.
>
> Entri baru dihapus setelah kedua process menutup file atau exit.

#### Overhead context switch

Gunakan angka pengukuran tahun 1996, yaitu sekitar 6 mikrodetik per context switch. Asumsikan OS melakukan satu context switch setiap 10 milidetik.

**(a)** Hitung fraksi waktu CPU yang dipakai untuk context switch.

**(b)** Jelaskan mengapa prosesor yang jauh lebih cepat belum tentu menurunkan semua biaya OS secara sebanding.

> [!example]- Jawaban
> **(a)**
>
> Rumus: fraksi overhead adalah durasi satu context switch dibagi selang antarswitch.
>
> $$
> \text{overhead} = \frac{t_{cs}}{T}
> $$
>
> Substitusi:
>
> $$
> \text{overhead} = \frac{6 \times 10^{-6}\ \text{s}}{10 \times 10^{-3}\ \text{s}}
> $$
>
> Hasil:
>
> $$
> \text{overhead} = 6 \times 10^{-4} = 0{,}06\%
> $$
>
> **(b)**
>
> Sistem modern memang mencapai di bawah satu mikrodetik pada prosesor 2 atau 3 GHz. Namun, banyak operasi OS intensif memori.
>
> Bandwidth memori tidak meningkat secepat kecepatan prosesor, sehingga tidak semua operasi OS mengikuti kinerja CPU.

#### Counter bersama pada dua thread

Dua thread masing-masing menaikkan counter bersama sebanyak 100.000 kali. Program mencetak nilai akhir 143.012.

**(a)** Tentukan nilai akhir yang diharapkan.

**(b)** Hitung jumlah increment yang hilang.

**(c)** Jelaskan penyebabnya.

> [!example]- Jawaban
> **(a)**
>
> Setiap thread menambah 100.000, sehingga:
>
> $$
> 2 \times 100\,000 = 200\,000
> $$
>
> **(b)**
>
> Selisih nilai harapan dan nilai cetak:
>
> $$
> 200\,000 - 143\,012 = 56\,988
> $$
>
> **(c)**
>
> Increment memerlukan tiga instruksi, yaitu load ke register, increment, dan store ke memori.
>
> Ketiga instruksi itu tidak dieksekusi secara atomik, sehingga kedua thread dapat saling menimpa hasil.
>
> Karena itu hasil akhirnya juga berbeda pada setiap eksekusi.

#### Membaca keluaran strace

Keluaran `strace cat foo` memuat `open("foo", O_RDONLY|O_LARGEFILE) = 3`, `read(3, "hello\n", 4096) = 6`, `write(1, "hello\n", 6) = 6`, dan `read(3, "", 4096) = 0`.

**(a)** Jelaskan mengapa `open()` mengembalikan 3.

**(b)** Jelaskan arti nilai 6 dan 0 pada kedua `read()`.

**(c)** Jelaskan tujuan `write()` ke descriptor 1.

> [!example]- Jawaban
> **(a)**
>
> Setiap process sudah membuka standard input, standard output, dan standard error sebagai descriptor 0, 1, dan 2. Descriptor bebas berikutnya adalah 3.
>
> **(b)**
>
> Nilai 6 adalah jumlah byte yang terbaca, yaitu 5 byte huruf `hello` dan 1 byte penanda akhir baris.
>
> Nilai 0 menandakan tidak ada byte tersisa, sehingga program tahu seluruh file sudah terbaca dan memanggil `close()`.
>
> **(c)**
>
> Descriptor 1 adalah standard output, sehingga `write(1, ...)` mencetak `hello` ke layar.

#### Pernyataan risiko firmware

Pada sebuah laptop Intel, latihan read-only menampilkan hasil berikut: `lspci` menunjukkan Management Engine Interface, `lsmod` menampilkan modul `mei`, `fw_ver` diawali `0:15.0.`, dan `fwupdmgr security` melaporkan status kunci pabrikan. Tulis pernyataan risiko dua baris tanpa kata "safe" atau "backdoor", lalu jelaskan batas yang harus diakui pernyataan itu.

> [!example]- Jawaban
> Contoh pernyataan:
>
> - Laptop ini memiliki Intel ME versi mayor 15 yang terlihat oleh OS melalui antarmuka MEI.
> - OS dapat melaporkan keberadaan, versi, dan status kunci pabrikan ME, tetapi tidak dapat membaca, mengganti, atau menghentikan kodenya.
>
> Pernyataan ini tidak boleh menyimpulkan bahwa AMT aktif hanya karena komponennya terlihat di `lspci`.
>
> Pernyataan ini juga tidak boleh menganggap pembacaan versi sebagai audit, karena kodenya tetap tidak dapat dibaca.

#### Audit armada vPro

Seorang manajer berkata: "Armada laptop kita memakai vPro sehingga lebih mudah dikelola. Apakah ME perlu di-patch?" Susun pertanyaan audit yang perlu diajukan.

> [!example]- Jawaban
> Pertanyaan audit yang tepat adalah sebagai berikut.
>
> - Apakah AMT terprovisi dan dapat dijangkau dari jaringan?
> - Berapa versi firmware ME pada setiap model?
> - Update BIOS mana yang membawa perbaikannya?
> - Siapa yang memantau advisory?
>
> Pertanyaan tentang AMT didahulukan, karena CVE-2017-5689 dan CVE-2020-0594 dapat dieksploitasi melalui jaringan.

#### Unggahan forum tentang me_cleaner

Sebuah unggahan forum menyatakan: "Saya sudah mem-flash `me_cleaner` pada laptop saya, dan sekarang NSA tidak dapat memata-matai saya." Tunjukkan sedikitnya lima masalah dalam pernyataan tersebut.

> [!example]- Jawaban
> - ME yang dipangkas tetap berjalan saat boot, sehingga klaim "tidak dapat" tidak berdasar.
> - `me_cleaner` hanya mengurangi firmware ME; ME tidak dapat dihapus sepenuhnya pada perangkat keras modern.
> - Tidak ada bukti pemerintah memata-matai melalui ME; risiko yang terbukti adalah bug pada komponen privileged.
> - Unggahan tidak menyebut model, versi ME, atau dukungan platform.
> - Unggahan tidak menyebut fitur yang berhenti, misalnya AMT, firmware TPM, atau protected video.
> - Unggahan tidak menyebut rencana pemulihan atau cadangan image firmware asli.
> - Unggahan menganggap ME satu-satunya risiko firmware, padahal UEFI, embedded controller, dan firmware perangkat tidak dibahas.

## Latihan Dasar Jaringan untuk Keamanan

### Soal konsep

#### Penolakan dan diam

Sebuah klien mencoba membuka koneksi TCP ke dua server. Server pertama langsung membalas `Connection refused`, sedangkan server kedua tidak menjawab sampai klien menyerah dengan `Connection timed out`. Jelaskan apa yang kemungkinan besar terjadi pada masing-masing server, dan status apa yang akan dilaporkan scanner untuk port tersebut.

> [!example]- Jawaban
> **Server pertama**
>
> Penolakan seketika berarti paket tiba di mesin, tetapi tidak ada program yang listen pada port itu.
>
> Mesin menjawab percobaan koneksi TCP ke port closed dengan reset, sehingga scanner melaporkan port itu `closed`.
>
> **Server kedua**
>
> Diam lalu timeout berarti firewall membuang paket tanpa jawaban, atau alamat yang dituju salah.
>
> Firewall tidak menolak, melainkan diam, sehingga scanner melaporkan port itu `filtered`.
>
> **Kesimpulan**
>
> Perbedaan antara jawaban reset dan diam itulah yang membuat scanner dapat membedakan `closed` dari `filtered`.

#### NAT sebagai perlindungan

Seorang rekan berpendapat bahwa server internal tidak memerlukan firewall karena semuanya berada di balik router NAT dan alamatnya tersembunyi. Nilailah pendapat itu.

> [!example]- Jawaban
> Pendapat itu keliru, karena translasi bukan penyaringan.
>
> NAT memang menyembunyikan alamat di dalam dari pihak lain dalam koneksi, dan paket yang tidak diminta tidak memiliki entri di connection table.
>
> Namun router tetap bersedia meneruskan paket, sehingga penyerang yang memiliki route ke dalam melalui router tetap dapat menjangkau mesin di dalam.
>
> Lab NAT di materi memperlihatkannya: ketika outside diberi route melalui router, router tidak menerjemahkan apa pun tetapi tetap meneruskan paket.
>
> Akibatnya, server di dalam menjawab paket dari outside.
>
> Perlindungan berasal dari aturan firewall yang hanya meneruskan yang diminta. NAT adalah pencatatan, sedangkan firewall adalah kebijakan.

#### Satu arah saja

Dua mesin, A dan B, dilindungi cloud firewall yang stateful dan default deny. Administrator menambahkan aturan inbound TCP 22 di B agar A dapat membuka SSH ke B, tetapi koneksi tetap timeout. Jelaskan penyebabnya dan perbaikannya.

> [!example]- Jawaban
> Firewall stateful hanya membuat balasan menjadi gratis; setiap koneksi baru ke arah mana pun tetap memerlukan aturan.
>
> Koneksi SSH dari A ke B adalah koneksi outbound baru bagi A, sehingga A memerlukan aturan outbound TCP 22 menuju B.
>
> Perbaikannya adalah dua aturan sekaligus: inbound TCP 22 di B dan outbound TCP 22 di A.
>
> Pedoman diagnosis di materi berlaku di sini: bila aturan seharusnya mengizinkan tetapi koneksi gagal, kemungkinan besar hanya satu arah yang punya aturan.

#### Header alamat klien

Sebuah aplikasi di balik CDN membaca alamat klien dari header `X-Forwarded-For` tanpa pengaturan apa pun.

(a) Mengapa praktik ini berbahaya?

(b) Sebutkan empat aturan untuk memulihkan alamat klien dengan benar.

> [!example]- Jawaban
> **(a)**
>
> Header hanyalah teks, sehingga siapa pun dapat mengetik `X-Forwarded-For` dengan nilai sesukanya.
>
> Proxy menambahkan alamat di kanan daftar, sedangkan salinan klien tetap di kiri; aplikasi yang membaca entri kiri mempercayai nilai buatan klien.
>
> Memakai header tanpa aturan tentang siapa yang dipercaya adalah kerentanan.
>
> **(b)**
>
> Aturan pertama: percayai header hanya jika koneksi berasal dari proxy tepercaya, yaitu rentang CDN yang diterbitkan.
>
> Aturan kedua: baca daftar XFF dari kanan; alamat pertama dari kanan yang bukan milik sendiri adalah klien.
>
> Aturan ketiga: origin hanya menerima koneksi dari proxy, karena penyerang dapat melewati CDN dan mengirim header sesukanya.
>
> Aturan keempat: ketahui default alat, misalnya `mod_remoteip` Apache tanpa daftar proxy tepercaya mempercayai semua host.

#### Limit per alamat

Sebuah layanan login memblokir setiap alamat IP yang gagal login lebih dari lima kali. Berikan dua keadaan ketika aturan ini salah sasaran, lalu usulkan pendekatan yang lebih tepat.

> [!example]- Jawaban
> **Keadaan pertama: banyak orang berbagi satu alamat.**
>
> Karena NAT dan CGNAT, satu alamat dapat mewakili rumah, kantor, kampus, atau orang asing yang tidak terkait.
>
> Akibatnya, blokir pada alamat itu mengenai orang yang tidak bersalah.
>
> **Keadaan kedua: satu penyerang memakai banyak alamat.**
>
> Credential stuffing dari banyak alamat tidak terlihat oleh limit per alamat.
>
> Contohnya adalah residential proxy yang merotasi ribuan alamat rumah (perkiraan penulis sumber).
>
> **Pendekatan yang lebih tepat**
>
> Pakai sinyal milik akun atau sesi, karena credential stuffing dari banyak alamat jelas bagi limit per akun.
>
> Perlakukan konteks jaringan sebagai skor, bukan vonis, dan pakai soft limit seperti challenge atau perlambatan sebelum hard block.

#### Apa yang dilihat load balancer

Sebuah tim ingin merutekan request `/api` ke server berbeda dan sekaligus meneruskan alamat klien ke server. Mereka hanya memiliki load balancer lapisan 4. Jelaskan batasnya menurut model lapisan.

> [!example]- Jawaban
> Load balancer lapisan 4 hanya melihat alamat dan port, sehingga tidak dapat membaca URL dan tidak dapat merutekan berdasarkan path.
>
> Load balancer itu juga tidak dapat menambah header HTTP; untuk meneruskan alamat klien, ia memakai PROXY protocol, yang harus dikonfigurasi di sisi penerima.
>
> Perutean berdasarkan path atau host dan penambahan `X-Forwarded-For` memerlukan load balancer lapisan 7, yang melihat seluruh request HTTP.

### Soal penerapan

#### Menentukan blok subnet

Gunakan metode lima langkah.

(a) Tentukan blok `/27` yang memuat `10.78.0.100`, alamat pertama dan terakhirnya, serta jumlah host yang dapat dipakai pada jaringan biasa.

(b) Tentukan blok `/21` yang memuat `10.20.45.6` beserta alamat pertama dan terakhirnya.

(c) Tentukan prefix terbesar yang cukup untuk 20 host dan untuk 100 host pada jaringan biasa.

> [!example]- Jawaban
> **(a)**
>
> Rumus host bits dan jumlah alamat:
>
> $$
> h = 32 - p, \qquad \text{jumlah alamat} = 2^{h}
> $$
>
> Substitusi untuk `/27`:
>
> $$
> h = 32 - 27 = 5, \qquad 2^{5} = 32
> $$
>
> Prefix berakhir di oktet terakhir, sehingga block size-nya 32. Kelipatan 32 terbesar yang tidak melebihi 100 adalah 96.
>
> Alamat akhir:
>
> $$
> 96 + 32 - 1 = 127
> $$
>
> Hasil: blok `10.78.0.96/27`, dari `10.78.0.96` sampai `10.78.0.127`, dengan $32 - 2 = 30$ host yang dapat dipakai.
>
> **(b)**
>
> Substitusi untuk `/21`:
>
> $$
> h = 32 - 21 = 11, \qquad 2^{11} = 2048
> $$
>
> Prefix berakhir di oktet ketiga. Satu nilai oktet ketiga mencakup 256 alamat oktet keempat, sehingga block size pada oktet ketiga adalah:
>
> $$
> \frac{2048}{256} = 8
> $$
>
> Kelipatan 8 terbesar yang tidak melebihi 45 adalah 40, dan akhir blok pada oktet ketiga adalah $40 + 8 - 1 = 47$.
>
> Hasil: blok `10.20.40.0/21`, dari `10.20.40.0` sampai `10.20.47.255`.
>
> **(c)**
>
> Syarat ukuran blok:
>
> $$
> 2^{32-p} \ge N + 2
> $$
>
> Untuk 20 host: $20 + 2 = 22$, dibulatkan ke pangkat dua berikutnya menjadi 32, sehingga prefix-nya `/27`.
>
> Untuk 100 host: $100 + 2 = 102$, dibulatkan menjadi 128, sehingga prefix-nya `/25`.
>
> Bila subnet berada di cloud, cadangan alamat penyedia perlu dicek lebih dahulu, karena penyedia dapat mencadangkan lebih dari dua alamat.

#### Klasifikasi alamat

Klasifikasikan setiap alamat berikut sebagai privat RFC 1918, shared space CGNAT, rentang dokumentasi, link-local, atau publik biasa: `172.31.255.255`, `172.15.0.1`, `100.127.0.1`, `192.0.2.10`, `169.254.169.254`, `10.5.5.5`.

> [!example]- Jawaban
> `172.31.255.255`: privat RFC 1918, karena `172.16.0.0/12` berjalan sampai `172.31.255.255`.
>
> `172.15.0.1`: publik biasa, karena berada di bawah awal blok `172.16.0.0/12` dan tidak termasuk rentang khusus lain di materi.
>
> `100.127.0.1`: shared space CGNAT, karena `100.64.0.0/10` mencakup `100.64.0.0` sampai `100.127.255.255`.
>
> `192.0.2.10`: rentang dokumentasi, karena termasuk `192.0.2.0/24` (RFC 5737).
>
> `169.254.169.254`: link-local, karena termasuk `169.254.0.0/16`; menurut perkiraan penulis sumber, ini alamat metadata cloud.
>
> `10.5.5.5`: privat RFC 1918, karena termasuk `10.0.0.0/8`.
>
> Batas blok `/12` dan `/10` di atas dihitung ulang dengan modul `ipaddress` Python.

#### Rentang VPC dan rumah

Sebuah VPC memakai `10.78.0.0/23`, dan jaringan rumah yang akan dihubungkan memakai `10.78.1.0/24`.

(a) Apakah kedua rentang overlap?

(b) Bila VPC diubah menjadi `10.78.0.0/24`, apakah masih overlap?

> [!example]- Jawaban
> **(a)**
>
> Rumus jumlah alamat untuk `/23`:
>
> $$
> 2^{32-23} = 2^{9} = 512
> $$
>
> Blok `10.78.0.0/23` mencakup `10.78.0.0` sampai `10.78.1.255`, sehingga seluruh `10.78.1.0/24` berada di dalamnya.
>
> Hasil: overlap. Paket menuju `10.78.1.x` tidak tahu harus dikirim ke VPC atau ke rumah.
>
> **(b)**
>
> Blok `10.78.0.0/24` hanya mencakup `10.78.0.0` sampai `10.78.0.255`, sehingga tidak berbagi alamat dengan `10.78.1.0/24`.
>
> Hasil: tidak overlap.

#### Meninjau rule set

Sebuah cloud firewall memiliki tiga aturan inbound berikut:

1. TCP 5432 (database) dari `10.0.0.0/8`.
2. TCP `3000-3100` dari `0.0.0.0/0`.
3. Semua protokol dan port dari `203.0.113.5`.

Tinjau setiap aturan: siapa yang dapat memakainya, apa masalahnya, dan bagaimana mempersempitnya.

> [!example]- Jawaban
> **Aturan pertama**
>
> Source `10.0.0.0/8` mencakup alamat sebanyak:
>
> $$
> 2^{32-8} = 2^{24} = 16.777.216
> $$
>
> Port database terbuka bagi sekitar 16,7 juta alamat. Source perlu dipersempit, misalnya memakai tag droplet yang memang memerlukan database.
>
> **Aturan kedua**
>
> Jumlah port yang terbuka:
>
> $$
> 3100 - 3000 + 1 = 101
> $$
>
> Source `0.0.0.0/0` berarti semua alamat, sehingga 101 port terbuka bagi seluruh internet. Batasi ke port yang diperlukan dan ke source yang jelas.
>
> **Aturan ketiga**
>
> Aturan yang hanya menyebut source tanpa port atau protokol adalah pemberian kepercayaan, bukan aturan firewall. Tetapkan port dan protokolnya.
>
> **Langkah sesudahnya**
>
> Lakukan re-scan setelah perubahan, dan pertimbangkan host firewall sebagai lapisan kedua.

#### Memulihkan alamat klien

Origin hanya memercayai proxy di `198.51.100.0/24` dan membaca `X-Forwarded-For` dari kanan.

(a) Koneksi datang dari `198.51.100.50` dengan header `X-Forwarded-For: 203.0.113.5, 203.0.113.99, 192.0.2.7`. Siapa klien menurut origin?

(b) Koneksi datang langsung dari `192.0.2.200` dengan header `X-Forwarded-For: 203.0.113.5`. Alamat apa yang dicatat, dan apa artinya?

(c) Alamat apa yang dipilih aplikasi Express dengan `trust proxy true` pada kasus (a)?

> [!example]- Jawaban
> **(a)**
>
> Peer `198.51.100.50` termasuk proxy tepercaya, sehingga header boleh dibaca.
>
> Pembacaan dari kanan menemukan `192.0.2.7` lebih dahulu, dan alamat itu bukan milik sendiri.
>
> Hasil: klien adalah `192.0.2.7`; dua entri di kiri adalah teks yang dapat dikendalikan klien.
>
> **(b)**
>
> Peer `192.0.2.200` bukan proxy tepercaya, sehingga header diabaikan dan alamat yang dicatat adalah peer itu sendiri.
>
> Klien yang dipulihkan sama dengan peer koneksi, padahal situs berada di balik CDN; artinya ada pihak yang terhubung langsung ke origin.
>
> Origin seharusnya hanya menerima koneksi dari proxy, dan koneksi seperti ini layak memicu alert.
>
> **(c)**
>
> Express dengan `trust proxy true` memakai entri paling kiri, yaitu `203.0.113.5`, entri yang dikendalikan klien.

#### Mendiagnosis request HTTPS

Untuk setiap keluaran `curl` berikut, sebutkan langkah yang gagal dan pemeriksaan pertama yang tepat.

(a) `Could not resolve host`.

(b) `certificate has expired (10)`, padahal operator server yakin sertifikat baru berakhir bulan depan.

(c) `unable to get local issuer certificate (20)` saat menguji server lab yang memakai CA privat.

(d) Handshake bersih, lalu status `500`.

> [!example]- Jawaban
> **(a)**
>
> Langkah DNS. Periksa ejaan nama, keterjangkauan resolver, dan hasil `dig` untuk nama itu.
>
> **(b)**
>
> Langkah TLS, pemeriksaan tanggal. Periksa `notAfter` dan jam client, karena masa berlaku dinilai menurut jam client.
>
> Opsi `openssl -attime` dapat membuktikan bahwa jam client yang menentukan kegagalan tanpa mengubah jam sistem.
>
> **(c)**
>
> Langkah TLS, kepercayaan. Client tidak memiliki trust anchor untuk CA privat itu.
>
> Berikan CA hanya untuk satu perintah dengan `--cacert`; jangan menambahkannya ke trust store sistem dan jangan memakai `curl -k`.
>
> **(d)**
>
> Langkah HTTP. Jaringan dan TLS sudah bekerja, dan status 5xx berarti server yang gagal.

#### Membaca waktu curl

Sebuah run `curl -w` mencetak `dns=0.035 tcp=0.058 tls=0.103 first_byte=0.143` detik. Angka itu kumulatif. Hitung biaya setiap langkah dan tentukan langkah yang paling lama.

> [!example]- Jawaban
> Rumus: biaya sebuah langkah adalah selisih angka kumulatifnya dengan angka langkah sebelumnya.
>
> Substitusi:
>
> $$
> \begin{aligned}
> \text{DNS} &= 0{,}035 \\
> \text{TCP} &= 0{,}058 - 0{,}035 = 0{,}023 \\
> \text{TLS} &= 0{,}103 - 0{,}058 = 0{,}045 \\
> \text{respons pertama} &= 0{,}143 - 0{,}103 = 0{,}040
> \end{aligned}
> $$
>
> Hasil: TLS handshake adalah langkah paling lama, yaitu 0,045 detik.

#### TTL sebelum pindah server

Record `A` sebuah situs memiliki TTL 86400. Pemilik akan memindahkan situs ke alamat baru besok pagi. Berapa lama paling lama resolver lain dapat tetap memakai alamat lama, dan apa yang sebaiknya dilakukan sebelum pindah?

> [!example]- Jawaban
> Rumus konversi detik ke jam:
>
> $$
> \frac{86400}{3600} = 24
> $$
>
> Hasil: cache boleh menyimpan record lama sampai 24 jam.
>
> Record yang berubah perlu waktu hingga TTL-nya habis untuk sampai ke semua pihak, sehingga TTL diturunkan lebih dahulu sebelum pindah.

## Latihan Prinsip Keamanan: Triad CIA, Kosakata Ancaman, dan Aturan Pengujian

### Soal konsep

#### Kegagalan yang tidak terlihat

Jelaskan mengapa kegagalan confidentiality disebut paling mudah terlewat dibandingkan kegagalan integrity dan availability.

> [!example]- Jawaban
> Kegagalan confidentiality berupa pengungkapan informasi tanpa izin.
>
> Pada kegagalan ini tidak ada yang dihapus atau diubah, sehingga pemilik masih memiliki semua datanya.
>
> Akibatnya, pemilik mungkin tidak pernah tahu bahwa orang lain memegang salinannya.
>
> Sebaliknya, kegagalan integrity mengubah atau merusak informasi, dan kegagalan availability mengganggu akses.
>
> Kedua kegagalan itu meninggalkan bekas pada data atau layanan.

#### Kesalahan oleh orang yang berwenang

Seorang administrator yang berwenang salah mengetik firewall rule saat deploy. Tidak ada penyerang yang terlibat.

**(a)** Properti CIA mana yang pertama terkena?

**(b)** Mengapa kejadian ini tetap termasuk kegagalan keamanan?

**(c)** Properti apa yang dapat terkena sesudahnya?

> [!example]- Jawaban
> **(a)**
>
> Integrity terkena pertama, karena sistem tidak lagi sesuai dengan yang dimaksudkan.
>
> **(b)**
>
> Integrity menyangkut perubahan yang improper, bukan hanya perubahan oleh penyerang.
>
> Perubahan oleh orang berwenang itu sah, tetapi tetap improper, sehingga termasuk kegagalan integrity.
>
> **(c)**
>
> Availability dapat terkena bila situs menjadi mati.
>
> Confidentiality dapat terkena bila rule yang keliru membuka pintu.

#### Empat sinyal tentang satu vulnerability

Untuk satu vulnerability tersedia empat sinyal: ID CVE, skor CVSS, prediksi EPSS, dan entri KEV. Jelaskan apa yang dinyatakan setiap sinyal dan satu hal yang tidak dinyatakannya.

> [!example]- Jawaban
> | Sinyal | Menyatakan | Tidak menyatakan |
> |---|---|---|
> | CVE | Satu flaw dengan satu ID dan deskripsi singkat | Skor, patch, atau bahwa ada yang mengeksploitasinya |
> | CVSS | Severity sebagai angka 0 sampai 10 dan vektor | Risiko atau exposure Anda |
> | EPSS | Prediksi peluang dieksploitasi dalam 30 hari ke depan | Eksploitasi yang sudah terjadi |
> | KEV | Catatan vulnerability dengan bukti eksploitasi andal | Jaminan aman bagi CVE yang tidak tercantum |
>
> Keempat sinyal menjawab pertanyaan yang berbeda, sehingga tidak ada yang menggantikan yang lain.

#### Sertifikat dan keamanan

Sebuah vendor menunjukkan laporan SOC 2. Vendor lain tidak memiliki laporan apa pun. Apa yang dapat dan tidak dapat Anda simpulkan dari kedua fakta itu?

> [!example]- Jawaban
> Laporan SOC 2 adalah bukti tentang lingkup, kontrol, dan periode tertentu yang diperiksa firma CPA berlisensi.
>
> Laporan itu tidak membuat vendor aman, karena flaw di luar lingkup atau perubahan setelah audit tetap dapat merugikan.
>
> Karena kualitas laporan bervariasi, lingkup dan pengecualian laporan perlu dibaca.
>
> Ketiadaan laporan pada vendor kedua tidak membuatnya tidak aman.
>
> Ketiadaan itu hanya berarti vendor kedua tidak dapat dinilai dari laporan.

#### Peran purple team

Seorang rekan menyebut purple team sebagai tim ketiga yang berdiri di samping red team dan blue team. Koreksi pernyataan itu.

> [!example]- Jawaban
> Purple team bukan kelompok ketiga.
>
> Purple team adalah cara kerja: red team dan blue team duduk bersama dan menutup celah dalam latihan yang sama.
>
> Deskripsi ini adalah penggunaan umum, karena NIST tidak memiliki definisi purple team.

### Soal penerapan

#### Properti pertama yang terkena

Untuk setiap kejadian berikut, tentukan properti yang pertama terkena dan satu kontrol yang menjawabnya.

**(a)** Ransomware mengenkripsi seluruh file server.

**(b)** API key dengan hak tulis tertempel di repositori publik.

**(c)** Region cloud tempat layanan berjalan padam, dan backup disimpan di region yang sama.

> [!example]- Jawaban
> **(a)**
>
> Availability terkena pertama, karena file terenkripsi dan tidak dapat dipakai.
>
> Backup yang pernah di-restore menjawab bagian availability, tetapi tidak menolong bila data juga dicuri.
>
> **(b)**
>
> Confidentiality terkena pertama, karena orang yang tidak berhak kini memegang key.
>
> Karena token punya hak tulis, integrity dan availability ikut terancam sejauh jangkauan permission token.
>
> Responsnya adalah revoke key, dan least privilege membatasi kerusakan sejenis di kemudian hari.
>
> **(c)**
>
> Availability terkena pertama, karena layanan tidak dapat dijangkau.
>
> Kontrolnya adalah redundansi lintas region; backup di region yang sama tidak menolong.

#### Dua vektor CVSS

Untuk CVE-2018-13379, NVD memberi vektor `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` dengan skor 9.8. Fortinet memberi vektor `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:H` dengan skor 9.1.

**(a)** Metrik mana yang berbeda di antara kedua vektor?

**(b)** Apa arti perbedaan itu bagi cara membaca skor CVSS?

**(c)** Seorang admin tidak menjalankan FortiOS sama sekali. Apakah skor 9.8 penting baginya?

> [!example]- Jawaban
> **(a)**
>
> Satu-satunya metrik yang berbeda adalah Integrity: `I:H` (High) pada NVD dan `I:N` (None) pada Fortinet.
>
> Semua metrik lain sama, dan kedua skor tetap Critical.
>
> **(b)**
>
> Angka CVSS adalah keluaran penilaian, dan vektornya memperlihatkan penilaian itu.
>
> Karena itu, dua penilai dapat memberi skor berbeda untuk flaw yang sama, dan vektor menunjukkan di mana mereka berbeda.
>
> **(c)**
>
> Tidak. Skor bukan exposure: skor 9.8 pada produk yang tidak dijalankan tidak berarti apa-apa bagi admin itu.

#### Membandingkan dua risiko

Ringkasan katalog mendefinisikan risk sebagai likelihood dikalikan impact. Soal ini memakai skala 1 sampai 5 yang ditetapkan khusus untuk latihan, bukan skala dari sumber.

Skenario A memiliki likelihood 4 dan impact 2. Skenario B memiliki likelihood 2 dan impact 5.

**(a)** Hitung risk untuk kedua skenario.

**(b)** Skenario mana yang risikonya lebih tinggi?

**(c)** Catatan apa yang perlu disertakan tentang rumus risiko di katalog?

> [!example]- Jawaban
> **(a)**
>
> Rumus:
>
> $$
> \text{risk} = \text{likelihood} \times \text{impact}
> $$
>
> Substitusi untuk skenario A:
>
> $$
> \text{risk}_A = 4 \times 2 = 8
> $$
>
> Substitusi untuk skenario B:
>
> $$
> \text{risk}_B = 2 \times 5 = 10
> $$
>
> **(b)**
>
> Hasil: skenario B lebih tinggi, karena $10 > 8$, walaupun likelihood-nya lebih kecil.
>
> **(c)**
>
> Daftar subtopik katalog juga menulis risiko sebagai threat dikalikan vulnerability dikalikan impact.
>
> Katalog tidak menjelaskan hubungan kedua rumusan, sehingga perhitungan ini hanya berlaku untuk rumusan pertama.

#### Mode file dan root

File `secret.txt` milik Anda memiliki mode `644`.

**(a)** Siapa yang dapat membaca file itu?

**(b)** Mode apa yang membuat hanya pemilik dapat membaca dan menulis?

**(c)** Setelah mode diubah, apakah file itu terlindung dari root dan dari salinan file yang sudah ada di USB?

> [!example]- Jawaban
> **(a)**
>
> Mode `644` membuat pemilik dapat menulis dan semua orang dapat membaca.
>
> **(b)**
>
> Mode `600` membuat hanya pemilik yang dapat membaca dan menulis.
>
> **(c)**
>
> Tidak. Root mengabaikan mode file.
>
> Salinan di USB juga tidak membawa aturan akses tersebut.
>
> Aturan akses hanya melindungi terhadap orang yang dikenai aturan itu.

#### Inventaris dan CVE-2018-13379

CVE-2018-13379 mengenai FortiOS 6.0.0 sampai 6.0.4 dan hanya berlaku bila SSL VPN aktif. Tentukan status setiap perangkat berikut.

**(a)** Perangkat FortiOS 6.0.4, internet-facing, dengan SSL VPN aktif.

**(b)** Perangkat FortiOS 6.0.5.

**(c)** Perangkat yang vendor dan versinya tidak tercatat dalam inventaris.

> [!example]- Jawaban
> **(a)**
>
> Versi 6.0.4 berada dalam rentang 6.0.0 sampai 6.0.4, dan SSL VPN aktif, sehingga perangkat terdampak.
>
> Perbaikannya adalah upgrade ke 6.0.5 ke atas atau mematikan layanan SSL VPN.
>
> **(b)**
>
> Versi 6.0.5 berada di luar rentang terdampak dan merupakan versi perbaikan, sehingga perangkat tidak terdampak CVE ini.
>
> **(c)**
>
> Jawaban jujurnya adalah cannot tell, dan itu jawaban yang nyata dan umum.
>
> Langkah berikutnya adalah mencatat vendor dan versinya lebih dulu.

#### Membaca host tautan

Tentukan host sebenarnya dari setiap tautan rekaan berikut, lalu putuskan apakah tautan itu menuju `example.com`.

**(a)** `https://portal.example.com/masuk`

**(b)** `https://portal.example.com.verifikasi-akun.example.net/masuk`

**(c)** `https://example.com@verifikasi-akun.example.net/masuk`

> [!example]- Jawaban
> **(a)**
>
> Host-nya `portal.example.com`, dan ujung kanannya `example.com`, sehingga tautan menuju `example.com`.
>
> **(b)**
>
> Host-nya `portal.example.com.verifikasi-akun.example.net`.
>
> Ujung kanan host adalah `example.net`, sehingga tautan tidak menuju `example.com`.
>
> Membaca dari kiri ke kanan menyesatkan karena awal host memuat nama yang ditiru.
>
> **(c)**
>
> Teks `example.com` sebelum tanda `@` hanyalah kolom username.
>
> Host sebenarnya adalah `verifikasi-akun.example.net`, sehingga tautan tidak menuju `example.com`.

#### Jeda patch

Advisory Fortinet untuk CVE-2018-13379 terbit pada 2019-05-24. CISA memasukkan CVE itu ke katalog KEV pada 2021-11-03.

**(a)** Hitung jarak kedua tanggal dalam hari.

**(b)** Mengapa jeda antara patch terbit dan patch terpasang penting bagi defender?

> [!example]- Jawaban
> **(a)**
>
> Hasil hitungan: dari 2019-05-24 sampai 2021-11-03 terdapat 894 hari, atau lebih dari dua tahun.
>
> **(b)**
>
> Jeda antara patch terbit dan patch terpasang adalah tempat sebagian besar kerusakan nyata terjadi.
>
> Selama jeda itu, perangkat internet-facing yang belum di-patch menjadi sasaran murah, karena flaw yang dikenal punya write-up publik.

#### Teman yang men-scan jaringan rumah

Seorang teman menulis: "Saya memasang VM Kali dalam mode bridged supaya dapat internet, lalu men-scan jaringan rumah. Tidak masalah, ini jaringan saya." Sebutkan empat masalah dari tindakan itu.

> [!example]- Jawaban
> - Mode bridged menempatkan VM langsung di LAN nyata, sehingga lab dan perangkat sehari-hari berada di satu jaringan.
> - Jaringan rumah dapat berisi perangkat milik orang lain, seperti keluarga, tamu, atau router pemilik rumah, sehingga "jaringan saya" bukan otorisasi.
> - Tidak ada yang ditulis: tidak ada scope dan tidak ada stop condition.
> - Tidak ada snapshot sebelum uji, sehingga tidak ada keadaan bersih untuk kembali.
> - Ketentuan penyedia internet dapat melarang scan semacam itu.
>
> Empat dari lima masalah di atas sudah cukup sebagai jawaban.

#### Backup terenkripsi dengan kunci di sampingnya

Sebuah tim mengenkripsi semua backup dan menyimpan kunci enkripsi di server yang sama dengan backup tersebut. Jelaskan trade-off yang terjadi dan kesalahan pada pilihan itu.

> [!example]- Jawaban
> Enkripsi backup menaikkan confidentiality, karena pencuri tidak dapat membaca backup tanpa kunci.
>
> Enkripsi juga menurunkan availability, karena bila kunci hilang pemiliknya juga tidak dapat membaca backup.
>
> Menyimpan kunci di tempat yang sama dengan data adalah kesalahan umum: confidentiality dibeli dengan mengorbankan availability.
>
> Pertanyaan yang perlu diajukan adalah di mana kunci berada dan siapa yang dapat menjangkaunya dalam keadaan darurat.

## Latihan Pemrograman dan Scripting

### Soal konsep

Seorang rekan menyebut terminal, shell, dan command sebagai hal yang sama. (a) Jelaskan perbedaan ketiganya. (b) Jelaskan mengapa perintah `wc -l $f` gagal ketika `f` berisi `my notes.txt`, padahal `wc -l "$f"` berhasil.

> [!example]- Jawaban
> **(a)**
>
> Terminal adalah jendela yang menampilkan teks dan meneruskan ketikan pengguna.
>
> Shell adalah program di dalam jendela itu yang membaca perintah lalu menjalankannya, misalnya Bash, zsh, atau PowerShell.
>
> Command adalah satu instruksi: nama program, argumen yang menyatakan objek kerjanya, dan kadang option yang mengubah caranya.
>
> **(b)**
>
> Shell memecah baris perintah pada spasi dan mengekspansi `$f` sebelum `wc` melihatnya.
>
> Tanpa kutip, nilai `my notes.txt` dipecah menjadi dua nama, `my` dan `notes.txt`, sehingga `wc` mencari dua berkas yang tidak ada.
>
> Kutip ganda menjaga spasi tetap menyatu dan tetap mengekspansi variabel, sehingga `wc` menerima satu nama utuh dan mencetak `3 my notes.txt`.

Sebuah API menjawab `401` untuk satu request dan `403` untuk request lain. (a) Apa arti masing-masing kode? (b) Kaitkan keduanya dengan authentication dan authorization.

> [!example]- Jawaban
> **(a)**
>
> Kode `401` berarti server tidak tahu siapa pengirimnya, misalnya karena tidak ada kredensial, meskipun namanya "Unauthorized".
>
> Kode `403` berarti server tahu siapa pengirimnya tetapi menolak, karena kredensialnya sah tetapi tidak diizinkan; biasanya penyebabnya scope.
>
> **(b)**
>
> Authentication menjawab "siapa Anda", sehingga `401` adalah kegagalan authentication.
>
> Authorization memeriksa apakah tindakan diizinkan setelah identitas diketahui, sehingga `403` adalah kegagalan authorization.

Sebuah JWT bertanda tangan dibagikan di tiket bantuan dengan alasan "isinya aman karena ditandatangani". Jelaskan mengapa alasan itu keliru dan apa yang sebenarnya dijamin oleh signature.

> [!example]- Jawaban
> JWT bertanda tangan terdiri atas `header.payload.signature`, dan payload-nya hanya di-encode dengan Base64.
>
> Base64 adalah encoding, bukan encryption, sehingga siapa pun dapat membaliknya tanpa kunci dan membaca claim seperti `sub`, `exp`, dan `scope`.
>
> Signature mencegah perubahan, bukan pembacaan.
>
> Selain itu, JWT asli adalah credential, sehingga tidak boleh ditempel ke tiket, chat, situs decoder, atau screenshot.

Seorang pemula menulis script Bash dengan `set -euo pipefail` dan merasa semua kesalahan pasti tertangkap. Sebutkan dua hal yang tetap lolos dari strict mode.

> [!example]- Jawaban
> Pertama, strict mode tidak menangkap variabel yang disetel ke string kosong, karena `-u` hanya menangkap variabel yang tidak diset.
>
> Variabel penting karena itu dijaga dengan bentuk `"${NAME:?message}"`.
>
> Kedua, `set -e` memiliki celah: perintah di dalam uji `if` serta sisi kiri `&&` dan `||` tidak menghentikan script.

### Soal penerapan

Tanpa menjalankannya, tentukan output setiap baris berikut di Bash.

```bash
false; echo "a=$?"; echo "b=$?"
false | cat; echo "c=$?"
set -o pipefail; false | cat; echo "d=$?"
```

> [!example]- Jawaban
> Baris pertama mencetak `a=1` karena `false` gagal.
>
> Baris yang sama lalu mencetak `b=0`, karena `echo` sebelumnya berhasil dan menimpa `$?`.
>
> Baris kedua mencetak `c=0`, karena tanpa `pipefail` pipeline melaporkan kode perintah terakhir, yaitu `cat`.
>
> Baris ketiga mencetak `d=1`, karena dengan `set -o pipefail` pipeline gagal bila salah satu bagiannya gagal.

Sebuah langkah CI ditulis sebagai `./gate.sh | grep ok && git push`. (a) Jelaskan mengapa langkah ini berbahaya. (b) Usulkan cara yang dianjurkan untuk membaca hasil gate.

> [!example]- Jawaban
> **(a)**
>
> Pipe menyembunyikan kegagalan sisi kiri, sehingga yang menentukan `&&` adalah exit code `grep`, bukan exit code gate.
>
> Gate yang gagal tetapi masih mencetak kata `ok` akan membuat `git push` tetap berjalan.
>
> **(b)**
>
> Jalankan seluruh gate, simpan output ke berkas, lalu cetak kodenya: `./gate.sh > gate.log 2>&1; echo "gate exit=$?"`.
>
> Keputusan diambil dari angka itu, karena mesin membaca angka, bukan kata-kata.

Sebuah script pembersih berisi `rm -rf "$DIR"/*`, dan nilai `DIR` diambil dari konfigurasi yang mungkin kosong. (a) Apa yang terjadi bila `DIR` berisi string kosong? (b) Bagaimana script itu sebaiknya dijaga?

> [!example]- Jawaban
> **(a)**
>
> Perintah itu menjadi `rm -rf /*`.
>
> Strict mode tidak menolong, karena hanya menangkap variabel yang tidak diset, sedangkan nilai kosong lolos.
>
> **(b)**
>
> Pakai `rm -rf -- "${DIR:?DIR must be set and non-empty}"/*` sebagai penjaga.
>
> Bentuk `:?` menghentikan script untuk variabel yang tidak diset maupun kosong, dan `--` mengakhiri penguraian option.
>
> Path akhirnya tetap dibaca dengan `echo` atau `ls` sebelum perintah destruktif dijalankan.

Tentukan output potongan Python berikut.

```python
for n in [4, 7]:
    for x in range(2, n):
        if n % x == 0:
            print(n, 'bukan prima')
            break
    else:
        print(n, 'prima')
```

> [!example]- Jawaban
> Untuk `n = 4`, loop dalam mencoba `x = 2`, menemukan `4 % 2 == 0`, mencetak `4 bukan prima`, lalu menjalankan `break`.
>
> Karena loop dalam berakhir dengan `break`, klausa `else` dilewati.
>
> Untuk `n = 7`, nilai `x` dari `2` sampai `6` tidak ada yang membagi habis `7`, sehingga loop dalam selesai tanpa `break`.
>
> Klausa `else` milik loop `for` lalu berjalan dan mencetak `7 prima`.
>
> Output lengkapnya adalah `4 bukan prima`, lalu `7 prima`.

Tentukan nilai `cek(403)`, `cek(400)`, dan `cek(500)` untuk fungsi berikut.

```python
def cek(status):
    match status:
        case 400:
            return "Bad request"
        case 401 | 403 | 404:
            return "Not allowed"
        case _:
            return "Something's wrong with the internet"
```

> [!example]- Jawaban
> Pernyataan `match` mencoba pola secara berurutan dan hanya menjalankan pola pertama yang cocok.
>
> Nilai `403` tidak cocok dengan `400`, tetapi cocok dengan pola gabungan `401 | 403 | 404`, sehingga hasilnya `"Not allowed"`.
>
> Nilai `400` cocok dengan pola pertama, sehingga hasilnya `"Bad request"`.
>
> Nilai `500` tidak cocok dengan pola literal mana pun, sehingga jatuh ke wildcard `_`.
>
> Hasilnya adalah `"Something's wrong with the internet"`.

Fungsi `tambah(item, daftar=[])` menjalankan `daftar.append(item)` lalu mengembalikan `daftar`. (a) Tentukan output `print(tambah("a"))` lalu `print(tambah("b"))`. (b) Perbaiki fungsi itu agar setiap pemanggilan tanpa argumen kedua mulai dari list kosong.

> [!example]- Jawaban
> **(a)**
>
> Pemanggilan pertama mencetak `['a']`.
>
> Pemanggilan kedua mencetak `['a', 'b']`, karena nilai default dievaluasi hanya sekali saat definisi, sehingga list yang sama dipakai bersama.
>
> **(b)**
>
> Pakai `daftar=None` sebagai default, lalu di dalam fungsi tulis `if daftar is None: daftar = []` sebelum `append`.
>
> Dengan perbaikan itu, kedua pemanggilan mencetak `['a']` dan `['b']`.

Sebuah endpoint menjawab `201 Created` untuk `POST /posts`, tetapi `GET /posts/101` untuk objek yang baru dibuat menjawab `404`. Apa yang dapat disimpulkan, dan kebiasaan apa yang ditunjukkan kasus ini?

> [!example]- Jawaban
> Kode `201` hanya berarti server mengaku telah membuat sesuatu.
>
> Jawaban `404` pada pembacaan kembali menunjukkan bahwa objek itu tidak benar-benar tersimpan.
>
> Sumber mencontohkan hal ini dengan JSONPlaceholder, layanan latihan yang hanya berpura-pura menyimpan tulisan.
>
> Kebiasaannya adalah selalu membaca kembali hasil sebuah write, karena kode berhasil tidak sama dengan keadaan akhir yang benar.

Seorang developer tidak sengaja melakukan commit token cloud ke repositori publik, lalu langsung menghapus berkas itu pada commit berikutnya. Susun langkah penanganan yang benar dan jelaskan mengapa penghapusan berkas tidak cukup.

> [!example]- Jawaban
> Penghapusan berkas tidak cukup karena secret tetap ada di commit lama, dan nilai lama dianggap sudah disalin.
>
> Langkah pertama adalah revoke token di penerbitnya, tanpa menunggu tahu apakah token itu sudah dipakai.
>
> Langkah kedua adalah rotate: terbitkan pengganti dengan scope tersempit dan expiry pendek, lalu taruh di secrets manager.
>
> Langkah ketiga adalah memeriksa audit log penerbit selama jendela paparan untuk tindakan yang tidak dilakukan pemiliknya.
>
> Langkah keempat adalah membersihkan nilai dari berkas, riwayat, dan chat; langkah ini hanya kerapian, bukan keamanan.
>
> Langkah kelima adalah belajar: catat bagaimana token sampai di repositori dan pemeriksaan apa yang akan menangkapnya.

Bandingkan `curl -H "Authorization: Bearer $TOKEN" <url>` dengan `curl -H @- <url> <<<"Authorization: Bearer $TOKEN"` setelah token dibaca dengan `read -rs TOKEN`. Mana yang lebih aman, dan mengapa?

> [!example]- Jawaban
> Bentuk kedua lebih aman.
>
> Argumen perintah terlihat oleh pengguna dan program lain, misalnya di daftar proses, sehingga bentuk pertama memperlihatkan token selama perintah berjalan.
>
> Bentuk kedua mengirim header lewat stdin dengan here-string, sehingga token tidak muncul di argumen perintah.
>
> Pembacaan dengan `read -rs` juga mencegah token masuk ke riwayat shell, berbeda dengan mengetik `export TOKEN=...`.

## Latihan Git dan Format Data

## Latihan Keterampilan profesional dan karier

### Soal konsep

#### Catatan bernomor

Seorang rekan bertanya mengapa timnya menolak mengerjakan permintaan yang hanya disampaikan secara lisan. Jelaskan aturan yang berlaku dan alasannya.

> [!example]- Jawaban
> Tim itu menjalankan aturan "no ticket, no work".
>
> Ticket adalah catatan bernomor untuk satu permintaan, gangguan, atau tugas, dan catatan itu menyimpan siapa melakukan apa dan kapan.
>
> Pekerjaan tanpa catatan tidak dapat diprioritaskan, diserahterimakan, atau diaudit, sehingga permintaan lisan perlu dijadikan ticket lebih dahulu.

#### Dampak dan urgensi

Jelaskan perbedaan severity dan priority, lalu berikan satu kasus ketika keduanya berbeda. Siapa yang sebaiknya menetapkan priority?

> [!example]- Jawaban
> Severity adalah ukuran dampak, yaitu seberapa besar kerugian yang ditimbulkan masalah.
>
> Priority adalah ukuran urgensi, yaitu seberapa cepat dan dalam urutan apa masalah diperbaiki.
>
> Salah ketik di judul halaman depan publik berdampak rendah, tetapi prioritasnya bisa tinggi karena bisnis ingin citranya segera diperbaiki.
>
> Pelapor menulis dampak dengan kata sederhana, sedangkan priority ditetapkan triager karena hanya triager yang melihat seluruh antrean.

#### Tanpa menyalahkan

Mengapa post-mortem ditulis secara blameless, dan bagaimana kalimat "engineer seharusnya memeriksa log" diperbaiki?

> [!example]- Jawaban
> Post-mortem blameless mencari penyebab dalam sistem, proses, dan alat tanpa menunjuk seseorang.
>
> Alasannya praktis: bila orang takut disalahkan, mereka menyembunyikan kejadian, sehingga pelajaran dari insiden hilang.
>
> Kalimat "should have" diubah menjadi "the system allowed", misalnya: sistem membiarkan log kegagalan tidak ditugaskan kepada siapa pun dan tidak memasang alert.

#### Dua approver

Mengapa sebuah access request memerlukan persetujuan manajer dan pemilik data, bukan salah satunya saja?

> [!example]- Jawaban
> Manajer menjawab apakah orang ini membutuhkan akses itu untuk pekerjaannya.
>
> Pemilik data atau sistem menjawab apakah orang ini boleh melihat atau mengubah data tersebut.
>
> Kedua pertanyaan tidak dapat dijawab oleh pihak yang sama, sehingga keduanya diperlukan.

#### Batas pemeriksaan formulir

Skrip reviewer checklist sudah menolak record emergency tanpa field Incident. Mengapa skrip itu belum cukup untuk mencegah penyalahgunaan jalur emergency?

> [!example]- Jawaban
> Pemeriksaan formulir hanya membuktikan bahwa field ada, bukan bahwa isinya benar; nilai seperti `Incident: later` tetap lolos.
>
> Karena itu, pertahanan melibatkan orang dan angka: approver bernama, review dalam beberapa hari kerja, dan hitungan emergency per bulan.
>
> Pertahanan lain adalah nomor incident yang diperiksa orang selain pengaju, separation of duties, dan jalur normal yang cukup cepat.

### Soal penerapan

#### Ticket singkat

Seorang pengguna mengirim ticket berikut: "Server slow. Fix today. Password is in the next message." Sebutkan bagian yang kurang, lalu jelaskan tindakan yang tepat terhadap password dan tenggat "Fix today".

> [!example]- Jawaban
> **(a)**
>
> Ticket itu belum menjawab enam pertanyaan ticket yang baik. Bagian yang kurang:
>
> - judul dengan kata kerja, objek, dan lokasi;
> - perilaku yang diharapkan;
> - pesan error persis seperti aslinya;
> - siapa dan berapa orang terdampak;
> - langkah untuk melihat masalah;
> - apa yang sudah dicoba dan apa yang berubah.
>
> **(b)**
>
> Password tidak boleh dikirim lewat ticket atau chat, karena ticket dibaca banyak orang, disimpan bertahun-tahun, dan sering dapat dicari.
>
> Ticket cukup menyebut secret mana dan di mana disimpan, sedangkan nilainya dikirim lewat alat secret yang disetujui.
>
> Bila password sudah terlanjur dikirim, password itu dianggap bocor: beri tahu pemiliknya dan minta password itu diganti.
>
> **(c)**
>
> "Fix today" adalah usulan priority. Pelapor sebaiknya menulis dampaknya dengan kata sederhana dan menyerahkan priority kepada triager.

#### Empat perubahan

Tentukan jenis setiap perubahan berikut (standard, normal, atau emergency) dan beri alasannya.

(a) Menambah aturan firewall agar dua mesin dapat saling membuka SSH (TCP 22).

(b) Memperbaiki kata dalam dokumentasi; perubahan bernilai +5/-5 baris pada 5 berkas.

(c) Pukul 02.10 sertifikat kedaluwarsa memutus sign-in semua pelanggan.

(d) Mengubah satu baris konfigurasi kecil yang tidak tercantum dalam daftar jenis pra-setuju.

> [!example]- Jawaban
> **(a)**
>
> Normal, karena firewall adalah batas keamanan sehingga perubahan ini bukan jenis pra-setuju.
>
> **(b)**
>
> Perubahan menyentuh 5 + 5 = 10 baris dokumentasi tanpa mengubah infrastruktur.
>
> Jenisnya standard bila perbaikan dokumentasi sudah menjadi jenis pra-setuju; bila tidak, jenisnya normal dengan risiko rendah.
>
> **(c)**
>
> Emergency, karena sign-in sedang rusak dan menunggu rapat perubahan berikutnya berarti gangguan berjam-jam.
>
> Perubahan tetap dicatat, disetujui oleh orang on-call, dan ditinjau sesudahnya.
>
> **(d)**
>
> Normal. Perubahan hanya standard bila ada di daftar jenis pra-setuju dengan prosedur tertulis, sekecil apa pun perubahannya.

#### Empat record perubahan

Folder `records/` berisi empat record yang diperiksa dengan skrip reviewer checklist. Record 1 lengkap dengan `Type: normal`. Record 2 sama dengan record 1 tetapi baris Rollback dihapus. Record 3 sama dengan record 1 tetapi bertipe emergency. Record 4 sama dengan record 3 ditambah `Incident: later` dan `Review within: n/a`. Tentukan keluaran skrip untuk setiap record, jumlah emergency yang dihitung `grep -il '^Type: *emergency' records/*.txt | wc -l`, dan pangsa emergency dari seluruh record.

> [!example]- Jawaban
> **(a)**
>
> Record 1 lengkap, sehingga skrip mencetak `OK` dengan exit status 0.
>
> **(b)**
>
> Record 2 tidak memiliki Rollback, sehingga skrip mencetak `MISSING: Rollback` dengan exit status 1.
>
> **(c)**
>
> Record 3 bertipe emergency tanpa dua field tambahan, sehingga skrip mencetak `MISSING: Incident` dan `MISSING: Review within` dengan exit status 1.
>
> **(d)**
>
> Record 4 lolos dengan `OK` dan exit status 0, walaupun isinya tidak benar. Pemeriksaan formulir hanya membuktikan field ada.
>
> **(e)**
>
> Record bertipe emergency adalah record 3 dan record 4, sehingga perintah `grep` menghitung 2.
>
> Pangsa emergency:
>
> $$
> \frac{2}{4} = 0{,}5 = 50\%
> $$
>
> Jumlah emergency yang terus naik adalah tanda peringatan, karena emergency yang sebenarnya jarang terjadi.

#### Permintaan akses

Seorang pegawai menulis access request "please give me admin on everything" untuk membaca timestamp sebuah job di schema `sales`. Tulis ulang isi pokok permintaan itu, dan tentukan tanggal mulai bila aksesnya berlaku dua minggu dan berakhir 2026-11-05.

> [!example]- Jawaban
> **(a)**
>
> Permintaan "admin on everything" mudah ditolak dan memang seharusnya ditolak. Permintaan yang baik menyebut:
>
> - cakupan tersempit: akses read-only ke schema `sales`, bukan akses tulis;
> - alasan yang dikaitkan dengan ticket yang sedang ditangani;
> - tanggal akhir, lalu akses dicabut;
> - dua approver: manajer dan pemilik data.
>
> **(b)**
>
> Rumus:
>
> $$
> \text{tanggal mulai} = \text{tanggal akhir} - 14\ \text{hari}
> $$
>
> Substitusi:
>
> $$
> \text{2026-11-05} - 14\ \text{hari} = \text{2026-10-22}
> $$
>
> Hasil: akses berlaku dari 2026-10-22 sampai 2026-11-05.

#### Insiden backup

Dalam post-mortem fiktif, sebuah perubahan firewall dijalankan pada hari 1 pukul 22.00, pengguna meminta restore pada hari 7 pukul 10.15, dan engineer membuat ticket pada hari 7 pukul 10.25. Action item memiliki tenggat hari 13, 20, dan 27. Hitung waktu dari permintaan restore sampai ticket, waktu dari perubahan sampai ticket, dan selisih setiap tenggat dari hari 7.

> [!example]- Jawaban
> **(a)**
>
> Rumus: ubah kedua waktu ke menit sejak pukul 00.00, lalu kurangkan.
>
> $$
> (10 \times 60 + 25) - (10 \times 60 + 15) = 625 - 615 = 10\ \text{menit}
> $$
>
> Pemeriksaan umur backup sebelum restore mengubah masalah tersembunyi menjadi ticket dalam sepuluh menit.
>
> **(b)**
>
> Rumus: selisih hari dikali 24 jam, ditambah selisih jam dalam satu hari.
>
> $$
> \begin{aligned}
> t &= (7 - 1) \times 24 + (10{,}42 - 22) \\
>   &= 144 - 11{,}58 \\
>   &\approx 132{,}42\ \text{jam}
> \end{aligned}
> $$
>
> Nilai $10{,}42$ adalah pukul 10.25 dalam jam desimal, yaitu $10 + 25/60$.
>
> **(c)**
>
> Tenggat dihitung dari hari 7, hari insiden ditemukan:
>
> $$
> 13 - 7 = 6, \quad 20 - 7 = 13, \quad 27 - 7 = 20\ \text{hari}
> $$

#### Page tengah malam

Sebuah page datang pukul 02.00 dan Anda sedang on-call. Urutkan langkah yang Anda ambil sampai pembaruan pertama kepada tim.

> [!example]- Jawaban
> Urutan umumnya, yang berupa bentuk dan bukan aturan:
>
> 1. Acknowledge page agar sistem dan tim tahu ada orang yang menanganinya; ini bukan janji memperbaiki sendirian.
> 2. Baca alert dan buka runbook untuk alert itu, bila ada.
> 3. Nilai dampak dengan kata sederhana, yaitu siapa tidak dapat melakukan apa; penilaian ini menetapkan severity.
> 4. Hentikan kerugian dengan rollback atau failover sebelum mencari penyebab.
> 5. Eskalasi lebih awal bila runbook tidak mencakup kasusnya; menit kesepuluh wajar, jam ketiga terlambat.
> 6. Beri tahu orang apa yang diketahui dan kapan pembaruan berikutnya.
>
> Sepanjang proses, catat setiap tindakan beserta waktunya karena catatan itu menjadi timeline post-mortem.

#### Rencana belajar

Seorang pelajar belum memiliki akun cloud maupun perangkat keras tambahan. Anak tangga keterampilan mana yang dapat ia kerjakan sekarang, dan bagaimana ia menyusun tangga pribadinya?

> [!example]- Jawaban
> **(a)**
>
> Anak tangga 1 (Use it), 2 (Read it), serta sebagian besar 5 (Defend it) dan 8 (Teach it) tidak memerlukan biaya.
>
> Anak tangga 3, 4, dan 6 memerlukan akun atau perangkat keras, sehingga ditunda sampai keduanya tersedia.
>
> **(b)**
>
> Tangga pribadi berisi tiga anak tangga berikutnya, masing-masing dengan tanggal.

#### Lowongan dengan empat sertifikasi

Sebuah lowongan mencantumkan empat sertifikasi sebagai "required". Apa saja yang perlu diperiksa sebelum Anda membayar ujian?

> [!example]- Jawaban
> Periksa apakah "required" benar-benar wajib atau hanya daftar keinginan.
>
> Periksa sertifikasi apa yang dimiliki orang yang sudah berada di peran itu, dan tanyakan kepada mereka mana yang benar-benar penting.
>
> Periksa apakah kredensial itu kedaluwarsa dan berapa biaya perpanjangan atau pendidikan berkelanjutannya.
>
> Amati juga lowongan di daerah sendiri selama sebulan, karena nilai sertifikasi bagi pemberi kerja setempat sangat berbeda.
