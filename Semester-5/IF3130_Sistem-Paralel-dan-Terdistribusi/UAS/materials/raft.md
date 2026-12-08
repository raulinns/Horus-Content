---
title: Raft
---

## Gambaran besar

Paxos menyepakati satu nilai dan terkenal sulit dipahami, padahal sistem nyata membutuhkan log perintah yang disepakati semua replika. Raft menjawab kebutuhan itu dengan algoritma yang disusun agar mudah dipahami, tanpa mengorbankan jaminan yang sama: safety selalu terjaga, dan kemajuan membutuhkan mayoritas server yang hidup. Materi ini mengikuti urutan slide: model sistem replicated state machine, state server dan term, leader election, replikasi log, serta safety berupa leader completeness.

## Model sistem

Raft dikembangkan Ongaro dan Ousterhout dengan tujuan konsensus yang lebih mudah dipahami, berangkat dari premis bahwa Paxos sulit dipahami. Raft dipakai untuk membangun replicated state machine: request client dicatat pada replicated log, modul konsensus menjamin log di semua server konsisten, dan entri log yang sudah committed dijalankan oleh state machine dengan urutan yang sama di setiap server.

Raft memecah masalah menjadi tiga bagian: leader election (memilih leader dan mendeteksi crash), log replication (leader menerima request, menambahkannya ke log, dan mereplikasinya), dan safety (log tetap konsisten, dan hanya server dengan log up to date yang boleh menjadi leader).

## State server dan term

![State server Raft: follower, candidate, leader](diagrams/raft-states.svg)

| State | Perilaku |
| --- | --- |
| Follower | Pasif: menunggu heartbeat dari leader. Jika timeout tanpa heartbeat, berubah menjadi candidate. |
| Candidate | Menaikkan term, memilih dirinya sendiri, lalu mengirim RequestVote RPC. Jika menang (mayoritas suara), menjadi leader. |
| Leader | Mengirim AppendEntries RPC untuk replikasi log dan sebagai heartbeat. |

Server di state apa pun yang menemukan term lebih tinggi langsung menjadi follower. Candidate yang kalah, yaitu menerima AppendEntries dari leader dengan term paling tidak sama, menerima kekalahan dan menjadi follower. Jika tidak ada yang mendapat mayoritas (suara terbagi), candidate timeout lalu memulai pemilihan baru dengan term berikutnya.

Waktu dibagi menjadi term bernomor naik. Setiap term diawali pemilihan; paling banyak ada satu leader per term, dan ada term tanpa leader. Setiap server menyimpan current term dan menukarnya pada setiap RPC: jika peer punya term lebih baru, server memperbarui term dan menjadi follower; jika RPC yang masuk membawa term lebih lama, server menjawab error.

Election correctness:

- Safety: paling banyak satu pemenang per term, karena setiap server hanya memberi satu suara per term dan pemenang butuh mayoritas.
- Liveness: pada akhirnya ada candidate yang menang, karena timeout pemilihan diacak dalam rentang $[T, 2T]$. Satu server biasanya timeout lebih dulu dan menang sebelum yang lain timeout. Syaratnya $T$ jauh lebih besar dari waktu broadcast.

## Replikasi log

Operasi normal:

1. Client mengirim perintah ke leader.
2. Leader menambahkan perintah ke lognya.
3. Leader mengirim AppendEntries RPC ke semua follower.
4. Setelah entri committed, leader menjalankan perintah dan mengirim hasilnya ke client.
5. Leader memberi tahu follower entri mana yang committed pada AppendEntries berikutnya, dan follower menjalankan perintah yang committed.

Setiap entri log menyimpan index, term, dan perintah. Sebuah entri committed (aman dijalankan) jika sudah tereplikasi di mayoritas server.

![Log leader term 3 dan empat follower: entri 1 sampai 8 committed karena tersimpan di mayoritas server](diagrams/raft-log.svg)

> [!example] Contoh
> Dari slide 18b halaman 11. Leader term 3 memiliki entri 1 sampai 10. Follower A menyimpan sampai entri 7, follower B sampai 10, follower C sampai 2, dan follower D sampai 8. Entri 8 tersimpan di leader, B, dan D, yaitu 3 dari 5 server, sehingga committed. Entri 9 hanya ada di leader dan B, 2 dari 5 server, sehingga belum committed. Karena itu slide menandai entri 1 sampai 8 sebagai committed entries.

Log matching property: jika dua entri di server berbeda punya index dan term yang sama, keduanya menyimpan perintah yang sama, dan semua entri sebelumnya juga identik. Jika sebuah entri committed, semua entri sebelumnya juga committed.

