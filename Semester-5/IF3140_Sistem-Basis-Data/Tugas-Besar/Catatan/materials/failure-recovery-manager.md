---
title: Failure Recovery Manager
---

## Tujuan dan tiga pilar

Failure Recovery Manager (FRM) menjamin dua sifat ACID. Atomicity berarti transaksi berlaku seluruhnya atau tidak sama sekali, sehingga transaksi yang gagal tidak meninggalkan perubahan setengah jadi. Durability berarti perubahan transaksi yang sudah dinyatakan commit tetap ada meskipun sistem mati sesaat kemudian.

Kedua jaminan itu sulit karena perubahan data ditampung di buffer memori yang volatil. Buffer memberi kinerja, tetapi isinya hilang saat crash, dan halaman di buffer dapat ditulis ke disk kapan saja oleh penggantian halaman. Karena itu, FRM bertumpu pada tiga pilar yang saling bergantung.

| Pilar | Kebutuhan | Pertanyaan yang dijawab |
| --- | --- | --- |
| Logging | FR-01, FR-02, FR-03 | Apa yang berubah, oleh siapa, dan bagaimana nasib transaksinya? |
| Rollback | FR-04 | Bagaimana membatalkan satu transaksi saat sistem masih berjalan? |
| Pemulihan | FR-05, FR-06, FR-07 | Bagaimana mengembalikan basis data yang benar setelah crash atau ke masa lalu? |

Semua pilar memakai satu sumber kebenaran, yaitu log. Oleh karena itu, pembahasan dimulai dari kebijakan buffer yang menentukan isi log, lalu dari log itu sendiri.

## Kebijakan buffer: steal dan no-force

Kebijakan buffer menentukan pekerjaan recovery. SQLike memakai kombinasi steal dan no-force, yaitu kombinasi yang paling cepat saat runtime tetapi paling berat saat recovery.

| Kebijakan | Arti pada SQLike | Akibat setelah crash | Penanganan |
| --- | --- | --- | --- |
| Steal | Halaman berisi perubahan uncommitted boleh ditulis ke disk saat eviction | Disk dapat memuat nilai uncommitted | Undo dengan before-image |
| No-force | Halaman tidak wajib ditulis ke disk saat commit | Disk dapat belum memuat nilai committed | Redo dengan after-image |

Kombinasi itu menjelaskan mengapa setiap catatan perubahan harus memuat dua gambar sekaligus. Before-image menjadi bahan undo, sedangkan after-image menjadi bahan redo.

> [!example] Contoh
> Hasil uji pada server asli dengan `--buffer-frames 4`. Setelah `kill -9`, berkas `tbl_orders.tbl` sudah memuat baris `GHOST` milik transaksi yang belum commit (steal), sedangkan `tbl_categories.tbl` belum memuat nilai `Committed` yang sudah commit (no-force). Setelah recovery, keadaan berkas terbalik: `GHOST` hilang dan `Committed` muncul.

## Write-ahead log

### Isi satu catatan

Satu perubahan fisik menghasilkan tepat satu catatan `LogRecord`. Catatan perubahan menyimpan informasi yang cukup untuk dua arah, yaitu mengulang dan membatalkan.

| Field | Isi | Kegunaan |
| --- | --- | --- |
| `lsn` | Log Sequence Number, unik dan selalu naik | Urutan global seluruh catatan |
| `time` | Waktu pembuatan catatan | Target waktu pada pemulihan historis |
| `txID` | ID transaksi | Mengelompokkan catatan satu transaksi |
| `type` | `BEGIN`, `INSERT`, `UPDATE`, `DELETE`, `SCHEMA_CHANGE`, `COMMIT`, `COMPENSATION`, `ABORT`, `CHECKPOINT` | Menentukan cara redo, undo, dan klasifikasi |
| `change` | Tabel, RID `<PageId, slot>`, before-image, after-image | Bahan redo dan undo |
| `undoOfLSN` | LSN perubahan asli, khusus `COMPENSATION` | Menandai perubahan yang sudah dibatalkan |
| `checkpoint` | `flushedThroughLSN` dan ID snapshot, khusus `CHECKPOINT` | Titik awal crash recovery |

