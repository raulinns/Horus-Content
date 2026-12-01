
# Minimum Spanning Tree (MST)

## Definisi

**Spanning Tree** dari graph terhubung = subgraf yang:
1. Memasukkan semua vertex
2. Terhubung
3. Tidak memiliki cycle
4. Memiliki tepat `V - 1` edge

**Minimum Spanning Tree (MST)** = spanning tree dengan **total bobot edge terkecil**.

### Contoh Intuitif
Bayangkan kamu punya beberapa kota yang harus dihubungkan dengan jalan. Tiap jalan punya biaya. MST mencari cara menghubungkan semua kota dengan biaya total termurah tanpa ada jalan berputar (cycle).

---

## Karakteristik MST

| Karakteristik | Penjelasan |
|---|---|
| Hanya untuk **connected undirected weighted graph** | Kalau tidak terhubung, disebut Minimum Spanning Forest |
| Jumlah edge | Selalu `V - 1` |
| Tidak unik | Bisa ada beberapa MST dengan bobot total sama |
| Cut property | Edge ter-ringan yang melewati suatu cut pasti ada di MST |
| Cycle property | Edge ter-berat dalam suatu cycle tidak akan ada di MST |

---

## Algoritma MST

Ada 2 algoritma utama:
1. **Kruskal's Algorithm** — urutkan edge, greedy + Union-Find
2. **Prim's Algorithm** — mirip Dijkstra, expand dari satu node

---

## 1. Kruskal's Algorithm

### Ide
1. Urutkan semua edge dari bobot terkecil ke terbesar
2. Ambil edge terkecil satu per satu
3. Kalau edge tersebut tidak membentuk cycle, masukkan ke MST
4. Ulangi sampai MST punya `V - 1` edge

### Mendeteksi Cycle: Union-Find (Disjoint Set Union)
Union-Find punya 3 operasi:
- `find(x)` — cari representative/root dari x
- `union(x, y)` — gabungkan set yang berisi x dan y
- `connected(x, y)` — cek apakah x dan y dalam set yang sama

Kalau `u` dan `v` sudah connected, edge `(u, v)` akan membentuk cycle.

### Template Kruskal

```java
import java.util.*;

class Edge {
    int u, v, weight;
    Edge(int u, int v, int weight) {
        this.u = u;
        this.v = v;
        this.weight = weight;
    }
}

class UnionFind {
    int[] parent;
    int[] rank;

    UnionFind(int n) {
        parent = new int[n];
        rank = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
    }

    int find(int x) {
        if (parent[x] != x) {
            parent[x] = find(parent[x]); // path compression
        }
        return parent[x];
    }

    boolean union(int x, int y) {
        int px = find(x), py = find(y);
        if (px == py) return false;

        if (rank[px] < rank[py]) {
            parent[px] = py;
        } else if (rank[px] > rank[py]) {
            parent[py] = px;
        } else {
            parent[py] = px;
            rank[px]++;
        }
        return true;
    }
}

public class Kruskal {
    public int kruskal(int n, List<Edge> edges) {
        // 1. Urutkan edge berdasarkan bobot
        Collections.sort(edges, (a, b) -> a.weight - b.weight);

        UnionFind uf = new UnionFind(n);
        int mstWeight = 0;
        int edgesUsed = 0;

        // 2. Ambil edge terkecil yang tidak membentuk cycle
        for (Edge e : edges) {
            if (uf.union(e.u, e.v)) {
                mstWeight += e.weight;
                edgesUsed++;
                if (edgesUsed == n - 1) break;
            }
        }

        return edgesUsed == n - 1 ? mstWeight : -1; // -1 kalau graph tidak terhubung
    }
}
```

---

## 2. Prim's Algorithm

### Ide
1. Mulai dari node sembarang
2. Selalu pilih edge ter-ringan yang menghubungkan node di MST ke node di luar MST
3. Tambahkan node baru ke MST
4. Ulangi sampai semua node masuk MST

### Implementasi: Priority Queue
Simpan `(cost, node)` untuk setiap node yang berbatasan dengan MST saat ini.

