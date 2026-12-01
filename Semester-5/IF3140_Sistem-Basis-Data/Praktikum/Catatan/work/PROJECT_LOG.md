# Log revisi folder Horus `if3140-sistem-basis-data-praktikum`

Log tingkat proyek untuk seluruh folder praktikum. Tidak dibaca oleh aplikasi.

## 2026-11-20 — Praktikum 4 Database Security

### Permintaan

Catatan Praktikum 4 (tipe akses dari business rule, pemberian akses dan berganti akun, Access Control Matrix, function/procedure/trigger) dari `Materi/12-Database-Security.pdf`, tiga dokumen aturan praktikum, dan naskah praktikum 2025 `P03_G76_13523134_13523135.pdf`, ditambahkan ke folder Horus praktikum yang sudah ada.

### Keputusan

- Folder tujuan: folder yang sudah ada (`id` tidak diubah). `version` 2 → 3 agar library tersinkron.
- Materi baru, urutan mengikuti slide (6–25, 26–34, 37–60), dengan ACM dan function/trigger sebagai materi praktikum: `kontrol-akses-dac-mac-rbac`, `otorisasi-sql-postgresql`, `access-control-matrix`, `function-procedure-trigger-akses`, `keamanan-statistik-enkripsi-aplikasi`. Diletakkan setelah materi Praktikum 3 dan sebelum `cheat-sheet-sql`. ACM ditempatkan setelah otorisasi karena diturunkan dari `GRANT`; function/trigger sebelum keamanan aplikasi karena mewujudkan audit trail (slide 60).
- Identitas mata kuliah dipakai ulang dari `guide.md` yang sudah ada; tidak ditanyakan ulang.
- Soal resmi Praktikum 4 dan database tahun ini tidak tersedia. Latihan memakai naskah 2025 (dvdrental); topik function/procedure/trigger tidak ada di naskah 2025, sehingga soalnya buatan penulis dan dilabeli demikian.
- Tafsiran soal f (bahasa Jerman): menambah/menghapus baris `German` di `language` melalui `view_bahasa_jerman WITH CHECK OPTION`; ditulis sebagai asumsi.
- Notasi matriks: W = `INSERT`, U = `UPDATE` (mengikuti naskah 2025), privilege kolom ditulis `U(kolom)`.
- SQL di jawaban Peta Soal ditulis satu pernyataan per paragraf karena checker menolak baris > 160 karakter dan baris berurutan dalam callout; pernyataan panjang dipecah dengan penanda "(lanjutan)".

### Koreksi terhadap jawaban naskah 2025 (terverifikasi)

- `VALID UNTIL` pada role group tidak membatasi login anggota (uji: `ms_daniel` tetap login dengan batas 2000-01-01 pada role group; user dengan batas sendiri gagal login).
- `INSERT` pada tabel serial perlu `USAGE` pada sequence (`permission denied for sequence rental_rental_id_seq`).
- View marketing lama melalui `payment` membuang pelanggan tanpa pembayaran dan menggandakan baris; diganti join `store_id` + `lower(username)`.
- Manajer Jerman lama mendapat `INSERT, UPDATE` pada seluruh `film` dan tidak mendapat `DELETE` bahasa.

### Temuan saat verifikasi yang mengubah teks

- Klaim awal "pembuat view harus punya SELECT agar view dapat dibuat" salah: view dapat dibuat dan di-GRANT, tetapi pembacaan gagal sampai pemilik punya `SELECT`. Teks diperbaiki.
- Klaim awal "role dan privilege tersimpan di `pg_dump`" salah: `pg_dump` menyimpan `GRANT` tetapi 0 `CREATE ROLE`. Panduan diperbaiki.
- Superuser dianggap anggota setiap role oleh `pg_has_role`; trigger Jerman memakai pengecualian `rolsuper`.
- Trigger function invoker memerlukan `SELECT` pada tabel yang ia baca (`permission denied for table language` lewat view).

### Bukti dan hasil

| Pemeriksaan | Perintah atau cara | Hasil |
| --- | --- | --- |
| Struktur folder | `python3 scripts/check_horus_bundled_folder.py <folder> --provenance Praktikum/work/provenance.json` | exit 0, `errors: []` |
| Solusi dvdrental vs business rule | `p4-verifikasi/oracle.py` (39 kasus allow/deny, ekspektasi ditulis dari kalimat soal) pada PostgreSQL 18.6, skema tiruan `schema.sql` | 0 mismatch |
| SQL Peta Soal persis seperti tertulis | `qm_extract.sql` diekstrak dari `question-map.md`, dijalankan pada database baru, lalu oracle diulang | sukses, 0 mismatch |
| ACM | `acm.sql` | 16 pasangan role-objek, sama dengan tabel jawaban |
| Contoh Cheat Sheet baru | 24 contoh dijalankan dalam `BEGIN/ROLLBACK` | semua valid; 4 gagal hanya karena objek sudah ada |
| Function/procedure/trigger | `t3.sql`, `t4.sql`, uji login langsung | sesuai teks (definer, `session_user`, audit `mas_der`) |
| Demo `grant-graph.js` | `check_demo.py`; `demo-oracle.mjs` (6 kasus hitung tangan + 7 input invalid) | OK; 1 ekspektasi oracle salah ketik (siklus: `DBA>U1` memang tetap), logika demo benar |
| Demo di aplikasi | `npm run build` lalu `npx playwright test demos.spec.ts -g if3140-sistem-basis-data-praktikum` | 4 passed (desktop, mobile) |
| Render | Dev server port 5179: urutan 14 dokumen, callout, kode, KaTeX, 7 gambar galeri, dua SVG, demo, konsol tanpa error | terverifikasi |

