---
title: Power Automate
mode: mendalam
layout: berlapis
---

## Mengenal Power Automate

**==Power Automate== adalah layanan yang mengotomatiskan tugas berulang melalui ==workflow== otomatis yang menghubungkan aplikasi dan layanan, sehingga pengguna tidak mengerjakannya satu per satu.**

> [!note]- Penjelasan
> Power Automate membantu mengoptimalkan proses bisnis dan mengotomatiskan tugas berulang melalui workflow (alur kerja) otomatis yang menghubungkan aplikasi dan layanan. Dengan workflow semacam itu, pengguna dapat menyinkronkan berkas, menerima notifikasi, dan mengumpulkan data tanpa mengerjakannya satu per satu.
>
> Pintu masuk ke layanan ini adalah halaman beranda Power Automate. Beranda tersebut terdiri atas empat bagian, yaitu panel navigasi kiri, kolom Search, informasi dan pengaturan environment, serta alat pembelajaran. Setiap bagian memiliki peran yang berbeda, sehingga pembahasan berikut menguraikannya satu per satu.

### Panel navigasi kiri

**==Panel navigasi kiri== memuat menu utama Power Automate dan dapat disesuaikan dengan menyematkan atau melepas item melalui menu More.**

> [!note]- Penjelasan
> Panel navigasi kiri menjadi tempat pengguna menemukan menu utama. Panel ini memuat menu berikut:
>
> - **Home** membawa pengguna kembali ke beranda Power Automate.
> - **Create** dipakai untuk membuat flow, baik dari template maupun dari awal.
> - **Templates** menampilkan dan mencari template yang dapat dipakai untuk membuat flow.
> - **Learn** membuka dokumentasi produk Power Automate.
> - **My flows** menampilkan flow yang dibuat pengguna sendiri atau yang dibagikan orang lain kepadanya; flow tersebut dapat dilihat atau disunting dari menu ini.
> - **Power Platform** membuka layanan Power Platform lain, seperti Power Platform admin center, Power BI, dan Power Apps.

> [!tip]- Turunan
> Selain menu tetap tersebut, panel kiri juga menampilkan halaman yang sering dipakai. Secara bawaan, item seperti Approvals, Solutions, Process mining, AI models, dan Desktop Flow Activity muncul di panel ini. Pengguna dapat menyesuaikan isinya melalui menu **More**, yaitu dengan menyematkan (pin) item yang sering dipakai, misalnya Tables, Cloud flow activity, dan Connections, atau melepas sematan (unpin) item yang jarang dipakai. Caranya adalah memilih More lalu tombol pin atau unpin. Sebagai alternatif, pengguna memilih elipsis vertikal (⋮) di samping item lalu memilih Unpin, sedangkan urutan item diubah melalui elipsis yang sama dengan Move up atau Move down.

### Search, environment, dan pengaturan

**Flow tersimpan di dalam sebuah ==environment==, sehingga pengguna perlu memastikan environment yang aktif sebelum membuat flow, aplikasi, atau komponen serupa.**

> [!note]- Penjelasan
> Bagian kedua beranda adalah kolom **Search** di bagian atas layar, yang dipakai untuk membuat flow. Bagian ketiga, yaitu informasi environment, memerlukan perhatian lebih karena memengaruhi tempat flow disimpan.
>
> Environment membuat batas antara jenis pekerjaan yang berbeda. Sebuah organisasi, misalnya, dapat memisahkan environment untuk departemen yang berbeda, dan banyak organisasi memakai environment untuk memisahkan flow yang masih dikembangkan dari flow yang sudah siap dipakai secara luas. Pengguna memeriksa environment yang sedang aktif melalui environment switcher di dekat sisi kanan header.
>
> Pemilihan environment perlu dipastikan sebelum pengguna membuat flow, aplikasi, atau komponen serupa. Alasannya, komponen tidak mudah dipindahkan dari satu environment ke environment lain, dan flow yang dibuat di satu environment tidak terlihat dari environment lain. Setiap anggota organisasi dapat mengakses default environment.

> [!tip]- Turunan
> Daftar environment pada environment switcher dibagi menjadi dua kelompok:
>
> - **Build Flows** berisi environment tempat pengguna memiliki peran system administrator dan/atau system customizer.
> - **Other environments** berisi environment tempat pengguna hanya memiliki izin baca serta akses ke approvals.
>
> Bagian terakhir header adalah ikon roda gigi (Settings). Ikon ini dipakai antara lain untuk melihat lisensi melalui View My Licenses, membuka Admin Center, dan mengatur tema. Setelah pengguna mengenal beranda dan memastikan environment yang benar, langkah berikutnya adalah memilih jenis flow yang akan dibuat.

