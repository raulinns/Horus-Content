---
title: Asynchronous Processing
mode: mendalam
---

## Gambaran besar

Aplikasi web terbiasa dengan pola request-response: browser mengirim request, server mengerjakan semuanya, lalu server mengirim response. Pola ini bekerja baik selama pekerjaannya singkat, tetapi menjadi rapuh ketika satu request harus menunggu pekerjaan yang lama, misalnya membuat laporan, mengubah ukuran gambar, atau mengirim email ke banyak penerima. Asynchronous processing (pemrosesan asinkron) menjawab masalah tersebut dengan memisahkan saat sebuah pekerjaan *diterima* dari saat pekerjaan itu *selesai*.

Pemisahan itu membutuhkan beberapa komponen yang saling melengkapi. API menerima pekerjaan dan segera membalas `202 Accepted`, sebuah message broker menyimpan pekerjaan atau event, dan worker atau consumer memprosesnya di latar belakang. Karena pekerjaan kini melewati batas proses dan jaringan, sistem juga harus dirancang untuk kegagalan sebagian: acknowledgement, retry dengan backoff, idempotency, dead-letter queue, dan transactional outbox. Halaman-halaman berikut membahas komponen tersebut sesuai urutan kuliah, kemudian menguji pemahaman itu lewat dua halaman eksperimen dari sesi live demo.

## Request Sinkron dan Asinkron

Permasalahan awalnya dapat dilihat pada sebuah request `POST /reports` yang membutuhkan 30 detik. Di dalam satu request itu, server melakukan query terhadap sekitar 100 ribu baris, menghitung, me-render PDF, mengunggah berkas, lalu mengirim email, dan baru setelah semua langkah selesai server membalas `HTTP 200`. Selama 30 detik tersebut ada tiga hal yang dapat gagal sebelum response tiba: koneksi terkena timeout, pengguna mengklik ulang karena mengira tombolnya tidak bekerja, dan hasilnya hilang karena koneksi terputus padahal pekerjaan sudah selesai di server.

### Ketika HTTP menunggu

Semua masalah tersebut berpusat pada satu hal, yaitu koneksi HTTP yang terus terbuka selama pekerjaan berlangsung. Koneksi terbuka itu menimbulkan empat akibat yang berbeda:

- **Timeout.** Gateway atau reverse proxy di antara browser dan server dapat berhenti menunggu, sehingga pengguna menerima error walaupun server masih bekerja.
- **Poor feedback.** Layar tampak membeku karena tidak ada informasi kemajuan sampai response tiba.
- **Duplicate clicks.** Pengguna mencoba lagi, sehingga pekerjaan yang sama dapat berjalan dua kali.
- **Capacity pressure.** Setiap request yang menunggu menempati satu koneksi atau satu thread di server, sehingga kapasitas habis oleh request yang sebenarnya hanya diam menunggu.

Kuliah menegaskan bahwa *pekerjaan yang lama* dan *request yang lama* adalah dua masalah yang berbeda. Pekerjaan yang lama memang tidak dapat dipercepat oleh perubahan arsitektur, tetapi request yang lama dapat dihindari dengan tidak mengikat pekerjaan itu pada umur satu request.

### Terima sekarang, selesaikan nanti

Gagasan intinya adalah *accept now, finish later*. API hanya melakukan validasi dan mencatat pekerjaan, lalu langsung membalas `202 Accepted`. Pekerjaan itu sendiri dimasukkan ke job queue dan diambil oleh worker. Dengan cara ini response berakhir dalam waktu singkat, sedangkan pekerjaannya tetap berlanjut; client menerima job ID dan memeriksa statusnya kemudian.

Kata "asinkron" di sini perlu dibedakan dari `async`/`await` di JavaScript, karena keduanya memakai kata yang sama dengan batas sistem yang berbeda.

| Aspek | JavaScript `async`/`await` | Distributed async processing |
| --- | --- | --- |
| Batas sistem | Satu proses | Beberapa proses |
| Mekanisme | `await` menjeda fungsi ini, sementara event loop mengerjakan hal lain | API mencatat pekerjaan lalu kembali; worker melanjutkannya nanti |
| Pembawa pekerjaan | Event loop dalam proses yang sama | Broker membawa message antarproses |
| Posisi caller | Caller mungkin masih menunggu hasil | Caller sudah menerima balasan sebelum pekerjaan selesai |

Tabel tersebut menunjukkan bahwa handler Express yang memakai `await` untuk query lambat tetap merupakan request sinkron dari sudut pandang browser, karena browser masih menunggu response. Materi ini membahas kolom kanan, yaitu pemrosesan asinkron yang melintasi proses.

> [!warning] Miskonsepsi umum
> Anggapan yang keliru: handler yang ditulis dengan `async`/`await` sudah merupakan pemrosesan asinkron sehingga masalah timeout selesai. Pernyataan yang benar: `await` hanya membebaskan event loop di dalam satu proses, sedangkan client tetap menunggu sampai handler mengirim response. Timeout dan klik ganda baru hilang ketika pekerjaan dipindahkan ke worker dan API membalas sebelum pekerjaan selesai.

### Timeline request

Perbedaan kedua pola paling mudah dilihat pada sumbu waktu. Diagram berikut menempatkan kedua pola pada sumbu yang sama.

![Timeline request sinkron dibandingkan request asinkron dengan 202 dan worker](diagrams/asinkron-timeline.svg)

Pada pola sinkron, pekerjaan lambat berada di dalam request, sehingga saat diterima dan saat selesai jatuh pada momen yang sama: client baru tahu permintaannya diterima ketika hasilnya datang. Pada pola asinkron, client berhenti menunggu tepat setelah menerima `202` dan job ID, sedangkan worker menjalankan pekerjaan kemudian sampai statusnya ready. Kesimpulan kuliah untuk diagram ini adalah bahwa *acceptance* menjadi momen yang terpisah dari *completion*.

### Pekerjaan foreground dan background

Setelah kedua momen dipisahkan, perancang harus memutuskan langkah mana yang tetap dikerjakan di dalam request (foreground) dan langkah mana yang dipindahkan ke worker (background). Untuk kasus laporan, pembagiannya sebagai berikut.

