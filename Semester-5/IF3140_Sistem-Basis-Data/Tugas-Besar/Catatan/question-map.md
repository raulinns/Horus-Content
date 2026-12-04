---
title: Peta Soal
---

## UTS

Tidak berlaku. Catatan ini menyiapkan demonstrasi tugas besar, bukan ujian.

## UAS

Tidak berlaku. Materi recovery system untuk UAS dibahas pada catatan UAS IF3140.

## Latihan Arsitektur mDBMS

Pola sesi demonstrasi menurut pengalaman kelompok lain adalah skenario uji dari asisten, pertanyaan unit test, pembacaan kode singkat, pertanyaan implementasi teknis, lalu dua pertanyaan untuk setiap anggota. Pertanyaan bertanda bocoran pernah ditanyakan kepada kelompok lain; pertanyaan lain adalah prediksi.

### Pertanyaan bocoran

Apa yang terjadi jika ada query INSERT? Jelaskan alurnya di seluruh supergroup, dari CLI sampai data tersimpan.

> [!example]- Jawaban
> CLI mengirim SQL ke server, lalu QO mem-parsing, memvalidasi tabel dan kolom dengan katalog SM, dan mengembalikan query plan.
>
> QP meminta izin tulis tabel ke CCM, lalu memeriksa primary key dan foreign key; pemeriksaan foreign key ikut mengunci tabel induk secara shared.
>
> QP meminta SM mereservasi RID melalui `reserveInsert`, karena catatan log harus menyebut RID padahal record belum ada.
>
> QP membentuk `DataChange` INSERT dengan before-image `absent` dan after-image nilai baru, lalu memanggil `requestWrite` pada CCM.
>
> CCM meneruskan catatan itu tanpa mengubahnya ke `logChange` FRM; FRM menulis frame, memanggil `force`, lalu mengembalikan LSN.
>
> Dengan LSN itu, QP memanggil `beginApply`, SM menyisipkan record pada RID hasil reservasi dengan pageLSN tersebut, lalu QP memanggil `endApply`.
>
> Saat halaman itu kelak ditulis ke disk, SM memanggil `ensureDurable(pageLSN)` lebih dahulu.
>
> Saat COMMIT, CCM memanggil `logCommit`, dan klien baru menerima `COMMITTED` setelah COMMIT persisten.

Bagaimana FRM terintegrasi dengan komponen lain?

> [!example]- Jawaban
> FRM terhubung ke tiga komponen dengan arah yang berbeda.
>
> CCM adalah satu-satunya pemanggil FRM saat runtime: BEGIN, perubahan data, perubahan skema, COMMIT, rollback, dan ABORT.
>
> SM memanggil FRM hanya melalui interface kecil `IWalDurability.ensureDurable(lsn)` sebelum menulis halaman.
>
> QP memanggil FRM sekali, yaitu `recover()` saat startup, lalu meneruskan `lastTxId` ke CCM melalui `initAfterRecovery`.
>
> Sebaliknya, FRM memanggil SM melalui `SmPort` untuk undo, redo, flush, dan snapshot.
>
> FRM juga memanggil CCM melalui `CcmPort` untuk menahan transaksi saat checkpoint dan PITR.
>
> Semua hubungan itu melewati interface di `sqlike.contract` atau port, sehingga setiap komponen dapat diganti mock saat pengujian.

### Prediksi

Mengapa QP tidak memanggil `logChange` milik FRM secara langsung?

> [!example]- Jawaban
> Izin akses dan pencatatan harus menjadi satu langkah yang dikendalikan CCM.
>
> Dengan cara itu, perubahan yang ditolak atau ditunda CCM tidak pernah tercatat, dan perubahan yang tercatat selalu sudah diizinkan.
>
> CCM juga mencatat LSN yang diberikan ke transaksi, sehingga dapat memeriksa `beginApply` dan menahan commit sampai semua penerapan selesai.

Mengapa SM bergantung pada `IWalDurability`, bukan pada kelas `FailureRecoveryManager`?

> [!example]- Jawaban
> SM hanya membutuhkan satu kemampuan, yaitu memastikan log persisten sampai LSN tertentu sebelum menulis halaman.
>
> Menurut Dependency Inversion Principle, SM cukup bergantung pada interface kecil itu, sesuai saran `flushLogUntil(lsn)` pada guidebook.
>
> Akibatnya, SM dapat diuji dengan implementasi tiruan dan tidak ikut berubah saat FRM berubah.

Bagaimana ketergantungan melingkar antara FRM dan CCM diselesaikan saat startup?

