---
title: WebRTC
mode: pola-ujian
---

## Model Tradisional dan Model WebRTC

Kuliah ini berangkat dari satu pertanyaan: bagaimana dua browser dapat bertukar video secara langsung (live)? Pertanyaan itu langsung memunculkan pertanyaan kedua, yaitu apa yang harus dipertukarkan kedua browser sebelum media dapat mengalir. Jawaban atas pertanyaan kedua inilah yang menjadi inti WebRTC (Web Real-Time Communication), yaitu sekumpulan API browser untuk komunikasi audio, video, dan data secara real-time antar-browser.

### Dua model pengiriman media

Pada model tradisional, komunikasi dibangun di atas HTTP atau WebSocket sehingga seluruh media harus melewati server. Browser A mengirim video ke server, lalu server meneruskannya ke Browser B. Akibatnya, model ini memiliki tiga kelemahan berikut.

- **Server bottleneck**: bandwidth server naik drastis karena setiap stream masuk lalu keluar lagi dari server.
- **Latensi tinggi**: latensi video naik menjadi sekitar 500 ms sampai 5 detik karena setiap paket menempuh dua perjalanan dan antre di server.
- **Risiko privasi**: stream data melewati server dan dapat tersimpan di sana, sehingga pihak server berpotensi melihat isi percakapan.

Model WebRTC membalik keadaan itu dengan menghubungkan Browser A dan Browser B secara peer-to-peer (P2P), yaitu kedua pihak berkomunikasi langsung tanpa perantara. Karena paket audio dan video mengalir langsung antar-browser (direct media stream), latensinya dapat turun di bawah 100 sampai 200 ms. Selain itu, server tidak lagi menanggung beban video sehingga biaya bandwidth server untuk media hilang.

![Perbandingan model tradisional yang meneruskan media lewat server dengan model WebRTC yang mengirim media langsung antar-browser](diagrams/webrtc-model.svg)

Gambar di atas memperlihatkan bahwa perbedaan kedua model terletak pada jalur media. Pada model kiri, server berada di tengah jalur sehingga semua beban dan risiko menumpuk di server. Pada model kanan, jalur media hanya menghubungkan dua browser. Meskipun demikian, model kanan belum menunjukkan bagaimana kedua browser saling menemukan; bagian Arsitektur dan Akses Media menjawab hal itu.

### Kapabilitas inti WebRTC

WebRTC menyediakan tiga kapabilitas inti, dan setiap kapabilitas diwakili oleh satu objek API.

| Kapabilitas | Objek API | Fungsi |
| --- | --- | --- |
| Media | `MediaStreamTrack` | Membawa audio, video, dan screen sharing; setiap track adalah satu aliran media, misalnya satu track kamera dan satu track mikrofon |
| Peer connection | `RTCPeerConnection` | Mengelola negosiasi sesi, transport, dan track yang masuk dari peer jauh (remote peer) |
| Data channel | `RTCDataChannel` | Membawa data aplikasi, misalnya pesan chat, game state, atau file kecil |

Tabel ini menunjukkan bahwa WebRTC tidak terbatas pada video call. Media mengalir melalui track, sedangkan data aplikasi yang bukan media mengalir melalui data channel; keduanya menumpang pada satu `RTCPeerConnection` yang sama. Dengan demikian, sebuah aplikasi kolaborasi dapat mengirim suara lewat track dan posisi objek atau pesan chat lewat data channel tanpa server perantara.

### Apakah peer-to-peer selalu lebih baik?

Slide menutup bagian ini dengan pertanyaan apakah komunikasi audio/video P2P selalu baik dalam semua situasi. Jawabannya tidak, karena keunggulan P2P bergantung pada jumlah peserta dan kondisi jaringan. Pertama, pada panggilan dengan banyak peserta, setiap browser harus mengirim stream ke setiap peer lain sehingga bandwidth upload dan beban CPU tiap peserta naik cepat; bagian API Minimum dan Pertimbangan Produksi membahas solusinya, yaitu media server seperti SFU. Kedua, jaringan dengan NAT atau firewall ketat dapat menggagalkan koneksi langsung sehingga media tetap harus di-relay oleh server TURN. Ketiga, bila percakapan perlu direkam, dimoderasi, atau diarsipkan di server, jalur P2P justru menyulitkan karena media tidak pernah melewati server.

