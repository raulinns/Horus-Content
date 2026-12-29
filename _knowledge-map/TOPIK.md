# Knowledge map: topik, konsep, dan hubungan

Berkas ini dihasilkan oleh `build_map.py` dari `map.km` dan `courses/*.km`; jangan disunting manual.
Fase: *resmi* = cakupan ujian diumumkan, *catatan* = sudah ada catatan ujian, *disimpulkan* = dari urutan slide. Tanda ✓ berarti topik sudah punya Material Horus. `A → B` berarti A menjadi premis B.

## Matematika dan Statistika

### IF1220 Matematika Diskrit (Semester 2)

Sumber hanya tiga catatan LaTeX di Materi/Catatan/; fase ujian tidak diketahui.

#### Topik

1. **Induksi Matematika** (-). Konsep: Basis dan Langkah Induksi; Induksi Sederhana; Induksi yang Dirampatkan; Induksi Kuat.
    - Basis dan Langkah Induksi → Induksi Sederhana: bukti terdiri atas basis dan langkah induksi
    - Induksi Sederhana → Induksi yang Dirampatkan: basis digeser ke n0 sembarang
    - Induksi Sederhana → Induksi Kuat: hipotesis memakai semua nilai sebelum n+1
2. **Deretan dan Relasi Rekurens** (-). Konsep: Barisan dan Deretan; Definisi Rekursif; Relasi Rekurens; Solusi Relasi Rekurens.
    - Barisan dan Deretan → Definisi Rekursif: suku barisan didefinisikan dari suku sebelumnya
    - Definisi Rekursif → Relasi Rekurens: relasi rekurens menuliskan definisi rekursif sebagai persamaan
    - Relasi Rekurens → Solusi Relasi Rekurens: solusi bentuk tertutup memenuhi relasi dan kondisi awal
3. **Aljabar Boolean** (-). Konsep: Aljabar Boolean Dua Nilai; Hukum Aljabar Boolean; Fungsi Boolean; Bentuk Kanonik SOP dan POS; Rangkaian Logika; Peta Karnaugh.
    - Aljabar Boolean Dua Nilai → Hukum Aljabar Boolean: hukum diturunkan dari aksioma aljabar Boolean
    - Aljabar Boolean Dua Nilai → Fungsi Boolean: fungsi memetakan peubah Boolean ke {0, 1}
    - Fungsi Boolean → Bentuk Kanonik SOP dan POS: fungsi dinyatakan sebagai jumlah minterm atau hasil kali maxterm
    - Fungsi Boolean → Rangkaian Logika: fungsi diwujudkan dengan gerbang logika
    - Bentuk Kanonik SOP dan POS → Peta Karnaugh: minterm dipetakan ke sel peta untuk disederhanakan
    - Hukum Aljabar Boolean → Peta Karnaugh: penyederhanaan Karnaugh setara dengan penerapan hukum Boolean

#### Hubungan antartopik

- **Induksi Matematika → Deretan dan Relasi Rekurens**
    - Induksi Kuat → Solusi Relasi Rekurens: solusi relasi rekurens dibuktikan dengan induksi kuat

### IF2120 Probabilitas dan Statistika (Semester 3)

Juga tampil di Semester-5 (alsoIn). Distribusi diskrit dan kontinu tidak dicakup catatan UTS maupun UAS; fasenya disimpulkan dari urutan slide.

#### UTS

1. **Pendahuluan Statistika** ✓ (catatan). Konsep: Populasi dan Sampel; Jenis Variabel; Skala Pengukuran; Statistika Deskriptif dan Inferensial.
    - Jenis Variabel → Skala Pengukuran: skala menentukan operasi yang sah pada variabel
    - Populasi dan Sampel → Statistika Deskriptif dan Inferensial: inferensi menarik kesimpulan populasi dari sampel
2. **Probabilitas** ✓ (catatan). Konsep: Ruang Sampel dan Kejadian; Permutasi dan Kombinasi; Aksioma dan Aturan Peluang; Peluang Bersyarat; Kejadian Saling Bebas; Teorema Bayes.
    - Ruang Sampel dan Kejadian → Aksioma dan Aturan Peluang: peluang didefinisikan atas kejadian di ruang sampel
    - Permutasi dan Kombinasi → Aksioma dan Aturan Peluang: peluang kejadian = banyak titik sampel dibagi total
    - Aksioma dan Aturan Peluang → Peluang Bersyarat: P(B|A) = P(A∩B)/P(A)
    - Peluang Bersyarat → Kejadian Saling Bebas: bebas berarti P(B|A) = P(B)
    - Peluang Bersyarat → Teorema Bayes: Bayes membalik arah peluang bersyarat lewat peluang total
3. **Variabel Random** ✓ (catatan). Konsep: Variabel Random Diskrit; Fungsi Massa Peluang; Variabel Random Kontinu; Fungsi Densitas Peluang; Fungsi Distribusi Kumulatif; Distribusi Peluang Gabungan.
    - Variabel Random Diskrit → Fungsi Massa Peluang: pmf memberi peluang tiap nilai diskrit
    - Variabel Random Kontinu → Fungsi Densitas Peluang: peluang kontinu = luas di bawah pdf
    - Fungsi Massa Peluang → Fungsi Distribusi Kumulatif: CDF menjumlahkan pmf sampai x
    - Fungsi Densitas Peluang → Fungsi Distribusi Kumulatif: CDF mengintegralkan pdf sampai x
    - Fungsi Massa Peluang → Distribusi Peluang Gabungan: distribusi gabungan memperluas pmf/pdf ke dua variabel
    - Fungsi Densitas Peluang → Distribusi Peluang Gabungan: distribusi gabungan memperluas pmf/pdf ke dua variabel
4. **Nilai Ekspektasi** ✓ (catatan). Konsep: Rataan (Nilai Harapan); Variansi dan Simpangan Baku; Kovariansi dan Korelasi; Sifat Linear Ekspektasi; Teorema Chebyshev.
    - Rataan (Nilai Harapan) → Variansi dan Simpangan Baku: variansi = E[(X − μ)²]
    - Rataan (Nilai Harapan) → Sifat Linear Ekspektasi: E[aX + b] = aE[X] + b
    - Variansi dan Simpangan Baku → Teorema Chebyshev: Chebyshev membatasi peluang dengan σ
    - Variansi dan Simpangan Baku → Kovariansi dan Korelasi: kovariansi memperluas variansi ke dua variabel
5. **Distribusi Peluang Diskrit** (disimpulkan). Konsep: Distribusi Uniform Diskrit; Distribusi Binomial; Distribusi Multinomial; Distribusi Hipergeometrik; Binomial Negatif dan Geometrik; Distribusi Poisson.
    - Distribusi Binomial → Distribusi Multinomial: multinomial memperluas binomial ke k hasil
    - Distribusi Binomial → Distribusi Hipergeometrik: hipergeometrik = sampling tanpa pengembalian
    - Distribusi Binomial → Binomial Negatif dan Geometrik: menghitung percobaan sampai sukses ke-k
    - Distribusi Binomial → Distribusi Poisson: Poisson = limit binomial untuk n besar, p kecil
6. **Distribusi Peluang Kontinu** (disimpulkan). Konsep: Distribusi Uniform Kontinu; Distribusi Normal; Normal Baku dan Skor Z; Aproksimasi Normal untuk Binomial; Distribusi Gamma dan Eksponensial.
    - Distribusi Normal → Normal Baku dan Skor Z: Z = (X − μ)/σ memakai tabel normal baku
    - Normal Baku dan Skor Z → Aproksimasi Normal untuk Binomial: binomial dihitung lewat Z dengan koreksi kontinuitas

#### UAS

1. **Distribusi Sampel** ✓ (catatan). Konsep: Statistik Sampel; Distribusi Sampel Rataan; Teorema Limit Pusat; Distribusi t; Distribusi Chi-Kuadrat; Distribusi F.
    - Statistik Sampel → Distribusi Sampel Rataan: rataan sampel adalah statistik dengan distribusinya sendiri
    - Distribusi Sampel Rataan → Teorema Limit Pusat: rataan sampel mendekati normal untuk n besar
    - Distribusi Sampel Rataan → Distribusi t: σ tidak diketahui sehingga diganti s
    - Statistik Sampel → Distribusi Chi-Kuadrat: (n−1)s²/σ² berdistribusi chi-kuadrat
    - Distribusi Chi-Kuadrat → Distribusi F: F = rasio dua chi-kuadrat terbagi derajat bebas
2. **Estimasi Parameter Populasi** ✓ (catatan). Konsep: Penaksir Titik; Penaksir Tak Bias dan Efisien; Interval Kepercayaan; Interval Rataan; Interval Selisih Rataan; Interval Proporsi.
    - Penaksir Titik → Penaksir Tak Bias dan Efisien: kualitas penaksir diukur dari bias dan variansi
    - Penaksir Titik → Interval Kepercayaan: interval = penaksir ± galat maksimum
    - Interval Kepercayaan → Interval Rataan: interval kepercayaan untuk μ
    - Interval Rataan → Interval Selisih Rataan: interval untuk μ1 − μ2
    - Interval Kepercayaan → Interval Proporsi: interval kepercayaan untuk p
3. **Pengujian Hipotesis** ✓ (catatan). Konsep: Hipotesis Nol dan Alternatif; Galat Tipe I dan Tipe II; Daerah Kritis dan Taraf Nyata; Nilai p; Uji Rataan; Uji Proporsi.
    - Hipotesis Nol dan Alternatif → Galat Tipe I dan Tipe II: galat tipe I menolak H0 yang benar
    - Galat Tipe I dan Tipe II → Daerah Kritis dan Taraf Nyata: α menentukan batas daerah kritis
    - Daerah Kritis dan Taraf Nyata → Nilai p: H0 ditolak jika p < α
    - Daerah Kritis dan Taraf Nyata → Uji Rataan: statistik uji rataan dibandingkan dengan nilai kritis
    - Daerah Kritis dan Taraf Nyata → Uji Proporsi: statistik uji proporsi dibandingkan dengan nilai kritis
4. **Regresi Linear dan Korelasi** ✓ (catatan). Konsep: Model Regresi Linear Sederhana; Metode Kuadrat Terkecil; Residual; Koefisien Determinasi R²; Koefisien Korelasi r; Inferensi Koefisien Regresi.
    - Model Regresi Linear Sederhana → Metode Kuadrat Terkecil: β0 dan β1 ditaksir dengan meminimalkan jumlah kuadrat residual
    - Metode Kuadrat Terkecil → Residual: residual = y − ŷ dari garis hasil LSE
    - Residual → Koefisien Determinasi R²: R² = 1 − SSE/SST
    - Koefisien Determinasi R² → Koefisien Korelasi r: r² = R² pada regresi sederhana
    - Metode Kuadrat Terkecil → Inferensi Koefisien Regresi: uji dan interval untuk β1 memakai galat baku LSE

#### Hubungan antartopik

- **Nilai Ekspektasi → Distribusi Peluang Diskrit**
    - Variansi dan Simpangan Baku → Distribusi Binomial: mean np dan variansi npq diturunkan dari definisi
- **Probabilitas → Distribusi Peluang Diskrit**
    - Permutasi dan Kombinasi → Distribusi Binomial: C(n, x) menghitung susunan x sukses
- **Variabel Random → Distribusi Peluang Diskrit**
    - Fungsi Massa Peluang → Distribusi Uniform Diskrit: setiap distribusi diskrit adalah pmf khusus
- **Distribusi Peluang Diskrit → Distribusi Peluang Kontinu**
    - Distribusi Binomial → Aproksimasi Normal untuk Binomial: binomial didekati normal dengan μ = np
    - Distribusi Poisson → Distribusi Gamma dan Eksponensial: waktu antarkejadian Poisson berdistribusi eksponensial
- **Variabel Random → Distribusi Peluang Kontinu**
    - Fungsi Densitas Peluang → Distribusi Uniform Kontinu: setiap distribusi kontinu adalah pdf khusus
    - Fungsi Densitas Peluang → Distribusi Normal: distribusi normal adalah pdf berbentuk lonceng
- **Distribusi Peluang Kontinu → Distribusi Sampel**
    - Normal Baku dan Skor Z → Teorema Limit Pusat: peluang rataan sampel dihitung lewat Z
    - Distribusi Gamma dan Eksponensial → Distribusi Chi-Kuadrat: chi-kuadrat adalah kasus khusus gamma
- **Nilai Ekspektasi → Distribusi Sampel**
    - Variansi dan Simpangan Baku → Distribusi Sampel Rataan: variansi rataan sampel = σ²/n
- **Pendahuluan Statistika → Distribusi Sampel**
    - Populasi dan Sampel → Statistik Sampel: statistik dihitung dari sampel acak populasi
- **Distribusi Sampel → Estimasi Parameter Populasi**
    - Distribusi Sampel Rataan → Penaksir Titik: rataan sampel menaksir μ
    - Teorema Limit Pusat → Interval Rataan: interval z memakai normalitas rataan sampel
    - Distribusi t → Interval Rataan: interval t dipakai saat σ tidak diketahui
- **Variabel Random → Nilai Ekspektasi**
    - Distribusi Peluang Gabungan → Kovariansi dan Korelasi: kovariansi dihitung dari distribusi gabungan
    - Fungsi Massa Peluang → Rataan (Nilai Harapan): E[X] = Σ x·f(x)
    - Fungsi Densitas Peluang → Rataan (Nilai Harapan): E[X] = ∫ x·f(x) dx
- **Estimasi Parameter Populasi → Pengujian Hipotesis**
    - Interval Kepercayaan → Daerah Kritis dan Taraf Nyata: uji dua arah setara dengan interval kepercayaan
- **Distribusi Sampel → Regresi Linear dan Korelasi**
    - Distribusi t → Inferensi Koefisien Regresi: statistik uji koefisien berdistribusi t
- **Nilai Ekspektasi → Regresi Linear dan Korelasi**
    - Kovariansi dan Korelasi → Koefisien Korelasi r: r adalah kovariansi yang dinormalisasi
- **Pengujian Hipotesis → Regresi Linear dan Korelasi**
    - Uji Rataan → Inferensi Koefisien Regresi: uji β1 = 0 mengikuti pola uji hipotesis
- **IF2123: Vektor di Ruang Euclidean → Regresi Linear dan Korelasi**
    - Ortogonal dan Ortonormal → Metode Kuadrat Terkecil: residual LSE ortogonal terhadap ruang kolom
- **Probabilitas → Variabel Random**
    - Aksioma dan Aturan Peluang → Variabel Random Diskrit: variabel random memetakan outcome bernilai peluang ke bilangan
    - Aksioma dan Aturan Peluang → Variabel Random Kontinu: variabel random memetakan outcome bernilai peluang ke bilangan

### IF2123 Aljabar Linear dan Geometri (Semester 3)

Belum ada catatan Horus (catatan lama ada di Catatan/). Batas UTS dan UAS disimpulkan dari urutan slide: UTS sampai aplikasi dot product (dek 14), UAS mulai ruang vektor umum (dek 15). Dek 10 (pengantar Java) adalah tutorial alat (T3).

#### UTS

1. **Matriks dan Matriks Eselon** (disimpulkan). Konsep: Operasi dan Perkalian Matriks; Matriks Identitas, Diagonal, Segitiga; Matriks Eselon Baris; Matriks Eselon Baris Tereduksi.
    - Matriks Eselon Baris → Matriks Eselon Baris Tereduksi: eselon tereduksi menambah syarat nol di atas satu utama
2. **Sistem Persamaan Linear** (disimpulkan). Konsep: Matriks Augmented; Operasi Baris Elementer; Eliminasi Gauss; Eliminasi Gauss-Jordan; Tiga Kemungkinan Solusi SPL; SPL Homogen; Matriks Balikan dengan OBE.
    - Matriks Augmented → Operasi Baris Elementer: OBE diterapkan pada baris matriks augmented
    - Operasi Baris Elementer → Eliminasi Gauss: Gauss = OBE sampai eselon baris lalu substitusi mundur
    - Eliminasi Gauss → Eliminasi Gauss-Jordan: Gauss-Jordan melanjutkan sampai eselon tereduksi
    - Eliminasi Gauss → Tiga Kemungkinan Solusi SPL: bentuk eselon menunjukkan solusi tunggal, banyak, atau tidak ada
    - Tiga Kemungkinan Solusi SPL → SPL Homogen: SPL homogen selalu punya solusi trivial
    - Eliminasi Gauss-Jordan → Matriks Balikan dengan OBE: [A | I] direduksi menjadi [I | A⁻¹]
3. **Aplikasi SPL** (disimpulkan). Konsep: Pemodelan Masalah dengan SPL; Interpolasi Polinom; Solusi Hampiran Metode Numerik.
    - Pemodelan Masalah dengan SPL → Interpolasi Polinom: koefisien polinom interpolasi adalah solusi SPL
    - Solusi Hampiran Metode Numerik → Interpolasi Polinom: interpolasi memberi nilai hampiran di antara titik data
4. **Determinan** (disimpulkan). Konsep: Determinan Matriks Persegi; Determinan dengan Reduksi Baris; Ekspansi Kofaktor; Matriks Adjoin dan Balikan; Kaidah Cramer.
    - Determinan Matriks Persegi → Determinan dengan Reduksi Baris: det berubah tertentu oleh tiap jenis OBE
    - Determinan Matriks Persegi → Ekspansi Kofaktor: det dihitung dengan ekspansi minor sepanjang satu baris
    - Ekspansi Kofaktor → Matriks Adjoin dan Balikan: adj(A) = transpose matriks kofaktor, A⁻¹ = adj(A)/det(A)
    - Determinan Matriks Persegi → Kaidah Cramer: xᵢ = det(Aᵢ)/det(A)
5. **Vektor di Ruang Euclidean** (disimpulkan). Konsep: Vektor di Rⁿ; Norma Vektor; Perkalian Titik; Ortogonal dan Ortonormal; Proyeksi Ortogonal; Persamaan Garis dan Bidang; Perkalian Silang.
    - Vektor di Rⁿ → Norma Vektor: panjang vektor = akar jumlah kuadrat komponen
    - Vektor di Rⁿ → Perkalian Titik: u·v = Σ uᵢvᵢ
    - Perkalian Titik → Ortogonal dan Ortonormal: ortogonal berarti u·v = 0
    - Perkalian Titik → Proyeksi Ortogonal: proj = (u·a/‖a‖²)a
    - Ortogonal dan Ortonormal → Persamaan Garis dan Bidang: bidang didefinisikan oleh vektor normal yang tegak lurus
    - Perkalian Titik → Perkalian Silang: u×v tegak lurus u dan v, dibuktikan dengan dot product
6. **Aplikasi Dot Product** (disimpulkan). Konsep: Model Ruang Vektor Dokumen; Kemiripan Kosinus; Temu-Balik Informasi.
    - Model Ruang Vektor Dokumen → Kemiripan Kosinus: dokumen dan query dibandingkan sebagai vektor term
    - Kemiripan Kosinus → Temu-Balik Informasi: dokumen diurutkan menurut nilai kosinus terhadap query

#### UAS

1. **Ruang Vektor Umum** (disimpulkan). Konsep: Aksioma Ruang Vektor; Subruang; Kebebasan Linear dan Rentang; Basis dan Dimensi; Vektor Koordinat; Ruang Baris, Kolom, dan Null; Transformasi Linear.
    - Aksioma Ruang Vektor → Subruang: subruang = himpunan bagian yang tertutup terhadap operasi
    - Subruang → Kebebasan Linear dan Rentang: rentang himpunan vektor membentuk subruang
    - Kebebasan Linear dan Rentang → Basis dan Dimensi: basis = himpunan bebas linear yang merentang
    - Basis dan Dimensi → Vektor Koordinat: koordinat = koefisien kombinasi linear basis
    - Basis dan Dimensi → Ruang Baris, Kolom, dan Null: basis ruang baris/kolom/null dicari dari matriks
    - Aksioma Ruang Vektor → Transformasi Linear: T mempertahankan penjumlahan dan perkalian skalar
2. **Nilai dan Vektor Eigen** (disimpulkan). Konsep: Nilai dan Vektor Eigen; Persamaan Karakteristik; Ruang Eigen; Diagonalisasi; Perpangkatan Matriks.
    - Nilai dan Vektor Eigen → Persamaan Karakteristik: λ memenuhi det(λI − A) = 0
    - Persamaan Karakteristik → Ruang Eigen: vektor eigen = ruang null (λI − A)
    - Ruang Eigen → Diagonalisasi: A diagonalisasi jika ada n vektor eigen bebas linear
    - Diagonalisasi → Perpangkatan Matriks: Aᵏ = P Dᵏ P⁻¹
3. **Singular Value Decomposition** (disimpulkan). Konsep: Matriks Ortogonal; Nilai Singular; Faktorisasi A = UΣVᵀ; SVD Tereduksi; Pemampatan Citra dengan SVD.
    - Matriks Ortogonal → Faktorisasi A = UΣVᵀ: U dan V adalah matriks ortogonal
    - Nilai Singular → Faktorisasi A = UΣVᵀ: Σ memuat nilai singular terurut menurun
    - Faktorisasi A = UΣVᵀ → SVD Tereduksi: hanya r nilai singular tak nol yang dipertahankan
    - SVD Tereduksi → Pemampatan Citra dengan SVD: citra didekati dengan k komponen singular terbesar
4. **Dekomposisi LU** (disimpulkan). Konsep: Faktorisasi A = LU; Metode LU-Gauss; Substitusi Maju dan Mundur; Pertukaran Baris (PA = LU).
    - Metode LU-Gauss → Faktorisasi A = LU: U = hasil eliminasi, L = pengali eliminasi
    - Faktorisasi A = LU → Substitusi Maju dan Mundur: Ly = b lalu Ux = y
    - Faktorisasi A = LU → Pertukaran Baris (PA = LU): pivot nol ditangani dengan matriks permutasi
5. **Dekomposisi QR** (disimpulkan). Konsep: Proses Gram-Schmidt; Faktorisasi A = QR.
    - Proses Gram-Schmidt → Faktorisasi A = QR: Q = kolom A yang diortonormalkan, R = QᵀA
6. **Aljabar Kompleks** (disimpulkan). Konsep: Bilangan Kompleks; Diagram Argand; Operasi Aritmetika Kompleks; Bentuk Polar.
    - Bilangan Kompleks → Diagram Argand: z = a + bi digambar sebagai vektor (a, b)
    - Bilangan Kompleks → Operasi Aritmetika Kompleks: operasi memakai i² = −1 dan sekawan
    - Diagram Argand → Bentuk Polar: z = r(cos θ + i sin θ)
7. **Aljabar Quaternion** (disimpulkan). Konsep: Bilangan Quaternion; Perkalian Quaternion; Rotasi Vektor dengan Quaternion.
    - Bilangan Quaternion → Perkalian Quaternion: ij = k, jk = i, ki = j, tidak komutatif
    - Perkalian Quaternion → Rotasi Vektor dengan Quaternion: p' = q p q⁻¹
8. **Aljabar Geometri** (disimpulkan). Konsep: Outer Product (Wedge); Bivektor dan Bilah; Luas dan Volume dengan Wedge; Perpotongan Dua Garis.
    - Outer Product (Wedge) → Bivektor dan Bilah: a ∧ b menghasilkan bivektor berarah
    - Bivektor dan Bilah → Luas dan Volume dengan Wedge: besar bivektor = luas jajaran genjang
    - Outer Product (Wedge) → Perpotongan Dua Garis: titik potong dihitung dari rasio wedge product
9. **Perkalian Geometri** (disimpulkan). Konsep: Perkalian Geometri ab = a·b + a∧b; Balikan Vektor; Operasi Meet; Outer Product dan Cross Product.
    - Perkalian Geometri ab = a·b + a∧b → Balikan Vektor: a⁻¹ = a/‖a‖² karena aa = ‖a‖²
    - Perkalian Geometri ab = a·b + a∧b → Operasi Meet: meet mencari irisan bilah
    - Perkalian Geometri ab = a·b + a∧b → Outer Product dan Cross Product: a × b adalah dual dari a ∧ b di R³

#### Hubungan antartopik

- **Vektor di Ruang Euclidean → Aljabar Geometri**
    - Perkalian Silang → Outer Product (Wedge): outer product menggeneralisasi cross product ke dimensi lain
- **Aljabar Kompleks → Aljabar Quaternion**
    - Operasi Aritmetika Kompleks → Bilangan Quaternion: quaternion memperluas bilangan kompleks ke tiga satuan imajiner
- **Vektor di Ruang Euclidean → Aljabar Quaternion**
    - Perkalian Silang → Perkalian Quaternion: bagian vektor hasil kali memuat dot dan cross product
- **Vektor di Ruang Euclidean → Aplikasi Dot Product**
    - Perkalian Titik → Kemiripan Kosinus: cos θ = u·v / (‖u‖‖v‖)
- **Sistem Persamaan Linear → Aplikasi SPL**
    - Eliminasi Gauss-Jordan → Pemodelan Masalah dengan SPL: model diselesaikan dengan eliminasi
- **Sistem Persamaan Linear → Dekomposisi LU**
    - Eliminasi Gauss → Metode LU-Gauss: LU mencatat langkah eliminasi Gauss
- **Ruang Vektor Umum → Dekomposisi QR**
    - Basis dan Dimensi → Proses Gram-Schmidt: Gram-Schmidt mengubah basis menjadi basis ortonormal
- **Vektor di Ruang Euclidean → Dekomposisi QR**
    - Proyeksi Ortogonal → Proses Gram-Schmidt: Gram-Schmidt mengurangkan proyeksi ke vektor sebelumnya
- **Matriks dan Matriks Eselon → Determinan**
    - Matriks Identitas, Diagonal, Segitiga → Determinan Matriks Persegi: det matriks segitiga = hasil kali diagonal
- **Sistem Persamaan Linear → Determinan**
    - Operasi Baris Elementer → Determinan dengan Reduksi Baris: reduksi baris memakai OBE
    - Tiga Kemungkinan Solusi SPL → Kaidah Cramer: Cramer hanya berlaku untuk solusi tunggal (det ≠ 0)
- **Determinan → Nilai dan Vektor Eigen**
    - Determinan Matriks Persegi → Persamaan Karakteristik: polinom karakteristik = det(λI − A)
- **Ruang Vektor Umum → Nilai dan Vektor Eigen**
    - Ruang Baris, Kolom, dan Null → Ruang Eigen: ruang eigen = ruang null (λI − A)
- **Aljabar Geometri → Perkalian Geometri**
    - Outer Product (Wedge) → Perkalian Geometri ab = a·b + a∧b: bagian bivektor perkalian geometri adalah wedge product
- **Vektor di Ruang Euclidean → Perkalian Geometri**
    - Perkalian Titik → Perkalian Geometri ab = a·b + a∧b: bagian skalar perkalian geometri adalah dot product
- **Matriks dan Matriks Eselon → Ruang Vektor Umum**
    - Operasi dan Perkalian Matriks → Transformasi Linear: setiap matriks mendefinisikan transformasi Tₐ
- **Sistem Persamaan Linear → Ruang Vektor Umum**
    - SPL Homogen → Kebebasan Linear dan Rentang: bebas linear diuji dengan SPL homogen
- **Vektor di Ruang Euclidean → Ruang Vektor Umum**
    - Vektor di Rⁿ → Aksioma Ruang Vektor: Rⁿ adalah contoh ruang vektor
- **Matriks dan Matriks Eselon → Sistem Persamaan Linear**
    - Matriks Eselon Baris → Eliminasi Gauss: Gauss membawa matriks augmented ke eselon baris
    - Matriks Eselon Baris Tereduksi → Eliminasi Gauss-Jordan: Gauss-Jordan berakhir di eselon baris tereduksi
    - Operasi dan Perkalian Matriks → Matriks Augmented: SPL ditulis sebagai Ax = b
- **Nilai dan Vektor Eigen → Singular Value Decomposition**
    - Nilai dan Vektor Eigen → Nilai Singular: nilai singular = akar nilai eigen AᵀA
- **Vektor di Ruang Euclidean → Singular Value Decomposition**
    - Ortogonal dan Ortonormal → Matriks Ortogonal: kolom matriks ortogonal saling ortonormal
- **Determinan → Vektor di Ruang Euclidean**
    - Ekspansi Kofaktor → Perkalian Silang: u×v dihitung sebagai determinan formal 3×3

## Pemrograman, Algoritma, dan Teori Komputasi

### IF1210 Algoritma dan Pemrograman 1 (Semester 2)

Sumber hanya daftar praktikum (Praktikum/README.md); fase ujian tidak diketahui.

#### Topik

1. **Skema Pemrosesan Sekuensial** (-). Konsep: Pengulangan (Loop); Skema dengan Mark; Skema tanpa Mark.
    - Pengulangan (Loop) → Skema dengan Mark: skema mark memakai loop yang berhenti saat bertemu mark
    - Pengulangan (Loop) → Skema tanpa Mark: skema tanpa mark memakai loop dengan banyak iterasi tetap
2. **Modularitas Program** (-). Konsep: Fungsi; Prosedur; Parameter Input dan Output.
    - Parameter Input dan Output → Fungsi: fungsi menerima parameter input dan mengembalikan nilai
    - Parameter Input dan Output → Prosedur: prosedur mengubah keadaan lewat parameter input/output
3. **Pemrosesan Array** (-). Konsep: Array; Traversal Array; Pencarian Sekuensial; Nilai Ekstrem.
    - Array → Traversal Array: traversal mengunjungi setiap indeks array
    - Traversal Array → Pencarian Sekuensial: pencarian adalah traversal yang berhenti saat ketemu
    - Traversal Array → Nilai Ekstrem: nilai maksimum/minimum dicari lewat traversal
4. **Pemrosesan File** (-). Konsep: File Sekuensial; Mark Akhir File; Baca dan Tulis File.
    - File Sekuensial → Baca dan Tulis File: isi file dibaca/ditulis berurutan
    - Mark Akhir File → Baca dan Tulis File: pembacaan berhenti di mark akhir file
5. **ADT Sederhana** (-). Konsep: Tipe Bentukan; Konstruktor dan Selektor; Predikat dan Operasi ADT.
    - Tipe Bentukan → Konstruktor dan Selektor: ADT membungkus tipe bentukan dengan konstruktor dan selektor
    - Konstruktor dan Selektor → Predikat dan Operasi ADT: operasi ADT hanya mengakses data lewat selektor
6. **ADT List Berbasis Array** (-). Konsep: List Statis; List Dinamis; List Kontigu; Insert dan Delete Elemen.
    - List Statis → List Dinamis: list dinamis = list statis dengan kapasitas yang dialokasikan saat runtime
    - List Statis → List Kontigu: list kontigu menjaga elemen rapat tanpa celah
    - List Kontigu → Insert dan Delete Elemen: insert/delete menggeser elemen agar tetap kontigu
7. **ADT Matrix** (-). Konsep: Matriks Dua Dimensi; Operasi Matriks.
    - Matriks Dua Dimensi → Operasi Matriks: operasi berjalan lewat traversal baris dan kolom
8. **ADT Stack dan Queue** (-). Konsep: Stack (LIFO); Queue (FIFO); Queue Sirkular.
    - Queue (FIFO) → Queue Sirkular: indeks head/tail berputar agar ruang array terpakai ulang
9. **ADT List Berkait** (-). Konsep: Node dan Pointer Next; Alokasi dan Dealokasi Node; Traversal List Berkait; Insert dan Delete Node.
    - Node dan Pointer Next → Traversal List Berkait: traversal mengikuti pointer next sampai NIL
    - Alokasi dan Dealokasi Node → Insert dan Delete Node: insert membuat node baru, delete membebaskannya
    - Node dan Pointer Next → Insert dan Delete Node: insert/delete menyambung ulang pointer next

#### Hubungan antartopik

- **Modularitas Program → ADT Sederhana**
    - Fungsi → Konstruktor dan Selektor: konstruktor dan selektor ditulis sebagai fungsi
- **Skema Pemrosesan Sekuensial → Pemrosesan Array**
    - Pengulangan (Loop) → Traversal Array: traversal array adalah skema sekuensial atas indeks
- **Skema Pemrosesan Sekuensial → Pemrosesan File**
    - Skema dengan Mark → Mark Akhir File: pembacaan file memakai skema dengan mark
- **ADT Sederhana → ADT List Berbasis Array**
    - Predikat dan Operasi ADT → List Statis: list adalah ADT dengan operasi dan predikat
- **Pemrosesan Array → ADT List Berbasis Array**
    - Array → List Statis: list statis disimpan dalam array
- **ADT List Berbasis Array → ADT List Berkait**
    - List Dinamis → Alokasi dan Dealokasi Node: alokasi memori dinamis dipakai per node
- **Pemrosesan Array → ADT Matrix**
    - Array → Matriks Dua Dimensi: matriks adalah array dua dimensi
- **ADT List Berbasis Array → ADT Stack dan Queue**
    - List Statis → Stack (LIFO): stack dan queue adalah list dengan aturan akses khusus
    - List Statis → Queue (FIFO): stack dan queue adalah list dengan aturan akses khusus

### IF1221 Logika Komputasional (Semester 2)

Sumber hanya bahan pra-praktikum Prolog; materi kuliah logika tidak ada di folder.

#### Topik

1. **Pemrograman Logika Prolog** (-). Konsep: Fakta; Rule; Query; Rekursi di Prolog.
    - Fakta → Rule: rule menyimpulkan predikat baru dari fakta
    - Rule → Query: query dijawab dengan menelusuri fakta dan rule
    - Rule → Rekursi di Prolog: rule rekursif memanggil predikatnya sendiri

### IF2010 Pemrograman Berorientasi Objek (Semester 4)

Belum ada catatan Horus. Prompt UAS menyebut SOLID dan Java sebagai materi UAS, sehingga UTS disimpulkan sampai dek 09 (C++) dan UAS mulai dek 10.

#### UTS

1. **Paradigma Berorientasi Objek** (disimpulkan). Konsep: Pendekatan Prosedural vs OO; Metodologi Pengembangan OO.
    - Pendekatan Prosedural vs OO → Metodologi Pengembangan OO: metodologi OO memodelkan sistem sebagai objek sejak analisis
