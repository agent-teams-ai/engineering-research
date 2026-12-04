---
id: research.competitors.openhands-2026-12-03
type: research
status: active
owner: research/maintainers
summary: Pinned Agent Canvas, automation and agent-server source observations; conditional risks, owner coverage and candidate refinements, excluding earlier SDK research.
related:
  - research.studies.runtime-industry
  - research.competitors.openclaw-2026-12-03
---

# OpenHands product-capability source audit — 2026-12-03

## Scope and status

**Subject.** This dated audit covers three OpenHands components at the listed
repository pins; it is not a complete or current inventory of the ecosystem:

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
[`34bc6a0`](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/34bc6a0cd2ea0fbdbd7a2b0bb56cfe0c6802a024)
and agent-runtime `origin/main`
[`a09439f6`](https://github.com/agent-teams-ai/agent-runtime/tree/a09439f6fdc9489ca560627735105d5d94375e00),
which already include the routing of the Paperclip,
[T3 Code](t3code-capability-audit-2026-12-03.md) and
[OpenClaw](openclaw-capability-audit-2026-12-03.md) audits.

**Method.** Source reading only, in three dimensions: Canvas and its backends,
automations and integrations, and agent-server security. Nothing was built or
run, no OpenHands service was contacted and no defect was exploited. Labels: **[S]**
inspected source, **[D]** OpenHands documentation claim, **[I]** inference.
The original author reported a second source-reading pass. Independent follow-up
review re-read permission mapping, follow-up delivery/intake, conversation
identity, automation authority/failure rules, and the deployment/secret sources
cited below. That does not independently verify all fourteen observations or
their end-to-end consequences. A source path establishes behavior only within
its inspected configuration; cross-service consequences remain inferences
unless separately proven.

**Status.** AI-assisted research — advisory input for critical owner review,
not an accepted decision, executed defect reproduction or implementation
qualification. It adopts nothing, adds no release gate and changes no score.
The candidate questions below refine existing owners only when the relevant
product capability is selected; they are not a feature-parity backlog.

**Trust scope.** Canvas and a local agent server use a single-user or trusted-team
model. The automation service separately has organization permissions and
service-account checks. Shared keys or an administrator's delegated authority
are not by themselves a demonstrated authorization bypass. Do not transfer a
finding from one component or deployment profile to every OpenHands edition.

## Evidence and counterevidence

### Canvas and backends

- **Several backends [S].** Each backend is one static key kept in the
  browser's `localStorage`; the active backend is chosen per tab and a
  connection revision invalidates cached data when credentials change.
- **"Team" server [S][D].** The README invites a team to share one agent
  server (`canvas:README.md:58-60`). The inspected server authentication and
  stores do not establish organization-scoped tenancy
  (`sdk:openhands-agent-server/openhands/agent_server/dependencies.py:87-137`);
  its user identifier is used for telemetry. This shared-server path must not
  be conflated with the automation service's separate organization checks.
- **Third-party agents [S].** The agent server launches pinned agent CLIs over
  ACP, starts most of them in modes that turn prompts off, and answers every
  permission request with the first option offered
  (`sdk:openhands-sdk/openhands/sdk/agent/acp_agent.py:1796-1808`). A resumed
  session that cannot resume fails rather than silently starting a new one.
- **Extensions [S].** Canvas extensions run inside the Canvas page with an
  unrestricted request API to the agent server; enabling one is a single
  server-side flag (`canvas:src/components/features/canvas-extensions/canvas-extensions-runtime.tsx:129-131`).

### Automations and integrations

- **Core intake [S].** Local event, trigger-match and run-creation records use
  one transactional intake and source-scoped dedupe. Source admission and
  external acknowledgement/delivery have transport-specific boundaries; local
  atomicity does not establish loss-free or exactly-once remote behavior.
- **Subjects [S].** A derived conversation identity includes organization,
  automation, source, subject and, where applicable, service account
  (`automation:openhands/automation/subjects.py`). This is narrower than one
  conversation globally per external subject. A per-subject lock and queued
  burst folding provide useful coordination, without proving end-to-end
  exactly-once effects.
- **Health [S].** Capacity-blocked runs are deferred and later marked skipped
  with a reason. Automatic disabling uses a permanent-failure classification
  rule and a separate consecutive-failure/no-success window; the latter can
  reduce sensitivity to short outages but does not exclude all outages
  (`automation:openhands/automation/utils/unhealthy.py`). Changes carry actor
  evidence.
- **Acting authority [S].** Organization management permission gates edits;
  selected service accounts must be active in the same organization, and their
  run credentials cannot create or manage automations through that route
  (`automation:openhands/automation/router.py:176-203`,
  `automation:openhands/automation/utils/run_as.py`). These are material
  counterevidence to a claim that arbitrary users can take over an automation.
- **Inbound content [S].** The inspected path places raw issue, pull request
  and Slack text ahead of task text and supplies the configured acting
  credentials (`automation:openhands/automation/sdk_main.py:655-690`). This does
  not independently establish that event text widens their granted authority.

### Agent server

- **Exposure [S].** The direct-server default binds to loopback without a key;
  the Canvas entrypoint generates missing keys and persists them. Launcher and
  deployment profiles require their own exposure analysis below.
- **Masking [S].** The inspected export helper redacts recognized encrypted
  secret values regardless of field, plus named plaintext secret fields
  ([export redaction](https://github.com/OpenHands/software-agent-sdk/blob/083399c021bb5f50f06d3383b149ed676a71a025/openhands-agent-server/openhands/agent_server/_secret_redaction.py)).
  Streaming output masking retains a suffix to match registered secrets split
  across chunks ([secret registry](https://github.com/OpenHands/software-agent-sdk/blob/083399c021bb5f50f06d3383b149ed676a71a025/openhands-sdk/openhands/sdk/conversation/secret_registry.py)).
  These inspected paths do not establish universal secret non-disclosure.
- **Analyzers [S].** The SDK has deterministic, fail-closed analyzers: shell
  syntax rules, worst-case combination, an analyzer error counted as high risk.
  The product UI offers only the LLM analyzer, and confirmation is off by
  default.
- **Pools [S].** Pre-warmed pool servers stay dormant until a separate
  initialization call delivers the user's credentials.
- **DefenseClaw [D].** The [integration guide](https://github.com/OpenHands/OpenHands/blob/2c4f474509b1d9c7ce89f3420dcd33bbf3269396/docs/DefenseClaw.md)
  describes a separately configured proxy with observe and action modes; its
  proposed native tool-inspection analyzer remains future work. No enforcement
  from that documented integration was executed or qualified by this audit.

### Strengths worth studying

1. A shared transactional intake for local records, with explicit source
   admission and dedupe boundaries to qualify per transport.
2. Scoped conversation identity, serialized events and burst folding.
3. Skips recorded with a reason, and classified failure suspension with a
   separate time window; the outage limitations remain explicit.
4. Resume of a third-party agent session fails closed instead of starting
   fresh.
5. Deterministic, fail-closed security analyzers in the SDK, and dormant
   pre-warmed servers until credentials arrive.
6. Output masking that survives secrets split across chunks.

<a id="openhands-defects-and-risks"></a>

### Defects and risks

These are source observations and conditional failure hypotheses, not fourteen
executed vulnerabilities. Their applicability depends on the component,
provider and declared trust profile; deliberate trusted-operator capabilities
must not be scored as tenant isolation failures without that requirement.

1. **Delivery uncertainty can cause duplicate work [S][I].** The inspected
   follow-up path returns failure after an exception, including possible lost
   acknowledgement (`automation:openhands/automation/utils/conversation_turn.py:244-288`);
   intake can then create another run
   (`automation:openhands/automation/ingest.py:306-369`). That makes duplicate
   activity plausible after acceptance. No concurrent run or duplicate external
   effect was reproduced; known pre-delivery failure is a different case.
2. **Editor and acting-principal authority need an explicit contract [S][I].**
   Authorized administrators may edit another member's automation while its
   acting identity stays separate. This is a governance choice with permission
   checks, not an observed bypass. Synced definitions also need source provenance
   distinguished from the authority that activates them.
3. **Inbound content is agent context [S][I].** Event text reaches runs using
   the configured acting identity. A missing additional confirmation step is
   not itself a defect when standing authorization permits the operation;
   content must not silently widen that authorization.
4. **Intake acknowledgements and replay have different boundaries [S][I].**
   The inspected transports use different acknowledgement, delivery-ID and
   retention mechanisms. Early acknowledgement or identifiers outside signed
   content need transport-specific loss/replay analysis. No end-to-end event
   loss or cross-organization replay was executed.
5. **Schedules need explicit product policy [S][I].** Overlap, catch-up
   lateness and interaction with manual starts need evaluation against the
   selected schedule semantics
   (`automation:openhands/automation/utils/run.py:239-247`).
   Allowing overlap is not inherently wrong; invisible deviation from the
   declared policy would be.
6. **Bounded queues and fallback need visible outcomes [S][I].** The
   inspected follow-up overflow logs a dropped input, and conversation creation
   can use an alternate route. This motivates an owned disposition and declared
   fallback semantics; it does not prove that every fallback is unauthorized.
7. **Permission answers depend on option order [S][I].** The ACP bridge
   selects the first offered option. That source fact is confirmed; whether it
   creates a persistent grant or a refusal depends on the provider's option
   kinds and semantics. Permission mapping should preserve the exact authorized
   decision rather than infer it from position.
8. **Shared extension activation is a trust choice [S][I].** The inspected
   Canvas path uses a server-wide flag and loads extension code in the client
   context ([activation runtime](https://github.com/OpenHands/OpenHands/blob/2c4f474509b1d9c7ce89f3420dcd33bbf3269396/src/components/features/canvas-extensions/canvas-extensions-runtime.tsx)).
   Trusted operators may deliberately choose this model. A
   per-person/tenant isolation or immutable-artifact claim would require its own
   activation authority and integrity evidence.
9. **Secret delivery depends on the selected profile [S][I].** The
   [conversation service](https://github.com/OpenHands/software-agent-sdk/blob/083399c021bb5f50f06d3383b149ed676a71a025/openhands-agent-server/openhands/agent_server/conversation_service.py)
   applies scoped secret selection at launch and profile checks for updates.
   This is counterevidence to a blanket claim that every conversation receives
   every saved secret. The default/profile grant and effective execution
   boundary still need qualification for a multi-principal guarantee.
10. **Alternate artifact views need their own boundary [S][I].** Inline
    sandboxing does not establish the behavior of a separate file-opening path
    (`canvas:src/routes/files-tab.tsx:300-311`). The documented single-origin
    deployment merits a defensive review of origin and response policy. No
    session access or disclosure was executed.
11. **Launcher profiles can differ from direct-server defaults [S][I].**
    [DockerWorkspace](https://github.com/OpenHands/software-agent-sdk/blob/083399c021bb5f50f06d3383b149ed676a71a025/openhands-workspace/openhands/workspace/docker/workspace.py),
    [ApptainerWorkspace](https://github.com/OpenHands/software-agent-sdk/blob/083399c021bb5f50f06d3383b149ed676a71a025/openhands-workspace/openhands/workspace/apptainer/workspace.py)
    and the [Kubernetes sandbox template](https://github.com/OpenHands/software-agent-sdk/blob/083399c021bb5f50f06d3383b149ed676a71a025/openhands-workspace/openhands/workspace/agent_sandbox/deploy/sandboxtemplate.yaml)
    make distinct network/configuration choices. Docker publishes host ports on
    loopback; the Kubernetes example documents managed network policy. Effective
    reachability and authentication depend on the whole deployment; a bind
    address or template alone does not prove public unauthenticated access.
12. **Confirmation and hooks enforce selected guarantees only [S][I].**
    Analyzer, confirmation and hook-failure behavior differ. Optional advisory
    hooks are not equivalent to required admission controls; a mandatory gate
    must refuse or retain uncertainty when it cannot enforce its selected
    guarantee (`sdk:openhands-sdk/openhands/sdk/hooks/executor.py:395-421`).
13. **Credential reuse and readability constrain the trust profile [S][I].**
    [Server configuration](https://github.com/OpenHands/software-agent-sdk/blob/083399c021bb5f50f06d3383b149ed676a71a025/openhands-agent-server/openhands/agent_server/config.py)
    permits an encryption-key fallback to a session key. The
    [Canvas entrypoint](https://github.com/OpenHands/OpenHands/blob/2c4f474509b1d9c7ce89f3420dcd33bbf3269396/docker/entrypoint.sh)
    instead generates a separate encryption key and persists private key files,
    while defaulting automation authentication to the session key. Therefore
    "one secret for all roles" is not a universal default. Independent custody
    and agent non-readability still depend on the effective execution profile;
    no bypass of the trusted-operator model was established.
14. **Sandbox resources and platform identity need profile evidence [S][I].**
    The standalone [SDK Docker launcher](https://github.com/OpenHands/software-agent-sdk/blob/083399c021bb5f50f06d3383b149ed676a71a025/openhands-workspace/openhands/workspace/docker/workspace.py)
    does not pass CPU/memory/PID limits; the distinct
    [agent-server conversation profile](https://github.com/OpenHands/software-agent-sdk/blob/083399c021bb5f50f06d3383b149ed676a71a025/openhands-agent-server/openhands/agent_server/config.py)
    has resource-limit defaults, and the Kubernetes template above supplies CPU
    and memory limits. The [Canvas Helm values](https://github.com/OpenHands/OpenHands/blob/2c4f474509b1d9c7ce89f3420dcd33bbf3269396/helm/agent-canvas/values.yaml)
    default service-account mounting on but RBAC bindings off; the
    [RBAC template](https://github.com/OpenHands/OpenHands/blob/2c4f474509b1d9c7ce89f3420dcd33bbf3269396/helm/agent-canvas/templates/rbac.yaml)
    provides explicitly enabled permissions. These are different profiles, not
    evidence that all sandboxes lack bounds or have namespace administration.
    Effective isolation, crash cleanup and least-grant identity remain separate
    qualification questions; no containment test was executed.

### Coverage against our current owner decisions

This is coverage by documented contracts or proposals at the pinned owner
baselines, not a claim of implementation or production qualification. Existing
accepted decisions retain their scoped authority; open decisions and proposed
ADRs remain unresolved. The live owner routes below determine current status.

| OpenHands capability | Owner coverage at the reviewed baseline | Remaining question |
| --- | --- | --- |
| Several execution targets and switching | ADR-0088 target contract; open OD-038 | Selected capability admission still needs its own evidence |
| Team identity, attribution and revocation | Open OD-012 | Covered as an owner question, not proven isolation |
| Scope-bound permission replies | Accepted scoped Runtime ADR-0091; OD-012 and OD-032 | Proposed mapping refinement **H-8** |
| Tool credential non-readability | Optional proposed Runtime ADR-0101; deferred OD-034 | Profile-specific qualification; no universal proxy |
| Trigger dedupe, missed fires, overlap and authority | Open OD-049 | Existing owner; no second trigger system |
| Uncertain delivery into existing Work | Existing effect/reconciliation constraints; OD-049 and OD-026 | Candidate scenario **H-1** |
| Trigger editor versus acting principal | OD-049 acting authority; OD-012 | Candidate clarification **H-2** |
| Repeated permanent failures | OD-004 holds; OD-049 dispositions | Optional policy refinement **H-3** |
| Replies and ingress dedupe | OD-032 target-aware effects; ADR-0074 and deferred OD-034 | Connector-scoped question **H-4** |
| Untrusted inbound content | OD-052 containment; OD-049 unattended approvals | Existing authorization boundaries |
| UI extension activation and integrity | Open OD-042 and OD-043; ADR-0095 | Candidate clarification **H-5** |
| Source-control effect authority | OD-032; deferred OD-034 | Candidate binding clarification **H-6** |
| Alternate active-artifact views | Open OD-054 | Per-profile acceptance scenario **H-7** |
| Host resource bounds | Proposed Runtime ADR-0098 | Qualification remains pending |
| Pool claims and platform-mounted identity | Runtime sandbox hosting spike | Hosted-profile refinement **H-9** |
| Runtime fallback | Accepted scoped Runtime ADR-0090 no-fallback contract | Deliberate difference; implementation evidence is separate |

## Implications and limits

### Orchestrator

<a id="openhands-h-1"></a>

**H-1. Uncertain delivery into existing Work** (OD-049 with OD-026).
Keep the same occurrence/delivery identity and reconcile unknown acceptance;
a timeout alone cannot authorize duplicate Work. Use existing owner-local
receipts and bounded queues. Overflow records the actual pre-admission refusal,
deferral or admitted delivery outcome; it must not rewrite accepted work as
skipped. A proven no-effect result can follow the selected ordinary policy.

<a id="openhands-h-2"></a>

**H-2. Trigger editor versus acting principal** (OD-049 with OD-012).
Preserve editor, definition provenance, activating authority and acting
principal as distinct facts. Compare explicit delegated management, re-binding,
acceptance or grant intersection for the selected profile. A commit identity
is provenance, not an authentication or execution grant; legitimate importer
or service-principal authorization remains possible.

<a id="openhands-h-3"></a>

**H-3. Repeated failure suspension** (OD-049 with OD-004).
Reuse an existing binding hold when sufficient. If a trigger-specific failure
budget adds value, define its classification, scope, reset evidence and bounded
policy. Proven transient outages do not count as permanent faults. Releasing
the hold needs current authorization and evidence for that policy; it does not
require a human for every recoverable condition and never retries uncertain
effects by itself.

<a id="openhands-h-4"></a>

**H-4. Replies to the source system** (OD-032; deferred OD-034).
An admitted connector should retain source correlation and a feature-owned
reply intent. Reuse the target's qualified idempotency or outcome lookup;
without it, keep unknown results and the declared automation limit. Credential
custody uses existing owners; agent non-readability is a separately qualified
profile, not a universal new proxy. Bind intake dedupe to the authenticated
source/transport and declared replay/retention envelope, rather than assuming
every provider supplies a signed delivery identifier.

<a id="openhands-h-5"></a>

**H-5. UI extension activation** (OD-042 with OD-043).
Clarify who may activate which reviewed artifact for which audience through
existing governance and loading boundaries. Reject artifact mismatch before
execution; the selected profile may enforce this at a trusted loader or delivery
boundary and need not add a second client-side registry.

<a id="openhands-h-6"></a>

**H-6. Source-control effects bound to authority** (OD-032 with OD-012;
deferred OD-034). Preserve current principal, resource/operation scope and
credential generation at the owning effect boundary. Authorized installation
or machine principals remain valid. A deployment-wide token is insufficient
by itself and cannot silently replace missing authority.

<a id="openhands-h-7"></a>

**H-7. Alternate artifact views** (OD-054).
Qualify each supported active-opening path for its format and client profile,
or refuse that rendering. Existing inert/source/download options remain
available under their disclosure policy; they do not claim to sandbox later
execution in an external viewer.

### Agent runtime

<a id="openhands-h-8"></a>

**H-8. Permission option mapping** (proposed refinement of ADR-0091).
Match the explicit authorized decision to a known provider option kind, never
position or display text. Unknown semantics cannot authorize a grant. If no
known rejection is available, report unsupported/refused control through the
existing protocol. Persistent grants require exact scope and qualified
observation/revocation limits; no silent upgrade from one-time approval.

<a id="openhands-h-9"></a>

**H-9. Hosted sandbox claims and mounted identity** (hosted-profile proposal,
consumed by OD-036). Bind an authenticated owner claim to the exact sandbox,
generation and tenant through existing custody. An uncertain claim stays
unavailable for reassignment until reconciled or retired with cleanup evidence;
a rejected foreign claim does not retire another tenant's valid sandbox.
Inventory and qualify platform-mounted identity against the selected execution
grant. This selects no new pool manager, global registry or universal proxy.

### Routing and current owner records (2026-12-04)

| Finding | Current owner route | Proposed delivery |
| --- | --- | --- |
| H-1, H-2, H-3 | [OD-049](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-049-trigger-originated-work.md) | [Orchestrator #133](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/133) |
| H-4, H-6 | [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) | [Orchestrator #133](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/133) |
| H-5 | [OD-042](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-042-frontend-extension-contribution-model.md) | [Orchestrator #133](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/133) |
| H-7 | [OD-054](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-054-rendering-agent-produced-active-content.md) | [Orchestrator #133](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/133) |
| H-8, H-9 | [Runtime ADR index](https://github.com/agent-teams-ai/agent-runtime/blob/main/docs/decisions/README.md), proposed ADR-0102/0103 | [Runtime #280](https://github.com/agent-teams-ai/agent-runtime/pull/280) |

The pinned audit is historical evidence; current owner records carry each
choice's actual disposition and implementation/qualification links. A merged
research or proposal PR is not owner acceptance or completed implementation.
Covered, deferred and rejected alternatives remain discoverable here without
becoming work assignments. Preserve finding IDs when the owner resolves them.

### Practical disposition

Prefer small refinements to existing boundaries: H-1/H-8 protect already
specified intent and permission semantics; H-2/H-5/H-6 clarify authority and
artifact identity when those features are selected. H-3 is conditional on a
demonstrated repeated-failure problem; H-4 remains within deferred connector
scope; H-7 can use existing inert viewing; H-9 applies only to hosted pools.
No question requires copying OpenHands' architecture or implementing all nine.

### Limits

- Source reading at one commit per repository; nothing was executed. The
  enterprise forwarder, the app server and the extensions catalog were not
  available, so key expiry, server-side scoping and catalog behaviour are
  unassessed.
- Canvas/local server and the separately authorized automation service have
  different trust boundaries. Multi-tenant conclusions require the exact
  deployment and authority model; source similarity does not transfer them.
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
- Orchestrator at [`34bc6a0`](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/34bc6a0cd2ea0fbdbd7a2b0bb56cfe0c6802a024)
  and agent runtime at [`a09439f6`](https://github.com/agent-teams-ai/agent-runtime/tree/a09439f6fdc9489ca560627735105d5d94375e00).