Before-image dan after-image disimpan sebagai `RecordImage(exists, values)`. INSERT memiliki before-image dengan `exists = false`, dan DELETE memiliki after-image dengan `exists = false`; keduanya tampil sebagai `<record absent>`. Keadaan ini berbeda dari atribut NULL, karena record dengan atribut NULL tetap ada dan memiliki daftar nilai. Konstruktor `LogRecord` dan facade menolak kombinasi yang salah, misalnya INSERT dengan before-image yang ada.

### Dua aturan WAL

Guidebook menetapkan dua aturan yang menjawab pertanyaan kapan log harus persisten.

1. Catatan perubahan harus persisten sebelum halaman data yang memuatnya ditulis ke disk, termasuk saat buffer eviction. Aturan ini menjamin undo selalu mungkin.
2. Seluruh catatan transaksi sampai COMMIT harus persisten sebelum commit dinyatakan berhasil. Aturan ini menjamin redo selalu mungkin.

SQLike memenuhi kedua aturan dengan cara paling ketat. Setiap append di `LogManager` baru dianggap berhasil setelah `FileChannel.force(true)` selesai, sehingga LSN yang dikembalikan selalu sudah persisten. Akibatnya, `ensureDurable(pageLSN)` yang dipanggil SM sebelum menulis halaman cukup memvalidasi bahwa LSN itu ada di log. Pilihan ini mengorbankan throughput, karena setiap catatan membutuhkan satu `fsync`, tetapi menghapus jendela waktu ketika catatan hanya berada di memori.

> [!warning] Miskonsepsi umum
> Memanggil `write` belum berarti persisten, karena data dapat masih berada di page cache sistem operasi. Yang membuat catatan persisten adalah `force` atau `fsync`. Menambahkan catatan ke buffer log saja juga belum memenuhi aturan WAL.

### Berkas log dan ketahanannya

Log disimpan sebagai berkas biner `wal/wal.log` di folder data. Berkas itu ditemani `wal.log.manifest` (daftar epoch log), `wal.log.lock` (kunci agar hanya satu proses yang menulis), dan `snapshots.catalog` (daftar snapshot). Setiap catatan disimpan sebagai frame dengan susunan berikut.

| Bagian | Ukuran | Fungsi |
| --- | --- | --- |
| Panjang payload | 4 byte | Mengetahui batas frame |
| Komplemen panjang (`~len`) | 4 byte | Mendeteksi header yang rusak |
| CRC32 payload | 4 byte | Mendeteksi isi yang rusak |
| Payload | Sesuai panjang, paling besar 64 MiB | Catatan yang di-encode dengan `DataOutputStream` |

Format ini memungkinkan FRM membedakan dua jenis kerusakan yang diatur FR-07. Frame terakhir yang terpotong, misalnya karena crash di tengah penulisan, dikenali dari sisa byte yang kurang dari panjang frame; frame itu dibuang dengan memotong berkas pada awal frame, karena catatan yang belum lengkap juga belum pernah dilaporkan berhasil. Sebaliknya, frame utuh yang checksum-nya tidak cocok berarti kerusakan sungguhan, sehingga FRM menolak membuka log dengan pesan `Cannot open WAL: Checksum mismatch at <offset>` dan server tidak menyala.

Log bersifat append-only dan tidak memiliki batas ukuran total; batas yang ada hanya 64 MiB per catatan. Seluruh catatan juga disalin ke memori (`history` dan `activeLogs`) saat log dibuka, sehingga pembacaan cepat tetapi memori tumbuh bersama log. Semua method `LogManager` bersifat `synchronized`, sehingga catatan dari banyak transaksi dapat tersisip tanpa LSN ganda. Saat restart, `LogManager` membaca ulang seluruh frame, memeriksa LSN berurutan tanpa celah, lalu melanjutkan penomoran dari LSN terakhir.

### Kegagalan penulisan log

