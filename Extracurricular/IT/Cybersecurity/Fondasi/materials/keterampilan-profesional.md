---
title: Keterampilan profesional dan karier
mode: mendalam
layout: berlapis
---

## Dokumen kerja sebagai keterampilan teknis

**Praktik kerja perusahaan diwujudkan dalam enam ==dokumen kerja==: ticket, change record, handover note, runbook step, post-mortem, dan access request.**

> [!note]- Penjelasan
> Keenam dokumen itu jarang diajarkan secara eksplisit. Kampus umumnya mengajarkan teknologi dan menyerahkan keterampilan ini kepada pekerjaan pertama, tempat seorang manajer meminta "put it in the ticket" dan menganggap pegawai baru sudah tahu artinya. Materi ini karena itu membahas setiap dokumen sebagai formulir kosong beserta contoh isiannya.
>
> Template dalam materi ini hanya titik awal. Setiap perusahaan menjalankan praktik yang sama dengan nama dan alat yang berbeda, sehingga template perusahaan tempat bekerja yang berlaku. Contoh yang dipakai juga bersifat rekaan dan memakai alamat dokumentasi RFC 5737 (`192.0.2.0/24`, `198.51.100.0/24`, dan `203.0.113.0/24`), yaitu alamat yang tidak pernah dimiliki host nyata.
>
> Sumber materi ini juga memakai proyek penulis sumber sendiri sebagai pembanding. Proyek itu adalah lab satu orang yang memiliki kebiasaannya, misalnya pull request yang ditinjau, rencana tertulis sebelum apply, dan runbook, tetapi tanpa seremoni perusahaan seperti CAB dan on-call.

**Di perusahaan, ==arti selesai== adalah ticket ditutup, target layanan terpenuhi, dan auditor puas, bukan sekadar sistem berjalan.**

| Aspek | Di perusahaan |
| --- | --- |
| Arti "selesai" | Ticket ditutup, target layanan terpenuhi, auditor puas |
| Tempat bertanya | Kolega yang bernama, channel tim, engineer on-call |
| Ukuran kinerja | Reliability, risiko yang berkurang, waktu yang dihemat, biaya yang terkendali, ticket yang ditutup |

Baris pertama dan ketiga bertumpu pada catatan: selesai berarti ticket ditutup, target layanan terpenuhi, dan auditor puas, sedangkan ticket yang ditutup juga menjadi ukuran kinerja. Dokumen kerja yang dibahas berikutnya adalah bentuk catatan itu.

**Pada minggu pertama, tidak ada yang mengharapkan pegawai baru mengenal sistem; yang diharapkan adalah ==mencari tahu dengan aman==.**

> [!note]- Penjelasan
> Cara perubahan benar-benar terjadi di sebuah tim paling baik dipelajari dari sepuluh perubahan terakhir yang di-merge, karena perubahan itu lebih jujur daripada kebijakan tertulis. Untuk pertanyaan lain, pegawai baru mencari bantuan dengan urutan dokumentasi, riwayat ticket, rekan, pemilik sistem, orang on-call, lalu manajer.
>
> Setiap langkah dalam urutan itu diberi waktu yang terbatas. Penulis sumber menyebut aturan umum 15 sampai 30 menit sebelum bertanya, dan angka ini ditandai sebagai perkiraan penulis sumber. Batas waktu itu penting karena orang lebih mau membantu penanya yang jelas sudah berusaha sendiri.

## Ticket yang baik dan triage

**==Ticket== adalah catatan bernomor untuk satu permintaan, gangguan, atau tugas, dan aturan "no ticket, no work" berlaku karena pekerjaan tanpa catatan tidak dapat diprioritaskan, diserahterimakan, atau diaudit.**

> [!note]- Penjelasan
> Ringkasan katalog merumuskan ticket sebagai item kerja yang dilacak. Nomor ticket adalah intinya: orang cukup menyebut nomornya alih-alih menceritakan ulang masalah, dan catatan itu menyimpan siapa melakukan apa dan kapan.

**Ticket yang baik menjawab ==enam pertanyaan== tanpa percakapan lanjutan, sehingga orang asing dapat melakukan triage dalam dua menit.**

