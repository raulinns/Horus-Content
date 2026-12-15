---
title: Power BI
mode: mendalam
layout: berlapis
---

## Komponen Power BI

**==Power BI== adalah platform analitik bisnis Microsoft yang mengubah data menjadi wawasan yang dapat ditindaklanjuti, dan kontennya tidak perlu dimigrasikan ke Fabric.**

> [!note]- Penjelasan
> Data yang sudah dibersihkan belum memberi manfaat sebelum orang dapat membacanya sebagai informasi untuk mengambil keputusan. Power BI menjawab kebutuhan itu. Platform ini merupakan komponen inti Microsoft Fabric, tetapi report, dashboard, dan layanan Power BI sendiri hanya ada di Power BI. Karena itu, pengguna yang sudah memakai Power BI tidak perlu memigrasikan konten dan workspace ke Fabric, dan mereka tetap masuk dengan akun Power BI atau Microsoft 365 yang sudah ada.

### Desktop, service, dan mobile

**Power BI terdiri atas ==Power BI Desktop== untuk membangun report, ==Power BI service== untuk menerbitkan dan berkolaborasi, serta Power BI Mobile untuk melihat report di perangkat bergerak.**

| Komponen | Kebutuhan yang dilayani | Kemampuan utama |
|---|---|---|
| Power BI Desktop | Membuat report dan model data | Terhubung ke lebih dari 100 sumber data, transformasi dengan Power Query Editor, pemodelan dengan DAX, calculated column, dan relasi |
| Power BI service | Berbagi dan berkolaborasi | Workspace untuk kolaborasi tim, app untuk mendistribusikan dashboard dan report, dataflow untuk persiapan data yang dapat dipakai ulang |
| Power BI Mobile | Melihat report di perangkat bergerak | Tampilan yang dioptimalkan untuk ponsel dan tablet |

> [!note]- Penjelasan
> Power BI terdiri atas dua komponen utama yang perannya berbeda. Power BI Desktop adalah aplikasi Windows untuk mengembangkan report, sedangkan Power BI service adalah platform cloud untuk menerbitkan, berbagi, dan berkolaborasi. Desktop paling sesuai untuk pemodelan data dan pembuatan report karena memiliki perangkat pemodelan dan desain yang lengkap, sementara service ideal untuk berbagi dengan tim. Komponen ketiga, aplikasi Power BI Mobile, dipakai untuk melihat report di ponsel dan tablet.
>
> Tabel tersebut menunjukkan pola pembagian kerja yang konsisten: pekerjaan membangun dilakukan di Desktop, sedangkan pekerjaan mengoperasikan dan membagikan dilakukan di service. Cara kerja Power Query Editor dibahas lebih rinci pada materi [Power Query](power-query.md). Di sisi service, operasi harian juga tersedia: schedule refresh, langganan email, alert, Q&A, penyematan (embed), dan ekspor data. Keamanan di service diterapkan melalui RLS (row-level security), sensitivity label, usage metrics, dan audit log.

> [!warning] Miskonsepsi umum
> Anggapan yang keliru: karena Power BI kini menjadi bagian Microsoft Fabric, konten Power BI harus dipindahkan dahulu ke Fabric dan pengguna memerlukan akun baru. Pernyataan yang benar: konten dan workspace Power BI tidak perlu dimigrasikan, dan pengguna tetap masuk dengan akun Power BI atau Microsoft 365 yang ada.

### Alur kerja Power BI

**Alur kerja Power BI berjalan dalam ==tujuh langkah== berurutan, dari memulai sampai mengelola dan mengamankan, karena setiap langkah memakai hasil langkah sebelumnya.**

1. Memulai: mengunduh Power BI Desktop atau memakai Power BI service di browser.
2. Menghubungkan dan menyiapkan data.
3. Membuat model: membuat relasi, menambahkan kalkulasi, dan menggabungkan sumber data.
4. Membangun report dan dashboard.
5. Menjelajah dan menganalisis data.
6. Berbagi dengan menerbitkan (publish) ke Power BI service, lalu berkolaborasi dengan tim.
7. Mengelola dan mengamankan: mengatur akses, menetapkan peran keamanan, dan memantau penggunaan.

> [!note]- Penjelasan
> Pembagian peran tersebut tampak jelas dalam alur kerja Power BI. Langkah ketiga menjadi pokok bahasan bagian model data star schema dan DAX, langkah keenam bergantung pada refresh agar data yang dibagikan tetap terbaru, dan langkah ketujuh diwujudkan antara lain dengan row-level security. Ketiga langkah itu dibahas berurutan pada bagian berikutnya.

### Fitur khusus

**Selain report dan dashboard, ==paginated report== dan ==Power BI Report Server== melayani kebutuhan khusus, yaitu laporan cetak terstruktur dan report yang tetap on-premises.**

> [!note]- Penjelasan
> Selain report dan dashboard, ekosistem Power BI menyediakan dua alat untuk kebutuhan khusus. Paginated report dipakai untuk laporan terstruktur yang dapat dicetak, misalnya faktur, dan dibuat dengan Power BI Report Builder. Power BI Report Server memungkinkan report tetap berada on-premises, dengan opsi pindah ke cloud di kemudian hari.

## Model data star schema

**Semantic model yang optimal dari segi kinerja dan kemudahan penggunaan dirancang dengan ==star schema==, dan data sumbernya ditransformasi dengan ==Power Query==.**

> [!note]- Penjelasan
> Langkah pemodelan menentukan apakah report kelak cepat dan mudah dipakai. Panduan Microsoft yang menjadi dasar bagian ini ditujukan bagi pemodel data Power BI Desktop dan membahas desain star schema untuk semantic model yang optimal dari segi kinerja dan kemudahan penggunaan. Semantic model Power BI bergantung pada Power Query untuk mengimpor atau terhubung ke data, sehingga data sumber harus ditransformasi dengan Power Query. Untuk volume data besar atau konsep lanjut seperti slowly changing dimension, Microsoft menyarankan membangun data warehouse dan proses ETL terlebih dahulu, lalu menghubungkan semantic model ke warehouse tersebut.

### Dimension table dan fact table

**Star schema mengklasifikasikan setiap tabel model sebagai ==dimension table== untuk entitas bisnis atau ==fact table== untuk observasi atau peristiwa.**

