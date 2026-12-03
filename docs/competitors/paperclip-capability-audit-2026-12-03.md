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
