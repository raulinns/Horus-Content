# Rencana revisi materi

Tujuan: mahasiswa dapat menelusuri pohon, menghitung entropy/gain dan kNN, serta menalar generalisasi, missing value, ambang, gain ratio, dan biaya. Sumber: tiga PDF yang hash-nya tercatat di references.json. Bahasa Indonesia, profil generik; bukan integrasi Horus.

| Cakupan | Sumber | Bukti penerimaan |
|---|---|---|
| Tipe atribut, pohon dan ID3 | 10a 3–16 | Menjelaskan jenis, jalur aturan, fallback dan rekursi |
| Entropy dan gain | 10a 23–32 | Rumus, bobot cabang dan hitungan independen |
| kNN | 10b 4–14 | Menghitung jarak, voting, batas tie dan pemilihan k |
| Overfit, pruning, kontinu, missing | 10c 6–23 | Kontras latih/distribusi, trace pruning, threshold dan bobot |
| Gain ratio dan biaya | 10c 26–33 | Denominator, batas, rumus biaya dan soal berbobot |

Keputusan seluruh sumber: 10a 1–2, 8, 13, 22 adalah judul; 3–7 atribut; 9–12 definisi dan penggunaan; 14–16 algoritma; 17–20 contoh restoran; 21–31 pemilihan atribut dan gain; 32 latihan asli. 10b 1, 15 judul/penutup; 2–3 motivasi; 4–10 metode dan contoh; 11–13 jarak; 14 validasi. 10c 1–5, 16–17, 20–21, 24–25, 29–30, 34 pembuka/daftar isi/penutup; 6–15 overfit/pruning; 18–19 kontinu; 22–23 missing; 26–28 gain ratio; 31–32 biaya; 33 latihan. Contoh restoran dan latihan 10a 32 belum direproduksi; diringkas konsepnya, alasan menjaga fokus perhitungan, bukan karena tidak penting. Diagram sumber lainnya tidak direkonstruksi tanpa pemeriksaan visual.

Notasi: S kumpulan contoh, A atribut, H entropy basis 2, gain pengurangan tertimbang, k jumlah tetangga, bobot pecahan pada contoh hilang. Pareto mendahulukan penelusuran, gain, voting, dan generalisasi karena merupakan mekanisme yang menghubungkan topik; isu tambahan tetap dipertahankan. Kriteria teramati per konsep: klasifikasi membedakan atribut/label dan tipe nilai; pohon menelusuri ketiga jalur yes; ID3 menunjukkan kondisi berhenti dan rekursi; gain menunjukkan ukuran cabang; kNN menunjukkan jarak, k dan tie; isu menunjukkan perbandingan pruning berdasarkan validasi, dua threshold, perhitungan bobot, ratio dan rumus biaya. Graph: partisi saling lepas mencakup S diperlukan bersama kemurnian semua cabang agar gain sama entropy induk; cek semua dependency, urutan topologis dan implikasi dengan nilai konkret.

Latihan: pemahaman node murni, hitungan gain dan kNN, transfer ID unik, dan soal sumber 10c hlm. 33. Untuk soal ini gunakan 13 baris Outlook diketahui (8 Play, 5 No), gain-known diskalakan 13/14, SplitInfo menghitung unknown sebagai massa keempat (5,3,5,1)/14; ini konvensi analisis, bukan kunci resmi. Bobot Sunny = 5/13. Untuk humidity di node Sunny, kelompokkan nilai sama; kandidat midpoint 77,5, 87,5, 92,5; uji < versus ≥, hitung gain berbobot, dan daun mayoritas; tie kelas dinyatakan tanpa pemenang. Oracle: gain 0,199041, split 1,809200, ratio 0,110016; gain kandidat 0,669491, 0,196664, 0,180798; pilih 77,5, daun Play dan Don't Play.

Diagram: pohon tenis 10a hlm. 15; node, cabang, daun, angka kelas dan arah harus cocok; deskripsi alternatif dan fallback teks. Demo kNN 1 dimensi: A=1 merah, B=2 merah, C=3 biru, D=-1 biru, E=5 biru; kueri bilangan hingga -10..10 dan k integer 1..5. Urutkan |x−q|, tie jarak dipecahkan menurut ID alfabetis; suara sama menghasilkan tie tanpa prediksi. Oracle q=0,k=3: A,D,B, suara merah 2 biru 1 → merah; k=2: A,D → tie; k=1: A → merah. Input kosong/invalid/di luar domain harus ditolak; perubahan membatalkan hasil, reset q=0 k=3 dan hasil kosong. Periksa keyboard, batas, jaringan, storage dan ukuran layar.

Risiko: formula biaya dan soal dilihat pada rendering halaman 32–33 10c, pseudocode 10a 16 dan rumus gain ratio 10c 26 juga diperiksa visual. PDF lain berbasis ekstraksi teks; pemeriksaan visual representatif tidak berarti semua gambar sudah diaudit. Review independen rencana dan hasil tetap diperlukan; self-check bukan review.
