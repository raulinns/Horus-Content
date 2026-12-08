---
title: Galeri
---

## Sistem terdistribusi sebagai lapisan middleware

![Empat komputer dengan sistem operasi lokal masing-masing, disatukan oleh lapisan middleware tempat aplikasi berjalan](diagrams/middleware-layer.svg)

Rekonstruksi berdasarkan 10-Pengantar-Sistem-Terdistribusi.pdf, halaman 26; bukan gambar asli slide.

## Two Generals dan Byzantine Generals

![Rantai konfirmasi Two Generals Problem dan voting lima jenderal Byzantine dengan satu pengkhianat](diagrams/generals-problems.svg)

Diagram penulis berdasarkan 10-Pengantar-Sistem-Terdistribusi.pdf, halaman 17–21; bukan gambar asli slide.

## Dimensi dan teknik skalabilitas

![Tiga dimensi skalabilitas dan tiga teknik untuk mencapainya](diagrams/scalability.svg)

Diagram penulis berdasarkan 10-Pengantar-Sistem-Terdistribusi.pdf, halaman 31–32; bukan gambar asli slide.

## Ambiguitas kegagalan dan failure detection

![Tiga kemungkinan penyebab tidak adanya balasan, serta false positive dan false negative pada failure detection berbasis timeout](diagrams/failure-detection.svg)

Rekonstruksi berdasarkan 11-Model-Sistem-Terdistribusi.pdf, halaman 9–10; bukan gambar asli slide.

## Relasi happened-before dan logical clock

![Tiga proses dengan event a sampai f dan nilai logical clock masing-masing](diagrams/happened-before.svg)

Diagram penulis berdasarkan 11-Model-Sistem-Terdistribusi.pdf, halaman 11–12; bukan gambar asli slide.

## Teorema CAP

![Segitiga teorema CAP dengan contoh sistem CA, CP, dan AP serta pilihan saat partition](diagrams/cap-theorem.svg)

Diagram penulis berdasarkan 11-Model-Sistem-Terdistribusi.pdf, halaman 20–25; bukan gambar asli slide.

## Spektrum consistency model

![Spektrum consistency model dari linearizable sampai eventual, dan client-centric consistency](diagrams/consistency-models.svg)

Diagram penulis berdasarkan 11-Model-Sistem-Terdistribusi.pdf, halaman 27–31; bukan gambar asli slide.

## Linearizable dan sequential consistency

![Eksekusi yang sequential tetapi tidak linearizable karena read pada node C tidak melihat write yang sudah selesai](diagrams/linearizable-sequential.svg)

Rekonstruksi berdasarkan 11-Model-Sistem-Terdistribusi.pdf, halaman 29; bukan gambar asli slide.

## Empat architecture style

![Empat architecture style: layered, object-based, publish/subscribe, dan shared data space](diagrams/architecture-styles.svg)

Rekonstruksi berdasarkan 12-Arsitektur-Sistem-Terdistribusi.pdf, halaman 10–11; bukan gambar asli slide.

## Pembagian layer antara client dan server

![Lima variasi pembagian user interface, application, dan database antara client dan server](diagrams/multitier-splits.svg)

Rekonstruksi berdasarkan 12-Arsitektur-Sistem-Terdistribusi.pdf, halaman 15; bukan gambar asli slide.

## Waktu respons komunikasi sinkron dan asinkron

![Producer sinkron menunggu 3100 ms, sedangkan producer asinkron selesai dalam 25 ms](diagrams/sync-async-event.svg)

Rekonstruksi berdasarkan 12-Arsitektur-Sistem-Terdistribusi.pdf, halaman 23; bukan gambar asli slide.

## Overlay peer-to-peer

![Structured ring 16 posisi, unstructured random graph, dan superpeer network](diagrams/p2p-overlays.svg)

Rekonstruksi berdasarkan 12-Arsitektur-Sistem-Terdistribusi.pdf, halaman 25–29; bukan gambar asli slide.

## Arsitektur hybrid BitTorrent

![Alur lookup BitTorrent dari web server, file server, dan tracker sampai swarm](diagrams/bittorrent.svg)

Rekonstruksi berdasarkan 12-Arsitektur-Sistem-Terdistribusi.pdf, halaman 31; bukan gambar asli slide.

## Jenis komunikasi dan titik sinkronisasi

![Jenis komunikasi transient dan persistent serta tiga titik sinkronisasi sender](diagrams/communication-types.svg)