Jika penulisan atau `force` gagal, `LogManager` melempar `WalException` dan menandai dirinya gagal. Facade FRM lalu berpindah ke status `FAILED` dan menolak semua permintaan berikutnya. Perilaku fail-stop ini mencegah CCM melanjutkan operasi yang tidak lagi dilindungi WAL, sedangkan keputusan akhir atas transaksi yang tertunda diserahkan kepada recovery saat startup berikutnya.

> [!example] Contoh
> Jika disk penuh tepat saat COMMIT ditulis, FRM tidak tahu apakah sebagian byte COMMIT sudah sampai disk. FRM melempar `FrmException` dengan `isCommitUnknown() = true`, CCM membiarkan transaksi `PARTIALLY_COMMITTED` dan tetap menahan lock-nya. Saat restart, COMMIT yang terpotong dibuang sebagai ekor rusak, sehingga transaksi itu di-undo.

## Peristiwa transaksi

Selain perubahan data, log mencatat peristiwa yang menentukan nasib transaksi.

| Jenis | Ditulis oleh | Kapan | Arti bagi recovery |
| --- | --- | --- | --- |
| `BEGIN` | CCM melalui `logBegin` | Transaksi dimulai, termasuk auto-commit | Transaksi mulai dikenal |
| `COMMIT` | CCM melalui `logCommit` | Sebelum status COMMITTED dilaporkan | Perubahannya di-redo |
| `COMPENSATION` | FRM | Satu perubahan selesai dibatalkan | Penanda undo per perubahan |
| `ABORT` | CCM melalui `logAbort`, atau FRM saat recovery | Setelah seluruh undo selesai | Pembatalan selesai |
| `CHECKPOINT` | FRM | Checkpoint selesai | Batas awal crash recovery |
| `SCHEMA_CHANGE` | CCM melalui `logSchemaChange` | CREATE TABLE, DROP TABLE, CREATE INDEX | Perubahan katalog yang dapat di-undo dan di-redo |

COMMIT memiliki aturan ketat. CCM baru melaporkan `COMMITTED` setelah `logCommit` kembali dengan sukses, karena saat itu COMMIT dan semua catatan sebelumnya sudah persisten. ABORT juga ketat: `LogManager.logAbort` menolak mencatat ABORT selama masih ada perubahan tanpa COMPENSATION, dengan pesan `Rollback belum selesai untuk T<id>`. Dengan demikian, ABORT selalu berarti pembatalan selesai, bukan sekadar pembatalan diminta.

> [!warning] Miskonsepsi umum
> SELECT di luar `BEGIN` tetap menulis log, yaitu pasangan BEGIN dan COMMIT, karena QP menjalankannya sebagai transaksi auto-commit. Yang tidak menulis log adalah pembacaan itu sendiri: permintaan baca murni tidak menghasilkan catatan perubahan.

## Menampilkan isi log

FR-03 meminta fasilitas baca untuk pengujian dan penelusuran kesalahan. Interface `LogViewer` menyediakan `readLogs(txId)` untuk daftar catatan dalam urutan LSN dan `showLogs(txId)` untuk bentuk teks, dengan txId opsional sebagai filter. Pembacaan hanya menyalin daftar di memori, sehingga isi log tidak berubah, dan log kosong menghasilkan teks `(log kosong)` tanpa error.

Driver menampilkan log melalui opsi `--show-log <skenario> [txId]`, yang membaca log persisten setelah proses penulisnya mati. CLI server tidak menyediakan perintah tampilan log, sehingga skenario demonstrasi memakai program kecil `WalDump` yang membaca salinan folder `wal/` melalui `LogManager.showLogs`.

## Rollback

Rollback membatalkan seluruh perubahan satu transaksi aktif atas permintaan CCM, baik karena perintah `ABORT;`, korban deadlock, pelanggaran protokol, error di tengah transaksi, maupun koneksi klien yang terputus. Semua alasan itu melewati satu alur yang sama: CCM mengubah status menjadi `FAILED` sambil menahan lock, memanggil `rollback(txId)`, lalu memanggil `logAbort(txId)`, dan baru setelah itu melepas lock.

### Urutan dan cara undo

