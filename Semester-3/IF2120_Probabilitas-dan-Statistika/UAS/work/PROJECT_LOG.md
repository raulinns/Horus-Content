# PROJECT_LOG — Catatan UAS IF2120 (Distribusi Sampel, Estimasi)

## 2026-11-06

- Permintaan: `/learning-workflow`, paket baru (mode: New package). Identitas: IF2120 Probabilitas dan Statistika, 3 SKS, Semester 1 TA 2026/2027, dosen Ir. Rila Mandala, M.Eng., Ph.D. Tujuan: UAS. Tabel Walpole diberikan saat ujian.
- Format: paket generik `learning-note/v1` (Horus tidak diminta). Lokasi: `Catatan/UAS/`. Catatan UTS sebelumnya berformat LaTeX dan tidak diubah.
- Sumber diinspeksi: lihat `evidence/source-dossier.md` (hash, lokasi, konflik).
- Soal rujukan: PR 4 2026 (Google Doc 1) terbaca: Walpole 8.23, 8.41, 9.41, 9.53. Google Doc 2: akses ditolak (API permission denied; browser meminta sign-in) — gap.
- Oracle: `evidence/oracle.py` (scipy 1.18.1 di venv scratch) → `evidence/oracle-output.txt`; semua contoh buku dan solusi PR cocok dengan nilai buku/tabel.
- Plan v1 diajukan (`plan.md`, dua `graph.json`); plan review oleh subagent independen.
- Plan review v1: rejected (B1 chain prediksi tanpa premis normal; B2 proposisi estimasi kurang). Diperbaiki → plan v2: accepted_with_non_blocking_notes.
- Authoring: dua index.md (11 dan 14 konsep), latihan Type 2 (parafrase Walpole 8.23, 8.25, 8.31, 8.41, 8.49, 9.27, 9.41, 9.49, 9.53, 9.77 + latihan tabel buatan penulis), Type 3 prompt; Type 1 unavailable.
- Diagram: peta-statistik-tabel, peta-pemilihan-selang (SVG dari make_diagrams.py). Render desktop light dicek; mobile/dark tidak terverifikasi → theme_support light, render_verified false.
- Cek mekanis: check_package.py PASS (check-output.txt).
- Final review v1: accepted_with_non_blocking_notes. Perbaikan pasca-review: hapus rujukan work/ dari catatan, contoh distribusi simetris unimodal, label pertanyaan tambahan 9.77, theme_support light. Status tetap draft.
- Belum terverifikasi: render Markdown/KaTeX di viewer, diagram mobile/dark, soal Google Doc kedua.

## 2026-11-07 (lanjutan)

- Pengguna login Google di panel browser. Google Doc kedua = "Bundel Soal IF2120" (HMIF, UTS/UAS 2007–2025). Diambil via ekspor teks/HTML dalam sesi browser; gambar UAS 2013/14, 2016/17, 2017/18, 2018/19 (hlm 2 saja), 2024/25 dibaca di scratch (tidak didistribusikan).
- Temuan: UAS 2024/25 no. 1 = Walpole 8.30, no. 2 = 9.57–9.58; UAS 2017/18 no. 1 = 8.23; 2016/17 no. 2 = 8.42; 2013/14 no. 2 = 9.53. Lampiran tabel ujian adalah fotokopi Walpole, kadang terpotong (A.4 v ≤ 20, α ≥ 0.025; A.5 v ≤ 10 setengah kiri).
- Ditambahkan: sumber `bundel-hmif`; paragraf tabel terpotong; bagian "Soal UAS Tahun Lalu" di kedua catatan. Oracle: evidence/oracle_uas.py → oracle_uas-output.txt.
- Catatan soal: UAS 2021/22 DS no. 4 memiliki dua pernyataan salah (disebutkan di catatan).
- Final review v2: accepted_with_non_blocking_notes; temuan 1–3, 6 diperbaiki.

