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

## Follow-up: batch and delegated-child recovery — 2026-12-07

Existing IDs and the original scorecard remain unchanged. E1/E2/E4/E5 refer to the evaluation method. Source-inspected (S), upstream test-inspected (T), reporter evidence (R), inference (I) and unknown (U) are distinct; no test was independently executed. U/N/C option scores below are ordinal fitness confidence / expected reliability / complexity (higher C worse), not probabilities or approval.

### Recovery of parallel calls without rewinding newer turns (E2/E5; GP-07/GP-08)

**Status: Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** Potential P0 before promising recoverable effectful tool batches. [SDK issue #7221, Dec 1](https://github.com/OpenHands/software-agent-sdk/issues/7221) (R) reports two crashes in Canvas using SDK 1.65.0, with a completed command repeated and later turns absent from the model's active history. This is a new batch/repeated-recovery counterexample to the single-call historical repair, not a new gap ID: [earlier causal-pairing research, unmerged #45 exact revision](https://github.com/agent-teams-ai/engineering-research/blob/2938e6ea4a80a06340d4eef5e566bda8a5f16845/docs/lessons/preimplementation-decisions.md#dec-3-recovered-tool-evidence-must-preserve-causal-pairing--e2e5-and-d3). At SDK main [02dd2e74](https://github.com/OpenHands/software-agent-sdk/commit/02dd2e74373ec4ef05468a8ca21920243cc1ae93), [batch execution and emission](https://github.com/OpenHands/software-agent-sdk/blob/02dd2e74373ec4ef05468a8ca21920243cc1ae93/openhands-sdk/openhands/sdk/agent/agent.py#L427-L474) waits for batch results before ordered emission; [server recovery](https://github.com/OpenHands/software-agent-sdk/blob/02dd2e74373ec4ef05468a8ca21920243cc1ae93/openhands-agent-server/openhands/agent_server/event_service.py#L1583-L1629) scans all unmatched actions and selects the first. The inspected merged historical [#4488](https://github.com/OpenHands/software-agent-sdk/pull/4488), merge 88afa9af5706a63a9d6c9ad862a968e4c154106b, correctly repaired stale-HEAD pairing for one call; it did not establish batch recovery.

**Candidate corrections and limits (S/T).** Open [#7222 at b86a9b11](https://github.com/OpenHands/software-agent-sdk/tree/b86a9b11be3d7400c0e63b568ef6c34b9e1600a4) selects the latest unmatched LLM-response batch, chains recovery errors after its last action and skips already observed calls. Both changed-file patches inspected: the two new tests assert all calls remain on the recovered branch and a later turn survives an older unmatched call; neither test counts an actual external write. The [AI reviewer](https://github.com/OpenHands/software-agent-sdk/pull/7222#pullrequestreview-6143613513) supports this narrow repair, not a human acceptance or external outcome guarantee. Open companion [#7228 at 035984f1](https://github.com/OpenHands/software-agent-sdk/tree/035984f1860e80ebf9b7a1253fa6cfa6dc956acb) addresses local (not server) recovery: persist the running transition before confirmed dispatch, recover descendants of HEAD, express external outcome as unknown. Production patch and relevant test patch excerpts/assertions inspected: parametrized local subprocess tests assert one SQLite ledger write after crash and resume, with separate abandoned-branch/state-artifact tests. This is a local fixture, not proof of remote server behavior. These are proposed changes, not released fixes; upstream tests were read, not run here. The server patch still uses an interrupted/non-completed diagnostic for calls that may already have acted. Correct context pairing is necessary but insufficient to establish whether a remote effect occurred.

**Owner fit (I), already covered by documented boundaries / prove, profile-conditional.** [OD-005](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-005-temporal-workflow-boundary.md) retains stable application command IDs and receipts; [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) retains feature effect identity, target-specific outcome lookup and unknown results. Keep these owners and existing evidence projection; compare (a) current boundary plus a batch/repeated-crash falsifier U9/N9/C3, versus (b) keep parallel effectful tools unsupported in an unqualified profile, with explicit refusal U8/N8/C2. A transcript-only repair U6/N5/C3 can repair context but cannot justify a repeat dispatch. N assumes correct implementation and the stated supported target; C reflects a scoped acceptance case or restriction, not implementation LOC. Late change is expensive if stored outcome keys and cursor/causation semantics cannot distinguish independent calls; no new universal journal or graph engine. Minimum falsifier: admitted independent calls A/B; disposable target ledger commits A, loses response before batch projection, then restart; accept a later message and call C, restart again. Retain the canonical admitted occurrences and later context (a bounded model projection may summarize); associate each result with its original call, preserve unknown outcomes, and do not redispatch A merely because its response was lost. A qualified target lookup or target idempotency contract may establish safe resolution. Prerequisite: supported parallel effectful profile and deterministic target witness. A display-only result or a synthetic error does not count as proof.

### Durable delegated-child address and original configuration (E1/E4/E5; OD-005/OD-033)

**Status: Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** Potential P1, P0 if supported recovery can duplicate an effectful child. [SDK #6990, Nov 19](https://github.com/OpenHands/software-agent-sdk/issues/6990) (R) reports a clean parent resume cannot locate its persisted child task, or selects a different subagent type and fails tool-set compatibility. At the same SDK main [TaskManager](https://github.com/OpenHands/software-agent-sdk/blob/02dd2e74373ec4ef05468a8ca21920243cc1ae93/openhands-tools/openhands/tools/task/manager.py#L70-L254) (S) holds the task mapping in memory, allocates IDs from its length, creates the persistent directory without loading a registry, and uses the resume-supplied type. The [issue discussion](https://github.com/OpenHands/software-agent-sdk/issues/6990#issuecomment-7002104227) correctly separates type continuity from shared crash-index work [#5074](https://github.com/OpenHands/software-agent-sdk/issues/5074); do not count those as separate findings.

**Counterevidence (S/T).** Open [#6986 at f76f3d26](https://github.com/OpenHands/software-agent-sdk/tree/f76f3d269969f2435cab5fe99b00d56c2abd2ebe), both patches inspected, saves a JSON index at eviction and reloads it, reusing recorded type; tests exercise clean session reload and same-manager type retention with mocked execution. The author also reports live LLM evidence; not independently reproduced. Saving only at eviction cannot establish crash-before-eviction recovery; the load path catches errors and warns, so missing/corrupt index must not imply safe ID reuse. The alternative open [#5364 at ad24701b](https://github.com/OpenHands/software-agent-sdk/tree/ad24701be8765edae02d798840eea5cf2e13c95e) has a versioned parent-scoped index with pre-execution reservation, revisions and original invocation/type, plus server reconciliation before generic recovery. Relevant production patch excerpts inspected; remaining tests/full nine-file patch and compatibility between the proposals not fully inspected. No claim that either fix is merged/released or provides durable external-effect safety.

**Owner fit (I), open question needing targeted research.** [OD-005](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-005-temporal-workflow-boundary.md) keeps feature process state and durable receipt ownership outside the scheduler; open [OD-033](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-033-ooda-convergence-and-context-activation.md) requires current authority on action-capable resume. Accepted [ADR-0119](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/decisions/0119-manual-after-turn-portable-continuation-design.md#owned-progress-restart-and-cancellation) is positive but scoped counterevidence: the manual after-turn continuation design retains original child command IDs before dispatch; it does not admit general nested delegation recovery. Prefer existing owner-local identities/receipts and explicit compatibility/current-authority checks if the feature is selected U9/N9/C4; alternatively no cross-session child resume in the initial profile, return an explicit unsupported disposition U8/N8/C2. Avoid copying a second JSON registry into product state. No new product scope selected. Late change would affect retained task/conversation links, agent configuration references and their durable identity namespace. Minimum falsifier if supported: accept a child and record its stable identity, restart before completion, reload parent, then resume by the original child identity with changed requested type and revoked tool authority. Attach or reconcile the original child; reject incompatible or unauthorized activity, preserve attribution, and ensure a subsequent independent child cannot alias it. A historical type/configuration is provenance, not a current permission grant. Prerequisite: owner-selected cross-session delegation and compatibility policy; no LOC estimate until profile selection.

**Contributor cross-check and limits.** Inspected all four actual changed-file patches of [Runtime #273](https://github.com/agent-teams-ai/agent-runtime/pull/273) at b0f235b20de215a236a09c5fad1c156c5be9314d: disposable PostgreSQL claim test refuses a second Host boot and checks the first proof's binding; it explicitly does not exercise real egress or qualify M08. Inspected all three patches of [Orchestrator #159](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/159) at 2935ddeaf8d769cf327390aeaad0c939cc455d2a: committed publication lost-reply and tombstone tests, not child-task recovery. Useful scoped counterevidence, neither qualifies these scenarios. Diagnosis review distinguishes missing projection from loss of canonical effects and shared index from type compatibility. Necessity review favors existing owners and profile refusal before introducing infrastructure. Broader SDK, hosted products, owner E2E, independent critic and local Docs Protocol check were not executed; no qualification or ADR change.

### Reader rollback must preserve typed tool outcomes (E1/E2/E5/M5; GP-07/GP-08)

**Status: Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** Potential P0 before a supported effectful resume/rollback promise. Distinct from the preceding repeated-crash batch: the persisted event is present but the reader cannot interpret it. [SDK #7368, Dec 6](https://github.com/OpenHands/software-agent-sdk/issues/7368) is a compatibility proposal with AI-assisted triage, not a fleet incident. At [SDK main c311b429](https://github.com/OpenHands/software-agent-sdk/tree/c311b429ff231d049666a061d9fbe25b72b5a887), [Event](https://github.com/OpenHands/software-agent-sdk/blob/c311b429ff231d049666a061d9fbe25b72b5a887/openhands-sdk/openhands/sdk/event/base.py#L21-L30) forbids extra fields and [AgentErrorEvent](https://github.com/OpenHands/software-agent-sdk/blob/c311b429ff231d049666a061d9fbe25b72b5a887/openhands-sdk/openhands/sdk/event/llm_convertible/observation.py#L145-L178) lacks the new fields. Open [reader #7296 at ea275b6e](https://github.com/OpenHands/software-agent-sdk/tree/ea275b6e42de0fecaeebfac7b1727cbed68ffaba) adds strict optional action identity and cancellation, excludes unset/default values on serialization, and [shares outcome matching](https://github.com/OpenHands/software-agent-sdk/blob/ea275b6e42de0fecaeebfac7b1727cbed68ffaba/openhands-sdk/openhands/sdk/event/tool_outcomes.py) across state and view. Inspected 21-file list, production patches and relevant serialization/matching/disposition assertions (S/T); [reported cross-version cold resume](https://github.com/OpenHands/software-agent-sdk/pull/7296#issuecomment-7483779457) uses a completed sibling and interrupted tool with reused provider ID; old reader redispatches on typed history, compatible reader does not (R, not our execution). The reader PR is open; no containing published release was verified. The reported experiment is against candidate writer/reader revisions, not evidence that all released legacy writers emit typed records.

**Diagnosis challenge.** [Writer change 30acb769](https://github.com/OpenHands/software-agent-sdk/commit/30acb769406fba89e655ebded79bd64a778de683) defaults to legacy native output and opts selected volume IDs into typed writes; fork projection and private journal capture differ. The [later review](https://github.com/OpenHands/software-agent-sdk/pull/7296#issuecomment-7487746518) reports wildcard opt-in also leaves durable typed records when cleared. Default-format new volumes are counterevidence to a blanket reader-first release blocker; existing typed volumes still require compatible readers. Legacy ambiguous provider-ID outcomes can suppress multiple possible pending actions in the proposed matcher; that is conservative against redispatch, not evidence that each completed. A schema-compatible parse alone cannot establish external effect truth, and projecting a typed record to legacy on a fork may lose owner precision. No independent reproduction, fleet or actual image qualification.

**Necessity challenge — already covered by ownership / prove, conditional on selected persisted adapter.** [OD-005](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-005-temporal-workflow-boundary.md) retains compatible history replay, stable application IDs and owner receipts; [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) retains unknown external outcome. Prefer existing owner identities and a reader-before-new-write compatibility witness for supported retained artifacts and rollback images U9/N9/C3 (strong conditional invariant, scoped fixture); alternative retain the supported writer format or hold incompatible histories without automatic resume U8/N8/C2 (simpler safe refusal, reduced capabilities). No universal event translator, new schema fields or rollout flag mandated. Actual [Runtime #273 at b0f235b2](https://github.com/agent-teams-ai/agent-runtime/tree/b0f235b20de215a236a09c5fad1c156c5be9314d) test patch asserts refusal to issue a second boot the first boot's claim proof and checks boot binding; it does not test historical decoders or real egress. Late cost: old durable records, rollback images, public event consumers and reconciling already issued effects. Smallest falsifier: persist two action occurrences with reused provider ID, one completed against disposable ledger and one interrupted, upgrade writer, disable new-format writing, then cold-reopen the same artifact using each supported rollback reader. Preserve both identities and known/unknown outcomes, no extra ledger write, or explicit incompatible/ambiguous hold; fresh legacy-only history is the control. A new separately authorized action remains distinct. Prerequisites: concrete supported format/version/profile and rollback policy; no implementation effort estimate before those are selected. Not a new product decision.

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

## Follow-up: route-aware capability evidence — 2026-12-08

### M5/P3/E5 — model-family alias equivalence does not establish endpoint capability

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. **Disposition:** already covered/prove for existing capability binding; open question for the adapter-specific alias rule. P1 before freezing effective model/configuration and capability contracts. Late exposure: persisted effective model identity, cached capability provenance and continuation compatibility. No change to the historical product scorecard.

**Evidence and diagnosis challenge.** OSS SDK [#7399](https://github.com/OpenHands/software-agent-sdk/issues/7399) (December 8, closed) reports dotted OpenRouter Claude model IDs losing SDK thinking and some caching defaults on main de70c5630; no live model failure or measured cost established. The issue's explicitly AI-generated triage requests preserving non-OpenRouter dash-only behavior; no independent maintainer acceptance of that exact non-goal established. Merged [#7400](https://github.com/OpenHands/software-agent-sdk/pull/7400/files), exact [head 2d85c7de](https://github.com/OpenHands/software-agent-sdk/commit/2d85c7de4d2eeb4d33eee894506023244cbd7eea), merge e7c0354ddd82059582eac5fa455a230d7b116743: both patches inspected. [Current main fb041e66, model_features.py L293–314](https://github.com/OpenHands/software-agent-sdk/blob/fb041e668a8817cf43272ce52bd988932bbd35c9/openhands-sdk/openhands/sdk/llm/utils/model_features.py#L293-L314) confirms the actual repair normalizes dots between digits on every extracted identity beginning with claude-, not only OpenRouter. Route-specific patterns still match the route; custom/ opaque identities have a separate branch. This broader rule is not automatically a defect: it may be a deliberate generalization and [L350–394](https://github.com/OpenHands/software-agent-sdk/blob/fb041e668a8817cf43272ce52bd988932bbd35c9/openhands-sdk/openhands/sdk/llm/utils/model_features.py#L350-L394) explicitly prioritizes caller/endpoint declarations above SDK defaults and distinguishes discovered metadata. The four new [regression parameter cases](https://github.com/OpenHands/software-agent-sdk/blob/fb041e668a8817cf43272ce52bd988932bbd35c9/tests/sdk/llm/test_model_features.py#L158-L173) check thinking_mode and prompt-cache for dotted OpenRouter aliases; they do not directly assert extended-thinking parity, the full issue's Fable example or non-OpenRouter dotted negatives. Existing tests cover other route families and endpoint precedence; a mock startup benchmark and REST API check in PR comments do not establish live provider behavior. The PR is merged, current source contains the fix, first released SDK version and real request compatibility not verified. No independent execution, unauthorized call or bill inferred.

**Necessity challenge.** [Current Orchestrator OD-004](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/open-decisions/OD-004-runtime-capability-ports.md#decision-required) is open and requires freshness and binding identity in capability discovery; [Runtime communication boundaries](https://github.com/agent-teams-ai/agent-runtime/blob/2a965b393bb95a97db20858240cb4394b035624e/docs/architecture/communication-boundaries.md) keep provider-native translation separate from product authority. A: existing owner-local adapter resolves known aliases for the selected route, uses explicit endpoint restrictions and current binding evidence for supported capabilities, preserves original effective identity for continuation (U9/N8/C3: direct fit, adapter evidence required). B: narrow explicit supported-model profile without inferred alias equivalence; unsupported capability remains unknown or refused (U9/N9/C1 for restricted scope, less automatic compatibility). C: global family normalization only as a non-authoritative default with route-specific override (U7/N7/C3: convenient, risk of broader matching and stale defaults). Unlike a provider-discovery authentication failure, this case is a semantic identity/classification boundary. No shared provider catalog, universal alias rule, extra capability service or new protocol field. Prerequisites: actual selected adapter, model identity semantics, capability evidence/precedence and existing continuation policy. Incremental P/T LOC and days unknown until a specific adapter gap is located. **Smallest falsifier:** synthetic two-route adapter with equivalent documented alias on route A and a different/unsupported opaque or dotted alias on B; a declared endpoint denial overrides a family default, a change of binding does not reuse stale evidence, and an existing operation is not silently redirected. Assert the actual emitted request options and no provider invocation on a required unsupported capability, plus an authorized supported control; do not require support for every alias. Runtime #273 [exact head b0f235b2](https://github.com/agent-teams-ai/agent-runtime/tree/b0f235b20de215a236a09c5fad1c156c5be9314d) four actual patches inspected, claim/boot-binding research only, no provider capability conformance. Two self-critique passes; independent review and selected-adapter witness outstanding.


## Follow-up: context reduction progress — 2026-12-08

### E4/E5/P5 — a successful compaction event need not reduce token pressure (OD-028/ADR-0073)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Disposition: already covered/prove for a profile offering automatic context reduction, not a new memory feature. P1 before freezing the context-application outcome, required-content contract and usage attribution; the local condenser algorithm is reversible.

**Evidence / diagnosis challenge (reported, S, T, unknown).** [OpenHands SDK #7345](https://github.com/OpenHands/software-agent-sdk/issues/7345), 2026-12-06, reports a synthetic Conversation with TestLLM on main f168c45: a protected prefix fits, but prefix plus a generated summary exceeds the configured token limit; one agent call and 12 summarizer calls before ERROR. The issue's AI triage explicitly calls this low priority, with no production incident; its proposed fallback is not a maintainer decision. No separate human issue comments were returned. On [current main 3a05225d](https://github.com/OpenHands/software-agent-sdk/tree/3a05225db612d1aea55c20c119a5786e2c11eb25), [token-pressure requirement and range calculation](https://github.com/OpenHands/software-agent-sdk/blob/3a05225db612d1aea55c20c119a5786e2c11eb25/openhands-sdk/openhands/sdk/context/condenser/llm_summarizing_condenser.py#L140-L210) treat token pressure as HARD; [range selection](https://github.com/OpenHands/software-agent-sdk/blob/3a05225db612d1aea55c20c119a5786e2c11eb25/openhands-sdk/openhands/sdk/context/condenser/llm_summarizing_condenser.py#L282-L356) can return one summary, and [sync](https://github.com/OpenHands/software-agent-sdk/blob/3a05225db612d1aea55c20c119a5786e2c11eb25/openhands-sdk/openhands/sdk/context/condenser/llm_summarizing_condenser.py#L412-L444) and [async](https://github.com/OpenHands/software-agent-sdk/blob/3a05225db612d1aea55c20c119a5786e2c11eb25/openhands-sdk/openhands/sdk/context/condenser/llm_summarizing_condenser.py#L485-L515) guards measure forgotten event count, not resulting token fit. With one forgotten event in a three-event view the default 10% count check passes. [Condensation.apply](https://github.com/OpenHands/software-agent-sdk/blob/3a05225db612d1aea55c20c119a5786e2c11eb25/openhands-sdk/openhands/sdk/event/condenser.py) removes selected view IDs and inserts an optional derived summary; [View.from_events](https://github.com/OpenHands/software-agent-sdk/blob/3a05225db612d1aea55c20c119a5786e2c11eb25/openhands-sdk/openhands/sdk/context/view/view.py) applies these records in order. The mechanism admits repeated replacement when summaries remain too large; no current full Conversation execution was performed. Counterevidence: a shorter or absent summary can reduce pressure; a finite iteration limit stops the reported loop; this is neither unlimited spend nor demonstrated deletion of original journal records.

[HARD fallback](https://github.com/OpenHands/software-agent-sdk/blob/3a05225db612d1aea55c20c119a5786e2c11eb25/openhands-sdk/openhands/sdk/context/condenser/base.py#L163-L237) is reached on NoCondensationAvailableException, not every unsuccessful fit. The [current hard-reset implementation](https://github.com/OpenHands/software-agent-sdk/blob/3a05225db612d1aea55c20c119a5786e2c11eb25/openhands-sdk/openhands/sdk/context/condenser/llm_summarizing_condenser.py#L359-L410) preserves the leading system event, not every keep_first event, and retries generation errors, not proof of subsequent fit. Merely forbidding summary-only condensation and invoking hard reset is therefore not a universal safe repair. Existing [rolling and token-trigger tests](https://github.com/OpenHands/software-agent-sdk/blob/3a05225db612d1aea55c20c119a5786e2c11eb25/tests/sdk/context/condenser/test_llm_summarizing_condenser.py#L191-L363) exercise one condensation; [reset tests](https://github.com/OpenHands/software-agent-sdk/blob/3a05225db612d1aea55c20c119a5786e2c11eb25/tests/sdk/context/condenser/test_llm_summarizing_condenser.py#L1079-L1140) assert the leading system role, not retained exact required user clauses or repeated fit. Related open [#7112](https://github.com/OpenHands/software-agent-sdk/pull/7112/files), [head bf86bd8d](https://github.com/OpenHands/software-agent-sdk/commit/bf86bd8ddba3ac085f1512beee7cf1ae07b9857a), has three text patches inspected (two binary images not inspected): moves an empty atomic range boundary earlier, potentially into keep_first; tests sync/async soft condensation of an atomic tool loop, not this summary-only HARD case. No specific merged fix/released repair established. No independent tests executed.

**Necessity challenge.** [Accepted ADR-0073](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f2965b22c38f34ec912e2e8965e7e99680385a56/docs/decisions/0073-separate-agent-context-bounded-context.md) separates semantic required-content handling from AR's compaction mechanics; [resolved OD-028](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f2965b22c38f34ec912e2e8965e7e99680385a56/docs/open-decisions/OD-028-agent-context-lifecycle.md#fixed-boundary-constraints) prohibits lossy summaries replacing lossless control state; [open OD-053](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f2965b22c38f34ec912e2e8965e7e99680385a56/docs/open-decisions/OD-053-agent-working-memory.md) is a distinct memory owner question. A: retain selected owners, check bounded reduction progress/fit and exact required-content satisfaction before reporting successful application; account summarizer calls under the existing consumption route, stop truthfully on no fit (U9/N8/C3: strong fit, real provider observation needed; small adapter-local behavior, no new engine). B: first profile without automatic lossy compaction; reject/refuse oversized required context with a typed outcome and allow owner-selected smaller context (U9/N9/C1: reliable smaller promise, no long-context continuation guarantee). Do not change source ownership or add a universal summarizer, token budget service or protocol field. [Orchestrator #160 exact head 8424c4f7](https://github.com/agent-teams-ai/agent-teams-orchestrator/commit/8424c4f739e615d3966d15f54333d10621950bc8) both patches inspected: real locked Manifest read drains despite abandoned close wait; neither compaction nor provider fit is tested. Prerequisites: selected target context capability, required-clause contract, existing usage/budget limits. P/T LOC and days unknown pending the specific adapter gap.

**Smallest falsifier:** disposable fake provider, protected required prefix fits, prefix plus fixed-length summary does not; keep returning the same-sized summary. The declared bounded policy must stop with truthful non-fit or produce a verified smaller valid view; exact required clauses and authoritative source history remain intact, no downstream action-capable agent turn or tool effect from the failed materialization, and all attempted summarizer usage remains attributable (or explicitly unknown). Control: normal mixed real-event/summary rolling reduction progresses, with sync/async parity if offered. No automatic retry of uncertain tool effects. Two self-critique passes; independent reviewer and product qualification pending.


## Follow-up: evidence preservation and transport replacement — 2026-12-13 UTC

### E5/D5 — an observation export must not destroy its evidence source

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Disposition: open question for supported file-backed export/backup routes; existing authoritative journal ownership retained. P0 before promising non-destructive export; P1 before freezing a public artifact destination/ownership contract. Not a new product gap ID.

**Evidence / diagnosis challenge.** OSS SDK [#7517](https://github.com/OpenHands/software-agent-sdk/issues/7517) reports a disposable closed SQLite capture shrinking from 20,480 bytes to zero on export to an alias, with exit code 2; reported at 68aae81, not independently reproduced. [Current SDK main 5faef1d4](https://github.com/OpenHands/software-agent-sdk/blob/5faef1d4e79f647fe67a81d8eeb86a39d7eb6c07/openhands-sdk/openhands/sdk/trajectory/__main__.py) (S) opens output in wb mode before iterating; [journal reader](https://github.com/OpenHands/software-agent-sdk/blob/5faef1d4e79f647fe67a81d8eeb86a39d7eb6c07/openhands-sdk/openhands/sdk/trajectory/journal.py#L695-L733) is lazy and uses read-only SQLite. Read-only database access does not prevent the separate destination handle truncating the same underlying file. Open [#7518](https://github.com/OpenHands/software-agent-sdk/pull/7518/files), [head c38907e1](https://github.com/OpenHands/software-agent-sdk/tree/c38907e12589edfc83faa23a1cdf7b1fd3c6367a), both patches inspected (S/T): samefile check before open; parameterized direct, symbolic and hard-link alias cases assert exit 2, preserved bytes and explanatory error. Author reports passing trajectory tests and separate-output/stdout controls; no independent execution. Both AI triage and the candidate PR notes explicitly exclude concurrent path replacement; the guard is appropriate for stable local paths, not proof against a concurrent destination swap. Existing read-only journal mode and valid separate-output behavior are positive counterevidence. Not evidence of lost canonical Agent Teams history, a live multiwriter journal incident or adversarial filesystem access. No merged/released correction established; no separate issue discussion returned.

**Necessity challenge.** Current [Orchestrator main 22ec0652, Eventing and Reliability](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/22ec065283bdf9cfdf080737de143792eab8f5b3/docs/architecture/eventing-and-reliability.md#journal-and-replay) distinguishes completeness and authoritative history from derived projections. This is not itself an export destination contract. A: keep authoritative store read-only to the export use case and use a distinct owner-controlled destination; if accepting local caller paths, refuse aliases before destructive operations (U9/N8/C2: directly prevents the stable-path failure, concurrency threat model remains open). B: no caller-selected overwrite in the initial profile; stream or create a fresh owner-allocated artifact (U9/N9/C1 for the restricted promise, less flexible). C: stronger file-handle/atomic-publication discipline only if selected overwrite/concurrent filesystem semantics require it (U7/N8/C4: broader protection but more platform-specific complexity). No generic artifact service or new schema. Late cost is primarily a frozen public destination/overwrite and artifact ownership contract, not necessarily database migration. Prerequisite: identify an actual supported export or backup path, authoritative resource identity and applicable filesystem threat model. P/T LOC and days unknown pending that route. Minimum falsifier: disposable fixture with source and direct/alternate-spelling/hard-link/symlink alias destinations where supported; refuse alias before mutation and compare source digest and reopen rows; normal independent destination succeeds. If concurrent replacement is in scope, add a deterministic race control separately. [Orchestrator #98 at 7e82c79d](https://github.com/agent-teams-ai/agent-teams-orchestrator/commit/7e82c79dbc0584367b963389d7bfcd6c3cba9459), actual postgres-disconnect.test.ts patch inspected: injected release failure after COMMIT, one release and physical binding readback; useful preservation evidence, not a file export test. No owner implementation change or qualification.

### E1/E2/E4/P3 — replacing a dead transport is not replay authorization

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Disposition: already covered/prove for selected interactive ACP-like adapters; open adapter-specific recovery evidence. P1 before freezing session/command identity and replacement semantics; P0 before effectful automatic continuation.

**Evidence / diagnosis challenge.** OSS SDK [#7520](https://github.com/OpenHands/software-agent-sdk/issues/7520) reports a local ACP stdio connection closing mid-turn, repeated failures after 5/15/30-second retries, then later turns failing. Original subprocess exit cause unknown. [Reported source fc171995](https://github.com/OpenHands/software-agent-sdk/blob/fc1719954702f65c97f9eb8d36fc93f5d3b88e57/openhands-sdk/openhands/sdk/agent/acp_agent.py#L4568-L4589) and [current SDK main 5faef1d4](https://github.com/OpenHands/software-agent-sdk/blob/5faef1d4e79f647fe67a81d8eeb86a39d7eb6c07/openhands-sdk/openhands/sdk/agent/acp_agent.py#L4535-L4595) retain the generic connection-error retry path; resetting callbacks does not replace a dead transport. Open [#7521](https://github.com/OpenHands/software-agent-sdk/pull/7521/files), [head bc676487](https://github.com/OpenHands/software-agent-sdk/tree/bc676487408d0ef177aa380d16589e22d351adc1), all five text patches inspected: classifies known closed transport, marks failed user-message identity, defers replacement to a subsequent prompt, preserves session ID, prevents explicit-close restart in the shared restart path. The candidate relies on private ACP connection flags, a compatibility concern. The sync/async synthetic stdio regression logs actual RPCs, asserts ERROR, no replay without a new message, then session/load and exactly one new prompt. It does not assert external effects, whole Host death, failed session/load, competing owners or late callback fencing. The separate author live report uses authenticated agy 1.5.25 and kills the test child before the following turn; useful closed-connection witness, not evidence of a tool effect followed by a lost reply. No independent test executed, no separate issue discussion returned, no merged/released repair established. Existing transient retry and provider session-load support are positive counterevidence; permanent connection failure is distinct from transient pre-dispatch refusal and from uncertain operation acceptance. No duplicate external effect was established in this report.

**Necessity challenge.** [Runtime main d885694b, accepted ADR-0091](https://github.com/agent-teams-ai/agent-runtime/blob/d885694b5cabe1f09b3df9f137b36cedd23ff8a4/docs/decisions/0091-interactive-agent-session-synthetic-vertical-slice.md#L118-L144) preserves immutable handoff identity, separate unknown disposition, and blocks the same session's next handoff until reconciled; [Orchestrator main 22ec0652, open OD-004](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/22ec065283bdf9cfdf080737de143792eab8f5b3/docs/open-decisions/OD-004-runtime-capability-ports.md) owns capability/reattach mapping, [open OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/22ec065283bdf9cfdf080737de143792eab8f5b3/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) preserves ambiguous effects. A: retain current design; replace transport only at the custody owner, reconcile uncertain predecessor before new action-capable handoff, load original supported session with current authority (U9/N8/C3: strong contract fit, provider-specific load/ownership evidence required). B: no automatic transport restart in first supported profile; expose truthful interruption and explicit reattach/reconciliation or unsupported disposition (U8/N9/C1 for safety, reduced availability). Reject blindly replaying interrupted prompt after reconnect; no new generic transport manager, session store or protocol field. Late exposure: persisted input/session binding, generation fencing and external-effect identities; local retry algorithm reversible. Prerequisites: selected adapter, trustworthy load semantics and custody/reconciliation authority. P/T LOC and days unknown until actual adapter gap. Minimum falsifier: synthetic ACP child accepts an identified command, records one disposable ledger effect then loses transport before final response; repeated run without new input must not resend, transport replacement may restore observation/reconciliation, but no next action-capable handoff while the predecessor remains unresolved; after reconciliation load original compatible session and send one distinct newly authorized command. Negative controls: explicit close, load failure, late old-generation callback; normal pre-dispatch transient retry remains allowed only with proof. [Runtime #273 at b0f235b2](https://github.com/agent-teams-ai/agent-runtime/commit/b0f235b20de215a236a09c5fad1c156c5be9314d), actual postgres-http-egress-evidence.test.ts patch inspected: independent Host B processes obtain no proof and cannot bind Host A's claim; the test explicitly excludes real egress and M08, not ACP recovery proof. Paused product work untouched.

Two self-critique passes above; independent reviewer and exact selected-profile acceptance evidence outstanding. These additions concern the existing E1/E2/E4/E5/D5/P3 routes, not new rating cells or accepted decisions. The existing dossier blob on current Research main 7817b6bb equals its PR-base blob at 8b686ebb; no overlapping open PR changed-file route identified. Other screened topics (archive format capability #7527, settings ownership #7515, Dify and OpenFGA) not admitted here; #6792 is already merged at this observation despite #7527 describing it as open, release inclusion not verified.

## Follow-up: bounded authoritative reads versus bounded response pages — 2026-12-14 UTC

**E4/E5/C4/C5; existing GP-07/08 recovery route. Status: open question needing targeted research in the existing owner profile; P1 for history-dependent control/recovery progress, conditional P0 only if the admitted profile cannot settle required operations or preserve outstanding-effect truth. Retain the current ownership split.** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.

**Report/discovery.** [OpenHands SDK #7561](https://github.com/OpenHands/software-agent-sdk/issues/7561) (open; no issue comments at inspection) is an attributed AI-assisted inventory, not an independently observed production outage. It reports conversations with 60,000 events and unbounded materialization in pending-action, latest-event and model-context callers. This is SDK OSS main, not the hosted product/Enterprise or a benchmark. Latest visible release [v1.69.0](https://github.com/OpenHands/software-agent-sdk/releases/tag/v1.69.0) was published December 12; the two candidates below were open and unmerged on December 14; first fixed release not established.

**Source inspected:** current main [07323dd5](https://github.com/OpenHands/software-agent-sdk/commit/07323dd5b1dcac3e1ac2b0e69f75ecd9b5913279) [agent.py L880–889](https://github.com/OpenHands/software-agent-sdk/blob/07323dd5b1dcac3e1ac2b0e69f75ecd9b5913279/openhands-sdk/openhands/sdk/agent/agent.py#L880-L889) materializes active_branch for pending actions; [state.py L418–465](https://github.com/OpenHands/software-agent-sdk/blob/07323dd5b1dcac3e1ac2b0e69f75ecd9b5913279/openhands-sdk/openhands/sdk/conversation/state.py#L418-L465) already has backward traversal and a latest-batch helper. [event_store.py L166–192](https://github.com/OpenHands/software-agent-sdk/blob/07323dd5b1dcac3e1ac2b0e69f75ecd9b5913279/openhands-sdk/openhands/sdk/conversation/event_store.py#L166-L192) materializes the traversed chain; [L228–251](https://github.com/OpenHands/software-agent-sdk/blob/07323dd5b1dcac3e1ac2b0e69f75ecd9b5913279/openhands-sdk/openhands/sdk/conversation/event_store.py#L228-L251) caches decoded entries; [L303–314](https://github.com/OpenHands/software-agent-sdk/blob/07323dd5b1dcac3e1ac2b0e69f75ecd9b5913279/openhands-sdk/openhands/sdk/conversation/event_store.py#L303-L314) also caches on sequential iteration. This supports history-dependent work/retained memory, not a measured OOM rate. Append also caches entries; bounded caller traversal alone is not a bound on all process memory.

**Fix and test inspection:** open [#7562](https://github.com/OpenHands/software-agent-sdk/pull/7562/files) head [4bef661c](https://github.com/OpenHands/software-agent-sdk/commit/4bef661c860b77596605c9ed55b3ad070fb204fc), all six patches: use waiting_actions in sync/async, rejection, condensation, task and recovery paths; new latest_batch_window accepts alternate branch tip. Tests count reads after 200 completed calls and check partial results, alternate tip and rejection. Open [#7563](https://github.com/OpenHands/software-agent-sdk/pull/7563/files) head [442742e5](https://github.com/OpenHands/software-agent-sdk/commit/442742e5a31b7706d2c4c44de6ebdae787cac468), all seven patches: latest-event lookups traverse back; ACP next prompt retains old missing-cursor fallback to first available prompt; test counts reads with a recent user message, plus latest text/error cases. No inline review threads in either at inspection. No tests independently executed.

**Critique 1 (diagnosis/counterevidence):** backwards traversal is an improvement only when the stopping predicate is reached early. An absent prompt/error, distant cursor or long tail can still require the full branch; a cache may still grow. Latest-batch recovery assumes no older outstanding calls (the upstream step contract says calls settle before new sampling). The count tests exercise the intended contract, not a crash with an older unsettled obligation or two interleaved batches; do not drop older pending effects to obtain a bounded scan. A full audit/export or explicit rebuild can legitimately traverse history outside latency-sensitive control. The separate proposed #7564 semantic model-view changes were discovered but not inspected/admitted in this finding.

**Critique 2 (our actual owner patch and proportionality):** current Runtime main [d885694b S2 L364–371](https://github.com/agent-teams-ai/agent-runtime/blob/d885694b5cabe1f09b3df9f137b36cedd23ff8a4/docs/architecture/agent-runtime-architecture-program-s2-operations-storage.md#L364-L371) already requires bounded acquisition/read/query and journal identity. Orchestrator main [f57a851a OD-004](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f57a851a59c4a0459401e0abbd5537963a687b8b/docs/open-decisions/OD-004-runtime-capability-ports.md#L28-L44) separates control/feed/reattach. More directly, inspected the actual open Orchestrator [#100 files](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/100/files), exact head [7b86098e](https://github.com/agent-teams-ai/agent-teams-orchestrator/commit/7b86098e2ea6e6c9290f0cd712c15f6620a9fc4e): application page limit is 1–100 and input/token checks are valuable; the changed state-codec validates projection/history consistency and visibility. Exact-head [state adapter L6–16](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/7b86098e2ea6e6c9290f0cd712c15f6620a9fc4e/packages/contexts/execution-observation/src/features/sandbox-activity/adapters/outbound/persistence/postgres-activity-state.ts#L6-L16) selects and validates the full JSON state; [projection L13–39](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/7b86098e2ea6e6c9290f0cd712c15f6620a9fc4e/packages/contexts/execution-observation/src/features/sandbox-activity/adapters/outbound/persistence/postgres-activity-projections.ts#L13-L39) reconstructs a snapshot from history up to the watermark before slicing the visible page and filters events before feed slicing. This is source-inspected **history-dependent work at a proposed TEST/sandbox implementation**, not proof of an unbounded admitted production profile, failure under load or a reason to remove validation. The #100 tests include rejection of corrupted visibility; preserve that guarantee. A finite owner-selected history/bytes/profile cap may make the current representation sufficient. Verify that cap and actual work, not just page size.

| Alternative | U | N | C | Rationale |
| --- | --- | --- | --- | --- |
| A: keep current owner and representation for a declared finite profile; prove actual bytes/work and control progress within that profile, explicitly refuse outside it | 9 | 8 | 2 | Strong fit, no new mechanism, requires cap and witness; no arbitrary history guarantee. |
| B: if selected profile actually requires much longer retained histories, keep authoritative receipts and stable cursor semantics but use owner-local indexed/pageable projections and bounded reconciliation of outstanding obligations | 8 | 8 | 5 | Avoid repeated full reads, preserve audit; requires schema/query/consistency and migration work, not approved or necessary for the finite profile. |

No-change is preferred for a genuinely sufficient finite scope; do not choose B without owner profile and measured gap. Reject deleting required receipts, weakening visibility validation or treating a model-context tail as the outstanding-effect set. Late exposure is the published cursor/watermark semantics, schema and retention ownership; internal indexing is reversible sooner than changing the public contract. Production/test LOC and time unknown until selected owner profile and query evidence; ordinal scores are not probabilities.

**Smallest falsifier:** disposable PostgreSQL selected Activity profile; retain short and long histories within its declared bound, fetch page size 1 and resume an existing authorized cursor; instrument actual rows/bytes/decoded history and control latency under concurrent read. Preserve stable visible identities/order, gap and private visibility refusal, with no unbounded decode or control starvation beyond the owner envelope. For a profile that permits older outstanding effects, separately place one pending older operation before a newer completed batch; recover/reject must still find and settle/retain that operation exactly once, not infer completeness from the tail. Controls: absent latest item, stale/expired cursor, corrupted visibility and explicit outside-profile refusal. Prerequisites: selected owner cap/retention, query and cancellation budgets, supported pending-action semantics. No new gate, store, cursor field or product change.

Two author critique passes above; independent review, product/SDK execution and local pnpm check not performed. Initial batch screen: 19 issue rows across Conductor OSS, Dapr, OpenClaw and OpenHands SDK; selected this distinct history-dependent progress risk and the separate OpenClaw stop/wait finding. The terminal fixture leak #7565/#7566 and Dapr capacity proposal #11310 remain separate targeted research candidates, not production defects established here.

## Follow-up: observation termination versus physical fixture retirement — 2026-12-14 UTC

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Existing E3/E4/C4 and owner custody route; P1 for physical resource retirement proof, P2 for fixture hygiene alone; conditional P0 before claiming physical Stop/cleanup. Late exposure if cleanup receipts or allocation reuse semantics equate shell death with custody release; fixture cleanup itself is reversible.

**Report:** SDK [#7565](https://github.com/OpenHands/software-agent-sdk/issues/7565), Linux subprocess terminal test; reporter observed a reparented background shell in another process group about 20 seconds after a passing test and reported 19 old CPU-spinning processes on a shared dev VM. These are reported observations, not independent measurement or fleet benchmark. No issue comments returned. This was the deferred lead in the previous history-read section, not a new production incident.

**Source:** SDK main [07323dd](https://github.com/OpenHands/software-agent-sdk/commit/07323dd5b1dcac3e1ac2b0e69f75ecd9b5913279), [fixture L37–43](https://github.com/OpenHands/software-agent-sdk/blob/07323dd5b1dcac3e1ac2b0e69f75ecd9b5913279/tests/tools/terminal/test_observation_wait.py#L37-L43) closes executor after yield; [test L204–212](https://github.com/OpenHands/software-agent-sdk/blob/07323dd5b1dcac3e1ac2b0e69f75ecd9b5913279/tests/tools/terminal/test_observation_wait.py#L204-L212) asserts fast error, not descendant absence. [SubprocessTerminal L225–270](https://github.com/OpenHands/software-agent-sdk/blob/07323dd5b1dcac3e1ac2b0e69f75ecd9b5913279/openhands-tools/openhands/tools/terminal/terminal/subprocess_terminal.py#L225-L270) reports closed on process exit or reader completion, waits on the shell and only on timeout escalates against its group; then closes PTY and clears process reference. A shell already exited can pass the wait without covering an independent background group. This supports the limited source mechanism; actual process topology and production promises are not independently established.

**Candidate:** all one [#7566 file](https://github.com/OpenHands/software-agent-sdk/pull/7566/files), [00f9dc65](https://github.com/OpenHands/software-agent-sdk/commit/00f9dc65eeeaf6fd0553938443e0a6c994a60ee4), open. Replaces unbounded busy loop with bounded sleeping loop (about ten seconds nominal), leaves fast error assertions and production cleanup unchanged. Author reports one process still present immediately after the fixed test, zero under basetemp after twenty seconds, 21 focused and 489 wider tests passed (41 skipped). Neither results nor process inventory independently reproduced. Test patch does not assert physical absence; no released runtime correction.

**Critique 1:** bounded self-termination is a reasonable test fixture mitigation; its counterevidence is that the candidate's intended test never promised descendant cleanup. A terminal close may deliberately preserve independent work under an owned lifecycle. Do not call every detached process an orphan, infer production data loss or demand recursive PID killing; the affected guarantee depends on whether work is owned, borrowed or deliberately transferred. The author-reported eventual absence only bounds this fixture, not arbitrary background processes.

**Critique 2:** Runtime main [d885694b S2 L35–52](https://github.com/agent-teams-ai/agent-runtime/blob/d885694b5cabe1f09b3df9f137b36cedd23ff8a4/docs/architecture/agent-runtime-architecture-program-s2-operations-storage.md#L35-L52) preserves native live/cleanup custody and debt; [L279–287](https://github.com/agent-teams-ai/agent-runtime/blob/d885694b5cabe1f09b3df9f137b36cedd23ff8a4/docs/architecture/agent-runtime-architecture-program-s2-operations-storage.md#L279-L287) separates dispatch, process/drain closure and settlement. Current paused Runtime [#258 files](https://github.com/agent-teams-ai/agent-runtime/pull/258/files), [99a8a8cd](https://github.com/agent-teams-ai/agent-runtime/commit/99a8a8cd1997c63a580e628f6ce180229bb2e117), both patches inspected: snapshot/pin ingress owners and negative tests refuse incomplete or mutable method authority; no physical process retirement assertion. Not a regression finding against that patch. Existing native physical custody owner, not HTTP session or UI, owns the physical truth. Preserve pause and do not add an unrelated test or modify product.

| Alternative | U | N | C | Rationale |
| --- | ---: | ---: | ---: | --- |
| Retain native custody, explicit unresolved debt, and independent fixture cleanup; verify physical absence/transfer separately from prompt/terminal error | 9 | 8 | 2 | High fit and scoped witness; reliability depends on qualified platform containment and trustworthy ownership. |
| No change for observation-only test, bounded self-retiring fixture | 8 | 8 | 1 | Proportionate when only prompt return is promised; cannot establish physical release. |
| Infer cleanup from shell exit or group signal alone | 3 | 3 | 1 | Simple but fails distinct ownership/group scenario; reject for a physical guarantee. |

Disposition already covered/prove, conditional on supported platform and physical custody profile. No new supervisor, PID protocol, or product scope; P/T/days unknown until selected existing fixture and containment profile are mapped. **Smallest falsifier:** disposable owned sandbox, finite sleeping child in a distinct group, parent exits first. Confirm typed observation error separately; issue Stop/reconcile for the owned custody identity and verify actual absence or explicit retained debt before capacity reuse, even across controller restart. A deliberately borrowed/transferred child is a control and must not be killed by the old owner. Fixture teardown itself is bounded and guaranteed by the test harness regardless of assertion outcome. No production process or unbounded loop executed. Two author critique passes; independent review and execution pending.
