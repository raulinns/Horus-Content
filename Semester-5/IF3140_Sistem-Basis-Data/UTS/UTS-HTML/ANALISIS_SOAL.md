# Analisis Seluruh Bundel Soal

Audit 36 halaman: 3 UTS dan 7 UAS. Kemunculan dihitung per naskah ujian, bukan jumlah subsoal. Prioritas pemilihan dan urutan mendahulukan tahun terbaru yang relevan. Soal halaman 35–36 merupakan catatan ringkas, bukan naskah resmi lengkap. Setiap 30 soal bundel dan 47 kelompok Google Docs kini memiliki tombol Cek Jawaban. Pembahasan adalah hasil penyusun, bukan kunci resmi; opsi sumber yang rusak tidak ditebak.

## M1

Utamakan UAS 2025/2026 no. 3a–b dan UAS 2024/2025 no. I.4a–b untuk perbandingan arsitektur terbaru. Keduanya berasal dari catatan soal ringkas dan ditandai sesuai sumber. Soal UAS 2021/2022 melengkapi latihan speed-up/scale-up dan pemilihan arsitektur pada kasus bank serta komputasi saintifik. Tidak ada soal pengantar DBMS langsung pada tiga UTS bundel; enam soal Google Docs melatih komponen, transaksi, arsitektur, dan DBA.

- UAS 2025/2026, no. 3a–b, PDF [36]: Shared-Nothing dan Distributed Database. Soal terbaru yang terkait materi ini; utamakan penjelasan mekanisme dan alasan, lalu gunakan soal UTS lebih lama untuk latihan penerapan.
- UAS 2024/2025, no. I.4a–b, PDF [35]: Arsitektur E-Commerce Global. Soal terbaru yang terkait materi ini; utamakan penjelasan mekanisme dan alasan, lalu gunakan soal UTS lebih lama untuk latihan penerapan.
- UAS 2021/2022, no. 1a, PDF [30]: Pengulangan Kasus Bank. Kasus ini mengulang kebutuhan bank pada UAS 2020/2021 no. 6a. Latih alasan pemilihan arsitektur, karena nama arsitektur saja belum menjawab permintaan soal.
- UAS 2021/2022, no. 1b, PDF [30]: Pengulangan Kasus Prediksi Gempa. Kasus ini mengulang UAS 2020/2021 no. 6b dan menguji alasan menghubungkan workload komputasi dengan arsitektur.
- UAS 2021/2022, no. 4a–b, PDF [31]: Speed-Up, Scale-Up, dan Batas Paralelisme. Pendalaman arsitektur paralel: bedakan mempercepat beban yang sama dari mempertahankan waktu ketika beban dan sumber daya bertambah.

Latihan Google Docs: 6 soal/kelompok soal; tahun tidak tersedia.

## M2

Pemilihan indeks muncul pada ketiga UTS, sedangkan perubahan B+-tree muncul pada dua UTS. Mulailah dari alasan pemilihan ordered index, hash, dan bitmap, lalu latih insert/delete dengan kapasitas node yang dinyatakan. Lima soal pilihan mencakup pertimbangan penggunaan, desain indeks dari workload, dense/secondary, dan perubahan pohon.

- UTS 2020/2021, no. 2a(i–ii), PDF [9]: Secondary Dense dan Bitmap. Soal menggabungkan alasan struktural secondary index harus dense pada model slide dengan pemilihan bitmap berdasarkan karakter data. Ini melanjutkan pola pemilihan indeks pada dua UTS terdahulu.
- UTS 2020/2021, no. 2b(i–iii), PDF [9]: Indeks pada Basis Data Kepegawaian. UTS terbaru dalam bundel: latih alasan pemilihan indeks serta hasil perubahan state pohon. Soal 2019/2020 melengkapi variasi.
- UTS 2020/2021, no. 2c(i–iii), PDF [9]: Insert dan Delete B+-Tree Terbaru. UTS terbaru dalam bundel: latih alasan pemilihan indeks serta hasil perubahan state pohon. Soal 2019/2020 melengkapi variasi.
- UTS 2019/2020, no. 1b, PDF [7]: B+-Tree dan Bitmap. Pasangan ini menguji perbedaan struktur terurut dan representasi bit. Bandingkan jenis predicate, cardinality, dan intensitas update berdasarkan workload.
- UTS 2019/2020, no. 1d, PDF [7]: Insert dan Delete B+-Tree. Pola perubahan pohon berulang pada UTS 2020/2021 no. 2c. Tunjukkan occupancy, split, separator, dan penanganan underflow, bukan hanya gambar akhirnya.

