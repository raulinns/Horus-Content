---
title: Beyond Classical Search
---

## Gambaran besar

Classical search mencari urutan action dari initial state ke goal, tetapi pada banyak persoalan optimasi path tersebut tidak penting; yang dicari hanya state akhir terbaik. Local search menjawab persoalan ini dengan mempertahankan satu state lengkap, atau satu populasi state, lalu berpindah ke neighbor yang lebih baik. Materi ini membahas komponen local search pada 8-Queens, kemudian tiga algoritmanya sesuai urutan slide: hill-climbing beserta variannya, simulated annealing, dan genetic algorithm.

## Classical search dan local search

Classical search mencari urutan action menuju goal dan menyimpan path yang ditempuh. Local search mempertahankan satu complete state, atau satu populasi state, berpindah ke neighbor, dan mengoptimalkan nilai state tanpa menyimpan path.

| | Classical | Local |
| --- | --- | --- |
| State | Dapat parsial | Lengkap |
| Solusi | Urutan action | Final state |
| Evaluasi | Path cost dan goal test | State value |
| Memori | Menyimpan frontier dan path | Rendah |

Karena tidak menyimpan path, local search hemat memori dan cocok untuk optimasi, misalnya penyusunan jadwal. Local search menjelajahi *state-space landscape*, yaitu permukaan nilai state yang memiliki puncak, lembah, dan daerah datar.

## State, value, dan successor pada 8-Queens

Local search memerlukan tiga komponen: representasi state, nilai state, dan cara membentuk neighbor. Pada 8-Queens, state berisi satu queen pada setiap kolom. Nilai state memakai heuristic $h=-$(jumlah pasangan queen yang saling menyerang), sehingga global maximum bernilai $h=0$.

Neighbor dibentuk dengan memindahkan satu queen ke baris lain pada kolomnya. Karena ada delapan kolom dan setiap queen dapat dipindah ke tujuh baris lain, setiap state memiliki $8\times7=56$ successor.

## Hill-climbing

Hill-climbing adalah local search paling sederhana: algoritma memilih neighbor dengan value lebih tinggi, atau cost lebih rendah, dan berhenti ketika tidak ada lagi perbaikan.

```text
current ← initial state
loop:
  next ← neighbor terbaik dari current
  if value(next) ≤ value(current): return current
  current ← next
```

Versi yang mengevaluasi semua successor lalu memilih yang terbaik disebut **steepest-ascent hill-climbing**. Algoritma ini efisien, tetapi state akhirnya belum tentu optimum global, karena pencarian dapat berhenti pada tiga jenis daerah:

- **Local maximum**: semua neighbor lebih buruk, tetapi state bukan optimum global.
- **Plateau**: banyak neighbor memiliki value yang sama, sehingga tidak ada arah perbaikan.
- **Shoulder**: daerah datar yang sebenarnya masih dapat mengarah ke kenaikan.

## Varian hill-climbing

Untuk mengatasi kegagalan tersebut, slide membahas tiga varian:

- **Hill-climbing with sideways move** mengizinkan perpindahan ke neighbor dengan value sama, dengan batas jumlah langkah, agar pencarian dapat melewati plateau dan shoulder.
- **Random-restart hill-climbing** mengulang pencarian dari initial state acak. Bila satu percobaan berhasil dengan peluang $p$, banyak percobaan yang diharapkan sekitar $1/p$.
- **Stochastic hill-climbing** memilih successor secara acak dan hanya berpindah bila successor tersebut lebih baik.

> [!warning] Miskonsepsi umum
> Disusun penulis. Stochastic hill-climbing tetap tidak pernah menerima langkah yang lebih buruk. Kemampuan menerima langkah buruk secara terkendali adalah ciri simulated annealing.

## Simulated annealing

Hill-climbing efisien tetapi dapat terjebak, sedangkan random walk murni lengkap tetapi sangat tidak efisien. Simulated annealing menggabungkan keduanya: algoritma memilih satu random successor dan kadang menerima langkah buruk agar dapat keluar dari local maximum. Untuk setiap random successor, hitung:

$$
\Delta E=value(next)-value(current)
$$

Bila $\Delta E>0$, perpindahan diterima seperti pada stochastic hill-climbing. Bila $\Delta E<0$, perpindahan diterima dengan probabilitas:

$$
P=e^{\Delta E/T}
$$

Temperatur $T$ turun secara bertahap. Saat $T$ tinggi, langkah buruk sering diterima sehingga perilakunya mendekati random walk; saat $T$ mendekati nol, langkah buruk hampir tidak pernah diterima sehingga perilakunya mendekati stochastic hill-climbing. Algoritma berhenti ketika $T=0$.

> [!example] Contoh
> Dari slide. Untuk langkah buruk dengan $\Delta E=-5$, temperatur $T=100$ memberi $P=e^{-0{,}05}\approx0{,}95$, sedangkan temperatur $T=1$ memberi $P=e^{-5}\approx0{,}007$. Langkah yang sama hampir selalu diterima di awal dan hampir selalu ditolak di akhir.

## Genetic algorithm

Simulated annealing tetap bekerja dengan satu state, sedangkan genetic algorithm (GA) memelihara populasi $k$ individual. Setiap state direpresentasikan sebagai chromosome berupa string, dan *fitness function* memberi nilai kualitasnya. Satu generasi berjalan sebagai berikut:

1. **Selection**: pilih pasangan parent secara acak dengan bobot sebanding fitness.
2. **Crossover**: gabungkan bagian chromosome kedua parent pada titik potong tertentu.
3. **Mutation**: ubah gen secara acak dengan probabilitas kecil.
4. Bentuk populasi baru dan ulangi hingga kondisi terminasi terpenuhi.

> [!example] Contoh
> Dari slide. Pada 8-Queens, fitness dapat berupa jumlah pasangan queen yang tidak saling menyerang. Nilai maksimumnya $\binom82=28$, yaitu ketika tidak ada pasangan yang saling menyerang.

GA mengeksplorasi banyak bagian state space sekaligus, tetapi kinerjanya bergantung pada pengaturan ukuran populasi serta probabilitas crossover dan mutation.

## Memilih metode local search

Ringkasan materi dapat dipakai untuk memilih metode sesuai persoalan:

- Bila urutan action dan path cost diperlukan, gunakan classical search.
- Bila satu state cukup dan optimasinya sederhana, gunakan hill-climbing.
- Bila persoalan rawan local maximum, gunakan hill-climbing dengan random restart.
- Bila perlu menerima langkah buruk secara terkendali, gunakan simulated annealing.
- Bila banyak kandidat perlu dieksplorasi sekaligus, gunakan genetic algorithm.

Persoalan dengan lawan yang bertindak berlawanan dibahas pada Adversarial Search, sedangkan assignment dengan aturan eksplisit dibahas pada Constraint Satisfaction Problem.
