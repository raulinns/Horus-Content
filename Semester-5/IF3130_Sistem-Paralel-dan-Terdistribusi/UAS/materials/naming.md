---
title: Naming dan Distributed Hash Table
---

## Gambaran besar

Sebelum dapat berkomunikasi, sebuah proses harus menemukan pihak yang ingin dihubungi. Naming adalah mekanisme memetakan nama yang mudah dipakai ke alamat yang dapat dihubungi. Materi ini mulai dari istilah dasar (name, address, binding, context, namespace, resolution), lalu masalah lookup pada sistem tanpa koordinator pusat, dan berakhir di distributed hash table (DHT) dengan dua contoh: CAN dan Chord. Soal UAS sering meminta penelusuran lookup Chord dengan finger table dan penentuan node pemilik titik pada CAN.

## Nama, alamat, dan rute

Satu komputer bisa punya banyak identitas: "My Laptop", "komputer no. 1 baris 1", Labsister-1, bromo.if.itb.ac.id, 167.205.32.2, dan 00:14:51:ec:fa:1d. RFC 1498 membedakan empat konsep.

| Konsep | Mengidentifikasi |
| --- | --- |
| Name | Apa yang dicari. |
| Address | Di mana tempatnya. |
| Route | Bagaimana mencapainya. |
| Binding | Asosiasi nama dengan alamat; menentukan implementasi tingkat rendah dari informasi tingkat tinggi. |

Nama dipakai untuk mengidentifikasi layanan (misalnya time of day), node yang menjalankan layanan, path, dan objek di dalam layanan (misalnya file di file server). Formatnya dipilih sesuai kebutuhan: nama yang mudah dibaca untuk manusia, biner untuk mesin.

Keunikan nama mudah dijamin pada skala kecil tetapi sulit pada skala global. Hierarki membuat keunikan dapat dikelola: alamat Ethernet (3 byte organisasi dan 3 byte controller), alamat IP (network dan host), domain name, URL, dan file path.

## Istilah naming

| Istilah | Makna | Contoh |
| --- | --- | --- |
| Naming convention | Sintaks nama yang ditetapkan naming system. | Path UNIX dibaca kiri ke kanan dengan pemisah /; domain name dibaca kanan ke kiri dengan pemisah titik; nama LDAP berupa pasangan atribut=nilai terurut dari kanan. |
| Context | Himpunan binding nama ke objek; nama unik di dalam satu context dan selalu ditafsirkan relatif terhadap context. | Direktori /etc pada satu file system UNIX. |
| Naming system | Kumpulan context yang terhubung, bertipe sama, dan menyediakan operasi yang sama. | Sistem DNS, sistem LDAP. |
| Namespace | Wadah semua nama dalam satu naming system, dengan scope tertentu; dapat berstruktur tree. | Semua domain di bawah itb.ac.id, nama package Java. |
| Resolution | Name lookup: mengembalikan binding sebuah nama. | www.itb.ac.id dipetakan ke 167.205.1.34. |
| Naming service | Layanan yang menyediakan name resolution. | Server DNS. |
| Directory service | Perluasan naming service: objek punya atribut dan dapat dicari berdasarkan atribut. | LDAP. |

Name resolution untuk mengirim data ke sebuah layanan terdiri atas tiga langkah: cari node tempat layanan berada, cari alamat (network attachment point) node itu, lalu temukan path dari lokasi sekarang ke layanan.

### Static, early, dan late binding

| Binding | Kapan dilakukan |
| --- | --- |
| Static | Ditulis langsung di kode (hard-coded). |
| Early | Lookup dilakukan sebelum dipakai, dan binding yang pernah dipakai di-cache. |
| Late | Lookup dilakukan tepat sebelum dipakai. |

Late binding lebih lambat tetapi tahan perubahan alamat, karena setiap pemakaian mendapat alamat terbaru. DNS sebagai contoh kasus dibahas di mata kuliah Jaringan Komputer.

### Nama logis, replika, dan failover

Pemisahan antara nama dan alamat memungkinkan satu nama logis dipetakan ke beberapa alamat sekaligus. Ketika sebuah layanan direplikasi pada beberapa server, naming service menyimpan binding dari nama layanan ke alamat semua replika. Client cukup mengenal nama logis, sedangkan naming service memilih alamat yang dikembalikan.

Jika satu replika gagal, failover memindahkan binding nama ke replika yang masih hidup: naming service, biasanya dibantu health check, berhenti mengembalikan alamat replika yang gagal. Client yang memakai late binding atau cache dengan masa berlaku (TTL) pendek otomatis mendapat alamat yang masih hidup. Hasilnya adalah location transparency dan failure transparency, karena client tidak perlu tahu replika mana yang melayani dan replika mana yang gagal.

