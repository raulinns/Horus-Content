---
title: Asinkron dan Konkurensi
---

## Gambaran besar

Eksekusi migration dapat berlangsung lama, dan proses yang menjalankannya dapat mati kapan saja. Dua fakta ini membentuk seluruh desain pada kelompok ini. Karena eksekusi lama, API tidak boleh menunggunya, sehingga pekerjaan dititipkan pada antrean dan worker. Karena proses dapat mati, status pekerjaan tidak boleh hidup di memori, sehingga ia disimpan di database bersama bukti yang dapat diperiksa ulang.

Sebelas konsep di bawah ini mengikuti perjalanan satu job. Job lahir di antrean, diambil worker, dijaga lease dan lock, dijalankan dengan jaminan idempotency, diulang bila gagal sementara, direkonsiliasi bila hasilnya tidak jelas, dan dihentikan dengan rapi. Pada mode batch, perjalanan itu ditambah checkpoint dan kompensasi.

### Jalur dari main sampai worker

Semua konsep pada materi ini berada pada satu jalur. Jalur itu dirangkum di sini supaya tiap konsep dapat menunjuk posisinya.

1. Startup. `cmd/server/main.go` memanggil `run()`, lalu `app.SetupObservability`, lalu `bootstrap.Build` (`cmd/server/main.go:68`, `:82`). Di dalam `build`, `postgres.NewM2Store` membuat store job dan `newM2Worker` membuat worker (`bootstrap/bootstrap.go:153`, `:185`). Variabel `EMBEDDED_WORKER=true` menjalankan worker itu sebagai goroutine di proses server, sedangkan proses terpisah memakai `cmd/worker/main.go`, yang memanggil `bootstrap.BuildWorker` lalu `runtime.Run` (`cmd/server/main.go:90`, `cmd/worker/main.go:53-60`).
2. Request Execute. Handler `enqueue` memanggil `WorkflowService.Enqueue`, yang memanggil `EnqueueApproved` dan menyisipkan baris `jobs` (`api/workflow.go:239`, `migration/workflow_service.go:277`, `postgres/m2_workflow.go:295`). API membalas 202 dengan ID job.
3. Worker. `Worker.Run` menjalankan beberapa goroutine yang memanggil `ProcessOne`, yang memanggil `ClaimJob`, lalu `handle` (`worker/worker.go:114`, `:178`, `postgres/m2_worker_store.go:143`, `worker/worker.go:218`).
4. Di dalam `handle`: `heartbeat`, lalu `WithDatabaseLock`, lalu `Revalidate`, lalu `StartRunning`, lalu `ModeRunner.Run` (`worker/worker.go:191`, `postgres/targets.go:440`, `migration/revalidator.go:26`, `postgres/m2_worker_store.go:206`, `worker/batch_runner.go:499`).
5. Hasil. `afterRun` memilih salah satu dari `CompleteCommitted`, `retryOrFail`, atau `final` (`worker/worker.go:322`).
6. Pemulihan. Goroutine terpisah pada `Run` memanggil `RecoverOnce` secara berkala (`worker/worker.go:389`).

## Job queue di database

Pertanyaan pertama: bagaimana API dapat menjawab cepat tanpa kehilangan pekerjaan yang sudah diterima?

### Konsep

Job queue adalah daftar pekerjaan yang menunggu diproses secara asinkron. Antrean dapat berupa broker khusus atau tabel di database. Memakai tabel di database yang sama dengan data bisnis memungkinkan penambahan job dan perubahan status terjadi dalam satu transaksi. Pola ini berkerabat dengan transactional outbox, yang menaruh pesan keluar di database yang sama agar tidak terpisah dari perubahan datanya.

### Implementasi di Tocatdz

Alur dari main ke antrean:

1. `build` membuat `NewWorkflowService` dengan `Store` berupa `M2Store`, lalu `api.New` memasang rute workflow (`bootstrap/bootstrap.go:163-173`).
2. Request `POST .../execute` sampai ke `workflowEndpoints.enqueue`, yang mendekode revisi lalu memanggil `service.Enqueue` dan membalas 202 (`api/workflow.go:239-255`).
3. `Enqueue` memeriksa hak eksekusi, membuat ID job dan ID eksekusi, lalu menitipkan konteks trace lewat `tracing.Inject` ke dalam `JobSpec` (`migration/workflow_service.go:277-300`).
4. Di dalam `Store.WithWorkflow`, `Enqueue` memeriksa status `approved`, revisi, approver yang masih sah, dan posisi riwayat, lalu memanggil `tx.EnqueueApproved` (`migration/workflow_service.go:307-346`).
5. `EnqueueApproved` menyisipkan baris `jobs` dan mengubah change request menjadi `queued` dalam satu transaksi (`postgres/m2_workflow.go:295-345`).

Eksekusi ganda untuk change request yang sama mengembalikan job yang sudah ada, bukan job baru. Dokumen konsep menyebut batasan `UNIQUE(change_request_id)` sebagai penjaga lapis kedua. Akibatnya, tidak mungkin ada job tanpa status, atau status tanpa job. Hasil pengukuran pada dokumen konsep memperlihatkan API mengembalikan status 202 beserta ID job dalam 189 ms, sedangkan SQL berjalan di worker.

> [!example] Contoh
> Dari dokumen konsep Milestone 2.
> Pengguna menekan eksekusi pada change request yang sudah `approved`. API membalas 202 dengan ID job dalam 189 ms dan status awal `queued`. Pengguna lalu memantau status job dari halaman monitor sampai berubah menjadi `succeeded`.

### Potongan kode algoritma

Inti `EnqueueApproved` (`postgres/m2_workflow.go:295-345`, disederhanakan):

