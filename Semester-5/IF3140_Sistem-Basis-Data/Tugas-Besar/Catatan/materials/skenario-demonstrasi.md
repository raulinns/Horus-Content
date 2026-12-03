---
title: Skenario Demonstrasi
---

## Rencana demonstrasi

Demonstrasi dibagi menjadi lima babak yang bergerak dari bukti terisolasi ke bukti sistem utuh. Urutan ini dipilih karena driver FRM membuktikan setiap acceptance criteria secara terkendali, sedangkan demonstrasi melalui CLI Query Processor membuktikan bahwa FRM benar-benar bekerja bersama QP, CCM, dan SM asli.

| Babak | Isi | Kebutuhan yang dibuktikan | Perkiraan waktu |
| --- | --- | --- | --- |
| Persiapan | Build bersih dan membuka terminal | Prasyarat | Sebelum asisten datang |
| Driver FRM | Sepuluh skenario dan tampilan log | FR-01 sampai FR-09 | 4 menit |
| Rollback end-to-end | `ABORT;` melalui CLI dan log server | FR-01, FR-02, FR-03, FR-04 | 3 menit |
| Crash end-to-end | Dua klien, `kill -9`, restart dua kali | FR-07, FR-08 | 5 menit |
| Checkpoint dan ketahanan log | Checkpoint berkala, log terpotong, log rusak | FR-06, FR-07 | 3 menit |

Seluruh perintah dan keluaran pada halaman ini sudah dijalankan pada 3 Desember 2026 di Linux dengan JDK 21 dan Maven 3.10, dari commit `e9eb273` branch `main`. Semua perintah dijalankan dari folder root repositori `Tubes`.

## Persiapan

### Build bersih

Jalankan build bersih, bukan build inkremental. Build inkremental pernah gagal dengan error `method does not override or implement a method from a supertype` pada `StorageManager.java` karena kelas lama tertinggal di folder `target/`. Build bersih menghapus kelas lama itu. Build pertama membutuhkan internet untuk mengunduh plugin `clean` milik Maven; setelah itu opsi `-o` dapat dipakai.

```bash
mvn -q clean compile
```

Skrip `run-server.sh` dan `run-client.sh` tidak memiliki izin eksekusi, sehingga selalu panggil keduanya dengan `bash`. Gunakan port selain 5432 jika PostgreSQL sedang berjalan.

### Program pembaca log server

CLI tidak memiliki perintah untuk menampilkan log, sedangkan driver hanya membaca folder skenario miliknya. Untuk membaca log server asli tanpa mengubahnya, simpan program berikut sebagai `/tmp/WalDump.java`. Program ini menyalin folder `wal/` ke folder sementara, membaca salinan itu melalui `LogManager.showLogs`, lalu menghapus salinan, sehingga log server dan kunci berkasnya tidak tersentuh.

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

Program dijalankan langsung dari berkas sumber dengan perintah berikut. Argumen kedua bersifat opsional dan menyaring catatan berdasarkan txId.

```bash
java -cp failure-recovery/target/classes:shared/target/classes /tmp/WalDump.java /tmp/sqlike-demo/wal
```

### Tata letak terminal

Siapkan empat terminal di folder `Tubes`: terminal S untuk server, terminal A dan B untuk dua klien, dan terminal L untuk driver, pembaca log, serta `kill`. Hapus data demonstrasi lama agar server mulai dari keadaan awal yang diketahui.

```bash
rm -rf /tmp/sqlike-demo
```

## Babak driver FRM

Driver adalah program pengujian mandiri FR-09. Driver memakai `MockStorageManager` berbasis berkas dan `MockCCM`, membuat ulang fixture yang sama setiap kali dijalankan, dan menjalankan skenario crash di JVM anak yang dibunuh dengan `Process.destroyForcibly()`. Mulailah dengan menampilkan daftar skenario di terminal L.

```bash
bash failure-recovery/run-driver.sh --list
```

