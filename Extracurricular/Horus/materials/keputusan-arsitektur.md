---
title: Keputusan Arsitektur
---

## Gambaran besar

Arsitektur Horus sekarang merupakan hasil beberapa keputusan yang masing-masing menukar kesederhanaan dengan biaya tertentu. Halaman ini merangkum keputusan itu agar pemilik dapat menilainya. Bagian terakhir mencantumkan hal yang belum diputuskan.

## Keputusan yang sudah berlaku

| Keputusan | Alasan | Biaya |
| --- | --- | --- |
| Aplikasi statis tanpa server | Biaya hosting rendah, tidak ada basis data berbayar | Tidak ada akun, sinkronisasi, atau cadangan |
| Konten sebagai berkas di repositori | Riwayat versi lewat Git, penulisan memakai Markdown | Mengubah konten membutuhkan build ulang |
| Semua konten digabung saat build | Kode sederhana, tidak ada pemuatan tertunda | Berkas JavaScript utama membesar bersama konten |
| Library disalin ke IndexedDB | Pembacaan cepat setelah kunjungan pertama, mendukung riwayat Recent | Seluruh library ditulis ulang pada setiap perubahan |
| Sinkronisasi berdasarkan `version` | Murah dan mudah diprediksi | Lupa menaikkan `version` membuat isi lama tetap tampil |
| Demo berjalan di origin aplikasi | Integrasi mudah dengan halaman | Demo harus tepercaya |
| Aplikasi read-only | Satu sumber kebenaran, yaitu repositori | Tidak ada penyuntingan dari aplikasi |

## Keterbatasan yang sudah terukur

Profil kinerja menunjukkan bahwa sekitar 1,8 MB dari berkas utama adalah konten yang dimuat saat aplikasi dimulai, termasuk 74 note dan 19 demo, dan SVG dikirim dua kali. Karena IndexedDB menulis ulang seluruh library, biaya penulisan ikut naik. Pemuatan tertunda dengan `import.meta.glob` non-eager diperkirakan menjadi perbaikan terbesar dengan biaya terkecil.

## Hal yang belum diputuskan

Beberapa hal masih terbuka dan dibahas pada peta iterasi dua: strategi pencarian yang tidak memuat seluruh konten di awal, nasib IndexedDB dan unggahan Markdown lokal, serta penyimpanan konten di GitHub sebagai pengganti penggabungan saat build. Pilihan di antara hal tersebut menentukan bentuk Horus berikutnya.

> [!warning] Miskonsepsi umum
> Keyakinan yang keliru: IndexedDB berfungsi sebagai basis data utama Horus. Yang benar: IndexedDB hanya salinan kerja di satu browser, sedangkan sumber kebenaran tetap folder konten di repositori.
