---
title: Power Query
mode: mendalam
layout: berlapis
---

## Apa itu Power Query

**==Power Query== adalah mesin transformasi dan persiapan data yang menjalankan proses ==ETL==: mengambil data, mengubah bentuknya, lalu memuatnya ke tujuan.**

> [!note]- Penjelasan
> Data dari suatu sumber sering perlu dibentuk ulang sebelum dapat dipakai. Power Query menjawab kebutuhan tersebut dengan antarmuka grafis untuk mengambil data dari sumber dan sebuah editor untuk menerapkan transformasi, yaitu perubahan bentuk data. Dengan Power Query, pengguna menjalankan proses extract, transform, and load (ETL).
>
> Tujuan pemuatan tidak ditentukan oleh Power Query sendiri. Power Query tidak menyediakan satu tempat penyimpanan tujuan, karena produk atau layanan yang menjadi host (produk tempat Power Query berjalan) menentukan ke mana hasilnya dimuat. Dokumentasi Microsoft menggambarkan beberapa tujuan tersebut, yaitu Azure Data Lake Storage, Dataverse, Excel, dan Power BI.

### Query yang dapat diulang

**Langkah transformasi disimpan sebagai ==query== yang dapat dijalankan ulang melalui ==refresh==, sehingga pembentukan data tidak lagi bersifat sekali pakai.**

> [!note]- Penjelasan
> Ketika data atau skema sumber berubah, pengguna mengubah query dengan antarmuka interaktif yang sama seperti saat query pertama kali dibuat.
>
> Refresh dapat dipicu dengan tiga cara: secara manual, memakai scheduled refresh (refresh terjadwal) pada produk tertentu seperti Power BI, atau secara terprogram melalui Excel object model. Untuk data yang besar, pengguna dapat bekerja pada subset data untuk menentukan transformasi, lalu menyaring data sampai ukurannya dapat dikelola.
>
> Cakupan kerjanya luas: Power Query terhubung ke ratusan sumber data dan menyediakan lebih dari 350 jenis transformasi untuk tiap sumber.

### Transformasi tidak mengubah sumber

**Power Query ==tidak mengubah data sumber==: transformasi dicatat sebagai langkah query dan diterapkan setiap kali query dijalankan.**

> [!note]- Penjelasan
> Transformasi dapat sederhana, misalnya menghapus kolom, menyaring baris, atau menjadikan baris pertama sebagai header tabel. Transformasi lanjutan mencakup merge, append, group by, pivot, dan unpivot. Cara memakai semuanya sama: pengguna memilih opsi transformasi pada menu, lalu mengatur opsi yang diperlukan transformasi tersebut.

> [!warning] Miskonsepsi umum
> Anggapan yang keliru: menghapus kolom di Power Query berarti kolom itu ikut terhapus dari berkas sumber. Yang benar, Power Query hanya mencatat penghapusan sebagai langkah query dan menerapkannya saat query dijalankan, sehingga data sumber tetap utuh.

### Dataflow

**==Dataflow== adalah Power Query berbasis cloud untuk persiapan data yang dapat dipakai ulang oleh proses atau produk lain.**

> [!note]- Penjelasan
> Dataflow tidak terikat pada satu berkas. Hasilnya dapat disimpan untuk dipakai oleh proses atau produk lain. Tujuan penyimpanan dataflow, misalnya Dataverse atau Azure Data Lake Storage, serta kemampuan refresh-nya bergantung pada produk yang menjadi host.

## Tempat Power Query dipakai

**Power Query bergantung pada ==host==, yaitu produk tempatnya berjalan, sehingga ketersediaan dan kemampuannya berbeda antarproduk.**

> [!note]- Penjelasan
> Pengguna perlu mengetahui di produk mana Power Query tersedia dan dalam bentuk apa. Power Query dapat dipakai tanpa menulis kode, yaitu dengan berinteraksi dengan ribbon, menu, dan tombol pada editor. Setiap langkah transformasi yang dibuat di editor otomatis menghasilkan kode M, bahasa yang dibahas pada bagian Applied steps dan bahasa M.

### Power Query Online dan Power Query Desktop

