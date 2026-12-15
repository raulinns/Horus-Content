---
title: Peran dan Alur Kerja
mode: mendalam
layout: berlapis
---

## Peran dan konteks kerja

**Finance Automation Intern di PT Zurich Topas Life membantu keuangan beralih dari ==spreadsheet manual== ke ==alur kerja otomatis== yang mencakup proses dari hulu ke hilir.**

> [!note]- Penjelasan
> Finance Automation Intern ditempatkan di PT Zurich Topas Life, yaitu entitas asuransi jiwa dalam grup Zurich Indonesia. Tujuan peran ini adalah membantu fungsi keuangan beralih dari pekerjaan manual berbasis spreadsheet ke alur kerja otomatis. Alur kerja otomatis tersebut diharapkan lebih cepat, lebih akurat, dan lebih mudah ditelusuri daripada pekerjaan manual yang digantikannya.
>
> Kebutuhan akan otomasi muncul dari bentuk data yang diterima tim keuangan. Tim ini menerima data dari berbagai divisi dan sistem, misalnya data premi, klaim, biaya operasional, reimbursement (penggantian biaya), dan laporan keuangan. Data tersebut juga datang dalam format yang beragam, yaitu CSV, Excel, dan ekspor dari sistem inti.
>
> Peran intern mencakup proses dari hulu ke hilir, bukan hanya satu tahap tertentu. Alur kerja yang dibangun intern menarik data, membersihkannya, mengolahnya, lalu menyajikannya secara otomatis. Dengan demikian, tanggung jawab intern dimulai dari pengambilan data di sumbernya dan berakhir pada hasil yang dibaca oleh tim keuangan.
>
> Fokus area kerja intern masih berupa dugaan. Fokus itu diperkirakan mencakup akuntansi dan pelaporan, serta perencanaan dan pengukuran kinerja, tetapi hal ini belum terkonfirmasi dari sumber resmi dan perlu ditanyakan kepada HR.

> [!example] Contoh
> Dibuat penulis. Tim keuangan menerima data klaim sebagai ekspor dari sistem inti dan data biaya operasional sebagai berkas Excel. Bila keduanya diolah secara manual di spreadsheet, setiap tahap dikerjakan dengan tangan. Alur kerja otomatis menarik, membersihkan, mengolah, dan menyajikan kedua data itu tanpa langkah manual tersebut. Contoh ini menunjukkan bahwa otomasi mencakup seluruh alur dari hulu ke hilir, bukan satu tahap saja.

> [!warning] Miskonsepsi umum
> Keyakinan yang keliru adalah bahwa intern hanya mengotomasi satu tahap, misalnya penyusunan laporan akhir. Pernyataan yang benar adalah bahwa intern menyederhanakan proses dari hulu ke hilir, yaitu sejak data ditarik dari sumbernya sampai data itu disajikan.

## Memetakan dan memilih proses

**Intern ==memetakan proses manual== bersama tim keuangan dan hanya mengotomasi proses yang layak, lalu mendokumentasikan solusinya agar ==tetap dapat dipelihara== setelah magang.**

Urutan kerja intern dapat diringkas sebagai berikut.

1. Memetakan proses manual bersama tim keuangan.
2. Memilih proses yang layak diotomasi.
3. Membangun alur kerja yang menarik, membersihkan, mengolah, dan menyajikan data.
4. Mendokumentasikan solusi, memperbaiki error, dan berkoordinasi dengan tim keuangan agar otomasi sesuai dengan aturan bisnis dan tetap dapat dipelihara.

> [!note]- Penjelasan
> Pekerjaan dari hulu ke hilir tersebut tidak dimulai dengan membangun otomasi. Langkah pertama intern adalah memetakan proses manual bersama tim keuangan. Langkah berikutnya adalah memilih proses yang layak diotomasi. Artinya, tidak semua proses manual menjadi target otomasi.
>
> Setelah proses dipilih, intern membangun alur kerja yang mengotomasi pengambilan, pembersihan, pengolahan, dan penyajian data. Pekerjaan intern tidak berhenti ketika alur kerja itu berjalan. Intern juga mendokumentasikan setiap solusi yang dibangun dan memperbaiki error yang muncul pada otomasi. Selain itu, intern berkoordinasi dengan tim keuangan agar otomasi sesuai dengan aturan bisnis.
>
> Dokumentasi dan koordinasi menjadi bagian dari pekerjaan karena satu syarat: otomasi harus tetap dapat dipelihara setelah masa magang selesai.