> [!example] Contoh
> Contoh penulis. Nama `api.contoh.id` memiliki tiga A record DNS yang menunjuk tiga server. Ketika health check mendeteksi server kedua mati, record server kedua dihapus dari jawaban DNS. Client yang melakukan lookup ulang setelah TTL habis hanya menerima alamat server pertama dan ketiga, sehingga layanan tetap dapat diakses dengan nama yang sama.

> [!warning] Miskonsepsi umum
> Early binding dengan cache tanpa batas waktu justru menghambat failover. Client yang menyimpan alamat replika yang gagal akan terus mencoba alamat itu, walaupun naming service sudah memperbarui binding. Karena itu binding yang di-cache perlu masa berlaku atau divalidasi ulang ketika pemanggilan gagal.

## Lookup tanpa koordinator pusat

Masalah lookup: banyak node bekerja sama menyediakan layanan Lookup(key) yang mengembalikan value. Idealnya tidak ada koordinator pusat dan sistem tetap jalan walau sebagian node crash. Slide menyebut tiga pendekatan.

| Pendekatan | Contoh | Cara kerja | Kelemahan |
| --- | --- | --- | --- |
| Central coordinator | Napster, master GFS | Direktori pusat memetakan nama ke daftar server; data diunduh langsung dari server. | Direktori menjadi single point of failure dan bottleneck. |
| Query flooding | Gnutella | Node menanyakan ke semua tetangga, yang meneruskan lagi. | Boros jaringan; node yang lambat atau mati memperlambat pencarian. |
| Distributed hash table | CAN, Chord, Amazon Dynamo, Tapestry | Key di-hash, dan struktur overlay menentukan node pemilik key. | Lebih kompleks; perlu menangani node yang bergabung dan keluar. |

## Distributed hash table

Hash table memberi pencarian $O(1)$. Fungsi hash menerima input panjang variabel dan menghasilkan nilai panjang tetap; fungsi yang baik mendistribusikan key secara uniform dan meminimalkan collision. DHT adalah versi peer-to-peer dari basis data key-value: setiap node menyimpan sebagian key space, dan Lookup(key) mengembalikan node yang menyimpan pasangan (key, value) tanpa flooding. Masalah yang harus dijawab DHT: cara mempartisi data dan melakukan lookup, menjaga desentralisasi, skalabilitas, dan fault tolerance.

Penambahan node ditangani dengan consistent hashing. Dengan hashing biasa ($h(k) \bmod n$), mengubah jumlah node $n$ memindahkan hampir semua key. Dengan consistent hashing, node dan key dipetakan ke ruang identifier yang sama, sehingga saat node ditambahkan hanya key di satu slot yang dipetakan ulang, dan sebagian besar key tetap di node yang sama.

Gambar berikut memakai contoh slide pada ring 16 posisi dengan node 3, 8, 10, dan 14. Ketika node 6 bergabung, hanya key 4, 5, dan 6 yang berpindah dari node 8 ke node 6. Ketika node 10 keluar, key 9 dan 10 berpindah ke successor-nya, yaitu node 14. Key lain tidak berpindah sama sekali.

![Ring 16 posisi: rentang key setiap node, penambahan node 6, dan penghapusan node 10](diagrams/chord-join-leave.svg)

## Content Addressable Network

CAN membentuk grid logis, misalnya dua dimensi x-y, dengan fungsi hash terpisah untuk setiap dimensi, $h_x(key)$ dan $h_y(key)$. Setiap node bertanggung jawab atas satu zone (rentang nilai pada kedua dimensi) dan hanya mengenal tetangganya, yaitu node yang zone-nya bersebelahan.

- Penambahan node: zone sebuah node dibelah dua, vertikal atau horizontal. Node lama dan baru saling mengetahui rentang masing-masing, data terkait dipindahkan, dan tetangga diberi tahu.
- Routing: lookup(key) menghitung titik $(h_x(key), h_y(key))$, lalu request diteruskan ke tetangga yang paling mendekatkan ke titik tujuan sampai mencapai node pemilik zone.

Gambar berikut merekonstruksi peta CAN 12 node dari slide pada ruang $x_{max} = y_{max} = 1024$. Setiap zone diperoleh dari pembelahan berulang, sehingga batasnya selalu berada pada kelipatan 128, 256, atau 512. Garis putus-putus menunjukkan contoh routing slide dari $n_0$ menuju $n_9$.

