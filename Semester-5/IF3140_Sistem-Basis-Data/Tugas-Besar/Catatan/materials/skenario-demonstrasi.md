---
title: Skenario Demonstrasi
---

## Rencana demonstrasi

Demonstrasi bergerak dari bukti sistem utuh ke bukti terisolasi. Urutan ini dipilih karena asisten biasanya membuka sesi dengan skenario uji melalui CLI Query Processor, lalu menanyakan unit test dan kode. Bukti pada server asli memperlihatkan bahwa FRM benar-benar bekerja bersama QP, CCM, dan SM, sedangkan driver membuktikan acceptance criteria yang tidak dapat dipicu dari CLI.

| Babak | Isi | Kebutuhan yang dibuktikan | Waktu |
| --- | --- | --- | --- |
| Persiapan | Build bersih, program `WalDump`, empat terminal | Prasyarat | Sebelum sesi |
| Rollback end-to-end | `ABORT;` melalui CLI lalu isi log | FR-01, FR-02, FR-03, FR-04 | 3 menit |
| Crash end-to-end | Tiga transaksi, bukti disk sebelum dan sesudah, `kill -9`, restart dua kali | FR-07, FR-08 | 6 menit |
| Checkpoint dan ketahanan log | Checkpoint berkala, log terpotong, log rusak | FR-06, FR-07 | 3 menit |
| Driver FRM | Sepuluh skenario, tampilan log persisten | FR-01 sampai FR-09, terutama FR-05 | 3 menit |
| Bukti tambahan | Unit test dan uji integrasi bila diminta | Semua | Sesuai permintaan |

Seluruh perintah dan keluaran pada halaman ini dijalankan ulang pada 4 Desember 2026 di Linux dengan JDK 21 dan Maven 3.10, dari commit `e9eb273` branch `main`. Semua perintah dijalankan dari folder root repositori `Tubes`.

## Persiapan

### Build bersih

Jalankan build bersih sebelum sesi. Build inkremental pernah gagal dengan error `method does not override or implement a method from a supertype` karena kelas lama tertinggal di folder `target/`, dan build bersih menghapus kelas lama itu. Opsi `-o` (offline) dapat dipakai bila plugin Maven sudah pernah diunduh.

```bash
mvn -o -q clean compile
```

Skrip `run-server.sh` dan `run-client.sh` tidak memiliki izin eksekusi, sehingga selalu panggil keduanya dengan `bash`. Gunakan port selain 5432 bila PostgreSQL sedang berjalan.

### Program pembaca log server

CLI tidak memiliki perintah tampilan log, sedangkan driver hanya membaca folder skenarionya sendiri. Untuk membaca log server tanpa mengubahnya, simpan program berikut sebagai `~/WalDump.java`. Program ini menyalin berkas `wal.log*` ke folder sementara, membaca salinannya dengan `LogManager.showLogs`, lalu menghapus salinan, sehingga log server dan kunci berkasnya tidak tersentuh walaupun server sedang menyala.

```java
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Stream;

import sqlike.frm.log.LogManager;

public class WalDump {
    public static void main(String[] args) throws Exception {
        Path source = Path.of(args[0]).toAbsolutePath();
        Long txId = null;
        if (args.length > 1) {
            txId = Long.parseLong(args[1]);
        }

        Path copy = Files.createTempDirectory("waldump-");
        List<Path> files;
        try (Stream<Path> listing = Files.list(source)) {
            files = listing.toList();
        }
        for (Path file : files) {
            String name = file.getFileName().toString();
            if (Files.isRegularFile(file) && name.startsWith("wal.log") && !name.endsWith(".lock")) {
                Files.copy(file, copy.resolve(name));
            }
        }

        LogManager log = new LogManager(copy.resolve("wal.log").toString());
        try {
            System.out.println(log.showLogs(txId));
        } finally {
            log.close();
        }

        List<Path> leftovers;
        try (Stream<Path> walk = Files.walk(copy)) {
            leftovers = walk.sorted(Comparator.reverseOrder()).toList();
        }
        for (Path path : leftovers) {
            Files.deleteIfExists(path);
        }
    }
}
```

Program dijalankan langsung dari berkas sumber. Argumen kedua bersifat opsional dan menyaring catatan berdasarkan txId.

```bash
java -cp failure-recovery/target/classes:shared/target/classes ~/WalDump.java /tmp/sqlike-demo/wal
```

### Tata letak terminal