## 2026-11-07 (revisi format Horus)

- Permintaan pengguna: baca skill learning-workflow terbaru, perbarui catatan agar sesuai ketentuan baru dan terintegrasi dengan Horus. Mode: material revision. Format: Horus bundled folder (default skill baru). Aturan skill: bundled folder dengan `scripts/check_horus_bundled_folder.py`, `order` di folder.json, KaTeX untuk simbol, callout hanya Contoh/Miskonsepsi umum dengan label asal di awal isi, sumber hanya di sources.md.
- Konfigurasi: `config.local.json` skill (horus_repo, knowledge_dir) dibaca; folder output = anak langsung `content/knowledge/`.
- Keputusan pengguna: id folder `if2120-probabilitas-statistika`, `noteIdPrefix` `ps` (disetujui).
- Output: `content/knowledge/if2120-probabilitas-statistika/` (folder.json v1; materials: distribusi-sampel, estimasi-parameter-populasi; diagrams: 2 SVG; sources: 4 PDF lokal; demos kosong, laboratory placeholder; guide hanya identitas karena ringkasan/prioritas tidak diminta).
- Konversi mekanis: `evidence/build_horus.py` (+ `build_cfg.json`) dari dua index.md lama: buang frontmatter/H1/anchor/direktif/graf, ubah callout ke `> [!example]`/`> [!warning]`, hapus sitasi slide dan halaman, bungkus simbol Yunani dengan KaTeX, hapus prompt handoff tutor dan blok Sumber, ganti H2 Latihan menjadi "Latihan dan pembahasan". Paket generik lama di `Catatan/UAS/{distribusi-sampel,estimasi-parameter-populasi}` dipertahankan sebagai arsip tidak terdistribusi, tidak disinkronkan lagi.
- SVG: `&lt;` diganti kata/`≤` agar lolos aturan tanpa `&` (kontrak aturan 9); diedit di salinan Horus, bukan di make_diagrams.py.
- Dua Google Doc (PR 4 dan Bundel Soal HMIF) tidak dapat ditautkan di sources.md (hanya path lokal); disebut pada question-map dan log ini saja.
- Cek mekanis: `check_horus_bundled_folder.py <folder> --provenance work/provenance.json` -> errors [] (`evidence/check-horus-output.txt`).
- Belum terverifikasi: rendering di aplikasi Horus (folder frontend tanpa node_modules), render SVG, anchor/navigasi, konsistensi data setelah konversi regex. Status: draft.

## 2026-11-07 (revisi pengguna setelah review pertama)

- Revisi 1 (aturan skill: Guide memuat ringkasan, outline, knowledge graph, prioritas bila diminta): `guide.md` kini berisi identitas, Ringkasan, Outline, Knowledge graph (`diagrams/knowledge-graph.svg`), Prioritas (berdasar nomor PR dan soal UAS lama, bukan prediksi). Graf juga ditambahkan ke `gallery.md` sebagai rekonstruksi.
- Revisi 2 (aturan skill: simbol matematika di SVG harus bertipografi matematika): ketiga SVG dibuat ulang oleh `evidence/make_horus_svgs.py`: font matematika (STIX Two Math, Cambria Math, Latin Modern Math, fallback), variabel miring, subskrip/superskrip nyata, bar atas dengan combining macron, topi dengan combining circumflex, akar dengan tanda kurung. Latar putih tetap, warna teks gelap, tanpa `&`, komentar, href, atau script. Render dicek hanya dengan rsvg-convert (bukan browser Horus). `<` diganti `≤` pada label (identik untuk distribusi kontinu).
- Keputusan pengguna: PDF Walpole tetap di `sources/`. Paket generik lama di `Catatan/UAS/distribusi-sampel` dan `estimasi-parameter-populasi` dihapus atas izin pengguna setelah konten dipindah; `graph.json` dan `references.json` lama disimpan di `work/graphs/`. Isi yang sengaja tidak dibawa: prompt tutor handoff, paragraf prioritas di tubuh materi (dipindah ke Guide), catatan keterbatasan.
- Cek ulang mekanis dan review independen: lihat entri berikutnya.

