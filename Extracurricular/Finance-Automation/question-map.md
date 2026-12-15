---
title: Peta Soal
---

## Ujian

Catatan ini disiapkan untuk persiapan magang, bukan untuk ujian, sehingga cakupan dan soal ujian belum diberikan. Latihan pada bagian berikut dibuat penulis untuk menguji pemahaman konsep dan penerapannya pada pekerjaan otomasi keuangan.

## Latihan Peran dan Alur Kerja

### Soal konsep

Apa tujuan peran Finance Automation Intern, dan sifat apa yang diharapkan dari alur kerja yang dihasilkannya?

> [!example]- Jawaban
> Tujuan peran ini adalah membantu fungsi keuangan beralih dari pekerjaan manual berbasis spreadsheet ke alur kerja otomatis.
>
> Alur kerja otomatis itu diharapkan lebih cepat, lebih akurat, dan lebih mudah ditelusuri.

Sebutkan urutan langkah kerja intern sejak sebelum otomasi dibangun sampai setelah otomasi berjalan, lalu jelaskan mengapa langkah terakhir diperlukan.

> [!example]- Jawaban
> Intern memetakan proses manual bersama tim keuangan, lalu memilih proses yang layak diotomasi.
>
> Setelah itu, intern membangun alur kerja yang menarik, membersihkan, mengolah, dan menyajikan data.
>
> Langkah terakhir adalah mendokumentasikan solusi, memperbaiki error, dan berkoordinasi dengan tim keuangan.
>
> Langkah ini diperlukan karena otomasi harus sesuai dengan aturan bisnis dan tetap dapat dipelihara setelah masa magang selesai.

Jelaskan isi setiap tahap pola ETL pada pekerjaan ini.

> [!example]- Jawaban
> **(a)**
>
> Pada tahap extract, data diambil dari sumbernya.
>
> **(b)**
>
> Pada tahap transform, data distandarkan dan divalidasi.
>
> **(c)**
>
> Pada tahap load, data dimuat ke laporan atau basis data tujuan.

Mengapa dasar akuntansi disebut kesenjangan terbesar bagi mahasiswa IT pada posisi ini?

> [!example]- Jawaban
> Posisi ini cocok untuk mahasiswa IT karena intinya adalah data dan otomasi.
>
> Kesenjangan terbesar justru ada pada dasar akuntansi, seperti jurnal, buku besar, dan rekonsiliasi.
>
> Dasar itu perlu dipelajari agar arti angka yang diolah dapat dipahami.

### Soal penerapan

Tim keuangan menerima data premi dalam CSV dan data biaya operasional dalam Excel. Tim ingin hasilnya tampil sebagai dashboard KPI keuangan. Tentukan apa yang terjadi pada data di setiap tahap ETL dalam skenario ini.

> [!example]- Jawaban
> **(a)**
>
> Pada tahap extract, data premi diambil dari berkas CSV dan data biaya operasional diambil dari berkas Excel.
>
> **(b)**
>
> Pada tahap transform, kedua data distandarkan dan divalidasi.
>
> **(c)**
>
> Pada tahap load, data hasil transform dimuat ke dashboard KPI keuangan sebagai output akhir.

Seorang rekan menyarankan agar seluruh proses manual tim keuangan langsung diotomasi pada minggu pertama magang. Nilailah saran tersebut berdasarkan langkah kerja intern.

> [!example]- Jawaban
> Saran tersebut melewati dua langkah awal.
>
> Intern lebih dahulu memetakan proses manual bersama tim keuangan, lalu memilih proses yang layak diotomasi.
>
> Karena itu, tidak semua proses manual menjadi target otomasi.

Anda menyusun daftar pertanyaan untuk HR sebelum magang dimulai. Dari keterangan berikut, tentukan mana yang perlu ditanyakan: (a) penggunaan Power Automate, (b) penggunaan Power BI, (c) kebutuhan SQL, (d) penggunaan UiPath, (e) durasi magang.

> [!example]- Jawaban
> **(a)**
>
> Tidak mendesak, karena penggunaan Power Automate sudah terverifikasi secara tidak langsung.
>
> **(b)**
>
> Perlu ditanyakan, karena penggunaan Power BI belum terkonfirmasi dari sumber resmi.
>
> **(c)**
>
> Tidak mendesak, karena kebutuhan SQL cukup terverifikasi.
>
> **(d)**
>
> Perlu ditanyakan, karena penggunaan UiPath belum terkonfirmasi dari sumber resmi.
>
> **(e)**
>
> Perlu ditanyakan, karena durasi magang belum terkonfirmasi dari sumber resmi.

Sebuah otomasi yang Anda bangun membaca data klaim dan menyusun laporan rutin. Sebutkan tiga hal yang perlu diperhatikan pada otomasi tersebut dan alasannya.

> [!example]- Jawaban
> Tiga hal itu adalah kontrol akses, jejak audit, dan integritas data.
>
> Ketiganya perlu diperhatikan karena data keuangan perusahaan asuransi bersifat sensitif dan diawasi regulator.

## Latihan Dasar Akuntansi

### Soal konsep

#### Uang muka pelanggan

Sebuah perusahaan jasa menerima transfer Rp2.000.000 dari pelanggan untuk pekerjaan yang baru akan dikerjakan bulan depan. Seorang staf mengusulkan jurnal debit Kas dan kredit Pendapatan Jasa. Jelaskan mengapa usulan itu keliru, lalu tuliskan jurnal yang tepat beserta dampaknya pada persamaan akuntansi.

> [!example]- Jawaban
> Usulan itu keliru karena jasa belum diberikan.
>
> Menurut prinsip pengakuan pendapatan, pembayaran untuk jasa yang belum diberikan belum dapat diakui sebagai pendapatan.
>
> Pembayaran itu adalah pendapatan diterima di muka, yaitu liabilitas kepada pelanggan sampai jasa diberikan.
>
> | Akun | Debit | Kredit |
> |---|---:|---:|
> | Kas | 2.000.000 | |
> | &emsp;Pendapatan Diterima di Muka | | 2.000.000 |
>
> Dampak pada persamaan: aset bertambah Rp2.000.000, liabilitas bertambah Rp2.000.000, dan ekuitas tidak berubah.
>
> $$
> 2.000.000 = 2.000.000 + 0
> $$

#### Laba ditahan dan dividen

Seorang rekan berpendapat bahwa saldo laba ditahan yang besar berarti perusahaan menyimpan kas sebesar itu, dan bahwa pembagian dividen menambah ekuitas karena dicatat di sisi debit akun Dividen. Tanggapi kedua pendapat itu.

> [!example]- Jawaban
> **(a)**
>
> Laba ditahan bukan aset.
>
> Laba ditahan adalah laba kumulatif sejak perusahaan berdiri dikurangi dividen.
>
> Laba ditahan merupakan komponen ekuitas di sisi kanan persamaan akuntansi, sedangkan Kas adalah akun aset yang terpisah.
>
> **(b)**
>
> Dividen adalah akun kontra ekuitas. Saldo normal kategori ekuitas adalah kredit, sedangkan saldo normal Dividen adalah debit.
>
> Karena saldonya berlawanan dengan kelompoknya, debit pada Dividen mengurangi total ekuitas, bukan menambahnya.

#### Neraca saldo yang seimbang

Neraca saldo sebuah perusahaan menunjukkan total debit dan total kredit yang sama. Apakah hal itu membuktikan bahwa semua pencatatan benar? Berikan alasan dan satu contoh kesalahan yang tidak terdeteksi oleh neraca saldo.

> [!example]- Jawaban
> Tidak.
>
> Neraca saldo hanya menguji bahwa total kolom debit sama dengan total kolom kredit.
>
> Karena itu, kesalahan tetap mungkin ada meskipun neraca saldo seimbang secara matematis.
>
> Contoh: pembayaran listrik Rp570.000 dijurnal dengan debit Beban Gaji, bukan debit Beban Utilitas.
>
> Debit dan kredit tetap sama besar, sehingga total neraca saldo tetap seimbang, padahal saldo kedua akun beban itu salah.

#### Nomor akun

Sebuah perusahaan kecil menyusun bagan akun untuk akun berikut: Piutang Usaha, Pendapatan Diterima di Muka, Dividen, Beban Gaji, Pendapatan Jasa, dan Perlengkapan. Tentukan digit awal dan rentang nomor setiap akun, lalu urutkan akun itu seperti dalam bagan akun.

> [!example]- Jawaban
> Digit awal mengikuti kategori akun, dan perusahaan kecil memakai rentang tiga digit.
>
> | Akun | Kategori | Digit awal | Rentang |
> |---|---|---|---|
> | Piutang Usaha | Aset | 1 | 100–199 |
> | Perlengkapan | Aset | 1 | 100–199 |
> | Pendapatan Diterima di Muka | Liabilitas | 2 | 200–299 |
> | Dividen | Ekuitas pemegang saham | 3 | 300–399 |
> | Pendapatan Jasa | Pendapatan | 4 | 400–499 |
> | Beban Gaji | Beban | 5 | 500–599 |
>
> Urutan pada tabel mengikuti urutan laporan keuangan: akun neraca lebih dahulu, lalu akun laporan laba rugi.

