---
id: research.competitors.openclaw-2026-12-03
type: research
status: active
owner: research/maintainers
summary: Pinned channel, execution and gateway source observations, trust-model limits and candidate refinements routed to existing owners, excluding earlier plugin research.
related:
  - research.studies.runtime-industry
  - research.competitors.t3code-2026-12-03
---

# OpenClaw product-capability source audit — 2026-12-03

## Scope and status

**Subject.** [OpenClaw](https://github.com/openclaw/openclaw) `main` at
[`48535381`](https://github.com/openclaw/openclaw/tree/485353819af52f29785bbbd964618bf8f56f217d)
(commit 2026-12-03). OpenClaw is a personal assistant gateway: it connects
chat channels (WhatsApp, Telegram, Slack, Discord and others) to agents, runs
scheduled automation and sub-agents, and pairs companion device nodes.

**Relation to earlier OpenClaw research.** Earlier studies cover the plugin
manifest, registry, reload and turn handover
([headless plugin study](../studies/headless-plugin-and-module-architecture-2026-11-30.md),
[composition and scale evidence](../studies/composition-and-scale-evidence.md)),
the single-operator trust model
([runtime industry study](../studies/agent-runtime-industry-architecture-research.md)),
and, in the orchestrator's harness research, queue steering, memory provenance
and command-queue lanes. This audit does **not** revisit them. OpenClaw
supports one operator or a mutually trusting team per gateway. Its pinned
[security policy](https://github.com/openclaw/openclaw/blob/485353819af52f29785bbbd964618bf8f56f217d/SECURITY.md)
treats authenticated Gateway callers, host/config access and authorized shell
changes as trusted-operator authority; session routing is not per-user host
authorization. Findings below distinguish that deliberate policy from source
risks. They do not establish a bypass of the documented trust boundary.

**Our side.** Orchestrator `origin/main`
[`816c6d2`](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/816c6d2),
agent-runtime `origin/main`
[`a845ed7a`](https://github.com/agent-teams-ai/agent-runtime/tree/a845ed7a).
The original audit also names proposals in orchestrator #129, #130 and #131
and runtime #279, including the routing of the
[T3 Code audit](t3code-capability-audit-2026-12-03.md). Coverage below means
decision or proposal coverage at those snapshots, not implementation, acceptance
of an open proposal, or runtime-v3 production adoption. The follow-up review
credits existing ownership and narrows the candidate refinements; it does not
require all of them to be adopted.

**Method.** Source reading only, in three dimensions: channels and inbound
routing, automation and agent execution, and gateway, nodes and operational
security. No OpenClaw build, script, test or binary was run, no service was
contacted and no defect was exploited. Labels: **[S]** inspected source,
**[D]** OpenClaw documentation claim, **[I]** inference or candidate scenario.
A second source-reading pass checked key claims and counterevidence; it does
not turn an inferred failure into an executed or verified defect.

**Status.** Research input, not an owner decision. It adopts nothing, adds no
release gate and changes no score.

## Evidence and counterevidence

OpenClaw paths are relative to the repository root at the pinned commit.

### Channels and inbound routing

- **Sender admission [S][D].** DM policies are disabled, open, allowlist or
  pairing; an unknown sender under pairing gets a one-hour code and nothing is
  processed until an owner approves (`docs/channels/pairing.md:20-35`;
  `src/channels/message-access/sender-gates.ts:44-122`). Each sender identifier
  carries a strength (verified, asserted, unverified, mutable) and a policy may
  require a minimum (`src/channels/message-access/identifier-authentication.ts:1-48`).
- **Trigger versus visibility [D].** Who may start a run is separate from what
  enters the prompt; by default history, quotes and forwards from senders who
  may not trigger the agent still reach it, labelled untrusted
  (`docs/channels/groups.md:191-205`).
- **Sessions [S].** The DM session scope defaults to one shared `main`
  session; `per-peer` omits the channel from the key, and identity links match a
  bare peer ID on every channel (`src/routing/session-key.ts:179-272`).
- **Multi-agent rooms [S].** One root message gets up to 16 agents, 1–4 rounds
  and 1–32 turns, reserved before launch. Later rounds see sibling replies as a
  size-capped digest labelled "not instructions", an agent may pass with
  `NO_REPLY`, and the exchange ends when all pass
  (`src/auto-reply/group-thread.ts:26-197`). The budget lives in memory.
- **Duplicates and uncertain sends [S].** Inbound dedupe holds a claim, then
  commits or releases (`src/auto-reply/reply/inbound-dedupe.ts:12-110`). An
  outbound send of unknown outcome is reconciled with the channel first; without
  proof only a plain-text final reply is resent once, then the user gets an
  uncertainty notice (`src/infra/outbound/delivery-queue-recovery-policy.ts:17-111`).
- **Bot loops [S].** Bot-to-bot protection is an in-memory rate limit per bot
  pair, 20 events per minute by default, subject to configuration and channel
  gates (`src/channels/turn/bot-loop-protection.ts:20-34`;
  `src/plugin-sdk/pair-loop-guard-runtime.ts:85-150`).

### Automation and agent execution

- **Cron [S][D].** One run per job at a time; a bounded, staggered catch-up of
  missed jobs with agent work deferred after startup
  (`src/cron/service/timer-constants.ts:17-21`). After a restart a recorded
  terminal result is restored, and one retry happens only if delivery had not
  started and the job's configuration revision is unchanged
  (`src/cron/store/run-recovery.kernel.ts:212-226`).
- **Unattended grants [S].** The standing-grant path binds a job and its
  configuration revision to command, working directory and environment, and
  rechecks current occurrence and host policy
  (`src/agents/bash-tools.exec-cron-grant.ts:28-110`). An existing valid grant
  is distinct from a request that still needs approval; this excerpt does not
  establish that every unattended action needs a connected human.
- **Sub-agents [S][D].** The defaults include depth 5, a five-child limit and
  per-session concurrency. The same module also defines top-level concurrency
  configuration (`src/config/agent-limits.ts:5-45`;
  `docs/tools/subagents/operations.md:352`). These settings alone do not prove
  an aggregate simultaneous descendant count or absence of every wider bound.
- **Liveness and loops [D].** The tool-repeat guard compares name and
  canonical arguments, not results. It warns on the third identical call and
  blocks matching calls on the twentieth; a turn ends only when all calls in
  that batch are blocked. Different calls, new input and declared repeatable
  tools affect this heuristic (`docs/tools/loop-detection.md:16-43`).
- **Compaction [S].** An eligible non-manual summary timeout can select a
  deterministic fallback that commits a prepared cut without a new summary,
  with a warning in this path
  (`src/agents/embedded-agent-runner/compaction-session-execution.ts:568-602`;
  `src/agents/compaction-summary-refusal.ts:98-114`). Other branches refuse or
  retain degradation provenance. This excerpt does not prove that no caller,
  persisted event or UI exposes a notice.
- **Failover [D].** Auth-profile rotation, a model fallback chain and an
  automatic retry of refused requests under an elevated access program are on by
  default (`docs/concepts/model-failover.md:130-213`). Our compared runtime
  contracts do not grant those automatic transitions; record the different
  authority model without importing it.

### Gateway, nodes and operations

- **Exposure [S].** The gateway refuses to start on a non-loopback bind
  without a secret, Tailscale exposure without a loopback bind, or a trusted
  proxy without a proxy list (`src/gateway/server-runtime-config.ts:86-133`).
- **Scopes [S][D].** Direct HTTP surfaces that opt into shared-secret
  authorization receive trusted-operator defaults; declared scopes and role
  ceilings use a different path (`src/gateway/http-auth-utils.ts:635-677`).
  This is explicit operator-secret policy, not evidence that any authenticated
  end-user or an unauthenticated request acquires that authority.
- **Devices and nodes [D].** Device pairing and capability-surface approval
  are separate; widening creates a pending request and queued work rechecks the
  pairing identity and generation. Previously approved commands may remain
  effective while widening waits. The docs also say already-started work may
  finish (`docs/gateway/pairing.md:27-61,256-289`); revocation must not be read
  as a proved instantaneous stop of every external effect.
- **Configuration [D].** Invalid changes keep the last accepted configuration,
  accidental clobbers are blocked, a verified last-good copy is kept, and the
  saved revision is shown apart from the applied one
  (`docs/gateway/configuration.md:122-156`).
- **Posture audit [S][D].** `openclaw security audit` reports stable check IDs,
  keeps suppressions visible, and `--fix` applies only safe repairs
  (`docs/gateway/security/audit-checks.md:10-160`).
- **Secrets [D].** A default-off egress proxy puts sentinels in eligible
  Gateway-hosted exec environments and substitutes protected store values for
  authorized HTTPS hosts. Other execution paths differ; store values are not
  encrypted at rest. This documents one mediation path, not complete isolation
  from a process with trusted host access
  (`docs/gateway/secrets/secret-store-and-egress.md:16-24,47-66,100-130`).

### Strengths worth studying

These are source or documentation observations above, not qualified guarantees
for our product or reasons to duplicate their architecture.

1. A local turn budget for multi-agent rooms, labelled sibling output and an
   explicit pass; useful input to an owner-selected conversation policy.
2. Ranked sender-identifier strength and explicit account-link evidence.
3. A typed reconciliation policy for sends of unknown outcome; its permitted
   resend is a product policy, not proof that an earlier effect did not occur.
4. Automation grants bound to a revision and operation context, with current
   authority checks; useful for authorized unattended work.
5. Enrollment separate from capability-surface authorization, with generation
   rechecks; neither per-command human approval nor instant physical stop follows.
6. Startup exposure checks and documented configuration/audit behavior with
   visible suppressions; qualification would still need the selected profile.
7. Optional credential mediation with an explicit execution-path scope.

### Defects and risks

The items below are source observations, documented trust tradeoffs and inferred
risks; no executed defect or authorization-boundary bypass is claimed.

1. **Mutable sender selectors [S][I].** Tool and elevated-mode policy includes
   mutable-name selectors (`src/config/tools-by-sender.ts:153-166`;
   `src/auto-reply/reply/reply-elevated.ts:186-215`). Such selectors need care if
   identity-bearing authorization is intended. The audit warns about them;
   this review does not demonstrate an unauthorized transition or a bypass.
2. **Elevated-mode default needs precise documentation [S][I].** The inspected
   enablement expression is default-on unless explicitly disabled
   (`reply-elevated.ts:232-237`), while the cited prose describes explicit
   enablement. The allowlist and other applicable policy still gate execution;
   default enablement alone does not prove granted host access.
3. **Shared DM context is a trust-policy choice [S][D][I].** The default `main`
   session is shared, while narrower session keys and identity links have
   different scopes (`src/routing/session-key.ts:179-272`). This can conflict
   with a consumer's expected conversation privacy, but the documented gateway
   model does not promise mutually untrusted-user isolation. Cross-channel
   identity-link collisions are a mapping scenario to qualify, not an observed
   disclosure in this review.
4. **Rate protection is not a total causal-work budget [S][I].** The bot-pair
   guard retains an in-memory event window. That mechanism alone does not prove
   a total bound across time or restart; neither does it prove a real exchange
   continues indefinitely when other policies, replies or limits intervene.
5. **Summaryless compaction needs observable meaning [S][I].** The inspected
   timeout branch can commit a deterministic cut without a new summary. The
   refusal-floor path separately records degradation. Whether every consumer
   sees adequate compaction information requires wider contract qualification;
   loss of a particular instruction and global absence of notice are unproven.
6. **Admission retirement and native cleanup differ [S][I].** The cancellation
   path returns separate `drained` and `forceCleared` facts and notes that fenced
   admission may retire while the exact native attachment still owns cleanup
   (`src/agents/embedded-agent-runner/runs.ts:768-790`). This is useful evidence
   for keeping physical completion separate from authority fencing. It does
   not by itself establish unsafe overlapping authority or a lost cleanup owner.
7. **Per-lineage limits do not establish aggregate occupancy [S][D][I].** The
   depth and child defaults are not evidence of thousands of simultaneously
   active descendants. The module also defines top-level concurrency settings;
   tracing all scheduler/capacity paths would be needed to characterize an
   overall bound. Our existing capacity and custody owners remain the first fit.
8. **Operator-secret defaults require the stated deployment model [S][D].**
   The shared-secret HTTP branch explicitly grants trusted-operator defaults;
   the other path applies declared-scope and role constraints. This is a
   documented policy choice. It does not show that every SSO user becomes an
   owner; a product requiring distinct principals must qualify its actual
   authentication and authorization mapping.
9. **Custom redaction composition is policy-sensitive [S][I].** In the
   inspected resolver, a valid nonempty custom list need not include every
   built-in pattern; malformed entries cause defaults to be retained, and the
   AWS matcher is always added (`src/logging/redact.ts:231-277`). This supports
   reviewing the effective policy, not a claim that every log, bundle and
   telemetry path was traced or that a credential was disclosed.
10. **Device surfaces use different privacy policies [S][I].** `sms.search`
    is in an explicit high-risk list while several other personal-data reads
    occur in platform defaults (`src/gateway/node-command-policy.ts:59-136`).
    Availability still depends on enrollment, advertised surface, normal command
    policy and platform permissions. Different defaults invite product review;
    they do not prove a missing authorization boundary.
11. **Backup export has an intentional secret-bearing mode [S][D][I].** The
    manual Git-backup path warns when push is requested without secret
    exclusion (`src/commands/backup-git.ts:143-145`); the docs describe retained
    credential rows and require an appropriate private destination
    (`docs/cli/backup.md:565-600`). This is an operator-selected disclosure risk,
    not evidence of an unauthorized upload or a universal backup policy.
12. **Restore needs current-authority reconciliation [D][I].** The docs warn
    that approvals and delivery state roll back, list credential/device records
    in backup scope, and require a separate offline activation step
    (`docs/cli/backup.md:347-365,565-600`). They do not establish that a revoked
    device actually regains access. Treat that as a recovery scenario to qualify
    against the current owners and authority state.
13. **Suppression changes follow host authority [D][I].** Suppression edits by
    agent-run shell commands follow ordinary exec policy; the docs preserve
    suppressed findings and a visible filtering indicator
    (`docs/cli/security.md:95-118`). Trusted host/config write authority is
    explicit in the security model. Our governance requirements may be narrower,
    but a new human approval for every edit is not established by this evidence.

### Coverage against our current owner decisions

This table separates existing contract ownership from candidate refinements.
“Specified” and “proposed” are document states, not production readiness. A
search that found no explicit scenario does not prove that a capability is absent.

| OpenClaw capability | Our current owner position | Candidate follow-up |
| --- | --- | --- |
| Unknown-sender pairing and allowlists | ADR-0074 and OD-034 defer connectors; proposed OD-052 governs provenance, current authority and optional containment | deferred; qualify a selected connector |
| Routing to one agent; conversation audience | Orchestrator ADR-0101 rosters and Agent Communication specify audience ownership | decision coverage; no comparative implementation claim |
| Inbound dedupe; acknowledgement versus admission | ADR-0074, OD-049 and runtime ADR-0006/0091 specify relevant boundaries | decision/proposal coverage |
| Uncertain outbound sends and successor orientation | OD-032 and proposed OD-013 refine reconciliation; accepted ADR-0073 resolves OD-028 | existing ownership and proposal coverage |
| Provenance and authority narrowing | Proposed OD-052 retains origin and reauthorizes delivery | proposal coverage |
| Several agents in one conversation; causal work | ADR-0101 coordinator, OD-026 attention and OD-033 work graph | O-1: selected budget/addressing refinement |
| Sender identity strength, link proof and absent scope data | Proposed Identity Registry and OD-012 own linking and authority | O-2: connector mapping/qualification |
| Unattended trigger-originated Work | OD-049 separates trigger occurrence from Work; OD-032 and governance own durable grants | O-3: missing-authority disposition |
| Enrollment and capability surfaces | OD-038 and OD-004 own worker admission and dispatch eligibility | O-4: widening and generation scenarios |
| Restored enrollment and credentials | OD-029, OD-038 and current authorization/credential owners | O-5: recovery revalidation scenario |
| Runtime posture audit and suppressions | OD-021 `host doctor` and OD-039 attestations | O-6: optional existing diagnostic surface |
| Redaction and diagnostic destinations | OD-014 specifies testable redaction | O-7: selected export-policy refinement |
| Saved versus applied configuration revision | ADR-0063 supplies a run policy snapshot | O-7 note; justify separately if needed |
| Repeated tools and semantic progress | Runtime ADR-0092 already allows a provider-specific semantic inactivity budget | R-1: optional outcome-aware qualification |
| Native compaction observations | Accepted ADR-0073 resolves OD-028; runtime ADR-0091 preserves uncertain attribution | R-2: optional provider observation detail |
| Mediated credential use | Runtime ADR-0001 specifies exact Runtime Security egress and Provider Access generations; ADR-0090 specifies a scoped broker | R-3: qualify optional tool-credential mediation |
| Session fencing versus physical cleanup | Runtime ADR-0006/0091, process custody and capacity contracts distinguish unresolved outcomes | existing decision coverage; qualification still separate |
| Sub-agent fan-out and resource use | OD-033, existing runtime capacity/custody and proposed ADR-0098 | already owned; no additional supervisor implied |
| Automatic model/profile fallback or refusal escalation | Compared runtime ADR-0006, ADR-0010 and ADR-0090 do not grant these transitions | deliberately different; do not adopt from analogy |

## Implications and limits

### Orchestrator

The following are owner-routed questions and acceptance scenarios. Prefer a
small addition to an existing policy or contract when it resolves an actual
product need; this audit does not mandate ten new mechanisms.

**O-1. Several Agents in one conversation** (Agent Communication with Agent
Attention; OD-026, ADR-0101 and OD-033). Decide how a selected conversation
policy addresses Agents and records a pass/no-reply outcome. Where amplification
is a product risk, bind a bounded work budget to existing message/Work causation
and reserve it within the owning consistency boundary. Restart must not erase an
already-used reservation. Reuse existing identities and keyed handoffs; do not
require a new causal-root registry, a universal field on every historical
message or an atomic transaction across owners. Rate limits can remain enough
for a simpler supported mode.

**O-2. External sender identity strength** (Identity Registry with OD-012;
OD-034 and ADR-0074). For a selected connector, retain the installation/account
namespace, stable native identity where available, transport authentication
strength and link evidence. Mutable display names alone do not establish a new
principal or widen its authority. Missing authorization evidence must not invent
broader authority; a shared credential has exactly the policy-bound authority
of its authenticated principal. This refines the existing identity/governance
owners rather than introducing another identity registry.

**O-3. Missing authority in unattended Work** (OD-049 with OD-032). Existing
valid grants can authorize automation without a human at every action. If an
operation needs authority that is absent, the owning policy may wait with a
bounded expiry or refuse it. Distinguish a trigger occurrence that never created
Work from an already-created Work/Run with known or uncertain effects; the
latter is not retroactively “skipped.” Reusable authorization remains bound to
its actual operation, scope, revision and validity, with owner-policy
revalidation after relevant changes, not indiscriminate invalidation after any
edit.

**O-4. Worker capability widening** (OD-038 with OD-004). Enrollment alone
must not silently authorize a newly offered surface. Compare declared surfaces
with the current approved capability scope and revalidate relevant enrollment
and dispatch generations. Existing policy may authorize a class of changes or
require a new decision for a widening. Keep previous valid capabilities usable
where allowed; do not require a separate human approval for every offered tool
or infer physical completion from revocation alone.

**O-5. Authority after restore** (OD-029 with OD-038 and current credential
owners). Reconcile restored enrollment/grant state against current authority
before use. Reuse existing revocation/generation and recovery records; refuse
or retain uncertainty when current authority cannot be established. An external
epoch store is one possible implementation only if existing ownership cannot
satisfy the selected recovery scenario, not a mandatory global service or a
cross-owner atomic restore transaction.

**O-6. Runtime posture observations** (OD-021 `host doctor`, with OD-039).
If needed, extend the existing read-only diagnostic surface with stable check
identities, scope/provenance and visible suppressions. Suppression changes must
have current authority under existing governance; policy may delegate bounded
machine actions. A diagnostic finding or agent suggestion does not authorize
repair. Any repair mode remains explicit and scoped; a new audit subsystem or
human approval for every suppression is not implied.

**O-7. Redaction and diagnostic export** (OD-014). A selected disclosure policy
should make its effective redaction rules and destination visible, prevent
configuration from silently weakening required protection, and authorize the
actual data scope and destination. Existing grants may cover recurring exports;
a fresh human consent per upload is not universal. An intentionally different
profile must be explicit and authorized, and redaction is not proof that all
sensitive information was removed. Exposing saved versus applied configuration
revision is a separate low-priority usability question, not a new service.

### Agent runtime

**R-1. Outcome-aware repetition evidence** (ADR-0092). Identical tool arguments
can be useful polling or repeated work with new results; identity alone is not
proof of a stall. If an exact provider profile can qualify repetition without
new relevant results or other progress, feed that evidence into the existing
provider-specific semantic inactivity budget. The silence budget is not a
substitute while tools are active. Polling exceptions must not convert stale
results or heartbeats into semantic progress. Keep this optional and bounded,
with an honest unknown when evidence is insufficient; no new global registry or
automatic retry authority follows.

**R-2. Native compaction observations** (runtime observation owner, consumed by
Agent Context under accepted ADR-0073, which resolves OD-028). A provider's
compaction signal can become an attributed observation with provider-reported
mode/grade and explicit unknowns. A summary or a grade does not prove that a
particular constraint survived or was lost. A profile that cannot observe the
event says so; unresolved session/turn attribution stays unknown under
ADR-0091. This is an optional contract refinement, not a new context subsystem
or permission to replay work, switch provider or fabricate missing content.

**R-3. Optional tool-credential mediation** (ADR-0001 credential custody and
Runtime Security egress, with the Orchestrator's current grants). The existing
contracts already specify exact egress authority and credential generations;
ADR-0090 describes a scoped provider broker. A tool profile may additionally
qualify placeholder substitution through those owners. Host/scheme matching
alone is insufficient: final-dispatch/redirect authority, credential storage,
other execution paths and observable responses must fit the declared boundary.
A placeholder in an environment is not proof of complete unreadability under
ordinary same-user host access. Rotation must not silently rebind an old grant
to a new credential generation. An unqualified capability is reported
unavailable, and an operation requiring its guarantee is refused. This proposes
neither a universal proxy nor instantaneous revocation of external effects.

### Routing (2026-12-04)

| Gap | Routed to |
| --- | --- |
| O-1 | OD-026 ([agent-teams-orchestrator#131](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/131)) |
| O-2 | OD-012 (#131) |
| O-3 | OD-049 (#131) |
| O-4 | OD-038 (#131) |
| O-5 | OD-029 (#131) |
| O-6 | OD-021 (#131) |
| O-7 | OD-014 (#131) |
| R-1 | runtime ADR-0092 ([agent-runtime#279](https://github.com/agent-teams-ai/agent-runtime/pull/279)) |
| R-2, R-3 | new runtime ADR-0100 and ADR-0101 (#279) |

### Limits

- Source reading at one pinned OpenClaw commit; no behavior, defect, exposure or
  exploit was reproduced. Source observations, documentation and inferences
  remain separate even after a second reading.
- OpenClaw explicitly trusts one operator or a mutually trusting team, with
  host/config write authority inside that boundary. Defaults may be unsuitable
  for another product without being breaches of OpenClaw's stated policy.
- Coverage began with keyword search and reads of matching owner documents;
  some are in Russian. Absence from those hits is not a complete absence proof.
- Proposed follow-through in orchestrator #131 and runtime #279 remains subject
  to owner acceptance and separate implementation/qualification. The audit does
  not claim those proposals are adopted or production-ready.

## Sources

- OpenClaw at
  [`48535381`](https://github.com/openclaw/openclaw/tree/485353819af52f29785bbbd964618bf8f56f217d):
  `docs/channels/`, `docs/concepts/`, `docs/automation/`, `docs/tools/`,
  `docs/gateway/`, `docs/nodes/`, `docs/cli/`, and the source paths cited above
  under `src/`.
- Orchestrator at
  [`816c6d2`](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/816c6d2)
  and the named #129–#131 proposal snapshots; agent runtime at
  [`a845ed7a`](https://github.com/agent-teams-ai/agent-runtime/tree/a845ed7a)
  and the named #279 proposal snapshot.
- The pinned OpenClaw `SECURITY.md`, especially Deployment Assumptions,
  One-User Trust Model and Gateway and Node Trust Concept, is counterevidence
  for claims that deliberate operator powers are authorization defects.
- Earlier OpenClaw research in this repository, linked under scope.

## Completed answer versus silent injected-note disposition — 2026-12-07

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Existing O-1 / E5 / OD-026 evidence refinement; P1 before claiming injected-note/steer continuity, P0 for a required completion-delivery guarantee. Late-change exposure: durable output/result identity, recipient delivery semantics, and adapter contract.

**Evidence (reported live behavior, inspected source/tests, not independently reproduced).** [OpenClaw #214569](https://github.com/openclaw/openclaw/issues/214569), reported 2026-12-07, describes OpenClaw 2026.12.6-beta.1 with the Claude CLI adapter on Linux with an injected Advisor-like note ending in NO_REPLY: two affected reported test runs lose an earlier completed visible answer, four controls delivered. Transcript retention is not proof of delivery. At current main [5fcdcdab terminal preparation](https://github.com/openclaw/openclaw/blob/5fcdcdabb773af4c2fef438672d44f91447da2a4/src/agents/cli-runner/terminal-reply.ts#L56-L110) final silence empties the prepared text absent a mirrored source reply. The [9303e89d parser](https://github.com/openclaw/openclaw/blob/9303e89dffcfbb441e1a44c699698438f93c8e06/src/agents/cli-output-stream.ts#L475-L545) retains result parts while setting raw final text from the latest result. At inspected [9303e89d settlement](https://github.com/openclaw/openclaw/blob/9303e89dffcfbb441e1a44c699698438f93c8e06/src/agents/cli-runner/cli-run-settlement.ts#L525-L550) empty text prevents creation of automatic payloads. [Issue discussion](https://github.com/openclaw/openclaw/issues/214569#issuecomment-7474230695) is automated source review, not live corroboration. [Open fix #214571](https://github.com/openclaw/openclaw/pull/214571) at [386b35ba](https://github.com/openclaw/openclaw/commit/386b35bada022460aef4e29490b8affd85d1401a), five-file patch inspected: parser marks held visible-answer indexes; terminal preparation recovers those parts on a later silent final; settlement skips empty slots and preserves indexes. Tests cover earlier answers, intentional silence/narration, and a required reply with progress evidence. This is not proof of external exactly-once delivery, all harnesses or released repair.

**Owner / alternatives.** [Agent Communication](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/domain/contexts/agent-communication/README.md) owns immutable product messages, fixed audience and per-recipient delivery; provider output is not automatically a product message. Open [OD-026](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-026-communication-notification-and-attention.md) separates delivery evidence, attention and conversation. Reuse existing Runtime output identity and product promotion/delivery boundary with explicit per-result disposition (U9/N8/C3: fits existing ownership, provider/delivery capability still needs proof, narrow adapter acceptance). Simpler first profile disables or defers mid-turn injections to a supported completed boundary (U8/N8/C2: less interaction flexibility but avoids combining outcomes). No new transcript store, notification bus, public enum or mandatory reply policy. Existing owner decides whether the feature is offered; no implementation estimate without a selected adapter.

**Two self-critique passes / smallest falsifier.** Diagnosis: intentional silence must stay silent, pre-tool narration is not a completed answer, and product policy may intentionally decline promotion. A message already sent by the provider must not be resent just because its transcript is visible; an unacknowledged external delivery is not proven missing. Necessity: use existing O-1/OD-026 recipient delivery and Runtime output ownership, no global change to all CLI backends. In a selected supported adapter with synthetic outputs, complete visible answer A, inject a distinct note N whose terminal result is silent, then settle. If A is required and authorized for product promotion, retain it with stable identity and independently track delivery; N creates no visible message, narration stays internal. Repeat with existing confirmed delivery, lost reply, current authority revoked and a fully silent turn as controls; no duplicate logical product message, no blind external retry and no invented delivery success. Prerequisites: declared injection support, recipient policy, exact adapter version and delivery receipts. Disposition: already covered/prove for owner boundaries; adapter-specific behavior remains open.

## Plugin follow-up ownership and input-bound references — 2026-12-07

Existing O-1 / E2 / E5 and OD-026 refinements, not a new plugin protocol. OpenClaw is the personal assistant gateway identified above, not the OpenCloud file platform. Owner baseline: Orchestrator main [OD-026](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-026-communication-notification-and-attention.md) and [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) remain open tactical decisions with fixed ownership constraints. Product messages/delivery and technical input are separate; receipts, current authority and semantic intent belong to their respective owners. No legacy or migration implementation is assessed.

### One admitted follow-up, one completion owner and bounded retry identity

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Open question for a future plugin-owned follow-up; P1 before freezing its public input/delivery contract, potentially P0 only if duplicate required work has consequential effects.

**Evidence:** [#215051](https://github.com/openclaw/openclaw/issues/215051) reports synthetic checks at 0390e9d1fad29fc698df46a57c9df9e75eb9a6aa: a requested caller-owned completion and proposed retry-key forwarding fail; the reporter explicitly excludes the unfinished restart fixture. The [automated issue review](https://github.com/openclaw/openclaw/issues/215051#issuecomment-7491600187) requests a supported entry-point reproduction and product decision. Inspected exact reviewed revision [public runtime adapter](https://github.com/openclaw/openclaw/blob/aa54523338ffd8d8bf381de961ce4db3bdd2e725/src/plugins/runtime/runtime-session-events.ts): it checks captured target and forwards an allowlist including contextKey, not a public stable occurrence key. [Session event admission](https://github.com/openclaw/openclaw/blob/aa54523338ffd8d8bf381de961ce4db3bdd2e725/src/auto-reply/reply/session-event-context.ts) refuses an identical pending keyed plugin/tool-handoff event and derives MessageSid from the admitted occurrence; this is not a public post-settlement replay receipt. [Existing sessions tests](https://github.com/openclaw/openclaw/blob/aa54523338ffd8d8bf381de961ce4db3bdd2e725/src/agents/tools/sessions.test.ts#L395-L449) pass completionOwner caller and a stable idempotencyKey to an internal tool, expecting skipped delivery and no A2A return. Tests inspected, not run; no actual duplicate requester turns, across-restart duplicate, repair PR or fixed release established in this pass.

**Alternatives and critique:** A — if a real supported plugin consumer requires follow-up, keep one completion owner per accepted intent and reuse owner-local delivery/receipt identity with a finite declared replay horizon (U8/N8/C3: fits ownership, selected ingress/recovery remains unproved, localized admission and acceptance work). B — no plugin-owned completion in first profile; only the existing native path, with unsupported retries/ownership changes explicitly refused (U9/N8/C1: narrow scope, less extensibility, avoids a second owner; ordinary native delivery still needs its own proof). Diagnosis: missing requested SDK capability is not proof of a broken supported path; current target checks and pending dedupe are positive controls. Equal text can represent two genuine notices. Necessity: do not add a global receipt registry, broadcast hook, arbitrary plugin key or mandatory field before a real consumer; source facts are not execution authorization. Cost of late change is high only once a plugin contract/persisted identity is published. Prerequisite: selected authorized consumer, explicit completion responsibility and replay horizon. Smallest falsifier: synthetic child completes; its accepted completion is owned by either native or plugin path, not both; lose the acknowledgement, restart and retry equal occurrence, then issue a distinct equal-text occurrence. Count recipient turns and original receipts, reject conflicting reuse and revoked target. Do not blindly retry an ambiguous external effect. Disposition: open question; defer unsupported plugin-owned follow-up.

### A selected input's reference is not ambient routing authority

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Existing O-1 / E5 / M5; P1 before freezing input/context contracts for a selected multimodal profile.

**Evidence:** [#215168](https://github.com/openclaw/openclaw/issues/215168) reports a live synthetic editor/voice consult on 2026.12.2, local corrected 2026.12.4 seven-command proof, and source-only current-main review. Inspected pinned 71435f08336f37792691aa9aa73794a7cafba526: [browser consult sender](https://github.com/openclaw/openclaw/blob/71435f08336f37792691aa9aa73794a7cafba526/ui/src/pages/chat/talk/shared.ts#L390-L435) omits workContext; [closed RPC schema](https://github.com/openclaw/openclaw/blob/71435f08336f37792691aa9aa73794a7cafba526/packages/gateway-protocol/src/schema/channels.ts#L143-L151) has no such member; [internal chat handoff](https://github.com/openclaw/openclaw/blob/71435f08336f37792691aa9aa73794a7cafba526/src/gateway/talk/handlers/client.ts#L405-L465) omits it too. The [text regression](https://github.com/openclaw/openclaw/blob/71435f08336f37792691aa9aa73794a7cafba526/ui/src/pages/chat/chat-send-submit.test.ts#L426-L450) checks one-shot attachment consumption; nearby tests check queued capture rather than reading a changed ambient reference. [Automated issue discussion](https://github.com/openclaw/openclaw/issues/215168#issuecomment-7496900062) identifies merged related #212865 for text attachment lifecycle, not a voice repair. No candidate voice repair patch or fixed release inspected; no test executed. Source establishes omission for this inspected path, not unauthorized action, data loss or all voice transports.

**Alternatives and critique:** A — only for admitted reference-bearing inputs, capture an immutable bounded reference with the input occurrence, consume it at the defined boundary and revalidate target/current authority at the semantic owner (U8/N8/C3: preserves existing input/application split; adapter and stale-reference cases need proof). B — keep text-only references and explicitly refuse/defer reference-dependent voice/other inputs (U9/N9/C1: avoids promising unsupported semantics, less convenient). Diagnosis: an omitted reference and authorization are different; attaching a context does not grant authority, and intentionally removed context must stay removed. Necessity: no ambient refresh system, shared context authority or new public protocol solely for a modality not selected. Late exposure is the public adapter input schema and durable occurrence semantics, not evidence of a need to redesign Conversation. Prerequisite: a selected modality, owner-approved reference lifetime and authority policy. Smallest falsifier: remove X before input capture and verify no reference is sent; separately let input A capture X, delay its consult and attach Y for input B. A may retain the captured X only according to the chosen lifetime and current authorization; it cannot consume Y, and B gets only its own authorized reference. Revoke access to X after capture as a separate negative control; verify the typed-input control and explicit unsupported result for nonadmitted modalities. Disposition: defer modality; already covered/prove for owner authority and input identity, exact context behavior remains open.

## Delegation after a completion handoff — 2026-12-08

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Existing O-1/O-4; P1 before freezing delegated admission and continuation contracts. Disposition: already covered/prove for current owner authority, open question for specialized automatic delegation.

**Evidence / diagnosis critique.** [OpenClaw #215254](https://github.com/openclaw/openclaw/issues/215254) reports v2026.11.10 (6ea542f), Ubuntu 24.04 with Docker sandbox and native tool-search dispatch: an operator grants a deny-only coordinator delegation to an exact coding agent. The fresh turn's visible child receives the grant; subsequent completion-resumed hidden and visible spawns are accepted but inherit the coordinator's denials. The reporter says a prior yield-driven continuation may have worked and an existing child can still receive messages. No maintainer resolution or dedicated repair PR found. [Historical merged #168085](https://github.com/openclaw/openclaw/pull/168085) deliberately introduced operator-owned targeted grants, keeping global/sender/sandbox/ancestor denials and current target checks. [Closed alternative #168613](https://github.com/openclaw/openclaw/pull/168613) explicitly records the unresolved provenance collision of public explicit inherited restrictions versus captured requester snapshots; its description is not proof of a safe alternative. In current main [fce105c5 requester policy L119–136](https://github.com/openclaw/openclaw/blob/fce105c5c1476a4d5c899018571e2304cc6b5c01/src/agents/requester-tool-policy.ts#L119-L136) and [L230–260](https://github.com/openclaw/openclaw/blob/fce105c5c1476a4d5c899018571e2304cc6b5c01/src/agents/requester-tool-policy.ts#L230-L260), completion restores requesterDeny and separately considers the receiving target envelope; [L416](https://github.com/openclaw/openclaw/blob/fce105c5c1476a4d5c899018571e2304cc6b5c01/src/agents/requester-tool-policy.ts#L410-L420) derives inheritedToolPolicyForSpawn. [Floor preparation L321–365](https://github.com/openclaw/openclaw/blob/fce105c5c1476a4d5c899018571e2304cc6b5c01/src/agents/conversation-capability-profile.ts#L321-L365) preserves inherited restrictions and distinguishes a grantee's continuation; [selection L65–116](https://github.com/openclaw/openclaw/blob/fce105c5c1476a4d5c899018571e2304cc6b5c01/src/agents/delegated-tool-policy.ts#L65-L116) checks current grant, refuses an unavailable floor for eligible cases, then returns that floor. [Current delegation tests L250–325](https://github.com/openclaw/openclaw/blob/fce105c5c1476a4d5c899018571e2304cc6b5c01/src/agents/delegated-tool-policy.test.ts#L250-L325) explicitly restore the requester snapshot on completion and cover same-grantee descendant revocation, not the reported fresh specialist spawn after the original coordinator resumes. [Tool policy documentation](https://github.com/openclaw/openclaw/blob/fce105c5c1476a4d5c899018571e2304cc6b5c01/docs/tools/subagents/tool-policy.md) promises no extra completion authority and refusal of unsafe explicit grants. This is credible source evidence of the relevant restrictive policy path, not an independently demonstrated accepted-but-unusable spawn on current main. A legitimately narrower child is not by itself a security defect, and relaxing a borrowed deny is not a safe fix. Inspected selected implementation and test paths of the historical change, not its whole large patch; tests not run. Fixed release and exact current report reproduction unknown.

**Owner fit / proportionality critique.** [Accepted ADR-0101 at 9ff2468e](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/decisions/0101-run-specific-rosters-coordination-and-exclusive-agent-occupancy.md) makes coordinator an ordinary participant, not a hidden grant/parent; [open OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) keeps feature-owned admission, current authority/delegation evidence and AR technical enforcement separate. A — reuse typed assignment/handoff and current owner grant checks for every accepted continuation action, distinguishing required capabilities from optional capabilities in the selected profile (U9/N8/C3: fits ordinary coordinator, exact owner/adapter admission and revocation proof required, localized acceptance work). B — no implicit completion-originated specialist creation or policy relaxation in the first profile; only the existing explicit owner-mediated assignment to admitted roster participants, with unsupported requests refused (U9/N9/C1: smaller authority surface, less automatic flexibility; existing assignment still must be qualified). Prefer B within A until an actual supported consumer requires dynamic delegation. Do not inherit OpenClaw's policy fields, add a parallel IAM, or promise arbitrary nested subagents. Late cost is high if durable lineage, authority provenance or an accepted-capability contract cannot distinguish captured context from current grant. Prerequisites: selected handoff profile, exact required/optional capabilities and semantic owner; no LOC/day estimate without that selection. Smallest falsifier: synthetic coordinator with an explicit grant to a scoped specialist and no own write ability requests a supported handoff once directly and once after a different admitted participant completes. Each accepted action receives the intended authorized profile or typed refusal, never silently promises unavailable mandatory capability. Revoke the grant before second admission and verify denial; preserve an independent inherited restriction even when the local exception would otherwise apply. Test the same-roster owner-mediated path separately; no external effects or production credentials.

## Host preparation, admission and activation — 2026-12-08

OpenClaw OSS personal assistant Gateway, not OpenCloud. Current source pin [8cb64a7d19aac259a7367b90acb841286eb18422](https://github.com/openclaw/openclaw/tree/8cb64a7d19aac259a7367b90acb841286eb18422); report configurations differ as described below. Our scope is new Agent Teams only, including the selected but unqualified Fully Local profile. These are three distinct owner-local witnesses; no new allocator, scheduler, installer policy authority, or mandatory gate. No independent upstream or product test execution. U/N/C are ordinal conditional judgments, not measured reliability or approval. No implementation estimates: the owner options remain open, and the proposed work here is evidence/acceptance refinement; measure incremental production/test LOC and days only if a concrete implementation gap is found.

### Shared workspace preparation must not turn bounded contention into an unexplained lost start

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Existing O-4 adjacent admission boundary / E4, C2, P4; P1 before freezing durable preparation and input-admission semantics. Disposition: already covered/prove for ownership and stop; pending-versus-explicit-refusal policy remains open.

**Evidence / diagnosis critique.** [#215325](https://github.com/openclaw/openclaw/issues/215325) reports real Git transfers in an isolated built Gateway at e58ffe93dc1f5673b057c091049df87ec6a5d6a4, synthetic model: an uncancelled second same-repository request failed after 30.114 s while the first completed after 22m 4.499s. Independent chat completed in 313 ms; retry after clone and small-repository control succeeded. [Current clone source L38–110](https://github.com/openclaw/openclaw/blob/8cb64a7d19aac259a7367b90acb841286eb18422/src/projects/project-clone.ts#L38-L110) uses a repository-fingerprint lease with 30 s acquisition wait; holds it across lookup and [clone invocation](https://github.com/openclaw/openclaw/blob/8cb64a7d19aac259a7367b90acb841286eb18422/src/projects/project-clone.ts#L111-L175). [Clone runtime L26–35](https://github.com/openclaw/openclaw/blob/8cb64a7d19aac259a7367b90acb841286eb18422/src/projects/project-clone-runtime.ts#L26-L35) declares 30-minute clone and two-minute no-output defaults. [Session call L410–435](https://github.com/openclaw/openclaw/blob/8cb64a7d19aac259a7367b90acb841286eb18422/src/gateway/server-methods/session-create-project.ts#L410-L435) supplies the run signal and current-owner check, not a separate clone acquisition wait; [lease acquisition L118–148](https://github.com/openclaw/openclaw/blob/8cb64a7d19aac259a7367b90acb841286eb18422/src/state/openclaw-state-lease-acquisition.ts#L118-L148) throws on elapsed deadline while held. All five patches in [closed, unmerged #203730](https://github.com/openclaw/openclaw/pull/203730/files), head 8f926c427592d80f887ebf37666f0a3373423689, inspected: caller-specific longer acquisition wait, unchanged default for other callers, real SQLite holder with mocked waiter clock and mocked dispatch, resume once and abort before dispatch/worktree creation. [Upstream automated review](https://github.com/openclaw/openclaw/pull/203730#issuecomment-7086249698) noted proof and CI limitations; no established closure rationale or shipped fix. [Current issue discussion](https://github.com/openclaw/openclaw/issues/215325#issuecomment-7502494388) distinguishes the separate caller-abort in #215120. Evidence is reported behavior + inspected source/tests, not independent reproduction. A short wait can be deliberate overload protection; retry success and independent chat control limit the observation to contention; neither global deadlock nor loss of a durable result was demonstrated. Faster cloning alone does not establish a contention contract.

**Alternatives / necessity critique.** [OD-050](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/open-decisions/OD-050-execution-directory-allocation-envelope-and-release.md) assigns materialization and release to Workspace Registry and adapter mechanics to adapters; [OD-004](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/open-decisions/OD-004-runtime-capability-ports.md) distinguishes input acceptance and processing; accepted [AR ADR-0004](https://github.com/agent-teams-ai/agent-runtime/blob/2a965b393bb95a97db20858240cb4394b035624e/docs/decisions/0004-pre-materialization-dispatch-prevention.md) prevents delayed revoked dispatch, not workspace preparation itself. A — reuse existing owners, retain bounded cancellable pending preparation only for a selected shared-clone profile, recheck ownership/authority before use (U8/N8/C3: fits owner split; needs bounded waiter and restart evidence). B — simplest profile: explicit busy refusal before promising continuation, no shared-preparation wait guarantee (U9/N8/C1: simpler and honest, requires caller policy to retain Work and distinguish refusal from unknown execution). Neither requires a global lock service, an unbounded wait, or OpenClaw's timeout constants. Late exposure: accepted operation identity and preparation receipt/eligibility; no reason yet for a schema change. Prerequisites: selected adapter and explicit admission boundary. Smallest falsifier: hold shared repository preparation beyond ordinary short contention limit, start A/B on same source and C on independent source; C progresses. B is either explicitly refused before its continuation promise (no later dispatch without new owner admission), or pending under original identity (release yields one dispatch if still eligible). In a separate branch Stop/revoke B while waiting, then release; no later dispatch under B and no removal of A's live checkout. Recheck current generation after release. No arbitrary new provider deadline proposal.

### Effective memory headroom belongs to the constrained placement, not the leaf's nominal limit

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Existing O-4/O-6 / C2, C4, D4; P1 before freezing capacity capability/placement semantics; P0 only if hard resource protection is promised and not enforced. Disposition: already covered/prove for capacity ownership, open question for actual nested resource measurement in a selected adapter.

**Evidence / diagnosis critique.** [#215271](https://github.com/openclaw/openclaw/issues/215271) reports Node 24.22.1, libuv 1.52.1, Linux/systemd cgroup v2: parent-only 10 GiB cap, unlimited leaf; internal owner limit Infinity and 30,015,766,528 bytes available versus about 9.53 GB ancestor headroom. Public effective limit already correct; direct-leaf control correct. [Current memory owner L94–125](https://github.com/openclaw/openclaw/blob/8cb64a7d19aac259a7367b90acb841286eb18422/src/infra/host-memory.ts#L94-L125) returns the leaf allowance for verified view, [leaf and ancestor readers L298–391](https://github.com/openclaw/openclaw/blob/8cb64a7d19aac259a7367b90acb841286eb18422/src/infra/host-memory.ts#L298-L391) show separate public limit traversal and ancestor pressure predicate. [Cron extra-slot consumer L18–25](https://github.com/openclaw/openclaw/blob/8cb64a7d19aac259a7367b90acb841286eb18422/src/cron/service/scheduler-config.ts#L18-L25) compares allowance to 1 GiB; [existing parent pressure test L203–240](https://github.com/openclaw/openclaw/blob/8cb64a7d19aac259a7367b90acb841286eb18422/src/infra/host-memory.test.ts#L203-L240) does not establish allowance. All three files of [open candidate #215311](https://github.com/openclaw/openclaw/pull/215311/files), exact head 64a378c8d9e8da26708c9b55a2e01db2433b6f55, inspected: walks verified ancestors, computes each own charge/working set, propagates unknown on missing finite-parent charge, documents changed semantics and tests different minimum-cap/headroom owners, missing finite-parent charge and two mount roots in the added fixture. The candidate retains independent ancestor pressure checks and initial leaf/native fallback; it is not a hard resource reservation or proof against races between sample and launch. The [automated review](https://github.com/openclaw/openclaw/pull/215311#issuecomment-7502221615) reports passed scoped proof but says linked live receipt could not be opened. Author reports main-red/head-green Gateway sample and same tree for tested/published commits; not independently executed or verified here. No released repair or actual incorrect cron admission/OOM established. Historical [#208754](https://github.com/openclaw/openclaw/pull/208754) is a distinct leaf-working-set policy change; not treated as a repair of this case.

**Alternatives / necessity critique.** [AR Stage K](https://github.com/agent-teams-ai/agent-runtime/blob/2a965b393bb95a97db20858240cb4394b035624e/docs/spikes/stage-k-capacity-fairness-results.md) assigns pool truth to allocator and admission intent/fencing to Agent Execution; its PostgreSQL model did not launch agents or qualify multi-host/physical capacity. OD-050 explicitly separates directory capability from isolation. A — existing adapter/allocator supplies proven effective resource envelope for a profile that uses physical memory in admission (U9/N8/C3: correct scope and sibling charge; actual native enforcement and concurrent reservations still need proof). B — keep a conservative fixed qualified envelope and refuse optional extra physical admission when effective headroom is unavailable (U9/N8/C2: small scope/no new sampler, may underutilize resources; still requires qualified bounds). A higher host-memory reading is never a grant. Do not add a cross-profile cgroup manager, new wire field or duplicate quota store; cgroup is Linux-specific, not a portable contract. Late exposure: placement capability/profile and quota semantics; no evidence that today's schema needs change. Prerequisites: selected physical capacity policy, actual enforcement owner and nested placement. Smallest falsifier: disposable Linux placement with unlimited child, constrained ancestor and sibling consuming the remaining budget; admission either refuses/defers or respects the actual effective bound, unrelated control still progresses; remove charge then reverify, unknown/hidden counter must not be counted as spare capacity. Verify independent hard isolation separately; do not claim a sample reserves memory.

### Maintenance of an installed service is not authorization to activate it

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Existing O-6 / E3, E4, S5, D5; P1 before freezing Fully Local lifecycle/activation contract, P0 if explicit operator disable is offered as an execution-authority guarantee. Disposition: minimal owner-review witness for OD-021; exact disabled-service policy is open.

**Evidence / diagnosis critique.** [#215318](https://github.com/openclaw/openclaw/issues/215318) reports the real PowerShell installer from 91995286176577d17220561448905327b87b5693 on Linux PowerShell 7.7.0 with stub CLI/Scheduler replies: registered disabled/stopped task selects force install, start and noninteractive Doctor. Unregistered control selects no install/start. Native Windows main proof explicitly pending after fixture launch failure. [Current installer L2330–2357](https://github.com/openclaw/openclaw/blob/8cb64a7d19aac259a7367b90acb841286eb18422/scripts/install.ps1#L2330-L2357) checks registration only; [Windows service adapter L281–296](https://github.com/openclaw/openclaw/blob/8cb64a7d19aac259a7367b90acb841286eb18422/src/daemon/service.ts#L281-L296) distinguishes isLoaded and isEnabled; [explicit start L520–559](https://github.com/openclaw/openclaw/blob/8cb64a7d19aac259a7367b90acb841286eb18422/src/daemon/schtasks-control.ts#L520-L559) can enable task then start it, and [Doctor L480–505](https://github.com/openclaw/openclaw/blob/8cb64a7d19aac259a7367b90acb841286eb18422/src/commands/doctor-gateway-daemon-flow.ts#L480-L505) has a disabled-task start branch subject to repair policy. [Installer test L1600–1630](https://github.com/openclaw/openclaw/blob/8cb64a7d19aac259a7367b90acb841286eb18422/test/scripts/install-ps1.release.test.ts#L1600-L1630) asserts the registered-service command sequence. The [issue's automated discussion](https://github.com/openclaw/openclaw/issues/215318#issuecomment-7502229010) references related macOS/port/readiness repairs; those are not proof of this Windows policy repair. No dedicated repair found in the bounded search, no fixed release or native execution claimed. Activation command selection is source-established, actual OS effects and user-data/security consequences are not independently demonstrated. Explicit start/repair may intentionally override disable; liveness and desired policy are separate (disabled task may still have a running process).

**Alternatives / necessity critique.** Current Orchestrator [Local Host Lifecycle](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/architecture/local-host-lifecycle.md) assigns staging/activation and availability to the sole Supervisor, not clients or provider custody. [OD-021](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/open-decisions/OD-021-local-supervisor-lifecycle-and-distribution.md) remains open for exact OS lifecycle, concurrent updates, activation and crash recovery. A — in that existing lifecycle, maintenance preserves an explicit disabled policy where supported and rechecks it at the activation boundary (U9/N8/C3: narrow authority invariant, native race/adapter proof pending). B — simplest no-change profile: if disabling or refreshing a registered service is not yet supported, refuse automatic activation of such installations until explicit authorized start/repair, do not invent a second service policy (U8/N8/C1: safe narrowed UX, may require operator action). First-run zero-touch bootstrap of an absent installation and explicitly authorized start remain distinct. Reviewed actual three-file [Orchestrator #159](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/159/files) at 2935ddeaf8d769cf327390aeaad0c939cc455d2a: native worker commits an extension publication then self-SIGKILLs; parent reads durable attempt, disables, restarts and replays exact receipt without re-enable. This is analogous only: private OD-043 store TEST witness, not OS-service or Supervisor implementation proof. Late exposure: durable desired activation state and generation, not OS-specific Boolean in public protocol. Prerequisites: owner-selected enable/disable semantics and native adapter. Smallest falsifier: install A, deliberately disable and stop, stage B, crash/restart update/doctor; never activate without authorized intent. Repeat with disabled-but-running, enabled, and unregistered controls; race disable against stage/activation and ensure explicit authorized start works without resurrecting old authority. No automatic adoption, new lifecycle engine or production changes.

## Bounded history replay and recall — 2026-12-08

### E5/E1 — an explicit omission preview is not a recoverable reference

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Minimal profile-conditional acceptance refinement; already covered/prove for explicit gaps in Observation, open for any chosen ACP historical-session adapter. P1 before freezing the history/result contract; no demonstrated canonical data loss.

**Diagnosis challenge.** [OpenClaw #215531](https://github.com/openclaw/openclaw/issues/215531) reports a real isolated Linux Gateway and fresh ACP clients at c166565954237439d4dce60de7e899e8a58e51ca: a 144 KiB ID-less legacy message followed by a reply fails both session loads before any chunks; 1 KiB legacy and large ID-backed controls restore. Reporter evidence, not independently rerun. At inspected main [c43ddc34 replay L130–168](https://github.com/openclaw/openclaw/blob/c43ddc34b8f560d6692562ff301762d7a7d8b945/src/acp/translator.replay.ts#L130-L168), the set of full-text references may contain undefined, so the reader throws for an ID-less row; the [preview producer at f0df91db L118–155](https://github.com/openclaw/openclaw/blob/f0df91db92a1bb6def42a07fcae5908f51b4c6e2/src/gateway/chat-history-budget.ts#L118-L155) explicitly marks oversized content truncated and conditionally preserves ID. [Current caller L273–300](https://github.com/openclaw/openclaw/blob/c43ddc34b8f560d6692562ff301762d7a7d8b945/src/acp/translator.ts#L273-L300) awaits assembled history before publishing chunks. Open [#215532](https://github.com/openclaw/openclaw/pull/215532) at [402a3eb5](https://github.com/openclaw/openclaw/tree/402a3eb5c22779d3d570a8b5aaa68c1481aeed27): both changed patches inspected. The guard now requires an ID; the regression checks the explicit omission text and surrounding ID-less messages in order. The author reports real-process red/green and modern/short controls; [automated review](https://github.com/openclaw/openclaw/pull/215532#issuecomment-7508562299) acknowledges no independent raw portal verification. Candidate is unmerged, first released fix unknown. Counterevidence: failing closed on an unavailable identifiable required message or changed replay window is intentional and remains; a preview is not complete original text, and no stored transcript deletion is established.

**Necessity challenge.** At Orchestrator main [ADR-0085](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/decisions/0085-protected-observation-payload-and-rebuildable-search.md), optional diagnostic gaps are explicit; [ADR-0094](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/decisions/0094-observation-snapshot-and-replay-closure.md) retains current disclosure on hydration. Open [OD-009](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/open-decisions/OD-009-event-journal-retention-and-replay.md) distinguishes complete replay, snapshot-plus-tail and non-rebuildable feeds; [OD-029](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/open-decisions/OD-029-data-retention-and-erasure-policy.md) separates readable archive from continued execution. These are owner boundaries, not a claim of an ACP implementation. A — retain readable authorized history with explicit omissions in profiles that permit partial display; exact required referenced data and consistency errors still refuse or reset under their own contract (U9/N8/C3: matches existing semantics, adapter and compatibility proof pending, localized reader tests). B — smallest/no-change first profile: only supported history schema and snapshot recovery; explicitly refuse unsupported legacy session load or offer a separately labeled read-only view, not continuation (U9/N8/C1: lower scope and complexity, less continuity). Never create fabricated IDs, pretend omitted text was replayed or use a partial display as executable provider context. Falsifier: synthetic old history has oversized ID-less optional payload between two retained messages; reopen twice, readable neighbors appear in order with explicit gap if promised, no provider call or new canonical event; identified required missing row, concurrent history reset and revoked disclosure must not be silently accepted. Prerequisites: selected session adapter and owner-defined required versus optional history. Late exposure: public identity, compatibility and completeness promise, retention policy. Production/test LOC and days unknown until the selected adapter exposes an actual gap. Two self-critique passes; independent review and qualification outstanding.

### E5/C5/S1 — visibility-filtered recall needs a stable candidate view, not only final deduplication

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Already covered/prove for accepted Observation snapshot/disclosure semantics; open question for the independently reusable memory SDK's selected retrieval profile. P1 before committing stable search cursor/recall semantics; no observed data loss or unauthorized disclosure.

**Diagnosis challenge.** [OpenClaw #215537](https://github.com/openclaw/openclaw/issues/215537) reports a controlled real WebSocket/PostgreSQL 18.7 experiment at ca7473a49094 on Linux: eight indexed matches, limit three, four new matches appended between four-row batches; two distinct hits returned with truncated true, while no-writer and later-query controls return three. Reported execution, not independently rerun. Current inspected main c43ddc34 [filtered owner L70–109](https://github.com/openclaw/openclaw/blob/c43ddc34b8f560d6692562ff301762d7a7d8b945/src/config/sessions/session-transcript-search.worker.ts#L70-L109) retains a database claim across asynchronous visibility checks; [PostgreSQL iterator L130–143](https://github.com/openclaw/openclaw/blob/c43ddc34b8f560d6692562ff301762d7a7d8b945/src/config/sessions/session-transcript-search.worker.ts#L130-L143) uses separate LIMIT/OFFSET queries; [retained hits L450–490](https://github.com/openclaw/openclaw/blob/c43ddc34b8f560d6692562ff301762d7a7d8b945/src/config/sessions/session-transcript-search.worker.ts#L450-L490) can retain duplicate hits inside limit+1. At [current c43ddc34 Gateway L240–300](https://github.com/openclaw/openclaw/blob/c43ddc34b8f560d6692562ff301762d7a7d8b945/src/gateway/server-methods/sessions-search-recall.ts#L240-L300), it checks disclosure revision and deduplicates only after receiving worker pages. Repeated ranked rows can therefore consume the budget before final deduplication, consistent with the report. [Existing snapshot helper at current main L125–155](https://github.com/openclaw/openclaw/blob/c43ddc34b8f560d6692562ff301762d7a7d8b945/src/infra/postgres-sync/transaction.ts#L125-L155) provides a read-only Repeatable Read transaction with an explicit rollback/close path, not a proven cancellation deadline; this is a candidate mechanism, not a demonstrated repair. [PostgreSQL 18 transaction isolation](https://www.postgresql.org/docs/18/transaction-iso.html#XACT-REPEATABLE-READ) explains the stable transaction snapshot versus per-statement Read Committed snapshots. [Existing test at 482b12cf L653–720](https://github.com/openclaw/openclaw/blob/482b12cfe907f5573d41a89e6d1f091c656a9087/src/infra/database-engine/session-search-product.postgres.test.ts#L653-L720) checks denied rows across pages with a seeded static corpus, not concurrent appends. [Automated issue discussion](https://github.com/openclaw/openclaw/issues/215537#issuecomment-7508646102) proposes reuse of that helper and explicitly did not rerun the reported interleaving. No linked repair found by bounded PR search; release status unknown. Counterevidence: current visibility filtering and final disclosure checks are useful independent protections, and a short result is not a lost stored message or a bypass. Exact top-N behavior depends on rank ties, storage engine and declared query profile.

**Necessity challenge.** Accepted [ADR-0094](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/decisions/0094-observation-snapshot-and-replay-closure.md) already binds Observation cursors to index generation and commit position, excludes late-indexed entries and rechecks current disclosure separately. Open [OD-053](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/open-decisions/OD-053-agent-working-memory.md) keeps memory SDK engine/API and integration open, explicitly rechecks source grants. A — keep existing index-local bounded view; for an actual selected memory adapter that promises stable recall, compare its native snapshot or revision/keyset mechanism, deduplicate by source identity before the unique-result bound, recheck current source grants at publication and bound/close reads on cancel (U9/N8/C3: strong contract fit, adapter rank and revocation behavior unproved; localized query/fixture). B — simplest no-change profile for memory: one bounded query or explicitly best-effort partial recall without stable cross-page promise; no misleading complete/top-N claim, still authorize disclosed sources (U9/N8/C1: smaller contract and resource cost, weaker retrieval completeness). A held database snapshot is not authority and may occupy connections/retain old row versions; do not mandate long transactions or a new search service/field. Actual two-file [Orchestrator #160](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/160/files) at 8424c4f739e615d3966d15f54333d10621950bc8 inspected: native TEST Manifest read blocked on lock survives abandoned close wait; after releasing the blocker the raw read settles, no stale result is published and both pools end. Not a search snapshot, revoke test, server cancellation or product qualification. Falsifier: seed eight equal-ranked distinct permitted hits, request three, append four newer hits between candidate pages; stable-profile result contains three distinct eligible original-view hits or explicit refusal/reset under its contract. Revoke one source after first read; no stale disclosure even if the snapshot still sees it. Cancel while filtering; no new result, bounded waiter and connection settlement; static and insufficient-eligible controls. Prerequisites: selected memory/search owner, declared stable versus best-effort contract, actual rank/tie and retention behavior. Late exposure: published cursor semantics and identity/index generation compatibility. LOC/days unknown until a concrete selected adapter gap is identified. No new engine, profile approval, mandatory gate or production change. Two self-critique passes; independent review and qualification outstanding.

### O-3 / O-1 — observed change is not a completed required delivery (2026-12-08)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Disposition: already covered/prove for OD-049 occurrence admission; open targeted question for required delivery under OD-026. P1 for loss of a required alert (E1/E2/E5), potentially P0 only for a declared critical alert guarantee. Late exposure: durable occurrence identity, consumer completion and cursor semantics.

**Evidence.** [OpenClaw #215621](https://github.com/openclaw/openclaw/issues/215621), December 8, reports main 479437aaa1458d102d74bec53bd19268d4519fed, Linux / Node 24.22.1, real Gateway and local HTTP receiver. A manually invoked recurring change watcher with required delivery returns payload ok / completion failed / not delivered after HTTP 503; trigger state advances. With unchanged observation and receiver HTTP 204 the next invocation skips, while a separate successful control delivers once then skips. Reported run, not independently reproduced; natural timer/restart scenario not executed. [Discussion](https://github.com/openclaw/openclaw/issues/215621#issuecomment-7511386496) concurs source mechanism but is automated read-only review, not maintainer approval. Current [main b2c4a967](https://github.com/openclaw/openclaw/tree/b2c4a967ed534ad4f5a4e9ced4c3f707f113632f) [trigger result L46–93](https://github.com/openclaw/openclaw/blob/b2c4a967ed534ad4f5a4e9ced4c3f707f113632f/src/cron/service/timer-trigger.ts#L46-L93) uses completion for once, payload status for recurring; [normal settlement L794–799](https://github.com/openclaw/openclaw/blob/b2c4a967ed534ad4f5a4e9ced4c3f707f113632f/src/cron/service/timer-outcomes.ts#L794-L799) and startup repair [L158–178](https://github.com/openclaw/openclaw/blob/b2c4a967ed534ad4f5a4e9ced4c3f707f113632f/src/cron/service/startup-run-repair.ts#L158-L178) and [L210–219](https://github.com/openclaw/openclaw/blob/b2c4a967ed534ad4f5a4e9ced4c3f707f113632f/src/cron/service/startup-run-repair.ts#L210-L219) use shared owner logic. Earlier merged [#208193](https://github.com/openclaw/openclaw/pull/208193) head d9b6d150f6bb777622d5ee2a9fca168b88a3fd95, all four patches inspected: documentation, once-watcher regression with mocked webhook 503/delivered, restored completion status and conditional persistence. It explicitly leaves recurring and timed one-shot policy unchanged. No matching new repair or released recurring fix established.

**Critique 1.** Merely persisting whole-run success can re-run a payload that already applied an external effect. A 503 or missing response is not generally proof of non-delivery; repeating the entire occurrence risks a duplicate effect or duplicate cost. The earlier fix explicitly documents payload re-execution, not delivery-only retry. Preserve separate no-fire, stale-definition, best-effort, auto-fix and timed no-replay semantics; do not infer universal message loss or recommend unconditional cursor rewind.

**Owner fit / critique 2.** Open [OD-049](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/open-decisions/OD-049-trigger-originated-work.md) already requires cursor advancement with terminal disposition or recoverable ordinary Work-creation intent, not merely a recorded key. Open [OD-026](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/open-decisions/OD-026-communication-notification-and-attention.md) retains distinct delivery evidence, owner-local obligations and no blind replay on unknown application. A: reuse these existing boundaries; if required alerts are selected, advance source cursor only with durable owner-local obligation/disposition, recover delivery without re-running already accepted effects, check current recipient/authority and retry budget (U9/N8/C3: strong boundary fit, precise receipt/receiver semantics unproved). B: existing OD-049 manual-only option or defer required external delivery until its owner/profile is selected; best-effort advisory outputs must explicitly promise no guaranteed delivery (U9/N8/C1 for narrower scope only). No additional trigger ledger, broker, scheduler or shared communication/attention state proposed; existing owner alternatives/estimates unchanged. P/T LOC/days unknown for any actual missing acceptance fixture.

**Smallest falsifier:** one admitted observation, payload effect counted once, required delivery explicitly rejected, crash after recorded source transition before retry; unchanged observation and recovered receiver must settle original pending delivery or explicit terminal disposition, not suppress it as already delivered or re-run payload. Include a lost response after acceptance (reconcile by supported receiver contract; do not claim exactly-once), changed trigger revision, no-fire, best-effort and independent occurrence controls. Prerequisites: selected trigger and notification owner, required-versus-best-effort profile, durable receipt and external idempotency/reconciliation contract. Two self-critique passes; independent review and qualification outstanding.


### P3/S1/E5 — capability evidence must belong to the actual provider connection (2026-12-08)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Disposition: already covered/prove by OD-004 binding-specific freshness; conditional provider-adapter witness, not a new public connection abstraction. P1 before freezing capability discovery, with late exposure to binding identity, capability cache scope and admission receipts. No observed cross-tenant disclosure.

**Evidence.** [OpenClaw #215657](https://github.com/openclaw/openclaw/issues/215657) reports exact Ollama 0.40.21 with qwen2.5:0.5b behind a configured-header proxy on main b2c4a967ed534ad4f5a4e9ced4c3f707f113632f. Exact show returns 401; refresh returns no models; text inference succeeds but reported context is 4,096 instead of 32,768 tokens. Reported real-server experiment only; linked external run artifacts not independently inspected. Earlier [merged #215576](https://github.com/openclaw/openclaw/pull/215576) head 56a7f525dc9704d7f30300576881673b7ab9ab00, all three patches inspected: catalog passes static headers, normalizes caller bearer precedence and hashes effective headers into the metadata cache scope; socket test distinguishes two tenants with same model digest and different context windows. [Current main 81b9e1ed, exact fallback L397–407](https://github.com/openclaw/openclaw/blob/81b9e1ed69f06be762b0a932e0ae1f15264126c5/extensions/ollama/index.ts#L397-L407) and [runtime listing L924–941](https://github.com/openclaw/openclaw/blob/81b9e1ed69f06be762b0a932e0ae1f15264126c5/extensions/ollama/index.ts#L924-L941) still omit static headers at these separate entry points. [Open #215659](https://github.com/openclaw/openclaw/pull/215659) head b35b6d8f97ead560255f66b2c78d7a56cb34edda, all three patches inspected: forwards sanitized non-null headers into existing request helpers for exact and runtime listing, preserves chosen bearer, adds socket controls for catalog/runtime metadata. The new socket test accepts all non-show requests with empty model rows; it checks exact-show authentication and metadata, not authenticated listing on its own. The author reports real-server repair and 75 tests on earlier tested source 4cb60979773a7ff34f15bae8062d90b32db2accf; no independent run or exact-head artifact equivalence established here. Issue discussion is an automated review-start marker; no substantive maintainer disposition or released fix established.

**Critique 1.** The catalog path is already repaired; do not infer all discovery is broken. A successful chat is a real execution observation but not evidence for every capability or configured scope. An auth-rejected metadata probe may legitimately leave capability unknown, and a cache keyed by effective headers is useful but does not prove revocation safety. Do not publish raw headers, credential values or their hashes as a product-level identity, copy headers indiscriminately across endpoints, or make model probes billable by default. The author-reported context reduction is not a measured general performance regression.

**Owner fit / critique 2.** Current open [OD-004](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/open-decisions/OD-004-runtime-capability-ports.md) requires capability and execution-proof discovery with freshness/binding identity and current configuration before clearing eligibility holds; AR owns provider-specific evidence. A — reuse existing provider adapter and resolved authorized connection for all its declared metadata and execution paths, with capability-specific evidence rather than a single success bit (U9/N8/C3: direct fit, conditional on provider/configuration tests, localized adapter work). B — unchanged narrower profile: explicit configured capability limits and unknown/refuse unsupported discovery, no additional probe/cache contract (U9/N8/C1 for that narrower promise only). Actual [Runtime #242 model-probe test](https://github.com/agent-teams-ai/agent-runtime/blob/4e37051ed390da84842eb27535c8e9b07a0364b7/packages/platform/provider-implementations/tests/features/provider-session-implementation/claude-sdk/model-probe.test.ts) patch inspected (one selected file of 307): controlled SDK fixture rejects catalog-only, wrong model, missing usage and revocation; it checks native context evidence for the explicit 1m request. This is Claude fixture evidence, not Ollama, HTTP proxy authentication, physical Stop or full PR qualification. No new registry or global capability cache proposed. P/T LOC and days unknown until a selected adapter gap is shown; existing decision estimates unchanged.

**Smallest falsifier:** selected adapter uses a disposable proxy or test peer requiring a per-binding header for both listing and exact lookup; same endpoint/model ID with two authorized bindings returns different metadata, then rotate/revoke one binding during discovery. A rejected probe cannot publish verified capabilities, a successful inference cannot clear unrelated missing capability proof, and stale evidence cannot clear the current hold. Controls: valid metadata/inference, explicit unsupported capability, independent binding. Prerequisites: declared provider adapter, current binding and authority contract, capability evidence scope; no mandatory Ollama support. Two self-critique passes; independent review and qualification outstanding.

### O-6 / D5/E3 — receipt compatibility is not proof of predecessor retirement (2026-12-08)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Disposition: already covered/prove under the selected local Supervisor lifecycle; P1 before offering compatible upgrades and P0 before claiming rollback cannot discard accepted writes. Late exposure: activation/maintenance ownership, generation and recovery receipts, published compatibility matrix. Not a proposal to adopt SQLite, loosen maintenance exclusion or change product migration PRs.

**Evidence.** [OpenClaw #215620](https://github.com/openclaw/openclaw/issues/215620) reports stock Git updater 2026.9.37 at 81da850122080b7187816ab70f145f3bc9e5efff to 2026.12.4 at 10500ceff236b5485e538fb87c650d5de165c228, Linux, Git 2.53.0/Node 24.22.1/pnpm 12.15.0, genuinely treeless repository, no Gateway or native service. Transfer/checkout succeed, new version prints, Doctor cannot acquire exclusive SQLite access; automatic restoration refused after unverified changes. [Issue discussion](https://github.com/openclaw/openclaw/issues/215620#issuecomment-7511358817) initially leaves competing handle unknown. Later [open #215650](https://github.com/openclaw/openclaw/pull/215650) reports passive descriptor/kernel-lock observation of the old updater as retained reader on b4f3784701bd1ec670aa8ea085736b90e77cc5c5; external logs not inspected independently. [Current main 81b9e1ed result capture L340–360](https://github.com/openclaw/openclaw/blob/81b9e1ed69f06be762b0a932e0ae1f15264126c5/src/infra/update-doctor-result.ts#L340-L360) sets legacyLedger only when the physical inventory matches but committed does not; [migration L187–213](https://github.com/openclaw/openclaw/blob/81b9e1ed69f06be762b0a932e0ae1f15264126c5/src/infra/update-doctor-migration-attribution.ts#L187-L213) additionally excludes captured companions, [L287–316](https://github.com/openclaw/openclaw/blob/81b9e1ed69f06be762b0a932e0ae1f15264126c5/src/infra/update-doctor-migration-attribution.ts#L287-L316) requires exclusive access or the guarded fallback. All five candidate patches at 93693fdeddcc971629113d2510299bd7b9bcbb1a inspected: only the first capture, if its committed inventory matches after admitted no-write equivalence, establishes shared-ledger eligibility independently of physical output encoding; companion recursion retains native exclusive custody; WAL/normal mode, immediate writer probe, current maintenance authority and fresh transaction-backed backup remain; automatic restore explicitly refused in retained-reader fallback. Four regression cases cover physical/committed receipt without companion, committed with created companion and changed companion refusal, checking resulting rows and preserved later writes. [Automated PR review](https://github.com/openclaw/openclaw/pull/215650#issuecomment-7512774590) reports scoped pass but final-head end-to-end health not qualified. No independently executed upstream tests or released fix established.

**Critique 1.** The earlier capture format does not encode whether a process still holds a reader. The refusal of rollback is a safety success, not observed data loss. The immediate writer probe alone does not prove ownership of all readers or future exclusion; existing maintenance authority and transaction boundaries are essential. The test's changed companion is a created-family negative case, not an exhaustive matrix for pre-existing companion stores, process death or a full historical upgrade. Do not transplant this engine-specific fallback to PostgreSQL or widen authorization based on a matching fingerprint.

**Owner fit / critique 2.** Current [OD-021](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/open-decisions/OD-021-local-supervisor-lifecycle-and-distribution.md) requires side-by-side staging, safe concurrent triggers, interrupted-update recovery and no automatic downgrade across irreversible storage migration. The [local lifecycle activation protocol](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/architecture/local-host-lifecycle.md#drain-and-activation) separates migration compatibility/maintenance from normal mutation readiness; PostgreSQL connection and schema authority stays with its owning adapters. A — retain that existing approach and qualify the actual predecessor-to-candidate handoff (U9/N8/C3: existing ownership fits, real mixed-version process/store behavior unproved, bounded qualification fixture). B — narrower unchanged explicit offline upgrade profile, refuse unknown predecessor custody or unsupported transition before declaring readiness, retain verified recovery evidence (U9/N8/C1 for that narrower profile; reduced availability). Selected actual one-file [Orchestrator #166](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c93bd0e9059bb748b9da3db3081a8b998cf3a5c0/AGENTS.md) patch only routes agents to live-update-first and qualified seams; it is not implementation or an exemption from storage compatibility. No new lock service, receipt format or auto-rollback policy. Existing OD options remain open; P/T LOC/days unknown until the selected transition or test gap is identified.

**Smallest falsifier:** supported predecessor holds an ordinary persistence reader during a staged upgrade; candidate version/health is visible but normal mutation readiness must remain closed until qualified drain, current maintenance authority and migration completion. Kill at the activation/migration boundary, restart, include a later accepted write and verify compatible forward recovery or explicit refusal of unsafe restore, no old-generation mutations, no double admission. Clean retired-predecessor control must complete. Prerequisites: selected supported upgrade path, actual store/role ownership and backup contract. Two self-critique passes; independent review and product qualification outstanding.

### E5/E1 follow-up — bounded display preview must not silently become recalled executable input (2026-12-08)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Disposition: minimal profile-conditional acceptance refinement of the existing E5/E1 omission finding above; open for a selected Conversation recall feature, not a new finding ID or a requirement to implement keyboard history. P1 before freezing exact resend/recall semantics, P2 for an optional reversible UI affordance. Late exposure: source revision identity, authorized payload hydration and public meaning of full versus partial input.

**Evidence and diagnosis challenge.** [OpenClaw #215974](https://github.com/openclaw/openclaw/issues/215974), December 8, reports isolated compiled Gateway and production-built Control UI in Chromium at 47253f6caa4ff7c731fb83017d6c93421ec9e8ba. After reload ArrowUp recalled 8,018 characters of a 12,652-character synthetic prompt; final instruction missing. The 8,000-character preview and exact observed length are reporter evidence, not independently reproduced here. [Reported revision L83–110](https://github.com/openclaw/openclaw/blob/47253f6caa4ff7c731fb83017d6c93421ec9e8ba/ui/src/pages/chat/input-history.ts#L83-L110) and [inspected main d8601061 L83–154](https://github.com/openclaw/openclaw/blob/d8601061e47d1c15a9587e781b3a98aecd64b911/ui/src/pages/chat/input-history.ts#L83-L154) use extractText on the loaded user-message row, collect strings, then assign the chosen text directly to chatMessage. No full-payload hydration or truncation check appears in that recall path. The [current budget helper L113–155](https://github.com/openclaw/openclaw/blob/d8601061e47d1c15a9587e781b3a98aecd64b911/src/gateway/chat-history-budget.ts#L113-L155) demonstrates another explicitly marked bounded placeholder path, not the exact 8,000-character text clipping producer. [Current recall tests](https://github.com/openclaw/openclaw/blob/d8601061e47d1c15a9587e781b3a98aecd64b911/ui/src/pages/chat/input-history.test.ts) inspect short messages, stable navigation rounds, unsent-draft restoration and transcript replacement; no long-preview hydration assertion in the inspected cases. [Discussion](https://github.com/openclaw/openclaw/issues/215974#issuecomment-7520560127) is review-start only; no matching repair PR found. Counterevidence: local inputs may contain complete text; history bounding is useful and the UI merely fills a draft, not automatically executing it. The canonical original was not reported deleted; no subsequent malformed submission or provider effect demonstrated. Unlike #215531 above, this is a read-to-new-command boundary rather than session-load availability; unlike #200938 as described by the reporter, the row is already loaded.

**Necessity challenge.** Accepted [Orchestrator ADR-0094](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/decisions/0094-observation-snapshot-and-replay-closure.md#disclosure-safe-delivery-and-replay) requires current authorization on Activity hydration; open [OD-026](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/open-decisions/OD-026-communication-notification-and-attention.md) separates Conversation message revisions from application outcomes. Observation's accepted guarantee is not automatically the Conversation recall API contract. A — if recall is promised, use the existing owner to obtain the exact still-authorized selected message revision and verify response identity before replacing the draft (U9/N8/C2: narrow consumer seam, actual retrieval/authority behavior needs proof). B — no-change narrower first profile: offer no exact recall from preview-only rows; explicitly refuse or label incomplete read-only content while retaining the unsent draft (U9/N9/C1 for that promise; less convenience). An intentional edit becomes newly admitted input; do not silently replay the original command, fetch all full history, bypass revocation, or introduce a new store/field. P/T LOC and days unknown until actual recall feature and existing owner API are selected.

**Smallest falsifier:** seed a synthetic long user input with a recognizable tail and a short control; reload with bounded preview, request exact recall. Either complete authorized original revision is restored, preserving intentional editor normalization, or explicit unavailability leaves the draft unchanged. Change session/revoke payload access while retrieval is in flight; no stale response may replace the active draft. Verify no provider call or new command until explicit submit. Prerequisites: selected recall semantics and existing owner-protected payload path. No upstream tests executed; two self-critique passes; independent review and product qualification outstanding.

### O-6 / D5/M5 — healthy stored data is not necessarily compatible with a new introspection runtime (2026-12-08)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Disposition: already covered/prove in the selected native profile's compatibility policy, not a demonstrated Agent Teams defect. P1 before freezing supported engine/driver/package combinations; P0 if a promised upgrade strands otherwise recoverable state. Late exposure: versioned storage contracts, packaging compatibility and recovery ownership, not a reason to change the selected database.

**Diagnosis challenge.** [OpenClaw #216202](https://github.com/openclaw/openclaw/issues/216202) reports macOS arm64, OpenClaw 2026.12.3, Homebrew Node 26.14.0_2 after external SQLite 3.54.1→3.55.0: 26 agent DB migrations skipped, Gateway exits 78; integrity_check reportedly OK. Reporter says switching to the official Node build with bundled SQLite 3.54.x restores operation. This is reported behavior, not independent execution or proof of data loss. The [tagged comparator](https://github.com/openclaw/openclaw/blob/c690870c055d6fa0c7b421b5e95ed207b2f79704/src/infra/sqlite-schema-contract.ts#L532-L602) and [current main bbc0f530](https://github.com/openclaw/openclaw/blob/bbc0f5306b1ed53d0079872239eaeaae724e23f6/src/infra/sqlite-schema-contract.ts#L532-L602) uppercase type but compare normalized column objects exactly; generated [current catalog](https://github.com/openclaw/openclaw/blob/bbc0f5306b1ed53d0079872239eaeaae724e23f6/src/state/postgres-schema.generated/sqlite-agent-catalogs.json) expects empty type and hidden=1 for both named FTS5 table-name columns, while the report supplies BLOB. [Fingerprint](https://github.com/openclaw/openclaw/blob/bbc0f5306b1ed53d0079872239eaeaae724e23f6/src/infra/sqlite-schema-fingerprint.ts#L24-L49) includes native type too. [Agent admission](https://github.com/openclaw/openclaw/blob/bbc0f5306b1ed53d0079872239eaeaae724e23f6/src/state/openclaw-agent-db-schema-helpers.ts#L229-L267) permits repair of named canonical indexes, not arbitrary column drift. [Inspected tokenizer regression](https://github.com/openclaw/openclaw/blob/bbc0f5306b1ed53d0079872239eaeaae724e23f6/src/infra/sqlite-schema-contract.test.ts#L522-L537) requires a genuine virtual-table SQL difference to be rejected. Counterevidence: fail-closed admission is appropriate for actual incompatible schema; integrity_check alone cannot establish application compatibility. Issue discussion includes a source-only automated review and contributor intent, no matching fix found; no released repair established. SQLite 3.55 behavior, exact doctor sequence and full packaged startup were not independently reproduced (local SQLite 3.46.1); do not bypass all hidden-column checks.

**Necessity challenge.** [Accepted local lifecycle](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f2965b22c38f34ec912e2e8965e7e99680385a56/docs/architecture/local-host-lifecycle.md) assigns native binary/data-root custody to Supervisor and migrations to owning persistence adapters; [OD-021](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f2965b22c38f34ec912e2e8965e7e99680385a56/docs/open-decisions/OD-021-local-supervisor-lifecycle-and-distribution.md#decisions-to-make) already calls for actual binary verification, storage compatibility and safe recovery. Our selected PostgreSQL/Temporal profile is not this SQLite schema path. A — retain exact selected artifact/driver tuple and test supported predecessor data before enabling mutation; if wider runtime variants are deliberately supported, prove semantic compatibility under the existing adapter rather than comparing incidental representation as authority. U9/N8/C3 (fit to owner, real packaging and migration matrix needed). B — narrower no-change profile supports only a pinned qualified tuple; unsupported runtime is explicitly refused before destructive migration, with usable supported recovery route. U9/N9/C1 (limited combinations, less flexibility). No extra schema registry, generalized normalization, automatic repair or database choice. P/T LOC and days unknown until concrete supported tuples and migration validation are selected; incremental proof only. Independent of unrelated feature implementation.

**Smallest falsifier:** use a disposable retained database from supported predecessor, with known rows and indexes. Start selected new packaged tuple, verify stable read results and ability to admit only after actual compatibility validation; deliberately unsupported tuple must refuse safely and preserve bytes/receipts. Negative control: genuine incompatible schema must still refuse. If no alternate runtime is promised, test the pinned tuple and explicit rejection, not a speculative compatibility matrix. Prerequisites: selected binary/driver/artifact identities, backup/recovery and owner migration contract. Two self-critique passes; no upstream or product tests executed, independent review pending.

### P3/E4/C2 — a provider transport's placeholder endpoint is not admission evidence (2026-12-08)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Already covered/prove for the selected runtime binding; open applicability for a native non-HTTP provider profile. P1 if scheduled execution of that profile is promised, otherwise scoped P2. Late exposure: binding identity and provider-neutral capability/admission contract.

**Evidence:** [OpenClaw #216308](https://github.com/openclaw/openclaw/issues/216308) reports a source-derived path that can repeatedly skip isolated cron runs when the plugin transport does not use the configured HTTP endpoint; neither the reporter's issue nor the automated source review establishes an executed native Apple cron incident. At [main ad15aa86](https://github.com/openclaw/openclaw/tree/ad15aa86365d35bab71ef4f6650244e01d7344be), [preflight L140–234](https://github.com/openclaw/openclaw/blob/ad15aa86365d35bab71ef4f6650244e01d7344be/src/cron/isolated-agent/model-preflight.runtime.ts#L140-L234) probes local HTTP-like configured rows, bypasses on-demand localService and managed proxy routes, caches results by API/base URL and can return unavailable. [Preparation L270–325](https://github.com/openclaw/openclaw/blob/ad15aa86365d35bab71ef4f6650244e01d7344be/src/cron/isolated-agent/run-prepare.ts#L270-L325) returns skipped on unsuccessful preflight. [Apple FM defaults](https://github.com/openclaw/openclaw/blob/ad15aa86365d35bab71ef4f6650244e01d7344be/extensions/apple-fm/defaults.ts) explicitly document placeholder loopback URL and OpenAI-completions API; [plugin](https://github.com/openclaw/openclaw/blob/ad15aa86365d35bab71ef4f6650244e01d7344be/extensions/apple-fm/index.ts) registers native stream and [inference](https://github.com/openclaw/openclaw/blob/ad15aa86365d35bab71ef4f6650244e01d7344be/src/agents/provider-stream.ts#L40-L100) prefers the plugin stream over generic transport. Source inspected; [TCP transport test](https://github.com/openclaw/openclaw/blob/ad15aa86365d35bab71ef4f6650244e01d7344be/src/cron/isolated-agent/model-preflight.runtime.transport.test.ts) asserts real socket closure, cache and no authenticated HTTP on HTTP-like fixtures, not a native plugin cron. Issue discussion is automated source review, not independent execution or maintainer acceptance. No matched repair PR or released fix established; named release reported by discussion not independently inspected. No native Mac/Gateway execution or production credential used.

**Pass 1:** TCP probe has legitimate value for actual remote/local endpoint dependencies and is not auth/model proof. Presence of a plugin factory is not sufficient to exclude an endpoint check; custom HTTP plugins may really need it. A closed placeholder can yield false refusal before inference in the inspected path, but native model availability, setup/default selection and frequency of affected scheduled jobs remain unknown. No evidence of lost stored work or unauthorized fallback.

**Pass 2:** current [open OD-004](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/b9c93216201cb7dc6a826281d360cb9469517601/docs/open-decisions/OD-004-runtime-capability-ports.md#decision-required) calls for capability and execution-proof discovery bound to freshness and binding; [failure classes](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/b9c93216201cb7dc6a826281d360cb9469517601/docs/open-decisions/OD-004-runtime-capability-ports.md#failure-classes-and-agent-run-eligibility-2026-12-03) keep re-verification at the same configuration. A: existing adapter supplies truthful evidence for the selected transport's actual dependencies, Orchestrator consumes typed eligibility without reconstructing provider logic (U9/N8/C3: high fit, transport-specific qualification necessary). B: narrow first profile to supported actual endpoint bindings; no generic probe for unsupported transport, explicit refusal before admitting work; where probe is optional, let supported transport report preparation failure through existing outcome (U9/N8/C1: narrower interoperability and no speculative generic resolver). Neither bypasses auth or implies automatic fallback/retry. No new protocol field, probe service or policy; P/T LOC and days unknown pending selected profile.

**Smallest falsifier:** two synthetic bindings using same closed placeholder URL, one supported non-HTTP stream fixture and one real HTTP transport. If native profile is selected, admitted scheduled work invokes only the intended stream and produces one typed outcome; actual unavailable HTTP binding stays refused/unknown per contract, no unrelated fallback. Cache a failure for HTTP before native invocation and change binding generation during verification; stale evidence may not admit or suppress the new binding. If native profile unsupported, explicit refusal rather than advertised available scheduling suffices. Prerequisites: selected transport and product scheduling profile, disposable test fixture and current admission authority. Two self-critique passes; independent review and product qualification pending.


### O-1 / E2/E5/S1 — a recovered view is not a recovered command destination (2026-12-08)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Open question / narrow acceptance refinement for deferred automatic input; do not add a feature to satisfy this case. P1 before freezing delayed-input target identity; late exposure is durable recipient identity and replay semantics, not a TUI layout. OpenClaw OSS Gateway (not OpenCloud storage), reported main `e00e780be679`, inspected main [34aedde02088](https://github.com/openclaw/openclaw/commit/34aedde020887ef0e14644a83a8e23788651c9db), TUI without explicit session.

**Evidence:** [#216359](https://github.com/openclaw/openclaw/issues/216359) reports two reproductions (PTY fixture and isolated Gateway): initial remembered-session describe fails, Home becomes interactive, remembered chat is deleted, reconnect finds it absent, launch text is sent to Home. Healthy reconnect delivers once to the original target. These are reporter observations, not our executed tests. [Restore source](https://github.com/openclaw/openclaw/blob/34aedde020887ef0e14644a83a8e23788651c9db/src/tui/tui-last-session-restore.ts#L69-L118) treats lookup failure as pending but a successful missing description as applied without selecting a restored target. [Launch source](https://github.com/openclaw/openclaw/blob/34aedde020887ef0e14644a83a8e23788651c9db/src/tui/tui.ts#L1590-L1605) uses not-pending as its restoration gate (in addition to the one-shot and message-admission checks) before sending via current selection. Source-inspected; wrong-target send follows under the reported conditions. No evidence of unauthorized recipient access or leaked data in the reported fixture.

[Prior merged #215858](https://github.com/openclaw/openclaw/pull/215858/files), head `f92bb56bcd66b28f0c4cdc38c8bf7aa9efcb8bfe`, merge `22cca3827b2f1818e4626a1b9af9732a2e081248`: all three patches inspected, including positive restored-target, explicit selection and reconnect-count PTY tests. [Open #216334](https://github.com/openclaw/openclaw/pull/216334/files), head `5978a28802d04cfdd205dfb7e4ab5104e28d6078`: all four patches inspected; tracks prior lookup failure and missing-after-retry, consumes launch without sending and shows refusal. New PTY test asserts zero marker sends, manual Home and later selected-chat sends, and another reconnect. It does not prove every target-change/deletion/recreation interleaving or gateway-side admission. No released repair established; no independent execution.

**Critique 1:** interactive Home fallback and deliberate new selection are useful, and the existing contract explicitly permits the latter to supersede restoration. Do not infer that all fallback is unauthorized or that a local target snapshot proves current authority. Candidate fix is scoped to failed lookup then missing description, not all absent remembered keys, transient errors or cross-device target changes. No need to prohibit normal explicit Home use.

**Critique 2 / owner fit:** current open [OD-026](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/ccfb93e08a517e2c3f985c3f90b1a26f33564def/docs/open-decisions/OD-026-communication-notification-and-attention.md#already-fixed-constraints) separates product Conversation, technical input and delivery; [current recipient checks](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/ccfb93e08a517e2c3f985c3f90b1a26f33564def/docs/open-decisions/OD-026-communication-notification-and-attention.md#L334-L341) preserve ordinary target authorization. A: reuse those owners for a supported deferred command, retain intended logical target and refuse/reconcile unresolved or deleted target; a UI fallback is not target selection (U9/N8/C3: high fit, race and receiver proof needed). B: simplest restricted profile, do not automatically submit initial input after a failed restore; explicit user resend on a resolved authorized target (U9/N9/C1, reduced convenience). No new mailbox, generic routing field or automatic authority. P/T LOC and days unknown pending selected profile. Prerequisites: supported deferred launch feature, owner-selected target/replay semantics and current authorization.

**Smallest falsifier:** queue launch text for A, transiently fail target read, show B, delete A, reconnect twice. Zero sends to B and explicit refusal/unknown; manual new B command works; healthy A recovery of admitted input sends once in the no-failure control (unknown send outcome follows the existing reconciliation rule); explicit target change follows its documented policy, not a silent substitution. Include same-name recreated conversation if stable identity differs. Two self-critique passes; independent review pending.

### O-3 / O-1 / E4/E5 — edited calendar eligibility must not retroactively consume delivery freshness (2026-12-08)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Open question / acceptance refinement for selected calendar and notification profiles. P1 before publishing occurrence/expiry semantics, not a universal gate. Late exposure: durable occurrence identity, eligibility basis and product delivery disposition.

**Evidence:** [#216355](https://github.com/openclaw/openclaw/issues/216355), reported isolated Gateway main `b535d7ad6ec7f616eb2f07bcfde0cc877d65acf6`: one-shot due 09:00 UTC held by a user-zone active-hours policy; configuration changes from Los Angeles to UTC at 14:00 UTC; natural execution produces output but required announcement is suppressed as 300 minutes stale. Reporter used accelerated wall clock, synthetic model and QA HTTP channel; unchanged-zone and genuinely late controls reported. Linked artifact not independently inspected. [Automated issue discussion](https://github.com/openclaw/openclaw/issues/216355#issuecomment-7532099901) reviewed against current main `34aedde020887ef0e14644a83a8e23788651c9db`; not maintainer acceptance. [Freshness function](https://github.com/openclaw/openclaw/blob/34aedde020887ef0e14644a83a8e23788651c9db/src/cron/isolated-agent/delivery-dispatch-policy.ts#L207-L235) recomputes first opening with current user timezone; [retry helper](https://github.com/openclaw/openclaw/blob/34aedde020887ef0e14644a83a8e23788651c9db/src/cron/service/jobs-scheduling.ts#L666-L689) advances future retry but excludes already-overdue retry; [dispatch](https://github.com/openclaw/openclaw/blob/34aedde020887ef0e14644a83a8e23788651c9db/src/cron/isolated-agent/delivery-dispatch.ts#L332-L350) returns not-delivered before strict send when stale. Source supports reported mechanism, not independent real-channel observation.

[Related merged #215079](https://github.com/openclaw/openclaw/pull/215079/files), head `61d46341c4b6585ff81521e0a791ac2398c1c8d8`, merge `35fb6643b2d1405a7fa5186d920d002752226196`: all four patches inspected. Retains prior eligibility when job active-hours window changes, uses that bound for new window; tests edit the window via cron.update and run due, not global timezone reload with natural scheduling. This is counterevidence to a general missing-eligibility claim. No matching timezone repair or released correction established here. No tests executed.

**Critique 1:** stale suppression protects recipients and genuinely late work; removing it would be disproportionate. The reported one-shot and user-relative zone are essential conditions; explicit fixed-zone schedules, recurring schedules and manual run-now have different semantics. Current code already supports retained bounds for some edits; do not claim every timezone change discards a reminder or that notification content disappeared from storage.

**Critique 2 / owner fit:** current open [OD-049](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/ccfb93e08a517e2c3f985c3f90b1a26f33564def/docs/open-decisions/OD-049-trigger-originated-work.md#L34-L87) preserves trigger revision, occurrence identity, terminal disposition and recovery obligations, and separates product policy from engine wakes; [OD-026](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/ccfb93e08a517e2c3f985c3f90b1a26f33564def/docs/open-decisions/OD-026-communication-notification-and-attention.md#candidate-delivery-policy) keeps delivery timing/expiry and receipts product-owned. A: in selected profile distinguish original occurrence, actual eligibility under the chosen revision/history rule, and required delivery disposition; reuse existing owner state and decide edit semantics before freezing it (U8/N8/C3: strong fit, policy choice and calendar controls needed). B: support fixed-zone or explicitly pinned schedule definition only; no retroactive re-evaluation of pending one-shots on ambient user-zone change, explicit edit/cancel with recorded disposition (U9/N8/C1 for restricted profile; less convenience). Neither selects automatic catch-up or changes Temporal engine, adds a scheduler or asserts an accepted tactical policy. P/T LOC and days unknown until profile selection. Prerequisites: selected zone/edit policy, occurrence and delivery contract, synthetic clock fixture.

**Smallest falsifier:** one held occurrence, change user timezone while retry is future and while overdue; if selected policy makes it newly eligible, one required notification or truthful explicit failure, same occurrence identity, no duplicate after restart; unchanged fixed-zone and genuinely late controls preserve their dispositions. If profile pins zone, prove no ambient edit affects pending occurrence and explicit cancellation/refusal is visible. Two self-critique passes; independent review pending.


### O-1 / O-3 / E2/S1/M5 — changing a delivery route must revalidate its effective account binding (2026-12-08)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Open question / narrow acceptance refinement for a selected external notification profile; external connector ingress remains deferred. P1 before freezing route and account identity; P0 only if a supported cross-scope route can deliver without current authority. Late exposure: revision-bound recipient/transport identity and credential sponsorship, not a new notification service.

**Evidence:** [OpenClaw #216384](https://github.com/openclaw/openclaw/issues/216384) reports an isolated Gateway, actual CLI and bundled Telegram/Slack plugins at 4300c6e6f93a04cee092b3ee81d1627227070b45 with local provider simulators: primary announcement edit switches Telegram to Slack without account override, preserves Telegram account, command succeeds but notification fails; explicit Slack account control delivers once. Not a live provider test or independent reproduction. At [current main fc919ad8, mergeCronDelivery L38–105](https://github.com/openclaw/openclaw/blob/fc919ad8a3b1da8bc1c66abf5f92c42318adb933/src/cron/service/delivery-merge.ts#L38-L105), existing account copied, channel independently edited, account only replaced by explicit patch (or cleared by entering webhook). Thread invalidation is separately handled. Source supports stale-account mechanism under reported inputs, not all route-edit paths. [Related merged #216269](https://github.com/openclaw/openclaw/pull/216269/files), head 3add9c27d2fa2b1a48143202534ab7bfdb26c6c8, merge 4300c6e6f93a04cee092b3ee81d1627227070b45: all nine changed-file patches inspected; resolves before/after effective failure-alert channel, clears inherited old account when appropriate before source execution revision and storage planning, tests persistence and revision with several inherited/explicit variants. It does not change primary merge account behavior. Author reports real CLI/Gateway simulator controls for failure alerts, not our execution. Automated issue-review status only; no primary-route matching repair or released correction established.

**Diagnosis challenge:** preserving an explicit account on same-channel edits is intended, and selecting a different effective channel does not imply a replacement account is authorized. The reported missing account fails delivery, not evidence of a wrong-account send, credential disclosure or lost Work. Automatically clearing on any edit could break legitimate same-channel routing; matching account strings across transports cannot alone establish identity. Failure-alert fix is useful counterevidence to a universal broken edit claim, not proof of primary announcement repair.

**Necessity challenge:** [current OD-026](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/ccfb93e08a517e2c3f985c3f90b1a26f33564def/docs/open-decisions/OD-026-communication-notification-and-attention.md#candidate-delivery-evidence) keeps durable delivery and recipient evidence product-owned, [OD-049](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/ccfb93e08a517e2c3f985c3f90b1a26f33564def/docs/open-decisions/OD-049-trigger-originated-work.md#constraints) separates trigger revision and current acting principal. A: for selected configurable external delivery, resolve and validate the entire effective route/account/recipient against current owner policy before committing the edit and at delivery as required; preserve valid explicit same-route binding, do not silently reuse unrelated credential (U9/N8/C3: existing ownership fits, transport and edit-race proof required). B: require explicitly selecting a valid new account/recipient when changing transport, or restrict first profile to fixed routes; reject incomplete edits rather than auto-default (U9/N9/C1 for restricted profile). Prefer B for first supported profile if no real requirement for automatic account inference; do not select connector or scheduler, add grant fields, new routing service or automatic fallback. Only two defensible approaches within the current scope; P/T LOC/days unknown pending selected transport and edit contract.

**Smallest falsifier:** configure two synthetic transport bindings A and B with equal account label but different identity and permission. Edit channel from A to B without account override: either explicit refusal preserving prior revision, or valid new route under chosen policy; zero sends using A credentials on B. Same-channel unrelated edit retains valid selection; explicit authorized B control yields one logical delivery, revocation between edit and send produces refusal/unknown with ordinary reconciliation, not a successful delivery or rerun of completed Work. Prerequisites: selected external notification profile, current recipient/credential authority and simulator. Two self-critique passes; no independent upstream or product execution, independent review pending.
