---
title: Dasar komputer dan sistem operasi
mode: mendalam
layout: berlapis
---

## Mengapa OS penting dalam keamanan

**Hampir setiap serangan dan pertahanan pada akhirnya menyentuh ==process==, ==memori==, atau ==file==, sehingga pemahaman atas ketiganya menjadi dasar untuk membaca log dan perilaku malware.**

**==Batas privilege==, yaitu batas antara user dan kernel serta antara user dan admin, adalah hal yang berusaha dilintasi penyerang.**

**==Firmware== berada di bawah OS, sehingga kompromi pada firmware bertahan meskipun OS diinstal ulang; Intel ME dan AMD PSP adalah contohnya.**

| Istilah | Ringkasan katalog |
|---|---|
| Kernel | Inti OS yang mengendalikan perangkat keras dan sumber daya |
| User space dan kernel space | Pemisahan antara kode unprivileged dan kode privileged |
| System call | Permintaan program kepada kernel |
| Process dan thread | Program yang berjalan dan unit eksekusi di dalamnya |
| Virtual memory | Setiap process melihat address space-nya sendiri |
| Page fault | Akses ke memori yang belum dipetakan |
| Stack dan heap | Memori untuk pemanggilan fungsi dan memori untuk alokasi dinamis |
| UEFI | Firmware modern yang memulai OS |

Tabel ini hanya memuat definisi satu baris dari katalog topik. Bagian-bagian berikutnya menjabarkan mekanisme di balik sebagian besar istilah tersebut, mulai dari process, system call, dan virtual memory sampai firmware di bawah OS.

> [!note]- Penjelasan
> Ketiga pernyataan inti di atas membentuk alur bab ini. Pertama, catatan ini membahas cara OS mengelola process, memori, dan file, karena ketiganya menjadi titik sentuh serangan maupun pertahanan. Kedua, catatan ini menunjukkan di mana batas user mode dan kernel mode dibuat, karena batas itulah yang ingin dilintasi penyerang. Ketiga, catatan ini turun satu lapis lagi ke firmware yang berjalan di bawah OS, karena kompromi di lapis tersebut tidak hilang oleh instalasi ulang OS.
>
> Sumber catatan ini berhenti pada ringkasan katalog untuk scheduling policy, paging, urutan boot dan BIOS/UEFI, pengantar assembly x86, hierarki CPU, memori, dan storage, serta mekanisme privilege user dan admin.

> [!tip]- Turunan
> Kosakata ancaman dan cara menilai dampak serangan dibahas dalam [Prinsip Keamanan: Triad CIA, Kosakata Ancaman, dan Aturan Pengujian](prinsip-keamanan.md). Penggunaan terminal untuk latihan read-only dibahas dalam [Pemrograman dan Scripting](pemrograman-dan-scripting.md).

## Tiga gagasan sistem operasi

**Program yang berjalan hanya mengeksekusi instruksi: prosesor mengambil (==fetch==), men-decode, lalu mengeksekusi setiap instruksi menurut model komputasi ==Von Neumann==.**

> [!note]- Penjelasan
> Sebagian besar program mengasumsikan bahwa instruksi dieksekusi satu per satu secara berurutan. Prosesor modern sebenarnya dapat mengeksekusi beberapa instruksi sekaligus dan tidak berurutan, tetapi model sederhana inilah yang menjadi pijakan pembahasan OS.

**OS bekerja terutama melalui ==virtualization==, yaitu mengubah prosesor, memori, dan disk menjadi bentuk virtual yang lebih umum dan mudah dipakai.**

| Sebutan OS | Alasan sebutan |
|---|---|
| Virtual machine | OS mengubah sumber daya fisik menjadi bentuk virtual |
| Standard library | OS mengekspor beberapa ratus system call bagi aplikasi |
| Resource manager | CPU, memori, dan disk dibagi banyak program, sehingga OS mengelolanya secara efisien atau adil |

> [!note]- Penjelasan
> Ketiga sebutan itu menggambarkan satu OS dari tiga sisi. Dari sisi sumber daya, OS menyajikan bentuk virtual. Dari sisi aplikasi, OS menyediakan antarmuka berupa system call. Dari sisi pembagian, OS memutuskan siapa memakai apa. Pertanyaan seperti program mana yang berjalan bila dua program ingin berjalan pada saat yang sama dijawab oleh policy OS.

> [!example] Contoh
> Dari sumber: empat instance program `cpu` dijalankan bersamaan pada satu prosesor, dan keluarannya (`A`, `B`, `D`, `C`) muncul berselang-seling. Hasil ini menunjukkan bahwa OS bersama perangkat keras menciptakan ilusi banyak CPU virtual, yang disebut virtualizing the CPU.

**==Concurrency== menimbulkan masalah ketika beberapa thread berbagi memori dan operasi yang tampak tunggal ternyata ==tidak dieksekusi atomik==.**

> [!note]- Penjelasan
> Thread dapat dipahami sebagai fungsi yang berjalan di dalam memory space yang sama dengan fungsi lain, dengan lebih dari satu thread aktif pada satu waktu. Operasi increment pada counter bersama memerlukan tiga instruksi, yaitu load ke register, increment, dan store ke memori. Karena ketiga instruksi itu tidak dieksekusi secara atomik, dua thread dapat saling menimpa hasil, sehingga sebagian increment hilang.

> [!example] Contoh
> Dari sumber: dua thread masing-masing menaikkan counter bersama 100.000 kali, sehingga hasil yang diharapkan adalah 200.000. Eksekusi pertama menghasilkan 143.012 dan eksekusi kedua 137.298. Selisihnya, yang dihitung penulis catatan, adalah 56.988 dan 62.702 increment yang hilang; hasil yang berubah pada setiap eksekusi menandakan masalah concurrency, bukan kesalahan aritmetika.

**==Persistence== diperlukan karena DRAM menyimpan nilai secara volatile, sehingga data di memori hilang saat daya padam atau sistem crash.**

**OS dirancang untuk membangun ==abstraksi==, meminimalkan overhead, menyediakan ==protection==, dan menjaga reliability; security disebut sebagai perluasan protection.**

| Tujuan desain | Makna menurut sumber |
|---|---|
| Abstraksi | Membuat sistem nyaman dan mudah dipakai |
| Kinerja | Meminimalkan overhead OS berupa waktu tambahan (lebih banyak instruksi) dan ruang tambahan (memori atau disk) |
| Protection | Perilaku buruk satu aplikasi, sengaja maupun tidak, tidak boleh merugikan aplikasi lain atau OS |
| Reliability | OS harus berjalan tanpa henti karena kegagalan OS membuat semua aplikasi ikut gagal |
| Security | Perluasan protection terhadap aplikasi berbahaya |

