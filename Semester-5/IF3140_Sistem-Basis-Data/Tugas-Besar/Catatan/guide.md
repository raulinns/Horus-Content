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

Catatan ini menyiapkan demonstrasi Failure Recovery Manager (FRM) pada mDBMS SQLike. FRM menjamin dua sifat ACID, yaitu atomicity dan durability, melalui write-ahead log, rollback, checkpoint, pemulihan historis, dan crash recovery. Karena FRM tidak pernah dipanggil langsung oleh pengguna, catatan ini dimulai dari gambaran besar lima komponen dan alur satu perintah INSERT, lalu membahas konsep FRM sesuai implementasi, memetakan kode dan pengujiannya, dan diakhiri dengan skenario demonstrasi yang sudah dijalankan ulang serta bank soal yang disesuaikan dengan kode.

## Outline

1. Arsitektur mDBMS: peran QP, QO, SM, CCM, dan FRM, alur INSERT dari CLI sampai disk, kontrak `IFailureRecoveryManager` dan `IWalDurability`, urutan startup, dan batas implementasi.
2. Failure Recovery Manager: steal dan no-force, WAL dan format berkasnya, peristiwa transaksi, rollback dengan COMPENSATION, checkpoint, pemulihan historis, dan crash recovery dibandingkan dengan ARIES.
3. Peta Kode dan Pengujian: letak setiap tanggung jawab di kode, titik integrasi di komponen lain, dan inventaris 104 unit test, 11 uji integrasi, serta 10 skenario driver.
4. Skenario Demonstrasi: rollback dan crash end-to-end dengan bukti berkas data di disk, checkpoint dan ketahanan log, driver FRM, cara menghadapi skenario dari asisten, dan pemetaan acceptance criteria.

## Knowledge graph

![Hubungan prasyarat antarmateri pada folder ini](diagrams/knowledge-graph.svg)

## Prioritas

Kuasai lebih dahulu tiga gagasan yang menjadi dasar seluruh fitur: steal dan no-force sebagai alasan adanya undo dan redo, aturan WAL beserta `force` pada setiap append, dan alasan undo dijalankan sebelum redo pada implementasi ini. Setelah itu, latih babak crash end-to-end sampai lancar, karena babak itu membuktikan FR-01, FR-02, FR-07, dan FR-08 sekaligus di depan asisten. Terakhir, jawab dengan suara keras semua pertanyaan bertanda bocoran pada Peta Soal, lalu gunakan simulator di Laboratorium untuk berlatih membaca urutan COMPENSATION, ABORT, undo, dan redo.