`RollbackManager` membaca log transaksi dari catatan terbaru ke catatan terlama. Urutan terbalik ini penting ketika satu record diubah berkali-kali: nilai 100 yang diubah menjadi 120 lalu 150 harus dikembalikan menjadi 120 lebih dahulu, baru kemudian 100.

| Operasi asli | Cara undo melalui `SmPort.writeAt` |
| --- | --- |
| INSERT | Menulis before-image `absent` pada RID itu, sehingga record hilang |
| UPDATE | Menulis before-image pada RID yang sama |
| DELETE | Menulis kembali record lama pada RID yang sama |
| SCHEMA_CHANGE | Mengembalikan katalog dan indeks melalui `restoreSchema` |

Untuk setiap perubahan, FRM lebih dahulu menulis catatan COMPENSATION yang merujuk LSN perubahan asli dan memastikannya persisten. Setelah itu, FRM menyuruh SM menulis before-image dengan LSN catatan COMPENSATION tersebut sebagai pageLSN. Catatan ini sama dengan compensation log record `<Ti, Xj, V1>` pada slide kuliah, dan urutannya mengikuti WAL: catatan undo persisten sebelum halaman hasil undo boleh ditulis.

### Permintaan ulang dan permintaan tidak sah

Rollback aman diulang. Perubahan yang sudah memiliki COMPENSATION dilewati, kecuali COMPENSATION terbaru yang penulisan SM-nya mungkin belum selesai saat kegagalan terjadi; perubahan itu ditulis ulang dengan before-image dan LSN yang sama. Setelah ABORT tercatat, rollback berikutnya tidak mengubah apa pun. Permintaan yang tidak sah menghasilkan status yang jelas: transaksi committed ditolak dengan `INVALID_STATE`, dan ID yang tidak dikenal ditolak dengan `NOT_FOUND`.

## Checkpoint

Tanpa checkpoint, crash recovery harus memproses log sejak awal. Checkpoint menandai titik ketika seluruh data sampai LSN tertentu dijamin sudah ada di disk, sehingga recovery cukup mulai dari LSN sesudahnya. SQLike memakai quiescent checkpoint di `CheckpointManager` dengan lima langkah sesuai guidebook.

1. Menahan `BEGIN` baru melalui `pauseNewTransactions()` pada CCM.
2. Menunggu transaksi aktif selesai paling lama 30 detik. Transaksi aktif tetap boleh berjalan, karena jika ikut dibekukan, checkpoint menunggu selamanya.
3. Mencatat LSN terakhir sebagai `flushedThroughLSN`, memastikan log persisten sampai LSN itu, lalu menyuruh SM menulis semua halaman kotor dan membuat snapshot.
4. Menulis catatan CHECKPOINT berisi `flushedThroughLSN` dan ID snapshot, lalu memastikannya persisten.
5. Membuka kembali transaksi baru melalui `resumeTransactions()` di blok `finally`, baik checkpoint berhasil maupun gagal.

Catatan CHECKPOINT ditulis paling akhir. Akibatnya, checkpoint yang gagal di tengah tidak meninggalkan catatan apa pun dan tidak pernah dipakai sebagai dasar recovery. Checkpoint dapat dipicu manual melalui `checkpoint()` dan berjalan berkala setiap 60 detik melalui `CheckpointScheduler` setelah `recover()` berhasil; nilai interval dan batas tunggu terdokumentasi sebagai `DEFAULT_CHECKPOINT_INTERVAL` dan `DEFAULT_IDLE_TIMEOUT` di `FrmConfig`. Checkpoint manual, checkpoint berkala, dan pemulihan historis memakai satu maintenance lock, dan checkpoint tidak pernah menghapus log, sehingga riwayat untuk pemulihan historis tetap utuh.

> [!warning] Miskonsepsi umum
> Checkpoint berbeda dari snapshot. Checkpoint membatasi pekerjaan crash recovery, sedangkan snapshot adalah salinan keadaan data yang menjadi titik awal pemulihan historis. SQLike membuat keduanya bersamaan, tetapi fungsinya berbeda.

## Pemulihan historis

