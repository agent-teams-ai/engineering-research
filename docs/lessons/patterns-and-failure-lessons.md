---
id: research.lessons.patterns
type: lesson
status: active
owner: research/maintainers
summary: Reusable mechanisms and failure shapes mapped to evidence and existing semantic owners.
---

# Pattern evidence map: retain existing identities and add provenance

## Scope and provenance

This map reuses the existing **MR-01–MR-24** and **GP-01–GP-10** identities from the
[Agent Runtime antipattern register][register] at Runtime commit
`4bdc93a43b58469f60ca10c0dca512824650c8ac`.
That register identifies its own 2026-10-27 review baseline and separates historical defects,
documented limits, inspected source and engineering inference. Its planned checks were not
declared executed. Existing K/SR records retain their own historical details and owners.

Paperclip references below mean the numbered findings in the [shared Paperclip dossier](../competitors/paperclip.md),
grounded at Paperclip `61e8d5c7eb097664958e00c30ccd88bb51359043`.
They add evidence to an existing lesson where the meaning matches; they do not create
duplicate pattern IDs, assert an Agent Teams defect or add an automatic qualification gate.

## Existing patterns with additional supporting evidence

| Existing identity | Preserved lesson | Additional Paperclip evidence and limit |
| --- | --- | --- |
| **MR-13, MR-14; GP-07, GP-08** | Stable effect identity and uncertainty must survive replay; retry configuration alone does not close an effect/journal crash window | Finding 5: the Rust runner persists a pending command before effects and returns retained/indeterminate outcomes rather than blindly dispatching again. [Source][journal] This is positive counterevidence against claiming safe retry is unique to Agent Teams. |
| **MR-15** | Cancellation acknowledgement and callback/process exit are distinct from physical containment/release | Finding 5: process-group exit explicitly does not establish escaped-descendant cleanup; higher-level lifetime fencing remains necessary. [Source][cleanup] Cooperative Resources completion in the composition study supports the same distinction. |
| **MR-17** | Durable atomic claim/fence precedes effects; delivery or a lease alone is not execution authority | Findings 2 and 4: Paperclip admission records deliberately require composed capacity/claim semantics, and deployment notifications are hints while durable claims remain authority. [Admission][admission], [notifications][notifications] The internal composition status is not a broken public feature. |
| **MR-24** | Cache/live delivery still needs the trusted caller's authorization | Finding 6: live delivery authorizes before sending and bounds/resynchronizes slow consumers. [Source][delivery] Bounded buffers are positive evidence, not a claim that an authorization bypass was found. |
| **MR-03, MR-04; GP-09** | Choose real ownership/dependency boundaries; do not create a graph node or manager for every helper | Finding 8: Paperclip has explicit domain/application/adapters and boundary checks alongside large coordinators. [Source][modules] File length prompts review but does not itself prove bad boundaries. |
| **MR-11, MR-12** | Observation must not silently redefine execution outcome or control semantics | Findings 5 and 6 reinforce a related resource concern: protect control progress while output/view traffic saturates. This adds a proposed workload case; it does not claim Paperclip exhibits the historical execution-mode defect from the MR record. |

## Findings that should remain report-specific until a distinct reusable rule is justified

- **Finding 1:** company-wide accounting serialization is a concrete write topology.
  Existing one-owner guidance does not imply one shared mutable row or supply an accounting algorithm.
  Retain the pinned contention/counterevidence and OD-024 decision link rather than mint a duplicate rule.
- **Findings 2 and 3:** current-queue materialization and one native cursor's historical aggregate are
  targeted cost hypotheses. They need the named query/workload measurements, not a generic “SQL does not scale” entry.
- **Finding 7:** first-write-wins Kubernetes resources expose desired/observed configuration drift.
  Keep this concrete lifecycle example linked to the installation owner; do not relabel it as
  a tenant-isolation vulnerability or force a universal reconciliation framework.

