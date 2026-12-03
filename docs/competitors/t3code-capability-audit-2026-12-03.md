---
id: research.competitors.t3code-2026-12-03
type: research
status: active
owner: research/maintainers
summary: Pinned session control, provider runtime and remote-access audit; verified defects, coverage against current owner decisions and owner-routed gaps.
related:
  - research.studies.effect-architecture-2026-11-14
  - research.studies.runtime-industry
---

# T3 Code product-capability source audit — 2026-12-03

## Scope and status

**Subject.** [T3 Code](https://github.com/pingdotgg/t3code) `main` at
[`e00ef1f0`](https://github.com/pingdotgg/t3code/tree/e00ef1f0eeca006ae43be6dd54be6ca069ea0a4a)
(commit 2026-12-03). T3 Code is a web, desktop and mobile client over
coding-agent CLIs (Codex, Claude, Cursor, OpenCode, ACP agents and others),
with one server per OS user, delegated subagents, checkpoints, remote access
through a hosted relay, and guest links.

**Relation to earlier T3 Code research.** The
[Effect architecture study](../studies/effect-architecture-and-reusable-mechanisms-2026-11-14.md)
covers the event sink, effect outbox, receipt race, live-stream budget, thread
replay, client cache and connection runtime. The
[runtime industry study](../studies/agent-runtime-industry-architecture-research.md)
covers context handoff, provider switch and thread migration. This audit does
**not** revisit them. It asks which product capabilities and semantics T3 Code
has that our orchestrator, Runtime v3 and access decisions omit.

**Our side.** Orchestrator `origin/main`
[`a66e4da`](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/a66e4da),
agent-runtime `origin/main`
[`2e4d132a`](https://github.com/agent-teams-ai/agent-runtime/tree/2e4d132a),
this repository at `7d4f4b9`. Owner changes proposed in open pull requests
count as covered where named: orchestrator #122–#130 (OD-049 to OD-053 and
additions to OD-004, OD-006, OD-012, OD-024, OD-027, OD-032 and OD-043) and
runtime #276–#278 (ADR-0092 turn liveness, the agent-reachable credential
qualification plan, ADR-0093 steering and ADR-0094 failure classification).

**Method.** Source reading only, in three dimensions: session and change
control, provider runtime, and remote access and platform boundaries. No
T3 Code build, script, test or binary was run, no service was contacted and no
defect was exploited. Labels: **[S]** inspected source, **[D]** T3 Code
documentation claim, **[I]** inference. The main defects were re-read at the
cited lines by a second pass. Our coverage was checked by keyword search over
the owner repositories' `docs/` plus reads of the hit documents; a missing hit
is weak evidence.

**Status.** Research input, not an owner decision. It adopts nothing, adds no
release gate and changes no score. Every gap names the owner that would decide
it.

## Evidence and counterevidence

T3 Code paths are relative to the repository root at the pinned commit.
`S=` is `apps/server/src/orchestration-v2`, `C=` is
`packages/contracts/src/orchestrationV2.ts`.

### Session and change control

- **One dispatch command, five modes [S].** Defer, steer the active run,
  restart the active run, queue after it, or start now (`C:3747-3800`). A steer
  that arrives after the target turn ended becomes a new turn instead of being
  lost (`S/Orchestrator.ts:8019-8040`). Requests with fresh context or an output
  schema never steer (`S/Orchestrator.ts:8113-8118`).
- **Turn capabilities are declared per provider [S].** Besides interrupt and
  steering: whether steering cancels pending tools, accepts attachments or works
  during compaction, whether steering is emulated by interrupt and resend, and
  terminal-status quality (`C:367-386`). Adapters must not emulate a permission
  mode by answering approvals themselves [D] (`docs/internals/03_providers.md:39-52`).
- **Team notices steer when safe [S].** Delegated-task completions and
  questions are steered into a running parent turn only when the session
  supports steering and steering does not cancel pending tools; otherwise they
  queue (`S/Orchestrator.ts:8262-8310`). Queue order interleaves automatic
  deliveries with human input by request time (`S/QueuedRunOrder.ts:13-51`).
- **Queue hold [D][S].** After Stop or a server restart the queue pauses in
  order until a person resumes it; queued input can be edited, reordered,
  cancelled or promoted to a steer (`docs/user/composer.md:38-60,122-130`;
  `C:3835-3893`).
- **Unresponsive interrupt [S].** An interrupt unanswered for 15 s marks the
  thread `unresponsive` and never settles it as stopped; a person chooses force
  stop (`S/ProviderSessionManager.ts:99-100,2926-2944`;
  `S/EffectWorker.ts:313-337`).
- **Approvals bound to the live session [S].** A decision is persisted before
  it is applied and refused unless the provider session that asked is still
  active (`S/RuntimeRequestService.ts:89-117`). After a restart, approvals
  become expired and not resumable, while questions become "answer with your
  next message" (`S/ProviderRuntimeRecoveryService.ts:666-692`). Agents may
  answer questions but never approvals
  (`apps/server/src/mcp/toolkits/thread/tools.ts:130-134`). Caller mode limits
  are rechecked under the command lock against the planned events
  (`S/DispatchModeLimit.ts:21-41,67-94`).
- **Durable plans [S].** A read-only `plan` interaction mode produces a
  proposed plan with a status; a later run implements it by explicit reference,
  marks it completed, and a non-active plan is refused
  (`S/Orchestrator.ts:8324-8372`).
- **Revert [S].** Checkpoints are hidden Git refs. File restore snapshots every
  folder first and, if one fails, restores all in reverse and reports what it
  could not restore (`S/CheckpointService.ts:881-975`). Multi-repository
  worktree threads restore each repository and report the skipped ones [D]
  (`docs/user/multi-repo-projects.md:88-91`).

### Provider runtime

- **Failure classes [S].** `usage_limit`, `provider_error`, `transport_error`,
  `permission_error`, `validation_error`, `unknown`, with `retryable` and a
  reset time for usage limits; there is no authentication class
  (`C:1799-1830`). Only session open has a typed `requiresSignIn`
  (`packages/provider-core/src/server/ProviderAdapter.ts:267-279`).
- **Curated failure text [S].** Only allowlisted error tags pass their message
  through; everything shown is redacted and capped. HTTP 413 becomes a fixed,
  non-retryable message because the same history fails the same way
  (`packages/provider-core/src/server/failure.ts:46-50,103-325,338-355`).
- **Process custody [S].** On Linux every launch records pid, start time and
  boot id before the child is released through a gate descriptor; survivors of a
  dead owner are killed at startup (`apps/server/src/process/providerProcesses.ts:45-145`).
  Agents run in a systemd slice with low CPU and I/O weight, memory caps that
  leave headroom for the server, and OOM-kill attribution
  (`apps/server/src/process/agentScope.ts:25-100`). macOS and Windows have no
  registry.
- **Enforcement strength [S].** Each adapter declares
  `runtimePolicy.enforcement` as `native` or `client-boundary`
  (`C:462-493`); ACP and Pi declare `client-boundary`.
- **Allowance windows [S].** Session, weekly and monthly windows with percent
  used are kept per provider instance, with an explicit unavailable state
  (`packages/provider-core/src/server/usageLimits.ts:9-60`). T3 Code also
  auto-resumes after a usage-limit reset and allows account switching between
  instances that share a home; both conflict with our no-retry and
  no-account-switching rules and are not proposed.
- **Restart continuation [S].** At most three resends per run; the continuation
  tells the agent that prior commands may or may not have finished and to
  confirm before repeating state-changing actions
  (`S/ProviderRuntimeRecoveryService.ts:62,488-495`;
  `S/RestartContinuation.ts:40-91`).
- **Self-update [D][S].** A trial server must reach `prepared` behind
  activation gates; the launcher commits durably and restores a database
  snapshot on failure (`docs/internals/07_server-updates.md:3-35`;
  `apps/server/src/serviceLauncher.ts:56-69,1256-1467`).

### Remote access and platform boundaries

- **Trust model [D].** One environment is one OS user; a full-scope session is
  equivalent to a shell (`SECURITY.md:16-22`). The standard client scopes
  include terminal, filesystem and access management
  (`packages/contracts/src/auth.ts:156-178`).
- **Relay [S][D].** The hosted relay brokers DPoP-bound, replay-guarded
  bootstrap credentials and signs its responses, but holds no sessions
  (`apps/server/src/cloud/CloudLink.ts:1619-1690`). There is no end-to-end
  encryption; confidentiality is TLS per hop through a vendor tunnel
  (`docs/internals/06_t3-connect.md:34-42`).
- **Guest links [S].** Guest tokens are HMAC-derived from the share, so closing
  the share revokes them, and every request re-checks the live share
  (`apps/server/src/guest/GuestShareService.ts:242-347`). A guest cannot approve
  tools. When the owner sends a guest message, the agent receives an in-band
  prefix "Message from guest X, sent by the owner:" and up to 4,000 characters
  of free text, in the thread's current permission mode
  (`S/GuestShareDecider.ts:201-228`).
- **Push [S].** Payloads carry fixed headlines plus project and thread titles,
  publishing is opt-in, and a notification offers no approve action
  (`packages/shared/src/agentAwareness.ts:133-156`).
- **Rendered content [S].** Agent HTML is served with a sandbox CSP that gives
  an opaque origin but no `connect-src` or `default-src`
  (`apps/server/src/http.ts:76-80`), while MCP apps get `connect-src 'none'` by
  default (`packages/shared/src/mcpApp.ts:166-186`). Prompt links never send by
  themselves and strip invisible characters
  (`packages/shared/src/promptLinks.ts:4,38-67`).

### Strengths worth studying

1. A per-provider turn capability matrix that decides steer, queue or restart
   on the server, including "steering would cancel pending tools".
2. Approval authority bound to the live provider session and checked at
   execution; agents answer questions but never approvals.
3. An unanswered interrupt is reported as `unresponsive`, never as stopped.
4. Compensating multi-folder file restore that reports what it could not
   restore.
5. Curated, allowlisted failure text for people, and a non-retryable class for
   input that fails identically.
6. Process ownership recorded before the child runs, and host resource
   containment for many concurrent agents.
7. A stateless guest credential re-authorized against live state on every
   request, and push payloads minimal by construction.
8. A reviewer-facing `SECURITY.md` that lists principals, boundary-crossing
   classes and severity modifiers.

### Defects and risks

1. **Destructive conversation revert before file restore [S].** Revert calls
   the provider's conversation rollback first and restores files second
   (`S/CheckpointRollbackService.ts:445-456`); the rolled-back events are written
   only afterwards. For Codex the rollback is destructive
   (`S/Adapters/CodexAdapterV2.ts:10053-10058`). Scenario: an IDE holds the Git
   index lock, which the code itself anticipates (lines 86-95); Codex has lost
   turns 3–5, the file step fails and compensates, and T3 Code still shows those
   turns with their edits in place. The next message runs against a provider
   thread that does not remember them. Whether a retry is idempotent was not
   verified.
2. **Ambient credentials reach provider instances [S].** The provider guide
   says to strip ambient credentials an instance did not configure
   (`docs/internals/03_providers.md:11-13`). The instance environment starts from
   the full host environment
   (`packages/provider-core/src/server/instanceEnvironment.ts:8-35`); only the
   managed Codex runtime deletes API keys
   (`apps/server/src/provider/CodexManagedRuntime.ts:119-127`). Scenario: an API
   key in the user's service environment silently bills a Claude instance the
   person configured for a subscription account.
3. **Admin environment lock bypassed through the service environment [S].**
   Managed policy locks every instance environment
   (`apps/server/src/policy/managedProviders.ts:297-352`), but the user-owned
   service environment file may set any variable except four reserved names
   (`apps/server/src/serviceLauncher.ts:335-361`), and it reaches the providers
   through the merge above. Verified for Claude and Codex only.
4. **Declared enforcement strength has no reader [S].** Outside the adapter
   declarations and the schema, nothing reads `runtimePolicy.enforcement`. An
   admin who allows a `client-boundary` provider under an approval-required
   ceiling gets no warning, although the provider guide calls a misleading
   permission guarantee a bug.
5. **Host-run tools escape a read-only sandbox's network policy [S].**
   `html_preview` is annotated read-only and may run in read-only and plan modes
   (`apps/server/src/mcp/toolkits/html/tools.ts:68-79`), but it loads pages in the
   server's own headless browser, whose proxy blocks only local networks
   (`apps/server/src/htmlRender/headlessChrome.ts:45-52`). A turn with no network
   in its provider sandbox can still reach public hosts through the host.
6. **Agent HTML has unrestricted network when viewed [S].** The render CSP
   above has no `connect-src`, renders open inline without a click for the owner
   and for guests, and workspace pages may load sibling script and HTML files
   below their folder (`apps/server/src/assets/AssetAccess.ts:96-132,372-384`).
7. **Account sign-in grants a device full scope by default [S].**
   `requireConnectDeviceApproval` defaults to false
   (`packages/contracts/src/settings.ts:1463-1466`), and a relay-connected device
   receives the standard scopes, including terminal and access management
   (`apps/server/src/auth/EnvironmentAuth.ts:1302-1328`). It is documented as an
   accepted trust assumption, but it is the default.
8. **Outsider text crosses as an in-band label [S].** See guest links above.
   Guest text that imitates owner framing reaches the agent with "sent by the
   owner" and the thread's full permission mode.
9. **Host CLI mints a full-access session [S][I].** `t3 thread` on the host
   issues itself a full-access MCP session from the local auth store with no
   person in the loop (`apps/server/src/cli/thread.ts:250-286`), and new threads
   default to full access [D] (`docs/user/permission-modes.md:5`). An agent whose
   shell command is auto-approved can start a sibling thread outside the
   parent-mode cap that applies to delegated subagents.
10. **Revert safety sees only T3-tracked writers [S].** The isolation check
    covers T3 threads and sessions
    (`S/CheckpointRestoreSafety.ts:88-215`); edits from a terminal agent or an
    IDE in the same worktree are overwritten, and the pre-revert snapshot is
    deleted on success (`S/CheckpointService.ts:958-972`).

### Coverage against our current owner decisions

| T3 Code capability | Our current owner position | Result |
| --- | --- | --- |
| Steer, queue, interrupt; late steer becomes a turn | Runtime ADR-0091; ADR-0093 (open PR) | covered |
| Steer that would cancel pending tools; steer with attachments | ADR-0093 has no such capability or refusal | **gap T-3** |
| Queue hold after interrupt or restart; edit, reorder, cancel | ADR-0091 rejects undispatched input on close only | **gap T-1** |
| Team results delivered into a running turn | OD-026 delivery timing; ADR-0093 refuses other principals | **gap T-2** |
| Unresponsive interrupt | ADR-0091; ADR-0092 (open PR) | covered |
| Approvals bound to the session; agents never approve | ADR-0091; OD-032 and OD-012 additions (open PRs) | covered |
| Provider-neutral permission modes, child never above parent, admin ceiling | OD-004 lists runtime permissions; OD-012 delegation | **partial — gap T-4** |
| Plan-first execution with a durable plan | none found | **gap T-5** |
| Revert of conversation and files | OD-051 (open PR) | covered; ordering refinement **T-7** |
| One execution directory over several repositories | ADR-0062; OD-050 (open PR) assumes one repository | **gap T-6** |
| Failure classes, re-authentication, reset time | ADR-0094 and OD-004 addition (open PRs) | covered (stricter) |
| Input that fails identically (request too large) | ADR-0094 has no class for it | **gap T-9** |
| Enforcement strength per binding | Qualification registry and SR-AP-8; no published field | **gap T-10** |
| Allowance window observation before dispatch | OD-024 meters our own usage, not provider windows | **gap T-11** |
| Host resource ceilings, OOM attribution | ADR-0001 covers provider stop only | **gap T-8** |
| Uncertain prior effects told to the successor Run | OD-013 successor Runs; OD-032 last-mile effects | **partial — gap T-12** |
| Ambient environment isolation | Runtime ADR-0001 default-deny environment projection | covered (stricter); defects 2–3 are test cases |
| Egress of host-run tools for a contained turn | Runtime contained-turn egress covers the provider process; OD-052 (open PR) excludes rendered output | **gap T-13** |
| Rendering agent-produced HTML, SVG, PDF | ADR-0085 strict Markdown; OD-042 extension previews only | **gap T-14** |
| Notification channel content; no approval from a notification | OD-026 leaves presentation channels open | **gap T-15** |
| Outsider content a principal forwards | OD-052 (open PR) provenance; OD-048 guests | **partial — gap T-16** |
| Device enrollment, relay confidentiality | OD-038 explicit enrollment | covered; acceptance note **T-17** |
| Agent-reachable control credentials | OD-012 addition and runtime qualification plan (open PRs) | covered; defect 9 is a test case |
| Usage-limit auto-resume, account switching, provider retry windows | Runtime ADR-0006, ADR-0010, ADR-0090 | deliberately different — do not adopt |

## Implications and limits

Gaps are grouped by owner. "Extends" names the existing decision; nothing here
proposes a new OD before the owner decides.

### Agent runtime

**T-1. Queue disposition after interrupt, restart or uncertainty** (extends
ADR-0091). A person interrupts a wrong turn while three inputs are queued.
Nothing says whether the next input dispatches automatically, after an
interrupt or after a restart that left the handoff unknown, or who may edit,
reorder or cancel queued input. Automatic dispatch runs corrections the person
meant to discard. Acceptance: after an interrupt or restart the queue holds
until an explicit resume, and queue edits are principal-bound commands.

**T-3. Steering that cancels tools, and steering with attachments** (extends
ADR-0093). A provider whose native steering cancels in-flight tool calls
receives a correction during a long test run; the test is killed while the
steer reports acknowledged. Adapters should declare both properties, and a steer
that would cancel tools is refused or queued.

**T-8. Host resource containment for concurrent agents** (Host Custody, with
the class in ADR-0094). Five Agents share one desktop and one test suite grows
to 20 GiB; the OS may kill the runtime host or the orchestrator instead, and a
killed provider ends as `unclassified`. Acceptance: agent processes run under a
ceiling below the control plane, and an OOM kill is recorded against the
operation.

**T-9. Input that fails identically** (extends ADR-0094). A request-too-large or
context-overflow answer is neither `configuration_invalid` nor transient.
Without its own class, a released hold can dispatch the same context again.
The class tells Run Orchestration to require new context.

**T-10. Published enforcement strength** (Runtime Published Language, consumed
by OD-004 and OD-052). Work from an untrusted source should run only on Agents
whose approvals the provider enforces itself. Defect 4 shows the field needs a
consumer, not only a declaration.

**T-11. Read-only allowance window observation** (Runtime Published Language,
consumed by OD-024). Four Agents share a subscription at 95 % of its weekly
window; today the Orchestrator learns only from mid-turn `allowance_exhausted`
failures. A published window (kind, percent used, reset, checked at,
unavailable) lets Consumption Governance warn or defer before dispatch, with no
account switching.

### Orchestrator

**T-2. Team results into a running turn** (extends OD-026 with ADR-0093). A
reviewer finishes while the implementer is 40 minutes into a turn. ADR-0093
refuses steering from another principal; the product must decide whether the
Orchestrator delivers team results as a steer on the owner's behalf, at a safe
point, or only after the turn, and how they interleave with human input.

**T-4. Provider-neutral permission modes** (extends OD-004 with OD-012). A lead
in supervised mode delegates to an Agent on a provider without a supervised
equivalent, or a person raises the lead's mode mid-session. Decide the mode
vocabulary, the fallback direction (never emulated by auto-answering), the
child-never-above-parent rule and whether a mode change restarts the session.

**T-5. Plan-first execution** (Run Orchestration with OD-027). A person wants
one Agent to propose a plan read-only, approve it, and have another Agent
implement it. Decide plan state, its binding to Work and refusal of a
superseded plan.

**T-6. Multi-repository execution directory** (extends OD-050). One Work spans
two repositories; revert, cleanup and release must cover both and report what
they could not restore.

**T-7. Revert ordering with a destructive conversation step** (extends OD-051).
Defect 1 shows that "conversation first, then files" breaks when the provider's
rollback is destructive and the file step fails. Files are restored first, or
the conversation step is non-destructive, and a provider that offers only
destructive revert declares it.

**T-12. Uncertain prior effects in successor context** (extends OD-028 with
OD-013 and OD-032). A host restart interrupts an Agent pushing a branch;
reconciliation leaves the effect ambiguous. The successor Run's context carries
a typed notice built from reconciliation evidence, not a fixed string, and
creates no automatic continuation.

**T-13. Egress through host-run tools** (extends OD-052, with runtime
contained-turn egress). A contained Run calls a preview, fetch or delegation
tool that makes the network call from the host. Every tool executed outside the
sandbox for a turn inherits that turn's egress policy as an intersection, and a
read-only annotation never means no egress.

**T-14. Rendering agent-produced active content** (Execution Observation with
ADR-0085 and OD-042). A Run below full authority writes an HTML report; when a
reviewer opens it, its script sends content outside. Needed: opaque origin,
network closed by default, no sibling-file grants beyond bundled assets, no
automatic rendering for lower-trust viewers, and the producing Run's trust
class on the artifact.

**T-15. Notification channels** (OD-026, with the OD-012 presence proof).
Alerts reach mobile, email or chat through third-party push services. Payloads
are limited to a declared low classification with fixed templates, and
approvals are answered only inside an authenticated session.

**T-16. Forwarded outsider content keeps its source** (extends OD-052 with
OD-048; runtime delivery). A guest proposes text and a member forwards it into
a Run. Forwarding is not authorship: the text keeps its untrusted source class,
and the runtime delivers attribution through a structured channel rather than
an in-band label.

**T-17. Device enrollment default** (OD-038 acceptance note, low). Account
sign-in alone never enrolls a device into execution scope, and each deployment
profile states whether a hosted relay or tunnel can read traffic.

### Routing (2026-12-04)

| Gap | Routed to |
| --- | --- |
| T-1, T-8, T-11 | runtime ADR-0097, ADR-0098, ADR-0099 (proposed, [agent-runtime#279](https://github.com/agent-teams-ai/agent-runtime/pull/279)) |
| T-3; T-9, T-10 | runtime ADR-0093; ADR-0094 (same pull request) |
| T-2, T-15 | OD-026 ([agent-teams-orchestrator#131](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/131)) |
| T-4 | OD-012, kept apart from the OD-004 failure-class section (#131) |
| T-5; T-14 | new OD-055; new OD-054 (#131) |
| T-6 | OD-050 (#131) |
| T-12 | OD-013, since OD-028 is resolved by ADR-0073 (#131) |
| T-17 | OD-038 (#131) |
| T-7 | OD-051 ([agent-teams-orchestrator#127](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/127)) |
| T-13, T-16 | OD-052 ([agent-teams-orchestrator#129](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/129)) |

### Limits

- Source reading at one commit; no T3 Code behaviour was executed. Defect 1
  depends on a lock failure path read in code, not observed; defects 3 and 9
  were traced for the named providers and paths only.
- T3 Code is a single-OS-user product. Several of its accepted assumptions,
  such as full scope being equal to a shell, do not transfer to a multi-tenant
  orchestrator; they are cited for their failure shapes, not as targets.
- Coverage relies on keyword search plus reads of hit documents; some of our
  documents are in Russian.

## Sources

- T3 Code at
  [`e00ef1f0`](https://github.com/pingdotgg/t3code/tree/e00ef1f0eeca006ae43be6dd54be6ca069ea0a4a):
  `docs/internals/` (providers, environment auth, remote, T3 Connect, server
  updates), `docs/user/` (composer, permission modes, subagents,
  multi-repo projects, outside agents, remote access, guest links, HTML
  renders, prompt links, managed policy), `SECURITY.md`, and the source paths
  cited above under `apps/server`, `apps/web`, `packages/contracts`,
  `packages/provider-core`, `packages/shared` and `infra/relay`.
- Orchestrator at
  [`a66e4da`](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/a66e4da):
  `docs/open-decisions/`, `docs/decisions/`, `docs/domain/contexts/`,
  `docs/architecture/`; open pull requests #122–#130.
- Agent runtime at
  [`2e4d132a`](https://github.com/agent-teams-ai/agent-runtime/tree/2e4d132a):
  `docs/decisions/` (ADR-0001, ADR-0006, ADR-0010, ADR-0090, ADR-0091),
  `docs/architecture/`; open pull requests #276–#278.
- Earlier T3 Code research in this repository:
  [Effect architecture study](../studies/effect-architecture-and-reusable-mechanisms-2026-11-14.md)
  and [runtime industry study](../studies/agent-runtime-industry-architecture-research.md).
