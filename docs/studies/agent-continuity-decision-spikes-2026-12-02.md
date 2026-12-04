---
id: research.studies.agent-continuity-decision-spikes-2026-12-02
type: study
status: active
owner: research/maintainers
summary: Executed scoped counterexamples and owner decisions for manual after-turn portable continuation.
---

# Agent Continuity decision spikes 2026-12-02

## Scope and status

The owner delegated bounded technical choices and requested executed spikes for
the first manual after-turn portable A→B continuation: one existing Run,
participant, direct Conversation, Work scope and workspace. The decision date is
2026-12-02 Europe/Kiev; receipts retain actual UTC timestamps beginning on
2026-12-01. Source pins identify the experiment subject, not later `main`.

Read this checkpoint before the longer [maintained collaboration][handoff].
The selected direction preserves product identity, allocates a fresh technical
target, requires an observed completed turn and no unresolved accepted queue,
and applies authorized context separately from the next input. Unknown effects
retain original identities and reconciliation obligations. Production progress
uses the existing Run owner and selected Temporal route.

This is evidence and a decision handoff. Accepted design belongs in owner ADRs;
implementation admission and actual provider qualification remain separate. The
current Orchestrator [sandbox admission][sandbox] and Runtime [interactive
slice][interactive-adr] retain their scope. This change adds no production
implementation, public DTO, service or workflow engine.

### Owner decision records

| Owner record | Accepted design scope | Separate publication and implementation boundary |
| --- | --- | --- |
| [Orchestrator ADR-0119][orchestrator-decision] | Stable product identity, fresh target, separate application and Run-owned recovery through the selected Temporal route. | [Owner PR 119][orchestrator-pr] contains the decision, scoped owner links and its immutable baseline entry; sandbox implementation admission stays unchanged. |
| [Runtime continuation checkpoint (original ADR-0094)][runtime-decision] | Exact technical application identity/binding, current authority, truthful receipt/readback and original-identity reconciliation. | [Current owner PR 271][runtime-pr] carries the ADR-0104 integration and adopted baseline entry; the current API remains unsupported for no-turn application. |

Both records capture the delegated choice. Their live PRs retain publication
gate status; this study does not claim that a published branch is already merged
or that accepted design supplies a callable provider capability. Read the merged
owner state before dependent implementation.

### Inputs and reproduction

| Input | Exact revision or executed cohort |
| --- | --- |
| Runtime | `be8a55df3f5cf177a08fe7e2c5492c957872cbaf` |
| Orchestrator | `88e3d6081055b3d16b0369197729adab2fa2867d` |
| Research baseline | `6554ec9b05074365388fd4afb50df81c32473d2f` |
| Central instructions | `dbc8ff2de49439efe2f63837df01ef7d1710c9d0` |
| Local execution | Node 24.22.3, TypeScript 7.0.2, pg 8.23.0, PostgreSQL 18.4 through embedded-postgres 18.4.0-beta.17 |

The [experiment entrypoint][experiment] provides the frozen development cohort,
Linux x64 command, source hashes and exact receipts. Bounded unchanged source
closures are compiled separately from new fixtures. Every maintained positive
TypeScript file receives strict TS7 checking; the intentional negative consumer
must fail for its exact expected reasons. The scoped CI runs the same entrypoint;
its definition alone is not hosted evidence. Consult the actual run and combined
receipt, not merely a retained successful lane output.

The [first hosted reproduction][hosted-run] passed on attempt 1 for Research head
`0d8434bb5f75cadc0f871bc37399efa4c9a4b0a6` and PR merge revision
`de6fd73535e5bd952e60847aff4fa68872bd2944`. Its logs confirm Node 24.22.1, the
frozen TS7 cohort, both exact product source pins and successful completion of
all three lanes on a clean Ubuntu runner. This is additional experiment evidence
with the same limits. Durable local receipts above remain available independently
of the hosted artifact's retention window.

