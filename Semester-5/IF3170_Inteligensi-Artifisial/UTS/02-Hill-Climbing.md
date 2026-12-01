# Hill-Climbing dan 8-Queens

Hill-climbing memilih neighbor dengan value lebih tinggi (atau cost lebih rendah) hingga tidak ada perbaikan.

```text
current ← initial state
loop:
  next ← neighbor terbaik dari current
  if value(next) ≤ value(current): return current
  current ← next
```

Pada 8-Queens, state berisi satu queen per kolom. Memindahkan queen ke tujuh baris lain pada salah satu dari delapan kolom menghasilkan $8\times7=56$ successor. Heuristic umum $h=-$jumlah pasangan queen yang saling menyerang; global maximum bernilai $0$.

## Keterkaitan

- [[Catatan/03-Hill-Climbing-Failures|Kegagalan dan varian hill-climbing]]
