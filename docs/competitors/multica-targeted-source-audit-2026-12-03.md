---
id: research.competitors.multica-2026-12-03
type: research
status: active
owner: research/maintainers
summary: Pinned work lifecycle, agent runtime and extension audit; failure scenarios, coverage against current owner decisions and owner-routed gaps.
---

# Multica targeted source audit — 2026-12-03

## Scope and status

**Subject.** [Multica](https://github.com/multica-ai/multica) at
[`1845e9b4`](https://github.com/multica-ai/multica/tree/1845e9b414e87de1ef80c1296a37ddb8fe853752)
(commit 2026-12-03 08:11 UTC). Multica is a source-available shared task board
where people and AI coding agents work issues together. A Go server owns
issues, a task queue and workflows. A local daemon runs the user's agent CLIs
(Claude Code, Codex and about 30 others) and reports back.

**Our side.** Orchestrator `origin/main`
[`a66e4da`](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/a66e4da),
agent-runtime `origin/main`
[`2e4d132a`](https://github.com/agent-teams-ai/agent-runtime/tree/2e4d132a),
this repository at `a88eec6`. This is the first Multica entry in the corpus.

**Method.** Source reading only, in three dimensions: work coordination
lifecycle, agent execution runtime, and extensibility and platform boundaries.
No Multica build, script, test or binary was run, and no defect was exploited.
Labels: **[S]** inspected source, **[D]** Multica documentation claim,
**[I]** inference. Our coverage was checked by keyword search over the owner
repositories' `docs/` plus full reads of the hit documents. A missing search
hit is weak evidence; some of our documents are in Russian and may have been
missed.

**Status.** Research input, not an owner decision. It adopts nothing, adds no
release gate and changes no score. Every gap below names the owner that would
decide it.

## Evidence and counterevidence

Multica paths are relative to `server/` unless they start with `apps/` or
`packages/`. Line numbers refer to the pinned commit.

### Work coordination lifecycle

- **Queue and claim [S].** `agent_task_queue` with statuses queued, deferred,
  dispatched, running and terminal states (`migrations/109`, `128`). Claim uses
  `FOR UPDATE SKIP LOCKED`, requires a fresh runtime heartbeat and the agent's
  current runtime, and serializes per (issue, agent)
  (`pkg/db/queries/agent.sql:877-942`). `dispatched_at` acts as a claim
  generation, checked by compare-and-swap on start
  (`internal/handler/daemon.go:5023-5042`).
- **Dedup and coalescing [S].** A unique index allows one pending task per
  (issue, agent, thread) (`migrations/452`). New comments merge into the
  pending task (`agent.sql:1908`, `:2009`), and the delivered-comment receipt
  uses a generation compare-and-swap (`agent.sql:944-967`).
- **Liveness [S].** A running task has no lease of its own. The runtime
  heartbeat (15 s [D]) is the signal. The sweeper fails running work only after
  a 3 h reconnect grace (`cmd/server/runtime_sweeper.go:38-47`). A restarting
  daemon fails its own leftover tasks, which then retry as new rows
  (`agent.sql:1371`).
- **Side-effect fencing [S].** Each task gets a token that stops working when
  the task row is terminal, checked at query time
  (`pkg/db/queries/task_token.sql:6-21`). Late completions of a superseded row
  are fenced by `WHERE status='running'` (`agent.sql:1151-1173`).
- **Workflow handoff [S].** Statuses carry handlers (agent, squad, member,
  lead, creator). Entering a status reassigns and enqueues, keyed by issue
  revision, so a replay is a no-op (`internal/issueworkflow/issueworkflow.go`,
  `pkg/db/queries/workflow_handoff.sql:9-11`). Blockers are consumed inside the
  enqueue transaction (`pkg/db/queries/issue_blocker.sql:40-60`).
- **Autopilot [S].** Scheduled runs are unique on (trigger, planned time)
  (`migrations/124`). Webhook runs are deduplicated only when the provider
  supplies an ID (`migrations/093`). The first concurrency policy was removed:
  "skip had orphan bug, queue didn't actually queue, replace didn't cancel
  running tasks" (`migrations/043_fix_orphaned_autopilot_runs.up.sql`).
- **Completion [S].** Run success does not change issue status: "the agent
  manages it via the CLI" (`internal/service/task.go:4940`).

### Agent execution runtime

- **Adapters [S].** One broad `Backend.Execute` interface with optional
  capability fields on `Session` (`pkg/agent/agent.go:19`, `:221-271`) and a
  31-way constructor switch (`agent.go:522-600`). Provider names still appear
  in about 84 places in the daemon and execution environment, and `Result`
  carries provider-private fields.
- **Supervision and liveness [S].** Process-group SIGTERM/SIGKILL on Unix and
  Job Objects on Windows (`internal/daemon/processtree/`). No wall-clock cap
  by default; instead an idle budget (2 h), a tool budget, a Codex semantic
  inactivity budget (10 min) and handshake/first-turn budgets
  (`internal/daemon/config.go:30-64`). Idle time uses an awake clock, so host
  sleep is not silence (`pkg/agent/agent.go:243`). Comments record the idle
  limit rising from 5 min to 2 h after it killed real work.
- **Resume [S].** The provider session id is stored on the task row
  mid-flight. Resume refusal is classified permanent, transient or
  undetectable per provider (`agent.go:367-520`). A fresh session after a
  refused resume shows the user a continuity notice
  (`internal/daemon/daemon.go:10175`).
- **Warm processes [S].** Claude and Codex processes stay alive between turns.
  Per-task credentials never enter the long-lived process: they pass through a
  whitelisted per-turn environment file (`pkg/agent/warm_pool.go:62-67`,
  `task_env_file.go:19-33`).
- **Workspace [S].** A bare repo cache plus one git worktree per task, reused
  per issue. Local-directory mode replays the user's uncommitted work into the
  worktree, never writes the user's directory, saves leftovers to commits or
  hidden refs, and keeps the worktree when that save fails
  (`internal/daemon/execenv/local_worktree.go`).
- **Isolation [S].** None by design. Claude runs with
  `--permission-mode bypassPermissions` (`pkg/agent/claude.go:1545`), Codex
  with `danger-full-access`, and the child inherits the daemon environment.
  The documented boundary is the OS user, container or VM [D].
- **Upgrades [S].** The daemon advertises capability strings that the server
  checks before using a feature (`pkg/protocol/messages.go`). Self-update
  verifies only the SHA-256 from the same release's `checksums.txt`, without a
  signature (`internal/cli/update.go:203-260`).

### Extensibility and platform boundaries

- **Plugin contract [S].** Manifest v1 with a closed scope list plus
  parameterized `net:<host>` scopes (`pkg/plugincontract/manifest.go:90-131`).
  A hook URL must be HTTPS on a host that exactly matches a `net:` scope
  (`:755-781`). A host capability table rejects manifests that declare
  anything the build cannot run, listing all missing items.
- **Install and consent [S].** Bundles become immutable versions. Install is a
  preview (manifest, scopes, digest, added scopes on upgrade) followed by an
  install bound to the same version id (`internal/service/plugin.go:155-176`).
  The code states there is no signature, trust tier or publisher verification.
  Multica never runs third-party backend code: hooks are HMAC-signed HTTP or
  MCP calls to the author's infrastructure through an SSRF-guarded client.
- **MCP tool pinning [S].** MCP tools are adopted only after a human approval
  that pins tool names and a schema digest
  (`internal/service/plugin_mcp_transport.go:24,85,214`).
- **UI plugins [S].** Dedicated content origin, nested iframe with
  `sandbox="allow-scripts"` and no same-origin, 2-minute launch tokens, CSP
  `connect-src` built from the `net:` scopes
  (`internal/service/plugin_surface.go:160-291`).
- **Human and agent actors [S].** Plugin administration requires owner/admin
  and `RequireHumanActor` (`cmd/server/router.go:2021-2083`). A request is
  machine only when it presents a task token; unknown sources stay
  human-equivalent (`internal/handler/actor_guards.go:40-49`).
- **Skills [S].** Imports resolve the default branch of GitHub, skills.sh or
  ClawHub sources and record no commit or digest; refresh pulls the current
  head (`internal/service/skill_refresh.go:26-29`). Skill routes do not require
  a human actor (`router.go:2747-2765`).
- **Open core and tenancy [S].** `server/ee` registers through an extension
  package, and `TestOpenSourceCodeDoesNotImportEE` enforces import direction.
  Entitlement limits fail open when the cloud entitlement service is
  unavailable (`internal/entitlement/doc.go`). Tenant isolation rests on
  `workspace_id` predicates; no migration enables row-level security [I].

### Strengths worth studying

| ID | Pattern | Evidence |
| --- | --- | --- |
| MU-S1 | Database-enforced one-pending-task dedup with comment coalescing and a generation-fenced delivery receipt | `migrations/452`, `agent.sql:944-967` |
| MU-S2 | Revision-keyed workflow handoffs and lease-token-fenced scheduler jobs; replays are no-ops | `workflow_handoff.sql`, `internal/scheduler/db_ops.go` |
| MU-S3 | Task credential valid only while its task row is live, checked at query time | `task_token.sql:6-21` |
| MU-S4 | Liveness by silence and tool budgets on a sleep-aware clock, not wall time | `internal/daemon/config.go:30-64`, `agent.go:243` |
| MU-S5 | Resume refusal classified permanent, transient or undetectable, with a user-visible continuity notice | `agent.go:367-520`, `daemon.go:10175` |
| MU-S6 | Warm processes without stale credentials through a per-turn environment file | `warm_pool.go`, `task_env_file.go` |
| MU-S7 | The inspected normal finalization path saves selected work in commits or hidden refs and leaves the worktree in place if that save fails | `execenv/local_worktree.go`, `LocalWorktree.Finalize` |
| MU-S8 | Install fails on unsupported contributions; consent bound to an immutable version and digest with added-scope display | `pkg/plugincontract`, `service/plugin.go:155-176` |
| MU-S9 | One `net:` declaration drives consent text, hook URL validation and iframe CSP | `manifest.go:755-781`, `plugin_surface.go:271-291` |
| MU-S10 | MCP tools pinned by name and schema digest; changed tools stay inert until re-approved | `plugin_mcp_transport.go` |

### Defects and risks

| ID | Finding | Basis | Failure scenario |
| --- | --- | --- | --- |
| MU-D1 | Owner credential reachable by agents | [S] token in `~/.multica/config.json` (`internal/cli/config.go:13-27`); agents run as the same user with the real HOME; [I] exploit | A prompt-injected run reads the file and calls admin routes; the server treats the owner token as human, so `RequireHumanActor` and plugin consent no longer separate agents from people |
| MU-D2 | Unauthenticated daemon shutdown | [S] `POST /shutdown` on `127.0.0.1` checks only the method (`internal/daemon/health.go`, `shutdownHandler`) | Any local process, and possibly a browser page through a simple cross-origin POST unless private network access checks block it, stops the daemon; in-flight runs fail on restart and are paid for again |
| MU-D3 | Unpinned skill supply chain | [S] default-branch import, no commit or digest recorded | An upstream force-push or account takeover reaches every bound agent on the next refresh with no record of what changed |
| MU-D4 | Shared skills writable through agent runs | [S] skill routes accept task tokens; [I] reach | An admin-originated run rewrites a workspace skill; the change reaches all agents bound to it |
| MU-D5 | One runtime identity per machine | [S] `internal/daemon/identity.go:20-27`, no boot id or epoch on runtime rows; [I] scenario | A second profile or a cloned home directory starts, recovers "orphans" and fails the live tasks of the first daemon, whose agents keep running until their next poll |
| MU-D6 | Blind status writes | [S] the CLI status update sends no expected revision although the query supports one | Concurrent forward and back transitions from two agents: last writer wins, each write triggers its own handoff |
| MU-D7 | Generation checked only on start | [S] fail and complete paths are not generation-fenced; the legacy start path skips the check | A stale attempt can still complete or fail a row it no longer owns |
| MU-D8 | Adapter interface erosion | [S] provider-private result fields, provider branches in the daemon | Adding a CLI changes daemon code, not just an adapter |
| MU-D9 | Deliberate tradeoffs | [S] no sandbox and full inherited environment; entitlement fails open; app-only rollback because down migrations destroy data | Record as context, not as defects to copy |

### Coverage against our current owner decisions

Here, covered means coverage in the cited design or contract, not implemented
or qualified product behavior. Partial and gap identify the bounded owner
question or missing witness found in this audit, not the absence of an entire
architectural mechanism. MU-S7 concerns the inspected normal finalization path;
it does not prove retention across preparation, replay, cancellation or stale
cleanup. ADR-0062 already owns allocation identity and cleanup, so the remaining
retention question belongs there, without a new snapshot service.

| Multica item | Ours | Evidence (ours) |
| --- | --- | --- |
| Claim generation, stale output rejection, boot identity | Covered, stronger | runtime `docs/architecture/execution-generation-model.md`; ADR-0090 |
| Runtime success is not work completion | Covered | orchestrator ADR-0072, work-coordination context |
| Expected revision on status transitions | Covered | orchestrator OD-027, ADR-0020 |
| Realtime outbox and resumable events | Covered | orchestrator `docs/architecture/eventing-and-reliability.md`, ADR-0019, ADR-0058 |
| Signed extension artifacts and publisher identity | Covered, stronger | orchestrator ADR-0096 |
| No ambient owner credential in agent environment | Covered for the contained Codex profile | runtime ADR-0010, ADR-0090 |
| Heartbeat-timeout auto-fail and retry | Deliberately different | orchestrator ADR-0101 ("Occupancy is not a timeout lease"); recovery path for blocked occupancy unspecified |
| Comment coalescing while an agent is busy | Partial | orchestrator agent-attention context (proposed), OD-026, OD-033 |
| Post-commit workflow handoff semantics | Partial | OD-027 ("post-commit actions" undefined), OD-006 |
| Resume refusal classification and continuity notice | Partial | runtime session-store spike results; OD-004 open |
| Unsupported-capability install failure and upgrade scope delta | Partial (research only) | `docs/studies/headless-plugin-and-module-architecture-2026-11-30.md`; OD-043 open |
| Retention and safe release of workspace output | Partial | orchestrator ADR-0062 owns allocation and cleanup; retained, disposable and unknown output disposition still needs an explicit witness |
| Trigger-originated work (scheduled, webhook) | **Gap** | no product decision; ADR-0074 and OD-034 defer webhook ingress, OD-035 covers engine timers |
| Long-turn liveness (silence, tool budgets, host sleep) | **Gap** | only accepted turn deadline is 45 s in ADR-0090's first Codex profile |
| Mid-turn steering into a live operation | **Gap** | no decision; conflicts with one command authority per binding |
| Idempotency key for agent-initiated mutations across resume and successor activation | **Gap/partial** | OD-032 covers orchestrator-dispatched intents only |
| Principal classification for consent, install, grant and governance edits | **Gap/partial** | OD-012 open ("delegation facts") |
| Skill artifact trust, pinning and provenance | **Gap** | research notes only (`docs/technologies/modularity-and-extension-contracts.md`) |
| MCP tool-set approval pinned by schema digest | **Gap** | MCP policy exists; no approval record shape |
| Localhost control routes: cross-origin and same-user credential reads | Principle only | runtime architecture foundation §Security; no conformance test named |

## Implications and limits

Each item names the owner and the smallest scenario that would show the gap is
real. They are proposals for owner review, ordered by expected refactoring cost
if found late.

1. **MU-G1 Trigger-originated work.** Owner: orchestrator work-coordination
   (new OD or OD-027 annex). Decide the plan-time dedup key, missed-fire policy,
   overlap with an open predecessor and the quota reservation key before any
   table exists. Scenario: hourly trigger, two replicas, a 3 h controller
   outage, previous work still open — state exactly how many work items exist
   afterward. Multica needed a policy removal and about ten corrective
   migrations here.
2. **MU-G2 Long-turn liveness.** Owner: agent-runtime agent execution (ADR).
   Silence budget, tool budget, a terminal-result-observed cutoff and host sleep
   handling, expressed in execution-generation states. Scenario: a 40-minute
   silent test run on a laptop that sleeps for 10 minutes must be neither
   killed as hung nor left running forever after the provider wedges.
3. **MU-G3 Principal classification and reachable owner credentials.** Owners:
   orchestrator OD-012 and runtime security. Unknown credential provenance
   cannot authorize human-only consent, install, grant or governance edits.
   Qualify that human-governance and administrative credentials are unreachable
   from the claimed isolated agent profile; deliberately scoped machine grants
   remain usable for their authorized operations. A same-OS-user profile alone
   does not establish OS-level isolation, and a reused human bearer alone does
   not identify which process presented it. The qualification must cover the
   actual enforcement boundary and relevant localhost request protections.
4. **MU-G4 Agent-initiated mutation idempotency.** Owners: OD-032 and the
   runtime tool bridge. Retain a durable operation identity across recovery
   and validate its current authority at the owning boundary. A semantic
   fingerprint checks consistency; equal content alone does not establish the
   same logical mutation. An intentional repeat gets a new operation identity.
   Scenario: recovery redelivers one acknowledged comment and later an actor
   intentionally posts the same text; the original appears once and the new
   authorized operation remains possible.
5. **MU-G5 Skill and MCP tool trust.** Owners: OD-043 and the orchestrator
   policy/approval context. Skills as extension artifacts pinned by digest with
   recorded source and commit, updated only after an approved diff; MCP tool
   sets approved by server, name and schema digest, inert when changed.
   Scenario: upstream force-pushes a skill, or an MCP server changes a tool
   description under the same name — the bound agent keeps the approved
   version until re-approval.
6. **MU-G6 Busy-agent trigger admission.** Owner: agent-attention (OD-026,
   OD-033). One deferred orientation per busy agent with a generation-fenced
   delivery receipt. Scenario: three mentions arrive during a run and a
   reclaim happens mid-delivery — exactly one orientation with all three.
7. **MU-G7 Smaller follow-ups.** Resume refusal classes and a continuity
   notice in the provider capability port (OD-004); an explicit steering model
   before the binding authority is final; a no-silent-discard rule in
   ADR-0062; an operator recovery path for blocked occupancy under ADR-0101;
   a duplicate-enrollment fixture under OD-038.

**Limits.** No Multica test or binary was executed, so MU-D1, MU-D2, MU-D4 and
MU-D5 scenarios are unverified inference built on inspected source. Multica's
hosted edition and `ee` behavior beyond the inspected paths were not assessed.
Coverage judgments reflect the pinned owner commits and may already be handled
in work outside them.

## Sources

- Multica source at
  [`1845e9b4`](https://github.com/multica-ai/multica/tree/1845e9b414e87de1ef80c1296a37ddb8fe853752);
  paths and line numbers above refer to this commit.
- Orchestrator decisions and contexts at
  [`a66e4da`](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/a66e4da/docs).
- Agent-runtime architecture, decisions and spikes at
  [`2e4d132a`](https://github.com/agent-teams-ai/agent-runtime/tree/2e4d132a/docs).
- Related research: [competitor watchlist](competitor-watchlist.md),
  [headless plugin and module architecture](../studies/headless-plugin-and-module-architecture-2026-11-30.md),
  [modularity and extension contracts](../technologies/modularity-and-extension-contracts.md).

## Delegated capacity refusal and feedback — 2026-12-06

**Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.**

**MU-G2 / MU-G6; E2, C2, D1; P0 before autonomous delegated recovery with a bounded budget.** Self-hosted Multica, not hosted service qualification. [Report #9310](https://github.com/multica-ai/multica/issues/9310), Oct 17, reports a launcher refusing before model execution, misclassified as context overflow, and repeated coordinator dispatch after a delegated refusal (27 failed runs across the instance in 12 minutes). [Another reporter](https://github.com/multica-ai/multica/issues/9310#issuecomment-7457996300) describes 288 failed runs over less than three hours when the coordinator itself lacked quota. These are reporter observations, not a measured universal amplification ratio.

Source inspection: the [historical classifier](https://github.com/multica-ai/multica/blob/18fa9f728a9e25f2465df2789631edb2a75442ad/server/pkg/taskfailure/classify.go) checks broad token/limit wording ahead of quota. The [open #9314](https://github.com/multica-ai/multica/pull/9314) at [26d9b14a](https://github.com/multica-ai/multica/tree/26d9b14adacaae0fec55616ea22ffae9d1fbfb02) removes that fallback and settles a capacity-refusal notice before coordinator dispatch. Inspected all four changed-file patches, including the classification controls and repeated recovery/reconciliation/sweep tests. The [contributor](https://github.com/multica-ai/multica/issues/9310#issuecomment-6234975363) reports focused test success but skipped local PostgreSQL tests and missing Docker. The [separate reproduction](https://github.com/multica-ai/multica/issues/9310#issuecomment-6681532710) reports recurrence even with correct quota classification. Neither is our execution. The current [classifier](https://github.com/multica-ai/multica/blob/142c3299e65712f3074e3b1369e8e654e836d41b/server/pkg/taskfailure/classify.go) has additional explicit per-minute quota handling but retains a generic token/limit branch; the [current dispatch source](https://github.com/multica-ai/multica/blob/142c3299e65712f3074e3b1369e8e654e836d41b/server/internal/service/task.go) checks lifecycle, existing coverage and a per-failed-task bound. These protections are positive counterevidence, not evidence of a bound across freshly delegated tasks. No complete released repair or current end-to-end failure confirmed.

**Owner baseline and first critique (diagnosis).** At [Orchestrator main 3c33e07b](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/3c33e07bae733236aa2f2e14836bebffd5fd78bb), [OD-033](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/3c33e07bae733236aa2f2e14836bebffd5fd78bb/docs/open-decisions/OD-033-ooda-convergence-and-context-activation.md) already separates command replay from new attempts and retains causal budget; feedback has bounded causation and no-op controls. [Runtime readiness](https://github.com/agent-teams-ai/agent-runtime/blob/f094a6fa1632fadc20c0ce421f6977d449968915/docs/architecture/readiness.md) and actual [#269](https://github.com/agent-teams-ai/agent-runtime/tree/40d104d978ba57e19c38cbcb7a5e582c7dc088ce) documentation patch keep reconciliation in its existing owner rather than authorizing a repeat effect. No new Runtime taxonomy or product-level quota defect follows from text classification alone. A child pre-launch refusal, a provider rejection after a call and unknown output are different evidence. A per-failed-task bound does not by itself establish a finite budget across successive child identities; a bounded parent feedback chain remains a separate obligation.

**Second critique (proportionality).** Retain existing admission and feedback owners and qualify the joined refusal/disposition scenario (U/N/C 9/9/3: direct fit to existing contracts, reliable if both boundaries enforce the budget, small joined fixture). For an initially unsupported automatic quota-recovery profile, retain one visible terminal/held disposition with authorized manual re-admission (8/8/2: narrower liveness promise, no timed recovery). A classifier-only patch is insufficient (not a viable equivalent guarantee). Do not impose a global ban on coordinator wakeups: an independently authorized coordinator may need to choose an already permitted alternative or finish useful work. Do not infer quota reset from elapsed time alone or multiply reservations on retry. Exact provider mapping, retry policy and automatic re-admission remain owner-local.

**Proposed acceptance refinement, not new mechanism:** for the selected delegated profile, inject a typed refusal before provider launch, then replay its notice and restart the feedback owner while allowance remains unavailable. Preserve causal identity, the actual reservation/debit disposition (including no provider consumption when proven), and a visible reason; bound any new authorized attempts under the enclosing budget, no automatic context deletion or credential escalation. Include a true context-overflow control and an independent authorized Work item that can still progress. Restore allowance with verifiable policy evidence and test the selected manual/automatic recovery path, including a lost ACK. No paid calls required. Late changes could affect durable causal identities, receipts and accounting. No production/test LOC changed; sizing of owner tests is unknown until the existing fixture and profile are selected. No upstream tests or product E2E run here; two self-critique passes, no independent approval.

## Connector continuity and effective integration capability — 2026-12-07

Existing MU-G1/G6/G7 and evaluation E4/E5/C2/D4 apply; no new finding IDs or scorecard. Both cases are scoped to Multica OSS connector/CLI behavior, not hosted qualification. External connector ingress remains deferred in Agent Teams; these witnesses apply only if a corresponding profile is selected.

### MU-G1/G6/G7: failed control write must end the unusable connection

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. P1 before promising bounded connector recovery; potential P0 only if the selected profile promises timely safety-critical input. Disposition: open question for future connector qualification; defer implementation while ingress is deferred.

**Evidence / critique 1.** [Multica #12173](https://github.com/multica-ai/multica/issues/12173) reports a deterministic synthetic Feishu/Lark application Ping with a failed Pong write at main dc4a2877719f; the next read remains blocked in the synthetic test; later heartbeat/read deadline are possible recovery paths. The reporter explicitly distinguishes the separate database-lease outage #11962. At current main [4f53a9e1, connector L236–301](https://github.com/multica-ai/multica/blob/4f53a9e1e5316c2e84138f05b53850acb77b4f17/server/internal/integrations/lark/ws_connector.go#L236-L301), the failed Pong is logged without returning; existing deferred cancel/close and read deadlines bound some other failure paths. [Open PR #12174 at a6b058e8](https://github.com/multica-ai/multica/pull/12174/commits/a6b058e8b3f1c0c383993d59bf363ccbf001d0c1) changes that branch to return the wrapped error; both source and test patches inspected. The fake socket test injects a write error and asserts Run returns and socket closes before the next heartbeat; it does not run the supervisor, prove reconnect, replay, or delivery of an inbound event. Contributor reports 648 tests passed with 56 external DB/Redis tests skipped; no independent execution or shipped repair established (release inclusion not verified). [Issue acknowledgement](https://github.com/multica-ai/multica/issues/12173#issuecomment-7475870822) is explicitly AI-authored, not human maintainer acceptance. A generic write error is not evidence of a permanently broken socket on all transports; the finding is about this connector's selected failure semantics, not a measured outage duration or lost event.

**Critique 2 / owner fit.** [OD-026 at Orchestrator main a151c6c](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-026-communication-notification-and-attention.md) separates connector observations and product delivery; [OD-049](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-049-trigger-originated-work.md) explicitly defers external ingress under ADR-0074/OD-034. A: retain existing product and adapter ownership; for a future selected transport terminate a connection on its documented fatal write failure, let its existing supervisor reconnect with bounded backoff, reconcile from supported source position/receipt where available (U8/N8/C3: direct scoped fit, conditional on source semantics and supervisor, adapter-local fixture). B: keep ingress unsupported for V1 where not selected, expose unavailability rather than accepting remote work (U9/N9/C1 for the restricted profile, not a reliability rating for external delivery). No universal socket manager or claim that reconnect alone recovers messages. Prerequisites: selected connector, transport failure taxonomy, ingress admission/dedup and provider replay capabilities. Minimal falsifier: inject fatal control-write failure with read still blocked; old connection closes, bounded reconnect occurs, old-generation callbacks cannot admit work, independent connector progresses; event during disconnect is either reconciled with the same source identity or visibly unknown if provider lacks replay. Late cost: published connector health/delivery semantics and custody/cursor ownership, not demonstrated new schema need. Implementation/test LOC and days unknown pending connector choice.

### MU-G1: configured automation is not an effective delivery path

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. P2 for a diagnostic-only view, P1 before publishing a promise of automatic external completion. Disposition: open question / defer external automation until its owner profile is chosen.

**Evidence / critique 1.** [Multica #12199](https://github.com/multica-ai/multica/issues/12199) reports self-hosted backend and CLI 0.14.1 without an installed GitHub App or connected Git host: five issues with merged PRs reportedly remain unlinked while CLI shows enabled auto-completion. At current main [4f53a9e1, list handler L1125–1185](https://github.com/multica-ai/multica/blob/4f53a9e1e5316c2e84138f05b53850acb77b4f17/server/internal/handler/github.go#L1125-L1185) returns PR list and auto-complete decision; [CLI L1225–1237](https://github.com/multica-ai/multica/blob/4f53a9e1e5316c2e84138f05b53850acb77b4f17/server/cmd/multica/cmd_issue.go#L1225-L1237) prints that decision without an effective-link capability. [Open #12200 at 8852c2bc](https://github.com/multica-ai/multica/pull/12200/commits/8852c2bcbfbfd68464b270bc0372a80569730d3e) proposes a server-derived informational auto_link block. Of 17 changed paths, inspected the handler/helper, DB handler test, CLI formatter/test, TS schema/client test and relevant types; translation edits not audited for linguistic accuracy. The helper checks available Git-host connections, then GitHub installation and workspace settings; lookup failure yields null and preserves the PR list. Tests cover missing installation, installed/disabled GitHub and connected Git host; older/malformed response becomes null in TS, and CLI suppresses the new line for older backends. Counterevidence: an enabled setting is correctly reported as a rule, not proof of merge completion; the report is misleading capability presentation, not evidence of lost accepted work. The proposed active flag is configuration evidence, not live webhook receipt, source scope, credential validity or backlog convergence; missing auto_link or a non-boolean active value remains silent in CLI. [Maintainer queue acknowledgement](https://github.com/multica-ai/multica/pull/12200#issuecomment-7484611383) is AI-authored; no human resolution, independent execution or released fix established.

**Critique 2 / owner fit.** [OD-027 at a151c6c](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-027-configurable-work-lifecycle.md) separates verified artifact from integrated outcome; OD-049 and OD-026 retain deferred ingress and distinct observation/authority. A: for a selected external integration distinguish configured intent, effective configured route, observed delivery and reconciled domain result using existing owner diagnostics and receipts (U8/N8/C3: scoped conditional fit, avoids treating configuration as evidence; fixture extends existing owner path). B: retain artifact-only/manual integration and no automatic completion promise for first profile (U9/N9/C1 for restricted guarantee). Do not add a generic capability registry, protocol field, or second Work state machine. Prerequisites: selected integration, authoritative binding/settings owner, observed event and result reconciliation contract. Minimal falsifier: enable rule with no source binding; report unsupported/unknown rather than waiting for a known eligible event; connect source, then revoke/lose credentials before delivery; never infer completion from enabled setting, empty list or stale positive status. Valid scoped merge evidence reconciles once, independent Work unaffected. Late cost: published integration status/terminal semantics and authority ownership if previously conflated. LOC/days unknown pending selected route; no product changes.

Owner evidence limitation: current accepted [Eventing and Reliability](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/architecture/eventing-and-reliability.md) distinguishes transport and durable handling. Actual [Runtime #273 head b0f235b](https://github.com/agent-teams-ai/agent-runtime/tree/b0f235b20de215a236a09c5fad1c156c5be9314d) claim/boot worker patch and [Orchestrator #159 head 2935dde](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/2935ddeaf8d769cf327390aeaad0c939cc455d2a) native TEST lost-reply worker/store test hunks were read; neither exercises connector socket recovery, source delivery or capability truth. No upstream/product tests executed; no accepted decision, implementation or qualification changed.


## Late terminal evidence and observation identity — 2026-12-07

### MU-G2/G7, E2/E5: acknowledging a refused completion is not durable result custody

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. P0 before promising recoverable terminal results across disconnection; disposition: already covered at the accepted delivery invariant, prove the joined owner-specific case.

**Evidence / critique 1.** [Multica #12210](https://github.com/multica-ai/multica/issues/12210) reports a self-hosted v0.14.0 Windows Codex runtime on December 7: a successful payload queued locally during an API outage, server runtime-expiry failure before reconnect, replay counted delivered (1), local pending/failed counts zero, original result and assistant reply absent. These are redacted reporter observations, not our reproduction. At exact upstream main [4f53a9e1 handler L5371–5387](https://github.com/multica-ai/multica/blob/4f53a9e1e5316c2e84138f05b53850acb77b4f17/server/internal/handler/daemon.go#L5371-L5387), no-transition completion returns 200 and the existing task. [Queue L425–453](https://github.com/multica-ai/multica/blob/4f53a9e1e5316c2e84138f05b53850acb77b4f17/server/internal/daemon/terminal_report_queue.go#L425-L453) removes acknowledged files; [replay L712–780](https://github.com/multica-ai/multica/blob/4f53a9e1e5316c2e84138f05b53850acb77b4f17/server/internal/daemon/terminal_report_queue.go#L712-L780) acknowledges after a nil send error. Retaining monotonic terminal authority is a strength; the failure is conflating a no-op terminal response with custody of the new evidence. No successor or stale-authority overwrite is necessary for this report. The complete six-file patch of [open draft #12212 at 3f636c79](https://github.com/multica-ai/multica/pull/12212/commits/3f636c794a8d09741a114d599d4add4b5e4d60f4) was inspected: a typed conflict for runtime_offline, exact-code classification for complete reports, existing count/age quarantine and no compensating failure. Handler regression seeds three terminal rows and checks unchanged status/reason/result; daemon regression uses fake HTTP, advances time and reads the retained payload. The test intentionally expects 200 for a different failure reason and even a different output against an already completed row; these assertions are not proof of semantic receipt equality. Other terminal reasons, end-to-end outage recovery and visibility/retrieval of quarantined output remain unqualified. Old daemons classify the new conflict as retryable, which preserves payload but can keep retrying. No human maintainer resolution, released fix, independent execution or complete version-pair trace established.

**Critique 2 / owner fit.** Accepted [Eventing and Reliability at a151c6c](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/architecture/eventing-and-reliability.md) requires durable handling before acknowledgement and stable addressable outcomes. Open [OD-005](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-005-temporal-workflow-boundary.md) keeps late-result fencing application-owned; [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) preserves unknown effect outcomes. Runtime main f094a6fa1632fadc20c0ce421f6977d449968915; actual [#273 b0f235b](https://github.com/agent-teams-ai/agent-runtime/tree/b0f235b20de215a236a09c5fad1c156c5be9314d) test patch claims a separate operation in PostgreSQL, refuses proof to other boots, and verifies unchanged claim; explicitly not the M08 oracle or a result-delivery fixture. Actual [Orchestrator #159 2935dde](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/2935ddeaf8d769cf327390aeaad0c939cc455d2a) store test patch kills a publisher after commit, reads durable receipt and checks replay/payload mismatch after disable and restart; this is TEST publication, not agent result custody. A: reuse existing owner receipts and recovery; only dispose sender evidence on proven retained matching outcome or explicit durable disposition that preserves required evidence (U9/N9/C3: direct invariant fit; conditional on owner-local atomicity, bounded fixture). B: simplest restricted profile: retain refused/unknown payload locally for authorized inspection, without automatic late-result promotion or retry; expose unresolved disposition (U8/N8/C2: smaller state-transition surface, less automated recovery, still requires durable storage and explicit operator route). Do not make every late success authoritative, add a new protocol/queue, or claim existing fixture proves this case. Prerequisites: selected disconnected-Host profile, result/effect owner, retention and access policy, supported version pair. Smallest falsifier: complete A offline, persist its result, expire A at receiver, optionally admit separate B, reconnect A and lose the first disposition reply; verify A's exact evidence remains recoverable (receiver or retained sender), terminal A and B authority unchanged, duplicate equal receipt reconciles and mismatched payload cannot acknowledge deletion; independent Work still progresses. Include positive control for a committed matching result and restart between receiver disposition and sender deletion. Late change exposure: published ACK meaning, durable result/attempt identity and sender retention; implementation/test LOC and days unknown until owner fixture selected.

### MU-G1/G6, E2/E4/E5: equal rollup state can hide a new observation

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. P1 before publishing an external checks-finished trigger contract; disposition: defer implementation with external ingress, retain source-backed question for a selected profile.

**Evidence / critique 1.** [Multica #12213](https://github.com/multica-ai/multica/issues/12213) reports hosted commit 6a42e7538 (v0.14.1-4), fast first check and delayed check creation from another app on the same head; 9 of 84 gap-armed wakeups and 8 of 21 shorter CI rounds reportedly missed the intended wake (subsets may overlap). Current OSS main [4f53a9e1 condition evaluator](https://github.com/multica-ai/multica/blob/4f53a9e1e5316c2e84138f05b53850acb77b4f17/server/internal/service/issue_wakeup_condition.go) selects GitHub number, snapshot head and rollup; checks_finished keys omit check membership, baseline stores existing fingerprint, [conditionNewlyMet and baseline L507–596](https://github.com/multica-ai/multica/blob/4f53a9e1e5316c2e84138f05b53850acb77b4f17/server/internal/service/issue_wakeup_condition.go#L507-L596) detect increased multiplicity and persist the currently observed keys (or empty state when no linked PR satisfies the predicate). For a single linked PR, same-head SUCCESS -> unseen PENDING -> SUCCESS has equal keys; a poll observing PENDING is counterevidence to a universal miss. With multiple linked PRs the remaining keys can stay satisfied, but a disappeared key observed returning can still be news. The [existing test TestWakeupConditionPullRequestChecksWaitForNewResult](https://github.com/multica-ai/multica/blob/4f53a9e1e5316c2e84138f05b53850acb77b4f17/server/internal/service/issue_wakeup_condition_test.go) changes head aaa to bbb, explicitly ticks at PENDING, then FAILURE and verifies one wake and the new head. It does not test hidden same-head check-set growth. Stale-head guard is a strength. No fix PR or comments returned for #12213 at review; hosted implementation and webhook/TTL causation not independently confirmed. Counts are reported observations, not probabilities. A larger count alone cannot distinguish replacement with equal cardinality; neither a fresh timestamp nor every webhook proves a new eligible occurrence. CI check completion is not authority to merge.

**Critique 2 / owner fit.** Open [OD-049](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-049-trigger-originated-work.md) defers external ingress and already requires occurrence identity and ordinary receipts; open [OD-026](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-026-communication-notification-and-attention.md) distinguishes connector observations from authority and delivery. A: for a future explicitly admitted trigger, define whether it observes a level or a new occurrence and use the existing source-specific identity/reconciliation contract (U8/N8/C3: useful only for selected ingress and available upstream identities, bounded fixture, no universal check fingerprint). B: keep manual Work and explicit refresh in V1, no promise of automatic checks-finished wake (U9/N9/C1 for restricted profile). A polling-rate increase alone cannot guarantee observing all transient states; no new event engine, registry or schema is proposed. Prerequisites: selected source profile, provider check identities/revisions, required checks policy, occurrence/dedup horizon and source observation limits. Smallest falsifier: register after first green, add and finish distinct checks on same head entirely between polls, deliver only final snapshot plus duplicated hints; under a new-occurrence contract with sufficient source evidence observe one eligible wake; if that evidence is unavailable, explicitly expose the unsupported/unknown observation rather than silently claiming successful detection. The latter is a truthful degraded result, not a pass of the wake-delivery guarantee. Never infer qualification or merge from rollup. Negative control unchanged refresh must not wake; stale head and different repository remain separate; independent Work progresses. Late cost: public trigger meaning, persisted occurrence identity and existing receipt migration if frozen incorrectly. LOC/days unknown pending owner selection.

Two separate self-critique passes recorded above; no independent upstream test, product E2E, local Docs Protocol CLI or reviewer approval. No product implementation, acceptance or qualification changed.

### MU-G1/G6, E2/E4/P5 — failure classification is not a new recovery authorization (2026-12-08)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Already covered/prove for the existing causal-budget direction; open question for any silent no-action completion contract. P1 before publishing recovery and provider outcome semantics; potential P0 only if recurring feedback can exhaust an offered execution/budget guarantee.

**Diagnosis challenge.** [Multica #12221](https://github.com/multica-ai/multica/issues/12221) reports five historical Qoder ACP run records with a recorded no_action followed by empty completion (HTTP 500 with usage metadata), mislabeled quota exhaustion. Some failure/receipt feedback reportedly triggered further runs; exact deployed daemon/server versions, actual quota balance, full causal chain and termination remain unknown. No independent reproduction or comments returned. [Current OSS main da979777 classifier L241–265](https://github.com/multica-ai/multica/blob/da979777142e6177bb810d18a74fb6f146a5edc3/server/pkg/taskfailure/classify.go#L241-L265) matches generic quota/credits substrings; [open #12224, head a7d5385d](https://github.com/multica-ai/multica/tree/a7d5385d99a8b6a45ef794203eaa928ef137829e) all three patches inspected: strips metadata key spellings, normalizes a stale daemon quota label, and adds three test functions for the example, explicit quota and mixed-version normalization. This is text substitution, not a structured provider verdict or a completion/feedback fix; actual metadata values or arbitrary error text can still contain conflicting signals. Crucial counterevidence: [current task retry allowlist L6040–6047](https://github.com/multica-ai/multica/blob/da979777142e6177bb810d18a74fb6f146a5edc3/server/internal/service/task.go#L6040-L6047) (and [retryEligible L6164–6170](https://github.com/multica-ai/multica/blob/da979777142e6177bb810d18a74fb6f146a5edc3/server/internal/service/task.go#L6164-L6170)) excludes both provider quota and server error; the observed recurrence is not established as the ordinary automatic retry loop. The report's silent-exit instruction forbids a comment, not necessarily a final text response. An earlier no_action record is not sufficient evidence that later work succeeded. No merged or released correction located; tests inspected, not run. The open patch's reclassification alone still leads to a failed outcome in its fixture; no proof that notification recurrence ends.

**Necessity challenge / owner fit.** Current open [OD-033 L200–208](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/open-decisions/OD-033-ooda-convergence-and-context-activation.md#L200-L208) and [L248–264](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/open-decisions/OD-033-ooda-convergence-and-context-activation.md#L248-L264) preserves causal retry/fanout budgets, explicit owner-defined progress evidence and separate successor authorization; [OD-026](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/open-decisions/OD-026-communication-notification-and-attention.md) separates feedback, attention and Run authority. [Runtime C0–C3](https://github.com/agent-teams-ai/agent-runtime/blob/2a965b393bb95a97db20858240cb4394b035624e/docs/architecture/capacity-admission-delivery-plan.md) preserves consumed debit and fresh admission for successors. Actual open [Runtime #269 patch](https://github.com/agent-teams-ai/agent-runtime/pull/269/files) at 40d104d978ba57e19c38cbcb7a5e582c7dc088ce describes cross-product prerequisites and retained effect identity; it is documentation, not a Qoder or feedback-loop test. A: retain owner-local outcome evidence and causal budget, treat provider classification as input rather than retry authority; support no-action success only under an explicit profile contract (U9/N8/C3: direct owner fit; structured provider evidence and feedback witness still needed). B: no special silent completion in initial profile; ambiguous empty output remains failure/unknown as appropriate, require explicit authorized continuation and bounded same-cause feedback (U9/N8/C1: less behavior, avoids false success). No new taxonomy engine, budget service or protocol field. Smallest falsifier: synthetic provider failure with usage-only metadata after current no_action, duplicate failure and receipt events, plus separate genuine quota and unrelated authorized-work controls; no false exhaustion from usage alone, no new attempt merely from replay, no consumed-budget reset, independent work progresses. If silent success is offered, prove its valid current receipt and absence of subsequent unresolved work/failure; do not suppress genuine failed or stale cases. Late exposure: published outcome and retry semantics, stable causation/attempt identity and accounting. Prerequisites: selected provider/profile, owner outcome mapping and causal budget contract; LOC/days unknown until actual fixture selected. Two self-critique passes; no independent review or product qualification.

### MU-G7 / MU-G1, E5/P3/P5 — issue continuity is not a thread-scoped transcript (2026-12-08)

**Status: open question needing targeted research. Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.**

**Question (P1 before freezing continuation identity):** in the selected comment-driven profile, does a new conversation subject inherit the whole prior provider transcript, or only explicitly selected context? Late change can require remapping persisted conversation/session lineage and changing resume and provenance contracts. This is not a demonstrated cross-tenant disclosure.

**Evidence.** [Multica #12246](https://github.com/multica-ai/multica/issues/12246) reports one agent/issue, two top-level threads, same session ID, approximately 21% context usage at the prior end and 32% at the next start. These are author observations; exact deployed commit, token cost delta and influence on the answer are not established. The author's [summary proposal](https://github.com/multica-ai/multica/issues/12246#issuecomment-7509587165) and [roll-up extension](https://github.com/multica-ai/multica/issues/12246#issuecomment-7510075158) are not maintainer decisions. [Current main c4c4eff](https://github.com/multica-ai/multica/tree/c4c4eff082104faf3d3279ec904d9674ad62cdc7): [claim selection](https://github.com/multica-ai/multica/blob/c4c4eff082104faf3d3279ec904d9674ad62cdc7/server/internal/handler/daemon.go#L3877-L3919) calls GetLastTaskSession with agent and issue only, resumes on the same runtime, retains workdir separately and has an explicit fresh-retry route. [SQL](https://github.com/multica-ai/multica/blob/c4c4eff082104faf3d3279ec904d9674ad62cdc7/server/pkg/db/queries/agent.sql#L1251-L1288) scopes retired/overflow checks to agent and issue, not thread. [Merged historical #3432](https://github.com/multica-ai/multica/pull/3432/files) at head 9be02ea55eb5b2bb7bab90bcb7d020a00d9ec113 deliberately removes the prior comment-trigger exclusion; relevant claim and handler-test patches inspected, not the entire historical PR. [Current regression](https://github.com/multica-ai/multica/blob/c4c4eff082104faf3d3279ec904d9674ad62cdc7/server/internal/handler/daemon_test.go#L4684-L4711) asserts default same-runtime session reuse on a top-level comment trigger; it does not execute a real provider or compare two prior threads. No linked corrective PR found, release provenance for report unknown, no independent test execution.

**Critique 1 (diagnosis):** this is intentional issue-level continuity, not proof of defective authorization or actual model spend. The guard, retired-session filtering, fresh retry and distinct workdir are useful positive evidence. Thread grouping need not imply a security boundary. The user's desired semantics differ; the observed percentage increase does not isolate carried history from the new prompt.

**Critique 2 (fit and proportionality):** [OD-053 current owner main](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/open-decisions/OD-053-agent-working-memory.md) explicitly distinguishes conversation restore from durable working memory and current source grants. It remains open and does not prescribe session-per-thread. A: retain supported owner-scoped continuation with explicit source/subject and current access, distinguish fresh from resumed provider session and retained workspace (U9/N8/C3: aligns with ownership, needs actual adapter/profile witness). B: initial profile uses fresh conversation per independently accepted subject, with authorized curated context and existing workspace custody only (U8/N8/C2: narrower semantics, loses implicit continuity). C: intentionally issue-scoped resume with clear disclosure in an explicitly single-authority profile (U7/N7/C1: simplest reuse, but cannot meet thread isolation if promised). Prefer A only for supported continuity; B if independent context is required and cannot be safely resumed. No automatic summaries, new memory store or thread ID schema proposed; do not copy the proposed roll-up. P/T LOC and days unknown until owner selects a continuation contract and adapter, no implementation authorization. Existing OD-053 and MU-G7 route, no new finding ID.

**Smallest falsifier:** synthetic issue with two independent subjects A and B, distinct marker texts, same eligible agent/runtime/workspace. Continue A and check same selected session; start B under fresh-subject profile and verify A's transcript is not implicitly supplied (workspace retention tested separately). In explicit issue-wide profile verify the declared continuity instead. Revoke A's source grant before a later context rebuild; no restricted source is newly disclosed, or refuse unsupported continuation. Prerequisites: selected session/context owner, declared scope and provider resume capability, current source authorization. No product qualification; two self-critique passes, independent review outstanding.

### MU-G1/G6, E4/E5/P5 — provider terminal observation is not a completed deliverable (2026-12-08)

**Status: already covered/prove for separation of evidence; exact profile mapping open. Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.**

P1 before freezing terminal result and usage semantics. Late exposure: persisted result discriminants, replay and consumer completion behavior. [Multica #12273](https://github.com/multica-ai/multica/issues/12273), opened December 8, reports Desktop 0.14.1 / DSH profile: reasoning-only max-tokens termination produces empty output marked completed; reporter also describes a nonempty repetitive truncated result. The private bridge's mapping is quoted by the reporter, not independently read. At [public main dd0bdf5d](https://github.com/multica-ai/multica/tree/dd0bdf5d64efc46ede0c7244adbf5316e44542f1), [DSH frame L82–104](https://github.com/multica-ai/multica/blob/dd0bdf5d64efc46ede0c7244adbf5316e44542f1/server/pkg/agent/dsh.go#L82-L104) includes StopReason, but [result mapping L421–432](https://github.com/multica-ai/multica/blob/dd0bdf5d64efc46ede0c7244adbf5316e44542f1/server/pkg/agent/dsh.go#L421-L432) copies status/output/error/session/usage without that reason. [Terminal handling L320–355](https://github.com/multica-ai/multica/blob/dd0bdf5d64efc46ede0c7244adbf5316e44542f1/server/pkg/agent/dsh.go#L320-L355) synthesizes failure only when no result exists; received result is returned. [Upstream fixture L58–84](https://github.com/multica-ai/multica/blob/dd0bdf5d64efc46ede0c7244adbf5316e44542f1/server/pkg/agent/dsh_test.go#L58-L84) asserts ordinary text completion and usage, not max-tokens. No comments or linked repair established; private bridge release behavior is reported only; no independently executed tests.

**Critique 1:** public adapter demonstrably drops the reason at this mapping; it does not prove the private bridge cause, every downstream UI behavior, or actual accounting error. A valid tool-only/no-action result may legitimately contain no text; max-tokens can also leave a useful partial artifact. Neither blanket empty-output failure nor treating every truncation as retryable is justified.

**Critique 2:** [OD-004 L21–36](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/open-decisions/OD-004-runtime-capability-ports.md#L21-L36) separates accepted input, processing, output and ambiguity; AR normalizes contradictory provider observations. Its [failure/re-verification constraints L70–88](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/open-decisions/OD-004-runtime-capability-ports.md#L70-L88) do not authorize retry from uncertain work-start. [Runtime architecture foundation](https://github.com/agent-teams-ai/agent-runtime/blob/2a965b393bb95a97db20858240cb4394b035624e/docs/architecture/architecture-foundation.md) owns canonical output and terminal publication. Actual merged [Runtime #276](https://github.com/agent-teams-ai/agent-runtime/pull/276/files) at 0375fd111b37b041cf406c3d7b0c138205e87fc6 adds two documentation patches, ADR-0092 is proposed; its liveness/terminal/drain distinction is relevant but not a truncation mapping or implementation proof. A: retain owner-local typed terminal evidence and profile-specific deliverable mapping, preserving partial outputs and consumed usage (U9/N8/C3: fits existing split, requires adapter witness). B: initial profile refuses unsupported/ambiguous completion semantics and exposes partial/unknown rather than manufacturing success (U9/N8/C1: narrower feature scope, fewer mappings). No new status store or automatic retry. P/T LOC and days unknown until profile and existing result mapping inspected.

**Smallest falsifier:** synthetic completed bridge frame with stop reason max-tokens and no visible text, then with partial text, plus successful authorized tool-only and normal text controls. Preserve attributable evidence and usage; consumer must not claim promised answer delivered for truncated cases; no automatic repeat of prior effects. Prerequisites: selected profile deliverable promise, existing typed outcome mapping and actual provider witness. No product qualification.

### MU-G7/G1, P3/E5/P5 — configured model is not evidence of effective resumed model (2026-12-08)

**Status: open question needing targeted research; preserve existing binding authority. Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.**

P1 before freezing session continuation/binding provenance; late change may require durable session revision and usage attribution contract changes. [Multica #12274](https://github.com/multica-ai/multica/issues/12274), December 8, reports DSH CLI 0.2.2-rc.5 and private bridge 0.2.0-private.1 on Desktop 0.14.1: resumed sessions show old model in persisted request headers while daemon logs configured new model; fresh session reports new model. Actual provider billing not inspected. At same [main dd0bdf5d](https://github.com/multica-ai/multica/tree/dd0bdf5d64efc46ede0c7244adbf5316e44542f1), [model parsing L123–147](https://github.com/multica-ai/multica/blob/dd0bdf5d64efc46ede0c7244adbf5316e44542f1/server/pkg/agent/dsh.go#L123-L147) permits absent model; [parse call L215–218](https://github.com/multica-ai/multica/blob/dd0bdf5d64efc46ede0c7244adbf5316e44542f1/server/pkg/agent/dsh.go#L215-L218) and [L256–276](https://github.com/multica-ai/multica/blob/dd0bdf5d64efc46ede0c7244adbf5316e44542f1/server/pkg/agent/dsh.go#L256-L276) sends parsed model and resume ID together and logs opts.Model; [usage L406–418](https://github.com/multica-ai/multica/blob/dd0bdf5d64efc46ede0c7244adbf5316e44542f1/server/pkg/agent/dsh.go#L406-L418) aggregates the bridge-reported provider/model instead. [Model parsing test L14–25](https://github.com/multica-ai/multica/blob/dd0bdf5d64efc46ede0c7244adbf5316e44542f1/server/pkg/agent/dsh_test.go#L14-L25) and [synthetic result fixture L58–84](https://github.com/multica-ai/multica/blob/dd0bdf5d64efc46ede0c7244adbf5316e44542f1/server/pkg/agent/dsh_test.go#L58-L84) cover parsing and new-session result, not actual resumed model override. No comments or linked repair established, release provenance beyond report unknown, no independently executed tests.

**Critique 1:** if opts.Model is supplied the public adapter does not unconditionally omit the model on resume; caller population and private bridge override remain unresolved. A configured-model log is useful intent telemetry, not itself a claim of effective model. Usage has separate model evidence. Frozen session identity may be deliberate; the report does not prove wrong charge, unauthorized execution or root cause.

**Critique 2:** current open [OD-004](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/open-decisions/OD-004-runtime-capability-ports.md#decision-required) calls for fresh binding evidence and [current execution configuration verification](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/open-decisions/OD-004-runtime-capability-ports.md#L77-L88); AR owns provider evidence precedence. [Runtime foundation L314–319](https://github.com/agent-teams-ai/agent-runtime/blob/2a965b393bb95a97db20858240cb4394b035624e/docs/architecture/architecture-foundation.md#L314-L319) retains narrow capability and single command authority. A: only offer in-session switch when adapter proves effective selection under current binding, distinguish requested vs observed using existing evidence (U8/N8/C3: fit conditional on actual provider support). B: keep model pinned in a declared session profile, refuse in-session change and offer explicitly authorized fresh session without losing existing workspace/receipt custody (U9/N8/C1: simplest predictable semantics, no switch feature). Neither implies automatic successor or silent fallback. P/T LOC and days unknown until supported adapter/contract established. No new schema or generic resolver proposed.

**Smallest falsifier:** synthetic A session, change desired binding to B, resume and inspect actual outbound provider-model witness independently of configured log; either verified B under supported switch, explicit A pinned continuation authorized by user, or refusal; fresh B as control. A delayed A result cannot verify B or attribute its usage to B. Prerequisites: chosen resume profile and provider-side witness; no real gateway credentials, no product qualification. Two self-critique passes for both findings, independent review pending.

### MU-G3 / D1/S1 — container publication is not the native listener boundary (2026-12-08)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Disposition: already covered/prove for protected local control; P1 before freezing local target/bootstrap topology (P0 only if protected-local reachability is promised). This is a related deployment witness, not a new gap ID or a finding of exposed owner credentials.

**Evidence:** [Multica #12266](https://github.com/multica-ai/multica/issues/12266) requests configurable bind addresses for native/host-network self-hosting (v0.14.1 reported). At [main a5eb78d6](https://github.com/multica-ai/multica/tree/a5eb78d69d54e7206e6a8e12049e13a744ece853), [server main L748–750](https://github.com/multica-ai/multica/blob/a5eb78d69d54e7206e6a8e12049e13a744ece853/server/cmd/server/main.go#L748-L750) passes ":" + port to its HTTP server; [collab L217–235](https://github.com/multica-ai/multica/blob/a5eb78d69d54e7206e6a8e12049e13a744ece853/apps/collab/src/server.ts#L217-L235) passes port, no explicit address, and verifies a document-bound ticket. The actual Hocuspocus dependency's bind implementation was not inspected. [Compose L5–10/L62–63](https://github.com/multica-ai/multica/blob/a5eb78d69d54e7206e6a8e12049e13a744ece853/docker-compose.selfhost.yml#L5-L10) documents the reverse-proxy/loopback publication, [backend port](https://github.com/multica-ai/multica/blob/a5eb78d69d54e7206e6a8e12049e13a744ece853/docker-compose.selfhost.yml#L62-L63) is loopback, and [collab L282–295](https://github.com/multica-ai/multica/blob/a5eb78d69d54e7206e6a8e12049e13a744ece853/docker-compose.selfhost.yml#L282-L295) publishes no port. [Discussion](https://github.com/multica-ai/multica/issues/12266#issuecomment-7516441889) is an automated backlog acknowledgement, not maintainer acceptance. No matching fix PR, release or listener regression test established in bounded inspection. Source inspected; native interface reachability, unauthorized access and data disclosure not independently tested or demonstrated.

**Critique 1:** a wildcard inside a container is not the same as public host exposure; normal bridge-network publication deliberately limits reachability. Native host/network mode is a different topology and may legitimately rely on host firewall controls. Auth remains necessary even on loopback. Do not label this feature request a vulnerability or treat the collab listener as empirically reachable.

**Critique 2:** current open [OD-001 L23–49](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/open-decisions/OD-001-local-control-transport.md#L23-L49) explicitly excludes wildcard/external binds for protected local control and requires current-user access controls; accepted [Local Host Lifecycle](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/architecture/local-host-lifecycle.md) assigns endpoint protection and native lifecycle to the Supervisor. A: retain existing protected local transport options (socket/pipe or authenticated explicit loopback) with actual installed endpoint witness (U9/N8/C3: strong fit; ACL and address-family behavior still need supported-platform proof). B: narrow first local profile to one supported protected transport and refuse unsupported topology rather than add configurable public bindings (U9/N8/C1 within that scope). Public/remote role ingress has separate policy; do not impose loopback on legitimate remote service roles. Late exposure: installer/discovery address contract, native/container profile assumptions and trust bootstrap; no new service, policy or LOC estimate before selecting the transport.

**Smallest falsifier:** in an isolated local fixture, start the selected native local-control role with normal and conflicting wildcard configuration; inspect actual listener/socket and verify authorized local connector succeeds while wrong local credentials and nonlocal reachability are rejected. Container profile control must separately check host publication, not merely internal bind. No production credentials or network probing. Prerequisites: selected OD-001 transport, platform-specific fixture and declared deployment profile. Two self-critique passes; no independent reviewer or product qualification.

### MU-G3 / E3/D5/S3 — unavailable process attribution is not negative custody evidence (2026-12-08)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Already covered/prove for the native Supervisor contract; P1 startup availability, conditional higher severity if unknown ownership authorizes destructive cleanup. Not a production incident: [Multica #12290](https://github.com/multica-ai/multica/issues/12290) reports Ubuntu 22.04/WSL2 development `make up` stopping healthy launched API/web processes; attributes missing PID evidence to non-dumpable API and old lsof process-name handling. [Discussion](https://github.com/multica-ai/multica/issues/12290#issuecomment-7526310401) is automated acknowledgement, not maintainer validation.

**Source and patch inspection.** At [main 54624f53](https://github.com/multica-ai/multica/tree/54624f53617811b09e160ef6bfff1c1c306da91e), [port lookup](https://github.com/multica-ai/multica/blob/54624f53617811b09e160ef6bfff1c1c306da91e/scripts/dev-env.sh#L220-L244) suppresses errors, uses first PID and equates empty output to free; [startup](https://github.com/multica-ai/multica/blob/54624f53617811b09e160ef6bfff1c1c306da91e/scripts/dev-env.sh#L870-L903) stops the launched component if API identity or listener recording fails. Both patches of open [#12291](https://github.com/multica-ai/multica/pull/12291) at [1c660bb3](https://github.com/multica-ai/multica/commit/1c660bb3f3f893551b26bd82f00b0e36e72bdd1a) inspected: fallback to ss, dev API process-dump opt-out; shell fixture tests launch arguments and mocked PID outputs, including both empty interpreted as free. Author reports WSL2 success, not independently executed here. No shipped repair established. Actual kernel permissions and lsof version behavior remain report-level here.

**Pass 1:** fallback improves coverage but both tools may lack authority or visibility; selecting the first listener is not a proof of exclusive ownership. The opt-out applies to launches by this dev script, not a production repair; do not disable hardening for a product identity check. Existing strict refusal of foreign listeners is a strength. No foreign-process kill or security exploit demonstrated.

**Pass 2:** [open OD-021](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/b9c93216201cb7dc6a826281d360cb9469517601/docs/open-decisions/OD-021-local-supervisor-lifecycle-and-distribution.md#decision-evidence) explicitly treats PID/owner records as diagnostics, not lock authority, and prohibits unknown-process adoption. A: retain current lock, protected endpoint and generation handshake with typed unknown observation; prove the actual hardened platform profile (U9/N8/C3: aligned, requires real platform fixture). B: restrict first profile to freshly launched, positively attested owned components; refuse ambiguous adoption and use existing owner-led recovery (U9/N8/C1: less automatic recovery, no added process scanner). Late exposure is native topology/installer identity and custody contract. Effort unknown until platform adapter selected; no new registry or reduced security.

**Smallest falsifier:** in disposable local environment start one owned hardened child and one unrelated listener; simulate missing PID visibility with both tools unavailable. Owned process remains distinguishable by existing positive evidence, or startup fails explicitly without touching the unrelated process. Never infer free port or stopped predecessor from missing PID; existing lock/endpoint handshake remains authoritative. Prerequisites: supported native profile and safe synthetic processes. No product or upstream tests executed.

### MU-S5 / MU-G7/G1, E1/E2/P3/D5 — refused resume is distinct from unknown startup and released capability (2026-12-08)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Already covered/prove for typed refusal; automatic fresh-session continuation remains an open owner decision for a selected provider profile. P1 repeatably missing execution; late exposure session/operation identity and published recovery mapping. [Multica #12296](https://github.com/multica-ai/multica/issues/12296) is a release request, reporting stale Antigravity conversation IDs repeatedly fail and v0.14.2 lacks the fix. [Automated triage](https://github.com/multica-ai/multica/issues/12296#issuecomment-7528811577) is not release acceptance.

**Evidence:** inspected [v0.14.2 resolved source f496e547](https://github.com/multica-ai/multica/blob/f496e547c504969b17d565783910449a5c1535f5/server/pkg/agent/antigravity.go#L710-L739): returns session ID without rejection flag in this path. Merged [#12282](https://github.com/multica-ai/multica/pull/12282), head [b4e8ecde](https://github.com/multica-ai/multica/commit/b4e8ecde96fa68397da8a490abac6164ccb1965a), merge/current main [54624f53](https://github.com/multica-ai/multica/blob/54624f53617811b09e160ef6bfff1c1c306da91e/server/pkg/agent/antigravity.go#L725-L806): failed status plus error text naming exact resumed UUID sets ResumeRejected and clears matching echoed ID case-insensitively. All four patch files inspected. [Daemon regression](https://github.com/multica-ai/multica/blob/54624f53617811b09e160ef6bfff1c1c306da91e/server/internal/daemon/antigravity_resume_unix_test.go) uses fake CLI and HTTP server, asserts two launches, fresh session, retired ID and completed result; [adapter tests](https://github.com/multica-ai/multica/blob/54624f53617811b09e160ef6bfff1c1c306da91e/server/pkg/agent/antigravity_test.go) cover mismatched ID, cold start, case and timeout. Tests inspected, author reports pass; not independently executed. Tag source lacks this path, but no exhaustive release inventory checked and no later shipped correction established.

**Pass 1:** matching exact ID is stronger than treating all startup errors as refusal. Text matching is still not an independent proof that no provider/tool effect occurred before failure. [Undetectable map](https://github.com/multica-ai/multica/blob/54624f53617811b09e160ef6bfff1c1c306da91e/server/pkg/agent/agent.go#L492-L518) retains antigravity for other failures; do not generalize the one positive classifier to other errors. Fake CLI does not prove native provider behavior, crash/ACK recovery, or effect uniqueness.

**Pass 2:** [open OD-004](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/b9c93216201cb7dc6a826281d360cb9469517601/docs/open-decisions/OD-004-runtime-capability-ports.md#failure-classes-and-agent-run-eligibility-2026-12-03) requires binding-specific current verification and distinguishes unknown work-start; AR never retries, product retry is an owner-admitted successor ParticipantActivation. A: retain typed refusal and current owner admission, offer explicitly authorized fresh continuation only where exact pre-effect refusal/retained context evidence is available (U9/N8/C3: strong fit; provider/profile qualification required). B: no automatic fresh continuation in first profile; report unavailable old session, require user-authorized new operation, preserve original evidence/workspace (U9/N9/C1: narrow semantics, manual intervention). Do not import text matcher or add a second retry owner. Existing OD-021 artifact qualification applies independently to installed vs source versions. P/T LOC and days unknown until selected provider route.

**Smallest falsifier:** synthetic missing exact session versus timeout with same text and different-ID failure; no fresh dispatch from unknown outcomes, original receipt stays immutable. For a supported explicit successor, use a separate admitted identity and prove no duplicate tool effect plus visible continuity loss. Verify the actual installed artifact implements the declared refusal mapping, not only main. Prerequisites: selected continuation profile, exact artifact and provider evidence. Two self-critique passes for both findings; no independent review or qualification.

### MU-S5 / MU-D8, E1/E3/P3 — session reachability is not raw directory equality (2026-12-09)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Already covered/prove for a selected continuation profile; P1 loss of continuity and potential concurrent writers; late exposure: durable session/allocation binding and public resume semantics.

**Evidence:** [Multica #12301](https://github.com/multica-ai/multica/issues/12301) reports daemon 0.13.0, [35b54a374](https://github.com/multica-ai/multica/commit/35b54a3742bb51bdf5ffa688655367ec98044862), macOS arm64, local_directory/worktree with resume_session and reuse_workdir enabled. Author reports 11 Kiro, five Codex and four Qoder drops despite reachable session home, unlike non-worktree control; new per-task paths and cache loss reported, not independently measured. [Discussion](https://github.com/multica-ai/multica/issues/12301#issuecomment-7537747057) is automated triage, not maintainer diagnosis; server revision and continued-branch evidence missing. The [reported revision gate L7178–7213](https://github.com/multica-ai/multica/blob/35b54a3742bb51bdf5ffa688655367ec98044862/server/internal/daemon/daemon.go#L7178-L7213) and [main 58aeb5da L7325–7362](https://github.com/multica-ai/multica/blob/58aeb5da84f6f4d6d7a7702dc209765564832064/server/internal/daemon/daemon.go#L7325-L7362) fall back to same existing directory plus reachable home, with explicit provider/relocation exceptions. [Current Codex eligibility L7164–7166](https://github.com/multica-ai/multica/blob/58aeb5da84f6f4d6d7a7702dc209765564832064/server/internal/daemon/daemon.go#L7164-L7166) requires continued branch, Codex home and stable store; [caller L9385–9400](https://github.com/multica-ai/multica/blob/58aeb5da84f6f4d6d7a7702dc209765564832064/server/internal/daemon/daemon.go#L9385-L9400) also checks exact rollout. Merged [#9218](https://github.com/multica-ai/multica/pull/9218/files), head 3874b721a5460f481e369dca015acffe746d6ad1, merge 55c40d5db9cd23076195a47b624eb6a5810ae6c6: all four patches inspected. It admits changed cwd for eligible Codex and serializes session-store writers with a cancellable file lock outside the GC-managed store. Tests cover synthetic rollout presence, continued vs new branch, distinct stores and cancellation of a waiting writer; not actual native CLI continuation or a surviving child after daemon death.

**Pass 1:** Codex exception already exists even at the reported revision; therefore do not claim every Codex worktree loses resume or that one common cause is established. For a cwd-keyed provider without migration support the strict comparison is conservative, not arbitrary. Reachable home alone does not prove the exact session or its safe writable ownership. The reported Codex case still needs the continued flag, store and rollout observations. No new released repair established.

**Pass 2:** [accepted ADR-0062](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e53033ba354cb7d312a15e2d409695b46f641e01/docs/decisions/0062-workspace-materialization-and-runtime-isolation.md), [open OD-050](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e53033ba354cb7d312a15e2d409695b46f641e01/docs/open-decisions/OD-050-execution-directory-allocation-envelope-and-release.md) and [OD-004](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e53033ba354cb7d312a15e2d409695b46f641e01/docs/open-decisions/OD-004-runtime-capability-ports.md) already separate opaque allocation identity, runtime session association and physical custody. A: retain these owners and qualify adapter-specific continuation across a changed execution directory only with exact reachable session and exclusive writer evidence (U9/N8/C3: fit to existing boundaries, provider-specific proof needed). B: restrict resume to the same qualified allocation and native store, refuse unsupported relocation or require an explicit fresh successor (U9/N9/C1: narrower promise, avoids relocation complexity). Stable per-issue raw paths are not authority and could compromise concurrent isolation. No new lock service or public fields; P/T LOC and days unknown until selected adapter/profile.

**Smallest falsifier:** in a disposable supported provider profile create a native session, request a successor with resume after predecessor Stop; vary same allocation vs new worktree on continued branch vs different branch/missing rollout. If supported, demonstrate previous context resumes with one writer and no duplicate effect; otherwise return explicit unavailable continuation without silently substituting a cold session. Hold a predecessor writer or unknown custody as negative control. Prerequisites: real native adapter, workspace binding and retirement evidence; no independent upstream or product execution.

### MU-S8 / MU-S10, S1/M5 — a restored session selects its own skill discovery scope (2026-12-09)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Minimal acceptance refinement for existing Host/communication owners; P1 if capability identity becomes a published invocation contract, otherwise presentation-only P2. Late exposure: session/agent identity, skill reference and grant boundary.

**Evidence:** [Multica #12302](https://github.com/multica-ai/multica/issues/12302) reports self-hosted direct-link B while A remains selected; menu empty or offers A's skills, while navigation via list works. Browser/build not reported, automated acknowledgement only. [Main 58aeb5da L201–230](https://github.com/multica-ai/multica/blob/58aeb5da84f6f4d6d7a7702dc209765564832064/packages/views/editor/extensions/slash-command-suggestion.tsx#L201-L230) filters available agents by archive and assignment permission but chooses last selected or first available agent, with no session parameter. [Open #12303](https://github.com/multica-ai/multica/pull/12303/files), head 13244fd50771ecf0e49a32ab1a3e5fa47fc1d3f7, all six patches inspected: passes composer session ID, keeps current ID via ref in persistent editor, looks up session agent in workspace cache; no fallback for missing/unavailable existing session, retains draft and separate builder behavior. Tests use fake query cache and prop assertions for two preferences, missing/private agent and builder. Not executed; no released correction established.

**Pass 1:** code supports the reported selection mismatch; it does not demonstrate unauthorized invocation, cross-tenant disclosure or server-side grant bypass. Cached availability is not current grant proof. The patch intentionally returns empty when cache lacks the session, which may transiently hide valid skills; open menu refresh and revocation during selection are not demonstrated by these tests. A client hint must not authorize a protected effect.

**Pass 2:** retain [accepted ADR-0095](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e53033ba354cb7d312a15e2d409695b46f641e01/docs/decisions/0095-extension-safety-and-ownership-invariants.md) and [open OD-026](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e53033ba354cb7d312a15e2d409695b46f641e01/docs/open-decisions/OD-026-communication-notification-and-attention.md). [EF #82 exact head 726f6e9a](https://github.com/agent-teams-ai/extension-foundation/tree/726f6e9a0c4fd6a7e6133eae833c7ef0a343e8fc) proposed plan and OD-003 patch distinguish UI continuity, inert discovery and receiver authorization; candidate JSON schema is structural, not proof of invocation authorization. A: reuse session-bound read and existing Host receiver checks for selected skill contribution, with current grant at protected effect (U9/N8/C2: direct fit, actual stale-view case needs proof). B: no dynamic menu in first profile; choose explicit agent/skill in authorized current context or hide until resolved (U9/N9/C1: fewer stale discovery paths). No new skill registry, generalized gate or protocol field; P/T LOC and days unknown pending selected UI and Host profile.

**Smallest falsifier:** A and B have distinct harmless skills; open B by URL with A preference and missing/late cache; no A skill is offered, resolve B when supported. Change B's grant or generation after selection; receiver refuses stale unauthorized effect, independent A draft/builder remains unchanged. Prerequisites: selected skill surface and existing owner authorization. Two self-critique passes for both findings; independent review pending.