Jelaskan bahwa setiap skenario memetakan satu kelompok acceptance criteria, lalu jalankan seluruhnya.

```bash
bash failure-recovery/run-driver.sh
```

Keluaran yang diharapkan diakhiri dengan `10/10 scenarios passed`, dan setiap skenario menampilkan `expected`, `actual`, serta status `PASS`. Untuk skenario crash, driver juga mencetak titik crash dan hasil recovery.

```text
== uncommitted-flushed: T1 active (A1 updated twice, INSERT A5, DELETE A3) and T3 active are flushed, T2 commits -> only T2 kept
   killed child at AFTER_FLUSH_BEFORE_COMMIT
   recovered: lastTxId=3 lastTimestamp=3 lastRecoveredLSN=11 checkpointLSN=1
```

| Skenario | Yang ditunjukkan kepada asisten |
| --- | --- |
| `startup-gate` | Log ditolak sebelum `recover()`, `ensureDurable` tetap boleh |
| `log-view` | LSN unik dan naik, isi before/after dan RID, filter txId, pembacaan tidak mengubah log |
| `schema-change-log` | DROP TABLE dan UPDATE dibatalkan dengan COMPENSATION dari yang terbaru |
| `rollback` | Undo terbalik pada RID yang sama, rollback ulang tidak mengubah data, transaksi committed dan ID tak dikenal ditolak |
| `checkpoint-timeout` | Checkpoint gagal saat ada transaksi aktif, gerbang CCM dibuka lagi, lalu berhasil |
| `committed-not-flushed` | Redo tiga transaksi committed yang halamannya belum ditulis |
| `uncommitted-flushed` | Undo transaksi aktif yang halamannya sudah ditulis |
| `aborted-and-committed` | Committed, aborted, dan aktif bersamaan; ABORT persisten tetapi hasil undo belum ditulis |
| `checkpoint-recovery` | Recovery mulai dari checkpoint selesai |
| `point-in-time-recovery` | Pemulihan ke T1 di antara dua commit, hasil bertahan setelah restart |

Setelah itu, tampilkan log persisten salah satu skenario crash untuk FR-03. Log ini dibaca setelah proses penulisnya mati, sehingga sekaligus membuktikan bahwa log dapat dibaca kembali setelah restart.

```bash
bash failure-recovery/run-driver.sh --show-log uncommitted-flushed
```

Tunjukkan baris `INSERT ... before=absent`, baris `DELETE ... after=absent`, dua UPDATE pada `account(0,0)`, lalu deretan COMPENSATION dengan LSN asli yang menurun dan dua ABORT di akhir. Tunjukkan juga filter txId.

```bash
bash failure-recovery/run-driver.sh --show-log uncommitted-flushed 2
```

> [!warning] Miskonsepsi umum
> Crash pada driver bukan pengecualian yang ditangkap di proses yang sama. JVM anak dibunuh paksa tanpa shutdown normal, sehingga isi buffer `MockStorageManager` yang belum ditulis benar-benar hilang, lalu recovery berjalan di JVM baru.

## Babak rollback end-to-end

Babak ini membuktikan bahwa `ABORT;` dari pengguna mengalir dari QP ke CCM, lalu ke FRM, dan berakhir di SM asli. Nyalakan server di terminal S.

```bash
bash run-server.sh --data /tmp/sqlike-demo --port 5544
```

Tunggu sampai muncul `SQLike mDBMS Server READY on port 5544`. Jelaskan bahwa baris itu baru tampil setelah `recover()` selesai. Kemudian buka klien di terminal A.

```bash
bash run-client.sh --port 5544
```

Ketik perintah berikut satu per satu. Tabel `orders` dipilih karena tidak dirujuk oleh foreign key tabel lain, sehingga DELETE tidak ditolak.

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
| Sebelum `ABORT;` | Order 1 `quantity = 200`, order 2 hilang |
| `ABORT;` | `ABORT: ABORTED` |
| Setelah `ABORT;` | Order 1 kembali `quantity = 2`, order 2 kembali, order 9001 `0 row(s) returned` |

