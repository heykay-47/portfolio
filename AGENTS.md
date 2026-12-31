# Working in this repo

- `pnpm build` is the only check. It runs the static export, the type check, the linter and the tests.
- `pnpm verify [commit]` runs `pnpm build` on a commit in a clean checkout. The pre-push hook runs it on the tip of each pushed branch. Do not skip it.
- Pushing to `main` deploys production. Work on a branch and open a PR. Never run `cf deploy` by hand: it ships files nobody has committed.
