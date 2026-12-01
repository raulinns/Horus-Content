
# Transformasi Target Sum ke Subset Sum (Penjelasan Detail)

## Intuisi Dasar

Setiap ekspresi di Target Sum adalah pembagian `nums` menjadi 2 kelompok:
- Kelompok **P** (Plus): angka yang diberi tanda `+`
- Kelompok **N** (Minus): angka yang diberi tanda `-`

Tiap angka **pasti masuk salah satu kelompok**, tidak ada yang tertinggal.

---

## Contoh Konkret

`nums = [1, 1, 1, 1, 1]`, `target = 3`

Salah satu ekspresi valid:
```
-1 + 1 + 1 + 1 + 1 = 3
```

Kalau kita kelompokkan:
- **P** = {1, 1, 1, 1} (yang diberi +) → sum(P) = 4
- **N** = {1} (yang diberi -) → sum(N) = 1

Maka:
```
sum(P) - sum(N) = 4 - 1 = 3 = target  ✓
```

---

## Dari Mana Rumus Itu?

Kita tahu 2 hal:

**Fakta 1:** Hasil ekspresi = target
```
sum(P) - sum(N) = target
```

**Fakta 2:** Semua angka ada di P atau N
```
sum(P) + sum(N) = totalSum(nums)
```

Jumlahkan kedua persamaan:
```
sum(P) - sum(N) = target
sum(P) + sum(N) = totalSum
----------------------------  +
2 × sum(P)      = target + totalSum

sum(P) = (target + totalSum) / 2
```

Jadi kalau kita tahu `sum(P)`, kita otomatis tahu `sum(N)` juga.

---

## Kenapa Bisa Dihitung Lewat Subset Sum?

Pertanyaan asli: *"Berapa banyak cara memberi tanda + atau - sehingga hasilnya target?"*

Setelah transformasi: *"Berapa banyak subset P dari nums yang jumlahnya = (target + totalSum) / 2?"*

**Mengapa kedua pertanyaan itu setara?**

### Arah 1: Dari ekspresi ke subset
Setiap ekspresi valid punya kelompok P (yang pakai +). Jumlah P pasti = `(target + totalSum) / 2` berdasarkan rumus di atas.

### Arah 2: Dari subset ke ekspresi
Setiap subset P dengan jumlah tepat `(target + totalSum) / 2` bisa jadi ekspresi valid:
- Angka di P → beri tanda `+`
- Angka di luar P → beri tanda `-`

Maka hasilnya:
```
sum(P) - (totalSum - sum(P))
= 2 × sum(P) - totalSum
= (target + totalSum) - totalSum
= target  ✓
```

Karena ada korespondensi **satu-ke-satu**, jumlah ekspresi valid = jumlah subset P yang memenuhi.

---

## Contoh Trace Lengkap

`nums = [2, 3, 1]`, `target = 0`

**Step 1:** Hitung totalSum
```
totalSum = 2 + 3 + 1 = 6
```

**Step 2:** Hitung target subset
```
sum(P) = (0 + 6) / 2 = 3
```

**Step 3:** Cari semua subset nums yang jumlahnya 3

| Subset P | Jumlah | Ekspresi yang Dihasilkan | Hasil |
|---|---|---|---|
| {2, 1} | 3 | +2 -3 +1 | 0 ✓ |
| {3} | 3 | -2 +3 -1 | 0 ✓ |

Ada **2 cara**. Mari kita verifikasi brute force:

| Ekspresi | Hasil |
|---|---|
| +2 +3 +1 | 6 |
| +2 +3 -1 | 4 |
| +2 -3 +1 | 0 ✓ |
| +2 -3 -1 | -2 |
| -2 +3 +1 | 2 |
| -2 +3 -1 | 0 ✓ |
| -2 -3 +1 | -4 |
| -2 -3 -1 | -6 |

Benar, ada 2 cara.

---

## Ilustrasi Kelompok

Bayangkan tiap angka punya 2 pilihan:

```
nums = [2, 3, 1]
        ↓  ↓  ↓
       +2 +3 +1   → P = {2,3,1}, sum(P) = 6
       +2 +3 -1   → P = {2,3},   sum(P) = 5
       +2 -3 +1   → P = {2,1},   sum(P) = 3  ✓
       +2 -3 -1   → P = {2},     sum(P) = 2
       -2 +3 +1   → P = {3,1},   sum(P) = 4
       -2 +3 -1   → P = {3},     sum(P) = 3  ✓
       -2 -3 +1   → P = {1},     sum(P) = 1
       -2 -3 -1   → P = {},      sum(P) = 0
```

Yang menghasilkan target = 0 adalah yang sum(P) = 3. Ada 2.

---

## Kapan Transformasi Tidak Valid?

Transformasi gagal kalau:
1. `(target + totalSum)` ganjil → `sum(P)` bukan bilangan bulat → tidak mungkin
2. `(target + totalSum) < 0` → `sum(P)` negatif → tidak mungkin (sum subset tidak negatif)

Dalam kedua kasus, jawaban = 0.

---

## Analogi

Bayangkan kamu punya sekantong permen total 6 biji. Kamu mau membaginya ke 2 anak: Andi dan Budi. Selisih permen Andi dan Budi harus 0 (sama banyak).

Berapa cara membaginya?

- Andi dapat 3, Budi dapat 3 → selisih 0
- Cukup hitung: berapa cara Andi dapat 3 permen? Sisanya otomatis Budi.

Itu persis ide transformasi ini.

---

## Ringkasan

```
Target Sum: cari tanda +/- yang hasilnya target
            ↓
Bagi jadi P (+) dan N (-)
            ↓
sum(P) - sum(N) = target
sum(P) + sum(N) = totalSum
            ↓
sum(P) = (target + totalSum) / 2
            ↓
Hitung berapa subset dengan jumlah sum(P)
            ↓
0/1 Knapsack count
```