> [!example]- Jawaban
> FRM dibuat lebih dahulu dengan port CCM yang belum terhubung, lalu CCM dibuat dengan referensi ke FRM.
>
> Setelah itu, port diikat ke CCM; README dan uji integrasi memakai `DeferredCcmPort.bind`, sedangkan `QpServerMain` memakai proxy dengan holder.
>
> Ikatan wajib terjadi sebelum `recover()`, karena startup pertama membuat checkpoint dasar yang perlu menahan CCM.
>
> `DeferredCcmPort` yang belum diikat menolak setiap panggilan dengan `INVALID_STATE`, sehingga urutan yang salah langsung terlihat.

Apa yang terjadi jika log sudah tertulis, tetapi SM gagal menerapkan perubahan?

> [!example]- Jawaban
> QP gagal pada langkah apply, melepas reservasi RID, lalu membatalkan transaksi.
>
> Rollback tetap aman walaupun perubahan belum pernah diterapkan, karena undo menulis before-image utuh pada RID itu.
>
> Untuk INSERT, before-image `absent` membuat RID tetap kosong; untuk UPDATE, nilai lama ditulis ulang tanpa efek samping.
>
> Log tetap konsisten karena perubahan itu mendapat COMPENSATION, lalu transaksi ditutup dengan ABORT.

Apa yang terjadi jika transaksi di-abort di antara `requestWrite` dan penerapan ke SM?

> [!example]- Jawaban
> Setelah abort, `beginApply` ditolak CCM, sehingga SM tidak pernah menerapkan perubahan itu.
>
> Catatan perubahan tetap ada di log, sehingga rollback menulis COMPENSATION untuknya sebelum ABORT diterima.
>
> Skenario ini diuji `CcmIntegrationTests` dengan nama PRD-6 pada kedua protokol.

Mengapa transaksi pada tabel `products` tertahan, padahal transaksi lain hanya menulis tabel `orders`?

> [!example]- Jawaban
> CCM memakai rigorous two-phase locking pada tingkat tabel.
>
> INSERT ke `orders` memeriksa foreign key ke `products` dan `customers`, sehingga kedua tabel induk ikut terkunci secara shared sampai transaksi selesai.
>
> Membaca tabel induk tetap boleh, tetapi menulisnya harus menunggu; karena itu transaksi pembanding dipilih pada tabel `categories`.

Bagaimana sistem menjamin recovery selesai sebelum klien dapat bertransaksi?

> [!example]- Jawaban
> Sebelum `recover()` selesai, status FRM `NOT_STARTED` atau `RUNNING`, dan semua log, rollback, serta checkpoint ditolak dengan `INVALID_STATE`.
>
> CCM juga menolak transaksi baru sampai QP memanggil `initAfterRecovery`.
>
> QP baru membuka port dan mencetak `READY` setelah kedua langkah itu berhasil; jika recovery gagal, server berhenti.

## Latihan Failure Recovery Manager

### Pertanyaan pembuka bocoran

Kalian mengimplementasikan WAL di berkas apa, dan formatnya seperti apa?

> [!example]- Jawaban
> WAL disimpan di berkas biner `<folder data>/wal/wal.log`, bukan berkas teks.
>
> Setiap catatan disimpan sebagai frame: 4 byte panjang, 4 byte komplemen panjang, 4 byte CRC32, lalu payload hasil `DataOutputStream`.
>
> Di sebelahnya ada `wal.log.manifest` berisi daftar epoch log, `wal.log.lock` agar hanya satu proses yang menulis, dan `snapshots.catalog`.
>
> Format biner dipilih karena panjang dan checksum per frame memungkinkan FRM membedakan ekor yang terpotong dari kerusakan di tengah.

Apakah ada batas ukuran untuk WAL?

> [!example]- Jawaban
> Tidak ada batas ukuran total; log append-only dan terus tumbuh selama pengujian.
>
> Batas yang ada hanya 64 MiB per catatan di `WalFileIO.MAX`, serta LSN bertipe `long` yang praktis tidak akan habis.
>
> Keterbatasan nyata adalah memori, karena `LogManager` juga menyimpan seluruh catatan di daftar `history` saat log dibuka.
>
> Log tidak dipangkas karena FR-05 membutuhkan riwayat sejak snapshot awal; spesifikasi membolehkan log dipertahankan seluruhnya.

Kapan kalian mencatat log: setiap transaksi selesai atau kapan?

