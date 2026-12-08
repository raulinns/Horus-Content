---
title: Distributed File System
---

## Gambaran besar

Distributed file system (DFS) membuat file di mesin lain dapat dipakai seperti file lokal. Materi ini mencakup DFS umum dan NFS, AFS, serta GFS dan HDFS. Keempat sistem menjawab trade-off yang sama dengan cara berbeda: NFS mengutamakan kesederhanaan dan transparansi, AFS mengutamakan skalabilitas lewat whole-file caching, sedangkan GFS dan HDFS dirancang untuk file raksasa di ribuan mesin murah yang sering gagal. Karena itu perbandingan keempatnya di akhir materi menjadi dasar untuk memilih DFS yang cocok bagi sebuah kasus.

## Dasar file system

File system lokal diimplementasikan berlapis: modul direktori (nama file ke file ID), modul file (file ID ke data), modul access control (memeriksa izin), modul file access (baca/tulis data dan atribut), modul blok (akses dan alokasi blok disk), dan modul device (disk I/O dan buffering). File system mengelola data dan atribut file seperti panjang file, timestamp (pembuatan, baca, tulis, atribut), reference count, pemilik, tipe file, dan access control list.

Operasi file system UNIX disediakan kernel: `open`, `creat`, `close`, `read`, `write`, `lseek`, `unlink`, `link`, dan `stat`. Operasi `read` dan `write` memakai file descriptor dan read-write pointer yang disimpan OS, sehingga file system lokal bersifat stateful.

## Mengapa dan tantangan DFS

DFS dibutuhkan untuk sharing (file diakses banyak orang tanpa masalah update seperti mengirim salinan lewat email), mobility (bekerja dari rumah, kantor, dan perangkat berbeda), dan scalability (ukuran dan jumlah akses besar). Tantangannya adalah performance, availability, consistency, fault tolerance, reliability, dan simplicity.

Model read/write file UNIX tidak dapat diadopsi apa adanya pada DFS, karena model itu mengandaikan file descriptor dan read-write pointer yang disimpan di satu mesin. Ketika operasi berjalan lewat jaringan, muncul tiga masalah yang dijawab oleh desain pada bagian-bagian berikutnya.

| Masalah | Penyebab | Solusi yang dibahas |
| --- | --- | --- |
| State di server | File descriptor dan read-write pointer hilang jika server crash di tengah sesi. | Server stateless dengan operasi yang membawa posisi eksplisit, seperti `Read(FileId, i, n)`. |
| Jaringan gagal di tengah operasi | Client tidak tahu apakah request sudah dijalankan, sehingga perlu retry. | Operasi dirancang idempoten agar aman diulang. |
| Konsistensi cache | Client yang menyimpan salinan dapat membaca data usang setelah client lain mengubah file. | Validasi cache berbasis timestamp (NFS), callback promise (AFS), atau tanpa cache data sama sekali (GFS). |

Gambar berikut memperlihatkan pembagian komponen file service yang dipakai untuk menjawab masalah tersebut.

![Arsitektur file service: client module memanggil directory service dan flat file service melalui RPC](diagrams/file-service-architecture.svg)

## Arsitektur file service

Coulouris membagi file service menjadi tiga komponen:

| Komponen | Tugas |
| --- | --- |
| Flat file service | Operasi pada isi file yang diidentifikasi unique file identifier (UFID). |
| Directory service | Memetakan nama teks ke UFID; mendukung file system hierarkis dan file group. |
| Client module | Di client, memberi antarmuka seperti file system lokal dan memanggil kedua layanan di atas lewat RPC. |

Operasi flat file service dirancang idempoten dan server-nya stateless, kecuali Create:

| Operasi | Makna |
| --- | --- |
| `Read(FileId, i, n)` | Membaca hingga $n$ item mulai posisi $i$. |
| `Write(FileId, i, Data)` | Menulis data mulai posisi $i$, memperpanjang file bila perlu. |
| `Create()` | Membuat file kosong dan mengembalikan UFID baru. |
| `Delete(FileId)` | Menghapus file. |
| `GetAttributes(FileId)`, `SetAttributes(FileId, Attr)` | Membaca dan mengubah atribut. |

Directory service menyediakan `Lookup(Dir, Name)`, `AddName(Dir, Name, FileId)`, `UnName(Dir, Name)`, dan `GetNames(Dir, Pattern)`.

Perbedaan pentingnya dengan UNIX: `Read` dan `Write` membawa posisi $i$ secara eksplisit, bukan memakai read-write pointer di server. Dengan begitu, mengulang request yang sama memberi hasil yang sama (idempoten), dan server tidak menyimpan state per client, sehingga crash server tidak merusak sesi client.

## NFS

