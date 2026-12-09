---
title: Observability
mode: mendalam
---

## Gambaran besar

Aplikasi web yang sudah lolos load test belum tentu sehat ketika dipakai pengguna nyata, karena beban, data, dan kegagalan dependency di production tidak pernah sama persis dengan skenario uji. Masalah ini dijawab oleh observability, yaitu kemampuan untuk memahami apa yang sedang terjadi di dalam sistem dari sinyal yang dipancarkan sistem itu sendiri. Slide merumuskan perbedaannya dengan analogi jalan raya: performance testing bertanya apakah mobil mampu melaju 200 km/jam, sedangkan observability bertanya apa yang sedang terjadi di jalan raya saat ini.

Perbedaan tersebut membawa tiga konsekuensi. Pertama, load test bersifat terkendali dan dilakukan sebelum production, sedangkan observability berjalan terus-menerus di production. Kedua, tanpa observability, debugging berubah menjadi tebak-tebakan dan tim baru tahu ada masalah setelah pengguna mengeluh. Ketiga, observability melengkapi, bukan menggantikan, [Performance Engineering](performa.md): load test mengukur kapasitas, lalu observability memastikan kapasitas itu tetap terjaga setelah aplikasi dirilis.

Halaman-halaman berikutnya mengikuti urutan slide. Pembahasan dimulai dari tiga pilar sinyal dan correlation ID yang mengikatnya, lalu masuk ke structured logging, metrik dengan Prometheus, distributed tracing dengan OpenTelemetry, health check, SLI dan SLO, dan berakhir pada satu studi kasus yang memakai semua sinyal tersebut secara berurutan.

## Tiga Pilar Observability

Sinyal observability terbagi menjadi tiga jenis, dan setiap jenis menjawab pertanyaan yang berbeda. Logs (catatan kejadian) menjawab apa yang terjadi secara rinci, sehingga logs dipakai untuk debugging dan pencarian root cause (akar penyebab). Metrics (metrik numerik) menjawab berapa banyak dan seberapa sering sesuatu terjadi, sehingga metrics dipakai untuk alerting dan deteksi anomali. Traces (jejak perjalanan request) menjawab bagaimana satu request berpindah antarkomponen, sehingga traces dipakai untuk profiling dan rincian latency.

![Tiga sinyal observability dengan kegunaannya, correlation ID yang menghubungkan logs dan traces, serta alur penyimpanan dari Go Service melalui OTel Collector ke Jaeger dan Loki, dan metrics ke Prometheus](diagrams/observability-pilar.svg)

Bagian atas diagram menunjukkan bahwa ketiga sinyal saling melengkapi, bukan saling menggantikan. Metrics murah disimpan karena hanya berupa angka beragregasi, tetapi angka tidak menjelaskan sebab. Logs menjelaskan sebab, tetapi volumenya besar dan sulit dibaca tanpa tahu request mana yang harus dicari. Traces menunjukkan di komponen mana waktu habis, tetapi tidak memuat rincian pesan error. Oleh karena itu, investigasi yang efektif berpindah dari satu sinyal ke sinyal berikutnya.

Perpindahan antarsinyal hanya mungkin bila ketiganya berbagi satu kunci, yaitu correlation ID (disebut juga trace ID atau request ID). Slide menetapkan lima aturan untuk kunci ini:

- ID dibuat di titik masuk pertama, yaitu API gateway atau layanan pertama yang menerima request.
- ID dipropagasikan ke setiap panggilan downstream (layanan hilir) melalui HTTP header atau message header.
- ID ditulis pada setiap log line.
- ID dilekatkan pada setiap trace span.
- Hasilnya, satu ID cukup untuk menarik semua log dan trace milik satu request pengguna.

Bagian bawah diagram mereproduksi arsitektur contoh pada slide. Go Service mengirim spans dan structured logs yang memuat `trace_id` ke OTel Collector, kemudian collector meneruskan traces ke Jaeger dan logs ke Loki. Metrics mengalir ke Prometheus secara terpisah. Slide menggambar panah dari Go Service ke Prometheus, tetapi mekanisme sebenarnya adalah pull: Prometheus yang secara berkala melakukan scrape ke endpoint `/metrics` milik layanan.

> [!warning] Miskonsepsi umum
> Keyakinan yang keliru: karena "ketiga sinyal berbagi correlation ID", request ID sebaiknya dipasang sebagai label metrik. Pernyataan yang benar: request ID melekat langsung pada log line dan span, sedangkan metrik dihubungkan secara tidak langsung melalui jendela waktu dan label berkardinalitas rendah seperti `service`, `path`, dan `status`. Setiap nilai label baru menciptakan time-series baru di Prometheus, sehingga label berisi ID unik per request akan membuat jumlah time-series meledak. Itulah sebabnya garis dari correlation ID ke metrics pada diagram digambar putus-putus.

Ketiga pilar tersebut baru berguna bila isinya dapat dicari dengan mesin. Untuk logs, syarat ini dipenuhi oleh structured logging yang dibahas berikutnya.

## Structured Logging dan Correlation ID

