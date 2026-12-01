# Outline Materi UTS Sistem Basis Data — HTML

Status: usulan untuk persetujuan; materi lengkap dan simulator belum ditulis.

Output yang diminta: HTML lokal, Bahasa Indonesia, seluruh enam materi; jalur Pareto untuk prioritas dan jalur lengkap; pencarian/navigasi, latihan beserta pembahasan, simulasi bertahap, diagram SVG editable dan gambar slide kompleks. Tidak ada hitung cost query.

## M1. Introduction to Database System

Sumber: deck 01 di folder Materi.

- **M1.1 — Sistem Basis Data dan DBMS:** Data terkait, DBMS, environment, pembeda database dengan file biasa.
- **M1.2 — Storage Manager:** Buffer manager, file manager, authorization/integrity, transaction manager, data dictionary.
- **M1.3 — Query Processor:** DDL interpreter, DML compiler, optimizer, evaluation engine; perjalanan SQL menuju data.
- **M1.4 — Transaction Management:** Peran recovery dan concurrency dalam konsistensi.
- **M1.5 — Arsitektur Aplikasi:** Centralized, client-server, parallel, distributed; two-tier dan three-tier sesuai slide.
- **M1.6 — Pengguna dan DBA:** Peran pengguna, otorisasi, skema, pemeliharaan dan backup.

## M2. Storage and File Structure; Indexing

Sumber: deck 03, 04 di folder Materi.

- **M2.1 — Hierarki Media Penyimpanan:** Volatile/nonvolatile, HDD, SSD, latency, random/sequential I/O.
- **M2.2 — Blok, Buffer, dan Akses Record:** Unit transfer, buffering, read-ahead, record identifier.
- **M2.3 — Fixed-Length Record:** Alamat record, penghapusan, free list.
- **M2.4 — Variable-Length Record dan Slotted Page:** Slot directory, pointer, pemindahan record tanpa mengubah identitas slot.
- **M2.5 — Organisasi Heap:** Insert, scan, trade-off pencarian.
- **M2.6 — Organisasi Sequential:** Data terurut, range, overflow dan reorganisasi.
- **M2.7 — Multitable Clustering:** Locality untuk join dan trade-off operasi lain.
- **M2.8 — Data Dictionary:** Metadata schema, file, indeks dan statistik.
- **M2.9 — Search Key dan Metrik Indeks:** Search key bukan selalu primary key; biaya akses, update dan ruang.
- **M2.10 — Clustering dan Secondary Index:** Urutan fisik, pointer, batas penggunaan sparse index.
- **M2.11 — Dense dan Sparse Index:** Entri setiap search-key versus sebagian; pencarian dan maintenance.
- **M2.12 — Multilevel Index:** Indeks atas indeks untuk mengurangi akses.
- **M2.13 — Struktur dan Pencarian B+-Tree:** Fanout, occupancy, root exception, linked leaves, point dan range search.
- **M2.14 — Penyisipan B+-Tree:** Overflow leaf, copy separator, split internal dan perubahan root.
- **M2.15 — Penghapusan B+-Tree:** Underflow, redistribute, merge, perubahan separator dan root.
- **M2.16 — B+-Tree File Organization:** Perbedaan leaf berisi record dengan leaf berisi pointer.
- **M2.17 — Hash Index dan Hash File:** Bucket, collision, overflow, equality versus range.
- **M2.18 — Bitmap Index:** Operasi AND/OR bit, cardinality dan trade-off update.
- **M2.19 — Definisi Indeks SQL:** CREATE INDEX, unique dan indeks komposit sesuai konteks slide.

## M3. Database Performance Tuning

Sumber: deck 02, 05 di folder Materi.

- **M3.1 — Workload dan Bottleneck:** Frekuensi, ukuran, selectivity, read/write, latency dan throughput.
- **M3.2 — Level Tuning:** Schema/index/query/transaction, parameter DBMS, hardware.
- **M3.3 — Hardware dan Buffering:** Mengurangi I/O, five-minute/one-minute rule sebagai aturan ekonomi historis.
- **M3.4 — RAID 0, 1, 5, dan 10:** Striping, mirroring, parity, kapasitas efektif, toleransi failure dan write penalty.
- **M3.5 — Simulation dan Benchmark:** OLTP/OLAP, TPC, throughput/response time dan batas perbandingan.
- **M3.6 — Horizontal Splitting:** Subset baris aktif/historis, rekonstruksi dan pemindahan atomik.
- **M3.7 — Vertical Splitting:** Subset atribut panas/dingin, key penghubung dan rekonstruksi join.
- **M3.8 — Denormalisasi:** Redundant/derived columns, collapsing/duplicating tables dan anomali.
- **M3.9 — Materialized View:** Join/agregasi tersimpan, refresh dan incremental maintenance.
- **M3.10 — Pemilihan dan Pemeliharaan Indeks:** Equality/range/join/order, composite key, update overhead, statistik dan ukur hasil.
- **M3.11 — Transaction Tuning:** Durasi lock, minibatch, batas atomicity dan konsistensi.