2. **Konsep OOP** (disimpulkan). Konsep: Objek: Identitas, State, Behavior; Kelas; Message dan Protocol; Objek vs ADT.
    - Objek: Identitas, State, Behavior → Kelas: kelas adalah cetakan objek sejenis
    - Objek: Identitas, State, Behavior → Message dan Protocol: objek berinteraksi dengan mengirim message
    - Kelas → Objek vs ADT: kelas memperluas ADT dengan identitas dan pewarisan
3. **Kelas dan Objek C++** (disimpulkan). Konsep: Deklarasi Kelas C++; Reference Variable; public, private, protected; Member Function dan const.
    - Deklarasi Kelas C++ → public, private, protected: kelas mengatur akses anggota
    - Deklarasi Kelas C++ → Member Function dan const: perilaku kelas ditulis sebagai member function
4. **Siklus Hidup Objek** (disimpulkan). Konsep: Constructor dan Invariant; Destructor; Copy Constructor; Copy Assignment operator=; Rule of 3/5/0; RAII dan Ownership.
    - Constructor dan Invariant → Copy Constructor: copy constructor membuat objek baru dari objek lain
    - Copy Constructor → Copy Assignment operator=: operator= menyalin ke objek yang sudah ada
    - Destructor → Rule of 3/5/0: jika butuh destructor, biasanya butuh cctor dan operator=
    - Copy Assignment operator= → Rule of 3/5/0: jika butuh destructor, biasanya butuh cctor dan operator=
    - Constructor dan Invariant → RAII dan Ownership: sumber daya diambil di constructor, dilepas di destructor
    - Destructor → RAII dan Ownership: sumber daya diambil di constructor, dilepas di destructor
5. **Inheritance** (disimpulkan). Konsep: Konsep Pewarisan; Single dan Multiple Inheritance; Inheritance vs Composition; Penurunan Kelas C++; Lifecycle Objek dalam Hierarki.
    - Konsep Pewarisan → Single dan Multiple Inheritance: pewarisan bisa dari satu atau banyak kelas dasar
    - Konsep Pewarisan → Inheritance vs Composition: is-a dipilih bila substitusi sah, has-a bila tidak
    - Konsep Pewarisan → Penurunan Kelas C++: C++ merealisasikan pewarisan dengan class D : public B
    - Penurunan Kelas C++ → Lifecycle Objek dalam Hierarki: ctor kelas dasar jalan lebih dulu, dtor sebaliknya
6. **Virtual dan Polymorphism** (disimpulkan). Konsep: Virtual Method; Static vs Dynamic Binding; Polymorphism; Pure Virtual dan Kelas Abstrak.
    - Virtual Method → Static vs Dynamic Binding: virtual memindahkan pemilihan method ke runtime
    - Static vs Dynamic Binding → Polymorphism: pointer kelas dasar memanggil method kelas turunan
    - Virtual Method → Pure Virtual dan Kelas Abstrak: pure virtual membuat kelas tidak dapat diinstansiasi
7. **Template C++** (disimpulkan). Konsep: Function Template; Class Template; Generic vs Inheritance.
    - Function Template → Class Template: parameter tipe diperluas ke kelas
    - Class Template → Generic vs Inheritance: generik mengabstraksi tipe, inheritance mengabstraksi perilaku
8. **Exception Handling C++** (disimpulkan). Konsep: Exception; Throw dan Catch; Stack Unwinding.
    - Exception → Throw dan Catch: exception dilempar lalu ditangani handler yang cocok
    - Throw dan Catch → Stack Unwinding: stack dibongkar sampai handler ditemukan
9. **Collection dan STL** (disimpulkan). Konsep: Konsep Collection; Container STL; Iterator; Algoritma Generik STL.
    - Konsep Collection → Container STL: container adalah collection sebagai objek
    - Container STL → Iterator: iterator mengabstraksi akses elemen container
    - Iterator → Algoritma Generik STL: algoritma bekerja lewat iterator, bukan container langsung

#### UAS

1. **Prinsip SOLID** (disimpulkan). Konsep: Single Responsibility; Open-Closed; Liskov Substitution; Interface Segregation; Dependency Inversion.
    - Open-Closed → Dependency Inversion: bergantung pada abstraksi agar modul terbuka untuk perluasan
    - Single Responsibility → Interface Segregation: antarmuka kecil memecah tanggung jawab per klien
2. **OOP di Java** (disimpulkan). Konsep: JVM dan Bytecode; Kelas dan Konstruktor Java; Access Modifier Java; Static dan Alokasi Memori; Passing Referensi Objek.
    - JVM dan Bytecode → Kelas dan Konstruktor Java: kelas dikompilasi ke bytecode yang dijalankan JVM
    - Kelas dan Konstruktor Java → Access Modifier Java: modifier mengatur visibilitas anggota kelas
    - Kelas dan Konstruktor Java → Static dan Alokasi Memori: static milik kelas, bukan objek
    - Kelas dan Konstruktor Java → Passing Referensi Objek: variabel objek menyimpan referensi yang di-pass by value
3. **String dan Array Java** (disimpulkan). Konsep: String Immutable; StringBuilder; Array Java.
    - String Immutable → StringBuilder: StringBuilder menghindari objek baru per konkatenasi
4. **Inheritance Java** (disimpulkan). Konsep: Pewarisan dengan extends; Keyword super; Method dan Kelas final; Kelas dan Method Abstrak; Polymorphism Java.
    - Pewarisan dengan extends → Keyword super: super memanggil konstruktor dan method parent
    - Pewarisan dengan extends → Method dan Kelas final: final melarang override atau pewarisan
    - Pewarisan dengan extends → Kelas dan Method Abstrak: kelas abstrak wajib diturunkan
    - Pewarisan dengan extends → Polymorphism Java: semua method non-final Java bersifat virtual
5. **Interface Java** (disimpulkan). Konsep: Interface; Multiple Inheritance via Interface.
    - Interface → Multiple Inheritance via Interface: kelas boleh mengimplementasikan banyak interface
6. **Generics Java** (disimpulkan). Konsep: Kelas Generik; Method dan Konstruktor Generik; Type Inference; Bounded Type Parameter.
    - Kelas Generik → Method dan Konstruktor Generik: parameter tipe juga dapat dideklarasikan per method
    - Method dan Konstruktor Generik → Type Inference: compiler menyimpulkan argumen tipe dari pemanggilan
    - Kelas Generik → Bounded Type Parameter: T extends X membatasi tipe yang boleh
7. **Generics Wildcard** (disimpulkan). Konsep: Unbounded Wildcard; Upper Bounded Wildcard; Lower Bounded Wildcard.
    - Unbounded Wildcard → Upper Bounded Wildcard: ? extends T untuk membaca sebagai T
    - Unbounded Wildcard → Lower Bounded Wildcard: ? super T untuk menulis T
8. **Collection dan Stream API** (disimpulkan). Konsep: Collection, List, Set, Queue; Map; Stream API.
    - Collection, List, Set, Queue → Stream API: stream dibuat dari collection untuk operasi deklaratif
9. **Exception Java** (disimpulkan). Konsep: Try, Catch, Finally; Try-with-Resources; Checked dan Unchecked Exception; Chained Exception.
    - Try, Catch, Finally → Try-with-Resources: resource ditutup otomatis tanpa finally manual
    - Checked dan Unchecked Exception → Try, Catch, Finally: checked exception wajib ditangkap atau dideklarasikan
    - Try, Catch, Finally → Chained Exception: exception baru membungkus penyebab aslinya
10. **Assertion** (disimpulkan). Konsep: Pernyataan assert; Internal dan Control-Flow Invariant; Precondition dan Postcondition.
    - Pernyataan assert → Internal dan Control-Flow Invariant: assert memeriksa invariant saat runtime
    - Pernyataan assert → Precondition dan Postcondition: postcondition boleh di-assert, precondition publik tidak
11. **Multithreading Java** (disimpulkan). Konsep: Proses dan Thread; Thread vs Runnable; Sinkronisasi synchronized.
    - Proses dan Thread → Thread vs Runnable: thread dibuat dengan mewarisi Thread atau mengimplementasi Runnable
    - Thread vs Runnable → Sinkronisasi synchronized: thread yang berbagi data perlu sinkronisasi
12. **Reflection** (disimpulkan). Konsep: Class Loader; Objek Class; Field dan Method Reflection; Plugin dengan Reflection.
    - Class Loader → Objek Class: class loader memuat bytecode menjadi objek Class
    - Objek Class → Field dan Method Reflection: anggota kelas diperiksa lewat objek Class
    - Field dan Method Reflection → Plugin dengan Reflection: kelas plugin diinstansiasi dari nama saat runtime
13. **Design Pattern** (disimpulkan). Konsep: Konsep Design Pattern; Katalog GoF; Adapter; Observer.
    - Konsep Design Pattern → Katalog GoF: GoF mengkatalogkan 23 pattern
    - Katalog GoF → Adapter: adapter adalah structural pattern
    - Katalog GoF → Observer: observer adalah behavioral pattern

#### Hubungan antartopik

- **Exception Java → Assertion**
    - Checked dan Unchecked Exception → Pernyataan assert: assert yang gagal melempar AssertionError (unchecked)
- **Template C++ → Collection dan STL**
    - Class Template → Container STL: container STL adalah class template
- **Collection dan STL → Collection dan Stream API**
    - Konsep Collection → Collection, List, Set, Queue: Java Collection Framework mewujudkan konsep collection
- **Generics Java → Collection dan Stream API**
    - Kelas Generik → Collection, List, Set, Queue: semua koleksi Java bersifat generik
    - Kelas Generik → Map: Map<K, V> berparameter dua tipe
- **String dan Array Java → Collection dan Stream API**
    - Array Java → Collection, List, Set, Queue: List menggantikan array berukuran tetap
- **Interface Java → Design Pattern**
    - Interface → Adapter: adapter mengimplementasikan interface target
    - Interface → Observer: observer didefinisikan sebagai interface
- **Prinsip SOLID → Design Pattern**
    - Open-Closed → Konsep Design Pattern: pattern memberi struktur yang terbuka untuk perluasan
- **Siklus Hidup Objek → Exception Handling C++**
    - RAII dan Ownership → Stack Unwinding: destructor dipanggil saat unwinding sehingga sumber daya aman
- **Exception Handling C++ → Exception Java**
    - Throw dan Catch → Try, Catch, Finally: padanan throw-catch C++ di Java
- **Inheritance Java → Generics Java**
    - Pewarisan dengan extends → Bounded Type Parameter: bound memakai hierarki tipe
- **Template C++ → Generics Java**
    - Class Template → Kelas Generik: padanan template C++ di Java
- **Generics Java → Generics Wildcard**
    - Bounded Type Parameter → Upper Bounded Wildcard: wildcard memakai bound yang sama
- **Kelas dan Objek C++ → Inheritance**
    - public, private, protected → Penurunan Kelas C++: mode pewarisan mengubah akses anggota
- **Siklus Hidup Objek → Inheritance**
    - Copy Assignment operator= → Lifecycle Objek dalam Hierarki: cctor dan operator= kelas dasar harus dipanggil turunan
- **Inheritance → Inheritance Java**
    - Konsep Pewarisan → Pewarisan dengan extends: konsep pewarisan diwujudkan dengan extends
- **Virtual dan Polymorphism → Inheritance Java**
    - Static vs Dynamic Binding → Polymorphism Java: Java selalu memakai dynamic binding
    - Pure Virtual dan Kelas Abstrak → Kelas dan Method Abstrak: padanan kelas abstrak C++ di Java
- **Inheritance → Interface Java**
    - Single dan Multiple Inheritance → Multiple Inheritance via Interface: Java mengganti multiple inheritance kelas dengan interface
- **Inheritance Java → Interface Java**
    - Kelas dan Method Abstrak → Interface: interface adalah abstraksi tanpa state
- **Prinsip SOLID → Interface Java**
    - Interface Segregation → Interface: interface kecil sesuai kebutuhan klien
- **Konsep OOP → Kelas dan Objek C++**
    - Kelas → Deklarasi Kelas C++: konsep kelas diwujudkan dengan class C++
- **IF1210: ADT Sederhana → Konsep OOP**
    - Konstruktor dan Selektor → Objek vs ADT: kelas memperluas konsep ADT
- **Paradigma Berorientasi Objek → Konsep OOP**
    - Pendekatan Prosedural vs OO → Objek: Identitas, State, Behavior: objek menggabungkan data dan prosedur
- **IF2150: Class Modeling → Konsep OOP**
    - Class Diagram → Kelas: kelas analisis diimplementasikan sebagai kelas program
- **OOP di Java → Multithreading Java**
    - Passing Referensi Objek → Sinkronisasi synchronized: thread berbagi objek lewat referensi
- **IF2130: Thread → Multithreading Java**
    - Thread → Proses dan Thread: thread OS dipakai oleh thread Java
- **Kelas dan Objek C++ → OOP di Java**
    - Deklarasi Kelas C++ → Kelas dan Konstruktor Java: padanan konsep kelas C++ di Java
- **OOP di Java → Reflection**
    - JVM dan Bytecode → Class Loader: JVM memuat kelas lewat class loader
- **Kelas dan Objek C++ → Siklus Hidup Objek**
    - Deklarasi Kelas C++ → Constructor dan Invariant: constructor menginisialisasi objek kelas
    - Reference Variable → Copy Constructor: copy constructor menerima parameter const reference
- **Inheritance → Prinsip SOLID**
    - Inheritance vs Composition → Liskov Substitution: LSP menguji apakah is-a sah
- **Virtual dan Polymorphism → Prinsip SOLID**
    - Polymorphism → Liskov Substitution: substitusi turunan harus menjaga kontrak polimorfik
- **IF2150: Desain Level Komponen → Prinsip SOLID**
    - Prinsip Desain Komponen → Open-Closed: prinsip desain komponen mencakup OCP, LSP, DIP
- **OOP di Java → String dan Array Java**
    - Kelas dan Konstruktor Java → String Immutable: String adalah kelas Java dengan objek immutable
- **Konsep OOP → Template C++**
    - Kelas → Class Template: class template adalah kelas berparameter tipe
- **Inheritance → Virtual dan Polymorphism**
    - Penurunan Kelas C++ → Virtual Method: virtual hanya bermakna dalam hierarki pewarisan

### IF2221 Strategi Algoritma (Semester 4)

Kode di slide IF2211. Catatan UTS mencakup brute force sampai BFS/DFS (dek 01–14); UAS mulai backtracking (dek 15).

#### UTS

1. **Pengantar Strategi Algoritma** (catatan). Konsep: Persoalan dan Instansiasi; Persoalan Optimasi; Integer Knapsack; Travelling Salesperson Problem; Persoalan Penugasan.
    - Persoalan dan Instansiasi → Persoalan Optimasi: persoalan optimasi mencari solusi terbaik menurut fungsi objektif
    - Persoalan Optimasi → Integer Knapsack: knapsack memaksimalkan profit dengan batas bobot
    - Persoalan Optimasi → Travelling Salesperson Problem: TSP meminimalkan bobot sirkuit Hamilton
    - Persoalan Optimasi → Persoalan Penugasan: penugasan meminimalkan total biaya
2. **Brute Force** (catatan). Konsep: Definisi Brute Force; Exhaustive Search; Teknik Heuristik.
    - Definisi Brute Force → Exhaustive Search: exhaustive search mencoba semua kandidat solusi kombinatorik
    - Exhaustive Search → Teknik Heuristik: heuristik memangkas ruang pencarian tanpa jaminan optimal
3. **Algoritma Greedy** (catatan). Konsep: Elemen Algoritma Greedy; Optimum Lokal dan Bukti Optimalitas; Penukaran Uang; Prim dan Kruskal; Lintasan Terpendek Dijkstra; Kode Huffman.
    - Elemen Algoritma Greedy → Optimum Lokal dan Bukti Optimalitas: tiap langkah mengambil pilihan terbaik saat itu
    - Optimum Lokal dan Bukti Optimalitas → Penukaran Uang: greedy optimal hanya untuk sistem koin tertentu
    - Elemen Algoritma Greedy → Prim dan Kruskal: sisi berbobot minimum dipilih tanpa membentuk sirkuit
    - Elemen Algoritma Greedy → Lintasan Terpendek Dijkstra: simpul dengan jarak sementara terkecil dipilih
    - Elemen Algoritma Greedy → Kode Huffman: dua pohon berfrekuensi terkecil digabung
4. **Divide and Conquer** (catatan). Konsep: Skema Divide, Conquer, Combine; Relasi Rekurens dan Teorema Master; Persoalan MinMaks; Merge Sort; Quick Sort; Perkalian Matriks Strassen; Convex Hull.
    - Skema Divide, Conquer, Combine → Relasi Rekurens dan Teorema Master: waktu D&C dinyatakan T(n) = aT(n/b) + f(n)
    - Skema Divide, Conquer, Combine → Persoalan MinMaks: larik dibagi dua lalu min/maks digabung
    - Skema Divide, Conquer, Combine → Merge Sort: mudah membagi, sulit menggabung
    - Skema Divide, Conquer, Combine → Quick Sort: sulit membagi (partisi), mudah menggabung
    - Relasi Rekurens dan Teorema Master → Perkalian Matriks Strassen: 7 perkalian upamatriks menurunkan kompleksitas ke O(n^2.81)
    - Skema Divide, Conquer, Combine → Convex Hull: titik dibagi oleh garis p1pn lalu hull digabung
5. **Decrease and Conquer** (catatan). Konsep: Decrease by a Constant; Decrease by a Constant Factor; Decrease by a Variable Size; Insertion Sort; Binary Search; Interpolation Search; Median dan Selection Problem.
    - Decrease by a Constant → Insertion Sort: larik n diurutkan dari larik n−1
    - Decrease by a Constant Factor → Binary Search: ruang pencarian dibagi dua tiap langkah
    - Decrease by a Variable Size → Interpolation Search: posisi tebakan bergantung nilai kunci
    - Decrease by a Variable Size → Median dan Selection Problem: partisi mengurangi ukuran secara bervariasi
    - Binary Search → Interpolation Search: interpolation mengganti titik tengah dengan taksiran posisi
6. **BFS dan DFS** (catatan). Konsep: Traversal Graf; Breadth-First Search; Depth-First Search; Graf Dinamis dan Pohon Ruang Status.
    - Traversal Graf → Breadth-First Search: BFS mengunjungi per aras memakai antrean
    - Traversal Graf → Depth-First Search: DFS menelusuri sedalam mungkin memakai stack/rekursi
    - Breadth-First Search → Graf Dinamis dan Pohon Ruang Status: simpul dibangkitkan saat pencarian berjalan
    - Depth-First Search → Graf Dinamis dan Pohon Ruang Status: simpul dibangkitkan saat pencarian berjalan

#### UAS

1. **Backtracking** (disimpulkan). Konsep: Pohon Ruang Solusi; Fungsi Pembatas; Persoalan N-Ratu; Sum of Subsets.
    - Pohon Ruang Solusi → Fungsi Pembatas: simpul yang tidak mengarah ke solusi dimatikan
    - Fungsi Pembatas → Persoalan N-Ratu: ratu yang saling menyerang memicu runut-balik
    - Fungsi Pembatas → Sum of Subsets: jumlah bobot melebihi m memicu runut-balik
2. **Branch and Bound** (disimpulkan). Konsep: Cost Simpul Hidup; B&B vs Backtracking; Permainan 15-Puzzle; TSP dengan Reduced Cost Matrix; TSP dengan Bobot Tur Lengkap; Assignment dan Knapsack dengan B&B.
    - Cost Simpul Hidup → B&B vs Backtracking: simpul-E dipilih menurut cost terkecil, bukan urutan
    - Cost Simpul Hidup → Permainan 15-Puzzle: cost = panjang lintasan + taksiran ubin salah tempat
    - Cost Simpul Hidup → TSP dengan Reduced Cost Matrix: cost = biaya induk + reduksi matriks
    - Cost Simpul Hidup → TSP dengan Bobot Tur Lengkap: cost = setengah jumlah dua sisi terkecil tiap simpul
    - Cost Simpul Hidup → Assignment dan Knapsack dengan B&B: batas bawah dihitung dari penugasan relaksasi
3. **Route Planning** (disimpulkan). Konsep: Blind Search dan IDS; Fungsi Heuristik; Greedy Best-First Search; A* Search; Heuristik Admissible.
    - Fungsi Heuristik → Greedy Best-First Search: f(n) = h(n)
    - Fungsi Heuristik → A* Search: f(n) = g(n) + h(n)
    - A* Search → Heuristik Admissible: A* optimal jika h tidak pernah melebihi biaya sebenarnya
4. **Pencocokan String** (disimpulkan). Konsep: Pattern Matching; Brute Force String Matching; Knuth-Morris-Pratt; Boyer-Moore.
    - Pattern Matching → Brute Force String Matching: pola digeser satu per satu karakter
    - Brute Force String Matching → Knuth-Morris-Pratt: fungsi pinggiran menghindari perbandingan ulang
    - Brute Force String Matching → Boyer-Moore: looking-glass dan character-jump dari kanan
5. **Regular Expression** (disimpulkan). Konsep: Notasi Regex; Metakarakter dan Kuantifier; Character Class dan Boundary; Regex di Java dan Python.
    - Notasi Regex → Metakarakter dan Kuantifier: metakarakter memberi makna khusus pada pola
    - Notasi Regex → Character Class dan Boundary: kelas karakter mencocokkan himpunan karakter
    - Metakarakter dan Kuantifier → Regex di Java dan Python: pustaka bahasa mengeksekusi pola regex
6. **Program Dinamis** (disimpulkan). Konsep: Prinsip Optimalitas; Graf Multitahap; Program Dinamis Maju dan Mundur; Memoisasi; Knapsack dengan Program Dinamis; Penganggaran Modal; TSP dengan Program Dinamis.
    - Prinsip Optimalitas → Graf Multitahap: solusi optimal tahap k+1 dibangun dari tahap k
    - Graf Multitahap → Program Dinamis Maju dan Mundur: relasi rekurens dihitung dari depan atau belakang
    - Prinsip Optimalitas → Memoisasi: submasalah tumpang tindih disimpan agar tidak dihitung ulang
    - Program Dinamis Maju dan Mundur → Knapsack dengan Program Dinamis: tahap = barang, status = kapasitas tersisa
    - Program Dinamis Maju dan Mundur → Penganggaran Modal: tahap = pabrik, status = modal terpakai
    - Program Dinamis Maju dan Mundur → TSP dengan Program Dinamis: f(i, S) = biaya minimum melewati himpunan S
7. **Teori P, NP, dan NPC** (disimpulkan). Konsep: Algoritma Polinomial vs Eksponensial; Tractable dan Intractable; Decidable dan Halting Problem; Algoritma Non-Deterministik; Kelas P dan NP; NP-Complete dan Reduksi.
    - Algoritma Polinomial vs Eksponensial → Tractable dan Intractable: tractable = punya algoritma polinomial
    - Algoritma Non-Deterministik → Kelas P dan NP: NP = diselesaikan algoritma non-deterministik dalam waktu polinomial
    - Tractable dan Intractable → Kelas P dan NP: P = persoalan keputusan yang tractable
    - Decidable dan Halting Problem → Kelas P dan NP: P dan NP hanya memuat persoalan yang decidable
    - Kelas P dan NP → NP-Complete dan Reduksi: NPC = persoalan NP yang menjadi tujuan reduksi semua NP

#### Hubungan antartopik

- **BFS dan DFS → Backtracking**
    - Depth-First Search → Pohon Ruang Solusi: backtracking adalah DFS dengan pemangkasan
- **Pengantar Strategi Algoritma → Backtracking**
    - Integer Knapsack → Sum of Subsets: sum of subsets sekerabat dengan knapsack 0/1
- **IF1210: ADT Stack dan Queue → BFS dan DFS**
    - Queue (FIFO) → Breadth-First Search: BFS memakai antrean
    - Stack (LIFO) → Depth-First Search: DFS memakai stack atau rekursi
- **Brute Force → BFS dan DFS**
    - Exhaustive Search → Graf Dinamis dan Pohon Ruang Status: pencarian solusi menelusuri ruang status
- **Backtracking → Branch and Bound**
    - Fungsi Pembatas → Cost Simpul Hidup: B&B memakai fungsi pembatas berbasis cost
- **BFS dan DFS → Branch and Bound**
    - Breadth-First Search → B&B vs Backtracking: B&B adalah BFS yang diarahkan cost
- **Pengantar Strategi Algoritma → Branch and Bound**
    - Travelling Salesperson Problem → TSP dengan Reduced Cost Matrix: TSP diselesaikan dengan B&B
- **IF1210: Skema Pemrosesan Sekuensial → Brute Force**
    - Pengulangan (Loop) → Definisi Brute Force: brute force adalah traversal semua kandidat
- **Pengantar Strategi Algoritma → Brute Force**
    - Persoalan dan Instansiasi → Definisi Brute Force: brute force memecahkan persoalan secara lempang
- **Divide and Conquer → Decrease and Conquer**
    - Skema Divide, Conquer, Combine → Decrease by a Constant Factor: decrease and conquer hanya menyelesaikan satu upapersoalan
- **IF1220: Deretan dan Relasi Rekurens → Divide and Conquer**
    - Relasi Rekurens → Relasi Rekurens dan Teorema Master: kompleksitas D&C dinyatakan sebagai relasi rekurens
- **Brute Force → Divide and Conquer**
    - Definisi Brute Force → Persoalan MinMaks: D&C dibandingkan dengan solusi brute force
- **Brute Force → Algoritma Greedy**
    - Exhaustive Search → Optimum Lokal dan Bukti Optimalitas: greedy lebih cepat tetapi tidak selalu optimal
- **Pengantar Strategi Algoritma → Algoritma Greedy**
    - Persoalan Optimasi → Elemen Algoritma Greedy: greedy dipakai untuk persoalan optimasi
- **Brute Force → Teori P, NP, dan NPC**
    - Exhaustive Search → Algoritma Polinomial vs Eksponensial: exhaustive search umumnya eksponensial
- **Pengantar Strategi Algoritma → Teori P, NP, dan NPC**
    - Travelling Salesperson Problem → NP-Complete dan Reduksi: TSP keputusan adalah NP-complete
- **IF2224: Mesin Turing → Teori P, NP, dan NPC**
    - Formalisme Mesin Turing → Algoritma Non-Deterministik: kelas kompleksitas didefinisikan dengan mesin Turing
- **Brute Force → Pencocokan String**
    - Definisi Brute Force → Brute Force String Matching: pencocokan naif adalah brute force
- **Divide and Conquer → Program Dinamis**
    - Relasi Rekurens dan Teorema Master → Memoisasi: PD dipakai saat upapersoalan D&C tumpang tindih
- **Algoritma Greedy → Program Dinamis**
    - Optimum Lokal dan Bukti Optimalitas → Prinsip Optimalitas: PD menjamin optimum global lewat semua tahap
- **Pengantar Strategi Algoritma → Program Dinamis**
    - Integer Knapsack → Knapsack dengan Program Dinamis: knapsack diselesaikan dengan PD
    - Travelling Salesperson Problem → TSP dengan Program Dinamis: TSP diselesaikan dengan PD
- **Pencocokan String → Regular Expression**
    - Pattern Matching → Notasi Regex: regex memperluas exact matching ke pola
- **BFS dan DFS → Route Planning**
    - Breadth-First Search → Blind Search dan IDS: BFS, DFS, IDS adalah blind search
- **Branch and Bound → Route Planning**
    - Cost Simpul Hidup → A* Search: f(n) = g(n) + h(n) serupa cost simpul B&B
- **Algoritma Greedy → Route Planning**
    - Lintasan Terpendek Dijkstra → A* Search: A* = UCS/Dijkstra ditambah heuristik

### IF2224 Teori Bahasa Formal dan Otomata (Semester 4)

Catatan UTS mencakup dek 01–07 (sampai ambiguitas); UAS mulai PDA (dek 08). Dek kompilasi tambahan di Materi/ dimasukkan ke UAS dengan fase disimpulkan.

#### UTS

1. **Pengantar Finite Automata** (catatan). Konsep: Alfabet dan String; Bahasa Formal; Finite Automata Informal.
    - Alfabet dan String → Bahasa Formal: bahasa = himpunan string atas alfabet Σ
    - Bahasa Formal → Finite Automata Informal: FA memutuskan keanggotaan string dalam bahasa
2. **DFA dan NFA** (catatan). Konsep: Deterministic Finite Automata; Fungsi Transisi Diperluas; Nondeterministic Finite Automata; Subset Construction NFA ke DFA.
    - Deterministic Finite Automata → Fungsi Transisi Diperluas: δ̂ memproses string, bukan satu simbol
    - Deterministic Finite Automata → Nondeterministic Finite Automata: NFA mengizinkan banyak state tujuan per simbol
    - Nondeterministic Finite Automata → Subset Construction NFA ke DFA: state DFA = himpunan state NFA
3. **Epsilon-NFA** (catatan). Konsep: Transisi Epsilon; Epsilon-Closure (ECLOSE); Konversi Epsilon-NFA ke DFA.
    - Transisi Epsilon → Epsilon-Closure (ECLOSE): ECLOSE mengumpulkan state yang tercapai tanpa input
    - Epsilon-Closure (ECLOSE) → Konversi Epsilon-NFA ke DFA: subset construction dimulai dari ECLOSE
4. **Regular Expression** (catatan). Konsep: Union, Konkatenasi, Kleene Star; Regular Expression; Konversi DFA ke Regex; Konversi Regex ke Epsilon-NFA.
    - Union, Konkatenasi, Kleene Star → Regular Expression: regex dibangun dari tiga operasi bahasa
    - Regular Expression → Konversi DFA ke Regex: R(k)ij dihitung secara induktif atau eliminasi state
    - Regular Expression → Konversi Regex ke Epsilon-NFA: tiap operator regex punya konstruksi epsilon-NFA
5. **Properti Bahasa Reguler** (catatan). Konsep: Pumping Lemma; Sifat Tertutup Bahasa Reguler.
    - Pumping Lemma → Sifat Tertutup Bahasa Reguler: bukti nonreguler dapat memakai lemma atau sifat tertutup
6. **Context-Free Grammar** (catatan). Konsep: Context-Free Grammar G = (V, T, P, S); Derivasi Leftmost dan Rightmost; Bahasa Grammar L(G).
    - Context-Free Grammar G = (V, T, P, S) → Derivasi Leftmost dan Rightmost: produksi diterapkan untuk menurunkan string
    - Derivasi Leftmost dan Rightmost → Bahasa Grammar L(G): L(G) = string terminal yang dapat diturunkan dari S
7. **Parse Tree** (catatan). Konsep: Parse Tree dan Yield; Ekivalensi Inferensi, Derivasi, Pohon.
    - Parse Tree dan Yield → Ekivalensi Inferensi, Derivasi, Pohon: pohon, derivasi, dan inferensi saling dapat dikonversi
8. **Ambiguitas Grammar** (catatan). Konsep: Grammar Ambigu; Eliminasi Ambiguitas E-T-F; Ambiguitas Inheren.
    - Grammar Ambigu → Eliminasi Ambiguitas E-T-F: presedensi dan asosiativitas dikodekan sebagai variabel
    - Grammar Ambigu → Ambiguitas Inheren: sebagian bahasa ambigu di semua grammar

#### UAS

1. **Pushdown Automata** (disimpulkan). Konsep: Pushdown Automata; Instantaneous Description; Final State dan Empty Stack.
    - Pushdown Automata → Instantaneous Description: ID = (state, sisa input, isi stack)
    - Instantaneous Description → Final State dan Empty Stack: string diterima jika barisan ID berakhir di kondisi terima
2. **Ekivalensi PDA dan CFG** (disimpulkan). Konsep: Konversi CFG ke PDA; Konversi PDA ke CFG.
    - Konversi CFG ke PDA → Konversi PDA ke CFG: kedua arah membuktikan PDA dan CFG setara
3. **Properti Bahasa Bebas Konteks** (catatan). Konsep: Eliminasi Simbol Tak Berguna; Eliminasi Produksi Epsilon dan Unit; Chomsky Normal Form; Algoritma CYK; Sifat Tertutup CFL.
    - Eliminasi Simbol Tak Berguna → Chomsky Normal Form: CNF mensyaratkan grammar sudah dibersihkan
    - Eliminasi Produksi Epsilon dan Unit → Chomsky Normal Form: CNF mensyaratkan grammar sudah dibersihkan
    - Chomsky Normal Form → Algoritma CYK: CYK mengisi tabel dengan produksi A → BC dan A → a
4. **Compiler dan Recursive Descent** (catatan). Konsep: Fase Kompilasi; Analisis Leksikal dan Token; Analisis Sintaks; Recursive Descent Parser.
    - Fase Kompilasi → Analisis Leksikal dan Token: scanner memecah teks menjadi token
    - Analisis Leksikal dan Token → Analisis Sintaks: parser memeriksa urutan token
    - Analisis Sintaks → Recursive Descent Parser: satu prosedur per variabel grammar
5. **Top-Down Parsing** (catatan). Konsep: Left Factoring dan Rekursi Kiri; First dan Follow Set; Tabel Parsing LL(1); Algoritma Parsing LL(1).
    - Left Factoring dan Rekursi Kiri → First dan Follow Set: grammar LL(1) harus bebas prefiks bersama
    - First dan Follow Set → Tabel Parsing LL(1): entri tabel ditentukan First dan Follow
    - Tabel Parsing LL(1) → Algoritma Parsing LL(1): parser memilih produksi dari tabel dan stack
6. **Mesin Turing** (disimpulkan). Konsep: Formalisme Mesin Turing; Instantaneous Description TM; Hierarki Kelas Bahasa.
    - Formalisme Mesin Turing → Instantaneous Description TM: ID mencatat isi pita, posisi head, dan state
    - Formalisme Mesin Turing → Hierarki Kelas Bahasa: TM mengenali bahasa recursively enumerable
7. **Undecidability** (disimpulkan). Konsep: Himpunan Terhitung; Pengkodean Program sebagai Bilangan; Bahasa Tak Terputuskan.
    - Himpunan Terhitung → Pengkodean Program sebagai Bilangan: program dan TM dapat dienumerasi
    - Pengkodean Program sebagai Bilangan → Bahasa Tak Terputuskan: diagonalisasi menunjukkan ada bahasa tanpa TM
