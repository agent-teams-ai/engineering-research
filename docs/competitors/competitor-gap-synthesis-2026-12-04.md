---
id: research.competitors.gap-synthesis-2026-12-04
type: research
status: active
owner: research/maintainers
summary: "Advisory synthesis of Paperclip, T3 Code, OpenClaw, OpenHands, LangGraph, Microsoft Agent Framework, CrewAI, Dify, Mastra and Letta findings: recurring themes, owner routes and a conditional review order."
related:
  - research.competitors.openhands-2026-12-03
---

# Competitor gap synthesis — 2026-12-04

**Automated AI-assisted research — advisory proposal for critical human/owner
review; not an accepted ADR, proven product defect, implementation authorization
or qualification claim.**

## Scope and status

This page reads the four product-capability audits of 2026-12-03 together:
[Paperclip](paperclip-capability-audit-2026-12-03.md),
[T3 Code](t3code-capability-audit-2026-12-03.md),
[OpenClaw](openclaw-capability-audit-2026-12-03.md) and
[OpenHands](openhands-capability-audit-2026-12-03.md). It adds no new source
evidence. It groups their 45 findings (P-1 to P-9, T-1 to T-17, O-1 to O-7,
R-1 to R-3, H-1 to H-9); 44 have owner routes, while P-9 remains conditional
and unrouted. The LangGraph addendum contributes eight more routed questions,
the Microsoft Agent Framework addendum eleven, the CrewAI addendum seven,
the Dify addendum six, and the Mastra addendum five. These additions retain the original finding counts
and dated theme comparisons rather than turning recurrence into a severity score.
The four original audits are read at the [retained research baseline](https://github.com/agent-teams-ai/engineering-research/tree/419d11c9bff9c31c6532c5909bc2516c0426550e/docs/competitors).
The grouping and review order are judgments, not demonstrated product defects
or instructions to implement every recommendation.

Record status was read on 2026-12-04 at orchestrator `34bc6a0` and runtime
`a09439f6`. Every routed open decision is still `open`. Runtime ADR-0092 to
ADR-0094 and ADR-0097 to ADR-0101 are `proposed`. ADR-0102 and ADR-0103 are in
the open [agent-runtime#280](https://github.com/agent-teams-ai/agent-runtime/pull/280).
The OpenHands sections are in the open
[agent-teams-orchestrator#133](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/133).
A route is a place to decide, not an adopted decision. The tables preserve
those dated snapshots; use the [current Orchestrator decision index](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/main/docs/open-decisions/README.md)
and [current Runtime decision index](https://github.com/agent-teams-ai/agent-runtime/blob/main/docs/decisions/README.md)
for disposition and qualification. A merged research or proposal PR supplies
neither acceptance nor implementation evidence.

## Evidence and counterevidence

### Recurring themes

A theme counts toward a competitor only when that audit routed at least one gap
with the shape.

| Theme | Paperclip | T3 Code | OpenClaw | OpenHands | Owner records |
| --- | --- | --- | --- | --- | --- |
| A. Uncertain outcomes keep their identity | P-1, P-7 | T-1, T-7, T-12 | O-3 | H-1, H-4, H-9 | OD-006, OD-013, OD-024, OD-032, OD-049, OD-051; ADR-0097, ADR-0103 |
| B. Acting authority is separate from who configured, forwarded or sent | P-2, P-3 | T-2, T-16 | O-2 | H-2, H-6 | OD-012, OD-026, OD-032, OD-049, OD-052 |
| C. A grant never widens without current consent | P-8 | T-4, T-17 | O-4, O-5 | H-5, H-8 | OD-012, OD-029, OD-038, OD-042, OD-043; ADR-0102 |
| D. Classified failure, scoped hold, governed resume | P-1, P-4 | T-9, T-10, T-11 | R-1 | H-3 | OD-004, OD-024, OD-049; ADR-0092, ADR-0094, ADR-0099 |
| E. Credential and host containment | — | T-8, T-13 | R-3, O-7 | H-6, H-9 | OD-014, OD-032, OD-052; ADR-0098, ADR-0101, ADR-0103 |
| F. Context continuity and memory | P-5 | T-12 | R-2 | — | OD-013, OD-053; ADR-0100 |
| G. Input into a running turn | P-6 | T-1, T-2, T-3 | O-1 | — | OD-026; ADR-0093, ADR-0097 |
| H. Opening agent-produced content | — | T-14 | — | H-7 | OD-054 |

Themes A to D recur in all four audits. Each one comes from a product that is
otherwise quite different: a company-style governance board, a single-user
coding desktop, a personal multi-channel gateway, and an automation and
sandbox platform.

**A. Uncertain outcomes keep their identity.** The audits examine budget-stop
recovery, revert ordering, skipped occurrences, delivery retries and hosted
claims. These are distinct source observations and candidate failure scenarios,
not proof that every product repeats effects. In particular, OpenHands H-9
proposes a pool-claim qualification question; it does not establish an executed
return of an uncertain claim to the pool. The owner-level question is whether
unknown acceptance keeps its identity until reconciliation. A timeout or restart
alone must not authorize duplicate effects or classify admitted work as skipped.

**B. Acting authority is separate from provenance.** The audits raise
profile-specific questions about low-trust Work grants, forwarded team results,
sender resolution and imported trigger definitions; they do not establish that
every product collapses all identities. OpenHands retains organization
management checks and requires an active service account in the same
organization for the inspected run-as route. Corrected H-2 asks how the selected
profile distinguishes editor, import provenance, delegated management,
activating authority and acting principal within those controls. A commit
identity alone is not an execution grant. Existing owners should qualify the
applicable boundary before adding another binding mechanism; forwarding or
editing provenance does not itself authorize a wider grant.

**C. A grant never widens without current consent.** Candidate failure shapes
include an upgrade adding permissions, a device enrolling at sign-in, a worker
exposing new surfaces, a restore reviving revoked authority, an extension
activating without its reviewed digest, or an "allow always" reply selected by
position. Their evidence and applicability differ by audit; this list is not a
finding that every inspected implementation permits these outcomes. The owning
record should qualify whether its selected profile binds any wider grant to
current authority for that scope and state the actual inspection and revocation
guarantees. Visible grant metadata alone does not prove provider-side revocation.

**D. Classified failure, scoped hold, governed resume.** Expired credentials,
exhausted allowance, excessive input and stalled loops motivate a possible
owner refinement for recurring failures. They do not establish a universal
failure loop or an already implemented Runtime class and Orchestrator hold.
Proposed ADR-0094 and open OD-004/OD-049 should decide whether the selected slice
needs a bounded, secret-free class or scoped hold, reusing existing dispositions
when sufficient. Any chosen resume policy needs current authority and evidence;
it must not treat an uncertain effect as permission to retry it automatically.

Themes E to H come from fewer audits and are narrower. E becomes relevant only
for hosted or credential-mediating profiles. H is the same question from two
products, now held in one record (OD-054).

### Gaps outside the themes

These gaps have a single source. They stay with their owner without a theme:

- P-9 (definition portability): not routed. Sharing is out of scope, and the
  audit itself proposes only a one-line constraint once sharing enters scope.
- T-5 (plan-first execution): new OD-055.
- T-6 (multi-repository execution directory): OD-050.
- T-15 (notification channels): OD-026.
- O-6 (posture diagnostics): OD-021.
- P-2 also covers the full approval outcome lifecycle (approve, reject, expire,
  cancel, target gone): OD-032.

### Load per owner record

| Record | Status | Gaps |
| --- | --- | --- |
| [OD-049](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/34bc6a0cd2ea0fbdbd7a2b0bb56cfe0c6802a024/docs/open-decisions/OD-049-trigger-originated-work.md) | open | O-3, H-1, H-2, H-3 |
| [OD-026](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/34bc6a0cd2ea0fbdbd7a2b0bb56cfe0c6802a024/docs/open-decisions/OD-026-communication-notification-and-attention.md) | open | T-2, T-15, O-1 |
| [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/34bc6a0cd2ea0fbdbd7a2b0bb56cfe0c6802a024/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) | open | P-2, H-4, H-6 |
| [OD-052](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/34bc6a0cd2ea0fbdbd7a2b0bb56cfe0c6802a024/docs/open-decisions/OD-052-source-trust-containment.md) | open | P-3, T-13, T-16 |
| [OD-012](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/34bc6a0cd2ea0fbdbd7a2b0bb56cfe0c6802a024/docs/open-decisions/OD-012-identity-authorization-tenant-isolation.md) | open | T-4, O-2 |
| [OD-038](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/34bc6a0cd2ea0fbdbd7a2b0bb56cfe0c6802a024/docs/open-decisions/OD-038-runtime-worker-connectivity-and-enrollment.md) | open | T-17, O-4 |
| [OD-054](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/34bc6a0cd2ea0fbdbd7a2b0bb56cfe0c6802a024/docs/open-decisions/OD-054-rendering-agent-produced-active-content.md) | open | T-14, H-7 |
| [OD-004](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/34bc6a0cd2ea0fbdbd7a2b0bb56cfe0c6802a024/docs/open-decisions/OD-004-runtime-capability-ports.md), [OD-006](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/34bc6a0cd2ea0fbdbd7a2b0bb56cfe0c6802a024/docs/open-decisions/OD-006-initial-aggregate-boundaries.md), [OD-013](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/34bc6a0cd2ea0fbdbd7a2b0bb56cfe0c6802a024/docs/open-decisions/OD-013-partial-failure-and-compensation.md), [OD-014](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/34bc6a0cd2ea0fbdbd7a2b0bb56cfe0c6802a024/docs/open-decisions/OD-014-observability-and-opentelemetry.md), [OD-021](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/34bc6a0cd2ea0fbdbd7a2b0bb56cfe0c6802a024/docs/open-decisions/OD-021-local-supervisor-lifecycle-and-distribution.md), [OD-024](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/34bc6a0cd2ea0fbdbd7a2b0bb56cfe0c6802a024/docs/open-decisions/OD-024-usage-accounting-boundaries-and-exact-quantities.md), [OD-029](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/34bc6a0cd2ea0fbdbd7a2b0bb56cfe0c6802a024/docs/open-decisions/OD-029-data-retention-and-erasure-policy.md), [OD-042](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/34bc6a0cd2ea0fbdbd7a2b0bb56cfe0c6802a024/docs/open-decisions/OD-042-frontend-extension-contribution-model.md), [OD-043](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/34bc6a0cd2ea0fbdbd7a2b0bb56cfe0c6802a024/docs/open-decisions/OD-043-extension-lifecycle-catalog-and-hot-update.md), [OD-050](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/34bc6a0cd2ea0fbdbd7a2b0bb56cfe0c6802a024/docs/open-decisions/OD-050-execution-directory-allocation-envelope-and-release.md), [OD-051](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/34bc6a0cd2ea0fbdbd7a2b0bb56cfe0c6802a024/docs/open-decisions/OD-051-turn-revert-semantics.md), [OD-053](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/34bc6a0cd2ea0fbdbd7a2b0bb56cfe0c6802a024/docs/open-decisions/OD-053-agent-working-memory.md), [OD-055](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/34bc6a0cd2ea0fbdbd7a2b0bb56cfe0c6802a024/docs/open-decisions/OD-055-plan-first-execution.md) | open | one each: P-4, P-7, T-12, O-7, O-6, P-1, O-5, H-5, P-8, T-6, T-7, P-5, T-5 |
| [ADR-0093](https://github.com/agent-teams-ai/agent-runtime/blob/a09439f6fdc9489ca560627735105d5d94375e00/docs/decisions/0093-interactive-steering-into-an-active-turn.md), [ADR-0094](https://github.com/agent-teams-ai/agent-runtime/blob/a09439f6fdc9489ca560627735105d5d94375e00/docs/decisions/0094-published-person-actionable-failure-classification.md) | proposed | P-6, T-3; P-4, T-9, T-10 |
| [ADR-0092](https://github.com/agent-teams-ai/agent-runtime/blob/a09439f6fdc9489ca560627735105d5d94375e00/docs/decisions/0092-interactive-turn-liveness-budgets.md), [ADR-0097](https://github.com/agent-teams-ai/agent-runtime/blob/a09439f6fdc9489ca560627735105d5d94375e00/docs/decisions/0097-interactive-queue-hold-after-interrupt-or-uncertainty.md), [ADR-0098](https://github.com/agent-teams-ai/agent-runtime/blob/a09439f6fdc9489ca560627735105d5d94375e00/docs/decisions/0098-host-resource-containment-for-concurrent-agent-processes.md), [ADR-0099](https://github.com/agent-teams-ai/agent-runtime/blob/a09439f6fdc9489ca560627735105d5d94375e00/docs/decisions/0099-published-provider-allowance-window-observation.md), [ADR-0100](https://github.com/agent-teams-ai/agent-runtime/blob/a09439f6fdc9489ca560627735105d5d94375e00/docs/decisions/0100-published-native-compaction-observation.md), [ADR-0101](https://github.com/agent-teams-ai/agent-runtime/blob/a09439f6fdc9489ca560627735105d5d94375e00/docs/decisions/0101-agent-usable-credentials-without-agent-readable-values.md) | proposed | one each: R-1, T-1, T-8, T-11, R-2, R-3 |
| ADR-0102, ADR-0103 | proposed (agent-runtime#280, since merged) | H-8, H-9 |

### LangGraph addendum

The [LangGraph audit](langgraph-capability-audit-2026-12-04.md), written after
this synthesis, routes eight more gaps. They fit the existing themes and add
none:

| Theme | LangGraph gaps | Owner records |
| --- | --- | --- |
| A | L-4, L-5 | OD-026, OD-006 |
| B | L-2, L-6 | OD-032, OD-053 |
| C | L-1, L-2, L-3 | OD-032, OD-049 |
| D | L-1, L-8 | OD-032; ADR-0092 |
| E | L-4 | OD-026 with ADR-0055 |
| F | L-6, L-7 | OD-053 |

Themes A to D now recur in all five audits. OD-049 gains a fifth gap (L-3),
and OD-032 gains two (L-1, L-2), leaving both with five routed questions.
That count is a navigation aid; it does not determine severity or priority.

### Microsoft Agent Framework addendum

The [Microsoft Agent Framework audit](microsoft-agent-framework-capability-audit-2026-12-04.md)
routes eleven more gaps. They fit the existing themes and add none:

| Theme | MAF gaps | Owner records |
| --- | --- | --- |
| A | M-4, M-9 | ADR-0091 with ADR-0102; runtime communication boundaries with OD-033 |
| B | M-5, M-7, M-10, M-11 | OD-043, OD-052, OD-053; ADR-0093 |
| C | M-1, M-3, M-6, M-8 | OD-032, OD-034; ADR-0102 |
| D | M-2, M-9 | ADR-0093 with ADR-0091; OD-033 |
| E | M-5, M-6, M-8 | OD-043, OD-032, OD-034 with ADR-0101 and ADR-0098 |
| F | M-10 | OD-053 |
| G | M-2, M-11 | ADR-0093 |

OD-032 gains three more questions (M-1, M-3, M-6). Theme G, previously routed
only from the first four audits, recurs here through runtime ADR-0093.

### CrewAI addendum

The [CrewAI audit](crewai-capability-audit-2026-12-04.md) routes seven more
gaps. They fit the existing themes and add none:

| Theme | CrewAI gaps | Owner records |
| --- | --- | --- |
| A | CR-7 | OD-053 with orchestrator ADR-0072 |
| B | CR-2 | runtime communication boundaries |
| C | CR-1, CR-3 | OD-032, OD-012 with OD-014 |
| E | CR-2, CR-3, CR-4 | runtime communication boundaries; OD-012, OD-052 |
| F | CR-4, CR-5, CR-6, CR-7 | OD-052, OD-053 |

OD-053 gains three questions (CR-5 to CR-7). CR-6 is a baseline owner-boundary
qualification for any admitted working-memory store; CR-5 applies only if
model-assisted consolidation is admitted, and CR-7 only if automatic extraction
is admitted. Theme F, previously the thinnest recurring theme, now recurs
through memory consolidation, store-level owner boundaries and derived model
calls.

### Dify addendum

The [Dify audit](dify-capability-audit-2026-12-04.md) routes six more candidate
questions after the CrewAI audit's integration. They use the existing themes
and owner records; the original audit and theme counts above keep their stated
scope.

| Gap | Themes | Existing owner question |
| --- | --- | --- |
| [DF-1](dify-capability-audit-2026-12-04.md#dify-df-1) | B, C | OD-032 with OD-049: eligible approvers and required-recipient policy |
| [DF-2](dify-capability-audit-2026-12-04.md#dify-df-2) | C, E | OD-043 with OD-012: selected activation and development-scope rules |
| [DF-3](dify-capability-audit-2026-12-04.md#dify-df-3) | B, E | OD-043 with OD-012: declared inbound protocol inputs and Host credential boundaries |
| [DF-4](dify-capability-audit-2026-12-04.md#dify-df-4) | C, E | OD-012 with runtime ADR-0101: current authority for shared binding changes, including bounded automation |
| [DF-5](dify-capability-audit-2026-12-04.md#dify-df-5) | B, F | Deferred OD-034 with OD-053 (OD-028 is resolved by ADR-0073): source audience and applicable connection authority |
| [DF-6](dify-capability-audit-2026-12-04.md#dify-df-6) | E | OD-014 with OD-029: content and retention policy for an admitted durable buffer |

Development attach, external connectors and persistent telemetry remain
conditional on their selected profiles. These six routes add no runtime gap
or implementation requirement; an existing contract or qualification case
may already answer the question. Use each audit's current owner navigation
for disposition while retaining its immutable source and comparison snapshots.

### Mastra addendum

The [Mastra audit](mastra-capability-audit-2026-12-05.md) routes five more
candidate questions. They fit the existing themes and add none:

| Gap | Themes | Existing owner question |
| --- | --- | --- |
| [MS-1](mastra-capability-audit-2026-12-05.md#mastra-ms-1) | B, C | OD-032 item 2: a decision lends none of the decider's authority to the continued action |
| [MS-2](mastra-capability-audit-2026-12-05.md#mastra-ms-2) | B, F | OD-026 with OD-012: a non-starter participant's turn uses that participant's grants |
| [MS-3](mastra-capability-audit-2026-12-05.md#mastra-ms-3) | G, D | Runtime ADR-0093 with ADR-0092: steering that restarts the model request is declared and bounded |
| [MS-4](mastra-capability-audit-2026-12-05.md#mastra-ms-4) | B, F | OD-052: delegation text written by another Agent keeps that Agent's source class |
| [MS-5](mastra-capability-audit-2026-12-05.md#mastra-ms-5) | C, E | OD-014 with OD-012 and OD-029: an owner for product analytics and identifier disclosure |

Theme G gains a runtime question for the first time since the Microsoft Agent
Framework addendum. MS-5 is the first route for identifiers, as distinct from
content, leaving the deployment.

### Letta addendum

The [Letta audit](letta-capability-audit-2026-12-05.md) routes nine more
candidate questions. They fit the existing themes and add none:

| Gap | Themes | Existing owner question |
| --- | --- | --- |
| [LT-1](letta-capability-audit-2026-12-05.md#letta-lt-1) | G, F, A | OD-053: what an active Run sees when its memory changes mid-Run |
| [LT-2](letta-capability-audit-2026-12-05.md#letta-lt-2) | F, D, A | OD-053 with OD-029: Agent retirement disposes of memory and fences pending writers |
| [LT-3](letta-capability-audit-2026-12-05.md#letta-lt-3) | D, A, F | OD-053: a background memory writer's outcome is durable and classified |
| [LT-4](letta-capability-audit-2026-12-05.md#letta-lt-4) | F, C | OD-029 with OD-053: memory revisions stay inside erasure scope |
| [LT-5](letta-capability-audit-2026-12-05.md#letta-lt-5) | A, B | OD-032: a reply to a pending approval never supplies the action's outcome |
| [LT-6](letta-capability-audit-2026-12-05.md#letta-lt-6) | A, D | OD-032: a cut-off tool call reaches the Agent as outcome-unknown |
| [LT-7](letta-capability-audit-2026-12-05.md#letta-lt-7) | B, C | OD-026 with OD-012 and OD-052: authority for a turn another Agent's message started |
| [LT-8](letta-capability-audit-2026-12-05.md#letta-lt-8) | B, C | OD-026 with OD-012: multi-recipient messages resolve under the sender's scope |
| [LT-9](letta-capability-audit-2026-12-05.md#letta-lt-9) | C, E | OD-043 with OD-012: an imported definition package never changes definitions in place |

Four of the nine concern working memory, the subject of the owner's
2026-12-05 universal memory library direction. LT-9 gives the previously
unrouted Paperclip P-9 a conditional route, because OD-044 is resolved.

## Implications and limits

### Suggested review order

The order below retains the six-audit comparison preceding the CrewAI, Dify,
Mastra and Letta addenda; their added questions do not strengthen those
historical frequency claims.

This is a research suggestion. Owners choose order from the selected product
slice, current accepted constraints and cost of a late change. A refinement
already covered by an owner may need only a qualification case; deferred
capabilities need no implementation solely to clear this list.

1. **OD-049, trigger-originated work.** For a selected unattended-trigger
   capability, its five routed questions touch themes A, B, C and D. Compare
   them with the existing occurrence/authority contract before adding machinery.
2. **Failure class and hold: ADR-0094 with OD-004.** Theme D recurs across the
   six audits. The Runtime proposal and consumer open decision must still
   establish whether the selected slice needs a new class or hold; documentation
   coverage does not qualify an Agent-level suspension mechanism.
3. **Authority provenance: OD-052 with OD-012.** Theme B recurs across all six
   audits. Resolve an applicable authority boundary before freezing a costly
   connector contract; deferred OD-034 remains deferred. Document length does
   not establish implementation cost.
4. **Interactive session refinements: ADR-0092, ADR-0093 and ADR-0097.** Review
   the selected provider profile against accepted ADR-0091. Preserve its control
   uncertainty and restart boundaries; choose the smallest necessary refinement.
   Relative implementation cost has not been measured by this synthesis.

These are conditional on product scope and can wait: hosted pools (ADR-0103,
ADR-0098), connector replies (H-4, deferred under OD-034), extension activation
(OD-042, OD-043), definition sharing (P-9), and active rendering (OD-054,
which already allows an inert view).

### What not to conclude

- Recurrence is not severity or independent proof of the same defect. The
  grouping spans different products, configurations and a framework. A route
  may already be covered or call only for a bounded acceptance scenario.
- No audit proposes copying a competitor architecture. The OpenHands audit's
  practical disposition also applies to these addenda: prefer small refinements
  to existing owners.
- Counts depend on how each audit split its gaps. T3 Code has more gaps
  because its audit split runtime and orchestrator questions finely, not
  because it has more defects.

### Limits

- This page derives from the four original audits, the LangGraph, Microsoft
  Agent Framework, CrewAI, Dify and Mastra addenda, and owner records at the named
  snapshots. Current owners may have revised them.
- The source-reading and deployment limits of each audit carry over; no
  execution or comparative qualification is added by this synthesis.
- Theme assignment is a judgment. Several gaps fit two themes and are listed
  under both.

### Follow-up reconciliation (2026-12-04)

The original four-audit count included unrouted P-9. This revision separates
that count, updates the LangGraph totals and retains the original owner pins.
It removes the unsupported OpenHands pool-reuse assertion and unmeasured
comparative-cost claims; no finding ID, adopted decision or product score changes.

A later check at orchestrator `c9ef64d` and runtime `bb17ed69` found that
agent-runtime#280 has merged: runtime ADR-0102 and ADR-0103 are on main with
`status: proposed`. The record-status paragraph above keeps its original
snapshot. The Dify row no longer names OD-028 as a consumer, because orchestrator
ADR-0073 resolved it.

## Sources

- [Paperclip audit, implications](paperclip-capability-audit-2026-12-03.md#implications-and-limits)
- [T3 Code audit, routing](t3code-capability-audit-2026-12-03.md#routing-2026-12-04)
- [OpenClaw audit, routing](openclaw-capability-audit-2026-12-03.md#routing-2026-12-04)
- [OpenHands audit, routing](openhands-capability-audit-2026-12-03.md#routing-and-current-owner-records-2026-12-04)
- [LangGraph audit, current owner routes](langgraph-capability-audit-2026-12-04.md#routing-2026-12-04)
- [Microsoft Agent Framework audit, current owner routes](microsoft-agent-framework-capability-audit-2026-12-04.md#routing-2026-12-04)
- [CrewAI audit, current owner routes](crewai-capability-audit-2026-12-04.md#routing-2026-12-04)
- [Dify audit, current owner routes](dify-capability-audit-2026-12-04.md#routing-2026-12-04)
- [Mastra audit, current owner routes](mastra-capability-audit-2026-12-05.md#routing-2026-12-05)
- [Orchestrator open decisions at `34bc6a0`](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/34bc6a0cd2ea0fbdbd7a2b0bb56cfe0c6802a024/docs/open-decisions)
- [Runtime decisions at `a09439f6`](https://github.com/agent-teams-ai/agent-runtime/tree/a09439f6fdc9489ca560627735105d5d94375e00/docs/decisions)