Latihan Google Docs: 7 soal/kelompok soal; tahun tidak tersedia.

## M3

Tuning muncul pada ketiga UTS, tetapi jenis tugasnya berbeda. UTS 2017/2018 menekankan strategi dan kasus schema tuning, UTS 2019/2020 meminta tiga level tuning, dan UTS 2020/2021 menanyakan buffering serta RAID. Kuasai satu pola alasan: jelaskan workload, perubahan yang diusulkan, manfaat, dan biaya maintenance. Kasus SUPPLIER dari Google Docs menggabungkan semua keputusan desain tersebut.

- UTS 2020/2021, no. 2d(i), PDF [9]: Buffering dan Penambahan Memori. Fokus soal adalah alasan memilih blok untuk buffer dan keputusan menambah RAM. Jelaskan reuse, bottleneck I/O, serta perbandingan biaya menyimpan blok dengan biaya akses berulang.
- UTS 2020/2021, no. 2d(ii), PDF [9]: RAID 5 dan RAID 10. Bandingkan kapasitas efektif, toleransi kegagalan, dan pekerjaan write parity atau mirror. Kaitkan kesimpulan dengan workload agar jawaban tidak berhenti pada hafalan definisi.
- UTS 2019/2020, no. 1a, PDF [7]: Tiga Level Performance Tuning. Soal ini menanyakan level tuning, bukan tiga strategi schema tuning. Bedakan lingkup keputusan desain/aplikasi, pengaturan DBMS, dan sumber daya hardware sesuai pembagian slide.
- UTS 2017/2018, no. 1a, PDF [3]: Strategi Schema Tuning. Tiga strategi perlu dijelaskan melalui perubahan struktur dan dampaknya pada workload. Horizontal splitting, vertical splitting, dan denormalisasi memberi kerangka jawaban, dengan konsekuensi maintenance masing-masing.
- UTS 2017/2018, no. 1b, PDF [3]: Tuning Sistem Akademik. Kasus memberikan pola akses IPK/capaian akademik yang sering dan biodata rinci yang jarang. Gunakan frekuensi tersebut untuk menjelaskan pemisahan kolom serta pengurangan komputasi berulang.

Latihan Google Docs: 11 soal/kelompok soal; tahun tidak tersedia.

## M4

Query processing dan optimization muncul pada ketiga UTS. Perubahan plan, pemilihan join, external sorting, serta counterexample menjadi pola latihan yang didukung sumber. Permintaan hitung cost tetap terlihat pada soal asli, tetapi bagian numeriknya dilewati sesuai cakupan Anda. SQL tuning eksplisit tersedia pada Google Docs; tidak ditemukan soal dengan tugas SQL tuning eksplisit di tiga UTS bundel.