The IAM extract likewise supplies lifecycle/revocation evidence without creating new domain IDs.
The persistence extract supplies adapter/transaction lessons while its old SQLite comparison
remains historical. Current PostgreSQL adoption and all product decisions stay owner-local.

## Use and limits

Link the existing MR/GP identity and exact source when reviewing that boundary.
Preserve affected/fixed status, counterevidence and the smallest relevant owner case.
An upstream fix is not proof that every deployment has it; a planned case is not an executed test.
This map is engineering memory, not a competitor defect leaderboard or a new compliance checklist.

[register]: ../studies/agent-runtime-antipattern-register.md
[journal]: https://github.com/paperclipai/paperclip/blob/61e8d5c7eb097664958e00c30ccd88bb51359043/packages/paperclip-runner/runner/crates/runner-core/src/durable/runner.rs#L1877-L1938
[cleanup]: https://github.com/paperclipai/paperclip/blob/61e8d5c7eb097664958e00c30ccd88bb51359043/packages/paperclip-runner/runner/crates/runner-core/src/process_supervisor.rs#L1222-L1238
[admission]: https://github.com/paperclipai/paperclip/blob/61e8d5c7eb097664958e00c30ccd88bb51359043/server/src/modules/execution-admission/adapters/postgres.ts#L72-L108
[notifications]: https://github.com/paperclipai/paperclip/blob/61e8d5c7eb097664958e00c30ccd88bb51359043/server/src/services/deployment-notifications.ts#L10-L98
[delivery]: https://github.com/paperclipai/paperclip/blob/61e8d5c7eb097664958e00c30ccd88bb51359043/server/src/realtime/live-event-delivery.ts#L4-L175
[modules]: https://github.com/paperclipai/paperclip/blob/61e8d5c7eb097664958e00c30ccd88bb51359043/server/src/modules/README.md#L3-L31

## Recipient and rejecting-case map

The [2026-11-14 Effect architecture study](../studies/effect-architecture-and-reusable-mechanisms-2026-11-14.md) adds pinned T3 Code, OpenCode, LiveStore, Alchemy and Centrifugo evidence for the same MR-13/14, MR-15, MR-17, MR-24 and MR-03/04 / GP-07/08/09 identities. It also records existing Foundation/FMS coverage limits, ready-made alternatives and a good/bad application-use table. Its upstream tests were inspected, not executed; the proposed cases are owner-local options rather than automatically adopted gates.

| Existing lesson / source finding | Recipient | Smallest concrete rejecting case |
| --- | --- | --- |
| MR-13/14, GP-07/08; Paperclip finding 5 | Runtime operation/native boundary; Orchestrator continuation | Lose the effect result after dispatch; the next owner must preserve the original identity and expose uncertainty rather than blindly replay |
| MR-15/17; Paperclip findings 2/4/5 | Runtime capacity and physical custody | A stale lease or escaped descendant must not permit a successor to reuse capacity/effect authority prematurely |
| MR-24; Paperclip finding 6 | Owning product query/view edge | Revoke authority while a slow subscriber retains buffered detail; prevent unauthorized replay and expose resynchronization |
| MR-03/04, GP-09; Paperclip finding 8 | Feature/library composition owner | A real external consumer cannot import its port without unrelated host/provider internals; fix the actual dependency closure |
| Paperclip finding 1 | Orchestrator OD-024 and usage owners | Two grants compete for the last hard allowance while receipts/settlements continue; preserve the hard invariant without serializing unrelated evidence |
| Paperclip findings 2/3 | Runtime C0–C3 and canonical append owner | An eligible item behind blocked work or a longer retained history makes per-grant/per-event work grow without a declared bound |
| Paperclip finding 7 | Platform installation owner | A stale reconciler reports success after desired policy changes; expose desired/accepted/observed revision and reject stale expansion |

These cases refine existing owner acceptance only where adopted there. No row is a newly demonstrated defect in Agent Teams. See the [decision cards](preimplementation-decisions.md) for alternatives and scope.

## Additional AutoGPT, memory and composition evidence

