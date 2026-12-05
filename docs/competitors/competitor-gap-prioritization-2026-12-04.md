---
id: research.competitors.gap-prioritization-2026-12-04
type: research
status: active
owner: research/maintainers
summary: "Advisory ranking of the 77 competitor audit gaps: 30 owner-question clusters, V1-core versus conditional scope, late-change cost and a ten-item review order."
related:
  - research.competitors.gap-synthesis-2026-12-04
---

# Competitor gap prioritization — 2026-12-04

**Automated AI-assisted research — advisory proposal for critical human/owner
review; not an accepted ADR, proven product defect, implementation authorization
or qualification claim.**

## Scope and status

The [competitor gap synthesis](competitor-gap-synthesis-2026-12-04.md) groups
the audit findings by theme and keeps a review order based on the first six
audits. This page reads all eight audits together and ranks owner questions
instead of themes. It adds no new source evidence.

The eight audits route 77 gaps: Paperclip P-1 to P-9, T3 Code T-1 to T-17,
OpenClaw O-1 to O-7 and R-1 to R-3, OpenHands H-1 to H-9, LangGraph L-1 to L-8,
Microsoft Agent Framework M-1 to M-11, CrewAI CR-1 to CR-7 and Dify DF-1 to DF-6.
76 have an owner route; P-9 has none. Record status was read on 2026-12-04 at
orchestrator `c9ef64d` and runtime `bb17ed69`.

Two judgments are applied to every gap:

- **Profile.** *V1 core* if the question applies to a V1 profile under
  [ADR-0115](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/decisions/0115-canonical-fully-local-v1-adoption.md) (Managed SaaS, Standalone Self-Hosted Server and Fully Local)
  without an optional capability. Otherwise *conditional*, naming the
  capability that would have to be selected first.
- **Late-change cost.** *Shape-fixing* if the answer fixes a persisted shape,
  a public protocol or contract field, or identity or authority semantics.
  Otherwise *additive*: a qualification case or a refinement that can be added
  later. This is a qualitative signal, not an effort estimate.

The ranking below is a research suggestion. Owners order work by the selected
product slice and accepted constraints; a question already answered by an
owner may need only a qualification case.

## Evidence and counterevidence

### Counts

| Measure | Gaps |
| --- | --- |
| V1 core | 30 |
| Conditional | 47 |
| Shape-fixing | 47 |
| Additive | 30 |
| V1 core and shape-fixing | 22 |

The 22 V1-core, shape-fixing gaps are P-1, P-2, P-4, P-7, T-1, T-2, T-4,
T-10, O-1, O-4, O-5, H-8, L-1, L-5, M-1, M-2, M-4, M-11, CR-1, CR-3, DF-1 and
DF-4. Counts depend on how each audit split its gaps; they are not severity.

### Owner-question clusters

Gaps asking essentially the same owner question are merged. Thirty clusters
remain; fifteen have at least one V1-core member.

