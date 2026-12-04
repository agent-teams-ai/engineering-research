---
id: research.competitors.dify-2026-12-04
type: research
status: active
owner: research/maintainers
summary: Pinned Dify workflow, human-input, trigger, plugin, credential, tenancy, knowledge and telemetry source observations; conditional risks, owner coverage and candidate refinements.
related:
  - research.competitors.gap-synthesis-2026-12-04
  - research.competitors.microsoft-agent-framework-2026-12-04
---

# Dify product-capability source audit — 2026-12-04

**Automated AI-assisted research — advisory proposal for critical human/owner
review; not an accepted ADR, proven product defect, implementation authorization
or qualification claim.**

## Scope and status

Subject: [Dify](https://github.com/langgenius/dify), read from source at main
[`409314a4`](https://github.com/langgenius/dify/tree/409314a4a15236276b18f6aa7ed895695569f5d0)
(2026-12-04). The latest release tag at that point was 1.20.0 (`7bef4e1b`,
2026-11-18); it was not diffed against main. Areas read:

| Area | Paths |
| --- | --- |
| Workflow run lifecycle, pause and resume | `api/core/workflow`, `api/repositories`, `api/tasks/app_generate` |
| Human input, IM approvals | `api/core/human_input_v2`, `api/services/human_input_v2` |
| Triggers and schedules | `api/services/trigger`, `api/repositories/trigger` |
| External agents and agent runtime | `api/adapters/external_agents`, `dify-agent`, `dify-agent-runtime` |
| Plugins, tools, MCP, credentials | `api/core/plugin`, `api/core/tools`, `api/core/mcp`, `api/services/credentials` |
| Code sandbox and outbound HTTP | `api/core/helper`, `docker` |
| Tenancy, tokens, OpenAPI and MCP surface | `api/controllers/openapi`, `api/libs`, `api/services` |
| Knowledge, connectors, telemetry | `api/services/knowledge*`, `api/services/data_source`, `api/core/telemetry`, `connectors` |

Dify is a multi-tenant application platform. Its graph engine is the external
`graphon` package, pinned to an unreleased archive
([pyproject.toml](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/pyproject.toml#L60),
[pyproject.toml](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/pyproject.toml#L82-L83)); node retries, error
strategies, step and time limits were therefore not audited. The plugin daemon and
code sandbox are separate codebases; only their API-side contract and shipped
Compose wiring were read. Repository-side enterprise telemetry and knowledge
admission were sampled; other enterprise enforcement remains outside this audit.

**Disclosure note.** Several observations about the plugin bridge, the code
sandbox network, OAuth callback handling and some key and credential paths look
like security defects in Dify itself. This public page describes them only as
problem classes, without file references or chains, and none was reproduced.

Owner snapshots: [orchestrator `b3fdfd62`](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/b3fdfd62492e8b0256dcdbc2a110dffbaf2281fb)
and [runtime `8725ff0e`](https://github.com/agent-teams-ai/agent-runtime/tree/8725ff0e427540a754d9f77d8e38db65552b5de5).
Gaps already routed by the [gap synthesis](competitor-gap-synthesis-2026-12-04.md),
the [LangGraph audit](langgraph-capability-audit-2026-12-04.md) (L-),
the [Microsoft Agent Framework audit](microsoft-agent-framework-capability-audit-2026-12-04.md)
(M-) and the CrewAI audit integrated through
[engineering-research#57](https://github.com/agent-teams-ai/engineering-research/pull/57)
(CR-1 to CR-7) are not raised again. Source was read statically; nothing was
built, run, installed or contacted.

## Evidence and counterevidence

### Workflow pause, resume and external agents

- **Runtime-linked answers require a committed checkpoint.** Inspected
  submissions linked to a workflow run lock it, require a paused run with an
  active committed pause, re-check authorization after the lock and accept once
  ([submission_service.py](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/services/human_input_v2/submission_service.py#L490-L519)).
- **Resume is fenced.** The transition compares run status, pause id and resume
  time under the run lock; a losing duplicate only reconciles
  ([run repository](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/repositories/sqlalchemy_api_workflow_run_repository.py#L1656-L1703)).
- **Effect-aware external node.** The external-agent node refuses generic
  retries ([workflow_node.py](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/adapters/external_agents/workflow_node.py#L176-L178)),
  and one persisted budget spans pauses: "Only a checkpoint whose reasons are all
  Human Input stops this clock"
  ([workflow_budget.py](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/adapters/external_agents/workflow_budget.py#L22-L28)).
- **Expiry cannot be caught by an error branch.** "Global expiration must stop
  the graph itself" ([node.py](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/core/workflow/nodes/human_input_v2/node.py#L159-L162)).

### Human input: who is asked and who may answer

- **Run data can name an approver.** A `dynamic_email` recipient takes any
  valid address from the run's variables
  ([form_service.py](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/services/human_input_v2/form_service.py#L398-L413)).
  Unresolvable recipients are "skipped with a warning", and the step fails only
  when nobody remains
  ([form_service.py](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/services/human_input_v2/form_service.py#L296-L302),
  [form_service.py](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/services/human_input_v2/form_service.py#L338-L357)).
- **IM answers are bound to the delivery.** A callback must match the provider
  user and the contact binding captured at delivery
  ([submission_service.py](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/services/human_input_v2/submission_service.py#L748-L841)).
- **Answer surfaces are restricted by recipient type.** Console approvals cannot
  be answered from the Service API, OpenAPI or a web app
  ([human_input_policy.py](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/core/workflow/human_input_policy.py#L26-L33)).

### Triggers and schedules

- Due schedules are claimed with `SKIP LOCKED`, and the code notes that "a broker
  accepting the batch followed by a failed SQL commit can cause redelivery"
  ([schedule_repository.py](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/repositories/trigger/schedule_repository.py#L91-L121)).
  A schedule runs as the first workspace owner or admin found at fire time
  ([schedule_repository.py](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/repositories/trigger/schedule_repository.py#L123-L146)).
  OD-049 already covers occurrence identity and actor binding.

### Plugins, tools and credentials

- **Credentials stay bound to the declaration that resolved them.** Dispatch
  requires the plugin identifier to match
  ([dispatch_identity.py](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/services/plugin/dispatch_identity.py#L31-L48)),
  and an upgrade during OAuth forces a restart
  ([oauth_service.py](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/services/plugin/oauth_service.py#L17-L24)).
- **The MCP SSE client pins the endpoint origin**, refusing an `endpoint` event
  on another origin ([sse_client.py](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/core/mcp/client/sse_client.py#L66-L96)).
  This is the rule CR-2 found missing in CrewAI.
- **A development runtime can replace an installed plugin.** The provider view
  prefers "a remote-debug runtime when one shadows an installed plugin"
  ([service.py](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/services/model_provider/service.py#L333-L346)). The
  workspace debugging key is shared by the workspace and is not checked against
  the install policy [problem class; details withheld].
- **Inbound callback requests reach extension code unfiltered.** During plugin
  OAuth the API relays the whole callback request to the plugin performing the
  token exchange, so ambient Host credentials carried by that request can reach
  extension code [problem class; details withheld].
- **Withheld classes.** A deployment-wide shared key with a published default
  authenticates the plugin-to-API bridge, the caller asserts its tenant, and some
  work runs before the key check. The code sandbox shares a network with that
  bridge. Credential visibility is a listing filter rather than a use check, and
  some key-creation and OAuth-callback paths miss an actor binding. Each is
  inferred from code and configuration, not reproduced.
- **Counterevidence.** The newer agent sandbox has no network route to the API
  and requires an explicit token, and templates render in a sandboxed Jinja
  environment inside the code sandbox.

### Tenancy, tokens and the agent-facing surface

- **Typed bearer vocabulary.** The token prefix fixes subject and scopes
  ([oauth_bearer.py](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/constants/oauth_bearer.py#L26-L75)); a personal
  token only narrows the account's current rights
  ([personal_access_token_service.py](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/services/personal_access_token_service.py#L59-L67)).
- **Operation effects have method defaults and explicit overrides.** MCP tools
  are grouped into read, write and destructive effects
  ([_mcp_tools.py](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/controllers/openapi/_mcp_tools.py#L98-L112)), and
  "confirm with the human" is prompt text for destructive operations only
  ([_mcp_tools.py](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/controllers/openapi/_mcp_tools.py#L106-L111)).
  Replacing a workspace model credential, including its `base_url`, is an
  ordinary write ([model_providers.py](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/controllers/openapi/model_providers.py#L412-L470)).
  The endpoint contract permits an explicit effect override
  ([spec.py](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/controllers/openapi/auth/spec.py#L36-L40)), which the catalog uses before the method default
  ([_catalog.py](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/controllers/openapi/_catalog.py#L171-L175)). The inspected credential routes retain that write default,
  but still require account, workspace and credential-management authority under
  the applicable RBAC or owner/admin role checks
  ([model_providers.py](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/controllers/openapi/model_providers.py#L63-L66),
  [requirements.py](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/controllers/openapi/auth/requirements.py#L447-L461)). Token possession alone does not authorize replacement.
  The shipped connectors give third-party agent hosts a personal token for this
  surface ([README](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/connectors/qwenwork/README.md#L29-L34)).

### Knowledge, connectors and telemetry

- **Source-audience preservation needs qualification.** Datasource credentials
  default to team visibility ([oauth.py](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/models/oauth.py#L30-L53)), and
  the inspected Document model has no dedicated per-document ACL field. Dataset
  permissions default to `ONLY_ME`
  ([dataset.py](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/models/dataset.py#L174-L177)), independently of credential visibility; arbitrary `doc_metadata`
  is also available ([dataset.py](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/models/dataset.py#L374-L451)). These fields do not establish automatic enforcement of an
  imported source audience, but neither prove that all audience information is
  discarded. Counterevidence: a stored
  credential id "is an authorization boundary and must fail closed"
  ([credential_gateway.py](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/services/data_source/credential_gateway.py#L20-L53)).
- **Authorization epochs on admitted retrieval.** The newer knowledge service
  binds membership, ACL and policy revisions to each admitted caller
  ([app_admission_service.py](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/services/knowledge_fs/app_admission_service.py#L34-L46)).
- **Enterprise metric/log spills can precede content filtering.** The gateway
  can write large event payloads to object storage before later export filtering
  ([gateway.py](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/core/telemetry/gateway.py#L47-L75)); the content filter
  in the inspected feedback handler applies after rehydration
  ([metric_handler.py](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/enterprise/telemetry/metric_handler.py#L144-L175),
  [content selection](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/api/enterprise/telemetry/metric_handler.py#L316-L344)). No deletion was found in the inspected gateway and handler;
  deployment object-storage lifecycle policy was not verified. Trace routing and
  deployments without enterprise metric/log dispatch have different paths.

### Strengths worth studying

1. **Runtime-linked answers require a committed checkpoint**, with a fenced
   resume and a wake that never revives a stopped run.
2. **IM decider proof bound to the delivery's identity binding.**
3. **One budget across durable waits**, with only all-human-input checkpoints
   stopping the inspected clock.
4. **Credentials bound to the resolving plugin declaration.**
5. **Endpoint origin pinned for MCP SSE.**
6. **Typed bearer tokens; personal tokens as an intersection** with per-route
   opt-in.
7. **Authorization epochs and reconciled revokes** for knowledge retrieval.
8. **A newer agent sandbox with no route to the API.**

### Defects and risks

Each item depends on deployment and configuration.

1. **Run data can select recipients; unresolved recipients are skipped with a warning.**
2. **Inspected schedule publication has a documented redelivery window** and
   selects a current workspace owner or admin at execution.
3. **Development runtimes shadow installed plugins** without install policy.
4. **Inbound callback requests relayed to extension code unfiltered.**
5. **Shared-key bridge, sandbox reachability and credential use checks**
   (withheld classes above).
6. **Inspected credential replacement retains the ordinary write annotation**
   under current account and credential-management authorization.
7. **Source per-item audience enforcement is not established by the inspected import model.**
8. **Large enterprise metric/log payloads can reach a durable spill before later content selection.**

### Coverage against the pinned owner decisions

Coverage means that owner text addresses the question, including proposed ADRs
and open decisions. It does not establish acceptance, implementation or executed
qualification.

| Dify risk | Our owner record | Status |
| --- | --- | --- |
| Answer before a durable pause; duplicate resume | runtime ADR-0091; OD-032; M-4 | covered |
| Timeout routing, reply meaning | CR-1 | covered |
| Budgets across pauses | runtime ADR-0092 (L-8) | covered |
| Missed slots, broker duplicates, actor at fire time (2) | OD-049 occurrence identity and actor | covered |
| Conversation variables last-writer-wins | OD-053 expected revision; M-2 | covered |
| Shared bridge key, tenant asserted by caller (5) | OD-012 trusted invocation and Q13 | covered |
| Sandbox reaches internal services (5) | runtime ADR-0001 profile network grants no egress; ADR-0103 | covered |
| Credential visibility not checked at use (5) | runtime ADR-0101; OD-032 no borrowing | covered |
| Hosted moderation and embedding defaults | CR-4 | covered |
| Flagged input sent to tracing | OD-052 (M-7) | covered |
| Content-derived or unresolved approver set (1) | OD-032 item 1 approver eligibility | gap: DF-1 |
| Development code attached without activation (3) | OD-043 install scope; OD-012 human-only list | gap: DF-2 |
| Inbound request relayed to extension code (4) | OD-043 host values by grant (M-5) | gap: DF-3 |
| Current authority for shared credential-binding changes (6) | OD-012 human-only list; runtime ADR-0101 | gap: DF-4 |
| Connector-imported content audience (7) | OD-034 decision list; OD-028 contribution fields | partial: DF-5 |
| Durable telemetry buffer with raw content (8) | OD-014 persistent queues open; orchestrator ADR-0120 | partial: DF-6 |

## Implications and limits

These are candidate questions for existing owners, not six implementation
requirements. Defer a question when its profile (development attach,
connectors, persistent telemetry queues) is not selected.

### Orchestrator

<a id="dify-df-1"></a>

**DF-1. Policy and current grants fix the approver set** (OD-032 item 1, with
OD-049). Run data, an event payload, a template or Agent output may select among
eligible approvers or narrow the set; it never adds one. An address or handle in
content is not an identity, and control of a mailbox is not eligibility. An
unresolvable required approver holds or refuses the request; the rest of the set
cannot settle it. Each request kind states whether the requester may approve and
how many decisions settle it. CR-1 covers how a reply becomes a decision, not who
receives the request.

<a id="dify-df-2"></a>

**DF-2. Development attach follows the selected activation policy** (OD-043
install scope, with OD-012). When a remote attach, linked local build or unpacked
package makes extension code callable, apply the selected profile's existing
source, digest, consent and isolation rules. A development exception constrains
callable Runs and resources to its approved scope; it cannot silently shadow
another principal's admitted extension or borrow authority outside that scope.
Existing authorized routine updates remain available. Where the selected profile
uses remote attach credentials, its owner qualifies their subject binding,
lifetime and revocation; a local development profile need not adopt that flow.

<a id="dify-df-3"></a>

**DF-3. Relayed inbound requests carry only declared protocol fields** (OD-043
host values by grant, with OD-012). When the Host relays an OAuth callback,
provider webhook or public endpoint request to extension code, it passes a typed
projection of the inputs that the extension's declared operation needs. Session
cookies, authorization headers and other Host-issued credentials are never
relayed. The Host checks applicable protocol-specific initiator and state
bindings before forwarding. M-5 covers tool arguments, not inbound requests.

<a id="dify-df-4"></a>

**DF-4. Shared credential changes follow existing governance authority**
(OD-012; runtime counterpart ADR-0101). The owning feature classifies creating,
replacing, re-pointing or activating a binding and checks current authority for
its destination, audience and scope. Selected human-only changes need the
selected human-presence proof. Independently granted, bounded machine
administration, routine rotation and protective revocation remain available
within their approved scope. A long-lived or agent-reachable token supplies
neither its own missing authority nor proof of human presence; a change outside
its grant needs the eligible owner's approval before activation. The owning
feature declares the operation's authority class independently of the transport
verb. Proposed runtime ADR-0101 would enforce destination binding at dispatch; CR-3 covers disclosure
policy administration.

<a id="dify-df-5"></a>

**DF-5. Imported content keeps its source audience** (OD-034 when its deferral
lifts; consumer OD-053, since OD-028 is resolved by orchestrator ADR-0073). A selected connector names how source access
maps into disclosure: imported per-item access intersected with the Project
audience, disclosure only to principals with source access, or an explicitly
organization-scoped connection with a declared audience. Loss of the applicable
personal or delegated authority, or a source-side access change, holds affected
refresh and re-evaluates disclosure of existing copies through those owners.
An operator's departure alone need not stop an independently authorized
organization or service connection; its current authority must still hold.

<a id="dify-df-6"></a>

**DF-6. Durable telemetry buffers retain the signal's content policy** (OD-014
persistent queues, with OD-029). Only if a persistent queue, spill or retry
store is admitted. Apply the selected content-exclusion and redaction rules
before the first durable write, retaining the signal's classification and
existing retention policy. The owning lifecycle handles delivery, expiry and
purge under OD-029. An oversized event is truncated or refused under the same
policy; it must not bypass excluded-content rules through an unfiltered spill.
The source observation selects neither a new queue nor universal immediate
erasure semantics.

### Agent runtime

No new runtime gap. The sandbox reachability class is a qualification case for
runtime ADR-0001 and ADR-0103 rather than a new question.

### Routing (2026-12-04)

| Gap | Current owner record |
| --- | --- |
| DF-1 | [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) |
| DF-2, DF-3 | [OD-043](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-043-extension-lifecycle-catalog-and-hot-update.md) |
| DF-4 | [OD-012](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-012-identity-authorization-tenant-isolation.md) |
| DF-5 | [OD-034](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-034-external-integration-management.md) |
| DF-6 | [OD-014](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-014-observability-and-opentelemetry.md) |

A route is a place to decide, not owner acceptance. The
[gap synthesis Dify addendum](competitor-gap-synthesis-2026-12-04.md#dify-addendum)
now groups these six questions after the CrewAI audit's merge. The later
[Orchestrator #139](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/139)
records proposed owner refinements; their open or deferred status does not
establish implementation or qualification. The earlier owner snapshots above
remain the historical comparison baseline.

### Limits

- Source reading only. The approver-set, debug-shadowing, callback-relay,
  credential-replacement and telemetry-spill consequences are inferred from code
  paths, not reproduced.
- The `graphon` engine, plugin daemon, code sandbox, uninspected enterprise
  enforcement and third-party agent hosts remain outside this review and may
  add checks. Inspected API-side enterprise code does not establish all edition
  or deployment behavior.
- Security-relevant classes are summarized without detail on purpose; see the
  disclosure note.

## Sources

- [Dify at `409314a4`](https://github.com/langgenius/dify/tree/409314a4a15236276b18f6aa7ed895695569f5d0)
- [Dify security policy](https://github.com/langgenius/dify/blob/409314a4a15236276b18f6aa7ed895695569f5d0/SECURITY.md)
- [Microsoft Agent Framework audit](microsoft-agent-framework-capability-audit-2026-12-04.md)
- [LangGraph audit](langgraph-capability-audit-2026-12-04.md)
- [Competitor gap synthesis](competitor-gap-synthesis-2026-12-04.md)