### Status dan batas

- Status konten: draft; belum ada review independen.
- dvdrental asli tidak tersedia; data uji buatan. Hasil `SELECT` pada data asli berbeda.
- `staff.username` bernilai `Mike`/`Jon` pada data tiruan meniru dvdrental umum; belum dicek pada dump resmi.
- Uji Playwright folder lain (IF3170, `sbd-*`) gagal pada run penuh sebelum rebuild; tidak termasuk cakupan dan tidak diperiksa lebih lanjut.

## 2026-11-25 — Praktikum 5 Data Integration (ELT)

### Permintaan

Catatan Praktikum 5 (pipeline ELT PostgreSQL OLTP terpartisi ke star schema DuckDB dengan Sling CLI) dari `Materi/15-Data-Integration-dan-Interoperability.pdf`, worksheet Bagian I `13524044 - Worksheet Praktikum 5 - IF3140 2026.pdf`, starter kit `Praktikum/Praktikum-5/`, dan teknis praktikum yang ditempel pengguna. Materi dijelaskan garis besar, lalu dihubungkan dengan prapraktikum agar hasil sesuai praktikum asli.

### Keputusan

- Folder yang sama; `version` 3 → 4. Empat materi baru setelah materi Praktikum 4 dan sebelum `cheat-sheet-sql`, urutan mengikuti slide: `integrasi-data-etl-elt` (slide 4–19), `latency-batch-cdc` (20–27), `arsitektur-integrasi-data` (28–44), lalu `pipeline-elt-sling-duckdb` (materi praktikum).
- Bagian OLTP/OLAP dan star schema pada `integrasi-data-etl-elt` tidak ada di slide; diturunkan dari skenario dan Spesifikasi Data Mapping worksheet serta pengetahuan umum.
- Teori slide 28–44 ditulis ringkas (permintaan "secara kasar"), karena tidak dijalankan di praktikum.
- Solusi tiga berkas TODO hanya ditulis di Peta Soal, bukan di materi. Checker menolak blok kode di callout, sehingga kunci YAML ditulis per paragraf dengan keterangan letaknya, dan SQL panjang dipecah dengan penanda "(lanjutan)".
- Starter kit pengguna di `Praktikum/Praktikum-5/` tidak diubah (prapraktikum individu); verifikasi memakai salinan di `work/p5-verifikasi/`.
- Bagian II belum tersedia; bagian persiapan Bagian II dan Soal 7 dilabeli dugaan dari starter kit.
- Cheat Sheet SQL ditambah bagian "Sling dan DuckDB".

### Bukti dan hasil

| Pemeriksaan | Perintah atau cara | Hasil |
| --- | --- | --- |
| Pipeline Bagian I | Salinan kit di `p5-verifikasi/`, PostgreSQL 16 dan image `praktikum-5-elt-runner` pada network Docker terpisah, `run.sh`, output `out1.txt` | Semua angka di peta output acuan cocok: 10.000/50.000; partisi 4.246/4.245; inc run 1 `inserted 2 rows`, run 2 `inserted 0 rows`; 10.000 dan 50.001 tanpa duplikat; top 5 Jawa Barat 5.001 lalu empat provinsi 5.000 (sembilan seri) |
| PK tanpa kunci partisi | `CREATE TABLE t_bad ... PRIMARY KEY (id) PARTITION BY RANGE (d)` | Ditolak `unique constraint on partitioned table must include all partitioning columns` |
| Append tanpa primary_key, delete, perluasan star | `run2.sh`, `out2.txt` | 50.002 baris dengan dua baris `order_id = 2`; watermark ketat `>` (run kedua 0 baris); delete tidak tertangkap; `fct_sales` 100.000 baris, Electronics 12.712.976.640 |
| Lock berkas DuckDB | Dua proses `duckdb` pada berkas sama | `Could not set lock on file`; `-readonly` berhasil |
| Perintah Cheat Sheet DuckDB | `.tables`, `SHOW ALL TABLES`, `SUMMARIZE`, `DESCRIBE` | Berjalan pada DuckDB 1.1.3 |
| Dokumentasi Sling | docs.slingdata.io replication, modes, structure, runtime variables, run, environment | Tabel kombinasi `primary_key`/`update_key` dan watermark `max(update_key)` di target |
| Struktur folder | `python3 scripts/check_horus_bundled_folder.py <folder> --provenance Praktikum/work/provenance.json` | exit 0, `errors: []` (setelah lima baris jawaban > 160 karakter dipecah) |
| Render | Dev server `horus` port 5179: folder memuat 4 materi baru, SVG dan dua JPG slide tampil, KaTeX, callout foldable Peta Soal, 3 sumber baru, konsol tanpa error | terverifikasi |

### Status dan batas

- Status konten: draft; belum ada review independen.
- Output acuan bergantung pada database baru dan Sling 1.6.7 (image dibangun dengan `releases/latest`, sehingga versi pengguna dapat berbeda).
- Isi Bagian II tidak diketahui.
