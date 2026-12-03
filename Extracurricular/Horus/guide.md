---
title: Panduan Arsitektur Horus
---

## Identitas catatan

| Atribut | Keterangan |
| --- | --- |
| Topik | Cara kerja Horus: arsitektur, konsep inti, pipeline konten, penyimpanan, dan navigasi |
| Jenis | Catatan proyek, bukan mata kuliah |
| Dasar | Kode di repositori Horus (`frontend/` dan `content/knowledge/`) |
| Pembaca | Pemilik Horus yang menilai keputusan arsitektur |

## Ringkasan

Horus adalah pembaca catatan belajar yang berjalan sepenuhnya di browser. Konten ditulis sebagai folder Markdown di repositori, digabung ke aplikasi saat build, lalu disalin ke IndexedDB agar dapat dibaca, dicari, dan dikelompokkan. Catatan ini menjelaskan setiap tahap tersebut agar pemilik dapat menilai keputusan yang sudah diambil dan keputusan yang masih terbuka.

## Outline

1. Konsep inti: folder, note, section, dan demo sebagai unit dasar.
2. Pipeline konten: dari berkas Markdown hingga halaman yang tampil.
3. Penyimpanan: konten bawaan, IndexedDB, dan sinkronisasi versi.
4. Navigasi: satu rute `/knowledge`, parameter query, dan rute folder.
5. Keputusan arsitektur: apa yang sudah diputuskan, biayanya, dan apa yang terbuka.

## Knowledge graph

![Hubungan prasyarat antarmateri pada folder ini](diagrams/knowledge-graph.svg)

## Prioritas

Belum diberikan.