| Cluster | Gaps | Owner records | Profile |
| --- | --- | --- | --- |
| K1. A trigger occurrence keeps its identity | [H-1](openhands-capability-audit-2026-12-03.md#openhands-h-1), [O-3](openclaw-capability-audit-2026-12-03.md) | [OD-049](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-049-trigger-originated-work.md) | triggers |
| K2. Trigger acting principal and definition version | [H-2](openhands-capability-audit-2026-12-03.md#openhands-h-2), [L-3](langgraph-capability-audit-2026-12-04.md#langgraph-l-3) | [OD-049](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-049-trigger-originated-work.md) | triggers |
| K3. Published failure class and run-eligibility hold | [P-4](paperclip-capability-audit-2026-12-03.md), [T-9](t3code-capability-audit-2026-12-03.md), [H-3](openhands-capability-audit-2026-12-03.md#openhands-h-3) | [runtime ADR-0094](https://github.com/agent-teams-ai/agent-runtime/blob/bb17ed693c88440f4891b3eacf6edbc922633b5f/docs/decisions/0094-published-person-actionable-failure-classification.md), [OD-004](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-004-runtime-capability-ports.md), [OD-049](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-049-trigger-originated-work.md) | V1 core (H-3 triggers) |
| K4. Consumption-limit hold and resume | [P-1](paperclip-capability-audit-2026-12-03.md), [T-11](t3code-capability-audit-2026-12-03.md) | [OD-024](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-024-usage-accounting-boundaries-and-exact-quantities.md), [runtime ADR-0099](https://github.com/agent-teams-ai/agent-runtime/blob/bb17ed693c88440f4891b3eacf6edbc922633b5f/docs/decisions/0099-published-provider-allowance-window-observation.md) | V1 core (T-11 optional) |
| K5. Profile-qualified published guarantees | [T-10](t3code-capability-audit-2026-12-03.md), [T-8](t3code-capability-audit-2026-12-03.md) | [runtime ADR-0094](https://github.com/agent-teams-ai/agent-runtime/blob/bb17ed693c88440f4891b3eacf6edbc922633b5f/docs/decisions/0094-published-person-actionable-failure-classification.md), [runtime ADR-0098](https://github.com/agent-teams-ai/agent-runtime/blob/bb17ed693c88440f4891b3eacf6edbc922633b5f/docs/decisions/0098-host-resource-containment-for-concurrent-agent-processes.md) | V1 core |
| K6. Approval lifecycle and approver eligibility | [P-2](paperclip-capability-audit-2026-12-03.md), [L-1](langgraph-capability-audit-2026-12-04.md#langgraph-l-1), [M-3](microsoft-agent-framework-capability-audit-2026-12-04.md#maf-m-3), [CR-1](crewai-capability-audit-2026-12-04.md#crewai-cr-1), [DF-1](dify-capability-audit-2026-12-04.md#dify-df-1) | [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) | V1 core |
| K7. Approval binds the exact input | [M-1](microsoft-agent-framework-capability-audit-2026-12-04.md#maf-m-1), [L-2](langgraph-capability-audit-2026-12-04.md#langgraph-l-2) | [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-032-last-mile-side-effect-safety.md), [runtime ADR-0102](https://github.com/agent-teams-ai/agent-runtime/blob/bb17ed693c88440f4891b3eacf6edbc922633b5f/docs/decisions/0102-provider-permission-option-mapping.md) | V1 core (L-2 edited approvals) |
| K8. Runtime permission-request integrity | [H-8](openhands-capability-audit-2026-12-03.md#openhands-h-8), [M-4](microsoft-agent-framework-capability-audit-2026-12-04.md#maf-m-4), [M-2](microsoft-agent-framework-capability-audit-2026-12-04.md#maf-m-2) | [runtime ADR-0102](https://github.com/agent-teams-ai/agent-runtime/blob/bb17ed693c88440f4891b3eacf6edbc922633b5f/docs/decisions/0102-provider-permission-option-mapping.md), [runtime ADR-0093](https://github.com/agent-teams-ai/agent-runtime/blob/bb17ed693c88440f4891b3eacf6edbc922633b5f/docs/decisions/0093-interactive-steering-into-an-active-turn.md), refining [runtime ADR-0091](https://github.com/agent-teams-ai/agent-runtime/blob/bb17ed693c88440f4891b3eacf6edbc922633b5f/docs/decisions/0091-interactive-agent-session-synthetic-vertical-slice.md) | V1 core |
| K9. Input into an active session | [P-6](paperclip-capability-audit-2026-12-03.md), [T-3](t3code-capability-audit-2026-12-03.md), [M-11](microsoft-agent-framework-capability-audit-2026-12-04.md#maf-m-11), [T-1](t3code-capability-audit-2026-12-03.md) | [runtime ADR-0093](https://github.com/agent-teams-ai/agent-runtime/blob/bb17ed693c88440f4891b3eacf6edbc922633b5f/docs/decisions/0093-interactive-steering-into-an-active-turn.md), [runtime ADR-0097](https://github.com/agent-teams-ai/agent-runtime/blob/bb17ed693c88440f4891b3eacf6edbc922633b5f/docs/decisions/0097-interactive-queue-hold-after-interrupt-or-uncertainty.md) | V1 core (P-6, T-3 steering) |
| K10. Delivery to busy or several Agents | [T-2](t3code-capability-audit-2026-12-03.md), [O-1](openclaw-capability-audit-2026-12-03.md) | [OD-026](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-026-communication-notification-and-attention.md) | V1 core |
| K11. Liveness budgets | [R-1](openclaw-capability-audit-2026-12-03.md), [L-8](langgraph-capability-audit-2026-12-04.md#langgraph-l-8) | [runtime ADR-0092](https://github.com/agent-teams-ai/agent-runtime/blob/bb17ed693c88440f4891b3eacf6edbc922633b5f/docs/decisions/0092-interactive-turn-liveness-budgets.md) | V1 core (R-1 optional) |
| K12. Handoff yield and release | [P-7](paperclip-capability-audit-2026-12-03.md), [L-5](langgraph-capability-audit-2026-12-04.md#langgraph-l-5) | [OD-006](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-006-initial-aggregate-boundaries.md) | V1 core |
| K13. Source-trust provenance and content-policy order | [P-3](paperclip-capability-audit-2026-12-03.md), [T-16](t3code-capability-audit-2026-12-03.md), [M-7](microsoft-agent-framework-capability-audit-2026-12-04.md#maf-m-7) | [OD-052](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-052-source-trust-containment.md) | containment |
| K14. Indirect execution stays within grants | [T-13](t3code-capability-audit-2026-12-03.md), [M-6](microsoft-agent-framework-capability-audit-2026-12-04.md#maf-m-6) | [OD-052](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-052-source-trust-containment.md), [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-032-last-mile-side-effect-safety.md) | egress or code-execution profiles |
| K15. No authority widening without current consent | [T-4](t3code-capability-audit-2026-12-03.md), [O-4](openclaw-capability-audit-2026-12-03.md), [T-17](t3code-capability-audit-2026-12-03.md), [O-5](openclaw-capability-audit-2026-12-03.md) | [OD-012](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-012-identity-authorization-tenant-isolation.md), [OD-038](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-038-runtime-worker-connectivity-and-enrollment.md), [OD-029](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-029-data-retention-and-erasure-policy.md) | V1 core |
| K16. Extension activation consent and scope | [P-8](paperclip-capability-audit-2026-12-03.md), [H-5](openhands-capability-audit-2026-12-03.md#openhands-h-5), [DF-2](dify-capability-audit-2026-12-04.md#dify-df-2) | [OD-043](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-043-extension-lifecycle-catalog-and-hot-update.md), [OD-042](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-042-frontend-extension-contribution-model.md) | extensions |
| K17. Host values reach extensions only by declared binding | [M-5](microsoft-agent-framework-capability-audit-2026-12-04.md#maf-m-5), [DF-3](dify-capability-audit-2026-12-04.md#dify-df-3) | [OD-043](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-043-extension-lifecycle-catalog-and-hot-update.md) | extensions |
| K18. Credential-binding authority | [DF-4](dify-capability-audit-2026-12-04.md#dify-df-4), [H-6](openhands-capability-audit-2026-12-03.md#openhands-h-6), [R-3](openclaw-capability-audit-2026-12-03.md) | [OD-012](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-012-identity-authorization-tenant-isolation.md), [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-032-last-mile-side-effect-safety.md), [runtime ADR-0101](https://github.com/agent-teams-ai/agent-runtime/blob/bb17ed693c88440f4891b3eacf6edbc922633b5f/docs/decisions/0101-agent-usable-credentials-without-agent-readable-values.md) | V1 core (H-6 source control, R-3 optional) |
| K19. Redaction and export authority | [O-7](openclaw-capability-audit-2026-12-03.md), [CR-3](crewai-capability-audit-2026-12-04.md#crewai-cr-3), [DF-6](dify-capability-audit-2026-12-04.md#dify-df-6) | [OD-014](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-014-observability-and-opentelemetry.md), [OD-012](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-012-identity-authorization-tenant-isolation.md) | V1 core (DF-6 durable buffers) |
| K20. Working-memory admission and owner boundary | [P-5](paperclip-capability-audit-2026-12-03.md), [L-6](langgraph-capability-audit-2026-12-04.md#langgraph-l-6), [CR-6](crewai-capability-audit-2026-12-04.md#crewai-cr-6) | [OD-053](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-053-agent-working-memory.md) | working memory |
| K21. Derived writers and derived model calls | [L-7](langgraph-capability-audit-2026-12-04.md#langgraph-l-7), [M-10](microsoft-agent-framework-capability-audit-2026-12-04.md#maf-m-10), [CR-5](crewai-capability-audit-2026-12-04.md#crewai-cr-5), [CR-7](crewai-capability-audit-2026-12-04.md#crewai-cr-7), [CR-4](crewai-capability-audit-2026-12-04.md#crewai-cr-4) | [OD-053](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-053-agent-working-memory.md), [OD-052](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-052-source-trust-containment.md) | memory derivation |
| K22. Context continuity across restart and compaction | [T-12](t3code-capability-audit-2026-12-03.md), [R-2](openclaw-capability-audit-2026-12-03.md) | [OD-013](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-013-partial-failure-and-compensation.md), [runtime ADR-0100](https://github.com/agent-teams-ai/agent-runtime/blob/bb17ed693c88440f4891b3eacf6edbc922633b5f/docs/decisions/0100-published-native-compaction-observation.md) | V1 core (R-2 optional) |
| K23. Connector and remote-agent boundaries | [O-2](openclaw-capability-audit-2026-12-03.md), [H-4](openhands-capability-audit-2026-12-03.md#openhands-h-4), [M-8](microsoft-agent-framework-capability-audit-2026-12-04.md#maf-m-8), [DF-5](dify-capability-audit-2026-12-04.md#dify-df-5), [CR-2](crewai-capability-audit-2026-12-04.md#crewai-cr-2), [M-9](microsoft-agent-framework-capability-audit-2026-12-04.md#maf-m-9) | [OD-034](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-034-external-integration-management.md) (deferred), [OD-012](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-012-identity-authorization-tenant-isolation.md), [OD-032](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-032-last-mile-side-effect-safety.md), [OD-033](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-033-ooda-convergence-and-context-activation.md) | connectors or A2A |
| K24. Outbound callbacks and notification channels | [L-4](langgraph-capability-audit-2026-12-04.md#langgraph-l-4), [T-15](t3code-capability-audit-2026-12-03.md) | [OD-026](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-026-communication-notification-and-attention.md) | callbacks or channels |
| K25. Opening agent-produced active content | [T-14](t3code-capability-audit-2026-12-03.md), [H-7](openhands-capability-audit-2026-12-03.md#openhands-h-7) | [OD-054](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-054-rendering-agent-produced-active-content.md) | active rendering |
| K26. Hosted sandbox claims | [H-9](openhands-capability-audit-2026-12-03.md#openhands-h-9) | [runtime ADR-0103](https://github.com/agent-teams-ai/agent-runtime/blob/bb17ed693c88440f4891b3eacf6edbc922633b5f/docs/decisions/0103-hosted-sandbox-claim-authentication-and-mounted-identity.md) | hosted pools |
| K27. Workspace revert and multi-repository Work | [T-7](t3code-capability-audit-2026-12-03.md), [T-6](t3code-capability-audit-2026-12-03.md) | [OD-051](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-051-turn-revert-semantics.md), [OD-050](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-050-execution-directory-allocation-envelope-and-release.md) | joint revert or multi-repository Work |
| K28. Plan-first execution | [T-5](t3code-capability-audit-2026-12-03.md) | [OD-055](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-055-plan-first-execution.md) | planning workflow |
| K29. Host posture diagnostics | [O-6](openclaw-capability-audit-2026-12-03.md) | [OD-021](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions/OD-021-local-supervisor-lifecycle-and-distribution.md) | V1 core (Fully Local) |
| K30. Definition portability | [P-9](paperclip-capability-audit-2026-12-03.md) | unrouted | cross-tenant sharing |

V1-core labels for K10, K12 and O-5 are judgments: no owner record states
that multi-Agent delivery, handoff or restore is in the first slice. The
owner should confirm them.

### Route flags

- M-8 and DF-5 route to OD-034, which is `deferred` under [ADR-0074](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/decisions/0074-defer-external-connector-platform.md).
  H-4 and H-6 name OD-034 as a companion, but their sections sit in the open
  OD-032; H-6 does not depend on connectors.
- P-9's suggested home is a one-line constraint in OD-044, which is
  `resolved` and has no portability text. H-9 names resolved OD-036 as a
  consumer; its live route is runtime ADR-0103.
- DF-5 and the synthesis Dify table named OD-028 as a consumer; this
  revision corrects both. OD-028 is resolved by [ADR-0073](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/decisions/0073-separate-agent-context-bounded-context.md).
- The synthesis recorded runtime ADR-0102 and ADR-0103 as being in an open
  pull request. Both are now on runtime main with `status: proposed`; this
  revision notes that in the synthesis reconciliation.
- The Paperclip audit has no routing section; its routes come from the
  synthesis. P-2's audit text also names OD-012 question 6, which the
  synthesis route omits.

## Implications and limits

### Suggested review order

Each item is an owner question with V1-core, shape-fixing members. Items
1 and 2 come first because other items wait on them: the companion
[open-decision readiness review](open-decision-readiness-2026-12-04.md) found
that several routed sections defer to an undecided governance classification
or approver rule.

1. **Governance-action classification (OD-012).** K15, K18 and K19, and
   approver eligibility in K6: T-4, O-4, O-5, DF-4, CR-3. OD-012 lists three
   alternatives for human-only governance actions and selects none. Sections
   in OD-012, OD-014 and OD-043 defer to that classification. Under the
   ordinary profile of runtime ADR-0090 a same-user process can pass a check
   that relies on a local file, so the owner also has to say what Fully Local
   offers here.
2. **Approval decision semantics (OD-032).** K6 and K7: P-2, L-1, M-3, CR-1,
   DF-1, M-1. The routed sections are mutually consistent; eligibility waits
   on item 1 and the dispatch boundary on the OD-032 core.
3. **Runtime permission-request integrity.** K8: H-8, M-4, M-2. Accepting or
   narrowing proposed runtime ADR-0102 and ADR-0093 refines accepted runtime
   ADR-0091.
4. **Input into an active session.** K9: T-1, M-11. Proposed runtime ADR-0097
   and ADR-0093; steering itself (P-6, T-3) stays conditional.
5. **Published failure class and guarantees.** K3 and K5: P-4, T-10. Proposed
   runtime ADR-0094 and ADR-0098 with OD-004.
6. **Agent- and Team-scope holds.** K3 and K4: P-4, P-1. OD-004 and OD-024
   both cite a manual hold that no record defines, and [ADR-0080](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/decisions/0080-orchestration-scope-project-authority-and-disposition.md) names a
   gate owner for Project scope only. One record should own these sources.
7. **Delivery to busy or several Agents.** K10: T-2, O-1, in OD-026.
8. **Handoff yield and release.** K12: P-7, L-5, in OD-006.
9. **Liveness and context continuity.** K11 and K22: L-8, T-12. V1 core but
   additive; qualification cases can follow the first slice.
10. **Host posture diagnostics.** K29: O-6, in OD-021. V1 core for Fully
    Local, additive.

### Scope choices that shorten the queue

Five product-scope choices decide whether 25 of the 47 conditional gaps need
any work before V1. Each option already exists in its record:

| Choice | Existing option | Gaps it parks |
| --- | --- | --- |
| Unattended triggers in V1 | OD-049 option 3: defer triggers | O-3, H-1, H-2, H-3, L-3 |
| Durable Agent working memory | OD-053 first decision item; [ADR-0073](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/decisions/0073-separate-agent-context-bounded-context.md) keeps generalized memory outside the minimum slice | P-5, L-6, L-7, M-10, CR-5, CR-6, CR-7 |
| Active rendering | OD-054 option 3: source display or download only | T-14, H-7 |
| Third-party extension activation and dynamic skill or MCP admission | [ADR-0074](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/decisions/0074-defer-external-connector-platform.md) excludes a public plugin SPI from V1; OD-043 lists deferral as an alternative | P-8, H-5, M-5, DF-2, DF-3 |
| Connectors and A2A | Already deferred by [ADR-0074](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/decisions/0074-defer-external-connector-platform.md) and OD-034 | O-2, H-4, M-8, DF-5, CR-2, M-9 |

Parking a gap keeps its section as a resume-time question; it does not
close it. The remaining 22 conditional gaps are single-capability questions
that stay with their owner until that capability is selected.

### What not to conclude

- A cluster's size is not severity. Ranking uses profile and late-change
  cost, both judgments recorded above.
- Shape-fixing does not mean expensive or urgent; it means a late change
  would touch stored data, a contract or authority meaning.
- No item requires new machinery. An accepted ADR or a qualification case may
  already answer a question.

### Limits

- Derived from the eight audits, the synthesis and owner records at the
  named commits. Owners may revise those records.
- No source was executed. The audits' reading and deployment limits carry
  over.
- Profile and cost labels for each gap are one reviewer's judgment and were
  not independently reviewed.

## Sources

- [Competitor gap synthesis](competitor-gap-synthesis-2026-12-04.md)
- [Open-decision readiness review](open-decision-readiness-2026-12-04.md)
- [Paperclip audit](paperclip-capability-audit-2026-12-03.md),
  [T3 Code audit](t3code-capability-audit-2026-12-03.md),
  [OpenClaw audit](openclaw-capability-audit-2026-12-03.md),
  [OpenHands audit](openhands-capability-audit-2026-12-03.md),
  [LangGraph audit](langgraph-capability-audit-2026-12-04.md),
  [Microsoft Agent Framework audit](microsoft-agent-framework-capability-audit-2026-12-04.md),
  [CrewAI audit](crewai-capability-audit-2026-12-04.md),
  [Dify audit](dify-capability-audit-2026-12-04.md)
- [Orchestrator open decisions at `c9ef64d`](https://github.com/agent-teams-ai/agent-teams-orchestrator/tree/c9ef64d9ccf484d9c9ff8d75ddd874272aa563d0/docs/open-decisions)
- [Runtime decisions at `bb17ed69`](https://github.com/agent-teams-ai/agent-runtime/tree/bb17ed693c88440f4891b3eacf6edbc922633b5f/docs/decisions)
