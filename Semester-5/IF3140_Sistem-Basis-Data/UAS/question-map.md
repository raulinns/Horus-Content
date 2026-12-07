---
title: Peta Soal
---

Peta ini merangkum soal UAS lama dari Bundel Soal Sistem Basis Data (36 halaman). Frekuensi kemunculan topik adalah bukti historis, bukan prediksi soal berikutnya.

## UAS

Cakupan UAS IF3140 2026/2027 adalah materi kuliah setelah UTS, kecuali materi yang sudah diujikan pada Kuis 2: concurrency control protocol (timestamp-based, validation-based, multiversion scheme, operasi insert/delete, dan weak levels of consistency), failure and recovery, database system architecture, data integration and interoperability, serta data management dan data governance. Database Security tidak masuk ke dalam UAS, tetapi catatan dan latihannya tetap disimpan di folder ini.

| No. | Soal atau topik | Materi terkait | Sumber soal |
| --- | --- | --- | --- |
| 1 | Timestamp ordering dan multiversion timestamp ordering pada satu schedule | Timestamp-Based dan Validation-Based Protocol; Multiversion, Snapshot Isolation, dan Phantom | UAS 2017/2018 no. 1b |
| 2 | Log immediate modification, recovery setelah system failure, dan WAL | Recovery System | UAS 2017/2018 no. 2 |
| 3 | Privilege pembuatan relasi, grant dengan view, dan ancaman keamanan (di luar cakupan UAS 2026/2027) | Database Security | UAS 2017/2018 no. 3 |
| 4 | Log dengan checkpoint dan recovery setelah system failure | Recovery System | UAS 2018/2019 no. 1b–c |
| 5 | Grant, revoke, role, view, dan tabel ancaman keamanan (di luar cakupan UAS 2026/2027) | Database Security | UAS 2018/2019 no. 3 |
| 6 | Speed-up, scale-up, dan tiga faktor pembatasnya | Database System Architecture | UAS 2018/2019 no. 4a |
| 7 | Timestamp ordering dengan Thomas' Write Rule, log dengan checkpoint, recovery, dan WAL | Timestamp-Based dan Validation-Based Protocol; Recovery System | UAS 2019/2020 no. 1 |
| 8 | Empat cara penanggulangan ancaman dan dua ancaman pada UPT E-Learning (di luar cakupan UAS 2026/2027) | Database Security | UAS 2019/2020 no. 3 |
| 9 | Timestamp ordering dengan Thomas' Write Rule dan multiversion timestamp ordering | Timestamp-Based dan Validation-Based Protocol; Multiversion, Snapshot Isolation, dan Phantom | UAS 2020/2021 no. 1 |
| 10 | Log, recovery dengan checkpoint, dan WAL | Recovery System | UAS 2020/2021 no. 2 |
| 11 | Access control dengan SQL dan application security (di luar cakupan UAS 2026/2027) | Database Security | UAS 2020/2021 no. 3–4 |
| 12 | Transaction server vs data server dan speed-up vs scale-up | Database System Architecture | UAS 2020/2021 no. 5 |
| 13 | Pemilihan arsitektur untuk bank bercabang dan pemodelan gempa | Database System Architecture | UAS 2020/2021 no. 6 dan UAS 2021/2022 no. 1 |
| 14 | Interoperability pada open data (kuliah tamu) | Data Integration and Interoperability | UAS 2020/2021 no. 10 |
| 15 | Multiversion timestamp ordering atau multiversion two-phase locking | Multiversion, Snapshot Isolation, dan Phantom | UAS 2021/2022 no. 2 |
| 16 | Log dan recovery dengan restart transaksi | Recovery System | UAS 2021/2022 no. 3 |
| 17 | Speed-up, scale-up, dan tiga faktor pembatasnya | Database System Architecture | UAS 2021/2022 no. 4 |
| 18 | Validation-based protocol | Timestamp-Based dan Validation-Based Protocol | UAS 2021/2022 no. 6 |
| 19 | Snapshot isolation dengan first-committer-wins | Multiversion, Snapshot Isolation, dan Phantom | UAS 2021/2022 no. 8 |
| 20 | Pengertian dan alasan WAL | Recovery System | UAS 2021/2022 no. 10 |
| 21 | Timestamp ordering, validation-based protocol, dan phantom phenomenon | Timestamp-Based dan Validation-Based Protocol; Multiversion, Snapshot Isolation, dan Phantom | UAS 2024/2025 no. 1 |
| 22 | Multiversion protocol dan recovery (hanya topik) | Multiversion, Snapshot Isolation, dan Phantom; Recovery System | UAS 2024/2025 no. 2–3 |
| 23 | Shared-nothing parallel database vs distributed database untuk e-commerce global | Database System Architecture | UAS 2024/2025 no. 4 |
| 24 | Kaitan data management dan data governance, alasan governance, dan jenis data steward | Data Management dan Data Governance | UAS 2024/2025 no. 5 |
| 25 | Tantangan integrasi beberapa basis data ke data warehouse, ETL dan ELT | Data Integration and Interoperability | UAS 2024/2025 no. 6 |
| 26 | Peran data management vs data governance, tujuan strategis governance, tiga tipe data steward | Data Management dan Data Governance | UAS 2025/2026 no. 1 |
| 27 | Proses ETL/ELT dengan SQL dan pemilihan batch, real-time, atau near-real-time | Data Integration and Interoperability | UAS 2025/2026 no. 2 |
| 28 | Kelebihan dan kekurangan shared nothing dan distributed database, penanganan instance yang gagal | Database System Architecture | UAS 2025/2026 no. 3 |
| 29 | Logging dan system failure (hanya topik) | Recovery System | UAS 2025/2026 no. 4 |
| 30 | Timestamp ordering, validation-based protocol, dan bonus phantom phenomenon (hanya topik) | Timestamp-Based dan Validation-Based Protocol; Multiversion, Snapshot Isolation, dan Phantom | UAS 2025/2026 no. 5 |
| 31 | Pilih satu: MVTO, MV2PL, atau snapshot isolation (hanya topik) | Multiversion, Snapshot Isolation, dan Phantom | UAS 2025/2026 no. 6 |

Soal UAS lama tentang data warehouse, data mining, dan big data tidak dimasukkan karena topik tersebut tidak ada pada slide UAS 2026/2027. Halaman UAS 2019/2020 pada bundel berupa hasil scan, sehingga soalnya dibaca dari gambar halaman. Bundel UAS 2024/2025 dan 2025/2026 hanya mencatat topik tanpa data soal lengkap.

Pola yang konsisten pada naskah lama adalah satu soal concurrency control berbasis penelusuran schedule, satu soal recovery berupa penulisan log dan langkah recovery, satu soal arsitektur berupa perbandingan atau pemilihan arsitektur, dan, sejak 2024/2025, satu soal data management dan data governance serta satu soal data integration.

## Latihan Timestamp-Based dan Validation-Based Protocol

Semua jawaban pada bagian ini memakai asumsi berikut bila soal tidak menyatakan lain: transaksi yang di-rollback di-restart dengan timestamp baru yang lebih besar daripada semua timestamp yang ada, lalu operasinya sampai titik abort dieksekusi ulang lebih dahulu. Jawaban adalah turunan penulis yang diperiksa dengan skrip, bukan kunci resmi.

### Timestamp ordering pada exercise slide

Operasi T1, T2, dan T3 datang dengan urutan R1(A); R2(A); R3(B); R2(C); R2(B); W1(A); W1(C); C1; C3; W2(B); C2. Timestamp $(T_1, T_2, T_3) = (1, 2, 3)$. Tuliskan schedule akhir jika CC manager memakai timestamp ordering protocol.

> [!example]- Jawaban
> Penelusuran lima operasi pertama: semua read berhasil karena semua W-timestamp masih 0.
>
> | Operasi | Pemeriksaan | Hasil |
> | --- | --- | --- |
> | R1(A) | $1 \ge \text{W-TS}(A) = 0$ | $\text{R-TS}(A) = 1$ |
> | R2(A) | $2 \ge 0$ | $\text{R-TS}(A) = 2$ |
> | R3(B) | $3 \ge 0$ | $\text{R-TS}(B) = 3$ |
> | R2(C) | $2 \ge 0$ | $\text{R-TS}(C) = 2$ |
> | R2(B) | $2 \ge 0$ | $\text{R-TS}(B)$ tetap 3 |
>
> Operasi W1(A) melanggar aturan write pertama karena $TS(T_1) = 1 < \text{R-TS}(A) = 2$. T1 di-rollback dan di-restart dengan timestamp 4.
>
> Eksekusi ulang T1 dengan timestamp 4: R1(A) berhasil dan $\text{R-TS}(A) = 4$; W1(A) berhasil dan $\text{W-TS}(A) = 4$;
>
> W1(C) berhasil karena $4 \ge \text{R-TS}(C) = 2$, sehingga $\text{W-TS}(C) = 4$. Setelah itu C1 dan C3 dijalankan.
>
> Operasi W2(B) melanggar aturan write pertama karena $TS(T_2) = 2 < \text{R-TS}(B) = 3$. T2 di-rollback dan di-restart dengan timestamp 5.
>
> Eksekusi ulang R2(A), R2(C), R2(B), dan W2(B) berhasil karena semua timestamp item paling besar 4, lalu C2 dijalankan.
>
> Schedule akhir, dengan A menandai abort:
>
> R1(A); R2(A); R3(B); R2(C); R2(B); A1; R1(A); W1(A); W1(C); C1; C3; A2; R2(A); R2(C); R2(B); W2(B); C2.

### Timestamp ordering dengan restart prioritas

Empat transaksi mengirim operasi dengan urutan R1(A); R2(B); W1(C); R3(D); R4(E); W3(B); W2(C); W4(A); W1(D); C1; C2; C3; C4. Timestamp $T_i$ adalah $i$, dan semua timestamp item awalnya 0. Tuliskan schedule yang dihasilkan timestamp ordering protocol, termasuk A untuk transaksi yang rollback. Transaksi yang rollback mengeksekusi ulang instruksinya sampai titik rollback dengan prioritas.

> [!example]- Jawaban
> Delapan operasi pertama berhasil.
>
> | Operasi | Pemeriksaan | Hasil |
> | --- | --- | --- |
> | R1(A) | $1 \ge \text{W-TS}(A) = 0$ | $\text{R-TS}(A) = 1$ |
> | R2(B) | $2 \ge 0$ | $\text{R-TS}(B) = 2$ |
> | W1(C) | $1 \ge 0$ untuk R-TS dan W-TS | $\text{W-TS}(C) = 1$ |
> | R3(D) | $3 \ge 0$ | $\text{R-TS}(D) = 3$ |
> | R4(E) | $4 \ge 0$ | $\text{R-TS}(E) = 4$ |
> | W3(B) | $3 \ge \text{R-TS}(B) = 2$ dan $3 \ge 0$ | $\text{W-TS}(B) = 3$ |
> | W2(C) | $2 \ge 0$ dan $2 \ge \text{W-TS}(C) = 1$ | $\text{W-TS}(C) = 2$ |
> | W4(A) | $4 \ge \text{R-TS}(A) = 1$ dan $4 \ge 0$ | $\text{W-TS}(A) = 4$ |
>
> Operasi W1(D) gagal karena $TS(T_1) = 1 < \text{R-TS}(D) = 3$. T1 di-rollback dan mendapat timestamp 5.
>
> Eksekusi ulang T1:
>
> R1(A) berhasil karena $5 \ge \text{W-TS}(A) = 4$; W1(C) berhasil karena $5 \ge \text{W-TS}(C) = 2$; W1(D) berhasil karena $5 \ge \text{R-TS}(D) = 3$.
>
> Setelah itu keempat commit dijalankan.
>
> Schedule akhir:
>
> R1(A); R2(B); W1(C); R3(D); R4(E); W3(B); W2(C); W4(A); A1; R1(A); W1(C); W1(D); C1; C2; C3; C4.

### Satu schedule pada tiga protokol

Periksa apakah schedule S: R1(X); W2(X); W2(Y); W3(Y); W1(Y); C1; C2; C3 dapat dihasilkan oleh (a) timestamp ordering, (b) timestamp ordering dengan Thomas' Write Rule, dan (c) validation-based protocol. Timestamp $T_i$ adalah $i$, dan semua timestamp item awalnya 0.

> [!example]- Jawaban
> **(a)**
>
> Empat operasi pertama berhasil:
>
> R1(X) membuat $\text{R-TS}(X) = 1$, W2(X) membuat $\text{W-TS}(X) = 2$, W2(Y) membuat $\text{W-TS}(Y) = 2$, dan W3(Y) membuat $\text{W-TS}(Y) = 3$.
>
> Operasi W1(Y) gagal karena $TS(T_1) = 1 < \text{W-TS}(Y) = 3$, sehingga T1 di-rollback. Jadi, S tidak dapat dihasilkan oleh timestamp ordering.
>
> **(b)**
>
> Pada W1(Y), berlaku $1 \ge \text{R-TS}(Y) = 0$ tetapi $1 < \text{W-TS}(Y) = 3$. Write tersebut usang dan diabaikan, bukan menyebabkan rollback.
>
> Semua operasi lain berhasil seperti pada bagian pertama, sehingga S dapat dihasilkan dengan W1(Y) diabaikan.
>
> Schedule ini view-ekuivalen dengan urutan serial T1, T2, T3.
>
> **(c)**
>
> Waktu operasi dihitung dari posisi 1 sampai 8. Start: T1 = 1, T2 = 2, T3 = 4. Validasi dan finish dianggap terjadi saat commit: T1 = 6, T2 = 7, T3 = 8.
>
> Read set dan write set: T1 membaca X dan menulis Y; T2 menulis X dan Y; T3 menulis Y.
>
> Hanya T1 yang membaca, dan tidak ada transaksi lain yang tervalidasi sebelum T1.
>
> | Validasi | Pembanding | Kondisi yang terpenuhi |
> | --- | --- | --- |
> | T1 | tidak ada | lolos |
> | T2 | T1 | $2 < 6 < 7$ dan $WS(T_1) \cap RS(T_2) = \emptyset$ |
> | T3 | T1 | $4 < 6 < 8$ dan $WS(T_1) \cap RS(T_3) = \emptyset$ |
> | T3 | T2 | $4 < 7 < 8$ dan $WS(T_2) \cap RS(T_3) = \emptyset$ |
>
> Ketiga transaksi lolos validasi dengan urutan serial T1, T2, T3.
>
> Namun, write baru diterapkan pada write phase menurut urutan validasi, sehingga W1(Y) ditulis sebelum W2(X), W2(Y), dan W3(Y).
>
> Kesimpulan: S tidak dapat dihasilkan validation-based protocol apa adanya.
>
> Himpunan transaksi diterima, tetapi urutan write fisik pada S, yaitu W1(Y) setelah W3(Y), bukan urutan yang dihasilkan protokol.
>
> Nilai akhir Y berasal dari T3, bukan dari T1 seperti pada S.