Network File System (NFS, Sun) memakai protokol berbasis RPC. Virtual file system (VFS) di kernel memberi transparansi: system call UNIX yang sama diteruskan ke file system lokal atau ke NFS client untuk file remote.

![Arsitektur NFS dengan VFS di client dan server serta protokol NFS di atas RPC](diagrams/nfs-architecture.svg)

Operasi server NFS antara lain `lookup(dirfh, name)`, `create`, `remove`, `getattr`, `setattr`, `read(fh, offset, count)`, `write(fh, offset, count, data)`, `rename`, `link`, `symlink`, `mkdir`, `rmdir`, `readdir`, dan `statfs`. Semua memakai file handle dan offset eksplisit.

Fitur lain NFS:

- Access control dan autentikasi: server stateless, jadi identitas user (user ID dan group ID) dikirim pada setiap request. User ID mudah dipalsukan, sehingga dipakai enkripsi dan Kerberos.
- Mount service: server menjalankan mount service di user level; /etc/exports berisi direktori yang boleh di-mount. Client me-mount direktori remote ke titik mount lokal dengan menyebut hostname, direktori remote, dan mount point.
- Hard mount: proses terblok sampai request berhasil. Soft mount: client mengembalikan kode error setelah beberapa kali retry, dan aplikasi harus menanganinya.
- Automounter (autofs): me-mount otomatis ketika pengguna mengakses direktori; satu mount point dapat dilayani beberapa server untuk fault tolerance.

### Caching di NFS

UNIX konvensional memakai dua teknik cache: read-ahead (membaca blok berikutnya lebih dahulu) dan delayed write (menunda penulisan ke disk). Pada NFS keduanya bermasalah.

Cache di sisi server mempercepat akses karena salinan ada di memori, tetapi delayed write berbahaya: client sudah mendapat konfirmasi write sukses, padahal data bisa hilang jika server crash sebelum menulis ke disk. Karena itu NFS melarang delayed write di server dan memakai salah satu dari dua solusi berikut.

1. Write-through: data langsung ditulis ke disk sebelum server menjawab. Aman, tetapi lambat.
2. Operasi commit (NFS versi 3): write disimpan di cache server, dan baru dijamin tersimpan di disk ketika client memanggil commit, biasanya saat file ditutup. Client menyimpan salinan sampai commit berhasil.

Cache di sisi client menimbulkan masalah konsistensi: jika client A menyimpan salinan file x lalu client B mengubah x, A bisa membaca versi usang. NFS memvalidasi cache dengan timestamp. $T_c$ adalah waktu terakhir entri cache divalidasi, $T_m$ adalah waktu modifikasi terakhir, $T$ waktu sekarang, dan $t$ freshness interval. Entri cache valid jika

$$
(T - T_c < t) \lor (T_{m,client} = T_{m,server})
$$

Kondisi pertama tidak butuh kontak ke server; kondisi kedua butuh getattr ke server. Karena masih ada jendela waktu $t$, NFS tidak menjamin konsistensi kuat.

![Alur validasi entri cache client NFS dengan freshness interval dan getattr](diagrams/nfs-cache-validation.svg)

> [!example] Contoh
> Hitungan penulis. Freshness interval $t = 3$ detik. Entri cache file divalidasi terakhir pada $T_c = 100$. Pada $T = 102$, berlaku $T - T_c = 2 < 3$, sehingga client memakai cache tanpa menghubungi server. Pada $T = 105$, $T - T_c = 5 \ge 3$, sehingga client memanggil getattr. Jika server melaporkan $T_{m,server}$ yang sama dengan $T_{m,client}$, cache tetap dipakai dan $T_c$ diperbarui menjadi 105; jika berbeda, cache dibuang dan data dibaca ulang.

> [!warning] Miskonsepsi umum
> Server NFS stateless bukan berarti NFS tidak punya cache. Client tetap menyimpan cache blok dan atribut, dan server tetap menyimpan cache baca. Yang dilarang adalah server mengandalkan state per client dan menjawab sukses untuk write yang belum aman di disk.

## AFS

Andrew File System (AFS, Carnegie Mellon) mengutamakan scalability. Caranya adalah whole-file caching: seluruh file disalin ke disk lokal client. Cache client dapat menyimpan ratusan file yang paling sering dipakai, dan cache-nya permanen, tetap ada walau file ditutup atau mesin di-restart.

Komponen AFS adalah Venus (proses user-level di setiap workstation client) dan Vice (proses server). Namespace yang dilihat client punya bagian lokal dan bagian shared (/cmu), dengan symbolic link dari lokal ke shared. System call file dicegat kernel; operasi untuk file shared diteruskan ke Venus.

![Alur open, read, write, dan close pada AFS dengan callback promise](diagrams/afs-open-close.svg)

