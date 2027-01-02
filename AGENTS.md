# Working in this repo

- `pnpm build` is the only check. It runs the static export, the type check, the linter and the tests.
- `pnpm verify [commit]` runs `pnpm build` on a commit in a clean checkout. The pre-push hook runs it on the tip of each pushed branch. Do not skip it.
- The hook runs only if the checkout you push from contains `.githooks` and `core.hooksPath` is `.githooks`. `pnpm install` sets that value unless one is already set. A pushed commit is checked by its own `pnpm build`, which in older commits runs no linter or tests.
- Pushing to `main` deploys production. Work on a branch and open a PR. Never run `cf deploy` by hand: it ships files nobody has committed.
- Test the built pages in `out/`, or import a module and call it. Never test source text. ESLint rejects the usual ways to write a path into `src/` in a test.
- Images in `public/` ship as committed, because the static export has no image optimizer. `pnpm build` rejects any image over 100 KB. Shrink the file instead of raising the limit.