### Soal penerapan

Soal berikut memakai data CV Arunika, perusahaan jasa desain, untuk bulan Maret. Semua angka dalam rupiah.

| Tanggal | Transaksi |
|---|---|
| 1 Mar | Menerbitkan saham biasa secara tunai 15.000.000 |
| 4 Mar | Membeli peralatan secara kredit 6.000.000 |
| 8 Mar | Menerima uang muka pelanggan untuk jasa yang belum diberikan 2.000.000 |
| 12 Mar | Memberikan jasa dan menagih pelanggan 4.500.000 |
| 15 Mar | Membayar tagihan listrik secara tunai 570.000 |
| 20 Mar | Membayar tunai sebagian utang peralatan 3.000.000 |
| 25 Mar | Menerima pelunasan penuh tagihan 12 Maret |
| 28 Mar | Membagikan dividen tunai 500.000 |

#### Jurnal dan dampak pada persamaan

Susun jurnal untuk kedelapan transaksi CV Arunika, lalu tunjukkan dampak setiap transaksi pada aset, liabilitas, dan ekuitas.

> [!example]- Jawaban
> **(a)**
>
> Jurnal:
>
> | Tanggal | Akun | Debit | Kredit |
> |---|---|---:|---:|
> | 1 Mar | Kas | 15.000.000 | |
> | | &emsp;Saham Biasa | | 15.000.000 |
> | 4 Mar | Peralatan | 6.000.000 | |
> | | &emsp;Utang Usaha | | 6.000.000 |
> | 8 Mar | Kas | 2.000.000 | |
> | | &emsp;Pendapatan Diterima di Muka | | 2.000.000 |
> | 12 Mar | Piutang Usaha | 4.500.000 | |
> | | &emsp;Pendapatan Jasa | | 4.500.000 |
> | 15 Mar | Beban Utilitas | 570.000 | |
> | | &emsp;Kas | | 570.000 |
> | 20 Mar | Utang Usaha | 3.000.000 | |
> | | &emsp;Kas | | 3.000.000 |
> | 25 Mar | Kas | 4.500.000 | |
> | | &emsp;Piutang Usaha | | 4.500.000 |
> | 28 Mar | Dividen | 500.000 | |
> | | &emsp;Kas | | 500.000 |
>
> **(b)**
>
> Dampak pada persamaan:
>
> | Tanggal | Aset | Liabilitas | Ekuitas |
> |---|---:|---:|---:|
> | 1 Mar | +15.000.000 | 0 | +15.000.000 |
> | 4 Mar | +6.000.000 | +6.000.000 | 0 |
> | 8 Mar | +2.000.000 | +2.000.000 | 0 |
> | 12 Mar | +4.500.000 | 0 | +4.500.000 |
> | 15 Mar | −570.000 | 0 | −570.000 |
> | 20 Mar | −3.000.000 | −3.000.000 | 0 |
> | 25 Mar | +4.500.000 dan −4.500.000 | 0 | 0 |
> | 28 Mar | −500.000 | 0 | −500.000 |
>
> Transaksi 25 Maret tidak mengubah total aset, karena Kas bertambah dan Piutang Usaha berkurang dengan jumlah yang sama.

#### Saldo akun Kas

Susun buku besar Kas CV Arunika dengan saldo berjalan, lalu periksa saldo akhirnya dengan selisih total debit dan total kredit.

> [!example]- Jawaban
> Saldo berjalan:
>
> | Tanggal | Debit | Kredit | Saldo |
> |---|---:|---:|---:|
> | 1 Mar | 15.000.000 | | 15.000.000 |
> | 8 Mar | 2.000.000 | | 17.000.000 |
> | 15 Mar | | 570.000 | 16.430.000 |
> | 20 Mar | | 3.000.000 | 13.430.000 |
> | 25 Mar | 4.500.000 | | 17.930.000 |
> | 28 Mar | | 500.000 | 17.430.000 |
>
> Total debit:
>
> $$
> 15.000.000 + 2.000.000 + 4.500.000 = 21.500.000
> $$
>
> Total kredit:
>
> $$
> 570.000 + 3.000.000 + 500.000 = 4.070.000
> $$
>
> Saldo:
>
> $$
> 21.500.000 - 4.070.000 = 17.430.000
> $$
>
> Hasil: saldo Kas Rp17.430.000 di sisi debit, sama dengan saldo berjalan terakhir dan sesuai dengan saldo normal aset.

#### Neraca saldo dan pemeriksaan persamaan

Susun neraca saldo CV Arunika per 31 Maret, lalu periksa bahwa persamaan akuntansi tetap seimbang.

> [!example]- Jawaban
> **(a)**
>
> Piutang Usaha bersaldo nol karena debit 4.500.000 dan kredit 4.500.000, sehingga akun itu tidak masuk neraca saldo.
>
> | Akun | Debit | Kredit |
> |---|---:|---:|
> | Kas | 17.430.000 | |
> | Peralatan | 6.000.000 | |
> | Utang Usaha | | 3.000.000 |
> | Pendapatan Diterima di Muka | | 2.000.000 |
> | Saham Biasa | | 15.000.000 |
> | Dividen | 500.000 | |
> | Pendapatan Jasa | | 4.500.000 |
> | Beban Utilitas | 570.000 | |
> | **Total** | **24.500.000** | **24.500.000** |
>
> **(b)**
>
> Aset:
>
> $$
> 17.430.000 + 6.000.000 = 23.430.000
> $$
>
> Liabilitas:
>
> $$
> 3.000.000 + 2.000.000 = 5.000.000
> $$
>
> Ekuitas:
>
> $$
> 15.000.000 - 500.000 + 4.500.000 - 570.000 = 18.430.000
> $$
>
> Pemeriksaan:
>
> $$
> 23.430.000 = 5.000.000 + 18.430.000
> $$
>
> Hasil: kedua sisi persamaan sama, sehingga pencatatan tetap seimbang.

#### Lokasi kesalahan neraca saldo

Dua versi neraca saldo CV Arunika ternyata tidak seimbang. Pada versi pertama, total debit Rp24.000.000 dan total kredit Rp25.000.000. Pada versi kedua, total debit Rp24.680.000 dan total kredit Rp24.500.000. Dengan neraca saldo yang benar dari soal sebelumnya sebagai pembanding, tentukan kemungkinan kesalahan pada setiap versi.

> [!example]- Jawaban
> **(a)**
>
> Selisih:
>
> $$
> 25.000.000 - 24.000.000 = 1.000.000
> $$
>
> Bagi dua:
>
> $$
> 1.000.000 / 2 = 500.000
> $$
>
> Sisi kredit lebih besar, dan angka 500.000 cocok dengan Dividen. Dividen kemungkinan tercatat di kolom kredit, padahal saldo normalnya debit.
>
> Setelah koreksi, total debit naik 500.000 dan total kredit turun 500.000, sehingga keduanya menjadi Rp24.500.000.
>
> **(b)**
>
> Selisih:
>
> $$
> 24.680.000 - 24.500.000 = 180.000
> $$
>
> Bagi dua menghasilkan 90.000, dan tidak ada saldo sebesar itu. Bagi sembilan:
>
> $$
> 180.000 / 9 = 20.000
> $$
>
> Hasilnya bilangan bulat, sehingga kemungkinan ada transposisi pada sisi debit, yang totalnya lebih besar.
>
> Beban Utilitas tertulis 750.000, padahal saldo yang benar 570.000: angka lima dan tujuh tertukar.

#### Rekonsiliasi bank

PT Sagara mencatat saldo buku Kas Rp48.360.000 per 30 April, sedangkan rekening koran menunjukkan Rp50.425.000. Data lain:

- Setoran 30 April sebesar Rp6.400.000 belum tercantum di rekening koran.
- Cek 2201 sebesar Rp3.150.000 dan cek 2207 sebesar Rp1.850.000 belum dicairkan.
- Bank keliru memotong Rp450.000 untuk cek milik nasabah lain.
- Bank menerima transfer pelunasan piutang dari pelanggan sebesar Rp5.000.000 dan menambahkan bunga Rp120.000; keduanya belum dicatat perusahaan.
- Cek pelanggan Rp900.000 dikembalikan karena dana tidak cukup.
- Biaya layanan bank bulan April Rp35.000 belum dicatat.
- Cek 2195 untuk sewa dipotong bank dengan benar sebesar Rp1.850.000, tetapi dicatat perusahaan Rp1.580.000.

Susun rekonsiliasi bank, lalu tuliskan jurnal penyesuaian yang diperlukan.

