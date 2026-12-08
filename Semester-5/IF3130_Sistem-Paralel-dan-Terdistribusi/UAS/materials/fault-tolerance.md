---
title: Fault Tolerance dan Replikasi
---

## Gambaran besar

Sistem terdistribusi mengalami partial failure: satu komponen gagal sementara komponen lain tetap berjalan, sesuatu yang tidak terjadi pada sistem satu mesin. Tujuan desainnya adalah sistem yang pulih otomatis dari partial failure tanpa mengganggu kinerja secara serius. Materi ini membahas bagian pertama kuliah Fault Tolerant dan Consensus: istilah, model kegagalan, deteksi kegagalan, redundansi, replikasi primary/backup, active dan passive replication, serta two-phase commit. Bagian konsensus (Paxos dan Raft) dibahas di materi berikutnya.

## Istilah fault tolerance

Tiga istilah ini membentuk rantai sebab-akibat:

| Istilah | Makna | Contoh |
| --- | --- | --- |
| Fault | Penyebab error | Bit memori rusak, kabel terlepas, bug |
| Error | Bagian state sistem yang dapat berujung pada failure | Nilai variabel salah di memori |
| Failure | Sistem tidak dapat memenuhi janjinya | Server mengembalikan saldo yang salah |

Fault tolerance artinya sistem tetap memberikan layanan walau ada fault; sistem seperti ini disebut dependable system. Berdasarkan kemunculannya, fault dibagi tiga:

- Transient: terjadi sekali lalu hilang, misalnya gangguan sinyal sesaat.
- Intermittent: muncul berulang, misalnya konektor longgar.
- Permanent: terus terjadi sampai komponen diganti, misalnya disk mati.

Empat syarat dependable system (Kopetz dan Verissimo, 1993):

| Syarat | Makna |
| --- | --- |
| Availability | Sistem siap dipakai segera kapan saja diminta (probabilitas siap pada suatu saat). |
| Reliability | Sistem dapat berjalan terus tanpa failure selama suatu interval. |
| Safety | Ketika sistem sesaat gagal bekerja benar, tidak terjadi bencana. |
| Maintainability | Seberapa mudah sistem yang gagal diperbaiki. |

> [!warning] Miskonsepsi umum
> Availability dan reliability berbeda. Sistem yang mati 1 ms setiap jam punya availability di atas 99,9999% tetapi reliability-nya buruk karena tidak pernah berjalan lebih dari satu jam tanpa failure. Sebaliknya, sistem yang tidak pernah crash tetapi dimatikan dua minggu setiap tahun untuk perawatan sangat reliable, tetapi availability-nya hanya sekitar 96%.

## Model kegagalan

Slide merinci model kegagalan server sebagai berikut.

| Tipe failure | Deskripsi |
| --- | --- |
| Crash failure | Server berhenti, padahal sebelumnya bekerja benar. |
| Omission failure | Server gagal merespons request. |
| Receive omission | Server gagal menerima pesan yang datang. |
| Send omission | Server gagal mengirim pesan. |
| Timing failure | Respons server di luar interval waktu yang ditentukan. |
| Response failure | Respons server salah. |
| Value failure | Nilai respons salah. |
| State transition failure | Server menyimpang dari alur kontrol yang benar. |
| Arbitrary failure | Server menghasilkan respons sembarang pada waktu sembarang (Byzantine). |

Model ini berurutan dari yang paling mudah ditangani (crash) ke yang paling sulit (arbitrary). Kaitannya dengan model sistem dibahas di materi Model Sistem Terdistribusi.

## Deteksi kegagalan

Kegagalan harus dideteksi sebelum dapat disembunyikan. Ada dua mekanisme:

1. Aktif: proses saling mengirim pesan "are you alive?" (heartbeat atau ping).
2. Pasif: menunggu pesan yang memang akan datang dari proses lain.

Keduanya memakai timeout. Pada sistem asinkron, timeout tidak dapat membedakan proses yang crash dari proses atau jaringan yang lambat, sehingga detektor kegagalan dapat salah curiga (false suspicion). Inilah akar masalah split-brain dan hasil FLP.

## Menyembunyikan kegagalan dengan redundansi

Kegagalan sedapat mungkin disembunyikan dari proses lain dan pengguna. Teknik utamanya adalah redundansi:

| Jenis | Cara | Contoh |
| --- | --- | --- |
| Information redundancy | Menambah bit ekstra agar bit rusak dapat dipulihkan | Hamming code, checksum, RAID parity |
| Time redundancy | Mengulang aksi | Retry RPC, retransmisi TCP; cocok untuk fault transient dan intermittent |
| Physical redundancy | Menambah proses atau komponen cadangan | Server replika, disk mirror, triple modular redundancy |

## Replikasi dan k-fault tolerance

Pendekatan utama untuk proses yang faulty adalah menjalankan beberapa proses identik dalam sebuah grup. Pesan ke grup diterima semua anggota; jika satu anggota gagal, anggota lain mengambil alih.

Sistem disebut k-fault tolerant jika tetap berjalan sesuai spesifikasi walau $k$ komponen gagal. Jumlah replika minimum bergantung pada model kegagalan:

| Model kegagalan | Replika minimum | Alasan |
| --- | --- | --- |
| Crash (fail-stop), cukup satu jawaban | $k+1$ | Selama satu replika hidup, jawabannya dapat dipakai. |
| Crash dengan konsensus (Paxos, Raft) | $2k+1$ | Butuh mayoritas $k+1$ yang tetap hidup agar dua mayoritas selalu beririsan. |
| Arbitrary (Byzantine), dengan voting | $2k+1$ | $k+1$ jawaban benar mengalahkan $k$ jawaban salah. |
| Byzantine agreement | $3k+1$ | Proses jujur harus tetap sepakat walau $k$ proses berbohong berbeda ke tiap proses. |

Server direplikasi untuk tiga tujuan: meningkatkan performance (beban dibagi dan replika didekatkan ke pengguna), availability (layanan tetap ada saat satu server mati), dan fault tolerance (hasil tetap benar walau ada replika yang gagal atau salah).

## Synchronous dan asynchronous replication

| Aspek | Synchronous (active, eager, push, pessimistic) | Asynchronous (lazy, passive, pull, optimistic) |
| --- | --- | --- |
| Kapan client mendapat ack | Setelah update diterapkan di replika | Setelah update diterapkan di satu replika; replika lain disusulkan |
| Konsistensi | Kuat | Eventual; replika dapat tertinggal |
| Latency write | Tinggi, menunggu replika terlambat | Rendah |
| Risiko | Write terblok jika replika tidak merespons | Update hilang jika node yang menerima gagal sebelum menyebarkan |

## Replikasi primary/backup

Replikasi primary/backup juga disebut master/slave atau log shipping replication. Semua update dilakukan di primary; log operasi atau perubahan state dikirim ke backup.

![Replikasi primary/backup dengan varian asinkron dan sinkron serta skenario split-brain](diagrams/primary-backup.svg)

Kedua varian punya titik lemah:

- Asynchronous primary/backup dapat kehilangan update: primary sudah menjawab client, lalu crash sebelum log dikirim ke backup.
- Synchronous primary/backup bermasalah jika primary crash tepat sebelum memberi ack ke client, padahal backup sudah commit. Client mengira operasi gagal lalu mengulanginya, sehingga operasi dapat diterapkan dua kali bila tidak idempoten.
- Split-brain: koneksi primary dan backup terputus. Backup menyangka primary mati lalu mengangkat dirinya menjadi primary, sementara primary lama masih melayani client. Dua primary menerima update yang berbeda dan state bercabang. Pencegahannya adalah keputusan berbasis mayoritas atau quorum (misalnya pihak ketiga sebagai saksi, atau konsensus), lease, dan fencing pada primary lama.

> [!example] Contoh
> Contoh penulis. Sebuah database memakai satu primary dan satu backup secara asinkron. Client menulis saldo baru, primary menyimpannya dan langsung menjawab sukses, lalu primary crash sebelum log terkirim. Backup diangkat menjadi primary dengan saldo lama, sehingga update yang sudah dikonfirmasi ke client hilang. Jika replikasinya sinkron, primary baru menjawab setelah backup menyimpan log, sehingga update tidak hilang; harganya, setiap write menunggu satu round trip tambahan.

## Active dan passive replication

Coulouris membedakan dua model replikasi untuk fault tolerance, dengan front end (FE) di sisi client dan replica manager (RM) di sisi server:

