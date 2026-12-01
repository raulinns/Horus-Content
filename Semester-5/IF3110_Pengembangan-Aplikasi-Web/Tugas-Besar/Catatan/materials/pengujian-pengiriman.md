---
title: Pengujian dan Pengiriman
---

## Gambaran besar

Kode yang benar pada mesin pengembang belum tentu benar ketika dikirim, dibebani, atau diserang. Karena itu kelompok terakhir membahas bagaimana Tocatdz dibuktikan dan diantarkan: unit dan integration test, test double, pengujian end-to-end, stress test, analisis statis, kontainerisasi, dan integrasi berkelanjutan. Setiap konsep menjawab satu jenis risiko yang tidak ditangkap oleh yang lain.

Materi ini membagi kedalaman pembahasan menurut pemilik bagian. Tiga konsep yang dikerjakan pada lane database, queue, worker, dan integrator, yaitu integration test pada database nyata, kontainerisasi, dan integrasi berkelanjutan, dibahas lengkap sampai implementasi, potongan kode, dan alternatif. Konsep lainnya, yaitu test double, pengujian end-to-end, stress test dengan k6, dan analisis statis dengan CodeQL, dikerjakan pada lane lain sehingga dibahas sampai konsepnya saja.

## Unit test dibanding integration test

### Konsep

Test pyramid menyarankan banyak unit test yang cepat, lebih sedikit integration test, dan sedikit test end-to-end (Fowler; Vocke). Unit test memeriksa satu bagian secara terisolasi. Integration test memeriksa kerja sama bagian dengan dependensi nyata, misalnya database.

### Implementasi di Tocatdz

Unit test memakai fake dan berjalan tanpa database. Integration test memakai PostgreSQL nyata, dan alurnya mengikuti jalur yang sama dengan aplikasi, hanya dimulai dari test, bukan dari `main`.

1. Test memanggil `pgtest.Database(t, "TEST_DATABASE_URL")`. Fungsi itu melewati test bila variabel kosong, lalu membuat database baru dengan nama acak `tocatdz_foundation_<hex>` dan menghapusnya, beserta role `tocatdz_exec_*` dan `tocatdz_receipts_*`, saat test selesai (`testutil/pgtest/database.go:17-64`).
2. Test membuka pool dan memanggil `postgres.Migrate`, yaitu fungsi yang sama dengan yang dipanggil `bootstrap.build` (`bootstrap/bootstrap.go:60`). Dengan begitu trigger dan indeks produksi ikut teruji.
3. Test merakit `M2Store`, target, dan worker, lalu menjalankan siklus job yang sama dengan produksi, yaitu `ClaimJob`, `Revalidate`, runner, dan `CompleteCommitted`. Contohnya `TestM2WorkerAppliesRollsBackAndForwards`, `TestM2WorkerSQLFailureRollsBackWithoutHistory`, `TestM2WorkerRevalidationFailureDispatchesNoSQL`, `TestM2WorkerClaimIsExclusive`, dan `TestM2WorkerRecoveryCompletesFromReceiptWithoutDoubleCommit` (`postgres/m2_worker_integration_test.go:174`, `:233`, `:265`, `:355`, `:277`).
4. Pada sesi verifikasi, `go test ./... -count=1` dengan `TEST_DATABASE_URL` lulus di semua paket (paket `postgres` memakan sekitar 120 detik), sedangkan uji MySQL dilewati karena `TEST_MYSQL_TARGET_DSN` tidak diset. Dokumen konsep mencatat 109 berkas `_test.go` Go dan 62 berkas uji frontend.

### Potongan kode algoritma

Database terisolasi per test (`testutil/pgtest/database.go:17-64`, disederhanakan):

```go
func Database(t *testing.T, environment string) string {
    raw := os.Getenv(environment)
    if raw == "" { t.Skip(environment + " is not configured") }          // tanpa DSN, test dilewati
    name := "tocatdz_foundation_" + hex.EncodeToString(randomSuffix)      // nama acak per test
    conn, _ := pgx.Connect(ctx, raw)
    conn.Exec(ctx, "CREATE DATABASE "+pgx.Identifier{name}.Sanitize())    // identifier di-quote
    t.Cleanup(func() {
        conn.QueryRow(ctx, "SELECT oid FROM pg_database WHERE datname=$1", name).Scan(&oid)
        conn.Exec(ctx, "DROP DATABASE IF EXISTS "+pgx.Identifier{name}.Sanitize()+" WITH (FORCE)")
        for _, prefix := range []string{"tocatdz_exec_", "tocatdz_receipts_"} {      // role per database ikut dibersihkan
            conn.Exec(ctx, "DROP ROLE IF EXISTS "+pgx.Identifier{prefix + strconv.FormatUint(uint64(oid), 10)}.Sanitize())
        }
    })
    return urlWithDatabase(raw, name)
}
```

