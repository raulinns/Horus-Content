---
title: Peta Soal
---

## UTS

Tidak berlaku. Catatan ini menyiapkan demonstrasi tugas besar, bukan ujian.

## UAS

Tidak berlaku. Materi recovery system untuk UAS dibahas pada catatan UAS IF3140.

## Latihan Arsitektur mDBMS

### Pertanyaan demonstrasi

Komponen mana yang memanggil FRM saat sistem berjalan, dan mengapa QP tidak memanggil FRM secara langsung?

> [!example]- Jawaban
> Saat runtime, hanya CCM yang memanggil FRM untuk BEGIN, perubahan data, COMMIT, ABORT, dan rollback, sedangkan SM hanya memanggil `ensureDurable`.
>
> QP tidak memanggil FRM langsung karena izin akses dan pencatatan harus menjadi satu langkah yang dikendalikan CCM.
>
> Dengan cara itu, perubahan yang ditolak CCM tidak pernah tercatat, dan perubahan yang tercatat selalu sudah diizinkan.
>
> Pengecualiannya adalah `recover()`, yang dipanggil QP sekali saat startup.

Mengapa SM bergantung pada `IWalDurability`, bukan pada kelas `FailureRecoveryManager`?

> [!example]- Jawaban
> SM hanya membutuhkan satu kemampuan, yaitu memastikan log persisten sampai LSN tertentu sebelum menulis halaman.
>
> Menurut Dependency Inversion Principle, SM cukup bergantung pada interface kecil itu.
>
> Akibatnya, SM dapat diuji dengan implementasi tiruan dan tidak ikut berubah saat FRM berubah.

Bagaimana ketergantungan melingkar antara FRM dan CCM diselesaikan saat startup?

> [!example]- Jawaban
> FRM dibuat lebih dahulu dengan `DeferredCcmPort` yang belum terhubung.
>
> Setelah CCM dibuat dengan referensi ke FRM, port itu diikat ke CCM melalui `bind`, dan ikatan ini wajib terjadi sebelum `recover()`.
>
> Port yang belum diikat menolak setiap panggilan dengan `INVALID_STATE`, sehingga urutan yang salah langsung terlihat sebagai error.

Mengapa saat demonstrasi transaksi pada tabel `products` tertahan, padahal transaksi lain hanya menulis tabel `orders`?

> [!example]- Jawaban
> CCM SQLike mengunci pada tingkat tabel.
>
> INSERT ke `orders` memeriksa foreign key ke `products` dan `customers`, sehingga kedua tabel induk itu ikut terkunci sampai transaksi selesai.
>
> Karena itu, transaksi pembanding dipilih pada tabel `categories`, yang tidak terkait dengan `orders`.

## Latihan Failure Recovery Manager

### Pertanyaan konsep

Apa isi satu catatan perubahan, dan bagaimana INSERT dan DELETE dibedakan dari nilai NULL?

> [!example]- Jawaban
> Catatan memuat LSN, waktu, txId, jenis operasi, tabel, RID, before-image, dan after-image.
>
> Before-image INSERT dan after-image DELETE ditulis sebagai `RecordImage` dengan `exists = false` dan tanpa nilai, yang tampil sebagai `absent`.
>
> Atribut NULL berbeda karena record-nya tetap ada dan memiliki daftar nilai.

Bagaimana implementasi menjamin catatan sudah persisten sebelum halaman data ditulis?

> [!example]- Jawaban
> Setiap append di `LogManager` memanggil `FileChannel.force(true)` sebelum mengembalikan LSN.
>
> Karena itu, LSN apa pun yang dimiliki SM pasti sudah persisten.
>
> Pemanggilan `ensureDurable(pageLSN)` oleh SM sebelum menulis halaman cukup memvalidasi LSN tersebut.
>
> Jika `force` gagal, FRM melempar `WalException` dan berpindah ke status `FAILED`, sehingga operasi berikutnya ditolak.

Mengapa ABORT tidak boleh dicatat sebelum undo selesai?

> [!example]- Jawaban
> Recovery menganggap ABORT sebagai tanda pembatalan selesai.
>
> Jika ABORT dicatat lebih awal lalu sistem crash di tengah undo, sisa perubahan bisa tertinggal tanpa pernah dibatalkan.
>
> Karena itu, `logAbort` menolak dengan pesan `Rollback belum selesai untuk T<id>` selama masih ada perubahan tanpa COMPENSATION.

Mengapa recovery tetap meng-undo transaksi yang sudah memiliki catatan ABORT?

> [!example]- Jawaban
> Catatan ABORT yang persisten tidak menjamin halaman hasil undo sudah ditulis ke disk, karena halaman tetap mengikuti kebijakan no-force.
>
> Undo ulang aman karena menulis before-image yang sama pada RID yang sama.
>
> Keadaan ini diuji oleh skenario `aborted-and-committed`.

Slide kuliah menjalankan redo untuk semua transaksi lalu undo. Mengapa implementasi ini menjalankan undo lebih dahulu dan hanya me-redo transaksi committed?

> [!example]- Jawaban
> Locking ketat tingkat tabel menjamin record milik transaksi uncommitted tidak ditimpa transaksi lain.
>
> Karena itu, undo tidak pernah menghapus hasil committed yang lebih awal.
>
> Transaksi aborted dapat diikuti transaksi committed pada record yang sama.
>
> Jika redo dijalankan lebih dahulu, undo transaksi aborted akan menimpa nilai committed.
>
> Dengan undo lebih dahulu, after-image committed yang ditulis redo menjadi nilai akhir.

