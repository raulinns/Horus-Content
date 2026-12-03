---
title: Panduan
---

## Identitas mata kuliah

| Atribut | Keterangan |
| --- | --- |
| Kode | IF3140 |
| Mata kuliah | Sistem Basis Data |
| Beban | 3 SKS |
| Semester | Semester I 2026/2027 |
| Dosen | Tricya Esterina Widagdo, S.T., M.Sc.; Latifa Dwiyanti, S.T., M.T., Ph.D.; Dr. Maya Nabila, S.Si., M.Si. |
| Ujian | UTS |

## Ringkasan

Catatan UTS membahas struktur DBMS, storage dan indeks, performance tuning, query processing dan optimization, transaksi, serta lock-based concurrency control. Urutan ini mengikuti alur satu pertanyaan besar, yaitu bagaimana data disimpan, diakses dengan cepat, lalu diubah oleh banyak transaksi secara aman.

## Outline

1. Introduction to Database System: DBMS, storage manager, query processor, transaction management, arsitektur aplikasi, pengguna dan DBA.
2. Storage and File Structure; Indexing: media dan page, organisasi record dan file, klasifikasi indeks, B+-tree, hash, bitmap.
3. Database Performance Tuning: workload, level tuning, RAID, denormalisasi, materialized view, indeks.
4. Query Processing, Optimization, dan SQL Tuning: selection, sort, join, equivalence, statistics, join order, sargability.
5. Transaction: ACID, schedule, conflict dan view serializability, recoverability, isolation phenomena.
6. Concurrency Control: Lock-Based Protocol: S/X lock, 2PL, deadlock, tree protocol, multiple granularity.

Cheat Sheet SQL PostgreSQL ada pada catatan Praktikum sebagai rujukan sintaks untuk UTS maupun UAS.

## Knowledge graph

![Hubungan prasyarat antarmateri pada folder ini](diagrams/knowledge-graph.svg)