| Operasi | Yang terjadi |
| --- | --- |
| open | Venus memeriksa cache lokal. Jika file tidak ada atau callback promise tidak valid, Venus meminta file ke Vice server yang menjadi custodian volume itu. Vice mengirim seluruh salinan file beserta callback promise. Venus menyimpan salinan di file system lokal lalu membukanya. |
| read, write | Operasi UNIX biasa pada salinan lokal, tanpa kontak ke server. |
| close | Jika salinan berubah, Venus mengirimnya ke Vice. Vice mengganti isi file dan mengirim callback (BreakCallback) ke semua client lain yang memegang callback promise file itu. Salinan tetap tersimpan di client. |

Callback promise adalah janji server untuk memberi tahu client bila file berubah. Selama promise valid, client boleh memakai salinannya tanpa bertanya ke server. Ini jauh lebih hemat daripada validasi berkala NFS, sehingga server dapat melayani lebih banyak client. Antarmuka Vice antara lain Fetch, Store, Create, Remove, SetLock, ReleaseLock, RemoveCallback, dan BreakCallback.

Desain ini cocok karena mayoritas akses file di UNIX adalah file yang hanya dipakai satu pengguna, serta file yang jarang berubah seperti library dan command. Prinsipnya: make the common case fast.

> [!warning] Miskonsepsi umum
> Semantik AFS adalah session semantics, bukan UNIX semantics. Perubahan oleh satu client baru terlihat client lain setelah file ditutup dan callback dikirim. Dua client yang menulis file yang sama secara bersamaan akan saling menimpa; versi yang ditutup terakhir yang bertahan.

## GFS

Google File System (GFS) dirancang untuk kebutuhan Google, bukan untuk pemakaian file sehari-hari seperti NFS dan AFS. Asumsinya adalah sebagai berikut.

- kegagalan komponen sering terjadi karena memakai komputer murah;
- file berukuran sangat besar, masing-masing 100 MB atau lebih;
- file ditulis sekali dan sebagian besar di-append;
- akses didominasi large streaming read dan append;
- throughput tinggi yang stabil lebih penting daripada latency rendah.

Contoh skala dari slide: web berisi 20 miliar halaman 20 KB atau 400 TB. Dengan satu komputer berkecepatan 30 MB/s, crawling butuh 4 bulan; dengan 1000 komputer, kurang dari 3 jam.

### Keputusan desain dan arsitektur

- File disimpan sebagai chunk berukuran tetap 64 MB.
- Reliabilitas dicapai dengan replikasi: setiap chunk direplikasi di 3 chunkserver atau lebih.
- Satu master mengoordinasikan akses dan menyimpan metadata.
- Tidak ada cache data di client (data terlalu besar dan dibaca streaming), tetapi client meng-cache metadata.
- API khusus, termasuk operasi snapshot dan record append.

![Arsitektur GFS dengan master, primary, dan secondary serta alur write tujuh langkah](diagrams/gfs-architecture.svg)

Master menyimpan metadata global di memori (sekitar 64 byte per chunk): namespace file dan chunk, mapping file ke chunk, dan lokasi replika setiap chunk. Perubahan metadata penting dicatat di operation log yang persisten di disk lokal, direplikasi, dan dibuatkan checkpoint agar recovery cepat.

Master tunggal berisiko menjadi single point of failure dan bottleneck. Solusi GFS: shadow master; data tidak pernah mengalir lewat master, master hanya untuk metadata; client meng-cache metadata; chunk dibuat besar sehingga jumlah request ke master kecil; dan master mendelegasikan otoritas mutasi ke primary replica lewat chunk lease.

Tanggung jawab master lainnya: manajemen namespace dan locking, komunikasi periodik dengan chunkserver (memberi instruksi dan memantau kesehatan), pembuatan chunk, re-replikasi bila redundansi turun di bawah batas, rebalancing, penyebaran replika antar-rak untuk mengurangi kegagalan berkorelasi, garbage collection (file yang dihapus diganti nama menjadi tersembunyi lalu dihapus malas), dan penghapusan replika usang dengan chunk version number.

### Read, write, dan record append

Read: aplikasi meminta baca; GFS client menerjemahkannya menjadi (nama file, chunk index) dan mengirim ke master; master menjawab chunk handle dan lokasi replika; client memilih satu replika dan meminta data langsung ke chunkserver.

Write (mutasi harus diterapkan di semua replika):

1. Client menanyakan ke master chunkserver mana yang memegang lease (primary) dan lokasi replika lain.
2. Master menjawab chunk handle dan lokasi replika.
3. Client mendorong data ke semua replika; data disimpan di buffer internal chunkserver. Aliran data dipisahkan dari aliran kontrol.
4. Client mengirim perintah write ke primary.
5. Primary menentukan urutan serial untuk data di buffer-nya, menulis sesuai urutan itu, lalu meneruskan urutan tersebut ke secondary.
6. Secondary menjawab primary.
7. Primary menjawab client.