| Foreground (di dalam request) | Background (di worker) |
| --- | --- |
| Mengautentikasi caller | Melakukan query terhadap dataset besar |
| Memvalidasi input | Membuat berkas laporan |
| Menyimpan job request | Mengunggah artifact hasil |
| Mengembalikan job ID dan status URL | Mengirim tautan unduhan |

Uji batasnya adalah satu pertanyaan: *apa yang harus selesai sebelum API boleh mengatakan "diterima"?* Autentikasi dan validasi harus berada di foreground karena request yang tidak sah atau tidak valid tidak boleh diterima sama sekali. Penyimpanan job request juga harus selesai lebih dahulu, karena job ID yang dikembalikan kepada client harus menunjuk pekerjaan yang benar-benar tercatat; bila tidak, client memegang ID yang tidak dikenal sistem.

### HTTP 202 Accepted

Status code `202 Accepted` menyatakan bahwa request *diterima untuk diproses*, bukan bahwa pekerjaannya berhasil. Agar status ini berguna, API memenuhi tiga kewajiban: mengembalikan identifier, menyediakan cara melihat status, dan mendefinisikan bentuk kegagalan. Contoh body response dari slide:

```json
{
  "jobId": "rpt_123",
  "status": "queued",
  "statusUrl": "/jobs/rpt_123"
}
```

Setelah response ini, client dapat memperoleh perkembangan pekerjaan melalui tiga cara. Polling berarti client memanggil `statusUrl` secara berkala, webhook berarti server memanggil URL milik client ketika pekerjaan selesai, dan live update berarti server mendorong perubahan lewat koneksi seperti Server-Sent Events (SSE) atau WebSocket yang dibahas pada [Progressive Web App dan Teknik Komunikasi](pwa-komunikasi.md).

### Siklus status job

Pilihan cara mana pun membutuhkan satu sumber kebenaran tentang keadaan pekerjaan, yaitu job resource. Job resource menyimpan status dan dapat dibaca melalui `GET /jobs/:id`, yang mengembalikan status, progress, serta result atau error.

![Siklus status job dari QUEUED ke RUNNING lalu SUCCEEDED atau FAILED](diagrams/asinkron-job-lifecycle.svg)

Job dimulai pada status `QUEUED` setelah API membalas `202`, berpindah ke `RUNNING` ketika worker mengambilnya, lalu berakhir pada salah satu dari dua status akhir: `SUCCEEDED` bila berhasil atau `FAILED` bila gagal. Panah putus-putus dari `RUNNING` kembali ke `QUEUED` adalah tambahan penulis yang menghubungkan diagram ini dengan retry pada halaman Reliable Message Processing; slide sendiri hanya menampilkan empat status. Kuliah menyimpulkan bahwa job resource membuat pekerjaan asinkron menjadi *terlihat*, sehingga client tidak perlu menebak apakah pekerjaannya masih berjalan atau sudah hilang.

> [!example] Contoh
> Adaptasi dari slide. Client mengirim `POST /reports` dan menerima `202` dengan `jobId` bernilai `rpt_123`. Panggilan `GET /jobs/rpt_123` beberapa saat kemudian mengembalikan `status: running` dengan progress 40%, dan panggilan berikutnya mengembalikan `status: succeeded` beserta URL berkas. Bila worker gagal permanen, panggilan yang sama mengembalikan `status: failed` beserta pesan error, sehingga UI dapat menampilkan alasan kegagalan alih-alih memutar ikon loading tanpa akhir.

## Event-Driven Architecture

Pemindahan pekerjaan ke worker menimbulkan pertanyaan berikutnya: bagaimana API dan worker berkomunikasi tanpa saling memanggil secara langsung? Event-driven architecture menjawabnya dengan membuat komponen *bereaksi* terhadap fakta dan permintaan yang dibawa oleh broker.

### Producer, broker, consumer

Arsitektur ini memiliki tiga peran. Producer membuat message dan melakukan publish ke broker, broker menyimpan dan merutekan message tersebut, lalu broker melakukan deliver kepada consumer yang menangani message. Sifat terpentingnya adalah producer tidak perlu tahu *kapan* consumer berjalan; consumer bahkan boleh sedang mati ketika message diterbitkan, karena broker menyimpannya sampai consumer siap.

### Anatomi event

Agar consumer dapat bekerja tanpa bertanya balik kepada producer, sebuah event harus menyatakan apa yang terjadi dan membawa konteks yang cukup. Slide memakai event `order.paid` yang terdiri atas tiga bagian:

- **Payload** berisi data bisnis: `orderId: 8472`, `amount: 420000`, `currency: IDR`.
- **Metadata** berisi data tentang event itu sendiri: `eventId: evt_91`, `occurredAt`, dan `version: 1`. Field `eventId` kelak dipakai untuk idempotency, sedangkan `version` dipakai untuk evolusi schema.
- **Routing** berisi data untuk broker: `type: order.paid`, `key: order.8472`, dan `source: payments`. Field `key` menentukan partisi atau antrean tujuan, sehingga event dengan key yang sama dapat diproses berurutan.

### Schema event dan versioning

Karena banyak tim dapat membaca event yang sama, schema event berfungsi sebagai kontrak antartim, bukan detail internal satu layanan. Perubahan schema karena itu dibagi menjadi dua jenis. Perubahan yang *compatible* adalah menambah field opsional, karena consumer lama cukup mengabaikan field yang tidak dikenalnya; slide mencontohkan `order.paid` versi 2 yang menambah `couponCode: PROMO10` sebagai field baru yang opsional. Perubahan yang *breaking* adalah mengganti nama atau menghapus field, serta mengubah tipe atau makna field, karena consumer lama akan membaca data yang salah. Untuk perubahan breaking, producer harus menerbitkan versi event yang baru, bukan mengubah versi yang sedang dipakai.

> [!warning] Miskonsepsi umum
> Anggapan yang keliru: mengubah `amount` dari angka rupiah menjadi angka ribuan rupiah aman karena nama dan tipe field tidak berubah. Pernyataan yang benar: perubahan *makna* field termasuk breaking change. Consumer lama akan tetap membaca `420` sebagai Rp420, sehingga perubahan seperti ini harus diterbitkan sebagai versi event baru.

### Command dan event

Message yang beredar di broker terbagi menjadi dua jenis, dan penamaannya menunjukkan kepemilikan tanggung jawab.

