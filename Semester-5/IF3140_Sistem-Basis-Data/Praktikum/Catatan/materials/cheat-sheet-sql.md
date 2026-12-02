---
title: Cheat Sheet SQL
---

## Cara memakai

Cheat sheet ini merangkum sintaks yang paling sering dipakai pada praktikum, disusun dari dokumentasi PostgreSQL, slide kuliah, dan petunjuk praktikum. Setiap tabel memuat tiga kolom: sintaks SQL, penjelasan, dan contoh sintaks. Seluruh contoh berbentuk satu baris dan dapat disalin langsung ke `psql`; contoh SQL telah dijalankan pada PostgreSQL 18 dengan skema airport buatan, sedangkan perintah `psql` dan shell tidak dijalankan. Bagian Sling dan DuckDB berbeda: perintahnya dijalankan di container `elt-runner` starter kit Praktikum 5 dengan Sling 1.6.7 dan DuckDB 1.1.3.

Kata pada huruf kecil seperti `nama`, `tabel`, `level`, dan `role` adalah tempat pengganti yang perlu diganti dengan nilai nyata. Contoh yang memakai angka seperti `12345` hanya ilustrasi, sehingga ganti dengan PID atau ID dari database sendiri.

Pada bagian dari DDL sampai Security, kolom sintaks memakai `t` untuk nama tabel, `k` nama kolom, `r` nama role, dan `p` nama privilege; bagian di dalam kurung siku bersifat opsional dan garis miring memisahkan varian. Contoh pada bagian itu memakai skema `department`, `instructor`, `takes`, dan `pelanggan` dari slide dan soal latihan, sehingga contoh pada satu kelompok dapat bergantung pada tabel yang dibuat di kelompok DDL, dan semuanya sudah dijalankan pada PostgreSQL 18.

## Transaksi dasar

Perintah pada bagian ini membuka, menutup, dan membagi transaksi. Pakai bagian ini saat mengerjakan soal siklus transaksi dan atomicity.

| Sintaks SQL | Penjelasan | Contoh sintaks |
| --- | --- | --- |
| `BEGIN;` atau `START TRANSACTION;` | Membuka blok transaksi eksplisit. Setelah itu perubahan bersifat sementara sampai `COMMIT` atau `ROLLBACK`. | `BEGIN; UPDATE employee SET salary = 2100 WHERE employee_id = 1; COMMIT;` |
| `COMMIT;` atau `END;` | Menyimpan semua perubahan transaksi secara permanen dan melepas semua lock. Pada transaksi aborted, `COMMIT` berakhir sebagai rollback. | `BEGIN; INSERT INTO airport VALUES (3, 'SUB', 'WARR', 'Juanda'); COMMIT;` |
| `ROLLBACK;` atau `ABORT;` | Membatalkan semua perubahan sejak `BEGIN` dan melepas semua lock. Wajib dijalankan setelah error agar transaksi dapat dipakai lagi. | `BEGIN; DELETE FROM booking; ROLLBACK;` |
| `SAVEPOINT nama;` | Menandai titik di dalam transaksi supaya sebagian langkah dapat dibatalkan tanpa membatalkan seluruh transaksi. | `BEGIN; SAVEPOINT sp1; UPDATE employee SET salary = 1 WHERE employee_id = 1; ROLLBACK TO SAVEPOINT sp1; COMMIT;` |
| `ROLLBACK TO SAVEPOINT nama;` | Membatalkan perubahan sejak savepoint dan memulihkan transaksi dari status aborted, tetapi transaksi tetap terbuka. | `BEGIN; SAVEPOINT sp1; SELECT 1/0; ROLLBACK TO SAVEPOINT sp1; SELECT 1; COMMIT;` |
| `RELEASE SAVEPOINT nama;` | Menghapus savepoint tanpa membatalkan perubahan di dalamnya. | `BEGIN; SAVEPOINT sp1; RELEASE SAVEPOINT sp1; COMMIT;` |
| `BEGIN TRANSACTION READ ONLY;` | Membuka transaksi yang menolak perintah tulis, berguna untuk pembacaan yang konsisten. | `BEGIN TRANSACTION READ ONLY; SELECT count(*) FROM booking; COMMIT;` |
| `\set AUTOCOMMIT off` | Perintah `psql` yang membuat setiap statement membuka transaksi otomatis sampai `COMMIT`. Bawaannya `on`, yaitu setiap statement di luar blok langsung commit. | `\set AUTOCOMMIT off` |
| `SELECT pg_current_xact_id();` | Menampilkan ID transaksi yang sedang berjalan. Berguna untuk mencocokkan pesan `ShareLock on transaction` pada deadlock. | `BEGIN; SELECT pg_current_xact_id(); COMMIT;` |

## Isolation level

Isolation level ditetapkan sebagai bagian dari awal transaksi. Pakai bagian ini untuk soal anomali pada `READ COMMITTED`, `REPEATABLE READ`, dan `SERIALIZABLE`.

| Sintaks SQL | Penjelasan | Contoh sintaks |
| --- | --- | --- |
| `BEGIN ISOLATION LEVEL level;` | Membuka transaksi sekaligus menetapkan isolation level: `READ COMMITTED`, `REPEATABLE READ`, atau `SERIALIZABLE`. Penulisan `COMMITED` dengan satu T adalah syntax error. | `BEGIN ISOLATION LEVEL REPEATABLE READ; SELECT count(*) FROM booking; COMMIT;` |
| `START TRANSACTION ISOLATION LEVEL level;` | Bentuk setara `BEGIN ISOLATION LEVEL`, seperti yang dipakai pada lembar kerja. | `START TRANSACTION ISOLATION LEVEL SERIALIZABLE; SELECT 1; COMMIT;` |
| `SET TRANSACTION ISOLATION LEVEL level;` | Menetapkan level untuk transaksi yang sedang berjalan. Harus dijalankan sebelum query pertama dalam transaksi. | `BEGIN; SET TRANSACTION ISOLATION LEVEL REPEATABLE READ; SELECT 1; COMMIT;` |
| `SHOW transaction_isolation;` | Menampilkan isolation level transaksi saat ini. `READ UNCOMMITTED` ditampilkan sebagai `read committed`. | `BEGIN ISOLATION LEVEL READ UNCOMMITTED; SHOW transaction_isolation; COMMIT;` |
| `SET default_transaction_isolation = 'level';` | Mengubah level bawaan untuk semua transaksi berikutnya pada sesi ini. Bawaan server adalah `read committed`. | `SET default_transaction_isolation = 'serializable';` |
| `BEGIN ISOLATION LEVEL SERIALIZABLE READ ONLY DEFERRABLE;` | Transaksi baca saja yang menunggu snapshot bebas konflik, sehingga tidak pernah dibatalkan dengan `40001`. | `BEGIN ISOLATION LEVEL SERIALIZABLE READ ONLY DEFERRABLE; SELECT count(*) FROM booking; COMMIT;` |

## Locking baris dan tabel

Lock eksplisit mengendalikan akses bersamaan secara langsung. Pakai bagian ini untuk soal lock-based protocol, lost update, dan deadlock.

