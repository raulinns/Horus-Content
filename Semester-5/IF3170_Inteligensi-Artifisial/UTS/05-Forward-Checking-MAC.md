# Forward Checking dan MAC

**Forward checking** memperbarui legal values variabel unassigned yang bertetangga setelah assignment. Domain kosong memicu backtrack; propagasi hanya berasal dari variabel yang baru di-assign.

**Maintaining Arc Consistency (MAC)** memeriksa kembali arc terdampak dan mengulanginya sampai stabil. Jika $D_X$ kehilangan nilai, arc dari neighbor menuju $X$ diperiksa lagi. MAC mendeteksi kegagalan lebih awal daripada forward checking, tetapi biaya inferensinya lebih besar.

## Keterkaitan

- [[Catatan/04-Backtracking|Backtracking search]]
- [[Catatan/03-Consistency|Arc consistency]]
