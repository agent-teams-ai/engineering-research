---
id: research.competitors.paperclip-2026-12-03
type: research
status: active
owner: research/maintainers
summary: Pinned work governance, agent runtime and extension audit; failure scenarios, coverage against current owner decisions and owner-routed gaps.
related:
  - research.competitors.paperclip
---

# Paperclip product-capability source audit — 2026-12-03

## Scope and status

**Subject.** [Paperclip](https://github.com/paperclipai/paperclip) OSS `master` at
[`230fc431`](https://github.com/paperclipai/paperclip/tree/230fc431baef413448beeca59e2379677a82aa62)
(commit 2026-12-03 17:34 UTC). Paperclip runs "companies" of AI agents: an org
chart, goals, issues, budgets, board approvals, heartbeats that wake agent CLIs
through adapters, plugins, connectors and chat channels.

**Relation to earlier Paperclip research.** The [Paperclip dossier](paperclip.md)
and its dated triages (latest 2026-12-02) and the
[2026-11-18 triage](paperclip-2026-11-18-triage.md) cover scaling, event
ingestion, queue cost, accounting locks, deployment overlap and tenant
provisioning (findings P1–P10). This audit does **not** revisit them. It asks a
different question, raised by the organization owner: which product
capabilities and semantics does Paperclip have that our orchestrator, Runtime v3
and extension decisions omit? No score, rating, comparison mask or P-finding
changes here.

**Our side.** Orchestrator `origin/main`
[`a66e4da`](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/a66e4da),
agent-runtime `origin/main`
[`2e4d132a`](https://github.com/agent-teams-ai/agent-runtime/tree/2e4d132a),
this repository at `a88eec6`. Owner changes proposed today in open pull requests
count as routed proposals where named, not accepted or implemented coverage: OD-049 (trigger-originated Work), OD-050
(execution-directory allocation), OD-051 (turn revert), additions to OD-012,
OD-027, OD-032 and OD-043, runtime ADR-0092 (turn liveness) and the runtime
agent-reachable credential qualification spike. They come from the
[Multica audit](https://github.com/agent-teams-ai/engineering-research/pull/43)
and the
[Conductor audit](https://github.com/agent-teams-ai/engineering-research/pull/47).

**Method.** Source reading only, in three dimensions: work and governance,
agent execution runtime, and extensibility and platform boundaries. No Paperclip
build, script, test or binary was run, and no defect was exploited. Labels:
**[S]** inspected source, **[D]** Paperclip documentation claim, **[I]**
inference. Each defect below was re-read at the cited lines by a second pass.
Our coverage was checked by keyword search over the owner repositories' `docs/`
plus full reads of the hit documents. A missing search hit is weak evidence;
some of our documents are in Russian.

**Status.** Research input, not an owner decision. It adopts nothing, adds no
release gate and changes no score. Every gap names the owner that would decide
it.

## Evidence and counterevidence

Paperclip paths are relative to the repository root; line numbers refer to the
pinned commit.

### Work and governance

- **Org chart [S].** One optional `reportsTo` per agent; create and update
  reject cycles (`server/src/services/agent-configuration.ts:53-67`). A broken
  chain (cycle, missing or terminated ancestor) makes the agent not invokable
  (`server/src/services/agent-invokability.ts:13-100`). [D] The default assign
  grant covers the agent's reporting subtree, so hierarchy confers authority
  (`doc/agent-permission-defaults.md:14`).
- **Goals [S].** Goals have level, status, parent and owner agent
  (`packages/db/src/schema/goals.ts:12-29`). An issue takes its goal from the
  explicit value, then the project, then the company root goal
  (`server/src/services/issue-goal-fallback.ts:3-12`).
- **Board approvals [S].** Types `hire_agent`, `approve_ceo_strategy`,
  `budget_override_required`, `request_board_approval`
  (`packages/shared/src/constants.ts:870-884`). Approve and reject are a
  compare-and-swap on resolvable statuses
  (`server/src/lib/approval-records.ts:40-69`). Approve and cancel wake the
  requesting agent (`server/src/routes/approvals.ts:222-227`, `:498-503`).
  Outside hires and budgets an approval is advisory.
- **Decisions [S].** A newer subsystem: an agent raises up to 8 options, each
  with up to 10 typed effects (comment, create issue, update status, assign,
  cancel tree, resolve blocker)
  (`packages/shared/src/validators/decision.ts:20-120`). Options and target
  snapshots are HMAC-signed and verified before deciding and before executing;
  effects run under the deciding human and record per-effect outcomes
  (`server/src/services/decisions.ts:640-711`). Expiry is mandatory, and with
  `wake_origin_agent` every terminal outcome owes the origin agent a wake
  (`packages/db/src/schema/decisions.ts:57-77`). [D] A decision expires when a
  strict target is gone or completed (`doc/idle-decision-targets.md:11-20`).
- **Budgets as governance [S].** Company, agent or project policies with a
  monthly or lifetime window, a warning percentage and a hard stop
  (`server/src/services/budgets.ts:86-104`, `:206-260`). A hard stop puts a
  `budget` hold on the agent or pauses the project or company, schedules
  cancellation of in-flight runs and opens a `budget_override_required` approval
  (`budgets.ts:357-418`, `:540-597`). Holds from budget, manual and company
  sources are independent; one cannot clear another
  (`server/src/services/agent-lifecycle.ts:145-163`). "Raise budget and resume"
  files one retry per cancelled run, keyed by that run and attributed to the
  approving human, only while the run is still the task's latest
  (`server/src/services/budget-resume-continuation.ts:9-31`,
  `budgets.ts:1020-1145`).
- **Interaction permissions [S][D].** Per-agent incoming and outgoing switches
  for assign, mention, comment, edit and configure
  (`server/src/services/agent-interaction-policy.ts:37-131`). [D] They are
  rechecked at delivery; coalesced input keeps each item's origin, so a human
  message cannot carry a forbidden agent message; a refused delivery is final
  (`doc/agent-interaction-permissions.md:25-29`, `:117-132`).
- **Case handoffs [S].** A handoff moves a task to the next agent through
  `awaiting_release → pending_dispatch → delivered`. After yielding, the source
  run's task mutations are rejected (`case_handoff_run_yielded`), and the target
  is dispatched only after the source run is terminal with cleanup recorded
  (`server/src/services/heartbeat/case-handoff-lifecycle.ts:117-131`,
  `:233-247`).
- **Routines [S].** Coalesce / always / skip-if-active concurrency, capped
  catch-up, an activity gate, immutable revisions and a required responsible
  human (`packages/db/src/schema/routines.ts:32-159`). Covered on our side by
  OD-049.

### Agent execution runtime

- **Agent lifecycle [S].** `pending_approval → preparing → verifying → ready`,
  plus pause, resume and terminate states, in one policy module with versioned,
  leased steps (`server/src/modules/agent-lifecycle/domain/policy.ts:9-60`).
- **Verify before ready [S].** `verifying` runs a real probe against the saved
  configuration, account and model. Auth, model or configuration failures park
  the agent until the configuration changes; transport failures keep retrying
  (`server/src/services/agent-harness-verification.ts:74`,
  `server/src/modules/agent-lifecycle/adapters/postgres.ts:27-35`, `:76-86`).
- **Typed failures and replay evidence [S].** An adapter result carries an
  `errorFamily` (configuration, transient upstream, provider quota, model
  refusal, three expired-login variants) and `retryNotBefore`. Replay needs
  positive `executionRecovery` evidence; the type comment states that absent
  evidence never authorizes replay
  (`packages/adapter-utils/src/types.ts:93-116`).
- **Provider-limit hold [S].** After a reported allowance exhaustion, new
  automatic wakes for that agent are held before any workspace or provider work,
  with one bounded retry at the reported reset; manual runs still start so an
  operator can test a repair
  (`server/src/services/heartbeat/provider-limit-wait.ts:58-160`).
- **Session fingerprint [S].** A saved session is reused only if a fingerprint
  of the effective configuration matches; every agent field is classified as
  kept or excluded with a written reason
  (`server/src/services/heartbeat/session-fingerprint-inputs.ts:1-80`).
- **Steering [S][D].** A comment saved during an active provider turn can be
  steered into it. The inspected delivery helper checks for a retained
  acknowledgement before sending and supplies an acknowledgement-reconciliation
  callback. An attempted timeout is uncertain
  (`server/src/services/queued-comment-steering.ts:5-28`). These lines alone do
  not prove atomicity of provider delivery and queue removal. Without
  steering support the composer offers interrupt
  (`doc/heartbeat-internals.md:273-286`).
- **Acknowledged stop [S].** A stop during preparation counts only when retained
  dispatch, process, session and lease evidence proves the provider never
  started (`server/src/services/legacy-shutdown-before-dispatch.ts:10-48`).
- **Agent files [S][D].** Each agent has a durable home (`AGENTS.md`, notes,
  files) stored as a Postgres manifest plus object storage, restored per run as
  `AGENT_HOME` and merged back per file against the run's baseline under the
  agent lock (`server/src/services/agent-file-store.ts:348-435`,
  `doc/agent-files.md:14-175`).
- **Run credential [S].** A JWT minted at adapter spawn with a 48 h default TTL
  (`server/src/agent-auth-jwt.ts:46-52`). Writes are revoked only for cancelled,
  cancellation-requested or superseded runs
  (`server/src/agent-run-cancellation.ts:8-15`).
- **Agent keypair [D].** A per-agent Ed25519 private key is injected into every
  managed run's environment, with no rotation (`doc/AGENT-IDENTITY.md:3-71`).

### Extensibility and platform boundaries

- **Two extension classes [D].** Trusted in-process platform modules (adapters,
  storage, secrets) and capability-gated plugins of kinds connector, workspace,
  automation and UI. The spec states "single-tenant, self-hosted, single-node"
  (`doc/plugins/PLUGIN_SPEC.md:11-35`, `:190-236`).
- **Worker isolation [S].** A plugin is a `fork()`ed Node child with a reduced
  environment (`server/src/services/plugin-worker-manager.ts:3099-3117`), still
  the same OS user with full filesystem and network. A VM sandbox loader exists
  (`server/src/services/plugin-runtime-sandbox.ts:64-80`) but nothing else
  references it.
- **Capabilities and upgrade [S].** About 60 declared capabilities are enforced
  on host RPC calls. An upgrade that adds capabilities is meant to stop at
  `upgrade_pending` (`server/src/services/plugin-lifecycle.ts:690-705`).
- **Cloud install floor [S].** Cloud-managed instances accept only bundled
  catalog plugins, verified by identity, version, entrypoints and digest at
  activation (`server/src/services/plugin-install-guard.ts:1-108`,
  `server/src/services/distribution-plugin-catalog.ts:55-93`).
- **Installing is not granting [D].** Enabling a plugin or connecting an account
  grants no tools; the host gateway keeps every grant, policy, approval and audit
  decision and hands the plugin only the current call's credential
  (`doc/plugins/PLUGIN_SPEC.md:499-561`).
- **MCP tool governance [S][D].** Application, connection, catalog entry and
  profile layers with allow, block, require-approval, rate-limit and trust rules
  evaluated at call time (`doc/MCP-ACCESS-GOVERNANCE.md:27-62`). A catalog
  refresh quarantines new or changed tools
  (`server/src/services/tool-access/catalog/publication.ts:228-265`).
- **Connection intents [S].** An agent's `connection_request` creates an intent
  addressed to the responsible human and tells the agent to yield. Resolution
  grants and installs the connection and records one continuation under a unique
  wake key (`server/src/services/connection-intent-delivery.ts:48`). A decline is
  remembered (`server/src/services/connection-intents.ts:1012-1014`). [D] Closing
  or reassigning the task expires the intent (`doc/connection-intents.md:48-56`).
  Secret proposals follow the same pattern with rate limits and a 14-day expiry
  (`server/src/services/secret-proposals.ts:25-30`).
- **Source-trust containment [S][D].** A chat message from an unlinked guest
  becomes a task with `sourceTrust: low_trust_review, quarantined`
  (`server/src/services/chat-channels.ts:2357-2364`). Higher-trust agents see a
  placeholder instead of quarantined output until a reviewer promotes a
  sanitized artifact (`server/src/services/source-trust.ts:12-41`). [D] The
  effective preset is the intersection of agent, project and issue policy and
  fails closed; untrusted tasks are excluded from wildcard queue claims
  (`doc/LOW-TRUST-PRESETS.md:14-28`, `doc/CHANNELS-AND-QUEUES.md:85`).
- **Company portability [S].** Export and import of companies, teams and agents
  as a markdown package; secrets become typed placeholders and a safe-import mode
  rejects process and HTTP adapters and instruction paths
  (`server/src/services/company-portability.ts:219`, `:609-660`, `:3691-3703`).

### Strengths worth studying

1. **Decisions bound to effects.** Declared, signed effects, staleness expiry
   against the target, a continuation owed on every terminal outcome and
   recorded partial execution.
2. **Budget breach as a closed loop.** Hold the scope, cancel in-flight work,
   ask for an override, then resume each cancelled run exactly once under the
   approving human. Independent hold sources.
3. **Agent runnability separate from run failure.** Verify before ready, park on
   auth or configuration errors, hold on provider quota until reset. One broken
   login does not become N failed tasks.
4. **Source trust that narrows authority**, not only context ranking, and
   propagates to subtasks.
5. **Connection intents.** A typed, yieldable request for a missing capability
   whose grant and continuation commit together.
6. **Handoff yield and release proof** before the next agent starts.

### Defects and risks

1. **Approval revision race [S].** `requestRevision` and `resubmit` check the
   status outside the write and update `WHERE id` with no status predicate
   (`server/src/services/approvals.ts:89-130`); only approve and reject use a
   compare-and-swap. [I] A stale revision or resubmission write can overwrite
   an intervening resolved status. Downstream consequences depend on the hire
   lifecycle path: it distinguishes activation of an existing pending agent
   from legacy payloads that create one
   (`server/src/modules/agent-lifecycle/adapters/approvals.ts`). Duplicate
   creation or budget effects were not reproduced and are not established for
   every hire approval.
2. **Rejected requester is never woken [S].** Reject wakes only stalled review
   paths and request-revision wakes nobody
   (`server/src/routes/approvals.ts:580-648`), unlike approve and cancel. An
   agent without a timer heartbeat waits on a rejected request until an
   unrelated wake [I].
3. **Requester spoofing [S].** The create route accepts a caller-supplied
   `requestedByAgentId` (`server/src/routes/approvals.ts:422-423`) and does not
   check interaction permissions. On approval the named peer is woken under the
   board user, bypassing its incoming restrictions.
4. **Run tokens outlive the run [S].** A run that ends succeeded, failed or
   timed out keeps a writable token for up to 48 h
   (`server/src/agent-run-cancellation.ts:8-15`,
   `server/src/agent-auth-jwt.ts:46-52`). A background process the agent left
   behind can still change tasks under that run.
5. **Plugin upgrade adopts unapproved capabilities [S][I].** The upgrade
   installs the new package in place before comparing capabilities
   (`server/src/services/plugin-loader.ts:1330-1352`, `:1917-1949`), then throws
   on escalation, so the `upgrade_pending` branch is not reached. The next
   activation reloads the on-disk manifest and stores it
   (`plugin-loader.ts:2380`, `:1478-1508`); for npm and local plugins the
   activation guard returns early
   (`server/src/services/distribution-plugin-catalog.ts:69-77`). The end-to-end
   trigger was not executed.
6. **Plugin workers are not contained [S][I].** Same-UID unsandboxed workers can
   read the local secrets key file
   (`server/src/secrets/local-encrypted-provider.ts:26-30`); Paperclip Cloud
   relies on the install floor instead.
7. **Lost or dropped agent memory [D].** Concurrent runs of one agent merge the
   same file last-writer-wins without a conflict copy, and a run over a storage
   limit drops all of its file changes (`doc/agent-files.md:106-113`,
   `:162-169`).
8. **Open governance defaults [S][D].** Board approval for hires defaults off and
   standard agents may create agents
   (`packages/db/src/schema/companies.ts:30-32`,
   `doc/agent-permission-defaults.md:15`); agents may edit or delete goals,
   including the root, with no cycle check
   (`server/src/routes/goals.ts:27-98`).

### Coverage against our current owner decisions

Covered refers to the cited design or contract only. Open ODs and PRs are
unaccepted proposals; none is implementation or qualification evidence. Gap
means the bounded decision or acceptance witness identified by this source
review, not proof that the entire capability is absent.

| Paperclip capability | Our owner decision | Status |
| --- | --- | --- |
| Hierarchy grants assignment authority | Agent Organization context: hierarchy grants nothing; ADR-0044, ADR-0101 | deliberately different |
| Agent hiring, agents creating agents | ADR-0100 user-curated library; OD-012 human-only governance addition | covered / deliberately different |
| Routines and webhooks | OD-049 | routed proposal (open PR) |
| Delegation depth and fan-out | OD-033 | open owner question |
| Budget policies and soft or hard limits | ADR-0045, OD-024 | covered |
| What a hard-limit breach does to running work and how it resumes | ADR-0045 ("consumes governance decisions when admitting or continuing work"), ADR-0080 restriction sources (Project only) | **partial — gap P-1** |
| Approval outcomes, target staleness, continuation of the requester | OD-032 deferred approval research; question-mechanism research (2026-11-22); OD-012 | **partial — gap P-2** |
| Agent asks a human for a missing capability or credential | Approval Management dossier, OD-012 Q06 | **gap P-2** |
| Untrusted input narrows the Run's authority and quarantines its output | OD-028 ranks untrusted content and forbids self-promotion; no authority effect | **gap P-3** |
| Receiving agent refuses peer instructions; per-item provenance in coalesced input | ADR-0101 authorizes the sender; OD-026 delivery policy | **partial — folded into P-3** |
| Typed failure classes, agent runnability hold, verify before ready | `runtime-boundary.md` lists "outcome or failure classification" with no vocabulary; runtime ADR-0090 per-attempt preflight; ADR-0091 technical failures only | **gap P-4** |
| Durable per-agent working memory | `extension-points.md` "Memory" defers it and forbids a global store; OD-028 names a future owner | **gap P-5** |
| Steering into an active turn | Orchestrator harness research only; runtime ADR-0091 queue plus interrupt | **partial — gap P-6** |
| Handoff yield and release proof | Work Coordination handoff candidate, OD-006; ADR-0101 occupancy is per Agent | **partial — gap P-7** |
| Who may install extension code in a multi-tenant deployment; no adoption at activation | ADR-0095, ADR-0096 digests; OD-043 isolation tiers | **partial — gap P-8** |
| Team or agent export and import across tenants | ADR-0100 and OD-044 in-tenant copies only | gap, deferred until sharing is in scope (P-9) |
| Stop needs positive evidence; replay needs evidence | Runtime ADR-0006, ADR-0010, ADR-0091; ADR-0101 | covered (stricter) |
| Tool approval during a turn | `runtime-boundary.md`, runtime ADR-0091 | covered |
| Run credential after run end | Runtime credential qualification spike; ADR-0079 cutoff | routed qualification proposal (open PR); defect 4 is a test case |
| Extension manifests as requests; installing is not granting | ADR-0095 | covered |
| Skill and MCP tool drift quarantine | OD-043 addition | routed proposal (open PR) |
| Plugin DB migrations, timed purge on uninstall, agent-authored skills by default | ADR-0095; OD-043 and OD-012 additions | deliberately different |
| Agent keypair in run environment; account-pool fallback; mutable instruction files | ADR-0090 no account fallback; ADR-0100 immutable versions | deliberately different — do not adopt |
| Connectors and chat channels | ADR-0074, OD-034 | deliberately deferred; see P-3 note |

## Implications and limits

Gaps are ordered by risk. "Extends" names the existing owner decision; a new
OD is proposed only where no current decision can hold the question.

**P-1. Hard budget breach: hold, stop and governed resume** (Consumption
Governance with Run Orchestration; extends OD-024, reuses the ADR-0080
restriction-source pattern). ADR-0045 fixes reservations, but no decision says
which scope is held (Agent, Team, Project), whether in-flight Runs are stopped
or only refused continuation, who may override, and how stopped work resumes.
Scenario: a Team hits its hard limit with three Runs mid-turn; they either
overshoot without bound or are cancelled with no resume obligation, and after
the owner raises the limit nothing resumes, or a naive "resume all" repeats
completed work. Acceptance: one keyed continuation per stopped Run, attributed
to the approving human, and holds that one source cannot clear for another.

**P-2. Approval outcomes and agent capability requests** (Approval Management
with Access Control; extends OD-032's approval research and OD-012 Q06). Every
terminal outcome — approve, reject, expire, cancel, target gone — needs an
outcome-specific durable continuation or settlement for the requesting Run or
Work. A revision request is nonterminal and notifies the requester without
implying authorization to resume; a gone target settles without starting new
work. A pending approval
must lapse when its target Work completes or is cancelled. Every transition,
including revise and resubmit, needs a compare-and-swap (Paperclip defects 1–3).
The same contract should cover an agent asking a human for a missing tool
profile, credential binding or, later, a connection: addressed to an eligible
human, never self-approvable, deduplicated per Work, expiring on close or
reassignment, with declines remembered. The authority owner commits its grant
or approval durably and hands off a keyed continuation through the existing
owner-local outbox/inbox route. The receiving owner reconciles it idempotently;
no cross-context database transaction or new coordinator is implied. No
connector work is required.

**P-3. Source-trust containment** (Policy and Risk with Work Coordination and
Agent Context; new small OD, referenced from OD-028, OD-012 and OD-049). An
owner-selected low-trust profile narrows effective authority and preserves
provenance and non-escalation through descendants. Apply quarantine where the
risk profile requires it; ordinary input does not automatically require a
human review per item. Policy may permit bounded machine consumption, while
summarizing or sanitizing output never grants it stronger authority. The
receiving side belongs here too: a consumer may select human-directed-only
work, while authorized agent-to-agent work remains supported. Queued or
coalesced input keeps per-item provenance and is reauthorized at delivery. Scenario: an OD-049 trigger reviews an outside pull
request carrying an injection; the Run keeps the trigger owner's full grants and
edits a shared instruction module, or a lead agent reads its "summary" as
trusted context. When OD-034 lifts the connector deferral, unlinked external
senders should be denied or contained under this rule.

**P-4. Failure classes and agent runnability** (runtime published language with
Orchestrator Run Orchestration; extends OD-004 and OD-013). The runtime should
publish a bounded, secret-free classification — for example re-authentication
required, allowance exhausted until a time, configuration invalid, model
unavailable, transient dependency, model refusal — with whether provider work
provably did not start. The orchestrator needs an Agent- or binding-level hold
that defers new activations, and re-verification after an execution
configuration change. Scenario: a subscription login expires overnight;
schedules and assignments keep activating the Agent and N Work items fail one by
one with no single "re-authenticate" signal or resume time. AR still never
retries (ADR-0006, ADR-0010); this is distinct from ADR-0092 liveness budgets.

**P-5. Durable per-Agent working memory** (new OD extending the
`extension-points.md` Memory section; Orchestrator owns scope, runtime
materializes). ADR-0100 makes Agents persistent, but the cited accepted
contracts do not yet define durable per-Agent working notes, and proposed
OD-050 addresses release of execution directories. Scenario: a
reviewer Agent records conventions in Run 1 and Run 2 has lost them; users
either edit the definition, bumping its immutable version and every Team that
pins it, or agents write notes into the repository. The decision must settle
scope (per Agent; what a copy inherits), a home outside the task workspace that
never syncs to Git, sync-back only at a proven-stopped boundary, partial-save
semantics on limits, provenance and erasure (OD-029). ADR-0101 exclusive
occupancy avoids Paperclip's last-writer-wins loss.

**P-6. Steering into an active turn** (runtime ADR-0091 extension with OD-026).
ADR-0091 offers one active operation, a queue and interrupt. A correction to a
long turn either waits or requires interrupting execution. A
qualified, operation-bound steer needs a capability flag, an uncertain outcome
on timeout, atomic consume-versus-queue, fallback to the queue, and refusal of
cross-principal steering by default.

**P-7. Handoff yield and release** (Work Coordination with Run Orchestration;
extends OD-006 with ADR-0066 and ADR-0079 fencing). After a handoff commits, the
source executor's further writes to the Work must be rejected, and the target
must start only after evidence that the source released execution. Otherwise a
late source turn edits or completes Work the target now owns.

**P-8. Extension install scope and activation consent** (Architecture, OD-043).
Two acceptance scenarios: an update whose requested permissions grow stays
inactive, and no restart or re-activation adopts an unconsented manifest or
digest (Paperclip defect 5); in a multi-tenant deployment a tenant admin cannot
activate code in a shared host process unless its isolation tier is qualified
for hostile code. ADR-0095 and ADR-0096 cover the first in principle; the gap is
the executable scenario. Because the OD-043 addition is still open, these can
join it.

**P-9. Definition portability** (Team Topology and Agent Organization; deferred).
Not urgent while sharing is out of scope. When it enters scope, export must turn
secrets into typed placeholders and import must refuse executable runtime
configuration from untrusted packages; until then a one-line constraint in
OD-044 is enough.

**Not proposed.** A goal hierarchy: Paperclip's own is optional, agent-mutable
and unchecked (defect 8); if we add objectives, the root must be human-owned
and acyclic. Session fingerprint tables: our exact-match restore is safe,
though coarser. Account-pool fallback, the agent keypair and mutable
instruction files contradict our decisions.

**Limits.** Source reading only; nothing was executed, so the race in defect 1
and the trigger in defect 5 are reasoned from code paths, not reproduced.
Hosted Paperclip Cloud may differ from OSS. Our coverage search may miss
Russian-language text. The P-finding scaling picture in the dossier is
unchanged.

## Sources

- Paperclip source and docs at
  [`230fc431`](https://github.com/paperclipai/paperclip/tree/230fc431baef413448beeca59e2379677a82aa62);
  paths and lines as cited above.
- [Paperclip dossier](paperclip.md) and
  [2026-11-18 triage](paperclip-2026-11-18-triage.md) for scaling findings
  P1–P10.
- Orchestrator decisions at
  [`a66e4da`](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/a66e4da/docs):
  ADR-0044, ADR-0045, ADR-0066, ADR-0074, ADR-0079, ADR-0080, ADR-0095,
  ADR-0096, ADR-0100, ADR-0101; OD-004, OD-006, OD-012, OD-013, OD-024, OD-026,
  OD-028, OD-029, OD-032, OD-033, OD-034, OD-043, OD-044;
  `docs/architecture/extension-points.md`, `docs/architecture/runtime-boundary.md`.
- Runtime decisions at
  [`2e4d132a`](https://github.com/agent-teams-ai/agent-runtime/tree/2e4d132a/docs):
  ADR-0006, ADR-0010, ADR-0090, ADR-0091.
- Open owner PRs tracked as routed proposals, not accepted coverage: orchestrator
  [#122](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/122)–[#128](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/128),
  runtime [#276](https://github.com/agent-teams-ai/agent-runtime/pull/276) and
  [#277](https://github.com/agent-teams-ai/agent-runtime/pull/277).

## Budget evidence and pre-launch Stop reconciliation — 2026-12-07

### P-1 follow-up: provider-qualified pricing identity

**Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** D1 / P-1; P0 before promising hard monetary limits, P1 before freezing rated-entry identity. [Paperclip OSS #23979](https://github.com/paperclipai/paperclip/issues/23979) (Dec 6; self-hosted OpenCode direct Anthropic key, reported master b382d46755) reports complete token usage remaining unpriced when the adapter model ID is provider-qualified. [#23988](https://github.com/paperclipai/paperclip/issues/23988) reports a similar symptom on Vertex with missing billing classification/rates, not the same demonstrated normalization cause. The inspected [current pricing source at 657d14a](https://github.com/paperclipai/paperclip/blob/657d14a8708029326f3c1a7311df45b5c39bd275/server/src/services/anthropic-pricing.ts) only trims/lowercases before exact card and family matching; it returns the original receipt unchanged for unsupported or incomplete evidence (therefore an already-unpriced receipt stays unpriced). The [hard-stop predicate](https://github.com/paperclipai/paperclip/blob/657d14a8708029326f3c1a7311df45b5c39bd275/server/src/services/budgets.ts#L245-L265) separately blocks unpriced usage unless policy allows it, so zero observed spend does not necessarily imply an ineffective hard stop. The [open fix #23980](https://github.com/paperclipai/paperclip/pull/23980) at [1c3e313](https://github.com/paperclipai/paperclip/tree/1c3e3132ad6a7b61116682904a75a3c954c99264) strips only the Anthropic prefix at lookup; all three patches inspected, including direct-key OpenCode receipt estimation, exact/family card controls and rejection of a foreign-route prefix. The raw model ID survives. A bot also points to competing #24003 (not inspected); no human maintainer resolution, upstream execution or shipped repair established. Vertex remains a separate discovery lead, not a second confirmed finding.

**Critique 1:** this is a verified lookup mismatch in the inspected source, not proof of actual invoice loss or universal budget bypass. A family fallback is an estimate, not a bound on unknown future pricing; a subscription, third-party route, nonstandard tier or model alias cannot be reinterpreted as the direct API simply by removing a prefix. Refusing unsupported prices and retaining raw identity are strengths. **Critique 2 / owner route:** [accepted ADR-0045](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/decisions/0045-three-usage-bounded-contexts.md) and [open OD-024 at current main a151c6c](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-024-usage-accounting-boundaries-and-exact-quantities.md) separate metering, rating and pre-admission governance. Reuse those boundaries, verify rate identity against actual trusted biller/route, and preserve raw source and versioned mapping on re-rating (U/N/C 9/9/3: direct fit, reliable if mapping and reservations are proved, owner-local fixture). Simpler unsupported-route refusal for the first monetary-hard-limit profile (8/8/2: safe narrower support, less integration) is preferable to guessed zero. No global alias registry, new money service or automatic commercial debit. Distinct from cumulative-usage and pending-accounting findings already recorded in [unmerged #45 at 2938e6e](https://github.com/agent-teams-ai/engineering-research/blob/2938e6ea4a80a06340d4eef5e566bda8a5f16845/docs/lessons/preimplementation-decisions.md): this witness concerns model-to-rate resolution, not counter deltas or missing receipts.

**Disposition — already covered/prove; exact mapping remains owner-local.** In a disposable fixture, price equivalent bare and provider-qualified IDs on the same positively identified direct route with the same complete usage and versioned card; preserve distinct raw evidence and equivalent rated amount. Replay one source observation after restart, then re-rate through explicit correction; no duplicate rated usage or reservation capture (and no duplicate customer debit if a separately qualified commercial integration consumes this evidence). Use a different biller, unsupported ID, incomplete receipt and known subscription as negative controls; no fabricated zero or silent direct-rate substitution. Confirm the hard-limit reservation/enforcement policy rather than dashboard cost alone. Prerequisites: selected adapter, actual biller/route, pricing basis and allowed overshoot. Late change could require re-rating historical receipts and migration of published accounting identities. No production/test LOC changed; owner fixture size unknown until profile is selected.

### P-1 follow-up: a Stop of work proven never launched is not a missing stop receipt

**Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** P-1 / E2 / D1; P0 before promising recoverable hard-stop enforcement, P1 before freezing launch and release evidence. [Paperclip OSS #23996](https://github.com/paperclipai/paperclip/issues/23996) (Dec 6; reported master 73bae625b5, local legacy runner, PostgreSQL) reports more than 5,500 retries in six hours for a terminal, pre-runtime-selection fenced Run with no execution evidence. [Current run-control source at 657d14a](https://github.com/paperclipai/paperclip/blob/657d14a8708029326f3c1a7311df45b5c39bd275/server/src/services/heartbeat/run-control.ts) requires terminal status, no active local owners, then remote/local termination or recorded launch evidence; it lacks the new preselection-specific proof path. The [open #23997](https://github.com/paperclipai/paperclip/pull/23997) at [dde9dba](https://github.com/paperclipai/paperclip/tree/dde9dbac979890e2ca51939da5d075e212f07bfb) adds a branch requiring a preselection fence marker, legacy mode, no resolved runtime/session/issue, and the [existing helper](https://github.com/paperclipai/paperclip/blob/dde9dbac979890e2ca51939da5d075e212f07bfb/server/src/services/environment-lease-release-deferral.ts#L88-L96) checks absence of recorded PID/group and execution-start evidence. Both patches inspected: in the proposed database fixture the absence of adapter.invoke permits acknowledgement, while the presence of that event keeps Stop pending. This is not a proof that every provider-start path records the event before its first effect. Contributor reports a CLI timeout in CI and attributes it to an unrelated path; not independently validated, no released fix established. [#24024](https://github.com/paperclipai/paperclip/issues/24024) is a separate report of a genuinely live local process after result acceptance racing cancellation; not verified here and no patch identified. Do not treat the two as identical.

**Critique 1:** the current implementation's refusal to assume a terminal row proves physical exit is correct. Negative process/event observations alone are not positive proof of no launch if recording was lost or a concurrent launch can still win. The proposed patch's narrow test does not exercise that crash boundary; its safety depends on the prior durable fence actually closing every relevant launch path. **Critique 2 / owner route:** current [Runtime readiness at f094a6f](https://github.com/agent-teams-ai/agent-runtime/blob/f094a6fa1632fadc20c0ce421f6977d449968915/docs/architecture/readiness.md) separates command acceptance, dispatch claims and physical custody; [OD-024](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-024-usage-accounting-boundaries-and-exact-quantities.md) requires current release evidence before resuming and preserves uncertain outcomes. Inspected actual Runtime [#273 at b0f235b](https://github.com/agent-teams-ai/agent-runtime/tree/b0f235b20de215a236a09c5fad1c156c5be9314d) relevant PostgreSQL cross-boot claim worker and evidence test hunks: the tests explicitly exclude real egress and M08; they do not establish Stop/launch exclusion or provider accounting. Keep the existing owners, verify proof of non-launch by a durable pre-dispatch fence, distinct from observed stop after launch and unknown custody (U/N/C 9/9/3: direct fit to existing transitions, high conditional reliability, small owner-local fault fixture). Simpler initial policy: retain a visible unresolved hold when proof cannot be obtained, with bounded reconciliation and authorized operator resolution (8/8/2: conservative, lower recovery availability). Neither timer expiry nor terminal status grants release. Do not add a Stop service, event taxonomy, or physical ownership to Governance. Physical non-launch proof and provider charge reconciliation remain separate.

**Disposition — already covered/prove, profile-conditional.** Admit/reserve A, durably fence before dispatch, race the old owner attempting dispatch, lose the Stop reply and restart. Verify the losing launch is refused, non-launch evidence is recoverable, Stop settles once and its reservation is reconciled only on owner-authorized usage evidence; no indefinite hot retries. Negative controls: crash after dispatch/start but before receipt, live child after result acceptance, and a genuine remote/unknown execution. None may be certified never launched; preserve custody/hold until evidence, while independent permitted work progresses. Prerequisites: selected hard-stop policy, named durable dispatch and physical custody owners, exact receipt semantics and actual adapter launch cut. Late change could affect durable admission/launch identity, custody and budget release contracts; no missing protocol field established. No production/test LOC changed; sizing unknown pending profile/fixture. Two self-critique passes, no independent review or upstream/product E2E for either finding.

## Retry accounting and post-result physical custody — 2026-12-07

### P-1 / E2 follow-up: cancellation before dispatch is not a transient execution failure

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. P1 before freezing retry/cause accounting; P0 only if a promised recovery or hard-limit guarantee is violated. Disposition: already covered/prove, classification detail remains owner-local.

**Evidence / critique 1.** [Paperclip #24033](https://github.com/paperclipai/paperclip/issues/24033) reports OSS 2026.1202.0 and a master source walk at 52a1dfb: successive human comment reopens of a completed issue reportedly consume the two-attempt transient-failure allowance through scheduled runs cancelled before start with `issue_terminal_status`. The timing between comment wake and recovery is reporter inference, not an independently controlled race. At inspected master [64ab8bd6 recovery L2235–2279](https://github.com/paperclipai/paperclip/blob/64ab8bd64ddb6bf9879ff138557162e00c821c2f/server/src/services/recovery/service.ts#L2235-L2279), a legacy cancelled predecessor can reach the failure scheduler after native ownership and reconciliation exclusions; the specific unstarted terminal-cancellation guard is absent at that site. [Open fix #24094](https://github.com/paperclipai/paperclip/pull/24094/files), head [7baa809e](https://github.com/imranmali/paperclip/tree/7baa809e2be071ce17d360a0df5d8a7c4706664c), both files inspected: guard requires cancelled, null startedAt and the exact terminal error; PostgreSQL test seeds a todo issue, prior success and cancelled scheduled successor, asserting no retry, no recovery wake and unchanged todo status. It does not drive the original comment route, prove its wake survives the race, or test the lost-start-receipt cut. [Contributor follow-up](https://github.com/paperclipai/paperclip/pull/24094#issuecomment-7478580388) reports a passing focused harness and database regression pending CI; no independently executed test, human maintainer resolution or released fix established. Distinct from the timeout-driven aggregate allowance problem in [unmerged #45](https://github.com/agent-teams-ai/engineering-research/blob/2938e6ea4a80a06340d4eef5e566bda8a5f16845/docs/lessons/preimplementation-decisions.md): here an intentionally suppressed attempt consumes a failure lane, not a genuinely failed attempt escaping its aggregate cap.

**Owner fit / critique 2.** [OD-033 current main a151c6c](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-033-ooda-convergence-and-context-activation.md#L198-L265) preserves consumed causal budgets and distinguishes replay, new owner-authorized activation and successor attempts; [OD-024](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-024-usage-accounting-boundaries-and-exact-quantities.md) preserves independent usage and uncertain-effect reconciliation. Both are open. A: retain those owners and classify retry eligibility using cause plus qualified launch/outcome evidence, not a generic cancelled state (U9/N8/C3: direct fit, sound conditional on atomic classification and durable wake; modest existing-fixture extension). B: no automatic retry of terminal-suppressed work in the first profile; process only the explicit new owner-authorized wake, with visible hold/reconciliation if launch truth is ambiguous (U8/N8/C2: simpler but less autonomous recovery). B is a viable restricted profile within A, not a competing budget ledger. Do not infer no effect from null startedAt, refund admitted-work/monetary budgets automatically, or reset a causal cap by relabeling attempts. Late change exposure: durable retry reason, cause/activation lineage and published accounting semantics. Prerequisites: owner-selected retry policy, reliable no-launch evidence and durable explicit wake. Smallest falsifier: suppress a queued retry after Work becomes terminal, then perform two sequential terminal-to-open episodes, each with an authorized comment wake racing recovery (restart between durable reopen/wake settlement); legitimate wakes remain visible and deduplicated per accepted identity, suppressed attempts do not consume the transient-failure lane, genuine failures still do, and cumulative admission/usage limits remain intact. Negative control: unknown dispatch outcome must reconcile, not receive the non-launch exemption. Incremental LOC/time unknown until the selected policy/fixture; no product edits.

### P-1 / E3 follow-up: accepted result does not prove physical Stop

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Potential P0 for hard-stop and physical release, P1 before freezing custody/terminal contracts. Disposition: open question needing targeted research on the exact competitor cleanup cut; existing Agent Runtime design already covers the intended separation, implementation proof still needed.

**Evidence / critique 1.** [Paperclip #24024](https://github.com/paperclipai/paperclip/issues/24024) (Dec 6, reported master b382d46755, local native OpenCode runner, external PostgreSQL, macOS) reports one result-acceptance/budget-cancellation race, lease loss, live process group for about 2.5 hours, and recovery after operator termination. The earlier section records this as a discovery lead; this update inspects current source but does not independently establish the leak cause. At master 64ab8bd6, [native failure classification L13975–14006](https://github.com/paperclipai/paperclip/blob/64ab8bd64ddb6bf9879ff138557162e00c821c2f/server/src/services/native-runtime/native-session-executor.ts#L13975-L14006) distinguishes accepted result under current authority from stale/expired ownership; [post-result handling L14220–14292](https://github.com/paperclipai/paperclip/blob/64ab8bd64ddb6bf9879ff138557162e00c821c2f/server/src/services/native-runtime/native-session-executor.ts#L14220-L14292) attempts bounded lease handback and diagnostic emission with identity predicates. [Later cleanup/release L14283–14520](https://github.com/paperclipai/paperclip/blob/64ab8bd64ddb6bf9879ff138557162e00c821c2f/server/src/services/native-runtime/native-session-executor.ts#L14283-L14520) includes warm-session close/reconciliation and fenced coordinator release; [run-control L1636–1692](https://github.com/paperclipai/paperclip/blob/64ab8bd64ddb6bf9879ff138557162e00c821c2f/server/src/services/heartbeat/run-control.ts#L1636-L1692) explicitly refuses to acknowledge an unverified Stop and has a termination path. These are counterevidence to any blanket claim that cleanup is absent; an accepted result must remain immutable, a stale owner must not regain authority to mutate or terminate a replacement. The reported local leak may be a specific handoff/termination retry gap; no linked fixing PR found, exact failing branch, regression test and release status unknown; next evidence is a disposable native runner fixture comparing the reported revision with current master across cancellation, result acceptance, lease handback and owner-local process cleanup. Warm session retention is valid when authorized; a hard Stop is a different obligation.

**Owner fit / critique 2.** [Runtime current main f094a6fa readiness reconciliation](https://github.com/agent-teams-ai/agent-runtime/blob/f094a6fa1632fadc20c0ce421f6977d449968915/docs/architecture/readiness.md#reconciliation-and-operator-controls) explicitly separates admission/output fences, provider containment and effect reconciliation; [OD-024](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-024-usage-accounting-boundaries-and-exact-quantities.md#L119-L129) preserves runtime release evidence before resume. Inspected actual [Runtime #273 at b0f235b](https://github.com/agent-teams-ai/agent-runtime/tree/b0f235b20de215a236a09c5fad1c156c5be9314d) four-file patch: second Host boot attempts the real store claim, with proof bound to the original boot; expressly no real egress/M08 or live process teardown. A: preserve accepted result independently and use the existing current physical-custody owner to reconcile and terminate only the exact authorized process generation, retaining unresolved hold until positive closure evidence (U9/N8/C3: strong owner fit, dependent on actual containment and restart-qualified identities). B: initial profile retains visible unresolved custody and requires authorized operator resolution rather than automatically retrying a stale owner's termination (U8/N8/C2: simpler and conservative but slower recovery); no release on timeout, no raw PID-only kill or separate reaper service. Prerequisites: exact local profile, custody identity and supported terminate/observe capability, hard-stop policy, bounded retry and independent control capacity. Smallest falsifier: accept result R while hard Stop races lease handoff; crash before closure receipt, recover under a new generation, retain R, reject stale writes/termination of replacement, reconcile/stop the original process through its authorized owner and settle Stop only on closure evidence. Include live child, lost receipt and legitimately retained warm session controls; independent eligible work must progress without hot retry. Physical exit does not establish provider cost reconciliation. Late exposure: terminal result/custody schema and public Stop semantics. No production/test LOC changed; size unknown pending profile and fixture.

## Bounded custody recovery and progress — 2026-12-07

### P-1 / E3 follow-up: operational process identity is not durable run identity

**Status: Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** Already covered/prove for Runtime custody identity, conditional on the selected profile; P1 before persisting shared recovery identities (E3/C2), potentially P0 if mandatory recovery cannot progress. Paperclip OSS self-hosted v2026.1117.0 with managed connections over SSH: [#24089](https://github.com/paperclipai/paperclip/issues/24089) reports 13 failed reconciliation passes in about 16 hours. Source inspected at PR base [756cffc](https://github.com/paperclipai/paperclip/tree/756cffc4520dba9a652f5f24064294600aa6016e): [recovery.ts L3211–3239](https://github.com/paperclipai/paperclip/blob/756cffc4520dba9a652f5f24064294600aa6016e/server/src/services/heartbeat/recovery.ts#L3211-L3239) combines runtime and process/control keys; [agent-status.ts L43–64](https://github.com/paperclipai/paperclip/blob/756cffc4520dba9a652f5f24064294600aa6016e/server/src/services/heartbeat/agent-status.ts#L43-L64) casts the entire set to UUID; [ai-connection-runtime.ts L151](https://github.com/paperclipai/paperclip/blob/756cffc4520dba9a652f5f24064294600aa6016e/server/src/services/ai-connection-runtime.ts#L151) uses a non-UUID probe identifier. Diagnosis: incompatible identities can invalidate a batch query, rather than evidence of a lost run. The query already has tenant/agent scoping and other durable guards. [Bot discussion](https://github.com/paperclipai/paperclip/issues/24089#issuecomment-7485274016) links open [#24107](https://github.com/paperclipai/paperclip/pull/24107) at [0ffa287](https://github.com/commitperclip-bot/paperclip/tree/0ffa287bd4569db2837a9654ba3b4e2dbd2e0d9d); inspected all four file patches, including SQL-render, live recovery and PostgreSQL tests for changing probe sets and preservation of uppercase live run IDs. **Critique 1:** filtering by UUID spelling is a tactical fix, not namespace proof; the PR itself flags potential exclusion of PostgreSQL-valid IDs outside its validator's admitted variants (including v7). No independent test execution, maintainer approval or fixed release established.

**Owner fit / critique 2.** [Runtime readiness at 0f9dfe3](https://github.com/agent-teams-ai/agent-runtime/blob/0f9dfe3fa45d548c4560999b30981ebb8e342009/docs/architecture/readiness.md#reconciliation-and-operator-controls) keeps owner-local reconciliation, typed observations and qualified authoritative negatives; attempt identity is separate from resource claims. A: reuse typed existing identities and map only positively identified run observations into run reconciliation (U9/N8/C3: strong fit, dependent on complete mapping). B: keep auxiliary probes outside the initial run reconciliation input; if an observation cannot be classified, retain affected custody as unknown rather than dropping a real live run (U8/N8/C2: simpler, narrower profile). No new global identity registry or generic cast/filter policy. Prerequisites: selected Host profile, exact observation-to-run mapping, bounded probe lifetime. Smallest falsifier: concurrent auxiliary auth probe and real live attempt plus unrelated stranded completed run; settle only the latter, preserve the live attempt, repeat with probe arrival between candidate selection and update. Unknown/malformed real observation must not authorize replacement. Late cost: persisted identity namespace, reconciliation queries and public lifecycle semantics. No implementation/test LOC changed; incremental estimates unknown pending actual owner fixture.

### P-1 / C2 follow-up: lock waiting and external-work custody need separate bounds

**Status: Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** Open question needing targeted research for workspace-owning profile; potential P0/C2/E3 before promising independent progress. [Paperclip #24104](https://github.com/paperclipai/paperclip/issues/24104) reports a self-hosted image sha-09e24dd, eight hours of rising connection waits (reported 5 to 31 named waiters and 333 PostgreSQL backends_waiting), no new preparation in affected project until restart; holder PID/query and initiating cause unknown. At reported source [64ab8bd](https://github.com/paperclipai/paperclip/tree/64ab8bd64ddb6bf9879ff138557162e00c821c2f) inspected the lifecycle and keepalive helpers; at later #24107 base 756cffc inspected [lifecycle lock](https://github.com/paperclipai/paperclip/blob/756cffc4520dba9a652f5f24064294600aa6016e/server/src/services/execution-workspace-lifecycle-lock.ts) (blocking transaction lock then work), [source locks](https://github.com/paperclipai/paperclip/blob/756cffc4520dba9a652f5f24064294600aa6016e/server/src/services/workspace-source-lock.ts) (optional bounded wait/try mode, sorted keys and nested scope guards), [keepalive L5–24](https://github.com/paperclipai/paperclip/blob/756cffc4520dba9a652f5f24064294600aa6016e/server/src/services/native-runtime/native-workspace-lock-keepalive.ts#L5-L24) (when idle timeout is positive, continues queries until work returns), and [dedicated admission L358–380](https://github.com/paperclipai/paperclip/blob/756cffc4520dba9a652f5f24064294600aa6016e/packages/db/src/client.ts#L358-L380) (soft limit with nested and timed overflow). These support a conditional unbounded hold/wait risk; they do not identify the actual holder or prove database-wide outage. No linked fix found in bounded PR search; proposed timeouts are reporter suggestions, not accepted or tested. **Critique 1:** existing bounded source-lock paths and nonblocking lifecycle helper are counterevidence to a blanket claim of no bounds; overflow may intentionally avoid nested deadlock. Closing a transaction releases its SQL lock but does not stop an external child or undo its mutations; adopting the suggested timeout alone could permit conflicting workspace work.

**Owner fit / critique 2.** Runtime [readiness reconciliation](https://github.com/agent-teams-ai/agent-runtime/blob/0f9dfe3fa45d548c4560999b30981ebb8e342009/docs/architecture/readiness.md#reconciliation-and-operator-controls) separates fences, containment and authoritative negative receipts; [Orchestrator accepted Eventing](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/3c33e07bae733236aa2f2e14836bebffd5fd78bb/docs/architecture/eventing-and-reliability.md#delivery-semantics) requires bounded retry and poison isolation. A: reuse current workspace/custody owner, bound waiters and control progress independently, retain unresolved external work until owner closure evidence (U9/N8/C3: high fit, conditional on real resource and admission bounds). B: initial profile permits bounded refusal/quarantine of a busy workspace with operator recovery; no automatic takeover while external closure is unknown (U8/N8/C2: fewer mechanisms but lower availability for that workspace). Do not add a global lock manager or choose arbitrary timeouts; avoid a hard pool cap that prevents nested cleanup. Prerequisites: exact workspace owner, profile-specific external operation cancellation/observation, available control capacity and declared wait/hold budgets. Smallest falsifier: disposable fixture with one non-settling preparation, blocked same-workspace waiters and independent eligible workspace; waiters return bounded busy/unknown, control Stop remains responsive, independent work progresses, late old operation cannot mutate a successor and no successful takeover before safe closure. Late cost: workspace ownership and physical-custody protocol/schema, pool topology; no production/test LOC changed and implementation estimates unknown pending profile. Inspected actual [Runtime #273 head b0f235b](https://github.com/agent-teams-ai/agent-runtime/tree/b0f235b20de215a236a09c5fad1c156c5be9314d) and [Orchestrator #159 head 2935dde](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/2935ddeaf8d769cf327390aeaad0c939cc455d2a) patches: respectively second Host claim/boot proof and native TEST committed-publication recovery after publisher death; neither tests stuck workspace work, mixed probe identity, pool saturation or real process closure. No upstream or product tests executed, no product qualification.


## Waiting obligations, target freshness and pre-send failure — 2026-12-07

### P-2 / S5 follow-up: pending confirmation visibility is not current authority

**Status: Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** Already covered/prove for published permission-request revision refusal; open question for document-target revision, proactive expiry and continuation of cross-object requests. P1 before freezing request/target identity, potentially P0 for acting on stale approval (not demonstrated here). [Paperclip #24118](https://github.com/paperclipai/paperclip/issues/24118), open with no comments at review, reports self-hosted legacy runtime 2026.1023.0: a card on issue A referencing a document on B remains pending after B changes; same-issue control expires. Source inspected at [master snapshot 67fb1fa](https://github.com/paperclipai/paperclip/tree/67fb1faa96eab0feb9f3560dccf3ac8efee4d045): [target lookup and assertion](https://github.com/paperclipai/paperclip/blob/67fb1faa96eab0feb9f3560dccf3ac8efee4d045/server/src/services/issue-thread-interactions.ts#L2215-L2361) can select another issue's document within the company; [create transaction](https://github.com/paperclipai/paperclip/blob/67fb1faa96eab0feb9f3560dccf3ac8efee4d045/server/src/services/issue-thread-interactions.ts#L5545-L5590) calls the current-target assertion with a document row lock. [Eager expiration](https://github.com/paperclipai/paperclip/blob/67fb1faa96eab0feb9f3560dccf3ac8efee4d045/server/src/services/issue-thread-interactions.ts#L6724-L6769) selects cards by the containing issue, then filters the target issue. **Critique 1:** [accept path](https://github.com/paperclipai/paperclip/blob/67fb1faa96eab0feb9f3560dccf3ac8efee4d045/server/src/services/issue-thread-interactions.ts#L2919-L2930) lazily checks staleness and [locked resolution](https://github.com/paperclipai/paperclip/blob/67fb1faa96eab0feb9f3560dccf3ac8efee4d045/server/src/services/issue-thread-interactions.ts#L2999-L3013) rechecks the target under transaction lock. The source supports the stale pending-display mechanism if cross-issue creation is admitted, not successful stale acceptance, an isolation bypass, or a verified missing wake. Attachment targets explicitly disallow cross-issue selection. No linked fix, fixed release, direct cross-issue regression execution or independent reproduction established.

**Owner fit / critique 2.** Accepted [ADR-0028](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/decisions/0028-runtime-published-language-and-internal-fence.md) separates product approval from technical permission and requires current request revision and capability before enforcement; this is not itself a contract for arbitrary document references. Open [OD-026](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-026-communication-notification-and-attention.md) separates waiting, response and delivery, with owner-local request revisions. A: reuse current owner and exact target binding; if cross-object requests become supported, verify target revision at resolution/use and reconcile expiry/continuation through existing owner (U9/N8/C3: strong fit; cross-object observation and races remain to prove). B: initially restrict request targets to the containing Work and reject unsupported cross-object bindings explicitly (U9/N9/C1: narrow and simpler; no promise of cross-object support). Do not infer authority from an expired/pending UI card or add a global approval index. Prerequisites: explicit supported target types, access and revision identity, resolution authorization, existing wake owner. Falsifier: create A→B revision r if supported; publish r+1 while the requester is offline, restart, attempt old resolution concurrently with new publication; stale decision cannot authorize an effect and any promised expiry/wake occurs durably; same-object control works. For narrow profile creation must reject A→B without a stranded waiter. Late cost: published approval identity, audit/continuation schema and target scope. No code/test LOC changed; estimates unknown until product scope selected.

### P-2 / E4 follow-up: a legitimate wait must survive recovery

**Status: Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** Already covered/prove as a target invariant, not an accepted OD-026/033 implementation. P1 before durable wait/recovery schema; potential P0 for silently losing an accepted continuation. [#24117](https://github.com/paperclipai/paperclip/issues/24117) reports self-hosted legacy runtime 2026.1117.0 c0f1328, review task with scheduled monitor or pending confirmation becoming blocked without a blocker; not tried on 2026.1202.0. No comments at review. Related historical repair [#23612](https://github.com/paperclipai/paperclip/pull/23612), head [819d808](https://github.com/paperclipai/paperclip/commit/819d8081e899241ee37526a5ebd5a9bb3fd956fd), merged [ab631a5](https://github.com/paperclipai/paperclip/commit/ab631a508f3b9fba2ffe161498a9e6cf5fa1fbd1) on Dec 5. Inspected all eight patches: policy, transaction port/adapter, shared query, use cases and three test files (the use-case test change is a fake-port addition, not a new behavioral assertion). Embedded PostgreSQL cases assert no second review run and preserved in_review for pending wake_assignee, and retry for accepted/absent card; policy tests exercise first/recovery release. [Current policy](https://github.com/paperclipai/paperclip/blob/67fb1faa96eab0feb9f3560dccf3ac8efee4d045/server/src/modules/wake-queue/domain/policy.ts#L380-L429) already checks persisted monitors and pending wake interactions in the review branch. **Critique 1:** this is strong counterevidence to treating the older report as an unfixed current bug. The patch checks a pending continuation policy, not actual delivery/eligible ownership, and the tests do not exercise concurrent resolution with a crash or prove a scheduled monitor survives all sweeps. Related report's precise path and release containing the repair are unknown; no independent execution. Distinct from #44's external scheduled tick/cursor research: this concerns an already accepted business wait during Run release/recovery, not calendar occurrence generation.

**Owner fit / critique 2.** Open [OD-026](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-026-communication-notification-and-attention.md) preserves durable waiting independent of Agent occupancy; [OD-033](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-033-ooda-convergence-and-context-activation.md) names owner-defined wait predicate, progress witness and preservation of wait reason on restart. A: retain the existing Work/approval/attention owner's accepted continuation, reconcile release without replacing a legitimate wait (U9/N8/C3: fits design; proof of actual recovery and concurrent settlement needed). B: initial profile only supports a named owner-local wait and explicit operator resolution for unsupported automatic wake paths, rather than treating blocked as completed or silently dropping work (U8/N8/C2: conservative, less automatic progress). No additional scheduler or generalized workflow state. Prerequisites: persisted wait/owner identity, supported monitor or answer route, recovery boundary, explicit timeout behavior. Falsifier: a review has an accepted waiting obligation for a not-yet-received answer or scheduled check; fail a separate Run before dispatch or after budget refusal, restart between release and answer; do not lose the wait, consume the one legitimate continuation once, reject stale/duplicate answers; unrelated work progresses. For a genuinely orphaned wait show owner/action or explicit unresolved state, not an invented blocker. Late cost: Work lifecycle, wait identity and recovery contract; no implementation/test LOC changed, estimates unknown until selected case.

### P-4 / E2 follow-up: prove pre-invocation failure before retry, do not quarantine it as a lost external receipt

**Status: Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** Defer external chat implementation; already covered/prove for existing effect-owner retry classification. P1 before public delivery/receipt contract; potential P0 if ambiguous replay duplicates consequential effects. [#24124](https://github.com/paperclipai/paperclip/issues/24124) reports two affected Slack progress publications on self-hosted Docker / PostgreSQL 17, beta 2026.1203.0 at 89c6e38ad182: a pre-send deadlock produced delivery_unknown and held the conversation's reply until manual resolution. No comments at review. At master snapshot 67fb1fa, inspected [progress snapshot transaction](https://github.com/paperclipai/paperclip/blob/67fb1faa96eab0feb9f3560dccf3ac8efee4d045/server/src/services/chat-channels/publication-replacement.ts#L75-L125), [worker progress check](https://github.com/paperclipai/paperclip/blob/67fb1faa96eab0feb9f3560dccf3ac8efee4d045/server/src/services/chat-channels/publications/worker.ts#L642-L669), [default settlement](https://github.com/paperclipai/paperclip/blob/67fb1faa96eab0feb9f3560dccf3ac8efee4d045/server/src/services/chat-channels/publications/worker.ts#L429-L444), [outer catch](https://github.com/paperclipai/paperclip/blob/67fb1faa96eab0feb9f3560dccf3ac8efee4d045/server/src/services/chat-channels/publications/worker.ts#L1109-L1116) and [failure classifier](https://github.com/paperclipai/paperclip/blob/67fb1faa96eab0feb9f3560dccf3ac8efee4d045/server/src/services/chat-publication-errors.ts). The default possible invocation is propagated to [failure settlement](https://github.com/paperclipai/paperclip/blob/67fb1faa96eab0feb9f3560dccf3ac8efee4d045/server/src/services/chat-channels/publications/failures.ts#L59-L99); a local unknown error with no structured provider classification reaches delivery_unknown unless invocation is positively not_started. [Existing classifier test](https://github.com/paperclipai/paperclip/blob/67fb1faa96eab0feb9f3560dccf3ac8efee4d045/server/src/services/chat-publication-errors.test.ts#L478-L488) distinguishes the same error with/without that fact; inspected, not executed. **Critique 1:** the actual deadlock cycle and FIFO blockage are reporter evidence, not reproduced; the source shows a local check before the normal provider-send path and conservative outer catch, not proof that every outer-caught error occurs before sending. The separate merged [#23924](https://github.com/paperclipai/paperclip/pull/23924) adjusts endpoint setup/inbound locking; its changed-file list does not include the worker or replacement helper. It is counterevidence to blanket claims about lock ordering, not a demonstrated fix for this classification. No linked fix or fixed release located. Do not retry globally based on SQLSTATE: the same database error after a provider side effect can leave an ambiguous result.

**Owner fit / critique 2.** Accepted [Eventing and Reliability](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/architecture/eventing-and-reliability.md#delivery-semantics) requires explicit classification, bounded backoff, durable acknowledgement and poison isolation; [OD-026](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-026-communication-notification-and-attention.md) distinguishes unknown external delivery from failure. A: retain existing effect owner's pre-invocation proof versus possible/accepted effect outcome, bounded retry only for proven safe cases; reconcile genuine unknown without losing intent (U9/N8/C3: good fit; provider-specific boundary and restart proof required). B: defer optional external progress messages/chat integration as existing profile permits, retain conservative unknown for unsupported effect routes (U9/N9/C1 for that restricted scope, not equivalent feature coverage). No general deadlock retry service, no automatic replay of unknown provider sends, no new public field unless owner requires it. Prerequisites: exact effect identity, supported provider, phase proof surviving relevant recovery, bounded retry and ordering policy. Falsifier: inject a local pre-send database abort, assert zero provider invocations then bounded retry of same intent; independently inject provider success followed by receipt-write abort and assert no blind retry, truthful unknown/reconciliation; subsequent independent eligible work progresses. Late cost: effect receipts, FIFO/quarantine and operation identity. Actual [Orchestrator #159 head 2935dde](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/2935ddeaf8d769cf327390aeaad0c939cc455d2a) three-file patch includes TEST-only publisher SIGKILL after commit, separate connection witness, lookup/replay after restart and changed-payload rejection. It is useful evidence of a different local commit/receipt boundary, not a provider-side or pre-invocation test. No product/test LOC changed; estimates unknown pending provider scope.

## Failed-attempt storage custody and admission — 2026-12-08

### P-1 / E3/C2/D5 follow-up: fresh retry storage is a separate cleanup obligation

**Status: Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** Already covered/prove for the ownership boundary; open OD-050 acceptance refinement for the selected local directory profile. Potential P0 for host-wide admission failure or loss of retained agent work; P1 before allocation/release and retention contracts freeze.

**Report and evidence.** [Paperclip #23489](https://github.com/paperclipai/paperclip/issues/23489) reports self-hosted external PostgreSQL, source build 1ad5dd9dc (also claims 7636441c4), repeated provider-limit retries, 90 fresh seeds and 22 GB accumulated in about three hours on a 50 GB disk, followed by ENOSPC for new work. These are reporter observations, not a measured amplification factor. [#24119](https://github.com/paperclipai/paperclip/issues/24119) separately reports failed-run scratch residue in v2026.1117.0 claude_local; no demonstrated disclosure. Both returned no comments. At the current master source pin [44f312b0](https://github.com/paperclipai/paperclip/tree/44f312b08ea2618d724ee075138d25013f661ec9), [fresh seed L89–143](https://github.com/paperclipai/paperclip/blob/44f312b08ea2618d724ee075138d25013f661ec9/server/src/services/fresh-workspace-seed.ts#L89-L143) uses attempt identity, an independent clone and persisted seed receipt; finally removes staging, not the published destination. [Retention L101–121](https://github.com/paperclipai/paperclip/blob/44f312b08ea2618d724ee075138d25013f661ec9/server/src/services/isolated-task-directory-retention.ts#L101-L121) matches canonical task directory, with a [not_task_directory refusal at L224–229](https://github.com/paperclipai/paperclip/blob/44f312b08ea2618d724ee075138d25013f661ec9/server/src/services/isolated-task-directory-retention.ts#L224-L229). [Recovery documentation](https://github.com/paperclipai/paperclip/blob/44f312b08ea2618d724ee075138d25013f661ec9/doc/task-recovery.md) deliberately separates new attempt and original source preservation obligations. This corroborates the namespace mismatch in the inspected retention path, not absence of every cleanup path or proof of the reported disk exhaustion on current master.

**Critique 1.** Distinct open mitigation [#23796](https://github.com/paperclipai/paperclip/pull/23796) at [4174fae5](https://github.com/paperclipai/paperclip/tree/4174fae586cc58f61ff6e1da9668df4b7da46928): all five patches inspected. The candidate checks nonpositive available bytes or fewer than two known free inodes and adds checks before new directories/clone/worktrees; the mocked statfs test checks nearest existing ancestor and retained-directory exemption. It diagnoses exhaustion, neither reserves enough clone space nor reclaims prior attempts. Review discussion identified an earlier mkdir-before-check problem; current patch adds ancestor checks. Separate open [#20925](https://github.com/paperclipai/paperclip/pull/20925) at [bb8d3d1c](https://github.com/paperclipai/paperclip/tree/bb8d3d1cd75e25a7963bdb147adeac302f5c3f1b), both patches inspected: permits re-archive of cleanup_failed and asserts new lifecycle generation; does not test deletion of published seeds or physical capacity recovery. No direct fix or fixed release located. A clean Git status alone neither proves that ignored output is disposable nor establishes writer quiescence; credentials require their own authorized disposal, not indefinite retention or copying. No upstream tests independently executed.

**Owner fit / critique 2.** Accepted [ADR-0062](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/decisions/0062-workspace-materialization-and-runtime-isolation.md) keeps allocation cleanup separate from Run closure; accepted [ADR-0083](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/decisions/0083-orchestrator-assurance-intent-and-ar-containment-ownership.md) keeps technical sandbox custody in AR. Open [OD-050](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-050-execution-directory-allocation-envelope-and-release.md#acceptance-criteria) already requires generation-bound retention/disposal and uncertain cleanup; Workspace Registry remains proposed. A: retain the existing owner split, classify each admitted allocation including fresh retries, settle safe disposal independently of Run, and enforce a bounded supported allocation envelope (U9/N8/C3: strong contract fit, selected adapter and accounting unproven). B: directory-only option already in OD-050; restrict fresh retries, explicitly refuse when headroom or release classification is uncertain, retain operator-owned cleanup (U9/N8/C2: simpler, lower unattended availability). Neither a new global disk manager nor universal cleanup hook is warranted. Late exposure: allocation identity, durable release/disposition, opaque resource references and admission envelope. Prerequisites: supported directory adapter, explicit retention policy, bounded storage budget and current writer/custody evidence. Smallest falsifier: on a disposable bounded filesystem create two failed fresh attempts, one explicitly disposable and one with retained unsaved output; interrupt cleanup, restart, and attempt a new allocation. Prove classified disposable bytes reclaimed or explicit bounded refusal, retained output discoverable, stale generation cannot delete successor, and unrelated work on an independent eligible resource progresses. Include an ignored-but-required artifact and an unclassified artifact as negative controls; do not infer sanitization from Git status. Exact production/test LOC unknown until owner selects the OD-050 profile; no change to its existing estimates or decision. No implementation, new gate or qualification.


### E5/M5 — diagnostic text compaction must not masquerade as complete structured evidence (2026-12-08)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Already covered/prove under existing Execution Observation and Eventing and Reliability; P1 before freezing structured output retention and replay contracts. Potential P0 only if required recovery/accounting depends on a lossy log.

**Evidence:** [Paperclip #24150](https://github.com/paperclipai/paperclip/issues/24150) reports broken JSONL after chunk-boundary redaction/compaction at b1d825e; author reports 31 cut records in 25/379 runs, with local controls. Not independent reproduction or probability. [Automated discussion](https://github.com/paperclipai/paperclip/issues/24150#issuecomment-7500644772) asks whether to raise the cap or frame records; no maintainer decision, fix PR or shipped repair established. At current master ef915a9, [run-log.ts L109–131](https://github.com/paperclipai/paperclip/blob/ef915a99dbdae400e93ea3f5eee736fedc1cf9b2/server/src/services/heartbeat/run-log.ts#L109-L131) limits redacted ordinary log strings by 64*1024 characters using head/tail and truncation marker; [redaction L81–128](https://github.com/paperclipai/paperclip/blob/ef915a99dbdae400e93ea3f5eee736fedc1cf9b2/server/src/services/agent-identity-redaction.ts#L81-L128) carries prefixes across chunks. [run-output L172–178](https://github.com/paperclipai/paperclip/blob/ef915a99dbdae400e93ea3f5eee736fedc1cf9b2/server/src/services/heartbeat/run-output.ts#L172-L178) has separate native structured redaction and ordinary text compaction branches. [Native structured path](https://github.com/paperclipai/paperclip/blob/ef915a99dbdae400e93ea3f5eee736fedc1cf9b2/server/src/services/heartbeat/run-log.ts#L156-L173) and [plain text tests](https://github.com/paperclipai/paperclip/blob/ef915a99dbdae400e93ea3f5eee736fedc1cf9b2/server/src/services/heartbeat/run-log.test.ts#L137-L149) inspected. No upstream test executed.

**Pass 1:** source confirms a character-cap truncation mechanism that does not preserve JSON framing in ordinary diagnostic chunks. Raising cap only shifts boundary; record lengths and redaction expansion vary. Strong counterevidence: source explicitly distinguishes human reply reconstructed from DB events, and native canonical redaction is a separate path. No demonstrated corruption of canonical receipts, billing or transcript recovery. A lossy diagnostic text view may be valid.

**Pass 2:** [current Eventing and Reliability](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/architecture/eventing-and-reliability.md) separates canonical envelopes, required payload and non-rebuildable state from diagnostics; [Runtime boundary](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/architecture/runtime-boundary.md) assigns protected evidence to Execution Observation, not ownership of technical truth. [Runtime #273](https://github.com/agent-teams-ai/agent-runtime/pull/273) inspected cross-boot claim test patch, not proof of output framing or M08. A: retain typed canonical evidence; frame before redaction, preserve semantic identity and bounded structured payload or explicit gap/refusal for required missing evidence (U9/N8/C3: direct fit, adapter and crash proof required). B: no change to intentionally lossy diagnostic text; never reconstruct authoritative outcome/usage from it, explicitly defer structured evidence for unsupported adapters (U9/N9/C1: avoids unnecessary parser/storage, conditional on independent canonical evidence). Prefer B for diagnostics and A only on selected canonical ingestion. Do not add another event store, protocol field or generic gate. Late exposure: public envelope/schema, retention, redaction and replay promises; exact effort unknown until relevant adapter selected.

**Smallest falsifier:** disposable synthetic stream with benign split redaction token, record crossing cap and multibyte boundary; interrupt/restart ingestion. Required evidence remains valid or explicitly incomplete, later independent record is readable, original result/usage identity neither recomputed from truncated text nor duplicated, synthetic secret not persisted. Compare diagnostic text control (loss permitted and visible). Prerequisites: chosen structured adapter, existing owner envelope and retention policy; no production credential or product test run.


### P-1 / C2/P5 — resource deferral is not necessarily consumption of an execution allowance (2026-12-08)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Already covered/prove for Runtime capacity invariants; the product allowance itself is conditional on an owner-selected profile. P1 before freezing admission/accounting semantics, potential P0 if a contractual allowance and accepted progress are lost.

**Evidence and diagnosis challenge.** [Paperclip #22095](https://github.com/paperclipai/paperclip/issues/22095) reports six children of a shared-workspace parent, maxDailyRuns 12, v2026.1106.0; reportedly exhausted the cap in six minutes without model dispatch, followed by reconciliation holds. Not an independent reproduction. [Current timer policy L124–133, L159–169](https://github.com/paperclipai/paperclip/blob/508f85525686cf5fbde0e984c8e3a2b87859904c/server/src/services/heartbeat/timer-policy.ts#L124-L169) counts started rows except queued/scheduled_retry, separately from cost events. [Current pre-dispatch evidence](https://github.com/paperclipai/paperclip/blob/508f85525686cf5fbde0e984c8e3a2b87859904c/server/src/services/pre-dispatch-execution-evidence.ts) explicitly distinguishes cancelled legacy resource waits with providerWorkStarted=false. [Open #22246](https://github.com/paperclipai/paperclip/pull/22246/files) at [a6036ba9](https://github.com/paperclipai/paperclip/tree/a6036ba952a0772ef04a28bb7ecdc938b8f62f76), all three patches inspected: changes shared count predicate to exclude cancelled workspace_busy by status/code; inserted-row tests cover legitimate cap enforcement, failed workspace_busy, timer/wake behavior. It does not require the stronger evidence predicate and leaves other resource waits outside scope. [Automated issue discussion](https://github.com/paperclipai/paperclip/issues/22095#issuecomment-6964321256) says parking is already implemented in its checkout; [later bot note](https://github.com/paperclipai/paperclip/issues/22095#issuecomment-7451085262) selects accounting first. These are not maintainer approval. Historical repeated polling/hold cascade not established on current master. A count of attempts can intentionally include failed preparation; a daily run limit is not necessarily a model-usage or monetary promise. No upstream execution, merged/shipped fix or independent reproduction.

**Necessity challenge.** [Runtime C0–C3](https://github.com/agent-teams-ai/agent-runtime/blob/2a965b393bb95a97db20858240cb4394b035624e/docs/architecture/capacity-admission-delivery-plan.md#capacity-admission-delivery-plan) separates admission, grant accounting, retry budget and fenced cancellation; [Runtime foundation plan F05–F07](https://github.com/agent-teams-ai/agent-runtime/blob/2a965b393bb95a97db20858240cb4394b035624e/docs/architecture/agent-runtime-greenfield-foundation-plan.md) separates capacity/fleet and provider access. A: retain existing owners and distinguish proved pre-provider refusal from provider dispatch and unknown effects; charge the named budget according to its own unit, while bounded control attempts still consume their own limit (U9/N8/C3: direct fit, actual accounting/adapter proof outstanding). B: do not expose a daily provider-dispatch allowance in initial profile; use existing explicit bounded admission/attempt budgets and commercial owner usage separately (U9/N8/C1: smaller contract, less product flexibility). No new budget store or generic quota policy. Late cost: persisted allowance debit and operation identity, recovery classifications, externally promised limit meaning. Prerequisite: owner-selected budget unit and evidence of pre-dispatch vs ambiguous invocation. Falsifier: one held workspace, repeated eligible deferrals, release and one actual provider dispatch; prove no debit of a provider-execution allowance for verified no-dispatch, bounded deferral work, one correct debit for real dispatch, unknown effects not declared free, and independent eligible work progresses. Test cap refusal/recovery separately if the profile promises resumption. LOC/days unknown until scope selected; no change to owner estimates.

### C2/C5/M5 — remote idle observation must not consume an unbounded control-command envelope (2026-12-08)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Already covered/prove if command-managed remote callback transport is selected; otherwise defer. P1 before publishing that transport's lifecycle/stop contract; possible Host-wide progress degradation, not demonstrated deadlock.

**Evidence and diagnosis challenge.** [Paperclip #23481](https://github.com/paperclipai/paperclip/issues/23481) reports Docker v2026.1117.0 with six active SSH runs, 522 directory-listing ssh children in 50s; author reports a patched deployment at three runs and about 0.2 vs 1.7 ssh children/run/s. Host load and run counts differ; health latency comparison is uncontrolled. The [current command-managed list](https://github.com/paperclipai/paperclip/blob/508f85525686cf5fbde0e984c8e3a2b87859904c/packages/adapter-utils/src/sandbox-callback-bridge.ts#L668-L690) calls runShell for each listing, and [worker L1530–1571](https://github.com/paperclipai/paperclip/blob/508f85525686cf5fbde0e984c8e3a2b87859904c/packages/adapter-utils/src/sandbox-callback-bridge.ts#L1530-L1571) retains fixed idle polling distinct from error backoff; [execution-target.ts](https://github.com/paperclipai/paperclip/blob/508f85525686cf5fbde0e984c8e3a2b87859904c/packages/adapter-utils/src/execution-target.ts) gates duplex capability; [SSH adapter](https://github.com/paperclipai/paperclip/blob/508f85525686cf5fbde0e984c8e3a2b87859904c/packages/adapter-utils/src/ssh.ts#L54-L97) routes command-managed execute through runSshCommand. The source establishes repeated commands, not a universal SSH rate or host failure. [Closed unmerged #15696](https://github.com/paperclipai/paperclip/pull/15696/files) at [c41f9b16](https://github.com/paperclipai/paperclip/tree/c41f9b168f0cad1b5e2f1a27c0c350b758d2beeb), both file patches inspected: conditional long-poll in remote shell, deadline increased by wait, cap at half watchdog, six tests including local exec and mock stop. Stop sets stopDeadline immediately during listWaitActive; the mock stop test asserts returned latency, not that an actual SSH subprocess or remote command has exited. The [issue bot question](https://github.com/paperclipai/paperclip/issues/23481#issuecomment-7503682285) leaves command deadline semantics open. Long polling trades process churn for retained connection/command capacity; it is not free. No upstream tests executed or released repair established.

**Necessity challenge.** [Runtime foundation plan F07 and remote adapter boundary](https://github.com/agent-teams-ai/agent-runtime/blob/2a965b393bb95a97db20858240cb4394b035624e/docs/architecture/agent-runtime-greenfield-foundation-plan.md) protects control/cleanup progress under saturation, remote qualification separate from local. [Runtime C0–C3](https://github.com/agent-teams-ai/agent-runtime/blob/2a965b393bb95a97db20858240cb4394b035624e/docs/architecture/capacity-admission-delivery-plan.md) owns bounded control budget. A: if selected remote adapter requires polling, use bounded backoff/long poll or existing capability-qualified persistent transport only when needed; separately account live remote commands and preserve stop/custody proof (U8/N8/C3: reasonable fit, real transport and budget measurements needed). B: retain local baseline; defer command-managed polling profile, or bound supported remote concurrency conservatively before promising it (U9/N8/C1: no new transport machinery, narrower availability). No universal bridge, second scheduler or published field. Late exposure: transport capability/deadline and stop receipt contract; internal polling algorithm is reversible. Smallest falsifier: disposable selected remote target, several idle sessions, delayed request, cancel while idle wait in progress and unrelated control request under load; verify bounded actual command/connection count, configured request deadline, no post-stop new handling, remote command settled or explicitly unknown, independent control progress. Positive control normal request and unsupported capability refusal. Prerequisites: selected adapter, explicit control envelope and deadline, verified target cancellation semantics. No exact effort estimate until profile chosen.

Both notes received separate diagnosis and necessity self-critique; no independent review, test execution, product qualification, or owner decision.

### D5/M5/E1 — a qualified workspace dependency is not the installed release dependency (2026-12-08)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Already covered/prove for the existing artifact-consumer boundary, open question for actual server/driver qualification. P1 before freezing supported install paths and dependency custody; potential P0 if connection loss crashes a promised durable server profile.

**Diagnosis challenge.** [Paperclip #23993](https://github.com/paperclipai/paperclip/issues/23993) reports two crashes on npm v2026.1202.0 (Node 24.18.0, external PostgreSQL) following session termination and a [separate comment](https://github.com/paperclipai/paperclip/issues/23993#issuecomment-7504455274) reports embedded PostgreSQL/Linux/Node 24.22.2 with npm driver 3.4.10 and similar process exit. In-flight work loss is reported, not proof of lost durable committed records. Tagged [1ffe1fec manifest](https://github.com/paperclipai/paperclip/blob/1ffe1fecb0d2dab06987d89069fe502842f75d9b/packages/db/package.json#L37-L55) and [current master 508f855 manifest](https://github.com/paperclipai/paperclip/blob/508f85525686cf5fbde0e984c8e3a2b87859904c/packages/db/package.json#L37-L55) list embedded-postgres as bundled, postgres as ordinary ^3.4.9; [tagged preparation L357–412](https://github.com/paperclipai/paperclip/blob/1ffe1fecb0d2dab06987d89069fe502842f75d9b/scripts/prepare-bundled-package.mjs#L357-L412) applies repository patches to selected bundled dependencies. [Current patch](https://github.com/paperclipai/paperclip/blob/508f85525686cf5fbde0e984c8e3a2b87859904c/patches/postgres%403.4.9.patch) resets connection state and rejects queued queries on closure in both entrypoint families. This supports packaging mismatch; exact registry tarball bytes and actual runtime crash not independently inspected/reproduced. [Closed unmerged #18496, head dd244672](https://github.com/paperclipai/paperclip/pull/18496/files): seven changed files, four substantive packaging/resolution/test patches inspected (install.ts, postgres-driver-integrity.ts, postgres-driver-integrity.test.ts, postgres-patch-packaging.test.mjs). It packs patched driver into a git-ref payload root, checks four hashes and ESM/CJS resolution from CLI, db and installed Drizzle callers, tests rejection of changed bytes and packed workspace parity. The latter test expressly keeps postgres an ordinary dependency of db/CLI; the proposed git-ref path is not a repair for ordinary npm release consumption. Its exact-one-copy and rejection of linked packages/files (with verified in-payload npm .bin link exception) is a choice for that payload, not universally necessary. Pinning an unpatched registry version alone does not install patched bytes. No shipped fix established.

**Necessity challenge.** Accepted [Orchestrator ADR-0036](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/decisions/0036-typescript-sdk-publication-format.md) already mandates actual packed SDK and real-consumer tests; open [OD-008](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/open-decisions/OD-008-sdk-publication.md) retains publication and compatibility choices. That is SDK scope, not proof of server dependency parity. Actual [Foundation #483](https://github.com/agent-teams-ai/engineering-foundation/pull/483/files) at e0decb54bb3a1b964cebd5c84044d262918a7880 includes changes to pack-test.mjs, registry-install-e2e.mjs and dependency-fixture tests; three selected patches inspected: the packed and registry lanes invoke the Linux x64 browser qualification; fixture tests distinguish verified self-bin links from unverified nested dependency trees. This is not a PostgreSQL closure/termination test. [Orchestrator #160](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/160/files) at 8424c4f739e615d3966d15f54333d10621950bc8 uses an actual blocked read and drain in a disposable installed fixture, not a registry release connection-loss witness. A: reuse each selected release owner's actual consumer fixture with safety-relevant dependency identity and behavioral recovery check only if that dependency is patched or otherwise differs between source and distribution (U9/N8/C3: direct fit, distribution-specific proof needed). B: prefer an upstream released dependency with the required behavior, no private patch or custom bundling; still test the selected installed artifact in existing owner lane (U9/N8/C1: simpler if available and qualified). Do not infer that our selected MikroORM/pg or other adapter has this postgres.js defect; no package manager mandate, generic gate, checksum registry or dependency change proposed. Falsifier: install the selected artifact using its actual supported installer in a disposable fixture; confirm the safety-relevant resolved code from actual consumer, interrupt a test-owned DB connection during a pending operation, verify bounded truthful disposition, process survival where promised (or documented durable recovery), and subsequent independent healthy work; if outcome is ambiguous, reconcile original identity rather than replay blindly. A deliberately unqualified dependency closure must not be advertised as the tested release. Prerequisites: selected server/SDK release profile, actual adapter and existing publication owner, known patched/unpatched behavior. Late exposure: supported distribution topology, transitive resolution and rollback/provenance; avoid extra artifact systems. LOC/days unknown until concrete distribution and fixture selected. Two self-critique passes; no independent execution, review or qualification.

### P-1 / E3/E4/D5 — same-run bootstrap recovery must retain the only dirty workspace (2026-12-08)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Already covered/prove for allocation and custody invariants; the supported remote-resume profile and recovery evidence remain owner work. P1 before freezing workspace/allocation and recovery references; potential P0 only if a promised preservation guarantee loses the last copy.

**Report and diagnosis challenge.** [Paperclip #24151](https://github.com/paperclipai/paperclip/pull/24151) describes a staging SIGTERM after remote workspace preparation but before runner bootstrap completed (reported release `64a5636312364bf83d9be7adcbf10d6e6a1681a4`); same-run restart acquired B although A retained its dirty copy, then refused preparation. Separate recovery reportedly saved A and a new run succeeded. This is delayed progress with a useful preservation guard, not observed data loss. The historical merged [#23912](https://github.com/paperclipai/paperclip/pull/23912/files) (both changed files inspected) reports three similar restart failures, adds only a stable 409 conflict code and tests same-run replacement refusal; it does not repair bootstrap recovery. The merged repair [head c4484b85](https://github.com/paperclipai/paperclip/commit/c4484b85d2b3153805c68377987e83112d1bb685), [merge/current master 508f8552](https://github.com/paperclipai/paperclip/commit/508f85525686cf5fbde0e984c8e3a2b87859904c), both changed files inspected: [workspace selection](https://github.com/paperclipai/paperclip/blob/508f85525686cf5fbde0e984c8e3a2b87859904c/server/src/services/heartbeat/workspace-preparation.ts#L1644-L1685) adds a retained-lease selection branch for same-run incomplete bootstrap, dirty own writer, matching sandbox environment, excluding plugin recovery; the pre-existing same-run resume branch remains distinct; a recognized gone-lease error permits ordinary acquisition, other errors propagate. Three focused selection tests stop at acquisition; fourth [assembled workspace test L3001–3059](https://github.com/paperclipai/paperclip/blob/508f85525686cf5fbde0e984c8e3a2b87859904c/server/src/services/heartbeat/workspace-preparation.test.ts#L3001-L3059) uses real DB/realization and local files with simulated provider acquisition and target resolution, asserting one retained lease, surviving bytes and unchanged dirty authority. [Reviewer discussion](https://github.com/paperclipai/paperclip/pull/24151#discussion_r4834629570) clarifies that interrupted-runner Stop and subsequent bootstrap are outside this test. The author cites existing separate executor tests; not independently inspected here. No independent test execution, actual staging redeploy or first repaired release verified. Lease expiry/mismatch is not generally proof that external resources or unsaved bytes are gone: do not transplant the provider-specific fallback predicate as authority.

**Necessity challenge / alternatives.** Current [OD-050](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/open-decisions/OD-050-execution-directory-allocation-envelope-and-release.md) is open, explicitly retains opaque references and refuses reuse of a possibly live writable allocation; [Runtime architecture program](https://github.com/agent-teams-ai/agent-runtime/blob/2a965b393bb95a97db20858240cb4394b035624e/docs/architecture/agent-runtime-architecture-program-plan.md) assigns workspace/artifact custody and recovery-only handles to existing owners. A: reuse those owners to reconcile same-operation allocation and proven writer/lease/generation before resuming; retain dirty bytes, prove old process state separately, refuse/quarantine uncertainty (U9/N8/C3: direct fit; adapter-specific persistence and actual fencing still need proof). B: initial supported profile only clean/recoverable restart; retain the dirty allocation for explicit recovery, refuse automated replacement until saved or owner resolves (U9/N8/C2: simpler, lower availability). No automatic reattachment across owners, new sandbox manager, or general migration service. Late exposure: durable allocation and workspace version identity, recovery reference and ownership transfer semantics. Prerequisites: declared remote profile, owner-local reattach/retained custody capability, durable dirty-work evidence and current authority. Falsifier: interrupt accepted same-run startup after the only copy is dirty; restart with an alternate available allocation. Assert either same authorized allocation with old runner settlement and preserved bytes, or truthful held/recovery state; no replacement writer or deletion until the owner proves safety. Negative controls: another writer, changed environment, lease uncertainty; positive clean allocation. Production/test LOC and days not estimated: profile/adapter and implementation seam are open in the existing OD; no incremental architecture change selected. Two self-critique passes; independent review and product qualification outstanding.

### P-4 / E2/C2/M5 — uncertain effect fences follow proven conflict scope, not merely a tool route (2026-12-08)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Open question needing targeted owner-local evidence; preserve conservative unknown-outcome protection, not a new accepted receipt schema. P1 before freezing effect identity/fingerprint and conflict scope; potential P0 only if relaxing a fence permits repeating an ambiguous consequential effect.

**Report and diagnosis challenge.** [Paperclip #23228](https://github.com/paperclipai/paperclip/issues/23228) reports an unresolved earlier mutation blocks different resource IDs behind the same API operation on the same task; separately a rejected upload after reservation leaves a pending receipt. The [automated triage comment](https://github.com/paperclipai/paperclip/issues/23228#issuecomment-7432367214) proposes target-scoping first, not a maintainer adoption or implemented fix. At master [508f8552, recovery receipt reader](https://github.com/paperclipai/paperclip/blob/508f85525686cf5fbde0e984c8e3a2b87859904c/server/src/services/recovery-effect-receipts.ts#L63-L107), recovery ancestry must exist, source rows are scoped to company/task and earlier run or ancestry, operationId filters uncertain receipts before digest is used for successful exact ancestral calls; unresolved matching operation returns unknown. [Reservation and dispatch L1427–1461](https://github.com/paperclipai/paperclip/blob/508f85525686cf5fbde0e984c8e3a2b87859904c/server/src/services/native-runtime/paperclip-runner-tool-authority.ts#L1427-L1461) checks dispatchability before reservation (counterevidence to a blanket preflight claim), then commits pending before awaiting execute; [file preparation and dispatch L294–354](https://github.com/paperclipai/paperclip/blob/508f85525686cf5fbde0e984c8e3a2b87859904c/server/src/services/native-runtime/runner-api-client.ts#L294-L354) can throw during file read/size check or beforeDispatch before fetch. Actual reporter reproduction not executed. Historical merged [#21522](https://github.com/paperclipai/paperclip/pull/21522/files), [head 55ab9cd0](https://github.com/paperclipai/paperclip/commit/55ab9cd02aa2dcb0724c4d554ce1bc430f269b12), introduced server-status settlement and board-user supersession; inspected middleware, receipt/dispatch/client and task-retry test patches (all eight changed files retrieved). Middleware records final status asynchronously with a logged failure path; [task-retry tests](https://github.com/paperclipai/paperclip/blob/508f85525686cf5fbde0e984c8e3a2b87859904c/server/src/services/task-retry.test.ts#L1172-L1195) distinguish recorded success/rejection, no matching outcome and unknown; that is not atomic domain-effect proof. Unsettled unknown still fences by operation in current source. No specific #23228 fix or first repaired release located. The preceding #24124 entry already handles pre-send versus unknown; the distinct question here is whether independently safe targets can make progress while A is unknown. Different path IDs do not necessarily imply independent effects (shared quotas, parent aggregate, aliases or cross-resource side effects). Conversely, new idempotency keys do not clear a prior unresolved effect.

**Necessity challenge / alternatives.** Accepted [Eventing and Reliability](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/architecture/eventing-and-reliability.md) defines durable handling, idempotency scope, semantic fingerprint/retention and explicit unknown outcomes; open [OD-004](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/open-decisions/OD-004-runtime-capability-ports.md) and current [Runtime program](https://github.com/agent-teams-ai/agent-runtime/blob/2a965b393bb95a97db20858240cb4394b035624e/docs/architecture/agent-runtime-architecture-program-plan.md) retain original-operation recovery and one-shot dispatch. A: existing effect owner supplies semantic conflict scope only for a declared tool/operation whose independence is established; keep original semantic fingerprint, durable receipt and conservative unknown fallback for legacy or unresolved targets (U8/N8/C4: narrower denial can help progress; resource alias/overlap proof and retained recovery horizon are prerequisites). B: no change to conservative operation-scope fence for opaque third-party writes; keep bounded refusal, reads and other known-independent work, require reconciliation before repeat (U9/N8/C1: simplest safe supported profile; reduced availability). Do not add a universal target digest, automatic receipt deletion or generic tool effect service; a local failure proof must exclude any prior invocation, not just observe a thrown exception. Late exposure: public semantic identity, retained receipt schema, migrations of unresolved records and the independently promised progress boundary. Falsifier in disposable synthetic owner fixture: A has ambiguous effect; retry same effect with altered call ID, assert no duplicate; B with proven disjoint scope proceeds only if promised; alias/shared-aggregate C and missing legacy scope fail closed. Pre-dispatch local refusal produces zero provider calls and truthful owner evidence; crash after dispatch remains unknown. [Runtime #273 exact head](https://github.com/agent-teams-ai/agent-runtime/tree/b0f235b20de215a236a09c5fad1c156c5be9314d) is a TEST-only second-Host dispatch claim and boot-bound proof refusal; actual four-file patch inspected, no external egress or scope-independence guarantee proven. No LOC/day estimate until a concrete owner operation with demonstrable disjointness is selected; do not reopen the general receipt contract. Two self-critique passes; independent review and product qualification outstanding.

### P-1 / E3/E4/C2 — inaccessible remote account is not proof of stopped work (2026-12-08)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Already covered/prove for physical custody and explicit uncertainty; open question for recovery when the original remote identity is permanently inaccessible. P1 before freezing retirement/occupancy and recovery receipts; potential P0 if premature release allows two writers.

**Diagnosis challenge.** [Paperclip #24159](https://github.com/paperclipai/paperclip/issues/24159) describes a proposed, not shipped, SSH Stop path in open [#23460](https://github.com/paperclipai/paperclip/pull/23460/files) (head [ec3385f9](https://github.com/paperclipai/paperclip/tree/ec3385f980714d37929ec3c4b52408fcef21a545), 12 changed files, inspected environment-runtime, ssh-run-termination and two relevant test patches) and [#23459](https://github.com/paperclipai/paperclip/pull/23459/files) (head [3236c2ad](https://github.com/paperclipai/paperclip/tree/3236c2ad7a00c3621464af30e376621faf91cde4), six changed files, inspected environment-runtime and stop test). Both patches catch transport/proof failures, release the row with failed cleanup and no new termination receipt, then throw; they do not distinguish account absent from other pre-session failures. [Current master SSH release L1269–1271](https://github.com/paperclipai/paperclip/blob/508f85525686cf5fbde0e984c8e3a2b87859904c/server/src/services/environment-runtime.ts#L1269-L1271) just releases the lease. [Current stop predicate L15–45](https://github.com/paperclipai/paperclip/blob/508f85525686cf5fbde0e984c8e3a2b87859904c/server/src/services/agent-execution-stop.ts#L15-L45) includes every associated lease, checks failed/pending cleanup, and separately refuses a cancelled remote run lacking a termination receipt. [Sweep L1905–1915](https://github.com/paperclipai/paperclip/blob/508f85525686cf5fbde0e984c8e3a2b87859904c/server/src/services/heartbeat/recovery.ts#L1905-L1915) selects pending_cleanup; not all failed leases qualify. Hence the [author's suggested release without success/failure or receipt](https://github.com/paperclipai/paperclip/pull/23460#issuecomment-7506650047) is not by itself sufficient for a cancelled remote run under the current predicate. It also cannot prove physical absence: account removal can leave existing processes or outstanding external effects. The patch tests inspect local supervisor descendants, identity mismatch and proof shape, not a real missing remote account through the pause/recovery caller. An [automated review](https://github.com/paperclipai/paperclip/pull/23460#discussion_r4769876077) separately questions launch coverage; not independently resolved in this batch. No reproduction of permanent pause, full integration fix or released repair established. Keep the refusal on uncertain live hosts; do not store raw SSH errors.

**Necessity challenge.** Current [OD-050 L46–53, L119–135](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/open-decisions/OD-050-execution-directory-allocation-envelope-and-release.md) (open) refuses reuse of possibly live writable allocations; [Runtime C0–C3 L293–299](https://github.com/agent-teams-ai/agent-runtime/blob/2a965b393bb95a97db20858240cb4394b035624e/docs/architecture/capacity-admission-delivery-plan.md#L293-L299) retains unresolved obligations. A: reuse current custody owner; keep uncertain old execution quarantined, expose an actionable unresolved disposition, permit independent work only where existing occupancy and authority contracts prove it safe, and reconcile with verified infrastructure/receiver evidence before reuse (U9/N8/C3: safety fit, provider-specific recovery and progress unproved). B: restricted initial remote profile with explicit unsupported recovery, bounded refusal/manual owner recovery and no automatic same-agent successor (U9/N8/C2: simpler and safe, lower availability). Do not substitute a missing-login signal, lease age, or administrator acknowledgement for physical Stop. No new cleanup service, receipt type or owner decision. Falsifier: after accepted execution, revoke only its login in an isolated synthetic adapter fixture while its process may still be live; existing owner must report unresolved custody, not successful termination or safe reuse; a separate eligible scope can progress where promised; later verified physical absence and effect reconciliation settle original obligation once. Positive/negative controls: definitely never dispatched vs permission/transport failure vs verified termination; no raw credentials exposed. Late exposure: persisted custody/recovery identity, occupancy and retirement contract; prerequisite selected remote adapter and its supported recovery evidence. LOC/days not estimable before that profile is chosen. Two self-critique passes; independent review and product qualification outstanding.

### P-1 / E2/C2/S4 — deterministic preparation refusal is not transient provider failure (2026-12-08)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Minimal profile-conditional acceptance refinement to existing retry and isolation contracts, not an implementation authorization. P1 before freezing error semantics and retry-budget attribution; reported impact is bounded wasted attempts and delayed configuration repair, not demonstrated model spend or isolation breach.

**Diagnosis challenge.** [Paperclip #24155](https://github.com/paperclipai/paperclip/issues/24155) reports npm 2026.1203.0-beta.0, Linux/bubblewrap, claude_local with workspace filesystem restriction plus writable extra path outside its allocated workspace: config save accepted; attempt failed before model invocation; one automatic retry observed and cancelled. Current master [508f8552, sandbox L359–379](https://github.com/paperclipai/paperclip/blob/508f85525686cf5fbde0e984c8e3a2b87859904c/packages/adapter-utils/src/local-process-sandbox.ts#L359-L379) throws plain Error if writable extra path is neither within workspace nor outbound restore mapping; [Claude adapter L590–613](https://github.com/paperclipai/paperclip/blob/508f85525686cf5fbde0e984c8e3a2b87859904c/packages/adapters/claude-local/src/server/execute.ts#L590-L613) supplies extraPaths but no outboundRestorePaths in this local-only branch. [Linux regression L152–170](https://github.com/paperclipai/paperclip/blob/508f85525686cf5fbde0e984c8e3a2b87859904c/packages/adapter-utils/src/local-process-sandbox.test.ts#L152-L170) asserts rejection of the unmapped path; valuable safety behavior, not evidence of correct retry classification. [Retry selection L503–588](https://github.com/paperclipai/paperclip/blob/508f85525686cf5fbde0e984c8e3a2b87859904c/server/src/services/heartbeat/retries.ts#L503-L588) excludes some deterministic codes and honors explicit/recovery lanes; otherwise uses bounded transient lane (base delays L152–163 are 30/60 seconds, with further guards). This supports the reported failure mode, but the full exception-to-persisted-code path and exact published beta bytes were not independently traced or run. No related repair PR/release located in bounded search; issue had no comments at readback. No inference of infinite retry, token consumption or universal impossibility: relative workspace and declared mapping may differ on a later, explicitly authorized attempt.

**Necessity challenge.** [Runtime boundary L82–93](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/architecture/runtime-boundary.md#L82-L93) assigns business retry policy to Run Orchestration, technical refusal/enforcement to AR; [OD-050 L94–99](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/open-decisions/OD-050-execution-directory-allocation-envelope-and-release.md#L94-L99) requires qualified enforcement or refusal; [Eventing L543–548](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/architecture/eventing-and-reliability.md#L543-L548) preserves one logical retry budget. A: reuse existing typed refusal/result mapping, evaluate dynamic workspace-dependent validity at actual admission (optional early static validation), distinguish deterministic unchanged-config refusal from transient or uncertain execution; do not automatically repeat an unchanged known-invalid operation (U9/N8/C3: strong fit, actual adapter classification and custody still need proof). B: restrict initial adapter profile to declared workspace/read-only extra resources, refuse unsupported writable mapping, omit new retry specialization if existing owner-local policy already refuses these cases (U9/N9/C1: narrow safe contract, reduced flexibility). No general validation registry, new protocol field or automatic blanket retry of local errors. Falsifier: configured unsupported writable destination yields zero provider invocations and explicit refusal, no automatic unchanged-config successor, no leaked reservation or write; a corrected and currently authorized revision may start through normal admission. A transient infrastructure refusal follows the existing bounded policy, while an uncertain post-dispatch result is reconciled rather than relabeled configuration error. Prerequisite actual selected adapter and authorized workspace mapping. Late exposure: public error/receipt semantics and durable retry accounting; LOC/days unknown until a concrete uncovered mapping is demonstrated. Two self-critique passes; independent review and product qualification outstanding.

### E5/E1/P-1 — accepted result and recovery finalization must retain the same required provenance (2026-12-08)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Open question needing targeted source and acceptance evidence. P1 before freezing durable result/provenance envelopes; P0 only if a required authority or settlement fact is lost and an unsafe decision follows.

**Diagnosis challenge.** [Paperclip #23224](https://github.com/paperclipai/paperclip/issues/23224) reports 80 of 254 reviewer chat runs with usage in a 16-hour deployment window lacking normal run-boundary metadata after accepted native result and workspace copy-back failure. Counts and sampled correlation are author-reported, not a measured incidence rate for other deployments. At [master runtime-execution L1319–1328](https://github.com/paperclipai/paperclip/blob/508f85525686cf5fbde0e984c8e3a2b87859904c/server/src/services/heartbeat/runtime-execution.ts#L1319-L1328) scheduling finalization throws a distinct error; [heartbeat L4039–4074](https://github.com/paperclipai/paperclip/blob/508f85525686cf5fbde0e984c8e3a2b87859904c/server/src/services/heartbeat.ts#L4039-L4074) writes a lifecycle event, explicitly distinguishes retained result/copy-back and returns without ordinary completion. [Ordinary completion L685–764](https://github.com/paperclipai/paperclip/blob/508f85525686cf5fbde0e984c8e3a2b87859904c/server/src/services/heartbeat/run-completion.ts#L685-L764) includes session/freshness, provider information and exit code. Separate [native finalization work L95–102](https://github.com/paperclipai/paperclip/blob/508f85525686cf5fbde0e984c8e3a2b87859904c/server/src/services/native-runtime/native-workspace-finalization-work.ts#L95-L102) delegates failure settlement to durable owner; [native finalizer](https://github.com/paperclipai/paperclip/blob/508f85525686cf5fbde0e984c8e3a2b87859904c/server/src/services/native-runtime/native-run-finalizer.ts) selected terminal writes inspected, not all earlier receipt writers and all successful recovery paths. Counterevidence: [ordinary completion test L596–616](https://github.com/paperclipai/paperclip/blob/508f85525686cf5fbde0e984c8e3a2b87859904c/server/src/services/heartbeat/run-completion.test.ts#L596-L616) preserves newer native usage and freshness when ordinary completion is invoked; durable usage and accepted result can exist independently of presentation metadata. Missing display field does not prove loss of actual provider result, money or authority. No fix/release located, issue discussion empty, exact incident version and full current missing-field set unknown. No independent execution.

**Necessity challenge.** Existing [Runtime architecture program](https://github.com/agent-teams-ai/agent-runtime/blob/2a965b393bb95a97db20858240cb4394b035624e/docs/architecture/agent-runtime-architecture-program-plan.md) retains one-shot dispatch and uncertainty/recovery evidence; [Execution Observation L48–54, L86–95](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/domain/contexts/execution-observation/README.md#L48-L95) owns authorized interpretation, not technical truth or billing. A: keep required execution provenance with its original owner and stable identity before result handoff; recovery reads same authoritative facts and preserves explicit unknowns; project through existing evidence route (U8/N8/C3: strong conditional fit; exact required fields and source owner still need verification). B: keep minimal supported receipt/diagnostic profile; omit nonrequired freshness/session details with explicit unavailable indication where contract requires it, no new provider invocation to fill gaps (U9/N8/C1: narrow and honest, less insight). Do not copy arbitrary adapter DTOs or add a second completion store. Smallest falsifier: accept one synthetic provider result with known configuration revision and usage receipt; interrupt only workspace finalization, restart/recover original operation; required provenance remains readable or explicitly unknown per contract, no fabricated freshness, no second provider turn or duplicate debit, workspace failure stays distinct from accepted result. Positive ordinary completion and unknown provenance controls. Prerequisite selected owner receipt, supported recovery profile and required vs optional provenance inventory. Late exposure: durable result/session identity, read schema and reconciliation semantics. LOC/days unknown until an actual uncovered required field is established. Two self-critique passes; independent review and product qualification outstanding.

Actual [Runtime #273](https://github.com/agent-teams-ai/agent-runtime/tree/b0f235b20de215a236a09c5fad1c156c5be9314d) four-file TEST-only patch was re-read for all three notes: a second boot cannot obtain the committed dispatch proof or bind Host A's proof in its local cut; parent control shows A still binds and the stored claim remains unchanged. No real remote Stop, provider configuration rejection, workspace finalization or provenance recovery is exercised; do not extrapolate M08 or ordinary qualification.