### Timestamp ordering pada soal UAS 2017/2018

Schedule T1:R(X), T1:R(Y), T1:W(X), T3:W(Y), T2:R(Y), T1:W(Z), T2:R(X) dengan $TS(T_1, T_2, T_3) = (10, 20, 30)$. Apakah schedule dapat dieksekusi dengan timestamp ordering yang mengizinkan blind write? Jika tidak, apakah dapat dieksekusi dengan multiversion timestamp ordering?

> [!example]- Jawaban
> Penelusuran timestamp ordering:
>
> | Operasi | Pemeriksaan | Hasil |
> | --- | --- | --- |
> | R1(X) | $10 \ge 0$ | $\text{R-TS}(X) = 10$ |
> | R1(Y) | $10 \ge 0$ | $\text{R-TS}(Y) = 10$ |
> | W1(X) | $10 \ge 10$ dan $10 \ge 0$ | $\text{W-TS}(X) = 10$ |
> | W3(Y) | $30 \ge 10$ dan $30 \ge 0$ | $\text{W-TS}(Y) = 30$ |
> | R2(Y) | $20 < \text{W-TS}(Y) = 30$ | T2 di-rollback |
>
> Schedule tidak dapat dieksekusi apa adanya. Thomas' Write Rule juga tidak membantu karena operasi yang gagal adalah read.
>
> Penelusuran multiversion timestamp ordering: W1(X) membuat versi $X_{10}$ dan W3(Y) membuat versi $Y_{30}$.
>
> R2(Y) membaca $Y_0$, yaitu versi dengan W-timestamp terbesar yang $\le 20$, dan $\text{R-TS}(Y_0)$ menjadi 20.
>
> W1(Z) membuat versi $Z_{10}$ karena $10 \ge \text{R-TS}(Z_0) = 0$. R2(X) membaca $X_{10}$, yaitu versi terbaru yang $\le 20$.
>
> Semua operasi berhasil, sehingga schedule dapat dieksekusi dengan multiversion timestamp ordering.

### Thomas' Write Rule pada soal UAS 2020/2021

Empat transaksi Tw, Tx, Ty, dan Tz dengan timestamp 1, 2, 3, 4 mengirim operasi dengan urutan Rw(A), Rx(A), Ry(E), Rw(B), Rz(B), Wy(C), Wx(C), Rw(C), Rz(A), Rx(D), Wy(E), Wx(D), Wz(B). Semua timestamp item awalnya 0. Jelaskan eksekusi dengan timestamp ordering dan Thomas' Write Rule, lalu tuliskan schedule yang dihasilkan. Transaksi yang di-rollback mengeksekusi ulang operasinya sampai titik abort dengan prioritas.

> [!example]- Jawaban
> Notasi: indeks 1, 2, 3, 4 mewakili Tw, Tx, Ty, Tz.
>
> Enam operasi pertama berhasil, dan nilai timestamp menjadi $\text{R-TS}(A) = 2$, $\text{R-TS}(E) = 3$, $\text{R-TS}(B) = 4$, serta $\text{W-TS}(C) = 3$.
>
> Operasi Wx(C) memenuhi $2 \ge \text{R-TS}(C) = 0$ tetapi $2 < \text{W-TS}(C) = 3$. Write usang ini diabaikan.
>
> Operasi Rw(C) gagal karena $1 < \text{W-TS}(C) = 3$. Tw di-rollback dan mendapat timestamp 5, lalu Rw(A), Rw(B), dan Rw(C) dieksekusi ulang dengan berhasil.
>
> Nilai timestamp menjadi $\text{R-TS}(A) = 5$, $\text{R-TS}(B) = 5$, dan $\text{R-TS}(C) = 5$.
>
> Operasi berikutnya, yaitu Rz(A), Rx(D), Wy(E), dan Wx(D), berhasil.
>
> Nilai timestamp menjadi $\text{R-TS}(D) = 2$, $\text{W-TS}(E) = 3$, dan $\text{W-TS}(D) = 2$.
>
> Operasi Wz(B) gagal karena $4 < \text{R-TS}(B) = 5$. Tz di-rollback dan mendapat timestamp 6, lalu Rz(B), Rz(A), dan Wz(B) dieksekusi ulang dengan berhasil.
>
> Schedule yang dihasilkan:
>
> Rw(A); Rx(A); Ry(E); Rw(B); Rz(B); Wy(C); Wx(C) diabaikan; Aw; Rw(A); Rw(B); Rw(C); Rz(A); Rx(D); Wy(E); Wx(D); Az; Rz(B); Rz(A); Wz(B).

### Thomas' Write Rule pada soal UAS 2019/2020

Operasi Tx, Ty, dan Tz datang dengan urutan berikut dan timestamp $(T_x, T_y, T_z) = (1, 2, 3)$: Rx(A), Ry(A), Rz(B), Rx(B), Tz menghitung `C := 50` lalu Wz(C), Ty menghitung `C := 35` lalu Wy(C), Rx(C), Ry(D), Tz menghitung `B := B - 0.1*C` lalu Wz(B), dan Ty menghitung `D := 0.2*D + A` lalu Wy(D). Start tepat sebelum instruksi pertama dan commit tepat setelah instruksi terakhir transaksi itu. Jelaskan eksekusi dengan timestamp ordering dan Thomas' Write Rule sampai semua transaksi tuntas, dengan RTS dan WTS baru setelah setiap instruksi (awal 0 dan 0). Transaksi yang di-rollback mengeksekusi ulang instruksinya sampai bagian yang menyebabkan abort dengan prioritas.

> [!example]- Jawaban
>
> Notasi: indeks 1, 2, 3 mewakili Tx, Ty, Tz. Awalnya semua item bernilai RTS=0 dan WTS=0. Timestamp item tidak dikembalikan saat rollback.
>
> | Langkah | Operasi | Pemeriksaan | Hasil |
> | --- | --- | --- | --- |
> | 1 | R1(A) | `1 >= WTS(A)=0` | RTS(A)=1 |
> | 2 | R2(A) | `2 >= 0` | RTS(A)=2 |
> | 3 | R3(B) | `3 >= 0` | RTS(B)=3 |
> | 4 | R1(B) | `1 >= 0` | RTS(B) tetap 3 |
> | 5 | W3(C) | `3 >= RTS(C)=0` dan `3 >= WTS(C)=0` | WTS(C)=3 |
> | 6 | W2(C) | `2 >= RTS(C)=0`, tetapi `2 < WTS(C)=3` | Write usang diabaikan |
> | 7 | R1(C) | `1 < WTS(C)=3` | T1 di-rollback, timestamp baru 4 |
>
> Eksekusi ulang T1 dengan timestamp 4:
>
> R1(A) berhasil sehingga RTS(A)=4, R1(B) berhasil sehingga RTS(B)=4, dan R1(C) berhasil karena `4 >= WTS(C)=3` sehingga RTS(C)=4. Setelah itu C1.
>
> | Langkah | Operasi | Pemeriksaan | Hasil |
> | --- | --- | --- | --- |
> | 8 | R2(D) | `2 >= 0` | RTS(D)=2 |
> | 9 | W3(B) | `3 < RTS(B)=4` | T3 di-rollback, timestamp baru 5 |
>
> Rollback T3 membatalkan nilai C yang ditulisnya. Eksekusi ulang T3 dengan timestamp 5: R3(B) berhasil sehingga RTS(B)=5.
>
> W3(C) berhasil karena `5 >= RTS(C)=4` dan `5 >= WTS(C)=3` sehingga WTS(C)=5.
>
> W3(B) berhasil karena `5 >= RTS(B)=5` dan `5 >= WTS(B)=0` sehingga WTS(B)=5. Setelah itu C3.
>
> Langkah 10, W2(D): `2 >= RTS(D)=2` dan `2 >= WTS(D)=0`, sehingga write berhasil dan WTS(D)=2. Setelah itu C2.
>
> Schedule yang dihasilkan, dengan A menandai abort:
>
> `R1(A); R2(A); R3(B); R1(B); W3(C); W2(C) diabaikan; A1; R1(A); R1(B); R1(C); C1; R2(D); A3;`
>
> `R3(B); W3(C); W3(B); C3; W2(D); C2.`


### UAS 2021/2022 no. 6: validation-based protocol pada Tx, Ty, Tz

Urutan kedatangan operasi: Rx(A); Ry(A); Rz(B); Rx(B); Rz(C); Rx(C); Wx(B); Wy(C); Wx(C); Cx; Wz(B); Cz; Wy(A); Cy. Setiap transaksi dimulai tepat saat operasi pertamanya diterima. Jelaskan tahapan eksekusi dengan validation-based protocol sampai semua transaksi tuntas. Jika sebuah transaksi di-rollback, DBMS memprioritaskan eksekusi ulang transaksi tersebut.

> [!example]- Jawaban
>
> Asumsi: waktu dihitung dari nomor urut operasi, dan write phase selesai pada saat yang sama dengan validasi.
>
> Read set dan write set: RS(Tx) = {A, B, C}, WS(Tx) = {B, C}; RS(Ty) = {A}, WS(Ty) = {C, A}; RS(Tz) = {B, C}, WS(Tz) = {B}.
>
> StartTS: Tx = 1, Ty = 2, Tz = 3. Semua write pada langkah 7–9 hanya ditulis ke variabel lokal.
>
> **Langkah 10, Cx**
>
> ValidationTS(Tx) = 10. Belum ada transaksi lain yang tervalidasi, sehingga Tx lolos, menjalankan write phase, dan FinishTS(Tx) = 10.
>
> **Langkah 12, Cz**
>
> ValidationTS(Tz) = 12. Uji terhadap Tx: kondisi 1, FinishTS(Tx) = 10 < StartTS(Tz) = 3, tidak terpenuhi.
>
> Kondisi 2: StartTS(Tz) = 3 < FinishTS(Tx) = 10 < ValidationTS(Tz) = 12 terpenuhi, tetapi $WS(T_x) \cap RS(T_z) = \{B, C\}$, tidak kosong.
>
> Hasil: Tz gagal validasi dan di-rollback. Write lokal Wz(B) dibuang tanpa menyentuh basis data.
>
> **Eksekusi ulang Tz (langkah 13–16)**
>
> Tz dijalankan ulang: Rz(B) dengan StartTS baru = 13, Rz(C), Wz(B), lalu Cz dengan ValidationTS = 16.
>
> Uji terhadap Tx: FinishTS(Tx) = 10 < StartTS(Tz) = 13, sehingga kondisi 1 terpenuhi. Tz lolos, FinishTS(Tz) = 16.
>
> **Langkah 17–18, Wy(A) dan Cy**
>
> ValidationTS(Ty) = 18. Uji terhadap Tx: kondisi 2 terpenuhi karena 2 < 10 < 18 dan $WS(T_x) \cap RS(T_y) = \{B, C\} \cap \{A\} = \emptyset$.
>
> Uji terhadap Tz: kondisi 2 terpenuhi karena 2 < 16 < 18 dan $WS(T_z) \cap RS(T_y) = \{B\} \cap \{A\} = \emptyset$.
>
> Hasil: Ty lolos dan commit.
>
> **Kesimpulan**
>
> Tx commit, Tz di-rollback sekali lalu commit, dan Ty commit. Urutan serial yang ekuivalen mengikuti ValidationTS: Tx, Tz, Ty.

## Latihan Multiversion, Snapshot Isolation, dan Phantom

Jawaban pada bagian ini adalah turunan penulis yang diperiksa dengan skrip, bukan kunci resmi. Pada multiversion timestamp ordering, transaksi yang di-rollback di-restart dengan timestamp baru, versi yang dibuatnya dihapus, dan instruksinya sampai titik abort dieksekusi ulang lebih dahulu.

### Multiversion timestamp ordering tanpa abort

Urutan instruksi: R1(A), R2(A), R3(B), R1(B), W3(C), W2(C), R1(C), C1, R2(D), W3(B), C3, W2(D), C2, dengan $TS(T_1, T_2, T_3) = (1, 2, 3)$. Jelaskan eksekusi dengan multiversion timestamp ordering, termasuk versi data yang dihasilkan, serta status setiap transaksi.

