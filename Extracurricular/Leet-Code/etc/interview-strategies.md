
# Strategi Algoritma Coding Interview

---

## 1. Two Pointers
**Model:** Array/index linear, geser dari kiri/kanan  
**Algoritma:** Dua pointer maju/berlawanan arah  
**Struktur Data:** Array (index `left`, `right`)

**Komponen DS:**

| Komponen | Keterangan |
|---|---|
| Array `arr[]` | Tempat data berurutan |
| Pointer `left` | Index kiri (biasanya mulai 0) |
| Pointer `right` | Index kanan (biasanya mulai `n-1`) |
| Pointer `slow`/`fast` | Satu lambat, satu cepat (deteksi cycle) |

**Ciri soal:** Array/string sudah sorted, cari pasangan, reverse in-place, palindrome.

---

## 2. Sliding Window
**Model:** Jendela geser di atas array/string  
**Algoritma:** Perluas window (`right++`), perkecil jika perlu (`left++`)  
**Struktur Data:** Hash map/set + two pointers

**Komponen DS:**

| Komponen | Keterangan |
|---|---|
| HashMap/Set | Frekuensi/keberadaan elemen dalam window |
| Pointer `left` | Batas kiri window |
| Pointer `right` | Batas kanan window |
| Window | Subarray/substring kontigu `[left..right]` |

**Ciri soal:** Subarray/substring dengan kondisi tertentu (maks/min length, sum target, karakter unik).

---

## 3. Binary Search
**Model:** Ruang pencarian terurut yang dibelah dua terus  
**Algoritma:** `mid = lo + (hi - lo) / 2`, geser `lo`/`hi`  
**Struktur Data:** Array sorted + variabel `lo`, `hi`, `mid`

**Komponen DS:**

| Komponen | Keterangan |
|---|---|
| Array sorted `arr[]` | Data terurut |
| `lo` | Batas bawah pencarian |
| `hi` | Batas atas pencarian |
| `mid` | Titik tengah (`lo + (hi-lo)/2`) |

**Ciri soal:** Array sorted, cari elemen, cari batas kiri/kanan, rotated array, guess number.

---

## 4. BFS / DFS (Graph & Tree)
**Model:** Tree/graph traversal  
**Algoritma:**
- **BFS:** Queue, level-order, cari jarak terdekat
- **DFS:** Stack/rekursi, cari path/eksistensi  
**Struktur Data:** Queue (BFS), Stack/rekursi (DFS), HashSet visited

**Komponen Tree:**

| Komponen | Keterangan |
|---|---|
| Node | Elemen tree: `val`, `left`, `right` |
| Root | Node paling atas |
| Parent | Node di atas node tertentu |
| Child | Node di bawah node tertentu |
| Level | Depth dari root (root = level 0) |
| Leaf | Node tanpa anak |

**Komponen Graph:**

| Komponen | Keterangan |
|---|---|
| Vertex (Node) | Titik dalam graph |
| Edge | Hubungan antar vertex |
| Adjacency List | `Map<Node, List<Node>>` |
| Visited Set | Tracking node sudah dikunjungi |
| Queue (BFS) | Antrian node yang akan diproses |

**Ciri soal:** Connected components, shortest path, island count, tree traversal, topological sort.

---

## 5. Recursion & Backtracking
**Model:** Decision tree — tiap level pilih satu opsi  
**Algoritma:** Rekursi + pilih - rekursi - unchoose (backtrack)  
**Struktur Data:** List temp, result list, visited boolean

**Komponen Decision Tree:**

| Komponen | Keterangan |
|---|---|
| Root | State awal (belum ada pilihan) |
| Node | State setelah beberapa pilihan |
| Edge | Satu pilihan/decision |
| Leaf | State akhir (solusi lengkap atau dead end) |
| Level | Depth recursion (jumlah pilihan sudah dibuat) |
| Pruning | Potong cabang yang pasti gagal |

**Pola backtracking:**
```
function backtrack(path, choices):
    if goal_reached(path): result.add(path); return
    for choice in choices:
        if choice valid:
            make_choice(path, choice)
            backtrack(path, choices)
            undo_choice(path, choice)
```

**Ciri soal:** Permutations, combinations, subsets, N-Queens, sudoku, generate parentheses.

---

