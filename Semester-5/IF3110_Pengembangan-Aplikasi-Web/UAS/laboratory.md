---
title: Laboratorium
---

Laboratorium berisi demo interaktif yang berjalan mandiri di browser tanpa koneksi internet. Demo memakai data buatan dan model yang disederhanakan, sehingga membantu eksplorasi tetapi tidak membuktikan penguasaan materi.

| Nama file | Deskripsi singkat |
| --- | --- |
| [teknik-komunikasi.js](demos/teknik-komunikasi.js) | Membandingkan short polling, long polling, Server-Sent Events, dan WebSocket dari waktu event, interval polling, dan timeout yang dapat diubah. |
| [antrean-job.js](demos/antrean-job.js) | Menelusuri arsitektur blocking dan queue dari jumlah request, jumlah worker, durasi job, pola kegagalan, retry, dan dead-letter queue. |

## Progressive Web App dan Teknik Komunikasi - Simulasi Teknik Komunikasi

Pilih preset pola event atau tulis waktu event sendiri, lalu bandingkan jumlah request, respons kosong, dan keterlambatan pengiriman pesan pada keempat teknik komunikasi.

## Asynchronous Processing - Simulasi Antrean Job

Pilih preset eksperimen atau ubah jumlah worker, durasi job, dan pola kegagalan, lalu telusuri isi queue, pekerjaan setiap worker, retry, dan dead-letter queue dari waktu ke waktu.
