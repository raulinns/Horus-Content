---
title: Failure Recovery Manager
---

## Tujuan dan tiga pilar

Failure Recovery Manager (FRM) menjamin dua sifat ACID. Atomicity berarti transaksi berlaku seluruhnya atau tidak sama sekali, sehingga transaksi yang gagal tidak boleh meninggalkan perubahan setengah jadi. Durability berarti perubahan transaksi yang sudah dinyatakan commit tetap ada meskipun sistem mati mendadak sesaat kemudian.

Kedua jaminan itu sulit karena basis data menampung perubahan di buffer memori yang volatil. Buffer memberi kinerja, tetapi isi buffer hilang saat crash, dan halaman di buffer dapat ditulis ke disk kapan saja oleh penggantian halaman. FRM menyelesaikan masalah ini dengan tiga pilar yang saling bergantung.

1. Logging: setiap peristiwa transaksi dan setiap perubahan data dicatat lebih dahulu ke write-ahead log (WAL) yang persisten (FR-01, FR-02, FR-03).
2. Rollback: transaksi yang gagal saat sistem berjalan dibatalkan dengan membaca log mundur dan mengembalikan nilai lama (FR-04).
3. Pemulihan: saat sistem menyala setelah crash, log dipakai untuk mengulang perubahan yang commit dan membatalkan sisanya (FR-07); checkpoint membatasi pekerjaan itu (FR-06), dan snapshot memungkinkan pemulihan ke masa lalu (FR-05).

Seluruh pilar bertumpu pada log, sehingga pembahasan dimulai dari isi dan aturan log.

## Write-ahead log

### Isi satu catatan perubahan

Setiap catatan perubahan menyimpan informasi yang cukup untuk dua arah: mengulang perubahan (redo) dan membatalkannya (undo). Implementasinya adalah record `LogRecord` di modul `frm.log`.

| Field | Isi | Kegunaan |
| --- | --- | --- |
| LSN | Log Sequence Number, bilangan unik yang selalu naik | Menentukan urutan seluruh catatan |
| Waktu | Timestamp pembuatan catatan | Target waktu pada pemulihan historis |
| txId | ID transaksi | Mengelompokkan catatan milik transaksi yang sama |
| Jenis | `INSERT`, `UPDATE`, atau `DELETE` | Menentukan cara redo dan undo |
| Tabel dan RID | Nama tabel serta identitas record `<PageId, slot>` | Menemukan kembali record yang berubah |
| Before-image | Nilai record sebelum perubahan | Bahan undo |
| After-image | Nilai record sesudah perubahan | Bahan redo |

Before-image dan after-image disimpan sebagai `RecordImage(exists, values)`. INSERT memiliki before-image dengan `exists = false`, dan DELETE memiliki after-image dengan `exists = false`. Keadaan "record tidak ada" ini berbeda dari atribut bernilai NULL: record dengan atribut NULL tetap ada dan memiliki daftar nilai, sedangkan record yang tidak ada tidak memiliki nilai sama sekali. Konstruktor `LogRecord` menolak kombinasi yang salah, misalnya INSERT dengan before-image yang ada.

> [!example] Contoh
> Dari log skenario `uncommitted-flushed` milik driver. Catatan `LSN 7 INSERT tx=1 account(0,4) before=absent after=[5, 'Eka', 42.0, 'MLG']` menyisipkan record baru, sedangkan `LSN 8 DELETE tx=1 account(0,2) before=[3, 'Citra', 75.25, 'BDG'] after=absent` menghapus record. Kata `absent` adalah representasi "record tidak ada".

### Dua aturan WAL

Aturan WAL menjawab pertanyaan kapan log harus persisten. Guidebook menetapkan dua aturan.

1. Catatan perubahan harus persisten sebelum halaman data yang memuat perubahan itu ditulis ke disk, termasuk saat buffer eviction.
2. Seluruh catatan transaksi sampai catatan COMMIT harus persisten sebelum commit dinyatakan berhasil.

Aturan pertama menjamin undo selalu mungkin: jika nilai uncommitted sudah sampai disk, before-image-nya pasti ada di log. Aturan kedua menjamin redo selalu mungkin: jika commit sudah dilaporkan, after-image-nya pasti ada di log meskipun halaman datanya belum ditulis.

