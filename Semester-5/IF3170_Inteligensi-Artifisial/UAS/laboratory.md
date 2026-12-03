---
title: Laboratorium
---

Laboratorium berisi demo interaktif yang berjalan mandiri di browser tanpa koneksi internet. Demo untuk materi ujian menampilkan bagian Perhitungan manual berisi rumus, substitusi angka, dan hasil, sehingga hitungan tangan dapat dicocokkan langkah demi langkah.

| Nama file | Deskripsi singkat |
| --- | --- |
| [id3-entropy-gain.js](id3-entropy-gain.js) | Penelusuran pembangunan pohon ID3 node demi node pada data Play Tennis atau Dining out, dengan pilihan kriteria gain atau gain ratio. |
| [reduced-error-pruning.js](reduced-error-pruning.js) | Pemangkasan greedy pohon yang overfit dengan akurasi validation, contoh yang salah, dan perbandingan kandidat per langkah. |
| [threshold-continuous.js](threshold-continuous.js) | Pencarian threshold attribute continuous dengan substitusi entropy dan gain setiap kandidat. |
| [ukuran-pemilihan-attribute.js](ukuran-pemilihan-attribute.js) | Hitungan gain, SplitInfo, gain ratio, dan dua skor berbiaya untuk setiap attribute. |
| [missing-value.js](missing-value.js) | Tiga strategi missing value dengan hitungan entropy per cabang dan gain. |
| [knn-satu-dimensi.js](knn-satu-dimensi.js) | Demo kNN satu dimensi untuk membandingkan jarak, suara tetangga, dan prediksi. |
| [knn-simbolik.js](knn-simbolik.js) | Klasifikasi query pada data Play Tennis dengan distance jumlah feature yang berbeda. |
| [knn-numerik.js](knn-numerik.js) | kNN dua dimensi dengan titik data, query, jenis distance, dan k yang dapat diubah. |
| [linear-regression.js](linear-regression.js) | Least squares atau gradient descent dengan substitusi rumus, residual, MAE, MSE, RMSE, dan $R^2$. |
| [logistic-regression-sga.js](logistic-regression-sga.js) | Stochastic gradient ascent per contoh dengan hitungan z, p, setiap bobot, dan akurasi latih. |
| [svm.js](svm.js) | Sistem persamaan alpha dan bias dari support vector, bobot, margin, kernel polynomial, dan prediksi. |
| [evaluasi-klasifikasi.js](evaluasi-klasifikasi.js) | Confusion matrix, accuracy, precision, recall, F1, titik ROC, AUC trapesium, dan uji McNemar. |
| [bayesian-network.js](bayesian-network.js) | Inferensi Bayesian network dengan setiap suku perkalian CPT, marginalisasi, dan normalisasi. |
| [naive-bayes.js](naive-bayes.js) | Pecahan prior dan conditional probability Naive Bayes, dengan atau tanpa Laplace smoothing. |
| [kmeans.js](kmeans.js) | K-Means per iterasi dengan substitusi distance, centroid baru, dan square-error, hingga enam dimensi. |
| [kmedoids.js](kmedoids.js) | Uji satu penukaran medoid dengan distance Manhattan, total cost, dan penukaran terbaik. |
| [dbscan.js](dbscan.js) | Lingkungan Eps, jenis titik, dan pembentukan cluster dari koordinat atau matriks distance. |
| [agglomerative.js](agglomerative.js) | Penggabungan agglomerative langkah demi langkah dengan single, complete, atau average linkage. |
| [evaluasi-cluster.js](evaluasi-cluster.js) | WSS, BSS, silhouette, entropy, dan purity dengan substitusi per cluster. |

## Decision Tree Learning - ID3

> [!info] Cakupan UAS
> *Materi ini tidak masuk ke dalam UAS IF3170 Inteligensia Artifisial 2026/2027.* *Namun, ID3 tetap menjadi prasyarat untuk memahami isu Decision Tree Learning.*

Penelusuran pembangunan pohon ID3 node demi node pada data Play Tennis atau Dining out, dengan pilihan kriteria gain atau gain ratio.

[Buka demo Decision Tree Learning - ID3](id3-entropy-gain.js)

## Decision Tree Learning - Reduced-Error Pruning

Pemangkasan greedy pohon yang overfit dengan akurasi validation, contoh yang salah, dan perbandingan kandidat per langkah.

[Buka demo Decision Tree Learning - Reduced-Error Pruning](reduced-error-pruning.js)

## Decision Tree Learning - Threshold Attribute Continuous

Pencarian threshold attribute continuous dengan substitusi entropy dan gain setiap kandidat.

[Buka demo Decision Tree Learning - Threshold Attribute Continuous](threshold-continuous.js)