> [!note]- Penjelasan
> Prinsip dasar di balik protection adalah isolation antarproses. Isolation ini menjadi benang merah bab ini: user mode membatasi apa yang dapat dilakukan process, virtual memory memisahkan memori process, dan microkernel memperluas pemisahan itu ke bagian OS sendiri. Sumber OS yang dipakai catatan ini membahas security hanya sebatas protection antarprogram yang berjalan dan kemampuan pengguna melindungi file; isu security yang lebih dalam tidak dibahas di sana.

**Sejarah OS menunjukkan bahwa ==memory protection== menjadi penting sejak era multiprogramming, sedangkan OS PC awal seperti DOS sempat mengabaikannya.**

> [!note]- Penjelasan
> Pada awalnya OS hanya berupa kumpulan library berisi fungsi yang sering dipakai. Pada era multiprogramming, OS memuat beberapa job ke memori dan berpindah dengan cepat di antaranya; akibatnya, satu program tidak boleh dapat mengakses memori program lain. OS PC awal seperti DOS tidak menganggap memory protection penting, sehingga aplikasi berbahaya atau buruk dapat menimpa memori secara bebas.

> [!warning] Miskonsepsi umum
> Dari sumber: anggapan bahwa memory protection selalu ada sejak komputer personal pertama keliru. DOS tidak menyediakannya, sehingga satu aplikasi dapat menimpa memori aplikasi lain.

## Process sebagai abstraksi CPU

**==Process== adalah program yang sedang berjalan, sedangkan program hanyalah kumpulan instruksi dan data statis yang diam di disk.**

> [!note]- Penjelasan
> Ringkasan katalog melengkapi definisi ini dengan thread sebagai unit eksekusi di dalam process.

**OS menciptakan ilusi banyak CPU melalui ==time sharing==, yaitu menjalankan satu process, menghentikannya, lalu menjalankan process lain, dengan biaya kinerja.**

> [!note]- Penjelasan
> Biaya kinerja muncul karena setiap process berjalan lebih lambat bila CPU harus dibagi. Lawan dari time sharing adalah space sharing, yaitu sumber daya dibagi secara ruang; misalnya, blok disk yang sudah ditetapkan untuk satu file tidak dipakai file lain.
>
> Untuk melakukan time sharing, OS memisahkan mechanism dari policy. Mechanism menjawab pertanyaan bagaimana, misalnya bagaimana melakukan context switch. Policy menjawab pertanyaan yang mana, misalnya process mana yang dijalankan sekarang. Pemisahan keduanya adalah bentuk modularitas.

**==Machine state== sebuah process mencakup address space, register termasuk program counter dan stack pointer, serta informasi I/O seperti daftar file yang sedang dibuka.**

| Komponen machine state | Isi |
|---|---|
| Memori | Memori yang dapat dialamati process, yaitu address space |
| Register umum | Register yang dibaca atau diubah instruksi |
| Program counter (PC) atau instruction pointer (IP) | Menunjuk instruksi berikutnya |
| Stack pointer dan frame pointer | Mengelola stack untuk parameter fungsi, variabel lokal, dan return address |
| Informasi I/O | Misalnya daftar file yang sedang dibuka |

**Pembuatan process berlangsung dari pemuatan kode dan data statis, penyiapan stack, heap, dan I/O, sampai lompatan ke ==entry point== `main()`.**

1. OS memuat kode dan data statis program dari disk ke address space process.
2. OS mengalokasikan run-time stack dan mengisinya dengan parameter `main()`, yaitu `argc` dan array `argv`.
3. OS dapat mengalokasikan heap untuk data dinamis yang diminta lewat `malloc()` dan dibebaskan lewat `free()`.
4. OS menyiapkan I/O; pada sistem UNIX setiap process secara default memiliki tiga file descriptor terbuka, yaitu standard input, output, dan error.
5. OS melompat ke `main()` melalui mekanisme khusus dan menyerahkan kontrol CPU kepada process baru.

> [!note]- Penjelasan
> OS sederhana memuat program secara eager, yaitu sekaligus sebelum program berjalan. OS modern memuatnya secara lazy, yaitu bagian kode atau data dimuat hanya saat dibutuhkan; cara ini bergantung pada paging dan swapping yang termasuk bahasan virtualisasi memori.
>
> Process API pada OS modern mencakup Create, Destroy, Wait, Miscellaneous Control (misalnya suspend dan resume), dan Status. Sumber catatan ini hanya menyinggung API process UNIX (`fork()`, `exec()`, dan `wait()`) secara sepintas.

**Dalam pandangan sederhana, process berada pada salah satu dari tiga ==state==: Running, Ready, atau Blocked.**

| Transisi | Nama atau pemicu |
|---|---|
| Ready ke Running | Scheduled |
| Running ke Ready | Descheduled |
| Running ke Blocked | Process memulai operasi yang membuatnya menunggu event, misalnya I/O ke disk |
| Blocked ke Ready | I/O atau event yang ditunggu selesai |

> [!note]- Penjelasan
> Selama sebuah process Blocked, process lain dapat memakai prosesor. Karena itu, state Blocked bukan pemborosan: OS memakai waktu tunggu I/O untuk menjalankan pekerjaan lain.

> [!example] Contoh
> Dari sumber (Gambar 4.4): Process0 memulai I/O pada waktu 3, lalu Blocked pada waktu 4 sampai 6 sementara Process1 berjalan.
>
> | Waktu | Process0 | Process1 |
> |---|---|---|
> | 1 sampai 3 | Running | Ready |
> | 4 sampai 6 | Blocked | Running |
> | 7 sampai 8 | Ready | Running |
> | 9 sampai 10 | Running | selesai |
>
> CPU sibuk pada kesepuluh langkah waktu, sehingga keputusan menjalankan Process1 meningkatkan utilisasi. Saat I/O selesai pada waktu 7, OS tidak langsung kembali ke Process0; sumber menyatakan belum jelas apakah keputusan itu baik, dan keputusan semacam ini menjadi tugas scheduler.

**OS mencatat setiap process dalam ==Process Control Block== (PCB) di process list, termasuk ==register context== yang memungkinkan process dilanjutkan.**