## 2026-11-07 (review independen v1: rejected, perbaikan)

- Review independen (subagent) memberi verdict rejected: 5 temuan blocking mekanis. Perbaikan: (1) callout bergabung dan paragraf biasa terserap callout: tambah baris kosong sebelum dan sesudah setiap callout; (2) baris tabel E interval prediksi memiliki sel ketiga: kalimat dipindah di bawah tabel; (3) dua tautan internal diganti `#user-content-limit-toleransi-tabel-a7` dan `#user-content-rasio-dua-variansi-tabel-a6` (belum diuji di renderer); (4) sitasi nomor teorema, contoh, studi kasus, latihan buku, dan nama bundel dihapus dari materi; judul latihan menjadi "diadaptasi dari buku" (pemetaan: D Latihan 1-5 = Walpole 8.23, 8.25, 8.31, 8.41, 8.49; E Latihan 1-5 = 9.27, 9.41, 9.49, 9.53, 9.77); (5) label asal ditambahkan pada callout miskonsepsi; "bab ini" dan "catatan estimasi" diganti; question-map baris 11 dan 12 dikoreksi; guide menyebut "buku teks".
- Pemeriksaan ulang oleh penulis (bukan review independen): skrip cek struktur callout dan kolom tabel tanpa temuan; checker mekanis errors [].
- Belum: review independen kedua, rendering di Horus, tautan fragmen, penataan ulang rute tepi knowledge-graph.svg (beberapa garis panjang melintasi kotak lain), konfirmasi pengguna tentang label "Semester 1, TA 2026/2027" (dari pengguna) versus Semester-5 pada path dan TA 2025/2026 pada rencana perkuliahan.

- Laporan pengguna: Guide tampak kosong. Diuji di dev server Horus (localhost:5173): halaman Guide menampilkan identitas, ringkasan, outline, KaTeX, graf, prioritas. Dugaan penyebab: library browser pengguna menyimpan salinan lama (folder version 1, saat guide masih hanya identitas) dan importer melewati sinkronisasi bila versi tersimpan sama. Tindakan: folder.json version 1 -> 2 (aturan kontrak). Belum diverifikasi di browser pengguna.

- Revisi pengguna: dua diagram peta (peta-statistik-tabel, peta-pemilihan-selang) dinilai dipaksakan karena sudah ada tabel setara. Dihapus dari materi, galeri, dan folder diagrams. Knowledge graph tetap (diminta pada revisi Guide). folder.json version 2 -> 3. Catatan: file SVG sempat ditulis ulang pihak lain pukul 11:23 (bukan oleh penulis); generator make_horus_svgs.py kini hanya relevan untuk knowledge-graph.svg.

## 2026-11-07 (skill diperbarui 11:21 dan 11:25)

- Aturan baru di `references/horus-bundled-folder.md` (rule 5, 8, 9; checker 11:25): latihan, jawaban, dan pembahasan hanya di `question-map.md` (satu H1 per materi sesuai `order.materials`, callout `> [!example]- Jawaban` boleh berjudul bebas di Question Map); materi hanya memuat baris "Soal terkait"; SVG mengikuti `diagram-style.md`.
- Tindakan: seluruh bagian "Latihan dan pembahasan" dan "Soal UAS Tahun Lalu" dipindah dari kedua materi ke `question-map.md` di bawah H1 "Latihan Distribusi Sampel" dan "Latihan Estimasi Parameter Populasi" (H2 Latihan dan Soal UAS tahun lalu). Jawaban dibungkus callout lipat berlabel "Dibuat penulis."; lima butir UAS gabungan dibungkus satu callout "Ringkasan soal dan pembahasan" karena soal dan solusi bercampur per sub-butir (pemisahan per butir belum dilakukan). Cadangan folder sebelum perubahan: scratchpad `backup_folder` (tidak didistribusikan).
- Dua diagram peta dihapus atas permintaan pengguna (alternatifnya tabel); `knowledge-graph.svg` dipertahankan di Guide dan Galeri. Skrip `evidence/make_horus_svgs.py` tidak lagi menjadi sumber kanonis SVG karena file ditulis ulang pihak lain (11:23).
- folder.json version 4. Checker: errors [] (`evidence/check-horus-output.txt`).
- Belum: review independen ulang, verifikasi rendering Question Map dan callout lipat di Horus.

