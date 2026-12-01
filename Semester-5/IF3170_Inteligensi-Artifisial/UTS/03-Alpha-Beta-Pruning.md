# Alpha-Beta Pruning

Alpha-beta menghasilkan move yang sama dengan minimax, tetapi melewati branch yang tidak mungkin mengubah keputusan.

- $\alpha$: nilai terbaik yang dijamin MAX; pada MAX, $\alpha\leftarrow\max(\alpha,v)$.
- $\beta$: nilai terbaik yang dijamin MIN; pada MIN, $\beta\leftarrow\min(\beta,v)$.
- Prune saat $\alpha\geq\beta$.

Untuk mengerjakan tree, tentukan urutan depth-first, tulis perubahan alpha/beta, lalu potong branch tepat saat kondisi terpenuhi. Move ordering yang baik menghasilkan lebih banyak cutoff; worst-case tetap seorde minimax.