> [!note]- Penjelasan
> OS menyimpan process list untuk process yang siap serta informasi tambahan tentang process yang sedang berjalan dan yang Blocked. Pada kernel xv6, `struct proc` menyimpan antara lain memori, kernel stack, state, pid, parent, file terbuka, direktori kerja, dan register context; state-nya adalah `UNUSED`, `EMBRYO`, `SLEEPING`, `RUNNABLE`, `RUNNING`, dan `ZOMBIE`.
>
> Ketika process dihentikan, register-nya disimpan ke register context. Dengan memulihkan nilai tersebut ke register fisik, OS dapat melanjutkan process; teknik ini disebut context switch.
>
> Process yang sudah exit tetapi belum dibersihkan berada pada zombie state. Parent memeriksa return code, lalu memanggil `wait()` agar OS dapat membersihkan struktur datanya. Pada sistem UNIX, program biasanya mengembalikan nol bila berhasil dan nilai bukan nol bila gagal.

## Limited direct execution dan system call

**Tantangan inti virtualisasi CPU adalah memperoleh ==kinerja tinggi== sambil tetap ==mempertahankan kontrol== atas CPU.**

> [!note]- Penjelasan
> Bagian direct execution dari limited direct execution berarti program dijalankan langsung pada CPU, sehingga cepat. Tanpa kontrol, process dapat berjalan selamanya atau mengakses informasi yang tidak boleh diaksesnya. Tanpa batasan pada program yang berjalan, OS tidak mengendalikan apa pun dan hanya menjadi sebuah library.

**CPU setidaknya harus mendukung dua mode eksekusi: ==user mode== yang dibatasi dan ==kernel mode== yang privileged.**

> [!note]- Penjelasan
> Kode dalam user mode dibatasi. Bila process dalam user mode mengeluarkan permintaan I/O, prosesor memunculkan exception dan OS kemungkinan membunuh process tersebut. Dalam kernel mode, kode dapat melakukan apa saja, termasuk permintaan I/O dan semua jenis instruksi terbatas.
>
> Pembatasan ini diperlukan untuk privasi. Bila setiap process boleh mengeluarkan I/O ke disk, file system yang memeriksa permission tidak dapat dibangun karena process dapat membaca atau menulis seluruh disk. Karena itu pula file system tidak masuk akal diimplementasikan sebagai library biasa. Ringkasan katalog menyebut pemisahan ini user space dan kernel space.

**==System call== memindahkan kontrol ke OS sekaligus menaikkan tingkat privilege perangkat keras; inilah perbedaannya dengan procedure call biasa.**

> [!note]- Penjelasan
> Gagasan system call dipelopori sistem Atlas: sepasang instruksi perangkat keras khusus dan state perangkat keras membuat transisi ke OS menjadi proses yang formal dan terkendali. Instruksi trap melompat ke kernel sekaligus menaikkan privilege ke kernel mode, sedangkan return-from-trap kembali ke program pemanggil sambil menurunkan privilege ke user mode. Pada x86, saat trap prosesor mendorong program counter, flags, dan beberapa register lain ke kernel stack per-process; return-from-trap mengambilnya kembali.
>
> Pemanggilan `open()` atau `read()` tampak seperti procedure call karena memang merupakan procedure call ke C library yang di dalamnya memuat instruksi trap. Library meletakkan argumen dan nomor system call di lokasi yang disepakati (stack atau register), lalu mengeksekusi trap; bagian ini ditulis tangan dalam assembly. Sebagian besar OS menyediakan beberapa ratus system call, sedangkan UNIX awal hanya sekitar dua puluh. Ringkasan katalog mendefinisikan system call sebagai permintaan program kepada kernel.

**Kernel menyiapkan ==trap table== saat boot, sehingga process pemanggil tidak dapat menentukan alamat tujuan lompatan di dalam kernel.**

> [!note]- Penjelasan
> Saat boot, mesin berada dalam kernel mode, sehingga kernel bebas mengatur trap table. Larangan menentukan alamat tujuan sangat penting: bila program dapat melompat ke kode kernel tepat setelah pemeriksaan permission, programmer yang cerdik dapat membuat kernel menjalankan urutan kode sembarang.
>
> Nomor system call adalah lapisan indirection yang berfungsi sebagai protection. Kode user tidak dapat menentukan alamat lompatan; kode user hanya meminta layanan lewat nomor yang divalidasi OS. Instruksi untuk memberi tahu perangkat keras lokasi trap table juga merupakan operasi privileged, sehingga perangkat keras menolaknya bila dicoba di user mode.

**OS harus memeriksa argumen pada batas system call, karena sistem yang aman memperlakukan ==input pengguna== dengan sangat curiga.**

> [!example] Contoh
> Dari sumber: `write()` menerima alamat buffer dari pengguna. Bila alamat itu berada di bagian kernel dan OS tidak menolaknya, pengguna dapat membaca seluruh memori kernel dan memori process lain. Satu pemeriksaan argumen yang terlewat cukup untuk meruntuhkan isolation.

**Protokol ==limited direct execution== (LDE) memiliki dua fase: kernel menginisialisasi trap table saat boot, lalu memakai return-from-trap untuk memulai process.**

| Fase | OS (kernel mode) | Perangkat keras | Program (user mode) |
|---|---|---|---|
| Boot | Menginisialisasi trap table | Mengingat alamat syscall handler | |
| Menjalankan process | Membuat entri process list, mengalokasikan memori, memuat program, menyiapkan stack, lalu return-from-trap | Memulihkan register, pindah ke user mode, melompat ke `main()` | Menjalankan `main()` |
| System call | | Menyimpan register ke kernel stack, pindah ke kernel mode, melompat ke trap handler | Memanggil system call (trap) |
| Melayani system call | Menangani trap, mengerjakan system call, lalu return-from-trap | Memulihkan register, pindah ke user mode, melompat ke PC setelah trap | Melanjutkan eksekusi |

> [!warning] Miskonsepsi umum
> Dari sumber: `open()` dan `read()` sering dianggap fungsi biasa karena bentuk pemanggilannya sama dengan procedure call. Sebenarnya fungsi C library tersebut mengeksekusi instruksi trap, sehingga kontrol berpindah ke kernel dengan privilege yang lebih tinggi.

## Timer interrupt dan context switch

**Saat process berjalan di CPU, OS secara definisi tidak sedang berjalan, sehingga OS memerlukan cara untuk ==merebut kembali kontrol==.**

**Pendekatan ==cooperative== mempercayai process untuk menyerahkan CPU secara berkala, sehingga infinite loop tanpa system call hanya dapat diatasi dengan reboot.**

> [!note]- Penjelasan
> Pada cooperative approach, misalnya Macintosh versi awal dan Xerox Alto, process menyerahkan CPU melalui system call atau system call `yield` yang hanya menyerahkan kontrol ke OS. Aplikasi juga menyerahkan kontrol ketika melakukan hal ilegal, misalnya pembagian dengan nol atau akses memori terlarang, yang menghasilkan trap ke OS. Kelemahannya terlihat pada Mac OS generasi awal (v9 dan sebelumnya): thread yang terjebak infinite loop dapat menguasai seluruh sistem.

