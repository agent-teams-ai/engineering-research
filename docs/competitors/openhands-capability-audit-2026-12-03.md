---
id: research.competitors.openhands-2026-12-03
type: research
status: active
owner: research/maintainers
summary: Pinned Agent Canvas, automation and agent-server audit; verified defects, coverage against current owner decisions and owner-routed gaps, excluding earlier SDK research.
related:
  - research.studies.runtime-industry
  - research.competitors.openclaw-2026-12-03
---

# OpenHands product-capability source audit — 2026-12-03

## Scope and status

**Subject.** OpenHands is now three repositories, all pinned at commits of
2026-12-03:

- [Agent Canvas](https://github.com/OpenHands/OpenHands/tree/2c4f474509b1d9c7ce89f3420dcd33bbf3269396)
  (formerly the OpenHands app), a self-hosted control center that connects one
  UI to several agent backends and runs OpenHands, Claude Code, Codex, Gemini
  and other agents over ACP;
- the [software agent SDK](https://github.com/OpenHands/software-agent-sdk/tree/083399c021bb5f50f06d3383b149ed676a71a025),
  including the agent server, sandbox workspaces, tools and security analyzers;
- the [automation service](https://github.com/OpenHands/automation/tree/a1c7fa5e1ca749aea3c6050aad8520dae4f4b3b4),
  which turns schedules and signed webhooks (GitHub, Slack, Jira and others)
  into conversations.

Paths below are prefixed `canvas:`, `sdk:` or `automation:`.

**Relation to earlier OpenHands research.** Runtime and framework studies in
this repository and in agent-runtime cover the SDK's event-sourced
conversation architecture, the workspace and server split, and historical
repairs. This audit does **not** revisit them. The
[competitor watchlist](competitor-watchlist.md) lists the product edition as a
first expansion; this is its first product-capability audit.

**Our side.** Orchestrator `origin/main`
[`34bc6a0`](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/34bc6a0)
and agent-runtime `origin/main`
[`a09439f6`](https://github.com/agent-teams-ai/agent-runtime/tree/a09439f6),
which already include the routing of the Paperclip,
[T3 Code](t3code-capability-audit-2026-12-03.md) and
[OpenClaw](openclaw-capability-audit-2026-12-03.md) audits.

**Method.** Source reading only, in three dimensions: Canvas and its backends,
automations and integrations, and agent-server security. Nothing was built or
run, no service was contacted and no defect was exploited. Labels: **[S]**
inspected source, **[D]** OpenHands documentation claim, **[I]** inference.
The main defects were re-read at the cited lines by a second pass.

**Status.** Research input, not an owner decision. It adopts nothing, adds no
release gate and changes no score.

## Evidence and counterevidence

### Canvas and backends

- **Several backends [S].** Each backend is one static key kept in the
  browser's `localStorage`; the active backend is chosen per tab and a
  connection revision invalidates cached data when credentials change.
- **"Team" server [S][D].** The README invites a team to share one agent
  server (`canvas:README.md:58-60`), but every key is equivalent and the
  server's stores have no owner (`sdk:openhands-agent-server/openhands/agent_server/dependencies.py:87-137`);
  the one user identifier feeds telemetry only. Organization sharing exists only
  in the hosted cloud.
- **Third-party agents [S].** The agent server launches pinned agent CLIs over
  ACP, starts most of them in modes that turn prompts off, and answers every
  permission request with the first option offered
  (`sdk:openhands-sdk/openhands/sdk/agent/acp_agent.py:1796-1808`). A resumed
  session that cannot resume fails rather than silently starting a new one.
- **Extensions [S].** Canvas extensions run inside the Canvas page with an
  unrestricted request API to the agent server; enabling one is a single
  server-side flag (`canvas:src/components/features/canvas-extensions/canvas-extensions-runtime.tsx:129-131`).

### Automations and integrations

- **One intake path [S].** For every transport the event record, trigger
  match and run creation commit in one transaction, deduplicated on the
  provider's delivery identifier; a per-source admission rule (tenant, team,
  channel, requester) is checked on signed bytes before anything is stored.
- **Subjects [S].** Each external subject (a pull request, a Slack thread) gets
  one derived conversation; a per-subject lock serializes its events and a
  burst folds into the queued run.
- **Health [S].** Capacity-blocked runs are deferred and later marked skipped
  with a reason. Automations that keep failing are disabled automatically, with
  a window that ignores provider outages, and every change is audited with its
  actor.
- **Inbound content [S].** Raw issue, pull request and Slack text is placed
  ahead of the task text in the prompt, with no confirmation policy, and the run
  holds the owner's key and secrets (`automation:openhands/automation/sdk_main.py:655-690`).

### Agent server

- **Exposure [S].** With no key set the server binds to loopback, and the
  Canvas image always generates and persists keys.
- **Masking [S].** Exported trajectories mask encrypted secret values in any
  field, and output masking holds back the end of each chunk so a secret split
  across chunks stays hidden.
- **Analyzers [S].** The SDK has deterministic, fail-closed analyzers: shell
  syntax rules, worst-case combination, an analyzer error counted as high risk.
  The product UI offers only the LLM analyzer, and confirmation is off by
  default.
- **Pools [S].** Pre-warmed pool servers stay dormant until a separate
  initialization call delivers the user's credentials.
- **DefenseClaw [D].** A third-party governance layer integrated through
  documentation only; its proxy observes by default and its tool-inspection
  analyzer is marked not implemented, so it enforces nothing here.

### Strengths worth studying

1. One transactional intake for every trigger transport, deduplicated on the
   provider's delivery identifier and admitted on signed bytes.
2. One derived conversation per external subject, with serialized events and
   burst folding.
3. Skips recorded with a reason, and automatic disabling after repeated
   failures that ignores provider outages.
4. Resume of a third-party agent session fails closed instead of starting
   fresh.
5. Deterministic, fail-closed security analyzers in the SDK, and dormant
   pre-warmed servers until credentials arrive.
6. Output masking that survives secrets split across chunks.

### Defects and risks

1. **Uncertain delivery creates a duplicate run [S].** Sending a follow-up
   turn to a running conversation returns failure on any exception, including a
   timeout after the agent server may already have accepted it
   (`automation:openhands/automation/utils/conversation_turn.py:244-288`); the
   caller then creates a second run for the same subject
   (`automation:openhands/automation/ingest.py:306-369`). Two agents act on one
   pull-request comment. The HTTP call is made while a database transaction and
   advisory lock are held.
2. **Editors borrow the acting user's authority [S].** An administrator may
   change the prompt or plugins of a member's automation; it keeps running as
   that member, with a freshly issued key and the member's secrets
   (`automation:openhands/automation/router.py:176-203`). Anyone who can write to
   the synced Git repository has the same power.
3. **Untrusted text with full owner authority [S].** See inbound content
   above. On the Slack socket path any workspace member who mentions the bot
   starts a run as the owner (`automation:openhands/automation/streams/slack.py:140-169`).
4. **Intake can lose or replay events [S].** Slack socket events are
   acknowledged before they are stored; for built-in signed sources the dedupe
   identifier is an unsigned header and dedupe records are kept 14 days; one
   shared forwarder secret covers all organizations, which are taken from the
   URL.
5. **Schedules [S].** Nothing prevents a scheduled automation from overlapping
   itself, catch-up after an outage has no lateness limit, and a manual run can
   swallow a due scheduled fire (`automation:openhands/automation/utils/run.py:239-247`).
6. **Silent drops and fallback [S].** The twenty-first queued follow-up on a
   subject is dropped with a log line, and conversation creation falls back to
   another route when the app server lacks the first.
7. **Positional permission answers [S].** Answering every ACP permission
   request with its first option can write a standing "always allow" grant into
   the provider's own configuration, or reject silently, depending on the order
   the provider lists options.
8. **Shared extension flag [S][I].** On a shared server, one key holder
   enabling an extension runs its code in every teammate's browser, where all
   their backend keys are stored; the bundle is re-read from disk with no check
   against the approved revision.
9. **Every conversation gets every secret [S].** All saved secrets are attached
   to each conversation and each lookup carries the server's own key.
10. **Agent HTML on the Canvas origin [S].** The preview is sandboxed, but the
    Files tab's "open in new window" link (`canvas:src/routes/files-tab.tsx:300-311`)
    loads agent-written HTML from a bare file response with no sandbox header.
    In the documented single-origin deployment that origin holds every backend
    key.
11. **Launchers undo the loopback default [S].** The Docker sandbox starts the
    server on `0.0.0.0` (`sdk:openhands-workspace/openhands/workspace/docker/workspace.py:254-255`)
    on a shared bridge network whether or not a key was forwarded; Apptainer uses
    host networking; the Kubernetes template ships without a key and with an open
    initialization endpoint.
12. **Confirmation and hooks are weak gates [S].** With the LLM analyzer the
    risk label comes from the acting model; medium-risk actions run unconfirmed;
    any key holder's run call approves every pending action and can switch
    confirmation off. Blocking hooks that time out, crash or return unparseable
    output allow the action (`sdk:openhands-sdk/openhands/sdk/hooks/executor.py:395-421`),
    and workspace hooks load by default.
13. **One secret, four jobs; credentials the agent can read [S][I].** The first
    session key is the API key, the fallback encryption key, the workspace cookie
    and the automation backend's key. In the Canvas image the key files are owned
    by the user the agent's shell runs as.
14. **No resource bounds or reaper for SDK sandboxes; cluster identity in the
    agent pod [S].** Docker sandboxes have no CPU, memory or process limits and
    are not cleaned up after a driver crash. The Helm chart mounts the
    service-account token, can grant the agent pod namespace administration, and
    has no network policy.

### Coverage against our current owner decisions

| OpenHands capability | Our current owner position | Result |
| --- | --- | --- |
| Several execution targets and switching | ADR-0088 client targets; OD-038 enrollment and per-capability approval | covered |
| Team server identity, attribution and revocation | OD-012 identity and grants | covered (stricter) |
| Agent permission requests never auto-answered | Runtime ADR-0091 replies; OD-012 permission modes; OD-032 | covered in principle; mapping rule **gap H-8** |
| Secrets scoped per Run; credentials not readable by agents | Runtime ADR-0101; OD-034 | covered (proposed) |
| Trigger dedupe, missed fires, overlap, lateness, per-occurrence authority | OD-049 | covered |
| Uncertain delivery into existing Work | Correlation research; OD-049 silent on it | **gap H-1** |
| Trigger editor versus acting principal | OD-049 acting principal; OD-012 | **gap H-2** |
| Suspension after repeated permanent failures | OD-049 records skips only | **gap H-3** |
| Replies to the source system | OD-032 last-mile effects; OD-034 deferred | **gap H-4** |
| Signed dedupe identifiers and replay window | ADR-0074 dedupe scope | **partial — H-4 note** |
| Untrusted inbound content | OD-052 containment; OD-049 unattended approvals | covered |
| UI extension activation and integrity | OD-042 frontend extensions; OD-043 | **gap H-5** |
| Source-control effects bound to a principal and credential | OD-034 deferred; OD-032 | **gap H-6** |
| Agent HTML opened outside the sandboxed preview | OD-054 | **partial — H-7** |
| Host resource bounds | Runtime ADR-0098 | covered |
| Pool claim authentication; identity mounted into hosted pods | Runtime sandbox hosting spikes cover lifecycle, Docker socket and metadata endpoints only | **gap H-9** |
| Runtime fallback when a route is missing | Runtime ADR-0090 no fallback | deliberately different |

## Implications and limits

### Orchestrator

**H-1. Uncertain delivery into existing Work** (extends OD-049 with OD-026).
When a trigger event targets a subject that already has open Work and the
delivery outcome is unknown, the occurrence stays unknown and is reconciled; it
never creates new Work. Queued input per subject is bounded, and overflow is
recorded, never dropped with a log line.

**H-2. Trigger editor versus acting principal** (extends OD-049 with OD-012).
A person who edits a trigger is not the principal it acts as. Decide whether
an edit re-binds the principal, needs that principal's acceptance, or is limited
to the intersection of both grants. Definitions imported from version control
carry the committer's provenance, never the importer's authority.

**H-3. Suspension after repeated permanent failures** (extends OD-049). After
N consecutive occurrences fail with the same person-actionable class, the
trigger is suspended and only a person resumes it; provider outages do not
count. This is a suspension, not a retry.

**H-4. Replies to the source system** (OD-032 with OD-026; constraint recorded
for OD-034). Work created from an event keeps a reference to its source, and the
owning context posts at most one reply per outcome with installation
credentials the agent cannot read. Dedupe identifiers come from signed data and
are kept at least as long as the source's replay window.

**H-5. UI extension activation** (extends OD-042 with OD-043). Decide who may
turn on a UI extension and for whom. A client refuses to load bytes that differ
from the activated digest.

**H-6. Source-control effects bound to a principal** (OD-032 with OD-012;
constraint for OD-034). A push, pull request or status read needs a binding to
one principal and one credential generation. Without a bound credential the
effect is refused, never run under another member's or a deployment-wide token.

**H-7. Rendered output opened outside its frame** (refines OD-054). Opening an
artifact in a new tab or window must keep the same isolation as the inline
preview; a file response for agent-written content always carries the sandbox
policy.

### Agent runtime

**H-8. Permission option mapping** (new runtime decision, successor to
ADR-0091). Any bridge that answers a provider's permission request maps options
by declared kind, never by position; refuses, or takes custody of, persistent
"always allow" grants the provider would store; and treats an unknown option
kind as refusal.

**H-9. Hosted sandbox claims and mounted identity** (new runtime decision for
hosted profiles, consumed by OD-036). A pre-warmed sandbox can be claimed only
after authentication bound to one tenant, and each hosted profile inventories
the identity the platform mounts into execution pods (service-account tokens,
workload identity, node credentials) and removes or declares each.

### Routing (2026-12-04)

| Gap | Routed to |
| --- | --- |
| H-1, H-2, H-3 | OD-049 ([agent-teams-orchestrator#133](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/133)) |
| H-4, H-6 | OD-032 (#133) |
| H-5 | OD-042 (#133) |
| H-7 | OD-054 (#133) |
| H-8, H-9 | new runtime ADR-0102 and ADR-0103 ([agent-runtime#280](https://github.com/agent-teams-ai/agent-runtime/pull/280)) |

### Limits

- Source reading at one commit per repository; nothing was executed. The
  enterprise forwarder, the app server and the extensions catalog were not
  available, so key expiry, server-side scoping and catalog behaviour are
  unassessed.
- OpenHands targets one user or a trusting team per server. Several defects
  are cited for their failure shapes in a multi-tenant orchestrator.
- Coverage relies on keyword search plus reads of hit documents.

## Sources

- [Agent Canvas `2c4f4745`](https://github.com/OpenHands/OpenHands/tree/2c4f474509b1d9c7ce89f3420dcd33bbf3269396):
  `README.md`, `docs/` (architecture, ACP agents, self-hosting, DefenseClaw),
  `src/`, `helm/`, `docker/`.
- [Software agent SDK `083399c0`](https://github.com/OpenHands/software-agent-sdk/tree/083399c021bb5f50f06d3383b149ed676a71a025):
  `openhands-agent-server/`, `openhands-sdk/`, `openhands-workspace/`,
  `openhands-tools/`.
- [Automation service `a1c7fa5e`](https://github.com/OpenHands/automation/tree/a1c7fa5e1ca749aea3c6050aad8520dae4f4b3b4):
  `README.md`, `AGENTS.md`, `docs/`, `openhands/automation/`.
- Orchestrator at [`34bc6a0`](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/34bc6a0)
  and agent runtime at [`a09439f6`](https://github.com/agent-teams-ai/agent-runtime/tree/a09439f6).
