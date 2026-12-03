---
title: Panduan
---

## Identitas mata kuliah

| Atribut | Keterangan |
| --- | --- |
| Kode | IF3140 |
| Mata kuliah | Sistem Basis Data |
| Beban | 3 SKS |
| Semester | Semester I 2026/2027 |
| Dosen | Tricya Esterina Widagdo, S.T., M.Sc.; Latifa Dwiyanti, S.T., M.T., Ph.D.; Dr. Maya Nabila, S.Si., M.Si. |
| Kegiatan | Demonstrasi tugas besar mDBMS SQLike, komponen Failure Recovery Manager |

## Ringkasan

Catatan ini menyiapkan demonstrasi Failure Recovery Manager (FRM) pada mDBMS SQLike. FRM menjamin dua sifat ACID, yaitu atomicity dan durability, melalui write-ahead log, rollback, checkpoint, pemulihan historis, dan crash recovery. Karena FRM tidak pernah dipanggil langsung oleh pengguna, catatan ini dimulai dari gambaran besar lima komponen mDBMS dan kontrak antarkomponen, lalu membahas konsep FRM sesuai implementasi, dan diakhiri dengan skenario demonstrasi yang sudah dijalankan dan diverifikasi.

## Outline

1. Arsitektur mDBMS: peran QP, QO, SM, CCM, dan FRM, alur satu perubahan data, kontrak `IFailureRecoveryManager` dan `IWalDurability`, serta urutan startup.
2. Failure Recovery Manager: WAL dan LSN, catatan peristiwa transaksi, rollback dengan compensation record, checkpoint, pemulihan historis, dan crash recovery.
3. Skenario Demonstrasi: persiapan, driver FRM, demonstrasi end-to-end melalui CLI Query Processor, uji ketahanan log, dan pemetaan acceptance criteria.

## Knowledge graph

![Hubungan prasyarat antarmateri pada folder ini](diagrams/knowledge-graph.svg)

## Prioritas

Kuasai lebih dahulu tiga gagasan yang menjadi dasar seluruh fitur: aturan WAL, perbedaan redo dan undo, dan alasan undo dijalankan sebelum redo pada implementasi ini. Setelah itu, latih skenario crash end-to-end sampai lancar, karena skenario itu membuktikan FR-01, FR-02, FR-07, dan FR-08 sekaligus.