- UTS 2020/2021, no. 3b, PDF [10]: Heuristics pada Query Plan. Gunakan selection pushdown pada jenis_wahana dan keahlian_utama, pertahankan join key, lalu jelaskan perubahan ukuran input serta hasil antara. Kesetaraan hasil tetap menjadi syarat utama.
- UTS 2019/2020, no. 2b, PDF [7]: External Sort-Merge dengan Buffer Terbatas. Soal menguji pembentukan sorted runs dan berapa input run dapat digabung dengan buffer yang tersedia. Bedakan tahap membuat run dengan tahap merge.
- UTS 2017/2018, no. 2a, PDF [4]: Nested-Loop dan Block Nested-Loop. Jelaskan pasangan tuple yang diuji serta bagaimana block nested-loop memakai beberapa tuple outer bersama untuk mengurangi pengulangan akses inner.
- UTS 2017/2018, no. 2b, PDF [4, 5]: Dua Query Evaluation Plan. Latih dua plan yang setara dengan pushdown selection dan pilihan algoritme join. Skema, aljabar, dan statistik harus dibaca bersama sebelum menentukan operator.
- UTS 2017/2018, no. 2c(i–ii), PDF [5]: Counterexample Kesetaraan Aljabar. Dua pasangan ekspresi asli ada pada cuplikan. Gunakan instance kecil lalu hitung kedua sisi untuk menunjukkan hasil berbeda; satu counterexample cukup untuk membantah klaim universal.

Latihan Google Docs: 4 soal/kelompok soal; tahun tidak tersedia.

## M5

Soal phantom phenomenon UAS 2025/2026 no. 5c(iii) ditempatkan pertama sebagai soal terbaru yang relevan. ACID dan klasifikasi schedule muncul pada ketiga UTS. Bentuk soal bergeser dari menjelaskan definisi dan membuat contoh menuju membangun atau mengklasifikasikan schedule dengan sifat tertentu. Latih graph konflik, asal nilai yang dibaca, dan posisi commit sebagai pemeriksaan terpisah; satu jawaban serializable tidak otomatis menentukan recoverable atau cascadeless.

- UAS 2025/2026, no. 5c(iii), PDF [36]: Phantom Phenomenon. Soal terbaru yang terkait materi ini; utamakan penjelasan mekanisme dan alasan, lalu gunakan soal UTS lebih lama untuk latihan penerapan.
- UTS 2020/2021, no. 4b(i–iii), PDF [11]: Klasifikasi Tiga Schedule. Kerjakan tiga pemeriksaan untuk setiap schedule: graph konflik, asal write yang dibaca, dan posisi commit. Jika graph asiklik, tulis topological order sebagai bukti urutan serial ekuivalen.
- UTS 2019/2020, no. 3a, PDF [8]: ACID pada Kasus Nonperbankan. Larangan contoh perbankan berarti Anda perlu menyiapkan kasus reservasi, pembelian, atau inventori. Gunakan kasus yang cukup kaya untuk memperlihatkan kegagalan parsial dan perebutan data.
- UTS 2019/2020, no. 3c(i–iii), PDF [8]: Membangun Schedule dengan Sifat Tertentu. Soal meminta Anda membangun contoh, bukan hanya mengklasifikasikan schedule yang disediakan. Susun urutan read/write untuk mengendalikan edge, lalu atur posisi commit untuk mengendalikan recoverability.
- UTS 2017/2018, no. 3b, PDF [5, 6]: Serial, Serializable, Cascadeless, Recoverable. Pertahankan urutan internal setiap transaksi pada tabel asli saat membuat contoh. Uji konflik untuk serializability dan reads-from/commit untuk dua sifat recovery secara terpisah.

Latihan Google Docs: 11 soal/kelompok soal; tahun tidak tersedia.

## M6

Dahulukan bonus UAS 2025/2026 no. 5c(i) tentang escalation dan 5c(ii) tentang tree protocol; lanjutkan trace lengkap dari UTS 2020/2021. Soal lock-based concurrency muncul pada ketiga UTS. Automatic acquisition muncul pada UTS 2019/2020 dan 2020/2021, sedangkan multiple granularity muncul pada UTS 2017/2018 serta 2020/2021. Tree protocol muncul pada UTS 2020/2021. Utamakan trace request/grant/wait dan backlog, kemudian aturan umur untuk prevention, serta compatibility ancestor untuk granularity. Soal UAS tentang timestamp, validation, atau multiversion tidak dijadikan pengganti materi lock-based Anda.

