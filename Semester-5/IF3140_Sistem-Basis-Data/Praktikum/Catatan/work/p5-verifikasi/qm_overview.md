### Praktikum 5

Praktikum 5 IF3140 mengujikan pipeline Data Integration berbasis ELT dari PostgreSQL OLTP yang terpartisi ke star schema di DuckDB dengan Sling CLI dan SQL. Bagian I worksheet adalah prapraktikum yang dikerjakan individu, sedangkan Bagian II baru dibagikan saat praktikum. Latihan di bawah memakai langkah Bagian I sebagai soal, ditambah soal buatan penulis untuk teori kuliah dan untuk perluasan yang mungkin muncul di Bagian II. Seluruh jawaban yang berupa perintah dijalankan pada starter kit prapraktikum.

| No. | Soal atau topik | Materi terkait | Sumber soal |
| --- | --- | --- | --- |
| 1 | Alasan primary key composite pada tabel terpartisi | Pipeline ELT dengan Sling dan DuckDB | Worksheet Praktikum 5, Jawaban 1 |
| 2 | Full-refresh sebagai snapshot atau delta | Latency, Batch Processing, dan CDC | Worksheet Praktikum 5, Jawaban 2 |
| 3 | Melengkapi `praprak_full.yaml`, `praprak_inc.yaml`, dan `praprak_transform.sql` | Pipeline ELT dengan Sling dan DuckDB | Worksheet Praktikum 5, bagian D sampai F |
| 4 | Query bukti idempotency dan top 5 provinsi | Pipeline ELT dengan Sling dan DuckDB | Worksheet Praktikum 5, bagian E dan F |
| 5 | Star schema tingkat item untuk persiapan Bagian II | Pipeline ELT dengan Sling dan DuckDB | Buatan penulis |
| 6 | ETL dan ELT, jenis transformasi, latency, CDC, dan interaction model | Tiga materi teori Praktikum 5 | Buatan penulis |

### Batas bukti Praktikum 5

- Bagian II worksheet belum tersedia, sehingga soal persiapan Bagian II hanya dugaan dari isi starter kit, bukan bocoran soal.
- Output acuan berasal dari starter kit yang dijalankan pada database baru dengan Sling 1.6.7 dan DuckDB 1.1.3. Versi Sling lain dapat menampilkan log dengan kata yang sedikit berbeda.