8. **Kode Antara dan Optimasi** (disimpulkan). Konsep: Notasi Postfix; Triples dan Quadruples; Error Handling dan Recovery; Teknik Optimasi Kode.
    - Notasi Postfix → Triples dan Quadruples: representasi kode antara yang makin eksplisit
    - Triples dan Quadruples → Teknik Optimasi Kode: optimasi dilakukan pada kode antara
9. **Interpreter dan Virtual Machine** (disimpulkan). Konsep: Text dan Tree-Based Interpreter; Virtual Machine.
    - Text dan Tree-Based Interpreter → Virtual Machine: VM menjalankan bytecode, bukan teks atau pohon

#### Hubungan antartopik

- **Parse Tree → Ambiguitas Grammar**
    - Parse Tree dan Yield → Grammar Ambigu: ambigu = ada dua parse tree untuk satu string
- **Pengantar Finite Automata → Context-Free Grammar**
    - Bahasa Formal → Bahasa Grammar L(G): CFL adalah kelas bahasa yang lebih luas dari reguler
- **Context-Free Grammar → Compiler dan Recursive Descent**
    - Context-Free Grammar G = (V, T, P, S) → Analisis Sintaks: sintaks bahasa pemrograman didefinisikan dengan CFG
- **Regular Expression → Compiler dan Recursive Descent**
    - Regular Expression → Analisis Leksikal dan Token: pola token ditulis sebagai regex
- **IF1220: Induksi Matematika → DFA dan NFA**
    - Induksi Sederhana → Fungsi Transisi Diperluas: sifat δ̂ dibuktikan dengan induksi panjang string
- **Pengantar Finite Automata → DFA dan NFA**
    - Finite Automata Informal → Deterministic Finite Automata: DFA memformalkan FA sebagai 5-tuple
- **Context-Free Grammar → Ekivalensi PDA dan CFG**
    - Derivasi Leftmost dan Rightmost → Konversi CFG ke PDA: PDA mensimulasikan derivasi leftmost
- **Pushdown Automata → Ekivalensi PDA dan CFG**
    - Final State dan Empty Stack → Konversi CFG ke PDA: PDA hasil konversi menerima dengan empty stack
- **DFA dan NFA → Epsilon-NFA**
    - Nondeterministic Finite Automata → Transisi Epsilon: epsilon-NFA menambah transisi tanpa input
    - Subset Construction NFA ke DFA → Konversi Epsilon-NFA ke DFA: konversi memakai subset construction dengan ECLOSE
- **Compiler dan Recursive Descent → Interpreter dan Virtual Machine**
    - Fase Kompilasi → Text dan Tree-Based Interpreter: interpreter berbagi front end dengan compiler
- **Compiler dan Recursive Descent → Kode Antara dan Optimasi**
    - Fase Kompilasi → Notasi Postfix: kode antara adalah fase setelah analisis
    - Fase Kompilasi → Error Handling dan Recovery: kesalahan dideteksi dan dipulihkan di tiap fase
- **Pushdown Automata → Mesin Turing**
    - Pushdown Automata → Formalisme Mesin Turing: TM mengganti stack dengan pita tak terbatas
- **Context-Free Grammar → Parse Tree**
    - Derivasi Leftmost dan Rightmost → Parse Tree dan Yield: parse tree menggambarkan derivasi
- **Context-Free Grammar → Pushdown Automata**
    - Context-Free Grammar G = (V, T, P, S) → Pushdown Automata: PDA adalah mesin untuk bahasa CFG
- **DFA dan NFA → Pushdown Automata**
    - Nondeterministic Finite Automata → Pushdown Automata: PDA = epsilon-NFA ditambah stack
- **IF1220: Aljabar Boolean → Pengantar Finite Automata**
    - Fungsi Boolean → Finite Automata Informal: rangkaian sekuensial dimodelkan sebagai automata
- **Context-Free Grammar → Properti Bahasa Bebas Konteks**
    - Context-Free Grammar G = (V, T, P, S) → Eliminasi Simbol Tak Berguna: pembersihan grammar mempertahankan L(G)
- **Parse Tree → Properti Bahasa Bebas Konteks**
    - Parse Tree dan Yield → Algoritma CYK: CYK membangun parse tree dari bawah
- **Properti Bahasa Reguler → Properti Bahasa Bebas Konteks**
    - Sifat Tertutup Bahasa Reguler → Sifat Tertutup CFL: sifat tertutup CFL dibandingkan dengan reguler
- **DFA dan NFA → Properti Bahasa Reguler**
    - Deterministic Finite Automata → Pumping Lemma: lemma memakai banyak state DFA sebagai n
    - Subset Construction NFA ke DFA → Sifat Tertutup Bahasa Reguler: tertutup dibuktikan dengan konstruksi automata
- **IF2221: Regular Expression → Regular Expression**
    - Notasi Regex → Regular Expression: regex praktis berdasar regex formal
- **DFA dan NFA → Regular Expression**
    - Deterministic Finite Automata → Konversi DFA ke Regex: regex dibangun dari jalur di DFA
- **Epsilon-NFA → Regular Expression**
    - Transisi Epsilon → Konversi Regex ke Epsilon-NFA: konstruksi regex memakai transisi epsilon
- **Pengantar Finite Automata → Regular Expression**
    - Bahasa Formal → Union, Konkatenasi, Kleene Star: operasi didefinisikan pada himpunan string
- **Ambiguitas Grammar → Top-Down Parsing**
    - Eliminasi Ambiguitas E-T-F → Left Factoring dan Rekursi Kiri: parser prediktif butuh grammar tak ambigu
- **Compiler dan Recursive Descent → Top-Down Parsing**
    - Recursive Descent Parser → Algoritma Parsing LL(1): LL(1) adalah recursive descent tanpa backtracking
- **Pushdown Automata → Top-Down Parsing**
    - Pushdown Automata → Algoritma Parsing LL(1): parser LL(1) bekerja seperti PDA dengan tabel
- **IF2221: Teori P, NP, dan NPC → Undecidability**
    - Decidable dan Halting Problem → Bahasa Tak Terputuskan: halting problem sebagai contoh undecidable
- **Mesin Turing → Undecidability**
    - Formalisme Mesin Turing → Bahasa Tak Terputuskan: bahasa tak terputuskan didefinisikan terhadap TM

## Sistem Komputer dan Jaringan

### IF2130 Sistem Operasi (Semester 3)

Materi/ hanya memuat dua dek pengantar; topik UTS diambil dari Catatan/ dan Rangkuman UTS. Tidak ada sumber untuk topik UAS, sehingga UAS belum punya topik (aturan T6).

#### UTS

1. **Pendahuluan Sistem Operasi** (catatan). Konsep: Definisi dan Peran Sistem Operasi; Organisasi Sistem Komputer; Interrupt dan Interrupt Vector; Hierarki Penyimpanan; Struktur I/O dan DMA; Multiprosesor, Multicore, NUMA; Dual-Mode dan Timer; Manajemen Sumber Daya.
    - Organisasi Sistem Komputer → Interrupt dan Interrupt Vector: perangkat memberi tahu CPU lewat interrupt
    - Interrupt dan Interrupt Vector → Struktur I/O dan DMA: DMA memberi satu interrupt per blok, bukan per byte
    - Organisasi Sistem Komputer → Hierarki Penyimpanan: CPU hanya mengeksekusi dari memori utama
    - Organisasi Sistem Komputer → Multiprosesor, Multicore, NUMA: multiprosesor menambah CPU yang berbagi memori
    - Interrupt dan Interrupt Vector → Dual-Mode dan Timer: trap memindahkan CPU ke kernel mode
    - Definisi dan Peran Sistem Operasi → Manajemen Sumber Daya: OS sebagai pengalokasi sumber daya
2. **Struktur Sistem Operasi** (catatan). Konsep: Layanan Sistem Operasi; System Call; API dan Tipe System Call; Monolitik, Layered, Microkernel, Modul.
    - Layanan Sistem Operasi → System Call: layanan OS diakses program lewat system call
    - System Call → API dan Tipe System Call: API membungkus system call untuk programmer
    - Layanan Sistem Operasi → Monolitik, Layered, Microkernel, Modul: struktur menentukan letak layanan di kernel atau user space
3. **Proses dan IPC** (catatan). Konsep: Proses dan State Proses; Process Control Block; Scheduling Queue; Context Switch; Penciptaan dan Terminasi Proses; Shared Memory dan Message Passing.
    - Proses dan State Proses → Process Control Block: PCB menyimpan state dan konteks proses
    - Proses dan State Proses → Scheduling Queue: proses berpindah antrean sesuai state
    - Process Control Block → Context Switch: konteks disimpan dan dimuat dari PCB
    - Proses dan State Proses → Penciptaan dan Terminasi Proses: fork membuat proses anak dengan PCB baru
    - Penciptaan dan Terminasi Proses → Shared Memory dan Message Passing: proses yang terpisah berkomunikasi lewat IPC
4. **Thread** (catatan). Konsep: Thread; Multicore Programming; Model Pemetaan Multithreading; Thread Library; Implicit Threading.
    - Thread → Multicore Programming: thread memungkinkan paralelisme di banyak core
    - Thread → Model Pemetaan Multithreading: model memetakan user thread ke kernel thread
    - Model Pemetaan Multithreading → Thread Library: library memakai salah satu model pemetaan
    - Thread Library → Implicit Threading: thread pool dan fork-join menyembunyikan pembuatan thread
5. **Penjadwalan CPU** (catatan). Konsep: Kriteria Penjadwalan; First-Come, First-Served; Shortest-Job-First; Round-Robin; Priority Scheduling; Multilevel Feedback Queue; Penjadwalan Multiprosesor dan Real-Time.
    - Kriteria Penjadwalan → First-Come, First-Served: algoritma dibandingkan lewat waiting dan turnaround time
    - Kriteria Penjadwalan → Shortest-Job-First: SJF optimal untuk rata-rata waiting time
    - First-Come, First-Served → Round-Robin: RR = FCFS dengan time quantum dan preemption
    - Shortest-Job-First → Priority Scheduling: SJF adalah priority scheduling dengan prioritas = burst
    - Round-Robin → Multilevel Feedback Queue: antrean berlapis dengan quantum berbeda
    - Priority Scheduling → Multilevel Feedback Queue: antrean disusun menurut prioritas

#### Hubungan antartopik

- **Pendahuluan Sistem Operasi → Penjadwalan CPU**
    - Multiprosesor, Multicore, NUMA → Penjadwalan Multiprosesor dan Real-Time: load balancing dan afinitas antarprosesor
- **Proses dan IPC → Penjadwalan CPU**
    - Scheduling Queue → Kriteria Penjadwalan: scheduler memilih proses dari ready queue
- **Thread → Penjadwalan CPU**
    - Thread → Penjadwalan Multiprosesor dan Real-Time: penjadwalan thread dan multiprosesor
- **Pendahuluan Sistem Operasi → Proses dan IPC**
    - Manajemen Sumber Daya → Proses dan State Proses: proses adalah unit kerja yang dikelola OS
    - Interrupt dan Interrupt Vector → Context Switch: interrupt timer memicu context switch
- **Pendahuluan Sistem Operasi → Struktur Sistem Operasi**
    - Dual-Mode dan Timer → System Call: system call berpindah dari user ke kernel mode
- **Proses dan IPC → Thread**
    - Proses dan State Proses → Thread: thread adalah unit eksekusi di dalam proses

### IF2230 Jaringan Komputer (Semester 4)

Catatan UTS mencakup pendahuluan sampai network layer (dek 01–06); traceability UAS mencakup transport sampai keamanan (dek 07–11).

#### UTS

1. **Pengantar Jaringan Komputer** (catatan). Konsep: Node dan Link; LAN, MAN, WAN; Circuit vs Packet Switching; Bandwidth, Latency, RTT.
    - Node dan Link → LAN, MAN, WAN: jaringan diklasifikasikan menurut cakupan link
    - Node dan Link → Circuit vs Packet Switching: data dikirim lewat link bersama sebagai paket
    - Circuit vs Packet Switching → Bandwidth, Latency, RTT: antrean paket menambah delay
2. **Layer dan Protokol** (catatan). Konsep: Layering; Protokol; Model OSI 7 Lapis; Internet Protocol Suite; Enkapsulasi dan Demultiplexing.
    - Layering → Protokol: tiap lapis menyediakan layanan lewat protokol
    - Layering → Model OSI 7 Lapis: OSI membagi fungsi jaringan menjadi tujuh lapis
    - Model OSI 7 Lapis → Internet Protocol Suite: Internet memakai suite empat lapis yang lebih sederhana
    - Protokol → Enkapsulasi dan Demultiplexing: header tiap lapis membungkus data lapis atas
3. **Physical Layer** (catatan). Konsep: Data dan Sinyal; Sinyal Analog dan Digital; Bandwidth dan Kapasitas Kanal; Line Coding; Media Transmisi.
    - Data dan Sinyal → Sinyal Analog dan Digital: data dikirim sebagai sinyal analog atau digital
    - Sinyal Analog dan Digital → Bandwidth dan Kapasitas Kanal: Nyquist dan Shannon membatasi laju bit
    - Sinyal Analog dan Digital → Line Coding: bit dipetakan ke level sinyal
    - Data dan Sinyal → Media Transmisi: sinyal merambat lewat media kabel atau nirkabel
4. **Data Link Layer** (catatan). Konsep: Framing; Deteksi Error dan CRC; Stop-and-Wait dan Sliding Window; Akses Media dan Ethernet.
    - Framing → Deteksi Error dan CRC: checksum/CRC dihitung per frame
    - Deteksi Error dan CRC → Stop-and-Wait dan Sliding Window: frame rusak dikirim ulang lewat ACK dan timeout
    - Framing → Akses Media dan Ethernet: Ethernet mengatur pengiriman frame di media bersama
5. **Bridging dan Switching** (catatan). Konsep: Hub dan Bridge; Self-Learning Bridge; Spanning Tree Algorithm; Virtual LAN; Ethernet Switch.
    - Hub dan Bridge → Self-Learning Bridge: bridge mempelajari port dari alamat sumber
    - Self-Learning Bridge → Spanning Tree Algorithm: loop antarbridge dicegah dengan spanning tree
    - Hub dan Bridge → Ethernet Switch: switch = bridge multiport berkecepatan tinggi
    - Ethernet Switch → Virtual LAN: VLAN membagi switch menjadi beberapa broadcast domain
6. **Network Layer IP** (catatan). Konsep: Model Layanan IP Best-Effort; Alamat IP Network dan Host; Classful Addressing; CIDR dan Subnetting; DHCP dan ARP.
    - Model Layanan IP Best-Effort → Alamat IP Network dan Host: datagram diantar berdasarkan alamat IP tujuan
    - Alamat IP Network dan Host → Classful Addressing: bagian network ditentukan oleh kelas alamat
    - Classful Addressing → CIDR dan Subnetting: CIDR mengganti kelas dengan prefiks sembarang
    - Alamat IP Network dan Host → DHCP dan ARP: host memperoleh IP lewat DHCP dan memetakan IP ke MAC lewat ARP
7. **Routing** (catatan). Konsep: Persoalan Routing; Distance Vector; Count-to-Infinity; Link State; Shortest Path Routing Dijkstra.
    - Persoalan Routing → Distance Vector: router bertukar tabel jarak dengan tetangga
    - Distance Vector → Count-to-Infinity: kabar buruk merambat lambat
    - Persoalan Routing → Link State: topologi lengkap disebarkan ke semua router
    - Link State → Shortest Path Routing Dijkstra: tiap router menjalankan Dijkstra

#### UAS

1. **Transport Layer** (catatan). Konsep: Port, Socket, Demultiplexing; UDP; TCP Reliable Byte Stream; Three-Way Handshake dan Teardown; Sequence dan Cumulative ACK; Sliding Window Flow Control; Estimasi RTT Adaptif; RTP untuk Multimedia.
    - Port, Socket, Demultiplexing → UDP: UDP hanya menambah port dan checksum
    - Port, Socket, Demultiplexing → TCP Reliable Byte Stream: koneksi TCP diidentifikasi empat tuple
    - TCP Reliable Byte Stream → Three-Way Handshake dan Teardown: koneksi dibuka dengan SYN, SYN-ACK, ACK
    - TCP Reliable Byte Stream → Sequence dan Cumulative ACK: byte diberi nomor urut dan dikonfirmasi kumulatif
    - Sequence dan Cumulative ACK → Sliding Window Flow Control: advertised window membatasi byte yang belum di-ACK
    - Sequence dan Cumulative ACK → Estimasi RTT Adaptif: timeout dihitung dari RTT sampel ACK
    - UDP → RTP untuk Multimedia: RTP berjalan di atas UDP
2. **Congestion Control** (catatan). Konsep: Alokasi Sumber Daya; FIFO dan Fair Queuing; AIMD; Slow Start; Fast Retransmit dan Recovery; QoS IntServ dan DiffServ.
    - Alokasi Sumber Daya → FIFO dan Fair Queuing: disiplin antrean menentukan paket yang dilayani
    - Alokasi Sumber Daya → AIMD: pengirim menyesuaikan congestion window
    - AIMD → Slow Start: cwnd tumbuh eksponensial sebelum fase AIMD
    - AIMD → Fast Retransmit dan Recovery: tiga duplicate ACK memicu pengiriman ulang tanpa timeout
    - FIFO dan Fair Queuing → QoS IntServ dan DiffServ: QoS memberi perlakuan antrean berbeda per kelas trafik
3. **Application Layer** (catatan). Konsep: Proses dan Socket API; DNS; HTTP Persistent dan Non-Persistent; Web Cache; SMTP, POP3, IMAP; CDN dan P2P.
    - Proses dan Socket API → DNS: aplikasi meminta resolusi nama sebelum membuka koneksi
    - Proses dan Socket API → HTTP Persistent dan Non-Persistent: HTTP berjalan di atas socket
    - HTTP Persistent dan Non-Persistent → Web Cache: cache menyimpan respons HTTP dekat klien
    - Proses dan Socket API → SMTP, POP3, IMAP: protokol email adalah protokol aplikasi di atas TCP
    - DNS → CDN dan P2P: CDN mengarahkan klien ke server terdekat lewat DNS
4. **Wireless Network** (catatan). Konsep: Karakteristik Link Nirkabel; IEEE 802.11; CSMA/CA dan RTS/CTS; Hidden Terminal.
    - Karakteristik Link Nirkabel → IEEE 802.11: 802.11 dirancang untuk link nirkabel yang lossy
    - IEEE 802.11 → CSMA/CA dan RTS/CTS: 802.11 menghindari tabrakan karena tidak dapat mendeteksinya
    - Hidden Terminal → CSMA/CA dan RTS/CTS: RTS/CTS mengatasi hidden terminal
5. **Network Security** (catatan). Konsep: Confidentiality, Integrity, Availability; Enkripsi Simetris dan Asimetris; Sertifikat, CA, dan TLS; Serangan IP dan ICMP; SYN Flood dan Session Hijack; Denial of Service dan DDoS; Firewall dan NAT.
    - Confidentiality, Integrity, Availability → Enkripsi Simetris dan Asimetris: enkripsi menjaga kerahasiaan dan integritas
    - Enkripsi Simetris dan Asimetris → Sertifikat, CA, dan TLS: CA mengikat kunci publik ke identitas
    - Confidentiality, Integrity, Availability → Denial of Service dan DDoS: DoS menyerang availability
    - Serangan IP dan ICMP → Firewall dan NAT: filtering menahan paket berbahaya
    - SYN Flood dan Session Hijack → Denial of Service dan DDoS: SYN flood adalah bentuk DoS

#### Hubungan antartopik

- **Transport Layer → Application Layer**
    - Port, Socket, Demultiplexing → Proses dan Socket API: aplikasi memakai socket untuk mengakses transport
    - TCP Reliable Byte Stream → HTTP Persistent dan Non-Persistent: HTTP memakai koneksi TCP
    - UDP → DNS: DNS memakai UDP port 53
- **Transport Layer → Congestion Control**
    - Sliding Window Flow Control → AIMD: cwnd membatasi window bersama advertised window
    - Sequence dan Cumulative ACK → Fast Retransmit dan Recovery: duplicate ACK berasal dari ACK kumulatif
- **Layer dan Protokol → Data Link Layer**
    - Enkapsulasi dan Demultiplexing → Framing: frame membungkus paket lapis network
- **Physical Layer → Data Link Layer**
    - Line Coding → Framing: batas frame ditandai di aliran bit
- **IF2221: Algoritma Greedy → Bridging dan Switching**
    - Prim dan Kruskal → Spanning Tree Algorithm: spanning tree protocol membangun pohon rentang
- **Data Link Layer → Bridging dan Switching**
    - Akses Media dan Ethernet → Hub dan Bridge: bridge menghubungkan segmen LAN
- **Pengantar Jaringan Komputer → Layer dan Protokol**
    - Circuit vs Packet Switching → Layering: layering membagi fungsi pengiriman paket
- **Layer dan Protokol → Network Layer IP**
    - Internet Protocol Suite → Model Layanan IP Best-Effort: IP adalah lapis network Internet
- **Network Layer IP → Network Security**
    - Model Layanan IP Best-Effort → Serangan IP dan ICMP: IP tidak mengautentikasi alamat sumber
    - CIDR dan Subnetting → Firewall dan NAT: NAT menerjemahkan alamat privat ke publik
- **Transport Layer → Network Security**
    - Three-Way Handshake dan Teardown → SYN Flood dan Session Hijack: SYN flood mengeksploitasi handshake
- **Layer dan Protokol → Physical Layer**
    - Model OSI 7 Lapis → Data dan Sinyal: physical layer adalah lapis pertama
- **IF2221: Algoritma Greedy → Routing**
    - Lintasan Terpendek Dijkstra → Shortest Path Routing Dijkstra: link-state routing menjalankan Dijkstra
- **Bridging dan Switching → Routing**
    - Spanning Tree Algorithm → Persoalan Routing: routing memilih jalur antarjaringan, bukan antarsegmen
- **Network Layer IP → Routing**
    - CIDR dan Subnetting → Persoalan Routing: tabel routing berisi prefiks CIDR
- **Data Link Layer → Transport Layer**
    - Stop-and-Wait dan Sliding Window → Sliding Window Flow Control: sliding window diterapkan end-to-end
- **Network Layer IP → Transport Layer**
    - Model Layanan IP Best-Effort → Port, Socket, Demultiplexing: transport menambah layanan end-to-end di atas IP
- **Pengantar Jaringan Komputer → Transport Layer**
    - Bandwidth, Latency, RTT → Estimasi RTT Adaptif: RTT menentukan timeout retransmisi
- **Congestion Control → Wireless Network**
    - AIMD → Karakteristik Link Nirkabel: loss nirkabel disalahartikan TCP sebagai kongesti
- **Data Link Layer → Wireless Network**
    - Akses Media dan Ethernet → CSMA/CA dan RTS/CTS: CSMA/CA adalah varian CSMA untuk nirkabel

### IF3130 Sistem Paralel dan Terdistribusi (Semester 5)

Catatan UTS (LaTeX, belum Horus) baru mencakup dek 01. Dek 02–09 (komputasi paralel) berada sebelum catatan UAS (dek 10), sehingga fasenya disimpulkan UTS.

#### UTS

1. **Konsep Komputasi Paralel** (catatan). Konsep: Tren Prosesor dan Multicore; Komputer Paralel; Speedup dan Efisiensi; Hukum Amdahl.
    - Tren Prosesor dan Multicore → Komputer Paralel: batas frekuensi membuat kinerja dicari lewat banyak core
    - Komputer Paralel → Speedup dan Efisiensi: S = Tserial/Tparalel, E = S/p
    - Speedup dan Efisiensi → Hukum Amdahl: bagian serial membatasi speedup maksimum
2. **Parallel Hardware dan Software** (disimpulkan). Konsep: Instruction-Level Parallelism; Pipelining; Multiple Issue dan Speculation; Taksonomi Flynn SIMD dan MIMD; Shared vs Distributed Memory; Cache Coherence.
    - Instruction-Level Parallelism → Pipelining: pipelining tumpang tindih tahap instruksi
    - Instruction-Level Parallelism → Multiple Issue dan Speculation: beberapa instruksi dikeluarkan per siklus
    - Taksonomi Flynn SIMD dan MIMD → Shared vs Distributed Memory: sistem MIMD dibedakan menurut organisasi memori
    - Shared vs Distributed Memory → Cache Coherence: cache pribadi atas memori bersama harus koheren
3. **Distributed Memory (MPI)** (disimpulkan). Konsep: Single Program Multiple Data; Rank dan Communicator; MPI_Send dan MPI_Recv; Komunikasi Kolektif.
    - Single Program Multiple Data → Rank dan Communicator: proses bercabang menurut rank
    - Rank dan Communicator → MPI_Send dan MPI_Recv: pesan dialamatkan ke rank dalam communicator
    - MPI_Send dan MPI_Recv → Komunikasi Kolektif: reduce dan broadcast menggantikan banyak send/recv
4. **Shared Memory dengan OpenMP** (disimpulkan). Konsep: Pragma dan Clause; Model Fork-Join; Parallel For dan Scheduling; Reduction Clause; Single, Sections, Task.
    - Pragma dan Clause → Model Fork-Join: pragma parallel membentuk tim thread
    - Model Fork-Join → Parallel For dan Scheduling: iterasi loop dibagi ke tim thread
    - Parallel For dan Scheduling → Reduction Clause: hasil parsial tiap thread digabung
    - Model Fork-Join → Single, Sections, Task: bentuk kerja selain loop
5. **Hybrid MPI dan OpenMP** (disimpulkan). Konsep: MPI Antarnode, OpenMP Antarthread; Level Thread Safety MPI.
    - MPI Antarnode, OpenMP Antarthread → Level Thread Safety MPI: level MPI_THREAD_* menentukan thread mana yang boleh memanggil MPI
6. **Pthreads dan Sinkronisasi** (disimpulkan). Konsep: POSIX Threads; Critical Section dan Race Condition; Busy-Waiting; Mutex; Semaphore; Barrier.
    - POSIX Threads → Critical Section dan Race Condition: thread berbagi variabel global
    - Critical Section dan Race Condition → Busy-Waiting: flag dicek berulang sebelum masuk
    - Critical Section dan Race Condition → Mutex: mutex menjamin satu thread di critical section
    - Mutex → Semaphore: semaphore memperumum mutex dengan hitungan
    - Semaphore → Barrier: barrier menahan thread sampai semua tiba
7. **Vectorization** (disimpulkan). Konsep: Unit Vektor SIMD; Auto-Vectorization; Loop-Carried Dependency; Hint omp simd.
    - Unit Vektor SIMD → Auto-Vectorization: compiler memetakan loop ke instruksi vektor
    - Loop-Carried Dependency → Auto-Vectorization: ketergantungan antariterasi menggagalkan vektorisasi
    - Auto-Vectorization → Hint omp simd: programmer menjamin loop aman divektorkan
8. **Arsitektur GPU** (disimpulkan). Konsep: GPGPU; Desain Throughput vs Latency; Streaming Multiprocessor; Model Host dan Device.
    - Desain Throughput vs Latency → GPGPU: GPU mengorbankan latency demi throughput masif
    - GPGPU → Streaming Multiprocessor: GPU tersusun atas banyak SM
    - GPGPU → Model Host dan Device: CPU host mengirim data dan kernel ke GPU device
9. **Pemrograman CUDA** (disimpulkan). Konsep: Kernel dan Kernel Launch; Grid, Block, Thread; Hierarki Memori CUDA; Tiling dengan Shared Memory; Warp dan Control Divergence; Atomic dan Histogram; Konvolusi Paralel; Reduction dan Prefix Scan.
    - Kernel dan Kernel Launch → Grid, Block, Thread: launch menentukan dimensi grid dan block
    - Grid, Block, Thread → Hierarki Memori CUDA: tiap level punya ruang memori sendiri
    - Hierarki Memori CUDA → Tiling dengan Shared Memory: tile dimuat ke shared memory untuk dipakai ulang
    - Grid, Block, Thread → Warp dan Control Divergence: 32 thread satu warp mengeksekusi instruksi yang sama
    - Hierarki Memori CUDA → Atomic dan Histogram: update bersama memakai operasi atomic
    - Tiling dengan Shared Memory → Konvolusi Paralel: tile input dengan halo memangkas akses global
    - Warp dan Control Divergence → Reduction dan Prefix Scan: pola indeks reduksi dipilih untuk mengurangi divergence

#### UAS

1. **Pengantar Sistem Terdistribusi** ✓ (catatan). Konsep: Definisi Sistem Terdistribusi; Performance dan Availability; Service Level Agreement.
    - Definisi Sistem Terdistribusi → Performance dan Availability: komponen tersebar dipakai untuk kinerja dan ketersediaan
    - Performance dan Availability → Service Level Agreement: SLA menetapkan target availability yang harus dijamin
2. **Model Sistem Terdistribusi** ✓ (catatan). Konsep: Model Kegagalan Node; Model Link Komunikasi; Sinkron, Asinkron, Partial Synchrony; Safety dan Liveness.
    - Model Kegagalan Node → Safety dan Liveness: kebenaran dinyatakan terhadap asumsi kegagalan
    - Model Link Komunikasi → Safety dan Liveness: kebenaran bergantung pada asumsi link
    - Sinkron, Asinkron, Partial Synchrony → Safety dan Liveness: liveness bergantung pada asumsi waktu
3. **Arsitektur Sistem Terdistribusi** ✓ (catatan). Konsep: Gaya Arsitektur; Centralized dan Application Layering; Multi-Tiered Architecture; Service-Based Architecture.
    - Gaya Arsitektur → Centralized dan Application Layering: arsitektur terpusat dibagi menjadi lapisan aplikasi
    - Centralized dan Application Layering → Multi-Tiered Architecture: lapisan didistribusikan ke beberapa mesin
    - Gaya Arsitektur → Service-Based Architecture: sistem dipecah menjadi layanan independen
4. **Komunikasi dan RPC** ✓ (catatan). Konsep: Komunikasi Transien dan Persisten; Komunikasi Sinkron dan Asinkron; Message Queue dan Broker; Remote Procedure Call; Parameter Passing dan Marshalling.
    - Komunikasi Transien dan Persisten → Message Queue dan Broker: message queue adalah komunikasi persisten asinkron
    - Komunikasi Sinkron dan Asinkron → Remote Procedure Call: RPC klasik memblok pemanggil sampai hasil tiba
    - Remote Procedure Call → Parameter Passing dan Marshalling: parameter dikemas ke pesan oleh stub
5. **Naming** ✓ (catatan). Konsep: Nama, Alamat, Identifier; Name Space dan Context; Resolusi Nama; Distributed Hash Table.
    - Nama, Alamat, Identifier → Name Space dan Context: nama diorganisasi dalam name space
    - Name Space dan Context → Resolusi Nama: resolusi menelusuri name space sampai alamat
    - Nama, Alamat, Identifier → Distributed Hash Table: identifier datar dipetakan ke node lewat hash
6. **Sinkronisasi Clock** ✓ (catatan). Konsep: Physical Clock dan Drift; Algoritma Cristian; Algoritma Berkeley; Network Time Protocol; Logical Clock Lamport; Vector Clock.
    - Physical Clock dan Drift → Algoritma Cristian: klien mengoreksi drift dengan waktu server dan RTT
    - Physical Clock dan Drift → Algoritma Berkeley: server merata-ratakan clock semua mesin
    - Algoritma Cristian → Network Time Protocol: NTP memperluas estimasi offset ke hierarki server
    - Logical Clock Lamport → Vector Clock: vector clock menangkap kausalitas penuh
7. **Distributed File System** ✓ (catatan). Konsep: Abstraksi File System; Flat File dan Directory Service; Network File System; Andrew File System; Google File System.
    - Abstraksi File System → Flat File dan Directory Service: layanan file dipisah menjadi flat file dan direktori
    - Flat File dan Directory Service → Network File System: NFS mengakses file remote per operasi
    - Flat File dan Directory Service → Andrew File System: AFS menyalin seluruh file ke cache klien
    - Flat File dan Directory Service → Google File System: GFS memisahkan master metadata dan chunkserver
8. **Fault Tolerance dan Replikasi** ✓ (catatan). Konsep: Dependability; Failure Model dan Deteksi; Redundansi dan Failure Masking; Replikasi Sinkron dan Asinkron; Primary/Backup; Masalah Konsensus.
    - Dependability → Failure Model dan Deteksi: sistem andal didefinisikan terhadap jenis kegagalan
    - Failure Model dan Deteksi → Redundansi dan Failure Masking: kegagalan ditutupi dengan redundansi
    - Redundansi dan Failure Masking → Replikasi Sinkron dan Asinkron: replikasi adalah redundansi data/proses
    - Replikasi Sinkron dan Asinkron → Primary/Backup: satu primary meneruskan perubahan ke backup
    - Replikasi Sinkron dan Asinkron → Masalah Konsensus: replika harus sepakat urutan operasi
9. **Paxos** ✓ (catatan). Konsep: FLP Impossibility; Proposer, Acceptor, Learner; Prepare/Promise dan Accept/Accepted; Safety Paxos.
    - FLP Impossibility → Safety Paxos: Paxos menjamin safety, liveness tidak dijamin
    - Proposer, Acceptor, Learner → Prepare/Promise dan Accept/Accepted: proposer menjalankan dua fase ke mayoritas acceptor
    - Prepare/Promise dan Accept/Accepted → Safety Paxos: mayoritas yang beririsan menjaga nilai terpilih
10. **Raft** ✓ (catatan). Konsep: Server State dan Term; Leader Election; Log Replication AppendEntries; Log Matching Property; Leader Completeness.
    - Server State dan Term → Leader Election: follower menjadi candidate saat timeout term
    - Leader Election → Log Replication AppendEntries: leader mereplikasi entri log ke follower
    - Log Replication AppendEntries → Log Matching Property: consistency check menjaga log identik sampai indeks sama
    - Leader Election → Leader Completeness: hanya candidate dengan log terbaru yang menang

