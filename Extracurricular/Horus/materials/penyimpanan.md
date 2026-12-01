---
title: Penyimpanan
---

## Gambaran besar

Horus tidak memiliki server atau basis data. Seluruh data berada di dua tempat: berkas konten di repositori sebagai sumber, dan IndexedDB di browser sebagai salinan kerja. Halaman ini menjelaskan bagaimana kedua tempat itu disinkronkan.

## Sumber dan salinan kerja

Sumber kebenaran adalah folder `content/knowledge/` yang masuk ke build. Pada kunjungan pertama, aplikasi menyalin semua note bawaan ke IndexedDB, yaitu basis data `horus-library` dengan satu object store `library` dan satu kunci `current`. Seluruh library, yaitu daftar folder dan note, disimpan sebagai satu objek pada kunci itu.

Akibatnya, setiap perubahan pada library menulis ulang seluruh objek. Pendekatan ini sederhana, tetapi biayanya naik seiring jumlah dan ukuran note.

## Sinkronisasi versi

Aplikasi tidak menyalin ulang konten pada setiap kunjungan. Ia membandingkan `version` setiap folder di bundle dengan `contentVersions` yang tersimpan. Bila versi di bundle lebih tinggi, folder itu disinkronkan: nama folder diperbarui, note baru ditambahkan, note yang berubah diganti, dan note yang sudah tidak ada di bundle dihapus.

Karena itu, setiap perubahan pada note atau urutan folder harus disertai kenaikan `version`. Tanpa kenaikan itu, browser yang sudah menyimpan folder tersebut tetap menampilkan isi lama.

> [!warning] Miskonsepsi umum
> Keyakinan yang keliru: menyimpan berkas yang berubah sudah cukup agar browser menampilkan isi baru. Yang benar: sinkronisasi hanya berjalan bila `version` pada `folder.json` naik, sehingga isi baru tidak tampil tanpa kenaikan itu.

## Folder yang diganti nama

Mengganti `id` folder membutuhkan perubahan kode. ID lama harus ditambahkan ke daftar `retiredBundledFolders` di `library.ts`, agar salinan lama di browser pengguna dibersihkan. Tanpa langkah ini, folder lama tetap tampil bersama folder baru.

## Data pribadi pengguna

Selain konten bawaan, library menyimpan data yang tidak berasal dari bundle, yaitu `openedAt` untuk riwayat Recent. Data ini hanya ada di browser tersebut. Aplikasi tidak menyinkronkannya ke perangkat lain dan tidak memiliki cadangan.
