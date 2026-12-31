#!/usr/bin/env bash
# Runs `pnpm build` on a commit in a clean checkout, without your uncommitted files.
# Usage: pnpm verify [commit]   (default HEAD)
set -euo pipefail
# Git exports GIT_DIR to hooks, which overrides the directory a git command runs in.
unset $(git rev-parse --local-env-vars)
sha=$(git rev-parse --verify "${1:-HEAD}^{commit}")
mkdir -p "$HOME/.cache/portfolio-verify"
dir=$(mktemp -d "$HOME/.cache/portfolio-verify/XXXXXX")
trap 'git worktree remove --force "$dir" >/dev/null 2>&1 || true' EXIT
git worktree add --quiet --detach "$dir" "$sha"
( cd "$dir" && pnpm install --frozen-lockfile --prefer-offline >install.log 2>&1 || { tail -20 install.log; exit 1; }
  pnpm build ) || { echo "verify: $(git log -1 --format='%h %s' "$sha") fails in a clean checkout. Commit the missing change, then push again." >&2; exit 1; }
echo "verify: $(git log -1 --format=%h "$sha") passes in a clean checkout."
