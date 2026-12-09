---
title: Galeri
---

## Progressive Web App dan Teknik Komunikasi: Siklus hidup service worker dari registrasi, install, activate, idle, sampai fetch atau terminated

![Siklus hidup service worker dari registrasi, install, activate, idle, sampai fetch atau terminated](diagrams/pwa-komunikasi-siklus-service-worker.svg)

Rekonstruksi untuk materi Progressive Web App dan Teknik Komunikasi, bagian Service Worker, berdasarkan 11-Progressive-Web-App-and-Communication-Technique.pdf, halaman 14-18; bukan gambar asli slide.

## Progressive Web App dan Teknik Komunikasi: Empat strategi caching: cache first, network first, stale-while-revalidate, dan cache only sebagai diagram urutan

![Empat strategi caching: cache first, network first, stale-while-revalidate, dan cache only sebagai diagram urutan](diagrams/pwa-komunikasi-strategi-cache.svg)

Rekonstruksi untuk materi Progressive Web App dan Teknik Komunikasi, bagian Cache API dan Caching Strategy, berdasarkan 11-Progressive-Web-App-and-Communication-Technique.pdf, halaman 19-26; bukan gambar asli slide.

## Progressive Web App dan Teknik Komunikasi: Lajur waktu pesan antara browser dan server untuk short polling, long polling, SSE, dan WebSocket

![Lajur waktu pesan antara browser dan server untuk short polling, long polling, SSE, dan WebSocket](diagrams/pwa-komunikasi-timeline-komunikasi.svg)

Rekonstruksi untuk materi Progressive Web App dan Teknik Komunikasi, bagian Kebutuhan Teknik Komunikasi Web, berdasarkan 11-Progressive-Web-App-and-Communication-Technique.pdf, halaman 27-29; bukan gambar asli slide.

## Progressive Web App dan Teknik Komunikasi: Diagram keputusan pemilihan teknik komunikasi dari Web Push sampai short polling

![Diagram keputusan pemilihan teknik komunikasi dari Web Push sampai short polling](diagrams/pwa-komunikasi-pemilihan-teknik.svg)

Rekonstruksi untuk materi Progressive Web App dan Teknik Komunikasi, bagian Kebutuhan Teknik Komunikasi Web, berdasarkan 11-Progressive-Web-App-and-Communication-Technique.pdf, halaman 27-29; bukan gambar asli slide.

## Progressive Web App dan Teknik Komunikasi: Alur Web Push dengan FCM dari izin notifikasi sampai notifikasi ditampilkan service worker

![Alur Web Push dengan FCM dari izin notifikasi sampai notifikasi ditampilkan service worker](diagrams/pwa-komunikasi-alur-web-push.svg)

Rekonstruksi untuk materi Progressive Web App dan Teknik Komunikasi, bagian Web Push Notification, berdasarkan 11-Progressive-Web-App-and-Communication-Technique.pdf, halaman 46-48; bukan gambar asli slide.

## WebRTC: Perbandingan model tradisional yang meneruskan media lewat server dengan model WebRTC yang mengirim media langsung antar-browser

![Perbandingan model tradisional yang meneruskan media lewat server dengan model WebRTC yang mengirim media langsung antar-browser](diagrams/webrtc-model.svg)

Rekonstruksi untuk materi WebRTC, bagian Model Tradisional dan Model WebRTC, berdasarkan 11b-Web-RTC.pdf, halaman 2-4; bukan gambar asli slide.

## WebRTC: Arsitektur dasar WebRTC dengan signaling server, dua browser, serta STUN dan TURN sebagai ICE server

![Arsitektur dasar WebRTC dengan signaling server, dua browser, serta STUN dan TURN sebagai ICE server](diagrams/webrtc-arsitektur.svg)

Rekonstruksi untuk materi WebRTC, bagian Arsitektur dan Akses Media, berdasarkan 11b-Web-RTC.pdf, halaman 5-6; bukan gambar asli slide.

## WebRTC: Diagram urutan offer, answer, pertukaran ICE candidate, dan connectionState connected antara dua browser melalui signaling server

![Diagram urutan offer, answer, pertukaran ICE candidate, dan connectionState connected antara dua browser melalui signaling server](diagrams/webrtc-offer-answer.svg)