#### Hubungan antartopik

- **IF2150: Desain Arsitektur → Arsitektur Sistem Terdistribusi**
    - Keputusan Desain Arsitektur → Gaya Arsitektur: gaya arsitektur diterapkan pada sistem tersebar
- **Pengantar Sistem Terdistribusi → Arsitektur Sistem Terdistribusi**
    - Definisi Sistem Terdistribusi → Gaya Arsitektur: arsitektur menyusun komponen tersebar
- **IF2123: Matriks dan Matriks Eselon → Pemrograman CUDA**
    - Operasi dan Perkalian Matriks → Tiling dengan Shared Memory: perkalian matriks adalah contoh utama tiling
- **Arsitektur GPU → Pemrograman CUDA**
    - Model Host dan Device → Kernel dan Kernel Launch: kernel dijalankan device atas perintah host
- **Shared Memory dengan OpenMP → Pemrograman CUDA**
    - Reduction Clause → Reduction dan Prefix Scan: pola reduksi yang sama di GPU
- **Vectorization → Pemrograman CUDA**
    - Unit Vektor SIMD → Warp dan Control Divergence: warp berperilaku seperti unit SIMD
- **Komunikasi dan RPC → Distributed File System**
    - Remote Procedure Call → Network File System: NFS dibangun di atas RPC
- **IF2130: Proses dan IPC → Distributed Memory (MPI)**
    - Shared Memory dan Message Passing → MPI_Send dan MPI_Recv: message passing antarproses
- **Parallel Hardware dan Software → Distributed Memory (MPI)**
    - Shared vs Distributed Memory → Single Program Multiple Data: MPI untuk sistem distributed memory
- **Model Sistem Terdistribusi → Fault Tolerance dan Replikasi**
    - Model Kegagalan Node → Failure Model dan Deteksi: jenis kegagalan menentukan teknik toleransi
- **Parallel Hardware dan Software → Arsitektur GPU**
    - Taksonomi Flynn SIMD dan MIMD → Desain Throughput vs Latency: GPU memakai model SIMT
- **Distributed Memory (MPI) → Hybrid MPI dan OpenMP**
    - MPI_Send dan MPI_Recv → MPI Antarnode, OpenMP Antarthread: MPI menangani komunikasi antarnode
- **Shared Memory dengan OpenMP → Hybrid MPI dan OpenMP**
    - Model Fork-Join → MPI Antarnode, OpenMP Antarthread: OpenMP menangani paralelisme di dalam node
- **IF2130: Proses dan IPC → Komunikasi dan RPC**
    - Shared Memory dan Message Passing → Komunikasi Transien dan Persisten: komunikasi terdistribusi memperluas IPC antarmesin
- **IF2230: Transport Layer → Komunikasi dan RPC**
    - Three-Way Handshake dan Teardown → Remote Procedure Call: RPC berjalan di atas koneksi transport
- **Arsitektur Sistem Terdistribusi → Komunikasi dan RPC**
    - Centralized dan Application Layering → Komunikasi Transien dan Persisten: middleware menyediakan layanan komunikasi
- **Distributed Memory (MPI) → Komunikasi dan RPC**
    - MPI_Send dan MPI_Recv → Komunikasi Transien dan Persisten: message passing adalah komunikasi transien
- **Pengantar Sistem Terdistribusi → Model Sistem Terdistribusi**
    - Definisi Sistem Terdistribusi → Model Kegagalan Node: model sistem memformalkan asumsi tentang komponen
- **IF2230: Application Layer → Naming**
    - DNS → Resolusi Nama: DNS adalah contoh resolusi nama hierarkis
- **Komunikasi dan RPC → Naming**
    - Remote Procedure Call → Resolusi Nama: klien mencari alamat server lewat name service
- **IF2130: Thread → Shared Memory dengan OpenMP**
    - Implicit Threading → Model Fork-Join: OpenMP adalah implicit threading fork-join
- **Parallel Hardware dan Software → Shared Memory dengan OpenMP**
    - Shared vs Distributed Memory → Model Fork-Join: OpenMP untuk sistem shared memory
- **IF2130: Pendahuluan Sistem Operasi → Parallel Hardware dan Software**
    - Multiprosesor, Multicore, NUMA → Shared vs Distributed Memory: SMP dan NUMA adalah sistem shared memory
- **Konsep Komputasi Paralel → Parallel Hardware dan Software**
    - Komputer Paralel → Taksonomi Flynn SIMD dan MIMD: komputer paralel diklasifikasikan Flynn
- **Fault Tolerance dan Replikasi → Paxos**
    - Masalah Konsensus → Proposer, Acceptor, Learner: Paxos menyelesaikan konsensus
- **Model Sistem Terdistribusi → Paxos**
    - Sinkron, Asinkron, Partial Synchrony → FLP Impossibility: FLP berlaku pada model asinkron
- **Konsep Komputasi Paralel → Pengantar Sistem Terdistribusi**
    - Komputer Paralel → Definisi Sistem Terdistribusi: sistem terdistribusi tidak berbagi memori dan clock
- **IF2130: Thread → Pthreads dan Sinkronisasi**
    - Thread → POSIX Threads: Pthreads adalah thread library POSIX
- **Parallel Hardware dan Software → Pthreads dan Sinkronisasi**
    - Shared vs Distributed Memory → POSIX Threads: Pthreads untuk shared memory
- **Fault Tolerance dan Replikasi → Raft**
    - Replikasi Sinkron dan Asinkron → Log Replication AppendEntries: Raft adalah replicated state machine
- **Paxos → Raft**
    - Safety Paxos → Leader Completeness: Raft menjaga safety setara Paxos dengan desain lebih mudah dipahami
- **Model Sistem Terdistribusi → Sinkronisasi Clock**
    - Sinkron, Asinkron, Partial Synchrony → Physical Clock dan Drift: asinkron berarti tidak ada clock global
- **Parallel Hardware dan Software → Vectorization**
    - Taksonomi Flynn SIMD dan MIMD → Unit Vektor SIMD: unit vektor adalah SIMD di dalam core

## Data dan Inteligensi Artifisial

### IF2240 Basis Data (Semester 4)

Catatan UTS mencakup pengantar sampai model ER (dek 01–09); UAS disimpulkan mulai reduksi ER ke skema relasional (dek 10a).

#### UTS

1. **Pengantar Basis Data** (catatan). Konsep: Sistem Pemrosesan File; Pendekatan Basis Data; DBMS.
    - Sistem Pemrosesan File → Pendekatan Basis Data: redundansi dan inkonsistensi file mendorong basis data
    - Pendekatan Basis Data → DBMS: DBMS mengelola data bersama secara terpusat
2. **Model Data** (catatan). Konsep: Pemodelan Data; Relasional, ER, Objek, Hierarkis.
    - Pemodelan Data → Relasional, ER, Objek, Hierarkis: model data adalah notasi untuk mendeskripsikan data
3. **Model Relasional** (catatan). Konsep: Relasi, Atribut, Tuple; Skema dan Instans; Superkey; Candidate dan Primary Key; Foreign Key.
    - Relasi, Atribut, Tuple → Skema dan Instans: skema mendefinisikan atribut, instans berisi tuple
    - Relasi, Atribut, Tuple → Superkey: superkey mengidentifikasi tuple secara unik
    - Superkey → Candidate dan Primary Key: candidate key = superkey minimal
    - Candidate dan Primary Key → Foreign Key: foreign key merujuk primary key relasi lain
4. **Aljabar Relasional** (catatan). Konsep: Select dan Project; Union, Difference, Cartesian Product; Rename; Natural, Theta, Outer Join; Intersection dan Assignment; Generalized Projection dan Agregasi; Insert, Delete, Update.
    - Union, Difference, Cartesian Product → Natural, Theta, Outer Join: join = cartesian product diikuti select
    - Select dan Project → Natural, Theta, Outer Join: join = cartesian product diikuti select
    - Rename → Natural, Theta, Outer Join: self-join butuh rename
    - Union, Difference, Cartesian Product → Intersection dan Assignment: intersection diturunkan dari difference
    - Select dan Project → Generalized Projection dan Agregasi: generalized projection memperluas project dengan ekspresi
    - Union, Difference, Cartesian Product → Insert, Delete, Update: modifikasi ditulis sebagai union dan difference relasi
5. **Kalkulus Relasional** (catatan). Konsep: Nilai Null dan Multiset; Tuple Relational Calculus; Domain Relational Calculus; Safety of Expressions.
    - Tuple Relational Calculus → Domain Relational Calculus: DRC berkuantor atas domain atribut, bukan tuple
    - Tuple Relational Calculus → Safety of Expressions: ekspresi aman hanya menghasilkan nilai dari domain relasi
6. **SQL** (catatan). Konsep: Struktur SELECT-FROM-WHERE; Group By dan Having; Joined Relations; Nested Subquery; Some, All, Exists; View dan Materialized View; Insert, Update, Delete.
    - Struktur SELECT-FROM-WHERE → Group By dan Having: agregasi dihitung per kelompok hasil query
    - Struktur SELECT-FROM-WHERE → Joined Relations: join ditulis di klausa FROM
    - Struktur SELECT-FROM-WHERE → Nested Subquery: query bersarang di WHERE atau FROM
    - Nested Subquery → Some, All, Exists: perbandingan himpunan memakai hasil subquery
    - Struktur SELECT-FROM-WHERE → View dan Materialized View: view adalah query bernama
    - Struktur SELECT-FROM-WHERE → Insert, Update, Delete: delete/update memilih tuple dengan WHERE
7. **Desain dengan Model ER** (catatan). Konsep: Entity Set dan Atribut; Relationship Set dan Role; Atribut Komposit, Multivalued, Derived; Kardinalitas dan Partisipasi; Weak Entity Set; Spesialisasi dan Generalisasi; Agregasi.
    - Entity Set dan Atribut → Relationship Set dan Role: relationship menghubungkan entity set
    - Entity Set dan Atribut → Atribut Komposit, Multivalued, Derived: atribut entity dapat komposit atau bernilai banyak
    - Relationship Set dan Role → Kardinalitas dan Partisipasi: kardinalitas membatasi pasangan relationship
    - Kardinalitas dan Partisipasi → Weak Entity Set: weak entity bergantung total pada identifying relationship
    - Entity Set dan Atribut → Spesialisasi dan Generalisasi: subkelas mewarisi atribut superkelas
    - Relationship Set dan Role → Agregasi: relationship diperlakukan sebagai entity

#### UAS

1. **Reduksi ER ke Skema Relasional** (disimpulkan). Konsep: Pemetaan Entity Set; Pemetaan Relationship Set; Pemetaan Atribut Multivalued.
    - Pemetaan Entity Set → Pemetaan Relationship Set: relationship dipetakan memakai key entity yang terlibat
    - Pemetaan Entity Set → Pemetaan Atribut Multivalued: atribut multivalued menjadi relasi terpisah
2. **Desain Basis Data Relasional** (disimpulkan). Konsep: Dekomposisi Lossless; Functional Dependency; Closure F⁺ dan Atribut; Canonical Cover; Dependency Preservation; 1NF dan 2NF; BCNF dan Dekomposisinya; 3NF dan Sintesisnya.
    - Functional Dependency → Closure F⁺ dan Atribut: closure menurunkan semua FD dengan aksioma Armstrong
    - Closure F⁺ dan Atribut → Dekomposisi Lossless: lossless jika irisan skema adalah superkey salah satu skema
    - Closure F⁺ dan Atribut → Canonical Cover: canonical cover = FD minimal yang setara
    - Closure F⁺ dan Atribut → Dependency Preservation: FD diuji lewat closure proyeksi
    - Functional Dependency → 1NF dan 2NF: 2NF melarang FD parsial ke non-prime
    - 1NF dan 2NF → BCNF dan Dekomposisinya: BCNF: setiap FD nontrivial berawal dari superkey
    - Dekomposisi Lossless → BCNF dan Dekomposisinya: dekomposisi BCNF selalu lossless
    - Canonical Cover → 3NF dan Sintesisnya: sintesis 3NF membuat satu skema per FD canonical cover
    - Dependency Preservation → 3NF dan Sintesisnya: 3NF menjamin dependency preservation, BCNF tidak
3. **Integrity Constraints** (disimpulkan). Konsep: Type, Attribute, Relation, Database; State vs Transition Constraint; Integritas Entitas dan Referensial.
    - Type, Attribute, Relation, Database → State vs Transition Constraint: constraint juga dibedakan menurut waktu berlaku
    - Type, Attribute, Relation, Database → Integritas Entitas dan Referensial: key dan foreign key adalah constraint relasi dan basis data
4. **Data Warehouse** (disimpulkan). Konsep: Kueri Operasional vs Analitis; Data Cube; Star dan Snowflake Schema.
    - Kueri Operasional vs Analitis → Data Cube: kueri analitis meringkas fakta per dimensi
    - Data Cube → Star dan Snowflake Schema: cube disimpan sebagai tabel fakta dan dimensi
5. **Proses Pengembangan Basis Data** (disimpulkan). Konsep: SDLC Basis Data; Prototyping Database; Arsitektur Three-Schema.
    - SDLC Basis Data → Prototyping Database: prototyping adalah alternatif SDLC yang iteratif
    - SDLC Basis Data → Arsitektur Three-Schema: desain konseptual, logis, fisik mengikuti tiga skema

#### Hubungan antartopik

- **Model Relasional → Aljabar Relasional**
    - Relasi, Atribut, Tuple → Select dan Project: operator aljabar bekerja pada relasi
- **Desain Basis Data Relasional → Data Warehouse**
    - 3NF dan Sintesisnya → Star dan Snowflake Schema: skema bintang sengaja didenormalisasi
- **Reduksi ER ke Skema Relasional → Desain Basis Data Relasional**
    - Pemetaan Relationship Set → Dekomposisi Lossless: skema hasil ER diperiksa normalitasnya
- **Model Relasional → Desain Basis Data Relasional**
    - Candidate dan Primary Key → Functional Dependency: key didefinisikan ulang lewat FD
- **Desain dengan Model ER → Reduksi ER ke Skema Relasional**
    - Entity Set dan Atribut → Pemetaan Entity Set: entity set menjadi relasi
    - Weak Entity Set → Pemetaan Entity Set: weak entity menyertakan key pemiliknya
- **Model Relasional → Reduksi ER ke Skema Relasional**
    - Foreign Key → Pemetaan Relationship Set: relationship dipetakan sebagai foreign key
- **Model Data → Desain dengan Model ER**
    - Relasional, ER, Objek, Hierarkis → Entity Set dan Atribut: model ER adalah model konseptual
- **Model Relasional → Integrity Constraints**
    - Foreign Key → Integritas Entitas dan Referensial: integritas referensial menjaga foreign key
- **Aljabar Relasional → Kalkulus Relasional**
    - Select dan Project → Tuple Relational Calculus: kalkulus setara daya ekspresinya dengan aljabar
- **Pengantar Basis Data → Model Data**
    - DBMS → Pemodelan Data: DBMS mendukung model data tertentu
- **Model Data → Model Relasional**
    - Relasional, ER, Objek, Hierarkis → Relasi, Atribut, Tuple: model relasional menyajikan data sebagai tabel
- **Desain dengan Model ER → Proses Pengembangan Basis Data**
    - Entity Set dan Atribut → Arsitektur Three-Schema: model ER adalah desain konseptual
- **Aljabar Relasional → SQL**
    - Natural, Theta, Outer Join → Joined Relations: join SQL diterjemahkan ke join aljabar
    - Generalized Projection dan Agregasi → Group By dan Having: GROUP BY setara dengan operator agregasi
- **Kalkulus Relasional → SQL**
    - Tuple Relational Calculus → Some, All, Exists: EXISTS mengikuti kuantor kalkulus
    - Nilai Null dan Multiset → Group By dan Having: fungsi agregat mengabaikan nilai null

### IF3140 Sistem Basis Data (Semester 5)

Database Security ada di catatan UAS tetapi di luar cakupan UAS 2026/2027. Dek 10b (implementasi locking, graph-based, granularity) belum dipetakan ke Material; fasenya disimpulkan UAS.

#### UTS

1. **Pengantar Sistem Basis Data** ✓ (catatan). Konsep: DBMS dan Database Engine; Storage Manager; Query Processor; Transaction Manager.
    - DBMS dan Database Engine → Storage Manager: engine terdiri atas storage manager
    - DBMS dan Database Engine → Query Processor: engine terdiri atas query processor
    - DBMS dan Database Engine → Transaction Manager: engine terdiri atas transaction manager
2. **Performance Tuning** ✓ (catatan). Konsep: Level Tuning; Analisis Workload; Keputusan Tuning Indeks dan Skema.
    - Level Tuning → Keputusan Tuning Indeks dan Skema: tuning dilakukan di level hardware, DBMS, skema, query
    - Analisis Workload → Keputusan Tuning Indeks dan Skema: keputusan didasarkan pada query dan update yang dominan
3. **Storage dan File Structure** ✓ (catatan). Konsep: Media Penyimpanan Fisik; Disk, SSD, dan Ukuran Kinerja; Akses Blok Disk; Record dan Organisasi File; Buffer Manager.
    - Media Penyimpanan Fisik → Disk, SSD, dan Ukuran Kinerja: disk dan SSD adalah media nonvolatile utama
    - Disk, SSD, dan Ukuran Kinerja → Akses Blok Disk: data dibaca per blok, biaya didominasi seek dan transfer
    - Akses Blok Disk → Record dan Organisasi File: record disusun dalam blok
    - Akses Blok Disk → Buffer Manager: blok disalin ke buffer memori utama
4. **Indexing** ✓ (catatan). Konsep: Ordered Index Primary dan Secondary; Dense dan Sparse Index; Multilevel Index; B+ Tree; Hash Index.
    - Ordered Index Primary dan Secondary → Dense dan Sparse Index: entri indeks untuk setiap atau sebagian key
    - Dense dan Sparse Index → Multilevel Index: indeks atas indeks saat indeks terlalu besar
    - Multilevel Index → B+ Tree: B+ tree adalah multilevel index yang seimbang dinamis
    - Ordered Index Primary dan Secondary → Hash Index: hash menukar urutan dengan akses langsung
5. **Schema dan Index Tuning** ✓ (catatan). Konsep: Horizontal dan Vertical Splitting; Denormalisasi; Pemilihan Indeks.
    - Horizontal dan Vertical Splitting → Denormalisasi: keduanya mengubah skema demi workload
6. **Query Processing** ✓ (catatan). Konsep: Parsing, Optimasi, Evaluasi; Ukuran Biaya Query; Algoritma Seleksi; External Sort-Merge; Nested-Loop, Merge, Hash Join; Materialisasi dan Pipelining.
    - Parsing, Optimasi, Evaluasi → Ukuran Biaya Query: rencana evaluasi dipilih berdasarkan biaya
    - Ukuran Biaya Query → Algoritma Seleksi: biaya dihitung dari transfer blok dan seek
    - Ukuran Biaya Query → Nested-Loop, Merge, Hash Join: biaya dihitung dari transfer blok dan seek
    - External Sort-Merge → Nested-Loop, Merge, Hash Join: merge join butuh input terurut
    - Nested-Loop, Merge, Hash Join → Materialisasi dan Pipelining: hasil operator ditulis ke disk atau dialirkan
7. **Query Optimization** ✓ (catatan). Konsep: Aturan Ekivalensi; Rencana Evaluasi Alternatif; Estimasi Ukuran dengan Statistik; Urutan Join.
    - Aturan Ekivalensi → Rencana Evaluasi Alternatif: ekspresi setara membangkitkan rencana alternatif
    - Estimasi Ukuran dengan Statistik → Urutan Join: ukuran hasil antara menentukan urutan join termurah
8. **SQL Performance Tuning** ✓ (catatan). Konsep: Ekspresi Kondisional Efisien; Formulasi Query.
    - Ekspresi Kondisional Efisien → Formulasi Query: kondisi WHERE ditulis agar indeks dapat dipakai
9. **Transaction** ✓ (catatan). Konsep: Konsep Transaksi; ACID; State Transaksi; Schedule; Conflict Serializability; View Serializability; Recoverable dan Cascadeless.
    - Konsep Transaksi → ACID: transaksi harus atomik, konsisten, terisolasi, tahan lama
    - Konsep Transaksi → State Transaksi: active, partially committed, committed, failed, aborted
    - ACID → Schedule: isolasi dinilai dari urutan operasi transaksi konkuren
    - Schedule → Conflict Serializability: precedence graph tanpa siklus
    - Conflict Serializability → View Serializability: view serializable lebih longgar
    - Schedule → Recoverable dan Cascadeless: commit tidak boleh mendahului transaksi yang dibacanya
10. **Lock-Based Protocol** ✓ (catatan). Konsep: Shared dan Exclusive Lock; Two-Phase Locking; Strict dan Rigorous 2PL; Deadlock dan Penanganannya.
    - Shared dan Exclusive Lock → Two-Phase Locking: lock diambil di growing, dilepas di shrinking
    - Two-Phase Locking → Strict dan Rigorous 2PL: lock eksklusif ditahan sampai commit
    - Two-Phase Locking → Deadlock dan Penanganannya: 2PL tidak mencegah deadlock

#### UAS

1. **Tree Protocol dan Granularity** (disimpulkan). Konsep: Lock Table; Graph-Based dan Tree Protocol; Multiple Granularity; Intention Lock IS, IX, SIX.
    - Graph-Based dan Tree Protocol → Multiple Granularity: hierarki data dikunci dari akar ke daun
    - Multiple Granularity → Intention Lock IS, IX, SIX: intention lock menandai lock di level bawah
2. **Timestamp dan Validation** ✓ (catatan). Konsep: Timestamp-Ordering Protocol; Thomas' Write Rule; Validation-Based Protocol.
    - Timestamp-Ordering Protocol → Thomas' Write Rule: write usang diabaikan, bukan di-rollback
    - Timestamp-Ordering Protocol → Validation-Based Protocol: validasi memakai timestamp fase validasi
3. **Multiversion dan Snapshot** ✓ (catatan). Konsep: Multiversion Timestamp Ordering; Multiversion 2PL; Snapshot Isolation; First Committer Wins; Anomali SI dan Phantom; Serializable Snapshot Isolation.
    - Multiversion Timestamp Ordering → Snapshot Isolation: pembaca membaca versi sesuai snapshot
    - Snapshot Isolation → First Committer Wins: write-write konflik diselesaikan commit pertama
    - Snapshot Isolation → Anomali SI dan Phantom: write skew lolos dari SI
    - Anomali SI dan Phantom → Serializable Snapshot Isolation: SSI mendeteksi pola yang menimbulkan anomali
4. **Recovery System** ✓ (catatan). Konsep: Klasifikasi Kegagalan; Stable Storage; Log-Based Recovery; Immediate vs Deferred Modification; Redo dan Undo; Checkpoint; WAL dan Buffer Management; ARIES.
    - Klasifikasi Kegagalan → Stable Storage: log harus bertahan dari kegagalan sistem
    - Stable Storage → Log-Based Recovery: log disimpan di stable storage
    - Log-Based Recovery → Immediate vs Deferred Modification: log mencatat nilai lama dan baru
    - Immediate vs Deferred Modification → Redo dan Undo: transaksi committed di-redo, yang tidak di-undo
    - Redo dan Undo → Checkpoint: checkpoint membatasi bagian log yang diperiksa
    - Log-Based Recovery → WAL dan Buffer Management: log ditulis sebelum blok data
    - Checkpoint → ARIES: ARIES memakai LSN dan fuzzy checkpoint
    - WAL dan Buffer Management → ARIES: ARIES memakai LSN dan fuzzy checkpoint
5. **Database Security** ✓ (catatan). Konsep: Kontrol Akses dan Akun; DAC Grant dan Revoke; Mandatory Access Control; Role-Based Access Control; Enkripsi dan Keamanan Aplikasi.
    - Kontrol Akses dan Akun → DAC Grant dan Revoke: pemilik memberikan hak akses
    - Kontrol Akses dan Akun → Mandatory Access Control: akses ditentukan label keamanan
    - DAC Grant dan Revoke → Role-Based Access Control: hak diberikan ke role, bukan ke pengguna
    - Kontrol Akses dan Akun → Enkripsi dan Keamanan Aplikasi: enkripsi melindungi data saat kontrol akses tertembus
6. **Database System Architecture** ✓ (catatan). Konsep: Centralized dan Client-Server; Arsitektur Proses Server; Sistem Paralel Speedup dan Scaleup; Basis Data Terdistribusi.
    - Centralized dan Client-Server → Arsitektur Proses Server: server menjalankan proses-proses DBMS
    - Arsitektur Proses Server → Sistem Paralel Speedup dan Scaleup: banyak prosesor bekerja untuk satu basis data
    - Sistem Paralel Speedup dan Scaleup → Basis Data Terdistribusi: data tersebar di lokasi yang berbeda
7. **Data Integration** ✓ (catatan). Konsep: Extract, Transform, Load; ELT; Latency, Batch, dan CDC; Data Mapping; Interaction Model dan Interoperabilitas.
    - Extract, Transform, Load → ELT: transformasi dipindah ke sistem tujuan
    - Extract, Transform, Load → Latency, Batch, dan CDC: data dipindah per batch atau per perubahan
    - Extract, Transform, Load → Data Mapping: transformasi mengikuti pemetaan sumber ke tujuan
    - Data Mapping → Interaction Model dan Interoperabilitas: sistem bertukar data dengan format yang disepakati
8. **Data Management dan Governance** ✓ (catatan). Konsep: Data sebagai Aset Organisasi; Data Lifecycle Management; Data Governance; Operating Model Governance; Data Stewardship.
    - Data sebagai Aset Organisasi → Data Lifecycle Management: aset dikelola sepanjang siklus hidupnya
    - Data Lifecycle Management → Data Governance: governance mengawasi bagaimana data dikelola
    - Data Governance → Operating Model Governance: struktur pengambilan keputusan governance
    - Operating Model Governance → Data Stewardship: steward menjalankan governance sehari-hari

#### Hubungan antartopik

- **Data Integration → Data Management dan Governance**
    - Extract, Transform, Load → Data Lifecycle Management: pergerakan data adalah bagian siklus hidup data
- **IF2240: Data Warehouse → Data Integration**
    - Data Cube → Extract, Transform, Load: warehouse diisi lewat ETL
- **Database System Architecture → Data Integration**
    - Basis Data Terdistribusi → Interaction Model dan Interoperabilitas: integrasi menyatukan data dari sistem berbeda
- **Pengantar Sistem Basis Data → Database System Architecture**
    - DBMS dan Database Engine → Centralized dan Client-Server: arsitektur menentukan letak komponen DBMS
- **Recovery System → Database System Architecture**
    - Log-Based Recovery → Basis Data Terdistribusi: commit terdistribusi bergantung pada log tiap situs
- **IF2240: SQL → Database Security**
    - View dan Materialized View → DAC Grant dan Revoke: hak akses dapat diberikan atas view
- **Pengantar Sistem Basis Data → Database Security**
    - DBMS dan Database Engine → Kontrol Akses dan Akun: DBMS menyediakan subsistem otorisasi
- **Lock-Based Protocol → Tree Protocol dan Granularity**
    - Shared dan Exclusive Lock → Lock Table: lock manager mencatat lock di lock table
    - Deadlock dan Penanganannya → Graph-Based dan Tree Protocol: tree protocol bebas deadlock
- **IF2240: Model Relasional → Indexing**
    - Candidate dan Primary Key → Ordered Index Primary dan Secondary: primary index dibangun atas key pengurut
- **Storage dan File Structure → Indexing**
    - Record dan Organisasi File → Ordered Index Primary dan Secondary: indeks menunjuk lokasi record dalam file
- **Transaction → Lock-Based Protocol**
    - Conflict Serializability → Two-Phase Locking: 2PL menjamin conflict serializability
    - Recoverable dan Cascadeless → Strict dan Rigorous 2PL: strict 2PL menjamin cascadeless
- **Lock-Based Protocol → Multiversion dan Snapshot**
    - Two-Phase Locking → Multiversion 2PL: MV2PL memperluas 2PL dengan versi baca
- **Timestamp dan Validation → Multiversion dan Snapshot**
    - Timestamp-Ordering Protocol → Multiversion Timestamp Ordering: MVTO memperluas TSO dengan banyak versi
- **Pengantar Sistem Basis Data → Performance Tuning**
    - DBMS dan Database Engine → Level Tuning: tuning dilakukan pada lapisan DBMS
- **IF2240: Aljabar Relasional → Query Optimization**
    - Select dan Project → Aturan Ekivalensi: aturan ekivalensi berlaku pada ekspresi aljabar
- **Query Processing → Query Optimization**
    - Ukuran Biaya Query → Rencana Evaluasi Alternatif: optimizer memilih rencana dengan biaya terkecil
- **IF2240: Aljabar Relasional → Query Processing**
    - Natural, Theta, Outer Join → Nested-Loop, Merge, Hash Join: operator join diimplementasikan dengan algoritma join
- **IF2240: SQL → Query Processing**
    - Struktur SELECT-FROM-WHERE → Parsing, Optimasi, Evaluasi: query SQL diparse lalu dioptimasi
- **Indexing → Query Processing**
    - B+ Tree → Algoritma Seleksi: seleksi memakai indeks bila tersedia
- **Pengantar Sistem Basis Data → Query Processing**
    - Query Processor → Parsing, Optimasi, Evaluasi: query processor menjalankan tiga langkah
- **Storage dan File Structure → Query Processing**
    - Akses Blok Disk → Ukuran Biaya Query: biaya dihitung dalam akses blok
- **Lock-Based Protocol → Recovery System**
    - Strict dan Rigorous 2PL → Redo dan Undo: strict 2PL membuat undo aman
- **Storage dan File Structure → Recovery System**
    - Buffer Manager → WAL dan Buffer Management: buffer harus mematuhi aturan WAL
- **Transaction → Recovery System**
    - ACID → Klasifikasi Kegagalan: recovery menjamin atomicity dan durability
- **IF2240: Desain Basis Data Relasional → Schema dan Index Tuning**
    - 3NF dan Sintesisnya → Denormalisasi: denormalisasi melonggarkan bentuk normal demi kinerja
- **Indexing → Schema dan Index Tuning**
    - B+ Tree → Pemilihan Indeks: jenis indeks dipilih menurut query
- **Performance Tuning → Schema dan Index Tuning**
    - Keputusan Tuning Indeks dan Skema → Horizontal dan Vertical Splitting: tuning skema adalah salah satu keputusan
- **Indexing → SQL Performance Tuning**
    - Ordered Index Primary dan Secondary → Ekspresi Kondisional Efisien: kondisi pada kolom berindeks lebih cepat
- **Query Optimization → SQL Performance Tuning**
    - Rencana Evaluasi Alternatif → Formulasi Query: formulasi query memengaruhi rencana yang dihasilkan
- **IF2130: Pendahuluan Sistem Operasi → Storage dan File Structure**
    - Hierarki Penyimpanan → Media Penyimpanan Fisik: hierarki volatile dan nonvolatile
- **Pengantar Sistem Basis Data → Storage dan File Structure**
    - Storage Manager → Media Penyimpanan Fisik: storage manager mengelola penyimpanan fisik
- **Transaction → Timestamp dan Validation**
    - Conflict Serializability → Timestamp-Ordering Protocol: TSO menjamin serializability tanpa lock
- **IF2240: Integrity Constraints → Transaction**
    - Integritas Entitas dan Referensial → ACID: consistency menjaga constraint integritas
- **Pengantar Sistem Basis Data → Transaction**
    - Transaction Manager → Konsep Transaksi: transaction manager menjamin sifat transaksi

### IF3170 Inteligensi Artifisial (Semester 5)

Catatan UTS mencakup dek 01–04; dek 05–09 berada sebelum dek pertama catatan UAS (10a), sehingga fasenya disimpulkan UTS. Cakupan UAS 2026/2027 resmi tercantum di guide UAS.

#### UTS

1. **Pengantar Inteligensi Artifisial** ✓ (catatan). Konsep: Empat Pendekatan Definisi AI; Acting Rationally.
    - Empat Pendekatan Definisi AI → Acting Rationally: kuliah memakai pendekatan agen rasional
2. **Intelligent Agent** ✓ (catatan). Konsep: Agent dan Environment; Rational Agent; PEAS; Properti Task Environment; Jenis Agent Program.
    - Agent dan Environment → Rational Agent: agen rasional memaksimalkan ukuran kinerja
    - Rational Agent → PEAS: PEAS mendeskripsikan task environment
    - PEAS → Properti Task Environment: lingkungan dicirikan observable, deterministic, episodic, dan lainnya
    - Properti Task Environment → Jenis Agent Program: jenis agen dipilih menurut sifat lingkungan
3. **Beyond Classical Search** ✓ (catatan). Konsep: Classical vs Local Search; State-Space Landscape; Hill Climbing; Simulated Annealing; Genetic Algorithm.
    - Classical vs Local Search → State-Space Landscape: local search hanya peduli state, bukan jalur
    - State-Space Landscape → Hill Climbing: bergerak ke tetangga dengan nilai terbaik
    - Hill Climbing → Simulated Annealing: langkah buruk diterima dengan peluang menurun
    - State-Space Landscape → Genetic Algorithm: populasi state dikombinasikan dan dimutasi
4. **Adversarial Search** ✓ (catatan). Konsep: Game Tree; Minimax; Alpha-Beta Pruning.
    - Game Tree → Minimax: nilai simpul dihitung bergantian MAX dan MIN
    - Minimax → Alpha-Beta Pruning: cabang yang tidak memengaruhi keputusan dipangkas
5. **Constraint Satisfaction Problem** ✓ (catatan). Konsep: Variabel, Domain, Constraint; Constraint Graph; Node, Arc, dan Path Consistency; Backtracking Search CSP.
    - Variabel, Domain, Constraint → Constraint Graph: constraint biner digambar sebagai sisi
    - Constraint Graph → Node, Arc, dan Path Consistency: propagasi menghapus nilai yang tidak konsisten
    - Node, Arc, dan Path Consistency → Backtracking Search CSP: inferensi menyusutkan domain saat pencarian
