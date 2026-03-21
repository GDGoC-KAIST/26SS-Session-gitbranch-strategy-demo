# Git Branch Strategy Demo

This repository is a teaching aid for branch strategy, pull request hygiene, and common AI-assisted development mistakes. It is intentionally static and does not require a runtime, package manager, or external services.

## Repository Shape

```text
api/auth.ts
components/LoginForm.tsx
lib/auth.ts
.github/demo/issues/
.github/demo/pull-requests/
```

The source files are small on purpose so branch and PR boundaries stay easy to inspect.

## Demo Branches And Paths

| Branch | Goal | Base |
| --- | --- | --- |
| `feat/login-api` | Small, reviewable feature branch | `main` |
| `feat/login-full-ai` | Giant AI-style branch with mixed concerns | `main` |
| `refactor/auth-types` | Extract shared auth types | `main` |
| `feat/auth-api` | Add login API on top of the type refactor | `refactor/auth-types` |
| `feat/login-ui` | Add login form behavior on top of the API work | `feat/auth-api` |

The three fix branches are stackable by design so reviewers can focus on one concern at a time.
The giant AI branch exists to show how quickly review quality drops when generated edits spill into adjacent concerns.

## Good Vs Bad PR

### Good PR

- One job only
- One branch named after the work
- Small diff, usually one or two files for a simple change
- Commit messages that explain intent
- Clear issue link such as `Closes #1`

### Bad PR

- Backend, frontend, refactor, docs, and formatting mixed together
- Large diff that is hard to review or roll back
- Vague commits such as `wip`, `fix`, and `temp`
- AI-generated edits with no obvious ownership boundary
- Hidden refactors bundled with feature code

## Branch Naming Conventions

- `feat/...` for user-facing behavior
- `refactor/...` for internal structure changes
- `fix/...` for bug fixes
- Use short, specific names such as `feat/login-api`
- Keep branch names aligned with a single issue or concern

## PR Size Guidelines

- Prefer one concern per PR
- Keep simple demo PRs to one or two files when possible
- Split refactors from features
- Treat formatting-only work as separate from logic changes
- If a reviewer cannot summarize the branch in one sentence, the PR is probably too large

## AI Development Pitfalls

- AI tools often touch adjacent files "just in case"
- Generated changes may mix product work with cleanup work
- Formatting churn can hide risky logic edits
- Fast iteration encourages weak commit hygiene
- Large AI branches create review debt and make regression hunting harder

The `feat/login-full-ai` branch demonstrates these failure modes on purpose.

## AI Review Smell Check

- New files appear together with docs rewrites and unrelated cleanup
- The branch headline says "login" but the diff contains refactors too
- A reviewer has to read the whole repository to feel safe

## Demo Issues And PRs

Sample GitHub issue and PR bodies live in:

- `.github/demo/issues/`
- `.github/demo/pull-requests/`

They use issue numbers `#1`, `#2`, and `#3` so the branch history and the written examples tell the same story.

## Walkthrough

1. Inspect the baseline on `main`.
2. Compare the good branch:

   ```bash
   git diff main..feat/login-api
   git log --oneline main..feat/login-api
   ```

3. Compare the bad branch:

   ```bash
   git diff main..feat/login-full-ai
   git log --oneline main..feat/login-full-ai
   ```

4. Inspect the stacked fix branches:

   ```bash
   git diff main..refactor/auth-types
   git diff refactor/auth-types..feat/auth-api
   git diff feat/auth-api..feat/login-ui
   ```

5. Visualize the full history:

   ```bash
   git log --graph --oneline --decorate --all
   ```

## Teaching Notes

- Start with `feat/login-full-ai` to show what not to do.
- Then contrast it with `feat/login-api`.
- Finish with the stacked branches to show how to recover a giant branch into reviewable PRs.
- Do not merge the giant AI branch in a real project. Use it only as a discussion artifact.

## Rehearsal Materials

- Korean 5-minute talk track: `docs/presentation-script-ko.md`
- Guided terminal rehearsal: `bash scripts/rehearse-demo.sh`
