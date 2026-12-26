---
id: research.studies.always-on-agents-open-questions-2026-12-05
type: study
status: active
owner: research/maintainers
summary: Advisory research questions for durable agent continuity, independent memory SDK design and existing product-owner implementation routes; no new architecture selection.
---

# Always-on Agents Open Questions 2026-12-05

## Scope and status

**Automated AI-assisted research — advisory questions for critical owner review.**
Recorded on 2026-12-05 at the owner's request so that relevant questions are
available during implementation. This note does not select an architecture,
establish a product defect, assign implementation, or add a release gate.

The review compared Anthropic's [Building always-on agents][article] with the
inspected Agent Teams documentation, source and test definitions. No product
deployment, joined end-to-end scenario or load test was executed by this review.
Documentation checks for this note are not product qualification evidence.

**Owner direction for memory:** develop a separate, universal, independently
reusable memory SDK/library. Its name, repository, API, engine, authoritative
storage, deployment topology and consumer contracts remain open. A reusable
library need not be an Orchestrator-specific service or depend on Agent Runtime.
The [existing memory study](agent-memory-multi-agent-architecture-2026-11-30.md)
retains alternatives and dated evidence; its candidates are not adopted products.

## Evidence and counterevidence

The article presents an event inbox, timers, memory, permissions and an outbox as
useful primitives. It emphasizes waking an agent for bounded work instead of
keeping inference continuously active. Its persistence, deduplication, scoped
access and notification-pacing ideas are useful discussion prompts. However,
the article is a vendor-authored design overview, not a complete distributed
systems specification or evidence that a particular deployment is correct.
It does not settle Agent Teams' owner boundaries or qualification needs.

Existing coverage matters when revisiting the questions:

- The Orchestrator's [eventing contract][eventing] already specifies transactional
  outbox/inbox boundaries, stable subscription identity and acknowledgement after
  durable handling. A broker's delivery semantics alone do not establish the
  outcome of a remote effect.
- The [Runtime boundary][runtime-boundary] already separates product Run and
  continuation authority from Runtime session and execution authority. Reusing
  those owners is the starting point, rather than inventing another coordinator.
- [ADR-0116][temporal] selects native Temporal for the fully local workflow route.
  Its component restart/timer evidence explicitly does not qualify the complete
  product. This note does not reopen the engine selection.
- Runtime's [readiness record][runtime-readiness] distinguishes a qualified
  implementation route from deployment qualification. [ADR-0091][interactive]
  restricts stale callbacks, and [ADR-0104][context-application] accepts a bounded
  context-application design; neither should be replaced by an assumed ability
  to resume an old permission callback after restart.
- Triggered work, working memory, side-effect safety, usage and communication
  already have open owner records. An open question here is not evidence that
  its subject was overlooked or that every associated mechanism is absent.

These statements describe the pinned snapshots below. During assigned work,
check the current owner record before treating a dated question as still open.

## Questions to revisit

### Triggered work: what is one occurrence?

**Current route:** Orchestrator [OD-049][triggers] and its identity/budget links.
How should repeated delivery, schedule edits, missed runs after offline periods,
overlap and coalescing map to a durable Work identity? Which time-zone and
catch-up policy is appropriate for each trigger? When should current authority
be rechecked? Which sources can be verified without asking a model to interpret
every inbound event? Useful later evidence could compare duplicate delivery and
offline recovery with the expected occurrence count and resulting Work state.

### Recovery: what makes accepted work progress again?

**Current route:** Orchestrator [OD-013][partial-failure], the eventing contract,
and Runtime's existing [S2/S4 program routes][runtime-program]. How will the
selected composition distinguish acceptance before dispatch from an effect
whose outcome is unknown after a Host loss? Which existing owner can establish
non-delivery, observe the original operation, or authorize the next step?
Can recovery make progress without changing the operation identity or treating
a timeout as proof that nothing happened? Possible future observations include
restart at those distinct boundaries and an upgrade while work remains pending.

### Deferred approval: what survives a long pause?

