---
title: Laboratorium
---

Laboratorium berisi demo interaktif yang berjalan mandiri di browser tanpa koneksi internet. Demo memakai data buatan dan model yang disederhanakan, sehingga membantu eksplorasi tetapi tidak membuktikan penguasaan materi.

| Nama file | Deskripsi singkat |
| --- | --- |
| [timestamp-ordering.js](demos/timestamp-ordering.js) | Menelusuri timestamp ordering dan Thomas' Write Rule dari schedule dan timestamp yang dapat diubah. |
| [validation-protocol.js](demos/validation-protocol.js) | Menghitung StartTS, ValidationTS, read set, dan write set, lalu menjalankan validation test. |
| [multiversion-timestamp.js](demos/multiversion-timestamp.js) | Menelusuri pemilihan versi, versi baru, dan rollback pada multiversion timestamp ordering. |
| [snapshot-isolation.js](demos/snapshot-isolation.js) | Menelusuri snapshot read, write lokal, dan first-committer-wins pada snapshot isolation. |
| [log-recovery.js](demos/log-recovery.js) | Membangun log immediate modification dari schedule, lalu menjalankan redo phase dan undo phase setelah crash. |

## Timestamp-Based Protocol - Timestamp Ordering

Pilih preset soal atau tulis schedule sendiri, pilih protokol, lalu telusuri perubahan R-timestamp, W-timestamp, dan schedule akhir setelah rollback.

## Validation-Based Protocol - Validation

Masukkan schedule yang setiap transaksinya diakhiri commit, lalu periksa kondisi validation test yang terpenuhi untuk setiap pasangan transaksi.

## Multiversion - Multiversion Timestamp Ordering

Masukkan schedule dan timestamp, lalu amati versi yang dibaca setiap transaksi, versi baru yang dibuat, dan transaksi yang di-rollback.

## Snapshot Isolation - Snapshot Isolation

Masukkan schedule, lalu amati nilai yang dibaca dari snapshot, versi yang dibuat saat commit, dan transaksi yang abort karena bukan first committer.

## Recovery System - Log dan Recovery

Tulis schedule dengan commit, abort, dan checkpoint; crash dianggap terjadi setelah operasi terakhir. Demo menampilkan isi log, perubahan undo-list, dan log final.
