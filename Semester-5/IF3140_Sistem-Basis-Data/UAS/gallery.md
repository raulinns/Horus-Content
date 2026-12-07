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
