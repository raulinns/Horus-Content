---
title: Galeri
---

## Alur WAL antarkomponen

![Alur WAL antarkomponen untuk satu perubahan data](diagrams/alur-wal-antarkomponen.svg)

Rekonstruksi berdasarkan Spesifikasi Tugas Besar IF3140 2026, halaman 4 sampai 5 dan bagian 5.3.1, serta kontrak `IConcurrencyControlManager` dan `IFailureRecoveryManager` pada repositori SQLike; bukan gambar asli spesifikasi.

## Alur crash recovery

![Alur crash recovery dari pembacaan log sampai server siap](diagrams/keputusan-crash-recovery.svg)

Rekonstruksi berdasarkan Spesifikasi Tugas Besar IF3140 2026, bagian 6.5, serta kelas `RecoveryManager` dan `RecoveryAnalyzer` pada repositori SQLike; bukan gambar asli spesifikasi.
