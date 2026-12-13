# Research continuation IV-B — durable waiting, exact effects, finite budgets and proof plan (2026-12-13)

**Non-normative research; no new decision adopted.** Companion to [IV-A: native goal and planning](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/176#issuecomment-7677995365) and the three-part qualification plan in [III-C](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/176#issuecomment-7677623374). This pass inspects more of the current owner documents and executes five bounded local Python models. It makes no product or Runtime change. No live LLM requests, CI retries, real provider operations or product E2E.

## 1. Refine the architecture through existing authorities

| Source at Orchestrator head `e0019cbd` | Relevance |
| --- | --- |
| [ADR-0065: immutable Run plan and placement](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0019cbd511537deea1a516fc84593ce7a5bf1e8/docs/decisions/0065-immutable-run-plan-and-work-placement.md) | Product Run authority, immutable RunPlanVersion, WorkExecution, WorkPlacement and technical RuntimeOperation are distinct. Creation acceptance is not participant readiness or Work success. The historical initial SQLite/fake-AR implementation paragraph is not the current PostgreSQL/Temporal/profile choice. |
| [ADR-0077: business-specific cancellation](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0019cbd511537deea1a516fc84593ce7a5bf1e8/docs/decisions/0077-business-specific-cancellation.md) | Generic SDK wait cancellation does not cancel durable business work. CancelRun and CancelWorkExecution remain distinct feature-owned commands. |
| [OD-032: last-mile side-effect safety](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0019cbd511537deea1a516fc84593ce7a5bf1e8/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) | Separates target capabilities, effect semantics and automation decisions; agent tool request identity cannot come from model text alone. No universal ActionIntent, permit or safety ledger. |
| [Eventing and reliability](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0019cbd511537deea1a516fc84593ce7a5bf1e8/docs/architecture/eventing-and-reliability.md) | Context-local transaction plus outbox/inbox, versioned fingerprint, full receipt vs tombstone retention; replay/ordering contracts are explicit. No global order or permanent deduplication implied. |
| [OD-009](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0019cbd511537deea1a516fc84593ce7a5bf1e8/docs/open-decisions/OD-009-event-journal-retention-and-replay.md) | Complete journal, snapshot+tail and non-rebuildable feed are different promises; replay respects current read authority and privacy. |
| [OD-013](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0019cbd511537deea1a516fc84593ce7a5bf1e8/docs/open-decisions/OD-013-partial-failure-and-compensation.md) | Prior unknown effect remains relevant to successor context. Business terminal state may precede bounded technical cleanup. |
| [OD-033](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0019cbd511537deea1a516fc84593ce7a5bf1e8/docs/open-decisions/OD-033-ooda-convergence-and-context-activation.md) | Durable cause, wait predicate, witness, retry/fanout budget and deadline already under research. Independent control capacity and noncoalescible discrete events. |
| [Reliability objectives](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0019cbd511537deea1a516fc84593ce7a5bf1e8/docs/architecture/reliability-objectives.md) | Measurement first; exact SLOs and numerical targets require evidence and approval. |
| [Consumption Governance](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0019cbd511537deea1a516fc84593ce7a5bf1e8/docs/domain/contexts/consumption-governance/README.md), [Usage Accounting](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0019cbd511537deea1a516fc84593ce7a5bf1e8/docs/domain/contexts/usage-accounting/README.md), [Usage Metering](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0019cbd511537deea1a516fc84593ce7a5bf1e8/docs/domain/contexts/usage-metering/README.md) | Three distinct strategic owners: normalized usage facts, exact attribution/rating and quota/authorization decisions. Do not put another authoritative cost ledger in Run or confuse provider counters with allowance. Tactical details remain open. |

Use these owners and their existing process and persistence boundaries. The remaining issues are primarily precise contracts between them, not missing global supervision architecture.

## 2. The lost-wakeup problem: notifications are not obligations

An event that a CI check finished is helpful; it is not itself permission to start an Agent or proof of current eligible work. If the owning process first reads pending, then registers its wait, an intervening event can be missed. A post-registration read helps but cannot handle a later lost notification alone. Conversely, two wakes can both see ready and launch duplicate work if a check and admission are separated.

### Alternatives to compare

A. Notification edge only: no durable ownership beyond the subscription. Cheap but a missed event can strand otherwise eligible Work; unacceptable as sole durable path for the required guarantee.

B. Durable owner predicate + register/recheck + retained wake/dispatch: bind the waiting obligation and cause to the current owned state; after registration read/reconcile required owner evidence. Handle a signal as a prompt to reconsider the current predicate, not as a new authorized action. Owner-local transaction commits next intent and receipt before ack. A duplicate delivery observes the original disposition. Recovery reconstructs or reconciles pending obligations through the existing process. Exact scheduling/transaction/cursor details still OD-005/033.

C. Bounded owner reconciliation without an event feed: useful for qualified targets that lack push notifications, or for repair of missed observations. It observes authoritative operations, not periodic LLM prompts. Account for coverage, age, rate limits, target unavailability and explicit backoff. Not a second global poller.

A real design may combine B and C in an existing process, but only if actual failure model warrants it. Do not subscribe every Agent to every source, serialize all tasks through a global queue or create a new scheduler. A durable wait requires a stable obligation reference, current applicability and required source predicate, not the entire conversation or a mutable user-facing status. There is no cross-context transaction when the owner producing the fact differs from the owner admitting the next action. Use published event/command plus existing outbox/inbox and reconciliation.

[Temporal TypeScript message passing](https://docs.temporal.io/develop/typescript/workflows/message-passing) supports conditions and message handling, and explicitly cautions that asynchronous handlers may remain unfinished when a workflow returns or continues as new. That implies a qualification case: an accepted pending message, concurrent owner settlement, rollover and a lost/duplicate acknowledgement. Complete or durably hand off the relevant outstanding obligation according to the owning contract before retiring a process generation; use exact stable product identities across Temporal run/history rollover. Do not expose workflow messages as application authority. [Temporal Activity Definition](https://docs.temporal.io/activity-definition) distinguishes recorded completion/replay from retrying an attempt that failed to report. A Temporal retry is not safe evidence of remote non-execution.

[JetStream documentation](https://docs.nats.io/concepts/jetstream) describes persistent delivery; [stream defaults](https://docs.nats.io/learn/jetstream/your-first-stream) illustrate finite message deduplication (two minutes in that example/default). This is not our configured production window and does not replace context-local inbox/receipt retention. Compare actual recovery and replay horizons, not just broker retry behavior.

### Important counterexamples

- Source fact commits between initial observation and subscription registration. Read/reconcile current state; do not require a second source event.
- Signal arrives after the post-registration read but is lost. Event replay or bounded owner reconciliation must recover the outstanding wait under the qualified profile; a fresh user prompt must not be the recovery mechanism.
- Two workers observe the same eligible obligation. One owner-local claim/intent is admitted; another finds the existing receipt or conflict. Claim does not prove external effect; crash after claim retains dispatch/reconciliation responsibility.
- Source sends two discrete approvals/corrections. Do not coalesce them into one source-head update merely to reduce calls. A state-head optimization requires complete attested current head and applicable semantics; ordered discrete decisions retain their own occurrence and disposition.
- Predicate was true on read but current scope/authority changes before claim. Recheck applicable current authority and revision at the owner's admission; external target races remain under OD-032, not solved by the database claim.
- Workflow completes/continues as new while handling an accepted input: ensure no accepted obligation disappears through rollover. Product receipt is durable under its owner; workflow history is technical scheduling evidence.

## 3. Idempotency is an explicitly bounded contract, not an eternal promise

The [AWS Builders Library discussion of idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) describes late arrivals and a request identity reused with different intent. Its retention guidance is service-specific. The repository already defines full receipt and compact tombstone with versioned semantic fingerprint and declared reuse-detection horizon. Preserve that design, including interpretation of earlier canonicalization versions.

A product request identity, a workflow/activity execution identity, provider call ID, native message ID, source event ID and a business effect identity are not interchangeable. A repeat of the same request uses original identity/fingerprint; a deliberate successor needs current authorization and new admitted intent. Equal content need not mean equal intent (two legitimately repeated comments or two separate tasks); different provider call IDs need not mean different business intent (recovery of the same submitted request). Model text must not invent trusted effect identity. Resolve which existing bridge/adapter retains request identity in OD-032 rather than creating universal content-hash deduplication.

The target capability is decisive:
- confirmed original effect: observe it, settle through the owning command, never repeat simply because model output or transport response was lost;
- qualified same-key replay while target retention and exact request identity/fingerprint still hold: use the selected owner policy;
- conclusive outcome lookup with authoritative absence and no unresolved late acceptance: reconcile, then only the original or an explicitly admitted successor under current authority;
- uncertain target with expired/unknown key retention or no authoritative lookup: retain unknown and appropriate control; do not silently reissue or mark complete.

Target CAS, idempotency, lookup, cancellation and late-effect risk differ. A final local check cannot prevent all revocation-between-check-and-send races. Follow the target-aware guarantees in OD-032; do not promise exactly-once or revoke-before-effect if the actual receiver cannot enforce them. Do not extend identity/retention indefinitely without privacy, storage and operational policy; instead select a declared admissible replay horizon and explicit old-replay disposition. A compact tombstone need not preserve raw prompts or provider evidence.

## 4. Progress, budgets and fairness — why "new revision" is insufficient

The artifact may alternate between two semantically equivalent or mutually undoing states, each with new revision, valid tool output and a fresh assessment ID. Treat "new information" as permission to reconsider, not automatic proof of convergence or new quota. Meaningful source observations can justify new diagnosis, but the original causal obligation's resource limit must not reset merely on each report, descendant, native objective reset or re-delivery.

Investigate only the minimum needed for the admitted profile:
- true duplicate vs meaningful change vs later genuinely new work/amendment, as existing owners determine;
- current causal obligation with bounded remaining effort/attempt/fanout and legitimate selected deadline (not a universally mandatory global counter);
- actual resource authorization/reservation by Consumption Governance; normalized actual usage by Usage Metering; rating/attribution by Usage Accounting. Run consumes appropriate facts/decisions. Native usage counts can be evidence, never another owner for quota.
- distinguish a cost estimate, confirmed actual usage and unknown outstanding usage. A timeout or missing result must not silently free an outstanding reservation unless its owning policy proves release is valid; late usage needs reconciliation. Cross-model/agent delegation cannot manufacture new quota. A legitimate owner-authorized increase is a separate decision.
- progress witness for actual task outcome versus useful investigation evidence versus unavoidable external waiting. Do not reset retry cap on harmless metadata, cyclic changes, repeated unchanged error or arbitrary self-authored wake.
- actual fairness of eligible work: reserve control/revocation and effect-reconciliation capacity, per-tenant/order-key fairness under observed load, bounded fanout and backpressure. A queue worker being free is not authority to reassign an occupied Agent. Avoid a new global scheduler and do not select a numerical SLO absent workload evidence.

The acceptance question is not whether each tenant can dispatch all work immediately. Under an admitted workload and infrastructure profile, continuously eligible work must receive fair consideration, and genuinely blocked work must remain accounted for. Test a noisy source, high-cost long operations, other Projects and cancellation under the real scheduling boundary. Measure admitted latency distributions and resource headroom separately from unavoidable external waits and model latency. If new progress cannot be established, a truthful bounded unresolved outcome is preferable to unlimited repair or an invented completion. A fixed attempt limit alone is not proof of useful progress.

## 5. Executed finite experiments (this turn)

Five Python standard-library synthetic models ran in a disposable local directory. There was no repository import, actual provider invocation, Temporal/JetStream/PostgreSQL execution or product CI. These are new counterexamples and independent reproduction of the earlier abstract finalization model. The exact script and JSON are available in the conversation artifact; hashes:
- `control_models.py`: SHA-256 `363b68139ed90d6a0cf1ea020341705a13a57da239d73441b952edf61563af41`
- `control_results.json`: SHA-256 `83ecd4c881f5a7721a0be0fe33110ec9092fa9d784baf7c3b6b9a7482b045067`

Reproduction: run `python control_models.py > control_results.json` (Python 3.13.5 used). No dependencies beyond standard library. The models have explicit rejecting controls and assumptions.

### 5.1 Missed wakeup — 20 histories per profile

Enumerate all 10 interleavings of consumer snapshot -> register -> recheck and source commit -> signal. For each, choose delivered or dropped signal. Initial fact false; commit makes it true; inspect after both chains complete. Edge-only uses initial read and delivered signal after registration. Register/recheck additionally rereads durable state. Third profile assumes eventual authorized final reconciliation from actual source state.

| Profile | Histories | Stranded eligible obligations |
| --- | ---: | ---: |
| Edge only | 20 | 7 |
| Register and recheck | 20 | 1 |
| Register/recheck plus eventual source reconciliation | 20 | 0 |

The residual counterexample is snapshot, register, recheck, commit, signal dropped. This is not an estimated lost-wake rate, and third profile's result relies on the assumed eventual successful read. It does not prove actual wake durability, fairness, crash recovery or authorization. A profile with a qualified retained delivery/replay guarantee may solve the same scenario without periodic polling. Qualify at the actual owner boundary.

### 5.2 Duplicate wake / claim — 6 histories per profile

Two workers each read an initially eligible item and later claim it. Enumerate all six orders respecting each read-before-claim. Naive read-then-write with only snapshot check admits both in 4 histories. Atomic current claim admits one in all six. Explicit counterexample: both reads, then both claims. The atomic abstraction models the intended invariant; it does not implement actual DB transaction, outbox, execution or effect reconciliation. Next real test: actual PostgreSQL owner admission, crash before/after durable intent, duplicate dispatch and stale authority. Do not claim exactly-once target action from local atomicity.

### 5.3 Unknown external effect — two observationally indistinguishable worlds

Local response is lost in both worlds. In one, original fictional effect did not occur; in the other, it did. Compare fresh retry, same-key replay, conclusive lookup then retry, hold unknown and unsupported claim of success under four target capability models. An effect is a synthetic counter only. Actual action completion and no duplicate/false claim are evaluated independently.

| Target assumption | Selected operation | Safe in both worlds | One confirmed effect in both worlds |
| --- | --- | --- | --- |
| Neither key retention nor lookup | Same-key retry | No | No |
| Neither key retention nor lookup | Hold unknown | Yes | No |
| Live key with exact deduplication | Same-key retry | Yes | Yes |
| Expired key | Same-key retry | No | No |
| Conclusive lookup and no later ambiguous acceptance | Lookup then retry | Yes | Yes |

All modeled policies without capabilities fail to combine both safety and confirmed completion in both worlds. This is a minimal information counterexample, not a universal protocol proof. The positive controls assume the advertised target properties and a successful subsequent operation; actual external receiver must be qualified. This independently motivates the OD-032 target-aware classification and unknown disposition.

### 5.4 Revision-based quota reset — 24-step adversarial cycle

Two mutually undoing semantic artifact changes alternate A/B while every revision is new. Starting budget 4, max experiment 24 attempts. Naive reset per new revision permits 24 attempts with task still unsatisfied. Causal budget allows 4, then stops unresolved. This does not prove semantic cycle detection or that budget 4 is optimal; it demonstrates that a revision-based reset is not a meaningful convergence guarantee. The model deliberately never meets the objective, so the bounded profile must not claim completion.

### 5.5 Repeat the earlier 720-history completion test

Independently reproduce the six events (material revision, pass A, pass B, finalize A, finalize B, cancel). Exact same abstraction as III-B, with offered evidence allowed before matching basis and one terminal guard. Results reproduce the earlier report:
- Global PASS: 576/720 histories have at least one violation; 528 terminal overwrite; 480 stale candidate; 240 missing matching evidence.
- Candidate/terminal guard: zero in this finite model.
Categories overlap and are not event rates. The guarded logic encodes the invariant by construction. Only actual owner-local transaction/receipt and authenticated evidence tests can establish product conformance. No new adopted state machine.

## 6. Refined research work packages with rejecting evidence

Extend the previous matrix rather than replace it or create a parallel framework.

| Research item | Minimum comparison | Reject/narrow if |
| --- | --- | --- |
| Native goal qualification (IV-A, N0/N1/N2) | One supported provider, identical task/evidence/budget, compare native normal, native goal, external continuation | Unable to control/observe native in-flight work, double turn, unsupported restart/cutoff, worse independent outcomes or unjustified cognitive overhead |
| Plan revision binding (OD-055/027) | Direct task, native working plan, selected approved artifact; authentic criteria omission and changed approved revision | Plan silently rewrites original objective/grant or old approval incorrectly reused; dedicated object provides no unique invariant |
| Wait correctness (OD-005/033) | Event race, lost event, durable restart/reconciliation, duplicate claims and rollover | Lost obligation, duplicate admitted action, empty model wakes or owner state drift |
| Effect identity and retention (OD-032/009) | Same identity exact replay, conflicting payload, old replay after tombstone horizon, uncertain target | Same identity creates additional business mutation or expired/unknown effect falsely reported successful |
| Actual budget attribution (Consumption/Usage owners) | Native goal replacement, resume, duplicate usage, unknown outstanding effect, late usage and delegated activity | Extra quota, lost usage, inconsistent billing/allowance facts or budget exhausted reported as success |
| Context/portable target (ADR-0119/Runtime ADR-0104) | Source read only now; future authorized exact version qualification of separate application, stale source, lost ACK, no turn, compaction | History append treated as full applied guarantee without receiver evidence or unsupported provider silently substituted |
| Task Verification (OD-027) | Prospective existing TV-P5 evaluation, source-bound criteria, actual independent result, correct alternate implementation | False closure, unsupported findings, unqualified evidence, unfavorable attempts discarded |
| Fairness and scale (OD-033) | Real selected deployment profile, concentrated tenant and noisy observation stream, simultaneous control action | Starvation of eligible independent work, unsafe shortcut to release occupancy, control latency/load beyond selected evidence-backed limit |

Priority research order: native capability reuse and exact ownership, then deterministic owner wait/effect/receipt tests, then the existing TV-P5 prospective semantic comparison and matched model strategy ablations, then standing responsibility and deployment/profile qualification. R1 disposable work can run without live model permissions, but actual production and Runtime admission gates remain separate. Do not add external connectors or standing goals to prove completion of already-admitted finite Work. New native provider capabilities may reduce earlier LOC estimates; do not invent revised integration estimate without inspecting exact supported adapter/qualification scope.

### Minimal candidate to evaluate first (not accepted)

Existing Work intent and typed completion evidence, current Run policy/activation, one qualified native execution mode or existing Run continuation owner, durable wait/reconcile and current product limits. Native completion is observed and evaluated through existing Work boundary; external evidence wake only causes bounded current eligibility reconsideration. No central cognitive coordinator, global supervisor, second scheduler, separate planning service, general recurring-responsibility model or mandatory per-turn evaluator. A later comparison may justify a subset of these additional capabilities, not automatically all of them.

This direction is structurally consistent with SOLID/Clean Architecture/DDD and feature-module ownership; actual reliability and semantic quality still need evidence. High confidence in the separation and negative controls; moderate confidence in native-first simplicity as research hypothesis; low confidence in exact selected policies and provider compatibility until measured. No numeric semantic success claim.

## 7. Publication disposition

Research saved in the existing PR discussion because the connector's previously observed raw commit author/committer name conflicts with the current exact identity policy. No branch/identity policy change, no PR merge or new CI. Prior exact-head checks are not evidence for this research text. Incorporate relevant additions into the existing research dossier and narrow links to OD-055/032/005/033/027 via the governed documentation route with a correctly attributed source commit. Keep Runtime source links as reference only and preserve the explicit pause.