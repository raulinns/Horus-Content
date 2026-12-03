---
title: Panduan IF3170
---

## Identitas mata kuliah

| Atribut | Keterangan |
| --- | --- |
| Kode | IF3170 |
| Mata kuliah | Inteligensi Artifisial |
| Beban | 4 SKS |
| Semester | I 2026/2027 |
| Dosen | |

## Ringkasan

Materi ini membahas representasi decision tree, proses Decision Tree Learning (DTL) beserta isu-isunya, klasifikasi dengan k-Nearest Neighbor (kNN), Linear Regression, Logistic Regression, Support Vector Machine, dan Naive Bayes, serta cara mengukur kinerja model. Semuanya menjawab satu masalah yang sama, yaitu memprediksi nilai atau label data baru dari contoh yang sudah diketahui. Bagian clustering melengkapinya dengan unsupervised learning, yaitu menemukan kelompok pada data tanpa label.

## Outline

1. Decision Tree: klasifikasi, tipe attribute, representasi decision tree, serta kapan DTL dipakai.
2. Decision Tree Learning: ID3, entropy, information gain, overfitting, pruning, continuous attribute, missing value, gain ratio, dan attribute berbiaya.
3. kNN: kemiripan, distance, majority vote, serta pemilihan hyperparameter.
4. Linear Regression dan Logistic Regression: least squares, ukuran evaluasi, discriminant function, logistic function, serta training dengan stochastic gradient ascent.
5. Support Vector Machine: margin maksimum, support vector, bentuk dual, slack variable, kernel, dan multi-class.
6. Pengukuran Kinerja Model: skema validasi, metrik klasifikasi dan regresi, ROC-AUC, data tidak seimbang, dan uji McNemar.
7. Bayesian Network dan Naive Bayes: independensi, struktur dan inferensi Bayesian network, d-separation, serta Naive Bayes.
8. Clustering: dasar clustering, partitional (K-Means, K-Modes, K-Medoids, MST), density-based (DBSCAN), hierarchical (linkage dan dendrogram), serta evaluasi cluster.

## Knowledge graph

![Hubungan konsep klasifikasi, pohon keputusan, DTL, dan kNN](diagrams/03-knowledge-graph.svg)

## Cakupan UAS 2026/2027

UAS dilaksanakan pada Senin, 7 Desember 2026 pukul 09.15. Ujian bersifat tutup buku dan tutup catatan, memperbolehkan alat tulis serta kalkulator, dan melarang smart watch. Lembar soal sekaligus menjadi lembar jawaban dan terdiri atas tiga bagian.

| Materi ujian | Bagian catatan yang dipelajari |
| --- | --- |
| Isu Decision Tree Learning | Decision Tree Learning, mulai dari Isu dalam DTL |
| Linear dan Logistic Regression | Linear Regression dan Logistic Regression |
| Support Vector Machine | Support Vector Machine |
| Bayesian Network dan Naive Bayes | Bayesian Network dan Naive Bayes |
| Clustering | K-Means (termasuk squared error), DBSCAN, dan Evaluasi cluster |
| Pengukuran Kinerja | Pengukuran Kinerja Model |

Bagian di luar daftar tersebut diberi penanda pada materi. ID3, entropy, dan information gain tetap perlu dipahami sebagai prasyarat isu Decision Tree Learning.