Siapkan empat terminal di folder `Tubes`: terminal S untuk server, terminal A dan B untuk dua klien, serta terminal L untuk pembaca log, pemeriksaan disk, `kill`, dan driver. Hapus data demonstrasi lama agar server mulai dari keadaan awal yang diketahui.

```bash
rm -rf /tmp/sqlike-demo
```

Nyalakan server di terminal S dengan buffer kecil. Opsi `--buffer-frames 4` membuat buffer pool hanya berisi empat halaman, sehingga eviction terjadi cepat dan efek steal dapat diperlihatkan pada disk.

```bash
bash run-server.sh --data /tmp/sqlike-demo --port 5544 --buffer-frames 4
```

Tunggu sampai muncul `SQLike mDBMS Server READY on port 5544`. Jelaskan bahwa baris itu baru tampil setelah `recover()` selesai dan `initAfterRecovery` dipanggil, sehingga recovery selalu mendahului transaksi baru. Folder data berisi `data/` untuk berkas tabel dan katalog serta `wal/` untuk log.

## Babak rollback end-to-end

Babak ini membuktikan bahwa `ABORT;` dari pengguna mengalir dari QP ke CCM, lalu ke FRM, dan berakhir di SM asli. Buka klien di terminal A.

```bash
bash run-client.sh --port 5544
```

Ketik perintah berikut satu per satu. Tabel `orders` dipilih karena tidak dirujuk foreign key tabel lain, sehingga DELETE tidak ditolak.

```sql
SELECT * FROM orders WHERE order_id <= 3;
BEGIN;
UPDATE orders SET quantity = 100 WHERE order_id = 1;
UPDATE orders SET quantity = 200 WHERE order_id = 1;
INSERT INTO orders VALUES (9001, 1, 1, 5, 50.0, 'NEW');
DELETE FROM orders WHERE order_id = 2;
SELECT * FROM orders WHERE order_id <= 3;
ABORT;
SELECT * FROM orders WHERE order_id <= 3;
SELECT * FROM orders WHERE order_id = 9001;
```

| Titik | Hasil yang diharapkan |
| --- | --- |
| Sebelum `BEGIN;` | Order 1 `quantity = 2`, order 2 dan 3 ada |
| `BEGIN;` | `BEGIN: ACTIVE txId=2` |
| Sebelum `ABORT;` | Order 1 `quantity = 200`, order 2 hilang |
| `ABORT;` | `ABORT: ABORTED` |
| Setelah `ABORT;` | Order 1 kembali `quantity = 2`, order 2 kembali, order 9001 `0 row(s) returned` |

Lanjutkan dengan menampilkan log transaksi itu di terminal L. Ganti angka 2 dengan txId pada baris `BEGIN: ACTIVE txId=...` bila berbeda.

```bash
java -cp failure-recovery/target/classes:shared/target/classes ~/WalDump.java /tmp/sqlike-demo/wal 2
```

Log yang diharapkan berbentuk BEGIN (LSN 4), dua UPDATE pada RID yang sama (LSN 5 dan 6), INSERT dengan before-image `<record absent>` (LSN 7), DELETE dengan after-image `<record absent>` (LSN 8), empat COMPENSATION dalam urutan terbalik (LSN 9 sampai 12), lalu ABORT (LSN 13). Tunjukkan bahwa COMPENSATION pertama mengembalikan record DELETE, COMPENSATION kedua menghapus record INSERT, dan dua COMPENSATION terakhir mengembalikan nilai 100 lalu 2. Bentuk ini membuktikan FR-01 (before dan after-image), FR-02 (BEGIN dan ABORT setelah undo), FR-03 (tampilan log dengan filter), dan FR-04 (undo terbalik).

> [!example] Contoh
> Log memuat BEGIN dan COMMIT untuk T1, T3, dan T4 tanpa catatan perubahan. Ketiganya adalah SELECT di luar `BEGIN` yang dijalankan QP sebagai transaksi auto-commit. Jika asisten menanyakannya, jelaskan bahwa pembacaan tidak menulis catatan perubahan, tetapi siklus transaksinya tetap dicatat.

## Babak crash end-to-end

Babak ini adalah bukti terkuat. Babak ini memperlihatkan tiga transaksi dengan nasib berbeda, membuktikan steal dan no-force langsung pada berkas data, lalu memulihkan semuanya setelah proses server dibunuh.

### Langkah demonstrasi

