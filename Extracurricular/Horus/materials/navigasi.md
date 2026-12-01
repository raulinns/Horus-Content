---
title: Navigasi
---

## Gambaran besar

Horus adalah single-page application. Server hanya mengirim satu berkas `index.html`, dan JavaScript memutuskan tampilan yang muncul. Halaman ini menjelaskan bagaimana alamat URL diterjemahkan menjadi tampilan, termasuk rute folder `/knowledge/<id>`.

## Satu rute dasar

Rute dasar aplikasi adalah `/knowledge`. Alamat `/` dan `/knowledge/` dialihkan ke `/knowledge`. Hosting mengembalikan `index.html` untuk semua alamat melalui aturan rewrite di `vercel.json`, sehingga pembukaan alamat langsung tidak menghasilkan 404.

## Parameter query

Tampilan ditentukan oleh parameter query `view`, yaitu `home`, `folder`, `note`, `all`, `recent`, `folders`, atau `tags`. Parameter lain, seperti `id` dan `section`, memilih folder, note, atau halaman di dalamnya. Dengan pola ini, satu komponen dapat melayani semua tampilan tanpa pustaka routing.

> [!example] Contoh
> Buatan penulis. Alamat `/knowledge?view=folder&id=architecture-design` membuka folder Arsitektur Horus. Alamat `/knowledge?view=folder&id=architecture-design&section=guide` membuka Guide folder itu.

## Rute folder

Rute `/knowledge/<id>` adalah singkatan untuk membuka folder tertentu. Aplikasi mengubahnya menjadi `/knowledge?view=folder&id=<id>`, sehingga satu folder dapat dibagikan dengan alamat yang mudah dibaca. Bila `<id>` tidak cocok dengan folder mana pun, tampilan menunjukkan pesan bahwa folder tidak ditemukan.

## Struktur halaman dalam folder

Navbar folder menampilkan Guide, Laboratory, Question Map, Gallery, dan Sources sebagai teks, serta materi sebagai chip. Panel Contents memiliki Daftar isi untuk heading halaman aktif dan Daftar halaman untuk semua halaman folder. Pembaca membagi note menjadi halaman pada setiap heading tingkat dua.

## Pencarian

Pencarian berjalan di browser dan memeriksa judul, isi Markdown, nama berkas, tag, dan nama folder dengan pencocokan substring. Karena seluruh library sudah ada di memori, pencarian tidak membutuhkan server. Sebaliknya, setiap pencarian memindai seluruh teks, sehingga biayanya naik seiring ukuran library.
