# Kegagalan dan Varian Hill-Climbing

Kegagalan utama:

- **Local maximum**: semua neighbor lebih buruk, tetapi state bukan optimum global.
- **Plateau**: banyak neighbor memiliki value sama.
- **Shoulder**: daerah datar yang sebenarnya dapat menuju kenaikan.

Varian yang membantu:

- **Steepest-ascent**: evaluasi semua successor dan pilih terbaik.
- **Sideways move**: izinkan value sama dengan batas langkah.
- **Random restart**: mulai ulang dari state acak; peluang sukses $p$ memberi expected run sekitar $1/p$.
- **Stochastic**: pilih successor acak lalu pindah jika lebih baik.

## Keterkaitan

- [[Catatan/04-Simulated-Annealing|Simulated annealing]]
