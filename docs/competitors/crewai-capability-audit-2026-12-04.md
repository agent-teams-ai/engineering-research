---
id: research.competitors.crewai-2026-12-04
type: research
status: active
owner: research/maintainers
summary: Pinned CrewAI flow, human-feedback, tool-hook, A2A, consent, delegation and memory source observations; conditional risks, owner coverage and candidate refinements.
related:
  - research.competitors.gap-synthesis-2026-12-04
  - research.competitors.microsoft-agent-framework-2026-12-04
---

# CrewAI product-capability source audit — 2026-12-04

**Automated AI-assisted research — advisory proposal for critical human/owner
review; not an accepted ADR, proven product defect, implementation authorization
or qualification claim.**

## Scope and status

Subject: [CrewAI](https://github.com/crewAIInc/crewAI), read from source at main
[`048ed2d5`](https://github.com/crewAIInc/crewAI/tree/048ed2d563ef4f70936c07bb06e341d17e9cbc1b)
(2026-12-04). The latest release tag at that point was 1.15.49 (`dcd5f3c9`); it
was not diffed against main. Areas read:

| Area | Paths under `lib/` |
| --- | --- |
| Flows, human feedback, pending reviews, checkpoints | `crewai/flow`, `crewai/state`, `crewai/experimental` |
| Task execution control | `crewai/task.py`, `crewai/agent`, `crewai/utilities` |
| Tool and model hooks, tool cache | `crewai/hooks`, `crewai/agents/cache` |
| MCP, A2A, skills | `crewai/mcp`, `crewai/a2a`, `crewai/skills` |
| Credentials, telemetry and trace consent | `crewai-core`, `crewai/telemetry`, `crewai/events/listeners/tracing`, `cli` |
| Crews, delegation, planning | `crewai/crew.py`, `crewai/tools/agent_tools`, `crewai/utilities/planning_handler.py` |
| Memory, knowledge, context window | `crewai/memory`, `crewai/knowledge`, `crewai/rag`, `crewai/llms/context_window.py` |

CrewAI is a Python library and CLI. At this pinned snapshot, A2A delegation is
an optional `crewai[a2a]` extra, and `uv.lock` resolves `a2a-sdk` 0.3.26. CR-2
therefore applies only when that extra and a remote-agent profile are selected.
Its hosted platform (AMP), review queue,
OAuth proxy, trace collector and deployed A2A server are not in this repository,
so any check they add was not auditable. The experimental job, turn and reply
modules declare themselves opt-in and unstable. Each risk below is a failure
shape under a stated composition, not a claim about every CrewAI deployment.

Owner snapshots: [orchestrator `b3fdfd62`](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/b3fdfd62492e8b0256dcdbc2a110dffbaf2281fb)
and [runtime `8725ff0e`](https://github.com/agent-teams-ai/agent-runtime/tree/8725ff0e427540a754d9f77d8e38db65552b5de5).
Gaps already routed by the [gap synthesis](competitor-gap-synthesis-2026-12-04.md),
the [LangGraph audit](langgraph-capability-audit-2026-12-04.md) (L-1 to L-8)
and the [Microsoft Agent Framework audit](microsoft-agent-framework-capability-audit-2026-12-04.md)
(M-1 to M-11) are not raised again. Source was read statically; nothing was
built, run, installed or contacted. Source observations and inferred
consequences have different evidence strength.

## Evidence and counterevidence

### Flows, human feedback and pending reviews

- **An empty reply selects an outcome.** A `@human_feedback` review maps an
  empty answer to `default_outcome`, or else to the first `emit` option
  ([runtime](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/flow/runtime/__init__.py#L3795-L3800)), while the console tells
  the reviewer "Press Enter to skip"
  ([runtime](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/flow/runtime/__init__.py#L3899-L3904)). The module's own example
  lists `approved` first with no default
  ([human_feedback.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/flow/human_feedback.py#L18-L26)), and the documented
  revision loop sets `default_outcome="approved"`
  ([docs](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/docs/v1.15.49/en/learn/human-feedback-in-flows.mdx#L327-L332)).
- **Free text is classified by a model with no abstain option.** Text that is
  not an exact option goes to a model told to "Respond with ONLY one of the
  exact outcome values" ([en.json](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/translations/en.json#L37)). If structured
  output fails, a fallback picks the longest outcome contained in the reply
  ([human_feedback.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/flow/human_feedback.py#L88-L111)), so "Not approved."
  can match `approved` [inference].
- **CrewAI's own tool approval fails closed.** The conversational agent's
  approval step uses `default_outcome="reject"` and approves only the exact
  text `approve`; other text "declines, keeping the user's words", without a
  model ([conversation.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/agent/conversation.py#L532-L558)). It refuses a
  new turn while an approval is pending
  ([conversation.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/agent/conversation.py#L400-L410)) and tells the resumed
  run which calls already ran ([agent_state.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/tools/agent_state.py#L143-L180)).
- **Pending reviews are keyed by flow.** SQLite keeps one `pending_feedback`
  row per `flow_uuid`, written with `INSERT OR REPLACE`
  ([sqlite.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/flow/persistence/sqlite.py#L129-L139)). Loading makes no claim
  and clearing deletes by flow id ([sqlite.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/flow/persistence/sqlite.py#L345-L387)).
  A duplicate resume can therefore run downstream steps twice [inference].
- **Racing listeners swallow failures, including a pause.** The losing racers
  are cancelled, and a racer that raises is logged and skipped
  ([runtime](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/flow/runtime/__init__.py#L1253-L1267)).

### Task execution and checkpoints

- **Retries re-run tools.** A failed guardrail re-runs the agent with its
  tools up to three times, passing only the error and the rejected text
  ([task.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/task.py#L1586-L1601)). Agent error retries are counted over the
  agent's lifetime ([core.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/agent/core.py#L1036-L1073)).
- **A timeout does not prove the in-flight worker stopped.** On
  `max_execution_time` the call raises a timeout, cancels the future and shuts
  down the executor without waiting
  ([core.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/agent/core.py#L1233-L1252)); a worker already running may continue
  [inference]. Running out of `max_iter` returns an ordinary final answer
  ([agent_utils.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/utilities/agent_utils.py#L388-L442)).
- **A failed checkpoint write is only logged**
  ([checkpoint_listener.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/state/checkpoint_listener.py#L241-L244)).
- **Fenced background jobs (experimental).** Worker updates are fenced by job,
  revision, attempt and sequence, and a dependent stage waits for the parent's
  acceptance ([flow_jobs.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/experimental/flow_jobs.py#L111-L220)). An
  interrupt fences output but "never cancel[s] a job or abort[s] a provider"
  ([flow_turns.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/experimental/flow_turns.py#L173-L209)).

### Tool hooks, MCP and A2A

- **Hooks fail open.** "`HookAborted` propagates by design. Any other exception
  raised by a hook is swallowed (fail-open)"
  ([dispatch.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/hooks/dispatch.py#L21-L23),
  [dispatch.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/hooks/dispatch.py#L265-L292)). The documented approval hook
  reads a bare `input()` ([tool_hooks.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/hooks/tool_hooks.py#L100-L128)), so
  a headless run raises `EOFError`, the error is swallowed and the tool runs
  [inference]. A guard keyed by tool name misses MCP tools, which are renamed
  `<server>_<tool>` ([mcp_native_tool.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/tools/mcp_native_tool.py#L48)).
- **MCP stdio servers start with a minimal environment** plus explicit `env=`,
  with a policy hook to strip credentials
  ([stdio.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/mcp/transports/stdio.py#L13-L20),
  [stdio.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/mcp/transports/stdio.py#L86-L96)).
- **The peer's agent card supplies the destination.** CrewAI's transport
  negotiation selects a URL from the card's `url` or `additional_interfaces`
  ([transport.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/a2a/utils/transport.py#L160-L190)). The local
  `effective_url` receives that selection but is not subsequently consumed
  ([delegation.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/a2a/utils/delegation.py#L433-L449)); CrewAI instead calls
  `factory.create(agent_card)`
  ([delegation.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/a2a/utils/delegation.py#L964-L965)).
  The locked optional A2A SDK 0.3.26 selects its transport URL directly from
  `card.url` or `card.additional_interfaces`
  ([client_factory.py](https://github.com/a2aproject/a2a-python/blob/ead75f95b852810f1837248b9e9ffc5092c2d463/src/a2a/client/client_factory.py#L207-L229)).
  CrewAI constructs that client with an `httpx.AsyncClient` carrying headers
  prepared from the configured auth scheme
  ([delegation.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/a2a/utils/delegation.py#L927-L934));
  `validate_auth_against_agent_card` checks the card's declared auth scheme,
  not whether its destination belongs to an admitted origin
  ([auth/utils.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/a2a/auth/utils.py#L149-L184)). Each turn
  includes task input files and conversation history
  ([delegation.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/a2a/utils/delegation.py#L552-L566)). A card-signature
  verifier exists ([agent_card_signing.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/a2a/utils/agent_card_signing.py#L139-L190))
  but no call site for it was found in this CrewAI source snapshot; the
  delegation path passes the card to the A2A client factory without invoking
  this verifier.

### Credentials, telemetry and consent

- **Transport pinned before untrusted configuration.** Proxy and CA variables
  are frozen at first import because "a project's .env, loaded later … must not
  choose where the login travels" ([plus_api.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai-core/src/crewai_core/plus_api.py#L168-L187)). The
  base URL itself still comes from `CREWAI_PLUS_URL`
  ([plus_api.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai-core/src/crewai_core/plus_api.py#L283-L295)); the origin check applies only to
  runs that `crewai eval` started ([execution.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/execution.py#L124-L139)).
  Our local-host rule already covers this shape.
- **Execution-bound trace grant.** The login is exchanged for a short-lived
  grant bound to one execution; a refused credential never falls back to an
  anonymous upload ([grants.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/telemetry/tracing/grants.py#L194-L276),
  [execution.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/execution.py#L204-L212)).
- **A detected coding agent can be instructed to record persistent disclosure consent.** With no terminal,
  CrewAI prints `run crewai traces enable` to a detected coding agent; the
  comment says "the agent running the command is what records the yes"
  ([tracing utils](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/events/listeners/tracing/utils.py#L574-L576),
  [tracing utils](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/events/listeners/tracing/utils.py#L598-L633)). The command
  stores `trace_consent: True` for all future runs
  ([cli.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/cli/src/crewai_cli/cli.py#L1465-L1485)). Full traces carry "every agent decision,
  tool call and LLM call" ([tracing utils](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/events/listeners/tracing/utils.py#L569-L573)).
- **Anonymous telemetry is on by default** and carries agent roles, tool names
  and fingerprint metadata ([telemetry.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/telemetry/telemetry.py#L294-L305),
  [telemetry.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/telemetry/telemetry.py#L414-L470)).

### Crews, delegation and planning

- **Coworkers are addressed by role string.** The delegation tool matches the
  casefolded role and silently takes the first match
  ([base_agent_tools.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/tools/agent_tools/base_agent_tools.py#L72-L110)).
  "Ask question" runs the same full task with the coworker's tools as
  "Delegate work" ([ask_question_tool.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/tools/agent_tools/ask_question_tool.py#L8-L28)).
- **Context is unattributed.** Earlier task outputs are joined as raw text with
  no source ([formatter.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/utilities/formatter.py#L13-L45)). Summarization
  replaces every non-system message, including the task, with one user-role
  summary ([context_window.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/llms/context_window.py#L299-L328)).
- **Auxiliary model calls fall back to built-in defaults.** The planner uses
  `"gpt-6-luna"` when no planning model is set
  ([planning_handler.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/utilities/planning_handler.py#L46-L56)) and receives
  agent knowledge content ([planning_handler.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/utilities/planning_handler.py#L121-L164)).
  Memory defaults to the same model and an OpenAI embedder, or the first
  agent's model ([unified_memory.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/memory/unified_memory.py#L52-L55),
  [crew.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/crew.py#L670-L716)).

### Memory and knowledge

- **Consolidation lets the model delete any record.** The consolidation model
  returns `keep`, `update` or `delete` per record id
  ([analyze.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/memory/analyze.py#L103-L135)); a delete is applied for any id
  it names, with no check against the candidates
  ([encoding_flow.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/memory/encoding_flow.py#L405-L421),
  [encoding_flow.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/memory/encoding_flow.py#L466-L471)). An update rebuilds
  the record without `source` and `private`
  ([encoding_flow.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/memory/encoding_flow.py#L473-L490)), so a private
  record becomes public [inference]. Candidates are searched without a privacy
  filter ([encoding_flow.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/memory/encoding_flow.py#L155-L185)).
- **Owner boundaries are string prefixes and model hints.** Scope filters use
  a prefix with no segment separator
  ([lancedb_storage.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/memory/storage/lancedb_storage.py#L55-L63)). Deep recall uses scopes the
  model suggests as given
  ([recall_flow.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/memory/recall_flow.py#L251-L270)). `Memory.forget` passes its
  effective root scope and optional record IDs
  ([unified_memory.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/memory/unified_memory.py#L828-L860)), but the storage ID fast path
  deletes by ID without applying scope or age filters
  ([lancedb_storage.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/memory/storage/lancedb_storage.py#L433-L447)). For scoped
  `forget` without IDs, the predicate adds `scope LIKE prefix OR scope = '/'`
  and then appends age as `AND`; the prefix branch therefore bypasses the age
  filter under normal SQL precedence, and root-scope entries are included
  [inference]
  ([lancedb_storage.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/memory/storage/lancedb_storage.py#L469-L484)). A crew memory reset calls
  `Memory.reset_all()`, which ignores `root_scope` and resets the entire backing
  table ([unified_memory.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/memory/unified_memory.py#L1044-L1048),
  [crew.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/crew.py#L2528-L2550),
  [lancedb_storage.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/memory/storage/lancedb_storage.py#L649-L655)).
- **Rejected work becomes memory.** The automatic save runs inside the
  executor before task guardrails ([agent_executor.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/agents/agent_executor.py#L3215),
  [base_agent_executor.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/agents/agent_builder/base_agent_executor.py#L31-L69)),
  and each guardrail retry re-executes the task
  ([task.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/task.py#L1586-L1599)) and saves again [inference].
- **Counterevidence.** Private records are hidden from other sources in both
  recall paths, with an explicit guard against `None == None`
  ([unified_memory.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/memory/unified_memory.py#L751-L761),
  [recall_flow.py](https://github.com/crewAIInc/crewAI/blob/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/lib/crewai/src/crewai/memory/recall_flow.py#L109-L118)).

### Strengths worth studying

1. **Exact-token approval with default reject**, no model interpretation, and
   the executed call taken from the saved review.
2. **Resume carries executed effects.** The run after an approval is told which
   calls already ran.
3. **Fenced, acknowledged background publication** by job, revision, attempt
   and sequence.
4. **Generated, delivered and accepted are separate facts**, and an interrupt
   does not claim the provider stopped.
5. **Proxy and CA settings pinned before project configuration loads**, and
   execution-bound trace grants that project files cannot forge.
6. **Credential-for-grant exchange** for trace upload, with no anonymous
   fallback.
7. **Minimal MCP child environment** and a deprecated code interpreter that
   grants nothing.

### Defects and risks

Each item depends on how an application composes CrewAI.

1. **Generic reviews fail open**: an empty reply, a default option or a forced
   model classification records an outcome.
2. **Pending reviews keyed by flow**: duplicate resumes repeat downstream steps
   and can clear the next review [inference].
3. **Hooks fail open**, including the documented headless approval [inference].
4. **Peer-selected A2A destination** for the bearer token, files and history.
5. **A coding agent can be prompted to run a command that persists disclosure
   consent** for future runs.
6. **Timeout is not a stop; iteration exhaustion returns a forced final answer.**
7. **Role-string addressing** for delegation, resume and knowledge.
8. **Silent default providers** for planning, memory extraction and embeddings.
9. **Model-directed deletion and de-privatisation** in memory consolidation.
10. **Prefix and model-suggested memory scopes**, and resets that overreach.
11. **Rejected outputs stored as memory.**

### Coverage against the pinned owner decisions

Coverage means that owner text addresses the question, including proposed ADRs
and open decisions. It does not establish acceptance, implementation or executed
qualification.

| CrewAI risk | Our owner record | Status |
| --- | --- | --- |
| Duplicate or stale resume of a pending request (2) | runtime ADR-0091 late and conflicting replies; OD-032 concurrent approval; M-4 | covered |
| New turn while a review is pending | runtime ADR-0093 pending requests and new input (M-2) | covered |
| Hook error or headless prompt allows the call (3) | OD-012 fail-closed classification; runtime ADR-0102 | covered |
| Guard keyed by tool name; MCP and skill identity | OD-043 tool identity, source and digest | covered |
| Retry repeats effects; timeout is not stop (6) | OD-032 successor attempts; runtime ADR-0006, ADR-0092 | covered |
| Checkpoint write failure, racing and partial pause | OD-035 durable engine; OD-005 | covered |
| Project files choose the platform origin | orchestrator local-host lifecycle; runtime ADR-0101 | covered |
| Pre-verdict tool events in telemetry | OD-052 (M-7) | covered |
| Default-on telemetry with free text | OD-014 attribute allowlists; orchestrator ADR-0120 | covered |
| Role-string addressing; ask runs a task (7) | orchestrator ADR-0101 participant identity; OD-047 | covered |
| Unattributed context; user-role summaries | OD-028 provenance; L-6 | covered |
| Unbounded delegation fan-out | OD-033 no minted quota | covered |
| Empty, default or classified reply as a grant (1) | OD-032 lists outcome kinds only; runtime ADR-0102 covers provider options | gap: CR-1 |
| Peer card selects destination and payload (4) | runtime communication boundaries question 9 (identities, cancel) | gap: CR-2 |
| Agent-recorded disclosure consent (5) | OD-012 human-only list; OD-014 export policy | gap: CR-3 |
| Default providers for derived model calls (8) | OD-028 optional narrative (resolved); OD-052 egress; orchestrator ADR-0115 | gap: CR-4 |
| Consolidation edits other entries (9) | OD-053 new writes and M-10 extraction | gap: CR-5 |
| Store-level owner boundary for recall, ID-based delete and reset (10) | OD-053 per-Agent scope, retrieval recheck | partial: CR-6 |
| Rejected outputs extracted as memory (11) | OD-053 M-10 extraction; orchestrator ADR-0072 | partial: CR-7 |

## Implications and limits

These are candidate questions for existing owners, not seven implementation
requirements. Prefer the existing contract or a small qualification case; defer
a question when its profile (remote agents, model-assisted memory, trace export)
is not selected. The owners choose any contract change and its acceptance
evidence.

### Orchestrator

<a id="crewai-cr-1"></a>

**CR-1. A grant is an explicit choice** (OD-032, with the OD-026 push-channel
case). Only an explicit, enumerated choice by an eligible decider records a
grant. An empty reply, a timeout, a default option or text that does not match
exactly records no grant: the request stays pending under its expiry, records a
non-granting outcome, or asks again. A model may suggest how to read free text,
but the decider confirms the choice before it counts; the text is kept as the
decider's comment. Runtime ADR-0102 covers provider option labels, not a
person's reply.

<a id="crewai-cr-3"></a>

**CR-3. A process cannot supply its own missing disclosure authority** (OD-012,
with OD-014). Creating or widening a persistent policy for content-bearing data
follows the existing owner's governance classification. Human-only changes need
the selected human-presence proof; a CLI command or agent-reachable token is not
that proof. Independently granted, bounded machine policy administration remains
available within its approved destinations, data classes and scope. A change
outside that authority needs the eligible owner's approval before activation;
recording consent cannot create the missing grant. A single Run approved for
export does not authorize later Runs.

<a id="crewai-cr-4"></a>

**CR-4. Derived model calls name their provider binding** (OD-052; OD-028
is resolved by ADR-0073 and supplies the optional context-summary case.
Provider-specific compaction mechanics remain owned by Agent Runtime under
ADR-0073).
Summary narratives, memory extraction and consolidation, retrieval query
rewrites, plans and embeddings requested by a product context resolve an
explicit provider binding authorized for that call by the existing provider or
authority owner, plus its credential generation where credentialed, and pass
the same egress and source-restriction checks as the content they carry. A
deployment may explicitly select a default binding; it is not an implicit
fallback. An unavailable or expired binding is a typed refusal, never a silent
switch to a built-in or another participant's provider. This does not transfer
provider, credential or runtime ownership to Orchestrator.

<a id="crewai-cr-5"></a>

**CR-5. Memory consolidation edits existing entries** (OD-053). Only if OD-053
admits model-assisted consolidation. Merging, rewriting or deleting an existing
entry is a write to that entry under its owner, with its expected revision and
provenance. Candidates are limited to entries the writing Run may read. A
merged entry keeps all its sources and the most restrictive access and
retention of its inputs. A model-named id outside the candidates is refused,
and deletion stays under OD-029.

<a id="crewai-cr-6"></a>

**CR-6. The store enforces the memory owner boundary** (OD-053 acceptance, with
OD-029). A qualification case: model-proposed scopes and record IDs are hints,
never authority. Every recall, update and delete is checked at the store
boundary against a stable owner identity; hierarchical scopes use
segment-aware containment rather than raw string-prefix. An ID-based delete
rechecks each ID against that boundary. Scoped deletion applies all requested
predicates conjunctively and does not include root-scope entries implicitly.
Resetting one Agent's memory and derived indexes leaves every other Agent's
entries intact. Retention and erasure policy remains under OD-029.

<a id="crewai-cr-7"></a>

**CR-7. Extraction knows whether its source was accepted** (OD-053, with
orchestrator ADR-0072). Only if automatic extraction is admitted. Extraction
reads outputs that completion evaluation did not reject, or labels rejected
attempts so they are never recalled as fact. A later rejection or supersession
of the source follows the L-7 source-revision path.

### Agent runtime

<a id="crewai-cr-2"></a>

**CR-2. A remote peer's self-description never moves authority or data**
(runtime communication boundaries question 9; OD-034 when an A2A connector is
admitted). The destination of a delegated remote call belongs to the admitted
connection: its configured origin or an allowlist recorded at admission. An
agent card's URLs, discovery documents and redirects cannot send our credential
or content elsewhere; a different origin is refused or held for re-admission. A
declared card signature is verified against the admitted key before any field
is used. Each turn sends only the explicit, classified payload of that
delegation; attachments are not included by default. M-9 covers cancellation
only.

### Routing (2026-12-04)

| Gap | Current owner record |
| --- | --- |
| CR-1 | [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) |
| CR-2 | runtime [communication boundaries](https://github.com/agent-teams-ai/agent-runtime/blob/main/docs/architecture/communication-boundaries.md) |
| CR-3 | [OD-012](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-012-identity-authorization-tenant-isolation.md), with [OD-014](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-014-observability-and-opentelemetry.md) |
| CR-4 | [OD-052](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-052-source-trust-containment.md) |
| CR-5, CR-6, CR-7 | [OD-053](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-053-agent-working-memory.md) |

A route is a place to decide, not owner acceptance.

### Limits

- Source reading only. The headless approval bypass, duplicate resume, A2A
  redirect, consolidation de-privatisation, and memory-delete predicate/ID-scope
  consequences are static code-path deductions, not reproduced.
- The hosted platform, its review queue, OAuth proxy, trace collector and
  deployed A2A server are not in the repository and may add checks.
- Experimental job, turn and reply modules may change.
- CrewAI is a framework. Most risks depend on application composition; they
  are cited for their failure shapes, not as product defects.

## Sources

- [CrewAI at `048ed2d5`](https://github.com/crewAIInc/crewAI/tree/048ed2d563ef4f70936c07bb06e341d17e9cbc1b)
- [CrewAI documentation at `048ed2d5`](https://github.com/crewAIInc/crewAI/tree/048ed2d563ef4f70936c07bb06e341d17e9cbc1b/docs)
- [A2A Python SDK 0.3.26 client factory](https://github.com/a2aproject/a2a-python/blob/ead75f95b852810f1837248b9e9ffc5092c2d463/src/a2a/client/client_factory.py#L207-L229) (the version resolved by CrewAI's `uv.lock`)
- [Microsoft Agent Framework audit](microsoft-agent-framework-capability-audit-2026-12-04.md)
- [LangGraph audit](langgraph-capability-audit-2026-12-04.md)
- [Competitor gap synthesis](competitor-gap-synthesis-2026-12-04.md)


## Targeted recovery follow-up — 2026-12-07

Same OSS Python framework scope; no AMP/Factory claim or change to the December 4 audit, CR-1…7 or historical scores. Current source inspected at [4a8b2e56](https://github.com/crewAIInc/crewAI/tree/4a8b2e56c9d81348f1cfc2eea899eb3e6c079946); owner baselines are [Orchestrator a151c6c8](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/a151c6c879777f2740d9f502328620c4a7d218b3) and [Runtime f094a6fa](https://github.com/agent-teams-ai/agent-runtime/tree/f094a6fa1632fadc20c0ce421f6977d449968915). These three distinct failure shapes concern restoring coordination, restoring a typed result, and reconnecting a technical transport; none implies the other. Reported experiments and inspected regression patches below were not executed independently. All cited fix PRs were open/unmerged at review; no later release qualification inferred.

### A paused approval must not erase independent progress (CR-1 / E1, E4)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. **Disposition:** existing owner separation / prove a profile-conditional witness. P0 if the selected coordination profile promises durable independent branch progress; late exposure is persisted branch/join identities and cancellation semantics, not a new generic graph engine.

**Evidence and diagnosis challenge.** [#8439](https://github.com/crewAIInc/crewAI/issues/8439) reports that one feedback pause loses a parallel enrichment and its AND join on 1.15.28; November 20 comment reports the same on 1.15.44 and main 56c26a7. A non-pausing feedback provider is the reported control. The inspected current [runtime gather and feedback save](https://github.com/crewAIInc/crewAI/blob/4a8b2e56c9d81348f1cfc2eea899eb3e6c079946/lib/crewai/src/crewai/flow/runtime/__init__.py#L2475-L2527), [listener dispatch](https://github.com/crewAIInc/crewAI/blob/4a8b2e56c9d81348f1cfc2eea899eb3e6c079946/lib/crewai/src/crewai/flow/runtime/__init__.py#L3315-L3325) and [pending restore](https://github.com/crewAIInc/crewAI/blob/4a8b2e56c9d81348f1cfc2eea899eb3e6c079946/lib/crewai/src/crewai/flow/runtime/__init__.py#L1317-L1339) corroborate the mechanism: gather may raise while a sibling is unfinished; save captures state, restore does not restore listener conditions. The open [#8454 three-file patch](https://github.com/crewAIInc/crewAI/pull/8454/files) at exact [head 6a7c2702](https://github.com/crewAIInc/crewAI/tree/6a7c270229abe99c60d12ba0bd76a2e7086d1987) adds a drain of already-started sibling coroutines on feedback pause and captures/restores pending conditions and fired OR listeners; the returned test patch includes SQLite sync/async AND/OR and sibling-error checks. The PR description claims broader multi-pause and cancellation handling than the retrieved patch demonstrates; those claims remain unverified. Draining a long-running sibling may itself delay pause; neither a green narrow regression nor a saved join proves durable multi-worker recovery. No maintainer acceptance established.

**Owner fit and necessity challenge.** [OD-005](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-005-temporal-workflow-boundary.md) keeps application state authoritative and Temporal as scheduling adapter; [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) separates approval from feature progress. Existing independent owner processes with retained receipts, no new architecture (U9/N9/C3: direct owner fit, explicit recovery, narrow tests) versus serializing all sibling work until approval (U5/N7/C2: simple but sacrifices promised independence) versus bounded drain at a documented method boundary (U7/N7/C4: can suit a local graph, adds blocking/partial-state semantics). Prefer first if parallel progress is admitted; serialization is legitimate for an explicitly serial profile. No universal join schema or new approval mechanism. Prerequisite: owner chooses actual parallel work/approval profile. Falsifier: A waits for approval, B independently commits result, process restarts, approval arrives; B remains attributable and is not repeated; the admitted dependent operation starts once logically only after both prerequisites, including duplicate approval delivery. Successful serial control; do not require an unsupported generic graph. No implementation estimate: actual workflow/parallel boundary is open.

### A restored result retains its declared semantic contract (E1, E5; existing CR-1 only for the feedback example)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. **Disposition:** already covered at published-contract ownership / prove selected codec. P1 before freezing durable result schema; P0 if lost decoding can turn an approval into an incorrect effect. Late exposure: persisted payload compatibility and consumer decoders.

**Evidence and diagnosis challenge.** [#8974](https://github.com/crewAIInc/crewAI/issues/8974) reports that a Pydantic result and a HumanFeedbackResult become dictionaries on JSON checkpoint recovery (1.15.28/1.15.34); the issue comments report main 435262c reproduction. Current [checkpoint restore](https://github.com/crewAIInc/crewAI/blob/4a8b2e56c9d81348f1cfc2eea899eb3e6c079946/lib/crewai/src/crewai/flow/runtime/__init__.py#L744-L762) and [checkpoint field sync](https://github.com/crewAIInc/crewAI/blob/4a8b2e56c9d81348f1cfc2eea899eb3e6c079946/lib/crewai/src/crewai/state/runtime.py#L59-L79) preserve entries but do not reconstruct those types. Inspected open [#9736 patch](https://github.com/crewAIInc/crewAI/pull/9736/files), exact [head cf42ee4e](https://github.com/crewAIInc/crewAI/tree/cf42ee4e4606a91f6ac04fb44c1eac94fd6b12c9): serializer adds type metadata for structured outputs; restore resolves declared types, has a special feedback type and an explicit trusted-deserialization opt-in, then validates. Three-file patch includes two checkpoint recovery tests and one untrusted-type test. The actual pending-save path still needs evidence of metadata capture, not merely calling the same decoder on pending restore. Fallback to a dictionary on unsupported or invalid data is not proof of typed consumer compatibility; no old-version migration or real external effect test established. Explicitly JSON-native consumers need no reconstruction: this is a typed contract issue, not evidence that every JSON persistence path is broken.

**Owner fit and necessity challenge.** [Runtime communication boundaries](https://github.com/agent-teams-ai/agent-runtime/blob/f094a6fa1632fadc20c0ce421f6977d449968915/docs/architecture/communication-boundaries.md) already require schema, identity, recovery and version negotiation at published boundaries; OD-005 retains feature-owned authoritative state. Prefer existing explicit typed owner codecs and validation of admitted versions, no new registry (U9/N9/C3: predictable interpretation with narrow compatibility fixtures); raw JSON with explicit JSON-only contract (U8/N8/C2: legitimate for opaque data, not if typed consumer promise exists); arbitrary runtime class-name reconstruction as a product protocol (U3/N4/C7: couples persistence to implementation names and trust). Falsifier: write a result under supported version A, restore with selected compatible reader B and compare semantic result, identity and approval disposition to uninterrupted control; unknown required version refuses continuation before effect, rather than silently coercing it. Prerequisite: actual feature schema and supported compatibility window. No implementation estimate before the chosen codec is known; no demand for a framework-wide serialization engine.

### Reconnecting a tool transport is not authorization to replay the effect (E2, E3; CR-2 boundary context)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. **Disposition:** existing runtime/semantic-owner split / prove admitted MCP adapter behavior. P0 before claiming safe automatic recovery of effectful tool calls; P1 for recovering future read-only calls. Late exposure is durable operation identity, adapter outcome classification and session lifecycle.

**Evidence and diagnosis challenge.** [#10208](https://github.com/crewAIInc/crewAI/issues/10208), December 3, reports 1.15.48 long-lived Streamable HTTP client retaining a dead session after server restart, with subsequent calls failing until client process restart. Discussion includes an unrelated model retry explanation; current [client retry loop](https://github.com/crewAIInc/crewAI/blob/4a8b2e56c9d81348f1cfc2eea899eb3e6c079946/lib/crewai/src/crewai/mcp/client.py#L706-L753) retries generic failures without replacing the session, supporting the client-level explanation. Inspected [#10209 patch](https://github.com/crewAIInc/crewAI/pull/10209/files), exact [head b69eba06](https://github.com/crewAIInc/crewAI/tree/b69eba06e0ecd0cd80be6b44ea3a81d769bc7d97): special-cases the SDK session-loss error, tears down and reconnects, then retries once; moves tool-schema retrieval before invocation to avoid confusing a later list failure with a rejected tool request. Tests include fake session replacement, second failure, unrelated tool error, and actual SDK in-memory request ordering; author reports a server-restart experiment, not ours. The author notes per-call native clients, stdio and cross-task teardown as separate limitations and private SDK schema-cache dependency. The patch's claim of known-not-executed requires evidence that the specific request was rejected before invocation under the selected server/transport contract, not just an exception string, timeout, successful reconnection, or an SDK post-processing error. No claim of complete fix across transports or arbitrary servers.

**Owner fit and necessity challenge.** The accepted Runtime communication boundary distinguishes provider connection/session/operation identity and unknown outcomes; OD-032 requires target-specific safe retry. Preserve existing ownership and separately reconnect for future admitted calls, retry the original only when known-not-sent or under its supported same-key/reconciliation contract (U9/N9/C3: strong fit, bounded adapter evidence); disconnect and require explicit operator retry after a conclusively refused call (U7/N8/C2: simple, less autonomy); blindly repeat an effect on the new session (U3/N3/C2: simple, cannot prove no duplicate). Prerequisite: actual MCP adapter's negotiated capabilities and selected tool policy; no new global reconnect or retry service. Small falsifier: local disposable adapter/server fixture with (a) pre-effect refusal due to expired session and successful fresh session, (b) committed effect with lost response and subsequent dead session. After a successful new handshake and current admission, a new read-only call should succeed in both cases; the original effect is not repeated in case b absent its owner's safe reconciliation evidence. Verify exact logical operation and count of effects; don't require physical exactly-once from unsupported targets. No estimate of production LOC until the admitted adapter is selected.

**Contributor cross-check (scope, not qualification):** [Runtime #273 patch](https://github.com/agent-teams-ai/agent-runtime/pull/273/files), exact [head b0f235b2](https://github.com/agent-teams-ai/agent-runtime/tree/b0f235b20de215a236a09c5fad1c156c5be9314d), stacked on #260, has four changed files: separate disposable PostgreSQL test/worker for same/changed-attempt Host B claims, test helper target-version cast and CI path inclusion. Its proposed assertions target claim and boot-proof behavior, not actual MCP dispatch, external effect reconciliation, approval joins or codec recovery. The version cast narrows the declared type without proving migration compatibility. Existing M08 RED test is not replaced by this patch; no execution or CI result inferred here. No product change or accepted decision proposed. Exact adapter applicability and tests remain with owners.


## Targeted follow-up — 2026-12-08: derived evidence and shared provider state

OSS framework only, not AMP/Factory. Current main [f7543834](https://github.com/crewAIInc/crewAI/commit/f754383446c4e07b7703e7172db220f9be26dc22) checked on December 8; current research main [8b686ebb](https://github.com/agent-teams-ai/engineering-research/commit/8b686ebb831c659d1d4cbbe20697495cafd0e476), this draft's prior head [9c5a8bea](https://github.com/agent-teams-ai/engineering-research/commit/9c5a8beafd21ac2377f1a27af4adc72b5f8d11a8). No historical score or CR-1…7 disposition is changed. No independent execution or product qualification in this follow-up.

### CR-5/6/7 context, E5/M5 — derived vector completeness is not source-entry completeness

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. **Disposition:** open question / targeted proof if an embedding-backed profile is selected. P1 before freezing the derived-data publication contract; potential P0 only if an offered correctness guarantee depends on complete indexing. Late exposure: source-revision/projection linkage, completion reporting and repair of historical incomplete projections.

**Evidence and diagnosis challenge.** [CrewAI #10339](https://github.com/crewAIInc/crewAI/issues/10339), December 8, reports short/excess batches using a synthetic provider with the exact main helper, not a live provider or complete memory store. At [types.py L312–342](https://github.com/crewAIInc/crewAI/blob/f754383446c4e07b7703e7172db220f9be26dc22/lib/crewai/src/crewai/memory/types.py#L312-L342), blank input deliberately has an empty vector; nonblank inputs are filtered and mapped back by index, but non-strict zip silently leaves unmatched slots empty or discards excess results. Thus the helper's output length alone does not establish one valid vector per nonblank input. Open, unmerged [#10341](https://github.com/crewAIInc/crewAI/pull/10341/files), exact [head 0ce09f3a](https://github.com/crewAIInc/crewAI/commit/0ce09f3af52750c89c44746fc53145e3e11b2191): both patches inspected, adds count check and strict zip, plus three invalid-batch cases (zero, short, excess), mixed blank/nonblank control and all-blank no-call control. Author reports isolated pytest, not full package verification. The count check assumes a sized provider response; equal count does not prove ordering, dimension, provenance, finiteness or source revision. Counterevidence: correct providers and deliberately blank inputs follow the documented mapping. Downstream index persistence/recall consequences and first fixed release are unverified; do not claim lost entries or unauthorized disclosure. No maintainer decision established (issue had zero comments at read).

**Necessity challenge.** Current [OD-053](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/open-decisions/OD-053-agent-working-memory.md#derived-memory-data-follows-its-entry) remains open and already separates entry revisions and derived memory data, with source access and erasure checked by the owner. A: if embeddings selected, validate the selected adapter's response mapping and completeness before calling a derived batch complete; malformed/partial projections remain explicitly incomplete or recoverable at the existing owner (U9/N8/C3: narrow contract fit, actual provider and persistence witnesses needed). B: simplest profile without vector retrieval; use the selected opaque/curated memory mechanism without a vector completeness promise (U8/N9/C1 for this restricted scope). No new store, vector engine, batch protocol or mandatory gate; do not impose batching if not used. Existing CR-5/6/7 concerns are separate authority/provenance constraints, not proof of a batch cardinality check. Prerequisites: chosen memory profile, provider response contract, revision-bound projection semantics. Production/test LOC and days unknown until an actual adapter gap is identified.

**Smallest falsifier:** synthetic embedder returns one vector for two nonblank entries (with one blank input between), then an excess batch, then correctly mapped results; assert no silently complete projection on malformed responses, blank is distinct from missing, original source entries remain intact and a bounded repair indexes only the applicable source revisions. If adapter promises response IDs, add same-count reordered response control; otherwise do not claim it can detect arbitrary provider misordering. Two self-critique passes; independent review outstanding.

### CR-4 context, P5/E5 — fresh invocation identity is not fresh mutable usage state

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. **Disposition:** already covered/prove for authoritative usage identity; adapter-copy isolation is a conditional implementation witness, not a new accounting owner. P1 before freezing attribution and provider reuse contracts, potentially P0 before offering exact consumption limits. Late exposure: operation attribution, normalization of cumulative counters, reconciliation and historical re-rating.

**Evidence and diagnosis challenge.** [#10050](https://github.com/crewAIInc/crewAI/issues/10050) reports native manager LLM copy sharing mutable parameters and counters (CrewAI 1.15.47, Python 3.12); [#10218](https://github.com/crewAIInc/crewAI/issues/10218) reports the analogous memory-analysis copy (1.15.49). Current [Crew.copy L2273–2286](https://github.com/crewAIInc/crewAI/blob/f754383446c4e07b7703e7172db220f9be26dc22/lib/crewai/src/crewai/crew.py#L2273-L2286) shallow-copies manager_llm; [non-streaming kickoff loop L1131–1148](https://github.com/crewAIInc/crewAI/blob/f754383446c4e07b7703e7172db220f9be26dc22/lib/crewai/src/crewai/crew.py#L1131-L1148) sums copied crew usage, and [calculation L2336–2360](https://github.com/crewAIInc/crewAI/blob/f754383446c4e07b7703e7172db220f9be26dc22/lib/crewai/src/crewai/crew.py#L2336-L2360) consumes agent/manager-agent summaries. This supports a plausible repeated cumulative-count mechanism but does not establish the complete manager construction path or actual billed amount. [Memory helper L58–73](https://github.com/crewAIInc/crewAI/blob/f754383446c4e07b7703e7172db220f9be26dc22/lib/crewai/src/crewai/memory/unified_memory.py#L58-L73) shallow-copies a BaseLLM (fallback shallow model_copy or original if copying fails) and disables streaming, without isolating counters. Contributor [discussion](https://github.com/crewAIInc/crewAI/issues/10218#issuecomment-7457754085) proposes preserving live clients while isolating mutable state; not owner approval.

Both open candidates inspected in full: [#10325](https://github.com/crewAIInc/crewAI/pull/10325/files), [head 509d168d](https://github.com/crewAIInc/crewAI/commit/509d168d6f2c55a3b30108ee6baa9ceb434603cd), copies known container types recursively and zeros counters for BaseLLM, with one regression test of a list directly under additional_params and original/copy counts; [#10272](https://github.com/crewAIInc/crewAI/pull/10272/files), [head e9eb41ae](https://github.com/crewAIInc/crewAI/commit/e9eb41aedc627d90e209f1800677df6c52798a28), copies dict/list values one level and resets usage in an exception-suppressed block, with a fake streaming LLM test of a list, independent usage and shared live object. The latter can still share deeper nested mutable values, suppress an isolation-assignment error, and return the original if both copy attempts fail; the former intentionally shares unrecognized live objects and has no cycle handling. Neither test proves end-to-end aggregation, late usage, concurrent accounting or all provider implementations. Shared transport clients may be legitimate; sharing mutable per-operation configuration or cumulative counters as authoritative deltas is the risk. No independent execution, actual double debit or released repair established.

**Necessity challenge.** Accepted [ADR-0045](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/decisions/0045-three-usage-bounded-contexts.md) separates measurement, accounting and governance; open [OD-024](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/9ff2468e87f63892f67bf87d7817546b042b44f6/docs/open-decisions/OD-024-usage-accounting-boundaries-and-exact-quantities.md) already calls for stable observation identity, exact quantities, cumulative/partial/corrected observations and deduplication. A: retain these owners; treat transport/client reuse as independent of operation-local configuration and usage evidence, reconcile cumulative counters per supported source semantics (U9/N8/C3: direct fit, concrete adapter proof required). B: narrow profile with no mutable provider wrapper reuse across separately attributed operations; reuse transport only if its contract supports isolation (U9/N8/C2: simpler, may trade initialization cost for clarity). A generic deep-copy utility cannot establish metering truth and may copy credentials/locks or break client lifetime; no new accounting context, counter service or mandatory deep-copy rule. Prerequisites: selected adapter and observation identity, meter semantics, authorization and budget policy. No incremental LOC/days estimate until owner identifies a gap.

**Smallest falsifier:** one synthetic provider client serves two independently attributed operations A/B and optional derived memory call M; use distinct request configurations and known usage including a repeated cumulative observation, late correction and a no-use control. Mutating B or M configuration must not change A's admitted configuration; exactly the declared deltas are attributable once under each logical observation identity, no double capture, and missing usage is not treated as a proven zero. A shared transport control must preserve isolation; no requirement that each operation physically owns a separate network client. [Runtime #273 exact head b0f235b2](https://github.com/agent-teams-ai/agent-runtime/tree/b0f235b20de215a236a09c5fad1c156c5be9314d) all four patches re-inspected: new test worker checks cross-boot dispatch claim and local cut binding, not provider state or usage attribution; no qualification inference. Two self-critique passes; independent review outstanding.


## Cancellation, skipped progress and cleanup custody — 2026-12-13

CrewAI OSS Python framework, not AMP/Factory. Current main [a3bed5ba](https://github.com/crewAIInc/crewAI/tree/a3bed5bab0c9905644b5e0bd63b1ab06cf0bb150); research main [7817b6bb](https://github.com/agent-teams-ai/engineering-research/commit/7817b6bb1383bf7b6ae0809d13a2777ef069b0b7) and this draft's prior head [27992811](https://github.com/agent-teams-ai/engineering-research/commit/279928112d0985e76d19a9fb1317c933b77a04d1). The registered dossier is unchanged on main relative to this PR's base; no historical CR identifier or score is changed. All candidate upstream PRs below were open and unmerged at inspection; no released repair verified. No independent execution, production access, product qualification or independent reviewer approval.

### Existing E1/E2/E4 checkpoint coverage — skipped does not mean unstarted

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. **Disposition:** already covered/prove, conditional on a profile supporting conditional/dependent work and restore. P1; conditional P0 if already-completed effects can be repeated. Late exposure: durable step identity, skip/terminal disposition, versioned restore semantics and dependency progress.

**Diagnosis challenge.** [CrewAI #10472](https://github.com/crewAIInc/crewAI/issues/10472) (December 12, no comments at inspection) reports that a skipped ConditionalTask has no output or start event; restoring after a later task completed or started can re-enter the skipped task and completed suffix. The reporter also describes loss of the conditional subtype on deserialization; not independently reproduced. Current [Crew._get_execution_start_index L1572–1579](https://github.com/crewAIInc/crewAI/blob/a3bed5bab0c9905644b5e0bd63b1ab06cf0bb150/lib/crewai/src/crewai/crew.py#L1572-L1579) chooses first missing output when a checkpoint kickoff ID is present; [tasks field L241](https://github.com/crewAIInc/crewAI/blob/a3bed5bab0c9905644b5e0bd63b1ab06cf0bb150/lib/crewai/src/crewai/crew.py#L241) is typed as list[Task], but that declaration alone does not establish every serializer's subtype behavior. Open [#10473](https://github.com/crewAIInc/crewAI/pull/10473/files), [head 57988106](https://github.com/crewAIInc/crewAI/commit/57988106eaa2b9854996233eec7c78bffe97ff20), both patches inspected: derive last reached index from outputs and recorded task_started IDs, then retain started, async or later missing-output tasks as candidates. Tests inspect ordinary skip then completion, skip then later in-flight task, intentionally cleared output (explicitly replays suffix), and a synthetic edited checkpoint simulating an async task not yet started. This is meaningful counterevidence to treating every missing output as skipped; it does not establish general safe replay after a gap, incomplete event record, changed task graph or external effect. A replayed stub call is not independently verified duplicate external mutation. No proof of a maintainer-approved remedy.

**Necessity challenge.** Existing open [OD-005](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c54a4d40bd6c8b471e30620e5ae3aac34425d5e1/docs/open-decisions/OD-005-temporal-workflow-boundary.md) keeps business state authoritative in context persistence and requires late-result fencing/reconciliation, not workflow-history ownership of Work. Accepted [ADR-0091](https://github.com/agent-teams-ai/agent-runtime/blob/d885694b5cabe1f09b3df9f137b36cedd23ff8a4/docs/decisions/0091-interactive-agent-session-synthetic-vertical-slice.md#durable-intent-and-sequential-handoff) requires immutable admission and separate handoff facts; interactive Runtime is not the owner of the product graph. A: reuse owner-local typed dispositions and stable step/attempt identity; skip, not started, completed without payload, and unknown outcome must remain distinguishable where admitted (U9/N8/C2: direct fit, actual recovery witness still needed; scoped acceptance not a new scheduler). B: restrict initial restore to profiles with explicit serial terminal evidence, refuse ambiguous imported checkpoints instead of guessing a cursor (U8/N8/C1: simple, less capability). Inferring skip from later progress can be valid for a closed serial graph with complete history, but not a universal contract. No new graph engine, schema field or replay service is proposed; whether the existing feature's persisted facts suffice remains an owner-local question. Prerequisite: selected profile and actual durable disposition/receipt contract. LOC/days unknown until a specific owner gap is located.

**Smallest falsifier:** A completes, B intentionally skips, C completes with a known side-effect receipt, D is not started; restart and resume the same logical work. B and C must not execute, D may proceed once. Variant: C has unknown external result or a missing required history segment; refuse blind replay and reconcile, rather than infer B or C from null output. Separate explicitly authorized rerun may create a successor under existing policy. Two author self-critique passes; independent review pending.

### CR-2 context / E2, E4, S5 — abort of an observer is not retry authorization

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. **Disposition:** already covered/prove for a supported remote-tool/delegation profile; P1, conditional P0 for non-idempotent effects. Late exposure: cancellation semantics of public provider/tool SPI and durable effect attribution across retries.

**Diagnosis challenge.** [#10403](https://github.com/crewAIInc/crewAI/issues/10403) and [#10404](https://github.com/crewAIInc/crewAI/issues/10404), December 10, show two manifestations of conflating caller cancellation with transient transport failure. Current [MCP wrapper L120–204](https://github.com/crewAIInc/crewAI/blob/a3bed5bab0c9905644b5e0bd63b1ab06cf0bb150/lib/crewai/src/crewai/tools/mcp_tool_wrapper.py#L120-L204) has nested wait_for, converts CancelledError to TimeoutError and marks timeout retryable; [A2A streaming handler L472–502](https://github.com/crewAIInc/crewAI/blob/a3bed5bab0c9905644b5e0bd63b1ab06cf0bb150/lib/crewai/src/crewai/a2a/updates/streaming/handler.py#L472-L502) catches cancellation with connection errors and attempts recovery when a task ID is known. The A2A recovery read/resubscribe is not itself proof of re-executing a remote task. Open [#10412](https://github.com/crewAIInc/crewAI/pull/10412/files), [head 57d2ff7e](https://github.com/crewAIInc/crewAI/commit/57d2ff7e72c9d56957a52d87b2e3828811970556), both patches inspected: remove inner timeout/cancellation mapping, retain outer timeout; mocked tests require one attempt on cancellation and two on actual timeout. The latter demonstrates intended retry, not safe retry of a committed mutation. Open [#10409](https://github.com/crewAIInc/crewAI/pull/10409/files), [head 8ca24354](https://github.com/crewAIInc/crewAI/commit/8ca243540aedc6b56abbc7788737eb03a2f5e9c6), both patches inspected: remove cancellation from recovery tuple; fake SSE cancellation test uses a sleep and asserts no get_task, positive ConnectionError control asserts get_task and returned completion. Does not prove remote stop. Alternative [#10408](https://github.com/crewAIInc/crewAI/pull/10408) is a one-file proposal; not separately patch-reviewed. Important counterevidence: [reporter follow-up on #10403](https://github.com/crewAIInc/crewAI/issues/10403#issuecomment-7590478207) reports synthetic ledger experiments (Windows/Python 3.12.10, MCP 1.30.0), 9/10 double calls on historical main, 0/10 on open [#8933 head e1d98307](https://github.com/crewAIInc/crewAI/commit/e1d98307a7456f35992299778414c6a2fed77ce3), but neither propagated cancellation. Inspected #8933 wrapper patch: conservative call_sent marker before awaited call_tool and non-retryable interrupted error after it, still converts pre-send cancellation to timeout. Marker is not a remote receipt; two complementary fixes, not proof of composed behavior. Reported tests not executed here, no maintainer adoption established. A read-only reconnect or genuine transport timeout can legitimately recover under supported policy.

**Necessity challenge.** Accepted [Runtime communication boundaries L150–161](https://github.com/agent-teams-ai/agent-runtime/blob/d885694b5cabe1f09b3df9f137b36cedd23ff8a4/docs/architecture/communication-boundaries.md#L150-L161) distinguish explicit cancellation of owned active delegation from unsupported/unknown remote stop; ADR-0091 explicitly says caller abort ends observation wait, not admitted work. Open [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c54a4d40bd6c8b471e30620e5ae3aac34425d5e1/docs/open-decisions/OD-032-last-mile-side-effect-safety.md#L122-L160) derives retries from target capability and refuses blind READY transition from uncertainty. A: retain observation abort, explicit owner cancellation and external effect reconciliation as distinct; retry only with an authorized supported same-effect contract or positive no-send evidence (U9/N8/C2: direct fit, adapter/wire witness remains). B: restrict first supported profile to no automatic mutation retry after ambiguous send; manual lookup/resolution and future authorized work (U8/N8/C1: simpler, less autonomy). Do not treat local CancelledError as product cancellation or external no-effect proof, nor force termination of observation-only callers. No new cancellation protocol, gateway or mandatory retry layer. Prerequisites: qualified target/operation, stable identity, supported remote cancel or reconciliation; production/test LOC and days unknown pending a concrete gap.

**Smallest falsifier:** synthetic receiver commits an effect, holds reply, then caller aborts observation; no second mutation from the abort, admitted work remains owned, outcome remains unknown until authoritative readback. Separate explicit cancel of the same operation prohibits new dispatch under that intent while preserving late evidence; genuine pre-send failure or safe same-key retry is a positive control where the selected contract permits it. A2A-specific extension only if selected: local stream abort does not initiate a recovery loop on that aborted observer; owner may independently reconcile a known remote task. Two author self-critique passes; independent review pending.

### Existing E3/E4/D5 custody coverage — disconnect flags are not physical closure

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. **Disposition:** already covered/prove for locally owned stdio helper profiles. P1; conditional P0 if stale helper retains an active capability or successor violates exclusive custody. Late exposure: resource ownership, cancellation lifetime, reconciliation and upgrade retirement.

**Diagnosis challenge.** [#10405](https://github.com/crewAIInc/crewAI/issues/10405) (December 10) reports cancellation interrupting SDK teardown, losing cleanup reachability. Current [stdio.py L95–157](https://github.com/crewAIInc/crewAI/blob/a3bed5bab0c9905644b5e0bd63b1ab06cf0bb150/lib/crewai/src/crewai/mcp/transports/stdio.py#L95-L157) enters context on connect; disconnect checks connected, clears streams before awaiting context exit and does not catch BaseException. A second disconnect can therefore return without retrying this cleanup. [Contributor discussion](https://github.com/crewAIInc/crewAI/issues/10405#issuecomment-7607460948) reports local macOS synthetic process reproduction and warns that a newly nested AnyIO shield can violate cancel-scope exit order and does not cover direct Task.cancel(); not independent evidence. Open [#10429](https://github.com/crewAIInc/crewAI/pull/10429/files), [head 0d1d1fd8](https://github.com/crewAIInc/crewAI/commit/0d1d1fd854b20b980f4887a00e40e3e39a252e87): implementation and real-process test patches plus selected mock-test hunks inspected (three files). Dedicated lifecycle task owns SDK entry/exit; caller signals close and joins shielded task, retries wait after raw cancellation. Mock tests inspect repeated cancellation, AnyIO scope and stalled startup, reconnect after teardown failure. Real local POSIX test starts server plus child, holds graceful release, asserts both gone; separate forced escalation test checks server exit only, skips Windows. Important counterevidence/limit: shielded wait loop itself has no independent deadline in the patch; SDK termination timeout is not proof all custom contexts terminate, and a logged teardown exception plus disconnected state does not prove physical resource exit. No guarantee of arbitrary descendant reaping, Windows or host crash recovery. No independent execution or released remedy established.

**Necessity challenge.** Accepted [ADR-0091](https://github.com/agent-teams-ai/agent-runtime/blob/d885694b5cabe1f09b3df9f137b36cedd23ff8a4/docs/decisions/0091-interactive-agent-session-synthetic-vertical-slice.md#independent-replies-targeted-control-and-closure) separates interrupt, terminal, drain and owned resource closure; retains Host owner through bounded cleanup and retains debt/reconcile_required when closure missing. A: preserve resource-owner lifetime independent of caller cancellation and confirm closure or bounded quarantine under existing contract (U9/N8/C3: fits selected architecture; actual supported process/profile proofs needed). B: simplest profile disallow owned long-lived stdio helpers until the existing Host can prove cleanup; borrowed remote services are not killed by default (U8/N8/C1: restricted capability, not general safety claim). Shielding alone is not sufficient; no new supervisor, global process reaper or SDK adoption. Prerequisites: supported helper profile, stable physical custody identity, escalation and restart boundary. LOC/days unknown without owner implementation gap.

**Smallest falsifier:** a synthetic owned helper holds teardown; cancel observer/cleanup waiter twice, restart Host at the supported recovery cut if applicable. Do not publish a closed receipt or admit a conflicting successor without positive closure or other owner-authorized proof of safe custody transfer. If closure cannot be proved by the supported deadline, retain explicit cleanup debt/quarantine and block conflicting reuse while allowing independent work to progress. Positive control releases helper and confirms owner eventually settles and permits successor. Separate borrowed service control must not terminate unrelated owner resources. The [Runtime #273](https://github.com/agent-teams-ai/agent-runtime/pull/273/files) exact head [b0f235b2](https://github.com/agent-teams-ai/agent-runtime/commit/b0f235b20de215a236a09c5fad1c156c5be9314d) four-file patch was re-inspected: second Host boot asks for same/changed dispatch claim, tests local cut binding, and includes new worker in workflow; it explicitly does not open an egress session or prove M08. The targetVersion cast is not migration evidence. It neither exercises skipped work nor remote effect cancellation or physical helper cleanup. No implementation or qualification inference. Two author self-critique passes; independent review pending.

## Mutable initial state versus independent flow ownership — 2026-12-14 UTC

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. **Disposition:** already covered/prove at selected serialized value boundaries; open question for any future arbitrary mutable in-process state profile. Existing CR-6 context / S1/S2/E1 (not a new gap ID). P1 before freezing state ownership and snapshot contracts; conditional P0 for a promised isolation guarantee. Late exposure: durable state identity, admission fingerprint and owner-local mutable state across independently admitted runs.

**Report and source (December 14).** [#10559](https://github.com/crewAIInc/crewAI/issues/10559), Python 3.13.5/Debian 13, package 1.15.52 at [51379b1](https://github.com/crewAIInc/crewAI/blob/51379b1754376a43238dc6c8d7c4a823594d3dcb/lib/crewai/src/crewai/flow/runtime/__init__.py#L1789-L1795), reports that two Flow instances created from one dict share nested dict/list mutations before the second runs. The earlier [#9383](https://github.com/crewAIInc/crewAI/issues/9383) described incorrect department expense accounting; [comment](https://github.com/crewAIInc/crewAI/issues/9383#issuecomment-6884956722) reports fresh deepcopy inputs as a workaround on 1.15.39. Reporter [closed the issue](https://github.com/crewAIInc/crewAI/issues/9383#issuecomment-6971326236) believing [#9498](https://github.com/crewAIInc/crewAI/issues/9498) fixed it; merged [#9499](https://github.com/crewAIInc/crewAI/pull/9499) instead addresses duplicate IDs from a FlowState instance (metadata read, not patch-reviewed here). Current [main f80a0fc2](https://github.com/crewAIInc/crewAI/blob/f80a0fc2ef2704db64432ff11b74a7ee33db0915/lib/crewai/src/crewai/flow/runtime/__init__.py#L1789-L1795) still uses shallow dict copying and independent default IDs. This establishes aliasing mechanism for nested dict/list, not a cross-tenant deployment incident or actual purchase.

**First critique.** Open [#10560 head 5b39d506](https://github.com/crewAIInc/crewAI/tree/5b39d506b9569421f6870b41666bf6cbbb43683d), both [patches](https://github.com/crewAIInc/crewAI/pull/10560/files) inspected: recursive dict/list copy with memo preserves repeated/cyclic containers, deliberately retains references to all other objects and caller IDs. Tests mutate nested containers before and during kickoff, assert untouched original and sibling plus distinct generated IDs; second test explicitly retains a lock and caller ID. Counterevidence: deliberate borrowed resources should not be copied; fresh caller snapshots already avoid this particular shared-input scenario. Mutable values in non-dict/list containers (including a tuple wrapping a list) are outside this repair's copying traversal; no claim of general isolation, duplicate explicit ID protection or durable recovery. No maintainer adoption, matching released fix or independently executed test established. Earlier #9433 is a related open candidate, not separately inspected.

**Second critique / owner fit.** Current [Runtime S2 L264–275](https://github.com/agent-teams-ai/agent-runtime/blob/d885694b5cabe1f09b3df9f137b36cedd23ff8a4/docs/architecture/agent-runtime-architecture-program-s2-operations-storage.md#L264-L275) explicitly requires scope-bound identity and caller mutation not to alter persisted or decoded/frozen snapshots; planning evidence only. Current [OD-012 L37–55](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/f57a851a59c4a0459401e0abbd5537963a687b8b/docs/open-decisions/OD-012-identity-authorization-tenant-isolation.md#L37-L55) retains verified context and immutable scoped clients, not an acceptance of arbitrary in-process state. Actual open [Orchestrator #100 at 7b86098e](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/7b86098e2ea6e6c9290f0cd712c15f6620a9fc4e), two scoped patches (admit-sandbox-activity.ts and authority-snapshot.test.ts) inspected: clone before asynchronous authorization, select declared fields, test caller mutations during await and reject uncloneable extras. This supports a narrow Activity boundary, not two Run snapshots or physical tenant isolation. Keep existing value/borrowed-resource boundary and owner-local proof; do not add a generic clone engine or share mutable budget/authority state.

| Approach | U | N | C | Rationale |
| --- | ---: | ---: | ---: | --- |
| Retain immutable serialized admission values and per-run owner state; prove existing contract | 9 | 8 | 2 | Direct S2 fit, known small witness, actual storage/activation still needs proof. |
| Permit arbitrary mutable objects then recursively copy selected containers | 5 | 5 | 4 | Convenient for local scripts, incomplete alias coverage and lifetime ambiguity; not adequate for a durable owner boundary. |

No incremental production change estimated absent a demonstrated owner gap; test LOC/days unknown until selected fixture. **Smallest falsifier:** admit distinct synthetic runs A/B with the same nested value input, mutate caller input after admission and A's own state after claim; B's snapshot, persisted fingerprint and scoped budget/authority remain unchanged, including after supported restart. Positive control: explicitly borrowed resource retains identity but cannot act as mutable business state. If arbitrary objects are unsupported, refuse before admission rather than silently alias. Prerequisite: selected serialized state profile and owner-owned fixture. No new contract, production change or qualification. Two author critique passes; independent review pending.