**Ada dua pengalaman: ==Power Query Online== berjalan sebagai halaman web, dan ==Power Query Desktop== berjalan di aplikasi desktop seperti Excel dan Power BI Desktop.**

> [!note]- Penjelasan
> Power Query Online berjalan pada Dataflow Gen2 di Microsoft Fabric, Power BI dataflows, dan Power Platform dataflows. Power Query Desktop berjalan di dalam aplikasi desktop seperti Excel dan Power BI Desktop.
>
> Power Query Online bukan produk terpisah yang dibuka sendiri. Pengguna memulainya dari pengalaman impor atau persiapan data pada suatu produk, dan produk itulah yang disebut host. Host menentukan cara membuka editor, mengelola koneksi, memuat hasil, serta me-refresh data. Akibatnya, walaupun inti editornya sama, connector (penghubung ke sumber data tertentu), metode autentikasi, tujuan, dan kemampuan khusus dapat berbeda antarhost.

> [!warning] Miskonsepsi umum
> Anggapan yang keliru: bila Power Query dapat membaca data dari suatu sistem, Power Query pasti juga dapat menulis data ke sistem tersebut. Yang benar, dukungan membaca tidak berarti dukungan menulis, sehingga pengguna perlu memeriksa artikel connector dan dokumentasi produk sebelum mengatur koneksi.

### Ketersediaan per produk

**Semua produk memiliki ==M engine==, tetapi bentuk pengalamannya berbeda; hanya ==Power BI== yang memiliki keempat kemampuan pada tabel ini.**

| Produk | M engine | Power Query Desktop | Power Query Online | Dataflows |
|---|---|---|---|---|
| Excel for Windows | Ya | Ya | Tidak | Tidak |
| Excel for Mac | Ya | Ya | Tidak | Tidak |
| Power BI | Ya | Ya | Ya | Ya |
| Power Apps | Ya | Tidak | Ya | Ya |
| Power Automate | Ya | Tidak | Ya | Tidak |

> [!note]- Penjelasan
> Tabel memakai empat istilah. M engine adalah mesin eksekusi yang menjalankan query dalam bahasa rumus Power Query (M). Power Query Desktop dan Power Query Online adalah dua pengalaman di atas. Dataflows adalah Power Query sebagai layanan di cloud yang tidak terikat produk, sehingga aplikasi lain dapat memakai hasil yang tersimpan.
>
> Excel hanya memiliki pengalaman desktop. [Power Apps](power-apps.md) dan [Power Automate](power-automate.md) hanya memakai pengalaman online, dan di antara keduanya hanya Power Apps yang memiliki dataflows. Materi [Power BI](power-bi.md) melanjutkan pemakaian hasil query untuk laporan.

## Power Query di Excel

**Di Excel, Power Query dikenal sebagai ==Get & Transform== dan dipakai untuk mengimpor, membentuk, lalu memuat data eksternal yang dapat di-refresh.**

> [!note]- Penjelasan
> Fiturnya dipakai untuk mengimpor atau terhubung ke data eksternal lalu membentuknya, misalnya menghapus kolom, mengubah tipe data, atau menggabungkan tabel (merge). Query yang sudah jadi dimuat ke Excel untuk membuat grafik dan laporan, dan datanya dapat di-refresh secara berkala agar tetap terbaru.

### Ketersediaan dan prasyarat

**Power Query tersedia di ==Excel for Windows==, Mac, dan Web; versi Windows memerlukan ==.NET Framework 4.7.2== atau lebih baru.**

> [!note]- Penjelasan
> Power Query sudah didukung di Excel for Windows selama lebih dari sepuluh tahun, lalu dukungannya diperluas ke Excel for Mac dan Excel for the Web. Pada 2025, Excel for the Web memperoleh kemampuan me-refresh query dari sumber data terautentikasi.
>
> Selain .NET Framework 4.7.2, Excel for Windows memakai Microsoft Edge WebView2 run-time. Sejak versi 2510, Excel for Windows juga memiliki dialog Get Data modern yang dibuka melalui tab Data > Get Data, dan dialog ini mempermudah pencarian serta koneksi ke sumber data.

### Empat fase Power Query

