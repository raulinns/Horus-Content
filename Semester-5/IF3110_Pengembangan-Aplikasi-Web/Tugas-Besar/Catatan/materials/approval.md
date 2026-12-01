---
title: Approval
---

## Gambaran besar

Sebuah migration yang berhasil di-commit belum tentu aman bagi aplikasi lain yang memakai database yang sama. Karena itu Tocatdz memisahkan tiga hal yang pada aplikasi sederhana sering menyatu, yaitu orang yang mengusulkan perubahan, orang yang menyetujuinya, dan proses yang menjalankannya. Halaman ini membahas pemisahan yang pertama dan kedua, yaitu approval. Pemisahan ketiga, yaitu eksekusi oleh worker, dibahas pada materi Asinkron dan Konkurensi.

Kelompok ini hanya memuat satu konsep, tetapi konsep itu menjadi gerbang bagi seluruh alur Milestone 2. Tanpa approval yang sah, sebuah change request tidak pernah berubah dari `approved` menjadi `queued`, sehingga job tidak pernah dibuat.

Konsep pada materi ini dikerjakan pada lane domain dan API. Karena itu, sesuai cakupan catatan ini, pembahasannya berhenti pada konsepnya dan tidak memuat implementasi.

## Four-eyes approval

Pertanyaan yang mendasari konsep ini sederhana: apakah satu orang boleh sekaligus mengusulkan dan menyetujui perubahan yang berisiko? Jawaban yang lazim dalam rekayasa keamanan adalah tidak. Prinsip ini disebut separation of duties, dan penerapannya pada persetujuan perubahan dikenal sebagai four-eyes principle: dua orang berbeda harus melihat perubahan itu sebelum perubahan berlaku.

### Konsep

Four-eyes approval berarti perubahan berisiko memerlukan persetujuan eksplisit dari pihak lain yang berwenang. Separation of duties sendiri berakar pada kebijakan integritas Clark dan Wilson (1987), yang menyatakan bahwa pihak yang mengubah data tidak boleh menjadi satu-satunya pihak yang mengesahkan perubahan itu. Standar kontrol keamanan modern, misalnya kontrol AC-5 pada NIST SP 800-53, memasukkan prinsip yang sama sebagai syarat dasar.

Pada Tocatdz, kewenangan itu tidak diberikan kepada sembarang pengguna. Setiap group yang memiliki akses ke database target harus disetujui oleh leader group tersebut. Dengan demikian, persetujuan bersifat per group, bukan sekadar satu klik dari satu administrator.

Setelah persetujuan sah, perubahan masih harus disimpan dengan cara yang tidak dapat dimanipulasi. Materi Database dan Integritas Data membahas bagaimana definisi migration dan riwayatnya dikunci oleh database itu sendiri.
