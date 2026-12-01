# Riwayat Proyek

Catat hanya event material: perubahan scope/sumber, keputusan approval, checkpoint
penulisan, provenance visual, hasil build/QA, dan
blocker. Jangan menyimpan credential atau data pribadi yang tidak diperlukan.

## Event

- `2026-10-09T08:00:41+07:00` — **initialization** — Membuat scaffold `Catatan/UTS` dengan entrypoint `UTS-IF3130-SisParTer.tex` berdasarkan profil personal yang dipilih pengguna.
- `2026-10-09T08:00:41+07:00` — **inventory** — Menginventaris `../../Materi/01-Konsep-Dasar-Komputasi -Paralel.pdf.pdf` (55 halaman, SHA-256 `bcd531e266c740b8a9dc3eac4273f5288493ab25e03f9867d5996f9891d3959c`) dan memverifikasi seluruh halaman melalui ekstraksi teks serta contact sheet visual.
- `2026-10-09T08:00:41+07:00` — **inventory** — Mencatat anomali provenance: halaman judul deck memakai kode `IF3230` dan metadata internal PDF menyebut `IF3291 Jaringan Komputer dan Pengamanannya`; proyek memakai `IF3130` sesuai instruksi eksplisit pengguna dan lokasi repositori.
- `2026-10-09T08:00:41+07:00` — **outline_review** — Menyusun outline dosen, outline formal dependency-aware, traceability 17 baris, manifest 20 unit konsep, dan audit granularitas. Semua topik dosen telah dipetakan tanpa blocker.
- `2026-10-09T08:00:41+07:00` — **awaiting_approval** — Outline ditahan untuk persetujuan eksplisit pengguna. Section materi, visual final, build, dan QA belum dimulai.
- `2026-10-09T08:14:34+07:00` — **writing_active_material** — Pengguna menyetujui outline secara eksplisit dengan pernyataan “Outline disetujui, lanjutkan jadi catatan lengkap”. Materi aktif ditetapkan ke `01-konsep-dasar-komputasi-paralel`.
- `2026-10-09T08:21:06+07:00` — **writing_active_material** — Menulis 20 unit konsep pada `section/01-konsep-dasar-komputasi-paralel.tex` dengan narasi ekspositoris, matriks perbandingan, dua pseudocode, trace partial sum, worked example, analisis kompleksitas, dan referensi primer pendukung.
- `2026-10-09T08:21:06+07:00` — **writing_active_material** — Mengoreksi kesalahan aritmetika sumber kelas: `5+2+7` bernilai 14, bukan 15; total 24 nilai adalah 94, bukan 95. Koreksi ditampilkan eksplisit tanpa mengubah pelajaran algoritmik.
- `2026-10-09T08:21:06+07:00` — **qa** — Membuat dan memverifikasi tiga visual deterministik: perbandingan data/task parallelism, pohon reduksi, dan model shared/distributed-memory. Foto aplikasi, diagram lingkaran kapasitas, grafik prosesor padat, dan timeline padat ditolak karena narasi/tabel lebih terbaca pada ukuran PDF.
- `2026-10-09T08:21:06+07:00` — **qa** — Build final sukses, 14 halaman A4. Tidak ada error LaTeX, undefined reference/citation, overfull box, atau underfull box. Semua halaman dirender dan diinspeksi untuk outline, listing, tabel, diagram, caption, page break, clipping, overlap, dan keterbacaan.
- `2026-10-09T08:21:06+07:00` — **complete** — Materi `01-konsep-dasar-komputasi-paralel` selesai; manifest 20/20 konsep berstatus `covered`, indeks mata kuliah menautkan PDF final, dan state/build/QA konsisten.