> [!example]- Jawaban
> Penelusuran versi:
>
> | Operasi | Versi $Q_k$ | Hasil |
> | --- | --- | --- |
> | R1(A) | $A_0$ | baca $A_0$, $\text{R-TS}(A_0) = 1$ |
> | R2(A) | $A_0$ | baca $A_0$, $\text{R-TS}(A_0) = 2$ |
> | R3(B) | $B_0$ | baca $B_0$, $\text{R-TS}(B_0) = 3$ |
> | R1(B) | $B_0$ | baca $B_0$, R-TS tetap 3 |
> | W3(C) | $C_0$ dengan R-TS 0 | buat $C_3$ |
> | W2(C) | $C_0$ dengan R-TS 0 | buat $C_2$ |
> | R1(C) | $C_0$ | baca $C_0$, $\text{R-TS}(C_0) = 1$ |
> | R2(D) | $D_0$ | baca $D_0$, $\text{R-TS}(D_0) = 2$ |
> | W3(B) | $B_0$ dengan R-TS 3 | $3 \ge 3$, buat $B_3$ |
> | W2(D) | $D_0$ dengan R-TS 2 | $2 \ge 2$, buat $D_2$ |
>
> Tidak ada write yang ditolak, sehingga T1, T3, dan T2 commit sesuai urutan kedatangan.
>
> Versi akhir: A memiliki $A_0$; B memiliki $B_0$ dan $B_3$; C memiliki $C_0$, $C_2$, dan $C_3$; D memiliki $D_0$ dan $D_2$.

### Multiversion two-phase locking

Gunakan urutan instruksi yang sama dengan soal sebelumnya. Jelaskan eksekusi dengan multiversion two-phase locking, dengan ts-counter awal 0.

> [!example]- Jawaban
> Klasifikasi: T1 hanya membaca, sehingga T1 adalah transaksi read-only.
>
> T2 dan T3 menulis, sehingga keduanya update transaction yang memakai rigorous two-phase locking.
>
> T1 mendapat timestamp sebesar ts-counter saat mulai, yaitu 0. T1 membaca $A_0$, $B_0$, dan $C_0$ tanpa lock, lalu commit.
>
> T2 memperoleh S-lock pada A untuk R2(A).
>
> T3 memperoleh S-lock pada B untuk R3(B), lalu X-lock pada C untuk W3(C) dan membuat versi C dengan W-timestamp $\infty$.
>
> W2(C) membutuhkan X-lock pada C yang dipegang T3, sehingga T2 menunggu. Karena T2 terblok, R2(D) juga tertunda.
>
> W3(B) meng-upgrade S-lock T3 pada B menjadi X-lock, karena T1 yang read-only tidak memegang lock. T3 membuat versi B dengan W-timestamp $\infty$.
>
> Saat C3, $TS(T_3)$ menjadi 1, versi yang dibuat T3 menjadi $C_1$ dan $B_1$, ts-counter menjadi 1, dan semua lock T3 dilepas.
>
> T2 kemudian memperoleh X-lock pada C dan membuat versi C. Setelah itu T2 menjalankan R2(D) dengan S-lock, lalu W2(D) dengan upgrade ke X-lock.
>
> Saat C2, $TS(T_2)$ menjadi 2, versi T2 menjadi $C_2$ dan $D_2$, dan ts-counter menjadi 2. Semua transaksi commit.
>
> Versi akhir: A memiliki $A_0$; B memiliki $B_0$ dan $B_1$; C memiliki $C_0$, $C_1$, dan $C_2$; D memiliki $D_0$ dan $D_2$.

### Snapshot isolation dengan first-committer-wins

Nilai awal $A = 10$, $B = 20$, $C = 0$, dan $D = 30$. Urutan instruksi: R1(A); R2(A); R3(B); R1(B); T3 menghitung $C := 50$ lalu W3(C); T2 menghitung $C := 35$ lalu W2(C); R1(C); C1; R2(D); T3 menghitung $B := B - 0.1 C$ lalu W3(B); C3; T2 menghitung $D := 0.2 D + A$ lalu W2(D); C2. Jelaskan eksekusi dengan snapshot isolation dan first-committer-wins, termasuk versi dan nilai data akhir.

> [!example]- Jawaban
> Snapshot: T1, T2, dan T3 mulai sebelum ada transaksi yang commit, sehingga ketiganya memakai snapshot awal $A = 10$, $B = 20$, $C = 0$, $D = 30$.
>
> T3 menulis $C = 50$ dan T2 menulis $C = 35$ hanya pada snapshot masing-masing. Karena itu, R1(C) membaca $C = 0$.
>
> C1: T1 tidak menulis apa pun, sehingga T1 commit tanpa membuat versi.
>
> R2(D) membaca $D = 30$. T3 menghitung B dengan nilai C miliknya sendiri:
>
> $$
> B = 20 - 0.1 \times 50 = 15
> $$
>
> C3: tidak ada transaksi konkuren yang sudah commit dengan menulis B atau C, sehingga T3 commit dan membuat versi $B = 15$ serta $C = 50$.
>
> T2 menghitung D dari snapshot-nya:
>
> $$
> D = 0.2 \times 30 + 10 = 16
> $$
>
> C2: T2 akan menulis C dan D, tetapi T3 yang konkuren sudah lebih dahulu commit dengan menulis C.
>
> T2 bukan first committer untuk C, sehingga T2 abort dan perubahan lokalnya, yaitu $C = 35$ dan $D = 16$, dibuang.
>
> Status akhir: T1 commit, T3 commit, T2 abort. Nilai akhir adalah $A = 10$, $B = 15$, $C = 50$, dan $D = 30$, dengan versi baru $B$ dan $C$ dari T3.

### Multiversion timestamp ordering pada soal UAS 2021/2022

Urutan instruksi: R1(A), R2(C), R3(A), R2(B), W1(A), R3(C), W2(C), R1(C), W1(C), C1, R2(D), W2(D), C2, R3(D), C3, dengan $TS(T_1, T_2, T_3) = (1, 2, 3)$. Jelaskan eksekusi dengan multiversion timestamp ordering, termasuk versi data dan proses rollback.

> [!example]- Jawaban
> Empat read pertama membaca versi awal dan membuat $\text{R-TS}(A_0) = 3$, $\text{R-TS}(C_0) = 2$, serta $\text{R-TS}(B_0) = 2$.
>
> W1(A) gagal karena $TS(T_1) = 1 < \text{R-TS}(A_0) = 3$.
>
> T1 di-rollback dan mendapat timestamp 4.
>
> Eksekusi ulang R1(A) membaca $A_0$, lalu W1(A) membuat $A_4$.
>
> R3(C) membaca $C_0$ dan membuat $\text{R-TS}(C_0) = 3$. W2(C) gagal karena $2 < 3$. T2 di-rollback dan mendapat timestamp 5.
>
> Eksekusi ulang R2(C) dan R2(B) membaca versi awal, lalu W2(C) membuat $C_5$.
>
> R1(C) dengan timestamp 4 membaca $C_0$, karena $C_5$ lebih besar daripada 4. Namun, $\text{R-TS}(C_0)$ sudah 5, sehingga W1(C) gagal karena $4 < 5$.
>
> T1 di-rollback lagi, versi $A_4$ dihapus, dan T1 mendapat timestamp 6.
>
> Eksekusi ulang R1(A) membaca $A_0$, W1(A) membuat $A_6$, R1(C) membaca $C_5$, dan W1(C) membuat $C_6$. Setelah itu C1 dijalankan.
>
> R2(D) membaca $D_0$ dan W2(D) membuat $D_5$, lalu C2 dijalankan. R3(D) dengan timestamp 3 membaca $D_0$, lalu C3 dijalankan.
>
> Versi akhir: A memiliki $A_0$ dan $A_6$; B memiliki $B_0$; C memiliki $C_0$, $C_5$, dan $C_6$; D memiliki $D_0$ dan $D_5$.
>
> Catatan: T1 membaca $C_5$ milik T2 lalu commit sebelum T2 commit.
>
> MVTO murni tidak mencegah hal ini, sehingga schedule tidak recoverable kecuali sistem menambahkan commit dependency.

### Phantom phenomenon pada soal UAS 2024/2025

T1 menjalankan `SELECT AVG(IPK) FROM mahasiswa WHERE jurusan = 'IF'` tanpa commit. Kemudian T2 menyisipkan mahasiswa baru berjurusan IF dan langsung commit. Setelah itu T1 menjalankan query agregat lagi lalu commit. Apakah T1 dan T2 konflik? Sebutkan fenomenanya dan cara menanganinya.

> [!example]- Jawaban
> Kedua transaksi konflik secara konseptual walaupun tidak mengakses tuple yang sama.
>
> T1 membaca informasi tentang himpunan tuple yang memenuhi predicate `jurusan = 'IF'`, sedangkan T2 mengubah himpunan tersebut dengan menyisipkan tuple baru.
>
> Fenomena ini adalah phantom phenomenon.
>
> Jika T1 mengulang predicate read yang sama, T1 dapat melihat tuple baru.
>
> Hasil tersebut berbeda dari eksekusi serial mana pun yang menempatkan T1 seluruhnya sebelum T2.
>
> Cara pertama adalah mengaitkan item data dengan relasi `mahasiswa`:
>
> T1 memperoleh S-lock pada item itu, dan T2 harus memperoleh X-lock sebelum insert, sehingga T2 menunggu T1.
>
> Cara kedua, dengan concurrency yang lebih baik, adalah index locking.
>
> T1 mengunci dalam S-mode semua leaf index `jurusan` yang diaksesnya.
>
> Insert T2 harus memperoleh X-lock pada leaf yang terdampak, sehingga konflik terdeteksi.
>
> Isolation level serializable pada DBMS yang mendukungnya juga mencegah fenomena ini.


### UAS 2021/2022 no. 8: snapshot isolation dengan nilai data

Nilai awal A = 10, B = 20, C = 30, D = 40. Urutan kedatangan: R1(A); R2(C); R3(A); R2(B); T1: A := A + 0.1A; W1(A); R3(C); T2: C := C + 0.1B; W2(C); R1(C); T1: C := A + 10; W1(C); Commit T1; R2(D); T2: D := D + C; W2(D); Commit T2; R3(D); T3: D := 0.5A + 0.5C; W3(D); Commit T3. Setiap transaksi dimulai tepat sebelum instruksi pertamanya. Jalankan dengan snapshot isolation (first-committer-wins), tuliskan versi dan nilainya, lalu status akhir setiap transaksi.

> [!example]- Jawaban
>
> Snapshot setiap transaksi diambil saat transaksi mulai, yaitu sebelum ada transaksi yang commit, sehingga ketiganya melihat A = 10, B = 20, C = 30, D = 40.
>
> | No. | Operasi | Proses | Nilai |
> | --- | --- | --- | --- |
> | 1 | R1(A) | Baca snapshot T1 | A = 10 |
> | 2 | R2(C) | Baca snapshot T2 | C = 30 |
> | 3 | R3(A) | Baca snapshot T3 | A = 10 |
> | 4 | R2(B) | Baca snapshot T2 | B = 20 |
> | 5 | W1(A) | Salinan privat T1: 10 + 0,1(10) | A = 11 |
> | 6 | R3(C) | Baca snapshot T3 | C = 30 |
> | 7 | W2(C) | Salinan privat T2: 30 + 0,1(20) | C = 32 |
> | 8 | R1(C) | Tulisan T2 belum commit, sehingga T1 membaca snapshot | C = 30 |
> | 9 | W1(C) | Salinan privat T1: A + 10 = 11 + 10 | C = 21 |
> | 10 | Commit T1 | Write set {A, C}; belum ada transaksi konkuren yang commit | Commit: A1 = 11, C1 = 21 |
> | 11 | R2(D) | Baca snapshot T2 | D = 40 |
> | 12 | W2(D) | Salinan privat T2: 40 + 32 | D = 72 |
> | 13 | Commit T2 | Write set {C, D}; T1 konkuren dan sudah commit dengan menulis C | Abort |
> | 14 | R3(D) | Baca snapshot T3 | D = 40 |
> | 15 | W3(D) | Salinan privat T3: 0,5(10) + 0,5(30) | D = 20 |
> | 16 | Commit T3 | Write set {D}; T1 menulis A dan C, T2 abort | Commit: D3 = 20 |
>
> Status akhir: T1 commit, T2 abort, T3 commit.
>
> Versi akhir: A0 = 10 dan A1 = 11; B0 = 20; C0 = 30 dan C1 = 21; D0 = 40 dan D3 = 20. Versi C = 32 dan D = 72 milik T2 dibuang.
>
> T3 tetap commit walaupun memakai nilai A dan C lama, karena snapshot isolation hanya memeriksa irisan write set.

## Latihan Recovery System

Semua log memakai immediate database modification. Jawaban adalah turunan penulis; soal log dengan abort dan restart mengikuti pembahasan pada dokumen latihan dan diperiksa ulang.

### Log dan recovery pada soal UAS 2017/2018

Gunakan schedule T1:R(X), T1:R(Y), T1:W(X), T3:W(Y), T2:R(Y), T1:W(Z), T2:R(X). Start transaksi tepat sebelum instruksi pertamanya dan commit tepat setelah instruksi terakhirnya. (a) Tuliskan isi log. (b) Jelaskan recovery jika system failure terjadi setelah T2:R(Y). (c) Jelaskan WAL dan alasannya.

> [!example]- Jawaban
> **(a)**
>
> Nilai lama ditulis dengan indeks 0 dan nilai baru dengan indeks 1. T3 hanya memiliki satu instruksi, sehingga commit tepat setelah W3(Y).
>
> `<T1 start>`, `<T1, X, X0, X1>`, `<T3 start>`, `<T3, Y, Y0, Y1>`, `<T3 commit>`, `<T2 start>`, `<T1, Z, Z0, Z1>`, `<T1 commit>`, `<T2 commit>`.
>
> **(b)**
>
> Saat failure, log berakhir pada `<T2 start>`. Tidak ada checkpoint, sehingga redo phase memindai dari awal log dengan undo-list kosong.
>
> Redo phase: `<T1 start>` menambah T1; `<T1, X, X0, X1>` di-redo menjadi X1; `<T3 start>` menambah T3; `<T3, Y, Y0, Y1>` di-redo menjadi Y1;
>
> `<T3 commit>` menghapus T3; `<T2 start>` menambah T2. Undo-list akhir adalah T1 dan T2.
>
> Undo phase memindai mundur. `<T2 start>` ditemukan lebih dahulu, sehingga ditulis `<T2 abort>`.
>
> Lalu `<T1, X, X0, X1>` di-undo menjadi X0 dengan log `<T1, X, X0>`. Terakhir `<T1 start>` ditemukan, sehingga ditulis `<T1 abort>`.
>
> Nilai akhir: X = X0 dan Y = Y1. Perubahan T3 bertahan karena T3 sudah commit.
>
> **(c)**
>
> WAL mengharuskan semua log record yang berkaitan dengan sebuah blok data di-output ke stable storage sebelum blok tersebut di-output ke disk.
>
> WAL diperlukan karena steal policy mengizinkan blok berisi perubahan transaksi uncommitted ditulis ke disk.
>
> Tanpa WAL, jika blok X berisi X1 ditulis ke disk lalu crash terjadi sebelum `<T1, X, X0, X1>` tersimpan, nilai X0 tidak dapat dipulihkan.