**Current route:** Orchestrator [OD-032][effect-safety] and
[OD-026][communication], with Runtime ADR-0091/ADR-0104 as constraints.
How should a product-owned pending decision be associated with the exact action,
inputs, versions, scope and expiry when the user replies after restart? What
changes require renewed consent, and how are revocation or a duplicate reply
handled? What evidence would show that the continuation revalidates authority
without reviving an obsolete Runtime/provider callback? Keeping a checkpoint
and keeping an authorized product decision are different responsibilities.

### Universal memory library: which mechanisms are reusable?

**Current route:** the existing memory study and Orchestrator
[OD-053][working-memory]. Which memory mechanisms belong in the independent
library, and which policies remain with each consumer? Can a second application
use it without importing Agent Teams Work, organization topology, Runtime or
notification concepts? Which capabilities should be optional? How should a
consumer express scope, trust, source access and lifecycle without a library
silently deciding its product policy? A small second-consumer exercise could
reveal accidental coupling before committing to an API or implementation.

### Memory continuity: what should be retained, refreshed or forgotten?

**Current route:** OD-053, accepted [ADR-0073][context-lifecycle]
(which resolved OD-028), [OD-029][retention] and the existing memory study.
Preserve the accepted Agent Context boundary. How should authoritative task
progress, curated instructions, conversation history and agent-written notes
be distinguished? When are source pointers sufficient, and when is an authorized
snapshot needed for offline work? How will provenance, conflicting evidence,
source revisions, changed access and erasure affect retrieval and compaction?
Could a delayed save or consolidation restore information that was deleted or
superseded? Potential later probes include a changed source, revoked access and
deletion while a background write is pending; no memory engine is selected here.

### Results and notifications: what remains discoverable?

**Current route:** OD-026 and the eventing contract. What durable result can a
user retrieve independently of a notification attempt or device connectivity?
How are missing acknowledgements, repeated delivery and unavailable channels
represented? Which messages should be delayed, combined or omitted, and how
would we assess whether the policy is useful? Preserve the existing distinction
between Human Notification and Agent Attention. A later scenario could disable
a channel, restore it, and compare the visible result with the delivery history.

### Bounded consumption: what limits work that creates more work?

**Current route:** [OD-024][usage], OD-026 and Runtime's existing ordinary
execution and capacity routes. Which owners account for pending work, retries,
uncertain provider usage, fan-out and agent-to-agent feedback? How are limits
propagated without counting the same operation twice? What happens to cancellation,
reconciliation and cleanup when the ordinary work budget or provider capacity
is exhausted? A bounded later experiment could compare useful progress and
recovery under a feedback loop; this question is not a new scheduling authority.

### Minimum useful deployment: what does one agent actually cost?

**Current route:** [OD-021][local-supervisor], [OD-039][qualification],
[deployment profiles][deployment] and accepted ADR-0116. What are the selected
composition's idle resource use, wake latency, restart behavior and operational
burden during offline use, suspend/resume and upgrades? Which responsibilities
can share a process under existing boundaries, and which require separation?
Measure the complete useful scenario when that deployment is assigned; counting
logical roles or parked identities does not answer its operating cost or active
capacity. The Temporal choice remains accepted.

### Joined evidence: what would justify a whole-product claim?

**Current route:** existing Orchestrator and Runtime acceptance/qualification
records. Which first assigned scenario can demonstrate trigger, Work admission,
Runtime execution, persisted progress, a later user decision where applicable,
and retrievable completion across a selected restart? Which stages have only
component evidence, and which actually participated in the composition? What
failure observation would most clearly discriminate the remaining alternatives?
Use the relevant existing acceptance route; this question creates no global
test campaign, fleet prerequisite or separate qualification program.

## Outcome distinctions — 2026-12-06

### Recovery: terminated child is not a successful result (E4/E5; OD-013/033)

**Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** Disposition: already covered/prove the owner-local outcome boundary; compensation policy remains open. P0 before offering a truthful joined outcome.