> [!warning] Miskonsepsi umum
> Dibuat penulis. Ada anggapan bahwa flow yang hilang dari My flows berarti sudah terhapus. Kemungkinan lain adalah pengguna sedang berada di environment yang berbeda, karena flow yang dibuat di satu environment tidak terlihat dari environment lain. Karena itu, periksa environment switcher sebelum menyimpulkan bahwa flow hilang.

## Jenis cloud flow

**==Cloud flow== adalah workflow otomatis yang dimulai oleh ==trigger== lalu menjalankan action lintas layanan, dan ketiga jenisnya hanya dibedakan oleh cara trigger memulai otomasi.**

> [!note]- Penjelasan
> Jenis flow pertama di Power Automate adalah cloud flow, yaitu workflow otomatis yang menghubungkan aplikasi dan layanan untuk mengotomatiskan tugas dan proses. Cloud flow dimulai oleh trigger (pemicu), yang dapat berupa peristiwa, misalnya kedatangan email, atau waktu tertentu. Setelah trigger terpenuhi, flow menjalankan action (aksi) yang dapat melintasi beberapa layanan sekaligus.
>
> Pengguna membuat cloud flow dengan tombol Create di Power Automate. Flow dapat dimulai dari flow kosong atau dari template, lalu dikonfigurasi di designer. Power Automate menyediakan dua designer, yaitu new designer yang menjadi pengalaman bawaan dan classic designer; pengguna dapat berpindah ke classic designer bila diperlukan.
>
> Pilihan jenis cloud flow ditentukan oleh cara otomasi dimulai. Terdapat tiga jenis cloud flow, dan tabel berikut merangkum kapan setiap jenis dipakai, contohnya, serta manfaatnya.

| Jenis | Kapan dipakai | Contoh | Manfaat |
|---|---|---|---|
| Automated cloud flow | Otomasi dipicu oleh suatu peristiwa | Kedatangan email dari orang tertentu atau penyebutan perusahaan di media sosial | Connector untuk layanan cloud atau on-premises menghubungkan akun sehingga akun-akun itu dapat saling berkomunikasi |
| Instant cloud flow | Tugas berulang yang dimulai manual dengan menekan tombol | Mengirim pengingat kepada tim atau permintaan approval di Teams atau SharePoint | Flow berjalan seketika saat tombol atau kontrol dipilih |
| Scheduled cloud flow | Tugas otomasi yang dijadwalkan | Unggah data harian ke SharePoint atau database | Tugas yang dapat diprediksi cukup diotomatiskan sekali, sehingga tidak perlu membuat cloud flow untuk setiap eksekusi |

> [!note]- Penjelasan
> Tabel tersebut menunjukkan bahwa perbedaan ketiga jenis terletak pada trigger, bukan pada action yang dijalankan. Automated cloud flow menunggu peristiwa, instant cloud flow menunggu orang menekan tombol, dan scheduled cloud flow menunggu jadwal. Dengan demikian, pertanyaan pertama saat merancang flow adalah apa yang seharusnya memulai otomasi.

> [!tip]- Turunan
> Cloud flow bekerja dengan layanan yang dapat dijangkau melalui connector. Namun, sebagian pekerjaan masih berlangsung di aplikasi desktop, sehingga diperlukan jenis flow lain yang dibahas pada bagian berikutnya.

> [!example] Contoh
> Dibuat penulis. Tim keuangan ingin mengunggah data harian ke SharePoint setiap pagi. Pekerjaan ini terjadi menurut jadwal dan dapat diprediksi, sehingga jenis yang sesuai adalah scheduled cloud flow. Sebaliknya, bila seorang staf ingin mengirim permintaan approval di Teams kapan saja ia memerlukannya, jenis yang sesuai adalah instant cloud flow karena otomasi dimulai dengan menekan tombol.

> [!warning] Miskonsepsi umum
> Dibuat penulis. Scheduled cloud flow kadang dianggap harus dibuat ulang untuk setiap eksekusi. Kenyataannya, tugas yang dapat diprediksi cukup diotomatiskan sekali; jadwal yang sudah diatur akan menjalankan flow yang sama berulang kali.

## Desktop flow dan RPA

**==Desktop flow== memperluas ==RPA== di Power Automate, sehingga proses berulang di aplikasi pada workstation dapat diotomatiskan oleh siapa pun yang mengerjakan tugas berbasis aturan.**