> [!note]- Penjelasan
> Dimension table menggambarkan entitas bisnis, yaitu produk, orang, tempat, bahkan waktu, dan memuat kolom kunci unik serta kolom lain untuk penyaringan dan pengelompokan. Dimension table yang paling konsisten ditemukan dalam star schema adalah date dimension table.
>
> Fact table, sebaliknya, menyimpan observasi atau peristiwa. Tabel ini memuat kolom kunci dimension yang berelasi ke dimension table serta kolom ukuran numerik. Kolom kunci dimension menentukan dimensionality (jumlah dimensi) fact table, sedangkan nilai kuncinya menentukan granularity (tingkat rincian satu baris). Perbedaan ukuran pun mengikuti peran tersebut: dimension table umumnya berisi relatif sedikit baris, sedangkan fact table dapat berisi banyak baris dan terus bertambah.

> [!example] Contoh
> Diadaptasi dari sumber. Sebuah fact table target penjualan memiliki dua kolom kunci dimension, yaitu `Date` dan `ProductKey`, sehingga tabel itu berdimensi dua. Granularity baru dapat ditentukan setelah nilai kuncinya dilihat: karena nilai `Date` selalu hari pertama setiap bulan, satu baris mewakili satu produk pada satu bulan, sehingga granularity-nya adalah tingkat bulan-produk. Perhitungan penulis: untuk 5 produk selama 12 bulan, tabel ini berisi 60 baris. Tafsirnya, dua tabel dengan kolom kunci yang sama dapat memiliki granularity berbeda bila nilai kuncinya berbeda.

### Normalization dan denormalization

**==Normalization== menyimpan data tanpa pengulangan, sedangkan data ekspor biasanya terdenormalisasi sehingga Power Query membentuknya menjadi beberapa tabel ternormalisasi.**

> [!note]- Penjelasan
> Klasifikasi tabel berkaitan erat dengan cara data disimpan. Normalization adalah penyimpanan data yang mengurangi pengulangan; tabel sales dianggap ternormalisasi jika hanya menyimpan kunci, misalnya product key, bukan rincian produknya. Data dari berkas ekspor atau ekstrak biasanya terdenormalisasi, sehingga Power Query dipakai untuk membentuknya menjadi beberapa tabel ternormalisasi.

### Mengapa star schema cocok untuk Power BI

**Star schema cocok karena setiap visual menyaring, mengelompokkan, dan meringkas data: ==dimension table== melayani penyaringan dan pengelompokan, sedangkan ==fact table== melayani peringkasan.**

> [!note]- Penjelasan
> Setiap visual report menghasilkan query ke semantic model, dan query itu umumnya menyaring, mengelompokkan, dan meringkas data. Star schema memenuhi ketiga kebutuhan tersebut secara langsung.
>
> Tipe tabel dalam Power BI tidak ditetapkan lewat properti tabel, melainkan ditentukan oleh relasi model. Pada relasi one-to-many, sisi "one" selalu dimension table dan sisi "many" selalu fact table. Konsekuensinya, satu tabel sebaiknya tidak mencampur tipe dimension dan fact, dan fact table harus selalu dimuat pada grain yang konsisten.

### Measure

**Kolom angka fact table diringkas dengan ==explicit measure== berumus DAX atau ==implicit measure== oleh visual, dan explicit measure wajib untuk MDX serta kolom yang tidak boleh dijumlahkan.**

> [!note]- Penjelasan
> Kolom angka pada fact table baru bermakna setelah diringkas, dan Power BI menyediakan dua cara untuk meringkasnya. Explicit measure dibuat secara eksplisit dengan rumus DAX yang melakukan peringkasan, misalnya dengan `SUM`, `MIN`, `MAX`, atau `AVERAGE`; nilainya dihitung saat query dan tidak pernah disimpan di model. Implicit measure adalah kolom yang dapat diringkas langsung oleh visual report atau Q&A tanpa perlu membuat measure. Di Data pane, explicit measure ditandai ikon kalkulator, sedangkan implicit measure ditandai simbol sigma ($\Sigma$).
>
> Implicit measure praktis, tetapi ada keadaan yang mewajibkan explicit measure. Explicit measure wajib ada bila penulis report memakai MDX, termasuk Analyze in Excel karena PivotTable mengirim query MDX, atau memakai MDX query designer untuk paginated report. Explicit measure juga diperlukan untuk mengendalikan cara suatu kolom diringkas. Kolom seperti Unit Price tidak boleh dijumlahkan, sehingga pemodel dapat menyembunyikan kolomnya dan membuat measure untuk fungsi agregasi yang tepat, yaitu min, max, dan average.

> [!example] Contoh
> Buatan penulis. Tiga baris penjualan memiliki Unit Price 10, 12, dan 14. Jika kolom itu dijumlahkan, hasilnya 36, padahal tidak ada barang yang berharga 36 per unit. Measure yang tepat memberi rata-rata 12, minimum 10, dan maksimum 14. Tafsirnya, harga per unit adalah tarif, bukan kuantitas, sehingga hanya min, max, dan average yang bermakna.

### Surrogate key

**Bila dimension table tidak memiliki kolom unik tunggal, ==surrogate key== berupa pengenal unik tambahan memungkinkan relasi one-to-many yang memerlukan kunci unik.**

> [!note]- Penjelasan
> Relasi semantic model memerlukan kunci yang unik. Relasi tersebut didasarkan pada satu kolom unik di satu tabel yang meneruskan filter ke satu kolom di tabel lain. Surrogate key adalah pengenal unik yang ditambahkan ke tabel untuk mendukung star schema dan tidak didefinisikan atau disimpan di data sumber. Caranya adalah menambahkan index column di Power Query, menggabungkan (merge) query itu dengan query sisi "many" agar kolom index ikut terbawa, lalu membuat relasi one-to-many setelah kedua tabel dimuat.

## Variasi dimensi

**Variasi dimension dan fact table masing-masing menjawab satu masalah desain, tetapi tetap ==mempertahankan pemisahan== peran dimension dan fact.**

| Variasi | Masalah yang dijawab | Bentuk solusi di Power BI |
|---|---|---|
| Snowflake dimension | Satu entitas tersimpan di beberapa tabel ternormalisasi | Umumnya disatukan menjadi satu tabel model |
| Slowly changing dimension | Anggota dimension berubah seiring waktu | Type 1 lewat refresh; Type 2 dimuat dari data warehouse |
| Role-playing dimension | Satu dimension menyaring fakta dengan beberapa peran | Satu dimension table per peran |
| Junk dimension | Banyak dimension kecil berisi sedikit nilai | Satu tabel Cartesian product dengan surrogate key |
| Degenerate dimension | Atribut penyaring tanpa atribut pendamping | Kolom di fact table |
| Factless fact table | Peristiwa tanpa ukuran atau relasi many-to-many | Tabel kunci saja, termasuk bridging table |