### Template Prim

```java
import java.util.*;

public class Prim {
    public int prim(int n, List<int[]>[] graph) {
        // graph[u] = list of [v, weight]
        boolean[] inMST = new boolean[n];
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);
        // [cost, node]

        pq.offer(new int[]{0, 0}); // mulai dari node 0 dengan cost 0
        int mstWeight = 0;
        int edgesUsed = 0;

        while (!pq.isEmpty() && edgesUsed < n) {
            int[] current = pq.poll();
            int cost = current[0];
            int node = current[1];

            if (inMST[node]) continue;

            inMST[node] = true;
            mstWeight += cost;
            edgesUsed++;

            for (int[] neighbor : graph[node]) {
                int nextNode = neighbor[0];
                int edgeWeight = neighbor[1];
                if (!inMST[nextNode]) {
                    pq.offer(new int[]{edgeWeight, nextNode});
                }
            }
        }

        return edgesUsed == n ? mstWeight : -1;
    }
}
```

---

## Perbandingan Kruskal vs Prim

| Aspek | Kruskal | Prim |
|---|---|---|
| Fokus | Edge | Vertex |
| Struktur data | Union-Find + sorting | Priority Queue |
| Cocok untuk | Graph sparse (edge sedikit) | Graph dense (edge banyak) |
| Time complexity | O(E log E) atau O(E log V) | O(E log V) dengan heap |
| Space complexity | O(V + E) | O(V + E) |
| Lebih intuitif | Ya (sort edge saja) | Mirip Dijkstra |

---

## Komponen Union-Find

| Komponen | Keterangan |
|---|---|
| `parent[]` | Menyimpan root/representative dari setiap node |
| `rank[]` / `size[]` | Untuk union by rank/size, menjaga tree tetap rendah |
| `find(x)` | Cari root dari x dengan path compression |
| `union(x, y)` | Gabungkan 2 set |

### Path Compression
Saat `find(x)` dipanggil, kita buat setiap node di path langsung menunjuk ke root.

```java
int find(int x) {
    if (parent[x] != x) {
        parent[x] = find(parent[x]);
    }
    return parent[x];
}
```

### Union by Rank
Saat menggabungkan 2 set, pohon yang lebih rendah ditambahkan ke pohon yang lebih tinggi supaya tidak terlalu dalam.

---

## Contoh Soal LeetCode

| Soal | Algoritma |
|---|---|
| 1584. Min Cost to Connect All Points | Kruskal atau Prim |
| 1135. Connecting Cities With Minimum Cost | Kruskal |
| 1489. Find Critical and Pseudo-Critical Edges in MST | Kruskal |
| 1168. Optimize Water Distribution in a Village | Kruskal + virtual node |
| 2615. Sum of Distances | Bukan MST |

---

## Contoh Trace Kruskal

Graph dengan edge:
```
(0,1): 4
(0,2): 3
(1,2): 1
(1,3): 2
(2,3): 5
```

**Step 1:** Urutkan edge
```
(1,2): 1
(1,3): 2
(0,2): 3
(0,1): 4
(2,3): 5
```

**Step 2:** Ambil edge
- `(1,2): 1` → ambil, MST: {1-2}, weight=1
- `(1,3): 2` → ambil, MST: {1-2, 1-3}, weight=3
- `(0,2): 3` → ambil, MST: {1-2, 1-3, 0-2}, weight=6
- `(0,1): 4` → skip (0 dan 1 sudah connected via 2)
- `(2,3): 5` → skip (2 dan 3 sudah connected)

Total weight MST = 6.

---

## Ringkasan

- **MST** = tree yang menghubungkan semua node dengan bobot minimum
- **Kruskal** = urutkan edge, greedy ambil edge ter-ringan tanpa cycle
- **Prim** = mulai dari satu node, selalu expand dengan edge ter-ringan
- **Union-Find** = deteksi cycle di Kruskal
- Kompleksitas keduanya sekitar **O(E log V)**
