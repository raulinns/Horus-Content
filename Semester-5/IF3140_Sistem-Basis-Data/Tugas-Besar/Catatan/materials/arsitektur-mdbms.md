---
title: Arsitektur mDBMS
---

## Gambaran besar

Mini Database Management System (mDBMS) SQLike menerima perintah SQL dari CLI, menyusun rencana eksekusi, menjaga konsistensi transaksi yang berjalan bersamaan, menyimpan data di disk, dan memulihkan data setelah kegagalan. Pekerjaan itu dibagi ke lima komponen yang hanya berkomunikasi melalui interface di paket `sqlike.contract` dan tipe data bersama di paket `sqlike.shared`. Karena seluruh komponen bergantung pada abstraksi, bukan pada kelas komponen lain, setiap komponen dapat diuji dengan mock dan diganti tanpa mengubah komponen pemanggil. Prinsip ini disebut Dependency Inversion Principle (DIP).

| Komponen | Peran utama | Hubungan dengan FRM |
| --- | --- | --- |
| Query Processor (QP) | CLI dan server multi-klien, mengelola sesi, mengeksekusi query plan | Menghitung before-image dan after-image, menjalankan recovery saat startup, membuka server setelah recovery selesai |
| Query Optimizer (QO) | Parsing SQL, validasi semantik, pemilihan plan berbasis biaya | Tidak berhubungan langsung |
| Storage Manager (SM) | Slotted page, buffer pool, indeks, katalog, statistik | Menerapkan perubahan dan undo/redo per RID, memanggil `ensureDurable` sebelum menulis halaman |
| Concurrency Control Manager (CCM) | Siklus hidup transaksi, lock-based atau timestamp-based protocol, deadlock | Satu-satunya pemanggil FRM saat runtime: meneruskan log, meminta rollback, menahan transaksi saat checkpoint |
| Failure Recovery Manager (FRM) | WAL, rollback, checkpoint, pemulihan historis, crash recovery | Menjamin atomicity dan durability |

FRM berada paling jauh dari pengguna. Pengguna tidak pernah memanggil FRM secara langsung, sehingga setiap fitur FRM yang terlihat saat demonstrasi selalu melewati QP, CCM, dan SM. Oleh karena itu, alur satu perubahan data perlu dipahami lebih dahulu sebelum fitur FRM dibahas.

## Alur satu perubahan data

Guidebook menetapkan bahwa izin akses dan pencatatan log adalah dua langkah yang berurutan, karena before-image dan after-image baru diketahui setelah QP menghitungnya. Pada implementasi SQLike, satu perintah `UPDATE` di dalam transaksi berjalan sebagai berikut.

1. Pengguna mengirim `BEGIN;`. QP memanggil `beginTransaction()` pada CCM, lalu CCM memanggil `logBegin(txId)` pada FRM sehingga catatan BEGIN tersimpan permanen.
2. Pengguna mengirim `UPDATE`. QP membaca record lama dari SM, menghitung nilai baru, lalu membentuk objek `DataChange` berisi operasi, tabel, RID, before-image, dan after-image. Khusus `INSERT`, QP lebih dahulu meminta SM mereservasi RID melalui `reserveInsert`, karena record yang belum ada belum memiliki identitas.
3. QP memanggil `requestWrite(txId, change)` pada CCM. CCM memutuskan apakah transaksi boleh menulis, harus menunggu, atau dibatalkan. Jika diizinkan, CCM meneruskan `DataChange` tanpa mengubah isinya ke `logChange` milik FRM, dan FRM mengembalikan LSN setelah catatan tersimpan permanen.
4. Setelah LSN diterima, QP menerapkan perubahan ke buffer SM. SM menyimpan LSN itu sebagai pageLSN halaman yang berubah.
5. Saat halaman kotor akan ditulis ke disk, termasuk ketika halaman dikeluarkan dari buffer pool, SM memanggil `ensureDurable(pageLSN)` milik FRM. Halaman baru boleh ditulis setelah pemanggilan itu berhasil.
6. Pengguna mengirim `COMMIT;`. CCM memanggil `logCommit(txId)`, dan status `COMMITTED` baru dilaporkan ke QP setelah catatan COMMIT tersimpan permanen.

![Alur WAL antarkomponen untuk satu perubahan data](diagrams/alur-wal-antarkomponen.svg)

Langkah ketiga sampai kelima adalah inti aturan Write-Ahead Logging: catatan log selalu lebih dahulu tersimpan permanen daripada halaman data yang dicatatnya. Jika `ABORT;` dikirim, alurnya berbalik: CCM memanggil `rollback(txId)` pada FRM, FRM membaca log transaksi itu secara mundur dan menyuruh SM mengembalikan before-image, lalu CCM mencatat ABORT dan melepas lock.

> [!example] Contoh
> Hasil uji pada server asli. Transaksi T7 mengubah `quantity` order 1 dua kali, menyisipkan order 9001, dan menghapus order 2. Setelah `ABORT;`, ketiga baris kembali seperti semula, dan log berisi tiga catatan perubahan diikuti tiga COMPENSATION dalam urutan terbalik, lalu ABORT.

## Kontrak FRM dengan komponen lain