> [!example]- Jawaban
> Log dicatat pada setiap peristiwa, bukan di akhir transaksi.
>
> BEGIN dicatat saat transaksi dimulai, dan COMMIT dicatat sebelum commit dilaporkan ke klien.
>
> Di antara keduanya, satu catatan dibuat untuk setiap INSERT, UPDATE, atau DELETE sebelum perubahan itu diterapkan ke SM.
>
> Setiap catatan langsung di-force ke disk sebelum LSN-nya dikembalikan, sehingga tidak ada catatan yang hanya tinggal di memori.
>
> Jika log baru ditulis saat commit, perubahan uncommitted yang ter-evict ke disk tidak memiliki before-image dan tidak dapat di-undo.

### Pertanyaan teknis bocoran

Jelaskan algoritma crash recovery yang kalian pakai.

> [!example]- Jawaban
> Recovery berjalan otomatis saat startup sebelum server menerima koneksi, dalam enam fase di `RecoveryManager.recover`.
>
> Fase pertama membaca log, membuang ekor yang terpotong, dan menolak log yang rusak di tengah.
>
> Fase analisis mengelompokkan transaksi menjadi committed, aborted, dan belum selesai, lalu mulai dari `flushedThroughLSN + 1` checkpoint terakhir.
>
> Fase undo memproses perubahan transaksi aborted dan belum selesai dari LSN terbesar, dengan COMPENSATION baru untuk transaksi belum selesai.
>
> Fase redo menulis ulang after-image transaksi committed dari LSN terkecil.
>
> Fase finalisasi menulis ABORT untuk transaksi belum selesai, lalu fase terakhir menulis semua halaman ke disk melalui SM.
>
> Berbeda dari ARIES, undo dijalankan sebelum redo dan hanya transaksi committed yang di-redo; urutan ini benar karena locking ketat tingkat tabel.

Bagaimana atomicity dan durability diimplementasikan di FRM kalian?

> [!example]- Jawaban
> Atomicity dijamin oleh before-image dan rollback.
>
> Saat runtime, transaksi yang gagal di-undo oleh `RollbackManager` dari perubahan terbaru; setelah crash, transaksi tanpa COMMIT di-undo oleh recovery.
>
> Durability dijamin oleh after-image dan aturan COMMIT.
>
> COMMIT baru dilaporkan setelah catatannya di-force, sehingga perubahan committed yang belum sampai disk selalu dapat di-redo dari log.
>
> Keduanya bertumpu pada aturan WAL: catatan persisten sebelum halaman ditulis, yang ditegakkan oleh `force` pada setiap append dan `ensureDurable` di SM.

Misalkan ada transaksi yang gagal commit. Bagaimana mekanisme undo dan redo-nya?

> [!example]- Jawaban
> Ada tiga kemungkinan arti gagal commit, dan ketiganya berakhir dengan undo, bukan redo.
>
> Pertama, transaksi gagal sebelum COMMIT, misalnya karena error constraint atau deadlock.
>
> Pada kasus ini, CCM memanggil rollback, FRM menulis COMPENSATION dan before-image dari perubahan terbaru, lalu CCM mencatat ABORT.
>
> Kedua, sistem crash sebelum COMMIT persisten, sehingga recovery menganggap transaksi belum selesai.
>
> Recovery meng-undo perubahannya walaupun sebagian sudah di disk, lalu menulis ABORT.
>
> Ketiga, penulisan COMMIT itu sendiri gagal: FRM fail-stop dengan `isCommitUnknown`, CCM tidak melaporkan COMMITTED dan tetap menahan lock.
>
> Pada kasus ketiga, restart menentukan nasibnya: COMMIT yang terpotong dibuang sebagai ekor rusak, sehingga transaksi di-undo.
>
> Redo hanya berlaku bagi transaksi yang COMMIT-nya utuh di log.

Apa beda snapshot dan checkpoint?

> [!example]- Jawaban
> Checkpoint adalah penanda di log bahwa semua data sampai `flushedThroughLSN` sudah ada di disk, sehingga crash recovery cukup mulai sesudahnya.
>
> Snapshot adalah salinan keadaan data pada satu titik, yang menjadi titik awal pemulihan historis ke masa lalu.
>
> Checkpoint mempercepat crash recovery, sedangkan snapshot memungkinkan kembali ke keadaan lama yang sudah tertimpa.
>
> SQLike membuat snapshot di dalam setiap checkpoint dan mencatat ID-nya di catatan CHECKPOINT serta `snapshots.catalog`.

Tidak ada batas ukuran WAL. Bagaimana jika disk ternyata penuh saat menulis WAL, lalu sistem crash di tengah penulisan?

