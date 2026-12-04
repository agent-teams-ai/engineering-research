---
id: research.competitors.t3code-2026-12-03
type: research
status: active
owner: research/maintainers
summary: Pinned session control, provider runtime and remote-access audit; source findings, owner decision coverage and candidate refinements.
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

**Original owner baseline.** Orchestrator `origin/main`
[`a66e4da`](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/a66e4da),
agent-runtime `origin/main`
[`2e4d132a`](https://github.com/agent-teams-ai/agent-runtime/tree/2e4d132a),
this repository at `7d4f4b9`. At that baseline, owner changes proposed in open
pull requests counted as research/decision coverage where named, not accepted
or implemented capability: orchestrator #122–#130 (OD-049 to OD-053 and
additions to OD-004, OD-006, OD-012, OD-024, OD-027, OD-032 and OD-043) and
runtime #276–#278 (ADR-0092 turn liveness, the agent-reachable credential
qualification plan, ADR-0093 steering and ADR-0094 failure classification).

**Follow-up owner coverage.** Delivery review checked Runtime
[`a845ed7a`](https://github.com/agent-teams-ai/agent-runtime/tree/a845ed7aba55a15264d19ed81a207bb45a73200e),
Orchestrator main
[`816c6d29`](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/816c6d29789e4288d1095fd4b0d84368ba4d28cc)
and proposal snapshots #127
[`f4136526`](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/f413652674d4ddb01e94f2684a6ef944664c33c0),
#129 [`0c4fb428`](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/0c4fb428e01a3b23bcf31137cebfd73760e90acf)
and #130 [`aae57c71`](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/aae57c7163badc7694a5616160955a997fe9828a).
The coverage refinements below use those reads without changing the original
audit baseline. Merged proposal text remains proposed until its owner accepts
it; none of these reads establishes implementation, qualification or Runtime v3
production adoption.

**Method.** Source reading only, in three dimensions: session and change
control, provider runtime, and remote access and platform boundaries. No
T3 Code build, script, test or binary was run, no service was contacted and no
defect was exploited. Labels: **[S]** inspected source, **[D]** T3 Code
documentation claim, **[I]** inference. The source findings were re-read at
the cited lines by a second pass. Failure scenarios and consequences are
inferences unless separately labelled; no executed reproduction is claimed.
Our coverage was checked by keyword search over
the owner repositories' `docs/` plus reads of the hit documents; a missing hit
is weak evidence.

**Status.** Research input, not an owner decision. It adopts nothing, adds no
release gate and changes no score. Each routed question names the owner that
would decide it. These are candidate refinements, not seventeen required
features or prerequisites; reuse existing contracts and select only a
demonstrated need for the applicable capability profile.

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
- **Plan references [S].** A dispatch can name a proposed-plan artifact;
  a missing, non-active or foreign-project plan is refused
  (`S/Orchestrator.ts:8325-8358`). The code marks that plan completed during
  dispatch/run-attempt creation (8360-8372,8818-8826,10335-10343), not from
  evidence that implementation finished.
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
- **Curated failure text [S].** Error-cause messages are selected from
  allowlisted tags; displayed text is redacted and capped. Recognized HTTP 413
  input messages map to a fixed, non-retryable explanation
  (`packages/provider-core/src/server/failure.ts:46-50,103-325,338-355`).
- **Process custody [S].** The managed Linux path records pid, start time and
  boot id before releasing the gated child; startup attempts to retire recorded
  children of dead owners (`apps/server/src/process/providerProcesses.ts:45-145`).
  Startup retains the record when termination is not observed, so attempted
  cleanup must not be reported as confirmed retirement. A systemd slice supplies
  CPU/I/O weights, memory headroom and OOM attribution (`apps/server/src/process/agentScope.ts:25-100`).
  This registry is inactive on non-Linux platforms.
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
  default (`packages/shared/src/mcpApp.ts:166-186`). SVG has a separate
  `default-src 'none'` sandbox policy (`apps/server/src/http.ts:76`); the HTML
  observation does not establish behaviour for every rendered format.
  Prompt links never send by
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
6. Recorded ownership before gated Linux child execution, with explicit
   cleanup uncertainty and scoped host resource controls.
7. A stateless guest credential re-authorized against live state on every
   request, and push payloads minimal by construction.
8. A reviewer-facing `SECURITY.md` that lists principals, boundary-crossing
   classes and severity modifiers.

### Defects and risks

The list mixes source-level inconsistencies, conditional failure scenarios and
documented trust tradeoffs. It is not a list of ten reproduced vulnerabilities.

1. **Destructive conversation revert before file restore [S][I].** Revert calls
   the provider's conversation rollback first and restores files second
   (`S/CheckpointRollbackService.ts:445-456`); the rolled-back events are written
   only afterwards. For Codex the rollback is destructive
   (`S/Adapters/CodexAdapterV2.ts:10053-10058`). Scenario inferred from the ordering: if conversation rollback succeeds
   and file restore then fails (including the anticipated index-lock path,
   lines 86-95), the provider and product/file state can disagree. This path
   was not executed; subsequent recovery and retry idempotency were not
   established.
2. **Ambient credentials enter the instance environment [S][I].** The provider guide
   says to strip ambient credentials an instance did not configure
   (`docs/internals/03_providers.md:11-13`). The instance environment starts from
   the full host environment
   (`packages/provider-core/src/server/instanceEnvironment.ts:8-35`); only the
   managed Codex runtime deletes API keys
   (`apps/server/src/provider/CodexManagedRuntime.ts:119-127`). This creates a possible credential-selection mismatch with the
   configured instance. Actual provider credential selection and billing were
   not observed.
3. **Service environment extends locked instance configuration [S][I].**
   Managed policy locks every instance environment
   (`apps/server/src/policy/managedProviders.ts:297-352`), but the user-owned
   service environment file may set any variable except four reserved names
   (`apps/server/src/serviceLauncher.ts:335-361`), and it reaches the providers
   through the merge above. Traced for Claude and Codex only; no execution or
   separate OS privilege boundary was established. The single-user trust
   model matters when deciding whether this contradicts a claimed ceiling.
4. **Enforcement consumption was not established [S][I].** The audit did not
   identify a reader of `runtimePolicy.enforcement` outside declarations and
   schema. A missing search result is not proof that no consumer exists. The
   declared flag alone does not establish a warning or enforcement outcome
   under an approval-required ceiling; the provider guide requires honest
   permission guarantees.
5. **Host tools have a separate egress path [S][I].**
   `html_preview` is annotated read-only and may run in read-only and plan modes
   (`apps/server/src/mcp/toolkits/html/tools.ts:68-79`), but it loads pages in the
   server's own headless browser, whose proxy blocks only local networks
   (`apps/server/src/htmlRender/headlessChrome.ts:45-52`). Provider-sandbox
   policy alone does not establish the same restriction on that host path.
   Whether a selected turn policy promises this boundary needs qualification;
   a read-only annotation itself does not promise no network access.
6. **Agent HTML's CSP does not restrict outbound origins [S][I].** The render
   CSP above has neither `connect-src` nor `default-src`; its opaque origin is
   still a meaningful restriction. Renders may open inline, and workspace
   pages may load sibling assets below their folder
   (`apps/server/src/assets/AssetAccess.ts:96-132,372-384`). Actual network
   effects and deployment egress controls were not exercised.
7. **Account sign-in grants a device full scope by default [S].**
   `requireConnectDeviceApproval` defaults to false
   (`packages/contracts/src/settings.ts:1463-1466`), and a relay-connected device
   receives the standard scopes, including terminal and access management
   (`apps/server/src/auth/EnvironmentAuth.ts:1302-1328`). It is documented as an
   accepted trust assumption, but it is the default.
8. **Provider-facing guest attribution uses an in-band label [S][I].** See
   guest links above. The same decider also returns structured guest attribution
   for clients (`S/GuestShareDecider.ts:201-222`), which is counterevidence to
   a claim that provenance is absent everywhere. The provider-text boundary
   merits review; an actual authority change through that text was not shown.
9. **Host CLI mints a full-access session [S][I].** `t3 thread` on the host
   issues itself a full-access MCP session from the local auth store with no
   person in the loop (`apps/server/src/cli/thread.ts:250-286`), and new threads
   default to full access [D] (`docs/user/permission-modes.md:5`). This is
   relevant to any claim that delegated-thread limits isolate same-user host
   authority; T3's documented full-scope-equals-shell model is counterevidence
   to treating that alone as an OS boundary violation. No escalation was run.
10. **Revert safety sees only T3-tracked writers [S].** The isolation check
    covers T3 threads and sessions
    (`S/CheckpointRestoreSafety.ts:88-215`); concurrent edits outside those
    tracked writers may be overwritten. The pre-revert snapshot is deleted on
    success (`S/CheckpointService.ts:958-972`). The external-writer scenario
    was not executed.

### Coverage against our current owner decisions

"Covered" below means an existing accepted contract or an explicitly named
proposal addresses the decision. It does not assert executed capability;
"gap" is a candidate question, not proof of absence from a keyword search.

| T3 Code capability | Our current owner position | Result |
| --- | --- | --- |
| Steer, queue, interrupt; late steer becomes a turn | Runtime ADR-0091; ADR-0093 (proposed) | covered |
| Steer that would cancel pending tools; steer with attachments | Proposed ADR-0093 defines exact operation and no implicit queue; capability detail remains | **refinement T-3** |
| Queue hold after interrupt or restart; edit, reorder, cancel | ADR-0091 specifies durable queue/claim handling and blocking on uncertain handoff; known-undispatched editing/disposition is a product choice | **partial — refinement T-1** |
| Team results delivered into a running turn | OD-026 delivery timing; ADR-0093 refuses other principals | **gap T-2** |
| Unresponsive interrupt | ADR-0091; ADR-0092 (proposed) | covered |
| Approvals bound to the session; agents never approve | ADR-0091; OD-032 and OD-012 additions (proposed) | covered |
| Provider-neutral permission modes, child never above parent, admin ceiling | OD-004 lists runtime permissions; OD-012 delegation | **partial — gap T-4** |
| Plan-first execution with a durable plan | none found | **gap T-5** |
| Revert of conversation and files | OD-051 proposal covers mismatched partial results in either order and destructive-step scenarios | covered in proposal; qualification scenario **T-7** |
| One execution directory over several repositories | ADR-0062; OD-050 (proposed) assumes one repository | **gap T-6** |
| Failure classes, re-authentication, reset time | ADR-0094 and OD-004 addition (proposed) | covered (stricter) |
| Input that fails identically (request too large) | ADR-0091 typed invalid input; proposed ADR-0094 action classification | **mapping question T-9** |
| Enforcement strength per binding | Exact-profile qualification owns guarantees; consumer projection remains optional | **projection question T-10** |
| Allowance window observation before dispatch | ADR-0090 already permits private provider limit reads; OD-024 public projection is separate | **optional projection T-11** |
| Host resource ceilings, OOM attribution | Existing contracts define capacity vectors, admission/reclaim and native keeper ownership | **profile refinement T-8** |
| Uncertain prior effects told to the successor Run | OD-013 reconciliation; ADR-0073 context lifecycle (resolved OD-028); OD-032 successor context | **covered in principle; mapping refinement T-12** |
| Ambient environment isolation | Runtime ADR-0001 default-deny environment projection | covered (stricter); findings 2–3 suggest qualification cases |
| Egress of host-run tools for a contained turn | OD-052 proposal now includes host-tool egress under a selected restriction | covered in proposal; qualification scenario **T-13** |
| Rendering agent-produced HTML, SVG, PDF | ADR-0085 strict Markdown; OD-042 extension previews only | **gap T-14** |
| Notification channel content; no approval from a notification | OD-026 leaves presentation channels open | **gap T-15** |
| Outsider content a principal forwards | OD-052 proposal preserves per-item source on forwarding/copying and reauthorizes delivery; OD-048 guests | covered in proposal; boundary mapping **T-16** |
| Device enrollment, relay confidentiality | OD-038 explicit enrollment | covered; acceptance note **T-17** |
| Agent-reachable control credentials | OD-012 addition and runtime qualification plan (proposed) | covered in proposal; finding 9 suggests a scoped qualification case |
| Usage-limit auto-resume, account switching, provider retry windows | Runtime ADR-0006, ADR-0010, ADR-0090 | deliberately different — do not adopt |

## Implications and limits

Questions and acceptance refinements are grouped by owner. "Extends" names
the existing decision; nothing here adopts a new OD, implementation, public
field or mandatory profile. Already-covered invariants stay with their owners.

### Agent runtime

**T-1. Queue disposition after interrupt, restart or uncertainty** (extends
ADR-0091). That contract specifies durable queue order/claims and blocking the
next handoff after uncertain recovery. The remaining product question is
how a person's Stop affects known-undispatched input and who may edit, reorder
or cancel it. Choose disposition through the existing owner policy and
principal-bound commands. A clean restart does not by itself require a new
human hold, and an explicit resume never overrides unresolved handoff
uncertainty.

**T-3. Steering that cancels tools, and steering with attachments** (extends
ADR-0093). A provider whose native steering cancels in-flight tool calls
receives a correction during a long test run; the test is killed while the
steer reports acknowledged. Declare and qualify both properties, then let
the owner select the admissible profile; tool cancellation is not universally
forbidden by this research. Preserve ADR-0093's no implicit queue rule: only
after a refusal proven before handoff may the caller explicitly submit ordinary
queued input. A possibly delivered steer must not be queued or replayed.

**T-8. Host resource containment for concurrent agents** (Host Custody;
classification question in ADR-0094). ADR-0001 already owns capacity resource vectors, reservations,
admission and reclaim; the selected native keeper owns technical enforcement.
The candidate refinement is profile-specific control-plane headroom and
operation-bound resource-exhaustion/OOM evidence where observable. Reuse those
owners and distinguish observed attribution from unknown; this does not add a
universal ceiling, new supervisor or mandatory failure class, and a cooperative
same-user profile does not become hostile containment.

**T-9. Input that fails identically** (extends ADR-0094). A request-too-large or
context-overflow answer may need a different actionable explanation.
ADR-0091 already has typed invalid input, and ADR-0094's classification is
proposed. Decide whether existing outcomes or an additional public mapping
adequately explain the proven input/model/limit condition. Do not infer that
new context is always the correction, erase unknown-start/effect evidence or
create retry authority; a new class is an option, not a prerequisite.

**T-10. Published enforcement strength** (Runtime Published Language, consumed
by OD-004 and OD-052). Publish the relevant qualified guarantee and limits of
the exact binding/profile where consumers need them. The existing policy owner
compares that evidence with its required boundary, whether a provider, Host,
runtime or tool capability enforces it. A self-declared `native` flag is not
qualification, and a weaker cooperative profile must not silently substitute
for required enforcement. Reuse existing qualification records and consumers.

**T-11. Read-only allowance window observation** (Runtime Published Language,
consumed by OD-024). ADR-0090 already permits private provider limit reads.
The optional question is a provider-neutral projection for Consumption
Governance when it has a concrete pre-dispatch use. Keep unavailable/stale
observations explicit and disclose no account identity. A window is advisory
evidence, not a quota reservation or new permission for automatic retry,
reset-time resume or account switching.

### Orchestrator

**T-2. Team results into a running turn** (extends OD-026 with ADR-0093). A
reviewer finishes while the implementer is 40 minutes into a turn. ADR-0093
refuses steering from another principal; the product must decide whether the
Orchestrator delivers team results through an explicitly authorized,
principal-bound command at a supported safe point, or after the turn, and how
they interleave with human input. Preserve the original author, source class
and causation; forwarding never impersonates owner authorship or silently
widens authority. Reuse OD-026/OD-012/OD-052 delivery rules.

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
Finding 1 supplies a conditional failure scenario. OD-051 already requires
that neither order resume a generation against mismatched state when either
owner succeeds and the other fails. Reversing the steps alone is insufficient.
For a selected joint-revert profile, retain owner-local step identity, outcomes
and recoverable evidence, reconcile partial/unknown results and declare any
destructive provider capability. Conversation-only or no product revert remain
smaller open alternatives; no cross-owner atomic transaction is implied.

**T-12. Uncertain prior effects in successor context** (extends OD-013 and
OD-032; context ownership follows ADR-0073, which resolved OD-028). A host
restart interrupts an Agent pushing a branch;
reconciliation leaves the effect ambiguous. The successor Run's context carries
the relevant owner facts from reconciliation evidence through the existing
context orientation contract routed through ADR-0073 (historical OD-028).
OD-013/OD-032 already cover uncertainty and prior effects; the remaining question is the precise projection and its qualified
consumer, not a new continuation subsystem or an automatic continuation.

**T-13. Egress through host-run tools** (extends OD-052, with runtime
contained-turn egress). A contained Run calls a preview, fetch or delegation
tool that makes the network call from the host. OD-052 already proposes this
acceptance case. Where the selected profile restricts that egress, the
existing host-tool capability must enforce the applicable intersection or
refuse the unsupported operation; provider sandboxing or a read-only label
alone is not evidence. This introduces no universal proxy or second authority.

**T-14. Rendering agent-produced active content** (Execution Observation with
ADR-0085 and OD-042). A Run below full authority writes an HTML report; when a
reviewer opens it, active content may cross a different boundary from the
producing Run. Select a rendering profile by format, audience and required
authority. Prefer an inert representation when sufficient; if active rendering
is selected, qualify its origin, egress and asset grants and preserve producing
source provenance. Do not prescribe one HTML policy for every SVG/PDF/viewer
or require a new human approval for every permitted artifact.

**T-15. Notification channels** (OD-026, with the OD-012 presence proof).
Alerts reach mobile, email or chat through third-party push services. Payloads
are limited to a declared low classification with fixed templates, and
approvals are answered only inside an authenticated session.

**T-16. Forwarded outsider content keeps its source** (extends OD-052 with
OD-048; runtime delivery). A guest proposes text and a member forwards it into
a Run. OD-052 already preserves per-item source class through forwarding,
copying and summarizing, and reauthorizes delivery. Qualify the selected
runtime/provider mapping of author, forwarder and authorization separately;
a text prefix alone is not an authority boundary. The proposal is coverage of
the decision, not evidence that every adapter implements it.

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

- Source reading at one commit; no T3 Code behaviour was executed. Finding 1
  depends on a failure path read in code, not observed; findings 3 and 9 are
  limited to the named source paths and the documented single-user model.
  Source inconsistencies and inferred risks are not executed exploit evidence.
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
