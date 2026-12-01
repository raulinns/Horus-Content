---
title: Observability
---

## Gambaran besar

Sistem yang melibatkan antrean dan worker tidak dapat dipahami hanya dari satu proses. Permintaan lahir di API, menunggu di tabel `jobs`, lalu dijalankan worker di waktu dan mungkin proses yang berbeda. Observability adalah kemampuan menjawab pertanyaan tentang perilaku sistem dari data yang ia keluarkan sendiri. Tiga sinyal lazim digunakan, yaitu log, trace, dan metrik, dan Tocatdz memakai ketiganya. Kelompok ini membahas enam konsep: structured logging, distributed tracing, metrik, dashboard, ID korelasi, dan penyamaran data sensitif.

Materi ini membagi kedalaman pembahasan menurut pemilik bagian. Metrik dan dashboard, yang dikerjakan pada lane database, queue, worker, dan observability, dibahas lengkap sampai implementasi, potongan kode, dan alternatif. Empat konsep lainnya, yaitu structured logging, tracing, ID korelasi, dan penyamaran data, dikerjakan pada lane domain dan API, sehingga dibahas sampai konsepnya saja.

## Structured logging

### Konsep

Structured logging menulis setiap kejadian sebagai objek dengan kolom bernama, biasanya JSON, bukan kalimat bebas, sehingga mesin dapat menyaring dan menggabungkannya. Prinsip Twelve-Factor App menyarankan aplikasi menulis log sebagai aliran peristiwa ke stdout dan menyerahkan pengumpulannya kepada lingkungan. Kolom yang lazim mencakup waktu, level, nama kejadian, pelaku, dan pengenal yang mengaitkan satu baris dengan baris lain, seperti `job_id` dan `trace_id`.

## Distributed tracing dan propagasi konteks

### Konsep

Trace merekam perjalanan satu permintaan melintasi komponen sebagai rangkaian span (Sigelman dkk., 2010, Dapper). Standar W3C Trace Context mendefinisikan header `traceparent` agar konteks trace dapat diteruskan antarproses. Pada antrean, konteks harus disimpan bersama pesan, karena tidak ada permintaan HTTP yang membawanya. Dengan begitu, span di worker dapat bersambung ke span di API yang memicunya.

## Metrik Prometheus dan kardinalitas

### Konsep

Metrik adalah angka agregat terhadap waktu, seperti counter, gauge, dan histogram. Counter hanya naik, gauge dapat naik dan turun, dan histogram menghitung sebaran nilai ke dalam bucket. Label menambah dimensi, tetapi setiap kombinasi nilai label membentuk deret waktu baru. Dokumentasi Prometheus memperingatkan agar label tidak berisi nilai dengan kardinalitas tinggi seperti ID pengguna.

### Implementasi di Tocatdz

Alur dari main sampai metrik terbaca:

1. `cmd/server/main.go` dan `cmd/worker/main.go` memanggil `app.ServeMetrics` dengan alamat dari `METRICS_ADDR`. Alamat kosong mematikan listener, dan listener ini sengaja terpisah dari API publik (`cmd/server/main.go:87`, `cmd/worker/main.go:58`, `app/metrics.go:12-34`).
2. `bootstrap` membuat `Registry` lewat `newMetrics`. Di sana `WatchJobs` mendaftarkan gauge `tocatdz_jobs{status}`, dan `WatchPool` mendaftarkan pool `platform` dan `target` (`bootstrap/worker.go:92-98`, `observability/metrics/metrics.go:91-123`).
3. `Registry` yang sama diberikan ke worker sebagai `Observer` dan sebagai pembungkus `ProgressSink` (`bootstrap/worker.go:118-119`).
4. Selama job berjalan, worker memanggil observer pada titik yang tetap: `QueueWait` setelah klaim, `LockWait` setelah lock didapat, `RunFinished` setelah runner kembali, `JobFinished` saat hasil final, dan `Retry` saat jadwal ulang (`worker/worker.go:225`, `:236`, `:274`, `:333`, `:357`, `:381`). Progres batch menambah counter batch dan baris (`observability/metrics/metrics.go:164-188`).
5. Gauge job dan pool tidak dihitung terus-menerus. Keduanya dihitung ulang pada setiap scrape, dengan batas waktu 3 detik untuk kueri status job (`observability/metrics/metrics.go:103-113`).

Label dibatasi pada `status`, `kind`, `mode`, `direction`, dan `pool`, tanpa ID pengguna, job, atau SQL. Bucket histogram berkisar dari 0,01 sampai 900 detik. Seri awal didaftarkan bernilai nol agar grafik dan `rate()` tidak kosong sebelum ada job (`observability/metrics/metrics.go:47`, `:69-82`). Dokumen konsep mencatat 17 nama metrik `tocatdz_*` tampil di `:9100/metrics`, dan `tocatdz_jobs{status="succeeded"}` bernilai 2 setelah dua job.