> [!note]- Penjelasan
> Sebagian pekerjaan berlangsung langsung di aplikasi pada workstation, bukan di layanan cloud. Untuk pekerjaan semacam ini, desktop flow memperluas kemampuan robotic process automation (RPA, otomasi proses robotik) di Power Automate, sehingga semua proses desktop yang berulang dapat diotomatiskan. Desktop flow ditujukan bagi siapa pun yang mengerjakan tugas berbasis aturan, baik sederhana maupun kompleks, di workstation.
>
> Desktop flow dibuat dengan designer yang menyediakan action drag-and-drop siap pakai, atau dengan merekam langkah pengguna sendiri untuk dijalankan kemudian. Cakupan otomasinya luas: Power Automate dapat mengotomatiskan aplikasi lama (legacy) seperti terminal emulator, aplikasi web dan desktop modern, berkas Excel, serta folder. Interaksi dengan mesin dilakukan melalui elemen UI aplikasi, gambar, atau koordinat. Contoh tugas yang dapat diotomatiskan adalah merapikan dokumen dengan action berkas dan folder, mengekstrak data dari situs web ke berkas Excel dengan otomasi web dan Excel, serta, di perusahaan besar, mengotomatiskan entri data pada sistem ERP.
>
> Untuk memakai desktop flow, pengguna masuk ke aplikasi Windows Power Automate dengan akun Microsoft, akun kerja atau sekolah, atau akun Organization premium. Setelah itu, desktop flow dapat dibuat melalui tiga jalur yang diuraikan berikut.

### Membuat desktop flow

**Desktop flow dapat dibuat melalui ==tiga jalur==: menyalin contoh siap pakai, membuat flow baru di console, atau membuatnya melalui cloud flow.**

> [!note]- Penjelasan
> Jalur pertama memakai contoh siap pakai. Contoh tersebut tersedia di tab Examples pada console; untuk menyalinnya, pengguna mengklik kanan contoh lalu memilih Create a copy, dan salinan tersimpan di tab My flows. Contoh yang dibuka dan disunting di flow designer tidak dapat disimpan ke contoh asli, sehingga pengguna memakai Save as untuk menyalin hasil suntingan ke flow miliknya.
>
> Jalur kedua adalah membuat flow langsung melalui console:
>
> 1. Buka aplikasi Power Automate for desktop, lalu pilih New flow di console.
> 2. Isi nama desktop flow, lalu pilih Create.
> 3. Rancang flow di flow designer dan pilih Save. Setelah designer ditutup, flow muncul di tab My flows pada console.
>
> Jalur ketiga adalah membuat desktop flow melalui cloud flow. Jalur ini penting karena desktop flow kemudian dapat dipicu dari jarak jauh oleh cloud flow.

### Memicu desktop flow dari cloud flow

**Cloud flow memicu desktop flow lewat action ==Run a flow== built with Power Automate for desktop, dan keduanya bertukar data melalui ==input variable== dan output variable.**

> [!abstract]- Prasyarat
> Memicu desktop flow dari cloud flow memerlukan beberapa prasyarat. Pertama, harus ada machine atau machine group terdaftar yang menjalankan desktop flow. Machine adalah perangkat fisik atau virtual yang dipakai untuk mengotomatiskan proses desktop, sedangkan machine group memungkinkan beberapa machine ditangani sebagai satu entitas sehingga beban otomasi dapat didistribusikan. Kedua, pengguna memerlukan akun kerja atau sekolah dan desktop flow connection yang sudah dikonfigurasi. Ketiga, diperlukan lisensi yang sesuai untuk attended run atau add-on unattended untuk unattended run, dan lisensi tersebut harus dimiliki oleh pembuat connection.

> [!note]- Penjelasan
> Setelah prasyarat terpenuhi, langkah memicunya adalah sebagai berikut:
>
> 1. Masuk ke Power Automate, lalu buat cloud flow baru, baik instant maupun automated, sebagai pemicu desktop flow.
> 2. Di designer cloud flow, pilih + New step, cari Power Automate for desktop, lalu pada Actions pilih **Run a flow built with Power Automate for desktop**. Bila connection belum ada, action ini meminta pengguna membuat desktop flow connection.
> 3. Tentukan run mode, yaitu attended atau unattended. Pada isian Desktop flow, pilih Create a new desktop flow untuk membuat flow baru, atau pilih nama desktop flow yang sudah ada.
> 4. Untuk flow baru, isi namanya lalu pilih Launch app. Bila browser meminta izin membuka Power Automate, pilih Open; desktop flow baru kemudian terbuka di flow designer.
>
> Hubungan cloud flow dan desktop flow tidak hanya berupa perintah untuk berjalan, tetapi juga pertukaran data. Desktop flow dapat memiliki input variable dan output variable: input variable meneruskan data dari cloud flow ke desktop flow, sedangkan output variable meneruskan data dari desktop flow ke cloud flow. Input variable muncul sebagai field pada action Run a flow built with Power Automate for desktop. Bila input berisi data sensitif, input tersebut sebaiknya disamarkan atau dikeluarkan dari log. Ukuran input dibatasi 2 MB (1 MB untuk region China).

> [!tip]- Turunan
> Selain batas ukuran input, terdapat batas laju eksekusi: Power Automate mendukung hingga 70 eksekusi desktop flow per menit untuk setiap connection. Batas ini perlu diperhitungkan bila banyak cloud flow memanggil desktop flow melalui connection yang sama.