## 2026-11-07 (perubahan skill: format Question Map v2 dan diagram MathJax)

- Aturan skill (`references/horus-bundled-folder.md` rule 1, 5, 8; `references/diagram-style.md`; checker 11:3x): (1) Question Map tanpa H1: `## UTS`, `## UAS`, lalu satu `## Latihan <Materi>` per materi dengan `###` kelompok dan `####` butir; (2) soal di luar callout (ditulis ulang), jawaban di callout lipat berjudul bebas, ditulis dalam KaTeX `aligned` satu langkah per baris, tanpa label asal; (3) matematika di SVG hanya sebagai path SVG hasil MathJax, tanpa glif Unicode, `baseline-shift`, atau font matematika; W maksimum 792, width/height sama dengan viewBox.
- Tindakan Question Map: dikonversi dengan skrip scratch `qm_convert.py` (bukan didistribusikan): 33 galat awal hilang. Dua H1 menjadi `## Latihan Distribusi Sampel` dan `## Latihan Estimasi Parameter Populasi`; kelompok `### Latihan dari buku` dan `### Soal UAS tahun lalu`; butir `####`. Label "Dibuat penulis." dibuang dari jawaban. Lima butir UAS gabungan dipecah menjadi butir per soal dengan soal ditulis ulang manual dari data ringkasan lama (UAS 2020/2021 no. 2 dan 2021/2022 no. 4; 2008/2009 no. 3; 2009/2010 no. 3; 2011/2012 no. 3; 2012/2013 no. 3 dan no. 2; 2020/2021 no. 6, 16, 17; 2021/2022 Estimasi no. 1 sampai 5). Rubrik dipertahankan sebagai baris terakhir jawaban. Catatan: konversi teks ke `\text{}` bersifat mekanis; kalimat panjang dalam `\text` belum ditinjau satu per satu.
- Tindakan diagram: `knowledge-graph.svg` dibuat ulang dengan MathJax (`work/diagram-build/build-graph.mjs`, `tex-to-svg.mjs`; `npm install mathjax-full@3` hanya di work, bukan di Horus). Lebar 640, tinggi 1298, palet dan kartu sesuai kontrak; rumus (X-bar, khi-kuadrat, t, F, mu, sigma, selisih, rasio) sebagai path; kata dan nama tabel tetap `<text>` Inter. Rute garis ditata ulang tetapi beberapa garis panjang masih melintasi kotak lain.
- Sumber SVG kanonis: `diagram-build/build-graph.mjs` (menggantikan `make_horus_svgs.py`). Versi SVG hasil penulisan ulang pihak lain (600x1240, teks Unicode) disimpan di scratch sebagai pembanding.
- folder.json version 5. Checker: errors [] (`evidence/check-horus-output.txt`). Di dev server Horus: Question Map 4 halaman, 0 galat KaTeX, 24 callout lipat di halaman Estimasi.
- Belum: review independen ulang, verifikasi visual graf di aplikasi (dilihat hanya via rsvg-convert), tinjauan terjemahan `\text` di jawaban.

## 2026-11-07 (review independen v3: rejected, perbaikan)