## Decision Tree Learning - Gain Ratio dan Biaya Attribute

Hitungan gain, SplitInfo, gain ratio, dan dua skor berbiaya untuk setiap attribute.

[Buka demo Decision Tree Learning - Gain Ratio dan Biaya Attribute](ukuran-pemilihan-attribute.js)

## Decision Tree Learning - Missing Value

Tiga strategi missing value dengan hitungan entropy per cabang dan gain.

[Buka demo Decision Tree Learning - Missing Value](missing-value.js)

## k-Nearest Neighbor - Distance Satu Dimensi

> [!info] Cakupan UAS
> *Materi ini tidak masuk ke dalam UAS IF3170 Inteligensia Artifisial 2026/2027.*

Demo kNN satu dimensi untuk membandingkan jarak, suara tetangga, dan prediksi.

[Buka demo k-Nearest Neighbor - Distance Satu Dimensi](knn-satu-dimensi.js)

## k-Nearest Neighbor - Feature Simbolik

> [!info] Cakupan UAS
> *Materi ini tidak masuk ke dalam UAS IF3170 Inteligensia Artifisial 2026/2027.*

Klasifikasi query pada data Play Tennis dengan distance jumlah feature yang berbeda.

[Buka demo k-Nearest Neighbor - Feature Simbolik](knn-simbolik.js)

## k-Nearest Neighbor - Feature Numeric

> [!info] Cakupan UAS
> *Materi ini tidak masuk ke dalam UAS IF3170 Inteligensia Artifisial 2026/2027.*

kNN dua dimensi dengan titik data, query, jenis distance, dan k yang dapat diubah.

[Buka demo k-Nearest Neighbor - Feature Numeric](knn-numerik.js)

## Linear Regression - Least Squares dan Gradient Descent

Least squares atau gradient descent dengan substitusi rumus, residual, MAE, MSE, RMSE, dan $R^2$.

[Buka demo Linear Regression - Least Squares dan Gradient Descent](linear-regression.js)

## Logistic Regression - Stochastic Gradient Ascent

Stochastic gradient ascent per contoh dengan hitungan z, p, setiap bobot, dan akurasi latih.

[Buka demo Logistic Regression - Stochastic Gradient Ascent](logistic-regression-sga.js)

## Support Vector Machine - Alpha, Bias, dan Prediksi

Sistem persamaan alpha dan bias dari support vector, bobot, margin, kernel polynomial, dan prediksi.

[Buka demo Support Vector Machine - Alpha, Bias, dan Prediksi](svm.js)

## Pengukuran Kinerja - Confusion Matrix, ROC AUC, dan McNemar

Confusion matrix, accuracy, precision, recall, F1, titik ROC, AUC trapesium, dan uji McNemar.

[Buka demo Pengukuran Kinerja - Confusion Matrix, ROC AUC, dan McNemar](evaluasi-klasifikasi.js)

## Bayesian Network - Inferensi dengan Enumerasi

Inferensi Bayesian network dengan setiap suku perkalian CPT, marginalisasi, dan normalisasi.

[Buka demo Bayesian Network - Inferensi dengan Enumerasi](bayesian-network.js)

## Naive Bayes - Klasifikasi dan Laplace Smoothing

Pecahan prior dan conditional probability Naive Bayes, dengan atau tanpa Laplace smoothing.

[Buka demo Naive Bayes - Klasifikasi dan Laplace Smoothing](naive-bayes.js)

## Clustering - K-Means

K-Means per iterasi dengan substitusi distance, centroid baru, dan square-error, hingga enam dimensi.

[Buka demo Clustering - K-Means](kmeans.js)

## Clustering - K-Medoids

> [!info] Cakupan UAS
> *Materi ini tidak masuk ke dalam UAS IF3170 Inteligensia Artifisial 2026/2027.*

Uji satu penukaran medoid dengan distance Manhattan, total cost, dan penukaran terbaik.

[Buka demo Clustering - K-Medoids](kmedoids.js)

## Clustering - DBSCAN

Lingkungan Eps, jenis titik, dan pembentukan cluster dari koordinat atau matriks distance.

[Buka demo Clustering - DBSCAN](dbscan.js)

## Clustering - Agglomerative

> [!info] Cakupan UAS
> *Materi ini tidak masuk ke dalam UAS IF3170 Inteligensia Artifisial 2026/2027.*

Penggabungan agglomerative langkah demi langkah dengan single, complete, atau average linkage.

[Buka demo Clustering - Agglomerative](agglomerative.js)

## Clustering - Evaluasi Cluster

WSS, BSS, silhouette, entropy, dan purity dengan substitusi per cluster.

[Buka demo Clustering - Evaluasi Cluster](evaluasi-cluster.js)