> [!warning] Miskonsepsi umum
> Dibuat penulis. Membatalkan cloud flow sering dianggap otomatis menghentikan desktop flow yang dipanggilnya. Hal ini tidak selalu benar: bila Asynchronous Pattern dinonaktifkan pada pengaturan action Run a flow built with Power Automate for desktop, pembatalan parent cloud flow tidak menghentikan desktop flow turunannya.

### Video logs untuk unattended run

**==Video logs== merekam 60 detik terakhir aktivitas layar sebelum kegagalan ==unattended run==, sehingga memberi konteks visual yang tidak tersedia pada log teks.**

> [!abstract]- Prasyarat
> Video logs memerlukan Power Automate for desktop versi 2.66 atau lebih baru, cloud flow yang memakai connector Run a flow built with Power Automate for desktop, dan run mode Unattended.

> [!note]- Penjelasan
> Sebagian kegagalan unattended run tidak dapat dijelaskan oleh log teks saja. Video logs memberi konteks visual dengan merekam 60 detik terakhir aktivitas layar sebelum kegagalan, dengan closed captions opsional yang sejajar dengan action yang sedang dijalankan. Rekaman ini membantu mendiagnosis masalah seperti kegagalan deteksi elemen UI.
>
> Untuk mengaktifkannya, pengguna memilih run mode Unattended pada action tersebut, membuka Advanced parameters, lalu mengaktifkan Video logs. Lokasi bawaan rekaman adalah `%localappdata%\Microsoft\Power Automate Desktop\VideoLogs`, sedangkan lokasi dan perilaku lainnya dapat diubah dengan registry key.

> [!tip]- Turunan
> Desktop flow menangani pekerjaan di layar, tetapi keputusan tentang data mana yang perlu diproses tetap memerlukan logika. Logika tersebut dibangun dengan kondisi dan expression yang dibahas berikutnya.

## Kondisi dan ekspresi

**Action ==Condition== membandingkan satu nilai dengan nilai lain, sedangkan kondisi yang membandingkan banyak nilai sekaligus ditulis sebagai ==expression== dengan fungsi seperti `or`.**

> [!note]- Penjelasan
> Flow sering perlu memilih tindakan menurut isi data. Action **Condition** menjawab kebutuhan ini dengan membandingkan satu nilai dengan nilai lain. Namun, ada kalanya beberapa nilai harus dibandingkan sekaligus, misalnya beberapa kolom spreadsheet; untuk itu, kondisi ditulis sebagai expression (ekspresi) dengan fungsi seperti `or`.

### Fungsi logika yang tersedia

**Expression dalam kondisi disusun dari ==fungsi logika==; `and` dan `or` hanya menerima argumen Boolean, sehingga biasanya membungkus hasil fungsi pembanding.**

| Fungsi | Perilaku | Contoh dan hasil |
|---|---|---|
| `and` | Menerima dua argumen Boolean; true bila kedua argumen true | `and(greater(1,10),equals(0,0))` bernilai false |
| `or` | Menerima dua argumen Boolean; true bila salah satu argumen true | `or(greater(1,10),equals(0,0))` bernilai true |
| `equals` | True bila dua nilai sama | `equals(0,0)` bernilai true |
| `less` | True bila argumen pertama lebih kecil daripada argumen kedua | `less(10,100)` bernilai true |
| `lessOrEquals` | True bila argumen pertama lebih kecil atau sama dengan argumen kedua | `lessOrEquals(10,10)` bernilai true |
| `greater` | True bila argumen pertama lebih besar daripada argumen kedua | `greater(10,10)` bernilai false |
| `greaterOrEquals` | True bila argumen pertama lebih besar atau sama dengan argumen kedua | `greaterOrEquals(10,100)` bernilai false |
| `empty` | True bila objek, array, atau string kosong | `empty('')` bernilai true |
| `not` | Mengembalikan kebalikan nilai Boolean | `not(contains('200 Success','Fail'))` bernilai true |
| `if` | Mengembalikan nilai tertentu menurut hasil true atau false | `if(equals(1, 1), 'yes', 'no')` mengembalikan `yes` |

> [!note]- Penjelasan
> Expression dalam kondisi disusun dari fungsi logika, dan tabel di atas merangkum fungsi yang tersedia beserta contoh hasilnya. Fungsi pembanding `less`, `lessOrEquals`, `greater`, dan `greaterOrEquals` mendukung tipe integer, float, dan string. Sementara itu, `and` dan `or` hanya menerima argumen Boolean, sehingga argumennya biasanya berupa hasil fungsi pembanding lain. Pola ini terlihat pada contoh pertama tabel: `greater(1,10)` bernilai false dan `equals(0,0)` bernilai true, sehingga `and` menghasilkan false karena tidak kedua argumennya true, sedangkan `or` menghasilkan true karena salah satu argumennya true.