Logika utamanya: setiap test mendapat database sendiri, sehingga test dapat berjalan tanpa saling memengaruhi, dan pembersihan role mengikuti aturan penamaan role yang memakai `oid` database.

### Alternatif yang tidak dipilih

Hanya unit test dengan mock database tidak menangkap kesalahan SQL, trigger, atau constraint. Hanya integration test lambat dan sulit menunjuk penyebab. Alternatif lain adalah satu database uji bersama untuk semua test, yang lebih cepat tetapi membuat test saling bergantung pada data dan urutan.

### Risiko jika salah

Banyak invariant Tocatdz hidup di trigger dan indeks. Unit test dengan fake tidak melihatnya, sehingga integration test pada database nyata wajib.

## Test double dan injeksi dependensi

### Konsep

Test double menggantikan dependensi dengan pengganti terkendali, seperti fake dan stub (Fowler, Test Double). Injeksi dependensi memungkinkan penggantian itu karena dependensi diberikan dari luar. Contohnya, jam dan sumber acak diberikan sebagai parameter, sehingga uji dapat memberi nilai tetap.

## Pengujian end-to-end

### Konsep

Uji end-to-end menjalankan sistem lengkap lewat antarmukanya seperti pengguna. Playwright mengotomasi browser pada beberapa profil perangkat. Uji jenis ini paling mahal dan paling lambat, tetapi satu-satunya yang menangkap kegagalan integrasi antara frontend dan API.

## Load dan stress testing dengan k6

### Konsep

Stress test menaikkan beban sampai melewati kapasitas normal untuk menemukan titik patah dan perilaku saat gagal. k6 menjalankan skenario beban dari skrip dan mengevaluasi ambang (threshold). Keberhasilan pekerjaan asinkron perlu dihitung dari status akhirnya, bukan dari respons penerimaan.

## SAST dengan CodeQL

### Konsep

Static Application Security Testing (SAST) menganalisis kode tanpa menjalankannya untuk menemukan pola kerentanan. CodeQL memperlakukan kode sebagai basis data yang dapat dikueri, dan suite `security-extended` menambah kueri keamanan. Hasil bersih tidak menjamin aplikasi aman, karena analisis statis tidak menangkap cacat logika maupun masalah konfigurasi.

## Kontainerisasi

### Konsep

Kontainer mengemas aplikasi dan dependensinya agar berjalan sama di mana pun. Build bertahap (multi-stage) memisahkan lingkungan build dari image akhir yang kecil, dan menjalankan sebagai pengguna non-root mengurangi dampak kompromi.

### Implementasi di Tocatdz

Alur dari image sampai proses `main`:

1. Tahap pertama `web` (Node 22) menjalankan `npm ci` lalu `npm run build:embed`, yang menyalin hasil build SPA ke `src/internal/spa/dist`. Direktori itu yang ditanam ke binary Go lewat `go:embed` (`Dockerfile:1-7`, `spa/spa.go:19-20`).
2. Tahap kedua `build` (Go) mengunduh modul, menyalin hasil SPA, lalu membangun empat binary dengan `CGO_ENABLED=0 go build -trimpath`: `server`, `worker`, `seed`, dan `keygen` (`Dockerfile:9-18`).
3. Tahap akhir memakai Alpine, membuat pengguna `app` dengan UID 10001, menyalin keempat binary ke `/usr/local/bin`, lalu `USER app` dan `CMD ["server"]` (`Dockerfile:20-25`).
4. `docker-compose.yml` memakai satu image yang sama untuk dua layanan dengan perintah berbeda: `command: ["server"]` memulai `cmd/server/main.go`, sedangkan `command: ["worker"]` memulai `cmd/worker/main.go` (`docker-compose.yml:20-22`, `:39-41`).
5. Layanan `postgres` memiliki `healthcheck` berbasis `pg_isready`, dan `server` serta `worker` memakai `depends_on` dengan `condition: service_healthy`. Worker juga menunggu `server` dimulai agar skema platform sudah diterapkan (`docker-compose.yml:15-18`, `:35-37`, `:52-56`).
6. Profil `observability` menambah Collector, Prometheus, Loki, Tempo, dan Grafana hanya bila diminta (`docker-compose.yml`, bagian `otel-collector` sampai `grafana`).

### Potongan kode algoritma

Build bertahap (`Dockerfile`, disederhanakan):

```dockerfile
FROM node:22-alpine AS web                      # tahap 1: bangun SPA
RUN npm ci && npm run build:embed

FROM golang:1.27-alpine AS build                # tahap 2: bangun binary tanpa cgo
COPY --from=web /app/src/internal/spa/dist ./internal/spa/dist
RUN CGO_ENABLED=0 go build -trimpath -o /out/server ./cmd/server \
 && CGO_ENABLED=0 go build -trimpath -o /out/worker ./cmd/worker

FROM alpine:3.22                                # tahap akhir: image kecil tanpa kompiler
RUN adduser -D -u 10001 app
COPY --from=build /out/ /usr/local/bin/
USER app                                        # tidak berjalan sebagai root
CMD ["server"]
```

