# Research continuation III-A — ownership, semantics and failure boundaries (2026-12-13)

**Disposition:** additional non-normative research for the owner request. No production algorithm, aggregate, integration profile, schema or package is selected. This extends the [original research](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0019cbd511537deea1a516fc84593ce7a5bf1e8/docs/research/proactive-work-and-assessment-boundaries-2026-12-13.md) and [second-pass research](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/176#issuecomment-7677033151). The inspected PR head is `e0019cbd511537deea1a516fc84593ce7a5bf1e8`. The earlier proposed candidate is not on this branch. Preserve the exact accepted ADRs and applicable admission gates. This comment is research handoff, not CI evidence or a decision approval.

## 1. The problem is not one autonomous agent loop

Separate five product questions whose answers can vary independently.

| Question | Required meaning | Do not conflate with |
| --- | --- | --- |
| What has the user authorized? | Authentic request, applicable policy/specification, acting principal, scope, explicit changes | LLM-generated plan or summary |
| Has the promised outcome been achieved? | Evidence admitted against exact Work candidate and plan | Technical session ended; test suite green; evaluator invocation finished |
| What remains owed? | Unfinished obligation with eligible action, durable wait, explicit hold or disposition | Agent online; a chat still open |
| What should happen next? | Native reasoning, typed rules or model proposal within current authority | The permission to dispatch or mutate a resource |
| Is there another obligation? | Admitted source observation and correlation/admission decision | The same event replayed, an existing Work item or a scheduled invocation |

The real product promise is accountable progress, not infinite compute or a guarantee of solving arbitrary tasks. Safety: no stale or unauthorized mutation, duplicate uncontrolled effect, or fabricated completion. Conditional liveness: when the selected lifetime, grants, budget, infrastructure and dependencies permit useful progress, the existing owner eventually gives it a fair opportunity; otherwise the remaining obligation and reason stay visible and recoverable. Exact bounds and guarantees require profile-specific decisions. Never interpret a budget exhausted, queued, provider unavailable or machine offline result as successful completion.

The essential architecture is deterministic control over commitments and effect admission, with intelligence in replaceable execution and proposal mechanisms. Deterministic does not mean force a predetermined sequence of all tool calls. Intelligence does not mean an LLM can rewrite the authorities. The user should be able to delegate a finite task, inspect the expected result and authorize the relevant operation scope without acting as a heartbeat.

## 2. Internal source review and authority

The following claims are about existing accepted design, not all implemented production behavior.

| Authority at inspected head | Consequence |
| --- | --- |
| [ADR-0066](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0019cbd511537deea1a516fc84593ce7a5bf1e8/docs/decisions/0066-first-authoritative-work-terminal-commit-wins.md) | First valid terminal Work commit wins. Late observations remain evidence; no cancellation reversal of already committed completion or completion of already cancelled Work. |
| [ADR-0072](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0019cbd511537deea1a516fc84593ce7a5bf1e8/docs/decisions/0072-atomic-work-completion-evaluation.md) | Work Coordination owns finalization, immutable candidate and typed gate facts; Work + active evaluation and terminal resolution are owner-local atomic changes. |
| [ADR-0064](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0019cbd511537deea1a516fc84593ce7a5bf1e8/docs/decisions/0064-explicit-attached-and-durable-run-lifetime.md) | CLIENT_BOUND and DURABLE differ by explicit selected lifetime. Observer disconnect is not a sponsor cancellation. Do not auto-promote lifetime for proactivity. |
| [ADR-0101](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0019cbd511537deea1a516fc84593ce7a5bf1e8/docs/decisions/0101-run-specific-rosters-coordination-and-exclusive-agent-occupancy.md) | Stable roster/participant identity, one unreleased occupancy per Agent; coordinator optional and ordinary. Waiting or heartbeat expiration does not establish release. |
| [ADR-0116](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0019cbd511537deea1a516fc84593ce7a5bf1e8/docs/decisions/0116-native-temporal-for-fully-local-durable-workflows.md) | Native Temporal is selected behind owned ports; history owns scheduling progress, not business truth. Full product and package qualification remain separate. |
| [ADR-0119](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0019cbd511537deea1a516fc84593ce7a5bf1e8/docs/decisions/0119-manual-after-turn-portable-continuation-design.md) | Bounded manual after-turn provider switch design only. Exact predecessor barrier and separate portable-context application; inline-only application not equivalent. No automatic provider fallback inferred. |
| [OD-005](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0019cbd511537deea1a516fc84593ce7a5bf1e8/docs/open-decisions/OD-005-temporal-workflow-boundary.md) | Leading first WorkPlacementProcess, not universal RunWorkflow. Scheduler ownership fence; exact worker/version/cursor/retry/reconciliation choices open. |
| [OD-006](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0019cbd511537deea1a516fc84593ce7a5bf1e8/docs/open-decisions/OD-006-initial-aggregate-boundaries.md) | WorkExecution belongs to Work; WorkPlacement belongs to Run; RuntimeOperation belongs to AR. Work-to-Run cardinality, handoff and retry authority still open. |
| [OD-026](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0019cbd511537deea1a516fc84593ce7a5bf1e8/docs/open-decisions/OD-026-communication-notification-and-attention.md) | A required answer blocks dependent action; preserve authorized independent progress. Durable waiting is not token polling or release of occupancy. |
| [OD-027](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0019cbd511537deea1a516fc84593ce7a5bf1e8/docs/open-decisions/OD-027-configurable-work-lifecycle.md) | Typed completion policy, requirements assessment and moving integration target; exact profile remains open. |
| [OD-033](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0019cbd511537deea1a516fc84593ce7a5bf1e8/docs/open-decisions/OD-033-ooda-convergence-and-context-activation.md) | Owner-local convergence, causal budgets, context activation and feedback loop; no global reasoning or wake service selected. |
| [OD-049](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0019cbd511537deea1a516fc84593ce7a5bf1e8/docs/open-decisions/OD-049-trigger-originated-work.md) | Trigger-originated ordinary Work and future standing responsibilities; no second task store or adopted general scheduling aggregate. |

[Implementation readiness](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0019cbd511537deea1a516fc84593ce7a5bf1e8/docs/architecture/implementation-readiness-gates.md) still separates five broad gates from the ADR-0103 sandbox. The [Work dossier](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0019cbd511537deea1a516fc84593ce7a5bf1e8/docs/domain/contexts/work-coordination/README.md) admits only task metadata scope, not assignment, completion or dependency behavior. The [Run dossier](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0019cbd511537deea1a516fc84593ce7a5bf1e8/docs/domain/contexts/run-orchestration/README.md) admits bounded team activation, not general execution dispatch. Accepted strategic design is not a claim that the remaining features exist. Research, deterministic disposable controls and evidence design may proceed without granting broad materialization.

### 2.1 Boundary audit: avoid parallel owners

- Work Coordination: identity, authorized assignments, requirement/plan basis, execution lifecycle, completion evaluation, resolution. It does not manage provider processes or global scheduling.
- Run Orchestration: admitted participant/activation, desired execution intent, placement, continuation of valid Runs, business cancellation and recovery coordination. It consumes owned Work facts, never updates Work tables.
- Agent Attention: which admitted change merits attention and at what urgency, not grant or execution authority.
- Agent Context: semantic required content, manifest/provenance and validity. AR owns provider-native compaction and actual input/session mechanics; no product-owned clone of provider transcript or second compactor.
- Execution Observation: authentic admitted observations and protected evidence/read projections, not a second lifecycle authority.
- Communication and Approval: separate delivery and authorized product decisions. A human answer may be information rather than approval; a notification receipt does not prove context application.
- AR: technical capabilities, provider session/operation custody, technical grants and enforcement, runtime settlement and fencing. Product completion never follows directly from provider terminal status.
- Existing infrastructure owners: scheduler, local components, delivery and persistence. A process manager coordinates owned commands; not an alternative domain root.
- OCR/Task Verification: provider-specific investigation and research qualification as described by their respective maintainers. Neither selects Work lifecycle or external authority.

Implementation must use feature-owned application ports, anti-corruption adapters, current scoped authorization and owner-local transactions/outbox. No shared DB tables, cross-context transaction, universal retry aggregate, task verifier copy, global OODA agent, scheduler service or framework type in domain. Get Modular assembles only meaningful independent capabilities at composition; EF/LMU lifecycle applies at qualified boundaries. Do not invent an independently deployable service for each policy or feature. Prefer a private cohesive helper until there is a proven independent capability boundary. Share primitives only when their semantics are identical (e.g. command identity helpers), not business-state structures simply because their names resemble each other.

## 3. Four independent design axes for continuation

The previous comparison mixed custody, strategy and model persona. Correct that category error: the coordinator is not a durable custody mechanism. A Run can use one or more strategies, with or without a coordinator, and custody must still be owned when that Run stops.

### Axis A: who retains the outstanding obligation?

A1 — continue one admitted DURABLE Run. The Run retains its process state, exact occupancy, wait predicate and activation history. A turn ending need not end the Run. Natural for bounded work with stable participant/workspace. Costs: long-lived occupancy, history limits, resource accounting and deliberate handoff. Counterexample: an indefinitely parked Run may monopolize an Agent; a lease expiry cannot release it safely. Investigate bounded wait and any explicit release/handoff through the existing owners, not TTL release.

A2 — settle a Run while ordinary Work stays open; an independently admitted successor may execute remaining work. Work remains the terminal authority. A successor is not a resumed technical session from the predecessor. Need exact Work execution/handoff identity, source mutation cutoff, proof of predecessor effect/occupancy release where applicable, latest authority and fresh context. Useful for lengthy waits, changing people or distinct milestones; introduces placement/correlation and handoff costs. The exact persistent owner of the dispatch obligation after settlement is a question for OD-006/OD-005, not permission to add a global dispatcher. Open Work may legitimately be unassigned or awaiting human action, not all open items must start a Run.

A3 — explicit operator continuation for the bounded profile. Least automatic behavior and legitimate when unattended dispatch was not authorized or capabilities are unsupported. Not a solution for the user's explicitly durable eligible work. Useful control in experiments.

A1 and A2 can be product profiles with different lifetime and placement semantics. Do not assume they are mutually exclusive architecture families. An open Work item may outlive multiple Runs, but no accepted new automatic cardinality or transfer rule follows here. Preserve ADR-0064 and ADR-0101. Handoff and technical provider portability remain separate from successor admission.

### Axis B: who proposes the next action?

B0 — native executor only; measure it as the primary baseline. Retain product commands, scope and truthful finalization. No extra orchestration reasoning per normal tool step. A terminal executor response can leave remaining work unresolved.
B1 — owner-local typed reactions to authoritative evidence (e.g. actual external operation settles, known dependency resolves). Deterministic control decisions, not business workflow DSL or hard-coded software-engineering steps. Fast and legible, but cannot solve open-ended task decomposition.
B2 — model proposes a bounded next action only when relevant evidence changes or a selected orientation condition holds. Model receives a bounded current view, not unrestricted provider events or authority. Each proposal is advisory and independently admitted. It can be wrong, empty, redundant or outdated.
B3 — combine B1/B2 selectively. Requires an explicit selection rule and evidence that the extra complexity improves outcomes versus B0/B1/B2. Do not choose this because it looks more complete.
B4 — optional ordinary coordinator or peer collaboration. This is a staffing pattern usable with B0-B3, not an additional scheduler. ADR-0101 grants no special permission; compare one capable executor before assigning agents to every decision. For collaborative work, compare independent specialization, sequential handoff and parallel eligible tasks. Measure coordination overhead and dependency conflicts, not raw number of agents.

### Axis C: technical execution/recovery

Native provider execution, technical resume or an admitted fresh-session handoff are mechanisms under AR's qualified capability boundary. Provider differences must be explicit, not a lowest-common-denominator policy or arbitrary unqualified approximation. A new native model may remove a reason to add a planner; it cannot remove product authorization, candidate validity or effect settlement. No code changes to AR while its separate owner pause applies; do not infer automatic switching from manual ADR-0119.

Separate: turn ended, session terminated, process settled, target fenced, Work completed, Run terminal, occupancy released. These are neither one state field nor synonyms. A native agent may report progress and ask for input while the product retains separate current obligations and control state. If a backend cannot apply context without starting a work turn, record unsupported for the selected separate-application profile; do not claim successful application from a retrieved manifest.

### Axis D: standing responsibility representation

A periodic observation does not imply a domain aggregate. Compare a rule in an existing owner's scope, a separately identified obligation with justified revision/lifetime invariants, and an external originator using ordinary admission. Independent of A/B/C. Proactivity can use a deterministic existing-work wake even without any new standing-responsibility concept.

## 4. Minimum guarantees for any selected continuation

These are research acceptance questions and design invariants derived from existing authority, not a new API or scheduler.

1. **Admit once:** each business request has stable identity and exact semantic binding. Duplicate delivery is not a new action; conflicting reuse of identity rejects. An intentional successor is new, current-authority checked work, not a replay with a new ID.
2. **Preserve cause and applicability:** every derived activation relates to existing obligation/cause and relevant basis. A late report cannot outrun newer scope, stop or authority generation. Fresh transport ID alone is not progress.
3. **Classify what is known:** proven not dispatched, accepted/pending, known terminal outcome, unknown effect, explicit rejection or failure. A timeout is not the same as proof of no effect. Preserve uncertain external custody until reconciled, contained or explicitly disposed under applicable authority. A scheduler retry cannot manufacture exactly-once.
4. **Separate wait types:** technical operation wait; hard Work dependency; required user decision; optional input with authorized fallback; resource or budget limitation; genuine unresolved semantic ambiguity; user-selected hold. A wait belongs to the narrow dependent action where possible. Continue independent eligible work under current authority; otherwise durable park. No fixed poll interval or repeated token-consuming "continue" loop.
5. **Make progress measurable:** distinguish new relevant information, verified artifact change and actual terminal outcome. New negative evidence may be progress in diagnosis; repeated text/timestamp and fresh receipt IDs are not. A valid long build or queue wait is not a stall. Repeated legitimate outcomes must not reset an unlimited causal budget.
6. **Settle deterministically:** Work-owned terminal first commit wins; later evidence audit only. A stop intent is respected by the owning dispatch cutoff. A late success may be a real external effect that needs reconciliation, but must not revive stopped product execution.
7. **Fairness and boundedness:** selected lifetime, causal attempts, time/resource/consumption limits, outstanding effects and control capacity. Never infer approval from silence, fail open when a gate/provider is unavailable, or turn a stopped agent into a new anonymous agent to bypass a constraint. Preserve user and tenant control.
8. **Explain truthfully:** expose the existing Work/Run/projection references, what is already confirmed, what actually waits, next reconsideration condition, authority/approval and unknown effect; show cost/coverage independently. Do not expose private raw evidence outside its owner.

### 4.1 Conditional liveness and impossibility

Useful property for a future profile: for every continuously eligible owned obligation, if infrastructure and scheduler are available and required prerequisites remain true, eventually a permitted action is admitted or the obligation receives an explicit truthful disposition. It does not say a model always finds a solution, a provider always responds or an operator always approves. Specify maximum detection/reconciliation latency and fairness target after observing production-shaped load; no invented SLO now.

If an external provider neither offers reliable idempotency nor a way to observe whether an action happened after a lost response, one cannot guarantee both immediate automatic progress and absence of duplicate effects. Preserve unknown and use the existing authorized reconciliation or human disposition; never manufacture evidence or silently resubmit. [AWS Builders Library](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) discusses operation identity and delayed request consequences. [Temporal Activities](https://docs.temporal.io/activities) and [LangGraph fault-tolerance](https://docs.langchain.com/oss/javascript/langgraph/fault-tolerance) document execution/retry boundaries, not arbitrary external exactly-once behavior.

## 5. Example traces to test the alternatives

Use benign software maintenance in disposable fixtures. These traces are not production commands or live automation.

| Trace | Expected invariant/result |
| --- | --- |
| Work asks for documentation change and actual merge; draft artifact is ready, checks queued | Artifact evidence is not integrated outcome; retain PR/check identity; wait for result without duplicate submission; continue eligible docs/review work. |
| Check actually fails after previously pending | New admitted evidence changes eligibility. Distinguish source defect, failed infrastructure and unknown result. Use a new authorized corrective attempt only if applicable. |
| Native turn ends with claim "finished" before mandatory evidence arrives | Work remains unresolved. A1 valid continuation or A2 explicit authorized placement may apply; no compulsory new model call if the only condition is waiting. |
| Required clarification prevents publication but unrelated documentation can be checked | The independent authorized read/check may continue; no inferred approval. |
| A durable Run is parked, local computer powers off | No claim compute continued while off. Restore owned obligations after restart; reconcile actual external effects. CLIENT_BOUND sponsorship follows its own expiry/recovery semantics. |
| Two wakes arrive for the same external completion | One admitted continuation under selected receipt/identity, no double debit or duplicate action. |
| Scope correction changes required document or authority while evaluation runs | Apply only current basis; retain old report as historical evidence. No stale mutation. |
| Work completion and cancellation race | First valid terminal Work commit wins as ADR-0066; late outcomes are audit/cleanup. |
| Handoff while old executor still has unresolved effect | New executor must not bypass predecessor cutoff or effect custody. Occupancy release needs owner evidence; unresolved Work can remain visible. |
| Legitimate long-running test, no new message | No automatic "stuck" judgment from elapsed time alone; use real operation observation/deadline. |
| Repeated unchanged assessment or same proposed fix | No progress from duplicate reports; bounded reconsideration or disposition under chosen policy. |
| Model refuses to continue or proposes unrelated scope | Treat proposal as unusable, not as authorization to start another persona endlessly. |
| Another tenant emits a flood of benign updates | Preserve current authorized scope, per-owner fairness and control progress. Never coalesce discrete approvals, cancellations, revocations or user corrections into a generic state head. |

A direct real-world illustration of distinction between technical review progress and accepted review: on this documentation PR, [ReviewRouter first run](https://github.com/agent-teams-ai/agent-teams-orchestrator/actions/runs/49115819734) reported incomplete 0/7 coverage and an uncertain provider effect; the later [progress comment](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/176#issuecomment-7673218263) reports 7/7 files with overall Failed and an unfinished part. Neither is approval. This is an observed example of why projection counters, completion of a process and authority must remain separate. It is not a qualification run of Orchestrator and not a reason to repeat uncertain provider calls.

## 6. Competitor comparison: what to reuse and what not to copy

| Source inspected | Useful transferable insight | Boundary / counterexample |
| --- | --- | --- |
| [Anthropic, Effective harnesses (2025-11-26)](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents) | Coherent handoff and incremental artifacts matter across context windows. | A repo progress file is useful context, not authoritative Work lifecycle or permission. |
| [Anthropic, long-running harness (2026-03-24)](https://www.anthropic.com/research/harness-design-long-running-apps) | Ablation shows model-specific scaffolding should be re-tested; separate evaluator can find real gaps. | Case study, not a guarantee; not every task needs a planner, per-sprint evaluation or fixed number of rounds. |
| [OpenAI, harness engineering](https://openai.com/index/harness-engineering/) | Discoverable repository knowledge and enforceable invariants; prefer maps to monolithic instructions. | Their merge trade-offs are environment-specific; do not weaken our approvals/required checks or replicate their layout. |
| [OpenAI, Codex App Server](https://openai.com/index/unlocking-the-codex-harness/) and [platform](https://developers.openai.com/blog/codex-as-a-platform) | Reuse native session/turn/event mechanisms when qualified. | Thread and provider tool-loop state do not decide product Work completion. |
| [Microsoft Agent Framework workflows](https://learn.microsoft.com/en-us/agent-framework/journey/workflows) | Fixed operation ordering can coexist with model reasoning where appropriate. | Graph engine is not automatically an owner of all cross-context state. No second workflow engine selected. |
| [Temporal workflow execution](https://docs.temporal.io/workflow-execution) | Durable technical progress, messages and timers. | Engine history not semantic truth or proof of external side effects. ADR-0116 already selects the family; don't restart engine selection. |
| [LangGraph persistence](https://docs.langchain.com/oss/javascript/langgraph/persistence) | Checkpointed execution state can be separate from shared application data. | Checkpoints cannot replace our business persistence, authorization or receipt semantics. |
| [Agno, proactive platform (2026-12-11)](https://www.agno.com/blog/the-proactive-agent-platform) and [sources/routines](https://docs.agno.com/features/sources-and-routines) | Explicit discovery sources, task proposal and recurring responsibility as product concepts. | Marketing/product documentation is not controlled reliability evidence. Do not import their object names, global coordinator or schedule model by default. |
| [Cemri et al., Why Do Multi-Agent LLM Systems Fail?](https://arxiv.org/abs/2503.13657) | Reported failures include specification, alignment and verification/termination issues. | Study of particular systems/tasks, not a current universal ranking. More agents can increase coordination overhead; test marginal value. |
| [METR, Time horizons](https://metr.org/time-horizons/) and [limitations](https://metr.org/notes/2026-01-22-time-horizon-limitations/) | Separate success probability, human-duration difficulty and observed wall time. | Mostly well-specified self-contained tasks; cannot promise organization-wide autonomous success from benchmark extrapolation. |

The public sources establish mechanisms and known limitations, not comparative performance in our product. Internal prior audits remain source studies under engineering-research, and this follow-up does not duplicate their entire competitor corpus.

## 7. Disposition and next questions

High confidence in owner separation, explicit identity/freshness, narrow waits, uncertain-effect handling, no silent terminal mutation and using qualified native execution. These follow from accepted authorities and independent system-design evidence. Moderate confidence that an event-triggered bounded continuation profile is simpler than universal cognitive orchestration for selected tasks. Low confidence in which A/B profile wins for real heterogeneous tasks, exact progress detection, assessor calibration, standing-obligation representation and cost. Resolve with the qualification program in subsequent research, not a new accepted ADR. All ratings are engineering judgments, not measured reliability.