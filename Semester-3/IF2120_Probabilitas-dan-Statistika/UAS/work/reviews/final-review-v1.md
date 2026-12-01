# Final package review v1 — UAS IF2120

- Gate: final package review. Reviewer: independent Package Reviewer (read-only).
- Reviewed bytes (sha256 prefix): distribusi-sampel/index.md 2e932a882c2a234b, graph.json a15c137f355e52c5, diagram.svg 0323ad2d591aa683; estimasi-parameter-populasi/index.md f0dfaed23c0b8700, graph.json b4027db59e9685e2, diagram.svg a286a7ecacc2b8f5. Basis: accepted plan v2.
- Decision: **accepted_with_non_blocking_notes**. The packages stay `status: draft` with human review required. Mobile and dark-theme rendering is a verification gap; it is neither accepted nor failed.

## Evidence reproduced

- I re-ran `check_package.py`: RESULT PASS. Every graph `heading_id` exists as an `{#id}` anchor. Callouts are only `:::note[Contoh]` (19 total) and `:::warning[Miskonsepsi umum]`. Every Contoh starts with a provenance phrase ("Dari Walpole …", "Dari slide …", or "Dibuat penulis").
- Tables (Walpole PDF 756–766), all checked lookups match:
  - **A.3:** 0.7995, 0.1056, 0.9938, 0.9082, 0.8508, and 0.9901 at z = 2.33.
  - **A.4:** v=24 at α 0.02/0.015 = 2.172/2.307; v=8 at 0.01/0.005 = 2.896/3.355; v=15 at 0.005 = 2.947; v=28 at 0.005 = 2.763. Other values cited in the notes (2.145, 2.977, 2.228, 1.711, 2.447, 2.756, 2.120, 2.093, 1.725, 2.048, 2.086, 1.318) agree with the table and the oracle.
  - **A.5:** 14.067/2.167 (v=7), 0.484/11.143 (v=4), 36.415/13.848/42.980 (v=24), 19.023/2.700 (v=9), 24.996/7.261 (v=15).
  - **A.6:** f.05(6,10)=3.22 and f.05(10,6)=4.06. For α=0.01: row 9, columns 10/12 = 5.26/5.11 → 5.185; row 11, columns 12/15 = 4.40/4.25 → 4.30; row 14, columns 10/12 = 3.94/3.80 → 3.87; f(9,11)=4.63. f.05(8,5)=4.82.
  - **A.7:** two-sided γ=.01, 0.95: n=9 gives 4.550 and n=16 gives 3.421; two-sided γ=.05, 0.90, n=30 gives 2.140; one-sided γ=.05, 0.90, n=10 gives 2.355. Both misprints (n=14 "1.189", n=20 "1.832") are confirmed and disclosed in the note.
- Recomputed independently:
  - Contoh 8.4–8.11, Studi Kasus 8.1–8.2, and the slide 07b examples (0.6898, 0.1401, 0.0040, s²=0.815, χ²=3.26).
  - Contoh 9.2–9.19 and Studi Kasus 9.1. Ex 9.18 sums: Σx = 461.2, Σx² = 21,273.12.
  - All twelve exercise solutions.
  
  Every final result is correct to the stated rounding.
- Exercise texts compared with Walpole 8.23, 8.25, 8.31, 9.27, 9.41, 9.42/9.77, 9.49, 9.53 and 9.71: the data and demands are preserved, and the wording is paraphrased (copyright-safe).
- Conflicts checked at source:
  - Slide 08 hlm. 13 ("95% dari seluruh data") is shown as a misconception, with a correct replacement.
  - Slide 07b hlm. 13 (normality inferred from rataan = median = modus) is shown as a misconception.
  - The skewness and kurtosis formulas match slide 07b hlm. 9.
  - The Walpole typos in Contoh 8.5 and 9.19 are disclosed.
- Diagrams: I rendered both SVGs at desktop width (rsvg-convert, light). No clipping or overlap. Labels match the briefs and the tables in the notes: A.3 left, A.4–A.6 right, A.6 columns = v1 and rows = v2 with α 0.05/0.01 only, the X̄1−X̄2 branch, the large-sample z case, A.7 inputs, Satterthwaite rounded down, ratio interval limited to 90%/98%. The 13 rows of D2 match the 13 rows of the decision table in the note.

## Findings (all non-blocking)

1. **Working evidence path inside distributed notes.** Location: distribusi-sampel/index.md line 331 and estimasi-parameter-populasi/index.md line 416 ("`work/evidence/oracle.py`"). Rule: no working evidence in distribution. Fix: replace with "dihitung ulang secara independen (scipy) dan dicocokkan dengan nilai tabel". Recheck: grep for `work/`.
2. **Adaptation not disclosed for one exercise.** Location: estimasi Latihan 5 (Walpole 9.77). The question "Apakah asumsi variansi sama pada Latihan 9.42 dibenarkan?" is not in 9.77, which asks only for the 98% CI for σ1/σ2. Type 2 must state what changed. Fix: add "(pertanyaan kedua ditambahkan penulis)" to the heading or the stem.
3. **Inaccurate example in a misconception callout.** Location: distribusi-sampel/index.md line 79, "misalnya seragam atau distribusi $t$". A uniform distribution has no single mode, so it does not satisfy "rataan = median = modus" as an example of a symmetric unimodal distribution. Fix: replace "seragam" with another symmetric unimodal non-normal distribution (for example "distribusi segitiga simetris atau distribusi $t$").
4. **Render verification gap.** Both `diagram.json` declare `theme_support: [light, dark]`, but the SVGs rely on consumer CSS variables with light fallbacks, and dark and mobile renders were not inspected (`render_verified: false` is honest). The viewBox is 1180 wide, so at about 360 px phone width the 12–14 px text scales to about 4 px. Also, χ inside the monospace class rendered as an x-like glyph in my render ("x²"). Fix before any claim of render support: verify dark and mobile in a consumer, or declare only `light` until verified. Use a font with a real χ glyph (or the `.t` class) for χ². Consider stacking rows or allowing horizontal scroll on mobile.
5. **(Carried over, accepted at plan gate)** `penaksiran-titik-interval` and `statistik-deskriptif-sampel` have no propositions. They are covered by prose. No action required.

## Not verified / limitations

- Mobile and dark rendering, and graph-directive rendering in any consumer.
- I did not reopen `references.json` hashes beyond the first entries. I did not re-read every slide locator; slide page numbers were sampled (07b hlm. 9 and 13, 08 hlm. 13).
- Learning effectiveness is not inferred.