Urutan start pada Compose (`docker-compose.yml`, disederhanakan):

```yaml
postgres:
  healthcheck:
    test: ["CMD-SHELL", "pg_isready -U app -d platform"]
    interval: 5s
    retries: 10
server:
  command: ["server"]
  depends_on: { postgres: { condition: service_healthy } }
worker:
  command: ["worker"]
  depends_on:
    postgres: { condition: service_healthy }
    server:   { condition: service_started }     # server menerapkan skema lebih dulu
```

Logika utamanya: satu image membawa semua binary, dan perintah yang berbeda memilih peran. Compose mengatur urutan start berdasarkan kesehatan database, bukan sekadar urutan menyalakan kontainer.

### Alternatif yang tidak dipilih

Satu image besar membawa kompiler ke produksi. Menjalankan sebagai root memperluas permukaan serangan. Alternatif lain adalah dua image terpisah untuk server dan worker, yang memperkecil masing-masing tetapi menggandakan pemeliharaan, padahal keduanya berbagi kode yang sama.

### Risiko jika salah

Tanpa healthcheck, aplikasi dapat mulai sebelum database siap dan gagal saat startup. Bila worker mulai sebelum skema diterapkan, klaim job gagal karena tabel belum ada. Worker juga menjalankan `postgres.Migrate` sendiri pada `BuildWorker`, sehingga urutan ini berfungsi sebagai lapisan pengaman, bukan satu-satunya penjaga (`bootstrap/worker.go:61`).

## Integrasi berkelanjutan

### Konsep

Continuous integration menjalankan build dan uji otomatis pada setiap perubahan, sehingga cacat terdeteksi cepat (Humble dan Farley, 2010). Nilainya paling besar bila lingkungan CI semirip mungkin dengan lingkungan produksi.

### Implementasi di Tocatdz

Alur dari perubahan kode sampai hasil uji:

1. Workflow `database-integration.yml` aktif pada pull request dan push ke `main` yang mengubah `src/**`, `web/**`, atau berkas workflow itu sendiri (`.github/workflows/database-integration.yml:3-15`).
2. Job `test` menyalakan PostgreSQL 18 dan MySQL 8.4 sebagai service dengan healthcheck, lalu mengisi `TEST_DATABASE_URL` dan `TEST_MYSQL_TARGET_DSN` (`.github/workflows/database-integration.yml:20-55`).
3. Langkah terakhir menjalankan `go test ./... -count=1` dari folder `src`. Karena variabel DSN terisi, integration test yang pada lingkungan lokal dilewati ikut berjalan, termasuk uji MySQL.
4. Job `web` terpisah menjalankan `npm ci`, `npm run lint`, `npm test`, dan `npm run build` (`.github/workflows/database-integration.yml:65-80`).

Pada sesi verifikasi lokal dipakai PostgreSQL 17 dan MySQL dilewati, sehingga CI mencakup kombinasi yang tidak diuji lokal.

### Potongan kode algoritma

Job uji database (`.github/workflows/database-integration.yml`, disederhanakan):

```yaml
jobs:
  test:
    services:
      postgres: { image: "postgres:18-alpine", options: --health-cmd="pg_isready -U postgres -d postgres" }
      mysql:    { image: "mysql:8.4",          options: --health-cmd="mysqladmin ping -h 127.0.0.1 ..." }
    env:
      TEST_DATABASE_URL: postgres://postgres:...@127.0.0.1:5432/postgres?sslmode=disable
      TEST_MYSQL_TARGET_DSN: root:...@tcp(127.0.0.1:3306)/tocatdz_test
    steps:
      - uses: actions/checkout@v6
      - uses: actions/setup-go@v6
        with: { go-version-file: src/go.mod, cache-dependency-path: src/go.sum }
      - run: go test ./... -count=1          # -count=1 mematikan cache hasil uji
```

Logika utamanya: dua variabel lingkungan menentukan apakah integration test berjalan atau dilewati. CI mengisinya, sehingga pada setiap perubahan trigger, constraint, dan alur worker diuji pada database nyata. Opsi `-count=1` memastikan hasil tidak berasal dari cache.

### Alternatif yang tidak dipilih

Uji hanya di mesin pengembang bergantung pada disiplin individu. Alternatif lain adalah CI yang hanya menjalankan unit test dengan mock, yang lebih cepat tetapi tidak menangkap kesalahan trigger dan indeks.

### Risiko jika salah

Bila CI tidak memakai database nyata, trigger dan constraint tidak teruji pada setiap perubahan. Bila variabel DSN tidak terisi, integration test dilewati tanpa kegagalan, sehingga CI tampak hijau padahal tidak menguji apa pun. Karena itu pengisian variabel itu perlu diperiksa, bukan dianggap otomatis.