> [!example]- Jawaban
> Saat disk penuh, `write` atau `force` melempar `IOException`; `LogManager` menandai dirinya gagal dan melempar `WalException`.
>
> Facade berpindah ke `FAILED` dan menolak semua permintaan berikutnya.
>
> Akibatnya, CCM membatalkan atau menahan transaksi, dan tidak ada perubahan baru yang diterapkan tanpa log.
>
> Jika crash terjadi di tengah penulisan frame, frame terakhir hanya tertulis sebagian.
>
> Saat restart, frame itu dikenali dari sisa byte yang kurang dari panjangnya, lalu berkas dipotong pada awal frame.
>
> Catatan terpotong itu tidak pernah dilaporkan berhasil, sehingga membuangnya aman; bila itu COMMIT, transaksinya di-undo.
>
> Jika disk masih penuh saat restart, recovery gagal menulis COMPENSATION atau ABORT, server tidak menyala, dan operator harus membebaskan ruang.

### Prediksi konsep

Apa itu kebijakan steal dan no-force, dan apa akibatnya bagi recovery?

> [!example]- Jawaban
> Steal berarti halaman berisi perubahan uncommitted boleh ditulis ke disk saat eviction, sehingga recovery butuh undo.
>
> No-force berarti halaman tidak wajib ditulis saat commit, sehingga recovery butuh redo.
>
> Karena SQLike memakai keduanya, setiap catatan perubahan menyimpan before-image dan after-image.
>
> Demonstrasi crash memperlihatkan keduanya langsung pada berkas: `GHOST` uncommitted sudah di disk, sedangkan `Committed` belum.

Apa isi satu catatan perubahan, dan bagaimana INSERT dan DELETE dibedakan dari nilai NULL?

> [!example]- Jawaban
> Catatan memuat LSN, waktu, txId, jenis operasi, tabel, RID, before-image, dan after-image.
>
> Before-image INSERT dan after-image DELETE ditulis sebagai `RecordImage` dengan `exists = false` dan daftar nilai kosong, yang tampil sebagai `<record absent>`.
>
> Atribut NULL berbeda karena record-nya tetap ada dan memiliki daftar nilai; facade menolak `RecordImage` absent yang membawa nilai.

Mengapa setiap catatan langsung di-force? Apa kelemahannya?

> [!example]- Jawaban
> Force pada setiap append membuat LSN yang dikembalikan selalu persisten, sehingga tidak ada jendela ketika catatan hanya ada di memori.
>
> Akibatnya, aturan WAL terpenuhi tanpa melacak `flushedLSN`, dan `ensureDurable` cukup memvalidasi LSN.
>
> Kelemahannya adalah throughput, karena setiap catatan membutuhkan satu `fsync`.
>
> DBMS produksi memakai buffer log dan group commit, yaitu satu `fsync` untuk banyak COMMIT, tetapi itu menambah kerumitan yang tidak diperlukan tugas ini.

Bagaimana LSN dijamin unik saat banyak transaksi menulis bersamaan, dan bagaimana penomoran berlanjut setelah restart?

> [!example]- Jawaban
> Semua method publik `LogManager` bersifat `synchronized`.
>
> Akibatnya, pembuatan LSN, penulisan frame, `force`, dan penambahan ke memori terjadi sebagai satu langkah yang tidak tersela.
>
> LSN berikutnya selalu `lastLsn + 1`, dan `lastLsn` baru berubah setelah penulisan berhasil.
>
> Saat log dibuka, semua frame dibaca ulang, LSN diperiksa berurutan tanpa celah, lalu `lastLsn` dilanjutkan dari catatan terakhir.
>
> `WalTests` memiliki kasus transaksi bersamaan yang memeriksa tidak ada LSN ganda.

Apa itu catatan COMPENSATION, dan mengapa diperlukan?

> [!example]- Jawaban
> COMPENSATION adalah catatan bahwa satu perubahan sudah dibatalkan; isinya before-image yang ditulis dan `undoOfLSN` yang merujuk perubahan aslinya.
>
> Catatan ini membuat undo juga mengikuti WAL, karena COMPENSATION di-force sebelum SM menulis before-image dengan LSN tersebut.
>
> Catatan ini juga membuat undo dapat dilanjutkan setelah gagal: perubahan yang sudah memiliki COMPENSATION tidak dikompensasi lagi.
>
> Konsep ini sama dengan compensation log record `<Ti, Xj, V1>` pada slide kuliah.

Mengapa ABORT tidak boleh dicatat sebelum undo selesai?

