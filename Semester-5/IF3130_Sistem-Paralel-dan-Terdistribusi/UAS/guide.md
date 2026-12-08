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

1. Pengantar Sistem Terdistribusi: definisi, tujuan dan SLA, Two Generals dan Byzantine Generals, transparency, openness, scalability, dan fallacies.
2. Model Sistem Terdistribusi: model node, kegagalan, komunikasi, dan timing; logical clock; safety dan liveness; FLP; CAP; consistency model.
3. Arsitektur Sistem Terdistribusi: architecture style, client-server, multi-tier, service-based, event-driven, P2P, superpeer, dan BitTorrent.
4. Komunikasi dan RPC: jenis komunikasi, message queuing dan broker, langkah RPC, marshaling, binding, semantik RPC, RPC asinkron, stream, serta perbandingan RPC dan messaging.
5. Naming dan Distributed Hash Table: name, address, binding, failover, DHT, consistent hashing, CAN, dan Chord dengan finger table.
6. Sinkronisasi Clock: drift, Cristian, Berkeley, NTP, Lamport clock, totally ordered multicast, vector clock, dan mutual exclusion.
7. Distributed File System: file service, NFS, AFS, GFS, HDFS, MapReduce, dan perbandingan keempat DFS.
8. Fault Tolerance dan Replikasi: istilah, model kegagalan, redundansi, primary/backup, passive dan active replication, view, dan two-phase commit.
9. Paxos: syarat konsensus, peran, dua fase, alasan safety, dan dueling proposer.
10. Raft: replicated state machine, state server dan term, leader election, replikasi log, leader completeness, dan aturan commit term berjalan.

## Knowledge graph

![Hubungan prasyarat antarmateri pada folder ini](diagrams/knowledge-graph.svg)