**Pemakaian Power Query di Excel mengikuti empat ==fase== berurutan: Connect, Transform, Combine, dan Load.**

> [!note]- Penjelasan
> 1. **Connect.** Pengguna membuat koneksi ke data di cloud, pada suatu layanan, atau di komputer lokal. Sumbernya dapat berupa Web, file, database, Azure, atau tabel Excel pada workbook saat ini. Setelah data diimpor, refresh membawa penambahan, perubahan, dan penghapusan dari sumber eksternal.
> 2. **Transform.** Pengguna membentuk data sesuai kebutuhan analisis, sementara sumber aslinya tetap tidak berubah. Contohnya menghapus kolom, mengubah tipe data, atau menyaring baris, dan proses ini juga disebut shaping data (membentuk data).
> 3. **Combine.** Pengguna mengintegrasikan data dari banyak sumber agar memperoleh tampilan data yang unik.
> 4. **Load.** Pengguna menyelesaikan query, memuatnya ke worksheet atau Data Model, lalu me-refresh-nya secara berkala.

### Fase Transform di Power Query Editor

**Fase Transform berlangsung di ==Power Query Editor==, tempat setiap langkah dicatat dan membentuk satu query yang menggantikan pembentukan data manual.**

> [!note]- Penjelasan
> Editor dibuka lewat Launch Query Editor pada perintah Get Data di grup Get & Transform Data. Editor juga terbuka otomatis saat pengguna terhubung ke sumber data, membuat query baru, atau memuat query.
>
> Di dalam editor, setiap langkah dapat dilihat dan diubah pada bagian APPLIED STEPS di panel Query Settings. Pengguna juga dapat menulis langkah sendiri dengan bahasa Power Query M di Advanced Editor. Seluruh transformasi membentuk satu query, yaitu representasi baru dari sumber asli yang tidak berubah, dan saat query di-refresh, setiap langkah berjalan otomatis. Dengan demikian, query menggantikan kebutuhan menghubungkan dan membentuk data secara manual di Excel.

### Fase Combine: append dan merge

**Fase Combine menggabungkan beberapa query dengan ==append== untuk menumpuk baris atau ==merge== untuk menyandingkan kolom.**

> [!note]- Penjelasan
> Beberapa query pada workbook dapat digabung dengan append atau merge, asalkan query tersebut berbentuk tabel, dan operasi ini tidak bergantung pada asal sumber datanya.
>
> - **Append** membuat query baru yang berisi semua baris query pertama, diikuti semua baris query kedua. Intermediate Append membuat query baru untuk setiap operasi append, sedangkan Inline Append terus menambahkan data ke query yang sudah ada sampai mencapai hasil akhir.
> - **Merge** membuat query baru dari dua query. Query hasilnya berisi semua kolom tabel primer, dan satu kolom menjadi tautan navigasi ke tabel terkait yang dapat di-expand (dibuka menjadi kolom-kolom biasa).
>
> Mekanisme kedua operasi ini dibahas lebih rinci pada bagian Menggabungkan tabel dengan append dan merge.

### Fase Load

**Fase Load memuat query ke worksheet atau ==Data Model== lewat perintah ==Close and Load== atau ==Load To==.**

> [!note]- Penjelasan
> Cara pertama dilakukan dari Power Query Editor, yaitu perintah Close and Load pada grup Close di tab Home. Cara kedua dilakukan dari panel Queries & Connections, yaitu klik kanan pada query lalu pilih Load To. Opsi muat dapat disesuaikan di dialog Query Options (File > Options and settings > Query Options), termasuk tujuan di worksheet atau Data Model. Data Model sendiri adalah sumber data relasional yang terdiri atas beberapa tabel dan berada di dalam workbook.

> [!example] Contoh
> Buatan penulis. Sebuah workbook menerima ekspor transaksi bulanan dari sistem lain. Pada fase Connect, pengguna menghubungkan workbook ke berkas ekspor tersebut. Pada fase Transform, pengguna menghapus kolom yang tidak dipakai dan mengubah tipe data kolom tanggal. Pada fase Load, query dimuat ke worksheet. Ketika berkas ekspor bulan berikutnya menggantikan berkas lama, refresh menjalankan ulang semua langkah tersebut secara otomatis, sehingga pengguna tidak membentuk ulang data secara manual.

