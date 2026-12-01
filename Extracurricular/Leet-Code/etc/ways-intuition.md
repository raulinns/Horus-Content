
# Intuisi DP untuk Ways to Express Sum of Powers

## Mental Model: "Dompet Kosong yang Kita Isi"

Bayangkan kamu punya dompet kosong (`sum = 0`). Kamu ingin mengisinya sampai total `n`. Kamu punya beberapa koin-khusus: `1^x, 2^x, 3^x, ...` (tiap koin hanya punya 1 biji).

Pertanyaan: berapa banyak kombinasi koin yang totalnya tepat `n`?

`dp[m]` = jumlah cara mengisi dompet sampai total `m`.

---

## Step 1: Base Case

Sebelum ada koin apa pun, berapa cara membuat total `0`?

**Satu cara: tidak ambil apa-apa.**

Jadi:
```java
dp[0] = 1
dp[1..n] = 0
```

---

## Step 2: Tambahkan Koin Satu per Satu

Misal `n = 10, x = 2`, jadi koin-koinnya: `[1, 4, 9]`.

### Sebelum koin (initial)
```
m    : 0  1  2  3  4  5  6  7  8  9  10
dp[m]: 1  0  0  0  0  0  0  0  0  0  0
```

### Setelah koin 1
Untuk tiap total `m` dari 10 sampai 1:
```
dp[m] += dp[m - 1]
```

Artinya: "kalau saya pakai koin 1, berapa cara membuat sisa `m-1`?"

```
m    : 0  1  2  3  4  5  6  7  8  9  10
dp[m]: 1  1  1  1  1  1  1  1  1  1  1
```

Sekarang ada 1 cara membuat tiap total (cuma pakai koin 1).

### Setelah koin 4
Untuk tiap total `m` dari 10 sampai 4:
```
dp[m] += dp[m - 4]
```

Artinya: "kalau saya pakai koin 4, berapa cara membuat sisa `m-4`?"

```
m    : 0  1  2  3  4  5  6  7  8  9  10
dp[m]: 1  1  1  1  2  1  1  1  2  1  1
         ↑        ↑              ↑
       dp[4]=2  (dp[4]+dp[0])  dp[8]=2 (dp[8]+dp[4])
```

- `dp[4] = 1 (dari 1+1+1+1) + 1 (dari 4) = 2`
- `dp[8] = 1 (dari delapan 1) + 1 (dari 4 + empat 1) = 2`

### Setelah koin 9
Untuk tiap total `m` dari 10 sampai 9:
```
dp[m] += dp[m - 9]
```

```
m    : 0  1  2  3  4  5  6  7  8  9  10
dp[m]: 1  1  1  1  2  1  1  1  2  2  1
                                      ↑
                                  dp[10]=1 (dp[10]+dp[1])
```

- `dp[9] = 1 (sembilan 1) + 1 (9) = 2`
- `dp[10] = 1 (sepuluh 1) + 0 (belum ada kombinasi 9+?) → tapi dp[1]=1, jadi dp[10] += dp[1] = 1`

Jadi dp[10] = 1, yang berasal dari `9 + 1`. ✓

---

## Kenapa Loop ke Belakang?

```java
for (int m = n; m >= p; m--)
```

Kalau loop maju (`m` dari `p` ke `n`), kita bisa menggunakan koin `p` berkali-kali.

Contoh dengan koin 4, loop maju:
```
m=4: dp[4] += dp[0] → dp[4]=2
m=8: dp[8] += dp[4] → dp[8] sekarang pakai dp[4] yang sudah termasuk koin 4!
```

Ini artinya koin 4 dipakai 2x, padahal soal minta **unique integers** (tiap koin max 1x).

Loop mundur memastikan `dp[m - p]` masih merepresentasikan cara **tanpa** koin `p`.

---

## Transisi dari Rekursi ke DP 1D

### Rekursi
```java
helper(idx, currentSum):
    if currentSum == n: return 1
    if idx == powers.size() || currentSum > n: return 0

    take = helper(idx + 1, currentSum + powers[idx])
    skip = helper(idx + 1, currentSum)
    return take + skip
```

### Memoization
State = `(idx, currentSum)`:
```java
dp[idx][currentSum] = dp[idx+1][currentSum + p] + dp[idx+1][currentSum]
```

### Tabulation 2D
```java
for (int idx = powers.size() - 1; idx >= 0; idx--) {
    for (int s = 0; s <= n; s++) {
        int take = (s + p <= n) ? dp[idx + 1][s + p] : 0;
        int skip = dp[idx + 1][s];
        dp[idx][s] = take + skip;
    }
}
```

### Space Optimization 1D
Perhatikan: `dp[idx][s]` hanya bergantung pada `dp[idx + 1][...]` (baris bawahnya). Jadi kita tidak perlu simpan semua baris, cukup 1 array.

Ubah:
```java
dp[s] = dp[s] + dp[s + p]   // versi forward thinking
```

Menjadi:
```java
dp[m] += dp[m - p]          // versi backward loop (0/1 knapsack)
```

---

## Analogi Sederhana

Bayangkan kamu menyiapkan makanan untuk piknik:
- `dp[m]` = jumlah cara membuat kotak makanan seberat `m` kg
- Kamu punya bahan-bahan unik: telur (1kg), ayam (4kg), ikan (9kg)
- Tiap bahan cuma punya 1 stok

Setiap kali ada bahan baru, kamu tanya: "Kalau saya pakai bahan ini, kotak dengan berapa cara bisa ditambah?"

`dp[m] += dp[m - berat_bahan]`

---

## Formula Inti

```
for tiap power p:
    for m dari n down to p:
        dp[m] += dp[m - p]
```

`dp[m]` = semua cara lama (tanpa p) + semua cara baru (dengan p).

---

## Catatan pada Kode Kamu

Kode kamu sudah benar secara ide:
```java
for (int m = n; p <= m; m--) {
    memo[m] += memo[m - p];
}
```

Tapi sebaiknya selalu mod di tiap iterasi:
```java
for (int m = n; m >= p; m--) {
    memo[m] = (memo[m] + memo[m - p]) % MOD;
}
```

Dan `memo[n] % MOD` di akhir, meskipun `long` aman untuk `n = 300`, lebih baik konsisten.
