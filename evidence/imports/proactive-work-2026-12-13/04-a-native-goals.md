# Research continuation IV-A — native goals, planning authority and continuation ownership (2026-12-13)

**Status: open, non-normative research.** Extends [III-A](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/176#issuecomment-7677547866), [III-B](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/176#issuecomment-7677576419), [III-C](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/176#issuecomment-7677623374). Re-read Orchestrator at `e0019cbd511537deea1a516fc84593ce7a5bf1e8` and Runtime at `d885694b5cabe1f09b3df9f137b36cedd23ff8a4`. Runtime README retains the owner's explicit pause; no Runtime changes, provider executions, new CI or product implementation. Research and comparisons only. No mechanism or public type accepted by this report.

## 1. Material refinement: do not rebuild the native multi-turn goal loop

The previous B0 native baseline must now explicitly include provider-native goal continuation, not only one agent turn. Codex and Claude Code already expose different ways to persist or restore a finite objective and continue toward it. This changes the possible minimum Orchestrator integration substantially.

### Codex: source-backed observations

- [Official Goals cookbook (2026-05-09)](https://developers.openai.com/cookbook/examples/codex/using_goals_in_codex) describes a thread-scoped persisted objective, idle-boundary continuation and user/system-controlled lifecycle/budget. This is a documented provider capability, not independent evidence of fulfillment.
- [App Server protocol, Manage a thread goal](https://learn.chatgpt.com/docs/app-server#manage-a-thread-goal) documents read/set/clear and goal updates, objective limit and accounting semantics. A replacement objective resets its native usage account; an update to the current nonterminal objective can preserve it. This is a major reason not to equate native usage with an Orchestrator lifetime or policy budget.
- At inspected upstream commit `52c2762786b45d64fad34cde2c0611208e4af008`, [thread goal state](https://github.com/openai/codex/blob/52c2762786b45d64fad34cde2c0611208e4af008/codex-rs/state/src/model/thread_goal.rs) has active, paused, blocked, usage-limited, budget-limited and complete statuses, native goal/thread identity, objective, token/time counters. Native terminal means native lifecycle, not Work terminal.
- [Continuation implementation](https://github.com/openai/codex/blob/52c2762786b45d64fad34cde2c0611208e4af008/codex-rs/ext/goal/src/runtime.rs#L516-L627) obtains a goal-state permit across the read/start window, checks persisted deferral, tool availability, live thread and active goal, uses start-if-idle admission and identifies the accepted turn for accounting. This demonstrates the native owner already handles important local coordination. It also deliberately returns without continuation when prerequisites are unavailable. Do not infer eventual distributed recovery or unconditional action.
- [Native update tool](https://github.com/openai/codex/blob/52c2762786b45d64fad34cde2c0611208e4af008/codex-rs/ext/goal/src/tool.rs#L285-L356) lets the model request complete, blocked or pause according to its tool contract; the inspected handler updates native state, not an independently authenticated product criterion evaluation. Treat a native complete event as a completion proposal or observation for the selected product profile, never proof of ADR-0072 readiness. Do not change the native provider's contract.
- [Native accounting](https://github.com/openai/codex/blob/52c2762786b45d64fad34cde2c0611208e4af008/codex-rs/ext/goal/src/accounting.rs) and [continuation steering](https://github.com/openai/codex/blob/52c2762786b45d64fad34cde2c0611208e4af008/codex-rs/ext/goal/src/steering.rs) are existing native implementations of local accounting/orientation. Do not duplicate them in Run merely to make a uniform dashboard. Consume only qualified relevant observations and maintain the independently owned consumption/authorization boundary.

These are source reads at a precise upstream revision; they do not mean our pinned provider version supports these mechanisms, that AR exposes them, or that this source revision has passed our conformance.

### Claude Code: documented different semantics

[Official goal documentation](https://code.claude.com/docs/en/goal) describes a session-scoped prompt-based Stop hook using a small model. Its evaluator works from conversation evidence, does not independently inspect files or execute commands, and can find a goal met, not yet met, or impossible. Restoring a goal resets its native turn count/timer. A lack of tool progress can stop the loop while the goal stays set. The native evaluator and the tool activity guard are not independent external proof or a hard organization-wide quota.

[Official hook reference](https://code.claude.com/docs/en/hooks#stop) distinguishes Stop, user interruption, StopFailure, task-completion hooks, background activity and scheduled wakeups. A Stop hook is one native mechanism, not a universal external control or guarantee that all execution stopped. The documented continuation cap resets upon tool activity; a tool call alone is not useful product progress. The separate evaluation can reduce one executor's optimism but cannot establish independent evidence or eliminate correlated mistakes. No need to add a second mandatory evaluator solely because a provider uses an internal one. No blanket hook or permission-mode change proposed.

### ACP protocol evolution: acceptance, work and background activity

[ACP v2 overview](https://github.com/agentclientprotocol/agent-client-protocol/blob/6cfd016aa671d049c7ae35a0354f09b68168050c/docs/protocol/v2/overview.mdx) and [migration](https://github.com/agentclientprotocol/agent-client-protocol/blob/6cfd016aa671d049c7ae35a0354f09b68168050c/docs/protocol/v2/migration.mdx), inspected upstream `6cfd016aa671d049c7ae35a0354f09b68168050c`, explicitly separate prompt insertion acknowledgement from foreground end, support keyed prompt retries while the receiver retains the key, and report current foreground state. Agent-initiated work can occur without a synthetic user prompt. Idle may coexist with background activity; a missing/unknown stop reason cannot prove success. A forgotten idempotency key or omitted replayed user message cannot prove non-insertion. Versions and experimental capabilities must be negotiated separately.

This is especially relevant to a provider-neutral continuation policy: the product must never infer Work completion from request response, nor assume one prompt request is the causal origin of all native work. Compare an already-running native continuation, an idle session with background work, an admitted new product input and an uncertain input admission. Preserve exact target/session generation and product authority. Do not infer actual provider support from upstream protocol text.

The current [Runtime OpenCode ACP characterization](https://github.com/agent-teams-ai/agent-runtime/blob/d885694b5cabe1f09b3df9f137b36cedd23ff8a4/docs/spikes/opencode-acp-1-18-25-contract-validation.md) is explicitly bounded ACP v1 contract-only evidence; actual v2 is rejected there as unsupported. It must not silently acquire v2 qualification. The current [Runtime ADR-0104](https://github.com/agent-teams-ai/agent-runtime/blob/d885694b5cabe1f09b3df9f137b36cedd23ff8a4/docs/decisions/0104-portable-continuation-context-application-design.md) remains design only. No Runtime work until explicit owner GO.

### Newly relevant no-turn context candidate

[Codex App Server](https://learn.chatgpt.com/docs/app-server#inject-items-into-a-thread) documents `thread/inject_items` as appending model-visible history without starting a user turn. The inspected [upstream test](https://github.com/openai/codex/blob/52c2762786b45d64fad34cde2c0611208e4af008/codex-rs/app-server/tests/suite/v2/thread_inject_items.rs#L615-L730) uses a mock response server and checks persisted injected history before a later turn. This makes the method worth future capability comparison for ADR-0104/ADR-0119, not a proof of our contract or a reason to change an accepted design. Existing design requires actual target-bound application of the exact applicable context, source provenance, no model turn/tool activity, bounded fit, authority and recovery from lost ACK. Upstream append behavior and native receipt are not equivalent to a qualified product manifest apply operation. Raw model-history items must never become an unrestricted external interface or confer additional privilege; the existing trusted adapter and source admission boundary must preserve provenance. Investigate exact supported version, allowed representation, readback, duplicate/reconnect behavior, unexpected output, lost ACK, generation changes and compaction under authorized future qualification. No new raw-history API exposed by Orchestrator.

## 2. Distinguish who proposes actions from who starts the next execution

Previous axes A (custody) and B (reasoning strategy) remain independent. Add a third axis: **native continuation admission ownership**. A deterministic or intelligent decision does not itself imply who is allowed to cause another turn.

| Candidate execution profile | Next-turn owner | What Orchestrator still owns | Rejecting condition |
| --- | --- | --- | --- |
| N0: native single/long turn, no native goal | Qualified normal execution admission | Work/Run authority, evidence, waits and settlement | A model turn finishes while authorized eligible Work is silently abandoned |
| N1: qualified native goal, bounded by current product execution envelope | Native harness within its admitted session/profile | Current authority and budget, product pause/stop, evidence applicability, outstanding cross-context obligations, recovery | Native continuation cannot be bounded, observed, suspended or fenced sufficiently; no reliable control over in-flight effects |
| N2: Run-owned explicit continuation, native auto-continuation not active for that scope | Existing Run activation owner via AR | Same product authority plus cause/wait/dispatch custody | Lost or duplicate next-turn admission; empty reminders; unnecessary overhead versus N1 |
| N3: explicit controlled transition between N1/N2 | One selected owner per generation; no overlap without separately proved disjoint scope | Original effects and context, durable transition/cutoff, exact native observation | Both start a new execution from the same eligible obligation, or handover drops an uncertain effect |

These are research alternatives, not new public enum values, a new aggregate or automatic fallback. Provider-native loop can be a material simplification if the exact runtime profile exposes appropriate control. If a native goal cannot be suspended under current product scope without ambiguous effects, the profile cannot claim that guarantee; do not compensate by secretly running another loop.

The product should coordinate at the level of admitted action scope, not intercept every provider reasoning step. Both modes may receive new evidence, but delivering a message, applying context, and requesting a new turn are distinct operations. When the user corrects scope, freezes execution or changes grants, old continuation authority and prepared input must follow existing cutoff policies. Do not route an unsupported native operation through a generic text command and claim equivalent safety.

Research question: can the existing typed Run policy snapshot and qualified Runtime capability express N1/N2 with one current activation owner and no second persisted goal? Prefer proving that over adding a generic goal ledger. If the exact mode is unsupported, use a truthful limited profile and ordinary admitted mechanisms; no automatic cross-provider switch adopted.

### 2.1 Specific comparative controls

Use one prospective task, same authentic Work requirements, same authorized environment, comparable provider/model and budget. Compare native single turn, native goal, externally owned bounded continuation (no native goal), and only if needed a controlled handover. Same oracle and outcome promise. Measure native auto-turn count, externally requested turns, accepted tool/action effects, semantic completion, missed work, empty wake, cost and recovery. Record why continuation was not admitted, not just time since a message.

- Native goal reports complete while a mandatory actual criterion fails: Work remains unresolved under its plan. Compare targeted independent evidence, not forced repeated per-turn model assessments.
- Native budget-limited, paused, blocked, usage-limited and unavailable sessions: distinct provider observations mapped to current product obligations; no automatic resume or budget replenishment.
- Native goal is replaced or its native timer resets: lifetime consumption/authority stays independently accounted; do not create fresh policy budget from a replacement string.
- Native already scheduled a turn when external cause arrives: no duplicate external submission based on stale idle. Apply the selected owner/generation admission and current observations.
- User correction races automatic start, and late result follows stop: exact current control boundary and evidence disposition, not a stop-marker guessed from chat.
- Native background activity continues after foreground idle: occupancy/closure and effect custody remain separate.
- Reconnect loses prompt acknowledgement or native result: preserve original identity and qualifying readback; unsupported replay/expired key stays unknown.
- Provider capability is removed during upgrade: previously admitted effects remain owned; new admissions see supported capability or typed unsupported, not silent fallback.
- Native goal is genuinely useful for a single task but no standing obligation exists: no need for an organization-level goal aggregate merely to use N1.

## 3. Planning must have its own semantic question, not its own unnecessary service

[OD-055](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e0019cbd511537deea1a516fc84593ce7a5bf1e8/docs/open-decisions/OD-055-plan-first-execution.md) already compares ordinary Work/artifacts, exact approved-revision binding and a dedicated versioned plan only if justified. This must be explicitly connected to OD-027 and OD-033. Distinguish:

- the authentic owner outcome and explicit constraints;
- a cognitive working plan, editable as the agent learns within existing authority;
- a user/policy-selected approval binding to an exact plan where required;
- immutable Run policy/topology snapshot (not a mutable list of tasks);
- CompletionPlanRevision (typed gates and required proof), not the implementation plan;
- the immutable completion candidate and its evaluation.

An executor may discover that its proposed method was mistaken and change a private plan without requesting permission for ordinary permitted actions. This does not authorize changing the promise, a selected mandatory method, cost ceiling or granted effects. Conversely, a plan approval does not assert that the original request was exhaustively captured or that the plan is implemented. A plan may be ineligible after material scope change without every nonmaterial edit invalidating all evidence. Resolve exact materiality and approval-binding policy in the existing owners; do not implement arbitrary inference of authorization from a changed plan.

Compare direct native work, optional native plan, exact artifact/approval reuse, and dedicated plan identity only if the existing artifact owner cannot express required invariants. A complex multi-agent task with genuine dependencies may benefit from a planner, but the plan-first user/policy guarantee and cognitive planner benefit are not equivalent experiments. [Google Research scaling study](https://research.google/blog/towards-a-science-of-scaling-agent-systems-when-and-why-agent-systems-work/) reports distinct effects of multi-agent coordination on parallelizable and sequential tasks in its evaluated configurations; do not transfer those reported performance values to our product. Qualify optional coordinator only on tasks with actual coordination need. The native goal/plan mechanisms reduce the motivation to create a mandatory second planner and universal task graph.

## 4. Updated evidence-routing table

| New detail | Existing decision/owner | Unresolved before implementation |
| --- | --- | --- |
| Native goal vs external start authority | OD-004, OD-005, OD-033, Run/Runtime | Exact profile, native lifecycle evidence, independent control/cutoff, mode handoff |
| Native goal reports completion | ADR-0072 / OD-027 | Applicable typed evidence and independent semantic qualification |
| Native goal budget reset or model/tool-spawn fanout | Consumption Governance and OD-033 | Exact spend attribution/debit/remaining authorization, prevent renewal by replay or text changes |
| Native no-turn history addition | ADR-0119 / Runtime ADR-0104 | Exact semantic application/representation and qualified actual adapter, not API-name match |
| Native ACP protocol v2 | OD-004 / Runtime owner | Versioned qualification, receipt retention, foreground/background separation; current pause |
| Authentic plan and approval vs implementation and completion | OD-055, OD-027, OD-012 | Exact revision/scope and changed-policy applicability |
| Source/cognitive follow-up | Agent Context / Attention / Run | Relevant source and current manifest; do not add parallel cognition per native event |

No change to existing owner boundaries, actual version pins, Runtime pause, provider approval or implementation readiness. A high-value new comparison is the N0/N1/N2 native-goal ablation before any B3 combined cognitive coordinator investment. The research hypothesis is not that all providers are equivalent; it is that the minimum qualified integration should reuse their native capabilities while preserving the existing product commitments.