| Aspek | Command | Event |
| --- | --- | --- |
| Contoh | `SendReceipt` | `OrderPaid` |
| Makna | Intent: "tolong lakukan" | Fakta: "hal ini sudah terjadi" |
| Bentuk nama | Kata kerja perintah | Bentuk lampau |
| Penerima | Biasanya satu handler yang dituju | Nol, satu, atau banyak consumer |

Perbedaan ini penting saat merancang. Command dimiliki oleh pihak yang membutuhkan hasilnya dan diarahkan ke satu handler tertentu, sedangkan event dimiliki oleh pihak yang mengalami kejadian dan tidak peduli siapa yang mendengarkan.

### Loose coupling

Manfaat terbesar event terlihat ketika jumlah pihak yang bereaksi bertambah. Dengan direct call, Order API memanggil layanan Email, Analytics, dan Audit satu per satu, sehingga setiap layanan baru menuntut perubahan kode Order API, dan satu layanan yang lambat ikut memperlambat Order API. Dengan event, Order API cukup menerbitkan `OrderCompleted`; layanan baru dapat melakukan subscribe tanpa mengubah Order API. Loose coupling (keterikatan longgar) dengan demikian memindahkan koordinasi dari direct call ke kontrak message. Gagasan yang sama menjadi dasar komunikasi antarlayanan pada [Microservices](microservices.md).

## Broker, Queue, dan Pub/Sub

Seluruh arsitektur event bertumpu pada broker, sehingga perilaku broker menentukan perilaku sistem. Kuliah merangkum peran broker menjadi empat fungsi:

- **Buffer** menyerap lonjakan, sehingga producer dapat menulis lebih cepat daripada kecepatan consumer untuk sementara waktu.
- **Routing** memilih tujuan setiap message.
- **Durability** menyimpan message, sehingga message tidak hilang ketika consumer mati.
- **Delivery** melacak serah terima, yaitu message mana yang sudah diterima dan diproses.

Keempat fungsi itu dirangkum dalam satu kalimat kuliah: broker *menciptakan jarak waktu* antara producer dan consumer.

### Queue dan pub/sub

Broker dapat membagikan message dengan dua pola yang berbeda. Diagram berikut membandingkan keduanya.

![Queue dengan competing consumers dibandingkan pub/sub dengan fan-out](diagrams/asinkron-queue-pubsub.svg)

Pada pola queue, setiap message diterima tepat oleh satu worker yang sedang tersedia. Worker-worker tersebut disebut competing consumers karena mereka bersaing mengambil pekerjaan dari antrean yang sama; pola ini cocok untuk tugas seperti report generation dan image resizing, karena satu laporan cukup dibuat sekali. Menambah worker pada antrean yang sama menaikkan throughput (jumlah pekerjaan selesai per satuan waktu), tetapi urutan menjadi lebih sulit dijaga, karena message `m2` dapat selesai lebih dahulu daripada `m1` bila worker yang memegang `m1` lebih lambat.

Pada pola pub/sub (publish/subscribe), satu event diterima oleh banyak consumer. Setiap subscription menerima salinannya sendiri dan maju secara independen, sehingga Email, Analytics, dan Audit masing-masing memproses `OrderCompleted` tanpa saling menunggu. Pola ini cocok ketika banyak layanan bereaksi terhadap fakta yang sama.

> [!warning] Miskonsepsi umum
> Anggapan yang keliru: pub/sub dengan tiga subscriber sama dengan queue dengan tiga worker, karena keduanya membagi message ke tiga proses. Pernyataan yang benar: queue *membagi* pekerjaan sehingga setiap message diproses satu kali oleh salah satu worker, sedangkan pub/sub *menyalin* event sehingga setiap subscription memproses event yang sama. Laporan yang dikirim lewat pub/sub ke tiga worker akan dibuat tiga kali.

### RabbitMQ sebagai queue broker

RabbitMQ adalah contoh queue broker. Producer tidak menulis langsung ke antrean, tetapi mengirim message ke sebuah exchange, dan exchange merutekan message ke satu atau beberapa queue. Jalur yang dipilih ditentukan oleh routing key pada message dan binding, yaitu aturan yang mengaitkan queue dengan exchange. Pada contoh slide, exchange merutekan message laporan ke `reports.queue` yang dibaca Report Worker dan message email ke `email.queue` yang dibaca Email Worker. Kuliah menekankan bahwa tujuan konseptualnya adalah memahami peran tiap komponen sebelum masuk ke konfigurasi.

### Kafka dan Redpanda sebagai log broker

Kafka dan Redpanda bekerja dengan model yang berbeda, yaitu log. Producer menulis ke sebuah topic, misalnya `order-events`, yang dibagi menjadi beberapa partisi (`P0`, `P1`, `P2`). Setiap partisi adalah log yang hanya bertambah di ujungnya (append), dan setiap message memiliki posisi berurutan yang disebut offset.

Tiga sifat log broker mengikuti dari model tersebut. Pertama, log *menyimpan* message setelah dibaca, sehingga setiap consumer group melacak offset-nya sendiri; pada slide, Group A (email workers) berbagi partisi, sedangkan Group B (analytics) memiliki offset sendiri dan dapat melakukan replay. Kedua, urutan hanya dijamin di dalam satu partisi, dan producer menjaga urutan per entitas dengan memakai key yang sama, misalnya `orderId`, karena key yang sama selalu masuk ke partisi yang sama. Ketiga, Redpanda memakai Kafka API, sehingga client Kafka dapat dipakai tanpa perubahan.

### Memilih queue broker atau log broker

Perbedaan kedua model dirangkum dalam tabel kuliah berikut.

| Aspek | Queue broker (RabbitMQ) | Log broker (Kafka / Redpanda) |
| --- | --- | --- |
| Setelah message ditangani | Dihapus setelah acknowledgement | Tetap di log sampai masa retensi habis |
| Replay event lama | Tidak secara default | Ya, dengan mereset offset consumer |
| Urutan | Per queue; melemah bila ada competing workers | Per partisi (key sama, partisi sama) |
| Skala consumer | Menambah worker pada satu queue | Paling banyak satu consumer per partisi dalam satu group |
| Penggunaan khas | Task queue, aturan routing | Event stream, audit, analytics, banyak pembaca |

