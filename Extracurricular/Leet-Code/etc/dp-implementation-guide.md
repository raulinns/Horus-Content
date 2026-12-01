
# Panduan Implementasi Dynamic Programming

## Mindset DP
DP = **Rekursi + Cache**. Kalau kamu bisa nulis brute force rekursif, setengah jalan menuju DP.

---

## Framework Implementasi DP (5 Langkah)

### Langkah 1: Identifikasi Masalah
Tanya diri sendiri:
- Apakah soal minta **max/min/count/yes-no**?
- Apakah ada **subproblem yang tumpang tindih**?
- Apakah solusi optimal bergantung pada solusi optimal subproblem?

Kalau iya → DP.

---

### Langkah 2: Definisikan State
State = informasi yang uniquely mendefinisikan subproblem.

Format umum:
```
dp[i]      → solusi untuk index ke-i
dp[i][j]   → solusi untuk index i dan j
dp[s]      → solusi untuk sum/capacity s
dp[i][j][k] → 3 dimensi (jarang)
```

**Contoh:**
- Fibonacci: `dp[i]` = bilangan Fibonacci ke-i
- Knapsack: `dp[i][w]` = nilai max dari barang 0..i dengan kapasitas w
- LCS: `dp[i][j]` = panjang LCS dari s1[0..i] dan s2[0..j]
- Target Sum: `dp[s]` = jumlah cara membuat subset sum s

---

### Langkah 3: Tulis Rekursi (Brute Force)
Lupakan memo dulu. Tulis rekursi murni.

**Contoh Fibonacci:**
```java
int fib(int n) {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}
```

**Contoh Climbing Stairs:**
```java
int climb(int n) {
    if (n <= 1) return 1;
    return climb(n - 1) + climb(n - 2);
}
```

**Contoh Knapsack 0/1:**
```java
int knapsack(int i, int w, int[] weight, int[] value) {
    if (i < 0 || w <= 0) return 0;
    if (weight[i] > w) return knapsack(i - 1, w, weight, value);
    return Math.max(
        value[i] + knapsack(i - 1, w - weight[i], weight, value),
        knapsack(i - 1, w, weight, value)
    );
}
```

---

### Langkah 4: Tambahkan Memoization (Top-down)
Cache hasil rekursi supaya tidak dihitung ulang.

**Pattern memoization:**
1. Buat array `dp[]` atau `dp[][]`
2. Inisialisasi dengan nilai sentinel (biasanya -1)
3. Sebelum hitung, cek cache
4. Setelah hitung, simpan ke cache

**Fibonacci dengan memo:**
```java
int[] memo;

int fib(int n) {
    if (n <= 1) return n;
    if (memo[n] != -1) return memo[n];
    memo[n] = fib(n - 1) + fib(n - 2);
    return memo[n];
}
```

**Climbing Stairs dengan memo:**
```java
int[] memo;

int climb(int n) {
    if (n <= 1) return 1;
    if (memo[n] != -1) return memo[n];
    memo[n] = climb(n - 1) + climb(n - 2);
    return memo[n];
}
```

**Knapsack dengan memo:**
```java
int[][] memo;

int knapsack(int i, int w, int[] weight, int[] value) {
    if (i < 0 || w <= 0) return 0;
    if (memo[i][w] != -1) return memo[i][w];

    if (weight[i] > w) {
        memo[i][w] = knapsack(i - 1, w, weight, value);
    } else {
        memo[i][w] = Math.max(
            value[i] + knapsack(i - 1, w - weight[i], weight, value),
            knapsack(i - 1, w, weight, value)
        );
    }
    return memo[i][w];
}
```

---

### Langkah 5: Konversi ke Tabulation (Bottom-up)
Ubah rekursi menjadi iterasi. State yang sebelumnya parameter fungsi jadi index array.

**Fibonacci bottom-up:**
```java
int fib(int n) {
    if (n <= 1) return n;
    int[] dp = new int[n + 1];
    dp[0] = 0;
    dp[1] = 1;
    for (int i = 2; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }
    return dp[n];
}
```

