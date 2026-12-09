# Shared scorecard

Lanes 3 and 4 use the same scorecard, so the show and tell can compare a reviewer's view with a developer's.

Score each measure **0** (no), **1** (partly) or **2** (yes).

| Measure | What good looks like | How GitHub could track it later |
| --- | --- | --- |
| Meets the ask | Every acceptance criterion is met | Review outcomes on pull requests |
| Tested | New tests added, and all tests pass | Checks on every pull request in GitHub Actions |
| Follows our standards | Matches the instructions, with no new dependencies | Copilot code review comments against the standards |
| Stays in scope | Touches only the files the task needs | Pull request size and files changed |
| Explains itself | A clear summary of what changed and why | Pull request descriptions |
| Human effort | Few corrections before it's acceptable | Pull request activity and time to merge |

## Scoring sheet

Copy this table into `scores/` and fill it in, one column per run.

| Measure | Baseline run | With standards | Notes |
| --- | --- | --- | --- |
| Meets the ask | | | |
| Tested | | | |
| Follows our standards | | | |
| Stays in scope | | | |
| Explains itself | | | |
| Human effort | | | |
| **Total (out of 12)** | | | |

## How to score fairly

- Score what's in the diff and the summary, not what Copilot said it did.
- Run `npm test` yourself before you score **Tested**.
- Use `docs/standards-crib.md` for **Follows our standards**, even on the baseline run.
- Count your corrections for **Human effort**: 0 or 1 scores 2, 2 or 3 scores 1, and 4 or more scores 0.
