# Local Search dan Min-Conflicts

Local search CSP memakai complete assignment walaupun masih melanggar constraint. **Min-conflicts** memilih variabel yang sedang conflicted, kemudian memilih nilai yang menghasilkan jumlah pelanggaran paling sedikit.

Pada N-Queens: state = satu queen per kolom; action = memindahkan queen dalam kolom; evaluasi $h(n)$ = jumlah serangan/constraint yang dilanggar; goal = $h(n)=0$.

Metode ini efektif ketika complete-state neighbor mudah dibuat, tetapi tidak membangun partial assignment sistematis seperti backtracking.

## Keterkaitan

- [[Catatan/01-Classical-vs-Local-Search|Beyond Classical Search]]
- [[Catatan/04-Backtracking|Backtracking search]]