| Sintaks SQL | Penjelasan | Contoh sintaks |
| --- | --- | --- |
| `SELECT ... FOR UPDATE;` | Mengambil lock eksklusif (setara lock-X) pada baris yang terbaca. Transaksi lain yang meminta lock atau mengubah baris itu menunggu sampai commit atau rollback. | `BEGIN; SELECT price FROM booking WHERE booking_id = 9001 FOR UPDATE; COMMIT;` |
| `SELECT ... FOR SHARE;` | Mengambil lock bersama (setara lock-S). Banyak transaksi dapat memegangnya sekaligus, tetapi `UPDATE`, `DELETE`, dan `FOR UPDATE` menunggu. | `BEGIN; SELECT departure FROM flight WHERE flight_id = 404 FOR SHARE; COMMIT;` |
| `SELECT ... FOR NO KEY UPDATE;` | Lock eksklusif yang lebih lemah daripada `FOR UPDATE`: tidak memblokir `FOR KEY SHARE`. Dipakai otomatis oleh `UPDATE` yang tidak mengubah kunci. | `BEGIN; SELECT * FROM employee WHERE employee_id = 1 FOR NO KEY UPDATE; COMMIT;` |
| `SELECT ... FOR KEY SHARE;` | Lock paling lemah. Hanya memblokir `FOR UPDATE` serta perubahan atau penghapusan kunci. Dipakai internal untuk pemeriksaan foreign key. | `BEGIN; SELECT * FROM airline WHERE airline_id = 1 FOR KEY SHARE; COMMIT;` |
| `... FOR UPDATE NOWAIT;` | Langsung gagal dengan SQLSTATE `55P03` bila baris sedang terkunci, tidak menunggu. | `BEGIN; SELECT * FROM employee WHERE employee_id = 1 FOR UPDATE NOWAIT; COMMIT;` |
| `... FOR UPDATE SKIP LOCKED;` | Melewati baris yang sedang terkunci. Cocok untuk antrean tugas, tetapi hasilnya tidak lengkap dan tidak konsisten. | `BEGIN; SELECT booking_id FROM booking ORDER BY booking_id LIMIT 3 FOR UPDATE SKIP LOCKED; COMMIT;` |
| `... FOR UPDATE OF tabel;` | Membatasi lock pada baris dari tabel tertentu saat query memakai `JOIN`. | `BEGIN; SELECT f.flight_id, a.capacity FROM flight f JOIN airplane a ON a.airplane_id = f.airplane_id WHERE f.flight_id = 404 FOR UPDATE OF f; COMMIT;` |
| `LOCK TABLE tabel IN mode MODE;` | Mengunci seluruh tabel sampai akhir transaksi. Mode dari paling lemah: `ACCESS SHARE`, `ROW SHARE`, `ROW EXCLUSIVE`, `SHARE UPDATE EXCLUSIVE`, `SHARE`, `SHARE ROW EXCLUSIVE`, `EXCLUSIVE`, `ACCESS EXCLUSIVE`. | `BEGIN; LOCK TABLE booking IN SHARE MODE; COMMIT;` |
| `SELECT pg_advisory_xact_lock(kunci);` | Mengambil lock aplikasi berbasis angka yang dilepas saat transaksi selesai. Tidak terkait baris atau tabel tertentu. | `BEGIN; SELECT pg_advisory_xact_lock(42); COMMIT;` |
| `SET lock_timeout = 'durasi';` | Membatalkan statement yang menunggu lock lebih lama dari durasi, dengan SQLSTATE `55P03`. Bawaannya `0`, yaitu menunggu tanpa batas. | `SET lock_timeout = '2s';` |
| `SET statement_timeout = 'durasi';` | Membatalkan statement yang berjalan lebih lama dari durasi, termasuk statement yang menunggu lock. | `SET statement_timeout = '5s';` |
| `SHOW deadlock_timeout;` | Menampilkan lama menunggu lock sebelum PostgreSQL memeriksa deadlock. Bawaannya `1s`. | `SHOW deadlock_timeout;` |

## Memantau lock dan sesi

Katalog sistem memperlihatkan siapa yang menunggu siapa. Pakai bagian ini saat satu terminal terlihat diam dan penyebabnya perlu dicari.

| Sintaks SQL | Penjelasan | Contoh sintaks |
| --- | --- | --- |
| `SELECT ... FROM pg_stat_activity;` | Menampilkan semua sesi, statusnya, dan apa yang ditunggu. `wait_event_type` bernilai `Lock` bila sesi menunggu lock. | `SELECT pid, state, wait_event_type, wait_event, query FROM pg_stat_activity WHERE datname = 'airport';` |
| `SELECT ... FROM pg_locks;` | Menampilkan lock yang dipegang dan yang ditunggu. Baris dengan `granted = false` adalah permintaan yang tertahan. Lock baris tidak muncul sebagai baris tersendiri. | `SELECT locktype, mode, granted, pid FROM pg_locks WHERE NOT granted;` |
| `pg_blocking_pids(pid)` | Mengembalikan daftar PID yang memblokir sesi tertentu, sehingga pemegang lock mudah ditemukan. | `SELECT pid, pg_blocking_pids(pid) FROM pg_stat_activity WHERE cardinality(pg_blocking_pids(pid)) > 0;` |
| `SELECT pg_backend_pid();` | Menampilkan PID sesi sendiri, berguna untuk dicocokkan dengan `pg_stat_activity`. | `SELECT pg_backend_pid();` |
| `SELECT pg_cancel_backend(pid);` | Membatalkan query yang sedang berjalan pada sesi lain tanpa memutus koneksi. | `SELECT pg_cancel_backend(12345);` |
| `SELECT pg_terminate_backend(pid);` | Memutus sesi lain sepenuhnya, sehingga transaksinya di-rollback. Gunakan hanya bila sesi tidak dapat diselesaikan dengan `COMMIT` atau `ROLLBACK`. | `SELECT pg_terminate_backend(12345);` |

## Kode error penting

Kode SQLSTATE membedakan jenis kegagalan dan menentukan penanganannya. Catat kodenya pada lembar kerja bersama pesan lengkapnya.

| Sintaks SQL | Penjelasan | Contoh sintaks |
| --- | --- | --- |
| `SQLSTATE 40001` | Serialization failure pada `REPEATABLE READ` atau `SERIALIZABLE`. Pesannya antara lain `could not serialize access due to concurrent update` atau `due to read/write dependencies among transactions`. Jalankan `ROLLBACK`, lalu ulangi seluruh transaksi. | `ROLLBACK; BEGIN ISOLATION LEVEL SERIALIZABLE;` |
| `SQLSTATE 40P01` | Deadlock terdeteksi. Satu transaksi dibatalkan sebagai korban. Jalankan `ROLLBACK` pada sesi korban lalu ulangi, dan samakan urutan akses agar tidak terulang. | `ROLLBACK;` |
| `SQLSTATE 55P03` | Lock tidak tersedia karena `NOWAIT` atau `lock_timeout`. | `SELECT * FROM employee WHERE employee_id = 1 FOR UPDATE NOWAIT;` |
| `SQLSTATE 25P02` | Transaksi berstatus aborted. Pesannya `current transaction is aborted, commands ignored until end of transaction block`. Satu-satunya jalan keluar adalah `ROLLBACK`. | `ROLLBACK;` |
| `SQLSTATE 23503` | Pelanggaran foreign key, misalnya `airline_id` yang tidak ada di tabel induk. | `INSERT INTO flight VALUES (24056, 'QZ102', 1, 2, now(), now(), 9999, 2);` |
| `SQLSTATE 23505` | Pelanggaran primary key atau unique constraint, misalnya menyisipkan `booking_id` yang sudah ada. | `INSERT INTO booking VALUES (9001, 1001, '5A', 1, 1, 'x');` |
| `\set VERBOSITY verbose` | Perintah `psql` agar setiap pesan error menampilkan SQLSTATE, sehingga kode error mudah dicatat di lembar kerja. | `\set VERBOSITY verbose` |

## Perintah psql dan administrasi

Perintah ini berasal dari petunjuk penggunaan PostgreSQL dan aturan praktikum. Perintah berawalan garis miring terbalik hanya berlaku di `psql`, bukan SQL standar.

