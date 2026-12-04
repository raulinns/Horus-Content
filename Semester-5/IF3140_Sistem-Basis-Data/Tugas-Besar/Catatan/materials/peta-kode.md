---
title: Peta Kode dan Pengujian
---

## Cara membaca kode FRM

Asisten biasanya membuka kode sambil bertanya, sehingga yang perlu dikuasai bukan isi setiap baris, melainkan letak setiap tanggung jawab. Semua kode FRM berada di `failure-recovery/src/main/java/sqlike/frm/`, dan setiap subpaket dimiliki satu peran. Path pada halaman ini relatif terhadap folder tersebut, dan nomor baris mengacu ke commit `e9eb273` branch `main`.

| Subpaket | Peran | Isi utama |
| --- | --- | --- |
| (akar) | FR1 | `FailureRecoveryManager` (facade), `FrmConfig`, `FrmException`, `RecoveryState` |
| `log` | FR2 | `LogManager`, `LogRecord`, `LogType`, `LogRecordEncoder`, `WalFileIO`, `WalEpoch` |
| `rollback` | FR3 | `RollbackManager` |
| `checkpoint`, `pitr`, `maintenance` | FR4 | `CheckpointManager`, `CheckpointScheduler`, `SnapshotCatalog`, `PointInTimeRecovery`, `HistoricalRecoveryPlanner`, `MaintenanceService` |
| `recovery` | FR5 | `RecoveryManager`, `RecoveryAnalyzer`, `ChangeApplier` |
| `port`, `adapter` | FR1 | `SmPort`, `CcmPort`, `RollbackPort`, adapter ke SM dan CCM asli, `DeferredCcmPort` |
| `driver`, `mock` | FR1 | `FRMDriver`, skenario, `CrashSimulator`, `MockStorageManager`, `MockCCM` |

## Titik kode yang paling sering ditanyakan

Tabel berikut mengikuti urutan pertanyaan yang lazim, dari WAL sampai recovery. Setiap baris menyebut apa yang harus ditunjukkan ketika kode dibuka.

| Pertanyaan | Lokasi | Yang ditunjukkan |
| --- | --- | --- |
| Di mana log di-force? | `log/LogManager.java:401` (`append`) | `WalFileIO.write` lalu `channel.force(true)` sebelum catatan masuk memori dan LSN dikembalikan |
| Bagaimana LSN dibuat unik? | `log/LogManager.java:66` sampai `:132` | Semua method `synchronized`; LSN berikutnya adalah `lastLsn + 1` |
| Seperti apa format berkas? | `log/WalFileIO.java:21` (`frame`) | Panjang, komplemen panjang, CRC32, payload; batas 64 MiB di baris 12 |
| Bagaimana ekor terpotong dikenali? | `log/WalFileIO.java:41` (`read`) dan `:93` | Sisa byte kurang dari header atau payload berarti ekor terpotong, lalu berkas dipotong |
| Bagaimana kerusakan tengah ditolak? | `log/WalFileIO.java:75` | `Checksum mismatch at <offset>` |
| Bagaimana ABORT dijaga? | `log/LogManager.java:105` (`logAbort`) | Menolak bila ada perubahan tanpa COMPENSATION |
| Bagaimana COMPENSATION dibuat? | `log/LogManager.java:132` (`logCompensation`) | Hanya perubahan terbaru yang belum di-undo boleh dikompensasi |
| Apa yang dipanggil SM? | `log/LogManager.java:193` (`ensureDurable`) | Cukup memvalidasi LSN karena semua catatan sudah di-force |
| Di mana status FRM dijaga? | `FailureRecoveryManager.java:443` (`requireReady`) dan `:380` (`failStop`) | `NOT_STARTED`, `RUNNING`, `READY`, `FAILED` |
| Bagaimana COMMIT gagal ditangani? | `FailureRecoveryManager.java:147` (`logCommit`) | Fail-stop dan `isCommitUnknown` |
| Bagaimana rollback berjalan? | `rollback/RollbackManager.java:74` (`undoTxChanges`) | Baca mundur, COMPENSATION, `ensureDurable`, lalu `writeAt` before-image |
| Bagaimana recovery berjalan? | `recovery/RecoveryManager.java:27` (`recover`) | Fase baca, analisis, undo (baris 38), redo (baris 62), finalisasi, flush (baris 78) |
| Bagaimana titik awal recovery dipilih? | `recovery/RecoveryAnalyzer.java:96` | Checkpoint terakhir, `startLsn = flushedThroughLSN + 1` |
| Bagaimana daftar undo dan redo disusun? | `recovery/RecoveryAnalyzer.java:121` | Redo naik menurut LSN, undo turun menurut LSN |
| Bagaimana checkpoint berjalan? | `checkpoint/CheckpointManager.java:49` dan `:68` | Pause, tunggu, `ensureDurable`, `flushAll`, snapshot, CHECKPOINT, resume di `finally` |
| Di mana interval checkpoint? | `FrmConfig.java:19` dan `checkpoint/CheckpointScheduler.java:36` | 60 detik, `scheduleWithFixedDelay` |
| Bagaimana target PITR dihitung? | `pitr/HistoricalRecoveryPlanner.java:74` | Target waktu ke LSN terakhir yang tidak melewati waktu; target transaksi ke LSN COMMIT |
| Bagaimana PITR memulihkan? | `pitr/PointInTimeRecovery.java:144` (`restore`) | Restore snapshot, replay, flush, pisahkan riwayat, checkpoint |
| Bagaimana crash disimulasikan? | `driver/CrashSimulator.java:162` | `process.destroyForcibly()` pada JVM anak |

