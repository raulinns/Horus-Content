---
title: Database dan Integritas Data
---

## Gambaran besar

Tocatdz menyimpan seluruh negara penting di database: approval, job, checkpoint, dan riwayat. Keputusan ini membawa konsekuensi, karena database harus menjadi penjaga terakhir kebenaran data, bukan sekadar tempat menyimpan. Jika aturan hanya hidup di kode aplikasi, satu bug atau satu jalur akses yang terlewat sudah cukup untuk merusaknya. Karena itu kelompok ini membahas enam konsep yang bekerja bersama: migration sebagai fitur domain, transaksi, invariant di level database, connection pool, validasi SQL pengguna, dan prinsip hak akses minimum.

Urutan pembahasan mengikuti dari yang paling dekat dengan data ke yang paling dekat dengan perbatasan sistem. Kita mulai dari bentuk data migration, lalu cara eksekusinya dijaga transaksi, lalu aturan yang dipaksakan database, dan terakhir pertahanan pada perbatasan antara platform dan database target.

Seluruh konsep di bawah ini berada pada satu jalur yang sama dari proses server sampai worker. Jalur itu dirangkum di sini supaya tiap konsep dapat menunjuk posisinya.

1. `cmd/server/main.go` memanggil `run()`, lalu `app.SetupObservability`, lalu `bootstrap.Build` (`cmd/server/main.go:68`, `:82`). Proses worker terpisah memakai `cmd/worker/main.go`, yang memanggil `bootstrap.BuildWorker` (`cmd/worker/main.go:53`).
2. `build` di `bootstrap/bootstrap.go` merakit dependensi dengan urutan tetap: `postgres.Migrate` (`:60`), `NewSecretBox` (`:101`), `NewTargets` dan `NewRouter` (`:105-114`), `NewPostgreSQLValidator` (`:136`), `NewM2Store` (`:153`), `NewWorkflowService` (`:163`), `api.New` (`:173`), dan `newM2Worker` (`:185`).
3. Saat request Execute datang, handler `enqueue` memanggil `WorkflowService.Enqueue`, yang memanggil `EnqueueApproved` di store (`api/workflow.go:239`, `migration/workflow_service.go:277`, `postgres/m2_workflow.go:295`).
4. Worker mengambil job lewat `ClaimJob`, memegang lock lewat `WithDatabaseLock`, memvalidasi ulang lewat `Revalidate`, lalu menjalankan runner (`worker/worker.go:218`, `postgres/targets.go:440`, `migration/revalidator.go:26`, `worker/runner.go:99`).

## Migration sebagai fitur domain

Pada banyak proyek, migration hanyalah alat pengembang untuk mengubah skema. Pada Tocatdz, migration adalah data yang dikelola aplikasi untuk pengguna, sehingga ia harus diperlakukan seperti catatan hukum: jelas isinya, jelas versinya, dan tidak dapat diubah diam-diam setelah dipakai.

### Konsep

Sebuah migration memuat SQL up, SQL down atau penanda irreversible beserta alasannya, nomor versi, dan checksum. Prinsip evolusi skema yang berurutan dan dapat dilacak ini berasal dari praktik schema migration, yang menekankan bahwa perubahan skema harus berupa urutan langkah terversi, bukan suntingan bebas pada database hidup. Karena riwayat itu menjadi dasar rollback, isinya harus immutable begitu sudah dieksekusi.

Istilah migration di sini memiliki dua lapis. Lapis pertama adalah migration skema platform sendiri, yaitu berkas `schema/0001` sampai `0005` yang membentuk tabel Tocatdz. Lapis kedua adalah migration milik pengguna, yang dibuat, disetujui, dan dijalankan lewat aplikasi. Keduanya memakai gagasan yang sama, tetapi dijalankan oleh jalur yang berbeda.

### Implementasi di Tocatdz

Alur lapis pertama, dari main ke database:

1. `bootstrap.build` memanggil `postgres.Migrate(ctx, p.pool)` sebelum membuat store, validator, atau handler (`bootstrap/bootstrap.go:60`). Worker terpisah memanggil fungsi yang sama pada `BuildWorker` (`bootstrap/worker.go:61`), sehingga skema dan trigger pelindung sudah ada sebelum job pertama diambil.
2. `Migrate` mengambil `pg_advisory_lock` agar dua instance tidak menerapkan skema bersamaan, membuat tabel `schema_migrations`, lalu menerapkan berkas yang belum tercatat (`postgres/db.go:40-100`).

Alur lapis kedua, dari request sampai worker:

1. Definisi dibuat lewat API dan divalidasi oleh `ValidateDefinition` (`migration/definition.go:58`).
2. Saat diajukan, definisi dibekukan dan checksum-nya disimpan pada change request.
3. Worker mengambil job, lalu `Revalidate` membandingkan checksum yang disetujui dengan definisi saat ini (`migration/revalidator.go:26-52`).
4. Runner menjalankan `UpSQL` atau `DownSQL` dari definisi beku itu (`worker/runner.go:99`).

