# Persiapan Demo: SQL Injection dan Alurnya dari `main` sampai Worker

Fokus dokumen ini adalah lane **13524044**: database, queue/worker, integrator, dan observability. Pertanyaan yang diperkirakan muncul: *"Jelaskan SQL injection, lalu jelaskan bagaimana aplikasi ini menanganinya, dari `main` sampai worker dan modul-modulnya."*

Path `src/internal/…` ditulis relatif terhadap `src/internal/`. Path lain ditulis dari root repository. Nomor baris merujuk commit `d770f70`.

## 1. Jawaban 60 detik

SQL injection terjadi ketika **data dari pengguna diperlakukan sebagai bagian dari perintah SQL**. Contohnya input `' OR '1'='1` yang mengubah makna kueri login. Penyebab tunggalnya adalah menyambung teks pengguna ke string SQL. Pertahanan utamanya adalah memisahkan perintah dari data: nilai dikirim sebagai **parameter** (`$1`, `$2`), dan nama objek (tabel, kolom) dicocokkan dengan katalog lalu di-*quote*.

Aplikasi ini memiliki satu kekhususan: **fitur utamanya justru menjalankan SQL buatan pengguna** (migration). Karena itu pertahanannya berlapis:

1. **Parameter** untuk semua nilai, sehingga login, filter, dan paginasi tidak dapat disisipi.
2. **Identifier** hanya diterima bila cocok dengan katalog database dan selalu di-quote, sehingga nama tabel atau kolom berbahaya ditolak.
3. **Validator AST** (parser PostgreSQL asli) menolak SQL migration yang tidak diizinkan, pada tiga titik: saat dibuat, saat diajukan, dan sekali lagi di worker setelah lock.
4. **Hak minimum dan batasan runtime**: worker memakai role non-superuser pada database target, dengan timeout dan transaksi. Bila validator bocor pun, dampaknya terbatas.

## 2. Konsep SQL injection

| Hal | Isi |
|---|---|
| Akar masalah | Teks pengguna disambung ke string SQL, sehingga sebagian teks itu dibaca sebagai sintaks |
| Contoh | `SELECT … WHERE username = '` + input + `'` dengan input `x' OR '1'='1` |
| Dampak | Melewati login, membaca atau mengubah data, menghapus tabel, atau menjalankan perintah di server |
| Pertahanan nilai | *Prepared statement* atau kueri berparameter. Database menerima struktur kueri dan nilainya secara terpisah |
| Pertahanan identifier | Identifier tidak dapat diparameterkan. Cocokkan dengan katalog (allowlist) lalu quote dengan `"` dan gandakan `"` di dalam nama |
| Pertahanan tambahan | Hak akses minimum, validasi masukan, batas waktu eksekusi, dan tidak membocorkan galat database |

Kalimat penting untuk demo: **parameter melindungi nilai, tetapi tidak melindungi identifier dan tidak melindungi SQL yang memang dijalankan sebagai fitur.** Dua hal terakhir itu yang membuat desain di sini berlapis.

## 3. Peta titik masuk dan pertahanannya

| # | Titik masuk | Contoh serangan | Pertahanan di kode | Bukti |
|---|---|---|---|---|
| T1 | **Nilai** (username, password, paginasi) | `admin' OR '1'='1' --` | Kueri berparameter `$n`; kolom yang disambung hanya konstanta di kode | `postgres/security_store.go:68` (`WHERE username = $1`), `postgres/targets.go:380` (`LIMIT $1 OFFSET $2`) |
| T2 | **Identifier dari URL** (schema, tabel pada API explorer) | `orders"; DROP TABLE users;--` | Dicocokkan dengan katalog (`relation()`), lalu di-quote | `postgres/targets.go:300-330`, `explorer/input.go:20-26` |
| T3 | **Identifier di konfigurasi batch** (`table`, `key_column`) | tabel `pesanan"; DROP TABLE …` | Wajib ada di katalog dan bertipe kunci integer unik non-null, lalu di-quote dengan `pgx.Identifier.Sanitize()` | `worker/batch_runner.go:50-82` |
| T4 | **Fragmen `SET`** pada migration batch (digabung ke `UPDATE`) | `qty = 1; DROP TABLE users; --` | Fragmen dibungkus menjadi `UPDATE … SET <fragmen> WHERE TRUE`, di-parse, dan AST-nya harus persis satu `UPDATE` dengan `WHERE TRUE`; ekspresi harus skalar | `migration/definition.go:125-160` |
| T5 | **SQL migration normal** (fitur utama) | `COMMIT; DROP TABLE …`, `COPY … TO PROGRAM`, `pg_read_file` | Validator AST dengan allowlist statement, fungsi, dan objek; skema internal dilindungi | `migration/validator.go:222-335` |
| T6 | **Log dan galat** (kebocoran sekunder) | Payload atau kredensial tertulis di log | SQL disamarkan `[REDACTED SQL]`, parameter selalu `[REDACTED]`, galat database tidak diteruskan | `observability/logging/sqllog/pgx.go:58`, `migration/statement_redaction.go:30` |