6. **Knowledge-Based System** (disimpulkan). Konsep: Knowledge-Based System; Knowledge-Based Agent; Wumpus World dan Inferensi.
    - Knowledge-Based System → Knowledge-Based Agent: agen bertindak dari knowledge base dan inferensi
    - Knowledge-Based Agent → Wumpus World dan Inferensi: contoh agen yang menyimpulkan lokasi bahaya
7. **Rule-Based System** (disimpulkan). Konsep: Rule sebagai Implikasi Logika; Arsitektur RBS; Pattern Matching Fakta; CLIPS.
    - Rule sebagai Implikasi Logika → Arsitektur RBS: rule base, working memory, inference engine
    - Arsitektur RBS → Pattern Matching Fakta: engine mencocokkan fakta dengan kondisi rule
    - Pattern Matching Fakta → CLIPS: CLIPS menjalankan siklus match-select-act
8. **Supervised Learning** (disimpulkan). Konsep: Knowledge Acquisition Bottleneck; Learning Agent; Tipe Learning Berdasarkan Feedback; Supervised Learning.
    - Knowledge Acquisition Bottleneck → Learning Agent: agen belajar sendiri daripada diisi manual
    - Learning Agent → Tipe Learning Berdasarkan Feedback: learning dibedakan menurut jenis feedback
    - Tipe Learning Berdasarkan Feedback → Supervised Learning: supervised belajar dari pasangan input dan label
9. **CRISP-DM dan Data Understanding** (disimpulkan). Konsep: Data Science dan Metodologinya; Tahapan CRISP-DM; Business Understanding; Data Understanding.
    - Data Science dan Metodologinya → Tahapan CRISP-DM: CRISP-DM adalah metodologi data science
    - Tahapan CRISP-DM → Business Understanding: tahap pertama menentukan masalah bisnis
    - Business Understanding → Data Understanding: data dieksplorasi sesuai tujuan bisnis
10. **Data Preparation** (disimpulkan). Konsep: Seleksi Data dan Sampling; Data Cleaning dan Missing Value; Transformasi dan Normalisasi.
    - Seleksi Data dan Sampling → Data Cleaning dan Missing Value: data terpilih dibersihkan
    - Data Cleaning dan Missing Value → Transformasi dan Normalisasi: data bersih diubah ke bentuk yang sesuai model

#### UAS

1. **Decision Tree** ✓ (catatan). Konsep: Tipe Atribut; Representasi Decision Tree; Entropy dan Information Gain; Algoritma ID3.
    - Tipe Atribut → Representasi Decision Tree: simpul menguji atribut, cabang adalah nilainya
    - Entropy dan Information Gain → Algoritma ID3: ID3 memilih atribut dengan information gain terbesar
    - Representasi Decision Tree → Algoritma ID3: ID3 membangun pohon secara top-down
2. **k-Nearest Neighbor** ✓ (catatan). Konsep: Ukuran Kemiripan; Euclidean Distance; k-Nearest Neighbor; Hyperparameter k.
    - Ukuran Kemiripan → Euclidean Distance: jarak Euclidean untuk atribut numerik
    - Euclidean Distance → k-Nearest Neighbor: kelas diambil dari mayoritas k tetangga terdekat
    - k-Nearest Neighbor → Hyperparameter k: k kecil sensitif noise, k besar terlalu halus
3. **Decision Tree Learning** ✓ (resmi). Konsep: Overfitting; Reduced Error Pruning; Rule Post-Pruning; Atribut Bernilai Kontinu; Missing Value dan Gain Ratio.
    - Overfitting → Reduced Error Pruning: simpul dipangkas jika akurasi validasi tidak turun
    - Overfitting → Rule Post-Pruning: pohon diubah ke rule lalu prekondisi dipangkas
4. **Linear dan Logistic Regression** ✓ (resmi). Konsep: Linear Regression; Least Square Estimator; Multivariate Linear Regression; Logistic Regression dan Sigmoid; Gradient Descent dan Ascent.
    - Linear Regression → Least Square Estimator: bobot dipilih untuk meminimalkan SSE
    - Linear Regression → Multivariate Linear Regression: banyak regressor dalam bentuk matriks
    - Linear Regression → Logistic Regression dan Sigmoid: output linear dilewatkan sigmoid menjadi peluang
    - Logistic Regression dan Sigmoid → Gradient Descent dan Ascent: bobot logistic dicari secara iteratif
5. **Support Vector Machine** ✓ (resmi). Konsep: Linear Separability; Hyperplane Classifier; Margin Maksimum; Support Vector; Soft Margin dan Kernel.
    - Linear Separability → Hyperplane Classifier: kelas dipisah oleh w·x + b = 0
    - Hyperplane Classifier → Margin Maksimum: SVM memilih hyperplane dengan margin terbesar
    - Margin Maksimum → Support Vector: margin ditentukan titik terdekat
    - Margin Maksimum → Soft Margin dan Kernel: data tak terpisah ditangani slack atau pemetaan kernel
6. **Pengukuran Kinerja Model** ✓ (resmi). Konsep: Hold-Out dan Cross-Validation; Confusion Matrix; Akurasi, Presisi, Recall, F1; ROC dan AUC; MAE, MSE, RMSE.
    - Confusion Matrix → Akurasi, Presisi, Recall, F1: metrik dihitung dari TP, FP, TN, FN
    - Akurasi, Presisi, Recall, F1 → ROC dan AUC: ROC memplot TPR terhadap FPR di berbagai threshold
    - Hold-Out dan Cross-Validation → Akurasi, Presisi, Recall, F1: metrik dihitung pada data uji yang terpisah
7. **Bayesian Network dan Naive Bayes** ✓ (resmi). Konsep: Joint Probability Distribution; Independensi Kondisional; Struktur Bayesian Network; Inferensi Bayesian Network; Naive Bayes.
    - Joint Probability Distribution → Struktur Bayesian Network: BN memfaktorkan joint distribution
    - Independensi Kondisional → Struktur Bayesian Network: sisi yang hilang menyatakan independensi
    - Struktur Bayesian Network → Inferensi Bayesian Network: peluang posterior dihitung dari CPT
    - Independensi Kondisional → Naive Bayes: fitur diasumsikan bebas bersyarat kelas
8. **Clustering** ✓ (resmi). Konsep: Tahapan Clustering; K-Means; Squared Error; DBSCAN; Evaluasi Cluster.
    - Tahapan Clustering → K-Means: partisi berbasis centroid
    - K-Means → Squared Error: K-Means meminimalkan jumlah kuadrat jarak ke centroid
    - Tahapan Clustering → DBSCAN: cluster berbasis kepadatan
    - Squared Error → Evaluasi Cluster: kualitas cluster dinilai kohesi dan separasi

#### Hubungan antartopik

- **Intelligent Agent → Adversarial Search**
    - Properti Task Environment → Game Tree: lingkungan multiagen kompetitif
- **IF2120: Probabilitas → Bayesian Network dan Naive Bayes**
    - Teorema Bayes → Naive Bayes: Naive Bayes menerapkan teorema Bayes
    - Kejadian Saling Bebas → Independensi Kondisional: independensi kondisional memperluas kejadian saling bebas
- **IF2120: Variabel Random → Bayesian Network dan Naive Bayes**
    - Distribusi Peluang Gabungan → Joint Probability Distribution: BN memfaktorkan distribusi gabungan
- **Supervised Learning → Bayesian Network dan Naive Bayes**
    - Supervised Learning → Naive Bayes: Naive Bayes adalah classifier supervised
- **IF2221: Route Planning → Beyond Classical Search**
    - A* Search → Classical vs Local Search: local search dibandingkan dengan search berbasis jalur
    - Fungsi Heuristik → State-Space Landscape: nilai state dihitung dengan fungsi heuristik
- **Intelligent Agent → Beyond Classical Search**
    - Jenis Agent Program → Classical vs Local Search: goal-based agent memakai search
- **k-Nearest Neighbor → Clustering**
    - Ukuran Kemiripan → Tahapan Clustering: clustering mengelompokkan berdasarkan kemiripan
- **IF2221: Backtracking → Constraint Satisfaction Problem**
    - Fungsi Pembatas → Backtracking Search CSP: CSP diselesaikan dengan backtracking
- **Beyond Classical Search → Constraint Satisfaction Problem**
    - State-Space Landscape → Variabel, Domain, Constraint: state CSP adalah assignment variabel
- **Supervised Learning → CRISP-DM dan Data Understanding**
    - Supervised Learning → Data Science dan Metodologinya: model supervised dibangun dalam proyek data science
- **IF2120: Pendahuluan Statistika → Data Preparation**
    - Populasi dan Sampel → Seleksi Data dan Sampling: teknik sampling memilih sampel dari populasi
- **CRISP-DM dan Data Understanding → Data Preparation**
    - Data Understanding → Seleksi Data dan Sampling: persiapan mengikuti temuan data understanding
- **Supervised Learning → Decision Tree**
    - Supervised Learning → Representasi Decision Tree: decision tree adalah model supervised
- **Data Preparation → Decision Tree Learning**
    - Data Cleaning dan Missing Value → Missing Value dan Gain Ratio: missing value ditangani sebelum atau saat pelatihan
- **Decision Tree → Decision Tree Learning**
    - Algoritma ID3 → Overfitting: ID3 tumbuh sampai data latih cocok sempurna
    - Entropy dan Information Gain → Missing Value dan Gain Ratio: gain ratio menormalisasi information gain
    - Tipe Atribut → Atribut Bernilai Kontinu: atribut kontinu didiskretkan dengan threshold
- **Pengantar Inteligensi Artifisial → Intelligent Agent**
    - Acting Rationally → Rational Agent: AI didefinisikan sebagai perancangan agen rasional
- **IF2123: Vektor di Ruang Euclidean → k-Nearest Neighbor**
    - Norma Vektor → Euclidean Distance: jarak Euclidean = norma selisih vektor
- **Data Preparation → k-Nearest Neighbor**
    - Transformasi dan Normalisasi → Euclidean Distance: atribut dinormalisasi agar jarak adil
- **Supervised Learning → k-Nearest Neighbor**
    - Supervised Learning → k-Nearest Neighbor: kNN adalah model supervised lazy
- **Intelligent Agent → Knowledge-Based System**
    - Jenis Agent Program → Knowledge-Based Agent: agen berbasis pengetahuan
- **IF2120: Regresi Linear dan Korelasi → Linear dan Logistic Regression**
    - Metode Kuadrat Terkecil → Least Square Estimator: LSE yang sama dipakai sebagai algoritma learning
- **IF2123: Sistem Persamaan Linear → Linear dan Logistic Regression**
    - Matriks Balikan dengan OBE → Multivariate Linear Regression: solusi normal β = (XᵀX)⁻¹Xᵀy
- **Supervised Learning → Linear dan Logistic Regression**
    - Supervised Learning → Linear Regression: regresi adalah supervised dengan label numerik
- **IF2120: Pengujian Hipotesis → Pengukuran Kinerja Model**
    - Galat Tipe I dan Tipe II → Confusion Matrix: FP dan FN sepadan dengan galat tipe I dan II
- **CRISP-DM dan Data Understanding → Pengukuran Kinerja Model**
    - Tahapan CRISP-DM → Hold-Out dan Cross-Validation: evaluasi adalah tahap CRISP-DM
- **Linear dan Logistic Regression → Pengukuran Kinerja Model**
    - Least Square Estimator → MAE, MSE, RMSE: MSE adalah SSE dibagi n
- **Supervised Learning → Pengukuran Kinerja Model**
    - Supervised Learning → Hold-Out dan Cross-Validation: model supervised dievaluasi pada data uji
- **IF1221: Pemrograman Logika Prolog → Rule-Based System**
    - Rule → Rule sebagai Implikasi Logika: rule IF-THEN adalah klausa logika
- **Knowledge-Based System → Rule-Based System**
    - Knowledge-Based System → Rule sebagai Implikasi Logika: pengetahuan direpresentasikan sebagai rule
- **Knowledge-Based System → Supervised Learning**
    - Knowledge-Based Agent → Knowledge Acquisition Bottleneck: pengisian KB manual menjadi bottleneck
- **IF2123: Vektor di Ruang Euclidean → Support Vector Machine**
    - Perkalian Titik → Hyperplane Classifier: hyperplane didefinisikan dengan w·x + b
- **Linear dan Logistic Regression → Support Vector Machine**
    - Logistic Regression dan Sigmoid → Hyperplane Classifier: keduanya memakai batas keputusan linear

## Rekayasa Perangkat Lunak dan Sistem Informasi

### IF2150 Rekayasa Perangkat Lunak (Semester 3)

Belum ada catatan Horus. Catatan lama berakhir di Desain Arsitektur, sehingga UTS disimpulkan sampai dek 06 dan UAS mulai dek 07.

#### UTS

1. **Pengantar RPL** (disimpulkan). Konsep: Karakteristik Perangkat Lunak; Domain Aplikasi Perangkat Lunak; Legacy Software; Definisi Rekayasa Perangkat Lunak.
    - Karakteristik Perangkat Lunak → Definisi Rekayasa Perangkat Lunak: sifat PL menuntut pendekatan rekayasa yang disiplin
    - Karakteristik Perangkat Lunak → Legacy Software: PL tidak aus tetapi memburuk karena perubahan
2. **Model Proses** (disimpulkan). Konsep: Generic Process Framework; Umbrella Activities; Process Flow; Waterfall; Model Incremental dan Evolusioner.
    - Generic Process Framework → Umbrella Activities: umbrella activities berjalan di sepanjang framework
    - Generic Process Framework → Process Flow: process flow mengatur urutan aktivitas framework
    - Process Flow → Waterfall: waterfall = alur linear
    - Process Flow → Model Incremental dan Evolusioner: alur iteratif dan paralel
3. **Kebutuhan Perangkat Lunak** (disimpulkan). Konsep: Definisi Kebutuhan; Kebutuhan Pengguna dan Sistem; Fungsional dan Non-Fungsional.
    - Definisi Kebutuhan → Kebutuhan Pengguna dan Sistem: kebutuhan diabstraksikan di dua tingkat
    - Definisi Kebutuhan → Fungsional dan Non-Fungsional: kebutuhan dibedakan menjadi layanan dan batasan
4. **Rekayasa Kebutuhan** (disimpulkan). Konsep: Proses Rekayasa Kebutuhan; Elisitasi Kebutuhan; Wawancara, Stories, Scenario; Spesifikasi Kebutuhan.
    - Proses Rekayasa Kebutuhan → Elisitasi Kebutuhan: elisitasi adalah tahap pertama RE
    - Elisitasi Kebutuhan → Wawancara, Stories, Scenario: teknik untuk menemukan kebutuhan
    - Elisitasi Kebutuhan → Spesifikasi Kebutuhan: hasil elisitasi dituliskan menjadi spesifikasi
5. **Scenario-Based Modeling** (disimpulkan). Konsep: Model Analisis; Aktor; Diagram Use Case; Skenario Use Case; Activity Diagram.
    - Model Analisis → Diagram Use Case: use case adalah elemen model analisis berbasis skenario
    - Aktor → Diagram Use Case: use case menggambarkan interaksi aktor dengan sistem
    - Diagram Use Case → Skenario Use Case: tiap use case dirinci menjadi skenario utama dan alternatif
    - Skenario Use Case → Activity Diagram: activity diagram menggambarkan alur skenario
6. **Class Modeling** (disimpulkan). Konsep: Pendekatan Terstruktur vs Objek; Kelas dan Objek; Asosiasi, Agregasi, Generalisasi; Class Diagram.
    - Pendekatan Terstruktur vs Objek → Kelas dan Objek: pendekatan objek memodelkan sistem sebagai kelas
    - Kelas dan Objek → Asosiasi, Agregasi, Generalisasi: relasi menghubungkan kelas
    - Asosiasi, Agregasi, Generalisasi → Class Diagram: class diagram memuat kelas dan relasinya
7. **Penulisan SKPL** (disimpulkan). Konsep: Struktur Dokumen SKPL; Karakteristik SKPL yang Baik; Traceability Kebutuhan.
    - Struktur Dokumen SKPL → Karakteristik SKPL yang Baik: isi SKPL harus jelas, konsisten, benar, dapat diuji
    - Karakteristik SKPL yang Baik → Traceability Kebutuhan: traceable adalah salah satu syarat SKPL yang baik
8. **Desain Arsitektur** (disimpulkan). Konsep: Keputusan Desain Arsitektur; Architectural Views; Komponen UML 2.0; Interface, Port, Dependency.
    - Keputusan Desain Arsitektur → Architectural Views: arsitektur didokumentasikan dari beberapa sudut pandang
    - Architectural Views → Komponen UML 2.0: view komponen digambar dengan notasi UML
    - Komponen UML 2.0 → Interface, Port, Dependency: komponen berinteraksi lewat interface dan port

#### UAS

1. **Konsep Desain** (disimpulkan). Konsep: Model Desain dari Model Analisis; Atribut Kualitas FURPS; Abstraksi Data dan Prosedural; Modularitas dan Information Hiding; Independensi Fungsional.
    - Model Desain dari Model Analisis → Atribut Kualitas FURPS: desain dinilai dengan atribut kualitas
    - Abstraksi Data dan Prosedural → Modularitas dan Information Hiding: modul menyembunyikan detail di balik abstraksi
    - Modularitas dan Information Hiding → Independensi Fungsional: modul yang baik kohesif dan sedikit bergantung
2. **Desain Level Komponen** (disimpulkan). Konsep: Komponen OO dan Konvensional; Kohesi; Kopling; Prinsip Desain Komponen; Langkah Desain Level Komponen.
    - Komponen OO dan Konvensional → Kohesi: kohesi mengukur fokus satu komponen
    - Komponen OO dan Konvensional → Kopling: kopling mengukur ketergantungan antarkomponen
    - Kohesi → Prinsip Desain Komponen: prinsip desain mengejar kohesi tinggi
    - Kopling → Prinsip Desain Komponen: prinsip desain mengejar kopling rendah
    - Prinsip Desain Komponen → Langkah Desain Level Komponen: langkah desain menerapkan prinsip ke tiap kelas
3. **Desain Antarmuka** (disimpulkan). Konsep: State Transition Diagram; Implementasi STD dalam Program; Analisis Antarmuka.
    - State Transition Diagram → Implementasi STD dalam Program: STD diterjemahkan menjadi struktur kendali program
    - State Transition Diagram → Analisis Antarmuka: perilaku antarmuka dimodelkan sebagai perpindahan state
4. **Evaluasi Hasil Perancangan** (disimpulkan). Konsep: Verifikasi dan Validasi; Review, Walkthrough, Peer Review; Kriteria Evaluasi Desain.
    - Verifikasi dan Validasi → Review, Walkthrough, Peer Review: review adalah teknik verifikasi desain
    - Verifikasi dan Validasi → Kriteria Evaluasi Desain: kriteria menentukan apa yang diverifikasi
5. **Software Quality** (disimpulkan). Konsep: Definisi Kualitas; Dimensi Kualitas; ISO 9126.
    - Definisi Kualitas → Dimensi Kualitas: kualitas diuraikan menjadi dimensi yang terukur
    - Dimensi Kualitas → ISO 9126: ISO 9126 membakukan karakteristik kualitas
6. **Software Testing** (disimpulkan). Konsep: Failure, Error, Fault, Defect; Unit, Integrasi, Sistem; White-Box dan Black-Box; Testing vs Debugging.
    - Failure, Error, Fault, Defect → Unit, Integrasi, Sistem: pengujian mencari failure untuk menemukan fault
    - Unit, Integrasi, Sistem → White-Box dan Black-Box: tiap tingkat memakai teknik desain kasus uji
    - Failure, Error, Fault, Defect → Testing vs Debugging: debugging menelusuri failure sampai fault
7. **SCM dan Version Control** (disimpulkan). Konsep: Software Configuration Item; Baseline; Change Management; Version Control System; Check-Out, Check-In, Merge.
    - Software Configuration Item → Baseline: baseline = kumpulan SCI yang disetujui
    - Baseline → Change Management: perubahan terhadap baseline harus melalui kontrol
    - Software Configuration Item → Version Control System: VCS menyimpan versi tiap SCI
    - Version Control System → Check-Out, Check-In, Merge: perubahan paralel digabung lewat merge
8. **Agile** (disimpulkan). Konsep: Agile Manifesto; Prinsip Agile; Scrum.
    - Agile Manifesto → Prinsip Agile: prinsip diturunkan dari nilai manifesto
    - Prinsip Agile → Scrum: Scrum menerapkan prinsip agile dengan sprint
9. **Domain-Specific Software** (disimpulkan). Konsep: Domain-Specific Software Engineering; Tiga Faktor Kunci DSSE.
    - Domain-Specific Software Engineering → Tiga Faktor Kunci DSSE: domain, reference architecture, dan standar
10. **Software Product Line** (disimpulkan). Konsep: Platform dan Mass Customisation; Product Line Engineering; Software Reuse.
    - Platform dan Mass Customisation → Product Line Engineering: produk diturunkan dari platform bersama
    - Software Reuse → Product Line Engineering: product line adalah reuse yang terencana
11. **Domain-Specific Language** (disimpulkan). Konsep: General-Purpose Language; Domain-Specific Language.
    - General-Purpose Language → Domain-Specific Language: DSL menukar keumuman GPL dengan ekspresivitas domain

#### Hubungan antartopik

- **Model Proses → Agile**
    - Model Incremental dan Evolusioner → Prinsip Agile: agile adalah proses inkremental
- **Scenario-Based Modeling → Class Modeling**
    - Skenario Use Case → Kelas dan Objek: kelas kandidat diambil dari kata benda skenario
- **Scenario-Based Modeling → Desain Antarmuka**
    - Skenario Use Case → Analisis Antarmuka: antarmuka mengikuti alur skenario pengguna
- **Penulisan SKPL → Desain Arsitektur**
    - Struktur Dokumen SKPL → Keputusan Desain Arsitektur: keputusan arsitektur menjawab kebutuhan di SKPL
- **Class Modeling → Desain Level Komponen**
    - Class Diagram → Komponen OO dan Konvensional: komponen OO dirinci dari kelas analisis
- **Desain Arsitektur → Desain Level Komponen**
    - Interface, Port, Dependency → Langkah Desain Level Komponen: langkah desain merinci interface komponen
- **Konsep Desain → Desain Level Komponen**
    - Independensi Fungsional → Kohesi: independensi diukur dengan kohesi
    - Independensi Fungsional → Kopling: independensi diukur dengan kopling
- **Domain-Specific Software → Domain-Specific Language**
    - Domain-Specific Software Engineering → Domain-Specific Language: DSL adalah bahasa untuk satu domain
- **Desain Arsitektur → Domain-Specific Software**
    - Keputusan Desain Arsitektur → Tiga Faktor Kunci DSSE: DSSE memakai reference architecture domain
- **Pengantar RPL → Domain-Specific Software**
    - Domain Aplikasi Perangkat Lunak → Domain-Specific Software Engineering: DSSE memusatkan rekayasa pada satu domain aplikasi
- **Konsep Desain → Evaluasi Hasil Perancangan**
    - Atribut Kualitas FURPS → Kriteria Evaluasi Desain: atribut kualitas menjadi kriteria evaluasi
- **Penulisan SKPL → Evaluasi Hasil Perancangan**
    - Traceability Kebutuhan → Verifikasi dan Validasi: desain diverifikasi terhadap kebutuhan yang terlacak
- **Pengantar RPL → Kebutuhan Perangkat Lunak**
    - Definisi Rekayasa Perangkat Lunak → Definisi Kebutuhan: kebutuhan adalah masukan rekayasa
- **Scenario-Based Modeling → Konsep Desain**
    - Model Analisis → Model Desain dari Model Analisis: model desain diturunkan dari model analisis
- **Pengantar RPL → Model Proses**
    - Definisi Rekayasa Perangkat Lunak → Generic Process Framework: RPL dijalankan sebagai proses berkerangka
- **Kebutuhan Perangkat Lunak → Rekayasa Kebutuhan**
    - Kebutuhan Pengguna dan Sistem → Proses Rekayasa Kebutuhan: RE menggali kebutuhan pengguna dan sistem
- **Rekayasa Kebutuhan → Scenario-Based Modeling**
    - Wawancara, Stories, Scenario → Skenario Use Case: scenario hasil elisitasi dibakukan sebagai use case
- **Model Proses → SCM dan Version Control**
    - Generic Process Framework → Change Management: SCM adalah umbrella activity
- **Kebutuhan Perangkat Lunak → Penulisan SKPL**
    - Fungsional dan Non-Fungsional → Struktur Dokumen SKPL: SKPL memisahkan kebutuhan fungsional dan non-fungsional
- **Rekayasa Kebutuhan → Penulisan SKPL**
    - Spesifikasi Kebutuhan → Struktur Dokumen SKPL: SKPL adalah dokumen spesifikasi kebutuhan
- **Domain-Specific Software → Software Product Line**
    - Domain-Specific Software Engineering → Product Line Engineering: product line dibangun untuk satu domain
- **Konsep Desain → Software Quality**
    - Atribut Kualitas FURPS → Dimensi Kualitas: FURPS adalah salah satu model dimensi kualitas
- **Desain Level Komponen → Software Testing**
    - Komponen OO dan Konvensional → Unit, Integrasi, Sistem: unit testing menguji komponen
- **Software Quality → Software Testing**
    - Definisi Kualitas → Failure, Error, Fault, Defect: pengujian mengukur kualitas lewat kegagalan

### IF3141 Sistem Informasi (Semester 5)

Catatan UTS dan UAS berbentuk HTML (belum Horus). Fase diambil dari kedua catatan itu.

#### UTS

1. **Organisasi dan Manajemen** (catatan). Konsep: Tipe Organisasi; Dimensi Desain Organisasi; Bagian Dasar Organisasi; Struktur Fungsi, Output, Tempat.
    - Dimensi Desain Organisasi → Struktur Fungsi, Output, Tempat: posisi dikelompokkan menurut fungsi, output, atau tempat
    - Bagian Dasar Organisasi → Tipe Organisasi: dominasi satu bagian menentukan tipe organisasi
2. **Data, Informasi, Pengetahuan** (catatan). Konsep: Data; Informasi; Pengetahuan; Atribut Kualitas Informasi.
    - Data → Informasi: informasi = data yang diolah dan bermakna
    - Informasi → Pengetahuan: pengetahuan = informasi yang dipahami dan dapat diterapkan
    - Informasi → Atribut Kualitas Informasi: informasi dinilai dari akurasi, ketepatan waktu, relevansi
3. **Konsep Sistem Informasi** (catatan). Konsep: Komponen SI; SI dan Teknologi Informasi; SI dan Sistem Kerja; Peran Dasar SI.
    - SI dan Teknologi Informasi → Komponen SI: TI hanya salah satu komponen SI
    - Komponen SI → SI dan Sistem Kerja: SI melayani sistem kerja organisasi
    - SI dan Sistem Kerja → Peran Dasar SI: SI mendukung operasi, keputusan, dan strategi
4. **SI untuk Strategi Perusahaan** (catatan). Konsep: Value Chain; Aktivitas Primer dan Pendukung; SI untuk Keunggulan Bersaing.
    - Value Chain → Aktivitas Primer dan Pendukung: rantai nilai terdiri atas aktivitas primer dan pendukung
    - Aktivitas Primer dan Pendukung → SI untuk Keunggulan Bersaing: SI menambah nilai pada aktivitas tertentu
5. **Proses Bisnis dan BPMN** (catatan). Konsep: Proses Bisnis dan Elemen Kunci; Business Process Modeling; IDEF0, ASME, Flowchart; Notasi BPMN.
    - Proses Bisnis dan Elemen Kunci → Business Process Modeling: proses dimodelkan agar dapat dianalisis
    - Business Process Modeling → IDEF0, ASME, Flowchart: ada beberapa standar pemodelan proses
    - IDEF0, ASME, Flowchart → Notasi BPMN: BPMN adalah standar yang paling umum
6. **System Development Life Cycle** (catatan). Konsep: Tahapan SDLC; Studi Kelayakan; Elemen SDLC.
    - Tahapan SDLC → Studi Kelayakan: kelayakan dinilai sebelum pengembangan
    - Tahapan SDLC → Elemen SDLC: SDLC dijelaskan lewat konteks, siklus, proses, deliverable
7. **Requirement Engineering** (catatan). Konsep: Level Kebutuhan; Teknik Elisitasi; Fungsional dan Non-Fungsional; Kerangka PIECES.
    - Level Kebutuhan → Fungsional dan Non-Fungsional: kebutuhan bisnis dirinci menjadi kebutuhan sistem
    - Teknik Elisitasi → Fungsional dan Non-Fungsional: hasil elisitasi diklasifikasikan
    - Kerangka PIECES → Teknik Elisitasi: PIECES menuntun analisis masalah saat elisitasi

#### UAS

1. **System Design** (catatan). Konsep: Desain SI vs Desain Aplikasi; Lapisan Enterprise Architecture; Desain Berpusat Pengguna; Batasan dan Faktor Sosio-Teknis.
    - Desain SI vs Desain Aplikasi → Lapisan Enterprise Architecture: desain SI mencakup lapisan bisnis sampai teknologi
    - Desain SI vs Desain Aplikasi → Desain Berpusat Pengguna: desain melibatkan stakeholder dan pengguna
    - Desain SI vs Desain Aplikasi → Batasan dan Faktor Sosio-Teknis: desain dibatasi faktor organisasi dan teknis
2. **System Modelling Technique** (catatan). Konsep: Abstraksi dan Levelling; Model Tiga Pandangan; Entity Life History; UML.
    - Abstraksi dan Levelling → Model Tiga Pandangan: sistem dilihat dari data, proses, dan perilaku
    - Model Tiga Pandangan → Entity Life History: ELH memodelkan pandangan perilaku entitas
    - Model Tiga Pandangan → UML: UML menyediakan diagram untuk tiap pandangan
3. **Development Approaches** (catatan). Konsep: Build or Buy; Component-Based Development; Metodologi Pengembangan.
    - Build or Buy → Component-Based Development: komponen jadi dirakit menjadi sistem
    - Build or Buy → Metodologi Pengembangan: membangun sendiri memerlukan metodologi
4. **Solution-Related Architecture** (catatan). Konsep: Definisi Arsitektur; Pola Arsitektur dan Interoperasi; Enterprise, Solution, Software; Manajemen Arsitektur.
    - Definisi Arsitektur → Pola Arsitektur dan Interoperasi: pola adalah solusi arsitektur yang berulang
    - Definisi Arsitektur → Enterprise, Solution, Software: arsitektur dibedakan menurut cakupan
    - Enterprise, Solution, Software → Manajemen Arsitektur: arsitektur dikelola oleh peran tertentu
5. **Quality dan Testing** (catatan). Konsep: Segitiga Kualitas; Prinsip Pengujian; Static vs Dynamic Testing; V-Model; Teknik Review.
    - Segitiga Kualitas → Prinsip Pengujian: pengujian adalah cara mengukur kualitas
    - Prinsip Pengujian → Static vs Dynamic Testing: pengujian dilakukan dengan atau tanpa menjalankan kode
    - Static vs Dynamic Testing → V-Model: V-Model memasangkan tahap desain dengan tahap uji
    - Static vs Dynamic Testing → Teknik Review: review adalah static testing
6. **System Testing** (catatan). Konsep: Jenis System Testing; Performance Testing; Load, Volume, Endurance Testing; Baseline, Benchmark, Staging.
    - Jenis System Testing → Performance Testing: performance testing adalah salah satu jenis
    - Performance Testing → Load, Volume, Endurance Testing: kinerja diuji pada beban, volume, dan durasi
    - Performance Testing → Baseline, Benchmark, Staging: hasil dibandingkan dengan baseline di staging
7. **Implementation dan Changeover** (catatan). Konsep: Konversi dan Migrasi Data; Pelatihan dan Dokumentasi; Direct Changeover; Parallel Running; Pilot dan Phased Implementation.
    - Konversi dan Migrasi Data → Direct Changeover: sistem baru butuh data yang sudah dimigrasi
    - Direct Changeover → Parallel Running: parallel running menekan risiko big bang
    - Direct Changeover → Pilot dan Phased Implementation: pilot dan bertahap membatasi cakupan risiko
    - Pelatihan dan Dokumentasi → Direct Changeover: pengguna dilatih sebelum sistem baru dipakai
8. **Risiko SI** (catatan). Konsep: Jenis Risiko; Risiko pada Tahapan SDLC; Identifikasi Risiko; Analisis Risiko; Mitigasi Risiko.
    - Jenis Risiko → Identifikasi Risiko: identifikasi memakai kategori risiko
    - Identifikasi Risiko → Analisis Risiko: risiko dinilai dari peluang dan dampak
    - Analisis Risiko → Mitigasi Risiko: risiko prioritas diberi tindakan mitigasi
9. **Dampak Sosial SI** (catatan). Konsep: Lima Dimensi Moral; Prinsip Etika; Kode Etik Profesional; Hak Informasi dan Privasi.
    - Lima Dimensi Moral → Hak Informasi dan Privasi: hak informasi adalah salah satu dimensi moral
    - Prinsip Etika → Kode Etik Profesional: kode etik menurunkan prinsip etika untuk profesi
10. **Enterprise-Wide IS** (catatan). Konsep: Level Manajemen; TPS dan MIS; DSS dan ESS; Integrasi Enterprise dan ERP.
    - Level Manajemen → TPS dan MIS: TPS untuk operasional, MIS untuk manajer menengah
    - Level Manajemen → DSS dan ESS: DSS dan ESS untuk keputusan taktis dan strategis
    - TPS dan MIS → Integrasi Enterprise dan ERP: sistem terpisah diintegrasikan dalam enterprise system

#### Hubungan antartopik

- **Konsep Sistem Informasi → Dampak Sosial SI**
    - Peran Dasar SI → Lima Dimensi Moral: penggunaan SI menimbulkan isu etika
- **System Development Life Cycle → Development Approaches**
    - Elemen SDLC → Metodologi Pengembangan: metodologi mengatur pelaksanaan SDLC
- **Organisasi dan Manajemen → Enterprise-Wide IS**
    - Struktur Fungsi, Output, Tempat → Level Manajemen: SI dibedakan menurut level manajemen
