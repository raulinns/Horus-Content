# Traceability Outline

| ID Outline Dosen | Materi/Subtopik Dosen | Sumber/Slide | ID Outline Formal | Lokasi Section yang Direncanakan | Status |
|---|---|---:|---|---|---|
| L01 | Motivasi paralel dan terdistribusi | 2 | F1.1, F2.1 | `section/01-konsep-dasar-komputasi-paralel.tex` | reordered |
| L02 | Tren prosesor, clock wall, ILP wall, multicore | 3–5 | F1.2 | `section/01-konsep-dasar-komputasi-paralel.tex` | covered |
| L03 | Timeline advanced computing/HPC | 6–11 | F1.3 | `section/01-konsep-dasar-komputasi-paralel.tex` | covered |
| L04 | Teknologi prosesor dan tingkat paralelisme | 12–14 | F1.3, F3.1 | `section/01-konsep-dasar-komputasi-paralel.tex` | reordered |
| L05 | Komputer paralel dan 128-way parallelism | 15 | F1.4 | `section/01-konsep-dasar-komputasi-paralel.tex` | covered |
| L06 | Peran developer dan sasaran performance | 16 | F1.4, F1.5, F2.2 | `section/01-konsep-dasar-komputasi-paralel.tex` | merged |
| L07 | Kebutuhan kinerja dan contoh aplikasi | 17–22 | F1.1, F1.5 | `section/01-konsep-dasar-komputasi-paralel.tex` | merged |
| L08 | Batas fisik dan peralihan ke multicore | 23–25 | F1.2 | `section/01-konsep-dasar-komputasi-paralel.tex` | reordered |
| L09 | Program serial dan translasi otomatis | 26–28 | F2.2, F4.1, F6.1 | `section/01-konsep-dasar-komputasi-paralel.tex` | merged |
| L10 | Dekomposisi penjumlahan dan reduksi terpusat | 29–34 | F4.2, F4.3 | `section/01-konsep-dasar-komputasi-paralel.tex` | covered |
| L11 | Reduksi pohon dan analisis biaya | 35–40 | F4.3, F4.4 | `section/01-konsep-dasar-komputasi-paralel.tex` | covered |
| L12 | Data parallelism dan task parallelism | 41–47 | F3.2, F3.3 | `section/01-konsep-dasar-komputasi-paralel.tex` | reordered |
| L13 | Communication, load balancing, synchronization | 48 | F5.1, F5.2, F5.3 | `section/01-konsep-dasar-komputasi-paralel.tex` | covered |
| L14 | C dan sarana pemrograman paralel | 49 | F6.2 | `section/01-konsep-dasar-komputasi-paralel.tex` | covered |
| L15 | Shared-memory dan distributed-memory | 50–51 | F5.4, F6.2 | `section/01-konsep-dasar-komputasi-paralel.tex` | reordered |
| L16 | Terminologi concurrent, parallel, distributed | 52 | F2.1 | `section/01-konsep-dasar-komputasi-paralel.tex` | reordered |
| L17 | Kesimpulan | 53–54 | F2.2, F6.1 | `section/01-konsep-dasar-komputasi-paralel.tex` | merged |

Tidak ada baris outline dosen yang belum dipetakan. Status di tabel ini menyatakan ketercakupan outline, bukan bahwa isi section sudah ditulis.

## Perluasan dari Sumber Pendukung

| ID Formal | Fokus Perluasan | Provenance | Status |
|---|---|---|---|
| F2.1 | Concurrency tidak identik dengan parallelism; proses dan address space pada message passing | Go resmi; MPI Forum 4.1 | supplemented |
| F3.1–F3.3 | ILP, data/task/thread parallelism dan sifat kategori yang dapat bertumpuk | Intel Optimization Manual; Intel Advisor; NVIDIA CUDA Guide | supplemented |
| F4.3–F4.4 | Perbedaan total work dan span/round reduksi, non-power-of-two, serta pembulatan floating-point | MPI Forum 4.1; derivasi dari contoh slide | supplemented |
| F5.1–F5.4 | Communication, synchronization, shared storage, message passing, dan model hybrid | MPI Forum 4.1; OpenMP 5.2 | supplemented |

Tautan dan ringkasan klaim lengkap disimpan di `SOURCES_SUPPORTING.md`.