Tiga lapisan menjaga migration milik pengguna. Pertama, trigger `migrations_protect_definition` menolak perubahan pada definisi yang sudah beku (`postgres/schema/0003_m2_workflow.sql:48-87`). Kedua, trigger `migrations_protect_history` menjaga riwayat migration yang sudah dieksekusi (`postgres/schema/0001_platform.sql:96-117`). Ketiga, indeks unik parsial `migrations_one_pending_idx` menjamin hanya ada satu migration berstatus `pending` untuk setiap database (`postgres/schema/0001_platform.sql:92`).

Indeks unik parsial adalah indeks unik yang hanya berlaku pada baris yang memenuhi sebuah kondisi, di sini `WHERE status = 'pending'`. Dengan kondisi itu, database boleh memiliki banyak migration lama, tetapi hanya satu yang menunggu giliran.

> [!example] Contoh
> Buatan penulis, berdasarkan `postgres/schema/0001_platform.sql:92`.
> Database $D$ sudah memiliki migration `v1` dan `v2` dengan status selesai, serta `v3` berstatus `pending`. Upaya menambahkan `v4` berstatus `pending` untuk $D$ ditolak oleh database dengan pelanggaran keunikan, walaupun aplikasi lupa memeriksanya. Upaya itu tidak mengganggu `v1` dan `v2`, karena keduanya tidak berstatus `pending`.

### Potongan kode algoritma

Algoritma penerapan skema platform (`postgres/db.go:40-100`, disederhanakan):

```go
// 1. satu instance saja yang boleh menerapkan skema
conn.Exec(ctx, "SELECT pg_advisory_lock($1)", int64(schemaLockKey))
defer conn.Exec(context.WithoutCancel(ctx), "SELECT pg_advisory_unlock($1)", int64(schemaLockKey))

// 2. tabel pencatat berkas yang sudah diterapkan
conn.Exec(ctx, `CREATE TABLE IF NOT EXISTS schema_migrations
    (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())`)

names, _ := fs.Glob(schemaFiles, "schema/*.sql")
sort.Strings(names)                                   // 3. urut 0001, 0002, ...
for _, name := range names {
    var exists bool
    conn.QueryRow(ctx, "SELECT EXISTS (SELECT 1 FROM schema_migrations WHERE name = $1)", name).Scan(&exists)
    if exists { continue }                            // 4. lewati yang sudah ada

    tx, _ := conn.Begin(ctx)
    if _, err := tx.Exec(ctx, string(body)); err != nil {   // 5. isi berkas
        _ = tx.Rollback(ctx)
        return fmt.Errorf("apply %s: %w", name, err)
    }
    tx.Exec(ctx, "INSERT INTO schema_migrations (name) VALUES ($1)", name) // 6. catat di transaksi yang sama
    tx.Commit(ctx)
}
```

Logika utamanya ada pada langkah 5 dan 6. Isi berkas dan pencatatannya berada dalam satu transaksi, sehingga tidak mungkin berkas terpasang tetapi tidak tercatat, atau tercatat tetapi tidak terpasang.

Trigger yang menjaga definisi beku (`postgres/schema/0003_m2_workflow.sql:48-53`):

```sql
IF TG_OP = 'DELETE' THEN
    IF OLD.frozen_at IS NOT NULL THEN
        RAISE EXCEPTION 'frozen migration definition is immutable' USING ERRCODE = 'check_violation';
    END IF;
    RETURN OLD;
END IF;
IF OLD.frozen_at IS NULL THEN RETURN NEW; END IF;      -- draft boleh diubah
-- selain itu, kolom definisi yang berubah akan ditolak
```

### Alternatif yang tidak dipilih

Alternatif yang umum adalah memeriksa aturan "satu pending per database" di kode aplikasi sebelum menyisipkan baris. Cara ini rentan terhadap race condition: dua permintaan yang berjalan bersamaan sama-sama lolos pemeriksaan, lalu keduanya menyisipkan. Indeks unik memindahkan penjagaan ke tempat yang melihat semua penulisan.

Untuk migration skema platform, alternatifnya adalah pustaka migrasi pihak ketiga yang mencatat versi dan checksum berkas. Tocatdz memakai pencatat sederhana berdasarkan nama berkas. Konsekuensinya, berkas lama yang diedit setelah diterapkan tidak terdeteksi, karena `postgres.Migrate` tidak menghitung checksum. Paket `platformdb.Migrate` memiliki deteksi semacam itu (`platformdb/migrate.go:59`, `:113`), tetapi tidak dipanggil dari kode non-test, sehingga ia perlu dijelaskan sebagai batasan yang diketahui.