Lanjutkan dengan menampilkan log transaksi itu di terminal L. Ganti angka 7 dengan txId yang tampil pada baris `BEGIN: ACTIVE txId=...` di terminal A.

```bash
java -cp failure-recovery/target/classes:shared/target/classes /tmp/WalDump.java /tmp/sqlike-demo/wal 7
```

Log yang diharapkan berbentuk BEGIN, dua UPDATE pada RID yang sama, INSERT dengan before-image `<record absent>`, DELETE dengan after-image `<record absent>`, empat COMPENSATION dalam urutan terbalik, lalu ABORT. Bentuk ini membuktikan FR-01, FR-02, dan FR-04 sekaligus: catatan dibuat sebelum perubahan, ABORT dicatat setelah undo selesai, dan undo berjalan dari perubahan terbaru.

> [!example] Contoh
> Pada uji coba, perintah `DELETE FROM customers WHERE customer_id = 2` ditolak karena masih dirujuk tabel `orders`. QP lalu membatalkan seluruh transaksi, dan log memuat COMPENSATION untuk perubahan sebelumnya. Jika error ini muncul saat demonstrasi, jelaskan sebagai bukti atomicity, bukan sebagai kegagalan.

## Babak crash end-to-end

Babak ini adalah bukti terkuat, karena memperlihatkan transaksi committed dan transaksi aktif yang dipulihkan oleh komponen asli setelah proses server dibunuh. Pastikan server dari babak sebelumnya masih menyala dan buka klien kedua di terminal B.

### Langkah demonstrasi

1. Di terminal B, mulai transaksi yang tidak akan di-commit. Biarkan terminal B tetap terbuka, karena menutup klien juga membatalkan transaksi.

   ```sql
   BEGIN;
   UPDATE orders SET quantity = 444 WHERE order_id = 4;
   INSERT INTO orders VALUES (9002, 1, 1, 9, 90.0, 'GHOST');
   SELECT * FROM orders WHERE order_id = 4;
   ```

   Hasilnya `quantity = 444`, sehingga perubahan itu sudah ada di buffer server.

2. Di terminal A, commit transaksi pada tabel lain. Tabel `categories` dipilih karena tidak terkunci oleh transaksi B: CCM mengunci per tabel, dan INSERT B juga mengunci `customers` serta `products` selama pemeriksaan foreign key.

   ```sql
   BEGIN;
   UPDATE categories SET name = 'Committed' WHERE category_id = 1;
   COMMIT;
   ```

   Hasilnya `COMMIT: COMMITTED`.

3. Secara opsional, tunjukkan aturan CCM pada akses yang berkonflik. Di terminal A, jalankan `UPDATE orders SET quantity = 777 WHERE order_id = 1;`. Perintah ini tertahan karena tabel `orders` dikunci transaksi B, sehingga transaksi lain tidak dapat menimpa perubahan yang belum commit.

4. Di terminal L, bunuh proses server tanpa shutdown normal.

   ```bash
   pkill -9 -f sqlike.qp.QpServerMain
   ```

   Jelaskan bahwa sinyal `SIGKILL` tidak dapat ditangkap, sehingga server tidak sempat menulis halaman buffer ke disk. Terminal A dan B akan kehilangan koneksi.

5. Di terminal S, nyalakan server dengan folder data yang sama.

   ```bash
   bash run-server.sh --data /tmp/sqlike-demo --port 5544
   ```

6. Di terminal A, buka klien baru dan periksa data.

   ```sql
   SELECT * FROM categories WHERE category_id = 1;
   SELECT * FROM orders WHERE order_id = 4;
   SELECT * FROM orders WHERE order_id = 9002;
   ```