## 4. Alur dari `main` sampai worker

Bagian yang menjadi tanggung jawab 13524044 ditandai **(Anda)**.

```mermaid
sequenceDiagram
  autonumber
  participant M as cmd/server main (Anda)
  participant B as bootstrap.Build (Anda)
  participant A as API + domain (13524056)
  participant S as postgres.M2Store (Anda)
  participant W as worker.Worker (Anda)
  participant T as Database target (Anda)
  M->>B: SetupObservability, Build(cfg)
  B->>B: Migrate schema, rakit store, validator, router target
  B-->>M: Platform{Handler, worker}
  Note over M: server.Handler = Handler; worker embedded atau cmd/worker
  A->>A: create/submit: ValidateDefinition (validator AST)
  A->>S: Enqueue job (satu transaksi dengan CR approved→queued)
  W->>S: ClaimJob (SKIP LOCKED, lease)
  W->>T: WithDatabaseLock (advisory lock)
  W->>A: Revalidate (validasi ulang + checksum)
  W->>T: Execute SQL + receipt dalam satu transaksi
  W->>S: CompleteCommitted (execution append-only)
```

### 4.1 Proses server: `cmd/server/main.go`

1. `main()` memanggil `run()`. `.env` dibaca hanya untuk pengembangan lokal, lalu `config.Load` dan `config.LoadSecurity` memvalidasi tiga kunci (`cmd/server/main.go:46-56`).
2. `signal.NotifyContext` menangkap `SIGINT/SIGTERM` untuk *graceful shutdown* (`cmd/server/main.go:61`).
3. `app.SetupObservability(ctx, "tocatdz-server")` memasang **tracing OpenTelemetry dan logger JSON**. Ini dipanggil paling awal agar semua log berikutnya sudah terstruktur (`cmd/server/main.go:68`, `app/observability.go`).
4. `bootstrap.Build` merakit seluruh sistem (bagian 4.2). Hasilnya, `server.Handler = platform.Handler` (`cmd/server/main.go:82`).
5. `app.ServeMetrics` membuka endpoint Prometheus pada **alamat terpisah** dari API publik (`cmd/server/main.go:87`).
6. Worker berjalan sebagai goroutine, atau sebagai proses terpisah lewat `cmd/worker`. `EMBEDDED_WORKER=true` menjalankannya di dalam server untuk pengembangan lokal (`cmd/server/main.go:90`).
7. `http.Server` memakai `ReadHeaderTimeout`, `ReadTimeout`, `WriteTimeout`, dan `IdleTimeout` untuk membatasi koneksi lambat.

### 4.2 Integrator: `bootstrap.Build` (*composition root*)

`src/internal/bootstrap/bootstrap.go` adalah **satu-satunya tempat yang mengetahui semua implementasi konkret**. Urutan penting:

