---
title: Intelligent Agent
---

## Gambaran besar

Pendekatan *acting rationally* membutuhkan model yang konkret tentang sistem yang bertindak. Model itu adalah agent: entitas yang menerima percept dari environment melalui sensor dan memengaruhi environment melalui actuator. Materi ini membahas agent function, arti rasionalitas, cara merumuskan task environment dengan PEAS, sifat-sifat environment, jenis agent program, dan akhirnya tingkatan agent pada Wumpus World.

## Agent, percept, dan agent function

Agent menerima *percepts* dari environment melalui sensor dan memengaruhi environment melalui actuator. Seluruh riwayat percept yang pernah diterima disebut *percept sequence*. Perilaku agent dirumuskan oleh *agent function*, yaitu pemetaan dari setiap percept sequence ke sebuah action:

$$
f:P^*\rightarrow A
$$

*Agent function* adalah deskripsi matematis, sedangkan *agent program* adalah implementasi konkret fungsi tersebut yang berjalan pada arsitektur fisik agent.

> [!example] Contoh
> Dari slide. Pada vacuum-cleaner world, percept berupa lokasi agent dan status kotor lokasi tersebut. Action yang tersedia adalah `Left`, `Right`, `Suck`, dan `NoOp`; agent function sederhana memilih `Suck` bila lokasi kotor dan berpindah bila lokasi bersih.

## Rational agent dan limited rationality

Agent function dapat dipilih secara baik atau buruk, sehingga diperlukan ukuran. Rational agent memilih action yang diperkirakan memaksimalkan *performance measure* berdasarkan percept sequence, built-in knowledge, action yang tersedia, dan konsekuensi yang diperkirakan.

Rasionalitas bukan omniscience dan bukan jaminan sukses, karena agent tidak dapat mengetahui hasil sebenarnya sebelum bertindak. Untuk memilih action, *planning agent* membandingkan beberapa urutan action, mensimulasikan hasilnya, menilai utility-nya, lalu memilih yang terbaik. Karena waktu, informasi, dan komputasi terbatas, agent nyata menerapkan **limited rationality**, yaitu memilih yang terbaik di bawah keterbatasan tersebut.

## PEAS dan task environment

Sebelum agent dirancang, kebutuhan tugasnya dirumuskan sebagai task environment dengan kerangka PEAS:

- **Performance measure**: ukuran keberhasilan yang objektif.
- **Environment**: dunia tempat agent beroperasi.
- **Actuators**: sarana agent untuk melakukan action.
- **Sensors**: sarana agent untuk memperoleh percept.

> [!example] Contoh
> Dari slide. Untuk automated taxi, performance measure adalah aman, cepat, legal, nyaman, dan menguntungkan. Environment-nya jalan, kendaraan lain, pejalan kaki, dan penumpang. Actuator-nya kemudi, rem, gas, sein, dan klakson, sedangkan sensornya kamera, sonar, speedometer, GPS, dan odometer.

## Properti task environment

PEAS menjelaskan isi environment, sedangkan properti task environment menjelaskan sifatnya. Sifat inilah yang menentukan rancangan agent yang sesuai.

- **Fully atau partially observable**: sensor mengungkap state lengkap atau tidak.
- **Deterministic atau stochastic**: state dan action menentukan next state sepenuhnya atau tidak.
- **Episodic atau sequential**: keputusan saat ini memengaruhi keputusan berikutnya atau tidak.
- **Static atau dynamic**: environment berubah ketika agent sedang berpikir atau tidak. Environment **semidynamic** tidak berubah, tetapi skor agent berubah seiring waktu.
- **Discrete atau continuous**: state, waktu, percept, dan action bernilai terpisah atau kontinu.
- **Single-agent atau multiagent**: ada agent lain yang memengaruhi outcome atau tidak.
- **Known atau unknown**: hukum transisi environment diketahui agent atau tidak.

> [!warning] Miskonsepsi umum
> Disusun penulis. Contoh di kelas sering fully observable dan deterministic, tetapi dunia nyata umumnya partially observable, stochastic, sequential, dynamic, continuous, dan multiagent.

## Jenis agent program

Setelah task environment diketahui, agent program harus dipilih. Table-lookup agent, yang menyimpan action untuk setiap percept sequence, tidak praktis karena tabelnya sangat besar dan agent tidak otonom. Karena itu, slide membahas lima jenis agent program yang makin kaya:

- **Simple reflex agent** memakai aturan condition-action berdasarkan percept saat ini saja.
- **Model-based reflex agent** menambahkan internal state dan model environment, sehingga dapat bertindak pada environment yang partially observable.
- **Goal-based agent** memilih action berdasarkan konsekuensinya terhadap goal, biasanya dengan search atau planning.
- **Utility-based agent** membandingkan outcome dengan utility, termasuk ketika beberapa goal dapat dicapai dengan kualitas berbeda.
- **Learning agent** memperbaiki performa melalui pengalaman dan feedback.

Learning agent terdiri atas empat komponen: *performance element* yang memilih action, *critic* yang memberi feedback, *learning element* yang melakukan perbaikan, dan *problem generator* yang mengusulkan pengalaman baru yang informatif.

## Tingkatan agent pada Wumpus World

Slide menutup materi dengan tingkatan agent pada Wumpus World, yang menunjukkan makin kayanya sumber keputusan agent:

- **Problem-solving agent**: model state diketahui, dan agent mencari path dari initial state ke goal.
- **Knowledge-based agent**: agent memiliki premis dasar, dan percept baru diinferensikan menjadi fakta baru.
- **Learning agent**: model atau premis awal belum memadai, sehingga pola dipelajari dari pengalaman dan feedback.

Ketiganya bergerak dari model eksplisit, ke knowledge dan inferensi, lalu ke pembelajaran. Materi berikutnya membahas teknik search yang dipakai problem-solving agent ketika path tidak penting.