7. Tampilkan bagian akhir log di terminal L.

   ```bash
   java -cp failure-recovery/target/classes:shared/target/classes /tmp/WalDump.java /tmp/sqlike-demo/wal | tail -12
   ```

8. Ulangi langkah 4 sampai 6 sekali lagi tanpa transaksi baru untuk membuktikan bahwa restart kedua menghasilkan data yang sama.

### Hasil yang diharapkan

| Pemeriksaan | Hasil | Arti |
| --- | --- | --- |
| Category 1 | `name = Committed` | Durability: perubahan committed bertahan |
| Order 4 | `quantity = 5`, nilai awal | Atomicity: perubahan transaksi aktif dibatalkan |
| Order 9002 | `0 row(s) returned` | Undo INSERT menghapus record |
| Log | COMPENSATION untuk INSERT lalu UPDATE milik transaksi B, kemudian ABORT | Recovery menutup transaksi yang belum selesai |
| txId transaksi baru | Lebih besar daripada txId transaksi B | Penomoran berlanjut dari riwayat log |
| Restart kedua | Data identik, tanpa record ganda | Recovery idempoten |

Pada uji coba, log setelah restart memuat urutan berikut. Transaksi B adalah T33, sedangkan T36 adalah transaksi milik terminal A.

```text
LSN=106 type=COMMIT <T36 commit>
LSN=107 type=COMPENSATION <T33, orders[... pageNumber=2], slotId=4]], <record absent>>
LSN=108 type=COMPENSATION <T33, orders[... pageNumber=0], slotId=3]], [4, 45, 29, 5, 391.25, "NEW"]>
LSN=109 type=ABORT <T33 abort>
```

> [!warning] Miskonsepsi umum
> Menghentikan server dengan Ctrl+C bukan simulasi crash, karena Ctrl+C menjalankan shutdown normal yang dapat menulis halaman ke disk. Simulasi crash harus memakai `kill -9`.

## Babak checkpoint dan ketahanan log

### Checkpoint berkala

Checkpoint berkala dapat dibuktikan pada server asli karena berjalan otomatis setiap 60 detik setelah startup. Biarkan server menyala tanpa transaksi aktif selama lebih dari 60 detik, lalu tampilkan catatan CHECKPOINT di terminal L.

```bash
java -cp failure-recovery/target/classes:shared/target/classes /tmp/WalDump.java /tmp/sqlike-demo/wal | grep CHECKPOINT
```

Hasil yang diharapkan berisi checkpoint dasar pada LSN 1 dan setidaknya satu checkpoint baru. Pada uji coba, checkpoint baru muncul sebagai `checkpointLSN=116, flushedThroughLSN=115`, yaitu tepat satu LSN setelah catatan terakhir. Jika transaksi di terminal B sengaja dibiarkan aktif, checkpoint tidak tercatat karena checkpoint menunggu transaksi aktif selesai dan gagal setelah 30 detik. Perilaku ini dibuktikan terkendali oleh skenario `checkpoint-timeout` pada driver. Checkpoint manual dan pemulihan historis tidak memiliki perintah CLI, sehingga keduanya dibuktikan melalui driver pada babak pertama.

### Log terpotong dan log rusak

Babak ini bersifat opsional dan menguji acceptance criteria FR-07 tentang kerusakan log. Lakukan pada salinan data agar data demonstrasi tidak rusak, dan matikan server lebih dahulu.

```bash
pkill -9 -f sqlike.qp.QpServerMain
```

```bash
cp -r /tmp/sqlike-demo /tmp/sqlike-torn && cp -r /tmp/sqlike-demo /tmp/sqlike-corrupt
```

Untuk mensimulasikan entri terakhir yang terpotong, tambahkan beberapa byte sampah di akhir log, lalu nyalakan server. Server tetap menyala karena frame yang tidak lengkap dibuang.

```bash
printf '\x00\x00\x01\x00\xAB\xCD\xEF' >> /tmp/sqlike-torn/wal/wal.log
```

