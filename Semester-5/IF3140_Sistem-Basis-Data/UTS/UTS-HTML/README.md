# Buku Belajar UTS IF3140

Buka `index.html` dengan browser. Seluruh isi, style, gambar dan JavaScript tertanam di file itu; tidak memerlukan internet/instalasi. Tautan PDF sumber tetap memakai folder asli.

Cakupan: enam materi sesuai outline yang disetujui, tanpa hitung cost query. Mulai dari jalur Pareto, baca materi, kerjakan latihan, lalu telusuri simulator.

Fitur: pencarian, navigasi konsep, tema gelap, cetak, 26 latihan dibahas bertahap dengan tombol Sebelumnya/Berikutnya serta 30 soal bundel asli (lima per materi) dan 47 soal/kelompok soal Google Docs. Halaman Kuis telah dihapus. Simulator: B+-tree insert/delete/range; static hash; transformasi plan; conflict/view serializability dan recovery; locking + prevention; tree protocol; intention compatibility. Asumsi dan batas simulator tertulis di dekat kontrolnya.

Artefak kerja: `PROJECT_STATE.yaml`, `PROJECT_LOG.md`, `OUTLINE.md`, `MANIFEST.json`, `traceability.json`, dan `qa/`. Sumber editable isi di `sections/`, diagram di `figures/src/`. Build ulang melalui `python build.py`; memerlukan PyMuPDF hanya untuk render slide.

QA: `python qa/verify_html.py`; pemeriksaan algoritme `node qa/check-simulators.cjs`. Browser QA di `qa/browser-check.cjs` memakai Playwright yang sudah disediakan lingkungan. Tidak ada layanan backend. Font Plus Jakarta Sans, Inter dan JetBrains Mono tertanam beserta lisensinya; paragraf justify, tanpa checklist per materi.

Preferensi pengguna untuk tindak lanjut: selalu hubungkan penjelasan topik dengan soal sumber yang relevan; bedakan soal, jawaban sumber, dan pembahasan terverifikasi.

Pembaruan navigasi: pilih materi pada navbar atas lalu tab konsep. Tombol Konsep Sebelumnya/Berikutnya berpindah konsep. Latihan ada pada tab terakhir masing-masing materi. Notasi dan SQL dirender KaTeX offline; buka Lihat Teks dan LaTeX untuk sumber. QA browser terkini: `node qa/tabs-math-check.cjs` (menggantikan browser-check lama untuk layout sidebar).

Bank sumber: `bundel-bank.json`, `docs-bank.json`, dan audit seluruh nomor dalam `bundel-inventory.json`. Peta Soal memisahkan frekuensi 3 UTS dan 7 UAS. Lima soal M1 berasal dari UAS dan ditandai pendalaman arsitektur karena soal UTS pengantar langsung tidak tersedia. Soal asli bundel ditampilkan lewat cuplikan tersemat; teks bantu bukan pengganti tabel/diagram sumber.

Tab perbandingan: Storage dan Indeks (26 baris), Performance Tuning (19 baris), serta Join dan Optimasi Query (27 baris). Tabel membahas cara kerja, kelebihan, kekurangan, serta kondisi pemakaian dan dapat digeser secara horizontal pada layar sempit.

Pengalaman membaca: tekan `/` untuk fuzzy search, gunakan panah/Enter untuk membuka hasil dan Escape untuk menutup. Menu Tampilan mengatur lebar baca serta navigasi lewat scroll. Baris tab konsep dapat dilipat melalui segitiga setelah Sumber; baris materi tetap terlihat; daftar isi kiri menampilkan seluruh urutan konsep, perbandingan, dan soal. Di ponsel, tombol Daftar Isi membuka drawer. Scroll lanjutan di batas halaman berpindah hanya di dalam materi yang sama dan tidak mengambil alih tabel, diagram, atau editor. Preferensi tampilan disimpan di browser.

Pembaruan latihan: lima soal bundel per materi diurutkan terbaru dahulu; pilihan terbaru yang sesuai scope menggantikan delapan pilihan lama. Semua 77 soal sumber memiliki Cek Jawaban: PG memeriksa seluruh opsi terpilih dan menjelaskan tiap opsi; esai membuka jawaban model dengan asumsi dan langkah. Ke-26 contoh adaptasi tetap memakai pembahasan bertahap melalui Cek Jawaban. Biaya query numerik tetap dikecualikan sesuai scope pengguna. Kolom lebar piksel (720–1520) tersinkron dengan slider dan tombol +/−.