Diagram penulis berdasarkan 13-Komunikasi.pdf, halaman 5–7; bukan gambar asli slide.

## Sender dan receiver pada message queuing

![Empat kombinasi sender dan receiver aktif atau pasif pada message queuing](diagrams/queue-coupling.svg)

Rekonstruksi berdasarkan 13-Komunikasi.pdf, halaman 13; bukan gambar asli slide.

## Message queue dan message broker

![Message queue dan message broker antara sender dan receiver](diagrams/messaging-broker.svg)

Diagram penulis berdasarkan 13-Komunikasi.pdf, halaman 13–16; bukan gambar asli slide.

## Sepuluh langkah RPC

![Sepuluh langkah remote procedure call antara client, stub, dan OS](diagrams/rpc-steps.svg)

Rekonstruksi berdasarkan 13-Komunikasi.pdf, halaman 21; bukan gambar asli slide.

## Binding pada DCE dan ONC RPC

![Lima langkah binding DCE dan binding melalui portmapper pada ONC RPC](diagrams/rpc-binding.svg)

Rekonstruksi berdasarkan 13-Komunikasi.pdf, halaman 29; 14-RPC-dan-Komunikasi.pdf, halaman 39–40; bukan gambar asli slide.

## RPC biasa, asynchronous, dan deferred synchronous

![Perbandingan RPC biasa, asynchronous RPC, dan deferred synchronous RPC pada garis waktu](diagrams/async-rpc.svg)

Rekonstruksi berdasarkan 13-Komunikasi.pdf, halaman 35–36; bukan gambar asli slide.

## Penambahan dan penghapusan node pada ring

![Ring 16 posisi: rentang key setiap node, penambahan node 6, dan penghapusan node 10](diagrams/chord-join-leave.svg)

Rekonstruksi berdasarkan 15-Naming.pdf, halaman 34, 37–38; bukan gambar asli slide.

## Peta CAN 12 node

![Peta CAN 12 node dari n0 sampai n11 pada ruang 1024 kali 1024 dengan rute routing n0, n4, n7, n9](diagrams/can-zones.svg)

Rekonstruksi berdasarkan 15-Naming.pdf, halaman 29–32; bukan gambar asli slide.

## Finger table Chord

![Ring Chord 5 bit dengan finger table node 1, 18, 20, dan 21, jalur lookup key 26 dari node 1, dan jalur lookup key 12 dari node 28](diagrams/chord-finger-table.svg)

Rekonstruksi berdasarkan 15-Naming.pdf, halaman 42–43; bukan gambar asli slide.

## Algoritma Cristian dan NTP

![Diagram waktu algoritma Cristian dan NTP beserta rumusnya](diagrams/cristian-ntp.svg)

Rekonstruksi berdasarkan 16-Clock-Synchronization.pdf, halaman 16–18, 28; bukan gambar asli slide.

## Algoritma Berkeley

![Tiga langkah algoritma Berkeley dengan master 3:00 dan slave 3:25 serta 2:50](diagrams/berkeley.svg)

Rekonstruksi berdasarkan 16-Clock-Synchronization.pdf, halaman 21–23; bukan gambar asli slide.

## Update replika dalam urutan berbeda

![Dua replika menerima update tambah 100 dan bunga 1 persen dalam urutan berbeda sehingga saldo akhirnya berbeda](diagrams/totally-ordered-multicast.svg)

Rekonstruksi berdasarkan 16-Clock-Synchronization.pdf, halaman 35–36; bukan gambar asli slide.

## Lamport clock dan vector clock

![Lamport clock dan vector clock pada tiga proses dengan dua pesan](diagrams/lamport-vector-clock.svg)

Diagram penulis berdasarkan 16-Clock-Synchronization.pdf, halaman 29–40; bukan gambar asli slide.

## Ricart–Agrawala

![Ricart–Agrawala dengan dua proses yang meminta resource hampir bersamaan](diagrams/ricart-agrawala.svg)

Diagram penulis untuk materi pelengkap mutual exclusion; tidak berasal dari slide kuliah.

## Arsitektur file service

![Arsitektur file service: client module memanggil directory service dan flat file service melalui RPC](diagrams/file-service-architecture.svg)

Rekonstruksi berdasarkan 17-Distributed-File-Systems.pdf, halaman 9; bukan gambar asli slide.

## Arsitektur NFS

![Arsitektur NFS dengan VFS di client dan server serta protokol NFS di atas RPC](diagrams/nfs-architecture.svg)

