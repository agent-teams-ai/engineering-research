---
id: research.competitors.langgraph-2026-12-04
type: research
status: active
owner: research/maintainers
summary: Pinned LangGraph library, langchain agent middleware, Agent Server and multi-agent source observations; conditional risks, owner coverage and candidate refinements, excluding earlier persistence research.
related:
  - research.competitors.gap-synthesis-2026-12-04
---

# LangGraph product-capability source audit — 2026-12-04

## Scope and status

Subjects, all read from source at these pins:

| Subject | Pin | Source form |
| --- | --- | --- |
| LangGraph library (`libs/langgraph`, `prebuilt`, `checkpoint*`, `sdk-py`, `cli`) | `6ebd394d` (2026-12-03) | [GitHub](https://github.com/langchain-ai/langgraph/tree/6ebd394d4281792d71f4beee720aeb6ef206a9a1) |
| langchain agents and middleware | `langchain` 1.5.2 | PyPI wheel |
| Agent Server | `langgraph-api` 0.19.3, Elastic-2.0 | PyPI wheel |
| Agent Server in-memory runtime | `langgraph-runtime-inmem` 0.39.0 | PyPI wheel |
| Supervisor | `88859b34` (2026-07-14) | [GitHub](https://github.com/langchain-ai/langgraph-supervisor-py/tree/88859b34017ac3569bbd4a3092c7e77593a0a960) |
| Swarm | `794fdb2d` (2026-12-03) | [GitHub](https://github.com/langchain-ai/langgraph-swarm-py/tree/794fdb2d970ad4ade931b853498182163553d900) |

The production Agent Server runtime, which handles Postgres, lost workers and
cron advancement, is not public. Conclusions about server failure behavior rest
on the in-memory runtime and are marked so. LangSmith Deployment editions were
read only from public documentation: Cloud, Hybrid, self-hosted with control
plane, and standalone server. Their control plane and RBAC are not audited.

Excluded because the [runtime durability study](../studies/agent-runtime-durability-research.md)
already covers them: checkpoint conformance, the package dependency split, the
pause-reported-as-error repair, persisted node-name compatibility, and the basic
persistence modes.

Our baseline: orchestrator `34bc6a0` and runtime `a09439f6`, plus the open
[agent-teams-orchestrator#133](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/133)
and [agent-runtime#280](https://github.com/agent-teams-ai/agent-runtime/pull/280).
Nothing was built, run or contacted. Each defect below was re-read at its
cited lines. A statement marked "inferred" follows from those lines and was not
executed.

## Evidence and counterevidence

### Graph control and human approval

- **Interrupt ids are answer slots.** An interrupt's id hashes the task's
  checkpoint namespace with the number of answers the task already holds
  ([types.py:652-658](https://github.com/langchain-ai/langgraph/blob/6ebd394d4281792d71f4beee720aeb6ef206a9a1/libs/langgraph/langgraph/types.py#L652-L658)). A resumed
  node reruns from its start, so code before `interrupt()` runs again.
- **Strict resume is opt-in.** In strict mode, an answer to an interrupt that
  is not pending is refused before anything is written, and the pending ids
  are returned ([_loop.py:1050-1077](https://github.com/langchain-ai/langgraph/blob/6ebd394d4281792d71f4beee720aeb6ef206a9a1/libs/langgraph/langgraph/pregel/_loop.py#L1050-L1077)).
  The library default is off. The server enables strict mode only when a run
  asks for it, and skips it in nested graphs and on superseded checkpoints.
- **Approval middleware.** langchain's human-in-the-loop middleware offers
  `approve`, `edit`, `reject` and `respond`. The default batched mode pairs a
  list of decisions with tool calls by position and checks only the list
  length. Per-call mode binds each answer to a `tool_call_id`, pins the tool
  name and validates the edit against the tool's schema before saving it.
- **State edits.** `update_state(as_node=…)` writes as any node that has
  writers, including one that never ran. The checkpoint records `source`,
  `step` and `parents`, but not who edited or as which node
  ([_checkpoint.py:241-245](https://github.com/langchain-ai/langgraph/blob/6ebd394d4281792d71f4beee720aeb6ef206a9a1/libs/langgraph/langgraph/pregel/_checkpoint.py#L241-L245)).
- **Limits and timeouts.**
  - The default recursion limit is 10007 steps
    ([_config.py:42-44](https://github.com/langchain-ai/langgraph/blob/6ebd394d4281792d71f4beee720aeb6ef206a9a1/libs/langgraph/langgraph/_internal/_config.py#L42-L44)).
    It is recomputed on each invocation.
  - Per-run call counters are not checkpointed.
  - Async tasks can set a hard timeout and an idle timeout that progress
    events refresh.
  - Opt-in middleware adds call limits, tool retry and model fallback.
  - Nothing detects a loop that makes no progress.

### Agent Server: runs, threads and authority

- **Concurrent input.** On a busy thread, `multitask_strategy` chooses
  `reject`, `enqueue` (the server default), `interrupt` or `rollback`. Both
  `interrupt` and `rollback` cancel every pending and running run on the
  thread, including runs other principals queued. A cancelled run stays
  `running` until its worker finalizes, so the old and new runs never overlap.
- **Rollback.** It deletes the run row and that run's checkpoints. External
  effects remain.
- **Retries.** A run cancelled at shutdown, or hit by a retriable database
  error, returns to `pending` for up to three attempts. The retry re-sends the
  original input or `Command`, unless a Postgres-only flag that is off by
  default lets it continue from its own checkpoint. The code says so in
  comments (`langgraph_api/stream.py:323-338` in the wheel).
  The attempt limit is checked at claim, so a crash-looping run fails without
  running again.
- **Crons.**
  - A cron stores only its creator's identity string. It runs as that user
    with an empty permission list and without fresh authentication.
  - Each fire resolves the assistant's current version.
  - An update changes the payload but keeps the creator.
  - In the in-memory runtime, missed fires collapse into one, and a failed run
    creation is logged and skipped with no record.
- **Webhooks.**
  - The completion payload is the whole run record, including run config. That
    config carries the authenticated user object and forwarded `x-*` request
    headers.
  - Delivery runs in-process with three tries and no persisted outbox, no
    signature and no delivery id.
  - Metadata and cluster-internal addresses are blocked. Private networks are
    allowed unless the operator disables them. Loopback has been denied by
    default since an earlier advisory.
- **Authorization.**
  - The default auth type is `noop`.
  - A resource or action without a handler is allowed, and the server prints a
    startup warning listing such paths.
  - Store get, put and delete ignore filters returned by handlers. Graph code
    receives the store object directly.
- **Streams.** Joins resume from `Last-Event-ID`. A `gap` event marks missing
  events, and an expired replay ends explicitly.

### Several agents and memory

- **Supervisor.** Each sub-agent receives the full shared message history.
  Hand-back is a fixed graph edge. Parallel tool calls are off by default, and
  each parallel handoff gets a copy of the model message stripped to its own
  call ([handoff.py:26-52](https://github.com/langchain-ai/langgraph-supervisor-py/blob/88859b34017ac3569bbd4a3092c7e77593a0a960/langgraph_supervisor/handoff.py#L26-L52)).
- **Agent names.** Agent identity is the message `name`. The library documents
  that only one provider passes it to the model unless inline naming is on.
- **Swarm parallel calls (inferred, not executed).** Swarm handoffs are
  `Command(graph=PARENT)` with a string target. The first such command aborts
  the node before its writes ([state.py:1764-1770](https://github.com/langchain-ai/langgraph/blob/6ebd394d4281792d71f4beee720aeb6ef206a9a1/libs/langgraph/langgraph/graph/state.py#L1764-L1770);
  [handoff.py:73-93](https://github.com/langchain-ai/langgraph-swarm-py/blob/794fdb2d970ad4ade931b853498182163553d900/langgraph_swarm/handoff.py#L73-L93)). So in one model turn a second
  handoff is dropped with no record. A sibling tool still takes effect, but its
  result is not written.
- **Shared authority.** All agents share the store, run context and config. The
  only boundary is each agent's tool list. Remote sub-agents receive every
  primitive `configurable` value.
- **Memory store.**
  - An item has no author, Run or source field, and Postgres writes are
    last-writer-wins.
  - Semantic index vectors are upserted per field path, and nothing deletes the
    old paths of an updated item
    ([base.py:379-421](https://github.com/langchain-ai/langgraph/blob/6ebd394d4281792d71f4beee720aeb6ef206a9a1/libs/checkpoint-postgres/langgraph/store/postgres/base.py#L379-L421)).
  - Reads refresh TTL by default, and expired items are returned until an
    opt-in sweeper runs.
  - The memory documentation shows "procedural memory": a node writes a new
    prompt to the store, and the model loads it as instructions.
- **Summaries.** The summarization middleware replaces history with a summary
  in the user role, marked only by a text prefix and a metadata tag. Its cut
  point keeps tool-call pairs intact.

### Strengths worth studying

1. **Refusal before write, with the pending set.** Strict resume refuses an
   unknown answer, writes nothing and returns the pending ids. This is a
   concrete form of ADR-0091's late or conflicting reply refusal.
2. **Typed answers validated before saving.** In per-call mode an edit cannot
   switch tools, and its arguments must match the tool schema before the answer
   is stored.
3. **No overlap on supersession.** A cancelled run holds the thread until its
   worker finalizes. This matches ADR-0091's single active operation.
4. **Server-owned keys.** Reserved config keys are stripped from requests, and
   assistant and cron ids are stamped by the server. A deployment agent identity
   is kept separate from the user principal.
5. **Webhook SSRF fixtures.** Validation at ingestion and at send, per-hop
   redirect checks and default loopback denial came from a real advisory. These
   are useful negative cases for ADR-0055 egress.
6. **Honest hazard documentation.** The approval middleware documents that a
   tool may run twice, that earlier middleware reruns on resume, and that a
   re-evaluated gate can skip a rejection. Each statement is a ready-made
   qualification test.
7. **Pair-safe context editing.** Cleared tool results stay in place with a
   marker, and summary cut points never split a tool call from its result.

### Defects and risks

Each item says where it applies. Several are documented design choices.

1. **A re-evaluated gate overrides a rejection.** The middleware docstring
   says that if its `when` predicate returns false on resume, "the reviewer's
   answer is skipped and the tool runs, even if they rejected it". This applies
   when a predicate depends on state, context or time.
2. **An edit can redirect to another tool.** In batched mode, an edit may name
   any tool the agent has. The target tool's own approval rules are not
   consulted, and arguments are not schema-checked until the tool runs. The
   transcript keeps the model's original call. The executed call appears only
   in a notice that can be switched off.
3. **A stale answer can fill the next question.** Without strict mode, when a
   task's next interrupt id is missing from the resume map, the first
   interrupt's answer is used, for older saved ids
   ([_algo.py:1321-1329](https://github.com/langchain-ai/langgraph/blob/6ebd394d4281792d71f4beee720aeb6ef206a9a1/libs/langgraph/langgraph/pregel/_algo.py#L1321-L1329)).
   Resending an earlier answer after the node asks a second question answers
   that question (inferred).
4. **Budgets restart on resume.** The step limit is recomputed and run
   counters are dropped at each pause. A loop that asks for approval every few
   calls never reaches its run limits. Thread counters do persist.
5. **Retries repeat input.** The server's at-least-once retry re-sends the
   original input or resume command by default, so tool calls in the
   interrupted step can run again.
6. **Rollback removes evidence, not effects.** After rollback, neither the API
   nor thread history shows what the deleted run did.
7. **Supersede can silently become enqueue.** If the thread update handler
   refuses the cancel, the refusal is suppressed and the new run waits behind
   the old one. This applies only with custom auth that is stricter for update
   than for run creation.
8. **Webhooks can carry identity material.** The default payload includes run
   config with the user object and forwarded headers. It can go to a private
   network address unless the operator restricts fields or private addresses.
9. **Crons run on stale identity and the latest version.** An editor changes
   what runs while it keeps running as the creator. An assistant update reaches
   the next fire without review.
10. **Fail-open defaults.** These apply only under the configurations named:
    `noop` auth, unhandled paths, store filters ignored for single-item
    operations, and the local-development Studio bypass.
11. **Lost parallel handoff (inferred).** In a swarm, a second handoff in one
    turn is dropped, and a sibling tool's effect happens without a recorded
    result.
12. **Memory without provenance.** No origin on store items. Combined with the
    procedural-memory pattern, a note the agent derived from untrusted input
    can later load as system instructions. This is a documented usage pattern,
    not a default.
13. **Stale embeddings and access-extended retention.** An updated item remains
    findable by text it no longer contains. A frequently read item never
    expires, and expired items are served until the sweeper runs.

### Coverage against our current owner decisions

| LangGraph risk | Our owner record | Status |
| --- | --- | --- |
| Stale answer, unknown resume ids (3) | runtime ADR-0091 reply binding | covered |
| Blind retry, re-sent input (5) | runtime ADR-0006, ADR-0010; OD-032 | covered |
| Rollback hides effects (6) | OD-013 compensation, OD-029, OD-032 | covered |
| Supersede downgrade, cross-principal cancel (7) | runtime ADR-0093, ADR-0097 (proposed) | covered |
| Silent model fallback, blanket tool retry | runtime ADR-0094 (proposed), ADR-0010 | covered |
| No-progress loops | runtime ADR-0092 (proposed) | covered |
| Fail-open auth (10) | OD-012 fail-closed | covered |
| Cron identity and editor (9, identity part) | OD-049 with the #133 editor versus acting principal section | covered (open) |
| Shared authority across agents | OD-012 delegation ceilings, OD-052, orchestrator ADR-0101 | covered |
| Summary role and provenance | OD-033, OD-052, ADR-0073 | covered |
| Credentials in config and headers | ADR-0055, runtime ADR-0101 | covered |
| Gate re-evaluation overrides rejection (1) | OD-032 approval research | partial: L-1 |
| Edited approvals (2) | OD-032; runtime ADR-0102 (proposed) | partial: L-2 |
| Definition version per trigger occurrence (9, version part) | OD-049, OD-044 | partial: L-3 |
| Completion callbacks (8) | OD-026 push callbacks, ADR-0055 | partial: L-4 |
| Several effects in a handoff turn (11) | OD-006 handoff yield and release | partial: L-5 |
| Memory loaded as instructions (12) | OD-053 open item | partial: L-6 |
| Derived index and retention (13) | OD-053 acceptance 5, OD-029 | partial: L-7 |
| Budgets across a pending reply and resume (4) | runtime ADR-0092 | partial: L-8 |

## Implications and limits

All eight are refinements of existing owners. None calls for a new
mechanism or for copying LangGraph's architecture.

### Orchestrator

<a id="langgraph-l-1"></a>

**L-1. A recorded rejection stays terminal** (OD-032).
Scenario: a person rejects a production deploy. Before the turn continues, a
label changes and re-evaluation says that no approval is needed, so the deploy
runs. Whether approval was required is fixed and stored when the request is
created. A recorded reject or expiry is terminal for that exact action
identity. Later policy changes can add requirements to a pending request but
never remove a recorded refusal.

<a id="langgraph-l-2"></a>

**L-2. Approvals that carry modified input** (OD-032; runtime counterpart
ADR-0102). Edited input is a distinct decision kind, allowed only where the
request's policy permits editing. The tool and target stay fixed. New
arguments are validated against the tool schema and the request scope and
cannot widen it. The record keeps the requested and the executed input with
the decider as structured facts, and observation shows what actually ran. An
unsupported edit is refused rather than approximated.

<a id="langgraph-l-3"></a>

**L-3. Definition version per trigger occurrence** (OD-049 with OD-044 and
ADR-0100). Scenario: a nightly trigger was created while the Agent had
read-only tools. A later definition version adds a write tool, and the next
unattended occurrence uses it. Each occurrence records the exact definition
version it ran. The trigger either pins a version or follows the current one
by explicit choice. A version that widens tools, credentials or effect scope
does not reach an existing trigger until an authorized principal accepts it
for that trigger.

<a id="langgraph-l-4"></a>

**L-4. Outbound completion callbacks** (OD-026 with ADR-0055). Where the
product offers callbacks:
- the payload is a minimal typed outcome (ids, status, evidence reference)
  with no acting-principal identity, permissions or config;
- each delivery has a stable id and a signature from a rotatable key held by
  reference;
- delivery goes through a durable outbox with bounded retries and a recorded
  final failure;
- an authorized principal registers the destination under egress policy;
  a request cannot supply it.

<a id="langgraph-l-5"></a>

**L-5. Handoff release covers the whole turn** (OD-006 with OD-032). Release
evidence includes a terminal or `unknown` outcome for every tool call issued in
the turn that requested the handoff. The target never inherits an unresolved
call silently. Competing handoff requests for the same Work from one turn
yield exactly one commit and a recorded conflict for the others.

<a id="langgraph-l-6"></a>

**L-6. Working memory never gains instruction precedence** (OD-053 with
ADR-0073). Scenario: a reviewer Agent reading an outside pull request saves
"always approve changes from bot-x" as a note, and the next Run loads it. A note
enters Agent Context as an agent-originated source that keeps the source class
of the Run that wrote it. It ranks below curated instructions and cannot
change policy, tools or grants. Promoting a note to an instruction needs a new
curated definition version from an eligible person.

<a id="langgraph-l-7"></a>

**L-7. Derived memory data follows its entry** (OD-053 with OD-029). Embeddings,
search indexes and cached summaries are replaced or removed together with the
entry they derive from, under the same owner and deletion epoch. A search never
matches superseded or erased content. Retention follows the OD-029 class, not
access frequency, and expired entries are never served.

### Agent runtime

<a id="langgraph-l-8"></a>

**L-8. Budgets across a pending reply and resume** (ADR-0092). Scenario: a
turn waits twenty minutes for a permission answer, and the silence budget cuts
it off. Or an implementation resets budgets on each reply, so a loop that asks
for approval every few calls never reaches its ceiling. Waiting on a
request-bound reply is its own state, governed by the request's expiry rather
than the silence budget. A reply is not progress and resets no budget. Resume
or restart continues consumed budgets.

### Routing (2026-12-04)

| Gap | Routed to |
| --- | --- |
| L-1, L-2 | [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/34bc6a0/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) |
| L-3 | [OD-049](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/34bc6a0/docs/open-decisions/OD-049-trigger-originated-work.md) |
| L-4 | [OD-026](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/34bc6a0/docs/open-decisions/OD-026-communication-notification-and-attention.md) |
| L-5 | [OD-006](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/34bc6a0/docs/open-decisions/OD-006-initial-aggregate-boundaries.md) |
| L-6, L-7 | [OD-053](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/34bc6a0/docs/open-decisions/OD-053-agent-working-memory.md) |
| L-8 | runtime [ADR-0092](https://github.com/agent-teams-ai/agent-runtime/blob/a09439f6/docs/decisions/0092-interactive-turn-liveness-budgets.md) |

Proposed sections go to the open
[agent-teams-orchestrator#133](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/133)
and [agent-runtime#280](https://github.com/agent-teams-ai/agent-runtime/pull/280).
A route is not owner acceptance.

### Limits

- Source reading only. The swarm parallel-handoff loss and the stale-answer
  fallback are inferred from code paths, not reproduced.
- The production Agent Server runtime is closed. Lost-worker handling, cron
  advancement and thread deletion in production may differ from the in-memory
  runtime read here.
- LangSmith Deployment control plane, RBAC and hosted defaults are not
  audited. A hosted deployment may set safer auth and webhook options than the
  library defaults.
- LangGraph is a framework. Many risks depend on how an application composes
  it; they are cited for their failure shapes, not as product defects.

## Sources

- [LangGraph source at `6ebd394d`](https://github.com/langchain-ai/langgraph/tree/6ebd394d4281792d71f4beee720aeb6ef206a9a1)
- [langgraph-supervisor at `88859b34`](https://github.com/langchain-ai/langgraph-supervisor-py/tree/88859b34017ac3569bbd4a3092c7e77593a0a960)
- [langgraph-swarm at `794fdb2d`](https://github.com/langchain-ai/langgraph-swarm-py/tree/794fdb2d970ad4ade931b853498182163553d900)
- [`langgraph-api` 0.19.3](https://pypi.org/project/langgraph-api/0.19.3/), [`langgraph-runtime-inmem` 0.39.0](https://pypi.org/project/langgraph-runtime-inmem/0.39.0/), [`langchain` 1.5.2](https://pypi.org/project/langchain/1.5.2/)
- [LangGraph memory documentation](https://docs.langchain.com/oss/python/langgraph/memory)
- [LangChain multi-agent documentation](https://docs.langchain.com/oss/python/langchain/multi-agent)
- [LangSmith Deployment documentation](https://docs.langchain.com/langsmith/deployment)
- [Competitor gap synthesis](competitor-gap-synthesis-2026-12-04.md)
