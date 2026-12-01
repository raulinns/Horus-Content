# Final package review v2 — impact-scoped

- Gate: final package review, recheck of final-review-v1 plus the new `bundel-hmif` material. Reviewer is independent and read-only.
- Decision: **accepted_with_non_blocking_notes**. The packages remain draft.

## Checks

- **v1 findings 1–4 fixed:** `grep work/` finds nothing in either note, the triangular example is in place, the 9.77 added question is labelled, and `theme_support` is light only.
- **Callouts:** no new callout types. Only `:::note[Contoh]`, `:::warning[Miskonsepsi umum]` and the directive callouts appear.
- **Arithmetic in the new sections:** I recomputed every value against `oracle_uas-output.txt` and by hand. All are correct.
- **Table lookups in the new sections:** checked against the Walpole tables (PDF 756–766). All match.
  - Tabel A.3: Φ(1.77)=0.9616, Φ(0.88)=0.8106, Φ(0.44)=0.6700, Φ(1.37)=0.9147, Φ(−1.76)=0.0392, Φ(2.62)=0.9956, Φ(−0.37)=0.3557.
  - Tabel A.4: t.05(19)=1.729, t.025(19)=2.093, t.05(11)=1.796, t.05(25)=1.708, t.005(22)=2.819, t.025(11)=2.201, t.025(6)=2.447.
  - Tabel A.5: v=19 gives 8.907/32.852/38.582; v=14 gives 26.119/5.629; v=11 gives 21.920/3.816, and χ².10(11)=17.275.
  - Tabel A.6: the interpolated values 4.30 and 3.87.
  - Tabel A.7 (two-sided): γ=.05, 0.90, n=25 gives 2.208; γ=.01, 0.95, n=15 gives 3.507.
- **Interpretations and option claims:** each is consistent with its computation. I checked 2021/22 DS no. 3 → E, the 2020/21 statement "batas atas t = 2.093" being false, the σ1/σ2 square-root trap, and 1024.4 → 1025 under the book's round-up rule. The option letters for 2020/21 no. 6, 16 and 17 come from the text export, which is not on disk, so I could not check them against the papers.
- **Fidelity against the exam images:** 2425_0 (UAS 2024/25 no. 1 and 2) matches. In g4 (UAS 2016/17), no. 1, 2 and 3 match.

## Findings (non-blocking)

1. **Two different items presented as one.** estimasi `### UAS 2024/2025 no. 2 dan UAS 2016/2017 no. 4 (= Walpole 9.57–9.58)`. In g4, UAS 2016/17 no. 4 is about "2/3 dari 1600 perusahaan menerapkan e-government". It has parts (a) and (b) only, with no part (c), and is not the shuttle-programme context. Fix: say that 2016/17 no. 4 uses a different context with the same numbers, and that only (a) and (b) apply to it.
2. **Prediction-interval rounding mismatch.** estimasi UAS 2017/2018 no. 3(c) gives the prediction interval as (0.9187, 1.0924). Studi Kasus 9.1 in the same note gives (0.9186, 1.0926), which are the book values. The difference comes from intermediate rounding. Fix: use the book values or add a rounding note.
3. **Context changed without saying so.** distribusi UAS 2016/2017 no. 1 is about clothing sizes ("ukuran pakaian anak"), not cherries. The distribution in the note is correct. Fix: add "(konteks ukuran pakaian)" so readers don't assume it is the cherry problem.
4. **Unverified claims about exam attachments (verification gap).** The truncated-attachment paragraph in distribusi (after the z-critical table) says which table pages were attached in 2017/18, 2018/19 and 2024/25. I did not check this against the attachment images. Also, 2425_0 states "Boleh Kalkulator+1 lembar cheat sheet", and g4 states "Buka Catatan 1 lembar". The note could say that a cheat sheet was allowed in those years. Optional.
5. **Option letters not checkable.** The option-letter claims for the text-only items (2020/21 no. 6, 16, 17; 2021/22 multiple-choice) rest on the text export, which is not on disk. They are internally consistent but unchecked against the original papers.
6. **Possible third A.7 misprint (new observation, not a finding against the notes).** Tabel A.7 row n=25, one-sided, γ=0.01, 1−α=0.99 reads 3.001, which looks low next to 2.633 at 0.95. The notes don't use this cell. The dossier could record it as a possible misprint.
