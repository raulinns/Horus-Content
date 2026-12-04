---
title: Arsitektur mDBMS
---

## Gambaran besar

Mini Database Management System (mDBMS) SQLike menerima perintah SQL dari CLI, menyusun rencana eksekusi, menjaga konsistensi transaksi yang berjalan bersamaan, menyimpan data di disk, dan memulihkan data setelah kegagalan. Pekerjaan itu dibagi ke lima komponen yang hanya berkomunikasi melalui interface di paket `sqlike.contract` dan tipe data bersama di paket `sqlike.shared`. Karena setiap komponen bergantung pada abstraksi, bukan pada kelas komponen lain, setiap komponen dapat diuji dengan mock dan diganti tanpa mengubah pemanggilnya. Prinsip ini disebut Dependency Inversion Principle (DIP).

| Komponen | Peran utama | Hubungan dengan FRM |
| --- | --- | --- |
| Query Processor (QP) | Server multi-klien, sesi, eksekusi query plan | Menghitung before-image dan after-image, memanggil `recover()` saat startup, membuka port setelah recovery |
| Query Optimizer (QO) | Parsing SQL, validasi semantik, pemilihan plan berbasis biaya | Tidak berhubungan langsung |
| Storage Manager (SM) | Slotted page, buffer pool, indeks, katalog, statistik | Menerapkan perubahan, menjalankan undo dan redo per RID, memanggil `ensureDurable` sebelum menulis halaman |
| Concurrency Control Manager (CCM) | Siklus hidup transaksi, protokol lock-based atau timestamp-based, deadlock | Satu-satunya pemanggil FRM saat runtime |
| Failure Recovery Manager (FRM) | WAL, rollback, checkpoint, pemulihan historis, crash recovery | Menjamin atomicity dan durability |

FRM berada paling jauh dari pengguna. Pengguna tidak pernah memanggil FRM secara langsung, sehingga setiap fitur FRM yang terlihat saat demonstrasi selalu melewati QP, CCM, dan SM. Karena itu, alur satu perintah SQL perlu dipahami sebelum fitur FRM dibahas.

## Alur satu perintah INSERT

Guidebook menggambarkan alur eksekusi sebagai tiga belas langkah dari CLI sampai hasil tampil. Pada SQLike, perintah `INSERT INTO orders VALUES (9001, 1, 1, 5, 50.0, 'NEW');` di dalam transaksi berjalan sebagai berikut.

1. CLI mengirim teks SQL melalui socket ke server. `ClientSessionHandler` menyerahkannya ke `QueryProcessor` milik sesi tersebut.
2. QO mem-parsing SQL, memvalidasi nama tabel dan kolom dengan katalog serta statistik dari SM, lalu mengembalikan query plan.
3. QP meminta izin tulis tingkat tabel ke CCM. Pada protokol lock-based, CCM memberi exclusive lock pada tabel `orders`.
4. QP memeriksa constraint. Pemeriksaan primary key memindai `orders`, sedangkan pemeriksaan foreign key memindai `customers` dan `products` sehingga kedua tabel itu ikut mendapat shared lock.
5. QP meminta SM mereservasi RID melalui `reserveInsert`. Langkah ini perlu karena record yang belum ada belum memiliki identitas, padahal catatan log harus menyebut RID.
6. QP membentuk `DataChange` berisi operasi INSERT, tabel, RID, before-image `absent`, dan after-image berisi nilai baru.
7. QP memanggil `requestWrite(txId, change)`. CCM memeriksa protokol, lalu meneruskan `DataChange` tanpa mengubahnya ke `logChange` milik FRM.
8. FRM menulis catatan INSERT, memanggil `force`, lalu mengembalikan LSN. CCM menyerahkan LSN itu ke QP sebagai izin tulis.
9. QP memanggil `beginApply`, menyuruh SM menyisipkan record pada RID hasil reservasi dengan LSN tersebut, lalu memanggil `endApply`. SM menyimpan LSN itu sebagai pageLSN halaman.
10. Saat halaman kotor itu ditulis ke disk, misalnya karena eviction, SM lebih dahulu memanggil `ensureDurable(pageLSN)`.
11. Saat pengguna mengirim `COMMIT;`, CCM memanggil `logCommit`. Status `COMMITTED` baru dikirim ke klien setelah COMMIT persisten, lalu lock dilepas.

