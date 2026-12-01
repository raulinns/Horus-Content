# Genetic Algorithm

Genetic algorithm (GA) memelihara populasi $k$ individual. State direpresentasikan sebagai chromosome/string dan fitness memberi nilai kualitas.

Satu generasi:

1. **Selection**: pilih parent berbobot fitness.
2. **Crossover**: gabungkan bagian chromosome dua parent.
3. **Mutation**: ubah gen acak dengan probabilitas kecil.
4. Bentuk populasi baru dan ulangi hingga terminasi.

Untuk 8-Queens, fitness dapat berupa jumlah pasangan yang tidak menyerang, maksimum $\binom82=28$. GA mengeksplorasi banyak state tetapi membutuhkan pengaturan ukuran populasi dan probabilitas operasi.
