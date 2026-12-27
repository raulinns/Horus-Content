---
title: Ringkasan Konsep Kilat
---

## Cara memakai

Halaman ini berisi konsep yang paling perlu diingat dari setiap materi UAS, diambil dari catatan materi di folder ini. Bila waktu sangat sempit, pelajari berurutan sesuai tingkat prioritas pada Panduan: Sinkronisasi Clock, Distributed File System, Model Sistem (CAP), Paxos dan Raft, Komunikasi dan RPC, Naming, Arsitektur, lalu Pengantar dan Fault Tolerance. Setiap bagian diakhiri satu baris "Wajib bisa" yang menyatakan kemampuan minimum untuk soal ujian.

## Sinkronisasi Clock (prioritas 1)

- **Drift** adalah laju membesarnya selisih clock, dan **skew** adalah selisih pada satu saat. 1 ppm sama dengan 1 mikrodetik per detik, dan komputer biasa memiliki drift sekitar 50 ppm.
- **Cristian**: client meminta waktu ke satu time server. Waktu baru adalah $T_{server} + (T_1 - T_0)/2$, dan galatnya adalah $\pm\left(\frac{T_1 - T_0}{2} - T_{min}\right)$.
- **Berkeley**: master melakukan polling, menghitung rata-rata (selisih yang terlalu besar diabaikan), lalu mengirim **offset**, bukan waktu absolut.
- **NTP**: dengan empat timestamp, $d = (T_4 - T_1) - (T_3 - T_2)$ dan $\theta = \frac{(T_2 - T_1) + (T_3 - T_4)}{2}$. Clock client dikoreksi menjadi $T_4 + \theta$.
- **Happened-before** ($\rightarrow$) bersifat transitif: kejadian satu proses berurutan, dan pengiriman pesan mendahului penerimaannya.
- **Lamport clock**: naikkan 1 sebelum setiap event, dan saat menerima pesan ambil $\max$ lalu naikkan. Jika $a \rightarrow b$ maka $C(a) < C(b)$, tetapi kebalikannya tidak berlaku.
- **Vector clock** menangkap kausalitas penuh: $a \rightarrow b$ jika $VC(a) \le VC(b)$ dan keduanya tidak sama. Jika tidak ada yang lebih kecil, kejadiannya **konkuren** ($a \parallel b$).
- **Totally ordered multicast** memakai Lamport clock sehingga semua replika menerapkan update dengan urutan yang sama.
- **Mutual exclusion**: centralized (3 pesan), Lamport ($3(n-1)$), Ricart–Agrawala ($2(n-1)$, satu node crash membuat yang lain menunggu selamanya), dan token ring (token hilang harus dideteksi).

Wajib bisa: menghitung $d$ dan $\theta$ NTP, menghitung Cristian dan Berkeley, serta mengisi dan membandingkan vector clock.

## Distributed File System (prioritas 1)

- **Masalah DFS**: state di server, jaringan gagal di tengah operasi, dan konsistensi cache. Solusinya adalah server **stateless**, operasi **idempoten**, dan validasi cache.
- **Arsitektur file service**: flat file service (UFID), directory service (nama ke UFID), dan client module.
- **NFS**: stateless, memakai RPC, dan mount lewat `/etc/exports`. Hard mount memblok proses, sedangkan soft mount mengembalikan error. Cache divalidasi dengan timestamp: valid jika $(T - T_c < t)$ atau waktu modifikasi client sama dengan server (`getattr`). Karena ada jendela $t$, konsistensinya **lemah**. Penulisan di server memakai write-through atau **commit** (NFS v3).
- **AFS**: **whole-file caching** pada disk lokal (Venus di client, Vice di server). Saat `open`, server mengirim seluruh file beserta **callback promise**. Saat `close`, perubahan dikirim, dan client lain diberi tahu lewat **BreakCallback**. Semantiknya **session semantics**, dan AFS sangat skalabel.
- **GFS**: **chunk 64 MB**, replikasi minimal 3, satu master untuk metadata, dan **tanpa cache data** di client. Alasan desainnya: komponen murah sering gagal, file raksasa, akses didominasi append dan streaming read, serta throughput lebih penting daripada latency. Write memisahkan aliran data dari aliran kontrol, dan primary (pemegang lease) menentukan urutan serial. **Record append** bersifat at least once, dengan konsistensi **relaxed**.
- **HDFS** sepadan dengan GFS: Namenode (master), Secondary namenode, Datanode (chunkserver), dan block. Modelnya single writer dan write-once.
- **Pola jawaban studi kasus**: pilih satu DFS, beri tiga alasan dari mekanisme, lalu jelaskan mengapa tiga lainnya kurang cocok.

