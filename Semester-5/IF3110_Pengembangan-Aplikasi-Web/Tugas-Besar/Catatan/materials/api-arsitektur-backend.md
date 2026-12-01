---
title: API dan Arsitektur Backend
---

## Gambaran besar

API adalah satu-satunya pintu yang dilalui antarmuka untuk mengubah negara sistem. Karena itu mutu API menentukan apakah aturan di lapisan bawah, seperti approval dan idempotency, benar-benar terjaga. Kelompok ini membahas empat konsep: kontrak dan semantik HTTP, middleware pelindung, optimistic concurrency, dan pagination. Keempatnya menjawab satu pertanyaan, yaitu bagaimana klien dan server saling memahami tanpa salah tafsir, walaupun banyak permintaan datang bersamaan.

Keempat konsep pada materi ini dikerjakan pada lane domain dan API. Karena itu, sesuai cakupan catatan ini, pembahasannya berhenti pada konsepnya dan tidak memuat implementasi.

## REST, kontrak OpenAPI, dan semantik status HTTP

Klien dan server dikembangkan terpisah, sehingga keduanya memerlukan perjanjian tertulis.

### Konsep

REST adalah gaya arsitektur yang memperlakukan sistem sebagai kumpulan resource yang dimanipulasi melalui antarmuka seragam (Fielding, 2000). Semantik metode dan kode status HTTP didefinisikan pada RFC 9110: 202 berarti permintaan diterima tetapi belum selesai diproses, 401 berarti tidak terautentikasi, 403 berarti dilarang, dan 409 berarti konflik dengan keadaan sumber daya. Kode 429 untuk pembatasan laju didefinisikan pada RFC 6585. Kontrak OpenAPI menuliskan perjanjian ini dalam bentuk yang dapat dibaca mesin.

## Middleware, request ID, dan pemulihan panic

Logika lintas-endpoint tidak layak ditulis ulang pada setiap handler.

### Konsep

Middleware adalah lapisan yang membungkus handler untuk menangani urusan bersama seperti identitas request, header keamanan, pencatatan, dan pemulihan dari panic. Pada Go, panic yang tidak ditangani mengakhiri goroutine request, sehingga server perlu memulihkannya agar satu request buruk tidak menjatuhkan layanan.

## Optimistic concurrency pada resource

Dua pengguna dapat membuka resource yang sama dan bertindak berdasarkan tampilan yang sudah usang.

### Konsep

Optimistic concurrency membiarkan banyak pihak bekerja tanpa lock, tetapi memeriksa saat menulis bahwa data belum berubah sejak dibaca, biasanya lewat nomor versi (Fowler, Optimistic Offline Lock). Bila versi berbeda, penulisan ditolak sebagai konflik.

## Pagination

Daftar riwayat dapat tumbuh tanpa batas.

### Konsep

Pagination membagi hasil menjadi halaman agar respons berukuran terbatas. Penyaringan harus diterapkan sebelum pemotongan halaman, jika tidak halaman dapat tampak bolong.

Sisi server kini lengkap. Berikutnya, bagaimana antarmuka di browser mengonsumsi API ini.