```go
current, _ := findChangeRequest(t.ctx, t.tx, t.database(), changeRequestID, " FOR UPDATE")   // kunci baris CR

// execute ganda mengembalikan job yang sudah ada (idempoten)
existing, err := scanJob(t.tx.QueryRow(t.ctx,
    "SELECT "+jobColumns+jobFrom+" WHERE j.change_request_id = $1", string(changeRequestID)))
if err == nil { return existing, nil }

if current.Status != migration.CRApproved || current.Revision != expectedRevision || !allApproved(current) {
    return migration.JobView{}, security.ErrConflict          // hanya CR yang approved dan revisinya cocok
}
if definition.Checksum != current.Checksum || current.ExpectedPosition != t.version {
    return migration.JobView{}, security.ErrConflict          // definisi atau posisi sudah berubah
}

t.tx.Exec(t.ctx, `INSERT INTO jobs (id, database_id, change_request_id, execution_id, requested_by, status,
    max_attempts, run_after, request_id, trace_context, queued_at) VALUES (..., 'queued', ...)`)
t.tx.Exec(t.ctx, "UPDATE change_requests SET status = 'queued', revision = revision + 1, updated_at = $2 WHERE id = $1", ...)
```

Logika utamanya: `INSERT INTO jobs` dan `UPDATE change_requests` berada dalam transaksi yang sama, sehingga keduanya ada bersama atau sama-sama tidak ada.

### Alternatif yang tidak dipilih

Broker terpisah seperti antrean pesan memberi throughput tinggi, tetapi menambah komponen dan membuka celah dua sistem tidak sinkron, misalnya status berubah tetapi pesan gagal terkirim. Pada skala tugas ini, tabel di database yang sama menghilangkan celah itu.

### Risiko jika salah

Bila status diubah di satu transaksi dan job dibuat di transaksi lain, kegagalan di antaranya meninggalkan permintaan yang tampak antre padahal tidak ada pekerjanya.

## Worker dan FOR UPDATE SKIP LOCKED

Setelah job ada di tabel, beberapa worker harus mengambilnya tanpa berebut.

### Konsep

Klausa `FOR UPDATE SKIP LOCKED` pada PostgreSQL mengunci baris yang dipilih dan melewati baris yang sudah dikunci transaksi lain. Dokumentasi PostgreSQL menyebut perilaku ini cocok untuk tabel yang berperan sebagai antrean, karena pembaca tidak saling menunggu. Hasilnya adalah pembagian pekerjaan tanpa job ganda.

### Implementasi di Tocatdz

Alur dari main ke klaim:

1. `main` membangun worker: untuk proses terpisah lewat `BuildWorker` (`cmd/worker/main.go:53`), yang membaca `WORKER_CONCURRENCY` dalam rentang 1 sampai 64 (`cmd/worker/main.go:65-80`) dan memanggil `worker.New` dengan `ModeRunner` dan `DefaultRevalidator` (`bootstrap/worker.go:114-118`).
2. `Worker.Run` meluncurkan sebanyak `Concurrency` goroutine. Tiap goroutine berulang memanggil `ProcessOne` dan tidur selama `PollInterval` bila antrean kosong atau terjadi galat (`worker/worker.go:114-140`).
3. `ProcessOne` memanggil `Store.ClaimJob`. Hasil `ErrNotFound` berarti antrean kosong, sedangkan hasil lain diteruskan ke `handle` (`worker/worker.go:178-188`).
4. `ClaimJob` memilih satu job `queued` dengan `LIMIT 1 FOR UPDATE OF j SKIP LOCKED`, lalu memperbaruinya menjadi `running` dalam satu pernyataan (`postgres/m2_worker_store.go:141-188`). Kandidat harus memenuhi dua syarat tambahan: tidak ada job lain pada database yang sama berstatus `running` atau `uncertain` (`:155`), dan database tidak sedang tertahan barrier.
5. Setelah klaim, baris `job_attempts` ditulis beserta salinan definisi, sehingga setiap percobaan tercatat.

### Potongan kode algoritma

Klaim satu job (`postgres/m2_worker_store.go:143-188`, disederhanakan):

```sql
WITH candidate AS (
  SELECT j.id FROM jobs j JOIN database_workflows w ON w.database_id = j.database_id
  WHERE j.status = 'queued' AND j.run_after <= $2 AND j.attempt < j.max_attempts
    AND NOT EXISTS (SELECT 1 FROM jobs r WHERE r.database_id = j.database_id
                    AND r.status IN ('running', 'uncertain'))              -- satu database satu migration
    AND (w.blocked_by_job_id IS NULL OR j.source_job_id = w.blocked_by_job_id)   -- barrier
  ORDER BY j.run_after, j.queued_at, j.id
  LIMIT 1 FOR UPDATE OF j SKIP LOCKED                                       -- tidak saling menunggu
)
UPDATE jobs j SET status = 'running', attempt = j.attempt + 1, lease_owner = $1,
       lease_token = j.lease_token + 1, lease_until = $3, started_at = COALESCE(j.started_at, $2)
FROM candidate WHERE j.id = candidate.id
RETURNING j.id::text, j.database_id::text, j.lease_token, j.lease_until
```

Logika utamanya ada pada tiga hal. `SKIP LOCKED` membuat worker kedua melewati baris yang sedang diambil worker pertama. `NOT EXISTS` menjaga satu database satu migration. `lease_token + 1` melahirkan fencing token yang dibahas pada konsep berikutnya.

### Alternatif yang tidak dipilih

Tanpa `SKIP LOCKED`, worker kedua menunggu sampai worker pertama selesai atau mengambil job yang sama setelah lock dilepas. Cara lain adalah worker tunggal, yang aman tetapi tidak dapat memproses database berbeda secara paralel.

### Risiko jika salah

Klaim tanpa penguncian dapat menghasilkan dua worker yang menjalankan job yang sama. Klaim yang tidak melewati database sibuk melanggar aturan satu database satu migration.

## Lease, heartbeat, dan fencing token

Worker dapat mati atau terhenti lama tanpa memberi tahu siapa pun. Sistem perlu cara menarik kembali pekerjaan itu.

### Konsep