| Kebutuhan | Pilihan |
| --- | --- |
| Berbagi file di LAN, sederhana | NFS |
| Banyak client, file dibaca berulang, WAN | AFS |
| Batch processing data sangat besar | GFS atau HDFS |

Wajib bisa: tabel perbandingan NFS, AFS, GFS, dan HDFS, serta menjawab studi kasus dengan pola di atas.

## Model Sistem Terdistribusi (prioritas 1)

- **Model kegagalan node**: crash, crash-recovery, dan Byzantine.
- **Synchronous** memiliki batas waktu pesan dan proses, sehingga timeout dapat memastikan kegagalan. **Asynchronous** tidak memiliki batas, sehingga kegagalan tidak dapat dipastikan dan urutan event memakai logical clock.
- **Safety** berarti tidak ada hal buruk yang terjadi. **Liveness** berarti hal baik akhirnya terjadi.
- **Konsensus** menuntut agreement, integrity, validity, dan termination.
- **FLP impossibility**: pada sistem asynchronous dengan satu proses yang mungkin crash, konsensus yang menjamin keempat sifat tidak mungkin. Praktiknya, safety dijaga dan liveness dikorbankan.
- **CAP**: saat terjadi partition, sistem hanya dapat memilih consistency atau availability.
  - **CP** (Paxos, majority quorum): sisi minoritas menolak melayani.
  - **AP** (Dynamo): semua sisi tetap melayani lalu direkonsiliasi.
  - **CA** (2PC): tidak dirancang untuk partition, sehingga terblok.
- **Consistency model** dari yang terkuat: linearizable, sequential, causal, lalu eventual. Client-centric consistency terikat pada sesi client.

Wajib bisa: memilih CP atau AP untuk sebuah kasus beserta konsekuensinya, serta menjelaskan FLP dan safety versus liveness.

## Paxos (prioritas 1)

- **Peran**: client, proposer, acceptor (mayoritas membentuk quorum), dan learner.
- **Fase 1**: `PREPARE(ID)` dari proposer, lalu `PROMISE` dari acceptor jika $ID > max\_id$. Promise berarti tidak akan menerima ID yang lebih kecil, dan membawa nilai yang pernah diterima.
- **Fase 2**: proposer mengirim `ACCEPT(ID, v)`. Jika ada nilai yang pernah diterima, proposer **wajib mengadopsi nilai dengan accepted_ID tertinggi**. Acceptor menerima jika $ID == max\_id$. Nilai terpilih saat mayoritas acceptor menerimanya.
- **Mengapa aman**: dua mayoritas selalu beririsan, sehingga proposer berikutnya pasti bertemu acceptor yang sudah menerima nilai itu.
- **Dueling proposer**: dua proposer saling membatalkan dengan ID yang makin besar sehingga tidak ada kemajuan. Safety terjaga, sedangkan liveness dikorbankan. Solusinya adalah leader tunggal.

Wajib bisa: menelusuri skenario Paxos dan menjelaskan mengapa nilai yang sudah terpilih tidak dapat berubah.

## Raft (prioritas 1)

