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

## Targeted checkpoint integrity follow-up — 2026-12-07

OSS framework only; Python and .NET in-process workflow scenarios below are separate. No Foundry/hosted qualification or change to the original audit's scores or M-1…11. Baselines: [research main 8b686ebb](https://github.com/agent-teams-ai/engineering-research/tree/8b686ebb831c659d1d4cbbe20697495cafd0e476), [MAF main 567e4d45](https://github.com/microsoft/agent-framework/tree/567e4d458b59b83ac9b19088a43a2853094c6df1), [Orchestrator main a151c6c8](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/a151c6c879777f2740d9f502328620c4a7d218b3) and [Runtime main f094a6fa](https://github.com/agent-teams-ai/agent-runtime/tree/f094a6fa1632fadc20c0ce421f6977d449968915). Existing owner records and E1/E2/E4/E5, GP-08 used; no new gap IDs. Separate author critique passes below; upstream tests inspected, not executed; no independent product reproduction/reviewer approval.

### A cached outcome must belong to its logical invocation (GP-08 / E1, E2, E5)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. **Disposition:** already covered at the owner-command boundary / prove in the selected workflow; open question for any later graph adapter. P0 before claiming correct concurrent replay; P1 before freezing durable command/result keys. Late change could require migrating persisted child identities, cache entries and result consumers.

