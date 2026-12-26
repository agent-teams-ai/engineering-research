---
id: research.studies.agent-memory-multi-agent-2026-11-30
type: study
status: active
owner: research/maintainers
summary: Source-pinned decision research for shared, continuously updated memory across many concurrent Agent Teams agents; separates engines, governance and context-management mechanisms.
---

# Agent Memory for Multi-Agent Systems — 2026-11-30

## Owner direction, 2026-12-05

Plan memory as a separate, universal, independently reusable SDK/library. Its
repository, name, API, engine, storage and deployment remain open. This owner
clarification does not adopt a candidate, authorize implementation, or change
the dated evidence and research recommendations below. The
[always-on questions](always-on-agents-open-questions-2026-12-05.md#questions-to-revisit)
retain consumer-independence, continuity and lifecycle questions for later work.
The new follow-up is automated AI-assisted research for critical owner review.

## Executive decision

**Do not select a final memory architecture yet.** For the next research phase, compare four profiles:

1. **Hindsight v1.3.0 + host-owned governance** — first full memory-engine prototype.
2. **TypeScript + PostgreSQL fact-store baseline** — mandatory alternative, reusing Review Router’s authority/outbox patterns and memharness’s temporal semantics as a test reference.
3. **Honcho v3.6.2** — strongest alternative for continuous background learning and multi-agent collaboration.
4. **Graphiti** — conditional temporal-graph challenger, not a current selection; its concurrent-ingestion design is promising, but its current invalidation path has a serious open correctness concern and distributed coordination is not provided by default.

Evaluate **OpenViking separately as a context/session-memory layer**, not as the canonical source of organizational facts.

The strongest direction is not “one library does everything”. Reuse a proven engine where it saves meaningful work, while keeping authority, scope grants, revisions, human approval, durable command identity and publication under explicit host control. The TypeScript SDK should be headless and provider-neutral; a TypeScript client may legitimately call a Python engine. Do not rewrite an engine solely to make its implementation language TypeScript.

This is a research recommendation, **not an accepted production architecture or permission to start the final implementation**. The final architecture must be discussed with the product owner and reconciled with the organization’s existing foundations.

## Scope, evidence and supersession

This study targets one scenario: many long-running agents, potentially across processes and hosts, concurrently reading and updating shared engineering knowledge across organization, project-group, project and agent/session scopes.

Evidence was inspected on **2026-11-30**. Repository/source identities are pinned below. The review inspected implementation, tests, ADRs/specifications, issue/PR state and release notes. **No candidate was deployed, no test suite was executed, and no comparative benchmark or load test was run for this study.** Test files and reported benchmark results are identified as inspected or externally reported, not as our own execution.

This assessment supersedes the **2026-11-06** catalogue ratings only for the named Agent Teams multi-agent scenario. The earlier source snapshot and historical claims remain intact. Scores below are ordinal fit judgments with separate confidence, not benchmark results or a common total leaderboard.

## What matters most for our use case

1. **Correct updates under concurrency.** No lost accepted changes, silent last-write-wins, duplicate effects after an uncertain timeout, or stale background result overwriting a newer revision.
2. **Temporal and source-aware freshness.** Distinguish when a fact was true from when the system learned it. A changed Git commit, ADR or document should trigger targeted revalidation, not blind deletion or an automatic claim that the fact is false.
3. **Authority separate from inference.** Human-approved rules, verified source facts, agent observations and unverified suggestions must not have equal write authority. Repetition by several agents is not independent corroboration if they all copied one source.
4. **Provenance and deletion.** Every accepted fact and derived observation must retain source lineage. Removing one source must remove only knowledge exclusively supported by it. User Forget must not be undone by a queued consolidation, stale worker, index or replay.
5. **Real isolation.** Organization, project-group, project, user/agent and session scopes need explicit access grants. Tags, bank IDs, graph group IDs and retrieval filters are not authorization by themselves. Project groups may be many-to-many; do not assume a simple tree.
6. **Useful real-time behavior.** New knowledge should become queryable promptly and relevant running agents should learn that a newer revision exists. Do not mutate an in-flight model request; define when a running agent refreshes its context.
7. **Affordable continuous learning.** Avoid reprocessing the same source for every agent. Measure extraction, consolidation, revalidation, reranking, retrieval and context-injection costs separately.

## Candidate decision table

| Candidate / exact evidence | Best role | Fit /10 | Confidence /10 | Decision |
|---|---|---:|---:|---|
| Hindsight v1.3.0 | Full memory engine: retain, recall, consolidation and temporal observations | 9 | 8 | First engine prototype |
| TypeScript + PostgreSQL, using Review Router patterns | Deterministic authority, revisions, scope governance, durable commands and baseline retrieval | 9 | 8 | Mandatory baseline; not a finished engine |
| Honcho v3.6.2 | Background learning, cross-session and multi-agent reasoning | 8 | 7 | Second engine prototype |
| Graphiti, current source plus concurrent-ingestion spec | Temporal graph and relationship reasoning | 7 | 8 | Conditional; resolve correctness and distributed-store gaps first |
| OpenViking | Session memory, hierarchical context and compact context loading | 7 | 7 | Separate context-layer experiment |
| Cognee | Provenance-aware graph extraction and source deletion | 6 | 6 | Revisit only if graph/provenance needs justify its stack |
| Mem0 TS OSS | Simple TypeScript extraction/search baseline | 5 | 8 | Comparison only; not preferred for shared concurrent writes |

These are role-specific assessments for the same scenario, not a claim that the products implement equivalent features. Mechanism references below (memharness, Memgres, Mastra Knowledge, Letta MemFS, Tense and PropMem) are not scored as full memory engines.

## Findings that change the decision

### 1. Hindsight is the best current full-engine candidate

**Why it leads**

The inspected Hindsight implementation has more relevant concurrency and recovery machinery than a typical vector-memory library:

- PostgreSQL-backed asynchronous operations, worker claiming with row locking and SKIP LOCKED, retry/backpressure handling and startup recovery.
- Per-bank serialization for consolidation and graph-maintenance work, preventing interchangeable jobs for one bank from processing the same backlog concurrently.
- Separate document-level serialization for retain/replace operations.
- Consolidation checks whether source rows changed after the LLM read them; PostgreSQL row locks protect the liveness/version check through the write transaction.
- Source liveness is checked before creating derived observations, reducing the chance that a concurrently deleted source leaves an orphan observation.
- Dedicated concurrent-delete tests reproduce real PostgreSQL lock interleavings.
- Consolidation tracks mentioned time separately from event occurrence time and explicitly handles old facts imported after newer facts. It does not simply treat the last processed item as the newest truth.
- The v1.3.0 release includes a fix preventing an old replace retried after a newer replace from rolling a document backwards, fair LLM-slot sharing across tenants/banks/documents, and bounded knowledge-bank search queues.

**Limits that matter**

- The engine is Python. Its TypeScript SDK is a client to a service/daemon, not a TypeScript implementation of the memory algorithms.
- The built-in tenant extension is single-tenant by default. A custom tenant extension is needed for schema-per-tenant deployments. A bank ID is not an application authorization grant.
- Per-bank serialization is good for correctness but may make one very hot organization-wide bank a throughput bottleneck. Measure it; do not assume hundreds of agents scale linearly.
- Consolidation still relies on LLM semantic judgments. Temporal prompts and source locks prevent some stale writes; they do not prove that the model correctly distinguishes an update from an additive fact or a contradiction.
- Hindsight’s knowledge-bank/RAG subsystem is not the same thing as its retain/reflect/consolidation memory subsystem. Do not count a KB feature as proof of a memory capability.
- Review Router’s current Hindsight profile is deliberately narrower than upstream: its native startup disables observations and automatic consolidation. Upstream capability must be qualified independently before enabling it.

**Decision:** prototype Hindsight as the first full engine, with a host-owned authorization and approval layer. Test hot-bank contention, stale replace, source deletion during consolidation, uncertain write recovery and source-aware Git revalidation. Do not expose bank IDs or tags as the security boundary.

### 2. The TypeScript/PostgreSQL baseline is stronger than a greenfield rewrite

Review Router’s current main (56a8b27c…, 2026-11-29) contains two distinct things that must not be conflated:

- **Private context-memory package:** narrow provider-neutral ports for source preview, current-source read/list, exact statement replacement, operation observation and recall evidence. It explicitly reports unsupported capabilities; reflect and complete physical Forget are not silently emulated.
- **Product-owned Memory Feature:** a richer authority and lifecycle layer. PostgreSQL transactions own scope/revision/approval metadata, command identity, quotas, source cursors, outbox admission, claims, settlement and cleanup evidence. Hindsight owns current approved content and retrieval. Unknown external outcomes are observed using the same command identity; a lease expiry alone does not authorize a new mutation. The feature uses database advisory locks and cross-process transactions rather than in-memory locks.

This is strong evidence for a reusable **governance pattern**, not proof that the private package is already a general Agent Teams SDK. Its current product scopes are workspace, repository and user preference; organization-wide and multi-project-group scopes are not already implemented there. The current automatic-learning path is deliberately restricted to authorized repository observations and standing policy. Do not copy those product-specific restrictions or GitHub source models into a general domain unchanged.

The deterministic alternative should therefore be a bounded TypeScript/PostgreSQL prototype, not a rewrite from scratch. Reuse the Review Router invariants as source material, and use memharness as a reference for temporal fact semantics and test oracles. Keep one canonical owner for accepted fact content; if a vector/graph engine is used as a derived index, treat it as a projection with explicit reconciliation rather than a second source of truth.

### 3. Honcho is the strongest learning-oriented alternative

Honcho has a useful separation between:

- **Deriver:** asynchronous extraction from new messages.
- **Dreamer:** scheduled re-examination and synthesis of accumulated conclusions.
- **Workspace / Peer / Session / Scope:** collaboration and recall boundaries.

The model is broader than personal chat: a Peer may represent a person, agent, codebase, team or organization. Agents collaborating on the same product can share a workspace. The v3 design makes the distinctions important:

- Workspace is a hard isolation boundary.
- Scope limits recall to selected sessions; it is **not authorization**.
- Peer representations express a participant’s perspective, not a universal canonical fact store.
- Deterministic tool/bot peers can disable self-observation while their messages remain available as session context.

The durable queues, claim heartbeats, deletion fences and queue/concurrency tests make it a credible multi-agent learning candidate. v3.6.2 also fixed a real scaling issue in scheduling dreams across many due collections by batching database lookups.

**Limit:** Honcho is a Python service with a TypeScript SDK, and Dreamer is scheduled background reasoning rather than a guarantee that every message immediately produces a correct shared fact. Its peer-perspective model should not become the only representation of organization/project engineering facts.

**Decision:** prototype Honcho on the same corpus as Hindsight, measuring learning quality, delay, LLM cost, workspace/scope behavior and whether conclusions can be mapped to source-grounded project facts.

### 4. Graphiti has the best temporal-graph idea, but a material current risk

Graphiti provides temporal edges with valid/invalid/created/expired timestamps, episode provenance and hybrid retrieval across graph and text/vector signals. Its concurrent-ingestion design is architecturally valuable:

1. Short serial admission assigns sequence numbers.
2. Expensive extraction and analysis run in parallel against a snapshot.
3. Commits are serialized in sequence order.
4. The commit phase re-reads the delta and repairs collisions missed by earlier analyses.
5. Enrichment is ordered per node.

However, the current spec is opt-in and its built-in durable state stores are in-memory or SQLite. SQLite supports multiple processes on one host, not a multi-host distributed service. A host must implement a durable distributed IngestionStateStore for our deployment. The spec also records that ingestion writes are truly transactional only on Neo4j; FalkorDB and Neptune driver paths do not provide the same multi-query transaction guarantee.

**More importantly:** Graphiti issue [#1728](https://github.com/getzep/graphiti/issues/1728) remains open. It reports that contradiction candidates can be searched across an entire group and unrelated facts can be invalidated. The issue includes reports of collateral invalidation; those figures are user-reported, not our reproduction. Related PRs [#1729](https://github.com/getzep/graphiti/pull/1729) and [#1772](https://github.com/getzep/graphiti/pull/1772) were still open and unmerged at the source check. The proposed structural guard itself leaves a difficult relation-cardinality boundary: additive relations must not be treated as single-valued replacements.

**Decision:** do not make Graphiti the canonical truth engine yet. First require the invalidation fix to land, test current main with a real-model adversarial corpus, verify relation cardinality/additive facts, test delete/re-ingest and prove the chosen graph backend’s atomicity. Use Graphiti if multi-hop relationship queries demonstrate a measurable benefit that simpler PostgreSQL retrieval cannot provide.

### 5. OpenViking solves a different but useful problem

OpenViking’s memory updater and session compressor provide hierarchical context files, patch-based updates, commit diffs and asynchronous queues. Its L0/L1/L2 idea is useful: agents can load a short index first and expand only relevant knowledge.

This is valuable for context efficiency and long-running session continuity. It is not, by itself, a sufficiently demonstrated authority-controlled, source-aware fact store for organization-wide truth. Treat it as a possible context/session layer, not a competing canonical memory engine.

### 6. Why the remaining candidates are not in the first prototype set

- **Mem0 TS:** genuinely useful TypeScript OSS, but the inspected write path reads existing hashes, then later inserts vectors and separately writes history. These stages are not one cross-process transaction; the existing-hash check is not a distributed uniqueness guarantee. Keep as a simple extraction/retrieval baseline, not the shared-memory authority.
- **Cognee:** good source-provenance deletion ideas, but its graph/vector/multi-store pipeline adds operational and reconciliation complexity. Revisit only if graph reasoning proves necessary.
- **memharness:** excellent deterministic reference: bitemporal facts, source commit/path freshness, supersession chains, provenance and property-based replay tests. Its core is one SQLite file, with no LLM or daemon; it is not a distributed production engine.
- **Memgres:** useful PostgreSQL document/version store with row locks and base-hash conflict detection. It solves controlled editing, not automatic semantic fact extraction or collective learning.
- **Mastra Knowledge:** useful server-defined scope/role model and forged-scope tests. It is alpha and framework-associated; borrow the scope/authority ideas, not the whole framework.
- **Letta MemFS:** useful Git-backed, human-editable shared memory and history. Git merge conflicts and text-level merges do not provide semantic fact conflict resolution or high-frequency concurrent ingestion.
- **Tense:** a useful temporal PostgreSQL/TypeScript experiment, but its own ADR says the write path assumes a single writer. Do not use it as evidence of distributed write safety.
- **PropMem:** useful proposition-extraction and entity-filtered hybrid retrieval baseline; research implementation, not multi-tenant durable infrastructure.

## Required memory semantics

Before comparing engines, use the same semantic contract and adversarial corpus.

### Classify changes; do not use generic last-write-wins

| Incoming information | Correct default behavior |
|---|---|
| New value for the same known single-valued facet, from an authorized and sufficiently authoritative source | Supersede the previous current value; retain history |
| New additive value for a multi-valued facet | Add it; do not retire existing values |
| Contradictory evidence with unknown relation cardinality or unclear authority | Mark contested / require review; do not silently invalidate |
| Old event or imported conversation arrives late | Preserve its historical time; do not make it current merely because it arrived last |
| Source revision changes | Mark dependent knowledge stale/unresolved and selectively revalidate; a changed file is not automatic proof that the statement is false |
| User requests Forget | Fence reads and writes immediately; remove source and dependent derived data under a verified deletion contract; prevent replay/resurrection |

An LLM may classify the proposed change, but it must not grant itself authority. Confidence and repetition are not substitutes for source independence, authorization or known relation cardinality.

### Minimum fact and provenance concepts to test

- Stable fact identity and scope.
- Subject, predicate/facet and value (or an equivalent typed assertion).
- Valid time (when true in the world) and transaction/observation time (when learned).
- Source identity, source revision, source path/commit where applicable, source author/authority and source visibility.
- Revision/CAS token, operation identity and lifecycle state.
- Provenance links from source facts to derived observations and further derived knowledge.
- Explicit state for candidate, active, contested, superseded, stale/unresolved and forgotten (exact names remain open).

This is a research contract, not a proposed final schema. A graph is only necessary if graph traversal demonstrably improves a required query.

## Scope and authority requirements

Test these as explicit access-controlled scopes:

- Organization-wide knowledge.
- Project-group knowledge, with many-to-many project membership where needed.
- Individual project knowledge.
- Optional user/agent/session working memory.

The host derives grants from authenticated identity and organization policy. The engine receives already-authorized scope filters; it must not infer access from text, agent-supplied IDs, tags or group names. A project-group relation is not automatically a parent/child permission inheritance rule. Promotion from project to group or organization scope is a separate authorized operation with provenance and visibility checks.

Keep UI and memory policy headless. The SDK should expose commands, queries, capabilities and typed unsupported/unknown outcomes; it should not own a frontend framework, product-specific identity provider, agent runtime or a universal plugin registry.

## First comparative experiment

Build one harness and one labelled engineering corpus; do not build five separate demos.

### Profiles

1. Hindsight v1.3.0 with its normal retain/recall/consolidation path and an external host governance adapter.
2. Honcho v3.6.2 with Deriver/Dreamer and the same source corpus.
3. Graphiti with concurrent ingestion both disabled and enabled; use the selected graph backend explicitly and record its transaction guarantees.
4. TypeScript/PostgreSQL deterministic fact baseline, borrowing Review Router’s admission/outbox/authority patterns and memharness’s bitemporal/replay ideas.
5. A simple BM25 + vector retrieval baseline without LLM extraction, to establish whether extraction/consolidation actually improves outcomes.

OpenViking is a separate context-compression experiment, not another row in the fact-store contest.

### Corpus and scenarios

Start with a curated set of 300–500 engineering facts from several repositories: accepted ADRs, current package/configuration facts, version changes, multi-valued relationships, historical events, superseded decisions, user-approved rules and intentionally ambiguous claims. Each item needs a known source, source revision, valid time, authority class and expected lifecycle.

Run 10/50/100 concurrent agent clients across at least two processes; test multiple hosts only after the single-host profile is stable. Include:

- Same fact written concurrently by many agents.
- Two agents revise the same fact from the same base revision.
- Additive facts that share one entity/relation but should coexist.
- True replacement of a single-valued facet.
- Old source/event replayed after a newer fact.
- Source commit/path changed, deleted or diverged.
- User approval/rejection concurrent with automatic suggestions.
- Source deletion while a consolidation job is running.
- Forget during an accepted-but-unacknowledged write.
- Worker crash after claim, after provider acceptance, before ACK and during index update.
- Cross-organization, cross-group and cross-project negative access tests.
- Long-running agent whose relevant knowledge changes while it is active.

### Metrics

Measure, do not infer from source code:

- Recall@k, precision@k, MRR and answer correctness with provenance.
- False supersession/invalidation rate and stale-fact retrieval rate.
- Source-to-revalidation and source-to-query-visible latency.
- Ingestion throughput and p50/p95/p99 write/read latency.
- Duplicate, lost-update, unknown-outcome and recovery rates.
- Forget completion and resurrection rate.
- Cross-scope leakage (must be zero in negative tests).
- LLM calls, input/output tokens and cost per accepted fact and per query.
- Queue age, retry count, database CPU/storage and operational components.

Use MemoryArena for interdependent multi-session memory-agent-environment tasks, AMA-Bench for long-horizon agent trajectories, GateMem for shared-memory governance/authorization/forgetting, and LongMemEval plus LoCoMo for conversational recall. MemoryArena is particularly important: it reports that strong results on conversational recall benchmarks do not necessarily transfer to multi-session tasks where agents must use learned information to take later actions. Treat DolphinBench as an optional secondary action-usefulness comparison, not the primary benchmark. The engineering-specific corpus is the primary decision benchmark; no public benchmark covers our source authority, Git freshness and multi-project permission model.

### Hard correctness gates

- Zero cross-scope reads/writes in negative authorization tests.
- Zero silent loss of an accepted revision under concurrent CAS.
- No replay of an uncertain external mutation with a new identity.
- No forgotten source or dependent fact reappears after verified cleanup/restart.
- Every published fact has inspectable provenance and an authorized admission path.
- Unknown, incomplete and unsupported outcomes remain explicit; they are never converted into successful empty results.

Set performance and quality thresholds after the first reproducible baseline, before comparing candidate winners. Do not invent a throughput target before measuring the intended workload.

## Bounded recommendation and next actions

1. **Run Hindsight and TypeScript/PostgreSQL baseline first.** This answers the highest-value question: how much of the hard memory lifecycle can be reused without surrendering authority or correctness?
2. **Run Honcho as the learning challenger.** It may outperform Hindsight on continuous cross-session learning, but that must be measured on engineering knowledge, not inferred from its architecture.
3. **Keep Graphiti conditional.** Revisit after the invalidation issue is fixed and its multi-host state store and backend transaction behavior are qualified.
4. **Use OpenViking only for a separate context-efficiency question.**
5. **Do not select Mem0 TS, Cognee, a graph database or a new memory framework simply to get a TypeScript package or a larger feature list.**

The eventual independent TypeScript SDK should own portable contracts and host composition. It should not duplicate organization foundations: use the existing identity/authorization owner for grants, Get Modular at the composition boundary, the existing account/inference gateway for model access, and Runtime/Orchestrator for agent lifecycle and context delivery. These are integration boundaries to discuss, not decisions to wire into the research prototypes now.

**No final schema, database topology, engine, public package API or production integration is selected in this study.** Present the benchmark results and proposed architecture options to the product owner before implementation. Preserve the agreed Foundation-first, headless, modular boundaries and avoid duplicating existing foundation capabilities.

## Sources and pinned identities

### Existing Agent Teams evidence

- [Review Router main at 56a8b27c](https://github.com/777genius/review-router-ai/tree/56a8b27c7f2abc1e9ffbf7b9956131a773bad664) — current private context-memory package and product Memory Feature.
- [context-memory contracts](https://github.com/777genius/review-router-ai/blob/56a8b27c7f2abc1e9ffbf7b9956131a773bad664/packages/context-memory/src/contracts.ts) and [capabilities](https://github.com/777genius/review-router-ai/blob/56a8b27c7f2abc1e9ffbf7b9956131a773bad664/packages/context-memory/src/capabilities.ts).
- [Memory Knowledge domain](https://github.com/777genius/review-router-ai/blob/56a8b27c7f2abc1e9ffbf7b9956131a773bad664/packages/features/memory/src/domain/memory-knowledge.ts), [store port](https://github.com/777genius/review-router-ai/blob/56a8b27c7f2abc1e9ffbf7b9956131a773bad664/packages/features/memory/src/application/ports/memory-knowledge-store-port.ts), [PostgreSQL store](https://github.com/777genius/review-router-ai/blob/56a8b27c7f2abc1e9ffbf7b9956131a773bad664/packages/features/memory/src/infrastructure/prisma/prisma-memory-knowledge-store.ts), [feature README](https://github.com/777genius/review-router-ai/blob/56a8b27c7f2abc1e9ffbf7b9956131a773bad664/packages/features/memory/README.md).
- Existing research: [Memory and Knowledge catalogue](../technologies/memory-and-knowledge.md), [Review Router Memory SDK Extraction](review-router-memory-sdk-extraction.md).

### Upstream source pins and release records

- [Hindsight source commit c828c7e](https://github.com/vectorize-io/hindsight/tree/c828c7e41527d0c4916cac0ba2b56334fed4a79d), [v1.3.0 release](https://github.com/vectorize-io/hindsight/releases/tag/v1.3.0), [consolidation rules](https://github.com/vectorize-io/hindsight/blob/c828c7e41527d0c4916cac0ba2b56334fed4a79d/hindsight-api-slim/hindsight_api/engine/consolidation/prompts.py), [consolidator](https://github.com/vectorize-io/hindsight/blob/c828c7e41527d0c4916cac0ba2b56334fed4a79d/hindsight-api-slim/hindsight_api/engine/consolidation/consolidator.py), [worker poller](https://github.com/vectorize-io/hindsight/blob/c828c7e41527d0c4916cac0ba2b56334fed4a79d/hindsight-api-slim/hindsight_api/worker/poller.py), [concurrent delete tests](https://github.com/vectorize-io/hindsight/blob/c828c7e41527d0c4916cac0ba2b56334fed4a79d/hindsight-api-slim/tests/test_delete_document_concurrency.py).
- [Graphiti source commit 343a7bb](https://github.com/getzep/graphiti/tree/343a7bb1fa950946a3c43ebbdf5bffeb00ff843e), [concurrent ingestion specification](https://github.com/getzep/graphiti/blob/343a7bb1fa950946a3c43ebbdf5bffeb00ff843e/spec/concurrent-group-ingestion.md), [issue #1728](https://github.com/getzep/graphiti/issues/1728), [unmerged PR #1729](https://github.com/getzep/graphiti/pull/1729), [unmerged PR #1772](https://github.com/getzep/graphiti/pull/1772), [MCP v1.1.5 release](https://github.com/getzep/graphiti/releases/tag/mcp-v1.1.5).
- [Honcho source commit 1747caf](https://github.com/plastic-labs/honcho/tree/1747caf8a388a8efde8fecee9056fc5dc28c473d), [v3.6.2 release](https://github.com/plastic-labs/honcho/releases/tag/v3.6.2), [design patterns and scope/authorization distinction](https://github.com/plastic-labs/honcho/blob/1747caf8a388a8efde8fecee9056fc5dc28c473d/docs/v3/documentation/core-concepts/design-patterns.mdx), [queue manager](https://github.com/plastic-labs/honcho/blob/1747caf8a388a8efde8fecee9056fc5dc28c473d/src/deriver/queue_manager.py), [Dreamer orchestrator](https://github.com/plastic-labs/honcho/blob/1747caf8a388a8efde8fecee9056fc5dc28c473d/src/dreamer/orchestrator.py).
- [memharness source commit faed4b3](https://github.com/las7/memharness/tree/faed4b346e445d2344ed02e8211759999acd946d), [core README](https://github.com/las7/memharness/blob/faed4b346e445d2344ed02e8211759999acd946d/packages/core/README.md), [bitemporal property tests](https://github.com/las7/memharness/tree/faed4b346e445d2344ed02e8211759999acd946d/packages/core/test/property).
- [OpenViking source commit 1e21e53](https://github.com/volcengine/OpenViking/tree/1e21e5396eeef334c29b5c31035a93668b84f8df).
- [Mem0 source commit cae3d8c](https://github.com/mem0ai/mem0/tree/cae3d8cda89437863e047a311688d7f44cceef60).
- [Cognee source commit f63e43e](https://github.com/topoteretes/cognee/tree/f63e43e4bc7df671ed3ca32a3dc4cdec616fb805).
- [Memgres source commit ea67154](https://github.com/mozgsml/memgres/tree/ea67154b9caec7b20e0d4c29ff51b68a9cf71fd9).
- [Mastra source commit 686e85f](https://github.com/mastra-ai/mastra/tree/686e85f07dc0a94bb0a3ab8f71155400f0a224c0).
- [Letta Code source commit ab4f7c6](https://github.com/letta-ai/letta-code/tree/ab4f7c679e88bf3694b8de47a56ab375a6a8334f).
- [memU source commit fb531c3](https://github.com/NevaMind-AI/memU/tree/fb531c3d501652ff5e6987ffc35f08f6822f0c01).
- [Tense source commit ec86d2c](https://github.com/Zacplischka/tense/tree/ec86d2cf58ab4842c9a43311962df27df18a80d8).
- [PropMem/MemEval source commit 807ae6d](https://github.com/ProsusAI/MemEval/tree/807ae6d7d8a5b76f6fe964d5a581d96c036e2ac4).

### Supplementary benchmarks and literature

- [MemoryArena](https://proceedings.mlr.press/v306/he26am.html), [official project/code](https://memoryarena.github.io/) — interdependent multi-session memory-agent-environment tasks; tests whether learned knowledge improves later actions.
- [AMA-Bench](https://proceedings.mlr.press/v306/zhao26bs.html) — long-horizon agent trajectories, tool outputs and memory use.
- [GateMem](https://arxiv.org/abs/2606.18829), [code](https://github.com/rzhub/GateMem) — multi-principal shared-memory utility, access control and active forgetting.
- [LongMemEval](https://github.com/xiaowu0162/LongMemEval) and [LoCoMo](https://github.com/snap-research/LoCoMo) — long-term conversational recall and temporal reasoning.
- [DolphinBench](https://dolphinbench.ai/) — optional secondary comparison for memory usefulness in action completion; verify reproducibility and scoring protocol before using any leaderboard result.

## Rewind and retry at the memory-consumer boundary — 2026-12-07

**Scope:** Additional falsifiers for the existing Required memory semantics and First comparative experiment (criteria E1/E5/M5); no new finding-ID series, engine selection, schema commitment, gate or product authority. The December 5 owner direction above authorizes planning a reusable memory SDK, not adopting a candidate. Runtime's [greenfield foundation plan at f094a6fa](https://github.com/agent-teams-ai/agent-runtime/blob/f094a6fa1632fadc20c0ce421f6977d449968915/docs/architecture/agent-runtime-greenfield-foundation-plan.md#L237-L251) separates technical session binding/compatibility from execution authority; [OD-032 at a151c6c8](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-032-last-mile-side-effect-safety.md#L64-L70) is an open owner decision, not acceptance of a memory implementation.

### Incremental ingestion of withdrawn session evidence

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Already covered/prove for provenance and lifecycle; specific rewind capability open. P1 stale derived memory, potentially P0 only if withdrawn evidence is allowed to authorize a consequential action. Expensive late change if source identity or revision is discarded by durable storage/public ingest contracts.

**Evidence:** [ADK #8501](https://github.com/google/adk-python/issues/8501), December 4, ADK 2.15.1 at [60cef52f](https://github.com/google/adk-python/tree/60cef52f992ca507f4ce3dbbae6e591627c1c0e0): reporter's SQLite example stores two turns, sends only a rewind, still recalls the second turn; re-ingesting the session removes it. Firestore evidence is mocked, not a deployed-service observation. [Reporter discussion](https://github.com/google/adk-python/issues/8501#issuecomment-7386638532) identifies the missing invocation association; [maintainer reply](https://github.com/google/adk-python/issues/8501#issuecomment-7403205960) acknowledges review, not a chosen fix. Inspected current main [SQLite L302–410](https://github.com/google/adk-python/blob/c6e23e1e79444b4d6958646dc655c6af5ad2104c/src/google/adk/memory/_sqlite_memory_service.py#L302-L410) and [Firestore L101–180](https://github.com/google/adk-python/blob/c6e23e1e79444b4d6958646dc655c6af5ad2104c/src/google/adk/integrations/firestore/firestore_memory_service.py#L101-L180): session ingestion supplies rewound event IDs, delta ingestion passes events directly, both skip contentless events. Open [PR #8502](https://github.com/google/adk-python/pull/8502), inspected [head 9e0b80a7](https://github.com/AndresDvst/adk-python/tree/9e0b80a7f64c18eccfd9905efc91a4cb44c56a55), changes four files: invocation association and timestamp-based deletion, SQLite additive column and transactional deletion, Firestore query/batched deletion. Inspected tests include earlier-call and same-call rewind, re-delivery, after-rewind turns and separate scopes (Firestore mock). The SQLite legacy-schema test retains an old unrelated row and rewinds newly associated rows; it does not establish correction of previously stored rows without invocation identity. Neither source nor tests prove full concurrent Firestore atomicity or complete derived-knowledge invalidation. No independent execution or first fixed release established.

**Alternatives / critique:** A — preserve host-owned source/occurrence identity and revision, use selected engine's scoped invalidation or rebuild capability (U9/N8/C4: aligns with existing provenance, recovery still unproved, adapter plus bounded reconciliation). B — do not admit incremental rewind for engines lacking it; refresh a complete authorized session projection, or decline session import until supported (U8/N8/C2: fewer moving parts, possible stale/unavailable window and refresh cost). Diagnosis: a session rewind is not necessarily a user Forget, retraction of an independent fact, or erasure of the audit trail; do not infer disclosure or indiscriminately remove separately sourced facts. Necessity: preserve enough provenance for the admitted lifecycle; do not copy the ADK column, wall-clock deletion range or invent a global rewind protocol. Prerequisite: owner specifies whether session-derived evidence is retractable and the visible freshness contract. Smallest falsifier: ingest A/B, independently source fact B elsewhere, retract B only in the first source, retry an old B delta and restart; after the declared reconciliation boundary no withdrawn-source B is usable, independent B and new C remain, another scope is untouched, incomplete reconciliation is explicit. Retain historical audit according to policy; actual Forget remains a separate contract.

### Equal redelivery mutates a live consumer view despite backing-store deduplication

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Open question for session-fed memory adapters; existing source-revision/replay semantics cover the intent. P1 inconsistent current context, potentially P0 if a stale view independently authorizes effects. Late cost in adapter read-after-write semantics and consumer contracts, not a reason to add a second canonical store.

**Evidence:** [ADK #8497](https://github.com/google/adk-python/issues/8497), December 3, experimental BufferedSessionService around InMemorySessionService, ADK 2.15.1 at 60cef52f: author reports equal retry of first event after a second event changes the live object back to pending while fresh storage read remains complete, including separate flush control. Normal Runner redelivery is explicitly not claimed. [Discussion](https://github.com/google/adk-python/issues/8497#issuecomment-7407277487) reports a second reproduction; not our test. Inspected [current buffered append L229–255](https://github.com/google/adk-python/blob/c6e23e1e79444b4d6958646dc655c6af5ad2104c/src/google/adk/sessions/_buffered_session_service.py#L229-L255): snapshot queued and local state applied without equal-event guard; the divergence after flush is the reported behavior, not a separately executed durable-store test; [current direct delegate](https://github.com/google/adk-python/blob/c6e23e1e79444b4d6958646dc655c6af5ad2104c/src/google/adk/sessions/in_memory_session_service.py) guards equal events by matching ID and equality. Open [PR #8518](https://github.com/google/adk-python/pull/8518), inspected [head 357ebbd5](https://github.com/severus0044/adk-python/tree/357ebbd5ae89cee965e097450f18314b3bc8a3ba), adds a two-line equality guard before local mutation; only one production file changed, no committed regression-test patch despite the description mentioning a test. Comparing raw vs trimmed temporary-state representation is a remaining concern raised in the discussion; no generic delegate parity, conflict policy, fix release or independent reproduction established.

**Alternatives / critique:** A — when using a buffered adapter, derive current memory input only from accepted owner revisions and make retry/no-op and stale/pending view semantics agree at the consumer boundary (U8/N8/C3: fits existing source revision semantics, adapter-dependent). B — start with committed readback/direct ingestion only, no optimistic session-derived publication (U9/N8/C2: simpler, may cost a read/latency and sacrifices speculative context). Diagnosis: backing-store deduplication works in the reported in-memory delegate; neither persistence across restart, durable data loss, cross-tenant disclosure nor an Agent Teams defect is demonstrated. Distinct payloads sharing an upstream ID must follow the selected adapter's existing conflict contract, not a blanket ID-only skip. Necessity: defer buffering if it cannot meet a useful profile; no global dedup cache, new authority or generalized projection protocol. Prerequisite: an admitted session/memory adapter with retry and buffered read semantics. Smallest falsifier: A=pending, B=complete, redeliver equal A, flush and compare retained view with fresh authorized read; memory sees B as current, A remains historical, unrelated genuine C still applies. On failed persistence or conflicting reuse, report pending/unknown or refuse rather than present an unconfirmed view as current. No product E2E claim.

### Checked subset versus complete selected inventory — OpenClaw

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Existing Required memory semantics / First comparative experiment (E1/E5); open acceptance question for any admitted bulk ingestion operation. P1 before publishing a durable bulk-completion contract; not evidence of lost stored data or a core outage.

**Evidence:** [OpenClaw #215167](https://github.com/openclaw/openclaw/issues/215167), December 7, reports a synthetic 131-file selected import on 2026.12.3 source: five durable checkpoints survived cold restart, a bounded subsequent attempt reached 55 checkpoints and 55 distinct claims, yet the terminal reply reported Done while 76 files remained. The [reporter clarification](https://github.com/openclaw/openclaw/issues/215167#issuecomment-7496719501) explicitly does not establish a UI Done badge; the [automated issue review](https://github.com/openclaw/openclaw/issues/215167#issuecomment-7496829420) also notes an available import action. Source inspected at [71435f08 MemoryScribeWork](https://github.com/openclaw/openclaw/blob/71435f08336f37792691aa9aa73794a7cafba526/src/agents/knowledge-memory-scribe.ts): report derives completeness from the map of observed check results, without a full selected inventory. This explains how an omitted batch can escape completeness accounting; no independent reproduction. Overlapping open draft [#214683](https://github.com/openclaw/openclaw/pull/214683) at [1e2571a7](https://github.com/openclaw/openclaw/tree/1e2571a7c2cd8e9a4c4364c327d423792446b8d4) changes 47 files; inspected three relevant source/test files rather than the entire patch: [reporter](https://github.com/openclaw/openclaw/blob/1e2571a7c2cd8e9a4c4364c327d423792446b8d4/src/agents/knowledge-memory-scribe.ts) tracks missing selected workspace paths and LanceDB continuation, [source enumeration](https://github.com/openclaw/openclaw/blob/1e2571a7c2cd8e9a4c4364c327d423792446b8d4/extensions/knowledge/src/memory-import-sources.ts) pages ordered names from a newly obtained listing, [tests](https://github.com/openclaw/openclaw/blob/1e2571a7c2cd8e9a4c4364c327d423792446b8d4/src/agents/knowledge-memory-scribe.test.ts) cover omitted selected notes, wrong continuation, undefined versus empty listing and explicit unavailable LanceDB. They do not establish a snapshot across a changing inventory, atomic checkpoint/effect behavior across cold restart, or full 131-file completion. Unavailable LanceDB can deliberately be reported as skipped with Done; that is a scope/policy choice, not a proof of completed import of that source. Candidate not merged; no verified shipped repair.

**Alternatives and critique:** A — if the selected memory SDK profile promises full bulk import, bind completion to the explicitly admitted source selection/revision and per-item dispositions, use the existing owner-local progress/reconciliation mechanism and bounded attempts (U9/N8/C4: fits source identity and provenance; adapter inventory and retry semantics need qualification, nontrivial but localized). B — begin with explicit per-source or per-batch imports only, report only that batch's outcome and do not offer whole-selection Done (U9/N9/C2: smaller public contract, no misleading aggregation, less convenience). Owner direction in this study keeps SDK/engine/storage/API open; [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) retains semantic-owner intent, current authorization and reconciliation rather than a universal effect owner. Diagnosis: checkpoints and distinct claims survived in the reported subset; complete selected-source coverage and business content quality are different promises. A missing, removed, unreadable or intentionally excluded source needs a policy-defined disposition, not a fabricated success. Necessity: no separate inventory service, automatic unbounded model loop, new memory engine or universal import field; use the existing comparative experiment only if bulk ingest is selected. Late-change exposure is the durable operation/selection identity, progress representation and compatibility of resume receipts. Estimates unknown until a consumer and import profile are selected. Smallest falsifier: admit three synthetic items with batch limit two; commit one batch, lose acknowledgement, restart, then attempt completion without the last item. Report incomplete, keep original checkpoints, finish by authorized retry with no duplicated accepted facts; unchanged rerun must be truthful. Add one source-revision change, missing listing and revoked-access control to distinguish snapshot from live-selection policy. Prerequisites: selected bulk-ingestion consumer, explicit inventory scope/revision and terminal disposition policy. Disposition: open question, defer bulk contract if unnecessary; no adoption or qualification.


### Verified source bytes versus complete extraction coverage — OpenClaw (2026-12-10 UTC)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Existing Required memory semantics / First comparative experiment (E1/E5/M5); already covered/prove for truthful partial extraction, open for an admitted file-import profile. P1 before freezing durable import checkpoints; late exposure: source revision, coverage semantics and resumption compatibility. This refines the preceding selected-inventory case at 7bfdbc835c65354532d189d71af3cc3ec0d5a7b1, not a separate bulk system. Historical #214683 is now closed unmerged (same head); no inference that it shipped.

**Evidence and diagnosis challenge:** [OpenClaw #217905](https://github.com/openclaw/openclaw/issues/217905) reports December 10 Qwen3.5 9B on 8ecef85bd28a: 97,393- and 62,985-byte notes were reportedly marked complete after partial reads, one with an opening fact and one with a no-facts reason; unchanged retry skipped both. No discussion or direct repair found in bounded search. Current main [4c5071eb](https://github.com/openclaw/openclaw/commit/4c5071eb8a52a3e77fcc0136dfb07613fc653ef5), [source verifier L155–210](https://github.com/openclaw/openclaw/blob/4c5071eb8a52a3e77fcc0136dfb07613fc653ef5/extensions/knowledge/src/memory-import-sources.ts#L155-L210) hashes source bytes and checks that the quoted excerpt occurs (without accessible workspace a supplied hash must equal the hash of the provided excerpt bytes, or the empty string when omitted); [progress handler L404–469](https://github.com/openclaw/openclaw/blob/4c5071eb8a52a3e77fcc0136dfb07613fc653ef5/extensions/knowledge/src/service.ts#L404-L469) verifies source and access, checks item receipts, supports save without completion and registers full hash on complete. These are positive protections for provenance and publication, but not evidence that the extractor observed all pages; the hash itself proves byte identity, not semantic coverage. [Test L354–412](https://github.com/openclaw/openclaw/blob/4c5071eb8a52a3e77fcc0136dfb07613fc653ef5/extensions/knowledge/src/memory-provider-entry.test.ts#L354-L412) checks a single short note, source selection, refusal of missing/mismatched evidence and unchanged retry using a Map-backed checkpoint fixture; not long-file coverage or restart. Inspecting source and tests is not executing them. No independent reproduction, current deployed failure, loss of original files or verified release fix established. A correctly read whole note may legitimately yield no facts; neither a byte hash nor a range-delivery record establishes that a model understood all bytes.

**Necessity challenge:** Orchestrator current main [2526abd0 OD-053 L296–309](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/2526abd0080782a2ff9627cfbf0624ee7396af76/docs/open-decisions/OD-053-agent-working-memory.md#L296-L309) already rejects advancing source progress on partial extraction; the actual [#171 OD-053 patch](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/171/files) at 38695cfdb18468b20306c2a285f739e512f0fa1a asks to compare authorized progressive retrieval and eager contributions, no selected default. A — if bulk/file extraction is admitted, use its existing memory owner to distinguish observed coverage, confirmed writes and terminal disposition, retaining partial eligibility for retry (U9/N8/C3: good fit with source-revision rules; needs adapter range accounting and stable retry, not proof of model recall). B — defer full-file extraction, use explicit bounded excerpts/curated contributions without full-file completion claims (U9/N9/C1: small public surface, less automation, no coverage claim). Preserve original authorized source per its retention policy; do not make an LLM assert its own coverage. No new engine, schema, protocol field or service selected. LOC/days unknown until consumer/import selection. **Smallest falsifier:** admitted file with distinct facts on two pages and fixed hash; only first page is delivered, first fact is published or extractor returns no facts; attempt complete, restart and retry unchanged. No full-coverage receipt before the second page is delivered under the declared policy; retained first contribution is not duplicated, changed/revoked source is rejected or reconciled. Test transport coverage and recall separately. Prerequisites: selected extraction profile, source-revision and partial-disposition semantics; existing comparative experiment, no new gate. Two self-critique passes; independent review pending.

### A fresh cache receipt cannot certify an older read snapshot — OpenClaw (2026-12-11 UTC)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Existing Required memory semantics / First comparative experiment (E5/C5/M5); already covered/prove for source-revision freshness, open question for optional consumer caching. P1 for incorrect current context or avoidable repeated history scans; P0 only if stale context can authorize a protected action. Late exposure is a published source-revision/cache contract, not a demonstrated defect in the planned memory library.

**Evidence:** [OpenClaw #218487](https://github.com/openclaw/openclaw/issues/218487) reports 2026.12.6 on macOS/SQLite, with a synthetic 1,200-row transcript: unrelated auth-profile usage or context-engine outbox writes reportedly trigger a full reread; a concurrent rewrite can separately leave cached rows certified by a later receipt. Reporter describes five tests (three initially failing, two passing controls, all five passing with their patch); the linked gist was unavailable to this review. The reported 110k-row latency improvement belongs to a combined local patch series including another guard, not a measured effect of the candidate alone. [Automated issue discussion](https://github.com/openclaw/openclaw/issues/218487#issuecomment-7627535921) is not independent human review. Inspected default-branch snapshot [3da5e7b6](https://github.com/openclaw/openclaw/tree/3da5e7b6e085cefbe278953b7dc98fad383cb061): [read transaction and navigation call](https://github.com/openclaw/openclaw/blob/3da5e7b6e085cefbe278953b7dc98fad383cb061/src/config/sessions/session-accessor.sqlite-model-context.ts#L334-L447), [warm page refresh](https://github.com/openclaw/openclaw/blob/3da5e7b6e085cefbe278953b7dc98fad383cb061/src/config/sessions/session-model-context-pages.ts#L240-L301), [cold build and cache publication](https://github.com/openclaw/openclaw/blob/3da5e7b6e085cefbe278953b7dc98fad383cb061/src/config/sessions/session-model-context-pages.ts#L320-L388), [scoped receipt includes wildcard unscoped revision/fallback](https://github.com/openclaw/openclaw/blob/3da5e7b6e085cefbe278953b7dc98fad383cb061/src/infra/sqlite-database-write-receipts.ts#L369-L408). The reader starts its snapshot before obtaining per-page receipts; the cold path associates receipts after reading rows, so independently changing publisher state can create a misleading pairing. [Auth state writer](https://github.com/openclaw/openclaw/blob/3da5e7b6e085cefbe278953b7dc98fad383cb061/src/agents/auth-profiles/sqlite-json-write.ts#L35-L90) and [outbox insertion/update](https://github.com/openclaw/openclaw/blob/3da5e7b6e085cefbe278953b7dc98fad383cb061/src/agents/harness/context-engine-turn-outbox.kernel.worker.ts#L110-L168) show the distinct bookkeeping writes; these local excerpts do not establish all caller write-scope classifications.

**Candidate and diagnosis challenge:** [Open #200221](https://github.com/openclaw/openclaw/pull/200221/files), head [1b59bac8](https://github.com/openclaw/openclaw/tree/1b59bac80e9877486def1eaea0dfae8cd6ed9498), reported non-mergeable at read time. Inspected four of ten patches: model-context accessor samples a session token before the read snapshot; page implementation checks current equality and avoids retaining a cache on intervening changes; tests exercise a second SQLite connection rewriting a branch between reader stages, a cold annotation rewrite and a 1,100-row warm annotation case; auth JSON writer marks agent state bookkeeping with an empty write scope while preserving the credential-store path. Cold annotation regression checks a subsequent scan, not complete semantic equivalence. No outbox writer is in the changed-file list; that reported path remains unproved. PostgreSQL is not established by this SQLite candidate. An internally consistent historical read is legitimate: the failure hypothesis concerns reuse under a newer receipt, not every old snapshot. Conservative broad invalidation is a correctness fallback for unknown/mixed writes, not automatically an architectural failure. Neither actual wrong model actions, data loss, a shipped fix nor independent test execution is established.

**Applicability and necessity challenge:** [OD-053 at 2526abd0](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/2526abd0080782a2ff9627cfbf0624ee7396af76/docs/open-decisions/OD-053-agent-working-memory.md) already asks about retrieval caching, source revisions and erasure, and binds derived data to source revision/deletion epoch; the actual [OD-053 patch in #171](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/171/files) at 38695cfdb18468b20306c2a285f739e512f0fa1a proposes comparison of authorized progressive and eager retrieval, measuring cache cost and stale material, not adopting either. Native transcript handling remains distinct from durable memory authority. A — if a reusable cache is justified in the selected consumer, use the existing source owner's coherent revision/snapshot boundary and conservative fallback (U9/N8/C3: fits current direction; concurrent proof and writer classification required). B — simplest baseline: bounded direct committed reads without reusable cache for this source (U9/N9/C1: removes cross-read receipt reuse, but throughput and read cost unmeasured; no blanket consistency guarantee). Prefer B until measured need for A. No new receipt service, schema, gate or engine selected; implementation estimates unknown without selected consumer. **Smallest falsifier:** two connections, synthetic A/B; pin a reader snapshot, commit a same-source rewrite in the second connection, then observe cache publication and the next authorized retrieval against a fresh cold read. Do not certify old rows under the later revision. Separately write unrelated bookkeeping and assert no full rescan only if selective invalidation is promised; unknown/mixed writes conservatively invalidate or bypass reuse. Include revoked source control; an old valid cache cannot authorize disclosure. Prerequisites: chosen consumer, source-revision contract, supported consistency boundary, explicit measured caching need. Two self-critique passes; independent review pending.

### Retained history is not the model-context read budget — OpenClaw (2026-12-11 UTC)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Existing Required memory semantics / First comparative experiment (C5/C2/E5/M5); already covered/prove for measured resource bounds, open question for native context read strategy. P1 before freezing a consumer's durable history/query contract, P2 for reversible query tuning. Late exposure: conflating retained transcript, authorized selected model context and reusable memory may force schema and consumer API changes.

**Diagnosis challenge:** [OpenClaw #218648](https://github.com/openclaw/openclaw/issues/218648), open, reports 2026.12.6 npm embedded runtime, Ubuntu arm64, PostgreSQL 17.11 (2 vCPU/8 GB), one long session with 18,211 events/117.6 MiB and 34 compactions. Median agent-session preparation rose from 24 ms for under 100 events to 7,061 ms for 17k–18.2k; a sampled projection statement ran 6.1 s. These are reporter measurements on slow-preparation log samples, the longer buckets concern one session, and a local JSON escape patch was present (reporter says not exercised on these rows). Not a controlled causal experiment, independent benchmark or loss claim. Prior worker OOM on a different release was not retested. [Automated discussion](https://github.com/openclaw/openclaw/issues/218648#issuecomment-7637168928) is not human approval. Independently inspected current main 36979ec9a6c5bdbdc2e0e8c88607b14c885a65d2: [accessor](https://github.com/openclaw/openclaw/blob/36979ec9a6c5bdbdc2e0e8c88607b14c885a65d2/src/config/sessions/session-accessor.sqlite-model-context.ts#L400-L460) excludes PostgreSQL from compacted shortcut; [navigation pages](https://github.com/openclaw/openclaw/blob/36979ec9a6c5bdbdc2e0e8c88607b14c885a65d2/src/config/sessions/session-model-context-pages.ts#L240-L365) reuse/refresh changed ranges but fall back to readRows(-1, through) without suitable reuse; [projection](https://github.com/openclaw/openclaw/blob/36979ec9a6c5bdbdc2e0e8c88607b14c885a65d2/src/config/sessions/session-model-context-projection.ts#L350-L425) parses live rows lacking navigation_json and computes navigation/bytes. The source establishes a history-sized eligible cold/rebuild path, not full reread on every turn. Existing [PostgreSQL test](https://github.com/openclaw/openclaw/blob/36979ec9a6c5bdbdc2e0e8c88607b14c885a65d2/src/infra/postgres-sync/read-facts.postgres.test.ts#L183-L224) uses a real database connection with synthetic readRows, expects one read across two read-only snapshots, two after writable transaction. Both patches of related merged [#183398](https://github.com/openclaw/openclaw/pull/183398/files) inspected (head a1c81243296c1ca2ff0127271704cc82b62a9e26, [merge 96a2c731](https://github.com/openclaw/openclaw/commit/96a2c731d7305dc0e3c94882f4344ff18b87f0d4)): transaction classification and that test, not a full transcript benchmark. Relevant excerpts from all three changed files of adjacent open [#208488](https://github.com/openclaw/openclaw/pull/208488/files) at [26f9c31c](https://github.com/openclaw/openclaw/tree/26f9c31c07b4bde2c06310c8bfe1569e93607ef3) inspected: adds reset/fence handling and extends parity fixture cases but retains PostgreSQL exclusion. The test body is inspected, not a passing live workload result. The exact cause of repeated rebuilds and a matching released correction remain unknown; no tests executed here. Do not delete retained history or blindly remove the PostgreSQL guard to improve latency.

**Necessity challenge:** current Orchestrator main [ADR-0057](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/2526abd0080782a2ff9627cfbf0624ee7396af76/docs/decisions/0057-measurement-first-reliability-objectives.md) accepts measurement-first resource budgets, [OD-053](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/2526abd0080782a2ff9627cfbf0624ee7396af76/docs/open-decisions/OD-053-agent-working-memory.md) remains open. Actual OD-053 patch in [#171](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/171/files) at 38695cfdb18468b20306c2a285f739e512f0fa1a already proposes measuring retrieval/cache cost and native context versus reusable memory, not a selected storage or read scheme. A — keep existing history owner, use bounded owner-local read/projection only when semantic equivalence and measured need justify it (U9/N8/C3: aligns with retained evidence, requires ancestry/byte parity and cold/restart proof). B — simplest restricted initial profile: bounded authorized direct reads and explicitly limited supported native context, no additional cache or eager projection promise (U9/N8/C1: avoids added maintenance, may refuse large sessions or cost more per read; no guarantee of constant latency). Prefer B until selected profile and measurements warrant A. No separate transcript owner, cache service, new gate or memory engine choice; production/test LOC/days unknown until a concrete consumer/read path is selected. **Smallest falsifier:** fixed authorized retained model context and growing synthetic discarded historical prefix; compare canonical content/byte accounting and projected rows at cold, warm, post-append and replacement reader, including compaction/reset, pending background result and fenced/branched controls. Measure query plans and real foreground progress; reject a claimed bounded read if inspected work grows with discarded prefix beyond declared envelope, without erasing canonical retained history. Prerequisites: selected native provider/consumer, exact context/retention contract, disposable PostgreSQL fixture and baseline. Two self-critique passes; independent review pending.

### 2026-12-11 UTC — O-1 / E1/E4/E5/C5: live context fit is not cold checkpoint recoverability

**Status: open question needing targeted research; already covered/prove for the existing owner boundary. Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** P1 before fixing the Runtime context/continuation contract; P0 before promising recovery of retained long sessions. Late-change exposure is checkpoint identity, provenance and what can be discarded, rather than a token-estimator implementation.

**Diagnosis challenge.** [OpenClaw #218663](https://github.com/openclaw/openclaw/issues/218663), open: reporter on 2026.12.9 beta.2/.3, cache-TTL pruning, two Anthropic models with 1M windows, reports last live input 853,157 and both cold attempts rejected at 1,107,368 tokens. Exact transcript/provider measurement not independently verified. [Participant-reported synthetic reproduction](https://github.com/openclaw/openclaw/issues/218663#issuecomment-7638942789) at f071ee9385e3d6a3fb2a469b006be77c64c7c6ee observed equal payloads excluding local timestamp; not a reproduction of pruning density. At current [701e4945](https://github.com/openclaw/openclaw/commit/701e4945f0372ade71205dbc448b2ce5fc734450), [compaction budget](https://github.com/openclaw/openclaw/blob/701e4945f0372ade71205dbc448b2ce5fc734450/src/agents/sessions/agent-session-compaction.ts#L479-L539) uses measured live usage; [cold request](https://github.com/openclaw/openclaw/blob/701e4945f0372ade71205dbc448b2ce5fc734450/src/agents/sessions/compaction/checkpoint.ts#L510-L583) projects path entries, replaces user/tool-result image blocks with message-ID text stubs and fits a fixed budget; [retry](https://github.com/openclaw/openclaw/blob/701e4945f0372ade71205dbc448b2ce5fc734450/src/agents/sessions/compaction/checkpoint.ts#L716-L756) repeats the cold closure on failure. The structural-repair path can change instructions, so not all retries are identical. Existing refusal on empty history and failure without committing compaction are important safeguards.

All four patches of open [#218678](https://github.com/openclaw/openclaw/pull/218678/files), head 84ef60e3e4d2d944296457f7abaf59181c46f61e, inspected: parse explicit input/limit, retain output reserve, refit local cold budget from rejected request pressure, synthetic test asserts smaller second input and latest user message plus degraded-quality flag. The fixture uses artificial token pressure, not actual Anthropic conversion; narrow error grammar, fixed/system/tool estimate, warm-to-cold with no second cold attempt and preservation of older significant facts remain open. A smaller request alone does not prove a semantically sufficient checkpoint. No released fix or independently executed test established here.

**Necessity challenge.** Existing [OD-004](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/2526abd0080782a2ff9627cfbf0624ee7396af76/docs/open-decisions/OD-004-runtime-capability-ports.md), [OD-053](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/2526abd0080782a2ff9627cfbf0624ee7396af76/docs/open-decisions/OD-053-agent-working-memory.md) and actual [#171 OD-053 patch](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/38695cfdb18468b20306c2a285f739e512f0fa1a/docs/open-decisions/OD-053-agent-working-memory.md) keep native context separate from reusable memory. A: selected native owner qualifies bounded feedback-driven compaction with retained source evidence and explicit degraded/failed result (U8/N8/C3: useful for long native sessions; provider-specific counting and semantic loss checks). B: restricted initial profile, explicit refusal retaining conversation, supported fresh continuation only with authorized context (U9/N9/C1 for narrower scope; no automatic full recovery guarantee). Prefer B until native capability selected; no new memory store or generalized compaction gate. LOC/days unknown pending selected adapter. Smallest falsifier: synthetic long retained history, pruned live view fits but cold request overflows; assert changed bounded retry if supported, recent/required fact preservation, no checkpoint commit on failure, stable retained source identity across restart. Include fitting and unrelated-error controls. Prerequisites: selected native context contract, fake provider, exact source retention/authority and pressure fixture. Two self-critique passes; independent review pending.

## Memory update identity versus latest completion — 2026-12-14 UTC

### M-10 / E1/E5/S2 — shared provider completion is not per-source settlement

**Status: Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** Existing [Microsoft memory source-audit M-10](https://github.com/agent-teams-ai/engineering-research/blob/c6abd691f5eacd1b04ef5b95cea662c48cfda2e7/docs/competitors/microsoft-agent-framework-capability-audit-2026-12-04.md#maf-m-10) and OD-053 question; already covered/prove for source-local outcome; open for any selected asynchronous external memory adapter. P1; conditional P0 for actual cross-scope disclosure. Late exposure: source operation identity, completion cardinality, scope and error/result contract. Research main [7817b6bb](https://github.com/agent-teams-ai/engineering-research/commit/7817b6bb1383bf7b6ae0809d13a2777ef069b0b7); prior unmerged study [cb7caee4](https://github.com/agent-teams-ai/engineering-research/commit/cb7caee4d335e6d1a96ac7a0c1808e84187bcd3c).

**Diagnosis challenge.** [Microsoft Agent Framework #10753](https://github.com/microsoft/agent-framework/issues/10753), open, is a source-derived two-session scenario for the experimental .NET FoundryMemoryProvider, not a deployed incident. Reported and current main [b9385bb7](https://github.com/microsoft/agent-framework/commit/b9385bb774ec1d3a19d736606c38618cc4c75f21) match. [Field L48](https://github.com/microsoft/agent-framework/blob/b9385bb774ec1d3a19d736606c38618cc4c75f21/dotnet/src/Microsoft.Agents.AI.Foundry/Memory/FoundryMemoryProvider.cs#L48) and [update L219–229](https://github.com/microsoft/agent-framework/blob/b9385bb774ec1d3a19d736606c38618cc4c75f21/dotnet/src/Microsoft.Agents.AI.Foundry/Memory/FoundryMemoryProvider.cs#L219-L229) show replacement of one instance-wide last pending ID; [wait L334–405](https://github.com/microsoft/agent-framework/blob/b9385bb774ec1d3a19d736606c38618cc4c75f21/dotnet/src/Microsoft.Agents.AI.Foundry/Memory/FoundryMemoryProvider.cs#L334-L405) snapshots that ID, polls only it, returns normally for Completed/Superseded (not proof of a committed source write), throws error details on Failed, and compare-exchanges to null after success. Strong counterevidence: API is documented as aggregate wait and explicitly assumes ordered updates, not a per-session waiter. If service ordering and completion imply processing all previous writes, a latest watermark can be adequate for this aggregate purpose. It still does not establish each source's individual success or scoped disclosure, nor establish ordering across different scopes or arrival of responses. No comment, linked repair or regression-test patch found in bounded connector search; no service behavior, actual loss of persisted data, cross-tenant disclosure, release or independent reproduction established. Do not present the issue's proposed session API as accepted upstream.

**Necessity challenge.** Current open [OD-053 L80–98](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f57a851a59c4a0459401e0abbd5537963a687b8b/docs/open-decisions/OD-053-agent-working-memory.md#L80-L98) scopes memory by owner, source access and generation; [L296–310](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f57a851a59c4a0459401e0abbd5537963a687b8b/docs/open-decisions/OD-053-agent-working-memory.md#L296-L310) requires individual extraction attempt outcome if automatic extraction is admitted. Actual [Orchestrator #171 OD-053 patch](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c3fb4e2d33170a6f1724534e687077a8e04f9af6/docs/open-decisions/OD-053-agent-working-memory.md#open-research-native-context-versus-reusable-memory-2026-12-09) retains original save attempt and pending/unknown classification; inspected patch is documentation, not implementation evidence. A: keep source-local owner settlement, bind each provider update observation to its originating scope/attempt; use aggregate watermarks only for documented aggregate progress, never as individual success (U9/N8/C2: direct fit, provider evidence and scoped fake test needed). B: initial memory profile without shared asynchronous external updates, or explicitly serialize one scoped operation until classified result (U8/N9/C1 for the narrowed profile: less throughput/flexibility, fewer ambiguity paths). No new global queue, schema field or memory service, no provider selection. LOC/days unknown until selected profile. Current exclusive Run occupancy does not fence background extraction across Agents.

**Smallest falsifier:** in existing comparative memory experiment, two authorized source scopes A/B on one selected adapter return different update IDs; deliver B's accepted/failed/superseded outcome before A's known outcome and reverse response order in a separate case. A's status must remain its own pending/failed/settled/unknown fact, B's diagnostic must not be exposed to A, and an aggregate progress receipt must not mark A committed without its own evidence. Reconnect/readback only if supported; check same-scope overlap if admitted. Prerequisites: selected asynchronous profile and fake scoped service, no production access. Two author critiques; no independent approval, upstream execution or qualification.