Lease adalah hak sementara atas sebuah sumber daya yang kedaluwarsa bila tidak diperbarui (Gray dan Cheriton, 1989). Pemegang lease memperbarui secara berkala, yang disebut heartbeat. Namun, pemegang lama dapat terlambat bangun setelah lease direbut orang lain. Kleppmann (2016) menunjukkan bahwa lock berbasis waktu saja tidak aman, dan solusinya adalah fencing token, yaitu nomor yang naik setiap kali hak diberikan, sehingga penerima menolak penulisan dari token lama.

### Implementasi di Tocatdz

Alur dari klaim sampai penolakan penulis basi:

1. `ClaimJob` mengembalikan `JobLease` yang berisi `Owner`, `Token`, dan `LeaseUntil` (`postgres/m2_worker_store.go:143-188`).
2. `handle` memulai `heartbeat` sebelum pekerjaan berat, dan menghentikannya setelah lock dilepas (`worker/worker.go:218-228`).
3. `heartbeat` menjalankan goroutine dengan ticker sepertiga durasi lease. Setiap tik memanggil `RenewLease`. Bila hasilnya konflik, worker mencatat `job.lease_lost` dan memanggil `cancelJob()`, yang membatalkan konteks job (`worker/worker.go:191-216`, `:204-209`).
4. Setiap penulisan hasil, yaitu `StartRunning`, `CompleteCommitted`, dan `RecordOutcome`, melewati fungsi `fence`, yang mengunci job hanya bila `lease_owner` dan `lease_token` masih sama (`postgres/m2_worker_store.go:105`, `:206`, `:261`, `:347`).

> [!example] Contoh
> Buatan penulis, berdasarkan `postgres/m2_worker_store.go:105`.
> Worker $A$ mengklaim job dengan token $7$, lalu terhenti 2 menit. Lease habis, worker $B$ mengklaim ulang dengan token $8$. Ketika $A$ pulih dan mencoba mencatat hasil dengan token $7$, kondisi `lease_token = 7` tidak cocok dan pencatatan ditolak.

### Potongan kode algoritma

Heartbeat (`worker/worker.go:191-216`, disederhanakan):

```go
func (w *Worker) heartbeat(ctx context.Context, cancelJob context.CancelFunc, lease migration.JobLease) func() {
    done, stopped := make(chan struct{}), make(chan struct{})
    go func() {
        defer close(stopped)
        ticker := time.NewTicker(max(w.cfg.LeaseDuration/3, 10*time.Millisecond))
        defer ticker.Stop()
        for {
            select {
            case <-done:
                return
            case <-ctx.Done():
                return
            case <-ticker.C:
                if _, err := w.cfg.Store.RenewLease(ctx, lease, w.now().Add(w.cfg.LeaseDuration)); errors.Is(err, security.ErrConflict) {
                    w.log(ctx, slog.LevelWarn, "job.lease_lost", lease)
                    cancelJob()                    // lease direbut: hentikan pekerjaan
                    return
                }
            }
        }
    }()
    return func() { close(done); <-stopped }
}
```

Fencing pada setiap penulisan (`postgres/m2_worker_store.go:105`):

```sql
SELECT status, change_request_id::text, execution_id::text, ...
FROM jobs
WHERE id = $1 AND database_id = $2 AND lease_owner = $3 AND lease_token = $4   -- token harus masih sama
FOR UPDATE
```

Bila tidak ada baris yang cocok, fungsi `fence` mengembalikan `ErrConflict`, sehingga penulis basi tidak dapat mengubah apa pun.

### Alternatif yang tidak dipilih

Lock berbasis waktu tanpa token lebih sederhana tetapi tidak menolak penulis basi. Cara lain adalah koordinator terpisah seperti layanan konsensus, yang lebih kuat tetapi menambah komponen.

### Risiko jika salah

Tanpa fencing, dua worker dapat sama-sama merasa berhak menulis hasil, sehingga status akhir ditentukan oleh siapa yang terakhir menulis.

## Distributed lock dengan advisory lock

Lease melindungi antrean, sedangkan database target memerlukan perlindungannya sendiri.

### Konsep

Advisory lock pada PostgreSQL adalah lock yang maknanya ditentukan aplikasi. Lock level sesi dipegang sampai dilepas atau sampai koneksi berakhir, sehingga kematian proses melepaskannya secara otomatis. Sifat ini membuatnya cocok sebagai mutual exclusion antarproses.

### Implementasi di Tocatdz

Alur dari worker ke lock:

1. `handle` memanggil `w.cfg.Coordinator.WithDatabaseLock`. Pada runtime, `Coordinator` adalah `targetdb.Router` yang diteruskan ke `Targets` untuk target PostgreSQL (`worker/worker.go:229-236`, `bootstrap/worker.go:114-118`).
2. `WithDatabaseLock` mengambil pool target, lalu satu koneksi khusus dari pool itu (`postgres/targets.go:440-449`).
3. Koneksi tersebut menjalankan `SELECT pg_advisory_lock($1)`, lalu memeriksa target siap (`targetReady`) dan membaca `scope_id` receipt (`postgres/targets.go:450-470`).
4. Fungsi `run` yang diberikan `handle` dijalankan memegang lock, yaitu revalidasi, `StartRunning`, dan runner.
5. Saat selesai, `defer` memanggil `pg_advisory_unlock`. Bila unlock gagal, koneksi ditutup karena penutupan koneksi pun melepas session lock (`postgres/targets.go:452-458`).

Lock dipegang pada satu koneksi yang sama selama job, sebab lock sesi hanya berlaku pada sesi yang memintanya. Lock level transaksi juga dipakai di dalam satu transaksi eksekusi, yaitu `pg_advisory_xact_lock` dengan kunci terpisah, supaya hanya satu transaksi migration hidup pada satu target (`postgres/targets.go:477-486`).

### Potongan kode algoritma

Mengunci database target (`postgres/targets.go:440-470`, disederhanakan):