> [!example]- Jawaban
> **(a)**
>
> Sisi bank:
>
> | Pos | | Jumlah |
> |---|---:|---:|
> | Saldo rekening koran | | 50.425.000 |
> | Tambah: setoran dalam perjalanan | 6.400.000 | |
> | Tambah: kesalahan bank | 450.000 | 6.850.000 |
> | Subtotal | | 57.275.000 |
> | Kurang: cek beredar 2201 | (3.150.000) | |
> | Kurang: cek beredar 2207 | (1.850.000) | (5.000.000) |
> | **Saldo bank yang disesuaikan** | | **52.275.000** |
>
> Sisi buku. Kesalahan cek 2195 adalah 1.850.000 − 1.580.000 = 270.000 yang belum dikurangkan dari Kas.
>
> | Pos | | Jumlah |
> |---|---:|---:|
> | Saldo buku | | 48.360.000 |
> | Tambah: pelunasan piutang lewat bank | 5.000.000 | |
> | Tambah: bunga | 120.000 | 5.120.000 |
> | Subtotal | | 53.480.000 |
> | Kurang: cek NSF | (900.000) | |
> | Kurang: biaya layanan bank | (35.000) | |
> | Kurang: kesalahan pencatatan cek 2195 | (270.000) | (1.205.000) |
> | **Saldo buku yang disesuaikan** | | **52.275.000** |
>
> Hasil: kedua saldo yang disesuaikan sama, yaitu Rp52.275.000.
>
> **(b)**
>
> Hanya pos sisi buku yang dijurnal, karena pos itu diketahui bank tetapi belum dicatat perusahaan.
>
> | No. | Akun | Debit | Kredit |
> |---|---|---:|---:|
> | 1 | Kas | 5.120.000 | |
> | | &emsp;Piutang Usaha | | 5.000.000 |
> | | &emsp;Pendapatan Bunga | | 120.000 |
> | 2 | Piutang Usaha | 900.000 | |
> | | &emsp;Kas | | 900.000 |
> | 3 | Biaya Layanan Bank | 35.000 | |
> | | &emsp;Kas | | 35.000 |
> | 4 | Beban Sewa | 270.000 | |
> | | &emsp;Kas | | 270.000 |
>
> Pemeriksaan: jurnal itu menambah Kas secara bersih 5.120.000 − 900.000 − 35.000 − 270.000 = 3.915.000, sehingga saldo buku 48.360.000 menjadi 52.275.000.

## Latihan Power Query

### Soal konsep

#### Transformasi dan data sumber

Seorang analis menghapus dua kolom dan menyaring baris pada sebuah query, lalu rekannya khawatir berkas sumber ikut berubah. Jelaskan mengapa kekhawatiran itu tidak tepat, lalu jelaskan apa yang terjadi pada kedua langkah tersebut ketika query di-refresh.

> [!example]- Jawaban
> Power Query tidak mengubah data sumber.
>
> Penghapusan kolom dan penyaringan baris hanya dicatat sebagai langkah query di Applied steps.
>
> Query itu adalah representasi baru dari sumber asli, sedangkan sumbernya tetap utuh.
>
> Ketika query di-refresh, kedua langkah tersebut berjalan otomatis lagi atas data sumber yang terbaru.
>
> Karena itu, analis tidak perlu mengulang pembentukan data secara manual.

#### Host dan pengalaman Power Query

Seorang pengguna ingin memakai Power Query Desktop di dalam Power Automate.

**(a)** Apakah keinginan itu dapat dipenuhi?

**(b)** Pengalaman Power Query apa yang tersedia di Power Automate, dan apakah Power Automate memiliki dataflows?

**(c)** Produk mana di antara Excel for Windows, Power BI, dan Power Apps yang memiliki keempat kemampuan (M engine, Power Query Desktop, Power Query Online, dan dataflows)?

> [!example]- Jawaban
> **(a)**
>
> Tidak dapat, karena Power Automate tidak memiliki Power Query Desktop.
>
> **(b)**
>
> Power Automate memiliki M engine dan Power Query Online.
>
> Power Automate tidak memiliki dataflows.
>
> **(c)**
>
> Hanya Power BI yang memiliki keempat kemampuan.
>
> Excel for Windows tidak memiliki Power Query Online dan dataflows, sedangkan Power Apps tidak memiliki Power Query Desktop.

#### Dua opsi append

Query Tabel A dan query Tabel B tersedia di editor. Pengguna memilih Tabel A, lalu menambahkan Tabel B. Tentukan query mana yang berubah dan query mana yang baru muncul bila pengguna memilih Append queries, lalu bandingkan dengan Append queries as new.

> [!example]- Jawaban
> **(a) Append queries**
>
> Query Tabel A berubah, karena data Tabel B ditambahkan ke query tersebut sebagai langkah baru.
>
> Query Tabel B tidak berubah, dan tidak ada query baru.
>
> **(b) Append queries as new**
>
> Muncul query baru, misalnya Append1, yang berisi gabungan Tabel A dan Tabel B.
>
> Query Tabel A dan query Tabel B sama-sama tidak berubah.

#### Membaca query M

Perhatikan query M berikut.

```m
let
    Source = Exchange.Contents("xyz@contoso.com"),
    Mail1 = Source{[Name="Mail"]}[Data],
    #"Expanded Sender" = Table.ExpandRecordColumn(Mail1, "Sender", {"Name"}, {"Name"}),
    #"Filtered Rows" = Table.SelectRows(#"Expanded Sender", each ([HasAttachments] = true))
in
    #"Filtered Rows"
```

**(a)** Langkah mana yang menjadi hasil akhir query, dan bagaimana Anda mengetahuinya?

**(b)** Tabel apa yang disaring oleh `Table.SelectRows`, dan baris mana yang tersisa?

**(c)** Di mana pengguna membuka kode ini untuk mengubahnya, dan bagaimana ia mengetahui bahwa kodenya bebas dari kesalahan sintaks?

> [!example]- Jawaban
> **(a)**
>
> Hasil akhirnya adalah langkah `#"Filtered Rows"`, karena nilai setelah `in` adalah langkah terakhir query.
>
> **(b)**
>
> `Table.SelectRows` menyaring tabel hasil langkah `#"Expanded Sender"`, yaitu nama langkah sebelumnya.
>
> Syarat `each ([HasAttachments] = true)` hanya menyisakan baris pesan yang memiliki lampiran.
>
> **(c)**
>
> Pengguna membuka tab View pada ribbon, lalu memilih Advanced Editor.
>
> Advanced Editor menunjukkan apakah kode bebas dari kesalahan sintaks, dan jendelanya ditutup dengan Done atau Cancel.

#### Distinct dan unique

Kolom Account pada sebuah query berisi tujuh nilai: Kas, Bank, Kas, Piutang, Bank, Kas, dan Utang. Tentukan nilai distinct dan unique yang akan ditampilkan Column distribution, lalu tentukan nilai yang muncul paling awal pada visualnya.

> [!example]- Jawaban
> **(a) Frekuensi tiap nilai**
>
> Kas muncul 3 kali, Bank 2 kali, Piutang 1 kali, dan Utang 1 kali.
>
> **(b) Distinct**
>
> Distinct adalah jumlah nilai berbeda, yaitu Kas, Bank, Piutang, dan Utang.
>
> $$
> \text{distinct} = 4
> $$
>
> **(c) Unique**
>
> Unique adalah nilai yang hanya muncul satu kali, yaitu Piutang dan Utang.
>
> $$
> \text{unique} = 2
> $$
>
> **(d) Urutan visual**
>
> Visual diurutkan menurun menurut frekuensi, sehingga Kas muncul paling awal.

### Soal penerapan

#### Menumpuk tiga periode

Tiga query berisi data faktur per bulan. Query Januari memiliki 4 baris dengan kolom Invoice dan Amount. Query Februari memiliki 6 baris dengan kolom Amount dan Invoice. Query Maret memiliki 5 baris dengan kolom Invoice, Amount, dan Currency.

**(a)** Berapa jumlah baris dan kolom pada hasil append ketiga query?

**(b)** Berapa banyak sel bernilai null pada kolom Currency, dan mengapa?

**(c)** Apakah perbedaan urutan kolom pada query Februari menimbulkan masalah?

**(d)** Tuliskan langkah di editor untuk membuat hasil tersebut sebagai query baru.

> [!example]- Jawaban
> **(a)**
>
> Rumus: append menumpuk semua baris, jadi jumlah baris hasil sama dengan jumlah baris ketiga query.
>
> $$
> 4 + 6 + 5 = 15 \text{ baris}
> $$
>
> Kolom hasil adalah gabungan semua header, yaitu Invoice, Amount, dan Currency, sehingga hasilnya memiliki 3 kolom.
>
> **(b)**
>
> Kolom Currency hanya dimiliki query Maret, sehingga baris dari Januari dan Februari berisi null pada kolom itu.
>
> $$
> 4 + 6 = 10 \text{ sel null}
> $$
>
> **(c)**
>
> Tidak, karena append mencocokkan kolom berdasarkan nama header, bukan posisi kolom.
>
> **(d)**
>
> Pilih Append queries as new di grup Combine pada tab Home, lalu pilih opsi Three or more tables.
>
> Pilih Januari, Februari, dan Maret satu per satu di Available table(s), lalu pilih Add untuk masing-masing.
>
> Setelah ketiganya ada di Tables to append, pilih OK, sehingga query baru berisi ketiga tabel terbentuk.

#### Mencocokkan faktur dengan vendor

