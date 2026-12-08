---
title: Sinkronisasi Clock
---

## Gambaran besar

Banyak koordinasi di sistem terdistribusi bergantung pada urutan kejadian: urutan update pada data yang direplikasi, urutan pesan yang ditampilkan, scheduler, timeout, failure detector, pengukuran kinerja, dan validitas cache. Masalahnya, setiap komputer punya clock sendiri dan tidak ada clock global. Materi ini membahas dua pendekatan. Physical clock disinkronkan ke waktu nyata dengan algoritma Cristian, Berkeley, dan NTP. Logical clock (Lamport clock dan vector clock) tidak peduli waktu nyata, cukup menangkap urutan sebab-akibat. Hampir setiap UAS memuat satu soal hitungan dari materi ini.

## Physical clock

Clock komputer berbasis kristal quartz. Kristal standar berakurasi sekitar 6 ppm (kira-kira setengah detik per hari). Clock yang bagus bisa mencapai akurasi 1 detik dalam 10 tahun, tetapi peka terhadap suhu, dan frekuensinya berubah seiring umur kristal.

Waktu referensi didefinisikan dengan atomic clock: satu detik adalah 9.192.631.770 periode radiasi transisi dua hyperfine level cesium-133, dengan akurasi 1 detik dalam 6 juta tahun. Standar waktu berbasis atomic clock adalah UTC (Coordinated Universal Time).

### Leap second

UTC memakai atomic clock, sedangkan GMT (solar time) memakai rotasi bumi yang tidak selalu konstan. Karena itu kadang dilakukan koreksi leap second pada 30 Juni atau 31 Desember: maju 1 detik, tetap, atau mundur 1 detik. Software sering mengabaikannya, padahal OS dan sistem terdistribusi bergantung pada timing dengan akurasi di bawah 1 detik. Pada 30 Juni 2012, bug Linux saat leap second menyebabkan livelock dan banyak layanan Internet down.

### Drift dan skew

Dua komputer tidak pernah punya physical clock yang benar-benar sinkron karena frekuensi setiap kristal sedikit berbeda.

- Clock drift: laju membesarnya selisih antar-clock. Dipengaruhi lingkungan, misalnya suhu.
- Clock skew: selisih waktu antara dua clock pada suatu saat.

Satuan drift: 1 ppm = 1 mikrodetik per detik, sekitar 86 ms per hari atau 32 detik per tahun. Komputer biasa punya drift sekitar 50 ppm.

> [!example] Contoh
> Diadaptasi dari slide 16 halaman 8. Dengan drift 50 ppm, clock menyimpang $50 \times 86 = 4300$ ms, atau sekitar 4,3 detik, per hari. Jika dua mesin harus selalu berselisih paling banyak 1 detik dan keduanya bisa drift berlawanan arah, keduanya perlu disinkronkan paling lambat setiap $1/(2 \times 50 \times 10^{-6}) = 10.000$ detik, kira-kira setiap 2,8 jam.

### Menangani drift

Clock sebaiknya tidak di-set mundur, karena mengacaukan urutan pesan dan lingkungan pengembangan (misalnya make yang membandingkan timestamp file). Koreksi dilakukan bertahap: jika clock terlalu cepat, jalankan sedikit lebih lambat sampai sinkron; jika terlalu lambat, jalankan sedikit lebih cepat. OS melakukannya dengan mengubah frekuensi interrupt clock; di sistem UNIX disediakan fungsi `adjtime`.

Sumber waktu akurat antara lain GPS receiver (selisih sekitar 1 ms dari UTC, tidak bisa di dalam ruangan), radio WWV di Amerika Serikat (3–10 ms), dan satelit GOES (0,1 ms). Karena tidak praktis memasang receiver di setiap komputer, sinkronisasi umumnya dilakukan terhadap komputer lain yang lebih akurat, yaitu time server.

## Algoritma Cristian

Cara naif adalah meminta waktu ke server lalu memakainya apa adanya. Masalahnya, jawaban server sudah usang ketika tiba karena ada network delay. Algoritma Cristian mengompensasi delay itu dengan asumsi delay pergi dan pulang simetrik.

Client mengirim request pada $T_0$ dan menerima reply pada $T_1$ (keduanya waktu client); reply membawa waktu server $T_{server}$. Maka

$$
T_{new} = T_{server} + \frac{T_1 - T_0}{2}
$$