> [!example]- Jawaban
> Recovery menganggap ABORT sebagai tanda pembatalan selesai.
>
> Jika ABORT dicatat lebih awal lalu sistem crash di tengah undo, recovery berikutnya tidak tahu bahwa masih ada perubahan yang belum dibatalkan.
>
> Karena itu, `logAbort` menolak dengan pesan `Rollback belum selesai untuk T<id>` selama masih ada perubahan tanpa COMPENSATION.

Mengapa recovery tetap meng-undo transaksi yang sudah memiliki catatan ABORT?

> [!example]- Jawaban
> Catatan ABORT yang persisten tidak menjamin halaman hasil undo sudah ditulis ke disk, karena hasil undo juga mengikuti no-force.
>
> Undo ulang aman karena menulis before-image yang sama pada RID yang sama, memakai COMPENSATION yang sudah ada tanpa membuat catatan baru.
>
> Keadaan ini diuji skenario driver `aborted-and-committed`.

Slide kuliah menjalankan redo untuk semua transaksi lalu undo. Mengapa implementasi kalian menjalankan undo lebih dahulu?

> [!example]- Jawaban
> Locking ketat tingkat tabel menjamin record milik transaksi uncommitted tidak ditimpa transaksi lain sebelum transaksi itu selesai.
>
> Karena itu, undo tidak pernah menghapus hasil committed yang lebih awal.
>
> Sebaliknya, transaksi aborted dapat diikuti transaksi committed pada record yang sama.
>
> Jika redo dijalankan lebih dahulu, undo transaksi aborted akan menimpa nilai committed; dengan undo lebih dahulu, after-image committed menjadi nilai akhir.
>
> Kelemahannya, kebenaran urutan ini bergantung pada protokol CCM, sedangkan repeating history ARIES berlaku umum.

Mengapa redo dan undo aman dijalankan berulang kali?

> [!example]- Jawaban
> Keduanya menulis gambar fisik record pada RID tertentu melalui `restoreRecord`, bukan mengulang operasi.
>
> Redo UPDATE menulis nilai akhir, misalnya 120, bukan menambahkan 20 lagi, dan redo INSERT menulis ke RID yang sama sehingga tidak ada record ganda.
>
> Karena itu, SQLike tidak perlu membandingkan pageLSN seperti ARIES.

Apa yang terjadi jika sistem crash di tengah recovery atau di tengah rollback?

> [!example]- Jawaban
> Recovery berikutnya mengulang pekerjaan yang sama dari awal.
>
> COMPENSATION yang sudah persisten dipakai ulang, sedangkan yang belum ada ditulis; ABORT hanya ditulis bila belum ada.
>
> Karena redo dan undo idempoten, hasil akhirnya sama dengan recovery yang tidak terputus.
>
> `RecoveryTest` menguji hal ini pada kasus mid-undo interruption, yang memeriksa ABORT hanya ditulis sekali.

Apa yang terjadi jika crash terjadi di tengah checkpoint?

> [!example]- Jawaban
> Catatan CHECKPOINT ditulis paling akhir, setelah log persisten, semua halaman ditulis, dan snapshot dibuat.
>
> Jika crash terjadi sebelum langkah itu, tidak ada catatan CHECKPOINT baru, sehingga recovery memakai checkpoint selesai sebelumnya.
>
> Halaman yang sempat ditulis tidak merusak apa pun, karena recovery tetap me-redo dan meng-undo dari checkpoint lama.

Mengapa checkpoint hanya menahan BEGIN baru dan tidak membekukan transaksi aktif?

> [!example]- Jawaban
> Checkpoint quiescent harus menunggu sampai tidak ada transaksi aktif.
>
> Jika transaksi aktif ikut dibekukan, transaksi itu tidak pernah selesai, sehingga checkpoint menunggu selamanya.
>
> Implementasi memberi batas tunggu 30 detik dan selalu memanggil `resumeTransactions` di blok `finally`, baik checkpoint berhasil maupun gagal.

Apa beda quiescent checkpoint dan fuzzy checkpoint?

> [!example]- Jawaban
> Quiescent checkpoint menunggu semua transaksi selesai.
>
> Akibatnya, daftar transaksi aktif saat checkpoint selalu kosong dan tidak ada transaksi yang melintasi checkpoint.
>
> Fuzzy checkpoint pada ARIES berjalan sambil transaksi aktif dan mencatat transaction table serta dirty page table.
>
> Quiescent lebih sederhana dan cukup untuk tugas ini, tetapi menahan transaksi baru selama checkpoint berlangsung.

Checkpoint tidak menghapus log. Bagaimana jika log terus membesar?

