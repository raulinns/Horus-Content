# Formulasi CSP dan Constraint Graph

CSP terdiri dari variabel $X_i$, domain $D_i$, dan constraint yang menentukan kombinasi nilai yang diizinkan. Solusi adalah complete assignment yang consistent. Dengan $n$ variabel dan domain berukuran $d$, ruang assignment mentah berukuran $O(d^n)$.

Pada map coloring, region menjadi variabel, domain `{red, green, blue}`, dan region bertetangga harus berbeda warna. Binary CSP dapat divisualisasikan sebagai constraint graph; node = variabel dan edge = binary constraint. Constraint tiga variabel atau lebih dapat dipandang sebagai hypergraph.

## Keterkaitan

- [[Catatan/02-Jenis-Constraint-dan-Domain|Jenis constraint dan domain]]
- [[Catatan/03-Consistency|Constraint propagation dan consistency]]