Log tradisional ditulis sebagai teks bebas, misalnya baris berisi waktu, level `INFO`, lalu kalimat "User 1001 logged in from 192.168.1.5 in 45ms". Teks seperti ini masih bisa dicari dengan `grep`, tetapi setiap upaya mengekstrak field (user, IP, durasi) bergantung pada format kalimat, sehingga parser rusak ketika format berubah sedikit saja. Structured logging menyelesaikan masalah ini dengan menulis setiap kejadian sebagai objek JSON yang field-nya bernama.

```json
{
  "time": "2026-11-08T10:23:11Z",
  "level": "info",
  "msg": "user login",
  "user_id": 1001,
  "ip": "192.168.1.5",
  "duration_ms": 45,
  "request_id": "req-7f3a"
}
```

Dengan bentuk ini, sistem log dapat menjawab pertanyaan seperti "semua login dengan `duration_ms` di atas 1000" atau "semua baris dengan `request_id` tertentu" tanpa regex rapuh. Field `request_id` adalah titik sambung ke dua pilar lainnya.

### Structured logging di Go dengan slog

Go menyediakan paket standar `log/slog`. Logger global dibuat sekali di `main.go` dengan JSON handler yang menulis ke standard output, lalu setiap handler cukup memanggil `slog.Info` dengan pasangan kunci dan nilai.

```go
import "log/slog"

// Global logger setup (main.go)
logger := slog.New(slog.NewJSONHandler(os.Stdout, nil))
slog.SetDefault(logger)

// In a handler
slog.Info("user login",
    "user_id",     userID,
    "ip",          r.RemoteAddr,
    "duration_ms", time.Since(start).Milliseconds(),
    "request_id",  r.Header.Get("X-Request-Id"),
)
```

Argumen setelah pesan dibaca berpasangan: argumen ganjil adalah nama field dan argumen genap adalah nilainya. Menulis ke standard output, alih-alih ke berkas, sesuai dengan cara container bekerja, karena runtime container atau agen log yang mengumpulkan output tersebut dan mengirimkannya ke penyimpan seperti Loki.

### Pola propagasi correlation ID

Correlation ID hanya berguna bila nilainya sama di semua layanan yang dilalui satu request. Pola propagasinya pada slide berlangsung seperti diagram urutan berikut.

![Diagram urutan propagasi correlation ID dari Frontend ke API Gateway, Order Service, dan Notif Service, dengan header X-Request-Id req-7f3a pada setiap panggilan dan pada respons akhir](diagrams/observability-correlation-id.svg)

Urutan pada diagram dapat dibaca sebagai enam langkah:

1. Frontend mengirim `POST /checkout` ke API Gateway tanpa ID.
2. API Gateway, sebagai titik masuk pertama, membuat ID `req-7f3a`.
3. API Gateway meneruskan `POST /orders` ke Order Service dengan header `X-Request-Id: req-7f3a`.
4. Order Service memanggil `POST /notify` ke Notif Service dengan header yang sama, sehingga log di Notif Service juga dapat dicari dengan ID tersebut.
5. Order Service membalas `201 Created` ke API Gateway.
6. API Gateway membalas `201 Created` ke Frontend dan menyertakan `X-Request-Id: req-7f3a` pada respons.

Langkah keenam sering dilupakan, padahal langkah inilah yang memungkinkan investigasi dimulai dari sisi pengguna. Ketika pengguna atau frontend melaporkan error, ID pada header respons langsung menjadi kunci pencarian di trace dan log, seperti yang terjadi pada studi kasus di akhir halaman ini.

### Middleware correlation ID di Go

Agar setiap handler tidak menulis ulang logika yang sama, pembuatan dan penerusan ID diletakkan di middleware.

```go
func CorrelationIDMiddleware(next http.Handler) http.Handler {
    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        reqID := r.Header.Get("X-Request-Id")
        if reqID == "" {
            reqID = uuid.New().String()
        }
        ctx := context.WithValue(r.Context(), "request_id", reqID)
        w.Header().Set("X-Request-Id", reqID)
        next.ServeHTTP(w, r.WithContext(ctx))
    })
}
```

Middleware ini melakukan tiga hal secara berurutan. Pertama, middleware memakai ID dari header bila request sudah membawanya, sehingga layanan hilir tidak membuat ID baru dan rantai tidak terputus; bila header kosong, layanan ini adalah titik masuk pertama dan membuat UUID baru. Kedua, ID disimpan di `context.Context` request agar handler dan logger di lapisan dalam dapat membacanya. Ketiga, ID ditulis ke header respons agar pemanggil memperoleh ID yang sama.

> [!warning] Miskonsepsi umum
> Keyakinan yang keliru: setiap layanan cukup membuat UUID sendiri untuk setiap request yang diterimanya. Pernyataan yang benar: layanan hilir wajib memakai ulang ID dari header masuk dan meneruskannya ke panggilan berikutnya. Bila setiap layanan membuat ID baru, satu request pengguna terpecah menjadi beberapa ID yang tidak berhubungan, sehingga pencarian log lintas layanan kembali menjadi tebak-tebakan berdasarkan waktu.

Logs dengan correlation ID menjelaskan satu request secara rinci, tetapi logs tidak menjawab pertanyaan agregat seperti "berapa persen request gagal dalam lima menit terakhir". Pertanyaan agregat itu adalah wilayah metrik.