Kontrak publik FRM adalah interface `IFailureRecoveryManager`, yang memperluas `IWalDurability`. Pembagian ini disengaja: SM hanya membutuhkan satu kemampuan, yaitu memastikan log persisten sampai LSN tertentu, sehingga SM bergantung pada interface kecil `IWalDurability` dan tidak mengenal kelas FRM sama sekali.

| Method | Pemanggil | Arti |
| --- | --- | --- |
| `logBegin(txId)` | CCM | Mencatat awal transaksi dan mengembalikan LSN |
| `logChange(txId, change)` | CCM | Mencatat satu perubahan INSERT, UPDATE, atau DELETE |
| `logSchemaChange(txId, change)` | CCM | Mencatat perubahan skema seperti CREATE TABLE dan DROP TABLE |
| `logCommit(txId)` | CCM | Mencatat COMMIT dan membuatnya persisten |
| `logAbort(txId)` | CCM | Mencatat bahwa pembatalan sudah selesai |
| `rollback(txId)` | CCM | Membatalkan seluruh perubahan transaksi |
| `ensureDurable(lsn)` | SM | Menjamin log persisten sampai LSN tersebut |
| `checkpoint()` | Penjadwal FRM, driver | Membuat checkpoint |
| `recoverTo(target)` | Driver, pemeliharaan | Pemulihan historis ke waktu atau transaksi |
| `recover()` | QP saat startup | Crash recovery |

Di dalam FRM, facade `FailureRecoveryManager` hanya memvalidasi input, memeriksa status, dan meneruskan permintaan ke modul pemiliknya: `LogManager` untuk log (FR2), `RollbackManager` untuk rollback (FR3), `MaintenanceService` untuk checkpoint dan pemulihan historis (FR4), serta `RecoveryManager` untuk crash recovery (FR5). Untuk SM dan CCM, FRM memakai port internal `SmPort` dan `CcmPort`, yang dihubungkan ke komponen asli melalui adapter atau ke `MockStorageManager` dan `MockCCM` saat pengujian terisolasi.

## Urutan startup

FRM membutuhkan CCM agar dapat menahan transaksi saat checkpoint, sedangkan CCM membutuhkan FRM agar dapat menulis log. Ketergantungan melingkar ini diputus dengan `DeferredCcmPort`: FRM dibuat lebih dahulu dengan port CCM yang belum terhubung, lalu port itu diikat ke CCM setelah CCM dibuat. Urutan lengkapnya adalah sebagai berikut.

1. SM dibuat dan memuat katalog serta indeks.
2. FRM dibuat. Statusnya `NOT_STARTED`, dan semua permintaan log, rollback, checkpoint, serta `recoverTo` ditolak dengan `INVALID_STATE`. Hanya `ensureDurable` yang tetap boleh, karena SM harus dapat menulis halaman selama recovery.
3. CCM dibuat dengan referensi ke FRM, lalu port CCM pada FRM diikat.
4. QP memanggil `recover()`. FRM menjalankan crash recovery dan mengembalikan `RecoveryResult` berisi `lastTxId`, waktu terakhir, LSN terakhir, dan LSN checkpoint.
5. QP memvalidasi hasil itu, lalu memanggil `initAfterRecovery(lastTxId)` pada CCM agar penomoran transaksi berlanjut dari angka yang lebih besar daripada seluruh riwayat log.
6. Server membuka port dan menampilkan `SQLike mDBMS Server READY`. Jika recovery gagal, server berhenti dan tidak menerima koneksi.

Urutan ini memenuhi FR-07, yaitu recovery selesai sebelum QP dan CCM menerima transaksi baru. Pada startup pertama, FRM juga membuat satu checkpoint sebagai snapshot dasar untuk pemulihan historis, sehingga log server selalu dimulai dengan catatan CHECKPOINT pada LSN 1.

> [!warning] Miskonsepsi umum
> FRM tidak dipanggil oleh QP setiap kali ada perubahan data. Saat runtime, QP hanya berbicara dengan CCM dan SM; CCM yang meneruskan catatan ke FRM. QP memanggil FRM secara langsung hanya sekali, yaitu `recover()` saat startup.

## Batas implementasi yang perlu diketahui

Pemahaman batas implementasi penting agar penjelasan saat demonstrasi tidak melebihi kemampuan sistem. Ada tiga batas yang relevan bagi FRM.

Pertama, CCM mengunci pada tingkat tabel. Akibatnya, dua transaksi yang menulis baris berbeda pada tabel yang sama tetap saling menunggu, dan `INSERT` ke tabel yang memiliki foreign key ikut mengunci tabel induknya selama pemeriksaan referensi. Skenario demonstrasi harus memilih tabel yang tidak saling terkait agar transaksi pembanding tidak tertahan.

Kedua, CLI tidak menyediakan perintah untuk checkpoint manual, pemulihan historis, atau menampilkan log. Fitur itu didemonstrasikan melalui driver FRM, sedangkan checkpoint berkala dapat dibuktikan pada server asli karena berjalan otomatis setiap 60 detik.

Ketiga, setiap perintah yang gagal di dalam transaksi, misalnya pelanggaran foreign key, membuat QP membatalkan seluruh transaksi. Perilaku ini benar menurut atomicity, tetapi dapat mengejutkan saat demonstrasi bila tidak diantisipasi.

Soal terkait: Latihan Arsitektur mDBMS pada Peta Soal.