> [!note]- Penjelasan
> Star schema dasar tidak selalu cocok dengan bentuk data sumber atau kebutuhan analisis. Karena itu, ada beberapa variasi dimension dan fact table yang masing-masing menjawab satu masalah desain. Tabel tersebut menunjukkan bahwa setiap variasi tetap mempertahankan pemisahan peran dimension dan fact; yang berubah hanya cara tabel disusun agar model tetap kecil dan mudah dipakai.

### Snowflake dimension

**==Snowflake dimension== memecah satu entitas bisnis menjadi beberapa tabel ternormalisasi, dan umumnya manfaat satu tabel terdenormalisasi melebihi manfaat banyak tabel.**

> [!note]- Penjelasan
> Snowflake dimension adalah sekumpulan tabel ternormalisasi untuk satu entitas bisnis, misalnya produk yang dipecah menjadi `DimProductCategory`, `DimProductSubcategory`, dan `DimProduct`. Di Power BI Desktop, desain snowflake dapat ditiru apa adanya atau disatukan menjadi satu tabel model terdenormalisasi, dan umumnya manfaat satu tabel melebihi manfaat banyak tabel.
>
> Alasannya terletak pada akibat meniru snowflake. Power BI harus memuat lebih banyak tabel, rantai propagasi filter menjadi lebih panjang, dan Data pane menjadi lebih ramai. Selain itu, hierarki yang berisi kolom dari lebih dari satu tabel tidak dapat dibuat. Bila snowflake disatukan menjadi satu tabel, hierarki dari grain tertinggi sampai terendah dapat dibuat, tetapi penyimpanan data redundan dapat menambah ukuran model, terutama untuk dimension table yang besar.

### Slowly changing dimension

**==Slowly changing dimension== (SCD) mengelola perubahan anggota dimension: ==Type 1== menimpa nilai lama dengan nilai terbaru, sedangkan ==Type 2== menyimpan versi anggota.**

> [!note]- Penjelasan
> Anggota dimension dapat berubah seiring waktu, dan SCD adalah cara mengelola perubahan itu. Contohnya adalah dimension pelanggan yang email dan nomor teleponnya jarang berubah. Atribut yang sering berubah, seperti harga pasar saham, berbeda perlakuannya karena umumnya disimpan sebagai measure di fact table.
>
> SCD Type 1 selalu mencerminkan nilai terbaru dengan menimpa data dimension saat perubahan terdeteksi. Refresh non-incremental pada dimension table model Power BI menghasilkan perilaku SCD Type 1, karena setiap refresh memuat ulang nilai terbaru.

> [!tip]- Turunan
> SCD Type 2 mendukung versi anggota dimension. Akibatnya, tabel memerlukan surrogate key, kolom `StartDate` dan `EndDate`, dan mungkin kolom flag seperti `IsCurrent`; versi yang berlaku saat ini dapat ditandai dengan `EndDate` kosong atau 12/31/9999. Dimension table semacam ini perlu kolom untuk menyaring anggota dan kolom lain untuk menyaring versi tertentu, dengan deskripsi versi yang tidak ambigu serta hierarki untuk drill down ke tingkat versi.
>
> Pembuatan versi tersebut tidak dapat dilakukan oleh Power BI sendiri. Semantic model Power BI memakai Power Query sehingga tidak dapat menghasilkan SCD Type 2, tetapi dapat memuat tabel SCD Type 2 yang sudah dimuat sebelumnya di sistem perantara seperti data warehouse.

> [!example] Contoh
> Diadaptasi dari sumber. Seorang tenaga penjual pindah dari satu wilayah penjualan ke wilayah lain. Agar penjualan lamanya tetap tercatat pada wilayah lama, dimension table membuat versi baru untuk tenaga penjual itu, misalnya `David Campbell (12/15/2008-06/26/2019)` dan `David Campbell (06/27/2019-Current)`. Karena employee ID sebagai business key kini muncul dua kali, tabel memerlukan surrogate key. Tafsirnya, SCD Type 2 menjaga analisis historis tetap benar walaupun data anggota berubah.

### Role-playing dimension

**==Role-playing dimension== adalah satu dimension yang menyaring fakta dengan peran berbeda, dan solusi umumnya adalah satu dimension table per peran dengan satu relasi aktif.**

> [!note]- Penjelasan
> Contoh role-playing dimension adalah tabel tanggal yang dipakai untuk tanggal pesanan, tanggal pengiriman, dan tanggal pengantaran. Masalahnya, antara dua tabel model hanya boleh ada satu relasi aktif, sehingga relasi lain harus nonaktif. Relasi nonaktif hanya dapat dipakai lewat fungsi DAX `USERELATIONSHIP`, sehingga pemodel harus membuat measure tambahan untuk setiap peran tanggal. Selain itu, dengan satu relasi aktif, visual tidak dapat menyaring fakta dengan beberapa jenis tanggal sekaligus.
>
> Solusi umumnya adalah membuat satu dimension table per peran, misalnya Date, Ship Date, dan Delivery Date, sebagai referencing query Power Query atau calculated table DAX, masing-masing dengan satu relasi aktif. Harga solusi ini adalah duplikasi tabel tanggal yang menambah ukuran model, tetapi hal itu jarang menjadi masalah karena dimension table relatif kecil. Kolom pada setiap tabel peran sebaiknya diberi nama yang menjelaskan diri, misalnya Ship Year, dan deskripsi tabel dipakai untuk menjelaskan propagasi filter melalui tooltip Data pane.

> [!example] Contoh
> Buatan penulis. Tabel tanggal yang mencakup 2011 sampai 2013 berisi $365 + 366 + 365 = 1.096$ baris, karena 2012 adalah tahun kabisat. Tiga tabel peran (Date, Ship Date, Delivery Date) berisi total $3 \times 1.096 = 3.288$ baris. Tafsirnya, tambahan beberapa ribu baris itu kecil dibandingkan fact table yang dapat berisi banyak baris dan terus bertambah.

### Junk dimension

**==Junk dimension== menggabungkan banyak dimension kecil menjadi satu tabel Cartesian product dengan surrogate key, sehingga ukuran model dan kerumitan Data pane berkurang.**

> [!note]- Penjelasan
> Model dapat memiliki banyak dimension kecil yang masing-masing hanya berisi sedikit atribut dengan sedikit nilai, misalnya status pesanan atau kelompok umur. Junk dimension menggabungkan dimension kecil tersebut menjadi satu dimension untuk mengurangi ukuran model dan kerumitan Data pane. Junk dimension umumnya merupakan Cartesian product semua anggota atribut dengan surrogate key; di Power Query tabel ini dibuat lewat full outer join, lalu diberi index column. Query junk dimension kemudian perlu di-merge dengan query fact agar kolom index terbawa untuk relasi one-to-many.

