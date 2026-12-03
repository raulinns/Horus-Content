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

Catatan UAS melanjutkan concurrency control dengan protokol berbasis timestamp, validasi, multiversion, dan snapshot isolation, lalu membahas recovery system dan database security. Materi ini mengandaikan konsep transaksi dan lock-based protocol dari catatan UTS.

## Outline

1. Timestamp-Based dan Validation-Based Protocol: timestamp ordering, Thomas' Write Rule, validation test.
2. Multiversion, Snapshot Isolation, dan Phantom: MVTO, MV2PL, snapshot isolation, write skew, phantom, isolation level.
3. Recovery System: kegagalan, log, undo dan redo, checkpoint, WAL, shadow paging, remote backup.
4. Database Security: DAC, MAC, RBAC, grant dan revoke, authorization-grant graph, encryption, application security.

Cheat Sheet SQL PostgreSQL ada pada catatan Praktikum sebagai rujukan sintaks untuk UTS maupun UAS.

## Knowledge graph

![Hubungan prasyarat antarmateri pada folder ini](diagrams/knowledge-graph.svg)
