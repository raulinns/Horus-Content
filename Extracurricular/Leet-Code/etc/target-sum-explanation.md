
# Target Sum (LeetCode 494)

## Cara Berpikir

### 1. Brute Force
Tiap angka punya **2 pilihan**: diberi `+` atau `-`. Kalau ada `n` angka, ada `2^n` kemungkinan ekspresi. Kita bisa generate semua kombinasi pakai rekursi dan hitung yang hasilnya = target.

```
function backtrack(index, currentSum):
    if index == n:
        return currentSum == target ? 1 : 0
    return backtrack(index + 1, currentSum + nums[index]) +
           backtrack(index + 1, currentSum - nums[index])
```

**Time:** O(2^n)  
**Space:** O(n) untuk recursion stack  
Untuk n = 20, 2^20 ≈ 1 juta, masih bisa. Tapi kita bisa optimasi.

---

### 2. Memoization (Top-down DP)
Banyak subproblem yang dihitung berulang. Contoh: `nums = [1,1,1]` — state `(index=2, currentSum=1)` bisa dicapai dari banyak path.

**State:** `dp[index][currentSum]` = jumlah cara mencapai sum tertentu dari index tertentu  
**Karena currentSum bisa negatif**, perlu offset sebesar `totalSum`.

**Time:** O(n × totalSum)  
**Space:** O(n × totalSum)

---

### 3. Transformasi ke Subset Sum (0/1 Knapsack)
Ini trik paling elegan.

Misal:
- `P` = subset angka yang diberi tanda `+`
- `N` = subset angka yang diberi tanda `-`

Maka:
```
sum(P) - sum(N) = target              ... (1)
sum(P) + sum(N) = totalSum            ... (2)
```

Dari (1) dan (2):
```
2 * sum(P) = target + totalSum
sum(P) = (target + totalSum) / 2
```

Jadi permasalahannya jadi: **berapa banyak subset nums yang jumlahnya = (target + totalSum) / 2?**

Ini persis **0/1 Knapsack** di mana kita menghitung cara mencapai sum tertentu.

---

## Konsep DP

**State:** `dp[s]` = jumlah cara mencapai subset sum `s`

**Base case:** `dp[0] = 1` — ada 1 cara membuat sum 0: tidak memilih apa-apa

**Recurrence:**
```
for num in nums:
    for s from target down to num:
        dp[s] += dp[s - num]
```

**Kenapa loop ke belakang?** Supaya tiap num hanya dipakai sekali (0/1 knapsack). Kalau loop maju, num bisa dipakai berkali-kali.

---

## Kapan hasilnya 0?

Transformasi hanya valid jika:
1. `target + totalSum >= 0`
2. `target + totalSum` genap

Kalau salah satu tidak terpenuhi, tidak ada subset yang memenuhi, jawabannya 0.

---

## Contoh Trace

`nums = [1,1,1,1,1], target = 3`

- `totalSum = 5`
- `subsetSum = (3 + 5) / 2 = 4`

Hitung cara membuat subset sum = 4 dari `[1,1,1,1,1]`.

Cara: pilih 4 angka 1 dari 5 angka → C(5,4) = 5.

Output: 5 ✓

---

## Kompleksitas

- **Time:** O(n × subsetSum)
- **Space:** O(subsetSum)

Dengan totalSum ≤ 1000, ini sangat efisien.

---

## Kode Solusi

Lihat `TargetSum.java` untuk implementasi DP 1D.
