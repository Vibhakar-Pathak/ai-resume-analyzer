# ADR 0002: Custom Git Hooks and Workspace Validation

## Status

Proposed

## Context

We need to ensure high code quality and a standardized Git history within the `ai-resume-analyzer` monorepo. Specifically, we require:

1.  **Branch Naming:** Consistency for automated CI/CD and traceability.
2.  **Commit Messages:** Semantic versioning compatibility and link to Jira/User Story IDs (`AIRESANA-ID`).
3.  **Performance:** Validation must be fast enough not to hinder local developer productivity.

## Decision

We will implement custom Node.js validation scripts managed by **Husky** and **lint-staged**, rather than relying solely on generic tools like `commitlint`.

### Validation Workflow

1.  **`pre-commit`**: Uses `lint-staged` and `nx affected` to run linting, testing, and type-checking only on modified files.
2.  **`commit-msg`**: A custom script (`validate-commit-msg.mjs`) that dynamically validates scopes against actual Nx projects using `nx show projects`.
3.  **`pre-push`**: A custom script (`validate-branch-name.mjs`) to ensure branch names follow the `type/AIRESANA-ID-description` format before reaching the remote.

## Consequences

### Pros

- **Dynamic Scopes:** Automatically supports new libraries/apps without manual config updates.
- **Traceability:** Every commit is strictly tied to a user story (`[AIRESANA-ID]`).
- **Efficiency:** `lint-staged` prevents running the entire test suite on every small commit.
- **No Vendor Lock-in:** Scripts are plain JavaScript/Node.js, making them easy to debug or extend.

### Cons

- **Script Maintenance:** The team must maintain the `.mjs` files in the `scripts/` directory.
- **Initial Friction:** New contributors must learn the specific naming conventions immediately.

## Alternatives Considered

- **Commitlint:** Rejected because dynamic scope validation with Nx requires complex plugins; a custom script was more lightweight.
- **Manual Reviews:** Rejected as it is error-prone and slows down the PR process.