### Log dengan checkpoint pada soal UAS 2020/2021

Schedule: R1(A); R2(A); R3(E); R1(B); R4(B); W3(C); R4(A); W3(E); C3; W2(C); R2(D); W2(D); C2; R1(C); C1; W4(B); C4. Nilai awal A0 sampai E0, dan setiap write mengubah $X_i$ menjadi $X_{i+1}$. Checkpoint tepat setelah R2(D). (a) Tuliskan isi log. (b) Jelaskan recovery jika system failure terjadi tepat sebelum T4 commit.

> [!example]- Jawaban
> **(a)**
>
> Start setiap transaksi ditulis tepat sebelum instruksi pertamanya. Pada saat checkpoint, T3 sudah commit, sedangkan T1, T2, dan T4 masih aktif.
>
> - `<T1 start>`
> - `<T2 start>`
> - `<T3 start>`
> - `<T4 start>`
> - `<T3, C, C0, C1>`
> - `<T3, E, E0, E1>`
> - `<T3 commit>`
> - `<T2, C, C1, C2>`
> - `<checkpoint {T1, T2, T4}>`
> - `<T2, D, D0, D1>`
> - `<T2 commit>`
> - `<T1 commit>`
> - `<T4, B, B0, B1>`
> - `<T4 commit>`
>
> **(b)**
>
> Failure terjadi sebelum `<T4 commit>` ditulis, sehingga log berakhir pada `<T4, B, B0, B1>`.
>
> Redo phase dimulai dari checkpoint dengan undo-list T1, T2, T4.
>
> | Log record | Tindakan | Undo-list |
> | --- | --- | --- |
> | `<T2, D, D0, D1>` | redo, D = D1 | T1, T2, T4 |
> | `<T2 commit>` | hapus T2 | T1, T4 |
> | `<T1 commit>` | hapus T1 | T4 |
> | `<T4, B, B0, B1>` | redo, B = B1 | T4 |
>
> Undo phase memindai mundur dari akhir log. `<T4, B, B0, B1>` di-undo menjadi B0 dengan log `<T4, B, B0>`.
>
> Pemindaian berlanjut melewati checkpoint sampai `<T4 start>`, lalu ditulis `<T4 abort>`.
>
> Nilai akhir: A = A0, B = B0, C = C2, D = D1, dan E = E1.

### Log dengan abort dan restart

Schedule: R1(A); R2(B); R3(C); R1(B); R2(D); R3(A); W2(D); A2; W3(C); C3; W1(A); C1; R2(B); R2(D); W2(D); W2(A); C2. Nilai awal A0 sampai D0, dan setiap write mengubah $X_i$ menjadi $X_{i+1}$. Checkpoint terakhir tepat setelah T2 menyelesaikan rollback, dan system failure terjadi tepat sebelum T2 commit setelah dijalankan kembali. (a) Jelaskan recovery. (b) Tuliskan log final.

> [!example]- Jawaban
> **(a)**
>
> Log sampai checkpoint adalah `<T1 start>`, `<T2 start>`, `<T3 start>`, `<T2, D, D0, D1>`, `<T2, D, D0>`, `<T2 abort>`, dan `<checkpoint {T1, T3}>`.
>
> T2 sudah abort dan D sudah kembali ke D0.
>
> Setelah checkpoint, log berisi `<T3, C, C0, C1>`, `<T3 commit>`, `<T1, A, A0, A1>`, `<T1 commit>`, `<T2 start>`, `<T2, D, D0, D1>`, dan `<T2, A, A1, A2>`.
>
> | Log record | Tindakan redo | Undo-list |
> | --- | --- | --- |
> | awal | dari checkpoint | T1, T3 |
> | `<T3, C, C0, C1>` | C = C1 | T1, T3 |
> | `<T3 commit>` | hapus T3 | T1 |
> | `<T1, A, A0, A1>` | A = A1 | T1 |
> | `<T1 commit>` | hapus T1 | kosong |
> | `<T2 start>` | tambah T2 | T2 |
> | `<T2, D, D0, D1>` | D = D1 | T2 |
> | `<T2, A, A1, A2>` | A = A2 | T2 |
>
> Undo phase untuk T2: `<T2, A, A1, A2>` di-undo menjadi A1 dengan log `<T2, A, A1>`, lalu `<T2, D, D0, D1>` di-undo menjadi D0 dengan log `<T2, D, D0>`.
>
> Saat `<T2 start>` kedua ditemukan, ditulis `<T2 abort>`.
>
> Nilai akhir: A = A1, B = B0, C = C1, dan D = D0.
>
> **(b)**
>
> Log final adalah log sebelum failure ditambah tiga record hasil undo phase: `<T2, A, A1>`, `<T2, D, D0>`, dan `<T2 abort>`.

### Log dan recovery pada soal UAS 2019/2020

Pakai schedule hasil soal Thomas' Write Rule di atas. (a) Tuliskan isi log dengan immediate database modification. Nilai awal A, B, C, D adalah 5, 35, 20, 10, dan checkpoint dilakukan tepat setelah eksekusi Write(C) pada Ty. (b) Jika terjadi system failure tepat setelah Write(D) dan sebelum commit, jelaskan langkah demi langkah proses recovery. (c) Jelaskan apa itu write-ahead logging (WAL) dan alasannya.

> [!example]- Jawaban
>
> Asumsi: write yang diabaikan Thomas' Write Rule tidak ditulis ke log, sehingga checkpoint dipasang tepat setelah W2(C) diproses.
>
> Setiap restart menulis `<Ti start>` baru. Teks soal menyebut Tz pada Write(D), tetapi Write(D) dilakukan Ty, sehingga yang dimaksud adalah Ty.
>
> **(a)**
>
> Nilai yang ditulis: W3(C) memberi `C = 50`; W3(B) memberi `B = 35 - 0.1*50 = 30`; W2(D) memberi `D = 0.2*10 + 5 = 7`.
>
> Isi log, berurutan:
> 1. `<T1 start>`
> 2. `<T2 start>`
> 3. `<T3 start>`
> 4. `<T3, C, 20, 50>`
> 5. `<checkpoint {T1, T2, T3}>`
> 6. `<T1 abort>`
> 7. `<T1 start>`
> 8. `<T1 commit>`
> 9. `<T3, C, 20>`
> 10. `<T3 abort>`
> 11. `<T3 start>`
> 12. `<T3, C, 20, 50>`
> 13. `<T3, B, 35, 30>`
> 14. `<T3 commit>`
> 15. `<T2, D, 10, 7>`
> 16. `<T2 commit>`
>
> T1 tidak memiliki update, sehingga rollback T1 hanya menulis `<T1 abort>`. Rollback T3 menulis compensation record `<T3, C, 20>` sebelum `<T3 abort>`.
>
> **(b)**
>
> Log yang tersisa saat failure berakhir pada `<T2, D, 10, 7>`.
>
> Checkpoint terakhir berisi daftar `{T1, T2, T3}`, sehingga undo-list awal adalah T1, T2, T3. Disk saat checkpoint: `A = 5, B = 35, C = 50, D = 10`.
>
> Redo phase, memindai maju dari checkpoint:
>
> | Log record | Tindakan | Undo-list |
> | --- | --- | --- |
> | `<T1 abort>` | Hapus T1 | T2, T3 |
> | `<T1 start>` | Tambah T1 | T1, T2, T3 |
> | `<T1 commit>` | Hapus T1 | T2, T3 |
> | `<T3, C, 20>` | Redo, `C = 20` | T2, T3 |
> | `<T3 abort>` | Hapus T3 | T2 |
> | `<T3 start>` | Tambah T3 | T2, T3 |
> | `<T3, C, 20, 50>` | Redo, `C = 50` | T2, T3 |
> | `<T3, B, 35, 30>` | Redo, `B = 30` | T2, T3 |
> | `<T3 commit>` | Hapus T3 | T2 |
> | `<T2, D, 10, 7>` | Redo, `D = 7` | T2 |
>
> Undo phase, memindai mundur dengan undo-list T2:
>
> `<T2, D, 10, 7>`: undo, `D = 10`, tulis `<T2, D, 10>`.
>
> Pemindaian berlanjut melewati checkpoint sampai `<T2 start>`. Di sana tulis `<T2 abort>` dan T2 keluar dari undo-list.
>
> Nilai akhir: `A = 5, B = 30, C = 50, D = 10`. Log final adalah log di atas ditambah `<T2, D, 10>` dan `<T2 abort>`.
>
> **(c)**
>
> WAL: sebelum blok data di main memory ditulis ke disk, semua log record untuk data pada blok itu harus sudah ada di stable storage.
>
> Alasannya, jawaban lengkap ada pada kelompok Write-ahead logging di bawah.

### UAS 2018/2019 no. 1b–c: log dengan checkpoint dan nilai data

Urutan instruksi T1–T4: R1(A); R2(B); T2: B := B + 6; W2(B); R1(D); T1: $D := D \times 0{,}6A$; W1(D); R4(D); T4: $D := D - 10$; W4(D); T3: C := 40; W3(C); R4(A); T4: $A := A - 10$; W4(A); R2(D); T2: D := D + 0,5B; W2(D); R3(D); T3: Display(D). Start tepat sebelum instruksi pertama dan commit tepat setelah instruksi terakhir setiap transaksi. Nilai awal A, B, C, D adalah 30, 12, 30, 20, dan checkpoint terjadi tepat setelah T1 commit. (b) Tuliskan isi log dengan immediate database modification. (c) Jika system failure terjadi tepat setelah W2(D), jelaskan proses recovery.

> [!example]- Jawaban
>
> **(b)**
>
> Asumsi: $D := D \times 0{,}6A$ dibaca sebagai $D \times 0{,}6 \times A = 20 \times 0{,}6 \times 30 = 360$.
>
> Soal (a) tentang automatic acquisition of locks termasuk materi lock-based protocol dan tidak dibahas di sini.
>
> | No. | Log record |
> | --- | --- |
> | 1 | `<T1 start>` |
> | 2 | `<T2 start>` |
> | 3 | `<T2, B, 12, 18>` |
> | 4 | `<T1, D, 20, 360>` |
> | 5 | `<T1 commit>` |
> | 6 | `<checkpoint {T2}>` |
> | 7 | `<T4 start>` |
> | 8 | `<T4, D, 360, 350>` |
> | 9 | `<T3 start>` |
> | 10 | `<T3, C, 30, 40>` |
> | 11 | `<T4, A, 30, 20>` |
> | 12 | `<T4 commit>` |
> | 13 | `<T2, D, 350, 359>` |
> | 14 | `<T2 commit>` |
> | 15 | `<T3 commit>` |
>
> Nilai W2(D) dihitung dari $350 + 0{,}5 \times 18 = 359$.
>
> **(c)**
>
> Log saat failure berakhir pada record 13. Langkah pertama adalah menelusuri log mundur sampai `<checkpoint {T2}>`, sehingga undo-list awal = {T2}.
>
> Redo phase dari checkpoint ke depan:
>
> | Record | Aksi | Undo-list |
> | --- | --- | --- |
> | `<T4 start>` | Tambah T4 | {T2, T4} |
> | `<T4, D, 360, 350>` | D = 350 | {T2, T4} |
> | `<T3 start>` | Tambah T3 | {T2, T4, T3} |
> | `<T3, C, 30, 40>` | C = 40 | {T2, T4, T3} |
> | `<T4, A, 30, 20>` | A = 20 | {T2, T4, T3} |
> | `<T4 commit>` | Hapus T4 | {T2, T3} |
> | `<T2, D, 350, 359>` | D = 359 | {T2, T3} |
>
> Undo phase dari akhir log ke belakang sampai start semua transaksi di undo-list ditemukan:
>
> | Record | Aksi |
> | --- | --- |
> | `<T2, D, 350, 359>` | D = 350, tulis `<T2, D, 350>` |
> | `<T3, C, 30, 40>` | C = 30, tulis `<T3, C, 30>` |
> | `<T3 start>` | Tulis `<T3 abort>`, hapus T3 |
> | `<T2, B, 12, 18>` | B = 12, tulis `<T2, B, 12>` |
> | `<T2 start>` | Tulis `<T2 abort>`, hapus T2 |
>
> Nilai akhir: A = 20, B = 12, C = 30, D = 350. T1 dan T4 tetap committed, sedangkan T2 dan T3 dibatalkan.

### UAS 2021/2022 no. 3: log dengan abort, restart, dan checkpoint

Urutan instruksi T1–T4: R1(A); R2(A); R3(B); R1(B); R3(C); W4(C); W2(C); A2; R2(A); W2(C); R1(C); A1; R1(A); R1(B); R1(C); R2(D); W3(B); A3; R3(B); R3(C); W3(B); W2(D). Start tepat sebelum instruksi pertama, commit tepat setelah instruksi terakhir, dan transaksi yang abort di-restart tepat setelah abort. Nilai awal A0, B0, C0, D0; setiap write mengubah $Q_i$ menjadi $Q_{i+1}$. Checkpoint tepat setelah W(C) pertama T2. (a) Tuliskan isi log. (b) Jika system failure terjadi tepat setelah W2(D), jelaskan recovery dan tuliskan log final.