| Pertanyaan | Yang ditulis |
| --- | --- |
| Apa yang terjadi atau dibutuhkan? | Judul berisi kata kerja, objek, dan lokasi |
| Apa yang diharapkan? | Perilaku yang semestinya terjadi |
| Apa yang sebenarnya terjadi? | Pesan error persis seperti aslinya, disalin dan tidak diparafrasakan |
| Siapa dan berapa orang terdampak? | Jumlah orang terdampak, yang menentukan urgensi |
| Bagaimana cara melihatnya? | Langkah untuk memunculkan masalah |
| Apa yang sudah dicoba dan apa yang berubah? | Upaya yang sudah dilakukan dan perubahan terakhir |

> [!note]- Penjelasan
> Setiap baris tabel menjawab satu pertanyaan yang jika tidak ditulis harus ditanyakan ulang oleh orang yang mengambil ticket. Judul seperti "Help" atau "It's broken" tidak menyebut kata kerja, objek, maupun lokasi, sehingga bukan judul. Pesan error disalin persis, tidak diparafrasakan. Jumlah orang terdampak ditulis karena angka itulah yang menentukan urgensi.
>
> Password, token, atau key tidak boleh ditulis di ticket, karena ticket dibaca banyak orang, disimpan bertahun-tahun, dan sering dapat dicari. Bila secret menjadi bagian dari masalah, ticket cukup menyebut secret mana dan di mana secret itu disimpan, sedangkan nilainya dikirim lewat alat secret yang disetujui. Secret yang terlanjur ditempel di ticket dianggap bocor: beri tahu pemiliknya dan minta secret itu diganti.
>
> Struktur yang sama juga berlaku saat meminta bantuan lewat chat. Satu pesan yang memuat semua bagian lebih baik daripada lima pesan "hey, got a minute?".

> [!example] Contoh
> Adaptasi dari sumber (ticket rekaan). Ticket lemah berjudul "Report broken" dengan isi "The report doesn't work. Please fix ASAP!!". Ticket yang lebih baik berjudul "Monthly sales report fails with timeout since 09:00 today", menyalin pesan "Request timed out (504)", dan menyebut bahwa sekitar 12 orang tim finance terdampak menjelang tutup buku hari Jumat. Menurut sumber, ticket kedua dapat ditriase orang asing dalam dua menit, sedangkan ticket pertama tidak menyebut error, dampak, maupun langkah untuk melihat masalahnya.

**==Severity== mengukur dampak, sedangkan ==priority== mengukur urgensi; pelapor menulis dampak dengan kata sederhana dan menyerahkan priority kepada triager.**

| Kasus rekaan | Severity | Priority | Alasan perbedaan |
| --- | --- | --- | --- |
| Salah ketik di judul halaman depan publik | Rendah | Bisa tinggi | Kerugian fungsional kecil, tetapi bisnis ingin citranya segera diperbaiki |
| Crash yang menimpa satu dari seribu pengguna | Tinggi bagi mereka | Sedang | Parah bagi yang terkena, tetapi jarang terjadi |

> [!note]- Penjelasan
> Definisi kedua istilah ini mengikuti panduan Atlassian yang dikutip sumber: severity adalah ukuran dampak, yaitu seberapa besar kerugian, sedangkan priority adalah ukuran urgensi, yaitu seberapa cepat dan dalam urutan apa masalah diperbaiki. Tabel menunjukkan bahwa keduanya sering sejalan tetapi dapat berbeda.
>
> Pelapor menyerahkan priority kepada triager karena hanya triager yang melihat seluruh antrean. Skala angkanya berbeda antarperusahaan; SEV 1 sampai 3 atau 1 sampai 5 lazim dipakai, dan pernyataan ini ditandai sebagai perkiraan penulis sumber.

**==Triage== adalah penyortiran antrean: membaca ticket baru, memastikan kejelasannya, menetapkan severity dan priority, menunjuk pemilik, dan meminta informasi yang kurang.**

> [!tip]- Turunan
> Karena triage adalah pekerjaan antrean, sebagian tim mengukurnya dengan time to first response dan time to resolution terhadap SLA, yaitu target layanan yang dijanjikan.

> [!warning] Miskonsepsi umum
> Pelapor sering mengira kata "URGENT" di judul mempercepat penanganan. Kenyataannya, kata itu tidak membuat masalah mendesak dan justru menghabiskan kepercayaan yang kelak dibutuhkan; yang membantu triager adalah dampak yang ditulis dengan jelas.

## Change request dan klasifikasinya

**==Change request== (RFC, request for change) adalah usulan perubahan yang tertulis, dan jenisnya menentukan jalur persetujuan.**

