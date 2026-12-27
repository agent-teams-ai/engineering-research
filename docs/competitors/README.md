---
id: docs.competitors
type: index
status: active
owner: research/maintainers
summary: Dossiers, comparison boards, and the bounded competitor watchlist.
---

# Competitor Research

Assess the exact edition and evidence basis before reading a score. The watchlist is a research queue, not a ranked league table.

## Follow a research question

Read the dated follow-ups in each dossier. The date in a filename identifies
the original study and can predate later corrections.

| Question | Relevant comparisons |
| --- | --- |
| Did an interrupted task resume once, with the right scope? | [Paperclip](paperclip.md), [CrewAI](crewai-capability-audit-2026-12-04.md), [OpenHands](openhands-capability-audit-2026-12-03.md) and [Dify](dify-capability-audit-2026-12-04.md) |
| Can a result survive retries or provider refusal? | [OpenClaw](openclaw-capability-audit-2026-12-03.md), [Multica](multica-targeted-source-audit-2026-12-03.md) and [Microsoft Agent Framework](microsoft-agent-framework-capability-audit-2026-12-04.md) |
| Which findings affect a product decision? | [Owner-plan follow-up](agent-teams.md#targeted-owner-plan-follow-up--2026-12-09), [decision register](../lessons/preimplementation-decisions.md) and [current applicability plans](../README.md#delivery-boundary) |

For the next pass, check the [watchlist](competitor-watchlist.md) and
[review queue](../methodology/research-maintenance.md#initial-review-queue).
Keep a proposed acceptance scenario separate from an observed failure.

## Documents

Grouped by research purpose.

### Architecture dossiers

- [Agent Teams](agent-teams.md) — Separate current evidence, conditional target design and unresolved product-owner decisions.
- [Paperclip](paperclip.md) — Source-audited execution strengths, scaling risks, counterevidence and transferable lessons.
- [PraisonAI and Agent Teams architecture review](praisonai-and-agent-teams-architecture-review.md) — SDK flexibility, one-agent deployment, recovery, parallel results and evaluation.
- [AutoGPT vs Agent Teams: architecture and Python ecosystem](autogpt-vs-agent-teams-architecture-and-python-ecosystem.md) — Current Platform source, Runtime v3 target comparison, plugins, Python/memory, reproducible narrow probe and independent review.
- [Conductor documentation audit — 2026-12-03](conductor-documentation-audit-2026-12-03.md) — Documentation-only audit of Conductor workspaces, agent execution, review and failure handling; coverage against owner decisions and routed gaps.
- [Loom Dictator live customization 2026-12-04](loom-dictator-live-customization-2026-12-04.md) — Full pinned source comparison, integrated-versus-standalone cohort, eight conditional owner priorities and a bounded Configure TEST handoff; execution evidence remains pending.
- [Waku Agent source audit — 2026-11-23](waku-agent-2026-11-23.md) — Pinned loop, graph, memory, inbox/approval/hosted analysis; current-versus-target scorecard, owner-specific ideas and risk cases.
- [Multica targeted source audit — 2026-12-03](multica-targeted-source-audit-2026-12-03.md) — Pinned work lifecycle, agent runtime and extension audit; failure scenarios, coverage against current owner decisions and owner-routed gaps.
- [LangGraph product-capability source audit — 2026-12-04](langgraph-capability-audit-2026-12-04.md) — Pinned library, agent middleware, Agent Server and multi-agent audit; conditional risks, coverage against owner decisions and eight routed gaps.
- [Microsoft Agent Framework product-capability source audit — 2026-12-04](microsoft-agent-framework-capability-audit-2026-12-04.md) — Pinned workflow, approval, hosting, tool-isolation, multi-agent and memory audit; conditional risks, coverage against owner decisions and eleven routed gaps.
- [CrewAI product-capability source audit — 2026-12-04](crewai-capability-audit-2026-12-04.md) — Pinned flow, human-feedback, tool-hook, A2A, consent, delegation and memory audit; conditional risks, coverage against owner decisions and seven routed gaps.
- [OpenHands product-capability source audit — 2026-12-03](openhands-capability-audit-2026-12-03.md) — Pinned Agent Canvas, automation and agent-server source observations; conditional risks, owner coverage and candidate refinements.
- [OpenClaw product-capability source audit — 2026-12-03](openclaw-capability-audit-2026-12-03.md) — Pinned channel, execution and gateway source observations; trust-model limits, owner coverage and candidate refinements.
- [T3 Code product-capability source audit — 2026-12-03](t3code-capability-audit-2026-12-03.md) — Pinned session control, provider runtime and remote-access audit; source findings, owner decision coverage and candidate refinements.
- [Waku Agent second-pass source audit — 2026-11-23](waku-agent-second-pass-2026-11-23.md) — Dated exact-head CI and Docker evidence, defensive risk review and bounded owner follow-through; historical scores remain unchanged.
- [Dify product-capability source audit — 2026-12-04](dify-capability-audit-2026-12-04.md) — Pinned workflow, human-input, trigger, plugin, credential, tenancy, knowledge and telemetry audit; security-relevant classes summarized without detail, coverage against owner decisions and six routed gaps.
- [Mastra product-capability source audit — 2026-12-05](mastra-capability-audit-2026-12-05.md) — Pinned workflow, approval, schedule, tool, MCP, auth, channel, sandbox, delegation, signal and memory audit; security-relevant classes summarized without detail, coverage against owner decisions and five routed gaps.
- [Letta product-capability source audit — 2026-12-05](letta-capability-audit-2026-12-05.md) — Pinned memory, sleep-time agent, approval, tool sandbox, MCP, multi-agent, tenancy and agent-file audit; security-relevant classes summarized without detail, coverage against owner decisions and nine routed gaps.

### Comparison and follow-up

- [Paradev targeted source audit — 2026-12-02](competitor-watchlist.md#paradev-targeted-source-audit-2026-12-02) — Pinned workspace, Temporal, task/agent/channel, remote host, mobile, review, sync and integration patterns; critical transfer register and owner routes, not an adoption or capacity claim.
- [Technical Comparison](technical-comparison.md) — Thirty-criterion evidence matrix and explicitly scoped architecture comparison views.
- [Competitor gap synthesis — 2026-12-04](competitor-gap-synthesis-2026-12-04.md) — Advisory themes across Paperclip, T3 Code, OpenClaw, OpenHands, LangGraph, Microsoft Agent Framework, CrewAI, Dify, Mastra and Letta; dated evidence, current owner routes and conditional review priorities.
- [Competitor gap prioritization — 2026-12-04](competitor-gap-prioritization-2026-12-04.md) — Advisory ranking of all 77 audit gaps: 30 owner-question clusters, V1-core versus conditional scope, late-change cost, a ten-item review order and five scope choices that park 25 conditional gaps.
- [Open-decision readiness after competitor routing — 2026-12-04](open-decision-readiness-2026-12-04.md) — Readiness verdicts for the seventeen open decisions with routed sections, unblocking scope choices, proposed splits, draft resolutions and verified inconsistencies; none is ready to close.
- [Paperclip product-capability source audit — 2026-12-03](paperclip-capability-audit-2026-12-03.md) — Pinned governance, runtime and extension capabilities against current owner decisions; nine owner-routed gaps, no score change.
- [Paperclip targeted triage — 2026-11-18](paperclip-2026-11-18-triage.md) — Incremental cursor and queue implementation changes, reported simulated-load results, owner-plan and watchlist reconciliation; historical scores remain untouched.
- [Competitor Watchlist](competitor-watchlist.md) — Relevant product, framework and infrastructure cohorts with honest audit status.
- [AgentField targeted source audit — 2026-11-30](competitor-watchlist.md#agentfield-targeted-source-audit-2026-11-30) — Pinned control-plane and harness patterns, failure modes, acceptance cases and owner routes; no executed competitor tests or new adoption.
- [AgentField deeper verification — 2026-11-30](competitor-watchlist.md#agentfield-deeper-verification-2026-11-30) — Eight executed isolated probes, exact replay/routing/security/approval findings, further owner-local acceptance research.
- [AgentField evidence reconciliation and owner gap review](competitor-watchlist.md#agentfield-evidence-reconciliation-and-owner-gap-review-2026-11-30) — Current owner evidence and residual experiments.
- [AgentField further verification and final research scope](competitor-watchlist.md#agentfield-durable-relay-and-webhook-delivery-verification-2026-11-30) — Durable relay and webhook results, exact release identity, retained 53 isolated cases, and limits on further adoption claims.
- [AgentField released-server verification](competitor-watchlist.md#agentfield-released-server-verification-2026-11-30) — Verified upstream release binary, five actual local HTTP and crash-recovery scenario groups; exact evidence archive and residual qualification.

### Specialist review mechanisms

- [Task Verification competitor mechanisms](../studies/task-verification-handoff-2026-11-22.md#competitor-mechanisms-and-the-reuse-decision) — Focused requirement verification, feedback, evidence acquisition and bounded correction; linked source audit rather than a second architecture scorecard.

[Documentation map](../README.md)
