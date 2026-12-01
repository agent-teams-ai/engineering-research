---
id: research.methodology.sources
type: methodology
status: active
owner: research/maintainers
summary: Pinned repository sources and the original research-document inventory.
---

# Source Inventory

The initial inventory covers **73 source documents: 72 Markdown and one YAML**. It records discovery and migration disposition, not 73 completed competitor audits. Original review dates stay in each study. Exact source hashes identify bytes; they do not prove the correctness or execution of a reported experiment.

The complete [machine inventory](../../data/source-inventory.json) retains repository, path, source commit/URL, stable ID where present, SHA-256, byte size, classification, actual central target and publication status. The [five-import provenance manifest](../../data/import-provenance.json) maps unchanged raw originals to maintained central documents. [Publication status](../../data/publication-status.json) records the central and product draft publications separately from merge and managed admission.

## Pinned repository sources

| Repository | Revision | Inventory records |
| --- | --- | ---: |
| agent-teams-ai/agent-runtime | [4bdc93a](https://github.com/agent-teams-ai/agent-runtime/tree/4bdc93a43b58469f60ca10c0dca512824650c8ac) | 28 |
| agent-teams-ai/agent-teams-orchestrator | [981dd83](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/981dd836ca3d35b764561bdc11dc2e0544d83416) | 16 |
| agent-teams-ai/agent-teams-platform | [7f6eb37](https://github.com/agent-teams-ai/agent-teams-platform/tree/7f6eb3746c07dc01751c29a8dbc62e50b5f7ad6d) | 11 |
| agent-teams-ai/extension-foundation | [39c72bf](https://github.com/agent-teams-ai/extension-foundation/tree/39c72bf3061dd6cf4aa4bd3c92f0c9b3f88a0bde), [70f03d3](https://github.com/agent-teams-ai/extension-foundation/tree/70f03d3d9e134780f27268339a6729a7305a2363) | 18 |

Paperclip assessment source: [`61e8d5c7eb097664958e00c30ccd88bb51359043`](https://github.com/paperclipai/paperclip/tree/61e8d5c7eb097664958e00c30ccd88bb51359043). This is an additional inspected code/evidence corpus, not one of the 73 migrated-discovery records. Engineering Foundation workflow source: [99b7dac2](https://github.com/agent-teams-ai/engineering-foundation/blob/99b7dac2fd3c3b2b1b024a8a640f6e13ec79dbef/docs/reference/open-source-docs-protocol.md). The published Docs Protocol coordinate was independently checked as `0.6.2`; source-manifest versions were not treated as release proof.

## Disposition totals

| Disposition | Count | Meaning |
| --- | ---: | --- |
| Draft-published whole evidence imports | 5 | Runtime reports with exact raw originals and transformed maintained copies; source bodies retained |
| Draft-published shared extracts | 3 | Orchestrator reusable evidence; decisions/pins/gates retained locally |
| Owner-local links | 27 | Product-specific plans, models, reviews or qualification |
| Immutable historical links | 23 | Dated archives and original evidence remain at source |
| Unmerged draft-evidence links | 15 | Extension Foundation PR55 at its exact head, not main |

## AutoGPT assessment, 2026-11-06

The [AutoGPT dossier](../competitors/autogpt-vs-agent-teams-architecture-and-python-ecosystem.md)
adds a separately pinned current Platform code audit and a conditional comparison
with refreshed Runtime v3 and Orchestrator sources. Its
[dated source manifest](../../data/autogpt-2026-11-06-sources.json) records exact
repository commits, paths, Git blob hashes, SHA-256 and byte sizes, plus official
external documentation. The [isolated renewal probe](../../evidence/experiments/autogpt-2026-11-06/README.md)
and [independent review](../../evidence/reviews/2026-11-06/autogpt-review.md) retain
their own evidence scopes. These are additional sources, not a refresh or
renumbering of the 73 historical migration records above.


## Technology catalogue and memory SDK follow-through, 2026-11-06

The [technology catalogue](../technologies/README.md), [memory SDK study](../studies/review-router-memory-sdk-extraction.md)
and [architecture proposals](../studies/architecture-follow-through-from-autogpt-and-memory.md)
add a separate, dated evidence set. ReviewRouter is pinned at `9a416dfb876d78253612e87aa89561d48bf35633`;
Get Modular at `5fb83478dd7b95216be92c4d3077eddf2774eef8`; the AutoGPT and product-plan pins remain
those stated in their linked studies. The [source manifest](../../data/technology-catalog-2026-11-06-sources.json)
records inspected pinned files separately from rolling upstream documentation. The [review record](../../evidence/reviews/2026-11-06/technology-catalog/review.md)
records independent criticism and bounded verification. No engine, public SDK, plugin lifecycle or product architecture decision is adopted by these research records.

## Audit and maintenance rules

The [migration workflow](research-migration.md) defines completion and reciprocal links. The [maintenance workflow](research-maintenance.md) defines freshness and source corrections. A new source scan does not silently change a historical hash, a version pin or a qualified result. Use ordinary links for cross-repository evidence; `related` metadata names only IDs in this local catalog.

The five unchanged original Markdown files live outside `docs/`, under `evidence/imports/agent-runtime/`. Their former frontmatter is deliberately retained as historical bytes and is not a second active catalog. Use maintained `docs/studies/` records for navigation and updates; use raw snapshots to verify provenance.


## Headless plugin and module architecture research, 2026-11-30

A new independent source set supports [the 145-pass study](../studies/headless-plugin-and-module-architecture-2026-11-30.md). Its [machine-readable manifest](../../data/headless-plugin-module-architecture-2026-11-30-sources.json) records **140 references**: 19 pinned upstream repository revisions, four internal research/owner-document or qualification receipt identities, and 117 official specifications, documentation sets or primary-literature references. The fourth campaign added eight references for npm/VS Code/Backstage/Jenkins/IntelliJ dependency semantics; the fifth added 18 references for OCI/ORAS, Cosign, npm Arborist, pnpm lockfiles, SemVer, Cargo, Bzlmod, OSGi, Eclipse p2, OpenFeature, Module Federation, CycloneDX, SLSA, Scorecard and GitHub Dependency Review. A targeted follow-up to the 145-round study adds four official packaging/bundler references, two generic resolver references and separately scoped executed npm/Node and native TS7/pnpm/esbuild package-boundary spikes. The PF-11 reconciliation adds the existing Get Modular P5 owner record and retained TS7 generated-growth receipt, without rerunning or broadening it. The sixth campaign added 21 official documentation and primary-literature references for API evolution, contract packaging, deprecation, solver alternatives, incremental graph planning, compositional correctness and ecosystem diagnostics. The added references cover tenant isolation, workload identity, marketplace security, supply-chain metadata, event delivery, reconciliation, version skew, adversarial plugin execution, network and filesystem boundaries, migrations and incident recovery. Pinned commits identify reviewed source; rolling documentation is marked as observed on 2026-11-30. This is a new research set and does not change the historical 73-document migration inventory above. Source inspection is not execution, adoption or qualification; the report labels those evidence classes separately.