## Applied steps dan bahasa M

**Setiap tombol di antarmuka grafis menulis kode ==bahasa M== di balik layar, dan setiap transformasi tersimpan sebagai ==Applied steps==.**

> [!note]- Penjelasan
> Antarmuka grafis menangani sebagian besar transformasi, tetapi tidak semuanya. Sebagian transformasi memerlukan konfigurasi yang belum didukung antarmuka grafis, dan karena itu Power Query memakai bahasa skrip M di balik layar. Semua yang terjadi pada query pada akhirnya ditulis dalam M.

### Applied steps

**Setiap langkah di ==Applied steps== dapat dipilih untuk melihat pratinjau hasil query pada titik tersebut, sehingga kesalahan dapat dilacak langkah demi langkah.**

> [!note]- Penjelasan
> Setiap transformasi yang diterapkan disimpan sebagai langkah pada bagian Applied steps di panel Query settings. Klik kanan pada langkah memungkinkan pengguna mengubah nama dan deskripsi langkah, dan deskripsi tersebut muncul ketika kursor diarahkan ke ikon langkah di Applied steps atau di diagram view.

### Struktur query M

**Query M berbentuk blok ==let ... in==: setiap langkah bernama memakai langkah sebelumnya sebagai input, dan nilai setelah `in` adalah ==langkah terakhir==.**

```m
let
    Source = Exchange.Contents("xyz@contoso.com"),
    Mail1 = Source{[Name="Mail"]}[Data],
    #"Expanded Sender" = Table.ExpandRecordColumn(Mail1, "Sender", {"Name"}, {"Name"}),
    #"Filtered Rows" = Table.SelectRows(#"Expanded Sender", each ([HasAttachments] = true))
in
    #"Filtered Rows"
```

> [!note]- Penjelasan
> Setiap langkah diberi nama, misalnya `Source` atau `#"Filtered Rows"`. Dokumentasi Microsoft memberi contoh query yang mengambil lampiran email dari Microsoft Exchange, menyaring pesan menurut status lampiran, subjek, dan folder, memanggil fungsi transformasi kustom untuk tiap lampiran, lalu memberi tipe data pada kolom keluaran. Potongan di atas hanya memuat beberapa langkah awal query tersebut.
>
> Potongan itu dibaca dari atas ke bawah. Langkah `Source` memanggil `Exchange.Contents("xyz@contoso.com")` untuk mengambil data dari Microsoft Exchange. Langkah `#"Filtered Rows"` memanggil `Table.SelectRows` atas tabel hasil `#"Expanded Sender"` dengan syarat `each ([HasAttachments] = true)`, sehingga hanya baris yang memiliki lampiran yang tersisa. Pada query lengkapnya, langkah terakhir memakai `Table.TransformColumnTypes` untuk memberi tipe data pada kolom, misalnya `type text`.

> [!warning] Miskonsepsi umum
> Anggapan yang keliru: nilai setelah `in` adalah langkah pertama yang dijalankan. Yang benar, nilai setelah `in` adalah langkah terakhir, yaitu hasil akhir query, dan langkah itu bergantung pada langkah-langkah sebelumnya melalui namanya.

### Advanced Editor

**==Advanced Editor== menampilkan dan mengubah kode M secara langsung, sebagai jalan keluar ketika transformasi lanjutan tidak dapat dibuat lewat antarmuka grafis.**

> [!note]- Penjelasan
> Untuk membukanya, pengguna memilih tab View pada ribbon, lalu Advanced Editor. Jendela ini menampilkan kode query yang ada, dapat diedit langsung, dan menunjukkan apakah kode bebas dari kesalahan sintaks. Jendela ditutup dengan tombol Done atau Cancel.

## Editor Power Query

**Editor dapat ditelusuri lewat contoh Northwind OData feed, mulai dari ==get data experience== sampai transformasi kolom.**

> [!note]- Penjelasan
> Contoh dokumentasi Microsoft ini memakai Northwind OData feed sebagai sumber data. Proses menghubungkan data, menentukan metode autentikasi, dan memilih objek atau tabel disebut get data experience.