| Langkah | Baris | Relevansi ke SQL injection |
|---|---|---|
| `postgres.Open` membuka pool platform | `:47` | Satu pool bersama untuk metadata platform |
| `postgres.Migrate` menerapkan `schema/*.sql` | `:60` | Skema dan trigger pelindung (immutability, append-only) dibuat sebelum aplikasi melayani request |
| `postgres.NewSecretBox(sec.ConnectionKey)` | `:101` | DSN target dienkripsi AES-256-GCM; kredensial tidak pernah berupa teks biasa di database |
| `postgres.NewTargets`, `mysqltarget.NewTargets`, `targetdb.NewRouter` | `:105-114` | Akses ke database target hanya lewat router, yang memilih adaptor menurut DBMS |
| `migration.NewPostgreSQLValidator()` | `:136` | Validator AST yang sama disuntikkan ke schema diff dan plan |
| `postgres.NewM2Store` | `:153` | Store alur kerja: change request, job, execution |
| `migration.NewWorkflowService` | `:163` | Domain alur kerja; memanggil validator saat submit |
| `api.New(...)` | `:173` | Rute JSON dibungkus middleware sesi, CSRF, dan header keamanan |
| `spa.New()` | `:180` | Frontend SPA ditanam ke binary |
| `newM2Worker(...)` | `:185` | Worker embedded dengan `DefaultRevalidator` |

Karena domain bergantung pada **antarmuka** (`Revalidator`, `Runner`, `Coordinator`), implementasi dapat diganti fake saat uji dan semua dependensi dirakit di satu tempat.

### 4.3 Proses worker: `cmd/worker/main.go`

`workerOptions` membaca `WORKER_ID` dan `WORKER_CONCURRENCY` (1–64) (`cmd/worker/main.go:65`). Lalu `SetupObservability(ctx, "tocatdz-worker")` (`:48`), `bootstrap.BuildWorker` (`:53`), dan `runtime.Run(ctx)` (`:60`). `BuildWorker` merakit pool, `SecretBox`, router target, `M2Store`, metrik, dan worker. `DefaultRevalidator` adalah `migration.NewRevalidator` (`bootstrap/worker.go:24`), dan `worker.NewModeRunner` memilih runner normal atau batch (`bootstrap/worker.go:114`).

### 4.4 Siklus satu job di worker (`worker/worker.go`)

| Langkah | Apa yang terjadi | Hubungan dengan keamanan SQL | Baris |
|---|---|---|---|
| 1. Claim | `ClaimJob` memakai `FOR UPDATE SKIP LOCKED`, menaikkan `lease_token` | Job hanya diambil satu worker; token mencegah worker lama menimpa hasil | `postgres/m2_worker_store.go:143` |
| 2. Lock | `WithDatabaseLock` memegang `pg_advisory_lock` pada koneksi khusus | Satu migration per database, sehingga tidak ada SQL berlomba | `postgres/targets.go:440-458` |
| 3. **Revalidasi** | `Revalidate` mengecek ulang status, checksum, posisi, dan **menjalankan `ValidateDefinition` lagi** | Menutup celah *time-of-check/time-of-use*: SQL yang dijalankan terbukti sama dengan yang disetujui | `migration/revalidator.go:45`, `worker/worker.go:218-240` |
| 4. Eksekusi | Satu transaksi target berisi SQL migration **dan** receipt, dengan `statement_timeout` dan `lock_timeout` | Hasil terbatas waktu dan atomik | `worker/runner.go:99-143`, `postgres/targets.go:477-495` |
| 5. Batch | Untuk mode batch, identifier di-quote dan kunci diperiksa dulu | Fail-closed bila identifier tidak sah | `worker/batch_runner.go:50-110` |
| 6. Catat | `CompleteCommitted` menambah baris `executions` (append-only) | Riwayat tidak dapat disunting | `postgres/m2_worker_store.go:261` |
| 7. Pulih | Retry hanya untuk galat sementara; hasil tak pasti → `uncertain` | Tidak menebak, tidak menjalankan SQL ulang | `worker/worker.go:371`, `:389` |

### 4.5 Observability yang terkait