Mengapa redo dan undo aman dijalankan berulang kali?

> [!example]- Jawaban
> Keduanya menulis gambar fisik record pada RID tertentu, bukan mengulang operasi.
>
> Redo UPDATE menulis nilai akhir, misalnya 120, bukan menambahkan 20 lagi, dan redo INSERT menulis ke RID yang sama sehingga tidak ada record ganda.
>
> Akibatnya, crash di tengah recovery hanya membuat recovery berikutnya mengulang pekerjaan yang sama.

Mengapa checkpoint hanya menahan BEGIN baru dan tidak membekukan transaksi aktif?

> [!example]- Jawaban
> Checkpoint harus menunggu transaksi aktif selesai.
>
> Jika transaksi aktif ikut dibekukan, transaksi itu tidak pernah selesai, sehingga checkpoint menunggu selamanya.
>
> Implementasi memberi batas tunggu 30 detik dan selalu membuka kembali transaksi baru, baik checkpoint berhasil maupun gagal.

Bagaimana sistem memastikan checkpoint yang gagal tidak dipakai sebagai dasar recovery?

> [!example]- Jawaban
> Catatan CHECKPOINT ditulis paling akhir, setelah log persisten, semua halaman ditulis, dan snapshot dibuat.
>
> Checkpoint yang gagal sebelum langkah itu tidak meninggalkan catatan CHECKPOINT, sehingga analisis recovery hanya menemukan checkpoint terakhir yang selesai.

Pada pemulihan ke transaksi T1, mengapa T2 yang menulis sebelum COMMIT milik T1 tidak ikut dipulihkan?

> [!example]- Jawaban
> Target transaksi berarti batas LSN catatan COMMIT milik T1.
>
> Yang disertakan hanya transaksi yang COMMIT-nya berada pada atau sebelum batas itu.
>
> COMMIT milik T2 berada setelah batas, sehingga seluruh perubahan T2 diabaikan meskipun ditulis lebih awal.

Bagaimana PITR mencegah restart berikutnya mengulang perubahan setelah target?

> [!example]- Jawaban
> Setelah restore, log aktif dipisahkan sebagai epoch lama dan rentang LSN setelah target dicatat sebagai abandoned.
>
> FRM lalu membuat checkpoint atas keadaan hasil pemulihan, sehingga crash recovery berikutnya mulai dari keadaan itu.
>
> Penomoran txId tetap dilanjutkan dari angka terbesar seluruh riwayat, termasuk bagian yang dibuang.

## Latihan Skenario Demonstrasi

### Pertanyaan pelaksanaan

Mengapa simulasi crash memakai `kill -9`, bukan Ctrl+C?

> [!example]- Jawaban
> Ctrl+C menjalankan shutdown normal yang dapat menulis halaman buffer ke disk, sehingga redo tidak benar-benar diuji.
>
> `kill -9` mengirim `SIGKILL` yang tidak dapat ditangkap, sehingga isi buffer hilang seperti saat listrik padam.
>
> Driver melakukan hal yang sama dengan `Process.destroyForcibly()` pada JVM anak.

Setelah crash, mengapa nilai committed bertahan dan nilai transaksi aktif hilang?

> [!example]- Jawaban
> Transaksi committed memiliki catatan COMMIT yang persisten, sehingga perubahannya di-redo dari after-image.
>
> Transaksi aktif tidak memiliki COMMIT, sehingga perubahannya di-undo dari before-image, diberi COMPENSATION, lalu ditutup dengan ABORT.
>
> Log setelah restart memperlihatkan COMPENSATION dan ABORT untuk transaksi aktif tersebut.

Bagaimana membuktikan bahwa recovery idempoten?

> [!example]- Jawaban
> Bunuh server lagi setelah recovery berhasil tanpa menjalankan transaksi baru, lalu nyalakan kembali.
>
> Data harus identik dengan hasil restart pertama dan tidak ada record ganda.
>
> Driver juga memeriksa hal ini secara otomatis dengan menjalankan recovery kedua pada setiap skenario crash.

Bagaimana membuktikan bahwa log yang rusak di tengah menghentikan sistem?

> [!example]- Jawaban
> Salin folder data, balik satu byte di tengah `wal/wal.log` salinan itu, lalu nyalakan server dengan salinan tersebut.
>
> Server harus berhenti dengan pesan `Cannot open WAL: Checksum mismatch at <offset>` dan tidak membuka port.
>
> Sebaliknya, byte sampah di akhir log dianggap entri terpotong, dibuang, dan server tetap menyala.

Fitur FRM mana yang tidak dapat dipicu dari CLI, dan bagaimana membuktikannya?

> [!example]- Jawaban
> Checkpoint manual, pemulihan historis, dan tampilan log tidak memiliki perintah CLI.
>
> Ketiganya dibuktikan melalui driver FRM: skenario `checkpoint-timeout`, `checkpoint-recovery`, `point-in-time-recovery`, dan opsi `--show-log`.
>
> Checkpoint berkala tetap dapat dibuktikan pada server asli dengan menunggu lebih dari 60 detik lalu menampilkan catatan CHECKPOINT baru.