- **Proses Bisnis dan BPMN → Enterprise-Wide IS**
    - Proses Bisnis dan Elemen Kunci → Integrasi Enterprise dan ERP: ERP mengintegrasikan proses lintas fungsi
- **System Testing → Implementation dan Changeover**
    - Baseline, Benchmark, Staging → Direct Changeover: sistem lolos uji sebelum changeover
- **Data, Informasi, Pengetahuan → Konsep Sistem Informasi**
    - Informasi → Komponen SI: data dan informasi adalah komponen SI
- **Organisasi dan Manajemen → Konsep Sistem Informasi**
    - Struktur Fungsi, Output, Tempat → SI dan Sistem Kerja: SI mengikuti struktur kerja organisasi
- **IF2240: Desain dengan Model ER → System Modelling Technique**
    - Entity Set dan Atribut → Model Tiga Pandangan: pandangan data dimodelkan dengan ER
- **Requirement Engineering → System Modelling Technique**
    - Fungsional dan Non-Fungsional → Model Tiga Pandangan: kebutuhan dimodelkan dari tiga pandangan
- **Konsep Sistem Informasi → Proses Bisnis dan BPMN**
    - SI dan Sistem Kerja → Proses Bisnis dan Elemen Kunci: sistem kerja tersusun atas proses bisnis
- **IF2150: Software Testing → Quality dan Testing**
    - White-Box dan Black-Box → Static vs Dynamic Testing: black-box dan white-box adalah dynamic testing
- **Requirement Engineering → Quality dan Testing**
    - Fungsional dan Non-Fungsional → Segitiga Kualitas: kualitas diukur terhadap kebutuhan
- **IF2150: Rekayasa Kebutuhan → Requirement Engineering**
    - Elisitasi Kebutuhan → Teknik Elisitasi: teknik elisitasi yang sama untuk SI
- **Proses Bisnis dan BPMN → Requirement Engineering**
    - Notasi BPMN → Teknik Elisitasi: model proses dipakai untuk menggali kebutuhan
- **System Development Life Cycle → Requirement Engineering**
    - Tahapan SDLC → Level Kebutuhan: RE adalah tahap SDLC setelah kelayakan
- **System Development Life Cycle → Risiko SI**
    - Tahapan SDLC → Risiko pada Tahapan SDLC: tiap tahap SDLC punya risiko sendiri
- **IF2150: Model Proses → System Development Life Cycle**
    - Waterfall → Tahapan SDLC: SDLC klasik mengikuti alur waterfall
- **Konsep Sistem Informasi → System Development Life Cycle**
    - Komponen SI → Tahapan SDLC: SDLC membangun komponen SI
- **Konsep Sistem Informasi → SI untuk Strategi Perusahaan**
    - Peran Dasar SI → SI untuk Keunggulan Bersaing: peran strategis SI
- **IF2150: Desain Arsitektur → Solution-Related Architecture**
    - Keputusan Desain Arsitektur → Definisi Arsitektur: arsitektur PL adalah salah satu jenis arsitektur
- **System Design → Solution-Related Architecture**
    - Lapisan Enterprise Architecture → Enterprise, Solution, Software: EA, solution, software architecture berbeda cakupan
- **Proses Bisnis dan BPMN → System Design**
    - Business Process Modeling → Lapisan Enterprise Architecture: lapisan bisnis EA memuat model proses
- **Requirement Engineering → System Design**
    - Fungsional dan Non-Fungsional → Desain SI vs Desain Aplikasi: desain menjawab kebutuhan
- **Quality dan Testing → System Testing**
    - V-Model → Jenis System Testing: system testing adalah tahap kanan V-Model

### IF3151 Interaksi Manusia Komputer (Semester 5)

Belum ada catatan dan cakupan ujian belum diketahui. Fase disimpulkan dengan membagi sepuluh dek di tengah: dek 01–05 UTS, dek 06–10 UAS.

#### UTS

1. **Desain Interaksi** (disimpulkan). Konsep: Definisi Desain Interaksi; Usability dan UX; Affordance dan Signifier; Mapping, Feedback, Constraint; Conceptual Model.
    - Definisi Desain Interaksi → Usability dan UX: tujuan desain interaksi adalah usability dan UX
    - Affordance dan Signifier → Mapping, Feedback, Constraint: prinsip dasar interaksi Norman
    - Mapping, Feedback, Constraint → Conceptual Model: prinsip yang konsisten membentuk model konseptual pengguna
2. **Usability Heuristic Nielsen** (disimpulkan). Konsep: Design Guideline vs Heuristic; Sepuluh Heuristik Nielsen; Recognition Rather Than Recall; Error Prevention dan Recovery.
    - Design Guideline vs Heuristic → Sepuluh Heuristik Nielsen: heuristik adalah aturan umum, bukan resep
    - Sepuluh Heuristik Nielsen → Recognition Rather Than Recall: heuristik keenam
    - Sepuluh Heuristik Nielsen → Error Prevention dan Recovery: heuristik kelima dan kesembilan
3. **Konseptualisasi Desain** (disimpulkan). Konsep: Mental Model; Model dan Interpretasi Sistem; Goal, Task, Action; Interaksi sebagai Proses.
    - Mental Model → Model dan Interpretasi Sistem: masalah muncul saat mental model berbeda dari model sistem
    - Goal, Task, Action → Interaksi sebagai Proses: interaksi adalah rangkaian aksi menuju goal
4. **Requirements dan Context of Use** (disimpulkan). Konsep: Goal Pengguna; Requirement; Requirement vs Feature; Context of Use.
    - Goal Pengguna → Requirement: requirement berakar pada goal
    - Requirement → Requirement vs Feature: satu requirement dapat dipenuhi banyak feature
    - Context of Use → Requirement: konteks memberi dimensi kualitas requirement
5. **Skenario dan Use Case** (disimpulkan). Konsep: Persona; Scenario; Use Case.
    - Persona → Scenario: scenario dinarasikan dari sudut pandang persona
    - Scenario → Use Case: use case menstrukturkan langkah interaksi skenario

#### UAS

1. **Aspek Kognitif** (disimpulkan). Konsep: Atensi; Persepsi; Memori dan Batas 7 ± 2.
    - Atensi → Persepsi: informasi yang diperhatikan lalu dipersepsi
    - Persepsi → Memori dan Batas 7 ± 2: yang dipersepsi lalu disimpan dan diingat
2. **Interaksi Emosional** (disimpulkan). Konsep: Emosi dan UX; Model Desain Emosional; Expressive Interface; Frustrating Interface.
    - Emosi dan UX → Model Desain Emosional: model menjelaskan level respons emosional
    - Model Desain Emosional → Expressive Interface: antarmuka memancing emosi positif
    - Model Desain Emosional → Frustrating Interface: desain buruk memicu emosi negatif
3. **Prototyping** (disimpulkan). Konsep: Prototype dan Perannya; Fidelity; Low-Fidelity Prototype; Mid dan High-Fidelity Prototype; Premature Commitment.
    - Prototype dan Perannya → Fidelity: prototype dibedakan menurut kemiripan dengan produk
    - Fidelity → Low-Fidelity Prototype: lo-fi murah untuk eksplorasi awal
    - Fidelity → Mid dan High-Fidelity Prototype: hi-fi untuk menguji detail visual dan interaksi
    - Mid dan High-Fidelity Prototype → Premature Commitment: fidelity tinggi terlalu dini mengunci desain
4. **UI Design Guideline** (disimpulkan). Konsep: Mengenal Pengguna dan Budaya; Prinsip Dasar Desain UI; Discoverability; Pengelompokan Logis.
    - Mengenal Pengguna dan Budaya → Prinsip Dasar Desain UI: prinsip disesuaikan dengan karakter pengguna
    - Prinsip Dasar Desain UI → Discoverability: elemen penting harus mudah ditemukan
    - Prinsip Dasar Desain UI → Pengelompokan Logis: elemen terkait dikelompokkan
5. **Mobile App Design Guideline** (disimpulkan). Konsep: Minimisasi Beban Kognitif; Minimisasi Input Pengguna; Antisipasi Kebutuhan; Decluttering dan Minimalisme.
    - Minimisasi Beban Kognitif → Minimisasi Input Pengguna: input sedikit mengurangi beban
    - Minimisasi Beban Kognitif → Decluttering dan Minimalisme: layar ringkas mengurangi beban
    - Minimisasi Input Pengguna → Antisipasi Kebutuhan: nilai bawaan diisi dari kebutuhan yang diantisipasi

#### Hubungan antartopik

- **Usability Heuristic Nielsen → Aspek Kognitif**
    - Recognition Rather Than Recall → Memori dan Batas 7 ± 2: recognition lebih mudah daripada recall
- **Desain Interaksi → Usability Heuristic Nielsen**
    - Usability dan UX → Sepuluh Heuristik Nielsen: heuristik dipakai untuk menilai usability
- **Desain Interaksi → Interaksi Emosional**
    - Usability dan UX → Emosi dan UX: UX mencakup aspek emosional
- **Desain Interaksi → Konseptualisasi Desain**
    - Conceptual Model → Mental Model: model konseptual desainer vs mental model pengguna
- **Aspek Kognitif → Mobile App Design Guideline**
    - Memori dan Batas 7 ± 2 → Minimisasi Beban Kognitif: kapasitas memori kerja terbatas
- **UI Design Guideline → Mobile App Design Guideline**
    - Prinsip Dasar Desain UI → Decluttering dan Minimalisme: prinsip UI diterapkan pada layar kecil
- **Skenario dan Use Case → Prototyping**
    - Scenario → Prototype dan Perannya: prototype mewujudkan skenario untuk diuji
- **Konseptualisasi Desain → Requirements dan Context of Use**
    - Goal, Task, Action → Goal Pengguna: requirement diturunkan dari goal
- **IF2150: Scenario-Based Modeling → Skenario dan Use Case**
    - Skenario Use Case → Use Case: use case IMK memakai notasi yang sama dengan RPL
- **Requirements dan Context of Use → Skenario dan Use Case**
    - Requirement → Scenario: scenario menghidupkan requirement
- **Aspek Kognitif → UI Design Guideline**
    - Atensi → Discoverability: elemen harus menarik atensi
- **Usability Heuristic Nielsen → UI Design Guideline**
    - Sepuluh Heuristik Nielsen → Prinsip Dasar Desain UI: prinsip UI menerapkan heuristik

## Pengembangan Web

### IF3110 Pengembangan Aplikasi Web (Semester 5)

Catatan UTS (LaTeX, belum Horus) mencakup dek 01–06. Dek 07–10b berada sebelum dek pertama catatan UAS (dek 11), sehingga fasenya disimpulkan UTS.

#### UTS

1. **Pengantar Aplikasi Web** (catatan). Konsep: Client-Server dan Variannya; Aplikasi Internet vs Web; Web Browser dan Web Server.
    - Client-Server dan Variannya → Aplikasi Internet vs Web: aplikasi web adalah client-server di atas protokol Internet
    - Aplikasi Internet vs Web → Web Browser dan Web Server: klien aplikasi web adalah browser
2. **Protokol HTTP** (catatan). Konsep: Struktur Request dan Response; Method GET, POST, dan Lainnya; Status Code; HTTP Header.
    - Struktur Request dan Response → Method GET, POST, dan Lainnya: baris request memuat method
    - Struktur Request dan Response → Status Code: baris response memuat status code
    - Struktur Request dan Response → HTTP Header: metadata pesan dibawa header
3. **HTML dan CSS** (catatan). Konsep: Struktur Dokumen HTML; Elemen Block dan Inline; Elemen Form; Selector dan Cascade CSS; Box Model dan Layout.
    - Struktur Dokumen HTML → Elemen Block dan Inline: dokumen adalah pohon elemen bersarang
    - Elemen Block dan Inline → Elemen Form: form adalah elemen untuk input pengguna
    - Elemen Block dan Inline → Selector dan Cascade CSS: selector memilih elemen yang diberi gaya
    - Elemen Block dan Inline → Box Model dan Layout: setiap elemen dirender sebagai kotak
4. **JavaScript** (catatan). Konsep: JavaScript Engine dan Event Loop; Document Object Model; Variabel, Scope, Hoisting; Tipe Dinamis dan Type Coercion; Event Handling.
    - Variabel, Scope, Hoisting → Tipe Dinamis dan Type Coercion: variabel tidak terikat tipe tetap
    - Document Object Model → Event Handling: handler dipasang pada node DOM
    - JavaScript Engine dan Event Loop → Event Handling: callback event dieksekusi oleh event loop
5. **AJAX** (catatan). Konsep: XMLHttpRequest; Request Asinkron dan Callback; Same-Origin dan Akses Lintas Domain.
    - XMLHttpRequest → Request Asinkron dan Callback: onreadystatechange dipanggil saat respons tiba
    - XMLHttpRequest → Same-Origin dan Akses Lintas Domain: browser membatasi XHR ke origin lain
6. **Server-Side Scripting** (catatan). Konsep: Web Stack; Routing; Template Engine; Form Processing; Model Eksekusi Go dan Goroutine.
    - Web Stack → Routing: server memetakan path ke handler
    - Routing → Template Engine: handler merender template menjadi HTML
    - Routing → Form Processing: handler membaca dan memvalidasi data form
    - Web Stack → Model Eksekusi Go dan Goroutine: server Go melayani tiap request dalam goroutine
7. **State dan Autentikasi** (disimpulkan). Konsep: HTTP Stateless; State lewat URL, Form, Hidden Field; Cookie dan Session; Browser Memory dan Store; Autentikasi Pengguna.
    - HTTP Stateless → State lewat URL, Form, Hidden Field: state dibawa ulang di setiap request
    - HTTP Stateless → Cookie dan Session: cookie mengikat request ke session di server
    - HTTP Stateless → Browser Memory dan Store: state klien disimpan di memori browser
    - Cookie dan Session → Autentikasi Pengguna: session menyimpan identitas setelah login
8. **REST API** (disimpulkan). Konsep: Capabilities Sebelum Path; Resource dan Semantik HTTP; Koleksi Terbatas dan Filter; Error Response yang Actionable; Scope dan Izin Pengguna; Broken Object-Level Authorization.
    - Capabilities Sebelum Path → Resource dan Semantik HTTP: kemampuan dipetakan ke resource dan method
    - Resource dan Semantik HTTP → Koleksi Terbatas dan Filter: koleksi dibatasi dengan pagination dan filter
    - Resource dan Semantik HTTP → Error Response yang Actionable: status code dan body error yang dapat ditindaklanjuti
    - Scope dan Izin Pengguna → Broken Object-Level Authorization: BOLA terjadi jika izin tidak diperiksa per objek
9. **GraphQL** (disimpulkan). Konsep: Schema sebagai Kontrak; Scalar, Object, Enum, Input; Query dan Mutation; Subscription; Resolver dan Masalah N+1.
    - Scalar, Object, Enum, Input → Schema sebagai Kontrak: schema disusun dari tipe
    - Schema sebagai Kontrak → Query dan Mutation: operasi divalidasi terhadap schema
    - Query dan Mutation → Subscription: subscription mengalirkan perubahan ke klien
    - Query dan Mutation → Resolver dan Masalah N+1: resolver per field dapat memicu query berulang
10. **Modern Web Frontend** (disimpulkan). Konsep: Responsive Web Design; Viewport dan Mobile First; Single Page Application.
    - Viewport dan Mobile First → Responsive Web Design: layout menyesuaikan lebar viewport
11. **Web Accessibility** (disimpulkan). Konsep: Prinsip POUR; Struktur dan Semantik; Navigasi Keyboard.
    - Prinsip POUR → Struktur dan Semantik: robust dan perceivable menuntut markup semantik
    - Prinsip POUR → Navigasi Keyboard: operable menuntut semua fungsi dapat diakses keyboard

#### UAS

1. **PWA dan Teknik Komunikasi** ✓ (catatan). Konsep: Karakteristik PWA; Web App Manifest; Service Worker dan Lifecycle; Strategi Cache Offline; Polling dan Long Polling; Server-Sent Events; WebSocket.
    - Karakteristik PWA → Web App Manifest: installable diwujudkan dengan manifest
    - Karakteristik PWA → Service Worker dan Lifecycle: connectivity independent diwujudkan service worker
    - Service Worker dan Lifecycle → Strategi Cache Offline: service worker mencegat fetch dan melayani dari cache
    - Polling dan Long Polling → Server-Sent Events: SSE menghapus request berulang untuk aliran server ke klien
    - Polling dan Long Polling → WebSocket: WebSocket membuka kanal dua arah persisten
2. **WebRTC** ✓ (catatan). Konsep: Akses Kamera dan Mikrofon; Signaling; Offer, Answer, dan ICE; STUN dan TURN.
    - Signaling → Offer, Answer, dan ICE: SDP offer/answer dan kandidat ICE dipertukarkan lewat signaling
    - Offer, Answer, dan ICE → STUN dan TURN: kandidat ICE ditemukan lewat STUN, relay lewat TURN
    - Akses Kamera dan Mikrofon → Offer, Answer, dan ICE: track media dilampirkan ke koneksi peer
3. **Asynchronous Processing** ✓ (catatan). Konsep: Foreground dan Background Work; HTTP 202 Accepted; Siklus Status Job; Event-Driven Architecture; Producer, Broker, Consumer; Skema dan Versi Event; Command vs Event.
    - Foreground dan Background Work → HTTP 202 Accepted: request diterima sekarang, dikerjakan nanti
    - HTTP 202 Accepted → Siklus Status Job: klien memantau status job lewat endpoint terpisah
    - Event-Driven Architecture → Producer, Broker, Consumer: event mengalir dari producer lewat broker ke consumer
    - Producer, Broker, Consumer → Skema dan Versi Event: consumer bergantung pada skema event yang stabil
    - Event-Driven Architecture → Command vs Event: command meminta aksi, event mencatat fakta
4. **Microservices** ✓ (catatan). Konsep: Monolith dan Batasnya; Conway's Law; Scale Cube; Fault Isolation.
    - Monolith dan Batasnya → Conway's Law: struktur sistem mengikuti struktur tim
    - Monolith dan Batasnya → Scale Cube: dekomposisi fungsional adalah sumbu Y scale cube
    - Scale Cube → Fault Isolation: layanan terpisah membatasi dampak kegagalan
5. **Performance Engineering** ✓ (catatan). Konsep: Latency dan Throughput; Persentil vs Rata-Rata; Little's Law dan Utilization; Bottleneck dan Desain Ulang.
    - Latency dan Throughput → Persentil vs Rata-Rata: latency ekor diukur dengan p95/p99
    - Latency dan Throughput → Little's Law dan Utilization: L = λW mengaitkan throughput dan latency
    - Little's Law dan Utilization → Bottleneck dan Desain Ulang: utilisasi tertinggi menentukan bottleneck
6. **Observability** ✓ (catatan). Konsep: Logs, Metrics, Traces; Structured Logging; Correlation ID; Metrics dengan Prometheus; Distributed Tracing.
    - Logs, Metrics, Traces → Structured Logging: log terstruktur dapat dicari per field
    - Structured Logging → Correlation ID: ID yang sama menautkan log satu request
    - Logs, Metrics, Traces → Metrics dengan Prometheus: metrik numerik dikumpulkan dari endpoint /metrics
    - Correlation ID → Distributed Tracing: trace ID mengikuti request antarlayanan
7. **Keamanan dan Privasi Web** ✓ (catatan). Konsep: Vulnerability, Threat, Attack, Control; OWASP Top 10; Same-Origin Policy; Keamanan Cookie dan Session; Injection Attack; XSS dan CSRF; Privasi Data.
    - Vulnerability, Threat, Attack, Control → OWASP Top 10: OWASP mengurutkan kerentanan aplikasi web
    - OWASP Top 10 → Injection Attack: injection adalah kategori OWASP
    - Same-Origin Policy → XSS dan CSRF: XSS dan CSRF memanfaatkan celah batas origin
    - Keamanan Cookie dan Session → XSS dan CSRF: cookie yang dikirim otomatis dimanfaatkan CSRF
    - Vulnerability, Threat, Attack, Control → Privasi Data: privasi melindungi data pribadi dari penyalahgunaan
8. **From Classroom to Production** ✓ (catatan). Konsep: Public API dan Kunci di Server; WebGL dan Three.js; Blockchain dan Ethereum.
    - Public API dan Kunci di Server → Blockchain dan Ethereum: node Ethereum diakses lewat API dengan kunci di server

#### Topik

1. **Four-Eyes Approval** (-). Konsep: Separation of Duties; Four-Eyes Approval.
    - Separation of Duties → Four-Eyes Approval: pengusul dan penyetuju harus orang berbeda
2. **Database dan Integritas Data** (-). Konsep: Transaksi dan ACID; Invariant di Level Database; Migration sebagai Fitur Domain; Connection Pool; SQL Injection dan Validasi SQL; Hak Akses Minimum.
    - Transaksi dan ACID → Migration sebagai Fitur Domain: migration dijalankan atomik dalam satu transaksi
    - Invariant di Level Database → Migration sebagai Fitur Domain: riwayat migration dikunci dengan constraint database
    - Connection Pool → Transaksi dan ACID: transaksi berjalan pada satu koneksi pinjaman pool
    - SQL Injection dan Validasi SQL → Hak Akses Minimum: hak minimum membatasi dampak SQL yang lolos
3. **Pengujian dan Pengiriman** (-). Konsep: Unit Test vs Integration Test; Test Double dan Injeksi Dependensi; Pengujian End-to-End; Load dan Stress Testing k6; Kontainerisasi; Integrasi Berkelanjutan; SAST dengan CodeQL.
    - Unit Test vs Integration Test → Test Double dan Injeksi Dependensi: unit test mengganti dependensi dengan test double
    - Unit Test vs Integration Test → Pengujian End-to-End: e2e menguji seluruh alur di atas unit dan integrasi
    - Kontainerisasi → Integrasi Berkelanjutan: pipeline CI membangun dan menguji image kontainer
    - Integrasi Berkelanjutan → SAST dengan CodeQL: SAST dijalankan otomatis di setiap pipeline

#### Hubungan antartopik

- **Protokol HTTP → AJAX**
    - Struktur Request dan Response → XMLHttpRequest: XHR mengirim request HTTP dari skrip
- **JavaScript → AJAX**
    - JavaScript Engine dan Event Loop → Request Asinkron dan Callback: respons diproses sebagai callback event loop
- **HTML dan CSS → Web Accessibility**
    - Elemen Block dan Inline → Struktur dan Semantik: elemen semantik dibaca teknologi asistif
- **JavaScript → Web Accessibility**
    - Event Handling → Navigasi Keyboard: kontrol kustom harus menangani event keyboard
- **State dan Autentikasi → Four-Eyes Approval**
    - Autentikasi Pengguna → Four-Eyes Approval: persetujuan sah butuh identitas pengguna yang terautentikasi
- **IF2010: Design Pattern → Asynchronous Processing**
    - Observer → Event-Driven Architecture: event-driven memperluas pola observer antarlayanan
- **Protokol HTTP → Asynchronous Processing**
    - Status Code → HTTP 202 Accepted: 202 menyatakan request diterima tetapi belum selesai
- **Server-Side Scripting → Asynchronous Processing**
    - Model Eksekusi Go dan Goroutine → Foreground dan Background Work: pekerjaan lambat dipindah dari handler request
- **IF2240: Integrity Constraints → Database dan Integritas Data**
    - Integritas Entitas dan Referensial → Invariant di Level Database: invariant ditegakkan dengan constraint integritas
- **Four-Eyes Approval → Database dan Integritas Data**
    - Four-Eyes Approval → Migration sebagai Fitur Domain: migration baru masuk antrean setelah disetujui
- **Keamanan dan Privasi Web → Database dan Integritas Data**
    - Injection Attack → SQL Injection dan Validasi SQL: SQL pengguna divalidasi agar tidak menjadi injection
- **IF3140: Transaction → Database dan Integritas Data**
    - ACID → Transaksi dan ACID: sifat ACID yang sama diterapkan di aplikasi
- **IF2224: Compiler dan Recursive Descent → GraphQL**
    - Analisis Sintaks → Schema sebagai Kontrak: query GraphQL diparse terhadap grammar dan schema
- **REST API → GraphQL**
    - Resource dan Semantik HTTP → Schema sebagai Kontrak: GraphQL mengganti banyak endpoint dengan satu schema
- **Pengantar Aplikasi Web → HTML dan CSS**
    - Web Browser dan Web Server → Struktur Dokumen HTML: browser merender dokumen HTML
- **IF2230: Application Layer → Protokol HTTP**
    - HTTP Persistent dan Non-Persistent → Struktur Request dan Response: HTTP dilihat dari sisi aplikasi web
- **Pengantar Aplikasi Web → Protokol HTTP**
    - Client-Server dan Variannya → Struktur Request dan Response: HTTP adalah protokol aplikasi client-server web
- **HTML dan CSS → JavaScript**
    - Struktur Dokumen HTML → Document Object Model: DOM adalah representasi pohon dokumen HTML
- **IF2230: Network Security → Keamanan dan Privasi Web**
    - Confidentiality, Integrity, Availability → Vulnerability, Threat, Attack, Control: kontrol keamanan aplikasi melindungi CIA
    - Sertifikat, CA, dan TLS → Keamanan Cookie dan Session: cookie Secure hanya dikirim lewat TLS
- **IF2240: SQL → Keamanan dan Privasi Web**
    - Struktur SELECT-FROM-WHERE → Injection Attack: SQL injection menyisipkan teks ke query
- **AJAX → Keamanan dan Privasi Web**
    - Same-Origin dan Akses Lintas Domain → Same-Origin Policy: CORS melonggarkan same-origin secara terkendali
- **Server-Side Scripting → Keamanan dan Privasi Web**
    - Form Processing → Injection Attack: input form yang tidak divalidasi memicu injection
- **State dan Autentikasi → Keamanan dan Privasi Web**
    - Cookie dan Session → Keamanan Cookie dan Session: atribut HttpOnly, Secure, SameSite
- **Asynchronous Processing → Microservices**
    - Producer, Broker, Consumer → Fault Isolation: komunikasi asinkron memisahkan kegagalan layanan
- **REST API → Microservices**
    - Capabilities Sebelum Path → Monolith dan Batasnya: batas layanan mengikuti kapabilitas bisnis
- **AJAX → Modern Web Frontend**
    - Request Asinkron dan Callback → Single Page Application: SPA memuat data tanpa reload halaman
- **HTML dan CSS → Modern Web Frontend**
    - Box Model dan Layout → Responsive Web Design: layout responsif mengatur kotak per lebar layar
- **Microservices → Observability**
    - Scale Cube → Distributed Tracing: request melintasi banyak layanan sehingga perlu tracing
- **IF2230: Transport Layer → Pengantar Aplikasi Web**
    - Port, Socket, Demultiplexing → Client-Server dan Variannya: aplikasi web berkomunikasi lewat socket TCP
- **IF2010: Prinsip SOLID → Pengujian dan Pengiriman**
    - Dependency Inversion → Test Double dan Injeksi Dependensi: injeksi dependensi memungkinkan test double
- **IF2150: Software Testing → Pengujian dan Pengiriman**
    - Unit, Integrasi, Sistem → Unit Test vs Integration Test: tingkat unit dan integrasi dari RPL
- **Keamanan dan Privasi Web → Pengujian dan Pengiriman**
    - OWASP Top 10 → SAST dengan CodeQL: SAST mencari kerentanan kategori OWASP di kode
- **Performance Engineering → Pengujian dan Pengiriman**
    - Latency dan Throughput → Load dan Stress Testing k6: load test mengukur latency dan throughput di bawah beban
- **IF2120: Nilai Ekspektasi → Performance Engineering**
    - Variansi dan Simpangan Baku → Persentil vs Rata-Rata: sebaran latency diringkas dengan persentil, bukan rata-rata
- **IF2230: Congestion Control → Performance Engineering**
    - FIFO dan Fair Queuing → Little's Law dan Utilization: antrean menentukan latency di bawah beban
- **Asynchronous Processing → Performance Engineering**
    - Siklus Status Job → Latency dan Throughput: latency request dipisah dari waktu proses job
- **JavaScript → From Classroom to Production**
    - Document Object Model → WebGL dan Three.js: Three.js menggambar ke elemen canvas di DOM
- **Keamanan dan Privasi Web → From Classroom to Production**
    - Vulnerability, Threat, Attack, Control → Public API dan Kunci di Server: kunci API tidak boleh dikirim ke klien
- **Performance Engineering → From Classroom to Production**
    - Bottleneck dan Desain Ulang → Public API dan Kunci di Server: panggilan API pihak ketiga perlu cache dan batas laju
- **IF2230: Transport Layer → PWA dan Teknik Komunikasi**
    - TCP Reliable Byte Stream → WebSocket: WebSocket berjalan di atas koneksi TCP
- **AJAX → PWA dan Teknik Komunikasi**
    - Request Asinkron dan Callback → Polling dan Long Polling: polling adalah AJAX berkala
- **Modern Web Frontend → PWA dan Teknik Komunikasi**
    - Single Page Application → Karakteristik PWA: PWA adalah aplikasi web yang berperilaku seperti native
- **IF2010: Interface Java → REST API**
    - Interface → Capabilities Sebelum Path: API adalah kontrak antarmuka antarsistem
- **Protokol HTTP → REST API**
    - Method GET, POST, dan Lainnya → Resource dan Semantik HTTP: REST memakai semantik method HTTP
    - Status Code → Error Response yang Actionable: error dikomunikasikan lewat status code
- **State dan Autentikasi → REST API**
    - Autentikasi Pengguna → Scope dan Izin Pengguna: izin diperiksa untuk pengguna terautentikasi
- **HTML dan CSS → Server-Side Scripting**
    - Elemen Form → Form Processing: server menerima data form
- **Protokol HTTP → Server-Side Scripting**
    - Method GET, POST, dan Lainnya → Routing: router mencocokkan method dan path
- **Protokol HTTP → State dan Autentikasi**
    - HTTP Header → Cookie dan Session: cookie dikirim lewat header Set-Cookie/Cookie
    - Struktur Request dan Response → HTTP Stateless: tiap request berdiri sendiri
- **IF2230: Network Layer IP → WebRTC**
    - CIDR dan Subnetting → STUN dan TURN: STUN menemukan alamat publik di balik NAT
- **IF2230: Transport Layer → WebRTC**
    - UDP → Offer, Answer, dan ICE: media WebRTC dikirim di atas UDP
- **PWA dan Teknik Komunikasi → WebRTC**
    - WebSocket → Signaling: signaling umumnya memakai WebSocket

## Humaniora

### Agama dan Etika Islam (Semester 3)

Belum ada catatan dan cakupan ujian tidak diketahui, sehingga fase dibiarkan kosong (aturan P3).

#### Topik

1. **Konsep Manusia dalam Islam** (-). Konsep: Manusia Perspektif Barat; Manusia Perspektif Al-Qur'an; Hakikat Manusia dalam Islam; Peran dan Tanggung Jawab Kosmik.
    - Manusia Perspektif Al-Qur'an → Hakikat Manusia dalam Islam: hakikat manusia dirumuskan dari Al-Qur'an
    - Manusia Perspektif Barat → Hakikat Manusia dalam Islam: pandangan Barat menjadi pembanding
    - Hakikat Manusia dalam Islam → Peran dan Tanggung Jawab Kosmik: hakikat menentukan peran dan tanggung jawab
2. **Hakikat Tauhid** (-). Konsep: Makna Tauhid; Tauhid sebagai Ruh Ketakwaan; Tauhid dan Kesalehan Sosial.
    - Makna Tauhid → Tauhid sebagai Ruh Ketakwaan: pengesaan Allah menjadi dasar takwa
    - Tauhid sebagai Ruh Ketakwaan → Tauhid dan Kesalehan Sosial: takwa terwujud dalam perilaku sosial
3. **Islam Wasathiyyah** (-). Konsep: Makna Bahasa dan Istilah Wasathiyyah; Posisi Tengah dan Seimbang.
    - Makna Bahasa dan Istilah Wasathiyyah → Posisi Tengah dan Seimbang: wasth berarti titik tengah antara dua sisi
4. **Tasamuh** (-). Konsep: Makna Toleransi; Etika Toleransi Sosial Beragama.
    - Makna Toleransi → Etika Toleransi Sosial Beragama: toleransi diterapkan pada perbedaan agama
5. **Al-Qur'an sebagai Sumber Ajaran** (-). Konsep: Kedudukan Al-Qur'an sebagai Sumber Pokok; Peran dan Otoritas Al-Qur'an.
    - Kedudukan Al-Qur'an sebagai Sumber Pokok → Peran dan Otoritas Al-Qur'an: sumber pokok menjadi otoritas tertinggi ajaran
6. **Sunah sebagai Sumber Ajaran** (-). Konsep: Makna Sunah; Sunah Qauliyyah, Fi'liyyah, Taqririyyah; Fungsi Sunah terhadap Al-Qur'an.
    - Makna Sunah → Sunah Qauliyyah, Fi'liyyah, Taqririyyah: sunah dibagi menurut perkataan, perbuatan, persetujuan Nabi
    - Makna Sunah → Fungsi Sunah terhadap Al-Qur'an: sunah menjelaskan dan merinci Al-Qur'an
7. **Ijtihad** (-). Konsep: Hakikat Ijtihad; Metode Penetapan Hukum.
    - Hakikat Ijtihad → Metode Penetapan Hukum: ijtihad menyimpulkan hukum dari sumber-sumber hukum
8. **Islam, Politik, dan Demokrasi** (-). Konsep: Politik dan Siyasah; Islam dan Demokrasi.
    - Politik dan Siyasah → Islam dan Demokrasi: demokrasi dinilai dengan prinsip siyasah
9. **Islam dan Sains-Teknologi** (-). Konsep: Sains, Teknologi, dan Seni; Pandangan Islam terhadap Sainteks.
    - Sains, Teknologi, dan Seni → Pandangan Islam terhadap Sainteks: definisi sainteks menjadi dasar penilaiannya
10. **Ekonomi Islam** (-). Konsep: Wawasan Ekonomi Islam; Etika Berekonomi.
    - Wawasan Ekonomi Islam → Etika Berekonomi: nilai dan norma Islam menjadi etika transaksi