- UAS 2025/2026, no. 5c(i), PDF [36]: Lock-Granularity Escalation. Soal terbaru yang terkait materi ini; utamakan penjelasan mekanisme dan alasan, lalu gunakan soal UTS lebih lama untuk latihan penerapan.
- UAS 2025/2026, no. 5c(ii), PDF [36]: Tree Protocol Mencegah Deadlock. Soal terbaru yang terkait materi ini; utamakan penjelasan mekanisme dan alasan, lalu gunakan soal UTS lebih lama untuk latihan penerapan.
- UTS 2020/2021, no. 5A, PDF [12]: 2PL dan Wait-Die. Soal menggabungkan automatic locking, upgrade, dan wait-die. Catat umur peminta dan holder, efek rollback, pelepasan lock, serta waktu restart sesuai ketentuan soal.
- UTS 2020/2021, no. 5B(i–ii), PDF [12]: Tree Protocol. Gunakan struktur partial ordering asli ketika memilih lock pertama dan ancestor yang harus tetap dipegang. Setelah membuat trace legal, tunjukkan serializability melalui ketergantungan konflik.
- UTS 2020/2021, no. 5C(i–iii), PDF [12, 13]: Granularitas pada Tabel Pertandingan. Gunakan keterurutan tanggal untuk menentukan blok yang dibaca, lalu cocokkan mode T2 dan T3 pada node yang sama untuk menunjukkan titik wait. Membaca seluruh tabel dan membaca satu tanggal memerlukan pertimbangan granularity berbeda.

Latihan Google Docs: 8 soal/kelompok soal; tahun tidak tersedia.

## Audit per Nomor

### UTS 2017/2018

- 1. Performance Tuning (PDF 3,4): 1a — strategi/kasus schema tuning — M3; 1b — strategi/kasus schema tuning — M3; 1c — pemilihan dan desain indeks — M2/M3; 1d — pemilihan dan desain indeks — M2/M3.
- 2. Pemrosesan dan Optimilisasi Query (PDF 4,5): 2a — mekanisme dan perbandingan join — M4; 2b — query evaluation plan — M4; cost numerik dilewati; 2c(i–ii) — transformasi/equivalence aljabar — M4.
- 3. Transaksi (PDF 5,6): 3a — properti ACID dan tanggung jawab consistency — M5; 3b — schedule atau fenomena isolasi — M5.
- 4. Kontrol Konkurensi (PDF 6): 4a — locking dan 2PL — M5/M6; 4b(i–ii) — multiple granularity atau escalation — M6; 4c(i–ii) — timestamp ordering — Di luar cakupan UTS pengguna.

### UTS 2019/2020

Halaman berupa hasil pindai. S1 pada 1d tampak memuat key c dua kali; kebijakan duplicate perlu dinyatakan.

- 1. Performance & Index Tuning (PDF 7): 1a — level performance tuning — M3; 1b(i–ii) — pemilihan dan desain indeks — M2/M3; 1c(i–v) — pemilihan dan desain indeks — M2/M3; 1d(i–iii) — insert/delete B+-tree — M2.
- 2. Query Processing and Optimization (PDF 7,8): 2a — mekanisme dan perbandingan join — M4; permintaan cost numerik dilewati; 2b — external sort-merge — M4; bagian blok transfer dilewati; 2c — query evaluation plan — M4; cost numerik dilewati.
- 3. Transaction (PDF 8): 3a — properti ACID dan tanggung jawab consistency — M5; 3b — properti ACID dan tanggung jawab consistency — M5; 3c(i–iii) — schedule atau fenomena isolasi — M5.
- 4. Concurrency Control (PDF 8): 4a — locking dan 2PL — M6; 4b — timestamp ordering — Di luar cakupan UTS pengguna; 4c — protokol multiversion — Di luar cakupan UTS pengguna.

### UTS 2020/2021

Bagian UTS ini dimulai dari Soal 2 di bundel. Soal 1 tidak tersedia; tidak dibuat asumsi tentang isi soal yang hilang.

