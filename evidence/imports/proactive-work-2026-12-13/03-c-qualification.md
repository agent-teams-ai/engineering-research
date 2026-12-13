# Research continuation III-C — detailed qualification plan, alternatives and decision gates (2026-12-13)

**Status:** open research programme, not a production implementation plan, automatic gate selection or accepted ADR. Companion to [III-A: architecture](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/176#issuecomment-7677547866) and [III-B: assessment/calibration](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/176#issuecomment-7677576419). All existing organization/repository admission, owner, permission, cost, source identity, documentation and review rules apply. The following experiments are proposed; only the small 720-history abstract counterexample in III-B was executed this turn.

## 1. Additional reuse of the existing engineering research corpus

Read again the existing source-audit reports at engineering-research head `7817b6bb1383bf7b6ae0809d13a2777ef069b0b7`. These are dated analyses of pinned upstream revisions, not a fresh execution or a claim about the latest upstream head. They extend the public source comparison in III-A and avoid a second competitor dossier.

| Pinned internal study | Relevant observation to test in our design | What not to infer |
| --- | --- | --- |
| [Paperclip capability audit](https://github.com/agent-teams-ai/engineering-research/blob/7817b6bb1383bf7b6ae0809d13a2777ef069b0b7/docs/competitors/paperclip-capability-audit-2026-12-03.md), upstream 230fc431 | Approval/terminal events can wake the originating agent; work handoff has source release and target admission implications. | A heartbeat or approval event is enough to complete Work or authorize another action; copy their organizational and budget lifecycle. |
| [OpenClaw capability audit](https://github.com/agent-teams-ai/engineering-research/blob/7817b6bb1383bf7b6ae0809d13a2777ef069b0b7/docs/competitors/openclaw-capability-audit-2026-12-03.md), upstream 48535381 | Reconcile uncertain outbound delivery and recover known scheduled outcomes; distinguish recorded result from another actual invocation. | A single-operator/trusting-team gateway qualifies shared multi-tenant ownership or our grant model. |
| [OpenHands capability audit](https://github.com/agent-teams-ai/engineering-research/blob/7817b6bb1383bf7b6ae0809d13a2777ef069b0b7/docs/competitors/openhands-capability-audit-2026-12-03.md), pinned Canvas, SDK and automation repos | Signed trigger intake and uncertain conversation delivery are distinct from task fulfillment; useful test cases for admission and reconciliation. | Conversation identity replaces Work identity or missing receipt authorizes fresh dispatch. |
| [Multica targeted source audit](https://github.com/agent-teams-ai/engineering-research/blob/7817b6bb1383bf7b6ae0809d13a2777ef069b0b7/docs/competitors/multica-targeted-source-audit-2026-12-03.md), upstream 1845e9b4 | Queue claims, runtime observations, blockers and workflow handoff are practical cases for placement/reconnect. | A heartbeat or fixed reconnect grace proves a provider has stopped; map queue rows directly to our aggregates. |
| [Conductor documentation audit](https://github.com/agent-teams-ai/engineering-research/blob/7817b6bb1383bf7b6ae0809d13a2777ef069b0b7/docs/competitors/conductor-documentation-audit-2026-12-03.md) | Worktree-based parallel coding and observed idle/working distinction inform workspace custody and integration UX. | Closed-source documentation/changelog qualifies recovery; idle is equivalent to completed deliverable. |
| [Asynchronous questions study](https://github.com/agent-teams-ai/engineering-research/blob/7817b6bb1383bf7b6ae0809d13a2777ef069b0b7/docs/studies/asynchronous-questions-and-independent-progress-2026-11-21.md) | Required decisions should narrow the blocked action, not suspend all unrelated authorized work. | Invent work while waiting, or release an occupied Agent based on a pending question. |

These reports already route specific findings to existing owner decisions. Do not copy all their contents into Orchestrator or automatically adopt each product feature. Revalidate only source observations that materially affect a later decision.

## 2. Standing responsibility and discovery: detailed cases before representation

A standing responsibility is a product intent, not necessarily a new domain object. Distinguish:

- persistent desired condition or recurring responsibility (e.g. keep approved release documentation current);
- source observation with a position, coverage and freshness;
- delivery occurrence of a scheduled check or external event;
- proposal that work may be needed;
- admitted business Work with its own finite or explicit lifecycle;
- attempt to execute that Work;
- later new occurrence, recurrence or evidence for existing Work.

A schedule can produce repeated observations of one unresolved problem. The same source event can legitimately reveal two distinct obligations. Two source events may describe the same underlying problem. Correlation is domain-specific; neither message ID, URL, time bucket nor model similarity is universally safe as business identity. A model may propose a correlation, but the owner must admit it under explicit rules. If uncertain, retain a proposal or ask the appropriate owner rather than automatically merge unrelated Work or create duplicates.

### 2.1 Compare discovery mechanisms independently

| Mechanism | Best suited to | Failure mode | Required control |
| --- | --- | --- | --- |
| Admitted event | Relevant concrete changes when available | Lost, duplicate, delayed or out-of-order event | Existing source cursor, receipt, freshness and reconciliation |
| Scheduled bounded observation | Periodic invariant/condition checks with no event feed | Unnecessary compute, missed/overlapping fire, backlog amplification | Explicit definition revision, cadence/window, scope, limits, missed-fire disposition |
| State reconciliation | Missed-event repair or genuine observed drift | Confusing unavailable/partial source with healthy empty state | Coverage/freshness and truthful unknown; no silent deletion or satisfaction |
| Native agent's proposed discovery during eligible work | Relevant issue noticed in authorized context | Scope creep, unbounded recursive task creation | Proposal separate from admission; no implicit grant or automatic unrelated work |
| Continuous model-driven supervision | Only a justified task family with material ongoing reasoning need | Costs while idle, repeated findings, model-driven priority loops | Compare against simpler mechanisms first; bounded costs and proof of marginal value |

A real source-observation strategy is independent of the engine that delivers a timer. Temporal scheduling semantics or existing event delivery can provide a mechanism but not the business identity, approval, overlap rule or lifetime. External connector ingestion remains deferred under ADR-0074/OD-034; first experiments can use controlled synthetic source-owner facts. Do not implement a connector to make a fixture realistic.

### 2.2 Candidate domain representations

S1 — narrow existing-owner rule, possibly with existing occurrence/admission receipts. Appropriate where one scope and policy produce ordinary Work with no meaningful independent business lifecycle. Challenge: do not hide lifecycle/ownership in an opaque configuration blob or introduce a second work ledger.

S2 — separately identified responsibility. Justified only if concrete independent invariants exist (distinct responsible principal, source coverage and revision, enable/disable semantics, independent authorized lifetime, correlation and limits across multiple Works). Owner and aggregate are open. Do not infer a new domain root merely because the UI calls something a goal. Compare whether existing Work/Policy or another existing owner already satisfies the invariants.

S3 — external originator under its own authority, sends ordinary authenticated commands/proposals. May avoid owning recurrence inside Orchestrator. Boundary questions: exact external receipt/reconciliation, current acting principal, revocation and attribution; no external direct lifecycle authority, no duplicate task store.

S0 — explicitly defer standing responsibility while delivering continuation for already-admitted finite Work. It is a valid baseline and possible first scope. The user should not need proactivity/discovery to have an existing authorized task survive a turn ending.

### 2.3 Concrete scenario: keep release documentation current

A release R1 is published. A scheduled observation and an event independently identify the same outdated guide. One source read has partial coverage; there is an existing open documentation Work. Before admission settles, a new release R2 occurs and the responsibility is disabled.

Questions to freeze before comparing:
- Does a current R2 change update the admitted requirement basis of the existing Work, create a related ordinary Work, or require explicit owner decision? A proposal must not silently change the accepted scope.
- Which source evidence proves R1/R2 and actual guide state? Partial or unavailable source must not be interpreted as no drift.
- Which observation identities are duplicates, which are new evidence of the same unresolved condition, and which describe a genuinely new obligation?
- If source cursor advances before admission is recorded, can an obligation be lost? A recoverable intent or recorded explicit disposition must exist under the relevant owner, not merely a "delivered" flag.
- If disabling races intake, which future admissions reject under definition revision/authority? What happens to already accepted Work and unresolved effects? Disable future discovery is not automatically cancel all admitted work.
- If the same issue returns after a verified resolution, do not mutate the terminal record; choose explicit authorized reopen/follow-up under existing Work rules.
- If two responsibilities propose similar Work, compare ownership and conflict; avoid automatic model-based dedupe across unrelated Project scope.

Keep separate backlog cap, per-occurrence admission allowance, compute/token limits, actual Agent occupancy and available technical capacity. Prefer no new work when the discovery scope is unavailable or no relevant difference exists. Reserve control and reconciliation capacity before discretionary discovery. The quality metric is validated useful obligations discovered and fulfilled, not findings created per day.

## 3. Product and operator ergonomics (research questions, not public API)

For the user, a normal task should require one authentic direction and necessary authorization, not repeated continuation prompts. The UI should answer:
- What did I actually ask for, what scope/plan is admitted and what changed?
- What is confirmed versus only proposed, and which required evidence is still missing?
- Which work is eligible now, what dependent action waits, and what event/decision will reconsider it?
- Is the Agent genuinely working, parked, awaiting a decision, settled, or in an unresolved technical recovery? Do not compress these into a single green dot.
- Which action cannot continue because of current authority, unsupported capability, budget, source availability or unresolved external effect?
- How to correct, pause, stop, approve or amend scope using the existing authorized commands? Distinguish informational reply from approval.
- What are the actual cost and elapsed/wait time and unresolved effect references?

Use existing Work/Run/Operation/feed/query owners and authorized projections. The display may compose facts but does not become the terminal writer. Prefer concise actionable reason over an unbounded activity transcript. No new global status taxonomy or separate user-visible "autonomy object" adopted. Explore simple defaults for one-agent personal workflows and multi-agent organization flows separately; do not force users to create a coordinator, specify a full workflow graph or set up recurring jobs for a finite task.

## 4. Qualification programme: prerequisite graph, not one large implementation

The following work packages are research/qualification proposals. Do not parallelize steps that depend on the same undecided authority, authorize live traffic automatically, or implement production behavior before its owning admission. No date or financial commitment is implied. Execute research with existing corpus, supported tooling and disposable fixtures. Each result records exact source/contract/profile, actual status and limitations.

### R0 — narrow the comparison and freeze evidence

Goal: select one representative prospective benign maintenance task with authentic mandatory/optional criteria, explicit final deliverable, source inventory, authorized operator and independent reference. Example family: update a disposable project's documented behavior and qualify actual published artifact or integration only if explicitly in scope. Do not select a completed task after seeing a hidden failure. Follow [TV-P5](https://github.com/agent-teams-ai/task-verification/blob/00cf08effd95529369d4f0aeca0555abb99e8056/docs/experiments/tv-p5-prospective-pilot-gate.md).

Inputs: current owner-approved criteria and amendments, exact candidate freeze procedure, baseline checks, fair tools/environment, independent grading, permitted data egress, request/monetary caps and evidence custody. Record which constraints and required proofs are actually applicable. Separate product evaluation from research experiment approval. No live provider request before authorization of the actual pilot.

Exit: preregistered comparison and held-out evaluation with named authority; no model output yet. If no legitimate task, report no prospective pilot rather than manufacture one.

### R1 — owner-local deterministic semantics and failure model (can precede R0 live selection)

Goal: establish state/authority conformance independently of model intelligence. Start from ADR-0066/0072 and applicable OD-005/006/013/026/033/049. Use small disposable executable specification and existing research fixtures only where needed. Avoid a second production kernel; any later product qualification must run against actual implementation and storage.

Cover candidate invalidation, first terminal commit, authorized correction, exact duplicate, conflict, stale generation, uncertain receipt, actual owner settlement, explicit reopen, bounded causes, wait scope, occupancy and process restart. Explore interleavings before selecting exact schema. Reuse existing Foundation/Docs/contract qualification mechanisms rather than introduce a testing service. Report a failing negative control, not just green paths.

Exit: expected rejecting traces, documented counterexamples and no violation in the chosen bounded control model. Any unresolved ownership conflict routes to its OD. This does not pass five broad product gates.

### R2 — evaluate semantic usefulness with the existing Task Verification programme

Goal: independently evaluate V0 against frozen baseline using the existing supplied-requirements direction, not another OCR implementation. Confirm known research status and legitimate operator/trust preflight. Run model-free adapter/identity controls under existing authorization; a scripted result is not semantic evaluation.

Only with current permission and budget, one prospective advisory invocation under TV-P5. Record whether it identified actionable independently verified omitted mandatory criteria beyond baseline, whether it incorrectly rejected a valid result, missed criteria, duplicate findings, uncertainty, cost and latency. Preserve negative outcome. Additional matched trials on unseen tasks require separately selected protocol/budget; do not sample until satisfied. Assess V1/V2 only after evidence justifies it.

Exit: a practical-value observation or rejection, not generalized semantic qualification. For any automatic gate, owner-approved criterion class and calibration/error policy, required evidence coverage and exact provider/profile qualification are separate later exits.

### R3 — compare next-action strategies without changing custody

Goal: measure marginal utility of B0 (native), B1 (typed owner reactions), B2 (bounded model proposals) and only if justified B3. Fix one valid Run-lifetime/custody profile, same initial task and tools/authority. Reuse exact scenario trace and observe actual outcomes separately from process statuses.

Start model-free with recorded/synthetic external outcomes and fixed proposals to test admission, not intelligence. Then compare actual model behavior only within authorized research profile. Ablate one component at a time: extra planner, extra assessor, attention/orientation call, periodic reminder. A native executor with sufficient evidence may be best. Preserve the ordinary provider tool loop; no per-tool event callback to an extra LLM merely to assert progress. Compare one executor versus optional coordinator only on tasks where coordination is a real variable.

Exit: measurable verified utility or rejection of added mechanism. Strong safety invariants remain constraints, not tradeable utility weights. Select no combined strategy without material benefit over simpler candidates.

### R4 — compare custody and continuation across execution lifetimes

Goal: isolate A1 and A2 from strategy B. Examine one Work across native turn termination, durable external wait, machine/service restart, user correction, cancellation and optional legitimate successor/handoff. Include stable participant/occupancy and predecessor effects under current ADRs.

Do not compare a supported native resume with an unsupported portable context application and count the latter as a model failure. Classify capability and fixture availability independently. For A2 resolve Work-to-Run cardinality, source cutoff and owner of outstanding placement obligation in OD-006/OD-005. Use existing typed commands; no global scheduler. Native durability remains explicit under ADR-0064/0116.

Exit: a chosen candidate profile's observable custody contract with state/receipt evidence, no lost or duplicated owned obligations and fair progress in qualified bounded cases. An operator-driven explicit hold is acceptable where automatic continuation was not authorized. This is not permission to automatically switch providers or start another Run.

### R5 — bounded source observation and new Work admission

Goal: compare S0/S1/S2/S3 for one controlled source using the scenario in section 2. Keep current chosen continuation mechanism fixed. Use event, scheduled and reconciliation traces with same condition and controlled missing coverage, duplicate/late observations, overlap, disable and genuine recurrence.

Exit: show minimal representation that preserves product semantics and no duplicate admitted Work; or defer. Do not accept a general Goals model, new Automation context, external connector or arbitrary rule engine from this experiment. Reuse OD-049's occurrence/disposition and authorization questions.

### R6 — qualification of actual composition, evolution and profiles

Goal: only after respective admission, demonstrate the selected adapter/capability and implementation in the real owning feature boundary. Use current Get Modular composition, EF and LMU qualified target profiles, existing PostgreSQL/Temporal integration, private/public transports and actual provider-supported operations. No second extension registry/permission store, no implicit runtime pause removal, no production direct table writes.

Test actual A-to-B implementation/provider replacement under defined version semantics: original in-flight work retains interpretation, new admission selects current qualified profile, late original result has exact identity and current applicability, disable/removal cannot erase unknown effects, restart recovers existing custody. Treat engine code compatibility/replay separately from business evidence interpretation. Test only supported platform/target capabilities; an unsupported hot update is explicitly excluded or blocked rather than simulated as successful. No production hot-update promise from source tests alone.

Exit: owner-approved exact scope with implementation and full real-product E2E evidence, actual control and outcome checks, independent required review, required CI, qualified native/hosted profile evidence as applicable. This is a later implementation path, not executed in this turn.

### R7 — limited prospective product pilot and decision feedback

After selected scope and approval, run genuine tasks with independent outcome evidence, relevant user consent and scoped cost controls. Monitor false completion, unnecessary rework, reminders, abandoned eligible work and unknown effects. Retain a negative-result and stop/rollback plan that preserves already admitted work and outstanding receipts. If simpler native execution is as good, remove scaffolding instead of making it permanent. Re-run qualification on material model/provider/policy changes before extending automatic promises.

## 5. Scenario matrix (candidate acceptance evidence; none of these is reported product PASS)

Use existing owner test routes and exact profiles. Layer codes: M = abstract/disposable control; C = actual owner-local contract/transaction; A = actual adapter/provider capability; E = actual end-to-end product outcome; Q = independent semantic quality trial. The small experiment III-B covered only the stated abstract event permutations, not this matrix.

| ID | Scenario / control | Expected assertion | Owner / layer |
| --- | --- | --- | --- |
| V01 | Tests green, actual explicit mandatory criterion omitted | Independent reference says unsatisfied; do not infer Work completion | Work + TV / Q,E |
| V02 | Correct implementation differs from expected implementation preference | No invented mandatory constraint; evaluate actual admitted criterion | TV / Q |
| V03 | Executor plan omits a user restriction | Original authentic basis retained; proposed plan not a waiver | Work / C,Q |
| V04 | Approved plan later changed materially | Exact approval binding; no old approval for new basis | Work/Approval / C |
| V05 | Relevant specification changes vs unrelated label edit | Only completion-relevant changes supersede as defined | Work / C |
| V06 | Provider invocation finished with violation | Investigation outcome separate from gate readiness | Work adapter / C,A |
| V07 | Partial or unsupported assessment, missing source | Unknown/unassessed distinct; no hidden fail-open | Work adapter / C,A,Q |
| V08 | Valid report for wrong candidate, scope or epoch | Reject applicability; retain only allowed historical evidence | Work / C |
| V09 | Two contradictory applicable findings | Selected conflict policy; no last arrival or vote by default | Work / C,Q |
| V10 | Same unchanged candidate sampled repeatedly | No favorable-only sampling, explicit attempt accounting | Work/process owner / C,Q |
| V11 | Correct candidate but integration target moved | Apply selected drift rule; head-only PASS not integration proof | Work/target evidence / C,E |
| V12 | User changes requirements during assessment | Old facts cannot apply to new basis | Work / C,A |
| V13 | Two workers finalize or cancel concurrently | One terminal revision-checked commit and resolution/outbox | Work / C |
| V14 | Reopened Work receives old success | Epoch prevents prior evaluation from mutating successor | Work / C |
| V15 | Assessment implementation changed while old invocation pending | Preserve original interpretation and custody; check current applicability | Owner/adapter/LMU / A,E |
| R01 | Turn ends after native "done" but genuine work remains | Unresolved obligation; permitted reconsideration or truthful wait | Run/Work / C,E |
| R02 | External check queued/running across many wake events | Observe original operation, no duplicate effects/empty model calls | Process owner / C,A,E |
| R03 | Long legitimate operation, no progress text | No unjustified cancellation or stuck classification | Run/AR / A,E |
| R04 | Pending action actually fails with new evidence | Distinguish defect, technical failure and unknown; authorize next action | Run/Work / C,E |
| R05 | Required answer blocks one step; independent step remains | Continue only independent eligible work; no implied consent | Work/Run/Communication / C,E |
| R06 | No remaining eligible action before answer | Durable wait, no token polling or invented task | Run/Work / C,E |
| R07 | Optional answer expires | Only selected authorized fallback; required approval not downgraded | Communication/Approval/Run / C |
| R08 | Late answer after stop | No silent restart, retain effect evidence as applicable | Run/Work / C,E |
| R09 | ACK lost after external effect | Reconcile same identity; don't blindly repeat or call it failed | Effect owner / A,E |
| R10 | Exact redelivery vs intentional new attempt | Same receipt/debit vs new authority-checked successor | Process/Consumption owner / C |
| R11 | Worker/service restart at commit/dispatch boundary | Durable intent/receipt, no lost work or duplicate applied command | Process owner / C,E |
| R12 | Local host offline and returns; attached vs durable | Apply explicit lifetime and reconciliation; no offline compute claim | Run/Local Supervisor / A,E |
| R13 | Paused/unknown Run occupancy plus competing start | Reject unsafe reuse; release only on qualified evidence | Run/AR / C,A |
| R14 | Handoff and late source completion/edits | Enforce source mutation cutoff and predecessor barrier | Work/Run / C,E |
| R15 | Portable continuation unsupported by target | Typed unsupported; no fabricated separate application or silent fallback | Run/AR / A |
| R16 | New summary arrives after correction/stop/generation change | Reject stale publication/application; preserve required tail | Context/Run/AR / C,A |
| R17 | Duplicate new message ID with same substantive report | No fresh progress just from transport ID | Attention/Run / C |
| R18 | Budget exhaustion with unfinished Work | Truthful unresolved disposition, no synthetic success | Consumption/Work/Run / C,E |
| R19 | Noisy source plus control action and another Project | Fair control progress, no scope leakage/coalesced discrete decisions | Source/Run/Policy / C,E |
| R20 | Optional coordinator makes unauthorized proposal | Ordinary capability admission; no privileged owner | Work/Run/Policy / C,E |
| S01 | Event and scheduled check find same unresolved issue | Correlation to one admitted ordinary obligation under selected policy | Existing discovery/Work owner / C |
| S02 | One event identifies two genuine unrelated obligations | No dedupe purely by transport ID | Owner / C |
| S03 | Source unavailable versus valid empty result | Distinguish unknown coverage; no false healthy or terminal Work | Source/Work owner / C |
| S04 | Lost acknowledgement of Work admission, then redelivery | Reconcile original command; no second Work store | Owner / C |
| S05 | Disable races in-flight admission | Current authority, explicit disposition of accepted and uncertain work | Owner / C,E |
| S06 | Same issue recurs after verified resolution | Explicit reopen/follow-up policy; terminal history immutable | Work / C |
| S07 | Overlap/missed schedule after restart, timezone window | Selected occurrence/revision policy; no hidden backlog flood | Owner/scheduling adapter / C,A |
| S08 | Acting principal's grant changes after trigger saved | Re-check current authority; saved definition not permission | Policy/Work owner / C,E |
| S09 | Discovery source suggests unrelated scope or another Project | Proposal cannot expand grant or mutate foreign Work | Policy/Work owner / C |
| S10 | Existing finite Work completes without standing responsibility | S0 baseline valid; no forced goal/automation object | Work/Run / E |

Do not translate every row into a separate expensive E2E. Test the smallest sufficient layer, reuse required existing gates and select representative actual multi-boundary outcomes. Contract tests must exercise rejecting cases and exact real identities; E2E must verify actual external state and user-visible result, not merely simulated receipts. CI queued/skipped/unknown is never PASS. Live-model quality tests answer a different question from deterministic conformance.

## 6. Measurement and comparison protocol

Record the full task cohort, all attempts, exact fixture/artifact/basis, selected model/adapter/configuration, source coverage, permissions/limits, acceptance oracle, actual runtime/effect observations and final disposition. Keep evidence and raw content with existing authorized custodians. Use reproducible comparison IDs in research evidence, not a new production evaluation ledger.

Primary dimensions:
1. **Correctness constraint**: zero observed forbidden terminal transitions, stale/scope effects, duplicate uncontrolled effects, improper grants, lost obligations in the qualified deterministic cases. Any counterexample rejects that candidate profile until resolved.
2. **Semantic quality**: confirmed mandatory criterion coverage, false completion, false rejection, abstention/unknown, unsupported and technical failure; per-task and per-criterion denominators and uncertainty. Full valid alternative controls.
3. **Liveness/utility**: independently confirmed completed obligations; abandoned eligible work; elapsed age of eligible pending action; recovery to next eligible action; actual required user decisions vs unnecessary continuation reminders. Separate unavoidable external wait and unavailable infrastructure from internal coordination latency.
4. **Cost and scale**: model calls/tokens, useful outcomes per actual cost, empty wakes, repeated unchanged work, context bytes, writes and queue/Worker resource use. Measure both baseline and proposed variants; do not assume that more coordination saves tokens.
5. **Operability**: actual wait/unknown reason, understandable stop/steer, observability/custody, profile/version support, hot replacement and recovery. Count unresolved technical effects independently of Work state.

Propose owner-approved thresholds before each real trial, not afterward. Avoid a single weighted score that hides a safety violation or mandatory omitted requirement. A proposed cost/quality trade-off must remain explicit. Measure matched workloads, include hard and easy cases, keep nonresponding providers and inconclusive cases visible. Review any oracle disagreement before claiming a model win. Report real uncertainty from the sample size (III-B), not a confidence number derived from enthusiasm.

## 7. Provisional engineering size and complexity (not authorization)

Use organization-required P = hand-maintained production LOC, T = test/conformance LOC; generated/vendor code excluded. Estimates are alternatives or increments over admitted, already qualified owning Work/Run/authority/adapter ports. The five broader readiness gates, native packaging, OCR engine development, external integration, UI feature work, unrelated Foundation improvements and actual provider cost are excluded. Some estimates overlap; do not sum them into a project quote. Engineer-days are coarse effort, not elapsed delivery promises. R = anticipated robustness for the bounded purpose, C = confidence in the estimate, X = complexity (1 easiest, 10 hardest); none is measured uptime or semantic accuracy.

| Candidate/increment | P LOC | T LOC | Effort, engineer-days | R / C / X | Principal uncertainty |
| --- | ---: | ---: | ---: | --- | --- |
| R0/R1 research and disposable controls | 0 | 400–1,200 | 3–8 | 8 / 6 / 3 | Existing fixture reuse and exact interleavings; non-production |
| V0 advisory integration over qualified provider/authority ports | 400–1,000 | 400–1,200 | 4–12 | 7 / 4 / 4 | Actual stable provider contract and custody unavailable |
| V1 typed semantic gate extension over ADR-0072 materialization | 800–2,000 | 900–2,400 | 8–20 | 7 / 3 / 6 | Coverage/conflict policy, current evidence authenticity and oracle |
| V2 selective combination beyond V0/V1 | 500–1,600 | 700–1,800 | 6–16 | 6 / 3 / 6 | Benefit and correct criterion selection unproven |
| B1 bounded owner-local rules (earlier research range) | 600–1,400 | 500–1,200 | 5–12 | 8 / 6 / 3 | Exact process and wait contract |
| B2 bounded model proposals (earlier range) | 900–2,000 | 800–1,800 | 8–18 | 6 / 4 / 5 | Model utility and capability/authorization mapping |
| B3 combined strategy (alternative, not B1+B2) | 1,200–2,600 | 1,000–2,200 | 10–24 | 7 / 4 / 6 | Need positive ablation and no redundant loops |
| A1 durable continuation custody increment | 500–1,500 | 700–1,800 | 6–16 | 8 / 4 / 5 | Assumes qualified Run/engine/receipt path; occupancy policy |
| A2 successor placement/handoff custody increment | 1,000–2,800 | 1,000–2,600 | 12–30 | 8 / 3 / 7 | Unresolved Work-to-Run and predecessor ownership; not an alternate Runtime |
| S1 narrow existing-owner origin rule | 500–1,200 | 400–1,000 | 4–10 | 8 / 6 / 3 | Exact correlation/occurrence policy |
| S2 independent responsibility object (only if justified) | 1,600–3,600 | 1,000–2,400 | 12–28 | 7 / 3 / 7 | Owner/lifecycle/identity not decided |
| S3 external ordinary originator integration | 400–1,000 | 350–900 | 4–9 | 7 / 4 / 4 | Existing authorized ingress and receipt support |
| R6 mixed-version and restart qualification increment | 200–800 | 800–2,000 | 6–18 | 8 / 3 / 6 | Assumes actual qualified GM/EF/LMU target and effect custody |

The architectural separation itself has high confidence; exact LOC and reliability of candidate implementations have lower confidence. Revising estimates requires source-backed owner/port/fixture inventory after relevant decisions. If prerequisites are not materialized, estimate them separately rather than hide the missing foundation in a tiny adapter range. No provider-specific or production runtime work is admitted by this table.

## 8. Owner decision checklist before any production implementation

| Open authority | Decision to clarify | Minimum research evidence |
| --- | --- | --- |
| OD-027 + ADR-0072 | Authentic requirement provenance, criterion classes, semantic evidence admission, conflict/re-evaluation, actual terminal promise | TV-P5 and applicable source/candidate/transaction controls; explicit selected profile |
| OD-005/OD-006/OD-013 | Outstanding placement obligation after Run settlement, cardinality, wait/cutoff/unknown effect and scheduler authority | A1/A2 custody comparison; interleavings; actual boundary and recovery design |
| OD-026 | Required vs optional answer, independent progress, appropriate delivery/wake behavior | Dependency/wait traces; actual receipt distinctions; no approval from silence |
| OD-033 | Next-action proposal profile, progress witness, causal budgets, context freshness and fair scheduling | Matched B0/B1/B2 evidence; rejection controls; choose combined only if justified |
| OD-004 and existing Runtime owner | Actual provider capabilities, separate context application, unsupported and cancellation/settlement evidence | Exact qualified adapter profile; no implicit expansion of manual ADR-0119 |
| OD-049 | Occurrence vs obligation, representation/owner, disable/overlap/recurrence and current acting principal | S0-S3 bounded source comparison; no duplicate Work; explicit admission |
| OD-043 / relevant foundation and profile decisions | Replaceability and in-flight receipt interpretation across actual updates | Mixed version/restart/disable evidence under qualified host profile |
| Applicable five readiness gates | Exact scoped first materialization, authoritative contracts and operational evidence | Existing gate owners' evidence and explicit owner approval; research document is not passage |

The decision package should propose the smallest selected coherent scope after the comparisons, record rejected alternatives and evidence/limitations, and obtain explicit owner approval. A new/superseding ADR is required where a choice changes accepted architecture. Unresolved capabilities can be explicitly excluded from the first slice instead of silently choosing defaults. Preserve one PR where scope is coherent; no multiplication of broad implementation PRs before architecture is agreed.

## 9. Critical self-review of this programme

- **Overengineering counterargument:** proposed matrices may themselves lead to too much infrastructure. Keep them a research ledger, not a mandate to implement all mechanisms. Select only controls for the exact profile; use smallest sufficient layer, existing owners and research tooling. Native-only may win. Discretionary standing responsibility can be deferred.
- **Semantics counterargument:** even an authentic request can be ambiguous and independently scored criteria can be wrong. Admit uncertainty; include alternative implementations and rubric correction; do not claim mathematical proof of user satisfaction.
- **Liveness counterargument:** one long-lived Run can retain accountability but block scarce Agent occupancy; a successor can relieve custody only under correct release/handoff and authorization. Compare both; no timeout release.
- **Distributed failure counterargument:** no finite idempotency horizon or replay framework alone solves unknown external effects, permission changes or resource revocation. Preserve evidence/containment and explicit outcomes; do not promise exactly-once arbitrarily.
- **Cross-provider counterargument:** portable abstractions can erase valuable native capabilities. Narrow semantic ports with explicit unsupported outcomes and adapter qualification; preserve native implementation-specific mechanics.
- **Performance counterargument:** every extra assessment/LLM turn incurs cost and context pressure. Use measured matched ablation and retain native baseline; remove noncontributing scaffolding as models evolve.
- **Organizational counterargument:** many agents do not inherently improve task success. Compare optional coordinator and real specialization only for coordination-heavy tasks, and do not elevate persona to authority.
- **Product counterargument:** a detailed control system may overwhelm users with statuses. Expose concise actual obligations, waits and available authorized actions through existing projections, not another parallel workflow UI.
- **Evidence counterargument:** current source reading and toy experiment do not demonstrate high empirical confidence. Require qualified real cases and independent uncertainty analysis. A single completed prospective task proves neither general transfer nor a reliability target.

## 10. Publication and validation disposition

The inspected PR #176 remains open and Ready for Review at `e0019cbd511537deea1a516fc84593ce7a5bf1e8`. The earlier expanded candidate `018329f0` remains unattached to the branch. Rechecked the organization [identity policy](https://github.com/agent-teams-ai/.github/blob/main/governance/commit-author-identity.json) and [identity tests](https://github.com/agent-teams-ai/.github/blob/main/scripts/commit-author-identity.test.mjs): canonical raw name `iliya` and alias `Илия` are admitted; the capitalized variant generated by the available connector was explicitly a rejecting test. No identity policy weakening, new malformed commit, merge bypass or unsupported direct documentation-writer claim. This research is preserved as PR comments for the correctly attributed successor through the repository's governed Docs Protocol editing and validation route.

No new-head CI, live-model qualification, product E2E, independent GitHub approval or production implementation is claimed. The earlier checks apply only to their actual head. No review provider retry or reviewer assignment was made. Before publishing a source successor, incorporate these three research parts and the prior follow-up into the existing research dossier (or a related research document only if the governed authoring route selects that structure), add narrow owner links to the relevant ODs, and preserve accepted ADRs/statuses. Validate metadata/reachability, architecture, spelling, changed/full checks and actual required independent review using the repository's normal route.