Rekonstruksi untuk materi WebRTC, bagian Signaling, ICE, STUN, dan TURN, berdasarkan 11b-Web-RTC.pdf, halaman 7-9; bukan gambar asli slide.

## WebRTC: Topologi mesh peer-to-peer dibanding SFU untuk empat peserta dengan video 1,5 Mbps

![Topologi mesh peer-to-peer dibanding SFU untuk empat peserta dengan video 1,5 Mbps](diagrams/webrtc-mesh-sfu.svg)

Rekonstruksi untuk materi WebRTC, bagian API Minimum dan Pertimbangan Produksi, berdasarkan 11b-Web-RTC.pdf, halaman 10-13; bukan gambar asli slide.

## Asynchronous Processing: Timeline request sinkron dibandingkan request asinkron dengan 202 dan worker

![Timeline request sinkron dibandingkan request asinkron dengan 202 dan worker](diagrams/asinkron-timeline.svg)

Rekonstruksi untuk materi Asynchronous Processing, bagian Request Sinkron dan Asinkron, berdasarkan 12a-Asynchronous-Processing.pdf, halaman 2-9; bukan gambar asli slide.

## Asynchronous Processing: Siklus status job dari QUEUED ke RUNNING lalu SUCCEEDED atau FAILED

![Siklus status job dari QUEUED ke RUNNING lalu SUCCEEDED atau FAILED](diagrams/asinkron-job-lifecycle.svg)

Rekonstruksi untuk materi Asynchronous Processing, bagian Request Sinkron dan Asinkron, berdasarkan 12a-Asynchronous-Processing.pdf, halaman 2-9; bukan gambar asli slide.

## Asynchronous Processing: Queue dengan competing consumers dibandingkan pub/sub dengan fan-out

![Queue dengan competing consumers dibandingkan pub/sub dengan fan-out](diagrams/asinkron-queue-pubsub.svg)

Rekonstruksi untuk materi Asynchronous Processing, bagian Broker, Queue, dan Pub/Sub, berdasarkan 12a-Asynchronous-Processing.pdf, halaman 16-22; bukan gambar asli slide.

## Asynchronous Processing: Retry dengan backoff 1 s dan 5 s, ACK saat sukses, dan dead-letter queue setelah tiga kegagalan

![Retry dengan backoff 1 s dan 5 s, ACK saat sukses, dan dead-letter queue setelah tiga kegagalan](diagrams/asinkron-retry-dlq.svg)

Rekonstruksi untuk materi Asynchronous Processing, bagian Reliable Message Processing, berdasarkan 12a-Asynchronous-Processing.pdf, halaman 23-28; bukan gambar asli slide.

## Asynchronous Processing: Dual write yang berisiko dibandingkan transactional outbox dengan relay

![Dual write yang berisiko dibandingkan transactional outbox dengan relay](diagrams/asinkron-outbox.svg)

Rekonstruksi untuk materi Asynchronous Processing, bagian Studi Kasus dan Pola Arsitektur, berdasarkan 12a-Asynchronous-Processing.pdf, halaman 29-35; bukan gambar asli slide.

## Microservices: Monolith Campus Ticketing dengan satu database dibandingkan empat microservices yang masing-masing memiliki database

![Monolith Campus Ticketing dengan satu database dibandingkan empat microservices yang masing-masing memiliki database](diagrams/microservices-monolith-vs-services.svg)

Rekonstruksi untuk materi Microservices, bagian Monolith dan Batasannya, berdasarkan 13-Introduction-to-Microservices.pdf, halaman 2-8; bukan gambar asli slide.

## Microservices: Scale cube: sumbu X clone, sumbu Y pisah fungsi (microservices), sumbu Z partisi data

![Scale cube: sumbu X clone, sumbu Y pisah fungsi (microservices), sumbu Z partisi data](diagrams/microservices-scale-cube.svg)

Rekonstruksi untuk materi Microservices, bagian Alasan Memakai Microservices, berdasarkan 13-Introduction-to-Microservices.pdf, halaman 9-16; bukan gambar asli slide.

## Microservices: API gateway di tepi sistem, database per service, dan service discovery dengan registry serta load balancer

![API gateway di tepi sistem, database per service, dan service discovery dengan registry serta load balancer](diagrams/microservices-gateway-discovery.svg)

