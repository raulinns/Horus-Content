# Template Diagram Sistem Informasi

## Cara membuka
1. Buka https://app.diagrams.net/.
2. Pilih **Device** jika diminta lokasi penyimpanan.
3. Gunakan **File > Open From > Device**, pilih `Template_Diagram_Sistem_Informasi.drawio`.
4. Pilih tab di bagian bawah; duplikasi tab lalu ganti semua `[placeholder]`.
5. Jika hanya ingin satu jenis diagram, buka file terpisah dari folder `template_per_diagram` dalam ZIP.

Seluruh diagram berisi shape, teks, dan konektor yang dapat diedit; bukan screenshot.
Template menggabungkan jenis diagram berulang dan memberi halaman sumber pada tiap tab.
Contoh perusahaan di PDF dipakai sebagai pola; template tidak menyalin seluruh isi tiap contoh.
Model UML/DFD/ERD dan IGOE/choreography yang hanya disebut dalam PDF diberi label Pelengkap.
Proporsi Fayol adalah ilustrasi, bukan angka pasti dari slide. Catatan `perlu dicek` dari sumber dipertahankan.

## Aturan BPMN penting
- Pool adalah partisipan; lane adalah peran di dalam satu pool.
- Sequence flow garis penuh hanya di dalam satu pool, boleh melintasi lane.
- Message flow putus-putus harus antar-pool.
- XOR = satu jalur, AND = semua jalur paralel, OR = satu atau lebih jalur yang memenuhi kondisi.
- Start dan end harus ada; cabang gagal harus memiliki penyelesaian.
- Palet task/event memakai shape BPMN bawaan draw.io dengan marker jenisnya.