> [!example]- Jawaban
> Log sengaja dipertahankan karena FR-05 membutuhkan semua perubahan sejak snapshot dasar.
>
> Spesifikasi menyatakan pengarsipan WAL dan rotasi snapshot tidak wajib.
>
> Jika ingin memangkas, bagian log sebelum snapshot tertua yang masih dibutuhkan dapat diarsipkan, karena crash recovery hanya membaca sejak checkpoint terakhir.
>
> Mekanisme epoch dan manifest pada `LogManager` sudah menjadi dasar pemisahan berkas log seperti itu.

Pada pemulihan ke transaksi T1, mengapa T2 yang menulis sebelum COMMIT milik T1 tidak ikut dipulihkan?

> [!example]- Jawaban
> Target transaksi berarti batas LSN catatan COMMIT milik T1.
>
> Yang diulang hanya transaksi yang COMMIT-nya berada pada atau sebelum batas itu.
>
> COMMIT milik T2 berada setelah batas, sehingga seluruh perubahan T2 diabaikan walaupun ditulis lebih awal.

Bagaimana PITR mencegah restart berikutnya mengulang perubahan setelah target?

> [!example]- Jawaban
> Setelah restore, log aktif ditutup sebagai epoch lama dan epoch baru dimulai dengan checkpoint.
>
> Rentang LSN setelah target dicatat sebagai abandoned di katalog snapshot, sehingga diabaikan oleh rencana PITR berikutnya.
>
> FRM juga membuat checkpoint atas hasil restore, sehingga crash recovery berikutnya mulai dari keadaan itu.
>
> Penomoran txId tetap dilanjutkan dari angka terbesar seluruh riwayat, termasuk bagian yang dibuang.

Bagaimana FRM membedakan entri terakhir yang terpotong dari kerusakan di tengah log?

> [!example]- Jawaban
> Jika sisa byte di akhir berkas lebih pendek daripada header atau payload frame, frame itu dianggap terpotong dan berkas dipotong pada awal frame.
>
> Jika frame utuh tetapi CRC32 tidak cocok, atau komplemen panjang tidak cocok, log dianggap rusak.
>
> Log rusak menghentikan pembukaan log dengan pesan `Checksum mismatch at <offset>` atau `Corrupt frame header at <offset>`, dan server tidak menyala.

Bagaimana jika SM memindahkan record sehingga RID berubah?

> [!example]- Jawaban
> Guidebook meminta relokasi dicatat sebagai DELETE pada RID lama lalu INSERT pada RID baru.
>
> Alasannya, log append-only tidak pernah ditulis ulang, dan undo serta redo bergantung pada RID yang tercatat.
>
> Undo DELETE pada SQLike mengembalikan record ke RID yang sama melalui `restoreRecord`.
>
> Karena itu, guidebook mewajibkan SM tidak memakai ulang slot hasil DELETE sebelum transaksi penghapusnya selesai.

Apa yang terjadi jika CCM meminta rollback untuk transaksi yang sudah commit, sudah di-abort, atau tidak dikenal?

> [!example]- Jawaban
> Transaksi committed ditolak dengan `INVALID_STATE`, karena perubahannya tidak boleh dibatalkan.
>
> Transaksi yang sudah memiliki ABORT langsung kembali tanpa mengubah data.
>
> ID yang tidak pernah muncul di log ditolak dengan `NOT_FOUND`.

Mengapa txId harus dilanjutkan dari angka terbesar di log setelah recovery?

> [!example]- Jawaban
> Jika txId lama dipakai ulang, catatan transaksi baru tercampur dengan catatan transaksi lama yang sudah selesai.
>
> Recovery berikutnya dapat salah mengklasifikasi transaksi, misalnya menganggap transaksi baru sudah commit karena COMMIT lama.
>
> Karena itu, `recover()` mengembalikan `lastTxId`, QP meneruskannya ke `initAfterRecovery`, dan `LogManager.logBegin` menolak txId yang sudah pernah dipakai.

Bagaimana alur jika transaksi menjadi korban deadlock?

> [!example]- Jawaban
> CCM memilih tepat satu korban dari siklus wait-for graph.
>
> Korban mengikuti alur abort yang sama: status `FAILED` dengan lock tetap ditahan, `rollback` di FRM, `logAbort`, lalu lock dilepas.
>
> Bagi FRM, korban deadlock tidak berbeda dari `ABORT;` biasa.

Apa yang terjadi jika recovery gagal?

> [!example]- Jawaban
> `recover()` melempar `RecoveryException` yang menyebut fase penyebabnya, misalnya `UNDO_FAILED` atau `FLUSH_FAILED`.
>
> Facade berpindah ke `FAILED`, QP menandai sistem `FAILED`, dan server berhenti dengan pesan `SQLike server failed to start` tanpa membuka port.
>
> Restart berikutnya menjalankan recovery dari awal dan memakai ulang COMPENSATION serta ABORT yang sudah persisten.

