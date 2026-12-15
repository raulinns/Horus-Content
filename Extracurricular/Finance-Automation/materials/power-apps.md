---
title: Power Apps
mode: mendalam
layout: berlapis
---

## Apa itu Power Apps

**==Power Apps== adalah rangkaian aplikasi, layanan, connector, dan platform data untuk membangun aplikasi bisnis kustom yang mengubah operasi manual menjadi proses digital.**

> [!note]- Penjelasan
> Banyak operasi bisnis masih berjalan secara manual, dan Power Apps dirancang untuk mengubah operasi tersebut menjadi proses digital yang otomatis melalui logika bisnis dan workflow di dalam aplikasi. Untuk itu, Power Apps hadir sebagai rangkaian aplikasi, layanan, dan connector (penghubung ke layanan atau sumber data) serta platform data yang menyediakan lingkungan pengembangan cepat untuk membangun aplikasi bisnis kustom. Aplikasi tersebut dapat terhubung ke data yang tersimpan di platform data bawaannya, yaitu Microsoft Dataverse, atau di banyak sumber data daring dan on-premises, misalnya SharePoint, Microsoft 365, Dynamics 365, dan SQL Server.
>
> Nilai utama Power Apps terletak pada siapa yang dapat membangun aplikasi. Pengguna dapat membuat aplikasi bisnis yang kaya fitur tanpa menulis kode, dan aplikasi yang dihasilkan memiliki desain responsif sehingga berjalan di peramban maupun di perangkat seluler (ponsel atau tablet). Pada saat yang sama, platform ini tetap terbuka bagi developer profesional, yang dapat berinteraksi dengan data dan metadata secara terprogram, menerapkan logika bisnis, dan membuat custom connector. Selain itu, Copilot di Power Apps memungkinkan pengguna mendeskripsikan aplikasi yang diinginkan, lalu AI merancangnya.
>
> Setelah gambaran platform ini jelas, bagian berikutnya membahas cara membangun canvas app secara konkret, mulai dari pilihan cara membuat hingga formula pada setiap tombol.

### Dua jenis aplikasi dan alat pembuatnya

**Power Apps membuat dua jenis aplikasi, ==canvas app== dan ==model-driven app==, dan masing-masing memiliki alat perancang sendiri.**

- **Power Apps Studio** adalah app designer untuk canvas app. Pengalamannya serupa dengan menyusun slide di Microsoft PowerPoint, karena pembuat menata komponen secara visual di atas permukaan desain.
- **App designer untuk model-driven app** dipakai untuk mendefinisikan sitemap (struktur navigasi aplikasi) dan menambahkan komponen.
- **Plans in Power Apps** adalah alat pengembangan copilot-first. Pengguna mendeskripsikan kasus bisnisnya dengan bahasa alami dan dapat menambahkan gambar, misalnya business process flow.

> [!note]- Penjelasan
> Power Apps dapat membuat dua jenis aplikasi, yaitu canvas app dan model-driven app, dan pembuatan keduanya dimulai dari make.powerapps.com. Setiap jenis memiliki alat perancangnya sendiri, sehingga cara kerja pembuat juga berbeda. Materi ini berfokus pada canvas app karena seluruh contoh langkah, formula, dan batas data pada bagian berikutnya berlaku untuk jenis aplikasi tersebut.

### Peran di sekitar Power Apps

**Power Apps melibatkan empat peran dengan kebutuhan berbeda, yaitu ==app maker==, pengguna akhir, administrator, dan developer.**

| Peran | Kegiatan utama | Alat atau tempat kerja |
|---|---|---|
| App maker | Membangun canvas app atau model-driven app | make.powerapps.com, Power Apps Studio, app designer, Plans |
| Pengguna akhir | Menjalankan aplikasi yang dibuat sendiri atau dibagikan orang lain | Peramban atau perangkat seluler |
| Administrator | Membuat dan mengelola environment serta melihat analitik Dataverse | Power Platform admin center (admin.powerplatform.microsoft.com) |
| Developer | Menulis kode untuk memperluas aplikasi | Azure functions, plug-in, JavaScript, virtual table, webhook, custom connector |

> [!note]- Penjelasan
> Pembagian peran membantu menentukan alat mana yang relevan bagi setiap pihak. Tabel tersebut menunjukkan bahwa developer tetap merupakan app maker, tetapi ia menulis kode untuk memperluas pembuatan aplikasi. Developer dapat menerapkan logika server-side dengan Azure functions dan plug-in, logika client-side dengan JavaScript, mengintegrasikan data eksternal melalui virtual table dan webhook, membuat custom connector, serta menyematkan aplikasi ke situs web.

### Hubungan dengan Dynamics 365

**Aplikasi Dynamics 365 memakai platform ==Dataverse== yang sama dengan Power Apps, sehingga aplikasi Power Apps dapat dibangun langsung di atas data bisnis inti Dynamics 365.**

> [!note]- Penjelasan
> Dynamics 365 dan Power Apps sama-sama memakai Dataverse untuk menyimpan dan mengamankan data. Akibatnya, aplikasi Power Apps dapat dibangun di atas data bisnis inti yang sudah dipakai Dynamics 365 tanpa memerlukan integrasi tambahan.