**Evidence and diagnosis challenge.** [#8292](https://github.com/microsoft/agent-framework/issues/8292), September 11, reports Python agent-framework-core 1.18.0 with deterministic event-controlled concurrency: two branches reach the same decorated step in a different order after checkpoint replay; both complete, but their cached results are exchanged. Historical [functional implementation at 2d995049](https://github.com/microsoft/agent-framework/blob/2d995049b9b08949dd12bebb61236f9300c707c4/python/packages/core/agent_framework/_workflows/_functional.py#L331-L333) increments a per-step-name ordinal. [#8887](https://github.com/microsoft/agent-framework/pull/8887/files), head c4d4685d47647883a298f81bdc7333fa7288bc95, merged [098fca4d](https://github.com/microsoft/agent-framework/commit/098fca4dc4b72afe23c26be69ae4349b1a9b7f0b) October 2, changes that contract: versioned automatic identity includes wrapper identity, canonical arguments and occurrence; explicit replay keys cover non-interchangeable calls and opaque state; duplicate explicit keys fail. The fix explicitly rejects detected unsafe concurrent legacy cache hits; this is not proof that every possible concurrency pattern is detected. Source/test patch inspected in relevant hunks, including distinct same-named wrappers, reordered branches, intermediate checkpoint and repeated automatic identity tests; sample documents explicit keys. Automated review identified wrapper namespace and legacy-context edge cases during development; final patch includes corresponding guardrails/tests, not proof of all interleavings. Both [Python 1.26.0 source at 4f2d146b](https://github.com/microsoft/agent-framework/blob/4f2d146bda4a2068438406f394c65fda7effcff7/python/packages/core/agent_framework/_workflows/_functional.py#L1241-L1256) and [current main documentation in code](https://github.com/microsoft/agent-framework/blob/567e4d458b59b83ac9b19088a43a2853094c6df1/python/packages/core/agent_framework/_workflows/_functional.py#L1388-L1416) retain the changed mechanism; no claim about every installed version. Same arguments are not necessarily the same logical intent; repeated non-interchangeable calls need caller-owned identity. Deterministic serial replay with no order drift is counterevidence to a blanket rejection of positional IDs. This report concerns wrong cached values, not demonstrated unauthorized access or repeated external effects.

**Owner fit and necessity challenge.** [OD-005](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-005-temporal-workflow-boundary.md) keeps stable command IDs, expected revisions and durable receipts under application ownership; optional graph use remains undecided. Accepted [ADR-0119](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/decisions/0119-manual-after-turn-portable-continuation-design.md) retains original child identities in its narrower after-turn profile, not generic parallel graph admission. Prefer existing owner identities + exact receipt binding (U9/N9/C3: fits current authority, preserves result association under known identity, focused test complexity); if a graph adapter is later chosen, explicit semantic invocation keys or reject unsupported ambiguous replay (8/8/4: honest narrower compatibility, adapter contract and migration effort); order-only replay restricted to a declared deterministic serial profile (7/7/2: simple, cannot offer parallel replay). No MAF adoption, generic cache-key engine or new field required now. Compare [#65's unmerged LangGraph evidence](https://github.com/agent-teams-ai/engineering-research/blob/b83eb84d51ecf258d064314e5b9b57b622d5ef07/docs/lessons/patterns-and-failure-lessons.md#completed-child-effects-across-parent-retry-mr-1314-gp-0708-e1e2e5): the earlier issue repeats completed work; this one may return a wrong result without rerunning either child. Prerequisite: selected workflow with two independent admitted operations. Falsifier: bind two same-kind synthetic operations (including identical business arguments but distinct authorized intent IDs) to distinct expected receipts, vary delivery order on recovery, confirm each consumer gets its original receipt. Count two distinct initial effects, zero additional effects on exact replay with reversed delivery order, and zero effects on a refused same-ID changed-fingerprint command. Include serial successful control. No product implementation sizing until the actual workflow is selected.

### Restoring a checkpoint must not mutate its retained evidence (E1, E4; related to, but distinct from, existing checkpoint risk 4)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. **Disposition:** already covered for authority snapshots and owner separation; prove the selected state adapter, with historical checkpoint recovery semantics still conditional on the owner-selected profile. P0 for a supported repeatable recovery guarantee; P1 before freezing a retained checkpoint or recovery representation. Late exposure: retained state layout and ability to recover historical versions without altering them.

**Evidence and diagnosis challenge.** [#6573](https://github.com/microsoft/agent-framework/issues/6573), June 17, describes a second .NET in-memory fan-in defect after an earlier export-state repair: a checkpoint containing buffered input is mutated by the first restored run, so a second restore can wait forever for already received input. The actual six-file [#6574 patch](https://github.com/microsoft/agent-framework/pull/6574/files) at 27cd845fd15752a120a4f330d0c0496101d4c930 replaces live references on import and export; [merge 074ac68a](https://github.com/microsoft/agent-framework/commit/074ac68a6c284ec9532f118a6593d3a300ef1693) June 19. [FanInEdgeState.Snapshot](https://github.com/microsoft/agent-framework/blob/074ac68a6c284ec9532f118a6593d3a300ef1693/dotnet/src/Microsoft.Agents.AI.Workflows/Execution/FanInEdgeState.cs) copies mutable collections under the same lock as message processing. Tests in CheckpointResumeTests include repeat restore using fresh Workflow objects, three sources and subworkflow buffering under two in-process environments. Current [runner](https://github.com/microsoft/agent-framework/blob/567e4d458b59b83ac9b19088a43a2853094c6df1/dotnet/src/Microsoft.Agents.AI.Workflows/Execution/FanInEdgeRunner.cs#L97-L114) retains copy on both boundaries; first containing .NET package release not established. Upstream review approvals exist, but snapshot copies collections, not demonstrated deep immutability of arbitrary payloads, database durability or external-effect safety. A correctly serialized value store that materializes detached state is a counterexample to this live-reference aliasing mechanism; this is not the same as losing a sibling during approval pause in [unmerged #69](https://github.com/agent-teams-ai/engineering-research/blob/9c5a8beafd21ac2377f1a27af4adc72b5f8d11a8/docs/competitors/crewai-capability-audit-2026-12-04.md#a-paused-approval-must-not-erase-independent-progress-cr-1-e1-e4).

**Owner fit and necessity challenge.** OD-005 keeps authoritative feature persistence outside the scheduler. [Runtime readiness](https://github.com/agent-teams-ai/agent-runtime/blob/f094a6fa1632fadc20c0ce421f6977d449968915/docs/architecture/readiness.md#cross-cutting-authority-invariants) already requires detached immutable authority snapshots and revision/fence-checked mutations. Retain owner-local committed records and detached views (U9/N9/C3: narrow fit, avoids aliasing if actual snapshot boundary is correct, scoped proof); serialized typed value round-trip where a durable codec already exists (8/9/4: isolates references, adds serialization/compatibility cost); a deliberately single-use snapshot handle only if explicitly supported and stale uses refuse (6/7/2: reduced semantics, cannot replace durable recovery). No universal checkpoint store, cloning library or new graph requirement. Prerequisite: the actual supported state/receipt restore path, including any in-memory adapter. Smallest falsifier: capture an accepted partial-progress record, load a detached copy, settle the remaining input, then re-read original revision and restore it in a disposable read-only/model-free control; original contribution is unchanged and available, current state cannot be rolled back or old effects redispatched. For a profile that does not offer historical branching, a stale mutation must refuse while retained evidence stays intact; no requirement for product forks. Include a successful current-revision settlement and restart on the actual selected durable adapter. Exact production/test LOC unknown before selecting the relevant owner fixture.

**Contributor cross-check and residual scope.** Actual [Orchestrator #159 at 2935ddea](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/2935ddeaf8d769cf327390aeaad0c939cc455d2a) three-file patch reviewed: the disposable child publishes B and self-SIGKILLs after commit; parent reads the attempt row, disables, restarts PostgreSQL, checks original receipt and changed-payload refusal, then removes and restarts again. Useful evidence design for immutable receipt/current authority separation. It neither tests concurrent logical result pairing nor historical snapshot aliasing; it is not a production Host or workflow qualification. No accepted product decision changed. No new implementation or test execution claimed. Other screened candidates (OpenHands Cloud #18941, Letta #3088/#3090, MAF #7863/#8522/#5621) remain discovery, lower-priority or overlap checks rather than additional findings.

## Python 1.27.0 release provenance follow-up — 2026-12-09

**Existing M-6/M-7, OD-032 and OD-052; source/release observation only.** [Python 1.26.0](https://github.com/microsoft/agent-framework/tree/4f2d146bda4a2068438406f394c65fda7effcff7) → [Python 1.27.0](https://github.com/microsoft/agent-framework/tree/5aac71c017b46647006afc475825accb54694523), [released December 8](https://github.com/microsoft/agent-framework/releases/tag/python-1.27.0). The merged [upstream PR #9879](https://github.com/microsoft/agent-framework/pull/9879/files) (merge [3ed5159](https://github.com/microsoft/agent-framework/commit/3ed51591a9646c47822003546e7d618495e74a27)) includes operation-scoped MCP result security metadata capture and final result adaptation. The older tagged [MCP module](https://github.com/microsoft/agent-framework/blob/4f2d146bda4a2068438406f394c65fda7effcff7/python/packages/core/agent_framework/_mcp.py), blob `41e37a0d9ffb42aff1ba85206844829b1b828bea`, lacks the new result-security metadata key. At the [new release](https://github.com/microsoft/agent-framework/blob/5aac71c017b46647006afc475825accb54694523/python/packages/core/agent_framework/_mcp.py#L415-L440) the blob is `3afb192880e714b6448c55167b7743e08e21fcee`, identical to this dossier's December 3 main pin. This establishes released source for that scoped observation, not a newly discovered mechanism relative to the audited main.

The release contains [focused test definitions](https://github.com/microsoft/agent-framework/blob/5aac71c017b46647006afc475825accb54694523/python/packages/core/tests/core/test_mcp.py#L2083-L2400) for preservation of IFC labels through parsing, failures and prompt handling, and a [restriction-only session restore test](https://github.com/microsoft/agent-framework/blob/5aac71c017b46647006afc475825accb54694523/python/packages/core/tests/core/test_mcp.py#L2886-L2984). Test source inspected for these scenarios, not executed. Preserve the positive integration evidence and the limit: the [Hyperlight README](https://github.com/microsoft/agent-framework/blob/5aac71c017b46647006afc475825accb54694523/python/packages/hyperlight/README.md#fides-compatibility) has identical blob `a0401c2386b1734146d3a2e6c78673c6ceef92aa` at the December 3 main and new release pins. It explicitly excludes granular nested CodeAct enforcement; an outer label does not protect prior nested effects. No whole-framework, .NET, hosted, installed-package, end-to-end enforcement or fleet qualification is established.

Applicability is unchanged: existing [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e53033ba354cb7d312a15e2d409695b46f641e01/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) and [OD-052](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e53033ba354cb7d312a15e2d409695b46f641e01/docs/open-decisions/OD-052-source-trust-containment.md) remain open at the December 9 owner pin. No product authority change, additional requirement, score change or recommendation adoption follows from this release provenance correction.