## Metrik dengan Prometheus

Metrik adalah pengukuran numerik yang diambil berulang dari waktu ke waktu. Setiap titik data disimpan sebagai time-series, yaitu kombinasi nilai, label, dan timestamp. Prometheus mengumpulkan metrik dengan cara scrape: Prometheus mengunjungi endpoint `/metrics` setiap layanan secara berkala dan menyimpan nilai yang ditemukannya.

Slide membedakan empat tipe metrik berdasarkan perilaku nilainya:

| Tipe | Perilaku | Contoh penggunaan |
| --- | --- | --- |
| Counter | Jumlah total yang hanya bisa naik | jumlah request, jumlah error |
| Gauge | Nilai saat ini yang bisa naik dan turun | jumlah koneksi aktif |
| Histogram | Distribusi nilai yang diamati, dikelompokkan ke dalam bucket | durasi request |
| Summary | Mirip histogram, tetapi percentile dihitung di sisi client | durasi request per instance |

Pola pada tabel menentukan cara membaca setiap tipe. Nilai mentah counter hampir tidak bermakna karena terus naik sejak proses dimulai, sehingga counter selalu dibaca sebagai laju perubahan dengan fungsi `rate`. Gauge dibaca apa adanya karena nilainya sudah menggambarkan keadaan saat ini. Histogram menyimpan jumlah observasi per bucket, sehingga percentile dapat dihitung belakangan di server, termasuk setelah data dari banyak instance digabung. Summary menghitung percentile di setiap instance; akibatnya, percentile dari beberapa instance tidak dapat dirata-ratakan menjadi percentile gabungan yang benar. Karena alasan terakhir inilah slide memakai histogram untuk durasi request.

### Mengekspos endpoint /metrics di Go

Library `client_golang` dipakai untuk mendefinisikan metrik dan mengekspos endpoint-nya.

```go
import "github.com/prometheus/client_golang/prometheus"
import "github.com/prometheus/client_golang/prometheus/promhttp"

var httpRequests = prometheus.NewCounterVec(
    prometheus.CounterOpts{
        Name: "http_requests_total",
        Help: "Total HTTP requests",
    },
    []string{"method", "path", "status"},
)

var httpDuration = prometheus.NewHistogramVec(
    prometheus.HistogramOpts{
        Name:    "http_request_duration_seconds",
        Help:    "HTTP request latency",
        Buckets: prometheus.DefBuckets,
    },
    []string{"method", "path"},
)

func init() {
    prometheus.MustRegister(httpRequests, httpDuration)
}

// In main: expose the endpoint
http.Handle("/metrics", promhttp.Handler())
```

Kode tersebut mendefinisikan dua metrik. Counter `http_requests_total` memiliki label `method`, `path`, dan `status`, sehingga setiap kombinasi ketiganya menjadi satu time-series. Histogram `http_request_duration_seconds` memakai bucket bawaan `prometheus.DefBuckets` dan berlabel `method` serta `path`. Kedua metrik didaftarkan di `init`, lalu `promhttp.Handler()` menyajikan semuanya dalam format teks yang dibaca Prometheus.

### Instrumentasi handler

Metrik baru terisi bila handler mencatat setiap request.

```go
func (h *ProductHandler) List(w http.ResponseWriter, r *http.Request) {
    start := time.Now()
    // ... business logic ...
    status := http.StatusOK
    // on error: status = http.StatusInternalServerError
    httpRequests.WithLabelValues(
        r.Method, "/api/products", strconv.Itoa(status),
    ).Inc()
    httpDuration.WithLabelValues(
        r.Method, "/api/products",
    ).Observe(time.Since(start).Seconds())
}
```

Handler mencatat waktu mulai, menjalankan logika bisnis, lalu menaikkan counter dengan status akhir dan memasukkan durasi ke histogram. Label `path` diisi dengan pola route `/api/products`, bukan URL mentah yang memuat ID produk, karena URL mentah akan menghasilkan satu time-series untuk setiap ID dan menimbulkan masalah kardinalitas yang sama dengan request ID.

### Query dasar PromQL

PromQL adalah bahasa query Prometheus. Slide memberikan tiga query yang menjadi dasar hampir semua dashboard web.

```promql
# Request rate (per second, over 5-minute window)
rate(http_requests_total[5m])

# Error rate (fraction of requests returning 5xx)
rate(http_requests_total{status=~"5.."}[5m])
  / rate(http_requests_total[5m])

# 95th percentile latency
histogram_quantile(0.95,
  rate(http_request_duration_seconds_bucket[5m]))
```

Query pertama menghitung laju request per detik, dirata-ratakan atas jendela lima menit. Query kedua membagi laju request berstatus 5xx (regex `5..` berarti angka 5 diikuti dua karakter apa pun) dengan laju semua request, sehingga hasilnya berupa pecahan antara 0 dan 1. Query ketiga menghitung percentile ke-95 dari histogram.