> [!warning] Miskonsepsi umum
> Dibuat penulis. `greater(10,10)` kadang dikira bernilai true karena kedua angka "tidak lebih kecil". Fungsi `greater` menuntut argumen pertama benar-benar lebih besar, sehingga hasilnya false; untuk menerima nilai yang sama, gunakan `greaterOrEquals`.

### Membangun flow pembersih tabel

**Flow pembersih tabel memakai ==scheduled cloud flow== dan ==expression `or`== untuk menghapus baris tugas berstatus `completed` atau `unnecessary`.**

> [!abstract]- Prasyarat
> Tabel tugas memiliki kolom Status dengan nilai `completed`, `blocked`, `unnecessary`, atau `not started`. Prasyaratnya adalah akses ke Power Automate, workbook Excel dengan kolom yang sesuai di OneDrive atau Dropbox, dan Microsoft 365 Outlook; layanan email lain yang didukung juga dapat dipakai.

> [!note]- Penjelasan
> Sebagai penerapan, fungsi `or` dipakai pada flow yang menghapus baris tugas yang sudah tidak perlu dipantau. Langkah pembuatannya berurutan karena setiap action memakai output action sebelumnya:
>
> 1. Masuk ke Power Automate, pilih My flows, lalu pilih New flow dan Scheduled cloud flow. Isi nama flow, isi kolom Repeat every dengan 1 dan pilih Week agar flow berjalan seminggu sekali, lalu pilih Create untuk membuka designer.
> 2. Setelah trigger Recurrence, tambahkan action dengan tanda plus (+), cari Excel Online (Business), dan pilih **List rows present in a table**. Pada tab Parameters, pilih Location, Document Library, File, dan Table. Di classic designer, langkah serupa dimulai dengan New step lalu mengetik `rows` pada kolom Search connectors and actions.
> 3. Tambahkan action **Apply to each** dari kategori Control agar setiap baris diproses, lalu isi kolom output dengan token `value` yang mewakili seluruh tabel.
> 4. Di dalam kartu Apply to each, tambahkan kontrol Condition dan masukkan expression OR. Expression ini bernilai true bila kolom Status berisi `completed` atau `unnecessary`.
> 5. Pada cabang True (di classic designer disebut If yes), tambahkan action Excel Online (Business) **Delete a row** dengan Location, Document Library, File, dan Table yang sama seperti pada List rows present in a table. Pada Key Column pilih `PowerAppsId`, dan pada Key Value sisipkan nilai dinamis `PowerAppsId`. Cabang True ini hanya dijalankan bila kondisi Or bernilai true.
> 6. Pilih Save hingga muncul pesan *Your flow is ready to go*, lalu pilih Test, pilih Manually dan Test, kemudian Run flow pada panel Run flow. Jalannya flow dipantau melalui Flow Runs Page, dan panel Run flow ditutup dengan Done.
>
> Setelah flow berjalan, semua baris dengan Status `completed` atau `unnecessary` terhapus dari tabel. Urutan ini menunjukkan peran setiap bagian: Recurrence menentukan kapan flow berjalan, List rows mengambil data, Apply to each mengulang per baris, Condition memutuskan, dan Delete a row bertindak.

> [!example] Contoh
> Dibuat penulis. Expression OR untuk langkah 4 dapat ditulis mengikuti pola expression `and` pada sumber:
>
> `@or(equals(item()?['Status'], 'completed'), equals(item()?['Status'], 'unnecessary'))`
>
> Untuk tabel dengan empat baris berstatus `completed`, `blocked`, `unnecessary`, dan `not started`, expression bernilai true, false, true, dan false. Akibatnya, baris `completed` dan `unnecessary` dihapus, sedangkan baris `blocked` dan `not started` tetap ada.

### Skenario expression lain

**Pola kondisi yang sama dapat dipakai untuk aturan lain ==cukup dengan mengganti expression== di kartu Condition.**

> [!note]- Penjelasan
> Beberapa skenario yang dapat dibuat dengan mengganti expression:
>
> - Untuk menghapus baris dengan Status `blocked` yang ditugaskan kepada John Wonder, kedua syarat harus terpenuhi, sehingga dipakai `and`:
>   `@and(equals(item()?['Status'], 'blocked'), equals(item()?['Assigned'], 'John Wonder'))`
> - Untuk menghapus baris kosong, expression berikut dimasukkan pada kartu Condition dalam advanced mode:
>   `@and(empty(item()?['Status']), empty(item()?['Assigned']))`
> - Untuk menemukan pihak yang membayar kurang dari tagihannya:
>   `@greater(item()?['Due'], item()?['Paid'])`
> - Untuk menemukan tenggat yang kurang dari sehari dari sekarang:
>   `@less(item()?['DueDate'], addDays(utcNow(),1))`

