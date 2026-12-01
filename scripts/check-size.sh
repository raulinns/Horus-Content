#!/usr/bin/env bash
# List files over 100 MB that git would commit, and embedded repositories (dirs with .git).
# Usage: scripts/check-size.sh   (run from anywhere inside the repo; exit 1 if anything is listed)
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
limit=$((100 * 1024 * 1024)); bad=0
while IFS= read -r -d '' f; do
  [ -f "$f" ] || continue
  size=$(stat -c %s -- "$f")
  if [ "$size" -gt "$limit" ]; then printf 'TOO BIG  %s MB  %s\n' "$((size / 1024 / 1024))" "$f"; bad=1; fi
done < <({ git ls-files -z; git ls-files -z --others --exclude-standard; } | sort -zu)
while IFS= read -r -d '' d; do
  printf 'EMBEDDED REPO  %s\n' "${d%/}"; bad=1
done < <(git ls-files -z --others --exclude-standard | grep -zE '/$' || true)
exit $bad