> [!example]- Jawaban
>
> **(a)**
>
> | No. | Instruksi | Log record |
> | --- | --- | --- |
> | 1 | R1(A), R2(A), R3(B) | `<T1 start>`, `<T2 start>`, `<T3 start>` |
> | 2 | W4(C) | `<T4 start>`, `<T4, C, C0, C1>`, `<T4 commit>` |
> | 3 | W2(C) | `<T2, C, C1, C2>` |
> | 4 | Checkpoint | `<checkpoint {T1, T2, T3}>` |
> | 5 | A2 | `<T2, C, C1>`, `<T2 abort>` |
> | 6 | Restart T2, W2(C) | `<T2 start>`, `<T2, C, C1, C2>` |
> | 7 | A1 | `<T1 abort>` (T1 belum menulis) |
> | 8 | Restart T1, R1(A), R1(B), R1(C) | `<T1 start>`, `<T1 commit>` |
> | 9 | W3(B), A3 | `<T3, B, B0, B1>`, `<T3, B, B0>`, `<T3 abort>` |
> | 10 | Restart T3, W3(B) | `<T3 start>`, `<T3, B, B0, B1>`, `<T3 commit>` |
> | 11 | W2(D) | `<T2, D, D0, D1>` |
>
> **(b)**
>
> Undo-list awal dari checkpoint = {T1, T2, T3}. Redo phase dari checkpoint ke depan:
>
> | Record | Aksi | Undo-list |
> | --- | --- | --- |
> | `<T2, C, C1>` | C = C1 | {T1, T2, T3} |
> | `<T2 abort>` | Hapus T2 | {T1, T3} |
> | `<T2 start>` | Tambah T2 | {T1, T3, T2} |
> | `<T2, C, C1, C2>` | C = C2 | {T1, T3, T2} |
> | `<T1 abort>` | Hapus T1 | {T3, T2} |
> | `<T1 start>` lalu `<T1 commit>` | Tambah lalu hapus T1 | {T3, T2} |
> | `<T3, B, B0, B1>` lalu `<T3, B, B0>` | B = B1, lalu B = B0 | {T3, T2} |
> | `<T3 abort>` | Hapus T3 | {T2} |
> | `<T3 start>` sampai `<T3 commit>` | B = B1; tambah lalu hapus T3 | {T2} |
> | `<T2, D, D0, D1>` | D = D1 | {T2} |
>
> Undo phase dari akhir log untuk T2:
>
> | Record | Aksi |
> | --- | --- |
> | `<T2, D, D0, D1>` | D = D0, tulis `<T2, D, D0>` |
> | `<T2, C, C1, C2>` | C = C1, tulis `<T2, C, C1>` |
> | `<T2 start>` | Tulis `<T2 abort>`; undo selesai |
>
> Log final adalah log pada jawaban (a), diikuti `<T2, D, D0>`, `<T2, C, C1>`, dan `<T2 abort>`.
>
> Nilai akhir: A = A0, B = B1, C = C1, D = D0.

### Write-ahead logging

Jelaskan apa yang dimaksud dengan write-ahead logging (WAL) dan mengapa WAL harus dilakukan.

> [!example]- Jawaban
> WAL adalah aturan urutan output antara log dan blok data.
>
> Sebelum sebuah blok data di main memory di-output ke disk, semua log record untuk data pada blok tersebut harus sudah ada di stable storage.
>
> WAL harus dilakukan karena sistem memakai steal policy, sehingga blok berisi perubahan transaksi yang belum commit dapat ditulis ke disk.
>
> Jika crash terjadi, recovery membutuhkan nilai lama pada log record untuk meng-undo perubahan tersebut.
>
> Tanpa WAL, log record berisi nilai lama dapat masih berada di log buffer ketika crash terjadi dan hilang.
>
> Perubahan transaksi uncommitted di disk kemudian tidak dapat dibatalkan, sehingga atomicity dilanggar.

## Latihan Database Security

Materi Database Security tidak masuk ke dalam UAS IF3140 Sistem Basis Data 2026/2027; latihan ini disimpan sebagai arsip.

Perintah SQL di bawah ini adalah salah satu jawaban yang benar; nama view dan role boleh berbeda.

### Pilihan ganda dan benar-salah

Jawab setiap pernyataan berikut. (a) Kasus kebocoran data pribadi pengguna termasuk jenis ancaman apa? (b) Mencegah pengambilan data individual dilakukan dengan control measure apa? (c) Log basis data yang mencatat semua operasi disebut apa? (d) Covert channel merupakan masalah yang ditangani control measure apa? (e) Benar atau salah: pada star property, subject $S$ tidak boleh menulis object $O$ kecuali $class(S) \le class(O)$. (f) Benar atau salah: public-key encryption memakai kunci yang sama untuk enkripsi dan dekripsi.

> [!example]- Jawaban
> **(a)**
>
> Loss of confidentiality, karena data terungkap kepada pihak yang tidak berhak.
>
> **(b)**
>
> Inference control.
>
> **(c)**
>
> Audit trail.
>
> **(d)**
>
> Flow control, karena covert channel mengalirkan informasi dari level tinggi ke level rendah.
>
> **(e)**
>
> Benar. Aturan ini adalah no write down.
>
> **(f)**
>
> Salah. Public-key encryption memakai public key untuk enkripsi dan private key untuk dekripsi.

### Grant dan revoke pada soal UAS 2020/2021

Skema: Pembeli = (IDPembeli, Nama, Alamat, JenisKelamin, Kategori); DetilPembelian = (IDPembeli, IDBarang, TanggalBeli, NamaBarang, Jumlah, TotalHarga); Barang = (IDBarang, Nama, Brand, Deskripsi, HargaSatuan). Tuliskan perintah SQL untuk: (a) Lisa sebagai kasir dapat melihat, menambah, dan mengubah DetilPembelian tetapi tidak menghapus; (b) administrator dapat menambah, mengubah, dan menghapus Pembeli serta meneruskan privilege tersebut, dengan Jennie dan Rose sebagai administrator; (c) Jisoo hanya dapat membaca Barang dengan Brand MamyPoko dan HargaSatuan di atas 40.000 dan di bawah 500.000; (d) mencabut hak Lisa untuk mengubah DetilPembelian.

> [!example]- Jawaban
> **(a)**
>
> `create role kasir;`
>
> `grant select, insert, update on DetilPembelian to kasir;`
>
> `grant kasir to Lisa;`
>
> **(b)**
>
> Role administrator diberi privilege dengan `with grant option`, lalu role diberikan kepada Jennie dan Rose.
>
> `create role administrator;`
>
> `grant insert, update, delete on Pembeli to administrator with grant option;`
>
> `grant administrator to Jennie, Rose;`
>
> **(c)**
>
> View membatasi baris yang dapat dibaca Jisoo.
>
> `create view BarangMamyPoko as`
>
> `select * from Barang`
>
> `where Brand = 'MamyPoko' and HargaSatuan > 40000 and HargaSatuan < 500000;`
>
> `grant select on BarangMamyPoko to Jisoo;`
>
> **(d)**
>
> Karena update diberikan melalui role kasir, privilege dicabut dari role tersebut.
>
> Jika Lisa satu-satunya anggota kasir, cara ini tidak memengaruhi pengguna lain.
>
> `revoke update on DetilPembelian from kasir;`

### Authorization-grant graph

DBA memberi `select` pada relasi Pegawai kepada U1 dan U2 dengan grant option. U1 meneruskannya ke U3 dengan grant option, U2 meneruskannya ke U3 dan U4, lalu U3 meneruskannya ke U5. (a) Tuliskan busur authorization-grant graph. (b) Siapa yang kehilangan privilege jika DBA menjalankan `revoke select on Pegawai from U1 cascade`? (c) Apa yang terjadi jika DBA menjalankan revoke yang sama dengan `restrict`?

> [!example]- Jawaban
> **(a)**
>
> Busur graph: DBA ke U1, DBA ke U2, U1 ke U3, U2 ke U3, U2 ke U4, dan U3 ke U5.
>
> **(b)**
>
> Busur DBA ke U1 dihapus, sehingga U1 tidak lagi terjangkau dari root dan kehilangan privilege. Busur U1 ke U3 ikut terhapus.
>
> U3 masih memegang `select` melalui U2, tetapi tanpa grant option, karena U2 memberikannya tanpa grant option.
>
> Privilege U5 diberikan U3 memakai grant option yang berasal dari U1. Grant option itu hilang, sehingga U5 ikut kehilangan privilege.
>
> Jadi, U1 dan U5 kehilangan privilege, sedangkan U3 tetap memegang `select` tanpa grant option.
>
> **(c)**
>
> Dengan `restrict`, sistem mengembalikan error jika pencabutan menimbulkan cascading revocation.
>
> Pencabutan ini ikut menghapus privilege yang diberikan U1 kepada U3, sehingga sistem menolak perintah tersebut dan tidak ada privilege yang dicabut.

### Ancaman keamanan pada aplikasi transportasi

Sebuah perusahaan on-demand transportation mengelola data layanan, pelanggan, transaksi pelanggan, driver, dan transaksi driver. Siapa pun dapat melihat daftar layanan, tetapi hanya pelanggan terdaftar yang dapat bertransaksi. Data pelanggan hanya boleh diketahui pengguna tertentu, dan driver mendapat akses khusus ke bagian aplikasi tertentu. Sebutkan tiga jenis ancaman, contohnya pada kasus ini, dan mekanisme pencegahannya.

> [!example]- Jawaban
> **(a)**
>
> Loss of integrity. Contoh: driver memanipulasi tarif atau status perjalanan melalui SQL injection pada formulir aplikasi.
>
> Pencegahan: prepared statement dengan parameter dan otorisasi yang hanya memberi driver privilege update pada status perjalanannya.
>
> Audit trail mencatat setiap perubahan untuk pelacakan.
>
> **(b)**
>
> Loss of availability. Contoh: server basis data tidak dapat diakses karena kegagalan site utama pada jam sibuk, sehingga pelanggan tidak dapat memesan.
>
> Pencegahan: backup berkala, recovery system, dan remote backup dengan hot-spare.
>
> Untuk banjir request, firewall dan rate limiting dipakai (di luar slide).
>
> **(c)**
>
> Loss of confidentiality. Contoh: nomor telepon dan alamat pelanggan terbaca oleh pengguna umum atau oleh driver yang tidak sedang melayani pelanggan tersebut.
>
> Pencegahan: view atau row-level authorization yang hanya menampilkan data pelanggan pada pesanan aktif driver.
>
> Selain itu, atribut sensitif dienkripsi dan akun internal memakai two-factor authentication.

### UAS 2017/2018 no. 3a: privilege dan SQL pada relasi Karyawan

Skema: Karyawan(NoKaryawan, TanggalLahir, Alamat, JenisKelamin, GajiPokok, KodeDep), Departemen(KodeDep, NamaDep, Lokasi), dan ManagerDepartemen(KodeDep, NoKaryawan, TanggalMulai) dengan dua foreign key. (i) Privilege apa yang harus dimiliki user agar dapat membuat semua relasi? (ii) Tulis SQL, gunakan view jika perlu: (a) kepala departemen (User A dan B) boleh menambah, mengubah, dan menghapus data ManagerDepartemen serta meneruskan privilege itu; (b) User D boleh membaca semua atribut Karyawan dan Departemen kecuali GajiPokok, NamaDep, dan Lokasi.

> [!example]- Jawaban
>
> **(i)**
>
> User harus memiliki privilege CREATE TABLE dan CREATE SCHEMA (slide 14).
>
> Foreign key pada ManagerDepartemen tidak butuh privilege REFERENCES tambahan,
>
> karena user yang sama membuat semua relasi dan memiliki tabel yang dirujuk.
>
> Pada PostgreSQL 15 ke atas, user baru juga perlu `GRANT CREATE ON SCHEMA public` karena role baru tidak memilikinya secara default.
>
> **(ii)(a)**
>
> `CREATE ROLE kepala_departemen;`
>
>
>
> `GRANT INSERT, UPDATE, DELETE ON ManagerDepartemen TO kepala_departemen WITH GRANT OPTION;`
>
>
>
> `GRANT kepala_departemen TO A, B;`
>
> **(ii)(b)**
>
> `CREATE VIEW Karyawan_Secured AS SELECT NoKaryawan, TanggalLahir, Alamat, JenisKelamin, KodeDep FROM Karyawan;`
>
>
>
> `CREATE VIEW Departemen_Secured AS SELECT KodeDep FROM Departemen;`
>
>
>
> `GRANT SELECT ON Karyawan_Secured TO D;`
>
>
>
> `GRANT SELECT ON Departemen_Secured TO D;`
>
> Atribut Karyawan yang dikecualikan hanya GajiPokok, dan dari Departemen hanya KodeDep yang tersisa.
>
> Alternatif tanpa view adalah privilege kolom, misalnya `GRANT SELECT (NoKaryawan, TanggalLahir, Alamat, JenisKelamin, KodeDep) ON Karyawan TO D`.
>
> Pengujian di PostgreSQL: anggota role kepala_departemen dapat meneruskan INSERT, dan D hanya memiliki SELECT pada view, bukan pada tabel dasar.

### UAS 2017/2018 no. 3b: tiga ancaman pada UPT E-Learning ITB

UPT E-Learning ITB mengelola data course, materi per course, mahasiswa, dosen, dan nilai mahasiswa. Data diakses lewat situs web; hanya pengguna terdaftar yang dapat memakai aplikasi secara penuh, dan mahasiswa serta dosen adalah penggunanya. Sebutkan dan jelaskan tiga jenis ancaman terhadap basis data, satu contoh masing-masing pada persoalan ini, cara penanggulangannya, dan level keamanan tempat penanggulangan dilakukan.