- Review independen (subagent, scipy sendiri, sekitar 60 hasil numerik) menyatakan angka konsisten; 3 temuan blocking teks: (1) soal pilihan ganda tanpa opsi atau pernyataan: UAS 2020/2021 no. 2 ditulis ulang sebagai hitungan langsung; huruf pilihan dan teks opsi dihapus dari jawaban (2020/2021 no. 6, 16, 17; 2021/2022 Estimasi no. 4, 5); (2) kalimat terpotong di baris `aligned` dan rubrik terpecah: digabung per kalimat dan rubrik menjadi satu baris `Rubrik (N): ...; ...`; (3) rujukan "Studi Kasus 9.1" dan "Contoh 9.19" diganti deskripsi isi contoh dengan nilai ditulis ulang.
- Non-blocking ditangani: "bab" menjadi "materi" (materi dan guide); nama sumber (Walpole, bundel) dikurangi di halaman pelajar; keterangan galeri; `<desc>` knowledge-graph.svg dibangun dari daftar tepi ("A mendahului B"); prasyarat Tabel A.3 diubah dari statistik lokasi menjadi distribusi sampling (graf kerja dan SVG diperbarui).
- Tidak diubah: baris Question Map yang menyebut sumber soal lama tanpa entri di sources.md (dokumen daring tidak dapat ditautkan; sengaja); `\text` panjang tunggal yang mungkin meluap di layar sempit (belum diuji); label "Semester 1, TA 2026/2027" sudah dikonfirmasi pengguna.
- folder.json version 6. Checker: errors [].
- Belum: review independen ulang setelah perbaikan ini; nilai tabel A.3 sampai A.7 terhadap PDF Walpole (reviewer hanya menghitung dengan nilai tabel yang diberikan); uji render \text panjang di layar sempit.
- Rapikan overflow: baris jawaban panjang dipecah pada tanda baca (6 baris); folder.json version 7. Checker errors [].

## 2026-11-07 (review independen v4: accepted_with_non_blocking_notes)

- Review independen ketiga: accepted_with_non_blocking_notes, tanpa temuan blocking; angka butir yang berubah konsisten dengan hitungan scipy sebelumnya. Catatan kecil sudah dirapikan: rubrik menjadi satu baris, `\text{}` kosong dihapus, frasa "pilihan lain" dan "contoh sebelumnya" diganti, baris `\\` penutup dihapus. folder.json version 8; checker errors [].
- Terbuka (diterima sebagai batasan): rendering penuh di Horus (lebar baris panjang, gulir horizontal), nilai tabel A.3 sampai A.7 terhadap PDF Walpole, kesetiaan soal ulang terhadap teks soal asli, entri sources.md untuk dokumen soal daring, urutan slide. Status tetap draft.

## 2026-11-27 (material revision: hipotesis, regresi, cheat sheet, bundel soal 2025/2026)

