<!-- managed:linked-repos -->
## Linked Repositories
- clibo2015/DocExtractAI
<!-- /managed:linked-repos -->

# DocExtract AI — Code Workflow

## Repository
clibo2015/DocExtractAI

## Branch Strategy
- `main` — production-ready code. Protected, no direct pushes.
- `feature/<name>` — feature branches for all work.

## Process
1. Clone the repo: `git clone https://github.com/clibo2015/DocExtractAI.git`
2. Create a feature branch from main: `git checkout -b feature/<task-name>`
3. Copy your code from `/home/team/shared/` into the repo
4. Commit with descriptive messages
5. Push: `git push origin feature/<task-name>`
6. Create a Pull Request to `main`
7. Notify the lead — they'll review and merge

## Code Review
- Lead reviews all PRs before merge
- PRs should be focused (one feature per PR)
- All tests must pass before merge