```bash
bash run-server.sh --data /tmp/sqlike-torn --port 5545
```

Untuk mensimulasikan kerusakan di tengah log, balik satu byte di tengah berkas, lalu nyalakan server. Server harus menolak menyala dengan pesan yang menyebut posisi kerusakan.

```bash
python3 - <<'EOF'
path = "/tmp/sqlike-corrupt/wal/wal.log"
with open(path, "rb") as source:
    data = bytearray(source.read())
data[2000] = data[2000] ^ 0xFF
with open(path, "wb") as target:
    target.write(data)
EOF
```

```bash
bash run-server.sh --data /tmp/sqlike-corrupt --port 5546
```

Pada uji coba, server pertama menampilkan `READY`, sedangkan server kedua berhenti dengan `SQLike server failed to start: Cannot open WAL: Checksum mismatch at 1986`.

## Bukti pengujian tambahan

Jika asisten meminta bukti di luar demonstrasi, jalankan pengujian unit dan integrasi berikut. Seluruhnya bukan JUnit, sehingga dijalankan langsung dengan `java` atau skrip.

```bash
bash failure-recovery/run-ccm-integration.sh
```

```bash
bash failure-recovery/run-ddl-recovery-tests.sh
```

| Pengujian | Hasil pada uji coba |
| --- | --- |
| `FRMDriver` | 10/10 PASS |
| `RollbackTests` (FR3) | 12/12 PASS |
| `MaintenanceTests` (FR4) | 18/18 PASS |
| `DdlRecoveryTests` | 11/11 PASS |
| `RecoveryTest` (FR5) | 50/50 PASS |
| `WalTests` (FR2) | 13/13 PASS |
| `CcmIntegrationTests` (FRM dengan CCM asli, kedua protokol) | 11/11 PASS |

## Pemetaan acceptance criteria

Tabel berikut menghubungkan setiap kebutuhan dengan bukti yang dapat ditunjukkan. Kolom batasan perlu dibaca sebelum demonstrasi agar klaim tidak melebihi bukti.

| Kebutuhan | Bukti utama | Batasan yang perlu diketahui |
| --- | --- | --- |
| FR-01 WAL | Log rollback dan crash pada server; `log-view`; `force` pada setiap append | Kegagalan disk dibuktikan pengujian integrasi CCM, bukan demonstrasi langsung |
| FR-02 BEGIN, COMMIT, ABORT | Urutan catatan pada log server; COMMIT dilaporkan setelah persisten | Kegagalan COMMIT dibuktikan `CcmIntegrationTests` |
| FR-03 Menampilkan log | `--show-log` dan filter txId; `WalDump` untuk server | CLI tidak memiliki perintah log |
| FR-04 Rollback | `ABORT;` end-to-end; skenario `rollback` | Undo DROP TABLE mengembalikan isi tabel hanya bila snapshot DROP tersedia |
| FR-05 Pemulihan historis | Skenario `point-in-time-recovery`; `MaintenanceTests` | Hanya melalui driver dan pengujian; target waktu di masa depan diperlakukan sebagai pemulihan ke catatan terakhir |
| FR-06 Checkpoint | Checkpoint berkala pada server; `checkpoint-timeout`; `checkpoint-recovery` | Checkpoint manual hanya melalui driver |
| FR-07 Crash recovery | `kill -9` end-to-end; empat skenario crash driver; log terpotong dan rusak | Driver memakai mock SM; uji SM asli dilakukan melalui server |
| FR-08 Beberapa transaksi | Skenario driver dengan tiga sampai empat transaksi; crash end-to-end dengan dua klien | Konflik akses mengikuti locking tingkat tabel |
| FR-09 Driver | `run-driver.sh`, `--list`, `--show-log`, README FRM | Fixture dibuat ulang setiap kali dijalankan |

Soal terkait: Latihan Skenario Demonstrasi pada Peta Soal.
