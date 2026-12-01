# Backtracking Search dan Heuristik

Backtracking melakukan DFS pada partial assignment. Karena assignment bersifat komutatif, tiap level hanya memilih satu variabel dan nilainya; tidak perlu mencoba semua urutan assignment.

```text
BACKTRACK(assignment):
  jika lengkap: return assignment
  X ← variabel unassigned
  untuk value yang konsisten:
    tambahkan X = value dan lanjutkan rekursif
    jika gagal, batalkan lalu coba value berikutnya
  return failure
```

Heuristik: **MRV/fail-first** memilih domain legal terkecil; **degree heuristic** memecahkan tie dengan variabel yang paling banyak membatasi variabel lain; **LCV** mencoba nilai yang paling sedikit menghapus domain tetangga.

## Keterkaitan

- [[Catatan/03-Consistency|Consistency]]
- [[Catatan/05-Forward-Checking-MAC|Forward checking dan MAC]]
