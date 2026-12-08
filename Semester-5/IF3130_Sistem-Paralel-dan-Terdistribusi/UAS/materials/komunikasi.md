---
title: Komunikasi dan RPC
---

## Gambaran besar

Interprocess communication adalah inti setiap sistem terdistribusi, dan semuanya pada akhirnya berupa message passing tingkat rendah dari jaringan. Materi ini mencakup kuliah Communication serta RPC dan Komunikasi. Pertama dibahas klasifikasi komunikasi (transient atau persistent, synchronous atau asynchronous), lalu tiga model komunikasi: message-oriented, remote procedure call (RPC), dan stream-oriented. Bagian RPC paling rinci karena mencakup cara kerja stub, marshaling, representasi data, binding, dan semantik kegagalan.

## Layer komunikasi

Bagi kebanyakan sistem terdistribusi, antarmuka terbawah yang dipakai adalah transport layer dengan protokol standar TCP dan UDP. Di atasnya ada middleware layer, yang menyediakan layanan dan protokol umum untuk banyak aplikasi:

- berbagai protokol komunikasi;
- marshaling dan unmarshaling data;
- naming protocol untuk memudahkan berbagi sumber daya;
- security protocol untuk komunikasi aman;
- mekanisme scaling seperti replikasi dan caching.

Dengan middleware, yang tersisa untuk dikembangkan hanyalah protokol yang spesifik aplikasi.

## Jenis komunikasi

Komunikasi diklasifikasikan menurut dua sumbu yang saling bebas.

| Sumbu | Pilihan | Makna |
| --- | --- | --- |
| Penyimpanan | Transient | Pesan tidak disimpan; dibuang bila tidak bisa dikirim ke server berikutnya atau ke receiver. Sender dan receiver harus aktif saat pengiriman. |
| Penyimpanan | Persistent | Pesan disimpan middleware selama dibutuhkan sampai terkirim. Sender dan receiver tidak harus aktif bersamaan. |
| Sinkronisasi | Asynchronous | Sender melanjutkan proses tanpa menunggu (non-blocking). |
| Sinkronisasi | Synchronous | Sender terblok sampai ada informasi ketersampaian pesan. |

Titik sinkronisasi synchronous communication ada tiga: saat request diterima middleware (request submission), saat request sampai di receiver (request delivery), atau setelah request selesai diproses server (after processing). Client-server dengan RPC biasanya transient dan synchronous sampai request selesai diproses.

![Jenis komunikasi transient dan persistent serta tiga titik sinkronisasi sender](diagrams/communication-types.svg)

## Message-oriented communication

### Transient: socket dan MPI

Model message-oriented paling sederhana disediakan transport layer melalui socket. Message Passing Interface (MPI), yang dipakai di bagian UTS, juga contoh message-oriented transient communication: pesan dipertukarkan langsung antar-proses yang sedang berjalan.

### Persistent: message queue dan broker

Message-oriented persistent communication disebut juga message queuing system atau message-oriented middleware (MOM). Aplikasi berkomunikasi dengan memasukkan pesan ke queue tertentu. Pesan diteruskan melalui serangkaian communication server dan akhirnya sampai ke tujuan, walaupun receiver mungkin belum aktif ketika pesan dikirim. Operasi dasarnya put (masukkan ke queue), get (ambil, blok bila kosong), poll (cek tanpa blok), dan notify (panggil handler saat pesan tiba).

Message broker adalah komponen yang menjembatani aplikasi dengan format pesan berbeda. Broker menerima pesan, mengubah formatnya sesuai rule, lalu meneruskannya ke queue tujuan.

Karena pesan disimpan di queue, sender dan receiver tidak perlu aktif bersamaan. Gambar berikut memperlihatkan empat kombinasi keadaan sender dan receiver; pada keempatnya pesan tetap tersimpan aman di queue.

![Empat kombinasi sender dan receiver aktif atau pasif pada message queuing](diagrams/queue-coupling.svg)

Message queuing system mengasumsikan semua aplikasi memakai protokol pesan yang sama, termasuk struktur dan representasi data. Asumsi itu jarang terpenuhi pada organisasi besar, sehingga dibutuhkan message broker.

![Message queue dan message broker antara sender dan receiver](diagrams/messaging-broker.svg)

## Remote procedure call

### Ide dasar

Pemrograman client-server dengan socket cukup sederhana: connect, read/write, disconnect. Namun abstraksi pemanggilan prosedur jauh lebih mudah dipakai. Birrell dan Nelson (1984) mengajukan RPC: memanggil prosedur di mesin lain seolah-olah prosedur lokal.

