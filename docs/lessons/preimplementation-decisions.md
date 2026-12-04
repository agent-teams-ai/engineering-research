---
id: research.lessons.preimplementation
type: lesson
status: active
owner: research/maintainers
summary: Concrete alternatives and priorities inside existing Runtime, Orchestrator and Platform plans.
---

# Preimplementation Decisions

These decisions are bounded refinements inside existing product plans. They are proposed research follow-through, not a new cross-product release gate or a request to reopen accepted choices. Evidence is maintained in the [Paperclip dossier](../competitors/paperclip.md) and [composition and scale study](../studies/composition-and-scale-evidence.md); each product retains applicability and acceptance ownership.

## Priorities before the affected implementation

Current consolidation: **2026-11-27**, from the source-backed D/E cards and
[A9/A10 follow-through](#second-campaign-discriminate-the-remaining-design-decisions)
at [research checkpoint 9f5c0cbc](https://github.com/agent-teams-ai/engineering-research/tree/9f5c0cbc7581d74c28a331f33bc6a1b14d1956ee).
This is the short action index; the linked records retain alternatives and evidence.
P0 means before offering the affected guarantee, not before every unrelated delivery.

| Priority and boundary | Existing baseline | Remaining bounded action and owner |
| --- | --- | --- |
| P0: effect authority and recovery | Execution generations, unknown outcomes and one canonical writer already have owners. | Runtime/provider and Orchestrator OD-032 owners name the actual receiver fence and supported failure profile; retain original command ID/receipt through lost ACK, restore and stale-writer attempts. A lease-only provider cannot advertise receiver-enforced safety. See E2/E5 and A10. |
| P0: hard admission and physical release | C0-C3 already owns atomic grants, bounded fairness, control capacity and reclaim debt; Consumption Governance owns money. | Inventory each quota scope, transaction or finite share, physical resource and release receipt. Cover lease expiry while the process lives. When the selected scope spans independently admitted partitions, cover two partitions spending the last shared slot. Reuse C0-C3/D2; commercial reservations remain D1/OD-024. |
| P0: causal activation and bounded data | OD-033 and output/event owners already describe causal budgets, durable waits, replay and backpressure. | Choose the dependent wait/wake protocol; cover self-wake without progress, explicit user stop, unknown effect and stale replay. Name count/byte/time limits and real DB/RPC/provider resources reserved for cancel/renew/reclaim. Owners: OD-033/026/027, output owners and Runtime S2/C0-C3; D3/A10. |
| P0 when extending live-update profiles | The finite cooperative LMU profile is retained; streams, self-handover and recyclable realms are separate extensions. | LMU and the EF loader/Host owner select the relevant A9 mode. Specify lifetime through actual stream consumption, detached self-update intent, original cleanup and cumulative evaluation budgets. Logical retirement does not promise Node ESM unloading. |
| P0 before selective replacement | GM owns composition facts; LMU owns the replacement plan. The finite whole-composition profile does not require minimal-subgraph replacement. | The LMU planner compares old/new dependencies, bindings, resource owners and compatibility. Preserve unrelated/shared owners; include affected dependants outside one root closure. Use A10's A/B/C/D case; no second graph compiler. |
| P0 before durable plugin/state contracts | Artifact identity, installation permission, runtime authority and versioned state are separate; owner invariants remain authoritative. | State and extension owners define the compatibility horizon, old readers/writers, replay/cleanup paths and allowed migration. Rollback uses fresh authority. Name actual containment for an untrusted profile; a signature or Worker alone is insufficient. Use E6, EF OD-003 and Orchestrator OD-043. |
| P0 before hosted partition/routing schemas | ADR-0079/0048/0065 retain placement, logical transfer and successor ownership. | Orchestration Scope retains project-to-runtime binding authority. Record stable logical identity, initial placement scope and hot-tenant workload before physical keys. A future cross-cell move separately preserves receipts, deduplication, custody and pending obligations; no implicit active-Run relocation. Owners: deployment/OD-038/039, Platform installation and AR C0; A9. |

### Dec 3: critical contract counter-review — first cross-source pass

**Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven Agent Teams defect, implementation authorization or qualification claim.**

**Status: research proposal, not accepted product policy.** Reviewed 2026-12-03; new organization only, excluding the legacy Desktop and migration. The owner requested continuous competitor/incident research with explicit confidence and minimal dependent commitments. This supplements the existing E2/E5/E6, D1–D3 and A9/A10 records, not a separate implementation program or a global gate.

Exact reviewed proposal heads: [Orchestrator #122 / `56e494a`](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/56e494a389da78d2a9d60421f6c8a4e79b855fc0), [Runtime #276 / `d7fea180`](https://github.com/agent-teams-ai/agent-runtime/tree/d7fea180dcb0b78f5c2321c67c96b9a0999b51fc), [Research #43 / `b505eae`](https://github.com/agent-teams-ai/engineering-research/tree/b505eaef9aaba738d513e1d7c7294ac0eda25824). Actual patches and discussions inspected. Runtime [`2e4d132a`](https://github.com/agent-teams-ai/agent-runtime/tree/2e4d132ada51aaaf6a8e6c62e7b9f29408d88acb) and Orchestrator [`a66e4da`](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/a66e4da133044c835217fa7f573d8df6f860f2ad) remain the comparison bases; [Management authority proposal](https://github.com/agent-teams-ai/agent-teams-management/blob/main/docs/architecture/authority-and-product-boundary.md) is a rolling document, not accepted implementation. The limited owner contract reviews [Runtime #271](https://github.com/agent-teams-ai/agent-runtime/pull/271) and [Orchestrator #119](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/119) are not general continuation qualification.

**Cross-source observations (first pass).** Sources below were read as official documentation or issue reports, not locally executed; rolling documentation must be pinned and rechecked against exact versions before implementation. The contributor's Multica source observations remain attributed to #43; no new Multica checkout or test is claimed. Reported historical defects are not proof that a later version is still affected.

- [Multica #2597](https://github.com/multica-ai/multica/issues/2597), [Paperclip #3824](https://github.com/paperclipai/paperclip/issues/3824): reported overlapping trigger runs and recovery/uniqueness problems respectively. [Temporal schedule policies](https://github.com/temporalio/documentation/blob/main/docs/encyclopedia/workflow/schedule.mdx) distinguish skipping, bounded buffering, cancellation and catch-up; [Kubernetes CronJob](https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/) documents approximate delivery. Neither engine's execution identity is necessarily the product's Work identity.
- [Paperclip #11147](https://github.com/paperclipai/paperclip/issues/11147) reports a lost wake after a stage handoff coincident with cancellation; [#5177](https://github.com/paperclipai/paperclip/issues/5177) reports repeated reviews of one live silent run. [Temporal activity failure documentation](https://docs.temporal.io/encyclopedia/detecting-activity-failures) distinguishes heartbeat and duration and warns that a timed-out activity can still physically run. [OpenClaw steering](https://docs.openclaw.ai/concepts/queue-steering) distinguishes queued input, steering, follow-up and uncertainty. Its policies are a comparison, not a default for our product.
- [RFC 8693 section 1.1](https://www.rfc-editor.org/rfc/rfc8693.html#section-1.1) distinguishes delegation from impersonation; token exchange does not establish a universal revocation relationship. [OpenFGA consistency options](https://openfga.dev/blog/query-consistency-options-announcement) describe cache freshness versus cost, not atomic authorization and external-effect execution. [AWS idempotent API guidance](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) explains preserving request identity and rejecting changed intent rather than guessing duplicates.
- [MCP 2025-11-25 tools specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/docs/specification/2025-11-25/server/tools.mdx) describes dynamic tool sets and untrusted annotations; [OWASP MCP guidance](https://cheatsheetseries.owasp.org/cheatsheets/MCP_Security_Cheat_Sheet.html) distinguishes reviewed tool metadata from actual behavior and enforcement. [Conductor workspaces](https://www.conductor.build/docs/concepts/workspaces-and-branches) documents development isolation rather than a security boundary. Workspace Registry/ADR-0062 already distinguish the same concerns; no new workspace service is suggested.
- [Codex App Server documentation](https://learn.chatgpt.com/docs/app-server) describes native thread resume, provider compatibility and separate history/context operations. This is a provider-specific documented opportunity, not proof of portable cross-provider context injection, restored grants, or exact token savings.

**Second pass: minimize commitments and try to falsify the initial recommendations.** Scores are ordinal confidence in the bounded direction / expected reliability within that scope / implementation complexity (10 = high; unknown where evidence is insufficient). They are not performance measurements or acceptance. P0 applies only before exposing the affected guarantee.

| Route / priority | Minimal direction proposed for owner review | Counterexample / research still required |
| --- | --- | --- |
| MU-G3; Management, Identity, Orchestrator OD-012/031/032; P0 | Preserve separate authenticated human and agent/automation actor identity; delegated scope cannot grow. Use existing replaceable Authority Provider and owner-local execution checks; do not require a separate token service for embedded deployments. **9/9/5**. | A human-only decision cannot be satisfied by an agent merely acting for that human. Validate grant withdrawal during queued and active work and loss of authority-provider availability. Exact principal contracts, cache/freshness and revoke semantics need owner-local research; OpenFGA's stronger reads alone cannot guarantee atomic external effects. |
| MU-G4; OD-032, existing command receipts and Runtime S2/S4; P0 | Recovery of a previously admitted logical effect uses its stable intent and receipt; uncertainty requires reconciliation or explicit hold, not a new command. **9/9/5**. | Same request after lost ACK versus an intentionally repeated legitimate action. Do not introduce a global content-hash deduplicator; repeat semantics, external API capabilities, retention and recovery from independent restores need per-feature decisions (E2/E5). |
| MU-G1; Orchestrator OD-049 in #122; P0 before automation | Separate trigger-originated Work from a wake on existing Work. Proposed first policy: one open Work per trigger, skip visibly on overlap, bounded catch-up only when explicitly selected, no replacement/preemption. Work Coordination owns admission; native timers may wake it. **8/8/4**. | Two distinct occurrences racing on one open-Work predicate must not both pass; manual trigger versus scheduled occurrence, edit/disable, outage and lost ACK. Compare native engine schedules plus minimal product receipt versus owner scheduler. Exact occurrence identity, calendar policy, bounded skipped-range summaries and optional coalescing are open; don't implement all modes. |
| MU-G2; Runtime #276; P0 before long interactive guarantee | Separate process/transport liveness, operation-specific advancing evidence and business objective progress. Profile-bound budgets use existing interrupt/cutoff/closure paths, never imply safe retry. **9/8/5**. | Repeated non-advancing output, multiple outstanding tools, suspend/reboot/reconnect and terminal races; qualify clock semantics on actual OS/provider profiles. Unknown tool activity is not proof of no activity. Exact budget values and progress classification are open (confidence 5/10). Do not add a universal health classifier. |
| MU-G6; Work/Attention/Run OD-026/033; P0 before autonomous handoffs | A committed Work transition retains an independently recoverable wake obligation; separate discrete inputs from safely replaceable state-head refresh. Reuse outbox/inbox and generation-bound delivery receipts. **9/9/4**. | New rejecting case derived from Paperclip #11147: commit a stage transition, cancel predecessor, restart delivery owner, then observe one recoverable successor handoff or explicit hold. Verify existing machinery before declaring a defect. Preserve individual approval/message outcomes; exact queue policy, bounded delegation and productive-work limits remain owner-local. |
| Runtime #271, Orchestrator #119; P1 before broader provider switching | Keep the accepted/proposed bounded fresh-target path as baseline. Optional native-session reuse only when binding, scope, compatibility, current authority and applied context are demonstrable. **8/8/6**; confidence in universal delta transfer **4/10**. | Compare fresh target, native resume with explicit delta, and fork on an A-to-B-to-A experiment. Test changed files, context compaction, lost application receipt and revoked capability. Do not equate session restore with filesystem restore or infer understanding from an application receipt. No common transcript interpreter or fallback to newest session. |
| MU-G5; Extension Foundation/LMU/Runtime Security, OD-043; P1, P0 for untrusted capability expansion | Separate installed artifact identity, reviewed tool/capability descriptor and actual invocation authorization. Changed effective capabilities need current approval or refusal without invalidating unrelated useful work. **9/9/5**. | Metadata digest detects reviewed definition changes, not identical metadata backed by changed server behavior. Verify runtime enforcement and versioned provenance; exact canonicalization, remote-server identity and safe update/re-consent policy remain open (A9/E6). No new universal plugin security service. |
| AR C0–C3, Consumption, OD-033/038/039, Platform/Management; P1 before larger rollout | Retain existing finite reservation and placement owners, bounded queues and reserved control capacity, and versioned contracts. Qualify the first realistic workload before choosing more partitions or a new queue. **9/8/5** direction; scale limit unknown. | Mixed-version restart with pending obligations, burst of eligible agents, and quota contention while cancellation/reclaim continues. Review [Account Gateway #134](https://github.com/agent-teams-ai/account-gateway/pull/134) as one consumer-owner topology proposal, not a proven platform bottleneck; measure per-consumer limits and global budget contention before redesign. |

**Owner-local feedback published:** [Orchestrator #122](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/122#issuecomment-7377207750), [Runtime #276](https://github.com/agent-teams-ai/agent-runtime/pull/276#issuecomment-7377208642), [Research #43](https://github.com/agent-teams-ai/engineering-research/pull/43#issuecomment-7377209464). These are advisory comments, not approval or change requests on behalf of a human maintainer. No accepted ADR, scorecard, implementation permission, dependency, or qualification changes. No code, provider invocation, competitor benchmark, independent review or full local Docs Protocol run in this source/document review. Future iterations should inspect current owner decisions and evidence, test one discriminating scenario where possible, and stop when the existing owner already covers it. Open only a focused proposal for a material finding; no empty PRs or parallel roadmap.

### Dec 3: terminalization and wake settlement — E2/D2/D3 acceptance refinement

**Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven Agent Teams defect, implementation authorization or qualification claim.**

**Proposed acceptance case, not a new mechanism or adopted policy.** P0 before claiming crash-safe autonomous Run handoff and hard occupancy limits. Scope: new Orchestrator and Runtime v3, not legacy Desktop. Reviewed 2026-12-03; Paperclip historical OSS/self-hosted execution paths, no competitor or Agent Teams product E2E executed.

**Observed failure and counterevidence.** [Paperclip #13631 (Sep 18, 2026)](https://github.com/paperclipai/paperclip/issues/13631) reports recovery committing a terminal run while its adapter is alive, leaving the wake claimed and losing result/usage when the normal finalizer loses its CAS. The October discussion reports deferred follow-up wake and shutdown consequences. At the reporter's exact [352153b5 source](https://github.com/paperclipai/paperclip/commit/352153b5edf02ff4262210c7bd5bfa94bcf37c7c), the [recovery write](https://github.com/paperclipai/paperclip/blob/352153b5edf02ff4262210c7bd5bfa94bcf37c7c/server/src/services/recovery/service.ts#L5620-L5690) permits issue-terminal authority independently of process death; it checks native/controller ownership and uses conditional update, a real protection against stale writes. The [normal finalizer](https://github.com/paperclipai/paperclip/blob/352153b5edf02ff4262210c7bd5bfa94bcf37c7c/server/src/services/heartbeat.ts#L24700-L24810) returns on lost status CAS before wake settlement, except a restricted same-status late-metadata path for native finalization or owned cancellation. Thus the historical mechanism is source-inspected, not just a report; it does not establish that every adapter or current release is affected.

The earlier merged [PR #10985](https://github.com/paperclipai/paperclip/pull/10985), merge [01b51dc0](https://github.com/paperclipai/paperclip/commit/01b51dc0e5e660cce77750a1ad9e511f1ec13b02), deliberately addressed stale UI/live locks after task teardown. Its inspected test patch explicitly covers terminalizing a run even while the process remains alive; tests inspected, not run here. That is useful counterevidence: the intention was real liveness repair, but the selected terminal signal is too broad for physical custody. [#14400 (Sep 28)](https://github.com/paperclipai/paperclip/issues/14400) reports concurrency exceeding the configured limit on v2026.831.1; [#14752 (Sep 30)](https://github.com/paperclipai/paperclip/issues/14752) reports orphan recovery leaving an agent unable to accept wakes on v2026.916.1. These are separate user reports, not our measured incidents. Inspected open [PR #16202 at 2827f3da](https://github.com/paperclipai/paperclip/tree/2827f3da18789c2cc106d5a35754ced796a42aa3) adds deferred-wake promotion tests for a former assignee and preserves running-holder locks; tests explicitly suppress live dispatch. It is a narrower repair, not proof of full settlement or current release closure. No complete fix/release verified for the reported cluster.

**Our current boundary, exact main readback.** [Run Orchestration at a66e4da](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a66e4da133044c835217fa7f573d8df6f860f2ad/docs/domain/contexts/run-orchestration/README.md) already retains exclusive durable occupancy until unknown Runtime outcomes are safely reconciled or contained; workflow lease transfer cannot release product occupancy. [OD-033](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a66e4da133044c835217fa7f573d8df6f860f2ad/docs/open-decisions/OD-033-ooda-convergence-and-context-activation.md) keeps generation-bound activation and source reconciliation open. Runtime [ADR-0006 at 2e4d132a](https://github.com/agent-teams-ai/agent-runtime/blob/2e4d132ada51aaaf6a8e6c62e7b9f29408d88acb/docs/decisions/0006-orthogonal-runtime-operation-state-and-effect-continuity.md) is proposed representation, not accepted by this study; it separates provider execution, containment, output fences, effect resolution and terminal result. [Readiness](https://github.com/agent-teams-ai/agent-runtime/blob/2e4d132ada51aaaf6a8e6c62e7b9f29408d88acb/docs/architecture/readiness.md) records bounded Stage K reclaim evidence, not live multi-host qualification. [Runtime #276 at d7fea180](https://github.com/agent-teams-ai/agent-runtime/tree/d7fea180dcb0b78f5c2321c67c96b9a0999b51fc) correctly separates stall, interrupt, terminal, drain and closure in its actual proposed patch; its liveness budget cannot substitute for settlement. [Orchestrator #122 at 56e494a](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/56e494a389da78d2a9d60421f6c8a4e79b855fc0) correctly distinguishes Work state and runtime activity, but trigger occurrences alone do not settle a claimed activation.

**Alternatives (U/N/C, ordinal, same crash-safe exclusive-occupancy guarantee).** Keep existing owner-local transitions, durable receipt/outbox and physical reclaim, with explicit replayable settlement of each admitted activation (9/9/4, preferred; no new store if existing process state carries obligations). Status-only finalization followed by a best-effort repair or read-time healing (8/3/3, reject as authority; may help diagnose a projection). A generic multi-owner finalizer registry/workflow (5/7/8, defer; introduces ordering and ownership complexity). [Kubernetes API v1.35 finalization](https://v1-35.docs.kubernetes.io/docs/reference/using-api/api-concepts/#resource-deletion) provides a documented two-phase cleanup analogy and warns against requiring a global finalizer order; do not import its API or assume it establishes agent-effect closure. No option scores or estimates are implementation measurements. This checkpoint changes zero production/test LOC; dependent sizing belongs to owners after checking the actual existing receipt/process implementations.

**Two critique passes.** Diagnosis: the competitor's CAS is necessary and should be preserved; the problem is not CAS itself but treating its winner as proof of every dependent obligation. A late result must not overwrite the winning outcome or resurrect authority; trustworthy late evidence can be admitted by its own owner under exact identity and classification, or rejected explicitly. Necessity: our target already covers technical closure, occupancy and owner-local reconciliation; no shared transaction or second scheduler is justified. Do not wait for optional telemetry or UI projection before releasing a proven resource. Do not automatically wake paused/revoked work. The remaining gap is a joined acceptance witness and explicit wake/activation settlement ownership, not a proven missing table.

**Smallest falsifying scenario for E2/D2/D3 and OD-033:** in the existing first relevant process/Host fixture, claim wake W for Run R, generation G, hold one physical slot and start a controlled slow adapter. Close Work concurrently with recovery; crash the controller between recording the outcome and delivery/settlement of W. Replay the same terminal observation and wake on a successor controller; deliver late output and usage from G, then provide actual closure evidence. Assert (1) no successor effect/physical slot before applicable safe-release evidence; (2) no loss or duplicate of the admitted wake/activation obligation, even when normal finalizer loses CAS; (3) late data cannot change winning business/terminal outcome or current generation, and admissible usage evidence is not silently discarded; (4) after closure, owner-authorized waiting work becomes claimable exactly once or records refusal/hold; (5) stale projected busy status cannot independently block admission forever or authorize reclaim. Include a healthy live holder and a revoked waiting principal as negative controls. Separate logical Run occupancy, technical capacity, Work outcome and visibility. Before freezing persistent identity/receipt and handoff contracts, confirm exact owners for each settlement obligation, its stable key and replay horizon. Late change risks incompatible stored wake/Run identities, leaked reservations and repair migrations. Route to existing Run Orchestration/Attention and Runtime S2/C0-C3 acceptance work; no additional global gate.

### Dec 3: allocation identity and retained work — CO-G5 / MU-S7 / E3

**Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven Agent Teams defect, implementation authorization or qualification claim.**

**P0 before destructive release/reuse of managed writable allocations, proposed acceptance refinement.** Not a new product gate, accepted ADR or production implementation. Scoped to new Orchestrator/Runtime v3 local Git materialization and its applicable Host profile, not legacy Desktop. Review date 2026-12-03.

**Incident evidence and fixes.** Multica [#7434, Aug 22](https://github.com/multica-ai/multica/issues/7434) reports 44 failures in 227 task runs, with about 14 associated with local-directory Git preparation/finalization. The [maintainer's split diagnosis](https://github.com/multica-ai/multica/issues/7434#issuecomment-5387267953) separates two bugs: truncated UUIDv7 time-prefix collision deleted a sibling's live directory; independent helper processes did not share the intended in-process Git mutex. [#7426 discussion](https://github.com/multica-ai/multica/issues/7426#issuecomment-5384253173) confirms the collision diagnosis and reports release v0.4.32 (Aug 21). Inspected actual merged patches and included upstream tests: [#7347 / 3622db21](https://github.com/multica-ai/multica/commit/3622db21cf90b87a75089f9444041fe8714fe1a6) chooses a shorter random-tail key after Windows path limits and atomically claims the full task owner; [#7356 / d2532f76](https://github.com/multica-ai/multica/commit/d2532f766b15f19b297d11c6f62337d0b70cc783) moves the held OS lock into the long-lived daemon parent and fences re-delivery of the same task ID; [#7462 / 0a54725f](https://github.com/multica-ai/multica/commit/0a54725fe61a5bdc12c24f02db9926d31d3fd2d3) adds repository-common-dir cross-process exclusion and bounded capture retry, tested with separate processes. It has a fallback to in-process locking if file-lock setup fails; this cannot establish an unconditional cross-process guarantee. The maintainer explicitly distinguished the remaining hard-kill branch residue and lack of task-level auto-retry at that point. These are historical reports/fixes, not current defect claims; exact release inclusion of #7462 not independently verified.

A later source-backed counterexample is [Multica #9838 / 06601fb2](https://github.com/multica-ai/multica/commit/06601fb2db734d94e525ff576366ec278298e509): cancellation can leave a checkout whose Git registration is reused by another checkout. The merged patch verifies the reciprocal Git metadata, moves the orphan aside instead of deleting its files, and disables its stale Git pointer. Its inspected regression tests cover reused registration, cancelled checkout and a different cache at the same path. The author reports test passes; no upstream suite executed here. The repair is an adapter-specific mechanism, not a proof that every deletion/crash interleaving is safe (partial cleanup ignores some removal errors; move-aside has two filesystem steps). Release notes list #9838; no installed binary verified.

**Independent narrow Git witness.** Executed on Git 2.47.3 in a fresh disposable local repository, no remote or product code. Created a detached worktree, committed a unique result, created an ignored scratch file, and verified normal porcelain status was empty. Non-forced `git worktree remove` succeeded and removed the ignored file; no remaining ref contained the detached commit (object still existed). Explicitly creating a branch at that commit retained the commit but not the ignored bytes. All three assertions passed. This is Git behavior, not a reproduction of a competitor bug or product qualification. [Git worktree manual](https://git-scm.com/docs/git-worktree#Documentation/git-worktree.txt-remove) explains clean/force removal. [VS Code worktree cleanup](https://code.visualstudio.com/docs/agents/run/worktrees) documents retaining branches/history and committing nonignored changes, while explicitly warning that ignored files disappear; documentation only. [Claude Code #79899 (Jul 21)](https://github.com/anthropics/claude-code/issues/79899) and [#74719 (Jul 6)](https://github.com/anthropics/claude-code/issues/74719) report lost refs and dirty work following cleanup; no source/fix/release confirmation, not counted as independently reproduced bugs.

**Our boundary and contributor review.** [Accepted ADR-0062 at a66e4da](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a66e4da133044c835217fa7f573d8df6f860f2ad/docs/decisions/0062-workspace-materialization-and-runtime-isolation.md) already requires durable allocation identity, binding generation, lease, independent cleanup and no silent reuse of possibly live writable allocation; [Workspace Registry dossier](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a66e4da133044c835217fa7f573d8df6f860f2ad/docs/domain/contexts/workspace-registry/README.md) remains proposed under OD-011, with technical containment owned by AR. [Runtime readiness at 2e4d132a](https://github.com/agent-teams-ai/agent-runtime/blob/2e4d132ada51aaaf6a8e6c62e7b9f29408d88acb/docs/architecture/readiness.md) retains custody/reclaim qualification limits. Inspected contributor [Conductor dossier #47 / fdb0b969](https://github.com/agent-teams-ai/engineering-research/tree/fdb0b969c6db1ffe9b0ddeaa2fd51ba8e7c1d834) and [Multica dossier #43 / b505eae](https://github.com/agent-teams-ai/engineering-research/tree/b505eaef9aaba738d513e1d7c7294ac0eda25824). Agree with CO-G5 as a specific unresolved retention/disposition question, not a missing allocation owner. MU-S7 should be scoped to inspected finalize behavior, not a universal no-loss guarantee. The newer fix and historic reports are direct counterevidence to broad claims. Conductor documentation's silence is not evidence that archive loses data.

**Options, U/N/C (ordinal, same declared guarantee of no unintended deletion of retained user/agent work).** Reuse existing allocation/technical custody owners and select a local adapter-specific claim, proof of current holder closure, and explicit disposition before destructive release (9/9/5, preferred). Keeping every ambiguous or non-disposable worktree and reporting cleanup debt, without automatic artifact export (9/8/3, useful minimal first profile; capacity/disk debt bounded by existing admission, not an excuse to delete unknown content). Automatic TTL, name/path lookup or clean-Git-status deletion (9/2/2, reject as authority; safe only with independently proven disposable scope and no retention obligation). Universal repository-wide backup/snapshot system not justified. No implementation estimate claimed from docs; this checkpoint is 0 production/test LOC. Exact persistence/retention representation and actual implementation estimates remain with Workspace Registry and Host/adapter owners.

**Two critique passes.** Diagnosis: a full identifier still does not prove live ownership; a kernel lock alone does not guarantee closure of descendant writers, remote holders, or fencing across Hosts; a Git branch protects commits, not uncommitted/ignored files; a ref in an ephemeral store does not survive host loss. Do not infer security isolation from a worktree or require a hosted failure guarantee for a same-host profile. Necessity: reuse ADR-0062 and technical custody rather than create a new service/lock abstraction; serialize only the conflicting Git metadata operations, not all agent execution. Do not indiscriminately archive ignored files (secrets, huge caches); classify permitted outputs, intentionally disposable contents, and unknown/unexportable material; hold/offer explicit disposition for the latter. Do not introduce universal snapshotting, automatically push to a remote, or rerun model work after ambiguous side effects. Keep result retention distinct from Run completion and technical resource release.

**Smallest falsifying acceptance case for CO-G5/MU-S7/E3 in existing owner plan:** create allocations A/B with the same display/key prefix, run a held writer in A, and race prepare/replay of A's same logical ID plus prepare B; inject cancellation between Git checkout and durable materialization acknowledgement and exercise delayed cleanup after successor generation. In a disposable fixture include a dirty tracked file, untracked file, intentionally retained detached commit and an ignored file explicitly classified for retention; include a deliberately disposable file as negative control. Assert no foreign path/registration/ref is changed or deleted; only exact current holder can act; no stale cleanup deletes a successor; recovery truthfully records pending/unknown/retained or confirmed disposition and a stable recovery reference; after restart retained outputs are recoverable within the promised failure scope. On ordinary successful release, cleanup proceeds for intentionally disposable contents with no global hold. A Git adapter may use exact full owner identity with short collision-checked physical names, reciprocal registration checks, scoped cross-process exclusion, and verified durable retention/ref or explicit authorized discard; these are candidates, not a frozen wire schema. Prerequisite: owner selects retained-work policy (including ignored/secret/large file handling), custody/failure scope and cleanup authority, before freezing allocation storage or offering automatic cleanup. Late-change exposure: persisted allocation/generation identities, materialization receipt shape, cleanup/recovery and retained-artifact references. No new global gate; route to Workspace Registry OD-011 and applicable AR custody/adapter acceptance.

### Dec 3: transcript maintenance and queued-input continuity — E2/E5 and D3

**Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven Agent Teams defect, implementation authorization or qualification claim.**

**Proposed acceptance refinement, not product adoption.** P0 before claiming lossless acknowledged input across destructive transcript maintenance/restore; otherwise P1 for avoiding unnecessary maintenance costs. Reviewed 2026-12-03. Scope: OpenClaw built-in host runtime; Agent Teams greenfield interactive Runtime, Context and Run owners. Native provider compaction is a different capability, not presumed controllable.

**Incident and evidence.** [OpenClaw #140819](https://github.com/openclaw/openclaw/issues/140819), reported September 7 against 2026.9.2: four compactions in 14 minutes; three began with actual context below the stated 252k prompt budget. The checkpoint was committed but post-release accounting was refused by a newer writer, leaving the old token estimate marked fresh and failing the queued input. The reporter withdrew a reread-and-retry proposal because it could overwrite newer observations. Maintainer closed the issue September 8 after [#141718](https://github.com/openclaw/openclaw/pull/141718), merged as [d12106ef](https://github.com/openclaw/openclaw/commit/d12106ef815f9e36585cb53db639a1e447056cb1). Inspected actual patch from base 823ff3ed9ad61e03aecd0bec0421a5463d80eccf to head 5722242da66c2b0b546b046817e72274c926df52: the accounting callback was moved outside the Codex-specific condition so every host compaction accounts under its held session lane; the code guards against recounting within that invocation. The upstream token/byte regression fixtures arrange host commit, successor writer claim, caller return, assert one increment and preserve the new writer. They mock the compactor scheduling boundary while exercising stored session state; maintainer reports 213 focused passes and required CI, not executed by this review. The same patch settles a yield-owned transcript rewrite before the next writer opens it, with a >4,000-entry fixture. [2026.9.4 release notes](https://github.com/openclaw/openclaw/blob/main/docs/releases/2026.9.4.md) list #141718; release-note inclusion does not prove every deployment is fixed.

Separate [#159692](https://github.com/openclaw/openclaw/issues/159692), September 27, 2026.9.6: queued Telegram input reportedly remained in stored history, but its reply failed after the transcript changed while it waited. Do not label this proven loss of input bytes or the same defect as #140819. [#186383](https://github.com/openclaw/openclaw/pull/186383) is open at d614b24a87e586f43e55e48c75094852bb35cd36 (base 709b1a1ca3fe8179409004502b0491b853580d5e). Actual patch includes a local continuity failure classification before assistant retry/provider recovery, plus tests for serialized missing anchor/changed writer and ordinary replay-safe provider failures. Contributor reports injected refusal at a real Gateway entry point; a maintainer on October 28 reports that natural queued byte compaction on a055ff3 completed once, and manual compaction rejected a queued input without resubmission. Thus the proposal is useful defense against futile retries, not proof of the original scenario on current main. Neither upstream PR nor live runtime was executed independently here.

**Agent Teams baseline and precise applicability.** [Runtime ADR-0091 at main 2e4d132a](https://github.com/agent-teams-ai/agent-runtime/blob/2e4d132ada51aaaf6a8e6c62e7b9f29408d88acb/docs/decisions/0091-interactive-agent-session-synthetic-vertical-slice.md) already establishes durable input identities, single active claim, separate observations, generation-advancing explicit restore, and no automatic replay after unknown handoff. [Orchestrator OD-033 at main a66e4da](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a66e4da133044c835217fa7f573d8df6f860f2ad/docs/open-decisions/OD-033-ooda-convergence-and-context-activation.md) already separates immutable semantic manifest, validity, Run activation and Runtime enforcement, and identifies compaction/resume provenance. Reviewed actual [Runtime #271 patch at 9eb8bd5f](https://github.com/agent-teams-ai/agent-runtime/tree/9eb8bd5faa3b8c3a7f9b9f73cb3cf628993da369) and [Orchestrator #119 at 1fa1ce49](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/1fa1ce49e16b3264dc78dba955aa73ddab3529d5). The accepted-design records in those still-open PRs explicitly exclude unresolved accepted queues and active interactions from first manual A-to-fresh-B switching; this is the correct negative control, not a defect or invitation to widen that profile. Runtime #271 also requires exact source/application evidence and truthful readback. Existing first slice therefore needs no new compaction subsystem. The future *same-session maintenance while inputs wait*, or a later explicitly admitted native-return/queue-migration profile, needs an explicit safe transition; current design/fixtures do not establish that behavior.

**Alternatives, U/N/C (integer ordinal estimates for preserving acknowledged input identity, not measured availability).** (1) Preferred for a later maintenance-capable profile: retain logical input receipt independent of mutable provider transcript position; settle canonical maintenance and its authoritative bookkeeping before releasing conflicting writer authority, or keep a recoverable owner-local pending obligation that blocks only the unsafe handoff; at dispatch validate current binding, expected history basis and authorization, explicitly reconcile or refuse/hold stale input (9/9/5). (2) Keep the accepted narrow idle-only/manual switch and defer maintenance/queue transfer whenever accepted inputs are outstanding (9/8/2; simplest initial scope, does not promise uninterrupted compaction on a busy session). (3) Blind reanchor to latest history, repeat compaction from stale estimates, or retry same input with another provider (9/2/2; reject for this guarantee). No common cross-provider transcript database or generic queue manager. Docs checkpoint P/T=0; owner-local implementation sizing remains open until actual provider and store contracts are selected.

**Two critique passes.** Diagnosis: the first case is an authoritative bookkeeping race, not evidence that all compaction must serialize all conversations or that a callback is a durable atomic transaction. A live in-lane callback alone cannot survive a host crash between separate stores; distinguish derived token estimate (may be invalidated/rebuilt) from admission/receipt/effect truth (must survive declared failure scope). The later case has mixed evidence, including a shipped-path counterexample; absence of an anchor does not authorize remapping a committed turn or dropping it. Proportionality: keep durable product message/receipt identity and private provider anchors separate; do not require an adapter to expose native checkpoint internals it lacks. Derive freshness from exact basis when supported, otherwise mark unknown and stop unsafe admission. Reuse existing fences, bounded input and Context/Run validity; serialize only conflicting owner operations, never lock all agents or require a second distributed transaction. No global readiness gate, no scoring change, no change to accepted first-profile exclusions.

**Smallest falsifying case (existing E2/E5/D3, OD-033 and applicable Runtime interactive acceptance).** Accept queued input Q once with stable receipt on session S at history basis H; hold writer A; commit maintenance to H2 and crash or pause before accounting/projection settlement; allow successor B to claim only if the applicable safe handoff conditions hold. Resume old callback and retry original Q receipt after controller restart. Assert (a) no stale writer overwrites newer history/usage; (b) current token estimate is either valid for H2 or explicitly stale/unknown, not a fresh H value causing repeat maintenance solely from stale state; (c) Q is discoverable once with actual disposition (eligible with reconciled binding, explicitly refused/held, or already handed off/unknown), never silently lost or repeated; (d) deterministic local continuity failure does not consume model fallback or retry budget; (e) revocation/cancellation still works and a normal replay-safe provider failure follows existing retry policy. Negative controls: a legitimately new identical-text input is separate; accepted manual A-to-B profile rejects a nonempty unresolved queue. Test actual provider-specific maintenance only where its adapter exposes a reliable observation; opaque providers need a conservative unsupported/hold outcome, not fabricated checkpoint evidence. Prerequisites: define owner-local history identity/validity horizon, custody and exact recovery state for maintenance; distinguish authoritative settlement from rebuildable projection and provider capability. Late-change exposure: durable input/receipt and checkpoint IDs, published continuity/error semantics, retention/compaction compatibility. No production work assigned; route to existing owners before the affected capability is frozen.

### Dec 3: missing usage receipts must not masquerade as budget exhaustion — D1/OD-024

**Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven Agent Teams defect, implementation authorization or qualification claim.**

**Proposed acceptance refinement, not product adoption.** P0 before offering hard monetary admission with delayed/uncertain provider charges; P1 for subscription-only usage visibility. Reviewed 2026-12-03. Scope: Paperclip self-hosted/local subscription and metered admission; new Orchestrator usage contexts and Runtime/Gateway evidence adapters. Not a current Agent Teams defect or a new prerequisite for unrelated execution slices.

**Incident and source evidence.** [Paperclip #18106](https://github.com/paperclipai/paperclip/issues/18106), Oct 28, reports repeated company pauses at zero observed cost when concurrent subscription-backed runs finish before accounting settles (15 agents, approximately ten concurrent runs, macOS, embedded PostgreSQL, 2026.1023.0). Other users reported comparable symptoms with different adapters and cancellations. [#15649](https://github.com/paperclipai/paperclip/issues/15649), Oct 9, reports 24 pending receipts and an unsuccessful accounting retry/resume; one later comment describes a provider failure before tokens were produced without adequate pre-dispatch evidence. These are user reports, not independently executed reproductions. At reported exact [1b4c8038](https://github.com/paperclipai/paperclip/commit/1b4c803816e82b0265c8422e1a804327a7ed8c54), [budgets.ts lines 224–230](https://github.com/paperclipai/paperclip/blob/1b4c803816e82b0265c8422e1a804327a7ed8c54/server/src/services/budgets.ts#L224-L230) includes pending minus recovering runs as an independent hard-block predicate, even when priced spend is below the limit and unpriced usage is allowed. The [settlement source](https://github.com/paperclipai/paperclip/blob/1b4c803816e82b0265c8422e1a804327a7ed8c54/server/src/services/run-cost-accounting.ts) deliberately refuses an invented zero when a receipt is missing, but the same pending bit then contributes to the block. This supports the reported predicate-level mechanism, not every lifecycle symptom or a reproduced outage.

**Fix and counterevidence.** [PR #18035](https://github.com/paperclipai/paperclip/pull/18035) actual patch at [0e9d024b](https://github.com/Danne-J/paperclip/tree/0e9d024b2852784f76b5de0ea8aca74be0d6a9fa), base 820c458465fa40137c81fe510f3e6dc573b4f895, distinguishes pending accounting, observed spend and unpriced reasons, adds five-minute grace and ten-minute abandonment windows, and changes reservation/terminal reconciliation. Inspected added embedded-PostgreSQL fixtures for recent pending (no pause), stale pending (named reason) and real spend overrun (still stops). Not executed; contributor reports typecheck and affected-instance improvement. GitHub connector returned closed/unmerged on this review (cached public PR page still said open); do not claim it shipped. The later [#21578](https://github.com/paperclipai/paperclip/issues/21578) reports another cancelled subscription run; an automated upstream triage comment says the pending-accounting gate was removed in its tree, not itself proof. Independently inspected current master [dc16c473](https://github.com/paperclipai/paperclip/commit/dc16c4736218f2963cdee8c768f097f2f60d3953): [hardStopReached and handoff check](https://github.com/paperclipai/paperclip/blob/dc16c4736218f2963cdee8c768f097f2f60d3953/server/src/services/budgets.ts#L244-L294) no longer use generic pending count to trigger hard-stop; priced exposure, configured unpriced policy and held-reservation checks remain. Its [product map](https://github.com/paperclipai/paperclip/blob/dc16c4736218f2963cdee8c768f097f2f60d3953/maps/agent-access-map/budgets-costs.md) explicitly describes best-effort reservations and concurrent admissions possibly exceeding observed balance. Credit the improved liveness and honest limitation; neither exact merging fix/release nor full resolution of all stuck receipts and lifecycle symptoms was established. No upstream runtime or test was executed.

**Our boundary.** [ADR-0045 at a66e4da](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a66e4da133044c835217fa7f573d8df6f860f2ad/docs/decisions/0045-three-usage-bounded-contexts.md) already separates immutable metering, rating/accounting and Consumption Governance's hard reservation authority; hard-limit correctness is independent of eventual accounting projections, with declared estimate/overshoot. [OD-024](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a66e4da133044c835217fa7f573d8df6f860f2ad/docs/open-decisions/OD-024-usage-accounting-boundaries-and-exact-quantities.md) already requires concurrent reservations, uncertain outcomes, partial/corrected usage and period crossover. This is a precise D1 rejecting witness, not a fourth context or decision to reopen ADR-0045. The [Consumption Governance dossier](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a66e4da133044c835217fa7f573d8df6f860f2ad/docs/domain/contexts/consumption-governance/README.md) is proposed, not implemented qualification. Reviewed actual [Account Gateway #134 patch at e64fe25d](https://github.com/agent-teams-ai/account-gateway/tree/e64fe25dc78b1ff13113ff34cda9f464a4b3ed94): keeps foreign-incarnation effects occupied until positive retirement evidence and does not release budget early; acknowledges global budget-row contention and cross-host receipt access as open. Correct for technical custody; physical retirement is not necessarily proof of zero provider charge. Gateway limits and provider usage evidence do not become the Orchestrator monetary authority.

**Alternatives (U/N/C, ordinal expected fitness for bounded billable admission plus recovery, not measurements).**

| Option | U/N/C | Disposition |
| --- | --- | --- |
| Retain D1 owner-local durable reservations; separately classify confirmed charge, proven no billable dispatch, partial/unknown charge and policy-authorized exposure resolution. Refuse only the affected new paid admission when allowance is not sufficient under its declared bound; preserve independent usage reconciliation and control paths. | 9/9/5 | Minimal acceptance refinement for owner review. |
| Count all missing receipts as a hard incident and wait for settlement. | 9/3/2 | Reject for the combined safety/liveness promise: unrelated eligible work can be stopped and a lost receipt can permanently prevent recovery. |
| Use observed-spend soft alerts and allow bounded or best-effort overshoot rather than promising strict monetary caps. | 9/7/2 | Valid simpler profile when explicitly selected; cannot substitute for accepted hard-quota semantics. |

Docs-only delta P/T=0. Implementation estimates intentionally open until OD-024 selects billable unit, provider enforcement capability, attribution, maximum exposure and scope/period semantics. A hard bound on reserved allowance is not a guarantee of provider invoice cost unless the selected adapter supports that bound; otherwise define a conservative estimate, explicit overshoot behavior or unsupported hard-cap profile.

**Two critique passes.** Diagnosis: a lost receipt is not necessarily a lost charge; cancellation, lease expiry, subscription labels, elapsed grace and terminal process state alone cannot certify no billable work. Conversely, unknown token usage on a positively known non-metered subscription route need not imply an unknown monetary debit; record usage incompleteness separately from that route's verified charging contract. A grace period may prevent false incidents but is not sufficient evidence to release an ambiguous paid hold. The historical implementation's refusal to invent zero is a strength worth preserving. Proportionality: reuse D1 and current exact-value, idempotency and fencing contracts. Do not add global accounting locks across contexts, a universal recovery manager or a timer that forgives money. For an initial bounded profile, an explicit unsupported/held outcome with reason and scoped operator resolution is enough. Keep execution stop/cancellation, budget reservation, actual pricing and receipt completeness separate. Only the existing authority may accept an exposure adjustment, with immutable audit trail and late evidence still reconcilable. No need to implement hierarchical escrow or sharding now.

**Smallest falsifying acceptance scenario for D1/OD-024.** In a disposable owner fixture with a 100-unit declared hard allowance, two concurrent dispatch candidates each request a conservative 60-unit reservation. Exactly one admits while the applicable owner transaction preserves the bound. Inject cancellation/restart after possible provider acceptance, before receipt; no automatic zero or release on timeout, no duplicate reservation on same logical retry. A distinct eligible non-metered route and another independent scope still progress according to policy; cancel/reconcile/query remain available even when paid admission is held. Later receive the same final 60-unit evidence twice, including after a period rollover, and assert capture once, correct attribution and no double debit of reserved plus charged amount; retain original period/basis and exact correction evidence. Negative controls: proven pre-dispatch failure releases only that reservation, and a real hard breach is still refused. A missing receipt remains discoverable with reason and supported resolution path, not mislabeled as known spend exhaustion. For profiles with unknowable maximum charge, test the declared overshoot or unsupported outcome rather than assert an impossible absolute cap. Prerequisites: meter/charge basis and provider evidence capabilities, exact per-scope/period exposure rule, receipt/hold identity and reconciliation authority. Late-refactor exposure: reservation/charge identity and public error reason semantics, durable period linkage, source dedup horizon. Route to existing OD-024 and D1; no new global gate, production assignment, score change or schema choice.

### Dec 3: recovered tool evidence must preserve causal pairing — E2/E5 and D3

**Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven Agent Teams defect, implementation authorization or qualification claim.**

**Proposed acceptance refinement; already-covered principles, concrete proof missing.** P0 before advertising recoverable tool-aware transcripts or using them for a successor's action-capable context; not a blocker for the frozen coarse contained-turn profile. Reviewed 2026-12-03. This is adjacent to the preceding queued-input/compaction finding, but a different failure: even without compaction or a new user input, recovery itself can create an invalid tool-call/result relationship.

**Primary incident and patch evidence.** OpenHands OSS software-agent-sdk [#3045, May 3](https://github.com/OpenHands/software-agent-sdk/issues/3045) reports a synthetic recovery error followed by a real observation for the same tool call. The May 4 maintainer reproduction found membership-set validation missed duplicate observations; the condenser then failed on the second removal. A contributor explicitly warned that enforcing invariants by scanning the complete history is expensive. Inspected merged [#3063, merge b6c63d09](https://github.com/OpenHands/software-agent-sdk/commit/b6c63d099fa5caea1f70e5af35114a57bceb508c), exact patch head [91d88cb4](https://github.com/OpenHands/software-agent-sdk/tree/91d88cb429e58b87e322e5dd6f8926e34d958e22), base 9d69c34f83c9f57fbb0e712d4d84c1f470afbc0b: recovery checks for an existing observation with matching tool-call ID before synthesizing an error. The added mocked regression specifically exercises an existing observation with a differing action ID. Credit this narrow prevention and the complementary projection defense described in the PR, but the inspected check alone cannot settle a later arrival racing after recovery or establish an external effect's outcome.

[OpenHands SDK #4487, Aug 14](https://github.com/OpenHands/software-agent-sdk/issues/4487) reports three production conversations made unresumable after one restart: persisted action event and active leaf pointer diverged, so recovery appended its error on the wrong branch. Inspected merged [#4488, merge 88afa9af](https://github.com/OpenHands/software-agent-sdk/commit/88afa9af5706a63a9d6c9ad862a968e4c154106b), exact patch head [66045609](https://github.com/OpenHands/software-agent-sdk/tree/660456096d8ffba5404d45287d10901c6e588f56), base 46ad3d43dc385b2e7975c0935f157153930ebb16. The repair explicitly parents the recovery error to the interrupted action, rather than suppressing matching errors. The added cross-service file-backed test rewinds the persisted leaf while retaining the action, expires the lease, resumes through another service, sends a follow-up and evaluates the context view. Authors report 3 focused and 33 related passing tests; inspected code/test patches, not executed here. Both PRs are merged; first containing release and installed deployment status were not verified. No claim of a current upstream defect or common root cause across every provider. [OpenHands Cloud #18941](https://github.com/OpenHands/OpenHands/issues/18941) is separate discovery evidence about mismatched tool results after reprovision, not independently reproduced or proven to share these SDK causes.

**Our coverage and exact review.** [Runtime foundation at 2e4d132a](https://github.com/agent-teams-ai/agent-runtime/blob/2e4d132ada51aaaf6a8e6c62e7b9f29408d88acb/docs/architecture/architecture-foundation.md#persistence) already requires semantic atomic writes and [feeds](https://github.com/agent-teams-ai/agent-runtime/blob/2e4d132ada51aaaf6a8e6c62e7b9f29408d88acb/docs/architecture/architecture-foundation.md#feeds-and-events) allocate canonical cursors atomically per feed. [ADR-0091](https://github.com/agent-teams-ai/agent-runtime/blob/2e4d132ada51aaaf6a8e6c62e7b9f29408d88acb/docs/decisions/0091-interactive-agent-session-synthetic-vertical-slice.md) binds observations to session/generation and refuses ambiguous handoff replay. [Readiness](https://github.com/agent-teams-ai/agent-runtime/blob/2e4d132ada51aaaf6a8e6c62e7b9f29408d88acb/docs/architecture/readiness.md#execution-tools-and-child-agents) requires stable EffectId, exact/migratable transcript compatibility, tool-host crash/replay and no blind retry; contained-unmediated paths explicitly do not claim individual effect evidence. [Orchestrator OD-032 at a66e4da](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a66e4da133044c835217fa7f573d8df6f860f2ad/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) already separates unknown outcome from confirmed effect. Inspected actual [Runtime #276 patch at d7fea180](https://github.com/agent-teams-ai/agent-runtime/tree/d7fea180dcb0b78f5c2321c67c96b9a0999b51fc): active tool and result are proposed liveness inputs; a stale or mismatched observation must not count as settling the current tool or reset its progress budget. Inspected actual [Orchestrator #119 patch at 1fa1ce49](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/1fa1ce49e16b3264dc78dba955aa73ddab3529d5): completed-turn eligibility, unresolved obligation retention and separate context application already prohibit an ambiguous predecessor from silently becoming a ready successor. Preserve that narrow scope; do not copy provider-native tool history into Orchestrator. The ADR is recorded as accepted design in the open PR, not implementation admission or a merged-main claim.

**Alternatives (U/N/C, ordinal design judgments for recoverable tool-aware history; not measured).**

| Option | U/N/C | Decision |
| --- | --- | --- |
| Use existing Runtime owner-local atomic append/settlement and fencing. Bind canonical observations to the exact scoped invocation occurrence/attempt and predecessor, not only a provider string ID; make a published active head atomic with its facts or explicitly rebuildable and validate before model exposure. Preserve late evidence separately from the one provider-compatible settled representation. | 9/9/5 | Minimal acceptance refinement for existing E2/E5/D3, not a new store or schema decision. |
| Keep the existing coarse/opaque provider profile and refuse unsupported or unresolved tool-aware resume; allow authorized read-only history and reconciliation. | 9/8/2 | Simplest/no-change baseline for that smaller promise; does not deliver tool-aware continuation. |
| Repair malformed model history on every read by deduplicating solely by provider tool ID or dropping unmatched results. | 8/3/4 | Reject as the sole correctness mechanism: can hide a real effect, mix sessions or discard distinct occurrences; bounded, explicit view repair may still help historical imports. |

Documentation delta P/T=0. Implementation sizing open until the existing owner selects transcript storage, qualified provider event capabilities and the precise settlement contract. [PostgreSQL transaction reference](https://www.postgresql.org/docs/17/tutorial-transactions.html) provides a simple all-or-nothing local commit mechanism when these records share an owner/store. It does not atomically commit an external tool effect; for a separate native event store, use its existing authoritative log/rebuild or reconciliation contract rather than a distributed transaction or a second transcript authority.

**Two critique passes.** Diagnosis: the two upstream incidents prove different historical source-level mechanisms (duplicate result cardinality versus stale branch ancestry); neither proves the current implementation is broken or that strict validation is itself wrong. A recovery error is not proof the tool did not execute; a late actual observation may contain useful effect evidence even when its writer cannot advance the current canonical head. Provider identifiers may be reused or rewritten; do not equate a provider string with the authoritative invocation or assume all protocols have exactly one result frame. The proposed invariant is exactly one coherent *settled model-facing representation* per invocation where that provider requires one, not exactly one raw observation. Proportionality: reuse current effect/attempt identity and canonical feed semantics. For an opaque provider retain uncertainty rather than manufacture tool events; do not introduce universal conversation DAGs, broad history scanners, cross-owner writes, or a new admission gate. Existing native and portable resume profiles may remain unsupported until their exact capability is qualified. Liveness should use only current-generation, correctly attributed observations; an error event cannot certify physical closure.

**Smallest falsifying acceptance case for E2/E5/D3.** In the owning synthetic tool-aware adapter fixture, persist invocation A and inject failure before the active view/head update or lose the commit response. On takeover the recoverable active view includes A or explicitly reports a gap/hold, never an orphan result. Inject an unresolved recovery marker, a delayed real result from the prior generation, its exact replay, and another distinct invocation B with the same provider-local tool ID in a different session/incarnation. Assert no cross-pairing, no duplicate settled model-facing result, no implicit retry of a possibly executed effect, no stale advancement or liveness reset, and preservation of independently authorized evidence for reconciliation. A valid new follow-up can proceed only after its declared readiness criteria hold; an unresolvable history is typed read-only/hold, not a permanent raw exception or fabricated success. Exercise restart at each owner-local commit boundary and actual serialized provider representation, including a legitimate multi-frame result if supported. No effectful provider necessary for the first deterministic fault fixture; real adapter qualification remains separate. Late-refactor exposure: durable invocation/effect identity, branch/head and cursor semantics, checkpoint codecs, published settlement and resume outcomes. Route into existing Runtime transcript/remote-tool-host readiness and ADR-0091 implementation evidence; Orchestrator consumes only the narrow readiness/obligation result. No new product decision or production work assigned.

### Dec 3: mutable MCP catalog versus in-flight invocation — MU-G5/E6/E2

**Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven Agent Teams defect, implementation authorization or qualification claim.**

**Proposed acceptance refinement; no new owner or accepted contract.** Reviewed 2026-12-03. P0 *before claiming safe dynamic tool refresh during effect-bearing calls*, not a block for a static, explicitly bounded initial tool profile. A mutable catalog can invalidate evidence for an effect that already occurred; treating validation failure as proof of non-execution can then duplicate an external mutation.

**Evidence and scope.** [MCP TypeScript SDK #2612](https://github.com/modelcontextprotocol/typescript-sdk/issues/2612), open on review, reports the race with SDK 1.30.0 (August 4; commenter on August 5 confirms the v1.x code ordering, not independent executed proof). No linked fix or release established. Source independently inspected at [v1.x 3b73021, callTool lines 714–750](https://github.com/modelcontextprotocol/typescript-sdk/blob/3b73021a0a2272c0c04c3917bcdb03398b3ec63f/src/client/index.ts#L714-L750): the request is awaited before looking up the validator by tool name. [Lines 787–824](https://github.com/modelcontextprotocol/typescript-sdk/blob/3b73021a0a2272c0c04c3917bcdb03398b3ec63f/src/client/index.ts#L787-L824) clear and replace the metadata on listing. This confirms the reported interleaving remains possible in that source snapshot; it is not a statement about every SDK release or v2. A removed validator can also skip that validation path (inference from source, not a reported exploit). No upstream regression test inspected/executed in this pass; the test path attempted was unavailable. The [2025-11-25 tool protocol](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/e1effa02221f6406a7ae04940df16801c9e16351/docs/specification/2025-11-25/server/tools.mdx) allows list change notifications and defines tool schemas; its [2026-07-28 successor text](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/e1effa02221f6406a7ae04940df16801c9e16351/docs/specification/2026-07-28/server/tools.mdx) explicitly allows authorization-dependent discovery. Do not mix protocol eras or treat catalog metadata as runtime authorization.

**Small executed model, not an SDK reproduction.** Node 22.16.0, isolated JavaScript Map and a manually settled Promise; four assertions passed. Begin one synthetic effect (counter increments once), suspend result, replace or remove the name-keyed validator, then settle an old-schema result. Late lookup rejects the valid old result with replacement, skips validation with removal; dispatch-time capture validates both against the old schema. No real MCP server, network, credential or product code; the model does not prove remote execution or security. Source-level diagnosis plus deterministic model only. Reproduction with the exact selected SDK/adapter remains open.

**Current Agent Teams baseline and contributor review.** Runtime [2e4d132 communication boundaries](https://github.com/agent-teams-ai/agent-runtime/blob/2e4d132ada51aaaf6a8e6c62e7b9f29408d88acb/docs/architecture/communication-boundaries.md) retains protocol negotiation, opaque authority/effect identities and ambiguous outcomes. Orchestrator [a66e4da OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a66e4da133044c835217fa7f573d8df6f860f2ad/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) already owns exact-action admission and capability-specific receiver enforcement. [Research #43 b505eae](https://github.com/agent-teams-ai/engineering-research/tree/b505eaef9aaba738d513e1d7c7294ac0eda25824) actually proposes MU-G5 schema-digest re-consent and reports Multica's name/digest adoption; source of Multica not re-audited here. [EF #76 3d5f9e2](https://github.com/agent-teams-ai/extension-foundation/tree/3d5f9e2a7a7cd1b3545cf5e33ed2536b56aa6cfa) diff inspected: already separates artifact, semantic contract, selected provider, grant and generation; pins in-flight work and invalidates stale previews. This is a good baseline. Neither a pinned artifact nor a catalog digest necessarily binds the remote implementation at invocation time. No claim that EF lacks all coverage or that current Agent Teams code has this defect.

| Option for selected adapter profile | U/N/C (/10) | Scope and tradeoff |
| --- | --- | --- |
| Existing owner contracts, capture immutable admitted descriptor/validator per operation and distinguish post-dispatch validation from effect outcome | 9/9/4 | Recommended for controlled targets with known dispatch semantics. Recheck current authority and descriptor before dispatch; use the admitted descriptor for response decoding only. Keep original operation ID and classify ambiguous effect separately. No new global catalog or permission store. |
| No dynamic refresh while affected work is pending; drain before admitting new catalog; refuse unsupported remote mutation guarantee | 9/8/2 | Smallest safe initial profile for managed/cooperative targets. Local serialization cannot freeze an independently changing remote server; unknown outcome still reconciles. May reduce freshness/concurrency. |
| Receiver-negotiated immutable contract revision/version fence for mutable remote tools | 7/9/7 | Consider only for a stronger profile where actual receiver can enforce the version. Standard MCP name-based call alone is insufficient to promise this; custom capability support and cross-version negotiation require targeted research. No default protocol extension. |

Ordinal scoped estimates, not measured reliability. This is acceptance refinement with zero new production/test LOC in this docs change; implementation sizing deliberately deferred until selected adapter, receiver and existing operation store are inventoried. No duplicate estimates for existing E2/E6/A9 work.

**Two self-critique passes.** (1) Diagnosis: issue is primarily response-validation race, not proof of authorization bypass or lost remote effects. Capturing validator solves only the client-side time-of-check/time-of-use race; server can change before execution, identical schema can hide different behavior, and a revoked grant can still bar result disclosure. A successful response parse is not proof of semantic effect or entitlement. (2) Proportionality: EF #76 already preserves generation and exact contract; reuse its concept at the Runtime adapter boundary and OD-032 receiver. No universal MCP catalog revision service, no mandatory per-call user prompt, no retained old credential just to decode results. Catalog refresh must not grant new effects. If remote cannot bind the execution revision, downgrade/hold that guarantee rather than claim atomic remote version fencing.

**Smallest falsifying acceptance case.** One controlled MCP target: admit A under descriptor D1 and current authority, dispatch once, delay response, refresh same name to incompatible D2 (then test removal). The returned D1 result must not be validated with D2 or silently bypass required D1 validation; new calls use admitted D2 only after applicable checks. Simulate missing/invalid result after a known dispatch: retain the same operation identity and explicit uncertain outcome where effect truth is unknown; no automatic fresh mutation. Revoke authority before a new dispatch and before result disclosure; old descriptor retention grants neither. If a target changes independently before execution, reject unsupported exact-version guarantee or demonstrate receiver fencing. On restart, if required by the selected recovery profile, recover enough descriptor/decoder identity to reconcile safely or report unsupported/unknown, not guess. Prerequisites: one selected adapter, its actual SDK/protocol version, existing receipt store and authorization mapping. Owner route: Runtime provider/MCP adapter with OD-032, EF/LMU only for selected extension replacement profile, MU-G5/E6. Record in affected implementation plan; P0 before dynamic refresh claim only. Disposition: **already-covered direction / prove the joined boundary**, open remote receiver revision and retention representation for stronger profile; defer generalized version negotiation.

### Dec 3: continuation must preserve delivery audience — E5/OD-026/032

**Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven Agent Teams defect, implementation authorization or qualification claim.**

**Disposition: already covered at the admitted direct-Conversation boundary; prove it there, and keep a minimal proposed clarification for external delivery.** Reviewed 2026-12-03. P0 before promising cross-surface continuation and external delivery isolation, not an additional prerequisite for the current direct sandbox or manual after-turn switch. Late refactor exposure is the durable delivery identity, audience/endpoint binding, replay semantics and connector installation incarnation; not the addition of a channel adapter itself.

**Incident and evidence.** OpenClaw (not OpenCloud) [#190980](https://github.com/openclaw/openclaw/issues/190980), opened November 2 and closed November 3, reports a mocked-channel reproduction in a session previously used on an external chat: an internal Control UI continuation after plugin reload unintentionally inherits the old external route. The reporter's reproduction is not a verified live disclosure. Independently inspected the actual [#190982 patch](https://github.com/openclaw/openclaw/pull/190982/files), reviewed head [99c0b10](https://github.com/openclaw/openclaw/commit/99c0b10e02addbe9a41b0c1e3fa442d91d7cd087), merged [e375530](https://github.com/openclaw/openclaw/commit/e375530e380bc457d33b2668e34de425e612d311) on November 3. The shared handoff now supplies an internal route override for an internal caller without its own external recipient when a stored delivery route exists, rather than inheriting it. The patch preserves explicit external turns and unchanged fallback cases. Source and test diff inspected: route selection matrix and composed idle/busy handoff fixtures assert no external send, internal dispatch, and rejection of implicit targeting; model/channel are mocked. Upstream author reports passing focused tests and a negative run without the fix; not independently executed here. The PR timeline records an adapted stable backport and a beta.2 backport batch on November 4–5; no shipped tag or deployed version verified. The rolling [session-tool contract](https://github.com/openclaw/openclaw/blob/main/docs/concepts/session-tool.md) additionally documents preserving the originating recipient and thread for completed same-session follow-ups; it is documentation, not current-source or release proof. This is evidence of a narrow historical routing defect and a useful small fix, not evidence of a general tenant-isolation failure in current OpenClaw.

**Our exact owner evidence.** At Orchestrator [a66e4da](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/a66e4da133044c835217fa7f573d8df6f860f2ad), [Agent Communication](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a66e4da133044c835217fa7f573d8df6f860f2ad/docs/domain/contexts/agent-communication/README.md) explicitly owns immutable message content, fixed audience fingerprint, stable recipient delivery identity, current-grant checks, and separates product participants from runtime sessions. It is already the correct boundary. [OD-026](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a66e4da133044c835217fa7f573d8df6f860f2ad/docs/open-decisions/OD-026-communication-notification-and-attention.md) retains recipient-specific delivery and separates conversation, notification and attention; [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a66e4da133044c835217fa7f573d8df6f860f2ad/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) binds dispatch to exact audience, authority and installation revision. [OD-034](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a66e4da133044c835217fa7f573d8df6f860f2ad/docs/open-decisions/OD-034-external-integration-management.md) is explicitly deferred: external connectors are not admitted to V1. Inspected the actual [Orchestrator #119 diff](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/119/files) at [1fa1ce49](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/1fa1ce49e16b3264dc78dba955aa73ddab3529d5): its proposed merge adds a bounded accepted-design record for a manual after-turn switch within one existing direct audience, no queue retargeting, a fresh technical target, authorized source occurrences and retained predecessor obligations. This is compatible, not an omission requiring a change to #119; keep its scope. No new product code or actual product conformance inferred.

**Conditional comparison (U/N/C, ordinal 1–10; C higher is harder).** Within the future external continuation profile, not a product ranking:

| Option | U/N/C | Fit and principal limitation |
| --- | --- | --- |
| Reuse owner-local durable recipient intent; keep accepted logical audience separate from session, continuation and current adapter route | 9/9/4 | Preserves existing contracts and constrains retries; exact endpoint/installation binding and last-mile authorization still need the selected connector. |
| Keep current direct-only implementation; do not auto-deliver to any external destination until an authorized recipient intent exists | 9/9/1 | Smallest initial scope and no external leakage path through this feature; deliberately does not offer external delivery or cross-surface routing. |
| Separate every channel/session entirely | 7/8/4 | Useful optional isolation policy, but duplicates conversations or loses shared authorized history; does not by itself protect explicit sends or stale/rebound installations. |

Recommend the second for the admitted profile and the first when external delivery is in scope. Do not use the latest session route as authority. OpenClaw's scoped producer override is a good repair for its own architecture; ours already separates product communication from provider state, so copying its routing heuristic is not necessary. A new universal delivery service, global routing lock or generic context owner is not justified. This update is prose only (0 production/test LOC); product estimates are deferred until an actual connector and implementation boundary exist, not invented here.

**Smallest owner refinement / falsifying scenario.** OD-026/032 should preserve an explicit no-external-delivery state as distinct from unknown or an omitted route, and bind any accepted delivery to its logical recipient, original message/intent and authorized destination context, not to current session activity. Store enough owner-specific evidence to reject unintended recipient substitution after restore/retry, connector replacement or account/thread rebinding. Do not freeze old grants: recheck current authorization and installation validity at dispatch. A legitimate endpoint update may be resolved by the owning policy for the same logical recipient; if that identity/authorization cannot be proved, hold/reject rather than guess. No protocol enum or specific schema selected. Prerequisites: selected delivery scope, actual owner policy and connector capabilities; remote effects after a lost acknowledgement remain governed by OD-032, not a promise of exactly-once sends.

In the existing direct-Conversation conformance, accept a message for audience A, replace its technical target and attempt a replay with a different audience B; require conflict/no B dispatch, while authorized replay to A retains the original receipt. For the future external profile, use a fake adapter: accept an internal-only continuation with a prior external route A, queue behind another turn which records route B, restart, then resume. Expect canonical internal output only, zero sends to A/B and no implicit target for a new outbound proposal. Positive control: accept an explicit external reply for A and ensure a subsequent unrelated route B cannot redirect it; retry under the same intent, then revoke or rebind A's installation before dispatch and require a blocked/held outcome (or truthful unknown if already handed off). This adds a scenario to existing owner acceptance, not an obligation to implement connectors now.

**Two self-critique passes.** (1) Diagnosis: the actual patch is narrower than blanket channel isolation; shared authorized history is legitimate, and unchanged external/unknown-route branches are counterevidence against treating this as a universal fix. Test fixtures demonstrate the asserted mechanism, not real user exposure, release-wide correctness or revocation guarantees. (2) Proportionality: the current audience fingerprint and last-mile owner model already supply the structural protection; no new ID/service/ADR is required for the initial direct case. The future external binding and policy details remain open under OD-026/032/034. Do not reopen or block #119 on deferred connector behavior. No independent review or test execution claimed.

### Dec 3: verified artifact versus integrated outcome — CO-G4 / OD-027 / E2

**Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.**

**Disposition:** minimal acceptance refinement for owner review, P0 before promising verified integration (not before ordinary artifact-only completion). Scope: new Orchestrator Work Coordination and provider-specific SCM evidence; no legacy Desktop, generic merge service or new gate. Reviewed 2026-12-03.

**Incident and counterevidence.** [Multica #7948 (2026-09-02)](https://github.com/multica-ai/multica/issues/7948) reports three occurrences across two agents of fixes pushed to an already merged PR, leaving follow-up commits outside main. The [maintainer response](https://github.com/multica-ai/multica/issues/7948#issuecomment-5524395419) acknowledges the workflow hazard but declines a platform guard, explaining why start-of-turn freshness and Git ancestry (especially squash/rebase merges) are insufficient. Closed as not planned; no corresponding guard/fix release established. This is a hosted-app report and maintainer reasoning, not an inspected hosted implementation. [Multica #8429](https://github.com/multica-ai/multica/issues/8429) reports the converse: a remote PR merged but local snapshot ancestry protection refused delivery. Maintainer retained this guard deliberately on September 16; remote delivery and local retained-state safety are different promises. Do not weaken the latter to repair the former.

A related, narrower missing-evidence failure has a source-inspected repair: [Multica #8935](https://github.com/multica-ai/multica/issues/8935), reported for CLI/daemon 0.6.0, described PR-check waits that never fired when link or check snapshot was unavailable. [Merged #9066 / 756cdd91](https://github.com/multica-ai/multica/commit/756cdd915c85e7b0192e3134eec4939b56d005d2) adds recoverable diagnostics and retains polling, scoped to direct issue links; inspect the [condition implementation](https://github.com/multica-ai/multica/blob/756cdd915c85e7b0192e3134eec4939b56d005d2/server/internal/service/issue_wakeup_condition.go) and [PR evaluation tests](https://github.com/multica-ai/multica/blob/756cdd915c85e7b0192e3134eec4939b56d005d2/server/internal/service/issue_wakeup_condition_pr_test.go). Tests cover missing links, disabled snapshots, pending snapshot and diagnostic recovery; inspected patch only, not executed upstream. A DB-backed test in issue_wakeup_condition_test.go checks recovery firing once. This is not a repair of #7948, evidence of a complete integrated artifact, or proof of deployed Cloud permission correction. Exact release inclusion not verified.

**Independent narrow witness:** Git 2.47.3, disposable repository and local bare remote, no external service. Strengthened witness after post-publication critique: base has two separate allocation files A=1 and B=1, with invariant A+B <= 3. Candidate A changes only A to 2; candidate B changes only B to 2. Both independently pass from the same base. Fast-forward A, then merge B without textual conflict: combined sum is 4 and the invariant fails. A later commit on B pushes successfully to the local remote's B ref but is not an ancestor of remote main. Four observations reproduced. The earlier witness checked only B in isolation and therefore did not demonstrate two independently passing candidates; this replaces that narrower example, not the underlying Git result. No GitHub PR API, Multica execution or product qualification claimed. This distinguishes non-overlapping edits with semantic incompatibility and successful publication of a branch from integration. [GitHub merge queue documentation](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue) describes testing a temporary combined group including the latest target and predecessors; vendor-documented reference, not a requirement to build a queue or independent audit of GitHub.

**Existing owner boundary and patch review.** [Accepted ADR-0072 at a66e4da](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a66e4da133044c835217fa7f573d8df6f860f2ad/docs/decisions/0072-atomic-work-completion-evaluation.md) already pins immutable candidate, artifact, plan and completion basis; Work Coordination alone commits terminal truth and material rework supersedes evaluation. [Orchestrator #128 exact head 56714680](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/56714680d1f38cf3d7e320b8ff6e4e3c2cb451e4/docs/open-decisions/OD-027-configurable-work-lifecycle.md) proposes alternatives and a two-candidate scenario for target drift. Actual diff inspected: preserves artifact-only option and explicit authorized reopening; this is sound. Refine the existing scenario: a conflict-only rule is insufficient even for disjoint files, and refreshing the target before integration is not proof against movement during integration. Neither a remote merged flag nor a successful push proves this candidate's final integration or local allocation retention. Keep remote integration evidence with its existing adapter/effect owner, not another Work authority. [Conductor research #47](https://github.com/agent-teams-ai/engineering-research/pull/47) patch at a87c25f7c78ffa455d3d91f7e200c0c8c9ac6e3f supplies CO-G4 as documentation evidence, not a source-inspected competitor defect. The newer #128 owner proposal is not accepted here.

**Alternatives (U/N/C; different guarantee scopes made explicit).** Reuse accepted ADR-0072 and offer artifact-only completion, with integration explicitly separate/unclaimed (9/9/2 for artifact-only; no product change if already selected, no reliability claim for integration). For a plan promising integration, reuse the existing candidate/evidence and typed effect boundaries, verify the combined candidate against the applicable target and accept provider-confirmed integration evidence bound to that result, or hold when unsupported (9/8/5 for that scope; provider capabilities and ambiguous effects constrain N). A provider-native merge queue is a credible later integration mechanism (8/8/5 for supported queue profiles; not a universal requirement, use native rather than implement a scheduler). Do not compare N across different promises as a common ranking. Conditional preference: first for the initial artifact-only profile; second when integration is actually promised, with native queue as an adapter option. This acceptance refinement itself is docs-only P=0/T=0; product sizing remains with OD-027's existing estimates, pending a provider-capability spike rather than adding invented estimates.

**Two critique passes.** Diagnosis: the report's lost work was recoverable on a branch, not proven destruction of bytes; checking PR state on start reduces the problem but cannot close the race, and ancestry is not a general PR identity. A fresh read followed by an unconstrained write has a check/use gap; a local receipt does not manufacture remote atomicity. The #9066 diagnostic is useful for liveness, not correctness. Necessity/proportionality: do not require every manual/non-code Work to know a target or re-run unrelated gates. Artifact-only completion stays valid; actual integration is separately visible. For an integration guarantee, use provider-supported exact candidate/target evidence and reconcile outcome; if the provider cannot enforce the requested precondition or prove the result, hold/explicitly report uncertainty instead of claiming success. Avoid blanket invalidation and custom merge queues.

**Smallest falsifying acceptance refinement for CO-G4 / OD-027:** two independently verified candidates from one target, with disjoint edits whose combination violates a registered invariant. A integrates, B receives stale successful verification; move target again between fresh observation and attempted integration. A plan requiring integrated success must not complete B on stale or merely branch-local proof. If the provider supplies a correct combined-result check/conditional integration mechanism, bind actual result to B and accepted verification; otherwise retain pending/refusal/unknown, reconcile lost ACK without a duplicate merge. A closed/merged earlier PR followed by a successful push of a new commit cannot count as integration of that new commit. An artifact-only negative control can complete with separate integration pending/failed, and an unrelated metadata change must not invalidate it. A remote success must not discard an unresolved local retention obligation. Prerequisites: actual supported SCM profile and owner-defined relevant verification/identity semantics; no global protocol field required. Late-change exposure: immutable candidate evidence and completion records may otherwise require migration or reinterpretation when introducing integration-aware completion. Route to existing #128 rather than a duplicate plan.

### Dec 3: retained approval identity is not approval of edited intent — E2/E6 / OD-032

**Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.**

**Disposition: existing boundary / prove, with an open granularity question.** P0 before offering durable exact-action approval across state changes and resumed execution; not a global delivery gate. Scope: new Agent Teams product-owned approvals and relevant resumable Runtime profiles. Reviewed 2026-12-03; Python LangGraph OSS library only, not LangSmith Deployment. No live provider, competitor suite or product E2E executed.

**Incident and actual patch evidence.** [LangGraph #9076](https://github.com/langchain-ai/langgraph/issues/9076) (Sep 25, reported Python 3.13 / langgraph 1.2.12, InMemorySaver) describes an interrupt disappearing from the snapshot after a manual state edit while the node is still pending; an answer addressed to the original ID re-pauses, unlike scalar resume in the reporter's scenario. The author's [discussion](https://github.com/langchain-ai/langgraph/issues/9076#issuecomment-5836637733) proposes preserving interrupt identity. The later [#9171 exact head 13fd50c0](https://github.com/langchain-ai/langgraph/tree/13fd50c0f0411574d999847929a9b328b5af5492) is **closed, unmerged** at review: its actual patch introduces checkpoint task-ID overrides and functional call identity seeds, matches surviving tasks by name/path and carries selected pending interrupt/resume and cached results. It saves the new checkpoint and then the carried writes through separate calls; atomic publication across those calls is not established by this patch. Its inspected sync/async parameterized tests include nested tasks, bulk updates and a material change: question payload contains x=1, the test changes x to 2, asserts unchanged interrupt contents/identity, then accepts the response and expects x=3 in the non-subgraph case. This is a deliberate framework continuity behavior, not a demonstrated authorization bypass. The author's test-pass claims are not independent runs; external Postgres/Redis tests were excluded. #9076 remains open; no released fix established. Neither a thread/node-name key nor blindly accepting a scalar fallback safely establishes exact product-action approval.

**Counterevidence: an upstream fix to a distinct correlation problem.** [#8579](https://github.com/langchain-ai/langgraph/issues/8579) reports ambiguous scalar answers accepted with two pending interrupts nested in one parent task; [#6956](https://github.com/langchain-ai/langgraph/issues/6956) reports the second interrupt incorrectly omitted from the pending node list. The actual merged [#9103 / e6cf9ea6](https://github.com/langchain-ai/langgraph/commit/e6cf9ea667ccfdec27dc229a69255f2b938d0991) centralizes interpretation of pending writes, separates control from completion writes, adds NO_WRITES for successful empty-output tasks, and considers all outstanding interrupt IDs. Inspected tests include second-question pending state, multiple nested interrupts rejecting unaddressed resume, and finished task with falsy output. The [1.2.13 release preparation #9205 / 8e15e0d0](https://github.com/langchain-ai/langgraph/commit/8e15e0d0bcffa6d3d5a776206e6e8163a3595463) records that fix; installed package not verified. The patch explicitly documents that older checkpoints without the completion marker may still treat finished no-output tasks as pending, and that partial output with an error is treated as finished. Do not infer exact-once effects, safe old-state migration, or resolution of #9076 from this separate fix. The [framework study at current research main](https://github.com/agent-teams-ai/engineering-research/blob/7d4f4b92cb5e937df71c109ac80c009865481ce2/docs/studies/agent-runtime-framework-research.md#targeted-approval-state-follow-up--2026-12-02) already covers explicit per-call decisions versus tool defaults and old-reader compatibility; this case adds the narrower edited-intent/retained-correlation discriminator.

**Our exact baseline and contributor patch challenge.** [Orchestrator main a66e4da, OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a66e4da133044c835217fa7f573d8df6f860f2ad/docs/open-decisions/OD-032-last-mile-side-effect-safety.md#deferred-dangerous-action-approval-research) already leaves exact action/argument binding, edits, revocation and expiry open; [Approval Management](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a66e4da133044c835217fa7f573d8df6f860f2ad/docs/domain/contexts/approval-management/README.md) is proposed, owns product decisions, not technical runtime permission. [OD-027](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a66e4da133044c835217fa7f573d8df6f860f2ad/docs/open-decisions/OD-027-configurable-work-lifecycle.md) requires historical published semantics not change silently; [OD-033](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a66e4da133044c835217fa7f573d8df6f860f2ad/docs/open-decisions/OD-033-ooda-convergence-and-context-activation.md) separates observations and action-capable activation. Inspected current [#119 at 1fa1ce49](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/1fa1ce49e16b3264dc78dba955aa73ddab3529d5) diff: bounded manual after-turn continuation requires predecessor evidence and preserves separate owners; it does not establish paused dangerous-action transfer. Do not expand that PR. [Extension Foundation #76 at 3d5f9e2a](https://github.com/agent-teams-ai/extension-foundation/tree/3d5f9e2a7a7cd1b3545cf5e33ed2536b56aa6cfa) proposes exact selected artifact/contract revisions and no transitive authority; sound, but version selection alone cannot bind the intended action arguments or decide whether a prior approval is still valid. No additional plugin SPI or change to that proposal is justified.

**Alternatives (U/N/C; ordinal and scoped).** (1) Reuse existing feature-owned typed intent, Approval Management evidence and current last-mile checks: retain logical wait/decision correlation where safe, but require owner-defined exact semantic scope to still match before an approval satisfies an action (9/9/4 for the mediated exact-action profile; existing ownership fits, explicit binding/reconciliation increases complexity modestly). (2) For the first profile with no qualified in-place semantic edits or incompatible continuation, refuse that edit or visibly supersede the affected approval and issue a new request; preserve unrelated decisions (9/8/2 for this narrower profile; easy to reason about but interrupts useful work, and still requires durable cancellation/late-answer handling). (3) Preserve every runtime interrupt ID across edits without independent semantic binding (8/3/4; attractive UI continuity, rejected as product authorization since same ID is not same intended effect). Conditional preference: first for the exact-action guarantee, second as the smallest adequate initial restriction; third may be a correlation-only adapter technique, not a grant. No new substantive owner choice is adopted, no implementation sizing is inferred from the upstream diff. This acceptance note is P=0/T=0; dependent LOC/time unknown until OD-032 chooses one concrete mediated feature and determines what its existing owner already supplies.

**Two self-critique passes.** Diagnosis: changing x is not necessarily changing an external effect; the upstream tests correctly demonstrate framework resume, not a security incident. Existing framework fixes reduce ambiguity; user-visible IDs can remain useful even when the authorized basis changes. Neither a digest nor an unchanged prompt proves a trusted decision or current permissions; the semantic owner must decide which dependencies matter. Necessity: do not invalidate on all state revisions, pin every process version forever, create a universal approval engine or add a new cross-product protocol field. Preserve historical decisions as evidence and make explicit refusal/supersession distinguishable from pending/answered. If existing contracts already enforce this, prove them; if provider cannot expose exact mediated action binding, do not claim that profile's guarantee. Runtime resume and technical permission are separate from feature approval, which is separate from last-mile receiver capability; retain the existing E2 uncertainty rule.

**Smallest falsifying acceptance refinement for OD-032 / E2 / E6.** In one existing synthetic mediated-effect fixture, persist two independently addressable waiting actions A and B. Show A to an eligible approver with exact target/arguments. Apply an irrelevant label edit (negative control: no extra approval merely because a generic revision advanced); then change one owner-declared material argument of A while its wait is retained across a checkpoint/restart or supported version change. Deliver the old addressed response twice and a scalar/ambiguous response with both waits pending. Assert no stale response authorizes the changed effect, no response for A satisfies B, and no generic auto-resume bypasses exact product intent binding. Preserve the old decision as historical evidence and expose a recoverable superseded/held state rather than a silently lost wait. Obtain a correctly scoped decision for the changed action, revoke current execution authority before dispatch (negative control: no effect despite correct correlation), then repeat with current authority and existing receiver idempotency/receipt semantics. Do not infer success from an answered question, a terminal-looking snapshot or a missing output marker. Prerequisites: chosen mediated feature, authoritative semantic change rules, supported checkpoint/recovery profile and actual receiver safety. Late-change exposure: persisted approval identity/scope, old checkpoint semantics and public resume contracts could otherwise need reinterpretation or migration. Route to the existing OD-032 deferred approval research and E6 compatibility horizon; no duplicate plan or new gate.

### Dec 4: language-runtime upgrades can change durable replay — E1/E6 and OD-035/049

**Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.**

**Disposition: already covered by accepted engine/profile boundaries; prove one additional representative history.** P0 before claiming safe upgrade/resume of an affected durable workflow, not before unrelated manual Work or Runtime delivery. New organization only. Review 2026-12-04 (Chisinau date).

**Incident, exact source and fix.** [Temporal TypeScript SDK #2269](https://github.com/temporalio/sdk-typescript/issues/2269), reported July 29, 2026, describes Node 26.5.0 with SDK 1.21.1: newly available native ECMAScript Temporal reads the host clock inside a workflow despite the SDK's Date override. The report includes a workflow/replayer case whose timer branch changes after a time threshold; that is author-reported reproduction, not an independently executed test. Inspected [v1.21.1 / 2503d4b4 global-overrides.ts](https://github.com/temporalio/sdk-typescript/blob/2503d4b454c21284cf6f1a919c9ea62bd059253d/packages/workflow/src/global-overrides.ts): it substitutes workflow time for Date and does not override Temporal.Now. The issue was closed October 29, 2026 by [PR #2488](https://github.com/temporalio/sdk-typescript/pull/2488), merged [b8b09adc](https://github.com/temporalio/sdk-typescript/commit/b8b09adc80211ce80cd2230323136455c6ce64e7); the PR has an upstream APPROVED review. Its actual patch replaces five native clock/date methods with workflow-time methods, rejects other function-valued clock methods except timeZoneId, and adds a fixed-timestamp test with explicit UTC and an injected unsupported method. The author reports 83 tests passed on Node 26.5.0; inspected tests, not run here. [Released v1.26.0 / f649d56a](https://github.com/temporalio/sdk-typescript/blob/f649d56a70f7e7eae5a921897b3b229970cd0b27/CHANGELOG.md#1260---2026-11-16) lists the correction on November 16, and its [actual shipped source tree](https://github.com/temporalio/sdk-typescript/blob/f649d56a70f7e7eae5a921897b3b229970cd0b27/packages/workflow/src/global-overrides.ts) contains the replacements. No installed release, upstream test execution or independent product reproduction established; the available local Node 22.16.0 lacks the native global.

**Counterevidence and residual scope.** This is a fixed historical SDK issue, not evidence of a current Temporal defect or reason to replace the engine. The actual fix leaves system time-zone selection unchanged when no explicit zone is supplied; the fixed UTC test does not establish replay invariance across different host zones, time-zone database revisions, or histories originally produced using the old unpatched clock. Different replay branches under such conditions are an inference requiring a real history witness, not an observed post-fix bug. A workflow that never calls the affected API need not suffer this incident. Deterministic workflow time is not a trusted current authorization clock or physical liveness clock.

**Our current boundary and contributor patch.** On [Orchestrator main e0f14628](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/e0f14628edad071984a4a5ea6d4cfb2873d7b807), accepted [ADR-0116](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0f14628edad071984a4a5ea6d4cfb2873d7b807/docs/decisions/0116-native-temporal-for-fully-local-durable-workflows.md#implementation-and-release-obligations) already requires exact engine/SDK/Node/OS qualification, representative N/N-1 histories, old worker availability, skipped-release schema upgrades and clock-change tests. The earlier native evidence used SDK 1.24.0; this is an evidence pin, not current production dependency or permission to change it. [OD-049](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0f14628edad071984a4a5ea6d4cfb2873d7b807/docs/open-decisions/OD-049-trigger-originated-work.md) is open and retains product occurrence identity, calendar/DST semantics, recoverable admission and authority outside the engine. Inspected actual [merged Orchestrator #122](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/122) final head [7f322b2d](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/7f322b2d7e6086516b276d7e2ff858414152dbd0): its occurrence key, serialized admission and DST cases preserve the product boundary but do not themselves qualify replay across changing language/runtime and host-zone inputs. Inspected [Runtime #276 final head 0375fd11](https://github.com/agent-teams-ai/agent-runtime/tree/0375fd111b37b041cf406c3d7b0c138205e87fc6), a closed PR with a proposed liveness ADR: it correctly distinguishes suspension-excluding elapsed budgets from native ceiling deadline semantics. Do not make those physical clocks deterministic replay clocks. No change to either proposal's scope is needed.

**Alternatives within existing E6 compatibility options (U/N/C, ordinal).** (1) Keep ADR-0116 and its existing supported-release/old-worker policy, restrict durable orchestration decisions to replay-safe recorded values and qualify the specific calendar/clock history in the existing suite (9/9/3: directly fits the accepted boundary, supports a strong bounded guarantee with explicit inputs, low incremental complexity). Preferred; not a new engine or new gate. (2) Use the existing E6 restricted stop/drain/upgrade profile when a representative old history is incompatible (8/8/4: credible containment for supported drainable work, but loses live continuity and needs actual settlement/restore evidence; parked waits cannot be discarded merely to update). Existing incompatible-version lanes remain an E6 option only when necessary, not a new universal clock layer. Do not rely on a dependency semver upgrade or fresh-history tests alone for old-history compatibility. This research edit has P/T zero; incremental fixture/adapter sizing and engineer-days are unknown until the selected actual OD-005 production workflow, current pins and existing replay fixtures are inspected. Existing E6 sizing ranges are not estimates for this narrower case.

**Two critical review passes.** Diagnosis: the original SDK bug depends on a newly exposed language global, not on every host clock change; the reviewed fix has clear positive regression evidence and preserves explicit time-zone behavior. Do not infer silent duplicate external effects from a replay failure. The remaining possibility of divergent calendar branches must be tested against actual retained histories, including cases without the affected API. Necessity: ADR-0116 already owns release compatibility and OD-049 owns product time/calendar policy; an additional global clock service, custom scheduler or product history schema is not justified. Keep engine time internal, record business occurrence identity and applied calendar policy at its owner, and require fresh real authority at last-mile dispatch under OD-032. Existing manual Work is unaffected.

**Smallest falsifying acceptance refinement (E1/E6, ADR-0116 and OD-049).** For the first actual workflow that makes a durable time-dependent decision, persist a representative history with an admitted or pending occurrence around a calendar/expiry boundary. Evict/restart the Worker after the boundary, then replay the same retained history with the proposed supported SDK/Node combination and different host time-zone configuration (explicit configured product zone held fixed). Verify that accepted occurrence identity, command/receipt and recorded branch do not change; no duplicate or missing Work, no unintended effect and no silent history reset. As a negative control, exercise a deliberately incompatible time-dependent branch and require safe refusal/reconciliation or an existing compatible Worker/qualified migration path; revoke authority before dispatch and verify that historical time never renews it. Test a fresh history too, but do not substitute it for retained-history replay. Prerequisites: exact supported release tuple, real owner-local workflow and selected OD-049 calendar policy; if that feature remains deferred, keep this scenario deferred with it. Late-change exposure is retained workflow history and public occurrence identities, not a proven missing product field. Route to existing ADR-0116 release qualification and E6; no additional mandatory architecture review, policy adoption or implementation authorization.

### Dec 4: optional hook trust is not required policy readiness — MU-G5 / E6 / A9

**Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.**

**Disposition: already covered in owner boundaries; propose one joined acceptance refinement.** P0 before advertising mandatory plugin-backed policy enforcement, P1 before freezing retained grant/artifact identity for such a profile. Not a demand to make every hook mandatory, nor a blocker for ordinary optional extensions. Reviewed 2026-12-04, new organization only.

**Evidence and conditions.** [Codex #63133](https://github.com/openai/codex/issues/63133) (Nov 22; open on review) reports approved plugin hooks becoming unavailable after cache reconstruction in CLI 0.171.0 on macOS, despite unchanged source files. The reported Git metadata churn is a narrower cause than arbitrary cache or source changes; the discussion also distinguishes floating-source drift and proposes an exclusion, not a verified merged fix. Related [#56520](https://github.com/openai/codex/issues/56520) (Oct 23; open on review) reports npm-generated symlinks being refused in 0.164.0, and [#61741](https://github.com/openai/codex/issues/61741) reports ambiguous diagnostics when hooks are skipped. These are user reports, not independently executed evidence. Source inspected at [0.171.0 commit ccf9be8, fingerprint](https://github.com/openai/codex/blob/ccf9be8cc458bd6b8336fe84d68d8893f2691a5e/codex-rs/hooks/src/engine/plugin_fingerprint.rs) and [trust check](https://github.com/openai/codex/blob/ccf9be8cc458bd6b8336fe84d68d8893f2691a5e/codex-rs/hooks/src/engine/plugin_trust.rs): the scan includes repository metadata, rejects unsupported entry types, and explicitly describes itself as best-effort source identity rather than integrity of all runtime artifacts. The [Dec 4 main snapshot 9a02cfa](https://github.com/openai/codex/blob/9a02cfab4a2dfc574174b9b4ceff7aa2e6943575/codex-rs/hooks/src/engine/plugin_fingerprint.rs) still has those exclusions and rejection semantics. No complete later release fix established.

The earlier merged security-strengthening [PR #54619 / 2bf2bdf](https://github.com/openai/codex/pull/54619) (Oct 16) adds bundle-content verification, separate persisted approval hashes and a shared legacy migration baseline. The inspected upgrade/rollback test changes prove what upstream intends to check, not an independent test run. Most importantly the actual [core test at merge commit](https://github.com/openai/codex/blob/2bf2bdf82c33f4c66ba3f0767b8e4b6a933aac40/codex-rs/core/tests/suite/hooks.rs#L4625-L4880), named `plugin_pre_tool_use_blocks_exec_command_before_execution`, explicitly expects the first two attempts to be blocked by the approved plugin, the changed plugin not to execute again, and the subsequent harmless test command marker to exist. That is an **inspected test assertion**, not observed execution here. The [0.171.0 discovery code](https://github.com/openai/codex/blob/ccf9be8cc458bd6b8336fe84d68d8893f2691a5e/codex-rs/hooks/src/engine/discovery.rs#L325-L344) classifies ordinary plugin hooks as optional. This is legitimate optional-hook behavior, not a proven bypass of a mandatory Codex security policy. It becomes a product safety defect only if an integrating Host treats that optional hook as its sole mandatory policy enforcer. No offensive test, real provider execution, plugin installation or upstream test run was performed.

**Our current baseline and patch review.** [EF main 65233d0, plugin delivery plan](https://github.com/agent-teams-ai/extension-foundation/blob/65233d072c7010938b1d641ff70b1341769d76fb/docs/architecture/plugin-delivery-plan.md) already distinguishes verified immutable artifact/import closure, Host admission, current product grants, custody and actual receiver checks. [Orchestrator main e3d8d84, OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e3d8d84c743c346fd17e0587edd60495d39768a3/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) assigns business dispatch admission to the feature and authority provider rather than an extension. Actual [contributor EF #76 at 3d5f9e2](https://github.com/agent-teams-ai/extension-foundation/tree/3d5f9e2a7a7cd1b3545cf5e33ed2536b56aa6cfa) remains open; its diff pins selected artifact digests and provider/contract/grant inputs, separates required and optional contributions, and calls for refusal before protected effects. This is correct proposed coverage, not a shipped guard. Its E3–E5 acceptance can discriminate trust refusal from authorization refusal without adding another owner. The prior MU-G5 mutable-catalog record addresses admitted descriptor versus result; this is distinct availability of a required policy before dispatch.

| Alternative (within declared mandatory-policy or optional-only scope) | U/N/C (/10) | Rationale and falsifier |
| --- | --- | --- |
| Keep current receiver-owned admission and immutable artifacts; an explicitly required policy contribution must be ready and current or the affected protected operation is refused/held | 9/9/3 | Preferred for mandatory claims. Existing owner contracts and deny path, not a new policy engine. Strong fit because verified artifact is separate from effective grant; reliability depends on actual receiver enforcement. No fallback to optional hook success or stale result. Complexity mainly one joined owner-local acceptance case. |
| Initial profile treats provider hooks as optional only, with product policy independently enforced at existing receiver; refuse to advertise stronger mandatory-hook guarantees | 9/9/2 | Simplest initial profile and no change to optional provider behavior. Strong within this narrower scope; no guarantee of hook availability. Negative control: optional convenience hook unavailable, unrelated permitted work proceeds visibly. |

Two credible directions are sufficient; a second universal policy store or custom hook hashing protocol is not justified. Both can coexist in different profiles. This documentation change has zero production/test LOC; incremental code/test LOC and engineer-days for the stronger profile are unknown until its first real Host receiver and provider readiness surface are selected and inspected. Do not derive estimates from upstream Rust LOC or infer a measured probability from scores.

**Two critique passes.** Diagnosis: a whole-directory digest is conservative but not a proof of the exact executable closure, and an immutable artifact digest need not be identical across separately built artifacts with the same source. Never ignore metadata or symlinks wholesale to make approvals stable: they may matter to the selected packaging or execution profile. Preserve upstream's justified refusal of changed unapproved content. The inspected test establishes optional semantics, not an actual mandatory-policy violation. Necessity: the existing Host/feature receiver is the authority. Do not require every provider to expose hook introspection or every optional feature to fail closed. If required readiness cannot be established for a provider, exclude that guarantee from the profile rather than widening privileges or auto-reapproving. For source-backed packages, prefer the existing verified packaged identity over a second mutable-cache fingerprint scheme; retain provenance separately, and never translate approval across a changed artifact without its owning policy.

**Smallest falsifying acceptance refinement, E6/MU-G5 and EF E3–E5/OD-032.** In an existing isolated fixture with harmless simulated protected effect, register one required policy contribution and one optional convenience contribution. With approved exact artifact and current grant, first demonstrate the expected policy decision and allowed control. Rematerialize the *same verified artifact* into a fresh cache (not a new build); then independently make the required contribution unavailable, invalid, or not ready through a supported test seam while retaining its historical enabled/approved status. The protected receiver must refuse or hold, with no effect, and classify readiness/trust failure distinctly; it must not count a missing decision as allow. A genuinely changed artifact still needs the applicable admission/grant policy; restoring a valid artifact cannot silently restore revoked authority. With only the optional contribution unavailable, unrelated authorized work can continue and the omission remains visible. Record evidence using existing owner identities; no additional public field or gate is mandated. Prerequisites are an explicitly selected mandatory profile, known receiver and current owner policy, and a qualified materialization path. Late-change exposure: persisted installation/grant identity, required versus optional contract semantics and published readiness guarantees; fixing after dependent plugins assume optional fallback may require compatibility migration. No owner decision adopted, product code changed or qualification claimed.

### Dec 4: confirmed broker acknowledgement is not a business receipt — E2/D3 and OD-009/022

**Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.**

**Disposition: already covered / prove on the selected adapter.** P0 only before promising crash-safe durable local event handling. Review 2026-12-04; new Orchestrator Fully Local R1 JetStream, not legacy Desktop. One material question: whether a broker-confirmed ACK may retire the application's stable deduplication evidence or certify a recovered subscription. It may not. This is an acceptance refinement under existing E2/D3, not a new storage owner.

**Public report, source and fix status.** [NATS #8821](https://github.com/nats-io/nats-server/issues/8821), opened Nov 1, reports redelivery after successful AckSync followed by abrupt server process death on Linux, NATS 2.15.2 and nats.go 1.53.1, even with sync_interval: always. A contributor's Nov 2 discussion identifies asynchronous consumer-state flush; the report's R3 comparison is author-reported, not independently verified. At the proposed fix's exact base [44fa1cd6](https://github.com/nats-io/nats-server/tree/44fa1cd696474e31a3a85890d9a889e08f3b2404), inspected [updateAcks](https://github.com/nats-io/nats-server/blob/44fa1cd696474e31a3a85890d9a889e08f3b2404/server/consumer.go#L3246-L3274) sends the standalone reply immediately after the store update, whereas [UpdateAcks](https://github.com/nats-io/nats-server/blob/44fa1cd696474e31a3a85890d9a889e08f3b2404/server/filestore.go#L14352-L14442) changes in-memory state and kicks the [asynchronous flusher](https://github.com/nats-io/nats-server/blob/44fa1cd696474e31a3a85890d9a889e08f3b2404/server/filestore.go#L14147-L14230). This supports the reported mechanism; it is not a measured failure rate. [PR #8947](https://github.com/nats-io/nats-server/pull/8947), opened Nov 27, remains open/unmerged at inspected head [9bd74c7f](https://github.com/nats-io/nats-server/commit/9bd74c7fd5b29438880d61fadbc50d18a0c7115f). The actual patch waits for a file-store flush before reply and batches callbacks. Its new TestJetStreamConsumerAckSyncPersistedOnDisk reads the stored ack floor and pending count after concurrent AckSync and synchronous Term under Limits and WorkQueue retention. This is test-inspected, not executed; the test does not kill/restart the server, simulate power loss or establish every retention/profile combination. The underlying [writeStateLocked](https://github.com/nats-io/nats-server/blob/44fa1cd696474e31a3a85890d9a889e08f3b2404/server/filestore.go#L14625-L14657) uses optional sync. No release carrying the proposed fix is established. Ordinary NATS at-least-once delivery remains appropriate; a confirmed ACK has a narrower meaning than application completion.

**Current owner baseline and counterevidence.** Research main [de54a549](https://github.com/agent-teams-ai/engineering-research/tree/de54a549d9ed585259db26607e0e834daa73ce97) and Orchestrator main [34bc6a0c](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/34bc6a0cd2ea0fbdbd7a2b0bb56cfe0c6802a024) inspected. Accepted [ADR-0004](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/34bc6a0cd2ea0fbdbd7a2b0bb56cfe0c6802a024/docs/decisions/0004-broker-neutral-events-with-jetstream.md) and [ADR-0035](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/34bc6a0cd2ea0fbdbd7a2b0bb56cfe0c6802a024/docs/decisions/0035-managed-local-nats-jetstream.md) already choose context-owned outbox/inbox and a local durability-first broker. Most importantly, ADR-0035 records its own historical spike: twelve rapid broker crashes caused 64 redeliveries of confirmed ACKs, with all messages preserved. That is retained owner-reported experiment evidence, not a run performed here. [Eventing and Reliability](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/34bc6a0cd2ea0fbdbd7a2b0bb56cfe0c6802a024/docs/architecture/eventing-and-reliability.md#consumer-inbox) already commits inbox and owned effects together before ACK; logical subscriptionContractId is independent of replica or ordinary implementation version, with deduplication retention covering supported replay and disaster-recovery horizons. [OD-009](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/34bc6a0cd2ea0fbdbd7a2b0bb56cfe0c6802a024/docs/open-decisions/OD-009-event-journal-retention-and-replay.md) owns replay class/completeness and [OD-022](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/34bc6a0cd2ea0fbdbd7a2b0bb56cfe0c6802a024/docs/open-decisions/OD-022-jetstream-topology-migration.md) owns safe migration. Actual contributor [Orchestrator #131 patch at e0da63c](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/e0da63c2502fd8fe4cdb4942fa41c57d1206a47a) (closed) introduces proposed capability/authority and plan-boundary refinements, not broker receipt semantics. [Runtime #276 at 0375fd11](https://github.com/agent-teams-ai/agent-runtime/tree/0375fd111b37b041cf406c3d7b0c138205e87fc6) (closed) concerns turn liveness and settlement; its progress or closure evidence is not transport acknowledgement. No change to those contributor scopes is warranted.

**Alternatives, same crash-safe handling guarantee (U/N/C).** Keep existing inbox-before-ACK, stable logical subscriber identity and replay-horizon retention; prove the exact local adapter with broker restart after positive ACK (9/9/2; direct fit, independent transaction protects against duplicates, narrow fixture not extra production service). Prefer a later verified upstream ACK durability improvement within the same design if needed for measured redelivery cost (7/8/4; plausible performance/operability value, open fix and dependency qualification needed, still needs inbox). Replace application deduplication with broker AckSync (2/3/3 for the requested business guarantee; reject: a transport receipt cannot establish atomic application state, independent restore correctness or external-effect safety; apparent simplicity shifts cost into recovery). Separately, requiring R3 on every local install while retaining the inbox is deferred, not equated with broker-only correctness: the report's R3 observation is not independent qualification and there is no measured need justifying the additional local operational footprint. No production-code estimate is claimed; acceptance fixture effort unknown until exact existing adapter harness is inspected. No product/board score change.

**Two self-critique passes.** Diagnosis: the issue shows possible repeated delivery, not a proved duplicate business effect or permanent message loss. R1 asynchronous flush is not itself an architectural failure under at-least-once semantics; fixing it is useful but the proposed test is not crash qualification. Our earlier owner spike already anticipated the risk, so this is corroboration, not discovery of a missing architecture invariant. Necessity: no mandatory R3, extra ACK ledger, protocol field, universal retry service or duplicate outbox. Do not extend inbox retention forever without a declared replay horizon. The negative control is independent application restore: an old database may lack a committed inbox/effect while a newer broker cursor suppresses replay; deduplication alone cannot fix that case. Use OD-009's declared replay class and existing integrity reconciliation, or explicitly refuse an unsupported restore; do not claim a general cross-store restore guarantee.

**Smallest falsifying acceptance case:** use the existing selected local adapter fixture with a disposable file-backed R1 broker, stable event E, subscription S and context-local SQL transaction. Commit inbox(S,E) and one effect, obtain positive synchronous acknowledgement if supported by the selected client, then kill/restart the broker; cover both no-redelivery and redelivery paths (force redelivery deterministically in the adapter fixture if the actual broker does not reproduce it). Rebind the same logical S with an ordinary compatible handler rollout and redeliver E; assert exactly one committed effect and unchanged semantic dedupe scope. Separately restore an older application snapshot without that receipt while retaining the newer broker state: readiness must not silently imply complete processing; reconcile against the declared authoritative retained source or report the typed unsupported/gap outcome. Include an uncommitted handling attempt as a control: no ACK before commit, subsequent delivery remains eligible. Prerequisites: actual pinned broker/client, supported restore/replay profile, durable source coverage and safe test isolation. Late change exposure is expensive if durable inbox keys, retention or retirement were coupled to broker cursor or ACK; current accepted contracts avoid that coupling. No live broker, upstream tests, local product E2E or independent review executed in this iteration. Route to existing eventing/OD-009/022 and E2 acceptance, not an additional gate.

### Dec 4: ambiguous workflow admission must retain its product identity — PD-01 / E2 / OD-005

**Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.**

**Disposition: already covered / prove.** P0 before promising crash-safe prompt/activation admission; P1 before freezing the durable command-receipt identity and retention policy. New Runtime/Orchestrator only. Scope: an application records a logical input, submits it to a durable workflow, and loses the response. The source comparison below is a design review, not a reported or reproduced Paradev production incident. Reviewed 2026-12-04.

**Source-inspected behavior and counterevidence.** Existing PD-01 in the [Paradev dossier](../competitors/competitor-watchlist.md#paradev-targeted-source-audit-2026-12-02) identifies a bounded prompt-ID cache. At [the pinned API path](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/trpc/src/router/agent/turns.ts#L58-L204), `recordTurn` checks duplicates against stored prompt IDs before persisting a new turn or steer; a duplicate whose turn is not running is not delivered again. This is material positive evidence, so cache eviction alone is NOT proof of duplicate execution through the normal API. However, the catch around `deliver` invokes `forgetUndelivered` for any thrown error. For a newly started turn this deletes its row if still running; for a newly joined steer it removes the prompt ID. The inspected [client](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/agent-harness/src/session/client.ts) awaits executeUpdateWithStart and does not supply an explicit updateId in these calls. The [workflow](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/apps/agent-worker/src/workflows/agentSession/agentSession.ts#L32-L130) remembers a maximum of 500 recent prompt IDs, and [carries pending turns and that set](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/apps/agent-worker/src/workflows/agentSession/agentSession.ts#L226-L275) on Continue-As-New. It exits when idle and a fresh workflow start supplies only sessionId. All three inspected files have identical contents at the newer checked source [a042b37b](https://github.com/ParadevAI/Paradev/tree/a042b37b698dc96cbc48084999ec77702bff859b); no installed release or specific fixing PR confirmed.

The [workflow tests](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/apps/agent-worker/src/workflows/agentSession/agentSession.node-test.ts#L132-L166) verify a recent repeated prompt does not run twice, with fake Activities; the [activity tests](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/apps/agent-worker/src/activities/createActivities/createActivities.test.ts#L231-L297) cover resumed delivery and distinguish identical text intentionally sent twice. Inspected, not executed. Those tests do not establish the combination of ambiguous API response, product-record removal, and replay across eviction/restart. Other adapter or reconciliation protections may prevent a real duplicate effect; neither an actual Paradev outage nor that end-to-end failure is established. The [Temporal message-passing documentation at d32a69a7](https://github.com/temporalio/documentation/blob/d32a69a76bc7c625f06730666eceb54c8d865604/docs/encyclopedia/workflow-message-passing/handling-messages.mdx#exactly-once-message-processing) explicitly limits server Update-ID deduplication to a Workflow run. It also describes request-ID protection for retried client calls; do not conflate a single SDK retry with a new application call after response loss or a new run.

**Narrow independent witness.** Executed an in-memory JavaScript model of the inspected FIFO Set and conditional receipt removal: six assertions passed (first acceptance, immediate duplicate refusal, eviction after 500 distinct later IDs, acceptance after eviction, accepted workflow identity surviving modeled row deletion, and a modeled new product identity after retry). The last two assertions assume an accepted Update whose API call throws while the product row is still running; that is the failure injection, not proof the deployed SDK produces this sequence. No upstream server, actual provider call, product test, or independent reviewer was used.

**Our boundary.** [Accepted ADR-0116](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/34bc6a0cd2ea0fbdbd7a2b0bb56cfe0c6802a024/docs/decisions/0116-native-temporal-for-fully-local-durable-workflows.md) already separates authoritative product state and receipts from engine progress; it requires bounded history and receipt retention. [OD-005](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/34bc6a0cd2ea0fbdbd7a2b0bb56cfe0c6802a024/docs/open-decisions/OD-005-temporal-workflow-boundary.md) retains two 35/35 component spike results and stable command ID, receipt and expected revision requirements; exact first process, thresholds and reconciliation remain open. [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/34bc6a0cd2ea0fbdbd7a2b0bb56cfe0c6802a024/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) distinguishes confirmed non-delivery from uncertain effects. Inspected actual open [Orchestrator #121 at 19777a53](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/19777a53dd17ba3dd4394fb3839283f8616fff82) patch: it adds an advisory link and a spelling entry, not an execution contract. The [#122 final proposal at 7f322b2d](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/7f322b2d7e6086516b276d7e2ff858414152dbd0) (closed at inspection) preserves individual admitted occurrence receipts and recoverable creation intent on cursor advancement; its patch is consistent with this lesson, not evidence of runtime qualification.

**Alternatives for the same admission guarantee (U/N/C, ordinal).** Existing owner-local durable admission/receipt with same-key reconciliation and bounded cache only as optimization: **9/9/3**, preferred; the accepted boundary directly fits, reliable if the receipt and wake obligation commit atomically and retention covers permitted retries, modest additional acceptance work. A finite application replay horizon with explicit stale-key rejection or lookup/hold after expiry, using the same durable owner receipt rather than indefinite storage: **8/8/4**; credible for a bounded profile, but expiry must remain enforceable across backup/restore and idle restart; the owner must distinguish an expired retry from a genuinely new key without relying on a deleted row alone. Treat an SDK error as non-admission and trust a finite in-workflow ID cache alone: **2/3/2**, reject for the stated guarantee (simple but discards durable evidence of uncertain outcomes). These are proof/retention variants of existing ownership, not a new service or a requested ADR. Incremental production/test LOC and engineer-days unknown until OD-005 chooses its first concrete process and existing receipt retention is inspected; this research edit is docs-only (0 production/test LOC). No change to selected Temporal engine.

**Two self-critique passes.** Diagnosis: the normal API duplicate lookup, conditional writes, workflow carry-over, and immediate duplicate test are important counterevidence. A cache eviction is not a product failure by itself; the ambiguous response is the discriminating condition and the risk is lost admission identity, stranded input or repeated work, not a confirmed duplicate side effect. Necessity: preserve the existing accepted boundary, not an everlasting global ID table or generic deduplication engine. A conclusively rejected admission may be released; ambiguous delivery retains its stable logical identity and a reconcilable obligation. Bound the allowed retry horizon to retained proof or reject/hold stale requests rather than silently interpret them as new commands. Do not collapse input admission, technical execution or external-effect outcome.

**Smallest falsifying acceptance scenario:** in OD-005's first actual application/Temporal fixture, admit input P, retain its stable key and simulate loss of the response after the workflow accepts it but before the caller records the acknowledgement. Crash the caller, force Continue-As-New or a supported fresh idle workflow start, then retry P at the supported retention boundary. Assert one durable admission identity, one logical obligation with a recoverable outcome or explicit hold, no second logical provider turn caused by the ambiguous admission (technical retries may still occur under the existing execution/reconciliation policy), and no silently lost admitted input. Repeat with a genuinely rejected update (safe retry) and a different key carrying identical text (legitimate new input); test expired keys separately. Before freezing receipt storage and public retry behavior, record who owns expiry and how restored copies preserve the accepted retry horizon. Late change can require migration of persisted command keys, pending-input receipts and externally visible retry semantics. Route to OD-005/032 and existing E2/PD-01, not an extra global gate.

### Dec 4: partial recovery must not authorize destructive compaction — PD-02 / PD-10 / PD-11 / E2 / E6

**Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.**

**Disposition: already covered / prove for the existing relational reference; open question before a future destructive history-retention or nontransactional storage adapter.** Reviewed 2026-12-04. P0 before promising preservation of acknowledged offline work through recovery and cleanup; P1 before freezing a persisted snapshot/journal or adapter contract that permits deleting retained source records. New Sync Foundation and its product-owned stores only. Not a recommendation to adopt Automerge or replace PowerSync/SQLite.

**Incident and source evidence.** Automerge Repo [#781](https://github.com/automerge/automerge-repo/issues/781) (Oct 5, open at review) reports a partial incremental file left by an adapter failure; reload silently drops the incrementals and a subsequent compaction deletes even valid persisted chunks. Reported configuration: Repo main 2.6.0-alpha.5, Automerge 3.2.6, Node; the report includes a fault-injection test but it was not executed here. The paired core report [#1590](https://github.com/automerge/automerge/issues/1590) reports the same partial-input behavior at 3.2.6 and 3.5.0. At exact Repo main [6e2101ac](https://github.com/automerge/automerge-repo/tree/6e2101acbf1151cf35d6bd17b7dc61a6384fc828), [StorageSubsystem.ts](https://github.com/automerge/automerge-repo/blob/6e2101acbf1151cf35d6bd17b7dc61a6384fc828/packages/automerge-repo/src/storage/StorageSubsystem.ts) records metadata for all read chunks before calling loadIncremental on their concatenation, updates stored heads to the returned document, and saveTotal deletes the listed old keys after saving the new snapshot. Its missing-saved-head guard is useful against a stale imported document, but after partial load the saved heads themselves describe the partial result. [NodeFS adapter](https://github.com/automerge/automerge-repo/blob/6e2101acbf1151cf35d6bd17b7dc61a6384fc828/packages/automerge-repo-storage-nodefs/src/index.ts) uses writeFile in place and an in-flight memory cache; the cache is not crash durability. At exact core main [4d522589](https://github.com/automerge/automerge/blob/4d522589cf4b4bfff01db2789861d535a71c3ccf/rust/automerge/src/automerge.rs), the unsigned partial-load arm still returns without applying the partial changes when the policy ignores the error. Source-inspected mechanism; no runtime reproduction or installed-release claim.

**Fix status and counterevidence.** [PR #600 / 628b3c9b](https://github.com/automerge/automerge-repo/tree/628b3c9b739d24d6071016d674ff9874b5816fb5) is closed unmerged. Its inspected patch uses temporary files, file sync, rename and POSIX directory sync, and tests overwrite, concurrent writes, temporary-file cleanup and rollback of the in-memory cache on write failure. These tests were inspected, not run. Its author reports fewer torn writes; the patch cannot repair already unreadable input or prove cross-key completeness, and Windows metadata durability has explicit limits. The [reporter's follow-up](https://github.com/automerge/automerge-repo/issues/781#issuecomment-5998996463) proposes per-chunk validation/retention and describes a prototype, not a merged fix. [#601 / ce1f63de](https://github.com/automerge/automerge-repo/tree/ce1f63dece58160fbe035017f79516a26a3f82a4) is an open Subduction tracking PR, not a verified shipped repair. No released end-to-end correction established. A complete transactional database is materially different from the reported file adapter; do not infer that this incident occurs in SQLite, PostgreSQL, PowerSync or Agent Teams.

**Our current owner boundary.** Sync Foundation main [906d09ef](https://github.com/agent-teams-ai/sync-foundation/tree/906d09efb96305931a226c49f3c510f1d55f7321): [offline client plan](https://github.com/agent-teams-ai/sync-foundation/blob/906d09efb96305931a226c49f3c510f1d55f7321/docs/plans/offline-client-contracts-plan.md) already forbids representing corrupt/unavailable storage as an empty successful result. Accepted [D6](https://github.com/agent-teams-ai/sync-foundation/blob/906d09efb96305931a226c49f3c510f1d55f7321/docs/plans/offline-retention-recovery-plan.md) separates original command validity, result retention, reuse guard and local draft/native queue custody. It deliberately holds unknown work, rather than manufacturing new intent. Inspected merged [Sync #6 / 77810a31](https://github.com/agent-teams-ai/sync-foundation/tree/77810a314244717fc94ddc7d2680e5b49f7834f0) patch including its real PG restore and existing-custody-only changes; [#7 / 05dd2849](https://github.com/agent-teams-ai/sync-foundation/tree/05dd28492acb99aff592273ac3cf3d37c3ad6c6d) actual test patch provisions a separate fresh PowerSync projection from restored PG and asserts no upload from clean read-only replicas; also exercises real quota refusal and explicit origin clearing after export. Both workflows on #7 exact head returned success. [D7 plan](https://github.com/agent-teams-ai/sync-foundation/blob/906d09efb96305931a226c49f3c510f1d55f7321/docs/plans/offline-reference-flows-plan.md) excludes disk corruption and power loss, so passing D7-F is not proof of recovery from torn persisted data. Existing PD-02/10/11 reference patterns in the [watchlist](../competitors/competitor-watchlist.md#paradev-targeted-source-audit-2026-12-02) and E2/E6 below are the research route; owner decisions remain local. No shared queue, new public protocol or repair manager.

**Alternatives for the stated no-silent-loss guarantee (ordinal U/N/C, not probability or measured reliability).** A: retain the relational/native-engine profile and existing typed storage refusal/hold, qualify the actual owner cleanup boundary when applicable (9/8/2: strong fit and low incremental complexity because ownership and transactions exist; N is conditional on a rejecting test, not a disk-corruption guarantee). B: for a future file/chunk adapter that has a destructive compactor, require read/coverage validation and retain unaccounted source records; pair with atomic publication appropriate to that adapter (8/8/5: good fit only to that future profile, reliability depends on actual durable-write and completeness semantics, moderate platform/recovery complexity). Atomic per-file write alone prevents some new tears but cannot justify deleting prior unreadable or unapplied history; no separate scored architecture option is needed. Prefer A now, defer B until a real adapter/profile requires it. This research edit changes zero production/test LOC; incremental test and engineering-day sizing unknown until the actual cleanup and fault-injection seam is identified, rather than guessing.

**Two critique passes.** Diagnosis: the reported bug is not CRDT convergence failure as such; it couples permissive recovery with destructive cleanup. Full coverage is distinct from parsing, a matching checksum or a successful new write: a valid later chunk may still depend on a missing earlier change. Atomic replacement is valuable but not a proof of multi-record retention. A deliberately authorized expiry or explicit discard is not the same as silent loss, and a rebuildable read projection is not authoritative unsent work. Necessity: do not add per-row checksums, manifest schema, second journal, global quarantine service or automatic salvage to the existing database profile based on this evidence. Use current owner-local retention and typed unavailable semantics; only prove a destructive compaction path if one actually owns durable user work. The exact storage fault policy and format must be scoped by each owner; no generic claim of arbitrary hardware corruption survival.

**Smallest falsifying acceptance case, when the owner exposes destructive retention/compaction of authoritative history:** using a disposable store in that actual profile, persist acknowledged A, then simulate an interrupted write of B, persist a valid later C where the profile permits it, restart and attempt recovery plus the actual cleanup path. Require either complete verified recovery of acknowledged independent/causally reconstructible work, or explicit degraded/unavailable outcome retaining unreconciled originals and preventing destructive collection or automatic replacement intent. Assert no silent empty/successful projection for lost authoritative draft/receipt, no deletion of an unaccounted acknowledged original, and no cross-scope exposure. Healthy complete history and authorized deliberate expiry are positive controls; a read-only rebuildable projection is a separate case. If the engine refuses the failed write and disallows C, verify the refusal and retained A instead; do not simulate impossible engine behavior to manufacture a defect. Existing D6/D7 owner fixtures are the starting point; a corruption/torn-write campaign needs an explicitly supported storage/failure envelope. Late change exposure: persisted journal/snapshot format and deletion eligibility, recovery of offline drafts and receipt identities; adding these guarantees after irreversible pruning cannot reconstruct destroyed history. No independent critic or upstream execution performed in this iteration.

### Nov 28: smallest early owner decisions for useful plugin and fleet behavior

[Operational competitor/source comparison](../technologies/modularity-and-extension-contracts.md#operational-plugin-parity-and-friction--source-follow-up-2026-11-28)
adds evidence from OpenClaw, VS Code, Grafana, JetBrains, OSGi, Temporal,
Envoy and a source-pinned Kubernetes Agent Sandbox warm-pool controller.
This is a **research routing update**, not accepted product API, SDK,
new admission, plugin permission policy or extra organization release gate.
Use the existing owner plan, identify what it already covers, and accept only
the smallest missing dependent design contract **before its implementation**.

| When to decide | Already specified; do not redesign | Remaining first useful choice or rejecting witness |
| --- | --- | --- |
| Before a product publishes install/enable/disable APIs or a plugin catalog | EF E4/E5 separates installed artifact, enablement, grants, active generation, canonical data and cleanup. Product/receiver owns effects. | Name which owner persists the request and consent to **newly declared capabilities**; refusal must leave old useful work untouched. Identify cold metadata vs actual active/useful state and actionable reason before fixing any public UI or SDK shape. |
| Before exposing a selective live replacement UX | GM owns immutable plans; LMU F4/F5 already requires old/new affected closure, shared resource retention and bounded retirement. | Decide whether a specific Host needs read-only update-impact reporting (changed/retained consumers, authority delta, held work, expected stop/restart and unknown result). A stale preview is not a permission grant or successful publication. Do not create a generic preview manager for ordinary static helpers. |
| Before agents are allowed to update a plugin that their current turn uses | LMU F4/F5 already forbids self-wait and owns separate management intent; Orchestrator and Host own conversation continuation. | For the selected product, end/settle the holding turn, delegate the same update request and resume only from the actual applied/failed/unknown receipt under current authority. Test the old-turn/self-cleanup deadlock and duplicate resume. This is **product** E2E, not a new LMU generic conversation API. |
| Before retaining or deleting installed plugin code and companion assets | EF E5 and LMU F4/F5 already separate generation, artifact, old clients, cleanup debt and physical release. | Include references held by delayed hooks, MCP/provider registrations, streams, and captured companion files as applicable; a reported uninstall must not erase bytes still needed by a live holder. Test unrelated plugin B remains useful during A's failed replacement. Preserve existing artifact-retention owner. |
| Before a hosted warm sandbox pool becomes an admission resource | AR C0-C3 already owns quota, identity, fair dispatch, physical custody and observed capacity; no new scheduler is authorized. | At the chosen adapter, distinguish desired pool, informer-observed members, in-flight creates/deletes, truly Ready/claimable members and already-claimed resources. Under sustained arrival and stale cache, refuse double allocation, replenish without starvation and keep control progress; measure indexed/paced/jittered alternatives only if that profile is selected. |
| Before large-scale observation/rollout schemas | Platform owns staged/accepted/observed installation; AR limits metric cardinality, queue bytes and control budget; Orchestrator owns causal replay. | Prove useful behavior after apply, not ACK or healthy-looking snapshot alone. Pin native worker versions through retained work, bound per-agent metric labels, and restore pending command/receipt IDs through version skew. Do not expose global scans or a synchronous Platform lookup on every agent step. |
| Before claiming an industry-leading plugin author experience | EF E6 and shared LMU authoring route already require one external headless plugin, useful call and errors; optional UI remains optional. | Measure exact author steps, packed imports, cold startup, first useful result and refusal diagnosis for one independent Host. If a small typed adapter suffices, **stop**; do not invent a universal renderer, plugin DSL, separate registry, mandatory Wasm runtime or another lifecycle library. |

**Priority rule:** these are P0 only before the *affected* public contract,
Host adapter, schema or claimed profile is implemented. They do not block
ordinary static Get Modular modules, Fully Local startup, unrelated product
work or ongoing native foundation qualification. Qualify one positive and
one deliberately rejecting case with the real owner. Record the selected
variant, excluded guarantees, source/fixture identity and an exact link in
the owning plan; close a row by pointing to existing equivalent coverage.
No new universal readiness score or checklist per file.

### Implementation decision and sizing packet (2026-11-28)

Status: recommended engineering sequence for owner review, **not adoption of
Q1-Q7, a new required gate, an implementation assignment or an approved public
contract**. It refines the preceding early decisions and their existing owner
plans, without counting their prior estimates a second time. The objective is
competitive useful plugin behavior and narrow failure scope, not feature count
or a claim that our current code outperforms OpenClaw.

#### Source inventory and practical baseline

| Exact inspected source | Reusable now | Remaining gap |
| --- | --- | --- |
| [LMU `da34ba61`](https://github.com/agent-teams-ai/live-module-updates/tree/da34ba61c0998acf526465ba047b4f5eab44d85b/src) | 1,529 physical TS lines in 15 production/export files (1,409 nonblank); one finite cooperative coordinator, invocation reservation, generations, compatibility, prepare, publish/lookup, useful adoption probe and original cleanup | Explicit stream lifetime, affected coherent cohorts beyond the single selected update domain, durable Host custody/restart and longer-lived execution profiles |
| [EF candidate `de323977`](https://github.com/agent-teams-ai/extension-foundation/tree/de323977f1320280496d2d7f4d894b4a7beaef20/packages), [PR #70](https://github.com/agent-teams-ai/extension-foundation/pull/70) | 787 physical TS lines in 13 package source files (731 nonblank); typed contribution matching, inert bounded carrier, actual verified artifact adapter and admitted evaluation | Package admission/managed-toolchain delivery remains open. E4-E6 installation/state/grants, independent product integration, supported native containment and release are not yet supplied by these packages. |
| [GM `e5bed69b`](https://github.com/agent-teams-ai/get-modular/tree/e5bed69b096949346b9c2ffeed24850f86abd406) | Public Core/Assembly 0.8.0 contracts, Resources, Observation, optional Effect, compiler diagnostics and explicit composition | No need for a second compiler, container or private lifecycle-kernel import; use public composition facts and qualify only an actual missing capability. |
| [Runtime Stage K](https://github.com/agent-teams-ai/agent-runtime/blob/e8c12c5b3d659f6530d6e17c9242c180f3410ffe/docs/spikes/stage-k-capacity-fairness-results.md) | Accepted PostgreSQL 18.4 model: 32 concurrent claims for 8 slots, 10/10/10 equal-tenant grants, replay and reclaim controls, 300-grant soak | No agent/provider/worker launched in Stage K. Production C1-C3 allocator, real control capacity, multi-controller/native custody and fleet evidence remain distinct. |
| [OpenClaw `de4d1cc8` manifest](https://github.com/openclaw/openclaw/blob/de4d1cc8c1d9361da01eae3f29ef347e3631fe4c/docs/plugins/manifest.md#generation-overlap), [handover eligibility](https://github.com/openclaw/openclaw/blob/de4d1cc8c1d9361da01eae3f29ef347e3631fe4c/src/plugins/plugin-turn-handover-eligibility.ts), [tool handoff](https://github.com/openclaw/openclaw/blob/de4d1cc8c1d9361da01eae3f29ef347e3631fe4c/src/agents/tools/session-tool-handoff.ts) | Explicit author opt-in to overlapping generations; serialized replacement otherwise; eligible model-step handover and detached terminal management intent | Transfer the useful principles, not its registry or Gateway authority. Overlap and handover are not equivalent; a process-wide reload stop is not the desired default for independent product areas. |

The physical-line counts exclude fixtures/test API, package admission scripts,
locks, configuration and documentation. These are source measurements, not
release receipts or estimates of the entire repository. The exact candidate
heads may move; use current owner evidence at implementation time.

#### Recommended mechanism choices and alternatives

R = achievable reliability within the explicitly stated profile, U =
confidence in the recommendation from available source evidence, C =
conceptual/operational complexity (10 is highest). These are engineering
judgments, not measured availability. P/T are estimated **incremental
handwritten production/integration TS and test/fixture lines**; alternatives
within a question are not additive. A cheaper alternative with a weaker
guarantee is not rated as if it satisfies the stronger guarantee.

| Decision / alternative | R / U / C | P / T lines | Disposition |
| --- | --- | --- | --- |
| Q2: whole-Host drain and restart | 8 / 9 / 3 | 100-250 / 250-600 | Valid baseline and fallback; does not preserve independent useful work during restart. |
| Q2: smallest coherent affected cohort using old/new GM plans and one owner CAS | 9 / 8 / 6 | 650-1,300 / 900-1,800 | **Recommended.** Separate update domains only where shared owners and state permit. Borrow compatible dependencies; replace or coordinate the actual affected closure. |
| Q2: every module has an independently mutable generation and resolver | 5 / 6 / 8 | 1,500-3,500 / 2,000-4,000 | Reject as default. Cross-module authority/lifetime, reentrancy and shared resource costs; no need for a second resolver. |
| Q5: retain admitted work through explicit finite operation/stream custody | 9 / 8 / 5 | 350-750 / 600-1,200 | **Recommended first profile extension.** Use current LMU lifetime owner and native Resources/Effect when selected. |
| Q5: versioned safe-step agent handover within a continuing turn | 8 / 6 / 7 | 500-1,100 / 900-1,700 | Select only for a provider with a genuine checkpoint, after H1's basic authority/receipt contracts. Not arbitrary JS-stack or provider-session migration. |
| Q5: automatic cancel/restart or replay of old work on update | 5 / 8 / 4 | 200-450 / 400-800 | Only explicit interruption with known safe restart semantics; unknown effects cannot be retried automatically. |
| Q1/realm: finite trusted in-process evaluation budget, controlled restart | 8 / 9 / 3 | 180-400 / 300-650 | **Initial baseline.** Counter includes failed execution/validation; never claim ESM unload. |
| Q1/realm: recyclable subprocess per compatible trust/resource cohort | 8 / 7 / 7 | 700-1,500 / 1,000-2,000 | Preferred later native experiment for continuous updates; process placement alone is not hostile-code isolation. |
| Q1: existing qualified native executor for one Linux hostile-code profile | 8 / 5 / 8 | 900-2,000 / 1,400-3,000 | Preferred investigation where untrusted Node-compatible code is required. Reuse actual containment, receiver grants and custody; no isolation claim from a subprocess alone. |
| Q1: Wasm/WIT adapter for one constrained capability ABI | 8 / 5 / 8 | 700-1,600 / 1,000-2,500 | Alternative experiment, assuming an existing maintained sandbox-capable runtime. Cannot replace arbitrary Node plugins. Qualify host imports, quotas, stop and actual isolation. |
| Q1: JS Worker as the sole hostile-code boundary | 3 / 9 / 3 | 150-400 / 300-700 for trusted-worker plumbing only | Reject for hostile code; that cost cannot purchase the claimed security guarantee. No mandatory isolation runtime for ordinary modules. |
| Durable install: existing Host-owned PostgreSQL state/receipt adapter plus reusable EF contracts | 9 / 8 / 6 | 1,200-2,400 / 1,700-3,200 | **Recommended initial test Host**; no second product authority, no implicit production adoption. |
| Durable install: one generic global EF catalog/authority database | 5 / 8 / 8 | 2,500-5,000 / 3,000-6,000 | Reject conflicting authority. A catalog can be a derived discovery view, not the grant or active-head writer. |
| Durable install: local file snapshot only | 7 / 8 / 3 | 250-600 / 400-900 | Can fit a narrower restart-only, single-writer fixture; cannot prove concurrent durable grant/effect and installation recovery. |

For Q3, keep canonical business data with its owner, compatible reconstruction
and explicit migrations; do not snapshot arbitrary plugin heap. For Q4, confirm
actual useful new-generation work at the next eligible request/view boundary.
For Q6, rollback is a fresh authorized compatible transition; otherwise use
explicit recovery, compensation or fix-forward. For Q7, name the finite retained
client/asset/receipt horizon in the selected profile. Never choose an arbitrary
global retention duration or pretend to support indefinite offline clients.
A product can stop waiting at a deadline, but cannot declare physical disposal
or erase pending obligations because a deadline elapsed.

#### Incremental delivery estimate (one complete trusted reference profile)

These rows partition new work by semantic owner; existing GM/EF/LMU code,
earlier spikes and toolchain PRs are not included. Use actual E4 state/receipt
ports and their independent owner implementation first. The first Host may be
a disposable qualification Host with real PostgreSQL and actual signed OCI;
the second independently wired Host tests public packages, not a second stable
SPI implementation. P and T are conditional estimates, not targets to fill;
a proven existing implementation can reduce any row to zero.

| Slice / existing owner | P lines | T lines | Engineer-days | R / U / C |
| --- | ---: | ---: | ---: | --- |
| A. Small typed author path, metadata and actionable first-use errors / EF E6 and existing GM builder | 200-450 | 350-700 | 3-6 | 8 / 8 / 3 |
| B. Durable installation, enable/disable/remove, grant delta, expected revision, actual state and receipt adapter / EF E4-E5 and selected Host | 1,200-2,400 | 1,700-3,200 | 10-18 | 9 / 7 / 6 |
| C. Coherent affected update groups, read-only impact, actual revalidation and unrelated-work continuity / LMU F4 and GM public facts | 650-1,300 | 900-1,800 | 6-12 | 9 / 8 / 6 |
| D. Explicit stream custody, cancellation, old-generation drain / LMU F4/F5 | 350-750 | 600-1,200 | 4-8 | 9 / 8 / 5 |
| E. Bounded cumulative evaluation, companion retention and controlled restart / EF loader, LMU and execution owner | 180-400 | 300-650 | 2-5 | 8 / 9 / 3 |
| F. Joint installed/packed signed artifact journey and cross-owner fault cases not already counted in A-E / existing shared reference | 120-300 | 700-1,400 | 4-7 | 9 / 8 / 5 |
| **Total A-F (conditional)** | **2,700-5,600** | **4,550-8,950** | **29-56** | 8 / 6 / 6 |

Total handwritten P+T is 7,250-14,550 lines; review/fix and native qualification
time is included in engineer-days, not calendar/CI queue time. Exclude upstream
toolchain/admission completion, broad product implementation, production UI,
cross-OS hostile isolation, marketplace, multiserver ownership and real fleet
qualification. Allow approximately 150-400 additional SQL migration lines and 150-300
configuration/documentation lines for the one fixture if required; their effort
is already included in the B/F day ranges, not their TS totals. Estimates assume existing artifact
verification, GM public composition/resources and LMU operation are usable.

Optional, separately selected delivery increments (do not add them merely to
complete a feature list):

| Profile / existing owner | P lines | T lines | Engineer-days | R / U / C |
| --- | ---: | ---: | ---: | --- |
| G. One recyclable Node subprocess cohort, typed IPC and actual exit observation, not hostile-code containment / LMU + selected executor | 700-1,500 | 1,000-2,000 | 7-15 | 8 / 7 / 7 |
| H1. Agent self-update intent, settlement of the holding turn, same-session receipt/resume and offered-tool identity / actual Run/Agent owner + Runtime | 600-1,300 | 1,000-2,000 | 6-12 | 8 / 7 / 6 |
| H2. Safe model-step handover inside a continuing turn, only if the provider offers a qualified checkpoint / Runtime and Run owner, incremental beyond H1 | 500-1,100 | 900-1,700 | 5-10 | 8 / 6 / 7 |
| I. One selected Linux hostile-code containment adapter and receiver/custody proof, assuming existing admitted executor primitives / Runtime Security and physical execution owner | 900-2,000 | 1,400-3,000 | 10-20 | 8 / 5 / 8 |
| J. One Host-native management UI using the actual read-only explanation and current grants / product presentation | 350-800 | 500-1,000 | 4-8 | 8 / 7 / 4 |

G and I are different guarantees. If the same native transport/lifetime code
serves both, count it once after inventory. H1/H2 assume a real existing
continuation authority, not building all Run Orchestration. H1 ends the old
turn and resumes the same conversation; H2 preserves a selected continuing
turn at a provider-supported checkpoint. These are not interchangeable.
J excludes a universal UI schema and full marketplace.
A-F + G + H1 + J is the conditional trusted interactive target: 4,350-9,200
production/integration TS, 7,050-13,950 test/fixture lines and 46-91 engineer-days,
including the one disposable reference, one recyclable cohort, one product
handoff adapter and one management surface. It excludes H2/I, general product
foundation, release and cross-platform work. This is an implementation budget,
not a claim of comparative superiority; re-estimate at each selected seam. No credible cost estimate for all
target runtimes/OSes or stable public SPI before their contracts are selected.

#### Product contracts and fleet sequence before dependent implementation

Use the existing [Runtime capacity plan](https://github.com/agent-teams-ai/agent-runtime/blob/main/docs/architecture/capacity-admission-delivery-plan.md),
[Orchestrator OD-033](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-033-ooda-convergence-and-context-activation.md),
[OD-043](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-043-extension-lifecycle-catalog-and-hot-update.md)
and [Platform integration plan](https://github.com/agent-teams-ai/agent-teams-platform/blob/main/docs/architecture/shared-research-integration-plan.md).
Do not invent another shared scheduler, saga engine, cell directory or grant
ledger. Treat these as earlier contracts for existing delivery owners.

| C0-C3 or selected follow-up | Recommended first shape and invariant | P / T lines | Days; R / U / C |
| --- | --- | --- | --- |
| C0 | Name actual quota scopes, resource vectors, grant-opportunity bound, durable identities, data/control budgets, owner ports and support horizon before production schema. Reuse Stage K. | 0 production; existing model not recounted | 2-4; 9 / 8 / 4 |
| C1 | Owner-local indexed PostgreSQL queue and reservation CAS, exact replay/expiry/cancel/accounting; bound pending bytes and receipts. Broker wake is not authority. | 1,000-2,000 / 1,500-3,000 | 8-15; 9 / 7 / 6 |
| C2 | Bounded fair dispatcher, physical lease/fence/reclaim integration and actually reserved control capacity at downstream resources; real concurrent owners. | 1,500-3,000 / 2,000-4,000 | 12-22; 9 / 6 / 8 |
| C3 | Typed observation, bounded hosted worker/cancel/restart and overload proof under the selected profile; current worker version through retained work. | 600-1,300 / 900-1,800 | 5-8; 8 / 6 / 6 |
| Optional hosted warm pool | Desired vs observed vs in-flight vs claimable capacity, bounded indexed replenishment, sustained arrivals and cache lag, use real selected executor/adapter. | 500-1,100 / 700-1,500 | 5-10; 8 / 7 / 6 |

C0-C3 subtotal: 3,100-6,300 production/integration TS, 4,400-8,800 test/fixture
lines and 27-49 engineer-days, conditional on reuse of admitted ordinary
execution/custody. Confidence in sizing is low (4/10) until C0 inventories
the actual adapters; exclude new executor, business orchestration, multi-cell
implementation and any fleet/host resource costs. Existing Stage K model is
not production implementation. Warm pool and larger deployment are not in this
subtotal.

For a hard cap shared across independently admitted pools, start with one
quota owner and measure contention. Conditional **increment beyond C1-C3**:

| Alternative for one named shared quota | R / U / C | P / T lines; days |
| --- | --- | --- |
| One authoritative quota transaction serving two pools | 9 / 8 / 5 | 250-600 / 500-1,000; 4-8 |
| Explicitly conserved finite shares, reclaim and rebalancing | 9 / 6 / 8 | 900-1,800 / 1,500-3,000; 10-18 |
| Independent per-replica counters without conservation | 4 / 9 / 3 | 0 additional shared-cap code; reject for the shared-cap guarantee |

The first two estimates assume the C1-C3 store, receipt and worker seams
already exist, and cover only one quota/owner and two pools, not arbitrary
cross-cell migration. Choose finite shares only when measurement justifies
the added stranded-capacity, recovery and operational cost. See D2. Re-estimate
on the selected topology; do not count ordinary C1-C3 twice.

Before a product exposes model-step hot handover, Runtime/Run/Agent Context
must bind the exact offered tool contract/version and selected implementation
to the pending invocation and receipt. Do not validate old arguments against a
new same-name tool or silently invoke another provider. At an admitted safe
checkpoint, re-resolve compatible tools under current receiver grants and
retain original command/effect identity. If the provider cannot expose this
checkpoint, keep the admitted work pinned or report the explicit supported
interruption; do not fake continuation. These are H1/H2 product-specific contracts,
not a new shared LMU protocol or work added to the finite Host fixture.

For physical cells, retain stable logical identities, a single placement/
authority owner and exact effect/receipt identities now. Do not promise
automatic cross-cell Run moves, global throughput or a 300k fleet from a single
pool. A later hosted two-cell boundary requires actual source fencing,
destination custody, migration/recovery and a named load envelope; production
sizing remains open until placement/store/provider seams exist. Benchmark
useful throughput, p95/p99 admission and control latency, memory, queue bytes,
storage contention, cleanup debt and per-tenant fairness before changing
physical topology. Use several cells only when workload/failure/tenancy
requires them, preserving a real one-agent local profile.

#### End-to-end implementation and review sequence

1. Finish existing EF #70 and LMU #12 and their selected admission/toolchain
   dependencies; do not add these new profiles to either current PR. Record
   exact source and actual package availability/admission.
2. Start A/B and C in existing semantic owners once their applicable contracts
   are selected; keep pure authoring/static composition independent. Use real
   typed plugin A/B with independent useful effects and actual signed artifacts.
3. Verify rejected capability expansion and stale preview cannot change grants
   or active generation. Install, invoke, update, disable, uninstall and
   restart with canonical data preserved. Inject lost publish ACK, crash
   between durable write and local route installation, conflicting request,
   late callback and failed preparation. Preserve the exact original receipt.
   A Host must refuse admission when its local routing view cannot establish
   the selected authoritative revision. LMU currently reads a synchronous
   inert owner snapshot while publication may settle asynchronously. The
   durable Host adapter must define a bounded affected-domain admission
   barrier across commit, local visibility, lookup and recovery; a stale local
   projection cannot authorize new work. Verify crash on either side of the
   commit and reconstruction on cold start. Do not treat an asynchronous
   database commit and an in-memory assignment as one atomic operation.
4. Test continuous unrelated work while replacing an affected cohort. A shared
   mutable owner cannot be updated independently by two cohorts. Hold old work
   and companion bytes until real settlement; reject excess retention, verify
   actual release, repeat within measured budgets, and demonstrate fresh useful
   B rather than just successful activation. Add D stream cancellation and
   independent original cleanup. E does not claim unlimited in-process reload.
5. Run F through the exact packed public surface in independent test Hosts,
   retain source/artifact/environment receipts, native positive and deliberately
   rejecting controls. Only later select G/H1/H2/I/J through their existing
   owner paths and actual product integration. Proof of H1 includes the holding
   turn ending, duplicate resume rejection, original unknown effect retained
   and no unrelated interruption. No claim that a fixture is a product release.
6. In parallel do C0 then the selected C1-C3. Reproduce the actual Stage K
   counterexamples at PostgreSQL/worker/receiver seams; compare indexed claims
   at sustained traffic and protect cancellation/reclaim under saturation.
   Preserve the existing native engine selection and local delivery route.
   Scale measured disposable workloads before selecting a new cell topology.

Open choices requiring owner policy, not speculative code: the first actual
untrusted execution/OS boundary (Q1), promised continuity versus explicitly
allowed downtime for a given capability (Q5), and the compatibility/retention
window for old clients (Q7). The bounded trusted reference can be planned and
qualified independently. When a product requires a stronger profile, report
its exact alternatives, denied guarantees, measured evidence and refreshed
P/T/effort; do not silently upgrade the trust or availability promise. No
additional broad architecture review gate is created.

### Owner follow-through for competitive plugins

The owner's expanded request on 2026-11-27 requires competitive modularity,
plugins and live updates as target outcomes. The [plan-level comparison](../technologies/modularity-and-extension-contracts.md#plan-level-plugin-parity-target-2026-11-27)
acknowledges competitors' substantial lifecycle designs and distinguishes
target architecture from executed guarantees. The following existing owner
records hold the concrete acceptance refinements; publication state remains
visible in each linked commit or PR.

| Owner and publication record | Existing document and required follow-through |
| --- | --- |
| [Get Modular #260](https://github.com/agent-teams-ai/get-modular/pull/260) | Compiler engineer handbook: selected-root closure versus affected old/new replacement, exact bindings and retained shared resources. |
| [Extension Foundation #71](https://github.com/agent-teams-ai/extension-foundation/pull/71), [clarification #72](https://github.com/agent-teams-ai/extension-foundation/pull/72) | OD-003: complete installed-plugin journey, trust profiles, versioned headless/UI contracts and authoring proof. |
| [LMU f38f2e63](https://github.com/agent-teams-ai/live-module-updates/commit/f38f2e634e7b9e28e4294f1ea8f7ead909e35ab9) | Foundation delivery plan: required continuous-update outcomes, applicable replacement modes, real stream lifetime, independent self-update and cumulative realm budgets. |
| [Agent Runtime #264](https://github.com/agent-teams-ai/agent-runtime/pull/264) | Capacity delivery plan: quota scope and release receipt, actual downstream control reserves, receiver enforcement and unresolved physical custody. |
| [Orchestrator #112](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/112) | OD-033 and OD-043: causal wait/wake and budgets, existing placement ownership, useful product lifecycle and compatible state/recovery. |
| [Platform #66](https://github.com/agent-teams-ai/agent-teams-platform/pull/66) | Shared research integration plan: mixed-version rollout, distinct authority dimensions, qualified future moves and bounded offline/revocation behavior. |
| [Engineering Foundation #489](https://github.com/agent-teams-ai/engineering-foundation/pull/489) | Executable capabilities, Deferred work: optional development-time conformance extraction with owner-supplied semantics and real-store/provider evidence. |

These reviewed owner updates add a net **374 Markdown lines across eight existing
documents**, separately from this research corpus and its review corrections.
They add **0 production/integration LOC and 0 new test LOC**. The full journey
is a required target; accepted finite envelopes and each owner's implementation,
public-contract, isolation and release qualification remain distinct.
Use these owner records for implementation sequencing and new estimates.

### Smallest documentation handoff

Close an item by linking existing owner coverage when it already specifies the
law and rejecting scenario. Add only a missing decision, parameter, supported
profile or counterexample to the existing plan/OD; preserve accepted ADR bytes.
Research records a proposal and cannot accept a new runtime, isolation policy,
public SPI, distributed topology or product capability.

For each applicable item, leave one owner-local record with: selected scope;
accepted invariant versus open mechanism; canonical owner; negative scenario;
implementation trigger; and a link back to D/E or A9/A10. A current source
inventory comes before any implementation estimate. Stop an extraction when
the existing primitive and conformance already cover the case.

**Initial minimal handoff estimate, before the expanded owner request:** about
40-65 changed/added Markdown lines for this
compact entrypoint, then roughly 150-250 lines across existing owner plans
for minimal routes and missing acceptance details after checking coverage.
The combined planning envelope is about 200-320 lines, not a requirement to
fill that many lines. Confidence is 6/10; editorial complexity is 3/10.
This excludes fully designing a new streaming, realm, transfer or quota profile.
Such a decision keeps its own contract, alternatives and estimate with its owner.

**Current code delta: 0 production/integration LOC and 0 new test LOC.**
Finite-profile iterator/self-wait probes, ESM retention and GM root-closure
semantics are not newly demonstrated defects of a supported consumer profile.
Do not add completed EF/LMU work or the existing S1-S5/C0-C3 programs to this
research as new implementation cost. D1-D3 implementation sizing remains
unestimated (confidence 2/10); overlapping alternatives are not summed.

P1 follow-through is a simple author-facing SPI and narrowly reusable
conformance after checking existing coverage. Reuse GM Resources/Observation,
Effect and the selected durable engine before proposing another shared runtime,
stream library, scheduler, analyzer or global lifecycle state machine.
Preserve the real one-agent local profile; qualify only the claimed workload.
The current index creates no new release gate and does not block unrelated work.

## Three bounded implementation questions within existing owner decisions

These cards preserve accepted product scope. They do not ask the user to select the product baseline again, create implementation authority, or establish a new prerequisite for research publication. D1 refines OD-024 within ADR-0045; D2 retains the existing initial C0–C3 architecture and compares conditional quota strategies for a later multi-pool scope; D3 selects a mechanism only after reading the actual producer contract. The source risks remain targeted cost hypotheses, not proof that a rewrite or additional service is needed.

All ratings are ordinal **planning judgments out of 10**, not probabilities or benchmark scores. `R` is conditional reliability in honoring the stated invariant if correctly implemented; `P` is confidence in the planning recommendation from the inspected evidence; `C` is conceptual and operational complexity, with 10 highest. Comparable correctly implemented choices receive the same reliability rating; complexity does not itself make a distributed design less correct. Planning confidence is separate from implementation sizing confidence.

**This documentation change adds 0 handwritten production TS LOC in every option.** Future implementation LOC is unestimated: the former decimal-thousand envelopes lacked an owner seam inventory and have been removed. Sizing confidence is **low, 2/10**, for all rows. The bounded scope column identifies existing/reused seams, the conditional change, and unresolved scope. It is an inventory assumption, not a line estimate. Existing functionality is counted once in its owning delivery: D2 sits **inside C0–C3**, ordinary S1–S5 is not an additional D2 cost, and alternatives are not summed. SQL migrations, native/Rust work, tests, failure/soak qualification, infrastructure, operations, generated code and UI require separate owner work categories; excluding them from TS LOC never excludes them from delivery effort.

### D1: how should authoritative hard-quota reservation state be maintained?

**Fixed baseline.** ADR-0045 already requires both soft limits and hard quotas, with distinct policy contracts sharing usage evidence. Each hard policy declares its unit/basis, reservation estimate and permitted overshoot. Immutable evidence remains with Usage Metering; rating/projections remain with Usage Accounting; Consumption Governance owns reservation authority. No option below reads another context's tables, turns sampled telemetry into usage authority, or replaces hard admission with an eventual spend projection. OD-024 owns exact quantities, periods, hierarchy, unknown outcomes and late corrections. [A2]

| Option | Same promised invariant; implementation tradeoff | R / P / C | Bounded seams and LOC status |
| --- | --- | --- | --- |
| **1. Narrow transactional reservation state — recommended starting candidate within OD-024** | Maintain authoritative governance-owned allowance/reservation state at grant, capture, release and expiry. Independently ingest usage evidence and publish rebuildable soft-threshold views. Avoid per-receipt tenant-wide accounting coupling while retaining a short serialization point where the hard allowance actually changes. | **8 / 8 / 5** | Reuse accepted exact-value types, owner transactions and idempotent publication. Conditional work: reservation transition/store plus policy reconciliation. OD-024 must first settle aggregate/scope/period semantics; existing implementations are reused. **0 now; future TS delta unestimated, sizing 2/10.** |
| 2. Recompute authoritative exposure at each reservation decision | Derive available allowance from governance-owned reservation/settlement facts within the same authoritative transaction, then reserve. Soft projections remain separate. Fewer maintained balance projections can simplify correction/rebuild reasoning, but decision work grows with the facts read unless the owner establishes a bounded summary. This is plausible for low admission rates or naturally bounded scopes. | **8 / 7 / 5** | Reuse the same contract, quantities and transaction owner as option 1. Conditional work: exposure-query/summary strategy and reservation write. No accounting-table join or general ledger service. Scope/period/correction cost remains unresolved. **0 now; future TS delta unestimated, sizing 2/10.** |
| 3. Finite suballowances issued by the same governance authority | Conservatively partition a declared hard allowance into fenced finite shares, each with a local reservation owner. Preserve total conservation, expiry and reconciliation; soft thresholds still share published usage facts. Can reduce same-scope grant contention but strands allowance and adds refill/reclaim/unknown-outcome obligations. Consider only after a concrete contention or autonomy need. | **8 / 5 / 8** | Reuse option 1's authority semantics. Conditional additional seams: share issuance, local debit binding and fenced return/reconciliation. Allocation unit, hierarchy and recovery behavior remain OD-024 decisions; no new service or distributed transaction is presumed. **0 now; future TS delta unestimated, sizing 2/10.** |

The recommendation is to keep synchronized work at the narrow hard-admission boundary, not to eliminate every lock. The measured quantity may be tokens, resource time, estimated money or another explicitly typed allowance; reserving an estimate does not guarantee actual external provider spend. Provider-enforced caps are separate capabilities. Paperclip's proposed bounded-lag spend architecture is useful for independent evidence ingestion and soft views, but cannot replace this accepted hard-quota authority. Option 2 remains credible when its simpler derivation is sufficient; option 3 is an optimization, not a new product promise.

**Remaining owner choices:** exact aggregate boundaries and scope order, reservation unit/estimate, permitted overshoot, period rollover, late/corrected usage, uncertainty and expiry. They remain in OD-024; the research does not settle or re-vote them. The existing owner scenarios apply. A narrow future experiment may compare same-scope grant contention after those semantics are chosen; no new preliminary framework is proposed.

### D2: how are applicable technical quotas preserved when capacity spans pools?

**Retained initial choice.** C0–C3 already prefers an owner-local PostgreSQL admission queue, bounded dispatcher and explicit reservation CAS. Start with C0's one selected resource/pool scope and no autonomous movement. “One logical authority” names the invariant owner, not one permanently elected process or a ban on concurrent scheduler implementations. Scheduler processes must serialize the minimum relevant state or prove the existing equivalent fence contract. These are **technical** resource quotas; product monetary allowances remain Orchestrator Consumption Governance decisions. [A1–A3]

Independent pools cannot each spend a shared tenant/global/provider allowance merely because each sees spare local capacity. The following alternatives preserve the same no-over-admission requirement. Options 2 and 3 are conditional expansions when an actual multi-pool requirement appears; neither is a new first-delivery mandate.

| Option | Authority and tradeoff | R / P / C | Bounded seams and LOC status |
| --- | --- | --- | --- |
| **1. Initial pool with one owner-local admission transaction — retain existing first scope** | All applicable technical quota checks and pending-to-active reservation changes for the selected pool occur in the same owning transaction. Concurrent schedulers use the accepted CAS/fence contract. This is the initial scope to qualify and says nothing about autonomous cross-pool movement. | **8 / 9 / 3** | Reuse C0–C3's admission/store, fairness and reclaim owners. Reconcile existing implementation before adding anything; identify exactly which scopes are atomic in this transaction. **0 now; C0–C3 implementation TS unestimated, sizing 2/10.** |
| 2. Independent pools with fixed finite quota shares | A technical quota authority assigns non-overlapping finite shares whose sum never exceeds each shared limit; a pool admits only against its own share. Conservative static partitioning avoids a shared mutation on every grant. Spare capacity can be stranded. Shrink/reallocation waits for the owner-defined drain/fence/return condition; it is not an instantaneous balance transfer. | **8 / 6 / 6** | Reuse pool-local grants; conditional additions are share identity/revision, pool binding and drain/reallocation accounting. Map overlapping tenant/global/provider scopes explicitly. Dynamic balancing is excluded until separately justified. **0 now; conditional delta unestimated, sizing 2/10.** |
| 3. Multiple pool schedulers with one shared authoritative quota transaction | Keep shared limits and admission reservations under one existing technical store/transaction owner; the transaction binds the selected pool as well as all applicable quota scopes. Pool schedulers can scale independently while shared allowance remains serialized only where required. Better utilization than fixed shares, with shared-store contention and availability dependence. | **8 / 7 / 6** | Reuse the existing capacity store if it can own the full atomic transition. Conditional work: explicit pool identity/routing and expanded admission queries. If no such atomic owner exists, this row is inapplicable until the owner selects a supported protocol; it does **not** imply cross-database or cross-product distributed transactions. **0 now; conditional delta unestimated, sizing 2/10.** |

C0's existing scope inventory should map every tenant/global/provider constraint to its authoritative transaction or finite share. A cross-pool race in which two grants compete for the last shared allowance is a concrete rejecting case within C1/C2's existing concurrency obligations. Product governance decisions cross the existing product/runtime boundary; AR must not join Orchestrator tables to create apparent atomicity.

Keep fairness separate from physical placement. Preserve the existing assumptions: a fixed finite tenant set, persistent eligibility, a finite older eligible set, and eventual release of needed capacity. A large resource request cannot be called perpetually “ineligible” just because smaller new requests repeatedly consume releases; C0–C3 already proposes bounded bypass/reservation for this case. No wall-clock progress promise is added.

Partitioning and process separation are independent future triggers. Measured per-pool claim contention or a resource-isolation need can justify additional pools and one of the quota strategies above. Measured CPU interference, independent operation or a distinct failure boundary can justify moving the **same** authority behind a service. Either topology still needs the same idempotency, fairness, cancellation and reclaim contracts. This report adds no port/package/service, does not reopen JetStream, and does not count extraction as a third scheduling algorithm.

### D3: how should the existing canonical writer do bounded receipt work?

**Common guarantee.** All choices preserve the selected owner's canonical output order and durable ACK/replay meaning. Keep source occurrence identity, canonical runtime cursor and reader cursor distinct. Canonical visibility and the prefix safe for producer deletion cannot advance over an unproved source gap where the selected source contract promises continuity. All choices can advance cursors incrementally, use bounded asynchronous view projections and reserve control resources. Strict contiguity is compatible with all three. Separate service placement is an independent later deployment choice, not a receipt algorithm. [A5]

| Option | Same canonical contract; mechanism and applicability | R / P / C | Bounded seams and LOC status |
| --- | --- | --- | --- |
| **1. Individual contiguous commits for an ordered producer — preserve where already sufficient** | Validate the next stable occurrence, persist it and advance the canonical/source checkpoint in one bounded owner transaction. Reject/reconcile duplicates or gaps according to the existing source contract. Fewest buffering states and direct ACK timing; per-event commit overhead can matter at high rates. | **8 / 9 / 3** | Reuse the existing append/attempt/identity checks and producer adapter. Conditional delta is only an evidenced historical-query optimization. No new gap store or universal cursor. **0 now; any TS delta unestimated, sizing 2/10.** |
| 2. Bounded contiguous batch commits for the same ordered producer | Commit a bounded consecutive range and its checkpoint atomically, preserving option 1's ordering and durable-prefix ACK. Reduces transaction overhead; count/byte/time bounds and backpressure add batching behavior. Partial/unknown commit reconciles the original identities, not a freshly numbered batch. | **8 / 8 / 4** | Reuse the same canonical writer/receipt meaning. Conditional seams: bounded batch admission, ACK aggregation and drain/replay behavior. Terminal/control responsiveness remains protected; no automatic throughput claim. **0 now; conditional TS delta unestimated, sizing 2/10.** |
| 3. Bounded source-specific staging before the same contiguous canonical writer | Only for a demonstrated producer that validly delivers stable occurrences out of order: retain bounded individual receipts, then publish the now-contiguous prefix through option 1 or 2. Accommodates that source without weakening canonical continuity. Adds gap/expiry/continuation recovery and retained-byte obligations. An ordered source does not need this mechanism. | **8 / 6 / 7** | Reuse canonical append and existing source adapters. Conditional seams: source-bound receipt staging and durable prefix continuation. Gap count/bytes/age, retention and expiry outcome require that source owner's contract. No-replay or reconstructed-history sources do not acquire stable replay by using this adapter. **0 now; conditional TS delta unestimated, sizing 2/10.** |

The immediate proposal is historical-growth measurement at the existing append seam. Keep option 1 when it already meets the selected workload; use option 2 for measured commit cost; use option 3 only when the real source contract requires out-of-order receipt. This is not authorization to change strict canonical append into a gap-tolerant public API. For no-replay or reconstructed-history sources, preserve the existing explicit incomplete/reset/snapshot semantics rather than fabricate occurrence identities or deduplicate by text.

If option 3 applies, late filling of the first gap before a long retained suffix must not cause one unbounded transaction. Bound each prefix-advance step, persist continuation through restart, and distinguish receipt durability from contiguous-prefix acknowledgement. A producer may discard only the prefix proven safe by its contract. These are conditions on the source-specific mechanism within the existing owner scope, not a new service or release gate.

## Foundation-first decision docket (2026-11-24)

The owner confirmed the [ecosystem vision](https://github.com/agent-teams-ai/.github/blob/main/docs/architecture/ecosystem-vision.md):
design the global architecture and reusable foundations before main product
implementation. Runtime v3 is greenfield; do not treat current Runtime code as
the target. These cards identify **open review questions**, not adopted ADRs.
Use the existing owning decision or a narrowly scoped successor only if a
real conflict or material improvement is established. No product code or
additional release gate is authorized by this docket.

### Decision routing and order

| Priority | Question | Existing owner route | Disposition |
| --- | --- | --- | --- |
| P0 | Early shared-library design versus later feature extraction and stable SPI publication | FMS v1.1 promotion; Engineering Foundation ADR-0061; Extension ADR-0015/OD-003 | E1: clarify distinction; owner successor only if necessary |
| P0 | Complete module/update operation, optional SDK and open contribution vocabulary | Extension [#57](https://github.com/agent-teams-ai/extension-foundation/issues/57), [#62](https://github.com/agent-teams-ai/extension-foundation/pull/62), [LMU delivery plan](https://github.com/agent-teams-ai/live-module-updates/blob/main/docs/plans/foundation-delivery-plan.md) | Existing active workstream; no competing implementation |
| P0 | Cell-ready managed placement and transfer | Platform [#62](https://github.com/agent-teams-ai/agent-teams-platform/pull/62), Orchestrator OD-033 | Candidate contract; owners agree authority partition and routing before affected code |
| P0 | Cross-store recovery and non-reuse of effect authority | Runtime v3 S2/F03/F04/F12/F14; Orchestrator OD-003/013/032; Platform authority | E2: explicit cross-owner recovery review |
| P0 | PostgreSQL bundle versus feature-owned persistence | Runtime [#245](https://github.com/agent-teams-ai/agent-runtime/issues/245), [#246](https://github.com/agent-teams-ai/agent-runtime/issues/246) | Existing decision packets; prove dependency graph and external packed consumer |
| P0 | Bounded causal work and hard reservations | OD-024, OD-033, D1/D2 above, Runtime C0-C3 | Reuse owning plans; do not introduce a global scheduler |
| P0 | Authorization freshness at a cross-cell effect boundary | Orchestrator OD-012/031/032, Runtime F12/F16 and Platform authority | E5: compare freshness mechanisms without reopening provisional IAM selection |
| P0 | Independent upgrades with retained durable work | Runtime F13/F14; Orchestrator public contracts; Extension OD-003 and LMU | E6: compare supported upgrade profiles, not a second update framework |
| P1 | Exclusive saved Agent assignment versus large-scale reuse of definitions | Orchestrator ADR-0100/0101 and OD-019 | E3: preserve accepted semantics pending product/identity review |
| P1 | Fully Local process/engine footprint | Orchestrator ADR-0114/0115/0116, OD-021/040, [enterprise execution study](../studies/one-agent-through-enterprise-execution.md#workflow-alternatives-scoped-estimates-not-an-engine-re-election) | E4: retain selection until a measured whole-profile limitation justifies successor |
| P1 | Federated architecture checks and independent compatibility | Engineering Foundation [#474](https://github.com/agent-teams-ai/engineering-foundation/pull/474), Get Modular growth qualification, independent AAS | Reuse existing owner mechanisms; no second analyzer |

For E1-E3 and E5-E6, numbers are preliminary planning ranges of incremental
handwritten implementation and tests for the named seam, not measured work,
full product cost or qualification estimates. Sizing confidence is low
(3/10); inventory existing code, tests and current owner plans before any
implementation budget. Reliability assumes the stated guarantees are actually
proved. Alternatives are mutually exclusive only where their guarantees
overlap; do not sum overlapping costs with the existing plans.

The combined LOC columns in E1-E3 remain incomplete planning notes. Before an
owner implementation decision, complete the [comparison packet](https://github.com/agent-teams-ai/.github/blob/main/docs/engineering-quality-standard.md#owner-facing-architecture-decisions-and-estimates)
with comparable scope, separate production/integration and test/fixture ranges,
engineer-days and estimate confidence, or mark the missing estimate explicitly.
Their presence here does not make that decision packet complete.

### E1: library-first without invalidating the Feature Module Standard

Read [FMS v1.1 promotion](https://github.com/agent-teams-ai/.github/blob/03c8f102681569f525f44577a705bc4e5900e492/docs/architecture/feature-module-standard/v1.1.md#promoting-a-feature-to-a-module)
and [Foundation ADR-0061](https://github.com/agent-teams-ai/engineering-foundation/blob/3e859413fcdcbf8a159fd4bad89a8b35b1ce83d5/docs/decisions/0061-library-first-foundation-boundary-evolution.md).
The former governs promotion of an existing feature to a module; the latter
admits early design of new reusable engineering mechanisms. FMS already
allows independent lifecycle boundaries in addition to actual reuse evidence.
It does not require two consumers for every boundary. The open issue is whether
a particular new shared library is incorrectly classified as feature extraction,
and how Extension Foundation's retained product-first triggers apply.

| Candidate | R / C / P | Incremental implementation and tests LOC |
| --- | --- | --- |
| Distinguish new library design from existing feature extraction; retain stable SPI and actual adoption gates | 9 / 3 / 9 | 0-300 (mostly clarification; only necessary checker fixtures) |
| Versioned FMS successor for an explicit planned-consumer foundation admission path | 9 / 5 / 7 | 400-1,200 (profile, validator and positive/negative fixtures) |

These are two routes within the accepted library-first direction, not a new
architecture vote. Requiring each planned product to copy an already identified
shared mechanism before reusable-library design is the rejected counterexample,
not a third alternative. Existing owned feature extraction retains its applicable
admission route. The open question is which existing rule admits the named seam
or whether a scoped successor is needed.

Prefer the first interpretation where the adopted profile and actual scope
permit it. Do not silently override ADR-0015/OD-003 or FMS. If a named
foundation is genuinely blocked, an owner-reviewed successor may distinguish
pre-1.0 implementation admission from public stable claims. Prove a real
independent library consumer and rejecting cases; planned consumers alone do
not prove conformance. Avoid introducing any new rule if the existing
hard-boundary criterion already suffices.

### E2: recovery after independent stores and external effects diverge

[ADR-0114](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e09cd468d3b5a89e42ce16e2268d17533e046126/docs/decisions/0114-canonical-backend-stack-and-distributed-role-adoption.md)
already states that one SQL snapshot is not an atomic backup of NATS, AR and
external effects. The missing implementation contract is the handoff of
recovery evidence across owners. Distinguish application state, broker
positions, engine histories, credentials, execution custody and real external
effects. A recovered epoch alone is not fresh authority.

| Candidate | R / C / P | Incremental implementation and tests LOC |
| --- | --- | --- |
| Per-owner restore watermarks, explicit reconciliation, and non-reusable fencing authority outside the affected recovery set | 9 / 7 / 8 | 4,000-10,000 across owners |
| Coordinated quiesced restore checkpoints plus explicit external-effect reconciliation | 9 / 8 / 7 | 5,000-12,000 across owners |
| Operator-driven fail-closed recovery and fresh scope enrollment, no automatic reactivation of ambiguous work | 9 / 5 / 8 | 1,500-4,000 for the restricted profile |

Prefer the first for the eventual fleet and retain the third as a safe
restricted recovery profile. Coordinated checkpoints can complement either;
they cannot make external effects atomic. Compare the availability and
operational cost, not just durability. Before an affected contract is frozen,
name the real authority/fencing source, recovery-set membership, compatibility
horizon, typed uncertainty and permitted recovery operations. If a Fully Local
device loses every trusted anchor, do not pretend a restored counter proves
continuity: require isolation/re-enrollment or explicit manual reconciliation.
The owner still must choose the exact anchor and policy.

Reject a restore that forgets a completed remote effect, resurrects deleted
authority, grants a successor while a predecessor can write, replays against
an incompatible provider, or allows an old broker/engine delivery to become
a fresh operation. Require recovery-only progress without unsafe dispatch,
and a positive trace in which unaffected scopes continue. Reuse owner-local
receipts and existing recovery/transfer plans; no global transaction or new
workflow engine.

### E3: Agent identity and scalable reusable definitions

[ADR-0100](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e09cd468d3b5a89e42ce16e2268d17533e046126/docs/decisions/0100-persistent-agents-and-exclusive-team-membership.md)
and [ADR-0101](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e09cd468d3b5a89e42ce16e2268d17533e046126/docs/decisions/0101-run-specific-rosters-coordination-and-exclusive-agent-occupancy.md)
require one current Team assignment and at most one unreleased occupancy for
one persistent Agent. Explicit copies have distinct identity and statistics;
this is a valid safety and UX choice, not an established fleet bottleneck.
The architectural question is how to reuse configuration and behavior without
implicitly sharing writable state or cloning large definitions.

| Candidate | R / C / P | Incremental implementation and tests LOC |
| --- | --- | --- |
| Retain exclusive Agent; explicit copy with shared immutable library/template definition where owner approves | 9 / 5 / 8 | 1,000-3,000 |
| Separate reusable definition and independently named Agent instances, each with exclusive occupancy | 9 / 7 / 7 | 2,000-6,000 |
| One saved Agent may have concurrent isolated participation across Teams/Runs | 8 / 8 / 6 | 3,000-8,000 |

Keep the accepted first-direction semantics while comparing the two broader
product models; do not implement a successor without the product owner.
A content reference or template must never implicitly share session, workspace,
secrets, cancellation, statistics or occupancy. Test version pinning, edits
during runs, independent cancellation, copy/move, stale release, cross-tenant
denial and provenance. Require actual product scenarios that explicit copies
cannot meet before changing identity semantics. High agent counts alone do
not prove a need to remove occupancy protection.

### E4: Fully Local operational footprint

Retain ADR-0114/0115/0116 and the three engine alternatives already estimated in
the [enterprise execution study](../studies/one-agent-through-enterprise-execution.md#workflow-alternatives-scoped-estimates-not-an-engine-re-election).
Do not re-elect PostgreSQL or Temporal merely because an isolated component
looks expensive. First compare the complete minimum qualified profile:
mandatory role processes, Supervisor, PostgreSQL, broker, workflow engine,
authority, one real executing agent, and outstanding durable obligations.
Measure cold and warm startup, aggregate resident memory/CPU, disk, offline
recovery, suspend/resume, upgrades and safe drain. Consider on-demand activation
only where the owner can preserve required progress and current process
isolation; co-location that weakens an accepted role boundary requires an
explicit successor. Record approved resource budgets and a counterexample
before deciding whether a different engine or topology is justified.

### E5: authorization freshness at a cross-cell effect boundary

[OD-012](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/592ab361562a50ff63c0cde61985abee9334fc3d/docs/open-decisions/OD-012-identity-authorization-tenant-isolation.md),
[OD-031](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/592ab361562a50ff63c0cde61985abee9334fc3d/docs/open-decisions/OD-031-semantic-authority-and-claim-admission.md)
and [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/592ab361562a50ff63c0cde61985abee9334fc3d/docs/open-decisions/OD-032-last-mile-side-effect-safety.md)
already own IAM qualification, semantic claim admission and last-mile effect
safety. Their existing ownership alternatives are not being reopened. The
remaining narrower choice is how a receiver establishes a sufficiently fresh
authorization decision when authority and execution are placed independently.
The provisional Keycloak/OpenFGA direction does not answer source-projection
freshness, an in-flight revoke race or the final external check/send race.

| Candidate | R / C / P | Production/integration LOC | Tests/fixtures LOC | Effort, engineer-days |
| --- | --- | --- | --- | --- |
| Owner-authoritative check on each protected admission, with receiver-enforced fence or explicitly bounded external dispatch | 9 / 5 / 9 | 400-1,000 | 500-1,200 | 5-12 |
| Owner-issued scoped evidence and bounded freshness leases, with receiver fence and explicit revocation policy | 9 / 7 / 8 | 900-2,200 | 1,000-2,500 | 10-25 |
| Durable local policy projection with source-specific causal watermarks, gap rejection and receiver enforcement | 9 / 8 / 6 | 1,500-3,500 | 1,500-4,000 | 20-45 |

These are narrow deltas to existing owner seams, not estimates of IAM, a
complete distributed security layer or all supported targets. Sizing
confidence is 3/10; ranges exclude native/provider changes, new deployment
infrastructure and production load qualification. Reliability assumes the
same declared cutoff guarantee; an expiring cached allow cannot be compared
to immediate revocation as if they were equivalent.

Retain the first as the baseline hypothesis until the relevant owner defines
which requests may use bounded freshness. The second or third may reduce
remote check amplification, but neither permits execution after a required
revocation barrier. Unknown source revisions, projection gaps, stale grants
and unsafe receiver state fail closed. A remote effect already in flight
cannot be unexecuted by revoking a grant; when the external target cannot
enforce a fence, expose the applicable bounded exposure and reconcile the
outcome rather than claim instantaneous revocation.

Compare actual standalone and managed authority paths, a concentrated tenant,
revocation racing dispatch and failover, stale cache after restore, delayed
source projection, delegation narrowing and saturation of the reserved
control lane. Retain independent tenant, actor, subject, Agent, Run, client,
credential and provider identities. The open owner decision is the required
freshness/cutoff per risk profile and which receiver primitive can prove it;
do not create a generic authorization service or select another IAM engine
from this note.

### E6: independent upgrades with retained durable work

[Runtime v3 contracts and updates](https://github.com/agent-teams-ai/agent-runtime/blob/f05c3a39c070a258958b6913304460bf4e71c61f/docs/architecture/agent-runtime-greenfield-foundation-plan.md#10-контракты-и-обновления),
[Orchestrator compatibility](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/592ab361562a50ff63c0cde61985abee9334fc3d/docs/architecture/public-control-contracts.md#compatibility-and-tooling)
and [Extension OD-003](https://github.com/agent-teams-ai/extension-foundation/blob/5ee8a788935c885fac075a5860a0217cf420b4d7/docs/open-decisions/OD-003-module-runtime-and-public-spi-choices.md#public-extension-spi-and-compatibility)
already distinguish API, artifact, contract and state identities. Preserve
their current commitments and the LMU workstream. The open cross-owner
question is which compatibility horizon each deployment must support while
old accepted work and cleanup obligations still exist.

| Candidate | R / C / P | Production/integration LOC | Tests/fixtures LOC | Effort, engineer-days |
| --- | --- | --- | --- | --- |
| Compatible rolling changes with explicit expand/contract, negotiated profiles and a bounded retained recovery horizon | 9 / 7 / 9 | 800-2,000 | 1,200-3,000 | 10-25 |
| Parallel incompatible version lanes with explicit operation/generation affinity until drain and migration | 9 / 9 / 7 | 2,000-5,000 | 2,500-6,000 | 25-60 |
| Restricted installation stop/drain/upgrade with verified restore and no live continuity claim | 9 / 4 / 9 | 500-1,200 | 700-1,800 | 6-16 |

Ranges describe one representative cross-version seam using existing
protocol, migration and generation owners; they exclude general installer,
native build, fleet deployment automation and exhaustive release matrices.
Sizing confidence is 3/10. These profiles have different continuity and
availability guarantees, so equal conditional reliability scores are not
an assertion of equal product capability.

Prefer compatible rolling evolution for the hosted baseline and explicit
stop/drain for supported local restart-only profiles. Use incompatible lanes
only when a consumer or retained obligation requires them. Every old accepted
operation must retain a compatible recovery/cleanup path or have an explicit
safe migration and retirement outcome; retaining a package archive or a schema
reader alone is insufficient. State migrations and live replacement are
separate capabilities and can be combined only with qualified custody and
receiver fencing. Unknown protocol versions fail closed before effects.

Required owner questions are the actual compatibility window, supported
old-worker retention, schema expand/contract rules, release skew, and conditions
for an irreversible migration. Test an old client against a new host, a new
client against an old host, a pending operation across skipped upgrades,
interrupted migration, stale-generation writes, lost update receipt, rollback
with newer durable data and removal with unresolved cleanup debt. Use the
existing release/compatibility and LMU mechanisms; no second update controller,
universal migration language or permanent support for all past versions is
proposed.


## Fleet-scale follow-through — 2026-11-27

The owner raised the long-term aggregate active-execution target to hundreds
of thousands, while retaining one-agent Fully Local and Foundation-first,
modularity, SOLID, Clean/Hexagonal Architecture, DDD, DRY and LMU direction.
The [pinned source follow-up](../studies/composition-and-scale-evidence.md#fleet-scale-foundation-first-follow-up--2026-11-27)
records the evidence, counterexamples, historical issues, capacity arithmetic
and explicit limits. The [technology screen](../technologies/agent-execution-and-sandboxes.md#fleet-infrastructure-candidate-screen--2026-11-27)
records ready mechanisms and what they cannot replace.

The target differs from the accepted deployment document's tens of thousands.
Reconcile through the owner-local documents and review; do not silently edit
accepted ADR bytes, change a release gate or label the target measured.
The current C0–C3, D1–D3, E1–E6, existing implementation readiness gates and
ordinary Runtime S1–S5 remain separate. The following are **delta questions**
inside those owners, not a new program that blocks every module.

| When / priority | Owner route | Smallest useful reviewed output |
| --- | --- | --- |
| Before freezing cross-owner routing and persistence identities (P0) | Orchestrator deployment profile and OD-038/039; Platform placement/managed installation; Runtime C0 | One target workload + explicit placement/partition scope, route generation, authoritative mutation owner and handoff contract. Compare one-cell baseline, tenant-affine cells and concentrated-tenant split. Include failover and restore rejection traces. Do not build a multi-region control plane yet. |
| Before attention-to-activation and scheduled retries (P0) | Orchestrator OD-033/026/027, existing asynchronous-question study, Runtime operation port | Durable cause, progress discriminator, wait predicate, retry budget and bounded reconciliation. Include Paperclip's documented no-progress continuation loop and stale wait projection as rejecting cases. No new universal workflow engine. |
| Before cross-cell protected admission (P0) | E5, OD-012/031/032, Platform and Runtime security | Receiver enforcement of current route/execution/credential authority and approved freshness/cutoff; fail closed on stale evidence, partition and restore. OpenClaw's trust boundary is not a multi-tenant substitute. |
| Before choosing durable state and extension SPI (P0) | E1/E6, Extension, Get Modular and LMU owners; product contracts and state migrations | A versioned feature-owned invocation boundary, compatible old-generation custody, migration/rollback/retirement obligations and trust profiles. Use existing GM/LMU fixtures and representative independent Hosts; no distributed hot replacement claim from a cooperative in-process pass. |
| Before committing output and journal physical schema (P0) | OD-009/018/024/030, D3, AR S2/C0 | Workload-bytes and retention matrix, cursor scope, bounded batches/replay, payload reference, canonical-versus-projected output, connection budget and isolated control path. Prove lost cursor, large payload, slow subscriber and replay after retention. |
| Before capacity policy implementation (P0) | D1/D2, OD-024, AR C0–C3 | Distinguish commercial reservation, technical multi-resource admission, provider quota and custody. Compare Kueue-style usage fairness and existing Stage K policy, cross-pool escrow vs centrally serialized hard limit, progress and stop under saturation. |
| Before each qualified capacity increment (P1) | Existing reliability and deployment gates, EF conformance and AR/Orchestrator owners | Report a one-agent local profile and separate synthetic/real worker/real provider levels; concentrated tenant, multi-tenant, restart, reconnect, slow storage, partial rollout and provider failures. Publish observed envelope only, never extrapolate linear scaling. |

**Recommended execution order:** first resolve placement, durable identifiers
and authority contracts required by the initial slice; in parallel qualify
LMU/GM/Extension boundary mechanisms and deterministic rejecting fixtures;
then design the bounded owner-local storage, replay and causal admission
contracts; finally qualify progressively larger actual deployments using
their existing gates. Earlier ordinary module development may proceed wherever
its accepted owner contracts are unaffected. Platform, AR and Orchestrator
each retain independent authority. No standalone dependence on Platform is
introduced.

The next owner review should choose the actual placement scope and movement
policy, traffic/retention and failure assumptions, version compatibility
horizon, and relevant external service limits. Do not estimate implementation
LOC for an unselected topology or repeat previous D/E card estimates as
fleet capacity evidence. Review source observations and alternatives with
independent critics before owner acceptance; this follow-up has not received
independent review or executed load tests.

## Product-specific follow-through

| Owner/repository | Already required or accepted | Proposed future delta and activation scope | Remaining owner decision |
| --- | --- | --- | --- |
| **Agent Runtime** | Ordinary v3 S1–S5 ownership/append semantics; C0–C3 durable admission, fair scheduling, isolated control, replay and fenced reclaim. | Reconcile coverage, then propose long-history query-work measurement for the actual writer and a last-shared-slot cross-pool race only if C0 selects multi-pool capacity. Include one-large-tenant/active-worker saturation in the existing C3 workload scope where not already covered. | C0 chooses actual pool/resource scope and applicable quota authority; source owners establish whether out-of-order staging is needed. No new package/port or S1–S5 dependency. |
| **Orchestrator** | ADR-0045's metering/accounting/governance split and both soft/hard semantics; JetStream, owner-local transactions/outbox/inbox and Runtime ACL. | Use Paperclip's company-lock example to compare D1 mechanisms in OD-024's existing reservation/period/correction scenarios. Clarify authorized technical classification and product observations only through existing boundary owners. | OD-024 owns detailed contracts/aggregates/allowance basis/overshoot. No new choice on whether accepted soft/hard capabilities exist, and no AR scheduler in product policy. |
| **Platform** | Product tenancy/membership/commercial ownership, installation-plan fencing and local/self-hosted independence. | In the next managed profile review, compare immutable replacement with explicitly supported field reconciliation; record desired/accepted/observed policy separately. Reuse existing authorized summary/transcript contracts before adding viewer machinery. | Platform/installation owners define supported mutable fields, technical entitlement mapping and honest degraded-convergence outcomes. Orchestrator does not own Kubernetes resources. |

There is no new Agent Teams defect finding or automatic acceptance change in these rows. Existing scoped qualification remains valid, including scopes beyond S1/S2. Any proposed scenario becomes required only through its existing owner's accepted change and the named activation/profile scope. Ordinary S1–S5 and the separate fleet C0–C3 remain distinct; neither this research nor a missing fleet benchmark retroactively withdraws qualified ordinary behavior.

All three drafts should link one shared research record and keep their decision delta and status locally. Concrete reusable mechanisms can share libraries through existing narrow contracts; no shared product domain model, universal scheduler or additional governance framework is proposed.

## Owner source references

- **A1 — runtime ordinary/fleet separation and model evidence:** [`architecture-program-plan.md`](https://github.com/agent-teams-ai/agent-runtime/blob/4bdc93a43b58469f60ca10c0dca512824650c8ac/docs/architecture/agent-runtime-architecture-program-plan.md), [`capacity-admission-delivery-plan.md:13–82,120–237`](https://github.com/agent-teams-ai/agent-runtime/blob/4bdc93a43b58469f60ca10c0dca512824650c8ac/docs/architecture/capacity-admission-delivery-plan.md#L13-L237), [`stage-k-capacity-fairness-results.md:10–69`](https://github.com/agent-teams-ai/agent-runtime/blob/4bdc93a43b58469f60ca10c0dca512824650c8ac/docs/spikes/stage-k-capacity-fairness-results.md#L10-L69).
- **A2 — accepted consumption baseline and open details:** [`ADR-0045`](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/981dd836ca3d35b764561bdc11dc2e0544d83416/docs/decisions/0045-three-usage-bounded-contexts.md), [`OD-024`](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/981dd836ca3d35b764561bdc11dc2e0544d83416/docs/open-decisions/OD-024-usage-accounting-boundaries-and-exact-quantities.md), proposed tactical dossier [`consumption-governance/README.md:1–76`](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/981dd836ca3d35b764561bdc11dc2e0544d83416/docs/domain/contexts/consumption-governance/README.md#L1-L76).
- **A3 — Orchestrator transport and runtime boundaries:** [`eventing-and-reliability.md`](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/981dd836ca3d35b764561bdc11dc2e0544d83416/docs/architecture/eventing-and-reliability.md), [`runtime-boundary.md`](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/981dd836ca3d35b764561bdc11dc2e0544d83416/docs/architecture/runtime-boundary.md), [`deployment-profiles.md`](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/981dd836ca3d35b764561bdc11dc2e0544d83416/docs/architecture/deployment-profiles.md).
- **A4 — Platform boundary/profile ownership:** [`platform-orchestrator-boundary.md`](https://github.com/agent-teams-ai/agent-teams-platform/blob/7f6eb3746c07dc01751c29a8dbc62e50b5f7ad6d/docs/architecture/platform-orchestrator-boundary.md), [`ADR-0010 fully local V1`](https://github.com/agent-teams-ai/agent-teams-platform/blob/7f6eb3746c07dc01751c29a8dbc62e50b5f7ad6d/docs/decisions/0010-fully-local-v1-and-shared-backend-profiles.md).
- **A5 — existing runtime append and source contracts:** [`S2 operations contracts`](https://github.com/agent-teams-ai/agent-runtime/blob/4bdc93a43b58469f60ca10c0dca512824650c8ac/docs/architecture/agent-runtime-architecture-program-s2-operations-storage.md#L230-L281), [`S3–S5 source/replay distinctions`](https://github.com/agent-teams-ai/agent-runtime/blob/4bdc93a43b58469f60ca10c0dca512824650c8ac/docs/architecture/agent-runtime-architecture-program-s3-s5-features-host.md#L241-L247), [`foundation output/cursor semantics`](https://github.com/agent-teams-ai/agent-runtime/blob/4bdc93a43b58469f60ca10c0dca512824650c8ac/docs/architecture/agent-runtime-greenfield-foundation-plan.md#L250-L259).

## Pass 9: owner-specific deep follow-through and foundation extraction — 2026-11-27

This is a candidate delta to the existing docket, not accepted product
implementation. The [deep source/incident study](../studies/composition-and-scale-evidence.md#deep-follow-up-live-plugin-custody-and-openclaw-failure-history--2026-11-27)
and [extension](../technologies/modularity-and-extension-contracts.md#deep-extension-lifecycle-candidate-screen--2026-11-27)
and [execution](../technologies/agent-execution-and-sandboxes.md#pass-8-additional-fleet-and-recovery-candidate-discrimination--2026-11-27)
catalog screens supply evidence. No source observation implies our existing
design is deficient. The earlier baseline already covers most fundamentals;
this pass prioritizes specific decisions and adverse cases that could change
an expensive implementation boundary.

### Product and foundation decisions to settle first

| Priority / owner | Existing direction, precise delta and rejecting evidence |
| --- | --- |
| P0 — Orchestrator OD-033, OD-038/039 and Platform/AR placement owners | [OD-033](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/3dccf2c53bf11f3939a19734a58f5e64d96673d0/docs/open-decisions/OD-033-ooda-convergence-and-context-activation.md#L246-L255) already separates placement from stable identity, causal quotas and current writer. Before choosing schemas/routing keys, select the actual semantic partition and authority directory, the minimum transferable group and how a large tenant spans partitions without splitting one Run/aggregate. Compare tenant-affine cells, tenant+owned-group placement and one initial cell. Specify migration/restore before and after authority transfer; source loss, delayed old writes, partial copy, conflicting rehome and stale directory, plus inability to reach global Platform. Reject global hot-path lock or Platform lookup for every operation. |
| P0 — Orchestrator OD-033, OD-032, OD-024 | Existing classification, no-op fingerprints, causal bounds and safety lanes are strong. Add Paperclip-derived fixtures for unknown error codes, SQL selector versus domain decision disagreement (if SQL prefilters), user-owned stops, wake from a self-authored message, stop/approve race, and external acceptance uncertain. Persist original wait reason and cause/budget; sleeping child/parent do not spawn unbounded wakeups or mint quota. Keep stable business identity, operation attempt and effect identity separate. |
| P0 — Agent Runtime [generation model](https://github.com/agent-teams-ai/agent-runtime/blob/cae4d350c947cd9f74bc04130531527c9a36baeb/docs/architecture/execution-generation-model.md), [capacity plan](https://github.com/agent-teams-ai/agent-runtime/blob/cae4d350c947cd9f74bc04130531527c9a36baeb/docs/architecture/capacity-admission-delivery-plan.md#L118-L210), C0–C3 | Already specifies atomic grant/accounting, tombstones, bounded fairness, control reserve and physical reclaim. Add comparison of storage fence vs lease-only provider, actual receiver stale-write rejection, cold resume of approved tool input, logical operation distinct from physical process/workspace, exact resource-specific receipts. Test a hot tenant, sustained arrival while warm pool replenishes, throttling at provider/API, stop after a new owner admitted, grant vs cancellation and old observer vs new session. Use exact provider capability/profile admission instead of one deceptive uniform guarantee. |
| P0 — Platform [managed installation](https://github.com/agent-teams-ai/agent-teams-platform/blob/76fc9734f6128b78c7a8b1bc858859fb1cbe835a/docs/architecture/managed-installation-control.md#L22-L156) | Already separates eight authority dimensions, signed plan, desired/accepted/observed state and offline/restore rules. Preserve those. Explicitly evaluate placement directory ownership, partition-move receipt and authority anchor, gradual per-cell version rollout, stale grant/revocation freshness, budget distribution and lost Platform connectivity. Preserve local/self-hosted independence. Use hierarchical allowance only with exact conservation and reconciliation; temporary grant expiration alone never frees still-occupied physical capacity. |
| P0 — Extension Foundation | Add conformance case inventory to existing admitted host safety/profile gates: verified import closure including native assets; disallow unknown executable ingress; grants bound to instance and effect target; explicit same-process trusted vs disposable worker vs hostile isolated host profiles; stable digest is not authorization. Cold catalog/installed vs actual active vs useful capability must not collapse. Test late lazy import, premature GC and accumulated artifact quota, selective plugin update and remote UI bridge access. Do not require hot reload for pure/built-in modules. |
| P0 — LMU | Existing Programme C and operation contract already address most of these laws. Add specific negative fixtures: independent Hosts with same plugin ID; unaffected plugin remains live; old callback cannot delete successor resource; explicit borrowed dependency; handover/self-update during active call; retained lazy import; event-loop stall and original disposal completion; failed prepare plus subsequent replacement; repeated updates exhaust retiring bytes and reject admission safely. Distinguish API response, actual useful new generation and physical old-code reclamation. Apply in existing C1–C7 scope where supported, not a new all-product gate. |
| P1 — Get Modular and Engineering Foundation | GM owns deterministic closure/bindings and qualified resource mechanisms. For large graph, test incremental affected-set correctness against full recomputation before optimizing; avoid global resolution/state. Engineering Foundation remains development-only: qualify authoring restrictions and negative runtime contracts with existing executable capability/evidence routes, not a second runtime checker. Use meaningful installed consumer tests and mutation cases, not folder counts. |

### Fleet envelope and decision criteria

The target is now hundreds of thousands of *actually admitted concurrent
executions* across independent Runs, not idle identities or merely queued work.
Retain the existing Orchestrator V1 distinction: per-Run capacity and local
one-agent qualification are separate. An illustrative 300k active execution
scenario with a 30s heartbeat creates 10k heartbeat observations/s; with 1
event/s and 1 KiB each it yields 300k events/s and about 26.54 decimal TB/day
before replication/indexes. Changing event rate by 10x changes raw bytes
by 10x. This is arithmetic, not measurement or an assumption that every
profile uses per-agent heartbeat. Avoid per-agent connection/subscription/sidecar.
Separate control, domain commands, journal, token/output streaming, artifacts
and metrics. Define work rates, resident worker/agent memory, provider quota,
backpressure, largest tenant and Run, retention and hardware explicitly.

**Choice sequence:** establish semantic owner partition and directory/revision
contract now; use one logical cell and owner-local transactions first; prove
duplicate, unknown result, restore and handoff via controlled fixtures before
real multi-cell deployment; then scale through 1, 1k, 10k, 100k and 300k+ in
existing qualification plans. These are proposed experimental increments, not
extra global release prerequisites. Do not split a Run or weaken semantic
invariants to meet a capacity number. Define negative proof (stale writer,
one hot partition, slow store, reconnect storm, quota exhaustion, cold recovery,
partial rollout) before choosing implementation. Real provider runs, simulated
sessions, scheduler fixtures and end-to-end concurrent agents remain separate.

### Potential reusable libraries — no speculative repository creation

The following are candidates for a mechanism with named intended consumers,
not a new umbrella Foundation runtime. Follow the organization's existing
library-first extraction/admission rule. Estimates are incremental design,
adapter and fixture effort for a *small discriminating slice* reusing existing
primitives, excluding production fleet delivery, generated code and vendor
code. Value / complexity / confidence (1–10) are ordinal judgments. A
reliability gain is expected only after qualification; no new code exists here.

| Candidate seam | Intended consumer / existing owner | Value / complexity / confidence | Proposed discriminating slice / decision |
| --- | --- | --- | --- |
| Resumable subscription application contract | AR output, Orchestrator SDK, ReviewRouter/client streams; existing Centrifugo, GM/Effect | 9 / 5 / 8 | 100–350 TS adapter + 250–700 fixture LOC. Separate transport position from committed application state, atomic snapshot+watermark, replay overlap, slow apply, cancel/resnapshot and stale tenant/generation. Compare existing SDK recovery first; extract narrow owner-neutral reducer/cursor law only if distinct consumers fit. |
| Durable operation receipt and reconciliation helpers | LMU updates, Platform installation, AR provider effects; domain owners retain state and policy | 9 / 7 / 7 | 150–450 adapter + 300–900 fixture LOC for one unknown-commit case. Reuse existing storage CAS/outbox/workflow engine; generic receipt lookup/retry classification only if semantics genuinely common. Do not share domain enums, add a canonical ledger or create another durable engine. |
| Bounded work/control and resource-limit laws | AR admission, Orchestrator dispatch, background jobs and gateway; existing Effect and AR | 9 / 7 / 7 | 100–350 adapter + 300–800 fixture LOC. Compare native semaphore/queue/rate limiter with typed count/bytes/resource-vector budget and reserved control path. Local primitive cannot implement global fairness or financial quota; initially share contracts and tests, not a universal allocator. |
| Generation-aware rollout / resource custody | LMU, GM Resources, EF artifact admission, Platform/AR native custody | 10 / 8 / 9 | Existing projects already own it. No new library. Add selective replacement, old callback, retained artifact, observed stop and cleanup debt tests inside the proper owner. |
| Contract/failure-model fixture kit | Engineering Foundation dev-only, EF/GM/LMU conformance and product owners | 9 / 5 / 8 | 100–300 harness + 300–800 fixtures LOC for one deterministic clock/scheduling/replay scenario. Reuse fast-check/native runner/Testcontainers/Toxiproxy; allow independent model/oracle, seed, real adapter evidence and negative mutation. No runtime import or mandatory DSL. |
| Typed API evolution / compatibility | Engineering Foundation, product-owned SDK/ports | 8 / 4 / 8 | Existing Buf/JSON-schema/API compatibility capabilities first. Reuse only exact available checks; no additional schema registry or global DTO library. |
| Credential/authorization and metering mechanisms | Existing identity/account gateway, Payments SDK, Platform and Orchestrator owners | 8 / 8 / 6 | No new universal IAM/billing library. Existing qualified owners, policy-specific authorization and exact quantities; compare a narrow adapter only when real duplication exists. |

### Pass 10: critical counter-review and stop conditions

This is an author counter-review (not independent reviewer approval). The
counterarguments narrow the proposals, and remain part of the record:

- **Overengineering critic:** a cell router, workflow engine, dynamic module
  host and resource scheduler for every local feature would sacrifice small
  profile usability. Keep static composition and one logical cell; only
  replaceable/independently owned capabilities need the applicable boundaries.
- **DRY critic:** sharing a generic Run/Task/Generation state machine creates
  cross-product ownership coupling. Keep semantic domain models independent;
  reuse tested technical operations and conformance laws. No second lifecycle,
  scheduler or authorization authority.
- **Security critic:** cooperative local scope, signed artifact, process-local
  refcount or successful lease check cannot prove tenant isolation, receiver
  fencing or external effect safety. Use exact profile evidence, durable
  receiver enforcement and fail-closed unsupported operations.
- **Performance critic:** per-agent objects, global sequencing, fanout and
  unbounded caches can hide cost in a modular design. Measure per-hot-key
  work, serialized transaction latency, queue bytes, control progress and
  retention; bound the affected graph, avoid blanket recomposition.
- **Evidence critic:** historical issues do not prove current defects; source
  tests were inspected, not executed. Source excerpts identify mechanisms and
  hypotheses, not comprehensive competitor correctness. No independent review,
  production benchmark, license verification or installed compatibility was
  performed. Do not refresh ranked competitor scores from these unequal
  scenarios. Recheck exact sources before owner acceptance.
- **Delivery critic:** existing C0–C3, D/E, S1–S5, OD and Foundation plans
  already own the important work. Route discriminating additions into those
  plans only after owner review. Stop an extraction/adoption experiment when
  the existing primitive already covers the law, the second consumer does not
  fit, or complexity/operating cost exceeds demonstrated benefit.

The next action is owner review of the concrete delta and existing fixture
coverage, prioritizing partition/authority, LMU generation/retention, and
bounded execution. No accepted ADR, production code, runtime dependencies,
release gate, or existing qualification receipt was modified by this research.

## Second campaign: discriminate the remaining design decisions

Follow the [new evidence and local probes](../studies/composition-and-scale-evidence.md#second-deep-campaign-executable-lmu-boundary-and-competitor-implementation-review--2026-11-27).
These A9/A10 follow-throughs narrow earlier recommendations, not create a
new approval gate. The finite cooperative profile, owner ADRs and qualified
artifacts remain valid. The experimental results concern exact slices and
abstract models, not production qualification.

### A9 — Select mechanisms per actual capability and boundary

**P0: before approving a continuous or distributed LMU profile.**
Keep finite typed request/response as the first low-risk profile.
Do not promise hot replacement of every module: distinguish four alternatives
for already admitted work, chosen by the capability owner before implementation.

| Mode | Exact applicability and retirement condition | Rejection boundary |
| --- | --- | --- |
| Pin and drain | Finite/cooperative calls; existing generation affinity, original close/retire receipts; new admissions route to published successor. | Indefinite stream, unregistered spawned work or self-retirement wait without separately owned lifetime. |
| Explicit safe-boundary handover | Step/turn has a versioned checkpoint, pending-write/effect/approval IDs, resumable protocol; all affected dependencies support transfer. | Arbitrary JS continuation/iterator, partially executed opaque tool, unproven compatibility, unknown irreversible external effect. |
| Quiesced exclusive-resource transfer | Old generation stops admitting, receiver revocation and resource disposition observed, then successor receives ownership. | Overlap while old external writer or exclusive resource remains authoritative. |
| Retire a recyclable realm | Typed RPC/worker/process boundary, stable facade, exact realm/incarnation and resource owner; observe stop plus separate remote obligations. | Assuming ESM unloading from deleting a cache entry, treating worker exit as cleanup of all descendants/external effects, or equating worker thread with hostile-code isolation. |

The measured EF evaluation retention and LMU finite identity budget make
unbounded in-process cache-busting a rejected default for indefinite service.
Retain cumulative realm evaluation/byte budgets in the actual loader owner,
not only a count of live generations. Compare bounded in-process restart
versus recyclable shared-trust cohort realm; use separate isolation for
untrusted providers. A coherent realm may host multiple modules; a business
agent need not own a separate Node process or composition graph.
For long-lived stream/callbacks define open/next/close/cancel, owner and
generation/epoch, bounded buffer and replay position. Compare native
Effect scoped streams and GM Resources first. Borrowed observation is not
an event ledger. Do not add a second lifetime library.

Self-update uses a separately owned management executor and request lifetime.
A capability may observe acceptance of a typed request; it cannot wait for its
own retirement. The executor owns completion independently of the caller;
preflight detects known reentry cycles.
The existing Host management/invocation boundary should remain narrow.
For old-work saturation, retain current LMU semantics (adoption observation
may be refused); evaluate bounded reserved control/observation capacity or
explicit deferred observation before claiming availability of new-generation
work. Do not bypass the configured work limit just to report healthy.

**P0: before hosted partition and migration choices.** 
Separate topology assignment from product authority and technical custody.
The accepted [ADR-0079](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/3dccf2c53bf11f3939a19734a58f5e64d96673d0/docs/decisions/0079-runtime-authority-binding-cutoff-and-disposition.md#L84-L205)
owns the boundaries; do not add a second binding writer. Prefer stable
owner-local keys with one authoritative aggregate writer and independent
execution/observation lanes. Begin with single logical placement and no
automatic movement of active Runs. A future cell rebalancing capability
needs a separately selected transfer policy, authoritative barrier and
monotonic generation, exact transferred obligations/receipts, receiver
fencing, recovery and rollback as forward revision. The physical partition
key is not automatically identical to tenant, project, Run or agent ID.
Compare tenant/project affinity and partitioned execution under the
largest tenant/hot-key stress; retain one aggregate transaction boundary.
Re-use [ADR-0048](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/3dccf2c53bf11f3939a19734a58f5e64d96673d0/docs/decisions/0048-single-persistence-authority-and-logical-transfer.md)
logical transfer and [ADR-0065](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/3dccf2c53bf11f3939a19734a58f5e64d96673d0/docs/decisions/0065-immutable-run-plan-and-work-placement.md)
staged successor/quiesced fallback instead of reopening them. A transport
route directory is rebuildable; authority cannot be reconstructed from
routing cache or ordinary observation.

**P0: before distributed admission.** 
The DBOS source and four bounded models identify discriminating tests:
per-row locks do not serialize a shared hard limit across disjoint
partitions; time expiry is not physical release; retry after move requires
receipt continuity. Keep Runtime's existing capacity plan (C0-C3) and
Orchestrator's OD-033 causal budgets. Compare a single scoped atomic
budget, fixed per-cell quotas and bounded escrow grants with conservation
and epoch; the second/third are useful only if the atomic shared scope
is measured as a bottleneck. Keep technical concurrency, resource custody
and money separate. Fencing is enforced by the actual technical receiver;
an Orchestrator binding revision is opaque correlation to AR. Preserve
debt and uncertain receipts across interruption and reactivation.

**P1: rolling deployment.** 
Reuse existing EF/LMU, Platform managed-installation and Orchestrator
OD-043 decisions. Desired state, verified staged artifact/plan, accepted
installation, active generation, authority observed, useful work, original
retirement and physical release are distinct. Validate old/new contract
versions at the receiver; pin stateful work until a supported transfer.
No old authority revival on rollback, no incompatible schema change while
old readers/writers are retained. Compare initial finite whole-Host
restart with scoped rolling deployment; canary per actual capability
and fault domain only when the hosted profile needs it.

### A10 — Adversarial acceptance docket, reuse, and decision reversibility

| Proposed test / owner | Concrete oracle and failure injection | Smallest next deliverable |
| --- | --- | --- |
| LMU / EF: indefinite stream, self-update and partial preparation | old/new result identity; original close once; rejected self-wait or detached intent; preflight failure leaves previous active; close escaped iterator or explicitly fence it; new-work refusal does not fake adoption | extend existing finite tests only for in-scope behavior; separately qualify new streaming/realm profile through actual owner gate |
| EF / GM: retention vs logical retirement | repeated exact digest and different versions; measured cumulative eval/heap/ArrayBuffers and live instances; failed export validation may have executed top-level; late owned cleanup; terminate selected realm; no claim of all memory freed from exit alone | bounded native Node24/26 test of one real consumer capability, compare fresh isolated realm vs finite cooperative restart |
| GM: root closure vs affected closure | A->B->C and A->D; replace/remove A, mutate binding/ordered-many and compare old/new plan; D cannot be missed just because root C excludes it; unchanged shared resource not blindly recreated | use existing public plan and LMU planner, benchmark full pipeline vs incremental only if required |
| Orchestrator / AR / Platform: stale authority and lost ACK | after committed dispatch before receipt, after source freeze/copy/transfer, stale route, restore old database, expired lease, duplicate original ID and conflicting digest; actual receiver refuses stale mutation; no implicit Run relocation | cross-owner conformance experiment for selected topology; one authoritative writer in each existing boundary; no global epoch authority for all domains |
| AR: quota/custody under hot shard and partition | two distinct partitions simultaneously consume last slot; expire without stopping process; cancellation/fan-out/renewal and unknown settlement; no over-allocation under the promised hard cap; control lane progresses at saturated data capacity | real bounded PostgreSQL/native-provider test in existing capacity/contained-turn qualification; compare indexed/batched vs scanning adapters |
| Orchestrator: durable activity and replay | late old result, duplicate task/event, persisted receipt and pending writes before snapshot/restore; old command ID/digest is recovered or explicitly unresolved; old writer cannot restart on stale observation | route to OD-033 and OD-005 tests under accepted ADR-0116; OD-035's engine selection is resolved. Use the existing delivery boundary and selected native Temporal engine |
| Platform: installation rollout mixed versions | stale controller, reconnect with previous configuration, ACK/NACK, old worker still draining, invalid artifact, rollback to compatible content with new authority; observed state cannot grant permissions | owner-specific conformance in managed-installation control; no replacement of actual admission receipts by deployment status |

Counter-review conclusions:
- Keep GM static graph bounded; kernel tests and local measurements do not
  justify incremental compiler infrastructure or composition per agent.
- Keep existing GM Resources, Observation and Effect integration. Apply the
  existing [Foundation extraction invariant](https://github.com/agent-teams-ai/engineering-foundation/blob/2a70fe1ccc6f223c2da1a9ec0324ac5d071662b6/docs/architecture/executable-capabilities.md#extraction-admission-invariant)
  to a shared technical law: name intended reuse, verify common semantics and
  existing coverage, and qualify with disposable fixtures and at least one
  real consumer. Current consumer count is not an admission gate. Shared
  lifecycle fixtures are more promising than another runtime dependency.
- Compare shared budget locking versus escrow by measured serialized
  transaction rate, oldest eligible age, reconciliation debt and idle
  stranded capacity. A safe but permanently blocked model is not sufficient.
- A multi-cell move is not necessary for the initial supported deployment;
  prioritize a real one-agent local and one bounded hosted profile, then
  instrument hot keys, memory and physical ownership and increase workload.
- No exact fleet capacity claim, independent critic signoff, product change,
  package pin/release adoption or external license/security approval follows
  from these passes. No new implementation gate is imposed on unrelated
  PRs. Reassess the candidate against its owner and stop if existing
  conformance already proves the law.

The A1-A10 sequence was a single-agent research and self-critique campaign.
The local bounded probes, upstream source excerpts and prior repository
qualification receipts are deliberately distinct evidence classes.