> [!tip]- Turunan
> Reboot tidak hanya jalan terakhir. Reboot berguna karena mengembalikan software ke state yang dikenal dan lebih teruji, serta mengambil kembali sumber daya yang bocor.

**==Timer interrupt== memunculkan interrupt setiap beberapa milidetik sehingga interrupt handler OS berjalan kembali; inilah pendekatan non-cooperative terhadap penjadwalan CPU.**

> [!note]- Penjelasan
> Saat boot, OS memberi tahu perangkat keras handler untuk timer interrupt dan memulai timer; memulai dan mematikan timer adalah operasi privileged. Saat interrupt terjadi, perangkat keras menyimpan cukup state program yang berjalan agar return-from-trap dapat melanjutkannya dengan benar. Dengan timer, OS modern dapat menangani process yang berperilaku buruk, karena niat jahat maupun bug, dengan menghentikannya.

**Setelah kontrol kembali, ==scheduler== memutuskan process berikutnya, lalu ==context switch== menyimpan register process lama dan memulihkan register process baru.**

| Langkah (Gambar 6.3) | Pelaku |
|---|---|
| Timer interrupt; simpan regs(A) ke k-stack(A); pindah ke kernel mode; lompat ke trap handler | Perangkat keras |
| Tangani trap; panggil `switch()`: simpan regs(A) ke proc_t(A), pulihkan regs(B) dari proc_t(B), pindah ke k-stack(B) | OS |
| Return-from-trap ke B; pulihkan regs(B) dari k-stack(B); pindah ke user mode; lompat ke PC milik B | Perangkat keras |

![Lajur perangkat keras, OS, dan program saat timer interrupt memindahkan CPU dari process A ke process B](diagrams/dasar-komputer-dan-os-context-switch.svg)

Diagram ini menunjukkan bahwa kontrol berpindah dua kali melewati kernel: perangkat keras menyimpan register user A saat interrupt, sedangkan OS menyimpan register kernel A dan memulihkan milik B sebelum return-from-trap.

> [!note]- Penjelasan
> Protokol ini memuat dua jenis penyimpanan register. Saat timer interrupt, register user disimpan secara implisit oleh perangkat keras ke kernel stack process. Saat OS memutuskan berpindah dari A ke B, register kernel disimpan secara eksplisit oleh software (OS) ke struktur process. Dalam kode `swtch` xv6 (assembly x86), stack berpindah ketika register `esp` dimuat dari konteks baru.
>
> Pertanyaan process mana yang dijalankan pada suatu waktu adalah tugas scheduler. Sumber catatan ini berhenti pada mekanisme tersebut dan tidak membahas scheduling policy.

> [!tip]- Turunan
> Interrupt dapat terjadi di tengah penanganan interrupt. Salah satu cara OS menanganinya adalah menonaktifkan interrupt selama pemrosesan interrupt, tetapi menonaktifkan interrupt terlalu lama dapat menyebabkan interrupt hilang. OS juga memakai skema locking untuk melindungi struktur data internalnya. Dengan analogi baby proofing, OS menyiapkan trap handler dan memulai timer saat boot, lalu menjalankan process hanya dalam mode terbatas.

> [!example] Contoh
> Dari sumber: pada 1996, Linux 1.3.37 di CPU P6 200 MHz memerlukan sekitar 4 mikrodetik untuk system call dan sekitar 6 mikrodetik untuk context switch, diukur dengan lmbench. Menurut hitungan penulis catatan, context switch saat itu 1,5 kali lebih lama daripada system call. Sistem modern mencapai di bawah satu mikrodetik pada prosesor 2 atau 3 GHz, tetapi tidak semua operasi OS mengikuti kinerja CPU karena banyak operasi OS intensif memori.

## Address space dan virtual memory

**Setiap process mengakses ==virtual address space== pribadinya, yang dipetakan OS ke memori fisik, sehingga referensi memori satu program tidak memengaruhi process lain atau OS.**

> [!note]- Penjelasan
> Model memori fisik sederhana memandang memori sebagai array byte: membaca memerlukan alamat, sedangkan menulis memerlukan alamat dan data. Pada sistem awal, OS berupa kumpulan routine di memori mulai alamat fisik 0, dan satu program berjalan mulai alamat fisik 64k memakai sisa memori.
>
> Multiprogramming meningkatkan utilisasi efektif CPU karena OS berpindah antarprocess yang siap, misalnya saat satu process melakukan I/O. Time sharing dengan menyimpan seluruh isi memori ke disk pada setiap pergantian process terlalu lambat; menyimpan register relatif cepat, tetapi menyimpan seluruh memori tidak. Karena banyak program akhirnya berada di memori secara bersamaan, protection menjadi penting: process tidak boleh membaca, apalagi menulis, memori process lain.

> [!example] Contoh
> Dari sumber: dua instance program `mem` mengalokasikan memori pada alamat yang sama, `0x200000`, tetapi masing-masing memperbarui nilainya secara independen. Agar contoh ini berhasil, address-space randomization harus dimatikan; randomisasi tersebut merupakan pertahanan yang baik terhadap jenis cacat keamanan tertentu, seperti serangan stack-smashing.

**==Address space== adalah pandangan program yang berjalan terhadap memori dan, untuk penyederhanaan, terdiri atas tiga komponen: code, stack, dan heap.**

| Rentang (contoh 16KB, Gambar 13.3) | Isi | Arah pertumbuhan |
|---|---|---|
| 0KB sampai 1KB | Code | Tetap |
| Mulai 1KB | Heap, data hasil `malloc()` | Ke alamat lebih besar |
| 2KB sampai 15KB | Ruang kosong | |
| Berakhir di 16KB | Stack, variabel lokal, argumen, dan nilai kembali | Ke alamat lebih kecil |

> [!note]- Penjelasan
> Penempatan stack dan heap di ujung berlawanan hanyalah konvensi agar keduanya dapat tumbuh. Bila ada banyak thread dalam satu address space, pembagian sederhana ini tidak lagi berlaku. Ringkasan katalog menyebut stack sebagai memori untuk pemanggilan fungsi dan heap sebagai memori untuk alokasi dinamis.

**OS dengan dukungan perangkat keras ==menerjemahkan== setiap virtual address ke physical address; misalnya, load process A pada virtual address 0 menuju alamat fisik 320KB.**

**Sistem virtual memory (VM) memiliki tiga tujuan: ==transparency==, efficiency, dan ==protection== yang menghasilkan ==isolation== antarprocess.**