Record append sama seperti write, tetapi client tidak menentukan offset; GFS yang memilih offset dan menjamin record di-append secara atomik paling tidak sekali (at least once). Primary memeriksa apakah record muat di chunk; jika tidak, chunk diisi padding, secondary diminta melakukan hal sama, dan client diminta mencoba lagi di chunk berikutnya. Operasi ini cocok untuk banyak writer konkuren, misalnya banyak proses yang menulis ke satu file log.

### Relaxed consistency dan fault tolerance

Region file disebut consistent jika semua replika punya nilai sama, dan defined jika consistent dan mencerminkan utuh satu mutasi. Write konkuren yang sukses meninggalkan region consistent tetapi mungkin undefined; write yang gagal meninggalkan region inconsistent. Sebagian tanggung jawab dipindahkan ke aplikasi, misalnya record yang self-validating dan self-identifying (punya checksum dan ID unik untuk membuang duplikat).

Fault tolerance GFS: master dan chunkserver dapat restart dalam beberapa detik, chunk direplikasi tiga kali, ada shadow master, dan integritas data dijaga checksum setiap blok 64 KB di setiap chunk.

## HDFS

Hadoop Distributed File System (HDFS) adalah implementasi open source yang mengikuti desain GFS untuk ekosistem Hadoop dan MapReduce. Padanannya:

| GFS | HDFS |
| --- | --- |
| Master | Namenode: metadata, lokasi blok (namespace image), edit log |
| Shadow master | Secondary namenode |
| Chunkserver | Datanode: menyimpan dan mengambil blok, melapor ke namenode daftar blok yang dipegang |
| Chunk 64 MB | Block (default lebih besar pada versi baru) |

Perbedaan menonjol: HDFS hanya mengizinkan satu writer per file, tidak punya operasi record append (pada desain awal), open source, dan menyediakan banyak antarmuka serta library untuk berbagai file system.

Alur read pada HDFS mirip GFS: client membuka file, meminta lokasi blok ke namenode, lalu membaca blok langsung dari datanode. Alur write memakai pipeline: client meminta namenode membuat file, lalu paket data dikirim ke datanode pertama, diteruskan ke datanode kedua dan ketiga, dan acknowledgement mengalir balik melalui pipeline yang sama.

![Alur write HDFS dengan pipeline tiga datanode dan acknowledgement yang mengalir balik](diagrams/hdfs-write.svg)

Slide menutup bagian ini dengan MapReduce, model pemrograman yang biasanya berjalan di atas GFS atau HDFS. Data input dipartisi menjadi chunk, map worker memproses setiap partisi dan menghasilkan pasangan key-value antara, hasil antara diurutkan dan dikelompokkan menurut key, lalu reduce worker menggabungkan nilai untuk setiap key. Contohnya word count: map menghasilkan `<word, 1>` untuk setiap kemunculan kata, dan reduce menjumlahkan angka 1 untuk setiap kata.

## Membandingkan empat DFS

| Aspek | NFS | AFS | GFS | HDFS |
| --- | --- | --- | --- | --- |
| Tujuan utama | Transparansi, sederhana | Skalabilitas banyak client | Throughput file raksasa | Throughput file raksasa, open source |
| Unit cache atau transfer | Blok | Seluruh file | Chunk 64 MB, tanpa cache data di client | Block, tanpa cache data di client |
| Cache client | Ya, divalidasi timestamp | Ya, permanen di disk, callback promise | Hanya metadata | Hanya metadata |
| Konsistensi | Lemah (jendela validasi) | Session semantics | Relaxed, record append at least once | Single writer, write-once |
| Cocok untuk | Direktori home, berbagi file di LAN | Banyak pengguna, file dibaca berulang, WAN | Batch processing data sangat besar | Data lake, analitik Hadoop atau Spark |

> [!example] Contoh
> Contoh penulis. Sebuah perusahaan e-commerce mengumpulkan log klik puluhan terabyte per hari dan menganalisisnya setiap malam dengan Spark. Log ditulis sekali lalu hanya di-append, dibaca secara streaming, dan dianalisis dalam batch, sehingga HDFS paling cocok: blok besar dan replikasi tiga kali memberi throughput tinggi pada mesin murah, dan ekosistem Hadoop tersedia sebagai open source. Sebaliknya, folder kerja dosen di satu kampus lebih cocok memakai NFS karena file kecil, berada di satu LAN, dan perlu transparan seperti file lokal.

> [!warning] Miskonsepsi umum
> GFS tidak dirancang untuk response time cepat atau konsistensi kuat. Design goal GFS menurut slide adalah throughput tinggi yang stabil, menyimpan data sangat besar, dan availability tinggi lewat replikasi di mesin murah.

Soal terkait: Latihan Distributed File System pada Peta Soal.