> [!example] Contoh
> Buatan penulis. Status pesanan memiliki 3 nilai (Open, Shipped, Cancelled) dan kelompok umur memiliki 4 nilai. Cartesian product keduanya menghasilkan $3 \times 4 = 12$ baris, masing-masing dengan surrogate key 1 sampai 12. Tafsirnya, dua tabel kecil diganti satu tabel berisi 12 baris, dan fact table cukup menyimpan satu kunci untuk kedua atribut.

### Degenerate dimension

**==Degenerate dimension== adalah atribut fact table yang diperlukan untuk penyaringan, misalnya nomor pesanan penjualan, dan cukup ditambahkan sebagai kolom di fact table.**

> [!note]- Penjelasan
> Sebagian atribut yang diperlukan untuk penyaringan tidak memiliki atribut pendamping. Kolom nomor pesanan cukup ditambahkan ke fact table, karena tabel terpisah yang hanya berisi satu kolom hanya menambah ukuran model; keputusan ini merupakan pengecualian dari aturan tidak mencampur tipe tabel. Namun, jika nomor pesanan dan nomor baris pesanan sama-sama diperlukan untuk penyaringan, membuat tabel degenerate dimension adalah desain yang baik.

### Factless fact table

**==Factless fact table== hanya berisi kunci dimension tanpa kolom ukuran, dan praktik terbaik memakainya sebagai ==bridging table== untuk relasi many-to-many.**

> [!note]- Penjelasan
> Variasi terakhir berlaku pada sisi fact. Factless fact table tidak memiliki kolom ukuran dan hanya berisi kunci dimension. Tabel ini dapat menyimpan observasi, misalnya pelanggan yang masuk ke situs pada waktu tertentu, lalu dianalisis dengan measure yang menghitung jumlah barisnya. Penggunaan yang lebih penting adalah menyimpan relasi antar-dimension sebagai bridging table untuk relasi many-to-many, misalnya tabel dua kolom yang berisi salesperson key dan region key. Pendekatan bridging table dianggap praktik terbaik untuk menghubungkan dua dimension dalam relasi many-to-many.

## DAX dan measure

**==DAX== adalah kumpulan fungsi, operator, dan konstanta dalam rumus yang menghitung satu nilai atau lebih, dan dibangun di atas tiga konsep: syntax, functions, dan ==context==.**

> [!note]- Penjelasan
> Model yang tersusun baik baru menghasilkan analisis setelah diberi perhitungan. DAX (Data Analysis Expressions) dipakai di Power BI Desktop untuk menyelesaikan perhitungan dasar dan analisis data. DAX membantu membuat informasi baru dari data yang sudah ada di model. Report memang dapat dibuat tanpa DAX, tetapi analisis seperti persentase pertumbuhan per kategori produk atau pertumbuhan year-over-year memerlukan rumus DAX. Pemahaman DAX dibangun di atas tiga konsep dasar, yaitu syntax, functions, dan context.

### Syntax

**Rumus measure dimulai dengan ==nama measure== dan tanda sama dengan, lalu fungsi dengan argumen berupa ==referensi kolom== yang diawali nama tabel.**

Rumus measure yang paling sederhana menjumlahkan satu kolom:

```dax
Total Sales = SUM(Sales[SalesAmount])
```

> [!note]- Penjelasan
> Rumus ini terdiri atas nama measure (`Total Sales`), tanda sama dengan yang menandai awal rumus, fungsi `SUM`, tanda kurung yang mengapit argumen, dan referensi kolom `Sales[SalesAmount]`. Measure ini tampak sama dengan menaruh kolom SalesAmount langsung ke report, tetapi membuatnya tetap berguna karena measure tersebut dapat dipakai sebagai argumen dalam rumus lain.
>
> Penulisan referensi kolom mengikuti beberapa aturan. Nama kolom yang didahului nama tabel, seperti `Sales[SalesAmount]`, disebut fully qualified column name, dan praktik yang baik adalah selalu menyertakan nama tabel dalam rumus measure. Nama kolom selalu diapit tanda kurung siku `[]`, sedangkan nama tabel yang mengandung spasi, kata kunci terlarang, atau karakter yang tidak diizinkan harus diapit tanda kutip tunggal. Perlu diingat pula bahwa Power Query Editor peka huruf besar-kecil (case sensitive), sedangkan DAX dan mesin Analysis Services tidak peka huruf besar-kecil setelah data dimuat.
>
> Measure dibuat di Power BI Desktop melalui langkah berikut:
>
> 1. Di Report view, klik kanan tabel Sales pada field list, lalu pilih New Measure.
> 2. Di formula bar, ganti nama `Measure` dengan nama measure yang diinginkan.
> 3. Ketik rumus dengan bantuan saran (suggestions) dari DAX editor.
> 4. Validasi rumus dengan tombol centang atau Enter; tombol centang memvalidasi dan memasukkan measure ke model.
>
> Dokumentasi Microsoft memberi contoh measure yang lebih kompleks dengan langkah tersebut, seperti berikut.

```dax
Previous Quarter Sales = CALCULATE(SUM(Sales[SalesAmount]), PREVIOUSQUARTER(Calendar[DateKey]))
```

> [!tip]- Turunan
> Fungsi `CALCULATE` memiliki sedikitnya dua argumen, yaitu ekspresi yang dievaluasi dan filter. Di sini ekspresinya adalah `SUM(Sales[SalesAmount])`, sedangkan filternya adalah `PREVIOUSQUARTER`, fungsi time intelligence yang menerima kolom berisi rentang tanggal yang berkesinambungan. Fungsi yang ditulis di dalam fungsi lain seperti ini disebut fungsi bersarang. Rumus DAX dapat berisi hingga 64 fungsi bersarang, tetapi rumus seperti itu sulit dibuat, sulit di-debug, dan kemungkinan lambat.

> [!example] Contoh
> Diadaptasi dari sumber. Model contoh hanya berisi penjualan sejak 1 Januari 2011. Bila report disaring pada tahun 2011 kuartal 1, measure `Previous Quarter Sales` mencari penjualan kuartal 4 tahun 2010. Karena kuartal itu tidak memiliki data, measure tidak menampilkan data. Tafsirnya, hasil kosong di sini bukan kesalahan rumus, melainkan tidak adanya data pada periode yang dirujuk.

### Functions

**Fungsi DAX adalah rumus siap pakai yang selalu merujuk ==kolom atau tabel lengkap==, bukan sel atau rentang sel seperti VLOOKUP di Excel.**