Query Invoices (tabel kiri) memiliki 6 baris dengan VendorID V1, V2, V2, V3, V7, dan V8. Query Vendors (tabel kanan) memiliki 5 baris dengan VendorID unik V1, V2, V3, V4, dan V5. Kedua query digabung dengan merge pada kolom VendorID.

**(a)** Berapa jumlah baris hasil untuk join kind Inner, Left outer, dan Full outer?

**(b)** Tim ingin menemukan faktur yang vendornya belum terdaftar di Vendors. Join kind apa yang dipakai, dan berapa baris hasilnya?

**(c)** Kolom VendorID di Invoices bertipe teks, sedangkan kolom pasangannya di Vendors bernama Code. Apakah perbedaan nama itu menjadi masalah, dan syarat apa yang harus dipenuhi?

> [!example]- Jawaban
> **(a)**
>
> Pertama, tentukan baris yang cocok: V1 (1 baris), V2 (2 baris), dan V3 (1 baris), sehingga ada 4 baris cocok.
>
> Inner hanya mengambil baris yang cocok.
>
> $$
> \text{Inner} = 4 \text{ baris}
> $$
>
> Left outer mengambil semua baris Invoices, termasuk V7 dan V8 yang tidak memiliki pasangan.
>
> $$
> \text{Left outer} = 4 + 2 = 6 \text{ baris}
> $$
>
> Full outer mengambil semua baris kedua tabel, yaitu baris cocok, V7 dan V8 dari kiri, serta V4 dan V5 dari kanan.
>
> $$
> \text{Full outer} = 4 + 2 + 2 = 8 \text{ baris}
> $$
>
> **(b)**
>
> Gunakan Left anti, karena join kind ini hanya mengambil baris dari tabel kiri yang tidak memiliki pasangan.
>
> Hasilnya 2 baris, yaitu faktur dengan VendorID V7 dan V8.
>
> **(c)**
>
> Perbedaan nama tidak menjadi masalah, karena nama kolom kunci tidak harus sama.
>
> Syaratnya, kolom Code juga harus bertipe teks, karena tipe data kolom kunci harus sama agar hasil merge benar.

#### Membaca hasil profiling

Sebuah query di Power Query Desktop memuat 2.500 baris. Column quality pada kolom Amount menunjukkan 100% Valid, dan editor menampilkan pesan Column profiling based on top 1000 rows.

**(a)** Berapa persen baris yang dipakai profiling, dan berapa baris yang belum diperiksa?

**(b)** Apakah angka 100% Valid membuktikan kolom Amount bebas error?

**(c)** Apa yang harus dilakukan agar profiling mencakup semua baris?

> [!example]- Jawaban
> **(a)**
>
> Rumus: persentase baris yang dipakai sama dengan baris yang diprofilkan dibagi jumlah baris.
>
> $$
> \frac{1000}{2500} \times 100\% = 40\%
> $$
>
> Baris yang belum diperiksa:
>
> $$
> 2500 - 1000 = 1500 \text{ baris}
> $$
>
> **(b)**
>
> Tidak, karena angka itu hanya berasal dari 1.000 baris pertama, sehingga error pada 1.500 baris sisanya belum terlihat.
>
> **(c)**
>
> Pilih pesan Column profiling based on top 1000 rows di kiri bawah editor.
>
> Pesan berubah menjadi Column profiling based on entire data set, dan profiling kini memakai seluruh data.

#### Dari koneksi sampai Data Model di Excel

Seorang pengguna Excel ingin mengambil data dari sebuah file, menghapus kolom yang tidak dipakai, lalu menyimpan hasilnya di Data Model, bukan di worksheet.

**(a)** Urutkan pekerjaan tersebut menurut empat fase Power Query, dan sebutkan fase yang tidak dipakai.

**(b)** Sebutkan dua cara memuat query, lalu jelaskan di mana tujuan Data Model dipilih.

**(c)** Apa arti Data Model dalam konteks ini?

> [!example]- Jawaban
> **(a)**
>
> Connect: membuat koneksi ke file.
>
> Transform: menghapus kolom yang tidak dipakai, sementara sumber asli tetap tidak berubah.
>
> Load: memuat query ke Data Model.
>
> Fase Combine tidak dipakai, karena pekerjaan ini hanya memakai satu sumber.
>
> **(b)**
>
> Cara pertama memakai perintah Close and Load pada grup Close di tab Home Power Query Editor.
>
> Cara kedua memakai klik kanan pada query di panel Queries & Connections, lalu Load To.
>
> Tujuan worksheet atau Data Model diatur melalui dialog Query Options (File > Options and settings > Query Options).
>
> **(c)**
>
> Data Model adalah sumber data relasional yang terdiri atas beberapa tabel dan berada di dalam workbook.

## Latihan Power BI

### Soal konsep

#### Pembagian kerja Desktop dan service

Seorang analis membangun model data dari beberapa sumber, menambahkan kalkulasi, lalu ingin agar rekan satu tim dapat membuka report tersebut dan menerima email bila refresh gagal. Tentukan komponen Power BI yang dipakai untuk (a) membangun model dan report serta (b) membagikan report dan mengatur notifikasi. Jelaskan alasannya.

> [!example]- Jawaban
> **(a)**
>
> Model dan report dibangun di Power BI Desktop.
>
> Desktop memiliki perangkat pemodelan dan desain yang lengkap: relasi, DAX, calculated column, dan Power Query Editor.
>
> **(b)**
>
> Report dibagikan dengan menerbitkannya ke Power BI service.
>
> Service menyediakan workspace untuk kolaborasi, schedule refresh, dan notifikasi kegagalan refresh lewat email.

#### Menentukan tipe tabel

Tabel Product dan tabel Sales dihubungkan oleh relasi one-to-many dengan Product di sisi "one". Tidak ada properti tabel yang diubah oleh pemodel. Tentukan tipe kedua tabel dan jelaskan apa yang menentukannya.

> [!example]- Jawaban
> Product adalah dimension table dan Sales adalah fact table.
>
> Tipe tabel di Power BI ditentukan oleh relasi model, bukan oleh properti tabel.
>
> Pada relasi one-to-many, sisi "one" selalu dimension table dan sisi "many" selalu fact table.

#### Kapan measure harus dibuat

Seorang pemodel hanya mengandalkan implicit measure. Kemudian tim keuangan ingin menganalisis semantic model itu dengan Analyze in Excel. Apakah model tersebut sudah memadai? Jelaskan.

> [!example]- Jawaban
> Model tersebut belum memadai.
>
> Analyze in Excel memakai PivotTable, dan PivotTable mengirim query MDX.
>
> MDX tidak dapat meringkas nilai kolom sendiri, sehingga model wajib memiliki explicit measure.

#### Row context dan filter context

Jelaskan perbedaan row context dan filter context, lalu sebutkan dua cara filter context terbentuk.

> [!example]- Jawaban
> Row context dapat dipahami sebagai baris saat ini.
>
> Filter context adalah satu atau beberapa filter yang diterapkan dalam perhitungan untuk menentukan hasil.
>
> Filter context berlaku sebagai tambahan atas row context, bukan penggantinya.
>
> Cara pertama: menambahkan bidang seperti Year dan Region ke visual.
>
> Cara kedua: menulis filter di dalam rumus dengan fungsi seperti `CALCULATE`, `FILTER`, `ALL`, atau `RELATED`.

#### Mode yang memerlukan refresh

Sebuah workspace memiliki tiga semantic model: satu mode Import, satu mode DirectQuery, dan satu mode Push. Model mana yang memerlukan refresh data sumber? Jelaskan alasannya untuk ketiga model.

> [!example]- Jawaban
> Hanya model Import yang memerlukan refresh data sumber.
>
> Model Import adalah salinan point-in-time, sehingga perubahan sumber baru masuk setelah refresh.
>
> Model DirectQuery mengquery sumber pada setiap interaksi pengguna, sehingga tidak menyimpan salinan.
>
> Model Push tidak memiliki definisi sumber data; datanya didorong dari layanan eksternal.

#### RLS dan peran workspace

Seorang manajer menjadi Member di workspace yang berisi semantic model dengan role RLS `[Region] = "West"`. Ia ditambahkan ke role West, tetapi tetap melihat data semua wilayah. Jelaskan penyebabnya dan cara agar RLS berlaku baginya.

> [!example]- Jawaban
> RLS hanya membatasi pengguna dengan izin Viewer.
>
> Admin, Member, dan Contributor memiliki izin edit atas semantic model, sehingga RLS tidak berlaku bagi mereka.
>
> Agar RLS berlaku, manajer tersebut harus diberi peran Viewer di workspace.

### Soal penerapan

#### Dimensionality dan granularity

Sebuah fact table memiliki dua kolom kunci, `Date` dan `ProductKey`. Nilai `Date` berisi setiap tanggal harian, dan tabel mencatat 3 produk selama 30 hari dengan satu baris per kombinasi. Tentukan (a) dimensionality, (b) granularity, dan (c) jumlah baris tabel.

