---
id: research.competitors.conductor-2026-12-03
type: research
status: active
owner: research/maintainers
summary: Documentation-only audit of Conductor workspaces, agent execution, review and failure handling; coverage against owner decisions and routed gaps.
---

# Conductor documentation audit — 2026-12-03

## Scope and status

**Subject.** [Conductor](https://www.conductor.build), a macOS app that runs
several coding agents in parallel, each in its own git worktree workspace,
with review and merge in the app. A cloud mode runs workspaces in hosted Linux
sandboxes. The changelog lists v0.102.0 on 2026-12-01. The site now presents
it as "Conductor from Meta"; a 2026-11-13 changelog entry says "Conductor isn't
shutting down" after an earlier wind-down announcement. Vendor continuity is
uncertain.

**Evidence basis.** Conductor is closed source. The `meltylabs` GitHub
organization holds only release notes, stale documentation, a Homebrew tap and
a tutorial, all without a license. Public surfaces are a beta REST API with an
OpenAPI document, an MCP server, a CLI named in the API docs, and a settings
schema. This audit reads the official documentation, including its full text
dump, and the changelog as observed on 2026-12-03. Nothing was installed or
run. Every Conductor statement below is a **documentation claim [D]** or
**changelog claim [C]**, not verified behavior; **[I]** marks inference.

**Our side.** Orchestrator `origin/main` `a66e4da`, agent-runtime
`origin/main` `2e4d132a`. Coverage was checked by keyword search over the
owner repositories' `docs/`, including Russian terms, and full reads of hit
documents. A missing hit is weak evidence.

**Status.** Research input, not an owner decision. It adopts nothing and
changes no score.

## Evidence and counterevidence

### Workspaces

- One git worktree per workspace under `~/conductor/workspaces/<repo>/<name>`,
  branched from a configured base after fetching `origin`; one branch can be
  checked out in only one workspace [D].
- Setup runs after checkout, archive runs before archiving ("if the script
  fails, archive may not complete"), and run actions are concurrent or
  non-concurrent [D]. Behavior when setup fails or is interrupted is not
  documented.
- Stop sends SIGTERM and then SIGKILL to the process group. "Descendants that
  move into another process group or session can survive and keep ports open"
  [D].
- Each local workspace gets environment variables, including a block of ten
  ports in `CONDUCTOR_PORT` [D]. The ports are a convention; a shared local
  database or cache across workspaces remains the user's problem [D].
- Secrets reach a workspace through the setup script or a list of gitignored
  files to copy [D].
- Configuration moved out of the repository. A committed `conductor.json` was
  added in 0.11.0 [C]; it is now imported once and then ignored, and
  "repository settings are no longer shared through committed files" [D]. The
  documentation gives no reason.
- "In a local workspace, an agent can read and change the repository's setup
  script, archive script, run mode, and actions" [D].
- Archive can delete the branch and is restorable from history with chat
  history [D]. What happens to uncommitted or unpushed work on archive is not
  documented.

### Agent execution

- Claude Code, Codex and OpenCode ship bundled at pinned versions; Cursor runs
  through its API [D]. Authentication defaults to the user's existing logins,
  including subscription plans, with API keys as an alternative [D].
- "Agents run directly on your system without sandboxing"; worktrees give
  development isolation, "not a security boundary" [D]. Cloud workspaces run in
  hosted Linux sandboxes [D].
- Before each turn a private git ref snapshots the branch. Reverting a turn
  permanently deletes later messages and code changes, with a caution about
  several chats in one workspace [D].
- Several chats can share one workspace and branch [D].

### Review, integration and failures

- A diff viewer turns line comments into agent attachments; the agent drafts
  pull requests [D]. A checks view covers git status, CI, deployments, review
  threads and todos; open todos block merge [D].
- Merge conflicts are handed to an agent to resolve. No detection of conflicts
  between parallel workspaces is documented [D].
- Local processes stop when the Mac sleeps. Cloud workspaces sleep after 20
  idle minutes, live at most 23 h 50 min, and an interrupted turn must be
  resent [D]. The API advises waiting for `working` before trusting `idle` [D].
  The changelog reports automatic recovery when its background service stops
  unexpectedly and fixes to surviving background processes [C]. Those notes
  do not establish the outcome of every interrupted agent operation.

### Strengths worth studying

| ID | Pattern |
| --- | --- |
| CO-S1 | Per-workspace port block and environment variables for parallel dev servers |
| CO-S2 | Turn checkpoints as private git refs, linking code state to conversation turns |
| CO-S3 | Review comments returned to the agent as structured input |
| CO-S4 | Merge gated on visible checks and open todos |

### Risks and limits

| ID | Finding | Basis |
| --- | --- | --- |
| CO-R1 | An agent can change setup and archive scripts that later workspaces run automatically, so an agent's change persists into future executions without review | [D] quote above; [I] consequence |
| CO-R2 | Port separation is advisory, and escaped descendants can keep ports | [D] |
| CO-R3 | Revert is destructive and unsafe with concurrent chats in one workspace | [D] |
| CO-R4 | Archive of dirty or unpushed work is undefined | [D] absence |
| CO-R5 | No sandbox locally; cloud sleep or lifetime interruption requires resending the turn, while background-service recovery is documented separately | [D][C] |

### Coverage against our current owner decisions

Covered means coverage in the cited design or contract, not executed product
qualification. Gaps below are bounded owner questions or acceptance refinements;
absence from inspected Conductor documentation does not prove actual data loss
or absence of recovery behavior.

| Conductor item | Ours | Evidence (ours) |
| --- | --- | --- |
| A worktree is not a security boundary | Covered | orchestrator ADR-0062, ADR-0111 |
| Same-user execution with the user's own pinned CLI login | Covered, deliberate | runtime ADR-0090 |
| Disposable, operation-scoped workspace | Covered | runtime `subscription-runtime-port-candidates.md` SR-AP-6 |
| Completion gate | Covered, stronger | orchestrator ADR-0072 |
| Crash and sleep recovery | Covered, stronger | orchestrator ADR-0101; runtime ADR-0091 honest unknown, no silent fresh fallback |
| Worktree release with dirty or unpushed content | Partial | ADR-0062 blocks reuse while cleanup is uncertain; no rule for discarded content |
| Several agents in one workspace | Partial | ADR-0062 shared-allowed versus change-isolated; ADR-0101 occupancy is per Agent |
| Approval of risky actions | Partial | approval-management context (proposed), OD-032 |
| Per-allocation ports, environment and local resources | **Gap** | no decision |
| Trust of preparation and cleanup commands | **Gap** | no decision; OD-032 covers dangerous actions generally |
| Turn revert covering files | **Deliberately different** | runtime ADR-0091 restore "restores conversation only, not filesystem state" |
| Integration of parallel results: base drift and conflicts | **Gap** | ADR-0072 pins an artifact digest but has no base-drift rule |

## Implications and limits

Proposals for owner review, each with the smallest scenario that would show
the gap is real:

1. **CO-G1 Per-allocation resource envelope.** Owners: Workspace Registry with
   `ar`. Where a project needs them, an allocation may declare ports, environment
   and named local resources, released through its existing cleanup owner.
   Filesystem-only work needs no mandatory resource service. Naming or a
   namespace convention does not enforce isolation; qualify the actual binding
   and release mechanism for each claimed resource. Scenario: two allocations
   start development servers against a shared local database; identify which
   resources are isolated, shared deliberately or refused.
2. **CO-G2 Preparation command trust.** Owners: Policy and Risk with Workspace
   Registry. Treat preparation and cleanup commands as versioned, authorized
   configuration; an agent's change to them follows the human-only governance
   rule proposed for OD-012. Scenario: an agent in allocation A edits the
   preparation command, and allocation B runs it without approval.
3. **CO-G3 Meaning of revert.** Owners: `ar` with Workspace Registry. Either
   per-turn file snapshots become a Workspace Registry capability bound to
   runtime checkpoints, or every surface states that only the conversation
   reverts. Scenario: revert turn 3 of 5 in a shared allocation where two
   participants wrote files.
4. **CO-G4 Integration semantics.** Owners: Work Coordination (OD-027) with
   Workspace Registry. Completion candidates bind the evaluated base, artifact
   and relevant prerequisites. Base drift triggers owner-policy revalidation;
   invalidate affected stale evidence or refuse conflicting integration, rather
   than automatically invalidating unchanged artifacts or rerunning every
   gate. Scenario: Work A and Work B complete from the same base; after A
   merges, check B against the new integration target and retain only evidence
   whose inputs remain valid.
5. **CO-G5 No silent discard on release.** Owner: Workspace Registry, through
   ADR-0062's existing allocation and cleanup boundary. Bind cleanup to the
   immutable allocation identity and generation; a stale holder cannot remove
   a replacement's output. Classify material as retained, disposable or unknown
   under an explicit policy, including untracked files and detached commits.
   Unknown disposition holds cleanup and reports debt; it does not require a
   new backup service. Preserve selected output within the promised failure
   scope, or obtain explicit disposal authority. Do not automatically export
   ignored files that may contain secrets. Scenario: a stale cleanup races a
   replacement allocation with dirty files and an unpushed or detached commit;
   verify retained material and refusal to delete the replacement.

**Limits.** No Conductor code, binary or service was exercised. Claims may be
stale or aspirational, and undocumented behavior may exist. The cloud mode
was assessed only from its documentation.

## Sources

- [Conductor documentation](https://www.conductor.build/docs/) and its full
  text dump [`llms-full.txt`](https://www.conductor.build/llms-full.txt), read
  2026-12-03: concepts (workspaces and branches, git worktrees, parallel
  agents, agent modes, workflow), reference (scripts, environment variables,
  checkpoints, checks, diff viewer, settings, harnesses), guides (providers,
  review and merge), cloud and API pages.
- [Conductor changelog](https://www.conductor.build/changelog), including
  entries 0.11.0, 0.93.0, 0.94.2 and 0.99.0.
- `meltylabs` GitHub organization repository listing.
- Orchestrator decisions at
  [`a66e4da`](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/a66e4da/docs)
  and agent-runtime decisions at
  [`2e4d132a`](https://github.com/agent-teams-ai/agent-runtime/tree/2e4d132a/docs).
- Related: [competitor watchlist](competitor-watchlist.md).

## Interrupted archive and offline intent follow-up — 2026-12-13 UTC

Subject: Conductor coding-workspace application (conductor.build), not either
Conductor workflow engine. Review of vendor release notes as observed on
2026-12-13; the original audit above is retained as historical. No source,
fix diff, upstream tests, deployed binary or original user report was
available for these closed-source cases. The vendor reports fixes in named
releases; affected version ranges, internal cause and actual installed-release
behavior remain unknown. Neither independent execution nor product qualification
was attempted.

### CO-R4 / CO-G5 — interruption during retention materialization (E1, E5, D5)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.

**Disposition:** already covered in direction / prove a specific cut point.
P0 before promising retained workspace material across archive/restart; P1
before freezing retention references and release receipts. Vendor's
[0.102.0 release, 2026-12-01](https://www.conductor.build/changelog/0.102.0-muse-code-in-conductor)
reports partial loss of the archived workspace's `.context` directory if the
application stopped or restarted during compression [C]. This is stronger
historical evidence than documentation silence about dirty/unpushed files, but
does not establish loss of Git data, an entire workspace, or a currently
unfixed bug. [Restore troubleshooting](https://www.conductor.build/docs/troubleshooting/issues)
promises restoration of saved state, not that every file was saved. The
[0.105.0 rolling changelog](https://www.conductor.build/changelog) also
describes intentionally unretained scratch material; omission of disposable
files alone is not a defect.

**Current owner:** accepted [ADR-0062](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c54a4d40bd6c8b471e30620e5ae3aac34425d5e1/docs/decisions/0062-workspace-materialization-and-runtime-isolation.md)
separates allocation and runtime custody; open
[OD-050 acceptance 5–7](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c54a4d40bd6c8b471e30620e5ae3aac34425d5e1/docs/open-decisions/OD-050-execution-directory-allocation-envelope-and-release.md#acceptance-criteria)
requires authorized classification, retention or refusal, uncertain cleanup
out of reuse, generation-bound release and per-member outcomes. It does not
select an archive mechanism. Related prior unmerged evidence (not main):
[#45 exact head, CO-G5](https://github.com/agent-teams-ai/engineering-research/blob/2938e6ea4a80a06340d4eef5e566bda8a5f16845/docs/lessons/preimplementation-decisions.md#dec-4-a-durable-allocation-record-is-not-durable-workspace-material--co-g5--e2--e6--od-050)
covers material survival on replacement without release. This case adds the
cut *during* an authorized preservation operation, not a new retention owner
or duplicate finding ID.

| Alternative | U/N/C | Rationale |
| --- | --- | --- |
| Existing OD-050 directory-only option: retain in current custody or refuse release until preservation/disposal is confirmed | 9/8/3 | Fits existing owner and avoids a second service; conservative refusal protects bytes but may delay release; scoped verification only. |
| Existing OD-050 archived-snapshot choice, if selected by owner: stage and validate retained material before destructive release | 7/8/6 | Can support restorable archive and reclaim, but crash consistency, partial members, storage pressure and secret exclusion need proof. |

Retain existing option estimates in OD-050; no additional implementation
estimate for an unselected archive mechanism. Pass 1 (diagnosis): compression
may be the observed interruption point rather than the root cause; no evidence
of the vendor's actual write order or fix. Pass 2 (necessity): do not add a
backup subsystem or impose archiving on disposable allocations. A simple
refusal is adequate if reclaim is not promised. Late change would affect
durable retention references, lifecycle/disposition and restore semantics.
Prerequisites: selected retention policy, authorized material class, failure
scope, adapter and existing custody. Smallest falsifier: write a retained
tracked and untracked fixture plus intentionally disposable scratch; request
release using selected preservation mechanism; kill/restart between beginning
preservation and confirmed completion. Required retained bytes remain
discoverable with original digests or release stays refused/unknown with
original custody intact; no completed archive or successor reuse solely from
a partial snapshot. Repeat without interruption as positive control. Route to
OD-050, not a new acceptance system.

### CO-R5 — a queued message cancelled offline must not regain dispatch authority (E2, E4, E5)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.

**Disposition:** already covered in direction / prove the joined case, with
offline discard semantics an open tactical choice. P0 before promising
cancellation of accepted but undispatched input, P1 before publishing offline
retry/receipt semantics. The vendor's
[0.104.0 release page, 0.104.2 subsection](https://www.conductor.build/changelog/0.104.0-free-muse-ember-through-conductor)
reports a cancelled or failed message being queued anew on phone retry [C].
The [0.105.0 changelog, 2026-12-11](https://www.conductor.build/changelog)
separately reports offline discard/cancel having no effect or a message
returning on reconnect; reopened Codex chats could also retain queued input
indefinitely [C]. These are historical vendor-described failures, not proof
that a resurrected message executed, duplicated a tool call or incurred cost.
Release page redirects to the rolling changelog as observed; version
subheadings identify the evidence, not immutable source commits.

**Current owner:** accepted Runtime
[ADR-0091](https://github.com/agent-teams-ai/agent-runtime/blob/d885694b5cabe1f09b3df9f137b36cedd23ff8a4/docs/decisions/0091-interactive-agent-session-synthetic-vertical-slice.md)
specifies admission of scoped input with command ID, fingerprint, binding and queue order;
exact replay returns original receipt/state, conflict refuses, ambiguous
handoff must block the next handoff without silent replay; close must reject
queued undispatched input. These are accepted scoped design requirements,
not an implementation or qualification assertion. Open Orchestrator
[OD-026](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c54a4d40bd6c8b471e30620e5ae3aac34425d5e1/docs/open-decisions/OD-026-communication-notification-and-attention.md)
separates delivery acceptance/application and unknown outcomes. Actual
[#171 OD-026 patch](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/171/files)
at head `c3fb4e2d33170a6f1724534e687077a8e04f9af6` adds adaptive-delivery
research, calls for preserving stable input identity, and includes late
delivery after user Stop as a scenario to investigate; it is not proof of a
durable offline discard implementation.
Adjacent paused Runtime [#273](https://github.com/agent-teams-ai/agent-runtime/pull/273/files)
at `b0f235b20de215a236a09c5fad1c156c5be9314d`: inspected the research worker
and parent test patches (2 of 4 files). Their assertions exercise a different
contained-turn dispatch claim: second boot gets observed_claim/stale,
no new proof and unchanged original claim. They do not exercise queued
interactive cancellation, real egress, or the M08 RED oracle. No Runtime
work or qualification is authorized by this research; owner pause respected.

| Alternative | U/N/C | Rationale |
| --- | --- | --- |
| Existing scoped command/receipt and owner-local queue; exact retry observes original disposition | 9/8/3 | Fits accepted identity, minimizes new mechanisms; reliability conditional on durable admission and supported cancellation profile. |
| For initial profile without offline mutation support, discard only unsent client draft; show accepted/unknown input until owner confirms cancellation | 8/7/2 | Simpler honest limitation, avoids promising remote cancellation without authority; less convenient during disconnection. |
| Client hides queued row and retries it on reconnect without reconciling owner outcome | 2/2/2 | Easy to implement but risks reviving accepted cancelled intent; reject for a promised durable cancellation profile. |

No new queue, tombstone protocol field, retry service or general gate.
Pass 1: a display/projection bug could account for some reports; no evidence
of duplicate model execution. Distinguish a never-sent draft, authoritative
cancelled accepted input, unknown admission and already claimed/consumed input.
Pass 2: do not build offline mutation merely to match competitor; if supported,
use existing receipt/owner semantics. Late cost lies in stable input identity,
terminal disposition lifetime and public retry meaning; changing these after
clients persist offline queues is costly. Prerequisites: OD-026 selects
supported discard/cancel and offline scope; ADR-0091's actual implementation
and dedup retention are verified under that profile. Smallest falsifier:
admit input B behind held A, obtain accepted receipt for B, cancel B before
claim, lose cancellation response, restart the relevant owner/client and
retry B with identical ID/bytes after reconnect. B cannot obtain a dispatch
claim and the original disposition remains observable; changed bytes under
same ID refuse; deliberately new authorized input C still progresses. If B
was already claimed, the outcome remains uncertain until reconciled, not
retroactively labelled never executed. Route only to existing OD-026 and
Runtime acceptance when the owner resumes applicable work.

Both sets of U/N/C are ordinal scenario judgments, not probabilities or
measured reliability. The third candidate (0.103.0 earlier Codex conversation
missing) is deferred: persisted loss versus display/reopen failure cannot be
distinguished from the release note, and existing transcript/replay research
already addresses the general class. No score changes to the product board.