| Jenis | Arti | Persetujuan |
| --- | --- | --- |
| Standard change | Jenis perubahan yang sudah disetujui sebelumnya, berisiko rendah, dan berulang | Disetujui sebelumnya sebagai jenis, dengan prosedur tertulis |
| Normal change | Perubahan yang dinilai setiap kali diajukan | Dibaca dan disetujui lebih dahulu oleh orang yang wewenangnya sepadan dengan risiko |
| Emergency change | Perubahan lewat jalur cepat | Disetujui orang on-call, tetap dicatat, dan ditinjau sesudahnya |

> [!note]- Penjelasan
> Ringkasan katalog merumuskan change management sebagai perubahan yang ditinjau dan dicatat. Kolom terakhir tabel menunjukkan bahwa perbedaan utama ketiga jenis terletak pada kapan dan oleh siapa perubahan disetujui.

**Perubahan hanya ==standard== bila tercantum dalam daftar jenis pra-setuju dengan prosedur tertulis; selain itu perubahan bukan standard, sekecil apa pun kelihatannya.**

1. Periksa apakah perubahan ada di daftar jenis pra-setuju dengan prosedur tertulis. Bila ada, perubahan itu standard.
2. Periksa apakah sesuatu rusak atau diserang saat ini dan menunggu siklus normal akan memperburuknya. Bila ya, perubahan itu mungkin emergency.
3. Bila kedua syarat tidak terpenuhi, perubahan itu normal.
4. Apa pun jenisnya, pastikan rollback benar-benar ada; perubahan yang tidak dapat dibatalkan ditulis di catatan karena menaikkan risiko dan tingkat persetujuan.

![Diagram keputusan jenis change request: standard, emergency, atau normal, lalu pemeriksaan rollback](diagrams/keterampilan-profesional-jenis-change.svg)

Diagram ini menunjukkan mengapa normal menjadi jenis bawaan: perubahan sampai ke normal setiap kali kedua pertanyaan dijawab tidak, sedangkan standard dan emergency masing-masing memerlukan syarat yang tegas.

> [!note]- Penjelasan
> Urutan pemeriksaan ini menjelaskan mengapa hampir semua perubahan nyata bersifat normal. Standard adalah kategori sempit yang diperoleh dengan mendefinisikan dan mengulang sebuah prosedur, sedangkan emergency yang sebenarnya jarang terjadi; tim yang sering mengalaminya sedang menghadapi masalah lain.
>
> Emergency change tetap dicatat, disetujui oleh orang on-call, dan ditinjau sesudahnya. Bila salah satu langkah itu dilewati, jalur darurat berubah menjadi cara menghindari kontrol, yang dibahas pada bagian berikutnya.

> [!example] Contoh
> Adaptasi dari sumber (insiden rekaan). Pukul 02.10 sebuah sertifikat kedaluwarsa memutus sign-in. Engineer on-call menelepon ECAB, yaitu kelompok kecil approver on-call, mendapat persetujuan lisan, menerapkan perubahan, lalu menulis catatannya pagi itu juga. Kasus ini emergency karena menunggu rapat perubahan berikutnya berarti gangguan berjam-jam, sementara pencatatan dan persetujuan tetap dijalankan.

**==Rollback plan== berisi langkah persis untuk kembali ke keadaan sebelumnya beserta titik keputusan memakainya, sedangkan field ==Not verified== menyatakan terus terang apa yang tidak dapat diuji.**

> [!note]- Penjelasan
> Kedua bagian ini ditujukan kepada approver, yaitu orang lain selain pengaju yang berwenang menyetujui perubahan. Deskripsi perubahan terbaik memiliki bagian Not verified, karena bagian itu persis yang dibutuhkan approver untuk menilai sisa risiko. Rollback yang hanya berbunyi "revert" belum cukup; catatan nyata menyebut commit atau berkas yang dipulihkan, perintahnya, dan trigger untuk mundur.

> [!example] Contoh
> Adaptasi dari sumber. Contoh berikut berasal dari pull request di repositori proyek penulis sumber, dan klasifikasinya adalah bacaan penulis sumber untuk pengajaran. PR #8 menambah aturan firewall SSH (TCP 22) dan digolongkan normal karena firewall adalah batas keamanan. PR #147 mengubah lisensi dari MIT ke Apache-2.0 dan sebagian tidak dapat dibalik, sehingga rollback plan boleh menyatakan hal itu. Policy di PR #140 tidak berpengaruh sampai dipasang di pengaturan Spacelift, yang merupakan perubahan terpisah dengan catatannya sendiri.

