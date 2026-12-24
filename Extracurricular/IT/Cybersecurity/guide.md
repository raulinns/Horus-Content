---
title: Panduan
---

## Identitas catatan

| Atribut | Keterangan |
| --- | --- |
| Jenis | Catatan ekstrakurikuler, bukan mata kuliah |
| Cakupan | Layer 0 katalog sumber belajar Cybersecurity: fondasi komputer dan sistem operasi, jaringan, prinsip keamanan, pemrograman dan scripting, serta keterampilan profesional |
| Ujian | Tidak ada |
| Sumber utama | Wiki Clouds-Against-Humanity, *Operating Systems: Three Easy Pieces* (OSTEP), Python Tutorial resmi, dan katalog sumber belajar milik pengguna |

## Ringkasan

Catatan ini mendokumentasikan lapisan fondasi dari katalog sumber belajar Cybersecurity, yaitu pengetahuan yang menjadi prasyarat bagi topik keamanan yang lebih khusus. Catatan dimulai dari cara sistem operasi mengelola process, memori, dan berkas, karena hampir setiap serangan dan pertahanan bekerja di atas mekanisme itu. Setelah itu, catatan membahas jaringan, prinsip keamanan beserta kosakata ancamannya, dan scripting sebagai alat kerja sehari-hari. Catatan ditutup dengan keterampilan profesional, karena pekerjaan keamanan berlangsung di dalam organisasi yang memakai ticket, change request, dan dokumentasi.

## Outline

1. Dasar komputer dan sistem operasi: process, system call, context switch, address space, file descriptor, firmware Intel ME dan AMD PSP, desain kernel.
2. Dasar Jaringan untuk Keamanan: alamat IP, CIDR, port, TCP dan UDP, NAT, firewall, model OSI, DNS, request HTTPS, proxy dan CDN.
3. Prinsip Keamanan: triad CIA, trade-off, prinsip desain dan risiko, kosakata ancaman, CVE, CVSS, KEV, kerangka kepatuhan, red team dan blue team.
4. Pemrograman dan Scripting: shell, pipe, environment variable, exit code, script yang aman, alur kontrol Python, pustaka standar, API, token.
5. Keterampilan profesional dan karier: ticket, change request, runbook, on-call, post-mortem, permintaan akses, peran, sertifikasi, home lab.

## Knowledge graph

![Knowledge graph Cybersecurity Layer 0: urutan prasyarat antar-Materi](diagrams/knowledge-graph.svg)