| Sintaks SQL | Penjelasan | Contoh sintaks |
| --- | --- | --- |
| `psql -U user -d database -h host -p port` | Membuka sesi `psql` ke database. Buka dua terminal untuk skenario dua transaksi. | `psql -U postgres -d airport -h localhost -p 5432` |
| `\l` | Menampilkan daftar database. | `\l` |
| `\c database` | Berpindah ke database lain. | `\c airport` |
| `\dt` | Menampilkan daftar tabel. `\dv` untuk view dan `\di` untuk index. | `\dt` |
| `\d tabel` | Menampilkan kolom, tipe, constraint, dan index sebuah tabel. | `\d booking` |
| `\timing` | Menyalakan atau mematikan penampilan waktu eksekusi setiap query. | `\timing` |
| `\x` | Mengganti tampilan hasil menjadi satu kolom per baris, berguna untuk hasil lebar seperti `pg_stat_activity`. | `\x` |
| `\i berkas.sql` | Menjalankan perintah dari berkas SQL di dalam `psql`. | `\i data.sql` |
| `\q` | Keluar dari `psql`. | `\q` |
| `CREATE DATABASE nama;` | Membuat database baru. Opsi `WITH TEMPLATE sumber OWNER user` menyalin database yang ada. | `CREATE DATABASE airport_copy WITH TEMPLATE airport;` |
| `DROP DATABASE nama;` | Menghapus database secara permanen. Tidak dapat dilakukan bila masih ada sesi yang terhubung ke database itu. | `DROP DATABASE airport_copy;` |
| `pg_dump -U user -d database > berkas.sql` | Membuat dump database ke berkas teks. Hanya data yang sudah di-commit yang ikut, sehingga tutup semua transaksi lebih dulu. | `pg_dump -U postgres -d airport -h localhost -p 5432 > P03_G01_13524000_13524001.sql` |
| `psql -U user -d database < berkas.sql` | Memulihkan database dari berkas dump. Database tujuan harus sudah ada. | `psql -U postgres -d airport -h localhost < P03_G01_13524000_13524001.sql` |
| `docker compose up -d` | Menjalankan container database dari `docker-compose.yml` di latar belakang. Jalankan `docker compose pull` lebih dulu. | `docker compose pull && docker compose up -d` |
| `docker compose down` | Menghentikan dan menghapus container. Periksa dengan `docker ps` bahwa tidak ada container yang berjalan. | `docker compose down && docker ps` |

## DML dan DDL dasar

Perintah dasar yang dipakai pada soal, dari menyiapkan data sampai memeriksa hasil. Skema contoh mengikuti database airport.

| Sintaks SQL | Penjelasan | Contoh sintaks |
| --- | --- | --- |
| `CREATE TABLE ...;` | Membuat tabel dengan tipe kolom, primary key, dan foreign key. | `CREATE TABLE tiket (id int PRIMARY KEY, booking_id int REFERENCES booking(booking_id), catatan text DEFAULT '-');` |
| `ALTER TABLE ... ADD ...;` | Mengubah struktur tabel, misalnya menambah kolom atau constraint. | `ALTER TABLE employee ADD COLUMN catatan varchar(20);` |
| `INSERT INTO ... VALUES ...;` | Menyisipkan satu atau banyak baris. | `INSERT INTO airport VALUES (3, 'SUB', 'WARR', 'Juanda'), (4, 'UPG', 'WAAA', 'Hasanuddin');` |
| `INSERT ... ON CONFLICT ... DO UPDATE;` | Menyisipkan baris, atau mengubah baris yang sudah ada bila kunci bentrok (upsert). Dipakai pada soal untuk menyiapkan `booking_id` `9001`. | `INSERT INTO booking (booking_id, flight_id, seat, passenger_id, price, status) VALUES (9001, 1001, '5A', 12345, 2000000, 'Not Checked In') ON CONFLICT (booking_id) DO UPDATE SET price = 2000000;` |
| `INSERT ... ON CONFLICT DO NOTHING;` | Melewati baris yang bentrok tanpa error. | `INSERT INTO airport VALUES (1, 'CGK', 'WIII', 'x') ON CONFLICT (airport_id) DO NOTHING;` |
| `UPDATE ... SET ... WHERE ...;` | Mengubah baris yang memenuhi kondisi dan mengambil lock eksklusif pada baris itu. Ekspresi relatif seperti `price * 1.1` dihitung terhadap nilai commit terbaru. | `UPDATE booking SET price = price * 1.1 WHERE booking_id = 9001;` |
| `UPDATE ... RETURNING ...;` | Mengubah baris sekaligus menampilkan nilai barunya. | `UPDATE booking SET status = 'Cancelled' WHERE booking_id = 63014 RETURNING booking_id, status;` |
| `DELETE FROM ... WHERE ...;` | Menghapus baris yang memenuhi kondisi. Tanpa `WHERE`, semua baris terhapus. | `DELETE FROM booking WHERE booking_id = 63015;` |
| `SELECT count(*) ... WHERE ...;` | Menghitung baris. Dipakai untuk memeriksa aturan seperti kuota minimum booking. | `SELECT count(*) FROM booking WHERE flight_id = 53090 AND status = 'Not Checked In';` |
| `SELECT ... GROUP BY ... HAVING ...;` | Mengelompokkan baris lalu menyaring kelompok dengan fungsi agregat. | `SELECT flight_id, count(*) FROM booking GROUP BY flight_id HAVING count(*) > 5;` |
| `CREATE FUNCTION ... RETURNS trigger ...;` | Membuat fungsi trigger. `RAISE EXCEPTION` membatalkan statement dan membuat transaksi aborted. | `CREATE OR REPLACE FUNCTION time_error() RETURNS trigger AS $$ BEGIN IF NEW.departure IS NULL THEN RAISE EXCEPTION 'Departure cannot be NULL'; END IF; RETURN NEW; END; $$ LANGUAGE plpgsql;` |
| `CREATE TRIGGER ... EXECUTE FUNCTION ...;` | Memasang fungsi trigger pada tabel agar berjalan sebelum atau sesudah perubahan. | `CREATE TRIGGER trg_departure BEFORE INSERT ON flight FOR EACH ROW EXECUTE FUNCTION time_error();` |
| `CREATE INDEX ... ON ... USING ...;` | Membuat index untuk mempercepat pencarian. `USING` memilih jenis index, bawaannya `btree`. | `CREATE INDEX idx_booking_flight ON booking USING btree (flight_id);` |
| `DROP INDEX nama;` | Menghapus index. | `DROP INDEX IF EXISTS idx_booking_flight;` |
| `EXPLAIN ANALYZE ...;` | Menjalankan query dan menampilkan rencana eksekusi beserta waktu sebenarnya. Query benar-benar dijalankan, jadi bungkus dengan `BEGIN` dan `ROLLBACK` bila mengubah data. | `EXPLAIN ANALYZE SELECT * FROM booking WHERE flight_id = 94062;` |

## Akses dan role

Perintah pengelolaan akses untuk Praktikum 4. Lima baris pertama memakai role bernama `staf_a` pada skema airport, sedangkan baris berikutnya memakai skema tiruan dvdrental seperti soal praktikum tahun lalu. Penjelasan lengkap ada pada halaman Otorisasi SQL di PostgreSQL serta Function, Procedure, dan Trigger untuk Kontrol Akses.

