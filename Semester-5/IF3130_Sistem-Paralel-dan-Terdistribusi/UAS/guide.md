---
title: Panduan
---

## Identitas mata kuliah

| Atribut | Keterangan |
| --- | --- |
| Kode | IF3130 |
| Mata kuliah | Sistem Paralel dan Terdistribusi |
| Beban | |
| Semester | Semester I 2026/2027 |
| Dosen pada slide | Achmad Imam Kistijantoro; Judhi Santoso; Anggrahita Bayu Sasmita; Robithoh Annur; Andreas Bara Timur |
| Ujian | UAS |

## Ringkasan

Catatan UAS mencakup bagian sistem terdistribusi, yaitu kuliah setelah materi GPU dan CUDA; materi GPU dan CUDA tidak dibahas di sini. Alurnya bergerak dari definisi dan model sistem, ke arsitektur dan cara komponen berkomunikasi, lalu ke layanan inti yang dibangun di atasnya: naming dan DHT, sinkronisasi clock, distributed file system, fault tolerance dan replikasi, serta konsensus dengan Paxos dan Raft. Setiap materi memuat diagram dan contoh yang diambil atau diadaptasi dari slide, sedangkan soal UAS lama beserta pembahasannya dikumpulkan di Peta Soal.

Soal hitungan yang sering muncul pada UAS lama adalah sinkronisasi clock (Cristian, Berkeley, NTP), vector clock, lookup Chord, dan zone CAN, sedangkan soal esai yang sering muncul adalah pemilihan DFS untuk studi kasus, teorema CAP, Paxos, Raft, serta perbandingan RPC dan messaging. Topik hitungan dan konsensus memiliki demo di Laboratorium.

## Outline

1. Ringkasan Konsep Kilat: inti setiap materi menurut prioritas, kemampuan minimum untuk ujian, dan konsep lintas materi.
2. Pengantar Sistem Terdistribusi: definisi, tujuan dan SLA, Two Generals dan Byzantine Generals, transparency, openness, scalability, dan fallacies.
3. Model Sistem Terdistribusi: model node, kegagalan, komunikasi, dan timing; logical clock; safety dan liveness; FLP; CAP; consistency model.
4. Arsitektur Sistem Terdistribusi: architecture style, client-server, multi-tier, service-based, event-driven, P2P, superpeer, dan BitTorrent.
5. Komunikasi dan RPC: jenis komunikasi, message queuing dan broker, langkah RPC, marshaling, binding, semantik RPC, RPC asinkron, stream, serta perbandingan RPC dan messaging.
6. Naming dan Distributed Hash Table: name, address, binding, failover, DHT, consistent hashing, CAN, dan Chord dengan finger table.
7. Sinkronisasi Clock: drift, Cristian, Berkeley, NTP, Lamport clock, totally ordered multicast, vector clock, dan mutual exclusion.
8. Distributed File System: file service, NFS, AFS, GFS, HDFS, MapReduce, dan perbandingan keempat DFS.
9. Fault Tolerance dan Replikasi: istilah, model kegagalan, redundansi, primary/backup, passive dan active replication, view, dan two-phase commit.
10. Paxos: syarat konsensus, peran, dua fase, alasan safety, dan dueling proposer.
11. Raft: replicated state machine, state server dan term, leader election, replikasi log, leader completeness, dan aturan commit term berjalan.

## Prioritas

Prioritas berikut disusun dari 53 soal UAS bagian sistem terdistribusi pada enam naskah lama (2013/2014, 2015/2016, 2020/2021, 2021/2022, 2024/2025, dan 2025/2026). Setiap soal dihitung satu kali pada materi utamanya. Frekuensi ini adalah bukti historis, bukan prediksi soal berikutnya, sehingga materi berprioritas rendah tetap perlu dibaca sekilas.

| Materi | Soal (porsi) | Tahun muncul | Soal 2024–2026 | Tingkat |
| --- | --- | --- | --- | --- |
| Sinkronisasi Clock | 11 (20,8%) | 6 dari 6 | 2 | 1 |
| Distributed File System | 8 (15,1%) | 6 dari 6 | 2 | 1 |
| Paxos dan Raft | 8 (15,1%) | 5 dari 6 | 2 | 1 |
| Model Sistem Terdistribusi | 5 (9,4%) | 4 dari 6 | 1, ditambah 2 sebagai bagian soal lain | 1 |
| Komunikasi dan RPC | 5 (9,4%) | 4 dari 6 | 2 | 2 |
| Naming dan Distributed Hash Table | 5 (9,4%) | 4 dari 6 | 1 | 2 |
| Arsitektur Sistem Terdistribusi | 4 (7,5%) | 3 dari 6 | 1 | 2 |
| Pengantar Sistem Terdistribusi | 5 (9,4%) | 3 dari 6 | 0 | 3 |
| Fault Tolerance dan Replikasi | 2 (3,8%) | 2 dari 6 | 0 | 3 |

