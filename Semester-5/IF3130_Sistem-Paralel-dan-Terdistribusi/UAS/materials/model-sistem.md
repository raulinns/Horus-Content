---
title: Model Sistem Terdistribusi
---

## Gambaran besar

Materi pengantar menunjukkan bahwa solusi sebuah masalah koordinasi bergantung pada asumsi tentang node dan jaringan. Model sistem adalah kumpulan asumsi tersebut: bagaimana node berperilaku dan gagal, bagaimana jalur komunikasi berperilaku dan gagal, serta asumsi waktu dan urutan pada sistem secara keseluruhan. Algoritma yang benar pada satu model dapat salah pada model lain, sehingga setiap algoritma pada materi berikutnya harus dibaca bersama modelnya.

Materi ini mengikuti urutan slide: asumsi dasar program terdistribusi, model node, model komunikasi, model timing (synchronous, asynchronous, partial synchrony), correctness berupa safety dan liveness, consensus problem dan FLP impossibility, teorema CAP, lalu consistency model.

## Asumsi dasar

Sistem terdistribusi dapat dilihat sebagai sistem komputer biasa yang terdiri atas storage dan komputasi, tetapi lokasi storage dan komputasi dapat terpisah. Program pada sistem terdistribusi berjalan konkuren pada node yang tersebar, terhubung melalui jaringan yang dapat menimbulkan nondeterminism dan kehilangan pesan, serta tidak memiliki shared memory maupun shared clock.

Asumsi tersebut membawa lima implikasi. Setiap node berjalan konkuren. Knowledge bersifat lokal, sehingga informasi tentang node lain atau keadaan global mungkin tidak up to date. Node dapat gagal dan pulih secara independen terhadap node lain. Message dapat tertunda atau hilang. Clock setiap node tidak tersinkron dengan node lain.

Model yang robust memakai asumsi yang paling lemah, sehingga algoritma yang ditulis untuk model itu toleran terhadap berbagai kesalahan. Sebaliknya, asumsi yang lebih kuat memudahkan implementasi tetapi membuat algoritma rapuh ketika asumsi itu dilanggar.

## Model node

Node dimodelkan sebagai komputer dengan kemampuan komputasi dan storage. Node dapat menjalankan program, dapat menulis ke volatile memory yang hilang saat crash dan ke stable state yang bertahan saat crash, serta memiliki local clock yang mungkin tidak akurat. Node menjalankan algoritma secara deterministik: state setelah komputasi dan pesan yang dikirim ditentukan oleh pesan yang diterima dan state lokal saat pesan diterima.

Model kegagalan node terdiri atas tiga tingkat, dari yang paling jinak ke yang paling berat.

| Model kegagalan | Perilaku node yang gagal |
| --- | --- |
| Crash failure | Node hanya dapat gagal dengan berhenti (crash) dan tidak kembali. |
| Crash-recovery | Node gagal dengan berhenti bekerja, tetapi dapat recover dan bergabung kembali. |
| Byzantine | Node dapat gagal dengan perilaku apa pun, termasuk mengirim informasi yang salah atau berbeda kepada node berbeda. |

## Model komunikasi

Komunikasi umumnya dimodelkan sebagai jalur duplex antara dua node dengan urutan FIFO, dan message dapat hilang; model ini disebut unreliable network. Reliable network adalah model yang lebih kuat: message tidak hilang dan tidak pernah tertunda tanpa batas. Network partition terjadi ketika jaringan gagal sehingga sebagian node tidak dapat berkomunikasi dengan sebagian lain, padahal node-node tersebut tetap beroperasi.

Gambar berikut memperlihatkan mengapa kegagalan sulit dideteksi. Ketika node A tidak menerima balasan, A tidak dapat membedakan node B yang crash, pesan yang hilang, dan kanal yang lambat. Failure detector berbasis timeout selalu berhadapan dengan trade-off: timeout pendek mempercepat deteksi tetapi menimbulkan false positive, sedangkan timeout panjang mengurangi false positive tetapi memperlambat deteksi dan dapat menimbulkan false negative.