- **Log JSON**: setiap eksekusi SQL dicatat dengan `event`, `job_id`, `execution_id`, `trace_id`. SQL pengguna dicatat sebagai `[REDACTED SQL]` dan parameter sebagai `[REDACTED]` (`observability/logging/sqllog/pgx.go:58`).
- **Trace**: konteks trace disimpan di `jobs.trace_context` saat enqueue lalu dipulihkan worker, sehingga satu serangan dapat ditelusuri dari request sampai query.
- **Metrik**: `tocatdz_jobs{status="failed"}` bertambah ketika job ditolak runner, sehingga percobaan serangan terlihat di dashboard (`observability/metrics/metrics.go:91`).

## 5. Bukti: serangan nyata yang dijalankan

Dijalankan pada sesi ini terhadap server dari `main` (PostgreSQL 17 di Docker). Tabel `users` tetap berjumlah 2 dan tabel `pelanggan` serta `pesanan` tetap ada setelah semua serangan.

| Serangan | Hasil |
|---|---|
| Login dengan username `admin' OR '1'='1' --`, `x'; DROP TABLE users; --`, `admin" OR 1=1 --` | 401 `unauthenticated`; tabel `users` tetap 2 baris |
| Nama tabel pada URL: `orders" ; DROP TABLE users;--`, `orders' OR '1'='1`, `orders;select pg_sleep(5)` | 404 `not_found` |
| Parameter query `page=1;DROP` | 400 `bad_request` |
| Migration `CREATE TABLE public.inj_ok (...)` (sah) | 201 diterima |
| `CREATE TABLE …; COMMIT; DROP TABLE public.users;` (keluar transaksi) | 422 `validation_failed` |
| `DROP SCHEMA tocatdz_internal CASCADE` | 422 |
| `SELECT pg_read_file('/etc/passwd')` | 422 |
| `SELECT pg_catalog.pg_sleep(60)` | 422 |
| `COPY (SELECT 1) TO PROGRAM 'id'` | 422 |
| `DO $$ … $$` | 422 |
| `CREATE ROLE evil SUPERUSER …` | 422 |
| `ALTER SYSTEM SET …` | 422 |
| `CREATE INDEX CONCURRENTLY …` | 422 |
| `DROP TABLE pg_catalog.pg_class` | 422 |
| Batch, fragmen sah `qty = qty + 1` | 201 diterima |
| Batch, `qty = 1 WHERE TRUE; DROP TABLE public.users; --` | 422 |
| Batch, `qty = 1 --` (komentar menelan `WHERE`) | 422 |
| Batch, `qty = (SELECT count(*) FROM public.users)` (subquery) | 422 |
| Batch, `id = id + 1` (mengubah kolom kunci) | 422 |
| Batch, `qty = 1; DELETE FROM public.orders` | 422 |
| Batch dengan **tabel** `pesanan"; DROP TABLE public.pelanggan; --` lolos bentuk, lalu dieksekusi lewat approval penuh | Job `failed`, pesan `batch key must be a unique, non-null integer column`; `pelanggan` tetap ada |
| Batch dengan **kolom kunci** `id"; DROP TABLE public.pelanggan; --` | Job `failed`, pesan sama; `pelanggan` tetap ada |
| Batch sah pada `pesanan` (`status = 'diproses'`) lewat approval penuh | Job `succeeded`; 3 baris berubah |
| Role koneksi aktif ke database target | `tocatdz_exec_16385` (bukan superuser) |
| Log server (6.310 baris) | Tidak memuat `DROP TABLE`, `OR '1'`, maupun password admin |

Catatan jujur: identifier batch yang berbahaya **lolos validasi bentuk saat dibuat** (hanya diperiksa panjang dan karakter), lalu **ditolak oleh runner** sebelum SQL apa pun dikirim. Itu *fail-closed* di titik eksekusi, bukan di titik pembuatan.

## 6. Pertanyaan lanjutan yang mungkin muncul