> [!warning] Miskonsepsi umum
> Dibuat penulis. "WebRTC peer-to-peer berarti aplikasi sama sekali tidak memerlukan server." Anggapan ini keliru. WebRTC tetap memerlukan signaling server untuk mempertemukan kedua peer, STUN server untuk menemukan alamat publik, dan TURN server sebagai relay ketika jalur langsung gagal. Yang hilang pada kondisi ideal hanyalah beban media di server, bukan server itu sendiri.

### Langkah pengerjaan

Langkah ini dipakai untuk soal yang meminta pemilihan teknik komunikasi real-time pada sebuah studi kasus, misalnya bagian komunikasi pada soal aplikasi simulasi laboratorium 3D dengan realtime interaction.

1. **Input soal**: daftar fitur aplikasi (misalnya video call, chat, sinkronisasi posisi objek 3D, notifikasi), perkiraan jumlah peserta per sesi, dan kebutuhan penyimpanan atau moderasi.
2. Pisahkan setiap fitur menurut jenis datanya: media (audio, video, layar) atau data aplikasi (pesan, state objek, event).
3. Tentukan arah dan sifat komunikasinya: satu arah server ke client, dua arah client dengan server, atau dua arah antar-client dengan latensi rendah.
4. Pilih jalurnya. Media dua arah antar-user dengan latensi rendah memakai WebRTC `MediaStreamTrack`. Data antar-user yang sering dan butuh latensi rendah memakai `RTCDataChannel`. Data yang harus tersimpan, divalidasi, atau dibagikan ke banyak user sekaligus memakai server (WebSocket atau HTTP), sesuai materi Progressive Web App dan Teknik Komunikasi.
5. Periksa jumlah peserta. Untuk dua sampai sekitar empat peserta, mesh P2P masih wajar; untuk jumlah lebih besar, pilih SFU agar setiap browser hanya mengirim satu stream.
6. Sebutkan server pendukung yang tetap dibutuhkan: signaling server, STUN, dan TURN.
7. **Bentuk jawaban akhir**: tabel atau daftar "fitur, jalur komunikasi, alasan", ditutup satu kalimat tentang komponen server yang tetap diperlukan.

## Arsitektur dan Akses Media

Arsitektur dasar WebRTC terdiri atas empat jenis komponen: dua browser yang masing-masing memiliki `RTCPeerConnection`, satu signaling server, dan ICE server yang berupa STUN atau TURN. Setiap komponen menangani satu jalur yang berbeda, sehingga memahami arsitektur berarti memahami jalur apa yang lewat di mana.

![Arsitektur dasar WebRTC dengan signaling server, dua browser, serta STUN dan TURN sebagai ICE server](diagrams/webrtc-arsitektur.svg)

Gambar di atas menunjukkan tiga jalur. Jalur atas adalah jalur signaling: kedua browser bertukar offer, answer, dan ICE candidate melalui signaling server, tetapi tidak ada media yang lewat di sini. Jalur tengah adalah jalur media: audio, video, dan data mengalir langsung antara kedua `RTCPeerConnection` bila jalur langsung tersedia. Jalur bawah menghubungkan setiap browser dengan ICE server untuk mengumpulkan calon alamat koneksi; STUN hanya membantu menemukan alamat publik, sedangkan TURN membawa media sebagai relay ketika jalur langsung gagal.

### Signaling bersifat out-of-band

Standar WebRTC tidak menetapkan cara signaling. Signaling dilakukan out-of-band, artinya di luar jalur yang distandarkan WebRTC, sehingga pengembang bebas memilih mekanismenya: pesan SDP lewat HTTP, WebSocket, REST API, atau bahkan dikirim lewat WhatsApp. Slide menanyakan mengapa standar membiarkannya terbuka. Alasannya, setiap aplikasi sudah memiliki cara sendiri untuk mengenali pengguna, membuat room, dan memberi izin; dengan membiarkan signaling bebas, WebRTC dapat dipasang di atas sistem autentikasi dan infrastruktur pesan yang sudah ada, dan tidak memaksakan satu jenis server. Konsekuensinya, pengembang wajib membangun dan mengamankan signaling server sendiri.

### Mengakses kamera dan mikrofon