> [!warning] Miskonsepsi umum
> Dibuat penulis. Anggapan yang keliru: karena Power Apps dapat dipakai tanpa menulis kode, platform ini hanya cocok untuk pengguna nonteknis. Pernyataan yang benar: Power Apps juga menyediakan platform yang dapat diperluas, sehingga developer dapat menulis logika server-side dan client-side, membuat custom connector, dan mengintegrasikan data eksternal.

## Membangun canvas app

**==Canvas app== adalah aplikasi bisnis kustom yang dibuat tanpa menulis kode dengan menyeret dan melepas komponen di atas permukaan desain kosong.**

> [!note]- Penjelasan
> Canvas dapat diibaratkan sebagai permukaan desain kosong tempat pembuat menyeret dan melepas komponen untuk membentuk antarmuka yang dibutuhkan. Canvas app dapat terhubung ke data dari ratusan sumber, termasuk Microsoft 365, Dataverse, dan SharePoint, lalu dapat dibagikan secara aman dalam organisasi serta disematkan di SharePoint, Power BI, dan Microsoft Teams.

### Cara membuat canvas app

**Jalur pembuatan canvas app berbeda pada titik awalnya, dan ==canvas app kosong== memberi kendali paling penuh atas screen, kontrol, dan koneksi data.**

> [!note]- Penjelasan
> Dokumentasi menyediakan beberapa jalur untuk membangun aplikasi: membuat rencana, membuat canvas app kosong dari nol, membangun lewat percakapan dengan Copilot, serta membuat aplikasi dari Dataverse, dari list, atau dari data Excel. Bagi pemula, dokumentasi menyarankan untuk memulai dari Planning a Power Apps project.
>
> Aplikasi yang dihasilkan secara otomatis tetap dapat disesuaikan, misalnya jenis data yang tampil, urutannya, atau apakah pengguna mengetik angka atau memakai slider; pembuat juga dapat menambah dan menyesuaikan screen, gallery (kontrol daftar record), form, dan kontrol lain. Sebaliknya, membangun dari nol berbasis Dataverse, Excel, atau sumber data lain memberi fleksibilitas yang lebih besar pada desain, alur, dan kontrol, serta pilihan sumber data yang lebih luas. Canvas app kosong adalah jalur dari nol yang paling terbuka, karena pembuat menentukan sendiri screen, kontrol, dan koneksi datanya, sehingga jalur ini cocok bila pembuat menginginkan kendali penuh.

### Memilih data source

**Pilihan ==data source== menentukan kemampuan aplikasi di kemudian hari, dan ==Microsoft Dataverse== disarankan sebagai penyimpanan data utama.**

| Data source | Keterangan dari dokumentasi |
|---|---|
| Microsoft Dataverse | Disarankan sebagai penyimpanan data utama karena memiliki keamanan, logika, dan pengelolaan data bawaan |
| SharePoint | Aplikasi dibangun di atas SharePoint list |
| Excel | Memakai workbook yang tersimpan di cloud storage seperti OneDrive atau SharePoint |
| SQL Server dan Azure SQL | Koneksi langsung ke basis data SQL |
| Connector lain | Misalnya Dynamics 365 dan Salesforce |

> [!note]- Penjelasan
> Canvas app dapat terhubung ke berbagai data source (sumber data). Pilihan data source tidak hanya menentukan tempat data disimpan. Bagian "Delegasi dan batas data" akan menunjukkan bahwa sebagian sumber, misalnya Dataverse, SharePoint, dan SQL Server, mendukung delegation, sedangkan Excel tidak mendukung semua operator query.

### Prasyarat dan langkah membuat canvas app kosong

**Pembuat harus dapat masuk ke Power Apps dan memiliki ==security role Environment Maker== sebelum membuat canvas app kosong.**

1. Masuk ke Power Apps.
2. Pada panel navigasi kiri, pilih **Create**, lalu **Create from blank**.
3. Pada dialog **Start with a blank canvas**, pilih ukuran aplikasi: **Responsive**, **Tablet size**, atau **Phone size**.
4. Bila diminta, isi nama aplikasi, lalu pilih **Create**. Power Apps kemudian membuka aplikasi di Power Apps Studio.

> [!abstract]- Prasyarat
> Perlu dicatat bahwa custom security role belum didukung untuk skenario maker canvas app. Setelah prasyarat terpenuhi, pembuat mengikuti langkah di atas.

### Tiga cara memakai data Excel

**Data Excel harus berbentuk ==tabel== sebelum dipakai, dan pembuat memilih satu dari tiga cara sesuai kebutuhan atas penyimpanan, kecepatan, atau fleksibilitas.**

