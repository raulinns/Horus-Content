---
title: Galeri
---

## Tiga fase validation-based protocol

![Tiga fase validation-based protocol dengan StartTS, ValidationTS, dan FinishTS](diagrams/validation-phases.svg)

Rekonstruksi berdasarkan 10c-Concurrency-Control.pdf, halaman 15–16; bukan gambar asli slide.

## Algoritme recovery setelah crash

![Alur redo phase dan undo phase pada algoritme recovery](diagrams/recovery-algorithm.svg)

Rekonstruksi berdasarkan 11-Recovery-System.pdf, halaman 25–26; bukan gambar asli slide.

## Authorization-grant graph

![Authorization-grant graph dengan DBA sebagai root dan pengguna U1 sampai U5](diagrams/authorization-grant-graph.svg)

Rekonstruksi berdasarkan Silberschatz-DSC7-Kutipan-UAS.pdf, halaman 7 (Gambar 4.11 buku); bukan gambar asli.

## Parallel database architecture

![Empat parallel database architecture: shared memory, shared disk, shared nothing, dan hierarchical](diagrams/parallel-architectures.svg)

Rekonstruksi berdasarkan 13-Database-Architecture.pdf, halaman 28; bukan gambar asli slide.

## Spektrum latency

![Spektrum latency dari batch processing sampai real-time synchronous processing](diagrams/latency-spectrum.svg)

Rekonstruksi berdasarkan 14-Data-Integration-and-Interoperability.pdf, halaman 21; bukan gambar asli slide.

## Interaction model

![Tiga interaction model: point-to-point, hub-and-spoke, dan publish-and-subscribe](diagrams/interaction-models.svg)

Rekonstruksi berdasarkan 14-Data-Integration-and-Interoperability.pdf, halaman 29–31; bukan gambar asli slide.

## Operating model data governance

![Tiga operating model data governance: centralized, replicated, dan federated](diagrams/governance-operating-models.svg)

Rekonstruksi berdasarkan 15b-Data-Governance.pdf, halaman 16–18, dan 15c-Data-Management-and-Data-Governance.pdf, halaman 24; bukan gambar asli slide.

## Aturan timestamp-ordering protocol