> [!warning] Miskonsepsi umum
> Perubahan kecil sering disebut standard hanya karena ukurannya. Ukuran tidak menentukan jenis: standard mensyaratkan prosedur tertulis yang sudah disetujui sebelumnya, sehingga perubahan kecil di luar daftar itu tetap normal.

## Menguji dan mengakali kontrol perubahan

**Skrip ==reviewer checklist== gagal bila ada field wajib yang kosong pada change record, sehingga field yang hilang terlihat karena template menyediakan tempat untuknya.**

> [!abstract]- Prasyarat
> Bagian ini memakai `grep`, pipe, dan exit code dari [Pemrograman dan Scripting](pemrograman-dan-scripting.md).

| Jenis record | Field wajib |
| --- | --- |
| Semua jenis | Title, Type, Reason, Systems affected, Risk, Test evidence, Rollback, Approver |
| Tambahan untuk emergency | Incident, Review within |

Skrip membaca record berformat `Key: value`. Siklus build, break, dan detect berikut menunjukkan perilakunya pada record yang lengkap lalu pada record yang dirusak.

```bash
./check_change.sh records/chg-001.txt; echo "exit=$?"
# OK: records/chg-001.txt
# exit=0
grep -v '^Rollback' records/chg-001.txt > records/chg-002.txt
./check_change.sh records/chg-002.txt; echo "exit=$?"
# MISSING: Rollback
# exit=1
```

**Kontrol perubahan dapat diakali dengan ==melabeli emergency== untuk melewati antrean review atau dengan mengisi formulir tanpa kebenaran, karena pemeriksaan formulir hanya membuktikan field ada.**

> [!note]- Penjelasan
> Cara pertama memanfaatkan jalur emergency yang lebih cepat. Tandanya adalah jumlah emergency yang terus naik, dan skrip hanya menahannya dengan menuntut field Incident serta Review within. Cara kedua mengisi field itu dengan nilai yang tidak benar, misalnya `Incident: later`, sehingga skrip puas walaupun isinya tidak benar. Keterbatasan ini menjadi alasan pertahanan berikutnya melibatkan orang dan angka, bukan formulir saja.

**Pertahanan terhadap kedua cara itu melibatkan orang dan angka, termasuk ==separation of duties==, yaitu approver bukan penulis perubahan.**

| Pertahanan | Isi |
| --- | --- |
| Aturan retro-approval | Setiap emergency punya approver bernama saat itu dan review dalam beberapa hari kerja |
| Hitung emergency | Jumlah emergency change per bulan, misalnya `grep -il '^Type: *emergency' records/*.txt \| wc -l` |
| Nomor incident wajib | Orang selain pengaju memeriksa bahwa nomor incident itu ada |
| Separation of duties | Approver bukan penulis; branch protection menjadikannya aturan alat, bukan janji |
| Jalur normal yang cepat | Proses yang lambat untuk semua hal mengajari orang untuk melewatinya |

> [!note]- Penjelasan
> Batas waktu review emergency berbeda antarperusahaan; penulis sumber menyebut banyak perusahaan memakai satu sampai tiga hari kerja, dan angka ini ditandai sebagai perkiraan penulis sumber. Di sisi audit, auditor membedakan emergency asli dari normal change yang dilabel ulang dengan bukti yang tidak dapat ditulis belakangan, seperti page atau alert bertimestamp dan log chat.

## Handover note, runbook, dan on-call

**==Handover note== adalah catatan untuk orang yang mengambil alih pekerjaan, dan ujiannya adalah apakah penerus dapat melanjutkan tanpa menelepon penulisnya.**

> [!note]- Penjelasan
> Handover note ditulis saat shift on-call berakhir, saat cuti, atau saat pindah tim. Isinya pekerjaan yang sedang berjalan, pekerjaan yang menunggu orang lain, dan hal yang kemungkinan terjadi beberapa hari ke depan, beserta letak buktinya. Baris "Do not do" dan "Watch for" paling sering dilupakan, padahal kedua baris itulah yang paling menyelamatkan penerus.

**==Runbook== adalah langkah operasi tertulis untuk sebuah sistem, dan setiap langkahnya memuat Run, Expect, If not, serta Undo karena pembacanya mungkin lelah dan bukan pembuat sistem.**