- **State**: follower (pasif), candidate (menaikkan term, memilih diri sendiri, mengirim `RequestVote`), dan leader (mengirim `AppendEntries` sebagai replikasi sekaligus heartbeat).
- **Pemilihan**: maksimal satu pemenang per term, karena satu suara per server per term. Timeout diacak dalam $[T, 2T]$ supaya pemilihan tidak terus bentrok.
- **Replikasi log**: leader menambahkan entri lalu mengirim `AppendEntries`. Entri **committed** jika sudah ada di **mayoritas** server. Log matching: indeks dan term sama berarti isi dan seluruh entri sebelumnya sama.
- **Leader completeness**: suara hanya diberikan kepada candidate yang lognya paling up to date, dibandingkan lewat $\langle lastTerm, lastIndex \rangle$ (term lebih besar menang, jika sama yang lebih panjang menang).
- **Aturan commit term berjalan**: leader hanya meng-commit entri dari term-nya sendiri dengan menghitung replika. Entri term lama ikut committed secara tidak langsung.
- **Paxos versus Raft**: Paxos menyepakati satu nilai dan leader hanya optimasi, sedangkan Raft menyepakati log terurut dan leader wajib. Keduanya butuh $2k+1$ node untuk toleransi $k$ crash.

Wajib bisa: menentukan entri yang committed dari log beberapa server, serta server mana yang dapat terpilih.

## Komunikasi dan RPC (prioritas 2)

- **Jenis komunikasi**: transient atau persistent, dan synchronous atau asynchronous. Persistent berarti pesan disimpan middleware (message queue dan broker).
- **Sepuluh langkah RPC**: client memanggil client stub, marshal, kirim lewat OS, server stub unmarshal, eksekusi, lalu hasil kembali dengan urutan yang sama.
- **Stub**: client stub melakukan marshal parameter dan menangani timeout dan retry. Server stub (skeleton) melakukan unmarshal dan memanggil prosedur asli.
- **Pass by reference** diselesaikan dengan copy/restore. **Representasi data**: XDR (implicit typing), ASN.1, JSON, dan Protocol Buffer (explicit typing atau skema).
- **Binding**: client mencari server lewat binder atau registry.
- **Semantik**: at least once untuk fungsi **idempoten**, dan at most once (server menyimpan ID request) untuk fungsi non-idempoten seperti transfer uang.
- **Kegagalan RPC**: server tidak ditemukan, request atau reply hilang, server crash, dan client crash yang menghasilkan **orphan**.
- **Asynchronous RPC** dan **deferred synchronous RPC**: client tidak menunggu hasil.
- **RPC versus messaging**: RPC bersifat transient, sinkron, dan coupling erat. Messaging bersifat persistent, asinkron, longgar, dan butuh broker, sehingga cocok untuk pekerjaan latar belakang dan beban yang berfluktuasi.

Wajib bisa: menyebut langkah RPC, memilih semantik at least once atau at most once, dan membandingkan RPC dengan messaging.

## Naming dan DHT (prioritas 2)

- **Name** menjawab apa, **address** menjawab di mana, dan **route** menjawab bagaimana. **Binding** mengaitkan nama dengan alamat.
- **Jenis binding**: static (hard-coded), early (lookup lalu cache), dan late (lookup tepat sebelum dipakai). Late binding mendukung failover dan replika lewat **nama logis**.
- **Lookup tanpa pusat**: central coordinator (single point of failure), query flooding (boros), dan **DHT** (key di-hash dan overlay menentukan node pemilik).
- **CAN**: ruang koordinat 2D yang dibagi menjadi zone. Node baru membelah zone, dan routing meneruskan ke tetangga yang paling mendekati titik $(h_x, h_y)$.
- **Chord**: ring dengan $FT_p[i] = succ(p + 2^{i-1})$. Lookup key $k$: jika $p < k \le FT_p[1]$ teruskan ke $FT_p[1]$, jika tidak teruskan ke finger terjauh yang belum melewati $k$. Join dan leave memindahkan key dari atau ke successor, dan replikasi dilakukan ke $r-1$ successor.

Wajib bisa: mengisi finger table, menelusuri lookup Chord, dan menentukan zone CAN dari peta.

## Arsitektur (prioritas 2)

