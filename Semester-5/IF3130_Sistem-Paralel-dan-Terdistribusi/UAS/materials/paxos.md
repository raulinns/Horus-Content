---
title: Paxos
---

## Gambaran besar

Replikasi menyembunyikan kegagalan, tetapi semua replika harus sepakat tentang nilai dan urutan perubahan. Konsensus menyelesaikan masalah ini. Materi ini mencakup bagian kedua kuliah Fault Tolerant dan Consensus serta kuliah Paxos: syarat konsensus, peran dan dua fase Paxos, alasan Paxos aman, dan keterbatasan liveness-nya. Raft, yang menyusun ulang gagasan yang sama agar lebih mudah dipahami, dibahas pada materi berikutnya.

## Masalah konsensus

Tujuan konsensus: sekelompok proses sepakat atas satu hasil. Semua proses harus memilih nilai yang sama, dan nilai itu harus diusulkan oleh paling tidak satu proses (algoritma tidak boleh mengarang nilai). Syarat formalnya:

| Syarat | Makna | Jenis |
| --- | --- | --- |
| Validity | Hanya nilai yang diusulkan yang boleh dipilih. | Safety |
| Uniform agreement | Tidak ada dua node yang memilih nilai berbeda. | Safety |
| Integrity | Sebuah node hanya memilih satu nilai. | Safety |
| Termination (progress) | Setiap node pada akhirnya memutuskan suatu nilai. | Liveness |

Hasil FLP (dibahas di materi Model Sistem Terdistribusi) menyatakan tidak ada algoritma deterministik yang menjamin keempat syarat sekaligus pada sistem asinkron jika satu proses saja boleh crash. Paxos dan Raft memilih untuk selalu menjaga safety dan hanya menjamin termination ketika sistem cukup stabil (pesan sampai dalam waktu wajar dan satu leader terpilih).

> [!warning] Miskonsepsi umum
> Two-phase commit bukan solusi konsensus yang fault tolerant. 2PC dapat terblok selamanya jika koordinator crash pada fase kedua, sedangkan Paxos tidak terblok selama mayoritas proses berjalan.

## Peran dalam Paxos

Paxos (Lamport) adalah algoritma konsensus terdistribusi yang fault tolerant. Paxos tidak terblok selama mayoritas proses berjalan: untuk menoleransi kegagalan $P$ proses dibutuhkan $2P+1$ proses. Tujuannya menyediakan urutan event yang konsisten untuk banyak client; setiap mesin sepakat atas nilai yang diusulkan, dan Paxos menjamin tidak ada mesin yang mengaitkan nilai itu dengan event lain. Paxos bersifat abortable: request client dapat ditolak dan client harus mengirim ulang.

Peran dalam Paxos (satu node dapat memegang beberapa peran sekaligus):

| Peran | Tugas |
| --- | --- |
| Client | Mengirim request ke proposer dan menunggu hasil. |
| Proposer | Menerima request client, mengusulkan nilai dengan nomor proposal unik. |
| Acceptor | Memberi suara: berjanji (promise) dan menerima (accept) proposal. Mayoritas acceptor membentuk quorum. |
| Learner | Mempelajari nilai yang sudah dipilih lalu bertindak, misalnya menjalankan perintah dan menjawab client. |

Nomor proposal (view number) harus unik di seluruh sistem dan naik monoton. Cara umum membuatnya adalah pasangan (counter, ID proposer), mirip Lamport timestamp.

## Dua fase Paxos

![Dua fase Paxos: prepare dan promise lalu accept dan accepted](diagrams/paxos-phases.svg)

Phase 1a, prepare: proposer memilih nomor unik yang lebih besar dari yang pernah dipakainya, lalu mengirim `PREPARE(ID)` ke (paling tidak) mayoritas acceptor.

Phase 1b, promise: acceptor membandingkan ID dengan `max_id` tertinggi yang pernah dilihatnya.

```text
if ID <= max_id:
    tidak menjawab (atau menjawab fail)
else:
    max_id = ID
    if proposal_accepted:
        jawab PROMISE(ID, accepted_ID, accepted_VALUE)
    else:
        jawab PROMISE(ID)
```

Dengan menjawab promise, acceptor berjanji tidak akan lagi menerima proposal bernomor lebih kecil dari ID.

Phase 2a, propose: jika proposer menerima promise dari mayoritas, ia memilih nilai. Jika ada promise yang membawa nilai yang sudah pernah diterima, proposer wajib memakai nilai dengan accepted_ID tertinggi. Jika tidak ada, proposer bebas memakai nilainya sendiri. Lalu proposer mengirim `PROPOSE(ID, val)` (sering disebut Accept) ke mayoritas acceptor.

Phase 2b, accepted: acceptor menerima proposal hanya jika ID masih merupakan nomor terbesar yang pernah dilihatnya, yaitu belum ada prepare bernomor lebih besar sejak promise-nya.