### Risiko jika salah

Bila definisi beku dapat diubah, rollback dapat menjalankan SQL yang berbeda dari yang pernah disetujui dan dijalankan. Bila riwayat dapat ditimpa, audit trail kehilangan nilai pembuktiannya.

## Transaksi dan ACID

Setelah migration terdefinisi, pertanyaan berikutnya adalah bagaimana ia dijalankan tanpa meninggalkan database pada keadaan setengah jadi.

### Konsep

Transaksi adalah satu unit kerja yang berlaku seluruhnya atau tidak sama sekali. Properti ACID menjelaskan jaminannya: atomicity, consistency, isolation, dan durability, sebagaimana dirumuskan Härder dan Reuter (1983). Pada PostgreSQL, perintah `BEGIN` hingga `COMMIT` membentuk transaksi, sedangkan `ROLLBACK` membatalkan semua perubahan di dalamnya.

Pada Tocatdz ada dua database yang terlibat, yaitu database platform dan database target. Keduanya tidak dapat berbagi satu transaksi. Karena itu jaminan ACID berlaku per database, dan penghubung di antara keduanya adalah bukti berupa receipt.

### Implementasi di Tocatdz

Alur dari main ke commit di target:

1. `bootstrap.build` membuat `NewTargets` dan `NewRouter`, yaitu pintu satu-satunya ke database target (`bootstrap/bootstrap.go:105-114`).
2. Worker memegang lock database lewat `WithDatabaseLock`, lalu memanggil `ModeRunner.Run`, yang memilih runner menurut mode definisi (`worker/worker.go:218`, `worker/batch_runner.go:499`).
3. `NormalRunner.Run` membuka transaksi lewat `target.Begin`. Fungsi itu menjalankan `SET LOCAL statement_timeout` dan `SET LOCAL lock_timeout` agar transaksi terbatas waktu (`worker/runner.go:99`, `postgres/targets.go:477-495`).
4. Runner menjalankan SQL, menulis receipt, lalu commit. Jika SQL atau receipt gagal, runner memanggil rollback (`worker/runner.go:119-143`).
5. Bila commit gagal dikonfirmasi, hasilnya `uncertain`. Setelah commit sukses, worker mencatat hasilnya di platform lewat `CompleteCommitted`, yaitu transaksi kedua di database yang berbeda (`worker/worker.go:322`, `postgres/m2_worker_store.go:261`).

Pada mode batch, setiap batch memakai transaksi sendiri (`worker/batch_runner.go:242-293`). Konsekuensinya, migration batch tidak atomic secara keseluruhan; yang atomic adalah tiap batch. Itulah alasan mode batch memerlukan checkpoint dan kompensasi, yang dibahas pada materi Asinkron dan Konkurensi.

> [!warning] Miskonsepsi umum
> Buatan penulis.
> Keyakinan yang keliru: "Karena memakai transaksi, hasil migration pasti jelas." Pernyataan yang benar: commit dapat gagal dikonfirmasi, misalnya koneksi putus tepat setelah `COMMIT` dikirim, sehingga pemanggil tidak tahu apakah perubahan berlaku. Runner Tocatdz menangani kasus ini dengan status `uncertain` (`worker/runner.go:119-143`), bukan dengan menebak.

### Potongan kode algoritma

Eksekusi normal (`worker/runner.go:99-143`, disederhanakan):

```go
// sudah pernah commit? receipt membuktikannya, jangan jalankan ulang
if prior, err := r.reconcile(ctx, plan, target, sql, started); err != nil || prior.Status != migration.JobFailed {
    return prior, err
}
tx, _ := target.Begin(ctx)                 // SET LOCAL statement_timeout, lock_timeout
if err := tx.Execute(ctx, sql); err != nil {
    return rollback(classify(err))         // SQL gagal: batalkan, tidak masuk history
}
if err := tx.WriteReceipt(ctx, migration.Receipt{Key: key}); err != nil {
    return rollback(failed(migration.JobErrorConnection, "cannot write execution receipt", "", true))
}
if err := tx.Commit(ctx); err != nil {
    // hasil commit tidak pasti; hanya receipt yang dapat membuktikan
    return uncertain("commit outcome unknown"), migration.ErrExecutionUncertain
}
```

Penulisan batch pada transaksi sendiri (`worker/batch_runner.go:242-293`):

```go
tx, _ := job.target.BeginBatch(ctx)
keys, err := tx.UpdateKeys(ctx, statement, args...)      // UPDATE ... RETURNING key
if err != nil { return rollback(classify(err)) }         // hanya batch ini yang batal
checkpoint := build(keys)
if err := tx.WriteCheckpoint(ctx, checkpoint); err != nil { return rollback(...) }  // sebelum commit
if err := tx.Commit(ctx); err != nil {
    return ..., uncertain("batch commit outcome unknown")
}
```