The following observations extend existing MR/GP identities; they introduce no new invariant or automatic qualification gate. AutoGPT is pinned at `9cb76f9`, ReviewRouter at `9a416df` and Get Modular at `5fb8347`. Source findings and proposed failure cases remain distinct from executed system tests.

| Existing identity | Additional evidence and limit | Recipient / smallest useful case |
| --- | --- | --- |
| **MR-13, MR-14; GP-07, GP-08** | AutoGPT's [MCP HTTP helper][extra-mcp] avoids ordinary transport retries for effectful tool calls. The reusable memory adapter can report deadline/unavailable after a retain request begins; ReviewRouter already marks delivery unknown before I/O. [Mapping][extra-errors], [owner][extra-memory] | Effect/SDK consumer owner: lose the response after submission, preserve the original identity, and do not infer safe replay from timeout or absent readback. This is a public-contract clarification, not a demonstrated ReviewRouter duplicate-write bug. |
| **MR-17** | AutoGPT's [lease refresh][extra-lock] compares ownership and extends TTL in separate commands. The dossier's isolated fake-Redis probe reproduced that algorithm race; it did not demonstrate overlapping production executions. Acquisition/release protections remain relevant counterevidence. | Existing execution authority owner: pause a worker, replace its authority, resume it and reject stale effects. No Redis adoption or new capacity subsystem follows. |
| **MR-03, MR-04; GP-09** | Current [Get Modular guidance][extra-composition] keeps private helpers static and composition in outer adapters. The memory SDK and product approval/delivery owner already have distinct responsibilities. | SDK/Host composition owner: an installed consumer uses narrow contracts without product infrastructure; no graph node per method, second production assembly or generic MemoryManager. |
| **MR-15** | [Resources][extra-resources] explicitly distinguishes cooperative callback completion from physical release. The [memory provider contract][extra-outcomes] likewise separates native completion, publication and verified cleanup. | Resource/memory owner: a successful callback or native status cannot fabricate complete remote forget or drained execution. Borrowers do not dispose the owner's resources. |
| **MR-24** | AutoGPT's [memory namespace derivation][extra-scope] explicitly leaves authorization to a separate server concern. A hash or opaque scope is an identity, not a grant. | Product read/disclosure owner: revoke access while an old scope/cache entry remains and prevent unauthorized reuse without moving policy into a cache helper. |

Keep skill merging, retrieval ranking and the Hindsight-versus-Graphiti comparison in their technology studies until they justify a distinct reusable lesson. These additions sharpen existing owner cases; they do not relabel every competitor mechanism as an Agent Teams defect.

[extra-mcp]: https://github.com/Significant-Gravitas/AutoGPT/blob/9cb76f9026d388c9bf2e098af2beae1cc864f055/autogpt_platform/backend/backend/blocks/mcp/client.py#L266-L282
[extra-errors]: https://github.com/777genius/review-router-ai/blob/9a416dfb876d78253612e87aa89561d48bf35633/packages/context-memory/src/hindsight/memory-store.ts#L83-L117
[extra-memory]: https://github.com/777genius/review-router-ai/blob/9a416dfb876d78253612e87aa89561d48bf35633/packages/features/memory/README.md#L54-L83
[extra-lock]: https://github.com/Significant-Gravitas/AutoGPT/blob/9cb76f9026d388c9bf2e098af2beae1cc864f055/autogpt_platform/backend/backend/executor/cluster_lock.py
[extra-composition]: https://github.com/agent-teams-ai/get-modular/blob/5fb83478dd7b95216be92c4d3077eddf2774eef8/docs/architecture/common-assembly.md#L77-L110
[extra-resources]: https://github.com/agent-teams-ai/get-modular/blob/5fb83478dd7b95216be92c4d3077eddf2774eef8/packages/resources/README.md#L1-L25
[extra-outcomes]: https://github.com/777genius/review-router-ai/blob/9a416dfb876d78253612e87aa89561d48bf35633/packages/features/memory/src/application/ports/memory-knowledge-provider-port.ts#L64-L80
[extra-scope]: https://github.com/Significant-Gravitas/AutoGPT/blob/9cb76f9026d388c9bf2e098af2beae1cc864f055/autogpt_platform/backend/backend/copilot/graphiti/client.py#L86-L128

