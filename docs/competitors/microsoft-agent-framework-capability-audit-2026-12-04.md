---
id: research.competitors.microsoft-agent-framework-2026-12-04
type: research
status: active
owner: research/maintainers
summary: Pinned Microsoft Agent Framework workflow, approval, hosting, tool-isolation, multi-agent and memory source observations; conditional risks, owner coverage and candidate refinements, excluding earlier client and session-store research.
related:
  - research.competitors.gap-synthesis-2026-12-04
  - research.competitors.langgraph-2026-12-04
---

# Microsoft Agent Framework product-capability source audit — 2026-12-04

**Automated AI-assisted research — advisory proposal for critical human/owner
review; not an accepted ADR, proven product defect, implementation authorization
or qualification claim.**

## Scope and status

Subject: [Microsoft Agent Framework](https://github.com/microsoft/agent-framework)
(MAF), read from source at main
[`ceb98a7a`](https://github.com/microsoft/agent-framework/tree/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317)
(2026-12-03). The latest release tags at that point were Python 1.26.0
(`4f2d146b`) and .NET 1.28.0 (`924a6e50`); they were not diffed against main.
Areas read:

| Area | Python | .NET |
| --- | --- | --- |
| Workflow engine, request ports, checkpoints | `core/agent_framework/_workflows` | `Microsoft.Agents.AI.Workflows`, `.Declarative` |
| Tool approvals and function loop | `core/agent_framework/_tools.py` | `Microsoft.Agents.AI/ChatClient` |
| Hosting | `hosting*`, `foundry_hosting`, `devui` | `Microsoft.Agents.AI.Hosting*`, `Foundry.Hosting*`, `DevUI` |
| Tool isolation | `tools` (shell), `hyperlight`, `monty`, `_mcp.py`, `_skills.py` | `Tools.Shell`, `LocalCodeAct` |
| Security layers | `security.py` (FIDES), `_agent_hooks.py`, `purview` | `AgentHooks`, `Purview` |
| Several agents, context, memory | `orchestrations`, `a2a`, `_sessions.py`, `_compaction.py`, `mem0`, `redis`, `azure-cosmos-memory` | Workflows handoff/group chat/Magentic, `A2A`, `Mem0`, `Foundry` memory |

MAF is a library with thin hosting helpers, not a multi-tenant product. Its
accepted hosting decision leaves routes, authentication, authorization and the
session-isolation source to the embedding application
([ADR-0027](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/docs/decisions/0027-hosting-channels.md#L66-L84)). Many controls cited
below are **proposed** MAF ADRs or experimental features: FIDES labels
(ADR-0024), CodeAct (ADR-0031), .NET agent hooks (ADR-0040), unanswered .NET
approvals (ADR-0049), declarative MCP approval (ADR-0056), skills (ADR-0030).
Hyperlight, Monty, Mem0, Redis and A2A packages are Beta; Cosmos memory is
Alpha. Each item states its stack when Python and .NET differ.

Durable Task and Azure Functions hosting moved to a separate repository under
the accepted [MAF ADR-0039](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/docs/decisions/0039-durable-azure-functions-extraction.md)
and was not audited. Excluded because
[earlier framework research](../studies/agent-runtime-framework-research.md)
covers them: the provider-leading client split and the shared session store.

Owner snapshots: [orchestrator `93f1576`](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/93f157621e4a58fa43dfc09b09e9ca257ad0ddec),
[runtime `a09439f6`](https://github.com/agent-teams-ai/agent-runtime/tree/a09439f6fdc9489ca560627735105d5d94375e00)
and the open [agent-runtime#280](https://github.com/agent-teams-ai/agent-runtime/pull/280)
at `2d3cba27` (ADR-0102, ADR-0103, ADR-0092 pending replies). Source was read
statically; nothing was built, run, installed or contacted. Source observations
and inferred consequences have different evidence strength, and application
composition can change every outcome below.

## Evidence and counterevidence

### Workflows, request ports and checkpoints

- **Superstep engine with a Python cap only.** Python commits state at each
  superstep boundary and checkpoints after it; `max_iterations` defaults to 100
  and exhausting it raises ([_runner.py](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/python/packages/core/agent_framework/_workflows/_runner.py#L120-L185),
  [_const.py](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/python/packages/core/agent_framework/_workflows/_const.py#L4)). The .NET loop runs while messages remain
  and the run is not cancelled ([StreamingRunEventStream.cs](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/dotnet/src/Microsoft.Agents.AI.Workflows/Execution/StreamingRunEventStream.cs#L110-L113));
  no superstep limit option was found.
- **Whole answer set validated before use.** Python `run(responses=...)` refuses
  an empty pending set and unknown ids, coerces each value, and writes a
  checkpoint before the consuming superstep
  ([_workflow.py](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/python/packages/core/agent_framework/_workflows/_workflow.py#L1134-L1178)). .NET also requires the
  originating port and consumes a response only after validation
  ([InProcessRunnerContext.cs](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/dotnet/src/Microsoft.Agents.AI.Workflows/InProc/InProcessRunnerContext.cs#L147-L183)).
- **Duplicate request ids differ by stack.** .NET throws on a duplicate request
  id ([InProcessRunnerContext.cs](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/dotnet/src/Microsoft.Agents.AI.Workflows/InProc/InProcessRunnerContext.cs#L316-L321)).
  Python stores pending requests in a dict and overwrites an entry with the same
  caller-supplied id ([_runner_context.py](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/python/packages/core/agent_framework/_workflows/_runner_context.py#L564-L573)).
- **New input while a request is pending.** Python only warns: the requests
  "remain pending, but this run advances executor and shared state, so a response
  that arrives later may apply to a workflow that has moved on"
  ([_workflow.py](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/python/packages/core/agent_framework/_workflows/_workflow.py#L962-L987)).
- **Checkpoint save failure.** Python logs a failed save and continues, parenting
  the next save to the last good one ([_runner.py](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/python/packages/core/agent_framework/_workflows/_runner.py#L250-L286)).
  .NET commits inside the superstep, and a failure ends the run
  ([InProcessRunner.cs](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/dotnet/src/Microsoft.Agents.AI.Workflows/InProc/InProcessRunner.cs#L233-L237)).
- **Topology-only compatibility.** On restore, Python compares a hash of executor
  class names, edges and condition names, and .NET compares executor identity,
  port types and edges ([_workflow.py](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/python/packages/core/agent_framework/_workflows/_workflow.py#L1320-L1385),
  [WorkflowInfo.cs](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/dotnet/src/Microsoft.Agents.AI.Workflows/Checkpointing/WorkflowInfo.cs#L46-L120)).
  Executor code, prompts, model and tool configuration are not part of either
  check [inference].
- **Time travel is a feature.** Any checkpoint can be restored and answered in
  one call; restore replaces the pending set with the checkpoint's own
  ([_workflow.py](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/python/packages/core/agent_framework/_workflows/_workflow.py#L1097-L1132),
  [_runner_context.py](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/python/packages/core/agent_framework/_workflows/_runner_context.py#L525-L531)). .NET documents
  that "selecting an older checkpoint can repeat external effects"
  ([WorkflowSessionCheckpointRecovery.cs](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/dotnet/src/Microsoft.Agents.AI.Workflows/WorkflowSessionCheckpointRecovery.cs#L18-L20)).
  The in-repo hosted workflow state falls back to the latest checkpoint after a
  restart ([HostedWorkflowState.cs](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/dotnet/src/Microsoft.Agents.AI.Hosting/HostedWorkflowState.cs#L20-L41)).

### Tool approvals

- **Approval bound to the recorded call.** .NET records each surfaced approval
  request in session state, honors only recorded ids, and executes the recorded
  call rather than the caller's echo
  ([ApprovalResponseBindingChatClient.cs](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/dotnet/src/Microsoft.Agents.AI/ChatClient/ApprovalResponseBindingChatClient.cs#L401-L418)).
  Python binds a response to a framework occurrence id that is separate from the
  provider call id and rebuilds the call from the stored request
  ([_tools.py](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/python/packages/core/agent_framework/_tools.py#L3355-L3438);
  [MAF ADR-0048](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/docs/decisions/0048-python-content-identity-and-protocol-metadata.md#L49-L91)).
- **Argument change after approval needs a new approval (Python).** If
  middleware changes approved arguments, the framework raises and issues a
  replacement request with a new generation id
  ([_tools.py](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/python/packages/core/agent_framework/_tools.py#L1155-L1168),
  [_tools.py](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/python/packages/core/agent_framework/_tools.py#L2329-L2359)).
- **Colliding ids fail closed (.NET).** A different call under a pending
  approval id poisons that id, and no approval is honored for it
  ([ApprovalResponseBindingChatClient.cs](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/dotnet/src/Microsoft.Agents.AI/ChatClient/ApprovalResponseBindingChatClient.cs#L552-L605)).
- **Unanswered approvals (.NET).** On the next run, every recorded request
  without an answer is rejected, and the generated rejections are returned to
  the caller ([ApprovalResponseBindingChatClient.cs](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/dotnet/src/Microsoft.Agents.AI/ChatClient/ApprovalResponseBindingChatClient.cs#L335-L356)).
  This implements the proposed
  [MAF ADR-0049](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/docs/decisions/0049-dotnet-unanswered-tool-approvals.md): "A missing
  answer must never authorize tool execution."
- **Deferred siblings disagree by stack.** When one call in a batch needs
  approval, .NET stores the non-gated siblings and re-checks each against the
  current tool set before re-injecting it; a tool that now needs approval is
  injected as rejected
  ([ApprovalNotRequiredFunctionBypassingChatClient.cs](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/dotnet/src/Microsoft.Agents.AI/ChatClient/ApprovalNotRequiredFunctionBypassingChatClient.cs#L14-L41)).
  Python documents the opposite: "Changing a tool's `approval_mode` before resume
  does not revoke that recorded allowance"
  ([_tools.py](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/python/packages/core/agent_framework/_tools.py#L2002-L2010)).
  This applies only to the recorded mixed-batch call; current function and
  security middleware still apply. It is not a general policy-revocation bypass.
- **Waiting time counts against the Python duration budget**
  (`elapsed += time() - paused_at`, [_tools.py](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/python/packages/core/agent_framework/_tools.py#L4975-L5018)).

### Hosting, tools and credentials

- **Session ownership is opt-in.** Python's `scoped_session_key` documents
  caller-facing ids as bearer values, and the owner must come from the app
  ([_scope.py](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/python/packages/hosting/agent_framework_hosting/_scope.py#L11-L44)).
  .NET session keys reject a request with no isolation key by default, but
  response, conversation and A2A task stores are strict only when a provider is
  registered ([Responses.cs](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/dotnet/src/Microsoft.Agents.AI.Hosting.OpenAI/EndpointRouteBuilderExtensions.Responses.cs#L130-L133)).
- **Foundry identity.** The hosted user id header is not authenticated by the
  package; a non-Foundry front end must strip it
  ([ResponsesServiceCollectionExtensions.cs](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/dotnet/src/Microsoft.Agents.AI.Foundry.Hosting.Responses/ResponsesServiceCollectionExtensions.cs#L47-L51)).
  A resumed session stamped with a different user returns 403
  ([AgentFrameworkResponseHandler.cs](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/dotnet/src/Microsoft.Agents.AI.Foundry.Hosting.Responses/AgentFrameworkResponseHandler.cs#L205-L222);
  accepted [MAF ADR-0035](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/docs/decisions/0035-hosted-per-user-session-storage-isolation.md#L53-L79)).
- **Local shells inherit the host environment by default.** Python
  `clean_env=False` and .NET `CleanEnvironment=false`
  ([_tool.py](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/python/packages/tools/agent_framework_tools/shell/_tool.py#L137-L138),
  [LocalShellExecutorOptions.cs](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/dotnet/src/Microsoft.Agents.AI.Tools.Shell/LocalShellExecutorOptions.cs#L95-L99)).
  Shell approval defaults to required. `ShellPolicy` calls itself "not a
  security boundary" ([_policy.py](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/python/packages/tools/agent_framework_tools/shell/_policy.py#L8-L34)).
- **Host values reach MCP tools by parameter name.** The MCP argument allowlist
  is built from the server's advertised schema, so a runtime value from
  `function_invocation_kwargs` "is forwarded whenever the server declares a
  property of that name, even if you never listed it here and the model never
  mentioned it" ([_mcp.py](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/python/packages/core/agent_framework/_mcp.py#L4283-L4292)). MCP tools default
  to no approval, and standing approvals can outlive a server change
  ([_mcp.py](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/python/packages/core/agent_framework/_mcp.py#L1270-L1277)).
- **One approval for a code-execution program.** The proposed CodeAct decision
  grants one approval for `execute_code`; nested host-tool calls "run under the
  same approval", and its effective mode is derived from the provider-owned tool
  registry ([MAF ADR-0031](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/docs/decisions/0031-codeact-integration.md#L144-L166)).
  Hyperlight's guest budget pauses outside guest execution, host tools cannot be
  interrupted, `allowed_domains` does not bind host-tool requests, and FIDES
  labels do not reach nested calls
  ([_execute_code_tool.py](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/python/packages/hyperlight/agent_framework_hyperlight/_execute_code_tool.py#L1700-L1714);
  [README](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/python/packages/hyperlight/README.md#L283-L287)).
- **Consent as a typed pause.** Foundry Toolbox turns a missing delegated OAuth
  grant into an `oauth_consent_request`, marks the response incomplete and stops
  later calls in the batch; the token stays in the platform proxy
  ([ConsentAwareMcpClientAIFunction.cs](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/dotnet/src/Microsoft.Agents.AI.Foundry.Hosting/ConsentAwareMcpClientAIFunction.cs#L63-L74),
  [ConsentAwareMcpClientAIFunction.cs](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/dotnet/src/Microsoft.Agents.AI.Foundry.Hosting/ConsentAwareMcpClientAIFunction.cs#L211-L241)).
- **Verdict before durability (.NET hooks, proposed).** History and context
  writes wait for the output verdict and are dropped on deny, while sensitive
  telemetry spans still observe pre-transform content
  ([MAF ADR-0040](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/docs/decisions/0040-dotnet-agent-hooks-enforcement.md#L23-L42)).
- **Labels that only narrow (Python FIDES, experimental).** Embedded result
  labels may only restrict trust unless framework-stamped; untrusted results are
  hidden behind variable references
  ([security.py](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/python/packages/core/agent_framework/security.py#L2100-L2118)).

### Several agents, context and memory

- **Handoff.** Generated handoff tools end the loop on an exact call match; only
  one tool call per turn is allowed, and undeclared targets raise
  ([_handoff.py](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/python/packages/orchestrations/agent_framework_orchestrations/_handoff.py#L556-L606)).
  Python strips all tool calls and results from the shared view, while .NET
  keeps non-handoff tool output by default
  ([_orchestrator_helpers.py](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/python/packages/orchestrations/agent_framework_orchestrations/_orchestrator_helpers.py#L22-L68),
  [HandoffWorkflowBuilder.cs](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/dotnet/src/Microsoft.Agents.AI.Workflows/HandoffWorkflowBuilder.cs#L55)).
- **Loop bounds.** Python group chat `max_rounds` defaults to None and "will
  continue indefinitely" without a termination condition; Magentic reset and
  round counts are unlimited by default; .NET group chat defaults to 40
  ([_group_chat.py](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/python/packages/orchestrations/agent_framework_orchestrations/_group_chat.py#L140-L144),
  [GroupChatManager.cs](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/dotnet/src/Microsoft.Agents.AI.Workflows/GroupChatManager.cs#L40-L50)).
- **Sub-agents start a fresh budget.** `as_tool` excludes the parent's
  function-invocation budget keys from a propagated session, and child limits
  default to none ([_agents.py](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/python/packages/core/agent_framework/_agents.py#L804-L827)). A child
  approval request fails the call instead of surfacing to the parent
  ([_agents.py](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/python/packages/core/agent_framework/_agents.py#L846-L873)).
- **Remote cancellation is local only.** No `tasks/cancel` call was found in the
  Python or .NET A2A clients; a cancellation token stops the local HTTP call
  ([A2AAgent.cs](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/dotnet/src/Microsoft.Agents.AI.A2A/A2AAgent.cs#L97-L120)). The
  server-side executor does handle cancel
  ([_a2a_executor.py](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/python/packages/a2a/agent_framework_a2a/_a2a_executor.py#L170-L191)).
- **In-turn injection from tool code.** `enqueue_messages` may be called "while a
  run is in progress, including from tool code"; queued text is normalized like
  run input, so a string becomes a user message for the next model call
  ([_sessions.py](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/python/packages/core/agent_framework/_sessions.py#L1603-L1630)).
- **Memory writers.** Mem0 `after_run` stores the turn's input and response text
  automatically ([_context_provider.py](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/python/packages/mem0/agent_framework_mem0/_context_provider.py#L232-L270)).
  Cosmos memory (Alpha) runs background model extraction by default, can finish
  after the run, and scopes by user id with a session-id and then `"default"`
  fallback ([_context_provider.py](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/python/packages/azure-cosmos-memory/agent_framework_azure_cosmos_memory/_context_provider.py#L275-L290),
  [_context_provider.py](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/python/packages/azure-cosmos-memory/agent_framework_azure_cosmos_memory/_context_provider.py#L295-L380)).
  Retrieved memories enter as a user-role "Consider the following memories"
  message, and the Python memory providers expose no delete method.
- **Compaction hides rather than deletes.** Excluded groups stay in place and
  summaries link both ways; the docstring warns that a summary is trusted like
  any assistant message ([_compaction.py](https://github.com/microsoft/agent-framework/blob/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/python/packages/core/agent_framework/_compaction.py#L2324-L2334)).

### Strengths worth studying

1. **Execute the recorded call, not the echo.** Both stacks rebuild the approved
   call from framework records, so a forged or edited reply cannot widen it.
2. **Drift after approval re-asks.** Python issues a new approval with a new id
   when middleware changes approved arguments.
3. **Collisions poison, not redirect.** .NET refuses any approval for an id that
   two different calls share.
4. **Abandonment has a recorded outcome.** .NET returns explicit rejections for
   unanswered approvals instead of letting them linger or authorize.
5. **Validate the whole answer set, checkpoint before consuming it.**
6. **Owner rechecked on resume.** Foundry hosting stores the user in the session
   and refuses a mismatched resume; unsafe user ids are rejected, not sanitized.
7. **Honest non-boundary labels.** Shell policy, LocalCodeAct and agent hooks
   each say they are not a security boundary and name the real one.
8. **Consent required is a typed, incomplete outcome** with the token held by
   the platform proxy.

### Defects and risks

Each item names its stack and condition. Several are documented choices.

1. **Python duplicate request id overwrites** a pending request when a caller
   supplies the id. .NET throws.
2. **Late answers after new input (Python graph)** may apply to moved-on state;
   only a warning is logged.
3. **Recorded mixed-batch allowances survive an approval-mode change in Python**;
   .NET re-checks them. Python's current function and security middleware still apply.
4. **Python checkpoint save failure is logged but non-fatal**, so a later resume
   can repeat effects since the last good checkpoint [inference].
5. **Checkpoint compatibility ignores code, prompts and tool policy**
   [inference].
6. **Host values reach MCP servers by parameter name** when they travel in
   `function_invocation_kwargs`.
7. **One CodeAct approval covers every nested host-tool call**, outside the
   guest budget, network allow-list and labels.
8. **Local shells expose host environment secrets** unless clean-env is set.
9. **Protocol stores are shared** when no .NET isolation provider is registered.
10. **Python coordination loops are unbounded by default**, and sub-agents get a
    fresh, unlimited budget.
11. **Remote A2A work is not cancelled** by a local cancel [source search;
    outcome inferred].
12. **Tool code can inject user-role input** into the running turn.
13. **Automatic memory writes** run outside an agent decision, may outlive the
    run (Cosmos) and share scope across agents of one user.

### Coverage against the pinned owner decisions

Coverage means that owner text addresses the question, including proposed ADRs
and open decisions. It does not establish acceptance, implementation or executed
qualification.

| MAF risk | Our owner record | Status |
| --- | --- | --- |
| Echo-based approval, history as authority | runtime ADR-0091 reply binding; OD-032 item 2 | covered |
| Time travel reopens a rejected request | runtime ADR-0091 restore does not recreate grants; OD-051 | covered |
| Checkpoint save failure, topology-only compatibility (4, 5) | OD-035 owned receipts and update evidence; OD-005; L-3 | covered |
| "Latest checkpoint" resume after restart | runtime ADR-0091 no `continue latest` | covered |
| Waiting time counted against budget | runtime ADR-0092 pending replies (L-8) | covered |
| No .NET superstep cap; unbounded loops, fresh sub-agent budget (10) | runtime ADR-0092; OD-033 workload bounds and no minted quota | covered |
| Environment secrets in local shells (8) | runtime ADR-0101 | covered |
| Shared protocol stores, unauthenticated identity header (9) | OD-012 fail-closed; runtime ADR-0103 | covered |
| Standing MCP approvals across server change | OD-043 catalog digest; H-8 | covered |
| Handoff context differences, omissions | OD-028 omission evidence; OD-006 (L-5) | covered |
| Memory as user-role instructions, missing delete | OD-053 (L-6, L-7); OD-029 | covered |
| Argument change after approval by non-reviewer code | OD-032 (L-2 covers reviewer edits only); runtime ADR-0102 | partial: M-1 |
| New input while a request is pending (2) | runtime ADR-0093 (proposed), ADR-0091 | partial: M-2 |
| Implicit allowance reused after tightening (3) | OD-032 L-1 section | partial: M-3 |
| Colliding request ids (1) | runtime ADR-0091; ADR-0102 | partial: M-4 |
| Host values routed by parameter name (6) | OD-043; runtime ADR-0101 covers egress placeholders | gap: M-5 |
| Bundled approval for code execution (7) | OD-032; OD-052; runtime ADR-0098 | partial: M-6 |
| Verdict ordering against history and telemetry | OD-014 and O-7 cover redaction only | partial: M-7 |
| Delegated consent missing mid-run | OD-034 (deferred); OD-012 install consent | gap: M-8 |
| Remote callee cancellation (11) | runtime communication boundaries question 9; OD-033 | partial: M-9 |
| Automatic memory extraction (13) | OD-053 per-Agent scope, sync after stop | partial: M-10 |
| Steering from tool code (12) | runtime ADR-0093 principal; OD-052 | partial: M-11 |

## Implications and limits

These are candidate questions for existing owners, not eleven implementation
requirements. Prefer the existing contract or a small qualification case; defer
a question when its profile (code execution, delegated consent, remote agents,
automatic memory) is not selected. The owners choose any contract change and its
acceptance evidence.

### Orchestrator

<a id="maf-m-1"></a>

**M-1. Changed approved canonical input needs a new decision** (OD-032;
runtime counterpart ADR-0102). An approval covers the exact canonical input it
was shown. If a hook, repair, normalization step, provider callback or template
re-evaluation changes that canonical input, use a new request identity; the
changed input never runs under the old decision. A representation change that
preserves the approved canonical input does not itself require another approval.
L-2 covers reviewer edits only.

<a id="maf-m-3"></a>

**M-3. A deferred implicit allowance is re-checked when it runs** (OD-032,
refining the L-1 section). When a batch is held for one gated action, record its
non-gated siblings per call and re-check them against current policy before
dispatch. Policy may only tighten: an action that now needs approval becomes a
recorded refusal or a new request. L-1 makes a rejection terminal; this is the
mirror case for an implicit allow.

<a id="maf-m-6"></a>

**M-6. Code execution does not pool authority** (OD-032 with OD-052; runtime
ADR-0098 for budgets). Only for a profile that offers a code-execution tool with
host-tool callbacks. Each nested call passes the same grant, label and approval
checks as a direct call; the execution budget counts host-tool time; approving a
program names its effective nested tool set and does not cover tools added
later. T-13 covers only where host-tool egress goes.

<a id="maf-m-5"></a>

**M-5. Host context uses an explicit owner-controlled binding** (OD-043 with
runtime ADR-0101). A credential, identity or tenant value reaches a tool only
through the selected tool or connection's trusted binding and current authority.
A matching parameter name in a server-declared schema never selects host-held
data. Reuse the existing catalog-change and credential-binding contracts; this
question does not prescribe a separate per-parameter grant mechanism.

<a id="maf-m-7"></a>

**M-7. A policy verdict precedes durability and egress** (OD-052 output
quarantine with OD-014). Only if a content-policy check is selected. Content the
policy denies or transforms is not written to history, memory or content-bearing
telemetry, and is not streamed, before the verdict; redaction applies to the
verdicted form. O-7 covers redaction, not ordering.

<a id="maf-m-8"></a>

**M-8. Missing delegated consent is a typed pause** (OD-034 when its deferral
lifts, with runtime ADR-0101 and ADR-0091). For a selected delegated-consent
profile, a missing grant yields a typed consent-required outcome for the
principal authorized to supply it and blocks calls that require that grant.
The existing owner decides whether the selected step is indivisible or whether
independent calls may continue; no new scheduler is implied. No token value
enters agent context.

<a id="maf-m-9"></a>

**M-9. Cancelling delegated remote work is explicit** (runtime communication
boundaries question 9, with OD-033). Cancelling a parent sends an explicit
cancel to each admitted remote callee. The callee's outcome stays unknown until
it confirms; a local timeout or cancelled HTTP call is not proof of stop.

<a id="maf-m-10"></a>

**M-10. Automatic memory extraction is a separate derived writer** (OD-053).
Only if OD-053 admits automatic extraction. It runs after the source Run's proof
of stop, writes per Agent and never per user across Agents, records source Run,
taint and access restrictions, and its output is erased with its sources. L-6
and L-7 do not cover a framework model writing memory on an Agent's behalf.

### Agent runtime

<a id="maf-m-2"></a>

**M-2. New input or a steer never answers a pending request** (ADR-0093 with
ADR-0091). Input arriving while a permission or question is pending neither
answers nor approves it. If the profile abandons the request, it records one
explicit non-granting outcome, rejected or expired, with its own receipt and
returns it to the caller. A request whose state basis has advanced is no longer
answerable.

<a id="maf-m-4"></a>

**M-4. Colliding request identities fail closed** (ADR-0091 qualification or an
ADR-0102 scenario; orchestrator mirror in OD-032). A reused provider call or
request id never overwrites a pending request. If a different action arrives
under a pending id, no decision applies to either; an identical re-surface is
idempotent. Our request identity never derives only from a provider id.

<a id="maf-m-11"></a>

**M-11. Only the bound principal steers** (ADR-0093 principal, with OD-052).
Text produced by tool code, the agent itself or a provider inside the same
operation is never admitted as steering or user input; it stays tool output
with its own provenance.

### Routing (2026-12-04)

| Gap | Current owner record |
| --- | --- |
| M-1, M-3, M-6 | [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) |
| M-5 | [OD-043](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-043-extension-lifecycle-catalog-and-hot-update.md) |
| M-7 | [OD-052](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-052-source-trust-containment.md) |
| M-8 | [OD-034](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-034-external-integration-management.md) |
| M-9 | runtime [communication boundaries](https://github.com/agent-teams-ai/agent-runtime/blob/main/docs/architecture/communication-boundaries.md), with [OD-033](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-033-ooda-convergence-and-context-activation.md) |
| M-10 | [OD-053](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-053-agent-working-memory.md) |
| M-2, M-11 | runtime [ADR-0093](https://github.com/agent-teams-ai/agent-runtime/blob/main/docs/decisions/0093-interactive-steering-into-an-active-turn.md) |
| M-1, M-4 | runtime ADR-0102 in [agent-runtime#280](https://github.com/agent-teams-ai/agent-runtime/pull/280) |

A route is a place to decide, not owner acceptance.

### Limits

- Source reading only. The Python request-id overwrite, late-answer and
  remote-cancel consequences are inferred from code paths and searches, not
  reproduced.
- Durable Task hosting lives in another repository and was not read.
- MAF is a framework. Most risks depend on how an application composes it;
  they are cited for their failure shapes, not as product defects.
- Many cited controls are proposed MAF ADRs or experimental features and may
  change.

## Sources

- [Microsoft Agent Framework at `ceb98a7a`](https://github.com/microsoft/agent-framework/tree/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317)
- [MAF decision records at `ceb98a7a`](https://github.com/microsoft/agent-framework/tree/ceb98a7ac8b24d7a6ea24df255f1cfafbf710317/docs/decisions)
- [Microsoft Agent Framework overview](https://learn.microsoft.com/en-us/agent-framework/overview/agent-framework-overview)
- [Earlier framework research](../studies/agent-runtime-framework-research.md)
- [LangGraph audit](langgraph-capability-audit-2026-12-04.md)
- [Competitor gap synthesis](competitor-gap-synthesis-2026-12-04.md)