AppendEntries consistency check menjaga sifat ini. AppendEntries menyertakan pasangan index dan term dari entri tepat sebelum entri baru. Follower harus punya entri yang cocok; jika tidak, request ditolak dan leader mengulang dengan index yang lebih kecil sampai menemukan titik cocok, lalu menimpa sisa log follower. Crash dapat membuat log tidak konsisten; leader selalu menganggap lognya benar, dan operasi normal memperbaiki semua inkonsistensi.

## Safety: leader completeness

Jika sebuah entri sudah committed, semua leader pada term berikutnya harus menyimpannya. Karena itu server dengan log yang tidak lengkap tidak boleh terpilih:

- Candidate menyertakan index dan term entri terakhirnya pada RequestVote RPC.
- Server pemberi suara menolak jika log miliknya lebih up to date.
- Log dibandingkan berdasarkan pasangan $\langle lastTerm, lastIndex \rangle$: term terakhir lebih besar menang; jika sama, log yang lebih panjang menang.

Karena entri committed ada di mayoritas dan pemenang butuh suara mayoritas, paling tidak satu pemberi suara memiliki entri itu dan akan menolak candidate yang tidak memilikinya.

![Pemilihan leader term 4 pada lima server: hanya server dengan log yang cukup up to date yang dapat memperoleh mayoritas suara](diagrams/raft-election.svg)

> [!example] Contoh
> Dari slide 18b halaman 15, dengan analisis suara oleh penulis. Pasangan $\langle lastTerm, lastIndex \rangle$ kelima server adalah s1 $\langle 3, 8 \rangle$, s2 $\langle 3, 7 \rangle$, s3 $\langle 3, 9 \rangle$, s4 $\langle 3, 8 \rangle$, dan s5 $\langle 2, 9 \rangle$. Server s3 dapat menang karena tidak ada log yang lebih up to date. Server s1 dan s4 juga dapat menang: hanya s3 yang menolak, sehingga mereka tetap memperoleh 4 suara. Server s2 hanya memperoleh suaranya sendiri dan suara s5, yaitu 2 dari 5, sehingga kalah. Server s5 kalah walaupun lognya paling panjang, karena term terakhirnya 2 lebih kecil daripada term terakhir server lain.

> [!warning] Miskonsepsi umum
> Log yang paling panjang tidak otomatis paling up to date. Raft membandingkan term terakhir lebih dahulu, dan panjang log hanya dipakai bila term terakhirnya sama. Pada contoh di atas, s5 memiliki 9 entri tetapi kalah dari s1 yang memiliki 8 entri, karena entri terakhir s1 berasal dari term yang lebih baru.

Pembatasan pemilihan belum cukup jika leader boleh menganggap entri dari term lama committed hanya karena entri itu sudah tersimpan di mayoritas. Karena itu leader hanya meng-commit entri dari term-nya sendiri dengan cara menghitung replika. Entri dari term sebelumnya ikut committed secara tidak langsung ketika entri term berjalan sesudahnya committed, sesuai log matching property.

> [!example] Contoh
> Dari slide 18b halaman 16. Pada keadaan (c), S1 menjadi leader term 4 dan mereplikasi entri index 2 dari term 2 ke S3, sehingga entri itu tersimpan di S1, S2, dan S3. Entri ini sudah ada di mayoritas, tetapi belum boleh dianggap committed. Jika S1 crash, S5 dengan log $\langle 3, 2 \rangle$ dapat memperoleh suara S2, S3, dan S4, karena term terakhir mereka hanya 2 atau 1, lalu menimpa index 2 dengan entri term 3 seperti pada keadaan (d). Pada keadaan (e), S1 sempat mereplikasi entri term 4 ke mayoritas sebelum crash. Entri term 4 committed, entri index 2 ikut committed, dan S5 tidak dapat lagi terpilih.

Demo Raft - Commit Index dan Pemilihan Leader di Laboratorium menghitung entri yang committed dan server yang dapat terpilih dari log yang dapat diubah.

## Membandingkan Paxos dan Raft

| Aspek | Paxos | Raft |
| --- | --- | --- |
| Fokus | Menyepakati satu nilai; log dibangun dari banyak instance (Multi-Paxos) | Langsung menyepakati log terurut |
| Leader | Opsional, hanya optimasi liveness | Wajib; semua write lewat leader |
| Penomoran | Nomor proposal unik dan monoton | Term dan index log |
| Pemilihan nilai | Proposer mengadopsi nilai dengan accepted_ID tertinggi | Hanya candidate dengan log paling up to date yang boleh menang |
| Toleransi | $2k+1$ node untuk $k$ crash | $2k+1$ node untuk $k$ crash |
| Saat jaringan lambat | Safety tetap, liveness dikorbankan | Safety tetap, liveness dikorbankan (pemilihan berulang) |

Soal terkait: Latihan Raft pada Peta Soal.