![Alur WAL antarkomponen untuk satu perubahan data](diagrams/alur-wal-antarkomponen.svg)

Langkah 7 sampai 10 adalah inti aturan Write-Ahead Logging: catatan log selalu persisten lebih dahulu daripada halaman data yang dicatatnya. Jika `ABORT;` dikirim, alurnya berbalik: CCM mengubah status transaksi menjadi `FAILED`, memanggil `rollback(txId)` pada FRM, FRM membaca log transaksi itu secara mundur dan menyuruh SM menulis before-image, lalu CCM memanggil `logAbort` dan melepas lock.

> [!example] Contoh
> Hasil uji pada server asli. Transaksi T2 mengubah `quantity` order 1 dua kali, menyisipkan order 9001, dan menghapus order 2. Setelah `ABORT;`, ketiga baris kembali seperti semula, dan log berisi empat catatan perubahan pada LSN 5 sampai 8, empat COMPENSATION pada LSN 9 sampai 12 dengan urutan terbalik, lalu ABORT pada LSN 13.

## Kontrak FRM dengan komponen lain

Kontrak publik FRM adalah interface `IFailureRecoveryManager`, yang memperluas `IWalDurability`. Pembagian ini disengaja: SM hanya membutuhkan satu kemampuan, yaitu memastikan log persisten sampai LSN tertentu, sehingga SM bergantung pada interface kecil `IWalDurability` dan tidak mengenal kelas FRM. Interface ini sama dengan `flushLogUntil(lsn)` yang disarankan guidebook.

| Method | Pemanggil | Arti |
| --- | --- | --- |
| `logBegin(txId)` | CCM | Mencatat awal transaksi |
| `logChange(txId, change)` | CCM | Mencatat satu INSERT, UPDATE, atau DELETE dan mengembalikan LSN |
| `logSchemaChange(txId, change)` | CCM | Mencatat CREATE TABLE, DROP TABLE, atau CREATE INDEX |
| `logCommit(txId)` | CCM | Mencatat COMMIT dan kembali setelah persisten |
| `logAbort(txId)` | CCM | Mencatat bahwa pembatalan sudah selesai |
| `rollback(txId)` | CCM | Membatalkan seluruh perubahan transaksi |
| `ensureDurable(lsn)` | SM | Menjamin log persisten sampai LSN tersebut |
| `checkpoint()` | Penjadwal FRM, driver | Membuat checkpoint |
| `recoverTo(target)` | Driver, pengujian | Pemulihan historis |
| `recover()` | QP saat startup | Crash recovery |

Sebaliknya, FRM juga membutuhkan komponen lain. Untuk itu, FRM mendefinisikan port internal `SmPort` (baca dan tulis record per RID, `flushAll`, snapshot, `restoreSchema`) dan `CcmPort` (`pauseNewTransactions`, `waitUntilIdle`, `resumeTransactions`, `initAfterRecovery`). Port itu dihubungkan ke komponen asli melalui adapter, atau ke `MockStorageManager` dan `MockCCM` saat pengujian terisolasi.

Di dalam FRM, facade `FailureRecoveryManager` hanya memvalidasi input, memeriksa status, dan meneruskan permintaan ke modul pemiliknya.

| Peran | Modul | Kebutuhan |
| --- | --- | --- |
| FR1 | Facade, adapter, driver, mock | FR-08, FR-09 |
| FR2 | `LogManager`, `LogRecord`, `WalFileIO` | FR-01, FR-02, FR-03 |
| FR3 | `RollbackManager` | FR-04 |
| FR4 | `CheckpointManager`, `PointInTimeRecovery`, `MaintenanceService` | FR-05, FR-06 |
| FR5 | `RecoveryManager`, `RecoveryAnalyzer`, `ChangeApplier` | FR-07 |