> [!example]- Jawaban
> **(a)**
>
> Dimensionality ditentukan oleh kolom kunci dimension, sehingga tabel ini berdimensi dua: tanggal dan produk.
>
> **(b)**
>
> Granularity ditentukan oleh nilai kunci. Karena `Date` berisi tanggal harian, granularity-nya adalah hari-produk.
>
> **(c)**
>
> Rumus:
>
> $$
> \text{jumlah baris} = \text{jumlah produk} \times \text{jumlah hari}
> $$
>
> Substitusi dan hasil:
>
> $$
> 3 \times 30 = 90
> $$
>
> Tabel berisi 90 baris.

#### Analisis dengan dua jenis tanggal

Tabel Sales memiliki kolom OrderDate dan ShipDate yang sama-sama berelasi ke satu tabel Date. Manajer ingin satu visual yang menyaring penjualan menurut tanggal pesanan dan tanggal pengiriman sekaligus. Jelaskan mengapa desain sekarang tidak memenuhi kebutuhan itu, lalu usulkan desain yang memenuhinya beserta konsekuensinya.

> [!example]- Jawaban
> Antara dua tabel model hanya boleh ada satu relasi aktif, sehingga relasi kedua harus nonaktif.
>
> Dengan satu relasi aktif, visual tidak dapat menyaring fakta dengan dua jenis tanggal sekaligus.
>
> Relasi nonaktif hanya dapat dipakai lewat `USERELATIONSHIP`, sehingga perlu measure tambahan untuk setiap peran.
>
> Desain yang memenuhi kebutuhan: buat satu dimension table per peran, misalnya Date dan Ship Date.
>
> Tabel kedua dibuat sebagai referencing query Power Query atau calculated table DAX, masing-masing dengan satu relasi aktif.
>
> Konsekuensinya, tabel tanggal terduplikasi dan ukuran model bertambah, tetapi hal itu jarang menjadi masalah.
>
> Kolom pada setiap tabel peran sebaiknya diberi nama yang menjelaskan diri, misalnya Ship Year.

#### Menggabungkan dimension kecil

Sebuah model memiliki tiga dimension kecil: status pembayaran (2 nilai), status pesanan (3 nilai), dan kanal (2 nilai). Pemodel ingin mengurangi jumlah tabel di Data pane. Usulkan desainnya dan hitung jumlah baris tabel hasilnya.

> [!example]- Jawaban
> Ketiga dimension digabung menjadi satu junk dimension yang berisi Cartesian product semua anggota atribut.
>
> Rumus:
>
> $$
> \text{jumlah baris} = 2 \times 3 \times 2
> $$
>
> Hasil:
>
> $$
> 2 \times 3 \times 2 = 12
> $$
>
> Setiap baris diberi surrogate key (index column) setelah full outer join di Power Query.
>
> Query junk dimension lalu di-merge dengan query fact agar kolom index terbawa untuk relasi one-to-many.

#### Measure dengan filter kanal

Tabel Sales berisi empat transaksi: Store 200, Online 150, Store 100, dan Online 50. Measure `Total Sales = SUM(Sales[SalesAmount])` sudah ada. (a) Tulis measure `Online Sales` yang memakai ulang `Total Sales`. (b) Hitung nilai `Total Sales` dan `Online Sales` tanpa filter lain. (c) Hitung porsi Online terhadap total.

> [!example]- Jawaban
> **(a)**
>
> Measure memakai `CALCULATE` untuk mengevaluasi `[Total Sales]` dengan filter kanal Online:
>
> `Online Sales = CALCULATE([Total Sales], Channel[ChannelName] = "Online")`
>
> **(b)**
>
> Substitusi untuk `Total Sales`:
>
> $$
> 200 + 150 + 100 + 50 = 500
> $$
>
> Substitusi untuk `Online Sales`, hanya baris Online:
>
> $$
> 150 + 50 = 200
> $$
>
> **(c)**
>
> Rumus:
>
> $$
> \text{porsi} = \frac{\text{Online Sales}}{\text{Total Sales}}
> $$
>
> Substitusi dan hasil:
>
> $$
> \frac{200}{500} = 0{,}4 = 40\%
> $$

#### Rencana jadwal refresh

Semantic model mode Import berada di kapasitas bersama (shared), berukuran 1,5 GB, dan sumbernya berupa berkas di OneDrive yang diperbarui setiap hari pukul 6:00 AM. Tim meminta refresh setiap 2 jam. (a) Apakah permintaan itu dapat dipenuhi? (b) Berapa memori yang diperlukan untuk refresh penuh? (c) Usulkan jam scheduled refresh pertama setelah pembaruan berkas dan jelaskan alasannya.

> [!example]- Jawaban
> **(a)**
>
> Rumus:
>
> $$
> \text{slot per hari} = \frac{24}{\text{interval (jam)}}
> $$
>
> Substitusi dan hasil:
>
> $$
> \frac{24}{2} = 12
> $$
>
> Kapasitas bersama hanya mengizinkan 8 scheduled refresh per hari, sehingga 12 slot tidak dapat dipenuhi.
>
> Pilihannya adalah memindahkan model ke Premium, PPU, atau Fabric (hingga 48 per hari).
>
> Pilihan lain adalah memperpanjang interval menjadi 3 jam, karena $24 \div 3 = 8$ slot.
>
> **(b)**
>
> Refresh penuh memerlukan memori dua kali ukuran model:
>
> $$
> 2 \times 1{,}5 = 3 \text{ GB}
> $$
>
> **(c)**
>
> Jadwal ditempatkan setelah OneDrive refresh, misalnya pukul 7:30 AM, yaitu 90 menit setelah pembaruan.
>
> OneDrive refresh menyinkronkan berkas sekitar setiap jam, sehingga jeda 90 menit memberi waktu sinkronisasi selesai.
>
> Jam 7:30 AM adalah usulan penulis yang meniru pola contoh sumber (berkas 1:00 AM, refresh 2:30 AM).

#### Refresh gagal setelah perubahan sumber

Refresh terjadwal di Power BI service tiba-tiba gagal. Pemilik data menjelaskan bahwa satu kolom di tabel sumber baru saja diganti namanya. Jelaskan penyebab kegagalan dan langkah perbaikannya.

> [!example]- Jawaban
> Perubahan skema sumber, termasuk kolom yang diganti nama, hanya dapat diterapkan di Power BI Desktop.
>
> Refresh di service tidak mencakup schema refresh, sehingga perubahan itu membuat refresh gagal.
>
> Perbaikannya adalah melakukan schema refresh di Power BI Desktop, lalu menerbitkan ulang semantic model ke service.

#### Hasil role RLS

Tabel Sales berisi lima baris: West, Widget A, 500; East, Widget B, 300; West, Widget C, 450; South, Widget A, 200; East, Widget C, 375. Role South memakai filter `[Region] = "South"` dan role West memakai `[Region] = "West"`. Tentukan baris yang terlihat dan total Amount untuk (a) pengguna yang menjadi anggota role South dan West, serta (b) pengguna yang tidak menjadi anggota role mana pun.

> [!example]- Jawaban
> **(a)**
>
> Role bersifat aditif, sehingga pengguna melihat gabungan baris South dan West.
>
> Baris yang terlihat: West, Widget A, 500; West, Widget C, 450; South, Widget A, 200.
>
> Substitusi dan hasil:
>
> $$
> 500 + 450 + 200 = 1.150
> $$
>
> **(b)**
>
> Pengguna yang tidak ditetapkan ke role RLS apa pun umumnya tidak melihat data, sehingga terlihat nol baris.

## Latihan Power Automate

### Soal konsep

#### Memilih jenis cloud flow

Tentukan jenis cloud flow yang paling sesuai untuk setiap kebutuhan berikut, lalu jelaskan alasannya berdasarkan trigger yang memulai otomasi.

(a) Data penjualan harian diunggah ke SharePoint setiap pagi.

(b) Seorang staf ingin mengirim pengingat kepada timnya kapan saja ia memerlukannya.

(c) Tim keuangan ingin memproses setiap email yang datang dari pemasok tertentu.

> [!example]- Jawaban
> **(a)**
>
> Scheduled cloud flow. Otomasi berjalan menurut jadwal, dan tugas yang dapat diprediksi cukup diotomatiskan sekali tanpa membuat flow untuk setiap eksekusi.
>
> **(b)**
>
> Instant cloud flow. Otomasi dimulai secara manual dengan menekan tombol, dan flow berjalan seketika saat tombol dipilih.
>
> **(c)**
>
> Automated cloud flow. Otomasi dipicu oleh peristiwa, yaitu kedatangan email dari orang tertentu.

#### Flow yang tidak terlihat

Seorang rekan membuat cloud flow kemarin. Hari ini ia membuka My flows dan tidak menemukan flow tersebut, padahal tidak ada yang menghapusnya. Jelaskan penyebab yang paling mungkin, langkah pemeriksaannya, dan kebiasaan yang mencegah masalah ini.

> [!example]- Jawaban
> Penyebab yang paling mungkin adalah rekan tersebut sedang berada di environment yang berbeda.
>
> Alasannya, flow yang dibuat di satu environment tidak terlihat dari environment lain.
>
> Langkah pemeriksaannya adalah membuka environment switcher di dekat sisi kanan header, lalu berpindah ke environment tempat flow dibuat.
>
> Kebiasaan pencegahnya adalah memastikan environment yang benar sebelum membuat flow.
>
> Alasannya, komponen tidak mudah dipindahkan dari satu environment ke environment lain.