Pada pemanggilan lokal `x = f(a, "text", 5)`, compiler membangkitkan kode yang mendorong parameter ke stack (5, alamat string, isi a), memanggil f, lalu mengambil return value dari register. RPC meniru pola ini dengan stub. Stub adalah prosedur lokal yang antarmukanya sama dengan prosedur remote. Client memanggil client stub, dan stub yang menangani pengiriman pesan ke server.

### Langkah RPC dan peran stub

![Sepuluh langkah remote procedure call antara client, stub, dan OS](diagrams/rpc-steps.svg)

1. Client memanggil client stub seperti fungsi lokal.
2. Client stub melakukan marshaling parameter menjadi pesan dan memanggil OS.
3. OS client mengirim pesan ke OS server.
4. OS server menyerahkan pesan ke server stub.
5. Server stub melakukan unmarshaling parameter dan memanggil prosedur server.
6. Server menjalankan prosedur dan mengembalikan hasil ke server stub.
7. Server stub melakukan marshaling hasil dan memanggil OS.
8. OS server mengirim pesan balasan ke OS client.
9. OS client menyerahkan pesan ke client stub.
10. Client stub melakukan unmarshaling hasil dan kembali ke client.

| | Client stub | Server stub (skeleton) |
| --- | --- | --- |
| Antarmuka | Sama dengan prosedur remote, dipanggil oleh client. | Memanggil prosedur asli di server. |
| Arah marshaling | Marshal parameter, unmarshal hasil. | Unmarshal parameter, marshal hasil. |
| Jaringan | Mengirim request, menunggu reply, menangani timeout dan retry. | Menunggu request, mengirim reply. |

RPC membuat programmer tidak perlu menangani socket, nomor port, dan byte ordering. Slide menyebut RPC setara dengan presentation layer pada model OSI.

Agar server dapat menjalankan prosedur yang benar, pesan request yang dibangun client stub memuat identitas prosedur (nama atau nomor program, versi, dan nomor prosedur), parameter yang sudah di-marshal ke format standar, identitas request agar reply dapat dicocokkan dan duplikat dikenali, serta informasi balasan dan autentikasi bila diperlukan.

> [!example] Contoh
> Dari slide 13 halaman 21. Client memanggil `k = add(i, j)`. Client stub membangun pesan berisi `proc: "add"`, `int: val(i)`, dan `int: val(j)`, lalu OS client mengirimkannya. Server stub membongkar pesan yang sama, memanggil `add` secara lokal, dan mengirim hasilnya kembali sehingga client menerima nilai `k` seolah-olah memanggil fungsi lokal.

### Parameter passing dan marshaling

Parameter marshaling adalah mengemas parameter menjadi pesan.

- Pass by value: data disalin ke jaringan. Tidak ada masalah selama client dan server identik, tetapi ada masalah representasi data bila berbeda.
- Pass by reference: tidak bermakna tanpa shared memory. Solusinya copy/restore: item yang dirujuk disalin ke buffer pesan, dikirim, di-unmarshal di server, pointer lokal diberikan ke prosedur, lalu nilai barunya dikirim kembali ke client. Setiap struktur kompleks harus diubah menjadi representasi tanpa pointer.

### Representasi data

Mesin server dapat berbeda dari client dalam byte ordering (little endian atau big endian), ukuran integer dan tipe lain, representasi floating point, character set, dan aturan alignment. Karena itu RPC butuh standar encoding.

| Standar | Penyedia | Typing |
| --- | --- | --- |
| XDR (eXternal Data Representation) | Sun RPC | Implicit: hanya nilai yang dikirim, tanpa info tipe. |
| ASN.1 (Abstract Syntax Notation) | ISO | Explicit: tipe dikirim bersama nilai. |
| JSON, XML, Protocol Buffer, Apache Avro | praktik modern | Explicit typing atau skema bersama. |

Dengan standar encoding, pengirim mengubah data dari format lokal ke format kanonik dan penerima mengubahnya ke format lokalnya. Perbedaan endianness, ukuran tipe, dan floating point akhirnya tidak terlihat oleh programmer.

> [!example] Contoh
> Contoh penulis. Bilangan bulat 32-bit 1 disimpan sebagai byte `01 00 00 00` pada mesin little endian, tetapi dibaca sebagai 16.777.216 oleh mesin big endian yang menerima byte yang sama apa adanya. Jika kedua stub sepakat mengirim dalam format kanonik big endian seperti XDR, client little endian membalik urutan byte sebelum mengirim, dan server menerima `00 00 00 01` yang bernilai 1.

### Binding