| Cara | Navigasi | Kapan dipakai |
|---|---|---|
| Unggah file Excel atau CSV dan buat tabel Dataverse | Start with data > Upload file | Bila menginginkan cloud storage, keamanan lebih baik, dan tabel yang dapat dipakai ulang oleh aplikasi dan flow lain |
| Hubungkan ke file Excel di cloud storage | Start with data > Excel Online (Business) | Bila menginginkan cara cepat membuat aplikasi dari tabel Excel yang sudah ada, sementara workbook tetap di lokasinya |
| Mulai dari canvas app kosong lalu tambahkan data Excel | Create > Create from blank, lalu pilih ukuran | Bila menginginkan fleksibilitas terbesar atas screen, tata letak, dan formula |

> [!abstract]- Prasyarat
> Data Excel harus diformat sebagai tabel sebelum dipakai, karena hanya dengan format itu Power Apps dapat membacanya dengan benar.

> [!note]- Penjelasan
> Cara pertama mengubah data menjadi tabel Dataverse. Pembuat memilih **Start with data** di home screen, memilih **Upload file** pada halaman **Create an app**, lalu memilih **Select from device** untuk mengunggah berkas; ukuran file maksimum adalah 5 GB. Setelah tabel dibuat, pembuat dapat mengubah properti kolom, tetapi perlu berhati-hati: jika tipe data kolom diubah dan sebagian nilai tidak cocok dengan tipe baru, Power Apps menghapus nilai tersebut saat membuat tabel. Pembuat kemudian memilih **Row ownership** untuk mengatur kepemilikan baris dan menutup proses dengan **Save and open app**. Agar tinjauan dapat segera dimulai, Power Apps mengunggah 20 baris pertama lebih dahulu dan sisanya di latar belakang. Dokumentasi juga mencatat satu isu yang diketahui: proses unggah tidak memperhitungkan pengaturan format data environment.

> [!example] Contoh
> Dibuat penulis. Sebuah berkas Excel berisi 150 baris daftar tagihan diunggah lewat Upload file. Power Apps mengunggah 20 baris pertama sehingga aplikasi dapat langsung ditinjau, sedangkan $150 - 20 = 130$ baris sisanya diunggah di latar belakang. Jadi, tampilan awal yang hanya memuat sebagian baris belum menandakan bahwa unggahan gagal.

> [!note]- Penjelasan
> Cara kedua mempertahankan workbook di lokasi aslinya, dengan syarat lokasinya berada di cloud, misalnya Dropbox, Google Drive, OneDrive, atau OneDrive for Business, karena Power Apps hanya dapat terhubung ke file Excel yang tersimpan di cloud. Langkahnya dimulai dari **Start with data**, lalu **Excel Online (Business)**. Bila tersedia lebih dari satu koneksi, pembuat memilih **...** untuk mengganti atau menambah koneksi, kemudian memasukkan lokasi file, memilih tabel, dan memilih **Create app**.

### Contoh lengkap: aplikasi dua screen dari data Excel

**Aplikasi dua screen dari tabel Excel `Schedule` menunjukkan cara kerja canvas app: screen pertama menelusuri record, dan screen kedua menambah, mengubah, atau menghapusnya.**

| StartDay | StartTime | Volunteer | Backup |
|---|---|---|---|
| Saturday | 10am-noon | Vasquez | Kumashiro |
| Saturday | noon-2pm | Ice | Singhal |
| Saturday | 2pm-4pm | Myk | Mueller |
| Sunday | 10am-noon | Li | Adams |
| Sunday | noon-2pm | Singh | Morgan |
| Sunday | 2pm-4pm | Batye | Nguyen |

```powerfx
SortByColumns(
    Search(
        Schedule,
        TextSearchBox1.Text,
        "Volunteer"
    ),
    "Volunteer",
    If(
        SortDescending1,
        SortOrder.Descending,
        SortOrder.Ascending
    )
)
```

| Ikon dan screen | Formula `OnSelect` | Akibat |
|---|---|---|
| Panah melingkar (refresh), ViewScreen | `Refresh(Schedule)` | Memuat ulang data dari `Schedule` |
| Plus, ViewScreen | `NewForm(EditForm1);Navigate(ChangeScreen,ScreenTransition.None)` | Membuka ChangeScreen dengan isian kosong untuk record baru |
| Panah kanan pada record, ViewScreen | `EditForm(EditForm1); Navigate(ChangeScreen, ScreenTransition.None)` | Membuka ChangeScreen dengan record terpilih untuk diedit |
| X, ChangeScreen | `ResetForm(EditForm1);Navigate(ViewScreen, ScreenTransition.None)` | Membatalkan perubahan dan kembali ke ViewScreen |
| Centang, ChangeScreen | `SubmitForm(EditForm1); Navigate(ViewScreen, ScreenTransition.None)` | Menyimpan perubahan dan kembali ke ViewScreen |
| Tempat sampah, ChangeScreen | `Remove(Schedule, BrowseGallery1.Selected); Navigate(ViewScreen, ScreenTransition.None)` | Menghapus record terpilih dan kembali ke ViewScreen |