1. **Apakah memakai prepared statement?** Ya. Kueri platform memakai parameter `$n` melalui `pgx` dan kode yang dihasilkan `sqlc`. Bagian yang disambung hanya konstanta di kode (daftar kolom), misalnya `postgres/m2_store.go:237`.
2. **Mengapa identifier tidak diparameterkan?** PostgreSQL tidak mengizinkan parameter untuk nama objek. Solusinya mencocokkan nama dengan katalog (allowlist) lalu mem-quote dan menggandakan tanda kutip (`explorer/input.go:20-26`, `pgx.Identifier.Sanitize()`).
3. **Aplikasi ini memang menjalankan SQL pengguna. Bukankah itu injection by design?** Ya, dan karena itu pertahanannya bukan escaping, tetapi **pembatasan tata bahasa**. Parser asli PostgreSQL menghasilkan AST, lalu hanya statement, fungsi, dan objek dalam allowlist yang lolos (`migration/validator.go:222-241`). Skema internal `tocatdz_internal`, `information_schema`, dan `pg_*` dilindungi (`:243`).
4. **Mengapa tidak memakai regex untuk menyaring?** Regex mudah dilewati dengan komentar, kutipan, atau *dollar quoting*. AST dari parser yang sama dengan PostgreSQL memiliki tafsir yang sama dengan database, sehingga tidak ada selisih tafsir.
5. **Bagaimana bila validator bocor?** Lapisan berikutnya: worker memakai role `tocatdz_exec_*` non-superuser (`postgres/receipt.go:157` membuat role pemilik `NOLOGIN`), transaksi dengan `statement_timeout` dan `lock_timeout`, receipt yang tidak dapat dipalsukan SQL migration karena berada di skema yang dimiliki role terpisah, dan seluruh perubahan wajib disetujui leader.
6. **Bagaimana mencegah SQL diubah setelah disetujui?** Checksum definisi disimpan saat approval. Revalidasi di worker membandingkan checksum dan memvalidasi ulang (`migration/revalidator.go:45`, `:72`). Definisi beku juga dijaga trigger database (`postgres/schema/0003_m2_workflow.sql:48-87`).
7. **Bagaimana dengan multi statement dan `COMMIT` untuk kabur dari transaksi?** `TransactionStmt` ditolak (`migration/validator.go:273`), dan eksekusi memakai satu transaksi dengan receipt.
8. **Apa peran Anda (integrator) dalam pencegahannya?** Menyuntikkan validator yang sama ke semua jalur (`bootstrap/bootstrap.go:136`), memastikan DSN terenkripsi (`bootstrap/bootstrap.go:101`), memasang header dan middleware di router, serta memastikan worker selalu memanggil revalidasi (worker menolak start bila `Revalidator` kosong: `bootstrap/worker.go`).
9. **Bagaimana serangan terdeteksi?** Lewat log JSON dengan `event`, `request_id`, `trace_id`; lewat metrik `tocatdz_jobs{status="failed"}`; dan lewat riwayat attempt yang tidak dapat ditimpa.
10. **Apakah CodeQL menemukan SQL injection?** README mencatat dua temuan severity tinggi yang bukan SQL injection (log teks dan konversi bilangan), dan pindai ulang bersih. Hasil bersih tidak menjamin aman.

## 7. Batas yang perlu diakui

- Validator allowlist mengizinkan `UPDATE`, `DELETE`, dan `TRUNCATE` pada tabel pengguna. Itu memang fitur migration data, sehingga perlindungannya adalah **approval manusia**, bukan validator.
- `scope_where` pada batch **tidak didukung** (ditolak) karena butuh allowlist predikat (`worker/batch_runner.go:70`).
- Identifier batch diperiksa penuh baru saat eksekusi, bukan saat pembuatan (lihat catatan di bagian 5).
- Akun setup `app` pada Docker lokal adalah superuser, tetapi hanya dipakai `cmd/seed`. Migration dijalankan oleh role `tocatdz_exec_*`.
- Parser `pg_query` dipakai lewat gerbang berkapasitas satu (`migration/validator.go`, `defaultParserGate`), sehingga validasi bersamaan antri.

## 8. Cara mengulang bukti

```sh
docker compose up -d postgres
cd src && go run ./cmd/seed
EMBEDDED_WORKER=true go run ./cmd/server
```

Lalu kirim payload di bagian 5 lewat `curl` atau SPA. Uji otomatis yang relevan: `go test ./internal/migration -run 'Validator|Definition'` dan `go test ./internal/worker`.