## Latihan Peta Kode dan Pengujian

### Pertanyaan bocoran

Unit test kalian apa saja?

> [!example]- Jawaban
> FRM memiliki 104 kasus unit test dalam lima kelas, 11 uji integrasi dengan CCM asli, dan 10 skenario driver; semuanya lulus.
>
> `WalTests` (13) menguji LSN, restart, transaksi bersamaan, checksum, dan ekor terpotong.
>
> `RollbackTests` (12) menguji urutan terbalik, COMPENSATION, permintaan ulang, serta transaksi committed dan tak dikenal.
>
> `MaintenanceTests` (18) menguji checkpoint, timeout, PITR waktu dan transaksi, serta penanda PITR yang terputus.
>
> `RecoveryTest` (50) menguji gerbang startup, analisis, redo, undo, log rusak, idempotensi, dan kegagalan recovery.
>
> `DdlRecoveryTests` (11) menguji CREATE dan DROP TABLE pada recovery dan PITR.
>
> Semua kelas uji bukan JUnit, sehingga dijalankan dengan `java` atau skrip `run-*.sh`.

### Prediksi

Tunjukkan di kode tempat aturan WAL ditegakkan.

> [!example]- Jawaban
> Di FRM, `LogManager.append` pada `log/LogManager.java:401` menulis frame lalu memanggil `channel.force(true)` sebelum LSN dikembalikan.
>
> Di SM, `BufferPoolManager` memanggil `wal.ensureDurable(pageLSN)` sebelum `flushAll` dan sebelum satu halaman ditulis.
>
> Komentar di kode menegaskan bahwa halaman tidak ditulis bila panggilan itu gagal.
>
> Di CCM, `logWrite` dipanggil sebelum izin diberikan, dan QP baru menerapkan perubahan setelah menerima LSN.

Tunjukkan bagaimana recovery memilih titik awal dan menyusun daftar undo serta redo.

> [!example]- Jawaban
> `RecoveryAnalyzer.analyze` mencari catatan CHECKPOINT dari belakang dan menetapkan `startLsn = flushedThroughLSN + 1`, atau 1 bila tidak ada.
>
> Perubahan dengan LSN sejak titik awal milik transaksi committed masuk daftar redo dan diurutkan naik.
>
> Perubahan milik transaksi lain masuk daftar undo dan diurutkan turun.
>
> Analisis juga menolak log yang tidak konsisten, misalnya LSN ganda, COMPENSATION yang merujuk transaksi lain, atau transaksi dengan COMMIT dan ABORT.

Mengapa kode FRM memakai port `SmPort` dan `CcmPort`, bukan langsung `IStorageManager` dan `IConcurrencyControlManager`?

> [!example]- Jawaban
> Port hanya berisi operasi yang dibutuhkan FRM, sehingga FRM tidak bergantung pada seluruh kontrak SM dan CCM.
>
> Adapter menerjemahkan port ke komponen asli dan mengubah `StorageException` menjadi `FrmException` dengan komponen penyebab yang benar.
>
> Port yang sama diimplementasikan `MockStorageManager` dan `MockCCM`, sehingga driver dan unit test berjalan tanpa komponen lain.

Bagaimana `MockStorageManager` mensimulasikan buffer dan disk?

> [!example]- Jawaban
> Map di memori berperan sebagai buffer pool, sedangkan berkas `tables/*.tbl` berperan sebagai disk.
>
> `flushAll` dan `evict(table)` memanggil `ensureDurable(pageLSN)` lebih dahulu, lalu menulis berkas secara atomik.
>
> Karena data yang belum di-flush hanya ada di memori JVM anak, membunuh JVM itu benar-benar menghilangkan perubahan yang belum ditulis.

Bagaimana driver mensimulasikan crash tanpa graceful shutdown?

> [!example]- Jawaban
> `CrashSimulator` menjalankan skenario di JVM anak melalui `CrashWorker run`.
>
> Setelah anak mencetak `FRM-CRASH-POINT`, driver memanggil `process.destroyForcibly()`, sehingga tidak ada shutdown hook atau flush.
>
> JVM baru lalu hanya memanggil `recover()` dan keluar, dan langkah itu diulang sekali untuk memeriksa idempotensi.

## Latihan Skenario Demonstrasi

### Pertanyaan pelaksanaan

Mengapa simulasi crash memakai `kill -9`, bukan Ctrl+C?