```go
func (t *Targets) WithDatabaseLock(ctx context.Context, id security.ID, run func(context.Context, migration.LockedTarget) error) error {
    pool, _ := t.pool(ctx, id)
    conn, _ := pool.Acquire(ctx)                       // satu koneksi khusus untuk seluruh job
    defer conn.Release()

    conn.Exec(ctx, "SELECT pg_advisory_lock($1)", int64(targetLockKey))   // blok sampai lock bebas
    defer func() {
        cleanup, cancel := context.WithTimeout(context.WithoutCancel(ctx), migration.CleanupTimeout)
        defer cancel()
        if _, err := conn.Exec(cleanup, "SELECT pg_advisory_unlock($1)", int64(targetLockKey)); err != nil {
            _ = conn.Conn().Close(cleanup)             // menutup koneksi melepas session lock
        }
    }()
    targetReady(ctx, conn.Conn(), t.box)
    conn.QueryRow(ctx, "SELECT scope_id::text FROM tocatdz_internal.receipt_configuration()").Scan(&scope)
    return run(ctx, &lockedTarget{conn: conn, box: t.box, scope: security.ID(scope)})
}
```

Logika utamanya: kunci dan pekerjaan berada pada koneksi yang sama, dan pelepasan lock dijamin oleh dua jalur, yaitu `unlock` normal dan penutupan koneksi bila `unlock` gagal.

### Alternatif yang tidak dipilih

Lock level transaksi (`pg_advisory_xact_lock`) lepas saat commit, padahal job mencakup beberapa transaksi pada mode batch. Lock berbasis baris pada tabel kontrol memerlukan pembersihan manual bila proses mati.

### Risiko jika salah

Lock yang dipegang pada koneksi berbeda dari yang menjalankan SQL tidak melindungi apa pun. Lock yang tidak lepas saat proses mati membuat database tidak dapat dimigrasi sampai ada intervensi.

## At-least-once dan idempotency

Antrean yang andal biasanya menjamin pekerjaan dikirim minimal sekali, yang berarti dapat terkirim berulang.

### Konsep

Pada sistem terdistribusi, pengiriman tepat satu kali sulit dijamin, sehingga praktik yang lazim adalah at-least-once delivery ditambah operasi idempotent. Operasi idempotent memberi hasil sama walaupun dijalankan berulang (Helland, 2012). Pola Idempotent Receiver pada Enterprise Integration Patterns menggambarkan penerima yang mengenali dan mengabaikan duplikat.

### Implementasi di Tocatdz

Alur dari job sampai bukti:

1. Job yang sama dapat muncul lagi di `ClaimJob`, misalnya setelah retry atau pemulihan. Pada saat itu `attempt` naik, tetapi `execution_id` job tetap sama, karena ID itu dibuat sekali saat enqueue (`migration/workflow_service.go:277-300`).
2. `handle` memanggil `ModeRunner.Run`, yang meneruskan ke `NormalRunner.Run` (`worker/batch_runner.go:499`, `worker/runner.go:99`).
3. Sebelum membuka transaksi, runner memanggil `reconcile`, yang membaca receipt di target lewat `LookupReceipt`. Receipt yang cocok berarti SQL sudah pernah commit, sehingga hasilnya langsung `succeeded` tanpa mengirim SQL lagi (`worker/runner.go:156-172`).
4. Bila belum ada receipt, transaksi target memuat SQL dan receipt sekaligus: SQL dijalankan, receipt ditulis, lalu commit (`worker/runner.go:119-143`). Receipt dikunci pada `execution_id` dan checksum melalui `ReceiptKey` (`worker/runner.go:55`).

Dokumen konsep menyebut dua uji yang memeriksanya: `TestM2WorkerRecoveryCompletesFromReceiptWithoutDoubleCommit` dan `TestRecoveryAfterActualCommitAcknowledgementIsLost`.

> [!warning] Miskonsepsi umum
> Buatan penulis.
> Keyakinan yang keliru: "Antrean yang baik tidak pernah mengirim job dua kali." Pernyataan yang benar: pengiriman ulang tidak dapat dihindari sepenuhnya, misalnya setelah worker mati sesudah commit tetapi sebelum mencatat hasil. Karena itu pengamanan diletakkan pada pelaksana, lewat receipt, bukan pada antrean.

### Potongan kode algoritma

Kunci idempotency dan pemeriksaannya (`worker/runner.go:55-58`, `:156-172`, disederhanakan):

```go
func ReceiptKey(plan migration.ExecutionPlan, sql security.Secret) migration.ExecutionKey {
    return migration.ExecutionKey{DatabaseID: plan.DatabaseID, MigrationID: plan.MigrationID,
        ExecutionID: plan.ReceiptExecutionID, Version: int64(plan.ExpectedPosition) + 1,
        Checksum: sha256.Sum256([]byte(sql.Reveal()))}      // identitas eksekusi = id + versi + checksum SQL
}

func (r *NormalRunner) reconcile(ctx, plan, target, sql, started) (migration.RunResult, error) {
    key := ReceiptKey(plan, sql)
    lookup, err := target.LookupReceipt(ctx, key)
    if err != nil || !lookup.Quiescent { return uncertain("cannot prove execution outcome"), ErrExecutionUncertain }
    if lookup.Receipt == nil {
        if lookup.Started { return uncertain("execution started without receipt"), ErrExecutionUncertain }
        return failed(migration.JobErrorInterrupted, "no commit found", "", true), nil   // belum pernah commit: boleh jalan
    }
    if lookup.Receipt.Key != key { return uncertain("receipt does not match plan"), ErrExecutionUncertain }
    return migration.RunResult{Status: migration.JobSucceeded, Execution: BuildExecution(plan, sql, started, r.clock.Now())}, nil
}
```

Logika utamanya: runner bertanya dulu "apakah ini sudah pernah commit?" kepada target, bukan kepada antrean. Receipt ditulis di transaksi yang sama dengan SQL, sehingga jawaban itu tepercaya.

### Alternatif yang tidak dipilih

At-most-once mengorbankan pekerjaan yang hilang. Pemeriksaan "sudah pernah dijalankan?" yang terpisah dari transaksi eksekusi rentan terhadap celah di antara pemeriksaan dan eksekusi.

### Risiko jika salah