Implementasi SQLike memenuhi kedua aturan dengan cara paling ketat. Setiap append di `LogManager` baru dianggap berhasil setelah `FileChannel.force(true)` selesai, yaitu setelah sistem operasi menjamin byte tersebut sudah ada di media penyimpanan. Akibatnya, LSN yang dikembalikan `logChange` selalu sudah persisten, dan `ensureDurable(lsn)` yang dipanggil SM cukup memeriksa bahwa LSN itu sah. Pilihan ini mengorbankan kinerja demi kesederhanaan dan kepastian, karena tidak ada jendela waktu ketika catatan hanya berada di buffer log.

> [!warning] Miskonsepsi umum
> Menulis catatan ke buffer atau memanggil `write` belum berarti persisten. Data dapat masih berada di cache sistem operasi dan hilang saat listrik padam. Yang membuat catatan persisten adalah `force` atau `fsync`.

### Ketahanan berkas log

Log disimpan di `wal/wal.log` sebagai deretan frame. Setiap frame berisi panjang payload, komplemen panjang, checksum CRC32, lalu payload catatan. Format ini memungkinkan FRM membedakan dua jenis kerusakan yang diatur FR-07.

1. Frame terakhir yang terpotong, misalnya karena crash di tengah penulisan, dikenali dari panjang yang tidak cukup. Frame itu dibuang dengan memotong berkas pada awal frame, karena catatan yang belum lengkap juga belum pernah dilaporkan berhasil.
2. Frame di tengah log yang checksum-nya tidak cocok berarti kerusakan sungguhan. FRM menolak membuka log dengan pesan seperti `Cannot open WAL: Checksum mismatch at 1986`, sehingga server tidak menyala dan tidak menerima transaksi.

Log bersifat append-only: catatan yang sudah ditulis tidak pernah diubah. Semua method `LogManager` bersifat `synchronized`, sehingga catatan dari banyak transaksi dapat tersisip tanpa LSN ganda. Saat restart, `LogManager` membaca ulang seluruh frame dan melanjutkan penomoran dari LSN terakhir. Jika penulisan atau `force` gagal, FRM melempar `WalException`, berpindah ke status `FAILED`, dan menolak permintaan berikutnya. Perilaku fail-stop ini mencegah CCM melanjutkan operasi yang tidak lagi dilindungi WAL.

## Peristiwa transaksi

Selain perubahan data, log mencatat peristiwa yang menentukan nasib transaksi. Jenis catatan didefinisikan dalam enum `LogType`.

| Jenis | Kapan ditulis | Arti bagi recovery |
| --- | --- | --- |
| `BEGIN` | Transaksi dimulai | Transaksi mulai dikenal |
| `COMMIT` | Commit diminta, sebelum status COMMITTED dilaporkan | Transaksi berhasil; perubahannya harus di-redo |
| `COMPENSATION` | Satu perubahan selesai dibatalkan | Penanda undo per perubahan; merujuk LSN aslinya |
| `ABORT` | Seluruh undo selesai | Pembatalan selesai |
| `CHECKPOINT` | Checkpoint selesai | Batas awal pemrosesan crash recovery |
| `SCHEMA_CHANGE` | CREATE TABLE, DROP TABLE, CREATE INDEX | Perubahan katalog yang juga dapat di-undo |

COMMIT memiliki aturan ketat. CCM baru melaporkan `COMMITTED` setelah `logCommit` kembali dengan sukses. Jika penulisan COMMIT gagal, FRM menandai hasilnya tidak pasti melalui `FrmException.isCommitUnknown()`, dan CCM membiarkan transaksi tetap `PARTIALLY_COMMITTED`. Setelah restart, transaksi itu di-undo karena COMMIT-nya tidak pernah persisten.

ABORT juga memiliki aturan ketat. `LogManager.logAbort` menolak mencatat ABORT selama masih ada perubahan transaksi yang belum memiliki catatan COMPENSATION, dengan pesan `Rollback belum selesai untuk T<id>`. Dengan demikian, ABORT benar-benar berarti "pembatalan selesai", bukan sekadar "pembatalan diminta".

> [!warning] Miskonsepsi umum
> Transaksi yang sebagian perubahannya sudah sampai disk tidak otomatis dianggap berhasil. Yang menentukan hanya keberadaan catatan COMMIT yang persisten. Tanpa COMMIT, seluruh perubahannya dibatalkan saat recovery.

## Menampilkan isi log

FR-03 meminta fasilitas baca untuk pengujian dan penelusuran kesalahan. Interface `LogViewer` menyediakan `readLogs(txId)` untuk daftar catatan dalam urutan LSN dan `showLogs(txId)` untuk bentuk teks. Parameter txId opsional berfungsi sebagai filter. Pembacaan hanya menyalin daftar catatan di memori, sehingga isi log tidak berubah, dan log kosong menghasilkan daftar kosong tanpa error.