Pola pada tabel ini dapat diringkas dengan satu pertanyaan, yaitu apa yang seharusnya terjadi pada message setelah ditangani. Bila message adalah *tugas* yang selesai setelah dikerjakan, queue broker lebih sesuai. Bila message adalah *catatan fakta* yang mungkin dibaca ulang oleh pembaca baru atau dianalisis ulang, log broker lebih sesuai.

> [!example] Contoh
> Buatan penulis. Topic `order-events` memiliki 3 partisi, dan Group A menjalankan 4 consumer. Karena satu partisi hanya dibaca oleh satu consumer dalam satu group, paling banyak 3 consumer yang aktif dan consumer keempat menganggur. Menambah consumer di atas jumlah partisi karena itu tidak menaikkan throughput; yang perlu ditambah adalah jumlah partisi.

## Reliable Message Processing

Begitu pekerjaan melintasi proses dan jaringan, kegagalan sebagian menjadi keadaan normal: worker dapat crash, jaringan dapat putus, dan layanan pihak ketiga dapat menolak sementara. Bagian ketiga kuliah membahas lima mekanisme yang membuat pemrosesan tetap benar dalam keadaan tersebut.

### Acknowledgement

Mekanisme pertama memisahkan dua momen yang sering dianggap sama, yaitu *delivery* dan *keberhasilan pemrosesan*. Broker mengirim message ke worker, worker memprosesnya, lalu worker mengirim ACK (acknowledgement) *setelah* pemrosesan berhasil. Bila worker crash sebelum mengirim ACK, broker menganggap message belum diproses dan dapat mengirimkannya ulang ke worker lain.

Konsekuensi mekanisme ini harus diterima secara sadar. Bila worker sudah selesai mengirim email tetapi crash tepat sebelum ACK, broker akan mengirim ulang message tersebut, sehingga message yang sama dapat diproses lebih dari sekali. Dengan kata lain, acknowledgement mencegah message hilang, tetapi membuka kemungkinan message ganda; masalah ganda ini diselesaikan oleh idempotency.

### Retry dan backoff

Mekanisme kedua menangani kegagalan yang bersifat sementara (transient error), misalnya database yang sedang sibuk atau layanan email yang membatasi laju. Untuk kegagalan seperti ini, mencoba ulang adalah tindakan yang wajar, tetapi mencoba ulang *segera* justru menambah beban pada dependency yang sedang bermasalah. Backoff memberi jeda yang makin panjang di antara percobaan, sehingga dependency punya waktu untuk pulih. Slide mencontohkan jeda 1 s sebelum attempt 2 dan 5 s sebelum attempt 3.

Salah satu cara menuliskan pola tersebut adalah exponential backoff, dengan $d_n$ sebagai jeda sebelum retry ke-$n$, $b$ sebagai jeda dasar, dan $f$ sebagai faktor pengali:

$$
d_n = b \cdot f^{\,n-1}
$$

Dengan $b = 1$ s dan $f = 5$, rumus ini menghasilkan $d_1 = 1$ s dan $d_2 = 5$ s, sesuai slide, lalu $d_3 = 25$ s bila retry dilanjutkan; nilai $f = 5$ dan $d_3$ adalah turunan penulis dari dua angka slide. Dua pengaman melengkapi rumus ini. Batas jumlah attempt (max attempts) mencegah loop tanpa akhir, sedangkan jitter menambahkan komponen acak pada jeda, misalnya memilih jeda acak antara $0$ dan $d_n$, agar ribuan job yang gagal bersamaan tidak mencoba ulang pada detik yang sama dan menciptakan lonjakan baru.

> [!example] Contoh
> Buatan penulis, dihitung ulang dengan skrip. Dengan $b = 2$ s dan $f = 2$, jeda sebelum attempt 2 sampai attempt 6 adalah 2 s, 4 s, 8 s, 16 s, dan 32 s, sehingga total waktu tunggu sebelum attempt 6 adalah 62 s. Dengan jeda tetap 2 s, total waktu tunggu untuk lima retry hanya 10 s, tetapi dependency yang sedang pulih dihantam setiap 2 detik.

> [!warning] Miskonsepsi umum
> Anggapan yang keliru: semua error layak di-retry. Pernyataan yang benar: retry hanya bermanfaat untuk transient error. Input yang tidak valid atau data yang rusak akan gagal dengan cara yang sama pada setiap attempt, sehingga retry hanya membuang kapasitas; message seperti ini harus segera diarahkan ke dead-letter queue.

### Duplicate delivery dan idempotency

Mekanisme ketiga menjawab masalah message ganda yang muncul dari acknowledgement dan retry. Sebuah handler disebut idempotent bila memprosesnya berkali-kali menghasilkan efek yang sama dengan memprosesnya satu kali. Caranya adalah memeriksa key yang stabil sebelum menimbulkan efek samping: ketika message dengan `eventId: evt_91` tiba untuk kedua kalinya, handler bertanya "apakah `evt_91` sudah pernah diproses?" dan, karena jawabannya ya, handler tidak menagih atau mengirim ulang. Hasilnya adalah tepat satu efek samping: tagihan terjadi sekali dan email terkirim sekali.

Key yang dipakai harus stabil, yaitu message key atau business key yang sama pada setiap pengiriman ulang, bukan nilai baru seperti timestamp penerimaan. Handler juga perlu menyimpan hasil pemrosesan bersama key tersebut, sehingga pengiriman ulang dapat dijawab dengan hasil yang sama.

```js
// Sketsa handler idempotent (ilustrasi penulis)
async function handleOrderPaid(event) {
  const seen = await db.processed.findOne({ eventId: event.eventId });
  if (seen) {
    return seen.result; // pengiriman ulang: jangan ulangi efek samping
  }
  const result = await sendReceipt(event.payload.orderId);
  await db.processed.insert({ eventId: event.eventId, result: result });
  return result;
}
```

Sketsa tersebut masih memiliki celah kecil bila dua worker memproses message yang sama pada saat bersamaan. Di sistem nyata, celah ini ditutup dengan unique constraint pada kolom `eventId`, sehingga hanya satu penyisipan yang berhasil.

### Dead-letter queue

Mekanisme keempat menangani message yang tidak akan pernah berhasil, yang disebut poison message. Tanpa penanganan khusus, message seperti ini terus di-retry dan menghambat message sehat di belakangnya. Dead-letter queue (DLQ) adalah antrean terpisah tempat message dipindahkan setelah batas attempt habis.