Tanpa receipt dalam transaksi yang sama, retry dapat menjalankan `ALTER TABLE` atau `UPDATE` dua kali, dan efeknya dapat merusak data.

## Retry, backoff eksponensial, dan jitter

Tidak semua kegagalan layak diulang, dan mengulang terlalu rapat memperburuk keadaan.

### Konsep

Retry mengulang operasi yang gagal sementara. Backoff eksponensial menambah jeda di setiap percobaan agar sistem yang sedang pulih tidak dibanjiri. Jitter menambahkan keacakan agar banyak klien tidak mengulang serentak. Brooker (2015) menunjukkan bahwa jitter mengurangi jumlah kontensi dibanding backoff tanpa keacakan.

### Implementasi di Tocatdz

Alur dari kegagalan sampai jadwal ulang:

1. Runner memanggil `classify` pada galat SQL. Fungsi itu membaca SQLSTATE dan menandai galat `retryable` bila termasuk kegagalan sementara (`worker/runner.go:81-97`).
2. `afterRun` melihat hasil `JobFailed` dengan `Retryable`, lalu memanggil `retryOrFail` (`worker/worker.go:322-338`).
3. `retryOrFail` memeriksa batas: bila `Attempt >= MaxAttempts`, kegagalan ditandai tidak dapat diulang dan menjadi `failed` lewat `final` (`worker/worker.go:371-376`).
4. Bila masih ada jatah, fungsi memanggil `Backoff(attempt)` untuk jeda, lalu `Store.ScheduleRetry` mengembalikan job ke `queued` dengan `run_after` di masa depan, dan observer menambah metrik retry (`worker/worker.go:377-387`, `postgres/m2_worker_store.go:407`).
5. `ClaimJob` hanya mengambil job dengan `run_after <= now`, sehingga jeda dihormati (`postgres/m2_worker_store.go:155`).

Hanya kegagalan sementara yang diulang, yaitu SQLSTATE `40001` (serialization failure), `40P01` (deadlock), `55P03` (lock tidak tersedia), kelas `08` (koneksi), serta `57P01` sampai `57P03`. Fungsi `DefaultBackoff` menghitung jeda $2 \cdot 2^{a-1}$ detik untuk percobaan ke-$a$, dibatasi 1 menit, lalu memilih nilai acak antara separuh dan seluruh jeda (`worker/worker.go:101-112`).

> [!example] Contoh
> Author-derived, dihitung dari `worker/worker.go:101-112`.
> Jeda dasar untuk percobaan 1 sampai 6 adalah 2, 4, 8, 16, 32, dan 60 detik (nilai $64$ dipotong ke $60$). Karena jeda nyata dipilih antara separuh dan seluruh jeda dasar, rentangnya 1 sampai 2, 2 sampai 4, 4 sampai 8, 8 sampai 16, 16 sampai 32, dan 30 sampai 60 detik.

### Potongan kode algoritma

Klasifikasi galat dan jeda (`worker/runner.go:81-97`, `worker/worker.go:101-112`, `:371-387`):

```go
func classify(err error) migration.RunResult {
    state := sqlstateOf(err)
    switch {
    case state == "40001" || state == "40P01" || state == "55P03":
        return failed(migration.JobErrorSQL, "transient database conflict", state, true)    // boleh diulang
    case strings.HasPrefix(state, "08") || state == "57P01" || state == "57P02" || state == "57P03":
        return failed(migration.JobErrorConnection, "target connection lost", state, true)  // boleh diulang
    default:
        return failed(migration.JobErrorSQL, "migration statement failed", state, false)    // permanen
    }
}

func DefaultBackoff(attempt int) time.Duration {
    delay := 2 * time.Second << min(attempt-1, 5)        // 2, 4, 8, 16, 32, 64 detik
    if delay > time.Minute { delay = time.Minute }
    return delay/2 + rand.N(delay/2+1)                   // jitter: separuh sampai seluruh jeda
}

func (w *Worker) retryOrFail(lease migration.JobLease, failure migration.JobFailure) outcome {
    if lease.Job.Attempt >= lease.Job.MaxAttempts {
        failure.Retryable = false
        return w.final(lease, migration.RunResult{Status: migration.JobFailed, Error: &failure})
    }
    return func(ctx context.Context) error {
        return w.cfg.Store.ScheduleRetry(ctx, lease, failure, w.now().Add(w.cfg.Backoff(lease.Job.Attempt)))
    }
}
```

Logika utamanya: keputusan mengulang diambil dari SQLSTATE, bukan dari teks galat, dan batas percobaan mencegah pengulangan tanpa akhir.

### Alternatif yang tidak dipilih

Jeda tetap membuat banyak job mengulang pada detik yang sama. Retry tanpa batas dapat menahan database selamanya pada kegagalan yang sebenarnya permanen.

### Risiko jika salah

Mengulang kesalahan permanen seperti pelanggaran keunikan (`23505`) hanya membuang waktu. Tidak mengulang kegagalan sementara membuat job gagal tanpa perlu.

## Rekonsiliasi dan status uncertain

Kasus tersulit adalah ketika commit dikirim tetapi hasilnya tidak diketahui.

### Konsep

Rekonsiliasi adalah proses menetapkan keadaan sebenarnya dari bukti, bukan dari dugaan. Status uncertain menyatakan bahwa sistem belum dapat membuktikan hasil, sehingga ia berhenti melangkah. Prinsip ini sejalan dengan pembahasan Kleppmann tentang sulitnya membedakan proses lambat dari proses mati pada sistem terdistribusi.

### Implementasi di Tocatdz

Alur dari kegagalan sampai pemulihan:

