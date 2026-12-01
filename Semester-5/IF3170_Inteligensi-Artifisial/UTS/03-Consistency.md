# Constraint Propagation dan Local Consistency

Constraint propagation menghapus nilai domain yang tidak mungkin; perubahan satu domain dapat memicu pengurangan domain tetangga. Domain kosong membuktikan kegagalan dan domain singleton memberi assignment paksa.

- **Node consistency (1)**: setiap nilai memenuhi unary constraint.
- **Arc consistency (2)**: setiap nilai $x\in D_X$ memiliki nilai pendukung $y\in D_Y$ untuk $C(X,Y)$.
- **Path consistency (3)**: assignment konsisten dua variabel dapat diperluas ke variabel ketiga.
- **k-consistency**: assignment konsisten pada $k-1$ variabel dapat diperluas ke variabel ke-$k$.

Consistency lokal menyederhanakan domain, tetapi tidak selalu menghasilkan solusi lengkap.
