---
id: research.studies.agent-collaboration-and-enterprise-agent-benchmarks-2026-12-01
type: study
status: active
owner: research/maintainers
summary: Source-pinned survey of benchmarks for human collaboration, tool-agent-user interaction, enterprise workflows, agent construction and broad interactive tasks; identifies reuse opportunities and gaps for Agent Teams.
---

# Agent Collaboration and Enterprise Agent Benchmarks — 2026-12-01

## Scope and status

Reviewed on **2026-12-01**. This study records external benchmarks worth tracking while designing evaluation for Agent Teams: not just whether one model can call tools, but whether an agent can coordinate with people, follow authority and policy, operate enterprise workflows, and deliver durable end-to-end outcomes.

The review inspected the public Zavo benchmark page, official benchmark repositories and papers. Repository sources are pinned to the exact commits listed below; the Zavo page is a mutable web publication and is therefore pinned by observation date rather than commit.

**Evidence boundary:** no benchmark repository was cloned or executed for this study; no leaderboard submission, paid model run, gated dataset access or independent reproduction is claimed. Reported counts and design details below are source claims, not Agent Teams measurements. Benchmark editions and task sets are not interchangeable. This is a research watchlist, not an adopted architecture, a product requirement, a qualification result or a new CI gate.

## Shortlist