## Evidence and counterevidence

### Executed results

| Evidence class | Result | Meaning and limit |
| --- | --- | --- |
| Retained Runtime owner/store/composition tests | 49 passed; one guarded real-DB case skipped | Unchanged source regression evidence; the skipped case is not counted as a database pass. |
| New actual Runtime owner/factory boundary tests | Seven passed, including both cancellation orderings | Fresh/restore identity, concurrent admission, uncertainty, stale generation and callback fencing; memory store and provider fixture are synthetic. |
| Unsafe fresh-session retry control | Rejected: two effects versus the one-effect oracle | New session/command identities do not deduplicate the same business effect. This is a caller-policy counterexample, not a Runtime defect. |
| Actual exported type-source consumer | Positive complete-key assertions passed; three TS2339 and one TS2322 negative diagnostics | Inspected API/SPI/manifests have no applyContext; Handoff acceptance remains unknown. Source-closure compilation is not packed-package qualification. |
| Actual Context sandbox validator/read implementation | 12 cases passed | Scoped source-reference validation and authorization before reads; no claim of source authenticity or complete Work coverage. |
| Hypothetical context receiver and literal payload oracle | 16 binding/receipt cases and three representation-fit cases passed | Proposed target/revision/unknown/output/omission semantics; no implemented provider application. |
| Context wrong controls | Five rejected | Consumption-as-application, ignored binding, ignored output, mandatory truncation and text-only occurrence deduplication each fail. |
| Actual Runtime PostgreSQL store | Two real backends produced one CAS winner; committed write with injected lost COMMIT response returned unknown and remained readable | Real SQL mechanism evidence and foreign-tenant exclusion. The persisted unknown record is an explicit fixture; no provider executes in this lane. |
| Separate SQL intent/wake prototype | Two Node workers produced one accepted intent; winner killed after COMMIT before wakeup; a fresh worker recovered original intent/child IDs after graceful DB restart | Durable pending-intent evidence without UI memory; not an implemented Run process, Temporal Activity or production outbox. |
| PostgreSQL prototype wrong control | Dispatch-before-CAS produced two effects despite one accepted intent; one-effect oracle rejected it | A later winning revision cannot undo the losing effect. The receiver is a separate synthetic database transaction. |

The PostgreSQL lane records five observations; an unrelated participant was
admitted after recovery. These heterogeneous checks are not added into one headline count.
Complete [Runtime][runtime-results], [Context][context-results] and
[PostgreSQL][postgres-results] receipts retain their evidence classes.

### Findings that affect the contract

**Admission does not settle effect outcome.** The actual owner can return an
original duplicate admission receipt while delivery remains unknown. Closing the
fixture session does not erase its reconcile-required input; restore still
refuses. Mapping duplicate/closed directly to completed/safe-to-retry would be
wrong. The unsafe control shows the consequence: a new distinct Runtime session
is valid while the caller creates a second synthetic effect.

**Fresh continuation and restore differ.** Fresh open creates another session at
generation 1 without earlier inputs/checkpoint. Compatible explicit restore keeps
the original session ID, advances its generation and uses a private checkpoint.
Old-generation callbacks do not acquire authority. Only fresh portable
continuation is required for this first profile.

**Manifest retrieval is not application.** Existing Context admission can return
authorized scoped references and also permits an absent Work snapshot. Neither
that feature nor Runtime's current submit payload supplies complete Work coverage
or separate no-turn application. The compiler fixes complete inspected method
and input keysets, rather than merely searching for a guessed method name.
SDK consumption cannot prove accepted or technically applied context.

**Application evidence needs exact binding.** The hypothetical receiver checks
serialized payload/digest, target/generation, configuration/tool basis,
source/grant basis and original application identity. Same-text occurrences keep
distinct IDs; the next user input is not carried as already applied history.
Required overflow causes zero receiver calls; optional omission is explicit.
Its byte bound is not a provider token budget. These are contract counterexamples,
not a claim that the missing receiver now exists.