Langkah pertama aplikasi video call adalah meminta izin memakai kamera dan mikrofon. Browser kemudian mengembalikan sebuah `MediaStream`, yaitu kumpulan track media lokal, dan aplikasi sebaiknya menampilkan stream lokal itu sebelum membuat koneksi agar pengguna dapat memeriksa kameranya.

```javascript
const stream = await navigator.mediaDevices
  .getUserMedia({
    video: true,
    audio: true
  });

localVideo.srcObject = stream;
```

Pemanggilan `getUserMedia` bersifat asinkron karena browser harus menunggu keputusan pengguna. Bila pengguna menolak, promise gagal dan aplikasi harus menangani penolakan itu. Stream kamera dan mikrofon berisi data sensitif, sehingga browser meminta persetujuan (consent) dan menampilkan indikator, biasanya titik hijau atau merah, selama perangkat dipakai. Indikator ini merupakan bagian dari standar keamanan W3C, bukan pilihan aplikasi.

> [!warning] Miskonsepsi umum
> Dibuat penulis. "Setelah izin diberikan, aplikasi bebas menyalakan kamera tanpa diketahui pengguna." Anggapan ini keliru karena browser tetap menampilkan indikator selama perangkat aktif. Aplikasi juga wajib menghentikan track (`track.stop()`) ketika tidak dipakai; pada demo kelas, menghentikan track langsung mematikan kamera.

### Langkah pengerjaan

Langkah ini dipakai untuk soal yang meminta arsitektur dan komponen aplikasi dengan interaksi real-time antar-user (bagian a pada soal studi kasus).

1. **Input soal**: fitur real-time aplikasi dan siapa yang berinteraksi dengan siapa.
2. Gambar atau sebutkan dua browser sebagai peer, masing-masing dengan `RTCPeerConnection`, serta sumber media lokal dari `getUserMedia` bila ada audio atau video.
3. Tambahkan signaling server dan sebutkan transportnya, biasanya WebSocket, beserta isi pesannya: offer, answer, dan ICE candidate.
4. Tambahkan ICE server: STUN untuk menemukan alamat publik dan TURN sebagai relay saat koneksi langsung gagal.
5. Tandai jalur mana yang membawa media dan mana yang tidak: signaling dan STUN tidak membawa media, TURN membawa media hanya sebagai relay.
6. Tambahkan komponen di luar WebRTC yang dibutuhkan kasus: server aplikasi untuk menyimpan state dan autentikasi, serta SFU bila peserta banyak.
7. **Bentuk jawaban akhir**: diagram blok atau daftar komponen dengan satu kalimat fungsi untuk setiap komponen.

## Signaling, ICE, STUN, dan TURN

Signaling adalah proses pertukaran informasi sesi sebelum media dapat mengalir. Pertukaran itu berisi dua jenis pesan. Jenis pertama adalah SDP (Session Description Protocol), yaitu deskripsi sesi yang memuat codec, jenis media, dan parameter lain; SDP dikirim sebagai offer oleh pemanggil dan dijawab dengan answer oleh penerima. Jenis kedua adalah ICE (Interactive Connectivity Establishment) candidate, yaitu calon alamat jaringan (IP dan port) yang mungkin dapat dipakai untuk menghubungi sebuah peer. WebRTC tidak menetapkan transport signaling, sehingga pesan-pesan ini dapat dikirim lewat WebSocket, HTTP, atau mekanisme aplikasi lain. Setelah kedua peer menyepakati parameter sesi dan menemukan jalur koneksi, barulah track audio dan video mengalir.

SDP sendiri bukan bagian dari standar WebRTC. SDP adalah standar IETF sejak 1998 yang kemudian lazim dipakai oleh aplikasi WebRTC untuk mendeskripsikan sesi.

### Alur offer, answer, dan ICE

Alur koneksi berjalan dalam enam langkah, dan urutannya penting karena setiap peer harus mengetahui deskripsi lokal dan deskripsi jauhnya sebelum koneksi terbentuk.

![Diagram urutan offer, answer, pertukaran ICE candidate, dan connectionState connected antara dua browser melalui signaling server](diagrams/webrtc-offer-answer.svg)

