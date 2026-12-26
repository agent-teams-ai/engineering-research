## Follow-up research — 2026-12-13 (owner request)

Additional source-backed analysis, without adopting an implementation or closing the three open decisions. The complete candidate change is [`018329f0`](https://github.com/agent-teams-ai/agent-teams-orchestrator/commit/018329f04f4ff260a752737eea6a783eb7591afe) (parent `e0019cbd`): +209 research lines and cross-references in OD-027, OD-033 and OD-049.

**Publication disposition:** candidate Git object created and read back, but not attached to the PR branch: the connector generated raw author/committer name `Iliya`, whereas the current organization identity policy permits `iliya` or `Илия`. The available connector commit interface does not expose an author/committer override. Do not merge or attach that candidate under the current policy. This comment preserves the research text for a correctly attributed successor through the existing governed documentation route. No new-head CI has run; previous head checks are not qualification of this candidate. No production implementation, provider calls, accepted ADR changes, or reviewer assignments.

## Deeper comparison: separating guarantees and implementation choices (2026-12-13)

This follow-up is research, not another decision record. Separate three claims:
the assessor reached a correct conclusion, the product applied eligible evidence
correctly, and admitted work retained a valid route to further action. None
implies the others. Do not freeze interfaces or add a new process owner to
make these claims easier to test.

### Assessment: evidence quality, applicability and admission

The [TV-P5 protocol](https://github.com/agent-teams-ai/task-verification/blob/00cf08effd95529369d4f0aeca0555abb99e8056/docs/experiments/tv-p5-prospective-pilot-gate.md)
already specifies an independent evaluation basis, captured baseline, named
Operator and a prospective candidate freeze. Reuse it rather than create an
Orchestrator scorer or duplicate corpus. The separate
[Task Verification PR #2](https://github.com/agent-teams-ai/task-verification/pull/2)
describes model-free substrate work; its actual head
[`996cdcb0`](https://github.com/agent-teams-ai/task-verification/tree/996cdcb002f898a5b73ce8f9ce7931e6299b14e4)
README claims only M2-A at that revision, not the full milestone described in
the PR body. Do not equate either with production semantic qualification.

[Anthropic's evaluation guide](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)
distinguishes observed environment outcomes from transcripts and recommends
calibration and an explicit unknown result for model graders. Its
[harness study](https://www.anthropic.com/research/harness-design-long-running-apps)
also reports that some evaluator overhead became unnecessary with stronger
models. These are useful methodological inputs, not our reliability results.

Compare evidence by what it can establish, not by a universal ranking:

| Evidence source | Can support | Cannot establish by itself |
| --- | --- | --- |
| Executor report | Proposed result and investigation leads | Independent satisfaction or external state |
| Deterministic check or actual readback | The exact property, revision, environment and coverage checked | Unchecked requirements or broader intent |
| OCR requirements assessment | Criterion-level semantic findings with cited evidence | Universal correctness, omitted evidence, permission or external effects |
| Authorized human decision | The decision within its permitted scope | Unobserved technical facts or a fabricated successful check |

For each required criterion, compare an explicit owner requirement, a reference
to a governing specification and a derived interpretation awaiting admission.
A derived criterion may suggest a necessary consequence or ambiguity without
becoming a new authorized promise. Preserve the actual user request even when
a plan is approved; the meaning of an approval and conflict with the original
request need an explicit policy in OD-027.

Consider three integration profiles, not mandatory stages:

| Profile | Research question | Risk |
| --- | --- | --- |
| Advisory findings | Does assessment find real missing work beyond the baseline without blocking correct results? | A useful finding may be ignored; does not qualify automatic acceptance |
| Qualified typed gate | Can a selected assessment guarantee and coverage satisfy a pinned criterion under ADR-0072? | False acceptance or false rejection; requires evidence and policy qualification |
| Selected risk-based assessment | Does applying assessment only to specified criterion classes improve verified outcomes per unit cost? | Incorrect selection may omit a required assessment; avoid a universal risk engine |

The first is an appropriate comparison boundary for an authorized TV-P5 pilot,
not adoption of a production profile. The latter two require their own evidence.
Never substitute a weaker provider or make a required condition optional on
failure. Waiver, where permitted by the selected plan, remains an explicit
authorized decision, not evidence of satisfaction.

Use the existing candidate identity and an opaque evidence reference. Investigate
which minimal provenance is needed for admission: authentic requirement basis,
artifact/base/target where relevant, assessment implementation and configuration
basis, scope and coverage, invocation outcome, finding/evidence identity and
current applicability. Keep private raw records with their existing custodian;
do not store entire model transcripts in Work or require a new global evidence
database. A provider's receipt establishes only the properties it actually
attests. Do not infer that a model understood the task from valid output.

Test positive and negative controls, a valid alternative implementation, changed
requirements, evidence outside authorized coverage, partial results and conflicting
findings. The independent reference must not be generated solely by the same
model under evaluation. Report false acceptance and false rejection separately,
unknown/partial coverage and provider failure as distinct outcomes. Compare
both per-criterion and per-task results; an average can conceal one missed
mandatory requirement. Keep comparable evidence and budgets fixed, reserve
previously unseen tasks for evaluation, and record all attempts, not only favorable
ones. A simple illustration: with an assumed independent 5% false-acceptance
chance, ten attempts accepted on any positive result produce about 40% chance of
at least one false acceptance. This is arithmetic, not an OCR measurement;
correlated errors can invalidate the independence assumption.

### Continuation: progress, waits and ownership across Run lifetimes

The desired liveness property is conditional: for admitted unfinished Work,
within an authorized lifetime, available infrastructure and resource budget,
eligible actions must receive a fair opportunity to proceed. No architecture
can guarantee that every task is solvable, a provider responds, a human grants
approval or a machine stays online. Preserve an explicit unresolved outcome
rather than claim success or promise unlimited execution.

Separate the observations before choosing a continuation strategy:

| Observation | Required distinction in the comparison |
| --- | --- |
| Current turn or Run ends | Technical settlement does not settle Work; an open Work item can also legitimately have no active Run |
| External operation pending | Preserve identity and owner-defined wait; consult the existing operation after a wake |
| External response lost | Unknown effect is not proof of failure; reconcile before a potentially duplicate action |
| New useful information | Reconsider eligibility under current authority, including negative evidence |
| Same information redelivered | Preserve receipt and debit; no extra model turn merely because delivery is new |
| Budget or deadline reached | Preserve unresolved work and actual effect disposition; no synthetic success |
| User stop or scope change | Apply the owning lifetime and authority policy before any successor dispatch |

Compare where an outstanding continuation obligation lives when an execution
has ended. Keeping it in an admitted durable Run is plausible while that Run
remains valid. A Work item left open after Run settlement may instead need
ordinary authorized placement and a successor Run; Work cannot rely on a
terminated Run to wake itself. A third alternative is explicit operator-driven
continuation for a bounded profile. The choice depends on the promised lifetime,
assignment, occupancy, workspace custody, handoff and current grants. Do not
reuse an old runtime session for another Run, release occupancy merely because
an agent waits, or assume that all open Work requires an active Run. OD-005,
OD-006, OD-026 and OD-033 retain their respective questions.

The [Temporal task documentation](https://docs.temporal.io/tasks) describes
event-driven durable workflow progress and replay of recorded results. Its
[message semantics](https://docs.temporal.io/encyclopedia/workflow-message-passing)
distinguish accepting asynchronous input from a tracked update. This supports
wake-and-reconcile without a continuous model loop. It does not make an
external side effect exactly once or establish Work completion. The
[LangGraph persistence documentation](https://docs.langchain.com/oss/javascript/langgraph/persistence)
distinguishes thread checkpoints from shared application data; its
[error-handling example](https://docs.langchain.com/oss/javascript/langgraph/thinking-in-langgraph)
also shows the need to account for work repeated on resume. Neither framework
defines our semantic ownership.

Compare native long-turn execution as a control against rules and model-assisted
continuation, using the same task, model, tools and authorization. Avoid a new
model call for every tool event, progress message or timeout. Investigate the
minimum observable progress witness with existing owners: actual new relevant
evidence or settled operation, not text length, changed timestamps or number of
commits. A long running legitimate operation must not be classified as stuck
solely from elapsed time. When no useful action is eligible, persist a reason
and wake condition or explicit hold using the owning process. Test independent
authorized steps while one dependency waits under OD-026; this does not imply
that a waiting Agent becomes available for unrelated assignments.

Measure control correctness under replay, stop and restart separately from
semantic task success. Include wall-clock time, active model time, unnecessary
wakes, outstanding eligible work age, external wait time, human decisions
actually needed, and useful completed outcomes per budget. Do not minimize
human involvement by ignoring required approvals. Do not optimize the number
of completed Runs instead of the quality of completed Work.

### Ongoing responsibility: occurrence is not a business obligation

Agno's [routine documentation](https://docs.agno.com/features/sources-and-routines)
describes trusted-source selection, limits on open tasks and initial human
acceptance. Its [task documentation](https://docs.agno.com/features/products-projects-and-tasks)
allows more than one execution for an individual task. Useful product ideas,
but neither the schedule nor a global periodic supervisor defines the required
semantics. [Temporal Schedules](https://docs.temporal.io/develop/typescript/workflows/schedules)
provide delivery and overlap mechanisms; a workflow's open state is not the
same as a Work item's open state.

Compare two independent questions before naming an aggregate:

- Does an observation identify a new business obligation or updated evidence
  about existing Work? A notification ID identifies delivery, not necessarily
  the underlying issue. Repeated observations of one unresolved issue differ
  from a newly introduced regression after its verified resolution. An explicit
  reopen or follow-up must enter the owning Work command, not silently mutate
  a completed item.
- Does a standing responsibility require its own identity, revision, lifetime,
  authorized sources and independently enforced limits? A narrow scheduled
  rule may need only existing-owner policy. A durable obligation across many
  independent tasks may justify a domain object, but only once invariants and
  ownership are demonstrated. External origins remain possible without
  becoming internal lifecycle authorities.

For a concrete comparison, use documentation maintenance after a release:
an event and a scheduled observation discover the same stale guide, the source
temporarily becomes unavailable, a new release changes the guide again, and
the responsibility is disabled while admission is pending. Determine the
correlation of occurrences and Work, source coverage, the selected overlap
outcome, acting authority, and the disposition of already accepted obligations.
A cursor recording successful delivery alone must not erase an unresolved
admission. Disabling future intake is distinct from cancelling accepted Work
or revoking an action grant. The relevant owner decides each case.

Compare event-driven wake, scheduled review and reconciliation for missed
observations. Use existing engine and source owner contracts; no fixed
frequency or unconditional model invocation is selected. Reserve capacity
for existing admitted work and safety controls rather than maximizing new
task creation. A proposed task backlog and discovery budget are different
from Agent occupancy or Runtime capacity. No standing instruction grants
permissions across Project scopes.

### Decision sequence and falsification plan

Separate the research into small comparisons. First use the existing Task
Verification evidence and a deterministic control trace with supplied
assessment results; do not call it a semantic pilot. Second compare the
continuation policies on identical, recorded external outcomes, including a
crash between effect acceptance and acknowledgement and a late result after
stop. Third compare actual model strategies with independently assessed
outcomes only after a qualified environment and current permission, budget
and evidence handling are established. The fourth comparison adds one bounded
source and recurring obligation after the existing-work path is established.

For every comparison freeze the inputs, selected profile and decision rule
before inspecting results, retain negative outcomes and specify what finding
would reject the proposal. Different implementations may satisfy the same
invariant. No mandatory planner/evaluator loop, additional bounded context,
new package, transport, or state machine is accepted by this research.
The narrower initial experiment should justify any later expansion in scope.

The existing planning ranges above apply only over qualified dependencies.
These additional cases refine the acceptance evidence, not an additive
production estimate. No live provider or Orchestrator experiment was executed
for this follow-up; the five broader implementation gates remain in review.