## M4. Query Processing, Optimization, dan SQL Tuning

Sumber: deck 06, 07, 08 di folder Materi.

- **M4.1 — Tahapan Query Processing:** Parsing, translation, optimization, execution; logical versus physical plan.
- **M4.2 — Algoritme Selection:** Scan, index scan, equality/range, AND/OR dan selectivity.
- **M4.3 — External Sort-Merge:** Run generation dan merge passes, buffer dan blocking; tanpa hitung cost.
- **M4.4 — Nested-Loop Join:** Tuple dan block nested loop; outer/inner dan buffer secara kualitatif.
- **M4.5 — Indexed Nested-Loop Join:** Probe indeks inner untuk setiap tuple outer.
- **M4.6 — Merge Join:** Input terurut, equality, duplicate groups.
- **M4.7 — Hash Join:** Partition/build/probe, equality, skew dan overflow.
- **M4.8 — Operasi Relasional Lain:** Projection, distinct, aggregation, set operations dan outer join.
- **M4.9 — Materialization:** Hasil antara tersimpan dan kapan perlu.
- **M4.10 — Pipelining:** Iterator demand-driven, producer-driven dan operator blocking.
- **M4.11 — Equivalence Rules:** Selection/projection pushdown, join associativity/commutativity dan counterexample.
- **M4.12 — Pemilihan Join Order:** Ukuran hasil antara, left-deep/bushy dan interesting order.
- **M4.13 — Statistik dan Cardinality:** Histogram, uniformity, distinct values, selectivity; terpisah dari cost I/O.
- **M4.14 — Cost-Based dan Heuristic Optimization:** Enumerasi, dynamic programming dan estimasi secara konseptual.
- **M4.15 — Nested Subquery dan Decorrelation:** Semantics, duplicate dan NULL.
- **M4.16 — Optimasi Tambahan dalam Slide:** View maintenance/selection, top-k, Halloween, join minimization, multiquery, parametric dan plan stability.
- **M4.17 — Sargability:** Fungsi pada kolom, range tanggal, leading wildcard dan jenis indeks.
- **M4.18 — Formulasi SQL dan Kesetaraan Hasil:** Projection eksplisit, join predicate, subquery/CTE, OR/UNION dan NULL/duplicate.
- **M4.19 — EXPLAIN dan Optimizer Hints:** Baca access path dan join; verifikasi klaim tuning yang bergantung DBMS.

## M5. Transaction

Sumber: deck 09 di folder Materi.

- **M5.1 — Transaksi dan ACID:** Contoh nonperbankan, invariant dan pembagian tanggung jawab DBMS/aplikasi.
- **M5.2 — State Transaksi:** Active, partially committed, committed, failed, aborted dan restart.
- **M5.3 — Schedule Serial dan Konkuren:** Urutan internal transaksi, interleaving dan anomali.
- **M5.4 — Konflik dan Conflict Equivalence:** RW, WR, WW lintas transaksi pada item sama; RR bukan konflik.
- **M5.5 — Conflict Serializability:** Precedence graph, cycle, topological order dan serial ekuivalen.
- **M5.6 — View Serializability:** Initial read, reads-from, final writer dan blind write.
- **M5.7 — Recoverability:** Reads-from dan urutan commit.
- **M5.8 — Cascadeless Schedule:** Commit penulis sebelum read pembaca; cascading rollback.
- **M5.9 — Isolation Level dan Read Phenomena:** Dirty/nonrepeatable/phantom reads dan SQL-92.
- **M5.10 — Definisi Transaksi SQL:** BEGIN, COMMIT, ROLLBACK, isolation dan implementasi sesuai slide.

## M6. Concurrency Control: Lock-Based Protocol

Sumber: deck 10a, 10b di folder Materi.

