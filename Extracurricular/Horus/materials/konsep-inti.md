---
title: Konsep Inti
---

## Gambaran besar

Horus harus menampilkan banyak catatan belajar tanpa server aplikasi dan tanpa basis data berbayar. Karena itu seluruh konten disimpan sebagai berkas di repositori, lalu dibaca oleh aplikasi web statis di browser. Halaman ini memperkenalkan unit dasar yang dipakai semua bagian lain, yaitu folder, note, section, dan demo.

## Folder dan note

Unit terbesar adalah folder, yaitu satu direktori di `content/knowledge/` yang mewakili satu mata kuliah atau satu topik. Setiap folder berisi note, yaitu satu berkas Markdown yang menjadi satu halaman bacaan. Karena itu, mengubah isi Horus berarti mengubah berkas Markdown, bukan memasukkan data ke aplikasi.

Setiap folder dikenali oleh berkas `folder.json`. Berkas ini memuat `id`, `name`, bilangan bulat `version`, dan `order` yang menentukan urutan tampilan. Nilai `id` harus sama persis dengan nama direktori, sehingga folder dengan `id` yang berbeda dari direktorinya tidak didaftarkan.

> [!example] Contoh
> Buatan penulis. Folder `architecture-design` memiliki `folder.json` dengan `id` bernilai `architecture-design`. Karena nilainya sama dengan nama direktori, aplikasi mendaftarkannya sebagai folder.

## Section

Setiap note termasuk salah satu section, yaitu `guide`, `material`, `laboratory`, `question-map`, `gallery`, atau `sources`. Lima berkas pendukung selalu ada dan nama berkasnya menentukan section: `guide.md`, `laboratory.md`, `question-map.md`, `gallery.md`, dan `sources.md`. Semua berkas di `materials/` otomatis menjadi section `material`.

Dengan pembagian ini, setiap folder memiliki bentuk yang sama. Akibatnya pembaca selalu menemukan Guide, Materials, Laboratory, Question Map, Gallery, dan Sources pada urutan yang sama, apa pun topiknya.

## Demo

Demo adalah modul JavaScript di `demos/` yang menyediakan `meta` dan fungsi `mount`. Aplikasi memasangnya langsung di halaman tanpa iframe, sehingga demo berjalan dalam origin aplikasi. Konsekuensinya, demo diperlakukan sebagai kode tepercaya milik proyek, bukan unggahan pengguna.

> [!warning] Miskonsepsi umum
> Keyakinan yang keliru: demo terisolasi seperti halaman terpisah. Yang benar: demo berjalan di origin yang sama dengan aplikasi, sehingga hanya kode yang ditulis dan ditinjau pemilik yang boleh ditempatkan di `demos/`.

## Identitas note

Setiap note memiliki ID yang dibentuk dari awalan folder dan nama berkas tanpa ekstensi. Awalannya adalah `noteIdPrefix` bila ada, atau `id` folder bila tidak ada. Dengan demikian, `materials/knn.md` pada folder berawalan `if3170` menjadi note `if3170-knn`. Akibatnya, mengganti nama berkas mengganti identitas note.