> [!note]- Penjelasan
> Cara ketiga paling banyak menunjukkan cara kerja canvas app, sehingga dokumentasi memberi contoh lengkap berupa aplikasi dua screen. Pada screen pertama pengguna menelusuri record, sedangkan pada screen kedua pengguna menambah, mengubah, atau menghapus record. Datanya adalah tabel Excel bernama `Schedule` dengan kolom `StartDay`, `StartTime`, `Volunteer`, dan `Backup`, yang disimpan sebagai `eventsignup.xlsx` dan diunggah ke cloud storage seperti OneDrive.
>
> Langkah pertama adalah menyambungkan data ke aplikasi kosong. Pembuat memilih **Create > Start from blank**, memilih tata letak **Phone size**, lalu memilih **Connect to data**. Pada panel **Data**, pembuat memilih **Add data** dan menambahkan koneksi seperti OneDrive. Setelah itu, di bawah **Choose an Excel file** pembuat memilih `eventsignup.xlsx`, dan di bawah **Choose a table** ia mencentang `Schedule` lalu memilih **Connect**.
>
> Langkah kedua membangun screen untuk melihat data. Perintah **New screen > List** pada command bar menambahkan screen yang berisi kotak pencarian dan kontrol Gallery. Pembuat memilih `BrowseGallery1` di Tree view, mengatur **Layout** ke **Title, subtitle, and body**, lalu di formula bar mengganti `CustomGallerySample` dengan `Schedule` dan `SampleText` dengan `Volunteer`. Hasilnya adalah formula pada properti `Items` gallery pada blok kode di atas.
>
> Formula ini dibaca dari dalam ke luar. `Search` menyaring tabel `Schedule` sehingga hanya tersisa record yang kolom `Volunteer`-nya mengandung teks di kotak pencarian `TextSearchBox1`; satu huruf saja sudah cukup untuk menyaring. `SortByColumns` kemudian mengurutkan hasil saringan menurut kolom `Volunteer`, dan `If` memilih arah urutan menaik atau menurun sesuai tombol sort. Dengan demikian, gallery dapat dicari dan diurutkan tanpa kode tambahan.

> [!example] Contoh
> Dibuat penulis berdasarkan tabel `Schedule`. Pengguna mengetik `y` di kotak pencarian. Nama di kolom `Volunteer` yang mengandung huruf `y` hanya `Myk` dan `Batye`, sehingga gallery menampilkan dua dari enam record. Pada urutan menaik hasilnya `Batye`, lalu `Myk`; setelah tombol sort dipilih, urutannya berbalik menjadi `Myk`, lalu `Batye`.

> [!note]- Penjelasan
> Langkah ketiga membangun screen untuk mengubah data. Perintah **New screen > Form** menambahkan form `EditForm1`; pembuat mengatur properti **Data source** ke `Schedule`, lalu memilih **Edit fields > Add field** untuk menambahkan kolom. Agar form menampilkan record yang dipilih di gallery, properti `Item` form diatur dengan ekspresi `BrowseGallery1.Selected`. Pembuat juga mengganti nama screen melalui elipsis (...) di Tree view, misalnya menjadi `ViewScreen` dan `ChangeScreen`, dan nama inilah yang dirujuk oleh formula navigasi.
>
> Langkah keempat menghubungkan ikon dengan aksi. Setiap ikon diberi formula pada properti `OnSelect`, yaitu formula yang dijalankan saat ikon dipilih, seperti pada tabel ikon di atas.
>
> Tabel tersebut memperlihatkan pola yang berulang: setiap aksi terdiri atas satu fungsi yang mengubah mode form atau data, lalu `Navigate` untuk berpindah screen, dan keduanya dipisahkan oleh titik koma. Ikon tempat sampah ditambahkan lewat tab **Insert > Icons > Trash**, dan properti `Visible`-nya diatur dengan `EditForm1.Mode = FormMode.Edit`. Akibatnya, ikon ini hanya tampil ketika form berada pada mode Edit, dan tidak tampil pada mode New yang dibuka oleh `NewForm`.
>
> Langkah terakhir adalah pengujian. Pembuat memilih tombol preview play untuk menjalankan aplikasi, mencoba mencari, mengurutkan, menambah, mengubah, membatalkan, dan menghapus record, lalu menutup mode Preview dengan tombol Esc atau ikon tutup.

> [!warning] Miskonsepsi umum
> Dibuat penulis. Anggapan yang keliru: file Excel di komputer lokal dapat langsung dihubungkan dengan Excel Online (Business). Pernyataan yang benar: Power Apps hanya dapat terhubung ke file Excel yang tersimpan di cloud, dan datanya pun harus diformat sebagai tabel; file di perangkat dapat dipakai melalui Upload file, yang mengubahnya menjadi tabel Dataverse.

### Membagikan dan menjalankan aplikasi

**Aplikasi yang sudah disimpan ke cloud dibagikan kepada pengguna atau grup, dan pembagian itu menentukan siapa yang boleh ==menjalankan== serta siapa yang boleh menyesuaikan dan membagikannya lagi.**