Rekonstruksi untuk materi Microservices, bagian Komunikasi Antarlayanan, berdasarkan 13-Introduction-to-Microservices.pdf, halaman 29-38; bukan gambar asli slide.

## Microservices: Orkestrasi dengan Purchase orchestrator dibandingkan koreografi berbasis event PaymentConfirmed

![Orkestrasi dengan Purchase orchestrator dibandingkan koreografi berbasis event PaymentConfirmed](diagrams/microservices-orkestrasi-koreografi.svg)

Rekonstruksi untuk materi Microservices, bagian Komunikasi Antarlayanan, berdasarkan 13-Introduction-to-Microservices.pdf, halaman 29-38; bukan gambar asli slide.

## Microservices: Saga pembelian tiket: charge, issue, confirm, dengan refund sebagai kompensasi bila kursi habis

![Saga pembelian tiket: charge, issue, confirm, dengan refund sebagai kompensasi bila kursi habis](diagrams/microservices-saga.svg)

Rekonstruksi untuk materi Microservices, bagian Biaya, Saga, dan Migrasi, berdasarkan 13-Introduction-to-Microservices.pdf, halaman 39-46; bukan gambar asli slide.

## Performance Engineering: Seratus request terurut: 90 request 50 ms, 10 request 500 ms, rata-rata 95 ms, p50 50 ms, p95 dan p99 500 ms

![Seratus request terurut: 90 request 50 ms, 10 request 500 ms, rata-rata 95 ms, p50 50 ms, p95 dan p99 500 ms](diagrams/performa-persentil.svg)

Rekonstruksi untuk materi Performance Engineering, bagian Konsep dan Metrik Performa, berdasarkan 14-Performance-Engineering.pdf, halaman 2-11; bukan gambar asli slide.

## Performance Engineering: Tiga skenario: cache miss ke origin, cache hit di CDN edge, dan revalidasi dengan If-None-Match yang dijawab 304

![Tiga skenario: cache miss ke origin, cache hit di CDN edge, dan revalidasi dengan If-None-Match yang dijawab 304](diagrams/performa-etag-cdn.svg)

Rekonstruksi untuk materi Performance Engineering, bagian HTTP Caching dan CDN, berdasarkan 14-Performance-Engineering.pdf, halaman 19-24; bukan gambar asli slide.

## Performance Engineering: Alur cache-aside: GET key ke Redis, hit langsung kembali, miss lanjut query PostgreSQL lalu SET key dengan TTL

![Alur cache-aside: GET key ke Redis, hit langsung kembali, miss lanjut query PostgreSQL lalu SET key dengan TTL](diagrams/performa-cache-aside.svg)

Rekonstruksi untuk materi Performance Engineering, bagian Redis Caching, berdasarkan 14-Performance-Engineering.pdf, halaman 25-29; bukan gambar asli slide.

## Performance Engineering: Rendering pipeline Network, Parse, Render, Interactive beserta metrik yang terpengaruh dan teknik perbaikannya

![Rendering pipeline Network, Parse, Render, Interactive beserta metrik yang terpengaruh dan teknik perbaikannya](diagrams/performa-pipeline.svg)

Rekonstruksi untuk materi Performance Engineering, bagian Frontend Performance, berdasarkan 14-Performance-Engineering.pdf, halaman 44-53; bukan gambar asli slide.

## Performance Engineering: Diagram urutan browser, DNS, proxy, dan server Edunex dari DNS sampai render

![Diagram urutan browser, DNS, proxy, dan server Edunex dari DNS sampai render](diagrams/performa-spa-proxy.svg)

Rekonstruksi untuk materi Performance Engineering, bagian Frontend Performance, berdasarkan 14-Performance-Engineering.pdf, halaman 44-53; bukan gambar asli slide.

## Observability: Tiga sinyal observability dengan kegunaannya, correlation ID yang menghubungkan logs dan traces, serta alur penyimpanan dari Go Service melalui OTel Collector ke Jaeger dan Loki, dan metrics ke Prometheus

![Tiga sinyal observability dengan kegunaannya, correlation ID yang menghubungkan logs dan traces, serta alur penyimpanan dari Go Service melalui OTel Collector ke Jaeger dan Loki, dan metrics ke Prometheus](diagrams/observability-pilar.svg)