Pemetaan ke ACID:

| Properti | Penjamin pada potongan kode |
| --- | --- |
| Atomicity | `Execute`, `WriteReceipt`, dan `Commit` berada dalam satu transaksi |
| Consistency | Constraint dan trigger menolak keadaan tidak sah |
| Isolation | `pg_advisory_lock` per database target dan `FOR UPDATE` pada baris alur kerja |
| Durability | Setelah `Commit` sukses, receipt menjadi bukti yang bertahan |

### Alternatif yang tidak dipilih

Satu transaksi raksasa untuk seluruh migration batch memberi atomicity penuh, tetapi menahan lock lama dan membuat rollback sangat mahal untuk tabel besar. Tocatdz memilih transaksi per batch dengan kompensasi sebagai penggantinya.

Untuk dua database yang tidak dapat berbagi transaksi, alternatif klasiknya adalah two-phase commit. Cara itu menuntut dukungan kedua database dan menambah titik gagal. Tocatdz memakai receipt: commit di target dibuktikan oleh baris receipt, lalu platform mencatatnya, dan selisih di antaranya diselesaikan oleh rekonsiliasi.

### Risiko jika salah

Tanpa transaksi, kegagalan di tengah SQL dapat meninggalkan skema setengah berubah. Tanpa menaruh receipt di transaksi yang sama, sistem tidak dapat membuktikan apakah SQL pernah berlaku.

## Invariant di level database

Aturan bisnis yang penting sebaiknya tidak bergantung pada kehati-hatian setiap pemanggil.

### Konsep

Invariant adalah kondisi yang harus selalu benar bagi data. Database relasional menyediakan mekanisme untuk memaksakannya, yaitu constraint `CHECK`, `UNIQUE`, kunci asing, indeks unik parsial, dan trigger. Dokumentasi PostgreSQL menjelaskan bahwa constraint diperiksa oleh database pada setiap penulisan, apa pun sumbernya.

### Implementasi di Tocatdz

Alur dari main ke invariant:

1. `postgres.Migrate` menerapkan `0003` dan `0005` saat startup, sehingga constraint dan trigger sudah aktif sebelum request pertama (`bootstrap/bootstrap.go:60`).
2. Semua penulisan setelah itu melewati invariant tersebut. Penulisan oleh API lewat `EnqueueApproved` (`postgres/m2_workflow.go:295`), penulisan oleh worker lewat `ClaimJob`, `StartRunning`, dan `CompleteCommitted` (`postgres/m2_worker_store.go:143`, `:206`, `:261`), dan akses langsung oleh operator, semuanya diperiksa oleh database.
3. Pelanggaran dipetakan ke galat domain oleh `mapError`: kode `23505` (keunikan) dan `40001` menjadi konflik, sedangkan `23503` dan `23514` menjadi masukan tidak valid (`postgres/db.go`).

Tocatdz memakai beberapa bentuk invariant sekaligus. Indeks unik parsial `change_requests_one_open_idx` menjamin hanya ada satu change request terbuka untuk setiap database (`postgres/schema/0003_m2_workflow.sql:134`). Tabel riwayat `executions` bersifat append-only melalui trigger `executions_append_only` (`postgres/schema/0003_m2_workflow.sql:377`). Tabel `attempt_*` dijaga trigger yang menolak perubahan, penghapusan, dan `TRUNCATE` (`postgres/schema/0005_attempt_history.sql:55-77`). Constraint `migrations_reversibility_check` menjamin sebuah migration jelas statusnya, reversible atau irreversible (`postgres/schema/0003_m2_workflow.sql:23`).

Pola ini menghasilkan jaminan yang tidak dapat dilewati oleh bug aplikasi. Walaupun ada jalur kode yang lupa memeriksa, database menolak penulisannya.

> [!example] Contoh
> Buatan penulis, berdasarkan `postgres/schema/0005_attempt_history.sql:55-77`.
> Sebuah skrip pemeliharaan menjalankan `UPDATE` pada tabel `attempt_*` untuk "merapikan" catatan kegagalan lama. Trigger append-only menolak pernyataan itu dengan error, sehingga catatan kegagalan tetap utuh sebagai bukti audit.

### Potongan kode algoritma

Empat bentuk invariant pada skema platform:

```sql
-- 1. CHECK: irreversible wajib beralasan, reversible wajib punya SQL down
ADD CONSTRAINT migrations_reversibility_check CHECK (
  (irreversible AND down_sql IS NULL AND btrim(irreversible_reason) <> '') OR
  (NOT irreversible AND down_sql IS NOT NULL AND btrim(down_sql) <> '' AND irreversible_reason = '')
);

-- 2. indeks unik parsial: satu change request terbuka per database
CREATE UNIQUE INDEX change_requests_one_open_idx ON change_requests (database_id)
  WHERE status IN ('pending_review','approved','queued','running','uncertain');

-- 3. trigger: riwayat hanya boleh ditambah
CREATE FUNCTION executions_append_only() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  RAISE EXCEPTION 'migration history is append-only' USING ERRCODE = 'check_violation';
END; $$;
CREATE TRIGGER executions_append_only BEFORE UPDATE OR DELETE ON executions
  FOR EACH ROW EXECUTE FUNCTION executions_append_only();
CREATE TRIGGER executions_no_truncate BEFORE TRUNCATE ON executions
  FOR EACH STATEMENT EXECUTE FUNCTION executions_append_only();
```

Pada pengujian langsung ke PostgreSQL, `UPDATE executions SET actor='x'` ditolak dengan `migration history is append-only`, `UPDATE` pada definisi beku ditolak dengan `frozen migration definition is immutable`, dan `DELETE` pada `job_attempts` ditolak dengan `finished attempt is immutable`. Jumlah baris `executions` dan `job_attempts` tidak berubah setelah percobaan itu.

### Alternatif yang tidak dipilih

Alternatifnya adalah validasi di service saja. Cara ini lebih mudah diuji dan lebih fleksibel, tetapi hanya melindungi jalur yang melewati service. Tocatdz memakai keduanya: service untuk pesan galat yang jelas, database sebagai jaring pengaman.

### Risiko jika salah

Tanpa invariant di database, jalur akses baru seperti skrip, migrasi data, atau fitur yang ditambah kemudian dapat melanggar aturan tanpa disadari. Kerusakan semacam ini biasanya baru terlihat ketika data sudah tidak dapat diperbaiki dengan mudah.

## Connection pool

Setiap request web memerlukan koneksi ke database, padahal membuka koneksi baru itu mahal.

### Konsep

Connection pool menyimpan sekumpulan koneksi terbuka yang dipakai bergantian oleh banyak request. Biaya yang dihindari mencakup jabat tangan jaringan, autentikasi, dan inisialisasi sesi pada setiap request. Ukuran pool juga membatasi beban bagi database, sebagaimana dibahas pada panduan ukuran pool HikariCP: pool yang terlalu besar justru memperlambat database karena rebutan sumber daya.

### Implementasi di Tocatdz

Ada dua jenis pool, dan keduanya dibuat pada jalur main ke worker.

Alur untuk pool platform:

1. `bootstrap.Build` memanggil `postgres.Open(ctx, cfg.DatabaseURL)` (`bootstrap/bootstrap.go:47`), yang meneruskan ke `platformdb.Open` (`postgres/db.go:31`).
2. Pool dikonfigurasi dengan `MaxConns = 10` dan penanda `application_name = tocatdz-platform` (`platformdb/pool.go:52`).
3. Pool yang sama diberikan ke `NewStore`, `NewM2Store`, dan `NewTargets`. Worker memakainya saat `ClaimJob` dan `CompleteCommitted`.

Alur untuk pool target:

1. Pool target tidak dibuat saat startup. `Targets.pool` membuatnya pada pemakaian pertama untuk satu database dan menyimpannya dalam peta yang dilindungi mutex (`postgres/targets.go:95-134`).
2. Pada pembuatan, DSN dibaca dari `managed_databases.dsn_ciphertext`, didekripsi oleh `SecretBox`, lalu dikonfigurasi dengan `MaxConns = 4` (`postgres/targets.go:26`, `:58`).
3. Hook `AfterConnect` menolak target yang ternyata database platform sendiri dan memastikan target sudah siap (`postgres/targets.go:116-127`).
4. `WithDatabaseLock` mengambil satu koneksi khusus dari pool ini dan memegangnya selama job (`postgres/targets.go:440-458`).

Statistik kedua pool diekspos sebagai metrik Prometheus: jumlah koneksi menurut state, total waktu menunggu koneksi, dan jumlah pengambilan koneksi (`observability/metrics/metrics.go:63-65`, didaftarkan lewat `WatchPool` pada `bootstrap/worker.go:94-95`). Menurut dokumen konsep, stress test menunjukkan latensi baca naik hampir linear saat beban naik pada satu mesin, yang konsisten dengan antrean menunggu koneksi.

### Potongan kode algoritma

Pembuatan pool target secara malas (`postgres/targets.go:95-134`, disederhanakan):

