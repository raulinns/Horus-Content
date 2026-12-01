# Tipe Agent Program

- **Simple reflex**: aturan condition–action berdasarkan percept saat ini.
- **Model-based reflex**: percept ditambah internal state dan model environment.
- **Goal-based**: memilih action berdasarkan konsekuensi terhadap goal; biasanya memakai search atau planning.
- **Utility-based**: membandingkan outcome dengan utility, termasuk saat beberapa goal mungkin dicapai.
- **Learning agent**: memperbaiki performa lewat pengalaman dan feedback.

Learning agent memiliki performance element (memilih action), critic (feedback), learning element (perbaikan), dan problem generator (pengalaman informatif). Table-lookup agent tidak praktis karena tabel sangat besar dan tidak otonom.