![Tiga kemungkinan penyebab tidak adanya balasan, serta false positive dan false negative pada failure detection berbasis timeout](diagrams/failure-detection.svg)

## Model timing dan order

Asumsi timing membedakan dua model ekstrem. Synchronous system mengasumsikan proses berjalan sinkron, ada batas waktu maksimum pengiriman pesan antarnode, dan setiap proses memiliki clock yang akurat. Asynchronous system tidak membuat asumsi timing apa pun: proses berjalan dengan kecepatan independen, tidak ada batas waktu pengiriman pesan, dan local clock tidak akurat.

| Aspek | Synchronous system | Asynchronous system |
| --- | --- | --- |
| Kecepatan proses | Sinkron, terbatas | Independen, tidak terbatas |
| Waktu pengiriman pesan | Ada batas maksimum | Tidak ada batas |
| Clock | Akurat | Tidak akurat |
| Deteksi kegagalan | Dapat memakai waktu (timeout pasti benar) | Tidak dapat dipastikan |
| Urutan event | Dapat memakai waktu fisik | Memakai logical clock |

Synchronous system memudahkan banyak hal: kegagalan dapat dideteksi dengan waktu, delay transit dapat diukur, koordinasi dapat berbasis waktu, worst case performance dapat dihitung, dan clock dapat disinkronkan.

Pada model asynchronous, urutan ditentukan dengan logical clock. Setiap proses $p$ menyimpan bilangan bulat $l_p$ dengan nilai awal 0 dan menambahkannya setiap kali terjadi event. Ketika mengirim pesan, proses memberi pesan timestamp sebesar $l_p$. Ketika menerima pesan dengan timestamp $l_m$, proses memperbarui clock-nya menjadi

$$
l_p = \max(l_p, l_m) + 1
$$

Logical clock menjamin relasi happened-before, ditulis $e_1 \to e_2$. Relasi ini berlaku jika $e_1$ dan $e_2$ terjadi pada proses yang sama dan $e_1$ lebih dahulu, jika $e_1$ adalah pengiriman pesan $m$ dan $e_2$ adalah penerimaan pesan $m$, atau jika ada event $e$ dengan $e_1 \to e$ dan $e \to e_2$. Jaminannya adalah: jika $e_1 \to e_2$, maka $t(e_1) < t(e_2)$.

![Tiga proses dengan event a sampai f dan nilai logical clock masing-masing](diagrams/happened-before.svg)

> [!warning] Miskonsepsi umum
> Kebalikan jaminan logical clock tidak berlaku. Dari $t(e_1) < t(e_2)$ tidak dapat disimpulkan $e_1 \to e_2$. Pada gambar, $t(f) = 1 < t(b) = 2$, tetapi $f$ dan $b$ tidak terhubung rantai happened-before sehingga keduanya concurrent. Vector clock pada materi Sinkronisasi Clock menyelesaikan keterbatasan ini.

Sistem nyata berada di antara kedua model ekstrem. Sebagian besar waktu sistem terdistribusi berperilaku sinkron karena ada batas delay maksimum yang berlaku most of the time, tetapi pada saat tertentu, misalnya ketika ada masalah jaringan, sistem menjadi asinkron. Model yang menggambarkan perilaku ini disebut partial synchrony: asumsi sinkron akan terwujud eventually, tetapi kapan terwujudnya tidak diketahui.

## Correctness: safety dan liveness

Correctness sebuah sistem dinyatakan sebagai properties, yaitu pernyataan tentang perilaku sistem. Properties dibagi menjadi dua jenis yang saling melengkapi.

Safety property adalah properti yang tidak pernah dilanggar oleh proses yang benar. Jika safety dilanggar pada waktu $t$, properti itu tidak akan pernah terpenuhi lagi setelah $t$; slide merumuskannya sebagai something bad should never happen. Safety mudah dipenuhi dengan tidak melakukan apa-apa.

Liveness property adalah properti yang akan terpenuhi eventually. Untuk setiap waktu $t$, selalu ada harapan bahwa properti terpenuhi pada suatu waktu $t' \ge t$; rumusannya adalah eventually, something good happens. Tantangan sistem terdistribusi adalah menjamin keduanya sekaligus.

