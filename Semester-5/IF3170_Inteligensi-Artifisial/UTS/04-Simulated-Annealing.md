# Simulated Annealing

Simulated annealing memilih random neighbor dan kadang menerima langkah buruk. Hitung:

$$\Delta E=value(next)-value(current)$$

Jika $\Delta E>0$, terima. Jika $\Delta E<0$, terima dengan probabilitas:

$$P=e^{\Delta E/T}$$

Temperatur $T$ tinggi memungkinkan eksplorasi luas dan keluar dari local maximum. Saat $T\rightarrow0$, perilaku mendekati stochastic hill-climbing. Cooling terlalu cepat meningkatkan risiko terjebak; cooling lambat meningkatkan biaya waktu.
