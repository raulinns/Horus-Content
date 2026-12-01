---
title: Frontend
---

## Gambaran besar

Antarmuka Tocatdz harus menampilkan pekerjaan yang berlangsung lama tanpa membuat pengguna menunggu di halaman kosong. Karena itu frontend dibangun sebagai Single Page Application (SPA), yaitu aplikasi yang memuat satu halaman lalu memperbarui tampilan lewat API. Kelompok ini membahas tujuh konsep: pilihan SPA dibanding SSR, routing sisi klien, pengelolaan state server, klien API, desain responsif, pemisahan kode, dan cache HTTP aset.

Ketujuh konsep pada materi ini dikerjakan pada lane frontend. Karena itu, sesuai cakupan catatan ini, pembahasannya berhenti pada konsepnya dan tidak memuat implementasi.

## SPA dibanding SSR

Pilihan arsitektur tampilan menentukan seberapa halus pengalaman pengguna dan seberapa rumit penyajiannya.

### Konsep

Pada Server-Side Rendering (SSR), server mengirim HTML utuh untuk setiap navigasi. Pada SPA, browser memuat kerangka sekali, lalu mengambil data lewat API dan menggambar ulang bagian yang berubah (Mesbah dan van Deursen, 2007). SPA unggul pada interaksi dinamis, termasuk loading state, tetapi membebani browser dengan JavaScript awal yang lebih besar.

## Routing sisi klien

Tanpa muat ulang, peralihan halaman harus diatur di browser.

### Konsep

Routing sisi klien memetakan URL ke komponen tanpa meminta halaman baru ke server, memakai History API. React Router menyediakan rute bersarang dan layout bersama.

## State server dan polling

Data dari server berbeda sifatnya dari state lokal: ia dimiliki pihak lain dan dapat usang.

### Konsep

Pustaka seperti TanStack Query memperlakukan data server sebagai cache dengan masa segar, invalidasi, dan pengambilan ulang otomatis. Polling mengambil ulang data pada interval tertentu untuk memantau proses berjalan.

## Klien API

Semua halaman memerlukan cara seragam memanggil server.

### Konsep

Klien API terpusat mengelola kredensial, header keamanan, dan bentuk galat. CSRF (Cross-Site Request Forgery) dicegah dengan token yang harus menyertai permintaan yang mengubah data.

## Desain responsif

Pengguna membuka aplikasi dari layar yang ukurannya beragam.

### Konsep

Responsive web design menyesuaikan tata letak dengan lebar layar memakai grid fleksibel dan media query (Marcotte, 2010). Tujuannya, satu basis kode melayani semua ukuran tanpa gulir horizontal.

## Pemisahan kode

Bundel JavaScript besar memperlambat muat awal.

### Konsep

Code splitting memecah bundel menjadi bagian yang dimuat saat diperlukan (web.dev). Pada React, `lazy` dan `import()` dinamis memuat komponen berat hanya ketika dirender.

## Cache HTTP aset

Aset statis jarang berubah, tetapi berkas masuk harus selalu segar.

### Konsep

Cache HTTP (RFC 9111) mengatur penyimpanan respons. Direktif `immutable` (RFC 8246) menyatakan isi tidak berubah selama masa simpan, sehingga browser tidak perlu memvalidasi. Nama berkas yang memuat hash isi memungkinkan masa simpan panjang tanpa risiko usang.

Sampai di sini, sistem sudah dapat dipakai. Pertanyaan berikutnya adalah bagaimana kita mengetahui apa yang terjadi di dalamnya saat berjalan.