Pemulihan historis atau point-in-time recovery (PITR) mengembalikan seluruh basis data ke keadaan pada batas tertentu di masa lalu melalui `recoverTo(RecoveryTarget)`. Target dapat berupa waktu atau ID transaksi yang sudah commit.

### Menentukan batas

Batas selalu dinyatakan sebagai satu LSN. Untuk target waktu, batasnya adalah catatan terakhir yang waktunya tidak melewati target. Untuk target transaksi, batasnya adalah LSN catatan COMMIT transaksi tersebut, bukan semua ID yang lebih kecil. Setelah batas diketahui, hanya transaksi yang COMMIT-nya berada pada atau sebelum batas yang diulang, sehingga transaksi yang menulis sebelum batas tetapi commit sesudahnya tidak ikut dipulihkan.

### Langkah pemulihan

`PointInTimeRecovery.recoverTo` berjalan dalam mode pemeliharaan.

1. Memvalidasi target, menahan transaksi baru, dan menunggu transaksi aktif selesai.
2. Menyusun rencana tanpa menyentuh data: snapshot dasar terakhir yang tidak melewati batas, himpunan transaksi committed, dan daftar perubahan yang akan diulang. Target yang tidak dapat dipenuhi, misalnya transaksi tanpa COMMIT, ditolak pada tahap ini sebelum data aktif berubah.
3. Menulis penanda `pitr.inprogress`, mengembalikan snapshot, mengulang after-image perubahan terpilih menurut urutan LSN, lalu menulis semua halaman ke disk.
4. Memisahkan riwayat: log aktif ditutup sebagai epoch lama, epoch baru dimulai dengan checkpoint, dan rentang LSN setelah batas dicatat sebagai abandoned, sehingga restart tidak mengulang perubahan setelah target.
5. Membuat checkpoint atas keadaan hasil pemulihan, menghapus penanda, lalu memanggil `initAfterRecovery(maxTxId)` agar ID transaksi berlanjut dari angka terbesar seluruh riwayat, termasuk bagian yang dibuang.

Jika proses terputus setelah penanda ditulis, `recover()` pada startup berikutnya menyelesaikan PITR itu lebih dahulu. Sesuai batas cakupan spesifikasi, implementasi ini memakai snapshot dari checkpoint dan mempertahankan seluruh log selama pengujian.

> [!warning] Miskonsepsi umum
> PITR terbukti lengkap pada driver dan pengujian, tetapi tidak pada server CLI. Pada server, adapter `SmPort` di `QpServerMain` membuat snapshot hanya dengan `flushAll` dan label `snapshot-<waktu>`, tanpa menyalin berkas tabel, dan CLI tidak memiliki perintah `recoverTo`. Katakan batas ini dengan jujur bila ditanya.

## Crash recovery

### Fase recovery

`RecoveryManager.recover()` dipanggil QP saat startup dan menjalankan enam fase berurutan. Setiap fase dibungkus kode error tersendiri, sehingga kegagalan selalu menyebut fase penyebabnya.

1. Membaca log. `LogManager` membaca seluruh frame, membuang ekor yang terpotong, dan menolak log yang rusak di tengah.
2. Analisis. `RecoveryAnalyzer` mengelompokkan transaksi menjadi committed (memiliki COMMIT), aborted (memiliki ABORT), dan belum selesai (tidak memiliki keduanya). Analisis juga mencari checkpoint terakhir dan menetapkan awal pemrosesan pada `flushedThroughLSN + 1`, atau LSN 1 jika belum ada checkpoint.
3. Undo. Semua perubahan milik transaksi aborted dan belum selesai diproses dari LSN terbesar. Untuk transaksi belum selesai, FRM lebih dahulu menulis COMPENSATION yang belum ada, lalu menulis before-image.
4. Redo. Semua perubahan milik transaksi committed diulang dari LSN terkecil dengan menulis after-image.
5. Finalisasi. Transaksi belum selesai diberi catatan ABORT.
6. Flush. Semua halaman hasil recovery ditulis ke disk melalui `SmPort.flushAll`, lalu `RecoveryResult` dikembalikan dengan `lastTxId` terbesar dari seluruh log.

