# Riwayat Proyek

## Identitas

- Mata kuliah: IF3140 Sistem Basis Data
- Jenis evaluasi: Praktikum
- Materi aktif: SQL Tuning (Query Processing dan Query Optimization) pada PostgreSQL
- Tanggal praktikum: Belum ditentukan
- CPMK formal: Tidak diberikan

## Cakupan dari Pengguna

- Pengenalan PostgreSQL, koneksi `psql`, administrasi database dasar, inspeksi objek, `pg_dump`, restore melalui `psql`, dan `\timing`.
- Operasi DML PostgreSQL sederhana hingga kompleks.
- Pemilihan metode performance tuning berdasarkan frequent query pada business rule.
- Implementasi vertical splitting, horizontal splitting, denormalisasi, dan indexing.
- Interpretasi performa query melalui EXPLAIN dan `\timing`.
- Tahapan pemrosesan query melalui `EXPLAIN ANALYZE`, penyederhanaan query ekuivalen, peran `\timing`, serta karakteristik operasi PostgreSQL untuk query optimization.

## Sumber yang Dibaca

### Sumber kuliah utama

- `Materi/02-Performance-Tuning.pdf`
- `Materi/05-Schema-and-Index-Tuning.pdf`
- `Materi/07-Query-Optimization.pdf`
- `Materi/06-Query-Processing.pdf`
- `P02_13523123_13523134.pdf` (referensi praktikum 2025; digunakan sebagai sinyal pola, bukan sumber kebenaran jawaban)

### Sumber eksternal resmi

- PostgreSQL 15, Chapter 6: Data Manipulation — https://www.postgresql.org/docs/15/dml.html
- PostgreSQL 15, Chapter 11: Indexes — https://www.postgresql.org/docs/15/indexes.html
- PostgreSQL 15, Section 5.11: Table Partitioning — https://www.postgresql.org/docs/15/ddl-partitioning.html
- PostgreSQL 15, Section 14.1: Using EXPLAIN — https://www.postgresql.org/docs/15/using-explain.html
- PostgreSQL 15, psql — https://www.postgresql.org/docs/15/app-psql.html
- PostgreSQL 15, Section 52.5: Planner/Optimizer — https://www.postgresql.org/docs/15/planner-optimizer.html
- PostgreSQL 15, EXPLAIN — https://www.postgresql.org/docs/15/sql-explain.html

## Keputusan Scope

- Catatan berfokus pada tuning berbasis workload dan pengukuran di PostgreSQL 15.
- Tuning parameter server, hardware, RAID, dan benchmark TPC dikeluarkan dari materi utama karena tidak termasuk cakupan praktikum yang diberikan.
- Horizontal splitting akan dijelaskan bersama implementasi declarative partitioning PostgreSQL.
- Sintaks dan konsep PostgreSQL dilengkapi dari dokumentasi resmi; daftar topik tetap diturunkan dari materi kuliah dan instruksi praktikum.
- Pengguna menyetujui outline Database Performance Tuning dan memilih catatan tanpa bagian latihan/soal potensial.
- Referensi praktikum 2025 menunjukkan pola tugas berupa perbandingan beberapa query, identifikasi scan/join, penambahan indeks, penggantian correlated subquery, dan pembuktian melalui `EXPLAIN ANALYZE` serta `\timing`. Jawaban di dokumen tidak dianggap otomatis benar.
- Pengguna menyetujui outline SQL Tuning dan memilih tanpa latihan baru.

## Status

- 2026-09-17: Template proyek disalin dan disesuaikan.
- 2026-09-17: Sumber kuliah serta dokumentasi PostgreSQL 15 diinventarisasi.
- 2026-09-17: Outline direvisi untuk menambahkan pengenalan PostgreSQL, command umum `psql`, administrasi database, serta dump/restore.
- 2026-09-17: Outline disetujui; section `database-performance-tuning.tex` ditulis lengkap.
- 2026-09-17: PDF dikompilasi ulang dua kali dengan Arara; daftar isi terbarui, tidak ada warning `Overfull`, referensi tidak terdefinisi, atau error kompilasi.
- 2026-09-24: Materi Query Processing, Query Optimization, dokumentasi PostgreSQL, dan referensi praktikum 2025 dianalisis; outline SQL Tuning disetujui.
- 2026-09-24: Section `sql-tuning.tex` ditulis lengkap dan diintegrasikan ke dokumen utama.
- 2026-09-24: PDF dikompilasi dua kali dengan Arara; halaman EXPLAIN dan transformasi query diperiksa secara visual. Log tidak memuat error, referensi tidak terdefinisi, atau warning `Overfull`.
- Kompilasi final: Berhasil.