| Bagian langkah | Isi |
| --- | --- |
| Run | Perintah atau klik yang dijalankan |
| Expect | Hasil yang seharusnya terlihat |
| If not | Arti dan tindakan bila hasil itu tidak muncul |
| Undo | Cara membatalkan langkah itu |

> [!note]- Penjelasan
> Ringkasan katalog merumuskan runbook atau playbook sebagai prosedur langkah demi langkah untuk situasi yang sudah dikenal. Runbook mencakup cara memulai, memeriksa, memperbaiki, dan membatalkan. Expected result, if not, dan undo membuat kegagalan satu langkah tidak memicu panik. Runbook yang belum pernah diuji hanyalah tebakan.

> [!example] Contoh
> Adaptasi dari sumber (sistem rekaan). Sebuah runbook me-restart layanan dengan `sudo systemctl restart reporting.service`, lalu memverifikasi endpoint health yang diharapkan mengembalikan `200`. Bila pemilik layanan tidak membalas dalam 30 menit, runbook menetapkan eskalasi ke on-call manager. Dalam contoh ini, jalur eskalasi tertulis lengkap dengan batas waktunya.

**==On-call== berarti menjadi orang bernama yang menjawab alert di luar jam kerja selama satu periode, dan prinsip utamanya adalah ==hentikan kerugian dahulu==, cari penyebab kemudian.**

1. Acknowledge page agar sistem dan tim tahu ada orang yang menanganinya.
2. Baca alert dan buka runbook untuk alert itu, bila ada.
3. Nilai dampak dengan kata sederhana, yaitu siapa tidak dapat melakukan apa; penilaian ini menetapkan severity.
4. Hentikan kerugian dengan rollback atau failover sebelum mencari penyebab.
5. Eskalasi lebih awal: meminta bantuan pada menit kesepuluh wajar, pada jam ketiga sudah terlambat.
6. Beri tahu orang apa yang diketahui dan kapan pembaruan berikutnya, meskipun yang diketahui masih sedikit.
7. Catat setiap tindakan beserta waktunya, karena catatan itu menjadi timeline post-mortem.

> [!note]- Penjelasan
> On-call adalah tugas bersama dengan jadwal, dan tim yang baik tidak membebankannya kepada satu orang selamanya. Menurut perkiraan penulis sumber, praktiknya berbeda antarperusahaan dan antaralat, sehingga urutan di atas adalah bentuk umum, bukan aturan.

> [!warning] Miskonsepsi umum
> Acknowledge sering dianggap sebagai janji untuk memperbaiki masalah sendirian. Acknowledge hanya menyatakan bahwa ada orang yang menangani alert; eskalasi lebih awal justru bagian dari tugas on-call.

## Post-mortem tanpa menyalahkan

**==Post-mortem== adalah catatan tertulis singkat tentang insiden yang dibuat sesudahnya untuk belajar, dan versi ==blameless== mencari penyebab dalam sistem, proses, dan alat tanpa menunjuk seseorang.**

> [!note]- Penjelasan
> Buku Google SRE yang dikutip sumber menyatakan bahwa post-mortem blameless berfokus pada penyebab insiden tanpa menyalahkan individu atau tim, dan menganggap semua orang beritikad baik. Alasannya praktis: bila orang takut disalahkan, mereka menyembunyikan kejadian, sehingga pelajaran dari insiden hilang.

> [!example] Contoh
> Adaptasi dari sumber (insiden fiktif). Backup malam gagal selama enam malam dan diberi severity 2 karena data berisiko tetapi tidak ada yang hilang. Sebuah perubahan firewall rutin menutup port yang dipakai job backup untuk menjangkau storage server, sementara error ditulis ke log yang tidak dibaca siapa pun dan tidak ada alert yang terpasang. Pada hari ketujuh pukul 10.15 pengguna meminta restore, dan pukul 10.25 engineer on-call, yang memeriksa umur backup sebelum restore, menemukan backup terbaru berumur enam hari lalu membuat ticket.

**Setiap penyebab dalam post-mortem yang baik adalah ==celah sistem== yang tidak dapat ditutup seseorang tanpa bantuan, dan setiap ==action item== memiliki peran pemilik serta tenggat.**

