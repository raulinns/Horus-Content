---
title: Asynchronous Processing
mode: sekadar-tahu
---

## Request Sinkron dan Asinkron

Pemrosesan sinkron menahan request sampai pekerjaan selesai. Pekerjaan panjang membuat gateway timeout, layar tampak membeku, pengguna mengeklik ulang sehingga pekerjaan terduplikasi, dan koneksi server tetap terpakai. Pemrosesan asinkron memisahkan penerimaan request dari pelaksanaan pekerjaan: server menerima permintaan, membuat job, lalu segera mengembalikan status `202 Accepted` beserta `jobId`.

![Timeline request sinkron dibandingkan request asinkron dengan 202 dan worker](diagrams/asinkron-timeline.svg)

| Aspek | Sinkron | Asinkron |
| --- | --- | --- |
| Respons awal | Menunggu hasil akhir | Mengembalikan penerimaan job |
| Komponen | Client dan server | Client, API, broker atau queue, dan worker |
| Cocok untuk | Operasi singkat | Ekspor, email, pemrosesan gambar, atau pekerjaan yang dapat diulang |
| Kegagalan | Terlihat langsung pada request | Dicatat sebagai status job dan ditangani worker |

Kata asinkron memiliki dua batas. `async` atau `await` menunda fungsi dalam satu proses sementara caller mungkin tetap menunggu; distributed async processing merekam pekerjaan di API, membawa pesan melalui broker, dan meneruskannya di proses worker. Di foreground, API mengautentikasi, memvalidasi, menyimpan job, lalu mengembalikan ID dan status URL. Query besar, pembuatan file, upload, serta email berjalan di background.

Status `202` hanya berarti diterima, bukan berhasil. Respons harus mengembalikan identifier, menyediakan status, dan mendefinisikan kegagalan; client dapat memeriksa status dengan polling, webhook, atau live update. Job bergerak dari `QUEUED` ke `RUNNING`, lalu berakhir pada `SUCCEEDED` atau `FAILED`.

![Siklus status job dari QUEUED ke RUNNING lalu SUCCEEDED atau FAILED](diagrams/asinkron-job-lifecycle.svg)

Panah retry pada diagram menghubungkan lifecycle dasar dengan kebijakan retry pada bagian pemrosesan pesan; slide lifecycle sendiri hanya menetapkan empat status tersebut.

## Event-Driven Architecture

Event-driven architecture menghubungkan producer, broker, dan consumer. Producer membuat pesan, broker menyimpan serta mengarahkannya, lalu consumer menangani pesan tanpa producer harus mengetahui kapan consumer berjalan. Pemisahan ini mengurangi ketergantungan langsung.

| Bentuk pesan | Makna | Contoh |
| --- | --- | --- |
| Command | Permintaan agar tindakan dilakukan | `SendInvoice` |
| Event | Fakta bahwa keadaan telah berubah | `InvoiceSent` |

Event penting ketika beberapa tindakan mengikuti satu perubahan. Setelah pesanan dibuat, layanan pembayaran, inventori, notifikasi, dan analitik dapat bereaksi secara terpisah.

Event membawa payload bisnis, metadata seperti `eventId`, waktu, dan versi, serta routing seperti tipe, key, dan source. Schema perlu berevolusi secara kompatibel: field opsional boleh ditambah dan consumer mengabaikan field yang tidak dikenal. Menghapus atau mengganti nama field serta mengubah tipe atau makna adalah breaking change yang memerlukan versi baru.

## Broker, Queue, dan Pub/Sub

Message broker memberi buffer, routing, durability, dan mekanisme delivery. Queue membagi pekerjaan kepada consumer yang bersaing, sedangkan publish/subscribe mengirim salinan event kepada setiap subscriber.

![Queue dengan competing consumers dibandingkan pub/sub dengan fan-out](diagrams/asinkron-queue-pubsub.svg)

| Pola | Distribusi | Tujuan utama | Contoh |
| --- | --- | --- | --- |
| Queue | Satu pesan diproses satu consumer | Membagi beban kerja | Job pembuatan PDF |
| Pub/sub | Satu event diterima banyak subscriber | Menyebarkan perubahan | Pembayaran memicu notifikasi dan analitik |

Pada sistem berpartisi, satu partisi hanya diproses satu consumer dalam satu consumer group pada satu waktu. Karena itu, menambah consumer melebihi jumlah partisi tidak menambah throughput kelompok tersebut.

RabbitMQ mengarahkan pesan dari exchange melalui binding dan routing key menuju queue. Kafka atau Redpanda menyimpan pesan sebagai log bertopik yang dibagi menjadi partition; posisi pembacaan disebut offset dan setiap consumer group memiliki posisi sendiri.