- 2. Performance Tuning (PDF 9): 2a(i–ii) — pemilihan dan desain indeks — M2; 2b(i–iii) — pemilihan dan desain indeks — M2/M3; 2c(i–iii) — insert/delete B+-tree — M2; 2d(i) — buffering dan penambahan memori — M3; 2d(ii) — perbandingan RAID — M3.
- 3. Query Processing and Optimization (PDF 10): 3a — query evaluation plan — M4; cost numerik dilewati; 3b — transformasi/equivalence aljabar — M4.
- 4. Transaction (PDF 11): 4a(i–ii) — properti ACID dan tanggung jawab consistency — M5; 4b(i–iii) — schedule atau fenomena isolasi — M5.
- 5. Concurrency Control (PDF 12,13): 5A — locking dan 2PL — M6; 5B(i–ii) — tree protocol — M6; 5C(i–iii) — multiple granularity atau escalation — M6.

### UAS 2017/2018

- 1. Concurrency Control (PDF 14): 1a — locking dan 2PL — M6; 1b — timestamp ordering — Di luar cakupan UTS pengguna.
- 2. Recovery (PDF 14): 2a — log, checkpoint, recovery, atau WAL — Di luar cakupan UTS pengguna; 2b — log, checkpoint, recovery, atau WAL — Di luar cakupan UTS pengguna; 2c — log, checkpoint, recovery, atau WAL — Di luar cakupan UTS pengguna.
- 3. Security (PDF 14,15): 3a(i–ii) — otorisasi atau ancaman keamanan — Di luar cakupan UTS pengguna; 3b — otorisasi atau ancaman keamanan — Di luar cakupan UTS pengguna.
- 4. Integrity Constraints (PDF 15): 4a — penegakan integrity constraints — Di luar cakupan UTS pengguna; 4b — penegakan integrity constraints — Di luar cakupan UTS pengguna; 4c — penegakan integrity constraints — Di luar cakupan UTS pengguna.
- 5. Datawarehouse dan Data Mining (PDF 15,16): 5a — desain atau karakteristik data warehouse — Di luar cakupan UTS pengguna; 5b(i–ii) — task/metode data mining — Di luar cakupan UTS pengguna.
- 6. NoSQL (PDF 16,17): 6a — karakteristik/struktur NoSQL — Di luar cakupan UTS pengguna; 6b(i–iii) — karakteristik/struktur NoSQL — Di luar cakupan UTS pengguna.
- 7. Open Data dan DAMA (PDF 17): 7a(i–iii) — open data atau semantic web — Di luar cakupan UTS pengguna; 7b — data management/governance/quality — Di luar cakupan UTS pengguna.

### UAS 2018/2019

PDF 23 hanya berisi nomor halaman cetak 22; tidak ada soal tambahan.

- 1. Transaction Management (PDF 18,19): 1a — locking dan 2PL — M6; 1b — log, checkpoint, recovery, atau WAL — Di luar cakupan UTS pengguna; 1c — log, checkpoint, recovery, atau WAL — Di luar cakupan UTS pengguna.
- 2. Integrity Constraint (PDF 19,20): 2a–e — penegakan integrity constraints — Di luar cakupan UTS pengguna.
- 3. Database Security (PDF 20,21): 3a(i–iii) dan pencabutan hak — otorisasi atau ancaman keamanan — Di luar cakupan UTS pengguna; 3b(i–iii) — otorisasi atau ancaman keamanan — Di luar cakupan UTS pengguna.
- 4. Database System Architecture, Data Warehouse, dan Data Mining (PDF 21,22): 4a(i–ii) — perbandingan/pemilihan arsitektur — Pendalaman M1; speed-up/scale-up; 4b — desain atau karakteristik data warehouse — Di luar cakupan UTS pengguna; 4c(i–v) — desain atau karakteristik data warehouse — Di luar cakupan UTS pengguna; 4d(i–ii) — task/metode data mining — Di luar cakupan UTS pengguna.

### UAS 2019/2020

