
# Knapsack Problem

## Intuisi
Diberikan ransel (knapsack) dengan kapasitas maksimum `W` dan daftar barang. Tiap barang punya **nilai** (value/profit) dan **berat** (weight/cost). Tujuannya: pilih barang sehingga total nilai **maksimal** tanpa melebihi kapasitas.

---

## Jenis-Jenis Knapsack

### 1. 0/1 Knapsack
- Tiap barang **hanya boleh diambil 0 kali atau 1 kali**
- Contoh: Ada 1 laptop, 1 kamera, 1 buku
- Solusi: Dynamic Programming (2D table atau optimized 1D)

**DP State:**
- `dp[i][w]` = nilai maksimum yang bisa didapat dari barang ke-0 sampai ke-i dengan kapasitas w

**Recurrence:**
```
if weight[i] <= w:
    dp[i][w] = max(value[i] + dp[i-1][w-weight[i]], dp[i-1][w])
else:
    dp[i][w] = dp[i-1][w]
```

**Base case:** `dp[0][w] = 0` (tidak ada barang)

**Time:** O(n × W)

---

### 2. Unbounded Knapsack
- Tiap barang **boleh diambil berkali-kali** (tak terbatas)
- Contoh: Uang koin, cutting rod, jumlah cara kombinasi
- Solusi: DP 1D

**Recurrence:**
```
for w from 0 to W:
    dp[w] = max(dp[w], value[i] + dp[w - weight[i]])
```

**Bedanya:** loop `w` dari kiri ke kanan (bukan kanan ke kiri seperti 0/1)

**Time:** O(n × W)

---

### 3. Fractional Knapsack
- Barang **boleh diambil sebagian** (pecahan)
- Contoh: Cangkir emas, pasir, minyak
- Solusi: **Greedy** — urutkan value/weight ratio descending

**Steps:**
1. Hitung `ratio = value / weight` untuk tiap barang
2. Urutkan descending
3. Ambil sebanyak mungkin dari ratio tertinggi

**Time:** O(n log n) karena sorting

---

### 4. Bounded Knapsack
- Tiap barang punya **batas maksimum pengambilan** (misal barang A max 3)
- Solusi: DP dengan state yang mencatat sisa kuota, atau convert ke 0/1 knapsack

---

### 5. Multiple Knapsack
- Ada **lebih dari satu ransel** dengan kapasitas masing-masing
- Solusi: DP multi-dimensi, lebih kompleks

---

## Kriteria: Apakah ini Knapsack Problem?

Cek apakah soal memiliki:

| Kriteria | Penjelasan |
|---|---|
| **Kapasitas constraint** | Ada batasan: berat, waktu, uang, kapasitas |
| **Item-choice** | Harus memilih dari beberapa item/objek |
| **Value & Cost** | Tiap item punya keuntungan dan pengorbanan |
| **Optimization goal** | Maksimalkan nilai / minimalkan cost |
| **Mutually exclusive options** | Ambil/tidak ambil, terbatas/unlimited |

### Contoh soal yang = knapsack:
- "Diberi uang W, beli barang mana agar profit maksimal?"
- "Target sum dari subset array" (0/1 knapsack tapi value=weight)
- "Coin change II" (unbounded knapsack)
- "Partition equal subset sum" (0/1 knapsack, target W = sum/2)

### Contoh soal yang BUKAN knapsack:
- "Cari angka di array sorted" → binary search (tidak ada item-choice)
- "Jumlah elemen array" → iterasi biasa
- "Shortest path graph" → BFS/Dijkstra
- "Valid parentheses" → stack

**Kunci beda:** kalau masalahnya hanya melibatkan **kapasitas + pilihan item dengan trade-off value/cost**, itu knapsack. Kalau tidak ada pilihan item atau tidak ada kapasitas, bukan.

---

## Cara Menyelesaikan Knapsack

### Langkah Umum:
1. **Identifikasi tipe:** 0/1, unbounded, atau fractional?
2. **Definisikan state:** `dp[i][w]` atau `dp[w]`
3. **Base case:** biasanya `dp[0] = 0`
4. **Recurrence:** pilih/tidak pilih item
5. **Iterasi:** arah loop tergantung tipe
6. **Return:** `dp[n][W]` atau `dp[W]`

### Optimization 1D untuk 0/1:
```
dp[w] = 0 untuk semua w
for tiap item i:
    for w dari W down to weight[i]:
        dp[w] = max(dp[w], value[i] + dp[w - weight[i]])
```

**Mengapa loop ke belakang?** Supaya tiap item hanya dipakai sekali. Kalau maju, jadi unbounded.

---

## Contoh Soal LeetCode Knapsack

| Soal | Tipe |
|---|---|
| 416. Partition Equal Subset Sum | 0/1 |
| 494. Target Sum | 0/1 |
| 322. Coin Change | Unbounded |
| 518. Coin Change II | Unbounded |
| 474. Ones and Zeroes | 0/1 multi-dimensi |
| 879. Profitable Schemes | 0/1 multi-dimensi |
