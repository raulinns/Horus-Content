## Latihan Integrasi Data, ETL, dan ELT

### Soal buatan penulis

**Soal 1.** Pipeline Praktikum 5 menyalin data PostgreSQL ke DuckDB dengan Sling, lalu membentuk star schema dengan SQL di DuckDB. Jelaskan (a) mengapa pipeline ini disebut ELT, bukan ETL, dan (b) satu keuntungan menyimpan schema `raw` di DuckDB.

> [!example]- Jawaban
> **(a)**
>
> Transformasi dijalankan setelah data dimuat ke sistem target.
>
> Sling hanya mengerjakan Extract dan Load tanpa mengubah bentuk tabel, lalu join dan pembentukan star schema dikerjakan oleh SQL di DuckDB.
>
> **(b)**
>
> Data mentah tersedia di target dan dapat dipakai ulang oleh proses lain.
>
> Bila aturan transformasi berubah, cukup jalankan ulang SQL pada schema `raw` tanpa menarik ulang data dari PostgreSQL produksi.

**Soal 2.** Tentukan jenis transformasi untuk setiap kasus berikut: (a) kode tier `G` di satu sumber dan `GOLD` di sumber lain disamakan menjadi `GOLD`; (b) baris pelanggan yang muncul dua kali dibuang; (c) berkas berenkode EBCDIC diubah menjadi ASCII; (d) satu tabel lebar yang berisi data pesanan dan pelanggan dipecah menjadi dua tabel.

> [!example]- Jawaban
> **(a)**
>
> Semantic conversion, karena nilai diubah agar maknanya terwakili secara konsisten.
>
> **(b)**
>
> De-duping, karena baris ganda dideteksi lalu dibuang.
>
> **(c)**
>
> Format change, karena yang berubah adalah format teknis data.
>
> **(d)**
>
> Structure change, karena struktur berubah dari denormalized menjadi normalized.

**Soal 3.** Tentukan apakah setiap langkah berikut idempotent bila dijalankan dua kali berturut-turut tanpa perubahan di sumber: (a) `INSERT INTO mart.t SELECT * FROM raw.orders;` (b) `CREATE OR REPLACE TABLE mart.t AS SELECT * FROM raw.orders;` (c) Sling `incremental` dengan `update_key` dan `primary_key`; (d) Sling `incremental` dengan `update_key` saja.

> [!example]- Jawaban
> **(a)**
>
> Tidak idempotent. Eksekusi kedua menambahkan seluruh baris lagi, sehingga isi tabel menjadi dua kali lipat.
>
> **(b)**
>
> Idempotent. Tabel dibuang lalu dibuat ulang dari query yang sama, sehingga hasilnya sama.
>
> **(c)**
>
> Idempotent. Tanpa perubahan di sumber, tidak ada baris setelah watermark, dan baris yang datang akan menimpa baris dengan key yang sama.
>
> **(d)**
>
> Idempotent hanya bila sumber tidak berubah, karena tidak ada baris setelah watermark.
>
> Namun, setiap baris lama yang berubah akan ditambahkan sebagai baris baru, sehingga duplikat muncul. Langkah ini tidak aman sebagai incremental.

## Latihan Latency, Batch Processing, dan CDC

### Soal praktikum

**Soal 1.** Worksheet bagian D.5: dalam konsep batch processing, apakah mode `full-refresh` merepresentasikan snapshot atau delta? Jelaskan alasannya.

> [!example]- Jawaban
> Snapshot.
>
> Mode `full-refresh` membuang tabel target lalu menyalin seluruh isi tabel sumber, sehingga hasilnya adalah himpunan data penuh pada satu titik waktu, yaitu saat replikasi dijalankan.
>
> Delta hanya berisi data yang berubah sejak pengiriman terakhir, dan itu adalah perilaku mode `incremental`.
>
> Bukti dari eksekusi: `full-refresh` menyalin 10.000 baris `customers` dan 50.000 baris `orders`, yaitu seluruh isi tabel.

### Soal buatan penulis

**Soal 2.** Urutkan batch processing, real-time synchronous, stream processing, dan near-real-time processing dari latency tertinggi ke terendah. Lalu tentukan apakah pipeline Praktikum 5 synchronous atau asynchronous.

