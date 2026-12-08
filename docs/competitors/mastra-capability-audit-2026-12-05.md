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


## Targeted follow-up — 2026-12-07: resume identity and admissibility

This bounded OSS component review adds evidence to MS-1, the existing resume/CAS coverage above and criteria E1/E2/E5. It does not change the historical audit pin, scores, or product admission. Agent Teams comparison: [Orchestrator main a151c6c8](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/a151c6c879777f2740d9f502328620c4a7d218b3), [Runtime main f094a6fa](https://github.com/agent-teams-ai/agent-runtime/tree/f094a6fa1632fadc20c0ce421f6977d449968915). Mastra current main inspected at [b94eedf1](https://github.com/mastra-ai/mastra/tree/b94eedf1c369c11532ff8ac0e814318a9d16907b). No upstream package execution or Agent Teams qualification in this pass.

### MS-1 / E5 / OD-012: a held resume handle is not current ownership

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Already covered / prove the selected Work reassignment policy with retained execution; any transfer of the suspended Run itself remains conditional on owner admission. No automatic transfer of execution or scope. Potential P0 for authority/attribution if current authorization relied on stale metadata; the external report establishes an availability/attribution symptom, not a cross-tenant access violation.

**Evidence:** [Mastra #32405](https://github.com/mastra-ai/mastra/issues/32405), Dec 3, reports a default-engine suspended workflow moved between application resources using storage persistence, then reopened on a process still holding its original Run. On 1.87.0 with InMemoryStore the old resource ID returns and is written back after resume; a fresh instance preserves the new ID. The [automated triage comment](https://github.com/mastra-ai/mastra/issues/32405#issuecomment-7425268559) reports a separate package probe and the important evented-engine counterexample: stale handle but correct persisted owner. Source inspected at [d1c69df1, constructor/reuse](https://github.com/mastra-ai/mastra/blob/d1c69df1d4227783c13b23dd5cf6ec9980ba9998/packages/core/src/workflows/workflow.ts#L3605-L3618) and [resume](https://github.com/mastra-ai/mastra/blob/d1c69df1d4227783c13b23dd5cf6ec9980ba9998/packages/core/src/workflows/workflow.ts#L6587-L6594): the cached object bypasses constructor ownership initialization; resume forwards its resource ID. The current [b94eedf1 constructor](https://github.com/mastra-ai/mastra/blob/b94eedf1c369c11532ff8ac0e814318a9d16907b/packages/core/src/workflows/workflow.ts#L3605-L3635) retains the reuse branch. The [evented processor at d1c69df1](https://github.com/mastra-ai/mastra/blob/d1c69df1d4227783c13b23dd5cf6ec9980ba9998/packages/core/src/workflows/evented/workflow-event-processor/index.ts#L1313-L1322) explicitly prefers stored attribution. Historical merged [#8359](https://github.com/mastra-ai/mastra/pull/8359), head [bcbfbeb6](https://github.com/mastra-ai/mastra/commit/bcbfbeb6927363f0bfebb679ee1bd3bae0a2e1d0), merge e8fe13c4b4c255a42520127797ec394310f7c919, adds resource propagation and tests unchanged-resource retention, including handler reopen fixtures. Selected actual implementation and test hunks inspected; these do not exercise authorized reassignment with a held handle. #32405 remains open; a fix or shipped release for that issue is not established. Triage probes are externally reported, not independently run here.

**Diagnosis critique:** resourceId is application attribution, not necessarily a principal or a tenancy grant. Direct snapshot reassignment is an application-specific prerequisite. A new process is a useful control, and evented persistence differs. No evidence of an authorization bypass, unsupported transfer being required, or universal workflow failure. Simply copying the caller's explicit resourceId into a cached object could alter attribution of already-running work; the issue discussion itself calls for concurrent-reopen tests.

**Owner and necessity critique:** [OD-048](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-048-mixed-human-and-ai-team-participation.md) accepts scoped Work assignment changes under expected revision and a Work transaction; assignment alone does not confer authority or transfer Run occupancy. [OD-012](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-012-identity-authorization-tenant-isolation.md) and [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) retain verified scoped identity and distinct product authority generation. [Runtime readiness](https://github.com/agent-teams-ai/agent-runtime/blob/f094a6fa1632fadc20c0ce421f6977d449968915/docs/architecture/readiness.md) distinguishes terminal replay from state recreation. The actual [Runtime #273](https://github.com/agent-teams-ai/agent-runtime/pull/273) test patch at b0f235b20de215a236a09c5fad1c156c5be9314d exercises a separate scoped dispatch-claim store with two other Host boots and unchanged original claim; it explicitly is not M08 or a product reassignment test. Do not promote that evidence to transfer qualification. Existing separation is the strongest countermeasure; no new mutable ownership field, identity service, or automatic reassignment.

**Alternatives (U/N/C):** Retain current split and owner revision/authority checks, test an admitted reassignment with both warm and fresh execution consumers (9/9/3: fits owner boundaries; reliability conditional on actual receiver enforcement; narrow cross-owner fixture). Simplest no-change profile: explicitly do not support reparenting a suspended Run; permit Work reassignment without transferring execution, keep immutable original attribution (9/8/2 for that reduced profile: avoids ambiguous ownership mutation, not equivalent if Run transfer is required). Updating cached resource metadata without owner-side revision/authorization checks (3/3/2: superficially cheap, fails stale/reordered write safety) is rejected. No new scope or incremental production LOC proposed; test sizing awaits a selected owner scenario. Late change exposure: durable scope/assignment references, audit and resume bindings, not a reason to mandate transfers.

**Smallest falsifier:** in one tenant/project with two independently scoped participants, hold a suspended execution on consumer A. Perform an authorized Work reassignment using the existing owner API and, if the selected policy changes execution authority, commit its generation change. Deliver the old resume request from the held consumer and a valid request through a fresh consumer. A request carrying an obsolete revision cannot restore the prior assignment; if authority was withdrawn, it cannot obtain that authority anew. An already-settled duplicate may return its original receipt without a new transition. Preserve historical attribution. A currently authorized operation may resume under the selected policy, or the supported profile records a typed refusal; an independently admitted successor must not be blocked solely by the stale command. Assert authoritative Work revision, receiver decision and effect count, not just a view. If no authority-changing transfer is supported, test explicit refusal of that operation and independently valid assignment. Existing OD-048/012/032 own the exact result.

### E1/E2 / OD-005 / OD-032: a terminal execution cannot admit a new resume transition

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Already covered / prove the admission path for the selected profile. Potential P0 if a terminal receipt can be replaced or an already-settled action dispatched again.

**Evidence:** [Mastra #31595](https://github.com/mastra-ai/mastra/issues/31595), Nov 26, reports plain Inngest workflow resume on an already successful snapshot in core 1.87.0-alpha.1 and inngest 1.11.6-alpha.1. Reported saved result is cleared and a new event sent. [Automated triage](https://github.com/mastra-ai/mastra/issues/31595#issuecomment-7182268412) reports controlled tests with real InMemoryStore and stubbed send for success/failed/running/suspended. At inspected current [b94eedf1 run.ts](https://github.com/mastra-ai/mastra/blob/b94eedf1c369c11532ff8ac0e814318a9d16907b/workflows/inngest/src/run.ts#L506-L586), the common helper checks existence, validates input, replaces status/result/error and sends an event without checking suspended status. [Current resume-async tests](https://github.com/mastra-ai/mastra/blob/b94eedf1c369c11532ff8ac0e814318a9d16907b/workflows/inngest/src/resume-async.test.ts) cover send payload, transition before send and rollback on send error; they are inspected, not executed. Historical [merged #25181](https://github.com/mastra-ai/mastra/pull/25181), head [8c4c345b](https://github.com/mastra-ai/mastra/commit/8c4c345be1afd90797449961abcf133e4bb5f52e), merge 8b424a5aa0f03467f91e56774e8fd1acbe863a83, changes a **different** durable-agent API: persist terminal snapshots, reject finished-run resume, tests for refusal/no send and a service fixture retaining the declined outcome. Actual selected patch hunks inspected. Neither that fix nor a pre-write check alone proves concurrent plain-workflow admission. #31595 remains open; no shipped fix for its exact path established.

**Diagnosis critique:** seeding a terminal snapshot is a reduced public API fixture; dispatch of an event does not prove a second external effect. The separate durable-agent correction is genuine counterevidence against a blanket Inngest conclusion. The [contributor comment](https://github.com/mastra-ai/mastra/issues/31595#issuecomment-7222259356) identifies the read/check/write race; this is a design inference, not an independently reproduced concurrent failure. The existing send-error rollback is not proof of atomicity with broker publication.

**Owner and necessity critique:** this is an explicit late/duplicate resume *command admission* case, distinct from the asynchronous terminal-write race in unmerged [Research #45 at 2938e6ea](https://github.com/agent-teams-ai/engineering-research/blob/2938e6ea4a80a06340d4eef5e566bda8a5f16845/docs/lessons/preimplementation-decisions.md#dec-6-late-live-state-persistence-must-not-erase-terminal-evidence--e2--e4--e5--a10). Reuse [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) owner-local intent/receipt and revision/dispatch fences, and [Runtime readiness](https://github.com/agent-teams-ai/agent-runtime/blob/f094a6fa1632fadc20c0ce421f6977d449968915/docs/architecture/readiness.md) terminal replay invariant. The actual merged Orchestrator [#137](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/137) at 5a94df3501249d2b4ddcc608d70ec2d838a4325a contains OD-032 canonical-input and deferred-allowance checks; these preserve action-level authorization, not a proof that a workflow resume ingress uses an atomic state transition. No new resume coordinator, receipt system, or universal status enum.

**Alternatives (U/N/C):** Existing semantic owner checks terminal/nonterminal eligibility and claims the exact suspended transition before publishing durable dispatch work (9/9/3: uses current owner transaction/outbox; requires exact supported profile and race fixture). Simplest no-change choice: expose only already supported owner commands and refuse unsupported resume, retain terminal results and allow explicitly new authorized work (8/8/2 for the reduced profile; no automatic continuation). A caller-side status read followed by unrestricted write/send (4/4/2: easy guard but racing callers can both pass) is insufficient for concurrent admission. No production LOC delta recommended; test estimates unknown without the admitted adapter. Late change exposure: published resume semantics, terminal record identity and dedup horizon.

**Smallest falsifier:** complete one admitted suspended operation with a retained terminal receipt, then retry the original resume and issue another stale resume request with changed payload. Restart the consumer and assert unchanged terminal truth, no new logical dispatch or side effect caused by either stale command, and stable duplicate receipt or explicit refusal according to owner semantics. Previously admitted physical delivery retries, if any, retain their existing identity. Positive control: concurrent valid duplicate requests for one *still suspended* obligation yield at most one admitted logical transition, with retries and possible multiple physical delivery attempts reconciled to that identity. A different independently authorized obligation can progress. Distinguish this test from actual external-effect exactly-once qualification. No engine-specific implementation selected.


## Targeted follow-up — 2026-12-07: attempt custody, rejected-resume isolation and status ordering

Current OSS source pin [Mastra e4a2e999](https://github.com/mastra-ai/mastra/tree/e4a2e999bad8b56defbe942cc8cffa8d66deba09); historical dossier pin unchanged. Agent Teams [Runtime f094a6fa](https://github.com/agent-teams-ai/agent-runtime/tree/f094a6fa1632fadc20c0ce421f6977d449968915) and [Orchestrator a151c6c8](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/a151c6c879777f2740d9f502328620c4a7d218b3). No independent upstream execution or product qualification. Reuse existing criteria and MS-1; no new gap IDs.

### E3/E4: one worker identity can own multiple attempts over time

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Already covered / prove. Potential P0 for settlement truth and cancellation if a successor is admitted before the old attempt drains; late change exposure is durable attempt identity and local custody. [Report #32664](https://github.com/mastra-ai/mastra/issues/32664), Dec 7, alpha.4 source f3c09258cc6, proposes a reduced InMemoryStore predicate test, not a full independently reproduced restart. Current [restart](https://github.com/mastra-ai/mastra/blob/e4a2e999bad8b56defbe942cc8cffa8d66deba09/packages/core/src/background-tasks/manager.ts#L787-L835) explicitly permits takeover and overlap, subject to capacity; [claim](https://github.com/mastra-ai/mastra/blob/e4a2e999bad8b56defbe942cc8cffa8d66deba09/packages/core/src/background-tasks/manager.ts#L1590-L1625) advances startedAt. [Settlement and finally](https://github.com/mastra-ai/mastra/blob/e4a2e999bad8b56defbe942cc8cffa8d66deba09/packages/core/src/background-tasks/workflow.ts#L265-L380) check status/worker, not attempt, and delete the abort controller by task ID; [registration](https://github.com/mastra-ai/mastra/blob/e4a2e999bad8b56defbe942cc8cffa8d66deba09/packages/core/src/background-tasks/manager.ts#L448-L455) overwrites that slot. [In-memory update](https://github.com/mastra-ai/mastra/blob/e4a2e999bad8b56defbe942cc8cffa8d66deba09/packages/core/src/storage/domains/background-tasks/inmemory.ts#L28-L50) implements the stated predicate. Source-inspected; PG adapter and full overlapping execution not reproduced. Issue open; only triage notice, no linked fix or shipped release established.

**Diagnosis critique:** historical merged [#30319](https://github.com/mastra-ai/mastra/pull/30319) at beb182d99ae9ab212e533cfe5dbec4885da10656 already binds suspension recovery to owner plus startedAt; inspected manager/workflow and suspend-window/workflow-id test hunks (including late suspension by a different worker and monotonic attempt timestamps). This is real counterevidence to a blanket no-fencing claim, but not coverage of same-worker late settlement. Adding a predicate without carrying the original attempt through classifyOutcomeStep could still use the successor's reloaded timestamp. Review the stale path's returned workflow outcome and deregisterTaskContext as well, not only the durable row and abort map. A controller identity check does not itself stop the previous body or prevent external effects.

**Owner/necessity critique and options (U/N/C):** retain existing [Runtime readiness authority invariants](https://github.com/agent-teams-ai/agent-runtime/blob/f094a6fa1632fadc20c0ce421f6977d449968915/docs/architecture/readiness.md#cross-cutting-authority-invariants) and owner-local operation/attempt/custody binding (9/9/3: correct granularity, conditional on real receiver and cleanup checks). Simplest restricted profile refuses same-resource replacement while physical custody is unresolved, then uses the same existing owner admission (9/8/2: avoids overlap, may delay progress). No new lease service or production fields proposed. Actual [Runtime #273](https://github.com/agent-teams-ai/agent-runtime/pull/273) head b0f235b20de215a236a09c5fad1c156c5be9314d four-file patch tests same/changed attempt against a different Host boot, no proof issued; not same-boot replacement or M08. Smallest falsifier: in a disposable admitted profile hold A after launch, replace with B in the same Host only if permitted, release A's delayed outcome/finally, and cancel B. A cannot settle B or detach B's cancellation handle; B's own outcome and independent work remain reachable. If overlap is not admitted, assert typed refusal and subsequent valid admission after confirmed drain. Neither test proves physical termination merely from an abort signal. External effects retain OD-032's separate receipt/unknown semantics.

### MS-1/S1/E4: refused resume must not mutate the caller's context

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Minimal profile-conditional acceptance refinement for owner review; potential P1 integrity, potentially more severe only if contaminated context is later trusted for authority. Late change exposure: published adapter context ownership and scope binding. [Report #32663](https://github.com/mastra-ai/mastra/issues/32663), Dec 7, alpha.4 f3c09258cc6, describes warm durable-agent resume with a caller-owned RequestContext and an invalid tool call. Current [merge and checks](https://github.com/mastra-ai/mastra/blob/e4a2e999bad8b56defbe942cc8cffa8d66deba09/packages/core/src/agent/agent.ts#L16615-L16730) reuse that object for carried keys and MastraMemory before scope resolution, FGA and claim; [later registry assignment/catch](https://github.com/mastra-ai/mastra/blob/e4a2e999bad8b56defbe942cc8cffa8d66deba09/packages/core/src/agent/agent.ts#L16888-L16924) commits context after checks and releases the claim on failure, not caller mutations. Source-inspected; issue's test sketch not executed, no linked fix/test or release established; only triage notice at review.

**Diagnosis critique:** live starting-user/token keys are explicitly removed and carried scopes skipped; scoped execution can use a copy. These protections matter: no demonstrated cross-tenant bypass or actual disclosure. The issue suggests undoing added keys and memory changes; rollback can overwrite independent concurrent caller changes, and failures before the inner claim catch also matter. Schema-transformed contexts intentionally retain their input source; naive object spreading may break semantics.

**Owner/necessity critique and options (U/N/C):** retain [OD-012](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-012-identity-authorization-tenant-isolation.md) current scope and [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) feature-owned typed intent; compose a request-local context without mutating caller-owned inputs (9/8/3: requires preserving selected adapter schema/opaque references; no new authority store). Simplest no-change option: create/dispose a distinct adapter context for every invocation, never reuse after refusal, if supported by the adapter (8/8/2: narrow lifecycle, not proof of an arbitrary shared-context API). Smallest falsifier: park A with synthetic metadata, attempt a refused resume using B's request context, then invoke an independently authorized B operation with that same caller input. B's original values and authority remain unchanged; A stays recoverable, no effect from refusal; valid resume with intended scope succeeds. Cover both early denial and late validation, with transformed-context control if the selected adapter exposes it. No product defect or general context-cloning requirement established.

### E5/E4: producer-local stream sequence is not a cross-generation cursor

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Already covered / prove; potential P1 status convergence, potentially P0 only if business actions are driven by the lost projection. Late change exposure: public observation cursor/terminal status semantics. [Report #32529](https://github.com/mastra-ai/mastra/issues/32529), Dec 4, core 1.87.0, reports 3/3 lost final statuses after multi-process takeover and 3/3 successful controls with equal sequence values; mocked model, libsql, UnixSocketPubSub. The report also describes an inferred similar PG/Redis production-like test; do not conflate the two. [Automated triage](https://github.com/mastra-ai/mastra/issues/32529#issuecomment-7425416370) reports a separate package probe; reporter says their team is not working on a fix and offers to test a contributor patch in [discussion](https://github.com/mastra-ai/mastra/issues/32529#issuecomment-7469759228). Current [sequence allocation](https://github.com/mastra-ai/mastra/blob/e4a2e999bad8b56defbe942cc8cffa8d66deba09/packages/core/src/agent/thread-stream-runtime.ts#L3043-L3046), [generation retirement and discardStream](https://github.com/mastra-ai/mastra/blob/e4a2e999bad8b56defbe942cc8cffa8d66deba09/packages/core/src/agent/thread-stream-runtime.ts#L9298-L9354), [half comparison](https://github.com/mastra-ai/mastra/blob/e4a2e999bad8b56defbe942cc8cffa8d66deba09/packages/core/src/agent/thread-stream-runtime.ts#L9780-L9811) and [status filter](https://github.com/mastra-ai/mastra/blob/e4a2e999bad8b56defbe942cc8cffa8d66deba09/packages/core/src/agent/thread-stream-runtime.ts#L8950-L8971) inspected. No independent run or linked repair/release established.

**Diagnosis critique:** generation supersession and stream filtering already exist; discardStream removes active readers/remote streams but not registered sequence entries; the remaining sequence comparison is over registrations for the run, not explicitly generation-scoped. A larger old sequence can misclassify a new stream; removing all ordering checks would regress ordinary answered-suspension suppression. Report is about subscriber status, not lost authoritative results or failed execution.

**Owner/necessity critique and options (U/N/C):** retain accepted [Eventing and Reliability](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/a151c6c879777f2740d9f502328620c4a7d218b3/docs/architecture/eventing-and-reliability.md) explicit sequence allocation scope, revision/generation and authoritative snapshot reconciliation (9/9/3: no extra status store; must exercise current feed consumer). Simplest no-change profile treats transport notification as wake-only, fetches current authorized result/status from owner (9/8/2: avoids stream ordering assumptions, trades extra reads/latency). No global counter or new protocol field requested. Actual [Orchestrator #159](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/159) head 2935ddeaf8d769cf327390aeaad0c939cc455d2a three-file patch observes committed publication after publisher SIGKILL and replays receipt after disable/remove/restart; it tests a private installation-store fixture, not a live Run feed. Smallest falsifier: after a higher local sequence on A, a permitted successor B publishes terminal truth with a lower local sequence. Keep a connected reader and a reconnecting authorized reader; deliver late A notifications and duplicate B events. Both converge to the authoritative B result/status without regression or duplicate business effects, with a normal same-generation continuation as control. If a profile promises only wake notifications, test convergence by owner read, not guaranteed delivery of each transient chunk.

## Sources

- [Mastra at `baae9ca4`](https://github.com/mastra-ai/mastra/tree/baae9ca4c343e12914a3d6b9004e6b35f03a203a)
- [Mastra enterprise licence notice](https://github.com/mastra-ai/mastra/blob/baae9ca4c343e12914a3d6b9004e6b35f03a203a/LICENSE.md)
- [Competitor gap synthesis](competitor-gap-synthesis-2026-12-04.md)
- [Dify audit](dify-capability-audit-2026-12-04.md)
- [CrewAI audit](crewai-capability-audit-2026-12-04.md)