- **Reported:** [Dapr #11222](https://github.com/dapr/dapr/issues/11222) describes a Go parent observing nil error when a child is terminated, with an empty result and possible skipped compensation. The report is for edge, not a qualified production incident. No issue comments were returned.
- **Source inspected:** Dapr master [parentNotification at 860dad446d9d307facdbb0e85151834895d91954](https://github.com/dapr/dapr/blob/860dad446d9d307facdbb0e85151834895d91954/pkg/actors/targets/workflow/orchestrator/notify.go#L136-L179) emits a failed event for non-completed status but forwards possibly nil failure details. Its [go.mod](https://github.com/dapr/dapr/blob/860dad446d9d307facdbb0e85151834895d91954/go.mod) pins durabletask-go 8481bb769900; [onChildWorkflowFailed](https://github.com/dapr/durabletask-go/blob/8481bb769900b1dd6d43443c4481da7f4e255dd2/task/orchestrator.go#L1006-L1018) forwards the details and [completionError/fail](https://github.com/dapr/durabletask-go/blob/8481bb769900b1dd6d43443c4481da7f4e255dd2/task/task.go#L90-L118) checks non-nil details or cancellation, otherwise returns nil. The event kind can therefore be lost at the abstraction boundary.
- **Fix/tests inspected:** open [Dapr #11246](https://github.com/dapr/dapr/pull/11246/files) head [983bca213615ff402cf62fe92e71b0eeb8b92527](https://github.com/dapr/dapr/tree/983bca213615ff402cf62fe92e71b0eeb8b92527), both files: synthesize details for non-completed child, distinguish termination, preserve explicit details and successful results. Four notifier-level tests cover these cases. They do not execute a parent saga; no shipped fix, independent execution, or verified downstream compensation behavior established.

Diagnosis critique: successful parent completion is sometimes legitimate under an explicit partial-success policy. The defect is losing the child's actual disposition before that policy can act, not allowing the parent to continue. A present failure detail is not proof of physical cleanup; a nil result can also be a legitimate success. Do not infer a product bug or mandate compensation for every termination.

Necessity critique and alternatives (U/N/C, ordinal scoped judgment, not measured): retain explicit owner outcome and apply existing policy (9/9/3: strong semantic fit, independent receipt/cleanup evidence, bounded mapping/tests); normalize non-success to one typed engine error before applying policy (7/7/2: simple but risks losing termination/unknown distinctions if the original disposition is discarded). Reuse accepted [ADR-0116](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/decisions/0116-native-temporal-for-fully-local-durable-workflows.md) and open [OD-013](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-013-partial-failure-and-compensation.md#remaining-product-decisions), [OD-033](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-033-ooda-convergence-and-context-activation.md#cancelling-delegated-remote-work-2026-12-04). Actual [Orchestrator #137 OD-033 patch](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/137/files) at 5a94df3501249d2b4ddcc608d70ec2d838a4325a distinguishes unconfirmed remote cancellation from stop; it does not prove child completion mapping. No engine change or new aggregate. Late change would affect public terminal vocabulary, compensation receipts and historical audit.

Smallest falsifier, when the supported child/delegation profile and owner policy are selected: one child ends terminated without diagnostic payload; another succeeds with an empty payload. Lose the first terminal notification acknowledgement and restart/replay. The parent observes each original typed outcome; the terminated child is not counted as success, the empty success is not counted as failure, and only the selected policy determines parent continuation/compensation. Where a compensating action is required, its logical identity remains stable and effects follow OD-032. Preserve separately any unconfirmed physical stop. Unknown: actual Agent Teams adapter and selected policy qualification.

### Triggered work: deliberate non-admission is not execution failure (E4/E5/D4; OD-049)

**Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** Disposition: already covered/prove. P1 before freezing occurrence/Run status and public monitoring semantics.

- **Reported:** [OpenClaw #213794](https://github.com/openclaw/openclaw/issues/213794) reports 113 of 195 non-succeeded cron rows on one installation were active-hours skips, not actual execution failures (2026.12.3). These are reporter counts, not a representative reliability statistic. The UI reconstructed the more accurate detail. The earlier #136996 and adjacent notification fixes are context, not evidence of a repair of this ledger.
- **Source inspected:** [v2026.12.3 c690870c055d6fa0c7b421b5e95ed207b2f79704](https://github.com/openclaw/openclaw/blob/c690870c055d6fa0c7b421b5e95ed207b2f79704/src/cron/run-history-detail.ts#L260-L276) deliberately retains the existing row status vocabulary and maps non-ok status to failed except error entries recognized as timeouts. Tagged finalization lacks the new skip guard.
- **Fix/tests inspected:** merged [#213882](https://github.com/openclaw/openclaw/pull/213882/files) head 6598f9aba8314dae66c43c3d6ebb8afbc04078b5, merge [d9f7310e1e1bc2b8be476a82ae092bf9b27a1558](https://github.com/openclaw/openclaw/commit/d9f7310e1e1bc2b8be476a82ae092bf9b27a1558). All three patches read. Current [finalization](https://github.com/openclaw/openclaw/blob/b62bb99f6fbe3505d2dfd39b271cdb566fc40829/src/cron/store/run-finalization.worker.ts#L214-L228) omits history only for unattended recurring active-hours skips with no execution, trigger evaluation or delivery evidence. The changed service test checks skipped status, advancement, absent history and active receipt/running marker, and later successful execution; explicit manual history is retained by the guard and documentation. The PR reports isolated Gateway comparisons; we did not run them. No first fixed release established.

Diagnosis critique: not all skips should be invisible or counted the same. This is a monitoring truth problem, not evidence of lost execution or an outage. Upstream deliberately preserves its shipped schema, existing rows, and the job's last status. It is a useful counterexample to assuming the only fix is expanding a Run enum.

Necessity critique and alternatives (U/N/C): retain the existing occurrence disposition owner and count execution failures from actual execution outcomes (9/9/3: fits current constraints and avoids coupling audit to presentation); omit no-work skips from execution history as upstream does, with an independent occurrence record when required (8/8/2: narrow projection, correct only if audit/recovery remains available); add a universal skipped Run status (5/6/5: creates schema/API compatibility cost where no Run ever existed). [OD-049](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-049-trigger-originated-work.md#constraints) explicitly requires disposition or recovery obligation with cursor advance, distinguishes refusal before Work from admitted Work, and records budget skips. OD-049 is open; do not choose an exact enum or retention policy here. Late change could affect occurrence identity, historical metrics and customer-facing SDKs.

Smallest falsifier, for a selected schedule/overlap profile: outside allowed hours or with another selected skip condition, advance a scheduled occurrence without Work/Run admission; separately admit a real execution that fails, and issue an explicit manual attempt according to its policy. After restart, query occurrence and execution history: the first is recoverably accounted for under OD-049, no fabricated execution failure, the actual failure remains visible, and the manual attempt retains its own actual disposition. Repeat delivery of the skip cannot mint work. UI may omit expected skips from execution activity without erasing required occurrence truth. No new ledger, status engine or product gate proposed.

## Implications and limits

Revisit the applicable question when its owning feature or deployment is being
designed or implemented. First inspect the current code and accepted decisions;
an existing mechanism may already answer it. If uncertainty remains, record the
alternatives and the smallest useful observation in that owner's existing
record. Preserve counterevidence, exact versions and the distinction between an
inspected test and an executed scenario. A new architectural decision belongs
with the product owner, after evidence and discussion.

These are reminders, not an ordered backlog or a claim that every topic must be
resolved before useful delivery. No comparative score, critical defect verdict,
new service, memory package, dependency change or implementation is established
by this note. The article is an input to critical review, not an acceptance
checklist for Agent Teams.

## Proactive execution research follow-through — 2026-12-13

**Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.**

**Current checkpoint:** shared research now compares native goal/outcome loops,
durable continuation, task assessment and optional standing responsibility as
independent choices. This is an evidence route, not a selected implementation
or broad admission. The owner decisions remain in Orchestrator. The Runtime
pause and the Task Verification prospective-pilot limits still apply.

### Findings worth revisiting first

| Finding | Why it matters | Existing owner route |
| --- | --- | --- |
| Native Goals and Outcomes already perform multi-turn continuation; some providers include an artifact grader | Compare the native baseline before building another agent loop or evaluator. | OD-004, OD-027, OD-033 |
| Foreground idle, native workflow end, actual artifact availability and Work completion differ | Avoid false completion, lost pending work and premature release. | ADR-0072, ADR-0101, OD-013 |
| A budget enforced between requests is not necessarily a strict spend bound | Separate provable exposure reservation from threshold, actual usage and late settlement. | OD-024, OD-033, Consumption Governance |
| Frozen replay evidence and fresh action eligibility are different | Revalidate applicable current owner facts before a new effect, without rewriting historical evidence. | OD-032, OD-033 |
| Scheduled occurrence, admitted obligation and native session are distinct | Disabling intake is not cancellation or revocation; missed occurrences need an explicit disposition. | OD-049 |
| Native helpers, product participants and independent graders have different lifecycles | Use ordinary Work only for genuine independent obligations; no mandatory global coordinator or wait-all gate. | ADR-0101, OD-006, OD-027 |

The [new comparative report](../../evidence/imports/proactive-work-2026-12-13/06-native-outcomes-and-custody.md)
records official provider documentation, counterexamples, exact owner routes,
comparison hypotheses and limitations. The disposable
[reservation probe](../../evidence/experiments/proactive-work-2026-12-13/reservation_probe.py)
and [result](../../evidence/experiments/proactive-work-2026-12-13/results.json)
exercise actual SQLite transactions and late settlement, not production
PostgreSQL, provider billing or product E2E.

### Preserved earlier research

The [provenance manifest](../../evidence/imports/proactive-work-2026-12-13/provenance.json)
retains original PR #176 source and each historical research comment exactly
as retrieved. Read the current summary and use these full dated reports for
their specific comparison or negative control, not as new implementation
instructions. [Original baseline](../../evidence/imports/proactive-work-2026-12-13/01-original-study.md),
[follow-up](../../evidence/imports/proactive-work-2026-12-13/02-follow-up.md),
[ownership](../../evidence/imports/proactive-work-2026-12-13/03-a-ownership.md),
[assessment](../../evidence/imports/proactive-work-2026-12-13/03-b-assessment.md),
[qualification plan](../../evidence/imports/proactive-work-2026-12-13/03-c-qualification.md),
[native goals](../../evidence/imports/proactive-work-2026-12-13/04-a-native-goals.md),
[durability](../../evidence/imports/proactive-work-2026-12-13/04-b-durability.md),
[delegation](../../evidence/imports/proactive-work-2026-12-13/05-delegation.md).
Raw historical comments retain the original wording and evidence limitations;
relative links refer to their source context. No new provider execution,
automatic gate or accepted architecture decision follows from their import.

The supplied research archives are available as
[IV control models and results](../../evidence/experiments/proactive-work-2026-12-13/proactive-research-iv.zip)
and [V delegation and judge models](../../evidence/experiments/proactive-work-2026-12-13/proactive-research-v.zip).
The manifest records the retained archive hashes. The scripts and results
match the hashes in the dated research comments. Those checks do not
independently establish the original ZIP packaging or reproduce the trials.

### Next research and stop criteria

1. Compare one qualified native execution/outcome profile against explicit
   existing-owner continuation, on identical authentic requirements and
   comparable budgets. Reject duplicate continuation or unobservable custody.
2. Test actual owning completion, placement, waiting and effect admission
   boundaries. Reject stale result application, lost obligations and duplicate
   uncontrolled effects. Preserve uncertain outcomes.
3. Reuse Hassan's prospective supplied-criteria pilot and independent oracle.
   Compare native grader, deterministic readback and advisory assessment;
   do not add another grader or mandatory gate until qualified.
4. Compare real independent delegation and standing obligations only after
   the finite Work profile is understood. Add no context, package, scheduler
   or provider abstraction merely to make all alternatives look uniform.

Exact production scope, provider pins, thresholds and policies remain open.
Update the owning Orchestrator PR with concise links and evidence questions;
the full research corpus remains here.

## Sources

Inspected on 2026-12-05. GitHub links below pin the evidence snapshots; their
owning repositories' current documentation remains the route for future work.

| Source | Identity and evidence limit |
| --- | --- |
| [Building always-on agents][article] | William Hu, Anthropic, 2026-11-13. Rolling web article; no immutable publication artifact or benchmark was established by this review. |
| [Orchestrator snapshot][orchestrator-snapshot] | `f8dd103d3a7577f2cc428992e8a2767e92a3cf4b`; architecture, accepted/open decisions, source and test definitions inspected. |
| [Runtime snapshot][runtime-snapshot] | `bb17ed693c88440f4891b3eacf6edbc922633b5f`; readiness, accepted decisions, program routes, source and test definitions inspected. |
| [Existing memory research snapshot][memory-snapshot] | `d5b7e958f7ede487300fb1ba370ccf54a5759017`; retains its 2026-11-30 candidate evidence and limits. No candidate was requalified here. |

[article]: https://claude.com/resources/articles/building-always-on-agents
[orchestrator-snapshot]: https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/f8dd103d3a7577f2cc428992e8a2767e92a3cf4b
[runtime-snapshot]: https://github.com/agent-teams-ai/agent-runtime/tree/bb17ed693c88440f4891b3eacf6edbc922633b5f
[memory-snapshot]: https://github.com/agent-teams-ai/engineering-research/blob/d5b7e958f7ede487300fb1ba370ccf54a5759017/docs/studies/agent-memory-multi-agent-architecture-2026-11-30.md
[eventing]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f8dd103d3a7577f2cc428992e8a2767e92a3cf4b/docs/architecture/eventing-and-reliability.md
[runtime-boundary]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f8dd103d3a7577f2cc428992e8a2767e92a3cf4b/docs/architecture/runtime-boundary.md
[temporal]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f8dd103d3a7577f2cc428992e8a2767e92a3cf4b/docs/decisions/0116-native-temporal-for-fully-local-durable-workflows.md
[runtime-readiness]: https://github.com/agent-teams-ai/agent-runtime/blob/bb17ed693c88440f4891b3eacf6edbc922633b5f/docs/architecture/readiness.md
[interactive]: https://github.com/agent-teams-ai/agent-runtime/blob/bb17ed693c88440f4891b3eacf6edbc922633b5f/docs/decisions/0091-interactive-agent-session-synthetic-vertical-slice.md
[context-application]: https://github.com/agent-teams-ai/agent-runtime/blob/bb17ed693c88440f4891b3eacf6edbc922633b5f/docs/decisions/0104-portable-continuation-context-application-design.md
[runtime-program]: https://github.com/agent-teams-ai/agent-runtime/blob/bb17ed693c88440f4891b3eacf6edbc922633b5f/docs/architecture/agent-runtime-architecture-program-plan.md
[triggers]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f8dd103d3a7577f2cc428992e8a2767e92a3cf4b/docs/open-decisions/OD-049-trigger-originated-work.md
[partial-failure]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f8dd103d3a7577f2cc428992e8a2767e92a3cf4b/docs/open-decisions/OD-013-partial-failure-and-compensation.md
[effect-safety]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f8dd103d3a7577f2cc428992e8a2767e92a3cf4b/docs/open-decisions/OD-032-last-mile-side-effect-safety.md
[communication]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f8dd103d3a7577f2cc428992e8a2767e92a3cf4b/docs/open-decisions/OD-026-communication-notification-and-attention.md
[working-memory]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f8dd103d3a7577f2cc428992e8a2767e92a3cf4b/docs/open-decisions/OD-053-agent-working-memory.md
[context-lifecycle]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f8dd103d3a7577f2cc428992e8a2767e92a3cf4b/docs/decisions/0073-separate-agent-context-bounded-context.md
[retention]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f8dd103d3a7577f2cc428992e8a2767e92a3cf4b/docs/open-decisions/OD-029-data-retention-and-erasure-policy.md
[usage]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f8dd103d3a7577f2cc428992e8a2767e92a3cf4b/docs/open-decisions/OD-024-usage-accounting-boundaries-and-exact-quantities.md
[local-supervisor]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f8dd103d3a7577f2cc428992e8a2767e92a3cf4b/docs/open-decisions/OD-021-local-supervisor-lifecycle-and-distribution.md
[qualification]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f8dd103d3a7577f2cc428992e8a2767e92a3cf4b/docs/open-decisions/OD-039-deployment-qualification-attestation.md
[deployment]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f8dd103d3a7577f2cc428992e8a2767e92a3cf4b/docs/architecture/deployment-profiles.md
