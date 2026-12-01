
# BFS dan DFS: Panduan Lengkap dengan Template

## Perbandingan Intuitif

| Aspek | BFS (Breadth-First Search) | DFS (Depth-First Search) |
|---|---|---|
| Makna | "Lebar dulu" | "Dalam dulu" |
| Struktur data | Queue | Stack (iteratif) atau Recursion |
| Pola traversal | Level by level | Sampai ujung, lalu backtrack |
| Cocok untuk | Shortest path (unweighted), level-order | Mencari path, eksplorasi, connected component |
| Memory | Bisa besar (menyimpan semua node level) | Biasanya lebih kecil |

---

## BFS: Breadth-First Search

### Konsep
Kunjungi node tetangga dulu, baru ke node yang lebih jauh. Seperti gelombang air yang menyebar.

### Algoritma
1. Masukkan node awal ke queue
2. Tandai sebagai visited
3. Selama queue tidak kosong:
   - Ambil node dari depan queue
   - Proses node tersebut
   - Masukkan semua tetangga yang belum visited ke queue
4. Ulangi sampai queue kosong

### Template BFS (Graph)

```java
import java.util.*;

public class BFS {
    public void bfs(Map<Integer, List<Integer>> graph, int start) {
        Queue<Integer> queue = new LinkedList<>();
        Set<Integer> visited = new HashSet<>();

        queue.offer(start);
        visited.add(start);

        while (!queue.isEmpty()) {
            int node = queue.poll();
            System.out.println("Kunjungi: " + node);

            for (int neighbor : graph.getOrDefault(node, new ArrayList<>())) {
                if (!visited.contains(neighbor)) {
                    visited.add(neighbor);
                    queue.offer(neighbor);
                }
            }
        }
    }
}
```

### Template BFS (Grid/Matrix)

```java
public int bfsGrid(int[][] grid, int startRow, int startCol) {
    int rows = grid.length;
    int cols = grid[0].length;
    boolean[][] visited = new boolean[rows][cols];

    // arah: atas, bawah, kiri, kanan
    int[][] directions = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};

    Queue<int[]> queue = new LinkedList<>();
    queue.offer(new int[]{startRow, startCol});
    visited[startRow][startCol] = true;

    while (!queue.isEmpty()) {
        int[] cell = queue.poll();
        int r = cell[0], c = cell[1];

        for (int[] dir : directions) {
            int nr = r + dir[0];
            int nc = c + dir[1];

            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols
                && !visited[nr][nc] && grid[nr][nc] == 1) {
                visited[nr][nc] = true;
                queue.offer(new int[]{nr, nc});
            }
        }
    }
    return 0;
}
```

### BFS untuk Shortest Path (Unweighted)

```java
public int shortestPath(Map<Integer, List<Integer>> graph, int start, int end) {
    Queue<int[]> queue = new LinkedList<>(); // [node, distance]
    Set<Integer> visited = new HashSet<>();

    queue.offer(new int[]{start, 0});
    visited.add(start);

    while (!queue.isEmpty()) {
        int[] current = queue.poll();
        int node = current[0];
        int dist = current[1];

        if (node == end) return dist;

        for (int neighbor : graph.getOrDefault(node, new ArrayList<>())) {
            if (!visited.contains(neighbor)) {
                visited.add(neighbor);
                queue.offer(new int[]{neighbor, dist + 1});
            }
        }
    }

    return -1; // tidak ditemukan
}
```

---

## DFS: Depth-First Search

### Konsep
Satu jalur dicek sampai habis/ujung, baru mundur (backtrack) dan cek jalur lain. Seperti masuk labirin dan selalu jalan lurus sampai mentok.

### Algoritma
1. Mulai dari node awal
2. Tandai sebagai visited
3. Kunjungi satu tetangga, rekursi
4. Setelah selesai, backtrack ke node sebelumnya
5. Ulangi untuk tetangga lainnya

### Template DFS Rekursif (Graph)

```java
import java.util.*;

public class DFS {
    public void dfs(Map<Integer, List<Integer>> graph, int start) {
        Set<Integer> visited = new HashSet<>();
        helper(graph, start, visited);
    }

    private void helper(Map<Integer, List<Integer>> graph, int node, Set<Integer> visited) {
        if (visited.contains(node)) return;

        visited.add(node);
        System.out.println("Kunjungi: " + node);

        for (int neighbor : graph.getOrDefault(node, new ArrayList<>())) {
            helper(graph, neighbor, visited);
        }
    }
}
```

### Template DFS Rekursif (Grid)

```java
public class DFSGrid {
    private int[][] directions = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};

    public void dfsGrid(int[][] grid, int r, int c, boolean[][] visited) {
        int rows = grid.length;
        int cols = grid[0].length;

        if (r < 0 || r >= rows || c < 0 || c >= cols) return;
        if (visited[r][c] || grid[r][c] == 0) return;

        visited[r][c] = true;
        System.out.println("Kunjungi: " + r + "," + c);

        for (int[] dir : directions) {
            dfsGrid(grid, r + dir[0], c + dir[1], visited);
        }
    }
}
```

