---
title: Laboratorium
---

Laboratorium berisi demo interaktif yang berjalan mandiri di browser tanpa koneksi internet. Demo memakai data buatan dan model yang disederhanakan, sehingga membantu eksplorasi tetapi tidak membuktikan penguasaan materi.

| Demo | Deskripsi singkat |
| --- | --- |
| [sqlike-recovery.js](demos/sqlike-recovery.js) | Simulator WAL, buffer, disk, dan crash recovery dengan urutan yang sama seperti `RecoveryManager` SQLike |

## Failure Recovery Manager - Recovery FRM SQLike

Simulator ini menjalankan schedule transaksi pada fixture driver FRM, menampilkan isi WAL serta nilai record di buffer dan di disk, lalu memperagakan crash recovery langkah demi langkah. Empat preset pertama meniru skenario crash driver, dan hasil akhirnya sudah dicocokkan dengan log serta data skenario driver asli. Gunakan preset `uncommitted-flushed` untuk melihat undo akibat steal, `committed-not-flushed` untuk redo akibat no-force, `aborted-and-committed` untuk undo ulang transaksi yang sudah memiliki ABORT, dan `checkpoint-recovery` untuk titik awal recovery dari checkpoint.