1. Buka klien kedua di terminal B, lalu mulai transaksi yang tidak akan di-commit. Biarkan terminal B tetap terbuka, karena menutup klien juga membatalkan transaksi.

   ```sql
   BEGIN;
   UPDATE orders SET quantity = 444 WHERE order_id = 4;
   INSERT INTO orders VALUES (9002, 1, 1, 9, 90.0, 'GHOST');
   SELECT * FROM orders WHERE order_id = 4;
   ```

   Hasilnya `quantity = 444`, sehingga perubahan transaksi B (T5) sudah ada di buffer server.

2. Di terminal A, commit transaksi pada tabel lain, lalu baca dua tabel lain agar halaman lama terdorong keluar dari buffer. Tabel `categories` dipilih karena tidak dikunci transaksi B; CCM mengunci per tabel, dan INSERT B juga memegang shared lock pada `customers` serta `products`, yang tetap boleh dibaca.

   ```sql
   BEGIN;
   UPDATE categories SET name = 'Committed' WHERE category_id = 1;
   COMMIT;
   SELECT * FROM customers WHERE customer_id = 80;
   SELECT * FROM products WHERE product_id = 120;
   ```

   Hasil COMMIT adalah `COMMIT: COMMITTED`.

3. Di terminal L, periksa isi berkas data di disk. Opsi `-a` membuat `grep` membaca berkas biner sebagai teks.

   ```bash
   grep -c -a GHOST /tmp/sqlike-demo/data/tbl_orders.tbl
   ```

   ```bash
   grep -c -a Committed /tmp/sqlike-demo/data/tbl_categories.tbl
   ```

   Hasilnya `1` dan `0`. Jelaskan bahwa disk sudah memuat baris uncommitted milik T5 (steal), tetapi belum memuat nilai committed milik T6 (no-force). Inilah dua keadaan yang wajib ditangani FR-07.

4. Di terminal A, tunjukkan aturan CCM pada akses yang berkonflik. Perintah ini tertahan tanpa keluaran karena tabel `orders` dikunci T5, sehingga transaksi lain tidak dapat membaca atau menimpa perubahan yang belum commit. Transaksi auto-commit ini menjadi transaksi aktif ketiga saat crash.

   ```sql
   UPDATE orders SET quantity = 777 WHERE order_id = 1;
   ```

5. Di terminal L, bunuh proses server tanpa shutdown normal. Sinyal `SIGKILL` tidak dapat ditangkap, sehingga server tidak sempat menulis halaman buffer ke disk. Terminal A dan B akan menampilkan `Connection to server lost`.

   ```bash
   pkill -9 -f sqlike.qp.QpServerMain
   ```

6. Ulangi dua perintah `grep` pada langkah 3. Hasilnya tetap `1` dan `0`, sehingga terbukti tidak ada flush diam-diam saat proses mati.

7. Di terminal S, nyalakan server dengan folder data yang sama, lalu ulangi dua perintah `grep`. Hasilnya berbalik menjadi `0` dan `1`, karena recovery meng-undo T5 dan me-redo T6, lalu menulis hasilnya ke disk.

   ```bash
   bash run-server.sh --data /tmp/sqlike-demo --port 5544 --buffer-frames 4
   ```

8. Di terminal A, buka klien baru dan periksa data.

   ```sql
   SELECT * FROM categories WHERE category_id = 1;
   SELECT * FROM orders WHERE order_id = 4;
   SELECT * FROM orders WHERE order_id = 9002;
   SELECT * FROM orders WHERE order_id = 1;
   BEGIN;
   ABORT;
   ```

9. Tampilkan log transaksi B dan transaksi yang tertahan di terminal L. Gunakan txId yang tampil di terminal masing-masing, atau tampilkan bagian akhir log tanpa filter.

   ```bash
   java -cp failure-recovery/target/classes:shared/target/classes ~/WalDump.java /tmp/sqlike-demo/wal 5
   ```

10. Bunuh server sekali lagi tanpa transaksi baru, nyalakan kembali, lalu ulangi tiga SELECT pertama pada langkah 8. Data harus identik.

### Hasil yang diharapkan

| Pemeriksaan | Hasil | Arti |
| --- | --- | --- |
| Disk sebelum restart | `GHOST` ada, `Committed` tidak ada | Steal dan no-force benar-benar terjadi |
| Disk setelah restart | `GHOST` tidak ada, `Committed` ada | Undo dan redo ditulis ke disk melalui SM |
| Category 1 | `name = Committed` | Durability: perubahan committed bertahan |
| Order 4 | `quantity = 5`, nilai awal | Atomicity: perubahan transaksi aktif dibatalkan |
| Order 9002 | `0 row(s) returned` | Undo INSERT menghapus record |
| Order 1 | `quantity = 2` | Transaksi yang tertahan tidak pernah menulis |
| `BEGIN;` baru | txId lebih besar daripada semua txId sebelum crash | Penomoran berlanjut dari log |
| Restart kedua | Data identik, tanpa record ganda | Recovery idempoten |