### Menghubungkan ke OData feed

**Koneksi dibuat dengan mencari connector ==OData==, mengisi URL, memilih tabel di ==Navigator==, lalu membuka editor lewat Transform data.**

> [!note]- Penjelasan
> 1. Cari connector OData pada get data experience; kolom pencarian berada di sudut kanan atas.
> 2. Pada pengaturan koneksi, isi URL dengan `https://services.odata.org/V4/Northwind/Northwind.svc/`, biarkan On-premises data gateway kosong (none) dan Authentication kind anonymous, lalu pilih Next.
> 3. Pada Navigator, pilih tabel Customers untuk memuat pratinjau, lalu pilih Transform data untuk membuka editor.
>
> Di Power BI, editor juga dapat dibuka dengan memilih Transform data di bawah Queries.

### Lima komponen editor

**Editor terdiri atas ==lima komponen== dengan peran berbeda: ribbon, Queries pane, Current view, Query settings, dan status bar.**

> [!note]- Penjelasan
> - **Ribbon** berisi tab untuk menambah transformasi dan memilih opsi query.
> - **Queries pane** menampilkan semua query yang tersedia.
> - **Current view** adalah tampilan kerja utama.
> - **Query settings** menampilkan nama query, query steps, dan berbagai indikator.
> - **Status bar** menampilkan waktu eksekusi, jumlah kolom dan baris, serta status pemrosesan.
>
> Komponen tersebut dapat diatur sesuai kebutuhan. Ribbon dapat diringkas dengan tombol collapse di sudut kanan bawah ribbon dan dikembalikan dengan ikon expand di tempat yang sama. Panel juga dapat diciutkan atau dibuka lagi, misalnya dengan ikon di sudut kanan atas Queries pane.

### Schema view dan diagram view

**==Schema view== cocok untuk aksi pada skema kolom, sedangkan ==diagram view== memperlihatkan struktur query dan hubungannya dengan query lain.**

> [!note]- Penjelasan
> Current view dapat diganti melalui tab View pada ribbon, yang memiliki grup Preview dan Layout; ikon diagram, data, dan schema juga tersedia di sisi kanan status bar. Schema view dan diagram view saat ini hanya tersedia di Power Query Online.
>
> Schema view cocok untuk aksi skema, seperti menghapus, mengganti nama, mengubah tipe data, mengurutkan ulang, atau menduplikasi kolom. Diagram view menunjukkan bahwa setiap langkah memiliki ikon sendiri, dan garis menunjukkan ketergantungan antarlangkah.

> [!example] Contoh
> Dari dokumentasi. Pada schema view, pengguna mencentang kolom Orders dan CustomerDemographics, lalu memilih aksi Remove columns pada ribbon, sehingga kedua kolom itu terhapus dari hasil query.

### Group by

**==Group by== meringkas baris menurut nilai suatu kolom, misalnya menghitung jumlah pelanggan per negara.**

> [!note]- Penjelasan
> Pada contoh dokumentasi, Group by dijalankan melalui diagram view.
>
> 1. Pilih tanda plus pada diagram view, cari Group by, lalu pilih transformasinya.
> 2. Pada dialog Group by, biarkan opsi Basic terpilih dan pilih kolom Country/region.
> 3. Isi nama kolom baru Customers, pilih operasi Count rows, lalu pilih OK.
>
> Dialog yang sama juga dapat dibuka dari tombol Group by di ribbon atau dengan klik kanan pada kolom Country/region, sehingga satu transformasi sering dapat diakses dari beberapa tempat.

### Menambah query dan Reference

**==Reference== membuat query baru yang menunjuk ke hasil query yang sudah ada, sehingga hasil itu dapat dianalisis lebih lanjut.**

> [!note]- Penjelasan
> Analisis berikutnya memerlukan tabel kedua. Pengguna memilih Get data, mencari OData di Choose data source, memilih tabel Suppliers di Navigator, lalu memilih Create. Group by untuk Suppliers kemudian dibuka dari tombol Group by pada tab Transform, dengan nama kolom Suppliers dan operasi Count rows.
>
> Untuk menggabungkan kedua hasil, dokumentasi memakai Reference: klik kanan tabel Customers lalu pilih Reference. Query baru diganti nama menjadi Country/region Analysis, dan opsi Enable load pada query Suppliers dikosongkan agar query tersebut tidak dimuat. Selain Reference, dokumentasi menyebut dua alternatif, yaitu opsi Merge pada tabel Customers atau menduplikasi query.

