# Outline Materi

## Materi Aktif

**Konsep Dasar Komputasi Paralel** — sumber: `../../Materi/01-Konsep-Dasar-Komputasi -Paralel.pdf.pdf`, slide 1–55.

## Outline Dosen

Outline berikut mempertahankan urutan penyajian dan penekanan deck.

| ID | Materi/Subtopik Dosen | Slide |
|---|---|---:|
| L01 | Motivasi: mengapa paralel, perkembangan hardware, kebutuhan kinerja, dan pertanyaan mengapa terdistribusi | 2 |
| L02 | Tren perkembangan prosesor, perlambatan peningkatan kinerja, kejenuhan clock speed, ILP wall, dan tren multicore | 3–5 |
| L03 | Timeline advanced computing/HPC: mainframe, vector computer, massively parallel/shared-memory multiprocessor, microprocessor, accelerator, dan cloud | 6–11 |
| L04 | Teknologi prosesor, tren paralelisasi, serta ILP, data-level, task-level, thread-level, dan request-level parallelism | 12–14 |
| L05 | Komputer paralel pada perangkat sehari-hari dan contoh kapasitas 128-way parallelism | 15 |
| L06 | Peran developer, definisi praktik parallel computing, dan sasaran performance | 16 |
| L07 | Perkembangan kebutuhan kinerja dan contoh aplikasi: cuaca, protein folding, drug discovery, energy research, dan data analysis | 17–22 |
| L08 | Alasan membangun sistem paralel: densitas transistor, konsumsi daya, panas, reliabilitas, dan peralihan ke multicore | 23–25 |
| L09 | Mengapa program paralel perlu ditulis: keterbatasan menjalankan banyak program serial dan translasi otomatis | 26–28 |
| L10 | Contoh penjumlahan: algoritma serial, pembagian data ke `p` core, partial sum privat, dan pengumpulan terpusat | 29–34 |
| L11 | Algoritma reduksi yang lebih baik: pemasangan core, reduksi bertingkat, dan analisis biaya | 35–40 |
| L12 | Task parallelism dan data parallelism beserta analogi koreksi ujian dan contoh kode | 41–47 |
| L13 | Koordinasi: communication, load balancing, dan synchronization | 48 |
| L14 | Ruang lingkup pemrograman: C, MPI, Pthreads, OpenMP/TBB/Cilk, dan CUDA | 49 |
| L15 | Sistem shared-memory dan distributed-memory | 50–51 |
| L16 | Terminologi concurrent computing, parallel computing, dan distributed computing | 52 |
| L17 | Kesimpulan tentang multicore, program serial, paralelisasi otomatis, koordinasi, dan kompleksitas program paralel | 53–54 |

Slide 1 adalah halaman judul dan slide 55 adalah halaman penutup tanpa materi baru.

## Outline Formal

Urutan formal dipindahkan dari motivasi menuju definisi, bentuk paralelisme, perancangan algoritma, koordinasi, lalu sarana implementasi. Setiap butir di bawah memiliki satu hasil belajar utama.

### F1 — Motivasi dan Evolusi Komputasi Paralel

1. **F1.1 Motivasi Komputasi Paralel dan Terdistribusi** — menjelaskan mengapa peningkatan hardware dan kebutuhan komputasi mendorong komputasi paralel serta mengapa kerja lintas mesin memerlukan komputasi terdistribusi. (slide 2, 17–22)
2. **F1.2 Tren Kinerja Prosesor dan Batas Penskalaan** — menjelaskan kejenuhan clock speed/ILP, rantai daya–panas–reliabilitas, dan peralihan dari single-core ke multicore. (slide 3–5, 23–25)
3. **F1.3 Evolusi Advanced Computing/HPC** — mengurutkan evolusi mainframe, vector computer, massively parallel/shared-memory multiprocessor, microprocessor, accelerator, dan cloud. (slide 6–12)
4. **F1.4 Kapasitas Paralel pada Prosesor Multicore** — menghitung dan menafsirkan contoh 128-way parallelism serta kapasitas yang terpakai oleh satu jalur serial. (slide 15–16)
5. **F1.5 Kebutuhan Kinerja dan Contoh Aplikasi** — menghubungkan kebutuhan speed, ukuran masalah, dan efisiensi energi dengan aplikasi komputasi ilmiah serta analisis data. (slide 16–22)

### F2 — Terminologi dan Tujuan Komputasi Paralel

