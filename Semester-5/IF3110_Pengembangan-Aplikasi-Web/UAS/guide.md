---
title: Panduan IF3110 UAS
---

## Identitas mata kuliah

| Atribut | Keterangan |
| --- | --- |
| Kode | IF3110 |
| Mata kuliah | Pengembangan Aplikasi Web |
| Beban | 3 SKS |
| Semester | 5, 2026/2027 |
| Dosen | Dr. techn. Muhammad Zuhri Catur Candra, S.T., M.T.; Muhamad Koyimatu, S.Si., M.Si., M.Sc., Ph.D. |

## Ringkasan

Catatan ini mencakup materi UAS IF3110 sesuai urutan slide kuliah 11 sampai 17, yaitu dari Progressive Web App dan teknik komunikasi web sampai perjalanan aplikasi dari kelas ke produksi. Seluruh materi disusun dalam mode pola ujian: setiap konsep yang pernah diuji pada UAS 2015/2016 sampai 2024/2025 dilengkapi langkah pengerjaan, dan Peta Soal memuat setiap soal lama beserta jawabannya serta variasi soalnya. Asynchronous Processing dan Observability belum pernah diuji pada bundel soal, sehingga keduanya ditulis secara mendalam dengan latihan bergaya soal uraian UAS. Setelah membaca catatan ini, pembaca diharapkan dapat menjawab tipe soal uraian yang berulang, terutama soal privasi dan keamanan, langkah browser saat membuka SPA, arsitektur aplikasi realtime, serta untung-rugi microservices.

## Outline

1. Progressive Web App dan Teknik Komunikasi: web app manifest, service worker, Cache API, caching strategy, short polling, long polling, Server-Sent Events, WebSocket, web push notification.
2. WebRTC: komunikasi peer-to-peer, getUserMedia, RTCPeerConnection, signaling, offer/answer, ICE, STUN, TURN.
3. Asynchronous Processing: HTTP 202 Accepted, job lifecycle, event-driven architecture, broker, queue, pub/sub, acknowledgement, retry, idempotency, dead-letter queue, transactional outbox.
4. Microservices: monolith, scale cube, independent deployability, bounded context, komunikasi sinkron dan asinkron, API gateway, saga, strangler fig.
5. Performance Engineering: latency percentile, hukum performa, HTTP caching, CDN, Redis, k6, Core Web Vitals, code splitting, optimasi database.
6. Observability: log, metrik, trace, structured logging, correlation ID, Prometheus, OpenTelemetry, health check, SLI, SLO.
7. Keamanan dan Privasi Aplikasi Web: OWASP Top 10:2025, XSS, CSP, CORS, SQL injection, session hijacking, CSRF, brute force, DoS, security control, privasi, UU PDP.
8. From Classroom to Production: public API, WebGL, Three.js, Ethereum, deployment, SEO, JSON-LD, Lighthouse, aksesibilitas, analytics.

## Knowledge graph

![Hubungan prasyarat antarmateri UAS IF3110](diagrams/knowledge-graph.svg)

## Prioritas

Prioritas berikut disusun dari frekuensi kemunculan topik pada soal uraian UAS di bundel soal. Frekuensi ini adalah bukti historis, bukan prediksi soal berikutnya.

| Prioritas | Tipe soal | Kemunculan pada bundel | Materi |
| --- | --- | --- | --- |
| Tinggi | Praktik yang mengancam privasi, cara mengatasinya, dan kerentanan OWASP Top 10 untuk mencuri data | UAS 2019/2020, 2020/2021, 2022/2023, serta dua versi UAS 2024/2025 dalam bentuk studi kasus | Keamanan dan Privasi Aplikasi Web |
| Tinggi | Langkah browser membuka website atau SPA (melalui proxy) dan penyebab first load lambat | UAS 2022/2023 dan dua versi UAS 2024/2025 | Performance Engineering |
| Tinggi | Program web client dengan socket melalui proxy | UAS 2015/2016, 2019/2020, 2020/2021, dan 2022/2023 | Materi HTTP sebelum UTS, dibahas di Peta Soal |
| Sedang | Arsitektur, komponen, dan metrik performa aplikasi 3D realtime | UAS 2024/2025 versi 1 | WebRTC, From Classroom to Production, Performance Engineering |
| Sedang | Perbedaan privacy dan security | UAS 2019/2020 dan 2020/2021 | Keamanan dan Privasi Aplikasi Web |
| Sedang | Risiko route tanpa autentikasi | UAS 2024/2025 versi 2 | Keamanan dan Privasi Aplikasi Web |
| Sedang | Keuntungan dan kerugian microservices | UAS 2020/2021 | Microservices |
| Sedang | Pemilihan tech stack | UAS 2022/2023 | From Classroom to Production |
| Pendukung | Pilihan ganda service worker, Web Storage, CORS, injection, dan cloud | UAS 2015/2016 dan 2020/2021 | Progressive Web App dan Teknik Komunikasi, Keamanan dan Privasi Aplikasi Web, From Classroom to Production |

Tiga tipe soal teratas paling layak dikuasai lebih dahulu, karena bentuk soalnya hampir sama dari tahun ke tahun. Pilihan ganda UAS juga mencakup materi sebelum UTS, dan catatan UTS tidak termasuk dalam folder ini.