| Broker queue | Broker log |
| --- | --- |
| Pesan dihapus setelah acknowledgement | Pesan dipertahankan menurut retention |
| Cocok untuk distribusi job | Cocok untuk event stream dan replay |
| Routing melalui exchange dan queue | Ordering dijaga di dalam partition |

## Reliable Message Processing

Broker tidak otomatis menjamin efek bisnis terjadi tepat sekali. Consumer harus mengakui pesan setelah pekerjaan berhasil, mengulangi kegagalan sementara, dan memindahkan pesan yang terus gagal ke dead-letter queue agar tidak menghambat antrean utama.

![Retry dengan backoff 1 s dan 5 s, ACK saat sukses, dan dead-letter queue setelah tiga kegagalan](diagrams/asinkron-retry-dlq.svg)

| Mekanisme | Fungsi | Risiko yang diatasi |
| --- | --- | --- |
| Acknowledgement | Menandai pesan telah selesai | Pesan hilang sebelum diproses |
| Retry dengan backoff | Mengulang dengan jeda yang membesar | Dependency sedang pulih |
| Idempotency | Menghasilkan efek sama saat pesan diulang | Pengiriman ganda |
| Dead-letter queue | Memisahkan pesan yang berulang kali gagal | Poison message menghambat antrean |

Idempotency biasanya memakai kunci unik pesan atau identitas operasi. Consumer menyimpan kunci yang telah diproses, sehingga pengiriman ulang tidak membuat transaksi kedua.

Eventual consistency berarti komponen dapat sama-sama benar pada waktu yang berbeda: API telah menerima pekerjaan ketika worker belum selesai. Karena itu, antarmuka harus menampilkan status seperti `queued` atau `processing`, bukan berpura-pura bahwa hasil akhir sudah tersedia.

## Studi Kasus dan Pola Arsitektur

Pada report generation, API membuat job dan worker menghasilkan file lalu mengirim tautannya. Pada payment-order, pembayaran dan perubahan status pesanan dipisahkan oleh event agar kegagalan salah satu layanan dapat dipulihkan. Independent consumers memakai satu event untuk notifikasi, analitik, dan audit tanpa saling memanggil.

Transactional outbox dipakai ketika perubahan database dan penerbitan event harus konsisten. Aplikasi menulis data bisnis dan record outbox dalam satu transaksi database. Relay kemudian membaca outbox dan menerbitkan event, sehingga kegagalan di antara dua penulisan tidak meninggalkan keadaan yang saling bertentangan.

![Dual write yang berisiko dibandingkan transactional outbox dengan relay](diagrams/asinkron-outbox.svg)

| Pola | Masalah yang diselesaikan | Konsekuensi |
| --- | --- | --- |
| Worker queue | Pekerjaan berat tidak menahan request | Hasil tidak langsung tersedia |
| Pub/sub | Banyak layanan bereaksi pada event sama | Urutan dan duplikasi harus ditangani |
| Transactional outbox | Database dan event tetap konsisten | Memerlukan relay dan pembersihan outbox |

Choreography cocok ketika langkah sedikit dan tiap consumer cukup bereaksi pada event. Orchestration atau workflow engine lebih jelas ketika banyak langkah, timeout, dan kompensasi harus dilacak terpusat. Pilihan mekanisme dimulai dari kebutuhan respons, jumlah consumer, kebutuhan replay, ordering, serta cara menangani kegagalan.

## Eksperimen Blocking dan Queue

Demo membandingkan dua arsitektur dengan kapasitas worker yang sengaja sama. Pada versi blocking, client menunggu dan sebagian request ditolak saat slot penuh. Pada versi queue, semua request yang diterima mendapat `202`, lalu antrean menyerap lonjakan sehingga pengguna awal selesai lebih cepat daripada pengguna akhir. Eksperimen satu job menunjukkan `202` tiba sebelum email dan progres dapat diikuti lewat SSE. Jadi, queue memindahkan waktu tunggu dari koneksi HTTP ke job, bukan menambah kapasitas komputasi.

## Eksperimen Skala, Retry, dan Dead-Letter Queue

Lima eksperimen memperlihatkan blocking, queue dengan beban sama, status job melalui SSE, scale-out dan penghentian worker, serta failure dengan retry dan dead-letter queue. Menambah replica worker menguras queue lebih cepat; menghentikan worker membuat job tetap menunggu dan diproses setelah worker kembali. Retry membantu kegagalan sementara, sedangkan kegagalan setelah batas percobaan masuk dead-letter queue. Bila laju kedatangan terus melebihi kapasitas worker, queue terus bertumbuh sehingga sistem tetap memerlukan backpressure atau penambahan kapasitas.
