---
id: research.competitors.watchlist
type: research
status: active
owner: research/maintainers
summary: Relevant product, framework and infrastructure cohorts with honest audit status.
---

# Competitor Watchlist

This is a **research priority set**, not a scored league table. Existing research already supplies targeted lessons for most entries. Primary pages below were checked on 2026-11-03; rolling pages establish watchlist relevance only and must be pinned/refreshed during a real review. No new competitor runtime was installed or benchmarked for this draft.

## Narrow release triage — 2026-12-30

- **Microsoft Agent Framework Python:** [1.29.0](https://github.com/microsoft/agent-framework/releases/tag/python-1.29.0), December 18, commit [cfb601e](https://github.com/microsoft/agent-framework/commit/cfb601ed0db8b41c6834a85b1d7062af8f28d528). [Merged PR 10823](https://github.com/microsoft/agent-framework/pull/10823), `e48a96ed0026881e20c1cace1cf514922aca7390`: inspected patch for the experimental [loop budget](https://github.com/microsoft/agent-framework/blob/cfb601ed0db8b41c6834a85b1d7062af8f28d528/python/packages/core/agent_framework/_harness/_loop_budget.py) and decision record. Prior spend seeds and current invocation usage are distinct; token/cost checks occur between completed iterations and can overshoot by an iteration. Duration checks differ between non-streaming and streaming; application owns cross-invocation ledger. Useful to P1–P4 / [OD-024](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/60d991d1f2882bfd9bc7b628f9ead5818a4f91a4/docs/open-decisions/OD-024-usage-accounting-boundaries-and-exact-quantities.md); not a hard distributed allowance, fleet qualification, or a new Runtime requirement. Upstream tests not run.
- **OpenHands:** [v1.56.0](https://github.com/OpenHands/OpenHands/releases/tag/v1.56.0), December 18, commit [072591e](https://github.com/OpenHands/OpenHands/commit/072591ef0598532ae34c2dab1dc75941237bc63a). [PR 20437](https://github.com/OpenHands/OpenHands/pull/20437) merged `a9112e5c417b365115159baeddf3cc2cc8284a17`: Canvas prompt automation adds per-run budget settings, saved/edit draft behavior and tests distinguishing saved, unsaved and absent amounts. Frontend/API patch inspected; server enforcement and edition-wide guarantees not audited. Relevant to OD-024 and trigger configuration OD-049, not evidence of hard accounting.
- **Dify:** [1.21.1](https://github.com/langgenius/dify/releases/tag/1.21.1), December 25, commit [08a0c35](https://github.com/langgenius/dify/commit/08a0c35ed107b59bcab589e9bef4e2e77f081825). Release notes specify that Graphon 0.10.0 writes v4 pause checkpoints which 1.21.0 workers cannot read; upgrade resume workers first and roll them back last. [Merged PR 48066](https://github.com/langgenius/dify/pull/48066), `b4ccec81857de56690672224c09bee7989b13417`, includes pause persistence, worker resume and legacy pause fixture changes (changed-file inventory inspected; no independent mixed-version reproduction). Relevant to E1/D3 and [Runtime ordinary program](https://github.com/agent-teams-ai/agent-runtime/blob/d885694b5cabe1f09b3df9f137b36cedd23ff8a4/docs/architecture/agent-runtime-architecture-program-plan.md), existing owner recovery/update boundaries; no new gate or LMU qualification claim. Directional compatibility is documented by the vendor, not independently established by this triage.
- **CrewAI framework:** [1.15.56](https://github.com/crewAIInc/crewAI/releases/tag/1.15.56), December 27, commit [7122963](https://github.com/crewAIInc/crewAI/commit/7122963e4f05905a6c9581f8669830f362b4c5a6). Release notes report preserved planned chat-turn tool results; relevant to E1/E5 continuity. Release-note discovery only; no AMP/Factory claims or new runtime audit.

These are selected new release observations, not an exhaustive current edition comparison. LangSmith Deployment and remaining identity/provider claims still need targeted refresh before adoption; the December 3 residual review is not closed. No scores, new architecture recommendation, production or qualification change. Full subject review remains due 2027-02-01.

## Narrow release triage — 2026-12-02

- **OpenHands OSS:** [v1.43.0](https://github.com/OpenHands/OpenHands/commit/d5d790823e468587e9e4d8517860ca8ef75aad6a) → [v1.47.0](https://github.com/OpenHands/OpenHands/commit/02f5e035cdcb08eb4df5bdc430a3553dfd07a720), November 29. [PR 20061](https://github.com/OpenHands/OpenHands/pull/20061), merge [be48abe](https://github.com/OpenHands/OpenHands/commit/be48abe2585a01b4ee666e71ba5c43c47fb63772), adds loopback Host/Origin HTTP and WebSocket guards; off-loopback and allowed-host behavior remain intentional. Patch and upstream tests inspected, not executed. Relevant to local authority ingress, not a general security audit or Enterprise result.
- **CrewAI framework:** [1.15.45](https://github.com/crewAIInc/crewAI/commit/29311aeb08c5ec0079d95d1fad05f3b227518f52) → [1.15.47](https://github.com/crewAIInc/crewAI/commit/02b55fea7471c8f6f1efd3e9696ca29ddfab2313), November 30. The [1.15.46 release](https://github.com/crewAIInc/crewAI/releases/tag/1.15.46) records late-bound Flow persistence and typed state plus timeout/retry changes. Release-note discovery only, not a verified durable continuation or AMP claim.
- **Dify:** [1.20.0](https://github.com/langgenius/dify/commit/7bef4e1b2dc21b2c694d3243425dd3fa6288f916), November 18; release notes describe human input notifications/verified forms, tracing and malware scanning. Relevant to OD-032, but not proof of exact-action execution fencing.
- **Microsoft Agent Framework:** Python [1.26.0](https://github.com/microsoft/agent-framework/commit/4f2d146bda4a2068438406f394c65fda7effcff7), November 13; release notes describe experimental context labeling, scoped middleware example and Hyperlight cancellation/budget behavior. Component-only discovery.

No edition-wide assessments or ratings change. LangSmith Deployment was not independently refreshed here. The [framework study](../studies/agent-runtime-framework-research.md) records a separate source-inspected approval-default fix relevant to OD-032. Next deeper review remains December 3 for residual due claims and February 1, 2027 for the full review.

## Narrow release triage — 2026-11-25

Release-note evidence only, not source audit or deployment qualification:

- OpenHands OSS [v1.43.0](https://github.com/OpenHands/OpenHands/releases/tag/v1.43.0) (2026-11-20, `d5d7908`) documents automation setup and experimental decision cards. These are relevant to governance/interaction research, not proof of enterprise S1/S5 or durable decision semantics.
- CrewAI framework [1.15.44](https://github.com/crewAIInc/crewAI/releases/tag/1.15.44) (2026-11-19, `374c053`) and [1.15.45](https://github.com/crewAIInc/crewAI/releases/tag/1.15.45) (2026-11-24, `29311ae`) document versioned artifacts, input/path handling, checkpoint retention validation and server credential comparison changes. Triggers for component P4/E1/S4 review, not evidence of AMP/Factory deployment guarantees.
- No new product-edition source audit for LangSmith Deployment, Dify, OpenHands Enterprise or Microsoft Agent Framework in this bounded pass. Unknown remains unknown.

No board or ranking changes. The December 3 claim-review window and February 1 full-scope window remain in the [maintenance queue](../methodology/research-maintenance.md#initial-review-queue).

## Narrow release triage — 2026-11-11

The initial watchlist's **2026-11-03 relevance check remains historical**. The following subsequent release/vendor records are **discovery triggers, not new whole-product evaluations**:

- **OpenHands open-source product:** [GitHub release `v1.38.0`](https://github.com/OpenHands/OpenHands/releases/tag/v1.38.0) was published **2026-11-10 04:59 UTC**. Its upstream release notes describe automation/profile changes, visible conversation budgets, plugin configuration and fixes. This is release-note evidence for that OSS tag, not a verified enterprise capability or an active-fleet result.
- **OpenHands Enterprise (separate proprietary edition):** the vendor's [2026-11-09 release summary](https://hub.openhands.dev/blog/super-admin-and-smarter-automations-in-openhands-enterprise) covers enterprise releases `0.71.1–0.90.1`: a beta Super Admin view, beta Keycloak-less identity configuration, automation governance and budget corrections. This is **vendor-documented** multi-release scope; code and deployments were not audited. It is relevant to a future S1/S5/D1 edition-specific evaluation, and cannot be silently credited to the OSS row.
- **CrewAI framework (not AMP):** [GitHub release `1.15.39`](https://github.com/crewAIInc/crewAI/releases/tag/1.15.39), published **2026-11-09 01:07 UTC**, documents an `apps_not_connected` error on the `/kickoff` and `/status` endpoints. This release alone does not establish any new AMP/Factory multitenant execution guarantee.
- **LangSmith Deployment, Dify and Microsoft Agent Framework:** no newly pinned and inspected **product-edition** diff was admitted in this bounded review. This means **not reviewed for a new claim**, not unchanged or lacking a feature. They remain named first-expansion/next candidates under the original edition rules.

Neither stars nor popularity informed this triage. No score, cohort mask, total or leaderboard is updated. A future product comparison must first pin the exact current edition, configuration and executable scenario. The [Paperclip source-change review](paperclip.md#targeted-source-change-triage--2026-11-11) is maintained separately from these discovery notes.

| Candidate | Cohort / priority | Why it belongs and what must remain separate | Initial status |
| --- | --- | --- | --- |
| Paperclip | Direct product / first | Teams, orgs, tasks, agent orchestration and runtime; substantial existing local source review. Preserve native/runner strengths and assess the actual reviewed edition. | The initial partial 30-criterion source assessment is available; no common-rubric total is assigned. SaaS and fleet qualification unknown. |
| Agent Teams | Own product / first | Always include our current implementation and target separately, under the same evidence rules. | Current implementation evidence is described in the own-product dossier; selected target cells and open decisions are explicit. No target-to-production promotion. |
| LangGraph **plus a named LangSmith Deployment edition** | Adjacent product / first expansion | Existing runtime research covers LangGraph persistence/replay; official Deployment docs describe runtime deployment/control-plane choices. Library and commercial platform require separate subject rows. | Watchlist; targeted component evidence is reusable, full product audit not completed. |
| CrewAI **plus a named AMP/Factory edition** | Adjacent product / first expansion | Existing research covers Crew/Flow async boundaries; official repository distinguishes the framework and commercial management/deployment plane. | Watchlist; no measured fleet or tenant-isolation verdict. |
| OpenHands **product edition**, with SDK companion row | Coding-agent product / first expansion | Existing research covers SDK architecture, workspace/server split and historical repairs; current official docs distinguish local/hosted/enterprise operation. | Watchlist plus targeted SDK evidence; not a complete organization-platform audit. |
| Dify | Adjacent application platform / next | Official repository describes collaborative agentic workflows and cloud/VPC/self-hosted placement. A new primary-source candidate, not one of the previous 52 evaluated systems. | Newly admitted watchlist; unscored. |
| Microsoft Agent Framework | Framework reference / next | Existing pinned research and current official overview cover agents, sessions, workflows and integrations. | Component board only; never substitute framework claims for an entire multi-tenant SaaS. |

The product expansion set is bounded to five external systems including Paperclip; the own product and framework reference do not inflate that number. Retain other already researched components as secondary watchlist entries without duplicating the whole 52-system index: Mastra, PydanticAI, Vercel AI SDK, Google ADK, OpenAI Agents SDK, Agno/AgentOS and Letta. Temporal, Restate, Dapr, NATS and Ray remain infrastructure references. Existing AutoGen evidence is historical/archived according to the retained research; check current official status before any renewed inclusion rather than treating it as an active top competitor by habit.

Primary relevance sources:

- Paperclip: https://github.com/paperclipai/paperclip ; retained source checkout.
- LangGraph: https://docs.langchain.com/oss/python/langgraph/overview ; LangSmith Deployment: https://docs.langchain.com/langsmith/deployment .
- CrewAI framework and AMP separation: https://github.com/crewAIInc/crewAI .
- OpenHands: https://github.com/OpenHands/OpenHands/blob/main/README.md ; SDK: https://github.com/OpenHands/software-agent-sdk/blob/main/README.md ; edition scope: https://www.openhands.dev/pricing .
- Dify: https://github.com/langgenius/dify .
- Microsoft: https://learn.microsoft.com/en-us/agent-framework/overview/agent-framework-overview ; https://github.com/microsoft/agent-framework .
- Temporal reference scope: https://docs.temporal.io/production-deployment .


## Current board status

Only Paperclip and the Agent Teams selected target have the initial [30-criterion assessment](technical-comparison.md). The other rows are research priorities, not scored competitors. There is no completed global TOP ranking. A board becomes ordinal only when its declared common scope and mask are satisfied; a smaller architectural comparison remains explicitly smaller.

## Paradev targeted source audit (2026-12-02)

### PD scope, identity and reading rules

**Subject:** Paradev (formerly Superset), public MIT-licensed product source at [exact commit `08c3731e4311d52fab042490c77fdb2b8d20edba`](https://github.com/ParadevAI/Paradev/tree/08c3731e4311d52fab042490c77fdb2b8d20edba) (commit 2026-12-02 10:50 UTC; reviewed 2026-12-02). [License](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/LICENSE.md); [product README](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/README.md); [root manifest](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/package.json). This is an additional, targeted direct-competitor reference, **not** an expansion of the frozen scored product cohort. Scope: local/remote/cloud coding workspaces, long-lived agents, team coordination, client continuity, integration and operability. Hosted commercial edition operations, infrastructure configuration, real workload, fleet size, release binaries and security assurance are not established by this checkout.

Evidence labels: **S** inspected implementation or manifest; **D** pinned upstream documentation; **T** inspected upstream test (not executed); **H** transferable hypothesis or proposed owner-local acceptance; **U** unknown. Directory links are navigation leads, not proof of a feature. No upstream build, test, live provider turn, load test, penetration test, deployment or independent critic was executed. No source code is imported. Review the current license and notices before any future reuse; prefer independent implementation or qualified existing libraries. This record changes no accepted ADR, stack, roadmap, gate, qualification, release or product authority.

**Conclusion:** Paradev is no longer just a terminal/worktree manager. The inspected schema and worker code implement persistent agent identities, parent-linked task sessions, routines, memories, channels and long-lived session workflows. Its integrated desktop/cloud/mobile product and pragmatic managed-infrastructure choices are meaningful competitive strengths. Agent Teams' selected target has broader independent product, human/AI collaboration, authority, resource-governance and deployment scope; that is a conditional design advantage, not evidence that the current implementation is faster, safer or more scalable. Current Agent Teams and its V3 target must remain separate. Neither project is qualified here for thousands of concurrently executing agents; idle identities, queued work, active turns and live sandbox processes are different workloads.

### PD reference patterns and critical transfer register

The following is a review/reading queue, not an implementation backlog. IDs are stable within this dossier. Owner routes below are navigation references; compare existing implementation and accepted contracts first. Priority denotes research value, not authorization to start work.

| ID / priority | Upstream mechanism and evidence | What to retain; critical qualification before adoption | Primary owner |
| --- | --- | --- | --- |
| PD-01 / high | **S,D** [Agent session workflow](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/apps/agent-worker/src/workflows/agentSession/agentSession.ts); [Temporal worker manifest](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/apps/agent-worker/package.json). Turns serialized per session, signal/update handlers, cancellation scopes, activity heartbeat/retry, ten-minute idle workflow exit, a 500-entry recent prompt-ID window, settlement and history continuation. | Study durable lifecycle and interruption as a reference, including process failure versus workflow retry. Test lost start/settle acknowledgement, restart, late steer, provider-side ambiguity, replay after dedup retention and cancellation while saturated. Workflow replay does not make a model/tool side effect exactly-once; compare accepted owner-local recovery and existing Temporal/Restate research. Do not introduce a competing orchestration engine by default. | Runtime; Orchestrator |
| PD-02 / high | **S,T** [Chat replay](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/chat-runtime/src/replay/replay.ts); [integrity tests](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/chat-runtime/src/replay/replayIntegrity.test.ts); [runtime package](https://github.com/ParadevAI/Paradev/tree/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/chat-runtime/src). Journal epoch/sequence, durable envelopes, page/replay/reset and explicit invalid-cursor handling; source tests cover unreadable rows and out-of-range cursors. | Preserve stable cursors, bounded replay, explicit reset and projection rebuild, not a second execution truth. Qualify process/DB restart, corrupt/missing record, duplicates, retention boundary, slow subscriber and authorization change during replay. Tests are inspected, not run. | Runtime; Orchestrator; Sync Foundation; clients |
| PD-03 / high | **S** [DaemonSupervisor](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/host-service/src/daemon/DaemonSupervisor.ts); [host-service manifest](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/host-service/package.json); [PTY daemon](https://github.com/ParadevAI/Paradev/tree/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/pty-daemon). Separate PTY lifecycle, reconnect/adoption and bounded replay buffer (512 KiB in the inspected supervisor); host daemon can outlive UI. | A UI restart should not end execution; terminal continuity is distinct from semantic turn continuity, physical process custody and authority. Compare existing local host/PTY work; qualify Windows/macOS/Linux restart, version mismatch, crash, cleanup, bounded buffers and truthful state. Do not equate terminal text with completed work. | Runtime; Desktop; UAP where its PTY integration applies |
| PD-04 / high | **S,D** [Relay manifest](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/apps/relay/package.json); [host-service](https://github.com/ParadevAI/Paradev/tree/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/host-service); [host-client](https://github.com/ParadevAI/Paradev/tree/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/host-client); README remote/cloud/local claim. | Outbound remote host connectivity, independent host/client lifetimes, remote viewing/control and reconnect are useful UX and topology references. Verify per-host identity, scope, revocation, reconnection, backpressure, network loss and stale command refusal against existing authority contracts. Hosted relay is not proof of independent self-hosted deployment or tenant isolation. | Runtime; Platform; Management; clients; Identity |
| PD-05 / high | **S,D** [Cloud dispatch](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/trpc/src/router/automation/cloudDispatch.ts); [sandbox manifest](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/sandbox/package.json); README cloud workspaces. Dispatch selects/pins a workspace, wakes it and reports placement; dependency on Vercel Sandbox and AWS signing helpers. | Separate workspace identity, execution placement, environment/image preparation and runtime admission. Investigate warm pools, idle suspend/resume, clean reclamation, volume persistence and cost; compare direct containers, Kubernetes Agent Sandbox, OpenSandbox and managed provider options under our existing ports. Qualify cold start, lost provisioning reply, lease loss, cross-tenant containment, cancellation and cost accounting. Managed vendor integration is useful, not portable-by-default. | Runtime; Platform; Management |
| PD-06 / high | **S** [Agent schema](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/db/src/schema/agents.ts); [channel schema](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/db/src/schema/channels.ts). Durable agent identity, organization scope, parent sessions, task roles/status, agent memories, channel members, message sequence and author/client identity. | Treat stable agent, activated execution, business task, human/agent actor, communication and memory as distinct identities. Review as a real implementation example of an emerging AI workforce rather than only coding worktrees. Check hierarchy, cross-team delegation, permissions, membership changes, role succession, memory scope/retention and actor accountability. Schema alone does not establish isolation, consent or full organizational governance. | Orchestrator; Runtime; Platform; Identity |
| PD-07 / high | **S** [Agent task queue](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/trpc/src/router/agent/tasks.ts); [agent schema](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/db/src/schema/agents.ts). The task path has queued/running statuses, a per-Dev running-task limit of three, duplicate handling and a partial unique index restricting active task writer. | Useful simple admission and writer-exclusivity reference. Three is a local policy constant, not a measured fleet limit. Qualify concurrent claim across controllers, reservation/launch ambiguity, dependency DAG, lost completion, cancellation/reclaim, resource-fit, fairness, global/tenant quota conservation and bounded pending data. Preserve separate AR C0–C3 capacity work; no queue rewrite based on this example. | Orchestrator; Runtime; Task Verification |
| PD-08 / high | **D** [Orchestration guide](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/apps/docs/content/docs/orchestration.mdx); [orchestration skill](https://github.com/ParadevAI/Paradev/tree/08c3731e4311d52fab042490c77fdb2b8d20edba/plugins/paradev/skills/orchestrate). Coordinator creates branches/workspaces, starts workers with scoped prompts, reads/sends terminal messages and checks structured completion/blocked reports. | A thin skill/CLI makes the product agent-drivable; explicit worker outputs and clear acceptance criteria reduce human attention. Compare with first-class team/task/delegation APIs; use structured results and actual verification, not terminal text or self-declared success as evidence. Test cancellation, worker failure, conflicts and changed requirements. No requirement to copy their orchestration skill. | Orchestrator; Task Verification; UAP; Desktop |
| PD-09 / high | **S,D** [Routines](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/trpc/src/router/agent/routines.ts); [reconcile workflow](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/apps/agent-worker/src/workflows/devsReconcile/devsReconcile.ts); [automation router](https://github.com/ParadevAI/Paradev/tree/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/trpc/src/router/automation); README automation claims. Schedules/events/manual occasions have stable identities, a five-minute missed-run grace, periodic reconciliation and bounded frequency validation. | Useful for 24/7 agent work, notifications and integration triggers. Specify missed schedules, catch-up, duplicated event, time zone, cancellation, paused agent, webhook provenance, bounded retries and reconciliation; test crash before/after dispatch, unknown provider outcome, quota rejection and ownership. Retain existing Orchestrator scheduling semantics and runtime admission. | Orchestrator; Platform; Runtime; Agent Notifications |
| PD-10 / high | **S** [Host chat sync](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/host-service/src/chat-sync/chatSync.ts); [replay](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/chat-runtime/src/replay/replay.ts); [realtime manifest](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/apps/realtime/package.json). Local journal, sync checkpoint state, retry/backoff and separate realtime transport. | Study local/remote continuity, moving a session, incremental resume and reconnect. Do not infer full offline-first support, conflict semantics, reliable migration of running provider processes or universal sync merely from chat sync. Compare Sync Foundation's actual offline launch, queue, authority and data-isolation qualification. | Sync Foundation; Runtime; clients |
| PD-11 / high | **D,S** [README](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/README.md); [mobile manifest](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/apps/mobile/package.json); [web](https://github.com/ParadevAI/Paradev/tree/08c3731e4311d52fab042490c77fdb2b8d20edba/apps/web); [UI package](https://github.com/ParadevAI/Paradev/tree/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/ui). Published product claims desktop/web/mobile remote monitoring, agent launch, diff and PR review; React Native/Expo mobile source and shared packages. | Prioritize a small cross-device scenario: observe same run, inspect evidence, approve/stop from mobile, resume after reconnect. Share contracts and reusable UI primitives, not orchestration state or mandatory identical UI. Separate end-user clients from administrative/installation UI; mobile approval needs current authority. Native UI quality and parity are untested here. | Desktop; Frontend; UI Foundation; Management; Platform |
| PD-12 / medium-high | **D** [README workspace/review/browser sections](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/README.md); [host-service](https://github.com/ParadevAI/Paradev/tree/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/host-service/src). Per-task worktree/branch/terminal, diff review with line feedback, PR checks/merge, editor and browser/port discovery/visual feedback. README explicitly warns worktrees do not sandbox processes. | Keep isolated working copies, clear branch/task mapping, review UX, in-product preview and concrete evidence. Test conflict and cleanup, project identity, dirty worktree, external change, stale line comments, permissions and protected-branch/required-check behavior. Git isolation is not process containment. Reuse existing PR Monitor/Review Router contracts, not duplicate engines. | Desktop; PR Monitor; Review Router; Task Verification; Runtime |
| PD-13 / high | **S,D** [Host manifest](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/host-service/package.json); [chat-runtime](https://github.com/ParadevAI/Paradev/tree/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/chat-runtime/src); [README agent integrations](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/README.md). Provider adapters, ACP dependencies and generic CLI terminals; README distinguishes varying integration depth and supported chat/session switching. | Preserve broad provider compatibility plus per-capability conformance (start/resume/stream/interrupt/permission/usage/attachments). Compare native CLI/SDK/ACP routes under existing UAP and Runtime contracts. User-owned subscriptions and credential custody are separate from model proxying, and no provider semantics may be inferred from a generic adapter. No credential extraction or unsupported subscription access. | Runtime; UAP; Account Gateway; Desktop |
| PD-14 / high | **D** [README CLI/SDK/MCP](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/README.md); [CLI](https://github.com/ParadevAI/Paradev/tree/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/cli); [SDK](https://github.com/ParadevAI/Paradev/tree/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/sdk); [MCP](https://github.com/ParadevAI/Paradev/tree/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/mcp); [plugins](https://github.com/ParadevAI/Paradev/tree/08c3731e4311d52fab042490c77fdb2b8d20edba/plugins). Product is controllable by people, scripts and other agents; integrations are discoverable through different interfaces. | Prefer one semantic command/result contract with narrow, authorized transports; portable skills and adapters should remain separate from executable trust, installation and product policy. Qualify least privilege, capability negotiation, compatibility/versioning, idempotency, revocation, install/update/recovery and one real consumer. Do not treat package directories or public plugin examples as proof of hot updates, a marketplace trust model or required live-module semantics. | Extension Foundation; Get Modular; UAP; Orchestrator; Runtime; Live Module Updates (compatibility only) |
| PD-15 / medium-high | **S** [Root manifest](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/package.json); [worker](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/apps/agent-worker/package.json); [realtime](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/apps/realtime/package.json); [relay](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/apps/relay/package.json); [database](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/db/package.json); [sandbox](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/sandbox/package.json). TypeScript 7.0.2, Bun/Turborepo, Temporal 1.24.0, Hono/PartyServer on Cloudflare, PostgreSQL/Neon/Drizzle, Vercel Sandbox. | Integrated monorepo and managed infrastructure reduce time-to-value. Our independent products/narrow ports improve replaceability and separate ownership but cost more in coordination, compatibility and operational complexity. Choose coarse deployment roles, measure bottlenecks and preserve exact supported dependency versions. No stack migration, no extra framework and no service solely because Paradev has one. | Engineering Foundation; Get Modular; Orchestrator; Runtime; Platform |
| PD-16 / high | **S** [Agent schema](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/db/src/schema/agents.ts); [channels](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/db/src/schema/channels.ts); [authorization schema](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/db/src/schema/authz.ts). Organization-scoped records, actor membership, uniqueness constraints and an authorization tuple view are implementation references. | Investigate simple permission modeling and safe actor/organization binding; do not copy or infer security from tables or a tuple view. Our selected identity/authority boundary remains in place. Test revocation, stale membership/cache, separate tenant and installation authority, role/action scope, audit and denial across transports. | Identity; Platform; Orchestrator |
| PD-17 / medium-high | **D** [README agent status/automations/PR/mobile sections](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/README.md); [realtime](https://github.com/ParadevAI/Paradev/tree/08c3731e4311d52fab042490c77fdb2b8d20edba/apps/realtime). Attention indicators, sound, review feedback, notifications, remote updates and product-integrated actions. | Human attention, not just compute, limits useful parallelism. Route attention to the right lead/person, group/deduplicate notifications, provide durable actionable state and record read/ack separately from task completion. Test noisy workloads, missed notifications, revocation and reconnect. | Agent Notifications; Orchestrator; Desktop; PR Monitor |
| PD-18 / medium | **D,S** [README](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/README.md); [agent memories in schema](https://github.com/ParadevAI/Paradev/blob/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/db/src/schema/agents.ts); [agent router](https://github.com/ParadevAI/Paradev/tree/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/trpc/src/router/agent); [chat runtime](https://github.com/ParadevAI/Paradev/tree/08c3731e4311d52fab042490c77fdb2b8d20edba/packages/chat-runtime/src). Persistent agent/session/memory concepts and routine-triggered activity. | Research agent continuity across tasks and context handoff: identity versus execution, evidence provenance, versioned memory, scope, deletion and bounded retrieval. Compare existing Agent Continuity and Memory studies. No assumption that a stored memory is correct or globally shareable; no new memory engine. | Runtime; Orchestrator; Review Router (memory/evidence use); Task Verification |

### PD owner routing and anti-overengineering

Use the existing [Agent Teams dossier](agent-teams.md), [frozen comparison method](technical-comparison.md) and [research maintenance](../methodology/research-maintenance.md). The following routes locate the owners; they are not adoption records. Keep the original external source pin when linking from other repositories, and pin this research revision for reproducible decisions.

| Owner | Relevant IDs / existing scope |
| --- | --- |
| [Orchestrator](https://github.com/agent-teams-ai/agent-teams-orchestrator) | PD-01/02/06–09/14–18: teams/tasks/delegation, durable coordination, human attention, event delivery; preserve business ownership. |
| [Runtime](https://github.com/agent-teams-ai/agent-runtime) | PD-01–05/07/09/10/12–15/18: session/host/provider/physical custody, replay, ordinary S1–S5 separate from C0–C3. |
| [Platform](https://github.com/agent-teams-ai/agent-teams-platform) and [Management](https://github.com/agent-teams-ai/agent-teams-management) | PD-04–06/09/11/15/16: remote access, independent installation and hosted provisioning, authority, settings ownership and operational visibility. |
| [Agent Teams Desktop](https://github.com/777genius/agent-teams-ai), [Frontend](https://github.com/agent-teams-ai/agent-teams-frontend) and [UI Foundation](https://github.com/agent-teams-ai/ui-foundation) | PD-02–04/08/10–13/17: mobile/web/desktop continuity, shared UI/SDK, agent UX, terminal and review/attention workflows. Use the existing client owners; this reference does not create a new frontend task. |
| [Get Modular](https://github.com/agent-teams-ai/get-modular), [Extension Foundation](https://github.com/agent-teams-ai/extension-foundation), [Live Module Updates](https://github.com/agent-teams-ai/live-module-updates) | PD-14/15: modular interfaces, extension discoverability, compatibility; no proof of dynamic code lifecycle or replacement of existing module/update protocols. |
| [Engineering Foundation](https://github.com/agent-teams-ai/engineering-foundation) | PD-15: pragmatic tooling and integration/compatibility evidence, no new enforcement rule or dependency. |
| [Identity](https://github.com/agent-teams-ai/identity), [Account Gateway](https://github.com/agent-teams-ai/account-gateway) | PD-04/06/13/16: authorization integration, provider/credential boundary; preserve existing IAM and custody choices. |
| [Sync Foundation](https://github.com/agent-teams-ai/sync-foundation) | PD-02/10/11: journal, cursor and reconnect; distinguish offline-first and moving a session. |
| [Universal Agent Plugins](https://github.com/777genius/universal-agent-plugins) | PD-03/08/13/14: cross-provider integration, skills, MCP, CLI and provider-specific conformance. |
| [Task Verification](https://github.com/agent-teams-ai/task-verification), [Review Router](https://github.com/777genius/review-router-ai), [PR Monitor](https://github.com/777genius/pr-monitor) | PD-07/08/12/17/18: structured completion, review and evidence, source-backed verification, Git/PR UX. |
| [Agent Notifications](https://github.com/777genius/agent-notifications) | PD-09/17: automation triggers, attention and actionable events. |

### PD critical comparison, priorities and stop conditions

Paradev's strengths are concrete: integrated clients, shipped-product orientation, worktree/diff UX, long-lived workflows and a real path for remote/cloud execution. Do not dismiss the implementation as a monolith or assume a monorepo precludes horizontal scaling. Conversely, workflow engine presence, a SQL uniqueness constraint, dependency on scalable managed services, or a product feature list does not establish end-to-end recovery, hard isolation, fleet fairness or sustainable cost. No comparative load data is available in this audit.

Agent Teams' independent Orchestrator/Runtime/Platform boundaries, stronger intended product semantics and multi-provider/self-hosted direction are promising, but they create real cross-product consistency, implementation and operating costs. Prefer proving one complete vertical journey over building every foundation or copying every product feature. Existing designs already cover many of these patterns; a reference is valuable even when it leads to no change.

Before an owner considers a material transfer:
1. Inspect the existing owner contract, delivered code and current open work; identify the concrete unmet user need. If already covered, retain only the example.
2. Revalidate the precise upstream source and test scope at its current revision. Compare at least the existing design, the minimal adaptation and a qualified library/alternative where useful. Assess operational cost, compatibility, security, reversibility and actual implementation/test scope; estimate LOC only after a specific seam is identified.
3. For contested changes, obtain the independent review required by the existing research/owner process. Evaluate failure counterexamples and strongest rival advantages, not brand preference. A source fact can remain useful without a new ADR.
4. Admit only the smallest owner-local change needed for a real vertical slice. First useful end-to-end journey: a team assigns a task, a remote agent is admitted, progress survives a client disconnect and worker failure where supported, evidence is verified, and a human can inspect/stop/approve from a client. Existing production acceptance governs actual rollout.

**Capacity follow-up (H):** compare a named deployment/profile with measured active executions, queued jobs, idle sessions, per-tenant distributions, CPU/RAM/DB/network/sandbox limits, p95/p99 admission and control latency, event lag, recovery and cost per completed task. Start small; increase only within supported resource limits. No claimed 100/1,000/10,000/100,000-agent capacity, no winner or score update, no automated benchmark or external paid workload follows from this record. Preserve the prior board and its common-mask rules. Earlier conversational 10-point judgments are provisional, not a comparable measured ranking.

**Review checkpoint:** source claims, pinned links and applicability reviewed in this pass; independent critic, executable competitor verification, matched fleet benchmark and owner adoption not performed. Keep this as a bounded reference. Refresh by targeted diff when a relevant upstream mechanism changes, or before an owner makes an affected implementation decision; do not continuously rescore or copy upstream wholesale.

### PD parallel-audit reconciliation

The [parallel audit from PR #41](https://github.com/agent-teams-ai/engineering-research/blob/6d02ad20a868d08e66f477086a2f1651bfe7e397/docs/competitors/competitor-watchlist.md#paradev-targeted-source-audit-2026-12-02) is retained as immutable supplemental source review. Its fourteen local IDs overlap this canonical eighteen-ID register. Existing downstream references pin [PR #40's original revision](https://github.com/agent-teams-ai/engineering-research/blob/bac02d07ee3bce3a0b4b2efd318ce0510c9597e7/docs/competitors/competitor-watchlist.md#paradev-targeted-source-audit-2026-12-02); keep those meanings and use the mapping below when reading the parallel record.

| Parallel PR #41 ID | Canonical IDs in this record |
| --- | --- |
| PD-01 | PD-08, PD-12 |
| PD-02 | PD-06, PD-07 |
| PD-03 | PD-06, PD-16, PD-18 |
| PD-04 | PD-01 |
| PD-05 | PD-02, PD-10 |
| PD-06 | PD-03, PD-13 |
| PD-07 | PD-04, PD-10, PD-17 |
| PD-08 | PD-05 |
| PD-09 | PD-09 |
| PD-10 | PD-11, PD-12, PD-17 |
| PD-11 | PD-13, PD-14 |
| PD-12 | PD-15, PD-16 |
| PD-13 | PD-07, PD-08, PD-12 |
| PD-14 | PD-17 |

The parallel record's **T** label includes tree/test-path discovery and does not necessarily establish inspected test implementation; retain that original evidence limit. The ten-minute idle exit, 500 recent prompt IDs and five-minute missed-run grace added above were checked against the same pinned workflow and routine source. They describe implementation constants, not durable-effect, fleet-capacity or timing guarantees. No score, source pin, accepted owner decision or executed-test claim changes.

### PD-01 / PD-02 / PD-03 (reference register), E1/E2/E5/D5 — accepted resume request is not recovered queued intent (2026-12-09)

**Status:** Automated AI-assisted research — advisory proposal for critical human/owner review; not an accepted ADR, proven product defect, implementation authorization, or qualification claim. Already covered/prove for the new Runtime/Orchestrator owner boundaries; P1 before promising restart continuity. Late exposure: durable command/continuation identity, receipt and recovery ownership. This is an upstream Host restart case; no old Agent Teams Desktop migration work or new public schema proposed.

**Evidence:** [Paradev #10492](https://github.com/ParadevAI/Paradev/issues/10492) reports source build `daf4c4b321190d45b2493427e6e75cb9c555c68d`, interrupted turn plus queued prompt, update restart then asynchronous native-agent startup failure. Author provides a real chat-runtime/fake-harness failing test and reports a three-host-start reproduction; chat history survives, pending continuation disappears from both automatic and manual recovery. [Discussion](https://github.com/ParadevAI/Paradev/issues/10492#issuecomment-7421738284) is a bot's source review, not independent execution. [Reported revision L69–113](https://github.com/ParadevAI/Paradev/blob/daf4c4b321190d45b2493427e6e75cb9c555c68d/packages/host-service/src/chat-v3/resumeAfterUpdate.ts#L69-L113) and [main f9af669b L69–113](https://github.com/ParadevAI/Paradev/blob/f9af669b310d7a12ae54cb7de70301882689f9b2/packages/host-service/src/chat-v3/resumeAfterUpdate.ts#L69-L113) unlink the marker before starting, count a synchronous return as resumed, and offer synchronous exceptions; [current unfinished filter L234–236](https://github.com/ParadevAI/Paradev/blob/f9af669b310d7a12ae54cb7de70301882689f9b2/packages/chat-runtime/src/sessions/liveSession/liveSession.ts#L234-L236) excludes dead or unbound sessions. Counterevidence: stale marker and changed account cases already return manual offers; resume must not silently move to another account. No actual duplicated provider effect established.

**Candidate fixes:** open [#10509](https://github.com/ParadevAI/Paradev/pull/10509/files) at `17882d53bfb05b6defade2b58baa5224c4a3d97a` and open [#10832](https://github.com/ParadevAI/Paradev/pull/10832/files) at `a8b29b9024c23883564b36ec665d93afb69c443b`; all three patches of each inspected. #10509 tracks new session identity, returns dead sessions to offer, waits for non-starting state and native session ID, includes pending entries in controlled shutdown writes; tests use fake harness for asynchronous dead and positive start, plus a fake runtime for next-start marker retention. #10832 retains original ClosedChat in memory keyed by new session ID, uses started/stopped callbacks and includes pending records in closed-chat writes; its added test checks returned pending metadata, not observer failure timing or a real restart. Neither candidate changes the early unlink. Author reports tests passing, no independent tests or released fix established.

**Pass 1:** both changes address portions of the reported controlled restart failure; durable recovery across a hard crash between marker removal and the next durable write remains unproved. A callback can race registration of pending state; #10509 explicitly rechecks current state after populating its map. No evidence that all queued prompts were durably accepted by the native provider or that successful startup settles each prompt. Do not claim lost chat history, exactly-once semantics, or that retaining the marker alone is sufficient: replay after a lost acknowledgement can duplicate an accepted action.

**Pass 2:** [Local Host Lifecycle L486–498](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e53033ba354cb7d312a15e2d409695b46f641e01/docs/architecture/local-host-lifecycle.md#L486-L498) retains unfinished recovery identity, and [open OD-004 L32–36, L82–85](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e53033ba354cb7d312a15e2d409695b46f641e01/docs/open-decisions/OD-004-runtime-capability-ports.md#L32-L36) distinguishes unknown work-start from retry authority ([eligibility](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/e53033ba354cb7d312a15e2d409695b46f641e01/docs/open-decisions/OD-004-runtime-capability-ports.md#L82-L85)). [Runtime #273 at b0f235b2](https://github.com/agent-teams-ai/agent-runtime/tree/b0f235b20de215a236a09c5fad1c156c5be9314d) two core test patches inspected: same/different-attempt claims from other Host boots must not issue a second committed proof; assertions only, research TEST fixture explicitly excludes M08 and UNKNOWN egress. A: retain existing owner command receipt and reconciliation; retire the pending record only after durable handoff of that intent to its responsible owner or a recorded terminal disposition under that identity, not mere resume acknowledgement or process startup (U9/N8/C3: good fit, exact cross-boot/adapter evidence missing). B: defer automatic continuation for unsupported profiles, retain accepted pending intent and surface manual reconciliation; no unconditional fresh dispatch (U9/N9/C1: narrow safe semantics, manual effort). No new recovery store, universal marker protocol or duplicate retry owner. P/T LOC and days unknown pending chosen profile and owner-local fixture.

**Smallest falsifier:** on disposable supported Host/Runtime profile accept a queued harmless command behind interrupted work, initiate restart; make provider startup refuse asynchronously, crash after resume request acceptance but before reconciliation, then restart twice. Recover exact accepted command or an explicit pending/unknown outcome with original identity; no silent disappearance or unconditional replay. Positive control records actual acceptance and does not reoffer or dispatch twice; revoked binding refuses new execution. Prerequisites: durable accepted command identity, selected adapter's actual acceptance evidence and current owner admission. Two self-critique passes; no independent review or product qualification.

## AgentField targeted source audit (2026-11-30)

### Scope, provenance and recommendation

Subject: AgentField OSS (Apache-2.0), exact [source tree](https://github.com/Agent-Field/agentfield/tree/1b3c68a3e6fb06c5dcd8869245f954fbc931b982) at `1b3c68a3e6fb06c5dcd8869245f954fbc931b982`. Initial review and source follow-up recorded on 2026-11-30. Scenario: local and distributed multi-agent execution, long-running coding agents, partial failures and cross-tenant managed delivery. This is a bounded, unscored reference audit under the [evaluation method](../methodology/evaluation-methodology.md), not an addition to the five-product scored expansion set. Evidence labels: **S** inspected implementation; **D** upstream documentation or claim; **T** inspected upstream test, not executed here; **H** hypothesis or conditional design recommendation; **U** unverified. No AgentField installation, live provider call, E2E execution, security exploit, production load test or independent critic run was performed. Do not claim any of those.

AgentField combines a Go control plane, Python/Go/TypeScript SDKs, agent-function HTTP endpoints, dynamic call graphs, agent discovery, memory, harnesses, governance and dashboard. Its strongest transferable idea is a simple agent-as-API experience over complex infrastructure. The [README][af-readme] is a feature map, not an operational qualification. Our retained target separates business coordination (Orchestrator), technical execution/custody (Agent Runtime v3) and product authority/managed installations (Platform). The three current repositories are not a complete deployed target; compare current code and accepted design separately. The Runtime donor/current implementation is historical evidence for the rewrite, not automatically its implementation baseline.

**Recommendation:** retain AgentField as a source-backed reference; do not replace the existing control plane, Temporal, Runtime, IAM, module composition or native custody. Consider a future optional external agent adapter only with a real consumer, explicit scope and isolation. No new product dependency, package, ADR, qualification gate, protocol, marketplace or implementation is authorized by this record.

### Positive patterns and candidate transfers

| ID | Observation and why useful | Proposed owner and limit |
| --- | --- | --- |
| AF-P01 | D/S: Agent-as-API, typed reasoners (AI judgments) and skills (deterministic functions); Python/Go/TS SDKs expose simple calls and asynchronous execution. [README][af-readme], [execution handler][af-execute]. | Orchestrator public SDK/Run admission: a small typed start/observe/cancel surface with stable operation receipt. Do not expose private runtime endpoints or make every agent a service/process. Preserve manual/human Tasks and explicit authorization. |
| AF-P02 | S: live execution graph from recorded parent/child executions, lightweight DAG, lineage/reuse metadata, status aggregation and webhook failure previews. [DAG code][af-dag]. | Execution Observation and client projections: actual invocation graph, separate planned work/delegation from observed runtime facts; link attempts, error, cost and approvals. Not a second execution engine, graph DB, or trace-as-authority. Bound bytes, children, history, and authorization of each item. |
| AF-P03 | S/T: selective reuse of successful children after a failed branch; new Run lineage explicitly references old execution. [Restart contract][af-restart], [matcher][af-prepare], [functional test][af-restart-test]. | Run Orchestration/Agent Context: distinguish engine replay, command receipt replay, cached pure result and explicit reuse across a successor Run. Bind context, input, artifact/code/schema/model/configuration versions, scope and current access; classify side effects separately. See AF-A03. |
| AF-P04 | D/S: explicit overload, admission and backpressure, retry hints, drain and stale-work cleanup; release-on-error guards. [README][af-readme], [admission][af-prepare], [deploy][af-deploy]. | Runtime capacity C0-C3 + Orchestrator Run budgets: bounded count/bytes, fair independent scopes, separate control capacity, lease conservation, bounded descendant depth/fan-out/cost. Preserve owner-local budgets; no second scheduler. |
| AF-P05 | S: outbound WebSocket node link with instance identity, heartbeat, acknowledgement, duplicate-delivery identity, reconnection and delivery kinds. [Hub][af-link]. | Orchestrator OD-038 and Runtime connectivity/custody: compare an outbound enrollment connector with existing selected transports, using opaque worker/boot identity and receiver fencing. An online socket is not proof of authority or process liveness. |
| AF-P06 | S: approval/question/plan-review states, stable IDs, bounded question/option payloads, separate status/answer and callback. [Approval handler][af-approval], [SDK pause][af-pause]. | Orchestrator OD-026 and Runtime native reply/permission contract. Durable answer admission and independently continuing branches are more important than a blocking pause call. Bind request, principal, effect and expiry; distinguish optional question fallback from mandatory safety approval. |
| AF-P07 | D/S: common harness provider options/results, SDK-first Claude integration, CLI Codex adapter, provider availability, install/doctor and structured output. [Harness design][af-harness], [types][af-types], [Claude][af-claude], [Codex][af-codex], [runner][af-runner], [schema][af-schema]. | Runtime v3 provider-neutral capability negotiation and ergonomics. Prefer real provider-native contracts where qualified; preserve unsupported fields and uncertainty explicitly. Typed result validation is not evidence of semantic truth. Avoid automatic global installation, hidden fallback, shared output paths and retrying mutation. |
| AF-P08 | D/S: versioned registration and canary/A/B routing intent; readiness distinct from liveness, drain timers and rollout guidance. [README][af-readme], [deployment guide][af-deploy]. | Platform managed installation/Orchestrator profile binding: new-Run-only version routing, stable cohort assignment, compare canary outcomes, preserve old immutable manifests and permit explicit rollback. Agent profile version, package version, provider binding, installation version and execution generation are different dimensions. Do not claim same-node multi-replica support. |
| AF-P09 | S: Agentic Resource Discovery (ARD) exposes catalog entries, schemas, visibility, publications and external callable bindings. [ARD source][af-ard]. | Deferred OD-034/extension owner: separate discovery, installation, trust, authorized invocation, revocation and source incarnation. Evaluate existing MCP/A2A interoperability before custom protocols. Catalog visibility is not permission. |
| AF-P10 | D/S: cryptographic agent identities and signed audit artifacts, policy evaluation and request-signature replay defense. [README][af-readme], [DID middleware][af-did], [permission middleware][af-permission]. | Platform/Identity/operation owners: investigate verifiable receipts over minimized digests, provenance and trust/revocation history. Preserve fail-closed product and runtime authority. Signature proves origin/integrity under a key, not correctness of AI decisions. No DID migration or second IAM. |
| AF-P11 | D: scoped shared memory and vector retrieval, agent discovery tags and callable tools. [README][af-readme]. | Existing Memory/Agent Context research: separate tenant, principal, task, Run and session scopes; scope names are not an ACL. Explicit provenance, freshness, deletion, access checks and memory poisoning tests before admitting automatic discovery or shared retrieval. |
| AF-P12 | D: one-command developer/demo entry, standalone CLI/dashboard, documented local and Kubernetes operation. [README][af-readme], [deployment guide][af-deploy]. | Existing Host/Supervisor and deployment-profile owners: fast first useful Run, truthful diagnostics, package provenance, pinned binaries, explicit install/update/uninstall. Do not pipe an unverified remote installer into user machines, change login startup, or send secrets/telemetry silently. |

### Antipatterns, confirmed limitations and open risk hypotheses

These are scoped findings at the pinned source, not blanket judgments of the project. A known implementation tradeoff can be valid for its use case and unacceptable for ours.

| ID | Evidence and mechanism | Reject or require proof in Agent Teams |
| --- | --- | --- |
| AF-A01 | D/S: bounded in-process admission; during shutdown remaining queued work becomes failed with `control_plane_shutdown`. Hub pending deliveries live in process-local maps. [Deploy][af-deploy], [Hub][af-link], [execute][af-execute]. | Do not equate accepted HTTP 202, persisted status or in-memory queue with durable acceptance. Commit intent/receipt before dispatch; loss of any controller must not erase accepted obligations. Durable retry, fencing and reconciliation belong to the owner. |
| AF-A02 | D: one replica per node ID/version is recommended. A replacement registration can reap siblings' live work; turning off orphan reap does not add replica attribution. Grace timer is in memory; instance reporting differs by SDK. [Deploy, rolling deployments][af-deploy]. | Separate stable profile/capability/version from worker instance, boot, session, operation, lease and generation. Overlapping rollout and partition must not create dual writers, stale observations or orphaned custody. |
| AF-A03 | D/S/T: root restarts from first line, no Python stack snapshot. Reuse modes match target/input/context and may replay the first result for repeated equal calls. Auto-handoff disabled by default, bounded/best-effort; stale timeout is excluded. `/execute` has no idempotency key. [Restart limits][af-restart], [matcher][af-prepare], [test][af-restart-test]. | Never use equality of payload as operation identity. Distinguish intentionally repeated effects and safe memoization. Unknown acceptance needs reconciliation, not blind restart. Reauthorize/revalidate reused results. Preserve successor lineage, exact receipt identity and original effect ledger. |
| AF-A04 | S: TS harness retry classifies errors by text such as timeout and 503, then invokes the same prompt again; examined Codex path starts `codex exec --json` and marks failure from exit code and result text. [Runner][af-runner], [Codex][af-codex]. | Provider timeout, partial output or process exit does not prove side effects absent. Persist dispatch intent/attempt, acceptance evidence and output separately. No resend after unknown outcome without proof. Do not silently convert partial output into success; classify exit, cancellation, verification and cleanup independently. |
| AF-A05 | S: agent concurrency limiter uses process-local counters; Hub queues are also process-local. [Limiter][af-concurrency], [Hub][af-link]. H: aggregate limit may multiply with replicas unless an external shared authority exists; exact multi-replica semantics unqualified. | Owner-local durable reservation or fenced subdivisions of one authoritative budget, including pending bytes and control reserve. Local fast path cannot claim global quota. |
| AF-A06 | S: policy middleware explicitly allows unmatched policies when `DefaultDeny` is false, and supports strict default-deny. Evaluator iterates matching rules. [Middleware][af-permission], [evaluator][af-policy]. | Require fail-closed exact tenant/resource/principal/operation authority, including no match, expired/revoked decision and ambiguous owner response. Test overlapping allow/deny priorities; tags/role labels are not grants. This is configuration-sensitive, not a claim all AgentField requests are unauthenticated. |
| AF-A07 | S: DID signature replay cache is an in-process singleton map; timestamp checks and signature validation are real protections. [DID middleware][af-did]. H: cross-replica and restart replay resistance must be tested. | Do not infer global replay resistance from one process. Bind signed requests to audience, action, scope, expiry, unique nonce/operation and authoritative consumption where needed. |
| AF-A08 | S: Python pause manager stores pending futures in memory, while server has stored approval metadata/questions and status transitions. [Pause][af-pause], [approval][af-approval], [lifecycle][af-lifecycle]. U: exact crash-resume behavior across all SDKs/deployments not qualified. | Durable request/decision is not a durable continuation. Kill worker/controller while parked, deliver duplicate/late answer, revoke permission, restart, and prove only correct continuation proceeds without keeping a scarce permit. |
| AF-A09 | S: schema helper accepts schemas with parse methods, but otherwise returns parsed data unchanged; JSON schema object support in conversion alone does not establish validation. [Schema][af-schema]. | Reject malformed or semantically invalid structured output against the selected versioned validator. Cap artifact size, isolate paths, prevent symlink/race escape, verify freshness; never interpret JSON repair as permission or task correctness. |
| AF-A10 | S: inspected TS Claude auto maps to bypassPermissions; Codex auto passes full-auto. [Claude][af-claude], [Codex][af-codex]. | Provider flags are not the product safety boundary. Sandbox/egress/secret grants, capability admission, approval, revocation, custody and cleanup remain enforced by trusted owners. No implicit escalation or broad inherited credentials. |
| AF-A11 | D: 100k benchmark defines simple handlers without I/O/LLM; theoretical single-thread throughput is not simultaneous coding-agent throughput. Deep-research 10k invocation example is README-reported. [Benchmark][af-benchmark], [README][af-readme]. | Publish distinct registered identities, idle/active sessions, queued and simultaneous real execution, requests/sec and completed Run throughput. Report workload, hardware, topology, provider mix, failure rate, p95/p99, memory, storage, costs and soak. Do not infer a fleet ceiling or superiority from this evidence. |
| AF-A12 | H: one control plane owning runtime, orchestration, IAM, memory and deployment could become a broad failure/trust boundary if imported wholesale. | Preserve DDD/ACLs, static Get Modular composition plus existing Extension Foundation, one owner per fact, and independent install/Run/dispatch lifecycles. Do not copy technology merely because the upstream app bundles it. |

### Owner mapping and concrete counterexamples

The following are proposed acceptance refinements for existing slices, not additional repository-wide gates. Reconcile with existing evidence before creating a new task. P0 means check before the affected owner implements/qualifies the capability; it does not block unrelated work.

| Priority / check | Scenario and rejecting oracle | Owner route |
| --- | --- | --- |
| P0 AF-E01 durable admission | Commit start; drop response; kill control/worker; retry same key. Exactly one durable receipt, no duplicate external dispatch; accepted work remains recoverable or honestly terminal according to contract. | [Orchestrator eventing][o-event], [Runtime generation][a-generation]; AF-A01/A03/A04 |
| P0 AF-E02 overlap/fencing | Start worker A, partition it, register B with same profile/version, late A output and cancel callback; no stale mutation or slot reuse before physical custody fencing. Test two real replicas, rejoin and rolling restart. | [Runtime capacity][a-capacity], [Orchestrator OD-038][o-enroll]; AF-A02/A05 |
| P0 AF-E03 nested budgets | Five children per branch, parent waits, two tenants and several pools, retry/cancel while saturated. Bound total descendants, depth, cost and pending bytes atomically; control reserve remains available; no permit deadlock or quota multiplication. | [OD-024][o-usage], [capacity plan][a-capacity]; AF-P04/A05 |
| P0 AF-E04 approval recovery | Park, terminate both processes, revoke requester authority, deliver old and duplicate answers, expire optional fallback and required question. No stale permit, unauthorized effect or repeat dispatch; independent work continues. | [OD-026][o-attention], [PR #104](https://github.com/agent-teams-ai/agent-teams-orchestrator/pull/104), [Runtime boundary][o-runtime]; AF-P06/A08 |
| P0 AF-E05 authorization and replay | No matching policy, stale grant, mismatched tenant, changed owner, same signed request through two replicas and after restart; deny unauthorized actions with no data leak. | [Platform authority matrix][p-authority], [Runtime boundary][o-runtime]; AF-A06/A07/A10 |
| P1 AF-E06 selective reuse | Failed last branch after successful analysis and committed external write. Equal input intentionally invoked twice; revoke access/change commit/schema/context before retry. Reuse only valid pure result/artifact, reconcile side effect via original receipt; old proof remains inspectable. | [OD-032][o-effects], [Temporal ADR][o-temporal], [Runtime generation][a-generation]; AF-P03/A03 |
| P1 AF-E07 actual graph | Dynamic nested call, retry, cancel and delayed out-of-order events. Rebuild graph after cursor gap; retain observed-versus-planned distinction, reject cross-tenant graph edges, bound slow viewer and full history. Trace sampling cannot change business truth. | [OD-014][o-otel], [public contracts][o-api]; AF-P02 |
| P1 AF-E08 SDK and harness | Start/observe/cancel via public SDK, lost responses, unsupported provider options, malformed schema results and partial exit. Same core policies across CLI/Desktop/Web/API; no hidden auto-install or fallback. | [Public contracts][o-api], [Runtime foundation][a-foundation]; AF-P01/P07/A04/A09 |
| P2 AF-E09 rollout and external agents | New Runs select pinned version; active old session continues through rollout/rollback. External discovery can be disabled or revoked; no capability call based solely on tag or catalog. | [Platform installation][p-install], [OD-034][o-external]; AF-P08/P09 |
| P2 AF-E10 signed receipts and memory | Verify signature/key rotation/revocation, canonical bytes, privacy/redaction, delete and retention; test malicious retrieved context and wrong-scope access. Signed or retrieved data is evidence, not authority. | [Platform delegation][p-delegation], [OD-032][o-effects], existing Memory research; AF-P10/P11 |

### Alternatives, cost and research sequence

The options below use ordinal estimates (usefulness/reliability higher is better; complexity higher is more burden; confidence concerns the stated scenario, not a measured score). Production TypeScript LOC are incremental handwritten integration estimates, excluding generated contracts, tests, configuration, migrations, release and native work; they assume the existing owner seams are implemented. There are **zero new production lines in this documentation change**. Do not add ranges to the accepted Runtime S1-S5 or C0-C3 plans twice.

| Option | Usefulness / reliability / complexity / confidence | Incremental production TS LOC / test estimate | Disposition |
| --- | --- | --- | --- |
| Existing owner contracts + rejecting tests, ergonomic SDK and bounded read projection | 9/8/4/8 | 0-800 / 300-1200, depending on coverage | Preferred: first inventory existing slices, avoid redundant implementation. |
| Optional external AgentField adapter for one actual customer use case | 6/5/6/5 | 400-1200 / 500-1500 | Deferred; evaluate schema, credentials, isolation, cancellation, replay, versioning and deployment before approval. |
| Adopt control plane/harness wholesale instead of owned mechanisms | 3/4/9/7 | Not credibly estimable before migration/semantic gap inventory | Reject for current target; would add or replace multiple owners and requalify profiles. |

Before any new mechanism is adopted: (1) refresh changed upstream files against this SHA and mark historical/resolved defects separately; (2) inventory current accepted owner contracts and existing test evidence; (3) run the cheapest discriminating disposable synthetic fixture using the same input and failure oracle for the current design and alternative; (4) challenge the result with an independent critic when commissioned; (5) choose reuse/current owner/alternative/reject with exact costs, risks and reversal criteria; (6) require owner acceptance and the existing qualification path for any product change. No real provider credentials, production machines, user workspaces or paid calls are needed for the first mechanical counterexamples. If no material uncovered gap or consumer exists, retain reference only and stop.

Open research: inspect actual route version selection and rollout pinning, multi-replica policy/signature behavior, controller/node restart around each durable boundary, all SDKs' approval continuation, canonical schema validation and artifact isolation, external ARD trust/credential lifecycle, memory authorization and deletion, signed receipt verification. Reassess only if evidence can change an owner decision. Do not turn the watchlist into a new scheduler, global agent manager, IAM or score board.

### Immutable sources

[af-readme]: https://github.com/Agent-Field/agentfield/blob/1b3c68a3e6fb06c5dcd8869245f954fbc931b982/README.md
[af-deploy]: https://github.com/Agent-Field/agentfield/blob/1b3c68a3e6fb06c5dcd8869245f954fbc931b982/docs/deploying-on-kubernetes.md
[af-execute]: https://github.com/Agent-Field/agentfield/blob/1b3c68a3e6fb06c5dcd8869245f954fbc931b982/control-plane/internal/handlers/execute.go
[af-dag]: https://github.com/Agent-Field/agentfield/blob/1b3c68a3e6fb06c5dcd8869245f954fbc931b982/control-plane/internal/handlers/workflow_dag.go
[af-restart]: https://github.com/Agent-Field/agentfield/blob/1b3c68a3e6fb06c5dcd8869245f954fbc931b982/docs/api/EXECUTION_RESTART.md
[af-prepare]: https://github.com/Agent-Field/agentfield/blob/1b3c68a3e6fb06c5dcd8869245f954fbc931b982/control-plane/internal/handlers/execute_prepare.go
[af-restart-test]: https://github.com/Agent-Field/agentfield/blob/1b3c68a3e6fb06c5dcd8869245f954fbc931b982/tests/functional/tests/test_restart_replay.py
[af-link]: https://github.com/Agent-Field/agentfield/blob/1b3c68a3e6fb06c5dcd8869245f954fbc931b982/control-plane/internal/nodelink/hub.go
[af-concurrency]: https://github.com/Agent-Field/agentfield/blob/1b3c68a3e6fb06c5dcd8869245f954fbc931b982/control-plane/internal/handlers/agent_concurrency.go
[af-approval]: https://github.com/Agent-Field/agentfield/blob/1b3c68a3e6fb06c5dcd8869245f954fbc931b982/control-plane/internal/handlers/execute_approval.go
[af-pause]: https://github.com/Agent-Field/agentfield/blob/1b3c68a3e6fb06c5dcd8869245f954fbc931b982/sdk/python/agentfield/agent_pause.py
[af-lifecycle]: https://github.com/Agent-Field/agentfield/blob/1b3c68a3e6fb06c5dcd8869245f954fbc931b982/control-plane/internal/handlers/execute_lifecycle.go
[af-harness]: https://github.com/Agent-Field/agentfield/blob/1b3c68a3e6fb06c5dcd8869245f954fbc931b982/docs/design/harness-v2-design.md
[af-types]: https://github.com/Agent-Field/agentfield/blob/1b3c68a3e6fb06c5dcd8869245f954fbc931b982/sdk/typescript/src/harness/types.ts
[af-runner]: https://github.com/Agent-Field/agentfield/blob/1b3c68a3e6fb06c5dcd8869245f954fbc931b982/sdk/typescript/src/harness/runner.ts#L151-L189
[af-claude]: https://github.com/Agent-Field/agentfield/blob/1b3c68a3e6fb06c5dcd8869245f954fbc931b982/sdk/typescript/src/harness/providers/claude.ts
[af-codex]: https://github.com/Agent-Field/agentfield/blob/1b3c68a3e6fb06c5dcd8869245f954fbc931b982/sdk/typescript/src/harness/providers/codex.ts
[af-schema]: https://github.com/Agent-Field/agentfield/blob/1b3c68a3e6fb06c5dcd8869245f954fbc931b982/sdk/typescript/src/harness/schema.ts#L73-L78
[af-ard]: https://github.com/Agent-Field/agentfield/blob/1b3c68a3e6fb06c5dcd8869245f954fbc931b982/control-plane/internal/ard/ard.go
[af-permission]: https://github.com/Agent-Field/agentfield/blob/1b3c68a3e6fb06c5dcd8869245f954fbc931b982/control-plane/internal/server/middleware/permission.go#L228-L269
[af-policy]: https://github.com/Agent-Field/agentfield/blob/1b3c68a3e6fb06c5dcd8869245f954fbc931b982/control-plane/internal/services/access_policy_service.go
[af-did]: https://github.com/Agent-Field/agentfield/blob/1b3c68a3e6fb06c5dcd8869245f954fbc931b982/control-plane/internal/server/middleware/did_auth.go#L55-L108
[af-benchmark]: https://github.com/Agent-Field/agentfield/blob/1b3c68a3e6fb06c5dcd8869245f954fbc931b982/examples/benchmarks/100k-scale/README.md
[o-event]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/3dccf2c53bf11f3939a19734a58f5e64d96673d0/docs/architecture/eventing-and-reliability.md
[o-runtime]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/3dccf2c53bf11f3939a19734a58f5e64d96673d0/docs/architecture/runtime-boundary.md
[o-api]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/3dccf2c53bf11f3939a19734a58f5e64d96673d0/docs/architecture/public-control-contracts.md
[o-enroll]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/3dccf2c53bf11f3939a19734a58f5e64d96673d0/docs/open-decisions/OD-038-runtime-worker-connectivity-and-enrollment.md
[o-otel]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/3dccf2c53bf11f3939a19734a58f5e64d96673d0/docs/open-decisions/OD-014-observability-and-opentelemetry.md
[o-usage]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/3dccf2c53bf11f3939a19734a58f5e64d96673d0/docs/open-decisions/OD-024-usage-accounting-boundaries-and-exact-quantities.md
[o-attention]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/3dccf2c53bf11f3939a19734a58f5e64d96673d0/docs/open-decisions/OD-026-communication-notification-and-attention.md
[o-effects]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/3dccf2c53bf11f3939a19734a58f5e64d96673d0/docs/open-decisions/OD-032-last-mile-side-effect-safety.md
[o-external]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/3dccf2c53bf11f3939a19734a58f5e64d96673d0/docs/open-decisions/OD-034-external-integration-management.md
[o-temporal]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/3dccf2c53bf11f3939a19734a58f5e64d96673d0/docs/decisions/0116-native-temporal-for-fully-local-durable-workflows.md
[a-foundation]: https://github.com/agent-teams-ai/agent-runtime/blob/cae4d350c947cd9f74bc04130531527c9a36baeb/docs/architecture/architecture-foundation.md
[a-generation]: https://github.com/agent-teams-ai/agent-runtime/blob/cae4d350c947cd9f74bc04130531527c9a36baeb/docs/architecture/execution-generation-model.md
[a-capacity]: https://github.com/agent-teams-ai/agent-runtime/blob/cae4d350c947cd9f74bc04130531527c9a36baeb/docs/architecture/capacity-admission-delivery-plan.md
[p-authority]: https://github.com/agent-teams-ai/agent-teams-platform/blob/76fc9734f6128b78c7a8b1bc858859fb1cbe835a/docs/architecture/platform-orchestrator-review/01-authority-ownership-matrix.md
[p-delegation]: https://github.com/agent-teams-ai/agent-teams-platform/blob/76fc9734f6128b78c7a8b1bc858859fb1cbe835a/docs/architecture/platform-orchestrator-review/03-principal-delegation-model.md
[p-install]: https://github.com/agent-teams-ai/agent-teams-platform/blob/76fc9734f6128b78c7a8b1bc858859fb1cbe835a/docs/architecture/managed-installation-control.md

Related baselines: [Orchestrator ADR-0114](https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/3dccf2c53bf11f3939a19734a58f5e64d96673d0/docs/decisions/0114-canonical-backend-stack-and-distributed-role-adoption.md), [Runtime qualification limits](https://github.com/agent-teams-ai/agent-runtime/blob/cae4d350c947cd9f74bc04130531527c9a36baeb/docs/architecture/readiness.md), [Platform boundary](https://github.com/agent-teams-ai/agent-teams-platform/blob/76fc9734f6128b78c7a8b1bc858859fb1cbe835a/docs/architecture/platform-orchestrator-boundary.md). These are pinned comparison inputs, not automatically current approved scope. Reconcile live owner state before implementation.

## AgentField deeper verification (2026-11-30)

### Evidence scope and review delta

This follow-up refines AF-P01-P12, AF-A01-A12 and AF-E01-E10 above without
rewriting earlier evidence. The new [upstream tree](https://github.com/Agent-Field/agentfield/tree/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea)
is three commits ahead of the original pin
([comparison](https://github.com/Agent-Field/agentfield/compare/1b3c68a3e6fb06c5dcd8869245f954fbc931b982...1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea)).
The examined control-plane mechanisms did not change in that delta. The Go
CodeAF provider gained a capability probe; SDK version changes do not
establish whole-product qualification. Evidence classes retain their earlier
meaning; **X** means an executed isolated source-extract probe.

Eight offline Go probes passed on Linux amd64, Go 1.23.2, standard library
only. The replay canonicalizer, signature-cache seen and admission Acquire
methods retain the upstream algorithms; the selector uses minimal local
AgentNode/enum stand-ins. No actual AgentField server, database, network,
provider, credentials or customer workspace was used. The container cannot
resolve github.com, so the connector supplied pinned source. Full upstream
execution and independent model review remain unperformed. No changes to
our production Go/TypeScript stack.

### AF-R01 — Selective replay: value equality is not operation identity

[S] [Replay matcher][af2-match] sorts source Run records by start time,
filters succeeded node/reasoner/input/context matches and picks the first
result. Version, artifact digest, workspace revision, provider configuration,
occurrence/step identity and effect identity are absent from the matching
predicate. The root executes again. The succeeded-before cutoff compares
start time, not whether a child finished before the failure. Fork changes
to the root do not invalidate an otherwise matching child. The
[restart handler][af2-restart] creates a new Run ID and writes lineage and
forward pointers separately, logging persistence failures. This is useful
lineage but not atomic successor acceptance or retry deduplication.
[Upstream tests][af2-replay-tests] cover successful reuse, before-marker,
all-succeeded and no-reuse; they are not tests of every crash boundary.

[X] The canonicalizer decodes into Go interface values and re-marshals.
Distinct integers beyond the safe double-precision range collapse;
duplicate object keys collapse. Ordinary property order is correctly
normalized. Payloads may already have lost precision before this function;
the probe establishes the function behavior, not the ingress boundary.
[RFC 8785 section 3.1](https://www.rfc-editor.org/rfc/rfc8785.html#section-3.1)
requires a constrained input domain, no duplicate names and interoperable
exact-value encoding. JCS is not an arbitrary-precision number format.

**Owner route:** retain Orchestrator ADR-0046 exact quantities, OD-032,
Temporal-owned history and AR operation reconciliation. Prefer immutable
receipt replay for the same operation. Cross-Run reuse is a separate,
explicit choice for declared pure results or immutable artifacts. Bind
complete input, scope, schema, model/configuration/version, dependency
fingerprints and current authority. A prior effect receipt is not a new
effect authorization. Repeated intended invocations have distinct IDs.
No global memoization service or new workflow engine.

Reject integer collisions, duplicate keys, unintended order sensitivity,
equal-input distinct effects, changed artifact/schema/authority, late
child completion, crash between successor and lineage writes, lost
restart response. Valid pure reuse should save calls without changing
externally observed effect count.

### AF-R02 — Version routing: real selector, no proven Run affinity

[S/X] [Version selector][af2-selector] uses one atomic process counter,
healthy/ready filtering, fallback to non-offline/non-pending-approval rows
and weighted selection. [Preparation][af2-prepare] tries an unversioned
node first, then versioned selection; later guards still apply. We verified
non-positive weights become 100. Two eligible versions with weights 100
and 0 split 100/100 over 200 local selections. Equal weights alternate;
the selector has no Run identity input. Its fallback can select an
inactive/ready row, but the subsequent dispatch guard was not exercised.
[Multi-version example][af2-version-example] shows separate registrations
and routing headers.

Zero may deliberately mean default in the upstream contract; we do not
claim its public API promises that zero means disabled, or that a live
deployment sent traffic to a disabled version. No real rollout was run.

**Owner route:** Platform owns rollout intent and installation lifecycle,
Orchestrator owns stable new-Run selection, AR owns pinned activation,
provider binding and generation. Explicit disabled eligibility must be
separate from positive weights. Persist cohort and revision receipt for
one Run and authority scope. Keep the active revision across changes;
incompatible transitions require authorized successor/drain. Reject
invalid/all-disabled weights, two controllers, configuration revision
race, active old Run after rollout, rollback, credential revocation, lost
rollout response. Reuse existing lifecycle; no extra flag server.

### AF-R03 — Authenticity, replay and global quota conservation

[S/X] [DID middleware][af2-did] verifies timestamp, body hash and optional
nonce using a process-local signature cache. The examined signing base
does not bind method/target/audience; it inserts into the cache before
ownership verification. Identical cache key is rejected on the second
check in one cache, but unseen in an independent cache.
[Upstream cache tests][af2-did-tests] cover expiry/cleanup. Other route
checks and deployment restrictions may change actual request behavior;
no cross-route or cross-replica exploit was executed.

[S/X] [Concurrency limiter][af2-limiter] uses atomic counters and rolls
back excess. Two independent limiter instances with cap 1 each granted
one slot for the same node; one limiter rejected the second admission.
A local protection can be appropriate for one-process deployment; it
does not establish one global allowance.

**Owner route:** retain selected Identity, TLS, authorization and
operation receipts. If signed HTTP requests are required, compare
[RFC 9421](https://www.rfc-editor.org/rfc/rfc9421.html) instead of inventing
a signature protocol. Bind audience, method, resource/action, body
digest, key generation, freshness and nonce as appropriate. Authenticity,
authorization and idempotent admission differ. Local cache may optimize
verification but cannot replace authoritative scoped consumption; avoid
a second universal nonce ledger when existing operation identity suffices.
AR C0-C3 owns technical reservation conservation; product owners own
business allowance and budget. Test two controllers, lost response,
restart, key rotation and saturated ordinary traffic with control reserve.

### AF-R04 — Human approval: durable decision is not durable continuation

[S/T] All three SDKs keep in-process waiters: [Python futures][af2-py-pause],
[Go buffered channels][af2-go-pause], [TS promises][af2-ts-pause].
Go registers before notifying the control plane and polls status if a
callback is missed while the original waiter survives.
[TS tests][af2-ts-pause-tests] exercise callback, expiry, unreachable
control plane and parent WAITING propagation. These are valuable defenses,
not proof of stack recovery after process death.

[S] [Approval webhook][af2-approval] persists the decision, handles
duplicate delivery, permits repeated rounds and permits a pending answer
after a stale-reaper timeout. Lightweight execution record and workflow
record are updated separately. A completed envelope with no decision
defaults to approved for signature/editor templates. That can be valid
for that particular template, not a general mandatory-approval policy.
The inspected update closure writes status/decision; conflicting
answer and round/cutoff races need a real storage-level test before
asserting the absence of other concurrency protections.

**Owner route:** OD-026 and existing async-question proposal. Explicit
typed decision, question/round/generation ID, responder authority, effect
digest, expiry and consume-once continuation receipt. Never infer safety
approval from a completed form or transport delivery. Persist enough
continuation intent to reconstruct or safely replan, rather than an
arbitrary provider stack. Independent work continues; parked parent must
not starve descendants. Reject kill at request/answer/continuation
boundaries, competing answers, duplicate and stale round, cutoff,
expiry versus grant, lost callback and revoked responder.

### AF-R05 — Signed receipts: real cryptography, limited trust

[S] [VC issuance][af2-vc-issue] hashes processed input/output and signs
Go-serialized documents with Ed25519. It records lineage and has
configurable issuance/persistence. Anonymous callers may use the agent
DID, and issuance may be skipped without a DID. [VC chain][af2-vc-chain]
reports unresolved historical issuers. [Validation][af2-vc-verify]
checks issuer, signature, proof purpose, validity window and revocation.
Explicit revoked records are refused. The examined generic execution-VC
revocation function returns no revocation error if storage is absent or
lookup fails. That does not prove current non-revocation or the same
behavior for tag authorization. Proof is removed before signing and
verification: payload and proof metadata have different coverage;
verify interoperability and historical key identity before assuming
the named signature suite is fully implemented.

**Owner route:** separate historical integrity, issuer trust, completeness,
current revocation freshness, authority and Task Verification. Compare
typed signed operation receipt over existing immutable digests, W3C VC for
a real portable credential consumer, and no signature for internal
owner-local records. [W3C VC Data Model 2.0](https://www.w3.org/TR/vc-data-model-2.0/)
leaves issuer trust to the verifier; signature is not truth. Reuse key
custody/rotation and receipts. Do not add DID, ledger or signing service
without named consumer. Unavailable revocation is unknown for current
trust. Test missing receipt, wrong signer, changed payload/metadata, key
generation and historical key, expired/revoked, unavailable resolver,
deletion/redaction and cross-language canonical vectors.

### AF-R06 — Remote workers: useful outbound link, not identity authority

[S/T] [NodeLink Hub][af2-link] has bounded frames, heartbeat, delivery IDs,
acknowledgements, resend and reconnect. [Hub tests][af2-link-tests] cover
bad credentials, browser origins, unregistered nodes, delayed delivery,
reconnect and expiry. Inspected link admission accepts shared API/internal
credentials, or no credential if neither is configured, and checks node
registration. It does not itself prove unique workload credential and
fresh owner-generation binding. Pending deliveries are held in process
memory. [Owner proof][af2-proof] uses scoped HMAC, expiry and persistent
key where available, and explicitly is not personal/machine identity.
[Owner policy][af2-proof-policy] can accept missing proof for compatibility.
Execution preparation creates the execution before separate owner write
and logs owner-write failure. No actual node takeover was executed.

**Owner route:** OD-038/AR connectivity, no change of accepted transport.
Bind enrollment to tenant, installation, individual worker credential,
boot/generation and receiver enforcement. Negotiate capabilities and
versions; durable command/observation cursor and reconnect. Socket
liveness, shared key, acknowledgement and lease expiry are not physical
custody. Reconstruct outstanding durable intents after controller death.
Reject wrong worker, stale boot, takeover race, lost ack, duplicate
delivery, stale delegation, incompatible protocol and partition.

### AF-R07 — External ARD: discovery is not executable trust

[S] [Import/bind handlers][af2-ard-handler] separate import from callable
bindings and gate external invocation. [Registry search][af2-ard] checks
configured allowlist and disables transitive federation.
[Invocation][af2-ard-exec] checks allowed operations, URL and uses
[SSRF-safe client][af2-ssrf], which validates resolved destination at
connection time and supports explicit deployment allowlists. Preserve
these real protections. Import stores asserted trust summary; no
trust-validation protocol was established in the inspected path.
AuthRef is a stored binding field, but the examined URL path does not
resolve it or validate returned schema. It reads the entire response
body and forwards context. Search decodes/appends external results
before final page-size truncation. These are scoped source observations,
not proven deployment exploitation or resource-exhaustion results.
Other adapters may implement additional behavior.

**Owner route:** OD-034 remains deferred. Compare MCP and A2A only for a
real consumer and pinned protocol/version. Separate catalog, imported
descriptor, tenant installation, source incarnation, credentials,
authority and invocation receipt. Default-deny egress and bound
request/response bytes, result counts, redirects, timeout, concurrency.
Validate schema and provenance, minimize context, recheck revocation
at dispatch. No external gateway, ARD fork or marketplace in V1.

### AF-R08 — Memory: scope names and identity claims are insufficient

[S/T] [Memory routes][af2-memory-routes] install authorization only when
required services exist; if enabled but a service is absent they warn
and leave routes without that middleware. [Permission][af2-memory-perm]
prefers verified DID; unsigned requests can use asserted caller headers.
It rejects matched-deny policies and caller lookup failures.
[Memory authorizer][af2-memory-auth] checks actual selected scope and
filters wildcard feeds with bounded participation caching.
[Regression tests][af2-memory-tests] cover missing identity and
delimiter aliasing in actual SQLite/BoltDB paths; they demonstrate a
storage alias and rejection at middleware.
[Route tests][af2-memory-route-tests] cover hierarchical reads,
history/wildcard, invalid scope and unavailable lookup. Do not present
known defended cases as unfixed data leaks.

**Owner route:** existing Memory/Agent Context study, no new memory server.
Verify principal and explicit tenant/resource scope in retrieval and
subscriptions. Fail closed on authority initialization/lookup failure;
no asserted caller fallback in managed/shared profiles. Encode keys as
unambiguous tuples rather than concatenated opaque IDs. Recheck access
on actual result, vector namespace, fallback, history and stream event.
Reject revoked active connection, same ID in different tenants,
delimiter collisions, cache/restore/deletion failures and malicious
memory. Provenance is data, not authority.

### Executed probe ledger and reproduction

Run in disposable directory, without external dependencies:
`GOTOOLCHAIN=local GO111MODULE=off GOPROXY=off go test -v -count=1 .`.
Local fixture SHA-256:
`d8a5911068493a4b4b343a51d38d33656c62187f0ea3cd07d8d57567110696d0`.
This identifies the executed local bytes, not an upstream or centrally
retained artifact. Reconstruct the source extracts using the exact
linked functions and inputs below. No upstream fixture was changed.

| Probe | Source and input | Observed result |
| --- | --- | --- |
| TestCanonicalIntegerCollision | AF-R01, canonicalReplayPayload; n=9007199254740992 and n=9007199254740993 | Both encoded as 9007199254740992 |
| TestCanonicalOrdering | Same; object keys b,a versus a,b | Same result, positive control |
| TestCanonicalDuplicateKey | Same; duplicate a=1,a=2 versus single a=2 | Same result |
| TestZeroWeight | AF-R02, selector; two active/ready versions stable=100, candidate=0, counter reset to 0, 200 calls | stable=100, candidate=100 |
| TestNoAffinity | Same; two active/ready versions with weights 1/1, counter reset, two calls | v1 then v2 |
| TestUnhealthyFallback | Same; only inactive/ready version | Selects that row; later guard not tested |
| TestIndependentReplayCaches | AF-R03, two fresh caches with minute TTL; same synthetic key twice on A and once on B | A first unseen, A second seen, B unseen |
| TestIndependentAdmission | AF-R03, two limiters cap=1; same node twice on A and once on B | A first accepted, A second rejected, B accepted |

8/8 passed, zero failures/skips. Tests intentionally assert observed
limitations and one positive control; PASS does not establish safety
or a whole-system guarantee.

### Decisions and remaining experiments

| Option | Usefulness / reliability / complexity / confidence | Incremental TS LOC (production / tests) | Recommendation |
| --- | --- | --- | --- |
| Existing command receipts and exact-value contracts with rejecting cases | 10/9/3/9 | 0-250 / 120-400 | Inventory existing coverage; close only actual gaps |
| Explicit pure-result/artifact reuse across successor Runs | 8/7/6/7 | 300-900 / 300-1000 | Research after Run/Context seams; no default reuse |
| Stable new-Run cohort assignment with existing version/policy owners | 8/8/5/7 | 200-700 / 250-700 | Defer until real rollout consumer; reject in-flight switching |
| Verifiable receipt over existing evidence versus no portable receipt | 6/7/5/6 | 200-800 / 300-900 if needed; zero without consumer | Compare typed signed envelope and VC; no IAM replacement |
| External adapter versus retained reference | 5/5/6/6 | 400-1200 / 500-1500 if admitted; zero for reference | Remain deferred |

Estimates are conditional judgments, not measurements. Exclude generated
code, migrations, native/release/deployment and already planned work.
Do not sum overlapping options or charge S1-S5/C0-C3 twice.

First real E2E campaign, only for gaps after inventory of current owner
tests: (A) duplicate and unknown commit/effect/approval round with
durable store and two controllers; (B) stable versus zero/disabled
version and restart during overlapping worker custody; (C) authenticated
remote link, replay and authority failures; (D) schema/receipt cross-language
vectors with real verification; (E) memory/external binding failure
with two tenants, revocation and bounded resources. Use existing owner
fixtures, not customer data or real credentials. No provider calls,
paid inference or production endpoints. Stop when existing owner
proof closes a question or no consumer exists.

Full upstream server execution, cross-replica experiments, approval after
process death, exact public version API semantics, signature suite
interoperability and multi-tenant isolation remain open. No new ADR,
deployment qualification, release gate, package or dependency is
authorized by this research.

### Follow-up source pins

[af2-match]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/handlers/execute_prepare.go#L389-L491
[af2-restart]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/handlers/execute_restart.go#L179-L399
[af2-replay-tests]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/handlers/execute_restart_test.go
[af2-selector]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/handlers/execute_helpers.go#L138-L202
[af2-prepare]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/handlers/execute_prepare.go#L89-L281
[af2-version-example]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/examples/ts-node-examples/multi-version/main.ts
[af2-did]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/server/middleware/did_auth.go
[af2-did-tests]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/server/middleware/did_auth_cache_additional_test.go
[af2-limiter]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/handlers/agent_concurrency.go
[af2-py-pause]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/sdk/python/agentfield/agent_pause.py
[af2-go-pause]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/sdk/go/agent/pause.go
[af2-ts-pause]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/sdk/typescript/src/agent/pause.ts
[af2-ts-pause-tests]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/sdk/typescript/tests/agent_pause.test.ts
[af2-approval]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/handlers/webhook_approval.go
[af2-vc-issue]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/services/vc_issuance.go
[af2-vc-chain]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/services/vc_chain.go
[af2-vc-verify]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/services/vc_validation.go#L17-L314
[af2-link]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/nodelink/hub.go
[af2-link-tests]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/nodelink/hub_test.go
[af2-proof]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/nodelink/ownerproof.go
[af2-proof-policy]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/nodelink/ownerpolicy.go
[af2-ard-handler]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/handlers/ard.go
[af2-ard]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/ard/ard.go#L630-L713
[af2-ard-exec]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/handlers/execute_ard.go
[af2-ssrf]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/services/ssrf_safe_client.go
[af2-memory-routes]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/server/routes_memory.go
[af2-memory-perm]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/server/middleware/memory_permission.go
[af2-memory-auth]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/server/middleware/memory_authorizer.go
[af2-memory-tests]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/handlers/memory_authorization_regression_test.go
[af2-memory-route-tests]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/server/routes_memory_authorization_test.go

## AgentField evidence reconciliation and owner gap review (2026-11-30)

This is a third bounded follow-up, not a new whole-product evaluation.
Upstream main remains at [the exact reviewed source](https://github.com/Agent-Field/agentfield/tree/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea).
We now retain the original eight executed probes and eight additional cases
with their original bytes in
[the evidence packet](../../evidence/experiments/agentfield-2026-11-30/manifest.json).
The prior statement that the original fixture was not centrally retained
is historical; this publication closes that evidence-custody gap.
All sixteen cases passed their specified observation or control assertions.
No upstream server, actual provider, real secret, network attack or
whole-deployment E2E was executed; the isolated outcomes are not safety
passes. The environment cannot resolve GitHub for an upstream checkout.

### AF-R02 refinement: the real storage path can bypass weighted routing

[S] The authenticated, capability-gated connector [route][af3-connector]
exposes [a weight mutation][af3-weight] accepting integer values from
0 through 10000 and returning the new value. The storage [update][af3-update]
writes the value as provided. The selector examined earlier converts
non-positive weights to 100. More importantly, [GetAgent][af3-get]
orders by preference for the empty version and then lexical version,
rather than requiring the empty version. [Execution preparation][af3-prepare]
enters weighted selection only on an error from GetAgent. Thus with
normal versioned rows in the inspected storage path, successful lookup
can bypass weighting altogether. The [registration upsert][af3-reg]
also defaults a zero input to 100 and replaces the stored weight.
Do not generalize a selector's 50/50 distribution to the actual endpoint.

[X] Four cases executed with Python 3.13.5 / SQLite 3.46.1 using the
actual selection and update SQL against a disposable in-memory table:
the first version was selected despite lower weight and inactive health;
zero persisted but did not change selection; the projected registration
upsert replaced zero with 100; empty-version preference and missing-node
controls behaved as expected. [Fixture](../../evidence/experiments/agentfield-2026-11-30/routing/probe_sqlite.py)
and [log](../../evidence/experiments/agentfield-2026-11-30/routing/sqlite-results.txt). The projected upsert
isolates relevant fields; full handler, final dispatch guard and live
multi-controller behavior are not exercised.

Decision: retain explicit eligibility plus positive weights only for
new-Run version admission; separate operator-owned desired revision from
worker registration and liveness. Verify actual routing and final
dispatch, not just setter acknowledgement or a helper test. Before a
canary implementation add exact-revision, zero/disabled, unhealthy
first candidate, re-registration and rollback cases. Existing Platform
rollout and Orchestrator Run owners retain authority; no flag server.

### AF-R04 refinement: stale explicit approval round must not fall back

[S] The [Go callback and PauseManager][af3-go-pause] first attempt lookup
by approval request ID, but on any unsuccessful resolution fall back to
execution ID even when an explicit different request ID was supplied.
The [TypeScript handler][af3-ts-pause] and
[Python handler][af3-python-pause] have the same fallback shape.
Go polling, by contrast, rejects a response with a different nonempty
request ID. A useful legacy fallback for a genuinely missing ID must not
reinterpret a known stale ID. [X] Four local source-extract probes use
minimal stand-ins for the Go manager types and callback branch:
a prior round delivery resolves the current waiter; an explicit request
ID matches despite a differing execution ID; correct round plus duplicate
without a successor is handled correctly; missing-ID legacy fallback
works. See [fixture](../../evidence/experiments/agentfield-2026-11-30/approval/approval_test.go)
and [log](../../evidence/experiments/agentfield-2026-11-30/approval/approval-results.txt).
This is not an authenticated webhook or a live deployment exploit.

Decision: exact question/round, Run, execution generation, target operation,
effect digest, responder and revision must all agree before continuation.
Use one consume-once transition, preserve closed-round receipts, never
fallback from an explicitly conflicting identity, and do not make
transport acknowledgement proof of an applied decision. A missing-ID
legacy adapter, if retained at all, needs proof that the response can only
identify the single original live request. The owner is the existing
OD-026 contract and the technical provider reply/permission boundary.

### Further source confirmations and counterevidence

- AF-R05: the [upstream revocation tests][af3-vc-tests] explicitly expect
  no revocation error for missing storage or lookup failure. This is a
  deliberate verified-source behavior, not an inference that every VC
  or tag authorization is bypassed. Fresh authority must distinguish
  unknown from valid; historical signature verification is separate.
- AF-P07/A09: [TypeScript schema validation][af3-ts-schema] returns data
  unchanged without a parse method, and [its runner][af3-ts-runner]
  reports schema-output success independently of the raw error when parsing
  succeeds. Positive: per-run temporary directory and cleanup are present;
  the [Go runner][af3-go-runner] separately enforces schemas when applicable.
  Do not generalize the TS path to other languages. Require exact output
  validation, provider terminal status, effect reconciliation and artifact
  provenance as separate facts. The new [Go CodeAF probe][af3-codeaf]
  detects live flags with a bounded help query and logs a downgrade;
  reuse the capability-probe idea, not silent fallback. A provider version
  that lacks a required live capability must fail or explicitly negotiate
  a weaker contract. No provider executable was run.
- AF-R06/R07/R08: the existing source observations about remote identity,
  bounded external data, and memory policy remain scoped; no new deployed
  findings are claimed. Prefer existing protocol/authority owners.

### Existing owner evidence versus actual residual gaps

Reconciled current product main source identities, not just the earlier
comparison snapshots. The table differentiates accepted design, inspected
test source and retained scoped experiments. No owner test was executed
in this isolated container.

| Finding | Already present | Residual owner evidence, not new implementation scope |
| --- | --- | --- |
| AF-R01/R03: command/effect identity and unknown outcome | Orchestrator [Temporal ADR][af3-temporal-owner] records scoped native replay and persisted-timer evidence; AR [fresh-process test][af3-fresh-process] asserts no redispatch or debt upgrade after committed PostgreSQL authority. Platform [admission tests][af3-platform-tests] exercise canonical digests, duplicate/conflict and atomic rollback. | First real Run and cross-Run pure-artifact reuse remain separate; test exact numeric domain, occurrence, dependency and scope, not a redundant receipt framework. |
| AF-R03: shared capacity | AR [capacity plan][af3-capacity] already requires atomic queue, quota, policy and receipt, bounded control work, restart-safe accounting and unknown commit handling. [Stage K][af3-stage-k] is retained scoped PostgreSQL/model evidence; no real worker fleet. | Multi-controller/multi-host allocator, parked-parent/descendant resource conservation and measured real active fleet remain C0-C3 scope; do not restart the design. |
| AF-R04: question/approval | Orchestrator [OD-026][af3-approval-owner] already distinguishes unknown application, optional fallback, durable waits and current authority. [Run authority model][af3-model-owner] covers generation transitions only. | Explicit stale-round callback and mismatched execution ID negative controls, concurrent answers, worker death and correct independent-branch progress in existing owning slice. The model is not full approval execution. |
| AF-R02/R05: version and authority | Platform [installation contract][af3-platform-rollout] already separates accepted/active revisions and writer leases; [freshness matrix][af3-platform-fresh] preserves authority checks; [lifecycle tests][af3-platform-lifecycle] reject stale/cross-tenant controls. | Verify actual new-Run routing under revision race and re-registration. Portable signed audit receipts only with named consumer; internal receipt replay does not grant a new action. |
| AF-R06/R07/R08: remote link and egress | Orchestrator [OD-038][af3-enroll-owner] already names enrollment/revoke and reconnect/fencing proof; AR [egress adversarial tests][af3-egress] include mixed/private DNS, peer/credential drift and zero upstream bytes. | Real connector enrollment and external-agent contract remain unqualified/deferred; preserve scoped native evidence, verify memory namespace and subscription revocation with the existing Memory study. No duplicate broker, identity stack or transport. |

The [Runtime readiness register][af3-readiness] distinguishes exact scoped
qualification from target intent. Keep its open gates. Confidence in the
source-level findings is high (9/10 for the reproduced matching and SQL
behavior); confidence in full upstream deployment outcomes remains low
(4/10 without the actual server). Complexity of additional owner-local
acceptance cases is 3-5/10, expected reliability 8-9/10 conditional on
passing the real owner boundary tests. Incremental production TypeScript
estimate: 0 lines if existing implementations already satisfy them,
otherwise size the specific uncovered slice through the existing owner
process; no speculative new package. Tests roughly 120-400 lines per
uncovered owner scenario, excluding infrastructure and actual fleet setup.
These are planning judgments, not measured costs. No accepted ADR,
qualification, implementation instruction or release gate is added.

### Reproduction and evidence identities

The [manifest](../../evidence/experiments/agentfield-2026-11-30/manifest.json) records exact Git blob and
SHA-256 identities, commands, upstream license and limitations. Source
extracts are original retained experiment bytes, not production code or
new organization language selection. Run the two Go test directories
separately with the local compiler and network disabled; run the Python
SQLite fixture with the standard library. All 16 cases have retained logs.
Reconcile remaining full-system experiments when the appropriate owner
has an actual implementation or a separately authorized disposable
external execution environment.

[af3-weight]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/handlers/connector/handlers.go#L447-L490
[af3-connector]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/server/routes_connector.go
[af3-get]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/storage/local.go#L4424-L4463
[af3-reg]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/storage/local.go#L4350-L4418
[af3-update]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/storage/local.go#L5028-L5045
[af3-prepare]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/handlers/execute_prepare.go#L89-L108
[af3-go-pause]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/sdk/go/agent/pause.go
[af3-ts-pause]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/sdk/typescript/src/agent/pause.ts#L230-L272
[af3-python-pause]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/sdk/python/agentfield/agent_server.py
[af3-vc-tests]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/services/vc_service_test.go#L832-L913
[af3-ts-runner]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/sdk/typescript/src/harness/runner.ts#L191-L228
[af3-ts-schema]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/sdk/typescript/src/harness/schema.ts#L73-L78
[af3-go-runner]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/sdk/go/harness/runner.go#L399-L444
[af3-codeaf]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/sdk/go/harness/codeaf_probe.go
[af3-approval-owner]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/88e3d6081055b3d16b0369197729adab2fa2867d/docs/open-decisions/OD-026-communication-notification-and-attention.md
[af3-enroll-owner]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/88e3d6081055b3d16b0369197729adab2fa2867d/docs/open-decisions/OD-038-runtime-worker-connectivity-and-enrollment.md
[af3-temporal-owner]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/88e3d6081055b3d16b0369197729adab2fa2867d/docs/decisions/0116-native-temporal-for-fully-local-durable-workflows.md
[af3-model-owner]: https://github.com/agent-teams-ai/agent-teams-orchestrator/blob/88e3d6081055b3d16b0369197729adab2fa2867d/architecture/executable-specs/run-authority-state.json
[af3-platform-tests]: https://github.com/agent-teams-ai/agent-teams-platform/blob/3a5316bfa2949ab87b00406b08e4738d9f175568/packages/contexts/project-management/tests/features/managed-project-scope-admission/managed-project-scope-admission.test.ts
[af3-platform-lifecycle]: https://github.com/agent-teams-ai/agent-teams-platform/blob/3a5316bfa2949ab87b00406b08e4738d9f175568/packages/contexts/project-management/tests/features/managed-project-scope-admission/project-preparation-lifecycle.test.ts
[af3-platform-rollout]: https://github.com/agent-teams-ai/agent-teams-platform/blob/3a5316bfa2949ab87b00406b08e4738d9f175568/docs/architecture/managed-installation-control.md
[af3-platform-fresh]: https://github.com/agent-teams-ai/agent-teams-platform/blob/3a5316bfa2949ab87b00406b08e4738d9f175568/docs/architecture/platform-orchestrator-review/05-decision-freshness-failure-matrix.md
[af3-capacity]: https://github.com/agent-teams-ai/agent-runtime/blob/be8a55df3f5cf177a08fe7e2c5492c957872cbaf/docs/architecture/capacity-admission-delivery-plan.md
[af3-stage-k]: https://github.com/agent-teams-ai/agent-runtime/blob/be8a55df3f5cf177a08fe7e2c5492c957872cbaf/experiments/runtime-profile-behavior/fixtures/stage-k-capacity-fairness-summary.json
[af3-fresh-process]: https://github.com/agent-teams-ai/agent-runtime/blob/be8a55df3f5cf177a08fe7e2c5492c957872cbaf/packages/contexts/agent-execution/tests/features/contained-agent-turn/postgres-fresh-process-recovery.test.ts
[af3-egress]: https://github.com/agent-teams-ai/agent-runtime/blob/be8a55df3f5cf177a08fe7e2c5492c957872cbaf/packages/contexts/agent-execution/tests/features/contained-agent-turn/http-egress-authority-adversarial.test.ts
[af3-readiness]: https://github.com/agent-teams-ai/agent-runtime/blob/be8a55df3f5cf177a08fe7e2c5492c957872cbaf/docs/architecture/readiness.md

## AgentField cross-SDK structured-output contract verification (2026-11-30)

This fourth, narrow source-extract pass closes AF-A09/AF-R04's adjacent
structured-output research question without changing any accepted product
decision. Upstream source remains pinned to
[1d83dbb9](https://github.com/Agent-Field/agentfield/tree/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea).
The earlier 16 isolated cases remain intact; another 14 cases (8
TypeScript and 6 Python) passed their expected observation/control
assertions. These are synthetic local artifacts and dependency stand-ins,
not a run of the upstream server, an LLM, or a real provider. The actual
TypeScript function bodies were copied from the pinned source and
executed with Node 22.16.0's type stripping solely as a research
fixture; this is not a TypeScript compiler result, production Node
adoption, or a qualification of our selected TS7 toolchain. Python
3.13.5 used the standard library and a strict-validator stand-in.

### AF-R09 — A schema, a parsed artifact, and execution success are different facts

[S/X] The [TypeScript schema helper][af4-ts-schema] invokes a validator
only when a schema object exposes a parse method; a plain JSON Schema
dictionary is otherwise returned as parsed data. The
[Python helper][af4-py-schema] explicitly returns data unchanged for a
dictionary. Executed controls establish that required-field omission and
enum/extra-field violations are accepted by these plain-schema paths,
while the supplied strict parser rejects invalid data. This does not
establish a defect in every Zod/Pydantic or native provider path.
The [Go runner][af4-go-runner] performs additional schema enforcement
with a destination structure; its [guard][af4-go-guard] deliberately
skips this when the data, schema or destination is absent. Do not
generalize the Python/TypeScript behavior to all Go calls.

[S/X] Both examined repair algorithms remove trailing commas using a
regular expression that does not distinguish quoted strings. With
malformed input containing a quoted comma before a closing brace
and an actual trailing structural comma, the repair changes the
string's content, not just JSON syntax. Direct valid JSON preserves
the original string. A separate truncated-object case can be repaired
into a valid-looking object. This is an observed transformation, not
an assertion that every repair is harmful. The source-extract fixtures
use ordinary synthetic values and no external input.

[S/X] The TypeScript [runner success branch][af4-ts-runner] sets
isError to false when parseAndValidate returns a value, even when the
synthetic raw provider result carries a nonzero returnCode and crash
failureType. The [actual result constructor][af4-ts-result] spreads
these fields without overriding that decision. An isolated test
confirms the branch for a valid artifact plus provider error and
another for repaired truncated output plus provider error. A strict
invalid result follows the schema-failure branch. [Python's initial
success branch][af4-py-runner] and [Go's initial success branch][af4-go-runner]
likewise return a parsed result before checking whether the initial
raw provider execution failed; these latter runner branches were
inspected, not executed. Recovering useful output from a failed
provider is a legitimate optional product policy, but is not proof
of successful completion or reconciled effects.

[S] Python's [cheap-repair path][af4-py-repair] is a useful DX/cost
idea: a separate focused model request may avoid rerunning the entire
coding agent merely for output formatting. It passes the original
text to a LiteLLM completion with the selected model and a timeout.
The examined helper returns only the parsed result, and the early
success path accumulates metrics from the original raw results; the
repair response's usage is not explicitly added there. This does not
prove missing billing in every lower-level provider integration.
Actual model routing, cost, cancellation, data transfer, allowed
authority and accounting must be independently qualified. No repair
model was invoked in this campaign.

### Proposed owner-local acceptance, not a new result subsystem

Prefer native provider structured output where the negotiated capability
can express the required schema. Reuse the existing Runtime provider
binding, operation receipt and artifact custody rather than introducing
a new verifier, repair service or shared result bus. Validate the
original canonical schema at the receiving boundary, including exact
number/string semantics, regardless of provider syntax guarantees.
Preserve raw bytes/digest, validation provenance, selected schema and
validator version. Distinguish:

- Provider terminal outcome, including ambiguous execution, cancellation,
  nonzero exit and verified cleanup.
- Artifact availability, exact provenance, completeness, validation and
  any transformation; a repaired artifact is a new derived artifact.
- External effect/operation receipt and reconciliation.
- Optional consumer decision to use partial or derived output, with
  its own explicit authority. This is not task-verification success.

A correction step is an authorized, separately metered, bounded
derivation. It must not silently send private workspace output to
another provider, mutate the original artifact, invent missing facts,
or trigger automatic full-operation replay. Disable implicit salvage
for strict evidence, financial or security decisions; require exact
identity and explicit acceptance if a consumer elects to use it.
Reject missing required properties, invalid enum/extra properties,
quoted delimiters changed by repair, duplicate keys, large integer
loss, partial/truncated output, provider failure with valid artifact,
stale artifact from a previous attempt, incompatible native schema,
and repair calls without current egress/usage authority. Keep a
positive control for genuine valid results and deliberate safe
format-only correction. Reuse existing owner-local fixtures; no
production changes, provider calls, or new release gate authorized.

### Retained experiment record

The original [manifest](../../evidence/experiments/agentfield-2026-11-30/manifest.json) now records all 30 isolated cases
and exact Git blob/SHA-256 identities. Source and logs:
[TypeScript fixture](../../evidence/experiments/agentfield-2026-11-30/schema/schema-probe.mts),
[TypeScript TAP](../../evidence/experiments/agentfield-2026-11-30/schema/schema-results.txt),
[Python fixture](../../evidence/experiments/agentfield-2026-11-30/schema/schema_probe.py),
[Python unittest](../../evidence/experiments/agentfield-2026-11-30/schema/python-results.txt).
The four new blobs reproduce the executed local bytes. The earlier
concurrency, approval and SQLite routing probes have different
scopes and must not be counted as provider or product E2E.
All findings remain linked to the existing Runtime S1-S5,
Provider Access, Runtime Security and artifact/operation owners.
If already covered, retain the existing proof; if a real gap remains,
size only its owner-local implementation and negative tests. No
whole-deployment, independent reviewer, or cross-host result is claimed.

[af4-ts-schema]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/sdk/typescript/src/harness/schema.ts#L45-L212
[af4-ts-runner]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/sdk/typescript/src/harness/runner.ts#L191-L224
[af4-ts-result]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/sdk/typescript/src/harness/types.ts#L130-L143
[af4-py-schema]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/sdk/python/agentfield/harness/_schema.py#L112-L207
[af4-py-runner]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/sdk/python/agentfield/harness/_runner.py#L496-L545
[af4-py-repair]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/sdk/python/agentfield/harness/_runner.py#L99-L190
[af4-go-runner]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/sdk/go/harness/runner.go#L399-L444
[af4-go-guard]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/sdk/go/harness/runner.go#L650-L661

## AgentField signed receipt proof-boundary verification (2026-11-30)

This fifth, bounded follow-up refines AF-P10, AF-R05 and AF-E10. The
[upstream revision](https://github.com/Agent-Field/agentfield/tree/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea)
is unchanged. Eight more isolated standard-library Go tests passed on
Linux amd64 / Go 1.23.2, using only synthetic keys and data. The retained
total is now 38 cases, not 38 server or product E2E tests. The signature
methods use the upstream document shape and algorithm with local service
and already-resolved identity stand-ins. No live DID resolution, external
verifier, tag authorization, provider, production key, or customer
artifact was involved.

### AF-R10 — Authentic signature does not imply standard interoperability

[S/X] The [document structure][af5-type], [signing method][af5-sign]
and [signature verifier][af5-verify] use genuine Ed25519. They
zero the entire Proof struct, serialize the typed Go document using
json.Marshal, and sign/verify those bytes. ProofValue uses unpadded
base64url. The [issuance path][af5-issue] names the proof
Ed25519Signature2020.

The pinned [W3C EdDSA Cryptosuites recommendation][af5-w3c] of
15 May 2025 defines that legacy suite differently: RDF dataset
canonicalization of the document and proof configuration, a signature
over the combined SHA-256 digests, and base58-btc multibase proofValue.
See Appendix A.1.2.1 and A.2.1.3 through A.2.1.7. It recommends newer
DataIntegrityProof formats for new deployments. The inspected AgentField
execution-VC methods therefore do not implement the named proof suite's
specified serialization and signing pipeline. This is a source-level
standard mismatch, not a report of broken Ed25519 or an executed
interoperability test against every VC edition. The
[comprehensive compliance helper][af5-compliance] checks the presence of
a required context string, which is not a W3C conformance test.

[X] The eight retained local assertions establish:
the original signature verifies, a modified signed subject and an
incorrect resolved key do not; changing proof creation time, method
identifier or type does not invalidate this signature primitive;
an unrecognized outer claim disappears during typed JSON decoding and
is not protected by the typed signature. The last probe verifies that
a changed purpose still satisfies the primitive, and records the
separate purpose comparison; it does not execute the complete API.

[S] The [generic VerifyVC path][af5-api] resolves the issuer key,
checks the signature, requires assertionMethod, validates issuance and
validity dates, and checks revocation. These real additional defenses
must not be omitted from the assessment. The inspected generic path
does not separately establish the advertised proof type, method
identity or proof creation time; a typed verification result must not
be interpreted as authenticating unknown raw claims. The earlier
revocation lookup caveat remains scoped to this generic execution-VC
path. Do not extrapolate to every tag VC or trust configuration.

### Owner decision and bounded alternatives

Keep owner-local immutable receipts, Identity and receiver-side
authorization as the current default. Do not adopt AgentField's
proof format, copy a custom signing pipeline under a standard label,
or add a new credential service because a signed audit record is
attractive. A receipt can document who attested to what observed
bytes, version, authority basis and outcome. It is not an execution
effect receipt replacement, a fresh permission, or Task Verification.

Only after identifying a portable evidence consumer, compare:

| Option | Usefulness / reliability / complexity / confidence | Disposition |
| --- | --- | --- |
| Existing owner receipt and digest, no external signature | 9/9/2/9 | Default for internal operations |
| Established signed envelope (for example a scoped JWS under [RFC 7515](https://www.rfc-editor.org/rfc/rfc7515.html)) over a versioned owner receipt | 8/8/4/7 | Candidate only for an actual portable audit consumer |
| W3C VC plus supported DataIntegrityProof suite and existing conformant implementation | 7/8/7/6 | Candidate only if VC ecosystem interoperability is required |
| Custom typed serialization advertised as Ed25519Signature2020 | 3/4/6/9 | Reject for portability and misleading proof semantics |

Scores are conditional judgments, not measured implementation quality.
Incremental production LOC remain zero until a consumer and existing
owner seams are identified. For a small signed-envelope adapter, an
initial estimate is 200-800 TypeScript LOC plus 300-900 LOC of tests
conditional on reusing current receipts, key custody and a maintained
library. Full VC interoperability needs separate sizing. Do not add
this estimate to existing implementation plans or make it a release gate.

For an admitted portable receipt use the chosen format's standard
implementation, pin the format, algorithm, audience and exact key
identity, and validate protected metadata and schema. Reject unknown or
duplicate security-relevant claims; do not return a general valid flag
for unsigned raw extensions. Distinguish a historically valid signature
from current revocation freshness and live operation authority.
Minimize private data, bind derivations to retained provenance, and
prove correct key rotation, historical verification and deletion
behavior. Test independently generated official vectors and a second
implementation before claiming interoperability. Reject wrong key,
type, purpose, method, time, audience, tenant or altered data and
unavailable current-authority evidence. Preserve explicit historical
and offline verification semantics without treating unknown revocation
as a new grant. No new IAM, custom cryptographic protocol, or ledger.

### Evidence and stop condition

[Source extract](../../evidence/experiments/agentfield-2026-11-30/vc/vc_test.go) and
[original execution log](../../evidence/experiments/agentfield-2026-11-30/vc/vc-results.txt) are retained with
Git blob and SHA-256 identities in the
[manifest](../../evidence/experiments/agentfield-2026-11-30/manifest.json). Eight of eight observations/controls passed.
The method bodies are adapted only for local package/identity stand-ins;
the requireSigningKey error text is shortened. The purpose test is a
separate condition check, not a deployed VerifyVC call. No actual W3C
library or distributed deployment was exercised.

The primary research questions now have scoped source findings,
counterexamples, and owner-local acceptance routes. Stop adding
speculative features or redundant source extracts unless new evidence
changes an owner decision. Full upstream and distributed product
qualification, exact external consumer protocol selection, and portable
credential interoperability remain explicit future experiments, not
claimed completion. The central research is not authority to implement
an unrelated product or governance change.

[af5-type]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/pkg/types/did_types.go#L181-L269
[af5-sign]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/services/vc_issuance.go#L253-L293
[af5-issue]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/services/vc_issuance.go#L67-L93
[af5-verify]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/services/vc_validation.go#L274-L315
[af5-api]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/services/vc_validation.go#L17-L169
[af5-compliance]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/services/vc_validation.go#L759-L775
[af5-w3c]: https://www.w3.org/TR/2025/REC-vc-di-eddsa-20250515/

## AgentField approval storage transition verification (2026-11-30)

This is a targeted closure of the specific storage-level question in
AF-R04, not a new subsystem proposal. The reviewed
[upstream revision](https://github.com/Agent-Field/agentfield/tree/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea)
remains unchanged. Eight additional assertions passed on a disposable,
file-backed SQLite 3.46.1 database with two independent connections
and deterministic interleavings. The fixture projects the relevant
source predicates, canonical state-transition matrix and SQL columns
into Python. It does not run the actual Go handlers or storage driver,
PostgreSQL, a live webhook, or an external provider. The cumulative
research count is 46 isolated cases, not 46 full-system tests.

### AF-R11 — Row serialization does not imply once-only approval admission

[S] Contrary evidence to a blanket storage-race claim:
[UpdateWorkflowExecution and its transaction][af6-transaction] read
the current row with a PostgreSQL row lock, apply the update function,
and retry database lock errors. The
[write method][af6-write] checks the
[execution-state transition matrix][af6-state] before updating.
Terminal succeeded, failed and cancelled states are irreversible
apart from self-transitions; upstream
[invariant tests][af6-state-tests] explicitly cover this.
These are real protections.

[S] The [approval resolution handler][af6-resolve] admits a previously
read waiting snapshot (or a pending approval under a reaper timeout)
before the write transaction. The later update closure does not
recheck the exact request ID, pending approval status, or generation.
The state guard permits running-to-cancelled and same-state writes.
The authenticated [direct answer contract][af6-direct] does not carry
an expected approval request ID; it obtains that ID from the current
execution row. The [request handler][af6-request] similarly checks
whether the execution is running and has no pending request before its
separate writes. The lightweight execution record, workflow record,
question record and published observation are distinct writes. The
[resolution event and callback][af6-events] are emitted after the
decision write; a successful response or a callback cannot itself
prove a durable continuation.

[X] The projection deliberately serializes writes using BEGIN
IMMEDIATE and reads the fresh current state in each transaction.
This isolates the missing semantic predicate, rather than relying on
an accidentally weaker database lock or nondeterministic timing.

| Deterministic scenario | Observed projection behavior |
| --- | --- |
| Both decisions admitted from waiting; approve commits, then reject | Both accepted; final cancelled/rejected |
| Same snapshot; reject commits, then approve | Second transition rejected by terminal guard |
| Same decision admitted twice before the first commit | Both writes accepted; not once-only consumption |
| Fresh duplicate after approval commits | Admission refuses the duplicate |
| Round 1 admitted; first resolution commits; round 2 becomes pending; delayed round 1 decision commits | Round 2 becomes approved |
| Two new request admissions observe running | Second waiting-to-waiting write replaces the pending request |
| Terminal cancellation commits before admitted approval | State guard rejects resurrection |
| Interruption between the lightweight and workflow commits | The two projected records retain different states |

The projection establishes these counterexamples for the extracted
predicates, not the frequency of a race or exploitability of a deployed
AgentField instance. Actual handler/driver interleavings, authorization
and recovery remain to be qualified if a real consumer requires them.

**Owner route:** OD-026 and the existing Orchestrator question/continuation
proposal. The product owner must admit an answer against the original
immutable question, round, Run authority generation, requested effect,
responder and cutoff. Check the pending state and exact identity in the
same transaction as the durable decision receipt and outbox/continuation
intent. An idempotent duplicate reads the original receipt; a conflicting
or stale answer must not consume the new round. Treat explicit revocation
or cancellation as a separate typed operation, not an overwritten
approval. Runtime retains the technical provider operation/permission
receipt and fencing. Use existing durable workflow and observation
owners rather than adding a distributed lock, approval service, or
parallel event engine. For real owner qualification, use two controllers,
an actual durable store, controlled transaction barriers, a crash between
writes, and a separately observable counted continuation/effect. Prove
both the rejection and positive exact-receipt replay cases.

**Evidence:** [projected SQLite fixture](../../evidence/experiments/agentfield-2026-11-30/approval-storage/probe_approval_storage.py),
[execution log](../../evidence/experiments/agentfield-2026-11-30/approval-storage/results.txt), and
[manifest](../../evidence/experiments/agentfield-2026-11-30/manifest.json). Eight of eight assertions passed. No new
production code, architecture decision, dependency or release gate.
The key residual uncertainty is actual deployment/owner qualification,
not the need for another hypothetical state machine.

[af6-transaction]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/storage/local.go#L1996-L2073
[af6-write]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/storage/local.go#L1884-L1941
[af6-state]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/storage/execution_state_validation.go
[af6-state-tests]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/storage/execution_state_invariant_test.go
[af6-resolve]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/handlers/webhook_approval.go#L224-L360
[af6-direct]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/handlers/execution_approval_response.go
[af6-request]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/handlers/execute_approval.go#L146-L300
[af6-events]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/handlers/webhook_approval.go#L364-L437

## AgentField durable relay and webhook delivery verification (2026-11-30)

This targeted follow-up closes a remaining distinction in AF-R06/R07:
the outbound link, transcript data, delivery receipt and business outcome
are different durability boundaries. The upstream commit remains
[1d83dbb9](https://github.com/Agent-Field/agentfield/tree/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea).
Seven additional isolated assertions passed using SQLite 3.46.1 with
a disposable file-backed database, separate connections and a real
child-process exit immediately after one committed claim. The cumulative
research count is 53 isolated cases; none is a full upstream server,
provider or product E2E. The fixture copies the relevant SQL statements
with minimal tables and an explicit scheduling projection, not the
complete Go implementation.

### AF-R12 — Preserve the useful durable transcript relay

[S/T] Correct the possible overgeneralization that all AgentField
remote-link state is process-local. The [Pipe contract][af7-pipe],
[relay SQL][af7-relay], and [run-owner storage][af7-owners] establish a
separate durable, bounded-retention transcript relay and first-owner-wins
Run ownership. The control plane holds entries until subscriber
acknowledgement or retention expiry; the subscriber owns the transcript.
The [upstream restart test][af7-pipe-test] exercises reopening the
storage, replay of unanswered entries, reconnect and scoped consumption.
It is inspected upstream evidence, not a test executed in this campaign.

[S/X] An identical retained sequence is ignored and retained entries
remain queryable in order through a fresh database connection. These
are positive SQL controls. A conflicting payload at the same sequence
is also ignored (first write wins). Once acknowledgement deletes a
row, the SQL layer can insert it again. The [Pipe receive][af7-put] and
[acknowledgement][af7-ack] maintain an in-memory high-water mark;
the upstream contract explicitly delegates duplicate suppression after
controller restart to the subscriber's durable store. This is a
documented tradeoff, not a claim that all transcripts are duplicated.
The [Go producer][af7-sdk] keeps unanswered entries in a pending slice
and retries; the inspected slice is not proof of worker-crash recovery
or a bounded total buffer.

Our route: reuse the existing Runtime observation feed and Orchestrator
cursor/replay owner. Separate an accepted technical command, an
authoritative event, a retained transcript, an acknowledgement and a
subscriber-owned projection. Use exact stream/incarnation/sequence and
payload identity, explicit gaps and retention, and durable receiver
checkpoint where required by the product contract. Reject conflicting
duplicate identity instead of silently replacing a business fact.
A best-effort transcript may drop data under an explicit, observable
retention contract; an accepted effect or terminal receipt may not be
discarded by that policy. Do not create a second transcript engine or
infer durable command authority from a transport ACK.

### AF-R13 — Durable webhook registration needs recoverable claim authority

[S] The [preparation path][af7-register] registers a pending webhook
with a due time during execution preparation. The
[dispatcher startup][af7-start] immediately scans due items; its
[poller and Notify paths][af7-scan] claim items via a durable conditional
update. The [actual SQL][af7-webhook-sql] selects pending, due rows
and atomically changes them to delivering. A good property is that two
claims of the same pending row cannot both win that conditional update.
However, a delivering row has no lease expiry or claim-generation
predicate in these inspected statements. The startup query selects
pending rows only. Notify can refresh delivery state, and the final
update is keyed by execution ID rather than a claim generation.
The [upstream storage tests][af7-webhook-test] explicitly require
that already-delivering rows not be marked again.

[X] A synthetic child process really commits the claim on a local
SQLite file, then exits before enqueuing or sending anything. A fresh
connection still observes delivering; neither the due scan at a much
later logical time nor the same pending claim selects that row.
This establishes the behavior of the exact SQL path, not that no
other operational recovery exists in any deployment. A projected
refresh and subsequent successful delivery can also be overwritten
by a stale state update, because the final statement does not compare
claim identity. The test deliberately sequences those statements;
it does not simulate arbitrary network timing.

[S/X] The due query does not join execution terminal state; a
registration associated with a running execution is eligible in the
SQL fixture. The [delivery worker][af7-process] loads the execution
and constructs an event; its [event classification][af7-event]
maps all non-succeeded states to execution.failed. The
[upstream classifier test][af7-classifier-test] explicitly expects
this for running and pending. Together these create a source-level
premature-terminal-notification concern if the poller reaches a
registration before completion. The actual HTTP event path and full
runtime scheduling were not executed. Do not claim a reproduced
false production notification or lost actual webhook.

| Probe | Result |
| --- | --- |
| Pending claim by two connections | Exactly one winner |
| Child exits after committed claim; later scan | Delivering row persists but is not selected or reclaimed |
| Pending registration with running execution | Eligible for due selection |
| Stale final update after projected refresh/new delivery | Row returns to pending |
| Relay reopened and exact resend | Retained ordered entries; duplicate ignored |
| Same sequence with changed payload | Existing payload retained, no conflict report |
| Relay acknowledgement deletes row; reopened SQL store | Same sequence can be inserted again |

Our route: keep existing outbox/inbox and notification owner, not a
new scheduler. Durable delivery must be scoped to an immutable eligible
event (not a mutable current execution row), use a bounded claim with
owner/generation and expiry, reconcile unknown HTTP acceptance, and
finalize only against the matching current claim. Expiry is not proof
that the remote effect did not happen. Use receiver idempotency where
the contract provides it; otherwise retain the uncertain state and
explicit reconciliation rather than promise exactly-once HTTP.
Retry budget, next attempt, deduplication identity and terminal outcome
must survive process death. Add a real owner-local case with loss of the
response after the receiver accepts the event, plus death after claim,
late finalization and nonterminal source rejection. Preserve current
Notification/Attention and Runtime observation authority boundaries.

### Additional authorization counterevidence and stop condition

The [memory event filter][af7-memory] does recheck its scope authorization
before consulting the positive participation cache, and bounds the
number of cached scope keys and uncached lookup rate. This is useful
counterevidence to any assertion that the stream performs no checks.
Its cached positive participation has no time-based expiry in the
inspected live filter, and the local scope helper is not itself a
fresh tenant grant decision. Historical participation and currently
authorized access must be distinguished by the existing Memory/Agent
Context owner. No new live data disclosure test was executed.

The exact upstream release tag
[v0.1.147](https://github.com/Agent-Field/agentfield/releases/tag/v0.1.147)
was resolved through annotated tag 4f049c156a52fc01e2e89a5987771dc0303d1c62
to the audited commit. Release metadata advertises a Linux amd64
binary with SHA-256
7ae0613ec6ce30ee7b350952863da3d78c544e0db9157cff3d8cd764b7b4583f.
The actual asset bytes could not be obtained through the available
official download routes; GitHub DNS and the public URL download
precondition were unavailable. The digest is issuer metadata, not
a locally verified binary digest. No executable was installed or run.
This is a remaining evidence acquisition constraint, not a reason to
infer whole-server behavior from the SQL probes.

The [fixture](../../evidence/experiments/agentfield-2026-11-30/delivery/probe_delivery.py),
[original log](../../evidence/experiments/agentfield-2026-11-30/delivery/results.txt) and
[manifest](../../evidence/experiments/agentfield-2026-11-30/manifest.json) preserve exact local evidence. All seven
assertions passed. These observations refine existing owner decisions,
not new product dependencies, ADRs or release gates. The central
dossier now covers every original research topic at a bounded source
or isolated-experiment level. For the remaining external-server,
cross-process/cross-host provider and owner-specific qualification,
use a genuinely available disposable environment with pinned binaries
and synthetic identities. Do not extend this campaign with redundant
projections merely to increase the test count. New research requires
a material changed source, identified consumer or discriminating
end-to-end experiment.

[af7-pipe]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/nodelink/pipe.go#L19-L63
[af7-put]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/nodelink/pipe.go#L222-L272
[af7-ack]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/nodelink/pipe.go#L536-L554
[af7-relay]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/storage/relay.go#L35-L120
[af7-owners]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/storage/relay.go#L151-L216
[af7-pipe-test]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/nodelink/pipe_test.go#L491-L522
[af7-sdk]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/sdk/go/agent/relay.go#L38-L150
[af7-register]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/handlers/execute_prepare.go#L263-L305
[af7-start]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/services/webhook_dispatcher.go#L113-L153
[af7-scan]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/services/webhook_dispatcher.go#L154-L264
[af7-process]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/services/webhook_dispatcher.go#L277-L397
[af7-event]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/services/webhook_dispatcher.go#L472-L479
[af7-webhook-sql]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/storage/execution_webhooks.go#L134-L276
[af7-webhook-test]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/storage/execution_webhooks_test.go#L231-L360
[af7-classifier-test]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/services/webhook_dispatcher_test.go#L640-L659
[af7-memory]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/server/middleware/memory_authorizer.go#L153-L305

## AgentField released-server verification (2026-11-30)

This follow-up changes the earlier binary acquisition limitation:
the exact upstream release is now available and has been executed.
The 53 earlier isolated cases remain separate from three new
successful local HTTP experiment scripts covering five scenario
groups. This is real released control-plane execution, not merely
a source extract, but is not whole-product or multi-host E2E.

### Exact binary and environment

The [original Release workflow](https://github.com/Agent-Field/agentfield/actions/runs/46052907826)
on November 27 completed successfully. The retained dist-linux
artifact 15225780660 (30,903,195 bytes) was downloaded from GitHub
Actions. Its SHA-256 was verified as
`57696ba39481be2934758665598fee7642baaa331d8c850002ded7026564e9c7`.
The extracted Linux amd64 binary (43,094,480 bytes) has SHA-256
`7ae0613ec6ce30ee7b350952863da3d78c544e0db9157cff3d8cd764b7b4583f`,
matching the [published v0.1.147 release](https://github.com/Agent-Field/agentfield/releases/tag/v0.1.147)
metadata. The original build metadata records tag v0.1.147 and commit
`1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea`; the binary's version command and HTTP version route report
0.1.147, commit 1d83dbb9, build time 2026-11-27T18:56:25Z, and
the executable reports Go 1.26.11, linux/amd64. The workflow dispatch
head is the parent of the release-preparation commit, not the
artifact's source identity. The ZIP, its internal metadata, annotated
tag resolution and published binary digest were reconciled; this
does not assert independently signed release provenance.

Three Python 3.13.5 standard-library scripts start the verified
executable as an unprivileged user with a clean environment, private
temporary home, loopback listener and disposable file-backed SQLite.
The fixture supplies synthetic API/connector/approval credentials,
synthetic HTTP workers and a local receiver. Telemetry, DID execution
credentials, UI and background execution cleanup are disabled;
loopback webhook destinations are explicitly allowed for the fixture.
No real provider, production credential, third-party endpoint, or
customer data is used. Network namespace creation was unavailable,
so do not claim a kernel-isolated network or a production-security
qualification. Both intentional crash tests kill only the disposable
control plane; all child processes are cleaned up.

### AF-L01 — actual version routing and distinct admission (AF-R01/R02)

[L] Both versioned rows are registered through the node HTTP API.
The [weight API][af8-version-write] returns 200 for setting v1=0,
and a SQLite read confirms v1=0, v2=100. Four synchronous calls
with identical input through the [execute route][af8-execute-contract]
all reach the v1 synthetic worker; v2 receives zero calls.
All four calls return succeeded with distinct execution IDs;
none exposes the weighted-route response header. Re-registering v1
with a zero weight returns 201 and restores its stored weight to 100.
This directly confirms the inspected [lookup][af8-version-read] and
[dispatch selection][af8-routing] behavior for this release/profile.
It is not a general benchmark or a claim about every API variant.
Repeated execution is consistent with the documented lack of an
execute idempotency key, rather than a new undocumented defect.

Keep explicit eligibility distinct from weight, operator revision
distinct from worker registration, and immutable selected version
per Run. Verify actual routing and external acceptance, not merely
a successful setter response.

### AF-L02 — actual completion notification before completion (AF-R13)

[L] An asynchronous synthetic worker blocks on a fixture-controlled
gate. The execute API returns 202 with webhook_registered=true.
Before releasing the worker gate, the receiver obtains an event
with event=execution.failed and status=running. The status API
independently confirms the execution is running; the registration
becomes delivered. Releasing the worker produces succeeded, while
the receiver has only the earlier failure event. This is a real
observed false terminal notification in the tested local profile,
not just a projection of the [worker][af8-webhook] or
[SQL][af8-webhook-state] predicates.

Keep immutable terminal-event eligibility and delivery state separate.
Notification retries must not derive a terminal event from an
arbitrary current execution status.

### AF-L03 — actual controller death after delivery claim (AF-R13)

[L] A second synchronous execution succeeds. Its completion callback
reaches the local receiver, which deliberately holds the HTTP
response. SQLite confirms delivering with attempt_count=0. The
test kills the real control-plane process (exit -9) and releases
the synthetic receiver. A new process opens the same database,
passes readiness and reports the same release version. After startup
and a 6.5-second observation (one complete default five-second
poll interval), the execution is still succeeded, the registration
remains delivering with attempt_count=0, and the receiver count
remains one. No automatic recovery was observed in this window;
the test does not claim that no administrative recovery exists.
The remote receiver did observe the request, so its effect is not
proved absent by controller death.

Keep durable claim identity, expiry and matching finalization,
bounded retry, and receiver-side idempotency or explicit unknown
acceptance reconciliation. Do not blindly redeliver a possibly
accepted external effect.

### AF-L04 — actual two-round approval API (AF-R04/R11)

[L] The real asynchronous execution remains running behind a
synthetic worker gate. Request and resolve round 1; an immediate
repeat of the same direct answer returns already_processed.
Request round 2. A correctly signed fixture webhook naming round 1
returns HTTP 404. This is positive evidence of explicit webhook
round lookup. A retry of the direct answer by execution ID, carrying
the extra old request-ID field, returns processed and resolves
round 2. The current round status confirms approved. The direct
[request contract][af8-approval] does not declare an expected round
field, so this is execution-level semantics, not a demonstrated
authentication bypass. Before that second direct answer, the pending
round's status also includes the earlier answer feedback and response.
The worker completes normally when its gate is released.

Require the exact immutable question/round/Run/effect/authority
basis, atomic decision receipt and continuation intent, and
separate historical response from current pending response.
The earlier concurrent storage-projection findings still require
real concurrent handler/driver qualification; this sequential
HTTP test does not prove their timing or full provider continuation.

### AF-L05 — actual durable relay and receiver deduplication (AF-R12)

[L] The real control plane accepts two transcript entries for an
owned synthetic Run. Resending sequence 2 with different data
returns stored=0 and preserves the original data. A read scoped to
a different named owner returns 403. Acknowledging sequence 1
deletes one row; a resend in the same process returns stored=0.
After an intentional process kill and real restart against the same
database, the original owner can read retained sequence 2.
Resending the deleted sequence 1 now returns stored=1; reading
after zero yields 1 and 2. This confirms both actual retention and
named-owner separation, and the documented dependence on durable
subscriber deduplication after the in-memory watermark is lost.
See [relay implementation][af8-relay] and
[HTTP fallback][af8-relay-http]. It does not prove strong tenant
isolation, worker identity or multi-replica fencing.

Preserve owner-local observation feed, sequence/payload identity,
gap/retention semantics and receiver checkpoint. Reject conflicting
duplicates for authoritative events; a transcript retention policy
is not a terminal effect or custody receipt policy.

### Retained reproducible evidence and remaining boundaries

The [live evidence archive](../../evidence/experiments/agentfield-2026-11-30/live-server/live-evidence.zip) contains the
exact three executed Python scripts, their original structured
JSONL outputs, the inner file manifest, and original release
metadata/artifact descriptors. Its Git blob is
`d604b093ff0f83b1a8852f30aee8363a0c2b6169`, SHA-256 `69b7ebbe68695cc71d1f16e97d5a2168995a9ba65781128e3051c132418f1ddc`,
12,051 bytes. The release executable itself is not vendored.
Full verbose server logs were captured locally but are not included
in the compact evidence archive. The central
[manifest](../../evidence/experiments/agentfield-2026-11-30/manifest.json) distinguishes the historical 53 isolated
cases from these five real-server scenario groups.

All three scripts exited successfully and all specified observations
and controls were satisfied. This is not a declaration that the
observed negative behavior is correct. Previously unresolved actual
routing, direct approval round identity, webhook eligibility and
single-controller delivery/relay crash behavior now have executable
release evidence. True multi-controller PostgreSQL/cross-host behavior,
provider-native approval continuation, signed-receipt interoperability,
and live shared-tenant access remain unqualified; no external provider
run or customer system is required by this research. Existing owner
contracts and qualification plans are the route for future product
work. No product dependency, new ADR, deployment gate, or production
implementation is admitted by this record.

[af8-version-read]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/storage/local.go#L4424-L4463
[af8-version-write]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/handlers/connector/handlers.go#L447-L490
[af8-routing]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/handlers/execute_prepare.go#L89-L108
[af8-execute-contract]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/docs/api/EXECUTE.md
[af8-approval]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/handlers/execution_approval_response.go
[af8-webhook]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/services/webhook_dispatcher.go
[af8-webhook-state]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/storage/execution_webhooks.go
[af8-relay]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/nodelink/pipe.go
[af8-relay-http]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/handlers/relay.go

### AF-L06 — actual nested replay and occurrence identity

[L] The same verified release was executed again in a fresh disposable
SQLite profile using two synthetic HTTP workers. The root invokes the
same child target twice with equal input and forwards the real Run,
parent and replay headers. The child returns a counted ordinal.

| Actual execution | Root worker calls, cumulative | Child worker calls, cumulative | Result |
| --- | ---: | ---: | --- |
| Original synchronous root | 1 | 2 | [1, 2] |
| Workflow restart, all-succeeded | 2 | 2 | [1, 1] |
| Workflow restart, none | 3 | 4 | [3, 4] |

Both restart requests were accepted (202) and their successor
executions actually succeeded. The all-succeeded successor has two
distinct child execution IDs. Both status_reason values independently
name the first original child as replayed_from_execution. The
no-reuse control dispatches both child calls. This confirms the
documented [restart semantics](https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/docs/api/EXECUTION_RESTART.md)
and the [source matcher](https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/handlers/execute_prepare.go#L400-L491):
the root reruns and equal-input calls reuse the first matching
recorded result. It is a documented reuse tradeoff, not an allegation
that a documented once-only execution guarantee was violated.
Neither model cost nor real external effect safety was measured.

For our owner contracts, distinguish one operation's receipt replay,
workflow history replay, and opt-in cross-Run pure-result reuse.
Even a pure result can depend on occurrence or context. Bind exact
identity, version, authority and relevant input/dependency fingerprints.
A new intended effect cannot be deduplicated just because input is
equal. Use existing Temporal and Runtime reconciliation; no new
workflow engine or global cache.

The [replay evidence archive](../../evidence/experiments/agentfield-2026-11-30/live-server/live-replay-evidence.zip) contains the
exact fourth executed script, original JSONL output and its manifest,
and uses the launcher in the preceding archive. Git blob
`5bf506e51fffea37f33c43106fb50c80de25aeba`, SHA-256
`29db63aac8e1bdd721232c6974e9bddd78e7cf76dde21550fd926528c79f294d`, 3,611 bytes. The fourth script exited successfully.
The updated manifest retains 53 isolated cases plus six distinct
real released-server scenario groups. No provider, multi-host or
production qualification is implied.

### AF-L07 — actual Memory scope and caller identity boundaries

[L] The verified v0.1.147 Linux binary was independently retrieved
from the original Release workflow artifact and its published binary
digest matched. A new standard-library Python fixture ran two
disposable control planes sequentially, on loopback with private
local storage and synthetic credentials. Both profiles explicitly
enable DID services, Memory authorization and the default-deny
configuration. DID request authentication is disabled in the first
profile and enabled in the second. Both use unsigned API-key
requests, not independently authenticated DID principals. Startup
log assertions verify that the actual Memory middleware is installed;
a configuration value alone is not evidence of enforcement.

| Observation (both profiles) | Actual HTTP result |
| --- | --- |
| Missing API key | 401 |
| Scoped request without caller identity | 403 |
| Agent B reads A's known session/workflow selector | 200, original fixture value |
| Agent B reads explicit scoped event history | 200, original fixture event |
| Different selector | 404 |
| Agent B requests wildcard event history without participation | 200, empty |
| Registered actor A reads/writes its own scope | 200 |
| Registered actor B reads A's actor scope using B's asserted identity | 403 |
| Shared-key caller asserts matching actor identity | 200 |

These are 32 successful HTTP status assertions across the two
profiles, with additional response-content and middleware controls.
The fixture uses two synthetic agent identities, not two tenants
with separately issued credentials. An enabled DID authentication
option does not mean that every request must be DID-signed:
[route installation][af9-routes] explicitly reports unsigned
fallback, and [identity resolution][af9-identity] distinguishes
verified DID from client assertions. [Scope authorization][af9-scope]
checks foreign registered actor identifiers, but session/workflow
selectors use shared semantics. [History handling][af9-history]
distinguishes explicit selectors from wildcard participation.
This is evidence of the intended shared trust model's boundary,
not a claim of an authentication bypass against a strict
verified-DID deployment or of access to real tenant data.

For our Platform, Orchestrator and Runtime owners, the important
distinction is authenticated principal versus asserted resource
selector. Treat a session or Run ID as a locator, not an access
grant. Bind tenant, principal, resource and operation to the
current verified authority at read/write/history/vector/stream
boundaries. Preserve useful wildcard filtering, but do not treat
it as proof that direct reads are isolated. Revalidate access
on revocation and stream continuation. Use existing Identity,
Authority Provider and owner-local Memory/Agent Context
contracts; no second IAM, shared database or new global cache.

The [Memory evidence archive](../../evidence/experiments/agentfield-2026-11-30/live-server/live-memory-evidence.zip)
retains the exact fifth executed script, original JSONL output
and manifest. Git blob `3bea0da7be0c3be4e22fa7411cb5302b47a7d5ea`, SHA-256
`24805c18a5bad0336593cd724c602f15f6feae0eb867de16428a31daeb446b72`, 4,831 bytes.
The script exited zero and all 32 status assertions passed.
The 53 isolated cases remain separate from seven released-server
scenario groups. Still unqualified: signed DID request and
revocation behavior, live vector/SSE authorization, separately
credentialed tenants, multi-controller PostgreSQL and provider-native
continuation. No production qualification or new product gate
is implied.

[af9-routes]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/server/routes_memory.go
[af9-identity]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/server/middleware/memory_permission.go
[af9-scope]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/server/middleware/memory_authorizer.go
[af9-history]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/handlers/memory_events.go

### AF-L08 — actual signed DID request and Memory scope boundaries

[L] AF-L07's signed-request gap was investigated using the same
digest-verified v0.1.147 Linux release. A disposable loopback
SQLite control plane had DID request authentication and default
deny enabled; startup logs verified middleware installation.
Two synthetic nodes were registered and their separate Ed25519
did:key identities issued through the normal local fixture API.
All requests used the shared synthetic API key. Execution VC
generation was disabled, not DID request verification.

| Signed request or control | Actual HTTP result |
| --- | --- |
| Registered A writes and reads its actor scope | 200, original value |
| Exact signed request repeated in the same process | 401, replay_detected |
| Signed B asserts A's identity and actor selector | 403, scope_ownership_denied |
| Signed B reads its own absent actor value | 404 |
| Body modified after signing | 401, invalid_signature |
| Expired signature timestamp | 401, timestamp_expired |
| Claimed DID without signature | 401, did_auth_required |
| Signed A writes session; separately signed B reads it | 200, original session value |

All 14 HTTP assertions (including four registration and issuance
checks) passed, with response-content and startup-log controls.
The verified-DID precedence and signature rejection are positive
security controls. Shared session semantics persist even with
separately signed agent identities; identity authenticity alone
does not prove resource authorization. This is not a separately
credentialed tenant-isolation test or a claimed signature bypass.

The pinned [DID middleware][af10-auth] and [identity resolver][af9-identity]
explain these boundaries. The signature payload covers timestamp,
nonce and body hash; binding the method, path and resource selectors
is not established by that payload alone. The replay check was
verified within one running process only. The [DID service][af10-did]
distinguishes did:key verification from did:web resolution.
Method/path/selector substitution, replay across process restarts,
did:web revocation and provider/native execution receipt
interoperability were not tested. Treat these as open qualification
questions, not proven vulnerabilities.

For owner contracts, preserve verified principal precedence and
positive signature controls while independently requiring explicit
tenant/resource/operation authorization, including shared scopes.
Bind signed request authority to its intended action and resource;
use the existing Authority Provider and owner-local authorization
contracts, not a parallel IAM or signing subsystem.

The [signed-DID evidence archive](../../evidence/experiments/agentfield-2026-11-30/live-server/live-did-evidence.zip)
contains the exact sixth executed script, its original JSONL
and manifest. No issued private keys or credentials from a real
deployment are retained. Git blob `054f7683671de6db2057dfb9ee04f2ee7b4f9f56`, SHA-256
`1bbfde7d70c1158f1d469be490ce2e48b205c1b68eff4e67e1c96213f24dbab6`, 4,882 bytes.
The manifest now identifies 53 isolated cases and eight distinct
released-server scenario groups. Production, multi-host,
PostgreSQL, separately credentialed tenants, vector/SSE and
provider-native continuation remain unqualified.

[af10-auth]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/server/middleware/did_auth.go
[af10-did]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/services/did_web_service.go

### AF-L09 — live-worker replacement and terminal-state divergence

[L] A new local fixture executes the same verified v0.1.147 binary
against disposable SQLite with one asynchronous worker. Two
synthetic loopback HTTP workers use the same node ID and version,
but distinct instance IDs. The old worker holds its response.
The controller accepts the first execution (202), and the status
endpoint confirms it is running against the old instance. The
replacement registers while the old worker is still alive.
With a two-second drain grace and orphan reaping enabled,
the original execution becomes failed with the orphan reason.

Releasing the old worker's response then changes the original
execution status to succeeded while retaining the orphan status
reason. The workflow-state transition is explicitly rejected by
the server's own validator. A read-only SQLite query against the
same database verifies the discrepancy:

| Persisted record for the same execution ID | Status |
| --- | --- |
| executions | succeeded |
| workflow_executions | failed |

The first attempted safety assertion (terminal failure remains
terminal) failed; its counterexample and diagnostic are retained.
The subsequent observation was reproduced, including actual
persisted row readback. A new execution reached the replacement
worker and succeeded against its own instance ID. Neither worker
was killed in this scenario. This is a confirmed terminal-state
consistency defect in the tested release/profile, not merely the
documented one-replica deployment tradeoff.

The [late completion path][af11-completion] updates the execution
record separately from the [workflow final-state path][af11-final].
Its guard covers cancellation and waiting but not the observed
orphan failure. The workflow transition error is logged rather
than propagated. The [replacement code][af11-replace] uses a
different instance ID as a trigger for deferred orphan reaping.
Physical process death cannot be inferred from a new registration.

For our owners, use boot-specific identity, custody, generation
and operation/effect fencing at the receiving state transition.
Keep authoritative terminal transitions monotonic and make
projections reconstructible from the committed decision. Record
late or uncertain observations without rewriting terminal authority.
Test delayed completion after replacement or timeout, including
the resulting projection, receipt and notification. Reuse the
existing Runtime and Orchestrator ownership model rather than
introducing a new scheduler or global state owner.

### AF-L10 — controller crash during deferred orphan reap

[L] In a fresh profile, old work is held by the synthetic worker,
and the replacement registers with a different instance ID.
The four-second deferred orphan-reap timer is armed, then the
controller is killed (exit -9) before the grace expires. A new
controller starts on the same SQLite database. After readiness
and another 4.6 seconds, the original execution is still running;
a fresh execution on the replacement succeeds. Both worker
endpoints remain available. Automatic handoff and execution
cleanup are disabled to isolate the documented timer behavior.
The experiment therefore confirms that the deferred transition
does not survive process death in this profile; it does not
measure later stale cleanup or enabled automatic handoff.

The upstream [deployment guide][af11-k8s] explicitly describes
the in-memory timer and the later stale sweep. This is a
documented durability limitation, not an undisclosed guarantee.
Persist recovery intent, deadline and fenced generation; a
worker boot or controller process is not the authority for
accepted work. Preserve existing durable workflow and custody
owners.

### AF-L11 — accepted queue after hard controller crash

[L] A fresh profile with one asynchronous worker holds the
first dispatched request. A second execute request is accepted
(202); its status is queued and the synthetic worker has received
only one call. The controller is killed (exit -9) and restarted
on the same database. The worker gate is released. After two
seconds the first execution remains running, the second remains
queued, and the worker call count is unchanged. A third, fresh
execution succeeds and increments the call count, while the
previous accepted queue entry remains queued. This is an actual
loss of dispatch progress despite persisted admission/status,
not a missing execution row. It is bounded observation with
automatic handoff and stale cleanup disabled, not proof that
all administrative or eventual recovery paths are absent.

The [worker pool][af11-pool] is process-local. Graceful shutdown
and bounded admission are useful controls, but hard process
death is a different boundary. The [restart contract][af11-restart]
documents best-effort handoff, not a durable queue. Preserve
transactional admission and durable dispatch/reconciliation,
distinguish accepted-but-not-dispatched from possibly accepted
external effects, and test process death at each boundary.
Reuse PostgreSQL, NATS JetStream, Temporal and Runtime
reconciliation at their existing ownership boundaries.

The [recovery evidence archive](../../evidence/experiments/agentfield-2026-11-30/live-server/live-recovery-evidence.zip)
contains the exact executed fixture, three original successful
observation logs, the initial failed safety assertion and its
diagnostic, and a per-file hash manifest. Git blob
`02610a671c6558dc37aad01dfac9dd42554f3995`, SHA-256
`4ecd38fee425d4a61560abc25bbc3aa1f37d8178e27c8bba734740c22f6d688b`, 8,981 bytes. All three
final scenario commands exited zero; a passed counterexample
assertion is not a passed product-safety qualification. The
shared dossier now has 53 isolated cases and 11 released-server
scenario groups. All experiments used synthetic loopback
workers, unprivileged controllers and private temporary
databases. Multi-controller PostgreSQL, enabled automatic
handoff after an interrupted root, real provider effects and
native approval continuation remain unqualified. No production
dependency, ADR change or new release gate is admitted.

[af11-completion]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/handlers/execute_lifecycle.go#L297-L374
[af11-final]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/handlers/execute_helpers.go#L491-L525
[af11-replace]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/handlers/nodes_register.go#L576-L668
[af11-k8s]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/docs/deploying-on-kubernetes.md#L64-L75
[af11-pool]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/handlers/execute_helpers.go#L1048-L1084
[af11-restart]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/docs/api/EXECUTION_RESTART.md#limitations

### AF-L12 — automatic handoff before old worker completion

[L] The enabled automatic handoff was tested on the same pinned
release in two fresh local SQLite profiles, each with two
asynchronous workers, a two-second drain grace, a one-second
handoff delay and a one-attempt automatic bound. Execution
cleanup remains disabled. The old and replacement synthetic
HTTP endpoints have distinct instance IDs and remain live.

In the late-completion profile, the old worker holds its
response. After the replacement registers, the source is
marked failed. With no manual restart request, the source
acquires a forward pointer to a new execution and Run, and
the replacement returns a successful result while the old
request is still held. The original worker then completes.
The source status becomes succeeded, retains the orphan
reason and retains its forward restart pointer. A read-only
SQLite query confirms:

| Execution | Execution status | Workflow execution status |
| --- | --- | --- |
| Source | succeeded | failed |
| Automatic successor | succeeded | succeeded |

Each worker actually received one invocation. This confirms
that the enabled handoff can execute a successor before the
departing worker settles, and that AF-L09's terminal-state
divergence also occurs in the automatic recovery path.
The original and successor have distinct execution and Run
identities. The fixture did not perform real external side
effects or measure model charges, so duplicate external
effects remain a risk, not an observed occurrence.

The early-completion control releases the original worker
immediately after replacement registration. The source
succeeds before the drain deadline, and after another 3.5
seconds it has no restart pointer and the replacement has
received zero calls. This is useful positive evidence:
the recovery path does not restart all completed work.

The [automatic handoff implementation][af12-handoff] has
an in-process claim and re-reads the source at the firing
time; the [restart contract][af11-restart] explicitly calls
handoff best-effort and documents its single-controller
assumption. Preserve the fresh eligibility check but make
the claim durable, generation-bound and atomic with the
successor or reconciliation intent. Do not infer lost
external effects from an orphan marker. Use existing Run
authority and Runtime custody/effect receipts and test
late completion after successor admission; a separate
workflow engine is not needed.

The [handoff evidence archive](../../evidence/experiments/agentfield-2026-11-30/live-server/live-handoff-evidence.zip)
retains the exact script and both original JSONL logs; the
manifest binds its launcher to the preceding recovery archive.
Git blob `0b4bd7fc7f4e8fc0ecebfbbf7d77438c1cf16a0e`, SHA-256
`46a849475692bdc8c843568ee4607e2c96571fa3dae71a56b03669a667a78a78`, 4,101 bytes.
Both commands exited zero. These are observation and control
assertions, not a qualification of the upstream recovery
guarantees or of our products. The dossier now has 53
isolated cases and 12 released-server scenario groups.
The shared PostgreSQL/multiple-controller behavior and real
provider effects remain separately qualified only by future
successful experiments. No production change is admitted.

[af12-handoff]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/handlers/execute_resume_interrupted.go

### AF-L13 — shared PostgreSQL and per-controller admission

[L] The released binary was executed on a GitHub-hosted
Ubuntu runner in a disposable, branch-only experiment.
[Exact source][af13-source], [successful job][af13-job],
PostgreSQL 16.16 and pgvector package 0.6.0-1 are retained.
The binary digest matched the published v0.1.147 digest.
Two independent control-plane processes used distinct HTTP
ports and private homes, and one shared, temporary PostgreSQL
database. Each controller was configured with a per-agent
limit of one and two asynchronous workers. Both serve the
same registered synthetic loopback worker and instance ID.
No production credential, customer data or real provider
was used. This is a two-process, same-host experiment, not
multi-host deployment or network-partition qualification.

| Actual observation | Result |
| --- | --- |
| Controller A admits first held invocation | HTTP 202 |
| B reads A's persisted running execution | running |
| A attempts another invocation while its slot is held | HTTP 429 |
| B admits a second invocation to the same agent | HTTP 202 |
| A reads B's persisted running execution | running |
| Simultaneous calls at the shared worker | 2 |
| B attempts another invocation while its slot is held | HTTP 429 |
| Both complete; opposite controllers read terminal state | succeeded |
| A admits another invocation after its slot is released | succeeded |

The [limiter implementation][af13-limit] uses a process
singleton and in-memory counters. The positive local limit
and slot release controls work, but the shared database
does not coordinate those reservations. Two configured
limits of one therefore permit two concurrent invocations.
This confirms the source-level concurrency observation
under actual PostgreSQL rather than only an isolated
algorithm probe. The local capacity knob must not be
treated as a fleet-wide budget. The experiment does not
measure throughput or demonstrate every multi-controller
behavior, and the two controllers may intentionally have
independent limits.

For our owners, preserve shared, fenced admission at the
authoritative capacity owner, including descendant budgets,
fairness, expiration and recovery. Separate local throttles
from globally reserved capacity; never multiply a global
limit by replica count. Use existing Orchestrator and Runtime
contracts rather than adding a parallel scheduler or
coordination service. Cross-controller restart claims,
network partitions and provider-side effects still require
separately discriminating qualification.

The retained [probe](../../evidence/experiments/agentfield-2026-11-30/pg/probe_pg.py),
[inactive workflow source](../../evidence/experiments/agentfield-2026-11-30/pg/workflow.yml.txt),
[original result lines](../../evidence/experiments/agentfield-2026-11-30/pg/results.txt)
and [failed setup diagnostics](../../evidence/experiments/agentfield-2026-11-30/pg/setup-attempts.txt)
preserve the exact source and observed results.
The first three hosted attempts failed before the experiment
could complete: PostgreSQL startup, absent vector extension,
and SQL-ASCII rather than UTF-8 initialization. They were
corrected only in the disposable research workflow and are
not relabelled as successful. The fourth hosted run passed
every job step. The [manifest](../../evidence/experiments/agentfield-2026-11-30/manifest.json)
binds the new files by exact Git blob. The workflow is
retained as inert text on main, not an active CI change.
The shared dossier now has 53 isolated cases and 13 released
server scenario groups. No product qualification, adopted
decision, production dependency or release gate follows.

[af13-source]: https://github.com/agent-teams-ai/engineering-research/tree/fe5a250ffc2216921c7e93eaa60b84297ed103d6
[af13-job]: https://github.com/agent-teams-ai/engineering-research/actions/runs/46506149540/job/142156805577
[af13-limit]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/handlers/agent_concurrency.go

### AF-L14 — concurrent automatic handoff on shared PostgreSQL

[L] The same released v0.1.147 binary and shared PostgreSQL
16.16 profile were tested in a fresh disposable database.
The [exact fixture][af14-source] starts a seed controller with
automatic handoff disabled, accepts and holds a synthetic
invocation, registers a replacement and observes the source
become orphan-failed. It kills the seed controller before
releasing the original worker. Two new controllers start
with automatic handoff enabled, eight-second startup delay
and a one-attempt bound. A test transaction locks the source
execution row with SELECT FOR UPDATE before either sweep
fires. This is an intentional timing barrier: it changes no
row contents and delays the forward-pointer write, not the
source eligibility read. It is not evidence about the
frequency of uninstrumented races.

Both controllers dispatched a replacement invocation before
the source acquired a forward pointer. After committing the
test transaction and releasing the replacement worker, the
[successful job][af14-job] records two distinct execution and
Run IDs; a direct PostgreSQL read confirms both succeeded.
Both lineage records have kind resume, the same source
execution ID and resume_attempt 1. The source API exposes
only one successor pointer. The worker received exactly two
replacement invocations and one original invocation.

The initial [failed experiment][af14-initial] already reached
both dispatches and both controller handoff logs, but the
fixture's readback attempted to cast bytea metadata directly
to JSONB. The corrected fixture decodes UTF-8 before parsing
JSON and reruns the capacity and handoff experiments in the
same successful job. The failed attempt is not counted as a
passing persisted-state verification.

The [upstream restart limitations][af11-restart] explicitly
describe the multi-controller race. The inspected
[handoff path][af12-handoff] uses process-local claims;
the [restart implementation][af14-restart] submits to the
queue before persisting forward pointers. The
[storage update][af14-store] does not compare-and-set the
source's previous restart pointer. The result confirms that
documented limitation under actual shared PostgreSQL. It
does not claim a violated distributed exactly-once contract
or measure real provider-side effects.

For our existing Run, custody and effect owners, reserve a
durable, generation-bound successor or reconciliation intent
before dispatch; enforce the unique claim across controllers.
Test simultaneous recovery with delayed persistence and
verify both lineage directions and worker invocation count.
Unknown effect acceptance still requires reconciliation,
not a second unconditional operation. Keep local throttles
separate from shared capacity reservation (AF-L13). No
additional scheduler, identity service or dependency follows.

The [race fixture](../../evidence/experiments/agentfield-2026-11-30/pg/probe_pg_race.py),
[inactive workflow](../../evidence/experiments/agentfield-2026-11-30/pg/race-workflow.yml.txt),
[successful result lines](../../evidence/experiments/agentfield-2026-11-30/pg/race-results.txt)
and [initial diagnostics](../../evidence/experiments/agentfield-2026-11-30/pg/race-initial-attempt.txt)
are retained as exact Git blobs. The central dossier now
contains 53 isolated cases and 14 released-server scenario
groups. The tested two-controller, same-host PostgreSQL
profiles resolve the earlier capacity and concurrent
handoff questions; network partitions, independent tenants,
native approval continuation and real provider-side effects
remain distinct qualification boundaries.

[af14-source]: https://github.com/agent-teams-ai/engineering-research/tree/654792f6a78632c1b94335cfbe552fc36098529c
[af14-job]: https://github.com/agent-teams-ai/engineering-research/actions/runs/46507514799/job/142161651423
[af14-initial]: https://github.com/agent-teams-ai/engineering-research/actions/runs/46507286366/job/142160842397
[af14-restart]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/handlers/execute_restart.go#L179-L282
[af14-store]: https://github.com/Agent-Field/agentfield/blob/1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea/control-plane/internal/storage/execution_records.go#L1623-L1650