#### Jenis approval

Sebuah expense report memerlukan tanggapan dari tiga approver: Rina, Sandi, dan Tomi. Untuk setiap jenis approval berikut, jelaskan kapan action setelah Start and wait for an approval berjalan bila Sandi menolak lebih dahulu, sementara Rina dan Tomi belum merespons.

(a) Approve/Reject - Everyone must approve.

(b) Approve/Reject - First to respond.

(c) Sequential approval dengan urutan Rina, Sandi, lalu Tomi.

> [!example]- Jawaban
> **(a)**
>
> Action berikutnya langsung berjalan, karena pada jenis ini action berikutnya berjalan setelah semua approver merespons atau saat terjadi satu penolakan.
>
> **(b)**
>
> Penolakan Sandi sudah menyelesaikan permintaan, karena persetujuan atau penolakan oleh satu approver menyelesaikan permintaan.
>
> **(c)**
>
> Situasi ini tidak dapat terjadi.
>
> Sandi baru menerima permintaan setelah Rina merespons, karena tiap approver harus merespons sebelum permintaan berpindah ke approver berikutnya.
>
> Action berikutnya berjalan setelah semua approver dalam urutan merespons.

#### Strategi penanganan error

Sebuah flow memperbarui baris di Excel, lalu mengirim laporan. Untuk setiap masalah berikut, sebutkan strategi penanganan error yang paling tepat dan alasannya.

(a) Layanan Excel kadang tidak merespons selama beberapa saat karena gangguan jaringan.

(b) Enam action yang saling terkait harus ditangani bersama bila salah satunya gagal.

(c) Data yang rusak terdeteksi, dan flow tidak boleh menjalankan action apa pun lagi.

(d) Tim perlu menerima email bila action Update a row gagal.

> [!example]- Jawaban
> **(a)**
>
> Retry policy, sebaiknya eksponensial.
>
> Gangguan ini adalah kegagalan transien, dan interval yang makin panjang memberi waktu bagi masalah untuk pulih tanpa membebani sistem.
>
> **(b)**
>
> Scope dengan pola try-catch. Keenam action ditempatkan di scope Try, dan scope Catch dikonfigurasi untuk berjalan bila scope Try gagal.
>
> **(c)**
>
> Action Terminate dengan status `Failed`, beserta status dan pesan yang menjelaskan alasan kegagalan, sehingga tidak ada action lanjutan.
>
> **(d)**
>
> Pengaturan Run after pada action pengirim email, yang diatur agar berjalan ketika Update a row gagal.

### Soal penerapan

#### Mengevaluasi expression

Tentukan hasil setiap expression berikut dan jelaskan langkah evaluasinya.

(a) `and(greater(1,10),equals(0,0))`

(b) `lessOrEquals(10,10)`

(c) `not(contains('200 Success','Fail'))`

(d) `if(greaterOrEquals(10,100), 'lunas', 'belum')`

> [!example]- Jawaban
> **(a)**
>
> Evaluasi argumen: `greater(1,10)` bernilai false, dan `equals(0,0)` bernilai true.
>
> Hasil: `and` hanya true bila kedua argumen true, sehingga hasilnya false.
>
> **(b)**
>
> Hasil: true, karena argumen pertama sama dengan argumen kedua.
>
> **(c)**
>
> Evaluasi argumen: string `200 Success` tidak memuat `Fail`, sehingga `contains` bernilai false.
>
> Hasil: `not` membalik nilai tersebut menjadi true.
>
> **(d)**
>
> Evaluasi kondisi: `greaterOrEquals(10,100)` bernilai false, karena 10 tidak lebih besar atau sama dengan 100.
>
> Hasil: `if` mengembalikan nilai untuk kondisi false, yaitu `belum`.

#### Pengingat pembayaran

Sebuah flow memakai expression berikut pada setiap baris tabel penggantian biaya.

```text
@and(greater(item()?['Due'], item()?['Paid']), less(item()?['DueDate'], addDays(utcNow(),1)))
```

Flow berjalan saat `utcNow()` bernilai 10 Maret 2026 pukul 08.00 UTC. Isi tabelnya sebagai berikut.

| Nama | Due | Paid | DueDate (UTC) |
|---|---|---|---|
| Dewi | 100 | 100 | 10 Maret 2026, 20.00 |
| Eko | 100 | 40 | 11 Maret 2026, 06.00 |
| Fajar | 100 | 70 | 13 Maret 2026, 00.00 |
| Gita | 100 | 0 | 9 Maret 2026, 00.00 |

Tentukan siapa saja yang menerima email pengingat, lalu jelaskan satu hal yang perlu diperhatikan pada hasil untuk Gita.

> [!example]- Jawaban
> Batas waktu: `addDays(utcNow(),1)` bernilai 11 Maret 2026 pukul 08.00 UTC.
>
> Dewi: `greater` bernilai false karena tagihan sudah lunas, sehingga `and` bernilai false.
>
> Eko: `greater` bernilai true dan `less` bernilai true, sehingga `and` bernilai true.
>
> Fajar: `greater` bernilai true, tetapi `less` bernilai false karena tenggat masih lebih dari sehari lagi, sehingga `and` bernilai false.
>
> Gita: `greater` bernilai true dan `less` bernilai true, sehingga `and` bernilai true.
>
> Hasil: Eko dan Gita menerima pengingat.
>
> Hal yang perlu diperhatikan: tenggat Gita sudah lewat.
>
> Expression `less` tetap bernilai true untuk tanggal yang sudah lewat, sehingga flow juga mengirim pengingat untuk tagihan yang terlambat.

#### Menghapus baris kosong

Tabel tugas memiliki empat baris berikut.

| Baris | Status | Assigned |
|---|---|---|
| R1 | (kosong) | (kosong) |
| R2 | `blocked` | (kosong) |
| R3 | (kosong) | `John Wonder` |
| R4 | `completed` | `Sari` |

(a) Tentukan baris yang dihapus bila kondisi memakai `@and(empty(item()?['Status']), empty(item()?['Assigned']))`.

(b) Tentukan baris yang dihapus bila `and` diganti dengan `or`, lalu jelaskan mengapa penggantian tersebut keliru untuk tujuan menghapus baris kosong.

> [!example]- Jawaban
> **(a)**
>
> Hanya R1 yang menghasilkan true, karena hanya R1 yang kedua kolomnya kosong. Jadi, hanya R1 yang dihapus.
>
> **(b)**
>
> Dengan `or`, R1, R2, dan R3 menghasilkan true karena setidaknya satu kolomnya kosong. Hanya R4 yang tetap ada.
>
> Penggantian ini keliru karena R2 dan R3 masih berisi data pada salah satu kolom.
>
> Baris kosong adalah baris yang kedua kolomnya kosong, sehingga kedua syarat harus terpenuhi bersama.

#### Jeda retry eksponensial

Sebuah action memakai retry policy eksponensial dengan interval awal satu menit. Asumsikan interval menjadi dua kali lipat pada setiap percobaan ulang, seperti pola satu, dua, dan empat menit, serta abaikan lama eksekusi action.

(a) Hitung jeda sebelum percobaan ulang kelima.

(b) Hitung jeda kumulatif sampai percobaan ulang kelima.

(c) Bandingkan dengan kebijakan fixed berinterval satu menit untuk lima percobaan ulang, lalu jelaskan makna perbedaannya.

> [!example]- Jawaban
> **(a)**
>
> Rumus: jeda sebelum percobaan ulang ke-$k$ adalah
>
> $$
> w_k = 2^{k-1} \text{ menit}
> $$
>
> Substitusi untuk $k=5$:
>
> $$
> w_5 = 2^{4} = 16 \text{ menit}
> $$
>
> **(b)**
>
> Rumus: jeda kumulatif adalah jumlah semua jeda.
>
> $$
> \begin{aligned}
> T_5 &= 1 + 2 + 4 + 8 + 16 \\
> &= 31 \text{ menit}
> \end{aligned}
> $$
>
> **(c)**
>
> Kebijakan fixed memberi jeda kumulatif
>
> $$
> 5 \times 1 = 5 \text{ menit}
> $$
>
> Kebijakan eksponensial memperpanjang periode retry dari 5 menjadi 31 menit dengan jumlah percobaan yang sama.
>
> Akibatnya, masalah sementara memiliki lebih banyak waktu untuk pulih, dan sistem tidak terbebani retry yang terlalu sering.

#### Batas desktop flow

Sebuah organisasi memicu desktop flow dari cloud flow melalui satu desktop flow connection. Organisasi tersebut berada di region China.

(a) Pada suatu menit, 150 cloud flow mencoba memicu desktop flow melalui connection tersebut. Berapa eksekusi yang melampaui batas yang didukung?

(b) Sebuah input variable berukuran 1,5 MB. Apakah ukuran ini masih di dalam batas, dan apakah jawabannya sama untuk region lain?

(c) Flow ini berjalan dalam run mode unattended. Sebutkan lisensi yang diperlukan dan siapa yang harus memilikinya.