- 1. Transaction Management (PDF 24): 1a — timestamp ordering — Di luar cakupan UTS pengguna; 1b — log, checkpoint, recovery, atau WAL — Di luar cakupan UTS pengguna; 1c — log, checkpoint, recovery, atau WAL — Di luar cakupan UTS pengguna; 1d — log, checkpoint, recovery, atau WAL — Di luar cakupan UTS pengguna.
- 2. Integrity Constraints (PDF 24): 2a–e — penegakan integrity constraints — Di luar cakupan UTS pengguna.
- 3. Database Security (PDF 25): 3a(i–iv) — otorisasi atau ancaman keamanan — Di luar cakupan UTS pengguna; 3b — otorisasi atau ancaman keamanan — Di luar cakupan UTS pengguna.
- 4. Database System Architecture (PDF 25): 4a — perbandingan/pemilihan arsitektur — Pendalaman M1; distributed vs parallel; 4b — perbandingan/pemilihan arsitektur — Pendalaman M1; transaction vs data server; 4c — perbandingan/pemilihan arsitektur — Pendalaman M1; page vs item shipping; 4d — perbandingan/pemilihan arsitektur — Pendalaman M1; coarse/fine grain parallel.
- 5. Data Warehouse dan Data Mining (PDF 25): 5a — integrasi data, ETL/ELT — Di luar cakupan UTS pengguna; 5b(i–iv) — desain atau karakteristik data warehouse — Di luar cakupan UTS pengguna; 5c — task/metode data mining — Di luar cakupan UTS pengguna.

### UAS 2020/2021

- 1. Concurrency Control (PDF 26): 1a — timestamp ordering — Di luar cakupan UTS pengguna; 1b — protokol multiversion — Di luar cakupan UTS pengguna.
- 2. Recovery (PDF 26,27): 2a — log, checkpoint, recovery, atau WAL — Di luar cakupan UTS pengguna; 2b — log, checkpoint, recovery, atau WAL — Di luar cakupan UTS pengguna; 2c — log, checkpoint, recovery, atau WAL — Di luar cakupan UTS pengguna.
- 3. Database Security: Access Control (PDF 27): 3a–d — otorisasi atau ancaman keamanan — Di luar cakupan UTS pengguna.
- 4. Database Security: Application Security (PDF 27): 4 — otorisasi atau ancaman keamanan — Di luar cakupan UTS pengguna.
- 5. Database Architecture: Teori (PDF 28): 5a — perbandingan/pemilihan arsitektur — Pendalaman M1; transaction vs data server; 5b — perbandingan/pemilihan arsitektur — Pendalaman M1; speed-up vs scale-up.
- 6. Database Architecture: Kasus (PDF 28): 6a — perbandingan/pemilihan arsitektur — Pendalaman M1; bank bercabang; 6b — perbandingan/pemilihan arsitektur — Pendalaman M1; komputasi saintifik.
- 7. Data Warehouse Problem (PDF 29): 7a — desain atau karakteristik data warehouse — Di luar cakupan UTS pengguna; 7b — desain atau karakteristik data warehouse — Di luar cakupan UTS pengguna.
- 8. Data Mining Methods (PDF 29): 8 — task/metode data mining — Di luar cakupan UTS pengguna.
- 9. Big Data Analytics (PDF 29): 9 — big data dan HDFS–MapReduce — Di luar cakupan UTS pengguna.
- 10. Kuliah Tamu: Data Modelling (PDF 29): 10(i–ii) — open data atau semantic web — Di luar cakupan UTS pengguna.

### UAS 2021/2022

