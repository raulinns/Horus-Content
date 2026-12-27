---
title: Panduan
---

## Identitas catatan

| Atribut | Keterangan |
| --- | --- |
| Jenis | Catatan ekstrakurikuler, bukan mata kuliah |
| Cakupan | Domain Fondasi katalog sumber belajar Cybersecurity: komputer dan sistem operasi, jaringan, prinsip keamanan, pemrograman dan scripting, Git dan format data, serta keterampilan profesional |
| Ujian | Tidak ada |
| Sumber utama | Wiki Clouds-Against-Humanity, *Operating Systems: Three Easy Pieces* (OSTEP), Python Tutorial resmi, dan katalog sumber belajar milik pengguna |

## Ringkasan

Catatan ini mendokumentasikan lapisan fondasi dari katalog sumber belajar Cybersecurity, yaitu pengetahuan yang menjadi prasyarat bagi topik keamanan yang lebih khusus. Catatan dimulai dari cara sistem operasi mengelola process, memori, dan berkas, karena hampir setiap serangan dan pertahanan bekerja di atas mekanisme itu. Setelah itu, catatan membahas jaringan, prinsip keamanan beserta kosakata ancamannya, dan scripting sebagai alat kerja sehari-hari. Catatan ditutup dengan keterampilan profesional, karena pekerjaan keamanan berlangsung di dalam organisasi yang memakai ticket, change request, dan dokumentasi.

## Outline

1. Dasar komputer dan sistem operasi: process, system call, context switch, address space, file descriptor, firmware Intel ME dan AMD PSP, desain kernel.
2. Dasar Jaringan untuk Keamanan: alamat IP, CIDR, port, TCP dan UDP, NAT, firewall, model OSI, DNS, request HTTPS, proxy dan CDN.
3. Prinsip Keamanan: triad CIA, trade-off, prinsip desain dan risiko, kosakata ancaman, CVE, CVSS, KEV, kerangka kepatuhan, red team dan blue team.
4. Pemrograman dan Scripting: shell, pipe, environment variable, exit code, script yang aman, alur kontrol Python, pustaka standar, API, token.
5. Git dan Format Data.
6. Keterampilan profesional dan karier: ticket, change request, runbook, on-call, post-mortem, permintaan akses, peran, sertifikasi, home lab.

## Jalur belajar

### Layer 0: Fondasi independen

1. [Dasar komputer dan sistem operasi](materials/dasar-komputer-dan-os.md) · Fondasi
2. [Prinsip Keamanan: Triad CIA, Kosakata Ancaman, dan Aturan Pengujian](materials/prinsip-keamanan.md) · Fondasi
3. [Dasar Jaringan untuk Keamanan](materials/dasar-jaringan.md) · Fondasi
4. [Keterampilan profesional dan karier](materials/keterampilan-profesional.md) · Fondasi
5. [Pemrograman dan Scripting](materials/pemrograman-dan-scripting.md) · Fondasi

### Layer 1: Platform dan prinsip inti

6. [Administrasi Linux](../Sistem-dan-Platform/materials/administrasi-linux.md) · Sistem dan Platform
7. [Kriptografi](../Identitas-dan-Kriptografi/materials/kriptografi.md) · Identitas dan Kriptografi
8. [GRC dan Kebijakan Keamanan](../Tata-Kelola-dan-Domain-Khusus/materials/grc-dan-kebijakan.md) · Tata Kelola dan Domain Khusus
9. [Windows dan Active Directory](../Sistem-dan-Platform/materials/windows-dan-active-directory.md) · Sistem dan Platform
10. [Git dan Format Data](materials/git-dan-format-data.md) · Fondasi

### Layer 2: Blok bangunan terapan

11. [Virtualisasi dan Container](../Sistem-dan-Platform/materials/virtualisasi-dan-container.md) · Sistem dan Platform
12. [Keamanan Jaringan](../Jaringan-dan-Monitoring/materials/keamanan-jaringan.md) · Jaringan dan Monitoring
13. [Identitas dan Manajemen Akses](../Identitas-dan-Kriptografi/materials/identitas-dan-akses.md) · Identitas dan Kriptografi
14. [Threat Modeling dan Kerangka Serangan](../Tata-Kelola-dan-Domain-Khusus/materials/threat-modeling.md) · Tata Kelola dan Domain Khusus
15. [Teknologi Web dan API](../Web-dan-Cloud/materials/teknologi-web-dan-api.md) · Web dan Cloud

### Layer 3: Disiplin keamanan

16. [Hardening Sistem dan Proteksi Endpoint](../Sistem-dan-Platform/materials/hardening-dan-endpoint.md) · Sistem dan Platform
17. [Analisis Trafik dan NSM](../Jaringan-dan-Monitoring/materials/analisis-trafik.md) · Jaringan dan Monitoring
18. [SIEM dan Detection Engineering](../Jaringan-dan-Monitoring/materials/siem-dan-deteksi.md) · Jaringan dan Monitoring
19. [Cloud dan Infrastructure as Code](../Web-dan-Cloud/materials/cloud-dan-iac.md) · Web dan Cloud
20. [Keamanan Aplikasi Web](../Web-dan-Cloud/materials/keamanan-aplikasi-web.md) · Web dan Cloud
21. [Reconnaissance dan Manajemen Kerentanan](../Ofensif-Red-Team/materials/rekon-dan-kerentanan.md) · Ofensif (Red Team)

### Layer 4: Praktik spesialis

22. [Privasi dan OPSEC](../Tata-Kelola-dan-Domain-Khusus/materials/privasi-dan-opsec.md) · Tata Kelola dan Domain Khusus
23. [Keamanan Cloud dan DevSecOps](../Web-dan-Cloud/materials/keamanan-cloud.md) · Web dan Cloud
24. [Incident Response](../Pertahanan-Blue-Team/materials/incident-response.md) · Pertahanan (Blue Team)
25. [Threat Intelligence dan Threat Hunting](../Pertahanan-Blue-Team/materials/threat-intelligence.md) · Pertahanan (Blue Team)
26. [Deception dan Honeypot](../Pertahanan-Blue-Team/materials/deception-dan-honeypot.md) · Pertahanan (Blue Team)
27. [Penetration Testing dan Eksploitasi](../Ofensif-Red-Team/materials/penetration-testing.md) · Ofensif (Red Team)
28. [Forensik Digital](../Pertahanan-Blue-Team/materials/forensik-digital.md) · Pertahanan (Blue Team)
29. [Social Engineering](../Ofensif-Red-Team/materials/social-engineering.md) · Ofensif (Red Team)

### Layer 5: Lanjutan dan ahli

30. [Arsitektur Keamanan dan Keamanan Data](../Identitas-dan-Kriptografi/materials/arsitektur-keamanan.md) · Identitas dan Kriptografi
31. [Keamanan IoT dan ICS](../Tata-Kelola-dan-Domain-Khusus/materials/keamanan-iot-dan-ics.md) · Tata Kelola dan Domain Khusus
32. [Analisis Malware dan Reverse Engineering](../Ofensif-Red-Team/materials/analisis-malware.md) · Ofensif (Red Team)
33. [Exploit Development](../Ofensif-Red-Team/materials/exploit-development.md) · Ofensif (Red Team)

## Knowledge graph

![Knowledge graph Cybersecurity: semua Materi per domain dan prasyaratnya](diagrams/knowledge-graph.svg)
