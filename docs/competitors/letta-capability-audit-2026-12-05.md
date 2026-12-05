---
id: research.competitors.letta-2026-12-05
type: research
status: active
owner: research/maintainers
summary: Pinned Letta memory, sleep-time agent, approval, tool sandbox, MCP, multi-agent, tenancy and agent-file source observations; security-relevant classes summarized without detail, owner coverage and nine candidate refinements.
related:
  - research.competitors.gap-synthesis-2026-12-04
  - research.competitors.mastra-2026-12-05
---

# Letta product-capability source audit — 2026-12-05

**Automated AI-assisted research — advisory proposal for critical human/owner
review; not an accepted ADR, proven product defect, implementation authorization
or qualification claim.**

## Scope and status

Subject: [Letta](https://github.com/letta-ai/letta), a Python agent server with
persistent agent memory, read from source at the `0.16.8` release tag
[`11315357`](https://github.com/letta-ai/letta/tree/1131535716e8a31c9a437f8695e25ac98f203a24)
(2026-05-14). Areas read:

| Area | Paths |
| --- | --- |
| Core memory blocks, history, git-backed memory | `letta/services/block_manager.py`, `block_manager_git.py`, `letta/services/memory_repo` |
| Archival passages, sources, recall, compaction | `passage_manager.py`, `archive_manager.py`, `message_manager.py`, `letta/services/summarizer` |
| Sleep-time background memory agents | `letta/groups/sleeptime_multi_agent_v4.py`, `letta/server/server.py` |
| Agent loop, runs, cancellation, approvals | `letta/agents/letta_agent_v3.py`, `letta/agents/helpers.py`, `run_manager.py`, `streaming_service.py` |
| Tool execution, sandboxes, MCP | `letta/services/tool_executor`, `letta/services/tool_sandbox`, `mcp_manager.py` |
| Groups and agent-to-agent tools | `letta/groups`, `letta/functions/function_sets/multi_agent.py` |
| Tenancy, actor, providers, agent files, telemetry | `letta/server/rest_api`, `provider_manager.py`, `agent_serialization_manager.py`, `letta/otel` |

The pin is the latest release. Upstream main has commits after it, so every
statement means "at the pin". Several guarantees depend on configuration (an
encryption key, a Redis instance, git-backed memory, an E2B or Modal sandbox,
the secure-server flag); each risk below names its condition. Hosted Letta
Cloud and its front service are not in this repository and are out of scope.

**Disclosure note.** Some observations about request deduplication, outbound
callbacks, secrets reaching tool processes and logs, tenant checks on
membership links, agent-file import of stored server configuration, the
git memory proxy and read-only block metadata look like security defects in
Letta itself in some configurations. This page describes them only as problem
classes, without file references, and none was reproduced.

Owner snapshots: [orchestrator `2036153`](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/2036153d0588b2c67d4c41f00b926a7bf0f96278)
and [runtime `2baf2747`](https://github.com/agent-teams-ai/agent-runtime/tree/2baf27475037d3fc7240db8b6d1d934361fdb722).
Gaps already routed by the [gap synthesis](competitor-gap-synthesis-2026-12-04.md),
its addenda and the [Mastra audit](mastra-capability-audit-2026-12-05.md) are
not raised again. Source was read statically; nothing was built, run,
installed or contacted. The owner direction of 2026-12-05 plans memory as a
separate universal library
([always-on questions](../studies/always-on-agents-open-questions-2026-12-05.md#universal-memory-library-which-mechanisms-are-reusable));
the memory findings below are also sorted for that question.

## Evidence and counterevidence

### Core memory and concurrent writers

Memory tools compute a block's new value from the turn-start snapshot and save
it without an expected revision; the code labels this last-write-wins ("LRW")
([`core_tool_executor.py:319-326`](https://github.com/letta-ai/letta/blob/1131535716e8a31c9a437f8695e25ac98f203a24/letta/services/tool_executor/core_tool_executor.py#L319-L326),
[`agent_manager.py:1759-1781`](https://github.com/letta-ai/letta/blob/1131535716e8a31c9a437f8695e25ac98f203a24/letta/services/agent_manager.py#L1759-L1781)). The block's version column
catches races only inside one request. A sleep-time agent is attached to every
block of its main agent by default
([`server.py:756-789`](https://github.com/letta-ai/letta/blob/1131535716e8a31c9a437f8695e25ac98f203a24/letta/server/server.py#L756-L789)), so a background write and a foreground
write, or an agent and a person, can silently overwrite each other. An edit
made by a person during a turn reaches the agent only at its next turn or
compaction.

Block history with actor attribution and undo/redo exists
([`block_manager.py:842-911`](https://github.com/letta-ai/letta/blob/1131535716e8a31c9a437f8695e25ac98f203a24/letta/services/block_manager.py#L842-L911)) but is not reachable from the
server routes at the pin. Character limits are shown to the model but not
enforced on write.

Git-backed memory commits server-side agent writes on top of the current head
([`git_operations.py:445-492`](https://github.com/letta-ai/letta/blob/1131535716e8a31c9a437f8695e25ac98f203a24/letta/services/memory_repo/git_operations.py#L445-L492)), so git's
fast-forward check applies only to a person's push. Without Redis the per-agent
lock does nothing, and with Redis a second writer receives a conflict instead
of waiting. Every commit is authored as the API user, so an agent's edit and a
person's edit are not distinguished. The git and database copies can drift, and
a block shared by two agents is committed to only one agent's repository. This
refines the [memory study's](../studies/agent-memory-multi-agent-architecture-2026-11-30.md)
MemFS note, which covered Letta Code: on the server, agent writes bypass the
merge check rather than producing conflicts.

### Background memory agents

The sleep-time manager runs its background agents from a `finally` block, so
they also run after a failed foreground turn
([`sleeptime_multi_agent_v4.py:126-129`](https://github.com/letta-ai/letta/blob/1131535716e8a31c9a437f8695e25ac98f203a24/letta/groups/sleeptime_multi_agent_v4.py#L126-L129)). It advances the group's
"last processed" message cursor before issuing the background run
([`sleeptime_multi_agent_v4.py:152-154`](https://github.com/letta-ai/letta/blob/1131535716e8a31c9a437f8695e25ac98f203a24/letta/groups/sleeptime_multi_agent_v4.py#L152-L154)), and the run is an
in-process task whose failure only marks its own run record
([`sleeptime_multi_agent_v4.py:281-289`](https://github.com/letta-ai/letta/blob/1131535716e8a31c9a437f8695e25ac98f203a24/letta/groups/sleeptime_multi_agent_v4.py#L281-L289)). The cursor is not rolled back on failure, so a failure before
the transcript checkpoint can leave that window out of later scheduled input.
A successful step persists the transcript; a later failure can retain that
transcript or partial memory updates without a guaranteed replay
([`letta_agent_v3.py:1402-1410`](https://github.com/letta-ai/letta/blob/1131535716e8a31c9a437f8695e25ac98f203a24/letta/agents/letta_agent_v3.py#L1402-L1410),
[`letta_agent_v3.py:1500-1540`](https://github.com/letta-ai/letta/blob/1131535716e8a31c9a437f8695e25ac98f203a24/letta/agents/letta_agent_v3.py#L1500-L1540)). The background prompt flattens the
transcript, including tool output, into plain `user:` and `assistant:` lines
([`helpers.py:89-166`](https://github.com/letta-ai/letta/blob/1131535716e8a31c9a437f8695e25ac98f203a24/letta/groups/helpers.py#L89-L166)). In the voice variant, a memory insert
coroutine appears not to be awaited before success is reported (strong
inference, not reproduced).

### Deletion and derived stores

Deleting an agent removes the agent, and for sleep-time the paired agent and
group ([`agent_manager.py:1320-1396`](https://github.com/letta-ai/letta/blob/1131535716e8a31c9a437f8695e25ac98f203a24/letta/services/agent_manager.py#L1320-L1396)). Its blocks, its archive
and passages, its git repository and external message-index vectors remain,
and an in-flight background run is not cancelled. Soft-deleted conversation
messages stay in the external message index. Summaries record their run and
step but no edges to the messages they replaced; in the legacy mode the summary
is stored as a user-role message.

### Approvals and tool outcomes

Approval responses are validated only against the set of pending tool-call
ids ([`helpers.py:120-145`](https://github.com/letta-ai/letta/blob/1131535716e8a31c9a437f8695e25ac98f203a24/letta/agents/helpers.py#L120-L145)). A response may carry a `ToolReturn`
for any pending call ([`letta_agent_v3.py:1003-1005`](https://github.com/letta-ai/letta/blob/1131535716e8a31c9a437f8695e25ac98f203a24/letta/agents/letta_agent_v3.py#L1003-L1005)); it is
persisted as that call's result and the loop continues
([`letta_agent_v3.py:1713-1750`](https://github.com/letta-ai/letta/blob/1131535716e8a31c9a437f8695e25ac98f203a24/letta/agents/letta_agent_v3.py#L1713-L1750)). Client-side tools and
approval-gated server tools share this pause, and the persisted path does not
check that the answered call was a client-side tool, so a decider can supply
the outcome of a server tool that never ran.

When an E2B execution is cancelled, the model receives "Execution cancelled.
Transient failure, please retry."
([`e2b_sandbox.py:101-110`](https://github.com/letta-ai/letta/blob/1131535716e8a31c9a437f8695e25ac98f203a24/letta/services/tool_sandbox/e2b_sandbox.py#L101-L110)). A local timeout
terminates the process after it may have acted and is returned as an ordinary
error ([`local_sandbox.py:196-207`](https://github.com/letta-ai/letta/blob/1131535716e8a31c9a437f8695e25ac98f203a24/letta/services/tool_sandbox/local_sandbox.py#L196-L207)), as is task
cancellation ([`tool_execution_manager.py:131-141`](https://github.com/letta-ai/letta/blob/1131535716e8a31c9a437f8695e25ac98f203a24/letta/services/tool_executor/tool_execution_manager.py#L131-L141)).
Tool code receives agent, project and tool identifiers but no call identity it
could use to suppress a repeated effect
([`base.py:508-513`](https://github.com/letta-ai/letta/blob/1131535716e8a31c9a437f8695e25ac98f203a24/letta/services/tool_sandbox/base.py#L508-L513)). A step's messages are
persisted only after the step succeeds, so a tool that acted before a later
failure leaves no transcript trace. Nothing sweeps runs left `running` after
the process dies; cancel is cooperative and tool code keeps running.

### Multi-agent, tenancy and portability

At the pin only the sleep-time group is wired into the live agent loop; the
round-robin, dynamic and supervisor managers are unreachable and the group
routes are deprecated. Where they run, a member's output is delivered to the
next member as a system-role message
([`round_robin_multi_agent.py:84-96`](https://github.com/letta-ai/letta/blob/1131535716e8a31c9a437f8695e25ac98f203a24/letta/groups/round_robin_multi_agent.py#L84-L96)).

The agent-to-agent tools run in the tool sandbox and call the Letta API with
whatever key the tool environment holds, or unauthenticated against localhost
([`multi_agent.py:6-24`](https://github.com/letta-ai/letta/blob/1131535716e8a31c9a437f8695e25ac98f203a24/letta/functions/function_sets/multi_agent.py#L6-L24)). The receiving agent's
turn therefore runs as that key's owner, not as the sending turn's actor. The
sender appears only as an in-band text prefix on a system-role message, and
request-reply has no depth, cycle or timeout bound. Tag broadcast selects
recipients by agent tags across the whole organization, ignoring projects
([`multi_agent.py:115-137`](https://github.com/letta-ai/letta/blob/1131535716e8a31c9a437f8695e25ac98f203a24/letta/functions/function_sets/multi_agent.py#L115-L137)), and the fan-out
setting is never read.

In the default open-source server the acting user is taken from a request
header and falls back to a default user; the only gate is an optional shared
password, and access checks stop at the organization. Every organization
member can use every organization provider key and the server's global keys;
stored secrets are plaintext unless an encryption key is set.

Agent-file export strips secret values. Import upserts tools by name within the
organization and overwrites existing source code by default
([`tool_manager.py:469-486`](https://github.com/letta-ai/letta/blob/1131535716e8a31c9a437f8695e25ac98f203a24/letta/services/tool_manager.py#L469-L486),
[`agents.py:471-474`](https://github.com/letta-ai/letta/blob/1131535716e8a31c9a437f8695e25ac98f203a24/letta/server/rest_api/routers/v1/agents.py#L471-L474)); same-named MCP server
configurations are updated in place
([`mcp_manager.py:316-345`](https://github.com/letta-ai/letta/blob/1131535716e8a31c9a437f8695e25ac98f203a24/letta/services/mcp_manager.py#L316-L345)). Imported code runs in the default
sandbox, a host subprocess unless E2B is configured. Telemetry exporters are
all opt-in with no vendor phone-home; when OTLP is enabled, request bodies are
copied into span attributes.

### Strengths worth studying

- A clear four-store memory model (core blocks, archival passages, recall log,
  in-context summary) with a per-store context-window breakdown
  ([`context_window_calculator.py:341-382`](https://github.com/letta-ai/letta/blob/1131535716e8a31c9a437f8695e25ac98f203a24/letta/services/context_window_calculator/context_window_calculator.py#L341-L382)).
- Human-editable, git-versioned memory with a re-import path; contention
  returns a conflict instead of a silent merge where Redis exists.
- Undo/redo with actor attribution is already designed, though dormant.
- Compaction never cuts inside a tool-call or approval group and never evicts a
  trailing pending approval
  ([`summarizer_sliding_window.py:155-198`](https://github.com/letta-ai/letta/blob/1131535716e8a31c9a437f8695e25ac98f203a24/letta/services/summarizer/summarizer_sliding_window.py#L155-L198)).
- Executed arguments come from the stored request; the decision is approve or
  deny with no edit path. New input is refused while an approval is pending,
  and cancel records an explicit denial for every pending call, including held
  siblings ([`run_manager.py:669-779`](https://github.com/letta-ai/letta/blob/1131535716e8a31c9a437f8695e25ac98f203a24/letta/services/run_manager.py#L669-L779),
  [`letta_agent_v3.py:1683-1709`](https://github.com/letta-ai/letta/blob/1131535716e8a31c9a437f8695e25ac98f203a24/letta/agents/letta_agent_v3.py#L1683-L1709)).
- Retried background requests attach to the existing run; stream resume uses a
  sequence cursor.
- Local (stdio) MCP servers are off by default, MCP URLs are checked against
  private addresses before each connection, and MCP OAuth tokens are per user.
- E2B uses a fresh sandbox per call and always kills it.
- Each background memory pass gets its own run record; exporters are opt-in;
  export strips secrets.

### Defects and risks

Each item depends on deployment and configuration.

1. **Shared memory is last-write-wins** for agents, background agents and
   people, including the git-backed path.
2. **A background failure can skip a window before its transcript checkpoint;**
   a later failure can retain persisted transcript or partial memory. The voice
   variant may report success without persisting (inference, not reproduced).
3. **Agent deletion leaves memory, history and indexes,** and does not stop a
   pending background write.
4. **Memory history keeps superseded and deleted text.**
5. **An approval reply can supply a server tool's result.**
6. **A cut-off tool call is shown to the model as retryable** or as an ordinary
   error, with no call identity for the tool.
7. **Orphaned runs and rollback without effect evidence** after crashes.
8. **A peer request runs under a deployment key's authority,** with the sender
   only an in-band label.
9. **Broadcast recipients come from tags** across the organization.
10. **Agent-file import changes existing shared tools and server
    configuration in place.**
11. **Organizations are partitions, not a security boundary,** in the default
    open-source server.
12. **Withheld classes** listed in the disclosure note.

### Coverage against the pinned owner decisions

Coverage means that owner text addresses the question, including proposed ADRs
and open decisions. It does not establish acceptance, implementation or executed
qualification.

| Letta risk | Our owner record | Status |
| --- | --- | --- |
| Last-write-wins memory (1) | OD-053 expected memory revision on every save | covered |
| Agent edit during an active Run (1) | OD-053 materializes per Run; nothing on edits arriving mid-Run | gap: LT-1 |
| Agent deletion and pending writers (3) | OD-053 owner boundary; OD-029 resurrection rule | gap: LT-2 |
| Background run failure and false success (2) | OD-053 automatic extraction | gap: LT-3 |
| History versus erasure (4) | OD-029 restore and replay rules; OD-053 provenance | gap: LT-4 |
| Memory at instruction precedence | OD-053 (L-6) | covered |
| Derived indexes and stale vectors | OD-053 derived data (L-7) | covered |
| Recall across conversations | OD-053 source access; OD-026 (MS-2) | covered |
| Summary provenance and role | orchestrator ADR-0073; resolved OD-028 | covered |
| Approval reply supplies a result (5) | OD-032 explicit choice; runtime ADR-0091 replies | gap: LT-5 |
| Cut-off tool call outcome (6) | OD-032 request identity covers the deduplicated case only | gap: LT-6 |
| Orphaned runs, rollback, cooperative cancel (7) | runtime ADR-0091, ADR-0006; OD-013 | covered |
| Decider identity reaches execution | OD-032 (MS-1) | covered |
| Budgets restart after approval; deferred siblings | runtime ADR-0092 (L-8); OD-032 (M-3) | covered |
| Agent-reachable key approves or disables approvals | OD-012 human-only governance | covered |
| Peer request authority (8) | OD-026 own grants (MS-2) covers people, not Agents | gap: LT-7 |
| Peer output as system text | OD-052 provenance (MS-4) | covered |
| Request-reply depth and fan-out | OD-031 depth and cycles; always-on bounded consumption | covered |
| Tag-based recipients (9) | OD-026 recipient selection is open | gap: LT-8 |
| Import changes shared definitions (10) | OD-043 attach rule (DF-2); OD-012 re-pointing (DF-4) | gap: LT-9 |
| Tenancy from a header (11) | OD-012 verified auth context | covered |
| Provider keys and plaintext secrets | runtime ADR-0012, ADR-0024; OD-012; ADR-0101 | covered |
| Request bodies in telemetry | OD-014 (DF-6, MS-5) | covered |

## Implications and limits

These are candidate questions for existing owners, not nine implementation
requirements. All are routed to the orchestrator; the runtime records above
already cover the runtime side.

### Memory

<a id="letta-lt-1"></a>

**LT-1. A memory change that arrives during an active Run** (OD-053, themes G,
F, A). If working memory is admitted, an edit by a person, another permitted
writer or a restore during an active Run is not overwritten by the Run's later
save, under the existing expected-revision rule. The decision is what the Run
sees in the meantime: nothing until the next Run, a declared refresh at a step
boundary, or a notice delivered like a steer under runtime ADR-0093. The Run's
context manifest records which memory revision it used. Scenario: a person
corrects a note while the Agent's Run is active; the Run's later save does not
overwrite the correction, and whether the Run saw it follows the selected rule.

<a id="letta-lt-2"></a>

**LT-2. Retiring an Agent disposes of its memory and fences pending writers**
(OD-053 with OD-029, themes F, D, A). When an Agent is deleted or retired, its
working memory, revisions and derived indexes leave ordinary retrieval, a
pending extraction or consolidation is refused by a deletion fence rather than
stored against an orphan, and physical purge completes with pending and
completed evidence under OD-029. Scenario: an Agent is deleted while post-Run
extraction is pending; retrieval returns nothing, the late write is refused,
and an earlier copy keeps its memory under the chosen copy rule.

<a id="letta-lt-3"></a>

**LT-3. A background memory writer's outcome is durable and classified**
(OD-053 automatic extraction, only if admitted; themes D, A, F). Each attempt is
recorded so that a crash, failure, cancellation or partial write neither marks
its source as processed nor reports success before the memory owner commits.
Scenario: extraction over Run 5 fails after one of three entries; Run 5 stays
not fully extracted, a bounded retry does not duplicate the written entry,
extraction for Run 6 does not mark Run 5 covered, and the owner can see the
one committed entry and Run 5's incomplete extraction. A cursor over source
Runs is library-shaped; the retry and visibility policy stays with the consumer.

<a id="letta-lt-4"></a>

**LT-4. Memory revisions stay inside erasure scope** (OD-029 with OD-053, themes
F, C). If memory keeps revisions, undo or a browsable history, every retained
revision is in erasure scope, and undo, revert or re-import cannot reinstate
erased content. Scenario: a person's details are erased from a note with three
earlier revisions; browsing, undo and revert cannot reach the erased text, a
content-free provenance record remains, and a copy exported before erasure is
reported as outside the system's control.

### Approvals and tool outcomes

<a id="letta-lt-5"></a>

**LT-5. A reply to a pending approval never supplies the action's outcome**
(OD-032, with runtime ADR-0091 replies; themes A, B). A reply records only an
enumerated decision. The outcome of an approved action comes only from the
component that executed it; a separately declared caller-executed tool kind
accepts a result only from its bound executor, labelled as caller-supplied.
Scenario: an Agent requests a gated deploy and the reply carries "success"
instead of a decision; the reply is refused, the request stays pending, and
nothing reaches the Agent as the deploy's outcome.

<a id="letta-lt-6"></a>

**LT-6. A cut-off tool call reaches the Agent as outcome-unknown** (OD-032
request identity, with runtime ADR-0006 and ADR-0092; themes A, D). When a
mediated call times out, is cancelled or loses its acknowledgement inside a
turn that continues, the Agent receives a typed "outcome unknown, being
reconciled" result with no retry advice. A repeated call maps to the existing
operation only through a verified recovery binding to its durable identity;
equal payload in the same generation is insufficient. Without that binding,
an ambiguous call stays pending for reconciliation. Distinct admitted additive
operations remain distinct. A call refused before dispatch is "not performed"
and may be issued again. Scenario: a mediated comment call times out after
dispatch; recovery reuses its durable operation through the verified binding,
and no second comment is dispatched.

### Multi-agent and portability

<a id="letta-lt-7"></a>

**LT-7. Whose authority runs a turn that another Agent's message started**
(OD-026 with OD-012 and OD-052; themes B, C). MS-2 settles a person addressing
an Agent. For an Agent acting for principal U whose message reaches an Agent
bound to principal V, decide whether the turn runs under V's binding alone,
under an intersection with U's current grants, or is held or refused when U and
V differ. The record keeps requester and acting principal distinct. Scenario:
Agent A acts for U, who cannot write repository R, and asks Agent B, bound to V
who can, to push a patch; the push follows the selected rule and no effect
exceeds it.

<a id="letta-lt-8"></a>

**LT-8. Multi-recipient messages resolve recipients under the sender's scope**
(OD-026 with OD-012; themes B, C). Recipient sets are resolved within the
sender's Team or Project scope and current grants, never by labels the
recipients' owners can assign, and the resolved set is recorded with the
message. Scenario: an Agent in Project Q labels itself `reviewer`; a message to
all reviewers from Project P does not reach it, and a later label change affects
only later messages.

<a id="letta-lt-9"></a>

**LT-9. An imported definition package never changes existing definitions in
place** (OD-043 with OD-012, only when definition import enters scope; themes
C, E). OD-044 is resolved, so this conditional question refines OD-043's
activation rules and the deferred Paperclip P-9. A package whose tools, MCP
servers or memory share names with existing tenant definitions creates new,
separately identified definitions or is refused; existing Agents keep their
pinned definitions; executable content stays inactive until the OD-043
activation path; any stored credential stays bound to its original
destination.

### Routing (2026-12-05)

| Gap | Current owner record |
| --- | --- |
| LT-1, LT-2, LT-3 | [OD-053](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-053-agent-working-memory.md) |
| LT-4 | [OD-029](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-029-data-retention-and-erasure-policy.md) |
| LT-5, LT-6 | [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) |
| LT-7, LT-8 | [OD-026](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-026-communication-notification-and-attention.md) |
| LT-9 | [OD-043](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-043-extension-lifecycle-catalog-and-hot-update.md) |

A route is a place to decide, not owner acceptance.

### For the universal memory library

Mechanisms Letta implements that do not depend on its product: bounded,
labelled entries with a renderer; a per-entry revision chain with actor
attribution; an optimistic version column (which a library would expose as
caller-supplied compare-and-set); a human-editable, history-preserving
materialization; a passage store with embeddings and filters; recall over an
append-only message log; compaction that respects tool-call boundaries; and
portable export with id remapping. Letta hard-codes product policy that a
library would leave to its consumer: who may write an entry, sharing across
agents, background-writer cadence, which model summarizes, whose identity
appears in history, what deletion cascades to, recall scope and prompt
precedence. This is evidence for the always-on question, not a selection.

### Limits

- Source reading only. Inferences, such as lost updates under concurrency and
  the unawaited voice-memory insert, were not reproduced.
- The audit pins the latest release; upstream main has moved since and may
  differ. Letta Cloud and its front service were not reviewed.
- The round-robin, dynamic and supervisor group managers are unreachable at
  the pin; findings about them carry low weight.
- The [industry study](../studies/agent-runtime-industry-architecture-research.md)
  Letta rows describe the Letta Code App Server, where connection-owned
  approval callbacks disappear; the Letta server stores approval requests
  durably and never expires them. Both can hold.
- Security-relevant classes are summarized without detail on purpose; see the
  disclosure note.

### Review corrections (2026-12-05)

The [initial audit snapshot](https://github.com/agent-teams-ai/engineering-research/blob/287ca35012538560cfc82a04430b452c1702a070/docs/competitors/letta-capability-audit-2026-12-05.md)
overstated failed-window loss, described one committed entry as no contribution,
and treated equal calls in one generation as replay identity. The source
checkpoints cited above support the bounded failure description; LT-3 now
reports partial contribution, and LT-6 follows the
[pinned OD-032 recovery-binding distinction](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/2036153d0588b2c67d4c41f00b926a7bf0f96278/docs/open-decisions/OD-032-last-mile-side-effect-safety.md#agent-originated-commands-and-request-identity-2026-12-03).
No scores or owner routes change; LT-3 and LT-6 remain advisory questions.

## Sources

- [Letta at `11315357`](https://github.com/letta-ai/letta/tree/1131535716e8a31c9a437f8695e25ac98f203a24)
- [Competitor gap synthesis](competitor-gap-synthesis-2026-12-04.md)
- [Mastra audit](mastra-capability-audit-2026-12-05.md)
- [Agent memory study](../studies/agent-memory-multi-agent-architecture-2026-11-30.md)
- [Always-on agents open questions](../studies/always-on-agents-open-questions-2026-12-05.md)