> [!example]- Jawaban
> Urutan dari latency tertinggi: batch processing, near-real-time processing, stream processing, real-time synchronous.
>
> Pipeline Praktikum 5 asynchronous.
>
> PostgreSQL tidak menunggu DuckDB mengakui perubahan, dan perubahan baru sampai ke DuckDB ketika replikasi berikutnya dijalankan.

**Soal 3.** Watermark `orders` di DuckDB adalah `2025-12-31 10:00:00`. Di PostgreSQL ada empat perubahan: baris A dengan `updated_at = 2025-12-31 09:00:00`, baris B dengan `2025-12-31 10:00:00`, baris C dengan `2025-12-31 23:59:59`, dan baris D yang dihapus. Tentukan (a) baris yang ditarik oleh replikasi incremental berikutnya, dan (b) masalah yang tersisa.

> [!example]- Jawaban
> **(a)**
>
> Hanya baris C, karena Sling menarik baris dengan `updated_at` lebih besar dari watermark.
>
> Baris B tidak ditarik karena nilainya sama dengan watermark, bukan lebih besar.
>
> **(b)**
>
> Baris A dan B tertinggal. Keadaan ini terjadi bila nilai `updated_at` diisi terlambat atau sama dengan watermark.
>
> Baris D tetap ada di DuckDB, karena CDC berbasis timestamp tidak dapat melihat baris yang sudah dihapus.
>
> Perbaikannya adalah lookback (menarik ulang beberapa waktu sebelum watermark dengan upsert), soft delete, atau `full-refresh` berkala.

**Soal 4.** Sebutkan teknik CDC yang dipakai Praktikum 5 dan elemen skema yang mendukungnya.

> [!example]- Jawaban
> Teknik pertama pada slide, yaitu sistem sumber mengisi elemen data penanda perubahan berupa timestamp.
>
> Setiap tabel memiliki kolom `updated_at` yang diperbarui saat baris berubah, dan setiap tabel memiliki indeks `idx_..._updated_at` agar filter berdasarkan kolom itu cepat.

## Latihan Interaction Model dan Arsitektur DII

### Soal buatan penulis

**Soal 1.** Enam sistem saling bertukar data. Hitung jumlah antarmuka dua arah pada (a) point-to-point dan (b) hub-and-spoke, lalu (c) bandingkan dengan pendekatan $s^2$ pada slide.

> [!example]- Jawaban
> **(a)**
>
> Rumus: setiap pasangan sistem memerlukan satu antarmuka.
>
> $$
> \binom{6}{2} = \frac{6 \cdot 5}{2} = 15
> $$
>
> Hasil: 15 antarmuka dua arah, atau 30 bila setiap arah dihitung terpisah.
>
> **(b)**
>
> Setiap sistem cukup terhubung ke hub, sehingga ada 6 antarmuka.
>
> **(c)**
>
> Pendekatan slide memberi $s^2 = 36$. Nilai ini dekat dengan 30 antarmuka satu arah, sehingga keduanya menunjukkan pertumbuhan kuadratik.

**Soal 2.** Pasangkan setiap skenario dengan konsep arsitektur: (a) aplikasi kasir hanya boleh mengubah stok lewat API modul gudang; (b) sistem bank menganalisis aliran transaksi kartu untuk mendeteksi penipuan dan langsung memblokir kartu; (c) laporan membaca tiga database berbeda seolah satu database tanpa menyalin data; (d) perusahaan berlangganan data harga saham dari vendor.

> [!example]- Jawaban
> **(a)**
>
> Enterprise Application Integration, karena modul hanya berinteraksi melalui API dan data store diubah oleh modulnya sendiri.
>
> **(b)**
>
> Complex Event Processing, karena aliran peristiwa dianalisis untuk mengenali kejadian bermakna dan memicu respons real-time.
>
> **(c)**
>
> Data virtualization, karena beberapa data store diakses sebagai satu database tanpa integrasi fisik.
>
> **(d)**
>
> Data-as-a-Service, karena data dilisensikan dari vendor dan disediakan sesuai permintaan.

**Soal 3.** Jelaskan mengapa data warehouse DuckDB pada Praktikum 5 dapat dipandang sebagai hub, dan satu kelemahan pendekatan ini.

> [!example]- Jawaban
> Tim Bisnis membaca dari DuckDB, bukan langsung dari PostgreSQL, sehingga sumber hanya diekstrak oleh satu pipeline dan semua laporan melihat data yang sama.
>
> Kelemahannya adalah latency dan overhead hub: data di DuckDB baru diperbarui setelah replikasi berikutnya, dan pipeline itu sendiri perlu dipelihara.