## Urutan startup

FRM membutuhkan CCM agar dapat menahan transaksi saat checkpoint, sedangkan CCM membutuhkan FRM agar dapat menulis log. Ketergantungan melingkar ini diputus dengan mengikat salah satu referensi belakangan. README FRM dan `CcmIntegrationTests` memakai kelas `DeferredCcmPort`; server asli di `QpServerMain` memakai gagasan yang sama dengan proxy `CcmPort` yang membaca referensi CCM dari sebuah holder. Urutan startup server adalah sebagai berikut.

1. SM dibuat dan memuat katalog serta indeks. Pada folder data baru, basis data contoh dimuat lalu ditulis ke disk.
2. FRM dibuat dengan log `<data>/wal/wal.log`. Statusnya `NOT_STARTED`, sehingga semua permintaan log, rollback, checkpoint, dan `recoverTo` ditolak dengan `INVALID_STATE`. Hanya `ensureDurable` yang tetap boleh, karena SM harus dapat menulis halaman selama recovery.
3. CCM dibuat dengan referensi ke FRM, lalu referensinya dipasang ke holder milik port CCM.
4. QP memanggil `recover()`. FRM menjalankan crash recovery dan mengembalikan `RecoveryResult` berisi `lastTxId`, waktu terakhir, LSN terakhir, dan LSN checkpoint.
5. QP memvalidasi hasil itu, lalu memanggil `initAfterRecovery(lastTxId)` pada CCM agar tabel lock dan tabel transaksi bersih dan penomoran transaksi berlanjut dari angka yang lebih besar.
6. Server membuka port dan menampilkan `SQLike mDBMS Server READY`. Jika recovery gagal, server berhenti dan tidak menerima koneksi.

Urutan ini memenuhi FR-07, yaitu recovery selesai sebelum QP dan CCM menerima transaksi baru. Pada startup pertama, FRM juga membuat satu checkpoint sebagai snapshot dasar, sehingga log selalu dimulai dengan catatan CHECKPOINT pada LSN 1.

> [!warning] Miskonsepsi umum
> QP tidak memanggil FRM setiap kali ada perubahan data. Saat runtime, QP hanya berbicara dengan CCM dan SM; CCM yang meneruskan catatan ke FRM. QP memanggil FRM secara langsung hanya sekali, yaitu `recover()` saat startup.

## Batas implementasi yang perlu diketahui

Batas implementasi perlu dipahami agar penjelasan saat demonstrasi tidak melebihi kemampuan sistem. Ada empat batas yang relevan bagi FRM.

Pertama, CCM memakai rigorous two-phase locking tingkat tabel. Dua transaksi yang menulis baris berbeda pada tabel yang sama tetap saling menunggu, dan INSERT ke tabel yang memiliki foreign key ikut mengunci tabel induknya. Skenario demonstrasi karena itu memilih tabel yang tidak saling terkait, misalnya `orders` dan `categories`.

Kedua, CLI tidak menyediakan perintah checkpoint manual, pemulihan historis, atau tampilan log. Fitur itu didemonstrasikan melalui driver FRM dan program `WalDump`, sedangkan checkpoint berkala dapat dibuktikan pada server karena berjalan otomatis setiap 60 detik.

Ketiga, setiap perintah yang gagal di dalam transaksi, misalnya pelanggaran foreign key, membuat QP membatalkan seluruh transaksi. Menutup klien di tengah transaksi juga membatalkan transaksi itu. Perilaku ini benar menurut atomicity, tetapi dapat mengejutkan bila tidak diantisipasi.

Keempat, snapshot pada server asli tidak menyalin berkas, sehingga PITR hanya sah pada driver dan pengujian. Undo DROP TABLE juga hanya mengembalikan isi tabel bila `SchemaImage.snapshotId` diisi saat DROP.

Soal terkait: Latihan Arsitektur mDBMS pada Peta Soal.