Driver menampilkan log melalui opsi `--show-log <skenario> [txId]`, yang membaca log persisten di folder skenario setelah proses yang menulisnya sudah mati. Untuk server asli, CLI tidak menyediakan perintah tampilan log, sehingga skenario demonstrasi memakai program kecil yang membaca salinan folder `wal/` melalui `LogManager.showLogs`.

## Rollback

Rollback membatalkan seluruh perubahan satu transaksi aktif atas permintaan CCM, baik karena perintah `ABORT;`, korban deadlock, pelanggaran protokol, maupun koneksi klien yang terputus. Implementasinya adalah `RollbackManager.rollback(txId)`.

### Urutan dan cara undo

Undo dikerjakan dari catatan terbaru ke catatan terlama. Urutan terbalik ini penting ketika satu record diubah berkali-kali: nilai 100 yang diubah menjadi 120 lalu 150 harus dikembalikan menjadi 120 lebih dahulu, baru kemudian 100.

| Operasi asli | Cara undo |
| --- | --- |
| INSERT | Menulis before-image `absent` pada RID itu, sehingga record hilang |
| UPDATE | Menulis before-image pada RID yang sama |
| DELETE | Menulis kembali record lama pada RID yang sama |
| SCHEMA_CHANGE | Mengembalikan katalog dan indeks melalui `restoreSchema` |

Untuk setiap perubahan, FRM lebih dahulu menulis catatan COMPENSATION yang merujuk LSN perubahan asli, memastikan catatan itu persisten, lalu menyuruh SM menulis before-image dengan LSN catatan COMPENSATION tersebut. Catatan ini sama dengan compensation log record `<Ti, Xj, V1>` pada slide kuliah. Setelah semua perubahan memiliki COMPENSATION, `rollback` kembali dengan sukses, dan CCM mencatat ABORT lalu melepas lock. Selama rollback berjalan, CCM tetap menahan lock sehingga transaksi lain tidak membaca nilai kotor.

> [!example] Contoh
> Dari skenario `rollback` milik driver. T1 mengubah record yang sama dua kali, menghapus satu record, dan menyisipkan satu record, sementara T2 commit pada record lain. Setelah rollback T1, data kembali ke nilai awal, perubahan T2 tetap ada, dan log T1 berisi empat COMPENSATION dengan LSN asli yang menurun.

### Permintaan ulang dan permintaan tidak sah

Rollback dirancang aman untuk diulang. Perubahan yang sudah memiliki COMPENSATION dilewati, kecuali COMPENSATION terbaru yang penulisan SM-nya mungkin belum selesai saat kegagalan terjadi; perubahan itu ditulis ulang dengan before-image dan LSN yang sama. Setelah ABORT tercatat, rollback berikutnya tidak mengubah apa pun. Permintaan yang tidak sah menghasilkan status yang jelas: transaksi yang sudah commit ditolak dengan `INVALID_STATE`, dan ID yang tidak dikenal ditolak dengan `NOT_FOUND`.

## Checkpoint

Tanpa checkpoint, crash recovery harus memproses log sejak awal. Checkpoint menandai titik ketika seluruh data sampai LSN tertentu dijamin sudah ada di disk, sehingga recovery cukup mulai dari titik itu. SQLike memakai quiescent checkpoint di `CheckpointManager` dengan lima langkah.

1. Menahan `BEGIN` baru melalui `pauseNewTransactions()` pada CCM.
2. Menunggu transaksi aktif selesai, paling lama 30 detik. Transaksi aktif tetap boleh berjalan sampai selesai, karena jika ikut dibekukan, checkpoint dapat menunggu selamanya.
3. Mencatat LSN terakhir sebagai `flushedThroughLSN`, memastikan log persisten sampai LSN itu, lalu menyuruh SM menulis semua halaman kotor ke disk dan membuat snapshot.
4. Menulis catatan CHECKPOINT yang memuat `flushedThroughLSN` dan ID snapshot, lalu memastikannya persisten.
5. Membuka kembali transaksi baru melalui `resumeTransactions()`, baik checkpoint berhasil maupun gagal.

Catatan CHECKPOINT ditulis paling akhir. Akibatnya, checkpoint yang gagal di tengah tidak meninggalkan catatan apa pun dan tidak pernah dipakai sebagai dasar recovery. Jika batas tunggu terlampaui, checkpoint gagal dengan pesan `checkpoint timed out waiting for active transactions`, tanpa flush, dan transaksi kembali dilayani.

