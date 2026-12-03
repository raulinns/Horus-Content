# Berkas dasar catatan Arsitektur Horus

| Berkas | Peran |
| --- | --- |
| `content/knowledge/README.md` | Aturan penulisan dan struktur folder konten. |
| `content/knowledge/_template/` | Templat folder konten. |
| `frontend/src/bundled-content.ts` | Menggabungkan folder konten ke aplikasi saat build. |
| `frontend/src/library.ts` | Model data, penyimpanan IndexedDB, dan sinkronisasi versi. |
| `frontend/src/folder-support.ts` | Pengurutan berkas menurut `order` pada `folder.json`. |
| `frontend/src/main.tsx` | Pemilihan rute di tingkat aplikasi. |
| `frontend/src/KnowledgeApp.tsx` | Tampilan perpustakaan, folder, dan note. |
| `frontend/src/demo-kit.ts` | Kontrak plugin demo. |
| `frontend/vite.config.ts`, `frontend/vercel.json` | Alias konten, build, dan rewrite hosting. |
| Isu GitHub "Current Horus performance profile" | Pengukuran bobot aplikasi saat ini. |