Percentile ke-95 (p95) adalah nilai latency yang tidak dilampaui oleh 95% request. Metrik ini lebih jujur daripada rata-rata, karena rata-rata dapat terlihat baik walaupun sebagian kecil pengguna menunggu sangat lama. Fungsi `histogram_quantile` tidak mengetahui setiap nilai observasi; fungsi ini hanya mengetahui jumlah kumulatif per bucket, lalu mengasumsikan observasi tersebar merata di dalam bucket. Bila $N$ adalah jumlah total observasi dan $q$ adalah quantile yang dicari, peringkat targetnya adalah $r = qN$. Untuk bucket pertama yang jumlah kumulatifnya mencapai $r$, dengan batas bawah $L$, batas atas $U$, jumlah kumulatif di batas bawah $c_L$, dan jumlah kumulatif di batas atas $c_U$, estimasinya adalah:

$$
Q_q \approx L + (U - L)\,\frac{r - c_L}{c_U - c_L}
$$

> [!example] Contoh
> Buatan penulis. Dalam jendela lima menit, histogram `GET /api/products` mencatat 1.000 request dengan jumlah kumulatif per bucket: $\le 0{,}1$ s sebanyak 600, $\le 0{,}25$ s sebanyak 850, $\le 0{,}5$ s sebanyak 960, $\le 1$ s sebanyak 990, dan seluruhnya 1.000. Peringkat p95 adalah $r = 0{,}95 \times 1000 = 950$. Bucket pertama yang mencapai 950 adalah bucket $(0{,}25;\ 0{,}5]$ dengan $c_L = 850$ dan $c_U = 960$, sehingga $Q_{0,95} \approx 0{,}25 + 0{,}25 \times \frac{950 - 850}{960 - 850} = 0{,}25 + 0{,}25 \times 0{,}909 \approx 0{,}477$ s. Tafsirnya, p95 sekitar 477 ms masih di bawah target 500 ms pada tabel SLO slide, tetapi nilai ini adalah estimasi interpolasi: resolusinya hanya sebaik pembagian bucket di sekitar 0,5 s.

> [!warning] Miskonsepsi umum
> Keyakinan yang keliru: `rate(http_requests_total[5m])` menghasilkan jumlah request dalam lima menit. Pernyataan yang benar: `rate` menghasilkan laju rata-rata per detik selama jendela tersebut. Bila counter naik 30.000 dalam 300 detik, `rate` bernilai 100 request per detik; jumlah totalnya diperoleh dengan fungsi lain, yaitu `increase`.

Metrik dengan label `path` menunjukkan endpoint mana yang bermasalah, tetapi dalam sistem multi-layanan metrik tidak menunjukkan langkah mana di dalam request yang memakan waktu. Untuk itu diperlukan distributed tracing.

## Distributed Tracing

Satu request pengguna pada arsitektur [Microservices](microservices.md) dapat melewati gateway, beberapa layanan, dan database. Trace adalah catatan perjalanan satu request tersebut, dan trace tersusun atas span. Span adalah satu unit kerja bernama, misalnya satu panggilan HTTP atau satu query database, yang memiliki waktu mulai, waktu selesai, status, dan atribut. Span membentuk pohon: span yang memanggil operasi lain menjadi parent, dan operasi yang dipanggil menjadi child.

![Waterfall trace req-7f3a: API Gateway 0 sampai 5 ms, Order Service 5 sampai 80 ms, DB query 10 sampai 65 ms, dan Notif Service 70 sampai 95 ms](diagrams/observability-trace.svg)

Diagram tersebut menggambar ulang trace `req-7f3a` dari slide sebagai waterfall, yaitu tampilan yang dipakai Jaeger. Span API Gateway berlangsung 0 sampai 5 ms, lalu Order Service berlangsung 5 sampai 80 ms (75 ms). Di dalam Order Service, span DB query berlangsung 10 sampai 65 ms (55 ms), sehingga query database memakan sekitar 73% waktu Order Service. Span Notif Service berlangsung 70 sampai 95 ms. Slide tidak menjelaskan mengapa span ini berakhir setelah parent-nya selesai pada 80 ms; penjelasan yang paling wajar adalah notifikasi dikirim tanpa ditunggu (fire-and-forget), sehingga Order Service dapat membalas lebih dulu. Pola baca waterfall yang penting adalah mencari batang terpanjang yang tidak tertutup oleh child, karena di situlah waktu benar-benar dihabiskan.

### OpenTelemetry sebagai standar

OpenTelemetry (OTel) adalah framework instrumentasi yang vendor-neutral (tidak terikat vendor) di bawah Cloud Native Computing Foundation (CNCF). OTel menyediakan SDK untuk Go, JavaScript, Python, Java, dan bahasa lain, serta dapat mengirim data ke backend apa pun, misalnya Jaeger, Zipkin, Tempo, atau Datadog. Gagasan utamanya adalah pemisahan instrumentasi (kode aplikasi) dari backend (tempat data disimpan), sehingga mengganti backend tidak menuntut perubahan kode aplikasi.

```go
// Minimal OTel setup in Go
import "go.opentelemetry.io/otel"

tracer := otel.Tracer("order-service")
ctx, span := tracer.Start(ctx, "create-order")
defer span.End()
// span automatically records duration and status
span.SetAttributes(attribute.Int("order.items", len(items)))
```