> [!note]- Penjelasan
> Kategori fungsi DAX meliputi Date and Time, Time Intelligence, Information, Logical, Mathematical, Statistical, Text, Parent/Child, dan fungsi lain. Beberapa fungsi DAX mengembalikan tabel yang tidak ditampilkan, tetapi menjadi masukan bagi fungsi lain.

> [!warning] Miskonsepsi umum
> Anggapan yang keliru: DAX bekerja seperti rumus Excel, sehingga satu rumus merujuk ke sel atau rentang sel tertentu. Pernyataan yang benar: fungsi DAX selalu merujuk kolom atau tabel lengkap, dan nilai yang dipakai ditentukan oleh context saat rumus dievaluasi.

### Context

**==Context== menentukan baris mana yang dihitung rumus: ==row context== adalah baris saat ini, dan ==filter context== adalah filter tambahan atas row context, bukan penggantinya.**

> [!note]- Penjelasan
> Dalam DAX terdapat dua jenis context, yaitu row context dan filter context. Row context dapat dipahami sebagai baris saat ini. Filter context adalah satu atau beberapa filter yang diterapkan dalam perhitungan untuk menentukan hasil, dan filter context berlaku sebagai tambahan atas row context, bukan penggantinya.
>
> Filter context terbentuk saat bidang seperti Year dan Region ditambahkan ke visual. Itulah sebabnya measure Total Sales, ketika ditambahkan ke report, menjumlahkan penjualan untuk setiap kombinasi bidang lain yang disertakan, misalnya Cell Phones di USA. Filter context juga dapat dibuat di dalam rumus dengan fungsi seperti `ALL`, `RELATED`, `FILTER`, dan `CALCULATE`. Contoh dari dokumentasi adalah measure Store Sales, yang memakai `CALCULATE` untuk mengevaluasi measure `[Total Sales]` dengan filter `Channel[ChannelName]` bernilai Store. Unsur-unsur yang dijelaskan sumber tersebut dapat disusun sebagai berikut.

```dax
Store Sales = CALCULATE([Total Sales], Channel[ChannelName] = "Store")
```

> [!tip]- Turunan
> Rumus ini juga memperlihatkan manfaat measure Total Sales yang dibahas pada bagian syntax: measure itu dipakai ulang sebagai argumen pertama `CALCULATE`.
>
> Rujukan utama untuk mempelajari fungsi DAX lebih lanjut adalah Data Analysis Expressions (DAX) Reference.

> [!example] Contoh
> Buatan penulis. Tabel Sales berisi empat transaksi: Store 120, Online 80, Store 150, dan Online 50. Tanpa filter, `Total Sales` bernilai 120 + 80 + 150 + 50 = 400. `Store Sales` hanya menghitung baris Store, sehingga hasilnya 120 + 150 = 270, atau 67,5% dari total. Tafsirnya, rumus `SUM` yang sama memberi hasil berbeda karena filter context yang dibuat `CALCULATE` membatasi baris yang dijumlahkan.

## Refresh data

**==Refresh== menjaga report dan dashboard tetap terbaru: Power BI meminta data ke sumber, kemungkinan memuatnya ke semantic model, lalu memperbarui visualisasi yang bergantung pada model tersebut.**

> [!note]- Penjelasan
> Model dan measure yang sudah dibagikan hanya berguna bila datanya mutakhir. Refresh memastikan data pada report dan dashboard Power BI tetap terbaru.

### Storage mode menentukan kebutuhan refresh

**Hanya semantic model ==mode Import== yang memerlukan refresh data sumber; mode DirectQuery, Direct Lake, Live connection, dan Push tidak memerlukannya.**

| Mode | Cara memperoleh data | Kebutuhan refresh data |
|---|---|---|
| Import | Menyalin data sumber ke model sebagai salinan point-in-time | Wajib di-refresh untuk mengambil perubahan sumber |
| DirectQuery, Direct Lake, Live connection | Mengquery sumber pada setiap interaksi pengguna | Tidak memerlukan refresh data sumber |
| Push | Tidak memiliki definisi sumber data; data didorong dari layanan eksternal seperti Azure Stream Analytics | Tidak memerlukan refresh data sumber |

> [!note]- Penjelasan
> Kebutuhan refresh bergantung pada mode penyimpanan semantic model. Semantic model dapat berada pada mode Import, DirectQuery, Direct Lake, Live connection, atau Push, dan hanya model Import yang memerlukan refresh data sumber.
>
> Tabel tersebut menunjukkan bahwa model Import adalah satu-satunya mode yang datanya dapat tertinggal dari sumber. Walaupun begitu, mode lain tetap memiliki pembaruan tampilan: tile dashboard pada model DirectQuery di-refresh sekitar setiap jam, dan pembaruan itu dapat dipaksa dengan opsi Refresh now.
>
> Refresh model Import juga memiliki biaya memori. Refresh penuh memerlukan memori dua kali ukuran model, karena salinan model dipertahankan untuk melayani query selama refresh berlangsung. Partial refresh terjadi pada tabel yang memiliki kebijakan incremental refresh, dan pengguna lanjutan dapat me-refresh partisi tertentu lewat XMLA endpoint.

> [!example] Contoh
> Buatan penulis. Model Import berukuran 3 GB memerlukan sekitar $2 \times 3 = 6$ GB memori selama refresh penuh, karena salinan lama tetap melayani query sampai salinan baru selesai dimuat. Tafsirnya, kapasitas harus disiapkan untuk ukuran ganda tersebut, bukan hanya untuk ukuran model.

### Refresh data dan refresh skema

**==Refresh skema== hanya dapat dilakukan di Power BI Desktop, dan perubahan skema sumber dapat membuat ==refresh data== di service gagal sampai semantic model diterbitkan ulang.**

> [!note]- Penjelasan
> Refresh data berbeda dengan refresh skema. Perubahan skema sumber, yaitu kolom baru, kolom yang diganti nama, atau kolom yang dihapus, hanya dapat diterapkan di Power BI Desktop, dan perubahan itu dapat membuat refresh di service gagal. Perbaikannya adalah melakukan schema refresh di Power BI Desktop, lalu menerbitkan ulang semantic model ke service.
>
> Di Power BI Desktop, refresh visual, data, dan skema terjadi bersamaan lewat Home ribbon > Refresh, Home ribbon > Transform data > Close & Apply, atau menu konteks tabel di Data pane (Refresh data). Tombol Refresh pada Home ribbon dan Data pane juga dapat dibuka untuk memilih Refresh Schema and data, Sync schema only, atau Refresh data only. Refresh juga dapat dilakukan pada tingkat tabel individual untuk skema, data, atau keduanya.