Pada uji coba, log setelah restart pertama memuat urutan berikut. T5 adalah transaksi B, T6 transaksi A yang commit, dan T9 adalah UPDATE yang tertahan; nomor dapat bergeser bila jumlah SELECT berbeda.

```text
LSN=19 type=UPDATE <T5, orders[(0,3)], [4, 45, 29, 5, 391.25, "NEW"], [4, 45, 29, 444, 391.25, "NEW"]>
LSN=20 type=INSERT <T5, orders[(2,4)], <record absent>, [9002, 1, 1, 9, 90.0, "GHOST"]>
LSN=22 type=UPDATE <T6, categories[(0,0)], [1, "Category 1", "C001"], [1, "Committed", "C001"]>
LSN=23 type=COMMIT <T6 commit>
LSN=29 type=COMPENSATION <T5, orders[(2,4)], <record absent>>
LSN=30 type=COMPENSATION <T5, orders[(0,3)], [4, 45, 29, 5, 391.25, "NEW"]>
LSN=31 type=ABORT <T5 abort>
LSN=32 type=ABORT <T9 abort>
```

Tunjukkan tiga hal pada log itu. Pertama, COMPENSATION untuk INSERT (LSN 20) ditulis sebelum COMPENSATION untuk UPDATE (LSN 19), sehingga undo berjalan dari LSN terbesar. Kedua, T6 tidak mendapat catatan baru karena redo hanya menulis ulang data. Ketiga, T9 mendapat ABORT tanpa COMPENSATION karena belum pernah menulis apa pun.

> [!warning] Miskonsepsi umum
> Menghentikan server dengan Ctrl+C bukan simulasi crash, karena Ctrl+C menjalankan shutdown normal yang dapat menulis halaman ke disk. Simulasi crash harus memakai `kill -9`, sama seperti driver yang memakai `Process.destroyForcibly()`.

## Babak checkpoint dan ketahanan log

### Checkpoint berkala

Checkpoint berkala berjalan otomatis setiap 60 detik setelah startup, sehingga dapat dibuktikan pada server asli. Pastikan tidak ada transaksi yang dibiarkan aktif, tunggu lebih dari 60 detik, lalu tampilkan catatan CHECKPOINT di terminal L.

```bash
java -cp failure-recovery/target/classes:shared/target/classes ~/WalDump.java /tmp/sqlike-demo/wal | grep CHECKPOINT
```

Hasil yang diharapkan berisi checkpoint dasar pada LSN 1 dan setidaknya satu checkpoint baru. Pada uji coba, checkpoint baru muncul sebagai `checkpointLSN=45, flushedThroughLSN=44`, yaitu tepat satu LSN setelah catatan terakhir. Jelaskan bahwa crash berikutnya cukup memproses LSN 45 ke atas. Jika satu transaksi sengaja dibiarkan aktif, checkpoint tidak tercatat karena menunggu transaksi itu dan gagal setelah 30 detik; perilaku ini dibuktikan terkendali oleh skenario `checkpoint-timeout` pada driver.

### Log terpotong dan log rusak

Babak ini menguji acceptance criteria FR-07 tentang kerusakan log. Lakukan pada salinan data agar data demonstrasi tetap utuh, dan matikan server lebih dahulu.

```bash
pkill -9 -f sqlike.qp.QpServerMain
```

```bash
cp -r /tmp/sqlike-demo /tmp/sqlike-torn && cp -r /tmp/sqlike-demo /tmp/sqlike-corrupt
```

Untuk mensimulasikan entri terakhir yang terpotong, tambahkan tujuh byte di akhir log, lebih pendek daripada header frame 12 byte, lalu nyalakan server. Server tetap menyala karena frame yang tidak lengkap dibuang.

```bash
printf '\x00\x00\x01\x00\xAB\xCD\xEF' >> /tmp/sqlike-torn/wal/wal.log
```

```bash
bash run-server.sh --data /tmp/sqlike-torn --port 5545
```

Untuk mensimulasikan kerusakan di tengah log, balik satu byte pada posisi 2000, lalu nyalakan server. Server harus menolak menyala dengan pesan yang menyebut posisi frame yang rusak.