![Alur crash recovery dari pembacaan log sampai server siap](diagrams/keputusan-crash-recovery.svg)

### Mengapa undo dijalankan sebelum redo

Slide kuliah dan algoritma ARIES menjalankan redo untuk seluruh perubahan lebih dahulu (repeating history), lalu undo untuk transaksi yang belum selesai. SQLike memakai urutan sebaliknya dan hanya me-redo transaksi committed. Urutan ini benar karena dua alasan.

Pertama, CCM menerapkan rigorous two-phase locking pada tingkat tabel, sehingga record yang ditulis transaksi uncommitted tidak pernah ditimpa transaksi lain sebelum transaksi itu selesai. Undo transaksi uncommitted karena itu tidak pernah menghapus hasil transaksi committed yang lebih awal. Kedua, transaksi aborted dapat diikuti transaksi committed pada record yang sama. Jika redo dijalankan lebih dahulu, undo transaksi aborted yang menyusul akan menimpa nilai committed; dengan undo lebih dahulu, after-image committed yang ditulis redo menjadi nilai akhir.

Transaksi aborted tetap di-undo ulang karena catatan ABORT yang persisten tidak menjamin halaman hasil undo-nya sudah sampai disk, mengingat kebijakan no-force juga berlaku untuk hasil undo. Undo ulang itu memakai COMPENSATION yang sudah ada, sehingga tidak ada catatan ganda.

> [!example] Contoh
> Dari log skenario `uncommitted-flushed` milik driver. T2 commit pada LSN 9, sedangkan T1 dan T3 masih aktif saat crash dan halamannya sudah di disk. Recovery menulis COMPENSATION untuk T3 (LSN 12) dan untuk empat perubahan T1 dari LSN 8 mundur ke LSN 3 (LSN 13 sampai 16), lalu me-redo perubahan T2 pada LSN 5, dan menulis ABORT untuk T1 dan T3 (LSN 17 dan 18). Data akhir hanya memuat perubahan T2.

### Penerapan ulang yang aman

Redo dan undo bersifat idempoten, yaitu menjalankannya dua kali menghasilkan keadaan yang sama dengan menjalankannya sekali. Sifat ini diperoleh karena keduanya menulis gambar fisik record pada RID tertentu melalui `restoreRecord`, bukan mengulang operasi. Redo UPDATE menulis nilai 120, bukan "tambah 20", dan redo INSERT menulis record ke RID yang sama sehingga tidak membuat record ganda. Karena itu, crash di tengah recovery hanya membuat recovery berikutnya mengulang pekerjaan yang sama, dan restart setelah recovery berhasil menghasilkan data yang identik.

| Aspek | ARIES pada kuliah | SQLike |
| --- | --- | --- |
| Urutan | Analisis, redo semua, undo | Analisis, undo, redo committed saja |
| Idempotensi redo | Membandingkan pageLSN dengan LSN catatan | Menulis gambar fisik utuh tanpa perbandingan pageLSN |
| Checkpoint | Fuzzy checkpoint dengan dirty page table | Quiescent checkpoint tanpa transaksi aktif |
| Syarat kebenaran | Berlaku umum | Bergantung pada locking ketat tingkat tabel |

> [!warning] Miskonsepsi umum
> Catatan COMPENSATION tidak di-redo atau di-undo sebagai perubahan tersendiri. Recovery hanya memakainya untuk mengetahui perubahan mana yang sudah dibatalkan dan LSN mana yang dipakai saat menulis ulang before-image.

### Jika recovery gagal

Kegagalan pada fase mana pun membuat `recover()` melempar `RecoveryException` berisi nama fase dan penyebabnya. Facade FRM berpindah ke status `FAILED`, QP menandai sistem `FAILED`, dan server berhenti dengan pesan `SQLike server failed to start` tanpa membuka port. Dengan demikian, sistem tidak pernah menerima transaksi baru di atas data yang belum pulih.

Soal terkait: Latihan Failure Recovery Manager pada Peta Soal.
