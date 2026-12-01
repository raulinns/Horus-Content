
# Dari Memoization ke DP 1D (Ways to Express Sum of Powers)

## Kode Memoization Kamu

```java
class Solution {
    public static final int MOD = 1_000_000_007;

    public int backtrack(int n, int idx, int currentSum, ArrayList<Integer> powers, int[][] memo) {
        if (currentSum == n) return 1;
        if (idx == powers.size() || currentSum > n) return 0;

        if (memo[idx][currentSum] != Integer.MIN_VALUE) return memo[idx][currentSum];

        memo[idx][currentSum] = (
            backtrack(n, idx + 1, currentSum + powers.get(idx), powers, memo) +
            backtrack(n, idx + 1, currentSum, powers, memo)
        ) % MOD;

        return memo[idx][currentSum];
    }

    public int numberOfWays(int n, int x) {
        int k = 0;
        while (Math.pow(k, x) <= n) k++;

        ArrayList<Integer> powers = new ArrayList<>(k);
        for (int i = 1; i < k; i++) {
            powers.add((int) Math.pow(i, x));
        }

        int[][] memo = new int[k][n + 1];
        for (int[] row : memo) Arrays.fill(row, Integer.MIN_VALUE);

        return backtrack(n, 0, 0, powers, memo);
    }
}
```

---

## Beda Cara Pandang

### Memoization (Top-down)
`memo[idx][currentSum]` = berapa cara mencapai `n` jika kita sudah di index `idx` dengan jumlah sementara `currentSum`?

Kita mulai dari atas: `(idx=0, currentSum=0)`.

### Tabulation 1D (Bottom-up)
`dp[s]` = berapa cara membentuk sum `s` menggunakan power-power yang sudah kita proses?

Kita mulai dari bawah: `dp[0] = 1`, sisanya 0.

---

## Step-by-Step Konversi

### Step 1: Pahami Base Case
Di memoization:
```java
if (currentSum == n) return 1;
```

Artinya: kalau sudah mencapai `n`, ada 1 cara.

Di bottom-up, ini menjadi:
```java
dp[0] = 1;  // cara membuat sum 0: tidak ambil apa-apa
```

Sisanya `dp[1..n] = 0` (belum ada cara).

### Step 2: Pahami Recurrence
Di memoization:
```java
memo[idx][currentSum] = take + skip
```

di mana:
- `take = memo[idx+1][currentSum + p]`
- `skip = memo[idx+1][currentSum]`

Artinya: total cara dari state `(idx, currentSum)` adalah cara kalau kita ambil `powers[idx]` plus cara kalau kita lewati.

Di bottom-up, kita proses tiap power `p` dan update:
```java
dp[s] += dp[s - p];
```

Artinya: cara membuat sum `s` bertambah sebanyak cara membuat sum `s - p` (kemudian tambahkan `p`).

### Step 3: Ganti Loop
Memoization pakai rekursi. Bottom-up pakai 2 loop:
```java
for (int p : powers) {          // tiap power
    for (int s = n; s >= p; s--) {  // tiap possible sum, mundur
        dp[s] += dp[s - p];
    }
}
```

---

## Kenapa Loop Mundur?

Loop mundur (`s` dari `n` ke `p`) adalah trik 0/1 knapsack. Kalau maju, kita bisa pakai power yang sama berkali-kali.

Ilustrasi dengan koin 4:
```
// Loop maju (salah)
s=4: dp[4] += dp[0]  → dp[4] = 2
s=8: dp[8] += dp[4]  → dp[8] pakai dp[4] yang SUDAH termasuk koin 4!
     → koin 4 terhitung 2x

// Loop mundur (benar)
s=10: dp[10] += dp[6]
s=9:  dp[9]  += dp[5]
...
s=4:  dp[4]  += dp[0]

Ketika update dp[8], dp[4] yang dipakai belum termasuk koin 4.
```

---

## Kode Hasil Konversi

```java
class Solution {
    public int numberOfWays(int n, int x) {
        final int MOD = 1_000_000_007;
        long[] dp = new long[n + 1];
        dp[0] = 1;

        for (int i = 1; ; i++) {
            int p = (int) Math.pow(i, x);
            if (p > n) break;

            for (int s = n; s >= p; s--) {
                dp[s] = (dp[s] + dp[s - p]) % MOD;
            }
        }

        return (int) dp[n];
    }
}
```

---

## Perbandingan Struktur

| Aspek | Memoization | 1D DP |
|---|---|---|
| State | `memo[idx][sum]` | `dp[sum]` |
| Arah | Dari `(0,0)` ke `(n,n)` | Dari `dp[0]` ke `dp[n]` |
| Struktur data | 2D array | 1D array |
| Rekursi | Ya | Tidak |
| Loop | Dari rekursi | Dua loop bersarang |
| Space | O(k × n) | O(n) |
| Time | O(k × n) | O(k × n) |

---

## Intuisi Akhir

Kode pendek itu sebenarnya mengatakan:

> "Mulai dari total 0 yang punya 1 cara. Untuk setiap power baru, perbarui semua total yang bisa dicapai dengan menambahkan power tersebut. Akhirnya, `dp[n]` berisi jumlah cara mencapai total `n`."

Formula inti:
```
dp[0] = 1
for p in powers:
    for s from n down to p:
        dp[s] += dp[s - p]
```

---

## Catatan pada Kode Kamu

Kode memoization kamu sudah benar secara logika. Yang bisa diperbaiki:
1. Ukuran memo bisa lebih kecil: `new int[powers.size()][n + 1]` alih-alih `[k][n + 1]`
2. Perhitungan `k` sedikit membingungkan; lebih baik langsung isi `powers` dalam satu loop
3. `% MOD` di luar kurung sudah benar, tapi sebaiknya pakai `long` untuk `memo` kalau hasil bisa besar

Tapi semua itu opsional — versi memoization kamu sudah berfungsi.