![Retry dengan backoff 1 s dan 5 s, ACK saat sukses, dan dead-letter queue setelah tiga kegagalan](diagrams/asinkron-retry-dlq.svg)

Diagram tersebut menunjukkan alur lengkapnya. Message dari main queue dicoba pada attempt 1; kegagalan diikuti jeda 1 s dan attempt 2, lalu jeda 5 s dan attempt 3. Attempt mana pun yang berhasil mengirim ACK, sehingga message selesai. Bila attempt 3 juga gagal, message diparkir di DLQ, dan message lain di main queue tetap mengalir. Kuliah menyebut tiga langkah operasional untuk DLQ, yaitu *observe* (amati isi DLQ), *repair* (perbaiki penyebabnya), dan *replay* (kirim ulang message ke main queue).

### Eventual consistency

Mekanisme kelima bukan teknik, melainkan sifat yang harus diterima dan dikomunikasikan. Karena komponen memproses event pada waktu yang berbeda, komponen-komponen itu dapat benar pada momen yang berbeda. Slide mencontohkan tiga momen: pada waktu 0 Order API sudah mencatat `status: paid`, pada waktu +2 s Email Service masih mencatat `receipt: pending`, dan pada waktu +5 s Customer View menampilkan `receipt: sent`. Tidak ada komponen yang salah; sistem hanya belum mencapai keadaan konsisten. Eventual consistency berarti semua komponen akhirnya mencapai keadaan yang sama bila tidak ada perubahan baru, dan konsekuensinya bagi UI adalah menampilkan status "sedang diproses" alih-alih berpura-pura semuanya terjadi seketika.

> [!warning] Miskonsepsi umum
> Anggapan yang keliru: eventual consistency berarti data boleh tidak konsisten selamanya. Pernyataan yang benar: ketidaksesuaian hanya bersifat sementara dan dibatasi oleh waktu pemrosesan, retry, dan DLQ. Bila sebuah event masuk DLQ dan tidak pernah di-replay, sistem memang tidak akan pernah konsisten; karena itu DLQ wajib dipantau.

## Studi Kasus dan Pola Arsitektur

Mekanisme pada halaman sebelumnya baru bermakna ketika dirangkai menjadi arsitektur. Kuliah memberikan beberapa studi kasus, masing-masing dengan pertanyaan diskusi.

### Report generation

Studi kasus pertama merangkai pola *accept now, finish later*. Report API menyimpan job ke Jobs DB, memasukkan pekerjaan ke Report Queue, lalu langsung membalas `202` beserta `jobId`. PDF Worker mengambil job dari Report Queue, membuat PDF, menyimpannya ke object storage, lalu mengirim email berisi tautan.

Pertanyaan diskusinya adalah di mana status, retry, idempotency, dan URL akhir disimpan. Jawaban yang konsisten dengan materi adalah sebagai berikut (jawaban penulis):

- **Status** disimpan di Jobs DB, karena job resource `GET /jobs/:id` membacanya dan status harus bertahan walaupun worker mati.
- **Retry** dikelola oleh queue atau broker bersama jumlah attempt yang tercatat pada job, sehingga worker tidak perlu mengingat percobaan sebelumnya.
- **Idempotency** memakai `jobId` sebagai key: worker memeriksa di Jobs DB apakah job tersebut sudah `SUCCEEDED` sebelum membuat PDF atau mengirim email lagi.
- **URL akhir** disimpan di Jobs DB setelah berkas berada di object storage, sehingga status `SUCCEEDED` dan URL hasil selalu muncul bersama.

### Payment dan order processing

Studi kasus kedua menunjukkan bahaya yang lebih halus. Payment callback dari payment gateway tiba di Payment API, yang memverifikasi dan mencatat pembayaran ke transaction database, lalu menerbitkan `PaymentConfirmed`. Event itu diterima oleh layanan Order (mengubah status menjadi paid), Inventory (melakukan reservasi stok), dan Receipt (mengirim kuitansi). Pertanyaan kritisnya adalah apa yang harus di-commit sebelum event diterbitkan.

### Transactional outbox

Pertanyaan tersebut mengarah pada masalah dual write, yaitu menulis ke dua sistem (database dan broker) tanpa transaksi bersama. Diagram berikut membandingkan dual write dengan solusinya.

![Dual write yang berisiko dibandingkan transactional outbox dengan relay](diagrams/asinkron-outbox.svg)

Pada dual write, Payment API berhasil melakukan commit ke database, lalu publish ke broker gagal atau proses crash di antara kedua langkah. Akibatnya order sudah tercatat paid, tetapi event tidak pernah terbit, sehingga stok tidak direservasi dan kuitansi tidak terkirim. Membalik urutannya juga tidak menolong, karena event dapat terbit untuk pembayaran yang kemudian gagal di-commit.

Transactional outbox menyelesaikan masalah ini dengan menulis fakta dan event dalam *satu* transaksi database: baris di tabel `payments` dan baris di tabel `outbox` di-commit bersama, sehingga keduanya ada atau keduanya tidak ada. Sebuah relay kemudian membaca tabel `outbox` dan menerbitkan event ke broker setelah commit. Relay ini dapat menerbitkan event yang sama dua kali, misalnya bila relay crash setelah publish tetapi sebelum menandai baris outbox sebagai terkirim; karena itu consumer tetap harus idempotent. Outbox dan idempotency dengan demikian saling melengkapi: outbox menjamin event tidak hilang, sedangkan idempotency menjamin event ganda tidak menimbulkan efek ganda.

### Consumer yang independen

Studi kasus berikutnya menunjukkan manfaat pub/sub ketika satu consumer gagal. Event `OrderCompleted` diterima oleh Email (pesan kepada pelanggan), Analytics (metrik konversi), dan Audit (catatan yang tidak dapat diubah). Ketika Analytics offline, Email dan Audit tetap berjalan, dan Analytics mengejar ketertinggalan setelah pulih karena broker menyimpan event untuk subscription-nya. Dengan direct call, kegagalan Analytics akan menggagalkan atau memperlambat seluruh proses penyelesaian order.

### Choreography dan orchestration