Checkpoint dapat dipicu manual melalui `checkpoint()` dan berjalan berkala setiap 60 detik melalui `CheckpointScheduler` setelah `recover()` berhasil. Nilai interval dan batas tunggu didokumentasikan sebagai `DEFAULT_CHECKPOINT_INTERVAL` dan `DEFAULT_IDLE_TIMEOUT` di `FrmConfig`. Checkpoint manual, checkpoint berkala, dan pemulihan historis memakai satu maintenance lock agar tidak berjalan bersamaan. Checkpoint juga tidak menghapus log, sehingga riwayat untuk pemulihan historis tetap utuh.

> [!warning] Miskonsepsi umum
> Checkpoint berbeda dari snapshot. Checkpoint membatasi pekerjaan crash recovery, sedangkan snapshot adalah salinan keadaan data yang dipakai pemulihan historis. Implementasi SQLike membuat keduanya bersamaan, tetapi fungsinya tetap berbeda.

## Pemulihan historis

Pemulihan historis atau point-in-time recovery (PITR) mengembalikan seluruh basis data ke keadaan pada batas tertentu di masa lalu. Implementasinya ada di modul `frm.pitr` dan dipanggil melalui `recoverTo(RecoveryTarget)`.

### Menentukan batas

Target dapat berupa waktu atau ID transaksi. Untuk target waktu, batasnya adalah catatan terakhir yang waktunya tidak melewati target. Untuk target transaksi, batasnya adalah LSN catatan COMMIT transaksi tersebut, bukan semua ID yang lebih kecil. Setelah batas LSN diketahui, hanya transaksi yang COMMIT-nya berada pada atau sebelum batas yang disertakan. Akibatnya, transaksi yang menulis sebelum batas tetapi commit sesudahnya tidak ikut dipulihkan.

> [!example] Contoh
> Dari skenario `point-in-time-recovery` milik driver. T2 menulis sebelum COMMIT milik T1, tetapi T2 sendiri commit sesudahnya. Pemulihan ke T1 menghasilkan data yang hanya memuat perubahan T1, dan hasil itu tetap sama setelah crash dan restart.

### Langkah pemulihan

`PointInTimeRecovery.recoverTo` menjalankan pemulihan dalam mode pemeliharaan.

1. Memvalidasi target, menahan transaksi baru, dan menunggu transaksi aktif selesai.
2. Menyusun rencana tanpa menyentuh data: snapshot dasar terakhir yang tidak melewati batas, himpunan transaksi committed, dan daftar perubahan yang akan diulang. Target yang tidak dapat dipenuhi ditolak pada tahap ini, sebelum data aktif berubah. Contohnya adalah target transaksi yang tidak memiliki COMMIT pada riwayat aktif, atau batas yang tidak memiliki snapshot dasar di sebelumnya.
3. Menulis penanda `pitr.inprogress`, mengembalikan snapshot, mengulang after-image perubahan terpilih menurut urutan LSN, lalu menulis semua halaman ke disk.
4. Memisahkan riwayat: log aktif diarsipkan sebagai epoch lama dan rentang LSN setelah batas dicatat sebagai abandoned, sehingga restart tidak mengulang perubahan setelah target.
5. Membuat checkpoint atas keadaan hasil pemulihan, menghapus penanda, lalu memanggil `initAfterRecovery(maxTxId)` agar ID transaksi berlanjut dari angka terbesar seluruh riwayat, termasuk bagian yang dibuang.

Jika proses terputus setelah penanda ditulis, `recover()` pada startup berikutnya menyelesaikan PITR itu lebih dahulu. Sesuai batas cakupan spesifikasi, implementasi ini memakai snapshot dari checkpoint dan mempertahankan seluruh log selama pengujian, tanpa pengarsipan WAL jangka panjang.

## Crash recovery

### Mengapa redo dan undo diperlukan

Kebijakan buffer menentukan pekerjaan recovery. SQLike memakai kebijakan steal, yaitu halaman berisi perubahan uncommitted boleh ditulis ke disk saat eviction, dan no-force, yaitu halaman tidak wajib ditulis ke disk saat commit. Kombinasi ini menimbulkan dua keadaan setelah crash.

| Keadaan setelah crash | Penyebab | Penanganan |
| --- | --- | --- |
| Perubahan committed belum ada di disk | No-force | Redo dengan after-image |
| Perubahan uncommitted sudah ada di disk | Steal | Undo dengan before-image |

Kedua keadaan itu diuji oleh skenario `committed-not-flushed` dan `uncommitted-flushed` pada driver.

### Fase recovery

