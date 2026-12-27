# Engineering Research

Shared technical research for Agent Teams: competitor assessments, reusable engineering evidence, failure lessons, and the reasoning behind proposed improvements. Product repositories retain their accepted decisions, contracts, implementation plans, and qualification evidence.

**Start here:** [Documentation map](docs/README.md) · [Studies by topic](docs/studies/README.md) · [Competitor research](docs/competitors/README.md) · [Technology and Library Catalog](docs/technologies/README.md).

The initial corpus was merged through [PR #1](https://github.com/agent-teams-ai/engineering-research/pull/1) on 2026-11-05. Its pinned evidence and historical product integration status are recorded in the [migration ledger](docs/methodology/research-migration.md). Use the [current product plans](docs/README.md#delivery-boundary) for follow-through and the [review queue](docs/methodology/research-maintenance.md#initial-review-queue) for the next research pass.

## How to do research

Start with [critical research and late-refactor prevention](docs/methodology/research-maintenance.md#critical-research-and-late-refactor-prevention). Investigate real competitor failures and their fixes, challenge both their design and ours, compare credible alternatives, prioritize expensive-to-change boundaries and record confidence, expected reliability, complexity, counterevidence and the smallest useful acceptance scenario. Preserve open questions when evidence is incomplete; research is not product approval. Use ordinary Markdown and the existing Docs Protocol authoring/navigation route, not a new scoring gate.

## Start with the question

| Question | Read |
| --- | --- |
| Where is everything? | [Documentation map](docs/README.md) |
| Where should I resume Task Verification work? | [Current owner route](https://github.com/agent-teams-ai/task-verification#current-milestone) · [November research checkpoint](docs/studies/task-verification-handoff-2026-11-22.md) |
| Which structured-output and testing libraries can we reuse? | [Technology record](docs/technologies/observability-and-prompts.md#structured-output-and-evidence-testing--2026-11-23) |
| Which engineering research relates to a specific topic? | [Studies by topic](docs/studies/README.md) |
| What does Paperclip actually do well and where might it become expensive? | [Paperclip source dossier](docs/competitors/paperclip.md) |
| How does our selected v3 architecture compare? | [Agent Teams dossier](docs/competitors/agent-teams.md) and [technical matrix](docs/competitors/technical-comparison.md) |
| What should we settle before implementing the affected feature? | [Preimplementation decisions](docs/lessons/preimplementation-decisions.md) |
| Which existing lessons can we reuse? | [Patterns and failure lessons](docs/lessons/patterns-and-failure-lessons.md) and [dated studies](docs/studies/README.md) |
| How do scores, evidence, updates, and corrections work? | [Evaluation method](docs/methodology/evaluation-methodology.md) and [maintenance](docs/methodology/research-maintenance.md) |
| What was imported, what remains local, and what is still pending? | [Migration ledger](docs/methodology/research-migration.md) and [source inventory](docs/methodology/source-inventory.md) |
| Which competitor should we research next? | [Research watchlist](docs/competitors/competitor-watchlist.md) |

The first comparison contains 30 criteria in six dimensions, explicit unknowns, and a separate conditional architecture view. It is an initial assessment, not a qualified fleet leaderboard. Historical scores remain attached to their original rubric. GitHub stars, audience size, funding, and brand preference do not affect technical scores.

## Ownership

| Owner | Maintained responsibility |
| --- | --- |
| This repository | Reusable facts, pinned sources, comparison methods, common lessons, review records, research freshness |
| Agent Runtime | Ordinary v3 S1–S5, separate C0–C3 capacity delivery, technical execution truth, physical custody, runtime qualification |
| Orchestrator | Product coordination, domain decisions, consumption policy, identity and authorization integration, accepted backend roles |
| Platform | Commercial access, product authority, deployment intent/acceptance/convergence, cross-product installation boundaries |
| Engineering Foundation | Docs Protocol and organization tooling/admission contracts |

A shared finding can propose a product change. Only the existing owner process can accept that change. This repository has no ADR type and cannot qualify a product profile. An `active` research document is maintained evidence, not an adopted implementation.

## Work with the documents

Use Node 24.22.1 and the pinned pnpm 11.25.0 from `package.json`. Install the exact lockfile, then use the published Docs Protocol dependency:

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm docs:info -- --json
pnpm docs:find -- --text "Paperclip" --json
pnpm docs:context -- --json
pnpm check
```

Read [AGENTS.md](AGENTS.md) and the repository [authoring workflow](.agents/skills/docs-authoring/SKILL.md) before changing the catalog. New documents use reviewed `docs:new` preview/apply plans; existing documents are ordinary reviewed edits. Every document has a stable ID, owner, status, summary, and direct index route. Evidence identity and local links receive focused checks in addition to the catalog check.

Use Markdown, JSON records and existing Docs Protocol tooling; do not add a separate research portal, crawler or scoring engine. The [maintenance workflow](docs/methodology/research-maintenance.md) defines review scope and publication policy. Keep operational and experiment status in the relevant current record, not this repository introduction.

## Repository admission and publication

The repository is documentation-only and starts **pending_classification**. Portable Docs Protocol is configured at the published coordinate `@agent-teams/docs-protocol@0.6.2`; managed organization admission is separately pending. This does not claim a docs-only exemption, production Foundation admission, branch protections, or a published release.

The [migration record](docs/methodology/research-migration.md) preserves the publication sequence and source snapshots. Each coherent commit is pushed immediately; product records link to immutable research evidence. Follow the repository's review and check policy before merging.