> [!example]- Jawaban
> **(a)**
>
> Batas: 70 eksekusi desktop flow per menit untuk setiap connection.
>
> Hasil: $150 - 70 = 80$ eksekusi melampaui batas yang didukung.
>
> **(b)**
>
> Batas ukuran input untuk region China adalah 1 MB, sehingga input 1,5 MB melampaui batas.
>
> Di region lain batasnya 2 MB, sehingga input yang sama masih di dalam batas.
>
> **(c)**
>
> Unattended run memerlukan add-on unattended. Lisensi tersebut harus dimiliki oleh pembuat desktop flow connection.

#### Merancang flow pembersih tabel

Tim ingin flow yang setiap minggu menghapus baris tabel Excel dengan Status `completed` atau `unnecessary`. Susun urutan trigger dan action yang diperlukan, lalu jelaskan peran setiap langkah dan expression kondisinya.

> [!example]- Jawaban
> Trigger Recurrence pada scheduled cloud flow, dengan Repeat every bernilai 1 dan Week, menjalankan flow seminggu sekali.
>
> Action List rows present in a table (Excel Online (Business)) mengambil semua baris dari Location, Document Library, File, dan Table yang dipilih.
>
> Action Apply to each, dengan token `value` sebagai input, mengulang pemrosesan untuk setiap baris.
>
> Kontrol Condition di dalam Apply to each memakai expression berikut.
>
> `@or(equals(item()?['Status'], 'completed'), equals(item()?['Status'], 'unnecessary'))`
>
> Action Delete a row pada cabang True memakai Location, Document Library, File, dan Table yang sama, Key Column `PowerAppsId`, dan nilai dinamis `PowerAppsId`.
>
> Flow disimpan, lalu diuji dengan Test, Manually, dan Run flow, serta dipantau melalui Flow Runs Page.

## Latihan Power Apps

### Soal konsep

#### Alat perancang aplikasi

Seorang analis keuangan ingin membuat aplikasi pencatatan klaim biaya dengan menata sendiri setiap tombol dan isian di layar, sedangkan rekannya ingin menyusun aplikasi dengan mendefinisikan struktur navigasinya. Sebutkan jenis aplikasi dan alat perancang yang sesuai untuk masing-masing, lalu jelaskan perbedaannya.

> [!example]- Jawaban
> Analis pertama membutuhkan canvas app dengan Power Apps Studio.
>
> Di alat ini, pembuat menata komponen di atas permukaan desain, dengan pengalaman yang serupa dengan menyusun slide di PowerPoint.
>
> Rekannya membutuhkan model-driven app dengan app designer untuk model-driven app. Di alat ini, pembuat mendefinisikan sitemap dan menambahkan komponen.
>
> Perbedaannya terletak pada titik kendali. Canvas app dimulai dari tata letak antarmuka.
>
> Sebaliknya, model-driven app dimulai dari sitemap dan komponen.

#### Formula yang diperbarui sendiri

Sebuah label menampilkan total biaya dengan formula yang merujuk ke dua kotak isian. Pembuat tidak menulis event handler apa pun, tetapi label tetap berubah setiap kali isian diubah. Jelaskan mengapa hal ini terjadi dan sifat Power Fx apa yang mendasarinya.

> [!example]- Jawaban
> Properti label diperlakukan seperti sel Excel yang memiliki formula.
>
> Formula itu mengikat ekspresi ke properti label, sehingga label dihitung ulang otomatis setiap kali properti yang dirujuknya berubah.
>
> Sifat yang mendasarinya adalah declarative. Pembuat mendefinisikan hasil yang diinginkan.
>
> Sistem kemudian menentukan bagaimana dan kapan perhitungan dilakukan.
>
> Karena itu, event handler `OnChange` tidak diperlukan.

#### Peringatan yang tidak muncul

Seorang pembuat memakai `Set` untuk menyimpan hasil query, lalu menyaring hasil tersebut. Tidak ada segitiga kuning maupun garis bawah biru pada formulanya. Apakah ia dapat menyimpulkan bahwa query-nya didelegasikan? Jelaskan.

> [!example]- Jawaban
> Tidak. `With`, `UpdateContext`, dan `Set` membuat collection secara internal, dan collection tidak dapat ikut dalam delegasi.
>
> Kasus ini justru tidak menampilkan peringatan delegasi, sehingga ketiadaan tanda tidak membuktikan apa pun.
>
> Pembuat perlu menilai sendiri bagian query tersebut, misalnya dengan menguji aplikasi memakai Data row limit 1.

#### Memilih cara memakai data Excel

Tim akuntansi menyimpan daftar vendor di file Excel pada laptop. Mereka ingin datanya lebih aman dan tabelnya dapat dipakai ulang oleh aplikasi dan flow lain. Cara memakai data Excel mana yang paling sesuai? Sebutkan juga dua syarat yang harus diperhatikan sebelum memulai.

> [!example]- Jawaban
> Cara yang sesuai adalah mengunggah file Excel lewat Start with data > Upload file.
>
> Power Apps mengubah data menjadi tabel Dataverse, yang memberi keamanan lebih baik dan dapat dipakai ulang oleh aplikasi dan flow lain.
>
> Syarat pertama, data di Excel harus diformat sebagai tabel agar Power Apps dapat membacanya.
>
> Syarat kedua, ukuran file tidak boleh melebihi 5 GB.
>
> Excel Online (Business) tidak cocok di sini, karena koneksi itu hanya dapat memakai file yang tersimpan di cloud.

### Soal penerapan

#### Batas data pada tabel vendor

Tabel SharePoint `Vendors` memuat 3.000 record. Sebuah gallery memakai formula `Filter(Vendors, Len(Nama) > 5)`.

(a) Apakah formula ini dapat didelegasikan? Jelaskan.

(b) Dengan Data row limit bawaan, berapa record yang diperiksa dan berapa yang tidak pernah diperiksa?

(c) Bila Data row limit diubah ke nilai maksimum, berapa record yang diperiksa, dan apa risikonya?

> [!example]- Jawaban
> **(a)**
>
> Tidak.
>
> SharePoint mendukung delegasi dan `Filter` adalah fungsi yang dapat didelegasikan.
>
> Namun, `Len` termasuk fungsi manipulasi string yang tidak dapat didelegasikan.
>
> Karena satu bagian query nondelegable, tidak ada bagian query yang didelegasikan.
>
> **(b)**
>
> Rumus: record yang tidak diperiksa sama dengan jumlah record $n$ dikurangi batas.
>
> $$
> \text{tidak diperiksa} = n - \text{batas}
> $$
>
> Substitusi dengan batas bawaan 500 record:
>
> $$
> 3000 - 500 = 2500
> $$
>
> Hasil: 500 record diperiksa dan 2.500 record tidak pernah diperiksa, sehingga vendor yang cocok di luar 500 record pertama tidak tampil.
>
> **(c)**
>
> Nilai maksimum Data row limit adalah 10.000. Karena 3.000 tidak melebihi 10.000, seluruh 3.000 record diperiksa.
>
> Risikonya, seluruh data harus dikirim ke perangkat lebih dulu, sehingga kinerja aplikasi dapat menurun, terutama bila tabelnya lebar.
>
> Bila tabel kelak tumbuh melebihi 10.000 record, hasilnya kembali terpotong.

#### Menelusuri aplikasi Schedule

Gunakan aplikasi dua screen berbasis tabel `Schedule` (Volunteer: Vasquez, Ice, Myk, Li, Singh, Batye).

(a) Pengguna mengetik `ng` di kotak pencarian. Record mana yang tampil?

(b) Pengguna lalu memilih ikon plus. Apakah ikon tempat sampah tampil di ChangeScreen? Jelaskan dengan formula yang terlibat.

> [!example]- Jawaban
> **(a)**
>
> Fungsi `Search` menyaring record yang kolom `Volunteer`-nya mengandung teks `ng`. Dari enam nama, hanya `Singh` yang mengandung `ng`.
>
> Hasil: gallery menampilkan satu record, yaitu `Singh`.
>
> **(b)**
>
> Ikon plus menjalankan `NewForm(EditForm1);Navigate(ChangeScreen,ScreenTransition.None)`, sehingga form dibuka pada mode New.
>
> Properti `Visible` ikon tempat sampah adalah `EditForm1.Mode = FormMode.Edit`. Pada mode New, ekspresi ini tidak terpenuhi.
>
> Hasil: ikon tempat sampah tidak tampil. Ikon itu hanya tampil bila ChangeScreen dibuka lewat panah record, yang menjalankan `EditForm`.

#### Operator In dan locale

(a) Tentukan apakah `Filter(Accounts, Name in ["name1", "name2"])` dan `Filter(Accounts, PrimaryContact.Fullname in ["name1", "name2"])` dapat didelegasikan.

(b) Tulis ulang formula `SubmitForm(EditForm1); Navigate(ViewScreen, ScreenTransition.None)` untuk penulis yang memakai koma sebagai pemisah desimal.