```go
func (t *Targets) pool(ctx context.Context, id security.ID) (*pgxpool.Pool, error) {
    t.mu.Lock(); defer t.mu.Unlock()
    if pool, ok := t.pools[id]; ok { return pool, nil }        // pakai ulang

    t.platform.QueryRow(ctx, "SELECT dsn_ciphertext FROM managed_databases WHERE id = $1", string(id)).Scan(&sealed)
    dsn, _ := t.box.Open(id, sealed)                            // dekripsi AES-GCM hanya di sini
    cfg, _ := targetConfig(dsn)                                 // MaxConns = 4, application_name = tocatdz-target
    cfg.AfterConnect = func(ctx context.Context, conn *pgx.Conn) error {
        same, err := sameDatabase(ctx, conn, platform.Conn())
        if err != nil || same { return security.ErrTargetNotReady }   // jangan migrasi diri sendiri
        return targetReady(ctx, conn, t.box)
    }
    pool, _ := pgxpool.NewWithConfig(context.WithoutCancel(ctx), cfg)
    t.pools[id] = pool
    return pool, nil
}
```

Logika utamanya: mutex mencegah dua request bersamaan membuat dua pool untuk database yang sama, dan DSN hanya terbuka di memori pada saat pool dibuat.

### Alternatif yang tidak dipilih

Membuka satu koneksi per request paling sederhana, tetapi boros dan tidak tahan beban. Satu koneksi bersama untuk semua request menghilangkan biaya pembukaan, tetapi menyerialkan seluruh query. Membuat semua pool target saat startup menghemat latensi pertama, tetapi membuka koneksi ke database yang mungkin tidak pernah dipakai.

### Risiko jika salah

Pool terlalu kecil membuat request menunggu lama. Pool terlalu besar membebani database dengan koneksi yang bersaing. Pool yang tidak diukur membuat kedua masalah itu sulit dikenali, sehingga metrik pool menjadi bagian dari desain, bukan tambahan.

## SQL injection dan validasi SQL pengguna

Tocatdz menghadapi dua jenis SQL yang sangat berbeda: SQL milik aplikasi dan SQL milik pengguna.

### Konsep

SQL injection terjadi ketika data yang tidak tepercaya diperlakukan sebagai bagian dari perintah SQL. Cara pencegahan utama menurut OWASP adalah query berparameter, yang memisahkan struktur perintah dari nilainya. Parameter hanya melindungi nilai. Nama objek seperti tabel dan kolom tidak dapat diparameterkan, sehingga harus dicocokkan dengan katalog lalu di-quote. Selain itu, produk ini justru menjalankan SQL yang ditulis pengguna, sehingga SQL itu harus diurai dan dibatasi.

### Implementasi di Tocatdz

Ada empat titik masuk, dan tiap titik memiliki pertahanannya sendiri.

1. Nilai. Permintaan internal memakai parameter bernomor seperti `$1`, misalnya pada penguncian job berdasarkan lease dan pencarian akun (`postgres/m2_worker_store.go:105`, `postgres/security_store.go:68`). Bagian yang disambung dengan `+` hanya daftar kolom konstan di kode.
2. Identifier dari URL. Nama schema dan tabel pada API explorer wajib ada di katalog (`relation()`), lalu di-quote oleh `QuoteIdentifier` (`postgres/targets.go:300-330`, `explorer/input.go:20-26`).
3. Identifier pada konfigurasi batch. Tabel dan kolom kunci di-quote dengan `pgx.Identifier.Sanitize()`, dan kolom kunci wajib berupa integer unik non-null menurut katalog target (`worker/batch_runner.go:50-82`).
4. SQL milik pengguna. Teks diurai oleh parser PostgreSQL asli melalui pg_query, yaitu `pgquery.ParseToJSON` (`migration/validator.go:86`). Validator menelusuri pohon sintaks, menolak perintah transaksi, `CONCURRENTLY`, statement di luar daftar yang diizinkan, fungsi di luar daftar, dan skema internal (`migration/validator.go:222-335`).

Alur dari main ke worker untuk SQL milik pengguna:

1. `bootstrap.build` membuat satu `NewPostgreSQLValidator` dan menyuntikkannya ke layanan plan dan schema diff (`bootstrap/bootstrap.go:136`, `:157`).
2. Saat definisi dibuat dan saat diajukan, `ValidateDefinition` dipanggil (`migration/definition.go:58`, `migration/workflow_service.go:167`).
3. Saat worker mengklaim job, `Revalidate` memanggil `ValidateDefinition` sekali lagi atas byte yang disetujui, dan membandingkan checksum (`migration/revalidator.go:45`, `:72`).
4. Runner hanya menjalankan SQL dari rencana yang lolos revalidasi (`worker/runner.go:99`).

Menolak perintah transaksi penting karena runner sudah membungkus SQL dalam transaksinya sendiri. Bila SQL pengguna dapat menjalankan `COMMIT` atau `BEGIN`, ia dapat memecah batas transaksi dan membuat receipt tidak lagi sahih. `CONCURRENTLY` ditolak karena perintah semacam itu tidak boleh berjalan di dalam transaksi.