> [!example]- Jawaban
>
> **Loss of integrity**
>
> Pengertian: data diubah, disisipkan, atau dihapus secara tidak sah.
>
> Contoh: mahasiswa memanfaatkan celah otorisasi aplikasi untuk mengubah nilainya dari E menjadi A.
>
> Penanggulangan: GRANT SELECT pada nilai untuk mahasiswa dan UPDATE hanya untuk dosen pengampu, serta audit trail untuk melacak perubahan.
>
> Level: level database (GRANT) dan level aplikasi.
>
> **Loss of availability**
>
> Pengertian: data atau sistem tidak dapat diakses pengguna yang berhak saat dibutuhkan.
>
> Contoh: situs dibanjiri request palsu (DoS) saat pengumpulan tugas atau ujian online.
>
> Penanggulangan: backup berkala, recovery system, dan remote backup dengan hot-spare; firewall dan rate limiting untuk banjir request (di luar slide).
>
> Level: level database (pemulihan) dan server atau jaringan (firewall).
>
> **Loss of confidentiality**
>
> Pengertian: data terungkap kepada pihak yang tidak berwenang (slide 7).
>
> Contoh: penyerang memasukkan `X' or 'Y' = 'Y` pada pencarian mahasiswa sehingga seluruh baris tabel mahasiswa terbaca.
>
> Penanggulangan:
>
> prepared statement dengan input sebagai parameter (slide 51), view per pengguna seperti `where takes.ID = syscontext.user_id()` (slide 58),
>
> dan enkripsi data sensitif (slide 48).
>
> Level: level aplikasi (prepared statement) dan level database (GRANT, view, enkripsi).
>
> Catatan: payload `X' or 'Y' = 'Y` hanya membuat baris dari tabel yang sedang di-query ikut terbaca.
>
> Agar nilai mahasiswa bocor, query yang diserang harus membaca tabel itu atau penyerang memakai UNION.
>
> Slide tidak memuat daftar level seperti operating system atau network;
>
> yang ada di slide adalah level database dan level aplikasi (slide 58 sampai 60).

### UAS 2018/2019 no. 3a: GRANT dan REVOKE pada Pelanggan, Barang, Pesanan

Skema: Pelanggan(IDPelanggan, nama, alamat, nokartukredit, jeniskelamin), Barang(IDBarang, nama, deskripsi, hargadasar), dan Pesanan(IDBarang, IDPelanggan, tanggal, nokartukredit, kuantitas, totalharga). Tulis SQL untuk: (1) User A membaca ketiga tabel tanpa perubahan; (2) administrator (User B dan C) menambah, mengubah, menghapus Pelanggan dan meneruskan privilege itu; (3) User D hanya membaca Pesanan untuk IDBarang = 12345 dan tahun 2014; (4) terkait (1), cabut hak A membaca Pesanan.

> [!example]- Jawaban
>
> **(1)**
>
> `GRANT SELECT ON Pelanggan TO A;`
>
>
>
> `GRANT SELECT ON Barang TO A;`
>
>
>
> `GRANT SELECT ON Pesanan TO A;`
>
> **(2)**
>
> `CREATE ROLE administrator;`
>
>
>
> `GRANT INSERT, UPDATE, DELETE ON Pelanggan TO administrator WITH GRANT OPTION;`
>
>
>
> `GRANT administrator TO B, C;`
>
> **(3)**
>
> `CREATE VIEW Pesanan_D AS SELECT * FROM Pesanan WHERE IDBarang = 12345 AND extract(year from tanggal) = 2014;`
>
>
>
> `GRANT SELECT ON Pesanan_D TO D;`
>
> **(4)**
>
> `REVOKE SELECT ON Pesanan FROM A;`
>
> `extract(year from ...)` berlaku di PostgreSQL, sedangkan `YEAR()` hanya ada di MySQL dan SQL Server. Jika IDBarang bertipe teks, tulis `'12345'`.
>
> Pengujian di PostgreSQL:
>
> D hanya melihat 1 dari 3 baris contoh, anggota role administrator dapat meneruskan privilege, dan hak A pada Pesanan hilang setelah (4).

### UAS 2018/2019 no. 3b: ancaman pada situs e-commerce

Situs e-commerce menjual barang online. Pengunjung boleh melihat daftar barang, hanya pelanggan terdaftar yang boleh membeli dan melihat produk atau harga khusus, data supplier tidak dipublikasikan, dan supplier mendapat akses khusus. Lengkapi tabel ancaman: pengertian, satu contoh pada persoalan, dan satu contoh pencegahan untuk loss of integrity, loss of availability, dan loss of confidentiality.

> [!example]- Jawaban
>
> **Loss of integrity**
>
> Pengertian: data diubah, disisipkan, atau dihapus secara tidak sah.
>
> Contoh: penyerang memasukkan `X'; update ... set harga = ...; --` pada kolom pencarian produk sehingga harga khusus berubah.
>
> Penanggulangan: prepared statement (slide 51), GRANT hanya hak yang diperlukan, dan audit trail untuk melacak pelaku (slide 60).
>
> **Loss of availability**
>
> Pengertian: data atau sistem tidak dapat diakses pengguna yang berhak saat dibutuhkan.
>
> Contoh: situs tidak dapat dipakai pelanggan terdaftar karena server atau basis data gagal saat diskon besar.
>
> Penanggulangan: backup dan recovery system, remote backup dengan hot-spare; firewall dan rate limiting untuk banjir request (di luar slide).
>
> **Loss of confidentiality**
>
> Pengertian: data terungkap kepada pihak yang tidak berwenang (slide 7).
>
> Contoh: pengunjung umum atau supplier lain melihat produk khusus, harga khusus, atau data supplier.
>
> Penanggulangan:
>
> view dan GRANT per jenis user, otorisasi tingkat aplikasi (slide 58 dan 59), two-factor authentication untuk pelanggan terdaftar (slide 55),
>
> dan enkripsi data sensitif (slide 48).
>
> Catatan: XSRF tidak dipakai sebagai contoh integrity, karena XSRF hanya memicu aksi atas nama pengguna yang sedang login.
>
> SQL injection dengan statement update adalah contoh yang lebih tepat (slide 51).

### UAS 2019/2020 no. 3a: empat cara pencegahan ancaman

Ada empat jenis cara pencegahan atau penanggulangan ancaman keamanan data: (i) access control, (ii) inference control, (iii) flow control, dan (iv) encryption. Untuk tiap jenis, jelaskan maksudnya dan berikan satu contoh penerapannya.

> [!example]- Jawaban
>
> **(i) Access control**
>
> Maksud: membatasi akses ke basis data secara keseluruhan lewat user account dan password, GRANT, REVOKE, view, dan role (slide 8 sampai 14).
>
> Contoh: `GRANT SELECT ON nilai TO mahasiswa;` dan `GRANT UPDATE ON nilai TO dosen;`.
>
> **(ii) Inference control**
>
> Maksud: menanggulangi masalah statistical database dengan melarang pengambilan data individual;
>
> hanya query agregat yang diizinkan (slide 38 sampai 41).
>
> Contoh:
>
> bagian akademik hanya boleh menjalankan AVG atau COUNT nilai per mata kuliah,
>
> dan query agregat pada kelompok yang hanya berisi satu mahasiswa ditolak karena membocorkan nilai individual.
>
> **(iii) Flow control**
>
> Maksud:
>
> mencegah informasi mengalir, secara eksplisit maupun implisit, ke objek yang kurang terlindungi, termasuk lewat covert channel (slide 42 dan 43).
>
> Contoh: MAC dengan star property melarang proses berclearance tinggi menulis ke tabel pengumuman publik yang berklasifikasi lebih rendah.
>
> **(iv) Encryption**
>
> Maksud: mengodekan data sensitif dengan algoritme tertentu sehingga tidak terbaca tanpa kunci (slide 44 sampai 49).
>
> Contoh: kolom nomor kartu kredit atau password disimpan terenkripsi, dan data yang melintas jaringan memakai HTTPS dengan digital certificate.

### UAS 2019/2020 no. 3b: dua ancaman pada UPT E-Learning ITB

UPT E-Learning ITB mengelola data course, materi per course, mahasiswa, dosen, dan nilai mahasiswa. Data diakses lewat situs web; hanya pengguna terdaftar yang dapat memakai aplikasi secara penuh, dan mahasiswa serta dosen adalah penggunanya. Sebutkan dan jelaskan dua contoh ancaman keamanan data pada situs online course ITB tersebut. Untuk tiap contoh, jelaskan satu mekanisme data security untuk mencegah atau menanggulanginya.

> [!example]- Jawaban
>
> **Ancaman 1: loss of integrity**
>
> Contoh: mahasiswa memanfaatkan celah otorisasi aplikasi untuk mengubah nilainya dari E menjadi A.
>
> Mekanisme:
>
> access control dengan GRANT, yaitu mahasiswa hanya diberi SELECT pada nilai dan hanya dosen pengampu yang diberi UPDATE,
>
> ditambah audit trail untuk melacak perubahan.
>
> **Ancaman 2: loss of confidentiality**
>
> Contoh: penyerang memasukkan `X' or 'Y' = 'Y` pada pencarian data mahasiswa sehingga seluruh baris tabel mahasiswa terbaca.
>
> Mekanisme:
>
> prepared statement dengan input sebagai parameter (slide 51),
>
> dan view dengan identitas pengguna agar mahasiswa hanya membaca datanya sendiri (slide 58).


### DAC: model akses pegawai perusahaan

Skema: Pegawai = (IDPegawai, Nama, TanggalLahir, Gaji, IDManajer, IDJabatan); Departemen = (IDDepartemen, NamaDepartemen, IDLokasi, Anggaran); Lokasi = (IDLokasi, Kota, Provinsi, Negara); Jabatan = (IDJabatan, NamaJabatan, GajiMin, GajiMax, IDDepartemen). Pegawai.IDManajer merujuk Pegawai, Pegawai.IDJabatan merujuk Jabatan, Departemen.IDLokasi merujuk Lokasi, dan Jabatan.IDDepartemen merujuk Departemen. User: Devan (manajer pegawai 101–105, dengan IDPegawai 120), Jimmy (staf HRD Provinsi Jawa Barat), Karin (direktur utama), dan aplikasi SIP (menampilkan data pegawai). Dengan DAC, buatlah model akses semua user terhadap relasi atau view, termasuk script view dan asumsi.

> [!example]- Jawaban
>
> Asumsi: DBA pemilik semua relasi; Devan hanya membaca bawahannya; Jimmy mengelola pegawai Jawa Barat; Karin membaca semua data; SIP tidak perlu gaji.
>
> View untuk Devan:
>
> `CREATE VIEW V_Bawahan_Devan AS SELECT IDPegawai, Nama, TanggalLahir, Gaji, IDJabatan FROM Pegawai WHERE IDManajer = 120;`
>
> View untuk Jimmy, dengan lokasi dari rantai Pegawai, Jabatan, Departemen, Lokasi:
>
> `CREATE VIEW V_Pegawai_Jabar AS SELECT * FROM Pegawai WHERE IDJabatan IN (SELECT j.IDJabatan FROM Jabatan j`
>
> `JOIN Departemen d ON j.IDDepartemen = d.IDDepartemen JOIN Lokasi l ON d.IDLokasi = l.IDLokasi WHERE l.Provinsi = 'Jawa Barat') WITH CHECK OPTION;`
>
> View untuk SIP tanpa gaji:
>
> `CREATE VIEW V_Pegawai_SIP AS SELECT p.IDPegawai, p.Nama, j.NamaJabatan, d.NamaDepartemen, l.Kota FROM Pegawai p`
>
> `JOIN Jabatan j ON p.IDJabatan = j.IDJabatan JOIN Departemen d ON j.IDDepartemen = d.IDDepartemen JOIN Lokasi l ON d.IDLokasi = l.IDLokasi;`
>
> Matriks akses (S = SELECT, I = INSERT, U = UPDATE, D = DELETE):
>
> | User | Pegawai | Departemen | Lokasi | Jabatan | V_Bawahan_Devan | V_Pegawai_Jabar | V_Pegawai_SIP |
> | --- | --- | --- | --- | --- | --- | --- | --- |
> | Devan | - | - | - | - | S | - | - |
> | Jimmy | - | S | S | S | - | S, I, U, D | - |
> | Karin | S | S | S | S | - | - | - |
> | SIP | - | - | - | - | - | - | S |
>
> `WITH CHECK OPTION` mencegah Jimmy memasukkan atau mengubah pegawai sehingga keluar dari lingkup Jawa Barat.
>
> Perintah GRANT mengikuti matriks, misalnya `GRANT SELECT ON V_Bawahan_Devan TO Devan;` dan `GRANT SELECT ON Pegawai TO Karin;`.

### MAC: data karyawan dengan security class

Security class: TS $\ge$ S $\ge$ C $\ge$ U. Tabel karyawan dengan MAC berisi dua tuple. Tuple pertama: IDKaryawan 1234567891 (S), Nama Jonathan Christie (U), TanggalLahir 15 September 1997 (C), NilaiKinerja Sangat Baik (S). Tuple kedua: IDKaryawan 1235674120 (S), Nama Anthony Sinisuka (C), TanggalLahir 20 Oktober 1996 (C), NilaiKinerja Baik (S). (1) Data apa yang dilihat Harry dengan klasifikasi Secret? (2) Data apa yang dilihat Edward dengan klasifikasi Unclassified? (3) Apakah Harry dapat menulis tanggal lahir dengan klasifikasi C?