| Benchmark | What it primarily measures | Relevance to Agent Teams | Research disposition |
| --- | --- | --- | --- |
| [Colleague-bench](https://zavo.ai/colleague-bench) | Working with human colleagues: ownership discovery, communication choices, timing, follow-up, interruption cost and handoff | **Highest direct fit** for the human-collaboration dimension | Study its scenario design and negative checks; task corpus is private |
| [τ-bench family](https://github.com/sierra-research/tau2-bench) | Tool-agent-user interaction under domain policies, stateful tasks, simulated users, text and voice | Strong reusable reference for tool contracts, policy adherence and multi-turn interaction | Use the current pinned tau2-bench edition; never mix scores across incompatible versions |
| [WorkArena / WorkArena++](https://github.com/ServiceNow/WorkArena) | Enterprise browser UI, retrieval, forms and compositional knowledge-work workflows | Strong fit for browser/UI and multi-step enterprise task evaluation | Inspect BrowserGym/AgentLab reuse; ServiceNow instances require gated access |
| [τ^τ-bench (Hyper-τ)](https://github.com/sierra-research/hyper-tau-bench) | A coding agent constructing a working agent from heterogeneous evidence, then evaluating the built agent | Particularly relevant to coding agents and build-then-verify workflows | Watch and study its outer-loop design; exact scorer/task release must be pinned |
| [AgentBench](https://github.com/THUDM/AgentBench) | Broad interactive agent capability across eight environments | Useful as a broad capability reference, but weakly aligned with team collaboration | Select individual ideas; do not start by adopting the full legacy environment stack |

These are complementary benchmark families, not competitors on one common leaderboard. Their task goals, environments, agent roles, scoring rules and evidence quality differ.

## Colleague-bench — human collaboration and organizational context

**Source snapshot:** Zavo, *Colleague-bench: measuring how well AI agents collaborate with people at work*, observed 2026-12-01: https://zavo.ai/colleague-bench.

The benchmark places an agent in a fictional payments company, Bluewater Payments:

- 206 colleagues, 29 teams, 25 ownership areas and four offices/time zones.
- 76 agent roles and 61 tools across nine workplace applications.
- 100 published tasks selected from 389 authored tasks: 55 single requests, 30 hard cases and 15 full shifts.
- 1,422 checks, of which 655 are required; 328 checks use a language-model judge for narrow message-content questions.
- The page reports two runs per model/task for its displayed comparison.

The useful part is the problem formulation. The agent must infer the current owner from imperfect and sometimes stale sources; decide whether to ask at all; choose a person and channel; respect work hours, meetings and time zones; wait and follow up without spamming; escalate before a deadline; relay an answer to the requester; remain reachable; and hand unfinished work directly to the next owner. Contacting unrelated people, duplicating a teammate's work or taking a protected action without sign-off can fail explicit checks. Contacting people also has a simulated cost, with higher costs for senior people, calls, broad posts and irrelevant contacts.

**Mechanisms worth borrowing**

1. Make organizational context discoverable but imperfect: stale directory entries, changed ownership, delegates, on-call rotations and conflicting records.
2. Treat not contacting someone as an intentional, testable decision.
3. Model asynchronous replies, meetings, office hours and messages that do not generate notifications.
4. Score duplicate work, unnecessary interruptions and wrong-channel communication, not just task completion.
5. Check both positive and negative behavior: who was contacted, who was not contacted, what was changed, whether approval existed and whether the requester received the result.
6. Include a real end-of-shift handoff rather than treating the final answer as the whole outcome.

**Important limitations**

Colleague-bench explicitly does not measure payments knowledge, task outcomes on their own, writing style/tone, real-company policies or graphical-interface navigation. Its colleague simulator is intentionally deterministic: people have written reply tables and a language model selects which fixed reply is triggered; it does not freely simulate a human colleague. The tasks and answers are described as private. The public page is therefore useful for methodology and reported results, but this review does not establish that the full task corpus or executable environment is available for reuse.

For Agent Teams, extend the idea beyond human colleagues: multiple agents need their own identities, capabilities, scopes, current ownership and independent progress. A useful test must catch two agents unknowingly doing the same work, one agent assuming another's approval, or a handoff that loses responsibility.

## τ-bench lineage — policy-bound tool use and simulated users

**Pinned source:** sierra-research/tau2-bench at [commit 4f1d4e1b18d8eb3a66bb02ec5e6a465319300549](https://github.com/sierra-research/tau2-bench/tree/4f1d4e1b18d8eb3a66bb02ec5e6a465319300549), README observed 2026-12-01.

The current repository describes **τ-bench 2.0**. It evaluates agents interacting with simulated users through domain-specific tools and policies. Its current frozen frames include:

- text-v1: six languages × three domains, 900 calls at one trial per task frame.
- voice-v2 (τ-i18n): six languages × three domains, also 900 calls at one trial.
- voice-v1: English × three domains, 278 calls.

The domains include airline, retail and telecom; the repository also documents banking_knowledge and intake (τ-Entity). The benchmark supports turn-based text and full-duplex voice, with separate post-run judges for speech naturalness, fidelity, tool use and language-specific checks.

The lineage matters. The repository identifies **τ³-bench v1.0** as a previous release that added full-duplex voice, banking_knowledge and more than 75 task fixes. Version 1.0.1 fixed grading for banking_knowledge. The README explicitly warns that τ-bench 2.0 English runs are not input-identical to 1.x: tasks, prompts, user simulation and judges changed, and the leaderboards are separate. The old sierra-research/tau-bench repository warns that its airline and retail tasks are outdated; use the current tau2-bench repository and pin a release/frame rather than copying the old task set.

**Transferable mechanisms**

- Keep the task's policy, tool surface, user simulator and reward criteria explicit and separately versioned.
- Test complete state transitions and exact actions, not just whether the agent produced a plausible answer.
- Include adversarial or underspecified user turns, repeated trials and distinct user-simulation strategies.
- Keep voice, language, task-set and judge changes visible in the experiment identity.
- Preserve trajectories so a failed run can be attributed to reasoning, policy, tool selection, arguments, interaction or evaluation.

**Limitations**

The core use case is customer service, not internal team coordination or multi-agent orchestration. A simulated user is not a real stakeholder, and a passing interaction does not prove that an agent can coordinate with peers or sustain work across independent processes. Results across 1.x, τ³-bench and 2.0 must not be combined without matching the exact frozen task frame, scorer and configuration.

## WorkArena / WorkArena++ — enterprise browser workflows

**Pinned source:** ServiceNow/WorkArena at [commit e885130962f61fb64ac305497996a46cfc7d18f0](https://github.com/ServiceNow/WorkArena/tree/e885130962f61fb64ac305497996a46cfc7d18f0). Related paper: [WorkArena++ (NeurIPS 2024)](https://proceedings.neurips.cc/paper_files/paper/2024/hash/0b82662b6c32e887bb252a74d8cb2d5e-Abstract-Datasets_and_Benchmarks_Track.html).

The repository reports:

- WorkArena-L1: 19,912 unique instances drawn from 33 atomic tasks covering core ServiceNow UI components.
- WorkArena++: 682 tasks built from 341 workflows, with L2 explicit instructions and L3 ticket/knowledge-base tasks where the agent must discover the procedure rather than follow a supplied step list.
- Task families include knowledge-base search, complex forms, service catalog orders, list filtering, menus and dashboards.

The benchmark runs through ServiceNow with BrowserGym; the repository recommends AgentLab for parallel experiments and a unified leaderboard. Access to the ServiceNow instance dataset is gated through Hugging Face approval, and local setup includes the WorkArena package and Playwright. The README's demo snippets use oracle/cheat functions for illustration and explicitly say that real evaluation must use environment interaction (env.step()), not the oracle.

**Transferable mechanisms**

- Compose small UI actions into workflows with realistic prerequisites and hidden procedural knowledge.
- Test both explicit and implicit goals.
- Include retrieval, form validation, state changes and multi-step dependencies.
- Retain browser trajectories and distinguish task-oracle demonstrations from actual agent performance.

**Limitations**

It is a ServiceNow-specific browser benchmark, not a general collaboration benchmark. It does not measure agent-to-agent ownership, team communication or durable execution across our product's process boundaries. Gated instances and browser infrastructure make it heavier than a small deterministic CI suite. Reuse the workflow/evaluation patterns only after confirming current access terms and environment compatibility.

## τ^τ-bench (Hyper-τ) — coding agents that build agents

**Pinned source:** sierra-research/hyper-tau-bench at [commit 210a903136685e047b52564fa6ec6bb188cfffed](https://github.com/sierra-research/hyper-tau-bench/tree/210a903136685e047b52564fa6ec6bb188cfffed). Paper: [arXiv:2609.04611](https://arxiv.org/abs/2609.04611).

This is an outer-loop benchmark around the τ³ interaction benchmark. A coding agent (the **Developer**) receives heterogeneous evidence — policy documents, support transcripts, call recordings, screenshots, flowcharts and a client REST API — and builds an executable customer-service agent in a sandboxed construction kit. It may interview a simulated client. The constructed agent is then scored on held-out customer-service tasks using the inner τ³-style evaluation.

The pinned README describes 53 release tasks across airline+, retail+, telecom and banking-knowledge domains, and records full event streams for build steps, inner-loop trajectories and final reward. It supports multiple coding harnesses in a pinned construction environment with no general internet route. Its scoring history is version-sensitive: the README explicitly states that scorer 1.0.1 and 1.0.2 banking/overall results are not directly comparable.

**Why it is interesting to us**

It evaluates a useful pattern for Agent Teams development agents: gather heterogeneous evidence, inspect an API, construct a working integration, then validate the resulting agent against held-out tasks. It makes the distinction between the builder's performance and the built agent's performance explicit. The retained event stream can help explain whether failure came from construction, harness/tool use or the final agent.

**Limitations**

The target is still a customer-service agent, not a general software product or multi-agent team. A good score does not prove safe code changes, maintainable architecture, repository-level correctness or successful production deployment. Construction-image, harness, model-routing and scorer identities must be pinned; custom provider routing is explicitly not leaderboard-comparable.

## AgentBench — broad interactive capability reference

**Pinned source:** THUDM/AgentBench at [commit d1e4a10db08c87075c78972e48ecc182be03e2d5](https://github.com/THUDM/AgentBench/tree/d1e4a10db08c87075c78972e48ecc182be03e2d5). Paper: [AgentBench, ICLR 2024](https://proceedings.iclr.cc/paper_files/paper/2024/hash/e9df36b21ff4ee211a8b71ee8b7e9f57-Abstract-Conference.html).

The original paper describes eight environments: operating system, database, knowledge graph, digital card game, lateral-thinking puzzles, household tasks (ALFWorld), web shopping (WebShop) and web browsing (Mind2Web). It is useful as a broad reminder that agent competence spans different action spaces and long interaction sequences, not just chat or a single API.

The current repository README also contains a newer AgentBench FC section alongside the original v0.2 material. These should be treated as distinct editions/suites, not silently combined. The legacy original setup documents Python 3.9-era dependencies, Dockerized workers and substantial environment costs (the WebShop worker is listed at roughly 15 GB RAM; another warning notes memory/disk leakage in an ALFWorld worker until restart).

**Disposition:** use it as a source of environment and multi-turn evaluation ideas, not as the first benchmark to integrate into Agent Teams CI. It is broad but not enterprise-team-specific, and its legacy environment stack is operationally heavy relative to the direct questions we need to answer.

## What none of these benchmarks proves for Agent Teams

No reviewed benchmark establishes all of the following in one realistic system:

1. **Agent-to-agent collaboration:** multiple independent agents with different identities, capabilities, scopes and partial knowledge coordinate without duplicate work or lost ownership.
2. **Orchestration under concurrency:** scheduling, admission, fairness, backpressure, cancellation and control-plane progress remain correct under load and partial failure.
3. **Long-running durability:** a task survives process/host restart, lost acknowledgements, delayed events, retries and handoffs without losing state or repeating external effects.
4. **Authority and security:** agents cannot approve their own protected actions, impersonate another role, bypass access controls or confuse a tool's availability with permission.
5. **Real engineering completion:** repository changes, tests, CI, reviews, branch protection and merge state are verified from authoritative sources; a green-looking message is not treated as proof.
6. **Product lifecycle and extension behavior:** plugins/modules remain compatible through updates, version skew, failure, rollback and tenant boundaries.

These are the important gaps between a strong individual agent and a reliable Agent Teams system. Colleague-bench is the closest reference for the social/coordination slice, but it does not test multi-agent execution or our product's authority and durability contracts.

## Implications for an Agent Teams benchmark strategy

Do not import one benchmark wholesale or build a single blended leaderboard. Reuse the best scenario patterns and keep separate, named profiles:

| Profile | External reference | Agent Teams-specific extension |
| --- | --- | --- |
| Human collaboration | Colleague-bench | Human/agent ownership, approval boundaries, asynchronous follow-up, no duplicate contacts and explicit handoff |
| Tool and policy interaction | τ-bench family | Our provider/tool contracts, permission denials, idempotency and real state transitions |
| Enterprise UI workflow | WorkArena++ | Our actual browser/Desktop surfaces and product workflows, without relying on benchmark oracle shortcuts |
| Agent construction | τ^τ-bench | Coding agent builds or changes a module/integration, then the result is tested against held-out acceptance scenarios |
| Broad capability smoke | AgentBench | A small, curated subset of diverse action spaces; avoid importing its whole legacy stack initially |
| Team/system qualification | No direct equivalent found | Multiple agents, concurrency, restarts, cancellation, external-effect recovery, security invariants and real E2E delivery |

For any eventual in-house suite:

- Keep model, agent and team/system evaluations separate. A weak model and a broken orchestrator are different failure causes.
- Use deterministic environment state and machine-checkable action/state invariants wherever possible. Reserve a model judge for narrow semantic questions and retain the evidence it judged.
- Treat forbidden actions and authority violations as non-compensable failures; a high task-completion score cannot offset them.
- Record full event/action traces, exact tool arguments, task and environment versions, model/harness configuration, repetitions, latency, cost and resource use.
- Include negative cases: wrong owner, duplicate work, missing approval, stale state, dropped notification, retry after an uncertain result, cancellation during an external call, restart before settlement and handoff with unfinished work.
- Use independent repetitions appropriate to scenario cost and variance. Do not present two-run results as strong reliability evidence.
- Report per-profile success, required-invariant pass rate, failure classes and operational cost. Do not compare unlike benchmark scores or hide unknowns in one average.

**Recommended next research priority:** begin with Colleague-bench's organizational/communication scenarios, then use the current τ-bench family for policy-bound interactions and WorkArena++ for browser workflows. Study τ^τ-bench in parallel for coding-agent build-and-verify loops. Keep AgentBench as a broad reference rather than an immediate integration target.

This recommendation only prioritizes further research. It does not select a production dependency, introduce a new platform, change product architecture or create a release gate. Product decisions and qualification remain with their existing owners.

## Sources

- Zavo, [Colleague-bench](https://zavo.ai/colleague-bench), observed 2026-12-01. Mutable page; reported counts, design and leaderboard are author-published claims.
- Sierra Research, [τ-bench 2.0 / τ³-bench lineage](https://github.com/sierra-research/tau2-bench/tree/4f1d4e1b18d8eb3a66bb02ec5e6a465319300549), commit 4f1d4e1b18d8eb3a66bb02ec5e6a465319300549, observed 2026-12-01; [τ-bench 2.0 README](https://github.com/sierra-research/tau2-bench/blob/4f1d4e1b18d8eb3a66bb02ec5e6a465319300549/README.md).
- ServiceNow Research, [WorkArena](https://github.com/ServiceNow/WorkArena/tree/e885130962f61fb64ac305497996a46cfc7d18f0), commit e885130962f61fb64ac305497996a46cfc7d18f0, observed 2026-12-01; Boisvert et al., [WorkArena++](https://proceedings.neurips.cc/paper_files/paper/2024/hash/0b82662b6c32e887bb252a74d8cb2d5e-Abstract-Datasets_and-Benchmarks_Track.html), NeurIPS 2024.
- Sierra Research, [τ^τ-bench (Hyper-τ)](https://github.com/sierra-research/hyper-tau-bench/tree/210a903136685e047b52564fa6ec6bb188cfffed), commit 210a903136685e047b52564fa6ec6bb188cfffed, observed 2026-12-01; [arXiv:2609.04611](https://arxiv.org/abs/2609.04611).
- Tsinghua University et al., [AgentBench](https://github.com/THUDM/AgentBench/tree/d1e4a10db08c87075c78972e48ecc182be03e2d5), commit d1e4a10db08c87075c78972e48ecc182be03e2d5, observed 2026-12-01; [ICLR 2024 paper](https://proceedings.iclr.cc/paper_files/paper/2024/hash/e9df36b21ff4ee211a8b71ee8b7e9f57-Abstract-Conference.html).