1. Bila `Commit` mengembalikan galat, runner menyatakan `uncertain("commit outcome unknown")` karena hanya receipt yang dapat membuktikan (`worker/runner.go:119-143`).
2. `afterRun` meneruskan hasil itu ke `final`, yang memanggil `RecordOutcome`. Status job dan change request menjadi `uncertain`, dan database ditahan (`worker/worker.go:352`, `postgres/m2_worker_store.go:347`).
3. `ClaimJob` melewati database dengan job `uncertain`, sehingga migration berikutnya tidak berjalan di atas kondisi yang tidak jelas (`postgres/m2_worker_store.go:155`).
4. Goroutine pemulihan pada `Run` memanggil `RecoverOnce` secara berkala (`worker/worker.go:114-140`, `:389`).
5. `RecoverOnce` memanggil `ListRecoverable`, lalu `ClaimRecovery` untuk mengambil lease baru, lalu `recover` (`postgres/m2_worker_store.go:452`, `:466`, `worker/worker.go:411`).
6. `recover` mengambil `RecoveryPlan`. Bila belum ada rencana, SQL belum pernah dikirim, sehingga job dijadwalkan ulang. Bila ada rencana, `recover` memegang lock database, memanggil `Reconcile`, lalu memetakan hasilnya: `succeeded` memanggil `afterRun`, `failed` memanggil `retryOrFail`, sedangkan batch parsial memanggil `final` (`worker/worker.go:411-468`).

Loop `RecoverOnce` hanya membaca bukti dan tidak menjalankan SQL ulang, sesuai uji `TestReconcileNeverRunsSQL` yang disebut dokumen konsep.

### Potongan kode algoritma

Pemulihan satu job (`worker/worker.go:411-468`, disederhanakan):

```go
plan, err := w.cfg.Store.RecoveryPlan(ctx, lease.Job.DatabaseID, lease.Job.ID)
if plan == nil {
    // belum ada SQL yang dikirim: aman dijadwalkan ulang
    finish = w.retryOrFail(lease, migration.JobFailure{Code: migration.JobErrorInterrupted, Message: "worker stopped before execution", Retryable: true})
} else {
    w.cfg.Coordinator.WithDatabaseLock(ctx, lease.Job.DatabaseID, func(locked context.Context, target migration.LockedTarget) error {
        result, _ := recoverer.Reconcile(locked, *plan, target)       // hanya membaca receipt/checkpoint
        switch result.Status {
        case migration.JobSucceeded:                  finish = w.afterRun(lease, result, nil)       // commit terbukti
        case migration.JobFailed:                     finish = w.retryOrFail(lease, ...)            // terbukti belum commit
        case migration.JobPartial, migration.JobPartiallyReverted: finish = w.final(lease, result)
        default: finish = w.final(lease, uncertain("commit outcome unknown"))                       // tetap tidak pasti
        }
        return nil
    })
}
```

Logika utamanya: setiap cabang ditentukan oleh bukti. Selama bukti belum cukup, jawabannya tetap `uncertain`, dan database ditahan.

### Alternatif yang tidak dipilih

Mengasumsikan commit berhasil atau gagal berisiko salah di kedua arah. Menjalankan ulang SQL sebagai "pemulihan" berisiko double commit.

### Risiko jika salah

Menebak sukses membuat riwayat mencatat migration yang tidak terjadi. Menebak gagal lalu mengulang menjalankan SQL dua kali.

## Batch dengan checkpoint dan keyset cursor

Tabel besar tidak boleh diubah dalam satu transaksi raksasa.

### Konsep

Pemrosesan batch membagi pekerjaan menjadi potongan kecil. Keyset pagination memakai kondisi `WHERE key > last ORDER BY key LIMIT n`, bukan `OFFSET`, sehingga biaya setiap potongan tidak membesar seiring posisi (Winand, Use The Index, Luke). Checkpoint mencatat potongan yang sudah selesai agar proses dapat dilanjutkan.

### Implementasi di Tocatdz

Alur dari definisi batch sampai checkpoint:

1. Definisi bermode `batch` memuat konfigurasi `schema`, `table`, `key_column`, dan `batch_size` (100 sampai 100.000) (`migration/types_m2.go:12-13`). `ValidateDefinition` memeriksa fragmen `SET` lewat parser (`migration/definition.go:125-160`).
2. Worker memanggil `ModeRunner.Run`, yang memilih `BatchRunner` karena mode batch (`worker/batch_runner.go:499-504`).
3. `BatchRunner.Run` memanggil `prepare`, yang memeriksa konfigurasi, menolak `scope_where`, dan memastikan kolom kunci integer, unik, dan non-null menurut katalog target (`worker/batch_runner.go:50-110`). Hasilnya nama tabel dan kolom yang sudah di-quote.
4. `repairMirrors` menyalin bukti checkpoint dari target ke platform tanpa menjalankan SQL (`worker/batch_runner.go:194-205`).
5. `runUp` membaca keadaan checkpoint, menetapkan `scope_max` sekali di awal, lalu mengulang `commitBatch` sampai kursor melewati `scope_max` (`worker/batch_runner.go:294-355`).
6. Tiap `commitBatch` menjalankan satu `UPDATE ... RETURNING key`, menulis checkpoint, lalu commit dalam transaksi yang sama (`worker/batch_runner.go:242-293`). Checkpoint ditandatangani HMAC (`postgres/batch_target.go:126`), sehingga checkpoint ada jika dan hanya jika batch ter-commit, dan SQL migration tidak dapat memalsukannya.

### Potongan kode algoritma

Pernyataan satu batch (`worker/batch_runner.go:116-119`):

```go
func (j batchJob) upStatement() string {
    return fmt.Sprintf(`UPDATE %s SET %s WHERE %s IN (
            SELECT %s FROM %s
            WHERE ($1::bigint IS NULL OR %s > $1) AND %s <= $2    -- kursor: lanjut setelah kunci terakhir, sampai scope_max
            ORDER BY %s LIMIT $3)                                 -- ukuran batch
        RETURNING %s`,
        j.table, j.plan.Definition.UpSQL.Reveal(), j.key, j.key, j.table, j.key, j.key, j.key, j.key)
}
```

Perulangan batch (`worker/batch_runner.go:320-352`, disederhanakan):