> [!warning] Miskonsepsi umum
> Anggapan yang keliru: setelah scheduled refresh selesai, report yang sedang terbuka di browser langsung menampilkan data baru. Pernyataan yang benar: visual pada browser yang terbuka tidak berubah sampai refresh of report visuals dijalankan.

### Refresh di Power BI service dan batasnya

**Frekuensi refresh di service dibatasi kapasitas: ==delapan kali per hari== di kapasitas bersama dan ==48 kali== di Premium, PPU, atau Fabric.**

- Pada kapasitas bersama (shared), semantic model dibatasi delapan scheduled refresh per hari, dan kuota ini direset pukul 12:01 AM waktu lokal. Batas ini berlaku untuk refresh terjadwal dan refresh lewat REST API, sedangkan refresh manual lewat UI (Refresh now) tidak dihitung.
- Pada kapasitas Premium, PPU, atau Fabric, hingga 48 refresh per hari dapat dijadwalkan.
- Refresh data harus selesai kurang dari dua jam di kapasitas bersama; di Premium batas maksimumnya lima jam, dan batas itu dapat dilewati dengan XMLA endpoint.

> [!note]- Penjelasan
> Di service, refresh data dapat dilakukan lewat Scheduled refresh, Refresh now, Power Automate, atau pemrosesan tabel dari SQL Server Management Studio pada Premium. Frekuensinya dibatasi menurut kapasitas, seperti tampak pada daftar di atas.
>
> Refresh yang sering juga memiliki akibat pada query caching. Query caching di kapasitas Premium menjadi tidak valid setelah refresh data, sehingga caching kurang bermanfaat untuk model yang sering di-refresh, misalnya 48 kali per hari.

> [!example] Contoh
> Buatan penulis. Jadwal setiap 12 jam memerlukan $24 \div 12 = 2$ slot per hari dan setiap 3 jam memerlukan $24 \div 3 = 8$ slot, sehingga keduanya muat di kapasitas bersama. Jadwal setiap jam memerlukan 24 slot dan setiap 30 menit memerlukan 48 slot, sehingga keduanya melebihi batas delapan dan baru dapat dijalankan di Premium, PPU, atau Fabric. Tafsirnya, frekuensi refresh adalah keputusan kapasitas, bukan hanya keputusan jadwal.

### OneDrive refresh

**==OneDrive refresh== menyinkronkan semantic model dengan berkas sumber di OneDrive atau SharePoint Online sekitar setiap jam, tanpa menarik data dari sumber data asli.**

> [!note]- Penjelasan
> Model yang dibangun dari berkas di OneDrive atau SharePoint Online mengalami jenis refresh lain. OneDrive refresh menyinkronkan semantic model dan report dengan berkas sumbernya sekitar setiap jam, dan intervalnya tidak dapat dikonfigurasi. OneDrive refresh tidak menarik data dari sumber data asli; ia hanya memperbarui Power BI dengan metadata dan data dari berkas .pbix, .xlsx, atau .csv.
>
> Mekanisme ini berpatokan pada item ID berkas. Menyalin berkas baru untuk menimpa berkas lama membuat item ID baru dan merusak refresh, sehingga cara yang benar adalah mengunggah dan mengganti (upload and replace) berkas. Bila scheduled refresh juga dipakai, jadwal refresh data harus ditempatkan setelah OneDrive refresh.

> [!example] Contoh
> Diadaptasi dari sumber. Sebuah proses memperbarui berkas sumber di OneDrive setiap pukul 1:00 AM, lalu scheduled refresh diatur pukul 2:30 AM. Perhitungan penulis: jeda antara keduanya adalah 90 menit, lebih lama daripada siklus OneDrive refresh yang berlangsung sekitar setiap jam. Tafsirnya, jeda itu memberi waktu agar OneDrive refresh selesai sebelum refresh data dimulai.

### Gateway dan kredensial

**Sumber on-premises yang tidak dapat diakses langsung memerlukan ==gateway== sebelum refresh dapat berjalan, dan Microsoft merekomendasikan enterprise data gateway dibanding personal gateway.**

> [!note]- Penjelasan
> Refresh tidak dapat berjalan bila Power BI tidak dapat menjangkau sumber data. Sumber data on-premises yang tidak dapat diakses langsung memerlukan konfigurasi gateway sebelum refresh terjadwal atau sesuai permintaan dapat dijalankan. Gateway menyimpan data source definition yang memuat endpoint koneksi, mode autentikasi, dan kredensial, dan hanya admin gateway yang dapat menambahkannya. Satu semantic model hanya dapat memakai satu koneksi gateway, sehingga semua data source definition yang diperlukan harus berada pada gateway yang sama. Personal gateway dipasang lewat Install now di bagian Gateway connection, sedangkan kredensialnya dikelola di bagian Data source credentials pada pengaturan semantic model.
>
> Sumber cloud seperti Azure SQL DB tidak memerlukan gateway jika Power BI dapat membuat koneksi jaringan langsung. Untuk sumber apa pun, setiap pengguna hanya memiliki satu set kredensial per sumber data, dan setiap semantic model hanya memiliki satu pemilik; untuk mengubah kredensial model milik orang lain, pengguna harus memilih Take over.

> [!tip]- Turunan
> Dua keterbatasan lain berasal dari query. Query parameter hanya didukung untuk semantic model mode Import dan dikonfigurasi di pengaturan semantic model. Dynamic data source, yaitu sumber yang informasi koneksinya baru diketahui saat query berjalan, umumnya tidak dapat di-refresh di Power BI service. Pengecualiannya antara lain `Web.Contents` dengan opsi `RelativePath` dan `Query`, serta query yang merujuk Power Query parameter.

### Jadwal, notifikasi, dan pemantauan

**Menghubungkan sumber adalah bagian tersulit konfigurasi refresh, sedangkan penyusunan ==jadwal== dan ==notifikasi== kegagalan relatif mudah.**

**Status refresh dipantau lewat ==refresh history==, dan refresh dapat berstatus Completed walaupun membawa peringatan.**

