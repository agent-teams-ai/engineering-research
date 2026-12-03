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