**Climbing Stairs bottom-up:**
```java
int climb(int n) {
    if (n <= 1) return 1;
    int[] dp = new int[n + 1];
    dp[0] = 1;
    dp[1] = 1;
    for (int i = 2; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }
    return dp[n];
}
```

**Knapsack bottom-up:**
```java
int knapsack(int W, int[] weight, int[] value) {
    int n = weight.length;
    int[][] dp = new int[n + 1][W + 1];

    for (int i = 1; i <= n; i++) {
        for (int w = 0; w <= W; w++) {
            if (weight[i - 1] > w) {
                dp[i][w] = dp[i - 1][w];
            } else {
                dp[i][w] = Math.max(
                    value[i - 1] + dp[i - 1][w - weight[i - 1]],
                    dp[i - 1][w]
                );
            }
        }
    }
    return dp[n][W];
}
```

---

## Cara Menentukan Arah Loop

### 1D DP
Biasanya loop dari kiri ke kanan:
```java
for (int i = 1; i <= n; i++)
    dp[i] = f(dp[i - 1], dp[i - 2], ...)
```

Kecuali 0/1 knapsack optimized (loop ke belakang agar item tidak terpakai 2x):
```java
for (int num : nums)
    for (int s = target; s >= num; s--)
        dp[s] += dp[s - num];
```

### 2D DP
Tergantung dependensi. Kalau `dp[i][j]` bergantung pada:
- `dp[i-1][j]`, `dp[i][j-1]` → loop i dan j maju
- `dp[i+1][j]`, `dp[i][j+1]` → loop mundur
- `dp[i-1][j-1]` → loop maju
- `dp[i+1][j+1]` → loop mundur

**Contoh LCS:**
```java
for (int i = 1; i <= n; i++) {
    for (int j = 1; j <= m; j++) {
        if (s1.charAt(i - 1) == s2.charAt(j - 1)) {
            dp[i][j] = dp[i - 1][j - 1] + 1;
        } else {
            dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
        }
    }
}
```

---

## Pola DP Umum

| Pola | State | Recurrence | Contoh |
|---|---|---|---|
| Linear | `dp[i]` | `dp[i] = f(dp[i-1])` | House Robber |
| Double linear | `dp[i]` | `dp[i] = dp[i-1] + dp[i-2]` | Fibonacci, Climbing Stairs |
| Subset sum | `dp[s]` | `dp[s] += dp[s - num]` | Target Sum, Coin Change II |
| Knapsack | `dp[w]` / `dp[i][w]` | max take/skip | 0/1 Knapsack |
| Grid | `dp[i][j]` | max/min dari atas/kiri | Unique Paths, Min Path Sum |
| LCS | `dp[i][j]` | cocok/tidak cocok | Longest Common Subsequence |
| Palindrome | `dp[i][j]` | expand dari tengah | Longest Palindromic Substring |

---

## Kesalahan Umum Pemula

| Kesalahan | Penjelasan |
|---|---|
| State terlalu kompleks | Coba sederhanakan. Biasanya 1D atau 2D cukup. |
| Lupa base case | Base case = titik berhenti rekursi. |
| Loop salah arah | Perhatikan dependensi state. |
| Off-by-one | Perhatikan index (0-based vs 1-based). |
| Terlalu cepat optimize space | Pahami versi 2D dulu sebelum jadi 1D. |

---

## Saran Latihan

Mulai dari soal ini:
1. Climbing Stairs (1D linear)
2. Fibonacci Number (1D linear)
3. House Robber (1D linear)
4. Maximum Subarray (Kadane, 1D)
5. Coin Change (unbounded knapsack)
6. 0/1 Knapsack
7. Target Sum (0/1 knapsack terselubung)
8. Longest Common Subsequence (2D)
9. Longest Increasing Subsequence (1D + binary search)

---

## Ringkasan Mental

Kalau stuck:
1. Tulis brute force rekursif dulu
2. Identifikasi parameter apa yang berulang
3. Jadikan parameter itu index di dp table
4. Tulis base case
5. Isi table berdasarkan recurrence

**Formula magic:**
```
Brute force recursion → memoization → tabulation → space optimization
```