![Peta CAN 12 node dari n0 sampai n11 pada ruang 1024 kali 1024 dengan rute routing n0, n4, n7, n9](diagrams/can-zones.svg)

> [!example] Contoh
> Dari slide 15 halaman 30 sampai 32, dengan koordinat dihitung penulis dari peta. Zone $n_7$ mencakup $512 \le x < 768$ dan $256 \le y < 384$, sehingga titik $(700, 300)$ disimpan di $n_7$. Tetangga $n_2$ adalah $n_0$, $n_1$, $n_3$, dan $n_{11}$, karena hanya keempat zone itu yang bersebelahan dengan zone $n_2$. Request dari $n_0$ menuju titik di zone $n_9$ diteruskan melalui tetangga yang makin dekat ke tujuan: $n_0 \to n_4 \to n_7 \to n_9$.

## Chord

Chord menempatkan node dan key pada ring identifier $m$ bit, dari $0$ sampai $2^m - 1$. Key $k$ disimpan di $succ(k)$, yaitu node pertama dengan ID $\ge k$ jika berjalan searah jarum jam.

Cara paling sederhana menangani request: setiap node hanya mencatat successor-nya. Node yang menerima request memeriksa apakah key berada di rentangnya; jika tidak, request diteruskan ke successor. Dengan $p$ node, worst case butuh $p - 1$ hop dan rata-rata $p/2$ hop, jadi lookup $O(n)$. Ekstrem lainnya, setiap node mengenal semua node sehingga lookup $O(1)$, tetapi setiap perubahan node harus diberitahukan ke semua node, sehingga tidak cocok untuk jumlah node besar.

### Penambahan, penghapusan, dan fault tolerance

- Penambahan node: sebagian key milik successor dialihkan ke node baru, dan pasangan (key, value)-nya dipindahkan.
- Penghapusan node: key-nya dialihkan ke successor node itu, dan datanya dipindahkan.
- Fault tolerance: setiap (key, value) direplikasi ke $r - 1$ successor berikutnya pada ring, sehingga node harus mengenal successor dari successor-nya. Node yang hidup kembali harus memeriksa update dari successor, dan setiap perubahan harus dipropagasi ke semua replika.

### Finger table

Kompromi antara tabel kecil dan lookup cepat adalah finger table berukuran $m$ entri di setiap node $p$:

$$
FT_p[i] = succ(p + 2^{i-1}), \quad i = 1, \dots, m
$$

Entri ke-1 adalah successor langsung, entri ke-2 menunjuk node setelah jarak 2, entri ke-3 setelah jarak 4, dan seterusnya. Aturan lookup key $k$ di node $p$ adalah sebagai berikut.

1. Jika $p < k \le FT_p[1]$ (dibaca melingkar), request diteruskan ke $FT_p[1]$, yang memegang key.
2. Selain itu, request diteruskan ke $q = FT_p[j]$ dengan $FT_p[j] \le k < FT_p[j+1]$, yaitu finger terjauh yang belum melewati $k$.

Setiap hop setidaknya memangkas separuh jarak tersisa ke key, sehingga kompleksitas lookup menjadi $O(\log n)$.

![Ring Chord 5 bit dengan finger table node 1, 18, 20, dan 21, jalur lookup key 26 dari node 1, dan jalur lookup key 12 dari node 28](diagrams/chord-finger-table.svg)

> [!example] Contoh
> Dari slide 15 halaman 43. Ring 5 bit dengan node 1, 4, 9, 11, 14, 18, 20, 21, dan 28. Lookup key 26 dari node 1: finger node 1 adalah 4, 4, 9, 9, 18; key 26 melewati semua entri, jadi diteruskan ke 18. Finger node 18 adalah 20, 20, 28, 28, 4; berlaku $20 \le 26 < 28$, jadi ke 20. Di node 20, $21 \le 26 < 28$, jadi ke 21. Di node 21, $21 < 26 \le 28 = FT_{21}[1]$, jadi diteruskan ke 28 yang memegang key 26. Jalurnya 1 → 18 → 20 → 21 → 28, empat hop.

> [!warning] Miskonsepsi umum
> Entri finger table bukan "node ke-$2^{i-1}$ setelah $p$", melainkan node pertama yang ID-nya paling tidak $p + 2^{i-1}$. Pada ring yang jarang terisi, beberapa entri berurutan sering menunjuk node yang sama, seperti finger node 1 di atas (4, 4, 9, 9, 18).

Demo Naming dan Distributed Hash Table - Lookup Chord di Laboratorium membangun finger table dan menelusuri lookup hop demi hop.

Soal terkait: Latihan Naming dan Distributed Hash Table pada Peta Soal.