```bash
python3 -c "p='/tmp/sqlike-corrupt/wal/wal.log'; d=bytearray(open(p,'rb').read()); d[2000]^=0xFF; open(p,'wb').write(d)"
```

```bash
bash run-server.sh --data /tmp/sqlike-corrupt --port 5546
```

Pada uji coba, server pertama menampilkan `READY`, sedangkan server kedua berhenti dengan `SQLike server failed to start: Cannot open WAL: Checksum mismatch at 1882`. Angka offset adalah awal frame yang memuat byte 2000, sehingga dapat berbeda pada setiap log.

## Babak driver FRM

Driver adalah program pengujian mandiri FR-09. Driver memakai `MockStorageManager` berbasis berkas dan `MockCCM`, membuat ulang fixture yang sama setiap kali dijalankan, dan menjalankan skenario crash di JVM anak yang dibunuh dengan `Process.destroyForcibly()`. Babak ini wajib ditunjukkan untuk FR-05 dan checkpoint manual, karena keduanya tidak memiliki perintah CLI.

```bash
bash failure-recovery/run-driver.sh --list
```

```bash
bash failure-recovery/run-driver.sh
```

Keluaran yang diharapkan diakhiri dengan `10/10 scenarios passed`, dan setiap skenario menampilkan `expected`, `actual`, serta status `PASS`. Untuk skenario crash, driver juga mencetak titik crash dan hasil recovery.

```text
== point-in-time-recovery: T2 writes before T1's COMMIT but commits after; recoverTo(T1); crash -> only T1 kept
   killed child at AFTER_POINT_IN_TIME_RECOVERY
   recovered: lastTxId=3 lastTimestamp=3 lastRecoveredLSN=12 checkpointLSN=12
```

| Skenario | Yang ditunjukkan kepada asisten |
| --- | --- |
| `startup-gate` | Log ditolak sebelum `recover()`, `ensureDurable` tetap boleh |
| `log-view` | LSN unik dan naik, isi before dan after serta RID, filter txId, pembacaan tidak mengubah log |
| `schema-change-log` | DROP TABLE dan UPDATE dibatalkan dengan COMPENSATION dari yang terbaru |
| `rollback` | Undo terbalik pada RID yang sama, rollback ulang tidak mengubah data, transaksi committed dan ID tak dikenal ditolak |
| `checkpoint-timeout` | Checkpoint gagal saat ada transaksi aktif, gerbang CCM dibuka lagi, lalu berhasil |
| `committed-not-flushed` | Redo tiga transaksi committed yang halamannya belum ditulis |
| `uncommitted-flushed` | Undo transaksi aktif yang halamannya sudah ditulis |
| `aborted-and-committed` | Committed, aborted, dan aktif bersamaan; ABORT persisten tetapi hasil undo belum ditulis |
| `checkpoint-recovery` | Recovery mulai dari checkpoint selesai |
| `point-in-time-recovery` | Pemulihan ke T1 di antara dua commit, hasil bertahan setelah restart |

Setelah itu, tampilkan log persisten salah satu skenario untuk FR-03. Log dibaca setelah proses penulisnya mati, sehingga sekaligus membuktikan bahwa log dapat dibaca kembali setelah restart.

```bash
bash failure-recovery/run-driver.sh --show-log point-in-time-recovery
```

```bash
bash failure-recovery/run-driver.sh --show-log uncommitted-flushed 1
```

Simulator Recovery FRM SQLike di Laboratorium memakai empat preset yang sama dengan skenario crash driver. Simulator itu dapat dipakai sebelum sesi untuk berlatih membaca urutan COMPENSATION, ABORT, undo, dan redo.

## Menghadapi skenario uji dari asisten

Asisten dapat memberi skenario SQL sendiri. Skenario apa pun dapat dijelaskan dengan empat pertanyaan yang sama, sehingga tidak perlu menghafal hasil setiap skenario.

1. Transaksi mana yang memiliki COMMIT persisten? Hanya perubahan transaksi itu yang bertahan setelah crash.
2. Transaksi mana yang belum selesai atau di-ABORT? Semua perubahannya di-undo dari LSN terbesar, dan transaksi belum selesai mendapat COMPENSATION baru serta ABORT.
3. Tabel mana yang dikunci? Transaksi lain yang menyentuh tabel itu akan tertahan sampai transaksi pemegang lock selesai, termasuk tabel induk pada pemeriksaan foreign key.
4. Apa isi log yang diharapkan? Tunjukkan dengan `WalDump`, lalu cocokkan dengan tiga jawaban sebelumnya.

