# Documentation publication and final verification — 2026-11-29

The four reviewed architecture/documentation changes are merged into their
owning repositories. The owner authorized one PR per repository after the
earlier direct-main refusals. All 15 changed files were fetched from both their
reviewed source commits and actual merge commits; their UTF-8 contents and Git
blob identities match exactly. The complete merge trees, sole parents, final
authorship and complete commit messages were independently read back.

This record closes the documentation publication work. It does **not** describe
the entire CI fleet as green: the three products' separate managed Docs
authorization workflows still fail in the existing B304 controller before
consumer qualification. Native consumer validation and that central trust
boundary have different outcomes, recorded below. The new planned product
behaviors, production deployment and decade-scale capacity remain unqualified.

The [structured receipt](publication.json) binds the identities, observed jobs,
exact source excerpts, review state and remaining limitations. The
[earlier checkpoint](follow-up.md) and its failed local attempts remain intact.
Human dates use Europe/Kyiv; machine timestamps retain UTC.

## Published changes

| Owner | Completed PR | Actual main merge | Accepted documentation scope |
| --- | --- | --- | --- |
| Organization | [#487](https://github.com/agent-teams-ai/.github/pull/487) | [f656228](https://github.com/agent-teams-ai/.github/commit/f6562287041042bd347f8b6cd1356416d05726a7) | Agent entry route, evolution evidence and common quality guidance |
| Orchestrator | [#116](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/116) | [88e3d60](https://github.com/agent-teams-ai/agent-teams-orchestrator/commit/88e3d6081055b3d16b0369197729adab2fa2867d) | Existing archive/retention, settings, public-error, security and feedback plans |
| Platform | [#68](https://github.com/agent-teams-ai/agent-teams-platform/pull/68) | [7b3b271](https://github.com/agent-teams-ai/agent-teams-platform/commit/7b3b271ed33c6c477470d4358797af64fd1e4a57) | Project outcomes/portable records and effective deployment settings |
| Runtime | [#268](https://github.com/agent-teams-ai/agent-runtime/pull/268) | [be8a55d](https://github.com/agent-teams-ai/agent-runtime/commit/be8a55df3f5cf177a08fe7e2c5492c957872cbaf) | Mutable v3 configuration, recovery/readback and measured feedback plans |

The scope is the six findings and existing-owner mapping in the
[architecture study](../../../docs/studies/decade-scale-architecture-follow-through-2026-11-28.md).
No implementation, dependency, frozen ADR, schema, controller pin, admission
authority or protection rule changed in these four commits. Open product choices
retain their existing status. In particular, an archive is not imported
execution authority, observed configuration is not verified-applied
configuration, and ordinary Runtime S1–S5 is not a C0–C3 capacity claim.

The earlier documentation PRs
[#93](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/93),
[#104](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/104) and
[#115](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/115)
remain merged, as recorded in the prior checkpoint. A fresh open-PR inventory
retains eight Orchestrator, one Platform and ten Runtime implementation,
dependency or CI PRs. This publication does not approve or take over those
changes. The mixed active Orchestrator #111 remains the owner of its tooling
migration; its previously selected IAM planning was already delivered through
the narrow #115 change.

## Actual native validation after merge

### Organization

Both actual-main jobs ran the full `pnpm check` and passed:
[CI on Node 26](https://github.com/agent-teams-ai/.github/actions/runs/46206880908)
and [Node 24 compatibility](https://github.com/agent-teams-ai/.github/actions/runs/46206880912).
Before merge, all six current required contexts succeeded for the exact reviewed
head: check, identity, admission evidence, trusted validation, admission-authority
evolution and runtime-admission-source-successor-v4. Both v4 runs completed,
including the later [edited-event run](https://github.com/agent-teams-ai/.github/actions/runs/46205956372).
The final three-file tree also preserves all six unrelated upstream admission
changes incorporated by the earlier central refresh.

### Orchestrator

Actual-main [Architecture](https://github.com/agent-teams-ai/agent-teams-orchestrator/actions/runs/46206647221)
and [Documentation](https://github.com/agent-teams-ai/agent-teams-orchestrator/actions/runs/46206647277)
passed. All five consumer-native jobs succeeded: Node 26, Node 24, documentation,
Windows Local Host Control and macOS Local Host Control.

The Node 26 and Node 24 logs each execute and pass both PostgreSQL E2E scenarios:
immutable manifests surviving restart while preserving forced RLS/current
authorization, and transactions/migrations surviving termination of their
checked-out backend. Each Agent Context lane reports nine passes with no skips.
These are executed existing scenarios, not inferred from compilation or
substituted with the earlier base's results.

Native documentation validation covers the 248-document catalog, LikeC4, prose,
spelling and lint. Linux/macOS documentation tests report 41 passes and one
platform-specific skip; Windows reports 34 passes and eight platform-specific
skips. Local Host Control reports 42/42 on each OS, security documentation tests
25/25, and skill tests 4/4. The strict base-relative documentation-impact gate
passed on the PR; that PR-only step does not run on a main push.

### Platform

The actual-main [Architecture run](https://github.com/agent-teams-ai/agent-teams-platform/actions/runs/46206568410)
passed the literal full `pnpm check` on Node 24.21.0 and Node 26.11.1.
Both command logs include `pnpm docs:protocol:check`: complete 42-document
catalog/adoption validation, 47 Markdown files with zero issues, and the native
deployment, review, domain and adoption checks. This newly executed aggregate
supersedes the earlier local limitation that only its components had been run.

[Node 26 focused/strict-install checks](https://github.com/agent-teams-ai/agent-teams-platform/actions/runs/46206568433)
and [CodeQL for Actions and JavaScript/TypeScript](https://github.com/agent-teams-ai/agent-teams-platform/actions/runs/46206568295)
also passed. Existing managed-policy metadata still reports
`node26Qualification=NOT_QUALIFIED`; passing these native jobs does not adopt
a different fleet profile.

### Runtime

Actual-main [CI](https://github.com/agent-teams-ai/agent-runtime/actions/runs/46207004468)
completed all 24 jobs: 23 succeeded and the PR-only Foundation alternative was
intentionally skipped. The required check, PostgreSQL durability and macOS
aggregates passed, including the full main Foundation fixture/remainder route
and actual product shards.
[Node default/compatibility](https://github.com/agent-teams-ai/agent-runtime/actions/runs/46207004408)
also passed both Node 26.11.1 and Node 24.21.0 jobs.

The [actual-main Docs job](https://github.com/agent-teams-ai/agent-runtime/actions/runs/46207004468/job/141171891667)
executed the unchanged original command with concurrency two and both reporters.
All five portable cases passed, including index, with zero failures,
cancellations, skips or todos. Its fresh run ID is
`dddcb985-7176-45b9-939f-183f0d8a407b`; five distinct process IDs and scopes
all report successful cleanup. The [complete main log](runtime-main-hosted-docs.log)
also confirms the 112-document catalog/adoption check, governance 5/5,
strict TypeScript 7.0.2 check and serial qualification 30/30.
This is execution on the actual merge commit, in addition to the PR evidence.

The [candidate-head Docs job](https://github.com/agent-teams-ai/agent-runtime/actions/runs/46205944588/job/141168540138)
had already passed the original five portable cases against the changed docs
tree: ADR, architecture, evidence, index and qualification-plan. The retained
[full hosted PR log](runtime-pr-hosted-docs.log) reports five passes, no
failures/cancellations/skips/todos, five distinct process IDs and disposable
scopes, one fresh run ID and `cleaned: true` for every scope. It explicitly
states that all regressions executed and no historical pass was reused.
Catalog/adoption validation for 112 documents, governance 5/5, the strict
TypeScript 7.0.2 documentation check and serial qualification 30/30 also passed
in that job.

These actual candidate/main runs resolve the earlier missing positive
candidate evidence. They do not identify the cause of the local worker
SIGKILLs or recover the discarded child result from the earlier 4/5 run.
Those failures and the focused diagnostic remain recorded unchanged.

## Managed Docs admission remains failed

| Product | Actual-main workflow | Observed result |
| --- | --- | --- |
| Orchestrator | [46206647550](https://github.com/agent-teams-ai/agent-teams-orchestrator/actions/runs/46206647550) | Trusted authorization failed; structural skipped; qualification and aggregate failed prerequisites |
| Platform | [46206568625](https://github.com/agent-teams-ai/agent-teams-platform/actions/runs/46206568625) | Same central policy rejection before consumer execution |
| Runtime | [46207004656](https://github.com/agent-teams-ai/agent-runtime/actions/runs/46207004656) | Same central policy rejection before consumer execution |

The immutable controller is
`b30455e32cf5d54ade6d8301637701347e4ce57c`.
Its policy schema rejects six constants under `/repositories/4`, which is
Orchestrator's row: desired cohort generation and the profile, cohort,
managed-state, receipt and evidence-class coordinates. The
[inspected current policy](https://github.com/agent-teams-ai/.github/blob/57e3f5b91a9a0699b50d3553009b13112e0b1823/governance/docs-protocol-policy-v2.json)
declares a generation-3 rollout intent while the observed consumer remains
generation 2. This is a global reader/data compatibility failure and predates
these documentation changes.

A policy-only reversal is not an effective repair. The
[frozen verifier](https://github.com/agent-teams-ai/.github/blob/b30455e32cf5d54ade6d8301637701347e4ce57c/scripts/verify-docs-consumer-gate.mjs)
validates the whole policy, then the whole current registry, before selecting
the consumer. Its [registry schema](https://github.com/agent-teams-ai/.github/blob/b30455e32cf5d54ade6d8301637701347e4ce57c/governance/docs-qualified-cohorts.schema.json)
supports generations 1/2, while current history already contains generation-3
records. Removing those records would violate
[append-only enforcement](https://github.com/agent-teams-ai/.github/blob/57e3f5b91a9a0699b50d3553009b13112e0b1823/scripts/docs-cohort-policy.mjs).
This later incompatibility follows from inspected source; the observed failed
runs stop earlier at policy validation.

Normal reviewed policy reversals exist, but this proposed one would leave the
registry incompatibility and disturb the active rollout intent. The installed
[admission boundary](https://github.com/agent-teams-ai/.github/blob/57e3f5b91a9a0699b50d3553009b13112e0b1823/.github/workflows/docs-admission-evidence.yml)
also forbids mixing admission policy changes with these documentation files and
requires separately qualified transitions for protected executable sources.

The existing work remains at
[Orchestrator #111](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/111)
and the relevant central recovery route. At the inspected checkpoint,
[central #486](https://github.com/agent-teams-ai/.github/pull/486) is a draft
finite Runtime/Token transition with an unbound production target; it is not a
ready Orchestrator repair. This publication neither merges that work nor claims
a successful consumer CANARY. The required future evidence is a qualified
compatible reader/registry/policy transition, followed by actual consumer
admission and semantic results under its existing authority.

## Additional control-plane evidence

The central three-document PR had 120 check-run records at the complete
pre-merge pagination read. Nonrequired historical transition guards still ran
and rejected unrelated PR numbers, exact old transition tuples or obsolete
required-context sets. For example, frozen quality-v2/v3 and runtime-admission-v2
sources report `Unapproved main required-context transition`, while the actual
current v4 requirement passed. The structured receipt retains representative
run/job/source coordinates.

This is additional evidence for DS-01 and DS-05: preserve historical proof while
giving active workflow selection an explicit lifecycle, and measure change
fan-out before optimizing it. The record count is not measured runner time,
cost, or evidence that each record was an independent expensive test. No old
controller or current gate was disabled to make the display green.

## Review, attribution and claim boundaries

Each exact candidate had an independent content review. Central, Platform and
Runtime also received complete ReviewRouter reports with no findings.
[Orchestrator's automated report](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/116#issuecomment-7248106936)
was incomplete, with zero of six files covered because its provider produced
no accepted evidence. That result is not approval; the separately completed
independent six-file review remains the content review. Fresh submitted-review
and inline-thread reads showed no unresolved findings before each merge.

The authenticated actor and every PR author were User/777genius. Each source
commit used the accepted owner name and exact canonical email for both author
and committer. Every normal squash was bound to its expected full head SHA.
Actual final commits have canonical owner author `Илия <iliyazelenkog@gmail.com>`
and GitHub's `noreply@github.com` technical committer, with accounts
777genius/web-flow. Their complete messages match the reviewed merge requests.

Central's current required checks were green. Product delivery used the
installed owner documentation route with the separate B304 failures explicitly
retained; branch protection, status issuers and permissions were unchanged.
No test was manually rerun to search for a green result during this PR delivery.
The executor became unavailable after the initial preparation; subsequent
verification used actual hosted jobs and the authenticated repository API.

Successful existing native suites do not implement the new acceptance
scenarios, establish production behavior, qualify C0–C3, or assert that every
executed legacy dependency satisfies a new compiler-floor adoption. Tooling
migration, new public contracts and capacity acceptance keep their existing
owners. The final Research publication is itself checked by its native
Documentation workflow on the actual published commit.