1. Browser A membuat offer dengan `createOffer`, lalu memasangnya sebagai deskripsi lokal dengan `setLocalDescription`.
2. Offer dikirim lewat signaling ke Browser B.
3. Browser B memasang offer itu sebagai deskripsi jauh dengan `setRemoteDescription`, lalu membuat jawaban dengan `createAnswer`.
4. Answer dikirim lewat signaling ke Browser A.
5. Kedua browser saling bertukar ICE candidate lewat signaling. Candidate muncul bertahap selama browser menemukan alamat baru, sehingga pertukarannya berulang.
6. ICE menguji pasangan candidate, memilih pasangan yang berhasil, dan `connectionState` berubah menjadi `connected`.

Slide meringkas langkah 3 dan 4. Pada API yang sebenarnya, Browser B juga memasang answer sebagai deskripsi lokalnya dengan `setLocalDescription`, dan Browser A memasang answer yang diterimanya dengan `setRemoteDescription`; diagram di atas menampilkan kedua panggilan itu. Setelah langkah 6, media mengalir langsung antar-browser dan tidak lagi melewati signaling server.

### Peran STUN dan TURN

Kebanyakan perangkat berada di balik NAT (Network Address Translation) pada router rumah atau kantor, sehingga perangkat hanya mengetahui alamat privatnya dan tidak mengetahui alamat publik yang dilihat internet. Masalah inilah yang diselesaikan oleh STUN dan TURN, sedangkan signaling menyelesaikan masalah yang berbeda, yaitu pertukaran deskripsi sesi.

| Komponen | Fungsi utama | Membawa media? |
| --- | --- | --- |
| Signaling server | Bertukar offer, answer, dan ICE candidate | Tidak |
| STUN server (Session Traversal Utilities for NAT) | Menemukan alamat IP dan port publik sebuah peer yang tersembunyi di balik NAT atau router rumah | Tidak |
| TURN server (Traversal Using Relays around NAT) | Menjadi relay ketika koneksi P2P langsung gagal, misalnya karena firewall korporat yang ketat | Ya, sebagai relay |

Tabel ini memperlihatkan bahwa hanya TURN yang membawa media, dan itu pun hanya ketika jalur langsung gagal. ICE menggabungkan semuanya: ICE mengumpulkan candidate (alamat lokal, alamat publik dari STUN, dan alamat relay dari TURN), menguji pasangan candidate, lalu memilih pasangan jalur yang berhasil. Karena jalur langsung diuji lebih dulu, TURN menjadi pilihan terakhir.

Slide kemudian bertanya mengapa server tetap diperlukan bila WebRTC bersifat peer-to-peer. Jawabannya, kedua peer tidak dapat saling menghubungi sebelum mengetahui deskripsi sesi dan alamat satu sama lain. Signaling server memperkenalkan kedua peer, STUN memberi tahu setiap peer alamat publiknya, dan TURN menyelamatkan koneksi ketika jaringan menghalangi jalur langsung. Jadi, P2P berlaku untuk jalur media, bukan untuk proses penyiapan koneksi.

> [!example] Contoh
> Dibuat penulis. Mahasiswa A memakai Wi-Fi rumah, sedangkan mahasiswa B memakai jaringan kantor dengan firewall yang hanya mengizinkan lalu lintas keluar tertentu. Kandidat dari STUN berhasil ditemukan untuk keduanya, tetapi semua pasangan candidate langsung gagal diuji. ICE akhirnya memilih candidate relay, sehingga media A dan B mengalir lewat TURN. Bila setiap arah berupa video 1,5 Mbps, TURN menerima 3 Mbps dan mengirim 3 Mbps untuk satu panggilan ini. Interpretasinya, koneksi tetap berhasil, tetapi biaya bandwidth kembali ditanggung server untuk pasangan tersebut.

> [!warning] Miskonsepsi umum
> Dibuat penulis. "STUN dan TURN sama-sama me-relay media." Anggapan ini keliru. STUN hanya menjawab pertanyaan "alamat publik saya apa?" lalu selesai, sehingga media tidak pernah lewat STUN. TURN benar-benar meneruskan setiap paket media, sehingga TURN mahal dan dipakai hanya bila jalur langsung gagal.

### Langkah pengerjaan

Langkah ini dipakai untuk soal yang menanyakan alur koneksi WebRTC, peran signaling, atau pemilihan STUN dan TURN pada kondisi jaringan tertentu.