Rekonstruksi untuk materi Observability, bagian Tiga Pilar Observability, berdasarkan 15-Observability.pdf, halaman 2-6; bukan gambar asli slide.

## Observability: Diagram urutan propagasi correlation ID dari Frontend ke API Gateway, Order Service, dan Notif Service, dengan header X-Request-Id req-7f3a pada setiap panggilan dan pada respons akhir

![Diagram urutan propagasi correlation ID dari Frontend ke API Gateway, Order Service, dan Notif Service, dengan header X-Request-Id req-7f3a pada setiap panggilan dan pada respons akhir](diagrams/observability-correlation-id.svg)

Rekonstruksi untuk materi Observability, bagian Structured Logging dan Correlation ID, berdasarkan 15-Observability.pdf, halaman 7-11; bukan gambar asli slide.

## Observability: Waterfall trace req-7f3a: API Gateway 0 sampai 5 ms, Order Service 5 sampai 80 ms, DB query 10 sampai 65 ms, dan Notif Service 70 sampai 95 ms

![Waterfall trace req-7f3a: API Gateway 0 sampai 5 ms, Order Service 5 sampai 80 ms, DB query 10 sampai 65 ms, dan Notif Service 70 sampai 95 ms](diagrams/observability-trace.svg)

Rekonstruksi untuk materi Observability, bagian Distributed Tracing, berdasarkan 15-Observability.pdf, halaman 17-20; bukan gambar asli slide.

## Observability: Alur dari SLI ke SLO, error budget, dan alert, dengan SLA sebagai cabang opsional dari SLO beserta contoh nilai pada setiap tahap

![Alur dari SLI ke SLO, error budget, dan alert, dengan SLA sebagai cabang opsional dari SLO beserta contoh nilai pada setiap tahap](diagrams/observability-slo.svg)

Rekonstruksi untuk materi Observability, bagian SLI dan SLO, berdasarkan 15-Observability.pdf, halaman 24-27; bukan gambar asli slide.

## Observability: Alur investigasi checkout lambat: pemicu keluhan pengguna, lalu metrics, traces, logs, health, dan browser RUM, dengan temuan setiap langkah dan root cause di akhir

![Alur investigasi checkout lambat: pemicu keluhan pengguna, lalu metrics, traces, logs, health, dan browser RUM, dengan temuan setiap langkah dan root cause di akhir](diagrams/observability-investigasi.svg)

Rekonstruksi untuk materi Observability, bagian Observability Full-Stack dalam Praktik, berdasarkan 15-Observability.pdf, halaman 28-39; bukan gambar asli slide.

## Keamanan dan Privasi Aplikasi Web: Hubungan threat, attack, vulnerability, aset CIA, dan control

![Hubungan threat, attack, vulnerability, aset CIA, dan control](diagrams/keamanan-privasi-vtac.svg)

Rekonstruksi untuk materi Keamanan dan Privasi Aplikasi Web, bagian Konsep Keamanan Informasi, berdasarkan 16-Web-Application-Security-Privacy.pdf, halaman 2-8; bukan gambar asli slide.

## Keamanan dan Privasi Aplikasi Web: Peta OWASP Top 10:2025 ke contoh serangan yang mencuri data pengguna

![Peta OWASP Top 10:2025 ke contoh serangan yang mencuri data pengguna](diagrams/keamanan-privasi-owasp.svg)

Rekonstruksi untuk materi Keamanan dan Privasi Aplikasi Web, bagian Software Security dan OWASP Top 10, berdasarkan 16-Web-Application-Security-Privacy.pdf, halaman 9-12; bukan gambar asli slide.

## Keamanan dan Privasi Aplikasi Web: Alur stored XSS dan reflected XSS beserta pemutusnya

![Alur stored XSS dan reflected XSS beserta pemutusnya](diagrams/keamanan-privasi-xss.svg)

Rekonstruksi untuk materi Keamanan dan Privasi Aplikasi Web, bagian Injection dan Cross-Site Scripting, berdasarkan 16-Web-Application-Security-Privacy.pdf, halaman 15-19; bukan gambar asli slide.

## Keamanan dan Privasi Aplikasi Web: Urutan CORS preflight sebelum request PUT lintas origin