### Potongan kode algoritma

Pendaftaran metrik dan titik pengisiannya (`observability/metrics/metrics.go:45-70`, `:151-162`, disederhanakan):

```go
buckets := []float64{0.01, 0.05, 0.1, 0.5, 1, 2.5, 5, 10, 30, 60, 300, 900}
r.queueWait = prometheus.NewHistogram(prometheus.HistogramOpts{Namespace: namespace, Name: "queue_wait_seconds", Buckets: buckets})
r.duration  = prometheus.NewHistogramVec(prometheus.HistogramOpts{Namespace: namespace, Name: "migration_duration_seconds", Buckets: buckets},
                  []string{"mode", "kind"})                       // label kecil: hanya mode dan kind
r.finished  = prometheus.NewCounterVec(prometheus.CounterOpts{Namespace: namespace, Name: "jobs_finished_total"},
                  []string{"status", "kind", "mode"})

// dipanggil oleh worker pada titik tetap
func (r *Registry) QueueWait(d time.Duration) { r.queueWait.Observe(d.Seconds()) }
func (r *Registry) JobFinished(status migration.JobStatus, kind migration.ChangeKind, mode migration.ExecutionMode) {
    r.finished.WithLabelValues(string(status), string(kind), string(mode)).Inc()
}
```

Metrik pool dibaca saat scrape, bukan disimpan (`observability/metrics/metrics.go:119-145`):

```go
func (c *poolCollector) Collect(ch chan<- prometheus.Metric) {
    c.mu.Lock(); defer c.mu.Unlock()
    for name, source := range c.sources {                          // "platform" dan "target"
        stats := source()                                          // membaca pgxpool.Stat() saat ini
        ch <- prometheus.MustNewConstMetric(c.connections, prometheus.GaugeValue, float64(stats.Active), name, "active")
        ch <- prometheus.MustNewConstMetric(c.connections, prometheus.GaugeValue, float64(stats.Idle),   name, "idle")
        ch <- prometheus.MustNewConstMetric(c.wait,     prometheus.CounterValue, stats.AcquireWait.Seconds(), name)
        ch <- prometheus.MustNewConstMetric(c.acquires, prometheus.CounterValue, float64(stats.Acquires),     name)
    }
}
```

Logika utamanya: worker hanya memanggil metode kecil pada titik yang tetap, sedangkan nilai pool dan jumlah job diambil dari sumbernya setiap kali Prometheus melakukan scrape. Dengan begitu tidak ada keadaan ganda yang dapat menyimpang dari database.

Waktu tunggu koneksi rata-rata dihitung di sisi Prometheus sebagai laju `tocatdz_db_pool_acquire_wait_seconds_total` dibagi laju `tocatdz_db_pool_acquires_total`. Pembagian ini dipilih karena kedua counter bersifat kumulatif.

### Alternatif yang tidak dipilih

Label per job memberi detail tetapi menciptakan deret tak terbatas. Detail per job lebih tepat berada di log dan trace. Alternatif lain adalah mengirim metrik lewat OTLP ke Collector. Tocatdz memilih endpoint `/metrics` yang di-scrape Prometheus, karena model tarik ini sederhana dan metrik tetap tersedia walaupun Collector mati.

### Risiko jika salah

Ledakan kardinalitas menghabiskan memori Prometheus dan memperlambat kueri dashboard. Metrik yang tidak dihitung ulang saat scrape dapat menyimpang dari keadaan database yang sebenarnya.

## Dashboard dan provisioning

### Konsep

Dashboard menyajikan metrik secara visual. Provisioning memuat sumber data dan dashboard dari berkas saat Grafana mulai, sehingga lingkungan dapat dibangun ulang tanpa klik manual. Pada tumpukan observability lengkap, ada empat peran yang berbeda: Prometheus menyimpan metrik, Loki menyimpan log, Tempo menyimpan trace, dan OpenTelemetry Collector menerima, mengolah, serta meneruskan log dan trace ke penyimpanan itu.

### Implementasi di Tocatdz

Alur dari main sampai dashboard:

1. `docker compose --profile observability up` menjalankan Collector, Prometheus, Loki, Tempo, dan Grafana di samping `server` dan `worker`. Server dan worker menerima `METRICS_ADDR=":9100"` dan `OTEL_EXPORTER_OTLP_ENDPOINT` dari environment (`docker-compose.yml:27-28` untuk server, `:46-47` untuk worker, dan bagian `otel-collector` sampai `grafana`).
2. `SetupObservability` memasang tracing. Span selalu ditulis ke stdout, dan eksportir OTLP ikut aktif bila `OTEL_EXPORTER_OTLP_ENDPOINT` diisi (`app/observability.go:15-27`, `observability/tracing/otel.go:32-39`).
3. Collector menerima trace lewat OTLP dan meneruskannya ke Tempo. Log JSON dari stdout dibaca dari berkas log Docker kontainer ber-tag `tocatdz-*` dan diteruskan ke Loki (`deploy/otel-collector.yaml`).
4. Prometheus men-scrape `server:9100` dan `worker:9100` setiap 5 detik (`deploy/prometheus.yml`).
5. Grafana memuat sumber data dan dashboard dari berkas: konfigurasi provider di `deploy/grafana/provisioning/dashboards/dashboards.yaml`, dan dashboard di `deploy/grafana/dashboards/tocatdz.json`.

Dashboard berjudul "Tocatdz: Queue, Migration, dan Koneksi" memuat 20 panel: tujuh panel stat untuk jumlah job per status, dua belas grafik deret waktu (job per status, job selesai, waktu tunggu queue dan lock, durasi migration p50 dan p95, batch dan baris per detik, retry, koneksi aktif dan idle, waktu tunggu koneksi, dan pengambilan koneksi), serta satu panel log dari Loki. Dokumen konsep menandai tumpukan Grafana, Loki, dan Tempo sebagai belum dijalankan pada sesi verifikasi, sehingga tampilan dashboard sungguhan belum terverifikasi.

### Potongan kode algoritma

Jalur data pada tiga sinyal, sebagaimana dikonfigurasi:

```yaml
# deploy/prometheus.yml : metrik ditarik dari dua proses
scrape_configs:
  - job_name: tocatdz-server
    static_configs: [{ targets: ["server:9100"] }]
  - job_name: tocatdz-worker
    static_configs: [{ targets: ["worker:9100"] }]

# deploy/otel-collector.yaml : trace dan log
receivers:
  otlp:    { protocols: { grpc: {endpoint: 0.0.0.0:4317}, http: {endpoint: 0.0.0.0:4318} } }
  filelog: { include: [/var/lib/docker/containers/*/*-json.log] }       # log JSON stdout
service:
  pipelines:
    logs:   { receivers: [filelog], processors: [batch], exporters: [otlphttp/loki] }
    traces: { receivers: [otlp],    processors: [batch], exporters: [otlp/tempo] }

# deploy/grafana/provisioning/dashboards/dashboards.yaml : dashboard dimuat dari berkas
providers:
  - name: tocatdz
    type: file
    options: { path: /var/lib/grafana/dashboards }
```

Logika utamanya: setiap sinyal punya jalur sendiri menuju penyimpanan yang cocok, dan semua konfigurasi tersimpan sebagai berkas di repositori. Satu perintah `docker compose` membangun ulang seluruh tumpukan dengan hasil yang sama.

### Alternatif yang tidak dipilih

Dashboard dibuat manual di antarmuka sulit direproduksi dan tidak tercatat di repositori. Alternatif lain adalah layanan observability terkelola, yang mengurangi pekerjaan operasional tetapi menambah biaya dan ketergantungan eksternal, sehingga tidak cocok untuk tugas besar yang harus dapat dijalankan ulang secara lokal.

### Risiko jika salah

Dashboard yang hilang saat kontainer dibuat ulang memaksa pembuatan ulang manual. Collector yang mati tidak boleh membuat aplikasi gagal, sehingga aplikasi tetap menulis span ke stdout sebagai cadangan.

## ID korelasi

### Konsep

ID korelasi adalah pengenal yang melekat pada satu permintaan dan ikut ke setiap log dan galat, sehingga penelusuran lintas baris menjadi mungkin. Tanpa ID itu, pencocokan log bergantung pada kemiripan waktu, yang tidak andal ketika banyak request berjalan paralel.

## Penyamaran data sensitif

### Konsep

Log yang bocor adalah salah satu sumber kebocoran data. OWASP Logging Cheat Sheet menyarankan agar kata sandi, token, dan data pribadi tidak dicatat. Penyamaran paling aman bila dijadikan perilaku bawaan tipe data, bukan kebiasaan pemrogram, karena nilai sensitif dapat masuk lewat galat, parameter query, atau struktur yang dicetak utuh.

Observability memberi kita bukti perilaku sistem. Bagian terakhir membahas bagaimana bukti itu dipakai untuk menguji dan mengirim sistem dengan percaya diri.