| Tujuan VM | Makna |
|---|---|
| Transparency | Program tidak menyadari bahwa memori divirtualisasi dan berperilaku seolah memiliki memori fisik pribadi |
| Efficiency | Virtualisasi efisien dalam waktu dan ruang; untuk efisiensi waktu OS bergantung pada dukungan perangkat keras seperti TLB |
| Protection | Load, store, atau instruction fetch satu process tidak boleh mengakses memori process lain atau OS |

> [!note]- Penjelasan
> Isolation berarti bila dua entitas terisolasi dengan baik, satu entitas dapat gagal tanpa memengaruhi yang lain. Memory isolation juga mencegah program memengaruhi OS. Secara keseluruhan, sistem VM memberikan ilusi address space yang besar, sparse, dan pribadi bagi setiap program.
>
> Setiap alamat yang terlihat oleh programmer program user-level adalah virtual address; hanya OS dan perangkat keras yang mengetahui lokasi fisiknya. Ringkasan katalog menyebut page fault sebagai akses ke memori yang belum dipetakan. Sumber catatan ini berhenti pada tujuan VM dan tidak membahas paging, page table, TLB, swapping, maupun penanganan page fault.

> [!example] Contoh
> Dari sumber: program `va.c` di Mac 64-bit mencetak code di `0x1095afe50`, heap di `0x1096008c0`, dan stack di `0x7fff691aea64`. Urutannya code, lalu heap, dan stack berada di ujung lain. Menurut hitungan penulis catatan, heap berada `0x50a70` byte (330.352 byte) setelah code. Semua angka itu adalah virtual address, bukan lokasi fisik.

> [!warning] Miskonsepsi umum
> Dari sumber: transparency pada VM tidak berarti serba terbuka. Maknanya justru kebalikannya, yaitu ilusi yang disediakan OS tidak terlihat oleh aplikasi. Begitu pula, alamat pointer yang dicetak program bukan alamat fisik, melainkan virtual address.

## File, direktori, dan file descriptor

**OS tidak membuat disk virtual pribadi untuk setiap aplikasi, karena pengguna sering ingin ==berbagi informasi== dalam file.**

> [!note]- Penjelasan
> Berbeda dengan memori yang isinya hilang saat daya padam, perangkat persistent storage seperti HDD atau SSD menyimpan data dalam jangka panjang. Program `io.c` membuat `/tmp/file` dengan tiga system call, yaitu `open()`, `write()` yang menulis 12 byte (`hello world` beserta penanda akhir baris), dan `close()`; panggilan ini diteruskan ke file system.
>
> Demi kinerja, sebagian besar file system menunda penulisan untuk mengelompokkannya menjadi batch yang lebih besar. Untuk menangani crash saat penulisan, file system memakai protokol tulis seperti journaling atau copy-on-write, sehingga sistem dapat pulih ke state yang wajar.

**==File== adalah array byte linear dengan nama tingkat rendah berupa ==inode number==, sedangkan directory berisi pasangan nama yang dapat dibaca pengguna dan nama tingkat rendah.**

> [!note]- Penjelasan
> Pada sebagian besar sistem, OS tidak banyak mengetahui struktur isi file; tugas file system hanyalah menyimpan data secara persisten dan mengembalikannya utuh. Directory juga memiliki inode number, misalnya dengan entri (`"foo"`, `"10"`). Hierarki direktori berawal dari root directory `/`, sehingga file `bar.txt` di direktori `foo` dirujuk dengan absolute pathname `/foo/bar.txt`. Pada UNIX hampir semua hal diberi nama melalui file system, termasuk perangkat, pipe, dan bahkan process.

> [!warning] Miskonsepsi umum
> Dari sumber: ekstensi nama file seperti `.c` atau `.jpg` tidak menjamin isi file. Ekstensi hanyalah konvensi, dan biasanya tidak ada penegakan bahwa isi `main.c` benar-benar kode C.

**`open()` mengembalikan ==file descriptor==, yaitu integer pribadi per process yang berfungsi sebagai ==capability== untuk membaca atau menulis file bila ada permission.**

> [!note]- Penjelasan
> Capability adalah handle opaque yang memberi kekuatan untuk melakukan operasi tertentu. Pada `open()`, flag `O_CREAT` membuat file bila belum ada, `O_WRONLY` membatasi akses hanya tulis, `O_TRUNC` memotong file yang sudah ada menjadi nol byte sehingga isi lamanya hilang, dan parameter ketiga `S_IRUSR|S_IWUSR` membuat file dapat dibaca dan ditulis pemiliknya.
>
> Pada xv6, file descriptor dikelola per process sebagai array `ofile` di `struct proc`, dengan maksimum `NOFILE` file terbuka. `open()` pertama biasanya mengembalikan 3, karena setiap process sudah membuka standard input, standard output, dan standard error sebagai file descriptor 0, 1, dan 2.

> [!example] Contoh
> Dari sumber: tool `strace` menelusuri setiap system call yang dibuat program beserta argumen dan return code-nya. Hasil `strace cat foo` untuk file berisi `hello` adalah sebagai berikut; sebagian panggilan lain dihilangkan.
>
> | System call | Return code |
> |---|---|
> | `open("foo", O_RDONLY\|O_LARGEFILE)` | 3 |
> | `read(3, "hello\n", 4096)` | 6 |
> | `write(1, "hello\n", 6)` | 6 |
> | `read(3, "", 4096)` | 0 |
> | `close(3)` | 0 |
>
> Nilai 6 terdiri atas 5 byte huruf `hello` dan 1 byte penanda akhir baris. `write(1, ...)` menulis ke standard output, sedangkan `read()` yang mengembalikan 0 memberi tahu program bahwa seluruh file sudah terbaca, sehingga program memanggil `close()`.

> [!tip]- Turunan
> Flag `strace` yang berguna adalah `-f` untuk mengikuti child hasil fork, `-t` untuk mencatat waktu, dan `-e trace=` untuk menyaring system call tertentu.

**Setiap file descriptor merujuk ke entri ==open file table== sistem yang mencatat file yang dirujuk, ==current offset==, dan izin baca atau tulis.**

| Cara offset berubah | Akibat |
|---|---|
| `read` atau `write` sebanyak $N$ byte | Offset bertambah $N$ secara implisit |
| `lseek(fildes, offset, SEEK_SET)` | Offset menjadi `offset` |
| `lseek(fildes, offset, SEEK_CUR)` | Offset menjadi lokasi saat ini ditambah `offset` |
| `lseek(fildes, offset, SEEK_END)` | Offset menjadi ukuran file ditambah `offset` |