> [!note]- Penjelasan
> Dalam contoh fiktif, penyebab sistemik pertama adalah template change record yang tidak punya field tentang apa yang bergantung pada sistem itu. Penyebab lainnya adalah job backup tanpa alert, log kegagalan yang tidak ditugaskan kepada siapa pun, dan inventaris dependensi yang sudah usang. Karena setiap penyebab adalah celah sistem, action item menambah alert bila tidak ada backup sukses dalam 36 jam (tenggat hari 13) dan menambah baris "what depends on this" ke template change (tenggat hari 20). Tenggat itu dihitung dari hari ketujuh, hari insiden ditemukan.

> [!tip]- Turunan
> Pelajaran umum dari contoh ini adalah bahwa backup yang tidak pernah diperiksa hanyalah harapan. Karena itu, action item terakhir dalam contoh menambahkan uji restore ke checklist bulanan.

> [!warning] Miskonsepsi umum
> Post-mortem sering ditulis dengan kalimat "engineer seharusnya ...". Post-mortem yang baik mengubah setiap "should have" menjadi "the system allowed", karena setiap penyebab adalah celah yang tidak dapat ditutup seseorang tanpa bantuan.

## Permintaan akses dan batas wewenang

**==Access request== menyebut cakupan, alasan, dan durasi lalu disetujui pemilik, karena prinsip ==least privilege== memberi izin terkecil yang cukup untuk pekerjaan, untuk waktu sesingkat mungkin.**

> [!abstract]- Prasyarat
> Least privilege dan aturan pengujian dibahas lebih luas di [Prinsip Keamanan](prinsip-keamanan.md).

> [!note]- Penjelasan
> Hak administrator tidak diberikan begitu saja. Access request disetujui dua orang karena ada dua pertanyaan yang berbeda: manajer menjawab apakah orang ini membutuhkan akses itu untuk pekerjaannya, sedangkan pemilik data atau sistem menjawab apakah orang ini boleh melihat atau mengubah data tersebut. Kedua pertanyaan tidak dapat dijawab oleh pihak yang sama.
>
> Akibatnya, permintaan dengan cakupan spesifik, alasan, dan tanggal akhir mudah disetujui, sedangkan permintaan "admin on everything" mudah ditolak dan memang seharusnya ditolak.

> [!example] Contoh
> Adaptasi dari sumber (permintaan rekaan). Seorang pegawai meminta akses read-only ke satu schema, bukan akses tulis, sampai 2026-11-05, yaitu dua minggu, lalu akses dicabut. Alasannya dikaitkan dengan ticket yang sedang ditangani. Permintaan ini mudah disetujui karena cakupan, alasan, dan tanggal akhirnya jelas.

**Akses sementara memerlukan tanggal akhir dan ==access review== berkala, karena akses yang tidak pernah dicabut menumpuk dan membuat akun yang dicuri menjangkau jauh lebih banyak dari kebutuhan pekerjaan.**

> [!note]- Penjelasan
> Access review adalah pemeriksaan berkala oleh pemilik bahwa akses setiap orang masih diperlukan. Selain review oleh pemilik, pegawai sendiri meminta agar aksesnya dicabut bila kebutuhannya sudah selesai.

**==Mampu secara teknis== tidak sama dengan diizinkan, karena hanya pemilik, kebijakan, atau persetujuan yang menentukan apa yang boleh dilakukan.**

- Bila dapat melihat sesuatu yang tidak semestinya, laporkan alih-alih menggunakannya.
- Jangan menguji, memindai, atau menyelidiki sistem tanpa izin tertulis; menurut perkiraan penulis sumber, yang bukan nasihat hukum, akses tanpa izin dapat menjadi masalah hukum.
- Jangan memakai akun orang lain meskipun ditawari, karena audit trail akan mencatat orang yang salah.
- Bila ragu apakah suatu tugas menjadi bagian Anda, tanyakan sebelum, bukan sesudah.

> [!warning] Miskonsepsi umum
> Pegawai baru sering meminta "admin" tanpa tanggal akhir. Permintaan yang benar menyebut peran tersempit dan tanggal akhirnya, karena permintaan seperti itulah yang sesuai dengan least privilege.

## Laporan, risiko, dan portofolio

**Temuan keamanan yang tidak dipahami siapa pun adalah temuan yang tidak akan diperbaiki, sehingga ==menulis== adalah keterampilan teknis inti, bukan pelengkap.**

> [!note]- Penjelasan
> Ringkasan katalog merumuskan executive summary sebagai bagian laporan yang ditujukan bagi pembaca non-teknis. Katalog juga memasukkan komunikasi risiko kepada orang non-teknis sebagai subtopik tersendiri dari keterampilan profesional. Sumber yang tersedia belum menjelaskan struktur laporan temuan maupun cara mengomunikasikan risiko lebih jauh dari dua pernyataan ini.

