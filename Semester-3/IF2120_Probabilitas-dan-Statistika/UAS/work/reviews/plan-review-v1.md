# Plan review v1 — UAS IF2120 (Distribusi Sampel, Estimasi)

- Gate: plan review gate (workflow.md §3)
- Reviewer: Package Reviewer, independent of Planner/Author (read-only)
- Reviewed artifacts (as on disk at review time, 2026-11-06): `work/plan.md` (99 lines), `work/evidence/source-dossier.md`, `work/evidence/oracle-output.txt`, `distribusi-sampel/graph.json`, `estimasi-parameter-populasi/graph.json`. No hashes were supplied; recheck must compare against these files.
- Decision: **rejected** (2 blocking findings). Everything else is close to acceptable; fixes are small.

## Mechanical checks reproduced

Python script (stdlib json) over both graphs:
- Root fields exactly `schema_version, entry_concept_id, groups, concepts, propositions, chains, outline`; concept keys exactly `id,title,group_id,parent,prerequisites,heading_id,source_refs,outcome`; proposition keys `id,text,concept_id,source_refs`; chain keys `id,premises,conclusion,source_refs`. PASS (no aliases).
- All parent/prerequisite/group/concept_id/premise/conclusion references resolve. PASS.
- No prerequisite cycles; each outline equals the stable topological order (first concept in array order whose parent and prerequisites are placed), each concept exactly once; entry concept exists and is ready first. PASS for both.
- Propositions not used in any chain: distribusi `p-statistik-random, p-def-sampling, p-f-resiprokal, p-tabel-a3-kiri, p-tabel-kanan`; estimasi `e-pooled-sama`.
- Concepts with no proposition: distribusi `statistik-deskriptif-sampel`; estimasi `penaksiran-titik-interval, selang-kepercayaan, limit-toleransi, observasi-berpasangan, selisih-proporsi, peta-pemilihan-selang`.

## Source spot checks (Walpole PDF via pdftotext -layout)

- A.3 (PDF 756) left area P(Z ≤ z), rows z to 1 decimal, columns .00–.09: confirmed.
- A.4 (PDF 758) right-tail α, columns 0.40…0.025: confirmed. A.5 (PDF 760) right-tail α, 0.995…0.50, `0.0⁴393` notation: confirmed.
- A.6 (PDF 762) f0.05(v1,v2), columns = v1, rows = v2: confirmed.
- A.7 (PDF 766) two-/one-sided, γ = 0.05/0.01, 1−α = 0.90/0.95/0.99: confirmed; anomaly n=14 one-sided γ=0.01 0.95 "1.189" confirmed.
- Ex. 9.27 (PDF 303) is the CS 9.1 follow-up with 16 diameters; oracle n=16, x̄=1.0025, k(γ=0.01, 0.95, n=16)=3.421 consistent with A.7.
- Proportion condition np̂, nq̂ ≥ 5 (PDF 318): confirmed.
- Independent recalculation: f0.95(5,8)=1/f0.05(8,5)=1/4.82≈0.207; χ²0.975(9)=2.700; t0.005(28)=2.763; f0.01(11,9) interpolated between v1=10 (5.26) and 12 (5.11) = 5.185 (exact 5.178); f0.01(9,11)=4.63. Rasio-variansi CI formula `(s1²/s2²)/fα/2(v1,v2) < σ1²/σ2² < (s1²/s2²)·fα/2(v2,v1)` and χ² CI pairing (χ²α/2 → lower bound) are correct.

## Findings

### B1 (blocking) — chain `ec-pi` does not support its conclusion
- Artifact: `estimasi-parameter-populasi/graph.json`, chain `ec-pi`, propositions `e-pi`, `e-pivot-z`.
- Rule: content-package §7 (one chain = one valid argument; premises jointly sufficient).
- Evidence: `e-pi` concludes both the z form (σ known) and the t form `t(α/2) s sqrt(1+1/n)`. Premises are only `e-x0-bebas` and `e-pivot-z`. (a) Nothing supports the t form (needs T with v = n−1 and the normal-population assumption). (b) `e-pivot-z` allows "populasi normal ATAU n besar"; a prediction interval for a single new observation x0 requires a normal population (Walpole 9.6) — CLT on X̄ does not make x0 normal. Counterexample: exponential population, n = 100: X̄ ≈ normal, but x0 − x̄ is strongly skewed, so the z prediction interval does not have 1−α coverage.
- Minimum fix: split into `e-pi-z` and `e-pi-t`. Add premise proposition `e-populasi-normal-x0` ("x0 dan sampel berasal dari populasi normal yang sama"). Chains: `ec-pi-z: [e-x0-bebas, e-populasi-normal-x0] → e-pi-z` (σ known); `ec-pi-t: [e-x0-bebas, e-populasi-normal-x0, e-pivot-t] → e-pi-t`. Do not reuse `e-pivot-z` (its "n besar" alternative is wrong here).
- Recheck: read the chains; check that no premise allows a non-normal population.