```text
if ID == max_id:
    proposal_accepted = true
    accepted_ID = ID
    accepted_VALUE = VALUE
    kirim ACCEPTED(ID, VALUE) ke proposer dan semua learner
else:
    tidak menjawab (atau menjawab fail)
```

Nilai dianggap terpilih (chosen) ketika mayoritas acceptor menerimanya. Learner mengetahuinya setelah menerima ACCEPTED dari mayoritas.

Gambar berikut menelusuri contoh slide dengan lima acceptor. Setiap acceptor ditulis sebagai pasangan (nomor proposal tertinggi yang dijanjikan, nilai yang diterima), dengan $-\infty$ berarti belum pernah berjanji dan $\varphi$ berarti belum menerima nilai.

![Lima acceptor pada contoh slide: proposal 1 dengan nilai v diterima mayoritas, lalu proposal 42 wajib memakai v](diagrams/paxos-adopt.svg)

> [!example] Contoh
> Dari slide 18a halaman 30 sampai 32. Proposer pertama menyelesaikan fase 1 dengan nomor 1, lalu mengirim accept $(1, v)$ ke acceptor 1, 2, dan 3. Ketiganya menerima, sehingga $v$ sudah terpilih karena 3 dari 5 acceptor adalah mayoritas. Proposer kedua kemudian mengirim prepare 42 ke acceptor 3, 4, dan 5. Ketiganya berjanji, tetapi acceptor 3 menyertakan nilai yang pernah diterimanya, $(1, v)$. Karena ada nilai yang dilaporkan, proposer kedua wajib mengusulkan $v$ dengan nomor 42, bukan nilainya sendiri, sehingga keputusan tetap $v$. Skenario serupa dapat dicoba pada demo Paxos dengan preset adopt.

## Mengapa Paxos aman

Sifat kunci Paxos: setelah nilai $v$ diputuskan pada proposal bernomor $r$, setiap proposal bernomor $n > r$ dari proposer mana pun akan mengusulkan $v$ atau gagal.

Alasannya:

1. Keputusan butuh mayoritas, dan dua mayoritas mana pun selalu beririsan paling sedikit satu acceptor.
2. Proposer berikutnya harus mengumpulkan promise dari mayoritas, sehingga pasti ada paling tidak satu acceptor yang sudah menerima $v$ dan melaporkannya.
3. Nilai $v$ dibawa dengan nomor tertinggi di antara nilai yang pernah diterima, sehingga aturan pilih nilai dengan accepted_ID tertinggi memaksa proposer baru memakai $v$.

Kegagalan acceptor atau proposer, atau pesan yang hilang, hanya menunda kemajuan atau penyebaran pengetahuan tentang keputusan, tidak merusak safety. Pada ilustrasi slide, nilai bisa saja sudah diterima mayoritas tetapi belum diketahui siapa pun; nilainya tetap aman karena "jawaban ada di jaringan" dan learner akan mempelajarinya ketika sistem kembali stabil.

## Liveness dan dueling proposer

Beberapa proposer dapat saling menunda tanpa akhir:

1. P1 menyelesaikan fase 1 dengan nomor $n_1$.
2. P2 menyelesaikan fase 1 dengan $n_2 > n_1$, sehingga accept P1 ditolak.
3. P1 mencoba lagi dengan $n_3 > n_2$, sehingga accept P2 ditolak.
4. Begitu seterusnya, tanpa pernah ada nilai terpilih.

![Dua proposer saling menimpa: setiap prepare bernomor lebih besar membatalkan accept proposer lain](diagrams/paxos-dueling.svg)

Dalam praktik dipilih satu proposer saja pada satu waktu dengan leader election dan lease. Leader bukan bagian wajib algoritma, melainkan optimasi agar nomor proposal mengalir dari satu sumber dan penolakan berkurang. Jika leader gagal atau dua node sama-sama mengira dirinya leader, safety tetap terjaga; hanya kemajuan yang terganggu.

Rangkaian ini memperlihatkan pilihan Paxos terhadap FLP impossibility. Aturan promise, accept hanya untuk nomor terbesar, dan kewajiban mengadopsi nilai yang pernah diterima tidak bergantung pada waktu, sehingga safety selalu terjaga. Yang bergantung pada waktu hanyalah kemajuan: ketika pesan lambat dan proposer saling menimpa, keputusan tertunda sampai sistem kembali cukup sinkron.

Paxos dipakai di Cassandra lightweight transactions, Google Chubby (lock manager dan name server), Google Spanner dan Megastore, Microsoft Autopilot, VMware NSX Controller, dan Amazon Web Services.

> [!warning] Miskonsepsi umum
> Proposer tidak perlu menunggu promise dari seluruh acceptor, dan nomor pada Accept tidak diambil dari acceptor. Proposer cukup menunggu mayoritas, lalu mengirim Accept dengan nomor proposalnya sendiri (nomor yang sama dengan Prepare) dan nilai dari promise dengan accepted_ID tertinggi.

Soal terkait: Latihan Paxos pada Peta Soal.