| Sintaks SQL | Penjelasan | Contoh sintaks |
| --- | --- | --- |
| `CREATE ROLE nama LOGIN PASSWORD '...';` | Membuat role yang dapat login. Dipakai untuk pengujian akses berganti akun. | `CREATE ROLE staf_a LOGIN PASSWORD 'rahasia';` |
| `GRANT hak ON tabel TO role;` | Memberi hak akses seperti `SELECT`, `INSERT`, `UPDATE`, atau `DELETE`. | `GRANT SELECT, UPDATE ON booking TO staf_a;` |
| `GRANT ... WITH GRANT OPTION;` | Memberi hak sekaligus hak untuk meneruskannya ke role lain. | `GRANT SELECT ON booking TO staf_a WITH GRANT OPTION;` |
| `REVOKE hak ON tabel FROM role;` | Mencabut hak akses yang sudah diberikan. | `REVOKE UPDATE ON booking FROM staf_a;` |
| `SET ROLE nama;` | Berganti identitas sesi menjadi role lain untuk menguji hak akses. `RESET ROLE` mengembalikannya. | `SET ROLE staf_a; RESET ROLE;` |
| `CREATE USER nama PASSWORD '...' IN ROLE role;` | Membuat user login sekaligus memasukkannya ke role group. `CREATE USER` sama dengan `CREATE ROLE ... LOGIN`. | `CREATE USER mike PASSWORD '12345678' IN ROLE staff_marketing;` |
| `GRANT role TO user;` | Memasukkan user ke role sehingga user mewarisi semua privilege role. | `GRANT staff_rental TO bu_kanzy;` |
| `CREATE USER ... VALID UNTIL '...';` | Membatasi masa berlaku password user login. Tidak berpengaruh bila dipasang pada role group. | `CREATE USER ms_daniel PASSWORD '12345678' VALID UNTIL '2027-05-20' IN ROLE customer_service;` |
| `GRANT hak (kolom, ...) ON tabel TO role;` | Memberi privilege hanya pada kolom tertentu. `UPDATE` dengan `WHERE` juga memerlukan `SELECT` pada kolom di `WHERE`. | `GRANT UPDATE (return_date, last_update) ON rental TO staff_rental;` |
| `GRANT USAGE ON SEQUENCE nama TO role;` | Mengizinkan `nextval` pada sequence kolom serial. Tanpa ini `INSERT` gagal dengan `permission denied for sequence`. | `GRANT USAGE ON SEQUENCE rental_rental_id_seq TO staff_rental;` |
| `REVOKE ALL ON ALL TABLES IN SCHEMA public FROM PUBLIC;` | Mencabut semua privilege `PUBLIC` pada tabel dan view di schema `public`. | `REVOKE ALL ON ALL TABLES IN SCHEMA public FROM PUBLIC;` |
| `REVOKE ... CASCADE;` | Mencabut privilege beserta privilege turunan yang diberikan penerima. Tanpa `CASCADE` muncul `dependent privileges exist`. | `REVOKE SELECT ON film FROM amit CASCADE;` |
| `REVOKE GRANT OPTION FOR hak ON tabel FROM role CASCADE;` | Mencabut kemampuan meneruskan privilege tanpa mencabut privilege itu sendiri. | `REVOKE GRANT OPTION FOR SELECT ON film FROM amit CASCADE;` |
| `CREATE VIEW ... WITH CHECK OPTION;` | View satu tabel yang dapat diisi, dengan syarat baris baru tetap memenuhi `WHERE` view. | `CREATE VIEW view_bahasa_jerman AS SELECT language_id, name FROM language WHERE name = 'German' WITH CHECK OPTION;` |
| `ALTER VIEW nama SET (security_invoker = true);` | Membuat view memeriksa privilege tabel dasar dengan identitas pemanggil, bukan pemilik view. | `ALTER VIEW view_hr_staff SET (security_invoker = false);` |
| `ALTER TABLE ... ENABLE ROW LEVEL SECURITY;` | Mengaktifkan row-level security. Setelah aktif, role tanpa policy tidak melihat baris apa pun. | `ALTER TABLE customer ENABLE ROW LEVEL SECURITY;` |
| `CREATE POLICY ... USING (...);` | Menambahkan syarat baris otomatis untuk role tertentu. | `CREATE POLICY pelanggan_toko ON customer FOR SELECT TO staff_marketing USING (store_id = 1);` |
| `\c - user` | Membuka koneksi baru sebagai user lain pada database yang sama. Password dan `LOGIN` ikut diuji. | `\c - bu_kanzy` |
| `SELECT current_user, session_user;` | Menampilkan role aktif dan user login. Keduanya berbeda setelah `SET ROLE` atau di dalam function `SECURITY DEFINER`. | `SELECT current_user, session_user;` |
| `\du`, `\drg`, `\dp tabel` | Menampilkan atribut role, keanggotaan role, dan privilege tabel atau view beserta privilege kolom. | `\dp rental` |
| `has_table_privilege(role, tabel, hak)` | Memeriksa privilege efektif termasuk warisan role. Bernilai `false` bila hanya ada privilege kolom. | `SELECT has_table_privilege('bu_kanzy', 'rental', 'INSERT');` |
| `has_column_privilege(role, tabel, kolom, hak)` | Memeriksa privilege pada satu kolom. | `SELECT has_column_privilege('bu_kanzy', 'rental', 'return_date', 'UPDATE');` |
| `REVOKE EXECUTE ON FUNCTION f(tipe) FROM PUBLIC;` | Mencabut hak bawaan `PUBLIC` untuk menjalankan function. Tulis tipe argumen di dalam kurung. | `REVOKE EXECUTE ON FUNCTION jumlah_rental(int) FROM PUBLIC;` |
| `CREATE FUNCTION ... SECURITY DEFINER SET search_path = ...;` | Function yang berjalan dengan hak pemiliknya. `SET search_path` wajib untuk mencegah pembajakan objek. | `CREATE FUNCTION jml(p int) RETURNS bigint LANGUAGE sql SECURITY DEFINER SET search_path = public, pg_temp AS $$ SELECT count(*) FROM rental WHERE customer_id = p $$;` |
| `CREATE PROCEDURE ...; CALL nama(...);` | Procedure dipanggil dengan `CALL`, bukan `SELECT`, dan hak menjalankannya diatur dengan `GRANT EXECUTE ON PROCEDURE`. | `GRANT EXECUTE ON PROCEDURE kembalikan_film(int) TO customer_service;` |
| `REASSIGN OWNED BY role TO postgres; DROP OWNED BY role; DROP ROLE role;` | Urutan menghapus role yang masih memiliki objek atau privilege. | `DROP OWNED BY staff_hr; DROP ROLE staff_hr;` |

## DDL: tabel dan constraint

| Sintaks SQL | Penjelasan | Contoh Sintaks |
| --- | --- | --- |
| `CREATE TABLE t (kolom tipe [constraint], ...)` | Membuat tabel baru beserta tipe kolom dan constraint. | `CREATE TABLE department (dept_name VARCHAR(20) PRIMARY KEY, building VARCHAR(15), budget NUMERIC(12,2) CHECK (budget > 0));` |
| `PRIMARY KEY / FOREIGN KEY ... REFERENCES t(k)` | Primary key menjamin unik dan tidak NULL; foreign key menjamin nilai ada di tabel rujukan. | `CREATE TABLE instructor (id VARCHAR(5) PRIMARY KEY, name VARCHAR(20) NOT NULL, dept_name VARCHAR(20) REFERENCES department(dept_name), salary NUMERIC(8,2));` |
| `FOREIGN KEY ... ON DELETE CASCADE / SET NULL / RESTRICT` | Menentukan aksi pada baris anak saat baris induk dihapus. | `CREATE TABLE takes (id VARCHAR(5) REFERENCES instructor(id) ON DELETE CASCADE, course_id VARCHAR(8), grade VARCHAR(2), PRIMARY KEY (id, course_id));` |
| `UNIQUE (kolom)` | Melarang nilai kembar pada kolom atau kombinasi kolom; NULL boleh lebih dari satu. | `CREATE TABLE pelanggan (id_pelanggan INT PRIMARY KEY, nama TEXT NOT NULL, no_kartu_kredit VARCHAR(16) UNIQUE NOT NULL, jenis_kelamin CHAR(1));` |
| `CHECK (kondisi)` | Menolak baris yang tidak memenuhi kondisi. | `ALTER TABLE pelanggan ADD CONSTRAINT ck_jk CHECK (jenis_kelamin IN ('L', 'P'));` |
| `ALTER TABLE t ADD COLUMN k tipe` | Menambah kolom baru. | `ALTER TABLE instructor ADD COLUMN email TEXT;` |
| `ALTER TABLE t DROP COLUMN k` | Menghapus kolom. | `ALTER TABLE instructor DROP COLUMN email;` |
| `ALTER TABLE t ALTER COLUMN k TYPE tipe` | Mengubah tipe kolom. | `ALTER TABLE instructor ALTER COLUMN salary TYPE NUMERIC(10,2);` |
| `ALTER TABLE t RENAME COLUMN a TO b` | Mengganti nama kolom. | `ALTER TABLE pelanggan RENAME COLUMN nama TO nama_lengkap;` |
| `DROP TABLE t [CASCADE]` | Menghapus tabel; CASCADE ikut menghapus objek yang bergantung, misalnya view. | `CREATE TABLE coba (x INT); DROP TABLE coba;` |
| `TRUNCATE t` | Mengosongkan seluruh isi tabel tanpa memindai baris satu per satu. | `CREATE TABLE log_sementara (x INT); TRUNCATE log_sementara;` |

