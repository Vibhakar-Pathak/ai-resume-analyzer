# ADR 0001: Use Nx Monorepo for AI Resume Analyzer

**Status:** Accepted  
**Date:** 2025-12-31  
**Deciders:** Project Lead

## Context and Problem Statement

The **AI Resume Analyzer** requires a modular architecture to separate frontend concerns (Next.js), complex AI logic, and GraphQL data handling. We need a system that supports code sharing, enforces strict boundaries between domains, and scales without the overhead of managing multiple independent repositories (Polyrepos).

## Decision Drivers

- **Domain Isolation:** Keeping AI logic and GraphQL configurations separate from the UI.
- **Developer Velocity:** Faster CI/CD through Nx "Affected" commands (only building what changed).
- **Type Safety:** Sharing TypeScript interfaces across the entire stack.
- **Future Proofing:** Ease of adding new apps (e.g., a mobile app or admin dashboard) later.

## Considered Options

1. **Standard Next.js Project:** Too coupled; difficult to extract logic for other services.
2. **Polyrepo (Multiple Repos):** High overhead for managing dependencies and versions.
3. **Nx Integrated Monorepo:** Selected for its first-class support for Next.js and library-driven development.

## Decision Outcome

Chosen option: **Nx Monorepo (Integrated)** using `pnpm` as the package manager.

### Workspace Architecture

The workspace is organized by **Scope** and **Type** using Nx tags:

| Directory                      | Import Path                        | Purpose                   |
| :----------------------------- | :--------------------------------- | :------------------------ |
| `apps/resume-analyzer`         | N/A                                | Main Next.js Frontend     |
| `libs/resume-analyzer/ai`      | `@ai-resume-analyzer/resume-ai`    | AI/NLP logic and prompts  |
| `libs/resume-analyzer/graphql` | `@ai-resume-analyzer/graphql`      | Data fetching and schemas |
| `libs/resume-analyzer/utils`   | `@ai-resume-analyzer/utils`        | Domain-specific helpers   |
| `libs/shared/utils`            | `@ai-resume-analyzer/shared-utils` | Global/Generic utilities  |

### Implementation Details

- **Build System:** TypeScript (tsc) for libraries, Next.js for the app.
- **Testing:** Jest for unit tests.
- **Linting:** ESLint with workspace-wide rules.
- **Naming Convention:** Libraries are namespaced under `@ai-resume-analyzer/`.

## Pros and Cons of the Decision

### Pros

- **Atomic Changes:** Refactor a library and update the app in one commit.
- **Explicit Dependencies:** Clear visibility into which parts of the app use which libraries via `nx graph`.
- **Standardization:** Shared linting, formatting, and testing configurations.

### Cons

- **Initial Complexity:** Requires understanding Nx-specific commands and generators.
- **Strictness:** Requires discipline in maintaining library boundaries to avoid circular dependencies.

## Consequences

- All new logic must be created as a library under the appropriate `libs/` sub-directory.
- Developers must use the Nx CLI (`nx g ...`) for generating new components or modules to ensure consistency.
- Tags (`scope:...`, `type:...`) must be maintained to enable architectural linting rules.