## Additional Waku Agent evidence — 2026-11-23

The [source-audited Waku Agent dossier](../competitors/waku-agent-2026-11-23.md)
pins the local, hosted and Agent Teams revisions separately and includes
counterevidence. These are **source-based risks or transferable ideas**, not
reproduced upstream vulnerabilities or newly found Agent Teams defects.
Reuse the original MR/GP lessons rather than creating a competing register.

| Existing lesson | New evidence and limitation | Owner / smallest rejecting case |
| --- | --- | --- |
| **MR-13, MR-14; GP-07, GP-08** | [Waku run matching and ordinal outbox keys](../competitors/waku-agent-2026-11-23.md#specific-risks-and-anti-patterns-to-avoid) make unique-row delivery practical, but a changed replay can select a different action at the same ordinal; risk is **inference**, not reproduced Waku exploit. Waku also explicitly acknowledges possible duplicate remote chat delivery. | Runtime technical effects; Orchestrator command/outbound intent: kill after external accept and resume with a reordered tool sequence; ensure canonical semantic fingerprint and honest unknown status. |
| **MR-17** | [One locked worker per Waku home and a per-wave thread pool](../competitors/waku-agent-2026-11-23.md#specific-risks-and-anti-patterns-to-avoid) fit a personal tool, not multi-host custody or fleet fairness. Container isolation is positive and separately acknowledged. | Runtime C0–C3: hot tenant vs cancel/recovery under bounded work and real active agents, never one-home file lock as a fleet scheduler. |
| **MR-24** | [Waku shared-chat memory incident and prompt mitigation](../competitors/waku-agent-2026-11-23.md#specific-risks-and-anti-patterns-to-avoid) shows why instructions are not current actor/tenant grant enforcement; separately keyed hosted team homes are mitigating work. | Orchestrator/Platform identity and read owner: revoke team permission midstream and prove memory/retrieval/cache/output isolation. |
| **MR-03, MR-04; GP-09** | [Minimal graph engine and scoped agent nodes](../competitors/waku-agent-2026-11-23.md#evidence-backed-strengths-worth-retaining) are a strong simplicity example; copying it into our system would create a second scheduler/durability authority beside the already selected workflows. | Orchestrator workflow owner: compare one typed deterministic router on a real use case, without importing a competing graph engine. |
| **MR-11, MR-12** | [Inspected Waku deterministic evals and explicit live limitations](../competitors/waku-agent-2026-11-23.md#specific-risks-and-anti-patterns-to-avoid) reinforce the separation of fake-clock/adapter contract checks from full live provider and profile E2E. | Existing Runtime/Orchestrator release owner: real pinned agent/OS/provider receipt, not an offline green summary or a queued/skipped job. |

**Positive transferable ideas:** user-visible waiting projection over existing canonical
owners, model-free deterministic route decisions, tiny scoped capability registries,
memory retrieval/digest optimization **after authorization**, and clear traces
paired with deterministic vs judged evaluations. Detailed adoption boundaries
and optional experiments belong to the single [dossier](../competitors/waku-agent-2026-11-23.md#transferable-ideas-and-ownership-adopt-the-lesson-not-a-second-subsystem),
not to a second maintained decision card. Product owners decide whether any
experiment is warranted; no new gate or acceptance is implied.

**Second-pass addition:** [dated Waku source and CI audit](../competitors/waku-agent-second-pass-2026-11-23.md) adds evidence for existing MR-13/14 external-effect crash windows, MR-03/04 and GP-09 graph/complexity questions, and a scoped credential-isolation review prompt for Runtime Security. Upstream CI at the later exact Waku revision recorded 4,865 passed / 62 skipped standard tests and 52 passed / 0 skipped Docker cases. These are dated source observations and upstream test evidence, not demonstrated exploitation, new qualification, or product policy.

## Replay and delivery identity — 2026-12-06

### Completed child effects across parent retry (MR-13/14, GP-07/08; E1/E2/E5)

**Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.**

P0 before a supported nested retry/continuation profile promises durable child results. [LangGraph #9749](https://github.com/langchain-ai/langgraph/issues/9749), Nov 19, reports a synthetic completed allocation called twice after a parent retry, with different values at interrupt and resume in 1.2.23. A [third-party reproduction](https://github.com/langchain-ai/langgraph/issues/9749#issuecomment-7035026432) also reports this on Python 3.11; no external effects executed there. Current [retry source](https://github.com/langchain-ai/langgraph/blob/cf35eabfb91416595fc6c8cc8591c00195c73535/libs/langgraph/langgraph/pregel/_retry.py) resets the interrupt counter but not the child-call counter; [runner source](https://github.com/langchain-ai/langgraph/blob/cf35eabfb91416595fc6c8cc8591c00195c73535/libs/langgraph/langgraph/pregel/_runner.py) obtains the scratchpad from task config and derives the call index there. Inspected [#9930 at e6b8fe27](https://github.com/langchain-ai/langgraph/tree/e6b8fe2767c32a5196b4ced250231bb485d1037d), all three patches, including in-memory retry/interrupt/resume result assertions; [#9925 at 6d3b8aa4](https://github.com/langchain-ai/langgraph/tree/6d3b8aa4334a5c4e2a65c4c508a2201aa3f070cb), four patches, adds separate running/completed/failed/cache controls and retains original task record. Both PRs closed unmerged at review; no shipped correction verified. Related [discussion](https://github.com/langchain-ai/langgraph/issues/9749#issuecomment-7257643579) identifies an additional future-lookup problem. Framework evidence only; not LangSmith Deployment or a live Agent Teams failure. See [existing LangGraph audit](../competitors/langgraph-capability-audit-2026-12-04.md#langgraph-l-5).

**Diagnosis critique:** resetting counters may restore a deterministic child identifier for unchanged parent control flow, but doesn't prove that an external effect completed before its result was saved, nor that changed intent is the same logical command. The [discussion](https://github.com/langchain-ai/langgraph/issues/9749#issuecomment-7139007335) explicitly notes the effect-before-save gap. In-memory tests do not establish crash durability. **Necessity critique:** [accepted ADR-0116](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/3c33e07bae733236aa2f2e14836bebffd5fd78bb/docs/decisions/0116-native-temporal-for-fully-local-durable-workflows.md) retains application receipts independent of engine ACK; [OD-005](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/3c33e07bae733236aa2f2e14836bebffd5fd78bb/docs/open-decisions/OD-005-temporal-workflow-boundary.md) and [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/3c33e07bae733236aa2f2e14836bebffd5fd78bb/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) retain stable intent and target-aware reconciliation. The actual [Runtime #273 patch at b0f235b2](https://github.com/agent-teams-ai/agent-runtime/tree/b0f235b20de215a236a09c5fad1c156c5be9314d) separately exercises a committed claim refusing a second boot; it explicitly does not qualify M08 or parent/child replay. Existing boundaries suffice as a design direction, not as proof.

Options: retain owner-local stable logical effect identity with receipt/fingerprint and qualify retry (U/N/C 9/9/3; direct fit, bounded receiver guarantee, focused fixture); restrict the first supported profile to hold/reconcile instead of automatic replay when evidence is absent (8/8/2; safer narrower recovery, operator burden). Engine call-index repair alone does not cover the declared external-effect guarantee. No new shared deduplication service or engine change. Acceptance proposal: a child commits a synthetic allocation receipt, parent fails before persisting its own returned result, retry/resume with the same accepted intent recovers that exact receipt without another allocation; an intentional new authorized allocation has a different logical identity and succeeds. In a separate lost-receipt case require target-specific reconciliation or explicit unknown/hold, not an unconditional exactly-once promise. Late migration exposure: stored child/operation identities and result provenance. Owner fixture sizing unknown; this is docs-only. No upstream execution or independent approval.

### Queue-scoped delivery is not global business identity (MR-17 / E2/E3/C2)

**Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.**

P1 before freezing a multiple-route identity contract; P0 before offering its correctness guarantee. **Conductor OSS**, workflow engine, not the similarly named macOS Conductor application/dossier. [Merged #1871](https://github.com/conductor-oss/conductor/pull/1871) at [9724d668](https://github.com/conductor-oss/conductor/tree/9724d66805ae13c658a633b1c83c54df710d9a8a), merge [1700c3a8](https://github.com/conductor-oss/conductor/commit/1700c3a881c5d4b81574f473fbf6e0dd27a93a85), addresses a SQLite DAO pop that selected identifiers in one queue but updated matching identifiers across queues. Both actual patch files inspected, including test offering one ID on pinned and shared queues, popping each separately, then checking empty shared queue. Historical [DAO](https://github.com/conductor-oss/conductor/blob/327d32f7a0a265123dc4779d424c016a9a41d96d/sqlite-persistence/src/main/java/com/netflix/conductor/sqlite/dao/SqliteQueueDAO.java) lacks the outer queue predicate; fixed [v3.34.2 DAO at 6a6678b0](https://github.com/conductor-oss/conductor/blob/6a6678b0d47fbc266584459f6a2bf66f27c3f20a/sqlite-persistence/src/main/java/com/netflix/conductor/sqlite/dao/SqliteQueueDAO.java) includes it and binds both queue parameters. The PR explicitly says no known pre-existing main call path used the same ID on two queues; the proposed native workflow path motivated the repair. Not a production incident or claim about current released behavior or PostgreSQL.

**Independent narrow witness:** SQLite 3.46.1 in-memory reduced schema with primary key (queue_name,message_id), two queues with one shared message ID plus another ID. Replayed the relevant UPDATE/RETURNING predicate before and after adding outer queue scope. Four assertions PASS: old predicate returned two rows and marked shared queue's matching row popped; scoped predicate returned one and left the shared row unpopped. Synthetic SQL only, omits scheduling/timing, Java DAO and concurrency; upstream suite not run.

**Diagnosis critique:** queue-level uniqueness is intentionally narrower than logical effect identity; making IDs globally unique could hide the bug by forbidding a legitimate route, but cannot prove correct custody. **Necessity critique:** retain [ADR-0116](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/3c33e07bae733236aa2f2e14836bebffd5fd78bb/docs/decisions/0116-native-temporal-for-fully-local-durable-workflows.md), [OD-005](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/3c33e07bae733236aa2f2e14836bebffd5fd78bb/docs/open-decisions/OD-005-temporal-workflow-boundary.md), and actual Runtime [#273](https://github.com/agent-teams-ai/agent-runtime/tree/b0f235b20de215a236a09c5fad1c156c5be9314d) receiver claim scope. No SQLite queue or dual-route feature is selected here. Existing design/one-route first (9/9/2: simplest supported profile; no new topology); if a multiple-route profile is separately accepted, verify route-local acknowledgement plus same logical command reconciliation at receiver (8/8/4: more interleavings, requires explicit namespace contract). These are scoped judgments, not equivalent scale guarantees. Before freezing such a contract, prove one delivery acknowledgement cannot consume an independent queue's message; if two routes intentionally carry the same logical intent, the current authority and one logical admission must fence competing claims across both routes; each route is settled or visibly cancelled under its own authority. Do not claim exactly-once external effects for a destination without the required receipt/reconciliation capability. Include a distinct intent with the same route-local identifier in another namespace and demonstrate independent progress. No global ID registry, extra broker, or product change. Late-change exposure is persisted key scope and route migration; estimate unknown pending selected profile. Two self-review passes; no independent approval or product qualification.