Kode tersebut membuat tracer bernama `order-service`, lalu memulai span `create-order`. Fungsi `tracer.Start` mengembalikan `ctx` baru yang membawa identitas span; konteks inilah yang harus diteruskan ke fungsi dan panggilan HTTP berikutnya agar span di bawahnya tercatat sebagai child. Pemanggilan `defer span.End()` menutup span ketika fungsi selesai sehingga durasinya tercatat otomatis, sedangkan `SetAttributes` menambahkan konteks bisnis seperti jumlah item pesanan.

### Traces, logs, dan metrics bersama-sama

Slide menutup bagian ini dengan arsitektur yang sudah tampak di bagian bawah diagram tiga pilar. Go Service mengirim spans dan structured logs yang berisi `trace_id` ke OTel Collector; collector meneruskan traces ke Jaeger dan logs ke Loki, sedangkan metrics dikumpulkan oleh Prometheus. Karena log membawa `trace_id` yang sama dengan span, pengguna Jaeger dapat melompat dari span yang lambat ke log yang ditulis selama span itu berlangsung.

> [!warning] Miskonsepsi umum
> Keyakinan yang keliru: memasang SDK OTel di setiap layanan sudah cukup untuk mendapatkan trace lintas layanan yang utuh. Pernyataan yang benar: setiap layanan juga harus meneruskan konteks trace pada panggilan keluar (melalui header) dan memakai `ctx` hasil `tracer.Start` pada pemanggilan berikutnya. Bila konteks tidak diteruskan, setiap layanan menghasilkan trace terpisah dan pohon span terputus di batas layanan.

Logs, metrics, dan traces menjelaskan perilaku request yang sudah terjadi. Sinyal berikutnya bersifat lebih sederhana tetapi dipakai oleh mesin untuk mengambil keputusan routing, yaitu health check.

## Health Check

Docker, Kubernetes, dan load balancer perlu mengetahui apakah sebuah container siap menerima traffic. Proses yang masih berjalan belum tentu sehat: proses dapat hidup tetapi kehilangan koneksi ke database. Tanpa health check, traffic tetap diarahkan ke container yang berjalan tetapi rusak, sehingga pengguna menerima error yang sebenarnya dapat dihindari. Endpoint `/health` menyelesaikan masalah ini dengan kontrak standar: kembalikan `200 OK` bila sehat dan `503 Service Unavailable` bila tidak.

```json
{
  "status": "ok",
  "checks": {
    "database": "ok",
    "redis": "ok"
  },
  "version": "v1.4.2",
  "uptime_s": 3821
}
```

Contoh respons sehat pada slide memuat status keseluruhan, hasil pemeriksaan setiap dependency kritis, versi aplikasi, dan uptime 3821 detik (sekitar 1 jam 3 menit 41 detik). Field `version` membantu memastikan instance mana yang menjalankan rilis mana ketika rollout berlangsung.

### Health check di Go

Handler pada slide memeriksa database dan Redis, lalu menentukan status HTTP dari hasilnya.

```go
func HealthHandler(db *sql.DB, rdb *redis.Client) http.HandlerFunc {
    return func(w http.ResponseWriter, r *http.Request) {
        checks := map[string]string{}
        if err := db.PingContext(r.Context()); err != nil {
            checks["database"] = "error: " + err.Error()
        } else {
            checks["database"] = "ok"
        }
        if err := rdb.Ping(r.Context()).Err(); err != nil {
            checks["redis"] = "error: " + err.Error()
        } else {
            checks["redis"] = "ok"
        }
        status := http.StatusOK
        for _, v := range checks {
            if v != "ok" { status = http.StatusServiceUnavailable }
        }
        w.Header().Set("Content-Type", "application/json")
        w.WriteHeader(status)
        json.NewEncoder(w).Encode(map[string]any{
            "status": checks, "version": version,
        })
    }
}
```

Logika intinya terletak pada perulangan di bagian akhir. Status awal adalah `200`, lalu satu saja dependency yang tidak bernilai `ok` mengubah status menjadi `503`. Ping memakai `r.Context()`, sehingga pemeriksaan ikut dibatalkan bila pemanggil (misalnya load balancer) berhenti menunggu. Perlu dicatat bahwa kode slide menaruh map `checks` pada kunci `"status"`, sedangkan contoh respons slide memakai kunci `"status"` untuk ringkasan dan `"checks"` untuk rinciannya. Agar sesuai dengan kontrak contoh respons, encoder sebaiknya menulis `"status"` berisi `"ok"` atau `"degraded"` dan `"checks"` berisi map hasil pemeriksaan; yang dibaca load balancer tetap kode HTTP-nya.

> [!warning] Miskonsepsi umum
> Keyakinan yang keliru: endpoint `/health` cukup mengembalikan `200 OK` selama proses web server hidup. Pernyataan yang benar: slide menegaskan bahwa `/health` harus mengembalikan `503` ketika dependency kritis mana pun gagal. Endpoint yang selalu `200` tidak memberi informasi apa pun kepada load balancer, dan studi kasus di akhir halaman ini menunjukkan akibatnya: instance dengan pool database yang habis tetap menerima request baru.

Health check menjawab pertanyaan biner "layak menerima traffic atau tidak". Pertanyaan yang lebih halus, yaitu "seberapa baik layanan ini cukup baik", dijawab dengan SLI dan SLO.

## SLI dan SLO