> [!example] Contoh
> Contoh penulis. Pada sistem transfer pesan, "pesan yang diterima tidak pernah berbeda dari pesan yang dikirim" adalah safety: sekali dilanggar, pelanggaran itu tidak dapat dibatalkan. "Setiap pesan yang dikirim suatu saat akan diterima" adalah liveness: pesan yang belum sampai sekarang masih mungkin sampai nanti. Pesan yang hilang selamanya melanggar liveness, bukan safety, karena tidak ada pesan salah yang diterima.

## Consensus problem dan FLP impossibility

Consensus problem adalah masalah mengambil keputusan bersama, dan slide merumuskannya dengan empat properti.

1. Agreement: setiap proses yang benar harus sepakat pada nilai yang sama.
2. Integrity: setiap proses yang benar memutuskan satu nilai, dan nilai itu harus pernah diusulkan oleh sebuah proses.
3. Termination: semua proses suatu saat akan mencapai keputusan.
4. Validity: jika semua proses yang benar mengusulkan nilai $V$ yang sama, semua proses yang benar akan menyepakati $V$.

Agreement, integrity, dan validity adalah safety property, sedangkan termination adalah liveness property. Pembagian ini menjelaskan hasil berikutnya.

Fischer, Lynch, dan Paterson (1985) membuktikan bahwa tidak ada algoritma yang selalu dapat mencapai konsensus dalam waktu tertentu pada asynchronous system, dengan asumsi network reliable dan node gagal dengan crash. Hasil ini disebut FLP impossibility. Konsekuensinya, algoritma konsensus pada asynchronous system harus mengorbankan salah satu properti: liveness atau safety. Paxos dan Raft memilih mempertahankan safety dan mengorbankan liveness ketika sistem sedang asinkron.

> [!warning] Miskonsepsi umum
> FLP tidak berarti konsensus mustahil dalam praktik. FLP hanya menyatakan bahwa tidak ada algoritma yang menjamin terminasi pada setiap eksekusi asynchronous. Pada partial synchrony, yang merupakan kondisi umum, konsensus tetap tercapai begitu jaringan cukup stabil.

## Teorema CAP

Eric Brewer (Fox dan Brewer, 1999) mengajukan teorema CAP: desain sistem hanya dapat memiliki dua dari tiga properti berikut.

- Consistency: setiap node melihat data yang sama pada saat yang sama, sehingga setiap read mengembalikan hasil write terakhir.
- Availability: kegagalan node tidak menghalangi node lain yang tidak gagal untuk tetap melayani, sehingga setiap request mendapat respons non-error, walaupun belum tentu yang paling up to date.
- Partition tolerance: sistem tetap dapat beroperasi meskipun terjadi network partition.

| Jenis sistem | Contoh menurut slide | Perilaku saat partition |
| --- | --- | --- |
| CA (consistency + availability) | Two-phase commit | Tidak dirancang untuk partition; partition membuat protokol terblok. |
| CP (consistency + partition tolerance) | Majority quorum protocol, Paxos | Sisi minoritas menolak melayani agar data tetap konsisten. |
| AP (availability + partition tolerance) | Mekanisme dengan conflict resolution, misalnya Dynamo | Semua sisi tetap melayani; data boleh berbeda lalu direkonsiliasi. |

![Segitiga teorema CAP dengan contoh sistem CA, CP, dan AP serta pilihan saat partition](diagrams/cap-theorem.svg)

Pada WAN atau Internet, partition tidak dapat dihindari. Karena itu pilihan sebenarnya hanya muncul ketika partition terjadi: sistem harus memilih antara consistency dan availability. Sistem dengan strong consistency harus siap tidak available saat partition, sedangkan sistem yang ingin tetap available harus siap dengan consistency yang lebih lemah. Slide merekap bahwa CAP bukan pilihan yang kaku: consistency adalah spektrum dari yang terkuat sampai terlemah, dan availability adalah spektrum antara latency pendek dan latency panjang.

