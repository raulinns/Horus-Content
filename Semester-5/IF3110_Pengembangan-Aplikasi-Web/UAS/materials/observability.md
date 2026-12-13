---
title: Observability
mode: sekadar-tahu
---

## Tiga Pilar Observability

Observability adalah kemampuan memahami keadaan internal sistem dari keluaran yang dihasilkannya. Tiga sinyal utamanya ialah logs, metrics, dan traces. Ketiganya dipakai bersama karena satu sinyal menjawab pertanyaan yang berbeda.

![Tiga sinyal observability dengan kegunaannya, correlation ID yang menghubungkan logs dan traces, serta alur penyimpanan dari Go Service melalui OTel Collector ke Jaeger dan Loki, dan metrics ke Prometheus](diagrams/observability-pilar.svg)

| Sinyal | Bentuk | Pertanyaan yang dijawab |
| --- | --- | --- |
| Logs | Catatan event terperinci | Apa yang terjadi pada satu proses? |
| Metrics | Angka yang diagregasi sepanjang waktu | Apakah keadaan sistem memburuk? |
| Traces | Perjalanan satu request antar-komponen | Di komponen mana waktu atau kegagalan muncul? |

Observability membantu diagnosis, sedangkan monitoring memberi peringatan berdasarkan kondisi yang telah ditentukan. Monitoring dapat menyatakan bahwa latensi naik; observability membantu mencari penyebab kenaikan tersebut.

Load test memberi beban terkendali sebelum production, sedangkan observability mengamati sistem terus-menerus saat production. Tanpa observability, debugging baru dimulai setelah pengguna mengeluh dan tim kekurangan bukti untuk menelusuri penyebabnya.

## Structured Logging dan Correlation ID

Structured logging menyimpan field yang konsisten, misalnya waktu, level, service, pesan, `request_id`, dan error. Bentuk terstruktur memudahkan pencarian serta agregasi dibandingkan kalimat bebas.

Correlation ID adalah identitas satu request yang diteruskan ke setiap layanan. Semua log yang memiliki ID sama dapat dikumpulkan menjadi satu alur, sehingga operator tidak perlu menebak hubungan antarpesan.

Di Go, package `log/slog` menghasilkan log JSON terstruktur. Middleware menerima `X-Request-ID` dari request atau membuat ID baru, menyimpannya dalam context agar tersedia bagi handler, lalu mengembalikan ID yang sama pada header respons.

![Diagram urutan propagasi correlation ID dari Frontend ke API Gateway, Order Service, dan Notif Service, dengan header X-Request-Id req-7f3a pada setiap panggilan dan pada respons akhir](diagrams/observability-correlation-id.svg)

| Praktik | Alasan |
| --- | --- |
| Gunakan level yang konsisten | Memisahkan informasi rutin dari kegagalan |
| Sertakan nama service dan correlation ID | Menghubungkan event antarlayanan |
| Hindari password, token, dan data pribadi | Log dapat menjadi sumber kebocoran |

## Metrik dengan Prometheus

Prometheus mengambil metrik numerik yang diekspos aplikasi. Jenis metrik dipilih sesuai sifat nilai yang diukur.

Metrik disimpan sebagai time series, yaitu rangkaian nilai bertimestamp untuk satu nama dan kombinasi label. Handler aplikasi mengisi counter dan histogram, mengekspornya melalui endpoint `/metrics`, lalu Prometheus melakukan scrape berkala. PromQL mengubah data tersebut menjadi request rate, error rate, dan estimasi p95.

| Jenis | Perilaku | Contoh |
| --- | --- | --- |
| Counter | Hanya bertambah atau kembali nol saat restart | Jumlah request dan error |
| Gauge | Dapat naik dan turun | Penggunaan memori atau job aktif |
| Histogram | Mengelompokkan observasi ke bucket | Distribusi durasi request |
| Summary | Menghitung ringkasan pada client | Quantile durasi pada satu instance |

Label membedakan seri metrik, misalnya method atau status. Label dengan kemungkinan nilai sangat banyak, seperti user ID, harus dihindari karena menghasilkan cardinality tinggi dan membebani penyimpanan.

## Distributed Tracing

Distributed trace mengikuti satu request melalui beberapa layanan. Trace terdiri atas spans; setiap span mewakili satu pekerjaan dengan waktu mulai, durasi, status, dan hubungan induk-anak. Waterfall trace memperlihatkan jalur kritis dan komponen yang paling banyak memakai waktu.