1. **Input soal**: kondisi jaringan para peserta (NAT rumah, jaringan kampus, seluler, firewall korporat) atau pertanyaan tentang urutan koneksi.
2. Tuliskan urutan enam langkah: offer dibuat dan dipasang lokal, offer dikirim, offer dipasang jauh dan answer dibuat, answer dikirim, ICE candidate dipertukarkan, lalu `connectionState` menjadi `connected`.
3. Untuk setiap peserta, tentukan apakah alamat publiknya dapat diketahui lewat STUN (NAT biasa) atau koneksi langsung kemungkinan gagal (firewall ketat atau NAT yang membatasi).
4. Bila jalur langsung mungkin, jawab bahwa media mengalir P2P dan server hanya dipakai untuk signaling dan STUN.
5. Bila jalur langsung gagal, jawab bahwa ICE memilih candidate relay sehingga media lewat TURN, lalu sebutkan konsekuensinya: latensi bertambah dan bandwidth ditanggung server.
6. **Bentuk jawaban akhir**: urutan langkah bernomor atau tabel "komponen, fungsi, membawa media atau tidak", ditambah kesimpulan jalur media yang terpilih.

## API Minimum dan Pertimbangan Produksi

Video call minimal hanya membutuhkan beberapa baris kode, dan setiap baris memetakan satu langkah dari alur sebelumnya. Kode berikut menangkap media lokal, menambahkan setiap track ke peer connection, menangani track yang datang dari peer jauh, dan mengirim ICE candidate lewat signaling.

```javascript
const stream = await navigator.mediaDevices
  .getUserMedia({ video: true, audio: true });

const pc = new RTCPeerConnection({ iceServers });
stream.getTracks().forEach(track =>
  pc.addTrack(track, stream)
);

pc.ontrack = event => {
  remoteVideo.srcObject = event.streams[0];
};

pc.onicecandidate = event => {
  signaling.send(event.candidate);
};
```

Konfigurasi `iceServers` berisi alamat server STUN dan TURN yang dipakai ICE untuk mengumpulkan candidate. Pemanggilan `addTrack` membuat track lokal ikut dinegosiasikan dalam offer atau answer. Handler `ontrack` dipanggil ketika track dari peer jauh tiba, sehingga video jauh dapat ditampilkan. Handler `onicecandidate` dipanggil setiap kali browser menemukan candidate baru, lalu candidate itu dikirim lewat signaling. Objek `signaling` dalam contoh ini masih berupa abstraksi; pada aplikasi nyata, objek itu biasanya sebuah koneksi WebSocket ke signaling server.

### Pertimbangan produksi

Aplikasi WebRTC yang berjalan baik di laboratorium belum tentu berjalan baik di jaringan pengguna. Karena itu, slide memberikan empat kelompok pertimbangan produksi.

| Aspek | Pertimbangan |
| --- | --- |
| Permissions and privacy | Tangani izin yang ditolak dan tunjukkan dengan jelas kapan kamera atau mikrofon aktif |
| Connectivity | Sediakan layanan TURN yang terautentikasi, lalu uji di jaringan kantor, kampus, seluler, dan jaringan dengan firewall ketat |
| Operations | Pantau `connectionState`, ICE state, bitrate, packet loss, dan kegagalan setup |
| Multiparty calls | Untuk panggilan besar, pertimbangkan media server seperti SFU agar setiap browser tidak mengirim media ke setiap peer |

Keempat aspek ini saling melengkapi. Aspek connectivity menjawab mengapa TURN harus terautentikasi: TURN meneruskan bandwidth, sehingga TURN yang terbuka dapat disalahgunakan pihak lain. Aspek operations memberi metrik yang dapat dipakai untuk menjawab soal tentang komponen performansi pada aplikasi real-time. Aspek multiparty kembali ke pertanyaan apakah P2P selalu baik.

SFU (Selective Forwarding Unit) adalah media server yang menerima satu stream dari setiap peserta lalu meneruskannya ke peserta lain tanpa menggabungkan video. Pada mesh P2P dengan $n$ peserta dan bitrate $b$ per stream, setiap peserta mengunggah $(n-1)b$ karena harus mengirim ke setiap peer lain. Pada SFU, setiap peserta hanya mengunggah $b$, sedangkan unduhannya tetap $(n-1)b$ bila semua video ditampilkan. Jumlah peer connection pada mesh adalah $n(n-1)/2$, sedangkan pada SFU setiap peserta cukup memiliki satu koneksi ke SFU.