## 6. Dynamic Programming
**Model:** State machine / DAG — tiap state transisi ke state lain  
**Algoritma:** Rekursi + memo (top-down) atau iterasi (bottom-up)  
**Struktur Data:** Array/2D array (dp table)

**Komponen DP Table (1D):**

| Komponen   | Keterangan                                 |
| ---------- | ------------------------------------------ |
| `dp[i]`    | Solusi optimal untuk subproblem ukuran `i` |
| Base case  | `dp[0]`, `dp[1]` — nilai awal              |
| Recurrence | Rumus `dp[i] = f(dp[i-1], dp[i-2], ...)`   |
| Answer     | `dp[n]` (atau max/min dari dp)             |

**Komponen DP Table (2D):**

| Komponen | Keterangan |
|---|---|
| `dp[i][j]` | Solusi untuk substring `s[i..j]` atau prefix `i` dan `j` |
| Row/Col | Biasanya index string/array |
| Diagonal | Base case (misal `dp[i][i]` untuk palindrome) |

**Pola DP umum:**
- **1D:** Fibonacci, house robber, climbing stairs
- **2D:** LCS, edit distance, knapsack, palindrome partitioning
- **Grid:** Unique paths, minimum path sum

**Ciri soal:** "Cara terbanyak/terkecil/terpanjang", optimal substructure.

---

## 7. Greedy
**Model:** Setiap langkah ambil pilihan lokal terbaik  
**Algoritma:** Sort + pilih sesuai aturan  
**Struktur Data:** Priority queue (min/max heap)

**Komponen Priority Queue (Heap):**

| Komponen | Keterangan |
|---|---|
| Heap array | Complete binary tree dalam array |
| Parent | `arr[(i-1)/2]` |
| Left child | `arr[2*i+1]` |
| Right child | `arr[2*i+2]` |
| Root | Elemen min (min-heap) atau max (max-heap) |
| `poll()` | Ambil + hapus root |
| `add()` | Masukkan elemen, heapify up |

**Ciri soal:** Interval scheduling, coin change (koins tertentu), Huffman, jump game, activity selection.

---

## 8. Divide & Conquer
**Model:** Pecah masalah → selesaikan masing2 → gabung  
**Algoritma:** Rekursi: base case → divide → conquer → combine  
**Struktur Data:** Array (dipecah jadi subarray)

**Ciri soal:** Merge sort, quick sort, maximum subarray, closest pair.

---

## 9. Prefix Sum / Difference Array
**Model:** Akumulasi data dari kiri ke kanan  
**Algoritma:** `prefix[i] = prefix[i-1] + arr[i]`  
**Struktur Data:** Prefix array (sama panjang dengan input)

**Komponen DS:**

| Komponen | Keterangan |
|---|---|
| `prefix[i]` | Jumlah elemen `arr[0..i]` |
| Range sum | `sum(l..r) = prefix[r] - prefix[l-1]` |
| HashMap | Simpan prefix sum untuk cari subarray dengan target |

**Ciri soal:** Range sum query, subarray sum equals K, contiguous subarray.

---

## Tabel Ringkasan

| Strategi | Model | Struktur Data Kunci | Ciri Soal |
|---|---|---|---|
| Two Pointers | Array linear | Array + index | Sorted, pair, palindrome |
| Sliding Window | Window geser | HashMap + 2 pointers | Subarray kondisional |
| Binary Search | Belah ruang | Sorted array | Sorted, cari batas |
| BFS/DFS | Tree/Graph | Queue/Stack + Adj List | Traversal, path, component |
| Backtracking | Decision tree | Temp list + visited | Combinatorial (subset, permute) |
| DP | State DAG | DP table | Optimal subproblem |
| Greedy | Pilih lokal terbaik | PriorityQueue | Sorting-based |
| Prefix Sum | Akumulasi | Prefix array | Range query |

---

## Tips Interview
1. **Pahami dulu soal** — tanya contoh, clarify input/output
2. **Beri brute force first** — "Naively O(n²)" lalu optimalkan
3. **Draw** — gambar array, tree, decision tree di whiteboard
4. **Jelaskan sambil nulis** — "Saya mulai dengan two pointers, left di sini..."
5. **Test dengan contoh** — trace kode dengan contoh kecil
6. **Trade-off** — sebut time & space complexity
