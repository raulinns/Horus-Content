
# Target Sum: Dari Rekursi ke DP

## Step 1: Rekursi Murni

Kamu sudah punya ini:

```java
private int helper(int[] nums, int target, int index, int currentSum) {
    if (index == nums.length) {
        return currentSum == target ? 1 : 0;
    }

    int plus  = helper(nums, target, index + 1, currentSum + nums[index]);
    int minus = helper(nums, target, index + 1, currentSum - nums[index]);

    return plus + minus;
}
```

**Apa yang berubah tiap pemanggilan?** Hanya 2 hal:
1. `index`
2. `currentSum`

Inilah **state**-nya. Jadi cache kita butuh 2 dimensi: `(index, currentSum)`.

---

## Step 2: Kenapa Perlu DP?

Coba `nums = [1, 1, 1]`. Berapa kali `helper(2, 1)` dipanggil?

- `+1+1` → `helper(2, 2)`
- `+1-1` → `helper(2, 0)`
- `-1+1` → `helper(2, 0)`

Lihat: `helper(2, 0)` dipanggil 2 kali! Padahal hasilnya sama. Makin banyak angka 1, makin banyak duplikasi. DP menghindari perhitungan ulang.

---

## Step 3: Tambahkan Memoization

### 3a. Buat Cache
Karena `currentSum` bisa negatif (misal -5, -4, ..., 0, ..., 4, 5), kita tidak bisa pakai negatif sebagai index array. Solusi: **offset**.

Jika `totalSum = 5`, maka `currentSum` berkisar `-5` sampai `5`. Kita shift semuanya ke positif dengan menambah `totalSum`:

| currentSum | index di memo |
|---|---|
| -5 | 0 |
| -4 | 1 |
| 0 | 5 |
| 5 | 10 |

Jadi ukuran memo = `2 * totalSum + 1`.

```java
int[][] memo = new int[nums.length][2 * totalSum + 1];
for (int[] row : memo) {
    Arrays.fill(row, Integer.MIN_VALUE); // sentinel: belum dihitung
}
```

### 3b. Modifikasi Helper

Pattern umum memoization:
```
1. Cek base case (sama seperti rekursi)
2. Hitung index memo
3. Kalau sudah dihitung, return langsung
4. Hitung hasil rekursif
5. Simpan ke memo
6. Return hasil
```

Kode:
```java
private int helperMemo(int[] nums, int target, int index, int currentSum,
                       int totalSum, int[][] memo) {
    // 1. Base case
    if (index == nums.length) {
        return currentSum == target ? 1 : 0;
    }

    // 2. Hitung index memo
    int memoIndex = currentSum + totalSum;

    // 3. Cek cache
    if (memo[index][memoIndex] != Integer.MIN_VALUE) {
        return memo[index][memoIndex];
    }

    // 4. Hitung rekursif
    int plus  = helperMemo(nums, target, index + 1, currentSum + nums[index], totalSum, memo);
    int minus = helperMemo(nums, target, index + 1, currentSum - nums[index], totalSum, memo);

    // 5. Simpan ke cache
    memo[index][memoIndex] = plus + minus;

    // 6. Return
    return memo[index][memoIndex];
}
```

---

## Step 4: Dari Memoization ke Tabulation

### Intuisi
Rekursi dengan memo = mengisi cache secara "lazy" (saat dibutuhkan). Tabulation = mengisi table secara "proaktif" dari base case.

### State
`dp[i][s]` = jumlah cara mencapai sum `s` setelah memproses `nums[0..i-1]`

`s` di-offset dengan `totalSum` supaya index non-negatif.

### Base Case
Sebelum memproses apa pun, sum yang mungkin hanya 0, dan caranya 1:
```java
dp[0][0 + offset] = 1;
```

### Transisi
Untuk tiap state yang sudah terisi, kita bisa:
- Tambah `nums[i]` → pindah ke `s + nums[i]`
- Kurangi `nums[i]` → pindah ke `s - nums[i]`

```java
for (int i = 0; i < n; i++) {
    for (int s = -totalSum; s <= totalSum; s++) {
        int currentIndex = s + offset;
        if (dp[i][currentIndex] == 0) continue;

        // Pilih +
        dp[i + 1][s + nums[i] + offset] += dp[i][currentIndex];

        // Pilih -
        dp[i + 1][s - nums[i] + offset] += dp[i][currentIndex];
    }
}
```

### Jawaban
```java
return dp[n][target + offset];
```

---

## Step 5: Optimasi ke Subset Sum (Bonus)

Dari transformasi:
```
sum(P) - sum(N) = target
sum(P) + sum(N) = totalSum
sum(P) = (target + totalSum) / 2
```

Kita hitung berapa subset yang sum-nya = `(target + totalSum) / 2`.

Ini 0/1 knapsack count. DP 1D:

```java
int subsetSum = (totalSum + target) / 2;
int[] dp = new int[subsetSum + 1];
dp[0] = 1;

for (int num : nums) {
    for (int s = subsetSum; s >= num; s--) {
        dp[s] += dp[s - num];
    }
}

return dp[subsetSum];
```

Loop ke belakang karena tiap num hanya boleh dipakai sekali (0/1).

---

## Perbandingan

| Versi | Time | Space | Intuisi |
|---|---|---|---|
| Brute force | O(2^n) | O(n) | Mudah |
| Memoization | O(n × totalSum) | O(n × totalSum) | Rekursi + cache |
| Tabulation | O(n × totalSum) | O(n × totalSum) | Iterasi penuh |
| Subset sum | O(n × totalSum) | O(totalSum) | Paling efisien |

---

## Kunci Memahami DP

1. **Cari state**: parameter apa yang berubah di rekursi?
2. **Buat cache** dengan ukuran sesuai range state
3. **Tambahkan 3 baris**: cek cache → hitung → simpan cache
4. **Untuk tabulation**: base case → isi table dengan loop → jawaban di state akhir

Kalau sudah paham step 1 sampai 3 (memoization), step 4 dan 5 lebih mudah.
