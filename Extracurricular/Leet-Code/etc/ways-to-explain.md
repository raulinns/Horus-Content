
# Ways to Express Integer as Sum of Powers (LeetCode 2787)

## Pemahaman Soal

Kita punya `n` dan `x`. Cari berapa banyak cara menulis `n` sebagai jumlah dari pangkat-x bilangan positif yang **unik**.

Contoh: `n = 10, x = 2`
- Kandidat: `1^2 = 1`, `2^2 = 4`, `3^2 = 9` (karena `4^2 = 16 > 10`)
- Cara yang valid: `9 + 1 = 10`
- Jawaban: 1

Contoh: `n = 4, x = 1`
- Kandidat: `1^1 = 1`, `2^1 = 2`, `3^1 = 3`, `4^1 = 4`
- Cara yang valid: `4` dan `3 + 1`
- Jawaban: 2

---

## Kenapa Ide Brute Force Kamu Belum Lengkap?

```java
backtrack(n, x, number, currentSum, currentSolution) {
    if ((int) Math.pow(number, x) >= n) return (currentSum == n) ? 1 : 0;
    currentSolution.add()
    return backtrack(n, x, number + 1, currentSum + (int) Math.pow(number, x));
}
```

Masalahnya:
1. **Hanya ada pilihan "ambil"**, tidak ada pilihan "lewati". Jadi kita tidak bisa memilih kombinasi seperti `3^2 + 1^2` (melewati 2^2).
2. **currentSolution.add()** tidak jelas menambahkan apa.
3. Kondisi base case `(int) Math.pow(number, x) >= n` kurang tepat. Harusnya cek `currentSum` terhadap `n`.

---

## Brute Force yang Benar

### Pola: 0/1 Knapsack
Tiap kandidat (misal 1, 4, 9 untuk x=2) punya **2 pilihan**:
- **Ambil** → tambahkan ke currentSum
- **Lewati** → tidak tambahkan

Rekursi:
```java
helper(index, currentSum):
    if currentSum == n: return 1
    if currentSum > n atau index sudah habis: return 0

    take = helper(index + 1, currentSum + powers[index])
    skip = helper(index + 1, currentSum)

    return take + skip
```

### Precompute Powers
Sebelum rekursi, kita buat array `powers` berisi `i^x` untuk semua `i` yang memenuhi `i^x <= n`.

Untuk `n = 10, x = 2`:
```
powers = [1, 4, 9]
```

### Trace Brute Force

`helper(0, 0)`:
```
helper(0, 0)
├── take 1 → helper(1, 1)
│   ├── take 4 → helper(2, 5)
│   │   ├── take 9 → helper(3, 14) → 0 (melebihi)
│   │   └── skip 9 → helper(3, 5)  → 0 (belum sama n)
│   └── skip 4 → helper(2, 1)
│       ├── take 9 → helper(3, 10) → 1 ✓ (9 + 1 = 10)
│       └── skip 9 → helper(3, 1)  → 0
└── skip 1 → helper(1, 0)
    ├── take 4 → helper(2, 4)
    │   ├── take 9 → helper(3, 13) → 0
    │   └── skip 9 → helper(3, 4)  → 0
    └── skip 4 → helper(2, 0)
        ├── take 9 → helper(3, 9)  → 0
        └── skip 9 → helper(3, 0)  → 0
```

Total: 1 cara. ✓

---

## Dari Brute Force ke DP

### State
`dp[index][currentSum]` = jumlah cara mencapai `currentSum` menggunakan kandidat dari `index` ke belakang.

Atau versi 1D:
`dp[s]` = jumlah cara mencapai sum `s`

### Rekurensi
```
dp[s] += dp[s - p]   untuk setiap power p
```

### Kenapa Loop ke Belakang?
Karena tiap kandidat hanya boleh dipakai **sekali** (0/1 knapsack). Loop ke belakang mencegah kandidat yang sama dipakai berulang dalam iterasi yang sama.

---

## Kompleksitas

| Versi | Time | Space |
|---|---|---|
| Brute force | O(2^k), k = jumlah kandidat | O(k) |
| Memoization | O(k × n) | O(k × n) |
| Bottom-up | O(k × n) | O(n) |

Untuk `n <= 300` dan `x >= 1`, nilai `k` paling banyak sekitar 300 (saat x=1). Brute force tidak akan selesai untuk x=1, jadi perlu DP.

---

## Perbedaan dengan Target Sum

| Target Sum | Ways to Express Sum of Powers |
|---|---|
| Tanda +/- pada setiap angka | Ambil/tidak ambil setiap kandidat |
| Semua nums wajib dipakai | Beberapa kandidat boleh tidak dipakai |
| Hasil harus = target | Sum harus = n |
| Transformasi ke subset sum | Langsung subset sum |

Intinya: soal ini adalah **subset sum count** yang lebih langsung.