**Committed progress needs owned rediscovery.** The real-store and prototype
lanes separate transaction durability, uncertain acknowledgement and notification.
Restart retains the original unknown record and pending intent. The replacement
worker consumes original child identity; it does not allocate a replacement
business effect. Effectful preparation before winning admission fails the control.

## Implications and limits

### Selected bounded design

| Choice | Reason and owning boundary | Later trigger |
| --- | --- | --- |
| Stable product identities, fresh technical target | Run/Communication preserve product continuity; Runtime owns session incarnation. Same-session rebinding adds lifecycle/feed/checkpoint questions without a first-profile requirement. | Qualified native restore/return or explicit same-session binding contract. |
| Observed completed turn, no unresolved accepted queue/interaction | Run admission and actual AR barrier prevent hidden input retargeting; uncertain predecessors are ineligible. | Separately admitted queue migration or hot-step profile. |
| Separate no-turn context application | Matches the selected owner boundary and keeps receipt semantics honest; inline-only targets are unsupported in this profile. | Explicit owner successor if combined context-plus-next-input becomes necessary. |
| Original identities and no automatic same-effect retry after uncertainty | Negative control reproduced duplication. Semantic effect owner and existing receipts retain current authority, finite validity and receiver deduplication limits. | Actual receiver reconciliation proves retry eligibility; new IDs alone never do. |
| Bounded Run-owned process, commit before dispatch, durable pending wakeup | Reuses application ports, outbox/reconciliation and selected Temporal production adapter. SQL prototype proves only its own mechanism. | Exact production role/transport and workflow admission evidence. |
| Exact predecessor/observation binding | UI idle, interrupt ACK, old readiness and logical closure do not prove containment, current authority or successor completion. | Existing ADR-0079 disposition and applicable lifecycle/receiver qualification. |

These choices are recorded under owner delegation in the owner ADRs linked above.
Research does not adopt them. OD-004/005/006
remain open for their broader questions; full Work/Context models, last-mile
authority and module foundation admission remain distinct.

Keep the implementation to existing owner commands, feature-owned process state
and references, narrow Runtime capability evolution and existing worker roles.
No continuity-wide DTO, generic state-machine language, second provider SPI,
retry coordinator, native journal, per-agent service or speculative session graph
is justified. Reuse a seam with zero new production code when it already meets
the actual invariant.

The separate-application choice fits the selected contract, but real provider
feasibility is not established. A combined context-plus-next-input envelope may
be useful for an inline-only provider; it changes the promise and receipt model
and requires a scoped owner decision. Same-session provider rebinding is also a
possible future design, with additional identity/late-event/recovery costs.
Owner records carry conditional estimates and ordinal judgments; no production
date or total implementation estimate follows from this experiment.

### Primary-source cross-check

[PostgreSQL 18][pg-isolation] documents UPDATE predicate re-evaluation after a
competing transaction commits, supporting narrow expected-revision CAS. It does
not establish arbitrary multi-aggregate invariants at Read Committed.
[AWS outbox guidance][outbox] separates committed domain/outbox state from
delivery and still requires duplicate handling. Our inference is to reuse the
owned mechanism, not add a recovery service. [Temporal][temporal-activities]
documents Activity timeout/retry after lost work; retry policy alone cannot prove
that an external effect did not occur. Product identities and receiver evidence
must survive retries. No Temporal process ran in this experiment.

### Review corrections and next acceptance

Independent review checked source hashes, independent literal oracles, control
failures and evidence labels. It refined the manifest claim to scoped
source-reference validation, rejected prerelease compiler identities and found
fixture cleanup gaps. The corrected PostgreSQL fixture retains every start
attempt, joins killed workers and native client end events, registers idle pool
errors and stops its owned instance before deleting its directory. The corrected
lane was rerun; successful completion includes cleanup.