`RecoveryManager.recover()` menjalankan lima fase berurutan. Setiap fase dibungkus kode error tersendiri, sehingga kegagalan selalu menyebut fase penyebabnya.

1. Membaca log. `LogManager` membaca seluruh frame, membuang ekor yang terpotong, dan menolak log yang rusak di tengah.
2. Analisis. `RecoveryAnalyzer` mengelompokkan transaksi menjadi committed (memiliki COMMIT), aborted (memiliki ABORT), dan belum selesai (tidak memiliki keduanya). Analisis juga mencari checkpoint terakhir dan menetapkan awal pemrosesan pada `flushedThroughLSN + 1`, atau LSN 1 jika belum ada checkpoint.
3. Undo. Semua perubahan milik transaksi aborted dan belum selesai diproses dari LSN terbesar. Untuk transaksi yang belum selesai, FRM menulis COMPENSATION yang belum ada, lalu menulis before-image.
4. Redo. Semua perubahan milik transaksi committed diulang dari LSN terkecil dengan menulis after-image.
5. Finalisasi. Transaksi yang belum selesai diberi catatan ABORT, semua halaman ditulis ke disk melalui SM, dan `RecoveryResult` dikembalikan dengan `lastTxId` terbesar dari seluruh log.

![Alur crash recovery dari pembacaan log sampai server siap](diagrams/keputusan-crash-recovery.svg)

### Mengapa undo dijalankan sebelum redo

Slide kuliah menjalankan redo untuk seluruh transaksi lebih dahulu (repeating history), lalu undo untuk transaksi yang belum selesai. Implementasi SQLike memakai urutan sebaliknya dan hanya me-redo transaksi committed. Urutan ini benar karena dua alasan.

Pertama, CCM menerapkan locking ketat pada tingkat tabel, sehingga record yang ditulis transaksi uncommitted tidak pernah ditimpa transaksi lain sebelum transaksi itu selesai. Undo transaksi uncommitted karena itu tidak pernah menghapus hasil transaksi committed yang terjadi sebelumnya.

Kedua, transaksi aborted dapat diikuti transaksi committed pada record yang sama. Jika redo dijalankan lebih dahulu, undo transaksi aborted yang menyusul akan menimpa nilai committed. Dengan undo lebih dahulu, nilai committed yang ditulis redo menjadi kata terakhir.

Transaksi aborted tetap di-undo ulang karena catatan ABORT yang persisten belum menjamin hasil undo-nya sudah sampai disk. Skenario `aborted-and-committed` menguji keadaan ini: ABORT sudah persisten, tetapi halaman hasil undo belum ditulis saat crash.

> [!example] Contoh
> Rekonstruksi alur dari log skenario `uncommitted-flushed`. T2 commit pada LSN 9, sedangkan T1 dan T3 masih aktif saat crash dan halamannya sudah ditulis ke disk. Recovery menulis COMPENSATION untuk T3 (LSN 12) dan untuk empat perubahan T1 dari LSN 8 mundur ke LSN 3 (LSN 13 sampai 16), lalu me-redo perubahan T2 pada LSN 5, dan akhirnya menulis ABORT untuk T1 dan T3. Data akhir memuat perubahan T2 saja.

### Penerapan ulang yang aman

Redo dan undo bersifat idempoten, yaitu menjalankannya dua kali menghasilkan keadaan yang sama dengan menjalankannya sekali. Sifat ini diperoleh karena keduanya menulis gambar fisik record pada RID tertentu, bukan mengulang operasi aritmetika. Redo UPDATE menulis nilai 120, bukan "tambah 20", dan redo INSERT menulis record ke RID yang sama sehingga tidak membuat record ganda. Karena itu, crash di tengah recovery hanya membuat recovery berikutnya mengulang pekerjaan yang sama, dan restart kedua setelah recovery berhasil menghasilkan data yang identik.

> [!warning] Miskonsepsi umum
> Catatan COMPENSATION tidak di-redo atau di-undo sebagai perubahan tersendiri. Recovery hanya memakai COMPENSATION untuk mengetahui perubahan mana yang sudah dibatalkan dan LSN mana yang dipakai saat menulis ulang before-image.

### Jika recovery gagal

Kegagalan pada fase mana pun membuat `recover()` melempar `RecoveryException` dengan nama fase dan penyebabnya. Facade FRM berpindah ke status `FAILED`, QP menandai sistem `FAILED`, dan server tidak membuka port. Dengan demikian, sistem tidak pernah menerima transaksi baru di atas data yang belum pulih.

Soal terkait: Latihan Failure Recovery Manager pada Peta Soal.