> [!warning] Miskonsepsi umum
> CAP sering dibaca sebagai "pilih dua mana saja secara bebas". Sistem CA hanya bermakna jika jaringan dijamin tidak pernah partition, misalnya dalam satu LAN yang stabil. Pada sistem yang tersebar lewat WAN, partition pasti terjadi, sehingga desainer sebenarnya memilih antara CP dan AP.

> [!example] Contoh
> Contoh penulis. Dua replika layanan pemesanan kursi bioskop berada di dua kota, dan link antarkota putus. Jika kedua replika tetap menerima pemesanan, sistem memilih AP: pengguna tetap terlayani, tetapi kursi yang sama dapat terjual dua kali dan konflik harus diselesaikan setelah link pulih. Jika replika yang tidak dapat menghubungi mayoritas menolak pemesanan, sistem memilih CP: tidak ada kursi ganda, tetapi sebagian pengguna menerima error selama partition.

## Consistency model

Strong consistency bertentangan dengan performance karena memerlukan koordinasi antarnode pada setiap operasi. Consistency model adalah kontrak antara programmer dan sistem: jaminan apa yang diberikan sistem jika programmer mengikuti aturan tertentu, sehingga sistem menjadi predictable. Jika aplikasi dapat berjalan dengan consistency model yang lebih lemah, latency dapat dikurangi pada kondisi normal dan sistem dapat tetap available saat partition.

Secara formal, consistency model mendefinisikan himpunan execution history yang valid. History adalah kumpulan operasi beserta struktur konkurensinya. Jika setiap history yang memenuhi model A juga memenuhi model B, maka A adalah subset dari B dan A disebut lebih kuat (stronger) daripada B.

| Kelompok | Model | Jaminan |
| --- | --- | --- |
| Strong | Linearizable consistency | Setiap operasi terlihat dieksekusi secara atomik dan instan, sesuai urutan real-time. |
| Strong | Sequential consistency | Setiap operasi terlihat atomik dengan urutan yang konsisten di semua client, tetapi tidak harus mengikuti urutan real-time. |
| Weak | Client-centric consistency | Konsistensi terkait sesi client, misalnya client tidak pernah melihat data yang ia tulis hilang atau kembali ke versi lama. |
| Weak | Causal consistency | Konsistensi hanya dijamin pada operasi yang berhubungan sebab-akibat. |
| Weak | Eventual consistency | Semua replika akan konsisten eventually. |

Gambar berikut menempatkan model-model tersebut pada satu spektrum. Semakin ke kanan, koordinasi yang dibutuhkan semakin sedikit, latency turun, dan availability saat partition naik.

![Spektrum consistency model dari linearizable sampai eventual, dan client-centric consistency](diagrams/consistency-models.svg)

Gambar berikutnya menelusuri contoh slide tentang perbedaan linearizable dan sequential. Read pada node C dimulai setelah write selesai menurut waktu nyata, tetapi replikasi belum tiba sehingga read mengembalikan nilai lama. Eksekusi ini tidak linearizable, tetapi tetap sequential karena urutan "read nilai lama, lalu write" konsisten bagi semua client.

![Eksekusi yang sequential tetapi tidak linearizable karena read pada node C tidak melihat write yang sudah selesai](diagrams/linearizable-sequential.svg)

> [!example] Contoh
> Contoh penulis untuk causal consistency. Pengguna A menulis status "Kucing saya hilang", lalu pengguna B membalas "Semoga cepat ketemu". Balasan B bergantung secara kausal pada status A, sehingga causal consistency menjamin tidak ada pengguna yang melihat balasan B sebelum status A. Dua status yang ditulis tanpa saling membaca boleh terlihat dalam urutan berbeda oleh pengguna berbeda.

> [!warning] Miskonsepsi umum
> Huruf C pada CAP berarti consistency antarreplika (setara linearizable), bukan C pada ACID. C pada ACID berarti transaksi menjaga constraint integritas basis data, sedangkan C pada CAP berarti semua replika tampak sebagai satu salinan data yang mutakhir.

Soal terkait: Latihan Model Sistem Terdistribusi pada Peta Soal.