```go
for {
    if ctx.Err() != nil { return stopped(targetbatch.Up, done, failed(migration.JobErrorInterrupted, "batch processing interrupted", "", true)), nil }
    batch++
    from := cursor
    checkpoint, stop, err := r.commitBatch(ctx, job, batch, statement, []any{from, *scope, job.config.BatchSize},
        func(keys []int64) targetbatch.Checkpoint {
            to := *scope
            if len(keys) > 0 { to = slices.Max(keys) }                          // batas atas = kunci terbesar yang diubah
            return targetbatch.Checkpoint{Batch: batch, From: from, To: to, ScopeMax: *scope,
                Rows: int64(len(keys)), Keys: keys, Final: len(keys) < job.config.BatchSize}   // batch yang tidak penuh = batch terakhir
        })
    if stop != nil { return stopped(targetbatch.Up, done, *stop), err }          // batch gagal: batch sebelumnya tetap committed
    done.BatchesCommitted++; done.RowsCommitted += checkpoint.Rows
    if checkpoint.Final { return r.succeeded(job, statement, started, done), nil }
    to := checkpoint.To
    cursor = &to                                                                 // geser kursor
}
```

Logika utamanya: kursor selalu berasal dari checkpoint yang sudah commit, sehingga resume melanjutkan dari batch berikutnya tanpa mengulang batch yang selesai. Tidak ada dataset yang dimuat ke memori, hanya kunci satu batch.

Dokumen konsep mencatat pengukuran dari README: pada 500.000 baris, UPDATE penuh tanpa batching memakan 1.662 ms, sedangkan job batch dengan `batch_size` 10.000 memakan 12.887 ms untuk 50 batch. Waktu total lebih lama, tetapi tiap transaksi hanya mengunci 10.000 baris dan kegagalan hanya membatalkan satu batch. Angka ini berasal dari README dan tidak dijalankan ulang pada sesi verifikasi.

### Alternatif yang tidak dipilih

`OFFSET` melambat pada halaman jauh. Satu transaksi besar menahan lock lama dan memboroskan pekerjaan bila gagal di akhir.

### Risiko jika salah

Checkpoint ditulis di luar transaksi batch dapat tertinggal dari data nyata, sehingga resume melewati atau mengulang batch.

## Kompensasi dan saga

Setiap batch sudah commit, jadi pembatalan tidak dapat memakai rollback transaksi.

### Konsep

Saga adalah urutan transaksi lokal yang masing-masing punya transaksi kompensasi (Garcia-Molina dan Salem, 1987). Bila rangkaian harus dibatalkan, kompensasi dijalankan, biasanya dalam urutan terbalik. Chris Richardson (2018) menguraikan pola ini untuk transaksi yang melintasi banyak langkah.

### Implementasi di Tocatdz

Alur dari permintaan pembatalan sampai kompensasi:

1. Pembatalan adalah change request baru dengan jenis `rollback` atau `revert_batches`, yang tetap melewati approval dan masuk antrean seperti job lain (`postgres/schema/0003_m2_workflow.sql:114`).
2. Worker menjalankan job itu dengan arah `down`. `BatchRunner.Run` memanggil `prepare`, yang menolak migration irreversible dan menentukan namespace checkpoint dari eksekusi asal, lalu memanggil `runDown` (`worker/batch_runner.go:194-205`, `:83-108`).
3. `runDown` membaca checkpoint `up` secara menurun dan melompati batch yang sudah dikembalikan (`worker/batch_runner.go:362-390`).
4. Untuk tiap batch, `commitBatch` menjalankan SQL down hanya pada kunci tersimpan, `WHERE key = ANY($1)`, bukan predikat saat ini (`worker/batch_runner.go:121-123`, `:391-398`). Setiap batch yang dikembalikan menulis checkpoint arah `down`, sehingga pembatalan yang terhenti dapat dilanjutkan.
5. Bila proses terhenti, status menjadi `partially_reverted` dan dapat dilanjutkan (`worker/batch_runner.go:178-192`).

### Potongan kode algoritma

Kompensasi per batch dengan urutan terbalik (`worker/batch_runner.go:362-412`, disederhanakan):

```go
original, _ := scan(ctx, job.target, job.namespace, targetbatch.Up)
if len(original.nonEmpty) == 0 {
    // tanpa kunci tersimpan, revert harus menebak baris yang terdampak
    return failed(migration.JobErrorUnsafeRevert, "no committed batch checkpoints to revert", "", false), security.ErrInvalidInput
}
statement := job.downStatement()          // UPDATE t SET <down> WHERE key = ANY($1::bigint[]) RETURNING key
for {
    page, _ := job.target.Checkpoints(ctx, job.namespace, targetbatch.Up,
        targetbatch.Query{BeforeBatch: before, Limit: checkpointPage, Descending: true})   // batch terbaru lebih dulu
    for _, source := range page {
        if reverted.done[source.Batch] || source.Rows == 0 { continue }   // sudah dikembalikan, lewati
        checkpoint, stop, err := r.commitBatch(ctx, job, source.Batch, statement, []any{source.Keys}, build)
        if stop != nil { return stopped(targetbatch.Down, done, *stop), err }
        done.BatchesReverted++
    }
    if len(page) < checkpointPage { break }
}
```

Logika utamanya: kompensasi memakai kunci yang tersimpan pada checkpoint, bukan hasil kueri baru. Dengan begitu, hanya baris yang benar-benar diubah oleh batch asal yang dikembalikan, dan pembatalan dapat dilanjutkan dari batch terakhir yang belum dikembalikan.

### Alternatif yang tidak dipilih

Restore dari backup menghapus seluruh perubahan database lain sejak itu. Membiarkan migration setengah selesai melanggar jaminan rollback.

### Risiko jika salah

Urutan kompensasi yang salah dapat melanggar ketergantungan antarbatch. Status akhir yang berbohong, misalnya `reverted` padahal sebagian, menyesatkan operator.

## Shutdown anggun, timeout, dan pembatalan konteks

Proses yang dimatikan tidak boleh meninggalkan pekerjaan setengah dicatat.

### Konsep