### Template DFS Iteratif (Stack)

```java
public void dfsIterative(Map<Integer, List<Integer>> graph, int start) {
    Stack<Integer> stack = new Stack<>();
    Set<Integer> visited = new HashSet<>();

    stack.push(start);

    while (!stack.isEmpty()) {
        int node = stack.pop();

        if (visited.contains(node)) continue;
        visited.add(node);

        System.out.println("Kunjungi: " + node);

        for (int neighbor : graph.getOrDefault(node, new ArrayList<>())) {
            if (!visited.contains(neighbor)) {
                stack.push(neighbor);
            }
        }
    }
}
```

---

## Komponen Struktur Data

### Queue (BFS)
| Komponen | Keterangan |
|---|---|
| `offer()` / `add()` | Masukkan elemen ke belakang |
| `poll()` / `remove()` | Ambil elemen dari depan |
| `peek()` | Lihat elemen depan tanpa mengambil |
| Karakteristik | FIFO (First In First Out) |

### Stack (DFS Iteratif)
| Komponen | Keterangan |
|---|---|
| `push()` | Masukkan elemen ke atas |
| `pop()` | Ambil elemen dari atas |
| `peek()` | Lihat elemen atas tanpa mengambil |
| Karakteristik | LIFO (Last In First Out) |

### Graph Representasi
| Representasi | Kapan Digunakan |
|---|---|
| Adjacency List `Map<Node, List<Node>>` | Graph sparse, umum di interview |
| Adjacency Matrix `boolean[][]` | Graph dense, node sedikit |
| Grid `int[][]` | Matrix 2D seperti peta |

### Tree Node
```java
class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;
    TreeNode(int x) { val = x; }
}
```

---

## BFS vs DFS: Kapan Pakai?

| Situasi | Pilih |
|---|---|
| Shortest path di graph unweighted | **BFS** |
| Level-order traversal tree | **BFS** |
| Jumlah island / connected components | BFS atau DFS |
| Mencari path / cycle | **DFS** |
| Topological sort | **DFS** atau Kahn's BFS |
| Backtracking / permutasi | **DFS** |
| Minimum moves pada grid | **BFS** |
| Cek apakah node terhubung | BFS atau DFS |
| Tree diameter | BFS dua kali |

---

## Pola Umum Soal

### BFS
- 200. Number of Islands
- 102. Binary Tree Level Order Traversal
- 127. Word Ladder
- 752. Open the Lock
- 1091. Shortest Path in Binary Matrix

### DFS
- 104. Maximum Depth of Binary Tree
- 200. Number of Islands
- 79. Word Search
- 695. Max Area of Island
- 207. Course Schedule (cycle detection)

---

## Kompleksitas

| Algoritma | Time | Space |
|---|---|---|
| BFS | O(V + E) | O(V) |
| DFS Rekursif | O(V + E) | O(V) untuk recursion stack |
| DFS Iteratif | O(V + E) | O(V) untuk stack |

`V` = jumlah vertex/node, `E` = jumlah edge/sisi

---

## Kesalahan Umum

1. **Lupa mark visited sebelum offer/push** → node masuk queue/stack berkali-kali
2. **Mark visited saat pop, bukan saat offer** → duplikat processing
3. **Boundary check grid kelupaan** → ArrayIndexOutOfBounds
4. **DFS rekursif terlalu dalam** → StackOverflow untuk graph besar
5. **BFS untuk shortest path tapi edge weighted** → harus Dijkstra

---

## Template Ringkas

### BFS
```java
Queue<T> q = new LinkedList<>();
Set<T> visited = new HashSet<>();
q.offer(start);
visited.add(start);

while (!q.isEmpty()) {
    T node = q.poll();
    process(node);
    for (T neighbor : getNeighbors(node)) {
        if (!visited.contains(neighbor)) {
            visited.add(neighbor);
            q.offer(neighbor);
        }
    }
}
```

### DFS Rekursif
```java
void dfs(T node, Set<T> visited) {
    if (visited.contains(node)) return;
    visited.add(node);
    process(node);
    for (T neighbor : getNeighbors(node)) {
        dfs(neighbor, visited);
    }
}
```

### DFS Iteratif
```java
Stack<T> stack = new Stack<>();
Set<T> visited = new HashSet<>();
stack.push(start);

while (!stack.isEmpty()) {
    T node = stack.pop();
    if (visited.contains(node)) continue;
    visited.add(node);
    process(node);
    for (T neighbor : getNeighbors(node)) {
        if (!visited.contains(neighbor)) {
            stack.push(neighbor);
        }
    }
}
```