Empat materi berprioritas 1 menyumbang 32 dari 53 soal (60,4%) dan muncul di setiap naskah. Sinkronisasi Clock didominasi hitungan (8 dari 11 soal), Distributed File System didominasi esai dan studi kasus, sedangkan Pengantar, Arsitektur, dan Fault Tolerance kebanyakan berupa pilihan ganda pada naskah 2020/2021 dan 2021/2022. Pola dua naskah terakhir juga konsisten: setiap naskah berisi 5–6 soal esai tanpa pilihan ganda, dan selalu memuat satu hitungan NTP, satu studi kasus pemilihan DFS, satu soal konsensus, dan satu soal CAP, baik berdiri sendiri maupun sebagai bagian studi kasus.

### Prioritas 1: kuasai sampai dapat mengerjakan tanpa catatan

1. Sinkronisasi Clock. Hafalkan rumus NTP untuk round-trip delay $d$ dan offset $\theta$ serta koreksi $T_4 + \theta$, karena NTP keluar pada dua naskah terakhir berturut-turut. Setelah itu latih Cristian beserta galatnya, Berkeley dengan outlier, lalu perhitungan dan perbandingan vector clock. Lamport clock dan mutual exclusion cukup dipahami konsepnya. Demo Sinkronisasi Clock di Laboratorium dapat dipakai untuk mengecek hitungan.
2. Distributed File System. Kuasai tabel perbandingan NFS, AFS, GFS, dan HDFS, lalu latih menjawab studi kasus dengan pola tetap: pilih satu DFS, beri tiga alasan dari mekanisme (whole-file caching dan callback promise, chunk besar dan replikasi, atau validasi cache), dan jelaskan mengapa pilihan lain kurang cocok. Delayed write NFS, design goal GFS, dan letak cache pada setiap DFS adalah sumber soal pendek yang berulang.
3. Paxos dan Raft. Pada Paxos, pahami dua fase, aturan wajib mengadopsi nilai ber-accepted_ID tertinggi, dan jawaban "liveness dikorbankan, safety dijaga". Pada Raft, kuasai state follower, candidate, dan leader, aturan commit mayoritas, serta pembatasan pemilihan berdasarkan $\langle lastTerm, lastIndex \rangle$, karena soal terbaru meminta analisis log tiga node. Demo Paxos dan demo Raft membantu menelusuri skenario.
4. Model Sistem Terdistribusi. Fokus pada teorema CAP, terutama memilih CP atau AP saat partition beserta konsekuensinya, lalu safety dan liveness, FLP, serta perbedaan synchronous dan asynchronous system. Consistency model cukup sampai urutan kekuatannya dan causal consistency.

### Prioritas 2: pahami mekanisme dan latih soal lama

1. Komunikasi dan RPC. Kuasai peran client stub dan server stub, sepuluh langkah RPC, marshaling, semantik at least once dan at most once, serta tabel perbandingan RPC dan messaging; keduanya muncul pada 2024/2025.
2. Naming dan Distributed Hash Table. Latih finger table dan lookup Chord serta penentuan zone CAN dari peta slide, karena hitungannya pasti benar atau salah. Pada soal terbaru, bagian yang ditanyakan adalah nama logis, replika, dan failover.
3. Arsitektur Sistem Terdistribusi. Fokus pada prinsip P2P, kriteria dan peran superpeer, serta stateless dan stateful server.

### Prioritas 3: baca sekilas

1. Pengantar Sistem Terdistribusi. Cukup hafalkan delapan fallacies beserta contoh kesalahannya dan tujuh jenis transparency; soalnya berupa pilihan ganda dan belum muncul lagi sejak 2021/2022.
2. Fault Tolerance dan Replikasi. Cukup pahami primary/backup, passive dan active replication, sifat view pada group communication, dan alasan 2PC dapat terblok; bagian ini juga menjadi dasar materi Paxos.

Urutan belajar yang hemat waktu adalah Sinkronisasi Clock, Distributed File System, Model Sistem Terdistribusi (CAP), Paxos, Raft, Komunikasi dan RPC, Naming, Arsitektur, lalu kedua materi prioritas 3. Setelah setiap materi, kerjakan bagian Latihan yang bersesuaian di Peta Soal sebelum membuka jawabannya.

## Knowledge graph

![Hubungan prasyarat antarmateri pada folder ini](diagrams/knowledge-graph.svg)
