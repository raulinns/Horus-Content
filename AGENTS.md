# Horus-Content

Learning notes shown by Horus at horus.web.id. Write or revise notes with the `learning-workflow` skill; its contract is `references/horus-bundled-folder.md` in that skill.

- Push to `main` publishes: CI runs `scripts/check_horus_bundled_folder.py --all .`, then calls the Vercel deploy hook. Commit straight to `main`; no branch or pull request. `scripts/publish.sh "<message>" <paths>` does check, commit, push, and waits for CI.
- Every `.md` under `UTS/`, `UAS/`, `Others/`, `Praktikum/Catatan/`, `Tugas-Besar/Catatan/` becomes a Horus note. Keep work files in `<Course>/project/` (git-ignored).
- `.gitignore` is an allowlist. A new top-level file needs a `!/` line.
- Local preview: the `horus` entry in the Horus repository's `.claude/launch.json` (this folder is its `content/knowledge`).