> [!example]- Jawaban
>
> **(1)**
>
> Simple security property: subject boleh membaca object jika $class(S) \ge class(O)$.
>
> Harry (S) dapat membaca atribut S, C, dan U, sehingga kedua tuple terlihat lengkap.
>
> **(2)**
>
> Edward (U) hanya dapat membaca atribut berklasifikasi U.
>
> Turunan penulis:
>
> Edward hanya melihat Nama Jonathan Christie; atribut lain bernilai NULL, dan tuple kedua tidak tampil karena tidak ada atributnya yang berklasifikasi U.
>
> **(3)**
>
> Tidak. Star property melarang write down: subject hanya boleh menulis object jika $class(S) \le class(O)$.
>
> Harry (S) menulis ke atribut C berarti S lebih tinggi daripada C, sehingga informasi rahasia dapat mengalir ke level yang lebih rendah.

### GRANT dan REVOKE pada data Instruktur, Pelajaran, dan Pengajaran

Tuliskan perintah SQL untuk: (a) user A dapat membaca data Instruktur, Pelajaran, dan Pengajaran tanpa mengubahnya; (b) instruktur kepala, yaitu user B dan C, dapat menambah, mengubah, dan menghapus data Instruktur serta meneruskan hak itu; (c) user D hanya membaca Pengajaran dengan IDInstruktur = 12345 pada Tahun = 2014; (d) mencabut hak A membaca Pengajaran; (e) mencabut semua hak B atas Instruktur beserta hak user lain yang menerimanya dari B.

> [!example]- Jawaban
>
> **(a)**
>
> `GRANT SELECT ON Instruktur TO A;`
>
> `GRANT SELECT ON Pelajaran TO A;`
>
> `GRANT SELECT ON Pengajaran TO A;`
>
> **(b)**
>
> `GRANT INSERT, UPDATE, DELETE ON Instruktur TO B, C WITH GRANT OPTION;`
>
> **(c)**
>
> `CREATE VIEW Pengajaran_D AS SELECT * FROM Pengajaran WHERE IDInstruktur = 12345 AND Tahun = 2014;`
>
> `GRANT SELECT ON Pengajaran_D TO D;`
>
> **(d)**
>
> `REVOKE SELECT ON Pengajaran FROM A;`
>
> **(e)**
>
> `REVOKE INSERT, UPDATE, DELETE ON Instruktur FROM B CASCADE;`
>
> `CASCADE` juga mencabut hak yang diturunkan B kepada user lain, kecuali user itu menerima hak yang sama dari jalur lain, misalnya dari C.

## Latihan Database System Architecture

Jawaban pada bagian ini adalah turunan penulis dari slide 13, bukan kunci resmi.

### UAS 2018/2019 no. 4a dan UAS 2021/2022 no. 4: speed-up dan scale-up

Dalam sistem paralel terdapat dua isu penting, yaitu speed-up dan scale-up. (a) Jelaskan pengertian speed-up dan scale-up. (b) Sebut dan jelaskan tiga faktor yang dapat memengaruhi keduanya.

> [!example]- Jawaban
>
> **(a)**
>
> Speed-up: masalah berukuran tetap yang berjalan pada sistem kecil diberikan kepada sistem yang N kali lebih besar.
>
> Rumus:
>
> $$
> \text{speedup} = \frac{\text{elapsed time sistem kecil}}{\text{elapsed time sistem besar}}
> $$
>
> Speed-up linear jika nilainya sama dengan $N$.
>
> Scale-up: ukuran masalah dan ukuran sistem sama-sama diperbesar N kali.
>
> Rumus:
>
> $$
> \text{scaleup} = \frac{\text{elapsed time sistem kecil, masalah kecil}}{\text{elapsed time sistem besar, masalah besar}}
> $$
>
> Scale-up linear jika nilainya sama dengan $1$.
>
> **(b)**
>
> Startup cost: biaya memulai banyak proses dapat mendominasi waktu komputasi jika derajat paralelisme tinggi.
>
> Interference: proses yang memakai sumber daya bersama (bus, disk, lock) saling menunggu, bukan bekerja.
>
> Skew: makin tinggi paralelisme, makin besar variansi waktu tugas; waktu total ditentukan tugas paling lambat.

### Menghitung speed-up dan scale-up

Sebuah query butuh 120 detik pada sistem 2 prosesor. Pada sistem 8 prosesor dengan data yang sama, query itu butuh 40 detik. Pada sistem 8 prosesor dengan data 4 kali lebih besar, query butuh 150 detik. (a) Hitung speed-up dan tentukan apakah linear. (b) Hitung scale-up dan tentukan apakah linear. (c) Sebutkan satu faktor yang mungkin menyebabkan hasilnya.

> [!example]- Jawaban
>
> **(a)**
>
> Sistem 4 kali lebih besar, sehingga speed-up linear bernilai $N = 4$.
>
> Substitusi:
>
> $$
> \text{speedup} = \frac{120}{40} = 3
> $$
>
> Hasil: $3 < 4$, sehingga speed-up sublinear.
>
> **(b)**
>
> Substitusi:
>
> $$
> \text{scaleup} = \frac{120}{150} = 0{,}8
> $$
>
> Hasil: $0{,}8 < 1$, sehingga scale-up sublinear.
>
> **(c)**
>
> Contohnya interference: delapan prosesor berebut disk dan lock, sehingga sebagian waktu habis untuk menunggu.

### UAS 2020/2021 no. 5: dua pasangan istilah

Untuk setiap pasangan istilah berikut, jelaskan satu aspek yang membedakan keduanya. (a) Transaction server vs data server. (b) Speed-up vs scale-up pada parallel system.

> [!example]- Jawaban
>
> **(a)**
>
> Aspek: tempat pemrosesan.
>
> Transaction server: client mengirim request SQL, transaksi dieksekusi di server, dan hanya hasil yang dikirim ke client.
>
> Data server: data (page atau item) dikirim ke client, pemrosesan dilakukan di client, lalu hasilnya dikirim kembali ke server.
>
> **(b)**
>
> Aspek: apa yang diperbesar.
>
> Speed-up: hanya sistem yang diperbesar N kali, ukuran masalah tetap; ideal bernilai N.
>
> Scale-up: sistem dan masalah sama-sama diperbesar N kali; ideal bernilai 1.

### UAS 2020/2021 no. 6 dan UAS 2021/2022 no. 1: memilih arsitektur

Berikan saran arsitektur basis data terbaik beserta alasannya. (a) Bank dengan banyak cabang di berbagai wilayah; setiap cabang hanya perlu melihat nasabah wilayahnya, tetapi kantor pusat perlu melihat seluruh data nasabah. (b) Pemodelan prediksi gempa dengan perhitungan analisis ilmiah yang sangat besar, yang membutuhkan daya komputasi besar dan penyimpanan data dalam jumlah besar.

> [!example]- Jawaban
>
> **(a)**
>
> Saran: distributed database, misalnya homogeneous dengan data nasabah dipartisi per wilayah.
>
> Alasan 1: sebagian besar transaksi cabang menjadi local transaction pada site cabang sehingga cepat dan tidak membebani jaringan.
>
> Alasan 2: setiap cabang memiliki autonomy atas data lokalnya.
>
> Alasan 3: kantor pusat memakai global transaction untuk melihat semua data; replikasi menaikkan availability jika satu site gagal.
>
> **(b)**
>
> Saran: parallel database system dengan arsitektur shared nothing (atau hierarchical).
>
> Alasan 1: kebutuhannya adalah response time dan throughput untuk pekerjaan besar (batch scale-up), bukan distribusi geografis.
>
> Alasan 2: shared nothing dapat diskalakan sampai ribuan prosesor tanpa interference, karena setiap node memiliki memori dan disk sendiri.
>
> Alasan 3: data besar dapat dipartisi ke disk banyak node dan diproses paralel.

### UAS 2024/2025 no. 4 dan UAS 2025/2026 no. 3: shared nothing dan distributed database

Sebuah e-commerce skala global mengalami lonjakan permintaan karena diskon besar-besaran, dan perusahaan menginginkan akses cepat serta skalabilitas. (a) Jelaskan kelebihan dan kekurangan shared-nothing parallel database. (b) Jelaskan kelebihan dan kekurangan distributed database system. (c) Arsitektur mana yang paling sesuai untuk kasus ini? (d) Pada distributed database dengan banyak instance, bagaimana arsitektur menangani satu instance yang gagal?

> [!example]- Jawaban
>
> **(a)**
>
> Kelebihan: akses disk dan memori lokal tidak melewati interconnection network, interference minimal, dan dapat diskalakan sampai ribuan prosesor.
>
> Kekurangan: biaya komunikasi dan akses disk non-lokal tinggi karena pengiriman data melibatkan software di kedua ujung.
>
> **(b)**
>
> Kelebihan: sharing data antar-site, autonomy setiap site, dan availability lebih tinggi melalui replikasi.
>
> Kekurangan: koordinasi antar-site lebih kompleks, biaya pengembangan software lebih besar, potensi bug lebih besar, dan overhead pemrosesan meningkat.
>
> **(c)**
>
> Turunan penulis: distributed database dengan replikasi di beberapa region, dan setiap site dapat memakai shared nothing secara internal (hierarchical).
>
> Alasan: pengguna global mendapat data dari site terdekat (latency rendah), lonjakan beban dibagi ke banyak site, dan sistem tetap berjalan jika satu site gagal.
>
> Jika soal hanya meminta memilih satu dari dua, distributed database lebih sesuai karena pengguna tersebar secara geografis.
>
> **(d)**
>
> Data direplikasi di beberapa instance, sehingga request ke instance yang gagal dialihkan ke replika lain dan sistem tetap tersedia.
>
> Transaksi global yang sedang berjalan dijaga atomicity-nya dengan two-phase commit: setiap site mengikuti keputusan coordinator, bahkan setelah gagal.
>
> Setelah instance pulih, instance itu menyusul perubahan yang terlewat dari replika lain sebelum kembali melayani.

## Latihan Data Integration and Interoperability

Jawaban pada bagian ini adalah turunan penulis dari slide 14, bukan kunci resmi.

### UAS 2024/2025 no. 6: integrasi ke data warehouse

Sebuah perusahaan memiliki basis data inventory, penjualan, dan pegawai, lalu ingin mengintegrasikan seluruhnya ke data warehouse. (a) Sebutkan tiga tantangan integrasi data pada kasus ini beserta satu solusi untuk masing-masing. (b) Jelaskan ETL dan ELT, lalu berikan contoh masing-masing berdasarkan kasus tersebut.

> [!example]- Jawaban
>
> **(a)**
>
> Tantangan 1, variasi data: format dan kualitas data di tiga basis data berbeda, misalnya format tanggal atau kode satuan barang.
>
> Solusi: data profiling pada sumber, lalu aturan transformasi seperti format change dan semantic conversion.
>
> Tantangan 2, keunikan key: barang atau pegawai yang sama dapat memakai key berbeda di tiap sumber.
>
> Solusi: membuat surrogate key di lapisan ETL dan tabel mapping dari key sumber ke key warehouse, lalu de-duping.
>
> Tantangan 3, kinerja load: tahap load paling lambat karena concurrency, integritas, dan index.
>
> Solusi: drop index sebelum load lalu buat ulang, nonaktifkan trigger dan integrity check sementara, dan pakai bulk load.
>
> **(b)**
>
> ETL: data diekstrak, ditransformasi di staging, lalu dimuat ke warehouse.
>
> Contoh ETL: transaksi penjualan harian diekstrak, kode barang diseragamkan dengan data inventory di staging, lalu dimuat ke tabel fakta penjualan.
>
> ELT: data diekstrak, dimuat mentah ke warehouse, lalu ditransformasi di warehouse.
>
> Contoh ELT: tabel pegawai dimuat apa adanya ke skema raw di warehouse, lalu SQL di warehouse membentuk dimensi pegawai.
>
> ELT dipilih jika warehouse lebih kuat daripada sumber, dan data mentahnya dapat dipakai ulang.

### UAS 2025/2026 no. 2: ETL dengan SQL dan pilihan latency

Sebuah toko memiliki tabel operasional `penjualan(id, tgl, kode_toko, total)` dan tabel warehouse `fakta_penjualan(id, id_toko, tgl, total)` dengan dimensi `dim_toko(id_toko, kode_toko)`. (a) Tuliskan proses ETL dengan SQL untuk memuat penjualan kemarin. (b) Tentukan jenis pemrosesan integrasi (batch, near-real-time, atau real-time) untuk laporan penjualan harian dan untuk sinkronisasi stok toko online setiap ada transaksi.

> [!example]- Jawaban
>
> **(a)**
>
> Extract: salin data kemarin ke staging.
>
> `INSERT INTO stg_penjualan SELECT id, tgl, kode_toko, total FROM penjualan WHERE tgl = CURRENT_DATE - 1;`
>
> Transform: buang data tidak valid dan seragamkan kode toko.
>
> `DELETE FROM stg_penjualan WHERE total IS NULL OR total < 0;`
>
> `UPDATE stg_penjualan SET kode_toko = UPPER(TRIM(kode_toko));`
>
> Load: muat ke fakta dengan lookup surrogate key toko.
>
> `INSERT INTO fakta_penjualan (id, id_toko, tgl, total) SELECT s.id, d.id_toko, s.tgl, s.total FROM stg_penjualan s JOIN dim_toko d ON d.kode_toko = s.kode_toko;`
>
> **(b)**
>
> Laporan harian: batch, karena volume besar diproses sekali sehari dan latency tinggi dapat diterima.
>
> Sinkronisasi stok: near-real-time (event-driven), karena data diproses saat event transaksi terjadi tanpa membuat kasir menunggu.
>
> Real-time synchronous hanya perlu jika dua data set harus sinkron sempurna, misalnya saldo dua rekening.

### Interaction model

Sebuah organisasi memiliki 8 sistem, dan setiap sistem membutuhkan data dari semua sistem lain. (a) Berapa perkiraan jumlah antarmuka satu arah pada model point-to-point? (b) Berapa koneksi pada model hub-and-spoke? (c) Sebutkan satu kekurangan hub-and-spoke.

