# Konsep ilustrasi: lab paralelisme

## Gagasan inti
Satu meja demonstrasi laboratorium memperlihatkan token kerja sebagai benda yang diproses mesin. Mekanisme tiap model (overlap instruksi, fan-out data, beberapa worker, atau beberapa mesin) divisualkan dengan cara berbeda. Panel kedua memakai tugas sehari-hari untuk membedakan concurrent, parallel, dan distributed.

## Urutan visual
1. **ILP** — satu core dan satu alur program; beberapa instruksi independen menempati tahap pipeline yang berbeda pada saat bersamaan.
2. **DLP / SIMD** — satu instruksi mengendalikan beberapa lane yang melakukan operasi sama atas elemen data berbeda.
3. **TLP / multicore** — thread berbeda berjalan pada core berbeda, biasanya membagi bagian tugas; dapat menggunakan memori bersama.
4. **Distributed memory** — beberapa node mandiri, masing-masing punya memori privat, bertukar pesan melalui jaringan.
5. **Hybrid CPU + GPU** — host CPU mengatur, device GPU menjalankan banyak thread; data dipindahkan melintasi batas host-device.

Konkurensi, paralelisme, dan distribusi bukanlah tiga jenis setara: konkurensi adalah struktur/kemajuan tugas yang saling tumpang-tindih; paralelisme adalah eksekusi simultan; distribusi adalah penempatan komputasi pada mesin/node terpisah yang berkomunikasi. Distributed sering juga concurrent dan parallel.

## Inventaris visual (Hero, target 80–150 komponen)
- Base, kaki, sekrup, rel, pelat identitas, pengunci panel: 20.
- Ilustrasi ILP: core, register, 4 stage pipeline, instruksi, jalur dependensi: 18.
- Ilustrasi DLP: unit kontrol, fan-out, 4 lane, data input/output, masker lane: 18.
- Ilustrasi TLP: 4 core/worker, pembagi tugas, bank memori bersama, sinkronisasi: 20.
- Ilustrasi distributed: 3 node, memori privat, switch, packet/message, link: 22.
- Ilustrasi hybrid: host CPU, transfer, GPU lanes, buffer: 18.
- Tombol, meter beban komunikasi/overhead, dan detail pengikat: 10.
- **Target total: sekitar 126 bagian** (termasuk bangun komponen kecil); teks/garis skematik terpisah.

## Sistem bentuk
Isometri demonstrator komputasi di meja panjang, material arang/steel, aksen amber hanya untuk token kerja aktif. Diagram pembanding di bawahnya memakai tugas “memanggang pesanan”: baris adalah tahap, beberapa piring adalah data, beberapa juru masak adalah worker, dapur terpisah terhubung kurir/jaringan. Bentuk dan jalur menjelaskan konsep walau tanpa warna.
