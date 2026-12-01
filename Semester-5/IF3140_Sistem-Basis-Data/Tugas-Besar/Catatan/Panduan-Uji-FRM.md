# Panduan Menjalankan dan Menguji FRM

Semua perintah dijalankan dari root repositori `Tugas-Besar/`. Kebutuhan: JDK 21 (`java -version`) dan Maven 3.9+ untuk sistem penuh.

## 1. Siapkan branch

Test penerimaan baru dan perbaikan PITR ada di branch lokal `test/frm/acceptance-unit-tests` (dibuat dari `develop/frm`, belum di-commit dan belum di-push).

```bash
git switch test/frm/acceptance-unit-tests
git status
```

## 2. Unit test FRM (otomatis)

```bash
bash failure-recovery/run-unit-tests.sh
```

Hasil yang diharapkan pada akhir keluaran:

```
FrmAcceptanceTests: 94 passed, 0 failed
FR2: 13 passed, 0 failed
12 passed, 0 failed                       (RollbackTests)
18 passed, 0 failed                       (MaintenanceTests)
=== HASIL AKHIR: 50 PASSED, 0 FAILED ===  (RecoveryTest)
11 passed, 0 failed                       (DdlRecoveryTests)
All 6 suites passed.
```

Satu suite saja: `bash failure-recovery/run-unit-tests.sh FrmAcceptanceTests`.
`FrmAcceptanceTests` disusun per Acceptance Criteria (FR-01 sampai FR-07), sehingga setiap baris `[PASS]`/`[FAIL]` dapat dicocokkan langsung dengan spesifikasi.

## 3. Driver FRM (FR-08, FR-09)

```bash
bash failure-recovery/run-driver.sh --list                 # daftar skenario
bash failure-recovery/run-driver.sh                        # semua skenario, harus 10/10 PASS
bash failure-recovery/run-driver.sh point-in-time-recovery # satu skenario
bash failure-recovery/run-driver.sh --show-log committed-not-flushed      # isi WAL (FR-03)
bash failure-recovery/run-driver.sh --show-log committed-not-flushed 2    # filter txId 2
```

Skenario crash menjalankan transaksi di JVM anak, lalu membunuhnya dengan `destroyForcibly()` (tanpa shutdown normal) dan menjalankan recovery di JVM baru. Data dan WAL tiap skenario tertinggal di `failure-recovery/frm-data/<skenario>/` untuk diperiksa.

## 4. Integrasi dengan CCM asli

```bash
bash failure-recovery/run-ccm-integration.sh               # harus 11 passed, 0 failed
```

## 5. Uji manual pada sistem penuh (crash recovery end-to-end)

Langkah ini memakai server QP dengan SM, CCM, dan FRM asli (branch `main`).

1. Build sekali: `mvn -q compile`
2. Terminal 1, jalankan server dengan folder data baru:
   ```bash
   ./run-server.sh --data /tmp/sqlike-uji --port 5544
   ```
3. Terminal 2, transaksi yang di-commit:
   ```sql
   UPDATE customers SET city = 'Committed' WHERE customer_id = 1;
   ```
4. Terminal 3, transaksi yang belum di-commit (jangan ketik COMMIT):
   ```sql
   BEGIN;
   UPDATE customers SET city = 'Uncommitted' WHERE customer_id = 2;
   ```
5. Matikan server secara paksa (simulasi crash), bukan dengan Ctrl+C:
   ```bash
   kill -9 $(pgrep -f QpServerMain)
   ```
6. Jalankan lagi server dengan folder data yang sama (langkah 2), lalu dari client:
   ```sql
   SELECT customer_id, city FROM customers WHERE customer_id = 1;   -- Committed (redo)
   SELECT customer_id, city FROM customers WHERE customer_id = 2;   -- Surabaya, nilai awal (undo)
   ```

Hasil ini sudah saya jalankan pada `origin/main` dan sesuai harapan.

## 6. Cara memeriksa bahwa test benar-benar menguji (bukan selalu lulus)

Ubah sementara satu baris kode, jalankan test, lalu kembalikan dengan `git checkout -- <file>`.

