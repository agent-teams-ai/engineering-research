# Proactive execution research, part VI — native outcome contracts, true limits and provider-independent custody

Observation date: 2026-12-13. Evidence classes: **D** official mutable documentation observed on this date; **S** pinned source/owner record; **E** executed disposable control; **I** inference or candidate. This is shared research, not an accepted Orchestrator decision, permission to implement, or qualification. Previous five passes are retained unchanged in this import directory. Their historical provider pins and results must not be read as current deployment evidence. Main Orchestrator observed at 22ec065283bdf9cfdf080737de143792eab8f5b3; research PR #176 still at e0019cbd511537deea1a516fc84593ce7a5bf1e8. Runtime remains paused pending explicit owner GO. Hassan's OCR #15 and Task Verification #2 remain open and unmerged at the previously observed heads. No real provider calls, deployment or production change was made.

## High-value findings (read first)

1. Native objective loops and model-assisted evaluation are increasingly commoditized. A valuable product distinguishes the native *claim* from current admissible evidence of the user's Work, rather than trying to outbuild every provider's cognitive loop.
2. A documented budget called hard may only check before the next request. Concurrent in-flight calls can exceed it. A strictly bounded product allowance requires a provable upper bound on admitted exposure or an honest weaker guarantee. Native budget, list cost, billed cost, capacity, and authorization are distinct.
3. A session can be idle with open paused workflows, waiting inputs, or delayed artifact publication. Interrupt can stop one execution without terminating all delegated work. No status alias or sleep interval can qualify as proof of product completion or resource release.
4. Disable future schedules is a separate command from cancel existing Work or revoke current grants. A scheduled deployment's per-session allowance does not bound cumulative spending; a paused scheduler may still permit manual triggers. Do not adopt provider-specific default semantics implicitly.
5. A durable step replay can intentionally return a frozen previous read. That's correct for deterministic reconstruction, but not proof that current authorization, artifact revision or approval still holds. Product admission needs fresh applicable owner facts at the appropriate boundary.
6. A small actual-storage counterexample (below) shows that checking remaining allowance without atomic reservation admits both requests. Releasing a reservation on ambiguous timeout also over-admits. A bound on reservation does not prove a bound on actual consumption.

## A. Compare different promises, not feature labels

