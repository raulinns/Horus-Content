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
| Ujian | UAS |

## Ringkasan

Catatan UAS mencakup materi kuliah setelah UTS. Bagian pertama melanjutkan concurrency control dengan protokol berbasis timestamp, validasi, multiversion, dan snapshot isolation, termasuk operasi insert/delete dan weak levels of consistency, lalu membahas recovery system. Bagian kedua membahas database system architecture, data integration and interoperability, serta data management dan data governance. Materi Database Security tetap disimpan, tetapi tidak masuk ke dalam UAS 2026/2027. Materi ini mengandaikan konsep transaksi dan lock-based protocol dari catatan UTS.

## Outline

1. Timestamp-Based dan Validation-Based Protocol: timestamp ordering, Thomas' Write Rule, validation test.
2. Multiversion, Snapshot Isolation, dan Phantom: MVTO, MV2PL, snapshot isolation, write skew, phantom, isolation level.
3. Recovery System: kegagalan, log, undo dan redo, checkpoint, WAL, shadow paging, remote backup.
4. Database Security (di luar cakupan UAS): DAC, MAC, RBAC, grant dan revoke, authorization-grant graph, encryption, application security.
5. Database System Architecture: centralized, client-server, transaction dan data server, parallel system, speedup dan scaleup, distributed system.
6. Data Integration and Interoperability: ETL, ELT, mapping, latency, CDC, interaction model, konsep arsitektur DII.
7. Data Management dan Data Governance: prinsip data management, DAMA-DMBOK, operating model, data steward, maturity model, etika data.

Cheat Sheet SQL PostgreSQL ada pada catatan Praktikum sebagai rujukan sintaks untuk UTS maupun UAS.

## Knowledge graph

![Hubungan prasyarat antarmateri pada folder ini](diagrams/knowledge-graph.svg)