| Situasi yang mungkin muncul | Penjelasan |
| --- | --- |
| Perintah tertahan tanpa keluaran | Lock tingkat tabel dipegang transaksi lain; ini bukti isolasi, bukan hang |
| Error constraint di tengah transaksi | QP membatalkan seluruh transaksi, sehingga log memuat COMPENSATION dan ABORT |
| Klien ditutup saat transaksi aktif | Sesi ditutup memicu abort, sehingga perubahan dibatalkan sebelum crash |
| Deadlock pada protokol lock-based | CCM memilih korban dan membatalkannya melalui alur rollback yang sama |
| Server menolak start setelah log diubah | Kerusakan di tengah log terdeteksi oleh CRC32 dan sistem fail-stop |
| `DROP TABLE` di dalam `BEGIN` | Ditolak QP; DDL hanya berjalan sebagai transaksi auto-commit |

## Bukti pengujian tambahan

Jika asisten meminta bukti di luar demonstrasi, jalankan pengujian berikut. Daftar lengkap kasus beserta fokusnya ada pada materi Peta Kode dan Pengujian.

```bash
bash failure-recovery/run-log-tests.sh
```

```bash
bash failure-recovery/run-maintenance-tests.sh
```

```bash
bash failure-recovery/run-ddl-recovery-tests.sh
```

```bash
bash failure-recovery/run-ccm-integration.sh
```

`RollbackTests` dan `RecoveryTest` tidak memiliki skrip sendiri. Keduanya dijalankan setelah `run-maintenance-tests.sh`, karena skrip itu mengompilasi kode utama dan kode uji ke `failure-recovery/out`.

```bash
java -cp failure-recovery/out sqlike.frm.RollbackTests
```

```bash
java -cp failure-recovery/out sqlike.frm.RecoveryTest
```

| Pengujian | Hasil pada 4 Desember 2026 |
| --- | --- |
| `FRMDriver` | 10/10 PASS |
| `WalTests` (FR2) | 13/13 PASS |
| `RollbackTests` (FR3) | 12/12 PASS |
| `MaintenanceTests` (FR4) | 18/18 PASS |
| `RecoveryTest` (FR5) | 50/50 PASS |
| `DdlRecoveryTests` | 11/11 PASS |
| `CcmIntegrationTests` (FRM dengan CCM asli, kedua protokol) | 11/11 PASS |

## Pemetaan acceptance criteria

Tabel berikut menghubungkan setiap kebutuhan dengan bukti yang dapat ditunjukkan. Kolom batasan perlu dibaca sebelum demonstrasi agar klaim tidak melebihi bukti.

| Kebutuhan | Bukti utama | Batasan yang perlu diketahui |
| --- | --- | --- |
| FR-01 WAL | Log rollback dan crash pada server; `force` pada setiap append; disk sebelum restart | Kegagalan disk dibuktikan `WalTests` dan `CcmIntegrationTests` |
| FR-02 BEGIN, COMMIT, ABORT | Urutan catatan pada log server; ABORT setelah COMPENSATION | Kegagalan COMMIT dibuktikan `CcmIntegrationTests` |
| FR-03 Menampilkan log | `WalDump` dengan filter txId; `--show-log` pada driver | CLI tidak memiliki perintah log |
| FR-04 Rollback | `ABORT;` end-to-end; skenario `rollback` | Undo DROP TABLE mengembalikan isi tabel hanya bila snapshot DROP tersedia |
| FR-05 Pemulihan historis | Skenario `point-in-time-recovery`; `MaintenanceTests`; `DdlRecoveryTests` | Hanya melalui driver dan pengujian; snapshot server tidak menyalin berkas |
| FR-06 Checkpoint | Checkpoint berkala pada server; `checkpoint-timeout`; `checkpoint-recovery` | Checkpoint manual hanya melalui driver |
| FR-07 Crash recovery | `kill -9` end-to-end dengan bukti disk; empat skenario crash driver; log terpotong dan rusak | Driver memakai mock SM; SM asli diuji melalui server |
| FR-08 Beberapa transaksi | Tiga transaksi saat crash (committed, aktif, tertahan) ditambah satu transaksi aborted sebelumnya; skenario driver | Konflik akses mengikuti locking tingkat tabel |
| FR-09 Driver | `run-driver.sh`, `--list`, `--show-log`, README FRM | Fixture dibuat ulang setiap kali dijalankan |

Soal terkait: Latihan Skenario Demonstrasi pada Peta Soal.