| Mechanism | Actual documented or inspected contract | What it does not establish |
| --- | --- | --- |
| [Codex Goals](https://developers.openai.com/cookbook/examples/codex/using_goals_in_codex), dated 2026-05-09 (D); [source](https://github.com/openai/codex/tree/52c2762786b45d64fad34cde2c0611208e4af008/codex-rs/ext/goal) (S, prior IV-A) | Thread-scoped objective, automatic continuation at eligible idle boundary, native stop/budget controls | Work completion, provider-neutral independent criteria assessment or team obligation custody |
| [Claude Managed Agents outcomes](https://platform.claude.com/docs/en/managed-agents/define-outcomes) (D, beta) | Rubric-based separate-context artifact grader, iterative revision, distinct outcome result and status readback | Authentic owner criteria, exact candidate/target applicability, independent observed integration, universally reliable grading |
| [Claude workflow runs](https://platform.claude.com/docs/en/managed-agents/workflow-runs), [session operations](https://platform.claude.com/docs/en/managed-agents/session-operations) (D, beta) | Native multiple workflow runs inside a session; distinct ended and idle observations | All user-facing business commitments settled; scope-equivalent cancellation of all delegated effects |
| [OpenAI Background mode](https://developers.openai.com/api/docs/guides/background) (D) | Async Responses API requests, observed result IDs, webhook/readback, idempotent cancellation of background response | A generic background *response* is not a full independently owned Work lifecycle or a complete application-managed tool loop |
| [Inngest durable agents](https://www.inngest.com/docs/durable-execution/durable-agents) (D) | Persisted step outputs, dynamic tool loop, durable wait, replay and flow control | Current authority of a cached read, external effect exactly-once, a product-specific completion contract |
| [Temporal message passing](https://docs.temporal.io/develop/typescript/workflows/message-passing) and [Activity failures](https://docs.temporal.io/encyclopedia/detecting-activity-failures) (D) | Recorded scheduling progression, asynchronous input, timers and retry | An activity timeout proves previous attempt stopped; workflow engine owns product truth |
| [Anthropic multi-agent governance](https://www.anthropic.com/research/multi-agent-governance), published Dec 9 (D/study) | Shared limits, conflicting changes, information cascades in reported internal scenarios and selected controls | Universal result for all models or our workloads, a mandate for a centralized coordinator |

Compare products at common observable guarantees (current authority, durable admission, duplicate effect protection, actual evidence, truthful unresolved status, fair resource use), not count advertised agent features. The native provider may be the simplest execution implementation within its supported envelope. The business control plane still owns customer expectations. Reuse the existing accepted Temporal family; no second engine is selected. Inngest documents a different abstraction useful for counterexamples, not an adoption candidate here. OpenAI background requests may require application-managed follow-up after a response asks for tool results; do not equate response completion with goal completion.

## B. Native outcome is a useful competitor to both continuation and verification

Claude Managed Agents uses an explicit rubric, a separate grader context and iteration feedback. The docs expose outcome identity, iteration, end result, explanation, and a way to retrieve status. They distinguish satisfied, needs revision, exhausted iterations, failed rubric/deliverable applicability and interruption. Only one outcome at a time is documented; successive outcomes are possible. Artifacts can appear in the file listing after idle.

**Research implication:** compare the native outcome grader as a genuine baseline alongside OCR/Task Verification, not merely executor self-report. However, the selected product consumer needs its own authority and proof applicability: origin and revision of requirements, exact assessed artifact or integration target, scope/coverage, current candidate epoch/basis/plan and source evidence. The native result's outcome ID and iteration index are technical correlation evidence, not those product identities. Do not accept a text explanation or matching filename as an immutable candidate binding. Compare whether the actual supported provider exposes sufficient provenance rather than assuming it does not.

Separate source availability, invocation status, semantic result and applicability. A correct native grader can be evaluating a different rubric than the user's authorized Work. An accurate score on a local file does not establish merge/publication or deployment. Exhausted iterations and an absent artifact are unresolved, not necessarily artifact violation. Compare whether independent external readback adds value beyond native grading; do not automatically run Hassan after every native turn or assume all providers require the same external gate.

Minimum fair comparison on the same prospective, authorized task:
- baseline native execution plus deterministic readback;
- native outcome where supported, using the same admitted criteria;
- supplied-requirements advisory OCR over identical frozen candidate/evidence;
- only if useful, a targeted combination on the selected criterion classes. Compare marginal verified outcomes, false rejection, missed criteria, incomplete coverage, cost, independent evidence access and actual recovery. Do not count a provider's self-reported pass as the independent oracle. Keep TV-P5 authority/freeze, budget and egress gates unchanged; no paid inference from this research.

## C. Termination, custody and version boundaries

[Session event stream](https://platform.claude.com/docs/en/managed-agents/events-and-streaming) and [workflow runs](https://platform.claude.com/docs/en/managed-agents/workflow-runs) describe asynchronous requests, pending tool input, foreground idle and open runs. A user interrupt and a later idle may not establish that runs ended. [Session threads](https://platform.claude.com/docs/en/managed-agents/session-threads) documents aggregate status, independent child activity, and a shared session cap. [Monitoring](https://platform.claude.com/docs/en/managed-agents/secure-deployment-monitoring) recommends missed-webhook reconciliation and notes bounded sandbox retention (30 days from creation; activity does not extend it). These are provider claims observed 2026-12-13, not universal limits.

This supplies concrete cases for existing ADR-0064/0101/0119 and OD-005/013/026/033:
- after idle, a required output is not yet durably retrievable;
- paused native workflow, no active foreground processing, still holds outstanding effect;
- interruption of one thread while another owned task or tool continues;
- retained conversation history but expired sandbox. Native session restoration does not restore artifact or authority; independent owner verifies actual materialization;
- source correction or stop races previously queued native input; applicable generation and explicit cutoff matter;
- provider configuration change requires native idle or no open workflow, and old receipts retain their original interpretation.
No generic status mapping that treats all idle as complete or all interruption as quiescence. No copying opaque session internals into Work. No blanket join for optional unrelated work; the selected required settlement gate and existing cleanup owner govern.

## D. Hard allowance, reservation, actual consumption and late settlement

[Claude session budgets](https://platform.claude.com/docs/en/managed-agents/budgets) calls the ceiling hard but documents checking between model requests, allowing an in-flight request to finish beyond the cap. Session cap is shared across threads and evaluated at public list rates, not negotiated billing; deployment copies it onto each session, not cumulative deployment spend. [Secure deployment](https://platform.claude.com/docs/en/managed-agents/secure-deployment) describes pending work/cancellation limitations. Treat this as a precisely scoped admission limit rather than a strict bound on every resulting charge.

Candidate contract vocabulary (not new wire types):
- a strictly bounded allowance can be promised only for a selected resource/profile where committed usage plus provable maximum outstanding exposure is constrained before each admission, and actual receiver/operation respects the bound;
- a best-effort threshold stops new requests when the applicable observation crosses a limit; already admitted calls may still finish/consume. Expose that difference rather than market both as hard budgets;
- a reserved estimate is not a guaranteed maximum. If actual usage exceeds it, retain truthful actual usage, reconcile, constrain new admission and expose overrun. Never discard or cap recorded usage to make accounting look correct;
- unknown outcome retains applicable reservation/effect custody under existing owner until actual disposition. Cancellation of model work does not prove no provider charge. Replayed same identity retains the original reservation/debit; conflict rejects; no new budget from native goal replacement, child delegation or scheduler retry;
- actual costs, caps, source and rating version belong to existing Usage Metering, Usage Accounting and Consumption Governance contracts. Run consumes a decision and permitted facts, never implements another cost ledger. The exact ownership of technical per-provider rate limits remains with current qualified adapters/capacity owners, not automatically financial budget.

### E: actual SQLite transaction probe (executed)

A disposable integer-unit test used two separate SQLite connections and a barrier to force competing admissions. Cap 10, each request reserves 6. Thirty trials per profile; no provider, PostgreSQL, Temporal, payment or product invocation. The intentionally naive profile lets both workers read allowance before either writes. The guarded profile performs the eligibility check and reservation under one serialized transaction. Connection reopen, duplicate same-key and conflicting-key controls, late settlement and actual overrun are also exercised.

| Control | Observed result |
| --- | --- |
| Read allowance then separately insert | 30/30 races admitted both, exposure 12 |
| Atomic check and reserve | 0/30 over-admissions, one accepted and one denied in each trial |
| Keep unknown reservation through connection reopen | second request denied; identical replay and conflicting request/settlement checked |
| Premature release before late charge | exposure 12, new admission refused afterward |
| Actual charge exceeds assumed reservation | actual exposure 11, new admission refused; cannot retrospectively guarantee cap |

The test demonstrates a transaction boundary and a deliberate negative control in SQLite, not a production schema, selection of SQLite, proof of serializability in PostgreSQL, or provider cost bound. The artificial barrier chooses a race; 30/30 is not a real-world failure probability. The code and JSON result are preserved with this report. Future qualification uses actual selected PostgreSQL owner transaction, concurrency with expiry/reconciliation, crash after durable admission, exact effect identity and a receiver with verified maximum or explicitly weaker threshold. Keep financial interpretation in existing owners.

## E. Standing work and provider deployment lifecycle

[Claude scheduled deployments](https://platform.claude.com/docs/en/managed-agents/scheduled-deployments) distinguishes a scheduled occurrence, deployment run record, session, and failure to create session. Pausing suppresses future scheduled triggers but allows manual runs and leaves existing sessions running; unpause does not backfill missed triggers. Creation rate-limit failure is recorded, with next occurrence separate. It pins an agent version and exposes deployment updates. These are product choices, not universal defaults. The documentation even distinguishes access revocation from stopping particular deployments on a named hosting platform.

For OD-049, this adds concrete discriminators to earlier occurrence/obligation study:
- occurrence delivered and admission failed vs accepted Work, versus an independent new recurrence;
- pause of future scheduled intake vs disable manual triggering vs stop existing execution vs revoke authorization;
- missed occurrence replay/catch-up and explicit disposition instead of automatically re-running all history;
- version pinned per occurrence, current grant required at admission;
- per-occurrence or per-session budget vs cumulative responsibility budget and backlog.
Use existing Work admission and source-owner receipt, no second Work store. Do not assume the provider's schedule defaults are appropriate for our users. Compare an event source and a bounded reconciliation policy before standing-responsibility aggregate. External connectors remain deferred.

## F. Freeze for reproducibility, revalidate for action

The [Inngest durable agent guide](https://www.inngest.com/docs/durable-execution/durable-agents) explicitly describes reusing a memory read as recorded at run start when replaying completed steps. This is correct for reproducing a decision basis and avoiding repeated model calls. It is not sufficient for a later effect's current permission or fresh evidence. Temporal documents similar deterministic history/async handler concerns. The distinction applies even if the native provider itself handles persistence.

Retain the original observed fact, exact provenance and decision identity. On a new effect admission, check only the relevant current owner state and policy: changed scope, artifact/target/approval basis, authority, capability, reservation, stop/cutoff. Never retroactively modify historical fact to look fresh. Do not treat recovery as a brand new task or blindly re-execute all model/tool steps. A past approval can be historically true but inapplicable now; a cached context summary can be useful yet no current authority. Avoid a global freshness revision; each owner defines its applicability.

Rejecting scenarios: approval valid in original step then revoked before resumed effect; old result correct for candidate A arrives after B; new model revision interprets old raw event differently; workflow history rollover with accepted async handler pending; native outcome satisfied while final artifact unavailable; duplicate event arrives during native auto-turn. Use actual owner conformance for these, not just mocked success.

## G. Research order and decision routes

| Finding | Route | Evidence required to select an implementation |
| --- | --- | --- |
| Native outcome/native loop vs external continuation | OD-004/005/027/033 | Actual qualified supported adapter and matched task cohort; exactly one continuation admission owner |
| Artifact and outcome provenance | ADR-0072, OD-027/055 | Authentic criteria, exact candidate, independent oracle, actual artifact retrieval and external state where promised |
| Idle/interrupt/retention | ADR-0101/0119, OD-013/026/033 | Actual owner closure, generation/cutoff, output/custody evidence; no automatic switch |
| Exposure and late actual usage | OD-024/033, Consumption Governance | Exact integer/decimal authoritative quantities, actual storage and provider guarantee, replay/cancellation/overrun |
| Provider schedule semantics | OD-049/012 | Occurrence identity, disposition, current grants, disabled vs active obligations and missed-fire policy |
| Frozen evidence vs current action | OD-032/033, Agent Context | Current applicable receipt/authorization/manifest and receiver proof without duplicating source owner |

Sequence: qualify one supported native mode and one product owner path; deterministic actual owner tests; compare existing native grader/OCR with independent outcome; only expand to multiple agents, different providers or standing responsibility if concrete benefit warrants it. No new generic Plan service, Goal aggregate, workflow engine, scheduler, evaluator copy or resource service selected. No mandatory reviewer count, SLA, cost cap policy, implementation profile or new release gate adopted. Existing research and decision status remain authoritative.