![Diagram keputusan aturan read dan write pada timestamp-ordering protocol serta Thomas' Write Rule](diagrams/tso-rules.svg)

Diagram penulis berdasarkan 10c-Concurrency-Control.pdf, halaman 4–6 dan 11; bukan gambar asli slide.

## Dua kondisi validation test

![Dua kondisi validation test pada garis waktu transaksi Ti dan Tj](diagrams/validation-test.svg)

Diagram penulis berdasarkan 10c-Concurrency-Control.pdf, halaman 17; bukan gambar asli slide.

## Pemilihan versi pada MVTO

![Pemilihan versi item Y pada multiversion timestamp ordering](diagrams/mvto-versions.svg)

Diagram penulis berdasarkan 10d-Concurrency-Control.pdf, halaman 4–6, dan soal UAS 2017/2018 nomor 1b; bukan gambar asli slide.

## Snapshot isolation dan first-committer-wins

![Garis waktu snapshot isolation dengan T1, T2, dan T3 serta rollback T2 oleh first-committer-wins](diagrams/snapshot-isolation.svg)

Rekonstruksi berdasarkan 10d-Concurrency-Control.pdf, halaman 12–13; bukan gambar asli slide.

## Write skew

![Write skew: dua transaksi dengan write set berbeda sama-sama commit dan menghasilkan keadaan yang tidak serializable](diagrams/write-skew.svg)

Diagram penulis berdasarkan 10d-Concurrency-Control.pdf, halaman 15–16; bukan gambar asli slide.

## Phantom dan index locking

![Phantom pada tuple lock dan pencegahannya dengan index locking](diagrams/phantom-index-locking.svg)

Diagram penulis berdasarkan 10d-Concurrency-Control.pdf, halaman 22–26; bukan gambar asli slide.

## Akses data dan jenis storage

![Perpindahan data antara work area, buffer, dan disk melalui read, write, input, dan output](diagrams/storage-access.svg)

Rekonstruksi berdasarkan 11-Recovery-System.pdf, halaman 7 dan 10; bukan gambar asli slide.

## Undo dan redo pada tiga waktu crash

![Undo dan redo untuk tiga waktu crash pada log T0 dan T1](diagrams/undo-redo-crash.svg)

Rekonstruksi berdasarkan 11-Recovery-System.pdf, halaman 18; bukan gambar asli slide.

## Klasifikasi transaksi terhadap checkpoint

![Klasifikasi transaksi T1 sampai T4 terhadap checkpoint dan system failure](diagrams/checkpoint-classification.svg)

Rekonstruksi berdasarkan 11-Recovery-System.pdf, halaman 21; bukan gambar asli slide.

## Penelusuran algoritme recovery

![Penelusuran redo phase dan undo phase pada contoh slide 11 halaman 27](diagrams/recovery-trace.svg)

Diagram penulis berdasarkan 11-Recovery-System.pdf, halaman 24–27; bukan gambar asli slide.

## Kebijakan buffer dan write-ahead logging

![Matriks kebijakan force dan steal, langkah output blok dengan WAL, dan contoh dengan serta tanpa WAL](diagrams/buffer-wal.svg)

Diagram penulis berdasarkan 11-Recovery-System.pdf, halaman 28–31, dan buku Silberschatz bagian 19.5; bukan gambar asli slide.

## Shadow paging

![Shadow page table dan current page table setelah write ke page 4](diagrams/shadow-paging.svg)

Rekonstruksi berdasarkan 11-Recovery-System.pdf, halaman 32–36; bukan gambar asli slide.

## Remote backup system

![Remote backup system dan titik commit pada one-safe, two-very-safe, dan two-safe](diagrams/remote-backup.svg)

Diagram penulis berdasarkan 11-Recovery-System.pdf, halaman 39–43; bukan gambar asli slide.

## Struktur proses transaction server

![Struktur proses transaction server: user process, server process, shared memory, writer, checkpoint, process monitor, dan lock manager](diagrams/transaction-server-processes.svg)

Rekonstruksi berdasarkan 13-Database-Architecture.pdf, halaman 10–18; bukan gambar asli slide.

## Transaction server dan data server

![Transaction server mengirim request SQL dan hasil, sedangkan data server mengirim page atau item data ke client](diagrams/server-types.svg)

Diagram penulis berdasarkan 13-Database-Architecture.pdf, halaman 9–11 dan 19–21; bukan gambar asli slide.

## Speedup dan scaleup

![Grafik linear dan sublinear speedup serta linear dan sublinear scaleup](diagrams/speedup-scaleup.svg)

Rekonstruksi berdasarkan 13-Database-Architecture.pdf, halaman 23–24; bukan gambar asli slide.

## Interconnection network

![Interconnection network bus, mesh 3 kali 3, dan hypercube tiga dimensi](diagrams/interconnection-networks.svg)

Rekonstruksi berdasarkan 13-Database-Architecture.pdf, halaman 27; bukan gambar asli slide.

## Distributed database dan two-phase commit

![Site distributed database dengan local dan global transaction serta dua fase two-phase commit](diagrams/distributed-2pc.svg)

Diagram penulis berdasarkan 13-Database-Architecture.pdf, halaman 33–37; bukan gambar asli slide.

## DII pada data warehouse

![Alur DII dari operational system dan external data melalui ODS dan data warehouse ke data mart](diagrams/dw-pipeline.svg)

Rekonstruksi berdasarkan 14-Data-Integration-and-Interoperability.pdf, halaman 5; bukan gambar asli slide.

## ETL dan ELT

![Urutan proses ETL dengan staging datastore dan ELT dengan transformasi di target datastore](diagrams/etl-elt.svg)

Rekonstruksi berdasarkan 14-Data-Integration-and-Interoperability.pdf, halaman 8–11 dan 18; bukan gambar asli slide.

## Paralelisme ETL

![Data, pipeline, dan component parallelism pada ETL](diagrams/etl-parallelism.svg)

Diagram penulis berdasarkan 14-Data-Integration-and-Interoperability.pdf, halaman 16; bukan gambar asli slide.

## Application coupling dan ESB

![Tight coupling, loose coupling melalui service, dan enterprise service bus](diagrams/coupling-esb.svg)

Rekonstruksi berdasarkan 14-Data-Integration-and-Interoperability.pdf, halaman 32 dan 35; bukan gambar asli slide.

## Complex event processing

![Alur complex event processing dari event source ke event processor lalu ke event consumer](diagrams/cep-flow.svg)

Rekonstruksi berdasarkan 14-Data-Integration-and-Interoperability.pdf, halaman 38–39; bukan gambar asli slide.

## DAMA Wheel

![DAMA Wheel dengan Data Governance di pusat dan sepuluh knowledge area di sekelilingnya](diagrams/dama-wheel.svg)

Rekonstruksi berdasarkan 15a-Data-Management.pdf, halaman 20, dan 15c-Data-Management-and-Data-Governance.pdf, halaman 17; bukan gambar asli slide.

## DAMA Pyramid

![DAMA Pyramid Aiken dari fase 1 di dasar sampai fase 4 di puncak](diagrams/dama-pyramid.svg)

Rekonstruksi berdasarkan 15a-Data-Management.pdf, halaman 23, dan 15c-Data-Management-and-Data-Governance.pdf, halaman 20; bukan gambar asli slide.

## Organisasi data governance

![Organisasi data governance: sisi Chief Data Officer dan sisi Chief Information Officer](diagrams/governance-organization.svg)

Diagram penulis berdasarkan 15b-Data-Governance.pdf, halaman 14–17; bukan gambar asli slide.

## Siklus hidup data

![Siklus hidup data dari Plan sampai Enhance, dengan Dispose sebagai akhir data](diagrams/data-lifecycle.svg)

Rekonstruksi berdasarkan 15c-Data-Management-and-Data-Governance.pdf, halaman 16; bukan gambar asli slide.

## Level data governance maturity

![Lima level IBM Data Governance Maturity Model dari Initial sampai Optimizing](diagrams/maturity-levels.svg)

Diagram penulis berdasarkan 15b-Data-Governance.pdf, halaman 25–26 dan 36; bukan gambar asli slide.