**Untuk pekerjaan entry-level, ==portofolio publik== berupa write-up, catatan lab, dan GitHub lebih bernilai daripada daftar sertifikat.**

> [!note]- Penjelasan
> Pernyataan ini berasal dari pelajaran kunci katalog, dan catatan lab yang disebutnya dapat berasal dari ide home lab di akhir materi ini. Sumber yang tersedia belum membahas résumé, networking, dan komunitas profesional selain saran untuk bertanya kepada orang di peran tujuan.

## Peran di sekitar pekerjaan keamanan

**Peta peran adalah orientasi, sehingga setiap peran dibaca sebagai ==kumpulan tugas==, bukan jabatan yang harus dicocokkan persis.**

| Peran | Tugas harian |
| --- | --- |
| Help desk / IT support | Me-reset password, memperbaiki masalah sign-in dan perangkat, triage dan eskalasi, mencatat apa yang memperbaikinya |
| Systems administrator | Membangun, mem-patch, dan memantau server dan layanan, mengelola akun dan backup |
| Network engineer | Merancang dan menjalankan switch, router, firewall, wireless, dan tautan antarlokasi |
| Cloud engineer | Membangun dan menjalankan workload dan jaringan di cloud, mengendalikan biaya, dan menerapkan guardrail |
| DevOps / platform / SRE | Membangun pipeline dan platform, menjaga reliability, menangani on-call dan post-incident review |
| Security engineer | Merancang dan membangun kontrol (identitas, jaringan, secret, hardening), meninjau desain, memperbaiki temuan |
| Security analyst / SOC | Memantau alert, triage, investigasi, eskalasi, menulis laporan insiden, dengan bekal ketenangan di bawah tekanan |
| Detection engineer | Menulis dan menyetel rule serta query yang mengubah telemetri menjadi alert, mengukur false positive |
| GRC / auditor | Memetakan kontrol ke standar dan hukum, mengumpulkan bukti, menjalankan risk register dan access review |
| Architect | Memutuskan bagaimana bagian sistem saling cocok lintas tim dan tahun, lalu menuliskan keputusannya |

> [!note]- Penjelasan
> Jabatan berarti hal berbeda di perusahaan berbeda, dan sumber tidak mendukung sertifikasi atau pemberi kerja tertentu. Perbedaan sifat kerja tetap terlihat: kerja analyst bersifat reaktif dan berbatas waktu, kerja engineering adalah desain dan implementasi, sedangkan kerja GRC adalah dokumentasi dan percakapan.

**Peran-peran ini ==berbagi fondasi==: orang berpindah antarperan, banyak yang memulai dari support atau administrasi, dan peran yang terdengar sempit tetap memerlukan dasar luas.**

> [!abstract]- Prasyarat
> Dasar luas yang dimaksud dibahas di [Dasar komputer dan sistem operasi](dasar-komputer-dan-os.md) dan [Dasar Jaringan untuk Keamanan](dasar-jaringan.md).

> [!note]- Penjelasan
> Detection engineer adalah contoh peran yang terdengar sempit, tetapi biasanya memerlukan dasar jaringan, sistem operasi, dan cara layanan gagal. Karena peran-peran berbagi fondasi, satu materi dapat relevan bagi beberapa peran sekaligus.

## Tangga keterampilan

**==Tangga keterampilan== adalah urutan hal yang dapat dilakukan, dengan setiap anak tangga bertumpu pada yang di bawahnya; anak tangga itu bukan jenjang jabatan.**

| Anak tangga | Nama | Yang dilakukan |
| --- | --- | --- |
| 1 | Use it | Menjelaskan dengan kata sendiri apa itu alamat, port, firewall, secret, dan pull request |
| 2 | Read it | Membaca konfigurasi dan plan, lalu menyebut apa yang akan berubah |
| 3 | Run it | Membangun salinan sendiri dan mengoperasikannya |
| 4 | Break it, then fix it | Mencari kesalahan dari gejala |
| 5 | Defend it | Menulis threat model sebelum membaca contoh jadi, lalu berargumen untuk risiko yang diterima |
| 6 | Watch it | Mengumpulkan log, membuat dashboard, dan menulis satu detection |
| 7 | Scale it on paper | Merancang ulang untuk sepuluh tim dan tiga lingkungan, lalu membedakan jawaban berupa produk dan berupa kebiasaan |
| 8 | Teach it | Menjelaskan kepada orang lain; celah yang ditemukan menjadi hal berikutnya untuk dipelajari |