## Daftar tab
- **00 MULAI DI SINI** — PDF Catatan UTS IF3141 Sistem Informasi, 120 halaman
- **01 BPMN - Alur dasar** — Bab 2.3, hal. 25-28
- **02 BPMN - XOR keputusan** — Bab 2.3, hal. 25-28
- **03 BPMN - AND paralel** — Bab 2.3, hal. 25-28
- **04 BPMN - OR inklusif** — Bab 2.3, hal. 25-28
- **05 BPMN - Pool dan lane** — Bab 2.3 dan 5.5, hal. 27, 66-68
- **06 BPMN - Data boundary dan signal** — Bab 6.13, hal. 115-117
- **07 BPMN - Subprocess** — Bab 2.3, hal. 25
- **08 BPMN - Transaction** — Bab 2.3, hal. 25-26
- **09 BPMN - Choreography** — Bab 2.3, hal. 25 (jenis diagram disebut)
- **10 BPMN - Palet task dan data** — Bab 2.3, hal. 25-26
- **11 BPMN - Palet event** — Bab 2.3, hal. 26-27
- **12 BPMN - Gateway dan flow** — Bab 2.3, hal. 26-27
- **13 BPMN - Pola message flow** — Bab 6.14, hal. 117-118
- **14 BPMN - As-is katering** — Bab 5.5 Contoh A, hal. 67
- **15 BPMN - As-is bengkel** — Bab 5.5 Contoh B, hal. 68
- **16 BPMN - As-is klinik** — Bab 5.5 Contoh C, hal. 68
- **17 Swimlane - Persetujuan invoice** — Bab 6.12, hal. 114-115
- **18 BPMN - Kolaborasi 3 partisipan** — Bab 6.15, hal. 118-120
- **19 Flowchart - Keputusan dan loop** — Bab 6.10, hal. 109-112
- **20 ASME - Peta proses** — Bab 6.9, hal. 108-109
- **21 IDEF0 - Konteks A0** — Bab 6.11, hal. 112-114
- **22 IDEF0 - Dekomposisi A1-A4** — Bab 6.11, hal. 112-114
- **23 IGOE - Input Guide Output Enabler** — Bab 2.2, hal. 23 (notasi disebut)
- **24 Business Model Canvas** — Bab 5.4, hal. 64-66
- **25 Struktur organisasi - Fungsional** — Bab 1.2 dan 5.3, hal. 9, 61-64
- **26 Struktur organisasi - Divisional** — Bab 1.2, hal. 9; Bab 6.2, hal. 97
- **27 Struktur organisasi - Matriks** — Bab 1.2 dan 6.2, hal. 9, 97
- **28 RACI - Matriks peran** — Bab 5.9, hal. 76-77
- **29 Value Chain - Porter** — Bab 3.1 dan 5.10, hal. 33, 77-81
- **30 Value Chain - Gaya Amazon** — Bab 6.6, hal. 102-104
- **31 Value Chain - Industri layanan** — Bab 6.7, hal. 104-106
- **32 Value dan Supply Chain** — Bab 6.8, hal. 106-107
- **33 Extended Industry Value Chain** — Bab 3.1, hal. 33
- **34 SWOT - Matriks 2x2** — Bab 5.11, hal. 81-83
- **35 Porter - Five Forces** — Bab 3.3 dan 5.12, hal. 35-36, 83-84
- **36 Issue Tree - Akar penyebab** — Bab 5.14, hal. 85-89
- **37 Eisenhower - Prioritas PR dan PE** — Bab 5.16, hal. 90-92
- **38 CSF KPI - Peta pengukuran** — Bab 5.8, hal. 75-76
- **39 Work System Framework - Alter** — Bab 1.5, 2.1, 5.17; hal. 15-16, 22, 93
- **40 Checkland - Facts Capta Knowledge** — Bab 6.1, hal. 95-96
- **41 DIKW - Data Informasi Wisdom** — Bab 1.4, hal. 13-14
- **42 Level Manajemen dan Skill** — Bab 1.3, hal. 11-12
- **43 Management Skills Pyramid** — Bab 6.4, hal. 99-100
- **44 Fayol - Fungsi per level** — Bab 1.3 dan 6.3, hal. 12, 98-99
- **45 Mintzberg - Entrepreneurial** — Bab 1.2 dan 6.2, hal. 8-9, 96-98
- **46 Mintzberg - Machine bureaucracy** — Bab 1.2 dan 6.2, hal. 8-9, 96-98
- **47 Mintzberg - Professional bureaucracy** — Bab 1.2 dan 6.2, hal. 8-9, 96-98
- **48 Mintzberg - Diversified form** — Bab 1.2 dan 6.2, hal. 8-9, 96-98
- **49 Mintzberg - Adhocracy** — Bab 1.2 dan 6.2, hal. 8-9, 96-98
- **50 Produksi - Volume dan variasi** — Bab 6.5, hal. 101
- **51 Functional Management - Peta fungsi** — Bab 6.5, hal. 101-102
- **52 Marketing Project - 5 tahap 10 langkah** — Bab 6.5, hal. 101
- **53 SI - Lingkungan dan feedback** — Bab 1.5, hal. 15
- **54 Siklus Informasi** — Bab 1.4, hal. 14
- **55 Strategi Bisnis SI TI** — Bab 1.5, hal. 16-17
- **56 Model Manajemen - Sistem dan fungsi** — Bab 1.3, hal. 10-11
- **57 SI dan Sistem Kerja - 4 hubungan** — Bab 1.5, hal. 16
- **58 SIPOC - Proses dan resource** — Bab 2.1, hal. 22
- **59 Siklus BPM - As-is dan To-be** — Bab 2.2, hal. 23-24
- **60 System Lifecycle** — Bab 4.1, hal. 41
- **61 SDLC - Waterfall** — Bab 4.1-4.2, hal. 41-43
- **62 SDLC - V-model dan extended** — Bab 4.2, hal. 43-44
- **63 SDLC - Incremental** — Bab 4.2, hal. 43-44
- **64 SDLC - Iterative** — Bab 4.2, hal. 43-44
- **65 SDLC - Spiral** — Bab 4.2, hal. 44
- **66 RE - Kerangka dan traceability** — Bab 4.3-4.6, hal. 45-51
- **67 SDLC - Elemen dan context** — Bab 4.2, hal. 42-43
- **68 Pelengkap - Use Case** — Bab 4.2 dan 4.5-4.6, hal. 42, 49, 51 (disebut)
- **69 Pelengkap - ERD Crow Foot** — Bab 4.2, 4.5-4.6, hal. 42, 49, 51 (disebut)
- **70 Pelengkap - DFD Level 0** — Bab 4.5-4.6, hal. 49, 51 (disebut)
- **71 Pelengkap - UML Class** — Bab 4.2, hal. 42 (disebut)
- **72 Pelengkap - State Transition** — Bab 4.2, hal. 42 (disebut)
- **73 Pelengkap - Sequence Diagram** — Bab 4.2, hal. 42 (disebut)
- **74 Pelengkap - Component Diagram** — Bab 4.2, hal. 42 (disebut)
- **75 Produksi - Empat jenis dalam lingkaran** — Bab 6.5, hal. 101
- **76 Soft Skills Needs - Peta keterampilan** — Bab 6.4, hal. 100
- **77 Financial - Fungsi keuangan** — Bab 6.5, hal. 101
- **78 Financial - Laporan keuangan** — Bab 6.5, hal. 101
- **79 Marketing - Market Research** — Bab 6.5, hal. 101
- **80 Marketing - Kanal digital** — Bab 6.5, hal. 101
- **81 RnD - Elemen pengembangan** — Bab 6.5, hal. 101
- **82 RnD - Manfaat strategi** — Bab 6.5, hal. 101
- **99 INDEKS DAN CAKUPAN SUMBER** — Seluruh PDF; pengulangan jenis diagram digabung menjadi template reusable.