> [!tip]- Turunan
> Dua skenario terakhir dapat digabung dengan `and`, sehingga pengingat hanya dikirim kepada pihak yang belum melunasi tagihan dan tenggatnya kurang dari sehari. Setelah kondisi terpenuhi, action Send an email mengirim pengingat.

```text
@and(greater(item()?['Due'], item()?['Paid']), less(item()?['dueDate'], addDays(utcNow(),1)))
```

> [!example] Contoh
> Dibuat penulis. Tabel penggantian biaya berisi Ani (Due 50, Paid 50), Budi (Due 50, Paid 30), dan Citra (Due 50, Paid 0). Expression `@greater(item()?['Due'], item()?['Paid'])` bernilai false untuk Ani dan true untuk Budi serta Citra. Dengan demikian, pengingat dikirim kepada Budi, yang kurang membayar 20, dan Citra, yang kurang membayar 50.

> [!tip]- Turunan
> Sebagian expression memperoleh nilai dari action saat runtime, padahal nilai itu mungkin belum ada ketika flow mulai berjalan. Untuk merujuk dan mengolah nilai semacam itu, expression memakai fungsi yang disediakan Workflow Definition Language. Kondisi semacam ini memutuskan secara otomatis; namun, sebagian keputusan bisnis tetap harus diambil manusia, dan kebutuhan itulah yang dijawab oleh approval.

## Alur persetujuan

**Kapabilitas ==approvals== mengotomatiskan permintaan persetujuan dan memadukan ==keputusan manusia== ke dalam workflow, dengan notifikasi kepada approver yang kemudian meninjau dan menindaklanjuti permintaan.**

> [!note]- Penjelasan
> Hampir setiap organisasi memerlukan persetujuan, misalnya untuk cuti, dokumen yang perlu disahkan, atau laporan pengeluaran (expense report). Kapabilitas approvals di Power Automate mengotomatiskan permintaan persetujuan dan memadukan keputusan manusia ke dalam workflow. Saat approval diajukan dalam flow, approver menerima notifikasi lalu dapat meninjau dan menindaklanjuti permintaan.

### Action approval dan jenisnya

**Action ==Start and wait== for an approval membuat flow menunggu respons approver, dan jenis approval menentukan kapan action berikutnya berjalan.**

> [!note]- Penjelasan
> Approval berjalan sebagai action setelah trigger memulai flow. Misalnya, saat item baru ditambahkan ke daftar Microsoft Lists, flow memicu approval agar seseorang meninjau item tersebut. Action tercepat untuk memulai adalah **Start and wait for an approval**, tempat pengguna menentukan isi permintaan dan daftar approver. Sesuai namanya, flow yang memakai action ini menunggu respons approver sebelum menyelesaikan eksekusinya.
>
> Perilaku menunggu tersebut bergantung pada jenis approval yang dipilih. Tabel berikut merangkum jenis yang tersedia.

| Jenis approval | Perilaku | Saat action berikutnya berjalan |
|---|---|---|
| Approve/Reject - Everyone must approve | Semua approver memilih Approve atau Reject, dan respons setiap approver diperlukan | Setelah semua approver merespons, atau saat terjadi satu penolakan |
| Approve/Reject - First to respond | Approver memilih Approve atau Reject, dan persetujuan atau penolakan oleh satu approver menyelesaikan permintaan | Setelah salah satu approver memberi persetujuan |
| Custom Responses - Wait for all responses | Pilihan respons ditentukan sendiri, dan semua approver harus merespons agar proses selesai | Tidak dirinci; proses selesai setelah semua approver merespons |
| Custom Responses - Wait for one response | Pilihan respons ditentukan sendiri, dan respons dari satu approver menyelesaikan proses | Tidak dirinci; proses selesai setelah satu approver merespons |
| Sequential approval | Persetujuan diminta satu per satu menurut urutan tertentu; tiap approver harus merespons sebelum permintaan berpindah ke approver berikutnya | Setelah semua approver dalam urutan merespons |

> [!note]- Penjelasan
> Tabel tersebut memperlihatkan dua dimensi pilihan. Dimensi pertama adalah bentuk respons, yaitu Approve/Reject atau respons kustom. Dimensi kedua adalah berapa respons yang dibutuhkan dan dalam urutan apa, yaitu semua, satu, atau berurutan.

> [!example] Contoh
> Dibuat penulis. Sebuah expense report dikirim kepada tiga approver dengan jenis Approve/Reject - Everyone must approve. Bila approver kedua menolak sebelum approver lain merespons, action berikutnya langsung berjalan karena satu penolakan sudah terjadi. Bila jenisnya Sequential approval, approver kedua baru menerima permintaan setelah approver pertama merespons.

