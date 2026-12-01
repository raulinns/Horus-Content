# Formulasi Game Search

Adversarial search memodelkan agent dengan tujuan berlawanan pada game deterministic, fully observable, dan turn-taking.

Komponen game: **Initial state**, **Player(s)**, **Actions(s)**, **Result(s,a)**, **Terminal-Test(s)**, dan **Utility(s,p)**. Node game tree adalah state, sedangkan edge adalah move. Pada tic-tac-toe, utility terminal dapat berupa $+1$ menang, $0$ seri, dan $-1$ kalah.

MAX memaksimalkan utility-nya; MIN berusaha meminimalkan utility MAX. Model ini memperhitungkan respons lawan, bukan hanya kualitas state saat ini.