> [!example]- Jawaban
> **(a)**
>
> Formula pertama didelegasikan, karena `In` dipakai pada kolom `Name` milik tabel dasar `Accounts`.
>
> Formula kedua tidak didelegasikan, karena kolom `Fullname` berada di tabel lain, yaitu `PrimaryContact`.
>
> **(b)**
>
> Pada locale dengan desimal koma, pemisah list menjadi titik koma dan operator chaining menjadi dua titik koma.
>
> Hasil: `SubmitForm(EditForm1);; Navigate(ViewScreen; ScreenTransition.None)`.

#### Strategi pengujian sebelum produksi

Sebuah aplikasi persetujuan biaya diuji dengan 200 record dan berjalan lancar. Di produksi, tabelnya akan memuat ratusan ribu record. Jelaskan mengapa uji dengan 200 record belum cukup, lalu usulkan satu pengaturan yang membantu menemukan masalah delegasi sejak pengujian.

> [!example]- Jawaban
> Dengan data kurang dari 500 record, formula apa pun memberi hasil benar karena seluruh data diproses secara lokal.
>
> Akibatnya, formula nondelegable tidak terlihat bermasalah selama pengujian.
>
> Di produksi, formula nondelegable hanya memproses record sampai Data row limit.
>
> Akibatnya, hasil `Filter` atau `Average` dapat tidak lengkap tanpa disadari pengguna.
>
> Pengaturan yang membantu adalah menyetel Data row limit ke 1 melalui Settings > General.
>
> Setiap bagian yang tidak dapat didelegasikan lalu hanya mengembalikan satu record, sehingga masalahnya mudah terlihat saat pengujian.

## Latihan Tata Kelola

### Soal konsep

#### Struktur dan batas pengendalian internal

Sebuah perusahaan baru saja menyusun kebijakan dan prosedur formal untuk melindungi asetnya.

**(a)** Sebutkan tiga unsur yang membentuk struktur pengendalian internal.

**(b)** Manajer perusahaan itu yakin bahwa sistem yang dirancang dengan baik membuat perusahaan bebas dari kerugian. Nilailah keyakinan tersebut.

> [!example]- Jawaban
> **(a)**
>
> Struktur pengendalian internal terdiri atas control environment, sistem akuntansi, dan prosedur yang disebut control activities.
>
> **(b)**
>
> Keyakinan itu keliru.
>
> Sistem pengendalian internal yang dirancang dan berjalan dengan baik hanya mengurangi risiko kerugian, bukan menghilangkannya.
>
> Meskipun demikian, sistem itu tetap perlu karena tanpanya terbuka peluang kecurangan, penyalahgunaan aset, dan korupsi oleh karyawan.

#### Peran dan akses database

Rina diberi peran Environment Maker di sebuah environment yang memiliki database Dataverse. Ia dapat membuat flow, tetapi tidak dapat membuka data di database environment tersebut. Jelaskan penyebabnya dan apa yang harus dilakukan.

> [!example]- Jawaban
> Peran Environment Maker memberi izin membuat sumber daya, seperti aplikasi, connection, custom connector, dan flow.
>
> Namun, pengguna dengan peran environment tidak otomatis mendapat akses ke database environment.
>
> Oleh karena itu, Rina harus diberi akses ke database secara terpisah.

#### Connector yang diblokir

Admin menetapkan data policy yang memblokir sebuah connector. Bandingkan akibatnya bagi maker yang sedang membuat flow baru dengan akibatnya bagi flow terjadwal yang sudah lama berjalan memakai connector itu.

> [!example]- Jawaban
> Pada design-time, maker tidak dapat menyimpan flow yang memakai connector itu dan menerima pesan galat bahwa connector diblokir kebijakan.
>
> Pada runtime, flow terjadwal yang memakai connection nonaktif menampilkan galat bahwa connection rusak.
>
> Bila maker mencoba memperbaiki connection itu, design-time tetap menolak karena connector diblokir kebijakan.
>
> Jadi, data policy berdampak pada pembuatan baru dan juga pada eksekusi flow yang sudah ada.

### Soal penerapan

#### Kasus Enron

Harga saham Enron turun dari 91 dolar menjadi kurang dari 1 dolar per saham.

**(a)** Hitung persentase penurunan minimal harga saham tersebut.

**(b)** Jelaskan kelemahan independensi yang terjadi antara Enron dan kantor akuntannya.

> [!example]- Jawaban
> **(a)**
>
> Rumus: penurunan minimal memakai harga akhir 1 dolar.
>
> $$
> \text{penurunan} = \frac{\text{harga awal}-\text{harga akhir}}{\text{harga awal}}\times 100\%
> $$
>
> Substitusi:
>
> $$
> \frac{91-1}{91}\times 100\% \approx 98{,}9\%
> $$
>
> Hasil: karena harga akhirnya kurang dari 1 dolar, penurunan sebenarnya lebih dari 98,9 persen.
>
> **(b)**
>
> Enron dan Arthur Andersen tidak menjaga independensi yang memadai.
>
> Penyebabnya, Arthur Andersen memberi banyak layanan audit sekaligus konsultasi kepada Enron.

#### Rotasi pimpinan audit

Anggaplah sebuah perusahaan publik di Amerika Serikat tunduk pada Sarbanes-Oxley Act. Seorang auditor mulai memimpin audit perusahaan itu pada tahun buku 2018.

**(a)** Tentukan tahun terakhir ia boleh memimpin audit tanpa jeda.

**(b)** Tentukan tahun paling cepat ia boleh memimpin audit klien yang sama lagi.

**(c)** Jelaskan apakah aturan ini otomatis berlaku bagi perusahaan di Indonesia.

> [!example]- Jawaban
> **(a)**
>
> Aturan: pimpinan audit memimpin paling lama tujuh tahun.
>
> Hitungan: tujuh tahun sejak 2018 adalah 2018 sampai 2024.
>
> Hasil: tahun terakhir adalah 2024.
>
> **(b)**
>
> Aturan: setelah tujuh tahun, pimpinan audit harus berhenti dua tahun.
>
> Hitungan: jeda berlangsung pada 2025 dan 2026.
>
> Hasil: ia paling cepat memimpin lagi pada 2027.
>
> **(c)**
>
> Tidak. SOX adalah hukum Amerika Serikat dan menurut sumber hanya berlaku bagi perusahaan publik.
>
> SOX hanya menjadi contoh regulasi yang menuntut pengendalian internal.

#### Memilih tipe environment

Tim keuangan memiliki tiga kebutuhan berikut.

**(a)** Flow rekap bulanan yang menjadi tumpuan proses tutup buku.

**(b)** Pengujian singkat sebuah ide yang dimulai pada 2 Maret 2026 memakai trial environment. Tentukan pula tanggal kedaluwarsanya.

**(c)** Flow percobaan sederhana milik seorang staf yang belum dipakai untuk proses bisnis.

> [!example]- Jawaban
> **(a)**
>
> Pilih production environment, karena environment yang menjadi tumpuan organisasi sebaiknya production.
>
> Default environment tidak cocok karena tidak memberi jaminan backup dan tidak boleh dipakai untuk beban kerja production.
>
> **(b)**
>
> Aturan: trial environment kedaluwarsa setelah 30 hari.
>
> Hitungan: 30 hari setelah 2 Maret 2026 adalah 1 April 2026.
>
> Hasil: trial environment kedaluwarsa pada 1 April 2026.
>
> **(c)**
>
> Default environment memadai, karena environment ini ditujukan untuk eksperimen dan pengembangan aplikasi ringan.

#### Waktu penerapan data policy

Admin menyimpan data policy baru pada 1 Juni 2026 pukul 08.00.

**(a)** Tentukan kapan kebijakan itu umumnya sudah berlaku dan kapan paling lambat berlaku.

**(b)** Jelaskan apa yang terjadi pada flow yang melanggar kebijakan setelah pelanggarannya terdeteksi.

> [!example]- Jawaban
> **(a)**
>
> Aturan: penerapan umumnya selesai dalam satu jam, dan kasus terburuk memerlukan hingga 24 jam.
>
> Hasil umum: kebijakan berlaku sekitar 1 Juni 2026 pukul 09.00.
>
> Hasil terburuk: kebijakan berlaku paling lambat 2 Juni 2026 pukul 08.00.
>
> **(b)**
>
> Flow yang melanggar ditempatkan pada status suspended atau quarantine sehingga tidak dapat beroperasi.
>
> Bila kebijakan memblokir seluruh connector, connection-nya juga disetel ke status disabled.

#### Memindahkan flow ke production

Tim keuangan telah menyelesaikan flow di sandbox environment dan ingin memindahkannya ke production environment dengan cara ALM Power Platform. Jelaskan mekanisme yang dipakai, syarat environment-nya, dan tempat komponen seharusnya disimpan sebagai sumber kebenaran.

> [!example]- Jawaban
> Mekanisme: flow dimasukkan ke sebuah solution, lalu solution diekspor dari sandbox dan diimpor ke production.
>
> Syarat: sandbox dan production harus memiliki database Dataverse agar fitur dan alat ALM Power Platform dapat dipakai.
>
> Penyimpanan: source control seharusnya menjadi sumber kebenaran untuk menyimpan dan berkolaborasi pada komponen.