## Latihan Pipeline ELT dengan Sling dan DuckDB

### Soal praktikum

**Soal 1.** Worksheet bagian C.3: mengapa primary key pada tabel terpartisi `orders` harus berbentuk composite `(order_id, order_date)` dan bukan `order_id` saja?

> [!example]- Jawaban
> PostgreSQL menegakkan keunikan tabel terpartisi melalui indeks di setiap partisi, bukan indeks global.
>
> Indeks lokal hanya menjamin keunikan di dalam partisinya, sehingga PostgreSQL mensyaratkan unique constraint memuat semua kolom kunci partisi, yaitu `order_date`.
>
> Dengan `order_date` di dalam key, baris dengan tanggal berbeda pasti berada di partisi berbeda, sehingga keunikan per partisi sudah menjamin keunikan global.
>
> Bukti: membuat primary key tanpa kolom kunci partisi ditolak dengan pesan `unique constraint on partitioned table must include all partitioning columns`.

**Soal 2.** Worksheet bagian D.2: lengkapi `el/praprak_full.yaml` agar `public.orders` ikut disalin ke `raw.orders`.

> [!example]- Jawaban
> Tambahkan satu stream di bawah `streams`, sejajar dengan `public.customers:`.
>
> `public.orders:`
>
> Stream ini tidak memerlukan pengaturan lain, karena `mode: full-refresh` dan `object: 'raw.{stream_table}'` sudah diwarisi dari `defaults`.
>
> Hasil `sling run -r el/praprak_full.yaml`: `2 Successes`, `0 Failures`, dan `inserted 50000 rows into "raw"."orders"`.

**Soal 3.** Worksheet bagian E.2: lengkapi `el/praprak_inc.yaml` agar Sling hanya menarik baris baru atau berubah, dan baris lama yang berubah di-upsert tanpa duplikat.

> [!example]- Jawaban
> Di bawah `defaults`, tambahkan dua baris setelah `object`.
>
> `mode: incremental`
>
> `update_key: updated_at`
>
> Di bawah stream `public.customers:`, tambahkan primary key tabel itu.
>
> `primary_key: [customer_id]`
>
> Di bawah stream `public.orders:`, tambahkan primary key composite, karena tabel ini terpartisi.
>
> `primary_key: [order_id, order_date]`
>
> `update_key` membuat Sling hanya menarik baris dengan `updated_at` di atas nilai maksimum di target, sedangkan `primary_key` membuat baris yang berubah menimpa baris lama.
>
> Hasil eksekusi pertama: `inserted 2 rows into "raw"."orders"`, yaitu `order_id = 1` yang diperbarui dan `order_id = 50001` yang baru.
>
> Hasil eksekusi kedua: `no data or records found in stream` dan `inserted 0 rows`.

**Soal 4.** Worksheet bagian E.4: tulis query DuckDB yang membuktikan bahwa `raw.customers` tetap 10.000 baris dengan `customer_id = 1` bertier `GOLD`, serta `raw.orders` berjumlah 50.001 baris tanpa duplikat dengan `order_id = 1` berstatus `REFUNDED`.

> [!example]- Jawaban
> Query jumlah baris dan duplikat `customers`:
>
> `SELECT count(*) AS total, count(DISTINCT customer_id) AS unik FROM raw.customers;`
>
> Hasil: `10000` dan `10000`.
>
> Query tier pelanggan:
>
> `SELECT customer_id, tier, updated_at FROM raw.customers WHERE customer_id = 1;`
>
> Hasil: `1`, `GOLD`, `2025-12-31 23:59:59`.
>
> Query jumlah baris dan duplikat `orders`:
>
> `SELECT count(*) AS total, count(DISTINCT (order_id, order_date)) AS unik FROM raw.orders;`
>
> Hasil: `50001` dan `50001`, sehingga tidak ada duplikat.
>
> Query status pesanan:
>
> `SELECT order_id, order_date, status FROM raw.orders WHERE order_id IN (1, 50001) ORDER BY order_id;`
>
> Hasil: `1`, `2025-01-14`, `REFUNDED`, lalu `50001`, `2025-12-31`, `PAID`.