Metrik saja belum menyatakan kapan sistem dianggap sehat. Angka p95 sebesar 450 ms dapat berarti baik untuk satu endpoint dan buruk untuk endpoint lain. Oleh karena itu, tim perlu menyepakati definisi "cukup baik" sebelum masuk production, dan slide memberikan tiga istilah untuk itu:

| Istilah | Definisi | Contoh dari slide |
| --- | --- | --- |
| SLI (Service Level Indicator) | Metrik yang diukur | p95 latency `GET /api/products` |
| SLO (Service Level Objective) | Target yang disepakati tim | p95 latency di bawah 500 ms, 99,9% dari waktu |
| SLA (Service Level Agreement) | Kontrak dengan pengguna atau pelanggan | "Bila SLO terlewati, penalti berlaku" |

Ketiga istilah membentuk rantai. SLI adalah alat ukur, SLO adalah ambang yang dipasang pada alat ukur itu, dan SLA adalah konsekuensi bisnis bila ambang dilanggar. SLA bersifat opsional karena tidak setiap layanan dijual dengan kontrak, sedangkan SLI dan SLO tetap diperlukan untuk keputusan internal.

![Alur dari SLI ke SLO, error budget, dan alert, dengan SLA sebagai cabang opsional dari SLO beserta contoh nilai pada setiap tahap](diagrams/observability-slo.svg)

Diagram menambahkan satu konsep yang tidak tertulis di slide tetapi diturunkan dari Google SRE Book yang dirujuk slide, yaitu error budget. Error budget adalah sisa toleransi kegagalan yang diizinkan SLO. Untuk SLO berbasis waktu dengan target $S$ selama periode $T$:

$$
\text{error budget} = (1 - S) \times T
$$

Untuk SLO berbasis request, availability dan budget-nya dihitung dari jumlah request:

$$
\text{availability} = \frac{\text{request non-5xx}}{\text{total request}}, \qquad \text{budget request gagal} = (1 - S) \times \text{total request}
$$

> [!example] Contoh
> Buatan penulis. Periode 30 hari berisi $30 \times 24 \times 60 = 43.200$ menit. SLO 99,9% memberi error budget $(1 - 0{,}999) \times 43.200 = 43{,}2$ menit, sedangkan SLO homepage pada slide, yaitu 99,5% selama 30 hari, memberi $(1 - 0{,}995) \times 43.200 = 216$ menit atau 3,6 jam. Tafsirnya, menaikkan target dari 99,5% menjadi 99,9% memangkas toleransi gangguan dari 3,6 jam menjadi kurang dari 45 menit per bulan, sehingga target yang lebih tinggi menuntut deteksi dan pemulihan yang jauh lebih cepat.

> [!example] Contoh
> Buatan penulis. Homepage melayani 1.200.000 request dalam 30 hari dan 4.800 di antaranya berstatus 5xx. Availability-nya $\frac{1.195.200}{1.200.000} = 99{,}6\%$, sehingga SLO $\geq 99{,}5\%$ terpenuhi. Budget request gagal adalah $0{,}005 \times 1.200.000 = 6.000$, sehingga 4.800 kegagalan telah memakai 80% budget dan hanya tersisa 1.200 kegagalan untuk sisa periode. Tafsirnya, SLO masih terpenuhi, tetapi tim sebaiknya menunda rilis berisiko sampai periode baru dimulai.

### Contoh SLO untuk aplikasi web

Slide memberikan empat contoh SLO yang masing-masing memakai jenis SLI berbeda.

| Endpoint | SLI | SLO |
| --- | --- | --- |
| `GET /api/products` | p95 response time | di bawah 500 ms |
| `POST /api/orders` | Error rate | di bawah 0,1% |
| `GET /` (homepage) | Availability (non-5xx / total) | $\geq 99{,}5\%$ selama 30 hari |
| Semua endpoint | p99 response time | di bawah 2 s |

Pola pada tabel menunjukkan bahwa SLI dipilih sesuai sifat endpoint. Endpoint baca yang sering dipanggil diukur dengan latency, endpoint tulis yang menyangkut uang diukur dengan error rate yang ketat, halaman depan diukur dengan availability, dan p99 untuk semua endpoint menjadi pagar terakhir bagi ekor distribusi latency. Setiap SLO juga menyebut ambang dan, untuk availability, periode pengukurannya; SLO tanpa periode tidak dapat dihitung budget-nya.

### Dari SLO ke alert Prometheus

SLO baru bermanfaat bila pelanggarannya memicu tindakan. Slide memberikan aturan alert Prometheus sebagai pengantar.

```yaml
# alerting rule (Prometheus)
- alert: HighP95Latency
  expr: >
    histogram_quantile(0.95,
      rate(http_request_duration_seconds_bucket[5m])
    ) > 0.5
  for: 5m
  labels:
    severity: warning
  annotations:
    summary: "p95 latency above SLO threshold"
```

Ekspresi `expr` adalah query p95 dari bagian metrik yang dibandingkan dengan 0,5 detik, yaitu ambang SLO 500 ms. Klausa `for: 5m` berarti kondisi harus terus benar selama lima menit sebelum alert menyala; lonjakan sesaat yang selesai dalam dua menit tidak membangunkan siapa pun. Label `severity: warning` dipakai untuk routing notifikasi, dan `summary` menjadi teks pesan.