1. **F2.1 Concurrent, Parallel, dan Distributed Computing** — membedakan tugas yang berlangsung bersamaan, tugas yang bekerja erat menyelesaikan satu masalah, dan program yang bekerja sama lintas lingkungan. (slide 2, 50–52)
2. **F2.2 Parallel Computing sebagai Praktik Developer** — menjelaskan kegiatan menemukan, mengekspose, dan mengekspresikan paralelisme serta menilai biaya, manfaat, dan batas implementasi. (slide 16, 26–28, 53–54)

### F3 — Bentuk Paralelisme

1. **F3.1 Paralelisme pada Tingkat Instruksi, Data, Thread, dan Request** — membedakan sumber paralelisme pada hardware serta siapa yang mengekspresikannya. (slide 13–14)
2. **F3.2 Data Parallelism** — menjelaskan pembagian data dengan operasi serupa pada setiap bagian melalui analogi koreksi ujian dan penjumlahan. (slide 41, 44, 46)
3. **F3.3 Task Parallelism** — menjelaskan pembagian tugas berbeda yang dapat berjalan bersamaan melalui analogi koreksi ujian dan fase receiving/addition. (slide 41–43, 45, 47)

### F4 — Dekomposisi dan Reduksi Paralel

1. **F4.1 Keterbatasan Solusi Serial dan Paralelisasi Otomatis** — menjelaskan mengapa banyak instance program serial atau translasi otomatis tidak otomatis menghasilkan solusi paralel yang efisien. (slide 26–28)
2. **F4.2 Dekomposisi Data dan Partial Sum Privat** — menelusuri pembagian `n` nilai ke `p` core, asumsi `p \ll n`, dan hasil partial sum untuk contoh `n=24`, `p=8`. (slide 29–32)
3. **F4.3 Reduksi Terpusat dan Bottleneck Master** — menelusuri pengiriman partial sum ke master, memperoleh jumlah global 95, dan mengidentifikasi biaya linear pada master. (slide 32–35, 39–40)
4. **F4.4 Reduksi Pohon dan Biaya Logaritmik** — menelusuri pasangan core pada setiap tahap dan membandingkan `p-1` dengan sekitar `\lceil\log_2 p\rceil` tahap pada jalur kritis. (slide 35–40)

### F5 — Koordinasi dan Organisasi Memori

1. **F5.1 Communication** — menjelaskan perpindahan partial sum atau informasi antar-core sebagai prasyarat kerja sama. (slide 32–38, 48)
2. **F5.2 Load Balancing** — menjelaskan pembagian kerja yang seimbang dan dampak core yang terlalu terbebani. (slide 30, 44–45, 48)
3. **F5.3 Synchronization** — menjelaskan mengapa core yang berjalan dengan laju berbeda perlu dibatasi urutannya. (slide 31–38, 48)
4. **F5.4 Shared-Memory dan Distributed-Memory** — membedakan ruang alamat bersama dari memori privat dengan message passing eksplisit. (slide 50–51)

### F6 — Pendekatan dan Sarana Pemrograman Paralel

1. **F6.1 Pemrograman Paralel Eksplisit dan Perancangan Ulang Algoritma** — membandingkan penulisan manual, translasi otomatis, dan kebutuhan memilih algoritma baru. (slide 26–28, 53–54)
2. **F6.2 Ekosistem MPI, Pthreads, OpenMP/TBB/Cilk, dan CUDA** — memetakan sarana yang diperkenalkan deck terhadap koordinasi dan organisasi sistem yang dituju, tanpa memperluas ke sintaks API pada materi pertama. (slide 49–51)

## Audit Granularitas

- Setiap butir formal memakai satu verba utama dan satu unit konsep yang dapat diuji secara mandiri.
- Data parallelism dan task parallelism dipisahkan karena mekanisme pembagian, contoh, dan miskonsepsinya berbeda.
- Reduksi terpusat dan reduksi pohon dipisahkan karena struktur komunikasi dan biayanya berbeda.
- Communication, load balancing, dan synchronization dipisahkan karena masing-masing memiliki tujuan serta failure mode berbeda.
- Shared-memory dan distributed-memory digabung dalam satu butir perbandingan karena maknanya muncul melalui kontras langsung pada atribut ruang memori dan mekanisme komunikasi.
- Daftar teknologi pemrograman digabung sebagai peta ekosistem karena deck pertama hanya memperkenalkan perannya; sintaks dan mekanisme rinci berada di materi berikutnya.

Status audit: **lulus untuk review pengguna**. Penulisan section belum dimulai sampai outline disetujui eksplisit.
