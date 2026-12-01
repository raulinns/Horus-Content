# Minimax

Minimax mengasumsikan kedua pemain rasional dan memilih langkah optimal.

$$V(s)=\begin{cases}Utility(s),&s\text{ terminal}\\\max_a V(Result(s,a)),&Player(s)=MAX\\\min_a V(Result(s,a)),&Player(s)=MIN\end{cases}$$

Kerjakan tree dari leaf ke root: node MIN mengambil minimum, node MAX mengambil maksimum. Minimax complete pada finite tree dan optimal terhadap lawan optimal. Dengan branching factor $b$ dan kedalaman $m$, waktu $O(b^m)$; depth-first search memakai ruang linear terhadap kedalaman.
