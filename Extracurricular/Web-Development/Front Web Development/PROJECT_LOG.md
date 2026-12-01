# Log Pengerjaan Catatan Web Development

Catatan ini mencatat tahapan, durasi estimasi, dan hasil tiap fase pembuatan catatan.

---

## Tahap 0: Perencanaan Workflow (selesai)
**Durasi estimasi:** ~20 menit  
**Output:**
- Kesepakatan struktur dokumen: subtopik = `\section{}`, konsep = `\subsection{[F]/[T]}`.
- Penggunaan Prinsip Pareto 20-80 untuk klasifikasi Fundamental vs Tambahan.
- Tiga outline per subtopik: Lengkap, Fundamental, Tambahan.
- Tabel prioritas konsep per subtopik.
- Deep research per subtopik, penulisan sekuensial.

---

## Tahap 1: Restrukturisasi React (selesai)
**Durasi estimasi:** ~15 menit  
**Aktivitas:**
- Mengubah `section/2-react.tex` dari 41 subsubsection menjadi 38 subsection.
- Membagi konsep menjadi 16 Fundamental `[F]` dan 22 Tambahan `[T]`.
- Menambahkan 3 outline dan tabel prioritas (2 tabel: Fundamental & Tambahan).
- Memperbaiki tabel yang keluar halaman dengan memecah menjadi 2 tabel.
**Output:**
- `section/2-react.tex` (930 baris, 50 halaman ketika berdiri sendiri).
- Kompilasi berhasil.

---

## Tahap 2: Outline 3 Subtopik Paralel (selesai)
**Durasi estimasi:** ~20 menit  
**Aktivitas:**
- Membuat outline Pareto untuk JS/TS, Routing & State, Styling & UI secara paralel via subagent.
- Menyimpan outline ke:
  - `/tmp/opencode/outline-js-ts.json`
  - `/tmp/opencode/outline-routing-state.json`
  - `/tmp/opencode/outline-styling-ui.json`
**Output:**
- JS/TS: 24 konsep (19 F, 5 T).
- Routing & State: 16 konsep (10 F, 6 T).
- Styling & UI: 14 konsep (9 F, 5 T).

---

## Tahap 3: Deep Research + Penulisan JS/TS (selesai)
**Durasi estimasi:** ~35 menit  
**Aktivitas:**
- Deep research web untuk JS/TS via NotebookLM MCP (mode fast, 10 sumber).
- Import sumber ke notebook.
- Menulis ulang `section/1-javascript-typescript.tex` dari awal oleh subagent.
- Memperbaiki duplikasi label `‘Rumus Destructuring pada useState’` yang sebelumnya ada di JS/TS.
**Output:**
- `section/1-javascript-typescript.tex` (776 baris).
- Kompilasi berhasil.

---

## Tahap 4: Deep Research + Penulisan Routing & State (selesai)
**Durasi estimasi:** ~30 menit  
**Aktivitas:**
- Deep research web untuk Routing & State via NotebookLM MCP (mode fast, 10 sumber).
- Import sumber ke notebook.
- Menulis `section/3-routing-state.tex` dari awal oleh subagent.
- Mengaktifkan `‘\input{section/3-routing-state.tex}’` di `main.tex`.
- Memperbaiki error LaTeX akibat braces `{`/`}` tidak di-escape di dalam `‘\texttt{...}’`.
**Output:**
- `section/3-routing-state.tex` (sekitar 900 baris).
- Kompilasi berhasil; total PDF menjadi 69 halaman.

---

## Tahap 5: Deep Research + Penulisan Styling & UI (selesai)
**Durasi estimasi:** ~30 menit  
**Aktivitas:**
- Deep research web untuk Styling & UI via NotebookLM MCP (mode fast, 10 sumber).
- Import sumber ke notebook.
- Menulis `section/4-styling-ui.tex` dari awal oleh subagent.
- Mengaktifkan `‘\input{section/4-styling-ui.tex}’` di `main.tex`.
- Catatan: autentikasi NotebookLM terputus saat penulisan Styling & UI, sehingga sebagian materi disusun dari pengetahuan umum dan dokumentasi web.
**Output:**
- `section/4-styling-ui.tex` (691 baris).
- Kompilasi berhasil; total PDF menjadi 84 halaman.

---

## Tahap 6: Review Akhir & Kompilasi Final (selesai)
**Durasi estimasi:** ~20 menit  
**Aktivitas:**
- Validasi environment LaTeX seimbang di keempat file section.
- Cek tidak ada halaman kosong.
- Kompilasi final dua kali untuk memperbarui TOC.
- Beberapa overfull/underfull hbox tersisa tetapi tidak fatal (terutama pada baris dengan `‘\texttt{}’` panjang dan tabel perbandingan framework).
**Output:**
- `main.pdf` final: **84 halaman**.
- Tidak ada error LaTeX fatal.

