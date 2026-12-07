---
id: research.studies.one-agent-to-enterprise
type: study
status: active
owner: research/maintainers
summary: Industry mechanisms, critical boundaries and evidence for convenient one-agent deployment and tens of thousands of actual concurrent executions.
---

# One Agent Through Enterprise Execution

## Scope and status

Research date: **2026-11-05**. This study examines convenient operation with one
actually executing agent and growth to tens of thousands of concurrently
executing agents, including native Desktop and hosted workflow consistency.
The product requirement belongs to the Orchestrator's
[canonical execution target][o-target]; this shared evidence does not adopt an
ADR, change process placement, close an open decision, or qualify a release.

Three independent first-pass researchers examined industry mechanisms, workflow
evidence, and product boundaries. Two subsequent critics checked those findings
and the proposed documentation against the same owner vision. Evidence classes
below distinguish current primary documentation, inspected versioned source,
rechecked historical execution evidence, inference, and unmeasured product work.
No new engine execution, provider fleet, installer or performance campaign was
run for this study. Documentation changes introduce no production code.

| Inspected product basis | Revision and authority limit |
| --- | --- |
| Orchestrator main | `5a8496ce711909e381c5bc817fff5500be9a1761`; owns current profiles, roles and qualification gates |
| Platform main | `7f6eb3746c07dc01751c29a8dbc62e50b5f7ad6d`; owns managed product authority and bindings |
| Agent Runtime main | `ab0387c02fe75ed0c9bb456caaad9a6d2723795b`; owns technical execution and its v3/C0–C3 delivery contracts |
| Organization standards main | `0b44c64c824f536bd1b085341e7669bcc64ef124`; owns shared practices and navigation, not product architecture |
| Native workflow adoption proposal | [Open PR #90][pr90], head `0af892165a023a274302f89b47ba514ab2915e59`; contains owner-accepted ADR-0116, but was **unmerged** when inspected |
| Shared research parent | PR #1 head `d7c9e9ed5027563d92bc2c810ed899bbb04c67d1`; existing corpus remains a draft, with portable admission limits unchanged |

## Assessment

The architecture remains a credible direction for **one product implementation
with several qualified deployment sizes**. Shared domain behavior, application ports,
authority and recovery semantics matter more than identical process counts or
configuration. Industry examples support this approach; they do not prove our
fixed local cost or our active-agent capacity.

Keep the selected coarse process boundaries from each capability's first
delivery. Start only the implemented capabilities required by the selected
profile and its outstanding obligations. Increase bounded role replicas,
worker pools and infrastructure capacity as measured demand grows. Do not
create an Orchestrator service, sidecar, SQL pool or durable subscription for
each agent. AR/provider execution can still require a dedicated process,
sandbox or workspace: that cost must be admitted and measured, not assumed away.

For durable workflows, preserve the native Temporal selection on PR #90 and
complete its product qualification. A second local engine remains a contingency
if a representative optimized package fails an approved local budget. The older
OpenWorkflow-first ordering on main is historical evidence preceding that
proposal; it is not a reason to repeat the completed engine comparison.

## Evidence and counterevidence

### Industry mechanisms that transfer

| Case and evidence class | Mechanism worth reusing | Limit or counterexample |
| --- | --- | --- |
| [Temporal Workers][temporal-workers], documented | Shared Workers execute tasks for many durable workflows; parked work does not require a resident execution slot | Workflow count, poller count and provider-agent concurrency are different. Cache/replay, history, DB capacity and actual provider occupancy remain bounded resources |
| [Ray resources][ray-resources], documented | Logical resource claims guide admission; physical enforcement is a separate responsibility | A CPU claim does not stop a task creating extra threads or retaining excessive memory. Agent Teams should preserve AR resource/custody contracts rather than adopt a second generic execution control plane |
| [JetStream worker pools][nats-pools], documented | Several workers pull from one semantic durable consumer; `MaxAckPending` is consumer-wide | Extra replicas can enlarge prefetch and redelivery debt. Broker delivery does not establish business idempotency, tenant fairness or physical resource release |
| [Loki deployment modes][loki], documented | Common components and storage contracts support different physical placements | Loki's single-process mode is not permission to collapse Agent Teams' accepted role boundaries. Each additional supported topology has a maintenance cost |
| [AWS constrained-service pacing][aws-pacing], documented case study | A smaller control plane controls the pace even when a larger fleet initiates connections | Reconnect, authentication and catch-up bursts can overwhelm a healthy steady-state design. Reuse bounded pulls, existing credits and retry budgets; do not invent a new bidirectional control framework |
| [AWS cells][aws-cells] and [partitioning][aws-partition], documented guidance | Finite, testable scaling units restrict failure scope; partition keys must accommodate a large customer | Tenant-only partitioning can make one hot tenant the ceiling. Cells do not remove globally shared database, authority or quota bottlenecks; do not introduce cells before measurement demonstrates the need |

These are mechanism comparisons, not a throughput ranking. Ray actors may own
dedicated processes; thousands of actors do not demonstrate cheap multiplexing of
thousands of provider processes. Loki log-volume thresholds are not agent
capacity. AWS examples do not require object storage or cloud dependencies in a
Fully Local installation.

### Existing Temporal dispatch features before a custom scheduler

Read-only inspection of Temporal Server **1.32.1**, commit
`af08a5e5f2dd40f545f2afac7780daaa6987001e`, found
`matching.useNewMatcher` enabled and `matching.enableFairness` disabled by
default in the [dynamic configuration source][temporal-config-source]. The
MIT-licensed server contains the mechanism. SDK **1.24.0**, commit
`1fd1c81a0383f5f5c7923dd735472c7d1ffdc867`, defines and serializes
`priorityKey`, `fairnessKey` and `fairnessWeight` in its
[priority contract][sdk-priority] and workflow/activity paths. This establishes
API availability at the researched pins, not executed behavior or integration.

Current [priority/fairness documentation][temporal-fairness] describes opt-in
self-hosted configuration and paid Cloud availability. Priority precedes
fairness; fairness approximates dispatch share within a priority tier and queue
partition. It does not account for execution duration or occupied resources.
Changing fairness mode with an existing backlog has a drain transition.

Therefore the mechanism is a credible candidate for an existing task-dispatch
policy port. It does **not** by itself satisfy OD-033's finite maintenance
grant-opportunity bound under continuous higher-priority arrivals, reserve SQL
connections or execution slots for cancellation, or replace AR admission and
canonical occupancy. Test the owning policy against the exact mechanism before
adding custom fairness machinery. A new generic scheduler is not justified by
the current evidence.

### Matching control-write acknowledgement is per intent, not per batch — 2026-12-07 (E2/E3/C2)

**Status: Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** Potential P0 for acknowledged durable configuration changes under overlapping owners; not evidence of a lost Workflow Activity or a tenant-isolation breach. Scope: OSS Temporal Matching task-queue user data (e.g. worker routing metadata), not business state or the Cloud service. Existing evaluation IDs, owner routes and accepted engine selection remain unchanged.

**Report and diagnosis.** [Temporal #13133, Nov 17](https://github.com/temporalio/temporal/issues/13133) reports a deterministic SQLite-backed component reproduction at the [reported source pin 170fb83d](https://github.com/temporalio/temporal/commit/170fb83dca48fe82d69aa3ec3b6fe25acfc1791b): two managers submit distinct payloads from version 1 into one namespace batch; only B persists, but A and B both receive success and cache different payloads at version 2. The reporter also observes that refreshing A does not replace its equal-version cache, and that a later fixed-payload write passes CAS; loss of a specific routing field and real multi-node ownership handoff were not reproduced. No issue comments were returned. Read current main [c973d3f2](https://github.com/temporalio/temporal/commit/c973d3f23eacddea94d872aad63335fc4008d59c): [batch map](https://github.com/temporalio/temporal/blob/c973d3f23eacddea94d872aad63335fc4008d59c/service/matching/matching_engine.go#L3578-L3599) retains the last payload per key, [shared result delivery](https://github.com/temporalio/temporal/blob/c973d3f23eacddea94d872aad63335fc4008d59c/common/streambatcher/batcher.go#L177-L189) returns the same error to each caller, [RPC](https://github.com/temporalio/temporal/blob/c973d3f23eacddea94d872aad63335fc4008d59c/service/matching/matching_engine.go#L3173-L3210) tests the per-item Applied flag only when the shared persistence error is non-nil, and [cache refresh](https://github.com/temporalio/temporal/blob/c973d3f23eacddea94d872aad63335fc4008d59c/service/matching/user_data_manager.go#L422-L450) short-circuits equal revisions. Similar [map conversion](https://github.com/temporalio/temporal/blob/af08a5e5f2dd40f545f2afac7780daaa6987001e/service/matching/matching_engine.go#L2975-L2997) and [conditional RPC acknowledgement](https://github.com/temporalio/temporal/blob/af08a5e5f2dd40f545f2afac7780daaa6987001e/service/matching/matching_engine.go#L2575-L2608) are present at the earlier 1.32.1 evidence pin; the whole affected path at that release and our deployed profile are not qualified here. Source supports the reported mechanism; actual overlapping ownership, frequency, consequences in a live cluster and first affected/fixed release remain unknown.

**Proposed fix and counterevidence.** Open [PR #13134 at fee5ecb7](https://github.com/temporalio/temporal/tree/fee5ecb7c9daccee983513b69243434b34c52d94) switches to per-item results, returns retryable Unavailable to superseded requests, and preserves one persistence call per batch. Production and relevant regression-test patch sections of all three files inspected. The [new tests](https://github.com/temporalio/temporal/blob/fee5ecb7c9daccee983513b69243434b34c52d94/service/matching/user_data_batch_test.go) check payload/version equality for acknowledged requests, one call for distinct keys, same-key loser/resend, and two real managers in one process with SQLite CAS; a test double observes replication requests. Tests expressly do not run client retries, and cancellation after admission can still allow a write. No review comments returned; author-reported race-enabled tests, not independently executed. Open/unmerged candidate, not a released repair. A single manager locks across writes, so ordinary sequential updates do not establish reachability. Distinct from the out-of-order derived observation callback studied in [unmerged #67, exact head](https://github.com/agent-teams-ai/engineering-research/blob/f1c3c9797671b98a0f9ea6bf22d2fda3cc5b412b/docs/studies/composition-and-scale-evidence.md#latest-state-callbacks-start-order-is-not-commit-order--2026-12-06-e2e3c2): here the losing request can receive a false successful engine RPC before projection; this is not business authority.

**Owner fit and proportionality.** [Accepted ADR-0116](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/decisions/0116-native-temporal-for-fully-local-durable-workflows.md) keeps Temporal behind owned ports and requires exact release qualification. [Open OD-005](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-005-temporal-workflow-boundary.md) retains application receipts, expected revision, registration readiness and reconciliation; Temporal history owns scheduling progress only. Do not transfer a successful engine/configuration RPC into proof of business authority or claim that application receipts repair Temporal internals. Existing [Orchestrator #159 at 2935dde](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/159) actual three-file patch tests lost publication response after PostgreSQL commit, historical result replay and disable/remove tombstones; it is useful scoped evidence of receipt readback, not Matching configuration correctness. Compare (a) retain current architecture, verify the exact selected engine routing configuration/readback before admitting overlapping dynamic updates and preserve owner-local per-intent outcomes, U9/N9/C3; (b) simplest scope restriction, retain static/pinned registration or a single authorized configuration writer until the dynamic multi-owner profile is qualified, U8/N8/C2. A single writer reduces the stated overlap exposure, but does not qualify the underlying engine or eliminate ambiguous responses. No new scheduler, generalized batching gate or proprietary fork; no engine re-election. Scores are ordinal confidence in fitness / expected reliability / implementation-maintenance complexity (higher C worse), conditional on profile and correct implementation, not probability or measured reliability; no product implementation LOC assigned to unselected scope. Late change cost is high only where published acknowledgement/version semantics or deployment routing ownership become durable dependencies. **Disposition: already covered by the ownership direction / prove when applicable; open question on selected Temporal release/profile.**

**Smallest falsifier.** In disposable exact-version Matching qualification, if the owner selects overlapping dynamic updates, submit two distinct payloads for the same queue from the same base version during supported ownership overlap; include an unrelated queue. Every successful control mutation must correspond to its own actual committed engine outcome, confirmed directly or by reconciliation; a receipt alone is not sufficient. The losing mutation must be explicitly rejected/unknown as appropriate; same revision cannot canonize two differing payloads. Restart/read back the actual selected engine configuration before admitting dependent dispatch; verify independent work still progresses. Contrast a sequential single-writer control. If the profile has no such dynamic update path, defer that cluster test rather than adding one. Never equate a timeout with failure-before-write. Neither a live cluster, tests of the upstream patch, product E2E, local Docs Protocol check nor an independent critic was executed here; this is report + source + test inspection and a conditional owner inference.

### Partial batch failure must settle each admitted delivery — 2026-12-07 (E2/E4/C2)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Potential P0 before offering durable delivery with bounded recovery; already covered/prove under the accepted Orchestrator eventing boundary. Dapr is a reference counterexample, not the selected pub/sub path.

**Evidence and first critique.** [Dapr #11271, December 2](https://github.com/dapr/dapr/issues/11271) reports a default bulk subscriber waiting indefinitely for omitted response entries on handler error, duplicate response IDs triggering a repeated callback, and waits surviving subscription cancellation. No issue comments returned. Inspected current master [860dad44, enqueue/wait and immediate cancellation L67–151](https://github.com/dapr/dapr/blob/860dad446d9d307facdbb0e85151834895d91954/pkg/runtime/pubsub/default_bulksub.go#L67-L151), [batch cancellation L195–199](https://github.com/dapr/dapr/blob/860dad446d9d307facdbb0e85151834895d91954/pkg/runtime/pubsub/default_bulksub.go#L195-L199) and [flush L255–285](https://github.com/dapr/dapr/blob/860dad446d9d307facdbb0e85151834895d91954/pkg/runtime/pubsub/default_bulksub.go#L255-L285). The error branch iterates supplied entries rather than all pending callbacks; the callback closes a per-delivery channel. This establishes the mechanism under stated handler inputs, not a broker outage or lost committed event. Open [PR #11272](https://github.com/dapr/dapr/pull/11272), exact [head ad030d1d](https://github.com/dapr/dapr/tree/ad030d1d0268bbf067a1bc76678ab38116b38f86), both production/test patches inspected: buffered result channel, cancellation-aware waits, queue drain and per-ID callback tracking. Tests assert omitted/empty responses, duplicate count, cancellation and immediate queue drain; duplicate conflicting outcomes are first-wins in the candidate, not a universally safe business result. A wait returning canceled cannot prove the handler did not commit. The [author comment](https://github.com/dapr/dapr/pull/11272#issuecomment-7380506335) requests review/CI approval; no maintainer acceptance, released fix, independent execution or real-broker end-to-end proof established.

**Owner fit, alternatives and second critique.** [Accepted Eventing and Reliability at a151c6c8, L290–311](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/architecture/eventing-and-reliability.md#L290-L311) and [L510–556](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/architecture/eventing-and-reliability.md#L510-L556) select JetStream and owner-local inbox/commit-before-ack; Dapr is private RPC only, not pub/sub. A — keep this architecture; if adapter batches admitted deliveries, preserve per-delivery outcome, make unsettled entries recoverable and bound waiting/teardown (U9/N8/C3: direct fit, conditional on adapter behavior and broker recovery). B — use per-message processing without custom batch-level settlement until batching is justified (U9/N8/C2: simpler accounting, possible throughput cost). Do not infer that a batch response or a local callback is durable acceptance, or copy first-wins behavior; do not introduce a generic settlement service. Late exposure lies in published batch receipt semantics, admission lifetime and consumer ownership, only if batching becomes a contract. Prerequisite: selected adapter/profile and its existing ack/error rules. Smallest falsifier: within one bounded pull, commit A, fail B before commit, omit C's result, duplicate/reorder a completion and cancel while another item waits; every accepted item has truthful terminal or recoverable pending evidence, no duplicate release, A is not applied twice, B/C are never falsely acknowledged, subsequent independent work progresses after recovery. No new gate; defer Dapr bulk subscriber itself.

### Retry exhaustion is a progress outcome, not merely a timer setting — 2026-12-07 (E2/C2/D4)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Potential P0 for shared delivery progress under failed transactions; already covered/prove, not a proposal to adopt Dapr outbox.

**Evidence and first critique.** [Dapr #11267, December 1](https://github.com/dapr/dapr/issues/11267) reports v1.19.2, a failed state transaction after internal publication, missing outbox state, retry spin and occupied workers, including reported Redis and in-memory observations; no issue comments returned. Current master [860dad44, L241–267](https://github.com/dapr/dapr/blob/860dad446d9d307facdbb0e85151834895d91954/pkg/runtime/pubsub/outbox.go#L241-L267) publishes an internal message before returning state operations; [L318–353](https://github.com/dapr/dapr/blob/860dad446d9d307facdbb0e85151834895d91954/pkg/runtime/pubsub/outbox.go#L318-L353) constructs a retry policy literal without Stop and only classifies discard/reject after Retry returns. [go.mod L11](https://github.com/dapr/dapr/blob/860dad446d9d307facdbb0e85151834895d91954/go.mod#L11) pins backoff v4.3.0; [library constructor and NextBackOff](https://github.com/cenkalti/backoff/blob/v4.3.0/exponential.go#L86-L101), [exhaustion](https://github.com/cenkalti/backoff/blob/v4.3.0/exponential.go#L169-L179), [Stop constant](https://github.com/cenkalti/backoff/blob/v4.3.0/backoff.go#L34-L42) and [Retry](https://github.com/cenkalti/backoff/blob/v4.3.0/retry.go#L84-L116) establish why zero is a retry interval rather than the -1 stop sentinel. Open [PR #11268](https://github.com/dapr/dapr/pull/11268), [head e97a4bcd](https://github.com/dapr/dapr/tree/e97a4bcd15ace47b627db712284229c34823f58d), all three patches inspected: constructor preserves tuning and initializes Stop; unit tests assert return, fewer than 20 lookups, no publication, both discard settings; in-memory HTTP integration tests failed transaction then later successful delivery. The integration uses discard=true and does not prove bounded repeated broker redelivery for discard=false. The constructor is a useful repair but not a deadline on an uncooperative store call or cancellation of every sleep; [library context adapter](https://github.com/cenkalti/backoff/blob/v4.3.0/context.go) defaults to Background for a bare policy. Author-reported CPU/worker counts, tests and restart behavior are not our measurement; PR open, first fixed release unknown.

**Owner fit, alternatives and second critique.** [Accepted Eventing at a151c6c8 L249–288](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/architecture/eventing-and-reliability.md#L249-L288) prohibits publication before persistence commit; [L543–555](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/architecture/eventing-and-reliability.md#L543-L555) retains one retry budget/deadline per logical operation and [L731–744](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/architecture/eventing-and-reliability.md#L731-L744) forbids unbounded unknown failure retries. Therefore the precise precommit Dapr incident is outside the selected durable topology. A — keep owner transaction + committed-record relay, existing bounded attempts and retry classification; prove actual slot release and independent progress on exhaustion (U9/N9/C3: direct accepted fit, operational proof still needed). B — simplest selected profile with bounded serial attempts and explicit incident/owner reconciliation rather than a custom retry scheduler (U8/N8/C2: fewer mechanisms, lower concurrency). Neither timeout nor missing row alone proves an external operation did not commit; never discard accepted work on this basis. Late exposure is in durable retry/unknown receipt and worker ownership, not the choice of backoff constructor. Prerequisite: exact selected outbox/JetStream and private RPC profile, documented transient/terminal classifications. Smallest falsifier: roll back A's state+outbox, commit B, then inject a persistent dependency failure for an admitted C; A produces no durable integration event, C stops starting new attempts by the declared deadline, returns or records the bounded wait outcome, and releases the worker slot only on confirmed settlement (otherwise retains explicit bounded custody/quarantine debt); unrelated B/D continue where independently available capacity and dependencies permit, restart does not reset the logical retry budget into a hot loop. Existing [Orchestrator #159 at 2935ddea](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/159) three-file patch was inspected: a disposable publisher dies after observed PostgreSQL commit; readback and original attempt replay survive disable/remove. This is useful for ambiguous outcome but neither tests this relay budget nor qualifies production Host; the ReviewRouter comment reports incomplete coverage, not independent approval.

### Partial output does not establish a successful producer attempt — 2026-12-07 (E4/E5/D4)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. P1 for truthful execution evidence; P0 only where success triggers consequential dependent work. Already covered/prove by the Runtime F02/F08 boundary; Ray Data is reference infrastructure, not a selected agent executor.

**Evidence and first critique.** [Ray #68902, December 7](https://github.com/ray-project/ray/issues/68902) reports a producer emitting a block then failing to serialize metadata; two tasks, error budget one, valid sibling returned, failed task count incorrectly zero. Report pins Ray Data 85a0b259ce and Core wheel eb50407602 on macOS arm64, Python 3.12. Inspected current main [47eaeb5a, threaded fetch L346–411](https://github.com/ray-project/ray/blob/47eaeb5ac58484bbe5619d54d10c452f9560e87a/python/ray/data/_internal/execution/metadata_fetcher.py#L346-L411) and [terminal callback L604–628](https://github.com/ray-project/ray/blob/47eaeb5ac58484bbe5619d54d10c452f9560e87a/python/ray/data/_internal/execution/interfaces/physical_operator.py#L604-L628): fetch failure is routed separately as a block error; the postponed done callback uses task_error, so success can be reported absent producer-error propagation. Open [PR #68903](https://github.com/ray-project/ray/pull/68903), [head d0801969](https://github.com/ray-project/ray/tree/d080196962c4ab0d61fe1b65dbfaf2ac614126fd), five changed-file patches inspected: binds RayTaskError to its producer, preserves tracked reconstructable loss, records error and drains before callback; tests cover inline/threaded/fallback, earlier valid output before failure, exactly one callback, failed-task metric and lineage reconstruction. [Separate contributor reproduction](https://github.com/ray-project/ray/pull/68903#issuecomment-7476035548) reports Linux overlay testing changed the failed count 0 to 1, not a released or our independently reproduced result. A permitted block error is not necessarily a producer failure; do not mark every decoder error as failed execution. The issue reports a possible wrong success-only lineage eligibility; that downstream path was not separately traced here, and no lineage corruption was demonstrated; cross-host behavior and released fix unknown.

**Owner fit, alternatives and second critique.** Runtime [foundation plan at f094a6fa F02/F08](https://github.com/agent-teams-ai/agent-runtime/blob/f094a6fa1632fadc20c0ce421f6977d449968915/docs/architecture/agent-runtime-greenfield-foundation-plan.md#L210-L224) separates acceptance/dispatch/execution/output drain/release and requires truthful readable completion; [L257–280](https://github.com/agent-teams-ai/agent-runtime/blob/f094a6fa1632fadc20c0ce421f6977d449968915/docs/architecture/agent-runtime-greenfield-foundation-plan.md#L257-L280) separates cancellation and uncertain acceptance. A — retain existing lifecycle and evidence contracts; keep partial output as evidence while terminal outcome comes from the authoritative attempt (U9/N9/C3: direct fit, provider qualification needed). B — for unsupported partial-result continuation, allow only complete committed results to authorize dependent work, retain partial outputs diagnostically per policy (U8/N8/C2: narrower useful scope and lower adapter complexity). No universal lineage subsystem or new states required; late cost arises if output completeness and terminal attempt identity collapse in the public result contract. Prerequisite: admitted streaming provider and owner-defined partial result policy. Smallest falsifier: A emits valid partial output and fails before completion metadata, B completes independently; drain/reconnect/replay; preserve A's visible partial evidence and failed/unknown terminal outcome, never report A as successful or release dependent work based on that fiction, preserve B's completion, account each admitted attempt once. A permitted block-level error and a recoverable transport loss are separate controls; local output draining or a caller timeout alone never releases physical custody. No competitor tests or product E2E run in this iteration.

### Scoped child identity must survive workflow command validation — 2026-12-07 (E3/E4/S1)

**Status: Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** P1 before freezing a cross-scope child/cancellation contract; potentially P0 for progress of an admitted workflow. [Temporal OSS #13331, Nov 26](https://github.com/temporalio/temporal/issues/13331) reports a failing workflow-task completion with cross-namespace commands enabled: parent in A has a previously started child x in A; one task starts child x in B then requests cancellation of A/x with empty RunID (follow latest child run) and ChildWorkflowOnly. The test-only [d7628773](https://github.com/mfateev/temporal/commit/d76287734f65e0aca6a338b4662a28c4c302a0a8) is a reported reproduction, not a repair. At current main [5e2f9b63 handler](https://github.com/temporalio/temporal/blob/5e2f9b63c732c2698aeb5105c8acbcff2774b052/service/history/api/respondworkflowtaskcompleted/workflow_task_completed_handler.go#L1394-L1398) records the workflow ID alone, and [validator](https://github.com/temporalio/temporal/blob/5e2f9b63c732c2698aeb5105c8acbcff2774b052/service/history/api/command_attr_validator.go#L300-L302) checks that key despite receiving targetNamespaceID (S). Open [#13333 at 77990132](https://github.com/temporalio/temporal/tree/779901323e81c457a84146ba665d893fa4a4b47a) changes the set to namespace ID plus workflow ID at both ends; inspected all three changed files including unit controls (T). No released repair established. [A separate contributor's Dec comment](https://github.com/temporalio/temporal/pull/13333#issuecomment-7465191231) reports original functional test failing before and passing after, and a mutation of the handler's target namespace to parent namespace escaping unit tests but failing the functional test. This is third-party reported execution, not our independent test.

**Diagnosis challenge.** This is false rejection, not cancellation of the wrong child or evidence of a tenant breach. The unit test manually constructs the map; it cannot falsify the actual producer/consumer mapping defect. A namespace is an engine routing identity, not automatically the application's tenant or grant. Empty RunID has specific continuation semantics in the reported SDK; adding an arbitrary run ID could break legitimate continuation. Same-namespace start/cancel remains intentionally rejected in this validator. Exact first affected version, hosted behavior and our profile exposure unknown.

**Necessity challenge — already covered/prove existing owner scope; defer cross-namespace commands unless the owner selects them.** Current Orchestrator [OD-012 scope/admission](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-012-identity-authorization-tenant-isolation.md#L35-L55) and [OD-005 application boundary](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-005-temporal-workflow-boundary.md#L54-L74) provide the existing route. A: keep canonical scoped application identities, authorize the exact target, translate to the engine's scoped execution/continuation identity at the adapter (U9/N8/C3: direct fit, reliability conditional on actual mapping and lifecycle test). B: initial profile uses only admitted single-namespace commands; reject unsupported cross-namespace composition, no new abstraction (U9/N9/C1: narrow scope only, not a solution for an advertised cross-namespace feature). Prefer B until demand, A for existing scope correctness regardless. Late cost: rewriting durable child references, cancellation receipts and migration of reused IDs. Smallest falsifier if cross-namespace profile is admitted: same logical child name in A/B, one task starts B and cancels already-running A; verify A's authorized cancellation, B's independent progress, and reject unauthorized target separately. Include child Continue-As-New and same-namespace rejecting control; require real handler path rather than a fabricated set. [Runtime #273 b0f235b](https://github.com/agent-teams-ai/agent-runtime/tree/b0f235b20de215a236a09c5fad1c156c5be9314d) test-only patch binds a claim to a Host boot; not a cross-scope cancellation proof. Prerequisites: owner-approved profile, exact engine pin, mapping and test cluster. P/T LOC and days unknown until that profile is selected; no third credible option requiring a new owner.

### Ordered schedule intent cannot be reduced to the latest pending state — 2026-12-07 (E2/E4/E5/D5)

**Status: Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** P1 before exposing an ordered schedule-control contract; potential P0 for missing mandatory execution. [Temporal OSS #13538, Dec 4](https://github.com/temporalio/temporal/issues/13538) reports dev server 1.32.2 / Go SDK 1.51.0: accepted update(paused=true) then unpause in one scheduler workflow task leaves it paused; trigger then unpause can lose trigger. Separate-task control succeeds; [another contributor's report](https://github.com/temporalio/temporal/issues/13538#issuecomment-7414303297) reports 50 failures in 50 trials of each same-task case on d5554bc2, with 50 passes in 50 trials of the separate-task control (not a production failure rate). Current main 5e2f9b63 [single slots and drain](https://github.com/temporalio/temporal/blob/5e2f9b63c732c2698aeb5105c8acbcff2774b052/service/worker/scheduler/workflow.go#L895-L965) and [patch-before-update](https://github.com/temporalio/temporal/blob/5e2f9b63c732c2698aeb5105c8acbcff2774b052/service/worker/scheduler/workflow.go#L1226-L1235) support the mechanism (S). Open [#13543 at a65252da](https://github.com/temporalio/temporal/tree/a65252dafebe9b652bc9fc1021aaf9c6ee9c2142) introduces opt-in scheduler behavior v15, queues update/patch callbacks, drains around start activity and before continue-as-new; preserves legacy behavior below v15 and leaves the [default policy version](https://github.com/temporalio/temporal/blob/a65252dafebe9b652bc9fc1021aaf9c6ee9c2142/service/worker/scheduler/workflow.go#L246-L268) at TriggerImmediatelyTimestamp (not v15); activation is an explicit override per PR description. All five changed paths identified; inspected three text patches including [workflow tests](https://github.com/temporalio/temporal/blob/a65252dafebe9b652bc9fc1021aaf9c6ee9c2142/service/worker/scheduler/workflow_test.go) for both orders, separate-task control, two patches, pending start and legacy behavior, plus replay-test registration (T). Two compressed replay histories are listed but their bytes were not inspected. No fixed release or independently executed tests established.

**Diagnosis challenge.** Signal acceptance does not necessarily promise immediate application. Coalescing superseding snapshots may be valid when explicitly documented; a distinct trigger action is not a replaceable snapshot. [Upstream review](https://github.com/temporalio/temporal/pull/13543#discussion_r4801667802) identified selector drain order versus receipt order. Current patch adds a pending-start selector and a reverse-order test; the author reports the targeted tests passing 50/50 after that change, but the thread remains unresolved. Append order still follows callbacks on two channels; the inspected tests do not establish a universal total order across all buffered interleavings. This is a residual proof question, not a newly reproduced counterexample. Treat the repair as candidate, not proof. Its version gating and legacy controls are a useful positive pattern: changing deterministic historical behavior can itself break replay. Exact supported rollout/rollback window and workload limits remain unknown.

**Necessity challenge — already covered/prove application command contract; defer native scheduler-specific policy.** Current [OD-005](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-005-temporal-workflow-boundary.md#L35-L74) separates application APIs/receipts from Temporal signals and leaves workflow state/schema/versioning to the owner. Accepted [Eventing ordering](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/architecture/eventing-and-reliability.md#L81-L115) and [ordering scope](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/architecture/eventing-and-reliability.md#L139-L166) distinguish commands and derived event order. A: existing owner serializes or revision-checks admitted non-commuting intents per target and returns individual receipts; qualify selected adapter replay (U9/N8/C3: strong fit, conditional on owner transaction and pinned adapter). B: minimal initial API admits one outstanding mutation per target or returns explicit conflict; no promise of concurrent ordered commands (U8/N9/C2: narrow guarantee, not equivalent throughput). Prefer A where ordered commands already promised; B for an otherwise unneeded schedule surface. No new general scheduler, global sequence or protocol field. Late cost: persistent intent/receipt meaning, published API ordering, historical replay/migration. Smallest falsifier: same target receives accepted pause update then unpause and distinct trigger while worker delayed; after restart verify declared per-intent outcomes, final revision and exactly one trigger effect; reverse order, explicit conflict/duplicate, historical replay across version boundary, and bounded backlog are controls. [Orchestrator #159 2935ddea](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/2935ddeaf8d769cf327390aeaad0c939cc455d2a) tests a committed publication receipt after a killed publisher, not ordered scheduler commands. Prerequisites: selected scheduling surface, exact engine/version policy, owner receipt and order contract. P/T LOC and days unknown until fixture/profile selected; no third credible option requiring additional infrastructure.

### The two ends have different cost drivers

The minimum useful composition pays for selected native infrastructure and
application roles before its first provider operation. Large deployments pay
for execution occupancy, observation volume, contention, fanout and recovery.
The following are accounting models, not measurements:

- Resident cost consists of selected fixed components, real execution processes
  and bounded caches/buffers. Reducing UI memory alone does not establish the
  complete Desktop footprint.
- Observation ingress depends on executing agents, measured events per agent
  and event bytes. Indexes, WAL, replication, projections and retention add
  costs; token or transcript traffic should not become unbounded workflow history.
- SQL connections sum across instantiated pools, roles, replicas, versions,
  rollout overlap, background handlers and maintenance. A safe per-process
  default can be unsafe for the deployment.
- Useful throughput depends on offered load, execution duration and turnover.
  A sustained concurrency count can coexist with unbounded output or cleanup
  debt and therefore cannot establish sustainable capacity.

The [AR fleet qualification charter][ar-charter] already owns the stronger
campaign contract: useful completions, offered-load model, bounded outstanding
work/output/cleanup, cancellation and settlement, and recovery or drain. Apply
that evidence alongside the O workload model. Neither controller simulations
nor parked workflow counts substitute for actual provider execution evidence.

### Native Temporal: same engine, bounded evidence

PR #90's [ADR-0116][adr116] selects full native Temporal backed by PostgreSQL.
Main OD-035 was still open at the inspected revision. Preserve this distinction
until the owning adoption PR is integrated.

The exact Server 1.32.1 [entrypoint][temporal-entry] and
[service defaults][temporal-services] permit frontend, history, matching and the
internal worker service inside **one server process**, or separate selected
services. The retained fixture uses that full server plus a separate TypeScript
application Worker. The internal worker service is not that application Worker.
This is not the SQLite development server. The exercised PostgreSQL setup needs
neither an Elasticsearch deployment nor a Temporal UI to execute workflows.
The native binary deployment path is also [documented upstream][temporal-deploy].

This gives a legitimate compact server composition and a distributed server
composition within one engine family. It does not merge O's role processes,
provide local HA, or prove automatic migration of a live local Target to cloud.

The retained [manifest][manifest], [matrix][matrix] and raw results were reread.
All **22 retained source hashes and 32 retained evidence hashes** were recomputed
and matched. That proves byte agreement with the manifest, not a new execution
or independent attestation of the historical CI infrastructure.

| Historical evidence | What it supports | What it does not support |
| --- | --- | --- |
| Corrected native CI on Linux x64, macOS arm64 and Windows x64 | Actual engine/Worker/PostgreSQL component execution and named recovery/replay scenarios; Windows records a POSIX suspension-probe skip | Signed installed package, every architecture, full product security/lifecycle or capacity |
| Temporal 1.32.1, SDK 1.24.0, Node 24.21.0, PostgreSQL 18.4 | An exact exercised component tuple | Compatibility with the later Node 26 repository tooling baseline |
| 80 parked waits with task concurrency four and one control sample | Parked waits can release task slots in that fixture | Capacity for 80 or 10,000 actually executing agents, or complete starvation freedom |
| Linux snapshot: server RSS 153,852 KiB plus Worker RSS 375,756 KiB | Approximately 517.2 MiB sum of reported RSS observations in that fixture | An idle minimum, aggregate private memory, an optimized production package or the full Desktop footprint |

The snapshot excludes PostgreSQL, O roles, NATS, Dapr, Desktop, AR and providers;
the Worker bundles workflow code at startup. The official
[pre-bundling facility][temporal-bundle] is an optimization to measure in a
release-like package, not evidence for a predicted percentage saving. In the
same fixture the server held 20 default-store and five visibility connections.
Configured per-service pool maxima must not be read as whole-process limits.
The [Linux result][linux-result] and [fixture][fixture] preserve the exact scope.

### Lifecycle and semantic obligations that matter before growth

1. **Skipped Desktop releases.** Temporal's [upgrade procedure][temporal-upgrade]
   requires sequential minor upgrades and compatible schema steps. A user can
   skip application releases without making an arbitrary server-version jump
   safe. The existing Supervisor/engine owner needs a restartable authenticated
   upgrade plan, conversion completion, backup/restore and activation checks.
   Binary rollback alone does not roll back a migrated database. No fixed
   outage duration follows from upstream operational guidance.
2. **Old histories and the Worker runtime.** Exact SDK 1.24.0
   [requirements][sdk-requirements] list Node 20/22/24. O's Node 26 tooling default
   and OD-005's reference to the repository Node baseline need explicit runtime
   reconciliation. Do not silently downgrade tooling or claim Worker support.
   Replay must cover the oldest histories admitted by the supported update
   horizon, not just N/N-1 binaries: a dormant N-5 history can outlive four
   skipped Desktop releases. Existing version/drain and compatibility owners
   must bound this obligation.
3. **History and provisioning.** The fixture's four history shards are not an
   enterprise default. Upstream [configuration][temporal-shards] fixes the count
   at initialization. Same architecture does not prove that a tiny existing
   cluster can grow indefinitely through replicas alone. Select measured
   profile-specific provisioning and qualify migration when necessary. Use
   bounded history and [Continue-As-New][temporal-continue] without changing the
   semantic product Run or its occupancy rules.
4. **Wake correctness without polling amplification.** The retained
   [workflow fixture][workflow-common] checks state after a two-second wait in
   a recurring loop. If applied to 10,000 parked approvals, the idealized cadence
   is about **5,000 state-read Activities per second**, before retry and history
   costs. This is arithmetic about a research fixture, not a production defect
   or benchmark. Normal transaction/outbox wakes should trigger reconciliation
   of authoritative state. Removing polling must not consume a wake for a stale
   read or lose progress before registration, during read-to-wait, rollover or
   generation replacement. Keep bounded owner-specific reconciliation for
   delivery/restore gaps; do not add a general scheduler.
5. **One PostgreSQL process is not one atomic restore set.** The fixture has
   distinct Temporal default and visibility databases. PostgreSQL documents
   that [cross-database logical dumps are not synchronized][pg-dump]. Include
   every relevant application/engine store, configuration, compatible Worker
   artifact and generation in the existing recovery manifest and
   quiescence/reconciliation protocol. Verify a pending timer and an AR effect
   receipt after restore, with stale dispatch fenced. One successful application
   database dump does not establish complete product recovery.
6. **Durable idle is not execution while powered off.** Waiting can release
   task slots while required expiry, reconciliation and control work still
   needs a live or qualified wake owner. Current Temporal guidance includes
   Worker scale-to-zero exceptions; neither that feature nor durable timers
   guarantees waking a sleeping laptop. Define supported triggers and catch-up
   behavior while keeping offline operation free of a mandatory cloud service.

## Implications and limits

### Bind before the affected feature; measure before adding infrastructure

| Critical seam | Existing owner or decision | Concrete requirement / limit |
| --- | --- | --- |
| Shared semantics and process placement | O deployment profiles, ADR-0114/0115, first-materialization gate | Nine coarse roles are a map, not nine empty always-running packages. Each selected capability keeps its accepted isolation and lifecycle |
| Actual executing-agent count and sustainable turnover | O testing strategy and AR fleet charter/C0–C3 | Separate executing work from definitions, queues and parked waits; exercise useful completion and bounded cleanup debt |
| Hot tenant and hot Run | O Run/occupancy contracts, OD-003/006/033 and AR admission | Test many Runs within one tenant/team and the largest advertised Run; adding replicas cannot parallelize a conflicting invariant or justify artificial Run splitting |
| Pool, queue and reserved control budgets | Existing persistence, eventing, role and AR owners | Bound admission, payload bytes, prefetch, handlers and total pools; cancellation/revocation must progress through the actual saturated bottleneck |
| Retry, duplicate and uncertain external outcomes | Owner receipts, fences, outbox/inbox, OD-003/005 | Brokers and workflows do not establish exactly-once effects or prove that a timed-out predecessor stopped |
| Minimal useful native composition | OD-021/035/040 and reliability calibration OD-030 | Include selected infrastructure, authority and AR/provider execution in idle/start/first-use evidence; no hidden co-location or omission of pending obligations |
| Workflow runtime, updates and full restore | OD-005/021/035/040, pending PR #90 | Reconcile SDK/runtime support; admit oldest retained histories, engine stores and interrupted migration into existing lifecycle ownership |
| Local authority and AR store binding | OD-012 and owning O–AR integration | Local authority is real even without cloud IAM processes. O native PostgreSQL does not silently select the database for every reusable AR consumer |
| Reconnect and evidence growth | OD-014/038 and observation owners | Bound catch-up/replay, output and metric cardinality. Agent IDs belong in bounded evidence/traces, not unrestricted metric combinations |

Most rows are existing owned work, not newly discovered absent architecture.
The new explicit emphasis is that the **complete minimum useful deployment**
needs evidence alongside the loaded deployment. Exact cell count, autoscaler
tuning, premium pools, shuffle sharding and automatic resharding can wait for
measured bottlenecks. Stable owner identities, transaction locality, standard
contracts, backpressure, fences and bounded lifecycle obligations cannot.

Platform's authority and AR's technical execution remain separate. AR main
retains its reusable consumer direction of local/Desktop SQLite and hosted
PostgreSQL, while its first ordinary S2 selects PostgreSQL. The O-managed native
AR binding requires its own reconciliation; this vision does not rewrite AR's
storage choice. Likewise, provisional Keycloak/OpenFGA direction does not make
the whole cloud IAM stack mandatory locally. OD-012 still owns the admitted
local authority model and its enrollment, credentials, grants and recovery.

### Qualification using existing owners

| Profile or stress | Evidence needed |
| --- | --- |
| Minimum native / small-server composition | Cold installed start, readiness, ready idle, idle with a future obligation, first and sustained real execution; exact capabilities, full process inventory, hardware, versions, duration and aggregate/component resources |
| Hosted-target Desktop | No unused local DB, broker or workflow infrastructure; failures do not silently redirect commands to a local authority |
| Loaded active execution | Offered-load model, real provider/harness shape, useful completions and turnover, bounded pending/output/cleanup debt, observation bytes, connections and cancellation/settlement |
| Concentrated load | One hot tenant/team across independent Runs, heterogeneous durations and the largest advertised Run; observe locks, quota/occupancy contention and reserved control progress |
| Recovery and churn | Reconnect/catch-up, correlated restart, rollout overlap and overload recovery/drain; queued work must not merely move into unobserved local memory |
| Native lifecycle | Pending durable obligation plus active/unknown effect through supported sleep/wake, skipped update and interrupted restore; preserve receipts, generations and stale-predecessor rejection |

These observations refine existing qualification records. They do not require
all nine roles before a first bounded feature, a new benchmark framework, mass
paid-provider execution, or tests of prose. Numerical hardware/resource/SLO
budgets remain unapproved until calibrated with their owners. Fully Local means
no mandatory Agent Teams cloud dependency or manual engine setup; an explicitly
selected remote model provider can still require its own network connection.

### Workflow alternatives: scoped estimates, not an engine re-election

The preference for common native/hosted Temporal is an engineering judgment
supported by PR #90's component evidence and the owner's parity goal. Scores
are ordinal: reliability is expected robustness after qualification; confidence
is current supporting evidence; complexity rises with difficulty.

**The table prices only one representative local coordination adapter plus its
engine lifecycle/recovery/version integration.** Hosted Temporal, business
features, general Supervisor/package management, shared PostgreSQL/NATS/Dapr
distribution, AR/provider adapters, generated/vendor code, signed installers
and ongoing release operations are excluded. Counts are hand-maintained LOC,
not a promise of delivery time; uncertainty is at least roughly twofold.

| Local implementation, with Temporal hosted | Reliability /10 | Confidence /10 | Local complexity /10 | Integration LOC | Necessary tests/fixtures LOC | Configuration/migration integration LOC |
| --- | --- | --- | --- | --- | --- | --- |
| Full native Temporal + PostgreSQL, preferred accepted-on-PR direction | 9 | 7 | 8 | 1,500–3,200 | 2,200–4,500 | 200–500 |
| DBOS OSS + PostgreSQL locally, conditional contingency | 8 | 7 | 6 | 900–2,000 | 1,800–3,600 | 80–240 |
| OpenWorkflow + PostgreSQL locally, conditional alternative | 7 | 6 | 7 | 1,100–2,400 | 2,200–4,200 | 80–240 |

Smaller local adapter LOC is **not** an estimate of a cheaper whole product.
DBOS/OpenWorkflow add cross-engine semantic, versioning, retention and release
maintenance that this narrow table does not price. The table therefore cannot
rank total architecture cost or justify automatically selecting the shortest
adapter.

DBOS [recovery][dbos-recovery] and [versioning][dbos-versioning] make it a credible
contingency, but its separate Conductor product cannot be credited to OSS.
Retained 5.3.0 evidence includes buffered early messages and receipt-protected
recovery, as well as old-version stranding and waits occupying queue concurrency.
OpenWorkflow's [unbuffered signals][ow-signals] and [step-attempt bound][ow-retries],
plus the retained 0.11.0 version/change probes, require careful owner-state
reconciliation. These are scenario/version limits, not blanket claims that
either library is unsuitable for production.

A measured local budget failure would justify a successor-engine comparison.
Any engine change requires the owning explicit successor decision and equivalent
failure/version/lifecycle qualification. No
further owner decision is needed merely to record the one-agent through
enterprise vision. Supported minimum hardware, local resource/startup budgets,
update horizon and local authority remain existing owned choices to close
before their relevant release claims.

### Independent review disposition

The second round found no reason to reopen the nine-role map or native Temporal
direction. It materially strengthened this study and the O proposal by requiring
AR's sustainable campaign criteria, correct per-execution resource scope,
multi-database restore coverage, Worker runtime/history-horizon reconciliation,
strict-priority starvation limits, and wake/rollover race qualification.
All are mapped to existing owners above. No full-product benchmark, new
production gate, automated local-to-cloud migration or installed-release
qualification is claimed.

## Sources

Live upstream documentation was retrieved on 2026-11-05; named source versions
are pinned independently. Exact-pin source availability and inspected tests
are not executed qualification. The source/target distinctions and earlier
composition evidence in [Composition and Scale Evidence](composition-and-scale-evidence.md)
remain applicable. Review provenance and actual documentation checks are recorded
with the publication, separately from product evidence.

[o-target]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/architecture/deployment-profiles.md#concurrent-execution-target
[ar-charter]: https://github.com/agent-teams-ai/agent-runtime/blob/ab0387c02fe75ed0c9bb456caaad9a6d2723795b/docs/architecture/agent-runtime-greenfield-foundation-plan.md#111-fleet-qualification-charter
[pr90]: https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/90
[adr116]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/0af892165a023a274302f89b47ba514ab2915e59/docs/decisions/0116-native-temporal-for-fully-local-durable-workflows.md
[manifest]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/0af892165a023a274302f89b47ba514ab2915e59/docs/research/evidence/od035-2026-10-23/manifest.json
[matrix]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/0af892165a023a274302f89b47ba514ab2915e59/docs/research/evidence/od035-2026-10-23/native-ci/matrix.json
[linux-result]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/0af892165a023a274302f89b47ba514ab2915e59/docs/research/evidence/od035-2026-10-23/native-ci/temporal/ubuntu-24.04/results.json
[fixture]: https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/0af892165a023a274302f89b47ba514ab2915e59/scripts/research/od035/temporal
[workflow-common]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/0af892165a023a274302f89b47ba514ab2915e59/scripts/research/od035/temporal/workflow-common.ts
[temporal-workers]: https://docs.temporal.io/best-practices/worker
[temporal-config-source]: https://github.com/temporalio/temporal/blob/af08a5e5f2dd40f545f2afac7780daaa6987001e/common/dynamicconfig/constants.go#L1570-L1585
[sdk-priority]: https://github.com/temporalio/sdk-typescript/blob/1fd1c81a0383f5f5c7923dd735472c7d1ffdc867/packages/common/src/priority.ts
[temporal-fairness]: https://docs.temporal.io/develop/task-queue-priority-fairness
[temporal-entry]: https://github.com/temporalio/temporal/blob/af08a5e5f2dd40f545f2afac7780daaa6987001e/cmd/server/main.go
[temporal-services]: https://github.com/temporalio/temporal/blob/af08a5e5f2dd40f545f2afac7780daaa6987001e/temporal/server.go
[temporal-deploy]: https://docs.temporal.io/self-hosted-guide/deployment
[temporal-bundle]: https://typescript.temporal.io/api/namespaces/worker#bundleworkflowcode
[temporal-upgrade]: https://docs.temporal.io/self-hosted-guide/upgrade-server
[sdk-requirements]: https://github.com/temporalio/sdk-typescript/blob/1fd1c81a0383f5f5c7923dd735472c7d1ffdc867/README.md#requirements
[temporal-shards]: https://docs.temporal.io/references/service-configuration#numhistoryshards
[temporal-continue]: https://docs.temporal.io/develop/typescript/workflows/continue-as-new
[ray-resources]: https://docs.ray.io/en/latest/ray-core/scheduling/resources.html#physical-resources-and-logical-resources
[nats-pools]: https://docs.nats.io/learn/jetstream/worker-pool
[loki]: https://grafana.com/docs/loki/latest/get-started/deployment-modes/
[aws-pacing]: https://aws.amazon.com/builders-library/avoiding-overload-in-distributed-systems-by-putting-the-smaller-service-in-control/
[aws-cells]: https://docs.aws.amazon.com/wellarchitected/latest/reducing-scope-of-impact-with-cell-based-architecture/cell-sizing.html
[aws-partition]: https://docs.aws.amazon.com/wellarchitected/latest/reducing-scope-of-impact-with-cell-based-architecture/cell-partition.html
[pg-dump]: https://www.postgresql.org/docs/18/backup-dump.html#BACKUP-DUMP-ALL
[dbos-recovery]: https://docs.dbos.dev/production/workflow-recovery
[dbos-versioning]: https://docs.dbos.dev/typescript/tutorials/upgrading-workflows
[ow-signals]: https://openworkflow.dev/docs/signals
[ow-retries]: https://openworkflow.dev/docs/retries