Sebelum memanggil, client harus tahu host dan proses mana yang menyediakan prosedur. Birrell dan Nelson mengusulkan basis data terpusat yang mencatat server mana menyediakan RPC apa. Pada Sun RPC, basis data ini dikelola di setiap host oleh portmapper (rpcbind): saat server stub start, ia membuat socket, bind ke port bebas, dan mendaftarkan pasangan {nomor program, versi, protokol} ke port pada portmapper. Client memanggil `clnt_create` dengan nama server, nomor program, versi, dan protokol; fungsi ini menghubungi portmapper untuk mendapatkan port. Ini adalah early binding: dilakukan sekali, bukan per pemanggilan.

Binding pada DCE memakai dua tingkat pencarian: client mencari mesin server melalui directory server, lalu mencari endpoint (port) proses server melalui DCE daemon di mesin itu.

![Lima langkah binding DCE dan binding melalui portmapper pada ONC RPC](diagrams/rpc-binding.svg)

Implementasi RPC dapat memakai TCP saja, atau mendukung beberapa protokol transport seperti UDP.

### Kegagalan dan semantik RPC

Pemanggilan lokal tidak gagal secara parsial; jika gagal, seluruh proses ikut gagal. Pada RPC, server dapat gagal terpisah dari client, sehingga aplikasi harus menangani kemungkinan kegagalan. Pemanggilan lokal punya semantik exactly once, sedangkan prosedur remote dapat dieksekusi:

- 0 kali, bila server crash sebelum menjalankan kode;
- 1 kali, bila semua berjalan baik;
- 1 kali atau lebih, bila reply tertunda atau hilang sehingga client mengirim ulang.

Implementasi RPC umumnya memberi salah satu dari dua semantik.

| Semantik | Cara | Cocok untuk |
| --- | --- | --- |
| At least once | Client mengirim ulang sampai mendapat reply. | Fungsi idempoten: dapat dipanggil berulang tanpa efek samping, misalnya membaca saldo. |
| At most once | Server menyimpan ID request dan tidak mengeksekusi ulang duplikat. | Fungsi non-idempoten, misalnya transfer uang. |

> [!warning] Miskonsepsi umum
> RPC tidak menjamin exactly once. Ketika client tidak menerima reply, client tidak tahu apakah request hilang, server crash sebelum atau sesudah eksekusi, atau reply yang hilang. Karena itu implementasi modern seperti gRPC dan Apache Thrift pun tidak selalu menjamin exactly once.

Kegagalan yang harus ditangani protokol RPC dapat dikelompokkan menjadi lima kasus.

| Kasus | Penanganan |
| --- | --- |
| Client tidak dapat menemukan server | Binding gagal dilaporkan sebagai error, misalnya pointer NULL pada ONC RPC. |
| Request hilang | Client memakai timeout lalu mengirim ulang request. |
| Server crash sebelum atau sesudah eksekusi | Kedua keadaan tidak dapat dibedakan client, sehingga sistem memilih semantik at least once atau at most once. |
| Reply hilang | Client mengirim ulang dengan identitas request yang sama agar server mengenali duplikat. |
| Client crash setelah mengirim request | Komputasi di server menjadi orphan dan perlu dibersihkan. |

> [!example] Contoh
> Contoh penulis. Prosedur `getSaldo(rek)` idempoten, sehingga aman dipanggil dengan semantik at least once: jika reply hilang dan client mengirim ulang, saldo dibaca dua kali tanpa efek samping. Prosedur `transfer(rek1, rek2, 100)` tidak idempoten, sehingga membutuhkan semantik at most once: server mencatat identitas request dan tidak menjalankan ulang transfer yang sama.

Isu lain RPC adalah kinerja (jauh lebih lambat daripada pemanggilan lokal) dan keamanan (pesan terlihat di jaringan, sehingga client dan server perlu saling mengautentikasi).

### Asynchronous RPC dan deferred synchronous RPC

RPC biasa memblok client sampai hasil kembali. Asynchronous RPC melepaskan perilaku request-reply yang ketat: server segera mengirim accept request, client lanjut bekerja, dan server mengeksekusi prosedur kemudian. Deferred synchronous RPC menggabungkan dua asynchronous RPC: client menerima acceptance lebih dahulu, lalu server memanggil balik client (one-way RPC) ketika hasil siap. Variasinya, client dapat melakukan poll ke server untuk melihat apakah hasil sudah tersedia.

![Perbandingan RPC biasa, asynchronous RPC, dan deferred synchronous RPC pada garis waktu](diagrams/async-rpc.svg)

> [!warning] Miskonsepsi umum
> RPC tidak selalu synchronous. RPC biasa memang memblok client, tetapi asynchronous RPC dan deferred synchronous RPC membuat client dapat melanjutkan operasi tanpa menunggu prosedur selesai. Yang tetap berlaku adalah server harus aktif saat menerima request, karena RPC bersifat transient. Pada message-oriented persistent communication, sender dan receiver justru tidak perlu aktif bersamaan.