> [!warning] Miskonsepsi umum
> Keyakinan yang keliru: SLO sebaiknya 100% karena kegagalan apa pun buruk. Pernyataan yang benar: target 100% berarti error budget nol, sehingga setiap rilis, restart, atau gangguan jaringan kecil langsung menjadi pelanggaran. SLO yang realistis menyisakan budget yang dapat "dibelanjakan" untuk rilis dan eksperimen, dan budget yang menipis menjadi sinyal objektif untuk memperlambat perubahan.

Semua sinyal yang sudah dibahas kini dapat dirangkai menjadi satu prosedur investigasi. Bagian terakhir slide menunjukkan prosedur itu melalui satu insiden.

## Observability Full-Stack dalam Praktik

Studi kasus pada slide dimulai pukul 10.47, ketika seorang pengguna mengeluh bahwa halaman order-nya terus berputar. Tidak ada alarm yang menyala, sehingga tim harus menemukan penyebabnya dari sinyal yang tersedia. Slide menyusun investigasinya menjadi lima langkah yang berurutan, dan urutan ini sengaja bergerak dari sinyal yang paling murah dan luas ke sinyal yang paling rinci.

![Alur investigasi checkout lambat: pemicu keluhan pengguna, lalu metrics, traces, logs, health, dan browser RUM, dengan temuan setiap langkah dan root cause di akhir](diagrams/observability-investigasi.svg)

### Langkah 1: metrics untuk menemukan anomali

Investigasi dimulai dari Prometheus karena metrics menunjukkan bahwa ada yang salah dan kira-kira di mana.

```promql
# Error rate spiked for /api/orders at 10:47
rate(http_requests_total{path="/api/orders",status=~"5.."}[1m])

# p95 latency for Order Service jumped from 200ms to 8s
histogram_quantile(0.95,
  rate(http_request_duration_seconds_bucket{service="order"}[5m]))
```

Hasilnya menunjukkan tiga fakta. Error rate `POST /api/orders` naik dari 0% menjadi 42%, p95 latency Order Service naik dari 200 ms menjadi 8.200 ms (41 kali lipat), sedangkan API Gateway dan Notif Service tidak terpengaruh. Fakta ketiga sama pentingnya dengan dua fakta pertama, karena fakta itu mempersempit pencarian ke satu layanan. Query error rate memakai jendela satu menit, lebih pendek daripada jendela lima menit pada dashboard biasa, agar lonjakan yang baru terjadi tidak teredam oleh rata-rata.

### Langkah 2: traces untuk menemukan span yang lambat

Metrics menunjuk Order Service, tetapi belum menunjuk operasi di dalamnya. Tim mengambil satu request yang gagal di Jaeger dengan memakai correlation ID dari header respons error.

```text
Trace: req-8b2f   POST /api/orders           Total: 8,243 ms

├─ api-gateway        validate-request                       4 ms
├─ order-service      create-order                        8,231 ms
│ ├─ order-service    acquire-db-conn                     8,180 ms ← HERE
│ ├─ order-service    insert-order                            42 ms
│ └─ order-service    publish-event                            9 ms
└─ notif-service      (never called)
```

Trace ini dapat dibaca secara aritmetis. Ketiga child dari `create-order` berjumlah $8.180 + 42 + 9 = 8.231$ ms, tepat sama dengan durasi `create-order`. Span `acquire-db-conn` sendiri memakan sekitar 99,2% dari total 8.243 ms, sedangkan query sebenarnya (`insert-order`) hanya 42 ms. Artinya, database tidak lambat mengeksekusi query; request lambat karena menunggu giliran memperoleh koneksi. Notif Service tidak pernah dipanggil karena request gagal sebelum sampai ke tahap itu, sehingga metrik Notif Service tampak normal.

### Langkah 3: logs untuk konfirmasi dan rincian

Trace menunjukkan di mana waktu habis, lalu logs menjelaskan mengapa. Tim mencari semua log dengan `request_id` `req-8b2f` di semua layanan.

```json
{"time":"10:47:03Z","level":"warn","msg":"db pool exhausted",
  "request_id":"req-8b2f","wait_ms":8180,"pool_size":10}
{"time":"10:47:11Z","level":"error","msg":"context deadline exceeded",
  "request_id":"req-8b2f","user_id":4421,"error":"pq: too many clients"}
```

Log pertama mencatat bahwa pool koneksi database habis dan request menunggu 8180 ms, sama dengan durasi span `acquire-db-conn`. Log kedua, delapan detik kemudian, mencatat bahwa context deadline terlewati dengan error PostgreSQL `too many clients`. Root cause pun terkonfirmasi: pool koneksi database berukuran 10, sedangkan pada pukul 10.47 ada sekitar 80 request konkuren karena load test k6 masih berjalan, sehingga permintaan koneksi sekitar delapan kali kapasitas pool. Slide memberikan dua alternatif perbaikan, yaitu memperbesar ukuran pool atau menambahkan cache Redis untuk mengurangi jumlah request ke database.

### Langkah 4: health check sebagai sinyal yang hilang