### B2 (blocking) — important claims missing for six estimation concepts, including the conflict resolution
- Artifact: plan §7 ("Lihat proposisi pada graph.json"), `estimasi-parameter-populasi/graph.json`.
- Rule: workflow §3 plan gate item 8 (important claims and evidence); package-reviewer §4.
- Evidence: plan §7 says the important claims are the graph propositions, but `selang-kepercayaan`, `limit-toleransi`, `observasi-berpasangan`, `selisih-proporsi`, `penaksiran-titik-interval`, `peta-pemilihan-selang` have none. `selisih-rataan` has only the orphan `e-pooled-sama` and no CI claim for any of its three cases. The key claim that resolves Conflict 1 (what a 95% CI means vs a tolerance interval) is not stated anywhere as a proposition.
- Minimum fix: add at least these propositions with Walpole locators: (1) CI interpretation (Walpole pp. 268–269: about 100(1−α)% of intervals built from repeated samples contain the parameter; not "95% of the data"); (2) tolerance interval x̄ ± ks with 100(1−γ)% confidence of containing at least a proportion 1−α of the population, k from A.7 (pp. 280–282); (3) σ-known two-mean CI (z); pooled CI with `sp²` and v = n1+n2−2, plus chain `[e-pooled-sama] → e-ci-pooled`; Satterthwaite CI with v rounded **down**; (4) paired CI d̄ ± tα/2 s_d/√n with v = n−1 and why pairs are not independent samples; (5) p1−p2 CI with z; (6) the decision rule in `peta-pemilihan-selang` and point estimator ↔ parameter pairing. Add chains where a claim depends on more than one premise. Optional: one proposition for `statistik-deskriptif-sampel` (e.g., divisor n−1 / quick formula Thm 8.1).
- Recheck: rerun the "concepts without propositions" check; each listed claim has a book locator.

### N1 (non-blocking) — `c-t-rataan` skips the Z step
`distribusi-sampel/graph.json`: premises `p-populasi-normal, p-s2-chi, p-xbar-s2-bebas, p-def-t`. The Z = (X̄−μ)/(σ/√n) ~ N(0,1) step (`p-xbar-normal-eksak`) is implicit. Fix: replace or add `p-xbar-normal-eksak` in the premises so the chain shows Z and V = (n−1)S²/σ² → T. Similarly `c-t-dari-z-chi` and `c-f-dari-chi` are single-premise restatements of Thm 8.5/8.6. That is allowed, but the premise text should say "Z ~ N(0,1), V ~ χ²(v), bebas" (it already does for t) so that it does not read as a definition.

### N2 (non-blocking) — exercise labels are internally inconsistent
Plan §6 lists the paraphrased Walpole exercises under "Type 1 (source-original)" and then says they are treated as Type 2-adapted. Fix: put them under Type 2-adapted ("parafrase dari Walpole Latihan X, data dan permintaan dipertahankan; yang berubah: kalimat/bahasa"). Mark Type 1 as `unavailable (copyright: verbatim not reproduced)` or as "number + locator only, the reader opens the book". Add a short rubric for each Type 2 item (content-quality §Type 2 requires one). Paraphrase is copyright-safe in approach; keep the data, not the prose.

### N3 (non-blocking) — diagram briefs need small semantic completions
- D1: add the X̄1 − X̄2 branch (Z, A.3), because `peta-pemilihan-tabel` depends on `selisih-dua-rataan-sampel`. On the A.6 node, state "kolom = v1 (pembilang), baris = v2 (penyebut); hanya α = 0.05, 0.01; ekor kiri via 1/fα(v2,v1)". On A.4/A.5, state "α = luas kanan; untuk ekor kiri t pakai −tα, untuk χ² pakai kolom 1−α". The current left/right conventions (A.3 left; A.4–A.6 right) are correct.
- D2: add the large-sample μ case (σ unknown, n ≥ 30 → z with s, Contoh 9.6). On the A.7 node, state its inputs (dua sisi/satu sisi, γ, 1−α, n). On the paired branch, state v = n−1 where n = number of pairs. On the Satterthwaite branch, state "bulatkan v ke bawah".
- Both briefs: add observable acceptance criteria (every node in the concept's decision table appears; every edge label names the condition).

### N4 (non-blocking) — evidence gaps in dossier/oracle
- A.7 has a second anomaly the dossier misses: n = 20, one-sided, γ = 0.01, 1−α = 0.99 prints "1.832" (non-monotone; neighbours ≈ 3.89/3.96, so it is likely 3.832). Record it with the n = 14 one and do not use either value without a note.
- `oracle-output.txt` last line `interp f.01(14,11): 12-> 15->` printed no values. Fix the print so it shows A.6 row v2 = 11 at v1 = 12 (4.40) and 15 (4.25) → 4.30, and likewise f0.01(11,14).
- Ex 9.18: oracle upper limit 0.9541 vs book 0.953 (rounding of s² and the χ² entry). The solution text should state which rounding it uses.

### N5 (non-blocking) — coverage and acceptance-criteria precision
- Coverage map marks slide 07b skewness/kurtosis as covered, but the `statistik-deskriptif-sampel` outcome omits them. Add "mengenali ukuran kemiringan/keruncingan (definisi)" to the outcome.
- Plan §10 gives one generic criterion for all concepts. Make it concept-specific by naming, per concept, the verified worked example to include (e.g. distribusi-f: f0.05(6,10)=3.22 and f0.95(6,10)=0.246; rasio-variansi: Contoh 9.19 with interpolation; limit-toleransi: Contoh 9.9 k = 2.14), so that the final review can test it.

## Items checked and found acceptable
Scope (8.1–8.7, 9.1–9.13) is covered by both graphs and the coverage map. Exclusions (8.8, 9.14 MLE) are justified. The terminology registry is consistent with the book (v, right-tail indices, γ/1−α for tolerance). Pareto ranks emphasis only and drops no concept. Conflicts 1–6 are disclosed, resolved toward the book, and shown as "Miskonsepsi umum" with attribution. Demo `not_applicable` has a rationale. Assumptions and gaps (inaccessible gdoc-2, image-only PR 4, schedule from the previous academic year) are disclosed. The oracle values I checked match the book examples.