> [!note]- Penjelasan
> Menghubungkan Power BI ke sumber data adalah bagian tersulit dalam mengonfigurasi refresh, sedangkan langkah lain, yaitu menyusun jadwal dan notifikasi, relatif mudah. Jadwal disusun di bagian Refresh pada pengaturan semantic model, dengan hingga delapan slot waktu harian di kapasitas bersama atau 48 slot di Power BI Premium. Langkah klik demi klik untuk menyusun jadwal tidak dibahas di sini; dokumentasi Microsoft menyediakannya dalam panduan Configure scheduled refresh. Refresh sesuai permintaan lewat Refresh now tidak memengaruhi waktu refresh terjadwal berikutnya.
>
> Kegagalan refresh perlu diketahui tepat waktu. Secara default, notifikasi kegagalan dikirim lewat email ke pemilik semantic model, dan penerima tambahan dapat diisi pada kotak Email these contacts when the refresh fails. Penerima tersebut harus memiliki akun di tenant Microsoft Entra, karena pengguna eksternal tidak didukung. Refresh sesuai permintaan dan refresh yang dipicu secara terprogram, misalnya lewat Power Automate, tidak memicu notifikasi email. Selain itu, setelah dua bulan tanpa ada pengguna yang membuka dashboard atau report dari model tersebut, model dianggap tidak aktif dan jadwal refresh dijeda. Jadwal yang dijeda dilanjutkan dengan mengunjungi report atau dashboard dari model itu atau dengan memakai Refresh now.
>
> Status refresh dapat dipantau dari beberapa tempat:
>
> - Daftar semantic model di workspace menandai model yang gagal refresh dengan ikon peringatan.
> - Refresh history menampilkan status keberhasilan atau kegagalan siklus sebelumnya. Power BI otomatis mencoba beberapa kali setelah kegagalan, dan setiap upaya terlihat di halaman ini.
> - Fabric Monitoring Hub menampilkan aktivitas refresh semua semantic model, dan halaman Semantic Model Refresh Detail memuat kapasitas, gateway, waktu mulai dan selesai, serta detail error.
>
> Untuk membaca refresh history dengan benar, perlu diketahui bahwa setiap upaya refresh terdiri atas dua operasi yang berjalan berurutan, yaitu Data (memuat data) dan Query Cache (cache Premium dan/atau tile dashboard). Jika refresh data gagal, refresh query cache tidak dijalankan. Refresh juga dapat berstatus Completed dengan peringatan, misalnya ketika measure DAX merujuk tabel atau fungsi yang tidak valid, sehingga peringatan itu perlu diperiksa di refresh history.

> [!tip]- Turunan
> Ada dua fitur lain yang berkaitan dengan refresh. Automatic page refresh bekerja pada level halaman report dan hanya tersedia untuk sumber data DirectQuery. Pembatalan refresh dapat dilakukan untuk model pada Premium, PPU, atau Power BI Embedded, hanya oleh contributor, member, atau admin workspace, dan hanya untuk mode Import atau Composite. Caranya adalah membuka semantic model yang sedang di-refresh, memilih Cancel refresh, lalu memilih Yes pada jendela pop-up.

> [!warning] Miskonsepsi umum
> Anggapan yang keliru: status Completed berarti semua perhitungan di report sudah benar. Pernyataan yang benar: refresh dapat berstatus Completed dengan peringatan, misalnya karena measure DAX merujuk tabel atau fungsi yang tidak valid, sehingga refresh history tetap perlu diperiksa.

### Praktik terbaik

**Praktik terbaik refresh menjadwalkan siklus pada waktu sepi, mempertimbangkan ==DirectQuery== atau ==incremental refresh== untuk model besar, dan memisahkan gateway menurut mode.**

> [!note]- Penjelasan
> Praktik terbaik refresh mengikuti batas-batas yang sudah dibahas.

- Jadwalkan refresh pada waktu sepi dan sebar siklusnya agar tidak menimbulkan puncak beban.
- Pertimbangkan DirectQuery bila sumber sering berubah, dengan mengingat bahwa DirectQuery memiliki batas pengembalian satu juta baris dan batas waktu respons query 225 detik.
- Jika refresh melebihi dua jam, pertimbangkan Premium; incremental refresh disarankan untuk model yang lebih besar dari 1 GB atau yang refresh-nya berlangsung berjam-jam.
- Terapkan ulang pengaturan privasi pada data source definition setelah publish, karena pengaturan privasi dari Desktop tidak ikut diterbitkan.
- Pakai gateway terpisah untuk model Import dan model DirectQuery atau live connection, agar refresh terjadwal tidak mengganggu kinerja report DirectQuery.

## Row-level security

**==Row-level security== (RLS) membatasi akses data pada tingkat baris dengan filter yang didefinisikan di dalam role, dan hanya berlaku bagi pengguna dengan izin ==Viewer==.**

> [!note]- Penjelasan
> Setelah data dibagikan dan diperbarui, pertanyaan berikutnya adalah siapa boleh melihat baris yang mana. RLS hanya membatasi pengguna dengan izin Viewer dan tidak berlaku bagi peran workspace Admin, Member, atau Contributor, karena ketiga peran itu memiliki izin edit atas semantic model. Sebaliknya, RLS tetap berlaku bagi Viewer walaupun Viewer diberi izin Build, misalnya untuk Analyze in Excel.
>
> RLS hanya didukung untuk koneksi Import dan DirectQuery, dan peran sumber data pada kedua mode itu berbeda. Pada model Import, role keamanan di sumber data tidak dipakai, sehingga RLS harus didefinisikan di Power BI; pada DirectQuery, role keamanan sumber data dipakai. Pada live connection Analysis Services, RLS dikonfigurasi di model Analysis Services, bukan di Power BI, dan opsi keamanannya tidak muncul.

### Alur kerja RLS

**RLS diterapkan dalam ==empat langkah== yang berurutan: definisikan role di Desktop, terbitkan ke service, tambahkan anggota, lalu validasi dengan ==Test as role==.**

1. Definisikan role dan rule dengan ekspresi filter DAX di Power BI Desktop.
2. Terbitkan semantic model dan report ke Power BI service.
3. Tambahkan anggota ke role di Power BI service.
4. Validasi dengan fitur Test as role.

> [!note]- Penjelasan
> RLS diterapkan dalam empat langkah yang berpindah antara Desktop dan service. Urutan ini tidak dapat dibalik, karena pengguna tidak dapat ditetapkan ke role di Power BI Desktop, dan pengelolaan keamanan di service hanya dapat dilakukan pada model yang role RLS-nya sudah didefinisikan di Desktop atau saat mengedit model data di service.

### Mendefinisikan role di Desktop

**Role didefinisikan di Desktop dengan ekspresi filter DAX yang bernilai ==TRUE atau FALSE== pada setiap baris, dan hanya baris TRUE yang terlihat oleh pengguna.**