> [!example] Contoh
> Buatan penulis, berdasarkan `migration/validator.go:273`.
> Pengguna mengirim `COMMIT; DROP TABLE users;` sebagai migration. Parser mengurai teks menjadi dua pernyataan. Pernyataan pertama berjenis `TransactionStmt`, sehingga validator menolak seluruh migration sebelum ada baris SQL yang dijalankan.

Pada pengujian langsung, 11 SQL berbahaya ditolak dengan status 422, termasuk `COMMIT; DROP`, `COPY ... TO PROGRAM`, `pg_read_file`, `CREATE ROLE ... SUPERUSER`, dan `ALTER SYSTEM`. Satu serangan lewat nama tabel batch dan satu lewat nama kolom kunci lolos pemeriksaan bentuk saat dibuat, tetapi ditolak runner saat eksekusi dengan pesan `batch key must be a unique, non-null integer column`, dan tabel lain tetap utuh.

### Potongan kode algoritma

Pembatas statement dan fungsi (`migration/validator.go:222-241`, `:251-335`, disederhanakan):

```go
var allowedStatements = map[string]bool{
    "CreateStmt": true, "AlterTableStmt": true, "IndexStmt": true, "DropStmt": true,
    "InsertStmt": true, "UpdateStmt": true, "DeleteStmt": true, "SelectStmt": true, /* ... */
}

func checkAST(ctx context.Context, value any, depth int) error {
    // untuk setiap simpul pada pohon sintaks
    if kind == "TransactionStmt"                         { return SQLRejection("transaction") }   // COMMIT; DROP ...
    if strings.HasSuffix(kind, "Stmt") && !allowedStatements[kind] { return SQLRejection("unsupported") } // COPY, DO, CREATE ROLE
    if concurrent                                        { return SQLRejection("concurrent") }
    if protected(schema)                                 { return SQLRejection("protected") }     // tocatdz_internal, pg_*
    if kind == "FuncCall" && !(pg_catalog.fungsi_diizinkan) { return SQLRejection("function") }   // pg_read_file
    // lalu telusuri anak-anaknya secara rekursif
}
```

Fragmen `SET` pada mode batch digabung ke `UPDATE`, jadi bagian ini paling rawan. Algoritmanya membungkus fragmen, lalu membandingkan bentuk pohon (`migration/definition.go:125-160`, disederhanakan):

```go
prefix := "UPDATE " + quote(batch.Schema) + "." + quote(batch.Table) + " SET "
const filter = " WHERE TRUE"
statements, err := validator.parse(ctx, security.NewSecret(prefix+sql.Reveal()+filter))
if len(statements) != 1 { return security.ErrInvalidInput }     // tidak boleh ada statement tambahan
// pohon harus persis satu UPDATE dengan WHERE TRUE; komentar atau klausa sisipan mengubah bentuknya
for _, entry := range targets {
    if name == batch.KeyColumn || !scalarBatchExpression(target["val"]) { return security.ErrInvalidInput }
}
```

Logika utamanya: teks pengguna tidak dipercaya, bentuk pohon sintaksnya yang diperiksa. Penyisipan `; DROP ...` atau komentar `--` mengubah bentuk pohon, sehingga terdeteksi tanpa daftar kata terlarang.

### Alternatif yang tidak dipilih

Alternatif yang rapuh adalah menyaring teks dengan ekspresi reguler atau daftar kata terlarang. Cara itu mudah dikelabui oleh komentar, huruf besar kecil, dollar quoting, atau pemisahan kata. Parser asli menafsirkan SQL persis seperti PostgreSQL, sehingga tidak ada ruang perbedaan tafsir. Alternatif lain adalah memberi pengguna antarmuka deklaratif seperti "tambah kolom", yang aman tetapi tidak dapat mengungkapkan migration data bebas.

### Risiko jika salah

Validator yang longgar membuat SQL pengguna dapat merusak jaminan transaksi dan receipt. Validator yang salah membaca SQL membuka celah yang tidak terlihat oleh uji sederhana. Karena itu validator dilapisi hak akses minimum pada konsep berikutnya.

## Prinsip hak akses minimum pada target

Platform harus berhati-hati karena ia menyentuh database yang bukan miliknya.

### Konsep

Prinsip hak akses minimum (least privilege) menyatakan bahwa setiap subjek hanya diberi hak yang benar-benar diperlukan. Prinsip ini dirumuskan Saltzer dan Schroeder (1975) dan tetap menjadi dasar desain sistem aman. Dampaknya, bila satu komponen dibobol atau salah, kerusakan terbatas pada hak yang ia punya.

### Implementasi di Tocatdz

Alur dari main ke role target:

1. Penyiapan target dijalankan oleh perintah `cmd/seed` atau `cmd/target-init`, yang memanggil `PrepareManagedTarget` (`cmd/seed/main.go:123`, `cmd/target-init/main.go:67`). Fungsi itu lebih dulu menolak target yang sama dengan database platform (`postgres/receipt.go:66-88`), lalu `prepareTarget` memakai DSN admin untuk membuat dua role: role runtime berhak login dan role pemilik tidak berhak login (`postgres/receipt.go:92`).
2. `prepareTarget` mengembalikan DSN role runtime, dan DSN itulah yang disegel oleh `SecretBox` lalu disimpan sebagai `dsn_ciphertext`. DSN admin hanya dipakai saat penyiapan, dan README menyebut akun superuser tidak dipakai menjalankan migration.
3. `bootstrap.build` membuat `NewSecretBox` dan `NewTargets` (`bootstrap/bootstrap.go:101`, `:105`).
4. Worker membuka pool target dengan DSN runtime hasil dekripsi (`postgres/targets.go:95-134`), lalu menjalankan SQL migration sebagai role runtime di dalam `WithDatabaseLock`.
5. Receipt hanya dapat ditulis melalui fungsi `write_receipt` yang berstatus `SECURITY DEFINER` dan memverifikasi bukti HMAC.

Menurut README proyek (langkah 3), superuser target tidak dipakai menjalankan migration. Tabel receipt dan checkpoint berada di skema `tocatdz_internal` yang dimiliki role `NOLOGIN`, sehingga SQL migration tidak dapat memalsukan bukti eksekusi. Role pemilik dibuat dengan `NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS NOINHERIT` (`postgres/receipt.go:157`).

Pengujian langsung sebagai role runtime memperlihatkan batasnya: membaca `receipt_keys` ditolak dengan `permission denied`, menulis receipt langsung ditolak, memanggil `write_receipt` dengan bukti palsu ditolak dengan `invalid receipt proof`, menghapus skema `tocatdz_internal` ditolak dengan `must be owner of schema`, dan `CREATE ROLE ... SUPERUSER` ditolak. Hak yang memang diberikan, yaitu `CREATE TABLE` di skema `public`, tetap berhasil.

### Potongan kode algoritma

Pembuatan dua role dan hak minimumnya (`postgres/receipt.go:150-162`, disederhanakan):

```sql
CREATE ROLE <runtime> LOGIN   NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS NOINHERIT PASSWORD '...';
CREATE ROLE <owner>   NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS NOINHERIT;

GRANT CONNECT, CREATE      ON DATABASE <db>   TO <runtime>;
GRANT USAGE,   CREATE      ON SCHEMA public   TO <runtime>;       -- hanya ruang kerja yang memang perlu
CREATE SCHEMA tocatdz_internal AUTHORIZATION <owner>;             -- receipt milik role yang tidak dapat login
```

Penulisan receipt yang hanya dapat lewat fungsi berbukti (`postgres/receipt.go:195-204`, disederhanakan):

```sql
CREATE FUNCTION tocatdz_internal.write_receipt(d uuid, m uuid, e uuid, v bigint, c bytea, p bytea)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = pg_catalog, tocatdz_internal, pg_temp AS $body$
BEGIN
  SELECT key INTO STRICT secret FROM tocatdz_internal.receipt_keys WHERE singleton;
  expected := tocatdz_internal.hmac(convert_to(concat_ws('|','tocatdz/receipt/v1',d,m,e,v,encode(c,'hex')),'UTF8'), secret, 'sha256');
  IF p <> expected THEN RAISE EXCEPTION 'invalid receipt proof' USING ERRCODE = '42501'; END IF;
  INSERT INTO tocatdz_internal.migration_receipts(...) VALUES (...);
END $body$;
```

Logika utamanya: SQL pengguna berjalan sebagai role runtime, yang tidak punya hak atas `receipt_keys` maupun `migration_receipts`. Hanya kode worker yang mengetahui kunci HMAC untuk membuat bukti yang sah, sehingga bukti sudah commit tidak dapat dipalsukan dari dalam SQL migration.

### Alternatif yang tidak dipilih

Menjalankan migration dengan superuser target paling mudah, karena semua perintah pasti berhasil. Namun, SQL pengguna lalu dapat mengubah receipt, mengambil alih role, atau membaca data di luar cakupan. Alternatif lain adalah satu role biasa tanpa pemisahan pemilik, yang lebih sederhana tetapi membuat receipt dapat disentuh oleh SQL pengguna.

### Risiko jika salah

Bila migration berjalan sebagai superuser, validator SQL menjadi satu-satunya pertahanan, dan satu kelemahan pada validator berarti kompromi penuh atas database target. Bila receipt dapat dipalsukan, mekanisme idempotency kehilangan dasarnya.

Dengan data yang terlindungi di sisi database, pertanyaan berikutnya adalah bagaimana pekerjaan itu dijalankan secara asinkron dan aman dari kegagalan di tengah jalan. Materi Asinkron dan Konkurensi membahasnya.