### Kolom baru dari kolom yang ada

**Kolom baru dapat dihitung dari kolom yang ada lewat tab ==Add column==, misalnya dengan ==Divide (Integer)==.**

> [!note]- Penjelasan
> Pengguna memilih langkah terakhir query serta dua kolom (Customers dan Suppliers), lalu membuka tab Add column, grup From number, Standard, dan Divide (Integer). Hasilnya adalah kolom bernama Integer-division yang dapat diganti nama, misalnya menjadi Ratio.

## Menggabungkan tabel dengan append dan merge

**==Append== menumpuk baris, sedangkan ==merge== menyandingkan kolom berdasarkan nilai yang cocok; keduanya menjawab kebutuhan yang berbeda.**

> [!note]- Penjelasan
> Data dari banyak sumber sering perlu diintegrasikan. Power Query menyediakan dua cara penggabungan yang menjawab dua kebutuhan berbeda: append menumpuk baris, sedangkan merge menyandingkan kolom berdasarkan nilai yang cocok.

### Append

**Append membuat satu tabel dari beberapa tabel dan mencocokkan kolom berdasarkan ==nama header==, bukan posisi kolom.**

> [!note]- Penjelasan
> Append menambahkan isi satu tabel atau lebih ke tabel lain, lalu menggabungkan header kolom sebagai skema tabel baru. Bila header kolom tidak sama, semua header dari semua tabel masuk ke hasil, dan kolom yang tidak dimiliki tabel tertentu berisi null.
>
> Perintah Append queries berada di tab Home pada grup Combine dengan dua opsi. Opsi Append queries menambahkan tabel lain ke query saat ini, sedangkan query tabel yang ditambahkan tidak berubah. Opsi Append queries as new menghasilkan query baru, misalnya Append1, dan kedua query asal tidak berubah.
>
> Append memerlukan minimal dua tabel, dan dialognya memiliki mode Two tables (bawaan) serta Three or more tables. Tabel ditambahkan sesuai urutan pemilihan, dimulai dari Primary table. Pada contoh dokumentasi dengan dua tabel, pengguna memilih Online Sales lalu Append queries di tab Home, sehingga Online Sales menjadi primary table dan Store Sales menjadi tabel yang ditambahkan. Untuk tiga tabel atau lebih, pengguna memilih Append queries as new, memilih opsi Three or more tables, memilih tiap tabel di Available table(s) lalu Add, dan memilih OK setelah daftar Tables to append lengkap.

> [!example] Contoh
> Buatan penulis. Online Sales memiliki 3 baris dengan kolom Date, Product, Units, dan Referrer. Store Sales memiliki 2 baris dengan kolom Product, Date, dan Units dalam urutan yang berbeda. Hasil append berisi 5 baris dan 4 kolom (Date, Product, Units, Referrer). Kolom Date dan Product tetap terisi benar walaupun urutannya berbeda, karena append mencocokkan nama header. Kolom Referrer bernilai null pada 2 baris yang berasal dari Store Sales, karena tabel itu tidak memiliki kolom tersebut.

### Merge

**Merge menggabungkan dua tabel berdasarkan nilai yang cocok pada kolom kunci, sehingga ==posisi tabel== kiri dan kanan menentukan hasilnya.**

