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

## Follow-up: distinct call identities, nested presentation scope and redacted recovery — 2026-12-07

**Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.** This targeted source review preserves DF-1…DF-6 and their existing dispositions. Baseline: [research main 8b686ebb](https://github.com/agent-teams-ai/engineering-research/tree/8b686ebb831c659d1d4cbbe20697495cafd0e476); Orchestrator main [a151c6c8](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/a151c6c879777f2740d9f502328620c4a7d218b3). These are three independently falsifiable observations, referenced by upstream issue and existing owner decision rather than new product-gap IDs. [Dify's upgrade tracker #47571](https://github.com/langgenius/dify/issues/47571) is discovery and reported integration evidence, not a production incident or a release claim. No upstream tests or product E2E were executed. U/N/C below judge the bounded proposed action (fitness/reliability/complexity); implementation estimates for any new adapter remain unknown until owner scope is selected.

**[Tongyi #4388](https://github.com/langgenius/dify-official-plugins/issues/4388) — distinct calls to the same tool collapse (OD-032; P0 before promising complete mediated tool execution).** Status: already covered/prove the intent boundary; adapter normalization remains an open owner question. Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.

- **Report/source/test:** On 1 December, a controlled provider-response comparison for Tongyi 0.2.31 and the Dify Graphon 0.9.0 migration candidate reported one of two distinct same-name calls silently disappearing in ID-based accumulation; not live provider or production evidence. [Reported source bac6a244](https://github.com/langgenius/dify-official-plugins/blob/bac6a2447391a0a19bbe8ac00e145a13147a0d18/models/tongyi/models/llm/llm.py#L703-L708) and [current main b843e5a2](https://github.com/langgenius/dify-official-plugins/blob/b843e5a2c382ae9c7a9f736b547b65523821de74/models/tongyi/models/llm/llm.py#L703-L708) both use the function name as streaming ID; [result formatter](https://github.com/langgenius/dify-official-plugins/blob/b843e5a2c382ae9c7a9f736b547b65523821de74/models/tongyi/models/llm/llm.py#L993-L999) sends the ID as name. [Related older Dify #45206](https://github.com/langgenius/dify/issues/45206) describes a different adapter with the same failure class. [Open candidate #4410, 5682d513](https://github.com/langgenius/dify-official-plugins/tree/5682d513bdd2341cc3c98371848423afb5d18eb5) changes the converter to preserve native IDs, create IDs for missing ones and replay tool_call_id; inspected test patches for distinct calls, indexed fragments vs unindexed snapshots, blocking and reverse-order results. Manifest 0.2.32 is a proposed version, not proof of release. Issue discussion includes an automated suggestion, not a maintainer approval.
- **Diagnosis critique:** not every repeated name represents distinct work: streamed deltas for one call must be combined, not separately dispatched. The candidate's `_complete_tool_calls` does not itself reject duplicate nonempty native IDs; generating a random ID for an absent native ID does not establish continuity across replay. Full Graphon accumulator and real vendor behavior were not independently tested. The observed mapping is defective for this reported consumer, not evidence that every adapter loses calls.
- **Applicability/necessity:** [OD-032 current open text](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-032-last-mile-side-effect-safety.md#agent-originated-commands-and-request-identity-2026-12-03) already separates provider IDs from durable trusted operation identity; do not select its open bridge placement by this finding. Prefer existing owner-local adapter admission plus a witness (U9/N8/C3: precise fit, conditional on full batch validation and retained binding, small test/adapter scope). Simpler scope restriction: refuse ambiguous multi-call batches before any effect, allow supported single calls (U8/N8/C2: safe but loses supported parallelism); serial dispatch alone cannot repair already-collapsed input. No universal ID service or extra field proposed. Late change affects durable receipt keys and provider continuation contracts. **Witness:** two same-name calls with distinct native IDs and different arguments, reverse-order results and replay; preserve both logical intents and their result bindings, no third dispatch; malformed/duplicate IDs must not silently drop or duplicate work. Prerequisite: mediated provider profile and actual owner-local normalization/recovery seam.

**[Graphon #452](https://github.com/langgenius/graphon/issues/452) — local definition ID is not execution membership (OD-005; P1 before freezing nested execution/event identity, potentially P0 for offered joined-work correctness).** Status: conditional open question/defer a graph-specific solution. Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.

- **Report/source:** 1 December integration report: two workflows reuse an otherwise locally unique Loop ID; the old pin 4fa2214 succeeds, Graphon 0.9.0 fails with KeyError in reply ordering. The different-ID control reportedly succeeds. At [58e5c313 filter](https://github.com/langgenius/graphon/blob/58e5c313c8518b25d7db353c0a3262eebfb00186/src/graphon/engine/filter/builtin/response_stream/filter.py#L194-L219), membership uses container_id before registering the child; [reply order](https://github.com/langgenius/graphon/blob/58e5c313c8518b25d7db353c0a3262eebfb00186/src/graphon/engine/filter/builtin/response_stream/reply_order.py#L62-L93) indexes a parent frame assumed present. Current [74c4b54c filter](https://github.com/langgenius/graphon/blob/74c4b54ceab3e4abf7d30df126ef10dd772679a4/src/graphon/engine/filter/builtin/response_stream/filter.py#L238-L271) adds suppression/finished-frame guards but retains local container membership before registration; [current reply order](https://github.com/langgenius/graphon/blob/74c4b54ceab3e4abf7d30df126ef10dd772679a4/src/graphon/engine/filter/builtin/response_stream/reply_order.py#L55-L89) retains the parent lookup. No specific fix or regression test for #452 verified; [Open #437 at 4a3093fb](https://github.com/langgenius/graphon/tree/4a3093fbe08cde617ed683c779ad24e1511369f2) is a broader graph/frame proposal (89 files, not audited as a fix), not proven resolution. [#412, merge 5d00f29b](https://github.com/langgenius/graphon/commit/5d00f29b7beb69a203522e2afca403251b3c9d2d), adds v4 pause/resume snapshot work; inspected relevant excerpts, not a proof of this collision. Release/current executable status unknown.
- **Diagnosis critique:** current upstream may filter foreign events earlier in the caller; inspecting this guard is not a current full-workflow reproduction. This is a presentation-path failure, not proof of cross-tenant access or duplicate external effects. Graphon's existing compound reply-order keys are useful counterevidence: the defect appears at admission to the projection before use of those keys, not necessarily in key storage. Automated issue discussion suggests checking tracked parent membership; not maintainer acceptance.
- **Applicability/necessity:** [accepted ADR-0116](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/decisions/0116-native-temporal-for-fully-local-durable-workflows.md) retains native Temporal behind owned ports; [OD-005 open](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-005-temporal-workflow-boundary.md) retains original child identities and excludes a generic workflow DSL. Prefer no new graph mechanism, use the existing Run/child scope and test consumer membership only if nested adapters/projections are admitted (U9/N8/C2: high scope fit, no implementation proof, small witness). Conditional alternative for a future graph adapter: validate graph/parent invocation membership at its existing admission boundary (U8/N8/C4: credible if needed, integration and compatibility burden; no chosen schema). Late exposure is event routing and persisted execution identity, not justification to adopt Graphon. **Witness:** two independent nested runs with reused local definition labels; interleave and resume their observations, neither projection consumes a foreign frame or loses its own output; negative unknown-parent control. Prerequisite: an actual nested consumer; otherwise defer adapter changes.

**[Dify #47573](https://github.com/langgenius/dify/issues/47573) — redacted diagnostic value is not a restorable secret (DF-6 adjacent boundary; OD-014/029; P1 before freezing diagnostic/recovery contracts).** Status: already covered/prove separation; defer optional log-backed reset. Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.

- **Report/source/test:** 1 December report uses a development migration branch (19a3cd1f, Graphon archive 58e5c313), mocked repository/locking with SQLite, no browser E2E. A typed Secret's redacted execution output is used as a reset source for an edited draft, clearing its edit marker even though the restored value is invalid. [Reset source](https://github.com/langgenius/dify/blob/19a3cd1f0ce869ddcf079c73f6f5744faa6d95cc/api/services/workflow_draft_variable_service.py#L462-L528) reads persisted outputs and writes the typed value; [serialization](https://github.com/langgenius/dify/blob/19a3cd1f0ce869ddcf079c73f6f5744faa6d95cc/api/core/repositories/sqlalchemy_workflow_node_execution_repository.py#L269-L273) delegates conversion. Masking behavior is report/test evidence, not established by that serializer excerpt alone. [Merged #47770](https://github.com/langgenius/dify/pull/47770) head 4c8678032cc8f5a4ab5a2e33a9c48c59de56eed6, [merge 6eb0e834](https://github.com/langgenius/dify/commit/6eb0e834c936c8bb6f7e91fdf169afd4c31f8422), rejects typed Secret reset before loading outputs and handles conflicts; inspected relevant service, endpoint and regression-test patches among 54 files (not a full fix audit), including preservation of edited value/reference/time and masked diagnostics after rerun. [Merged service](https://github.com/langgenius/dify/blob/6eb0e834c936c8bb6f7e91fdf169afd4c31f8422/api/services/workflow_draft_variable_service.py) confirms the typed guard. First released version unknown.
- **Diagnosis critique:** original environment secret remains intact; this is invalid draft restoration, not confirmed loss of the source credential or disclosure. Ordinary strings containing mask characters must still restore normally; inferring secret status from text is incorrect. A rerun may execute real effects; it is not a transparent reset. Historical old String typing reportedly logged more data, which is not a safe alternative.
- **Applicability/necessity:** [OD-014 open](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-014-observability-and-opentelemetry.md) explicitly excludes telemetry as recovery/authority input; [OD-029 open](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-029-data-retention-and-erasure-policy.md) keeps retention/recovery owner-local. Prefer existing authoritative state/credential owner and no reset from lossy diagnostics (U9/N9/C2: direct policy fit, deterministic rejection, little incremental scope). Alternative only if historical restoration is a required feature: use its existing protected authoritative snapshot/reference, governed by current permission and retention (U7/N8/C5: conditional value, reliable only if retained and authorized, lifecycle and migration burden); do not add secret copies for debugging. Late exposure is conflation of persisted diagnostic and operational DTOs; fix at owner boundary before schema/public contract freeze. **Witness:** redact a synthetic secret in diagnostics, attempt supported recovery/reset from that projection, retain the valid current state and refuse lossy restoration; no implicit rerun or external effect, ordinary non-secret control unaffected. Prerequisite: selected owner restore interface, not a new feature request.

**Cross-check (self-review, not independent):** actual [Runtime #273 at b0f235b2](https://github.com/agent-teams-ai/agent-runtime/tree/b0f235b20de215a236a09c5fad1c156c5be9314d) four-file patch exercises PostgreSQL dispatch claims across Host boots; its own test explicitly excludes the M08 egress oracle. [Orchestrator #159 at 2935ddea](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/2935ddeaf8d769cf327390aeaad0c939cc455d2a) adds a disposable TEST publication/lost-reply worker, not a general provider/recovery/diagnostics proof. Neither is evidence for these witnesses. Retain product ADRs, open decisions and existing research dispositions; no production code, new gate, duplicate store or qualification claim. [Prior #45](https://github.com/agent-teams-ai/engineering-research/pull/45) remains unmerged; its [2938e6ea checkpoint](https://github.com/agent-teams-ai/engineering-research/blob/2938e6ea4a80a06340d4eef5e566bda8a5f16845/docs/lessons/preimplementation-decisions.md) was checked for overlap, not treated as current main. Owner-local proof is the next step only within admitted profiles.

## Follow-up: cache namespace and authority freshness — 2026-12-07

### Namespace translation must cover the whole admitted cache operation (S1/S2/C2; OD-012)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Already covered/prove trusted scope and current authority; do not introduce Redis or a generic Redis proxy for this finding. P1 for cache coherence and resource pressure; potential P0 only where a selected protected decision actually relies on stale/cross-scope data. No disclosure or authorization bypass reproduced.

**Evidence and diagnosis challenge.** [Dify #47986](https://github.com/langgenius/dify/issues/47986), December 7, reports self-hosted main 1.20.0 at bc56e758b8 with a nonempty REDIS_KEY_PREFIX: individual writes prefix keys but bulk reads, scans and pipelines can bypass the prefix. At current [main 8b32d4fb, wrapper L63–291](https://github.com/langgenius/dify/blob/8b32d4fbc70ea3f6a9b9604203458cc9aa7a4e79/api/extensions/ext_redis.py#L63-L291) the pipeline is raw and unwrapped methods delegate; [binary key helper](https://github.com/langgenius/dify/blob/8b32d4fbc70ea3f6a9b9604203458cc9aa7a4e79/api/extensions/redis_names.py#L14-L32) does not prefix bytes. [Plugin provider cache L318–367](https://github.com/langgenius/dify/blob/8b32d4fbc70ea3f6a9b9604203458cc9aa7a4e79/api/core/plugin/plugin_service.py#L318-L367) reads mget and writes setex; [invalidation L567–578](https://github.com/langgenius/dify/blob/8b32d4fbc70ea3f6a9b9604203458cc9aa7a4e79/api/core/plugin/plugin_service.py#L567-L578) uses raw pipeline; [token cache L151–213](https://github.com/langgenius/dify/blob/8b32d4fbc70ea3f6a9b9604203458cc9aa7a4e79/api/services/api_token_service.py#L151-L213) mixes set membership, expiry, writes and scan-delete. Source establishes inconsistent translation, not all alleged runtime consequences: cache misses, stale entries and unexpired index are plausible given successful Redis operations; neither 100% miss rate nor production memory-growth rate nor stale authorization acceptance is measured here. Empty prefix is a control. [Bot discussion](https://github.com/langgenius/dify/issues/47986#issuecomment-7490704224) notes physical-key Lua contract and existing mixed keys; not maintainer approval.

Open [PR #47987, head 7d99ee74](https://github.com/langgenius/dify/tree/7d99ee74ca3737a0819237e35774239828b2c4dd) eleven changed paths identified, relevant production and test patch sections inspected: shared command translation, explicit pipeline wrapper, binary keys, scoped scan round trip, three caller changes; tests inspect wire arguments, real Redis container scans, single-node same-slot cluster transaction, reservation release and Graphon command round trip. [Candidate wrapper](https://github.com/langgenius/dify/blob/7d99ee74ca3737a0819237e35774239828b2c4dd/api/extensions/ext_redis.py) still intentionally exposes raw pubsub, physical-key eval and exemptions including database-wide flush operations. Thus its namespace correctness is not an independent security boundary; this is not evidence those methods are exposed to untrusted callers. No migration/rollback proof for existing mixed keys, real multi-primary failover proof, released repair or independently executed test established. No review comments returned.

**Necessity challenge / alternatives.** [OD-012 L35–55](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-012-identity-authorization-tenant-isolation.md#L35-L55) fixes trusted context and exact-scope credential cache isolation while leaving authorization consistency open; [Runtime F09/F16](https://github.com/agent-teams-ai/agent-runtime/blob/f094a6fa1632fadc20c0ce421f6977d449968915/docs/architecture/agent-runtime-greenfield-foundation-plan.md#L210-L232) requires authorization before cache/live/remote paths. A — retain selected owner-local authority and narrow cache adapter; prove scoped read/write/invalidate/expiry and deny stale authority according to the declared freshness contract (U9/N8/C3: direct fit, depends on complete concrete adapter and revocation proof). B — simplest initial profile uses authoritative reads for protected decisions and no optional shared cache across independent installations (U9/N9/C1: fewer semantics, potential throughput/latency cost; not equivalent to a high-throughput cache). Prefer B until a measured need, A where a cache is actually selected. No new shared store or protocol. Late exposure: published scope and revocation semantics, persisted cache-key migration only if such a shared cache is selected. Smallest falsifier: two synthetic scopes with equal local identifier, populate through admitted API, revoke A, exercise supported bulk/scan/invalidation and reconnect/expiry paths; neither reads or invalidates B, A cannot use stale authority beyond the selected contract. For any cache schema change verify mixed old/new entries are not trusted silently; use owner-approved isolated disposable fixtures only. Prerequisites: concrete cache/authority owner, exact supported operations, consistency contract. Actual [Runtime #273 b0f235b2](https://github.com/agent-teams-ai/agent-runtime/tree/b0f235b20de215a236a09c5fad1c156c5be9314d) four-file TEST patch concerns cross-boot dispatch claims, not this cache contract. Existing DF-1…DF-6 and #45 [2938e6ea](https://github.com/agent-teams-ai/engineering-research/blob/2938e6ea4a80a06340d4eef5e566bda8a5f16845/docs/lessons/preimplementation-decisions.md) checked for exact report overlap; no new product-gap ID. No independent reviewer or local Docs Protocol execution.

## Follow-up: detached observers, owner closure and terminal cursor — 2026-12-13 UTC

Scope: Dify self-hosted/development source; [main fa340542](https://github.com/langgenius/dify/tree/fa34054254ecdc030656487b5f5e67b43feb18e8), compared with candidate patch bases below. The three repair PRs are open/unmerged at inspection; no first released repair verified. Preserve DF-1…DF-6 and criterion IDs; no new gap ID. These are three distinct failure conditions (unbounded buffering, lost owner cancellation, terminal replay wait), not three claims of the same transport failure. Existing [#45 at 2938e6ea](https://github.com/agent-teams-ai/engineering-research/blob/2938e6ea4a80a06340d4eef5e566bda8a5f16845/docs/lessons/preimplementation-decisions.md) and [#75 at f77885d8](https://github.com/agent-teams-ai/engineering-research/blob/f77885d8c5ce7ba57f4395ff4d0efd91cfc8c244/docs/studies/agent-runtime-durability-research.md) checked for these exact report IDs; their distinct replay/recovery lessons remain unmerged, not main authority. All witnesses below are proposed, not executed.

### Detached subscriber is not an unbounded execution-output buffer (C2/C5/E5)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Already covered/prove; P1 before freezing stream/backpressure ownership, conditional P0 if exhaustion defeats protected control or accepted outcomes.

- **Report/source/test:** [Dify #48433](https://github.com/langgenius/dify/issues/48433), December 12, self-hosted 1.21.0 development checkout 156d880, reports continued production into a single-consumer queue after SSE disconnect and growth on slow reads. [Patch base 63e7038b](https://github.com/langgenius/dify/blob/63e7038b56ef172c07da2e330c467ed06bf4b38d/api/core/app/apps/base_app_queue_manager.py#L50-L125) and [current main](https://github.com/langgenius/dify/blob/fa34054254ecdc030656487b5f5e67b43feb18e8/api/core/app/apps/base_app_queue_manager.py#L50-L125) both construct an unbounded queue and close the listener without draining it. The candidate [#48435, head d54d8b20](https://github.com/harmehak0173/dify/tree/d54d8b207ba88ad0a83ba204c749d596ceb2ee4f) changes five paths: base manager, three producers and unit tests. It bounds item count, drops after detach and retries timed enqueue while attached. Tests cover bounded default, detachment and slow-reader/control paths (inspected excerpts, author reports 42 passes, not independently run).
- **Diagnosis critique:** deliberately continuing detached execution can be correct. Neither production memory exhaustion nor loss of canonical evidence is established by the queue alone. The candidate's consumer-thread full-queue path discards one queued item for a non-ping message; the producer retries without a total wait bound while attached. A fixed item count does not bound bytes or guarantee independent control progress. These are source-based limitations, not reproduced regressions. No independent maintainer acceptance established.
- **Necessity/alternatives:** [accepted Runtime ADR-0091, d885694b L138–194](https://github.com/agent-teams-ai/agent-runtime/blob/d885694b5cabe1f09b3df9f137b36cedd23ff8a4/docs/decisions/0091-interactive-agent-session-synthetic-vertical-slice.md#L138-L194) already separates bounded observations, explicit gaps, reserved terminal/uncertainty records and targeted control. [Accepted Eventing, 22ec0652 L564–623](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/22ec065283bdf9cfdf080737de143792eab8f5b3/docs/architecture/eventing-and-reliability.md#L564-L623) distinguishes bounded reconnect cache from authoritative feed. Retain both, detach a saturated observer with the existing gap/replay semantics (U9/N8/C2: direct fit, dependent on actual adapter bounds, narrow witness). Alternative blocking bounded queue coupled to producer (U5/N5/C3: reasonable only in a deliberately synchronous flow, may stall unrelated control, extra deadlock/timeout work). No new broker or observation manager. Late cost: public cursor/overflow semantics and coupling of execution to client topology. **Witness:** small configured byte/event bound, one passive observer stops reading then disconnects, another remains healthy; exercise stop while buffer full, preserve terminal evidence and replay/gap semantics, verify bounded memory/waiters and no stalled independent session. Prerequisite: actual selected output adapter and synthetic measurable bounds.

### Closing an owning execution scope differs from closing a passive observer (E3/E4/P5; DF-1 adjacent)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Already covered/prove distinct custody and control; open question only for adapters with explicitly borrowed/owned execution lifetimes. P1 before public lifecycle freeze; conditional P0 for offered cancellation guarantees.

- **Report/source/test:** [Dify #48378](https://github.com/langgenius/dify/issues/48378), December 11, development base [38fa9027 agent node L695–785](https://github.com/langgenius/dify/blob/38fa9027c34a91a6ca539005c3ff4f0b2c72a7fb/api/core/workflow/nodes/agent_v2/agent_node.py#L695-L785), reports early closure after a text delta from the owning debug generator skips backend cancellation. Same control flow remains at [current main](https://github.com/langgenius/dify/blob/fa34054254ecdc030656487b5f5e67b43feb18e8/api/core/workflow/nodes/agent_v2/agent_node.py#L695-L785): normal exception and post-loop paths request cancellation, but generator closure bypasses them. [#48379 head a7fa6fd9](https://github.com/adinax031-boop/dify/tree/a7fa6fd9d9fd1330dafb41ae4d372a05ab744bef), both files inspected, closes generator then sends a scoped cancellation request on GeneratorExit. Tests assert close before cancel, including cancel-request error and repeated local close, and no cancel after terminal. Author reports an in-process HTTP smoke test, not real remote cleanup; issue bot discussion agrees with the control-flow diagnosis, not independent maintainer approval.
- **Diagnosis critique:** patch logs failed cancellation rather than proving durable retry or physical closure; it explicitly closes only a Generator instance. No evidence of actual budget overrun or of a passive subscriber owning a run. Cancelling on every SSE close would harm durable autonomous execution, including normal reconnect.
- **Necessity/alternatives:** keep [ADR-0091 L163–194](https://github.com/agent-teams-ai/agent-runtime/blob/d885694b5cabe1f09b3df9f137b36cedd23ff8a4/docs/decisions/0091-interactive-agent-session-synthetic-vertical-slice.md#L163-L194): explicit targeted control, separate observed terminal/output/resource closure, retained cleanup debt. Minimal owner-local proof of scope disposal versus passive detach (U9/N8/C2: direct lifecycle fit, adapter/remote proof remains, small synthetic case). Alternative explicit independent durable run owner with no transport-close cancellation (U9/N8/C3: sound for autonomous runs, needs concrete durable owner and explicit stop route; not interchangeable with an owned short-lived debug scope). Reject universal disconnect-to-stop mapping; no new cancellation service. Late cost: public ownership and shutdown contract, allocation/custody persistence. **Witness:** owner A disposes its explicitly owned operation after a synthetic external action; passive observer B disconnects from an independent run. A receives targeted cancellation or retained unknown cleanup debt on lost ACK, B is unaffected, late control cannot target successor; no new action on A's cancelled authority. Prerequisite: declared ownership contract and controllable provider fixture.

### Exhausted terminal cursor is not a live subscription (E5/C5/D4)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Already covered/prove terminal/retention semantics; P1 before freezing public replay contract.

- **Report/source/test:** [Dify #48364](https://github.com/langgenius/dify/issues/48364), December 11, self-hosted main 156d880f14, reports exclusive resume at/past a terminal event, or expiry during blocking read, leaves an SSE request and pooled Redis connection waiting. [Base c74f21cc](https://github.com/langgenius/dify/blob/c74f21cc1143114979c704eaa0c4b9bebab9d5fc/dify-agent/src/dify_agent/storage/redis_run_store.py#L515-L575) and [current main](https://github.com/langgenius/dify/blob/fa34054254ecdc030656487b5f5e67b43feb18e8/dify-agent/src/dify_agent/storage/redis_run_store.py#L515-L575) unconditionally enter blocking reads after replay and repeat on empty reads without checking run state. [#48368 head 1dbb27d3](https://github.com/jimmyallinai/dify/tree/1dbb27d357ee982eb47921ae6ebd581fb2cbd665), all three patches inspected: docs, store, fake Redis tests. Actual patch rechecks run status on empty reads and switches to nonblocking final drain; tests cover terminal statuses, expiry, finalization between replay and status read, live batches and finalization on timeout.
- **Diagnosis critique:** the problem is the waiting observer and retained resources, not confirmed loss of execution or journal. An ordinary live run may correctly wait; finite read timeout alone does not terminate a repeating loop. Candidate returns normally on expiry during streaming; this is not proof a client can distinguish expired history from a successful terminal operation. Correctness of final drain depends on the store's publication/terminal ordering; no real Redis failover or deployed client behavior verified.
- **Necessity/alternatives:** retain [accepted Eventing L564–623](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/22ec065283bdf9cfdf080737de143792eab8f5b3/docs/architecture/eventing-and-reliability.md#L564-L623) and [ADR-0091 L138–143](https://github.com/agent-teams-ai/agent-runtime/blob/d885694b5cabe1f09b3df9f137b36cedd23ff8a4/docs/decisions/0091-interactive-agent-session-synthetic-vertical-slice.md#L138-L143) authoritative replay/gap and bounded observer contract. Minimal proof using existing status/readback plus explicit gap/expiry (U9/N8/C2: direct fit, ordering and actual adapter must be proven, small test). Alternative finite polling of existing authorized status/feed instead of a live subscription for an initial client (U8/N8/C2: simple bounded request lifetime, extra read load and latency, requires correct cursor/terminal distinction). No duplicate stream store or cursor field proposed. Late cost: retention and cursor semantics already exposed to clients. **Witness:** resume at terminal cursor, race finalization with empty replay, and expire a live retained cursor; bounded subscription retirement and resource release, no duplicate terminal effect, no silent conversion of expiry into success, live-run control still receives events. Prerequisite: selected replay adapter and authoritative status/retention contract.

**Cross-check:** actual [Runtime #273 at b0f235b2](https://github.com/agent-teams-ai/agent-runtime/tree/b0f235b20de215a236a09c5fad1c156c5be9314d) four-file patch sampled: disposable second Host asks for a claim and tests boot binding; explicit exclusion of M08 egress/real composition. It proves neither buffer bounds, owning-scope cancellation nor cursor retirement. No independent test or reviewer, no new product decision, no change to product implementation. Two self-critique passes above; implementation LOC/engineer days unknown pending exact selected adapter/witness, not estimated for an unapproved feature.



## Follow-up: unresolved dependency intent across export — 2026-12-13 UTC

**DF-2/DF-3; PF-02/03/04; E5/M5. P1 before freezing a supported portable project/configuration interchange contract; P0 only if promising exact reproducible installation. Status: open question, retain the current exact artifact profile. Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim.**

**Report and source.** [Dify #48315](https://github.com/langgenius/dify/issues/48315) reports a legacy 0.1.5 import on 1.20.0 that warns, exports as 0.7.0 without uninstalled dependencies and reimports without the original diagnostics. A [contributor's scoped SQLite/in-memory substitute experiment](https://github.com/langgenius/dify/issues/48315#issuecomment-7618917122) reports the same dependency loss for both 0.1.5 and 0.7.0 inputs and a positive control restoring the original declaration. This is reported, not independently reproduced. The [tagged dependency resolver](https://github.com/langgenius/dify/blob/aa5160211d1c337c09c07f6933fdb248e7fae6c9/api/services/plugin/dependencies_analysis.py#L139-L169) enumerates installed records. Current main [resolver](https://github.com/langgenius/dify/blob/fa34054254ecdc030656487b5f5e67b43feb18e8/api/services/plugin/dependencies_analysis.py#L178-L225) still constructs declarations from returned installation records; [export and diagnostics](https://github.com/langgenius/dify/blob/fa34054254ecdc030656487b5f5e67b43feb18e8/api/services/app_dsl_service.py#L1173-L1179) serialize the resolved list and [L645–670](https://github.com/langgenius/dify/blob/fa34054254ecdc030656487b5f5e67b43feb18e8/api/services/app_dsl_service.py#L645-L670) check cached import dependencies, returning an empty result when absent. Bot commentary is discovery, not maintainer acceptance.

**Fix and first critique.** Open [#48431, exact contributor head f449e13c](https://github.com/niujunr/dify/tree/f449e13c43870f0f1ff72632d8bc351aeb9a02be), all six [file patches](https://github.com/langgenius/dify/pull/48431/files) retrieved and relevant hunks inspected, no released fix established. It adds unresolved unpinned declarations, checks them by installed plugin ID, remembers import metadata via existing Redis cache and fills confirmation-path diagnostics. Inspected tests cover uninstalled IDs, mocked installed controls, pinned and offline legacy round trips and pending confirmation. The cache read explicitly returns empty on missing/malformed/error; remembered metadata is preferred for an unpinned Marketplace item or a referenced ID missing from the resolved list. Therefore the patch can preserve a missing ID without proving preservation of exact authored version, source or checksum after cache expiry or replacement by a different installed version. Deliberately exporting a current migrated format is reasonable, and a current deployment snapshot may intentionally differ from authored intent. Do not conflate the version warning, the missing-dependency diagnostic and other graph changes. No proof of activation of incorrect bytes, compromise or data loss of the underlying app.

**Second critique and owner fit.** Current EF [OD-003](https://github.com/agent-teams-ai/extension-foundation/blob/33bebff744dd1565fed99377c9bbbd6c410f0c66/docs/open-decisions/OD-003-module-runtime-and-public-spi-choices.md) remains open, [delivery plan L81–86](https://github.com/agent-teams-ai/extension-foundation/blob/33bebff744dd1565fed99377c9bbbd6c410f0c66/docs/architecture/plugin-delivery-plan.md#L81-L86) retains exact signed selection, captured project basis and distinct current effect authority; [Orchestrator OD-043](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/3eaa70b105e1606eb8ca40a7504a7b48e6b03e8c/docs/open-decisions/OD-043-extension-lifecycle-catalog-and-hot-update.md#L96-L106) retains affected dependency/owner boundaries. Actual open [EF #107 head 3dd78f7a](https://github.com/agent-teams-ai/extension-foundation/tree/3dd78f7a8e0e64c5fe081a79d4a383618aee0024) selected relevant hunks across all three TEST files inspected: reconstructs both signed selections, separately observes committed heads and tests refusal of missing reconstruction. That is a distinct recovery witness, not export/import with absent authored dependencies.

| Alternative | U | N | C | Rationale |
| --- | ---: | ---: | ---: | --- |
| Retain existing exact artifact selection; defer editable portable export until selected | 9 | 9 | 1 | Narrowest fit; no promise of importing incomplete portable configurations; test existing refusal, not a new format. |
| If portable export is selected, retain declared dependency intent separately from local resolution; refuse or explicitly label incomplete export | 8 | 8 | 3 | Preserves unresolved identity across cold export and different inventory; requires owner-defined compatibility/format and portable source identity, not another resolver. |

Scores are ordinal, not probabilities or approval. Late cost high if portable serialized projects become authoritative without distinguishing authored requirements, resolved installation and current authority. No new schema field is proposed; production/test LOC and days unknown until an actual interchange profile and format owner exist. **Falsifier (conditional on selected interchange):** import a project requiring pinned A and absent B; discard temporary diagnostics and restart, export, then import into a different disposable inventory. Exact authored constraint or an explicit unsupported/incomplete result survives; never silently report complete resolution, activate an unapproved substitution or erase an unrelated dependency. Positive control: valid full closure resolves and retains the same intended semantics. For the existing exact profile, simply refuse unsupported incomplete selection before evaluation. No new product owner, production change, independently executed tests or qualification.

## Pause publication versus recoverable artifact closure — 2026-12-14 UTC

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. **Disposition:** already covered/prove for existing durable continuation semantics; open question for any selected external artifact reference profile. Existing DF-1 context / E1/E4/D5, no new gap ID. P1 before freezing durable continuation state; conditional P0 if promising resumable human-input pauses. Late exposure: status/snapshot transaction boundary, reference namespace and ownership, retention and migration of continuation state.

**Report and source (December 14).** [#48539](https://github.com/langgenius/dify/issues/48539) and [reporter comment](https://github.com/langgenius/dify/issues/48539#issuecomment-7699827417) describe self-hosted source reproduction on [7af655cb](https://github.com/langgenius/dify/blob/7af655cbf1b7e9fe39092a82cb74f5a50c2b305c/api/services/workflow_run_agg.py#L395-L412), not full stack. Tool-generated file reference in serialized runtime state is incorrectly classified as configuration input; repository test reportedly raises UploadFileReferenceNotFoundError. Current main e3f7da09 still [saves the execution before pause creation](https://github.com/langgenius/dify/blob/e3f7da09e621a7a526a4adecba8cc9a2124b783d/api/services/workflow_run_agg.py#L395-L412) and [uses current_payloads for pause state](https://github.com/langgenius/dify/blob/e3f7da09e621a7a526a4adecba8cc9a2124b783d/api/repositories/sqlalchemy_api_workflow_run_repository.py#L1212-L1217). Historical [reference parser](https://github.com/langgenius/dify/blob/7af655cbf1b7e9fe39092a82cb74f5a50c2b305c/api/services/file_reference_parser.py#L169-L242) distinguishes untyped result text from explicit upload references; [locking helper](https://github.com/langgenius/dify/blob/7af655cbf1b7e9fe39092a82cb74f5a50c2b305c/api/repositories/workflow/upload_file_references.py#L56-L101) passes tenant ID to the validator. A failed second write can leave durable PAUSED without resumable state, a conditional consequence of this split; report did not exercise production restart.

**First critique.** Open [#48540 head 0de9e234](https://github.com/langgenius/dify/tree/0de9e2345c96f8bf87b7b061c076da9ce3c821b3), both [patches](https://github.com/langgenius/dify/pull/48540/files) inspected: change only the classification to current_result_payloads. SQLite repository tests with fake object storage verify same-tenant ToolFile state bytes persisted and an unknown canonical reference rejects without pause row. No added wrong-tenant, combined status/publication fault or actual resume test in this patch. Related open [#46106 head 0f663cec](https://github.com/langgenius/dify/tree/0f663cec24acea212ce8c964ff16b425985d97a8), relevant hunks across all six [patches](https://github.com/langgenius/dify/pull/46106/files) inspected: single SQL transaction for status/reasons/snapshot reference, object write before transaction, delete prior object after commit, observational mirror best effort. Tests cover failed storage, injected commit failure, previous snapshot retention and simulated Stop race. This older-base patch does not establish preservation of the newer reference validation; it also cannot make object storage part of the SQL commit or prove recovery after ambiguous commit acknowledgment. Classification repair alone leaves split publication; transaction repair alone does not establish typed reference compatibility. Correctly rejecting missing artifacts is necessary, not the defect. No maintainer adoption/released fix, independent execution or proof of cross-tenant disclosure established.

**Second critique / owner fit.** Current [OD-032 L245–250](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f57a851a59c4a0459401e0abbd5537963a687b8b/docs/open-decisions/OD-032-last-mile-side-effect-safety.md#L245-L250) requires durable approval outcome delivery and eligibility on continuation (open decision). [Runtime S2 L264–275 and L295–306](https://github.com/agent-teams-ai/agent-runtime/blob/d885694b5cabe1f09b3df9f137b36cedd23ff8a4/docs/architecture/agent-runtime-architecture-program-s2-operations-storage.md#L264-L275) retain locked revision/attempt identity and validated payload; [format/closure](https://github.com/agent-teams-ai/agent-runtime/blob/d885694b5cabe1f09b3df9f137b36cedd23ff8a4/docs/architecture/agent-runtime-architecture-program-s2-operations-storage.md#L295-L306) is a planning contract, not a Dify-like workflow pause implementation. The existing OD-032/Runtime owners retain their separate authority. Do not promise generic graph pause or introduce external object storage merely to implement this case.

| Approach | U | N | C | Rationale |
| --- | ---: | ---: | ---: | --- |
| Retain current selected durable owner and validated bounded continuation values; prove publication and recovery together | 9 | 8 | 2 | Direct fit; actual selected profile and fault witness still needed. |
| For a future external artifact profile, stage immutable authorized references then atomically publish owner state; reconcile unknown commit before retirement | 8 | 8 | 4 | Viable when inline data is inadequate, adds storage lifetime/failure boundaries; defer until need is established. |
| No new pause/portable artifact feature until selected | 9 | 9 | 1 | Simplest scope control, not a claim of resumability outside current capabilities. |

Scores are ordinal judgments, not qualification. Production/test LOC and days unknown pending actual selected continuation/retention owner. **Smallest falsifier:** supported synthetic operation produces a retained artifact, reaches approval pause, and crashes/fails between state preparation and durable publication; restart observes either prior valid state or recoverable paused state, never a successful pause with missing required state. Negative controls: unknown/foreign reference fails without publishing ready-to-resume status; ambiguous commit does not delete a possibly committed snapshot; stop/revoked eligibility cannot resume. Positive control: same authorized reference and supported continuation resume once. Prerequisite: actual chosen artifact owner and retention contract; if not supported, defer the artifact-specific case. No new fields, storage service, approval mechanism, product change or qualification. Two author critique passes; independent review pending.
