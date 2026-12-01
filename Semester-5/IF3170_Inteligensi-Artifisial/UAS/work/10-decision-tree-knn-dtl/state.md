# Status pekerjaan

- Mode: paket baru, profil generik; sumber: tiga lampiran PDF IF3170.
- Cakupan: 10a tipe atribut, representasi, ID3 dan gain; 10b jarak, k dan validasi; 10c overfitting, pruning, atribut kontinu/hilang, gain ratio dan biaya.
- Penekanan Pareto, latihan buatan dan solusi soal sumber 10c halaman 33 dengan konvensi eksplisit berada di index.md.
- Review independen awal menolak rencana; rencana revisi diterima pada review kedua. Review akhir pertama menolak diagram; review ulang menerima perbaikan diagram dan pemeriksaan terarah paket. Review tersebut bukan audit penuh atas semua klaim dan perilaku demo. Status tetap draft.
- Ekstraksi pdftotext mencakup ketiga PDF; halaman 10a 16 dan 10c 26, 32, 33 diperiksa visual. Gambar lain belum diperiksa menyeluruh.
- Python 3 memeriksa JSON, path manifest, ketergantungan graph, anchor, referensi konsep, XML SVG; hitungan diperiksa terpisah. Ini bukan validasi skema menyeluruh.
- Playwright Chromium memeriksa demo di lebar 390/1100 px, normal, tie, kosong, invalid, batas, reset, input berubah, Enter, reduced motion, overflow, error JS, request HTTP dan storage; hasil lulus untuk kasus tersebut. Screenshot sementara /tmp/if3170-visual/demo-{390,1100}.png.
- Review akhir awal menemukan hitungan daun hilang dan teks ponsel kecil. SVG direvisi menjadi vertikal, semua hitungan daun ditambahkan, dan render final 390/1100 px diperiksa visual pada tema terang. Screenshot /tmp/if3170-visual/diagram-final-{390,1100}.png; tidak mengklaim dukungan tema gelap.
- YAML frontmatter diparse dengan library yaml dari checkout Horus, status draft; lulus tanpa error.
- Kompatibilitas Horus dan interoperabilitas directive belum diuji; konten tetap profil generik.
- Envelope assignment/handoff setiap peran dan bukti visual seluruh slide belum disusun lengkap; pekerjaan ini tidak mengklaim seluruh proses administratif workflow atau audit sumber menyeluruh sudah selesai.
