# Sumber Pendukung — Konsep Dasar Komputasi Paralel

Dokumen kerja ini memperkuat bagian slide yang masih berupa daftar atau definisi
singkat. Semua rujukan di bawah adalah sumber primer/resmi: spesifikasi MPI dan
OpenMP, dokumentasi vendor pemilik teknologi, publikasi lembaga pemerintah, atau
halaman proyek riset yang menjelaskan temuannya sendiri. Sumber kelas tetap menjadi
acuan urutan, istilah, dan cakupan utama.

## 1. Concurrent, Parallel, dan Distributed Computing

### Ringkasan yang dapat dipakai

- **Concurrency** adalah cara menyusun program sebagai beberapa komputasi yang
  dapat membuat progres secara independen. Aktivitasnya dapat saling berselang
  pada satu prosesor; karena itu concurrent tidak otomatis berarti benar-benar
  dieksekusi pada saat fisik yang sama.
- **Parallelism** adalah eksekusi beberapa komputasi secara simultan. Concurrency
  dapat menjadi struktur yang memungkinkan parallelism, tetapi keduanya bukan
  sinonim. Rumusan ini dinyatakan secara eksplisit oleh dokumentasi resmi Go:
  concurrency membahas komposisi komputasi independen, sedangkan parallelism
  membahas eksekusi simultan ([Go Blog — *Concurrency is not parallelism*](https://go.dev/blog/waza-talk),
  [Effective Go](https://go.dev/doc/effective_go#concurrency)).
- **Distributed computing** melibatkan komponen yang terhubung melalui jaringan
  dan bertukar pesan untuk mengerjakan atau mengoordinasikan tugas. NIST memakai
  ciri tersebut ketika menjelaskan distributed computing
  ([NIST — *Network-of-Things Model*](https://www.nist.gov/news-events/news/2016/07/nists-network-things-model-builds-foundation-help-define-internet-things)).
  Dalam model MPI, program terdiri dari proses otonom yang berkomunikasi melalui
  primitif komunikasi MPI dan biasanya memiliki ruang alamat masing-masing
  ([MPI 3.0, §2.7, hlm. 20/49 PDF](https://www.mpi-forum.org/docs/mpi-3.0/mpi30-report.pdf)).

### Kualifikasi penting

- Jangan mendefinisikan concurrency hanya sebagai “berjalan pada waktu yang sama”.
  Definisi itu justru menghapus perbedaannya dengan parallelism.
- Parallel dan distributed adalah dua sumbu yang dapat beririsan. Sebuah program
  paralel dapat berjalan pada satu mesin shared-memory; sebuah sistem terdistribusi
  dapat menjalankan banyak aktivitas tetapi tidak harus memecah satu komputasi
  numerik menjadi bagian paralel.
- “Distributed computing” lebih luas daripada “distributed-memory parallel
  computing”. MPI adalah contoh model pemrograman message passing, bukan definisi
  lengkap untuk semua sistem terdistribusi.

## 2. Shared-Memory, Distributed-Memory, dan Message Passing

### Ringkasan yang dapat dipakai

- Pada model **shared-memory**, thread berbagi objek tertentu dalam ruang data yang
  dapat diakses bersama. OpenMP secara resmi diposisikan sebagai API pemrograman
  paralel shared-memory; variabel dengan atribut `shared` diakses sebagai storage
  yang sama oleh thread/task terkait
  ([OpenMP — halaman spesifikasi 5.2](https://www.openmp.org/openmp-api-specification-5-2/),
  [OpenMP 5.2, §5.4.2 `shared`](https://www.openmp.org/spec-html/5.2/openmpsu36.html)).
  Akses bersama ini memudahkan pertukaran data, tetapi akses serentak yang saling
  konflik tetap memerlukan aturan sinkronisasi.
- Pada model **distributed-memory**, setiap proses biasanya mempunyai ruang alamat
  privat. Data yang dibutuhkan proses lain tidak dibaca langsung sebagai variabel
  lokalnya, tetapi dipindahkan lewat komunikasi. Standar MPI menyatakan bahwa
  proses-proses MPI biasanya berjalan pada address space masing-masing dan
  berkomunikasi melalui primitif MPI
  ([MPI 3.0, §2.7](https://www.mpi-forum.org/docs/mpi-3.0/mpi30-report.pdf)).
- **Message passing** adalah mekanisme komunikasi eksplisit: pengirim menentukan
  data/destinasi dan penerima mencocokkan pesan. MPI menyediakan point-to-point dan
  collective communication; communicator menentukan kelompok partisipan dan
  konteks komunikasinya
  ([MPI 4.1, Bab 4 dan Bab 6](https://www.mpi-forum.org/docs/mpi-4.1/mpi41-report.pdf)).

### Kualifikasi penting

- Jangan menyamakan “shared-memory = satu mesin” dan “distributed-memory = banyak
  mesin” secara mutlak. Itu gambaran implementasi yang umum, bukan batas definisi.
  MPI dapat diimplementasikan pada shared memory, dan MPI juga memiliki fasilitas
  shared-memory window; sebaliknya, satu node NUMA dapat memiliki karakter akses
  memori yang tidak seragam.
- “Memori privat” bukan berarti proses tidak dapat berbagi data sama sekali; artinya
  data tidak otomatis berada dalam satu address space yang sama. Pertukaran dilakukan
  melalui pesan, one-sided communication, file, atau mekanisme eksplisit lain.
- Model dapat digabung. Program hibrida lazim memakai MPI antarproses/node dan
  OpenMP antarthread di dalam satu proses/node.

## 3. Tingkat dan Bentuk Paralelisme

### Instruction-Level Parallelism (ILP)

ILP adalah peluang menjalankan instruksi atau micro-operation independen dari satu
aliran instruksi secara tumpang-tindih/paralel. Prosesor dapat mengekstraknya lewat
pipeline, multiple issue, dan out-of-order execution; dependency chain membatasi
berapa banyak operasi yang dapat berjalan bersamaan. Manual optimisasi Intel
menggunakan retirement throughput sebagai indikator ILP yang dapat diekstrak dan
menjelaskan bahwa dependency chain membatasi eksekusi micro-op paralel
([Intel® 64 and IA-32 Optimization Reference Manual](https://www.intel.com/content/dam/doc/manual/64-ia-32-architectures-optimization-manual.pdf)).

### Data Parallelism

Data parallelism membagi koleksi data menjadi item/subset dan menjalankan pola
operasi yang sama pada bagian-bagian tersebut. Dokumentasi Intel Advisor menjelaskan
loop sebagai parallel site dan pemrosesan setiap item sebagai task instance
([Intel Advisor — *Data and Task Parallelism*](https://www.intel.com/content/www/us/en/docs/advisor/user-guide/2024-1/data-and-task-parallelism.html)).
Contoh yang konsisten dengan slide adalah membagi larik ke beberapa core, menghitung
partial sum dengan kode yang sama, lalu mereduksi hasilnya.

### Task Parallelism

Task parallelism membagi pekerjaan menjadi aktivitas berbeda yang dapat dikerjakan
secara independen atau tumpang-tindih. Intel membedakannya dari pola data-parallel:
beberapa aktivitas yang berbeda menjadi task terpisah
([Intel Advisor — *Data and Task Parallelism*](https://www.intel.com/content/www/us/en/docs/advisor/user-guide/2024-1/data-and-task-parallelism.html)).
OpenMP juga membedakan pembagian iterasi melalui worksharing dari pembentukan
explicit task yang dapat segera dijalankan atau ditunda oleh scheduler
([OpenMP 5.2 — Execution Model](https://www.openmp.org/spec-html/5.2/openmpse3.html)).

### Thread-Level Parallelism (TLP)

TLP berarti beberapa thread eksekusi tersedia untuk dijadwalkan dan dapat berjalan
paralel pada execution resources yang berbeda. Ini adalah **tingkat eksekusi**, bukan
sinonim langsung dari task parallelism: sebuah task dapat dijalankan oleh thread,
sedangkan thread adalah konteks eksekusinya. CUDA secara eksplisit mengenali
thread parallelism dan data parallelism sebagai paralelisme berbutir halus, serta
task parallelism sebagai paralelisme berbutir lebih kasar
([CUDA C++ Programming Guide, Bab 3](https://docs.nvidia.com/cuda/pdf/CUDA_C_Programming_Guide.pdf)).

### Request-Level Parallelism (RLP)

RLP berasal dari banyak permintaan yang relatif independen—misalnya request layanan
server—yang tersedia untuk diproses bersamaan. Halaman proyek riset Stony Brook
menjelaskan observasi primernya bahwa server sibuk sering melayani request serupa
atau identik secara concurrent, dan menyebut peluang itu request-level parallelism
([Stony Brook COMPAS — *Massively Parallel CPUs*](https://compas.cs.stonybrook.edu/projects/mpsp)).
Fokus metriknya biasanya throughput dan latency layanan, bukan percepatan satu
request tunggal.

### Kualifikasi penting

- ILP, DLP, TLP, task parallelism, dan RLP **bukan satu taksonomi dengan batas yang
  selalu saling lepas**. DLP/task parallelism menjelaskan sumber atau bentuk kerja;
  TLP menjelaskan konteks eksekusi; ILP menjelaskan granularitas di dalam satu stream;
  RLP menjelaskan paralelisme antarpekerjaan/request. Satu aplikasi dapat memakai
  beberapa bentuk sekaligus.
- Jangan menulis “data parallelism selalu SIMD” atau “task parallelism selalu MIMD”.
  Keduanya sering dipetakan demikian, tetapi programming model dan implementasi
  dapat berbeda.
- Pada GPU, thread SIMT tidak sama persis dengan thread CPU. CUDA menyatakan bahwa
  thread dalam satu block dapat berbagi shared memory dan sinkronisasi, sedangkan
  block harus dapat dijadwalkan dalam urutan apa pun
  ([CUDA Programming Guide — Programming Model](https://docs.nvidia.com/cuda/cuda-programming-guide/01-introduction/programming-model.html)).

## 4. Communication, Load Balancing, dan Synchronization

### Communication

Communication memindahkan data atau informasi kontrol di antara unit eksekusi.
Dalam contoh penjumlahan, pengiriman partial sum adalah komunikasi; operasi tambah
lokal bukan komunikasi. MPI membedakan point-to-point communication dari collective
communication dan memakai communicator untuk menentukan partisipan/konteks
([MPI 4.1, Bab 4, 6, dan 7](https://www.mpi-forum.org/docs/mpi-4.1/mpi41-report.pdf)).
Biayanya dapat berasal dari latency, volume data/bandwidth, jumlah pesan, dan
contention; karena itu “lebih banyak core” dapat menambah overhead komunikasi.
MPI Performance Guidelines menunjukkan, sebagai contoh konkret, bahwa ukuran pesan
dapat mengubah protokol transfer dan pesan besar dapat didominasi biaya pemindahan
data ([MPI Performance Guidelines — *Ensuring Progress for MPI Nonblocking Operations*](https://mpi-performance-guidelines.github.io/progress.html)).

### Load Balancing

Load balancing berusaha mencegah sebagian worker menganggur sementara worker lain
masih memegang banyak pekerjaan. Pembagian statis cocok ketika biaya unit kerja
seragam dan dapat diprediksi. Pembagian dinamis dapat memperbaiki ketidakseimbangan
ketika biaya tidak seragam, tetapi menambah overhead penjadwalan. Semantik OpenMP
menunjukkan mekanismenya: pada `schedule(dynamic)`, thread mengambil satu chunk lalu
meminta chunk berikutnya sampai pekerjaan habis
([OpenMP 5.2, §11.5.3](https://www.openmp.org/wp-content/uploads/OpenMP-API-Specification-5-2.pdf)).

### Synchronization

Synchronization menetapkan kapan suatu eksekusi boleh lanjut dan/atau kapan efek
memori harus terlihat oleh eksekusi lain. Barrier adalah contoh kuat: semua thread
dalam team harus mencapai barrier dan menyelesaikan task terkait sebelum ada thread
yang melewatinya
([OpenMP 5.2, §15.3.1, hlm. 301/320 PDF](https://www.openmp.org/wp-content/uploads/OpenMP-API-Specification-5-2.pdf)).
Synchronization diperlukan untuk menjaga dependensi, tetapi terlalu banyak barrier,
lock, atau waiting dapat menambah waktu idle dan serialisasi.

### Kualifikasi penting

- Communication bukan otomatis synchronization. Standar MPI memperingatkan bahwa
  selesainya collective operation pada satu proses tidak berarti proses lain sudah
  selesai atau bahkan sudah mulai; collective dapat memiliki atau tidak memiliki
  efek sinkronisasi
  ([MPI 4.1, §6.1](https://www.mpi-forum.org/docs/mpi-4.1/mpi41-report.pdf)).
- Load balance sempurna tidak selalu optimal bila biaya memindahkan data atau
  menjadwalkan ulang kerja lebih besar daripada idle time yang dihilangkan.
- Barrier tidak menyelesaikan data race dengan sendirinya. Program juga harus
  memastikan akses bersama mempunyai aturan ordering/atomicity yang benar.

## 5. Reduksi Terpusat dan Reduksi Pohon

### Semantik reduksi

Reduksi menggabungkan satu nilai dari setiap partisipan memakai operasi seperti
penjumlahan, minimum, atau maksimum. `MPI_Reduce` menggabungkan input semua proses
dan mengembalikan hasil pada proses `root`
([MPI 4.1, §6.9](https://www.mpi-forum.org/docs/mpi-4.1/mpi41-report.pdf)).

### Analisis biaya untuk model slide

Misalkan `p` core sudah menghasilkan `p` partial sum dan satu operasi gabung memakan
satu unit waktu.

1. **Reduksi terpusat.** Jika master menerima dan menggabungkan `p-1` partial sum
   satu per satu, jalur kritis master berisi `p-1` penggabungan. Maka depth/span
   reduksi adalah `Theta(p)`.
2. **Reduksi pohon seimbang.** Pada setiap ronde, pasangan aktif menggabungkan hasil
   secara paralel sehingga jumlah partial sum tersisa paling banyak setengah. Setelah
   `k` ronde tersisa paling banyak `ceil(p/2^k)` hasil; karena itu dibutuhkan
   `ceil(log2 p)` ronde, yaitu depth `Theta(log p)`.
3. **Total work.** Kedua struktur tetap membutuhkan tepat `p-1` operasi gabung untuk
   mengubah `p` nilai menjadi satu nilai. Jadi keuntungan pohon adalah mengurangi
   jalur kritis melalui paralelisme, bukan mengurangi total operasi aritmetika.

Standar MPI sendiri menampilkan implementasi reduksi naif yang berjalan sekuensial
antar-rank dan menyebut logarithmic tree reduction sebagai implementasi yang lebih
efisien dengan memanfaatkan associativity
([MPI 4.1, advice to implementors pada §6.9.5, hlm. 238/279 PDF](https://www.mpi-forum.org/docs/mpi-4.1/mpi41-report.pdf)).

### Asumsi dan edge case yang perlu ditulis

- Klaim `Theta(p)` versus `Theta(log p)` adalah **depth/jumlah ronde pada model
  ideal**, dengan pasangan komunikasi dapat berjalan bersamaan dan biaya tiap ronde
  dianggap sebanding. Waktu nyata juga dipengaruhi ukuran pesan, latency, bandwidth,
  contention, topologi jaringan, dan algoritma runtime.
- Untuk `p` bukan pangkat dua, ada peserta yang tidak mendapat pasangan pada ronde
  tertentu; batas ronde menjadi `ceil(log2 p)`, bukan tepat `log2 p`.
- Pohon memerlukan operasi yang associative agar pengelompokan ulang sah. Untuk
  floating-point addition, associativity tidak eksak sehingga urutan pohon dapat
  menghasilkan pembulatan yang sedikit berbeda. MPI 4.1 juga mengingatkan bahwa
  perubahan urutan evaluasi dapat mengubah hasil operasi floating point
  ([MPI 4.1, §6.9.1](https://www.mpi-forum.org/docs/mpi-4.1/mpi41-report.pdf)).
- `MPI_Reduce` menentukan **hasil semantik**, bukan menjamin runtime memakai pohon
  tertentu atau kompleksitas tertentu. Implementasi bebas memilih algoritma sesuai
  ukuran pesan, jumlah proses, topologi, dan sifat operator.
- Jika master hanya menerima semua partial sum lalu menghitungnya berurutan, istilah
  “bottleneck master” tepat. Namun operasi collective yang memiliki `root` tidak
  otomatis berarti semua data secara fisik dikirim langsung ke root; implementasi
  dapat memakai pohon atau algoritma lain.

## 6. Pemetaan Klaim ke Bagian Catatan

| Bagian formal | Sumber pendukung utama | Status perluasan |
|---|---|---|
| F2.1 Concurrent, Parallel, dan Distributed Computing | Go, NIST, MPI | `supplemented` |
| F3.1 Tingkat paralelisme | Intel Optimization Manual, CUDA, proyek riset Stony Brook | `supplemented` |
| F3.2 Data Parallelism | Intel Advisor, OpenMP | `supplemented` |
| F3.3 Task Parallelism | Intel Advisor, OpenMP | `supplemented` |
| F4.3 Reduksi terpusat | MPI 4.1 + derivasi model slide | `supplemented` |
| F4.4 Reduksi pohon | MPI 4.1 + derivasi model slide | `supplemented` |
| F5.1 Communication | MPI 4.1 | `supplemented` |
| F5.2 Load Balancing | OpenMP 5.2 | `supplemented` |
| F5.3 Synchronization | OpenMP 5.2, MPI 4.1 | `supplemented` |
| F5.4 Shared-/Distributed-Memory | OpenMP 5.2, MPI 3.0/4.1 | `supplemented` |