> [!note]- Penjelasan
> Setelah aplikasi selesai dan disimpan ke cloud, aplikasi dibagikan kepada pengguna atau grup dalam organisasi. Pembagian ini menentukan dua hal, yaitu siapa yang boleh menjalankan aplikasi dan apakah mereka juga boleh menyesuaikan serta membagikannya lagi. Aplikasi milik sendiri maupun aplikasi yang dibagikan kemudian dapat dijalankan di Windows, peramban web, atau perangkat iOS dan Android.
>
> Bila muncul masalah saat membangun atau menjalankan canvas app, dokumentasi menyediakan beberapa rujukan: Known issues, Performance optimization, Formula reference, Coding guidelines, dan Dataverse troubleshooting. Formula reference memuat bahasa yang dipakai pada setiap formula di atas, yaitu Power Fx, yang dibahas pada bagian berikutnya.

## Power Fx

**==Power Fx== adalah bahasa formula low-code Microsoft Power Platform untuk canvas app yang bersifat general-purpose, strongly typed, declarative, dan functional.**

> [!note]- Penjelasan
> Formula pada contoh aplikasi `Schedule` ditulis dalam Power Fx, yaitu bahasa low-code Microsoft Power Platform. Power Fx merupakan nama baru bahasa formula untuk canvas app di Power Apps. Pembuat menuliskannya di formula bar yang mirip dengan Excel, atau di jendela teks Visual Studio Code.

### Berpikir seperti spreadsheet

**Power Fx memperlakukan aplikasi seperti lembar kerja: properti kontrol berperan seperti ==sel Excel== yang dihitung ulang otomatis bila properti yang dirujuknya berubah.**

```powerfx
=RIGHT(Input.Text,Len(Input.Text)-FIND("|",SUBSTITUTE(Input.Text," ","|",Len(Input.Text)-Len(Substitute(Input.Text," ","")))))
```

> [!note]- Penjelasan
> Properti kontrol, misalnya `Visible`, diperlakukan seperti sel Excel yang memiliki formula; formula itu dihitung ulang secara otomatis berdasarkan properti kontrol lain. Karena itu, sebuah formula mengikat ekspresi ke sebuah identifier, seperti `force = mass * acceleration`: jika `mass` atau `acceleration` berubah, `force` diperbarui secara otomatis.
>
> Dokumentasi menunjukkan bahwa formula Excel dapat dipindahkan hampir apa adanya, dengan referensi sel diganti referensi properti kontrol. Formula di atas, bila dipasang pada sebuah label, mengambil kata terakhir dari teks di kontrol `Input`. Label menghitung ulang formula ini setiap kali nilai `Input` berubah, tanpa event handler `OnChange` seperti yang lazim pada bahasa lain.

> [!example] Contoh
> Diadaptasi dari dokumentasi; langkah hitung oleh penulis. Teks masukan adalah `Hello, World! It is great to meet you!` dengan panjang 38 karakter. Teks ini memuat 7 spasi, sehingga `SUBSTITUTE` mengganti spasi ketujuh (terakhir) dengan `|`, dan `FIND` menemukan `|` pada posisi 34. Fungsi `RIGHT` lalu mengambil $38 - 34 = 4$ karakter terakhir, yaitu `you!`, yang tampil di label.

> [!tip]- Turunan
> Pendekatan ini menghasilkan logika yang terdiri atas banyak formula kecil yang independen, bukan prosedur monolitik. Setiap formula dapat dipahami sendiri, sehingga aplikasi mudah dipahami dan ditingkatkan tanpa mengganggu logika lain. Prinsip yang sama terlihat pada gallery: gallery tidak memiliki properti Sort dan Filter terpisah, karena fungsi pengurutan dan penyaringan disusun bersama dalam satu properti `Items`. Formula `SortByColumns(Search(...))` pada contoh `Schedule` merupakan wujud prinsip tersebut.

### Declarative, tetapi tetap dapat imperatif

**Power Fx bersifat ==declarative==: pembuat mendefinisikan perilaku yang diinginkan, tetapi bahasa ini juga menyediakan ==logika imperatif== dengan ekspresi yang sama untuk tindakan.**

> [!note]- Penjelasan
> Dalam model declarative, sistem menentukan bagaimana dan kapan perilaku itu dilaksanakan. Meskipun demikian, aplikasi sering memerlukan tindakan, misalnya tombol yang mengirim perubahan ke database. Untuk kebutuhan itu, Power Fx juga menyediakan logika imperatif dengan bahasa ekspresi yang sama. Formula `OnSelect` seperti `SubmitForm(EditForm1); Navigate(ViewScreen, ScreenTransition.None)` adalah contoh logika imperatif tersebut.

### Selalu hidup dan low-code

**Power Fx memakai ==incremental compiler== yang terus menyinkronkan program dengan datanya, sehingga tidak ada langkah build, hanya langkah publish.**

- **Asynchronous.** Semua operasi data bersifat asynchronous tanpa perlu diatur oleh pembuat.
- **Data lokal dan remote.** Sintaks dan fungsi sama untuk data di memori maupun di server, dan Power Fx otomatis mendelegasikan filter dan sort ke server sejauh mungkin.
- **Pengambilan seperlunya.** Fungsi `Filter` yang cocok dengan ribuan record hanya mengembalikan satu halaman data, sekitar 100 record per halaman.
- **Sintaks Excel.** Operator penggabungan teks adalah ampersand (`&`), sama seperti di Excel.