#### Hubungan antartopik

- **Ijtihad → Ekonomi Islam**
    - Metode Penetapan Hukum → Wawasan Ekonomi Islam: institusi ekonomi baru ditetapkan lewat ijtihad
- **Sunah sebagai Sumber Ajaran → Ijtihad**
    - Fungsi Sunah terhadap Al-Qur'an → Hakikat Ijtihad: ijtihad bersumber pada Al-Qur'an dan sunah
- **Ijtihad → Islam, Politik, dan Demokrasi**
    - Metode Penetapan Hukum → Politik dan Siyasah: persoalan politik diputuskan dengan ijtihad
- **Ijtihad → Islam dan Sains-Teknologi**
    - Metode Penetapan Hukum → Pandangan Islam terhadap Sainteks: sikap terhadap teknologi baru ditetapkan lewat ijtihad
- **Hakikat Tauhid → Konsep Manusia dalam Islam**
    - Makna Tauhid → Peran dan Tanggung Jawab Kosmik: peran manusia sebagai hamba bertumpu pada tauhid
- **Al-Qur'an sebagai Sumber Ajaran → Sunah sebagai Sumber Ajaran**
    - Kedudukan Al-Qur'an sebagai Sumber Pokok → Fungsi Sunah terhadap Al-Qur'an: sunah berfungsi sebagai penjelas Al-Qur'an
- **Islam Wasathiyyah → Tasamuh**
    - Posisi Tengah dan Seimbang → Etika Toleransi Sosial Beragama: sikap tengah melahirkan toleransi

## Ekstrakurikuler

### Bahasa C (Extracurricular)

Catatan Obsidian lama, belum berformat Horus.

#### Topik

1. **Pointer dan Array C** (-). Konsep: Alamat Memori dan Operator &; Pointer dan Dereferensi; Tipe Pointer dan Aritmetika; Pointer dan Array; Pointer dan String.
    - Alamat Memori dan Operator & → Pointer dan Dereferensi: pointer menyimpan alamat, * mengambil isinya
    - Pointer dan Dereferensi → Tipe Pointer dan Aritmetika: tipe menentukan ukuran langkah aritmetika pointer
    - Tipe Pointer dan Aritmetika → Pointer dan Array: a[i] setara dengan *(a + i)
    - Pointer dan Array → Pointer dan String: string adalah array char diakhiri '\0'

#### Hubungan antartopik

- **IF1210: ADT List Berkait → Pointer dan Array C**
    - Node dan Pointer Next → Pointer dan Dereferensi: node berkait disambung dengan pointer

### Cybersecurity: Fondasi (Extracurricular)

Domain Fondasi dari katalog sumber belajar Cybersecurity (T01 sampai T04, T08, T33). Sumber nyata per Materi tercantum di halaman Sumber.

#### Topik

1. **Komputer dan Sistem Operasi** ✓ (-). Konsep: Virtualisasi sumber daya; Process; User mode, kernel mode, dan system call; Timer interrupt dan context switch; Address space dan isolation; File dan file descriptor; Kernel monolitik dan microkernel; Intel ME dan AMD PSP.
    - Virtualisasi sumber daya → Process: process adalah abstraksi OS untuk virtualisasi CPU
    - Virtualisasi sumber daya → Address space dan isolation: address space adalah abstraksi OS untuk virtualisasi memori
    - Process → User mode, kernel mode, dan system call: user mode membatasi apa yang boleh dilakukan process tanpa bantuan OS
    - Process → Timer interrupt dan context switch: context switch menyimpan dan memulihkan register context sebuah process
    - User mode, kernel mode, dan system call → Timer interrupt dan context switch: timer interrupt masuk ke kernel lewat trap dan kembali lewat return-from-trap
    - Process → File dan file descriptor: file descriptor adalah integer pribadi per process yang merujuk open file table
    - User mode, kernel mode, dan system call → Kernel monolitik dan microkernel: desain kernel menentukan layanan mana yang berjalan di kernel mode
    - Address space dan isolation → Kernel monolitik dan microkernel: kernel monolitik menjalankan semua layanan dalam satu address space privileged
    - User mode, kernel mode, dan system call → Intel ME dan AMD PSP: ME dan PSP berjalan di luar kendali kernel mode OS dan sebelum OS berjalan
2. **Dasar Jaringan** ✓ (-). Konsep: Alamat IP publik dan privat; CIDR dan subnetting; Port, TCP dan UDP; Routing dan NAT; Firewall stateful dan default deny; Model OSI dan TCP/IP; Request HTTPS: DNS, TCP, TLS, HTTP; IP sebagai identitas yang lemah.
    - Alamat IP publik dan privat → CIDR dan subnetting: prefix dan blok dihitung dari bit alamat IPv4 32 bit
    - Alamat IP publik dan privat → Routing dan NAT: NAT menerjemahkan alamat privat ke alamat publik router
    - CIDR dan subnetting → Routing dan NAT: route table memilih blok tujuan dengan prefix paling spesifik
    - CIDR dan subnetting → Firewall stateful dan default deny: source pada aturan allow ditulis sebagai blok CIDR atau 0.0.0.0/0
    - Port, TCP dan UDP → Firewall stateful dan default deny: aturan menyebut protokol dan port; status koneksi berasal dari handshake TCP
    - Port, TCP dan UDP → Model OSI dan TCP/IP: lapisan transport dan network didefinisikan melalui TCP, UDP, dan IP
    - Port, TCP dan UDP → Request HTTPS: DNS, TCP, TLS, HTTP: request HTTPS membuka koneksi TCP ke port 443 sebelum TLS
    - Routing dan NAT → IP sebagai identitas yang lemah: NAT dan CGNAT membuat banyak orang berbagi satu alamat publik
    - Firewall stateful dan default deny → IP sebagai identitas yang lemah: firewall origin hanya melihat peer, yaitu alamat CDN
    - Request HTTPS: DNS, TCP, TLS, HTTP → IP sebagai identitas yang lemah: reverse proxy memecah satu request menjadi dua koneksi
    - Model OSI dan TCP/IP → IP sebagai identitas yang lemah: header klien hanya dapat ditambah komponen lapisan 7 yang membaca HTTP
3. **Prinsip Keamanan** ✓ (-). Konsep: Triad CIA; Trade-off antarproperti CIA; Prinsip desain keamanan dan risiko; Kontrol per properti dan celahnya; Kosakata ancaman; CVE, CVSS, dan KEV; Kepatuhan berbeda dari keamanan; Red/blue team dan izin tertulis.
    - Triad CIA → Trade-off antarproperti CIA: trade-off adalah tarik-menarik antara confidentiality, integrity, dan availability
    - Triad CIA → Prinsip desain keamanan dan risiko: setiap keputusan keamanan adalah trade-off antara properti CIA dan biaya
    - Kosakata ancaman → Prinsip desain keamanan dan risiko: rumus risiko memakai threat dan vulnerability
    - Prinsip desain keamanan dan risiko → Kontrol per properti dan celahnya: memetakan kontrol memerlukan pengertian control sebagai safeguard
    - Triad CIA → Kontrol per properti dan celahnya: setiap kontrol dipetakan ke properti CIA yang dilindunginya
    - Triad CIA → Kosakata ancaman: malware didefinisikan sebagai perangkat lunak yang merusak C, I, atau A
    - Kosakata ancaman → CVE, CVSS, dan KEV: CVE mencatat vulnerability dan KEV mencatat exploitation yang sudah didefinisikan
    - Triad CIA → CVE, CVSS, dan KEV: vektor CVSS memuat dampak pada C, I, dan A
    - Triad CIA → Kepatuhan berbeda dari keamanan: Trust Services Criteria SOC 2 memuat security, availability, dan confidentiality
    - Kosakata ancaman → Red/blue team dan izin tertulis: red team mengemulasikan serangan adversary yang dijelaskan dengan kosakata ini
4. **Pemrograman dan Scripting** ✓ (-). Konsep: Shell dan perintah; Stream, pipe, dan redirect; Environment variable dan PATH; Exit code; Script aman: strict mode dan quoting; Alur kontrol, fungsi, dan modul Python; HTTP, API, dan JSON; Token, scope, dan rotasi.
    - Shell dan perintah → Stream, pipe, dan redirect: pipe dan redirect adalah sintaks shell yang menyambung kanal antarperintah
    - Shell dan perintah → Environment variable dan PATH: PATH menentukan program mana yang dijalankan oleh nama perintah
    - Shell dan perintah → Exit code: exit code adalah angka yang dikembalikan setiap perintah saat selesai
    - Exit code → Script aman: strict mode dan quoting: strict mode menghentikan script berdasarkan exit code bukan nol
    - Stream, pipe, dan redirect → Script aman: strict mode dan quoting: pipefail mengatur status pipeline yang menyembunyikan kegagalan sisi kiri
    - Environment variable dan PATH → Script aman: strict mode dan quoting: guard variabel kosong dan PATH absolut pada job terjadwal bertumpu pada variabel
    - Shell dan perintah → Alur kontrol, fungsi, dan modul Python: sys.argv dan argparse membaca argumen yang diteruskan shell ke script
    - HTTP, API, dan JSON → Token, scope, dan rotasi: token dikirim di header Authorization dan ditolak dengan kode 401 atau 403
5. **Keterampilan Profesional** ✓ (-). Konsep: Ticket dan triage; Severity dan priority; Change request; Kontrol jalur emergency; Runbook dan on-call; Post-mortem blameless; Permintaan akses least privilege; Peran di sekitar keamanan.
    - Ticket dan triage → Severity dan priority: severity dan priority ditetapkan pada ticket saat triage
    - Ticket dan triage → Change request: field Reason pada change request merujuk nomor ticket
    - Change request → Kontrol jalur emergency: kontrol memeriksa field wajib change record dan tipe emergency
    - Runbook dan on-call → Post-mortem blameless: catatan bertimestamp selama on-call menjadi timeline post-mortem
    - Change request → Post-mortem blameless: contoh post-mortem menelusuri penyebab ke field change record yang tidak ada
    - Ticket dan triage → Permintaan akses least privilege: access request menyebut nomor ticket sebagai alasan kebutuhan akses
    - Runbook dan on-call → Peran di sekitar keamanan: peran SRE dan SOC didefinisikan lewat on-call, triage, dan laporan insiden
6. **Git dan Format Data** ✓ (-). Konsep: Commit, branch, dan merge; GitHub dan pull request; Code review; CI check; JSON, YAML, dan HCL; Documentation as code.
    - Commit, branch, dan merge → GitHub dan pull request: pull request mengusulkan penggabungan sebuah branch
    - GitHub dan pull request → Code review: code review berlangsung pada pull request
    - GitHub dan pull request → CI check: CI menjalankan pemeriksaan otomatis pada setiap pull request
    - JSON, YAML, dan HCL → CI check: konfigurasi pipeline CI ditulis dalam YAML
    - Commit, branch, dan merge → Documentation as code: dokumentasi dilacak sebagai commit seperti kode

#### Hubungan antartopik

- **Komputer dan Sistem Operasi → Dasar Jaringan**
    - Process → Port, TCP dan UDP: port yang listen dimiliki oleh sebuah process
- **IF2230: Application Layer → Dasar Jaringan**
    - DNS → Request HTTPS: DNS, TCP, TLS, HTTP: langkah pertama request adalah resolusi nama lewat DNS
- **IF2230: Network Security → Dasar Jaringan**
    - Sertifikat, CA, dan TLS → Request HTTPS: DNS, TCP, TLS, HTTP: TLS membuktikan identitas server dengan sertifikat dari CA
- **IF2230: Transport Layer → Dasar Jaringan**
    - Three-Way Handshake dan Teardown → Firewall stateful dan default deny: koneksi baru dibedakan dari balasan lewat handshake TCP
- **IF2130: Pendahuluan Sistem Operasi → Komputer dan Sistem Operasi**
    - Interrupt dan Interrupt Vector → Timer interrupt dan context switch: timer interrupt adalah interrupt yang mengembalikan kontrol ke OS
- **IF2130: Proses dan IPC → Komputer dan Sistem Operasi**
    - Penciptaan dan Terminasi Proses → File dan file descriptor: setelah fork, parent dan child berbagi entri open file table
- **IF2130: Struktur Sistem Operasi → Komputer dan Sistem Operasi**
    - Layanan Sistem Operasi → Kernel monolitik dan microkernel: desain kernel memilih layanan OS yang masuk ke kernel
- **Pemrograman dan Scripting → Git dan Format Data**
    - Shell dan perintah → Commit, branch, dan merge: perintah Git dijalankan di shell
- **Prinsip Keamanan → Keterampilan Profesional**
    - Prinsip desain keamanan dan risiko → Permintaan akses least privilege: permintaan akses dibatasi dengan least privilege
- **Dasar Jaringan → Pemrograman dan Scripting**
    - Request HTTPS: DNS, TCP, TLS, HTTP → HTTP, API, dan JSON: request API dikirim sebagai request HTTP di atas TCP dan TLS
- **Prinsip Keamanan → Pemrograman dan Scripting**
    - Prinsip desain keamanan dan risiko → Token, scope, dan rotasi: scope token menerapkan least privilege
- **IF1210: Modularitas Program → Pemrograman dan Scripting**
    - Fungsi → Alur kontrol, fungsi, dan modul Python: def menulis fungsi dengan parameter dan nilai kembali
- **IF1210: Skema Pemrosesan Sekuensial → Pemrograman dan Scripting**
    - Pengulangan (Loop) → Alur kontrol, fungsi, dan modul Python: loop for Python mengulang badan untuk setiap elemen sekuens

### Cybersecurity: Identitas dan Kriptografi (Extracurricular)

Kerangka dari katalog sumber belajar Cybersecurity (T07, T10, T32); isi Materi belum ditulis.

#### Topik

1. **Kriptografi** ✓ (-). Konsep: Enkripsi simetris dan asimetris; Hashing dan salting; Digital signature; PKI dan certificate; TLS; Key management; Disk encryption; Penyimpanan password.
    - Enkripsi simetris dan asimetris → Digital signature: signature memakai private key dari pasangan asimetris
    - Hashing dan salting → Digital signature: yang ditandatangani adalah hash dari pesan
    - Digital signature → PKI dan certificate: CA menandatangani certificate dengan digital signature
    - PKI dan certificate → TLS: server TLS membuktikan identitasnya dengan certificate
    - Enkripsi simetris dan asimetris → TLS: TLS mengenkripsi data dengan kunci simetris hasil handshake
    - Enkripsi simetris dan asimetris → Key management: key management mengelola kunci enkripsi sepanjang umurnya
    - Enkripsi simetris dan asimetris → Disk encryption: disk encryption memakai enkripsi simetris pada seluruh volume
    - Hashing dan salting → Penyimpanan password: password disimpan sebagai hash bersalt
2. **Identitas dan Manajemen Akses** ✓ (-). Konsep: Faktor autentikasi dan MFA; Password manager dan passkey; Hardware key FIDO2; SSO, SAML, dan OIDC/OAuth; Otorisasi RBAC; Privileged access management; Secrets manager; Zero trust dan ZTNA.
    - Faktor autentikasi dan MFA → Hardware key FIDO2: hardware key adalah faktor possession dalam MFA
    - Faktor autentikasi dan MFA → Password manager dan passkey: password adalah faktor knowledge yang dapat diganti passkey
    - Faktor autentikasi dan MFA → SSO, SAML, dan OIDC/OAuth: identity provider SSO menerapkan MFA sekali untuk banyak aplikasi
    - Otorisasi RBAC → Privileged access management: PAM membatasi role berhak tinggi
    - SSO, SAML, dan OIDC/OAuth → Zero trust dan ZTNA: zero trust memverifikasi identitas dari IdP pada setiap akses
    - Otorisasi RBAC → Zero trust dan ZTNA: zero trust memberi akses minimum per permintaan
3. **Arsitektur Keamanan** ✓ (-). Konsep: Prinsip arsitektur keamanan; Reference architecture; Zero trust architecture; Klasifikasi data; Enkripsi at rest dan in transit; Key management skala besar; Jaringan enterprise; Desain resiliensi.
    - Prinsip arsitektur keamanan → Reference architecture: reference architecture menerapkan prinsip pada pola baku
    - Prinsip arsitektur keamanan → Zero trust architecture: ZTA menerapkan prinsip tanpa kepercayaan implisit
    - Prinsip arsitektur keamanan → Desain resiliensi: resiliensi menerapkan prinsip availability pada desain
    - Klasifikasi data → Enkripsi at rest dan in transit: tingkat klasifikasi menentukan data yang wajib dienkripsi
    - Enkripsi at rest dan in transit → Key management skala besar: enkripsi di banyak sistem memerlukan KMS terpusat
    - Jaringan enterprise → Zero trust architecture: ZTA mengatur akses antarsegmen jaringan enterprise

#### Hubungan antartopik

- **Identitas dan Manajemen Akses → Arsitektur Keamanan**
    - Zero trust dan ZTNA → Zero trust architecture: ZTA memperluas zero trust ke seluruh arsitektur
- **Kriptografi → Arsitektur Keamanan**
    - Key management → Key management skala besar: KMS menerapkan key management untuk banyak sistem
- **Cybersecurity: Jaringan dan Monitoring: Keamanan Jaringan → Arsitektur Keamanan**
    - Segmentasi dan DMZ → Jaringan enterprise: jaringan enterprise disusun dari segmen dan DMZ
- **Cybersecurity: Sistem dan Platform: Hardening dan Endpoint → Arsitektur Keamanan**
    - Secure baseline dan CIS Benchmarks → Reference architecture: reference architecture memuat baseline endpoint
- **Cybersecurity: Tata Kelola dan Domain Khusus: GRC dan Kebijakan Keamanan → Arsitektur Keamanan**
    - Risk assessment → Prinsip arsitektur keamanan: prinsip arsitektur diturunkan dari hasil risk assessment
- **Cybersecurity: Web dan Cloud: Keamanan Cloud dan DevSecOps → Arsitektur Keamanan**
    - Miskonfigurasi cloud IAM → Reference architecture: reference architecture cloud memuat desain IAM
- **Kriptografi → Identitas dan Manajemen Akses**
    - Key management → Secrets manager: secrets manager menyimpan kunci dan token terenkripsi
    - Digital signature → SSO, SAML, dan OIDC/OAuth: assertion SAML dan token OIDC ditandatangani
    - Enkripsi simetris dan asimetris → Password manager dan passkey: passkey memakai pasangan kunci asimetris
- **Cybersecurity: Sistem dan Platform: Administrasi Linux → Identitas dan Manajemen Akses**
    - User, group, dan sudo → Privileged access management: sudo adalah bentuk dasar akses berhak tinggi
- **IF3110: State dan Autentikasi → Identitas dan Manajemen Akses**
    - Autentikasi Pengguna → Faktor autentikasi dan MFA: MFA menambah faktor pada autentikasi pengguna
- **IF3140: Database Security → Identitas dan Manajemen Akses**
    - DAC Grant dan Revoke → Otorisasi RBAC: RBAC memberikan hak ke role, bukan langsung ke pengguna
- **Cybersecurity: Fondasi: Komputer dan Sistem Operasi → Kriptografi**
    - File dan file descriptor → Disk encryption: disk encryption melindungi berkas di bawah lapisan file system
- **Cybersecurity: Fondasi: Prinsip Keamanan → Kriptografi**
    - Triad CIA → Enkripsi simetris dan asimetris: enkripsi melindungi confidentiality

### Cybersecurity: Jaringan dan Monitoring (Extracurricular)

Kerangka dari katalog sumber belajar Cybersecurity (T11, T16, T17); isi Materi belum ditulis.

#### Topik

1. **Keamanan Jaringan** ✓ (-). Konsep: Jenis firewall; Segmentasi dan DMZ; VPN; IDS dan IPS; Network access control; Keamanan wireless; Rate limiting; ARP spoofing, MITM, dan DoS.
    - Jenis firewall → Segmentasi dan DMZ: DMZ dipisahkan dari jaringan internal oleh aturan firewall
    - Segmentasi dan DMZ → Network access control: NAC menempatkan perangkat ke segmen sesuai identitasnya
    - ARP spoofing, MITM, dan DoS → IDS dan IPS: IDS mengenali pola serangan jaringan yang sudah dikenal
    - ARP spoofing, MITM, dan DoS → Rate limiting: rate limiting membatasi dampak DoS
    - ARP spoofing, MITM, dan DoS → Keamanan wireless: enkripsi wireless menahan penyadapan MITM
2. **Analisis Trafik dan NSM** ✓ (-). Konsep: Packet capture; Filter Wireshark dan follow stream; tcpdump; Log Zeek; NetFlow; Alert Suricata; Scan, beacon, dan exfiltration; Trafik Tor, I2P, dan VPN.
    - Packet capture → Filter Wireshark dan follow stream: Wireshark membaca hasil packet capture
    - Packet capture → tcpdump: tcpdump merekam packet capture dari antarmuka
    - Packet capture → Log Zeek: Zeek mengubah packet capture menjadi log koneksi
    - Packet capture → Alert Suricata: Suricata memeriksa paket terhadap rule
    - Log Zeek → Scan, beacon, dan exfiltration: beacon dan exfiltration dikenali dari log koneksi
    - NetFlow → Scan, beacon, dan exfiltration: volume flow menunjukkan exfiltration
    - Log Zeek → Trafik Tor, I2P, dan VPN: trafik Tor dikenali dari metadata koneksi di log
3. **SIEM dan Detection Engineering** ✓ (-). Konsep: Sumber log; Log pipeline; SIEM; Correlation rule; Sigma; Alert triage; Tuning false positive; Mini SOC dan dashboard.
    - Sumber log → Log pipeline: pipeline mengumpulkan dan menormalkan log dari sumbernya
    - Log pipeline → SIEM: SIEM menerima log hasil pipeline
    - SIEM → Correlation rule: correlation rule dijalankan atas data di SIEM
    - Correlation rule → Sigma: Sigma menulis rule deteksi dalam format netral
    - Correlation rule → Alert triage: alert lahir dari rule yang terpenuhi
    - Alert triage → Tuning false positive: tuning memakai hasil triage atas alert yang salah
    - SIEM → Mini SOC dan dashboard: mini SOC dibangun di atas satu SIEM

#### Hubungan antartopik

- **Cybersecurity: Fondasi: Dasar Jaringan → Analisis Trafik dan NSM**
    - Port, TCP dan UDP → Packet capture: paket dibaca menurut header IP, TCP, dan UDP
- **Keamanan Jaringan → Analisis Trafik dan NSM**
    - IDS dan IPS → Alert Suricata: Suricata adalah IDS dan IPS berbasis rule
    - VPN → Trafik Tor, I2P, dan VPN: deteksi VPN mengenali pola tunnel VPN
- **IF2230: Layer dan Protokol → Analisis Trafik dan NSM**
    - Enkapsulasi dan Demultiplexing → Packet capture: isi capture dibaca dengan membuka header tiap lapis
- **Cybersecurity: Fondasi: Dasar Jaringan → Keamanan Jaringan**
    - Firewall stateful dan default deny → Jenis firewall: jenis firewall memperluas firewall stateful dan default deny
    - Routing dan NAT → VPN: VPN membungkus paket dan merutekannya lewat tunnel
    - Model OSI dan TCP/IP → ARP spoofing, MITM, dan DoS: ARP spoofing menyerang lapisan 2 dan DoS lapisan 3 sampai 7
- **Cybersecurity: Fondasi: Prinsip Keamanan → Keamanan Jaringan**
    - Prinsip desain keamanan dan risiko → Segmentasi dan DMZ: segmentasi menerapkan defense in depth
- **Cybersecurity: Sistem dan Platform: Administrasi Linux → Keamanan Jaringan**
    - SSH dan perintah jaringan → Rate limiting: rate limiting melindungi login SSH dari brute force
- **IF2230: Network Layer IP → Keamanan Jaringan**
    - DHCP dan ARP → ARP spoofing, MITM, dan DoS: ARP spoofing memalsukan pemetaan IP ke MAC di tabel ARP
- **IF2230: Wireless Network → Keamanan Jaringan**
    - IEEE 802.11 → Keamanan wireless: keamanan wireless melindungi link 802.11
- **Analisis Trafik dan NSM → SIEM dan Detection Engineering**
    - Log Zeek → Sumber log: log Zeek menjadi sumber log jaringan
- **Cybersecurity: Sistem dan Platform: Administrasi Linux → SIEM dan Detection Engineering**
    - journald dan /var/log → Sumber log: journald dan /var/log menjadi sumber log OS
- **Cybersecurity: Tata Kelola dan Domain Khusus: Threat Modeling → SIEM dan Detection Engineering**
    - MITRE ATT&CK dan ATLAS → Correlation rule: rule deteksi dipetakan ke teknik MITRE ATT&CK

### Cybersecurity: Ofensif (Red Team) (Extracurricular)

Kerangka dari katalog sumber belajar Cybersecurity (T19, T23, T27, T28, T29); isi Materi belum ditulis.

#### Topik

1. **Recon dan Manajemen Kerentanan** ✓ (-). Konsep: OSINT; Recon pasif dan aktif; Scanning dengan Nmap; Enumerasi service dan versi; Vulnerability scanner; Prioritisasi KEV dan EPSS; Remediasi dan verifikasi; Siklus manajemen kerentanan.
    - OSINT → Recon pasif dan aktif: OSINT adalah bentuk recon pasif
    - Recon pasif dan aktif → Scanning dengan Nmap: Nmap adalah alat recon aktif
    - Scanning dengan Nmap → Enumerasi service dan versi: enumerasi versi berjalan pada port yang terbuka
    - Enumerasi service dan versi → Vulnerability scanner: scanner mencocokkan versi service dengan CVE
    - Vulnerability scanner → Prioritisasi KEV dan EPSS: temuan scanner diurutkan menurut KEV dan EPSS
    - Prioritisasi KEV dan EPSS → Remediasi dan verifikasi: remediasi dikerjakan menurut urutan prioritas
    - Remediasi dan verifikasi → Siklus manajemen kerentanan: siklus mengulang scan, prioritas, dan remediasi
2. **Penetration Testing** ✓ (-). Konsep: PTES dan OWASP WSTG; Scoping dan rules of engagement; Eksploitasi dengan Metasploit; Password attack; Privilege escalation; Serangan Active Directory; Post-exploitation dan pivoting; Dasar C2.
    - PTES dan OWASP WSTG → Scoping dan rules of engagement: scoping adalah tahap pertama metodologi
    - Scoping dan rules of engagement → Eksploitasi dengan Metasploit: eksploitasi hanya pada target dalam scope
    - Eksploitasi dengan Metasploit → Privilege escalation: privilege escalation dimulai dari foothold hasil eksploitasi
    - Privilege escalation → Post-exploitation dan pivoting: post-exploitation memakai hak yang sudah dinaikkan
    - Post-exploitation dan pivoting → Dasar C2: C2 menjaga kendali selama post-exploitation
    - Password attack → Serangan Active Directory: serangan AD memakai hash dan password yang dicuri
3. **Analisis Malware** ✓ (-). Konsep: Lab analisis yang aman; Static analysis dan YARA; Dynamic analysis; Assembly x86 dan x64; Disassembler dan debugger; Unpacking dan obfuscation; Laporan analisis.
    - Lab analisis yang aman → Dynamic analysis: sampel hanya dijalankan di lab terisolasi
    - Assembly x86 dan x64 → Disassembler dan debugger: disassembler menampilkan kode sebagai assembly
    - Static analysis dan YARA → Unpacking dan obfuscation: packing dikenali dari hasil static analysis
    - Disassembler dan debugger → Unpacking dan obfuscation: unpacking dilacak instruksi demi instruksi di debugger
    - Static analysis dan YARA → Laporan analisis: laporan memuat temuan static analysis
    - Dynamic analysis → Laporan analisis: laporan memuat perilaku dari dynamic analysis
4. **Exploit Development** ✓ (-). Konsep: Stack dan heap overflow; Shellcode; DEP/NX, ASLR, canary, dan CFI; Bypass dengan ROP; Format string bug; Use-after-free; Fuzzing; Kernel exploitation.
    - Stack dan heap overflow → Shellcode: overflow mengalihkan eksekusi ke shellcode
    - Stack dan heap overflow → DEP/NX, ASLR, canary, dan CFI: mitigasi dirancang melawan overflow
    - DEP/NX, ASLR, canary, dan CFI → Bypass dengan ROP: ROP melewati DEP dengan memakai ulang kode yang ada
    - Stack dan heap overflow → Format string bug: format string bug membaca dan menulis memory stack
    - Stack dan heap overflow → Use-after-free: UAF adalah memory corruption pada heap
    - Stack dan heap overflow → Fuzzing: fuzzing mencari input yang memicu memory corruption
    - DEP/NX, ASLR, canary, dan CFI → Kernel exploitation: kernel exploitation harus melewati mitigasi kernel
5. **Social Engineering** ✓ (-). Konsep: Phishing, vishing, dan smishing; Pretexting; Pengujian keamanan fisik; Simulasi phishing; SPF, DKIM, dan DMARC; Security awareness.
    - Pretexting → Phishing, vishing, dan smishing: phishing memakai pretext agar pesan dipercaya
    - Pretexting → Pengujian keamanan fisik: pengujian fisik masuk dengan pretext
    - Phishing, vishing, dan smishing → Simulasi phishing: simulasi meniru pola phishing nyata
    - Phishing, vishing, dan smishing → SPF, DKIM, dan DMARC: DMARC menolak email yang memalsukan domain pengirim
    - Simulasi phishing → Security awareness: hasil simulasi mengarahkan program awareness

#### Hubungan antartopik

- **Cybersecurity: Fondasi: Komputer dan Sistem Operasi → Analisis Malware**
    - Process → Assembly x86 dan x64: program yang dijalankan process adalah urutan instruksi mesin
- **Cybersecurity: Fondasi: Pemrograman dan Scripting → Analisis Malware**
    - Alur kontrol, fungsi, dan modul Python → Static analysis dan YARA: ekstraksi strings dan rule YARA diotomasi dengan script
- **Cybersecurity: Pertahanan (Blue Team): Forensik Digital → Analisis Malware**
    - Memory forensics → Dynamic analysis: perilaku malware di memory dibaca dengan teknik forensik
- **Cybersecurity: Sistem dan Platform: Virtualisasi dan Container → Analisis Malware**
    - VM, snapshot, dan jaringan lab → Lab analisis yang aman: lab dibangun dari VM dengan snapshot bersih
- **Cybersecurity: Fondasi: Komputer dan Sistem Operasi → Exploit Development**
    - Address space dan isolation → Stack dan heap overflow: stack dan heap adalah wilayah address space
    - User mode, kernel mode, dan system call → Kernel exploitation: kernel exploit menaikkan hak ke kernel mode
- **Analisis Malware → Exploit Development**
    - Disassembler dan debugger → Bypass dengan ROP: gadget ROP dicari dengan disassembler
- **Penetration Testing → Exploit Development**
    - Eksploitasi dengan Metasploit → Shellcode: payload Metasploit adalah shellcode siap pakai
- **Recon dan Manajemen Kerentanan → Penetration Testing**
    - Enumerasi service dan versi → Eksploitasi dengan Metasploit: modul exploit dipilih dari versi service
- **Cybersecurity: Sistem dan Platform: Virtualisasi dan Container → Penetration Testing**
    - Home lab keamanan → Eksploitasi dengan Metasploit: eksploitasi dilatih di lab terisolasi
- **Cybersecurity: Web dan Cloud: Keamanan Aplikasi Web → Penetration Testing**
    - OWASP Top 10 → PTES dan OWASP WSTG: OWASP WSTG menguji kategori kelemahan web
- **Cybersecurity: Fondasi: Prinsip Keamanan → Recon dan Manajemen Kerentanan**
    - CVE, CVSS, dan KEV → Prioritisasi KEV dan EPSS: prioritas memakai skor CVSS dan status KEV
- **Cybersecurity: Jaringan dan Monitoring: Keamanan Jaringan → Recon dan Manajemen Kerentanan**
    - Jenis firewall → Scanning dengan Nmap: hasil scan dibaca menurut respons firewall
- **Cybersecurity: Sistem dan Platform: Administrasi Linux → Recon dan Manajemen Kerentanan**
    - Package manager → Remediasi dan verifikasi: patch Linux dipasang lewat package manager
- **Cybersecurity: Web dan Cloud: Teknologi Web dan API → Recon dan Manajemen Kerentanan**
    - Web server LAMP dan LEMP → Vulnerability scanner: Nikto memindai konfigurasi web server
- **IF2230: Transport Layer → Recon dan Manajemen Kerentanan**
    - Port, Socket, Demultiplexing → Scanning dengan Nmap: Nmap mencari port yang listen pada sebuah host
- **Cybersecurity: Fondasi: Prinsip Keamanan → Social Engineering**
    - Kosakata ancaman → Phishing, vishing, dan smishing: phishing adalah vektor ancaman terhadap manusia
- **Penetration Testing → Social Engineering**
    - Scoping dan rules of engagement → Simulasi phishing: simulasi berjalan dalam scope tertulis
    - Scoping dan rules of engagement → Pengujian keamanan fisik: pengujian fisik memerlukan izin tertulis

### Cybersecurity: Pertahanan (Blue Team) (Extracurricular)

Kerangka dari katalog sumber belajar Cybersecurity (T21, T22, T25, T26); isi Materi belum ditulis.

#### Topik

1. **Incident Response** ✓ (-). Konsep: Siklus IR NIST; Playbook; Triage insiden; Penanganan bukti; Komunikasi insiden; Severity level; Post-incident review; Dasar SOAR.
    - Siklus IR NIST → Playbook: playbook merinci langkah per fase siklus
    - Siklus IR NIST → Triage insiden: triage berada di fase detection dan analysis
    - Severity level → Triage insiden: triage menetapkan severity level insiden
    - Triage insiden → Penanganan bukti: bukti diamankan setelah insiden dikonfirmasi
    - Severity level → Komunikasi insiden: severity menentukan pihak yang diberi tahu
    - Siklus IR NIST → Post-incident review: review adalah fase lessons learned
    - Playbook → Dasar SOAR: SOAR mengotomasi langkah playbook