Jika waktu pengiriman pesan minimum $T_{min}$ diketahui, akurasinya adalah

$$
\pm \left( \frac{T_1 - T_0}{2} - T_{min} \right)
$$

![Diagram waktu algoritma Cristian dan NTP beserta rumusnya](diagrams/cristian-ntp.svg)

> [!example] Contoh
> Hitungan penulis. Client mengirim request pada $T_0 = $ 10:00:00.000 dan menerima reply pada $T_1 = $ 10:00:00.600, dengan $T_{server} = $ 10:00:05.100. Round-trip time adalah 600 ms, sehingga $T_{new} = $ 10:00:05.100 + 300 ms = 10:00:05.400. Jika waktu kirim minimum $T_{min} = 100$ ms diketahui, akurasinya $\pm (300 - 100) = \pm 200$ ms; tanpa informasi $T_{min}$, $T_{min}$ dianggap 0 dan galatnya $\pm 300$ ms.

## Algoritma Berkeley

Gusella dan Zatti (1989) merancang algoritma untuk kasus tanpa mesin yang punya sumber waktu akurat. Tujuannya bukan menyamakan dengan UTC, tetapi membuat semua mesin sepakat.

1. Satu mesin menjadi master (time daemon), yang lain slave.
2. Master melakukan polling periodik ke setiap slave untuk menanyakan waktunya; algoritma Cristian dapat dipakai untuk mengompensasi latency.
3. Master menghitung rata-rata waktu semua mesin, termasuk dirinya. Mesin yang selisihnya terlalu besar diabaikan dari rata-rata.
4. Master mengirim offset (besar penyesuaian) ke setiap mesin, bukan waktu absolut, karena waktu absolut sudah usang ketika tiba.

![Tiga langkah algoritma Berkeley dengan master 3:00 dan slave 3:25 serta 2:50](diagrams/berkeley.svg)

> [!example] Contoh
> Dari slide 16 halaman 22. Master 3:00, slave 3:25 dan 2:50. Selisih terhadap master $0$, $+25$, dan $-10$ menit; rata-ratanya $(0 + 25 - 10)/3 = +5$ menit, sehingga waktu acuan 3:05. Master mengirim penyesuaian $+5$ ke dirinya sendiri, $-20$ ke slave 3:25, dan $+15$ ke slave 2:50.

## Network Time Protocol

NTP adalah standar Internet: versi 3 pada RFC 1305 (1992) dan versi 4 pada RFC 5905–5908 (2010) yang menambah dukungan IPv6 dan dynamic server discovery. Server NTP tersusun dalam stratum: stratum 1 terhubung langsung ke sumber waktu (atomic clock atau GPS), stratum 2 sinkron ke stratum 1, dan seterusnya.

Pertukaran pesan NTP mencatat empat timestamp: client mengirim pada $T_1$, server menerima pada $T_2$ dan membalas pada $T_3$, client menerima pada $T_4$. $T_1$ dan $T_4$ adalah waktu client; $T_2$ dan $T_3$ waktu server. Delay dan offset dihitung sebagai berikut.

$$
d = (T_4 - T_1) - (T_3 - T_2)
$$

$$
\theta = \frac{(T_2 - T_1) + (T_3 - T_4)}{2}
$$

$d$ adalah round-trip delay (waktu di jaringan, tanpa waktu proses di server), dan $\theta$ adalah offset server relatif terhadap client. Clock client dikoreksi dengan menambahkan $\theta$, sehingga saat menerima reply clock client seharusnya $T_4 + \theta$, yang sama dengan $T_3 + d/2$.

> [!example] Contoh
> Hitungan penulis. $T_1 = 100$, $T_2 = 150$, $T_3 = 160$, dan $T_4 = 130$ ms. Maka $d = (130 - 100) - (160 - 150) = 20$ ms dan $\theta = ((150 - 100) + (160 - 130))/2 = 40$ ms. Clock client saat menerima reply dikoreksi dari 130 ms menjadi $130 + 40 = 170$ ms, cocok dengan $T_3 + d/2 = 160 + 10$.

> [!warning] Miskonsepsi umum
> Pada NTP, RTT bukan $T_4 - T_1$. Selisih itu masih memuat waktu proses di server $T_3 - T_2$, yang harus dikurangkan. Perhatikan juga tanda offset: $\theta$ positif berarti clock server lebih cepat daripada client, sehingga client harus maju.