Rekonstruksi berdasarkan 17-Distributed-File-Systems.pdf, halaman 14; bukan gambar asli slide.

## Validasi cache client NFS

![Alur validasi entri cache client NFS dengan freshness interval dan getattr](diagrams/nfs-cache-validation.svg)

Diagram penulis berdasarkan 17-Distributed-File-Systems.pdf, halaman 24; bukan gambar asli slide.

## Open dan close pada AFS

![Alur open, read, write, dan close pada AFS dengan callback promise](diagrams/afs-open-close.svg)

Rekonstruksi berdasarkan 17b-Andrew-File-System.pdf, halaman 5–8; bukan gambar asli slide.

## Arsitektur dan alur write GFS

![Arsitektur GFS dengan master, primary, dan secondary serta alur write tujuh langkah](diagrams/gfs-architecture.svg)

Rekonstruksi berdasarkan 17c-Google-File-System.pdf, halaman 8, 17–20; bukan gambar asli slide.

## Alur write HDFS

![Alur write HDFS dengan pipeline tiga datanode dan acknowledgement yang mengalir balik](diagrams/hdfs-write.svg)

Rekonstruksi berdasarkan 17c-Google-File-System.pdf, halaman 29; bukan gambar asli slide.

## Replikasi primary/backup

![Replikasi primary/backup dengan varian asinkron dan sinkron serta skenario split-brain](diagrams/primary-backup.svg)

Rekonstruksi berdasarkan 18a-Fault-Tolerant-dan-Consensus.pdf, halaman 9–12; bukan gambar asli slide.

## Passive dan active replication

![Passive replication dengan primary RM dan backup, serta active replication dengan totally ordered multicast ke semua RM](diagrams/active-passive-replication.svg)

Diagram penulis untuk materi pelengkap view dan active/passive replication; tidak berasal dari slide kuliah.

## Two-phase commit

![Two-phase commit dengan fase prepare dan fase decision](diagrams/two-phase-commit.svg)

Diagram penulis berdasarkan 18a-Fault-Tolerant-dan-Consensus.pdf, halaman 15; bukan gambar asli slide.

## Dua fase Paxos

![Dua fase Paxos: prepare dan promise lalu accept dan accepted](diagrams/paxos-phases.svg)

Diagram penulis berdasarkan 18a-Fault-Tolerant-dan-Consensus.pdf, halaman 22–35; bukan gambar asli slide.

## Proposer kedua mengadopsi nilai

![Lima acceptor pada contoh slide: proposal 1 dengan nilai v diterima mayoritas, lalu proposal 42 wajib memakai v](diagrams/paxos-adopt.svg)

Rekonstruksi berdasarkan 18a-Fault-Tolerant-dan-Consensus.pdf, halaman 30–32; 18c-Paxos.pdf, halaman 25–27; bukan gambar asli slide.

## Dueling proposer

![Dua proposer saling menimpa: setiap prepare bernomor lebih besar membatalkan accept proposer lain](diagrams/paxos-dueling.svg)

Diagram penulis berdasarkan 18a-Fault-Tolerant-dan-Consensus.pdf, halaman 40–41; bukan gambar asli slide.

## State server Raft

![State server Raft: follower, candidate, leader](diagrams/raft-states.svg)

Rekonstruksi berdasarkan 18b-Raft-Consensus.pdf, halaman 6–9; bukan gambar asli slide.

## Struktur log Raft

![Log leader term 3 dan empat follower: entri 1 sampai 8 committed karena tersimpan di mayoritas server](diagrams/raft-log.svg)

Rekonstruksi berdasarkan 18b-Raft-Consensus.pdf, halaman 11; bukan gambar asli slide.

## Pemilihan leader term 4

![Pemilihan leader term 4 pada lima server: hanya server dengan log yang cukup up to date yang dapat memperoleh mayoritas suara](diagrams/raft-election.svg)

Rekonstruksi berdasarkan 18b-Raft-Consensus.pdf, halaman 15; bukan gambar asli slide.

## Log tiga node pada soal Raft

![Log tiga node pada soal Raft UAS 2025/2026 dengan posisi commit index](diagrams/raft-soal-log.svg)

Rekonstruksi berdasarkan Bundel Soal Sistem Paralel dan Terdistribusi.pdf, halaman 57–58 (UAS 2025/2026 Q3); gambar soal dirangkum ulang, bukan salinan asli.