![Waterfall trace req-7f3a: API Gateway 0 sampai 5 ms, Order Service 5 sampai 80 ms, DB query 10 sampai 65 ms, dan Notif Service 70 sampai 95 ms](diagrams/observability-trace.svg)

| Istilah | Makna |
| --- | --- |
| Trace | Seluruh perjalanan satu request |
| Span | Satu operasi di dalam trace |
| Context propagation | Penerusan identitas trace ke panggilan berikutnya |

Tracing berguna ketika logs hanya menunjukkan gejala di banyak layanan. Dengan trace, operator dapat melihat apakah waktu terbesar berada pada gateway, service, database, atau dependency eksternal.

OpenTelemetry adalah framework instrumentasi CNCF yang vendor-neutral. Aplikasi menghasilkan spans melalui API dan SDK yang tidak terikat pada backend, lalu OTel Collector dapat mengekspornya ke backend seperti Jaeger.

## Health Check

Health check menyatakan apakah proses dapat hidup dan melayani request. Liveness memeriksa apakah proses perlu dimulai ulang, sedangkan readiness memeriksa apakah instance siap menerima traffic.

| Pemeriksaan | Pertanyaan | Tindakan umum |
| --- | --- | --- |
| Liveness | Apakah proses masih berjalan? | Restart bila gagal |
| Readiness | Apakah instance siap menerima request? | Keluarkan dari load balancer bila gagal |

Readiness dapat mempertimbangkan dependency penting, tetapi liveness sebaiknya tidak gagal hanya karena dependency eksternal sedang bermasalah. Jika keduanya dicampur, seluruh instance dapat restart bersama-sama dan memperburuk gangguan.

Endpoint `/health` pada slide berperan sebagai readiness check: endpoint memeriksa dependency kritis dan mengembalikan `200 OK` saat siap atau `503 Service Unavailable` saat tidak siap. Liveness hanya memastikan proses masih hidup dan tidak seharusnya gagal semata-mata karena dependency eksternal sedang bermasalah.

## SLI dan SLO

Service Level Indicator (SLI) adalah ukuran layanan, misalnya availability atau persentil latensi. Service Level Objective (SLO) adalah target untuk SLI dalam periode tertentu. Error budget adalah bagian kegagalan yang masih diperbolehkan oleh target tersebut.

![Alur dari SLI ke SLO, error budget, dan alert, dengan SLA sebagai cabang opsional dari SLO beserta contoh nilai pada setiap tahap](diagrams/observability-slo.svg)

| Istilah | Contoh |
| --- | --- |
| SLI | Persentase request sukses |
| SLO | 99,5% request sukses selama 30 hari |
| Error budget | 0,5% request boleh gagal pada periode itu |
| SLA | Komitmen kepada pelanggan beserta konsekuensinya |

SLO membantu tim menyeimbangkan keandalan dan kecepatan perubahan. Ketika error budget hampir habis, tim mengurangi rilis berisiko dan memprioritaskan perbaikan stabilitas.

## Observability Full-Stack dalam Praktik

Investigasi dimulai dari gejala, lalu bergerak dari gambaran umum ke bukti terperinci. Metrics menunjukkan waktu dan luas masalah, traces menunjukkan jalur request yang lambat, dan logs menjelaskan error pada komponen tersebut. Health check memastikan instance siap, sedangkan data browser membantu membedakan masalah frontend dari backend.

![Alur investigasi checkout lambat: pemicu keluhan pengguna, lalu metrics, traces, logs, health, dan browser RUM, dengan temuan setiap langkah dan root cause di akhir](diagrams/observability-investigasi.svg)

Urutan ini bukan aturan kaku, tetapi mencegah pencarian log tanpa arah. Setiap sinyal mempersempit hipotesis sampai akar masalah dan dampaknya dapat dijelaskan.

Stack minimal pada Docker Compose merangkum peran komponen tanpa perlu menyalin konfigurasinya: Prometheus melakukan scrape endpoint `/metrics`, Grafana memvisualisasikan metrics, dan Jaeger menyimpan serta menampilkan traces. Target scrape menunjuk service aplikasi yang sedang diamati.

Slide menyebut ketiga sinyal berbagi correlation ID. Dalam praktik, request ID dilekatkan langsung pada logs dan spans; memasukkan ID unik ke label metrics dihindari karena menimbulkan cardinality tinggi.
