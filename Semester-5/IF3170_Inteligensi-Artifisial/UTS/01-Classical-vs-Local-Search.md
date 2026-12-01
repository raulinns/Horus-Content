# Classical Search vs Local Search

Classical search mencari urutan action menuju goal dan menyimpan path. Local search mempertahankan satu complete state (atau populasi state), berpindah ke neighbor, dan mengoptimalkan nilai state.

| | Classical | Local |
|---|---|---|
| State | Dapat parsial | Lengkap |
| Solusi | Urutan action | Final state |
| Evaluasi | Path cost + goal test | State value |
| Memori | Menyimpan frontier/path | Rendah |

Local search cocok saat path tidak penting, misalnya optimasi jadwal.