**Anak tangga 1, 2, serta sebagian besar 5 dan 8 ==tidak memerlukan biaya==, sedangkan anak tangga 3, 4, dan 6 memerlukan akun atau perangkat keras.**

> [!note]- Penjelasan
> Pembagian ini mengikuti sifat kegiatannya: anak tangga tanpa biaya berupa membaca, membaca plan, dan threat modeling, sedangkan anak tangga berbayar mengoperasikan, merusak, atau memantau sistem sendiri. Sumber tidak menggolongkan biaya anak tangga 7.

> [!tip]- Turunan
> Tangga ini menjadi rencana belajar pribadi bila pelajar menulis tiga anak tangga berikutnya, masing-masing dengan tanggal. Anak tangga Teach it juga tidak pernah benar-benar selesai, karena celah yang ditemukan saat menjelaskan menjadi hal berikutnya untuk dipelajari.

## Sertifikasi dan home lab

**Sertifikasi memberi pemberi kerja ==sinyal cepat== dan memberi pelajar silabus terstruktur, tetapi bukan pengganti pengalaman telah membangun sesuatu.**

| Bidang | Contoh yang sering disebut | Catatan |
| --- | --- | --- |
| Fondasi TI dan jaringan | CompTIA A+, Network+, Security+; Cisco CCNA | |
| Infrastructure as code dan container | HashiCorp Terraform Associate; sertifikasi Kubernetes dari CNCF | |
| Keamanan | CISSP, sertifikasi GIAC, CompTIA Security+ | Beberapa mensyaratkan pengalaman, sebagian berorientasi manajemen |
| Audit dan tata kelola | CISA dan CISM dari ISACA | Ditujukan untuk peran audit, risiko, dan tata kelola |

> [!note]- Penjelasan
> Sertifikasi sangat berbeda dalam biaya, ketelitian, dan nilainya bagi pemberi kerja setempat. Karena itu, sebelum membayar, tanyakan kepada orang di peran tujuan dan amati lowongan kerja di daerah sendiri selama sebulan. Bila lowongan mencantumkan banyak sertifikasi "required", periksa apakah itu benar wajib atau hanya daftar keinginan.
>
> Sebagian sertifikasi juga kedaluwarsa dan memerlukan biaya perpanjangan atau pendidikan berkelanjutan. Ringkasan katalog merumuskan CPE sebagai kredit pendidikan berkelanjutan yang menjaga sertifikasi tetap berlaku.

**Setiap ide ==home lab== menghasilkan bukti yang dapat diperiksa, dan sumber menyarankan memilih satu ide lalu menulis ==acceptance test== lebih dahulu sebelum mengerjakannya.**

| Ide home lab | Bukti yang dihasilkan |
| --- | --- |
| Latihan restore | Waktu backup, hancurkan, dan pulihkan, yaitu waktu pemulihan yang sebenarnya |
| Pisahkan mesin "internal" dan "public" | Pengujian bahwa mesin public tidak menjangkau yang lain |
| Access review | Daftar setiap identitas dan token beserta pemilik dan masa berlakunya, lalu satu dihapus |
| Runbook untuk teman | Teman dapat mengikutinya; bila tidak, runbook belum selesai |
| Mock audit | Bukti kebenaran untuk tiga klaim yang dipilih |
| Plan check (dari proyek penulis sumber) | Pengujian bahwa aturan yang membuka port ke seluruh internet ditolak |

> [!note]- Penjelasan
> Beberapa ide memakai kembali dokumen dan kontrol dari bagian awal materi ini, yaitu runbook dan access review. Ide plan check berasal dari proyek penulis sumber dan disertai pengujian bahwa check itu benar-benar menolak aturan tersebut.

> [!tip]- Turunan
> Untuk memilih arah, baca tiga lowongan untuk masing-masing dari dua peran dan tandai setiap keterampilan yang muncul. Tanyakan juga kepada orang di peran yang lebih senior apa yang akan mereka lakukan berbeda jika memulai lagi.

## Prasyarat dan lanjutan

### Prasyarat

- [Prinsip Keamanan: Triad CIA, Kosakata Ancaman, dan Aturan Pengujian](prinsip-keamanan.md) · Fondasi