## DML: ubah data

| Sintaks SQL | Penjelasan | Contoh Sintaks |
| --- | --- | --- |
| `INSERT INTO t (kolom) VALUES (...), (...)` | Menyisipkan satu atau beberapa baris. | `INSERT INTO department VALUES ('Physics', 'Watson', 70000), ('Comp. Sci.', 'Taylor', 100000), ('Finance', 'Painter', 120000);` |
| `INSERT INTO t SELECT ...` | Menyisipkan hasil query. | `INSERT INTO instructor (id, name, dept_name, salary) SELECT '10101', 'Srinivasan', 'Comp. Sci.', 65000 UNION ALL SELECT '22222', 'Einstein', 'Physics', 95000 UNION ALL SELECT '12121', 'Wu', 'Finance', 90000;` |
| `INSERT ... ON CONFLICT (k) DO UPDATE / DO NOTHING` | Upsert: jika key sudah ada, ubah atau abaikan baris itu. | `INSERT INTO department VALUES ('Physics', 'Watson', 80000) ON CONFLICT (dept_name) DO UPDATE SET budget = EXCLUDED.budget;` |
| `INSERT ... RETURNING kolom` | Mengembalikan nilai baris yang baru disisipkan. | `INSERT INTO takes VALUES ('10101', 'CS-101', 'A') RETURNING id, course_id;` |
| `UPDATE t SET k = ekspresi WHERE kondisi` | Mengubah baris yang memenuhi kondisi; tanpa WHERE semua baris berubah. | `UPDATE instructor SET salary = salary * 1.05 WHERE salary < 70000;` |
| `UPDATE t SET ... FROM t2 WHERE join` | Mengubah baris memakai nilai dari tabel lain. | `UPDATE instructor i SET salary = salary + 1000 FROM department d WHERE i.dept_name = d.dept_name AND d.building = 'Watson';` |
| `DELETE FROM t WHERE kondisi` | Menghapus baris yang memenuhi kondisi. | `DELETE FROM takes WHERE grade = 'F';` |
| `DELETE FROM t USING t2 WHERE join` | Menghapus baris berdasarkan tabel lain. | `DELETE FROM takes t USING instructor i WHERE t.id = i.id AND i.dept_name = 'History';` |
| `MERGE INTO t USING s ON k WHEN MATCHED ... WHEN NOT MATCHED ...` | Menggabungkan data sumber ke tabel target dalam satu perintah. | `MERGE INTO department d USING (VALUES ('Biology', 'Watson', 90000)) s(n, b, bud) ON d.dept_name = s.n WHEN MATCHED THEN UPDATE SET budget = s.bud WHEN NOT MATCHED THEN INSERT VALUES (s.n, s.b, s.bud);` |

## Query

| Sintaks SQL | Penjelasan | Contoh Sintaks |
| --- | --- | --- |
| `SELECT DISTINCT k FROM t` | Mengambil nilai unik. | `SELECT DISTINCT dept_name FROM instructor;` |
| `WHERE k BETWEEN a AND b / IN (...) / LIKE 'pola%' / IS NULL` | Predikat rentang, keanggotaan, pola teks, dan NULL. | `SELECT name FROM instructor WHERE salary BETWEEN 60000 AND 100000 AND dept_name IN ('Physics', 'Finance') AND name LIKE 'E%' AND id IS NOT NULL;` |
| `ORDER BY k [ASC\|DESC] LIMIT n OFFSET m` | Mengurutkan lalu mengambil sebagian baris. | `SELECT name, salary FROM instructor ORDER BY salary DESC LIMIT 2 OFFSET 0;` |
| `GROUP BY k HAVING agregat` | Mengelompokkan baris; HAVING menyaring kelompok, WHERE menyaring baris. | `SELECT dept_name, AVG(salary) AS rata FROM instructor GROUP BY dept_name HAVING AVG(salary) > 42000;` |
| `COUNT(*) / COUNT(k) / SUM / AVG / MIN / MAX` | Fungsi agregat; COUNT(k) tidak menghitung NULL. | `SELECT COUNT(*), COUNT(dept_name), SUM(salary), MIN(salary), MAX(salary) FROM instructor;` |
| `a INNER JOIN b ON kondisi` | Hanya pasangan baris yang cocok. | `SELECT i.name, d.building FROM instructor i JOIN department d ON i.dept_name = d.dept_name;` |
| `a LEFT / RIGHT / FULL OUTER JOIN b ON kondisi` | Mempertahankan baris tanpa pasangan dari sisi kiri, kanan, atau keduanya dengan NULL. | `SELECT d.dept_name, i.name FROM department d LEFT JOIN instructor i ON i.dept_name = d.dept_name;` |
| `a NATURAL JOIN b / JOIN ... USING (k)` | Join pada kolom bernama sama. | `SELECT name, building FROM instructor JOIN department USING (dept_name);` |
| `a CROSS JOIN b` | Cartesian product. | `SELECT COUNT(*) FROM instructor CROSS JOIN department;` |
| `UNION / INTERSECT / EXCEPT [ALL]` | Operasi himpunan; tanpa ALL duplikat dihapus. | `SELECT dept_name FROM department EXCEPT SELECT dept_name FROM instructor;` |
| `WHERE k IN (subquery) / NOT IN` | Subquery yang menghasilkan himpunan nilai. | `SELECT name FROM instructor WHERE id IN (SELECT id FROM takes);` |
| `WHERE EXISTS (subquery berkorelasi)` | Benar jika subquery menghasilkan minimal satu baris. | `SELECT d.dept_name FROM department d WHERE EXISTS (SELECT 1 FROM instructor i WHERE i.dept_name = d.dept_name);` |
| `k > ALL (subquery) / k > ANY (subquery)` | Membandingkan dengan semua atau salah satu nilai subquery. | `SELECT name FROM instructor WHERE salary > ALL (SELECT salary FROM instructor WHERE dept_name = 'Comp. Sci.');` |
| `subquery skalar di SELECT` | Subquery yang menghasilkan satu nilai per baris. | `SELECT d.dept_name, (SELECT COUNT(*) FROM instructor i WHERE i.dept_name = d.dept_name) AS jumlah FROM department d;` |
| `WITH nama AS (query) SELECT ...` | Common table expression untuk memberi nama hasil antara. | `WITH rata AS (SELECT dept_name, AVG(salary) AS r FROM instructor GROUP BY dept_name) SELECT * FROM rata WHERE r > 50000;` |
| `WITH RECURSIVE ...` | CTE rekursif, misalnya untuk hierarki atau deret. | `WITH RECURSIVE n(x) AS (SELECT 1 UNION ALL SELECT x + 1 FROM n WHERE x < 5) SELECT SUM(x) FROM n;` |
| `CASE WHEN kondisi THEN a ELSE b END` | Ekspresi kondisional. | `SELECT name, CASE WHEN salary >= 90000 THEN 'tinggi' ELSE 'normal' END AS kelas FROM instructor;` |
| `COALESCE(a, b) / NULLIF(a, b)` | COALESCE mengambil nilai bukan NULL pertama; NULLIF menghasilkan NULL jika a = b. | `SELECT COALESCE(dept_name, 'tanpa departemen'), NULLIF(salary, 0) FROM instructor;` |
| `fungsi OVER (PARTITION BY k ORDER BY k)` | Window function: hitungan per kelompok tanpa meringkas baris. | `SELECT name, dept_name, salary, RANK() OVER (PARTITION BY dept_name ORDER BY salary DESC) FROM instructor;` |