![Urutan CORS preflight sebelum request PUT lintas origin](diagrams/keamanan-privasi-cors.svg)

Rekonstruksi untuk materi Keamanan dan Privasi Aplikasi Web, bagian CORS dan Security Header, berdasarkan 16-Web-Application-Security-Privacy.pdf, halaman 27-30; bukan gambar asli slide.

## Keamanan dan Privasi Aplikasi Web: SQL injection pada query hasil konkatenasi dibandingkan prepared statement

![SQL injection pada query hasil konkatenasi dibandingkan prepared statement](diagrams/keamanan-privasi-sqli.svg)

Rekonstruksi untuk materi Keamanan dan Privasi Aplikasi Web, bagian SQL Injection, berdasarkan 16-Web-Application-Security-Privacy.pdf, halaman 31-33; bukan gambar asli slide.

## Keamanan dan Privasi Aplikasi Web: Alur serangan CSRF beserta pertahanan yang memutus langkah keempat

![Alur serangan CSRF beserta pertahanan yang memutus langkah keempat](diagrams/keamanan-privasi-csrf.svg)

Rekonstruksi untuk materi Keamanan dan Privasi Aplikasi Web, bagian Session Hijacking dan CSRF, berdasarkan 16-Web-Application-Security-Privacy.pdf, halaman 34-37; bukan gambar asli slide.

## From Classroom to Production: Empat tahap Build, Ship, Get discovered, dan Measure and improve dengan umpan balik dari pengukuran ke pembangunan

![Empat tahap Build, Ship, Get discovered, dan Measure and improve dengan umpan balik dari pengukuran ke pembangunan](diagrams/produksi-perjalanan.svg)

Rekonstruksi untuk materi From Classroom to Production, bagian Public API, WebGL, dan Three.js, berdasarkan 17-From-Classroom-to-Production.pdf, halaman 2-13; bukan gambar asli slide.

## From Classroom to Production: Pola salah mengirim kunci ke browser dan pola benar memanggil backend yang membaca kunci dari environment variable

![Pola salah mengirim kunci ke browser dan pola benar memanggil backend yang membaca kunci dari environment variable](diagrams/produksi-kunci-server.svg)

Rekonstruksi untuk materi From Classroom to Production, bagian Public API, WebGL, dan Three.js, berdasarkan 17-From-Classroom-to-Production.pdf, halaman 2-13; bukan gambar asli slide.

## From Classroom to Production: Lapisan Three.js sampai GPU di kiri dan pipeline satu frame dari vertices sampai piksel di kanan

![Lapisan Three.js sampai GPU di kiri dan pipeline satu frame dari vertices sampai piksel di kanan](diagrams/produksi-pipeline-gpu.svg)

Rekonstruksi untuk materi From Classroom to Production, bagian Public API, WebGL, dan Three.js, berdasarkan 17-From-Classroom-to-Production.pdf, halaman 2-13; bukan gambar asli slide.

## From Classroom to Production: Aplikasi web bertukar JSON-RPC dengan gateway yang meneruskan ke node Ethereum, sedangkan penulisan lewat wallet

![Aplikasi web bertukar JSON-RPC dengan gateway yang meneruskan ke node Ethereum, sedangkan penulisan lewat wallet](diagrams/produksi-gateway-ethereum.svg)

Rekonstruksi untuk materi From Classroom to Production, bagian Ethereum sebagai Public API, berdasarkan 17-From-Classroom-to-Production.pdf, halaman 14-20; bukan gambar asli slide.

## From Classroom to Production: Teks HTML dan JSON-LD terbaca crawler dan masuk index, sedangkan canvas WebGL tidak terindeks

![Teks HTML dan JSON-LD terbaca crawler dan masuk index, sedangkan canvas WebGL tidak terindeks](diagrams/produksi-crawler-canvas.svg)

Rekonstruksi untuk materi From Classroom to Production, bagian SEO dan Crawler, berdasarkan 17-From-Classroom-to-Production.pdf, halaman 25-32; bukan gambar asli slide.

## Knowledge graph

![Hubungan prasyarat antarmateri UAS IF3110](diagrams/knowledge-graph.svg)

Diagram buatan penulis yang menunjukkan urutan prasyarat antarmateri pada folder ini; bukan gambar asli slide.
