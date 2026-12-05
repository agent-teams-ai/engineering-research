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