> [!example]- Jawaban
>
> **(a)**
>
> Rumus: setiap sistem mengirim ke $s - 1$ sistem lain.
>
> $$
> s(s-1) = 8 \times 7 = 56
> $$
>
> Hasil: 56 antarmuka, mendekati $s^2 = 64$.
>
> **(b)**
>
> Setiap sistem cukup terhubung ke hub, sehingga ada 8 koneksi.
>
> **(c)**
>
> Hub menambah overhead, dan pada sebagian kasus latency atau kinerjanya tidak dapat diterima.

### UAS 2020/2021 no. 10: interoperability pada open data

Jelaskan yang kamu ketahui tentang interoperability pada open data.

> [!example]- Jawaban
>
> Turunan penulis dari slide 14. Interoperability adalah kemampuan sistem atau organisasi bertukar dan memakai data tanpa usaha konversi besar.
>
> Pada open data, data dipublikasikan agar dipakai pihak lain, sehingga data harus memakai format dan struktur yang disepakati.
>
> Kuncinya adalah data exchange standard, misalnya GTFS untuk transportasi publik, HL7 untuk data kesehatan, dan FDX untuk data keuangan.
>
> Dengan standar yang sama, pengguna dapat menggabungkan data dari banyak penerbit, dan biaya integrasi turun.


### ETL dari basis data operasional supermarket

Basis data operasional supermarket: Supplier (supplier_code, name, address, city, country, level); Product (product_code, name, supplier_code, product_category_code, price_per_unit, is_active); Product_Category (product_category_code, name, group, subgroup); Store (store_code, name, type, address, city, country); Order (order_no, date, store_code); Order_Details (order_no, sequence_no, product_code, purchase_amount, price_per_unit, discount, total_purchase). Basis data analitik untuk analisis triwulanan: Product_Dim (product_id, product_name, supplier_name, supplier_city, supplier_country, product_category_name, product_group, product_subgroup); Store_Dim (store_id, store_name, store_city, store_country); Date_Dim (date_id, day, month, year, quarter, season); Order_Fact (product_id, store_id, date_id, purchase_amount, price_per_unit, discount, total_purchase). Product_Dim diisi dari Product, Product_Category, dan Supplier; Store_Dim dari Store; Date_Dim dari atribut date pada Order; Order_Fact dari Order dan Order_Details. Atribut product_id, store_id, dan date_id adalah artificial key bertipe integer yang dibangkitkan otomatis. (a) Tuliskan satu urutan pengisian tabel analitik yang masuk akal beserta alasannya. (b) Tuliskan mapping untuk setiap tabel analitik dengan format tabel target, tabel sumber, frekuensi load, dan deskripsi mapping (SQL). (c) Apakah loading sebaiknya batch, near-real-time, stream, atau real-time? Berikan alasan, minimal terkait latency. (d) Jelaskan tiga tantangan proses ETL pada sistem ini.

> [!example]- Jawaban
>
> **(a)**
>
> Isi Product_Dim, Store_Dim, dan Date_Dim terlebih dahulu, lalu Order_Fact terakhir.
>
> Alasan: Order_Fact memuat product_id, store_id, dan date_id yang merujuk ketiga dimensi. Ketiga dimensi tidak saling bergantung, sehingga dapat diisi paralel.
>
> **(b)**
>
> Turunan penulis: kode operasional tidak disimpan di dimensi.
>
> Karena itu, dipakai tabel lookup `Map_Product(product_code, product_id)` dan `Map_Store(store_code, store_id)`.
>
> | Tabel target | Tabel sumber | Frekuensi load |
> | --- | --- | --- |
> | Product_Dim | Product, Supplier, Product_Category | Harian, malam hari |
> | Store_Dim | Store | Harian, malam hari |
> | Date_Dim | Order (atribut date) | Harian |
> | Order_Fact | Order, Order_Details, lookup dimensi | Harian, hanya order hari sebelumnya |
>
> Mapping Product_Dim:
>
> `INSERT INTO Product_Dim (product_name, supplier_name, supplier_city, supplier_country, product_category_name, product_group, product_subgroup)`
>
> `SELECT p.name, s.name, s.city, s.country, c.name, c."group", c.subgroup FROM Product p JOIN Supplier s ON p.supplier_code = s.supplier_code`
>
> `JOIN Product_Category c ON p.product_category_code = c.product_category_code;`
>
> Mapping Store_Dim:
>
> `INSERT INTO Store_Dim (store_name, store_city, store_country) SELECT name, city, country FROM Store;`
>
> Mapping Date_Dim, dengan season dihitung dari bulan:
>
> `INSERT INTO Date_Dim (day, month, year, quarter, season) SELECT DISTINCT EXTRACT(DAY FROM date), EXTRACT(MONTH FROM date),`
>
> `EXTRACT(YEAR FROM date), EXTRACT(QUARTER FROM date), CASE WHEN EXTRACT(MONTH FROM date) IN (12, 1, 2) THEN 'Winter'`
>
> `WHEN EXTRACT(MONTH FROM date) IN (3, 4, 5) THEN 'Spring' WHEN EXTRACT(MONTH FROM date) IN (6, 7, 8) THEN 'Summer' ELSE 'Autumn' END FROM "Order";`
>
> Mapping Order_Fact:
>
> `INSERT INTO Order_Fact SELECT mp.product_id, ms.store_id, dd.date_id, SUM(od.purchase_amount), AVG(od.price_per_unit), AVG(od.discount), SUM(od.total_purchase)`
>
> `FROM "Order" o JOIN Order_Details od ON o.order_no = od.order_no JOIN Map_Product mp ON od.product_code = mp.product_code`
>
> `JOIN Map_Store ms ON o.store_code = ms.store_code JOIN Date_Dim dd ON dd.day = EXTRACT(DAY FROM o.date)`
>
> `AND dd.month = EXTRACT(MONTH FROM o.date) AND dd.year = EXTRACT(YEAR FROM o.date)`
>
> `WHERE o.date = CURRENT_DATE - 1 GROUP BY mp.product_id, ms.store_id, dd.date_id;`
>
> **(c)**
>
> Batch. Analisis dilakukan per triwulan, sehingga latency tinggi tidak menjadi masalah.
>
> Batch di luar jam sibuk juga tidak membebani sistem operasional supermarket, dan cocok untuk volume Order_Details yang besar dengan bulk load.
>
> **(d)**
>
> Keunikan key: kode operasional berbeda dari artificial key analitik, sehingga tabel lookup harus konsisten agar fakta tidak salah atau ganda.
>
> Variasi dan kualitas data: supplier atau kategori kosong hilang saat inner join, penulisan kota tidak seragam, dan season tidak punya sumber langsung.
>
> Kinerja dan ketergantungan job: load paling lambat, dan Order_Fact tidak dapat dimuat sebelum ketiga dimensi selesai.

## Latihan Data Management dan Data Governance

Jawaban pada bagian ini adalah turunan penulis dari slide 15a, 15b, dan 15c, bukan kunci resmi.

### UAS 2024/2025 no. 5 dan UAS 2025/2026 no. 1a: data management dan data governance

(a) Jelaskan kaitan sekaligus perbedaan peran dan fokus antara data management dan data governance. (b) Mengapa organisasi membutuhkan data governance yang baik?

> [!example]- Jawaban
>
> **(a)**
>
> Data management: pengembangan, pelaksanaan, dan pengawasan rencana, kebijakan, program, dan praktik untuk mengelola data sepanjang siklus hidupnya.
>
> Fokusnya execution: membuat tabel, menyimpan, mem-backup, mengintegrasikan, dan memakai data.
>
> Data governance: pelaksanaan wewenang dan kendali (planning, monitoring, enforcement) atas pengelolaan aset data.
>
> Fokusnya oversight: menetapkan siapa boleh melakukan apa, siapa memutuskan, dan siapa bertanggung jawab.
>
> Kaitannya adalah separation of duty: governance memastikan data dikelola dengan benar tanpa menjalankan data management secara langsung.
>
> **(b)**
>
> Kepatuhan regulasi: industri seperti keuangan dan kesehatan wajib mematuhi aturan, misalnya UU PDP.
>
> Pengurangan risiko: governance mengendalikan risiko keuangan, reputasi, keamanan, dan privasi data.
>
> Perbaikan proses: kualitas data naik, metadata dan business glossary terkelola, dan proyek lebih efisien.

### UAS 2025/2026 no. 1b: tujuan strategis data governance

Jelaskan tujuan strategis penerapan data governance dan kaitkan dengan kualitas data, pengambilan keputusan, dan kepatuhan terhadap regulasi. Berikan tiga alasan.

> [!example]- Jawaban
>
> Tujuan strategis: memungkinkan organisasi mengelola data sebagai aset melalui prinsip, kebijakan, proses, metrik, dan pengawasan.
>
> Alasan 1, kualitas data: governance menetapkan standar dan steward yang bertanggung jawab atas isu kualitas, sehingga data lebih andal.
>
> Alasan 2, pengambilan keputusan: data yang andal dengan definisi yang jelas di business glossary membuat keputusan lebih tepat.
>
> Alasan 3, kepatuhan regulasi: governance memantau kepatuhan kebijakan, misalnya privasi PII, sehingga organisasi merespons regulasi secara konsisten.
>
> Agar berhasil, program governance harus sustainable, embedded, dan measured.

### UAS 2024/2025 no. 5c dan UAS 2025/2026 no. 1c: data steward

Jelaskan fungsi data steward, lalu sebutkan dan jelaskan tiga jenis data steward beserta perannya.

> [!example]- Jawaban
>
> Fungsi: data steward memegang akuntabilitas dan tanggung jawab atas data dan proses yang menjamin kendali serta pemakaian aset data secara efektif.
>
> Aktivitasnya membuat metadata inti, mendokumentasikan aturan dan standar, mengelola isu kualitas data, dan menjalankan governance operasional.
>
> Jenis 1, data owner: business data steward yang berwenang menyetujui keputusan data di domainnya, misalnya direktorat pendidikan untuk SIAKAD.
>
> Jenis 2, business data steward: profesional bisnis dan subject matter expert yang menjaga definisi serta aturan bisnis data.
>
> Jenis 3, technical data steward: profesional IT pada satu knowledge area, misalnya DBA, data integration specialist, atau data quality analyst.
>
> Jenis lain yang juga benar: chief, executive, enterprise, dan coordinating data steward.

### Operating model

Kementerian kesehatan menetapkan standar data kesehatan, sedangkan setiap fasilitas kesehatan menjalankan governance datanya sendiri sesuai standar itu. (a) Operating model apa yang paling mendekati? (b) Apa bedanya dengan replicated model?

> [!example]- Jawaban
>
> **(a)**
>
> Federated model: satu organisasi pusat berkoordinasi dengan banyak unit untuk menjaga definisi dan standar yang konsisten.
>
> **(b)**
>
> Pada replicated model, setiap unit memakai model dan standar yang sama, tetapi tidak ada organisasi pusat yang mengoordinasikan.

### Constraint dan kualitas data

Tabel `mahasiswa(nim, status, sks_lulus, ips)` berisi baris dengan `ips = 4.12`, `status = 'aktf'`, dan baris berstatus lulus dengan `sks_lulus = 98`, padahal syarat lulus 144 SKS. (a) Tuliskan constraint SQL untuk mencegah ketiganya. (b) Mengapa IPS 3.20 yang seharusnya 3.50 tidak dapat dicegah constraint?

> [!example]- Jawaban
>
> **(a)**
>
> `ALTER TABLE mahasiswa ADD CHECK (ips BETWEEN 0 AND 4), ADD CHECK (status IN ('aktif','cuti','lulus','keluar')), ADD CHECK (status <> 'lulus' OR sks_lulus >= 144);`
>
> **(b)**
>
> Nilai 3.20 berada dalam rentang valid, sehingga lolos semua constraint walaupun salah.
>
> Kesalahan seperti ini perlu proses data quality dan data steward, misalnya rekonsiliasi IPS dengan tabel nilai.

### Tugas kelas: tata kelola data sebuah organisasi

Pilih satu organisasi atau perusahaan selain ITB dan Kementerian Kesehatan. Jelaskan secara ringkas tata kelola data (data governance) di organisasi tersebut dengan mengacu pada peraturan tata kelola data yang terkait dan best practice yang dilakukan. Tuliskan juga pandangan atau insight pribadi dari kuliah tamu Data Management dan Data Governance.

> [!example]- Jawaban
>
> Kerangka jawaban turunan penulis; isi faktual organisasi harus diverifikasi dari sumber resmi organisasi tersebut.
>
> Bagian 1, regulasi: sebutkan regulasi eksternal dan aturan internal, lalu petakan ke aspek governance.
>
> Contoh untuk BPJS Kesehatan:
>
> UU No. 24 Tahun 2011 (mandat pengelolaan data dan nomor identitas tunggal peserta) dan UU PDP (BPJS sebagai pengendali data pribadi).
>
> Bagian 2, prinsip dan organisasi: jelaskan prinsip tata kelola, unit yang menjalankan governance, dan peran data steward.
>
> Kaitkan dengan operating model (centralized, replicated, atau federated).
>
> Bagian 3, best practice, misalnya:
>
> - single source of truth melalui data warehouse, kontrol akses berbasis peran dan masking, jalur berbagi data yang tercatat, dan sertifikasi keamanan informasi.
>
> Bagian 4, pemetaan ke DAMA-DMBOK: pasangkan setiap praktik dengan knowledge area.
>
> Misalnya, nomor identitas tunggal dengan reference and master data, dan masking dengan data security.
>
> Bagian 5, insight: hubungkan dengan konsep kuliah tamu.
>
> Misalnya, data valid belum tentu benar, separation of duty, dan governance yang sustainable, embedded, serta measured.