Ketika alur terdiri atas banyak langkah, ada dua cara mengoordinasikannya. Pada choreography, setiap layanan bereaksi terhadap event sebelumnya, misalnya Order memicu Payment dan Payment memicu Inventory; tidak ada pihak yang memiliki keseluruhan alur. Pada orchestration, sebuah workflow engine seperti Temporal memanggil langkah-langkah (reserve stock, charge payment, send ticket), menyimpan progres, melakukan retry per langkah, menjalankan timer, dan membatalkan langkah sebelumnya bila langkah berikutnya gagal.

Choreography sederhana untuk fan-out, tetapi alurnya tersebar di banyak layanan dan sulit dilacak ketika langkahnya banyak. Orchestration menambah satu komponen, tetapi membuat alur panjang terlihat dan dapat dibatalkan. Kuliah memberi aturannya: gunakan workflow untuk banyak langkah, penantian yang lama, atau kebutuhan undo, dan gunakan pub/sub untuk fan-out sederhana.

### Kerangka keputusan

Seluruh pilihan mekanisme dirangkum dalam tabel keputusan kuliah berikut.

| Mekanisme | Paling tepat ketika | Pengalaman client | Contoh |
| --- | --- | --- | --- |
| HTTP request-response | Hasil dibutuhkan sekarang | Menunggu hasil | Validasi login |
| Background job | Satu aplikasi memiliki pekerjaan lambat | `202` + status | Laporan PDF |
| Queue | Satu tugas butuh satu worker | Hasil menyusul | Image resize |
| Pub/sub | Banyak layanan bereaksi | Tidak ada satu response tunggal | Order selesai |
| WebSocket / SSE | Server mendorong pembaruan | Koneksi tetap terbuka | Progress atau live feed |
| Workflow engine | Banyak langkah, penantian, atau undo | Status atau hasil menyusul | Pembelian tiket, booking |

Empat kriteria pemilihnya adalah waktu response (apakah hasil dibutuhkan sekarang), kepemilikan (siapa yang memiliki pekerjaan), fan-out (berapa banyak pihak yang bereaksi), dan arah pembaruan (apakah server perlu mendorong data ke client). Tabel ini juga menunjukkan bahwa mekanisme-mekanisme tersebut tidak saling meniadakan: satu fitur sering memakai background job, pub/sub, dan SSE sekaligus.

> [!example] Contoh
> Adaptasi dari tantangan arsitektur di slide (pembelian tiket acara kampus). Pembayaran diverifikasi secara sinkron agar mahasiswa langsung tahu apakah pembayarannya diterima, dan Payment API menulis pembayaran beserta event `TicketPurchased` ke outbox dalam satu transaksi. Event tersebut diterbitkan lewat pub/sub kepada layanan tiket, analytics, dan audit. Pembuatan dan pengiriman tiket menjadi background job dengan status yang dapat dibaca client, sedangkan sisa kapasitas acara didorong ke browser lewat SSE atau WebSocket. Langkah yang wajib idempotent adalah penerbitan tiket dengan key `paymentId`, karena callback pembayaran dan relay outbox dapat terkirim lebih dari sekali, dan mahasiswa tidak boleh menerima dua tiket atau kuota berkurang dua kali untuk satu pembayaran.

## Eksperimen Blocking dan Queue

Sesi live demo menguji tiga aturan penutup kuliah pada sistem nyata: *accept early* (kembalikan `202` dan job ID), *decouple with messages* (letakkan broker di antara producer dan consumer), dan *design for retries* (anggap kegagalan sebagai hal normal). Repositori demo menjalankan kedua arsitektur dengan Docker Compose pada satu mesin.

### Skenario dan dua arsitektur

Skenarionya adalah tombol Generate report yang membuat berkas CSV lalu mengirimkannya lewat email. Setiap laporan melewati tiga langkah: query database dengan durasi tetap `REPORT_MS`, pembuatan baris CSV dengan durasi `rows` dikali `ROW_MS` sehingga laporan besar lebih lama, dan pengiriman email melalui SMTP ke Mailpit sebagai efek samping yang terlihat. Pertanyaan pemicunya adalah apa yang terjadi ketika 30 pengguna mengklik Generate pada saat bersamaan.

Demo membandingkan dua arsitektur dengan kapasitas yang sama. Pada skenario sinkron, client menunggu, Service A memanggil Service B dan ikut menunggu, lalu Service B membuat laporan dan mengirim email. Pada skenario queue, client menerima `202`, Service A menambahkan job ke Redis queue, lalu Worker B mengambil job dan mengirim email. Hanya Service B yang dibatasi, yaitu sebanyak `WORKER_REPLICAS` dikali `WORKER_CONCURRENCY` slot, dan batas itu identik pada kedua skenario; satu-satunya yang berubah adalah arsitekturnya.

### Instrumen dan pengaturan

Pengaturan demo disimpan dalam berkas `.env`, dan nilai awalnya sebagai berikut.

| Variabel | Nilai awal | Arti |
| --- | --- | --- |
| `WORKER_REPLICAS` | 2 | Jumlah container Service B |
| `WORKER_CONCURRENCY` | 2 | Jumlah laporan per container pada saat bersamaan |
| `REPORT_MS` | 1000 | Waktu query database simulasi (ms) |
| `ROW_MS` | 1 | Waktu membuat satu baris (ms) |
| `SUCCESS_RATE` | 1 | Peluang satu attempt berhasil |
| `DLQ_ENABLED` | false | Retry dan dead-letter queue aktif atau tidak |
| `JOB_ATTEMPTS` | 3 | Jumlah percobaan sebelum masuk DLQ |

Dua skrip menjadi alat ukurnya. Skrip `load-test.js` mensimulasikan pengguna dengan argumen jumlah total, laju kedatangan per detik, dan ukuran laporan opsional, lalu mencetak tabel status code; dalam mode queue, skrip ini juga mengikuti setiap job sampai emailnya terkirim. Skrip `watch-stats.js` menampilkan setiap detik jumlah job waiting, active, completed, failed, dan dlq, beserta bar panjang antrean. Nilai `REPORT_MS` dan `ROW_MS` tidak pernah diubah antareksperimen, sehingga setiap run mengerjakan jumlah pekerjaan yang sama dan hasilnya dapat dibandingkan.

Kapasitas Service B dan throughput-nya dapat dihitung dari pengaturan tersebut. Dengan $c$ sebagai jumlah slot dan $S$ sebagai durasi satu job, throughput maksimum $X$ adalah:

$$
c = \text{WORKER\_REPLICAS} \cdot \text{WORKER\_CONCURRENCY}, \qquad X = \frac{c}{S}
$$

> [!example] Contoh
> Dihitung ulang dengan skrip; ukuran laporan 500 baris adalah asumsi penulis yang diambil dari contoh nilai pada slide. Kapasitas baseline adalah $c = 2 \cdot 2 = 4$ slot. Durasi satu job adalah $S = 1000 + 500 \cdot 1 = 1500$ ms atau 1,5 s, sehingga throughput maksimum $X = 4 / 1{,}5 \approx 2{,}67$ laporan per detik. Beban demo adalah 30 pengguna dengan laju 10 per detik, sehingga semua request tiba dalam kurun 2,9 s, jauh lebih cepat daripada kemampuan Service B.

### Eksperimen 1: blocking, client menunggu

Eksperimen pertama menjalankan profil `sync` dan mengirim 30 pengguna dengan laju 10 per detik. Hasil yang diamati demo adalah hanya sebagian kecil request yang berhasil, sedangkan sebagian besar menerima `503`. Penyebabnya adalah tidak adanya tempat menunggu: ketika keempat slot Service B sedang penuh, request baru tidak dapat diparkir di mana pun, sehingga request itu ditolak, walaupun slot akan kosong kembali beberapa saat kemudian. Inilah capacity pressure dari halaman Request Sinkron dan Asinkron dalam bentuk nyata.

Pertanyaan lanjutan demo adalah apakah menambah replika B memperbaiki masalah ini. Jawabannya hanya sebagian, karena tambahan replika menambah jumlah request yang lolos tetapi tidak mengubah sifat dasarnya: setiap lonjakan yang melebihi jumlah slot tetap ditolak.

> [!example] Contoh
> Model penulis, dihitung ulang dengan skrip. Asumsikan Service B langsung membalas `503` bila tidak ada slot kosong saat request tiba, dengan durasi job 1,5 s dan kedatangan 30 request pada laju 10 per detik. Dengan 4 slot, 8 request menerima `200` dan 22 menerima `503`: empat request pertama mengisi slot, request berikutnya ditolak sampai detik ke-1,5, lalu empat request lagi masuk. Dengan 6 slot (tiga replika), hasilnya 12 berhasil dan 18 ditolak. Angka pastinya bergantung pada implementasi demo, tetapi polanya sesuai pengamatan slide: sebagian besar ditolak, dan replika tambahan hanya menggeser batasnya.

### Eksperimen 2: queue, terima sekarang dan selesaikan nanti

Eksperimen kedua mengulang beban yang sama dengan profil `queue` sambil memantau antrean lewat `watch-stats.js`. Hasilnya, semua pengguna menerima `202` dan semua laporan akhirnya terkirim seiring waktu. Request yang sebelumnya ditolak kini menunggu di Redis queue, sehingga broker berperan sebagai buffer. Kapasitas Service B tidak berubah sama sekali; yang berubah adalah request kini memiliki tempat menunggu.

Pertukaran (trade-off) yang dibayar terlihat pada waktu tunggu. Pengguna awal menerima email dengan cepat, sedangkan pengguna terakhir menunggu jauh lebih lama karena job-nya berada di ujung antrean. Pengguna tetap lebih diuntungkan, karena tidak ada permintaan yang hilang dan setiap pengguna tahu permintaannya diterima, tetapi latensi end-to-end bagi pengguna terakhir bertambah.

> [!example] Contoh
> Dihitung ulang dengan skrip menggunakan antrean FIFO, 4 slot, dan durasi job 1,5 s. Pengguna pertama tiba pada detik 0 dan menerima email pada detik 1,5. Pengguna ke-30 tiba pada detik 2,9, mulai diproses pada detik 10,6, dan menerima email pada detik 12,1, sehingga ia menunggu 9,2 s sejak klik; waktu tunggu terlamanya di antrean adalah 7,7 s. Ke-30 laporan selesai pada detik 12,1, sesuai throughput sekitar 2,67 laporan per detik.

### Eksperimen 3: mengamati satu job

Eksperimen ketiga menaikkan `REPORT_MS` menjadi 20000 agar satu job berjalan lama, lalu mengirim satu request dan mencatat `jobId` serta `eventsUrl` dari response `202`. Client kemudian mengikuti event job tersebut dengan `curl -N` ke endpoint `/reports/<jobId>/events`, yaitu stream Server-Sent Events; opsi `-N` mematikan buffering sehingga setiap event langsung tercetak. Hasil yang diamati adalah `202` tiba jauh sebelum email muncul di Mailpit.

Eksperimen ini menghubungkan dua konsep kuliah. Saat client menerima `202`, laporan belum selesai: API benar karena job sudah tercatat, worker benar karena job sedang berjalan, dan inbox benar karena email memang belum dikirim, sehingga setiap komponen benar pada momennya masing-masing sesuai eventual consistency. Walaupun response HTTP sudah berakhir, client tetap memperoleh pembaruan melalui salah satu dari tiga cara: polling, SSE, atau webhook. SSE cocok untuk UI yang terbuka dan ingin menampilkan progres, polling paling sederhana dan tahan terhadap proxy, sedangkan webhook cocok ketika client adalah server lain yang tidak terus membuka koneksi.

Demo terkait: Simulasi Antrean Job di Laboratorium menjalankan ulang eksperimen ini dengan jumlah worker, durasi job, dan pola kegagalan yang dapat diubah.

## Eksperimen Skala, Retry, dan Dead-Letter Queue

Dua eksperimen terakhir menguji aturan *decouple with messages* dan *design for retries*: apa yang terjadi bila jumlah worker diubah atau worker dimatikan, dan apa yang terjadi bila pekerjaan sering gagal.

### Eksperimen 4: menambah worker, lalu mematikannya

Bagian A menjalankan tiga replika worker dengan beban yang sama, dan hasilnya antrean terkuras lebih cepat. Penambahan worker berhasil di sini, berbeda dari penambahan replika pada skenario sinkron, karena worker *menarik* pekerjaan dari antrean yang sama. Setiap worker baru langsung menambah throughput tanpa koordinasi dengan API, sedangkan pada skenario sinkron request yang tiba saat slot penuh sudah terlanjur ditolak sebelum replika tambahan sempat membantu.