- 1. Database System Architecture (PDF 30): 1a — perbandingan/pemilihan arsitektur — Pendalaman M1; bank bercabang; 1b — perbandingan/pemilihan arsitektur — Pendalaman M1; komputasi saintifik.
- 2. Concurrency Control: Multiversion Schemes (PDF 30): 2a–b (pilih satu) — protokol multiversion — Di luar cakupan UTS pengguna.
- 3. Recovery (PDF 31): 3.1 — log, checkpoint, recovery, atau WAL — Di luar cakupan UTS pengguna; 3.2 — log, checkpoint, recovery, atau WAL — Di luar cakupan UTS pengguna.
- 4. Database System Architecture (PDF 31): 4a–b — perbandingan/pemilihan arsitektur — Pendalaman M1; speed-up/scale-up.
- 5. Data Warehouse (PDF 31,32): 5.1–4 — desain atau karakteristik data warehouse — Di luar cakupan UTS pengguna.
- 6. Concurrency Control: Validation-Based Protocol (PDF 32): 6 — validation-based protocol — Di luar cakupan UTS pengguna.
- 7. Concurrency Control: Locking with Multiple Granularities (PDF 33): 7.1a–b — multiple granularity atau escalation — M6; 7.2 — multiple granularity atau escalation — M6.
- 8. Concurrency Control: Snapshot Isolation (PDF 34): 8 — snapshot isolation — Di luar cakupan UTS pengguna.
- 9. Data Mining (PDF 34): 9 — task/metode data mining — Di luar cakupan UTS pengguna.
- 10. Recovery (PDF 34): 10 — log, checkpoint, recovery, atau WAL — Di luar cakupan UTS pengguna.

### UAS 2024/2025

Bagian ini berupa catatan soal ringkas dalam bundel, bukan naskah lengkap. Kasus I.1c menulis filter IF lalu STI, sehingga tidak dipaksakan menjadi contoh phantom yang pasti. Isi 10 pilihan ganda tidak tersedia.

- I.1. Concurrency Control (PDF 35): I.1a — timestamp ordering — Di luar cakupan UTS pengguna; I.1b — validation-based protocol — Di luar cakupan UTS pengguna; I.1c — schedule atau fenomena isolasi — M5; narasi sumber ambigu.
- I.2. Multiversion / Snapshot (PDF 35): I.2 — protokol multiversion — Di luar cakupan UTS pengguna.
- I.3. Recovery (PDF 35): I.3 — log, checkpoint, recovery, atau WAL — Di luar cakupan UTS pengguna.
- I.4. Arsitektur E-Commerce (PDF 35): I.4a–b — perbandingan/pemilihan arsitektur — Pendalaman M1; shared-nothing vs distributed.
- I.5. Data Management dan Governance (PDF 35): I.5a–c — data management/governance/quality — Di luar cakupan UTS pengguna.
- I.6. Integrasi Data (PDF 35): I.6a–b — integrasi data, ETL/ELT — Di luar cakupan UTS pengguna.
- II. Pilihan Ganda (10 soal) (PDF 35): II — isi soal tidak tersedia — Hanya judul tersedia; isi 10 soal tidak dicantumkan.

### UAS 2025/2026

Bagian ini berupa catatan soal ringkas. Pertanyaan 3c terpotong/tidak lengkap secara semantik pada sumber; jangan melengkapi kalimatnya dengan dugaan.

- 1. Data Management dan Data Governance (PDF 36): 1a–c — data management/governance/quality — Di luar cakupan UTS pengguna.
- 2. Data Integration (PDF 36): 2a–b — integrasi data, ETL/ELT — Di luar cakupan UTS pengguna.
- 3. Database Architecture (PDF 36): 3a–c — perbandingan/pemilihan arsitektur — Pendalaman M1; shared-nothing/distributed.
- 4. Failure Recovery (PDF 36): 4a–b — log, checkpoint, recovery, atau WAL — Di luar cakupan UTS pengguna.
- 5. Concurrency Control (PDF 36): 5a — timestamp ordering — Di luar cakupan UTS pengguna; 5b — validation-based protocol — Di luar cakupan UTS pengguna; 5c(i) — multiple granularity atau escalation — M6; escalation; 5c(ii) — tree protocol — M6; 5c(iii) — schedule atau fenomena isolasi — M5; phantom.
- 6. Multiversion Protocol (PDF 36): 6 (pilih satu) — protokol multiversion — Di luar cakupan UTS pengguna.