Next dependent implementation must supply actual no-turn application or
explicitly revise that owner promise; admit the narrow Run/Context extension;
implement selected worker/Temporal placement and original-command recovery; and
qualify the assembled A→B path with actual supported adapters. Observe exact
predecessor cutoff, stable product identity, separate next input and current
authority at dispatch. Missing application evidence and unknown effects remain
visible, without invented success or automatic replay.

Still unqualified: packed public consumption, provider SDK/tokenizer and no-turn
receiver, native return, tool-approval transport, deployed roles, Temporal
integration, database crash/power-loss and sustained load. Database restart was
graceful; the worker kill was forced. No real provider credential or user project
was used. Existing independently assigned LMU work remains separately owned.

## Sources

- [Experiment and reproduction][experiment], with exact commands, hashes,
  independent expectations, counterexamples and combined receipt.
- [Maintained handoff][handoff], preserving prior source dates and acceptance
  cards; linking it does not refresh its historical observations.
- Pinned [Runtime API][runtime-api], [store][runtime-store], [Orchestrator Runtime
  boundary][runtime-boundary] and [Temporal owner decision][temporal-owner].
- PostgreSQL 18, AWS outbox and Temporal primary documentation above, retrieved
  2026-12-02 Europe/Kiev; documented mechanisms are not executed results.

[experiment]: ../../evidence/experiments/continuity-contract-2026-12-02/README.md
[runtime-results]: ../../evidence/experiments/continuity-contract-2026-12-02/runtime/results/execution.json
[context-results]: ../../evidence/experiments/continuity-contract-2026-12-02/context/results.json
[postgres-results]: ../../evidence/experiments/continuity-contract-2026-12-02/postgres/results.json
[handoff]: agent-runtime-industry-architecture-research.md#agent-start-here
[sandbox]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/88e3d6081055b3d16b0369197729adab2fa2867d/docs/decisions/0103-first-sandbox-runtime-migration-slice-admission.md
[interactive-adr]: https://github.com/agent-teams-ai/agent-runtime/blob/be8a55df3f5cf177a08fe7e2c5492c957872cbaf/docs/decisions/0091-interactive-agent-session-synthetic-vertical-slice.md
[runtime-api]: https://github.com/agent-teams-ai/agent-runtime/blob/be8a55df3f5cf177a08fe7e2c5492c957872cbaf/packages/contexts/agent-execution/src/features/interactive-agent-session/contracts/interactive-session.ts
[runtime-store]: https://github.com/agent-teams-ai/agent-runtime/blob/be8a55df3f5cf177a08fe7e2c5492c957872cbaf/packages/contexts/agent-execution/src/features/interactive-agent-session/adapters/outbound/postgres-session-store.ts
[runtime-boundary]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/88e3d6081055b3d16b0369197729adab2fa2867d/docs/architecture/runtime-boundary.md#readiness-and-context-application
[temporal-owner]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/88e3d6081055b3d16b0369197729adab2fa2867d/docs/decisions/0116-native-temporal-for-fully-local-durable-workflows.md
[pg-isolation]: https://www.postgresql.org/docs/18/transaction-iso.html#XACT-READ-COMMITTED
[outbox]: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html
[temporal-activities]: https://docs.temporal.io/activity-execution
[orchestrator-decision]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e861059cf46eeb260c4f7ca8b9ab1ea8fa12c9c8/docs/decisions/0119-manual-after-turn-portable-continuation-design.md
[runtime-decision]: https://github.com/agent-teams-ai/agent-runtime/blob/4ed3efa6ac64d3de8ac7d1a03f491fdae5e705c4/docs/decisions/0094-portable-continuation-context-application-design.md
[orchestrator-pr]: https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/119
[runtime-pr]: https://github.com/agent-teams-ai/agent-runtime/pull/271
[hosted-run]: https://github.com/agent-teams-ai/engineering-research/actions/runs/46766084244