| Aspek | Passive replication (primary-backup) | Active replication |
| --- | --- | --- |
| Siapa yang memproses request | Hanya primary RM; backup menerima update state | Semua RM memproses setiap request secara independen |
| Pengiriman request | FE mengirim ke primary | FE me-multicast ke semua RM dengan totally ordered reliable multicast |
| Saat primary gagal | Backup diangkat menjadi primary (butuh view-synchronous group communication) | Tidak perlu failover; RM lain tetap menjawab |
| Konsistensi | Linearizable, dan tetap linearizable setelah failover bila backup pengganti unik dan RM sepakat operasi mana yang sudah dijalankan | Sequential consistency (urutan total belum tentu sesuai waktu nyata) |
| Model kegagalan | Crash | Dapat menoleransi Byzantine jika FE mengambil voting dari $2k+1$ RM |

![Passive replication dengan primary RM dan backup, serta active replication dengan totally ordered multicast ke semua RM](diagrams/active-passive-replication.svg)

> [!warning] Miskonsepsi umum
> Active replication tidak otomatis linearizable walaupun semua RM memproses setiap request. Totally ordered multicast menjamin semua RM memakai urutan yang sama, tetapi urutan itu belum tentu mengikuti waktu nyata, sehingga jaminannya sequential consistency.

### View pada group communication

Kedua model replikasi bergantung pada group communication, yaitu pengiriman pesan ke sekelompok proses yang keanggotaannya dapat berubah. Group membership service mencatat keanggotaan sebagai rangkaian view: view $V(g)$ adalah daftar anggota grup $g$ yang berlaku pada satu saat, dan setiap kali ada proses yang bergabung, keluar, atau dicurigai gagal, view baru dipasang (installed). Bagian ini tidak dirinci pada slide, tetapi diperlukan untuk memahami failover pada passive replication. Spesifikasi formal view memuat tiga sifat.

| Sifat | Pernyataan |
| --- | --- |
| Order | Jika proses $p$ memasang view $V(g)$ lalu $V'(g)$, tidak ada proses lain yang memasang $V'(g)$ sebelum $V(g)$. |
| Integrity | Jika proses $p$ memasang view $V(g)$, maka $p$ adalah anggota $V(g)$. |
| Non-triviality | Jika proses $q$ bergabung dan terus dapat dihubungi dari $p$, suatu saat $q$ selalu termasuk dalam view yang dipasang $p$; jika grup terpartisi, view akhirnya hanya memuat anggota partisinya sendiri. |

View-synchronous group communication menambahkan jaminan bahwa proses yang memasang dua view yang sama juga menerima himpunan pesan yang sama di antara kedua view itu. Jaminan inilah yang memungkinkan backup mengambil alih peran primary tanpa kehilangan atau menggandakan update.

## Two-phase commit

Two-phase commit (2PC) umum dipakai pada database terdistribusi untuk memastikan semua partisipan sepakat untuk commit atau abort suatu transaksi.

![Two-phase commit dengan fase prepare dan fase decision](diagrams/two-phase-commit.svg)

| Fase | Koordinator | Partisipan |
| --- | --- | --- |
| Phase 1 (voting) | Mengirim prepare | Menjawab OK (siap commit, data sudah aman di log) atau Not OK |
| Phase 2 (decision) | Commit jika semua OK; abort jika ada yang Not OK atau timeout | Menerapkan keputusan dan mengirim ack |

2PC dapat blocking jika koordinator gagal pada phase 2. Partisipan yang sudah menjawab OK tidak boleh lagi abort secara sepihak (mungkin partisipan lain sudah commit) dan juga tidak boleh commit sepihak (mungkin ada yang menjawab Not OK). Partisipan itu harus menunggu koordinator pulih sambil memegang lock. Karena itu 2PC bukan algoritma konsensus yang fault tolerant; Paxos dan Raft tetap berjalan selama mayoritas proses hidup.

> [!warning] Miskonsepsi umum
> 2PC bukan konsensus mayoritas. Satu partisipan yang menjawab Not OK cukup untuk membatalkan transaksi, dan satu koordinator yang crash cukup untuk memblokir semua partisipan. Paxos memutuskan dengan mayoritas sehingga tidak bergantung pada satu node.

Soal terkait: Latihan Fault Tolerance dan Replikasi pada Peta Soal.
