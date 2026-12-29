#!/usr/bin/env bash
# Publish notes to horus.web.id: check, commit only the given paths to main, push, wait for CI and deploy, check production.
# Usage: scripts/publish.sh "docs(if3170): tambah materi clustering" Semester-5/IF3170_Inteligensi-Artifisial/UAS [more paths]
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
[ $# -ge 2 ] || { sed -n 3p "$0"; exit 2; }
message=$1; shift
[ "$(git branch --show-current)" = main ] || { echo "publish: switch to main first" >&2; exit 1; }

python3 scripts/check_horus_bundled_folder.py --all . | grep -v '^ok' || true
python3 scripts/check_horus_bundled_folder.py --all . >/dev/null || { echo "publish: checker failed; nothing committed" >&2; exit 1; }
scripts/check-size.sh

git add -A -- "$@"
if ! git diff --cached --quiet -- "$@"; then
  git commit -q -m "$message" -- "$@"   # only these paths, even if other work is staged
elif [ "$(git rev-list --count origin/main..HEAD)" -eq 0 ]; then
  echo "publish: no changes in $*"; exit 0
else
  echo "publish: no new changes in $*; pushing the commits that an earlier run left behind"
fi
git pull -q --rebase --autostash origin main
git push -q origin main
sha=$(git rev-parse HEAD)
echo "publish: pushed $(git log --oneline -1)"

if command -v gh >/dev/null; then
  run=""
  for _ in $(seq 1 20); do
    run=$(gh run list --commit "$sha" -L 1 --json databaseId -q '.[0].databaseId' 2>/dev/null || true)
    [ -n "$run" ] && break
    sleep 3
  done
  if [ -n "$run" ]; then
    gh run watch "$run" --exit-status >/dev/null && echo "publish: CI and deploy hook passed" || { echo "publish: CI failed, see: gh run view $run --log-failed" >&2; exit 1; }
  else
    echo "publish: no CI run found for $sha; check GitHub Actions" >&2
  fi
fi

# Vercel builds for a few minutes after the hook, so the site may still serve the old content.
if curl -fsS -m 10 https://horus.web.id/content/manifest.json -o /dev/null 2>/dev/null; then
  echo "publish: horus.web.id is up; the new build is live in a few minutes, then open the changed note to confirm"
else
  echo "publish: horus.web.id not reachable from here; confirm the note in a browser" >&2
fi