> [!example] Contoh
> Dari sumber: file 300 byte dibaca 100 byte pada setiap `read()`. Offset menjadi 100, 200, lalu 300, dan `read()` keempat mengembalikan 0. Pada trace lain, `lseek(fd, 200, SEEK_SET)` menetapkan offset 200, lalu `read` 50 byte membuat offset 250.
>
> Dibuat penulis catatan: pada file 300 byte yang sama, satu `read` 100 byte membuat offset 100. `lseek(fd, 50, SEEK_CUR)` lalu menghasilkan offset 150, dan `lseek(fd, 0, SEEK_END)` menghasilkan offset 300, sehingga `read()` berikutnya mengembalikan 0.

> [!warning] Miskonsepsi umum
> Dari sumber: `lseek()` tidak menyebabkan disk I/O. Panggilan ini hanya mengubah variabel di memori OS, sedangkan disk seek adalah gerakan head disk yang merupakan hal berbeda.

**Membuka file yang sama dua kali menghasilkan dua entri open file table dengan offset independen, sedangkan parent dan child setelah `fork()` ==berbagi satu entri==.**

> [!note]- Penjelasan
> Bila file yang sama dibuka dua kali, process mendapat dua file descriptor (3 dan 4) yang merujuk ke entri open file table berbeda, sehingga offset masing-masing diperbarui secara independen. Setelah `fork()`, parent dan child berbagi entri open file table: bila child melakukan `lseek` ke 10, parent juga melihat offset 10. Ketika entri dibagi, reference count-nya dinaikkan, dan entri dihapus setelah kedua process menutup file atau exit.

## Firmware di bawah OS: Intel ME dan AMD PSP

**PC modern memiliki ==prosesor kedua== yang lebih kecil, yang mulai sebelum core CPU utama menjalankan firmware, berjalan di samping OS, dan tidak berada di bawah kendali OS.**

> [!abstract]- Prasyarat
> Bagian ini memerlukan terminal untuk latihan read-only, yang dibahas dalam [Pemrograman dan Scripting](pemrograman-dan-scripting.md). Pengetahuan tentang kernel dan driver dibahas pada bagian kernel di halaman ini, sedangkan pengetahuan tentang CVE terkait dengan kosakata ancaman dalam [Prinsip Keamanan: Triad CIA, Kosakata Ancaman, dan Aturan Pengujian](prinsip-keamanan.md).

> [!note]- Penjelasan
> Topik ini berbeda dengan hypervisor. Hypervisor adalah software yang berpura-pura menjadi hardware, sedangkan topik ini adalah hardware yang menjalankan software yang tidak dipilih pengguna; firmware adalah salah satu lapisan attack surface. Halaman sumber untuk bagian ini memilah apa yang terdokumentasi dan apa yang hanya klaim tentang Intel ME, AMD PSP, dan MINIX; statusnya draft yang belum terverifikasi, dengan pemeriksaan read-only pada satu laptop Intel.
>
> Ringkasan katalog menyebut UEFI sebagai firmware modern yang memulai OS. Sumber catatan ini tidak membahas urutan boot, POST, bootloader, maupun Secure Boot; yang dibahas hanya peran ME dan PSP pada awal start mesin.

| Aspek | Intel Management Engine (ME) | AMD Platform Security Processor (PSP) |
|---|---|---|
| Letak | Microcontroller di chip Platform Controller Hub (PCH), yaitu chipset | Di dalam paket CPU |
| Core | x86 sejak 2015, sebelumnya ARCompact | ARM Cortex-A5 dengan TrustZone di die CPU (est.) |
| Nama lain | CSME (Converged Security and Manageability Engine) | AMD Secure Processor (ASP) |
| Peran saat start | Root of trust untuk Intel Boot Guard | Memverifikasi firmware di flash chip sebelum core utama berjalan |

Data PSP berasal dari Wikipedia sebagai sumber sekunder, yang menyebut PSP ada sejak sekitar 2013. Karena PCH membawa hampir semua komunikasi antara prosesor dan perangkat eksternal, ME memiliki akses ke hampir semua data di komputer.

**OS tidak dapat melihat kode, membaca memori, atau menghentikan prosesor ini; Linux hanya melihat perangkat PCI dan ==driver MEI==, yang merupakan kotak surat, bukan jendela.**

> [!note]- Penjelasan
> Firmware prosesor ini ditandatangani vendor dan tertutup. Menurut README `me_cleaner`, firmware ME tidak dapat dinonaktifkan atau diimplementasikan ulang karena terintegrasi erat dengan proses boot. Whitepaper Positive Technologies (Black Hat Europe 2017) menyebut ME dapat mencegat dan mengubah paket jaringan dan keluaran grafis serta mengakses penuh perangkat USB; pernyataan ini adalah deskripsi kemampuan, bukan laporan penyalahgunaan.

**Fungsi prosesor ini meliputi boot, ==out-of-band management==, firmware TPM, content protection, fitur aman lain, serta, pada PSP, pembangkit bilangan acak.**

| Fungsi | Makna |
|---|---|
| Boot | Menginisialisasi platform, memverifikasi firmware, dan memulai prosesor utama |
| Out-of-band management | Intel AMT, hanya pada mesin bisnis vPro |
| Firmware TPM | Intel PTT atau AMD fTPM, yaitu TPM berupa software di secure processor, bukan chip terpisah |
| Content protection | Intel PAVP untuk video yang dilindungi |
| Fitur aman lain | AMD SEV (virtual machine terenkripsi) diimplementasikan PSP; Intel SGX disebut dibangun di sekitar ME |
| Bilangan acak | PSP menyediakan RNG di balik instruksi `RDRAND` (menurut Wikipedia, yang mengutip dokumen AMD yang tidak dibaca penulis sumber) |

> [!note]- Penjelasan
> Purism menyatakan bahwa ME dapat berjalan saat komputer mati. Pernyataan itu adalah klaim vendor yang menjual produk penonaktif ME. Yang umum diterima adalah ME berjalan ketika core utama tidak berjalan, selama daya masih terhubung.

**Menurut whitepaper Positive Technologies, sisi software ME 11 memakai ==MINIX yang dimodifikasi==, sehingga kode di dalam ME adalah OS sungguhan yang dapat memiliki bug biasa.**

> [!note]- Penjelasan
> OS di dalam ME memiliki kernel, file system, dan layanan. Dalam surat terbukanya, Tanenbaum menulis bahwa lisensi MINIX yang permisif (gaya BSD) memungkinkan Intel merahasiakan perubahannya. Penulis halaman sumber tidak menemukan pernyataan Intel yang mengonfirmasi pemakaian MINIX, sehingga hal itu tidak dinyatakan sebagai fakta. Pernyataan bahwa ME 12 dan versi setelahnya juga memakai kode turunan MINIX ditandai est., karena tidak ditemukan sumber primer.