Demo Sinkronisasi Clock - Cristian, Berkeley, dan NTP di Laboratorium menghitung ketiga algoritma dari data yang dapat diubah.

## Logical clock

Untuk banyak keperluan, yang penting bukan jam berapa sesuatu terjadi, melainkan urutan kejadiannya. Lamport mendefinisikan relasi happened-before $a \rightarrow b$:

1. jika $a$ dan $b$ terjadi di proses yang sama dan $a$ terjadi sebelum $b$, maka $a \rightarrow b$;
2. jika $a$ adalah pengiriman pesan $m$ dan $b$ adalah penerimaan $m$, maka $a \rightarrow b$;
3. relasi ini transitif: jika $a \rightarrow b$ dan $b \rightarrow c$, maka $a \rightarrow c$.

Dua event yang tidak terhubung happened-before ke arah mana pun disebut konkuren, ditulis $a \parallel b$.

### Lamport clock

Setiap event $e$ diberi timestamp $C(e)$ yang memenuhi: jika $a \rightarrow b$, maka $C(a) < C(b)$. Setiap proses $P_i$ menyimpan counter lokal $C_i$ dengan aturan berikut.

1. Sebelum setiap event (termasuk mengirim), $C_i$ dinaikkan 1.
2. Pesan $m$ yang dikirim $P_i$ membawa timestamp $ts(m) = C_i$.
3. Saat $P_j$ menerima $m$, $C_j = \max(C_j, ts(m))$, lalu aturan 1 dijalankan sebelum pesan diserahkan ke aplikasi.

Penyesuaian clock dilakukan di middleware layer, di antara aplikasi dan jaringan. Dua event masih bisa punya timestamp sama; agar urutannya total, tie diputus dengan ID proses, misalnya $(C, i)$.

> [!warning] Miskonsepsi umum
> Lamport clock hanya berlaku satu arah: $a \rightarrow b$ menjamin $C(a) < C(b)$, tetapi $C(a) < C(b)$ tidak menjamin $a \rightarrow b$. Event dengan timestamp lebih kecil bisa saja konkuren. Untuk mendeteksi kausalitas dua arah diperlukan vector clock.

### Totally ordered multicast

Slide memberi contoh pemakaian Lamport clock: basis data direplikasi di dua tempat dengan saldo awal 1000. $P_1$ menambah 100, $P_2$ menaikkan saldo 1%. Tanpa sinkronisasi, replika 1 menjalankan tambah lalu bunga sehingga saldonya $(1000 + 100) \times 1{,}01 = 1111$, sedangkan replika 2 menjalankan bunga lalu tambah sehingga saldonya $1000 \times 1{,}01 + 100 = 1110$. Replika menjadi tidak konsisten.

![Dua replika menerima update tambah 100 dan bunga 1 persen dalam urutan berbeda sehingga saldo akhirnya berbeda](diagrams/totally-ordered-multicast.svg)

Solusinya: setiap proses mengirim pesan bertimestamp ke semua proses, termasuk dirinya, dan menaruhnya di queue lokal yang terurut menurut timestamp. Setiap pesan yang diterima di-acknowledge ke semua proses. Proses menyerahkan pesan ke aplikasi hanya jika pesan itu berada di kepala queue dan sudah ada pesan dengan timestamp lebih besar dari setiap proses lain. Asumsinya komunikasi reliable dan FIFO. Hasilnya, semua replika menjalankan update dalam urutan yang sama.

### Vector clock

Setiap proses $P_i$ menyimpan vektor $VC_i[1..n]$; $VC_i[j]$ adalah jumlah event di $P_j$ yang diketahui $P_i$. Aturannya adalah sebagai berikut.

1. Sebelum event lokal atau mengirim, $P_i$ menaikkan $VC_i[i]$. Pesan membawa $ts(m) = VC_i$.
2. Saat $P_j$ menerima $m$, $VC_j[k] = \max(VC_j[k], ts(m)[k])$ untuk setiap $k$, lalu $VC_j[j]$ dinaikkan 1.

Perbandingan vektor:

- $VC(a) \le VC(b)$ jika setiap elemen $VC(a)[k] \le VC(b)[k]$;
- $a \rightarrow b$ jika dan hanya jika $VC(a) \le VC(b)$ dan $VC(a) \ne VC(b)$;
- $a \parallel b$ jika tidak $a \rightarrow b$ dan tidak $b \rightarrow a$.