| Ubah sementara | Test yang harus gagal |
|---|---|
| `RollbackManager` baris 76: `readLogsBackward(txId)` diganti `readLogs(txId)` | `FR-04a`, `FR-04b` |
| `HistoricalRecoveryPlanner` baris 56: hapus `&& record.lsn() <= targetLSN` | `FR-05a` |
| `LogManager` baris 125: hapus `throw invalidState("Rollback belum selesai ...")` | `FR-02b` |
| `CheckpointManager` baris 52: hapus `concurrencyControl.pauseNewTransactions();` | `FR-06a` |

Keempat mutasi di atas sudah saya jalankan dan masing-masing membuat test yang disebut gagal. Kedua cacat PITR pada bagian 7 juga terdeteksi oleh `FR-05c` sebelum diperbaiki.

## 7. Temuan dari test baru

| Temuan | Dampak | Status |
|---|---|---|
| Target TIME sebelum snapshot awal (misalnya tahun 2000) tetap dipulihkan ke snapshot itu, dan seluruh riwayat setelahnya ditandai *abandoned* | Data committed hilang; melanggar FR-05 "target di luar rentang riwayat ditolak sebelum basis data diubah" | Diperbaiki: `SnapshotCatalog.latestUsableFor(lsn, time)` dan `HistoricalRecoveryPlanner` hanya memilih snapshot yang dibuat paling lambat pada waktu target |
| Target PITR yang ditolak (txId aborted atau tidak dikenal) membuat FRM berstatus `FAILED` sampai restart | Seluruh DBMS berhenti menerima transaksi karena kesalahan input | Diperbaiki di `FailureRecoveryManager.recoverTo`: tanpa marker PITR berarti data belum disentuh, sehingga FRM tetap `READY` dan galat `INVALID_STATE` |
| `logCommit` untuk txId yang tidak aktif juga memicu fail-stop | Hanya terjadi jika CCM salah memanggil; kasus normal aman | Belum diubah (catatan) |
| Nilai atribut NULL tidak dapat di-encode WAL; ditolak dengan kode `WAL_FAILURE`, bukan `INVALID_VALUE` | Sistem memang belum mendukung NULL (SM dan README `main`) | Belum diubah (catatan) |

## 8. Draf tabel Eksperimen FRM untuk laporan

### Rollback transaksi dengan beberapa perubahan pada record yang sama

| | |
|---|---|
| Description | Menguji `rollback(txId)` pada facade FRM untuk transaksi yang mengubah satu record dua kali. |
| Goal | Memastikan undo berjalan dalam urutan terbalik, setiap undo dicatat sebagai COMPENSATION, dan nilai kembali ke keadaan sebelum transaksi. |
| Method | Menjalankan `FrmAcceptanceTests` kasus FR-04a dengan WAL asli dan Storage Manager berbasis berkas. T1 mengubah saldo record (0,0) dari 100 menjadi 120, lalu 150, kemudian `rollback(1)` dan `logAbort(1)` dipanggil. |
| Success Criterion | Semua pemeriksaan lulus. |
| Input | account(0,0) = [1, 'Ani', 100.0, 'BDG']; UPDATE saldo 120; UPDATE saldo 150; rollback(1). |
| Expected Output | Saldo 150 sebelum rollback dan 100 sesudahnya. Dua record COMPENSATION: yang pertama merujuk LSN UPDATE 150, yang kedua merujuk LSN UPDATE 120. Satu record ABORT. |
| Results | SUCCESS |

### Pemulihan historis ke batas di antara dua commit

| | |
|---|---|
| Description | Menguji `recoverTo(target)` dengan target transaksi committed. |
| Goal | Memastikan hasil hanya memuat transaksi yang commit sampai LSN COMMIT target, tanpa transaksi aborted atau yang commit setelah target, dan hasil bertahan setelah restart. |
| Method | Menjalankan `FrmAcceptanceTests` kasus FR-05a. T3 menulis lebih dulu, lalu T1 commit, T2 commit, T3 commit, dan T4 di-abort. Kemudian `recoverTo(TRANSACTION 1)`, lalu sistem di-restart tanpa flush tambahan. |
| Success Criterion | Semua pemeriksaan lulus. |
| Input | T3: saldo Citra 333 (ditulis sebelum COMMIT T1, commit setelah T2); T1: saldo Ani 110; T2: saldo Budi 220; T4: saldo Dewi 4 (abort). Target: TRANSACTION 1. |
| Expected Output | Saldo Ani 110; Budi 250.5 dan Citra 75.25 (nilai awal); FRM kembali READY; CCM menerima txId awal ≥ 4; data sama setelah restart. |
| Results | SUCCESS |