## Index dan tuning

| Sintaks SQL | Penjelasan | Contoh Sintaks |
| --- | --- | --- |
| `CREATE INDEX nama ON t (k)` | Membuat index B-tree, tipe default. | `CREATE INDEX idx_instr_dept ON instructor (dept_name);` |
| `CREATE UNIQUE INDEX nama ON t (k)` | Index yang sekaligus melarang nilai kembar. | `CREATE UNIQUE INDEX idx_pel_kartu ON pelanggan (no_kartu_kredit);` |
| `CREATE INDEX ... ON t (a, b)` | Composite index; efektif untuk predikat pada prefiks kolom a, atau a dan b. | `CREATE INDEX idx_instr_dept_sal ON instructor (dept_name, salary);` |
| `CREATE INDEX ... USING HASH (k)` | Hash index, hanya untuk perbandingan sama dengan. | `CREATE INDEX idx_takes_course_hash ON takes USING HASH (course_id);` |
| `CREATE INDEX ... ON t (ekspresi)` | Expression index; query harus memakai ekspresi yang sama agar index terpakai. | `CREATE INDEX idx_instr_lower_name ON instructor (LOWER(name));` |
| `CREATE INDEX ... WHERE kondisi` | Partial index, hanya untuk baris yang memenuhi kondisi. | `CREATE INDEX idx_takes_lulus ON takes (id) WHERE grade IN ('A', 'B');` |
| `CREATE INDEX ... (k) INCLUDE (k2)` | Covering index; kolom tambahan memungkinkan index-only scan. | `CREATE INDEX idx_instr_id_inc ON instructor (id) INCLUDE (salary);` |
| `CREATE INDEX CONCURRENTLY ...` | Membangun index tanpa mengunci tabel terhadap write; tidak boleh di dalam transaksi. | `CREATE INDEX CONCURRENTLY idx_takes_grade ON takes (grade);` |
| `DROP INDEX nama` | Menghapus index. | `DROP INDEX idx_takes_grade;` |
| `CLUSTER t USING idx` | Menyusun ulang urutan fisik tabel sesuai index, sekali jalan. | `CLUSTER instructor USING instructor_pkey;` |
| `EXPLAIN query` | Menampilkan rencana eksekusi dan perkiraan cost tanpa menjalankan query. | `EXPLAIN SELECT * FROM instructor WHERE dept_name = 'Physics';` |
| `EXPLAIN (ANALYZE, BUFFERS) query` | Menjalankan query lalu menampilkan waktu, jumlah baris aktual, dan akses buffer. | `EXPLAIN (ANALYZE, BUFFERS) SELECT i.name FROM instructor i JOIN department d USING (dept_name);` |
| `ANALYZE t` | Memperbarui statistik tabel yang dipakai optimizer. | `ANALYZE instructor;` |
| `VACUUM [FULL] [ANALYZE] t` | Membersihkan versi tuple mati; FULL menulis ulang tabel dan mengunci eksklusif. | `VACUUM ANALYZE instructor;` |

## View

| Sintaks SQL | Penjelasan | Contoh Sintaks |
| --- | --- | --- |
| `CREATE VIEW v AS SELECT ...` | Tabel virtual; hasilnya dihitung ulang setiap diakses. | `CREATE VIEW geo_instructor AS SELECT * FROM instructor WHERE dept_name = 'Physics';` |
| `CREATE VIEW ... WITH CHECK OPTION` | Menolak insert atau update lewat view yang menghasilkan baris di luar kondisi view. | `CREATE VIEW fin_instructor AS SELECT id, name, dept_name, salary FROM instructor WHERE dept_name = 'Finance' WITH CHECK OPTION;` |
| `CREATE OR REPLACE VIEW v AS ...` | Mengganti definisi view tanpa menghapusnya. | `CREATE OR REPLACE VIEW geo_instructor AS SELECT * FROM instructor WHERE dept_name = 'Physics' AND salary > 0;` |
| `CREATE MATERIALIZED VIEW mv AS SELECT ...` | Menyimpan hasil query secara fisik. | `CREATE MATERIALIZED VIEW dept_stat AS SELECT dept_name, COUNT(*) AS n, AVG(salary) AS rata FROM instructor GROUP BY dept_name;` |
| `REFRESH MATERIALIZED VIEW mv` | Menghitung ulang isi materialized view. | `REFRESH MATERIALIZED VIEW dept_stat;` |
| `DROP VIEW v / DROP MATERIALIZED VIEW mv` | Menghapus view. | `CREATE VIEW v_coba AS SELECT 1; DROP VIEW v_coba;` |

## Integrity

| Sintaks SQL | Penjelasan | Contoh Sintaks |
| --- | --- | --- |
| `CREATE FUNCTION ... RETURNS trigger + CREATE TRIGGER ... BEFORE/AFTER INSERT OR UPDATE ... FOR EACH ROW` | Trigger menjalankan function setiap kali event terjadi pada tabel. | `CREATE FUNCTION cek_gaji() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN IF NEW.salary < 0 THEN RAISE EXCEPTION 'gaji negatif'; END IF; RETURN NEW; END $$; CREATE TRIGGER trg_cek_gaji BEFORE INSERT OR UPDATE ON instructor FOR EACH ROW EXECUTE FUNCTION cek_gaji();` |
| `ALTER TABLE t ADD CONSTRAINT ... FOREIGN KEY ... DEFERRABLE INITIALLY DEFERRED` | Pemeriksaan constraint ditunda sampai commit. | `ALTER TABLE takes ADD CONSTRAINT fk_takes_instr FOREIGN KEY (id) REFERENCES instructor(id) DEFERRABLE INITIALLY DEFERRED;` |

## CASCADE dan RESTRICT

CASCADE berarti perubahan ikut merambat ke objek atau baris yang bergantung, sedangkan RESTRICT berarti perintah ditolak selama masih ada ketergantungan. Pada foreign key, aksi default adalah NO ACTION, yang menolak seperti RESTRICT tetapi pemeriksaannya dapat ditunda sampai commit. Pada DROP, TRUNCATE, dan REVOKE, default PostgreSQL adalah RESTRICT.