![Lamport clock dan vector clock pada tiga proses dengan dua pesan](diagrams/lamport-vector-clock.svg)

> [!example] Contoh
> Hitungan penulis berdasarkan gambar di atas. Event $b = (2,0,0)$ dan $d = (2,2,0)$ memenuhi $b \rightarrow d$ karena setiap elemen $b$ tidak lebih besar dan $b \ne d$. Event $e = (0,0,1)$ dan $d = (2,2,0)$ konkuren karena $d$ lebih besar pada elemen 1 dan 2, sedangkan $e$ lebih besar pada elemen 3. Event $e$ dan $f = (2,2,2)$ memenuhi $e \rightarrow f$ karena keduanya terjadi di $P_3$ dan $e$ lebih dahulu. Lamport clock tidak dapat membedakan kasus kedua: $L(e) = 1 < L(d) = 4$, padahal $e$ dan $d$ konkuren.

Demo Sinkronisasi Clock - Lamport Clock dan Vector Clock di Laboratorium menghitung kedua clock serta matriks relasi antarevent.

## Mutual exclusion terdistribusi

Mutual exclusion terdistribusi menjamin bahwa hanya satu proses yang memakai resource bersama pada satu waktu, tanpa shared memory. Slide kuliah tidak membahas bagian ini, tetapi soal UAS lama menanyakannya, dan algoritmanya memakai Lamport clock yang baru saja dibahas. Empat algoritma yang sering dibandingkan adalah sebagai berikut.

| Algoritma | Cara kerja | Pesan per akses | Catatan |
| --- | --- | --- | --- |
| Centralized | Satu koordinator memberi izin; request yang tidak bisa dilayani dimasukkan ke queue koordinator. | 3 (request, grant, release) | Node tidak perlu mengenal semua node; koordinator adalah single point of failure. |
| Lamport | Request bertimestamp di-broadcast; setiap node menyimpan queue terurut timestamp dan membalas reply; release juga di-broadcast. | $3(n-1)$ | Butuh total order timestamp dan kanal FIFO; setiap node memelihara queue. |
| Ricart–Agrawala | Request bertimestamp Lamport di-broadcast; node membalas OK bila tidak berminat atau timestamp-nya lebih besar, selain itu menunda balasan. | $2(n-1)$ | Akses sesuai urutan timestamp; satu node crash membuat node lain menunggu selamanya. |
| Token ring | Token beredar di ring logis; hanya pemegang token yang boleh masuk. | 1 sampai tak hingga | Jumlah pesan tidak bertambah walau banyak peminat; token hilang harus dideteksi. |

Pada Ricart–Agrawala, proses yang menerima request memutuskan dengan tiga aturan. Jika proses itu tidak sedang memakai dan tidak ingin memakai resource, proses membalas OK. Jika proses itu sedang memakai resource, balasan ditunda sampai selesai. Jika proses itu juga ingin memakai resource, timestamp request-nya dibandingkan: timestamp yang lebih kecil menang, dan tie diputus dengan ID proses.

![Ricart–Agrawala dengan dua proses yang meminta resource hampir bersamaan](diagrams/ricart-agrawala.svg)

> [!example] Contoh
> Contoh penulis. Proses $P_0$ dan $P_2$ meminta resource hampir bersamaan dengan timestamp 8 dan 12, sedangkan $P_1$ tidak berminat. $P_1$ membalas OK kepada keduanya. $P_2$ melihat request $P_0$ bertimestamp $8 < 12$, sehingga $P_2$ membalas OK kepada $P_0$. $P_0$ melihat request $P_2$ bertimestamp $12 > 8$, sehingga balasannya ditunda. $P_0$ masuk lebih dahulu karena sudah menerima OK dari semua proses, lalu setelah selesai mengirim OK yang tertunda kepada $P_2$, dan $P_2$ masuk berikutnya.

> [!warning] Miskonsepsi umum
> Ricart–Agrawala tidak lebih tahan kegagalan daripada algoritma terpusat. Setiap proses harus menerima OK dari semua proses lain, sehingga satu proses yang crash membuat semua proses lain menunggu selamanya; titik kegagalannya justru bertambah dari satu menjadi $n$.

Soal terkait: Latihan Sinkronisasi Clock pada Peta Soal.