- **Aspek aplikasi terdistribusi**: komunikasi, koordinasi, skalabilitas, resiliensi, dan operations.
- **Tersentralisasi**: client-server, layering, multi-tier, service-based, dan event-driven. Event-driven lebih elastis dan responsif, tetapi hanya eventual consistency dan sulit di-debug.
- **P2P**: structured (Chord, lookup deterministik), unstructured (tetangga acak, flooding atau random walk), dan hybrid (superpeer).
- **Superpeer** memegang index dan menjadi perantara bagi peer biasa, sehingga pencarian lebih efisien.
- **Stateless versus stateful server**: stateless lebih mudah pulih dan diskalakan, sedangkan stateful lebih efisien tetapi state hilang saat crash.
- **BitTorrent**: tracker mengoordinasikan peer yang saling bertukar potongan file.

Wajib bisa: prinsip P2P, kriteria dan peran superpeer, serta stateless versus stateful.

## Pengantar (prioritas 3)

- **Definisi**: komponen independen yang tampak sebagai satu sistem. Ciri utamanya adalah independent failure, tanpa global clock, dan konkurensi.
- **Availability**: 99,9% berarti sekitar 8,76 jam downtime per tahun, dan 99,99% sekitar 52,56 menit.
- **Two Generals Problem**: kesepakatan lewat kanal tidak andal tidak mungkin dijamin. **Byzantine Generals**: ada pihak yang berbohong.
- **Tujuh transparency**: access, location, migration, relocation, replication, concurrency, dan failure.
- **Openness** berarti interface standar. **Scalability** dicapai dengan hide latency, distribution, dan replication atau caching.
- **Fallacies**: jaringan andal, aman, homogen, topologi tetap, latency nol, bandwidth tak terbatas, biaya transport nol, dan satu administrator.

Wajib bisa: menyebut delapan fallacies beserta contoh kesalahannya, serta membedakan tujuh jenis transparency.

## Fault Tolerance dan Replikasi (prioritas 3)

- **Fault** adalah penyebab, **error** adalah state yang salah, dan **failure** adalah janji sistem yang tidak terpenuhi. Fault dibedakan menjadi transient, intermittent, dan permanent.
- **Syarat dependability**: availability, reliability, safety, dan maintainability.
- **Redundansi**: information, time, dan physical.
- **Jumlah replika**: $k+1$ untuk crash, $2k+1$ untuk konsensus atau voting Byzantine, dan $3k+1$ untuk Byzantine agreement.
- **Synchronous replication**: konsisten tetapi lambat dan dapat terblok. **Asynchronous**: cepat tetapi update dapat hilang.
- **Primary/backup**: masalahnya adalah kehilangan update dan **split-brain** (dua primary). Pencegahannya adalah keputusan berbasis mayoritas.
- **Passive** (hanya primary memproses, linearizable) versus **active** (semua RM memproses lewat totally ordered multicast, sequential consistency, tanpa failover).
- **View synchrony** memiliki sifat order, integrity, dan non-triviality.
- **2PC**: fase voting (prepare), lalu fase decision (commit hanya jika semua OK). Protokol dapat **terblok** bila koordinator crash.

Wajib bisa: membandingkan passive dan active replication, menyebut sifat view, serta menjelaskan mengapa 2PC dapat terblok.

## Konsep lintas materi

| Tema | Muncul di | Intinya |
| --- | --- | --- |
| Mayoritas (quorum) | Paxos, Raft, replikasi | Dua mayoritas selalu beririsan, sehingga keputusan tidak saling bertentangan. |
| Safety versus liveness | Model sistem, Paxos, Raft | Saat jaringan atau timing buruk, safety dijaga dan liveness dikorbankan. |
| Idempoten dan stateless | RPC, NFS, GFS | Operasi aman diulang, sehingga retry tidak merusak state. |
| Logical time | Clock, multicast, mutual exclusion | Urutan kejadian ditentukan oleh kausalitas, bukan jam fisik. |
| Single point of failure | Berkeley, master GFS, central coordinator | Pusat tunggal sederhana tetapi menjadi titik lemah. |

Soal terkait: Latihan Ringkasan Konsep Kilat pada Peta Soal.