---

## Ringkasan Akhir

| Subtopik | Konsep Fundamental | Konsep Tambahan | File |
|---|---|---|---|
| JavaScript Modern (ES6+) & TypeScript | 19 | 5 | `section/1-javascript-typescript.tex` |
| React | 16 | 22 | `section/2-react.tex` |
| Routing & State Management | 10 | 6 | `section/3-routing-state.tex` |
| Styling & UI | 9 | 5 | `section/4-styling-ui.tex` |
| **Total** | **54** | **38** | **92 konsep** |

### Output Utama
- `main.pdf` — **84 halaman** (setelah polish layout).
- `main.tex` — dokumen utama yang memuat keempat section.
- `preamble.sty` — preamble LaTeX (sudah termasuk definisi TypeScript listing, `ragged2e`, dan kolom `R`).
- `PROJECT_LOG.md` — log ini.

## Tahap 7: Polish Overfull/Underfull Hbox, Tabel, dan Layout (selesai)
**Durasi estimasi:** ~20 menit  
**Aktivitas:**
- Menambahkan `\usepackage{ragged2e}` dan mendefinisikan kolom `R` (\RaggedRight `X`) di `preamble.sty`.
- Mengubah spesifikasi tabel prioritas di semua section menjadi `|c|R|c|R|` agar kolom teks rata kiri dan tidak underfull.
- Memperbaiki tabel prioritas React yang memiliki jumlah kolom berlebih (5 kolom vs 4 header).
- Memperlebar kolom Framework dan mengecilkan font pada tabel perbandingan React.
- Mengonversi template kode panjang dari `\texttt` inline menjadi blok `lstlisting` (tanpa nomor) agar tidak overfull.
- Menambahkan `\allowbreak` pada daftar Hook React di `main.tex` dan beberapa kalimat panjang.
- Hasil kompilasi final: **tidak ada Overfull/Underfull \hbox dan tidak ada LaTeX Warning**.

---

## Tahap 8: Perbaikan Environment dan Aturan Konsep [T] (selesai)
**Durasi estimasi:** ~40 menit  
**Aktivitas:**
- Memperbaiki penggunaan environment `jawab` di `section/1-javascript-typescript.tex` agar sesuai dengan section lain:
  - Konsep `[F]`: hanya Inti Konsep di dalam `\begin{jawab}[Inti Konsep.] ... \end{jawab}`, 6 poin (Definisi, Kegunaan, Cara Menggunakan, Contoh Kode, Penjelasan Kode, Sintaks/Template) ditulis di luar environment.
  - Konsep `[T]`: dihapus environment `jawab`, diubah menjadi paragraf singkat 2–3 kalimat.
- Menyinkronkan aturan `[T]` ke `section/2-react.tex` dan `section/3-routing-state.tex`:
  - Seluruh konsep `[T]` dihapus environment `jawab`-nya.
  - Konsep `[T]` yang memiliki 6 poin dipangkas menjadi paragraf singkat.
- Konsep `[F]` di section 2 dan 3 sudah sesuai sebelumnya, hanya memastikan tidak ada perubahan yang merusak struktur.
- NotebookLM MCP sempat error saat tahap ini, sehingga pembaruan `section/4-styling-ui.tex` dengan sumber NotebookLM ditunda.
**Output:**
- `section/1-javascript-typescript.tex` diperbarui.
- `section/2-react.tex` diperbarui.
- `section/3-routing-state.tex` diperbarui.
- Kompilasi `main.pdf` berhasil: **75 halaman**.
- Satu underfull \hbox minor tersisa di `section/1-javascript-typescript.tex` baris 816 (Sintaks/Template TS6) tetapi tidak fatal.

---

### Keterbatasan
- Deep research mode `deep` untuk JS/TS sempat gagal karena timeout; kita menggunakan mode `fast` sebagai alternatif.
- Penulisan Routing & State dan Styling & UI sebagian mengandalkan pengetahuan umum karena sesi autentikasi NotebookLM terputus di tengah proses.

---

## Catatan Teknis

### Perbaikan penting yang sudah dilakukan
1. **Tabel keluar halaman** di React diatasi dengan memecah tabel prioritas menjadi 2 tabel (Fundamental & Tambahan).
2. **Halaman kosong** dihilangkan setelah pemecahan tabel.
3. **Escape braces** di dalam `‘\texttt{}’` untuk JSX prop seperti `element={<Layout />}` menjadi `element=\{<Layout />\}`.
4. **Escape `&`** pada caption dan judul subsubsection.

### Output file
- `main.pdf` saat ini: **69 halaman** (belum termasuk Styling & UI).