> [!warning] Miskonsepsi umum
> Keyakinan yang keliru adalah bahwa pekerjaan selesai ketika otomasi berhasil dijalankan. Pernyataan yang benar adalah bahwa otomasi harus tetap dapat dipelihara setelah masa magang selesai, sehingga dokumentasi, perbaikan error, dan koordinasi dengan tim keuangan termasuk dalam pekerjaan.

> [!warning] Miskonsepsi umum
> Keyakinan yang keliru adalah bahwa setiap proses manual harus diotomasi. Pernyataan yang benar adalah bahwa intern memilih proses yang layak diotomasi setelah memetakan proses manual bersama tim keuangan.

## Pola ETL dan bentuk output

**Alur kerja mengikuti pola ==ETL== (extract, transform, load), dan ==transform== adalah tahap tempat data distandarkan dan divalidasi sebelum dimuat ke output.**

| Kegiatan alur kerja | Tahap ETL | Isi tahap |
| --- | --- | --- |
| Menarik data | Extract | Data diambil dari sumbernya |
| Membersihkan dan mengolah data | Transform | Data distandarkan dan divalidasi |
| Menyajikan data | Load | Data dimuat ke laporan atau basis data tujuan |

> [!note]- Penjelasan
> Alur kerja yang dibangun pada langkah ketiga mengikuti pola ETL, yaitu extract, transform, load. Pada tahap extract, data diambil dari sumbernya. Pada tahap transform, data distandarkan dan divalidasi. Pada tahap load, data dimuat ke laporan atau basis data tujuan. Keempat kegiatan alur kerja pada bagian sebelumnya dapat dipadankan dengan ketiga tahap ini, seperti yang ditunjukkan oleh tabel di atas.
>
> Tabel tersebut adalah padanan penulis. Pola yang terlihat adalah bahwa dua kegiatan, yaitu membersihkan dan mengolah, berada dalam satu tahap transform, sehingga transform menjadi tahap tempat data distandarkan dan divalidasi sebelum dimuat.
>
> Tool yang dipakai pada setiap tahap sebagian besar masih berupa dugaan. Tool yang paling mungkin dipakai berasal dari ekosistem Microsoft, karena Zurich Indonesia diketahui menggunakan Power Automate, Power Apps, dan RPA untuk otomasi internal; penggunaan ini terverifikasi secara tidak langsung. Pengolahan data dilakukan dengan Excel dan SQL, dan dapat dilengkapi Python untuk pengolahan yang lebih kompleks. Hasilnya diduga disajikan melalui dashboard seperti Power BI, tetapi penggunaan Power BI belum terkonfirmasi dari sumber resmi. Penggunaan Power Query, VBA, dan UiPath juga belum terkonfirmasi dari sumber resmi. Cara memakai tool tersebut dibahas pada Materi [Power Query](power-query.md), [Power BI](power-bi.md), [Power Automate](power-automate.md), dan [Power Apps](power-apps.md).

Output akhir alur kerja ini dapat berupa salah satu bentuk berikut.

- Laporan rutin yang tersusun otomatis.
- Hasil rekonsiliasi beserta daftar pengecualian.
- Dashboard KPI keuangan.
- Notifikasi dan alur persetujuan.

> [!example] Contoh
> Dibuat penulis. Data premi dalam CSV dan data klaim dari ekspor sistem inti diambil dari sumbernya (extract). Kedua data itu kemudian distandarkan dan divalidasi (transform). Terakhir, data dimuat ke dashboard KPI keuangan (load). Contoh ini menunjukkan bahwa standardisasi dan validasi terjadi sebelum data sampai ke output akhir.

> [!warning] Miskonsepsi umum
> Keyakinan yang keliru adalah bahwa Power BI, Power Query, VBA, dan UiPath pasti dipakai di tempat magang. Pernyataan yang benar adalah bahwa penggunaan keempat tool itu belum terkonfirmasi dari sumber resmi; yang terverifikasi secara tidak langsung hanyalah Power Automate, Power Apps, dan RPA.

## Kemampuan yang dibutuhkan

**Posisi ini membutuhkan ==kemampuan teknis==, ==kemampuan nonteknis==, dan ==dasar akuntansi==; dasar akuntansi menjadi kesenjangan terbesar bagi mahasiswa IT.**

| Kelompok | Isi | Status |
| --- | --- | --- |
| Teknis | SQL, Excel tingkat lanjut, dasar pemrograman seperti Python | Excel, SQL, dan Python cukup terverifikasi |
| Teknis | Kemauan mempelajari Power Automate dan Power BI dengan cepat | Penggunaan Power BI belum terkonfirmasi |
| Nonteknis | Analisis proses, ketelitian terhadap akurasi data, dokumentasi yang rapi, komunikasi dengan pengguna nonteknis | Menentukan keberhasilan |
| Pengetahuan | Dasar akuntansi: jurnal, buku besar, rekonsiliasi | Kesenjangan terbesar bagi mahasiswa IT |