![Topologi mesh peer-to-peer dibanding SFU untuk empat peserta dengan video 1,5 Mbps](diagrams/webrtc-mesh-sfu.svg)

> [!example] Contoh
> Dibuat penulis. Sebuah panggilan memiliki $n=4$ peserta dengan video $b=1{,}5$ Mbps per stream. Pada mesh, setiap peserta mengunggah $(4-1)\times 1{,}5 = 4{,}5$ Mbps dan jaringan memuat $4\times 3/2 = 6$ peer connection. Pada SFU, setiap peserta hanya mengunggah $1{,}5$ Mbps, sedangkan SFU menerima $4\times 1{,}5 = 6$ Mbps dan mengirim $4\times 3\times 1{,}5 = 18$ Mbps. Interpretasinya, SFU memindahkan beban upload dari browser peserta ke server, sehingga SFU cocok ketika upload peserta terbatas, tetapi server kembali menanggung bandwidth media.

Pengamatan pada contoh ini mengikat seluruh materi. Model WebRTC menghapus beban media dari server pada panggilan dua orang, tetapi ketika peserta bertambah, sebagian beban itu harus dikembalikan ke server dalam bentuk SFU. Jadi, pemilihan arsitektur selalu merupakan kompromi antara beban browser, beban server, latensi, dan biaya.

### Demo dan pemeriksaan pemahaman

Demo kelas menghubungkan dua browser. Aplikasi dibuka di dua tab atau dua browser, akses kamera dan mikrofon diizinkan, lalu satu peer membuat room dan peer kedua bergabung sehingga video lokal dan video jauh tampil. Selama demo, mahasiswa diminta mengamati pesan offer dan answer di log, ICE candidate yang tiba bertahap, `connectionState` yang berubah menjadi `connected`, serta kamera yang mati ketika track dihentikan. Bila jaringan bermasalah, demo cukup menampilkan pratinjau kamera lokal lalu dilanjutkan dengan diagram offer dan answer.

Slide penutup merangkum WebRTC dalam satu kalimat: WebRTC mengelola komunikasi real-time, signaling memperkenalkan para peer, ICE menemukan jalur, dan TURN me-relay lalu lintas bila diperlukan. Tiga pertanyaan pemeriksaan pemahaman mengikuti rangkuman itu. Signaling server tidak membawa video pengguna, karena signaling hanya membawa offer, answer, dan ICE candidate. STUN dan TURN berbeda pada media: STUN hanya menemukan alamat publik, sedangkan TURN me-relay media saat jalur langsung gagal. Sebelum media mengalir, para peer bertukar deskripsi sesi SDP (offer dan answer) serta ICE candidate.

### Langkah pengerjaan

Langkah ini dipakai untuk soal yang meminta implementasi setiap komponen beserta alasannya (bagian b) dan komponen performansi beserta metriknya (bagian c) pada aplikasi real-time.

1. **Input soal**: daftar komponen dari jawaban arsitektur dan fitur real-time aplikasi.
2. Untuk setiap komponen, tuliskan teknologi atau API konkretnya: `getUserMedia` untuk media lokal, `RTCPeerConnection` dengan `addTrack` dan `ontrack` untuk media, `RTCDataChannel` untuk data antar-user, WebSocket untuk signaling, server STUN dan TURN terautentikasi untuk konektivitas, dan SFU bila peserta banyak.
3. Untuk setiap komponen, tuliskan alasannya dengan mengaitkan ke kebutuhan: latensi rendah, beban server, NAT dan firewall, privasi, atau jumlah peserta.
4. Bila peserta lebih dari beberapa orang, hitung beban upload mesh $(n-1)b$ dan bandingkan dengan SFU $b$ untuk membenarkan pilihan topologi.
5. Untuk performansi, sebutkan metrik dari aspek operations: `connectionState` dan ICE state, bitrate, packet loss, serta tingkat kegagalan setup; tambahkan latensi end-to-end dan waktu setup koneksi sebagai metrik turunan.
6. **Bentuk jawaban akhir**: tabel "komponen, implementasi, alasan" untuk bagian b dan tabel "komponen yang dicek, metrik" untuk bagian c.

Soal terkait: Latihan WebRTC pada Question Map.
