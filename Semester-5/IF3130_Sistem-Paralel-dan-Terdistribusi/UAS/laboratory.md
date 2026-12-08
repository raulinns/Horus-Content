---
title: Laboratorium
---

Laboratorium berisi demo interaktif yang berjalan mandiri di browser tanpa koneksi internet. Demo memakai data buatan dan model yang disederhanakan, sehingga membantu eksplorasi tetapi tidak membuktikan penguasaan materi.

| Nama file | Deskripsi singkat |
| --- | --- |
| [clock-sync.js](demos/clock-sync.js) | Menghitung koreksi waktu dengan algoritma Cristian, NTP (offset dan delay), dan Berkeley dari timestamp yang dapat diubah. |
| [logical-clock.js](demos/logical-clock.js) | Menghitung Lamport clock dan vector clock dari daftar event, lalu menyusun matriks relasi happened-before dan concurrent. |
| [chord-lookup.js](demos/chord-lookup.js) | Membangun finger table Chord dan menelusuri lookup sebuah key hop demi hop pada ring. |
| [paxos.js](demos/paxos.js) | Menjalankan skrip prepare dan accept Paxos untuk satu nilai, termasuk kegagalan acceptor dan dueling proposer. |
| [raft-log.js](demos/raft-log.js) | Menghitung commit index dari log beberapa server dan menentukan server yang dapat memenangkan pemilihan leader. |

## Sinkronisasi Clock - Cristian, Berkeley, dan NTP

Pilih algoritma dan isi timestamp, atau pilih preset dari slide dan soal UAS lama. Demo menampilkan round-trip time, offset, delay, dan waktu hasil koreksi; untuk Berkeley, demo menampilkan rata-rata selisih dan penyesuaian setiap mesin setelah outlier dibuang.

## Sinkronisasi Clock - Lamport Clock dan Vector Clock

Tulis event setiap proses dengan sintaks kirim dan terima, atau masukkan vektor secara langsung. Demo menelusuri nilai Lamport clock dan vector clock setiap event serta relasi setiap pasangan event.

## Naming dan Distributed Hash Table - Lookup Chord

Masukkan jumlah bit, daftar node, node awal, dan key. Demo membangun finger table, menyorot entri yang dipakai, dan menghitung jumlah hop sampai node pemilik key ditemukan.

## Paxos - Prepare dan Accept

Tulis langkah prepare dan accept setiap proposer, atau pilih preset jalur normal, kegagalan acceptor, adopsi nilai, nilai yang sudah terpilih, dan dueling proposer. Demo menampilkan keadaan setiap acceptor dan saat nilai terpilih.

## Raft - Commit Index dan Pemilihan Leader

Tulis term setiap entri pada log setiap server, tandai server yang crash, lalu tentukan leader dan term berjalan. Demo menelusuri index yang committed satu per satu dan menghitung suara yang dapat diperoleh setiap candidate.