## Titik integrasi di komponen lain

FRM hanya dapat dibuktikan bersama komponen lain, sehingga beberapa titik di luar folder FRM juga perlu dihafal. Path berikut relatif terhadap root repositori `Tubes`.

| Komponen | Lokasi | Peran bagi FRM |
| --- | --- | --- |
| QP | `query-processor/.../MutationCoordinator.java:62` dan `:67` | INSERT memesan RID melalui `reserveInsert` sebelum log ditulis |
| QP | `query-processor/.../MutationCoordinator.java:118` sampai `:125` | Izin dan LSN dari CCM lebih dahulu, baru `storage.applyChange` |
| QP | `query-processor/.../QueryProcessor.java:205` dan `:210` | `recover()` lalu `initAfterRecovery(lastTxId)` |
| QP | `query-processor/.../QpServerMain.java:273` | FRM dibuat dengan `<data>/wal/wal.log` |
| QP | `query-processor/.../QpServerMain.java:362` | Snapshot server hanya `flushAll` dan label waktu |
| CCM | `concurrency-control/.../ConcurrencyControlManager.java:71` | `logBegin` saat `beginTransaction` |
| CCM | `concurrency-control/.../ConcurrencyControlManager.java:104` | `logWrite` hanya setelah protokol memberi izin |
| CCM | `concurrency-control/.../ConcurrencyControlManager.java:195` | `logCommit` sebelum status COMMITTED |
| CCM | `concurrency-control/.../ConcurrencyControlManager.java:306` | `rollbackThenLogAbort` sebelum lock dilepas |
| SM | `storage-manager/.../BufferPoolManager.java:129` dan `:150` | `ensureDurable(pageLSN)` sebelum `flushAll` dan sebelum satu halaman ditulis |

## Inventaris pengujian

Seluruh pengujian FRM bukan JUnit, sehingga `mvn test` hanya mengompilasi kode uji. Setiap kelas uji memiliki method `main` dan dijalankan langsung dengan `java` atau skrip. Pada 4 Desember 2026, semua pengujian berikut lulus.

| Pengujian | Jumlah | Fokus | Cara menjalankan |
| --- | --- | --- | --- |
| `FRMDriver` | 10 skenario | FR-01 sampai FR-09 dengan crash nyata | `bash failure-recovery/run-driver.sh` |
| `WalTests` (FR2) | 13 | LSN, format, restart, checksum, ekor terpotong, transaksi bersamaan | `bash failure-recovery/run-log-tests.sh` |
| `RollbackTests` (FR3) | 12 | Urutan terbalik, COMPENSATION, permintaan ulang, transaksi committed dan tak dikenal | `java ... sqlike.frm.RollbackTests` |
| `MaintenanceTests` (FR4) | 18 | Checkpoint, timeout, PITR waktu dan transaksi, penanda PITR | `bash failure-recovery/run-maintenance-tests.sh` |
| `RecoveryTest` (FR5) | 50 | Gerbang startup, analisis, redo, undo, log rusak, idempotensi, kegagalan | `java ... sqlike.frm.RecoveryTest` |
| `DdlRecoveryTests` | 11 | CREATE dan DROP TABLE pada recovery dan PITR | `bash failure-recovery/run-ddl-recovery-tests.sh` |
| `CcmIntegrationTests` | 11 | FRM dengan CCM asli pada kedua protokol, kegagalan WAL, urutan startup | `bash failure-recovery/run-ccm-integration.sh` |

Jadi, FRM memiliki 104 kasus unit test, 11 uji integrasi dengan CCM asli, dan 10 skenario driver. Pengujian dengan SM asli dilakukan melalui server pada skenario demonstrasi.

### Kelompok kasus yang perlu dihafal

Jika asisten bertanya "unit test-nya apa saja", jawab menurut kebutuhan, bukan menurut nama kelas. Kelompok berikut mencakup kasus terpenting.

1. WAL: transaksi bersamaan tidak menghasilkan LSN ganda, log dapat dibaca setelah dibuka ulang, checksum menolak data rusak, ekor terpotong diperbaiki, dan kegagalan penulisan menghentikan log.
2. Rollback: dua UPDATE pada record yang sama kembali ke nilai pertama, INSERT hilang dan DELETE kembali pada RID yang sama, transaksi lain tidak tersentuh, dan rollback ulang setelah kegagalan di tengah menghasilkan data yang benar.
3. Checkpoint: log persisten sebelum `flushAll`, timeout membatalkan checkpoint tanpa flush dan membuka transaksi lagi, serta kegagalan checkpoint berkala dilaporkan tanpa menghentikan penjadwal.
4. PITR: target waktu di antara dua commit, target transaksi sampai COMMIT-nya, target tanpa COMMIT ditolak sebelum data disentuh, dan PITR yang terputus diselesaikan saat startup.
5. Recovery: gerbang sebelum `recover()`, recovery tanpa dan dengan checkpoint, redo saat data committed belum di disk, undo saat data uncommitted sudah di disk, COMMIT terpotong dianggap tidak ada, restart kedua identik, dan kegagalan recovery membuat sistem menolak transaksi.

> [!example] Contoh
> Kasus `AC-7 incomplete record ignored` di `RecoveryTest` memotong frame COMMIT terakhir, lalu memeriksa bahwa transaksi itu di-undo. Kasus ini menjawab pertanyaan "bagaimana jika crash terjadi saat COMMIT sedang ditulis".

Soal terkait: Latihan Peta Kode dan Pengujian pada Peta Soal.
