---
title: Adversarial Search
---

## Gambaran besar

Search pada materi sebelumnya mengasumsikan bahwa hanya agent yang mengubah state. Pada game, ada lawan yang tujuannya berlawanan, sehingga agent harus memperhitungkan respons lawan sebelum memilih langkah. Adversarial search memodelkan situasi ini untuk game yang deterministic, fully observable, dan turn-taking. Materi ini membahas formulasi game, algoritma minimax, alpha-beta pruning, dan perluasannya ke game besar serta multiplayer.

## Formulasi game search

Sebuah game search problem terdiri atas enam komponen: **initial state**, **Player(s)** yang menentukan giliran pada state $s$, **Actions(s)** yang menyatakan langkah legal, **Result(s,a)** yang menyatakan state hasil langkah, **Terminal-Test(s)** yang memeriksa akhir permainan, dan **Utility(s,p)** yang memberi nilai akhir bagi pemain $p$. Komponen tersebut membentuk game tree: node menyatakan state permainan, sedangkan edge menyatakan langkah.

Dua pemain diberi nama MAX dan MIN. MAX berusaha memaksimalkan utility-nya, sedangkan MIN berusaha meminimalkan utility MAX. Karena itu, kualitas sebuah langkah ditentukan oleh respons terbaik lawan, bukan hanya oleh kualitas state sesudahnya.

> [!example] Contoh
> Dari slide. Pada game tree tic-tac-toe, utility state terminal bagi MAX adalah $+1$ untuk menang, $0$ untuk seri, dan $-1$ untuk kalah.

## Minimax

Minimax mengasumsikan kedua pemain bermain optimal, lalu menghitung nilai setiap node secara rekursif:

$$
V(s)=\begin{cases}Utility(s), & s\text{ terminal}\\ \max_a V(Result(s,a)), & Player(s)=MAX\\ \min_a V(Result(s,a)), & Player(s)=MIN\end{cases}
$$

Untuk mengerjakan tree, hitung dari leaf ke root: node MIN mengambil nilai minimum anaknya, sedangkan node MAX mengambil nilai maksimum anaknya.

> [!example] Contoh
> Dari slide. Pada game tree 2-ply, node MIN $B$ memiliki leaf $3$, $12$, dan $8$, sehingga $V(B)=\min(3,12,8)=3$. Bila node MIN $C$ dan $D$ masing-masing bernilai $2$, root MAX bernilai $V(A)=\max(3,2,2)=3$, dan MAX memilih langkah menuju $B$.

Minimax complete bila tree berhingga dan optimal terhadap lawan yang optimal. Dengan branching factor $b$ dan kedalaman maksimum $m$, kompleksitas waktunya $O(b^m)$, sedangkan eksplorasi depth-first membuat kompleksitas ruangnya $O(bm)$.

## Alpha-beta pruning

Kompleksitas $O(b^m)$ membuat minimax penuh tidak praktis. Alpha-beta pruning menghasilkan langkah yang sama dengan minimax, tetapi melewati branch yang tidak mungkin mengubah keputusan akhir. Algoritma ini menyimpan dua batas:

- $\alpha$ adalah nilai terbaik yang sudah dijamin bagi MAX; pada node MAX, $\alpha\leftarrow\max(\alpha,v)$.
- $\beta$ adalah nilai terbaik yang sudah dijamin bagi MIN; pada node MIN, $\beta\leftarrow\min(\beta,v)$.
- Branch yang tersisa dipangkas ketika $\alpha\geq\beta$.

Untuk mengerjakan soal, telusuri tree secara depth-first dari kiri, tulis perubahan $\alpha$ dan $\beta$ pada setiap node, lalu pangkas branch tepat saat kondisi $\alpha\geq\beta$ terpenuhi.

> [!warning] Miskonsepsi umum
> Disusun penulis. Pruning tidak mengubah nilai root maupun langkah yang dipilih. Urutan langkah (move ordering) hanya memengaruhi banyaknya cutoff; pada kasus terburuk, kompleksitasnya tetap seorde dengan minimax.

## Game besar dan multiplayer

Pada catur, branching factor rata-rata sekitar 35 dan satu permainan sering mencapai 50 langkah per pemain, sehingga $m\approx100$. Banyaknya state tumbuh eksponensial terhadap kedalaman, sehingga solusi eksak tidak mungkin dihitung. Karena itu, pencarian pada game besar dihentikan pada kedalaman tertentu (*cutoff*), dan leaf dinilai dengan *evaluation function* sebagai pengganti utility terminal.

Minimax juga dapat diperluas ke game dengan lebih dari dua pemain. Utility tidak lagi berupa satu bilangan, melainkan vektor yang memuat nilai bagi setiap pemain, dan setiap pemain memilih langkah yang memaksimalkan komponen miliknya pada vektor tersebut.