- **M6.1 — Shared dan Exclusive Lock:** Kompatibilitas, grant, wait dan aturan akses.
- **M6.2 — Basic Two-Phase Locking:** Growing, lock point, shrinking; jaminan dan batasan.
- **M6.3 — Strict dan Rigorous 2PL:** Tahan X versus semua lock hingga commit/abort.
- **M6.4 — Lock Conversion:** Upgrade saat growing, downgrade saat shrinking.
- **M6.5 — Automatic Lock Acquisition:** Read S, write X/upgrade, operasi blocked diantrikan dan prioritas resume.
- **M6.6 — Deadlock dan Starvation:** Wait-for graph berbeda dari precedence graph.
- **M6.7 — Deadlock Detection dan Recovery:** Cycle, pemilihan victim, rollback dan pencegahan starvation.
- **M6.8 — Pre-Declaration dan Lock Ordering:** Memutus hold-and-wait/circular-wait dengan trade-off.
- **M6.9 — Wait-Die:** Peminta tua menunggu; peminta muda abort; timestamp dipertahankan.
- **M6.10 — Wound-Wait:** Peminta tua abort holder muda; peminta muda menunggu; restart.
- **M6.11 — Timeout:** Sederhana tetapi dapat abort tanpa deadlock.
- **M6.12 — Lock Manager dan Lock Table:** Granted/requested locks, antrean dan pelepasan saat abort.
- **M6.13 — Tree Protocol:** First lock bebas, parent terkunci, unlock bebas, larangan relock dan batas recoverability.
- **M6.14 — Multiple Granularity:** Hierarki, fine/coarse dan implicit descendant locks.
- **M6.15 — Intention Locks:** IS, IX, SIX, compatibility matrix dan contoh konflik.
- **M6.16 — Protokol Hierarki dan Escalation:** Root-to-leaf acquisition, leaf-to-root release, 2PL dan escalation.

## Simulasi yang Diusulkan

1. B+-tree: urutan insert/split, range scan melalui leaf, delete/borrow/merge; kapasitas dan konvensi split dinyatakan jelas.
2. Hashing: pemetaan h(x), bucket, collision dan overflow.
3. Query plan: selection/projection pushdown dan pilihan join, menampilkan hasil antara tanpa cost I/O.
4. Schedule analyzer: konflik, precedence graph, cycle/urutan serial, reads-from, recoverable dan cascadeless. Hasil conflict test tidak otomatis dianggap bukti untuk seluruh view serializability.
5. Lock trace: grant/wait/queue/upgrade/commit/unlock, basic versus strict/rigorous, deadlock, wait-die dan wound-wait dengan timestamp asli.
6. Tree protocol dan multiple granularity: cek parent/relock, intention lock dan kompatibilitas per tingkat.

## Perubahan terhadap Alur Slide

Menggabungkan deck 03–04 menjadi materi kedua; deck 02 dan 05 menjadi materi ketiga; deck 06–08 menjadi materi keempat. Penyajian mengikuti urutan enam materi pengguna. Duplikasi slide dikelompokkan per konsep, bukan dihapus dari inventory. Materi 10b masuk karena masih lock-based; timestamp ordering, validation, snapshot isolation dan recovery logging yang muncul di bundel berada di luar batas permintaan. Prioritas Pareto mengubah urutan tinjauan cepat, bukan menghapus konsep scope.

## Hubungan Soal

Semua halaman bundel memakai nomor halaman fisik PDF, bukan nomor cetak. Rujukan latihan Google Docs memakai heading + nomor lokal karena penomoran dimulai ulang. Jawaban dalam sumber bukan kunci resmi dan perlu verifikasi.

- M1: Google Docs, Pengantar Database + Performance Tuning no. 1–6.
- M2: Bundel UTS 2019/2020 no. 1b–d (PDF 7); UTS 2020/2021 no. 2a–c (PDF 9); Google Docs, Indexing no. 1–6 dan soal B+-tree/hash.
- M3: Bundel UTS 2017/2018 no. 1a–d (PDF 3–4); UTS 2019/2020 no. 1a–c (PDF 7); UTS 2020/2021 no. 2d (PDF 9); Google Docs, Pengantar no. 7–16 dan kasus Schema & Index Tuning SUPPLIER/PRODUCT/SUPPLY.
- M4: Bundel UTS 2017/2018 no. 2 (PDF 4–5); UTS 2019/2020 no. 2 (PDF 7–8); UTS 2020/2021 no. 3 (PDF 10); Google Docs, Query Processing, Query Optimization, SQL Performance Tuning. Ambil mekanisme/transformasi, lewati subsoal hitung cost.
- M5: Bundel UTS 2017/2018 no. 3 (PDF 5–6); UTS 2019/2020 no. 3 (PDF 8); UTS 2020/2021 no. 4 (PDF 11); Google Docs, Transactions dan Transactions 2.
- M6: Bundel UTS 2017/2018 no. 4a–b (PDF 6); UTS 2019/2020 no. 4a (PDF 8); UTS 2020/2021 no. 5A–C (PDF 12–13); Google Docs, Concurrency Control dan Concurrency Control 2; slide 10a latihan halaman 14–15, 19, 26.