2. **Forensik Digital** ✓ (-). Konsep: Proses forensik; Disk imaging; Artefak file system; Timeline analysis; Memory forensics; Autopsy dan The Sleuth Kit; Forensik jaringan dan log; Artefak Windows.
    - Proses forensik → Disk imaging: imaging adalah tahap akuisisi dalam proses
    - Disk imaging → Autopsy dan The Sleuth Kit: Autopsy menganalisis image disk, bukan disk asli
    - Artefak file system → Timeline analysis: timeline disusun dari timestamp artefak
    - Artefak file system → Autopsy dan The Sleuth Kit: The Sleuth Kit membaca struktur file system
    - Proses forensik → Memory forensics: memory diakuisisi lebih dulu karena paling volatil
    - Proses forensik → Forensik jaringan dan log: log dan capture diperlakukan sebagai bukti
    - Artefak Windows → Timeline analysis: prefetch dan event log memberi waktu eksekusi
3. **Threat Intelligence** ✓ (-). Konsep: Siklus intelligence; Strategis, operasional, dan taktis; IOC dan TTP; Pyramid of Pain; Pemetaan ATT&CK; Hunting berbasis hipotesis; Analisis kampanye APT; STIX/TAXII dan MISP.
    - Siklus intelligence → Strategis, operasional, dan taktis: setiap tingkat intelligence melewati siklus yang sama
    - IOC dan TTP → Pyramid of Pain: piramida mengurutkan IOC dan TTP menurut biaya penyerang
    - IOC dan TTP → Pemetaan ATT&CK: TTP dipetakan ke teknik ATT&CK
    - Pemetaan ATT&CK → Hunting berbasis hipotesis: hipotesis hunting dirumuskan dari teknik ATT&CK
    - Pemetaan ATT&CK → Analisis kampanye APT: kampanye APT diringkas sebagai rangkaian teknik
    - IOC dan TTP → STIX/TAXII dan MISP: feed membagikan IOC dalam format STIX
4. **Deception dan Honeypot** ✓ (-). Konsep: Tujuan deception; Batas hukum dan keselamatan; Canary token dan honeyfile; Honeynet; T-Pot dan Cowrie; Alert deception ke SIEM; Membaca log penyerang.
    - Tujuan deception → Canary token dan honeyfile: canary token memicu alert ketika disentuh
    - Tujuan deception → Honeynet: honeynet memancing penyerang ke jaringan palsu
    - Batas hukum dan keselamatan → Honeynet: honeynet hanya dijalankan dalam batas hukum dan keselamatan
    - Honeynet → T-Pot dan Cowrie: T-Pot menjalankan kumpulan honeypot dalam satu honeynet
    - Canary token dan honeyfile → Alert deception ke SIEM: sentuhan token dikirim sebagai alert
    - T-Pot dan Cowrie → Membaca log penyerang: Cowrie merekam perintah penyerang

#### Hubungan antartopik

- **Cybersecurity: Jaringan dan Monitoring: SIEM dan Detection Engineering → Deception dan Honeypot**
    - SIEM → Alert deception ke SIEM: alert deception masuk ke SIEM
- **Cybersecurity: Sistem dan Platform: Virtualisasi dan Container → Deception dan Honeypot**
    - Container dan Docker → T-Pot dan Cowrie: T-Pot menjalankan honeypot sebagai container
- **Cybersecurity: Tata Kelola dan Domain Khusus: GRC dan Kebijakan Keamanan → Deception dan Honeypot**
    - Hukum privasi → Batas hukum dan keselamatan: data penyerang tetap tunduk pada hukum privasi
- **Cybersecurity: Fondasi: Komputer dan Sistem Operasi → Forensik Digital**
    - Address space dan isolation → Memory forensics: memory forensics membaca address space process
    - File dan file descriptor → Artefak file system: artefak file system tercatat untuk berkas dan direktori
- **Incident Response → Forensik Digital**
    - Penanganan bukti → Proses forensik: proses forensik melanjutkan penanganan bukti insiden
- **Cybersecurity: Sistem dan Platform: Windows dan Active Directory → Forensik Digital**
    - Registry → Artefak Windows: registry adalah sumber artefak Windows
- **Cybersecurity: Jaringan dan Monitoring: Analisis Trafik dan NSM → Incident Response**
    - Scan, beacon, dan exfiltration → Triage insiden: indikator exfiltration memicu triage insiden
- **Cybersecurity: Jaringan dan Monitoring: SIEM dan Detection Engineering → Incident Response**
    - Alert triage → Triage insiden: alert yang lolos triage menjadi kandidat insiden
- **Cybersecurity: Tata Kelola dan Domain Khusus: GRC dan Kebijakan Keamanan → Incident Response**
    - Hukum privasi → Komunikasi insiden: hukum privasi mewajibkan notifikasi kebocoran data
- **Cybersecurity: Jaringan dan Monitoring: SIEM dan Detection Engineering → Threat Intelligence**
    - SIEM → Hunting berbasis hipotesis: hunting dijalankan sebagai kueri atas data SIEM
- **Cybersecurity: Tata Kelola dan Domain Khusus: Threat Modeling → Threat Intelligence**
    - MITRE ATT&CK dan ATLAS → Pemetaan ATT&CK: pemetaan memakai matriks MITRE ATT&CK

### Cybersecurity: Sistem dan Platform (Extracurricular)

Kerangka dari katalog sumber belajar Cybersecurity (T05, T06, T12, T15); isi Materi belum ditulis.

#### Topik

1. **Administrasi Linux** ✓ (-). Konsep: Hierarki file system; Permission dan SUID; User, group, dan sudo; Package manager; Process dan service systemd; Cron dan timer; journald dan /var/log; SSH dan perintah jaringan.
    - Hierarki file system → Permission dan SUID: permission melekat pada berkas dan direktori dalam hierarki
    - User, group, dan sudo → Permission dan SUID: permission ditetapkan untuk owner, group, dan others
    - User, group, dan sudo → Package manager: memasang paket memerlukan hak root lewat sudo
    - Process dan service systemd → Cron dan timer: systemd timer menjalankan unit service secara terjadwal
    - Process dan service systemd → journald dan /var/log: journald mengumpulkan log dari unit systemd
    - User, group, dan sudo → SSH dan perintah jaringan: login SSH masuk sebagai user tertentu
2. **Windows dan Active Directory** ✓ (-). Konsep: Arsitektur Windows; Registry; Service Windows; Event log; PowerShell; Domain, OU, dan Group Policy; Kerberos dan NTLM; Model keamanan macOS.
    - Arsitektur Windows → Registry: registry menyimpan konfigurasi sistem dan aplikasi Windows
    - Registry → Service Windows: konfigurasi service tersimpan di registry
    - Service Windows → Event log: event log mencatat kejadian sistem, termasuk service
    - Arsitektur Windows → PowerShell: PowerShell mengelola komponen Windows lewat cmdlet
    - Registry → Domain, OU, dan Group Policy: Group Policy menerapkan pengaturan ke registry mesin
    - Domain, OU, dan Group Policy → Kerberos dan NTLM: domain controller mengautentikasi user domain dengan Kerberos atau NTLM
3. **Virtualisasi dan Container** ✓ (-). Konsep: Hypervisor tipe 1 dan tipe 2; VM, snapshot, dan jaringan lab; Container dan Docker; Image dan registry; Podman; Dasar Kubernetes; Home lab keamanan.
    - Hypervisor tipe 1 dan tipe 2 → VM, snapshot, dan jaringan lab: VM dijalankan dan di-snapshot oleh hypervisor
    - Image dan registry → Container dan Docker: container dijalankan dari image yang ditarik dari registry
    - Container dan Docker → Podman: Podman menjalankan container tanpa daemon
    - Container dan Docker → Dasar Kubernetes: Kubernetes mengorkestrasi container di banyak node
    - VM, snapshot, dan jaringan lab → Home lab keamanan: home lab dibangun dari VM dalam jaringan terisolasi
4. **Hardening dan Endpoint** ✓ (-). Konsep: Secure baseline dan CIS Benchmarks; Patch management; Minimasi service; Host firewall; Antivirus, EDR, dan HIDS; Application allowlisting; File integrity monitoring; Mobile device management.
    - Secure baseline dan CIS Benchmarks → Minimasi service: baseline menetapkan service yang boleh berjalan
    - Secure baseline dan CIS Benchmarks → Host firewall: baseline menetapkan aturan host firewall
    - Secure baseline dan CIS Benchmarks → Application allowlisting: allowlist menetapkan aplikasi yang termasuk baseline
    - Secure baseline dan CIS Benchmarks → File integrity monitoring: FIM membandingkan berkas dengan baseline yang disetujui
    - Secure baseline dan CIS Benchmarks → Mobile device management: MDM menerapkan baseline ke perangkat mobile

#### Hubungan antartopik

- **Cybersecurity: Fondasi: Komputer dan Sistem Operasi → Administrasi Linux**
    - Process → Process dan service systemd: service adalah process yang dijalankan systemd di latar
    - File dan file descriptor → Hierarki file system: hierarki menata berkas dan direktori yang dibuka process
- **IF2130: Proses dan IPC → Administrasi Linux**
    - Penciptaan dan Terminasi Proses → Process dan service systemd: systemd membuat dan mengakhiri process milik service
- **Cybersecurity: Fondasi: Komputer dan Sistem Operasi → Hardening dan Endpoint**
    - Process → Antivirus, EDR, dan HIDS: EDR memantau perilaku process di endpoint
- **Cybersecurity: Identitas dan Kriptografi: Identitas dan Manajemen Akses → Hardening dan Endpoint**
    - Otorisasi RBAC → Secure baseline dan CIS Benchmarks: baseline membatasi akun dan hak akses lokal
- **Cybersecurity: Jaringan dan Monitoring: Keamanan Jaringan → Hardening dan Endpoint**
    - Jenis firewall → Host firewall: host firewall menerapkan aturan firewall pada satu mesin
- **Administrasi Linux → Hardening dan Endpoint**
    - Package manager → Patch management: patch Linux dipasang lewat package manager
- **Cybersecurity: Fondasi: Dasar Jaringan → Virtualisasi dan Container**
    - CIDR dan subnetting → VM, snapshot, dan jaringan lab: jaringan lab terisolasi memakai subnet privat tersendiri
- **Administrasi Linux → Virtualisasi dan Container**
    - Process dan service systemd → Container dan Docker: Docker berjalan sebagai daemon systemd di host Linux
- **Cybersecurity: Fondasi: Dasar Jaringan → Windows dan Active Directory**
    - Port, TCP dan UDP → Kerberos dan NTLM: Kerberos berjalan di atas TCP dan UDP port 88
- **Cybersecurity: Fondasi: Komputer dan Sistem Operasi → Windows dan Active Directory**
    - Process → Arsitektur Windows: Windows menjalankan program sebagai process di user mode
    - User mode, kernel mode, dan system call → Model keamanan macOS: model keamanan macOS membatasi process di atas kernel

### Cybersecurity: Tata Kelola dan Domain Khusus (Extracurricular)

Kerangka dari katalog sumber belajar Cybersecurity (T09, T14, T30, T31); isi Materi belum ditulis.

#### Topik

1. **GRC dan Kebijakan Keamanan** ✓ (-). Konsep: Governance, risk, dan compliance; Policy, standard, dan procedure; NIST CSF, ISO 27001, dan CIS Controls; Hukum privasi; Risk assessment; BCP, DRP, RTO, dan RPO; Backup 3-2-1; Retensi data dan DLP.
    - Governance, risk, dan compliance → Policy, standard, dan procedure: kebijakan adalah alat governance
    - Governance, risk, dan compliance → NIST CSF, ISO 27001, dan CIS Controls: framework menjadi acuan compliance
    - Governance, risk, dan compliance → Risk assessment: risk assessment adalah inti manajemen risiko
    - Risk assessment → BCP, DRP, RTO, dan RPO: RTO dan RPO ditetapkan dari dampak risiko
    - BCP, DRP, RTO, dan RPO → Backup 3-2-1: backup memenuhi target RPO
    - Hukum privasi → Retensi data dan DLP: masa retensi data ditetapkan oleh hukum
    - Policy, standard, dan procedure → Retensi data dan DLP: DLP menegakkan kebijakan penanganan data
2. **Threat Modeling** ✓ (-). Konsep: Aset, entry point, dan trust boundary; STRIDE; Attack tree; MITRE ATT&CK dan ATLAS; Cyber Kill Chain; Threat Dragon; Assume breach dan blast radius.
    - Aset, entry point, dan trust boundary → STRIDE: STRIDE mengklasifikasi ancaman pada tiap elemen model
    - Aset, entry point, dan trust boundary → Attack tree: akar attack tree adalah aset yang diserang
    - Aset, entry point, dan trust boundary → Threat Dragon: Threat Dragon menggambar model dengan trust boundary
    - Cyber Kill Chain → MITRE ATT&CK dan ATLAS: tactic ATT&CK merinci tahap kill chain
    - Aset, entry point, dan trust boundary → Assume breach dan blast radius: blast radius diukur dari aset yang terjangkau melewati trust boundary
3. **Privasi dan OPSEC** ✓ (-). Konsep: Privasi, keamanan, dan anonimitas; Cara kerja VPN untuk privasi; Internal Tor dan I2P; Whonix dan Qubes; OPSEC; Blockchain, Bitcoin, dan Monero; Wallet dan penyimpanan kunci; HSM.
    - Privasi, keamanan, dan anonimitas → OPSEC: OPSEC menjaga anonimitas dari kebocoran perilaku
    - Privasi, keamanan, dan anonimitas → Internal Tor dan I2P: Tor memberi anonimitas, bukan sekadar privasi
    - Privasi, keamanan, dan anonimitas → Cara kerja VPN untuk privasi: VPN memindahkan kepercayaan dari ISP ke penyedia VPN
    - Internal Tor dan I2P → Whonix dan Qubes: Whonix memaksa semua trafik lewat Tor
    - Blockchain, Bitcoin, dan Monero → Wallet dan penyimpanan kunci: wallet menyimpan private key untuk alamat blockchain
4. **Keamanan IoT dan ICS** ✓ (-). Konsep: Analisis firmware IoT; MQTT, BLE, dan Zigbee; Aplikasi mobile dan OWASP MASVS; Modbus dan DNP3; Purdue model; Safety dan security.
    - Modbus dan DNP3 → Purdue model: Purdue model menempatkan protokol ICS per level
    - Purdue model → Safety dan security: segmentasi Purdue melindungi sistem safety
    - Analisis firmware IoT → MQTT, BLE, dan Zigbee: protokol embedded dibaca dari firmware perangkat

#### Hubungan antartopik

- **Cybersecurity: Fondasi: Prinsip Keamanan → GRC dan Kebijakan Keamanan**
    - Prinsip desain keamanan dan risiko → Risk assessment: risk assessment memakai rumus risiko threat dan vulnerability
    - Kepatuhan berbeda dari keamanan → Governance, risk, dan compliance: GRC menempatkan kepatuhan sebagai satu pilarnya
- **Cybersecurity: Fondasi: Pemrograman dan Scripting → Keamanan IoT dan ICS**
    - Shell dan perintah → Analisis firmware IoT: firmware diekstrak dan diperiksa dengan perintah shell
- **Cybersecurity: Jaringan dan Monitoring: Keamanan Jaringan → Keamanan IoT dan ICS**
    - Keamanan wireless → MQTT, BLE, dan Zigbee: BLE dan Zigbee adalah protokol wireless
    - Segmentasi dan DMZ → Purdue model: Purdue model menerapkan segmentasi antarlevel
- **Cybersecurity: Ofensif (Red Team): Penetration Testing → Keamanan IoT dan ICS**
    - PTES dan OWASP WSTG → Aplikasi mobile dan OWASP MASVS: MASVS menjadi acuan pengujian aplikasi mobile
- **Cybersecurity: Identitas dan Kriptografi: Kriptografi → Privasi dan OPSEC**
    - Enkripsi simetris dan asimetris → Internal Tor dan I2P: Tor membungkus paket dalam beberapa lapis enkripsi
    - Digital signature → Blockchain, Bitcoin, dan Monero: transaksi blockchain ditandatangani dengan private key
    - Key management → HSM: HSM menyimpan dan memakai kunci di perangkat keras
- **Cybersecurity: Jaringan dan Monitoring: Keamanan Jaringan → Privasi dan OPSEC**
    - VPN → Cara kerja VPN untuk privasi: VPN privasi memakai tunnel VPN yang sama
- **GRC dan Kebijakan Keamanan → Privasi dan OPSEC**
    - Hukum privasi → Privasi, keamanan, dan anonimitas: privasi dirumuskan sebagai hak dalam hukum privasi
- **Cybersecurity: Fondasi: Dasar Jaringan → Threat Modeling**
    - Firewall stateful dan default deny → Aset, entry point, dan trust boundary: trust boundary jaringan ditandai oleh firewall
- **Cybersecurity: Fondasi: Prinsip Keamanan → Threat Modeling**
    - Triad CIA → STRIDE: setiap kategori STRIDE melanggar satu properti keamanan
    - Kosakata ancaman → Cyber Kill Chain: kill chain menyusun tahap serangan adversary

### Cybersecurity: Web dan Cloud (Extracurricular)

Kerangka dari katalog sumber belajar Cybersecurity (T13, T18, T20, T24); isi Materi belum ditulis.

#### Topik

1. **Teknologi Web dan API** ✓ (-). Konsep: HTTP request dan response; Cookie dan session; HTML dan JavaScript; Web server LAMP dan LEMP; CDN dan reverse proxy; REST API dan token; DNS hosting.
    - HTTP request dan response → Cookie dan session: cookie dikirim lewat header HTTP
    - HTTP request dan response → HTML dan JavaScript: browser menerima HTML dan JavaScript dalam response HTTP
    - HTTP request dan response → Web server LAMP dan LEMP: web server melayani request HTTP
    - HTTP request dan response → REST API dan token: REST API memakai method dan status code HTTP
    - HTTP request dan response → CDN dan reverse proxy: reverse proxy meneruskan request HTTP ke origin
    - DNS hosting → CDN dan reverse proxy: CDN dipasang dengan mengarahkan record DNS ke edge-nya
2. **Cloud dan IaC** ✓ (-). Konsep: IaaS, PaaS, dan SaaS; Region dan VPC; Cloud firewall dan security group; Object storage; Billing dan kendali biaya; Terraform: plan, apply, state, drift; Ansible; Environment dan promotion.
    - IaaS, PaaS, dan SaaS → Region dan VPC: VPC adalah jaringan virtual pada layanan IaaS
    - Region dan VPC → Cloud firewall dan security group: security group memfilter trafik di dalam VPC
    - IaaS, PaaS, dan SaaS → Object storage: object storage adalah layanan penyimpanan terkelola
    - IaaS, PaaS, dan SaaS → Billing dan kendali biaya: biaya dihitung per layanan yang dipakai
    - Region dan VPC → Terraform: plan, apply, state, drift: Terraform mendeklarasikan sumber daya seperti VPC
    - Terraform: plan, apply, state, drift → Environment dan promotion: promotion menerapkan kode IaC yang sama ke environment berikutnya
3. **Keamanan Aplikasi Web** ✓ (-). Konsep: OWASP Top 10; Injection dan SQLi; XSS; Broken access control dan IDOR; SSRF; Burp Suite dan ZAP; Secure coding; SAST, DAST, dan SCA.
    - OWASP Top 10 → Injection dan SQLi: injection adalah salah satu kategori OWASP Top 10
    - OWASP Top 10 → XSS: XSS adalah salah satu kategori OWASP Top 10
    - OWASP Top 10 → Broken access control dan IDOR: broken access control adalah kategori OWASP Top 10
    - OWASP Top 10 → SSRF: SSRF adalah salah satu kategori OWASP Top 10
    - OWASP Top 10 → SAST, DAST, dan SCA: SAST dan DAST mencari kelemahan kategori OWASP
    - Injection dan SQLi → Secure coding: secure coding mencegah injection dengan query berparameter
4. **Keamanan Cloud dan DevSecOps** ✓ (-). Konsep: Miskonfigurasi cloud IAM; Paparan object storage; Cloud logging; CSPM; Keamanan container dan Kubernetes; IaC scanning; Keamanan pipeline CI/CD; Secret di pipeline.
    - Miskonfigurasi cloud IAM → Paparan object storage: storage terpapar ketika policy IAM-nya terlalu longgar
    - Miskonfigurasi cloud IAM → CSPM: CSPM memeriksa konfigurasi IAM terhadap aturan
    - Paparan object storage → CSPM: CSPM mendeteksi bucket publik
    - Miskonfigurasi cloud IAM → Cloud logging: CloudTrail mencatat panggilan API oleh identitas IAM
    - Keamanan pipeline CI/CD → Secret di pipeline: secret disuntikkan ke job pipeline
    - Keamanan pipeline CI/CD → IaC scanning: IaC scanning berjalan sebagai tahap pipeline

#### Hubungan antartopik

- **Cybersecurity: Fondasi: Git dan Format Data → Cloud dan IaC**
    - JSON, YAML, dan HCL → Terraform: plan, apply, state, drift: konfigurasi Terraform ditulis dalam HCL
    - JSON, YAML, dan HCL → Ansible: playbook Ansible ditulis dalam YAML
- **Cybersecurity: Identitas dan Kriptografi: Identitas dan Manajemen Akses → Cloud dan IaC**
    - Otorisasi RBAC → IaaS, PaaS, dan SaaS: akses ke layanan cloud diatur dengan role IAM
- **Cybersecurity: Jaringan dan Monitoring: Keamanan Jaringan → Cloud dan IaC**
    - Jenis firewall → Cloud firewall dan security group: security group adalah firewall stateful di cloud
- **Cybersecurity: Sistem dan Platform: Virtualisasi dan Container → Cloud dan IaC**
    - VM, snapshot, dan jaringan lab → IaaS, PaaS, dan SaaS: IaaS menyewakan VM yang dijalankan hypervisor penyedia
- **Cybersecurity: Fondasi: Pemrograman dan Scripting → Keamanan Aplikasi Web**
    - Script aman: strict mode dan quoting → Injection dan SQLi: injection lahir dari input yang disisipkan tanpa quoting
- **Cybersecurity: Identitas dan Kriptografi: Kriptografi → Keamanan Aplikasi Web**
    - Penyimpanan password → Secure coding: secure coding menyimpan password sebagai hash bersalt
- **Teknologi Web dan API → Keamanan Aplikasi Web**
    - HTTP request dan response → Burp Suite dan ZAP: Burp dan ZAP mencegat request HTTP
    - HTML dan JavaScript → XSS: XSS menyisipkan JavaScript ke halaman
    - Cookie dan session → Broken access control dan IDOR: IDOR membuka objek user lain walau session sah
    - HTTP request dan response → SSRF: SSRF membuat server mengirim request HTTP ke tujuan penyerang
- **IF2240: SQL → Keamanan Aplikasi Web**
    - Struktur SELECT-FROM-WHERE → Injection dan SQLi: SQLi menyisipkan teks ke klausa query SQL
- **IF3110: JavaScript → Keamanan Aplikasi Web**
    - Document Object Model → XSS: script yang disisipkan membaca dan mengubah DOM halaman korban
- **IF3110: Keamanan dan Privasi Web → Keamanan Aplikasi Web**
    - Same-Origin Policy → XSS: script XSS berjalan di origin korban sehingga lolos dari SOP
- **IF3110: REST API → Keamanan Aplikasi Web**
    - Resource dan Semantik HTTP → Broken access control dan IDOR: IDOR mengganti ID resource di URL
- **Cybersecurity: Sistem dan Platform: Virtualisasi dan Container → Keamanan Cloud dan DevSecOps**
    - Dasar Kubernetes → Keamanan container dan Kubernetes: keamanan Kubernetes mengatur workload container
- **Cybersecurity: Tata Kelola dan Domain Khusus: Threat Modeling → Keamanan Cloud dan DevSecOps**
    - Assume breach dan blast radius → Miskonfigurasi cloud IAM: blast radius identitas cloud ditentukan oleh luas izin IAM
- **Cloud dan IaC → Keamanan Cloud dan DevSecOps**
    - Object storage → Paparan object storage: paparan terjadi pada object storage yang publik
    - Terraform: plan, apply, state, drift → IaC scanning: IaC scanning memeriksa kode Terraform sebelum apply
    - IaaS, PaaS, dan SaaS → Miskonfigurasi cloud IAM: IAM mengatur akses ke setiap layanan cloud
- **Keamanan Aplikasi Web → Keamanan Cloud dan DevSecOps**
    - SAST, DAST, dan SCA → Keamanan pipeline CI/CD: pipeline menjalankan SAST dan SCA pada setiap perubahan
- **IF3110: Pengujian dan Pengiriman → Keamanan Cloud dan DevSecOps**
    - Integrasi Berkelanjutan → Keamanan pipeline CI/CD: yang diamankan adalah job dan secret di pipeline CI
- **Cybersecurity: Fondasi: Dasar Jaringan → Teknologi Web dan API**
    - Request HTTPS: DNS, TCP, TLS, HTTP → HTTP request dan response: request HTTP berjalan setelah DNS, TCP, dan TLS
    - Request HTTPS: DNS, TCP, TLS, HTTP → DNS hosting: DNS hosting menyimpan record yang dibaca resolver
- **Cybersecurity: Fondasi: Pemrograman dan Scripting → Teknologi Web dan API**
    - HTTP, API, dan JSON → REST API dan token: REST API mengembalikan data JSON lewat HTTP
- **Cybersecurity: Sistem dan Platform: Administrasi Linux → Teknologi Web dan API**
    - Process dan service systemd → Web server LAMP dan LEMP: web server berjalan sebagai service Linux
- **IF3110: Server-Side Scripting → Teknologi Web dan API**
    - Web Stack → Web server LAMP dan LEMP: LAMP dan LEMP adalah susunan web stack
- **IF3110: State dan Autentikasi → Teknologi Web dan API**
    - HTTP Stateless → Cookie dan session: session menyimpan state yang tidak disimpan HTTP

### Finance Automation (Extracurricular)

Persiapan magang Finance Automation Intern. Material diisi pada fase produksi; sebelum itu topik merujuk berkas sumber.

#### Topik

1. **Peran dan Alur Kerja** ✓ (-). Konsep: Peran Finance Automation; Pemetaan dan Pemilihan Proses; Pola ETL; Kemampuan yang Dibutuhkan.
    - Peran Finance Automation → Pemetaan dan Pemilihan Proses: proses dipilih dari pekerjaan manual fungsi keuangan
    - Pola ETL → Pemetaan dan Pemilihan Proses: proses dirancang ulang per tahap extract, transform, load
    - Peran Finance Automation → Kemampuan yang Dibutuhkan: kemampuan diturunkan dari tugas peran
2. **Dasar Akuntansi** ✓ (-). Konsep: Persamaan Akuntansi; Aturan Debit dan Kredit; Bagan Akun; Jurnal; Buku Besar; Neraca Saldo; Rekonsiliasi Bank.
    - Persamaan Akuntansi → Aturan Debit dan Kredit: aturan debit-kredit menjaga persamaan tetap seimbang
    - Aturan Debit dan Kredit → Jurnal: setiap entri jurnal memuat debit dan kredit yang sama besar
    - Bagan Akun → Jurnal: entri jurnal memakai akun dari bagan akun
    - Jurnal → Buku Besar: entri jurnal diposting ke akun buku besar
    - Buku Besar → Neraca Saldo: neraca saldo mendaftar saldo akhir buku besar
    - Buku Besar → Rekonsiliasi Bank: saldo kas menurut buku dibandingkan dengan rekening koran
3. **Power Query** ✓ (-). Konsep: Editor Power Query; Applied Steps dan Bahasa M; Append dan Merge; Profil Data.
    - Editor Power Query → Applied Steps dan Bahasa M: setiap transformasi di editor dicatat sebagai langkah
    - Editor Power Query → Append dan Merge: append dan merge dijalankan dari editor
    - Editor Power Query → Profil Data: profil kolom ditampilkan di pratinjau editor
4. **Power BI** ✓ (-). Konsep: Power BI Desktop dan Service; Star Schema; DAX dan Measure; Refresh Data; Row-Level Security.
    - Power BI Desktop dan Service → Star Schema: model dibangun di Power BI Desktop
    - Star Schema → DAX dan Measure: measure merangkum kolom tabel fakta
    - Power BI Desktop dan Service → Refresh Data: refresh terjadwal diatur pada semantic model di service
    - DAX dan Measure → Row-Level Security: aturan RLS ditulis sebagai ekspresi filter DAX
5. **Power Automate** ✓ (-). Konsep: Cloud Flow, Trigger, dan Action; Kondisi dan Ekspresi; Alur Persetujuan; Desktop Flow dan RPA; Penanganan Error.
    - Cloud Flow, Trigger, dan Action → Kondisi dan Ekspresi: kondisi dievaluasi sebagai langkah dalam flow
    - Cloud Flow, Trigger, dan Action → Alur Persetujuan: aksi approval berjalan di dalam cloud flow
    - Cloud Flow, Trigger, dan Action → Penanganan Error: run after dan scope mengatur aksi dalam flow
    - Cloud Flow, Trigger, dan Action → Desktop Flow dan RPA: desktop flow memakai konsep flow yang sama untuk UI
6. **Power Apps** ✓ (-). Konsep: Canvas App dan Model-Driven App; Koneksi Sumber Data; Power Fx; Delegasi.
    - Canvas App dan Model-Driven App → Koneksi Sumber Data: canvas app terhubung ke data lewat connector
    - Power Fx → Delegasi: delegasi menentukan fungsi Power Fx yang diproses di sumber
    - Koneksi Sumber Data → Delegasi: batas delegasi bergantung pada sumber data
7. **Tata Kelola Otomasi** ✓ (-). Konsep: Pengendalian Internal; Environment; Kebijakan DLP; ALM dan Solution.
    - Environment → Kebijakan DLP: kebijakan DLP diterapkan pada environment
    - Environment → ALM dan Solution: solution dipindah antar environment
    - Pengendalian Internal → Kebijakan DLP: DLP adalah kontrol preventif atas aliran data

#### Hubungan antartopik

- **Power Query → Power BI**
    - Applied Steps dan Bahasa M → Star Schema: data dibersihkan sebelum dimodelkan
- **Peran dan Alur Kerja → Power Query**
    - Pola ETL → Applied Steps dan Bahasa M: langkah query menjalankan transform ETL secara berulang
- **Power Apps → Tata Kelola Otomasi**
    - Koneksi Sumber Data → Kebijakan DLP: DLP mengatur connector yang dipakai app
- **Power Automate → Tata Kelola Otomasi**
    - Cloud Flow, Trigger, dan Action → Kebijakan DLP: DLP mengatur connector yang dipakai flow

### Arsitektur Horus (Extracurricular)

#### Topik

1. **Konsep Inti** ✓ (-). Konsep: Folder dan Note; Section; Demo; Identitas Note.
    - Folder dan Note → Section: note dibagi per H2 menjadi section
    - Folder dan Note → Identitas Note: ID note diturunkan dari path folder dan stem
    - Folder dan Note → Demo: demo melekat pada kuliah dan diberi ID unik
2. **Pipeline Konten** ✓ (-). Konsep: Penulisan Konten; Penggabungan saat Build; Pengurutan; Render.
    - Penulisan Konten → Penggabungan saat Build: berkas Markdown dibundel saat build
    - Penggabungan saat Build → Pengurutan: urutan diambil dari folder.json
    - Penggabungan saat Build → Render: bundel dirender menjadi halaman
3. **Penyimpanan** ✓ (-). Konsep: Sumber dan Salinan Kerja; Sinkronisasi Versi; Folder yang Diganti Nama; Data Pribadi Pengguna.
    - Sumber dan Salinan Kerja → Sinkronisasi Versi: salinan kerja diperbarui saat versi berubah
    - Sinkronisasi Versi → Folder yang Diganti Nama: rename harus dikenali agar data tidak hilang
    - Sumber dan Salinan Kerja → Data Pribadi Pengguna: data pribadi disimpan terpisah dari salinan konten
4. **Navigasi** ✓ (-). Konsep: Satu Rute Dasar; Parameter Query; Rute Folder dan Struktur Halaman; Pencarian.
    - Satu Rute Dasar → Parameter Query: state halaman disimpan di parameter query
    - Parameter Query → Rute Folder dan Struktur Halaman: folder dan section dipilih lewat parameter
    - Rute Folder dan Struktur Halaman → Pencarian: hasil pencarian menautkan ke rute folder
5. **Keputusan Arsitektur** ✓ (-). Konsep: Keputusan yang Berlaku; Keterbatasan Terukur; Hal yang Belum Diputuskan.
    - Keputusan yang Berlaku → Keterbatasan Terukur: setiap keputusan membawa batas yang diukur
    - Keterbatasan Terukur → Hal yang Belum Diputuskan: batas yang terukur memunculkan keputusan berikutnya

#### Hubungan antartopik

- **Navigasi → Keputusan Arsitektur**
    - Satu Rute Dasar → Keputusan yang Berlaku: keputusan merangkum pipeline, penyimpanan, navigasi
- **Penyimpanan → Keputusan Arsitektur**
    - Sinkronisasi Versi → Keputusan yang Berlaku: keputusan merangkum pipeline, penyimpanan, navigasi
- **Pipeline Konten → Keputusan Arsitektur**
    - Render → Keputusan yang Berlaku: keputusan merangkum pipeline, penyimpanan, navigasi
- **IF3110: Microservices → Keputusan Arsitektur**
    - Monolith dan Batasnya → Keputusan yang Berlaku: Horus dibangun sebagai satu aplikasi statis
- **Konsep Inti → Navigasi**
    - Section → Rute Folder dan Struktur Halaman: halaman dalam folder disusun per section
- **Konsep Inti → Penyimpanan**
    - Identitas Note → Folder yang Diganti Nama: rename mengubah identitas note
- **Konsep Inti → Pipeline Konten**
    - Folder dan Note → Penulisan Konten: konten ditulis sebagai folder dan note

## Ringkasan

30 kuliah atau topik ekstrakurikuler, 298 topik (101 sudah punya Material Horus), 1386 konsep, 1609 relasi konsep, 506 hubungan antartopik.
