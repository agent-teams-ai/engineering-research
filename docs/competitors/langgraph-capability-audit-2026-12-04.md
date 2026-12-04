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

**Automated AI-assisted research — advisory proposal for critical human/owner
review; not an accepted ADR, proven product defect, implementation authorization
or qualification claim.**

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

The production Agent Server runtime was not inspected. Claims about lost-worker
handling, scheduling and cancellation below are limited to the published server
code and in-memory runtime; they do not establish production Postgres behavior. LangSmith Deployment editions were
read only from public documentation: Cloud, Hybrid, self-hosted with control
plane, and standalone server. Their control plane and RBAC are not audited.

Excluded because the [runtime durability study](../studies/agent-runtime-durability-research.md)
already covers them: checkpoint conformance, the package dependency split, the
pause-reported-as-error repair, persisted node-name compatibility, and the basic
persistence modes.

Owner snapshots: [orchestrator `34bc6a0`](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/34bc6a0cd2ea0fbdbd7a2b0bb56cfe0c6802a024)
and [runtime `a09439f6`](https://github.com/agent-teams-ai/agent-runtime/tree/a09439f6fdc9489ca560627735105d5d94375e00), plus the open
[agent-teams-orchestrator#133](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/133)
and [agent-runtime#280](https://github.com/agent-teams-ai/agent-runtime/pull/280).
No subject runtime, deployment or probe was executed. Source observations and
inferred consequences have different evidence strength. Deployment configuration
and application composition can change the outcome; the routes below lead to
current owners, while these snapshots preserve the original comparison.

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
  - LangChain's per-invocation call counters are not checkpointed; its separate
    thread counters persist and can enforce configured limits across resumes.
  - Async tasks can set a hard timeout and an idle timeout that progress
    events refresh.
  - Opt-in middleware adds call limits, tool retry and model fallback.
  - These inspected count/time controls do not establish a general semantic
    progress guarantee; an application can supply its own progress policy.

### Agent Server: runs, threads and authority

- **Concurrent input (published server and in-memory runtime).** On a busy
  thread, `multitask_strategy` chooses
  `reject`, `enqueue` (the server default), `interrupt` or `rollback`. Both
  `interrupt` and `rollback` request cancellation of the thread's pending and
  running runs, including other principals' runs where current authorization
  permits it. The inspected in-memory scheduler keeps a cancelled running run
  in that state until its worker finalizes, preventing a new run on that thread
  from being claimed meanwhile. This is not proof that external effects stopped.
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
  - A cron retains its creator's identity string; the scheduler reconstructs
    that context with an empty permission list rather than authenticating the
    original request again. Configured create-run and assistant-read
    authorization handlers still run in the inspected in-memory path.
  - Each fire resolves the assistant's current version.
  - An update changes the payload but keeps the creator.
  - In the in-memory runtime, missed fires collapse into one, and a failed run
    creation is logged and skipped with no record.
- **Webhooks.**
  - The completion payload is the whole run record, including run config. That
    config carries the authenticated user object and forwarded `x-*` request
    headers.
  - The inspected delivery runs in-process with retries, without a persisted
    delivery outbox or generated per-payload signature. The run id remains in
    the payload; configurable headers can authenticate a selected receiver.
    Payload fields and destinations are configurable, so unsigned delivery is
    not evidence that every deployment is unauthenticated.
  - Metadata and cluster-internal addresses are blocked. Private networks are
    allowed unless the operator disables them. Loopback has been denied by
    default since an earlier advisory.
- **Authorization.**
  - The default auth type is `noop`.
  - Under custom authorization, a resource/action without a matching handler
    is allowed. When some handlers are registered, a startup warning identifies
    uncovered paths; a global default-deny handler can close them.
  - Store get, put and delete do not apply a returned filter object, although
    handlers are invoked and can refuse or constrain the request. Search does
    apply returned filters. Graph code receives the selected store directly.
- **Streams.** Joins resume from `Last-Event-ID`. A `gap` event marks missing
  events, and an expired replay ends explicitly.

### Several agents and memory

- **Supervisor.** Each sub-agent receives the full shared message history.
  Hand-back is a fixed graph edge. Parallel tool calls are off by default, and
  each parallel handoff gets a copy of the model message stripped to its own
  call ([handoff.py:26-52](https://github.com/langchain-ai/langgraph-supervisor-py/blob/88859b34017ac3569bbd4a3092c7e77593a0a960/langgraph_supervisor/handoff.py#L26-L52)).
- **Agent names.** Agent identity is the message `name`. The library documents
  that only one provider passes it to the model unless inline naming is on.
- **Swarm parallel calls (inferred, not executed).** The pinned Swarm helper
  returns a parent command with a string target. Graph routing raises on the
  first parent command; this suggests that another handoff or an already
  executed sibling tool's result can be omitted from that update
  ([state.py:1764-1770](https://github.com/langchain-ai/langgraph/blob/6ebd394d4281792d71f4beee720aeb6ef206a9a1/libs/langgraph/langgraph/graph/state.py#L1764-L1770);
  [handoff.py:73-93](https://github.com/langchain-ai/langgraph-swarm-py/blob/794fdb2d970ad4ade931b853498182163553d900/langgraph_swarm/handoff.py#L73-L93)).
  This is composition-specific: ToolNode explicitly combines parent commands
  whose targets are lists of `Send` objects
  ([tool_node.py:917-941](https://github.com/langchain-ai/langgraph/blob/6ebd394d4281792d71f4beee720aeb6ef206a9a1/libs/prebuilt/langgraph/prebuilt/tool_node.py#L917-L941)).
  No concurrent tool effect or lost result was reproduced.
- **Shared authority.** The inspected helper composition shares store, context
  and config. A tool list alone is not an authorization boundary; applications
  may supply stricter ownership and disclosure controls. The remote forwarding
  path includes primitive `configurable` values, which need profile review.
- **Memory store.**
  - The generic item envelope has no dedicated author, Run or source field;
    applications may retain provenance in its value. The inspected Postgres
    upsert uses last-writer-wins for a conflicting key.
  - Semantic index vectors are upserted per field path, and nothing deletes the
    old paths of an updated item
    ([base.py:379-421](https://github.com/langchain-ai/langgraph/blob/6ebd394d4281792d71f4beee720aeb6ef206a9a1/libs/checkpoint-postgres/langgraph/store/postgres/base.py#L379-L421)).
  - Read refresh defaults to enabled but is configurable globally and per
    operation. The pinned Postgres store supports `omit_expired=True` to filter
    expired rows before physical sweeping; with its default `False`, unswept
    expired rows can still be returned
    ([TTL contract](https://github.com/langchain-ai/langgraph/blob/6ebd394d4281792d71f4beee720aeb6ef206a9a1/libs/checkpoint/langgraph/store/base/__init__.py#L545-L562),
    [Postgres reader](https://github.com/langchain-ai/langgraph/blob/6ebd394d4281792d71f4beee720aeb6ef206a9a1/libs/checkpoint-postgres/langgraph/store/postgres/base.py#L245-L292)).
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
3. **Claim serialization in the inspected in-memory scheduler.** A cancelled
   run retains the scheduler's thread claim until its worker finalizes. This is
   evidence for local claim serialization, not a physical-stop guarantee for
   external effects or qualification of ADR-0091 across deployment profiles.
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
4. **Per-invocation limits are not a whole-work budget.** A new invocation,
   including resume, receives a new step allowance. LangChain's untracked
   run counters do not survive checkpoint restore; its thread counters do.
   Inferred risk: an application relying only on per-invocation limits can
   exceed its intended cumulative budget across many short resumes. This is
   not a bypass of a configured thread limit or an independently enforced
   deadline
   ([step allowance](https://github.com/langchain-ai/langgraph/blob/6ebd394d4281792d71f4beee720aeb6ef206a9a1/libs/langgraph/langgraph/pregel/_loop.py#L1943-L1946),
   [untracked channel](https://github.com/langchain-ai/langgraph/blob/6ebd394d4281792d71f4beee720aeb6ef206a9a1/libs/langgraph/langgraph/channels/untracked_value.py#L46-L52);
   LangChain wheel `model_call_limit.py:24-34,97-107,186-193`,
   `tool_call_limit.py:36-50,141-146`).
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
11. **Parallel handoff result loss (inferred).** The inspected string-target
    Swarm path can omit a competing handoff or an executed sibling's result.
    It does not establish loss in every multi-agent or `Send` composition.
12. **Application-owned memory provenance.** The store envelope has no dedicated
    origin field; an application can preserve provenance in the stored value.
    A procedural-memory composition that discards that origin and later promotes
    derived notes to system instructions needs profile-specific qualification.
    The documented pattern does not establish that every store application loses
    provenance or grants those notes instruction authority by default.
13. **Stale embeddings and configured retention.** Field-vector upserts can
    leave vectors for fields removed from a replacement value. With sliding
    expiry enabled, sufficiently frequent reads extend retention. Expired rows
    can remain readable when `omit_expired` is disabled; the pinned Postgres
    implementation offers an explicit read filter. These are profile choices
    and a source-inferred stale-index risk, not a universal erasure failure.

<a id="coverage-against-our-current-owner-decisions"></a>

### Coverage against the pinned owner decisions

Coverage means that owner text addresses the question, including proposed ADRs
and open decisions. It does not establish acceptance, implementation or executed
qualification. Read the current owner record and its status before applying it.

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

These are candidate questions for existing owners, not eight implementation
requirements. Prefer the existing contract or a small qualification case; defer
a question when its callback, memory, hosted or interactive profile is absent.
The owners choose any required contract change and its acceptance evidence.

### Orchestrator

<a id="langgraph-l-1"></a>

**L-1. A recorded rejection stays terminal** (OD-032).
For a selected approval path, preserve the request identity, recorded decision
and policy basis. A later predicate evaluation must not convert a refusal for
that same action into dispatch. Current policy may still tighten a pending
request. Reuse the existing approval lifecycle; a new attempt needs its own
current authority and request identity.

<a id="langgraph-l-2"></a>

**L-2. Approvals that carry modified input** (OD-032; runtime counterpart
ADR-0102). Only a profile that offers edited approvals needs this case. Validate
the edit against the selected tool schema, fixed target and authorized effect
scope before applying it. A different intent needs a new request. Preserve the
requested and executed input under their disclosure policy; refuse an edit that
the provider cannot express. No new general approval subsystem is selected.

<a id="langgraph-l-3"></a>

**L-3. Definition version per trigger occurrence** (OD-049 with OD-044 and
ADR-0100). Retain the effective Team and referenced Agent definition versions.
ADR-0100 already requires an explicit revision-guarded Team edit to adopt an
Agent change; even a narrowing edit cannot silently rewrite a Team. Whether a
trigger pins a Team version or resolves the current authorized Team is still
an owner choice. Version selection cannot widen its standing grant. Existing
authorized delegated management may suffice without a new person prompt for
every version change.

<a id="langgraph-l-4"></a>

**L-4. Outbound completion callbacks** (OD-026 with ADR-0055).
If this capability is selected, qualify the existing notification/effect owner:
a recipient-authorized minimal payload, stable logical delivery identity,
current destination authorization and egress policy, and honest retry/unknown
outcomes. Use its existing durable outbox where durable delivery is promised.
A signed-webhook profile or another qualified authenticated transport can meet
the selected receiver contract; this does not select a new signing service or
global destination registry. Lost acknowledgement is not proven failure or
permission to repeat a non-idempotent effect.

<a id="langgraph-l-5"></a>

**L-5. Handoff release covers admitted effects** (OD-006 with OD-032).
For the selected handoff profile, account for admitted source tool calls through
existing Run and effect owners, retaining terminal or unknown outcomes and
their reconciliation duties. Unknown is not proof of physical release. The
target follows the existing release gate and does not silently inherit unresolved
effects. Competing requests permit at most one authorized handoff; all may be
refused. No new turn coordinator is implied by the source inference.

<a id="langgraph-l-6"></a>

**L-6. Working memory does not acquire instruction authority** (OD-053 with
ADR-0073). If working memory is selected, retain the contribution's derivation,
source restrictions and current access checks. The writing Run's identity does
not remove the lower trust of outside material. Notes cannot create policy,
tools or grants. Promotion uses an authorized immutable-definition edit under
the existing owner rules; it is not an in-place note update or a new required
memory/curation service.

<a id="langgraph-l-7"></a>

**L-7. Derived memory data follows its source revision** (OD-053 with OD-029).
If a selected memory profile uses indexes or summaries, verify the source
revision, access and retention eligibility before a candidate affects a visible
result or model context. Stale candidates are discarded or refreshed; fetching
the current payload alone does not make an old vector's match current.
Physical purge may complete asynchronously under the existing deletion epoch
and owner, with pending/completed evidence and no resurrection on restore.
Choose fixed or sliding expiry explicitly under the applicable retention class;
the upstream defaults do not require a universal prohibition on sliding TTL or
an atomic transaction across every projection.

### Agent runtime

<a id="langgraph-l-8"></a>

**L-8. Budgets across a pending reply and resume** (proposed ADR-0092).
Qualify the selected interactive profile's existing request-bound wait and
liveness observations. A proven wait may suspend attributable silence or
first-progress accounting; it cannot extend an accepted native deadline or an
unrelated active tool. A reply does not erase consumed budget. Reattachment to
the same operation preserves its existing limits; ADR-0091 restart/restore still
invalidates old callbacks and requires recovery of uncertain control state.
This is a bounded profile question, not a universal waiting-state service or a
requirement to implement every progress heuristic.

### Routing (2026-12-04)

| Gap | Current owner record |
| --- | --- |
| L-1, L-2 | [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) |
| L-3 | [OD-049](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-049-trigger-originated-work.md) |
| L-4 | [OD-026](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-026-communication-notification-and-attention.md) |
| L-5 | [OD-006](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-006-initial-aggregate-boundaries.md) |
| L-6, L-7 | [OD-053](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-053-agent-working-memory.md) |
| L-8 | runtime [ADR-0092](https://github.com/agent-teams-ai/agent-runtime/blob/main/docs/decisions/0092-interactive-turn-liveness-budgets.md) |

Proposed sections go to the open
[agent-teams-orchestrator#133](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/133)
and [agent-runtime#280](https://github.com/agent-teams-ai/agent-runtime/pull/280).
A route is not owner acceptance.

### Limits

- Source reading only. The swarm parallel-handoff loss and the stale-answer
  fallback are inferred from code paths, not reproduced.
- The production Agent Server runtime was not inspected. Lost-worker handling,
  cron advancement and thread deletion may differ from the in-memory path.
- LangSmith Deployment control plane, RBAC and hosted defaults are not
  audited. A hosted deployment may set safer auth and webhook options than the
  library defaults.
- LangGraph is a framework. Many risks depend on how an application composes
  it; they are cited for their failure shapes, not as product defects.

### Follow-up source review (2026-12-04)

The [initial audit](https://github.com/agent-teams-ai/engineering-research/blob/6aff0d7fe1c84d614ceb1db54f5455b917389140/docs/competitors/langgraph-capability-audit-2026-12-04.md)
overstated expiry exposure and cumulative-limit behavior. Static re-reading of
the same pinned Postgres, loop and middleware source confirms configurable
expiry filtering and persistent thread limits. This correction also separates
documented coverage and candidate refinements from accepted architecture. No
subject code or vulnerability reproduction was executed; unchanged observations
retain their original evidence limits.

## Sources

Published wheel archives were read statically and their SHA-256 values matched
the PyPI version metadata; nothing from these wheels was installed or executed:

- `langchain-1.5.2-py3-none-any.whl`: `e6c2df67337cae4f13b93460e586084ad8c7c7cfd540d27e2572a96308747a7c`.
- `langgraph_api-0.19.3-py3-none-any.whl`: `bb4cba5b46891559c8bf04d65830141a3929d0e52f34bbd95f1bed9f277b6cb8`.
- `langgraph_runtime_inmem-0.39.0-py3-none-any.whl`: `eab4f0580839ad46f986df209ec96cd23ef32cc3a4dd389137cc3c44c7c43ee7`.

- [LangGraph source at `6ebd394d`](https://github.com/langchain-ai/langgraph/tree/6ebd394d4281792d71f4beee720aeb6ef206a9a1)
- [langgraph-supervisor at `88859b34`](https://github.com/langchain-ai/langgraph-supervisor-py/tree/88859b34017ac3569bbd4a3092c7e77593a0a960)
- [langgraph-swarm at `794fdb2d`](https://github.com/langchain-ai/langgraph-swarm-py/tree/794fdb2d970ad4ade931b853498182163553d900)
- [`langgraph-api` 0.19.3](https://pypi.org/project/langgraph-api/0.19.3/), [`langgraph-runtime-inmem` 0.39.0](https://pypi.org/project/langgraph-runtime-inmem/0.39.0/), [`langchain` 1.5.2](https://pypi.org/project/langchain/1.5.2/)
- [LangGraph memory documentation](https://docs.langchain.com/oss/python/langgraph/memory)
- [LangChain multi-agent documentation](https://docs.langchain.com/oss/python/langchain/multi-agent)
- [LangSmith Deployment documentation](https://docs.langchain.com/langsmith/deployment)
- [Competitor gap synthesis](competitor-gap-synthesis-2026-12-04.md)