> [!note]- Penjelasan
> Role didefinisikan di Power BI Desktop: pada tab Modeling pilih Manage Roles, lalu pilih New untuk membuat role baru. Nama role tidak boleh mengandung koma. Di bawah Select tables dipilih tabel yang diberi filter, dan di bawah Filter data ditulis ekspresi yang menghasilkan nilai benar atau salah. Filter DAX dievaluasi TRUE atau FALSE untuk setiap baris; hanya baris TRUE yang terlihat, dan sisanya dihapus sepenuhnya dari pandangan pengguna.
>
> Aturan dinamis seperti `username()` atau `userprincipalname()` hanya dapat dibuat di DAX editor, yang dibuka dengan Switch to DAX editor. Di DAX editor, argumen fungsi dipisah dengan koma, meskipun lokal komputer biasanya memakai titik koma. Pola filter yang umum adalah sebagai berikut.

```dax
-- RLS statis: nilai tetap
[Region] = "West"

-- RLS dinamis berdasarkan UPN pengguna yang masuk
[UserEmail] = USERPRINCIPALNAME()

-- RLS dinamis berdasarkan domain dan nama pengguna
[UserDomain] = USERNAME()

-- RLS dinamis untuk skenario embedded
[AppRole] = CUSTOMDATA()
```

> [!tip]- Turunan
> RLS dinamis adalah pola yang paling umum, karena satu definisi role dapat menyaring data berbeda untuk setiap pengguna berdasarkan tabel pemetaan pengguna di model. `CUSTOMDATA()` terutama dipakai untuk skenario embedded. Nilai yang dikembalikan fungsi identitas juga bergantung pada tempat evaluasinya: di Desktop `username()` mengembalikan format `DOMAIN\User`, sedangkan di service `username()` dan `userprincipalname()` sama-sama mengembalikan UPN yang mirip alamat email.

> [!example] Contoh
> Diadaptasi dari sumber. Tabel Sales berisi lima baris: West, Widget A, 500; East, Widget B, 300; West, Widget C, 450; South, Widget A, 200; East, Widget C, 375. Role West diberi filter `[Region] = "West"`, sehingga anggota role itu hanya melihat dua baris, yaitu Widget A 500 dan Widget C 450. Perhitungan penulis: total Amount yang terlihat oleh role West adalah 500 + 450 = 950 dari total seluruh tabel 1.825. Tafsirnya, visual yang menjumlahkan Amount untuk anggota role West menampilkan 950, bukan 1.825.

### Role ganda, pengguna tanpa role, dan arah filter

**Pengguna dengan beberapa role melihat ==gabungan baris== dari semua role-nya, sedangkan pengguna yang tidak ditetapkan ke role apa pun umumnya tidak melihat data.**

> [!tip]- Turunan
> Hasil keanggotaan ganda bersifat aditif. Secara default, filter keamanan RLS bersifat satu arah. Untuk menerapkannya dua arah, pemodel memilih relasi lalu mencentang Apply security filter in both directions. Keamanan filter dua arah dapat menurunkan kinerja query, sehingga pengaturan ini harus diuji sebelum dipakai di produksi.

> [!example] Contoh
> Buatan penulis, memakai tabel Sales pada contoh sebelumnya. Seorang pengguna yang menjadi anggota role West dan role East (dengan filter `[Region] = "East"`) melihat empat baris dengan total 500 + 300 + 450 + 375 = 1.625. Pengguna lain yang tidak ditetapkan ke role apa pun melihat nol baris. Tafsirnya, menambah role memperluas akses, sedangkan lupa menetapkan role menghasilkan report kosong.

### Mengelola anggota dan menguji role di service

**Keanggotaan role dikelola di service lewat ==Security== pada semantic model, dan role divalidasi dengan ==Test as role==, yang memiliki beberapa batas.**

> [!note]- Penjelasan
> Keanggotaan role dikelola di Fabric lewat menu More options pada semantic model, lalu Security. Pengguna dengan peran workspace Contributor atau lebih tinggi melihat opsi Security dan dapat menetapkan pengguna ke role. Anggota ditambahkan dengan mengetik email atau nama pengguna atau grup keamanan, dan dihapus dengan memilih X di samping namanya. Grup yang didukung adalah distribution group, mail-enabled group, dan Microsoft Entra security group, sedangkan grup Microsoft 365 tidak didukung. Microsoft Entra security group yang berisi anggota tamu B2B mungkin tidak berfungsi untuk RLS, sehingga tamu sebaiknya ditambahkan langsung lewat alamat email.
>
> Role divalidasi di service dengan memilih More options (...) di samping role, lalu Test as role. Header Now viewing as dipakai untuk menguji role lain, kombinasi role, atau orang tertentu, dan Back to Row-Level Security dipakai untuk kembali. Pengujian ini memiliki batas: Test as role tidak tersedia untuk dashboard, tidak berfungsi untuk model DirectQuery dengan single sign-on (SSO), dan tidak dapat memvalidasi Q&A, Quick insights, serta Copilot. Test as role juga memakai identitas penguji sendiri, sehingga tidak dapat menguji pengguna tamu eksternal.

### Batasan RLS

**RLS tidak dapat membatasi kolom atau measure dan tidak dapat menyembunyikan data rinci dari ringkasan, sehingga ==object-level security== diperlukan untuk membatasi kolom.**

> [!note]- Penjelasan
> Batasan berikut menentukan kapan RLS cukup dan kapan perlu mekanisme lain.

- RLS tidak dapat membatasi kolom atau measure; pengguna yang dapat mengakses suatu baris melihat semua kolomnya, dan object-level security dipakai untuk membatasi kolom.
- RLS tidak dapat menyembunyikan data rinci sambil memberi akses ke data ringkasan, karena pengguna selalu dapat melihat rincian maupun ringkasan dari baris yang boleh diaksesnya.
- RLS hanya dapat didefinisikan pada semantic model yang dibuat dengan Power BI Desktop; berkas Excel harus dikonversi ke PBIX terlebih dahulu. Role yang dahulu dibuat di Power BI service harus dibuat ulang di Power BI Desktop.
- Service principal tidak dapat ditambahkan ke role RLS. Pada skenario embedded dengan service principal, `USERPRINCIPALNAME()` dan `USERNAME()` mengembalikan application ID atau string kosong, sehingga identitas pengguna perlu dikirim lewat EffectiveIdentity pada REST API.
- Fungsi `USERELATIONSHIP()` pada DAX dengan RLS aktif dapat menimbulkan error tak terduga.

> [!warning] Miskonsepsi umum
> Anggapan yang keliru: RLS membatasi semua orang yang membuka report, termasuk rekan kerja yang menjadi Member workspace. Pernyataan yang benar: RLS hanya membatasi Viewer; Admin, Member, dan Contributor memiliki izin edit sehingga RLS tidak berlaku bagi mereka. Agar RLS berlaku bagi seseorang, orang itu hanya boleh diberi peran Viewer.