> [!note]- Penjelasan
> Perintah Merge queries berada di tab Home pada grup Combine. Merge queries memakai query terpilih sebagai left table, sedangkan Merge queries as new membuka dialog tanpa tabel terpilih. Left table for merge adalah pilihan pertama dari atas, dan Right table for merge adalah pilihan kedua; posisi ini menentukan arti setiap join kind.
>
> Langkah berikutnya adalah memilih kolom kunci pada kedua tabel, dan dialog menampilkan estimasi jumlah kecocokan di bagian bawah. Nama kolom kunci tidak harus sama, tetapi tipe datanya harus sama agar hasil merge benar. Untuk join multikolom, pengguna menahan Ctrl saat memilih kolom; urutan pemilihan ditampilkan sebagai angka kecil mulai dari 1, dan urutan itu harus sama di kedua tabel. Ikon bola lampu di sudut kanan atas dialog dapat menyarankan pemetaan pasangan kolom, tetapi saran itu hanya mencakup pasangan kolom, bukan join kind atau fuzzy matching.
>
> Setelah pengguna memilih OK, tabel dasar memuat semua kolom left table ditambah satu kolom yang bernama sama dengan right table. Kolom baru ini berisi tabel, dan isinya dapat di-expand menjadi kolom biasa atau di-aggregate (diringkas). Power Query Online saat ini hanya menyediakan operasi expand, sedangkan opsi aggregate belum tersedia.

> [!warning] Miskonsepsi umum
> Anggapan yang keliru: kolom kunci merge harus memiliki nama yang sama di kedua tabel. Yang benar, nama kolom boleh berbeda; syarat yang menentukan kebenaran hasil adalah tipe data kedua kolom harus sama.

### Join kind

**==Join kind== menentukan baris mana yang masuk ke hasil merge, dan Power Query menyediakan enam pilihan.**

| Join kind | Baris pada hasil |
|---|---|
| Left outer | Semua baris tabel kiri dan baris tabel kanan yang cocok |
| Right outer | Semua baris tabel kanan dan baris tabel kiri yang cocok |
| Full outer | Semua baris dari kedua tabel |
| Inner | Hanya baris yang cocok dari kedua tabel |
| Left anti | Hanya baris dari tabel kiri |
| Right anti | Hanya baris dari tabel kanan |

> [!note]- Penjelasan
> Tabel memperlihatkan bahwa outer join mempertahankan baris tanpa pasangan, inner join membuangnya, dan anti join justru hanya menampilkan baris dari satu sisi. Oleh karena itu, pilihan join kind harus mengikuti pertanyaan analisis.
>
> Pada contoh editor dari dokumentasi, pengguna membuka query Country/region Analysis, memilih Merge queries di tab Home, memilih Suppliers sebagai Right table for merge, memilih Country/region di kedua tabel, dan memilih join kind Inner. Setelah merge, ikon di samping kolom Suppliers membuka menu expand. Hasil contoh tersebut berupa tabel 12 baris, dan kolom Suppliers.1 diganti nama dengan klik ganda pada nama kolom.

> [!example] Contoh
> Buatan penulis. Tabel kiri Sales memiliki 5 baris dengan CountryID 1, 2, 2, 3, dan 5. Tabel kanan Countries memiliki 4 baris dengan CountryID unik 1, 2, 3, dan 4. Nilai 1, 2, dan 3 cocok, sedangkan CountryID 5 tidak ada di Countries dan CountryID 4 tidak ada di Sales.
>
> Hasilnya sebagai berikut. Inner menghasilkan 4 baris, yaitu empat penjualan yang negaranya cocok. Left outer menghasilkan 5 baris, yaitu semua penjualan dengan informasi negara kosong untuk CountryID 5. Right outer menghasilkan 5 baris, yaitu empat baris yang cocok ditambah satu baris Countries dengan CountryID 4. Full outer menghasilkan 6 baris, yaitu empat baris yang cocok ditambah satu baris tanpa pasangan dari masing-masing sisi. Left anti dan Right anti masing-masing menghasilkan 1 baris, yaitu CountryID 5 dari Sales dan CountryID 4 dari Countries.
>
> Tafsirnya, Left anti berguna untuk menemukan transaksi yang kodenya tidak terdaftar di tabel acuan.

### Fuzzy matching

**==Fuzzy matching== mencocokkan nilai kunci yang tidak persis sama, tetapi hanya didukung untuk merge pada kolom teks.**

> [!tip]- Turunan
> Fuzzy matching adalah varian merge untuk nilai kunci yang tidak ditulis persis sama. Fitur ini diaktifkan dengan kotak centang Use fuzzy matching to perform the merge pada dialog Merge, dan opsi lanjutannya tersedia di Fuzzy matching options.