> [!example] Contoh
> Dari sumber: hasil berikut berasal dari laptop Intel penulis halaman sumber, sebagai contoh dan bukan ketentuan umum. `lspci` menampilkan Management Engine Interface dengan ID `8086:a0e0`. `lsmod` menampilkan modul `mei`, `mei_me`, `mei_wdt`, `mei_hdcp`, dan `mei_pxp`. Berkas `fw_ver` di sysfs diawali `0:15.0.`, dan `/dev/mei0` dimiliki root dengan mode `0600`. Komponen serial-over-LAN AMT yang terlihat di `lspci` tidak menunjukkan bahwa AMT aktif atau sudah diprovisikan. Pada mesin AMD, yang dicari di log kernel adalah `ccp`, driver Linux yang berkomunikasi dengan PSP (nama ini ditandai est.).

> [!tip]- Turunan
> Perintah `fwupdmgr security` menunjukkan batas pandangan OS: OS dapat melaporkan keberadaan ME, versinya, dan status kunci pabrikan, tetapi tidak dapat berbuat apa pun terhadap kodenya.

## Kernel monolitik dan microkernel

**==Kernel== adalah bagian OS yang berjalan dengan kekuasaan penuh atas perangkat keras, sehingga pertanyaan desainnya adalah seberapa banyak bagian OS yang dimasukkan ke dalamnya.**

**Pada ==kernel monolitik==, scheduler, memory manager, file system, network stack, dan driver berjalan sebagai satu program dalam mode dan address space privileged kernel; Linux termasuk jenis ini.**

> [!note]- Penjelasan
> Linux dapat memuat dan melepas bagian kernel saat run time sebagai module. Module yang sudah dimuat, misalnya `mei`, secara privilege adalah bagian kernel. Bug di dalamnya dapat mengambil alih mesin karena tidak ada dinding pemisah antara module itu dan bagian kernel lainnya.

> [!warning] Miskonsepsi umum
> Dari sumber: Linux bukan microkernel hanya karena memiliki module. Module berjalan di dalam kernel dengan privilege penuh.

**==Microkernel== hanya menyimpan yang minimum, yaitu address space, penjadwalan thread, dan pengiriman pesan antarprocess, sedangkan file system, driver, dan network stack berjalan di user mode.**

> [!note]- Penjelasan
> Pada microkernel, driver yang crash hanyalah program crash yang dapat di-restart, dan bug driver tidak menyerahkan mesin. Menurut situs proyeknya, MINIX 3 berbasis microkernel kecil di kernel mode, dengan bagian OS lainnya berjalan sebagai process terisolasi di user mode. Sumber OS yang dipakai catatan ini juga menyebut bahwa beberapa OS modern memperluas isolation dengan memisahkan bagian OS dari bagian lain, sehingga microkernel dapat memberi reliability lebih tinggi daripada kernel monolitik biasa.
>
> seL4 adalah microkernel dengan bukti kebenaran fungsional tingkat kode untuk konfigurasi tertentu (Arm, x86-64, RISC-V). Namun, FAQ seL4 sendiri menyatakan bahwa bukti itu tidak berarti nol bug atau aman tanpa syarat; bukti berlaku bila asumsinya terpenuhi dan tidak menjamin ketiadaan covert timing channel. Windows NT dan XNU macOS biasanya disebut hybrid, yaitu berwarisan microkernel tetapi banyak bagian OS dipindah kembali ke kernel demi kecepatan (est.).

| Sifat (est.) | Kernel monolitik | Microkernel |
|---|---|---|
| Kecepatan | Pemanggilan layanan adalah function call | Layanan berkomunikasi lewat pesan yang memerlukan context switch |
| Trusted code | Jutaan baris berjalan dengan privilege penuh | Hanya kernel kecil yang berjalan dengan privilege penuh |
| Driver bermasalah | Dapat merusak apa saja | Dapat dikurung dan di-restart bila desainnya mengurungnya |
| Kompleksitas | Satu program, mudah berbagi data | Banyak program, desain pesan harus cermat, lebih sulit di-debug lintas batas |
| Dukungan perangkat keras | Linux memiliki driver terlengkap | Lebih sedikit driver, sehingga perlu lebih banyak porting |

Seluruh tabel ini oleh penulis halaman sumber disebut pengetahuan umum dan ditandai est. pada rinciannya. Bukti seL4 hanya layak karena kernelnya kecil, sehingga baris trusted code menjelaskan mengapa ukuran kernel penting bagi keamanan.

> [!tip]- Turunan
> Perdebatan Torvalds dan Tanenbaum tahun 1992 di `comp.os.minix`, ketika Tanenbaum menyebut desain monolitik Linux usang, adalah asal debat ini; tanggal dan kata-kata persisnya ditandai est.

**Microkernel ==tidak otomatis aman==: kernel ME tetap memiliki buffer overflow, dan yang menjadikan ME topik keamanan adalah ==privilege==-nya, bukan desain kernelnya.**

> [!note]- Penjelasan
> Advisory INTEL-SA-00086 mencantumkan buffer overflow di dalam kernel ME. Desain yang mengurung bug hanya membatasi kerusakan bila layanan dikurung dengan baik dan bagian privileged benar. Apa pun kernelnya, ME memiliki privilege atas memori, jaringan, dan storage yang tidak dapat diperiksa pengguna.

> [!warning] Miskonsepsi umum
> Dari sumber: microkernel tidak menjamin sistem aman. Kernel ME mengalami buffer overflow pada 2017 (CVE-2017-5705).

## Klaim backdoor dan batas opsi mematikan

**Pernyataan bahwa ME dan PSP adalah ==backdoor== yang sengaja dipasang untuk NSA harus diperlakukan sebagai klaim dan dipilah dasar-dasarnya.**

**Yang terbukti adalah ME dan PSP ada, berjalan dengan privilege tinggi, tidak dapat dimatikan dengan cara biasa, dan memiliki ==kerentanan nyata==.**