Graceful shutdown menghentikan penerimaan pekerjaan baru dan menyelesaikan yang berjalan. Di Go, `context.Context` membawa sinyal pembatalan dan batas waktu ke seluruh goroutine (Go blog, Go Concurrency Patterns: Context). Nygard (2018) menekankan timeout pada setiap panggilan sebagai pertahanan dasar.

### Implementasi di Tocatdz

Alur dari sinyal sampai job selesai:

1. `main` memanggil `signal.NotifyContext(..., os.Interrupt, syscall.SIGTERM)` dan meneruskan konteksnya ke `SetupObservability`, `BuildWorker`, dan `runtime.Run` (`cmd/worker/main.go:45-60`, `cmd/server/main.go:61-66`).
2. Pada server, goroutine worker dibatalkan lewat `workerCtx` turunan, dan `Close` menunggu goroutine itu berhenti sebelum pool ditutup (`cmd/server/main.go:30-34`, `:86-100`).
3. `Worker.Run` berhenti mengambil job saat `ctx.Err() != nil`, tetapi job yang sedang berjalan diselesaikan (`worker/worker.go:114-140`).
4. Di dalam `handle`, konteks job diberi batas `JobTimeout`. Setelah pekerjaan selesai, hasil dicatat dengan `context.WithoutCancel` dan batas 10 detik, sehingga pembatalan tidak memutus pencatatan (`worker/worker.go:218-220`, `:291-301`).
5. Bila pencatatan tetap gagal, lease kedaluwarsa dan loop rekonsiliasi menyelesaikannya.

### Potongan kode algoritma

Penutupan bersih (`cmd/worker/main.go:45-60`, `worker/worker.go:114-140`, `:291-301`):

```go
ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
defer stop()
runtime, _ := bootstrap.BuildWorker(ctx, logger, cfg, sec.ConnectionKey, options)
defer runtime.Close()
runtime.Run(ctx)                                   // kembali setelah semua goroutine selesai

// Worker.Run
for ctx.Err() == nil {                             // berhenti mengambil job setelah sinyal
    worked, err := w.ProcessOne(ctx)
    if !worked || err != nil { sleep(ctx, w.cfg.PollInterval) }
}

// handle: pencatatan hasil tidak ikut dibatalkan
cleanup, done := context.WithTimeout(context.WithoutCancel(jobCtx), 10*time.Second)
defer done()
if finish != nil {
    if err := finish(cleanup); err != nil {
        w.log(jobCtx, slog.LevelError, "job.outcome_not_recorded", lease, "error", safeText(err))
    }
}
```

Logika utamanya: dua konteks dipisahkan. Konteks pertama membawa sinyal berhenti dan menghentikan pengambilan job baru, sedangkan konteks kedua, yang diturunkan dengan `WithoutCancel`, menjamin hasil job yang sudah berjalan tetap tercatat.

### Alternatif yang tidak dipilih

Mematikan paksa memutus job di tengah, meninggalkan hasil tak tercatat. Menunggu tanpa batas dapat menahan deploy.

### Risiko jika salah

Mencatat hasil dengan konteks yang sudah dibatalkan membuat pencatatan langsung gagal tepat saat dibutuhkan.

## Primitif konkurensi Go

Konsep sebelumnya bertumpu pada beberapa primitif dasar.

### Konsep

Go menyediakan goroutine, channel, `sync.WaitGroup`, dan `sync.Mutex`. Pepatah bahasa itu adalah berbagi memori dengan berkomunikasi (Go blog, Share Memory By Communicating). Channel berkapasitas dapat berfungsi sebagai semaphore.

### Implementasi di Tocatdz

Alur pemakaian primitif dari main ke worker:

1. `Worker.Run` memakai `sync.WaitGroup` untuk menunggu pool goroutine klaim dan goroutine pemulihan (`worker/worker.go:114-140`).
2. `heartbeat` memakai dua channel, `done` dan `stopped`, untuk menghentikan goroutine dan menunggunya selesai (`worker/worker.go:191-216`).
3. Peta pool target dilindungi `sync.Mutex` (`postgres/targets.go:99-100`), dan koleksi metrik pool juga memakai mutex (`observability/metrics/metrics.go:119-123`).
4. Password hasher membatasi hashing Argon2id paralel dengan channel berkapasitas 2 sebagai semaphore (`security/password_hasher.go:31`, akuisisi dengan `select` pada `:97-102`). Limiter login memakai `sync.Mutex` (`security/login_limiter.go:24`).

### Potongan kode algoritma

Semaphore dengan channel berkapasitas (`security/password_hasher.go:31`, `:97-102`):

```go
slots: make(chan struct{}, 2)                      // paling banyak dua hashing berjalan

select {
case h.slots <- struct{}{}:                        // ambil satu slot; blok bila penuh
    defer func() { <-h.slots }()                   // kembalikan slot saat selesai
case <-ctx.Done():
    return nil, ctx.Err()                          // menyerah bila request dibatalkan
}
```

Pool goroutine dengan `WaitGroup` (`worker/worker.go:114-140`):

```go
var wg sync.WaitGroup
for range w.cfg.Concurrency {
    wg.Add(1)
    go func() {
        defer wg.Done()
        for ctx.Err() == nil { /* ProcessOne */ }
    }()
}
wg.Add(1)
go func() { defer wg.Done(); for ctx.Err() == nil { w.RecoverOnce(ctx); sleep(ctx, w.cfg.RecoveryInterval) } }()
wg.Wait()                                          // Run kembali setelah semua selesai
```

Logika utamanya: jumlah goroutine dibatasi konfigurasi, dan setiap goroutine berhenti karena konteks yang sama, sehingga `Wait` pasti kembali.

### Alternatif yang tidak dipilih

Satu goroutine global menyerialkan semua pekerjaan. Hashing tanpa batas membuat lonjakan login menghabiskan memori.

### Risiko jika salah

Goroutine yang tidak pernah dihentikan bocor. Mutex yang dipegang saat I/O lambat menghambat semua pemanggil.

Dengan pekerjaan asinkron yang aman, bagian berikutnya membahas lapisan yang mengantar permintaan pengguna: API dan arsitektur backend.