| Sintaks SQL | Penjelasan | Contoh Sintaks |
| --- | --- | --- |
| `FOREIGN KEY ... ON DELETE CASCADE` | Saat baris induk dihapus, semua baris anak yang merujuknya ikut terhapus. | `CREATE TABLE advisor (s_id TEXT, dept_name TEXT REFERENCES department(dept_name) ON DELETE CASCADE); INSERT INTO advisor VALUES ('S1', 'Physics'); DELETE FROM department WHERE dept_name = 'Physics';` |
| `FOREIGN KEY ... ON DELETE SET NULL` | Saat baris induk dihapus, kolom foreign key pada baris anak diisi NULL. | `CREATE TABLE course (course_id TEXT, dept_name TEXT REFERENCES department(dept_name) ON DELETE SET NULL); INSERT INTO course VALUES ('FIN-201', 'Finance'); DELETE FROM department WHERE dept_name = 'Finance';` |
| `FOREIGN KEY ... ON DELETE SET DEFAULT` | Saat baris induk dihapus, kolom foreign key diisi nilai DEFAULT; nilai default itu harus ada di tabel induk. | `CREATE TABLE lab (lab_id TEXT, dept_name TEXT DEFAULT 'Comp. Sci.' REFERENCES department(dept_name) ON DELETE SET DEFAULT); INSERT INTO lab VALUES ('L1', 'Biology'); DELETE FROM department WHERE dept_name = 'Biology';` |
| `FOREIGN KEY ... ON DELETE RESTRICT` | Menolak penghapusan induk yang masih dirujuk, dan langsung diperiksa walaupun constraint dibuat DEFERRABLE. | `CREATE TABLE room (room_no TEXT, dept_name TEXT REFERENCES department(dept_name) ON DELETE RESTRICT); INSERT INTO room VALUES ('R1', 'History');` |
| `FOREIGN KEY ... ON DELETE NO ACTION` | Aksi default: penghapusan induk yang masih dirujuk ditolak, tetapi pemeriksaannya dapat ditunda sampai commit jika constraint DEFERRABLE. | `CREATE TABLE budget_plan (plan_id TEXT, dept_name TEXT REFERENCES department(dept_name) ON DELETE NO ACTION DEFERRABLE INITIALLY DEFERRED); INSERT INTO budget_plan VALUES ('P1', 'Music'); BEGIN; DELETE FROM department WHERE dept_name = 'Music'; INSERT INTO department VALUES ('Music', 1); COMMIT;` |
| `FOREIGN KEY ... ON UPDATE CASCADE` | Saat nilai key induk diubah, nilai foreign key pada baris anak ikut berubah. | `CREATE TABLE section (sec_id TEXT, dept_name TEXT REFERENCES department(dept_name) ON UPDATE CASCADE); INSERT INTO section VALUES ('S1', 'Art'); UPDATE department SET dept_name = 'Fine Arts' WHERE dept_name = 'Art';` |
| `DROP TABLE t [RESTRICT]` | Default RESTRICT: DROP gagal jika masih ada objek yang bergantung, misalnya view. | `CREATE TABLE arsip_nilai (x INT); DROP TABLE arsip_nilai RESTRICT;` |
| `DROP TABLE t CASCADE` | Menghapus tabel beserta objek yang bergantung, misalnya view; constraint foreign key di tabel lain ikut dihapus, tetapi tabel lainnya tetap ada. | `CREATE TABLE nilai (x INT); CREATE VIEW v_nilai AS SELECT * FROM nilai; DROP TABLE nilai CASCADE;` |
| `DROP VIEW v CASCADE` | Menghapus view beserta view lain yang dibangun di atasnya. | `CREATE VIEW v_dept AS SELECT * FROM department; CREATE VIEW v_dept_kaya AS SELECT * FROM v_dept WHERE budget > 0; DROP VIEW v_dept CASCADE;` |
| `ALTER TABLE t DROP COLUMN k CASCADE` | Menghapus kolom beserta view, index, atau constraint yang memakai kolom itu; tanpa CASCADE perintah gagal jika ada ketergantungan. | `CREATE VIEW v_gaji AS SELECT name, salary FROM instructor; ALTER TABLE instructor DROP COLUMN salary CASCADE;` |
| `TRUNCATE t CASCADE` | Mengosongkan tabel beserta semua tabel yang merujuknya lewat foreign key; tanpa CASCADE, TRUNCATE tabel yang dirujuk ditolak. | `CREATE TABLE pesanan (id INT PRIMARY KEY); CREATE TABLE detil_pesanan (id INT REFERENCES pesanan(id)); INSERT INTO pesanan VALUES (1); INSERT INTO detil_pesanan VALUES (1); TRUNCATE pesanan CASCADE;` |
| `TRUNCATE t RESTRICT` | Default: menolak jika ada tabel lain yang merujuk tabel ini lewat foreign key. | `CREATE TABLE log_akses (x INT); TRUNCATE log_akses RESTRICT;` |
| `DROP SCHEMA s CASCADE` | Menghapus schema beserta seluruh tabel, view, dan objek lain di dalamnya. | `CREATE SCHEMA arsip; CREATE TABLE arsip.t (x INT); DROP SCHEMA arsip CASCADE;` |
| `DROP FUNCTION f() CASCADE` | Menghapus function beserta trigger yang memakainya. | `CREATE TABLE audit (x INT); CREATE FUNCTION f_audit() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN RETURN NEW; END $$; CREATE TRIGGER trg_audit BEFORE INSERT ON audit FOR EACH ROW EXECUTE FUNCTION f_audit(); DROP FUNCTION f_audit() CASCADE;` |
| `REVOKE p ON t FROM r CASCADE` | Mencabut privilege beserta privilege yang sudah diteruskan r ke role lain lewat WITH GRANT OPTION. | `GRANT SELECT ON department TO jennie WITH GRANT OPTION; SET ROLE jennie; GRANT SELECT ON department TO rose; RESET ROLE; REVOKE SELECT ON department FROM jennie CASCADE;` |
| `REVOKE p ON t FROM r [RESTRICT]` | Default RESTRICT: pencabutan gagal dengan pesan dependent privileges exist jika r sudah meneruskan privilege tersebut. | `GRANT UPDATE ON department TO jennie; REVOKE UPDATE ON department FROM jennie RESTRICT;` |
| `REVOKE GRANT OPTION FOR p ON t FROM r CASCADE` | Mencabut hak meneruskan saja; privilege r tetap ada, tetapi privilege yang sudah diteruskan r ikut dicabut. | `GRANT DELETE ON department TO jennie WITH GRANT OPTION; SET ROLE jennie; GRANT DELETE ON department TO rose; RESET ROLE; REVOKE GRANT OPTION FOR DELETE ON department FROM jennie CASCADE;` |

## Security: role, privilege, dan row-level security

