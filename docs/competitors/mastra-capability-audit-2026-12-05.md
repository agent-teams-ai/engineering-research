---
id: research.competitors.mastra-2026-12-05
type: research
status: active
owner: research/maintainers
summary: Pinned Mastra workflow, suspend/resume, approval, schedule, tool, MCP, auth, channel, sandbox, multi-agent, memory and signal source observations; security-relevant classes summarized without detail, owner coverage and five candidate refinements.
related:
  - research.competitors.dify-2026-12-04
  - research.competitors.gap-synthesis-2026-12-04
---

# Mastra product-capability source audit — 2026-12-05

**Automated AI-assisted research — advisory proposal for critical human/owner
review; not an accepted ADR, proven product defect, implementation authorization
or qualification claim.**

## Scope and status

Subject: [Mastra](https://github.com/mastra-ai/mastra), a TypeScript agent
framework, read from source at the `@mastra/core@1.87.0` release tag
[`baae9ca4`](https://github.com/mastra-ai/mastra/tree/baae9ca4c343e12914a3d6b9004e6b35f03a203a)
(2026-12-02). Areas read:

| Area | Paths |
| --- | --- |
| Workflow engine, suspend/resume, recovery | `packages/core/src/workflows`, `packages/server/src/server/handlers` |
| Tool approval in the agent loop | `packages/core/src/loop`, `packages/core/src/agent` |
| Schedules and background tasks | `packages/core/src/workflows/scheduler`, `packages/core/src/background-tasks` |
| Durable backends | `workflows/inngest`, `workflows/temporal` (experimental) |
| Tools, MCP client and stored MCP clients | `packages/core/src/tools`, `packages/mcp`, `packages/editor` |
| Server auth, tenancy, enterprise authorization | `packages/server`, `packages/_internals/auth` (`ee/`) |
| Channels, sandboxes, code mode | `packages/core/src/channels`, `packages/core/src/workspace`, `packages/core/src/tools/code-mode` |
| Supervisor delegation, A2A, signals | `packages/core/src/agent`, `packages/core/src/a2a`, `docs/.../signals` |
| Memory, processors, guardrails | `packages/memory`, `packages/core/src/processors` |

Code under any `ee/` directory is under a separate enterprise licence; findings
that depend on it are marked **[EE]**. Many guarantees depend on configuration
(auth, a resource mapper, enterprise authorization) or on what the storage
backend supports (compare-and-set, run fencing). Each risk below names its
condition.

**Disclosure note.** Some observations about stored MCP client configuration,
approval routes and schedule ownership look like security defects in Mastra
itself in some configurations. This page describes them only as problem
classes, without file references, and none was reproduced.

Owner snapshots: [orchestrator `c9ef64d`](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0)
and [runtime `bb17ed69`](https://github.com/agent-teams-ai/agent-runtime/tree/bb17ed693c88440f4891b3eacf6edbc922633b5f).
Gaps already routed by the [gap synthesis](competitor-gap-synthesis-2026-12-04.md)
and its addenda are not raised again. Source was read statically; nothing was
built, run, installed or contacted.

## Evidence and counterevidence

### Workflows, suspend and resume

A resume takes a compare-and-set `suspended` to `running` claim before the
engine runs and rolls it back only when the claim was provably unused
([`workflow.ts:6382-6416`](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/packages/core/src/workflows/workflow.ts#L6382-L6416)). On backends without
compare-and-set, a concurrent resume is detected only as a logged warning
([`workflow.ts:6109-6139`](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/packages/core/src/workflows/workflow.ts#L6109-L6139)).

On resume, the snapshot's request context fills only keys the resumer did not
supply, so the resumer's context wins for every key it sends
([`workflow.ts:6344-6350`](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/packages/core/src/workflows/workflow.ts#L6344-L6350)). The HTTP resume
handler passes the caller's request context, starts the resume in the
background and answers "resumed" before the claim or schema check has run
([`workflows.ts:1060-1068`](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/packages/server/src/server/handlers/workflows.ts#L1060-L1068)). Bearer
tokens are stripped from persisted snapshots
([`helpers.ts:9-20`](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/packages/core/src/workflows/evented/helpers.ts#L9-L20)).

Recovery after process loss is on by default and re-runs the interrupted step.
The documentation states at-least-once step semantics and the need for
idempotent steps
([`overview.mdx:519-533`](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/docs/src/content/en/docs/workflows/overview.mdx#L519-L533)). Run fencing
refuses saves from a stalled owner after takeover, but does not stop that
owner's in-flight effect ([`run-ownership.ts:48-66`](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/packages/core/src/workflows/run-ownership.ts#L48-L66)).

### Tool approval

Approval is recorded only through an explicit approve or decline. Model-written
resume data cannot grant or decline, and an approval policy that throws fails
closed
([`tool-call-step.ts:613-645`](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/packages/core/src/loop/workflows/agentic-execution/tool-call-step.ts#L613-L645),
[`tool-approval-verdict.ts:96-123`](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/packages/core/src/loop/workflows/agentic-execution/tool-approval-verdict.ts#L96-L123)).
Approval records hold no decider identity, and pending approvals have no
expiry; both are inferences from the inspected types.

### Schedules and durable backends

The built-in scheduler derives a deterministic run id from each planned
occurrence ([`claim.ts:4-12`](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/packages/core/src/workflows/scheduler/claim.ts#L4-L12)) and fences
stale builds by definition hash. A missed occurrence fires once late under its
original planned instant with no lateness bound
([`cron.ts:66-78`](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/packages/core/src/workflows/scheduler/cron.ts#L66-L78)). Publication after a
claim is best-effort: repeated publish failure or a crash between claim and
publish can lose an occurrence
([`scheduler.ts:445-528`](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/packages/core/src/workflows/scheduler/scheduler.ts#L445-L528)). The
experimental Temporal adapter raises a typed status-unknown error after a resume
signal and warns against blind retry
([`run.ts:36-46`](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/workflows/temporal/src/run.ts#L36-L46)).

### Tools, MCP, auth and tenancy

Once authentication is configured without authorization rules, any
authenticated user holds every permission
([`helpers.ts:730-742`](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/packages/server/src/server/auth/helpers.ts#L730-L742)). Tenancy depends on an
opt-in resource mapper; without it, a client can name another resource.

The MCP client takes the live tool list on each resolution with no pin or
re-approval ([`configuration.ts:1263-1325`](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/packages/mcp/src/client/configuration.ts#L1263-L1325)). It gives
stdio servers a curated environment and enforces its host allowlist on every
redirect. Code mode executes nested tools without their approval gate
([`code-mode.ts:268-312`](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/packages/core/src/tools/code-mode/code-mode.ts#L268-L312)). The default
`LocalSandbox` runs commands directly on the host
([`local-sandbox.ts:128-135`](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/packages/core/src/workspace/sandbox/local-sandbox.ts#L128-L135)), and the
macOS seatbelt profile still permits all file reads
([`seatbelt.ts:147-150`](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/packages/core/src/workspace/sandbox/native-sandbox/seatbelt.ts#L147-L150)).

### Channels and shared conversations

In a channel thread, memory uses the thread's resource, which is the person who
started the thread, not the author of the current message
([`agent-channels.ts:1799-1827`](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/packages/core/src/channels/agent-channels.ts#L1799-L1827)). Approval cards
are limited to the requester, but tool calls that need no approval run with
the starter's resource-scoped memory and connections.

### Identifiers sent to third parties

Every model call carries `x-thread-id` and `x-resource-id` headers
([`merge-llm-call-headers.ts:26-37`](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/packages/core/src/loop/shared/merge-llm-call-headers.ts#L26-L37)). **[EE]**
Enterprise authorization checks send the end-user id and resource ids to the
vendor's analytics service
([`fga-check.ts:167-180`](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/packages/_internals/auth/src/ee/fga-check.ts#L167-L180)), and that telemetry
is on unless disabled ([`posthog.ts:19-53`](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/packages/core/src/telemetry/posthog.ts#L19-L53)).

### Multi-agent delegation, A2A and signals

The supervisor model writes free-text `instructions` that are appended to the
delegate's own instructions and become part of its system prompt
([`agent.ts:6880-6891`](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/packages/core/src/agent/agent.ts#L6880-L6891)). Delegation results, by
contrast, are wrapped with random tags and a "data, not instructions" preamble
([`delegation-refs.ts:47-103`](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/packages/core/src/agent/delegation-refs.ts#L47-L103)). Model-supplied thread
and resource ids are overwritten from the run's own scope
([`tool-call-step.ts:1163-1168`](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/packages/core/src/loop/workflows/agentic-execution/tool-call-step.ts#L1163-L1168)).

The outbound A2A client sends its configured headers to the execution URL named
in the remote agent's card ([`a2a-agent.ts:760-766`](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/packages/core/src/a2a/a2a-agent.ts#L760-L766));
card verification is opt-in.

When input arrives while the model is still reasoning, Mastra cancels the model
request and retries it with the new input. The documentation states there is
no separate limit on these interruptions and that providers may still bill
interrupted requests
([`sending-signals.mdx:154-158`](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/docs/src/content/en/docs/signals/sending-signals.mdx#L154-L158)).

### Memory and guardrails

Working memory and recalled messages enter the prompt as system messages
([`working-memory.ts:202-206`](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/packages/core/src/processors/memory/working-memory.ts#L202-L206),
[`semantic-recall.ts:270-279`](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/packages/core/src/processors/memory/semantic-recall.ts#L270-L279)). Observational
memory persists messages at each step, before a final output guardrail verdict
([`step.ts:295-332`](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/packages/memory/src/processors/observational-memory/observation-turn/step.ts#L295-L332)),
and its `auto` model setting can send conversation text to a different provider
when that provider's key is present
([`auto-model.ts:40-57`](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/packages/memory/src/processors/observational-memory/auto-model.ts#L40-L57)).
The PII guard holds streamed output until it has a verdict
([`pii-detector.ts:1128-1145`](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/packages/core/src/processors/processors/pii-detector.ts#L1128-L1145)).

### Strengths worth studying

- Approval stays out of the model's hands: explicit decisions only, and
  policy errors fail closed.
- A resume claim is taken before execution and released only when provably
  unused.
- Deterministic per-occurrence run ids, stale-build fencing and recorded
  per-fire outcomes for agent schedules.
- Tokens are stripped from durable snapshots; the Temporal adapter reports an
  unknown status instead of retrying.
- MCP client hygiene: curated stdio environment, allowlist checked on each
  redirect, credentials dropped on cross-origin redirects.
- Delegation results are framed as data; delegates cannot widen their scope on
  resume, and a supervisor can only lower a delegate's step budget.
- Restricted Mastra Code stops clients from widening auto-approve rules
  ([`restricted.ts:20-53`](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/mastracode/sdk/src/restricted.ts#L20-L53)).
- Documentation is candid about at-least-once steps, best-effort schedule
  publication and observational-memory defects.

### Defects and risks

Each item depends on deployment and configuration.

1. **A step's effect can run twice after a crash or a lost lease.**
2. **Concurrent resume on backends without compare-and-set** continues with a
   warning.
3. **Resume reports success before the claim.**
4. **Scheduled occurrences can be lost or fire arbitrarily late,** and act on a
   stored request context that is not rechecked per fire.
5. **The resumer's request context overrides the starter's** for the continued
   steps.
6. **Authentication without authorization rules grants everything.**
7. **Live MCP tool lists, ungated nested tools in code mode and host-level
   default sandboxes.**
8. **Shared channel threads act with the starter's memory and connections.**
9. **User and resource identifiers reach model providers and, with [EE]
   authorization, the vendor's analytics.**
10. **Supervisor-written text reaches the delegate's system prompt.**
11. **Steering can restart a model request without a bound.**
12. **Memory at system precedence and persistence before the output verdict.**
13. **Stored MCP configuration, approval routes and schedule ownership**
    (withheld classes above).

### Coverage against the pinned owner decisions

Coverage means that owner text addresses the question, including proposed ADRs
and open decisions. It does not establish acceptance, implementation or executed
qualification.

| Mastra risk | Our owner record | Status |
| --- | --- | --- |
| Step re-run after crash or lease loss (1) | OD-032 crash and lease-expiry acceptance; ADR-0116 | covered |
| Resume without compare-and-set (2) | ADR-0116 business command identity and fences | covered |
| Engine acknowledgement reported as outcome (3) | OD-035; ADR-0116 | covered |
| Missed, late or lost occurrences; frozen context (4) | OD-049 missed-fire policy, cursor rule and per-occurrence grants | covered |
| Decider context reaching the continued action (5) | OD-032 item 2 binds actor and delegation | gap: MS-1 |
| Authentication without authorization (6) | OD-012 trusted tenant scope | covered |
| Live tool lists, code mode, host sandboxes (7) | OD-043; OD-032 code execution; OD-012 runtime qualification | covered |
| Non-starter participant in a shared conversation (8) | OD-032 source-control principal; OD-026 several Agents | gap: MS-2 |
| Steering that restarts the model request (11) | runtime ADR-0093 declared side effects; ADR-0092 budgets | gap: MS-3 |
| Supervisor-written delegation text (10) | OD-052 provenance; resolved OD-028 authority list | gap: MS-4 |
| Identifiers to analytics and model providers (9) | OD-014 export policy; no owner for product analytics | gap: MS-5 |
| Memory precedence, verdict before durability, auto model (12) | OD-053; OD-052 | covered |
| Outbound A2A credentials to card URL | runtime communication boundaries, question 9 (CR-2) | covered |
| Delegation authority and depth | OD-031 | covered |

## Implications and limits

These are candidate questions for existing owners, not five implementation
requirements.

### Orchestrator

<a id="mastra-ms-1"></a>

**MS-1. A decision does not lend the decider's authority** (OD-032 item 2,
with runtime ADR-0097 resume). When a person approves, declines or resumes a
held action, the continued action and its follow-on work run with the
requester's or Agent's bound actor and delegation. The decider is recorded as
the decider only; none of the decider's grants, identity or request context
reaches the execution. Scenario: an Agent acting under user U's delegation
requests a repository write; an administrator with wider grants approves it;
the write runs under U's delegation and is refused if it exceeds it, and later
steps in the same Work gain nothing from the administrator.

<a id="mastra-ms-2"></a>

**MS-2. A participant who did not start a conversation acts with their own
grants** (OD-026, with OD-012). When a second person addresses an Agent in a
conversation another person started, the turn runs with the author's current
grants. The starter's personal delegated connections, memory and earlier
private disclosures are not used unless a shared-conversation policy the
starter authorized permits it. The refusal is visible and the recorded acting
principal is the author.

<a id="mastra-ms-4"></a>

**MS-4. Delegation text keeps its author's source class** (OD-052). A Work
description, handoff note or brief written by another Agent ranks by that
Agent's source class and carried taint, below curated and Work-owner
instructions. It cannot change the delegate's grants, and the delegate's
context records the lead Agent as its author. OD-028 holds the instruction
authority list but is resolved by orchestrator ADR-0073, so the question
belongs with OD-052's provenance rules.

<a id="mastra-ms-5"></a>

**MS-5. Product analytics and identifier disclosure have an owner** (OD-014,
with OD-012 and OD-029). Decide whether any vendor-bound usage analytics
exists, its default per profile, which identifiers may leave, and who may
enable it. The same question covers identity metadata sent to model providers,
separately from content. An orchestrator architecture note already says
product analytics needs a separate privacy and consent decision; no record owns
it. Scenario: in a self-hosted profile with defaults, a Run performs
authorization checks and model calls; no analytics event leaves the deployment,
and provider requests carry no tenant, user or resource identifiers beyond what
the provider binding declares.

### Agent runtime

<a id="mastra-ms-3"></a>

**MS-3. A steer that restarts the model request is a declared, bounded side
effect** (runtime ADR-0093, with ADR-0092). A profile whose steering cancels
and re-issues the in-flight provider request declares that mode next to tool
cancellation and attachments. A caller that requires non-restarting steering is
refused before handoff. Each restart is recorded apart from input
acknowledgement, does not count as progress for liveness budgets, and a
selected bound stops repeated restarts. Discarded partial output is not shown
as the turn's output.

### Routing (2026-12-05)

| Gap | Current owner record |
| --- | --- |
| MS-1 | [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) |
| MS-2 | [OD-026](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-026-communication-notification-and-attention.md) |
| MS-3 | [runtime ADR-0093](https://github.com/agent-teams-ai/agent-runtime/blob/main/docs/decisions/0093-interactive-steering-into-an-active-turn.md) |
| MS-4 | [OD-052](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-052-source-trust-containment.md) |
| MS-5 | [OD-014](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/OD-014-observability-and-opentelemetry.md) |

A route is a place to decide, not owner acceptance.

### Limits

- Source reading only. Consequences marked as inferences, such as the
  resumer's context reaching downstream steps or unbounded restarts costing
  provider usage, were not reproduced.
- Enterprise-licensed code was read where it decides a finding; other
  enterprise behavior, hosted Mastra Cloud and third-party stores are outside
  this review.
- The audit pins a release tag; main was at `1.88.0-alpha` and may differ.
- Security-relevant classes are summarized without detail on purpose; see the
  disclosure note.

## Sources

- [Mastra at `baae9ca4`](https://github.com/mastra-ai/mastra/tree/baae9ca4c343e12914a3d6b9004e6b35f03a203a)
- [Mastra enterprise licence notice](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/LICENSE.md)
- [Competitor gap synthesis](competitor-gap-synthesis-2026-12-04.md)
- [Dify audit](dify-capability-audit-2026-12-04.md)
- [CrewAI audit](crewai-capability-audit-2026-12-04.md)