### IDL dan ONC RPC

Kebanyakan bahasa pemrograman tidak mendukung RPC secara langsung, sehingga dipakai compiler terpisah untuk membangkitkan stub. Programmer menulis spesifikasi antarmuka dalam Interface Definition Language (IDL). Pre-compiler memakai spesifikasi itu untuk membangkitkan kode marshaling, unmarshaling, dan rutin transport jaringan untuk stub client dan server.

ONC (Open Network Computing) RPC dikembangkan Sun dan masih dipakai karena menjadi dasar NFS. Antarmukanya ditulis dalam IDL dan dikompilasi dengan `rpcgen`. Contoh antarmuka pada slide berikut mendefinisikan prosedur `ADD` yang menerima pasangan bilangan bulat:

```c
struct intpair {
  int a;
  int b;
};
program ADD_PROG {
  version ADD_VERS {
    int ADD(intpair) = 1;
  } = 1;
} = 0x23451111;
```

`rpcgen -a -C add.x` menghasilkan `add.h` (header), `add_svc.c` (server stub atau skeleton), `add_clnt.c` (client stub), dan bila perlu `add_xdr.c` (rutin konversi XDR). Nama fungsi diturunkan dari nama prosedur dan versinya, misalnya `add_1_svc` di server. Client menerima pointer ke hasil; pointer NULL menandakan pemanggilan gagal, karena C tidak punya exception. Versioning memungkinkan satu program menyediakan beberapa versi antarmuka sekaligus.

## Stream-oriented communication

RPC dan MOM bertukar data sebagai unit informasi yang independen dan lengkap; kapan tepatnya komunikasi terjadi tidak memengaruhi kebenaran. Untuk audio, video, log event, dan data sensor IoT, timing justru krusial. Data stream adalah urutan unit data, umumnya tidak terbatas (unbounded).

- Simple stream terdiri atas satu urutan data.
- Complex stream terdiri atas beberapa simple stream (substream) yang berelasi dan bergantung waktu, misalnya film dengan substream video dan audio yang harus tetap sinkron.

Stream processing didefinisikan sebagai aliran data dari data source, melalui processing, ke data sink, biasanya dengan push model (produksi data dikendalikan sumber, seperti publish/subscribe). Konsep waktunya dapat berupa processing time, ingestion time, atau event time. Contoh kakas: Apache Kafka, Storm, Spark, Flink, dan Samza.

Kebutuhan layanan stream dinyatakan sebagai Quality of Service (QoS), yang berkaitan dengan timeliness, volume, dan reliability. Contohnya bit rate yang dibutuhkan, delay maksimum pembentukan sesi, end-to-end delay maksimum, variansi delay (jitter) maksimum, dan round trip delay maksimum. Sinkronisasi stream dapat dilakukan eksplisit pada level unit data, atau didukung antarmuka tingkat tinggi middleware.

## RPC dan messaging

Dua gaya interaksi antarkomponen, yaitu API atau RPC dan messaging, sering dibandingkan karena masing-masing unggul pada keadaan yang berbeda. Perbandingan berikut merangkum sifat yang sudah dibahas pada bagian-bagian sebelumnya.

| Aspek | API atau RPC | Messaging (MOM) |
| --- | --- | --- |
| Jenis komunikasi | Transient, umumnya synchronous | Persistent, asynchronous |
| Keaktifan pihak | Client dan server harus aktif bersamaan | Sender dan receiver tidak perlu aktif bersamaan |
| Coupling | Lebih erat dalam ruang dan waktu | Longgar dalam ruang dan waktu |
| Hasil | Langsung diketahui client | Tidak ada jawaban langsung; balasan perlu pesan tersendiri |
| Kegagalan server | Langsung terasa sebagai error atau timeout | Diserap queue; pesan diproses setelah receiver pulih |
| Komponen tambahan | Tidak wajib | Broker atau queue manager yang harus dikelola |
| Cocok untuk | Query yang butuh jawaban segera | Pekerjaan latar belakang, integrasi banyak sistem, beban yang berfluktuasi |

> [!warning] Miskonsepsi umum
> Messaging bukan sekadar RPC yang lebih lambat. Messaging mengubah jaminan yang diberikan: sender tidak lagi tahu kapan pesan diproses, sehingga urutan pesan, duplikasi, dan konsistensi akhir harus dirancang secara eksplisit. Sebaliknya, RPC memberi hasil langsung tetapi membuat ketersediaan client bergantung pada ketersediaan server.

Soal terkait: Latihan Komunikasi dan RPC pada Peta Soal.