| Sintaks SQL | Penjelasan | Contoh Sintaks |
| --- | --- | --- |
| `CREATE ROLE r [LOGIN PASSWORD '...']` | Membuat role; dengan LOGIN, role berfungsi sebagai user. | `CREATE ROLE kasir; CREATE ROLE lisa LOGIN PASSWORD 'rahasia';` |
| `GRANT r TO user` | Memasukkan user ke role sehingga mewarisi privilege role. | `GRANT kasir TO lisa;` |
| `GRANT SELECT ON t TO r` | Hak membaca tabel atau view. | `GRANT SELECT ON instructor TO kasir;` |
| `GRANT INSERT, UPDATE ON t TO r` | Hak menambah dan mengubah baris, tanpa menghapus. | `GRANT INSERT, UPDATE ON takes TO kasir;` |
| `GRANT DELETE ON t TO r` | Hak menghapus baris. | `CREATE ROLE admin_data; GRANT DELETE ON takes TO admin_data;` |
| `GRANT SELECT (k1, k2) ON t TO r` | Privilege tingkat kolom: hanya kolom tertentu yang boleh dibaca. | `CREATE ROLE staf; GRANT SELECT (id, name, dept_name) ON instructor TO staf;` |
| `GRANT UPDATE (k) ON t TO r` | Hanya kolom tertentu yang boleh diubah. | `GRANT UPDATE (salary) ON instructor TO admin_data;` |
| `GRANT REFERENCES (k) ON t TO r` | Hak membuat foreign key yang merujuk kolom tersebut. | `GRANT REFERENCES (dept_name) ON department TO staf;` |
| `GRANT ALL PRIVILEGES ON t TO r` | Semua privilege tabel: SELECT, INSERT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER. | `GRANT ALL PRIVILEGES ON department TO admin_data;` |
| `GRANT ... ON ALL TABLES IN SCHEMA s TO r` | Memberi privilege untuk semua tabel yang sudah ada di schema. | `GRANT SELECT ON ALL TABLES IN SCHEMA public TO staf;` |
| `GRANT ... TO r WITH GRANT OPTION` | Penerima boleh meneruskan privilege tersebut ke role lain. | `CREATE ROLE jennie; GRANT INSERT, UPDATE, DELETE ON pelanggan TO jennie WITH GRANT OPTION;` |
| `GRANT ... TO PUBLIC` | Memberi privilege ke semua role. | `GRANT SELECT ON department TO PUBLIC;` |
| `GRANT USAGE ON SCHEMA s TO r / GRANT CREATE ON SCHEMA s TO r` | Hak memakai objek di schema / membuat objek di schema. | `GRANT USAGE, CREATE ON SCHEMA public TO staf;` |
| `GRANT CONNECT ON DATABASE db TO r` | Hak terhubung ke database. | `GRANT CONNECT ON DATABASE postgres TO lisa;` |
| `GRANT EXECUTE ON FUNCTION f(...) TO r` | Hak memanggil function. | `CREATE FUNCTION gaji_rata() RETURNS NUMERIC LANGUAGE sql AS $$ SELECT AVG(salary) FROM instructor $$; GRANT EXECUTE ON FUNCTION gaji_rata() TO staf;` |
| `GRANT SELECT ON view TO r` | Membatasi baris atau kolom lewat view tanpa memberi akses ke tabel dasar. | `CREATE ROLE jisoo; GRANT SELECT ON geo_instructor TO jisoo;` |
| `ALTER DEFAULT PRIVILEGES ... GRANT ... ON TABLES TO r` | Privilege otomatis untuk tabel yang dibuat kemudian. | `ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT ON TABLES TO staf;` |
| `REVOKE UPDATE ON t FROM r` | Mencabut satu privilege tertentu. | `REVOKE UPDATE ON takes FROM kasir;` |
| `REVOKE SELECT (k) ON t FROM r` | Mencabut privilege kolom. | `REVOKE SELECT (dept_name) ON instructor FROM staf;` |
| `REVOKE GRANT OPTION FOR p ON t FROM r [CASCADE]` | Mencabut hanya hak meneruskan, privilege-nya tetap. | `REVOKE GRANT OPTION FOR DELETE ON pelanggan FROM jennie CASCADE;` |
| `REVOKE p ON t FROM r CASCADE` | Mencabut privilege beserta privilege yang diteruskan penerima ke role lain. | `REVOKE INSERT, UPDATE, DELETE ON pelanggan FROM jennie CASCADE;` |
| `REVOKE p ON t FROM r RESTRICT` | Gagal jika ada privilege turunan yang ikut tercabut; default di PostgreSQL. | `REVOKE SELECT ON department FROM PUBLIC RESTRICT;` |
| `REVOKE ALL PRIVILEGES ON t FROM r` | Mencabut semua privilege tabel. | `REVOKE ALL PRIVILEGES ON department FROM admin_data;` |
| `REVOKE r FROM user` | Mengeluarkan user dari role. | `REVOKE kasir FROM lisa;` |
| `ALTER TABLE t ENABLE ROW LEVEL SECURITY; CREATE POLICY ...` | Row-level security: setiap query otomatis disaring predikat policy. | `ALTER TABLE takes ENABLE ROW LEVEL SECURITY; CREATE POLICY own_takes ON takes FOR SELECT USING (id = current_user);` |
| `PREPARE nama(tipe) AS ...; EXECUTE nama(nilai)` | Prepared statement: nilai dikirim sebagai parameter sehingga mencegah SQL injection. | `PREPARE cari(TEXT) AS SELECT * FROM instructor WHERE name = $1; EXECUTE cari('X'' OR ''Y'' = ''Y');` |
| `DROP ROLE r` | Menghapus role; privilege yang dimilikinya harus dicabut dulu. | `REVOKE ALL ON ALL TABLES IN SCHEMA public FROM jisoo; DROP ROLE jisoo;` |

## Sling dan DuckDB

Perintah pada bagian ini dipakai di Praktikum 5 dan dijalankan dari shell container `elt-runner`. Perintah `sling` dijalankan di shell, sedangkan perintah SQL dan perintah bertitik dijalankan di dalam DuckDB CLI atau lewat opsi `-c`.

| Sintaks | Penjelasan | Contoh sintaks |
| --- | --- | --- |
| `sling conns list` | Menampilkan koneksi yang dikenali Sling, termasuk yang dibaca dari environment variable. | `sling conns list` |
| `sling conns test NAMA` | Menguji koneksi ke satu sumber atau target. Output yang benar diakhiri `success!`. | `sling conns test POSTGRES_OLTP` |
| `sling run -r berkas.yaml` | Menjalankan semua stream dalam replication file. | `sling run -r el/praprak_inc.yaml` |
| `sling run -r berkas.yaml --streams nama` | Menjalankan stream tertentu saja dari replication file. | `sling run -r el/praprak_inc.yaml --streams public.orders` |
| `mode: incremental` dan `update_key: kolom` | Kunci YAML untuk delta: hanya baris dengan nilai `update_key` di atas maksimum di target yang ditarik. | `update_key: updated_at` |
| `primary_key: [kolom, ...]` | Kunci YAML untuk upsert. Key composite ditulis sebagai list. Tanpa kunci ini, incremental hanya append. | `primary_key: [order_id, order_date]` |
| `duckdb berkas` | Membuka DuckDB CLI pada berkas database. Selama terbuka, proses lain tidak dapat menulis ke berkas itu. | `duckdb "$DWH_DUCKDB_FILE"` |
| `duckdb -readonly berkas` | Membuka berkas hanya untuk membaca, sehingga tidak menahan lock tulis. | `duckdb -readonly "$DWH_DUCKDB_FILE"` |
| `duckdb berkas -c "perintah"` | Menjalankan satu perintah lalu keluar. | `duckdb "$DWH_DUCKDB_FILE" -c ".read transform/praprak_transform.sql"` |
| `.tables` | Menampilkan nama tabel di semua schema tanpa nama schema-nya. | `.tables` |
| `SHOW ALL TABLES;` | Menampilkan tabel beserta schema, kolom, dan tipe kolom. | `SHOW ALL TABLES;` |
| `DESCRIBE schema.tabel;` | Menampilkan kolom dan tipe satu tabel. | `DESCRIBE raw.orders;` |
| `SUMMARIZE schema.tabel;` | Profil cepat setiap kolom: minimum, maksimum, jumlah nilai unik, dan persentase null. | `SUMMARIZE raw.customers;` |
| `count(DISTINCT (a, b))` | Menghitung pasangan key yang unik untuk memeriksa duplikat pada key composite. | `SELECT count(*), count(DISTINCT (order_id, order_date)) FROM raw.orders;` |
| `CREATE OR REPLACE TABLE t AS SELECT ...;` | Membuat ulang tabel dari query, sehingga transformasi idempotent. | `CREATE OR REPLACE TABLE mart.dim_customer AS SELECT * FROM raw.customers;` |
| `.quit` | Keluar dari DuckDB CLI dan melepas lock berkas. | `.quit` |
| `SELECT tableoid::regclass, count(*) FROM tabel GROUP BY 1;` | Perintah PostgreSQL untuk menghitung baris per partisi. | `SELECT tableoid::regclass, count(*) FROM orders GROUP BY 1 ORDER BY 1;` |