Langkah keempat menjawab pertanyaan mengapa tidak ada alarm. Ketika `/health` instance tersebut dipanggil, respons menunjukkan status `degraded` dengan pemeriksaan database berisi `error: pq: too many clients`, sementara Redis `ok`. Informasinya sudah tersedia, tetapi tidak ada yang bertindak atasnya. Menurut slide, yang seharusnya terjadi adalah tiga hal berurutan: `/health` mengembalikan `503` ketika pool database habis, load balancer berhenti mengarahkan request baru ke instance itu, dan alert menyala sebelum pengguna melihat spinner.

### Langkah 5: browser observability untuk menutup lingkaran

Sinyal backend hanya melihat sisi server, padahal keluhan datang dari browser. Langkah terakhir menambahkan RUM (Real User Monitoring), yaitu pengukuran dari browser pengguna nyata. Library `web-vitals` mengukur Core Web Vitals (LCP, INP, CLS; lihat [Performance Engineering](performa.md)) dan mengirimkannya ke endpoint analitik milik aplikasi.

```javascript
// Report a Core Web Vital to your analytics endpoint
import { onLCP, onINP, onCLS } from 'web-vitals';

function sendToAnalytics(metric) {
  fetch('/api/vitals', {
    method: 'POST',
    body: JSON.stringify({
      name:       metric.name,   // 'LCP', 'INP', 'CLS'
      value:      metric.value,
      rating:     metric.rating, // 'good', 'needs-improvement', 'poor'
      page:       location.pathname,
      request_id: document.cookie.match(/rid=([^;]+)/)?.[1],
    }),
  });
}

onLCP(sendToAnalytics);
onINP(sendToAnalytics);
onCLS(sendToAnalytics);
```

Kode tersebut mengirim nama metrik, nilainya, rating (`good`, `needs-improvement`, atau `poor`), halaman, dan `request_id` yang dibaca dari cookie `rid`. Field terakhir inilah yang menyambungkan pengalaman pengguna di browser dengan trace dan log di backend, sehingga keluhan "halaman terus berputar" dapat dicocokkan dengan request tertentu.

### Gambaran lengkap dan stack minimal

Slide merangkum arsitektur full-stack sebagai alur dari atas ke bawah. Browser mengirim web-vitals RUM dengan `request_id` di cookie, frontend logs memakai slog JSON dengan header `request_id`, lalu API metrics di Prometheus memantau error rate dan p95. Dari metrics, investigasi bercabang ke tiga sinyal: traces di Jaeger melalui OTel dengan satu span per operasi, logs slog JSON dengan `request_id` di setiap baris, dan endpoint `/health` yang memeriksa pool, database, dan Redis. Semua komponen tersebut terhubung oleh satu correlation ID.

Stack minimal untuk lingkungan lokal dapat dijalankan dengan Docker Compose.

```yaml
# docker-compose.yml additions
services:
  prometheus:
    image: prom/prometheus:latest
    volumes:
      - ./prometheus.yml:/etc/prometheus/prometheus.yml
    ports: ["9090:9090"]
  grafana:
    image: grafana/grafana:latest
    ports: ["3001:3000"]
    environment:
      GF_SECURITY_ADMIN_PASSWORD: admin
  jaeger:
    image: jaegertracing/all-in-one:latest
    ports:
      - "16686:16686"   # Jaeger UI
      - "4317:4317"     # OTel gRPC receiver

# prometheus.yml
scrape_configs:
  - job_name: order-service
    static_configs:
      - targets: ["order-service:8080"]
  - job_name: notif-service
    static_configs:
      - targets: ["notif-service:8082"]
```

Konfigurasi ini menjalankan tiga komponen. Prometheus membuka port 9090 dan membaca `prometheus.yml`, yang berisi daftar target scrape: `order-service:8080` dan `notif-service:8082`. Grafana, sebagai dashboard, dipetakan dari port container 3000 ke port host 3001 agar tidak bentrok dengan aplikasi yang biasanya memakai port 3000. Jaeger all-in-one membuka UI di port 16686 dan menerima data OTel melalui gRPC di port 4317. Password admin Grafana pada slide hanya layak untuk lingkungan lokal; di production nilai seperti ini disimpan sebagai secret (lihat [Keamanan dan Privasi Aplikasi Web](keamanan-privasi.md) dan [From Classroom to Production](produksi.md)).

> [!warning] Miskonsepsi umum
> Keyakinan yang keliru: investigasi sebaiknya dimulai dari logs karena logs paling rinci. Pernyataan yang benar: urutan slide adalah metrics, traces, logs, health, lalu browser. Logs bervolume sangat besar, sehingga mencari di logs tanpa tahu layanan, rentang waktu, dan request ID sama dengan mencari jarum di tumpukan jerami. Metrics mempersempit layanan dan waktu, traces mempersempit operasi dan memberikan request ID, kemudian logs menjelaskan penyebab pada request itu.

Rangkuman slide menutup materi ini dengan satu prinsip: logs menjawab apa yang terjadi, metrics menjawab berapa banyak, traces menjawab di mana waktu dihabiskan, dan correlation ID yang menyatukan ketiganya sebaiknya menjadi hal pertama yang ditambahkan ke sistem.

Soal terkait: Latihan Observability pada Peta Soal.