- Permintaan: `/learning-workflow`, catatan baru Pengujian Hipotesis Statistik dan Simple Linear Regression and Correlation, cheat sheet rumus (termasuk distribusi sampel dan estimasi), soal dari `Bundel Soal Probabilitas dan Statistika.pdf` dikelompokkan per materi dan dibahas langkah demi langkah. Format: Horus bundled folder yang sudah ada (`if2120-probabilitas-statistika`), mode material revision. Referensi: slide 09 dan 10, Walpole 9e Bab 10 dan 11 (teks, latihan, kunci jawaban ganjil).
- Sumber baru: slide 09, slide 10, bundel soal (70 halaman; halaman gambar UAS 2013/14, 2016/17, 2017/18, 2018/19, 2020/21 no. 4, 2024/25 dibaca sebagai gambar; jawaban tulisan tangan pada UAS 2013/14 diabaikan). Ketiganya disalin ke `sources/` dan didaftarkan di `sources.md` dan `provenance.json`.
- Materi baru: `pengujian-hipotesis`, `simple-linear-regression`, `cheat-sheet-rumus`. `folder.json` versi 9, `order.materials` memuat lima materi. Guide: ringkasan, outline, prioritas diperbarui; graf pengetahuan tetap hanya untuk dua materi pertama (keputusan: tidak dibuat ulang, dinyatakan di Guide).
- Question Map: ditambah `## Latihan Pengujian Hipotesis Statistik` (17 latihan, 20 butir soal UAS), `## Latihan Simple Linear Regression and Correlation` (5 latihan, 12 butir soal UAS), `## Latihan Cheat Sheet Rumus` (8 soal pemilihan rumus, dibuat penulis); tabel UAS diperluas (butir 17 sampai 25); tambahan di Latihan Distribusi Sampel (UAS 2020/21 no. 1 dan no. 3, UAS 2021/22 DS no. 5) dan Estimasi (UAS 2013/14 no. 2).
- Keputusan penafsiran soal yang ambigu (tercatat di pembahasan): UAS 2020/21 no. 5 (dua pernyataan benar); UAS 2020/21 no. 14 (power disebut "P-value"); UAS 2017/18 no. 5 (arah H1 dua bacaan, keputusan sama); UAS 2016/17 no. 7 (parameter soal tidak cocok dengan data; sel digabung); UAS 2021/22 Regresi no. 3 (pilihan mendekati, tidak persis); UAS 2024/25 no. 3(b) (selisih sebenarnya diasumsikan 3, ditandai asumsi penulis); UAS 2018/19 bagian (c) tidak dibahas (konteks peubah tidak terbaca); UAS 2021/22 DS no. 2 tidak dibahas (tafsir soal tidak jelas).
- Oracle (scipy 1.x di venv scratch): `evidence/oracle_hipotesis.py`, `oracle_regresi.py`, `oracle_tambahan.py`, `oracle_cheatsheet.py`, `assert_tabel.py`. Hasil regresi dicocokkan dengan kunci ganjil buku: 11.1 sampai 11.13 (11.2 tidak ada di kunci), 11.13 `ŷ = 153.175 − 6.324x`, `ŷ(4.8) = 123`; 11.9 `343.706 + 3.221x`, `ŷ(35) = 456`. Nilai tabel normal, t, khi-kuadrat, F, binomial yang ditulis tangan dicek terhadap scipy (selisih di bawah ketelitian tabel).
- Cek: `check_horus_bundled_folder.py ... --provenance work/provenance.json` -> errors [] (`evidence/check-horus-output.txt`). Sintaks seluruh 2023 ekspresi matematika diparse dengan MathJax (`evidence/mathcheck.mjs`): 0 galat (MathJax, bukan KaTeX Horus).
- Belum terverifikasi: rendering di aplikasi Horus (folder `frontend` tanpa dependensi terpasang, server dev tidak berjalan), tampilan KaTeX Horus, review independen paket, kesetiaan soal yang ditulis ulang terhadap bundel, nilai tabel A.4 sampai A.6 terhadap PDF Walpole (hanya terhadap scipy). Status draft.

## 2026-11-27 (cek render di Horus)

- Dev server Horus (vite, port 5173) dijalankan; semua halaman tiga materi baru, Question Map, dan Guide dijelajah dengan tombol Next memakai skrip di konsol browser pane.
- Temuan: 1 galat KaTeX di Latihan 3 regresi (`$\$35$` dan `\$456`, lolos di MathJax tetapi gagal di KaTeX). Perbaikan: "$35$ dolar" dan `\text{ dolar}`; `folder.json` versi 10. Setelah perbaikan: 0 galat KaTeX pada Pengujian Hipotesis (16 halaman, 442 ekspresi), Simple Linear Regression (11, 209), Cheat Sheet (8, 218), Question Map (7, 1140), Guide (graf SVG termuat).
- Urutan folder sesuai `order` (10 catatan). Jawaban lipat tampil benar pada satu sampel visual.
- Belum: tampilan layar sempit; beberapa blok `katex-display` lebih lebar dari kolom (juga di halaman lama); review independen. Checker mekanis: errors [].