> [!note]- Penjelasan
> Incremental compiler juga memberi IntelliSense, saran, autocomplete, dan pemeriksaan tipe saat menulis formula. Akibatnya, tidak ada langkah build atau compile; yang ada hanya langkah publish untuk menentukan versi aplikasi yang siap dipakai pengguna.
>
> Sebagian besar logika cukup ditulis dalam satu baris. Konsep tambahan di luar Excel hanyalah notasi titik (`.`) untuk menelusuri struktur data, misalnya `.Employee.'First Name'`, sama seperti `BrowseGallery1.Selected` dan `TextSearchBox1.Text` pada contoh sebelumnya. Di balik kesederhanaan ini, Power Fx menangani beberapa hal secara otomatis, seperti pada daftar di atas.
>
> Butir kedua menjadi kunci bagian berikutnya, karena "sejauh mungkin" berarti ada operasi yang tidak dapat dikirim ke server.

### Dari no-code hingga pro-code

**Power Fx melayani seluruh rentang keahlian, dari ==no-code tool== yang menulis formula hingga formula dalam ==YAML== yang dikelola dengan source control.**

> [!note]- Penjelasan
> Tersedia no-code tool yang membaca dan menulis Power Fx, sementara formula bar tetap tampil agar pembuat dapat belajar dari formula yang dibuat atas namanya; ikon fx muncul bila formula melampaui apa yang dapat dipahami panel properti. Di sisi lain, formula Power Fx dapat disimpan dalam berkas YAML sehingga dapat dikelola dengan source control seperti GitHub atau Azure DevOps, dan custom connector memungkinkan Power Fx berkomunikasi dengan layanan REST apa pun.

### Prinsip bahasa yang perlu diingat

**Power Fx meminjam sebanyak mungkin dari Excel dan merujuk ke SQL bila Excel tidak menjawab, sehingga ==strong typing==, ==locale==, dan nilai blank memengaruhi cara menulis formula.**

- **Strongly typed dengan type inference.** Tipe semua nilai diketahui saat compile, tetapi tipe diturunkan dari penggunaannya sehingga tidak perlu dideklarasikan.
- **Tidak berorientasi objek.** Panjang string ditulis dengan fungsi, yaitu `Len( "Hello World" )`, bukan sebagai properti string.
- **Tidak ada undefined.** Variabel yang belum diinisialisasi bernilai blank.
- **Notify.** Fungsi `Notify` menggantikan `ShowError` dan menerima argumen kedua untuk jenis notifikasi.
- **Pemisah bergantung locale.** Pemisah desimal mengikuti kebiasaan wilayah penulis, dan pilihan itu mengubah pemisah list serta operator chaining.

| Pemisah desimal penulis | Pemisah list | Operator chaining |
|---|---|---|
| `.` (titik) | `,` (koma) | `;` (titik koma) |
| `,` (koma) | `;` (titik koma) | `;;` (dua titik koma) |

> [!note]- Penjelasan
> Power Fx meminjam sebanyak mungkin dari Excel, dan bila Excel tidak memberi jawaban, Power Fx merujuk ke SQL untuk operasi data dan strong typing. Beberapa prinsip pada daftar di atas berdampak langsung pada cara menulis formula.

> [!example] Contoh
> Diadaptasi dari dokumentasi; penulisan ulang oleh penulis. Formula ikon plus `NewForm(EditForm1);Navigate(ChangeScreen,ScreenTransition.None)` ditulis untuk locale dengan desimal titik. Bagi penulis yang memakai desimal koma, pemisah argumen berubah menjadi titik koma dan operator chaining menjadi dua titik koma, sehingga formula yang sama ditulis `NewForm(EditForm1);;Navigate(ChangeScreen;ScreenTransition.None)`.

> [!warning] Miskonsepsi umum
> Dibuat penulis. Anggapan yang keliru: label yang menampilkan hasil perhitungan memerlukan event handler `OnChange` pada kontrol masukan agar nilainya diperbarui. Pernyataan yang benar: formula pada properti label dihitung ulang otomatis setiap kali properti yang dirujuknya berubah, sama seperti sel Excel.

## Delegasi dan batas data

**Power Fx mendelegasikan filter dan sort ke server hanya ==sejauh mungkin==, sehingga aplikasi yang benar pada data uji kecil dapat memberi hasil salah ketika data membesar.**

> [!note]- Penjelasan
> Bagian sebelumnya menyebut bahwa Power Fx mendelegasikan filter dan sort ke server "sejauh mungkin". Batas "sejauh mungkin" itu penting, karena aplikasi yang tampak benar pada data uji yang kecil dapat memberi hasil salah ketika datanya membesar.

### Delegable dan nondelegable

**Query ==delegable== dijalankan seluruhnya oleh data source, sedangkan query ==nondelegable== hanya memproses 500 record pertama di perangkat, sehingga hasilnya dapat salah.**