> [!example]- Jawaban
> Ctrl+C menjalankan shutdown normal yang dapat menulis halaman buffer ke disk, sehingga redo tidak benar-benar diuji.
>
> `kill -9` mengirim `SIGKILL` yang tidak dapat ditangkap, sehingga isi buffer hilang seperti saat listrik padam.
>
> Pemeriksaan `grep` setelah kill membuktikan berkas data tidak berubah saat proses mati.

Mengapa server dijalankan dengan `--buffer-frames 4`?

> [!example]- Jawaban
> Buffer pool kecil membuat halaman cepat dikeluarkan dari buffer, sehingga halaman berisi perubahan uncommitted benar-benar ditulis ke disk.
>
> Dengan cara itu, demonstrasi memperlihatkan steal secara nyata, bukan hanya menurut teori.
>
> Buffer default cukup besar untuk basis data contoh, sehingga perubahan uncommitted biasanya tetap di memori sampai crash.
>
> Pada uji coba, buffer empat halaman baru memindahkan baris `GHOST` ke disk setelah dua SELECT ke tabel lain, sehingga kedua SELECT itu wajib dijalankan.

Setelah crash, mengapa nilai committed bertahan dan nilai transaksi aktif hilang?

> [!example]- Jawaban
> Transaksi committed memiliki COMMIT persisten, sehingga perubahannya di-redo dari after-image.
>
> Transaksi aktif tidak memiliki COMMIT, sehingga perubahannya di-undo dari before-image, diberi COMPENSATION, lalu ditutup dengan ABORT.
>
> Berkas data membuktikan keduanya: sebelum restart nilai uncommitted ada dan nilai committed belum ada, sesudah restart sebaliknya.

Mengapa transaksi yang tertahan saat crash mendapat ABORT tanpa COMPENSATION?

> [!example]- Jawaban
> Transaksi itu sudah memiliki BEGIN, tetapi masih menunggu lock sehingga belum pernah menulis catatan perubahan.
>
> Recovery menganggapnya belum selesai, sehingga menulis ABORT.
>
> Karena tidak ada perubahan yang perlu dibatalkan, tidak ada COMPENSATION.

Bagaimana demonstrasi end-to-end memenuhi FR-08?

> [!example]- Jawaban
> Saat crash terdapat tiga transaksi dengan nasib berbeda: satu committed, satu aktif dengan UPDATE dan INSERT, dan satu aktif yang tertahan lock.
>
> Sebelumnya juga ada transaksi aborted yang mengubah record yang sama dua kali, menyisipkan, dan menghapus.
>
> Crash dibuat dengan `kill -9`, recovery berjalan di proses baru, dan hasilnya dibandingkan dengan nilai yang diharapkan.
>
> Kombinasi lain, termasuk recovery dengan checkpoint dan PITR, dibuktikan driver dengan status lulus atau gagal untuk setiap skenario.

Bagaimana membuktikan bahwa recovery idempoten?

> [!example]- Jawaban
> Bunuh server lagi setelah recovery berhasil tanpa menjalankan transaksi baru, lalu nyalakan kembali.
>
> Data harus identik dengan hasil restart pertama dan tidak ada record ganda.
>
> Driver juga memeriksanya otomatis dengan menjalankan recovery kedua pada setiap skenario crash.

Fitur FRM mana yang tidak dapat dipicu dari CLI, dan bagaimana membuktikannya?

> [!example]- Jawaban
> Checkpoint manual, pemulihan historis, dan tampilan log tidak memiliki perintah CLI.
>
> Checkpoint manual dan PITR dibuktikan melalui skenario driver `checkpoint-timeout`, `checkpoint-recovery`, dan `point-in-time-recovery`.
>
> Tampilan log dibuktikan dengan `--show-log` pada driver dan program `WalDump` pada server.
>
> Checkpoint berkala tetap dapat dibuktikan pada server dengan menunggu lebih dari 60 detik.

Jika asisten meminta PITR dijalankan pada server CLI, apa jawaban yang jujur?

> [!example]- Jawaban
> CLI tidak memiliki perintah pemulihan historis, dan adapter snapshot pada `QpServerMain` hanya melakukan `flushAll` tanpa menyalin berkas tabel.
>
> Karena itu, PITR pada server tidak memenuhi syarat snapshot yang konsisten.
>
> Implementasi PITR milik FRM lengkap dan teruji pada driver, `MaintenanceTests`, dan `DdlRecoveryTests`.
>
> Jadi, yang kurang adalah penyambungan snapshot SM asli di server, bukan logika PITR milik FRM.
