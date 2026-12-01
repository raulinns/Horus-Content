# Plan review v2 — UAS IF2120 (impact-scoped re-review)

- Gate: plan review gate. Reviewed: plan v2 (`work/plan.md`), both `graph.json`, `work/evidence/source-dossier.md` and `work/evidence/oracle-output.txt` as on disk on 2026-11-07. Scope: the fixes for plan-review-v1 and anything those fixes affect.
- Decision: **accepted_with_non_blocking_notes**

## Recheck results

- **Mechanical** (stdlib JSON script, re-run): both graphs have exact contract keys. All premise/conclusion references resolve. There are no cycles, and each `outline` equals the stable topological order. PASS.
- **B1 resolved.** `ec-pi-z: [e-x0-bebas, e-x0-normal] → e-pi-z` and `ec-pi-t: [e-x0-bebas, e-x0-normal, e-pivot-t] → e-pi-t`. The normal-population premise is explicit and says the central limit theorem does not apply. The premises are jointly sufficient and none is redundant: drop normality and the coverage fails, as shown by the exponential counterexample from v1.
- **B2 resolved.** The new propositions are correct against Walpole 9.2–9.11:
  - CI interpretation (e-tafsir-ci) and α/2 table use (e-alpha-tabel);
  - tolerance limits (e-tol: 1−α proportion with 100(1−γ)% confidence);
  - two-mean CIs with σ known (z), pooled (s_p², v = n1+n2−2) and Satterthwaite (v rounded down);
  - paired CI (n = number of pairs);
  - p1−p2 CI and the decision map.
  
  Chains `ec-ci-pooled`, `ec-ci-satt`, `ec-ci-pasang` and `ec-ci-p12` are valid. Only `penaksiran-titik-interval` still has no proposition (see N1).
- **N1–N5 from v1 addressed:**
  - `c-t-rataan` now includes `p-xbar-normal-eksak`.
  - §6: Type 1 is marked unavailable, the paraphrases are Type 2-adapted with rubrics, and a rounding note is added.
  - D1 and D2 now include the X̄1−X̄2 branch, the A.6 columns = v1 / rows = v2 note with α limited to 0.05/0.01, the large-sample z case, and the A.7 inputs.
  - The dossier records the A.7 n = 20 misprint.
  - The oracle prints f0.01(14,11) ≈ 4.30 and f0.01(11,14) ≈ 3.87, matching Contoh 9.19.
  - The skewness/kurtosis outcome is added.
  - §10 criteria are now per concept. I spot-checked that Contoh 8.5 really uses the 30.5 adjustment, which supports the "koreksi data diskret" criterion.

## Non-blocking notes

1. `penaksiran-titik-interval` and `statistik-deskriptif-sampel` have no proposition. This is acceptable: their claims are definitional and the §10 criteria cover them. Optionally add one proposition each (estimator ↔ parameter pairing; s² with divisor n−1 and Theorem 8.1).
2. D1 and D2 still lack explicit observable diagram acceptance criteria (each node of the concept's decision table appears; each edge names its condition). The Diagram Maker should apply these.
3. `c-t-rataan` lists both `p-populasi-normal` and `p-xbar-normal-eksak`. The first is partly redundant but harmless, because it is still needed for `p-s2-chi`.
