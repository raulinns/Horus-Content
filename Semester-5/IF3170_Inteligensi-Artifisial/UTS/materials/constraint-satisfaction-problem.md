---
title: Constraint Satisfaction Problem
---

## Gambaran besar

Pada search biasa, state adalah kotak hitam yang hanya dapat diuji dengan goal test. Constraint Satisfaction Problem (CSP) membuka isi state menjadi variabel, domain, dan constraint, sehingga algoritma dapat memanfaatkan strukturnya. Materi ini membahas formulasi CSP, jenis constraint dan domain, constraint propagation, backtracking search beserta heuristiknya, penggabungan search dengan inferensi, dan local search untuk CSP.

## Formulasi CSP dan constraint graph

CSP terdiri atas himpunan variabel $X_i$, domain $D_i$ untuk setiap variabel, dan constraint yang menentukan kombinasi nilai yang diizinkan. Solusi adalah complete assignment yang consistent, yaitu setiap variabel memiliki nilai dan tidak ada constraint yang dilanggar. Dengan $n$ variabel dan domain berukuran $d$, ruang assignment mentah berukuran $O(d^n)$.

> [!example] Contoh
> Dari slide. Pada map coloring Australia, setiap region menjadi variabel dengan domain `{red, green, blue}`, dan setiap pasangan region yang bertetangga harus memiliki warna berbeda.

Binary CSP dapat digambarkan sebagai constraint graph, dengan node sebagai variabel dan edge sebagai binary constraint. Constraint yang melibatkan tiga variabel atau lebih digambarkan sebagai hypergraph.

## Jenis constraint dan domain

CSP dibedakan menurut domain dan constraint-nya. Domain dapat berupa himpunan diskrit berhingga, diskrit tak berhingga, atau kontinu. Constraint dibedakan menurut banyaknya variabel yang terlibat:

- **Unary constraint** melibatkan satu variabel, misalnya $SA\neq green$.
- **Binary constraint** melibatkan dua variabel, misalnya $SA\neq WA$.
- **Higher-order constraint** melibatkan tiga variabel atau lebih.
- **Preference constraint** memberi cost pada pilihan, sehingga persoalannya menjadi constraint optimization problem (COP) yang mencari solusi optimal.

> [!example] Contoh
> Dari slide. Cryptarithmetic memakai variabel digit untuk setiap huruf, variabel carry, constraint aritmetika per kolom, dan constraint `AllDiff` agar huruf yang berbeda memakai digit yang berbeda.

## Constraint propagation dan local consistency

Struktur CSP memungkinkan inferensi sebelum atau selama search. Constraint propagation menghapus nilai domain yang tidak mungkin, dan perubahan satu domain dapat memicu pengurangan domain tetangganya. Domain kosong membuktikan bahwa assignment saat ini gagal, sedangkan domain dengan satu nilai memberi assignment paksa.

Tingkat inferensi dinyatakan dengan local consistency:

- **Node consistency** (1-consistency): setiap nilai di domain memenuhi unary constraint.
- **Arc consistency** (2-consistency): setiap nilai $x\in D_X$ memiliki nilai pendukung $y\in D_Y$ untuk constraint $C(X,Y)$.
- **Path consistency** (3-consistency): setiap assignment konsisten pada dua variabel dapat diperluas ke variabel ketiga.
- **k-consistency**: setiap assignment konsisten pada $k-1$ variabel dapat diperluas ke variabel ke-$k$.

> [!warning] Miskonsepsi umum
> Disusun penulis. Local consistency menyederhanakan domain, tetapi tidak selalu menghasilkan solusi lengkap. Setelah propagasi, search umumnya tetap diperlukan.

## Backtracking search

Search pada CSP dilakukan dengan backtracking, yaitu depth-first search pada partial assignment. Karena assignment bersifat komutatif, setiap level cukup memilih satu variabel dan mencoba nilainya; urutan assignment yang berbeda tidak perlu dicoba ulang.

```text
BACKTRACK(assignment):
  jika lengkap: return assignment
  X ← variabel unassigned
  untuk value yang konsisten:
    tambahkan X = value dan lanjutkan rekursif
    jika gagal, batalkan lalu coba value berikutnya
  return failure
```

Efisiensi backtracking bergantung pada urutan variabel dan nilai:

- **Minimum Remaining Values (MRV)**, atau *fail-first*, memilih variabel dengan domain legal terkecil.
- **Degree heuristic** memecah tie MRV dengan memilih variabel yang paling banyak membatasi variabel unassigned lain.
- **Least Constraining Value (LCV)** mencoba lebih dahulu nilai yang paling sedikit menghapus nilai dari domain tetangga.

> [!warning] Miskonsepsi umum
> Disusun penulis. MRV memilih variabel yang paling sulit, sedangkan LCV memilih nilai yang paling longgar. Keduanya tidak bertentangan: variabel sulit dipilih agar kegagalan cepat terdeteksi, sedangkan nilai longgar dipilih agar peluang solusi tetap besar.

## Forward checking dan MAC

Search dan inferensi dapat dijalankan bergantian. **Forward checking** memperbarui legal values variabel unassigned yang bertetangga setiap kali sebuah variabel diberi nilai. Bila ada domain yang menjadi kosong, algoritma langsung backtrack. Namun, propagasi forward checking hanya berasal dari variabel yang baru di-assign.

**Maintaining Arc Consistency (MAC)** melanjutkan propagasi tersebut. Setelah assignment, MAC memeriksa kembali arc yang terdampak dan mengulanginya sampai tidak ada perubahan: bila $D_X$ kehilangan nilai, arc dari setiap tetangga menuju $X$ diperiksa lagi. Karena itu, MAC mendeteksi kegagalan lebih awal daripada forward checking, dengan biaya inferensi yang lebih besar.

Constraint khusus seperti `AllDiff` juga dapat ditangani secara langsung. Bila $m$ variabel harus bernilai berbeda tetapi hanya tersedia $n$ nilai dengan $m>n$, kegagalan dapat dideteksi tanpa search.

## Local search dan min-conflicts

Pendekatan terakhir meninggalkan partial assignment. Local search untuk CSP memakai complete assignment walaupun assignment tersebut masih melanggar constraint, lalu memperbaikinya secara bertahap. Heuristik **min-conflicts** memilih secara acak variabel yang sedang conflicted, kemudian memberinya nilai yang menghasilkan jumlah pelanggaran paling sedikit.

> [!example] Contoh
> Dari slide. Pada 4-Queens atau N-Queens, state berisi satu queen per kolom, action memindahkan queen di dalam kolomnya, evaluasi $h(n)$ adalah jumlah pasangan queen yang saling menyerang, dan goal tercapai saat $h(n)=0$.

Min-conflicts efektif ketika neighbor dari complete state mudah dibuat, tetapi metode ini tidak menelusuri partial assignment secara sistematis seperti backtracking, sehingga tidak dapat membuktikan bahwa sebuah CSP tidak memiliki solusi.