> [!note]- Penjelasan
> Delegation (delegasi) terjadi ketika query Power Fx diterjemahkan sepenuhnya ke query setara yang dijalankan oleh data source. Dalam keadaan ini, data source menyaring data dan hanya mengembalikan baris yang memenuhi kriteria. Namun, setiap data source berbeda kemampuannya; misalnya, Dataverse mendukung operator `in` (membership), sedangkan Excel tidak. Query menjadi nondelegable bila memakai fitur yang tidak didukung data source, dan jika satu bagian saja nondelegable, tidak ada bagian query yang didelegasikan.
>
> Untuk query nondelegable, Power Apps mengambil 500 record pertama dari data source, lalu menjalankan aksi query secara lokal di perangkat. Batas default 500 record ini dapat diubah hingga maksimum 10.000 record. Masalahnya, bila data source memuat lebih banyak record daripada batas tersebut, hasil query dapat salah karena hanya record awal sampai batas yang diproses.

> [!example] Contoh
> Diadaptasi dari dokumentasi; selisih dihitung penulis. Sebuah data source memuat 10 juta record, dan query memakai operator nondelegable seperti distinct untuk mencari nama keluarga yang berawalan Z, yang umumnya berada di bagian akhir data. Dengan batas 500, hanya 500 record pertama yang diproses, sehingga 9.999.500 record tidak pernah diperiksa dan hasilnya salah.

> [!tip]- Turunan
> Batas ini tidak menjadi masalah untuk data yang kecil. Bila data kurang dari 500 record, sumber data dan formula apa pun dapat dipakai, karena seluruh data tetap terproses secara lokal. Itulah sebabnya dokumentasi menyarankan menyusun query dengan tabel dan fungsi yang dapat didelegasikan, karena hanya cara itu yang menjaga kinerja aplikasi sekaligus memastikan pengguna menerima seluruh informasi yang dibutuhkan.

### Data source yang mendukung delegasi

**Delegasi hanya berlaku pada data source tabular tertentu seperti ==Dataverse==, SharePoint, SQL Server, dan Salesforce.**

> [!note]- Penjelasan
> Workbook Excel yang diimpor sebagai data statis, collection, dan tabel di context variable tidak memerlukan delegasi, karena datanya sudah berada di memori.

### Fungsi dan operator yang dapat didelegasikan

**Hanya fungsi penyaring, sebagian operator, pengurutan, dan agregat tertentu yang ==dapat didelegasikan==, dan dukungan akhirnya bergantung pada data source.**

| Kelompok | Dapat didelegasikan | Catatan |
|---|---|---|
| Fungsi penyaring | `Filter`, `Search`, `First`, `LookUp` | Memilih record dari tabel |
| Operator di dalam `Filter` dan `LookUp` | `And`, `Or`, `Not`, `In`, `=`, `<>`, `>=`, `<=`, `>`, `<`, `+`, `-`, `TrimEnds`, `IsBlank`, `StartsWith`, `EndsWith` | `In` hanya untuk kolom pada data source dasar |
| Pengurutan | `Sort`, `SortByColumns` | Formula pada `Sort` hanya boleh berupa nama satu kolom |
| Agregat | `Sum`, `Average`, `Min`, `Max`, `CountRows`, `Count` | Bergantung dukungan back-end; `RemoveIf` dan `UpdateIf` memiliki batasan delegasi |

> [!note]- Penjelasan
> Daftar tabel berlaku secara umum, tetapi setiap data source dapat mendukung sebagian saja, sehingga peringatan delegasi tetap perlu diperiksa.
>
> Bagian formula yang bernilai konstan untuk semua record, seperti `Left( Language(), 2 )`, `Date( 2019, 3, 31 )`, dan `Today()`, dikirim sebagai konstanta sehingga tidak menghalangi delegasi. Sebaliknya, beberapa elemen yang sering dipakai tidak termasuk daftar delegable, yaitu `If`; operator `*`, `/`, dan `Mod`; `Text` dan `Value`; penggabungan teks (`Concatenate` dan `&`); `ExactIn`; fungsi manipulasi string seperti `Lower`, `Upper`, `Left`, `Mid`, dan `Len`; signal seperti `Location`; serta fungsi volatile seperti `Rand`. Fungsi `FirstN`, `Last`, `LastN`, `Choices`, `Concat`, `Collect`, `ClearCollect`, `GroupBy`, dan `Ungroup` juga tidak dapat didelegasikan.
>
> Operator `In` memerlukan perhatian khusus. `Filter(Accounts, Name in ["name1", "name2"])` didelegasikan karena `Name` adalah kolom tabel `Accounts` sendiri, sedangkan `Filter(Accounts, PrimaryContact.Fullname in ["name1", "name2"])` tidak didelegasikan karena kolom `Fullname` berada di tabel lain.
>
> Selain itu, `With`, `UpdateContext`, dan `Set` membuat collection secara internal sehingga tidak dapat didelegasikan. Bahaya utamanya, kasus ini tidak menampilkan peringatan delegasi.

### Batas query lainnya