> [!warning] Miskonsepsi umum
> Dibuat penulis. Everyone must approve kadang dianggap selalu menunggu respons dari semua approver. Padahal, action berikutnya juga berjalan saat terjadi satu penolakan, karena hasil akhirnya tidak mungkin lagi berupa persetujuan semua pihak.

### Prasyarat, lisensi, dan cara memulai

**Approvals pertama kali memerlukan ==database Dataverse== dan lisensi yang sah untuk membuat flow; konektornya berstatus ==standard connector==, sehingga lisensi Power Automate dasar sudah cukup.**

> [!abstract]- Prasyarat
> Penggunaan approvals pertama kali di organisasi memerlukan database Microsoft Dataverse dan lisensi yang sah untuk membuat flow. Kedua prasyarat ini berkaitan dengan tempat approval disimpan, yaitu Dataverse.

> [!note]- Penjelasan
> Pada environment non-default, database diprovisi otomatis saat konektor approvals dipakai pertama kali dalam cloud flow, dan pengguna yang menjalankan approval flow pertama itu harus berperan administrator di environment tersebut. Provisi ini dapat memakan beberapa menit dan terasa pada eksekusi pertama, sedangkan pengguna lain yang kemudian membuat approval flow tidak memerlukan izin khusus. Pada default environment, database Dataverse dibuat otomatis, sehingga tidak perlu diprovisi.
>
> Dari sisi lisensi, konektor approvals berstatus standard connector. Akibatnya, lisensi apa pun yang memberi akses ke Power Automate dan konektor standar sudah cukup, yaitu lisensi Power Automate, Office 365, atau Dynamics 365 dengan kemampuan Power Automate bawaan.

> [!tip]- Turunan
> Setelah prasyarat terpenuhi, approval flow dapat dimulai dengan empat cara: memakai template, mengubah template yang mendekati kebutuhan, membuat flow dari awal dengan action approvals, atau bertanya di komunitas Power Automate.

### Penerima approval

**Approval dapat ditugaskan kepada pengguna di environment Dataverse atau tenant Microsoft Entra, dan pengguna di luar environment otomatis menerima peran ==Approvals User==.**

> [!note]- Penjelasan
> Approval dapat ditugaskan kepada pengguna di environment Dataverse atau di tenant Microsoft Entra, termasuk guest user dan grup Microsoft 365. Guest user yang belum menerima undangan B2B tenant dikeluarkan dari daftar penerima approval. Pengguna di luar environment otomatis menerima peran keamanan Dataverse **Approvals User**, karena peran ini diperlukan agar respons mereka diproses dan tersimpan di riwayat approvals.

> [!tip]- Turunan
> Penugasan otomatis tersebut tidak berlaku dalam tiga kondisi: bila pengaturan AllowAdHocSubscriptions di Microsoft Entra dinonaktifkan, bila grup keamanan dipakai untuk membatasi akses ke environment Dataverse, atau pada paket Power Automate US Government. Bila penugasan berhasil, approver dapat merespons langsung dari email Outlook, adaptive card Microsoft Teams, atau action center Power Automate.
>
> Approval membuat flow bergantung pada respons manusia dan layanan lain, sehingga ada lebih banyak titik yang dapat gagal. Karena itu, flow yang andal memerlukan penanganan error.

## Penanganan error

**Flow tanpa pengawasan harus tetap andal saat sebuah action gagal, dan ==lima strategi== yang saling melengkapi menjaganya: Run after, scope, retry policy, Terminate, serta logging dan notifikasi.**

> [!note]- Penjelasan
> Penanganan error yang baik menjaga workflow berjalan andal dan membantu pengguna mengenali serta menyelesaikan masalah dengan cepat. Kelima strategi tersebut bekerja pada lapisan yang berbeda. Retry policy menangani kegagalan sementara, Run after dan scope membuka jalur alternatif, Terminate menghentikan flow secara terkendali, sedangkan logging dan notifikasi memastikan manusia mengetahui kegagalan yang tidak dapat dipulihkan otomatis.

### Run after

**Pengaturan ==Run after== menentukan apa yang terjadi bila action sebelumnya gagal, timeout, dilewati, atau berhasil, sehingga tercipta jalur alternatif untuk menangani error.**

> [!note]- Penjelasan
> Run after menentukan apa yang terjadi bila action sebelumnya gagal, mengalami timeout, dilewati (skipped), atau berhasil. Dengan mengatur kondisi Run after pada setiap action, pengguna menciptakan jalur alternatif untuk penanganan error, misalnya mengirim notifikasi atau mencatat detail error ketika suatu action gagal. Contoh dalam dokumentasi adalah flow yang mengirim email notifikasi bila gagal pada langkah Update a row.
>
> Notifikasi akan lebih berguna bila memuat identitas eksekusi yang gagal. Fungsi `workflow()` adalah fungsi bawaan yang mengembalikan objek JSON berisi ID, nama, dan metadata eksekusi flow saat ini, sehingga berguna untuk logging dan debugging. Respons fungsi ini diurai dengan action Parse JSON memakai skema JSON-nya. Selanjutnya, action Compose menyusun URL eksekusi flow dari `environmentName`, `logicAppName`, dan `run`:

```text
https://make.powerautomate.com/environments@{body('Parse_JSON')?['tags']?['environmentName']}/flows@{body('Parse_JSON')?['tags']?['logicAppName']}/runs@{body('Parse_JSON')?['run']}
```

> [!tip]- Turunan
> URL tersebut dapat disisipkan di email notifikasi atau disimpan di tabel log error, sehingga penerima dapat langsung membuka eksekusi yang gagal. Meskipun demikian, cara ini perlu dipakai dengan hati-hati: logging kustom yang berlebihan menambah jumlah action dan dapat menurunkan kinerja workflow, sehingga menjadi anti-pattern.

### Scope dengan pola try-catch

**==Scope== mengelompokkan action terkait dengan pola ==try-catch==: action utama berada di scope Try, dan scope Catch dikonfigurasi agar berjalan bila scope Try gagal.**

> [!note]- Penjelasan
> Strategi ini bekerja pada kelompok action, bukan pada satu action. Action utama ditempatkan di scope "Try", sedangkan scope "Catch" dikonfigurasi untuk berjalan bila scope Try gagal. Pada contoh sumber, scope Catch berisi action untuk mengidentifikasi error, mencatatnya, dan mengirim email notifikasi; action Filter array di dalamnya menyaring respons fungsi `result()` untuk mendapatkan error.

> [!warning] Miskonsepsi umum
> Dibuat penulis. Scope Catch kadang dianggap berjalan dengan sendirinya setelah scope Try. Scope Catch harus dikonfigurasi agar berjalan bila scope Try gagal; tanpa konfigurasi itu, pola try-catch tidak terbentuk.

### Retry policy

**==Retry policy== membantu flow pulih dari ==kegagalan transien==, dan kebijakan eksponensial lebih disarankan daripada interval tetap.**

> [!note]- Penjelasan
> Sebagian kegagalan hanya bersifat sementara. Retry policy membantu flow pulih dari kegagalan transien, yaitu kegagalan akibat masalah jaringan atau layanan yang sementara atau terputus-putus. Pada pengaturan flow, retry policy dapat mengulang action dengan interval tetap (fixed) atau eksponensial.
>
> Kebijakan eksponensial lebih disarankan. Kebijakan ini dimulai dengan interval pendek lalu memperbesarnya secara bertahap, misalnya percobaan ulang pertama setelah satu menit, kedua setelah dua menit, dan ketiga setelah empat menit. Cara ini memperpanjang periode retry, menaikkan peluang action berhasil, dan mencegah sistem terbebani oleh retry yang terlalu sering. Retry policy dikonfigurasi pada pengaturan action yang bersangkutan dengan menentukan interval awal (initial interval) dan jumlah maksimum percobaan ulang (maximum retry count).

> [!example] Contoh
> Dibuat penulis. Dengan asumsi interval menjadi dua kali lipat seperti pola satu, dua, dan empat menit pada sumber, serta mengabaikan lama eksekusi action, tiga percobaan ulang eksponensial memberi jeda kumulatif $1+2+4=7$ menit. Kebijakan fixed dengan interval satu menit hanya memberi jeda kumulatif 3 menit untuk tiga percobaan ulang, sehingga peluang masalah sementara sudah pulih lebih kecil.

### Terminate, logging, dan notifikasi

**Action ==Terminate== menghentikan flow bila error kritis, sedangkan ==logging dan notifikasi== memastikan pemangku kepentingan mengetahui kegagalan.**

> [!note]- Penjelasan
> Bila error bersifat kritis, flow sebaiknya dihentikan. Action **Terminate** menghentikan flow karena error dan dapat menetapkan status, misalnya `Failed`, sehingga tidak ada action lanjutan yang dijalankan. Status dan pesan diisi pada pengaturan action Terminate agar alasan kegagalan mudah diketahui.
>
> Strategi terakhir membuat flow lebih tangguh melalui pencatatan. Detail error dicatat ke SharePoint list atau penyimpanan lain, lalu notifikasi dikirim untuk memberi tahu pemangku kepentingan.

> [!tip]- Turunan
> Di luar logging yang dibuat pengguna, layanan flow juga mengirim email peringatan kepada pemilik flow untuk kegagalan umum atau kritis, seperti koneksi rusak atau throttling, dan email tersebut memuat informasi error yang rinci beserta tips pemecahan masalah. Sebagai alternatif logging kustom, Application Insights dapat dipakai untuk memberi peringatan saat cloud flow mengalami error.