> [!note]- Penjelasan
> Bentuk pekerjaan di atas menentukan kemampuan yang dibutuhkan. Posisi ini cocok untuk mahasiswa IT karena intinya adalah data dan otomasi, bukan analisis keuangan murni. Kemampuan yang dibutuhkan dapat dikelompokkan menjadi tiga, yaitu kemampuan teknis, kemampuan nonteknis, dan pengetahuan dasar akuntansi.
>
> Kemampuan teknis meliputi SQL, Excel tingkat lanjut, dan dasar pemrograman seperti Python; kebutuhan Excel, SQL, dan Python ini cukup terverifikasi. Selain itu, dibutuhkan kemauan mempelajari Power Automate dan Power BI dengan cepat.
>
> Di samping kemampuan teknis, kemampuan nonteknis yang menentukan keberhasilan adalah analisis proses, ketelitian terhadap akurasi data, dokumentasi yang rapi, dan komunikasi dengan pengguna nonteknis. Kemampuan ini sejalan dengan langkah kerja intern, yaitu memetakan proses bersama tim keuangan, mendokumentasikan solusi, dan berkoordinasi dengan tim keuangan.
>
> Kesenjangan terbesar bagi mahasiswa IT justru ada pada dasar akuntansi, seperti jurnal, buku besar, dan rekonsiliasi. Dasar akuntansi perlu dipelajari agar arti angka yang diolah dapat dipahami; topik ini dibahas pada Materi [Dasar Akuntansi](dasar-akuntansi.md).
>
> Sifat data juga menuntut kehati-hatian. Data keuangan perusahaan asuransi bersifat sensitif dan diawasi regulator. Karena itu, setiap otomasi perlu memperhatikan kontrol akses, jejak audit, dan integritas data; topik ini dibahas pada Materi [Tata Kelola](tata-kelola.md).
>
> Tabel tersebut menunjukkan bahwa kemampuan teknis tidak berdiri sendiri. Kemampuan nonteknis dan dasar akuntansi diperlukan agar otomasi yang dibangun sesuai dengan proses dan arti angka keuangan.

> [!warning] Miskonsepsi umum
> Keyakinan yang keliru adalah bahwa mahasiswa IT tidak perlu memahami akuntansi karena intinya adalah data dan otomasi. Pernyataan yang benar adalah bahwa dasar akuntansi justru menjadi kesenjangan terbesar, karena tanpa dasar itu arti angka yang diolah tidak dapat dipahami.

## Hal yang perlu dikonfirmasi

**Keterangan pada Materi ini memiliki ==tingkat kepastian== berbeda: tool penyajian seperti Power BI, fokus area, dan durasi magang ==belum terkonfirmasi== dan perlu ditanyakan kepada HR.**

| Hal | Status |
| --- | --- |
| Power Automate, Power Apps, RPA | Terverifikasi secara tidak langsung |
| Excel, SQL, Python | Cukup terverifikasi |
| Power BI, Power Query, VBA, UiPath | Belum terkonfirmasi dari sumber resmi |
| Fokus area kerja | Diperkirakan, belum terkonfirmasi dari sumber resmi |
| Durasi magang | Belum terkonfirmasi dari sumber resmi |

> [!note]- Penjelasan
> Beberapa keterangan pada Materi ini memiliki tingkat kepastian yang berbeda. Penggunaan Power Automate, Power Apps, dan RPA di Zurich Indonesia sudah terverifikasi secara tidak langsung. Kebutuhan Excel, SQL, dan Python cukup terverifikasi. Sebaliknya, penggunaan Power BI, Power Query, VBA, dan UiPath belum terkonfirmasi dari sumber resmi. Fokus area kerja juga belum terkonfirmasi dari sumber resmi dan hanya diperkirakan, dan durasi magang belum terkonfirmasi dari sumber resmi.
>
> Tabel tersebut menunjukkan bahwa keterangan tentang tool penyajian (Power BI), fokus area, dan durasi magang adalah dugaan. Hal yang belum terkonfirmasi tersebut perlu ditanyakan kepada HR.

> [!warning] Miskonsepsi umum
> Keyakinan yang keliru adalah bahwa semua tool yang disebut pada Materi ini memiliki kepastian yang sama. Pernyataan yang benar adalah bahwa Power Automate, Power Apps, dan RPA terverifikasi secara tidak langsung, sedangkan Power BI, Power Query, VBA, dan UiPath belum terkonfirmasi dari sumber resmi.

Soal terkait: Latihan Peran dan Alur Kerja pada Question Map.
