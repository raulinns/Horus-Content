---
title: Pipeline Konten
---

## Gambaran besar

Konten berpindah melalui empat tahap sebelum menjadi halaman yang terlihat: penulisan, penggabungan saat build, impor ke library, dan render. Memahami urutan ini menjelaskan mengapa perubahan pada berkas tidak langsung terlihat pada browser yang sudah pernah membuka Horus.

## Penulisan

Konten ditulis langsung di folder `content/knowledge/<folder>/`. Aplikasi bersifat read-only: tidak ada mode editor dan tidak ada unggahan. Penulisan mengikuti aturan di `content/knowledge/README.md`, misalnya tanpa heading tingkat satu dan dengan callout hanya untuk `Contoh` dan `Miskonsepsi umum`.

## Penggabungan saat build

Pada saat build atau dev server, Vite memuat seluruh berkas konten melalui `import.meta.glob` dengan alias `@knowledge-content`. Pola yang dimuat mencakup manifest `folder.json`, lima berkas pendukung, `materials/*.md`, `demos/*.js`, dan aset gambar di `diagrams/` dan `sources/`. Direktori berawalan `_`, seperti `_template`, tidak didaftarkan.

Karena pemuatan ini bersifat eager, semua teks Markdown ikut masuk ke berkas JavaScript utama. Hal ini membuat aplikasi sederhana, tetapi juga membuat bobotnya bertambah setiap kali konten bertambah. Bagian Keputusan arsitektur membahas konsekuensinya.

> [!example] Contoh
> Dari profil kinerja Horus. Berkas JavaScript utama berukuran sekitar 2,88 MB mentah dan 800 kB setelah gzip. Sekitar 1,8 MB di antaranya adalah konten yang dimuat saat aplikasi dimulai.

## Pengurutan

Urutan material dan demo dibaca dari `order` pada `folder.json`. Berkas yang tidak terdaftar ditambahkan di akhir, dan aplikasi hanya menulis peringatan di console untuk entri yatim atau ganda. Akibatnya aplikasi tidak menolak folder yang urutannya keliru. Pemeriksaan ketat dilakukan oleh skrip pemeriksa konten, bukan oleh aplikasi.

## Render

Saat note dibuka, Markdown diproses oleh react-markdown dengan plugin untuk tabel (`remark-gfm`), matematika (`remark-math` dan `rehype-katex`), dan penyaringan HTML (`rehype-sanitize`). Gambar dicari melalui registri aset folder, dan hanya aset dengan path aman yang diizinkan. SVG ditolak bila memuat skrip, tautan eksternal, atau konstruksi lain yang berbahaya.

Dengan demikian, konten tepercaya dan konten yang disaring hidup berdampingan: Markdown dan SVG disaring, sedangkan demo dipercaya.