**Soal 5.** Worksheet bagian F.1 dan F.3: lengkapi `transform/praprak_transform.sql` untuk membangun `mart.fct_orders_mini` sesuai Spesifikasi Data Mapping, lalu tulis query top 5 provinsi dengan jumlah order terbanyak.

> [!example]- Jawaban
> Ganti komentar TODO dengan statement berikut. Statement ditulis dalam tiga bagian karena panjang.
>
> `CREATE OR REPLACE TABLE mart.fct_orders_mini AS SELECT o.order_id, o.order_date, o.customer_id, c.province, c.tier,`
>
> (lanjutan) `o.status, o.shipping_fee, o.updated_at FROM raw.orders o`
>
> (lanjutan) `INNER JOIN mart.dim_customer c ON o.customer_id = c.customer_id;`
>
> Jalankan dengan `duckdb "$DWH_DUCKDB_FILE" -c ".read transform/praprak_transform.sql"`. Hasilnya `mart.fct_orders_mini` berisi 50.001 baris.
>
> Query top 5 provinsi:
>
> `SELECT province, count(*) AS total_orders FROM mart.fct_orders_mini GROUP BY province ORDER BY total_orders DESC, province LIMIT 5;`
>
> Hasil: Jawa Barat 5.001, Bali 5.000, DI Yogyakarta 5.000, DKI Jakarta 5.000, dan Jawa Tengah 5.000.
>
> Jawa Barat unggul satu karena pesanan baru `50001` milik `customer_id = 1` yang berada di Jawa Barat.
>
> Sembilan provinsi lain seri pada 5.000, sehingga empat baris terakhir bergantung pada kunci urut kedua `province`.

### Soal buatan penulis

**Soal 6.** Setelah incremental load, `raw.orders` berisi 50.002 baris dan `order_id = 1` muncul dua kali dengan status `DELIVERED` dan `REFUNDED`. Jelaskan penyebab dan perbaikannya.

> [!example]- Jawaban
> Stream `public.orders` tidak memiliki `primary_key`, sehingga Sling memakai strategi append.
>
> Baris yang berubah ditambahkan sebagai baris baru, bukan menimpa baris lama.
>
> Perbaikan: tambahkan `primary_key: [order_id, order_date]`, lalu bangun ulang tabel target dengan `full-refresh` atau hapus berkas DuckDB, karena duplikat yang sudah ada tidak hilang dengan sendirinya.

**Soal 7.** Persiapan Bagian II, berupa dugaan dari starter kit. Muat `products` dan `order_items` secara incremental, lalu bangun `mart.dim_product` dan fact table tingkat item `mart.fct_sales` dengan ukuran `net_amount`. Tentukan (a) `primary_key` setiap stream, (b) SQL fact table, dan (c) kategori dengan `net_amount` terbesar pada data seed.

> [!example]- Jawaban
> **(a)**
>
> `public.products` memakai `primary_key: [product_id]`.
>
> `public.order_items` memakai `primary_key: [order_item_id, order_date]`, karena tabel ini terpartisi berdasarkan `order_date`.
>
> **(b)**
>
> Dimensi produk:
>
> `CREATE OR REPLACE TABLE mart.dim_product AS SELECT product_id, sku, product_name, category, unit_price FROM raw.products;`
>
> Fact table, ditulis dalam empat bagian:
>
> `CREATE OR REPLACE TABLE mart.fct_sales AS SELECT oi.order_item_id, oi.order_id, oi.order_date, o.customer_id, oi.product_id,`
>
> (lanjutan) `oi.quantity, oi.unit_price_at_order, oi.discount_amount,`
>
> (lanjutan) `oi.quantity * oi.unit_price_at_order - oi.discount_amount AS net_amount FROM raw.order_items oi`
>
> (lanjutan) `JOIN raw.orders o ON o.order_id = oi.order_id AND o.order_date = oi.order_date;`
>
> Join memakai `order_id` dan `order_date` agar sesuai dengan key composite. Hasilnya 100.000 baris.
>
> **(c)**
>
> Query:
>
> `SELECT p.category, sum(f.net_amount) AS revenue FROM mart.fct_sales f JOIN mart.dim_product p USING (product_id) GROUP BY 1 ORDER BY 2 DESC;`
>
> Hasil: Electronics dengan `net_amount` 12.712.976.640, diikuti Groceries 12.599.372.980 dan Health & Beauty 12.363.912.380.