| CVE | Tanggal | Isi menurut NVD | Produk |
|---|---|---|---|
| CVE-2017-5689 | 2017-05-02 | Penyerang jaringan tanpa privilege memperoleh privilege sistem pada mesin AMT/ISM yang terprovisi (CVSS v3.1 9.8) | Intel AMT |
| CVE-2017-5705 (dengan -5706 dan -5707) | 2017-11-21 | Beberapa buffer overflow di kernel ME 11 yang memungkinkan eksekusi kode lokal; advisory INTEL-SA-00086 | Intel ME 11 |
| CVE-2020-0594 | 2020-06-15 | Out-of-bounds read pada kode IPv6 AMT yang dapat dieksploitasi pengguna tanpa autentikasi melalui jaringan | Intel AMT |
| CVE-2019-9836 | | Implementasi kriptografi yang tidak aman pada SEV di PSP | AMD PSP |
| CVE-2021-26335 | | Pemeriksaan header image boot loader ASP yang hilang sebelum validasi signature | AMD ASP |

> [!note]- Penjelasan
> Peneliti telah memeriksa keduanya, misalnya dengan membongkar image ME 11 dan melalui talk 2019 tentang firmware PSP. Kodenya karena itu tidak sepenuhnya tak terlihat, tetapi tidak publik, tidak dapat direproduksi pengguna, dan tidak dapat diganti.

**Yang tidak terbukti adalah ==niat== vendor membangun jalur akses rahasia untuk pemerintah, karena bug yang ditemukan tampak sama dengan bug yang tidak ditanam.**

> [!note]- Penjelasan
> Kerentanan adalah bug yang ditemukan seseorang. Bug memory-safety di layanan jaringan besar yang privileged tampak persis seperti bug yang tidak ditanam, dan catatan yang ada tidak dapat membedakannya. Kata backdoor juga dipakai secara longgar: record NVD CVE-2018-8934 dan -8935 berlabel backdoor, tetapi keduanya untuk chipset Promontory, bukan PSP; label di judul CVE bukan temuan niat. Intel, sebagaimana dikutip The Register, menyatakan tidak dan tidak akan merancang backdoor, sedangkan pernyataan serupa dari AMD tidak ditemukan.

**Risiko ME dan PSP berasal dari ==kemampuannya==: prosesor yang tidak dapat dibaca, diganti, atau dimatikan ini, bila dikompromikan, berada di bawah enkripsi, firewall, dan antivirus.**

> [!note]- Penjelasan
> Argumen ini tidak memerlukan klaim niat jahat. Prosesor yang berjalan sebelum dan di samping OS, menjangkau memori, storage, dan jaringan, serta tidak dapat dibaca, diganti, atau dimatikan adalah risiko karena kemampuannya. Bila prosesor ini dikompromikan, tidak satu pun dari enkripsi, firewall, dan antivirus dapat melihatnya. Posisi sumber karena itu sempit: jangan mengatakan vendor menanam backdoor, tetapi katakan bahwa orang yang tidak dapat menerima risiko ini seharusnya dapat mematikannya.

> [!warning] Miskonsepsi umum
> Dari sumber: ketiadaan bukti backdoor tidak berarti tidak ada masalah. Risikonya tidak memerlukan niat jahat; cukup ada komponen privileged yang tidak dapat diperiksa.

**Opsi mematikan atau mengurangi ME dan PSP bersifat ==parsial==, tidak didukung resmi, atau tidak tersedia, dan setiap pengurangan membawa kerugian fungsi.**

| Opsi | Status menurut sumber |
|---|---|
| `me_cleaner` | Skrip Python yang menghapus sebagian besar modul firmware ME; untuk ME 11 ke atas menyisakan empat modul untuk boot, sekitar 300 kB, sehingga ME hanya aktif saat boot |
| Laptop Librem (Purism) | Dikirim dengan ME dinonaktifkan secara default; klaim vendor yang tidak diuji, dan rilisnya mengakui penghapusan total adalah langkah berikutnya |
| Opsi PSP di UEFI setup (AGESA) | Laporan Phoronix (2017-12-07) atas laporan pengguna; apakah opsi itu menghentikan PSP atau hanya sebagian fiturnya tidak terbukti |
| HAP bit | Pengaturan tak terdokumentasi yang membuat ME berhenti di awal boot; menurut Intel dibuat atas permintaan pabrikan untuk evaluasi program High Assurance Platform pemerintah AS dan bukan konfigurasi yang didukung resmi |

> [!note]- Penjelasan
> ME tidak dapat dihapus pada perangkat keras Intel saat ini. Menurut README `me_cleaner`, sejak Nehalem (ME 6) PC tanpa firmware valid mati paksa setelah 30 menit. Memperoleh image asli dan mem-flash image yang dimodifikasi biasanya tidak sederhana dan sering memerlukan SPI flasher eksternal, dan fitur ME tidak lagi berfungsi setelahnya. Menonaktifkan atau mengurangi ME/PSP membawa kerugian nyata: AMT, firmware TPM, dan protected video dapat berhenti berfungsi.
>
> HAP bit tidak menunjukkan adanya backdoor, karena tombol mati adalah kebalikan dari backdoor. HAP bit menunjukkan bahwa kemampuan mematikan ME ada, tetapi tidak ditawarkan kepada pembeli biasa.

> [!warning] Miskonsepsi umum
> Dari sumber: klaim bahwa `me_cleaner` membuat NSA tidak dapat memata-matai keliru, antara lain karena ME yang dipangkas tetap berjalan saat boot. Anggapan bahwa mesin AMD tidak memiliki ME juga keliru, karena AMD memiliki PSP yang sebanding. Terakhir, membaca string versi firmware ME tidak sama dengan mengauditnya, karena kodenya tetap tidak dapat dibaca.

> [!tip]- Turunan
> Untuk armada vPro, pertanyaan audit yang tepat mencakup apakah AMT terprovisi dan dapat dijangkau dari jaringan, versi firmware ME per model, update BIOS yang membawa perbaikan, dan siapa yang memantau advisory.

## Prasyarat dan lanjutan

### Lanjutan

- [Dasar Jaringan untuk Keamanan](dasar-jaringan.md) · Fondasi
- [Administrasi Linux](../../Sistem-dan-Platform/materials/administrasi-linux.md) · Sistem dan Platform
- [Kriptografi](../../Identitas-dan-Kriptografi/materials/kriptografi.md) · Identitas dan Kriptografi
- [Windows dan Active Directory](../../Sistem-dan-Platform/materials/windows-dan-active-directory.md) · Sistem dan Platform
- [Hardening Sistem dan Proteksi Endpoint](../../Sistem-dan-Platform/materials/hardening-dan-endpoint.md) · Sistem dan Platform
- [Forensik Digital](../../Pertahanan-Blue-Team/materials/forensik-digital.md) · Pertahanan (Blue Team)
- [Analisis Malware dan Reverse Engineering](../../Ofensif-Red-Team/materials/analisis-malware.md) · Ofensif (Red Team)
- [Exploit Development](../../Ofensif-Red-Team/materials/exploit-development.md) · Ofensif (Red Team)