Bagian B menghentikan worker di tengah load test dengan `docker compose stop worker-b`, mengamati antrean, lalu menyalakannya kembali. Selama worker mati, API tetap membalas `202`, karena API hanya perlu menulis ke antrean dan tidak bergantung pada worker; antrean bertambah panjang lalu terkuras kembali setelah worker hidup. Hasil yang dicatat demo adalah drain lebih cepat dan tidak ada job yang hilang, yang merupakan wujud competing consumers dan decoupling.

Pertanyaan lanjutan demo adalah apakah dengan tiga worker job selesai sesuai urutan pengiriman. Jawabannya tidak dijamin, karena beberapa worker bekerja paralel dan job yang dimulai belakangan dapat selesai lebih dulu. Untuk laporan yang saling independen, hal ini tidak menjadi masalah; untuk event yang harus berurutan per entitas, urutan perlu dijaga dengan key atau partisi seperti pada log broker.

> [!example] Contoh
> Dihitung ulang dengan skrip. Dengan 3 replika dan concurrency 2, kapasitas menjadi 6 slot dan throughput $X = 6 / 1{,}5 = 4$ laporan per detik. Ke-30 laporan selesai pada detik 8,0, bukan 12,1, dan pengguna terakhir menerima email 5,1 s setelah klik. Pada bagian B, bila worker mati selama 2 s ketika request tiba 10 per detik, sekitar 20 job tambahan menumpuk di antrean, semuanya tetap menerima `202`.

### Eksperimen 5: kegagalan, retry, dan DLQ

Eksperimen kelima menurunkan `SUCCESS_RATE` menjadi 0,3, sehingga setiap attempt hanya berhasil dengan peluang 30%, lalu menjalankan beban yang sama dalam tiga mode. Pada mode sinkron, laporan yang gagal langsung menjadi error bagi pengguna. Pada mode queue tanpa retry, job yang gagal tercatat failed dan berhenti di sana. Pada mode queue dengan `DLQ_ENABLED=true` dan `JOB_ATTEMPTS=3`, retry memulihkan banyak job, dan sisanya masuk DLQ yang dapat diperiksa melalui `GET /dlq` dan dikirim ulang melalui `POST /dlq/<id>/retry`.

Pertanyaan bonus demo meminta perkiraan tingkat keberhasilan dari `SUCCESS_RATE` dan `JOB_ATTEMPTS`. Bila setiap attempt independen dengan peluang berhasil $p$ dan jumlah attempt maksimum $k$, job hanya gagal total bila semua attempt gagal, sehingga peluang berhasilnya adalah:

$$
P_{\text{berhasil}} = 1 - (1 - p)^k
$$

> [!example] Contoh
> Dihitung ulang dengan skrip, dengan asumsi attempt saling independen. Tanpa retry, $P = 0{,}3$, sehingga dari 30 laporan diharapkan sekitar 9 berhasil. Dengan $k = 3$, peluang gagal total adalah $0{,}7^3 = 0{,}343$, sehingga $P = 0{,}657$: sekitar 19,71 laporan berhasil dan 10,29 masuk DLQ. Harga yang dibayar adalah beban kerja, karena rata-rata satu job memerlukan $1 + 0{,}7 + 0{,}49 = 2{,}19$ attempt, atau sekitar 65,7 attempt untuk 30 job. Menaikkan $k$ menjadi 5 hanya menaikkan $P$ menjadi sekitar 0,832, sehingga retry tidak pernah menjamin semua job berhasil.

Pertanyaan diskusinya adalah mengapa job gagal diparkir di DLQ alih-alih di-retry selamanya. Retry tanpa batas menghabiskan slot worker untuk poison message dan menghambat job sehat, sedangkan DLQ mengisolasi job itu agar dapat diamati, diperbaiki, dan di-replay. Pertanyaan lanjutannya lebih tajam: bila sebuah job gagal *setelah* email terkirim lalu di-retry, pengguna akan menerima email ganda. Inilah alasan langkah pengiriman email harus idempotent, misalnya dengan mencatat `jobId` yang emailnya sudah terkirim dan melewati pengiriman bila catatan itu sudah ada.

### Menghubungkan hasil dengan konsep

Hasil kelima eksperimen dirangkum oleh slide penutup demo sebagai berikut.

| Eksperimen | Yang terlihat | Konsep kuliah |
| --- | --- | --- |
| Blocking | Hanya sedikit yang berhasil, sebagian besar mendapat `503` | HTTP menunggu, capacity pressure |
| Queue | Semua mendapat `202`, selesai seiring waktu | Broker sebagai buffer, `202 Accepted` |
| Satu job | `202` jauh sebelum email | Siklus job, eventual consistency |
| Skala dan stop | Drain lebih cepat, tidak ada yang hilang | Competing consumers, decoupling |
| Kegagalan | Retry memulihkan banyak job, sisanya masuk DLQ | Retry dan backoff, DLQ, idempotency |

Dua batas melengkapi gambaran ini. Pertama, queue juga membutuhkan batas: bila burst sangat cepat dikirim terus-menerus, antrean hanya terus memanjang, sehingga panjang antrean perlu dibatasi atau laju producer perlu di-rate-limit. Kedua, queue dapat menjadi berlebihan ketika pekerjaannya cepat dan pengguna membutuhkan jawabannya seketika, misalnya validasi login; untuk kasus seperti itu request-response biasa lebih sederhana dan lebih tepat. Pengukuran latensi, throughput, dan panjang antrean yang dipakai untuk mengambil keputusan tersebut dibahas lebih lanjut pada [Performance Engineering](performa.md) dan [Observability](observability.md).

> [!warning] Miskonsepsi umum
> Anggapan yang keliru: queue menambah kapasitas sistem. Pernyataan yang benar: queue tidak menambah kapasitas pemrosesan sama sekali; throughput tetap ditentukan oleh jumlah slot worker dibagi durasi job. Queue hanya memindahkan kelebihan beban dari *ditolak* menjadi *menunggu*. Bila laju kedatangan terus-menerus melebihi throughput, antrean tumbuh tanpa batas, sehingga worker tetap harus ditambah atau producer dibatasi.

Soal terkait: Latihan Asynchronous Processing pada Peta Soal.