**Selain daftar fungsi, query memiliki ==batas struktural==, dan properti entitas yang dibandingkan harus berada di sisi kiri operator kesamaan.**

```powerfx
Filter(
    Budgets,
    'Business unit ID'.Name = LookUp(
        Users,
        'Primary Email' = User().Email,
        'Business Unit'
    ).Name,
    DataCardValue37.Selected.'Date Range String'='Date Range String'
)
```

> [!note]- Penjelasan
> Query dapat memuat paling banyak dua tingkat lookup, dengan satu tingkat tambahan sebagai maksimum, dan skenario offline hanya mendukung satu tingkat lookup expand. Hingga 20 entitas dapat di-expand atau di-join dalam satu query; bila lebih, sebaiknya dibuat view di server data. Terakhir, properti entitas yang dibandingkan harus berada di sisi kiri (LHS) operator kesamaan. Formula di atas berfungsi karena `'Business unit ID'.Name` berada di sisi kiri, sedangkan versi yang menukar kedua sisinya tidak berfungsi.

### Akibat formula nondelegable

**Formula nondelegable membuat aplikasi lambat bila data besar dan memberi ==hasil parsial== yang menyesatkan karena hanya 500 record pertama yang diproses.**

> [!note]- Penjelasan
> Formula nondelegable diproses secara lokal, sehingga seluruh data harus datang ke perangkat lebih dulu dan aplikasi dapat terasa lambat. Batas 500 record mencegah beban ini, tetapi menimbulkan hasil parsial yang membingungkan. Pada sumber data berisi sejuta record, `Filter` dengan kriteria nondelegable hanya memindai 500 record pertama, sehingga record ke-501 tidak akan ditemukan meskipun memenuhi kriteria. Begitu pula `Average` yang tidak didelegasikan hanya merata-ratakan 500 record pertama, dan pengguna dapat mengira hasil parsial itu sebagai hasil lengkap.

> [!example] Contoh
> Dibuat penulis. Sebuah tabel SharePoint memuat 1.200 tagihan dengan nilai 1 sampai 1.200 (dalam ribuan rupiah). Bila ekspresi di dalam `Average` tidak dapat didelegasikan, hanya 500 record pertama yang dihitung, sehingga hasilnya 250,5, padahal rata-rata seluruh tagihan adalah 600,5. Sebanyak 700 record tidak ikut terhitung, dan pengguna yang tidak teliti akan menganggap 250,5 sebagai jawaban lengkap.

### Mengubah Data row limit

**==Data row limit== dapat diubah antara 1 dan 10.000 melalui Settings, tetapi menaikkannya dapat menurunkan kinerja, sehingga delegasi tetap menjadi solusi yang lebih baik.**

> [!note]- Penjelasan
> Batas record dapat diubah melalui **Settings**, lalu di bawah **General** pengaturan **Data row limit** diubah ke nilai antara 1 dan 10.000. Menaikkan batas memang memperluas data yang terproses, tetapi dapat menurunkan kinerja, terutama untuk tabel lebar dengan banyak kolom, sehingga delegasi tetap merupakan solusi yang lebih baik.

> [!tip]- Turunan
> Menyetel batas ke 1 berguna saat pengujian: setiap hal yang tidak dapat didelegasikan hanya mengembalikan satu record, sehingga masalahnya mudah terdeteksi sebelum aplikasi dipakai pada data besar.

> [!warning] Miskonsepsi umum
> Dibuat penulis. Anggapan yang keliru: menaikkan Data row limit ke 10.000 menyelesaikan masalah delegasi. Pernyataan yang benar: batas tertinggi tetap 10.000 record, sehingga tabel yang lebih besar tetap terpotong, dan batas yang tinggi dapat menurunkan kinerja; menulis formula yang dapat didelegasikan tetap merupakan solusinya.

### Peringatan delegasi

**Power Apps menandai formula nondelegable dengan ==segitiga kuning== dan garis bawah biru, tetapi hanya pada data source yang mendukung delegasi.**

> [!note]- Penjelasan
> Tanda ini hanya muncul pada data source yang mendukung delegasi, sehingga ketiadaan peringatan pada data source lain tidak berarti formula telah didelegasikan; dalam keadaan itu, jenis data source perlu dicocokkan dengan daftar data source yang delegable.
>
> Dokumentasi memberi contoh pada tabel SQL Server. Formula `Items` gallery yang memakai `Search` dan `SortByColumns` dapat didelegasikan seluruhnya. Karena `Search` mencari di mana saja dalam kolom teks, kata kunci "Apple" cocok dengan "Apples" sekaligus "Pineapple". Bila pembuat menggantinya dengan `Filter` yang memakai `Mid` dan `Len` agar hanya mencocokkan awal nama, peringatan muncul karena `Mid` dan `Len` tidak dapat didelegasikan ke data source mana pun. Formula tersebut tetap memberi hasil benar bila tabel memuat kurang dari 500 record, tetapi bila lebih, record ke-501 dan seterusnya tidak dikembalikan walaupun memenuhi kriteria.
>
> Soal terkait tersedia pada bagian Latihan Power Apps di Question Map.
