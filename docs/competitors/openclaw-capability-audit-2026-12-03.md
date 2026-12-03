---
id: research.competitors.openclaw-2026-12-03
type: research
status: active
owner: research/maintainers
summary: Pinned channel, execution and gateway audit; verified defects, coverage against current owner decisions and owner-routed gaps, excluding earlier plugin research.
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
supports one operator or a mutually trusting team per gateway; findings below
are cited for their failure shapes, not as multi-tenant claims.

**Our side.** Orchestrator `origin/main`
[`816c6d2`](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/816c6d2),
agent-runtime `origin/main`
[`a845ed7a`](https://github.com/agent-teams-ai/agent-runtime/tree/a845ed7a).
Owner changes proposed in open pull requests count as covered where named:
orchestrator #129, #130 and #131 and runtime #279, including the routing of the
[T3 Code audit](t3code-capability-audit-2026-12-03.md).

**Method.** Source reading only, in three dimensions: channels and inbound
routing, automation and agent execution, and gateway, nodes and operational
security. No OpenClaw build, script, test or binary was run, no service was
contacted and no defect was exploited. Labels: **[S]** inspected source,
**[D]** OpenClaw documentation claim, **[I]** inference. The main defects were
re-read at the cited lines by a second pass.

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
  pair, 20 events per minute by default (`src/channels/turn/bot-loop-protection.ts:20-34`).

### Automation and agent execution

- **Cron [S][D].** One run per job at a time; a bounded, staggered catch-up of
  missed jobs with agent work deferred after startup
  (`src/cron/service/timer-constants.ts:17-21`). After a restart a recorded
  terminal result is restored, and one retry happens only if delivery had not
  started and the job's configuration revision is unchanged
  (`src/cron/store/run-recovery.kernel.ts:212-226`).
- **Unattended approvals [S].** "Always allow" from an automation becomes a
  grant bound to the job, its configuration revision and the exact command,
  working directory and environment; with no approver connected the request is
  refused at once (`src/agents/bash-tools.exec-cron-grant.ts:28-56`).
- **Sub-agents [S][D].** Defaults allow depth 5 and 5 active children per
  session, applied per spawning session rather than per gateway
  (`src/config/agent-limits.ts:19-30`; `docs/tools/subagents/operations.md:352`).
- **Liveness and loops [D].** A model-progress deadline is separate from
  keepalives; identical tool calls get a note on the third repeat and stop the
  turn on the twentieth (`docs/tools/loop-detection.md:16-43`).
- **Compaction [S].** When the summarizer times out, the cut is committed with
  no summary; only a log line records it
  (`src/agents/embedded-agent-runner/compaction-session-execution.ts:568-602`;
  `src/agents/compaction-summary-refusal.ts:98-114`).
- **Failover [D].** Auth-profile rotation, a model fallback chain and an
  automatic retry of refused requests under an elevated access program are on by
  default (`docs/concepts/model-failover.md:130-213`). Our runtime forbids all
  three; recorded as deliberately different.

### Gateway, nodes and operations

- **Exposure [S].** The gateway refuses to start on a non-loopback bind
  without a secret, Tailscale exposure without a loopback bind, or a trusted
  proxy without a proxy list (`src/gateway/server-runtime-config.ts:86-133`).
- **Scopes [S].** A shared token always gets full operator scope, and a
  trusted-proxy request without a scopes header gets the full default set,
  including admin, unless roles are configured
  (`src/gateway/http-auth-utils.ts:648-677`).
- **Devices and nodes [D].** Pairing a device and approving the commands it
  offers are separate; any widening is a new pending request priced by risk
  (host commands need admin), queued work rechecks the pairing generation, and
  revocation also cancels authority already held by running work
  (`docs/gateway/pairing.md:27-61,256-289`; `docs/cli/devices.md:231-236`).
- **Configuration [D].** Invalid changes keep the last accepted configuration,
  accidental clobbers are blocked, a verified last-good copy is kept, and the
  saved revision is shown apart from the applied one
  (`docs/gateway/configuration.md:122-156`).
- **Posture audit [S][D].** `openclaw security audit` reports stable check IDs,
  keeps suppressions visible, and `--fix` applies only safe repairs
  (`docs/gateway/security/audit-checks.md:10-160`).
- **Secrets [D].** An opt-in egress proxy lets agent subprocesses use a secret
  they never see, substituted only for exact hosts
  (`docs/gateway/secrets/secret-store-and-egress.md:53-66`).

### Strengths worth studying

1. A turn budget per root message for multi-agent rooms, with sibling output
   as labelled data and an explicit pass.
2. Ranked sender-identifier strength, and links to a person proven by an admin
   or a code from the account.
3. A typed rule for sends of unknown outcome: reconcile, then at most one plain
   resend, then a visible notice.
4. Unattended approvals bound to the automation's revision and the exact
   command; refusal when nobody can approve.
5. Device enrollment separate from approval of each offered capability, with
   generation rechecks and revocation that reaches running work.
6. Fail-closed exposure checks at startup, transactional configuration, and a
   posture audit with stable check IDs.
7. Credentials agents can use without reading them.

### Defects and risks

1. **Mutable names grant tools and host escape [S].** Per-sender tool grants
   match `name:` and `username:` keys (`src/config/tools-by-sender.ts:153-166`),
   and the elevated-mode allowlist, which runs commands outside the sandbox,
   matches `name:`, `username:` and `tag:`
   (`src/auto-reply/reply/reply-elevated.ts:186-215`). A member who renames
   themselves to an allowlisted name gains those tools. The security audit only
   warns.
2. **Elevated mode on unless disabled [S].** The code enables it unless set to
   `false` (`reply-elevated.ts:232-237`), while the docs say it must be `true`.
   The allowlist still gates it.
3. **Shared DM session by default [S].** Every approved DM sender lands in one
   transcript (`src/routing/session-key.ts:193,219-222`), so a second approved
   person can ask about the first one's conversation. With `per-peer` and bare
   identity links, two people with the same handle on two channels share one
   session.
4. **Bot loops bounded by rate, not total work [S].** Two bots answering each
   other below 20 events per minute continue indefinitely, and a restart resets
   the counter.
5. **Silent compaction loss [S].** A summarizer timeout drops older context
   with no summary, no degraded flag and no chat notice, while the milder lossy
   path warns.
6. **Session released before the run stopped [S].** A timed-out run that does
   not drain loses its session ownership although the code states it cannot
   prove the backend stopped
   (`src/agents/embedded-agent-runner/runs.ts:768-790`); later work may overlap
   with it.
7. **No gateway-wide sub-agent bound [S][D].** Per-session defaults allow about
   3,900 descendants from one root.
8. **Absent scope data means full admin [S].** See scopes above; a gateway
   behind SSO with no roles configured makes every SSO user an owner over HTTP.
9. **Custom redaction drops the built-ins [S].** A valid custom
   `logging.redactPatterns` list replaces the built-in credential patterns for
   log tails, support bundles and telemetry (only an AWS key matcher remains),
   while an invalid list keeps them (`src/logging/redact.ts:231-277`).
10. **Device privacy rules disagree [S].** `sms.search` needs explicit opt-in,
    but notification, call log, contact, photo and location reads are allowed
    once a node's surface is approved (`src/gateway/node-command-policy.ts:59-136`).
11. **One-shot backup push includes credentials [S].** A manual Git backup push
    includes credential tables by default with only a warning; scheduled pushes
    redact them (`src/commands/backup-git.ts:143-145`).
12. **Restore may revive revoked devices [I].** Backups contain device records
    and tokens, and the restore warning names approvals and delivery state but
    not revocations (`docs/cli/backup.md:347-356,577-585`).
13. **The audited subject edits its own audit [D].** Audit suppressions live in
    configuration that agent shell commands may change under ordinary exec
    approval (`docs/cli/security.md:118`).

### Coverage against our current owner decisions

| OpenClaw capability | Our current owner position | Result |
| --- | --- | --- |
| Unknown-sender pairing and allowlists | ADR-0074 and OD-034 defer connectors; OD-052 (open PR) denies or contains unlinked senders | deliberately deferred |
| Routing to one agent; session isolation per audience | ADR-0101 rosters; Agent Communication fixes a conversation's audience | covered (stricter) |
| Inbound dedupe; acknowledgement versus admission | ADR-0074; OD-049; runtime ADR-0006 and ADR-0091 | covered |
| Uncertain outbound sends | OD-032; OD-013 successor notice (open PR) | covered (stricter) |
| Provenance; untrusted content narrowing authority | OD-052 (open PR) | routed |
| Several agents in one conversation; loops between agents | ADR-0101 coordinator; OD-026 attention loops; OD-033 open | **gap O-1** |
| External sender identity strength and link proof | Identity Registry proposed; OD-012 lists account linking as open | **gap O-2** |
| Absent authorization data never yields full authority | OD-012 constraints imply it, no explicit rule | **partial — O-2** |
| Approvals needed by unattended trigger-originated Work | OD-049 "a trigger is not an approval"; OD-032 research | **gap O-3** |
| Enrollment versus approval of each offered capability | OD-038 covers enrollment only | **gap O-4** |
| Restore never revives revoked enrollment or credentials | OD-029 covers erasure; OD-038 covers reconnect | **gap O-5** |
| Runtime posture audit with protected suppressions | OD-039 is release-time attestation; `host doctor` in OD-021 | **gap O-6** |
| Redaction that configuration cannot weaken; consent per diagnostic destination | OD-014 requires testable redaction | **gap O-7** |
| Saved versus applied configuration revision | ADR-0063 run policy snapshot only | partial, low priority (O-7 note) |
| Repeated identical tool calls counted as progress | Runtime ADR-0092 counts every tool start and result | **gap R-1** |
| Native compaction and its loss | OD-028 records loss only on provider switch | **gap R-2** |
| Credentials agents use without reading | Runtime ADR-0001 covers provider credentials only | **gap R-3** |
| Session release only after proven stop | Runtime ADR-0006 and ADR-0091 `reconcile_required` | covered (stricter) |
| Sub-agent fan-out bounds | OD-033 (routed by the Paperclip audit); runtime ADR-0098 (open PR) | already routed |
| Model fallback, profile rotation, refusal escalation, restart auto-resume | Runtime ADR-0006, ADR-0010, ADR-0090 | deliberately different — do not adopt |

## Implications and limits

### Orchestrator

**O-1. Several Agents in one conversation** (Agent Communication with Agent
Attention; extends OD-026, ADR-0101 and OD-033). A person writes "@reviewer
@writer check this" in a Team conversation; each answer names the other Agent
and wakes it again. Decide which Agents a message addresses (mention, reply,
coordinator by default), whether "no reply" is a recorded outcome, and how many
Agent turns one root message may cause, reserved atomically and surviving
restart. A causal-root identity must be on every message from the start;
adding it to an immutable log later is expensive.

**O-2. External sender identity strength** (Identity Registry with OD-012;
constraint on OD-034 and ADR-0074). When connectors land, each mapping keys on
installation, account and the immutable native ID, records how strongly the
transport authenticated it and how the link was proven, and mutable names never
select authority. Separately, missing authorization data never defaults to full
authority, and a shared secret is not an owner.

**O-3. Approvals in unattended trigger-originated Work** (extends OD-049 with
OD-032). A nightly trigger reaches a dangerous action at 03:00. Choose per
trigger: wait with a deadline, or refuse and record the occurrence as skipped
with the missing approval named. Any reusable approval is bound to the trigger
revision and exact arguments and lapses on any substantive edit.

**O-4. Approval of each offered worker capability** (extends OD-038 with
OD-004). An enrolled worker upgrades and starts offering host commands and a
browser profile. Each offered surface needs its own approval, priced by risk;
a widening is a pending request; queued dispatch rechecks the approved surface
and enrollment generation.

**O-5. Restore never revives revoked authority** (extends OD-029 with OD-038).
Revocation and rotation epochs live outside the restorable snapshot or are
re-applied before the host is ready, and restored grants are checked against
them.

**O-6. Runtime posture audit** (extends OD-021 `host doctor`, with OD-036). A
read-only command with stable check IDs, module- and extension-declared
dangerous settings, suppressions that only a human governance action under
OD-012 can change, and a fix mode limited to safe repairs.

**O-7. Redaction and diagnostic export** (extends OD-014). Operator redaction
rules only add to the built-in profile; each diagnostic destination is listed
and a third-party upload needs its own consent. Lower priority: a host exposes
the saved and the applied configuration revision separately.

### Agent runtime

**R-1. Repetition is not progress** (extends ADR-0092). An Agent runs the same
failing test command 150 times over four hours; every call resets the silence
budget. The provider profile defines a canonical tool-call identity; after N
identical consecutive calls with no new input, calls stop counting as progress
and the existing stall path applies, with a published repetition reason and
declared exemptions for polling tools.

**R-2. Native compaction as an observation** (new runtime decision, consumed by
Agent Context under ADR-0073). A provider compacts mid-turn and drops an early
constraint; nothing records it. Each compaction the provider signals becomes an
attributed observation with a grade (summarized, truncated, unknown); a profile
that cannot signal compaction declares it.

**R-3. Credentials usable but not readable** (new runtime decision under
ADR-0001 credential custody, with the Orchestrator's egress policy). A Run needs
a registry token for `git push`; today it would sit in the process environment
where tool output can print it. A host-owned substitution at egress, bound to
exact destinations and a credential generation, keeps it out of the agent's
reach.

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

- Source reading at one commit; no OpenClaw behaviour was executed. Defect 12
  is an inference from documentation; defects 7 and 13 rest partly on
  documentation.
- OpenClaw targets one operator per gateway. Several defaults that are
  reasonable there, such as a shared DM session, would be defects for a
  multi-tenant orchestrator; they are cited for their failure shapes.
- Coverage relies on keyword search plus reads of hit documents; some of our
  documents are in Russian.

## Sources

- OpenClaw at
  [`48535381`](https://github.com/openclaw/openclaw/tree/485353819af52f29785bbbd964618bf8f56f217d):
  `docs/channels/`, `docs/concepts/`, `docs/automation/`, `docs/tools/`,
  `docs/gateway/`, `docs/nodes/`, `docs/cli/`, and the source paths cited above
  under `src/`.
- Orchestrator at
  [`816c6d2`](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/816c6d2)
  and open pull requests #129–#131; agent runtime at
  [`a845ed7a`](https://github.com/agent-teams-ai/agent-runtime/tree/a845ed7a)
  and open pull request #279.
- Earlier OpenClaw research in this repository, linked under scope.