## Profil data dan kualitas kolom

**==Data profiling== membantu memahami isi data lewat tiga alat: Column quality, Column distribution, dan Column profile.**

> [!abstract]- Prasyarat
> Profiling dijalankan pada query yang sudah terbentuk, sehingga pembaca perlu memahami lebih dahulu bagian Applied steps dan bahasa M serta Editor Power Query pada materi ini.

> [!note]- Penjelasan
> Setelah query terbentuk, pengguna perlu memahami isi datanya, misalnya distribusi nilai dan kualitas kolom. Fitur ini dapat diaktifkan atau dinonaktifkan kapan saja. Di Power Query Desktop, pengguna membuka tab View pada ribbon lalu mencentang opsi di grup Data preview. Di Power Query Online, pengguna memilih Data view lalu mengaktifkan opsi pada daftar dropdown.
>
> Secara bawaan, profiling hanya memakai 1.000 baris pertama data. Untuk memakai seluruh data, pengguna memilih pesan Column profiling based on top 1000 rows di kiri bawah editor, sehingga pesan itu berubah menjadi Column profiling based on entire data set.

> [!warning] Miskonsepsi umum
> Anggapan yang keliru: Column quality yang menunjukkan 100% Valid berarti seluruh kolom bebas error. Yang benar, secara bawaan angka itu hanya dihitung dari 1.000 baris pertama, sehingga error pada baris setelahnya belum terlihat sampai profiling diubah ke seluruh data.

### Column quality

**==Column quality== memberi label setiap nilai ke dalam lima kategori: Valid, Error, Empty, Unknown, dan Unexpected error.**

> [!note]- Penjelasan
> Kategori diberi warna: Valid (hijau), Error (merah), Empty (abu-abu tua), Unknown (hijau putus-putus), dan Unexpected error (merah putus-putus). Kategori Unknown berarti ada error pada kolom, sehingga kualitas data sisanya tidak diketahui. Indikator ini tampil sebagai diagram batang kecil di bawah nama kolom beserta persentase tiap kategori. Pengguna dapat mengarahkan kursor ke kolom untuk melihat distribusi angkanya dan memilih tombol elipsis (...) untuk aksi cepat.

> [!example] Contoh
> Buatan penulis. Kolom Amount pada 40 baris berisi 34 nilai valid, 4 error, dan 2 kosong. Column quality akan menampilkan Valid 85%, Error 10%, dan Empty 5%. Bagian Error sebesar 10% menandakan empat nilai yang perlu diperiksa sebelum query dimuat.

### Column distribution

**==Column distribution== menampilkan frekuensi dan sebaran nilai kolom, dengan nilai berfrekuensi tertinggi di urutan pertama.**

> [!note]- Penjelasan
> Visual ini memakai dua ukuran yang mudah tertukar. Distinct adalah jumlah nilai berbeda dalam kolom, sedangkan unique adalah nilai yang hanya muncul satu kali.

> [!example] Contoh
> Buatan penulis. Kolom City berisi tujuh nilai: Jakarta, Jakarta, Bandung, Surabaya, Surabaya, Surabaya, dan Medan. Nilai berbeda ada empat (Jakarta, Bandung, Surabaya, Medan), sehingga distinct bernilai 4. Nilai yang hanya muncul sekali adalah Bandung dan Medan, sehingga unique bernilai 2. Visual distribusinya dimulai dari Surabaya, karena nilai itu paling sering muncul.

### Column profile

**==Column profile== memberi tampilan paling dalam: grafik distribusi nilai ditambah column statistics di bawah area pratinjau data.**

> [!note]- Penjelasan
> Tiga interaksi tersedia pada alat ini.
>
> - **Filter by value.** Pengguna mengarahkan kursor ke batang pada grafik distribusi nilai, lalu klik kanan untuk melihat transformasi yang tersedia bagi nilai itu.
> - **Copy data.** Elipsis (...) di kanan atas bagian column statistics atau value distribution membuka menu Copy untuk menyalin data ke clipboard.
> - **Group by value.** Elipsis di kanan atas grafik distribusi nilai juga menyediakan Group by, misalnya untuk mengelompokkan nama produk menurut panjang teks.
